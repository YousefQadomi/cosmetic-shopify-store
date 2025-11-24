import { Product } from './types';

export const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1490623970972-ae8bb3da443e?q=80&w=2574&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=2574&auto=format&fit=crop"
];

export const CATEGORIES = ["Skincare", "Makeup", "Fragrance", "Haircare", "Tools"];

export const BRANDS = ["Lumière", "GlowLab", "Essence", "PureBotanicals", "VelvetTouch"];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Radiance Renewal Serum",
    brand: "Lumière",
    price: 85.00,
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=800&auto=format&fit=crop", // Main
      "https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?q=80&w=800&auto=format&fit=crop", // Texture
      "https://images.unsplash.com/photo-1571781565023-40f8d4752541?q=80&w=800&auto=format&fit=crop"  // Lifestyle
    ],
    description: "A powerful serum designed to restore your skin's natural glow. Enriched with Vitamin C and Hyaluronic Acid.",
    tags: ["Best Seller", "Vegan"],
    rating: 4.8,
    reviews: 124
  },
  {
    id: "2",
    name: "Velvet Matte Lipstick",
    brand: "VelvetTouch",
    price: 32.00,
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1625093742435-098681771146?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596704017389-966c994d3f62?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Long-lasting comfort meets intense color. Our matte formula glides on effortlessly.",
    tags: ["New Arrival"],
    rating: 4.5,
    reviews: 89
  },
  {
    id: "3",
    name: "Hydrating Rose Mist",
    brand: "PureBotanicals",
    price: 28.00,
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=800&auto=format&fit=crop", // Texture/Vibe
      "https://images.unsplash.com/photo-1556228720-19777f98013e?q=80&w=800&auto=format&fit=crop" // Lifestyle
    ],
    description: "Refresh your skin instantly with our organic rose water mist. Perfect for a midday pick-me-up.",
    tags: ["Organic", "Alcohol-Free"],
    rating: 4.9,
    reviews: 210
  },
  {
    id: "4",
    name: "Midnight Jasmine Eau de Parfum",
    brand: "Essence",
    price: 120.00,
    category: "Fragrance",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1619994403073-561dfecf6380?q=80&w=800&auto=format&fit=crop"
    ],
    description: "An intoxicating blend of jasmine, sandalwood, and vanilla. Elegant and timeless.",
    tags: ["Luxury"],
    rating: 4.7,
    reviews: 56
  },
  {
    id: "5",
    name: "Silk Protein Hair Mask",
    brand: "GlowLab",
    price: 45.00,
    category: "Haircare",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Deep conditioning treatment for dry and damaged hair. Restores shine and elasticity.",
    tags: ["Best Seller"],
    rating: 4.6,
    reviews: 140
  },
  {
    id: "6",
    name: "Sculpting Gua Sha Tool",
    brand: "Lumière",
    price: 25.00,
    category: "Tools",
    image: "https://images.unsplash.com/photo-1591343395082-e120087004b4?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1591343395082-e120087004b4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1615397349754-c5204588a56b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Real Rose Quartz tool for facial massage and lymphatic drainage. Reduce puffiness naturally.",
    tags: [],
    rating: 4.9,
    reviews: 300
  },
  {
    id: "7",
    name: "Luminous Foundation",
    brand: "VelvetTouch",
    price: 48.00,
    category: "Makeup",
    image: "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1631729371254-42c2892f0e6e?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Medium coverage foundation with a dewy finish for a natural, skin-like look.",
    tags: ["Cruelty Free"],
    rating: 4.4,
    reviews: 78
  },
  {
    id: "8",
    name: "Night Recovery Cream",
    brand: "PureBotanicals",
    price: 65.00,
    category: "Skincare",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=800&auto=format&fit=crop",
    images: [
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556228578-f67b575d5032?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Intensive repair cream that works while you sleep. Wake up to plump, hydrated skin.",
    tags: ["Anti-Aging"],
    rating: 4.8,
    reviews: 156
  }
];