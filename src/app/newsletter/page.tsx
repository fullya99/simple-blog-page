import { NewsletterForm } from "./newsletter-form";

export const metadata = {
  title: "Newsletter",
  description: "Recevez les meilleurs articles /dev/learn chaque semaine.",
};

export default function NewsletterPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="max-w-md">
        <p className="text-xs font-mono text-[var(--color-text-muted)] mb-2">
          <span className="text-[var(--color-accent)]">$</span> subscribe --weekly
        </p>
        <h1 className="text-2xl font-bold mb-2 text-[var(--color-text-primary)]">
          Newsletter
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-8">
          Un email par semaine avec les meilleurs articles. Cloud, Linux, Windows,
          DevOps, cybersécurité — le condensé de /dev/learn. Zéro spam.
        </p>

        <NewsletterForm />
      </div>
    </div>
  );
}
