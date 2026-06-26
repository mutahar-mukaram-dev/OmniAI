"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { insforgeClient } from "@/lib/insforge-client";
import { verifyUser } from "@/lib/verify-user";

export default function SignUpPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error: signUpError } = await insforgeClient.auth.signUp({
      email,
      password,
      options: {
        data: { name },
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (signUpError) {
      setError(signUpError.message || "Unable to register. Please try again.");
      setLoading(false);
      return;
    }

    const user = data?.user;
    if (!user || !user.email || !user.id) {
      setError("Sign-up succeeded but user data is unavailable.");
      setLoading(false);
      return;
    }

    await verifyUser({
      id: user.id,
      email: user.email,
      name: name || user.user_metadata?.name || undefined,
      avatar_url: user.user_metadata?.avatar_url || undefined,
      provider: "email",
    });

    router.push("/");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/95 p-10 shadow-2xl shadow-cyan-500/10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Create your account</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Sign up for OmniAI</h1>
          <p className="mt-3 text-base text-slate-400">
            Start with email/password, then connect Gmail and secure your AI workflows.
          </p>
        </div>

        <form onSubmit={handleSignUp} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-300">Name</span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400/80"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-300">Email</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400/80"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-slate-300">Password</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
              className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400/80"
            />
          </label>
          {error && <p className="text-sm text-rose-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating account…" : "Sign Up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link href="/sign-in" className="font-semibold text-white hover:text-cyan-300">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
