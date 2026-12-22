export const SITE = {
  name: 'Evan Chen',
  fullName: 'Tsung-Yu (Evan) Chen',
  role: 'Researcher',
  tagline: 'Deep Generative Models · Multi-Player CFR · Mean Field Games',
  description:
    'Personal website, research projects, and technical blog of Tsung-Yu (Evan) Chen — researching Diffusion / Deep Generative Models, Multi-Player Counterfactual Regret Minimization (CFR), and Mean Field Games.',
  url: 'https://evanchen0830.github.io',
  email: 'tsung.yu.chen0830@gmail.com',
  github: 'https://github.com/EvanChen0830',
  linkedin: 'https://www.linkedin.com/in/tsung-yu-chen-a2512a166/',
};

export const NAV_ITEMS = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about/' },
] as const;

export interface ExperienceItem {
  org: string;
  role: string;
  period: string;
  summary: string;
  kind: 'work' | 'education' | 'award';
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'Vatic Labs',
    role: 'Quantitative Researcher',
    period: 'Until Oct',
    kind: 'work',
    summary:
      'Researched statistical modeling pipelines, high-dimensional signal extraction, and deep generative architectures for financial time series.',
  },
  {
    org: 'VICI',
    role: 'Quantitative Researcher',
    period: 'Prior',
    kind: 'work',
    summary:
      'Researched and developed systematic algorithmic trading strategies and statistical models.',
  },
  {
    org: 'National Tsing Hua University (NTHU)',
    role: 'M.S.',
    period: '2019 – 2021',
    kind: 'education',
    summary:
      'Graduate training in statistical modeling, mathematical optimization, and machine learning.',
  },
  {
    org: 'WorldQuant Global Alphathon 2022',
    role: '3rd Prize (Stage 2 Taiwan) · Top 29 Globally',
    period: '2022',
    kind: 'award',
    summary:
      'Ranked Top 29 globally out of 1,022 competing teams.',
  },
];
