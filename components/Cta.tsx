'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { MessageCircle, Phone } from 'lucide-react';
import { restaurant, WHATSAPP_DEFAULT } from '@/lib/restaurant';
import Reveal from './ui/Reveal';

export default function Cta() {
  const t = useTranslations('cta');

  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1576866209830-429fdb53eee0?w=1920&q=80"
          alt="Burger.et — настоящий вкус"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/40" />
      </div>

      <div className="container-x relative z-10 text-center">
        <Reveal>
          <h2 className="heading mx-auto max-w-3xl text-4xl sm:text-6xl">
            {t('title')}
          </h2>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href={WHATSAPP_DEFAULT}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !px-9 !py-4 text-base"
            >
              <MessageCircle className="h-5 w-5" />
              {t('whatsapp')}
            </a>
            <a
              href={`tel:+${restaurant.phoneRaw}`}
              className="btn-ghost !px-9 !py-4 text-base"
            >
              <Phone className="h-5 w-5" />
              {t('call')}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
