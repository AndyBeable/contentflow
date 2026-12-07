import { useNavigate } from "react-router";
import { useState, type SubmitEvent } from "react";
import { ArrowRight, Layers } from "lucide-react";
import { signIn } from "../../lib/auth";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);
    try {
      await signIn(email, password);
      navigate("/articles", { replace: true });
      console.log("Signed in successfully");
    } catch (error) {
      console.log(error);
      setError("Unable to sign in. Please check your details and try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-app px-4 py-12 sm:px-6">
      <div className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
            <Layers size={22} aria-hidden="true" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-heading">
            ContentFlow
          </span>
        </div>

        <section
          aria-labelledby="login-heading"
          className="rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8"
        >
          <header className="mb-8">
            <h1
              id="login-heading"
              className="text-2xl font-semibold tracking-tight text-heading"
            >
              Welcome back
            </h1>
            <p className="mt-2 text-sm leading-6 text-muted">
              Sign in to manage your articles and keep your content organised.
            </p>
          </header>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email"
                className="text-sm font-medium text-heading"
              >
                Email
              </label>

              <input
                id="email"
                name="email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-md border border-border-subtle bg-surface px-3 py-2.5 text-sm text-heading outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="password"
                className="text-sm font-medium text-heading"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-md border border-border-subtle bg-surface px-3 py-2.5 text-sm text-heading outline-none transition-colors placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-red-600">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Signing in…" : "Sign in"}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </form>
        </section>
        <p className="mt-6 text-center text-sm text-muted">
          Your content, all in one place.
        </p>
      </div>
    </main>
  );
}
