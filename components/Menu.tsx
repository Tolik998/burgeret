'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Info, MessageCircle } from 'lucide-react';
import { menu } from '@/lib/menu';
import { whatsappLink } from '@/lib/restaurant';
import { formatPrice } from '@/lib/format';
import Reveal from './ui/Reveal';

const CATEGORY_ICON: Record<string, string> = {
  burgers: '🍔',
  wraps: '🌯',
  chicken: '🍗',
  snacks: '🍟',
  drinks: '🥤',
  desserts: '🍰',
};

export default function Menu() {
  const t = useTranslations('menu');
  const [active, setActive] = useState(menu[0].id);
  const cur = t('currency');

  const category = menu.find((c) => c.id === active) ?? menu[0];

  return (
    <section id="menu" className="section">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="kicker justify-center">{t('kicker')}</span>
          <h2 className="heading text-4xl sm:text-6xl">{t('title')}</h2>
          <p className="mt-5 text-base text-cream/60 sm:text-lg">{t('subtitle')}</p>
        </Reveal>

        <Reveal className="mx-auto mt-6 max-w-3xl">
          <p className="flex items-start gap-2.5 rounded-2xl border border-orange/30 bg-orange/10 px-5 py-3.5 text-sm text-orange">
            <Info className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{t('demoBadge')}</span>
          </p>
        </Reveal>

        <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-2">
          {menu.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors ${
                active === c.id
                  ? 'bg-orange text-ink'
                  : 'border border-white/15 bg-white/5 text-cream/70 hover:text-cream'
              }`}
            >
              {CATEGORY_ICON[c.id]} {t(`categories.${c.id}`)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {category.items.map((item) => (
              <div
                key={item.id}
                className={`group overflow-hidden rounded-3xl border transition-all duration-300 hover:-translate-y-1 ${
                  item.star
                    ? 'border-orange/40 bg-orange/5'
                    : 'border-white/10 bg-ink-800 hover:border-orange/30'
                }`}
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={t(`items.${item.id}.name`)}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
                  {item.star && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-orange px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-ink">
                      <Star className="h-2.5 w-2.5 fill-ink" />
                      {t('hit')}
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <h3 className="font-heading text-lg font-bold uppercase tracking-tight text-cream">
                    {t(`items.${item.id}.name`)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-cream/55">
                    {t(`items.${item.id}.desc`)}
                  </p>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="price-tag">
                      {formatPrice(item.price)} {cur}
                    </span>
                    <a
                      href={whatsappLink(
                        `Здравствуйте! Хочу заказать ${t(`items.${item.id}.name`)}.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 text-cream/60 transition-colors hover:bg-orange hover:text-ink"
                      aria-label={t('order')}
                    >
                      <MessageCircle className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
