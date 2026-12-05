import { isVisible } from './gate';

interface PrincipleModule {
  frontmatter: Record<string, any>;
  Content: any;
  getHeadings: () => { depth: number; slug: string; text: string }[];
}

const mods = import.meta.glob('../content/principles/*.md', { eager: true }) as Record<string, PrincipleModule>;

export const allPrinciples = Object.values(mods)
  .map((m) => ({ fm: m.frontmatter, Content: m.Content, getHeadings: m.getHeadings }))
  .sort((a, b) => a.fm.number - b.fm.number);

export const visiblePrinciples = () => allPrinciples.filter((p) => isVisible(p.fm));
export const readablePrinciples = () => visiblePrinciples().filter((p) => p.fm.published === true);
