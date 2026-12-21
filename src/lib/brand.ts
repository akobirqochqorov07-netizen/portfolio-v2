// Brand configuration - replace these values with your own brand
// NOTE: Translatable fields (workHours, addresses.name, addresses.street, addresses.hours)
// are now managed via messages/*.json under the "Brand" namespace.
export const brand = {
  name: 'Elit Dekor',
  fullName: 'Elit Dekor',
  tagline: "San'at va Mahorat Qalbida",
  description:
    "Elit Dekor kompanıyası dekorativ va interyer uchun ganch mahsulotlarini ishlab chiqarish bilan shug'ullanadi. Faoliyatimizni 2018-yilda boshlaganmiz.",
  logo: '/images/rasm3.png',
  logoFooter: '/images/rasm3.png',
  logoWhite: '/images/rasm3.png',
  favicon: '/images/ikon_gold.png',
  phone: '+998 97 920 07 09',
  phone2: '+998 97 911 62 72',
  phoneHref: 'tel:+998979200709',
  phoneHref2: 'tel:+998979116272',
  email: 'info@elitdekor.uz',
  emailHref: 'mailto:info@elitdekor.uz',

  city: 'Samarqand',
  addresses: [
    {
      city: 'Samarqand',
      phone: '+998 97 920 07 09',
      phoneHref: 'tel:+998979200709',
      email: 'info@elitdekor.uz',
    },
  ],

  social: {
    telegram: 'https://t.me/Ibodillaev_jafar',
    telegramManager: 'https://t.me/Ibodillaev_jafar',
    whatsapp: 'https://wa.me/998979200709',
  },
  colors: {
    primary: '#0F4C81',
    accent: '#D4AF37',
    dark: '#111827',
    text: '#333333',
    white: '#ffffff',
  },
  seo: {
    title: 'Elit Dekor - Interyer va Dekorativ ganch mahsulotlari',
    description:
      '⚜️ Elit Dekor. Ganch mahsulotlari ishlab chiqarish, yetkazib berish, dizayn va montaj xizmatlari.',
  },
};

export default brand;
