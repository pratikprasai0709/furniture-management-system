/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Category, User, Order } from '../types';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'sofas',
    name: 'Sofas & Couches',
    slug: 'sofas',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80',
    description: 'Luxurious comfort and elegant modern designs for your living space.'
  },
  {
    id: 'chairs',
    name: 'Accent Chairs',
    slug: 'chairs',
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=800&q=80',
    description: 'Elegantly sculpted seating, from occasional armchairs to desk comfort.'
  },
  {
    id: 'tables',
    name: 'Dining & Coffee Tables',
    slug: 'tables',
    image: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80',
    description: 'Exquisitely crafted surfaces made with natural timber and stonework.'
  },
  {
    id: 'beds',
    name: 'Beds & Mattresses',
    slug: 'beds',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80',
    description: 'Serene frameworks and luxury bedding for peaceful nights.'
  },
  {
    id: 'lighting',
    name: 'Modern Lighting',
    slug: 'lighting',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    description: 'Sculptural lamps and ambient lighting fixtures that set the tone.'
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Aurelia Bouclé Curved Sofa',
    price: 1899,
    originalPrice: 2200,
    category: 'sofas',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Enwrapped in premium high-texture cream-white bouclé, the Aurelia curving silhouette brings organic fluidity and unparalleled luxury to any modern living room. Featuring high-density foam filling and solid hardwood inner framing.',
    rating: 4.8,
    reviewsCount: 42,
    specs: {
      material: 'Cream-White Bouclé Fabric, Birch Frame',
      dimensions: '240cm W x 95cm D x 78cm H',
      weight: '62 kg',
      assemblyRequired: false,
      colors: ['Cream White', 'Charcoal Gray', 'Olive Velvet']
    },
    stock: 8,
    featured: true
  },
  {
    id: 'p2',
    name: 'Nouveau Mid-Century Lounge Chair',
    price: 549,
    originalPrice: 650,
    category: 'chairs',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'A design classic reimagined. Crafted from molded walnut plywood and hand-selected top-grain aniline leather. Comes with a matching posture profile and dynamic backward tilt for the lounge-centric connoisseur.',
    rating: 4.9,
    reviewsCount: 128,
    specs: {
      material: 'American Walnut Veneer, Top-Grain Aniline Leather',
      dimensions: '85cm W x 85cm D x 80cm H',
      weight: '24 kg',
      assemblyRequired: true,
      colors: ['Cognac Leather', 'Espresso Black', 'Forest Green']
    },
    stock: 15,
    featured: true
  },
  {
    id: 'p3',
    name: 'Travertine Solid Dining Table',
    price: 1299,
    category: 'tables',
    images: [
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Hewn from a solid block of warm Italian travertine, this dining table seats up to 6 guests. Features natural pitted textures filled and hand-polished with a matte finish. Every single piece yields unique organic marbling patterns.',
    rating: 4.7,
    reviewsCount: 19,
    specs: {
      material: 'Italian Travertine Stone',
      dimensions: '180cm L x 90cm W x 75cm H',
      weight: '110 kg',
      assemblyRequired: true,
      colors: ['Ivory Travertine', 'Silver Wave Marble']
    },
    stock: 4,
    featured: true
  },
  {
    id: 'p4',
    name: 'Soren Oak Floating Bed Frame',
    price: 1450,
    originalPrice: 1600,
    category: 'beds',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'The Soren creates a beautiful optical illusion of floating above the bedroom floor. Constructed with premium white oak timbers with mitered joints and finished with an organic non-toxic natural oil coat to showcase the natural wood grains.',
    rating: 4.9,
    reviewsCount: 31,
    specs: {
      material: 'Solid White Oak Wood, Slatted Pine Platform',
      dimensions: '215cm L x 172cm W x 90cm H (Queen Size)',
      weight: '85 kg',
      assemblyRequired: true,
      colors: ['Natural Oak', 'Smoked Walnut']
    },
    stock: 6,
    featured: true
  },
  {
    id: 'p5',
    name: 'Sphaera Brass Pendant Lamp',
    price: 299,
    originalPrice: 399,
    category: 'lighting',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Featuring three hand-blown frosted glass globes structured on an asymmetrical brushed-brass armature, the Sphaera projects gorgeous, diffuse warming ambient light across your modern minimalist table or kitchen island.',
    rating: 4.6,
    reviewsCount: 56,
    specs: {
      material: 'Brushed Brass, Frosted Opal Glass',
      dimensions: '90cm L x 45cm H',
      weight: '4.5 kg',
      assemblyRequired: true,
      colors: ['Brushed Brass', 'Satin Black']
    },
    stock: 22,
    featured: false
  },
  {
    id: 'p6',
    name: 'Kobenhavn Slatted Media Console',
    price: 899,
    category: 'tables', // Can use tables/storage
    images: [
      'https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1601887389937-0b02c26b6c3c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Scandinavian-inspired lowboard structured with delicate horizontal vertical wood slats that allow remote control IR signals to pass through easily. Equipped with premium slow-close magnetic latches and cord routing guides.',
    rating: 4.8,
    reviewsCount: 22,
    specs: {
      material: 'MDF core with Solid Oak Slats & Veneers',
      dimensions: '160cm W x 45cm D x 50cm H',
      weight: '41 kg',
      assemblyRequired: false,
      colors: ['Natural Oak', 'Teak', 'Ebonized Black']
    },
    stock: 9,
    featured: false
  },
  {
    id: 'p7',
    name: 'Elysian Velvet Accent Armchair',
    price: 420,
    category: 'chairs',
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6dbf27?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1501183007986-d0d080b147f9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Sublimely plush and inviting, the Elysian contours and wraps you in comfort. With low slung seating, velvet upholstery, and sleek gold-pVD coated stainless stilt legs, it serves as the ultimate luxurious bedroom or study alcove centerpiece.',
    rating: 4.5,
    reviewsCount: 15,
    specs: {
      material: 'Italian Cotton-Velvet Upholstery, PVD Gold Legs',
      dimensions: '75cm W x 80cm D x 82cm H',
      weight: '18 kg',
      assemblyRequired: false,
      colors: ['Olive Velvet', 'Blush Pink', 'Royal Navy']
    },
    stock: 12,
    featured: false
  },
  {
    id: 'p8',
    name: 'Nordic Wooden Bed Canopy Frame',
    price: 1690,
    category: 'beds',
    images: [
      'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'An architectural statement for the bedroom. This gorgeous, hand-planed solid ash canopy frame forms a perfect minimalist cube around your bed. Drapery can be added easily, or left exposed for a modern Scandinavian look.',
    rating: 4.9,
    reviewsCount: 8,
    specs: {
      material: 'Solid Ash Wood and Pine Slats',
      dimensions: '220cm L x 195cm W x 210cm H',
      weight: '98 kg',
      assemblyRequired: true,
      colors: ['Blonde Ash', 'Smoked Espresso']
    },
    stock: 3,
    featured: false
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    name: 'Pratik Prasai',
    email: 'pratikprasai667@gmail.com',
    role: 'admin',
    blocked: false,
    joinedAt: '2026-01-10T14:32:00Z',
    phone: '+977-9801234567',
    address: 'Kapan, Kathmandu, Nepal'
  },
  {
    id: 'u2',
    name: 'Sophia Loren',
    email: 'sophia@example.com',
    role: 'user',
    blocked: false,
    joinedAt: '2026-02-15T09:12:00Z',
    phone: '+1-555-0199',
    address: '882 Sunset Blvd, Los Angeles, CA'
  },
  {
    id: 'u3',
    name: 'Kenji Sato',
    email: 'kenji@example.com',
    role: 'user',
    blocked: true, // Show blocking works!
    joinedAt: '2026-03-01T11:45:00Z',
    phone: '+81-90-1234-5678',
    address: '2-16-1 Shibuya, Tokyo, Japan'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-8041',
    customerName: 'Sophia Loren',
    customerEmail: 'sophia@example.com',
    customerPhone: '+1-555-0199',
    shippingAddress: '882 Sunset Blvd, Los Angeles, CA',
    items: [
      {
        productId: 'p2',
        name: 'Nouveau Mid-Century Lounge Chair',
        price: 549,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=200&q=80',
        selectedColor: 'Cognac Leather'
      },
      {
        productId: 'p5',
        name: 'Sphaera Brass Pendant Lamp',
        price: 299,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=200&q=80',
        selectedColor: 'Brushed Brass'
      }
    ],
    paymentMethod: 'Card',
    totalAmount: 1147,
    status: 'Delivered',
    createdAt: '2026-05-10T14:23:00Z'
  },
  {
    id: 'ORD-4491',
    customerName: 'Pratik Prasai',
    customerEmail: 'pratikprasai667@gmail.com',
    customerPhone: '+977-9801234567',
    shippingAddress: 'Kapan, Kathmandu, Nepal',
    items: [
      {
        productId: 'p1',
        name: 'Aurelia Bouclé Curved Sofa',
        price: 1899,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=200&q=80',
        selectedColor: 'Cream White'
      }
    ],
    paymentMethod: 'COD',
    totalAmount: 1899,
    status: 'Pending',
    createdAt: '2026-05-25T11:10:00Z'
  }
];
