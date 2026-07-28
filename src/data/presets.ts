import { PresetDilemma } from '../types';

export const PRESET_DILEMMAS: PresetDilemma[] = [
  {
    id: 'job-offer',
    title: 'High-Paying Tech Corp vs Fast-Growing Startup',
    category: 'Career',
    options: ['Offer A: Big Tech Senior Role ($190k + Stock)', 'Offer B: Series B Startup Lead ($160k + 0.5% Equity)'],
    context: 'Looking for maximum career acceleration over 3 years, care deeply about engineering culture and autonomy, have moderate risk tolerance.',
    icon: 'Briefcase',
  },
  {
    id: 'relocation',
    title: 'Relocate to San Francisco vs Stay in Austin',
    category: 'Lifestyle',
    options: ['Move to San Francisco, CA', 'Stay in Austin, TX'],
    context: 'Remote tech role allowed in both. SF offers higher networking and ocean/mountains, Austin offers 0% state income tax and closer family.',
    icon: 'MapPin',
  },
  {
    id: 'buy-rent',
    title: 'Buy First Home vs Keep Renting & Invest',
    category: 'Finance',
    options: ['Buy a $450k Townhome (20% Down)', 'Continue Renting ($2,200/mo) & Invest Surplus'],
    context: 'Planning to stay in current city for at least 5 years. Interest rates around 6.5%. Value stability vs liquidity flexibility.',
    icon: 'Home',
  },
  {
    id: 'framework',
    title: 'Migrate to Next.js Fullstack vs Keep SPA + Express API',
    category: 'Technology',
    options: ['Migrate to Next.js App Router', 'Maintain Vite SPA + Dedicated Express API'],
    context: 'Existing codebase is Vite React SPA with Express backend. Team is 3 devs. Need better SEO and faster page load speeds for marketing pages.',
    icon: 'Code',
  },
];
