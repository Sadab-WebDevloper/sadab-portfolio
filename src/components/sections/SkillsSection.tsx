'use client';
import { useRef, useState } from 'react';
import {
  m,
  useMotionTemplate,
  useMotionValue,
} from 'framer-motion';
import { Code2, Database, Server, Terminal, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface SkillGroup {
  category: string;
  tagline: string;
  icon: LucideIcon;
  accent: string;
  items: string[];
}

const skills: SkillGroup[] = [
  {
    category: 'Frontend Architecture',
    tagline: 'Pixel-accurate interfaces, SSR/SSG & fluid motion systems',
    icon: Code2,
    accent: 'from-cyan-400/20 via-sky-500/10 to-transparent',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React.js',
      'Next.js',
      'Vue.js',
      'Nuxt.js',
      'Tailwind CSS',
      'Redux Toolkit',
      'Framer Motion',
    ],
  },
  {
    category: 'Backend & APIs',
    tagline: 'Resilient REST services, auth pipelines & headless CMS',
    icon: Server,
    accent: 'from-purple-500/20 via-fuchsia-500/10 to-transparent',
    items: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'Next.js API Routes',
      'Strapi CMS',
      'JWT Auth',
      'Bcrypt',
    ],
  },
  {
    category: 'Databases & Cloud',
    tagline: 'Relational & NoSQL modeling built for scale',
    icon: Database,
    accent: 'from-emerald-400/20 via-teal-500/10 to-transparent',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Supabase'],
  },
  {
    category: 'DevOps & Tooling',
    tagline: 'Automated deployments, asset pipelines & version control',
    icon: Terminal,
    accent: 'from-amber-400/20 via-orange-500/10 to-transparent',
    items: ['Git', 'GitHub', 'CI/CD', 'Vercel', 'Netlify', 'Vite', 'Cloudinary'],
  },
];

const allSkillItems = skills.flatMap((group) => group.items);
const rowOne = allSkillItems.slice(0, Math.ceil(allSkillItems.length / 2));
const rowTwo = allSkillItems.slice(Math.ceil(allSkillItems.length / 2));

function SkillBentoCard({
  group,
  isWide,
  toolsLabel,
}: {
  group: SkillGroup;
  isWide: boolean;
  toolsLabel: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.16), rgba(168, 85, 247, 0.08) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <m.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative rounded-3xl bg-background border border-border hover:border-primary/55 transition-colors duration-300 overflow-hidden p-7 sm:p-8 flex flex-col justify-between gap-7 ${
        isWide ? 'lg:col-span-7' : 'lg:col-span-5'
      }`}
    >
      {/* Subtle Top Gradient Wash */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${group.accent} opacity-40 group-hover:opacity-80 transition-opacity duration-500`}
      />

      {/* Interactive Cursor Spotlight */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
      />

      {/* Subtle Technical Dot Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.18] group-hover:opacity-[0.3] transition-opacity"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-surface border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background group-hover:scale-105 transition-all duration-300 shrink-0">
            <group.icon size={22} />
          </div>
          <div>
            <h3 className="text-xl font-bold tracking-tight text-foreground">
              {group.category}
            </h3>
            <p className="text-xs sm:text-sm text-foreground/55 mt-1">{group.tagline}</p>
          </div>
        </div>

        <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 border border-border text-[11px] font-mono text-foreground/70 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          {group.items.length} {toolsLabel}
        </span>
      </div>

      {/* Interactive Tech Pills */}
      <div className="relative z-10 flex flex-wrap gap-2.5">
        {group.items.map((item, idx) => (
          <m.span
            key={item}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.3, delay: idx * 0.025 }}
            whileHover={{ y: -3, scale: 1.04 }}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-surface/90 text-foreground/85 border border-border hover:border-primary/70 hover:text-primary hover:bg-surface-hover shadow-sm transition-colors cursor-default"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary/60" />
            {item}
          </m.span>
        ))}
      </div>
    </m.div>
  );
}

export default function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="skills"
      className="py-24 sm:py-32 border-b border-border bg-surface/40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-primary">
              <Sparkles size={12} /> {t.skills.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3">
              {t.skills.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-foreground/60 max-w-md">
            {t.skills.subtitle}
          </p>
        </m.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-5">
          {skills.map((group, idx) => {
            const isWide = idx === 0 || idx === 3;
            return (
              <SkillBentoCard
                key={group.category}
                group={group}
                isWide={isWide}
                toolsLabel={t.skills.toolsLabel}
              />
            );
          })}
        </div>

        {/* Dual-Track Kinetic Tech Marquee */}
        <div
          className="mt-12 space-y-3 select-none"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          }}
        >
          <div className="flex overflow-hidden">
            <m.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
              className="flex shrink-0 gap-3 pr-3"
            >
              {[...rowOne, ...rowOne].map((item, idx) => (
                <span
                  key={`r1-${idx}-${item}`}
                  className="px-4 py-2 rounded-full bg-background border border-border text-xs font-mono text-foreground/70 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </m.div>
          </div>

          <div className="flex overflow-hidden">
            <m.div
              animate={{ x: ['-50%', '0%'] }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="flex shrink-0 gap-3 pr-3"
            >
              {[...rowTwo, ...rowTwo].map((item, idx) => (
                <span
                  key={`r2-${idx}-${item}`}
                  className="px-4 py-2 rounded-full bg-surface border border-border text-xs font-mono text-primary/80 whitespace-nowrap"
                >
                  {item}
                </span>
              ))}
            </m.div>
          </div>
        </div>
      </div>
    </section>
  );
}
