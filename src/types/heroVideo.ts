import type { ImageMetadata } from 'astro';

export interface HeroVideo {
  src: string;
  type: 'video/mp4';
  width: number;
  height: number;
  poster: ImageMetadata;
  label: string;
  posterAlt: string;
}
