
export interface Perfume {
  id: string;
  name: string;
  collection: string;
  description: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  price: number;
  image: string;
  mood: 'Energetic' | 'Sophisticated' | 'Romantic' | 'Mysterious';
}

export const PERFUMES: Perfume[] = [
  {
    id: 'lumiere-noire',
    name: 'Lumière Noire',
    collection: 'Shadow & Light',
    description: 'An enigmatic blend of black pepper, damask rose, and patchouli. For those who embrace the mystery of the night.',
    topNotes: ['Black Pepper', 'Bergamot'],
    heartNotes: ['Damask Rose', 'Saffron'],
    baseNotes: ['Patchouli', 'Agarwood', 'Leather'],
    price: 185,
    image: 'https://picsum.photos/seed/perfume1/800/1000',
    mood: 'Mysterious'
  },
  {
    id: 'soleil-d-or',
    name: 'Soleil d\'Or',
    collection: 'Eternal Bloom',
    description: 'The essence of a Mediterranean summer captured in a bottle. Vibrant citrus meets golden amber.',
    topNotes: ['Mandarin', 'Lemon'],
    heartNotes: ['Jasmine', 'Orange Blossom'],
    baseNotes: ['Amber', 'White Musk'],
    price: 165,
    image: 'https://picsum.photos/seed/perfume2/800/1000',
    mood: 'Energetic'
  },
  {
    id: 'soiree-de-soie',
    name: 'Soirée de Soie',
    collection: 'Prestige Silk',
    description: 'A sophisticated harmony of iris, sandalwood, and vanilla. As smooth and elegant as raw silk.',
    topNotes: ['Iris', 'Pink Pepper'],
    heartNotes: ['Sandalwood', 'Violet'],
    baseNotes: ['Vanilla', 'Tonka Bean'],
    price: 210,
    image: 'https://picsum.photos/seed/perfume3/800/1000',
    mood: 'Sophisticated'
  },
  {
    id: 'fleur-innocente',
    name: 'Fleur Innocente',
    collection: 'Eternal Bloom',
    description: 'A delicate Bouquet of lily of the valley and white peony. Pure, fresh, and irresistibly romantic.',
    topNotes: ['Green Leaves', 'Lily of the Valley'],
    heartNotes: ['Peony', 'Magnolia'],
    baseNotes: ['Cedarwood', 'Soft Musk'],
    price: 145,
    image: 'https://picsum.photos/seed/perfume4/800/1000',
    mood: 'Romantic'
  }
];
