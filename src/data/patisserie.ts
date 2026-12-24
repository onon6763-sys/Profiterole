export type CakeCategory =
  | 'all'
  | 'towers'
  | 'signature'
  | 'cheesecakes'
  | 'fruit-nut';

export interface SizeOption {
  label: string;
  serves: string;
  price: number;
}

export interface CakeItem {
  id: string;
  name: string;
  kicker: string;
  categories: Exclude<CakeCategory, 'all'>[];
  shortDescription: string;
  fullDescription: string;
  tastingNotes: string[];
  allergens: string;
  image?: string;
  imageAlt: string;
  startingPrice: number;
  sizes: SizeOption[];
  isBespoke?: boolean;
  leadTimeNote: string;
}

export interface StoreLocation {
  id: string;
  name: string;
  postcode: string;
  region: string;
  streetNote: string;
  hours: string;
  pickupCutoff: string;
}

export const HERO_IMAGE =
  '/src/assets/images/hero_profiterole_patisserie_1798090853394.jpg';

export const PHONE_DISPLAY = '1300 033 030';
export const PHONE_HREF = 'tel:1300033030';

export const CATEGORY_TABS: { id: CakeCategory; label: string }[] = [
  { id: 'all', label: 'All Creations' },
  { id: 'towers', label: 'Towers' },
  { id: 'signature', label: 'Signature Cakes' },
  { id: 'cheesecakes', label: 'Cheesecakes' },
  { id: 'fruit-nut', label: 'Fruit & Nut' },
];

