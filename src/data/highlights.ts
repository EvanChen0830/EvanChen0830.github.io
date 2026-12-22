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
  /** Optional inline SVG path relative to src/assets/diagrams/ (inherits light/dark theme) */
  diagram?: string;
  /** Optional static image path (e.g. /images/teaser.webp or .gif/.png) */
  image?: string;
  mediaAlt: string;
  venue: string;
  year: string;
  authors?: string;
  accent: 'feat' | 'label' | 'ticker' | 'time' | 'guide';
  categories: HighlightCategory[];
  tldr: string;
  abstract?: string;
  links: HighlightLink[];
}

/**
 * Add Research Highlight entries here.
 * When this array is empty, <ResearchHighlights /> stays hidden automatically.
 */
export const RESEARCH_HIGHLIGHTS: ResearchHighlight[] = [];
