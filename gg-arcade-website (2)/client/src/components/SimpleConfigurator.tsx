import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { calculatePrice } from "@shared/cabinet";
import type { CabinetConfiguration } from "@shared/cabinet";
import { Check } from "lucide-react";
import { trackConfiguratorEvent, trackQuoteRequest } from "@/lib/analytics";

interface SimpleConfiguratorProps {
  onRequestQuote: (config: CabinetConfiguration) => void;
}

export default function SimpleConfigurator({ onRequestQuote }: SimpleConfiguratorProps) {
  const [config, setConfig] = useState<CabinetConfiguration>({
    cabinetType: "2-player",
    hasComputer: true,
    buttonType: "standard",
    hasCustomArtwork: false,
    hasLightGuns: false,
    hasRgbTrackball: false,
    artworkNotes: "",
  });

  const pricing = calculatePrice(config);

  const handleSubmit = () => {
    trackQuoteRequest(config.cabinetType, pricing.total);
    onRequestQuote(config);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Configuration Options */}
      <Card className="p-8 mb-8 bg-card/50 backdrop-blur border-purple-500/30">
        <h2 className="text-2xl font-bold mb-6 text-primary">Select Your Components</h2>
        
        {/* Cabinet Type */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Cabinet Size</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => {
                setConfig({ ...config, cabinetType: "2-player" });
                trackConfiguratorEvent('select', 'cabinet_type', '2-player');
              }}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                config.cabinetType === "2-player"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-lg">2-Player Cabinet</h4>
                {config.cabinetType === "2-player" && (
                  <Check className="w-5 h-5 text-purple-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                Perfect for homes and smaller spaces
              </p>
              <p className="text-sm text-muted-foreground">
                32" HD display • Compact design
              </p>
            </button>

            <button
              onClick={() => {
                setConfig({ ...config, cabinetType: "4-player" });
                trackConfiguratorEvent('select', 'cabinet_type', '4-player');
              }}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                config.cabinetType === "4-player"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-lg">4-Player Cabinet</h4>
                {config.cabinetType === "4-player" && (
                  <Check className="w-5 h-5 text-purple-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                Great for parties and multiplayer games
              </p>
              <p className="text-sm text-muted-foreground">
                43" HD display • Larger control panel
              </p>
            </button>
          </div>
        </div>

        {/* Button Type */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Button Style</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <button
              onClick={() => {
                setConfig({ ...config, buttonType: "standard" });
                trackConfiguratorEvent('select', 'button_type', 'standard');
              }}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                config.buttonType === "standard"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-lg">Standard Buttons</h4>
                {config.buttonType === "standard" && (
                  <Check className="w-5 h-5 text-purple-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Classic arcade feel with premium Sanwa-style buttons
              </p>
            </button>

            <button
              onClick={() => {
                setConfig({ ...config, buttonType: "led" });
                trackConfiguratorEvent('select', 'button_type', 'led');
              }}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                config.buttonType === "led"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-bold text-lg">LED Light-Up Buttons</h4>
                {config.buttonType === "led" && (
                  <Check className="w-5 h-5 text-purple-500" />
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Illuminated buttons that sync with game colors
              </p>
              <p className="text-sm font-semibold text-purple-400 mt-2">
                +${pricing.buttonUpgrade}
              </p>
            </button>
          </div>
        </div>

        {/* Add-ons */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold mb-4 text-foreground">Optional Add-Ons</h3>
          <div className="space-y-4">
            {/* Light Guns */}
            <button
              onClick={() => {
                const newValue = !config.hasLightGuns;
                setConfig({ ...config, hasLightGuns: newValue });
                trackConfiguratorEvent(newValue ? 'add' : 'remove', 'light_guns', String(newValue));
              }}
              className={`w-full p-6 rounded-lg border-2 transition-all text-left ${
                config.hasLightGuns
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-bold text-lg">Light Gun System</h4>
                    {config.hasLightGuns && (
                      <Check className="w-5 h-5 text-purple-500" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Perfect for shooter games like Time Crisis and House of the Dead
                  </p>
                </div>
                <p className="text-sm font-semibold text-purple-400 ml-4">
                  +$300
                </p>
              </div>
            </button>

            {/* RGB Trackball */}
            <button
              onClick={() => {
                const newValue = !config.hasRgbTrackball;
                setConfig({ ...config, hasRgbTrackball: newValue });
                trackConfiguratorEvent(newValue ? 'add' : 'remove', 'rgb_trackball', String(newValue));
              }}
              className={`w-full p-6 rounded-lg border-2 transition-all text-left ${
                config.hasRgbTrackball
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-bold text-lg">RGB Trackball</h4>
                    {config.hasRgbTrackball && (
                      <Check className="w-5 h-5 text-purple-500" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Illuminated trackball for games like Golden Tee and Centipede
                  </p>
                </div>
                <p className="text-sm font-semibold text-purple-400 ml-4">
                  +$300
                </p>
              </div>
            </button>

            {/* Custom Artwork */}
            <button
              onClick={() => {
                const newValue = !config.hasCustomArtwork;
                setConfig({ ...config, hasCustomArtwork: newValue });
                trackConfiguratorEvent(newValue ? 'add' : 'remove', 'custom_artwork', String(newValue));
              }}
              className={`w-full p-6 rounded-lg border-2 transition-all text-left ${
                config.hasCustomArtwork
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border hover:border-purple-500/50"
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-bold text-lg">Custom Artwork Design</h4>
                    {config.hasCustomArtwork && (
                      <Check className="w-5 h-5 text-purple-500" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Personalized vinyl graphics featuring your favorite games and characters
                  </p>
                </div>
                <p className="text-sm font-semibold text-purple-400 ml-4">
                  +$600
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Artwork Notes (only show if custom artwork is selected) */}
        {config.hasCustomArtwork && (
          <div className="mb-8">
            <Label htmlFor="artwork-notes" className="text-lg font-semibold mb-4 block">
              Artwork Ideas (Optional)
            </Label>
            <Textarea
              id="artwork-notes"
              placeholder="Tell us about your favorite games, characters, or themes..."
              value={config.artworkNotes}
              onChange={(e) => setConfig({ ...config, artworkNotes: e.target.value })}
              className="min-h-[100px]"
            />
          </div>
        )}
      </Card>

      {/* Pricing Summary */}
      <Card className="p-8 bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/50">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-2xl font-bold text-foreground">Your Configuration</h3>
            <p className="text-muted-foreground">All cabinets include premium components and 1-year warranty</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground mb-1">Estimated Price</p>
            <p className="text-4xl font-bold text-primary">${pricing.total.toLocaleString()}</p>
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="space-y-2 mb-6 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Base Cabinet ({config.cabinetType})</span>
            <span>${pricing.basePrice.toLocaleString()}</span>
          </div>
          {config.buttonType === "led" && (
            <div className="flex justify-between text-muted-foreground">
              <span>LED Light-Up Buttons</span>
              <span>+${pricing.buttonUpgrade}</span>
            </div>
          )}
          {config.hasLightGuns && (
            <div className="flex justify-between text-muted-foreground">
              <span>Light Gun System</span>
              <span>+${pricing.lightGuns}</span>
            </div>
          )}
          {config.hasRgbTrackball && (
            <div className="flex justify-between text-muted-foreground">
              <span>RGB Trackball</span>
              <span>+${pricing.rgbTrackball}</span>
            </div>
          )}
          {config.hasCustomArtwork && (
            <div className="flex justify-between text-muted-foreground">
              <span>Custom Artwork Design</span>
              <span>+${pricing.customArtwork}</span>
            </div>
          )}
        </div>

        <Button
          size="lg"
          className="w-full text-lg py-6"
          onClick={handleSubmit}
        >
          Request a Quote
        </Button>
        <p className="text-center text-sm text-muted-foreground mt-4">
          We'll contact you within 24 hours to discuss your build
        </p>
      </Card>
    </div>
  );
}
