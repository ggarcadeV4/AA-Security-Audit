import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { CabinetConfiguration, CabinetVisualCustomization, calculatePrice, PRICING } from "@shared/cabinet";
import { Check } from "lucide-react";
import CabinetVisualCustomizer from "@/components/CabinetVisualCustomizer";

interface CabinetConfiguratorProps {
  onAddToCart: (config: CabinetConfiguration) => void;
}

export default function CabinetConfigurator({ onAddToCart }: CabinetConfiguratorProps) {
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<CabinetConfiguration>({
    cabinetType: "2-player",
    hasComputer: true,
    buttonType: "led",
    hasCustomArtwork: false,
    hasLightGuns: false,
    hasRgbTrackball: false,
    artworkNotes: "",
  });

  const pricing = calculatePrice(config);

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleScheduleConsultation = () => {
    // Save configuration to sessionStorage for consultation page
    const configWithPrice = {
      ...config,
      price: pricing.total
    };
    sessionStorage.setItem("cabinetConfig", JSON.stringify(configWithPrice));
    // Navigate to consultation page
    setLocation("/consultation");
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Configurator */}
        <div className="lg:col-span-2">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  s <= step
                    ? "bg-purple-600 text-white"
                    : "bg-gray-700 text-gray-400"
                }`}
              >
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
              {s < 5 && (
                <div
                  className={`h-1 w-12 md:w-24 ${
                    s < step ? "bg-purple-600" : "bg-gray-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs md:text-sm">
          <span className={step >= 1 ? "text-purple-400" : "text-gray-500"}>Cabinet</span>
          <span className={step >= 2 ? "text-purple-400" : "text-gray-500"}>Computer</span>
          <span className={step >= 3 ? "text-purple-400" : "text-gray-500"}>Buttons</span>
          <span className={step >= 4 ? "text-purple-400" : "text-gray-500"}>Artwork</span>
          <span className={step >= 5 ? "text-purple-400" : "text-gray-500"}>Add-ons</span>
        </div>
      </div>

      <Card className="bg-gray-900 border-purple-600">
        <CardHeader>
          <CardTitle className="text-2xl text-purple-400">
            {step === 1 && "Choose Cabinet Type"}
            {step === 2 && "Computer Option"}
            {step === 3 && "Button Type"}
            {step === 4 && "Custom Artwork"}
            {step === 5 && "Add-ons & Review"}

          </CardTitle>
          <CardDescription className="text-gray-400">
            {step === 1 && "Select 2-player or 4-player cabinet"}
            {step === 2 && "Do you want a computer included?"}
            {step === 3 && "Choose your button style"}
            {step === 4 && "Add custom artwork to your cabinet"}
            {step === 5 && "Final touches and review your configuration"}

          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Step 1: Cabinet Type */}
          {step === 1 && (
            <RadioGroup
              value={config.cabinetType}
              onValueChange={(value) =>
                setConfig({ ...config, cabinetType: value as "2-player" | "4-player" })
              }
            >
              <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                <RadioGroupItem value="2-player" id="2-player" />
                <Label htmlFor="2-player" className="flex-1 cursor-pointer">
                  <div className="font-bold text-lg">2-Player Cabinet</div>
                  <div className="text-sm text-gray-400">
                    Perfect for home use, 32" display, compact design
                  </div>
                  <div className="text-purple-400 mt-1">
                    Starting at ${PRICING["2-player"].withoutComputer.toLocaleString()}
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                <RadioGroupItem value="4-player" id="4-player" />
                <Label htmlFor="4-player" className="flex-1 cursor-pointer">
                  <div className="font-bold text-lg">4-Player Cabinet</div>
                  <div className="text-sm text-gray-400">
                    Full-size arcade experience, 43" 4K display, party-ready
                  </div>
                  <div className="text-purple-400 mt-1">
                    Starting at ${PRICING["4-player"].withComputer.toLocaleString()}
                  </div>
                </Label>
              </div>
            </RadioGroup>
          )}

          {/* Step 2: Computer Option */}
          {step === 2 && (
            <>
              {config.cabinetType === "4-player" ? (
                <div className="p-6 bg-gray-800 rounded-lg border border-purple-500">
                  <div className="text-center">
                    <Check className="w-12 h-12 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">Computer Included</h3>
                    <p className="text-gray-400">
                      All 4-player cabinets come with a high-performance mini PC, 4TB SSD, and everything you need to play.
                    </p>
                  </div>
                </div>
              ) : (
                <RadioGroup
                  value={config.hasComputer ? "with" : "without"}
                  onValueChange={(value) =>
                    setConfig({ ...config, hasComputer: value === "with" })
                  }
                >
                  <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                    <RadioGroupItem value="with" id="with-computer" />
                    <Label htmlFor="with-computer" className="flex-1 cursor-pointer">
                      <div className="font-bold text-lg">With Computer</div>
                      <div className="text-sm text-gray-400">
                        Includes mini PC, 4TB SSD, ready to play out of the box
                      </div>
                      <div className="text-purple-400 mt-1">
                        ${PRICING["2-player"].withComputer.toLocaleString()}
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                    <RadioGroupItem value="without" id="without-computer" />
                    <Label htmlFor="without-computer" className="flex-1 cursor-pointer">
                      <div className="font-bold text-lg">Without Computer</div>
                      <div className="text-sm text-gray-400">
                        Cabinet only, bring your own PC
                      </div>
                      <div className="text-purple-400 mt-1">
                        ${PRICING["2-player"].withoutComputer.toLocaleString()}
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              )}
            </>
          )}

          {/* Step 3: Button Type */}
          {step === 3 && (
            <RadioGroup
              value={config.buttonType}
              onValueChange={(value) =>
                setConfig({ ...config, buttonType: value as "standard" | "led" })
              }
            >
              <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                <RadioGroupItem value="standard" id="standard-buttons" />
                <Label htmlFor="standard-buttons" className="flex-1 cursor-pointer">
                  <div className="font-bold text-lg">Standard Buttons</div>
                  <div className="text-sm text-gray-400">
                    Classic arcade buttons, solid colors
                  </div>
                  <div className="text-purple-400 mt-1">
                    +${PRICING.buttons.standard}
                  </div>
                </Label>
              </div>
              <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                <RadioGroupItem value="led" id="led-buttons" />
                <Label htmlFor="led-buttons" className="flex-1 cursor-pointer">
                  <div className="font-bold text-lg">LED Light-Up Buttons</div>
                  <div className="text-sm text-gray-400">
                    Illuminated buttons with vibrant colors
                  </div>
                  <div className="text-purple-400 mt-1">
                    +${PRICING.buttons.led}
                  </div>
                </Label>
              </div>
            </RadioGroup>
          )}

          {/* Step 4: Custom Artwork */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg">
                <Checkbox
                  id="custom-artwork"
                  checked={config.hasCustomArtwork}
                  onCheckedChange={(checked) =>
                    setConfig({ ...config, hasCustomArtwork: checked as boolean })
                  }
                />
                <Label htmlFor="custom-artwork" className="flex-1 cursor-pointer">
                  <div className="font-bold text-lg">Add Custom Artwork</div>
                  <div className="text-sm text-gray-400">
                    Full vinyl wrap with your choice of theme or design
                  </div>
                  <div className="text-purple-400 mt-1">
                    +${PRICING.customArtwork}
                  </div>
                </Label>
              </div>
              
              {config.hasCustomArtwork && (
                <div className="space-y-2">
                  <Label htmlFor="artwork-notes">Artwork Details (Optional)</Label>
                  <Textarea
                    id="artwork-notes"
                    placeholder="Describe your desired theme, characters, or design ideas..."
                    value={config.artworkNotes}
                    onChange={(e) =>
                      setConfig({ ...config, artworkNotes: e.target.value })
                    }
                    className="bg-gray-800 border-gray-700"
                  />
                  <p className="text-xs text-gray-500">
                    We'll contact you to finalize the artwork design
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Step 5: Add-ons & Review */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold">Optional Add-ons</h3>
                
                <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg">
                  <Checkbox
                    id="light-guns"
                    checked={config.hasLightGuns}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, hasLightGuns: checked as boolean })
                    }
                  />
                  <Label htmlFor="light-guns" className="flex-1 cursor-pointer">
                    <div className="font-bold">Light Gun System (2 guns)</div>
                    <div className="text-sm text-gray-400">
                      RS3 Reaper light guns for shooting games
                    </div>
                    <div className="text-purple-400 mt-1">
                      +${PRICING.lightGuns}
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg">
                  <Checkbox
                    id="rgb-trackball"
                    checked={config.hasRgbTrackball}
                    onCheckedChange={(checked) =>
                      setConfig({ ...config, hasRgbTrackball: checked as boolean })
                    }
                  />
                  <Label htmlFor="rgb-trackball" className="flex-1 cursor-pointer">
                    <div className="font-bold">RGB Trackball</div>
                    <div className="text-sm text-gray-400">
                      Illuminated trackball with RGB lighting
                    </div>
                    <div className="text-purple-400 mt-1">
                      +${PRICING.rgbTrackball}
                    </div>
                  </Label>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="bg-gray-800 p-6 rounded-lg border border-purple-500">
                <h3 className="text-xl font-bold mb-4">Price Breakdown</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Base Cabinet ({config.cabinetType}, {config.hasComputer ? "with" : "without"} computer)</span>
                    <span>${pricing.basePrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>{config.buttonType === "led" ? "LED" : "Standard"} Buttons</span>
                    <span>+${pricing.buttonUpgrade}</span>
                  </div>
                  {pricing.customArtwork > 0 && (
                    <div className="flex justify-between">
                      <span>Custom Artwork</span>
                      <span>+${pricing.customArtwork}</span>
                    </div>
                  )}
                  {pricing.lightGuns > 0 && (
                    <div className="flex justify-between">
                      <span>Light Gun System</span>
                      <span>+${pricing.lightGuns}</span>
                    </div>
                  )}
                  {pricing.rgbTrackball > 0 && (
                    <div className="flex justify-between">
                      <span>RGB Trackball</span>
                      <span>+${pricing.rgbTrackball}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-green-400 bg-green-900/20 p-2 rounded">
                    <span>Arcade Assistant (built-in smart system)</span>
                    <span>Included - $0</span>
                  </div>
                  <div className="border-t border-gray-700 pt-2 mt-2">
                    <div className="flex justify-between text-xl font-bold text-purple-400">
                      <span>Total</span>
                      <span>${pricing.total.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                
                {/* Reassurance messaging */}
                <div className="mt-4 p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg">
                  <div className="flex items-start space-x-2">
                    <svg className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div className="text-sm text-blue-200">
                      <p className="font-semibold mb-1">No payment required yet!</p>
                      <p className="text-blue-300">This will schedule a free Google Meet video call with Greg to discuss your cabinet, answer questions, and finalize details before any commitment.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}



          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
              className="bg-gray-800 border-gray-700 hover:bg-gray-700"
            >
              Back
            </Button>
            {step < 5 ? (
              <Button
                onClick={handleNext}
                className="bg-purple-600 hover:bg-purple-700"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleScheduleConsultation}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg px-8 py-6"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Schedule Free Google Meet Consultation
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
        </div>

        {/* Live Price Calculator Sidebar */}
        <div className="lg:col-span-1">
          <div className="sticky top-4">
            <Card className="bg-gradient-to-br from-gray-900 to-gray-800 border-purple-500 shadow-lg shadow-purple-500/20">
              <CardHeader>
                <CardTitle className="text-2xl text-purple-400 text-center">
                  Your Cabinet
                </CardTitle>
                <CardDescription className="text-center text-gray-400">
                  Live Price Calculator
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Contextual Accountant GIF with Rotation */}
                <div className="flex justify-center mb-4">
                  <img
                    src={step < 5 
                      ? [
                          "https://media2.giphy.com/media/v1.Y2lkPTc5MGI3NjExd3NhN3d6cWhxZDd1dTNjdmE5b21lNXE3MGlwdXNmb2twc21zMWlzZCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3orif4leeOBdqz8gGA/giphy.gif",
                          "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Nm03bW05bWE2aGFkMHRseXl6Z3JvamxpMGV3bmJyYWIxNjI0ZW9vaCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/72HahsJD4atSE/giphy.gif"
                        ][(step - 1) % 2]
                      : "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3ajRteWp4MHRsOGlnNGJjaWszYTc0Z2UyYThuN3h5cXptdGRnd2JmeCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/Z6HwUgq2o5aKs/giphy.gif"
                    }
                    alt={step < 5 ? "Accountant calculating costs" : "Accountant taking payment"}
                    className="w-32 h-32 object-contain rounded-lg transition-opacity duration-500"
                    key={step}
                  />
                </div>

                {/* Itemized Breakdown */}
                <div className="space-y-3 text-sm">
                  <div className="pb-2 border-b border-gray-700">
                    <div className="font-bold text-purple-300 mb-2">Configuration:</div>
                  </div>
                  
                  <div className="flex justify-between items-start">
                    <span className="text-gray-300">
                      {config.cabinetType === "2-player" ? "2-Player" : "4-Player"} Cabinet
                      <span className="block text-xs text-gray-500">
                        {config.hasComputer ? "with computer" : "without computer"}
                      </span>
                    </span>
                    <span className="font-semibold text-purple-400">
                      ${pricing.basePrice.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between items-start">
                    <span className="text-gray-300">
                      {config.buttonType === "led" ? "LED Light-Up" : "Standard"} Buttons
                    </span>
                    <span className="font-semibold text-purple-400">
                      +${pricing.buttonUpgrade}
                    </span>
                  </div>

                  {pricing.customArtwork > 0 && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-300">Custom Artwork</span>
                      <span className="font-semibold text-purple-400">
                        +${pricing.customArtwork.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {pricing.lightGuns > 0 && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-300">Light Gun System (2 guns)</span>
                      <span className="font-semibold text-purple-400">
                        +${pricing.lightGuns.toLocaleString()}
                      </span>
                    </div>
                  )}

                  {pricing.rgbTrackball > 0 && (
                    <div className="flex justify-between items-start">
                      <span className="text-gray-300">RGB Trackball</span>
                      <span className="font-semibold text-purple-400">
                        +${pricing.rgbTrackball}
                      </span>
                    </div>
                  )}

                  {/* Arcade Assistant Included */}
                  <div className="flex justify-between items-start bg-green-900/20 p-2 rounded border border-green-500/30">
                    <span className="text-green-400 text-xs">
                      Arcade Assistant (built-in smart system)
                      <span className="block text-[10px] text-gray-400">Easier to use, easier to maintain</span>
                    </span>
                    <span className="font-semibold text-green-400 text-xs">
                      Included
                    </span>
                  </div>

                  {/* Total */}
                  <div className="pt-4 border-t-2 border-purple-500">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-white">Your Total:</span>
                      <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                        ${pricing.total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Shipping Note */}
                  <div className="pt-2 text-xs text-gray-500 text-center">
                    + shipping (calculated at checkout)
                  </div>

                  {/* Trust Signals */}
                  <div className="pt-4 space-y-2 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span>No hidden fees</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span>Financing available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500" />
                      <span>Free consultation included</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
