import type { FC } from 'hono/jsx';

/**
 * One switch for the OKRA Objective 7 page. It was hidden on Nov 23, 2026, brought back on Dec 2, 2026 as a
 * sub-page of Metrics (Jemma, on Jason's recommendation for the Dec 4 review), and hidden again on Dec 3, 2026
 * (Jemma). While false: the sub-links are not shown, both addresses forward to /metrics, and the page is left
 * out of the sitemap. The page itself (OkraPage) and its data (OKRA_OBJECTIVE) are kept, so true brings it back.
 */
export const OBJECTIVE_7_VISIBLE = false;

/**
 * Sub-links under the Metrics page. Append `metricsSubnavStyles` to the page's styles.
 * Renders nothing while the OKRA Objective 7 page is hidden: a one-link menu would only be noise.
 */
export const metricsSubnavStyles = `
.subnav { display: flex; gap: 28px; flex-wrap: wrap; margin: 0 0 28px; border-bottom: 1px solid #e2e8f0; }
.subnav a { padding: 8px 0 9px; margin-bottom: -1px; font-size: 15px; font-weight: 600; color: #4b5563; text-decoration: none; border-bottom: 3px solid transparent; }
.subnav a:hover { color: #C8102E; }
.subnav a[aria-current="page"] { color: #001e62; border-bottom-color: #C8102E; }
.subnav a:focus-visible { outline: 3px solid #C8102E; outline-offset: 2px; border-radius: 2px; }
@media print { .subnav { display: none; } }
`;

const LINKS = [
    { id: 'metrics', href: '/metrics', label: 'Metrics' },
    { id: 'objective-7', href: '/metrics/objective-7', label: 'OKRA Objective 7' },
] as const;

export const MetricsSubnav: FC<{ current: typeof LINKS[number]['id'] }> = ({ current }) => {
    if (!OBJECTIVE_7_VISIBLE) return null;
    return (
        <nav class="subnav" aria-label="Metrics pages">
            {/* The class keeps these out of the site-wide "underline links in body text" rule; they are navigation, not text */}
            {LINKS.map(link => <a class="subnav-link" href={link.href} aria-current={link.id === current ? 'page' : undefined}>{link.label}</a>)}
        </nav>
    );
};
