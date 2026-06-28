/**
 * Central configuration for "Burger.et" — a premium Turkish burger franchise
 * fast-food brand in Kokshetau. Single source of truth.
 */

export const restaurant = {
  name: 'Burger.et',
  city: 'Кокшетау',
  region: 'Акмолинская область',
  country: 'KZ',
  address: 'ул. Акан Серэ, 93, Кокшетау',
  addressFull: 'ул. Акан Серэ, 93, Кокшетау, Акмолинская область, Казахстан',

  phone: '+7 701 542 03 03',
  phoneRaw: '77015420303',

  hours: {
    label: 'Открыты 24/7',
  },

  // Kokshetau centre — placeholder coordinates for the map embed.
  geo: {
    lat: 53.2833,
    lng: 69.3833,
  },

  social: {
    instagram: 'https://www.instagram.com/burger.et.kokshetau',
    instagramHandle: 'burger.et.kokshetau',
  },
} as const;

/** Build a WhatsApp deep link with an optional pre-filled message. */
export function whatsappLink(message?: string): string {
  const text = message ?? 'Здравствуйте! Хочу сделать заказ в Burger.et.';
  return `https://wa.me/${restaurant.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export const WHATSAPP_DEFAULT = whatsappLink();
