import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Search, ChevronRight } from "lucide-react";

export default function PCSX2Guide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  const sections = [
    { id: "introduction", title: "Introduction to PCSX2" },
    { id: "how-it-works", title: "How PCSX2 Works: EE vs GS" },
    { id: "installation", title: "Installation & Portable Mode" },
    { id: "bios-setup", title: "BIOS Setup" },
    { id: "graphics-performance", title: "Graphics & Performance" },
    { id: "controller-configuration", title: "Controller Configuration" },
    { id: "game-configurations", title: "Game-Specific Configurations" },
    { id: "arcade-automation", title: "Arcade Automation & Kiosk Mode" },
    { id: "top-games", title: "Top PS2 Games for Arcade Cabinets" },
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
          mark.style.backgroundColor = "#3b82f6";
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
    document.title = "PCSX2 Arcade Cabinet Setup: The Definitive PS2 Emulator Guide | G&G Arcade";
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
            { "@type": "ListItem", position: 3, name: "PCSX2 Guide", item: "https://ggarcadeai.com/emulation-guides/pcsx2" },
          ],
        },
        {
          "@type": "TechArticle",
          headline: "PCSX2 Arcade Cabinet Setup: The Definitive PS2 Emulator Guide",
          description: "The most comprehensive PCSX2 setup guide for arcade cabinets. Covers portable mode, BIOS setup, EE/GS architecture, per-game settings, arcade automation, watchdog scripts, lightgun calibration, and the top 20 PS2 games for arcade use.",
          author: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
          publisher: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
          datePublished: "2025-01-01",
          dateModified: new Date().toISOString().split("T")[0],
          url: "https://ggarcadeai.com/emulation-guides/pcsx2",
          about: { "@type": "SoftwareApplication", name: "PCSX2", applicationCategory: "Emulator", operatingSystem: "Windows" },
          keywords: "PCSX2 setup, PS2 emulator arcade cabinet, PCSX2 best settings, PCSX2 portable mode, PCSX2 BIOS, PCSX2 per-game settings, PS2 emulator kiosk mode, PCSX2 LaunchBox, PCSX2 watchdog script",
        },
      ],
    });
    document.head.appendChild(script);
    return () => { if (script.parentNode) script.parentNode.removeChild(script); };
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <ReadingProgressBar />
      <Navigation />
      {/* Hero */}
      <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border-b border-blue-500/20 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center gap-3 text-blue-400 text-sm mb-4">
            <a href="/emulation-guides" className="hover:text-blue-300 transition-colors">Emulation Guides</a>
            <ChevronRight className="w-4 h-4" />
            <span>PCSX2</span>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-24 h-24 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center shrink-0 p-2">
              <img src="https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/pcsx2-logo-clean_4fc3741c.png" alt="PCSX2 Logo" className="w-full h-full object-contain" style={{filter: "drop-shadow(0 0 12px rgba(59, 130, 246, 0.7)) drop-shadow(0 4px 16px rgba(0, 0, 0, 0.8))"}} />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                PCSX2: The Definitive<br />
                <span className="text-blue-400">Arcade Cabinet Guide</span>
              </h1>
              <p className="text-slate-300 text-lg max-w-2xl">
                From first-time setup to bulletproof arcade automation. Covers portable mode, BIOS, EE/GS architecture, per-game overrides, watchdog scripts, lightgun calibration, and the top 20 PS2 games for cabinet use.
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                {["Qt Version (v1.7+)", "Windows 10/11", "Arcade-Ready", "LaunchBox Compatible"].map((tag) => (
                  <span key={tag} className="bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs px-3 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar TOC */}
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-24 space-y-4">
              <div className="bg-slate-900 border border-blue-500/20 rounded-xl p-5">
                <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wider mb-4">Search This Guide</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search PCSX2 topics..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                {searchQuery.length >= 2 && (
                  <p className="text-xs text-slate-400 mt-2">{matchCount} match{matchCount !== 1 ? "es" : ""} found</p>
                )}
              </div>
              <div className="bg-slate-900 border border-blue-500/20 rounded-xl p-5">
                <h3 className="text-blue-400 font-bold text-sm uppercase tracking-wider mb-4">Table of Contents</h3>
                <nav className="space-y-1">
                  {filteredSections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`block text-sm py-1.5 px-3 rounded-lg transition-all ${
                        activeSection === section.id
                          ? "bg-blue-500/20 text-blue-300 font-medium"
                          : "text-slate-400 hover:text-white hover:bg-slate-800"
                      }`}
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-5">
                <p className="text-blue-300 font-semibold text-sm mb-2">Want This Pre-Configured?</p>
                <p className="text-slate-400 text-xs mb-3">Every G&G Arcade cabinet ships with PCSX2 fully set up in portable mode with per-game profiles already applied.</p>
                <a href="/build-cabinet" className="block text-center bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold py-2 px-4 rounded-lg transition-colors">Build Your Cabinet</a>
              </div>
            </div>
          </aside>

          {/* Main Article */}
          <article className="flex-1 min-w-0">

            {/* Section 1: Introduction */}
            <section id="introduction" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Introduction to PCSX2</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                PCSX2 is the world's most mature and accurate PlayStation 2 emulator, capable of running the vast majority of the PS2's 4,000+ game library at full speed on modern hardware. Unlike many emulators that remain perpetually in beta, PCSX2 has been in active development since 2002 and is now considered feature-complete for the overwhelming majority of titles.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                This guide focuses exclusively on the <strong className="text-white">modern Qt version (v1.7 and newer)</strong>. If you see the term "Qt" and are unfamiliar with it, do not be concerned — it simply refers to the sleek, modern user interface that replaced the clunky, legacy menus of older PCSX2 versions. The Qt version is the only version worth using in 2025.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                For arcade cabinet builders, PCSX2 is particularly compelling because the PS2 library contains some of the greatest arcade-style games ever made: Tekken 5, Virtua Fighter 4, Time Crisis 2 and 3, Guitar Hero, Dance Dance Revolution Extreme, and dozens of fighting game collections that translate perfectly to a dedicated cabinet environment.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "PS2 Games Supported", value: "95%+" },
                  { label: "Active Development", value: "Since 2002" },
                  { label: "Current Version", value: "Qt 2.x" },
                  { label: "BIOS Required", value: "Yes" },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-slate-800/50 border border-blue-500/20 rounded-xl p-4 text-center">
                    <p className="text-2xl font-black text-blue-400 mb-1">{value}</p>
                    <p className="text-slate-400 text-xs">{label}</p>
                  </div>
                ))}
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Always use the <strong className="text-white">Qt version (v1.7+)</strong> of PCSX2. The legacy wxWidgets version is abandoned, poorly documented, and missing critical arcade-cabinet features like proper per-game settings and command-line batch mode.
                </p>
              </div>
            </section>

            {/* Section 2: How PCSX2 Works */}
            <section id="how-it-works" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">How PCSX2 Works: The Brain and the Eyes</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                To understand why certain settings cause crashes — and why others can be changed safely mid-game — you need to understand the two main chips that powered the PlayStation 2. This knowledge is the foundation of every advanced configuration decision in this guide.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                    <span className="text-2xl">🧠</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">The Emotion Engine (EE) — The Brain</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    The EE handles all game logic: physics calculations, AI behavior, internal clocks, and memory management. In PCSX2, the EE is emulated by your CPU. Settings that affect the EE include the BIOS, the rendering API (Vulkan vs OpenGL), and EE cycle rate hacks. <strong className="text-white">Changing EE-level settings while a game is running will crash the emulator.</strong> Think of it as performing brain surgery on a conscious patient — the system cannot handle the architectural shift mid-operation.
                  </p>
                </div>
                <div className="bg-slate-800/50 border border-blue-500/30 rounded-xl p-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center mb-4">
                    <span className="text-2xl">👁️</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">The Graphics Synthesizer (GS) — The Eyes</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    The GS takes instructions from the EE and renders the final image. In PCSX2, the GS is handled by your GPU. Settings that affect only the GS — such as post-processing shaders, de-interlacing filters, and screen scaling — <strong className="text-white">can be changed safely while a game is running</strong>. You can put new glasses on the Eyes without waking the Brain.
                  </p>
                </div>
              </div>
              <h3 className="text-xl font-bold text-sky-300 mb-3">The Live vs. Cold-Start Rule</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                This distinction creates a practical rule for arcade cabinet operators: if a game is misbehaving and you need to change a core setting (BIOS, renderer API, EE cycle rate), you <strong className="text-white">must fully close and restart PCSX2</strong> before the change takes effect. Attempting to hot-swap these settings will result in either an immediate crash or a silent freeze where the game appears to be running but is actually stuck.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-blue-500/20">
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Setting Type</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Chip Affected</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Safe to Change Mid-Game?</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Examples</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Renderer API", "EE (Brain)", "❌ No — restart required", "Vulkan, OpenGL, Direct3D 11"],
                      ["BIOS file", "EE (Brain)", "❌ No — restart required", "SCPH-70012.bin"],
                      ["EE Cycle Rate", "EE (Brain)", "❌ No — restart required", "Speed hacks, underclock"],
                      ["Post-Processing Shaders", "GS (Eyes)", "✅ Yes — safe mid-game", "FXAA, CRT filters"],
                      ["De-interlacing", "GS (Eyes)", "✅ Yes — safe mid-game", "Blend, Bob, Weave"],
                      ["Internal Resolution", "GS (Eyes)", "✅ Yes — safe mid-game", "1x, 2x, 4x, 8x native"],
                    ].map(([setting, chip, safe, examples]) => (
                      <tr key={setting} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                        <td className="p-3 text-white font-medium">{setting}</td>
                        <td className="p-3 text-slate-300">{chip}</td>
                        <td className="p-3">{safe}</td>
                        <td className="p-3 text-slate-400 text-xs">{examples}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  The EE is the Brain, the GS is the Eyes. You can change the Eyes mid-game safely. You cannot change the Brain mid-game without crashing. When in doubt, close the emulator completely before changing any setting that affects core emulation behavior.
                </p>
              </div>
            </section>

            {/* Section 3: Installation */}
            <section id="installation" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Installation & Portable Mode</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                The single most important decision you will make during PCSX2 setup is whether to run it in <strong className="text-white">Portable Mode</strong>. For arcade cabinets, portable mode is not optional — it is mandatory.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">The Golden Rule: Keep It Contained</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                By default, Windows scatters PCSX2's files across multiple locations: the emulator binary goes in Program Files, save files land in Documents, and settings hide in a hidden AppData folder. This is a nightmare for arcade cabinet maintenance — if you ever need to back up your setup, migrate to new hardware, or restore after a crash, you will be hunting files across the entire drive.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Portable Mode forces PCSX2 to keep <strong className="text-white">everything</strong> — your games, memory cards, settings, BIOS files, and per-game configs — locked inside its own root folder. The entire emulator becomes a single, self-contained directory you can copy, back up, or restore in seconds.
              </p>
              <div className="bg-slate-800 border border-blue-500/20 rounded-xl p-6 mb-6">
                <h4 className="text-white font-bold mb-3">How to Enable Portable Mode</h4>
                <ol className="space-y-3">
                  {[
                    { step: "1", text: "Download the latest PCSX2 Qt installer from pcsx2.net and install it to your preferred location (e.g., D:\\Emulators\\PCSX2)." },
                    { step: "2", text: "Open the PCSX2 root folder in Windows Explorer. Right-click inside the folder, select New > Text Document." },
                    { step: "3", text: "Name the file exactly portable.ini — including the .ini extension. If Windows hides extensions, enable 'Show file name extensions' in Folder Options first." },
                    { step: "4", text: "Launch PCSX2. It will detect the portable.ini file and automatically generate all subdirectories (bios/, memcards/, gamesettings/, etc.) inside the root folder." },
                  ].map(({ step, text }) => (
                    <li key={step} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-blue-400 font-bold shrink-0 mt-0.5">{step}</div>
                      <p className="text-slate-300">{text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-6">
                <p className="text-red-400 font-bold mb-1">⚠️ Critical Warning</p>
                <p className="text-slate-300 text-sm">
                  Never delete or rename the <code className="bg-slate-800 px-1 rounded text-blue-300">portable.ini</code> file once you have started using PCSX2. Doing so will instantly revert the emulator to default Windows paths, breaking your access to all your save files and BIOS configuration. Treat this file as sacred.
                </p>
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Create <code className="bg-slate-800 px-1 rounded text-blue-300">portable.ini</code> in the PCSX2 root folder <strong className="text-white">before your first launch</strong>. This one file is the difference between a cabinet that is easy to maintain and one that is a constant headache.
                </p>
              </div>

              {/* Video: PCSX2 Full Setup Guide 2025 by Keyvan */}
              <div className="my-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📺</span>
                  <h4 className="text-blue-300 font-bold text-lg">Video Walkthrough: PCSX2 Full Setup Guide [2025]</h4>
                </div>
                <p className="text-slate-400 text-sm mb-3">A complete visual walkthrough of downloading, installing, and configuring PCSX2 for the first time — including the portable.ini setup and first-launch wizard.</p>
                <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/YSx5GEob9U4"
                    title="PCSX2 (PS2 Emulator) Full Setup Guide [2025]"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 4: BIOS Setup */}
            <section id="bios-setup" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">BIOS Setup</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                Unlike PPSSPP (which requires no BIOS), PCSX2 <strong className="text-white">requires a PlayStation 2 BIOS file</strong> to function. The BIOS is the firmware that was embedded in every physical PS2 console, and PCSX2 needs it to properly initialize the hardware environment before loading games.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">What BIOS Files Are and Where They Go</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                PS2 BIOS files are typically named in the format <code className="bg-slate-800 px-1 rounded text-blue-300">SCPH-XXXXX.bin</code> where the number corresponds to the PS2 hardware revision. Common versions include SCPH-70012 (North America, slim model) and SCPH-90006 (later slim). In portable mode, place your BIOS file in the <code className="bg-slate-800 px-1 rounded text-blue-300">bios/</code> subfolder inside your PCSX2 root directory.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">Full Boot vs. Fast Boot</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                PCSX2 offers two boot modes, and understanding the difference is critical for avoiding one of the most common black screen issues:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
                  <h4 className="text-white font-semibold mb-2">Fast Boot</h4>
                  <p className="text-slate-300 text-sm">Skips the iconic PlayStation 2 startup animation and goes directly to the game. Saves a few seconds but skips hardware initialization that some games depend on. Games like Xenosaga Episode I and Jak 2 require the full boot sequence to correctly load their memory pointers.</p>
                  <p className="text-red-400 text-xs mt-2">⚠️ Can cause black screens on certain titles</p>
                </div>
                <div className="bg-slate-800/50 border border-blue-500/20 rounded-xl p-5">
                  <h4 className="text-white font-semibold mb-2">Full Boot (Recommended)</h4>
                  <p className="text-slate-300 text-sm">Runs the complete PS2 startup sequence before loading the game. Slightly slower but ensures maximum compatibility. For arcade cabinets, use the command-line argument <code className="bg-slate-900 px-1 rounded text-blue-300">-fullboot</code> to enforce this for every game launched from your frontend.</p>
                  <p className="text-green-400 text-xs mt-2">✅ Recommended for arcade cabinets</p>
                </div>
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  If a game shows a permanent black screen on launch, the first fix to try is switching from Fast Boot to Full Boot. Add <code className="bg-slate-800 px-1 rounded text-blue-300">-fullboot</code> to your LaunchBox command-line arguments for PCSX2 to enforce this globally.
                </p>
               </div>

              {/* Video: UrCasualGamer PS2 Emulator PCSX2 Setup Guide */}
              <div className="my-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📺</span>
                  <h4 className="text-blue-300 font-bold text-lg">Video: PS2 Emulator PCSX2 Setup Guide</h4>
                </div>
                <p className="text-slate-400 text-sm mb-3">A highly-viewed step-by-step BIOS setup walkthrough — covers locating your BIOS file, placing it in the correct folder, and verifying PCSX2 detects it correctly.</p>
                <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/q2MFLSIACVY"
                    title="PCSX2 PS2 Emulator Setup Guide 2026"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 5: Graphics & Performance */}
            <section id="graphics-performance" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Graphics & Performance Settings</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                PCSX2's graphics settings are more complex than most emulators because the PS2's GS chip had a highly unusual rendering pipeline that does not map cleanly to modern GPU architectures. Understanding the key settings will help you get the best possible image quality on your arcade monitor.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">Rendering Backend: Vulkan vs OpenGL vs Direct3D 11</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                The rendering backend is the most impactful single setting in PCSX2. The correct choice depends on your hardware and the specific game:
              </p>
              <div className="space-y-4 mb-6">
                {[
                  { name: "Vulkan (Recommended Default)", desc: "The best choice for most games on modern hardware. Offers the highest performance and the most accurate rendering. Use this as your global default on the G&G Beelink Mini PC.", color: "green" },
                  { name: "Direct3D 11", desc: "The best fallback when Vulkan causes visual glitches or black screens on specific games. Create a per-game override to switch individual titles to D3D11 without affecting your global Vulkan setting.", color: "blue" },
                  { name: "OpenGL", desc: "The legacy option. Slower than Vulkan but occasionally more accurate for specific edge-case games. Use only when both Vulkan and D3D11 fail.", color: "yellow" },
                  { name: "Software Rendering", desc: "Runs entirely on the CPU instead of the GPU. Extremely slow but perfectly accurate — useful for diagnosing whether a visual glitch is a GPU driver issue or an emulation accuracy issue.", color: "red" },
                ].map(({ name, desc, color }) => (
                  <div key={name} className={`bg-slate-800/50 border border-${color}-500/30 rounded-lg p-4`}>
                    <p className="text-white font-semibold mb-1">{name}</p>
                    <p className="text-slate-300 text-sm">{desc}</p>
                  </div>
                ))}
              </div>
              <h3 className="text-xl font-bold text-sky-300 mb-3">Internal Resolution</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                The PS2's native resolution is 480i (interlaced) or 480p (progressive), depending on the game. PCSX2 allows you to multiply this resolution using an internal upscaling factor. For a 1080p arcade monitor, <strong className="text-white">3x Native (1440x1080)</strong> is the sweet spot — it fills the screen cleanly without the minor pixel misalignment that occurs at 4x. On the G&G Beelink Mini PC, you can push to 4x or 6x without performance issues on most titles.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">De-interlacing</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Many PS2 games output in 480i (interlaced), which causes a characteristic "combing" effect on modern LCD displays. PCSX2's de-interlacing filter corrects this. The <strong className="text-white">Blend (Top Field First)</strong> setting works correctly for the majority of games. If you see ghosting or double-images, switch to <strong className="text-white">Weave</strong> or try disabling de-interlacing entirely for that specific game via a per-game override.
              </p>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Set your global renderer to <strong className="text-white">Vulkan</strong> and your internal resolution to <strong className="text-white">3x Native</strong>. These two settings alone will give you excellent results on 90% of the PS2 library. Use per-game overrides to handle the exceptions.
                </p>
               </div>

              {/* Video: Warped Polygon PCSX2 Complete Graphics Guide */}
              <div className="my-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📺</span>
                  <h4 className="text-blue-300 font-bold text-lg">Video: PCSX2 Complete Graphics Guide — Every Setting Explained</h4>
                </div>
                <p className="text-slate-400 text-sm mb-3">Warped Polygon's definitive PCSX2 graphics guide — side-by-side comparisons of every renderer, resolution, and shader setting. The visual companion to the EE/GS Brain-and-Eyes framework above.</p>
                <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/UGeLqcwAjws"
                    title="PCSX2 NEW Complete Graphics Guide | PlayStation 2 Emulator | Best Settings Tutorial"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 6: Controller Configuration */}
            <section id="controller-configuration" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Controller Configuration for Arcade Cabinets</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                The PS2 DualShock 2 controller has 16 buttons plus two analog sticks. Mapping this to an arcade cabinet's joystick and button layout requires deliberate configuration, and there is one critical bug that affects nearly every arcade cabinet setup that must be addressed first.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">Fixing the Double Input Bug</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you press Down on your joystick and the menu cursor skips two spaces instead of one, you are experiencing the <strong className="text-white">Double Input Bug</strong>. This is one of the most common and frustrating issues for arcade cabinet operators.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                The cause is that Windows is simultaneously reading your controller through two different input standards: <strong className="text-white">XInput</strong> (the modern Windows standard) and <strong className="text-white">DirectInput</strong> (the older legacy standard). PCSX2 receives the same button press twice — once from each input layer — resulting in double movement.
              </p>
              <div className="bg-slate-800 border border-blue-500/20 rounded-xl p-6 mb-6">
                <h4 className="text-white font-bold mb-3">The Fix: Enable SDL Raw Input</h4>
                <ol className="space-y-3">
                  {[
                    "Open PCSX2 and go to Settings > Controllers.",
                    "In the global controller settings panel, find the option labeled Enable SDL Raw Input and check the box.",
                    "This tells PCSX2 to completely bypass the Windows input stack and communicate directly with your controller hardware.",
                    "Restart PCSX2 and test — the double-input behavior should be completely eliminated.",
                  ].map((text, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-7 h-7 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-blue-400 font-bold text-sm shrink-0 mt-0.5">{i + 1}</div>
                      <p className="text-slate-300 text-sm">{text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <h3 className="text-xl font-bold text-sky-300 mb-3">Recommended Arcade Button Mapping</h3>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-blue-500/20">
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">PS2 Button</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Arcade Cabinet Position</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Cross (X)", "Button 1 (bottom-left)", "Primary action / confirm in menus"],
                      ["Circle (O)", "Button 2", "Secondary action / cancel in menus"],
                      ["Square", "Button 3", "Attack / special in most fighters"],
                      ["Triangle", "Button 4 (top-left)", "Strong attack / context action"],
                      ["L1", "Button 5", "Shoulder button — critical for Tekken 5"],
                      ["R1", "Button 6", "Shoulder button — critical for Tekken 5"],
                      ["L2", "Button 7", "Trigger — used in racing and lightgun games"],
                      ["R2", "Button 8", "Trigger — used in racing and lightgun games"],
                      ["Start", "Start Button", "Pause / menu navigation"],
                      ["Select", "Coin Button", "Map to coin insert for kiosk mode"],
                      ["D-Pad", "Joystick", "Map all 4 directions to joystick inputs"],
                    ].map(([btn, pos, note]) => (
                      <tr key={btn} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                        <td className="p-3 text-white font-medium">{btn}</td>
                        <td className="p-3 text-blue-300">{pos}</td>
                        <td className="p-3 text-slate-400 text-xs">{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Enable <strong className="text-white">SDL Raw Input</strong> in PCSX2's controller settings. This single checkbox eliminates the double-input bug and is the gold standard for arcade cabinet controller reliability. Without it, every menu navigation will be broken.
                </p>
              </div>
            </section>

            {/* Section 7: Per-Game Settings */}
            <section id="game-configurations" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Game-Specific Configurations</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                No two PS2 games were built the same way. A graphics setting that makes God of War look like a modern 4K masterpiece might completely break the rendering in Ratchet &amp; Clank. PCSX2's <strong className="text-white">Per-Game Settings</strong> system is the solution to this problem — and it is the most powerful tool in your configuration arsenal.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">How Per-Game Settings Work</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Instead of modifying the global <code className="bg-slate-800 px-1 rounded text-blue-300">PCSX2.ini</code> file (which affects every game), you can create a game-specific configuration file that overrides only the settings you specify. These files live in the <code className="bg-slate-800 px-1 rounded text-blue-300">gamesettings/</code> folder inside your PCSX2 root directory and are named using the game's unique serial ID — for example, <code className="bg-slate-800 px-1 rounded text-blue-300">SCUS-97481_2F123FD8.ini</code>.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                To create a per-game override in the Qt version: right-click any game in the PCSX2 game list, select <strong className="text-white">Properties</strong>, and navigate to the settings tabs. Any setting you change here is written only to that game's INI file, leaving the global configuration untouched.
              </p>
              <h3 className="text-xl font-bold text-sky-300 mb-3">Common Per-Game Override Scenarios</h3>
              <div className="space-y-4 mb-6">
                {[
                  { game: "God of War I & II", fix: "Set Blending Accuracy to High. The default Basic blending causes missing shadows and incorrect lighting in certain areas." },
                  { game: "Ratchet & Clank series", fix: "Switch renderer to OpenGL. Vulkan causes graphical corruption on certain particle effects in this series." },
                  { game: "Xenosaga Episode I", fix: "Enable Full Boot mode. Fast Boot causes a permanent black screen due to missing memory pointer initialization." },
                  { game: "Jak 2 / Jak 3", fix: "Enable Full Boot mode. Same memory pointer issue as Xenosaga — the game requires the full PS2 startup sequence." },
                  { game: "Guitar Hero series", fix: "Disable the de-interlacing filter. The rhythm sync depends on frame-perfect timing that de-interlacing can disrupt." },
                  { game: "Time Crisis 2 / 3", fix: "Requires Sinden Lightgun calibration injection before launch. See the Arcade Automation section for the full procedure." },
                ].map(({ game, fix }) => (
                  <div key={game} className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-4">
                    <p className="text-white font-semibold mb-1">{game}</p>
                    <p className="text-slate-300 text-sm">{fix}</p>
                  </div>
                ))}
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Never change your global PCSX2 settings to fix a single game. Always use per-game overrides. A setting that fixes one game will inevitably break another. The <code className="bg-slate-800 px-1 rounded text-blue-300">gamesettings/</code> folder is your safety net.
                </p>
               </div>

              {/* Video: Per-Game Settings and Memory Cards in PCSX2 */}
              <div className="my-8">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📺</span>
                  <h4 className="text-blue-300 font-bold text-lg">Video: Per-Game Settings &amp; Memory Cards in PCSX2</h4>
                </div>
                <p className="text-slate-400 text-sm mb-3">A focused walkthrough of PCSX2's per-game override system — how to create game-specific profiles, manage memory cards per title, and apply targeted fixes without touching your global settings.</p>
                <div className="relative w-full" style={{paddingBottom: '56.25%'}}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full rounded-lg"
                    src="https://www.youtube.com/embed/ACsAF6zFJUQ"
                    title="Playstation 2 Per Game Settings and Memory Cards (PCSX2)"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>
            {/* Section 8: Arcade Automation */}
            <section id="arcade-automation" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Arcade Automation & Kiosk Mode</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                When you move from a desktop PC to an automated arcade cabinet, you lose your keyboard and mouse. This changes everything. If PCSX2 spawns an error window, a confirmation dialog, or loses focus for any reason, the user is trapped with no way to recover. This section covers the engineering required to make PCSX2 bulletproof in a kiosk environment.
              </p>

              <h3 className="text-xl font-bold text-sky-300 mb-3">The Safe Exit Protocol</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                In a cabinet, players press a button combination (typically Select + Start) to exit a game. If this is not configured correctly, it will break the machine in one of two ways:
              </p>
              <div className="space-y-4 mb-6">
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
                  <h4 className="text-red-400 font-bold mb-2">Threat 1: The Soft-Lock</h4>
                  <p className="text-slate-300 text-sm">If you simply close the game window, PCSX2 minimizes to its desktop GUI game list. Without a mouse, the user is trapped in the emulator with no way to return to the frontend. The cabinet appears broken.</p>
                </div>
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5">
                  <h4 className="text-red-400 font-bold mb-2">Threat 2: The Hidden Confirmation Dialog</h4>
                  <p className="text-slate-300 text-sm">If PCSX2's "Confirm Shutdown" setting is enabled, pressing exit spawns a hidden "Are you sure?" dialog behind the screen. The game appears frozen, the controller stops working, and the user cannot proceed. The cabinet appears completely broken.</p>
                </div>
              </div>
              <div className="bg-slate-800 border border-blue-500/20 rounded-xl p-6 mb-6">
                <h4 className="text-white font-bold mb-3">The Engineering Fix: Batch Mode + Disable Confirm Shutdown</h4>
                <ol className="space-y-3">
                  {[
                    { title: "Disable Confirm Shutdown", desc: "In PCSX2 Settings > Interface, find the 'Confirm Shutdown' toggle and turn it OFF. This prevents the hidden dialog from appearing." },
                    { title: "Enforce Batch Mode", desc: "Launch PCSX2 from LaunchBox with the -batch command-line argument. This tells PCSX2: when the game closes, terminate the entire process immediately and return control to the frontend. Without this, PCSX2 returns to its game list GUI instead of exiting." },
                    { title: "Full Launch Command", desc: "Your LaunchBox command should look like: pcsx2-qt.exe -batch -fullboot \"[game_path]\"" },
                  ].map(({ title, desc }, i) => (
                    <li key={i} className="flex gap-4">
                      <div className="w-7 h-7 rounded-full bg-blue-500/20 border border-blue-400 flex items-center justify-center text-blue-400 font-bold text-sm shrink-0 mt-0.5">{i + 1}</div>
                      <div>
                        <p className="text-white font-semibold text-sm mb-0.5">{title}</p>
                        <p className="text-slate-300 text-sm">{desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <h3 className="text-xl font-bold text-sky-300 mb-3">Watchdog Scripts: Defeating the Mouse Trap</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Sometimes PCSX2 encounters a broken file or a missing BIOS and attempts to warn you by spawning an error window. In an arcade cabinet, this pop-up steals the operating system's focus. The game may still be visible on screen, but the controller stops responding because Windows thinks the user should be clicking on the invisible error box. This creates what is known as a <strong className="text-white">Zombie Process</strong> — the emulator is technically running but completely unresponsive to controller input.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                Professional arcade cabinet setups use a <strong className="text-white">Watchdog Script</strong> to handle this scenario. Written in AutoHotkey or Python, a watchdog script continuously monitors the Windows Foreground Window Handle. If it detects that PCSX2 has lost focus to an unexpected window, it takes one of two actions:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-800/50 border border-blue-500/20 rounded-xl p-5">
                  <h4 className="text-blue-300 font-semibold mb-2">Option A: Force Focus Recovery</h4>
                  <p className="text-slate-300 text-sm">The script programmatically forces the PCSX2 window back to the foreground, restoring controller input. Best for non-critical pop-ups that can be dismissed.</p>
                </div>
                <div className="bg-slate-800/50 border border-blue-500/20 rounded-xl p-5">
                  <h4 className="text-blue-300 font-semibold mb-2">Option B: Hard Kill and Return</h4>
                  <p className="text-slate-300 text-sm">The script sends a hard kill command (<code className="bg-slate-900 px-1 rounded text-blue-300">taskkill /im pcsx2-qt.exe /f</code>) to immediately terminate PCSX2 and return the user to the safe frontend menu. Best for unrecoverable error states.</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-sky-300 mb-3">Steam Input Hijacking</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                If you launch PCSX2 through Steam (or if Steam is running in the background), Steam's built-in "Steam Input" layer may hijack your controller, masking it as a generic desktop mouse or keyboard for non-Steam games. This causes analog sticks to stop working or buttons to produce keyboard presses instead of controller inputs.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                The fix is to either disable Steam Input for the PCSX2 shortcut in Steam's controller settings, or force the input profile to a standard "Gamepad" layout before launching. For arcade cabinets, the cleanest solution is to launch PCSX2 directly from LaunchBox without routing through Steam at all.
              </p>

              <h3 className="text-xl font-bold text-sky-300 mb-3">Sinden Lightgun Calibration Injection</h3>
              <p className="text-slate-300 leading-relaxed mb-4">
                Lightgun games like Time Crisis 2 and 3 require absolute precision. Sinden Lightguns (the recommended lightgun for modern LCD arcade cabinets) require specific screen coordinate offsets to function correctly on modern displays.
              </p>
              <p className="text-slate-300 leading-relaxed mb-4">
                The threat: if a user tries to play a lightgun game on a new monitor or after a resolution change, the physical aim will be completely desynchronized from the in-game crosshair. The calibration data is stored in a file called <code className="bg-slate-800 px-1 rounded text-blue-300">nuvee_ps2_usb_guncon_profiles.ini</code>. A proper arcade launch script must calculate the cabinet's current screen resolution (Width, Height, Horizontal Aim, Vertical Aim) and inject those exact coordinates into this INI file <strong className="text-white">before the emulator launches</strong>. This ensures perfect, mathematically calibrated aiming from the first frame.
              </p>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Always launch PCSX2 with <code className="bg-slate-800 px-1 rounded text-blue-300">-batch</code> and disable "Confirm Shutdown" in the settings. These two changes together prevent every soft-lock and hidden dialog scenario that can trap users in a kiosk environment.
                </p>
              </div>
            </section>

            {/* Section 9: Top Games */}
            <section id="top-games" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Top PS2 Games for Arcade Cabinets</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                The PS2 library is enormous, but not every game translates well to an arcade cabinet environment. The following titles are selected for their arcade-style gameplay, excellent PCSX2 compatibility, and strong performance on the G&G Beelink Mini PC hardware.
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-blue-500/20">
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Game Title</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Genre</th>
                      <th className="text-left p-3 text-blue-300 border border-blue-500/30">Per-Game Override Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Tekken 5", "Fighting", "Runs flawlessly at 3x native. No overrides needed. The definitive PS2 fighting game for cabinets."],
                      ["Tekken Tag Tournament", "Fighting", "Excellent performance. Native 60FPS. No overrides needed."],
                      ["Virtua Fighter 4 Evolution", "Fighting", "Perfect PCSX2 compatibility. Set internal resolution to 4x for stunning visuals."],
                      ["Street Fighter Anniversary Collection", "Fighting", "Set Texture Filtering to Nearest Neighbor to preserve sharp 2D pixel sprites."],
                      ["Capcom vs. SNK 2", "Fighting", "Excellent 2D fighter. Use Nearest Neighbor texture filtering for crisp sprites."],
                      ["Time Crisis 2", "Lightgun", "Requires Sinden calibration injection before launch. See Arcade Automation section."],
                      ["Time Crisis 3", "Lightgun", "Requires Sinden calibration injection. Two-gun co-op support available."],
                      ["Guitar Hero II", "Rhythm", "Disable de-interlacing filter. Rhythm sync depends on frame-perfect timing."],
                      ["Dance Dance Revolution Extreme", "Rhythm", "Excellent performance. Disable de-interlacing for timing accuracy."],
                      ["God of War", "Action", "Set Blending Accuracy to High in per-game settings for correct shadow rendering."],
                      ["God of War II", "Action", "Same as GoW I — High blending accuracy required. Stunning at 4x resolution."],
                      ["Shadow of the Colossus", "Action", "Runs well at 3x native. Occasional slowdowns in open areas are expected."],
                      ["Gran Turismo 4", "Racing", "Set Software Rendering for the menu screens if they show corruption, then switch back to Vulkan in-race."],
                      ["Burnout 3: Takedown", "Racing", "Flawless performance. One of the best arcade racing experiences on PS2."],
                      ["OutRun 2006: Coast 2 Coast", "Racing", "Perfect PCSX2 compatibility. Enable Anisotropic Filtering 16x for sharp road textures."],
                      ["Mortal Kombat: Shaolin Monks", "Beat-em-up", "Excellent co-op beat-em-up. No overrides needed."],
                      ["Champions: Return to Arms", "Beat-em-up", "Strong co-op dungeon crawler. Runs well at 3x native."],
                      ["Twisted Metal: Black", "Vehicle Combat", "Excellent performance. One of the most unique arcade cabinet experiences available."],
                      ["Ico", "Puzzle/Adventure", "Flawless compatibility. Visually stunning at 4x resolution."],
                      ["Katamari Damacy", "Puzzle", "Perfect compatibility. Unique and crowd-pleasing for public cabinet environments."],
                    ].map(([game, genre, notes]) => (
                      <tr key={game} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                        <td className="p-3 text-white font-medium">{game}</td>
                        <td className="p-3 text-blue-300">{genre}</td>
                        <td className="p-3 text-slate-400 text-xs">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  Tekken 5 is the single best PS2 game for an arcade cabinet. It runs flawlessly in PCSX2 at full speed with no overrides, supports up to 2 players, and is immediately intuitive for anyone who has ever played an arcade fighting game. Start here.
                </p>
              </div>
            </section>

            {/* Section 10: Troubleshooting */}
            <section id="troubleshooting" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Troubleshooting</h2>
              <div className="space-y-6">
                {[
                  {
                    problem: "Permanent Black Screen on Launch",
                    cause: "Fast Boot is skipping the hardware initialization sequence that the game requires.",
                    fix: "Switch to Full Boot mode. Add -fullboot to your command-line arguments in LaunchBox. If the black screen persists, check that your BIOS file is correctly placed in the bios/ folder.",
                  },
                  {
                    problem: "Menu Cursor Skips Two Spaces (Double Input)",
                    cause: "Windows is reading the controller through both XInput and DirectInput simultaneously.",
                    fix: "Enable SDL Raw Input in Settings > Controllers. This bypasses the Windows input stack entirely and eliminates the double-input bug.",
                  },
                  {
                    problem: "Missing Textures or Visual Corruption",
                    cause: "The global rendering backend (Vulkan) is incompatible with this specific game's rendering calls.",
                    fix: "Create a per-game override and switch the renderer to Direct3D 11 for this game only. Do not change the global setting.",
                  },
                  {
                    problem: "Game Crashes When Changing Settings",
                    cause: "You are attempting to change an EE-level (Brain) setting while the game is running.",
                    fix: "Close PCSX2 completely, change the setting, then relaunch. EE-level settings cannot be hot-swapped mid-game.",
                  },
                  {
                    problem: "Cabinet Soft-Locked After Exiting Game",
                    cause: "PCSX2 returned to its game list GUI instead of terminating, and there is no mouse to navigate.",
                    fix: "Add -batch to your PCSX2 launch arguments in LaunchBox. This forces PCSX2 to terminate completely when the game closes.",
                  },
                  {
                    problem: "Controller Stops Working (Zombie Process)",
                    cause: "An error dialog or pop-up has stolen Windows focus from the PCSX2 game window.",
                    fix: "Implement a Watchdog Script (AutoHotkey or Python) that monitors the foreground window and kills PCSX2 if it loses focus unexpectedly. See the Arcade Automation section.",
                  },
                  {
                    problem: "Audio Desync / Crackling",
                    cause: "The audio buffer is too small for the system's latency, or the game is running slightly below 60FPS.",
                    fix: "In Settings > Audio, increase the buffer size from the default. A value of 100-150ms eliminates crackling without noticeable delay. Also ensure no background processes are competing for CPU time.",
                  },
                  {
                    problem: "Lightgun Aim Is Offset",
                    cause: "The Sinden calibration data in nuvee_ps2_usb_guncon_profiles.ini does not match the current screen resolution.",
                    fix: "Re-run the calibration injection script before launching the game. The script must calculate and write the correct Width, Height, Horizontal Aim, and Vertical Aim values for the current display configuration.",
                  },
                ].map(({ problem, cause, fix }) => (
                  <div key={problem} className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
                    <h3 className="text-white font-bold mb-2">{problem}</h3>
                    <p className="text-slate-400 text-sm mb-2"><span className="text-yellow-400 font-semibold">Cause:</span> {cause}</p>
                    <p className="text-slate-300 text-sm"><span className="text-green-400 font-semibold">Fix:</span> {fix}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 11: Legal */}
            <section id="legal-compliance" className="mb-16 scroll-mt-24">
              <h2 className="text-3xl font-bold text-blue-400 mb-6">Legal & Compliance</h2>
              <p className="text-slate-300 leading-relaxed mb-4">
                PCSX2 itself is 100% legal open-source software. The legal questions in PS2 emulation center on two things: the BIOS and the game files.
              </p>
              <div className="space-y-4 mb-6">
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">The BIOS</h3>
                  <p className="text-slate-300 text-sm">The PS2 BIOS is Sony's copyrighted firmware. The only legal way to obtain it is to dump it from a PlayStation 2 console that you personally own. PCSX2's documentation includes instructions for dumping your own BIOS. This guide does not link to BIOS files.</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">Game Files (ISO / CHD)</h3>
                  <p className="text-slate-300 text-sm">PS2 games are distributed as ISO disc images or CHD (Compressed Hunks of Data) files. The only legal way to obtain these is to rip them from PS2 discs that you personally own using a DVD drive and ripping software. This guide does not link to ROM or ISO sites.</p>
                </div>
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-5">
                  <h3 className="text-white font-semibold mb-2">CHD Format (Recommended)</h3>
                  <p className="text-slate-300 text-sm">PCSX2's Qt version natively supports CHD format, which compresses PS2 ISOs by 30-50% without any quality loss. For a cabinet with a 4TB drive, storing your library in CHD format significantly reduces storage requirements. Convert ISOs to CHD using the chdman utility included with MAME.</p>
                </div>
              </div>
              <div className="bg-blue-500/10 border-l-4 border-blue-400 rounded-r-lg p-5 my-6">
                <p className="text-blue-300 font-bold mb-1">💡 If You Only Remember One Thing</p>
                <p className="text-slate-300">
                  PCSX2 is legal. The BIOS and game files are only legal if you dump them from hardware you own. This guide does not link to BIOS files or ROM sites, and neither should any legitimate emulation resource.
                </p>
              </div>
            </section>

            {/* CTA Section */}
            <section id="ready-to-skip" className="mb-8 scroll-mt-24">
              <div className="bg-gradient-to-br from-blue-900/40 to-slate-900 border border-blue-500/30 rounded-2xl p-8 text-center">
                <h2 className="text-3xl font-bold text-white mb-4">Ready to Skip the Setup?</h2>
                <p className="text-slate-300 mb-6 max-w-xl mx-auto">
                  Every G&G Arcade cabinet ships with PCSX2 fully configured in portable mode, per-game profiles pre-applied, SDL Raw Input enabled, and LaunchBox integration complete. You get the gaming experience, not the configuration headache.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/build-cabinet" className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-8 rounded-xl transition-colors">Build Your Cabinet</a>
                  <a href="/emulation-guides" className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-8 rounded-xl transition-colors">Back to All Guides</a>
                </div>
              </div>
            </section>

          </article>
        </div>
      </div>
    </div>
  );
}
