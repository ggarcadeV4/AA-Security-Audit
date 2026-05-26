import CabinetConfigurator from "@/components/CabinetConfigurator";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { calculatePrice } from "@shared/cabinet";
import type { CabinetConfiguration } from "@shared/cabinet";

export default function Configure() {
  const [, setLocation] = useLocation();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = (config: CabinetConfiguration) => {
    addToCart(config, calculatePrice(config));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation />

      {/* Configurator Section */}
      <section className="py-12">
        <div className="container max-w-6xl">
          <div className="text-center mb-12">
            <Link href="/">
              <Button variant="ghost" className="mb-4 text-muted-foreground hover:text-primary">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary" style={{ textShadow: '0 0 20px rgba(168, 85, 247, 0.5)' }}>
              Build Your Dream Cabinet
            </h1>
            <p className="text-xl text-muted-foreground">
              Select your components and get a custom quote
            </p>
          </div>
          
          <CabinetConfigurator onAddToCart={handleAddToCart} />
        </div>
      </section>
    </div>
  );
}
