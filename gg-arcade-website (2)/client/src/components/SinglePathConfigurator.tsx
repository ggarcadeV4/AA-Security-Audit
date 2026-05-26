import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";

type PlacementType = "family-room" | "office" | "commercial" | null;
type SocialType = "4-player" | "2-player" | null;
type AestheticType = "80s" | "90s" | "everything" | null;
type DeliveryType = "white-glove" | "threshold" | null;

export default function SinglePathConfigurator() {
  const [step, setStep] = useState(1);
  const [placement, setPlacement] = useState<PlacementType>(null);
  const [social, setSocial] = useState<SocialType>(null);
  const [aesthetic, setAesthetic] = useState<AestheticType>(null);
  const [delivery, setDelivery] = useState<DeliveryType>(null);

  const handlePlacementSelect = (type: PlacementType) => {
    setPlacement(type);
  };

  const handleSocialSelect = (type: SocialType) => {
    setSocial(type);
  };

  const handleAestheticSelect = (type: AestheticType) => {
    setAesthetic(type);
  };

  const handleDeliverySelect = (type: DeliveryType) => {
    setDelivery(type);
  };

  const getPlacementLabel = () => {
    if (placement === "family-room") return "Family Room";
    if (placement === "office") return "Office";
    if (placement === "commercial") return "Commercial Location";
    return "";
  };

  const getSocialLabel = () => {
    if (social === "4-player") return "4-Player Social Hub";
    if (social === "2-player") return "2-Player Classic Duel";
    return "";
  };

  const getAestheticLabel = () => {
    if (aesthetic === "80s") return "80s Arcade Classics";
    if (aesthetic === "90s") return "90s Console Golden Age";
    if (aesthetic === "everything") return "A Bit of Everything";
    return "";
  };

  const getDeliveryLabel = () => {
    if (delivery === "white-glove") return "White-Glove Setup";
    if (delivery === "threshold") return "Threshold Delivery";
    return "";
  };

  // Step 1: Placement Identity
  if (step === 1) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">1</div>
              <div className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center text-muted-foreground font-bold">2</div>
              <div className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center text-muted-foreground font-bold">3</div>
              <div className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center text-muted-foreground font-bold">4</div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary">Where is your arcade's permanent home?</h2>
            <p className="text-center text-muted-foreground">This helps us understand your space and setup needs</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={() => handlePlacementSelect("family-room")}
              className={`p-8 rounded-lg border-2 transition-all ${
                placement === "family-room"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🏠</div>
                <h3 className="text-xl font-bold mb-2 text-primary">Family Room</h3>
                <p className="text-sm text-muted-foreground">Living space shared with family</p>
              </div>
            </button>

            <button
              onClick={() => handlePlacementSelect("office")}
              className={`p-8 rounded-lg border-2 transition-all ${
                placement === "office"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold mb-2 text-primary">Office</h3>
                <p className="text-sm text-muted-foreground">Dedicated game room or personal space</p>
              </div>
            </button>

            <button
              onClick={() => handlePlacementSelect("commercial")}
              className={`p-8 rounded-lg border-2 transition-all ${
                placement === "commercial"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🏢</div>
                <h3 className="text-xl font-bold mb-2 text-primary">Commercial</h3>
                <p className="text-sm text-muted-foreground">Venue, bar, or business location</p>
              </div>
            </button>
          </div>

          <div className="flex justify-between">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
            <Button
              onClick={() => setStep(2)}
              disabled={!placement}
              className="bg-primary hover:bg-primary/90"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Social Logic
  if (step === 2) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold"><Check className="w-6 h-6" /></div>
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">2</div>
              <div className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center text-muted-foreground font-bold">3</div>
              <div className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center text-muted-foreground font-bold">4</div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary">How do you plan to play?</h2>
            <p className="text-center text-muted-foreground">Choose the experience that matches your vision</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <button
              onClick={() => handleSocialSelect("4-player")}
              className={`p-8 rounded-lg border-2 transition-all ${
                social === "4-player"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">👥👥</div>
                <h3 className="text-xl font-bold mb-2 text-primary">4-Player Social Hub</h3>
                <p className="text-sm text-muted-foreground mb-4">Perfect for parties, family game nights, and group entertainment</p>
                <ul className="text-left text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>43" 4K display for group viewing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Four player controls</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Party games pre-configured</span>
                  </li>
                </ul>
              </div>
            </button>

            <button
              onClick={() => handleSocialSelect("2-player")}
              className={`p-8 rounded-lg border-2 transition-all ${
                social === "2-player"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">👥</div>
                <h3 className="text-xl font-bold mb-2 text-primary">2-Player Classic Duel</h3>
                <p className="text-sm text-muted-foreground mb-4">Authentic arcade experience for solo play and head-to-head battles</p>
                <ul className="text-left text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>32" display, perfect viewing distance</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Compact design fits anywhere</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Classic arcade layout</span>
                  </li>
                </ul>
              </div>
            </button>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
            <Button
              onClick={() => setStep(3)}
              disabled={!social}
              className="bg-primary hover:bg-primary/90"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Step 3: Aesthetic Signature
  if (step === 3) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold"><Check className="w-6 h-6" /></div>
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold"><Check className="w-6 h-6" /></div>
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">3</div>
              <div className="w-12 h-12 rounded-full bg-card border-2 border-border flex items-center justify-center text-muted-foreground font-bold">4</div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary">What era hits hardest?</h2>
            <p className="text-center text-muted-foreground">This guides your custom artwork and game selection</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={() => handleAestheticSelect("80s")}
              className={`p-8 rounded-lg border-2 transition-all ${
                aesthetic === "80s"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🕹️</div>
                <h3 className="text-xl font-bold mb-2 text-primary">80s Arcade Classics</h3>
                <p className="text-sm text-muted-foreground">Pac-Man, Donkey Kong, Galaga era</p>
              </div>
            </button>

            <button
              onClick={() => handleAestheticSelect("90s")}
              className={`p-8 rounded-lg border-2 transition-all ${
                aesthetic === "90s"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🎮</div>
                <h3 className="text-xl font-bold mb-2 text-primary">90s Console Golden Age</h3>
                <p className="text-sm text-muted-foreground">Street Fighter, Mortal Kombat, Neo Geo</p>
              </div>
            </button>

            <button
              onClick={() => handleAestheticSelect("everything")}
              className={`p-8 rounded-lg border-2 transition-all ${
                aesthetic === "everything"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-xl font-bold mb-2 text-primary">A Bit of Everything</h3>
                <p className="text-sm text-muted-foreground">Mix of classic and modern favorites</p>
              </div>
            </button>
          </div>

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(2)}>Back</Button>
            <Button
              onClick={() => setStep(4)}
              disabled={!aesthetic}
              className="bg-primary hover:bg-primary/90"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Step 4: Delivery Choice + Summary
  if (step === 4) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container max-w-4xl">
          <div className="mb-8">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold"><Check className="w-6 h-6" /></div>
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold"><Check className="w-6 h-6" /></div>
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold"><Check className="w-6 h-6" /></div>
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-white font-bold">4</div>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-primary">Choose your delivery option</h2>
            <p className="text-center text-muted-foreground">How would you like your cabinet delivered?</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <button
              onClick={() => handleDeliverySelect("white-glove")}
              className={`p-8 rounded-lg border-2 transition-all ${
                delivery === "white-glove"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">🚚</div>
                <h3 className="text-xl font-bold mb-2 text-primary">White-Glove Setup</h3>
                <p className="text-sm text-muted-foreground mb-4">We deliver, unpack, set up, and test everything</p>
                <ul className="text-left text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Professional delivery team</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Complete setup and testing</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Ready to play immediately</span>
                  </li>
                </ul>
              </div>
            </button>

            <button
              onClick={() => handleDeliverySelect("threshold")}
              className={`p-8 rounded-lg border-2 transition-all ${
                delivery === "threshold"
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-border bg-card hover:border-purple-400"
              }`}
            >
              <div className="text-center">
                <div className="text-4xl mb-4">📦</div>
                <h3 className="text-xl font-bold mb-2 text-primary">Threshold Delivery</h3>
                <p className="text-sm text-muted-foreground mb-4">Delivered to your doorstep, you handle setup</p>
                <ul className="text-left text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Lower delivery cost</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Detailed setup guide included</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">✓</span>
                    <span>Remote support available</span>
                  </li>
                </ul>
              </div>
            </button>
          </div>

          {delivery && (
            <div className="bg-card border-2 border-purple-500 rounded-lg p-8 mb-8" style={{ boxShadow: '0 0 40px rgba(168, 85, 247, 0.3)' }}>
              <h3 className="text-2xl font-bold mb-4 text-center text-primary">Your Ultimate Build</h3>
              <p className="text-center text-muted-foreground mb-6">
                Since you want a <span className="text-purple-400 font-semibold">{getSocialLabel()}</span> for a <span className="text-purple-400 font-semibold">{getPlacementLabel()}</span>, we have pre-configured your Ultimate Cabinet.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6 text-sm">
                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="text-muted-foreground mb-1">Location</div>
                  <div className="font-semibold text-primary">{getPlacementLabel()}</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="text-muted-foreground mb-1">Configuration</div>
                  <div className="font-semibold text-primary">{getSocialLabel()}</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="text-muted-foreground mb-1">Aesthetic Era</div>
                  <div className="font-semibold text-primary">{getAestheticLabel()}</div>
                </div>
                <div className="bg-background/50 p-4 rounded-lg">
                  <div className="text-muted-foreground mb-1">Delivery</div>
                  <div className="font-semibold text-primary">{getDeliveryLabel()}</div>
                </div>
              </div>

              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-white mb-2">$7,000</div>
                <p className="text-sm text-purple-400 font-semibold">Fully loaded. Everything included.</p>
              </div>

              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground text-center">
                  <span className="text-purple-400 font-semibold">Good news:</span> Your configuration is designed to grow with you. You are never locked in.
                </p>
              </div>

              <Link href="/contact">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg py-6">
                  Request Your Quote
                </Button>
              </Link>
            </div>
          )}

          <div className="flex justify-between">
            <Button variant="outline" onClick={() => setStep(3)}>Back</Button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
