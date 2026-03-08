/**
 * 色彩工具函数 - 基于HSL色彩空间和色轮配色理论
 */

export interface HSLColor {
  h: number; // 色相: 0-360
  s: number; // 饱和度: 0-100
  l: number; // 亮度: 0-100
}

export interface ColorPair {
  primary: string;
  secondary: string;
}

export type HarmonyType = 'complementary' | 'analogous' | 'triadic' | 'split-complementary' | 'tetradic' | 'square';

/**
 * 将十六进制颜色转换为HSL
 */
export function hexToHsl(hex: string): HSLColor {
  let r = parseInt(hex.slice(1, 3), 16) / 255;
  let g = parseInt(hex.slice(3, 5), 16) / 255;
  let b = parseInt(hex.slice(5, 7), 16) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * 将HSL转换为十六进制颜色
 */
export function hslToHex(hsl: HSLColor): string {
  const h = hsl.h / 360;
  const s = hsl.s / 100;
  const l = hsl.l / 100;

  let r: number, g: number, b: number;

  if (s === 0) {
    r = g = b = l;
  } else {
    const hue2rgb = (p: number, q: number, t: number) => {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1/6) return p + (q - p) * 6 * t;
      if (t < 1/2) return q;
      if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
      return p;
    };

    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  const toHex = (c: number) => {
    const hex = Math.round(c * 255).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * 从色轮坐标计算颜色
 * @param angle 角度 (0-360)
 * @param radius 半径比例 (0-1)
 * @param lightness 亮度 (0-100)
 */
export function wheelPositionToColor(angle: number, radius: number, lightness: number = 50): string {
  const hue = angle;
  const saturation = Math.min(100, radius * 100);
  return hslToHex({ h: hue, s: saturation, l: lightness });
}

/**
 * 计算互补色 (色轮上相对的颜色，相差180°)
 */
export function getComplementaryColor(hex: string): string {
  const hsl = hexToHsl(hex);
  return hslToHex({
    h: (hsl.h + 180) % 360,
    s: hsl.s,
    l: hsl.l
  });
}

/**
 * 计算类似色 (色轮上相邻的颜色，相差30°)
 */
export function getAnalogousColors(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslToHex({ h: (hsl.h - 30 + 360) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (hsl.h + 30) % 360, s: hsl.s, l: hsl.l })
  ];
}

/**
 * 计算三色配色 (色轮上等距的三种颜色，相差120°)
 */
export function getTriadicColors(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslToHex({ h: (hsl.h + 120) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (hsl.h + 240) % 360, s: hsl.s, l: hsl.l })
  ];
}

/**
 * 计算分裂互补色 (基色 + 互补色两侧的颜色)
 */
export function getSplitComplementaryColors(hex: string): string[] {
  const hsl = hexToHsl(hex);
  const complementary = (hsl.h + 180) % 360;
  return [
    hslToHex({ h: (complementary - 30 + 360) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (complementary + 30) % 360, s: hsl.s, l: hsl.l })
  ];
}

/**
 * 计算四色配色 (两组互补色，相差60°)
 */
export function getTetradicColors(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslToHex({ h: (hsl.h + 60) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (hsl.h + 180) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (hsl.h + 240) % 360, s: hsl.s, l: hsl.l })
  ];
}

/**
 * 计算方形配色 (色轮上等距的四种颜色，相差90°)
 */
export function getSquareColors(hex: string): string[] {
  const hsl = hexToHsl(hex);
  return [
    hslToHex({ h: (hsl.h + 90) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (hsl.h + 180) % 360, s: hsl.s, l: hsl.l }),
    hslToHex({ h: (hsl.h + 270) % 360, s: hsl.s, l: hsl.l })
  ];
}

/**
 * 根据配色类型获取推荐的颜色组合
 */
export function getHarmonyColors(hex: string, type: HarmonyType): string[] {
  switch (type) {
    case 'complementary':
      return [hex, getComplementaryColor(hex)];
    case 'analogous':
      const analogous = getAnalogousColors(hex);
      return [analogous[0], hex, analogous[1]];
    case 'triadic':
      const triadic = getTriadicColors(hex);
      return [hex, triadic[0], triadic[1]];
    case 'split-complementary':
      const split = getSplitComplementaryColors(hex);
      return [hex, split[0], split[1]];
    case 'tetradic':
      const tetradic = getTetradicColors(hex);
      return [hex, tetradic[0], tetradic[1], tetradic[2]];
    case 'square':
      const square = getSquareColors(hex);
      return [hex, square[0], square[1], square[2]];
    default:
      return [hex, getComplementaryColor(hex)];
  }
}

/**
 * 获取所有配色方案的推荐
 */
export function getAllHarmonyRecommendations(hex: string): { type: HarmonyType; name: string; colors: string[] }[] {
  const harmonyTypes: { type: HarmonyType; name: string }[] = [
    { type: 'complementary', name: '互补色' },
    { type: 'analogous', name: '类似色' },
    { type: 'triadic', name: '三色配色' },
    { type: 'split-complementary', name: '分裂互补色' },
    { type: 'tetradic', name: '四色配色' },
    { type: 'square', name: '方形配色' }
  ];

  return harmonyTypes.map(({ type, name }) => ({
    type,
    name,
    colors: getHarmonyColors(hex, type)
  }));
}

/**
 * 生成色轮的渐变背景CSS
 */
export function generateWheelGradient(): string {
  const segments = 360;
  const gradientStops: string[] = [];
  
  for (let i = 0; i <= segments; i += 10) {
    const hue = i;
    const color = hslToHex({ h: hue, s: 100, l: 50 });
    gradientStops.push(`${color} ${i}deg`);
  }
  
  return `conic-gradient(${gradientStops.join(', ')})`;
}

/**
 * 调整颜色亮度
 */
export function adjustLightness(hex: string, delta: number): string {
  const hsl = hexToHsl(hex);
  return hslToHex({
    h: hsl.h,
    s: hsl.s,
    l: Math.max(0, Math.min(100, hsl.l + delta))
  });
}

/**
 * 调整颜色饱和度
 */
export function adjustSaturation(hex: string, delta: number): string {
  const hsl = hexToHsl(hex);
  return hslToHex({
    h: hsl.h,
    s: Math.max(0, Math.min(100, hsl.s + delta)),
    l: hsl.l
  });
}
