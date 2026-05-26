import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Gamepad2, Sparkles, Zap, Shield, Brain, Facebook, Youtube, Instagram, Twitter } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ProductGallery from "@/components/ProductGallery";
import Navigation from "@/components/Navigation";
import NewsletterSignup from "@/components/NewsletterSignup";
import ContactForm from "@/components/ContactForm";
import { generateOrganizationSchema, generateProductSchema, injectJsonLd, setCanonicalUrl } from "@/lib/seo";
import { trackCTAClick } from "@/lib/analytics";

function HeroVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const videos = [
    "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/iUhVcOCduzgyxDUN.mp4",
    "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/sMdRVYDfeQLoeIVw.MP4"
  ];
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleVideoEnd = () => {
      setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % videos.length);
    };

    video.addEventListener('ended', handleVideoEnd);
    return () => video.removeEventListener('ended', handleVideoEnd);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.load();
      video.play().catch(err => console.log('Video play error:', err));
    }
  }, [currentVideoIndex]);

  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Video Background */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        key={currentVideoIndex}
      >
        <source src={videos[currentVideoIndex]} type="video/mp4" />
      </video>
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6" style={{ 
            color: '#ffffff',
            textShadow: '0 0 30px rgba(0, 0, 0, 0.8), 0 0 10px rgba(168, 85, 247, 0.6), 2px 2px 4px rgba(0, 0, 0, 0.9)',
            WebkitTextStroke: '1px rgba(168, 85, 247, 0.3)'
          }}>
            The Only Arcade Cabinet That Thinks With You.
          </h1>
          <p className="text-xl md:text-2xl mb-8" style={{ color: '#e5e5e5', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.9)' }}>
            Custom-built arcade cabinets with <span style={{ color: '#c084fc' }}>Arcade Assistant</span> — the AI that runs your cabinet, recommends your games, and keeps everything working. Handcrafted since 2021.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/configure">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 min-h-[48px]"
                onClick={() => trackCTAClick('Build Your Cabinet', 'homepage_hero')}
              >
                <Gamepad2 className="w-5 h-5 mr-2" />
                Build Your Cabinet
              </Button>
            </Link>
            <Link href="/gallery">
              <Button 
                size="lg" 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-6 min-h-[48px]"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                View Gallery
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm font-medium" style={{ color: '#a78bfa', textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>Custom cabinets starting at $4,200</p>

        </div>
      </div>
    </section>
  );
}

