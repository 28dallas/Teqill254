export interface TastingNotes {
  nose: string;
  palate: string;
  finish: string;
}

export interface ProductSpecs {
  abv: string;
  volume: string;
  agave: string;
  aging: string;
}

export interface TequilaProduct {
  id: string;
  name: string;
  variant: 'Blanco' | 'Reposado' | 'Añejo' | 'Cristalino';
  tagline: string;
  description: string;
  storyLine: string;
  tastingNotes: TastingNotes;
  specs: ProductSpecs;
  colorTheme: 'black' | 'white' | 'gold' | 'silver';
  accentHex: string;
  pairingCocktail: string;
  image: string;
}

export interface CocktailRecipe {
  id: string;
  name: string;
  tequilaBase: string;
  difficulty: 'Easy' | 'Medium' | 'Expert';
  vibe: 'Fresh' | 'Bold' | 'Smooth' | 'Wild';
  prepTime: string;
  ingredients: string[];
  instructions: string[];
  glassware: string;
  garnish: string;
}

export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  vibe: string;
}

export const AMAN_PRODUCTS: TequilaProduct[] = [
  {
    id: 'aman-blanco',
    name: 'AMAN Blanco',
    variant: 'Blanco',
    tagline: 'Smooth Like A Criminal.',
    description: 'The campaign bottle. Crisp, clean, and unapologetically bold. Unaged and unfiltered — pure agave character in a matte black vessel.',
    storyLine: 'Born from the highlands of Jalisco, AMAN Blanco is the purest expression of the brand. No aging, no compromise. The matte black bottle is a statement — as bold as the tequila inside. This is the bottle that started the movement.',
    tastingNotes: {
      nose: 'Fresh agave, citrus zest, light pepper, and a hint of tropical fruit.',
      palate: 'Crisp and clean with bright agave sweetness, lime, and a subtle mineral edge.',
      finish: 'Clean, dry, and refreshingly long with a gentle warmth.',
    },
    specs: { abv: '40% Vol', volume: '750ml', agave: '100% Blue Agave', aging: 'Unaged' },
    colorTheme: 'black',
    accentHex: '#C0392B',
    pairingCocktail: 'aman-sunset-session',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80',
  },
  {
    id: 'aman-reposado',
    name: 'AMAN Reposado',
    variant: 'Reposado',
    tagline: 'Rested. Refined. Ready.',
    description: 'Rested in American oak barrels for 8 months. The white frosted bottle holds warmth — vanilla, toasted oak, and the soul of the agave.',
    storyLine: 'AMAN Reposado is patience rewarded. Eight months in American white oak transforms the raw energy of Blanco into something more considered — more luxurious. The frosted white bottle reflects the clarity of purpose: a tequila for those who know the value of waiting.',
    tastingNotes: {
      nose: 'Warm vanilla, toasted oak, caramel, and sweet agave with a whisper of dried fruit.',
      palate: 'Smooth and rounded — vanilla cream, baked agave, light spice, and honey.',
      finish: 'Long, warm, and gently spiced with lingering oak and sweet agave.',
    },
    specs: { abv: '40% Vol', volume: '750ml', agave: '100% Puro De Agave', aging: '8 Months American Oak' },
    colorTheme: 'white',
    accentHex: '#C9A84C',
    pairingCocktail: 'aman-private-table',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80',
  },
  {
    id: 'aman-anejo',
    name: 'AMAN Añejo',
    variant: 'Añejo',
    tagline: 'Aged to Perfection.',
    description: 'Aged 18 months in French oak. Deep caramel, smoke, and complexity — the gold bottle is a trophy for those who appreciate depth.',
    storyLine: 'AMAN Añejo is the pinnacle of patience. Eighteen months in French oak barrels coax out layers of complexity that reward the discerning palate. The gold bottle is not decoration — it is a declaration. This is tequila for those who have arrived.',
    tastingNotes: {
      nose: 'Rich caramel, dark chocolate, dried fruit, toasted oak, and a hint of smoke.',
      palate: 'Full-bodied and complex — caramel, vanilla, dark spice, leather, and roasted agave.',
      finish: 'Exceptionally long, warm, and smoky with a luxurious dark chocolate fade.',
    },
    specs: { abv: '40% Vol', volume: '700ml', agave: '100% Puro De Agave', aging: '18 Months French Oak' },
    colorTheme: 'gold',
    accentHex: '#C9A84C',
    pairingCocktail: 'aman-house-sour',
    image: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80',
  },
  {
    id: 'aman-cristalino',
    name: 'AMAN Cristalino',
    variant: 'Cristalino',
    tagline: 'Crystal Clarity. Añejo Soul.',
    description: 'Filtered añejo for crystal clarity. The silver bottle holds the complexity of aged tequila with the visual purity of a Blanco.',
    storyLine: 'AMAN Cristalino is the paradox made perfect. The depth and complexity of an aged añejo, filtered through activated charcoal to achieve crystal clarity. The silver bottle is a mirror — reflecting the duality of substance and style that defines the AMAN brand.',
    tastingNotes: {
      nose: 'Delicate vanilla, light caramel, fresh agave, and subtle floral notes.',
      palate: 'Silky smooth — vanilla, light oak, agave sweetness, and a refined mineral quality.',
      finish: 'Clean, elegant, and surprisingly long with a soft, warm fade.',
    },
    specs: { abv: '40% Vol', volume: '750ml', agave: '100% Puro De Agave', aging: 'Filtered Añejo' },
    colorTheme: 'silver',
    accentHex: '#C0C0C8',
    pairingCocktail: 'aman-after-dark-spritz',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80',
  },
];

