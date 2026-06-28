'use client';

import { useTranslations } from 'next-intl';
import { Leaf, Sparkles, Zap, Clock, Smile } from 'lucide-react';
import Reveal from './ui/Reveal';

const ITEMS = [
  { key: 'fresh', icon: Leaf },
  { key: 'sauces', icon: Sparkles },
  { key: 'fast', icon: Zap },
  { key: 'hours', icon: Clock },
  { key: 'atmosphere', icon: Smile },
] as const;

export default function WhyUs() {
  const t = useTranslations('whyUs');

  return (
    <section id="whyUs" className="section bg-grid">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker justify-center">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ITEMS.map((item, i) => (
            <Reveal key={item.key} delay={i * 0.07}>
              <article className="group flex h-full flex-col items-start gap-4 rounded-3xl border border-white/10 bg-ink-800 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-orange/40">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/15 text-orange transition-transform duration-300 group-hover:scale-110">
                  <item.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-cream">
                  {t(`items.${item.key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-cream/55">
                  {t(`items.${item.key}.text`)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
