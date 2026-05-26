import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, ChevronRight, Home, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";

const sections = [
  { id: "overview", title: "Overview" },
  { id: "hle-vs-lle", title: "HLE vs. LLE Emulation" },
  { id: "setup", title: "ABC Setup Workflow" },
  { id: "arcade-stick-mapping", title: "Arcade Stick Mapping" },
  { id: "video-settings", title: "GLideN64 Video Settings" },
  { id: "videos", title: "Video Walkthroughs" },
  { id: "tiers", title: "Novice vs. Veteran" },
  { id: "troubleshooting", title: "Troubleshooting" },
  { id: "legal", title: "Legal & Compliance" },
];

export default function Project64Guide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    document.title = "Nintendo 64 (N64) Arcade Cabinet Setup Guide — Project64 & Gopher64 | G&G Arcade";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "The ultimate Nintendo 64 emulator guide for arcade cabinets. Covers Gopher64 and Project64 setup, HLE vs LLE graphics, arcade stick mapping for the N64 controller, GLideN64 4K settings, texture packs, and 64th Street netplay.");
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    canonical.setAttribute("href", "https://ggarcadeai.com/emulation-guides/project64");
    document.head.appendChild(canonical);

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Nintendo 64 (N64): The Ultimate Arcade Cabinet Setup Guide",
      "description": "Complete setup guide for N64 emulation on arcade cabinets using Gopher64 and Project64. Covers HLE vs LLE graphics, arcade stick mapping, GLideN64 4K settings, and LaunchBox integration.",
      "author": { "@type": "Organization", "name": "G&G Arcade" },
      "publisher": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
      "dateModified": "2026-03-21",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ggarcadeai.com" },
          { "@type": "ListItem", "position": 2, "name": "Emulation Guides", "item": "https://ggarcadeai.com/emulation-guides" },
          { "@type": "ListItem", "position": 3, "name": "Nintendo 64 (N64)", "item": "https://ggarcadeai.com/emulation-guides/project64" },
        ]
      }
    });
    document.head.appendChild(schema);
    return () => { document.head.removeChild(schema); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const filteredSections = sections.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <ReadingProgressBar />
      <Navigation />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-red-950/60 to-black border-b border-red-900/40 pt-16">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #dc2626 0%, transparent 50%), radial-gradient(circle at 80% 20%, #991b1b 0%, transparent 40%)" }} />
        <div className="relative max-w-6xl mx-auto px-4 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/"><Home className="w-4 h-4" /></Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/emulation-guides" className="hover:text-white transition-colors">Emulation Guides</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-red-400">Nintendo 64</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-700 to-red-900 flex items-center justify-center text-3xl font-black text-white shadow-lg shadow-red-900/50 flex-shrink-0">
              N64
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-red-600/20 border border-red-500/40 rounded-full text-red-300 text-xs font-semibold uppercase tracking-wider">Nintendo 64</span>
                <span className="px-3 py-1 bg-orange-600/20 border border-orange-500/40 rounded-full text-orange-300 text-xs font-semibold uppercase tracking-wider">Gopher64 / Project64</span>
                <span className="px-3 py-1 bg-yellow-600/20 border border-yellow-500/40 rounded-full text-yellow-300 text-xs font-semibold uppercase tracking-wider">Intermediate</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">Nintendo 64 (N64)</h1>
              <p className="text-xl text-gray-300">The Ultimate Arcade Cabinet Setup Guide — Gopher64 &amp; Project64</p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Compatibility", value: "99%+ (Gopher64)" },
              { label: "Resolution", value: "Up to 4K (GLideN64)" },
              { label: "Multiplayer", value: "4-Player Cabinet" },
              { label: "Controller", value: "Tricky — Requires Mapping" },
              { label: "Recommended", value: "Gopher64" },
              { label: "OS", value: "Windows 10/11 64-bit" },
              { label: "Graphics Plugin", value: "GLideN64" },
              { label: "Frontend", value: "LaunchBox / BigBox" },
            ].map(f => (
              <div key={f.label} className="bg-gradient-to-br from-red-900/40 to-black border border-red-700/40 rounded-xl p-4 text-center">
                <div className="text-xs text-red-400 uppercase tracking-wider mb-1">{f.label}</div>
                <div className="text-sm font-semibold text-white">{f.value}</div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search this guide..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-800/60 border-red-700/40 text-white placeholder-gray-400 focus:border-red-500"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar TOC */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 bg-gray-900/60 border border-red-900/30 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">Contents</h3>
            <nav className="space-y-1">
              {filteredSections.map(s => (
                <a key={s.id} href={`#${s.id}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === s.id ? "bg-red-600/20 text-red-300 font-medium" : "text-gray-400 hover:text-white hover:bg-gray-800/60"}`}>
                  {s.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 pt-4 border-t border-gray-800">
              <Link href="/emulation-guides">
                <Button variant="outline" size="sm" className="w-full border-red-700/40 text-red-400 hover:bg-red-900/20">
                  <ArrowLeft className="w-3 h-3 mr-2" /> All Guides
                </Button>
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-16">

          {/* Overview */}
          <section id="overview">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Overview</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The <strong className="text-white">Nintendo 64</strong> is a cornerstone of multiplayer gaming. From the four-player chaos of <em>GoldenEye 007</em> and <em>Mario Kart 64</em> to the technical fighting of <em>Killer Instinct Gold</em>, it is a high-demand addition to any custom arcade cabinet. However, N64 emulation is notoriously tricky due to its unique three-pronged controller and complex microcode.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              This guide focuses on <strong className="text-red-400">Gopher64</strong> (the modern, high-performance fork) and the classic <strong className="text-red-400">Project64</strong>, specifically optimized for the "set and forget" stability required for arcade cabinets.
            </p>

            {/* Gopher64 vs Project64 comparison */}
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-red-900/40">
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">Feature</th>
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">Gopher64</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold">Project64</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {[
                    ["Compatibility", "99%+ — modern, actively maintained", "~95% — mature but slower updates"],
                    ["Performance", "Excellent — optimized for modern CPUs", "Good — well-tested on older hardware"],
                    ["Graphics", "Built-in Vulkan/OpenGL renderer", "Plugin-based (GLideN64 recommended)"],
                    ["Setup Complexity", "Simple — minimal configuration", "Moderate — plugin management required"],
                    ["Best For", "New builds, 4K output", "Legacy setups, plugin flexibility"],
                    ["Active Development", "Yes — frequent updates", "Slower — community maintained"],
                  ].map(([f, g, p]) => (
                    <tr key={f} className="hover:bg-gray-800/20">
                      <td className="py-3 px-4 text-gray-300 font-medium">{f}</td>
                      <td className="py-3 px-4 text-green-400">{g}</td>
                      <td className="py-3 px-4 text-gray-400">{p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* HLE vs LLE */}
          <section id="hle-vs-lle">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Conceptual Orientation: HLE vs. LLE Emulation</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              To get the best performance on your cabinet, you need to understand the two ways N64 graphics are handled:
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-green-950/20 border border-green-800/40 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-green-900/40 text-green-400 text-xs font-bold rounded border border-green-700/40">RECOMMENDED</span>
                  <h3 className="text-white font-bold">High-Level Emulation (HLE)</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  HLE intercepts the game's graphics commands and translates them into modern DirectX or OpenGL. This allows for massive upscaling — running <em>Mario 64</em> in 4K — and runs beautifully on mid-range PCs.
                </p>
                <div className="bg-gray-800/60 rounded-lg p-3">
                  <p className="text-xs text-gray-400"><strong className="text-green-400">Best Plugin:</strong> GLideN64 (not to be confused with the older Glide64)</p>
                </div>
              </div>
              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-gray-700/40 text-gray-400 text-xs font-bold rounded border border-gray-600/40">ACCURACY TIER</span>
                  <h3 className="text-white font-bold">Low-Level Emulation (LLE)</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  LLE emulates the N64's custom chips pixel-by-pixel. It is extremely accurate but requires a very powerful CPU and usually locks the resolution to the original 240p.
                </p>
                <div className="bg-gray-800/60 rounded-lg p-3">
                  <p className="text-xs text-gray-400"><strong className="text-yellow-400">When to use:</strong> Only if a specific game (like <em>Indiana Jones</em>) has graphical glitches in HLE mode.</p>
                </div>
              </div>
            </div>

            <div className="bg-red-950/30 border border-red-700/40 rounded-xl p-5">
              <h3 className="text-red-300 font-bold mb-2">💡 If You Only Remember One Thing</h3>
              <p className="text-gray-300 text-sm">For a modern arcade cabinet, use <strong className="text-white">Gopher64</strong> with the <strong className="text-white">GLideN64</strong> plugin. It provides the best balance of "wow factor" high-resolution graphics and stable performance.</p>
            </div>
          </section>

          {/* ABC Setup */}
          <section id="setup">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">The ABC Setup Workflow</h2>

            {/* Phase A */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-red-600/30 border border-red-500/50 flex items-center justify-center text-red-300 font-bold text-sm flex-shrink-0">A</span>
                <h3 className="text-xl font-bold text-white">Foundation &amp; Portable Mode</h3>
              </div>
              <ol className="space-y-3 ml-11">
                {[
                  { step: "1", text: "Download the latest release of Gopher64 (or Project64 v3.0+) from their official GitHub or website." },
                  { step: "2", text: "Portable Mode: Create a blank file named Project64.portable (for PJ64) or ensure the folder is self-contained. Extract to D:\\Emulators\\N64\\." },
                  { step: "3", text: "Directory Structure — Config/: Where your controller profiles live. Save/: For your high scores and game progress. Screenshots/: For your cabinet's frontend art." },
                ].map(item => (
                  <li key={item.step} className="flex gap-4">
                    <span className="w-7 h-7 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-300 font-bold text-xs flex-shrink-0">{item.step}</span>
                    <p className="text-gray-300 leading-relaxed pt-0.5 text-sm">{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Phase B */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-red-600/30 border border-red-500/50 flex items-center justify-center text-red-300 font-bold text-sm flex-shrink-0">B</span>
                <h3 className="text-xl font-bold text-white">The "Arcade Stick" Mapping Protocol</h3>
              </div>
              <div className="ml-11">
                <p className="text-gray-300 leading-relaxed mb-4 text-sm">
                  The N64 controller has a D-pad, an Analog stick, and 6 "C-Buttons." Mapping this to a standard 6 or 8-button arcade layout is the <strong className="text-red-400">#1 challenge</strong> of N64 cabinet builds. See the dedicated section below for the full mapping protocol.
                </p>
              </div>
            </div>

            {/* Phase C */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-8 rounded-full bg-red-600/30 border border-red-500/50 flex items-center justify-center text-red-300 font-bold text-sm flex-shrink-0">C</span>
                <h3 className="text-xl font-bold text-white">Video Optimization (GLideN64)</h3>
              </div>
              <ol className="space-y-3 ml-11">
                {[
                  { step: "1", text: "Open Plugin Settings > Video in Project64, or the core options in Gopher64." },
                  { step: "2", text: "Set Aspect Ratio to 'Try to Match Developer Intent' (4:3) to avoid stretching the original game's intended proportions." },
                  { step: "3", text: "Enable Widescreen Hack only if you have a 16:9 monitor and don't mind occasional visual 'pop-in' at the edges." },
                  { step: "4", text: "Internal Resolution: Set to 4x or 8x Native for a crisp, modern look. 4x is recommended for most hardware — it gives you 960p or 1080p output from 240p source content." },
                ].map(item => (
                  <li key={item.step} className="flex gap-4">
                    <span className="w-7 h-7 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-300 font-bold text-xs flex-shrink-0">{item.step}</span>
                    <p className="text-gray-300 leading-relaxed pt-0.5 text-sm">{item.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* Arcade Stick Mapping */}
          <section id="arcade-stick-mapping">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Arcade Stick Mapping Protocol</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The N64 controller's three-pronged design with its analog stick, D-pad, C-buttons, and Z-trigger does not map cleanly to a standard 6-button arcade layout. This is the most common point of confusion for N64 cabinet builds. The table below gives you the recommended mapping that covers the widest range of N64 titles.
            </p>

            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-red-900/40">
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">Arcade Button</th>
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">N64 Equivalent</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold">Why?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {[
                    ["Top 1", "B", "Standard attack/action"],
                    ["Top 2", "A", "Standard jump/confirm"],
                    ["Top 3", "C-Left", "Essential for camera/strafing"],
                    ["Bottom 1", "Z (Trigger)", "Usually mapped to a side button or 'L'"],
                    ["Bottom 2", "C-Down", "Often used for secondary items"],
                    ["Bottom 3", "C-Right", "Essential for camera/strafing"],
                  ].map(([btn, n64, why]) => (
                    <tr key={btn} className="hover:bg-gray-800/20">
                      <td className="py-3 px-4 text-white font-semibold">{btn}</td>
                      <td className="py-3 px-4 text-red-300 font-mono">{n64}</td>
                      <td className="py-3 px-4 text-gray-400">{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
              <h3 className="text-white font-bold mb-2">Pro Tip: C-Up Button</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Map the <strong className="text-white">C-Up</strong> button to a "Shift" key or a secondary button, as it's rarely used for core gameplay in arcade-style titles. On an 8-button panel, use the 7th button for C-Up and the 8th for the R-Trigger.
              </p>
            </div>
          </section>

          {/* GLideN64 Video Settings */}
          <section id="video-settings">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">GLideN64 Video Settings</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              GLideN64 is the gold standard graphics plugin for N64 emulation. These settings give you the best visual output for a cabinet display.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {[
                { title: "Internal Resolution", desc: "Set to 4x Native (960×720) for 1080p displays, or 8x Native for 4K panels. This is the single biggest visual improvement you can make." },
                { title: "Aspect Ratio", desc: "Use 'Try to Match Developer Intent' — this preserves the original 4:3 ratio. Only use 'Force 16:9' if your cabinet has a widescreen monitor and you've verified the game supports it." },
                { title: "Widescreen Hack", desc: "Enable only for specific games that benefit from it. Many N64 games will show graphical artifacts or missing geometry at the edges of a widescreen view." },
                { title: "FXAA / MSAA", desc: "Enable FXAA for a smooth, anti-aliased look without a large performance hit. MSAA is more accurate but significantly more GPU-intensive." },
                { title: "Texture Filtering", desc: "Set to 'Smooth filtering 1' or '2' for a clean upscaled look. 'None' preserves the original pixelated appearance if that's your preference." },
                { title: "Frame Buffer Emulation", desc: "Enable for games that use framebuffer effects (Donkey Kong 64, Banjo-Kazooie). Disable if a game runs slowly — it's the most CPU-intensive GLideN64 feature." },
              ].map(item => (
                <div key={item.title} className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                  <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Videos */}
          <section id="videos">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Video Walkthroughs</h2>
            <div className="space-y-6">
              <div className="rounded-2xl overflow-hidden border border-red-900/40">
                <div className="aspect-video">
                  <iframe className="w-full h-full" src="https://www.youtube.com/embed/orQDRe75UvI" title="Gopher64 N64 Emulator PC Setup Guide" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
                <div className="bg-gray-900/80 px-4 py-3">
                  <p className="text-sm text-gray-300"><span className="text-red-400 font-semibold">Video:</span> Gopher64 N64 Emulator PC Setup Guide — Full installation, configuration, and first-run setup for the modern N64 emulator of choice.</p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-red-900/40">
                <div className="aspect-video">
                  <iframe className="w-full h-full" src="https://www.youtube.com/embed/w6gI_umYU7g" title="Project64 – The Ultimate Nintendo 64 Emulator for PC" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
                <div className="bg-gray-900/80 px-4 py-3">
                  <p className="text-sm text-gray-300"><span className="text-red-400 font-semibold">Video:</span> Project64 — The Ultimate Nintendo 64 Emulator for PC. Easy setup and gameplay walkthrough for the classic N64 emulator.</p>
                </div>
              </div>

              <div className="rounded-2xl overflow-hidden border border-red-900/40">
                <div className="aspect-video">
                  <iframe className="w-full h-full" src="https://www.youtube.com/embed/lnCyBJ2YjsY" title="New Way To Play Nintendo 64 Games Online In 2025 (Gopher64)" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                </div>
                <div className="bg-gray-900/80 px-4 py-3">
                  <p className="text-sm text-gray-300"><span className="text-red-400 font-semibold">Video:</span> New Way To Play Nintendo 64 Games Online In 2025 — Gopher64 netplay setup, perfect for multi-cabinet competitive play.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Novice vs Veteran */}
          <section id="tiers">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Novice vs. Veteran Tier</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-green-900/40 text-green-400 text-xs font-bold rounded border border-green-700/40">NOVICE</span>
                  <h3 className="text-white font-bold">The "Stuttering Audio" Fix</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  If your audio crackles, it's usually because the game is running at 59.9 FPS instead of exactly 60 FPS.
                </p>
                <div className="bg-gray-800/60 rounded-lg p-3">
                  <p className="text-xs text-gray-300"><strong className="text-green-400">Fix:</strong> Go to <strong className="text-white">Settings &gt; Audio</strong> and enable <strong className="text-white">"Fixed Audio Timing."</strong> This syncs the sound to the emulator's speed rather than your PC's clock.</p>
                </div>
              </div>

              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-red-900/40 text-red-400 text-xs font-bold rounded border border-red-700/40">VETERAN</span>
                  <h3 className="text-white font-bold">4K Texture Packs</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  N64 games can look significantly better with 4K Texture Packs (e.g., <em>Zelda: Ocarina of Time Community Retexture</em>).
                </p>
                <div className="bg-gray-800/60 rounded-lg p-3">
                  <p className="text-xs text-gray-300"><strong className="text-yellow-400">Note:</strong> High-res textures require the <strong className="text-white">GLideN64</strong> plugin and a significant amount of VRAM. Place texture folders in <code className="bg-gray-700 px-1 rounded">Plugin/GFX/cache/</code>.</p>
                </div>
              </div>

              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5 md:col-span-2">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-1 bg-red-900/40 text-red-400 text-xs font-bold rounded border border-red-700/40">VETERAN</span>
                  <h3 className="text-white font-bold">Netplay via 64th Street</h3>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">
                  For cabinets with an internet connection, you can use <strong className="text-white">64th Street</strong> (a Project64 fork) to play <em>Mario Kart</em> or <em>Smash Bros</em> against other cabinet owners online with near-zero lag. This is a powerful feature for arcade venues and competitive setups — players at different physical locations can compete head-to-head as if they were in the same room.
                </p>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Troubleshooting</h2>
            <div className="space-y-4">
              {[
                { problem: "Audio crackling or stuttering", cause: "Game running at 59.9 FPS instead of 60 FPS", fix: "Enable 'Fixed Audio Timing' in Settings > Audio. This syncs audio to the emulator speed rather than the PC clock." },
                { problem: "Game runs slowly or drops frames", cause: "Internal resolution set too high for your GPU", fix: "Reduce GLideN64 internal resolution from 8x to 4x Native. Also disable Frame Buffer Emulation if the game doesn't require it." },
                { problem: "Graphical glitches on specific games", cause: "HLE graphics incompatibility with that game's microcode", fix: "Switch to LLE graphics mode for that specific game. This is rare — most N64 titles work perfectly with GLideN64 HLE." },
                { problem: "Controller input not registering", cause: "Input plugin not configured or wrong device selected", fix: "In Project64, go to Options > Configure Controller Plugin. Select your device and remap all buttons. In Gopher64, use the built-in input settings." },
                { problem: "Game crashes on startup", cause: "ROM file corrupted or wrong region", fix: "Verify your ROM file integrity. Try a different region dump (US vs. Japan vs. Europe). Some games have known compatibility issues with specific dumps." },
                { problem: "Screen tearing in fullscreen", cause: "VSync not enabled", fix: "Enable VSync in GLideN64 video settings. If tearing persists, force VSync on in your GPU control panel (NVIDIA/AMD) for the emulator executable." },
              ].map(item => (
                <div key={item.problem} className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                  <h4 className="text-white font-semibold mb-1">{item.problem}</h4>
                  <p className="text-gray-500 text-xs mb-2">Cause: {item.cause}</p>
                  <p className="text-gray-300 text-sm"><span className="text-green-400 font-semibold">Fix:</span> {item.fix}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Legal */}
          <section id="legal">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Legal &amp; Compliance</h2>
            <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-6">
              <p className="text-gray-300 leading-relaxed mb-4">
                Gopher64 and Project64 are free, open-source emulators. The emulators themselves are completely legal to download and use.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                These guides provide configuration instructions only. We do not provide, link to, or endorse the download of N64 ROMs. You must legally own the original Nintendo 64 cartridges to use ROM files for emulation purposes.
              </p>
              <p className="text-gray-400 text-sm">G&amp;G Arcade does not provide, link to, or endorse the download of copyrighted ROM files or BIOS files.</p>
            </div>
          </section>

          {/* Back to guides */}
          <div className="pt-8 border-t border-gray-800">
            <Link href="/emulation-guides">
              <Button variant="outline" className="border-red-700/40 text-red-400 hover:bg-red-900/20">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Emulation Guides
              </Button>
            </Link>
          </div>

        </main>
      </div>
    </div>
  );
}
