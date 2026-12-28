export type ThemeId =
  | 'rose-butter' | 'lavender-mist' | 'sage-sand' | 'sky-peach' | 'coral-cream' | 'mint-lilac'
  | 'sand-cocoa' | 'navy-bone' | 'burgundy-rose' | 'graphite'
  | 'red-black' | 'black-gold' | 'midnight' | 'forest' | 'charcoal-orange' | 'pure-black';

export type Theme = {
  id: ThemeId;
  name: string;
  dark: boolean;
  bg: string;
  surface: string;
  line: string;
  ink: string;
  ink2: string;
  muted: string;
  accentSoft: string;
  accent: string;
  secondSoft: string;
  second: string;
  link: string;
  button: string;
  buttonInk: string;
};

const lightBase = {
  dark: false,
  bg: '#FFFFFF',
  surface: '#F0F0F2',
  line: '#ECECEE',
  ink: '#1C1C1E',
  ink2: '#8A8A8E',
  muted: '#C8C8CD',
  button: '#1C1C1E',
  buttonInk: '#FFFFFF',
} as const;

const light = (
  id: ThemeId, name: string, accentSoft: string, accent: string, secondSoft: string, second: string, link: string,
): Theme => ({ ...lightBase, id, name, accentSoft, accent, secondSoft, second, link });

const dark = (
  id: ThemeId, name: string, accentSoft: string, accent: string, secondSoft: string, second: string, link: string,
  bg: string, surface: string, line: string, buttonInk: string,
): Theme => ({
  id, name, dark: true, bg, surface, line, ink: '#F5F5F5', ink2: '#9A9AA0', muted: '#5A5A60',
  accentSoft, accent, secondSoft, second, link, button: accent, buttonInk,
});

export const THEMES: readonly Theme[] = [
  light('rose-butter', 'Rosa y mantequilla', '#FBE9EC', '#EBA9B7', '#FBF5DD', '#EBD58A', '#B5788A'),
  light('lavender-mist', 'Lavanda y niebla', '#EEEAF8', '#B9ACE0', '#E8EEF6', '#A9BEDD', '#7E6FB0'),
  light('sage-sand', 'Salvia y arena', '#E8EFE6', '#A9C2A3', '#F4EEE2', '#D9C39A', '#6F8A69'),
  light('sky-peach', 'Cielo y melocotón', '#E6F0F8', '#9CC0DE', '#FBEADF', '#EDB995', '#5F8DB3'),
  light('coral-cream', 'Coral y crema', '#FCE6E1', '#F0998A', '#FBF3E2', '#E8CF9A', '#C96A5A'),
  light('mint-lilac', 'Menta y lila', '#E2F3EE', '#8FCDB9', '#EEE8F7', '#BBA9E0', '#4E9C86'),
  light('sand-cocoa', 'Arena y cacao', '#F3EBDF', '#C9A77E', '#EFE6E1', '#B08D7A', '#8A6748'),
  light('navy-bone', 'Marino y hueso', '#E3E8F2', '#3B4F7A', '#F3EFE6', '#C9BFA6', '#2F426B'),
  light('burgundy-rose', 'Burdeos y rosa', '#F6E3E6', '#8C2F45', '#FBEFEF', '#E0A9B3', '#8C2F45'),
  light('graphite', 'Grafito', '#ECECEE', '#A8A8AE', '#F4F4F5', '#C9C9CE', '#6B6B70'),
  dark('red-black', 'Rojo y negro', '#3A1216', '#E5383B', '#2A2A2D', '#B0B0B5', '#FF5A5F', '#0E0E0F', '#1C1C1E', '#2A2A2D', '#FFFFFF'),
  dark('black-gold', 'Negro y oro', '#2E2710', '#D4AF37', '#242424', '#8A8A8A', '#E3C155', '#0C0C0C', '#1A1A1A', '#2A2A2A', '#111111'),
  dark('midnight', 'Medianoche', '#1B2A52', '#5B8DEF', '#1F2740', '#8FA3C8', '#7FA6F5', '#0D1320', '#18213A', '#222C48', '#FFFFFF'),
  dark('forest', 'Bosque', '#1E3A2C', '#4FAE7E', '#2A2A1F', '#C9B36A', '#6FC79A', '#0F1512', '#1A231E', '#24302A', '#0F1512'),
  dark('charcoal-orange', 'Carbón y naranja', '#3A2412', '#FF7A1A', '#262626', '#9A9A9A', '#FF9547', '#121212', '#1E1E1E', '#2A2A2A', '#111111'),
  dark('pure-black', 'Negro puro', '#2A2A2A', '#FFFFFF', '#1E1E1E', '#8E8E93', '#FFFFFF', '#000000', '#161616', '#262626', '#000000'),
];

export const DEFAULT_THEME_ID: ThemeId = 'graphite';

export function themeById(id: string | null | undefined): Theme {
  return THEMES.find((t) => t.id === id) ?? THEMES.find((t) => t.id === DEFAULT_THEME_ID)!;
}
