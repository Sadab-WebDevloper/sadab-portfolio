'use client';
import { m } from 'framer-motion';
import { Code2, Smartphone, Layout, Database, Terminal, Server } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const services = [
  {
    index: '01',
    icon: Code2,
    title: 'Web Development',
    description:
      'Building responsive, fast, and SEO-friendly websites using modern frameworks like React and Next.js.',
  },
  {
    index: '02',
    icon: Smartphone,
    title: 'Mobile App Development',
    description:
      'Creating cross-platform mobile applications with React Native that provide native-like experiences.',
  },
  {
    index: '03',
    icon: Layout,
    title: 'UI/UX Development',
    description:
      'Translating design prototypes into pixel-perfect, interactive, and accessible user interfaces.',
  },
  {
    index: '04',
    icon: Database,
    title: 'API Integration',
    description:
      'Designing and integrating robust RESTful and GraphQL APIs to connect systems seamlessly.',
  },
  {
    index: '05',
    icon: Server,
    title: 'Backend Architecture',
    description:
      'Building secure, scalable server-side applications and databases using Node.js and PostgreSQL.',
  },
  {
    index: '06',
    icon: Terminal,
    title: 'Custom Software',
    description:
      'Developing tailored software solutions to solve specific business problems and automate workflows.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function ServicesSection() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 sm:py-32 border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
            {t.services.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3">
            {t.services.title}
          </h2>
        </m.div>

        <m.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {services.map((service) => (
            <m.div
              key={service.title}
              variants={cardVariants}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              className="group p-7 rounded-2xl bg-surface border border-border hover:border-primary/50 hover:bg-surface-hover transition-colors duration-300 flex flex-col justify-between gap-6"
            >
              <div className="w-11 h-11 rounded-xl bg-background border border-border flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-background group-hover:scale-105 transition-all duration-300">
                <service.icon size={20} />
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground mb-2">{service.title}</h3>
                <p className="text-sm text-foreground/65 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </m.div>
          ))}
        </m.div>
      </div>
    </section>
  );
}
