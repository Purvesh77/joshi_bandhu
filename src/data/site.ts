// Central business facts. Edit here and every page updates.
// Sources: Facebook page posts (2020–2026) + family-supplied About copy.
export const site = {
  name: 'Joshi Bandhu Gems & Jewellery',
  nameMr: 'जोशी बंधु',
  subMr: 'जेम्स् ॲन्ड ज्वेलरी',
  founded: 1951,
  taglineMr: 'दागिना मोत्यांचा, धागा विश्वासाचा!',
  taglineEn: 'Jewellery of pearls, a thread of trust.',
  epithetMr: 'मोत्यांचे माहेरघर',
  epithetEn: 'The ancestral home of pearls',
  address: {
    lineMr: 'कै. रामभाऊ जोशी मार्केट, ८९, नवी पेठ, जळगाव ४२५००१',
    line1: 'Kai. Rambhau Joshi Market, 89, Navi Peth',
    city: 'Jalgaon',
    region: 'Maharashtra',
    postal: '425001',
    country: 'IN',
  },
  geo: { lat: 21.0139, lng: 75.5651732 },
  phone: '+91 257 222 4208',
  phoneHref: 'tel:+912572224208',
  mobile: '+91 82751 70705',
  mobileHref: 'tel:+918275170705',
  whatsapp: '918275170705',
  email: 'vineetjoshi73@gmail.com',
  facebook: 'https://www.facebook.com/Joshibandhu',
  mapsUrl:
    'https://www.google.com/maps/place/Joshi+Bandhu+Gems+%26+Jewellery/@21.0139,75.5651732,17z/data=!4m6!3m5!1s0x3bd90fa481fd4bd7:0xb854f917545c1579!8m2!3d21.0139!4d75.5651732',
  mapsEmbed: 'https://www.google.com/maps?q=21.0139,75.5651732&z=17&output=embed',
  // TODO(client): confirm store hours. Do not publish guessed hours.
  hours: null as null | string,
};

export const yearsOfTrust = new Date().getFullYear() - site.founded;

export function waLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/about/', label: 'Our Story' },
  { href: '/collections/', label: 'Collections' },
  { href: '/gemmology/', label: 'Gemmology' },
  { href: '/jewel-spa/', label: 'Jewel Spa' },
  { href: '/visit/', label: 'Visit Us' },
];
