'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { m, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useLanguage } from '@/context/LanguageContext';
import { LANGUAGES } from '@/lib/translations';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { title: t.nav.about, path: '#about' },
    { title: t.nav.skills, path: '#skills' },
    { title: t.nav.experience, path: '#experience' },
    { title: t.nav.work, path: '#projects' },
    { title: t.nav.services, path: '#services' },
    { title: t.nav.contact, path: '#contact' },
  ];

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    let rafId = 0;

    const updateScrolled = () => {
      rafId = 0;
      const scrolled = window.scrollY > 36;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrolled);
      }
    };

    updateScrolled();
    window.addEventListener('scroll', handleScroll, { passive: true });

    const sectionIds = ['hero', 'about', 'skills', 'experience', 'projects', 'services', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));

    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  const handleMobileNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const id = path.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <m.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,box-shadow] duration-300',
        isScrolled
          ? 'bg-background/85 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.45)] py-3.5'
          : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center gap-4">
        {/* Brand (Left) */}
        <Link href="#hero" className="flex items-center gap-3 group shrink-0 justify-self-start">
          <span className="w-8 h-8 rounded-lg bg-foreground text-background font-mono font-bold text-xs flex items-center justify-center tracking-tighter group-hover:bg-primary transition-colors">
            SM
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-foreground font-semibold text-sm tracking-tight group-hover:text-primary transition-colors">
              Sadab Mamu
            </span>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-foreground/45 mt-1">
              {t.nav.subtitle}
            </span>
          </div>
        </Link>

        {/* Desktop Nav (Dead Center) */}
        <nav className="hidden lg:flex items-center justify-center gap-1 bg-surface/85 border border-white/10 rounded-full px-2 py-1.5 backdrop-blur-md justify-self-center shadow-[0_8px_30px_rgba(0,0,0,0.35)]">
          {navLinks.map((link) => {
            const isActive = activeSection === link.path.substring(1);
            return (
              <Link
                key={link.path}
                href={link.path}
                className={cn(
                  'relative px-4 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors duration-200 whitespace-nowrap',
                  isActive
                    ? 'bg-foreground text-background font-semibold'
                    : 'text-foreground/65 hover:text-foreground hover:bg-surface-hover'
                )}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Right: Language Switcher + CTA + Mobile Toggle */}
        <div className="flex items-center gap-2.5 justify-self-end">
          {/* Language Dropdown */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-label="Select language"
              aria-expanded={langMenuOpen}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-surface border border-white/10 hover:border-primary/60 text-xs font-mono text-foreground/85 hover:text-primary transition-colors"
            >
              <Globe size={13} className="text-primary" />
              <span>{currentLang.short}</span>
              <ChevronDown
                size={12}
                className={cn('transition-transform duration-200', langMenuOpen && 'rotate-180')}
              />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <m.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-44 p-1.5 rounded-2xl bg-surface/95 backdrop-blur-xl border border-white/10 shadow-2xl z-50"
                >
                  {LANGUAGES.map((lang) => {
                    const selected = lang.code === language;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangMenuOpen(false);
                        }}
                        className={cn(
                          'w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors',
                          selected
                            ? 'bg-primary/15 text-primary font-semibold'
                            : 'text-foreground/80 hover:bg-surface-hover hover:text-foreground'
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-foreground/45 w-5">
                            {lang.short}
                          </span>
                          <span>{lang.nativeName}</span>
                        </span>
                        {selected && <Check size={13} className="text-primary" />}
                      </button>
                    );
                  })}
                </m.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface border border-white/10 hover:border-primary/60 text-xs font-semibold tracking-wide text-foreground hover:text-primary transition-colors whitespace-nowrap"
          >
            {t.nav.letsTalk} <ArrowUpRight size={14} />
          </Link>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 rounded-lg bg-surface border border-white/10 text-foreground/80 hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden absolute top-full left-4 right-4 mt-2 p-4 rounded-2xl bg-surface/95 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col gap-1"
          >
            {navLinks.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => handleMobileNav(e, link.path)}
                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium text-foreground/85 hover:bg-surface-hover hover:text-primary transition-colors"
              >
                <span>{link.title}</span>
                <ArrowUpRight size={14} className="text-foreground/40" />
              </a>
            ))}
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}
