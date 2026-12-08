'use client';
import { m } from 'framer-motion';
import { Download, FileText, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const highlights = [
  'Proven track record of delivering scalable apps',
  'Strong problem-solving and analytical skills',
  'Excellent communication and teamwork',
  'Continuous learner staying up-to-date with tech',
];

export default function ResumeSection() {
  const { t } = useLanguage();

  return (
    <section id="resume" className="py-24 sm:py-32 border-b border-border bg-surface/40">
      <div className="max-w-7xl mx-auto px-6">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14"
        >
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
            {t.resume.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3">
            {t.resume.title}
          </h2>
        </m.div>

        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          <m.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="lg:col-span-7 p-8 rounded-3xl bg-background border border-border hover:border-primary/40 transition-colors flex flex-col justify-between gap-8"
          >
            <div className="flex items-center gap-3">
              <FileText className="text-primary" size={22} />
              <h3 className="text-xl font-bold">{t.resume.academicTitle}</h3>
            </div>

            <div className="space-y-8">
              <div className="relative pl-6 border-l border-border">
                <div className="absolute w-2.5 h-2.5 bg-primary rounded-full -left-[5.5px] top-1.5" />
                <span className="text-xs font-mono text-primary">2022 – 2025</span>
                <h4 className="text-lg font-bold text-foreground mt-1">
                  B.Tech of Computer Science &amp; Design
                </h4>
                <p className="text-sm text-foreground/75 mt-0.5">
                  A.D. Patel Institute of Technology, Anand
                </p>
                <p className="text-sm text-foreground/55 mt-2">
                  Focused on software development, UI/UX design, and computer science fundamentals.
                </p>
              </div>

              <div className="relative pl-6 border-l border-border">
                <div className="absolute w-2.5 h-2.5 bg-secondary rounded-full -left-[5.5px] top-1.5" />
                <span className="text-xs font-mono text-secondary">2019 – 2022</span>
                <h4 className="text-lg font-bold text-foreground mt-1">
                  Diploma Computer Engineering
                </h4>
                <p className="text-sm text-foreground/75 mt-0.5">
                  Kilachand Devchand Polytechnic, Patan
                </p>
                <p className="text-sm text-foreground/55 mt-2">
                  Foundational knowledge in computer engineering, programming, and system design.
                </p>
              </div>
            </div>
          </m.div>

          <m.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="lg:col-span-5 p-8 rounded-3xl bg-background border border-border hover:border-primary/40 transition-colors flex flex-col justify-between gap-8"
          >
            <div>
              <h3 className="text-xl font-bold mb-6">{t.resume.whyTitle}</h3>
              <ul className="space-y-4 text-sm text-foreground/75">
                {highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-border">
              <p className="text-xs font-mono text-foreground/50 mb-4">
                PDF • UPDATED CV • SADAB_MAMU_CV.PDF
              </p>
              <a
                href="/Sadab_Mamu_CV.pdf"
                download="Sadab_Mamu_CV.pdf"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:scale-[1.01] transition-all"
              >
                <Download size={16} /> {t.resume.downloadCta}
              </a>
            </div>
          </m.div>
        </div>
      </div>
    </section>
  );
}
