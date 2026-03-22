"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  if (status === "success") {
    return (
      <div className="flex items-center gap-2 p-4 rounded-lg border border-[var(--color-success)]/30 bg-[var(--color-success)]/10">
        <Check className="w-4 h-4 text-[var(--color-success)]" aria-hidden="true" />
        <p className="text-sm font-medium text-[var(--color-success)]">
          Inscription confirmée. Bienvenue !
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="flex gap-2">
        <input
          type="email"
          placeholder="votre@email.com"
          aria-label="Adresse email"
          aria-invalid={status === "error" ? "true" : undefined}
          aria-describedby={status === "error" ? "newsletter-error" : undefined}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          className={`flex-1 px-3 py-2.5 bg-[var(--color-bg-secondary)] border rounded-lg text-sm font-mono text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none transition-colors ${
            status === "error"
              ? "border-[var(--color-danger)] focus:border-[var(--color-danger)]"
              : "border-[var(--color-border)] focus:border-[var(--color-accent)]"
          }`}
        />
        <button
          type="submit"
          className="px-4 py-2.5 bg-[var(--color-accent)] text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
        >
          S&apos;abonner
        </button>
      </div>
      {status === "error" && (
        <p
          id="newsletter-error"
          className="mt-2 text-xs text-[var(--color-danger)]"
          role="alert"
        >
          Adresse email invalide.
        </p>
      )}
    </form>
  );
}
