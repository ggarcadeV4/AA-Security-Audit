import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface CabinetVisualConfig {
  bodyColor: string;
  trimColor: string;
  buttonColor: string;
  sidePanelGraphic: string;
  marqueeGraphic: string;
}

interface CabinetVisualCustomizerProps {
  cabinetType: "2-player" | "4-player";
  onCustomizationChange: (config: CabinetVisualConfig) => void;
  initialConfig?: CabinetVisualConfig;
}

const BODY_COLORS = [
  { name: "Classic Black", value: "#1a1a1a", hex: "#1a1a1a" },
  { name: "Arcade Red", value: "#dc2626", hex: "#dc2626" },
  { name: "Electric Blue", value: "#2563eb", hex: "#2563eb" },
  { name: "Neon Purple", value: "#9333ea", hex: "#9333ea" },
  { name: "Retro Orange", value: "#ea580c", hex: "#ea580c" },
  { name: "Racing Green", value: "#16a34a", hex: "#16a34a" },
];

const TRIM_COLORS = [
  { name: "Chrome Silver", value: "#d4d4d8", hex: "#d4d4d8" },
  { name: "Gold", value: "#fbbf24", hex: "#fbbf24" },
  { name: "Black", value: "#000000", hex: "#000000" },
  { name: "White", value: "#ffffff", hex: "#ffffff" },
  { name: "Cyan", value: "#06b6d4", hex: "#06b6d4" },
  { name: "Magenta", value: "#ec4899", hex: "#ec4899" },
];

const BUTTON_COLORS = [
  { name: "RGB LED (Multi-color)", value: "rgb", preview: "linear-gradient(90deg, #ff0000, #00ff00, #0000ff)" },
  { name: "Classic Red", value: "#dc2626", preview: "#dc2626" },
  { name: "Blue", value: "#2563eb", preview: "#2563eb" },
  { name: "Green", value: "#16a34a", preview: "#16a34a" },
  { name: "Yellow", value: "#eab308", preview: "#eab308" },
  { name: "White", value: "#ffffff", preview: "#ffffff" },
];

const SIDE_PANEL_GRAPHICS = [
  { name: "None (Solid Color)", value: "none", preview: "/api/placeholder/100/150" },
  { name: "Retro Arcade Pattern", value: "retro", preview: "/api/placeholder/100/150" },
  { name: "Neon Grid", value: "neon-grid", preview: "/api/placeholder/100/150" },
  { name: "Classic Game Characters", value: "characters", preview: "/api/placeholder/100/150" },
  { name: "Abstract Geometric", value: "geometric", preview: "/api/placeholder/100/150" },
  { name: "Custom Upload", value: "custom", preview: "/api/placeholder/100/150" },
];

const MARQUEE_GRAPHICS = [
  { name: "G&G Arcade Logo", value: "logo", preview: "/api/placeholder/200/50" },
  { name: "Retro Arcade", value: "retro", preview: "/api/placeholder/200/50" },
  { name: "Neon Lights", value: "neon", preview: "/api/placeholder/200/50" },
  { name: "Custom Text", value: "custom-text", preview: "/api/placeholder/200/50" },
  { name: "Custom Upload", value: "custom", preview: "/api/placeholder/200/50" },
];

