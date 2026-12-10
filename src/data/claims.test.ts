import { existsSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { FEATURES } from './features';
import { EXTRAS } from './extras';
import { HERO_STATS, HERO_VIDEO } from './hero';

const PUBLIC_DIR = join(import.meta.dirname, '../../public');
const SCREENSHOT_DIR = join(import.meta.dirname, '../assets/screenshots');

function screenshotFile(screenshot: unknown): string {
  const src = typeof screenshot === 'string' ? screenshot : (screenshot as { src: string }).src;
  return basename(src).split('?')[0];
}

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
  it('ships no screenshot the features do not show', () => {
    const shown = FEATURES.map((feature) => screenshotFile(feature.screenshot));
    expect(readdirSync(SCREENSHOT_DIR).sort()).toEqual([...shown].sort());
  });

  it('serves every hero video source from public', () => {
    const sources = HERO_VIDEO.sources.map((source) => source.src);
    expect(sources).toContain('/video/hero-flight.webm');
    expect(sources).toContain('/video/hero-flight.mp4');
    for (const src of sources) expect(existsSync(join(PUBLIC_DIR, src))).toBe(true);
  });
});
