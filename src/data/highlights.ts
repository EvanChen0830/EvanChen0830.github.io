export interface HighlightCategory {
  label: string;
  accent: 'feat' | 'label' | 'ticker' | 'time' | 'guide';
}

export interface HighlightLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ResearchHighlight {
  id: string;
  title: string;
  href: string;
  diagram: string;
  diagramAlt: string;
  stage: string;
  year: string;
  accent: 'feat' | 'label' | 'ticker' | 'time' | 'guide';
  categories: HighlightCategory[];
  tldr: string;
  abstract: string;
  links: HighlightLink[];
}

export const RESEARCH_HIGHLIGHTS: ResearchHighlight[] = [
  {
    id: 'diffusion-statarb',
    title: 'Diffusion Models for Statistical Arbitrage: Learning the Full Conditional Return Distribution',
    href: '/quant/model/diffusion-statarb-implementation-guide/',
    diagram: 'diffusion-book/fig01.svg',
    diagramAlt: 'Conditional diffusion input and output tensor shapes across tickers and horizons',
    stage: 'Model Stage · End-to-End Implementation Guide',
    year: '2026',
    accent: 'time',
    categories: [
      { label: 'Generative Modeling', accent: 'time' },
      { label: 'Diffusion Models', accent: 'time' },
      { label: 'Statistical Arbitrage', accent: 'label' },
    ],
    tldr: 'Replaces scalar point return forecasts with a score-based conditional diffusion Transformer that samples joint multi-ticker, multi-horizon return distributions p(Y | X).',
    abstract:
      'Instead of collapsing cross-sectional return prediction into a single expected value or rank, this guide builds an end-to-end conditional diffusion model that learns the full joint return distribution p(Y | X) across multiple tickers and horizons simultaneously. It specifies exact tensor contracts, a factored Transformer denoiser, score-matching losses, classifier-free and auto-guidance, fast ODE/SDE sampling, and a falsifiable proxy-distribution calibration test. The generative framing subsumes the Direction/Activity/Tail decomposition into one object: its first moment is direction, its dispersion and co-movement structure is activity, and its tail mass is tail risk — directly powering multi-horizon market-making regime selection and cross-equity stat-arb.',
    links: [
      { label: 'Full Guide', href: '/quant/model/diffusion-statarb-implementation-guide/' },
      { label: 'Summary Slides (PDF)', href: '/diffusion-intro-summary.pdf' },
      { label: 'Model Stage', href: '/quant/model/' },
    ],
  },
  {
    id: 'predictive-geometry',
    title: 'Cross-Sectional Predictive Geometry: Orthogonal Direction, Activity & Tail Decomposition',
    href: '/quant/feature-evaluation/cross-sectional-predictive-geometry/',
    diagram: 'feature-eval/fig-mechanism-blocks.svg',
    diagramAlt: 'Sequential Gram-Schmidt decomposition of cross-sectional predictive signal into Direction, Activity, and Tail blocks',
    stage: 'Feature Evaluation · Formal Theory & Operator SVD',
    year: '2026',
    accent: 'feat',
    categories: [
      { label: 'Cross-Sectional Geometry', accent: 'feat' },
      { label: 'Operator SVD', accent: 'feat' },
      { label: 'Null Calibration', accent: 'guide' },
    ],
    tldr: 'Lifts whitened cross-sectional returns into three exactly orthogonal channels (Direction, Activity, Tail) so any signal\'s predictive energy decomposes additively without leakage.',
    abstract:
      'Before scoring candidate features, raw forward returns are within-date demeaned, horizon-banded, and rank-controlled whitened, then orthogonally lifted into Direction (who outperforms), Activity (dispersion and co-movement), and Tail (large-move-conditional direction) blocks via Gram–Schmidt. A feature library\'s entire predictive relationship reduces to a single cross-covariance operator C = XᵀWΦ whose energy splits additively (Q = Q_D + Q_V + Q_T). Significant spectral rank is calibrated via block-circular date-permutation parallel analysis, while inverse-Herfindahl effective sample size (T_eff, N_eff) prevents concentrated few-name bets from disguising themselves as broad alpha.',
    links: [
      { label: 'Formal Theory', href: '/quant/feature-evaluation/cross-sectional-predictive-geometry/' },
      { label: 'Matrix Pipeline', href: '/quant/feature-evaluation/cross-sectional-feature-selection/' },
      { label: 'Feature Stage', href: '/quant/feature-evaluation/' },
    ],
  },
  {
    id: 'selection-bridge',
    title: 'Eligibility, Grouping, and Submodular Coverage: The Formal Feature Selection Layer',
    href: '/quant/feature-evaluation/selection-bridge-eligibility-grouping-coverage/',
    diagram: 'feature-eval/fig-selection-bridge.svg',
    diagramAlt: 'Five eligibility gates, two-tier mechanism and correlation grouping, and greedy submodular coverage',
    stage: 'Feature Evaluation · Formal Selection Bridge',
    year: '2026',
    accent: 'feat',
    categories: [
      { label: 'Feature Selection', accent: 'feat' },
      { label: 'Submodularity', accent: 'ticker' },
      { label: 'Multiple Testing', accent: 'guide' },
    ],
    tldr: 'Bridges feature evaluation and model training with five independence-aware eligibility gates, two-tier redundancy clustering, and certified greedy submodular coverage.',
    abstract:
      'Selecting features via a univariate IC leaderboard systematically overfits and crowds into redundant bets. This framework enforces a strict discovery/evaluation split with five eligibility criteria (Westfall–Young directional significance, target-alignment significance, temporal stability, cross-sectional stability, and direction consistency), clusters survivors in two nested tiers — mechanism-similarity groups and raw correlation families — and solves a direction-first submodular coverage objective with a certified (1 − 1/e) approximation guarantee and soft breadth discounting.',
    links: [
      { label: 'Selection Bridge', href: '/quant/feature-evaluation/selection-bridge-eligibility-grouping-coverage/' },
      { label: 'Worked Matrix Example', href: '/quant/feature-evaluation/cross-sectional-feature-selection/' },
    ],
  },
  {
    id: 'label-alpha-geometry',
    title: 'Label–Alpha Geometry: Significance, Mechanism Inheritance, and Residual Novelty',
    href: '/quant/alpha-evaluation/label-alpha-geometry/',
    diagram: 'alpha-eval/fig-alpha-three-layers.svg',
    diagramAlt: 'Three-layer alpha evaluation: raw exposure, mechanism inheritance, and residual novelty beyond linear surrogates',
    stage: 'Alpha Evaluation · Diagnostic Framework',
    year: '2026',
    accent: 'label',
    categories: [
      { label: 'Alpha Attribution', accent: 'label' },
      { label: 'Linear Surrogates', accent: 'feat' },
      { label: 'Null Calibration', accent: 'guide' },
    ],
    tldr: 'Decomposes any trained model\'s alpha into Full, Inherited (walk-forward linear surrogate), and genuinely Novel residual signal — resolving every run into five deployment verdicts.',
    abstract:
      'A non-linear ML or generative model can appear strong simply by repackaging linear combinations of its input features or standing factor exposures. Label–Alpha Geometry applies the exact D/V/T coordinate system one layer up: it fits a leakage-free walk-forward linear surrogate on the same feature span, isolates the residual alpha the linear surrogate cannot reconstruct, tests factor vs. specific attribution, and maps every research run onto five concrete diagnostic outcomes (e.g., genuinely novel alpha, fully inherited, mechanism drift, or noise overfit).',
    links: [
      { label: 'Full Guide', href: '/quant/alpha-evaluation/label-alpha-geometry/' },
      { label: 'Alpha Stage', href: '/quant/alpha-evaluation/' },
    ],
  },
  {
    id: 'universe-coupling',
    title: 'Multi-Sub-Universe Directional Coupling Geometry',
    href: '/quant/universe/multi-sub-universe-directional-coupling-geometry/',
    diagram: 'universe/fig-universe-coupling.svg',
    diagramAlt: 'Restriction Gram operator and canonical V-D directional coupling across candidate sub-universes',
    stage: 'Universe Stage · Geometric Eligibility Framework',
    year: '2026',
    accent: 'ticker',
    categories: [
      { label: 'Universe Geometry', accent: 'ticker' },
      { label: 'Cross-Sectional Geometry', accent: 'feat' },
      { label: 'Null Calibration', accent: 'guide' },
    ],
    tldr: 'Treats asset universe selection itself as a falsifiable geometric object via restriction Gram operators, canonical V↔D coupling spectra, and size-matched membership nulls.',
    abstract:
      'Choosing a tradable universe by ad-hoc sector, market-cap, or liquidity cutoffs treats eligibility as an untested assumption. This monograph formulates sub-universe discovery directly on the lifted return geometry: computing restriction Gram operators, canonical Activity–Direction coupling spectra, factor-neutral variants that separate residual structure from mere factor tilts, and size-matched stratified membership permutation nulls that prevent look-ahead concentration.',
    links: [
      { label: 'Full Guide', href: '/quant/universe/multi-sub-universe-directional-coupling-geometry/' },
      { label: 'Universe Stage', href: '/quant/universe/' },
    ],
  },
  {
    id: 'factor-definition',
    title: 'Factor Definition and Evaluation: Subspace Stability, PCA Rotation, and Alignment',
    href: '/quant/factor/factor-definition-and-evaluation/',
    diagram: 'factor/fig-factor-subspace.svg',
    diagramAlt: 'Point-in-time exposures, orthogonal factor/specific projections, PCA subspace alignment, and downstream layer consumers',
    stage: 'Factor Stage · Formal Specification',
    year: '2026',
    accent: 'guide',
    categories: [
      { label: 'Factor Models', accent: 'guide' },
      { label: 'Alpha Attribution', accent: 'label' },
    ],
    tldr: 'Defines the point-in-time factor basis shared across Universe, Feature, and Alpha layers — distinguishing rotation-invariant subspace quantities from basis-dependent PCA premia.',
    abstract:
      'Universe, Feature, and Alpha chapters all ask factor questions against a common basis. This guide specifies centered point-in-time exposures, compares characteristic vs. statistical (PCA) factors, analyzes why PCA eigenvectors rotate across rolling windows while their spanned subspace remains stable, introduces eigengap blocks and Procrustes alignment, and establishes five validation checks determining which numbers downstream stages may safely consume.',
    links: [
      { label: 'Full Guide', href: '/quant/factor/factor-definition-and-evaluation/' },
      { label: 'Factor Stage', href: '/quant/factor/' },
    ],
  },
];
