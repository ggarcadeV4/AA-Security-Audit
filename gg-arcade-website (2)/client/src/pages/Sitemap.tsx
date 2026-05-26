import { useEffect } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { setPageMeta } from "@/lib/meta";

export default function Sitemap() {
  useEffect(() => {
    setPageMeta({
      title: "Site Map - G&G Arcade | Custom Arcade Cabinets",
      description: "Complete site map of G&G Arcade's custom arcade cabinet services, emulation guides, blog posts, and resources. Find everything you need to build your dream retro gaming machine.",
      canonicalUrl: "https://ggarcadeai.com/sitemap"
    });
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <div className="container mx-auto px-4 py-16 max-w-5xl">
        <h1 className="text-4xl font-bold mb-4">Site Map</h1>
        <p className="text-lg text-muted-foreground mb-12">
          Complete guide to G&G Arcade's custom arcade cabinet services, resources, and knowledge base.
        </p>

        {/* Main Services */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-primary">Main Services</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/" className="text-primary hover:underline">
                  Home - The Ultimate Arcade Cabinet
                </Link>
              </h3>
              <p className="text-muted-foreground">
                G&G Arcade builds fully-loaded custom arcade cabinets with zero compromises. Every cabinet includes premium components: 32GB RAM, 4TB SSD, LED buttons, light guns, RGB trackball, and Arcade Assistant AI software. Starting at $7,000 with free shipping. Handcrafted with modern technology since 2021.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/configure" className="text-primary hover:underline">
                  Build Your Cabinet - Interactive Configurator
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Design your perfect arcade cabinet through our guided 4-question preference checklist. Choose your placement (family room, office, commercial), player configuration (2-player or 4-player), aesthetic era (80s, 90s, or mixed), and delivery option (white-glove setup or threshold delivery). Get a personalized quote based on your preferences.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/services" className="text-primary hover:underline">
                  Services - Custom Arcade Solutions
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Complete arcade cabinet services including custom builds, hardware upgrades, software configuration, and ongoing support. We offer personalized consultations, custom artwork design, component selection guidance, and Arcade Assistant AI integration. Free shipping on all orders. Business rule: We only service cabinets we originally built.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/gallery" className="text-primary hover:underline">
                  Gallery - Completed Projects
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Browse our portfolio of custom arcade cabinets built for homes, offices, and commercial spaces. See examples of 2-player and 4-player configurations, custom artwork designs, LED lighting setups, and various cabinet styles from classic 80s aesthetics to modern gaming setups.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/videos" className="text-primary hover:underline">
                  Videos - Build Guides & Demos
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Watch detailed video guides covering arcade cabinet builds, LEDBlinky lighting setup, Launchbox configuration, Arcade Assistant AI demonstrations, and emulator tutorials. Learn how to use ROM filenames, keyboard modes, and automated lighting systems for your arcade cabinet.
              </p>
            </div>
          </div>
        </section>

        {/* Emulation Guides */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-primary">Emulation Guides</h2>
          <p className="text-muted-foreground mb-4">
            Comprehensive knowledge base for arcade emulation. These guides provide technical details for configuring emulators, understanding ROM requirements, setting up controllers, and optimizing performance. Designed to help both beginners and advanced users get the most out of their arcade cabinets.
          </p>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/emulation-guides/mame" className="text-primary hover:underline">
                  MAME (Multiple Arcade Machine Emulator)
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Complete guide to MAME, the most comprehensive arcade emulator. Covers ROM management, BIOS requirements, controller configuration, video settings, and performance optimization. Learn about ROM sets (split, merged, non-merged), CHD files, and how to configure controls for thousands of arcade games from the 1970s through 2000s.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/emulation-guides/retroarch" className="text-primary hover:underline">
                  RetroArch - Universal Emulation Frontend
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Master RetroArch, the all-in-one emulation platform. Detailed coverage of core installation, shader configuration, input mapping, save states, and netplay setup. Learn how to use RetroArch to emulate arcade games, console games, and handheld systems through a unified interface with advanced features like rewind, fast-forward, and achievement tracking.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/emulation-guides/duckstation" className="text-primary hover:underline">
                  DuckStation - PlayStation 1 Emulator
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Complete DuckStation setup guide for PlayStation 1 emulation. Covers BIOS configuration, disc image formats (BIN/CUE, CHD), texture enhancement, widescreen patches, and controller mapping. Learn how to achieve optimal PS1 emulation with upscaling, texture filtering, and PGXP geometry correction for arcade-style PlayStation games.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/emulation-guides/dolphin" className="text-primary hover:underline">
                  Dolphin - GameCube & Wii Emulator
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Comprehensive Dolphin emulator guide for GameCube and Wii games. Detailed instructions for graphics configuration, controller setup (including Wii remotes), texture packs, and performance optimization. Learn how to run GameCube and Wii arcade-style games at higher resolutions with enhanced graphics and custom textures.
              </p>
            </div>
          </div>
        </section>

        {/* Blog & Resources */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-primary">Blog & Resources</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/blog" className="text-primary hover:underline">
                  Blog - Arcade Gaming Insights
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Articles covering arcade cabinet building, retro gaming culture, emulation technology, and industry trends. Topics include smart arcade cabinets, AI integration, gaming rights, and the future of retro gaming. Published weekly with in-depth technical and cultural analysis.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/arcade-assistant" className="text-primary hover:underline">
                  Arcade Assistant - AI-Powered Cabinet Management
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Learn about Arcade Assistant, our proprietary AI software included with every cabinet. Features 9 specialized AI personalities for game recommendations, technical support, emulator configuration, and cabinet management. Includes voice control, automatic controller configuration, and intelligent game launching.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/free-guide" className="text-primary hover:underline">
                  Free Guide - Build Your Own Arcade Cabinet
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Downloadable PDF guide covering the complete arcade cabinet building process. Includes component selection, woodworking basics, electrical wiring, monitor installation, control panel design, and software setup. Perfect for DIY enthusiasts who want to understand the full build process before purchasing a custom cabinet.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/faq" className="text-primary hover:underline">
                  FAQ - Frequently Asked Questions
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Answers to common questions about custom arcade cabinets, shipping, pricing, customization options, software configuration, and ongoing support. Covers topics like cabinet dimensions, power requirements, upgrade options, and warranty information.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/contact" className="text-primary hover:underline">
                  Contact - Get in Touch
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Contact G&G Arcade for custom quotes, technical support, or general inquiries. Email: greg@arcadessistant.com | Phone: (434) 202-4302. Located in Virginia, USA. We respond to all inquiries within 24 hours.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-2">
                <Link href="/track-order" className="text-primary hover:underline">
                  Track Your Order
                </Link>
              </h3>
              <p className="text-muted-foreground">
                Track the build progress of your custom arcade cabinet. View real-time updates on woodworking, component installation, software configuration, and shipping status. Receive photo updates throughout the build process.
              </p>
            </div>
          </div>
        </section>

        {/* Technical Information */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-primary">Technical Specifications</h2>
          <div className="prose prose-invert max-w-none">
            <h3>Standard Cabinet Specifications</h3>
            <ul>
              <li><strong>Computer:</strong> B-Link Mini PC with 32GB RAM, 4TB SSD, Intel processor</li>
              <li><strong>Display:</strong> 32" HD monitor (2-player) or 43" HD monitor (4-player)</li>
              <li><strong>Controls:</strong> Sanwa-style joysticks and buttons with LED lighting</li>
              <li><strong>Audio:</strong> Built-in stereo speakers with subwoofer</li>
              <li><strong>Additional:</strong> Light gun system, RGB trackball, coin door (optional)</li>
              <li><strong>Software:</strong> Windows 11, Launchbox, RetroArch, MAME, Arcade Assistant AI</li>
              <li><strong>Dimensions:</strong> Varies by configuration (2-player compact or 4-player full-size)</li>
              <li><strong>Power:</strong> Standard 110V AC power, UL-certified components</li>
              <li><strong>Warranty:</strong> 1-year parts and labor, lifetime technical support</li>
            </ul>

            <h3>Customization Options</h3>
            <ul>
              <li>Custom artwork and vinyl wraps</li>
              <li>LED button colors and patterns</li>
              <li>Cabinet finish (black, white, wood grain)</li>
              <li>Control panel layout</li>
              <li>Additional peripherals (steering wheel, flight stick)</li>
              <li>Software configuration and game selection</li>
            </ul>
          </div>
        </section>

        {/* Footer */}
        <section className="pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground">
            <strong>About G&G Arcade:</strong> Founded in 2021, G&G Arcade specializes in handcrafted custom arcade cabinets that combine classic arcade aesthetics with modern technology. Every cabinet is built to order with premium components and includes our proprietary Arcade Assistant AI software. We serve customers across the United States with free shipping and white-glove delivery options.
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            <strong>Contact:</strong> greg@arcadessistant.com | (434) 202-4302 | Virginia, USA
          </p>
          <p className="text-sm text-muted-foreground mt-4">
            <strong>Social Media:</strong> <a href="https://www.facebook.com/gandgarcade" className="text-primary hover:underline">Facebook</a> | <a href="https://www.youtube.com/@gandgarcade" className="text-primary hover:underline">YouTube</a> | <a href="https://www.instagram.com/gandgarcade" className="text-primary hover:underline">Instagram</a> | <a href="https://twitter.com/gandgarcade" className="text-primary hover:underline">Twitter</a>
          </p>
        </section>
      </div>
    </div>
  );
}
