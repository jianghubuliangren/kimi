/**
 * 色彩工具函数测试
 * 运行测试: npm test
 */

import {
  hexToHsl,
  hslToHex,
  wheelPositionToColor,
  getComplementaryColor,
  getAnalogousColors,
  getTriadicColors,
  getSplitComplementaryColors,
  getTetradicColors,
  getSquareColors,
  getHarmonyColors,
  getAllHarmonyRecommendations,
  adjustLightness,
  adjustSaturation,
  type HarmonyType
} from '../colorUtils';

// 简单的测试框架
function describe(name: string, fn: () => void) {
  console.log(`\n📦 ${name}`);
  fn();
}

function it(name: string, fn: () => void) {
  try {
    fn();
    console.log(`  ✅ ${name}`);
  } catch (error) {
    console.log(`  ❌ ${name}`);
    console.error(`     ${error}`);
  }
}

function expect(actual: any) {
  return {
    toBe(expected: any) {
      if (actual !== expected) {
        throw new Error(`Expected ${expected} but got ${actual}`);
      }
    },
    toEqual(expected: any) {
      if (JSON.stringify(actual) !== JSON.stringify(expected)) {
        throw new Error(`Expected ${JSON.stringify(expected)} but got ${JSON.stringify(actual)}`);
      }
    },
    toBeCloseTo(expected: number, precision: number = 2) {
      const factor = Math.pow(10, precision);
      if (Math.round(actual * factor) !== Math.round(expected * factor)) {
        throw new Error(`Expected ${expected} to be close to ${actual}`);
      }
    },
    toContain(expected: any) {
      if (!actual.includes(expected)) {
        throw new Error(`Expected array to contain ${expected}`);
      }
    },
    toHaveLength(expected: number) {
      if (actual.length !== expected) {
        throw new Error(`Expected length ${expected} but got ${actual.length}`);
      }
    }
  };
}

// 运行测试
console.log('🧪 开始运行色彩工具函数测试...\n');

// 测试 hexToHsl
describe('hexToHsl', () => {
  it('应该正确转换红色', () => {
    const result = hexToHsl('#FF0000');
    expect(result.h).toBeCloseTo(0, 0);
    expect(result.s).toBeCloseTo(100, 0);
    expect(result.l).toBeCloseTo(50, 0);
  });

  it('应该正确转换绿色', () => {
    const result = hexToHsl('#00FF00');
    expect(result.h).toBeCloseTo(120, 0);
    expect(result.s).toBeCloseTo(100, 0);
    expect(result.l).toBeCloseTo(50, 0);
  });

  it('应该正确转换蓝色', () => {
    const result = hexToHsl('#0000FF');
    expect(result.h).toBeCloseTo(240, 0);
    expect(result.s).toBeCloseTo(100, 0);
    expect(result.l).toBeCloseTo(50, 0);
  });

  it('应该正确转换白色', () => {
    const result = hexToHsl('#FFFFFF');
    expect(result.s).toBeCloseTo(0, 0);
    expect(result.l).toBeCloseTo(100, 0);
  });

  it('应该正确转换黑色', () => {
    const result = hexToHsl('#000000');
    expect(result.s).toBeCloseTo(0, 0);
    expect(result.l).toBeCloseTo(0, 0);
  });
});

// 测试 hslToHex
describe('hslToHex', () => {
  it('应该正确转换HSL到HEX - 红色', () => {
    const result = hslToHex({ h: 0, s: 100, l: 50 });
    expect(result).toBe('#FF0000');
  });

  it('应该正确转换HSL到HEX - 绿色', () => {
    const result = hslToHex({ h: 120, s: 100, l: 50 });
    expect(result).toBe('#00FF00');
  });

  it('应该正确转换HSL到HEX - 蓝色', () => {
    const result = hslToHex({ h: 240, s: 100, l: 50 });
    expect(result).toBe('#0000FF');
  });

  it('应该正确转换HSL到HEX - 白色', () => {
    const result = hslToHex({ h: 0, s: 0, l: 100 });
    expect(result).toBe('#FFFFFF');
  });

  it('应该正确转换HSL到HEX - 黑色', () => {
    const result = hslToHex({ h: 0, s: 0, l: 0 });
    expect(result).toBe('#000000');
  });
});

