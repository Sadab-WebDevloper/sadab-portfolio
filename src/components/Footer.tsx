'use client';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-8 border-b border-border/70">
          <div>
            <Link href="#hero" className="text-xl font-bold tracking-tight text-foreground">
              Sadab Mamu<span className="text-primary">.</span>
            </Link>
            <p className="text-sm text-foreground/55 mt-1">{t.footer.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://github.com/Sadab-WebDevloper"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              GitHub <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.linkedin.com/in/mohmad-sadab-mamu-a73707338/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              LinkedIn <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.instagram.com/sadab_mamu/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              Instagram <ArrowUpRight size={14} />
            </a>
            <a
              href="https://www.facebook.com/sadab.mamu.7"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-foreground/70 hover:text-primary transition-colors"
              aria-label="Facebook"
            >
              Facebook <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-foreground/45">
          <p>
            &copy; {new Date().getFullYear()} Mohmad Sadab Mamu. {t.footer.rights}
          </p>
          <p>Himmatnagar, Gujarat • India</p>
        </div>
      </div>
    </footer>
  );
}
