import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { CabinetConfiguration, calculatePrice, PRICING } from "@shared/cabinet";
import { Check, ArrowRight, ArrowLeft, Sparkles } from "lucide-react";

interface PreferenceAnswers {
  location: "family" | "professional" | "commercial" | null;
  playerCount: "2-player" | "4-player" | null;
  softwarePreference: "set-and-forget" | "deep-customization" | null;
  experienceLevel: "first-build" | "experienced" | null;
}

interface PreferenceScaffoldingConfiguratorProps {
  onAddToCart: (config: CabinetConfiguration) => void;
}

export default function PreferenceScaffoldingConfigurator({ onAddToCart }: PreferenceScaffoldingConfiguratorProps) {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState<PreferenceAnswers>({
    location: null,
    playerCount: null,
    softwarePreference: null,
    experienceLevel: null,
  });
  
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

  // Determine if user can proceed to next step
  const canProceed = () => {
    if (step === 1) return preferences.location !== null;
    if (step === 2) return preferences.playerCount !== null;
    if (step === 3) return preferences.softwarePreference !== null;
    if (step === 4) return preferences.experienceLevel !== null;
    return true;
  };

  const handleNext = () => {
    if (canProceed()) {
      // Auto-configure based on preferences when moving from Step 4 to Step 5 (Reflect Back)
      if (step === 4) {
        const autoConfig: CabinetConfiguration = {
          cabinetType: preferences.playerCount || "2-player",
          hasComputer: true, // Always include computer
          buttonType: "led", // Default to LED
          hasCustomArtwork: preferences.location === "commercial" || preferences.location === "professional",
          hasLightGuns: preferences.location === "family" || preferences.location === "professional",
          hasRgbTrackball: preferences.experienceLevel === "experienced",
          artworkNotes: "",
        };
        setConfig(autoConfig);
      }
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleAddToCart = () => {
    onAddToCart(config);
  };

  // Get identity-based messaging
  const getIdentityMessage = () => {
    const locationMap = {
      family: "a Family Game Room",
      professional: "a Dedicated Home Office or Man Cave",
      commercial: "a Commercial or Event Space",
    };
    
    const softwareMap = {
      "set-and-forget": "Ease and Convenience",
      "deep-customization": "Performance and Customization",
    };
    
    const location = preferences.location ? locationMap[preferences.location] : "your space";
    const focus = preferences.softwarePreference ? softwareMap[preferences.softwarePreference] : "your needs";
    
    return { location, focus };
  };

  // Render progress indicator
  const renderProgress = () => {
    const steps = [
      { id: 1, label: "Location" },
      { id: 2, label: "Size" },
      { id: 3, label: "Software" },
      { id: 4, label: "Experience" },
      { id: 5, label: "Summary" },
      { id: 6, label: "Components" },
      { id: 7, label: "Review" },
    ];

    return (
      <div className="mb-8">
        <div className="flex justify-between items-center overflow-x-auto pb-4">
          {steps.map((s, index) => (
            <div key={s.id} className="flex items-center flex-shrink-0">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                  s.id < step
                    ? "bg-purple-600 text-white"
                    : s.id === step
                    ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white ring-4 ring-purple-600/30"
                    : "bg-gray-700 text-gray-400"
                }`}
              >
                {s.id < step ? <Check className="w-5 h-5" /> : s.id}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-1 w-8 md:w-16 transition-all ${
                    s.id < step ? "bg-purple-600" : "bg-gray-700"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-2 text-xs">
          {steps.map((s) => (
            <span
              key={s.id}
              className={`flex-1 text-center ${
                step >= s.id ? "text-purple-400" : "text-gray-500"
              }`}
            >
              {s.label}
            </span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Configurator */}
        <div className="lg:col-span-2">
          {renderProgress()}

          <Card className="bg-gray-900 border-purple-600">
            <CardHeader>
              <CardTitle className="text-2xl text-purple-400">
                {step === 1 && "Where will this cabinet live?"}
                {step === 2 && "What's more important to you?"}
                {step === 3 && "How do you prefer to handle software?"}
                {step === 4 && "What's your experience level?"}
                {step === 5 && "Your Perfect Build Path"}
                {step === 6 && "Fine-Tune Your Configuration"}
                {step === 7 && "Choose Your Build Tier"}
              </CardTitle>
              <CardDescription className="text-gray-400">
                {step === 1 && "This helps us recommend the right features for your environment"}
                {step === 2 && "Understanding your priorities helps us optimize your build"}
                {step === 3 && "We'll match the system to your technical comfort level"}
                {step === 4 && "This ensures we provide the right level of guidance"}
                {step === 5 && "Based on your answers, here's what we recommend"}
                {step === 6 && "Adjust any components to match your exact needs"}
                {step === 7 && "Select the tier that best fits your vision"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Location (Identity Frame) */}
              {step === 1 && (
                <RadioGroup
                  value={preferences.location || ""}
                  onValueChange={(value) =>
                    setPreferences({ ...preferences, location: value as PreferenceAnswers["location"] })
                  }
                >
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="family" id="family" className="mt-1" />
                      <Label htmlFor="family" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Family Game Room</div>
                        <div className="text-sm text-gray-400">
                          Prioritizes plug-and-play ease, safety, and family-friendly features. Perfect for homes with kids and casual gaming.
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="professional" id="professional" className="mt-1" />
                      <Label htmlFor="professional" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Dedicated Home Office / Man Cave</div>
                        <div className="text-sm text-gray-400">
                          Prioritizes aesthetic customization and performance. For serious enthusiasts who want a showpiece.
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="commercial" id="commercial" className="mt-1" />
                      <Label htmlFor="commercial" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Commercial / Event Space</div>
                        <div className="text-sm text-gray-400">
                          Prioritizes maximum durability and high-volume reliability. Built for bars, restaurants, and venues.
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              )}

              {/* Step 2: Player Count (Space Trade-off) */}
              {step === 2 && (
                <RadioGroup
                  value={preferences.playerCount || ""}
                  onValueChange={(value) =>
                    setPreferences({ ...preferences, playerCount: value as PreferenceAnswers["playerCount"] })
                  }
                >
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="2-player" id="2-player-pref" className="mt-1" />
                      <Label htmlFor="2-player-pref" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Floor-Space Efficiency (2-Player Compact)</div>
                        <div className="text-sm text-gray-400 mb-2">
                          Best for smaller rooms and focused head-to-head competition. Compact footprint without sacrificing quality.
                        </div>
                        <div className="text-xs text-purple-400">
                          • 32" HD Display • Fits in 4x4 ft space • Perfect for apartments
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="4-player" id="4-player-pref" className="mt-1" />
                      <Label htmlFor="4-player-pref" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Maximum Player Count (4-Player Full-Scale)</div>
                        <div className="text-sm text-gray-400 mb-2">
                          Essential for group parties and social gatherings. The full arcade experience.
                        </div>
                        <div className="text-xs text-purple-400">
                          • 43" 4K Display • Requires 6x4 ft space • Party-ready
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              )}

              {/* Step 3: Software Preference (Technical Maintenance) */}
              {step === 3 && (
                <RadioGroup
                  value={preferences.softwarePreference || ""}
                  onValueChange={(value) =>
                    setPreferences({ ...preferences, softwarePreference: value as PreferenceAnswers["softwarePreference"] })
                  }
                >
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="set-and-forget" id="set-and-forget" className="mt-1" />
                      <Label htmlFor="set-and-forget" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Set-and-Forget (Smart Defaults)</div>
                        <div className="text-sm text-gray-400 mb-2">
                          Automated updates and maintenance. The system "just works" like a hardware appliance.
                        </div>
                        <div className="text-xs text-purple-400">
                          ✓ Automatic updates • ✓ Pre-configured emulators • ✓ Zero technical knowledge required
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="deep-customization" id="deep-customization" className="mt-1" />
                      <Label htmlFor="deep-customization" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Deep Customization (Full Control)</div>
                        <div className="text-sm text-gray-400 mb-2">
                          Full access to tweak emulator settings, AI logic, and technical specifications.
                        </div>
                        <div className="text-xs text-purple-400">
                          ✓ Advanced configuration • ✓ Custom emulator profiles • ✓ Developer-level access
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              )}

              {/* Step 4: Experience Level */}
              {step === 4 && (
                <RadioGroup
                  value={preferences.experienceLevel || ""}
                  onValueChange={(value) =>
                    setPreferences({ ...preferences, experienceLevel: value as PreferenceAnswers["experienceLevel"] })
                  }
                >
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="first-build" id="first-build" className="mt-1" />
                      <Label htmlFor="first-build" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">First Build</div>
                        <div className="text-sm text-gray-400">
                          I need guided recommendations and a collaborative builder guide to help me make the right choices.
                        </div>
                      </Label>
                    </div>
                    <div className="flex items-start space-x-3 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer transition-all">
                      <RadioGroupItem value="experienced" id="experienced" className="mt-1" />
                      <Label htmlFor="experienced" className="flex-1 cursor-pointer">
                        <div className="font-bold text-lg mb-1">Experienced Maker</div>
                        <div className="text-sm text-gray-400">
                          I know my specs and preferences. Show me the raw configuration options.
                        </div>
                      </Label>
                    </div>
                  </div>
                </RadioGroup>
              )}

              {/* Step 5: Reflect Back Summary */}
              {step === 5 && (
                <div className="space-y-6">
                  <div className="p-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-lg border border-purple-500">
                    <div className="flex items-start space-x-3 mb-4">
                      <Sparkles className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="text-xl font-bold mb-2">Based on your focus on {getIdentityMessage().focus} for {getIdentityMessage().location}, I have pre-configured your optimal path.</h3>
                        <p className="text-gray-300">
                          Here's what I learned about your needs:
                        </p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-sm text-gray-400 mb-1">Environment</div>
                        <div className="font-semibold">
                          {preferences.location === "family" && "Family Game Room"}
                          {preferences.location === "professional" && "Home Office / Man Cave"}
                          {preferences.location === "commercial" && "Commercial Space"}
                        </div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-sm text-gray-400 mb-1">Cabinet Size</div>
                        <div className="font-semibold">
                          {preferences.playerCount === "2-player" && "2-Player Compact"}
                          {preferences.playerCount === "4-player" && "4-Player Full-Scale"}
                        </div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-sm text-gray-400 mb-1">Software Approach</div>
                        <div className="font-semibold">
                          {preferences.softwarePreference === "set-and-forget" && "Set-and-Forget"}
                          {preferences.softwarePreference === "deep-customization" && "Deep Customization"}
                        </div>
                      </div>
                      <div className="p-4 bg-gray-800/50 rounded-lg">
                        <div className="text-sm text-gray-400 mb-1">Experience Level</div>
                        <div className="font-semibold">
                          {preferences.experienceLevel === "first-build" && "First Build"}
                          {preferences.experienceLevel === "experienced" && "Experienced Maker"}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30">
                      <p className="text-sm text-gray-300">
                        <strong className="text-purple-400">Good news:</strong> Your configuration is designed to grow with you. You can expand these features or upgrade your software layer later.
                      </p>
                    </div>
                  </div>

                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    className="w-full border-purple-500 text-purple-400 hover:bg-purple-900/20"
                  >
                    Edit My Answers
                  </Button>
                </div>
              )}

              {/* Step 6: Component Fine-Tuning (Conversationally Narrowed) */}
              {step === 6 && (
                <div className="space-y-6">
                  <div className="p-4 bg-gray-800/50 rounded-lg border border-purple-500/30">
                    <p className="text-sm text-gray-300">
                      Based on your preferences, I've pre-selected the optimal components. Feel free to adjust anything below.
                    </p>
                  </div>

                  {/* Cabinet Type */}
                  <div>
                    <Label className="text-lg font-semibold mb-3 block">Cabinet Type</Label>
                    <RadioGroup
                      value={config.cabinetType}
                      onValueChange={(value) =>
                        setConfig({ ...config, cabinetType: value as "2-player" | "4-player" })
                      }
                    >
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                          <RadioGroupItem value="2-player" id="2-player-config" />
                          <Label htmlFor="2-player-config" className="flex-1 cursor-pointer">
                            <div className="font-bold">2-Player Cabinet</div>
                            <div className="text-sm text-gray-400">32" display, compact design</div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                          <RadioGroupItem value="4-player" id="4-player-config" />
                          <Label htmlFor="4-player-config" className="flex-1 cursor-pointer">
                            <div className="font-bold">4-Player Cabinet</div>
                            <div className="text-sm text-gray-400">43" 4K display, party-ready</div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Button Type */}
                  <div>
                    <Label className="text-lg font-semibold mb-3 block">Button Type</Label>
                    <RadioGroup
                      value={config.buttonType}
                      onValueChange={(value) =>
                        setConfig({ ...config, buttonType: value as "standard" | "led" })
                      }
                    >
                      <div className="space-y-3">
                        <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                          <RadioGroupItem value="standard" id="standard-buttons" />
                          <Label htmlFor="standard-buttons" className="flex-1 cursor-pointer">
                            <div className="font-bold">Standard Buttons</div>
                            <div className="text-sm text-gray-400">Classic arcade feel</div>
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2 p-4 border border-gray-700 rounded-lg hover:border-purple-500 cursor-pointer">
                          <RadioGroupItem value="led" id="led-buttons" />
                          <Label htmlFor="led-buttons" className="flex-1 cursor-pointer">
                            <div className="font-bold">LED Light-Up Buttons</div>
                            <div className="text-sm text-gray-400">Illuminated, customizable colors</div>
                          </Label>
                        </div>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Add-ons */}
                  <div>
                    <Label className="text-lg font-semibold mb-3 block">Add-ons</Label>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-4 border border-gray-700 rounded-lg">
                        <Checkbox
                          id="custom-artwork"
                          checked={config.hasCustomArtwork}
                          onCheckedChange={(checked) =>
                            setConfig({ ...config, hasCustomArtwork: checked as boolean })
                          }
                        />
                        <Label htmlFor="custom-artwork" className="flex-1 cursor-pointer">
                          <div className="font-bold">Custom Artwork</div>
                          <div className="text-sm text-gray-400">Personalized vinyl graphics</div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border border-gray-700 rounded-lg">
                        <Checkbox
                          id="light-guns"
                          checked={config.hasLightGuns}
                          onCheckedChange={(checked) =>
                            setConfig({ ...config, hasLightGuns: checked as boolean })
                          }
                        />
                        <Label htmlFor="light-guns" className="flex-1 cursor-pointer">
                          <div className="font-bold">Light Gun System</div>
                          <div className="text-sm text-gray-400">For shooter games</div>
                        </Label>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border border-gray-700 rounded-lg">
                        <Checkbox
                          id="rgb-trackball"
                          checked={config.hasRgbTrackball}
                          onCheckedChange={(checked) =>
                            setConfig({ ...config, hasRgbTrackball: checked as boolean })
                          }
                        />
                        <Label htmlFor="rgb-trackball" className="flex-1 cursor-pointer">
                          <div className="font-bold">RGB Trackball</div>
                          <div className="text-sm text-gray-400">Illuminated trackball</div>
                        </Label>
                      </div>
                    </div>
                  </div>

                  {/* Artwork Notes */}
                  {config.hasCustomArtwork && (
                    <div>
                      <Label htmlFor="artwork-notes" className="text-lg font-semibold mb-3 block">
                        Artwork Ideas (Optional)
                      </Label>
                      <Textarea
                        id="artwork-notes"
                        placeholder="Describe your artwork vision..."
                        value={config.artworkNotes}
                        onChange={(e) => setConfig({ ...config, artworkNotes: e.target.value })}
                        className="min-h-[100px] bg-gray-800 border-gray-700"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Step 7: Power of Three Final Presentation */}
              {step === 7 && (
                <div className="space-y-6">
                  <div className="p-4 bg-gray-800/50 rounded-lg border border-purple-500/30 mb-6">
                    <p className="text-sm text-gray-300">
                      Based on your configuration, here are three tiers to choose from. Most builders choose the <strong className="text-purple-400">Balanced</strong> tier.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Essential Tier */}
                    <div className="p-6 border border-gray-700 rounded-lg hover:border-purple-500 transition-all">
                      <div className="text-center mb-4">
                        <h3 className="text-xl font-bold mb-2">Essential</h3>
                        <div className="text-3xl font-bold text-purple-400 mb-1">
                          ${(pricing.total * 0.85).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-400">Core features</div>
                      </div>
                      <ul className="space-y-2 text-sm mb-6">
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Standard components</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Basic artwork</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>1-year warranty</span>
                        </li>
                      </ul>
                      <Button
                        onClick={handleAddToCart}
                        variant="outline"
                        className="w-full border-purple-500 text-purple-400 hover:bg-purple-900/20"
                      >
                        Select Essential
                      </Button>
                    </div>

                    {/* Balanced Tier (MOST POPULAR) */}
                    <div className="p-6 border-2 border-purple-500 rounded-lg relative bg-purple-900/10">
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                          MOST POPULAR
                        </span>
                      </div>
                      <div className="text-center mb-4 mt-2">
                        <h3 className="text-xl font-bold mb-2">Balanced</h3>
                        <div className="text-3xl font-bold text-purple-400 mb-1">
                          ${pricing.total.toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-400">Your configuration</div>
                      </div>
                      <div className="text-xs text-center text-purple-400 mb-4">
                        Joined by 80% of home builders
                      </div>
                      <ul className="space-y-2 text-sm mb-6">
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Premium components</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Custom artwork</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>All selected add-ons</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>1-year warranty</span>
                        </li>
                      </ul>
                      <Button
                        onClick={handleAddToCart}
                        className="w-full bg-purple-600 hover:bg-purple-700"
                      >
                        Select Balanced
                      </Button>
                    </div>

                    {/* Showcase Tier */}
                    <div className="p-6 border border-gray-700 rounded-lg hover:border-purple-500 transition-all">
                      <div className="text-center mb-4">
                        <h3 className="text-xl font-bold mb-2">Showcase</h3>
                        <div className="text-3xl font-bold text-purple-400 mb-1">
                          ${(pricing.total * 1.25).toLocaleString()}
                        </div>
                        <div className="text-sm text-gray-400">Premium experience</div>
                      </div>
                      <ul className="space-y-2 text-sm mb-6">
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Top-tier components</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Professional artwork</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>All add-ons included</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Extended 2-year warranty</span>
                        </li>
                        <li className="flex items-start">
                          <Check className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                          <span>Priority support</span>
                        </li>
                      </ul>
                      <Button
                        onClick={handleAddToCart}
                        variant="outline"
                        className="w-full border-purple-500 text-purple-400 hover:bg-purple-900/20"
                      >
                        Select Showcase
                      </Button>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-purple-900/20 rounded-lg border border-purple-500/30 text-center">
                    <p className="text-sm text-gray-300">
                      <strong className="text-purple-400">Remember:</strong> Your configuration is designed to grow with you. You can expand features or upgrade later.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t border-gray-700">
                {step > 1 && step < 7 && (
                  <Button
                    onClick={handleBack}
                    variant="outline"
                    className="border-gray-600 text-gray-300 hover:bg-gray-800"
                  >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                )}
                {step < 7 && (
                  <Button
                    onClick={handleNext}
                    disabled={!canProceed()}
                    className="ml-auto bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {step === 4 ? "See My Recommendations" : "Continue"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Price Summary Sidebar */}
        <div className="lg:col-span-1">
          <Card className="bg-gray-900 border-purple-600 sticky top-4">
            <CardHeader>
              <CardTitle className="text-xl text-purple-400">Configuration Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {step >= 5 && (
                <>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Base Cabinet</span>
                      <span className="font-semibold">${pricing.basePrice.toLocaleString()}</span>
                    </div>
                    {config.hasCustomArtwork && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Custom Artwork</span>
                        <span className="font-semibold">+${PRICING.customArtwork.toLocaleString()}</span>
                      </div>
                    )}
                    {config.hasLightGuns && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Light Gun System</span>
                        <span className="font-semibold">+${PRICING.lightGuns.toLocaleString()}</span>
                      </div>
                    )}
                    {config.hasRgbTrackball && (
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">RGB Trackball</span>
                        <span className="font-semibold">+${PRICING.rgbTrackball.toLocaleString()}</span>
                      </div>
                    )}
                  </div>
                  <div className="border-t border-gray-700 pt-4">
                    <div className="flex justify-between text-lg font-bold">
                      <span>Estimated Total</span>
                      <span className="text-purple-400">${pricing.total.toLocaleString()}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-2">
                      Final price confirmed after consultation
                    </p>
                  </div>
                </>
              )}
              {step < 5 && (
                <div className="text-center text-gray-400 py-8">
                  <p className="text-sm">Complete the questionnaire to see your personalized pricing</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
