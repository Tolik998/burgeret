import { restaurant } from './restaurant';

/**
 * JSON-LD structured data (schema.org Restaurant / FastFoodRestaurant) for SEO.
 * No aggregateRating / reviews are included by design (brief: no fake ratings).
 */
export function restaurantJsonLd(baseUrl = 'https://burger-et.kz') {
  return {
    '@context': 'https://schema.org',
    '@type': 'FastFoodRestaurant',
    name: restaurant.name,
    description:
      'Премиальные турецкие бургеры в Кокшетау. Свежая говядина, свежие булочки, натуральные ингредиенты. Работаем 24/7.',
    url: baseUrl,
    telephone: restaurant.phone,
    servesCuisine: ['Burgers', 'Fast Food', 'Turkish', 'Street Food'],
    priceRange: '₸₸',
    image: [
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600&q=80',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'ул. Акан Серэ, 93',
      addressLocality: restaurant.city,
      addressRegion: restaurant.region,
      addressCountry: restaurant.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: restaurant.geo.lat,
      longitude: restaurant.geo.lng,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    sameAs: [restaurant.social.instagram],
    hasMenu: `${baseUrl}#menu`,
    potentialAction: {
      '@type': 'OrderAction',
      target: restaurant.social.instagram,
      deliveryMethod: 'https://schema.org/OnSitePickup',
    },
  };
}