export const AMAN_COCKTAILS: CocktailRecipe[] = [
  {
    id: 'aman-sunset-session',
    name: 'The Sunset Session',
    tequilaBase: 'aman-blanco',
    difficulty: 'Easy',
    vibe: 'Fresh',
    prepTime: '3 min',
    ingredients: [
      '60ml AMAN Blanco',
      '90ml fresh pink grapefruit juice',
      '15ml fresh lime juice',
      '10ml agave syrup',
      'Pinch of salt + chili rim',
    ],
    instructions: [
      'Rim a highball glass with chili salt — run a lime wedge around the rim, dip in chili-salt mix.',
      'Fill the glass with ice cubes.',
      'Combine AMAN Blanco, grapefruit juice, lime juice, and agave syrup in a shaker with ice.',
      'Shake hard for 10 seconds, strain over the iced glass.',
      'Top with a splash of soda water, garnish with a grapefruit wheel.',
    ],
    glassware: 'Highball Glass',
    garnish: 'Grapefruit wheel + chili-salt rim',
  },
  {
    id: 'aman-private-table',
    name: 'The Private Table',
    tequilaBase: 'aman-reposado',
    difficulty: 'Medium',
    vibe: 'Bold',
    prepTime: '5 min',
    ingredients: [
      '60ml AMAN Reposado',
      '20ml fresh lime juice',
      '15ml agave nectar',
      '8 fresh mint leaves',
      '2 dashes Angostura bitters',
    ],
    instructions: [
      'Muddle mint leaves gently in the base of a rocks glass — do not tear, just bruise.',
      'Add AMAN Reposado, lime juice, and agave nectar to a shaker with ice.',
      'Shake vigorously for 12 seconds until well chilled.',
      'Double-strain over a large ice cube in the rocks glass over the muddled mint.',
      'Add 2 dashes of Angostura bitters on top, garnish with a sprig of fresh mint.',
    ],
    glassware: 'Rocks Glass',
    garnish: 'Fresh mint sprig + lime wheel',
  },
  {
    id: 'aman-house-sour',
    name: 'The House Sour',
    tequilaBase: 'aman-anejo',
    difficulty: 'Medium',
    vibe: 'Smooth',
    prepTime: '5 min',
    ingredients: [
      '60ml AMAN Añejo',
      '25ml fresh lemon juice',
      '20ml honey syrup (2:1 honey:water)',
      '1 egg white (or aquafaba)',
      '2 dashes orange bitters',
    ],
    instructions: [
      'Combine all ingredients in a shaker without ice — dry shake for 15 seconds to emulsify the egg white.',
      'Add ice to the shaker and shake again hard for 10 seconds.',
      'Double-strain into a chilled coupe glass.',
      'Allow the foam to settle and rise to the top.',
      'Add 2 dashes of orange bitters on the foam, use a toothpick to create a design.',
    ],
    glassware: 'Coupe Glass',
    garnish: 'Orange bitters design on foam + dehydrated lemon wheel',
  },
  {
    id: 'aman-after-dark-spritz',
    name: 'The After Dark Spritz',
    tequilaBase: 'aman-cristalino',
    difficulty: 'Expert',
    vibe: 'Wild',
    prepTime: '7 min',
    ingredients: [
      '45ml AMAN Cristalino',
      '20ml elderflower liqueur',
      '15ml yuzu juice (or fresh lime)',
      '60ml premium Champagne or Cava',
      '3 drops rose water',
    ],
    instructions: [
      'Chill a champagne flute in the freezer for 5 minutes before building.',
      'Combine AMAN Cristalino, elderflower liqueur, and yuzu juice in a mixing glass with ice.',
      'Stir gently for 20 rotations — do not shake, preserve the clarity.',
      'Strain into the chilled flute, top slowly with cold Champagne.',
      'Add 3 drops of rose water on the surface, garnish with an edible flower.',
    ],
    glassware: 'Champagne Flute',
    garnish: 'Edible flower + rose water drops',
  },
];

export const AMAN_EXPERIENCES: Experience[] = [
  {
    id: 'sunset-sessions',
    title: 'AMAN SUNSET SESSIONS',
    subtitle: 'Luxury Sunset Experiences',
    description: 'Where the golden hour meets premium tequila. Curated music, breathtaking views, and AMAN flowing freely as the sun dips below the Nairobi skyline.',
    vibe: 'Golden Hour',
  },
  {
    id: 'aman-house',
    title: 'AMAN HOUSE',
    subtitle: 'Private Tastemaker Gatherings',
    description: 'Exclusive influencer nights and private gatherings for Nairobi\'s cultural architects. By invitation only. The inner circle of the AMAN movement.',
    vibe: 'Exclusive',
  },
  {
    id: 'after-dark',
    title: 'AMAN AFTER DARK',
    subtitle: 'Curated Nightlife Integrations',
    description: 'Premium venue partnerships across Nairobi\'s most coveted nightlife destinations. AMAN becomes the spirit of the night — present in every VIP section.',
    vibe: 'Nightlife',
  },
  {
    id: 'aman-sundays',
    title: 'AMAN SUNDAYS',
    subtitle: 'Day-Party Culture',
    description: 'Fashion, music, and lifestyle converge every Sunday. The soft life in full effect — AMAN Cristalino spritz in hand, dressed to impress, surrounded by the city\'s finest.',
    vibe: 'Day Party',
  },
  {
    id: 'private-tables',
    title: 'AMAN PRIVATE TABLES',
    subtitle: 'VIP Table Experiences',
    description: 'Status-driven nightlife for those who demand the best. AMAN Private Tables delivers curated bottle service, dedicated hosts, and an experience that signals arrival.',
    vibe: 'VIP',
  },
];
