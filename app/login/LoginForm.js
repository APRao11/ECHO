"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

// Turn Firebase error codes into simple messages.
function getErrorMessage(code) {
  if (code === "auth/invalid-credential") return "Wrong email or password.";
  if (code === "auth/email-already-in-use") return "This email already has an account.";
  return "Something went wrong. Please try again.";
}

export default function LoginForm() {
  const { user, signUp, logIn, logInWithGoogle } = useAuth();
  const router = useRouter();

  const [isSignup, setIsSignup] = useState(false); // false = login form, true = sign up form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // When someone is logged in, take them to their saved places.
  useEffect(() => {
    if (user) {
      router.replace("/saved");
    }
  }, [user, router]);

  async function handleSubmit(event) {
    event.preventDefault(); // stop the page from reloading
    setError("");

    try {
      if (isSignup) {
        await signUp(name, email, password);
      } else {
        await logIn(email, password);
      }
    } catch (err) {
      setError(getErrorMessage(err.code));
    }
  }

  async function handleGoogle() {
    setError("");

    try {
      await logInWithGoogle();
    } catch (err) {
      setError(getErrorMessage(err.code));
    }
  }

  const inputClass = "mt-1 w-full rounded-md border border-sand bg-cream px-3 py-2";

  return (
    <main className="px-6 py-12">
      <div className="mx-auto max-w-md rounded-xl bg-white p-6 shadow-sm">
        <h1 className="text-center text-2xl font-bold text-navy">
          {isSignup ? "Create Account" : "Login"}
        </h1>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Name is only needed when signing up */}
          {isSignup && (
            <label className="block text-sm font-bold text-navy">
              Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={inputClass}
              />
            </label>
          )}

          <label className="block text-sm font-bold text-navy">
            Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </label>

          <label className="block text-sm font-bold text-navy">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={inputClass}
            />
          </label>

          {/* Only shows when there is an error */}
          {error && <p className="text-sm text-terracotta">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-md bg-sea py-2.5 font-bold uppercase text-cream hover:bg-teal"
          >
            {isSignup ? "Sign Up" : "Login"}
          </button>
        </form>

        <button
          type="button"
          onClick={handleGoogle}
          className="mt-4 w-full rounded-md border border-sand py-2.5 font-bold uppercase text-navy hover:bg-sand"
        >
          Continue with Google
        </button>

        <p className="mt-6 text-center text-sm">
          {isSignup ? "Already have an account? " : "New to ECHO? "}
          <button
            type="button"
            onClick={() => setIsSignup(!isSignup)}
            className="font-bold text-terracotta"
          >
            {isSignup ? "Login" : "Sign up"}
          </button>
        </p>
      </div>
    </main>
  );
}