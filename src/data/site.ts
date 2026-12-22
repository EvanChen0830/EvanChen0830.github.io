export const SITE = {
  name: 'Evan Chen',
  fullName: 'Tsung-Yu (Evan) Chen',
  role: 'Quantitative Researcher',
  description:
    'Personal website, portfolio, and research notes of Tsung-Yu (Evan) Chen — Quantitative Researcher.',
  url: 'https://evanchen0830.github.io',
  email: 'tsung.yu.chen0830@gmail.com',
  github: 'https://github.com/EvanChen0830',
  linkedin: 'https://www.linkedin.com/in/tsung-yu-chen-a2512a166/',
};

export const NAV_ITEMS = [
  { label: 'Notes', href: '/notes/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'About', href: '/about/' },
] as const;

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  summary: string;
  highlights?: string[];
  kind: 'work' | 'education' | 'award';
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'Vatic Labs',
    role: 'Quantitative Researcher',
    period: 'Until Oct',
    kind: 'work',
    summary:
      'Researched and developed statistical arbitrage pipelines, high-dimensional signal extraction models, and deep generative architectures for financial time series.',
  },
  {
    org: 'VICI',
    role: 'Quantitative Researcher',
    period: 'Prior',
    kind: 'work',
    summary:
      'Researched and developed systematic algorithmic trading strategies and statistical arbitrage models.',
  },
  {
    org: 'National Tsing Hua University (NTHU)',
    role: 'M.S.',
    period: '2019 – 2021',
    kind: 'education',
    summary:
      'Graduate research and quantitative foundation in statistical modeling, linear algebra, and machine learning.',
  },
  {
    org: 'WorldQuant Global Alphathon 2022',
    role: '3rd Prize (Stage 2 Taiwan) · Top 29 Globally',
    period: '2022',
    kind: 'award',
    summary:
      'Ranked Top 29 globally out of 1,022 competing teams, developing and deploying 90+ systematic algorithmic alpha strategies.',
  },
];
