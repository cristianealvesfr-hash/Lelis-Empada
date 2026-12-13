import type { Product } from './data';

export interface NatalCategory {
  id: string;
  label: string;
  img: string;
  products: Product[];
}

export const NATAL_CATEGORIES: NatalCategory[] = [
  {
    id: 'natal-empadas-simples',
    label: 'Empadas Simples',
    img: '/empadas_real.jpg',
    products: [
      { id: 'nat-es-1', category: 'simples', code: 'NES01', title: 'Lombinho', priceNormal: 0, priceFesta: 2.50, imageUrl: '/empadas_real.jpg', isAvailableNow: true },
      { id: 'nat-es-2', category: 'simples', code: 'NES02', title: 'Frango com queijo', priceNormal: 0, priceFesta: 2.50, imageUrl: '/frango com queijo.jpeg', isAvailableNow: true },
      { id: 'nat-es-3', category: 'simples', code: 'NES03', title: 'Frango cremoso', priceNormal: 0, priceFesta: 2.50, imageUrl: '/empadas_real.jpg', isAvailableNow: true },
      { id: 'nat-es-4', category: 'simples', code: 'NES04', title: 'Frango com bacon', priceNormal: 0, priceFesta: 2.50, imageUrl: '/empadas_real.jpg', isAvailableNow: true },
      { id: 'nat-es-5', category: 'simples', code: 'NES05', title: 'Peito de peru', priceNormal: 0, priceFesta: 2.50, imageUrl: '/empadas_real.jpg', isAvailableNow: true },
      { id: 'nat-es-6', category: 'simples', code: 'NES06', title: 'Queijo com cebola caramelizada', priceNormal: 0, priceFesta: 2.50, imageUrl: '/empadas_real.jpg', isAvailableNow: true },
      { id: 'nat-es-7', category: 'simples', code: 'NES07', title: 'Calabresa Acebolado', priceNormal: 0, priceFesta: 2.50, imageUrl: '/calabresa acebolado.jpeg', isAvailableNow: true },
      { id: 'nat-es-8', category: 'simples', code: 'NES08', title: 'Romeu e julieta', priceNormal: 0, priceFesta: 2.50, imageUrl: '/empadas_real.jpg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-empadas-especiais',
    label: 'Empadas Especiais',
    img: '/empadas_especiais_natal.jpg',
    products: [
      { id: 'nat-ee-1', category: 'especiais', code: 'NEE01', title: 'Camarão com requeijão', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-2', category: 'especiais', code: 'NEE02', title: 'Camarão puro', priceNormal: 0, priceFesta: 3.20, imageUrl: '/Camarão.jpeg', isAvailableNow: true },
      { id: 'nat-ee-3', category: 'especiais', code: 'NEE03', title: 'Sertanejo', priceNormal: 0, priceFesta: 3.20, imageUrl: '/sertanejo.jpeg', isAvailableNow: true },
      { id: 'nat-ee-4', category: 'especiais', code: 'NEE04', title: 'Queijo reino com geleia de damasco', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-5', category: 'especiais', code: 'NEE05', title: 'Presunto de parma', priceNormal: 0, priceFesta: 3.40, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-6', category: 'especiais', code: 'NEE06', title: 'Mix de presunto de parma com nozes e pera caramelizada', priceNormal: 0, priceFesta: 3.40, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-7', category: 'especiais', code: 'NEE07', title: 'Carne seca com queijo coalho', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-8', category: 'especiais', code: 'NEE08', title: 'Salmão com geleia de maracujá', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-9', category: 'especiais', code: 'NEE09', title: 'Costela com barbecue', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-10', category: 'especiais', code: 'NEE10', title: 'Bacalhau com azeitonas', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-11', category: 'especiais', code: 'NEE11', title: 'Queijo coalho com banana caramelizada', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-12', category: 'especiais', code: 'NEE12', title: 'Queijo gouda com frutas vermelhas', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-13', category: 'especiais', code: 'NEE13', title: 'Peito de peru com castanha caramelizada', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
      { id: 'nat-ee-14', category: 'especiais', code: 'NEE14', title: 'Gorgonzola com nozes', priceNormal: 0, priceFesta: 3.20, imageUrl: '/empadas_especiais_natal.jpg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-quiches',
    label: 'Quiches',
    img: '/calabresa acebolado.jpeg',
    products: [
      { id: 'nat-q-1', category: 'quiche', code: 'NQ01', title: 'Camarão com requeijão', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 190,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 190.00, imageUrl: '/camarao_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-q-2', category: 'quiche', code: 'NQ02', title: 'Sertanejo', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/sertanejo.jpeg', isAvailableNow: true },
      { id: 'nat-q-3', category: 'quiche', code: 'NQ03', title: 'Queijo reino com geleia de damasco', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-4', category: 'quiche', code: 'NQ04', title: 'Carne seca com queijo coalho', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 190,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 190.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-5', category: 'quiche', code: 'NQ05', title: 'Salmão com geleia de maracujá', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-6', category: 'quiche', code: 'NQ06', title: 'Costela com barbecue', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-7', category: 'quiche', code: 'NQ07', title: 'Bacalhau com azeitonas', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-8', category: 'quiche', code: 'NQ08', title: 'Queijo coalho com banana caramelizada', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-9', category: 'quiche', code: 'NQ09', title: 'Frango com geleia de pimenta', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-10', category: 'quiche', code: 'NQ10', title: 'Queijo gouda com geleia de frutas vermelhas', description: 'Sabor Especial • Quiche Médio (R$ 98,00) ou Grande (R$ 185,00)', priceNormal: 0, priceFesta: 0, priceMedia: 98.00, priceGrande: 185.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-11', category: 'quiche', code: 'NQ11', title: 'Frango com queijo', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 125,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 125.00, imageUrl: '/frango com queijo.jpeg', isAvailableNow: true },
      { id: 'nat-q-12', category: 'quiche', code: 'NQ12', title: 'Peito de peru com queijo', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 135,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 135.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-13', category: 'quiche', code: 'NQ13', title: 'Peito de peru com bacon', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 140,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 140.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-14', category: 'quiche', code: 'NQ14', title: 'Calabresa acebolado', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 135,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 135.00, imageUrl: '/calabresa acebolado.jpeg', isAvailableNow: true },
      { id: 'nat-q-15', category: 'quiche', code: 'NQ15', title: 'Tropical com abacaxi caramelizada', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 135,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 135.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-16', category: 'quiche', code: 'NQ16', title: 'Ricota com provolone e espinafre', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 135,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 135.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
      { id: 'nat-q-17', category: 'quiche', code: 'NQ17', title: 'Napolitano', description: 'Sabor Simples • Quiche Médio (R$ 85,00) ou Grande (R$ 135,00)', priceNormal: 0, priceFesta: 0, priceMedia: 85.00, priceGrande: 135.00, imageUrl: '/quiche.jpg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-cheesecake',
    label: 'Cheesecake Salgado',
    img: '/cheesecake_salgado_oficial.jpeg',
    products: [
      { id: 'nat-ch-1', category: 'cheesecake', code: 'NCH01', title: 'Camarão amanteigado com provolone e parmesão', description: 'Tamanho 20cm • Base massa de empada com creme de cream cheese e parmesão.', priceNormal: 220.00, priceFesta: 0, imageUrl: '/cheesecake_salgado_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ch-2', category: 'cheesecake', code: 'NCH02', title: 'Tomatinho assado com gorgonzola e parmesão', description: 'Tamanho 20cm • Base massa de empada com creme de cream cheese e parmesão.', priceNormal: 190.00, priceFesta: 0, imageUrl: '/cheesecake_salgado_oficial.jpeg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-quibe',
    label: 'Quibe Recheado',
    img: '/quibe_oficial.jpeg',
    products: [
      { id: 'nat-qb-1', category: 'quibe', code: 'NQB01', title: 'Tradicional', description: 'Quibe recheado assado (Mínimo 30 unidades).', priceNormal: 0, priceFesta: 2.90, imageUrl: '/quibe_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-qb-2', category: 'quibe', code: 'NQB02', title: 'Geleia de pimenta', description: 'Quibe recheado assado (Mínimo 30 unidades).', priceNormal: 0, priceFesta: 3.10, imageUrl: '/quibe_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-qb-3', category: 'quibe', code: 'NQB03', title: 'Tomate seco com parmesão', description: 'Quibe recheado assado (Mínimo 30 unidades).', priceNormal: 0, priceFesta: 3.10, imageUrl: '/quibe_oficial.jpeg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-rocambole',
    label: 'Rocambole Salgado',
    img: '/rocambole_oficial.jpeg',
    products: [
      { id: 'nat-roc-1', category: 'rocambole', code: 'NROC01', title: 'Carne seca com cebola caramelizada', description: 'Massa de aipim.', priceNormal: 220.00, priceFesta: 0, imageUrl: '/rocambole_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-roc-2', category: 'rocambole', code: 'NROC02', title: 'Bacalhau', description: 'Massa de aipim.', priceNormal: 220.00, priceFesta: 0, imageUrl: '/rocambole_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-roc-3', category: 'rocambole', code: 'NROC03', title: 'Frango com bacon e geleia de pimenta', description: 'Massa de aipim.', priceNormal: 180.00, priceFesta: 0, imageUrl: '/rocambole_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-roc-4', category: 'rocambole', code: 'NROC04', title: 'Camarão', description: 'Massa de aipim.', priceNormal: 220.00, priceFesta: 0, imageUrl: '/rocambole_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-roc-5', category: 'rocambole', code: 'NROC05', title: 'Fumeiro com banana caramelizada', description: 'Massa de aipim.', priceNormal: 180.00, priceFesta: 0, imageUrl: '/rocambole_oficial.jpeg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-pao-saboroso',
    label: 'Pão Saboroso 30cm',
    img: '/pao_saboroso_oficial.jpeg',
    products: [
      { id: 'nat-ps-1', category: 'pao-saboroso', code: 'NPS01', title: 'Camarão', description: 'Tamanho 30cm.', priceNormal: 120.00, priceFesta: 0, imageUrl: '/pao_saboroso_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ps-2', category: 'pao-saboroso', code: 'NPS02', title: 'Reino', description: 'Tamanho 30cm.', priceNormal: 120.00, priceFesta: 0, imageUrl: '/pao_saboroso_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ps-3', category: 'pao-saboroso', code: 'NPS03', title: 'Lombinho', description: 'Tamanho 30cm.', priceNormal: 95.00, priceFesta: 0, imageUrl: '/pao_saboroso_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ps-4', category: 'pao-saboroso', code: 'NPS04', title: 'Calabresa acebolado', description: 'Tamanho 30cm.', priceNormal: 95.00, priceFesta: 0, imageUrl: '/pao_saboroso_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ps-5', category: 'pao-saboroso', code: 'NPS05', title: 'Bacalhau', description: 'Tamanho 30cm.', priceNormal: 120.00, priceFesta: 0, imageUrl: '/pao_saboroso_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ps-6', category: 'pao-saboroso', code: 'NPS06', title: 'Frango', description: 'Tamanho 30cm.', priceNormal: 95.00, priceFesta: 0, imageUrl: '/pao_saboroso_oficial.jpeg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-torta-salgada',
    label: 'Torta Salgada 22cm',
    img: '/torta_salgada_oficial.jpeg',
    products: [
      { id: 'nat-ts-1', category: 'torta-salgada', code: 'NTS01', title: 'Camarão', description: 'Tamanho 22cm.', priceNormal: 280.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-2', category: 'torta-salgada', code: 'NTS02', title: 'Bacalhau', description: 'Tamanho 22cm.', priceNormal: 280.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-3', category: 'torta-salgada', code: 'NTS03', title: 'Frango com queijo', description: 'Tamanho 22cm.', priceNormal: 200.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-4', category: 'torta-salgada', code: 'NTS04', title: 'Carne seca com queijo coalho', description: 'Tamanho 22cm.', priceNormal: 280.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-5', category: 'torta-salgada', code: 'NTS05', title: 'Carne do sol com queijo coalho', description: 'Tamanho 22cm.', priceNormal: 280.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-6', category: 'torta-salgada', code: 'NTS06', title: 'Frango com geleia de pimenta', description: 'Tamanho 22cm.', priceNormal: 230.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-7', category: 'torta-salgada', code: 'NTS07', title: 'Portuguesa', description: 'Tamanho 22cm.', priceNormal: 220.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-8', category: 'torta-salgada', code: 'NTS08', title: 'Queijo reino com geleia de damasco', description: 'Tamanho 22cm.', priceNormal: 250.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
      { id: 'nat-ts-9', category: 'torta-salgada', code: 'NTS09', title: 'Sertanejo', description: 'Tamanho 22cm.', priceNormal: 250.00, priceFesta: 0, imageUrl: '/torta_salgada_oficial.jpeg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-saladas',
    label: 'Saladas Vinagrete',
    img: '/Salada.jpeg',
    products: [
      { id: 'nat-sal-1', category: 'saladas', code: 'NSAL1', title: 'Salada Vinagrete: Camarão com kani', description: 'E sementes agridoce.', priceNormal: 0, priceFesta: 0, pricePequena: 140.00, priceGrande: 265.00, imageUrl: '/Salada.jpeg', isAvailableNow: true },
      { id: 'nat-sal-2', category: 'saladas', code: 'NSAL2', title: 'Salada Vinagrete: Lombinho canadense', description: 'Com amêndoas picadas e manga.', priceNormal: 0, priceFesta: 0, pricePequena: 140.00, priceGrande: 265.00, imageUrl: '/Salada.jpeg', isAvailableNow: true },
      { id: 'nat-sal-3', category: 'saladas', code: 'NSAL3', title: 'Salada Vinagrete: Rosbife', description: 'Com sementes agridoce, azeitonas e parmesão.', priceNormal: 0, priceFesta: 0, pricePequena: 140.00, priceGrande: 265.00, imageUrl: '/Salada.jpeg', isAvailableNow: true },
    ],
  },
  {
    id: 'natal-paozinho',
    label: 'Pãozinho Delícia',
    img: '/paozinho_real.jpg',
    products: [
      { id: 'nat-pz-1', category: 'paozinho', code: 'NPZ01', title: 'Sem recheio com queijo simples ralado', description: 'Pãozinho delícia fofinho tradicional.', priceNormal: 1.95, priceFesta: 0, imageUrl: '/paozinho_real.jpg', isAvailableNow: true },
      { id: 'nat-pz-2', category: 'paozinho', code: 'NPZ02', title: 'Com recheio e queijo simples ralado', description: 'Pãozinho delícia macio recheado com requeijão.', priceNormal: 2.35, priceFesta: 0, imageUrl: '/paozinho_real.jpg', isAvailableNow: true },
      { id: 'nat-pz-3', category: 'paozinho', code: 'NPZ03', title: 'Com recheio e parmesão ralado', description: 'Pãozinho delícia recheado e finalizado com parmesão ralado.', priceNormal: 2.60, priceFesta: 0, imageUrl: '/paozinho_real.jpg', isAvailableNow: true },
    ],
  },
];

export function getNatalProductsForCategory(category: NatalCategory): Product[] {
  return category.products;
}

export function getAllNatalProducts(): Product[] {
  return NATAL_CATEGORIES.flatMap((c) => c.products);
}
