export const site = {
  name: 'Oja',
  title: 'Oja: point of sale, inventory and profit tracking for African shops',
  description:
    'Sell at the counter or online, track every item in stock, send invoices and receipts, and see your real profit. Works offline. Free on Android and iOS.',
  locale: 'en_NG',

  links: {
    playStore: 'https://play.google.com/store/apps/details?id=com.lynx.jarabiz',
    appStore: 'https://apps.apple.com/ng/app/oja-stock-sales-profit/id6819457739',
    whatsapp: 'https://wa.me/2349136754333',
    email: 'support@getoja.ng',
    x: 'https://x.com/getOja_ng',
    instagram: 'https://www.instagram.com/getoja_ng/',
    facebook: 'https://web.facebook.com/getOja.ng/',
  },

  nav: [
    { label: 'Features', href: '/#features' },
    { label: 'Online sellers', href: '/#online' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'FAQ', href: '/#faq' },
  ],

  pricingVisible: false,
  company: 'Lynx Limited',
  rcNumber: '8834651',
} as const;
