"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuthStore } from "@/lib/store/auth";
import { Mail, Lock, User, Loader2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) return;
    if (password.length < 6) return;
    const ok = await register(name, email, password);
    if (ok) router.push("/account");
  };

  const passwordsMismatch = Boolean(confirm && password !== confirm);
  const tooShort = Boolean(password && password.length < 6);

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <h1 className="font-display text-3xl font-light mb-2 text-center" style={{ color: "var(--forest)" }}>
        Create account
      </h1>
      <p className="text-sm text-center mb-8" style={{ color: "var(--text-secondary)" }}>
        Join the Pranam community
      </p>

      {error && (
        <div className="rounded-2xl p-3 mb-4 text-sm text-center" style={{ background: "rgba(180,66,59,0.1)", color: "var(--danger)" }}>
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "var(--sage-dark)" }}>Name</label>
          <div className="relative">
            <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--stone)" }} />
            <input type="text" required value={name} onChange={e => setName(e.target.value)} placeholder="Your name" className="input-brand pl-10" />
          </div>
        </div>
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
            <input type="password" required value={password} onChange={e => setPassword(e.target.value)} placeholder="Min 6 characters" className="input-brand pl-10" />
          </div>
          {tooShort && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>Password must be at least 6 characters</p>}
        </div>
        <div>
          <label className="text-xs font-bold uppercase tracking-wider mb-1.5 block" style={{ color: "var(--sage-dark)" }}>Confirm Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--stone)" }} />
            <input type="password" required value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Re-enter password" className="input-brand pl-10" />
          </div>
          {passwordsMismatch && <p className="text-xs mt-1" style={{ color: "var(--danger)" }}>Passwords do not match</p>}
        </div>
        <button type="submit" disabled={isLoading || passwordsMismatch || tooShort} className="btn-brand w-full justify-center">
          {isLoading ? <Loader2 size={18} className="animate-spin" /> : "Create Account"}
        </button>
      </form>

      <p className="text-sm text-center mt-6" style={{ color: "var(--text-secondary)" }}>
        Already have an account?{" "}
        <Link href="/login" className="font-medium" style={{ color: "var(--sage-dark)" }}>Sign in</Link>
      </p>
    </div>
  );
}