export default function Home() {
  useEffect(() => {
    // Set unique page title
    document.title = "Custom Arcade Cabinets | G&G Arcade | Handcrafted Retro Gaming Machines";
    
    // Set canonical URL
    setCanonicalUrl('https://ggarcadeai.com/');
    
    // Add Organization schema
    const orgSchema = generateOrganizationSchema({
      name: "G&G Arcade",
      url: "https://ggarcadeai.com",
      description: "Handcrafted custom arcade cabinets with modern technology. Build your dream retro gaming machine with premium components and Arcade Assistant AI.",
      telephone: "(434) 202-4302",
      email: "greg@arcadeassistant.com",
      sameAs: [
        "https://www.facebook.com/gandgarcade",
        "https://www.youtube.com/@gandgarcade",
        "https://www.instagram.com/gandgarcade",
        "https://twitter.com/gandgarcade"
      ]
    });
    injectJsonLd(orgSchema);
    
    // Add Product schema for custom arcade cabinets
    const productSchema = generateProductSchema({
      name: "Custom Arcade Cabinet",
      description: "Handcrafted retro gaming machine with premium components, custom artwork, LED buttons, and Arcade Assistant AI included. Choose from 1-player, 2-player, or 4-player configurations.",
      price: "2500",
      priceCurrency: "USD"
    });
    injectJsonLd(productSchema);
  }, []);
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <Navigation />


      {/* Hero Section */}
      <HeroVideoSection />

      {/* Greg's Story Section */}
      <section className="py-20 bg-gradient-to-b from-card/30 to-background">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Why I Build Arcade Cabinets</h2>
            </div>
            <div className="bg-card border border-border rounded-lg p-8 md:p-12">
              <div className="prose prose-lg prose-invert max-w-none">
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Back in 2016, I built my first arcade cabinet for my two sons. They were young, and I wanted to give them something special—a way to experience the games I grew up with, but built for them. That first cabinet wasn't perfect, but it was <em>ours</em>. And watching them play together, seeing their faces light up... that's when I knew this was something worth doing.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Since then, I've built cabinets for families who want the same thing I wanted: a centerpiece for their game room, something that brings people together. I don't build for collectors or tech enthusiasts who want to tinker endlessly. I build for <strong>non-technical families</strong> who just want it to work—plug it in, turn it on, and play.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Every cabinet I build is handcrafted with care. I use premium components, custom artwork, and software I've designed myself (Arcade Assistant) to make sure everything just works. No complicated setup. No frustration. Just games, memories, and time together.
                </p>
                <p className="text-lg text-gray-300 leading-relaxed mb-0">
                  For me, <strong>the sale is the beginning of the relationship, not the end</strong>. When you buy a cabinet from me, you're not just getting a product—you're getting ongoing support, repairs when you need them, and upgrades as technology evolves. I'm here for the long haul, because I build these cabinets the way I built that first one for my sons: with pride, care, and the belief that they should last for years to come.
                </p>
              </div>
              <div className="mt-8 pt-8 border-t border-border text-center">
                <p className="text-muted-foreground italic">— Greg, Founder of G&G Arcade</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why G&G Arcade Section */}
      <section className="py-16 bg-gradient-to-b from-background to-card/30">
        <div className="container">
          <div className="max-w-5xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">Why G&G Arcade</h2>
            <p className="text-xl text-muted-foreground">
              Premium craftsmanship meets modern technology. Serving arcade enthusiasts since 2021.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6 card-hover bg-card border border-border rounded-lg">
              <Zap className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-xl font-bold mb-2 text-primary">Premium Components</h3>
              <p className="text-muted-foreground">
                High-quality joysticks, LED buttons, light-guns, trackballs, and professional-grade hardware in every build
              </p>
            </div>
            <div className="text-center p-6 card-hover bg-card border border-border rounded-lg">
              <Sparkles className="w-12 h-12 mx-auto mb-4 text-secondary" />
              <h3 className="text-xl font-bold mb-2 text-primary">Custom Artwork</h3>
              <p className="text-muted-foreground">
                Personalized vinyl graphics featuring your favorite games and characters—make it uniquely yours
              </p>
            </div>
            <div className="text-center p-6 card-hover bg-card border border-border rounded-lg">
              <Shield className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-xl font-bold mb-2 text-primary">Built to Last</h3>
              <p className="text-muted-foreground">
                Solid MDF construction with professional finish, backed by a 1-year limited warranty on craftsmanship and installed hardware
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">How It Works</h2>
              <p className="text-xl text-muted-foreground">
                From consultation to delivery, your custom cabinet is built with care in 4-6 weeks.
              </p>
            </div>
            <div className="grid md:grid-cols-4 gap-8">
              {/* Step 1 */}
              <div className="relative text-center">
                <div className="mb-4 relative">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center" style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}>
                    <span className="text-3xl font-bold text-white">1</span>
                  </div>
                  {/* Connector Line */}
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-purple-600 to-purple-800" style={{ opacity: 0.5 }}></div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">Consultation</h3>
                <p className="text-muted-foreground text-sm">
                  Share your vision, choose your configuration (2-player or 4-player), and select components
                </p>
                <div className="mt-3 text-xs text-purple-400 font-semibold">Week 1</div>
              </div>

              {/* Step 2 */}
              <div className="relative text-center">
                <div className="mb-4 relative">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center" style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}>
                    <span className="text-3xl font-bold text-white">2</span>
                  </div>
                  {/* Connector Line */}
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-purple-600 to-purple-800" style={{ opacity: 0.5 }}></div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">Design</h3>
                <p className="text-muted-foreground text-sm">
                  Work with us to create custom artwork, finalize colors, and approve your unique design
                </p>
                <div className="mt-3 text-xs text-purple-400 font-semibold">Week 1-2</div>
              </div>

              {/* Step 3 */}
              <div className="relative text-center">
                <div className="mb-4 relative">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center" style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}>
                    <span className="text-3xl font-bold text-white">3</span>
                  </div>
                  {/* Connector Line */}
                  <div className="hidden md:block absolute top-10 left-[60%] w-full h-0.5 bg-gradient-to-r from-purple-600 to-purple-800" style={{ opacity: 0.5 }}></div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">Build</h3>
                <p className="text-muted-foreground text-sm">
                  Your cabinet is handcrafted with premium components, custom artwork, and rigorous quality testing
                </p>
                <div className="mt-3 text-xs text-purple-400 font-semibold">Week 2-5</div>
              </div>

              {/* Step 4 */}
              <div className="relative text-center">
                <div className="mb-4">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-purple-600 to-purple-800 flex items-center justify-center" style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.5)' }}>
                    <span className="text-3xl font-bold text-white">4</span>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2 text-primary">Delivery</h3>
                <p className="text-muted-foreground text-sm">
                  White-glove delivery and setup—your arcade is ready to play the moment it arrives
                </p>
                <div className="mt-3 text-xs text-purple-400 font-semibold">Week 6</div>
              </div>
            </div>
            <div className="text-center mt-12">
              <Link href="/configure">
                <Button size="lg" className="bg-primary hover:bg-primary/90">
                  <Gamepad2 className="w-5 h-5 mr-2" />
                  Start Your Build
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-16 bg-card/30">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">What's Included with Every Cabinet</h2>
              <p className="text-xl text-muted-foreground">
                Everything you need for the ultimate arcade experience—no hidden costs, no compromises.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 bg-card border border-purple-600 rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-purple-400">🎮 Premium Hardware</h3>
                <p className="text-gray-300">
                  B-Link Mini PC with 32GB RAM and 4TB SSD, high-quality joysticks, LED buttons, and professional components
                </p>
              </div>
              <div className="p-6 bg-card border border-purple-600 rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-purple-400">🎨 Custom Design</h3>
                <p className="text-gray-300">
                  Personalized vinyl artwork, custom color options, and themed graphics tailored to your favorite games
                </p>
              </div>
              <div className="p-6 bg-card border border-purple-600 rounded-lg">
                <h3 className="text-xl font-bold mb-3 text-purple-400">🛡️ 1-Year Warranty</h3>
                <p className="text-gray-300">
                  Every G&G Arcade cabinet is built to last and backed by a 1-year limited warranty covering our craftsmanship and the hardware we install. Full warranty details are provided in our written warranty policy.
                </p>
              </div>
              <div className="p-6 bg-card border-2 border-purple-500 rounded-lg" style={{ boxShadow: '0 0 20px rgba(168, 85, 247, 0.2)' }}>
                <h3 className="text-xl font-bold mb-3 text-purple-300">🤖 Arcade Assistant — Our Biggest Differentiator</h3>
                <p className="text-gray-300">
                  No other cabinet builder ships with an AI assistant built in. Arcade Assistant launches games on voice command, configures controls automatically, monitors system health, and keeps your cabinet running — included for the life of the cabinet for the original purchaser.
                </p>
                <div className="mt-3">
                  <Link href="/arcade-assistant" className="text-purple-400 hover:text-purple-300 text-sm font-semibold underline underline-offset-2">
                    See what Arcade Assistant can do →
                  </Link>
                </div>
              </div>
            </div>
            <div className="text-center mt-8">
              <Link href="/arcade-assistant">
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Learn More About Smart Features
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Teaser Section */}
      <section id="financing" className="py-16 bg-gradient-to-r from-purple-950/40 via-background to-green-950/30">
        <div className="container max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-8 bg-card border border-green-700/40 rounded-2xl p-8 md:p-12" style={{ boxShadow: '0 0 40px rgba(22, 163, 74, 0.12)' }}>
            {/* Logo + Branding */}
            <div className="flex-shrink-0 flex flex-col items-center gap-3">
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-purple-500/20 blur-xl scale-125" />
                <img
                  src="/gg-arcade-logo.png"
                  alt="G&G Arcade"
                  className="relative w-24 h-24 rounded-full object-contain border-2 border-purple-500/50"
                  style={{ boxShadow: '0 0 25px rgba(168, 85, 247, 0.35)' }}
                />
              </div>
              <span className="text-sm font-bold tracking-wider" style={{ color: '#a855f7' }}>G&G ARCADE</span>
            </div>

            {/* Content */}
            <div className="flex-1 text-center md:text-left">
              <div className="inline-block bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-semibold px-3 py-1 rounded-full mb-3 tracking-wider uppercase">
                Flexible Financing Available
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Don't Let Price Stand Between You and Your Build
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Financing options available from 4.99% APR — check your rate in minutes with no impact to your credit score. We'll walk you through the entire process.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                <Link href="/financing">
                  <Button
                    size="lg"
                    className="font-bold px-8"
                    style={{
                      background: 'linear-gradient(135deg, #16a34a, #15803d)',
                      boxShadow: '0 0 20px rgba(22, 163, 74, 0.35)',
                    }}
                  >
                    Learn About Financing
                  </Button>
                </Link>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Subject to credit approval. Rates from 4.99% APR. Terms apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section id="gallery" className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              Our Creations
            </h2>
            <p className="text-xl text-muted-foreground">
              Check out some of our custom arcade cabinets
            </p>
          </div>
          <ProductGallery />
        </div>
      </section>

      {/* Free Guide CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
        <div className="container max-w-4xl">
          <div className="text-center">
            <div className="inline-block bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              FREE DOWNLOAD
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Want to Build Your Own Arcade Cabinet?
            </h2>
            <p className="text-xl text-slate-300 mb-8">
              Download our comprehensive guide and learn the professional techniques we use. 
              <span className="text-purple-400 font-semibold"> Completely free.</span>
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/free-guide">
                <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-lg px-8 py-6">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Your Free Guide
                </Button>
              </Link>
            </div>
            <p className="text-sm text-slate-400 mt-4">
              6 chapters • PDF format • Professional tips • No credit card required
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
              Let's Build Something Amazing
            </h2>
            <p className="text-xl text-muted-foreground">
              Have questions or ready to start your custom build?
            </p>
          </div>
          <ContactForm />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16">
        <div className="container">
          <NewsletterSignup />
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
                <div><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></div>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-primary">Contact Us</h4>
              <div className="space-y-2 text-muted-foreground">
                <p>📧 <a href="mailto:greg@arcadeassistant.com" className="hover:text-primary transition-colors">greg@arcadeassistant.com</a></p>
                <p>📞 <a href="tel:+14342786393" className="hover:text-primary transition-colors">(434) 278-6393</a></p>
                <p className="text-sm mt-4">Response time: Within 48 hours</p>
                <div className="flex gap-4 mt-6">
                  <a href="https://www.facebook.com/profile.php?id=61566961193169" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook">
                    <Facebook className="h-6 w-6" />
                  </a>
                  <a href="https://www.youtube.com/@gandgarcade" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="YouTube">
                    <Youtube className="h-6 w-6" />
                  </a>
                  <a href="https://www.instagram.com/gandgarcade/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram">
                    <Instagram className="h-6 w-6" />
                  </a>
                  <a href="https://x.com/GregFer74191697" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Twitter/X">
                    <Twitter className="h-6 w-6" />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} G&G Arcade. All rights reserved.</p>
            <div className="flex gap-4 justify-center mt-3 text-sm">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <span>·</span>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