export const CAKES: CakeItem[] = [
  {
    id: 'profiterole-tower',
    name: 'Profiterole Tower',
    kicker: 'House Icon · Halal-Certified',
    categories: ['towers'],
    shortDescription:
      'Crisp choux puffs filled with vanilla bean diplomat cream, draped in dark ganache and spun amber caramel.',
    fullDescription:
      'The centrepiece that built our Sydney reputation. Every golden choux puff is baked fresh each morning, generously piped with silky Madagascar vanilla bean custard, hand-stacked into an architectural cone, and finished with dark chocolate glaze and delicate spun sugar.',
    tastingNotes: [
      'Hand-piped vanilla bean custard',
      'Crisp golden choux pastry',
      'Dark ganache & spun amber caramel',
    ],
    allergens: 'Wheat, milk, eggs, soy. 100% Halal-certified ingredients.',
    image: '/src/assets/images/product_profiterole_tower_1798090852224.jpg',
    imageAlt:
      'Artisanal Profiterole Tower croquembouche on a warm ivory pedestal with dark chocolate ribbons and spun caramel',
    startingPrice: 95,
    sizes: [
      { label: 'Classic (25 puffs)', serves: '10–12 guests', price: 95 },
      { label: 'Grand (40 puffs)', serves: '18–22 guests', price: 145 },
      { label: 'Celebration (60 puffs)', serves: '28–35 guests', price: 210 },
    ],
    leadTimeNote: 'Same-day pickup available if ordered before 1:00 PM.',
  },
  {
    id: 'dubai-chocolate-cake',
    name: 'Dubai Chocolate Cake',
    kicker: 'Bestseller · Halal-Certified',
    categories: ['signature', 'fruit-nut'],
    shortDescription:
      'Deep dark chocolate sponge layered with toasted golden kataifi crunch and silky roasted pistachio cream.',
    fullDescription:
      'Our most-requested modern classic across all six Sydney boutiques. Velvety dark cocoa sponge frames generous ribbons of crisp, butter-toasted kataifi pastry folded through rich green pistachio praline, sealed beneath a mirror-smooth dark ganache and crushed pistachios.',
    tastingNotes: [
      'Toasted golden kataifi crunch',
      'Slow-roasted pistachio praline cream',
      'Glossy dark chocolate mirror ganache',
    ],
    allergens: 'Wheat, milk, eggs, soy, tree nuts (pistachio). Halal-certified.',
    image: '/src/assets/images/product_dubai_chocolate_cake_1798090851825.jpg',
    imageAlt:
      'Dubai Chocolate Cake with glossy dark chocolate glaze, cut slice revealing golden kataifi and pistachio layers',
    startingPrice: 78,
    sizes: [
      { label: '6 inch Round', serves: '8–10 guests', price: 78 },
      { label: '8 inch Round', serves: '12–16 guests', price: 108 },
      { label: '10 inch Round', serves: '20–24 guests', price: 148 },
    ],
    leadTimeNote: 'Qualifies for next-day Sydney delivery (free over $90).',
  },
  {
    id: 'pistachio-raspberry-bliss',
    name: 'Pistachio Raspberry Bliss',
    kicker: 'Signature Layer · Halal-Certified',
    categories: ['signature', 'fruit-nut'],
    shortDescription:
      'Tender green pistachio sponge and whipped nut cream brightened with ruby raspberry compote and rose petals.',
    fullDescription:
      'Balanced, fragrant, and unmistakably refined. Delicate pistachio-crumb sponge alternates with airy Sicilian pistachio buttercream and a jewel-toned tart raspberry reduction, finished by hand with whole fresh raspberries and crushed roasted kernels.',
    tastingNotes: [
      'Roasted green pistachio buttercream',
      'Tart ruby raspberry compote',
      'Subtle dried rose petal garnish',
    ],
    allergens: 'Wheat, milk, eggs, tree nuts (pistachio). Halal-certified.',
    image: '/src/assets/images/product_pistachio_raspberry_1798090854693.jpg',
    imageAlt:
      'Pistachio Raspberry Bliss Cake crowned with fresh crimson raspberries, crushed green pistachios, and rose petals',
    startingPrice: 74,
    sizes: [
      { label: '6 inch Round', serves: '8–10 guests', price: 74 },
      { label: '8 inch Round', serves: '12–16 guests', price: 98 },
      { label: '10 inch Round', serves: '20–24 guests', price: 136 },
    ],
    leadTimeNote: 'Same-day pickup before 1:00 PM at participating stores.',
  },
  {
    id: 'mango-cake',
    name: 'Mango Cake',
    kicker: 'Sydney Favourite · Halal-Certified',
    categories: ['signature', 'fruit-nut'],
    shortDescription:
      'Feather-light vanilla sponge folded with fresh Chantilly cream and ribbons of ripe golden mango.',
    fullDescription:
      'A tribute to sunlit Australian summers. Airy chiffon-style sponge layers meet lightly sweetened whipped cream and generous folds of juicy mango, crowned with fanned mango ribbons, white chocolate shavings, and a delicate glaze.',
    tastingNotes: [
      'Ripe golden mango ribbons',
      'Lightly sweetened Chantilly cream',
      'Soft vanilla sponge & white chocolate',
    ],
    allergens: 'Wheat, milk, eggs, soy. Halal-certified.',
    image: '/src/assets/images/product_mango_cake_1798090853945.jpg',
    imageAlt:
      'Fresh Mango Cream Cake masked in ivory Chantilly cream and topped with fanned golden mango slices',
    startingPrice: 68,
    sizes: [
      { label: '6 inch Round', serves: '8–10 guests', price: 68 },
      { label: '8 inch Round', serves: '12–16 guests', price: 92 },
      { label: '10 inch Round', serves: '20–24 guests', price: 128 },
    ],
    leadTimeNote: '8 inch & 10 inch sizes qualify for free next-day delivery.',
  },
  {
    id: 'lotus-biscoff-cheesecake',
    name: 'Lotus Biscoff Cheesecake',
    kicker: 'Baked Specialty · Halal-Certified',
    categories: ['cheesecakes'],
    shortDescription:
      'Velvety spiced caramel cheesecake on a toasted speculoos base with glossy amber drip and biscuit rosettes.',
    fullDescription:
      'Rich, smooth, and deeply comforting. Our baked cream-cheese batter is scented with caramelised speculoos spread over a crisp crushed-biscuit base, crowned with a generous warm amber glaze, piped caramel cream, and Lotus Biscoff shards.',
    tastingNotes: [
      'Velvety baked speculoos cheesecake',
      'Warm amber caramelised biscuit drip',
      'Crisp spiced biscuit base & rosettes',
    ],
    allergens: 'Wheat, milk, eggs, soy. Halal-certified.',
    image: '/src/assets/images/product_lotus_biscoff_1798090853742.jpg',
    imageAlt:
      'Lotus Biscoff Cheesecake with glossy amber speculoos drip, biscuit crumb border, and caramel rosettes',
    startingPrice: 72,
    sizes: [
      { label: '6 inch Round', serves: '8–10 guests', price: 72 },
      { label: '8 inch Round', serves: '12–16 guests', price: 96 },
      { label: '10 inch Round', serves: '20–24 guests', price: 132 },
    ],
    leadTimeNote: 'Available for next-day delivery across Greater Sydney.',
  },
  {
    id: 'bespoke-event-towers',
    name: 'Bespoke Towers & Events',
    kicker: 'Weddings & Milestones · By Inquiry',
    categories: ['towers'],
    shortDescription:
      'Custom tiered croquembouche towers and celebration cakes tailored to your palette, guest count, and Sydney venue.',
    fullDescription:
      'Planning an engagement, wedding, corporate gala, or milestone family gathering? Our senior patissiers design custom multi-tiered profiterole towers, chocolate-coated displays, and matching dessert tables prepared to Halal-certified standards with coordinated Sydney delivery.',
    tastingNotes: [
      'Custom heights from 40 to 200+ puffs',
      'Choice of dark, milk, white, or gold caramel glaze',
      'Dedicated venue setup across Sydney',
    ],
    allergens: 'Custom allergen guidance provided upon consultation.',
    imageAlt: 'Bespoke Profiterole Patisserie Event Towers emblem',
    startingPrice: 220,
    sizes: [
      { label: 'Intimate Tower (50 puffs)', serves: '25–30 guests', price: 220 },
      { label: 'Banquet Tower (100 puffs)', serves: '50–60 guests', price: 420 },
      { label: 'Grand Event (150+ puffs)', serves: '80+ guests', price: 620 },
    ],
    isBespoke: true,
    leadTimeNote: 'Please allow 5–7 days notice for bespoke event commissions.',
  },
];

