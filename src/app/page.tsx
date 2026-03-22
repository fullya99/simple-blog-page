"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Clock, ArrowRight, Sparkles, Zap, ChevronDown } from "lucide-react";
import Image from "next/image";

// ─── Types ──────────────────────────────────────────────────────────
type Category = "all" | "azure" | "entra" | "intune" | "m365";

interface Article {
  id: number;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  date: string;
  readTime: string;
  image: string;
  tags: string[];
}

// ─── Data ───────────────────────────────────────────────────────────
const CATEGORIES: { key: Category; label: string; color: string; bg: string }[] = [
  { key: "all", label: "Tout", color: "text-retro-orange", bg: "bg-retro-orange" },
  { key: "azure", label: "Azure", color: "text-azure", bg: "bg-azure" },
  { key: "entra", label: "Entra ID", color: "text-entra", bg: "bg-entra" },
  { key: "intune", label: "Intune", color: "text-intune", bg: "bg-intune" },
  { key: "m365", label: "Microsoft 365", color: "text-m365", bg: "bg-m365" },
];

const ARTICLES: Article[] = [
  {
    id: 1,
    title: "Azure Landing Zones : structurer son cloud dès le jour 1",
    excerpt: "Comment architecturer vos subscriptions, management groups et policies pour une gouvernance solide. Le guide complet pour démarrer proprement.",
    category: "azure",
    author: "Sarah Chen",
    date: "18 mars 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
    tags: ["Landing Zone", "Governance", "CAF"],
  },
  {
    id: 2,
    title: "Entra ID : migrer de l'ADFS vers le cloud authentication",
    excerpt: "ADFS c'est fini. Voici le playbook complet pour migrer vers Entra ID avec staged rollout, Conditional Access et zero downtime.",
    category: "entra",
    author: "Marc Dupont",
    date: "15 mars 2026",
    readTime: "12 min",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    tags: ["Migration", "ADFS", "SSO"],
  },
  {
    id: 3,
    title: "Intune Autopilot : le déploiement zero-touch expliqué",
    excerpt: "Vos utilisateurs reçoivent un laptop, l'allument, et tout est configuré. Magie ? Non, Autopilot. On vous montre comment.",
    category: "intune",
    author: "Julie Martin",
    date: "12 mars 2026",
    readTime: "6 min",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
    tags: ["Autopilot", "Zero-Touch", "MDM"],
  },
  {
    id: 4,
    title: "Microsoft 365 Copilot : préparer son tenant pour l'IA",
    excerpt: "Avant de déployer Copilot, il faut nettoyer ses permissions SharePoint, structurer ses labels et former ses champions. Le plan d'action.",
    category: "m365",
    author: "Alex Rivera",
    date: "10 mars 2026",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
    tags: ["Copilot", "AI", "Readiness"],
  },
  {
    id: 5,
    title: "Azure Kubernetes Service : optimiser les coûts en production",
    excerpt: "Spot instances, autoscaler, right-sizing des nodes... 7 techniques concrètes pour diviser votre facture AKS par deux.",
    category: "azure",
    author: "Thomas Petit",
    date: "8 mars 2026",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80",
    tags: ["AKS", "FinOps", "Kubernetes"],
  },
  {
    id: 6,
    title: "Conditional Access : les 10 policies à déployer immédiatement",
    excerpt: "MFA pour les admins c'est bien, mais ça ne suffit plus. Voici les 10 Conditional Access policies essentielles pour sécuriser votre tenant.",
    category: "entra",
    author: "Emma Blanc",
    date: "5 mars 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
    tags: ["Security", "MFA", "Zero Trust"],
  },
  {
    id: 7,
    title: "Intune : gérer les apps Win32 comme un pro",
    excerpt: "Packaging, detection rules, supersedence, dependencies... Tout ce qu'il faut savoir pour déployer des apps Win32 via Intune sans galère.",
    category: "intune",
    author: "Lucas Bernard",
    date: "3 mars 2026",
    readTime: "11 min",
    image: "https://images.unsplash.com/photo-1629654297299-c8506221ca97?w=800&q=80",
    tags: ["Win32", "Apps", "Packaging"],
  },
  {
    id: 8,
    title: "SharePoint Premium : quand l'IA rencontre la gestion documentaire",
    excerpt: "Classification automatique, extraction de métadonnées, résumés intelligents... SharePoint Premium transforme votre GED avec l'IA.",
    category: "m365",
    author: "Nadia Kowalski",
    date: "1 mars 2026",
    readTime: "8 min",
    image: "https://images.unsplash.com/photo-1568702846914-96b305d2aaef?w=800&q=80",
    tags: ["SharePoint", "AI", "ECM"],
  },
  {
    id: 9,
    title: "Azure Monitor : alertes intelligentes avec Action Groups",
    excerpt: "Stop au bruit. Configurez des alertes qui comptent avec des action groups, des logic apps et des runbooks automatisés.",
    category: "azure",
    author: "Sarah Chen",
    date: "27 fév 2026",
    readTime: "7 min",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    tags: ["Monitoring", "Alerting", "Automation"],
  },
  {
    id: 10,
    title: "Entra Verified ID : l'identité décentralisée en entreprise",
    excerpt: "Diplômes, certifications, badges employés... Comment utiliser les Verifiable Credentials pour un onboarding moderne et sécurisé.",
    category: "entra",
    author: "Marc Dupont",
    date: "25 fév 2026",
    readTime: "9 min",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=800&q=80",
    tags: ["Verified ID", "DID", "Onboarding"],
  },
  {
    id: 11,
    title: "Compliance policies Intune : au-delà du basique",
    excerpt: "Custom compliance avec scripts PowerShell, remediation actions, et intégration Conditional Access. Le niveau expert.",
    category: "intune",
    author: "Julie Martin",
    date: "22 fév 2026",
    readTime: "10 min",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
    tags: ["Compliance", "PowerShell", "Security"],
  },
  {
    id: 12,
    title: "Teams Phone : remplacer sa téléphonie classique par le cloud",
    excerpt: "Operator Connect, Direct Routing, Calling Plans... Le comparatif complet pour migrer votre téléphonie vers Microsoft Teams.",
    category: "m365",
    author: "Alex Rivera",
    date: "20 fév 2026",
    readTime: "13 min",
    image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?w=800&q=80",
    tags: ["Teams", "Telephony", "UCaaS"],
  },
];

