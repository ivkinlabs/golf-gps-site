import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FEATURES } from './features';
import { EXTRAS } from './extras';
import { HERO_STATS, HERO_VIDEO } from './hero';

const PUBLIC_DIR = join(import.meta.dirname, '../../public');
const SCREENSHOT_DIR = join(import.meta.dirname, '../assets/screenshots');
const APP_CAPTURES = ['rangefinder.png', 'round-summary.png', 'shot-tracker.png', 'stats.png'];

function siteText(): string[] {
  return [
    ...FEATURES.flatMap((feature) => [
      feature.title,
      feature.accent,
      feature.body,
      feature.screenshotAlt,
      ...feature.details.flatMap((detail) => [detail.label, detail.body, detail.readout.value, detail.readout.label]),
    ]),
    ...EXTRAS.flatMap((extra) => [extra.tag, extra.title, extra.body]),
    ...HERO_STATS.flatMap((stat) => [stat.value, stat.label]),
    HERO_VIDEO.label,
  ];
}

describe('app claims', () => {
  it('never claims a launch angle', () => {
    expect(siteText().filter((text) => /launch/i.test(text))).toEqual([]);
  });

  it('never claims a course count', () => {
    expect(siteText().filter((text) => /\d[\d,]*\+?\s+courses\s+(mapped|worldwide)/i.test(text))).toEqual([]);
  });
});

describe('app images', () => {
  it('ships only the app captures as screenshots', () => {
    expect(readdirSync(SCREENSHOT_DIR).sort()).toEqual([...APP_CAPTURES].sort());
  });

  it('serves the hero video from public', () => {
    expect(existsSync(join(PUBLIC_DIR, HERO_VIDEO.src))).toBe(true);
  });
});