export const STORES: StoreLocation[] = [
  {
    id: 'guildford',
    name: 'Guildford',
    postcode: '2161',
    region: 'Western Sydney Flagship',
    streetNote: 'Guildford Road Precinct, NSW 2161',
    hours: 'Daily · 8:00 AM – 8:00 PM',
    pickupCutoff: 'Same-day pickup by 1:00 PM',
  },
  {
    id: 'mays-hill',
    name: 'Mays Hill',
    postcode: '2145',
    region: 'Parramatta West',
    streetNote: 'Great Western Hwy Precinct, NSW 2145',
    hours: 'Daily · 8:00 AM – 8:00 PM',
    pickupCutoff: 'Same-day pickup by 1:00 PM',
  },
  {
    id: 'melrose-park',
    name: 'Melrose Park',
    postcode: '2114',
    region: 'Ryde Precinct',
    streetNote: 'Victoria Road Precinct, NSW 2114',
    hours: 'Daily · 8:00 AM – 7:30 PM',
    pickupCutoff: 'Same-day pickup by 1:00 PM',
  },
  {
    id: 'penrith',
    name: 'Penrith',
    postcode: '2750',
    region: 'Nepean Region',
    streetNote: 'High Street Precinct, NSW 2750',
    hours: 'Daily · 8:30 AM – 8:00 PM',
    pickupCutoff: 'Same-day pickup by 1:00 PM',
  },
  {
    id: 'roselands',
    name: 'Roselands',
    postcode: '2196',
    region: 'Canterbury-Bankstown',
    streetNote: 'Roselands Drive Precinct, NSW 2196',
    hours: 'Daily · 8:30 AM – 8:00 PM',
    pickupCutoff: 'Same-day pickup by 1:00 PM',
  },
  {
    id: 'strathfield',
    name: 'Strathfield',
    postcode: '2135',
    region: 'Inner West',
    streetNote: 'The Boulevarde Precinct, NSW 2135',
    hours: 'Daily · 8:00 AM – 9:00 PM',
    pickupCutoff: 'Same-day pickup by 1:00 PM',
  },
];

