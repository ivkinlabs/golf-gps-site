import type { Stat } from '../types/stat';
import type { HeroVideo } from '../types/heroVideo';
import heroPoster from '../assets/hero/flight-poster.png';

export const HERO_STATS: readonly Stat[] = [
  { value: '10', label: 'Courses offline', tone: 'volt' },
  { value: 'Live', label: 'Yardage to the green', tone: 'volt' },
  { value: 'Free', label: 'No ads · no sign-up', tone: 'gold' },
];

export const HERO_VIDEO: HeroVideo = {
  sources: [
    { src: '/video/hero-flight.webm', type: 'video/webm' },
    { src: '/video/hero-flight.mp4', type: 'video/mp4' },
  ],
  width: 720,
  height: 1268,
  poster: heroPoster,
  posterAlt: 'SundayStroke GPS & Scorecard on a Pebble Beach par 3: a dotted trail from the tee to where the ball landed, 53 yards out and 53 yards from the pin',
  label: 'SundayStroke GPS & Scorecard tracing shots at Pebble Beach: the ball flies off the par 3 tee with a dotted trail behind it and the yardage counts up, then the map moves to the next hole for the drive and approach',
};
