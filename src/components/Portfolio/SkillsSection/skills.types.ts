export type SkillCategoryId = 'all' | 'ai' | 'frontend' | 'backend' | 'ops';

export type TechCategoryId = Exclude<SkillCategoryId, 'all'>;

export interface SkillCategoryOption {
  id: SkillCategoryId;
  label: string;
}

export interface OrbitalConfig {
  /** Base 3D coordinates around the central sphere */
  position: [number, number, number];
  /** Orbital radius from origin */
  radius: number;
  /** Floating bob amplitude */
  floatAmplitude: number;
  /** Floating bob speed (rad/s) */
  floatSpeed: number;
  /** Phase offset so nodes never bob in lockstep */
  phase: number;
}

export interface TechNodeItem {
  id: string;
  name: string;
  categoryId: TechCategoryId;
  categoryLabel: string;
  description: string;
  /** Explicitly configured level from portfolioData.ts SKILLS, if available */
  proficiency?: string;
  /** Brand accent color for glow & badge ring */
  accentColor: string;
  /** Authentic SVG markup (viewBox 0 0 64 64) for both DOM & 3D texture rendering */
  svgMarkup: string;
  orbital: OrbitalConfig;
}
