import Link from "next/link";
import { ECOSYSTEMS } from "@/lib/categories";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-auto">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-mono text-xs font-bold text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] transition-colors"
            >
              /dev/learn
            </Link>
            <span className="text-[var(--color-text-muted)] text-xs">
              by Cloud Assistant
            </span>
          </div>

          {/* Ecosystems */}
          <div className="flex items-center gap-3">
            {ECOSYSTEMS.map((eco) => (
              <Link
                key={eco.key}
                href={`/explore?eco=${eco.key}`}
                className="text-[10px] font-mono text-[var(--color-text-muted)] hover:text-[var(--color-text-secondary)] transition-colors"
              >
                {eco.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[var(--color-border-subtle)] text-center">
          <p className="text-[10px] font-mono text-[var(--color-text-muted)]">
            &copy;&nbsp;{new Date().getFullYear()}&nbsp;Cloud Assistant&nbsp;&mdash;&nbsp;/dev/learn
          </p>
        </div>
      </div>
    </footer>
  );
}
