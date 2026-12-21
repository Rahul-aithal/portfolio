import { existsSync } from 'node:fs';
import { join } from 'node:path';
import captions from './captions.json';

export const projectSlug = (name: string) =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** One step of a recording: shown under the video from `at` seconds on. */
export interface Caption {
  at: number;
  title: string;
  detail: string;
}

export interface Demo {
  src: string;
  poster?: string;
  /** CSS aspect-ratio, so the card doesn't jump when the poster loads. */
  aspect: string;
  captions: Caption[];
}

const aspect = '16 / 9';

/**
 * A project has a demo when public/demos/<slug>.mp4 exists. Resolved at
 * build time, so projects without a recording render without a player.
 */
export function demoFor(name: string): Demo | undefined {
  const slug = projectSlug(name);
  const dir = join(process.cwd(), 'public', 'demos');
  if (!existsSync(join(dir, `${slug}.mp4`))) return undefined;
  return {
    src: `/demos/${slug}.mp4`,
    aspect,
    captions: (captions as Record<string, Caption[]>)[slug] ?? [],
    poster: existsSync(join(dir, `${slug}.jpg`)) ? `/demos/${slug}.jpg` : undefined,
  };
}
