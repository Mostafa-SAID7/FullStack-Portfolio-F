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
import velocity,      { features as f21, changelog as cl21, updates as u21, wireframe as w21 } from './projects/21-velocity';
import vingoRoll,     { features as f22, changelog as cl22, updates as u22, wireframe as w22 } from './projects/22-vingo-roll';
import communityCar,  { features as f23, changelog as cl23, updates as u23, wireframe as w23 } from './projects/23-community-car';
import naseemSchoolHub, { features as f24, changelog as cl24, updates as u24, wireframe as w24 } from './projects/24-naseem-school-hub';
import fernDashboardHub, { features as f25, changelog as cl25, updates as u25, wireframe as w25 } from './projects/25-fern-dashboard-hub';
import pharmacaConnect, { features as f27, changelog as cl27, updates as u27, wireframe as w27 } from './projects/27-pharmaca-connect';
import erpCompany, { features as f28, changelog as cl28, updates as u28, wireframe as w28 } from './projects/28-erp-company';
import voxtics, { features as f29, changelog as cl29, updates as u29, wireframe as w29 } from './projects/29-voxtics';
import bunzo, { features as f30, changelog as cl30, updates as u30, wireframe as w30 } from './projects/30-bunzo';
import tuximo, { features as f31, changelog as cl31, updates as u31, wireframe as w31 } from './projects/31-tuximo';
import finovia, { features as f32, changelog as cl32, updates as u32, wireframe as w32 } from './projects/32-finovia';
import naarNoor, { features as f33, changelog as cl33, updates as u33, wireframe as w33 } from './projects/33-naar-noor';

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
  velocity,
  vingoRoll,
  communityCar,
  naseemSchoolHub,
  fernDashboardHub,
  pharmacaConnect,
  erpCompany,
  voxtics,
  bunzo,
  tuximo,
  finovia,
  naarNoor,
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
  'velocity':      f21,
  'vingo-roll':    f22,
  'community-car': f23,
  'naseem-school-hub': f24,
  'fern-dashboard-hub': f25,
  'pharmaca-connect': f27,
  'erp-company': f28,
  'voxtics': f29,
  'bunzo': f30,
  'tuximo': f31,
  'finovia': f32,
  'naar-noor': f33,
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
  'velocity':      cl21,
  'vingo-roll':    cl22,
  'community-car': cl23,
  'naseem-school-hub': cl24,
  'fern-dashboard-hub': cl25,
  'pharmaca-connect': cl27,
  'erp-company': cl28,
  'voxtics': cl29,
  'bunzo': cl30,
  'tuximo': cl31,
  'finovia': cl32,
  'naar-noor': cl33,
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
  'velocity':      u21,
  'vingo-roll':    u22,
  'community-car': u23,
  'naseem-school-hub': u24,
  'fern-dashboard-hub': u25,
  'pharmaca-connect': u27,
  'erp-company': u28,
  'voxtics': u29,
  'bunzo': u30,
  'tuximo': u31,
  'finovia': u32,
  'naar-noor': u33,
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
  'velocity':      w21,
  'vingo-roll':    w22,
  'community-car': w23,
  'naseem-school-hub': w24,
  'fern-dashboard-hub': w25,
  'pharmaca-connect': w27,
  'erp-company': w28,
  'voxtics': w29,
  'bunzo': w30,
  'tuximo': w31,
  'finovia': w32,
  'naar-noor': w33,
};

// ─── Lookup helper ────────────────────────────────────────────────────────────
export function getOverviewData(slug: string) {
  const features  = KEY_FEATURES[slug]  ?? [{ en: 'Modern responsive UI', ar: 'واجهة مستخدم حديثة ومتجاوبة' }];
  const changelog = CHANGELOG[slug]     ?? [{ version: 'v1.0.0', date: 'Jan 2025', changes: [{ en: 'Initial release', ar: 'الإصدار الأولي' }] }];
  const updates   = UPDATES[slug]       ?? [{ date: 'Jan 2025', title: { en: 'Project update', ar: 'تحديث المشروع' }, body: { en: 'Development progressing well.', ar: 'التطوير يسير بشكل جيد.' } }];
  return { features, changelog, updates };
}
