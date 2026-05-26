import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const REDREAM_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/redream-logo_7ab48fb3.jpg";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "core-setup", label: "Step 1: Core Setup" },
  { id: "graphics-rendering", label: "Step 2: Graphics & Rendering" },
  { id: "input-config", label: "Step 3: Input Configuration" },
  { id: "vmu-saving", label: "Step 4: VMU & Saving" },
  { id: "arcade-config", label: "Step 5: Arcade Configuration" },
  { id: "edge-cases", label: "Edge Cases & Advanced" },
  { id: "top-titles", label: "Top Dreamcast Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "more-guides", label: "More Emulator Guides" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Redream",
      "applicationCategory": "GameApplication",
      "operatingSystem": "Windows, Linux, macOS, Android",
      "description": "Redream is a high-accuracy, standalone Sega Dreamcast emulator known for its sane defaults, minimal configuration, and excellent compatibility. It supports 4K upscaling, widescreen hacks, and VMU management.",
      "url": "https://redream.io",
      "softwareVersion": "1.5.0+",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    },
    {
      "@type": "HowTo",
      "name": "How to Set Up Redream (Sega Dreamcast Emulator) for an Arcade Cabinet",
      "description": "Complete step-by-step guide to installing and configuring Redream for arcade cabinet use, covering download, global config, renderer selection, input mapping, VMU management, and LaunchBox integration.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Download Redream",
          "text": "Download the latest Redream build from redream.io. The free version supports up to 720p. Upgrade to Premium for 4K upscaling and widescreen hacks.",
        },
        {
          "@type": "HowToStep",
          "name": "Configure redream.cfg",
          "text": "All settings are stored in a single global redream.cfg file. Set your renderer (Vulkan or OpenGL), resolution, and audio. Avoid per-game overrides — Redream is designed around global configuration.",
        },
        {
          "@type": "HowToStep",
          "name": "Map Your Controller",
          "text": "Redream uses SDL2 for automatic controller detection via XInput. If auto-detection fails, map your controller manually in the Input settings. This writes hard-coded values to redream.cfg.",
        },
        {
          "@type": "HowToStep",
          "name": "Manage VMU Files",
          "text": "Redream provides four shared VMU files (vmu0.bin to vmu3.bin), each with 200 blocks. For large libraries, use the LaunchBox Per-Game VMUs plugin to give each game its own dedicated memory card.",
        },
        {
          "@type": "HowToStep",
          "name": "Integrate with LaunchBox or BigBox",
          "text": "Configure LaunchBox to launch Redream with the ROM path as the argument. Use the Per-Game VMUs plugin for memory card isolation. Enable kiosk mode in BigBox for a seamless arcade experience.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Redream?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Redream is a standalone, high-accuracy Sega Dreamcast emulator for Windows, Linux, macOS, and Android. It is known for its minimal configuration philosophy, excellent compatibility, and support for 4K upscaling and widescreen hacks in its Premium version.",
          },
        },
        {
          "@type": "Question",
          "name": "Does Redream need a BIOS file?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Redream can run without a BIOS file using its built-in HLE (High-Level Emulation) BIOS. However, for maximum compatibility — especially for games that rely on the Dreamcast's boot screen or memory card management — providing the original dc_boot.bin BIOS is recommended.",
          },
        },
        {
          "@type": "Question",
          "name": "What is the difference between Redream Free and Redream Premium?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Redream Free supports emulation up to 720p resolution. Redream Premium (a one-time purchase) unlocks 4K upscaling, widescreen hacks, and additional rendering options. For arcade cabinet builds targeting 1080p or 4K displays, Premium is strongly recommended.",
          },
        },
        {
          "@type": "Question",
          "name": "Should I use Vulkan or OpenGL in Redream?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Start with Vulkan for best performance and low CPU overhead. If you experience visual artifacts — phantom lines, missing textures, or invisible text — switch to OpenGL. OpenGL hands memory management back to the graphics driver, trading a small amount of raw performance for maximum visual stability.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I manage VMU saves in Redream for a large game library?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Redream provides four shared VMU files with only 200 blocks each. For large libraries, use the LaunchBox 'Per-Game VMUs' plugin, which dynamically swaps the vmu0.bin file based on the game being launched, giving every game its own dedicated memory card.",
          },
        },
      ],
    },
  ],
};

