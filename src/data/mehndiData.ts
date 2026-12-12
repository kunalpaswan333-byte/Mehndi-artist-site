export const STUDIO_CONFIG = {
  brandName: 'Mehandi By Amity & Krity',
  logoSrc: '/assets/aistudio/Screenshot_2026_1211_075124_0ee26bdd.png',
  address: 'P49J+2XQ, Birpara Tea Garden, Birpara, West Bengal 735204, India',
  hours: 'Monday – Sunday · 10:00 AM – 8:00 PM',
  mapsUrl: 'https://maps.google.com/maps?q=P49J%2B2XQ,%20Birpara%20Tea%20Garden,%20Birpara,%20West%20Bengal%20735204',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=P49J%2B2XQ,%20Birpara%20Tea%20Garden,%20Birpara,%20West%20Bengal%20735204&t=&z=15&ie=UTF8&iwloc=&output=embed',
  whatsappBookingNumber: '917384686220',
  helpdeskTelUri: 'tel:+918016235566',
  helpdeskWhatsappUrl:
    'https://wa.me/918016235566?text=Hello%20Mehandi%20By%20Amity%20%26%20Krity%20Help%20Desk!%20I%20need%20assistance%20with%20an%20inquiry.',
} as const;

export type MotifArtworkId =
  | 'bridal'
  | 'arabic'
  | 'indian'
  | 'rajasthani'
  | 'moroccan'
  | 'fusion'
  | 'glitter'
  | 'kids';

export interface MehndiStyleItem {
  id: MotifArtworkId;
  index: string;
  name: string;
  subtitle: string;
  coverage: string;
  idealFor: string;
  description: string;
  defaultLayout: string;
  featured?: boolean;
}

export const MEHNDI_STYLES: MehndiStyleItem[] = [
  {
    id: 'bridal',
    index: '01',
    name: 'Bridal Mehndi',
    subtitle: 'Exclusive Designs for Brides',
    coverage: 'Full Arms & Feet',
    idealFor: 'Weddings & Reception',
    description:
      'Grand full-arm and bridal feet artistry customized with couple portraits, wedding dates, hidden groom initials, and auspicious lotus-peacock bands.',
    defaultLayout: 'Full Bridal Hands & Feet',
    featured: true,
  },
  {
    id: 'arabic',
    index: '02',
    name: 'Arabic Mehndi',
    subtitle: 'Bold & Flowing Patterns',
    coverage: 'Chic & Flowing',
    idealFor: 'Sangeet & Engagement',
    description:
      'Graceful diagonal floral trails, shaded petals, and paisley vines balanced with clean negative space—ideal for engagements, sangeet guests, and festive events.',
    defaultLayout: 'Both Hands Wrist-Length',
  },
  {
    id: 'indian',
    index: '03',
    name: 'Indian Traditional Mehndi',
    subtitle: 'Classic Heritage Artistry',
    coverage: 'Intricate & Dense',
    idealFor: 'Festivals & Weddings',
    description:
      'Dense traditional craftsmanship featuring sacred mandalas, peacocks, lotus blooms, and fine jaali net work for auspicious celebrations.',
    defaultLayout: 'Both Hands Elbow-Length',
  },
  {
    id: 'rajasthani',
    index: '04',
    name: 'Rajasthani Mehndi',
    subtitle: 'Fine Miniature Storytelling',
    coverage: 'Ultra-Fine Detail',
    idealFor: 'Royal Bridal Looks',
    description:
      'Royal Marwari miniature storytelling featuring bridal portraits, ceremonial elephants, doli processions, and symmetrical palace arches.',
    defaultLayout: 'Full Bridal Hands & Feet',
  },
  {
    id: 'moroccan',
    index: '05',
    name: 'Moroccan Mehndi',
    subtitle: 'Geometric & Modern Symmetry',
    coverage: 'Editorial & Modern',
    idealFor: 'Bridesmaids & Events',
    description:
      'Crisp tribal symmetry with diamonds, chevrons, arches, and architectural bracelet cuffs—loved by contemporary brides and bridesmaids.',
    defaultLayout: 'Both Hands Wrist-Length',
  },
  {
    id: 'fusion',
    index: '06',
    name: 'Fusion Mehndi',
    subtitle: 'Blend of Modern & Classic Styles',
    coverage: 'Bespoke Harmony',
    idealFor: 'Modern Brides & Pre-Wedding',
    description:
      'A refined blend of minimalist jewelry-chain motifs paired with rich traditional floral cuffs—crafted to complement bridal outfits and rings.',
    defaultLayout: 'Both Hands Elbow-Length',
  },
  {
    id: 'glitter',
    index: '07',
    name: 'Glitter & Color Mehndi',
    subtitle: 'Trendy Festive Shimmer',
    coverage: 'Shimmer & Stones',
    idealFor: 'Sangeet, Parties & Kids',
    description:
      'Metallic gold and silver shimmer, skin-safe crystal stones, and vibrant festive accents matched to your outfit—popular for Sangeet nights and kids.',
    defaultLayout: 'Both Hands Wrist-Length',
  },
];

export const WIZARD_STYLE_OPTIONS: Array<{
  id: MotifArtworkId;
  value: string;
  label: string;
  sublabel: string;
}> = [
  ...MEHNDI_STYLES.map((s) => ({
    id: s.id,
    value: s.name,
    label: s.name,
    sublabel: s.coverage,
  })),
  {
    id: 'kids',
    value: 'Kids Special (Discount Offer)',
    label: 'Kids Special',
    sublabel: 'Festive Discount Offer',
  },
];