export default function CabinetVisualCustomizer({
  cabinetType,
  onCustomizationChange,
  initialConfig,
}: CabinetVisualCustomizerProps) {
  const [visualConfig, setVisualConfig] = useState<CabinetVisualConfig>(
    initialConfig || {
      bodyColor: "#1a1a1a",
      trimColor: "#d4d4d8",
      buttonColor: "rgb",
      sidePanelGraphic: "none",
      marqueeGraphic: "logo",
    }
  );

  const updateConfig = (updates: Partial<CabinetVisualConfig>) => {
    const newConfig = { ...visualConfig, ...updates };
    setVisualConfig(newConfig);
    onCustomizationChange(newConfig);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Preview Panel */}
      <div className="order-2 lg:order-1">
        <div className="sticky top-4">
          <h3 className="text-2xl font-bold mb-4 text-purple-400">Live Preview</h3>
          <div className="bg-gray-950 border-2 border-purple-600 rounded-lg p-8 min-h-[600px] flex items-center justify-center relative overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-transparent"></div>
            
            {/* Cabinet Preview */}
            <div className="relative z-10 flex flex-col items-center">
              {/* Marquee */}
              <div 
                className="w-64 h-16 rounded-t-lg flex items-center justify-center text-white font-bold text-xl mb-2"
                style={{ 
                  background: `linear-gradient(135deg, ${visualConfig.trimColor}, ${visualConfig.bodyColor})`,
                  boxShadow: `0 0 20px ${visualConfig.trimColor}40`
                }}
              >
                <span className="drop-shadow-lg">{visualConfig.marqueeGraphic === 'logo' ? 'G&G ARCADE' : 'ARCADE'}</span>
              </div>

              {/* Main Cabinet Body */}
              <div 
                className="w-80 h-96 rounded-lg relative"
                style={{ 
                  backgroundColor: visualConfig.bodyColor,
                  boxShadow: `0 10px 40px ${visualConfig.bodyColor}80, inset 0 0 30px rgba(0,0,0,0.5)`
                }}
              >
                {/* Side Panel Graphics Overlay */}
                {visualConfig.sidePanelGraphic !== 'none' && (
                  <div className="absolute inset-0 opacity-30 bg-gradient-to-r from-transparent via-white to-transparent"></div>
                )}

                {/* Trim Lines */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{ backgroundColor: visualConfig.trimColor, boxShadow: `0 0 10px ${visualConfig.trimColor}` }}
                ></div>
                <div 
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{ backgroundColor: visualConfig.trimColor, boxShadow: `0 0 10px ${visualConfig.trimColor}` }}
                ></div>
                <div 
                  className="absolute top-0 bottom-0 left-0 w-1"
                  style={{ backgroundColor: visualConfig.trimColor, boxShadow: `0 0 10px ${visualConfig.trimColor}` }}
                ></div>
                <div 
                  className="absolute top-0 bottom-0 right-0 w-1"
                  style={{ backgroundColor: visualConfig.trimColor, boxShadow: `0 0 10px ${visualConfig.trimColor}` }}
                ></div>

                {/* Screen */}
                <div className="absolute top-8 left-8 right-8 h-40 bg-gray-900 rounded border-4" style={{ borderColor: visualConfig.trimColor }}>
                  <div className="w-full h-full bg-gradient-to-br from-blue-900/50 to-purple-900/50 flex items-center justify-center text-gray-600 text-sm">
                    {cabinetType === "2-player" ? "32\" Display" : "43\" 4K Display"}
                  </div>
                </div>

                {/* Control Panel */}
                <div 
                  className="absolute bottom-8 left-8 right-8 h-24 rounded-lg"
                  style={{ 
                    background: `linear-gradient(180deg, ${visualConfig.bodyColor}, ${visualConfig.trimColor}20)`,
                    border: `2px solid ${visualConfig.trimColor}`
                  }}
                >
                  {/* Buttons */}
                  <div className="flex items-center justify-center gap-3 h-full px-4">
                    {[...Array(cabinetType === "2-player" ? 6 : 8)].map((_, i) => (
                      <div
                        key={i}
                        className="w-8 h-8 rounded-full"
                        style={{
                          background: visualConfig.buttonColor === 'rgb' 
                            ? 'linear-gradient(90deg, #ff0000, #00ff00, #0000ff)'
                            : visualConfig.buttonColor,
                          boxShadow: `0 0 15px ${visualConfig.buttonColor === 'rgb' ? '#ffffff' : visualConfig.buttonColor}80`,
                          border: '2px solid rgba(255,255,255,0.3)'
                        }}
                      ></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Base */}
              <div 
                className="w-64 h-8 rounded-b-lg mt-2"
                style={{ 
                  backgroundColor: visualConfig.bodyColor,
                  borderTop: `2px solid ${visualConfig.trimColor}`
                }}
              ></div>
            </div>

            {/* Info Badge */}
            <div className="absolute bottom-4 right-4 bg-purple-600/90 backdrop-blur-sm px-4 py-2 rounded-lg text-sm">
              <div className="font-bold">{cabinetType === "2-player" ? "2-Player" : "4-Player"} Cabinet</div>
              <div className="text-xs text-purple-200">Live Preview</div>
            </div>
          </div>
        </div>
      </div>

      {/* Customization Controls */}
      <div className="order-1 lg:order-2 space-y-6">
        <h3 className="text-2xl font-bold text-purple-400">Customize Appearance</h3>

        {/* Body Color */}
        <div>
          <Label className="text-lg font-semibold mb-3 block">Cabinet Body Color</Label>
          <div className="grid grid-cols-3 gap-3">
            {BODY_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => updateConfig({ bodyColor: color.value })}
                className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                  visualConfig.bodyColor === color.value
                    ? "border-purple-500 ring-2 ring-purple-500"
                    : "border-gray-700 hover:border-gray-600"
                }`}
              >
                <div
                  className="w-full h-12 rounded mb-2"
                  style={{ backgroundColor: color.hex, boxShadow: `0 0 10px ${color.hex}40` }}
                ></div>
                <div className="text-xs text-center">{color.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Trim Color */}
        <div>
          <Label className="text-lg font-semibold mb-3 block">Trim & Accent Color</Label>
          <div className="grid grid-cols-3 gap-3">
            {TRIM_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => updateConfig({ trimColor: color.value })}
                className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                  visualConfig.trimColor === color.value
                    ? "border-purple-500 ring-2 ring-purple-500"
                    : "border-gray-700 hover:border-gray-600"
                }`}
              >
                <div
                  className="w-full h-12 rounded mb-2"
                  style={{ backgroundColor: color.hex, boxShadow: `0 0 10px ${color.hex}40` }}
                ></div>
                <div className="text-xs text-center">{color.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Button Color */}
        <div>
          <Label className="text-lg font-semibold mb-3 block">Button Color</Label>
          <div className="grid grid-cols-2 gap-3">
            {BUTTON_COLORS.map((color) => (
              <button
                key={color.value}
                onClick={() => updateConfig({ buttonColor: color.value })}
                className={`p-4 rounded-lg border-2 transition-all hover:scale-105 ${
                  visualConfig.buttonColor === color.value
                    ? "border-purple-500 ring-2 ring-purple-500"
                    : "border-gray-700 hover:border-gray-600"
                }`}
              >
                <div
                  className="w-full h-12 rounded mb-2"
                  style={{ background: color.preview }}
                ></div>
                <div className="text-xs text-center">{color.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Side Panel Graphics */}
        <div>
          <Label className="text-lg font-semibold mb-3 block">Side Panel Graphics</Label>
          <RadioGroup
            value={visualConfig.sidePanelGraphic}
            onValueChange={(value) => updateConfig({ sidePanelGraphic: value })}
            className="space-y-2"
          >
            {SIDE_PANEL_GRAPHICS.map((graphic) => (
              <div
                key={graphic.value}
                className={`flex items-center space-x-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
                  visualConfig.sidePanelGraphic === graphic.value
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-gray-700 hover:border-gray-600"
                }`}
              >
                <RadioGroupItem value={graphic.value} id={`side-${graphic.value}`} />
                <Label htmlFor={`side-${graphic.value}`} className="flex-1 cursor-pointer">
                  {graphic.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Marquee Graphics */}
        <div>
          <Label className="text-lg font-semibold mb-3 block">Marquee Design</Label>
          <RadioGroup
            value={visualConfig.marqueeGraphic}
            onValueChange={(value) => updateConfig({ marqueeGraphic: value })}
            className="space-y-2"
          >
            {MARQUEE_GRAPHICS.map((graphic) => (
              <div
                key={graphic.value}
                className={`flex items-center space-x-3 p-3 border-2 rounded-lg cursor-pointer transition-all ${
                  visualConfig.marqueeGraphic === graphic.value
                    ? "border-purple-500 bg-purple-500/10"
                    : "border-gray-700 hover:border-gray-600"
                }`}
              >
                <RadioGroupItem value={graphic.value} id={`marquee-${graphic.value}`} />
                <Label htmlFor={`marquee-${graphic.value}`} className="flex-1 cursor-pointer">
                  {graphic.name}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        {/* Info Box */}
        <div className="bg-purple-900/20 border border-purple-500/50 rounded-lg p-4 text-sm">
          <div className="font-bold text-purple-300 mb-2">💡 Custom Graphics</div>
          <p className="text-gray-400">
            Want to upload your own artwork? Select "Custom Upload" and we'll contact you after your order to get your custom graphics.
          </p>
        </div>
      </div>
    </div>
  );
}
