import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Search, ChevronRight, PlayCircle } from "lucide-react";

export default function DolphinGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  // Table of contents sections
  const sections = [
    { id: "introduction", title: "Introduction to Dolphin" },
    { id: "setup-installation", title: "Setup & Installation" },
    { id: "controller-configuration", title: "Controller Configuration" },
    { id: "graphics-performance", title: "Graphics & Performance" },
    { id: "game-management", title: "Game Management" },
    { id: "troubleshooting", title: "Troubleshooting" },
    { id: "legal-compliance", title: "Legal & Compliance" },
    { id: "ready-to-skip", title: "Ready to Skip the DIY Process?" },
  ];

  // Filter sections based on search
  const filteredSections = sections.filter((section) =>
    section.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Scroll spy effect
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

  // Text highlighting effect
  useEffect(() => {
    const article = document.querySelector("article");
    if (!article) return;

    // Remove existing highlights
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

    // Add new highlights
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "MARK"].includes(parent.tagName)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const textNodes: Text[] = [];
    let node;
    while ((node = walker.nextNode())) {
      textNodes.push(node as Text);
    }

    let count = 0;
    const regex = new RegExp(`(${searchQuery})`, "gi");

    textNodes.forEach((textNode) => {
      const text = textNode.textContent || "";
      if (regex.test(text)) {
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        text.replace(regex, (match, p1, offset) => {
          fragment.appendChild(document.createTextNode(text.slice(lastIndex, offset)));
          const mark = document.createElement("mark");
          mark.className = "search-highlight";
          mark.style.backgroundColor = "#fbbf24";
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

  // Set page title and add breadcrumb schema
  useEffect(() => {
    document.title = "Dolphin GameCube/Wii Arcade Cabinet Setup Guide 2026 | G&G Arcade";
    
    // Set custom favicon
    const favicon = document.querySelector('link[rel="icon"]') as HTMLLinkElement;
    if (favicon) {
      favicon.href = 'https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/jEbCgrQoWjwzZwyE.png';
    }
    
    // Add breadcrumb schema
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://gg-arcade.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Emulation Guides",
          "item": "https://gg-arcade.com/emulation-guides"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Dolphin Emulator Guide",
          "item": "https://gg-arcade.com/emulation-guides/dolphin"
        }
      ]
    });
    document.head.appendChild(script);

    // Add Article schema markup
    const articleScript = document.createElement('script');
    articleScript.type = 'application/ld+json';
    articleScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Dolphin GameCube/Wii Arcade Cabinet Setup Guide 2026",
      "description": "Comprehensive guide to Dolphin emulator setup for arcade cabinets including GameCube and Wii controller mapping, graphics optimization, and kiosk mode.",
      "author": {
        "@type": "Organization",
        "name": "G&G Arcade",
        "url": "https://gg-arcade.com"
      },
      "publisher": {
        "@type": "Organization",
        "name": "G&G Arcade",
        "logo": {
          "@type": "ImageObject",
          "url": "https://gg-arcade.com/logo.png"
        }
      },
      "datePublished": "2026-01-31",
      "dateModified": "2026-01-31",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://gg-arcade.com/emulation-guides/dolphin"
      },
      "image": "https://gg-arcade.com/dolphin-logo-final.png",
      "articleSection": "Emulation Guides",
      "keywords": "Dolphin, GameCube, Wii, arcade cabinet, emulator setup, controller mapping, graphics settings, Nintendo"
    });
    document.head.appendChild(articleScript);

    return () => {
      const schemaScript = document.querySelector('script[type="application/ld+json"]');
      if (schemaScript && schemaScript.textContent?.includes("Dolphin Emulator Guide")) {
        schemaScript.remove();
      }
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
            src="https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/dolphin-logo-clean_66391d47.png" 
            alt="Dolphin Emulator Logo" 
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
            style={{filter: "drop-shadow(0 0 12px rgba(56, 189, 248, 0.7)) drop-shadow(0 4px 16px rgba(0, 0, 0, 0.8))"}}
          />
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Dolphin GameCube & Wii Arcade Cabinet Setup Guide
          </h1>
        </div>
        <p className="text-xl text-slate-300 mb-8">
          The complete professional guide to configuring Dolphin for arcade cabinets—from controller mapping to kiosk mode and performance optimization
        </p>

        {/* Search Bar */}
        <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Search className="text-cyan-400" size={20} />
            <input
              type="text"
              placeholder="Search this guide..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-500"
            />
          </div>
          {matchCount > 0 && (
            <div className="text-sm text-cyan-400 mt-2">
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
            <div className="sticky top-24 bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
              <h2 className="text-xl font-bold text-cyan-400 mb-4">Table of Contents</h2>
              <nav className="space-y-2">
                {filteredSections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className={`block py-2 px-3 rounded transition-all ${
                      activeSection === section.id
                        ? "bg-cyan-500/20 text-cyan-400 border-l-4 border-cyan-400"
                        : "text-slate-400 hover:text-cyan-400 hover:bg-slate-800/50"
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(section.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Article Content */}
          <article className="lg:col-span-3 prose prose-invert prose-cyan max-w-none">
            {/* Introduction */}
            <section id="introduction" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">Introduction to Dolphin</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Dolphin is the premier open-source emulator for Nintendo GameCube and Wii, enabling arcade cabinets to play Nintendo's extensive library of fighting games, racing titles, and multiplayer experiences at higher resolutions and with enhanced graphics. For arcade cabinet builders, Dolphin represents a gateway to classics like Super Smash Bros Melee, Mario Kart Wii, and F-Zero GX—all optimized for the arcade environment.
              </p>
              <p className="text-slate-300 leading-relaxed">
                This guide focuses specifically on arcade cabinet integration, covering controller mapping, kiosk mode configuration, performance optimization, and troubleshooting common issues that arise in dedicated arcade setups.
              </p>

              {/* Video: Complete Dolphin Setup */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Complete Dolphin Setup Guide</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">A comprehensive walkthrough of installing and configuring Dolphin for arcade cabinet use.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/wVPIxL5-FiU"
                    title="Basic Install and Setup Guide for Dolphin Emulator on PC | GameCube & Wii"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Enable <strong>Hybrid Ubershaders</strong> and <strong>Compile Shaders Before Starting</strong> to eliminate shader compilation stutter—the single most common performance issue in arcade Dolphin setups.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Setup & Installation */}
            <section id="setup-installation" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">🛠️ Setup & Installation</h2>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-sm font-medium">
                  <PlayCircle size={16} />
                  Watch Tutorial
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-purple-400 mb-4">1. How do I set up Dolphin emulator on an arcade cabinet PC?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Setting up Dolphin for an arcade environment requires a strategic, portable installation that prioritizes stability and ease of maintenance:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Download the Portable Build</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Navigate to <a href="https://dolphin-emu.org/download" className="text-cyan-400 hover:text-cyan-300 underline">dolphin-emu.org/download</a> and grab the latest stable release (not development builds, which can introduce regressions). Extract the ZIP directly to a dedicated folder like <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">C:\Emulators\Dolphin</code>. This "portable mode" keeps all configuration files, save states, and memory cards self-contained within the Dolphin directory—critical for backup and migration.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">System Prerequisites</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Ensure your arcade PC meets the minimum spec:
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>OS:</strong> Windows 10 64-bit (build 1903 or later), macOS Big Sur, or modern Linux</li>
                <li><strong>CPU:</strong> Quad-core 3 GHz+ (Intel i5-6500 or AMD Ryzen 3 3100 minimum)</li>
                <li><strong>GPU:</strong> Direct3D 11.1, OpenGL 4.4, or Vulkan 1.1 support</li>
                <li><strong>Note:</strong> Dolphin is CPU-bound, so prioritize single-thread performance over core count</li>
              </ul>
              <p className="text-slate-300 leading-relaxed mb-4">
                Install the Visual C++ Redistributable 2015-2022 if you encounter "MSVCP140.dll" errors.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">First Launch Configuration</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                On first run, Dolphin creates a User folder inside your installation directory. Navigate to <strong>Options → Configuration</strong> and enable <strong>Dual Core</strong> (massive performance boost with minimal risk). Set <strong>DSP Emulation Engine</strong> to <strong>DSP HLE</strong> (99% compatibility, orders of magnitude faster than LLE). Under the <strong>Interface</strong> tab, disable "Confirm on Stop" and enable "Hide Mouse Cursor" to streamline the arcade experience.
              </p>

              {/* Video: Dolphin Portable Mode Installation */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Dolphin Installation &amp; Portable Mode Setup</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Step-by-step guide to downloading and installing Dolphin in portable mode for arcade cabinet use.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/wVPIxL5-FiU"
                    title="Basic Install and Setup Guide for Dolphin Emulator on PC | GameCube & Wii"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Use the <strong>portable build</strong> and create a <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">portable.txt</code> file in the Dolphin directory to keep all settings self-contained for easy backup and migration.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">2. What are the system requirements for Dolphin on an arcade PC?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Dolphin's system requirements scale with your performance expectations. For arcade cabinets running at native resolution (480p), even modest hardware suffices. For HD upscaling (1080p+), you'll need significantly more horsepower:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Minimum Spec (Native Resolution)</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>CPU:</strong> Intel Core i5-6500 @ 3.2 GHz (4 cores) or AMD Ryzen 3 3100</li>
                <li><strong>GPU:</strong> Intel HD Graphics 4000 or AMD Radeon HD 5000 series</li>
                <li><strong>RAM:</strong> 4 GB</li>
                <li><strong>Performance:</strong> Stable 60 FPS at 1x native resolution</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Recommended Spec (HD Upscaling)</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>CPU:</strong> Intel Core i7-8700K @ 3.7 GHz or AMD Ryzen 5 3600</li>
                <li><strong>GPU:</strong> NVIDIA GTX 1060 6GB or AMD RX 580 8GB</li>
                <li><strong>RAM:</strong> 8 GB</li>
                <li><strong>Performance:</strong> 3x-4x internal resolution (1080p) with enhancements</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">High-End Spec (4K + Max Enhancements)</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>CPU:</strong> Intel Core i9-12900K or AMD Ryzen 9 5900X</li>
                <li><strong>GPU:</strong> NVIDIA RTX 3070 or AMD RX 6800</li>
                <li><strong>RAM:</strong> 16 GB</li>
                <li><strong>Performance:</strong> 6x-8x internal resolution (4K) with all enhancements enabled</li>
              </ul>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">3. What are the optimal Dolphin settings for arcade cabinet stability?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Arcade cabinets demand rock-solid stability over bleeding-edge features. These settings prioritize uptime and eliminate common crash vectors:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">General Settings (Options → Configuration)</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Enable Dual Core:</strong> ✅ ON (2x performance boost, minimal risk)</li>
                <li><strong>Enable Cheats:</strong> ❌ OFF (unless specifically needed)</li>
                <li><strong>CPU Emulation Engine:</strong> JIT Recompiler (default, fastest)</li>
                <li><strong>DSP Emulation:</strong> DSP HLE (99% compatibility, much faster than LLE)</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Graphics Settings (Graphics → General)</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Backend:</strong> Vulkan (AMD/Intel) or Direct3D 12 (NVIDIA)</li>
                <li><strong>Shader Compilation:</strong> Hybrid Ubershaders + Compile Before Starting</li>
                <li><strong>V-Sync:</strong> OFF (reduces input lag by 16ms)</li>
                <li><strong>Show FPS:</strong> OFF (disable for public-facing cabinets)</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Advanced Settings (Graphics → Hacks)</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Skip EFB Access from CPU:</strong> ✅ ON (major performance boost, rare compatibility issues)</li>
                <li><strong>Ignore Format Changes:</strong> ✅ ON (fixes black screens in some games)</li>
                <li><strong>Store EFB Copies to Texture Only:</strong> ✅ ON (faster, works for 95% of games)</li>
                <li><strong>Immediately Present XFB:</strong> ✅ ON (reduces input lag by 10-16ms)</li>
              </ul>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">4. How do I set up Dolphin for kiosk mode / fullscreen auto-launch?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Kiosk mode hides Dolphin's UI and launches games directly in fullscreen—essential for arcade cabinets. Use command-line arguments to bypass the game selection screen:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Command-Line Launch Syntax</h4>
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-4 mb-4 overflow-x-auto">
                <code className="text-cyan-400 text-sm">
                  Dolphin.exe --batch --exec="C:\\Games\\Game.iso" --config "Dolphin.Display.Fullscreen=True"
                </code>
              </div>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Parameter Breakdown</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>--batch:</strong> Hides the Dolphin UI completely (no main window)</li>
                <li><strong>--exec:</strong> Launches the specified game ISO/RVZ file directly</li>
                <li><strong>--config:</strong> Forces fullscreen mode (overrides saved settings)</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Integration with Frontend Launchers</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                For LaunchBox, Attract-Mode, or EmulationStation, add Dolphin as an emulator and use the command-line syntax above as the launch parameters. Most frontends support %ROM% variables that auto-populate the game path.
              </p>

              {/* Video: Dolphin Best Graphics Settings */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Dolphin Best Graphics Settings Guide</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Comprehensive guide to Dolphin graphics settings — upscaling, anti-aliasing, enhancements, and display configuration for arcade monitors.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/BjaADjznrKY"
                    title="Dolphin Emulator | Best Graphics Settings Guide with Full Breakdown"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Controller Configuration */}
            <section id="controller-configuration" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">🎮 Controller Configuration</h2>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-sm font-medium">
                  <PlayCircle size={16} />
                  Watch Tutorial
                </span>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">5. How do I map arcade stick buttons to GameCube controllers in Dolphin?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Mapping arcade sticks to GameCube controllers requires understanding the 6-button fighting game layout and how it translates to Nintendo's button scheme:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Universal 6-Button Fighting Game Layout</h4>
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6 mb-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-cyan-500/20">
                      <th className="py-3 px-4 text-cyan-400 font-bold">Row</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Button 1 (Left)</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Button 2 (Center)</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Button 3 (Right)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Top Row</td>
                      <td className="py-3 px-4 text-slate-300">A Button</td>
                      <td className="py-3 px-4 text-slate-300">B Button</td>
                      <td className="py-3 px-4 text-slate-300">X Button</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-purple-400 font-semibold">Bottom Row</td>
                      <td className="py-3 px-4 text-slate-300">Y Button</td>
                      <td className="py-3 px-4 text-slate-300">L Trigger</td>
                      <td className="py-3 px-4 text-slate-300">R Trigger</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Additional Buttons</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Button 7:</strong> Z Button (shield in Smash Bros)</li>
                <li><strong>Button 8:</strong> Start Button</li>
                <li><strong>Joystick:</strong> Control Stick (adjust Dead Zone to 10-15% for arcade sticks)</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Configuration Steps</h4>
              <ol className="list-decimal list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li>Open Dolphin and navigate to <strong>Controllers → Port 1</strong></li>
                <li>Set <strong>Device</strong> to your arcade encoder (X360 Controller, DirectInput, etc.)</li>
                <li>Click <strong>Configure</strong> and map each button according to the table above</li>
                <li>Adjust <strong>Dead Zone</strong> to 10-15% to prevent stick drift</li>
                <li>Test in-game and save the profile for future use</li>
              </ol>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Always set the <strong>Dead Zone</strong> to 10-15% for arcade sticks to prevent accidental inputs from stick drift.
                    </p>
                  </div>
                </div>
              </div>

              {/* Video: Dolphin Controller Mapping (replacement for deleted JQCS4p8Hskw) */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Dolphin Controller Mapping for Arcade Sticks</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">How to map arcade stick buttons to the GameCube controller layout in Dolphin — covers both standard controllers and arcade stick profiles.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/7YvqJSMQdsg"
                    title="2024 Dolphin Emulator Tutorial For GameCube Emulation"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">6. How do I configure Wii controllers for arcade cabinet use?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Wii games present unique challenges for arcade cabinets due to motion controls. Focus on games that support Classic Controller or sideways Wii Remote modes:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Recommended Wii Game Types for Arcades</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Classic Controller games:</strong> Mario Kart Wii, Super Smash Bros Brawl, Punch-Out!!</li>
                <li><strong>Sideways Wii Remote:</strong> New Super Mario Bros Wii, Donkey Kong Country Returns</li>
                <li><strong>Avoid:</strong> Motion-heavy games (Wii Sports, Skyward Sword) unless you have motion sensor hardware</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Classic Controller Mapping</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                In Dolphin, navigate to <strong>Controllers → Wii Remotes → Wii Remote 1</strong> and select <strong>Emulated Wii Remote</strong>. Under <strong>Extension</strong>, choose <strong>Classic Controller</strong>. Map your arcade buttons to the Classic Controller layout, which closely mirrors the GameCube controller.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Mapping "Shake" Actions to Buttons</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                For games requiring motion controls (like shaking the Wii Remote), you can map these actions to dedicated buttons. In the <strong>Wii Remote</strong> configuration, find the <strong>Shake</strong> binding and assign it to an unused arcade button. This works for most games that use shake for simple actions (jumping, attacking, etc.).
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">7. How do I reduce input lag in Dolphin for arcade use?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Input lag is the enemy of arcade gaming. Dolphin offers several settings to minimize latency:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Graphics Settings</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Disable V-Sync:</strong> Saves 16ms of lag (one frame at 60 FPS)</li>
                <li><strong>Enable Immediately Present XFB:</strong> Reduces lag by 10-16ms by presenting frames immediately</li>
                <li><strong>Use Vulkan or Direct3D 12:</strong> Lower-latency backends compared to OpenGL</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Controller Settings</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Use wired controllers:</strong> Wireless adds 5-10ms of lag</li>
                <li><strong>Disable controller polling rate limits:</strong> Ensure your encoder is set to 1000 Hz polling</li>
                <li><strong>Use XInput over DirectInput:</strong> XInput has lower latency on Windows</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">System Settings</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Disable Windows Game Bar:</strong> Can add 10-20ms of lag</li>
                <li><strong>Use fullscreen exclusive mode:</strong> Bypasses Windows compositor</li>
                <li><strong>Set Dolphin to High Priority:</strong> In Task Manager, right-click Dolphin.exe → Set Priority → High</li>
              </ul>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">8. How do I set up 4-player multiplayer in Dolphin?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Dolphin supports up to 4 simultaneous GameCube controllers, perfect for arcade cabinets with multiple control panels:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Configuration Steps</h4>
              <ol className="list-decimal list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li>Open <strong>Controllers</strong> in Dolphin</li>
                <li>Set <strong>Port 1, 2, 3, and 4</strong> to <strong>Standard Controller</strong></li>
                <li>For each port, click <strong>Configure</strong> and select a unique <strong>Device</strong> (e.g., Controller 1, Controller 2, etc.)</li>
                <li>Map buttons for each controller independently</li>
                <li>Test with Super Smash Bros Melee or Mario Kart Double Dash to verify all controllers work</li>
              </ol>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Troubleshooting Multi-Controller Issues</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Controllers not detected:</strong> Ensure each encoder has a unique Device ID in Windows</li>
                <li><strong>Buttons mapped incorrectly:</strong> Clear all bindings and remap from scratch</li>
                <li><strong>One controller controls all ports:</strong> Check that each port has a unique Device selected</li>
              </ul>
            </section>

            {/* Arcade Hardware Controls Callout */}
            <section id="arcade-controls" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">🕹️ Arcade Hardware: Sanwa Controls, Trackballs & Light Guns</h2>
              </div>
              <p className="text-slate-300 leading-relaxed mb-6">
                Dolphin is one of the few emulators that handles real arcade hardware exceptionally well. Whether your cabinet uses Sanwa-style joysticks, an RGB trackball, or a light gun, here is exactly how to configure each for GameCube and Wii titles.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-900/50 border border-cyan-500/30 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-cyan-400 mb-3">🕹️ Sanwa Joystick + 6-Button Panel</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-3">For fighting games (Super Smash Bros, Street Fighter Anniversary) and platformers on a Sanwa JLF or JLW stick:</p>
                  <ol className="text-slate-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Map D-Pad to joystick directions (not analog stick) for 2D games</li>
                    <li>Assign <strong className="text-cyan-300">A/B/X/Y/Z/L/R</strong> to your 6 main buttons</li>
                    <li>Use <strong className="text-cyan-300">Start+Select</strong> on hidden admin buttons for menu exit</li>
                    <li>Enable <strong className="text-cyan-300">Turbo</strong> on Z for rapid-fire games</li>
                  </ol>
                  <p className="text-slate-400 text-xs mt-3">Sanwa OBSF-30 buttons via Ultimarc IPAC2 or Brook Universal Fight Board</p>
                </div>
                <div className="bg-slate-900/50 border border-purple-500/30 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-purple-400 mb-3">🎱 RGB Trackball in Dolphin</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-3">Dolphin supports mouse input natively. For trackball-driven Wii pointer games (Wii Sports Bowling, Marble Saga):</p>
                  <ol className="text-slate-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Set Wii Remote type to <strong className="text-purple-300">Emulated Wii Remote</strong></li>
                    <li>Under <strong className="text-purple-300">IR</strong>, set Cursor to <strong className="text-purple-300">Mouse</strong></li>
                    <li>Adjust <strong className="text-purple-300">IR Sensitivity</strong> to match trackball speed</li>
                    <li>Use <strong className="text-purple-300">Relative Input</strong> mode for smoother trackball feel</li>
                  </ol>
                  <p className="text-slate-400 text-xs mt-3">Best trackball Wii titles: Wii Sports Bowling, Marble Saga, Kororinpa</p>
                </div>
                <div className="bg-slate-900/50 border border-red-500/30 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-red-400 mb-3">🔫 Light Gun (Wii Zapper Games)</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-3">For Wii light gun titles (Link's Crossbow Training, Ghost Squad, House of the Dead: Overkill):</p>
                  <ol className="text-slate-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Set Wii Remote to <strong className="text-red-300">Emulated Wii Remote</strong> with Nunchuk</li>
                    <li>Map IR cursor to <strong className="text-red-300">Mouse position</strong> (absolute mode)</li>
                    <li>Assign <strong className="text-red-300">B button</strong> (trigger) to your gun's primary fire</li>
                    <li>Map <strong className="text-red-300">A button</strong> to secondary action/reload</li>
                  </ol>
                  <p className="text-slate-400 text-xs mt-3">Works with Sinden Lightgun, AimTrak, and GunForce in mouse emulation mode</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-5">
                <p className="text-yellow-400 font-bold mb-1">Pro Tip: Pre-Configured Cabinet Advantage</p>
                <p className="text-slate-300 text-sm">G&G Arcade cabinets ship with Dolphin pre-configured for Sanwa joystick, RGB trackball, and light gun inputs. Per-game controller profiles are pre-assigned so the right input method activates automatically for each title.</p>
              </div>
            </section>

            {/* Graphics & Performance */}
            <section id="graphics-performance" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">🖼️ Graphics & Performance</h2>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-sm font-medium">
                  <PlayCircle size={16} />
                  Watch Tutorial
                </span>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">9. What graphics backend should I use for Dolphin on arcade monitors?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                The choice of backend is a strategic decision dictated by your GPU vendor to minimize micro-stutter and maximize throughput:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Vulkan (Recommended for AMD/Intel)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Generally offers the best performance and explicit resource management, mitigating micro-stuttering for smoother sound synchronization. Vulkan is the default choice for AMD and Intel GPUs.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Direct3D 12 (Recommended for NVIDIA on Windows)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Often provides superior frame pacing and stability for NVIDIA users compared to Vulkan. If you experience stuttering on Vulkan with an NVIDIA card, switch to D3D12.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">OpenGL (The Legacy Failsafe)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Best for older hardware (e.g., Intel Haswell) where it can double Vulkan's performance using AZDO (Approaching Zero Driver Overhead) techniques. Use only if Vulkan/D3D12 don't work.
              </p>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Use <strong>Vulkan for AMD/Intel</strong> and <strong>Direct3D 12 for NVIDIA</strong> to achieve the best frame pacing and lowest micro-stutter.
                    </p>
                  </div>
                </div>
              </div>

              {/* Video: Dolphin Lag Fix & Performance */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Dolphin Lag Fix &amp; 60 FPS Performance Settings</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Covers lag fixes, performance issues, and optimal 60 FPS settings for smooth arcade cabinet gameplay.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/bGfdTzdxFFk"
                    title="Dolphin Emulator lag fix | performance issue | 60 FPS Settings"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">10. How do I upscale GameCube games to HD on my arcade cabinet?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                To transform 480i legacy visuals into a modern 1080p or 4K experience, utilize the <strong>Enhancements</strong> tab in Graphics Settings:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Internal Resolution</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Scale this to 2x (720p), 3x (1080p), or higher depending on your GPU. 3x is a safe "sweet spot" for most mid-range arcade PCs. Higher resolutions (4x-8x) require high-end GPUs like RTX 3070 or RX 6800.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Anti-Aliasing</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Use <strong>MSAA</strong> or <strong>SSAA</strong> to smooth jagged edges. SSAA is visually superior but significantly more taxing on the GPU. Start with 2x MSAA and increase if your hardware allows.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Texture Filtering</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Set <strong>Anisotropic Filtering</strong> to 16x to sharpen textures viewed at an angle; this has a negligible performance hit on modern cards.
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">11. Why is Dolphin running slow on my arcade PC and how do I fix it?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Performance bottlenecks in arcade setups usually stem from configuration mismatches or background resource contention:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Shader Compilation Stutter</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                This is the most common "slowdown" during new effects. Fix this by enabling <strong>Hybrid Ubershaders</strong> and <strong>Compile Shaders Before Starting</strong> to pre-compile known shaders.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Audio Desynchronization</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                If audio crackles, your graphics backend may be starving the buffer. Enable <strong>VBI Skip</strong> to separate audio from video frame rates, ensuring sound remains consistent even during lag.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Resource Priority</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Set <strong>Dolphin.exe</strong> to <strong>High Priority</strong> in Task Manager to ensure the OS doesn't throttle the emulator during intense scenes.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Game-Specific Issues</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Some games (Paper Mario TTYD, Luigi's Mansion) require <strong>Dual Core</strong> to be disabled. Check the <a href="https://wiki.dolphin-emu.org/index.php?title=Main_Page" className="text-cyan-400 hover:text-cyan-300 underline">Dolphin Wiki</a> for game-specific settings.
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">12. How do I enable widescreen for GameCube games in Dolphin?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Most arcade cabinets use modern 16:9 or 16:10 monitors, whereas original hardware used 4:3. You have two main methods:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Widescreen Hack</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Located in the <strong>Hacks</strong> tab, this forces the game to render extra space on the sides. It works for most games but can cause "pop-in" glitches at the edges of the screen. Enable <strong>Force 16:9</strong> in Graphics Settings when using this hack.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Gecko/AR Codes (Recommended)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                For the highest quality, look for game-specific <strong>Widescreen Patches</strong> on the <a href="https://wiki.dolphin-emu.org/index.php?title=Main_Page" className="text-cyan-400 hover:text-cyan-300 underline">Dolphin Wiki</a>. These modify the game's internal camera logic for a true anamorphic 16:9 experience without glitches. Right-click the game in Dolphin, select <strong>Properties → Gecko Codes</strong>, and enable the widescreen patch.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Aspect Ratio Setting</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Always set <strong>Aspect Ratio</strong> to <strong>Force 16:9</strong> in Graphics Settings when using these hacks to avoid a stretched 4:3 image.
              </p>
            </section>

            {/* Game Management */}
            <section id="game-management" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">💿 Game Management</h2>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">13. What file formats does Dolphin support for GameCube and Wii games?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Dolphin supports multiple disc image formats, each with trade-offs between file size and decompression speed:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">RVZ (Recommended)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Modern standard, lossless compression. Offers the best balance of file size and loading speed. Use this format for all new rips.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">ISO</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Uncompressed 1:1 disc copy. Large file sizes (1.4 GB for GameCube, 4.7 GB for Wii) but fastest loading. Use for games with frequent disc access.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">GCZ (Obsolete)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Older compressed format. Replaced by RVZ. Convert to RVZ for better compression and speed.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">WIA</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                High-density archival format. Slower decompression than RVZ. Use only for long-term storage, not active arcade use.
              </p>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Use <strong>RVZ format</strong> for all your GameCube and Wii games—it's the modern standard with the best compression and loading speed.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">14. How do I organize my game library in Dolphin for arcade use?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Proper library organization ensures fast game loading and easy maintenance:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Directory Structure</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Create a dedicated games folder like <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">C:\Games\Dolphin</code> and organize by system:
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">C:\Games\Dolphin\GameCube\</code></li>
                <li><code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">C:\Games\Dolphin\Wii\</code></li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Naming Convention</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Use clear, consistent naming: <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">Game Title (Region) (Version).rvz</code>. Example: <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">Super Smash Bros Melee (USA) (v1.02).rvz</code>
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Adding Paths to Dolphin</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                In Dolphin, go to <strong>Options → Configuration → Paths</strong> and add your game directories. Dolphin will automatically scan and display all games in the main window.
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">15. Does Dolphin require BIOS files for GameCube or Wii emulation?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                <strong>NO BIOS required!</strong> Dolphin uses High-Level Emulation (HLE) to function out of the box. Optional DSP ROM files can be dumped from real hardware for maximum audio accuracy, but are not required for 99% of games.
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">When to Use DSP LLE (Low-Level Emulation)</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Only use DSP LLE if you encounter audio glitches in specific games (extremely rare). This requires dumping the DSP ROM from your own GameCube/Wii console using homebrew tools. For arcade use, stick with DSP HLE.
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">16. How do I create game backups from my GameCube/Wii discs?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                To legally use Dolphin, you must dump your own game discs. Use <strong>CleanRip</strong> on a homebrewed Wii or GameCube to create bit-perfect backups:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">CleanRip Setup</h4>
              <ol className="list-decimal list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li>Install the Homebrew Channel on your Wii/GameCube</li>
                <li>Download CleanRip from the Homebrew Browser</li>
                <li>Insert an SD card or USB drive (FAT32 formatted)</li>
                <li>Launch CleanRip and follow the on-screen prompts</li>
                <li>Select your disc and choose <strong>RVZ</strong> as the output format</li>
                <li>Wait for the rip to complete (10-30 minutes per disc)</li>
              </ol>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Legal Compliance</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                <strong>Never download ROMs from the internet</strong>, even if you own the game. Downloading is copyright infringement. Always dump your own discs using CleanRip or similar tools.
              </p>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">🔧 Troubleshooting</h2>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">17. Why does Dolphin crash or freeze on my arcade cabinet?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Crashes and freezes in arcade setups typically stem from configuration conflicts or hardware limitations:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Common Causes and Fixes</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Dual Core crashes:</strong> Disable Dual Core for sensitive games (Paper Mario TTYD, Luigi's Mansion)</li>
                <li><strong>Graphics driver crashes:</strong> Update GPU drivers to the latest version</li>
                <li><strong>Out of memory:</strong> Close background applications, increase virtual memory</li>
                <li><strong>Corrupted save states:</strong> Delete save states and use in-game saves instead</li>
                <li><strong>Shader cache corruption:</strong> Delete <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">User\Cache\Shaders</code> folder and rebuild</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Diagnostic Steps</h4>
              <ol className="list-decimal list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li>Check Dolphin's log file in <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">User\Logs\Dolphin.log</code></li>
                <li>Test with a fresh Dolphin installation (portable mode)</li>
                <li>Try a different graphics backend (Vulkan → D3D12 → OpenGL)</li>
                <li>Disable all enhancements and test at native resolution</li>
              </ol>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">18. How do I fix black screen issues in Dolphin?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Black screens are usually caused by graphics backend incompatibilities or incorrect settings:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Quick Fixes</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Enable Hybrid Ubershaders:</strong> Graphics → Hacks → Shader Compilation</li>
                <li><strong>Disable Dual Core:</strong> Config → General → Enable Dual Core (uncheck)</li>
                <li><strong>Switch graphics backend:</strong> Try Vulkan, D3D12, or OpenGL</li>
                <li><strong>Enable "Ignore Format Changes":</strong> Graphics → Hacks</li>
              </ul>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">19. Why is audio crackling or desyncing in Dolphin?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Audio issues indicate that your graphics backend is starving the audio buffer:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Solutions</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Enable VBI Skip:</strong> Separates audio from video frame rates</li>
                <li><strong>Switch to Vulkan:</strong> Often has better audio synchronization than OpenGL</li>
                <li><strong>Increase audio latency:</strong> Audio Settings → Latency (try 50-100ms)</li>
                <li><strong>Disable audio enhancements:</strong> Turn off DSP LLE if enabled</li>
              </ul>

              <h3 className="text-2xl font-bold text-purple-400 mb-4 mt-12">20. How do I update Dolphin without losing my arcade cabinet settings?</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Portable mode makes updates simple and safe:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Update Process</h4>
              <ol className="list-decimal list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li>Backup your entire Dolphin folder (or at least the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">User</code> directory)</li>
                <li>Download the latest Dolphin stable release</li>
                <li>Extract the new version to a temporary folder</li>
                <li>Copy your <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">User</code> folder from the old installation to the new one</li>
                <li>Test the new version before deleting the old installation</li>
              </ol>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Alternative: In-Place Update</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Extract the new Dolphin version directly over your existing installation. The <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">User</code> folder will be preserved. Always backup first!
              </p>
            </section>

            {/* Legal & Compliance */}
            <section id="legal-compliance" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">⚖️ Legal & Compliance</h2>
              
              <h3 className="text-2xl font-bold text-purple-400 mb-4">The DIY Compliance Checklist</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Emulation legality hinges on how you source your games and system files. Follow these guidelines to stay compliant:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">💿 Sourcing: "The Golden Rule of Backups"</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Dump Your Own Media:</strong> Only use digital copies (ISO, RVZ) of physical discs that you personally own. Downloading ROMs from the internet, even if you own the game, is generally considered illegal because the source lacks a license to distribute them.</li>
                <li><strong>Use "Clean Room" Tools:</strong> Use tools like CleanRip on a homebrewed console to create bit-perfect backups directly from your original GameCube or Wii discs.</li>
                <li><strong>Delete on Sale:</strong> If you sell a physical game, you must legally delete any digital backup copies you created for that game.</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">🔑 Hardware Assets: BIOS & Keys</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Avoid "Trafficking":</strong> Never download or share system BIOS files or cryptographic keys. These are copyrighted proprietary binaries.</li>
                <li><strong>User-Side Extraction:</strong> Your emulator should remain non-functional for specific high-accuracy modes (like DSP LLE) until you provide the necessary files yourself.</li>
                <li><strong>The Wii Common Key:</strong> This "illegal number" used for decryption was a core issue in Dolphin's Steam controversy. For maximum safety, provide your own keys extracted from your hardware using tools like DSPSpy or the Homebrew Channel rather than relying on software that includes them natively.</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">🛠️ Technical Implementation</h4>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Independent Observation:</strong> Ensure your setup relies on "Clean Room" development protocols, meaning it uses only original code that reproduces hardware behavior through observation, not by using leaked or proprietary source code.</li>
                <li><strong>Asset Isolation:</strong> Maintain a strict separation between the emulation engine (the software) and the proprietary data (the games and BIOS) it processes.</li>
              </ul>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">🛡️ Summary: The Legal "Source of Truth"</h4>
              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6 mb-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-cyan-500/20">
                      <th className="py-3 px-4 text-cyan-400 font-bold">Category</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Legal Status</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Safe Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Emulator Software</td>
                      <td className="py-3 px-4 text-slate-300">Legal (Transformative use)</td>
                      <td className="py-3 px-4 text-slate-300">Use original, open-source builds</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Game ROMs</td>
                      <td className="py-3 px-4 text-slate-300">Restricted (Copyrighted)</td>
                      <td className="py-3 px-4 text-slate-300">Dump your own discs via Homebrew</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Encryption Keys</td>
                      <td className="py-3 px-4 text-slate-300">Sensitive (TPM Measure)</td>
                      <td className="py-3 px-4 text-slate-300">Source keys from your physical console</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-purple-400 font-semibold">BIOS Files</td>
                      <td className="py-3 px-4 text-slate-300">Protected (IP)</td>
                      <td className="py-3 px-4 text-slate-300">Use HLE (re-implemented) options</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⚠️</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">Pro Tip:</p>
                    <p className="text-slate-300">
                      Compliance dictates your project's longevity. Compliant projects can use mainstream distribution and community support, while non-compliant ones risk de-platforming and personal liability.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Ready to Skip DIY */}
            <section id="ready-to-skip" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">Ready to Skip the DIY Process?</h2>
              <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border border-cyan-500/30 rounded-lg p-8">
                <p className="text-xl text-slate-300 leading-relaxed mb-6">
                  Building and configuring Dolphin for arcade use requires technical expertise, hardware knowledge, and hours of troubleshooting. If you'd rather skip the DIY process and get a professionally configured arcade cabinet with Dolphin pre-installed and optimized, G&G Arcade has you covered.
                </p>
                <p className="text-lg text-slate-300 leading-relaxed mb-6">
                  Our custom arcade cabinets come with Dolphin (and other emulators) fully configured, tested, and ready to play. We handle the controller mapping, graphics optimization, kiosk mode setup, and legal compliance—so you can focus on enjoying your games.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="/configure"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-bold rounded-lg transition-all"
                  >
                    Build Your Custom Cabinet
                    <ChevronRight size={20} />
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg border border-cyan-500/30 transition-all"
                  >
                    Request a Consultation
                  </a>
                </div>
              </div>
            </section>

            {/* Cross-Guide Internal Links */}
            <section className="mt-12 mb-8">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Explore More Emulator Guides</h2>
              <p className="text-slate-400 mb-4">Dolphin handles GameCube and Wii. For arcade boards and other platforms on your cabinet, explore these guides:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="/emulation-guides/mame" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🕹️</span>
                  <div><p className="font-semibold text-white">MAME Guide</p><p className="text-slate-400 text-sm">Arcade ROMs, CHD files, trackball mapping</p></div>
                </a>
                <a href="/emulation-guides/retroarch" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🔁</span>
                  <div><p className="font-semibold text-white">RetroArch Guide</p><p className="text-slate-400 text-sm">Multi-system frontend, shaders, overlays</p></div>
                </a>
                <a href="/emulation-guides/flycast" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🌀</span>
                  <div><p className="font-semibold text-white">Flycast Guide</p><p className="text-slate-400 text-sm">Dreamcast, NAOMI, Atomiswave arcade boards</p></div>
                </a>
                <a href="/emulation-guides/pcsx2" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🔵</span>
                  <div><p className="font-semibold text-white">PCSX2 Guide</p><p className="text-slate-400 text-sm">PlayStation 2 emulation, widescreen patches</p></div>
                </a>
              </div>
              <div className="mt-3 text-center">
                <a href="/emulation-guides" className="text-cyan-400 hover:text-cyan-300 text-sm underline">← Back to All Emulation Guides</a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