export default function RedreamGuide() {
  const [activeSection, setActiveSection] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const searchableContent: Record<string, string[]> = {
    overview: ["overview", "redream", "dreamcast", "sega", "emulator", "monolithic", "standalone", "sane defaults", "philosophy"],
    "core-setup": ["download", "install", "redream.io", "free", "premium", "4k", "720p", "setup", "redream.cfg", "global config", "bios", "dc_boot.bin", "hle"],
    "graphics-rendering": ["vulkan", "opengl", "direct3d", "renderer", "graphics", "artifacts", "visual", "performance", "restart", "intervention threshold", "widescreen", "4k upscaling"],
    "input-config": ["input", "controller", "sdl2", "xinput", "joystick", "mapping", "arcade stick", "sanwa", "seimitsu", "gamepad", "keyboard"],
    "vmu-saving": ["vmu", "save", "memory card", "vmu0.bin", "200 blocks", "shenmue", "save states", "per-game vmu", "launchbox plugin"],
    "arcade-config": ["arcade", "cabinet", "launchbox", "bigbox", "frontend", "kiosk", "fullscreen", "per-game vmu plugin", "automation"],
    "edge-cases": ["widescreen", "stretching", "4:3", "16:9", "cheat", "fov", "projection", "alt-tab", "focus loss", "4k monitor", "exclusive fullscreen", "windowed"],
    "top-titles": ["soul calibur", "marvel vs capcom", "power stone", "crazy taxi", "shenmue", "jet set radio", "resident evil", "sonic adventure", "dead or alive", "virtua tennis", "house of the dead", "ikaruga"],
    troubleshooting: ["crash", "black screen", "audio", "stutter", "lag", "controller not detected", "vmu full", "artifacts", "texture", "performance", "slow"],
    legal: ["legal", "bios", "rom", "copyright", "ownership", "backup", "compliance"],
  };

  useEffect(() => {
    const options = { rootMargin: "-20% 0px -70% 0px", threshold: 0 };
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, options);
    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) { setSearchResults([]); return; }
    const q = query.toLowerCase();
    const results: string[] = [];
    Object.entries(searchableContent).forEach(([section, keywords]) => {
      if (keywords.some((k) => k.includes(q) || q.includes(k))) {
        const label = tocSections.find((s) => s.id === section)?.label || section;
        results.push(label);
      }
    });
    setSearchResults(results);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border-b border-blue-900/40">
        <div className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            <img
              src={REDREAM_LOGO}
              alt="Redream Sega Dreamcast Emulator Logo"
              className="w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-2xl shadow-2xl shadow-blue-500/30 bg-slate-800 p-2"
            />
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full border border-blue-400/20">Sega Dreamcast</span>
                <span className="text-xs font-semibold uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">Recommended</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                Redream Emulator: Complete Setup Guide
              </h1>
              <p className="text-slate-300 text-base sm:text-lg max-w-2xl">
                The definitive guide to setting up Redream for Sega Dreamcast emulation on an arcade cabinet. Covers global config, renderer selection, VMU management, widescreen hacks, and LaunchBox integration.
              </p>
              <div className="flex flex-wrap gap-3 mt-4 text-sm text-slate-400">
                <span>✦ Platform: <strong className="text-white">Sega Dreamcast</strong></span>
                <span>✦ Version: <strong className="text-white">1.5.0+ (Free &amp; Premium)</strong></span>
                <span>✦ OS: <strong className="text-white">Windows / Linux / macOS / Android</strong></span>
                <span>✦ BIOS: <strong className="text-white">Optional (HLE built-in)</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">

        {/* Sidebar */}
        <aside className="lg:w-72 shrink-0">
          <div className="sticky top-4 space-y-4">
            {/* Search */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Search This Guide</h3>
              <input
                type="text"
                placeholder="Search Redream topics..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full bg-slate-900/80 border border-slate-600/50 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500/50"
              />
              {searchResults.length > 0 && (
                <div className="mt-2 space-y-1">
                  {searchResults.map((r) => {
                    const section = tocSections.find((s) => s.label === r);
                    return (
                      <button
                        key={r}
                        onClick={() => section && scrollTo(section.id)}
                        className="w-full text-left text-xs text-blue-400 hover:text-blue-300 px-2 py-1 rounded hover:bg-slate-700/50 transition-colors"
                      >
                        → {r}
                      </button>
                    );
                  })}
                </div>
              )}
              {searchQuery && searchResults.length === 0 && (
                <p className="mt-2 text-xs text-slate-500">No results found.</p>
              )}
            </div>

            {/* TOC */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Table of Contents</h3>
              <nav className="space-y-1">
                {tocSections.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      activeSection === id
                        ? "bg-blue-600/20 text-blue-400 font-medium"
                        : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Quick Facts */}
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-3">Quick Facts</h3>
              <dl className="space-y-2 text-sm">
                {[
                  ["Platform", "Sega Dreamcast"],
                  ["Emulator", "Redream 1.5.0+"],
                  ["OS", "Windows / Linux / macOS"],
                  ["BIOS Required", "Optional (HLE)"],
                  ["ROM Format", ".cdi / .gdi / .chd"],
                  ["Input", "SDL2 / XInput"],
                  ["4K Support", "Premium Only"],
                  ["Frontend", "LaunchBox / BigBox"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-white font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </aside>

        {/* Content */}
        <main className="flex-1 min-w-0 space-y-12">

          {/* Overview */}
          <section id="overview" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
            <div className="prose prose-invert prose-slate max-w-none">
              <p className="text-slate-300 leading-relaxed mb-4">
                Redream is unique among emulators. Unlike legacy Dreamcast emulators that rely on complex, decentralized plugin systems and endless per-game configuration hacks, Redream utilizes a <strong className="text-white">monolithic, standalone design</strong>. Its philosophy is simple: <em>sane defaults over endless tuning</em>. Redream assumes it knows the hardware requirements better than the user — and 99% of the time, it is correct.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you try to treat Redream like a highly tweakable, hack-heavy emulator, you will degrade its stability. This guide walks you through exactly how to work with Redream's architecture, when to automate, and — crucially — <strong className="text-white">when to step back and do nothing</strong>.
              </p>
              <div className="bg-blue-900/20 border border-blue-700/40 rounded-xl p-5 mt-6">
                <h3 className="text-blue-300 font-semibold mb-2">If You Only Remember One Thing</h3>
                <p className="text-slate-300 text-sm">
                  Redream's lack of knobs is a feature, not a bug. Everything is driven by a single global <code className="text-blue-300 bg-slate-800 px-1 rounded">redream.cfg</code> file. Do not fight the architecture — work with it.
                </p>
              </div>
            </div>
          </section>

          {/* Step 1: Core Setup */}
          <section id="core-setup" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Step 1: Core Setup</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">1.1 Download Redream</h3>
                <p className="text-slate-300 mb-4">
                  Download the latest Redream build from <strong className="text-white">redream.io</strong>. There are two tiers:
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-700/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-800/80 border-b border-slate-700/50">
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Tier</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Max Resolution</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Widescreen Hacks</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Cost</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-700/30">
                        <td className="px-4 py-3 text-white font-medium">Free</td>
                        <td className="px-4 py-3 text-slate-300">720p</td>
                        <td className="px-4 py-3 text-slate-400">No</td>
                        <td className="px-4 py-3 text-emerald-400">Free</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-white font-medium">Premium</td>
                        <td className="px-4 py-3 text-slate-300">4K (2160p)</td>
                        <td className="px-4 py-3 text-emerald-400">Yes</td>
                        <td className="px-4 py-3 text-blue-300">One-time purchase</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-slate-400 text-sm mt-3">
                  For arcade cabinet builds targeting 1080p or 4K displays, Premium is strongly recommended.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">1.2 BIOS Configuration</h3>
                <p className="text-slate-300 mb-3">
                  Redream includes a built-in HLE (High-Level Emulation) BIOS and can run without a real BIOS file. However, for maximum compatibility — especially for games that rely on the Dreamcast's boot screen or memory card management — providing the original <code className="text-blue-300 bg-slate-800 px-1 rounded">dc_boot.bin</code> is recommended.
                </p>
                <div className="bg-amber-900/20 border border-amber-700/40 rounded-xl p-4">
                  <p className="text-amber-300 text-sm font-medium">Important</p>
                  <p className="text-slate-300 text-sm mt-1">
                    Only use a BIOS file you have legally obtained from your own Dreamcast console. Never download BIOS files from the internet. This guide does not link to BIOS sources.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">1.3 The Global Config Philosophy</h3>
                <p className="text-slate-300 mb-3">
                  The biggest mental hurdle for users coming from other emulators is Redream's lack of a traditional "per-game override" system. Everything is driven by a single <code className="text-blue-300 bg-slate-800 px-1 rounded">redream.cfg</code> file — the absolute authority.
                </p>
                <ul className="space-y-2 text-slate-300 text-sm">
                  <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">▸</span><span><strong className="text-white">Settings are few and broad:</strong> You control the renderer backend, resolution, audio, and global input mappings.</span></li>
                  <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">▸</span><span><strong className="text-white">No per-game tweaks:</strong> If a game behaves differently, it is usually due to the emulator version or renderer — not a missing setting you need to toggle.</span></li>
                  <li className="flex items-start gap-2"><span className="text-blue-400 mt-0.5">▸</span><span><strong className="text-white">Restraint is mandatory:</strong> Do not "fix" missing options. They are missing by design.</span></li>
                </ul>
              </div>

              {/* Video 1 */}
              <div className="rounded-xl overflow-hidden border border-slate-700/50 bg-slate-800/40">
                <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/50">
                  <p className="text-sm font-semibold text-white">▶ Redream Quick Setup Guide &amp; What You're Paying For</p>
                  <p className="text-xs text-slate-400 mt-0.5">Warped Polygon · Covers initial library setup, Premium features, and resolution scaling</p>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/kt9rXw8FifU"
                    title="Redream Quick Setup Guide & What You're Paying For"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: Graphics & Rendering */}
          <section id="graphics-rendering" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Step 2: Graphics &amp; Rendering</h2>

            <div className="space-y-6">
              <p className="text-slate-300">
                Redream supports modern APIs including Vulkan, OpenGL, and Direct3D (depending on your platform). Switching renderers is one of the few meaningful controls you have — and knowing when to switch is critical.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">Vulkan — The Thin Driver</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Excellent for performance and low CPU overhead. Because it forces the emulator to manually manage memory and synchronization, it can occasionally clash with specific GPU drivers. <strong className="text-white">Start here.</strong>
                  </p>
                </div>
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">OpenGL — The Thick Driver</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    If you experience visual artifacts (phantom lines, missing textures, invisible text) while using Vulkan, you have hit the Intervention Threshold. Switch to OpenGL — it trades a tiny bit of raw performance for maximum stability.
                  </p>
                </div>
              </div>

              <div className="bg-blue-900/20 border border-blue-700/40 rounded-xl p-5">
                <h3 className="text-blue-300 font-semibold mb-2">The Restart Rule</h3>
                <p className="text-slate-300 text-sm">
                  Renderer switching requires destroying the entire graphics context. You <strong className="text-white">must restart Redream</strong> for a renderer switch to cleanly apply. Do not simply close the settings menu and expect the change to take effect.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">2.1 Resolution Scaling</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-700/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-800/80 border-b border-slate-700/50">
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Setting</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Output</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Tier Required</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["1x (Native)", "480p", "Free", "Original hardware resolution"],
                        ["2x", "960p", "Free", "Clean upscale, minimal artifacts"],
                        ["3x", "1440p", "Free", "Good balance for 1080p monitors"],
                        ["4x", "1920p", "Premium", "Near-4K, requires strong GPU"],
                        ["8x", "3840p (4K)", "Premium", "Maximum fidelity, high GPU load"],
                      ].map(([s, o, t, n]) => (
                        <tr key={s} className="border-b border-slate-700/30 last:border-0">
                          <td className="px-4 py-3 text-white font-medium">{s}</td>
                          <td className="px-4 py-3 text-slate-300">{o}</td>
                          <td className={`px-4 py-3 font-medium ${t === "Premium" ? "text-blue-300" : "text-emerald-400"}`}>{t}</td>
                          <td className="px-4 py-3 text-slate-400">{n}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Step 3: Input Configuration */}
          <section id="input-config" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Step 3: Input Configuration</h2>

            <div className="space-y-6">
              <p className="text-slate-300">
                Redream's input handling is intentionally simple, global, and focus-forgiving. It uses the <strong className="text-white">SDL2 controller database</strong> to automatically detect and configure inputs via XInput.
              </p>

              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">3.1 Automatic Detection</h3>
                <p className="text-slate-300 mb-3">
                  Connect your controller before launching Redream. If it is an XInput-compatible device (Xbox controller, most modern arcade encoders), Redream will detect and configure it automatically. No manual mapping required in most cases.
                </p>
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
                  <p className="text-sm font-semibold text-white mb-2">If Automatic Detection Fails</p>
                  <p className="text-slate-300 text-sm">
                    Open Settings → Input and map your controller manually. This writes hard-coded values to <code className="text-blue-300 bg-slate-800 px-1 rounded">redream.cfg</code>, bypassing the automatic logic. There are no per-game input profiles — the global mapping applies to all games.
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">3.2 Arcade Hardware Recommendations</h3>
                <div className="overflow-x-auto rounded-xl border border-slate-700/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-800/80 border-b border-slate-700/50">
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Hardware</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Best For</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Sanwa JLF-TP-8YT", "Fighting games (Soul Calibur, DOA2)", "Standard 8-way, smooth throw"],
                        ["Seimitsu LS-32", "Shooters (Ikaruga, Giga Wing)", "Tighter throw, precise diagonals"],
                        ["Sanwa OBSF-30 Buttons", "All genres", "Industry standard, responsive"],
                        ["Brook Universal Fight Board", "Encoder", "XInput, plug-and-play with SDL2"],
                        ["Zero Delay Encoder", "Budget builds", "DirectInput — may need manual mapping"],
                      ].map(([h, b, n]) => (
                        <tr key={h} className="border-b border-slate-700/30 last:border-0">
                          <td className="px-4 py-3 text-white font-medium">{h}</td>
                          <td className="px-4 py-3 text-slate-300">{b}</td>
                          <td className="px-4 py-3 text-slate-400">{n}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* Step 4: VMU & Saving */}
          <section id="vmu-saving" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Step 4: VMU &amp; Saving</h2>

            <div className="space-y-6">
              <p className="text-slate-300">
                Redream simulates original Dreamcast hardware by providing <strong className="text-white">four shared Virtual Memory Unit (VMU) files</strong> — <code className="text-blue-300 bg-slate-800 px-1 rounded">vmu0.bin</code> through <code className="text-blue-300 bg-slate-800 px-1 rounded">vmu3.bin</code>. Each has only <strong className="text-white">200 blocks</strong> of storage.
              </p>

              {/* Video 2 */}
              <div className="rounded-xl overflow-hidden border border-slate-700/50 bg-slate-800/40">
                <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/50">
                  <p className="text-sm font-semibold text-white">▶ Dreamcast Emulation Ultimate Guide — Redream Saving Methods</p>
                  <p className="text-xs text-slate-400 mt-0.5">TheGameBreakersUK · VMU management vs. Save States — a must-watch for large libraries</p>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/TNej8-eH4cE"
                    title="Dreamcast Emulation Ultimate Guide - Redream Saving Methods"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">Method 1: VMU Files (Authentic)</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Saves to <code className="text-blue-300 bg-slate-800 px-1 rounded">vmu0.bin</code> exactly as original hardware would. Preserves game-specific save data including unlocks and progress. The authentic method — but limited to 200 blocks per card.
                  </p>
                </div>
                <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">Method 2: Save States</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    Instant snapshots of emulator state. Useful for resuming mid-session but not a substitute for VMU saves. Some games behave unexpectedly when loaded from a save state rather than a VMU save.
                  </p>
                </div>
              </div>

              <div className="bg-amber-900/20 border border-amber-700/40 rounded-xl p-5">
                <h3 className="text-amber-300 font-semibold mb-2">The VMU Full Problem</h3>
                <p className="text-slate-300 text-sm">
                  High-fidelity games like <strong className="text-white">Shenmue</strong> can consume half a VMU card instantly. For large libraries, use the <strong className="text-white">LaunchBox "Per-Game VMUs" plugin</strong> — it dynamically swaps the <code className="text-blue-300 bg-slate-800 px-1 rounded">vmu0.bin</code> file based on the game being launched, giving every game its own dedicated memory card while preserving Redream's global architecture.
                </p>
              </div>
            </div>
          </section>

          {/* Step 5: Arcade Configuration */}
          <section id="arcade-config" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Step 5: Arcade Cabinet Configuration</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">5.1 LaunchBox / BigBox Integration</h3>
                <p className="text-slate-300 mb-4">
                  Redream integrates cleanly with LaunchBox and BigBox. The emulator accepts the ROM path as a command-line argument and launches directly into the game.
                </p>
                <div className="overflow-x-auto rounded-xl border border-slate-700/50">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-800/80 border-b border-slate-700/50">
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">LaunchBox Setting</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Value</th>
                        <th className="text-left px-4 py-3 text-slate-300 font-semibold">Notes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Emulator Path", "redream.exe", "Point to your Redream installation"],
                        ["Command-Line Parameters", '"%romfile%"', "ROM path passed directly"],
                        ["Platform", "Sega Dreamcast", "Enables correct metadata scraping"],
                        ["Per-Game VMUs Plugin", "Enabled", "Recommended for large libraries"],
                        ["Exit Method", "Close Window", "Redream closes cleanly on window close"],
                      ].map(([s, v, n]) => (
                        <tr key={s} className="border-b border-slate-700/30 last:border-0">
                          <td className="px-4 py-3 text-white font-medium">{s}</td>
                          <td className="px-4 py-3 text-blue-300 font-mono text-xs">{v}</td>
                          <td className="px-4 py-3 text-slate-400">{n}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Video 3 */}
              <div className="rounded-xl overflow-hidden border border-slate-700/50 bg-slate-800/40">
                <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/50">
                  <p className="text-sm font-semibold text-white">▶ Dreamcast — LaunchBox Tutorial</p>
                  <p className="text-xs text-slate-400 mt-0.5">Unbroken Software, LLC · Full walkthrough: Redream setup, game import, and BigBox integration</p>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/DFfADnB-EgQ"
                    title="Dreamcast - LaunchBox Tutorial"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-blue-300 mb-3">5.2 Kiosk Mode &amp; Fullscreen</h3>
                <p className="text-slate-300 mb-3">
                  Redream launches in windowed mode by default. For arcade cabinet use, enable fullscreen in Settings → Video. The emulator respects the global fullscreen setting across all games — no per-game override needed.
                </p>
                <div className="bg-blue-900/20 border border-blue-700/40 rounded-xl p-4">
                  <p className="text-blue-300 text-sm font-medium">Alt+Enter Shortcut</p>
                  <p className="text-slate-300 text-sm mt-1">
                    Press <code className="text-blue-300 bg-slate-800 px-1 rounded">Alt+Enter</code> to toggle between Exclusive Fullscreen and Windowed mode at any time. This is especially useful when troubleshooting display issues without restarting the emulator.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Edge Cases */}
          <section id="edge-cases" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Edge Cases &amp; Advanced Configuration</h2>

            <div className="space-y-6">
              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-2">Edge Case A: Widescreen Stretching</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-3">
                  <strong className="text-amber-300">The Issue:</strong> Playing a 4:3 Dreamcast game on a 16:9 monitor. Using the global "Stretch" video setting distorts geometry and ruins visual integrity.
                </p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  <strong className="text-emerald-300">The Solution:</strong> Do not stretch the image. Instead, use <strong className="text-white">Widescreen Hacks</strong> via Redream's Manage Cheats menu (Premium only). These inject code directly into the CPU during JIT translation, modifying the game's internal FOV and projection matrices. It renders geometry to the edge of your screen without distortion. Objects may "pop in" on peripheral edges, but core geometry remains accurate.
                </p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-2">Edge Case B: VMU Full for Large Libraries</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-3">
                  <strong className="text-amber-300">The Issue:</strong> Four shared VMU files with only 200 blocks each fill up quickly across a large library.
                </p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  <strong className="text-emerald-300">The Solution:</strong> Use the LaunchBox "Per-Game VMUs" plugin. This dynamically swaps <code className="text-blue-300 bg-slate-800 px-1 rounded">vmu0.bin</code> based on the game being launched, giving every game its own dedicated memory card while preserving Redream's global architecture.
                </p>
              </div>

              <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-5">
                <h3 className="text-white font-semibold mb-2">Edge Case C: Alt-Tab Focus Loss on 4K Monitors</h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-3">
                  <strong className="text-amber-300">The Issue:</strong> Tabbing out of Redream on a high-resolution (4K) monitor can cause the window to resize erratically or the game to crash.
                </p>
                <p className="text-slate-300 text-sm leading-relaxed">
                  <strong className="text-emerald-300">The Solution:</strong> Press <code className="text-blue-300 bg-slate-800 px-1 rounded">Alt+Enter</code> first to drop from Exclusive Fullscreen into Windowed mode. Alt-tab, do your business, click back into the window, then press <code className="text-blue-300 bg-slate-800 px-1 rounded">Alt+Enter</code> to restore Fullscreen.
                </p>
              </div>
            </div>
          </section>

          {/* Top Titles */}
          <section id="top-titles" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Top Dreamcast Titles for Arcade Cabinets</h2>
            <div className="overflow-x-auto rounded-xl border border-slate-700/50">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-800/80 border-b border-slate-700/50">
                    <th className="text-left px-4 py-3 text-slate-300 font-semibold">Title</th>
                    <th className="text-left px-4 py-3 text-slate-300 font-semibold">Genre</th>
                    <th className="text-left px-4 py-3 text-slate-300 font-semibold">Compatibility</th>
                    <th className="text-left px-4 py-3 text-slate-300 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Soul Calibur", "Fighting", "Excellent", "Arcade-perfect port, 60fps"],
                    ["Marvel vs. Capcom 2", "Fighting", "Excellent", "Best home version, 4-button layout"],
                    ["Power Stone / Power Stone 2", "Arena Fighter", "Excellent", "4-player, ideal for cabinet"],
                    ["Crazy Taxi", "Racing/Action", "Excellent", "Arcade original, analog recommended"],
                    ["Jet Set Radio", "Action", "Excellent", "Widescreen hack available"],
                    ["Resident Evil — Code: Veronica", "Survival Horror", "Excellent", "VMU saves required"],
                    ["Sonic Adventure 1 &amp; 2", "Platformer", "Excellent", "VMU saves required"],
                    ["Dead or Alive 2", "Fighting", "Excellent", "Excellent with Sanwa JLF"],
                    ["Virtua Tennis", "Sports", "Excellent", "2-player, great for cocktail cabinets"],
                    ["House of the Dead 2", "Light Gun", "Excellent", "Requires Sinden/AimTrak light gun"],
                    ["Ikaruga", "Shooter", "Excellent", "Seimitsu LS-32 recommended"],
                    ["Shenmue", "Adventure", "Excellent", "VMU-heavy — use Per-Game VMUs plugin"],
                  ].map(([t, g, c, n]) => (
                    <tr key={t} className="border-b border-slate-700/30 last:border-0">
                      <td className="px-4 py-3 text-white font-medium" dangerouslySetInnerHTML={{ __html: t }} />
                      <td className="px-4 py-3 text-slate-300">{g}</td>
                      <td className="px-4 py-3 text-emerald-400 font-medium">{c}</td>
                      <td className="px-4 py-3 text-slate-400">{n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Troubleshooting</h2>
            <div className="space-y-3">
              {[
                {
                  issue: "Black screen on launch",
                  cause: "Renderer incompatibility or missing BIOS",
                  fix: "Switch from Vulkan to OpenGL in Settings → Video. Restart Redream. If the issue persists, provide a real dc_boot.bin BIOS file.",
                },
                {
                  issue: "Visual artifacts (phantom lines, missing textures)",
                  cause: "Vulkan driver conflict",
                  fix: "Switch to OpenGL renderer. Restart Redream. This is the Intervention Threshold — OpenGL is the correct solution.",
                },
                {
                  issue: "Controller not detected",
                  cause: "Non-XInput device or driver issue",
                  fix: "Open Settings → Input and map manually. Ensure your encoder is in XInput mode if supported. Brook Universal Fight Board is recommended for guaranteed compatibility.",
                },
                {
                  issue: "VMU Full / saves not working",
                  cause: "200-block VMU limit exceeded",
                  fix: "Install the LaunchBox Per-Game VMUs plugin. This gives each game its own dedicated VMU file.",
                },
                {
                  issue: "Game runs slowly / stutters",
                  cause: "Resolution too high for GPU",
                  fix: "Reduce resolution scaling in Settings → Video. Drop from 8x to 4x or 3x. Vulkan generally performs better than OpenGL for performance-intensive titles.",
                },
                {
                  issue: "Window resizes erratically after Alt-Tab",
                  cause: "Exclusive Fullscreen + 4K monitor conflict",
                  fix: "Use Alt+Enter to switch to Windowed mode before Alt-Tabbing. Restore Fullscreen with Alt+Enter when done.",
                },
              ].map(({ issue, cause, fix }) => (
                <div key={issue} className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-4">
                  <p className="text-white font-semibold mb-1">{issue}</p>
                  <p className="text-slate-400 text-sm mb-2"><span className="text-amber-400">Cause:</span> {cause}</p>
                  <p className="text-slate-300 text-sm"><span className="text-emerald-400">Fix:</span> {fix}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Legal */}
          <section id="legal" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">Legal &amp; Compliance</h2>
            <div className="bg-slate-800/60 border border-slate-700/50 rounded-xl p-6 space-y-3 text-slate-300 text-sm leading-relaxed">
              <p>
                Redream is a legally distributed, open-source Dreamcast emulator. The emulator itself is free to download and use. The Premium upgrade is a paid license for additional features.
              </p>
              <p>
                <strong className="text-white">BIOS files:</strong> The Dreamcast BIOS (<code className="text-blue-300 bg-slate-800 px-1 rounded">dc_boot.bin</code>) is copyrighted by Sega. You may only use a BIOS file you have personally dumped from a Dreamcast console you own. This guide does not link to BIOS download sources.
              </p>
              <p>
                <strong className="text-white">ROM files:</strong> Dreamcast game disc images are copyrighted by their respective publishers. You may only use disc images you have personally created from discs you own. This guide does not link to ROM or ISO download sites.
              </p>
              <p>
                <strong className="text-white">Commercial use:</strong> If you are operating a commercial arcade cabinet with Redream installed, ensure you have obtained the appropriate licenses for any software running on the machine.
              </p>
            </div>
          </section>

          {/* More Guides */}
          <section id="more-guides" className="scroll-mt-4">
            <h2 className="text-2xl font-bold text-white mb-4">More Emulator Guides</h2>
            <p className="text-slate-400 mb-4">
              Explore our full library of arcade cabinet emulation guides — each one built to the same standard as this one.
            </p>
            <Link
              href="/emulation-guides"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              ← Back to All Emulator Guides
            </Link>
          </section>

        </main>
      </div>
    </>
  );
}
