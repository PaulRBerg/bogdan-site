import { Bot, Sparkles, Terminal } from "lucide-react";
import { useTranslations } from "next-intl";

import { FEATURED_AGENTS, MAJOR_AGENTS, NOTABLE_AGENTS } from "@/lib/agents";
import { AgentCard } from "@/ui/AgentCard";
import { Timestamp } from "@/ui/Timestamp";

function HeroSection() {
  const t = useTranslations("HomePage");

  return (
    <section className="relative mb-16 flex flex-col items-center text-center sm:mb-24">
      {/* Decorative elements */}
      <div className="absolute -top-20 left-1/2 size-[600px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-500/10 via-transparent to-transparent blur-3xl" />

      {/* Icon cluster */}
      <div className="relative mb-8 flex items-center gap-4">
        <Terminal className="size-8 text-neutral-500 sm:size-10" />
        <Bot className="size-12 text-cyan-400 sm:size-16" />
        <Sparkles className="size-8 text-amber-400 sm:size-10" />
      </div>

      {/* Title */}
      <h1 className="animate-fade-in-up font-bold font-display text-4xl text-white tracking-tight sm:text-6xl md:text-7xl">
        {t("title")}
      </h1>
      <span
        className="mt-2 animate-fade-in-up font-bold font-display text-4xl text-cyan-400 tracking-tight sm:text-6xl md:text-7xl"
        style={{ animationDelay: "100ms" }}
      >
        {t("subtitle")}
      </span>

      {/* Description */}
      <p
        className="mt-6 max-w-2xl animate-fade-in-up text-lg text-neutral-400 sm:text-xl"
        style={{ animationDelay: "200ms" }}
      >
        {t("description")}
      </p>
    </section>
  );
}

function SectionHeader({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <h2
      className="mb-6 animate-fade-in-up font-display font-semibold text-neutral-500 text-sm uppercase tracking-widest"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </h2>
  );
}

function FeaturedSection() {
  const t = useTranslations("HomePage");

  return (
    <section className="mb-16 sm:mb-20">
      <SectionHeader delay={300}>{t("featuredHeading")}</SectionHeader>
      <div className="grid gap-6 md:grid-cols-3">
        {FEATURED_AGENTS.map((agent, index) => (
          <AgentCard key={agent.id} agent={agent} index={index + 4} size="featured" />
        ))}
      </div>
    </section>
  );
}

function MajorPlayersSection() {
  const t = useTranslations("HomePage");

  return (
    <section className="mb-16 sm:mb-20">
      <SectionHeader delay={700}>{t("majorHeading")}</SectionHeader>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MAJOR_AGENTS.map((agent, index) => (
          <AgentCard key={agent.id} agent={agent} index={index + 7} size="standard" />
        ))}
      </div>
    </section>
  );
}

function NotableMentionsSection() {
  const t = useTranslations("HomePage");

  return (
    <section className="mb-12">
      <SectionHeader delay={1000}>{t("notableHeading")}</SectionHeader>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {NOTABLE_AGENTS.map((agent, index) => (
          <AgentCard key={agent.id} agent={agent} index={index + 10} size="compact" />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="mt-auto border-neutral-800 border-t pt-8 text-center">
      <Timestamp className="text-neutral-500 text-sm" label="Last updated" />
      <p className="mt-2 text-neutral-600 text-xs">
        Data compiled from developer surveys, community feedback, and product analysis.
      </p>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="noise-overlay gradient-mesh relative min-h-screen">
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-20 lg:px-8">
        <main>
          <HeroSection />
          <FeaturedSection />
          <MajorPlayersSection />
          <NotableMentionsSection />
        </main>
        <Footer />
      </div>
    </div>
  );
}
