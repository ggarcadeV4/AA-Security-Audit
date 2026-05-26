import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, ChevronRight, Home, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// SEO meta tags managed via document.title and meta elements

export default function RetroArchGuide() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  // Set document title, favicon, and breadcrumb schema for SEO
  useEffect(() => {
    document.title = "RetroArch Arcade Cabinet Setup Guide 2026 | G&G Arcade";
    
    // Set custom favicon
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement || document.createElement('link');
    link.type = 'image/x-icon';
    link.rel = 'icon';
    link.href = '/retroarch-favicon.ico';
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
          "name": "RetroArch Guide",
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
      "headline": "RetroArch Arcade Cabinet Setup Guide 2026",
      "description": "Comprehensive guide to setting up RetroArch emulator for arcade cabinets with controller mapping, core configuration, and troubleshooting.",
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
      "datePublished": "2026-01-15",
      "dateModified": "2026-01-31",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": window.location.href
      },
      "image": `${window.location.origin}/retroarch-logo.png`,
      "articleSection": "Emulation Guides",
      "keywords": "RetroArch, arcade cabinet, emulator setup, controller mapping, arcade controls, retro gaming"
    });
    document.getElementsByTagName('head')[0].appendChild(articleScript);
  }, []);

  // Table of contents structure
  const sections = [
    { id: "intro", title: "Introduction" },
    { id: "controller-setup", title: "Controller Setup & Arcade Mapping" },
    { id: "core-selection", title: "Core Selection & Performance" },
    { id: "video-config", title: "Video & Visual Fidelity" },
    { id: "precedence-onion", title: "The Precedence Onion: Override Hierarchy" },
    { id: "controller-masterclass", title: "Controller Masterclass: 8BitDo & Pacto Tech" },
    { id: "performance-tuning", title: "Performance Tuning & Input Lag" },
    { id: "kiosk-mode", title: "Kiosk Mode for Arcade Cabinets" },
    { id: "perfect-setup", title: "The Perfect Cabinet Setup Checklist" },
    { id: "cabinet-killer-traps", title: "Common Cabinet Killer Traps" },
    { id: "troubleshooting", title: "Troubleshooting & Backups" },
  ];

  // Filter sections based on search
  const filteredSections = sections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Scroll spy effect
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
    const contentArea = document.querySelector('article');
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
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-purple-900/20 to-slate-950 border-b border-purple-500/20">
        <div className="container mx-auto px-4 py-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-purple-400 transition-colors flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/emulation-guides" className="hover:text-purple-400 transition-colors">Emulation Guides</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-purple-400">RetroArch</span>
          </div>

          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-4">
              <img 
                src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/MLdJwpUPfeMuXHZW.png" 
                alt="RetroArch Logo" 
                className="w-16 h-16 md:w-20 md:h-20 object-contain"
              />
              <h1 className="text-4xl md:text-5xl font-bold text-white">
                The Complete RetroArch Guide for Arcade Cabinets
              </h1>
            </div>
            <p className="text-xl text-slate-300 mb-6">
              Professional arcade cabinet builder's comprehensive guide to RetroArch configuration, 
              optimization, and troubleshooting. Master controller setup, core selection, performance 
              tuning, and kiosk mode lockdown.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                Controller Setup
              </span>
              <span className="px-3 py-1 bg-cyan-500/20 text-cyan-300 rounded-full text-sm">
                Performance Optimization
              </span>
              <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">
                Kiosk Mode
              </span>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">
                Troubleshooting
              </span>
            </div>
            {/* Quick Facts Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
              {[
                { label: "Platform", value: "Multi-System" },
                { label: "Version", value: "RetroArch 1.19+" },
                { label: "BIOS Required", value: "Per-Core" },
                { label: "Input", value: "DirectInput / XInput" },
                { label: "Frontend", value: "LaunchBox / BigBox" },
                { label: "OS", value: "Windows" },
                { label: "ROM Format", value: "Core-Dependent" },
                { label: "Kiosk Mode", value: "Built-In" },
              ].map((f) => (
                <div key={f.label} className="bg-white/5 border border-purple-900/20 rounded-lg p-3">
                  <div className="text-xs text-slate-500 mb-1">{f.label}</div>
                  <div className="text-sm font-semibold text-purple-300">{f.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Table of Contents */}
          <aside className="lg:w-80 shrink-0">
            <div className="lg:sticky lg:top-24 space-y-4">
              {/* Search Box */}
              <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input
                    type="text"
                    placeholder="Search topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-slate-800/50 border-slate-700 text-white"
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

              {/* Table of Contents */}
              <nav className="bg-slate-900/50 border border-slate-800 rounded-lg p-4">
                <h2 className="text-sm font-semibold text-slate-400 uppercase mb-3">
                  Table of Contents
                </h2>
                <ul className="space-y-2">
                  {filteredSections.map((section) => (
                    <li key={section.id}>
                      <button
                        onClick={() => scrollToSection(section.id)}
                        className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                          activeSection === section.id
                            ? "bg-purple-500/20 text-purple-300"
                            : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
                        }`}
                      >
                        {section.title}
                      </button>
                    </li>
                  ))}
                </ul>

                {searchTerm && filteredSections.length === 0 && (
                  <p className="text-sm text-slate-400 mt-4">No matching sections found.</p>
                )}
              </nav>

              {/* CTA Box */}
              <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-white mb-2">
                  Need a Pre-Configured Cabinet?
                </h3>
                <p className="text-sm text-slate-300 mb-4">
                  Skip the setup headaches. We build custom arcade cabinets with RetroArch 
                  professionally configured and optimized.
                </p>
                <Link href="/consultation">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    Request Quote
                  </Button>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article className="flex-1 max-w-4xl">
            <div className="prose prose-invert prose-purple max-w-none">
              
              {/* Introduction */}
              <section id="intro" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-4">Introduction</h2>
                <p className="text-slate-300 text-lg leading-relaxed">
                  This guide is designed to help you navigate the complexities of RetroArch with clarity 
                  and precision. Whether you are building a custom arcade cabinet or just trying to get your 
                  favorite classics running on your PC, this knowledge dump addresses the most common hurdles 
                  in plain English.
                </p>
                <p className="text-slate-300 leading-relaxed">
                  RetroArch is the most powerful multi-system emulator available, but its flexibility comes 
                  with complexity. This guide draws from years of professional arcade cabinet building experience 
                  to give you the exact configurations, settings, and strategies that work in real-world deployments.
                </p>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6 my-6">
                  <p className="text-cyan-300 font-semibold mb-2">💡 Pro Tip from G&G Arcade</p>
                  <p className="text-slate-300 text-sm">
                    This isn't generic tutorial content—every recommendation in this guide comes from actual 
                    custom arcade cabinet builds we've delivered to customers. These are battle-tested configurations 
                    that eliminate the most common pitfalls.
                  </p>
                </div>
              </section>

              {/* Controller Setup & Arcade Mapping */}
              <section id="controller-setup" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3 flex-wrap">
                  🎮 Controller Setup & Arcade Mapping
                  <span className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-500/40 text-blue-300 text-sm font-semibold px-3 py-1 rounded-full">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Watch Tutorial
                  </span>
                </h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      How do I map an arcade joystick to a D-pad in RetroArch?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      RetroArch uses a virtual interface called the <strong>RetroPad</strong>. To map your joystick:
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-slate-300 ml-4">
                      <li>Navigate to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; Input &gt; RetroPad Binds &gt; Port 1 Controls</code></li>
                      <li>Find <strong>Analog to Digital Type</strong> and set it to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Left Analog</code> (or vice versa, depending on how your encoder reports your stick)</li>
                    </ol>
                    <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 my-4">
                      <p className="text-purple-300 font-semibold mb-2">⚡ Pro Tip:</p>
                      <p className="text-slate-300 text-sm">
                        If your arcade stick is only recognized as an analog stick but the game requires D-pad input, 
                        this toggle "tricks" the core into seeing your stick as the correct device.
                      </p>
                    </div>

                    {/* Video: Arcade Joystick Mapping */}
                    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden my-4">
                      <div className="px-5 py-3 border-b border-gray-800">
                        <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Mapping Arcade Joysticks in RetroArch</h3>
                      </div>
                      <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Step-by-step demonstration of mapping arcade joysticks and buttons in RetroArch.</p>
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

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      Why are my arcade buttons not working in RetroArch?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      This is usually a <strong>Precedence conflict</strong>. Manual bindings always override automatic profiles.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Check the Driver:</strong> Go to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; Drivers &gt; Controller</code> and 
                        ensure you are using the correct one (e.g., <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">xinput</code> for most modern encoders 
                        or <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">udev</code> on Linux)
                      </li>
                      <li>
                        <strong>Reset Bindings:</strong> If you've been "fiddling" with settings, go to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Port 1 Controls &gt; Reset to Default Controls</code>. 
                        This clears manual "junk" and lets the Auto-Config profile take over.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      How do I disable RetroArch hotkeys on an arcade cabinet?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Accidental exits are common in the heat of an arcade session.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>The Safety Valve:</strong> Navigate to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; Input &gt; Hotkeys</code> and 
                        set a <strong>Hotkey Enable</strong> button (e.g., a dedicated "Service" or "Shift" button)
                      </li>
                      <li>
                        <strong>The Result:</strong> RetroArch will ignore all other hotkeys unless that specific "Enable" button is held down simultaneously
                      </li>
                    </ul>
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 my-4">
                      <p className="text-red-300 font-semibold mb-2">⚠️ Cabinet Warning:</p>
                      <p className="text-slate-300 text-sm">
                        Without this safety valve, guests will accidentally quit games mid-session by hitting button combinations. 
                        This is the #1 complaint we hear from DIY builders who skip this step.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Core Selection & Performance */}
              <section id="core-selection" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">🏛️ Core Selection & Performance</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      FBNeo vs. MAME: Which is better for my cabinet?
                    </h3>
                    <div className="grid md:grid-cols-2 gap-4 my-4">
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <h4 className="text-green-300 font-semibold mb-2">Final Burn Neo (FBNeo)</h4>
                        <p className="text-slate-300 text-sm">
                          Highly recommended for <strong>efficiency</strong> and its excellent support for 16-bit hardware 
                          and fighting games. It is generally easier to set up and performs well even on lower-end hardware 
                          like a Raspberry Pi.
                        </p>
                      </div>
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                        <h4 className="text-blue-300 font-semibold mb-2">MAME (current)</h4>
                        <p className="text-slate-300 text-sm">
                          The gold standard for <strong>exhaustive accuracy</strong> and niche systems, but it is much more 
                          demanding on your CPU. It also requires your "ROM Set" version to exactly match the core version 
                          to prevent games from failing to load.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      How do I reduce input lag in a RetroArch arcade setup?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      RetroArch offers two powerful "time-traveling" features to eliminate lag:
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Run-Ahead:</strong> Calculates frames in the background to "jump over" the lag built into 
                        original console logic
                      </li>
                      <li>
                        <strong>Preemptive Frames:</strong> A newer, more efficient version of Run-Ahead that only recalculates 
                        when it detects an input change
                      </li>
                    </ul>
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 my-4">
                      <p className="text-red-300 font-semibold mb-2">⚠️ Cabinet Warning:</p>
                      <p className="text-slate-300 text-sm">
                        These are CPU-heavy. Only enable them via <strong>Core Overrides</strong> for 8-bit and 16-bit systems. 
                        Do not use them for 3D systems like PS2 or Saturn, as it may cause stuttering.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Video & Visual Fidelity */}
              <section id="video-config" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">📺 Video & Visual Fidelity</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      How do I add CRT shaders to my arcade cabinet?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Shaders replicate the look of vintage monitors (scanlines, phosphor glow) using your GPU.
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Driver Check:</strong> Most modern shaders require the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Vulkan</code> or 
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">D3D11/12</code> video driver
                      </li>
                      <li>
                        <strong>Load Preset:</strong> While in-game, open the <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Quick Menu &gt; Shaders &gt; Load Preset</code>
                      </li>
                      <li>
                        <strong>Tier Selection:</strong>
                        <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                          <li><strong>Tier 1 (Low Power):</strong> Use <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">CRT-Pi</code> or <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">ZFast-CRT</code></li>
                          <li><strong>Tier 2 (High Power):</strong> Use <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">CRT-Royale</code> or <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Mega Bezel</code> for the most authentic look</li>
                        </ul>
                      </li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      How do I set a perfect 4:3 aspect ratio?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Classic games look "stretched" on modern 16:9 widescreen arcade monitors.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        Go to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; Video &gt; Scaling &gt; Aspect Ratio</code> and 
                        select <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">4:3</code>
                      </li>
                      <li>
                        <strong>Integer Scaling:</strong> To avoid "shimmering" or uneven pixels, turn on <strong>Integer Scaling</strong>. 
                        This scales the image by a whole number, ensuring every pixel is perfectly crisp, even if it results in some black borders.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* The Precedence Onion */}
              <section id="precedence-onion" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3 flex-wrap">
                  🏗️ The "Precedence Onion": Why Your Settings Don't Stick
                  <span className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-500/40 text-blue-300 text-sm font-semibold px-3 py-1 rounded-full">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Watch Tutorial
                  </span>
                </h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Most RetroArch frustrations stem from the <strong>Hierarchy of Overrides</strong>. Think of RetroArch 
                  settings as layers of an onion:
                </p>
                <div className="space-y-4 my-6">
                  <div className="bg-slate-800/50 border-l-4 border-purple-500 p-4">
                    <h4 className="text-purple-300 font-semibold mb-2">1. Global Configuration (retroarch.cfg)</h4>
                    <p className="text-slate-300 text-sm">
                      The outermost layer. Changes made here apply to everything—but only if no other layers exist.
                    </p>
                  </div>
                  <div className="bg-slate-800/50 border-l-4 border-cyan-500 p-4">
                    <h4 className="text-cyan-300 font-semibold mb-2">2. Core Overrides</h4>
                    <p className="text-slate-300 text-sm">
                      Applied when a specific system (e.g., SNES) is loaded. These overwrite Global settings for that console only.
                    </p>
                  </div>
                  <div className="bg-slate-800/50 border-l-4 border-pink-500 p-4">
                    <h4 className="text-pink-300 font-semibold mb-2">3. Content Directory Overrides</h4>
                    <p className="text-slate-300 text-sm">
                      Applied to specific folders. Essential for cores like Genesis Plus GX that handle multiple systems 
                      (Master System vs. Genesis).
                    </p>
                  </div>
                  <div className="bg-slate-800/50 border-l-4 border-green-500 p-4">
                    <h4 className="text-green-300 font-semibold mb-2">4. Game Overrides</h4>
                    <p className="text-slate-300 text-sm">
                      The innermost layer. These are title-specific and have the <strong>final authority</strong>.
                    </p>
                  </div>
                </div>
                
                {/* Visual Hierarchy Diagram */}
                <div className="bg-slate-900/50 border border-purple-500/20 rounded-lg p-6 my-6">
                  <h4 className="text-purple-300 font-semibold mb-4 text-center">Configuration Hierarchy (Innermost = Highest Priority)</h4>
                  <div className="flex items-center justify-center gap-3 text-sm">
                    <div className="flex flex-col items-center">
                      <div className="bg-purple-500/20 border border-purple-500/40 rounded px-4 py-2 text-purple-300 font-mono">
                        Global
                      </div>
                      <div className="text-slate-500 mt-1">Lowest</div>
                    </div>
                    <span className="text-slate-400 text-2xl">→</span>
                    <div className="flex flex-col items-center">
                      <div className="bg-cyan-500/20 border border-cyan-500/40 rounded px-4 py-2 text-cyan-300 font-mono">
                        Core
                      </div>
                    </div>
                    <span className="text-slate-400 text-2xl">→</span>
                    <div className="flex flex-col items-center">
                      <div className="bg-pink-500/20 border border-pink-500/40 rounded px-4 py-2 text-pink-300 font-mono">
                        Directory
                      </div>
                    </div>
                    <span className="text-slate-400 text-2xl">→</span>
                    <div className="flex flex-col items-center">
                      <div className="bg-green-500/20 border border-green-500/40 rounded px-4 py-2 text-green-300 font-mono">
                        Game
                      </div>
                      <div className="text-slate-400 mt-1">Highest</div>
                    </div>
                  </div>
                </div>

                {/* If You Only Remember One Thing */}
                <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/40 rounded-lg p-6 my-6">
                  <p className="text-yellow-300 font-bold text-lg mb-2">💡 If You Only Remember One Thing:</p>
                  <p className="text-white text-lg font-semibold">
                    RetroArch settings don't fail—they're overridden.
                  </p>
                  <p className="text-slate-300 mt-2">
                    When a setting "doesn't stick," it's because a more specific layer (Core, Directory, or Game override) 
                    is taking precedence. Always check from the innermost layer outward.
                  </p>
                </div>

                {/* Video Tutorials: Config & Overrides */}
                <div className="space-y-4 my-6">
                  <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-800">
                      <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Understanding RetroArch Configs &amp; Overrides</h3>
                    </div>
                    <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Visual walkthrough of the hierarchy: Global → Core → Directory → Game.</p>
                    <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/FFd_L_apJ1I"
                        title="Understanding RetroArch Configs & Overrides"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>

                  <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                    <div className="px-5 py-3 border-b border-gray-800">
                      <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: RetroArch Configuration Files &amp; Overrides Tutorial</h3>
                    </div>
                    <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Comprehensive breakdown of config files and the override system.</p>
                    <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        className="absolute inset-0 w-full h-full"
                        src="https://www.youtube.com/embed/sZaE4yZe6AA"
                        title="RetroArch Configuration Files & Overrides Tutorial"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6 my-6">
                  <p className="text-yellow-300 font-semibold mb-2">🔑 The Golden Rule:</p>
                  <p className="text-slate-300">
                    Never save global configuration while a game is running. RetroArch will often "lock" the current session 
                    to an override, preventing your global changes from saving.
                  </p>
                </div>
              </section>

              {/* Controller Masterclass */}
              <section id="controller-masterclass" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">🎮 Controller Masterclass: 8BitDo & Pacto Tech</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">8BitDo Controllers</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      8BitDo is a favorite for retro enthusiasts, but their multi-mode connectivity can confuse RetroArch.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>D-Input vs. X-Input:</strong> For the most stable experience on Windows, use <strong>X-Input mode</strong>. 
                        If RetroArch fails to recognize your model uniquely, switch to D-Input (Start+B) to force a unique Product ID 
                        for custom mapping.
                      </li>
                      <li>
                        <strong>Manual Mapping:</strong> If your buttons are swapped, navigate to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; Input &gt; RetroPad Binds &gt; Port 1 Controls</code>. 
                        Select <strong>Set All Controls</strong> and follow the prompts. Crucially, select <strong>Save Controller Profile</strong> afterward 
                        to make it permanent.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">Pacto Tech Arcade Boards</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      The Pacto Tech 4000H and other Pacto boards are designed specifically for the complexities of 4-player arcade cabinets.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Deterministic Order:</strong> Unlike generic encoders that "shuffle" player numbers on reboot, Pacto boards 
                        emulate 4 Xbox Controllers in a fixed hardware order.
                      </li>
                      <li>
                        <strong>Zero Mapping Required:</strong> Because they report as standard Xbox controllers, RetroArch's Autoconfig system 
                        recognizes them immediately. You won't have to fight the "Who is Player 1?" battle every time you turn on your machine.
                      </li>
                    </ul>
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 my-4">
                      <p className="text-green-300 font-semibold mb-2">✅ G&G Arcade Recommendation:</p>
                      <p className="text-slate-300 text-sm">
                        We exclusively use Pacto Tech boards in our professional builds because they eliminate the #1 support issue 
                        we used to face: "My Player 2 is now Player 4 after I rebooted!"
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Performance Tuning */}
              <section id="performance-tuning" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">⚡ Performance Tuning & Input Lag</h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  In 2026, "Stability as a Feature" is the priority.
                </p>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">Eliminating Lag</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      <strong>Preemptive Frames:</strong> This is the modern standard for 8-bit and 16-bit systems. It is more efficient 
                      than the older "Run-Ahead" because it only reruns game logic when your input actually changes.
                    </p>
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 my-4">
                      <p className="text-red-300 font-semibold mb-2">⚠️ Hardware Warning:</p>
                      <p className="text-slate-300 text-sm">
                        Do not enable these for 3D systems like PS2 (LRPS2) or Saturn. The CPU tax will cause massive audio crackling and stuttering.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">The "Black Screen" Checklist</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      If your game has sound but no image, check these three things:
                    </p>
                    <ol className="list-decimal list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Video Driver:</strong> Many modern cores require <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Vulkan</code> or 
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">D3D12</code>. If you are on D3D11, the screen may stay black.
                      </li>
                      <li>
                        <strong>BIOS Files:</strong> PlayStation 1 and Sega CD require firmware. Ensure files like <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">scph5501.bin</code> are 
                        in your <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">system/</code> directory.
                      </li>
                      <li>
                        <strong>Compression Trap:</strong> Never zip PS2 (LRPS2) or GameCube games. Use <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">.chd</code> format 
                        for compression; it allows the core to stream data without a "barbaric" decompression phase that mimics a system hang.
                      </li>
                    </ol>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">Quick Reference Table</h3>
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse bg-slate-800/30 rounded-lg overflow-hidden">
                        <thead>
                          <tr className="bg-slate-800">
                            <th className="text-left p-3 text-purple-300 font-semibold">Feature</th>
                            <th className="text-left p-3 text-purple-300 font-semibold">Best Practice / Tool</th>
                            <th className="text-left p-3 text-purple-300 font-semibold">Why It Matters</th>
                          </tr>
                        </thead>
                        <tbody className="text-slate-300 text-sm">
                          <tr className="border-t border-slate-700">
                            <td className="p-3">Input Mapping</td>
                            <td className="p-3">Remap Files (.rmp)</td>
                            <td className="p-3">Changes buttons without breaking your Menu controls</td>
                          </tr>
                          <tr className="border-t border-slate-700">
                            <td className="p-3">4-Player Cabinets</td>
                            <td className="p-3">Pacto Tech Boards</td>
                            <td className="p-3">Keeps Player 1-4 order fixed every single time</td>
                          </tr>
                          <tr className="border-t border-slate-700">
                            <td className="p-3">Visual Fidelity</td>
                            <td className="p-3">Vulkan + Slang Shaders</td>
                            <td className="p-3">Modern standard for CRT simulation (e.g., CRT-Royale)</td>
                          </tr>
                          <tr className="border-t border-slate-700">
                            <td className="p-3">Disc Compression</td>
                            <td className="p-3">.CHD Format</td>
                            <td className="p-3">Saves space without causing massive load times</td>
                          </tr>
                          <tr className="border-t border-slate-700">
                            <td className="p-3">Missing BIOS</td>
                            <td className="p-3">System Directory</td>
                            <td className="p-3">Games won't boot without these "soul" files</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </section>

              {/* Kiosk Mode */}
              <section id="kiosk-mode" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3 flex-wrap">
                  🏛️ Kiosk Mode for Arcade Cabinets
                  <span className="inline-flex items-center gap-1.5 bg-blue-500/20 border border-blue-500/40 text-blue-300 text-sm font-semibold px-3 py-1 rounded-full">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Watch Tutorial
                  </span>
                </h2>
                <p className="text-slate-300 leading-relaxed mb-4">
                  Locking down an arcade cabinet is essential for public setups or a streamlined "family-room" machine. 
                  Kiosk Mode in RetroArch is a specialized interface state designed to prevent users from accidentally 
                  altering your meticulously tuned configurations.
                </p>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">What is Kiosk Mode?</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      In RetroArch, Kiosk Mode (often managed through "Menu Item Visibility" settings) hides the technical 
                      backend of the software. Instead of seeing a wall of options like "Drivers," "Video Scaling," or "Core Downloader," 
                      the user only sees their game playlists.
                    </p>
                    <h4 className="text-lg font-semibold text-white mb-2">Why is it Important?</h4>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Prevents "Accidental Sabotage":</strong> It stops a guest or child from accidentally changing a video driver 
                        or unbinding your controller, which could "soft-lock" the entire system
                      </li>
                      <li>
                        <strong>Determinism:</strong> It ensures that every time someone steps up to your cabinet, the experience is exactly 
                        the same as the last time
                      </li>
                      <li>
                        <strong>Professional Feel:</strong> By removing the "PC app" look, it makes your homemade cabinet feel like a legitimate, 
                        commercial arcade machine
                      </li>
                    </ul>
                  </div>

                  {/* If You Only Remember One Thing */}
                  <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-2 border-yellow-500/40 rounded-lg p-6 my-6">
                    <p className="text-yellow-300 font-bold text-lg mb-2">💡 If You Only Remember One Thing:</p>
                    <p className="text-white text-lg font-semibold">
                      Kiosk Mode prevents accidental sabotage, not malicious tampering.
                    </p>
                    <p className="text-slate-300 mt-2">
                      It's a UX layer that hides settings from casual users. Anyone with keyboard access can still exit to desktop. 
                      Use it for family rooms and public setups where you want a "console-like" experience.
                    </p>
                  </div>

                  {/* Video Tutorials: Kiosk Mode */}
                  <div className="space-y-4 my-6">
                    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                      <div className="px-5 py-3 border-b border-gray-800">
                        <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: How to Enable Kiosk Mode in RetroArch</h3>
                      </div>
                      <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Step-by-step guide to setting up Kiosk Mode for arcade cabinets.</p>
                      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                        <iframe
                          className="absolute inset-0 w-full h-full"
                          src="https://www.youtube.com/embed/sIz1f_GjMUM"
                          title="How to Enable Kiosk Mode (Retroarch)"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>

                    <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                      <div className="px-5 py-3 border-b border-gray-800">
                        <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: RetroArch Enable and Disable Kiosk Mode</h3>
                      </div>
                      <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Shows both menu method and retroarch.cfg file editing approaches.</p>
                      <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                        <iframe
                          className="absolute inset-0 w-full h-full"
                          src="https://www.youtube.com/embed/S9V_rNAiUoI"
                          title="Retroarch: Enable and Disable Kiosk Mode"
                          frameBorder="0"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">Pros and Cons: Should You Use It?</h3>
                    <div className="grid md:grid-cols-2 gap-4 my-4">
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <h4 className="text-green-300 font-semibold mb-3">✅ The Pros</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          <li>• <strong>Operational Safety:</strong> Your retroarch.cfg remains pristine and "Read-Only" in spirit</li>
                          <li>• <strong>Simplified Navigation:</strong> Users don't get lost in nested menus; they just pick a game and play</li>
                          <li>• <strong>"Shift" Button Protection:</strong> When combined with a Hotkey Enable button, it makes it nearly impossible to accidentally exit a game</li>
                        </ul>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-red-300 font-semibold mb-3">❌ The Cons</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          <li>• <strong>Zero In-Game Tweakability:</strong> If a specific game is too loud or needs a different shader, you can't fix it without exiting Kiosk Mode</li>
                          <li>• <strong>Maintenance Overhead:</strong> Every time you add a new game, you must manually disable Kiosk Mode to scan it into a playlist and then re-enable it</li>
                          <li>• <strong>The Password Trap:</strong> If you set a password to exit Kiosk Mode and forget it, you may have to manually edit the text in your configuration files on a computer to get back in</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">Common Traps to Avoid</h3>
                    <div className="space-y-4">
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-red-300 font-semibold mb-2">🕳️ The "Lost Menu" Trap</h4>
                        <p className="text-slate-300 text-sm">
                          People often hide the "Settings" menu but forget to bind a Menu Toggle button combo first. If you do this, 
                          you literally cannot get back to the settings to undo your changes.
                        </p>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-red-300 font-semibold mb-2">🕳️ Saving Global Overrides</h4>
                        <p className="text-slate-300 text-sm">
                          If you make a screen-rotation change for a vertical game like Pac-Man and save it globally while in Kiosk Mode, 
                          every other game in your library will now be sideways.
                        </p>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-red-300 font-semibold mb-2">🕳️ The "Save on Exit" Nightmare</h4>
                        <p className="text-slate-300 text-sm">
                          If Save Configuration on Exit is enabled, any accidental button change you make while playing will be written 
                          to your main file permanently. Keep this OFF.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">The Do's and Don'ts of Cabinet Lockdown</h3>
                    <div className="grid md:grid-cols-2 gap-4 my-4">
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <h4 className="text-green-300 font-semibold mb-3">✅ Do:</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          <li>• Use Core/Game Overrides First: Before locking the door, ensure every game has its own "Override" for its specific needs (shaders, controls, scaling)</li>
                          <li>• Set a Hotkey Enable Button: Use a dedicated button (like "Select") that must be held to trigger exits or menu toggles</li>
                          <li>• Backup Your retroarch.cfg: Before enabling any "Kiosk" settings, make a copy of your main config file so you can restore it if you get locked out</li>
                        </ul>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-red-300 font-semibold mb-3">❌ Don't:</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          <li>• Don't hide "Close Content": Always give the user a way to return to the game list, otherwise they will just pull the power plug, which can corrupt your SD card or Hard Drive</li>
                          <li>• Don't enable Kiosk Mode on a "Nightly" build: These versions are for testing; if a bug occurs, you need the full menus available to troubleshoot it</li>
                          <li>• Don't use passwords unless necessary: Only use a password in a truly public space (like a bar or lobby). For home use, just hiding the menu items is enough</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Perfect Cabinet Setup Checklist */}
              <section id="perfect-setup" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">🛠️ The Perfect Cabinet Setup Checklist</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  This checklist is the definitive blueprint for turning a standard RetroArch installation into a professional-grade 
                  arcade machine. Following these steps ensures your cabinet remains stable, deterministic, and "guest-proof" by the 
                  time you reach the 2026 horizon.
                </p>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">1. The "Engine Room" (Global Configuration)</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Before doing anything else, set your global baseline. This should be done with no game loaded to ensure changes 
                      are written to the main retroarch.cfg.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Video Driver:</strong> Set to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">vulkan</code> or 
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">d3d12</code> to support modern Slang shaders
                      </li>
                      <li>
                        <strong>Menu Driver:</strong> Select <strong>Ozone</strong> (modern Switch-style) or <strong>XMB</strong> (classic PS3-style) 
                        for easy navigation
                      </li>
                      <li>
                        <strong>Safety Check:</strong> Disable <strong>Save Configuration on Exit</strong> immediately to prevent accidental runtime 
                        changes from becoming permanent
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">2. The "Handshake" (Controller Initialization)</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Arcade cabinets often struggle with "Who is Player 1?" after a reboot.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>For Pacto Tech Boards:</strong> These boards emulate four standard Xbox controllers in a fixed hardware order. 
                        RetroArch's Autoconfig will recognize them as standard devices, meaning you should avoid manual binding in the Global 
                        menu to prevent shuffles.
                      </li>
                      <li>
                        <strong>For 8BitDo Pro 2:</strong> Ensure your controllers are in <strong>X-Input mode</strong> for maximum compatibility on Windows.
                      </li>
                      <li>
                        <strong>The "Service" Button:</strong> Navigate to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; Input &gt; Hotkeys</code> and 
                        set <strong>Hotkey Enable</strong> to your cabinet's "Select" or "Service" button. No hotkey (like Quitting) will work unless 
                        this is held down.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">3. The "Authority" (Layering Overrides)</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Never settle for one look for every system. Use the Override Hierarchy to customize each console.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Core Overrides:</strong> Set a high-end shader like <strong>CRT-Royale</strong> for SNES, but use a lightweight 
                        one like <strong>CRT-Pi</strong> for more demanding cores
                      </li>
                      <li>
                        <strong>Content Directory Overrides:</strong> If you use one core (like Genesis Plus GX) for both Genesis and Game Gear, 
                        use directory overrides to apply different screen borders (bezels) for each system
                      </li>
                      <li>
                        <strong>Remap Files (.rmp):</strong> If you need to swap the "A" and "B" buttons for a specific arcade fighter, save it 
                        as a Game Remap, not a config change
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">4. The "Lockdown" (Kiosk Mode Execution)</h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Now that the machine is perfect, hide the technical "clutter" to prevent guests from sabotaging your work.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Hide Technical Tabs:</strong> Go to <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Settings &gt; User Interface &gt; Menu Item Visibility</code>
                      </li>
                      <li>
                        <strong>Items to HIDE:</strong> Main Menu &gt; Online Updater, Main Menu &gt; Core Downloader, Settings &gt; Drivers, and Settings &gt; Video
                      </li>
                      <li>
                        <strong>The Escape Hatch:</strong> If you hide the Settings menu, ensure your Menu Toggle combo (e.g., Hold Start for 2 seconds) 
                        is working perfectly first, or you'll be locked out of your own machine!
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">Pros & Cons of the Kiosk Strategy</h3>
                    <div className="grid md:grid-cols-2 gap-4 my-4">
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                        <h4 className="text-green-300 font-semibold mb-3">PROS</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          <li>• <strong>Pristine Files:</strong> Your retroarch.cfg stays clean and "Read-Only" in practice</li>
                          <li>• <strong>Kid/Guest Proof:</strong> Prevents accidental video driver changes that could cause a "Black Screen"</li>
                          <li>• <strong>Deterministic:</strong> Every session starts exactly how you intended, every single time</li>
                        </ul>
                      </div>
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <h4 className="text-red-300 font-semibold mb-3">CONS</h4>
                        <ul className="space-y-2 text-slate-300 text-sm">
                          <li>• <strong>No Quick Fixes:</strong> You cannot adjust a shader or volume setting in-game without unlocking the menu first</li>
                          <li>• <strong>Maintenance Heavy:</strong> Adding a single new game requires you to disable Kiosk Mode to scan the directory</li>
                          <li>• <strong>The Password Risk:</strong> Setting an exit password can lead to a "Soft-Lock" if forgotten</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Cabinet Killer Traps */}
              <section id="cabinet-killer-traps" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">🚫 Common "Cabinet Killer" Traps to Avoid</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  These are the mistakes that cause 90% of support calls. Avoid them and your cabinet will run flawlessly for years.
                </p>
                
                <div className="space-y-4">
                  <div className="bg-red-500/10 border-l-4 border-red-500 p-6">
                    <h3 className="text-red-300 font-semibold text-lg mb-2">
                      ⚠️ Saving Global Overrides While In-Game
                    </h3>
                    <p className="text-slate-300">
                      Making a change for one game and hitting "Save Current Configuration" while content is running is the #1 way 
                      users "mess up" their setup. Always exit to the main menu before saving global changes.
                    </p>
                  </div>

                  <div className="bg-red-500/10 border-l-4 border-red-500 p-6">
                    <h3 className="text-red-300 font-semibold text-lg mb-2">
                      ⚠️ The ZIP Trap
                    </h3>
                    <p className="text-slate-300">
                      Never use .zip for high-end systems like PS2 (LRPS2). It forces a "barbaric" decompression that looks like a system hang. 
                      Use <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">.CHD</code> for compression that supports instant streaming.
                    </p>
                  </div>

                  <div className="bg-red-500/10 border-l-4 border-red-500 p-6">
                    <h3 className="text-red-300 font-semibold text-lg mb-2">
                      ⚠️ Intel IGP Contention
                    </h3>
                    <p className="text-slate-300">
                      If your cabinet uses Intel Integrated Graphics, DO NOT combine 4x Supersampling (SSAA) with Subframe Shaders. 
                      It will deadlock the GPU pipeline and cause crashes.
                    </p>
                  </div>
                </div>
              </section>

              {/* Troubleshooting & Backups */}
              <section id="troubleshooting" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-white mb-6">🛠️ Troubleshooting & Backups</h2>
                
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      RetroArch shows a "Black Screen" on startup—how do I fix it?
                    </h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-300 ml-4">
                      <li>
                        <strong>Video Driver Conflict:</strong> This often happens on Windows if you're using D3D11. Try switching to 
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">Vulkan</code> or <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">D3D12</code> in 
                        your retroarch.cfg or via the menu
                      </li>
                      <li>
                        <strong>Missing BIOS:</strong> Disc-based systems (PS1, Sega CD) will not boot without original firmware files in your 
                        <code className="bg-slate-800 px-2 py-1 rounded text-cyan-300">system/</code> directory. Check your logs for 
                        <code className="bg-slate-800 px-2 py-1 rounded text-red-300">[ERROR] [Content] Failed to load</code>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold text-purple-300 mb-3">
                      How do I backup my configuration for a move or restore?
                    </h3>
                    <p className="text-slate-300 leading-relaxed mb-4">
                      Don't just copy the .exe. You need these specific folders to preserve your "hard-earned" settings:
                    </p>
                    <div className="bg-slate-800/50 rounded-lg p-6 space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-purple-300 font-bold">1</span>
                        </div>
                        <div>
                          <code className="text-cyan-300">retroarch.cfg</code>
                          <p className="text-slate-400 text-sm mt-1">Your global settings</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-purple-300 font-bold">2</span>
                        </div>
                        <div>
                          <code className="text-cyan-300">config/</code>
                          <p className="text-slate-400 text-sm mt-1">Contains all your Core and Game Overrides</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-purple-300 font-bold">3</span>
                        </div>
                        <div>
                          <code className="text-cyan-300">remaps/</code>
                          <p className="text-slate-400 text-sm mt-1">Your custom controller button layouts</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-purple-300 font-bold">4</span>
                        </div>
                        <div>
                          <code className="text-cyan-300">system/</code>
                          <p className="text-slate-400 text-sm mt-1">Your BIOS files</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                          <span className="text-purple-300 font-bold">5</span>
                        </div>
                        <div>
                          <code className="text-cyan-300">saves/</code> and <code className="text-cyan-300">states/</code>
                          <p className="text-slate-400 text-sm mt-1">Your in-game progress</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Final CTA */}
              <section className="mt-16 bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/30 rounded-xl p-8">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Skip the Setup Headaches?</h2>
                <p className="text-slate-300 text-lg mb-6">
                  Building and configuring a RetroArch arcade cabinet takes dozens of hours of trial and error. At G&G Arcade, 
                  we deliver professionally built custom cabinets with RetroArch pre-configured, optimized, and locked down using 
                  all the strategies in this guide.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link href="/consultation">
                    <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
                      Request a Custom Quote
                    </Button>
                  </Link>
                  <Link href="/build-cabinet">
                    <Button size="lg" variant="outline" className="border-purple-500 text-purple-300 hover:bg-purple-500/10">
                      Explore Our Builds
                    </Button>
                  </Link>
                  <Link href="/arcade-assistant">
                    <Button size="lg" variant="outline" className="border-cyan-500 text-cyan-300 hover:bg-cyan-500/10">
                      Learn About Arcade Assistant
                    </Button>
                  </Link>
                </div>
              </section>

              {/* Cross-Guide Internal Links */}
              <section className="mt-12 mb-8">
                <h2 className="text-2xl font-bold text-cyan-400 mb-4">Explore More Emulator Guides</h2>
                <p className="text-slate-400 mb-4">RetroArch pairs perfectly with standalone emulators for systems that need deeper configuration. Continue your setup with these guides:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Link href="/emulation-guides/mame" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🕹️</span>
                    <div><p className="font-semibold text-white">MAME Guide</p><p className="text-slate-400 text-sm">Arcade ROMs, CHD files, controller mapping</p></div>
                  </Link>
                  <Link href="/emulation-guides/duckstation" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🎮</span>
                    <div><p className="font-semibold text-white">DuckStation Guide</p><p className="text-slate-400 text-sm">PlayStation 1 emulation, BIOS, light gun</p></div>
                  </Link>
                  <Link href="/emulation-guides/dolphin" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🐬</span>
                    <div><p className="font-semibold text-white">Dolphin Guide</p><p className="text-slate-400 text-sm">GameCube & Wii, motion controls, Vulkan</p></div>
                  </Link>
                  <Link href="/emulation-guides/flycast" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🌀</span>
                    <div><p className="font-semibold text-white">Flycast Guide</p><p className="text-slate-400 text-sm">Dreamcast, NAOMI, Atomiswave arcade boards</p></div>
                  </Link>
                </div>
                <div className="mt-3 text-center">
                  <Link href="/emulation-guides" className="text-cyan-400 hover:text-cyan-300 text-sm underline">← Back to All Emulation Guides</Link>
                </div>
              </section>

              {/* Back to Top */}
              <div className="mt-12 text-center">
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 rotate-90" />
                  Back to Top
                </button>
              </div>

            </div>
          </article>
        </div>
      </div>
    </div>
    </>
  );
}