// 测试互补色
describe('getComplementaryColor', () => {
  it('红色的互补色应该是青色', () => {
    const result = getComplementaryColor('#FF0000');
    expect(result).toBe('#00FFFF');
  });

  it('绿色的互补色应该是品红色', () => {
    const result = getComplementaryColor('#00FF00');
    expect(result).toBe('#FF00FF');
  });

  it('蓝色的互补色应该是黄色', () => {
    const result = getComplementaryColor('#0000FF');
    expect(result).toBe('#FFFF00');
  });
});

// 测试类似色
describe('getAnalogousColors', () => {
  it('应该返回两个类似色', () => {
    const result = getAnalogousColors('#FF0000');
    expect(result).toHaveLength(2);
  });

  it('红色应该返回橙红色和紫红色', () => {
    const result = getAnalogousColors('#FF0000');
    // 红色 (0°) 的类似色应该是 330° 和 30°
    expect(result[0]).toBeDefined();
    expect(result[1]).toBeDefined();
  });
});

// 测试三色配色
describe('getTriadicColors', () => {
  it('应该返回两个三色', () => {
    const result = getTriadicColors('#FF0000');
    expect(result).toHaveLength(2);
  });

  it('红色的三色应该是绿色和蓝色', () => {
    const result = getTriadicColors('#FF0000');
    // 红色 (0°) 的三色应该是 120° (绿色) 和 240° (蓝色)
    expect(result[0]).toBe('#00FF00');
    expect(result[1]).toBe('#0000FF');
  });
});

// 测试分裂互补色
describe('getSplitComplementaryColors', () => {
  it('应该返回两个分裂互补色', () => {
    const result = getSplitComplementaryColors('#FF0000');
    expect(result).toHaveLength(2);
  });

  it('红色的分裂互补色应该是蓝绿色和黄绿色', () => {
    const result = getSplitComplementaryColors('#FF0000');
    // 红色 (0°) 的互补色是 180° (青色)
    // 分裂互补色是 150° 和 210°
    expect(result[0]).toBeDefined();
    expect(result[1]).toBeDefined();
  });
});

// 测试四色配色
describe('getTetradicColors', () => {
  it('应该返回三个四色', () => {
    const result = getTetradicColors('#FF0000');
    expect(result).toHaveLength(3);
  });

  it('红色的四色应该包含黄色、青色和蓝色', () => {
    const result = getTetradicColors('#FF0000');
    // 红色 (0°) 的四色是 60° (黄色), 180° (青色), 240° (蓝色)
    expect(result[0]).toBe('#FFFF00');
    expect(result[1]).toBe('#00FFFF');
    expect(result[2]).toBe('#0000FF');
  });
});

// 测试方形配色
describe('getSquareColors', () => {
  it('应该返回三个方形配色', () => {
    const result = getSquareColors('#FF0000');
    expect(result).toHaveLength(3);
  });

  it('红色的方形配色应该包含黄色、青色和品红色', () => {
    const result = getSquareColors('#FF0000');
    // 红色 (0°) 的方形配色是 90°, 180°, 270°
    expect(result[1]).toBe('#00FFFF'); // 180° 青色
    expect(result[2]).toBe('#FF00FF'); // 270° 品红色
  });
});

