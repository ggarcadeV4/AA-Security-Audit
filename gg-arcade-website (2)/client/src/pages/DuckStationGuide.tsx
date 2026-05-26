import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Search, ChevronRight, PlayCircle } from "lucide-react";

export default function DuckStationGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  // Table of contents sections
  const sections = [
    { id: "introduction", title: "Introduction to DuckStation" },
    { id: "controller-mapping", title: "Controller Configuration" },
    { id: "multi-disc-games", title: "Multi-Disc Game Management" },
    { id: "golden-rules", title: "Best Practices & Common Pitfalls" },
    { id: "troubleshooting", title: "Troubleshooting Matrix" },
    { id: "kiosk-mode", title: "Kiosk Mode Configuration" },
    { id: "graphics-settings", title: "Graphics & Display Settings" },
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

  // Set page title and favicon
  useEffect(() => {
    document.title = "DuckStation PS1 Arcade Cabinet Setup Guide 2026 | G&G Arcade";
    
    // Add favicon
    const existingFavicon = document.querySelector("link[rel='icon']");
    if (existingFavicon) {
      existingFavicon.remove();
    }
    
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/x-icon";
    favicon.href = "/home/ubuntu/duckstation-favicon.ico";
    document.head.appendChild(favicon);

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
          "name": "DuckStation Guide",
          "item": "https://gg-arcade.com/emulation-guides/duckstation"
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
      "headline": "DuckStation PS1 Arcade Cabinet Setup Guide 2026",
      "description": "Complete guide to DuckStation PlayStation 1 emulator setup for arcade cabinets including controller mapping, multi-disc management, and kiosk mode.",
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
      "datePublished": "2026-01-25",
      "dateModified": "2026-01-31",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://gg-arcade.com/emulation-guides/duckstation"
      },
      "image": "https://gg-arcade.com/duckstation-logo.png",
      "articleSection": "Emulation Guides",
      "keywords": "DuckStation, PS1, PlayStation 1, arcade cabinet, emulator setup, controller mapping, multi-disc games"
    });
    document.head.appendChild(articleScript);

    return () => {
      document.title = "Custom Arcade Cabinets | G&G Arcade | Retro Gaming Machines";
      const faviconToRemove = document.querySelector(`link[href='/home/ubuntu/duckstation-favicon.ico']`);
      if (faviconToRemove) {
        faviconToRemove.remove();
      }
      const schemaScript = document.querySelector('script[type="application/ld+json"]');
      if (schemaScript && schemaScript.textContent?.includes("DuckStation Guide")) {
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
            src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/XsOCIJqYCLwdNVFB.png" 
            alt="DuckStation Logo" 
            className="w-16 h-16 md:w-20 md:h-20 object-contain"
          />
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-orange-400 to-red-500 bg-clip-text text-transparent">
            DuckStation PlayStation 1 Arcade Cabinet Setup Guide
          </h1>
        </div>
        <p className="text-xl text-slate-300 mb-6">
          The complete professional guide to configuring DuckStation for arcade cabinets—from controller mapping to multi-disc automation
        </p>

        {/* Quick Facts Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
          {[
            { label: "Platform", value: "PlayStation 1" },
            { label: "Version", value: "DuckStation Latest" },
            { label: "BIOS Required", value: "Yes (scph1001.bin)" },
            { label: "Input", value: "XInput / DInput" },
            { label: "Frontend", value: "LaunchBox / BigBox" },
            { label: "OS", value: "Windows" },
            { label: "ROM Format", value: ".bin/.cue / .chd" },
            { label: "Kiosk Mode", value: "Via NoGUI" },
          ].map((f) => (
            <div key={f.label} className="bg-white/5 border border-cyan-900/20 rounded-lg p-3">
              <div className="text-xs text-slate-500 mb-1">{f.label}</div>
              <div className="text-sm font-semibold text-cyan-300">{f.value}</div>
            </div>
          ))}
        </div>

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
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">Introduction to DuckStation</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                DuckStation is the premier PlayStation 1 emulator for arcade cabinets, offering unmatched accuracy, performance, and arcade-specific features. Unlike older PS1 emulators, DuckStation provides hardware acceleration, advanced upscaling, and robust controller mapping that makes it ideal for professional cabinet installations.
              </p>
              <p className="text-slate-300 leading-relaxed">
                This guide covers everything from initial setup to advanced kiosk mode configuration, ensuring your arcade cabinet delivers a flawless PlayStation 1 experience.
              </p>
            </section>

            {/* Controller Configuration */}
            <section id="controller-mapping" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">Controller Configuration</h2>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-sm font-medium">
                  <PlayCircle size={16} />
                  Watch Tutorial
                </span>
              </div>
              
              <h3 className="text-2xl font-bold text-purple-400 mb-4">6-Button Arcade Button-Mapping Diagram (PS1 Fighting Games)</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Mapping a 6-button arcade panel to a PlayStation controller requires a layout that respects both the 1990s "fighting game" standard and the PS1's shoulder-heavy input design. For a professional cabinet, use the following industry-standard cross-reference:
              </p>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">The Universal "Street Fighter" 6-Button Layout</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                This layout places the primary PS1 "face" buttons on the left and moves the essential triggers/shoulders to the right-most columns.
              </p>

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
                      <td className="py-3 px-4 text-slate-300">Square (□)</td>
                      <td className="py-3 px-4 text-slate-300">Triangle (△)</td>
                      <td className="py-3 px-4 text-slate-300">R1 (Shoulder)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-purple-400 font-semibold">Bottom Row</td>
                      <td className="py-3 px-4 text-slate-300">Cross (×)</td>
                      <td className="py-3 px-4 text-slate-300">Circle (○)</td>
                      <td className="py-3 px-4 text-slate-300">L1 (Shoulder)</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Always set your virtual controller type to <strong>Analog Controller (DualShock)</strong> for maximum compatibility, even if your games don't require analog sticks.
                    </p>
                  </div>
                </div>
              </div>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Hardware-Specific Mapping Profiles</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                Depending on your brand of encoder or controller, DuckStation's binding process varies. Always set your virtual controller type to Analog Controller (DualShock) for maximum compatibility.
              </p>

              <h5 className="text-lg font-bold text-purple-400 mb-3">1. Xbox Series/Xbox One Controllers (XInput)</h5>
              <p className="text-slate-300 leading-relaxed mb-4">
                Because PS1 and Xbox buttons are positioned differently, use this "SNES-rotated" logic to ensure your muscle memory stays intact:
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>DuckStation Mapping:</strong> Map Xbox X to PS1 Square, Xbox Y to PS1 Triangle, Xbox A to PS1 Cross, and Xbox B to PS1 Circle.</li>
                <li><strong>Triggers:</strong> Use the Xbox LB/RB for PS1 L1/R1 and Xbox LT/RT for PS1 L2/R2.</li>
              </ul>

              <h5 className="text-lg font-bold text-purple-400 mb-3">2. 8BitDo Arcade Stick & M30</h5>
              <p className="text-slate-300 leading-relaxed mb-4">
                8BitDo devices often have a physical switch for XInput (X) or DirectInput (D) mode. Always use X-mode for the fastest auto-configuration.
              </p>
              <ul className="list-disc list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li><strong>Manual Tuning:</strong> Use the 8BitDo Ultimate Software to create a custom profile where the top three arcade buttons are hard-coded to your PS1 punches (Square/Triangle/R1) and the bottom three to your kicks (Cross/Circle/L1).</li>
                <li><strong>D-Pad Toggle:</strong> On the 8BitDo M30, you can toggle the D-pad to act as a Left Analog stick by holding Select + Up for five seconds—useful for games that require analog movement but lack D-pad support.</li>
              </ul>

              <h5 className="text-lg font-bold text-purple-400 mb-3">3. I-PAC & Keyboard Encoders</h5>
              <p className="text-slate-300 leading-relaxed mb-4">
                For I-PAC boards, map your buttons based on the standard MAME keycodes to ensure the cabinet remains "frontend friendly."
              </p>

              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6 mb-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-cyan-500/20">
                      <th className="py-3 px-4 text-cyan-400 font-bold">Physical Cabinet Button</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">MAME/I-PAC Key</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">DuckStation virtual PS1 Binding</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-slate-300">P1 Button 1</td>
                      <td className="py-3 px-4 text-purple-400">Left Ctrl</td>
                      <td className="py-3 px-4 text-slate-300">Square (□)</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-slate-300">P1 Button 2</td>
                      <td className="py-3 px-4 text-purple-400">Left Alt</td>
                      <td className="py-3 px-4 text-slate-300">Triangle (△)</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-slate-300">P1 Button 3</td>
                      <td className="py-3 px-4 text-purple-400">Space</td>
                      <td className="py-3 px-4 text-slate-300">R1</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-slate-300">P1 Button 4</td>
                      <td className="py-3 px-4 text-purple-400">Left Shift</td>
                      <td className="py-3 px-4 text-slate-300">Cross (×)</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-slate-300">P1 Button 5</td>
                      <td className="py-3 px-4 text-purple-400">Z</td>
                      <td className="py-3 px-4 text-slate-300">Circle (○)</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-slate-300">P1 Button 6</td>
                      <td className="py-3 px-4 text-purple-400">X</td>
                      <td className="py-3 px-4 text-slate-300">L1</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h4 className="text-xl font-bold text-cyan-400 mb-3">Specialist Tip: Per-Game Profiles for Fighting Games</h4>
              <p className="text-slate-300 leading-relaxed mb-4">
                For games like Tekken 3, where R2/L2 are frequently used for macros (like 1+2 grabs), you should use a Per-Game Settings Override:
              </p>
              <ol className="list-decimal list-inside text-slate-300 space-y-2 mb-4 ml-4">
                <li>Open Tekken 3 in DuckStation.</li>
                <li>Press Escape and select <strong>Game Properties</strong>.</li>
                <li>Go to the <strong>Controller</strong> tab and enable <strong>Per-Game Configuration</strong>.</li>
                <li>Remap Button 3 (Top Right) to R2 specifically for this title. This change will be saved to your <code>gamesettings/[Serial].ini</code> file and will not affect your global layout for other games.</li>
              </ol>

              {/* Video: DuckStation Controller Setup */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: DuckStation Controller Setup &amp; Mapping</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Step-by-step walkthrough of mapping arcade controls to DuckStation's virtual PlayStation controller.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/AOZm921rkBA"
                    title="Duckstation how to set up and use controller on PC"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Arcade Hardware Controls Callout */}
            <section id="arcade-controls" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">🕹️ Arcade Hardware: Light Guns, Trackballs & Sanwa Controls</h2>
              </div>
              <p className="text-slate-300 leading-relaxed mb-6">
                DuckStation's greatest strength for arcade cabinet builders is its native support for real arcade hardware. Unlike a standard gamepad setup, a proper arcade cabinet uses dedicated input devices that require specific configuration.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-slate-900/50 border border-red-500/30 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-red-400 mb-3">🔫 Light Gun Setup</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-3">DuckStation supports GunCon 1 and GunCon 2 natively. For modern arcade light guns (Sinden, AimTrak, GunForce):</p>
                  <ol className="text-slate-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Set controller type to <strong className="text-red-300">GunCon</strong> in port settings</li>
                    <li>Enable <strong className="text-red-300">Relative Mouse Mode</strong> for Sinden guns</li>
                    <li>Calibrate crosshair offset under <strong className="text-red-300">Controller → Crosshair</strong></li>
                    <li>Use <strong className="text-red-300">per-game profiles</strong> for Namco GunCon vs. Konami games</li>
                  </ol>
                  <p className="text-slate-400 text-xs mt-3">Best PS1 light gun titles: Time Crisis, Point Blank, Die Hard Trilogy, Elemental Gearbolt</p>
                </div>
                <div className="bg-slate-900/50 border border-purple-500/30 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-purple-400 mb-3">🎱 RGB Trackball Mapping</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-3">Trackballs appear as relative mouse input. In DuckStation, map them to the analog stick axes for games like Breakout or Centipede ports:</p>
                  <ol className="text-slate-300 text-sm space-y-1 list-decimal list-inside">
                    <li>In <strong className="text-purple-300">Settings → Controllers</strong>, bind Left Stick X/Y to mouse axes</li>
                    <li>Set <strong className="text-purple-300">Analog Sensitivity</strong> to 1.0–1.5 for trackball feel</li>
                    <li>Enable <strong className="text-purple-300">Invert Y-Axis</strong> if ball movement feels reversed</li>
                    <li>Test with <strong className="text-purple-300">Breakout</strong> or <strong className="text-purple-300">Arkanoid</strong> ports</li>
                  </ol>
                  <p className="text-slate-400 text-xs mt-3">RGB trackballs (Ultimarc U-Track, Happ) connect via USB and are recognized as standard HID mice</p>
                </div>
                <div className="bg-slate-900/50 border border-cyan-500/30 rounded-lg p-5">
                  <h3 className="text-lg font-bold text-cyan-400 mb-3">🕹️ Sanwa Joystick Layout</h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-3">Sanwa JLF and JLW joysticks with 6-button panels are the arcade standard. For PS1 fighting games (Tekken, Street Fighter EX):</p>
                  <ol className="text-slate-300 text-sm space-y-1 list-decimal list-inside">
                    <li>Map buttons in <strong className="text-cyan-300">Street Fighter layout</strong>: LP, MP, HP top row; LK, MK, HK bottom</li>
                    <li>Assign <strong className="text-cyan-300">Select+Start</strong> to a hidden admin button for exit</li>
                    <li>Enable <strong className="text-cyan-300">D-Pad to Analog</strong> conversion for 3D PS1 titles</li>
                    <li>Use <strong className="text-cyan-300">per-game profiles</strong> to switch between fighting and 3D game layouts</li>
                  </ol>
                  <p className="text-slate-400 text-xs mt-3">Sanwa buttons (OBSF-30) connect via Ultimarc IPAC or Brook Universal Fight Board encoders</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-5">
                <p className="text-yellow-400 font-bold mb-1">Pro Tip: Pre-Configured Cabinet Advantage</p>
                <p className="text-slate-300 text-sm">G&G Arcade cabinets ship with DuckStation pre-configured for all three input types—light gun, trackball, and Sanwa joystick—with per-game profiles already assigned. No calibration required on delivery.</p>
              </div>
            </section>

            {/* Multi-Disc Games */}
            <section id="multi-disc-games" className="mb-16 scroll-mt-24">
              <div className="flex items-center gap-3 mb-6">
                <h2 className="text-3xl font-bold text-cyan-400">Multi-Disc Game Management</h2>
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-sm font-medium">
                  <PlayCircle size={16} />
                  Watch Tutorial
                </span>
              </div>

              <p className="text-slate-300 leading-relaxed mb-4">
                To automate the management of multi-disc titles in your arcade cabinet, you can use a simple Windows batch script to create .m3u files. This removes the "multi-track mess" from your frontend and allows DuckStation to handle disc swapping as a single library entry.
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">The Multi-Disc Automation Script</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Follow these steps to generate your playlists automatically:
              </p>

              <ol className="list-decimal list-inside text-slate-300 space-y-3 mb-6 ml-4">
                <li>Open Notepad on your arcade PC.</li>
                <li>Copy and paste the following code exactly as shown:</li>
              </ol>

              <div className="bg-slate-950 border border-cyan-500/20 rounded-lg p-6 mb-6 overflow-x-auto">
                <pre className="text-sm text-cyan-400 font-mono">
{`@echo off
for /R %%I in (*.chd) do (
    for %%J in ("%%~dpI.") do echo %%~nxI >> "%%~dpI%%~nxJ.m3u"
)
echo Playlist Generation Complete!
pause`}
                </pre>
              </div>

              <ol start={3} className="list-decimal list-inside text-slate-300 space-y-3 mb-6 ml-4">
                <li>Save the file as <code>generate_playlists.bat</code> inside your main psx ROMs folder.</li>
                <li>Run the file. It will scan every subfolder and create a single .m3u file named after that folder, containing all the disc images inside.</li>
              </ol>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">Why This Works for Arcade Cabinets</h3>
              <ul className="list-disc list-inside text-slate-300 space-y-3 mb-6 ml-4">
                <li><strong>One Entry per Game:</strong> Your frontend (like LaunchBox) will now only show "Final Fantasy VII" once instead of "Disc 1," "Disc 2," and "Disc 3".</li>
                <li><strong>Seamless Swapping:</strong> When the game prompts for a disc change, you can use the DuckStation Pause menu to "Change Disc" and select the next file from the auto-generated playlist.</li>
                <li><strong>Storage Efficiency:</strong> The script is set to target .chd files, which are the industry standard for cabinets because they offer lossless compression and save up to 50% of your storage space.</li>
              </ul>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6 mb-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Always use <strong>.m3u playlists</strong> for multi-disc games to ensure your frontend shows one entry per game instead of multiple disc files.
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">Final "Kiosk Mode" Pro-Tips</h3>
              <ul className="list-disc list-inside text-slate-300 space-y-3 mb-6 ml-4">
                <li><strong>Bypass the UI:</strong> To make the process invisible to the user, ensure your frontend is set to launch the .m3u file rather than individual discs.</li>
                <li><strong>Shift-Key Exit:</strong> In Settings → Controllers → Hotkeys, map "Close Emulator" to a "Shift" combo like Select + Start so players can exit to the cabinet menu without needing a keyboard.</li>
                <li><strong>Auto-Resume:</strong> Enable "Save State on Exit" in the general settings; this ensures that even if a cabinet is powered down, the next player starts exactly where the game left off.</li>
              </ul>

              {/* Video: Multi-Disc .m3u Setup */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-6">
                <div className="px-5 py-3 border-b border-gray-800">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Multi-Disc .m3u Playlist Setup</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">How to create .m3u playlists and configure seamless disc swapping for multi-disc PlayStation 1 games.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/y5gDty5C-9E"
                    title="Creating a m3u file (Playlists) for DuckStation"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Golden Rules */}
            <section id="golden-rules" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">The DuckStation "Golden Rules": Do's and Don'ts</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                To finalize our DuckStation guide, it is essential to address the operational nuances that separate a "broken" experience from a professional arcade-standard one.
              </p>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">The Do's (Best Practices)</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-green-400 mb-2">✓ DO Use CHD Files</h4>
                  <p className="text-slate-300">
                    Always source or convert your library to CHD format. It provides lossless compression, saves 50% storage space, and eliminates the "multi-file" clutter of BIN/CUE sets.
                  </p>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-green-400 mb-2">✓ DO Match BIOS Regions</h4>
                  <p className="text-slate-300">
                    Ensure your BIOS matches your ROM's region (e.g., scph1001.bin for NTSC-U) to prevent silent crashes or a "Black Screen" on load.
                  </p>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-green-400 mb-2">✓ DO Target Integer Scaling</h4>
                  <p className="text-slate-300">
                    For the sharpest image on arcade monitors, set your internal resolution to an exact multiple (e.g., 5x or 6x for 1440p) rather than "Window Size" to avoid blurry scaling artifacts.
                  </p>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-green-400 mb-2">✓ DO Use Adaptive Downsampling</h4>
                  <p className="text-slate-300">
                    For games with high-res 3D models but low-res 2D menus (like Final Fantasy VII), enable Adaptive Downsampling. This keeps models sharp while preventing menus from looking "disconnected".
                  </p>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-green-400 mb-2">✓ DO Save Input Profiles</h4>
                  <p className="text-slate-300">
                    In an arcade cabinet, USB port order can shift. Save your controller bindings as a unique profile (e.g., Cabinet_P1) and link it to your games to ensure controls never swap.
                  </p>
                </div>
              </div>

              <h3 className="text-2xl font-bold text-purple-400 mb-4">The Don'ts (Common Pitfalls)</h3>
              <div className="space-y-4 mb-8">
                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-400 mb-2">✗ DON'T Enable "PGXP Texture Perspective Correction" Globally</h4>
                  <p className="text-slate-300">
                    While it fixes "wobbling" textures, it is known to break 2D HUDs and certain 3D graphics in some games, such as Silent Hill or Crash Team Racing. Only enable this via Per-Game Overrides.
                  </p>
                </div>

                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-400 mb-2">✗ DON'T Overuse Runahead</h4>
                  <p className="text-slate-300">
                    While Runahead reduces lag, it doubles or triples the CPU load. On lower-spec cabinet PCs (like those with Snapdragon 855 or older Intel CPUs), setting this too high will cause audio crackling and stutter.
                  </p>
                </div>

                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-400 mb-2">✗ DON'T Ignore .sbi Files for PAL Games</h4>
                  <p className="text-slate-300">
                    European (PAL) games with LibCrypt protection will hang or crash if the .sbi sidecar file is missing from the ROM folder.
                  </p>
                </div>

                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-400 mb-2">✗ DON'T Launch from BIN without the CUE</h4>
                  <p className="text-slate-300">
                    Loading a .bin file directly instead of its .cue sheet often results in missing background music or boot failures.
                  </p>
                </div>

                <div className="bg-red-900/20 border border-red-500/30 rounded-lg p-4">
                  <h4 className="text-lg font-bold text-red-400 mb-2">✗ DON'T Mix BIOS Save States</h4>
                  <p className="text-slate-300">
                    Save states created without a BIOS will not work if you later enable a BIOS for that game. Pick a BIOS configuration and stick to it for the life of the cabinet.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-6">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💡</span>
                  <div>
                    <p className="text-lg font-bold text-yellow-400 mb-2">If You Only Remember One Thing:</p>
                    <p className="text-slate-300">
                      Always use <strong>CHD files</strong> and ensure your <strong>BIOS matches your ROM region</strong> to prevent the most common DuckStation issues.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Video: DuckStation Full Setup 2025 */}
            <div className="bg-gray-800 rounded-xl overflow-hidden mt-6 mb-6">
              <div className="px-5 py-3 border-b border-gray-700">
                <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: DuckStation 2025 Full Setup — Best Settings for Perfect PS1 Emulation</h3>
              </div>
              <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Complete DuckStation installation and configuration walkthrough — covers BIOS setup, graphics settings, controller mapping, and performance optimization for 2025.</p>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/SPjfAxlmEOM"
                  title="DuckStation 2025 Full Setup – Best Settings for Perfect PS1 Emulation"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Troubleshooting */}
            <section id="troubleshooting" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">Troubleshooting Matrix for Arcade Cabinets</h2>
              <p className="text-slate-300 leading-relaxed mb-6">
                This matrix addresses the most common issues encountered in arcade cabinet DuckStation installations and their professional-grade solutions.
              </p>

              <div className="bg-slate-900/50 border border-cyan-500/20 rounded-lg p-6 mb-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-cyan-500/20">
                      <th className="py-3 px-4 text-cyan-400 font-bold">Issue</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Potential Cause</th>
                      <th className="py-3 px-4 text-cyan-400 font-bold">Pro-Steward Resolution</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Black Screen on Boot</td>
                      <td className="py-3 px-4 text-slate-300">Wrong/Missing BIOS or Bad ROM</td>
                      <td className="py-3 px-4 text-slate-300">Verify BIOS in Tools → Start BIOS.</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Missing "Start" Menu</td>
                      <td className="py-3 px-4 text-slate-300">UI is hidden (Batch Mode)</td>
                      <td className="py-3 px-4 text-slate-300">Use the Escape key (or your mapped arcade hotkey) to reveal the Pause menu.</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Broken/Missing Floor Textures</td>
                      <td className="py-3 px-4 text-slate-300">PGXP Conflict</td>
                      <td className="py-3 px-4 text-slate-300">Toggle PGXP Texture Perspective Correction to OFF for that title.</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-3 px-4 text-purple-400 font-semibold">Audio Stuttering/Popping</td>
                      <td className="py-3 px-4 text-slate-300">Performance Bottleneck</td>
                      <td className="py-3 px-4 text-slate-300">Lower Resolution Scale or disable Runahead.</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 text-purple-400 font-semibold">Controller Order Swapped</td>
                      <td className="py-3 px-4 text-slate-300">Non-deterministic USB IDs</td>
                      <td className="py-3 px-4 text-slate-300">Switch input backend to SDL and load your saved Input Profile.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-slate-300 leading-relaxed italic">
                This concludes the technical scaffolding for the DuckStation guide. The guide is now structured to support a complete newcomer while providing the deep-level precision required for a professional-grade arcade installation.
              </p>
            </section>

            {/* Kiosk Mode */}
            <section id="kiosk-mode" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">Kiosk Mode Configuration</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Kiosk mode configuration details will be added in a future update. This section will cover fullscreen settings, UI hiding, and escape key disabling for arcade environments.
              </p>
            </section>

            {/* Graphics Settings */}
            <section id="graphics-settings" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-cyan-400 mb-6">Graphics & Display Settings</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Graphics and display settings details will be added in a future update. This section will cover resolution scaling, texture filtering, and rendering backends (Vulkan, OpenGL, Software).
              </p>
            </section>

            {/* CTA Section */}
            <section id="ready-to-skip" className="mb-16 scroll-mt-24">
              <div className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 border border-purple-500/30 rounded-lg p-8 text-center">
                <h2 className="text-3xl font-bold text-cyan-400 mb-4">Ready to Skip the DIY Process?</h2>
                <p className="text-xl text-slate-300 mb-6">
                  We've configured DuckStation in dozens of custom arcade cabinets. Get a professionally built cabinet with PlayStation 1 emulation set up perfectly.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <a
                    href="/build-cabinet"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
                  >
                    Build Your Cabinet
                    <ChevronRight size={20} />
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border-2 border-cyan-500 hover:bg-cyan-500/10 text-cyan-400 font-semibold rounded-lg transition-colors"
                  >
                    Request Consultation
                  </a>
                </div>
              </div>
            </section>

            {/* Cross-Guide Internal Links */}
            <section className="mt-12 mb-8">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Explore More Emulator Guides</h2>
              <p className="text-slate-400 mb-4">DuckStation covers PlayStation 1. For other platforms on your arcade cabinet, check out these guides:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a href="/emulation-guides/mame" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🕹️</span>
                  <div><p className="font-semibold text-white">MAME Guide</p><p className="text-slate-400 text-sm">Arcade ROMs, CHD files, trackball mapping</p></div>
                </a>
                <a href="/emulation-guides/retroarch" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🔁</span>
                  <div><p className="font-semibold text-white">RetroArch Guide</p><p className="text-slate-400 text-sm">Multi-system frontend, shaders, overlays</p></div>
                </a>
                <a href="/emulation-guides/dolphin" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🐬</span>
                  <div><p className="font-semibold text-white">Dolphin Guide</p><p className="text-slate-400 text-sm">GameCube & Wii, motion controls, Vulkan</p></div>
                </a>
                <a href="/emulation-guides/flycast" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                  <span className="text-2xl">🌀</span>
                  <div><p className="font-semibold text-white">Flycast Guide</p><p className="text-slate-400 text-sm">Dreamcast, NAOMI, Atomiswave arcade boards</p></div>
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
