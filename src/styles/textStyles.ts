import { StyleSheet } from 'react-native';
import { COLORS } from './colors';

export const FONT_RANGE = [
  2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30,
] as const;

type FontSize = (typeof FONT_RANGE)[number];
type ColorKey = keyof typeof COLORS;

export type TextKey = `font${FontSize}_${ColorKey}`;

export const text = {} as Record<
  TextKey,
  {
    fontSize: number;
    color: string;
  }
>;

FONT_RANGE.forEach(size => {
  (Object.keys(COLORS) as ColorKey[]).forEach(color => {
    const key = `font${size}_${color}` as TextKey;

    text[key] = {
      fontSize: size,
      color: COLORS[color],
    };
  });
});

export const textStyle = StyleSheet.create(text);
