'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { 
  hexToHsl, 
  hslToHex, 
  getAllHarmonyRecommendations, 
  HarmonyType,
  wheelPositionToColor,
  getComplementaryColor,
  getAnalogousColors,
  getTriadicColors
} from '@/lib/colorUtils';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Palette, Sparkles, MousePointer2, Wand2 } from 'lucide-react';

type SelectionMode = 'free' | 'recommend';
type HarmonyRecommendation = {
  type: HarmonyType;
  name: string;
  colors: string[];
};

interface ColorWheelProps {
  colors: string[];
  onColorsChange: (colors: string[]) => void;
}

export function ColorWheel({ colors, onColorsChange }: ColorWheelProps) {
  const [mode, setMode] = useState<SelectionMode>('free');
  const [selectedColor, setSelectedColor] = useState<string>(colors[0] || '#5135FF');
  const [lightness, setLightness] = useState<number>(50);
  const [recommendations, setRecommendations] = useState<HarmonyRecommendation[]>([]);
  const [selectedHarmony, setSelectedHarmony] = useState<HarmonyType | null>(null);
  const wheelRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [primaryPosition, setPrimaryPosition] = useState<{ angle: number; radius: number } | null>(null);
  const [secondaryPosition, setSecondaryPosition] = useState<{ angle: number; radius: number } | null>(null);

  // 初始化推荐
  useEffect(() => {
    const recs = getAllHarmonyRecommendations(selectedColor);
    setRecommendations(recs);
  }, [selectedColor]);

  // 更新颜色位置
  useEffect(() => {
    if (colors.length >= 1) {
      const hsl1 = hexToHsl(colors[0]);
      setPrimaryPosition({
        angle: hsl1.h,
        radius: hsl1.s / 100
      });
      setSelectedColor(colors[0]);
    }
    if (colors.length >= 2) {
      const hsl2 = hexToHsl(colors[1]);
      setSecondaryPosition({
        angle: hsl2.h,
        radius: hsl2.s / 100
      });
    }
  }, []);

  const handleWheelClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!wheelRef.current || mode !== 'free') return;
    
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left - centerX;
    const y = e.clientY - rect.top - centerY;
    
    const radius = Math.min(1, Math.sqrt(x * x + y * y) / (rect.width / 2));
    let angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    
    const newColor = wheelPositionToColor(angle, radius, lightness);
    
    if (e.shiftKey || (secondaryPosition && !primaryPosition)) {
      // Shift+点击或只有次要位置时，设置次要颜色
      setSecondaryPosition({ angle, radius });
      const newColors = [selectedColor, newColor];
      onColorsChange(newColors);
    } else {
      // 设置主颜色
      setPrimaryPosition({ angle, radius });
      setSelectedColor(newColor);
      const newColors = [newColor, colors[1] || getComplementaryColor(newColor)];
      onColorsChange(newColors);
    }
  }, [mode, lightness, selectedColor, colors, secondaryPosition, primaryPosition, onColorsChange]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !wheelRef.current || mode !== 'free') return;
    
    const rect = wheelRef.current.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const x = e.clientX - rect.left - centerX;
    const y = e.clientY - rect.top - centerY;
    
    const radius = Math.min(1, Math.sqrt(x * x + y * y) / (rect.width / 2));
    let angle = Math.atan2(y, x) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;
    
    const newColor = wheelPositionToColor(angle, radius, lightness);
    setPrimaryPosition({ angle, radius });
    setSelectedColor(newColor);
    const newColors = [newColor, colors[1] || getComplementaryColor(newColor)];
    onColorsChange(newColors);
  }, [isDragging, mode, lightness, colors, onColorsChange]);

  const applyHarmony = useCallback((recommendation: HarmonyRecommendation) => {
    setSelectedHarmony(recommendation.type);
    onColorsChange(recommendation.colors);
    
    // 更新位置显示
    if (recommendation.colors.length >= 1) {
      const hsl1 = hexToHsl(recommendation.colors[0]);
      setPrimaryPosition({ angle: hsl1.h, radius: hsl1.s / 100 });
      setSelectedColor(recommendation.colors[0]);
    }
    if (recommendation.colors.length >= 2) {
      const hsl2 = hexToHsl(recommendation.colors[1]);
      setSecondaryPosition({ angle: hsl2.h, radius: hsl2.s / 100 });
    }
  }, [onColorsChange]);

  const getPositionStyle = (angle: number, radius: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    const x = 50 + radius * 50 * Math.cos(rad);
    const y = 50 + radius * 50 * Math.sin(rad);
    return { left: `${x}%`, top: `${y}%` };
  };

  return (
    <div className="space-y-6">
      {/* 模式切换 */}
      <div className="flex gap-2 p-1 bg-muted rounded-lg">
        <Button
          variant={mode === 'free' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setMode('free')}
          className="flex-1 gap-2"
        >
          <MousePointer2 className="w-4 h-4" />
          自由选择
        </Button>
        <Button
          variant={mode === 'recommend' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setMode('recommend')}
          className="flex-1 gap-2"
        >
          <Wand2 className="w-4 h-4" />
          推荐配色
        </Button>
      </div>

      {/* 色轮 */}
      <div className="relative">
        <div
          ref={wheelRef}
          className={cn(
            "relative w-64 h-64 mx-auto rounded-full cursor-crosshair select-none",
            mode === 'free' ? 'cursor-crosshair' : 'cursor-default'
          )}
          style={{
            background: `conic-gradient(
              from 0deg,
              hsl(0, 100%, 50%),
              hsl(60, 100%, 50%),
              hsl(120, 100%, 50%),
              hsl(180, 100%, 50%),
              hsl(240, 100%, 50%),
              hsl(300, 100%, 50%),
              hsl(360, 100%, 50%)
            )`,
            boxShadow: 'inset 0 0 20px rgba(0,0,0,0.1)'
          }}
          onClick={handleWheelClick}
          onMouseDown={() => setIsDragging(true)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onMouseMove={handleMouseMove}
        >
          {/* 饱和度渐变遮罩 */}
          <div 
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, transparent 0%, rgba(255,255,255,0.9) 100%)`
            }}
          />
          
          {/* 主颜色指示器 */}
          {primaryPosition && (
            <div
              className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-white shadow-lg pointer-events-none z-10"
              style={{
                ...getPositionStyle(primaryPosition.angle, primaryPosition.radius),
                backgroundColor: colors[0] || selectedColor,
                boxShadow: '0 0 0 2px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.3)'
              }}
            />
          )}
          
          {/* 次要颜色指示器 */}
          {secondaryPosition && (
            <div
              className="absolute w-5 h-5 -ml-2.5 -mt-2.5 rounded-full border-2 border-white shadow-lg pointer-events-none z-10"
              style={{
                ...getPositionStyle(secondaryPosition.angle, secondaryPosition.radius),
                backgroundColor: colors[1] || getComplementaryColor(selectedColor),
                boxShadow: '0 0 0 2px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.3)'
              }}
            />
          )}
          
          {/* 中心点 */}
          <div className="absolute top-1/2 left-1/2 w-2 h-2 -ml-1 -mt-1 rounded-full bg-white/50 pointer-events-none" />
        </div>

        {/* 亮度滑块 */}
        <div className="mt-4 px-4">
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted-foreground w-10">亮度</span>
            <input
              type="range"
              min="10"
              max="90"
              value={lightness}
              onChange={(e) => {
                const newLightness = parseInt(e.target.value);
                setLightness(newLightness);
                if (primaryPosition) {
                  const newColor = wheelPositionToColor(primaryPosition.angle, primaryPosition.radius, newLightness);
                  setSelectedColor(newColor);
                  const newColors = [newColor, colors[1] || getComplementaryColor(newColor)];
                  onColorsChange(newColors);
                }
              }}
              className="flex-1 h-2 rounded-lg appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #000, ${selectedColor}, #fff)`
              }}
            />
            <span className="text-xs font-mono w-8 text-right">{lightness}%</span>
          </div>
        </div>
      </div>

      {/* 当前颜色显示 */}
      <div className="flex gap-3 justify-center">
        {colors.slice(0, 2).map((color, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-10 h-10 rounded-xl border-2 border-border shadow-sm"
              style={{ backgroundColor: color }}
            />
            <span className="text-xs font-mono text-muted-foreground">{color.toUpperCase()}</span>
          </div>
        ))}
      </div>

      {/* 推荐配色方案 */}
      {mode === 'recommend' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Sparkles className="w-4 h-4" />
            <span>基于 {selectedColor.toUpperCase()} 的推荐配色</span>
          </div>
          <div className="grid grid-cols-1 gap-2 max-h-[280px] overflow-y-auto pr-1 custom-scrollbar">
            {recommendations.map((rec) => (
              <button
                key={rec.type}
                onClick={() => applyHarmony(rec)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl border transition-all text-left",
                  selectedHarmony === rec.type
                    ? 'border-primary bg-primary/5 ring-1 ring-primary'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                )}
              >
                <div className="flex -space-x-1">
                  {rec.colors.map((color, idx) => (
                    <div
                      key={idx}
                      className="w-8 h-8 rounded-full border-2 border-background shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{rec.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {rec.colors.length} 种颜色
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 提示信息 */}
      {mode === 'free' && (
        <div className="text-xs text-muted-foreground text-center space-y-1">
          <p>点击色轮选择主颜色</p>
          <p>按住 Shift 点击选择次要颜色</p>
        </div>
      )}
    </div>
  );
}
