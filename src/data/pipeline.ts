export type StageSlug =
  | 'universe'
  | 'factor'
  | 'feature-evaluation'
  | 'model'
  | 'alpha-evaluation';

export type AccentToken = 'ticker' | 'guide' | 'feat' | 'time' | 'label';

export interface PipelineStage {
  order: number;
  slug: StageSlug;
  label: string;
  shortLabel: string;
  color: AccentToken;
  tagline: string;
  description: string;
  question: string;
}

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    order: 1,
    slug: 'universe',
    label: 'Universe',
    shortLabel: 'Universe',
    color: 'ticker',
    tagline: 'Which assets are eligible, tested as a geometric object.',
    description:
      'Treating universe selection as an analyzable geometric layer before feature engineering starts: restriction Gram operators, canonical V–D coupling, and size-matched membership nulls without look-ahead.',
    question:
      'Does restricting to a candidate sub-universe genuinely concentrate directional structure out of sample, or is it just a factor tilt?',
  },
  {
    order: 2,
    slug: 'factor',
    label: 'Factor',
    shortLabel: 'Factor',
    color: 'guide',
    tagline: 'Exposures, factor returns, specific risk, and subspace stability.',
    description:
      'Defining and validating the factor basis that Universe, Feature, and Alpha layers rely on: centered point-in-time exposures, characteristic vs. PCA factors, subspace rotation, Procrustes alignment, and evaluation checks.',
    question:
      'Which factor dimensions are genuinely estimable and stable across windows, and which quantities survive PCA rotation?',
  },
  {
    order: 3,
    slug: 'feature-evaluation',
    label: 'Feature Evaluation',
    shortLabel: 'Feature Eval',
    color: 'feat',
    tagline: 'Which features carry real signal, and selecting among them.',
    description:
      'Evaluating candidate features via orthogonal Direction/Activity/Tail lifting, cross-covariance operator SVD, block-circular permutation nulls, independence-aware eligibility gates, and submodular greedy coverage.',
    question:
      'What kind of predictive energy does a feature carry, does it clear a procedure-matched null, and is it non-redundant with what is already kept?',
  },
  {
    order: 4,
    slug: 'model',
    label: 'Model',
    shortLabel: 'Model',
    color: 'time',
    tagline: 'Generative diffusion: learning the full conditional return distribution.',
    description:
      'Moving beyond scalar point forecasts to deep generative diffusion models that learn the full joint conditional return distribution p(Y | X) across multiple tickers and horizons simultaneously.',
    question:
      'How do we learn, guide, sample, and calibrate a full multi-ticker, multi-horizon conditional return distribution?',
  },
  {
    order: 5,
    slug: 'alpha-evaluation',
    label: 'Alpha Evaluation',
    shortLabel: 'Alpha Eval',
    color: 'label',
    tagline: 'Significance, breadth, and residual novelty beyond linear surrogates.',
    description:
      'Applying the same geometric scrutiny to model outputs: leakage control, full/inherited/novel decomposition via walk-forward linear surrogates, factor attribution, and five actionable deployment verdicts.',
    question:
      'Did a complex model discover genuinely novel alpha, or merely repackage linear combinations of its input features and known factors?',
  },
];

export const STAGE_MAP: Record<StageSlug, PipelineStage> = Object.fromEntries(
  PIPELINE_STAGES.map((s) => [s.slug, s])
) as Record<StageSlug, PipelineStage>;
