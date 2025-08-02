export interface Product {
  id: number;
  name: string;
  category: 'sim' | 'phone';
  price: number;
  discountPrice?: number;
  image: string;
  description: string;
  specifications?: string[];
  countryCode?: string;
  stock: number;
  rating: number;
  bestSeller?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Carte SIM Internationale Premium",
    category: "sim",
    price: 24.99,
    discountPrice: 19.99,
    image: "https://images.unsplash.com/photo-1598765053205-7c1832742b6a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Carte SIM prépayée compatible dans plus de 100 pays avec data 4G illimitée.",
    specifications: ["Données 4G/5G", "Validité 30 jours", "Compatible tous opérateurs"],
    countryCode: "INT",
    stock: 150,
    rating: 4.8,
    bestSeller: true
  },
  {
    id: 2,
    name: "Carte SIM Europe Voyageur",
    category: "sim",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1585998970941-5c113aafa0d7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Idéale pour les voyageurs en Europe avec appels illimités dans toute l'UE.",
    specifications: ["Données 4G", "Validité 14 jours", "Appels illimités UE"],
    countryCode: "EU",
    stock: 200,
    rating: 4.6
  },
  {
    id: 3,
    name: "Carte SIM Asie-Pacifique",
    category: "sim",
    price: 29.99,
    discountPrice: 24.99,
    image: "https://images.unsplash.com/photo-1598346762291-aee88549193f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Couverture complète dans 15 pays d'Asie avec data haute vitesse.",
    specifications: ["Données 4G", "Validité 21 jours", "Support 24/7"],
    countryCode: "APAC",
    stock: 85,
    rating: 4.5
  },
  {
    id: 4,
    name: "Smartphone XPro 12",
    category: "phone",
    price: 899.99,
    discountPrice: 799.99,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Smartphone haut de gamme avec écran AMOLED et caméra professionnelle.",
    specifications: ["Écran 6.7 pouces", "RAM 12GB", "Stockage 256GB", "Batterie 5000mAh"],
    stock: 45,
    rating: 4.9,
    bestSeller: true
  },
  {
    id: 5,
    name: "Téléphone LitePhone S",
    category: "phone",
    price: 399.99,
    image: "https://images.unsplash.com/photo-1621330396173-e41b1cafd17f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Téléphone léger et élégant avec un excellent rapport qualité-prix.",
    specifications: ["Écran 6.2 pouces", "RAM 6GB", "Stockage 128GB", "Batterie 4500mAh"],
    stock: 78,
    rating: 4.3
  },
  {
    id: 6,
    name: "PowerPhone Ultra",
    category: "phone",
    price: 1299.99,
    image: "https://images.unsplash.com/photo-1592750475507-e22c8a4cc503?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Notre smartphone le plus puissant avec technologie de pointe et caméra révolutionnaire.",
    specifications: ["Écran 6.9 pouces", "RAM 16GB", "Stockage 512GB", "Batterie 6000mAh"],
    stock: 20,
    rating: 4.8
  },
  {
    id: 7,
    name: "Carte SIM Amérique du Nord",
    category: "sim",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1598765053097-2b5a82cdaf81?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Couverture complète USA, Canada et Mexique avec appels internationaux inclus.",
    specifications: ["Données 5G", "Validité 30 jours", "Appels internationaux"],
    countryCode: "NA",
    stock: 110,
    rating: 4.7
  },
  {
    id: 8,
    name: "Smartphone Business Pro",
    category: "phone",
    price: 799.99,
    discountPrice: 749.99,
    image: "https://images.unsplash.com/photo-1581993192009-5a20e759c317?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    description: "Téléphone professionnel avec sécurité renforcée et batterie longue durée.",
    specifications: ["Écran 6.5 pouces", "RAM 8GB", "Stockage 256GB", "Batterie 5500mAh"],
    stock: 30,
    rating: 4.6
  }
];

export const categories = [
  { id: "sim", name: "Cartes SIM" },
  { id: "phone", name: "Téléphones" }
];

export const countries = [
  { code: "INT", name: "International", flag: "🌎" },
  { code: "EU", name: "Europe", flag: "🇪🇺" },
  { code: "APAC", name: "Asie-Pacifique", flag: "🌏" },
  { code: "NA", name: "Amérique du Nord", flag: "🌎" }
];
