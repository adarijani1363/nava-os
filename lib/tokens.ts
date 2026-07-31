export const colors = {
  black: "#050505",
  white: "#fafafa",
  cyan: "#00e5ff",
  blue: "#4f7cff",
  glass: "rgba(255, 255, 255, 0.03)",
  glassBorder: "rgba(255, 255, 255, 0.08)",
  foregroundMuted: "rgba(250, 250, 250, 0.4)",
  foregroundSubtle: "rgba(250, 250, 250, 0.2)",
} as const;

export const typography = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
  "6xl": "3.75rem",
  hero: "clamp(4rem, 12vw, 9rem)",
} as const;

export const spacing = {
  0: "0",
  1: "0.25rem",
  2: "0.5rem",
  3: "0.75rem",
  4: "1rem",
  5: "1.25rem",
  6: "1.5rem",
  8: "2rem",
  10: "2.5rem",
  12: "3rem",
  16: "4rem",
  20: "5rem",
  24: "6rem",
  32: "8rem",
} as const;

export const radius = {
  sm: "0.375rem",
  md: "0.5rem",
  lg: "0.75rem",
  xl: "1rem",
  "2xl": "1.25rem",
  full: "9999px",
} as const;

export const shadows = {
  sm: "0 1px 2px rgba(0, 0, 0, 0.4)",
  md: "0 4px 12px rgba(0, 0, 0, 0.5)",
  lg: "0 8px 24px rgba(0, 0, 0, 0.6)",
  glowCyan: "0 0 40px rgba(0, 229, 255, 0.15), 0 0 80px rgba(0, 229, 255, 0.05)",
  glowBlue: "0 0 40px rgba(79, 124, 255, 0.15), 0 0 80px rgba(79, 124, 255, 0.05)",
  glowCyanStrong: "0 0 30px rgba(0, 229, 255, 0.25)",
} as const;

export const transitions = {
  fast: "150ms ease-out",
  base: "300ms ease-out",
  slow: "500ms ease-out",
} as const;

export const zIndex = {
  base: 0,
  dropdown: 10,
  sticky: 20,
  overlay: 30,
  modal: 40,
  toast: 50,
} as const;
