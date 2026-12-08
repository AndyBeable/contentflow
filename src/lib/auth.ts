import { supabase } from "./supabase";

export async function signIn(email: string, password: string) {
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw error;
  }
}

export async function getSession() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    throw error;
  }

  return data.session;
}

export function subscribeToAuthChanges(
  onAuthChange: (isAuthenticated: boolean) => void,
) {
  const { data } = supabase.auth.onAuthStateChange((_event, session) => {
    onAuthChange(session !== null);
  });

  return () => {
    data.subscription.unsubscribe();
  };
}

export async function signOut() {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw error;
  }
}
