/**
 * HEX (#rrggbb) を {r,g,b} に変換
 */
export function hexToRgb(hex: string) {
  const normalized = hex.replace("#", "");

  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

/**
 * {r,g,b} を HEX (#rrggbb) に変換
 */
export function rgbToHex(r: number, g: number, b: number) {
  const toHex = (value: number) =>
    value.toString(16).padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * 0–100 の値で HEX を線形補間する
 */
export function interpolateHex(
  minHex: string,
  maxHex: string,
  value: number // 0–100
) {
  const clamped = Math.max(0, Math.min(100, value));

  const min = hexToRgb(minHex);
  const max = hexToRgb(maxHex);

  const r = Math.round(min.r + ((max.r - min.r) * clamped) / 100);
  const g = Math.round(min.g + ((max.g - min.g) * clamped) / 100);
  const b = Math.round(min.b + ((max.b - min.b) * clamped) / 100);

  return rgbToHex(r, g, b);
}
