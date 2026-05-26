import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Search, ChevronRight } from "lucide-react";

export default function PPSSPPGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  const sections = [
    { id: "introduction", title: "Introduction to PPSSPP" },
    { id: "system-requirements", title: "System Requirements & Hardware" },
    { id: "installation", title: "Installation & Initial Setup" },
    { id: "controller-configuration", title: "Controller Configuration" },
    { id: "graphics-performance", title: "Graphics & Performance" },
    { id: "audio-settings", title: "Audio Settings" },
    { id: "game-configurations", title: "Game-Specific Configurations" },
    { id: "kiosk-setup", title: "Kiosk / Attract Mode Setup" },
    { id: "troubleshooting", title: "Troubleshooting" },
    { id: "legal-compliance", title: "Legal & Compliance" },
    { id: "ready-to-skip", title: "Ready to Skip the DIY Process?" },
  ];

  const filteredSections = sections.filter((section) =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = sections.map((s) => ({
        id: s.id,
        element: document.getElementById(s.id),
      }));
      for (const { id, element } of sectionElements) {
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;
    const existingHighlights = article.querySelectorAll("mark.search-highlight");
    existingHighlights.forEach((mark) => {
      const parent = mark.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(mark.textContent || ""), mark);
        parent.normalize();
      }
    });
    if (searchQuery.length < 2) {
      setMatchCount(0);
      return;
    }
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "MARK"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const textNodes: Text[] = [];
    let node;
    while ((node = walker.nextNode())) textNodes.push(node as Text);
    let count = 0;
    const regex = new RegExp(`(${searchQuery})`, "gi");
    textNodes.forEach((textNode) => {
      const text = textNode.textContent || "";
      if (regex.test(text)) {
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        text.replace(regex, (match, _p1, offset) => {
          fragment.appendChild(document.createTextNode(text.slice(lastIndex, offset)));
          const mark = document.createElement("mark");
          mark.className = "search-highlight";
          mark.style.backgroundColor = "#f97316";
          mark.style.color = "#000";
          mark.textContent = match;
          fragment.appendChild(mark);
          lastIndex = offset + match.length;
          count++;
          return match;
        });
        fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
        textNode.parentNode?.replaceChild(fragment, textNode);
      }
    });
    setMatchCount(count);
  }, [searchQuery]);

  useEffect(() => {
    document.title = "PPSSPP Arcade Cabinet Setup: The Definitive PSP Emulator Guide | G&G Arcade";
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://ggarcadeai.com" },
            { "@type": "ListItem", position: 2, name: "Emulation Guides", item: "https://ggarcadeai.com/emulation-guides" },
            { "@type": "ListItem", position: 3, name: "PPSSPP", item: "https://ggarcadeai.com/emulation-guides/ppsspp" },
          ],
        },
        {
          "@type": "TechArticle",
          headline: "PPSSPP Arcade Cabinet Setup: The Definitive PSP Emulator Guide",
          description: "Comprehensive guide to configuring the PPSSPP emulator for arcade cabinets, covering hardware specs, rendering backends, controller mapping, per-game overrides, kiosk mode, and advanced troubleshooting.",
          author: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
          publisher: { "@type": "Organization", name: "G&G Arcade", logo: { "@type": "ImageObject", url: "https://ggarcadeai.com/logo.png" } },
          datePublished: "2026-03-07",
          dateModified: "2026-03-07",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://ggarcadeai.com/emulation-guides/ppsspp" },
          articleSection: "Emulation Guides",
          keywords: "PPSSPP, PSP emulator, arcade cabinet, PlayStation Portable, controller mapping, Vulkan, per-game override, kiosk mode, PPSSPP setup guide",
        },
      ],
    });
    document.head.appendChild(script);
    return () => {
      const s = document.querySelector('script[type="application/ld+json"]');
      if (s && s.textContent?.includes("PPSSPP")) s.remove();
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <ReadingProgressBar />
      <Navigation />

      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="flex items-center gap-6 mb-6">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/ppsspp-gold-logo_fa0fe3ed.jpg"
            alt="PPSSPP Gold Emulator Logo"
            className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-xl"
          />
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-orange-400 via-amber-400 to-yellow-300 bg-clip-text text-transparent">
            PPSSPP PSP Arcade Cabinet Setup Guide
          </h1>
        </div>
        <p className="text-xl text-slate-300 mb-8">
          The definitive professional guide to configuring PPSSPP for arcade cabinets—from controller mapping and Vulkan optimization to per-game overrides and kiosk mode
        </p>

        {/* Search Bar */}
        <div className="bg-slate-900/50 border border-orange-500/20 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Search className="text-orange-400" size={20} />
            <input
              type="text"
              placeholder="Search this guide... (e.g. Vulkan, controller, kiosk)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-500"
            />
          </div>
          {matchCount > 0 && (
            <div className="text-sm text-orange-400 mt-2">
              {matchCount} {matchCount === 1 ? "match" : "matches"} found
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Table of Contents */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-slate-900/50 border border-orange-500/20 rounded-lg p-6">
              <h2 className="text-xl font-bold text-orange-400 mb-4">Table of Contents</h2>
              <nav className="space-y-2">
                {filteredSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`flex items-center gap-2 py-2 px-3 rounded transition-all text-sm ${
                      activeSection === section.id
                        ? "bg-orange-500/20 text-orange-400 border-l-4 border-orange-400"
                        : "text-slate-400 hover:text-orange-400 hover:bg-slate-800/50"
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    <ChevronRight size={14} className="shrink-0" />
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Article Content */}
          <article className="lg:col-span-3 prose prose-invert prose-orange max-w-none">

            {/* Section 1: Introduction */}
            <section id="introduction" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Introduction to PPSSPP</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                <strong className="text-white">PPSSPP</strong> stands for <em>PlayStation Portable Simulator Suitable for Playing Portably</em>. It is an open-source, high-level emulator (HLE) designed to translate the complex instructions of the PSP's MIPS-based architecture into efficient execution calls for modern host systems. Unlike low-level emulators that simulate hardware cycle-by-cycle, PPSSPP simulates the PSP operating system as seen by the game—making it extraordinarily fast while requiring per-game "hacks" to fix specific graphical or timing issues.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                The PSP library is uniquely suited for arcade cabinets because it is packed with arcade ports, fighting games, beat-'em-ups, and racing titles originally designed for quick, bite-sized sessions. Because the original PSP had limited physical controls—one analog nub, a D-pad, four face buttons, and two shoulder buttons—almost its entire library maps perfectly to a standard 6-button or 8-button arcade joystick layout without compromise.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                As of this writing, PPSSPP is constantly evolving, recently adding native CHD support and RetroAchievements integration. Always download the latest stable release directly from the official website: <strong className="text-orange-300">ppsspp.org</strong>. Avoid third-party repackagers to ensure the cleanest, most secure build.
              </p>

              {/* Callout */}
              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  PPSSPP is a <strong className="text-white">High-Level Emulator (HLE)</strong>. It simulates the PSP OS as seen by the game rather than emulating the full hardware chips cycle-by-cycle. This makes it incredibly fast, but also means "hacks" and per-game settings are often necessary to fix specific graphical or timing issues.
                </p>
              </div>
            </section>

            {/* Section 2: System Requirements */}
            <section id="system-requirements" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">System Requirements & Hardware</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                PPSSPP is one of the most highly optimized emulators available. At minimum, any reasonably modern CPU and any GPU supporting OpenGL 2.0/3.0 will boot games. For a proper arcade cabinet experience, however, the recommended configuration is a modern multi-core processor paired with a GPU supporting the Vulkan API—which offloads CPU overhead and utilizes multi-threading critical for pushing 3D games to 1080p or 4K resolutions.
              </p>

              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-500/20">
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">Tier</th>
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">CPU</th>
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">GPU</th>
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">Max Resolution</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border border-slate-700/50">
                      <td className="p-3 text-slate-300 border border-slate-700/50">Minimum</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">Any modern dual-core</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">OpenGL 2.0 capable</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">1x–2x (480p)</td>
                    </tr>
                    <tr className="border border-slate-700/50 bg-slate-800/30">
                      <td className="p-3 text-slate-300 border border-slate-700/50">Recommended</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">Modern quad-core+</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">Vulkan-capable GPU</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">4x–5x (1080p–1440p)</td>
                    </tr>
                    <tr className="border border-slate-700/50">
                      <td className="p-3 text-orange-300 font-semibold border border-slate-700/50">G&G Beelink Mini PC</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">Modern multi-core, 32GB RAM</td>
                      <td className="p-3 text-slate-300 border border-slate-700/50">Integrated / Vulkan</td>
                      <td className="p-3 text-green-400 font-semibold border border-slate-700/50">5x+ — Massive Overkill ✓</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Dedicated GPU vs. Integrated Graphics</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                PPSSPP runs remarkably well on integrated graphics (iGPUs) because PSP textures are inherently low-resolution. However, if you plan to upscale textures using xBRZ or push the internal rendering resolution to 4x (1080p) or higher, a dedicated GPU or a powerful modern APU is highly beneficial. The G&G Arcade Beelink Mini PC with 32GB RAM and a 4TB NVMe SSD is massive overkill for baseline PPSSPP—on this machine, you can safely set rendering resolution to 4x or 5x, enable 16x Anisotropic filtering, and use the Vulkan backend for a flawless, locked 60FPS across 99% of the PSP library.
              </p>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Rendering Backends Supported</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                PPSSPP supports three primary APIs on Windows:
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex gap-3 text-slate-300">
                  <span className="text-orange-400 font-bold shrink-0">Vulkan</span>
                  <span>The modern standard. Highly recommended. Supports multi-threading and advanced presentation modes (like Mailbox for VRR displays) that reduce latency. Use this as your global default.</span>
                </li>
                <li className="flex gap-3 text-slate-300">
                  <span className="text-amber-400 font-bold shrink-0">Direct3D 11</span>
                  <span>An excellent, highly compatible fallback for Windows users if Vulkan exhibits game-specific glitches. Use this as a per-game override for titles like the God of War series.</span>
                </li>
                <li className="flex gap-3 text-slate-300">
                  <span className="text-slate-400 font-bold shrink-0">OpenGL</span>
                  <span>The legacy compatibility option. Slower on multi-core setups, but necessary for older hardware or specific edge-case titles.</span>
                </li>
              </ul>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Set your global backend to <strong className="text-white">Vulkan</strong>. It is the most efficient API for modern hardware. Only switch to Direct3D 11 on a per-game basis if a specific title (like the God of War series) exhibits driver-level instability.
                </p>
              </div>
            </section>

            {/* Section 3: Installation */}
            <section id="installation" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Installation & Initial Setup</h2>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Step-by-Step Setup</h3>
              <ol className="space-y-4 mb-6">
                {[
                  { step: "1", title: "Download", desc: "Go to ppsspp.org and download the .zip (Portable) version for arcade cabinets. The portable version keeps all configuration files (ppsspp.ini) and save data neatly inside the emulator's root folder (/memstick/PSP/SYSTEM/), making backups and frontend integration much easier." },
                  { step: "2", title: "Extract", desc: "Unzip the folder to your dedicated emulation drive (e.g., D:\\Emulators\\PPSSPP). Keeping emulators on a secondary drive separate from the OS drive improves load times and organization." },
                  { step: "3", title: "First Launch", desc: "Run PPSSPPWindows64.exe. The emulator will generate its default folder structure, creating the memstick directory automatically. No additional configuration is needed to reach the main menu." },
                  { step: "4", title: "Set Game Directory", desc: "Click Browse on the main menu and point PPSSPP to your ROMs folder. The emulator will scan and display all compatible game files." },
                ].map(({ step, title, desc }) => (
                  <li key={step} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-400 flex items-center justify-center text-orange-400 font-bold shrink-0 mt-0.5">{step}</div>
                    <div>
                      <p className="text-white font-semibold mb-1">{title}</p>
                      <p className="text-slate-300">{desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Do I Need BIOS Files?</h3>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-6">
                <p className="text-green-300 font-bold mb-1">✓ No BIOS Required</p>
                <p className="text-slate-300">
                  Unlike PS1 or PS2 emulators, PPSSPP does <strong className="text-white">not</strong> require original firmware or BIOS files to run. It simulates the internal operating system completely. This is one of PPSSPP's greatest strengths for arcade cabinet deployment.
                </p>
              </div>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Supported File Formats</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[
                  { fmt: ".ISO", desc: "Uncompressed. Highest stability. Recommended for arcade use." },
                  { fmt: ".CSO", desc: "Compressed ISO. Saves space with minimal performance cost." },
                  { fmt: ".PBP", desc: "EBOOT format. Used for PSP downloadable titles." },
                  { fmt: ".CHD", desc: "Best compression-to-performance ratio. Natively supported since v1.17." },
                ].map(({ fmt, desc }) => (
                  <div key={fmt} className="bg-slate-800/50 border border-orange-500/20 rounded-lg p-3">
                    <p className="text-orange-400 font-bold text-lg mb-1">{fmt}</p>
                    <p className="text-slate-400 text-xs">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Use the <strong className="text-white">Portable (.zip) install</strong> for arcade cabinets. It prevents PPSSPP from burying critical configuration files in the Windows Documents folder, ensuring your entire setup remains modular and easy to migrate.
                </p>
              </div>
              {/* Video: Quick Start */}
              <div className="my-8">
                <p className="text-amber-300 font-semibold mb-3">📺 Video: Quick Start Overview (2025)</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-orange-500/30" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/xkWiUBAfwQg"
                    title="PPSSPP Emulator Setup on PC 2025"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
              {/* Video: Full Setup Guide */}
              <div className="my-8">
                <p className="text-amber-300 font-semibold mb-3">📺 Video: Complete Setup Guide — Download, Settings & Controller Mapping</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-orange-500/30" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/wxWFiJqMAAM"
                    title="PPSSPP Complete Setup Guide 2024"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 4: Controller Configuration */}
            <section id="controller-configuration" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Controller Configuration for Arcade Cabinets</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Arcade cabinets present a unique challenge: the PSP has an analog stick, but standard arcade joysticks use digital microswitches. PPSSPP handles this elegantly, but requires deliberate configuration to get the best results.
              </p>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Mapping Buttons</h3>
              <p className="text-slate-300 mb-4">
                Navigate to <strong className="text-white">Settings &gt; Controls &gt; Control Mapping</strong>. Clear the default keyboard mappings to avoid conflicts, then map your arcade encoder (usually recognized as DirectInput or XInput) to the PSP layout.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-800/50 border border-orange-500/20 rounded-lg p-5">
                  <h4 className="text-orange-300 font-bold mb-3">6-Button Arcade Panel Layout</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-300 border-b border-slate-700/50 pb-1">
                      <span className="text-slate-400">Top Row</span>
                      <span>Square (X) · Triangle (Y) · L-Trigger (LB)</span>
                    </div>
                    <div className="flex justify-between text-slate-300 border-b border-slate-700/50 pb-1">
                      <span className="text-slate-400">Bottom Row</span>
                      <span>Cross (A) · Circle (B) · R-Trigger (RB)</span>
                    </div>
                    <div className="flex justify-between text-slate-300 border-b border-slate-700/50 pb-1">
                      <span className="text-slate-400">Joystick</span>
                      <span>D-Pad (primary)</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="text-slate-400">Coin / P1</span>
                      <span>Select / Start</span>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-800/50 border border-amber-500/20 rounded-lg p-5">
                  <h4 className="text-amber-300 font-bold mb-3">Analog Stick on Digital Joystick</h4>
                  <p className="text-slate-300 text-sm mb-3">
                    Most arcade-friendly PSP games use the D-Pad. For 3D games requiring the analog stick, map your digital joystick directions to <strong className="text-white">both</strong> the D-Pad and the Analog Stick (An.Up, An.Down, An.Left, An.Right).
                  </p>
                  <p className="text-slate-400 text-xs">
                    Because arcade sticks are binary (on/off), PPSSPP will simulate a "full tilt" analog input when you press a direction—sufficient for the vast majority of 3D PSP titles.
                  </p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Saving Profiles and Hotkeys</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Controls are saved globally to <code className="bg-slate-800 px-1 rounded text-orange-300">controls.ini</code> in the SYSTEM folder. For kiosk environments, map a dedicated arcade button (or button combination) to the <strong className="text-white">Pause</strong> command in PPSSPP so users can access the menu or exit cleanly.
              </p>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  If you completely ruin your control mapping and lock yourself out of the UI, do not panic. Connect a keyboard, or navigate to <code className="bg-slate-800 px-1 rounded text-orange-300">/memstick/PSP/SYSTEM/</code> and delete <code className="bg-slate-800 px-1 rounded text-orange-300">controls.ini</code>. PPSSPP will safely regenerate default controls on the next launch.
                </p>
              </div>
            </section>

            {/* Section 5: Graphics & Performance */}
            <section id="graphics-performance" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Graphics & Performance Settings</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                PPSSPP is built to upscale legacy 480×272 PSP graphics into stunning modern resolutions. Understanding the right settings for an arcade cabinet environment is the difference between a blurry port and a visually stunning experience.
              </p>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Rendering Resolution for 1080p</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                The native PSP resolution is 480×272. To perfectly fit a 1080p arcade monitor, go to <strong className="text-white">Settings &gt; Graphics</strong> and set <strong className="text-white">Rendering Resolution to 4x PSP</strong>—which outputs 1920×1088, scaling beautifully to fill the screen. On the G&G Beelink Mini PC, you can push to 5x without any performance penalty.
              </p>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Texture Filtering & Upscaling</h3>
              <div className="space-y-4 mb-6">
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Anisotropic Filtering — Set to 16x</p>
                  <p className="text-slate-300 text-sm">Costs almost zero performance on modern GPUs and drastically sharpens textures viewed at shallow angles (like the roads in OutRun 2006). Always enable this.</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Texture Filtering — Auto (with exceptions)</p>
                  <p className="text-slate-300 text-sm">Leave on Auto for most 3D games. <strong className="text-amber-300">Critical Exception:</strong> For 2D pixel-art games like Final Fantasy Tactics, set this to <strong className="text-white">Nearest Neighbor</strong> to prevent sprites from becoming blurry and smeared.</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
                  <p className="text-white font-semibold mb-1">Texture Upscaling (xBRZ) — Use Sparingly</p>
                  <p className="text-slate-300 text-sm">While it smooths 2D elements, aggressive xBRZ settings can make games look like "oil paintings." Test on a per-game basis rather than applying globally.</p>
                </div>
                <div className="bg-slate-800/50 border border-red-500/20 rounded-lg p-4">
                  <p className="text-red-300 font-semibold mb-1">⚠️ Buffered Rendering — Leave ON</p>
                  <p className="text-slate-300 text-sm">This accurately simulates the PSP's VRAM, allowing post-processing effects and preventing black screens. "Skip Buffer Effects" is an aggressive speed hack that sacrifices graphical accuracy—do not use this on a powerful PC like the Beelink.</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Frame Skipping</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Leave frame skipping <strong className="text-white">OFF</strong> on a capable PC. Frame skipping creates artificial micro-stutters and is only intended as a last-resort speed hack for very low-end Android phones. On the G&G Beelink Mini PC, it serves no purpose and actively degrades the experience.
              </p>

               <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  A major source of visual bugs is the choice of Rendering Backend. If a game has missing textures or a black screen, do not blindly alter global settings. Create a <strong className="text-white">Per-Game Override</strong> and switch that specific game from Vulkan to Direct3D 11.
                </p>
              </div>
              {/* Video: Graphics Deep Dive */}
              <div className="my-8">
                <p className="text-amber-300 font-semibold mb-3">📺 Video: PPSSPP Graphics Guide & Best Settings 2025 — Deep Dive (Warped Polygon)</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-orange-500/30" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/6V8qowesrUw"
                    title="PPSSPP Graphics Guide Best Settings 2025"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 6: Audio */}
            <section id="audio-settings" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Audio Settings</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Because rhythm games and fighting games rely heavily on audio cues, latency is critical in an arcade cabinet environment. PPSSPP's audio system is straightforward but has a few important settings to get right.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-800/50 border border-green-500/20 rounded-lg p-5">
                  <h4 className="text-green-300 font-bold mb-2">✓ Recommended Settings</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li><strong className="text-white">Audio Latency:</strong> Set to Low — provides the most responsive sound for arcade controls</li>
                    <li><strong className="text-white">Sound Speed Hack:</strong> OFF — ruins pitch accuracy of game soundtracks</li>
                    <li><strong className="text-white">Backend:</strong> Default (Windows Audio Session API)</li>
                  </ul>
                </div>
                <div className="bg-slate-800/50 border border-red-500/20 rounded-lg p-5">
                  <h4 className="text-red-300 font-bold mb-2">⚠️ Common Audio Issues</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li><strong className="text-white">Crackling:</strong> Almost always a CPU failing to maintain 100% emulation speed—check for thermal throttling</li>
                    <li><strong className="text-white">Stuttering:</strong> Verify frame skipping is OFF; check CPU clock speed in task manager</li>
                    <li><strong className="text-white">Desync:</strong> Disable Sound Speed Hack if enabled</li>
                  </ul>
                </div>
              </div>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  If you experience audio crackling, it is almost always a symptom of your CPU failing to maintain 100% emulation speed—not a flaw in the audio engine. Ensure your PC is not thermal throttling, and verify that frame skipping is off.
                </p>
              </div>
            </section>

            {/* Section 7: Game-Specific Configurations */}
            <section id="game-configurations" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Game-Specific Configurations</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                One of PPSSPP's most powerful features is the <strong className="text-white">Per-Game Override</strong>. This allows you to apply speed hacks or specific API changes to a single Title ID (like <code className="bg-slate-800 px-1 rounded text-orange-300">ULUS10466.ini</code>) without ruining the global <code className="bg-slate-800 px-1 rounded text-orange-300">ppsspp.ini</code> baseline. To create one, launch a game, open the pause menu, and select "Create Game Config."
              </p>

              <h3 className="text-xl font-bold text-amber-300 mb-4">Top 20 PSP Games for Arcade Cabinets</h3>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-orange-500/20">
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">Game Title</th>
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">Genre</th>
                      <th className="text-left p-3 text-orange-300 border border-orange-500/30">Per-Game Override Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Tekken 6", "Fighting", "Runs flawlessly. Native 60FPS. No overrides needed."],
                      ["Soulcalibur: Broken Destiny", "Fighting", "Perfect for 8-button layouts. Flawless performance."],
                      ["Street Fighter Alpha 3 MAX", "Fighting", "Set Texture Filtering to Nearest to preserve sharp 2D pixel sprites."],
                      ["God of War: Ghost of Sparta", "Action / Beat 'em Up", "Switch backend to D3D11 if Vulkan causes crashes. Lock CPU Clock to 333MHz for stable 60FPS."],
                      ["God of War: Chains of Olympus", "Action / Beat 'em Up", "Same as Ghost of Sparta. Uses internal pre-rotation hacks silently."],
                      ["Metal Gear Solid: Peace Walker", "Action / Shooter", "Lock CPU Clock to 333MHz to stabilize intense framerate drops during boss fights."],
                      ["OutRun 2006: Coast 2 Coast", "Racing", "Looks incredible at 4x resolution. Enable 16x Anisotropic filtering. Highly recommended."],
                      ["Ridge Racer", "Racing", "Flawless 60FPS. No overrides needed."],
                      ["Wipeout Pure", "Racing", "Uses a hardcoded internal 'silent override' to read Z-buffers on the CPU for lens flares. Do not force skip buffer effects."],
                      ["MotorStorm: Arctic Edge", "Racing", "Emulation-heavy. May require specific block transfer settings to avoid a black screen."],
                      ["Final Fantasy Tactics: WotL", "Strategy", "Crucial: Set Texture Filtering to Nearest to fix blurry text and sprites."],
                      ["Lumines", "Puzzle / Rhythm", "Keep audio latency on Low for tight rhythm syncing."],
                      ["Crazy Taxi: Fare Wars", "Racing", "Great arcade port. Scales well at 4x resolution."],
                      ["Metal Slug Anthology", "Run & Gun", "Known for native engine input lag. This is the game's fault, not the emulator."],
                      ["Guilty Gear: Judgment", "Fighting", "Maps perfectly to a 6-button fighter layout."],
                      ["Pursuit Force", "Action / Driving", "Override: Force Texture Filtering to Auto. Max quality causes visual artifact lines in the distance."],
                      ["Naruto: Ultimate Ninja Heroes", "Fighting", "Uses an internal silent override for framebuffer creation."],
                      ["Def Jam XX Core", "Fighting", "Sharp 2D sprites. Use Nearest texture filtering."],
                      ["Tron: Evolution", "Action", "Underclock Hack: Set CPU clock to 60MHz to force the game engine to reduce physics calculations, gaining FPS."],
                      ["Power Stone Collection", "Arena Fighter", "Great 3D fighter. Runs smoothly. Excellent for 2-player arcade use."],
                    ].map(([game, genre, notes], i) => (
                      <tr key={game} className={`border border-slate-700/50 ${i % 2 === 0 ? "" : "bg-slate-800/30"}`}>
                        <td className="p-3 text-white font-medium border border-slate-700/50">{game}</td>
                        <td className="p-3 text-orange-300 border border-slate-700/50">{genre}</td>
                        <td className="p-3 text-slate-300 border border-slate-700/50">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-amber-500/10 border-l-4 border-amber-400 rounded-r-lg p-5 my-6">
                <p className="text-amber-300 font-bold mb-1">💡 The Underclocking Paradox</p>
                <p className="text-slate-300">
                  In some laggy games (like Tron: Evolution or Killzone), setting the emulated CPU clock <em>lower</em> (e.g., 60MHz instead of 222MHz) tricks the game engine into skipping heavy physics logic, resulting in a perfectly smooth 60FPS output on your monitor. This is counterintuitive but well-documented behavior.
                </p>
              </div>
            </section>

            {/* Section 8: Kiosk Setup */}
            <section id="kiosk-setup" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Kiosk / Attract Mode Setup</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you are using a frontend like LaunchBox, BigBox, or Batocera, you want PPSSPP to act like a ghost: launch the game seamlessly and exit cleanly when the arcade button is pressed. PPSSPP's command-line interface makes this straightforward.
              </p>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Command-Line Launching</h3>
              <p className="text-slate-300 mb-3">PPSSPP accepts CLI arguments to bypass the user interface entirely:</p>
              <div className="bg-slate-900 border border-orange-500/30 rounded-lg p-4 mb-6 font-mono text-sm">
                <p className="text-slate-400 mb-2"># LaunchBox Emulator Parameter</p>
                <p className="text-orange-300">"ROM_FILE" --fullscreen --escape-exit</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {[
                  { flag: "--fullscreen", desc: "Forces the emulator to open in full screen immediately, bypassing the main menu." },
                  { flag: "--escape-exit", desc: "Tells the emulator to completely close the process when the mapped Pause button is pressed, returning you directly to your frontend." },
                  { flag: "--pause-menu-exit", desc: "Changes the 'Exit to Menu' UI button to just 'Exit'—cleaner for kiosk environments." },
                ].map(({ flag, desc }) => (
                  <div key={flag} className="bg-slate-800/50 border border-orange-500/20 rounded-lg p-4">
                    <p className="text-orange-300 font-mono font-bold mb-2">{flag}</p>
                    <p className="text-slate-300 text-sm">{desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-amber-300 mb-3">Unattended Kiosk Configuration</h3>
              <ul className="space-y-2 mb-6 text-slate-300">
                <li className="flex gap-2"><span className="text-orange-400">→</span> Go to <strong className="text-white">Settings &gt; System</strong> and disable "Check for new versions of PPSSPP" — you do not want update prompts on an arcade screen.</li>
                <li className="flex gap-2"><span className="text-orange-400">→</span> Disable on-screen touch controls in <strong className="text-white">Settings &gt; Controls</strong> to ensure no mobile overlays appear on your monitor.</li>
                <li className="flex gap-2"><span className="text-orange-400">→</span> Configure auto-save states so player progress is preserved between sessions without manual intervention.</li>
              </ul>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  PPSSPP automatically dumps its in-memory configuration to <code className="bg-slate-800 px-1 rounded text-orange-300">ppsspp.ini</code> when the emulator exits. If your frontend forcibly kills the task (Taskkill) instead of sending a graceful exit command, any settings you changed during that session will be lost.
                </p>
              </div>
              {/* Video: 4K Upscaling Showcase */}
              <div className="my-8">
                <p className="text-amber-300 font-semibold mb-3">📺 Video: Every Top 10 PSP Game Upscaled to 4K — See What's Possible</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-orange-500/30" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/sThDN-bNW90"
                    title="Every Top 10 PSP Game Upscaled to Insanity 4K"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 9: Troubleshooting */}
            <section id="troubleshooting" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Troubleshooting</h2>

              <h3 className="text-xl font-bold text-amber-300 mb-4">The Silent Override Problem</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                When a per-game configuration (<code className="bg-slate-800 px-1 rounded text-orange-300">GameID.ini</code>) is active, PPSSPP operates silently. If you open the global "Settings" menu from the main UI, it might say "Vulkan"—but the game might be secretly running on "OpenGL" based on its override file. This is the single most common source of unexplained behavior.
              </p>
              <div className="bg-slate-800/50 border border-orange-500/20 rounded-lg p-4 mb-6">
                <p className="text-white font-semibold mb-2">The Fix:</p>
                <p className="text-slate-300 text-sm">If a game's graphics are glitching and it refuses to respect your global settings changes, open the game's pause menu, select <strong className="text-white">"Delete Game Config"</strong>, and restart the game to fall back to the safe global baseline.</p>
              </div>

              <h3 className="text-xl font-bold text-amber-300 mb-4">Common Issues & Solutions</h3>
              <div className="space-y-4 mb-6">
                {[
                  {
                    issue: "Game won't launch / Black Screen",
                    fix: "Switch the rendering backend from Vulkan to Direct3D 11 via a per-game override. If the game has a known per-game config, delete it first and test with global defaults."
                  },
                  {
                    issue: "Audio Crackling or Stuttering",
                    fix: "Almost always caused by CPU failing to maintain 100% emulation speed. Check for thermal throttling. Ensure frame skipping is OFF. Disable Sound Speed Hack."
                  },
                  {
                    issue: "Controller Not Detected",
                    fix: "Verify the arcade encoder is recognized in Windows Device Manager. In PPSSPP, go to Settings > Controls > Control Mapping and re-map. If using XInput, ensure the encoder is set to XInput mode."
                  },
                  {
                    issue: "Performance Drops / Frame Rate Issues",
                    fix: "Reduce Rendering Resolution from 5x to 4x. Disable xBRZ texture upscaling. Ensure Buffered Rendering is ON (paradoxically, turning it OFF causes more issues on powerful hardware)."
                  },
                  {
                    issue: "Save States Not Loading After Update",
                    fix: "Save states (.ppst) are highly volatile memory dumps. After a major PPSSPP version update, old save states may be incompatible. Use in-game saves as the primary save method for kiosk environments."
                  },
                  {
                    issue: "Settings Changes Not Sticking",
                    fix: "Your frontend is likely using Taskkill to terminate PPSSPP rather than a graceful exit. Use the --escape-exit flag and ensure your frontend sends a proper close command, not a force-kill."
                  },
                ].map(({ issue, fix }) => (
                  <div key={issue} className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
                    <p className="text-red-300 font-semibold mb-1">⚠️ {issue}</p>
                    <p className="text-slate-300 text-sm">{fix}</p>
                  </div>
                ))}
              </div>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  90% of severe PPSSPP issues are caused by orphaned Per-Game Overrides. If you are troubleshooting, always look inside <code className="bg-slate-800 px-1 rounded text-orange-300">/memstick/PSP/SYSTEM/</code> to see if a specific <code className="bg-slate-800 px-1 rounded text-orange-300">GameID.ini</code> is hijacking your global settings.
                </p>
              </div>
            </section>

            {/* Section 10: Legal */}
            <section id="legal-compliance" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-orange-400 mb-6">Legal & Compliance</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Emulation itself is 100% legal, and PPSSPP is a clean-room reverse-engineered project with no proprietary Sony code. However, obtaining the games involves strict legal boundaries that every user must understand.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-green-300 font-bold mb-3">✓ What PPSSPP Does NOT Include</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>No game files (ROMs/ISOs) of any kind</li>
                    <li>No proprietary Sony BIOS or firmware files</li>
                    <li>No links to ROM distribution sites</li>
                    <li>No copyrighted Sony code or assets</li>
                  </ul>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-blue-300 font-bold mb-3">ℹ️ Legally Owning PSP Games</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li>You must dump (rip) games from physical UMD discs you legally own</li>
                    <li>Downloading ISOs from the internet is generally illegal in most jurisdictions, even if you own the disc</li>
                    <li>Sony's PSP digital storefront is now closed; users who purchased digitally can back up from their own hardware</li>
                  </ul>
                </div>
              </div>

              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-5 mb-6">
                <p className="text-yellow-300 font-bold mb-2">⚠️ G&G Arcade Policy</p>
                <p className="text-slate-300 text-sm">
                  G&G Arcade does not provide, distribute, or link to copyrighted ROMs or game files of any kind. You are solely responsible for sourcing your own game files via legal physical media backups. This guide covers emulator configuration only.
                </p>
              </div>

              <div className="bg-orange-500/10 border-l-4 border-orange-400 rounded-r-lg p-5 my-6">
                <p className="text-orange-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  PPSSPP requires <strong className="text-white">no BIOS files</strong> and no proprietary Sony software to run. The emulator is entirely self-contained. Your only legal obligation is to ensure the game files you use are legally obtained from your own physical media.
                </p>
              </div>
            </section>

            {/* CTA Section */}
            <section id="ready-to-skip" className="mb-8 scroll-mt-24">
              <div className="bg-gradient-to-br from-orange-500/10 via-amber-500/10 to-yellow-500/10 border border-orange-500/30 rounded-2xl p-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Skip the DIY Process?</h2>
                <p className="text-slate-300 mb-6 max-w-2xl mx-auto">
                  Every G&G Arcade cabinet comes with PPSSPP pre-configured, controller-mapped, and optimized for your specific panel layout. Skip the hours of setup and get straight to playing.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/configure" className="px-8 py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold rounded-lg transition-all hover:scale-105 inline-block">
                    Build Your Cabinet
                  </a>
                  <a href="/emulation-guides" className="px-8 py-4 bg-transparent border-2 border-amber-400 text-amber-400 hover:bg-amber-400 hover:text-black font-bold rounded-lg transition-all inline-block">
                    ← Back to All Guides
                  </a>
                </div>
              </div>
            </section>

          </article>
        </div>
      </div>
    </div>
  );
}
