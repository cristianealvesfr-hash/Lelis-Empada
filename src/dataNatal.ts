import { PRODUCTS, type Product } from './data';

export interface NatalCategory {
  id: string;
  label: string;
  img: string;
  badge?: string;
  subtitle?: string;
  sourceCategories?: string[];
  productIds?: string[];
}

export const NATAL_CATEGORIES: NatalCategory[] = [
  {
    id: 'natal-saladas',
    label: 'Saladas de Natal',
    img: '/Salada.jpeg',
    badge: 'NOVIDADE 2026',
    subtitle: 'Porções de 500g e 1kg preparadas com ingredientes nobres para sua ceia.',
    sourceCategories: ['saladas'],
  },
  {
    id: 'natal-terrines',
    label: 'Terrines Festivos',
    img: '/terrine_doce_e_salgado.jpeg',
    badge: 'DESTAQUE DA CEIA',
    subtitle: 'Entradas sofisticadas decoradas com frutas, nozes e castanhas caramelizadas.',
    sourceCategories: ['terrine'],
  },
  {
    id: 'natal-tacas',
    label: 'Taças Gourmet',
    img: '/taca_gourmet_oficial.jpeg',
    badge: 'PRONTO P/ SERVIR',
    subtitle: 'Camadas generosas intercaladas com cream cheese e torradinhas assadas.',
    sourceCategories: ['taca-gourmet'],
  },
  {
    id: 'natal-barca',
    label: 'Barca & Camarão',
    img: '/barca.jpg',
    badge: 'IDEAL P/ FAMÍLIA',
    subtitle: 'Barca Gourmet com 28 empadas + Camarão Encapotado e Cheesecakes Salgados.',
    sourceCategories: ['barca', 'camarao', 'cheesecake'],
  },
  {
    id: 'natal-tortas',
    label: 'Tortas & Quiches',
    img: '/torta_vienense_oficial.jpeg',
    badge: 'CEIA COMPLETA',
    subtitle: 'Torta Vienense, Torta de Maçã e Quiches especiais com sabores natalinos.',
    sourceCategories: ['torta-vienense', 'torta-maca'],
    productIds: ['qui17', 'qui18', 'qui22', 'qui27', 'qui32', 'tsa03', 'tsa15'],
  },
  {
    id: 'natal-empadas',
    label: 'Empadas de Natal',
    img: '/empadas_real.jpg',
    badge: 'SABORES NOBRES',
    subtitle: 'Chester com geleia de laranja, Bacalhau cremoso, Queijo Reino, Salmão e mais.',
    productIds: ['e13', 'e15', 'e20', 'e21', 'e23', 'e24'],
  },
];

export function getNatalProductsForCategory(category: NatalCategory): Product[] {
  const byId = category.productIds
    ? PRODUCTS.filter((p) => category.productIds!.includes(p.id))
    : [];
  const bySource = category.sourceCategories
    ? PRODUCTS.filter((p) => category.sourceCategories!.includes(p.category))
    : [];

  const seen = new Set<string>();
  const combined: Product[] = [];
  for (const item of [...bySource, ...byId]) {
    if (!seen.has(item.id)) {
      seen.add(item.id);
      combined.push(item);
    }
  }
  return combined;
}

export function getAllNatalProducts(): Product[] {
  const seen = new Set<string>();
  const all: Product[] = [];
  for (const cat of NATAL_CATEGORIES) {
    for (const p of getNatalProductsForCategory(cat)) {
      if (!seen.has(p.id)) {
        seen.add(p.id);
        all.push(p);
      }
    }
  }
  return all;
}