// ─── Category color helpers ─────────────────────────────────────────
function catColor(cat: Category): string {
  switch (cat) {
    case "azure": return "#0078D4";
    case "entra": return "#0097A7";
    case "intune": return "#7FBA00";
    case "m365": return "#D83B01";
    default: return "#F77F00";
  }
}

function catBgLight(cat: Category): string {
  switch (cat) {
    case "azure": return "bg-blue-50 text-azure border-azure/20";
    case "entra": return "bg-teal-50 text-entra border-entra/20";
    case "intune": return "bg-lime-50 text-intune border-intune/20";
    case "m365": return "bg-orange-50 text-m365 border-m365/20";
    default: return "bg-retro-cream text-retro-orange border-retro-orange/20";
  }
}

// ─── Components ─────────────────────────────────────────────────────

function RetroHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b-[3px] border-foreground">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-retro-red rounded-full flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight leading-none">
              CloudOps<span className="text-retro-orange">Weekly</span>
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-foreground/50">
              Azure · Entra · Intune · M365
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1 font-mono text-xs text-foreground/40">
          <Sparkles className="w-3 h-3" aria-hidden="true" />
          <span>12 articles</span>
        </div>
      </div>
    </header>
  );
}

function HeroBanner() {
  return (
    <section className="relative overflow-hidden border-b-[3px] border-foreground">
      {/* Retro geometric background */}
      <div className="absolute inset-0 bg-retro-warm">
        <div className="absolute top-0 right-0 w-72 h-72 bg-retro-yellow/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-retro-red/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[1px] border-retro-orange/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border-[1px] border-retro-red/10 rounded-full" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border-2 border-foreground rounded-full text-xs font-bold uppercase tracking-wider mb-6">
            <span className="w-2 h-2 bg-retro-red rounded-full animate-pulse" />
            Nouveau chaque semaine
          </div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-4">
            Le cloud Microsoft,
            <br />
            <span className="text-retro-red">expliqué</span>{" "}
            <span className="text-retro-orange">simplement</span>
            <span className="text-retro-yellow">.</span>
          </h2>
          <p className="text-lg text-foreground/60 max-w-lg leading-relaxed">
            Articles techniques sur Azure, Entra ID, Intune et Microsoft 365.
            Pas de jargon inutile, que du concret.
          </p>
        </motion.div>

        {/* Retro decorative element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="hidden lg:block absolute right-12 top-1/2 -translate-y-1/2"
        >
          <div className="relative">
            <div className="w-48 h-48 border-[3px] border-foreground rounded-3xl rotate-12 bg-white/60" />
            <div className="w-48 h-48 border-[3px] border-retro-orange rounded-3xl -rotate-6 bg-retro-yellow/20 absolute top-4 left-4" />
            <div className="w-48 h-48 border-[3px] border-retro-red rounded-3xl rotate-3 bg-retro-red/10 absolute top-8 left-8" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-foreground/30" aria-hidden="true" />
      <input
        type="text"
        placeholder="Rechercher un article..."
        aria-label="Rechercher un article"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-12 pr-4 py-3.5 bg-white border-[3px] border-foreground rounded-2xl text-base font-medium placeholder:text-foreground/30 focus:outline-none focus:border-retro-orange transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange("")}
          aria-label="Effacer la recherche"
          className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-foreground/40 hover:text-foreground transition-colors"
        >
          ESC
        </button>
      )}
    </div>
  );
}

function CategoryFilters({
  active,
  onChange,
}: {
  active: Category;
  onChange: (c: Category) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat.key;
        return (
          <motion.button
            key={cat.key}
            onClick={() => onChange(cat.key)}
            aria-pressed={isActive}
            whileTap={{ scale: 0.95 }}
            className={`
              relative px-4 py-2 rounded-xl text-sm font-bold border-[2.5px] transition-all duration-200
              ${
                isActive
                  ? "border-foreground bg-foreground text-white shadow-[4px_4px_0px_0px] shadow-foreground/20"
                  : "border-foreground/15 bg-white text-foreground/70 hover:border-foreground/40 hover:shadow-[2px_2px_0px_0px] hover:shadow-foreground/10"
              }
            `}
          >
            {isActive && (
              <motion.div
                layoutId="activeCat"
                className="absolute inset-0 bg-foreground rounded-[9px]"
                transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
              />
            )}
            <span className="relative z-10 flex items-center gap-1.5">
              {cat.key !== "all" && (
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: catColor(cat.key) }}
                />
              )}
              {cat.label}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}

function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -4 }}
      tabIndex={0}
      role="link"
      aria-label={article.title}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); } }}
      className="group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-retro-orange focus-visible:ring-offset-2 rounded-2xl"
    >
      <div className="bg-white border-[3px] border-foreground rounded-2xl overflow-hidden shadow-[6px_6px_0px_0px] shadow-foreground/10 hover:shadow-[8px_8px_0px_0px] hover:shadow-retro-orange/20 transition-all duration-300">
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          {/* Category badge */}
          <div
            className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border-2 ${catBgLight(article.category)}`}
          >
            {CATEGORIES.find((c) => c.key === article.category)?.label}
          </div>
        </div>

        {/* Content */}
        <div className="p-5">
          <h3 className="text-lg font-bold leading-snug mb-2 group-hover:text-retro-red transition-colors line-clamp-2">
            {article.title}
          </h3>
          <p className="text-sm text-foreground/55 leading-relaxed mb-4 line-clamp-2">
            {article.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-retro-cream rounded-md text-[10px] font-bold text-foreground/50 uppercase tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-3 border-t-2 border-dashed border-foreground/10">
            <div className="flex items-center gap-2">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                style={{ backgroundColor: catColor(article.category) }}
              >
                {article.author.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <p className="text-xs font-semibold">{article.author}</p>
                <p className="text-[10px] font-mono text-foreground/40">
                  {article.date}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-foreground/40">
              <Clock className="w-3 h-3" aria-hidden="true" />
              <span className="text-[11px] font-mono">{article.readTime}</span>
            </div>
          </div>
        </div>

        {/* Read more strip */}
        <div className="px-5 py-3 bg-retro-cream/50 border-t-2 border-dashed border-foreground/10 flex items-center justify-between group-hover:bg-retro-orange/5 transition-colors">
          <span className="text-xs font-bold text-foreground/40 group-hover:text-retro-orange transition-colors">
            Lire l&apos;article
          </span>
          <ArrowRight className="w-4 h-4 text-foreground/30 group-hover:text-retro-orange group-hover:translate-x-1 transition-all" aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
}

function LoadMoreButton({ onClick, loading }: { onClick: () => void; loading: boolean }) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      className="mx-auto flex items-center gap-2 px-8 py-3.5 bg-white border-[3px] border-foreground rounded-2xl font-bold text-sm hover:bg-retro-yellow/20 hover:shadow-[4px_4px_0px_0px] hover:shadow-foreground/10 transition-all"
    >
      {loading ? (
        <span className="animate-spin w-4 h-4 border-2 border-foreground/20 border-t-foreground rounded-full" />
      ) : (
        <ChevronDown className="w-4 h-4" aria-hidden="true" />
      )}
      {loading ? "Chargement..." : "Voir plus d'articles"}
    </motion.button>
  );
}

function RetroFooter() {
  return (
    <footer className="border-t-[3px] border-foreground bg-retro-warm">
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Newsletter */}
        <div className="bg-white border-[3px] border-foreground rounded-2xl p-8 shadow-[6px_6px_0px_0px] shadow-foreground/10 mb-10">
          <div className="max-w-xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-retro-red rounded-xl mb-4">
              <Sparkles className="w-6 h-6 text-white" aria-hidden="true" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Restez à la page</h3>
            <p className="text-sm text-foreground/50 mb-6">
              Un email par semaine, le meilleur du cloud Microsoft. Zéro spam.
            </p>
            <div className="flex gap-2 max-w-md mx-auto">
              <input
                type="email"
                placeholder="votre@email.com"
                aria-label="Adresse email pour la newsletter"
                className="flex-1 px-4 py-3 border-[3px] border-foreground rounded-xl text-sm font-medium placeholder:text-foreground/30 focus:outline-none focus:border-retro-orange transition-colors"
              />
              <button className="px-6 py-3 bg-retro-red text-white font-bold text-sm rounded-xl border-[3px] border-foreground hover:bg-retro-orange transition-colors shadow-[3px_3px_0px_0px] shadow-foreground/20 active:shadow-none active:translate-x-[3px] active:translate-y-[3px]">
                S&apos;abonner
              </button>
            </div>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-foreground/40">
          <p>© 2026 CloudOps Weekly — Fait avec passion</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-retro-red" />
              Azure
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-entra" />
              Entra
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-intune" />
              Intune
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-m365" />
              M365
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────

const ITEMS_PER_PAGE = 6;

export default function Home() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("all");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [loading, setLoading] = useState(false);

  const filtered = useMemo(() => {
    return ARTICLES.filter((a) => {
      const matchesCat = activeCategory === "all" || a.category === activeCategory;
      const matchesSearch =
        !search ||
        a.title.toLowerCase().includes(search.toLowerCase()) ||
        a.excerpt.toLowerCase().includes(search.toLowerCase()) ||
        a.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchesCat && matchesSearch;
    });
  }, [search, activeCategory]);

  const visible = useMemo(() => filtered.slice(0, visibleCount), [filtered, visibleCount]);
  const hasMore = visibleCount < filtered.length;

  const handleLoadMore = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
      setLoading(false);
    }, 600);
  }, []);

  // Reset visible count on filter change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen flex flex-col retro-noise">
      <RetroHeader />
      <HeroBanner />

      {/* Search + Filters + Articles */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-10">
        {/* Search & Filters */}
        <div className="sticky top-[73px] z-40 bg-background/80 backdrop-blur-md pb-6 pt-2 -mx-4 px-4 border-b-2 border-dashed border-foreground/10 mb-8">
          <div className="mb-4">
            <SearchBar value={search} onChange={setSearch} />
          </div>
          <div className="flex items-center justify-between gap-4">
            <CategoryFilters active={activeCategory} onChange={setActiveCategory} />
            <span className="hidden sm:block text-xs font-mono text-foreground/40 whitespace-nowrap" role="status" aria-live="polite">
              {filtered.length} article{filtered.length > 1 ? "s" : ""}
            </span>
          </div>
        </div>

        <h2 className="sr-only">Articles</h2>
        {/* Articles grid */}
        <AnimatePresence mode="wait">
          {visible.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${search}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10"
            >
              {visible.map((article, i) => (
                <ArticleCard key={article.id} article={article} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center py-20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-retro-cream rounded-2xl border-[3px] border-foreground/10 mb-4">
                <Search className="w-7 h-7 text-foreground/30" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold mb-2">Aucun article trouvé</h3>
              <p className="text-sm text-foreground/50">
                Essayez un autre terme ou changez de catégorie
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Load more */}
        {hasMore && (
          <div className="flex justify-center mb-10">
            <LoadMoreButton onClick={handleLoadMore} loading={loading} />
          </div>
        )}
      </main>

      <RetroFooter />
    </div>
  );
}
