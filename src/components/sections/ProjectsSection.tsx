'use client';
import { useRef, useState } from 'react';
import { m, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

interface Project {
  title: string;
  description: string;
  image: string;
  tech: string[];
  liveUrl?: string;
}

const projects: Project[] = [
  {
    title: 'Sama Tours & Travels',
    description:
      'A full-stack travel & holiday booking platform built with Next.js, Strapi v5 CMS, and PostgreSQL—featuring tour & booking management, custom quotes, WhatsApp integration, and verified Razorpay checkout.',
    image: '/sama-tours.jpg',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Strapi', 'PostgreSQL', 'Razorpay', 'Vercel', 'Render'],
    liveUrl: 'https://sama-tours-travels.vercel.app/',
  },
  {
    title: 'Sadzo Food Delivery',
    description:
      'A full-stack food delivery platform featuring a real-time live GPS tracking system, restaurant & dish discovery, seamless cart and checkout, and instant order updates powered by Socket.io and Firebase.',
    image: '/sadzo.jpg',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Firebase', 'Tailwind CSS'],
    liveUrl: 'https://sadzo-food-delivery-website.vercel.app/',
  },
  {
    title: 'Jobify',
    description:
      'A full-stack job board platform where recruiters can post jobs and candidates can apply. Features include application tracking and an admin dashboard.',
    image: '/jobify.png',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Cloudinary'],
    liveUrl: 'https://jobify-umber.vercel.app/',
  },
  {
    title: 'UrbanKick',
    description:
      'A modern full-stack e-commerce platform for sneakers, featuring user authentication, dynamic product management, a seamless shopping cart, and secure checkout.',
    image: '/urbankick.png',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
    liveUrl: 'https://urbankick.vercel.app/',
  },
  {
    title: 'Food Website',
    description:
      'A premium restaurant web application featuring an interactive menu, seamless shopping cart functionality, dynamic table reservations, and rich, fluid animations for a modern user experience.',
    image: '/foodwebsite.png',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    liveUrl: 'https://food-website-pi-ten.vercel.app/',
  },
  {
    title: 'Charity Website',
    description:
      'A premium charity web application featuring interactive donation causes, an engaging upcoming events tracker, dynamic scroll animations, and a comprehensive media gallery.',
    image: '/charity.png',
    tech: ['Nuxt.js', 'Vue.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    liveUrl: 'https://charity-website-murex.vercel.app/',
  },
  {
    title: 'Fresh Mart',
    description:
      'A modern online grocery platform for fresh produce, featuring interactive shopping carts, smooth animations, and responsive design built on Next.js.',
    image: '/freshmart.png',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React'],
    liveUrl: 'https://fresh-mart-iota-one.vercel.app/',
  },
  {
    title: 'Bubble Game',
    description:
      'An interactive, browser-based typing and reflex game where players pop dynamically generated bubbles before they escape, featuring a sleek modern design.',
    image: '/bubblegame.png',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: 'https://bubble-attack.netlify.app/',
  },
  {
    title: 'Neon Wave',
    description:
      "A premium music streaming web application featuring a dark-themed interface with audio playback controls, custom playlist creation, a 'liked songs' collection, and responsive design powered by Redux.",
    image: '/NeonWave.png',
    tech: ['React', 'Tailwind CSS', 'Redux Toolkit', 'Vite'],
    liveUrl: 'https://neon-wave-six.vercel.app/',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(34, 211, 238, 0.16), rgba(168, 85, 247, 0.08) 45%, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    rawRotateX.set(-ny * 9);
    rawRotateY.set(nx * 9);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <m.div
      initial={{ opacity: 0, y: 36, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index * 0.07, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <m.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="group relative h-full rounded-2xl bg-background border border-border overflow-hidden transition-colors duration-300 hover:border-primary/60 flex flex-col"
      >
        {/* Dynamic Cursor Spotlight */}
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
        />

        {/* Preview Image with Kinetic Shine Sweep */}
        <div className="relative h-52 overflow-hidden bg-surface border-b border-border">
          <Image
            src={project.image}
            alt={`${project.title} project preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
          />
          {/* Diagonal Shine Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg]"
          />
        </div>

        {/* Card Body */}
        <div className="p-6 relative z-10 flex flex-col flex-1">
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <h3 className="text-lg font-bold tracking-tight text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            {project.liveUrl && (
              <Link
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo`}
                className="inline-flex items-center justify-center p-2 rounded-full bg-surface border border-border text-foreground hover:border-primary hover:bg-primary hover:text-background transition-all shrink-0"
              >
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            )}
          </div>

          <p className="text-sm text-foreground/65 leading-relaxed mb-5">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-auto">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-surface text-foreground/80 border border-border group-hover:border-primary/30 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </m.article>
    </m.div>
  );
}

export default function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="py-24 sm:py-32 border-b border-border bg-surface/40">
      <div className="max-w-7xl mx-auto px-6">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
              {t.projects.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3">
              {t.projects.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-foreground/60 max-w-md">
            {t.projects.subtitle}
          </p>
        </m.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