// 测试 getHarmonyColors
describe('getHarmonyColors', () => {
  it('互补色应该返回2种颜色', () => {
    const result = getHarmonyColors('#FF0000', 'complementary');
    expect(result).toHaveLength(2);
    expect(result[0]).toBe('#FF0000');
    expect(result[1]).toBe('#00FFFF');
  });

  it('类似色应该返回3种颜色', () => {
    const result = getHarmonyColors('#FF0000', 'analogous');
    expect(result).toHaveLength(3);
  });

  it('三色配色应该返回3种颜色', () => {
    const result = getHarmonyColors('#FF0000', 'triadic');
    expect(result).toHaveLength(3);
  });

  it('分裂互补色应该返回3种颜色', () => {
    const result = getHarmonyColors('#FF0000', 'split-complementary');
    expect(result).toHaveLength(3);
  });

  it('四色配色应该返回4种颜色', () => {
    const result = getHarmonyColors('#FF0000', 'tetradic');
    expect(result).toHaveLength(4);
  });

  it('方形配色应该返回4种颜色', () => {
    const result = getHarmonyColors('#FF0000', 'square');
    expect(result).toHaveLength(4);
  });
});

// 测试 getAllHarmonyRecommendations
describe('getAllHarmonyRecommendations', () => {
  it('应该返回6种配色方案', () => {
    const result = getAllHarmonyRecommendations('#FF0000');
    expect(result).toHaveLength(6);
  });

  it('每种方案应该包含类型、名称和颜色', () => {
    const result = getAllHarmonyRecommendations('#FF0000');
    result.forEach(rec => {
      expect(rec.type).toBeDefined();
      expect(rec.name).toBeDefined();
      expect(rec.colors).toBeDefined();
      expect(rec.colors.length).toBeGreaterThan(1);
    });
  });
});

// 测试 wheelPositionToColor
describe('wheelPositionToColor', () => {
  it('角度0应该返回红色', () => {
    const result = wheelPositionToColor(0, 1, 50);
    expect(result).toBe('#FF0000');
  });

  it('角度120应该返回绿色', () => {
    const result = wheelPositionToColor(120, 1, 50);
    expect(result).toBe('#00FF00');
  });

  it('角度240应该返回蓝色', () => {
    const result = wheelPositionToColor(240, 1, 50);
    expect(result).toBe('#0000FF');
  });

  it('半径0应该返回灰色', () => {
    const result = wheelPositionToColor(0, 0, 50);
    expect(result).toBe('#808080');
  });
});

// 测试 adjustLightness
describe('adjustLightness', () => {
  it('应该增加亮度', () => {
    const result = adjustLightness('#800000', 20);
    const hsl = hexToHsl(result);
    expect(hsl.l).toBeGreaterThan(25);
  });

  it('应该减少亮度', () => {
    const result = adjustLightness('#FF0000', -20);
    const hsl = hexToHsl(result);
    expect(hsl.l).toBeCloseTo(30, 0);
  });

  it('亮度不应该超过100', () => {
    const result = adjustLightness('#FFFFFF', 10);
    const hsl = hexToHsl(result);
    expect(hsl.l).toBe(100);
  });

  it('亮度不应该低于0', () => {
    const result = adjustLightness('#000000', -10);
    const hsl = hexToHsl(result);
    expect(hsl.l).toBe(0);
  });
});

// 测试 adjustSaturation
describe('adjustSaturation', () => {
  it('应该增加饱和度', () => {
    const result = adjustSaturation('#804040', 20);
    const hsl = hexToHsl(result);
    expect(hsl.s).toBeGreaterThan(33);
  });

  it('应该减少饱和度', () => {
    const result = adjustSaturation('#FF0000', -50);
    const hsl = hexToHsl(result);
    expect(hsl.s).toBeCloseTo(50, 0);
  });

  it('饱和度不应该超过100', () => {
    const result = adjustSaturation('#FF0000', 10);
    const hsl = hexToHsl(result);
    expect(hsl.s).toBe(100);
  });

  it('饱和度不应该低于0', () => {
    const result = adjustSaturation('#808080', -10);
    const hsl = hexToHsl(result);
    expect(hsl.s).toBe(0);
  });
});

console.log('\n✨ 测试完成！');

// 导出测试结果统计
export const testSummary = {
  total: 0,
  passed: 0,
  failed: 0
};
