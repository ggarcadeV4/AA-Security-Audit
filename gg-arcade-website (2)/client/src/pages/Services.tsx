import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Building2, Gamepad2, ArrowRight, Shield } from "lucide-react";
import Navigation from "@/components/Navigation";
import { useEffect } from "react";
import { setCanonicalUrl } from "@/lib/seo";

export default function Services() {
  useEffect(() => {
    document.title = "Our Services | Custom Arcade Cabinet Services | GuseEffect(() => {G Arcade";
    setCanonicalUrl('https://ggarcadeai.com/services');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-card/30">
        <div className="container">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-primary">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              From custom builds to commercial installations, we bring your arcade vision to life.
            </p>
          </div>
        </div>
      </section>

      {/* Custom Cabinet Builds */}
      <section className="py-16 bg-card/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Gamepad2 className="w-16 h-16 mb-6 text-primary" style={{ filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.5))' }} />
                <h2 className="text-4xl font-bold mb-4 text-primary">Custom Cabinet Builds</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Build your dream arcade cabinet from the ground up. Choose from 2-player or 4-player configurations, select your components, customize your artwork, and create a one-of-a-kind gaming machine.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Premium Components</h3>
                      <p className="text-muted-foreground">B-Link Mini PC (32GB RAM, 4TB SSD), LED buttons, high-quality joysticks, light-guns, trackballs</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Custom Artwork</h3>
                      <p className="text-muted-foreground">Personalized vinyl graphics, custom color schemes, themed designs featuring your favorite games</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Smart Features Included</h3>
                      <p className="text-muted-foreground">Arcade Assistant software for game launching, controller setup, LED effects, and high score tracking</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">4-6 Week Timeline</h3>
                      <p className="text-muted-foreground">From consultation to delivery, your custom cabinet is built with care and precision</p>
                    </div>
                  </div>
                </div>
                <Link href="/configure">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    <Gamepad2 className="w-5 h-5 mr-2" />
                    Build Your Cabinet
                  </Button>
                </Link>
              </div>
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">What You Get</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> 2-player or 4-player configuration
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Professional MDF construction
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Custom vinyl artwork
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> LED buttons & quality joysticks
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Light-gun support
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Trackball option
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> B-Link Mini PC (32GB/4TB)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Arcade Assistant software
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Arcade Assistant Network access
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> 1-year limited warranty (craftsmanship & installed hardware)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> White-glove delivery & setup
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Warranty & Support */}
      <section className="py-16 bg-gradient-to-b from-background to-card/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Warranty Coverage</h3>
                <p className="text-muted-foreground mb-6">
                  Every G&G Arcade cabinet is built to last and backed by a 1-year limited warranty covering our craftsmanship and the hardware we install. Full warranty details are provided in our written warranty policy.
                </p>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span><strong className="text-foreground">Hardware:</strong> Component replacement for manufacturing defects (computer, display, buttons, joysticks, wiring)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span><strong className="text-foreground">Software:</strong> Core Arcade Assistant support provided under our Software Support Policy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span><strong className="text-foreground">Cabinet Structure:</strong> Workmanship defects in cabinet body, control panel, and structural components</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">✓</span>
                    <span><strong className="text-foreground">Artwork:</strong> Peeling, fading, or defects in applied graphics under normal use</span>
                  </li>
                </ul>
                <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">Note:</strong> Warranty covers our craftsmanship and hardware installed by G&G Arcade. It does not cover physical damage from misuse, unauthorized modifications, or third-party software. Full terms in our written warranty policy.
                  </p>
                </div>
              </div>
              <div>
                <Shield className="w-16 h-16 mb-6 text-primary" style={{ filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.5))' }} />
                <h2 className="text-4xl font-bold mb-4 text-primary">Warranty & Support</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  We stand behind every cabinet we build. Your investment is protected with a 1-year limited warranty on our craftsmanship and installed hardware, plus ongoing support.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">1-Year Limited Warranty</h3>
                      <p className="text-muted-foreground">Covers our craftsmanship and the hardware we install—peace of mind included. Full details in our written warranty policy.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Arcade Assistant Included</h3>
                      <p className="text-muted-foreground">Included for the life of the cabinet for the original purchaser. Core software support and updates provided under our Software Support Policy.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Component Replacement</h3>
                      <p className="text-muted-foreground">If a part fails within warranty, we replace that specific component—no hassle, no runaround</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Lifetime Support</h3>
                      <p className="text-muted-foreground">Even after warranty expires, we're here to help with troubleshooting and technical guidance</p>
                    </div>
                  </div>
                </div>
                <Link href="/faq">
                  <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    View Warranty FAQ
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Commercial Solutions */}
      <section className="py-16 bg-card/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Building2 className="w-16 h-16 mb-6 text-primary" style={{ filter: 'drop-shadow(0 0 20px rgba(168, 85, 247, 0.5))' }} />
                <h2 className="text-4xl font-bold mb-4 text-primary">Commercial Solutions</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Elevate your business with custom arcade cabinets designed for high-traffic commercial environments. Perfect for bars, restaurants, game rooms, and entertainment venues.
                </p>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Durable Construction</h3>
                      <p className="text-muted-foreground">Built to withstand heavy use in commercial settings with reinforced components and professional-grade materials</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Custom Branding</h3>
                      <p className="text-muted-foreground">Showcase your business with custom artwork featuring your logo, colors, and branding elements</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Installation Service</h3>
                      <p className="text-muted-foreground">Full installation included within 50 miles of Lynchburg, VA. White-glove installation available beyond 50 miles (case-by-case basis)</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ArrowRight className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-bold text-foreground">Volume Pricing</h3>
                      <p className="text-muted-foreground">Special pricing available for multiple cabinet orders and venue partnerships</p>
                    </div>
                  </div>
                </div>
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    <Building2 className="w-5 h-5 mr-2" />
                    Contact for Commercial Pricing
                  </Button>
                </Link>
              </div>
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-2xl font-bold mb-4 text-primary">Ideal For</h3>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Bars & Breweries
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Restaurants & Diners
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Game Rooms & Arcades
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Entertainment Venues
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Hotels & Resorts
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Corporate Break Rooms
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-primary">✓</span> Community Centers
                  </li>
                </ul>
                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground">
                    <strong className="text-foreground">New to commercial arcade installations?</strong> We'll guide you through the entire process, from selecting the right configuration to installation and staff training.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="container max-w-4xl">
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Whether you're building a custom cabinet or exploring commercial options, we're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6">
                  Request a Quote
                </Button>
              </Link>
              <Link href="/faq">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6">
                  View FAQ
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src="/gg-arcade-logo.png" alt="G&G Arcade" className="h-10 w-10" />
                <span className="text-xl font-bold text-primary">G&G ARCADE</span>
              </div>
              <p className="text-muted-foreground">
                Custom arcade cabinets handcrafted with passion and precision.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-primary">Quick Links</h4>
              <div className="space-y-2">
                <div><Link href="/configure" className="text-muted-foreground hover:text-primary transition-colors">Build Cabinet</Link></div>
                <div><Link href="/gallery" className="text-muted-foreground hover:text-primary transition-colors">Gallery</Link></div>
                <div><Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors">FAQ</Link></div>
                <div><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-primary">Contact Us</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>📧 <a href="mailto:greg@arcadessistant.com" className="hover:text-primary transition-colors">greg@arcadessistant.com</a></p>
                <p>📞 <a href="tel:+14342786393" className="hover:text-primary transition-colors">(434) 278-6393</a></p>
                <p className="text-sm">Response time: Within 48 hours</p>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground text-sm">
            <p>© 2026 G&G Arcade. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
