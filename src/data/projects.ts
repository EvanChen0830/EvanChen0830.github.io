export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accent: 'feat' | 'label' | 'ticker' | 'time' | 'guide';
  featured: boolean;
  year: string;
  summary: string;
  metrics?: string[];
  tags: string[];
  links: { label: string; href: string; external?: boolean }[];
}

/**
 * Add portfolio projects here to showcase them on /projects/ and the homepage.
 */
export const PROJECTS: ProjectItem[] = [];
