import { useState, useEffect } from "react";
import { Link } from "wouter";
import { trpc } from "../lib/trpc";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card } from "../components/ui/card";
import { Download, CheckCircle2, BookOpen, Wrench, Cpu, Palette, Zap, Award, ArrowLeft } from "lucide-react";
import Navigation from "../components/Navigation";

export default function FreeGuide() {
  useEffect(() => {
    document.title = "Free Arcade Cabinet Building Guide | G&G Arcade";
  }, []);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadMutation = trpc.guide.download.useMutation({
    onSuccess: () => {
      setIsSubmitted(true);
      // Trigger PDF download
      const link = document.createElement("a");
      link.href = "/gg-arcade-ultimate-guide.pdf";
      link.download = "GG-Arcade-Ultimate-Cabinet-Guide.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setIsDownloading(false);
    },
    onError: (error) => {
      alert("Failed to download guide. Please try again.");
      console.error(error);
      setIsDownloading(false);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    setIsDownloading(true);
    downloadMutation.mutate({ email, name: name || undefined });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
        {/* Navigation */}
        <Navigation />

        {/* Success Message */}
        <div className="container mx-auto px-4 py-20">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8 flex justify-center">
              <div className="bg-green-500/20 rounded-full p-6">
                <CheckCircle2 className="w-16 h-16 text-green-400" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Your Guide is Downloading!
            </h1>
            
            <p className="text-xl text-slate-300 mb-8">
              Check your downloads folder for <strong>GG-Arcade-Ultimate-Cabinet-Guide.pdf</strong>
            </p>

            <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">What's Next?</h2>
              <ul className="text-left text-slate-300 space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                  <span>Read through the 6 comprehensive chapters</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                  <span>Watch the embedded video tutorials for visual guidance</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                  <span>Decide if you want to build it yourself or let us handle it</span>
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              <Link href="/configure">
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold py-6 text-lg">
                  Build Your Cabinet
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="w-full border-purple-500/50 text-purple-300 hover:bg-purple-500/10 py-6 text-lg">
                  Get a Custom Quote
                </Button>
              </Link>
            </div>

            <p className="text-sm text-slate-400">
              Have questions? <Link href="/contact" className="text-purple-400 hover:underline">Contact us</Link> - we're here to help!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-block bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              FREE DOWNLOAD
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              The Ultimate Guide to Building Your Own Arcade Cabinet
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8">
              Learn the professional techniques we use to build premium custom arcade cabinets. 
              <span className="text-purple-400 font-semibold"> Completely free.</span>
            </p>

            <div className="flex items-center justify-center gap-6 text-slate-400 text-sm mb-8">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5" />
                <span>6 Chapters</span>
              </div>
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5" />
                <span>PDF Format</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5" />
                <span>Professional Tips</span>
              </div>
            </div>
          </div>

          {/* Email Capture Form */}
          <Card className="bg-slate-800/50 border-purple-500/20 p-8 mb-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="email" className="text-white text-lg mb-2 block">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 h-12 text-lg"
                />
              </div>

              <div>
                <Label htmlFor="name" className="text-white text-lg mb-2 block">
                  Name (Optional)
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 h-12 text-lg"
                />
              </div>

              <Button
                type="submit"
                disabled={isDownloading || !email}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-6 text-lg"
              >
                {isDownloading ? (
                  "Preparing Your Guide..."
                ) : (
                  <>
                    <Download className="w-5 h-5 mr-2" />
                    Download Free Guide
                  </>
                )}
              </Button>

              <p className="text-xs text-slate-400 text-center">
                We respect your privacy. No spam, ever. Unsubscribe anytime.
              </p>
            </form>
          </Card>

          {/* What's Inside */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-white text-center mb-8">
              What You'll Learn
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-slate-800/30 border-purple-500/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500/20 rounded-lg p-3">
                    <Wrench className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Planning & Design</h3>
                    <p className="text-slate-300">
                      Choose the perfect cabinet style, control layout, and monitor for your space and gaming preferences.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800/30 border-purple-500/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500/20 rounded-lg p-3">
                    <Cpu className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Tools & Materials</h3>
                    <p className="text-slate-300">
                      Complete list of woodworking tools, electronics, and finishing materials you'll need.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800/30 border-purple-500/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500/20 rounded-lg p-3">
                    <Zap className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Wiring & Electronics</h3>
                    <p className="text-slate-300">
                      Step-by-step wiring guide for controls, including the daisy-chain grounding technique.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="bg-slate-800/30 border-purple-500/20 p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-purple-500/20 rounded-lg p-3">
                    <Palette className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Finishing Touches</h3>
                    <p className="text-slate-300">
                      Professional painting, artwork application, and T-molding installation techniques.
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Social Proof / Testimonial */}
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-lg p-8 text-center">
            <p className="text-lg text-slate-200 italic mb-4">
              "This guide walks you through every step of building a professional arcade cabinet. 
              Whether you're a DIY enthusiast or considering hiring us, you'll gain a deep appreciation 
              for the craftsmanship involved."
            </p>
            <p className="text-purple-300 font-semibold">
              — G&G Arcade Team
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