export interface PostcodeResult {
  valid: boolean;
  postcode: string;
  eligibleDelivery: boolean;
  nearestStore: StoreLocation;
  suburbNote: string;
  deliverySummary: string;
  pickupSummary: string;
}

const KNOWN_SUBURBS: Record<string, string> = {
  '2000': 'Sydney CBD',
  '2010': 'Surry Hills',
  '2042': 'Newtown',
  '2060': 'North Sydney',
  '2067': 'Chatswood',
  '2114': 'Melrose Park',
  '2122': 'Eastwood',
  '2135': 'Strathfield',
  '2140': 'Homebush',
  '2144': 'Auburn',
  '2145': 'Mays Hill / Westmead',
  '2150': 'Parramatta',
  '2161': 'Guildford',
  '2165': 'Fairfield',
  '2170': 'Liverpool',
  '2194': 'Campsie',
  '2196': 'Roselands',
  '2200': 'Bankstown',
  '2220': 'Hurstville',
  '2750': 'Penrith',
  '2760': 'St Marys',
  '2770': 'Mount Druitt',
};

function findNearestStore(pc: number): StoreLocation {
  const byId = (id: string) => STORES.find((s) => s.id === id) ?? STORES[0];
  if (pc >= 2745 && pc <= 2780) return byId('penrith');
  if (pc >= 2160 && pc <= 2189) return byId('guildford');
  if ((pc >= 2141 && pc <= 2159) || (pc >= 2127 && pc <= 2128))
    return byId('mays-hill');
  if (pc >= 2110 && pc <= 2126) return byId('melrose-park');
  if (pc >= 2190 && pc <= 2234) return byId('roselands');
  if (pc >= 2129 && pc <= 2140) return byId('strathfield');
  if (pc >= 2000 && pc <= 2059) return byId('strathfield');
  if (pc >= 2060 && pc <= 2109) return byId('melrose-park');
  if (pc >= 2555 && pc <= 2574) return byId('guildford');
  return byId('guildford');
}

export function checkSydneyPostcode(rawInput: string): PostcodeResult | null {
  const cleaned = rawInput.replace(/\D/g, '').slice(0, 4);
  if (cleaned.length !== 4) return null;

  const pc = Number(cleaned);
  const nearestStore = findNearestStore(pc);
  const suburbLabel = KNOWN_SUBURBS[cleaned];

  const isGreaterSydney =
    (pc >= 2000 && pc <= 2234) ||
    (pc >= 2555 && pc <= 2574) ||
    (pc >= 2745 && pc <= 2780);

  if (isGreaterSydney) {
    return {
      valid: true,
      postcode: cleaned,
      eligibleDelivery: true,
      nearestStore,
      suburbNote: suburbLabel
        ? `${suburbLabel} (${cleaned})`
        : `Greater Sydney (${cleaned})`,
      deliverySummary:
        'Next-day chilled courier delivery available. Free on orders over $90 ($12 flat rate under $90).',
      pickupSummary: `Same-day pickup available at ${nearestStore.name} (${nearestStore.postcode}) when ordered by 1:00 PM.`,
    };
  }

  return {
    valid: true,
    postcode: cleaned,
    eligibleDelivery: false,
    nearestStore,
    suburbNote: `Postcode ${cleaned} (Outside standard Sydney metro zone)`,
    deliverySummary:
      'Outside our standard next-day courier zone. Call 1300 033 030 to arrange a custom event quote or collect in store.',
    pickupSummary: `Nearest boutique for same-day pickup by 1:00 PM: ${nearestStore.name} (${nearestStore.postcode}).`,
  };
}
