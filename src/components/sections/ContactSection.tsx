'use client';
import { m } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactSection() {
  const { t } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: '' });

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus({ type: 'error', message: result.error || 'Failed to send message.' });
      }
    } catch {
      setStatus({ type: 'error', message: 'An unexpected error occurred.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Studio Info */}
          <m.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col gap-8"
          >
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-primary">
                {t.contact.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] mt-3">
                {t.contact.title}
              </h2>
              <p className="text-sm sm:text-base text-foreground/60 mt-4 leading-relaxed">
                {t.contact.subtitle}
              </p>
            </div>

            <div className="divide-y divide-border border-y border-border">
              <div className="py-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface border border-border text-primary flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-foreground/45">
                    {t.contact.emailLabel}
                  </div>
                  <a
                    href="mailto:sadabmamu3@gmail.com"
                    className="text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors"
                  >
                    sadabmamu3@gmail.com
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface border border-border text-primary flex items-center justify-center shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-foreground/45">
                    {t.contact.phoneLabel}
                  </div>
                  <a
                    href="tel:+919510574790"
                    className="text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors"
                  >
                    +91 9510574790
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-surface border border-border text-primary flex items-center justify-center shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-foreground/45">
                    {t.contact.locationLabel}
                  </div>
                  <p className="text-sm sm:text-base font-medium text-foreground">
                    Himmatnagar, Gujarat, India
                  </p>
                </div>
              </div>
            </div>
          </m.div>

          {/* Right Form */}
          <m.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="p-7 sm:p-9 rounded-3xl bg-surface border border-border hover:border-border/80 transition-colors flex flex-col gap-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-foreground/70">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder={t.contact.namePlaceholder}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-foreground/70">
                    {t.contact.emailFieldLabel}
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="sadab@example.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-xs font-mono uppercase tracking-wider text-foreground/70">
                  {t.contact.subjectLabel}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder={t.contact.subjectPlaceholder}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-foreground/70">
                  {t.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  maxLength={2000}
                  rows={5}
                  className="px-4 py-3 rounded-xl bg-background border border-border text-sm text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder={t.contact.messagePlaceholder}
                />
              </div>

              {status.message && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      : 'bg-red-500/10 text-red-400 border border-red-500/20'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:scale-[1.01] transition-all mt-1 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> {t.contact.sendingButton}
                  </>
                ) : (
                  <>
                    <Send size={16} /> {t.contact.sendButton}
                  </>
                )}
              </button>
            </form>
          </m.div>
        </div>
      </div>
    </section>
  );
}
