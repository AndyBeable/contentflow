import { Outlet, NavLink, useLocation, useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { LayoutDashboard, FileText, Settings, Layers, LogOut } from "lucide-react";
import type { Article } from "../../types/article";
import { articles } from "../../data/articles";
import { getArticles } from "../../lib/articles";
import { signOut } from "../../lib/auth";

const getNavLinkClassName = (isActive: boolean) =>
  `rounded-md px-3 py-2 text-sm transition-colors flex items-center gap-2 ${
    isActive
      ? "bg-primary/10 font-medium text-primary"
      : "text-muted hover:bg-slate-100 hover:text-heading"
  }`;

const pageHeadings: Record<string, string> = {
  "/": "Dashboard",
  "/articles": "Articles",
  "/articles/new": "New Article",
  "/settings": "Settings",
};

export default function Layout() {
  const navigate = useNavigate();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [articlesList, setArticlesList] = useState<Article[]>(() => {
    try {
      const storedArticles = localStorage.getItem("articles");

      const initialArticles = storedArticles
        ? JSON.parse(storedArticles)
        : articles;

      return initialArticles;
    } catch {
      return articles;
    }
  });

  useEffect(() => {
    async function loadArticles() {
      try {
        setIsLoading(true);
        setError(null);

        const articles = await getArticles();

        setArticlesList(articles);
      } catch (error) {
        console.error("Failed to load articles:", error);
        setError("Failed to load articles");
      } finally {
        setIsLoading(false);
      }
    }

    loadArticles();
  }, []);

  useEffect(() => {
    localStorage.setItem("articles", JSON.stringify(articlesList));
  }, [articlesList]);

  const location = useLocation();

  async function handleSignOut() {
    if (isSigningOut) return;

    setIsSigningOut(true);
    setSignOutError(null);

    try {
      await signOut();
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Failed to sign out:", error);
      setSignOutError("Unable to sign out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 bg-app md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="hidden flex-col border-r border-border-subtle bg-app p-6 md:flex">
        <header className="p-2 mb-6 flex items-center gap-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary">
            <Layers size={18} className="text-white" />
          </div>
          <h1 className="text-xl font-semibold text-heading">ContentFlow</h1>
        </header>
        <nav className="flex flex-col gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) => getNavLinkClassName(isActive)}
          >
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink
            to="/articles"
            className={({ isActive }) => getNavLinkClassName(isActive)}
          >
            <FileText size={18} />
            Articles
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) => getNavLinkClassName(isActive)}
          >
            <Settings size={18} />
            Settings
          </NavLink>
        </nav>
        <div className="mt-auto pt-6">
          <div className="border-t border-border-subtle pt-4">
            {signOutError && (
              <p role="alert" className="mb-3 px-3 text-sm text-red-600">
                {signOutError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-muted transition-colors hover:bg-slate-100 hover:text-heading focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              <LogOut size={18} aria-hidden="true" />
              {isSigningOut ? "Signing out…" : "Log out"}
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-col">
        <header className="border-b border-border-subtle bg-surface p-6">
          <h1 className="text-xl font-semibold text-heading">
            {pageHeadings[location.pathname] ?? "ContentFlow"}
          </h1>
        </header>

        <main className="flex-1 bg-surface p-6">
          {isLoading ? (
            <p>Loading articles...</p>
          ) : error ? (
            <p role="alert">{error}</p>
          ) : (
            <Outlet context={{ articlesList, setArticlesList }} />
          )}
        </main>
      </div>
    </div>
  );
}
