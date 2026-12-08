import { useState, useEffect } from "react";
import { getSession, subscribeToAuthChanges } from "../../lib/auth";
import { Outlet, Navigate } from "react-router";

export default function ProtectedRoute() {
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    let hasAuthChanged = false;

    const stopListening = subscribeToAuthChanges((authenticated) => {
      if (!isActive) return;

      hasAuthChanged = true;
      setIsAuthenticated(authenticated);
      setError(null);
      setIsLoading(false);
    });

    async function checkSession() {
      try {
        const session = await getSession();
        // Auth notifications take precedence over this initial snapshot.
        if (!isActive || hasAuthChanged) return;

        setIsAuthenticated(session !== null);
      } catch (err) {
        if (!isActive || hasAuthChanged) return;

        console.error("Failed to check session", err);
        setError("Failed to check session");
      } finally {
        if (isActive && !hasAuthChanged) {
          setIsLoading(false);
        }
      }
    }

    checkSession();

    return () => {
      isActive = false;
      stopListening();
    };
  }, []);

  return (
    <>
      {isLoading ? (
        <p>Checking session...</p>
      ) : error ? (
        <p role="alert">{error}</p>
      ) : isAuthenticated ? (
        <Outlet />
      ) : (
        <Navigate to="/login" replace />
      )}
    </>
  );
}
