// Collections: copy + gallery images. Every image is a real Joshi Bandhu piece
// from the family's Facebook page (see assets/raw/CATALOGUE.md).
const img = import.meta.glob<{ default: ImageMetadata }>('../assets/img/*.jpg', { eager: true });
export const pic = (name: string): ImageMetadata => {
  const m = img[`../assets/img/${name}.jpg`];
  if (!m) throw new Error(`Missing image: ${name}.jpg`);
  return m.default;
};

export interface Piece { img: ImageMetadata; title: string; note?: string }
export interface Collection {
  slug: string;
  title: string;
  titleMr: string;
  kicker: string;
  summary: string;
  intro: string[];
  cover: ImageMetadata;
  highlights: { title: string; body: string }[];
  pieces: Piece[];
  notes?: { title: string; body: string }[];
  faq?: { q: string; a: string }[];
}

const P = (name: string, title: string, note?: string): Piece => ({ img: pic(name), title, note });

export const collections: Collection[] = [
  {
    slug: 'pearls',
    title: 'Real Pearls',
    titleMr: 'मोती',
    kicker: 'Our signature',
    summary: 'Freshwater, baroque and mother-of-pearl, strung by hand in traditional and contemporary designs.',
    intro: [
      'Pearls have been at the heart of Joshi Bandhu since 1951. Generations of Jalgaon families have known us simply as मोत्यांचे माहेरघर, the home of pearls.',
      'Every strand in our showroom is real. We select freshwater and baroque pearls for lustre, surface and shape, then string them by hand into haars, chokers, tanmanis and everyday pieces made to be worn and remembered.',
    ],
    cover: pic('royal-touch-haar'),
    highlights: [
      { title: 'Hand-matched', body: 'Each strand is graded and matched by eye for size, colour and lustre.' },
      { title: 'Hand-strung', body: 'Knotted and finished at our own counter, as it has been for three generations.' },
      { title: 'Honestly real', body: 'We will show you how to tell a real pearl from an imitation, every time.' },
    ],
    pieces: [
      P('royal-touch-haar', 'Royal Touch', 'Two-line pearl haar with a carved-stone Lakshmi pendant'),
      P('pearl-haar-brooch', 'Panchladi with emerald brooch', 'Five strands with a side brooch and matching earrings'),
      P('pearl-strands-velvet', 'Strands of light', 'Hand-matched pearl strands'),
      P('pearl-haar-sunburst', 'Sunburst haar', 'Graduated strands with a yellow-stone sunburst brooch'),
      P('baroque-strand-black', 'Baroque strand', 'Real baroque pearls with gold-tone spacers'),
      P('pearl-bust-bluewhite', 'Ocean strands', 'Blue and white pearls in three lines'),
      P('pearl-grape-brooch', 'Grape-cluster brooch', 'Pearls beneath gold leaves'),
      P('pearl-choker-ruby', 'Five-line choker', 'Pearls with a ruby-centred pendant'),
      P('mop-leaf-necklace', 'Mother-of-pearl leaves', 'Carved MOP with a pearl and ruby-tone pendant'),
      P('pearl-multistrand-jhumka', 'Many-strand mala', 'Seed pearls with oxidised jhumkas'),
      P('pearl-seven-strand', 'Seven-strand seed pearls', 'A classic satlada'),
      P('pearl-oyster-studs', 'Inspired by Nature', 'Pearl studs set in shell-form settings'),
      P('pearl-shell-strands', 'From the shell', 'Pearl strands with ruby-set clasps'),
      P('pearl-triple-strand', 'Three-line pearl mala', 'Graduated round pearls'),
      P('pearl-cluster-studs', 'Cluster studs', 'Pearl and smoky-stone flower tops'),
      P('baroque-necklace', 'Pearls for every occasion', 'Natural baroque shapes'),
      P('pearl-framed-haar', 'Framed haar', 'A five-line pearl haar with kundan spacers'),
      P('pearl-strands-tray', 'Single strands', 'Everyday pearls in graded sizes'),
      P('loose-baroque', 'Shapes of nature', 'Loose baroque pearls, before stringing'),
      P('pearl-studs-shell', 'Kudi in a shell', 'Traditional pearl kudi earrings'),
    ],
    notes: [
      { title: 'How we know a pearl is real', body: 'Real pearls feel cool and slightly gritty against the tooth, carry tiny surface irregularities, and show a deep lustre that seems to glow from within. Ask us and we will show you the difference.' },
      { title: 'Caring for your pearls', body: 'Wipe pearls with a soft cloth after wearing. Keep them away from perfume, soap and acids. Store them in a closed box, apart from other jewellery. Restring a mala every two to three years.' },
      { title: 'Pearl jewellery schemes', body: 'Our pearl jewellery schemes help families plan purchases for weddings and festivals. Ask at the counter for the current plan.' },
    ],
    faq: [
      { q: 'Are your pearls real or cultured?', a: 'We sell real pearls, most of them freshwater cultured pearls, which are genuine pearls grown in molluscs. We tell you exactly what each piece is.' },
      { q: 'Can you restring my old pearl mala?', a: 'Yes. Bring it to our Jewel Spa; we restring, re-knot and refresh pearl jewellery of any age.' },
      { q: 'Can I customise a pearl haar?', a: 'Of course. Choose the number of strands, pearl size, pendant and clasp, and we will make it for you.' },
    ],
  },
  {
    slug: 'gemstones',
    title: 'Certified Gemstones',
    titleMr: 'रत्ने',
    kicker: 'Gemmologist guided',
    summary: 'Navratna, rashi ratna and semi-precious stones, certified and chosen with a gemmologist’s eye.',
    intro: [
      'We have dealt in precious and semi-precious certified gemstones since 1951. Today every stone is selected under the guidance of Vinit Vijaykumar Joshi, a qualified gemmologist from GII, Mumbai.',
      'Whether you are looking for a Pushkaraj (yellow sapphire), a Neelam, an emerald, a ruby or a complete Navratna, we explain colour, clarity, cut and carat honestly, so you choose with understanding, not pressure.',
    ],
    cover: pic('yellow-sapphire'),
    highlights: [
      { title: 'Certified', body: 'Precious stones come with certification; we explain every report in plain language.' },
      { title: 'Seen under the loupe', body: 'Examined by a GII-qualified gemmologist before they reach our counter.' },
      { title: 'Set to order', body: 'Rings and pendants made to your size and preferred metal.' },
    ],
    pieces: [
      P('yellow-sapphire', 'Yellow Sapphire · Pushkaraj', 'Guru ratna, cushion cut'),
      P('yellow-sapphire-ring', 'Pushkaraj ring', 'Yellow sapphire set in gold'),
      P('blue-sapphire-ring', 'Neelam ring', 'Blue sapphire in a ribbed gold band'),
      P('emerald-rings-box', 'Panna rings', 'Emeralds in gold, ready to gift'),
      P('emerald', 'Emerald · Panna', 'Step-cut, natural inclusions'),
      P('gemmologist-loupe', 'Under the loupe', 'Pear-shaped emeralds being examined'),
      P('navratna-strand', 'Navratna mala', 'The nine planetary gems, strung with pearl'),
      P('navratna-pendant', 'Navratna pendant', 'Nine gems around a carved centre, on pearl strands'),
      P('coral-pearl-necklace', 'Coral & pearl', 'Square red coral with seed-pearl strands'),
      P('coral-cabochons', 'Red coral · Povala', 'Natural coral cabochons'),
      P('lapis-lazuli', 'Lapis lazuli', 'Deep-blue cabochons with golden pyrite flecks'),
      P('turquoise', 'Turquoise · Firoza', 'Sky-blue cabochons'),
      P('labradorite', 'Labradorite', 'Cabochons with a blue flash'),
    ],
    notes: [
      { title: 'The 4 Cs', body: 'A gemstone’s value comes from Colour, Clarity, Cut and Carat. Colour matters most for coloured stones; inclusions are often nature’s fingerprint, not a flaw.' },
      { title: 'Carat or karat?', body: 'Carat (ct) is the weight of a gemstone, where 1 ct = 0.200 g. Karat (k) is the purity of gold, as in 24k, 22k and 18k.' },
      { title: 'Purity in writing', body: 'शुद्धतेची हमी, लेखी देतो आम्ही: we give our promise of purity in writing.' },
    ],
    faq: [
      { q: 'Which gemstone should I wear?', a: 'For rashi ratna and Navagraha stones, follow your astrologer’s recommendation. We help you find a genuine, certified stone of the right quality and weight.' },
      { q: 'Can you check a stone I already own?', a: 'Yes. Bring it in and our gemmologist will examine it and explain what he sees.' },
      { q: 'When is a good day to buy?', a: 'Many families prefer Gurupushyamrut yoga. We announce these dates on our Facebook page.' },
    ],
  },
  {
    slug: 'traditional',
    title: 'Maharashtrian Traditional',
    titleMr: 'पारंपरिक दागिने',
    kicker: 'Heirloom forms',
    summary: 'Chinchpeti, tanmani, nath, vaki, laffa and Gauri saaj: the jewellery of Maharashtra, made the old way.',
    intro: [
      'The jewellery of Maharashtra carries the memory of every wedding, every Gauri-Ganpati, every Padwa. We keep these forms alive: the chinchpeti choker, the tanmani, the nath, the vaki, the laffa, bormal and Mahalaxmi saaj.',
      'Many of these pieces are still finished by hand at our counter. As one of our sayings goes, दागिना असावा असा, पुढच्या पिढीने जपावा: jewellery should be the kind the next generation treasures.',
    ],
    cover: pic('chinchpeti'),
    highlights: [
      { title: 'Authentic forms', body: 'Designs true to Maharashtrian tradition, from Puneri nath to Kolhapuri saaj.' },
      { title: 'Festival ready', body: 'Gauri, Ganpati, Padwa, Diwali, Vat Purnima: pieces for every occasion.' },
      { title: 'Made to last', body: 'Strung and set to be worn often and handed down.' },
    ],
    pieces: [
      P('chinchpeti', 'Chinchpeti', 'Four-line pearl choker'),
      P('pearl-nath', 'Nath', 'Pearl nose ornament with a red drop'),
      P('oxidized-tanmani', 'Oxidized Tanmani', 'Peacock pendant on pearl strands'),
      P('vaki-peacock', 'Vaki · peacock', 'Armlet with pearl drops'),
      P('vaki-classic', 'Vaki · classic', 'Traditional armlet'),
      P('pagadi-tura', 'Tura on a Puneri pagadi', 'A pearl tura for the groom'),
      P('temple-necklace', 'Temple jewellery', 'Lakshmi motifs with pearl drops'),
      P('peshwai-pendant', 'Peshwai pendant', 'Carved ruby-tone centre with navratna stones'),
      P('peshwai-ruby', 'Peshwai ruby necklace', 'Two lines of ruby-tone stones'),
      P('earrings-tray', 'Traditional earrings', 'Kudi, bugadi and jhumka styles'),
      P('craft-laffa', 'A laffa in the making', 'Hand-finishing at our counter'),
    ],
  },
  {
    slug: 'bridal',
    title: 'Bridal',
    titleMr: 'वधू दागिने',
    kicker: 'For the big day',
    summary: 'Pearl haars, bangles, chokers and tiaras for the bride and her family.',
    intro: [
      'A Maharashtrian bride wears her family’s story. We help you put together the full trousseau: pearl haars and chokers, chinchpeti and nath, pearl bangles, vaki and tura, in tradition or with a modern touch.',
      'Bring your mother, your grandmother, your sisters. Bridal selection at Joshi Bandhu is unhurried, personal and honest about every material.',
    ],
    cover: pic('pearl-haar-making'),
    highlights: [
      { title: 'Complete trousseau', body: 'Haars, chokers, bangles, nath, earrings and groom’s tura, all in one place.' },
      { title: 'Coordinated sets', body: 'Matching pearls and stones across every piece.' },
      { title: 'Time and attention', body: 'Unhurried selection with the family. Book a visit on WhatsApp.' },
    ],
    pieces: [
      P('pearl-haar-making', 'Bridal pearl haar', 'Kundan-and-ruby pendant on five strands'),
      P('pearl-haar-making-2', 'Bridal pearl haar', 'With loose pearls, ready to string'),
      P('pearl-bangles', 'Pearl bangles', 'Pearl, ruby and emerald-set bangles'),
      P('pearl-bangles-gold', 'Pearl bangle pair', 'Pearls on a gold-tone frame'),
      P('pearl-haar-bangles', 'Pearl haar & bangles', 'Seed-pearl haar with matching bangles'),
      P('pearl-tiara', 'Pearl tiara', 'Pearl drops and AD; we were official tiara partner for Mrs. Dadar 2019'),
      P('pearl-tiara-2', 'Pearl crown', 'Pearl drops on a silver-tone crown'),
      P('pearl-framed-haar', 'Framed bridal haar', 'Five lines with kundan spacers'),
      P('pagadi-tura', 'Groom’s tura', 'Pearl tura on a Puneri pagadi'),
    ],
  },
  {
    slug: 'gemstone-art',
    title: 'Gemstone Art & Wellness',
    titleMr: 'रत्नकला',
    kicker: 'For home & spirit',
    summary: 'Crystal Ganesha idols, gemstone malas, chakra bracelets and natural-stone décor.',
    intro: [
      'Beyond jewellery, gemstones bring beauty to the home and the puja room. We offer Ganesha idols carved in crystal, lapis, rose quartz and red jasper, sphatik shriyantra, selenite plates, amethyst clocks and agate frames.',
      'For everyday wear there are gemstone bead malas, rudraksh and sphatik malas, and healing bracelets, chosen as carefully as any precious stone.',
    ],
    cover: pic('crystal-ganesha-set'),
    highlights: [
      { title: 'Natural stone', body: 'Carved from genuine crystal and gemstone, never resin.' },
      { title: 'Thoughtful gifts', body: 'For housewarmings, festivals and new beginnings.' },
      { title: 'Guided choice', body: 'We explain each stone’s traditional associations, honestly.' },
    ],
    pieces: [
      P('crystal-ganesha-set', 'Crystal Ganesha family', 'Hand-carved from natural quartz'),
      P('crystal-ganesha', 'Crystal Ganesha', 'Seated Ganesha in clear quartz'),
      P('gemstone-bead-strands', 'Gemstone bead malas', 'Agate, jasper, rudraksh and more'),
      P('chakra-bracelet', 'Seven-chakra bracelet', 'Lava stone with seven gemstones'),
      P('navratna-strand', 'Navratna mala', 'Nine gems with pearl'),
    ],
  },
  {
    slug: 'contemporary',
    title: 'Contemporary & Bespoke',
    titleMr: 'नव्या युगाचे दागिने',
    kicker: 'Made for you',
    summary: 'American Diamond, coloured pearls and pieces designed with you, from sketch to sparkle.',
    intro: [
      'Alongside our heritage pieces, we create contemporary jewellery in American Diamond (CZ), coloured pearls and modern settings, made for receptions, festivals and the everyday.',
      'Have something in mind? We begin with a conversation and a sketch, choose the pearls and stones together, and craft a piece that is entirely yours.',
    ],
    cover: pic('blue-pearl-set'),
    highlights: [
      { title: 'Sketch first', body: 'Every bespoke piece begins as a drawing you approve.' },
      { title: 'Your stones', body: 'Reset an heirloom stone in a new design.' },
      { title: 'Modern finishes', body: 'AD, rose-gold tone, matte and oxidised finishes.' },
    ],
    pieces: [
      P('blue-pearl-set', 'Midnight pearls', 'Blue pearls with an AD and amethyst-tone pendant'),
      P('design-sketch', 'From the sketchbook', 'Every bespoke piece begins as a drawing'),
      P('green-ad-set', 'Emerald-tone AD set', 'Necklace and drop earrings'),
      P('rose-gold-ad', 'Rose-gold AD necklace', 'Pear-cut stones with pearl drops'),
      P('gold-strands-set', 'Three-line set', 'Gold-tone stones with a peacock clasp'),
      P('ruby-pearl-hoops', 'Ruby & pearl hoops', 'Statement earrings'),
    ],
  },
];
