"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GmailBrandIcon } from "@/components/Icons";
import { insforgeClient } from "@/lib/insforge-client";
import { verifyUser } from "@/lib/verify-user";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleEmailSignIn = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const { data, error: signInError } = await insforgeClient.auth.signInWithPassword({
      email,
      password,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (signInError) {
      setError(signInError.message || "Unable to sign in. Please check your credentials.");
      setLoading(false);
      return;
    }

    const user = data?.user;
    if (!user || !user.email || !user.id) {
      setError("Sign-in succeeded but user data is unavailable.");
      setLoading(false);
      return;
    }

    await verifyUser({
      id: user.id,
      email: user.email,
      name: user.user_metadata?.name || user.user_metadata?.full_name || undefined,
      avatar_url: user.user_metadata?.avatar_url || undefined,
      provider: "email",
    });

    router.push("/");
  };

  const handleGoogleSignIn = async () => {
    setError(null);
    setLoading(true);

    const { error: oauthError } = await insforgeClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (oauthError) {
      setError(oauthError.message || "Unable to sign in with Google.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-slate-900/95 p-10 shadow-2xl shadow-cyan-500/10">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Secure sign in</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">Sign in to OmniAI</h1>
          <p className="mt-3 text-base text-slate-400">
            Access your workspace, connect Gmail, and unlock your AI assistant.
          </p>
        </div>

        <div className="grid gap-4">
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <GmailBrandIcon size={20} className="text-cyan-400" />
            Continue with Google
          </button>

          <div className="relative py-3 text-center text-sm text-slate-500">
            <span className="bg-slate-900 px-3">or continue with email</span>
          </div>

          <form onSubmit={handleEmailSignIn} className="space-y-4">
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
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-cyan-400/80"
              />
            </label>
            {error && <p className="text-sm text-rose-400">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-400">
            New to OmniAI?{' '}
            <Link href="/sign-up" className="font-semibold text-white hover:text-cyan-300">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
