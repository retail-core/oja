export interface Plan {
  name: string;
  summary: string;
  monthly: number;
  yearly: number;
  features: string[];
  featured?: boolean;
}

export const plans: Plan[] = [
  {
    name: 'Free',
    summary: 'For trying Oja in a small shop.',
    monthly: 0,
    yearly: 0,
    features: ['20 products', '50 orders a month', 'Owner only, no staff'],
  },
  {
    name: 'Starter',
    summary: 'For a shop with one or two people at the counter.',
    monthly: 8500,
    yearly: 90000,
    features: ['500 products', '1,500 orders a month', '2 staff accounts', 'Everything in Free'],
  },
  {
    name: 'Growth',
    summary: 'For busy shops with a full team.',
    monthly: 15000,
    yearly: 150000,
    featured: true,
    features: ['Unlimited products', '6,000 orders a month', '5 staff accounts', 'Everything in Starter'],
  },
  {
    name: 'Business',
    summary: 'For high-volume stores.',
    monthly: 30000,
    yearly: 330000,
    features: ['Unlimited products', 'Unlimited orders', '14 staff accounts', 'Everything in Growth'],
  },
];