'use client';
import { m } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

interface ExperienceItem {
  role: string;
  badge: string;
  company: string;
  location: string;
  period: string;
  points: string[];
  tech: string[];
}

const experiences: ExperienceItem[] = [
  {
    role: 'MERN Stack Developer',
    badge: 'Internship',
    company: 'Junkies Coders App Development Company',
    location: 'Himmatnagar, Gujarat',
    period: 'Dec 2025 · 9 Months',
    points: [
      'Architected and built the company web platform from scratch using Next.js (SSR & SSG) for high performance and SEO optimization.',
      'Integrated Strapi headless CMS with structured REST APIs to power dynamic blogs, service listings, and media assets.',
      'Developed reusable, type-safe React & TypeScript components from Figma designs with Tailwind CSS and clean Git feature-branch workflows.',
    ],
    tech: ['Next.js', 'React', 'TypeScript', 'Strapi CMS', 'Tailwind CSS', 'REST APIs'],
  },
  {
    role: 'MERN Stack Developer Intern',
    badge: 'Internship',
    company: 'Xipra Technology',
    location: 'Himmatnagar, Gujarat',
    period: 'May 2025 · 6 Months',
    points: [
      'Developed the full-stack Jobify job portal using MongoDB, Express.js, React.js, and Node.js with authentication, job CRUD, and application tracking.',
      'Designed RESTful Express.js APIs backed by MongoDB and Mongoose schemas with request validation.',
      'Built responsive React interfaces using React Router, custom hooks, Context API, and Tailwind CSS alongside interactive JavaScript DOM projects.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Tailwind CSS', 'JavaScript'],
  },
  {
    role: 'Web Developer Intern',
    badge: 'Summer Internship',
    company: 'UV Techsoft',
    location: 'Himmatnagar, Gujarat',
    period: 'May 2024',
    points: [
      'Built a Tour and Travel Management System frontend covering booking flows and itinerary management.',
      'Implemented dynamic UI components and responsive cross-device layouts using core web technologies.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
  },
];

export default function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="py-24 sm:py-32 border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
            {t.experience.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3">
            {t.experience.title}
          </h2>
        </m.div>

        <div className="divide-y divide-border border-y border-border">
          {experiences.map((exp, idx) => (
            <m.div
              key={`${exp.company}-${exp.role}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ x: 4, transition: { duration: 0.2 } }}
              className="py-10 grid lg:grid-cols-12 gap-6 lg:gap-10 items-start hover:bg-surface/40 px-2 sm:px-4 -mx-2 sm:-mx-4 rounded-xl transition-colors"
            >
              {/* Left Meta Column */}
              <div className="lg:col-span-4 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-primary/10 text-primary border border-primary/25 whitespace-nowrap">
                    {exp.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground/55 whitespace-nowrap">
                    <Calendar size={12} className="text-primary shrink-0" />
                    {exp.period}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mt-1">{exp.company}</h3>
                <span className="inline-flex items-center gap-1.5 text-xs text-foreground/50">
                  <MapPin size={12} />
                  {exp.location}
                </span>
              </div>

              {/* Right Impact Column */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <h4 className="text-lg font-semibold text-foreground/95">{exp.role}</h4>
                <ul className="space-y-2 text-sm text-foreground/70 leading-relaxed">
                  {exp.points.map((point, pointIdx) => (
                    <li key={pointIdx} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.tech.map((item) => (
                    <span
                      key={item}
                      className="px-2.5 py-1 text-xs font-mono rounded-md bg-surface text-foreground/80 border border-border"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
