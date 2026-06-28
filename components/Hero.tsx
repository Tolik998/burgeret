'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Flame, Clock, MessageCircle, ChevronDown } from 'lucide-react';
import { WHATSAPP_DEFAULT } from '@/lib/restaurant';

export default function Hero() {
  const t = useTranslations('hero');

  const badges = [
    { icon: Flame, label: t('badgeFresh') },
    { icon: Clock, label: t('badgeHours') },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1920&q=80"
          alt="Сочный бургер Burger.et на гриле"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/70" />
      </div>

      <div className="pointer-events-none absolute -right-24 top-1/3 -z-[5] h-[26rem] w-[26rem] animate-flicker rounded-full bg-orange/20 blur-[130px]" />

      <div className="container-x relative z-10 pt-28">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="kicker"
        >
          {t('kicker')}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="heading max-w-3xl text-5xl sm:text-7xl lg:text-8xl"
        >
          {t('title')} <span className="text-orange">{t('titleAccent')}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl text-base text-cream/75 sm:text-lg"
        >
          {t('subtitle')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {badges.map((b) => (
            <span key={b.label} className="chip !border-orange/50 !text-orange">
              <b.icon className="h-3.5 w-3.5" />
              {b.label}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a href="#menu" className="btn-primary !px-8 !py-4 text-base">
            🍔 {t('ctaMenu')}
          </a>
          <a
            href={WHATSAPP_DEFAULT}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost !px-8 !py-4 text-base"
          >
            <MessageCircle className="h-5 w-5" />
            {t('cta')}
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-cream/50 hover:text-orange"
      >
        <ChevronDown className="h-7 w-7" />
      </motion.a>
    </section>
  );
}
