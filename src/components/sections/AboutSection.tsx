'use client';
import { m } from 'framer-motion';
import { Code, Database, Layers, LayoutGrid, Server, Zap } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const highlights = [
  {
    icon: Layers,
    title: 'System Architecture',
    desc: 'Modular APIs, auth flows & scalable data models',
  },
  {
    icon: LayoutGrid,
    title: 'Design Systems',
    desc: 'Reusable UI components, accessibility & consistency',
  },
  {
    icon: Code,
    title: 'Scalable Products',
    desc: 'End-to-end Next.js, React & TypeScript builds',
  },
  {
    icon: Server,
    title: 'Backend Engineering',
    desc: 'Node.js, Express, REST APIs & service integrations',
  },
  {
    icon: Database,
    title: 'Data & Storage',
    desc: 'MongoDB, PostgreSQL, MySQL & Supabase',
  },
  {
    icon: Zap,
    title: 'Web Performance',
    desc: 'Core Web Vitals, caching & bundle optimization',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 sm:py-32 border-b border-border relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Exact Bio */}
          <m.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
              {t.about.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3 mb-6">
              {t.about.titlePrefix} <span className="text-primary">{t.about.titleAccent}</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-foreground/75 leading-relaxed">
              <p>{t.about.p1}</p>
              <p>{t.about.p2}</p>
              <p>{t.about.p3}</p>
              <p>{t.about.p4}</p>
            </div>
          </m.div>

          {/* Right Column: High-Contrast Studio Grid */}
          <m.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="lg:col-span-7 grid sm:grid-cols-2 gap-4"
          >
            {highlights.map((item) => (
              <m.div
                key={item.title}
                variants={itemVariants}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl bg-surface border border-border hover:border-primary/50 hover:bg-surface-hover transition-colors duration-300 flex flex-col justify-between gap-6"
              >
                <div className="w-10 h-10 rounded-xl bg-background border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background group-hover:scale-105 transition-all duration-300">
                  <item.icon size={19} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-foreground mb-1.5">{item.title}</h3>
                  <p className="text-sm text-foreground/60 leading-relaxed">{item.desc}</p>
                </div>
              </m.div>
            ))}
          </m.div>
        </div>
      </div>
    </section>
  );
}
