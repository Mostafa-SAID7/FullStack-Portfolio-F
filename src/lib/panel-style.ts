import type { CSSProperties } from 'react';

/**
 * Shared dot-pattern panel background style used across cards/sections.
 */
export function getPanelStyle(isDark: boolean): CSSProperties {
  return {
    backgroundColor: isDark ? 'hsl(0 0% 6%)' : 'hsl(0 0% 96%)',
    backgroundImage: `radial-gradient(circle, ${isDark ? 'hsl(0 84% 47% / 0.45)' : 'hsl(0 84% 47% / 0.30)'} 1.5px, transparent 1.5px)`,
    backgroundSize: '16px 16px',
  };
}
