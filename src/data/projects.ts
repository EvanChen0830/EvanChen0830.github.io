export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Generative Modeling' | 'Statistical Geometry' | 'Factor & Attribution' | 'Competition & Systems';
  accent: 'feat' | 'label' | 'ticker' | 'time' | 'guide';
  featured: boolean;
  year: string;
  summary: string;
  metrics: string[];
  tags: string[];
  links: { label: string; href: string; external?: boolean }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'diffusion-statarb',
    title: 'Conditional Diffusion for Statistical Arbitrage',
    subtitle: 'Full joint conditional return distributions p(Y | X) across tickers and horizons',
    category: 'Generative Modeling',
    accent: 'time',
    featured: true,
    year: '2026',
    summary:
      'End-to-end generative modeling architecture replacing point return predictions with sampled multi-ticker, multi-horizon return distributions. Features a factored Transformer denoiser, classifier-free and auto-guidance, fast ODE/SDE sampling, and a proxy-distribution calibration test.',
    metrics: [
      '11 bespoke architecture & diagnostic diagrams',
      'Subsumes Direction, Activity & Tail in one generative object',
      'Applied to multi-horizon market-making regimes & cross-equity co-movement',
    ],
    tags: ['Diffusion Models', 'Transformers', 'Stat-Arb', 'Probabilistic Calibration'],
    links: [
      {
        label: 'Read Implementation Guide',
        href: '/quant/model/diffusion-statarb-implementation-guide/',
      },
      {
        label: 'Summary Slides (PDF)',
        href: '/diffusion-intro-summary.pdf',
      },
    ],
  },
  {
    id: 'predictive-geometry',
    title: 'Cross-Sectional Predictive Geometry & Selection Engine',
    subtitle: 'Orthogonal D/V/T decomposition, permutation parallel analysis & submodular coverage',
    category: 'Statistical Geometry',
    accent: 'feat',
    featured: true,
    year: '2026',
    summary:
      'A three-part theoretical and matrix-implementation framework for evaluating thousands of candidate cross-sectional features without leaderboard overfitting. Separates predictive energy additively into Direction, Activity, and Tail channels, calibrates spectral rank via block-circular date permutations, and selects non-redundant sets via certified submodular optimization.',
    metrics: [
      'Additive decomposition Q = Q_D + Q_V + Q_T via Gram-Schmidt lift',
      'Westfall–Young & permutation-FDR multiple-testing calibration',
      'Direction-first budget allocation with submodular optimality guarantee',
    ],
    tags: ['Cross-Sectional Geometry', 'Operator SVD', 'Submodularity', 'Feature Selection'],
    links: [
      {
        label: 'Formal Theory',
        href: '/quant/feature-evaluation/cross-sectional-predictive-geometry/',
      },
      {
        label: 'Matrix Pipeline',
        href: '/quant/feature-evaluation/cross-sectional-feature-selection/',
      },
      {
        label: 'Selection Bridge',
        href: '/quant/feature-evaluation/selection-bridge-eligibility-grouping-coverage/',
      },
    ],
  },
  {
    id: 'alpha-factor-attribution',
    title: 'Factor Basis & Residual Alpha Attribution',
    subtitle: 'Walk-forward linear surrogates, PCA subspace stability & five deployment verdicts',
    category: 'Factor & Attribution',
    accent: 'label',
    featured: true,
    year: '2026',
    summary:
      'Unified framework connecting point-in-time factor construction with post-model alpha evaluation. Quantifies PCA factor rotation via Procrustes alignment and subspace invariants, then decomposes any model alpha into Full, Inherited (linear surrogate), and genuinely Novel residual components.',
    metrics: [
      'Separates factor-mediated vs. idiosyncratic alpha across every pipeline stage',
      'Resolves every research run into 5 actionable diagnostic cases',
      'Companion symbolic verification suite (verify_factor_math.py)',
    ],
    tags: ['Factor Models', 'PCA Subspaces', 'Linear Surrogates', 'Alpha Evaluation'],
    links: [
      {
        label: 'Label–Alpha Geometry',
        href: '/quant/alpha-evaluation/label-alpha-geometry/',
      },
      {
        label: 'Factor Definition & Evaluation',
        href: '/quant/factor/factor-definition-and-evaluation/',
      },
    ],
  },
  {
    id: 'universe-coupling',
    title: 'Multi-Sub-Universe Directional Coupling Geometry',
    subtitle: 'Testing asset universe eligibility as a first-class geometric object',
    category: 'Statistical Geometry',
    accent: 'ticker',
    featured: true,
    year: '2026',
    summary:
      'Replaces ad-hoc liquidity or sector universe filters with a formal geometric test: restriction Gram operators, canonical V↔D coupling spectra, factor-neutral sub-universe variants, and size-matched stratified membership permutation nulls.',
    metrics: [
      'Detects spurious concentration and factor tilts before feature modeling',
      'Size-matched stratified nulls control for sub-universe cardinality',
    ],
    tags: ['Universe Selection', 'Gram Operators', 'Permutation Tests'],
    links: [
      {
        label: 'Read Guide',
        href: '/quant/universe/multi-sub-universe-directional-coupling-geometry/',
      },
    ],
  },
  {
    id: 'worldquant-alphathon',
    title: 'WorldQuant Global Alphathon 2022',
    subtitle: 'Top 29 Globally (out of 1,022 teams) · 3rd Prize Stage 2 Taiwan Region',
    category: 'Competition & Systems',
    accent: 'guide',
    featured: false,
    year: '2022',
    summary:
      'Researched, cross-validated, and deployed a portfolio of 90+ uncorrelated cross-sectional algorithmic alpha strategies under strict turnover, drawdown, and market-neutrality constraints.',
    metrics: [
      'Top 2.8% globally (29 / 1,022 teams)',
      '90+ production-grade systematic alpha expressions deployed',
      '3rd Prize — Stage 2 Taiwan Regional Leaderboard',
    ],
    tags: ['Alpha Research', 'Cross-Sectional Equities', 'Systematic Trading'],
    links: [
      { label: 'Research Philosophy', href: '/research/' },
      { label: 'About & Experience', href: '/about/' },
    ],
  },
  {
    id: 'mft-research-map',
    title: 'MFT Research Master Framework',
    subtitle: '55-topic research agenda spanning Mandate & Horizon through Alpha Crowding',
    category: 'Statistical Geometry',
    accent: 'feat',
    featured: false,
    year: '2026',
    summary:
      'A structured 10-layer dependency map organizing every open and published research question in mid-frequency quantitative investing — from point-in-time representation and covariance estimation risk to portfolio robustness and crowded unwind geometry.',
    metrics: [
      '10 pipeline layers · 55 indexed research questions (IR-01 to IR-55)',
      'Live links to published notes and deep section anchors',
    ],
    tags: ['Research Agenda', 'MFT Pipeline', 'Portfolio Construction', 'Crowding'],
    links: [
      { label: 'Explore Research Map', href: '/research/#research-map' },
    ],
  },
];
