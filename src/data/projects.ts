// ─── Project data aggregator ──────────────────────────────────────────────────
// Each project lives in its own file under src/data/projects/{id}-{slug}.ts
// Add new projects there and import them here.

import eInventory,    { features as f14, changelog as cl14, updates as u14, wireframe as w14 } from './projects/14-e-inventory';
import clothingShop,  { features as f13, changelog as cl13, updates as u13, wireframe as w13 } from './projects/13-clothing-shop';
import bella,         { features as f15, changelog as cl15, updates as u15, wireframe as w15 } from './projects/15-bella';
import underArmour,   { features as f16, changelog as cl16, updates as u16, wireframe as w16 } from './projects/16-under-armour';
import shofTv,        { features as f17, changelog as cl17, updates as u17, wireframe as w17 } from './projects/17-shof-tv';
import drMedicare,    { features as f18, changelog as cl18, updates as u18, wireframe as w18 } from './projects/18-dr-medicare';
import littleBoys,    { features as f19, changelog as cl19, updates as u19, wireframe as w19 } from './projects/19-little-boys';
import wayfera,       { features as f20, changelog as cl20, updates as u20, wireframe as w20 } from './projects/20-wayfera';

// ─── Shared types ─────────────────────────────────────────────────────────────
export type LocalizedString = { en: string; ar: string };

// ─── Aggregated arrays / maps ─────────────────────────────────────────────────
export const PROJECTS = [
  eInventory,
  clothingShop,
  bella,
  underArmour,
  shofTv,
  drMedicare,
  littleBoys,
  wayfera,
];

export const ALL_TECH_TAGS = Array.from(
  new Set(PROJECTS.flatMap(p => [...p.techStack.frontend, ...p.techStack.backend, ...p.techStack.devops]))
).sort();

// ─── Per-project detail data ──────────────────────────────────────────────────
export const KEY_FEATURES: Record<string, LocalizedString[]> = {
  'e-inventory':   f14,
  'clothing-shop': f13,
  'bella':         f15,
  'under-armour':  f16,
  'shof-tv':       f17,
  'dr-medicare':   f18,
  'little-boys':   f19,
  'wayfera':       f20,
};

export const CHANGELOG: Record<string, { version: string; date: string; changes: LocalizedString[] }[]> = {
  'e-inventory':   cl14,
  'clothing-shop': cl13,
  'bella':         cl15,
  'under-armour':  cl16,
  'shof-tv':       cl17,
  'dr-medicare':   cl18,
  'little-boys':   cl19,
  'wayfera':       cl20,
};

export const UPDATES: Record<string, { date: string; title: LocalizedString; body: LocalizedString }[]> = {
  'e-inventory':   u14,
  'clothing-shop': u13,
  'bella':         u15,
  'under-armour':  u16,
  'shof-tv':       u17,
  'dr-medicare':   u18,
  'little-boys':   u19,
  'wayfera':       u20,
};

export const WIREFRAME_DATA: Record<string, { tools: string[]; pages: string[] }> = {
  'e-inventory':   w14,
  'clothing-shop': w13,
  'bella':         w15,
  'under-armour':  w16,
  'shof-tv':       w17,
  'dr-medicare':   w18,
  'little-boys':   w19,
  'wayfera':       w20,
};

// ─── Lookup helper ────────────────────────────────────────────────────────────
export function getOverviewData(slug: string) {
  const features  = KEY_FEATURES[slug]  ?? [{ en: 'Modern responsive UI', ar: 'واجهة مستخدم حديثة ومتجاوبة' }];
  const changelog = CHANGELOG[slug]     ?? [{ version: 'v1.0.0', date: 'Jan 2025', changes: [{ en: 'Initial release', ar: 'الإصدار الأولي' }] }];
  const updates   = UPDATES[slug]       ?? [{ date: 'Jan 2025', title: { en: 'Project update', ar: 'تحديث المشروع' }, body: { en: 'Development progressing well.', ar: 'التطوير يسير بشكل جيد.' } }];
  return { features, changelog, updates };
}
