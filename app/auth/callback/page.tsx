"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { insforgeClient } from "@/lib/insforge-client";
import { verifyUser } from "@/lib/verify-user";

export default function AuthCallbackPage() {
  const router = useRouter();
  const [message, setMessage] = useState("Processing authentication...");

  useEffect(() => {
    async function handleCallback() {
      try {
        const { data, error } = await insforgeClient.auth.getCurrentUser();

        if (error) {
          setMessage(error.message || "Unable to complete sign in.");
          return;
        }

        const user = data?.user;
        if (!user || !user.id || !user.email) {
          setMessage("Authenticated, but user details are missing.");
          return;
        }

        await verifyUser({
          id: user.id,
          email: user.email,
          name: user.user_metadata?.name || user.user_metadata?.full_name || undefined,
          avatar_url: user.user_metadata?.avatar_url || undefined,
          provider: user?.app_metadata?.provider || "google",
        });

        router.replace("/");
      } catch (error) {
        setMessage(
          error instanceof Error ? error.message : "Failed to verify authenticated user."
        );
      }
    }

    handleCallback();
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900/95 p-10 shadow-2xl shadow-cyan-500/10">
        <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">OAuth callback</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Processing sign in</h1>
        <p className="mt-4 text-slate-400">{message}</p>
      </div>
    </div>
  );
}
