/**
 * Wraps agent-generated HTML fragments with the design system CSS
 * derived from the A2UI "Engineering Editorial" design.md.
 *
 * The agent produces a raw HTML body; this function returns a full
 * self-contained HTML document with design tokens, typography, and
 * a ResizeObserver bridge that reports content height to the parent.
 */

const DESIGN_SYSTEM_CSS = `
  :root {
    /* Surface hierarchy */
    --surface: #f9f9fd;
    --surface-bright: #f9f9fd;
    --surface-dim: #d9dade;
    --surface-container: #eeedf2;
    --surface-container-low: #f3f3f7;
    --surface-container-lowest: #ffffff;
    --surface-container-high: #e8e8ec;
    --surface-container-highest: #e2e2e6;

    /* Primary */
    --primary: #003ec7;
    --primary-container: #0052ff;
    --primary-fixed: #dde1ff;
    --primary-fixed-dim: #b7c4ff;
    --on-primary: #ffffff;

    /* Secondary */
    --secondary: #4459a8;
    --secondary-container: #95aafe;
    --secondary-fixed: #dde1ff;

    /* Tertiary (warnings) */
    --tertiary: #952200;
    --tertiary-container: #bf3003;
    --tertiary-fixed: #ffdbd2;

    /* Text */
    --on-surface: #1a1c1f;
    --on-surface-variant: #434656;
    --on-background: #1a1c1f;

    /* Outline */
    --outline: #737688;
    --outline-variant: #c3c5d9;

    /* Error */
    --error: #ba1a1a;
    --error-container: #ffdad6;

    /* Inverse */
    --inverse-surface: #2f3034;
    --inverse-on-surface: #f0f0f4;
    --inverse-primary: #b7c4ff;

    /* Spacing scale */
    --sp-1: 0.2rem;
    --sp-2: 0.4rem;
    --sp-3: 0.6rem;
    --sp-4: 0.8rem;
    --sp-5: 1rem;
    --sp-6: 1.25rem;
    --sp-7: 1.5rem;
    --sp-8: 1.75rem;
    --sp-10: 2.5rem;
    --sp-12: 3rem;
    --sp-16: 3.5rem;
    --sp-20: 4.5rem;

    /* Radius */
    --radius-sm: 0.25rem;
    --radius-md: 0.375rem;
    --radius-lg: 0.5rem;
    --radius-xl: 0.75rem;

    /* Shadow */
    --shadow-ambient: 0px 12px 32px rgba(26, 28, 31, 0.06);
  }

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    font-size: 0.875rem;
    line-height: 1.6;
    color: var(--on-surface);
    background: var(--surface);
    padding: var(--sp-8);
    -webkit-font-smoothing: antialiased;
  }

  /* Typography: The Narrative Scale */
  .display-lg  { font-size: 3.5rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.1; }
  .display-md  { font-size: 2.75rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.15; }
  .display-sm  { font-size: 2.25rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.2; }
  .headline-lg { font-size: 2rem; font-weight: 600; line-height: 1.25; }
  .headline-md { font-size: 1.5rem; font-weight: 600; line-height: 1.3; }
  .title-lg    { font-size: 1.25rem; font-weight: 600; line-height: 1.35; }
  .title-md    { font-size: 1rem; font-weight: 600; line-height: 1.4; }
  .body-lg     { font-size: 1rem; line-height: 1.6; }
  .body-md     { font-size: 0.875rem; line-height: 1.6; }
  .body-sm     { font-size: 0.75rem; line-height: 1.5; }
  .label-lg    { font-size: 0.875rem; font-weight: 500; line-height: 1.4; }
  .label-md    { font-size: 0.75rem; font-weight: 500; line-height: 1.35; }
  .label-sm    { font-size: 0.6875rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.05em; line-height: 1.3; }

  .text-muted  { color: var(--on-surface-variant); }

  /* Cards: no borders, tonal layering */
  .card {
    background: var(--surface-container-lowest);
    border-radius: var(--radius-lg);
    padding: var(--sp-8);
  }
  .card-nested {
    background: var(--surface-container-low);
    border-radius: var(--radius-md);
    padding: var(--sp-6);
  }

  /* Section background */
  .section {
    background: var(--surface-container-low);
    border-radius: var(--radius-xl);
    padding: var(--sp-10);
  }

  /* Buttons */
  .btn-primary {
    background: linear-gradient(135deg, var(--primary), var(--primary-container));
    color: var(--on-primary);
    border: none;
    border-radius: var(--radius-md);
    padding: var(--sp-3) var(--sp-6);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
  }
  .btn-secondary {
    background: none;
    color: var(--primary);
    border: none;
    padding: var(--sp-3) var(--sp-6);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
  }
  .btn-tertiary {
    background: var(--surface-container-high);
    color: var(--on-surface);
    border: none;
    border-radius: var(--radius-md);
    padding: var(--sp-3) var(--sp-6);
    font-size: 0.875rem;
    font-weight: 500;
    cursor: pointer;
  }

  /* Tables: no-line rule — use spacing and striping */
  table { width: 100%; border-collapse: separate; border-spacing: 0 var(--sp-2); }
  th {
    text-align: left;
    font-size: 0.6875rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: var(--on-surface-variant);
    padding: var(--sp-3) var(--sp-4);
  }
  td {
    padding: var(--sp-3) var(--sp-4);
    font-size: 0.875rem;
  }
  tr:nth-child(even) td { background: var(--surface-container-low); }
  tr:nth-child(even) td:first-child { border-radius: var(--radius-md) 0 0 var(--radius-md); }
  tr:nth-child(even) td:last-child  { border-radius: 0 var(--radius-md) var(--radius-md) 0; }

  /* Grid helpers */
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--sp-6); }
  .grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: var(--sp-6); }
  .grid-4 { display: grid; grid-template-columns: 1fr 1fr 1fr 1fr; gap: var(--sp-6); }
  .flex-row { display: flex; gap: var(--sp-4); align-items: center; }
  .flex-col { display: flex; flex-direction: column; gap: var(--sp-4); }
  .gap-sm { gap: var(--sp-2); }
  .gap-md { gap: var(--sp-4); }
  .gap-lg { gap: var(--sp-8); }

  /* Metric pairing: display + label */
  .metric { display: flex; flex-direction: column; gap: var(--sp-1); }
  .metric .value { font-size: 2.75rem; font-weight: 700; letter-spacing: -0.02em; color: var(--on-surface); }
  .metric .label { font-size: 0.75rem; font-weight: 500; color: var(--on-surface-variant); }

  /* Status colors */
  .text-positive { color: #16a34a; }
  .text-negative { color: var(--tertiary); }
  .text-warning  { color: #d97706; }
  .text-primary  { color: var(--primary); }

  .bg-positive { background: #dcfce7; }
  .bg-negative { background: var(--tertiary-fixed); }
  .bg-warning  { background: #fef3c7; }
  .bg-primary  { background: var(--primary-fixed); }

  /* Ghost border fallback */
  .ghost-border { border: 1px solid rgba(195, 197, 217, 0.15); }

  /* Chart container */
  .chart-container { position: relative; width: 100%; }
  .chart-container canvas { width: 100% !important; }

  /* Glassmorphism for floating elements */
  .glass {
    background: rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
  }
`;

const RESIZE_BRIDGE_JS = `
<script>
  const ro = new ResizeObserver(entries => {
    for (const entry of entries) {
      const height = entry.target.scrollHeight;
      window.parent.postMessage({ type: 'widget-resize', height }, '*');
    }
  });
  ro.observe(document.body);
  // Initial report
  window.addEventListener('load', () => {
    window.parent.postMessage({ type: 'widget-resize', height: document.body.scrollHeight }, '*');
  });
</script>
`;

export function assembleDocument(htmlFragment: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4"></script>
  <style>${DESIGN_SYSTEM_CSS}</style>
</head>
<body>
${htmlFragment}
${RESIZE_BRIDGE_JS}
</body>
</html>`;
}
