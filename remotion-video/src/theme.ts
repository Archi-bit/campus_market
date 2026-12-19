import '@fontsource/unbounded/500.css';
import '@fontsource/unbounded/700.css';
import '@fontsource/unbounded/800.css';
import '@fontsource/onest/400.css';
import '@fontsource/onest/500.css';
import '@fontsource/onest/600.css';
import '@fontsource/onest/700.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '@fontsource/ibm-plex-mono/600.css';

export const COLORS = {
  // Surfaces & Paper (Campus Ink & Signal v3)
  bgPaper: '#FAF9F6',
  bgSurface: '#FDFDFB',
  bgWell: '#F2F2EE',
  ink: '#111312',
  ink2: '#2C302E',
  inkMuted: '#575D59',
  inkOnDark: '#FAF9F6',
  inkOnDarkMuted: '#C7CEC9',
  inkOnDarkSoft: '#E5EAE6',
  rule: '#E2E4DF',
  ruleStrong: '#C5C9C2',
  ruleOnDark: 'rgba(250, 249, 246, 0.16)',
  ruleSubtle: 'rgba(17, 19, 18, 0.10)',

  // Semantic Signals
  emerald: '#0A6B4E',
  emeraldText: '#085B42',
  emeraldSoft: '#E3F4EC',
  emeraldBright: '#5EE0B1',
  goldBright: '#F2C464',
  amberSoft: '#FDF0D5',
  amberInk: '#6E4206',
  skySoft: '#E6F1FA',
  skyInk: '#16466E',
  telegram: '#156FA3',

  // Category tints
  catTextbooks: '#EAF4EE',
  catDorm: '#FBF1DF',
  catElectronics: '#EBF2F8',
  catClothing: '#F3EEF6',
} as const;

export const FONTS = {
  display: '"Unbounded", "Onest", system-ui, sans-serif',
  body: '"Onest", system-ui, -apple-system, sans-serif',
  mono: '"IBM Plex Mono", ui-monospace, monospace',
} as const;

export const SPRING_SNAPPY = {
  damping: 18,
  stiffness: 190,
  mass: 0.72,
};

export const SPRING_SMOOTH = {
  damping: 26,
  stiffness: 115,
  mass: 0.95,
};

export const SPRING_EPIC = {
  damping: 22,
  stiffness: 95,
  mass: 1.05,
};

export const SPRING_BOUNCY = {
  damping: 13,
  stiffness: 210,
  mass: 0.65,
};

export const SCENE_DURATIONS = {
  opener: 132,
  network: 142,
  showcase: 162,
  outro: 140,
  transition: 22,
} as const;

// 132 + 142 + 162 + 140 - 3 * 22 = 510 frames (17.0s @ 30fps)
export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.opener +
  SCENE_DURATIONS.network +
  SCENE_DURATIONS.showcase +
  SCENE_DURATIONS.outro -
  SCENE_DURATIONS.transition * 3;

/**
 * Damped micro-recoil for tactile cinematic impact without harsh jitter.
 */
export const impactRecoil = (
  frame: number,
  hitFrame: number,
  amplitude = 4
): { x: number; y: number } => {
  const dt = frame - hitFrame;
  if (dt < 0 || dt > 12) return { x: 0, y: 0 };
  const decay = Math.exp(-dt * 0.45);
  return {
    x: Math.sin(dt * 2.6) * amplitude * 0.55 * decay,
    y: Math.cos(dt * 3.1) * amplitude * decay,
  };
};
