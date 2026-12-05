import site from '../data/site.json';
import about from '../data/about.json';
import universe from '../data/universe.json';
import guardians from '../data/guardians.json';
import roadmap from '../data/roadmap.json';
import { isVisible, siteApproved } from './gate';
import { readablePrinciples } from './principles';

export interface NavItem {
  label: string;
  href: string;
}

// A link exists only if the page behind it will be built.
export function navItems(): NavItem[] {
  const items: NavItem[] = [];
  if (isVisible(about)) items.push({ label: 'Who we are', href: '/about/' });
  if (universe.some(isVisible)) items.push({ label: 'Universe', href: '/universe/' });
  if (guardians.some(isVisible)) items.push({ label: 'Guardians', href: '/guardians/' });
  if (readablePrinciples().length > 0) items.push({ label: 'Docs', href: '/docs/' });
  if (roadmap.some(isVisible)) items.push({ label: 'The way to go', href: '/next/' });
  if (siteApproved()) items.push({ label: 'Updates', href: '/updates/' });
  if (site.contactEmail) items.push({ label: 'Join', href: '/join/' });
  return items;
}
