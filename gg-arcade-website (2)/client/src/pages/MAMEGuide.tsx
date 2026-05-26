import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, ChevronRight, Home, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// SEO meta tags managed via document.title and meta elements

export default function MAMEGuide() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  // Set document title, favicon, and breadcrumb schema for SEO
  useEffect(() => {
    document.title = "MAME Arcade Cabinet Setup Guide 2026 | G&G Arcade";
    
    // Set custom favicon
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement || document.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'icon';
    link.href = '/mame-favicon.ico';
    document.getElementsByTagName('head')[0].appendChild(link);
    
    // Add breadcrumb schema markup
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Emulation Guides",
          "item": `${window.location.origin}/emulation-guides`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "MAME Guide",
          "item": window.location.href
        }
      ]
    });
    document.getElementsByTagName('head')[0].appendChild(script);

    // Add Article schema markup
    const articleScript = document.createElement('script');
    articleScript.type = 'application/ld+json';
    articleScript.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "MAME Arcade Cabinet Setup Guide 2026",
      "description": "Complete guide to MAME emulator setup for arcade cabinets including ROM management, controller configuration, and performance optimization.",
      "author": {
        "@type": "Organization",
        "name": "G&G Arcade",
        "url": window.location.origin
      },
      "publisher": {
        "@type": "Organization",
        "name": "G&G Arcade",
        "logo": {
          "@type": "ImageObject",
          "url": `${window.location.origin}/logo.png`
        }
      },
      "datePublished": "2026-01-20",
      "dateModified": "2026-01-31",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": window.location.href
      },
      "image": `${window.location.origin}/mame-logo.png`,
      "articleSection": "Emulation Guides",
      "keywords": "MAME, arcade cabinet, ROM sets, controller mapping, arcade emulation, retro gaming"
    });
    document.getElementsByTagName('head')[0].appendChild(articleScript);
  }, []);

  // Table of contents with all sections
  const sections = [
    { id: "what-is-mame", title: "What is MAME?" },
    { id: "mame-vs-fbneo", title: "MAME vs FBNeo" },
    { id: "installation", title: "Installation on Windows" },
    { id: "rom-sets", title: "ROM Sets & Versions" },
    { id: "basic-configuration", title: "Basic Configuration" },
    { id: "controller-mapping", title: "Controller Mapping" },
    { id: "controls-not-working", title: "Controls Not Working" },
    { id: "2-player-setup", title: "2-Player Setup" },
    { id: "ipac-configuration", title: "I-PAC Configuration" },
    { id: "disable-hotkeys", title: "Disable Menu Hotkeys" },
    { id: "crt-configuration", title: "CRT Monitor Configuration" },
    { id: "lcd-settings", title: "LCD Cabinet Settings" },
    { id: "screen-rotation", title: "Screen Rotation for Vertical Games" },
    { id: "aspect-ratio", title: "Aspect Ratio Settings" },
    { id: "scan-lines", title: "Scan Line Effects" },
    { id: "performance", title: "Performance Optimization" },
    { id: "audio-crackling", title: "Audio Crackling Fix" },
    { id: "black-screen", title: "Black Screen Troubleshooting" },
    { id: "backup-settings", title: "Backup Configuration" },
    { id: "best-version", title: "Best MAME Version" },
    { id: "hardware-boards", title: "Hardware Board Integration" },
    { id: "swapped-controllers", title: "Recovery: Swapped Controller IDs" },
    { id: "hard-learned-lessons", title: "Hard-Learned Lessons" },
    { id: "mame-ini-template", title: "mame.ini Template" },
    { id: "configuration-law", title: "Configuration Precedence Law" },
    { id: "common-mistakes", title: "Common Customer Mistakes" },
  ];

  // Filter sections based on search term
  const filteredSections = sections.filter((section) =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Scroll spy effect - highlights active section as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to section with smooth behavior
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Text highlighting effect for search
  useEffect(() => {
    // MAME guide uses div.lg:col-span-3 for content, not article
    const contentArea = document.querySelector('.lg\\:col-span-3.space-y-12');
    if (!contentArea) return;

    // Remove existing highlights
    const existingHighlights = contentArea.querySelectorAll('mark.search-highlight');
    existingHighlights.forEach(mark => {
      const parent = mark.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(mark.textContent || ''), mark);
        parent.normalize(); // Merge adjacent text nodes
      }
    });

    // If search term is empty or too short, don't highlight
    if (!searchTerm || searchTerm.length < 2) return;

    // Find and highlight matching text
    const searchRegex = new RegExp(`(${searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const walker = document.createTreeWalker(
      contentArea,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: (node) => {
          // Skip if parent is already a mark or is a script/style tag
          if (node.parentElement?.tagName === 'MARK' || 
              node.parentElement?.tagName === 'SCRIPT' || 
              node.parentElement?.tagName === 'STYLE') {
            return NodeFilter.FILTER_REJECT;
          }
          return searchRegex.test(node.textContent || '') 
            ? NodeFilter.FILTER_ACCEPT 
            : NodeFilter.FILTER_REJECT;
        }
      }
    );

    const nodesToReplace: { node: Node; parent: Node }[] = [];
    let currentNode;
    while ((currentNode = walker.nextNode())) {
      nodesToReplace.push({ node: currentNode, parent: currentNode.parentNode! });
    }

    nodesToReplace.forEach(({ node, parent }) => {
      const text = node.textContent || '';
      const fragment = document.createDocumentFragment();
      let lastIndex = 0;
      let match;
      searchRegex.lastIndex = 0;

      while ((match = searchRegex.exec(text)) !== null) {
        // Add text before match
        if (match.index > lastIndex) {
          fragment.appendChild(document.createTextNode(text.substring(lastIndex, match.index)));
        }
        // Add highlighted match
        const mark = document.createElement('mark');
        mark.className = 'search-highlight';
        mark.style.backgroundColor = '#fbbf24'; // Yellow highlight
        mark.style.color = '#000';
        mark.style.padding = '2px 0';
        mark.style.borderRadius = '2px';
        mark.textContent = match[0];
        fragment.appendChild(mark);
        lastIndex = searchRegex.lastIndex;
      }

      // Add remaining text
      if (lastIndex < text.length) {
        fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
      }

      parent.replaceChild(fragment, node);
    });

    // Update match count
    const highlights = contentArea.querySelectorAll('mark.search-highlight');
    setMatchCount(highlights.length);
  }, [searchTerm]);

  return (
    <>
      
      <div className="min-h-screen bg-slate-950">
        {/* Header with Breadcrumb */}
        <div className="bg-slate-900/50 border-b border-purple-500/20">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center gap-2 text-sm text-slate-400 mb-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Home className="w-4 h-4" />
                  Home
                </Button>
              </Link>
              <ChevronRight className="w-4 h-4" />
              <Link href="/emulation-guides">
                <Button variant="ghost" size="sm">
                  Emulation Guides
                </Button>
              </Link>
              <ChevronRight className="w-4 h-4" />
              <span className="text-purple-400">MAME Guide</span>
            </div>
            
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-4 mb-2">
                  <img 
                    src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/IgQABgYbFlWlNqQT.png" 
                    alt="MAME Logo" 
                    className="w-16 h-16 md:w-20 md:h-20 object-contain"
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-purple-500/20 border border-purple-500/40 rounded text-purple-300 text-xs font-bold uppercase tracking-wider">Standalone MAME</span>
                      <span className="text-slate-500 text-xs">mame.exe · mame.ini · Full ROM set</span>
                    </div>
                    <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                      The Complete MAME Guide for Arcade Cabinets
                    </h1>
                  </div>
                </div>
                <p className="text-slate-300 text-lg">
                  Professional arcade cabinet builder's definitive guide to standalone MAME configuration, hardware integration, and troubleshooting
                </p>
                {/* RetroArch cross-link */}
                <div className="flex items-center gap-3 mt-4 p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                  <span className="text-cyan-400 text-lg">🔀</span>
                  <div className="flex-1">
                    <p className="text-sm text-slate-300"><strong className="text-cyan-400">Using MAME inside RetroArch?</strong> This guide covers the standalone <code className="bg-slate-800 px-1 rounded text-xs">mame.exe</code> workflow. For the RetroArch libretro core approach, see the dedicated guide.</p>
                  </div>
                  <Link href="/emulation-guides/mame-retroarch">
                    <button className="flex-shrink-0 px-3 py-1.5 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 rounded text-cyan-300 text-xs font-semibold transition-colors whitespace-nowrap">MAME via RetroArch →</button>
                  </Link>
                </div>
                {/* Quick Facts Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                  {[
                    { label: "Platform", value: "Arcade" },
                    { label: "Version", value: "MAME 0.281+" },
                    { label: "BIOS Required", value: "Per-Game" },
                    { label: "Input", value: "RawInput / DInput" },
                    { label: "Frontend", value: "LaunchBox / BigBox" },
                    { label: "OS", value: "Windows" },
                    { label: "ROM Format", value: ".zip / .chd" },
                    { label: "Kiosk Mode", value: "Via mame.ini" },
                  ].map((f) => (
                    <div key={f.label} className="bg-white/5 border border-purple-900/20 rounded-lg p-3">
                      <div className="text-xs text-slate-500 mb-1">{f.label}</div>
                      <div className="text-sm font-semibold text-purple-300">{f.value}</div>
                    </div>
                  ))}
                </div>
              </div>
              <Link href="/emulation-guides">
                <Button variant="outline" size="sm" className="gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  Back to Guides
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="bg-slate-900/30 border-b border-purple-500/10">
          <div className="container mx-auto px-4 py-4">
            <div className="max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search this guide... (e.g., 'controller mapping', 'black screen', 'I-PAC')"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-700 text-slate-200 placeholder:text-slate-500"
                />
              </div>
              {searchTerm && searchTerm.length >= 2 && (
                <div className="mt-2 text-xs text-slate-400">
                  {matchCount > 0 ? (
                    <span className="text-cyan-400">
                      {matchCount} {matchCount === 1 ? 'match' : 'matches'} found
                    </span>
                  ) : (
                    <span className="text-slate-500">No matches found</span>
                  )}
                </div>
              )}
            </div>
            
            {/* Search Results Dropdown */}
            {searchTerm && filteredSections.length > 0 && (
              <div className="mt-2 max-w-2xl bg-slate-800 border border-slate-700 rounded-lg shadow-xl">
                <div className="p-2">
                  <p className="text-xs text-slate-400 px-2 py-1">
                    {filteredSections.length} section{filteredSections.length !== 1 ? "s" : ""} found
                  </p>
                  {filteredSections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => {
                        scrollToSection(section.id);
                        setSearchTerm("");
                      }}
                      className="w-full text-left px-3 py-2 hover:bg-slate-700 rounded flex items-center gap-2 text-slate-200"
                    >
                      <ChevronRight className="w-4 h-4 text-cyan-400" />
                      {section.title}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Table of Contents - Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                <h2 className="text-lg font-bold text-purple-400 mb-4">Table of Contents</h2>
                <nav className="space-y-2">
                  {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left text-sm px-3 py-2 rounded transition-colors ${
                        activeSection === section.id
                          ? "bg-purple-500/20 text-purple-400"
                          : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                      }`}
                    >
                      {section.title}
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Guide Content */}
            <div className="lg:col-span-3 space-y-12">
              
              {/* Introduction */}
              <section className="prose prose-invert max-w-none">
                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-lg p-6 mb-8">
                  <p className="text-slate-300 text-lg leading-relaxed">
                    This guide represents years of professional arcade cabinet building experience, distilled into actionable technical knowledge. 
                    Whether you're configuring your first MAME cabinet or troubleshooting a complex multi-player setup, this resource provides 
                    the definitive answers you need.
                  </p>
                  <p className="text-slate-400 mt-4">
                    <strong className="text-cyan-400">Configuration Best Practice:</strong> A broken game is acceptable, but a broken cabinet is not. 
                    Every setting, every recommendation, every troubleshooting step in this guide is designed to maintain cabinet-wide stability.
                  </p>
                </div>
              </section>

              {/* I. MAME Basics & Setup */}
              <section id="what-is-mame" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3">
                  <span className="text-cyan-400">I.</span> MAME Basics & Setup
                </h2>
                
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    1. What is MAME and why use it for arcade cabinets?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    MAME (Multiple Arcade Machine Emulator) is more than a gaming tool; it is a <strong className="text-purple-400">"reference implementation"</strong> and 
                    technical framework for digital preservation. For arcade cabinets, it is the gold standard because it documents over <strong>32,000 systems</strong> at 
                    the hardware signal level, ensuring your games play exactly as they did on original circuits.
                  </p>
                  <p className="text-slate-400 text-sm">
                    Unlike other emulators that prioritize "playability," MAME treats the fact that games are playable as a method to validate its hardware documentation. 
                    This makes it the authoritative choice for authentic arcade preservation.
                  </p>
                </div>
              </section>

              <section id="mame-vs-fbneo" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    2. MAME vs. FBNeo — which is better for arcade cabinets?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <strong className="text-purple-400">MAME</strong> prioritizes accuracy and rigorous hardware documentation, treating the fact that games are "playable" 
                    as a method to validate that documentation. <strong className="text-purple-400">FBNeo</strong> (FinalBurn Neo) focuses on playability, often including 
                    patches for bugs, cheats, and RetroAchievements that MAME avoids.
                  </p>
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Recommended Approach:</p>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Use <strong>MAME</strong> if you want an authentic, preserved experience</li>
                      <li>• Use <strong>FBNeo</strong> if you need lower-spec performance or social gaming features</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section id="installation" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    3. How to install MAME on Windows for an arcade cabinet?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Installation is simple: download the latest binary from <a href="https://mamedev.org" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">mamedev.org</a>, 
                    extract it to a folder (e.g., <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">C:\MAME</code>), and it is ready—no installer is required.
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-purple-400 font-semibold mb-2">Quick Start:</p>
                    <ol className="space-y-2 text-slate-300 list-decimal list-inside">
                      <li>Download MAME from mamedev.org</li>
                      <li>Extract to <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">C:\MAME</code></li>
                      <li>Place game files in the <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">roms</code> subfolder</li>
                      <li>Launch via <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">mame.exe</code></li>
                    </ol>
                  </div>
                </div>
              </section>

              <section id="rom-sets" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    4. What are the best MAME ROM sets for arcade cabinets?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <strong className="text-purple-400">Always match your ROM set version to your MAME version</strong> (e.g., use 0.284 ROMs with MAME 0.284). 
                    MAME's requirements become stricter as hardware documentation improves, meaning an old 2010 set may lack the security chip or color PROM data 
                    required by a 2026 version.
                  </p>
                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                    <p className="text-red-400 font-semibold mb-2">⚠️ Common Mistake:</p>
                    <p className="text-slate-300">
                      Running an old 2010 ROM set on a 2026 version of MAME will result in games failing to load. MAME is a documentation project; 
                      as the code gets more accurate, the ROM requirements get stricter. Version mismatch is the #1 cause of "game won't start" issues.
                    </p>
                  </div>

                  {/* If You Only Remember One Thing */}
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/40 rounded-lg p-6 mt-6">
                    <p className="text-yellow-300 font-bold text-lg mb-2">💡 If You Only Remember One Thing:</p>
                    <p className="text-white text-lg font-semibold">
                      MAME is a moving target—ROM version must match EXE version.
                    </p>
                    <p className="text-slate-300 mt-2">
                      MAME treats playability as validation for hardware documentation, not the goal. As documentation improves, 
                      ROM requirements get stricter. Always use ROM sets that match your MAME version exactly (e.g., 0.284 ROMs with MAME 0.284).
                    </p>
                  </div>
                </div>
              </section>

              <section id="basic-configuration" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    5. How to configure MAME for arcade controls?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Launch any game, press <kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">Tab</kbd> to open the internal menu, and navigate to 
                    <strong className="text-cyan-400"> Input Settings</strong>.
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Configuration Options:</p>
                    <ul className="space-y-2 text-slate-300">
                      <li>• <strong>Input Assignments (this system)</strong> - Map controls for a specific game</li>
                      <li>• <strong>Input Assignments (general)</strong> - Set defaults for your entire library</li>
                    </ul>
                  </div>

                  {/* Video: Arcade Joystick Mapping in MAME */}
                  <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mt-6">
                    <div className="px-5 py-3 border-b border-gray-800">
                      <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: How to Map Arcade Joysticks in MAME &amp; RetroArch</h3>
                    </div>
                    <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Step-by-step demonstration of mapping arcade controls — covers both standalone MAME and MAME via RetroArch libretro core.</p>
                    <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/TEYM6UrLTL0"
                        title="How to map arcade joysticks to Retroarch and MAME libretro"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>
              </section>              {/* II. Controller & Input Configuration */}
              <section id="controller-mapping" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">II.</span> Controller & Input Configuration
                </h2>
                
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    6. How do I map arcade joystick and buttons in MAME?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    In the Input Settings menu, highlight an action (like "P1 Button 1"), press your "Select" key (usually <kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">Enter</kbd>), 
                    then press the physical button on your cabinet. Wait one second for MAME to register the new mapping.
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-purple-400 font-semibold mb-2">Step-by-Step:</p>
                    <ol className="space-y-2 text-slate-300 list-decimal list-inside">
                      <li>Launch any game</li>
                      <li>Press <kbd className="bg-slate-900 px-2 py-1 rounded text-cyan-400">Tab</kbd> to open menu</li>
                      <li>Navigate to <strong>Input Settings</strong></li>
                      <li>Highlight the action you want to map</li>
                      <li>Press <kbd className="bg-slate-900 px-2 py-1 rounded text-cyan-400">Enter</kbd></li>
                      <li>Press the physical button/joystick direction</li>
                      <li>Wait 1 second for confirmation</li>
                    </ol>
                  </div>
                </div>
              </section>

              <section id="controls-not-working" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    7. Why are my MAME controls not working in games?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    This is often caused by an incompatible <strong className="text-purple-400">Input Provider</strong>. Standard Windows MAME defaults to 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">rawinput</code>, which can fail if you are using keyboard simulation tools 
                    like JoyToKey or accessing the cabinet via Remote Desktop.
                  </p>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <p className="text-green-400 font-semibold mb-2">✅ Solution:</p>
                    <p className="text-slate-300 mb-2">
                      Try switching your <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">keyboardprovider</code> or 
                      <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">joystickprovider</code> to 
                      <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">dinput</code> or 
                      <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">win32</code> in <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">mame.ini</code>.
                    </p>
                    <p className="text-slate-400 text-sm">
                      Note: You must fully restart MAME for this change to apply—it won't "hot-swap".
                    </p>
                  </div>
                </div>
              </section>

              <section id="2-player-setup" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    8. How to set up 2-player controls in MAME arcade cabinet?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    MAME automatically renumbers player positions by scanning the device tree at startup. To ensure Player 2 is always recognized, 
                    map their joystick and buttons under <strong className="text-purple-400">Input Assignments (general) → Player 2 Controls</strong>.
                  </p>
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Important Settings:</p>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Ensure <strong>"Multiple Keyboards"</strong> or <strong>"Multiple Mice"</strong> is enabled if your encoders present as separate devices</li>
                      <li>• Map Player 2 controls in <strong>Input Assignments (general)</strong>, not per-game</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section id="ipac-configuration" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    9. MAME I-PAC controller configuration guide
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    I-PAC encoders typically work as standard keyboards. The default Player 1 uses <strong className="text-purple-400">Arrow Keys</strong> for movement 
                    and <kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">Left-Ctrl</kbd>/<kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">Alt</kbd>/<kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">Space</kbd> for buttons, 
                    while Player 2 uses <kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">R/F/D/G</kbd> for movement and 
                    <kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">A/S/Q/W</kbd> for buttons.
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-purple-400 font-semibold mb-2">I-PAC "Shift Mode" Feature:</p>
                    <p className="text-slate-300">
                      Most I-PACs include a <strong className="text-cyan-400">"Shift Mode"</strong>—holding the P1 Start button allows other buttons to function as 
                      <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">Esc</kbd> (Exit) or <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">Tab</kbd> (Menu). 
                      This eliminates the need to drill extra "utility" holes in your cabinet.
                    </p>
                  </div>
                </div>
              </section>

              <section id="disable-hotkeys" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    10. How do I disable MAME menu hotkeys on an arcade cabinet?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    To prevent accidental menu triggers during gameplay, reassign the <strong className="text-purple-400">UI Mode Key</strong> (default is 
                    <kbd className="bg-slate-800 px-2 py-1 rounded text-purple-400">Scroll Lock</kbd>) to a less accessible key using the 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">-uimodekey</code> command.
                  </p>
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Alternative Method:</p>
                    <p className="text-slate-300">
                      You can also unmap the <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">Tab</kbd> key from the UI menu inside 
                      <strong> Input (General) → User Interface</strong>.
                    </p>
                  </div>
                </div>
              </section>

              {/* III. Video & Display Settings */}
              <section id="crt-configuration" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">III.</span> Video & Display Settings
                </h2>
                
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    11. How to configure MAME for a CRT arcade monitor?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    To achieve pixel-perfect authenticity, use a graphics card with native analog output and set MAME to use the game's native resolution. 
                    Enable <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">-switchres</code> in your configuration to allow MAME to change 
                    the monitor's resolution to match the original arcade hardware.
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-purple-400 font-semibold mb-2">CRT Setup Requirements:</p>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Graphics card with native analog output (VGA/RGB)</li>
                      <li>• Enable <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">-switchres</code> for dynamic resolution switching</li>
                      <li>• Use CRT Emudriver for 15kHz sync signal support</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section id="lcd-settings" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    12. Best MAME video settings for an LCD arcade cabinet?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    For LCDs, use the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">BGFX</code> or 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">D3D</code> video backends with 
                    <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">-unevenstretch</code> enabled to fill the screen without artifacts. 
                    Enable <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">-keepaspect</code> to ensure your games don't look "squashed" or "stretched" 
                    beyond their original 4:3 or 3:4 shape.
                  </p>
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Recommended LCD Settings:</p>
                    <pre className="bg-slate-900 p-3 rounded text-sm text-purple-400 overflow-x-auto">
{`video                     bgfx
keepaspect                1
unevenstretch             1
artwork_crop              1`}
                    </pre>
                  </div>
                </div>
              </section>

              <section id="screen-rotation" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    13. How to fix MAME screen rotation for vertical games?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <strong className="text-red-400">Never force rotation globally in mame.ini.</strong> Instead, create a file named 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">vertical.ini</code> in your <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">ini</code> folder 
                    and put the rotation settings (like <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">rotate 1</code> or 
                    <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">ror 1</code>) inside it.
                  </p>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <p className="text-green-400 font-semibold mb-2">✅ Pro Tip:</p>
                    <p className="text-slate-300 mb-2">
                      This ensures only vertical titles are rotated, while horizontal games remain correct. This is part of the 
                      <strong className="text-cyan-400"> Configuration Precedence Law</strong>—use the most specific file possible to avoid breaking the rest of your cabinet.
                    </p>
                    <pre className="bg-slate-900 p-3 rounded text-sm text-purple-400 overflow-x-auto mt-2">
{`# vertical.ini
ror                       1
keepaspect                1`}
                    </pre>
                  </div>
                </div>
              </section>

              <section id="aspect-ratio" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    14. MAME aspect ratio settings for a 4:3 arcade monitor
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Standard CRT arcade monitors are 4:3. Ensure <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">-keepaspect</code> is 
                    <strong className="text-green-400"> ON</strong> so MAME preserves the original hardware's intended shape. If you are using a widescreen display 
                    in a cabinet, use <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">-artwork_crop</code> to maximize the gameplay area.
                  </p>
                </div>
              </section>

              <section id="scan-lines" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    15. How to add scan line effects in MAME?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Enable <strong className="text-purple-400">HLSL</strong> (for Windows/Direct3D) or <strong className="text-purple-400">BGFX shaders</strong>. 
                    These simulate the look of vintage CRT monitors, including scanlines, shadow masks, and screen curvature.
                  </p>
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Recommendation:</p>
                    <p className="text-slate-300">
                      BGFX is generally easier to set up with modern presets and provides excellent CRT simulation without the complexity of HLSL configuration.
                    </p>
                  </div>
                </div>
              </section>

              {/* IV. Performance & Troubleshooting */}
              <section id="performance" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">IV.</span> Performance & Troubleshooting
                </h2>
                
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    16. Why is MAME running slow on my arcade cabinet?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    MAME targets accuracy over speed; if a game runs slowly, your CPU may not meet the requirements for that specific driver. 
                    Late 90s/2000s 3D games require high-clock-speed processors (3GHz+).
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-purple-400 font-semibold mb-2">Performance Tips:</p>
                    <ul className="space-y-2 text-slate-300">
                      <li>• Check if you are "CPU bound" by running a benchmark with <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">-bench 90</code></li>
                      <li>• MAME is <strong>CPU-intensive</strong>, not GPU-heavy—prioritize raw clock speed</li>
                      <li>• Recommended: Modern Intel i5 or better for late-90s 3D games</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section id="audio-crackling" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    17. How to fix MAME audio crackling or stuttering?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Audio stutter usually means the emulation cannot keep up with the real-time speed of the game. To reduce lag and stutter, 
                    switch your sound subsystem to <strong className="text-purple-400">PortAudio</strong> 
                    (<code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">-sound portaudio</code>).
                  </p>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                    <p className="text-green-400 font-semibold mb-2">✅ Solution:</p>
                    <p className="text-slate-300 mb-2">
                      PortAudio provides much lower latency than the standard <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">dsound</code>. 
                      Ensure no heavy background processes are running on your cabinet's OS.
                    </p>
                    <pre className="bg-slate-900 p-3 rounded text-sm text-purple-400 overflow-x-auto mt-2">
{`# mame.ini
sound                     portaudio
audio_latency             1`}
                    </pre>
                  </div>
                </div>
              </section>

              <section id="black-screen" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    18. MAME black screen but sound works — solution
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    This often indicates a <strong className="text-purple-400">video backend conflict</strong>. Try manually setting your video provider to 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">d3d</code>, 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">opengl</code>, or 
                    <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">bgfx</code> instead of <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">auto</code>.
                  </p>
                  <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Troubleshooting Steps:</p>
                    <ol className="space-y-2 text-slate-300 list-decimal list-inside">
                      <li>Open <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">mame.ini</code></li>
                      <li>Find the <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">video</code> setting</li>
                      <li>Change from <code className="bg-slate-900 px-2 py-1 rounded text-red-400">auto</code> to 
                        <code className="bg-slate-900 px-2 py-1 rounded text-green-400 ml-1">bgfx</code> or 
                        <code className="bg-slate-900 px-2 py-1 rounded text-green-400 ml-1">d3d</code></li>
                      <li>If on Windows, ensure DirectX runtimes are fully updated</li>
                      <li>Restart MAME completely</li>
                    </ol>
                  </div>
                </div>
              </section>

              <section id="backup-settings" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    19. How to back up MAME configuration and settings?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Your critical <strong className="text-purple-400">"cabinet law"</strong> lives in two places: initialization files 
                    (<code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">.ini</code>) and core configuration files 
                    (<code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">.cfg</code>).
                  </p>
                  <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                    <p className="text-purple-400 font-semibold mb-2">What to Back Up:</p>
                    <ul className="space-y-2 text-slate-300">
                      <li>• <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">mame.ini</code> - Global settings</li>
                      <li>• <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">cfg/</code> directory - All button mappings, DIP switches, and folder paths</li>
                      <li>• <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">ini/</code> directory - Per-game and category-specific settings</li>
                      <li>• <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">ctrlr/</code> directory - Controller profiles</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section id="best-version" className="scroll-mt-24">
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-3">
                    20. Best MAME version for arcade cabinet (current vs. older)?
                  </h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    <strong className="text-green-400">Always the latest version.</strong> New releases include better hardware documentation and "cleaner" ROM dumps. 
                    While older versions (like MAME 2003) are faster on weak hardware, they contain countless known inaccuracies that modern MAME has resolved.
                  </p>
                  <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                    <p className="text-cyan-400 font-semibold mb-2">Recommended Approach:</p>
                    <p className="text-slate-300">
                      Use the latest MAME version from <a href="https://mamedev.org" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">mamedev.org</a> 
                      for the most accurate arcade preservation experience. If you need better performance on weak hardware, upgrade your CPU rather than downgrading MAME.
                    </p>
                  </div>
                </div>
              </section>

              {/* Video: MAME Full Setup Guide */}
              <div className="bg-gray-800 rounded-xl overflow-hidden mt-6 mb-6">
                <div className="px-5 py-3 border-b border-gray-700">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: MAME Master Guide — Full Setup (August 2025)</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Complete walkthrough of MAME 0.281 installation, mame.ini configuration, controller mapping, and frontend integration.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/IhhmsXfOMMw"
                    title="MAME Master Guide - The Full Setup Guide"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Hardware Board Integration */}
              <section id="hardware-boards" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">V.</span> Hardware Board Integration
                </h2>
                
                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <p className="text-slate-300 leading-relaxed">
                    Understanding how MAME interacts with specific hardware boards is critical for professional cabinet builds. This section covers the three 
                    main categories of encoder boards and their MAME-specific configuration requirements.
                  </p>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-4">Ultimarc Boards (I-PAC, J-PAC, A-PAC)</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Ultimarc boards are the <strong className="text-purple-400">industry standard</strong> because they were designed specifically to match MAME's internal logic.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-cyan-400 mb-2">Native MAME Compatibility</h4>
                      <p className="text-slate-300">
                        By default, an I-PAC operates in <strong>Keyboard Mode</strong>. It comes pre-programmed with MAME's standard keycodes 
                        (e.g., Player 1 Start = <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">1</kbd>, Coin 1 = 
                        <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">5</kbd>, P1 Button 1 = 
                        <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">Left Ctrl</kbd>). This means you can often "plug and play" without any initial remapping.
                      </p>
                    </div>

                    <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-purple-400 mb-2">The "Shift" Logic</h4>
                      <p className="text-slate-300">
                        I-PACs feature a built-in <strong className="text-cyan-400">"Shift" function</strong>. Holding down the P1 Start button allows other buttons 
                        to send different codes (e.g., P1 Start + Button 1 = <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">Escape</kbd> to exit, 
                        or P1 Start + Joystick Right = <kbd className="bg-slate-900 px-2 py-1 rounded text-purple-400">Tab</kbd> for the menu). 
                        This eliminates the need to drill "Admin" holes in your cabinet, preserving structural integrity.
                      </p>
                    </div>

                    <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-cyan-400 mb-2">Multi-Mode Operations</h4>
                      <p className="text-slate-300 mb-2">
                        Modern I-PACs can switch between Keyboard, DInput, and XInput modes via firmware. In MAME, if you use XInput mode, 
                        you must ensure your <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">joystickprovider</code> in 
                        <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400 ml-1">mame.ini</code> is set to 
                        <code className="bg-slate-900 px-2 py-1 rounded text-purple-400 ml-1">xinput</code> or 
                        <code className="bg-slate-900 px-2 py-1 rounded text-purple-400 ml-1">winhybrid</code> for the best results.
                      </p>
                    </div>

                    <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-purple-400 mb-2">J-PAC Specifics</h4>
                      <p className="text-slate-300">
                        The J-PAC connects a PC to a standard JAMMA arcade cabinet. It acts as a video amplifier and a sync filter, ensuring that a 31kHz signal 
                        from your PC doesn't damage a 15kHz arcade monitor.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-4">Gotek Boards (Floppy Emulators)</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Gotek boards are not "encoders" but rather hardware floppy disk emulators used primarily in cabinets running vintage computer systems 
                    (like the Amiga, Apple II, or IBM PC).
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-cyan-400 mb-2">The MAME-to-Hardware Bridge</h4>
                      <p className="text-slate-300">
                        MAME's internal <code className="bg-slate-900 px-2 py-1 rounded text-purple-400">chdman</code> and disk utilities can generate and read 
                        <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400 ml-1">.HFE</code> image files. This is the native format for Gotek drives 
                        running HxC or FlashFloppy firmware.
                      </p>
                    </div>

                    <div className="bg-slate-800/50 border border-purple-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-purple-400 mb-2">Cross-Compatibility</h4>
                      <p className="text-slate-300">
                        You can create a disk image in MAME (e.g., for an Osborne 1), save it as an <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">.HFE</code>, 
                        and put it on a USB stick. When you plug that stick into a physical Gotek drive on a real vintage computer, the hardware sees it as a physical disk.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-2xl font-bold text-cyan-400 mb-4">Generic "Zero Delay" USB Boards</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    These are the most common budget boards found on sites like eBay or Amazon. While they work, they present a specific 
                    <strong className="text-red-400"> "failure mode"</strong> for MAME setups.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-red-400 mb-2">⚠️ The ID Swap Problem</h4>
                      <p className="text-slate-300">
                        Most generic boards use the <strong>exact same USB Hardware ID</strong>. Windows assigns them to "Joy 1" or "Joy 2" based on which one 
                        the OS sees first at startup. If you reboot, your Player 1 and Player 2 controls might swap places.
                      </p>
                    </div>

                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-green-400 mb-2">✅ The Deterministic Fix (mapdevice)</h4>
                      <p className="text-slate-300 mb-2">
                        To solve this, you must use a Controller Configuration File (<code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">.cfg</code>) 
                        in MAME's <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">ctrlr</code> directory. By using the 
                        <code className="bg-slate-900 px-2 py-1 rounded text-purple-400 ml-1">&lt;mapdevice&gt;</code> tag, you can tie a specific USB port's 
                        device ID to a stable MAME ID (e.g., <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">JOYCODE_1</code>).
                      </p>
                      <p className="text-slate-400 text-sm">
                        See the <a href="#swapped-controllers" className="text-cyan-400 hover:underline">Recovery Playbook</a> section below for the complete step-by-step fix.
                      </p>
                    </div>

                    <div className="bg-slate-800/50 border border-cyan-500/20 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-cyan-400 mb-2">Input Provider</h4>
                      <p className="text-slate-300">
                        Generic boards usually use the <strong>DInput (DirectInput)</strong> protocol. In your 
                        <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400 ml-1">mame.ini</code>, you should set 
                        <code className="bg-slate-900 px-2 py-1 rounded text-purple-400 ml-1">joystickprovider</code> to 
                        <code className="bg-slate-900 px-2 py-1 rounded text-purple-400 ml-1">dinput</code> if MAME's auto setting fails to recognize them.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Hardware Comparison Table */}
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-purple-400 mb-4">Hardware Board Comparison</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-slate-300">
                      <thead className="bg-slate-800/50 border-b border-purple-500/20">
                        <tr>
                          <th className="p-3 text-cyan-400">Board Type</th>
                          <th className="p-3 text-cyan-400">Best MAME Mode</th>
                          <th className="p-3 text-cyan-400">Key Feature</th>
                          <th className="p-3 text-cyan-400">Common Issue</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-slate-800">
                          <td className="p-3 font-semibold text-purple-400">Ultimarc I-PAC</td>
                          <td className="p-3">Keyboard Mode</td>
                          <td className="p-3">Built-in "Shift" functions</td>
                          <td className="p-3 text-yellow-400">Conflict with "Natural Keyboard"</td>
                        </tr>
                        <tr className="border-b border-slate-800">
                          <td className="p-3 font-semibold text-purple-400">Gotek Drive</td>
                          <td className="p-3">.HFE Image Support</td>
                          <td className="p-3">MAME-to-Hardware file bridge</td>
                          <td className="p-3 text-yellow-400">Sector ordering traps</td>
                        </tr>
                        <tr>
                          <td className="p-3 font-semibold text-purple-400">Generic USB</td>
                          <td className="p-3">DInput</td>
                          <td className="p-3">Low cost, simple wiring</td>
                          <td className="p-3 text-red-400">Random swapping of P1/P2</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              {/* Recovery Playbook: Swapped Controller IDs */}
              <section id="swapped-controllers" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">VI.</span> Recovery Playbook: Swapped Controller IDs
                </h2>
                
                <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-lg p-6 mb-6">
                  <p className="text-slate-300 leading-relaxed">
                    This is the definitive solution for one of the most frustrating issues in arcade building: <strong className="text-red-400">Swapped Player 1/Player 2 IDs</strong>. 
                    When using generic "Zero Delay" USB encoders, the operating system often reassigns their "Joy 1" and "Joy 2" positions upon reboot, 
                    causing total loss of control logic.
                  </p>
                  <p className="text-cyan-400 mt-4 font-semibold">
                    This deterministic fix uses MAME's stable identification protocol to permanently solve controller swapping issues.
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Step 1: Identify Your Hardware IDs</h3>
                    <p className="text-slate-300 mb-4">
                      MAME assigns IDs based on enumeration order, but it can see unique hardware strings if you look deep enough.
                    </p>
                    <ol className="space-y-3 text-slate-300 list-decimal list-inside">
                      <li>Connect both controllers to your cabinet</li>
                      <li>Open a command prompt/terminal in your MAME directory</li>
                      <li>Run MAME with the verbose flag: <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">mame -v</code></li>
                      <li>Exit MAME immediately and look at the log output</li>
                      <li>Search for lines starting with <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">Input: Adding joystick</code></li>
                      <li>Copy the long Device ID strings for both encoders (e.g., <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">\\?\HID#VID_0079&PID_0006#...</code>)</li>
                    </ol>
                  </div>

                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Step 2: Create the Stable Controller Profile</h3>
                    <p className="text-slate-300 mb-4">
                      You must move beyond session-based configuration and create a permanent hardware profile.
                    </p>
                    <ol className="space-y-3 text-slate-300 list-decimal list-inside mb-4">
                      <li>Go to your MAME folder and open the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">ctrlr</code> directory</li>
                      <li>Create a new text file named <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">stable_sticks.cfg</code> (ensure it ends in .cfg, not .txt)</li>
                      <li>Paste the following code, replacing the device strings with the ones you copied in Step 1:</li>
                    </ol>
                    <pre className="bg-slate-800 p-4 rounded text-sm text-purple-400 overflow-x-auto border border-cyan-500/20">
{`<mameconfig version="10">
    <system name="default">
        <input>
            <mapdevice device="YOUR_P1_ID_HERE" controller="JOYCODE_1" />
            <mapdevice device="YOUR_P2_ID_HERE" controller="JOYCODE_2" />
        </input>
    </system>
</mameconfig>`}
                    </pre>
                  </div>

                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Step 3: Enforce the "Cabinet Law" in mame.ini</h3>
                    <p className="text-slate-300 mb-4">
                      MAME will ignore your new profile until you tell it to load it at startup.
                    </p>
                    <ol className="space-y-3 text-slate-300 list-decimal list-inside">
                      <li>Open your global <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">mame.ini</code> file</li>
                      <li>Locate the <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">ctrlr</code> setting</li>
                      <li>Change it to match your filename: <code className="bg-slate-800 px-2 py-1 rounded text-green-400">ctrlr stable_sticks</code> (do not include the .cfg extension)</li>
                      <li>Save the file and restart MAME (this is an OSD change; a cold start is required)</li>
                    </ol>
                  </div>

                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Step 4: Verification</h3>
                    <ol className="space-y-3 text-slate-300 list-decimal list-inside">
                      <li>Launch any 2-player game (e.g., Street Fighter II)</li>
                      <li>Check if Player 1 and Player 2 are correct</li>
                      <li>Reboot your cabinet</li>
                      <li>Launch the same game. If the controls remain stable despite the OS re-enumerating USB ports, the fix is successful</li>
                    </ol>
                  </div>

                  <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-red-400 mb-4">Step 5: Rollback Plan</h3>
                    <p className="text-slate-300 mb-4">
                      If MAME fails to launch or reports a "Fatal Error" after these changes:
                    </p>
                    <ul className="space-y-3 text-slate-300">
                      <li><strong className="text-red-400">Immediate Action:</strong> Open <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">mame.ini</code> and set 
                        <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">ctrlr</code> back to <code className="bg-slate-800 px-2 py-1 rounded text-red-400">none</code></li>
                      <li><strong className="text-red-400">Revert:</strong> Delete the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">stable_sticks.cfg</code> file from the 
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">ctrlr</code> folder</li>
                      <li><strong className="text-red-400">Baseline:</strong> The system will return to its default (unstable) state, allowing you to re-examine your device IDs for typos</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Hard-Learned Lessons */}
              <section id="hard-learned-lessons" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">VII.</span> Hard-Learned Lessons from the Trenches
                </h2>
                
                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <p className="text-slate-300 leading-relaxed">
                    <em>"A broken game is acceptable, but a broken cabinet is not."</em> These are the raw, unfiltered lessons learned from years of professional 
                    arcade cabinet building and MAME configuration. This is the knowledge that separates hobbyists from professionals.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Hardware Insights */}
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Hardware & Construction</h3>
                    <div className="space-y-4 text-slate-300">
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">The MDF Dust Nightmare</h4>
                        <p className="text-sm">
                          Most builders use 3/4" MDF for sides and 1/2" for panels. If you do this, <strong>wear a mask</strong>—MDF produces a fine, 
                          toxic-feeling dust that gets into everything and can even destroy your shop vacuum.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Cardboard Mockups are Mandatory</h4>
                        <p className="text-sm">
                          Never cut your wood based on a plan you found online without mocking it up 1:1 in cardboard first. You'll likely find your control 
                          panel angle is a "carpal-tunnel nightmare" or that you haven't left enough space for your hand to rest.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">The Piano Hinge Mistake</h4>
                        <p className="text-sm">
                          Builders often use tiny cabinet hinges for the control panel access door. Don't. Use a <strong>full-length piano hinge</strong>; 
                          small hinges will eventually pull out under the stress of heavy play.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">CPU over GPU</h4>
                        <p className="text-sm">
                          MAME is CPU-intensive, not GPU-heavy. I recommend a modern <strong>Intel i5</strong>—the raw clock speed is what drives accurate 
                          emulation of late-90s 3D hardware.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">I-PAC is the Industry Standard</h4>
                        <p className="text-sm">
                          For encoders, I only use <strong>Ultimarc I-PAC boards</strong>. They avoid the "ghost key" matrix issues of cheap Chinese encoders 
                          and have a "Shift" function—holding P1 Start lets other buttons act as Escape or Tab, so you don't need to drill extra "utility" holes.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">VESA Mount Everything</h4>
                        <p className="text-sm">
                          Even if you're using an old CRT now, design the cabinet with a VESA mount setup. It makes future screen swaps a breeze when that 
                          30-year-old tube finally gives up the ghost.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Configuration Secrets */}
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Configuration Secrets</h3>
                    <div className="space-y-4 text-slate-300">
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">The Configuration Precedence Law</h4>
                        <p className="text-sm mb-2">
                          I never touch <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">mame.ini</code> for game-specific tweaks. MAME loads settings 
                          in a specific order:
                        </p>
                        <p className="text-xs bg-slate-800/50 p-2 rounded">
                          Command Line → mame.ini → Orientation (vertical.ini) → Monitor Type (vector.ini) → Driver Source → [gamename].ini
                        </p>
                        <p className="text-sm mt-2">
                          Use the most specific file possible to avoid "breaking" the rest of your cabinet.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Vertical Rotation Strategy</h4>
                        <p className="text-sm">
                          My "pro-tip" for rotating monitors: put your rotation modifiers (like <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">-ror</code> or 
                          <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">-rol</code>) into <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">vertical.ini</code>. 
                          That way, your vertical games automatically flip, but your horizontal ones stay right-side up.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Input Provider Fallback</h4>
                        <p className="text-sm">
                          If controls are unresponsive (especially via Remote Desktop), I change the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">keyboardprovider</code> from 
                          <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">rawinput</code> to <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">win32</code> or 
                          <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">dinput</code>. Note: you must fully restart MAME for this change to apply.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">The "Frame Delay" Trick</h4>
                        <p className="text-sm">
                          On high-end PCs, I raise <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">-frame_delay</code> (up to a value of 8 or 9). 
                          This waits until the last possible millisecond to poll inputs before drawing the frame, which can make MAME feel as snappy as real hardware.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Deterministic Recovery</h4>
                        <p className="text-sm">
                          If a cabinet settings get "weird," I follow my Law 6: <strong>Delete-and-Revert</strong>. I delete the 
                          <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">.cfg</code> file for that specific game in the 
                          <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">cfg</code> folder. This resets the game to my clean baseline without losing 
                          my global cabinet settings.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Common Mistakes */}
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Common Customer Mistakes</h3>
                    <div className="space-y-4 text-slate-300">
                      <div>
                        <h4 className="font-semibold text-red-400 mb-2">The Version Match Rule</h4>
                        <p className="text-sm">
                          The #1 mistake I see is people running an old 2010 ROM set on a 2026 version of MAME. MAME is a documentation project; as the code gets 
                          more accurate, the ROM requirements get stricter. If the set doesn't match the EXE version, the game won't load—period.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-400 mb-2">Missing "Devices" and BIOS</h4>
                        <p className="text-sm">
                          Customers often have the game ROM but miss the "Device" ROMs (like Namco's sound chips) or the system BIOS (like 
                          <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">neogeo.zip</code>). You need these files in your 
                          <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">roms</code> folder, and they must stay zipped.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-400 mb-2">Spamming Coins</h4>
                        <p className="text-sm">
                          I get calls about "Coin Jam" or "Tamper" errors. This isn't a bug—MAME emulates the original mechanical coin chutes. If you "insert" 
                          coins faster than a physical quarter could fall through a slot, the emulated hardware thinks you're cheating and locks the game.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-red-400 mb-2">The 3rd & 4th Player Mirage</h4>
                        <p className="text-sm">
                          Customers often insist on a 4-player control panel. My advice: don't do it unless you have three friends who actually like retro games 
                          and can all show up on the same day. It makes the cabinet massive and the control panel an ergonomic disaster.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Button Layout Logic</h4>
                        <p className="text-sm">
                          For Player 1 and 2, I recommend <strong>7 buttons</strong>. This handles Capcom's 6-button fighters and the specific 1x4 horizontal layout 
                          required for NeoGeo games without constant remapping.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Monitor & Display */}
                  <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Monitor & Display Tips</h3>
                    <div className="space-y-4 text-slate-300">
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Monitor Sync Signals</h4>
                        <p className="text-sm">
                          If you're going "pure" with a CRT, your video card must output a low-frequency <strong>15kHz sync signal</strong>. Most modern cards 
                          don't do this natively; you'll need specific tools like "CRT Emudriver" to avoid a screen that refuses to sync or tears constantly.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Global Video Backends</h4>
                        <p className="text-sm">
                          I set the global video backend to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">bgfx</code> or 
                          <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400 ml-1">d3d</code>. On LCD cabinets, I always enable 
                          <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">-unevenstretch</code> so the game fills the screen without looking like a 
                          blurry mess, but I keep <code className="bg-slate-800 px-2 py-1 rounded text-purple-400">-keepaspect ON</code> to prevent the "squashed" look.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-2">Reducing Latency via PortAudio</h4>
                        <p className="text-sm">
                          To kill audio lag (which makes games "feel" laggy), I switch the sound subsystem to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">portaudio</code>. 
                          It provides a much lower latency than the standard <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">dsound</code>.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Video: MAME + LaunchBox Setup */}
              <div className="bg-gray-800 rounded-xl overflow-hidden mt-6 mb-6">
                <div className="px-5 py-3 border-b border-gray-700">
                  <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: MAME Setup with LaunchBox 2024</h3>
                </div>
                <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Full walkthrough of integrating MAME with LaunchBox — covers ROM import, metadata scraping, BigBox kiosk mode, and per-game configurations.</p>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/315Gl0xaUFU"
                    title="Mame Setup with Launchbox 2024"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* mame.ini Template */}
              <section id="mame-ini-template" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">VIII.</span> Production mame.ini Template
                </h2>
                
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-lg p-6 mb-6">
                  <p className="text-slate-300 leading-relaxed">
                    This <code className="bg-slate-800 px-2 py-1 rounded text-cyan-400">mame.ini</code> template is built specifically for arcade cabinets using the 
                    <strong className="text-purple-400">configuration best practices</strong> and the provided technical standards. It prioritizes cabinet-wide stability 
                    and low input latency.
                  </p>
                  <p className="text-cyan-400 mt-4 font-semibold">
                    Important: These settings establish the "Host Environment." Do not modify these for game-specific issues; use the hierarchy (e.g., pacman.ini) instead.
                  </p>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">Global mame.ini Template (Standard 2026 Build)</h3>
                  <pre className="bg-slate-800 p-4 rounded text-sm text-purple-400 overflow-x-auto border border-cyan-500/20">
{`# --- CORE PERFORMANCE OPTIONS ---
# Best Practice: Prioritize stability and polling speed.
lowlatency                1       # Reduces lag by roughly 1 frame
frame_delay               0       # Set 0 globally; tweak per-game for high-spec PCs
numprocessors             auto    # Leverages multi-threading for work queues
throttle                  1       # Mandatory to keep games at correct physical speed
sleep                     1       # Yields CPU to keep cabinet OS from overheating
autoframeskip             0       # Disable; frameskipping causes input "choppiness"

# --- CORE VIDEO OPTIONS ---
# Best Practice: Never force global rotation.
video                     bgfx    # Modern standard for shaders and hardware scaling
numscreens                1       # Locked at launch; cannot hot-swap OSD windows
keepaspect                1       # Preserves original 4:3 or 3:4 hardware shape
unevenstretch             1       # Required for LCDs to fill screen without artifacts
artwork_crop              1       # Recommended for widescreen cabinet displays
waitvsync                 0       # Disabled globally to prevent stutter
syncrefresh               0       # Disabled globally to preserve game speed

# --- CORE SOUND OPTIONS ---
# Best Practice: PortAudio is the standard for low audio latency.
sound                     portaudio 
samplerate                48000   # Standard quality for modern sound hardware
audio_latency             1       # Smallest step for responsive performance

# --- CORE INPUT OPTIONS ---
# Best Practice: Ensure UI access is never trapped.
keyboardprovider          rawinput # Switch to win32 if using Remote Desktop
joystickprovider          winhybrid # Best compatibility for XInput and DInput
mouse                     1       # Captures mouse for trackballs/spinners
joystick                  1       # Enables physical cabinet sticks
uimodekey                 SCRLOCK # The "Panic Button" to toggle UI controls`}
                  </pre>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">Handling Vertical Games (vertical.ini)</h3>
                  <p className="text-slate-300 mb-4">
                    To ensure vertical games rotate automatically without breaking your global menu or horizontal titles, place these lines in a new file at 
                    <code className="bg-slate-800 px-2 py-1 rounded text-purple-400 ml-1">/ini/vertical.ini</code>:
                  </p>
                  <pre className="bg-slate-800 p-4 rounded text-sm text-purple-400 overflow-x-auto border border-cyan-500/20">
{`# Scoped Configuration: Applied only to vertical hardware.
ror                       1       # Rotate Right (use 'rol 1' for Left)
keepaspect                1       # Essential for vertical screen geometry`}
                  </pre>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">Low-Latency Performance Tweak (pacman.ini example)</h3>
                  <p className="text-slate-300 mb-4">
                    For high-performance PCs emulating demanding or competitive games, use a per-game INI to push the hardware:
                  </p>
                  <pre className="bg-slate-800 p-4 rounded text-sm text-purple-400 overflow-x-auto border border-cyan-500/20">
{`# Important: Requires high CPU clock speed (3GHz+).
frame_delay               8       # Polls inputs at the very last millisecond
waitvsync                 1       # Safe to enable here if refresh rates match`}
                  </pre>
                </div>
              </section>

              {/* Configuration Precedence Law */}
              <section id="configuration-law" className="scroll-mt-24">
                <h2 className="text-3xl font-bold text-purple-400 mb-4 flex items-center gap-3 mt-12">
                  <span className="text-cyan-400">IX.</span> The Configuration Precedence Law
                </h2>
                
                <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <p className="text-slate-300 leading-relaxed mb-4">
                    Understanding MAME's configuration hierarchy is critical for maintaining cabinet stability. Settings are loaded in a specific order, 
                    with more specific configurations overriding more general ones.
                  </p>
                  <p className="text-cyan-400 font-semibold">
                    Best Practice: Use the most specific file possible to avoid "breaking" the rest of your cabinet.
                  </p>
                </div>

                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-cyan-400 mb-4">Configuration Loading Order (Highest to Lowest Priority)</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-4 bg-slate-800/50 p-4 rounded border border-cyan-500/20">
                      <span className="text-2xl font-bold text-cyan-400">1</span>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-1">Command Line Arguments</h4>
                        <p className="text-slate-300 text-sm">
                          Highest priority. Settings passed directly when launching MAME (e.g., <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">mame pacman -ror</code>)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 bg-slate-800/50 p-4 rounded border border-purple-500/20">
                      <span className="text-2xl font-bold text-purple-400">2</span>
                      <div>
                        <h4 className="font-semibold text-cyan-400 mb-1">mame.ini (Global Configuration)</h4>
                        <p className="text-slate-300 text-sm">
                          Your cabinet-wide baseline. Should contain settings that apply to ALL games.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 bg-slate-800/50 p-4 rounded border border-cyan-500/20">
                      <span className="text-2xl font-bold text-cyan-400">3</span>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-1">Orientation INI (vertical.ini, horizontal.ini)</h4>
                        <p className="text-slate-300 text-sm">
                          Settings for games with specific screen orientations. Use <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">vertical.ini</code> for rotation settings.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 bg-slate-800/50 p-4 rounded border border-purple-500/20">
                      <span className="text-2xl font-bold text-purple-400">4</span>
                      <div>
                        <h4 className="font-semibold text-cyan-400 mb-1">Monitor Type INI (vector.ini, raster.ini)</h4>
                        <p className="text-slate-300 text-sm">
                          Settings for specific display technologies (vector monitors, raster CRTs, etc.)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 bg-slate-800/50 p-4 rounded border border-cyan-500/20">
                      <span className="text-2xl font-bold text-cyan-400">5</span>
                      <div>
                        <h4 className="font-semibold text-purple-400 mb-1">Driver Source INI (cps1.ini, neogeo.ini)</h4>
                        <p className="text-slate-300 text-sm">
                          Settings for games sharing the same hardware driver (e.g., all CPS1 games, all Neo Geo games)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 bg-slate-800/50 p-4 rounded border border-green-500/30">
                      <span className="text-2xl font-bold text-green-400">6</span>
                      <div>
                        <h4 className="font-semibold text-green-400 mb-1">[gamename].ini (Game-Specific)</h4>
                        <p className="text-slate-300 text-sm">
                          Lowest level, highest specificity. Settings for a single game (e.g., <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400">pacman.ini</code>, 
                          <code className="bg-slate-900 px-2 py-1 rounded text-cyan-400 ml-1">sf2.ini</code>). Use this for game-specific tweaks.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* If You Only Remember One Thing */}
                <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/40 rounded-lg p-6 my-6">
                  <p className="text-yellow-300 font-bold text-lg mb-2">💡 If You Only Remember One Thing:</p>
                  <p className="text-white text-lg font-semibold">
                    A broken game is acceptable, but a broken cabinet is not.
                  </p>
                  <p className="text-slate-300 mt-2">
                    Use the most specific configuration file possible (game-specific &gt; driver &gt; orientation &gt; global). 
                    This way, if something breaks, only that one game or category is affected—never your entire cabinet.
                  </p>
                </div>

                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-green-400 mb-4">✅ Best Practices</h3>
                  <ul className="space-y-3 text-slate-300">
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 font-bold">•</span>
                      <span><strong>Never modify mame.ini for game-specific issues</strong> - Use the appropriate level of the hierarchy instead</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 font-bold">•</span>
                      <span><strong>Use vertical.ini for rotation</strong> - Don't force rotation globally in mame.ini</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 font-bold">•</span>
                      <span><strong>Create per-game INIs for performance tweaks</strong> - Use frame_delay, waitvsync on a per-game basis</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-400 font-bold">•</span>
                      <span><strong>Test changes at the appropriate level</strong> - If a setting breaks something, you know exactly where to look</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Call to Action */}
              <section className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border border-purple-500/30 rounded-lg p-8 mt-12">
                <h2 className="text-2xl font-bold text-purple-400 mb-4">Ready to Build Your Dream Arcade Cabinet?</h2>
                <p className="text-slate-300 mb-6">
                  This guide represents years of professional experience, but reading is just the first step. If you want a cabinet built to these exact standards—with 
                  MAME pre-configured, hardware properly integrated, and every setting optimized for stability—we can build it for you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/configure">
                    <Button className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-semibold px-6 py-3">
                      Configure Your Cabinet
                    </Button>
                  </Link>
                  <Link href="/consultation">
                    <Button variant="outline" className="border-purple-500 text-purple-400 hover:bg-purple-500/10 px-6 py-3">
                      Request Consultation
                    </Button>
                  </Link>
                  <Link href="/arcade-assistant">
                    <Button variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 px-6 py-3">
                      Learn About Arcade Assistant
                    </Button>
                  </Link>
                </div>
              </section>

              {/* Cross-Guide Internal Links */}
              <section className="mt-12 mb-8">
                <h2 className="text-2xl font-bold text-cyan-400 mb-4">Explore More Emulator Guides</h2>
                <p className="text-slate-400 mb-4">MAME handles arcade hardware perfectly. For home console emulation on the same cabinet, check out these guides:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link href="/emulation-guides/retroarch" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🔁</span>
                    <div><p className="font-semibold text-white">RetroArch Guide</p><p className="text-slate-400 text-sm">Multi-system frontend, shaders, overlays</p></div>
                  </Link>
                  <Link href="/emulation-guides/duckstation" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🎮</span>
                    <div><p className="font-semibold text-white">DuckStation Guide</p><p className="text-slate-400 text-sm">PlayStation 1 emulation, light gun support</p></div>
                  </Link>
                  <Link href="/emulation-guides/flycast" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🌀</span>
                    <div><p className="font-semibold text-white">Flycast Guide</p><p className="text-slate-400 text-sm">Dreamcast, NAOMI, Atomiswave arcade boards</p></div>
                  </Link>
                  <Link href="/emulation-guides/dolphin" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🐬</span>
                    <div><p className="font-semibold text-white">Dolphin Guide</p><p className="text-slate-400 text-sm">GameCube & Wii, motion controls, Vulkan</p></div>
                  </Link>
                </div>
                <div className="mt-3 text-center">
                  <Link href="/emulation-guides" className="text-cyan-400 hover:text-cyan-300 text-sm underline">← Back to All Emulation Guides</Link>
                </div>
              </section>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
