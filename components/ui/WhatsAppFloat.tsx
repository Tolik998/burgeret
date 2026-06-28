'use client';

import { MessageCircle } from 'lucide-react';
import { WHATSAPP_DEFAULT } from '@/lib/restaurant';

/** Floating mobile WhatsApp button — always reachable for ordering. */
export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_DEFAULT}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Заказать в WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 animate-pulse-ring items-center justify-center rounded-full bg-orange text-ink shadow-glow transition-transform hover:scale-110 sm:hidden"
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}
