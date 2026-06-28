/**
 * DEMO menu structure for Burger.et — premium Turkish burger franchise.
 * Item display names/descriptions live in messages/*.json under `menu.items.<id>`.
 *
 * NOTE (shown in UI): "Демо-меню для презентации. Итоговый ассортимент и цены
 * согласовываются с заведением."
 */

export interface MenuItem {
  id: string;
  price: number;
  image: string;
  /** highlighted hit / bestseller */
  star?: boolean;
}

export interface MenuCategory {
  id: string;
  items: MenuItem[];
}

export const menu: MenuCategory[] = [
  {
    id: 'burgers',
    items: [
      {
        id: 'classicBeef',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80',
      },
      {
        id: 'doubleCheese',
        price: 2400,
        star: true,
        image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&q=80',
      },
      {
        id: 'turkishSpicy',
        price: 2200,
        star: true,
        image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=800&q=80',
      },
      {
        id: 'baconDeluxe',
        price: 2600,
        image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=800&q=80',
      },
      {
        id: 'bigEt',
        price: 3200,
        star: true,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=800&q=80',
      },
    ],
  },
  {
    id: 'wraps',
    items: [
      {
        id: 'wrapChicken',
        price: 1600,
        image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800&q=80',
      },
      {
        id: 'wrapBeef',
        price: 1800,
        image: 'https://images.unsplash.com/photo-1599974693929-2125f12c5a76?w=800&q=80',
      },
      {
        id: 'wrapSpicy',
        price: 1700,
        image: 'https://images.unsplash.com/photo-1565299543923-37dd37887442?w=800&q=80',
      },
    ],
  },
  {
    id: 'chicken',
    items: [
      {
        id: 'crispyBurger',
        price: 2000,
        image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800&q=80',
      },
      {
        id: 'nuggets',
        price: 1500,
        image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=800&q=80',
      },
      {
        id: 'wings',
        price: 1900,
        star: true,
        image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800&q=80',
      },
    ],
  },
  {
    id: 'snacks',
    items: [
      {
        id: 'friesClassic',
        price: 900,
        image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=800&q=80',
      },
      {
        id: 'friesCheese',
        price: 1300,
        star: true,
        image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&q=80',
      },
      {
        id: 'onionRings',
        price: 1100,
        image: 'https://images.unsplash.com/photo-1619881590738-a111d176d906?w=800&q=80',
      },
    ],
  },
  {
    id: 'drinks',
    items: [
      {
        id: 'cola',
        price: 600,
        image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800&q=80',
      },
      {
        id: 'lemonade',
        price: 800,
        image: 'https://images.unsplash.com/photo-1437418747212-8d9709afab22?w=800&q=80',
      },
      {
        id: 'milkshake',
        price: 1200,
        star: true,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&q=80',
      },
    ],
  },
  {
    id: 'desserts',
    items: [
      {
        id: 'churros',
        price: 1000,
        image: 'https://images.unsplash.com/photo-1624471560039-d76632b27347?w=800&q=80',
      },
      {
        id: 'brownie',
        price: 1100,
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&q=80',
      },
    ],
  },
];

export const menuItemCount = menu.reduce((sum, c) => sum + c.items.length, 0);
