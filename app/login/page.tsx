"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/auth";
import { Mail, Lock, Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await login(email, password);
    if (ok) router.push("/account");
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-light mb-2 text-center" style={{ color: "var(--forest)" }}>
        Welcome back
      </h1>
      <p className="text-sm text-center mb-8" style={{ color: "var(--text-secondary)" }}>
        Sign in to your account
      </p>

      {error && (
        <div className="rounded-2xl p-3 mb-4 text-sm text-center" style={{ background: "rgba(180,66,59,0.1)", color: "var(--danger)" }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "var(--sage-dark)" }}>Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--stone)" }} />
            <input type="email" required value={email} onChange={e => { setEmail(e.target.value); clearError(); }} placeholder="your@email.com" className="input-brand pl-10" />
          </div>
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "var(--sage-dark)" }}>Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--stone)" }} />
            <input type="password" required value={password} onChange={e => { setPassword(e.target.value); clearError(); }} placeholder="••••••••" className="input-brand pl-10" />
          </div>
        </div>
        <button type="submit" disabled={isLoading} className="btn-brand w-full justify-center">
          {isLoading ? <Loader2 size={18} className="animate-spin" /> : "Sign In"}
        </button>
      </form>

      <p className="text-sm text-center mt-6" style={{ color: "var(--text-secondary)" }}>
        Don&apos;t have an account?{" "}
        <Link href="/register" className="font-medium" style={{ color: "var(--sage-dark)" }}>Create one</Link>
      </p>
    </div>
  );
}
