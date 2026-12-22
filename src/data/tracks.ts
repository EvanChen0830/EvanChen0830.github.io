export type ResearchTrackSlug = 'diffusion' | 'cfr-mfg';
export type BlogTrackSlug = ResearchTrackSlug | 'notes';
export type AccentToken = 'feat' | 'label' | 'ticker' | 'time' | 'guide';

export interface ResearchTrack {
  slug: ResearchTrackSlug;
  label: string;
  shortLabel: string;
  accent: AccentToken;
  tagline: string;
  description: string;
  keywords: string[];
}

export const RESEARCH_TRACKS: ResearchTrack[] = [
  {
    slug: 'diffusion',
    label: 'Diffusion & Deep Generative Models',
    shortLabel: 'Diffusion / Generative',
    accent: 'time',
    tagline: 'Score-based generative modeling, conditional distributions, and sampling dynamics.',
    description:
      'Understanding and building deep generative architectures — from score matching, diffusion SDEs/ODEs, and flow matching to guidance mechanisms, fast samplers, and probabilistic calibration.',
    keywords: ['Diffusion Models', 'Score Matching', 'Flow Matching', 'Conditional Generation', 'Guidance'],
  },
  {
    slug: 'cfr-mfg',
    label: 'Multi-Player CFR & Mean Field Games',
    shortLabel: 'CFR & Mean Field Games',
    accent: 'ticker',
    tagline: 'Regret minimization in multi-agent imperfect-information games and large-population equilibria.',
    description:
      'Studying Counterfactual Regret Minimization (CFR) beyond two-player zero-sum settings — exploring multi-player game dynamics, equilibrium computation, and Mean Field Games (MFG) for scaling strategic interaction to large populations.',
    keywords: ['CFR', 'Multi-Player Games', 'Mean Field Games', 'Equilibrium Computation', 'Regret Minimization'],
  },
];

export const TRACK_MAP: Record<BlogTrackSlug, { label: string; shortLabel: string; accent: AccentToken }> = {
  diffusion: {
    label: RESEARCH_TRACKS[0].label,
    shortLabel: RESEARCH_TRACKS[0].shortLabel,
    accent: RESEARCH_TRACKS[0].accent,
  },
  'cfr-mfg': {
    label: RESEARCH_TRACKS[1].label,
    shortLabel: RESEARCH_TRACKS[1].shortLabel,
    accent: RESEARCH_TRACKS[1].accent,
  },
  notes: {
    label: 'General Notes',
    shortLabel: 'Notes',
    accent: 'feat',
  },
};
