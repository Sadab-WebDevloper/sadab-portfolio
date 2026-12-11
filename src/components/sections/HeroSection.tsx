'use client';
import { m } from 'framer-motion';
import { ArrowUpRight, Download, Sparkles } from 'lucide-react';
import Link from 'next/link';
import ShaderReveal from '@/components/ShaderReveal';
import { useLanguage } from '@/context/LanguageContext';

const heroContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HeroSection() {
  const { t } = useLanguage();

  const stats = [
    { value: '1+ Year', label: t.hero.stat1Label },
    { value: '9+', label: t.hero.stat2Label },
    { value: 'MERN', label: t.hero.stat3Label },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 border-b border-border overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Display & Positioning */}
          <m.div
            variants={heroContainer}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-7"
          >
            <m.div
              variants={heroItem}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface border border-border w-fit"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-foreground/75">
                {t.hero.badge}
              </span>
            </m.div>

            <m.h1
              variants={heroItem}
              className="text-5xl sm:text-6xl xl:text-[5.25rem] font-bold tracking-[-0.04em] leading-[0.95] text-foreground"
            >
              {t.hero.headlineLine1}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-foreground to-secondary">
                {t.hero.headlineLine2}
              </span>
              <br />
              {t.hero.headlineLine3}
            </m.h1>

            <m.p
              variants={heroItem}
              className="text-base sm:text-lg text-foreground/65 max-w-xl leading-relaxed"
            >
              {t.hero.bioPrefix}{' '}
              <span className="text-foreground font-semibold">Mohmad Sadab Mamu</span>
              {t.hero.bioSuffix}
            </m.p>

            <m.div variants={heroItem} className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:scale-[1.02] transition-all"
              >
                {t.hero.ctaWork} <ArrowUpRight size={16} />
              </Link>
              <a
                href="/Sadab_Mamu_CV.pdf"
                download="Sadab_Mamu_CV.pdf"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-surface border border-border text-foreground text-sm font-semibold hover:border-foreground/40 hover:bg-surface-hover hover:scale-[1.02] transition-all"
              >
                <Download size={16} /> {t.hero.ctaCv}
              </a>
            </m.div>

            {/* Metrics Strip */}
            <m.div
              variants={heroItem}
              className="grid grid-cols-3 gap-6 pt-8 mt-2 border-t border-border/80 max-w-xl"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs text-foreground/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </m.div>
          </m.div>

          {/* Right Column: Full-Bleed Interactive WebGL Shader Reveal */}
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full rounded-3xl overflow-hidden border border-border bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <ShaderReveal
                baseSrc="/sadab-portrait.jpg"
                revealSrc="/sadab-portrait-reveal.jpg"
                alt="Mohmad Sadab Mamu interactive liquid shader portrait"
                className="w-full h-full"
                trailRadius={0.19}
                decay={0.965}
                distortion={0.055}
              />

              {/* Minimal Floating Pill */}
              <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between">
                {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border text-[10px] font-mono uppercase tracking-[0.18em] text-primary">
                  <Sparkles size={11} /> {t.hero.liquidReveal}
                </span> */}
                {/* <span className="px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-border text-[10px] font-mono uppercase tracking-[0.16em] text-foreground/80">
                  {t.hero.moveCursor}
                </span> */}
              </div>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
