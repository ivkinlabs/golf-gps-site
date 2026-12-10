import type { ImageMetadata } from 'astro';

export interface HeroVideoSource {
  src: string;
  type: 'video/webm' | 'video/mp4';
}

export interface HeroVideo {
  sources: readonly HeroVideoSource[];
  width: number;
  height: number;
  poster: ImageMetadata;
  label: string;
  posterAlt: string;
}
