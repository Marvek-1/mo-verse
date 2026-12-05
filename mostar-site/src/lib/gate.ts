// Everything on the public site is gated. An entry is shown only when it is public AND approved
// by the publisher. Preview builds (PREVIEW=true) also show unapproved entries, clearly tagged.
import site from '../data/site.json';

export const PREVIEW = process.env.PREVIEW === 'true';
export const LAUNCHED = process.env.PUBLIC_LAUNCHED === 'true';

export interface Gated {
  public?: boolean;
  approvedBy?: string | null;
}

export const isApproved = (x: Gated) => x.public === true && Boolean(x.approvedBy);
export const isVisible = (x: Gated) => isApproved(x) || PREVIEW;
export const isPreviewOnly = (x: Gated) => PREVIEW && !isApproved(x);
export const siteApproved = () => Boolean(site.copyApprovedBy) || PREVIEW;

export const STATUSES = ['Built', 'Building', 'Planned', 'Paused'] as const;

export const fmtDate = (iso?: string | null) => {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d);
};
