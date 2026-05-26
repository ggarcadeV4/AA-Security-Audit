import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const MODEL2_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Untitled(20)_0add9c7a.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "core-setup", label: "Step 1: Core Setup" },
  { id: "arcade-config", label: "Step 2: Arcade Configuration" },
  { id: "advanced-tuning", label: "Step 3: Advanced Tuning" },
  { id: "top-titles", label: "Top Model 2 Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "more-guides", label: "More Emulator Guides" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Sega Model 2 Emulator (M2EMU)",
      "applicationCategory": "Game",
      "operatingSystem": "Windows",
      "description": "The definitive emulator for Sega Model 2 arcade hardware, enabling play of Daytona USA, Virtua Fighter 2, Sega Rally Championship, and more on modern PCs.",
      "url": "https://segaretro.org/Model_2_Emulator",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
    },
    {
      "@type": "HowTo",
      "name": "How to Set Up the Sega Model 2 Emulator (M2EMU) for Arcade Cabinets",
      "description": "Complete step-by-step guide to installing, configuring, and optimizing M2EMU for arcade cabinet use.",
      "step": [
        { "@type": "HowToStep", "name": "Download M2EMU v1.1a", "text": "Obtain the latest stable build of the Sega Model 2 Emulator from a trusted emulation source." },
        { "@type": "HowToStep", "name": "Place ROMs in the roms/ folder", "text": "Add MAME-compatible .zip ROM files to the roms/ directory in the emulator folder." },
        { "@type": "HowToStep", "name": "Configure Emulator.ini", "text": "Set AutoFull=1, FullWidth, FullHeight, and other settings in Emulator.ini for your cabinet." },
        { "@type": "HowToStep", "name": "Map arcade controls", "text": "Use the Game > Configure Controls menu to assign joystick axes and buttons." },
        { "@type": "HowToStep", "name": "Integrate with LaunchBox", "text": "Add M2EMU as an emulator in LaunchBox and configure ROM paths for seamless cabinet launching." }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What version of the Sega Model 2 Emulator should I use?",
          "acceptedAnswer": { "@type": "Answer", "text": "Use M2EMU v1.1a by Nebula — the standard and most stable release. It is highly optimized for Model 2 hardware and remains the recommended version for arcade cabinet builds." }
        },
        {
          "@type": "Question",
          "name": "Does M2EMU require a BIOS file?",
          "acceptedAnswer": { "@type": "Answer", "text": "No. Unlike many emulators, M2EMU does not require separate BIOS files. The necessary system components are integrated directly into the emulator executable, simplifying setup considerably." }
        },
        {
          "@type": "Question",
          "name": "How do I enable fullscreen in M2EMU?",
          "acceptedAnswer": { "@type": "Answer", "text": "Set AutoFull=1 in your Emulator.ini file. Also define FullWidth and FullHeight to match your monitor's native resolution for the best result." }
        },
        {
          "@type": "Question",
          "name": "Does M2EMU support force feedback steering wheels?",
          "acceptedAnswer": { "@type": "Answer", "text": "Yes. Set EnableFFB=1 and UseRawInput=1 in Emulator.ini. Also set XInput=0 to prevent conflicts with older DirectInput-based wheels. Logitech G29/G920 wheels work well." }
        }
      ]
    }
  ]
};

export default function Model2Guide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const articleRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    article.querySelectorAll("mark.search-highlight").forEach((el) => {
      const parent = el.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(el.textContent || ""), el);
        parent.normalize();
      }
    });
    if (searchQuery.trim().length < 2) { setMatchCount(0); return; }
    const query = searchQuery.trim();
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    let count = 0;
    const walkAndHighlight = (node: Node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const text = node.textContent || "";
        if (regex.test(text)) {
          regex.lastIndex = 0;
          const frag = document.createDocumentFragment();
          let lastIndex = 0;
          let match;
          while ((match = regex.exec(text)) !== null) {
            frag.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
            const mark = document.createElement("mark");
            mark.className = "search-highlight";
            mark.style.backgroundColor = "#3b82f6";
            mark.style.color = "#fff";
            mark.style.borderRadius = "2px";
            mark.style.padding = "0 2px";
            mark.textContent = match[0];
            frag.appendChild(mark);
            lastIndex = match.index + match[0].length;
            count++;
          }
          frag.appendChild(document.createTextNode(text.slice(lastIndex)));
          node.parentNode?.replaceChild(frag, node);
        }
        regex.lastIndex = 0;
      } else if (node.nodeType === Node.ELEMENT_NODE && !["SCRIPT", "STYLE", "MARK"].includes((node as Element).tagName)) {
        Array.from(node.childNodes).forEach(walkAndHighlight);
      }
    };
    walkAndHighlight(article);
    setMatchCount(count);
  }, [searchQuery]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); }); },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    tocSections.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }); };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="bg-gradient-to-b from-blue-950/60 via-gray-900 to-gray-950 border-b border-blue-900/30">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link href="/emulation-guides" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm mb-8 transition-colors">
            ← Back to All Emulator Guides
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 bg-gray-900/60 rounded-2xl p-6 border border-blue-900/40 flex items-center justify-center" style={{ minWidth: 200 }}>
              <img src={MODEL2_LOGO} alt="Sega Model 2 Emulator Logo" className="object-contain" style={{ maxHeight: 100, maxWidth: 220 }} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="px-3 py-1 bg-blue-900/40 text-blue-400 text-xs font-semibold rounded-full border border-blue-700/40 uppercase tracking-wider">Sega Model 2</span>
                <span className="px-3 py-1 bg-yellow-900/40 text-yellow-400 text-xs font-semibold rounded-full border border-yellow-700/40">Intermediate</span>
                <span className="px-3 py-1 bg-purple-900/40 text-purple-400 text-xs font-semibold rounded-full border border-purple-700/40">Arcade Hardware</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                Sega Model 2 Emulator: The Ultimate M2EMU Setup Guide
              </h1>
              <p className="text-gray-300 text-lg max-w-3xl">
                The Sega Model 2 defined mid-1990s arcade gaming — home to <strong className="text-blue-400">Daytona USA</strong>, <strong className="text-blue-400">Virtua Fighter 2</strong>, <strong className="text-blue-400">Sega Rally Championship</strong>, and <strong className="text-blue-400">Virtua Cop 2</strong>. <strong>M2EMU</strong> by Nebula is the definitive emulator for this hardware, and this guide covers everything from first launch to a fully integrated arcade cabinet build.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-72 flex-shrink-0">
          <div className="sticky top-6 space-y-4">
            {/* Search */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Search This Guide</h3>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Model 2 topics..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
              {searchQuery.trim().length >= 2 && (
                <p className="text-xs text-gray-400 mt-2">
                  {matchCount > 0 ? (
                    <span className="text-blue-400">{matchCount} match{matchCount !== 1 ? "es" : ""} found</span>
                  ) : (
                    <span className="text-red-400">No matches found</span>
                  )}
                </p>
              )}
            </div>

            {/* TOC */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Table of Contents</h3>
              <nav className="space-y-1">
                {tocSections.map(({ id, label }) => (
                  <button
                    key={id}
                    onClick={() => scrollTo(id)}
                    className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                      activeSection === id
                        ? "bg-blue-900/40 text-blue-400 font-semibold"
                        : "text-gray-400 hover:text-white hover:bg-gray-800"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Quick Facts */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Quick Facts</h3>
              <div className="space-y-2 text-sm">
                {[
                  { label: "Platform", value: "Sega Model 2" },
                  { label: "Emulator", value: "M2EMU v1.1a (Nebula)" },
                  { label: "OS", value: "Windows" },
                  { label: "BIOS Required", value: "No" },
                  { label: "ROM Format", value: "MAME-style .zip" },
                  { label: "Input", value: "DirectInput" },
                  { label: "Force Feedback", value: "Yes (EnableFFB=1)" },
                  { label: "Frontend", value: "LaunchBox / BigBox" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-200 font-medium text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <article ref={articleRef} className="flex-1 min-w-0 space-y-12">

          {/* Overview */}
          <section id="overview">
            <h2 className="text-2xl font-bold text-white mb-4">Overview: The Sega Model 2 Legacy</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Released between 1993 and 1998, the Sega Model 2 arcade system was a technological marvel of the mid-1990s. Built around a custom Intel i960 CPU cluster and a proprietary texture-mapped polygon engine, it delivered smooth 3D graphics at a time when home consoles could barely manage flat-shaded polygons. The result was a lineup of games that defined the late-1990s arcade experience and remain beloved to this day.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              <strong>M2EMU</strong> (the Sega Model 2 Emulator) by Nebula is the definitive solution for running this hardware on modern PCs. Unlike MAME's partial support, M2EMU is purpose-built for Model 2 — handling the complex multi-processor architecture, the proprietary texture engine, and the force-feedback motor controllers that made Model 2 racing games legendary.
            </p>

            {/* Key Callout */}
            <div className="bg-blue-950/40 border border-blue-800/40 rounded-xl p-5 flex gap-4 mb-6">
              <span className="text-2xl flex-shrink-0">🎯</span>
              <div>
                <p className="font-bold text-blue-300 mb-1">If You Only Remember One Thing</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Use <strong>M2EMU v1.1a by Nebula</strong> — the standard, most stable, and most compatible release. Set <code className="bg-gray-800 px-1 rounded text-blue-300">AutoFull=1</code> in <code className="bg-gray-800 px-1 rounded text-blue-300">Emulator.ini</code> for automatic fullscreen on launch. These two steps alone will get you 90% of the way to a working cabinet setup.
                </p>
              </div>
            </div>

            {/* Hardware Specs Table */}
            <h3 className="text-lg font-bold text-white mb-3">Sega Model 2 Hardware Specifications</h3>
            <div className="overflow-x-auto rounded-xl border border-gray-800 mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
                    <th className="text-left px-4 py-3">Component</th>
                    <th className="text-left px-4 py-3">Specification</th>
                    <th className="text-left px-4 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["Main CPU", "Intel i960 @ 25 MHz (×4)", "Quad-processor RISC architecture"],
                    ["Sound CPU", "68000 + SCSP", "Same audio chip as Sega Saturn"],
                    ["GPU", "Custom texture-mapped polygon engine", "Proprietary Sega hardware"],
                    ["RAM", "8 MB Main + 4 MB Video", "High for mid-1990s arcade"],
                    ["Storage", "ROM boards (game-specific)", "MAME-compatible .zip format"],
                    ["I/O", "Custom I/O boards", "Handles force feedback, guns, special controls"],
                    ["Display", "24 kHz / 31 kHz RGB", "Requires sync-on-green or VGA adapter for CRTs"],
                  ].map(([comp, spec, notes]) => (
                    <tr key={comp} className="hover:bg-gray-900/50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-blue-300">{comp}</td>
                      <td className="px-4 py-3 text-gray-200">{spec}</td>
                      <td className="px-4 py-3 text-gray-400">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Step 1: Core Setup */}
          <section id="core-setup">
            <h2 className="text-2xl font-bold text-white mb-6">Step 1: Core Setup — Laying the Foundation</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              The initial phase involves establishing the foundational elements of your Sega Model 2 emulation environment. Getting this foundation right prevents the vast majority of issues users encounter.
            </p>

            <h3 className="text-lg font-bold text-white mb-3">1.1 Emulator Acquisition and Version Selection</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              The standard and most recommended version of the Sega Model 2 Emulator is <strong className="text-blue-300">v1.1a by Nebula</strong>. While it is an older project, it remains highly optimized and stable for emulating Sega Model 2 hardware. Ensure you download the correct version — unofficial modifications or older releases may have compatibility or performance issues.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-red-950/30 border border-red-800/40 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-red-400 font-bold text-lg">✗</span>
                  <span className="font-bold text-red-300">Unofficial Builds (Avoid)</span>
                </div>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• Unofficial modifications may introduce bugs</li>
                  <li>• Older pre-v1.1a releases have compatibility gaps</li>
                  <li>• No community support for non-standard builds</li>
                  <li>• May break specific game ROMs</li>
                </ul>
              </div>
              <div className="bg-green-950/30 border border-green-800/40 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-green-400 font-bold text-lg">✓</span>
                  <span className="font-bold text-green-300">M2EMU v1.1a by Nebula (Recommended)</span>
                </div>
                <ul className="text-sm text-gray-300 space-y-1">
                  <li>• The definitive stable release</li>
                  <li>• Highest game compatibility</li>
                  <li>• Excellent force feedback support</li>
                  <li>• Well-documented and community-supported</li>
                </ul>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-3">1.2 ROMs and System Files</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              M2EMU requires specific ROM sets, typically in a MAME-style <code className="bg-gray-800 px-1 rounded text-blue-300">.zip</code> format. These ROMs contain the game data necessary for emulation. Unlike many other emulators, <strong>M2EMU does not require separate BIOS files</strong> — the necessary system components are integrated directly into the emulator executable. This simplifies setup considerably compared to emulators like PCSX2 or Flycast.
            </p>

            <div className="bg-yellow-950/30 border border-yellow-800/40 rounded-xl p-4 mb-6 flex gap-3">
              <span className="text-yellow-400 text-xl flex-shrink-0">⚠️</span>
              <div>
                <p className="font-bold text-yellow-300 mb-1">ROM Compatibility Note</p>
                <p className="text-sm text-gray-300">ROM sets must match the specific version of M2EMU you are running. A ROM set built for MAME may have different file names or structures than what M2EMU expects. Always verify ROM compatibility against the M2EMU compatibility list for your build version.</p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-3">1.3 Directory Structure</h3>
            <div className="overflow-x-auto rounded-xl border border-gray-800 mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
                    <th className="text-left px-4 py-3">Path</th>
                    <th className="text-left px-4 py-3">Purpose</th>
                    <th className="text-left px-4 py-3">Contents</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["emulator.exe", "Main executable", "The emulator itself — run this to launch games"],
                    ["Emulator.ini", "Master config file", "All settings: graphics, inputs, performance, audio"],
                    ["roms/", "ROM storage", ".zip files for each Sega Model 2 game"],
                    ["nvram/", "Non-volatile RAM", "Game settings, high scores, coin counters, attract mode data"],
                  ].map(([path, purpose, contents]) => (
                    <tr key={path} className="hover:bg-gray-900/50 transition-colors">
                      <td className="px-4 py-3 font-mono text-blue-300 text-xs">{path}</td>
                      <td className="px-4 py-3 font-semibold text-gray-200">{purpose}</td>
                      <td className="px-4 py-3 text-gray-400">{contents}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Video 1 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-4">
              <div className="p-4 border-b border-gray-800 flex items-center gap-3">
                <span className="text-red-500 text-xl">▶</span>
                <div>
                  <p className="font-bold text-white text-sm">Video Tutorial: Sega Model 2 Emulator — Full Setup Guide</p>
                  <p className="text-xs text-gray-400">Covers installation, ROM setup, and initial configuration for M2EMU</p>
                </div>
              </div>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/mWWs-1J3PFc"
                  title="Sega Model 2 Emulator | Updated Setup Guide & Pre Configuration for 2023 | Light Gun Ready"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Step 2: Arcade Configuration */}
          <section id="arcade-config">
            <h2 className="text-2xl font-bold text-white mb-6">Step 2: Arcade-Specific Configuration</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Once the core setup is complete, the next phase involves fine-tuning M2EMU to seamlessly integrate with your arcade cabinet's display, controls, and performance requirements. This is where <code className="bg-gray-800 px-1 rounded text-blue-300">Emulator.ini</code> mastery pays off.
            </p>

            <h3 className="text-lg font-bold text-white mb-3">2.1 Command-Line Arguments and Automation</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              M2EMU offers command-line flexibility for frontend integration. Unlike some emulators, M2EMU expects the ROM name directly — without quotes or full paths — if the ROM is located in the default <code className="bg-gray-800 px-1 rounded text-blue-300">roms/</code> folder.
            </p>

            <div className="overflow-x-auto rounded-xl border border-gray-800 mb-4">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
                    <th className="text-left px-4 py-3">Method</th>
                    <th className="text-left px-4 py-3">Setting / Command</th>
                    <th className="text-left px-4 py-3">Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["Launch a game", "emulator.exe daytona", "Launches Daytona USA from the roms/ folder"],
                    ["Fullscreen (Emulator.ini)", "AutoFull=1", "Automatically launches in fullscreen — essential for cabinets"],
                    ["Resolution (Emulator.ini)", "FullWidth=1920 / FullHeight=1080", "Sets fullscreen resolution to match your monitor"],
                    ["Force Feedback (Emulator.ini)", "EnableFFB=1", "Activates force feedback effects for racing games"],
                    ["Raw Input (Emulator.ini)", "UseRawInput=1", "Improves wheel compatibility by bypassing Windows input processing"],
                    ["Disable XInput (Emulator.ini)", "XInput=0", "Prevents conflicts with older DirectInput-based wheels"],
                    ["Widescreen (Emulator.ini)", "WideScreen=1", "Enables 16:9 widescreen — minor visual anomalies possible"],
                    ["Fix transparency (Emulator.ini)", "MeshTrans=1", "Fixes flickering transparent textures in some games"],
                  ].map(([method, setting, effect]) => (
                    <tr key={method} className="hover:bg-gray-900/50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-gray-200">{method}</td>
                      <td className="px-4 py-3 font-mono text-blue-300 text-xs">{setting}</td>
                      <td className="px-4 py-3 text-gray-400">{effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-gray-900 border border-blue-900/40 rounded-xl p-4 mb-6">
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Recommended Cabinet Launch Command</p>
              <code className="text-green-300 text-sm font-mono">emulator.exe daytona</code>
              <p className="text-xs text-gray-400 mt-2">Replace <code className="text-blue-300">daytona</code> with your ROM name (no extension). Fullscreen, resolution, and FFB are all set in <code className="text-blue-300">Emulator.ini</code> rather than command-line for M2EMU.</p>
            </div>

            <h3 className="text-lg font-bold text-white mb-3">2.2 Input Mapping for Arcade Controls</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              M2EMU supports DirectInput for controllers. Mapping is managed via the <strong>Game → Configure Controls</strong> menu in the emulator's GUI. Click each action and press the corresponding button or axis on your arcade controls.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-2xl mb-2">🕹️</div>
                <h4 className="font-bold text-white mb-2 text-sm">Sanwa JLF (Fighting Games)</h4>
                <p className="text-xs text-gray-400">Map the joystick X/Y axes to the movement controls. For Virtua Fighter 2, assign your 6-button layout to the punch/kick inputs. The Sanwa JLF's 8-way gate works perfectly for VF2's directional inputs.</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-2xl mb-2">🔫</div>
                <h4 className="font-bold text-white mb-2 text-sm">Light Guns (Virtua Cop, House of the Dead)</h4>
                <p className="text-xs text-gray-400">M2EMU supports light gun input via mouse emulation. Guns like the Sinden Lightgun or AimTrak work through the mouse interface. Enable crosshair display in the emulator settings for accurate aiming.</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <div className="text-2xl mb-2">🏎️</div>
                <h4 className="font-bold text-white mb-2 text-sm">Force Feedback Wheels (Racing Games)</h4>
                <p className="text-xs text-gray-400">Set <code className="text-blue-300">EnableFFB=1</code>, <code className="text-blue-300">UseRawInput=1</code>, and <code className="text-blue-300">XInput=0</code> in Emulator.ini. Logitech G29/G920 wheels work well with M2EMU's built-in FFB implementation for Daytona USA and Sega Rally.</p>
              </div>
            </div>

            <h3 className="text-lg font-bold text-white mb-3">2.3 Graphics and Visual Enhancements</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              M2EMU provides several options to enhance the visual fidelity of Sega Model 2 games for modern displays:
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-800 mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
                    <th className="text-left px-4 py-3">Setting</th>
                    <th className="text-left px-4 py-3">Value</th>
                    <th className="text-left px-4 py-3">Effect</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["WideScreen", "1", "Enables 16:9 widescreen — minor visual anomalies possible in some titles"],
                    ["MeshTrans", "1", "Fixes flickering transparent textures for improved visual stability"],
                    ["RenderWindow", "0", "Ensures fullscreen rendering only — prevents windowed mode remnants"],
                    ["FullWidth / FullHeight", "1920 / 1080", "Sets fullscreen resolution to match your cabinet monitor"],
                    ["AutoFull", "1", "Automatically launches in fullscreen — essential for cabinet use"],
                  ].map(([setting, value, effect]) => (
                    <tr key={setting} className="hover:bg-gray-900/50 transition-colors">
                      <td className="px-4 py-3 font-mono text-blue-300 text-xs">{setting}</td>
                      <td className="px-4 py-3 font-mono text-green-300 text-xs">{value}</td>
                      <td className="px-4 py-3 text-gray-400">{effect}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Video 2 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-4">
              <div className="p-4 border-b border-gray-800 flex items-center gap-3">
                <span className="text-red-500 text-xl">▶</span>
                <div>
                  <p className="font-bold text-white text-sm">Video Tutorial: Sega Model 2 Emulator — Complete Setup Guide</p>
                  <p className="text-xs text-gray-400">Detailed walkthrough of directory settings, controller settings, and general usage</p>
                </div>
              </div>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/Tnjht-AIe6E"
                  title="Sega Model 2 Emulator - The Complete Setup Guide"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Step 3: Advanced Tuning */}
          <section id="advanced-tuning">
            <h2 className="text-2xl font-bold text-white mb-6">Step 3: Advanced Tuning &amp; Frontend Integration</h2>

            <h3 className="text-lg font-bold text-white mb-3">3.1 LaunchBox / BigBox Integration</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              For a truly integrated arcade experience, M2EMU can be configured to launch games directly from LaunchBox or BigBox in a seamless, kiosk-like manner. Most frontends support passing arguments to the emulator executable.
            </p>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 mb-6">
              <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">LaunchBox Configuration</p>
              <div className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <span className="text-gray-500 w-36 flex-shrink-0">Application Path:</span>
                  <code className="text-green-300 font-mono">emulator.exe</code>
                </div>
                <div className="flex gap-3">
                  <span className="text-gray-500 w-36 flex-shrink-0">Arguments:</span>
                  <code className="text-green-300 font-mono">%romfilename%</code>
                </div>
                <div className="flex gap-3">
                  <span className="text-gray-500 w-36 flex-shrink-0">ROM Path:</span>
                  <code className="text-green-300 font-mono">roms/ (relative to emulator.exe)</code>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3">M2EMU expects the ROM name without extension or path — LaunchBox's <code className="text-blue-300">%romfilename%</code> variable passes only the filename stem, which is exactly what M2EMU needs.</p>
            </div>

            <h3 className="text-lg font-bold text-white mb-3">3.2 Essential Hotkeys for Arcade Cabinets</h3>
            <div className="overflow-x-auto rounded-xl border border-gray-800 mb-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
                    <th className="text-left px-4 py-3">Hotkey</th>
                    <th className="text-left px-4 py-3">Function</th>
                    <th className="text-left px-4 py-3">Cabinet Use</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["Alt+F4", "Close active application", "Map to an arcade button for quick exit in kiosk mode"],
                    ["Esc", "Exit emulator", "Useful for testing or frontends that handle exit commands differently"],
                    ["F2", "Service menu (in-game)", "Access game settings, coin counters, and attract mode configuration"],
                    ["F3", "Test mode (in-game)", "Hardware test and calibration for controls and display"],
                  ].map(([hotkey, func, use]) => (
                    <tr key={hotkey} className="hover:bg-gray-900/50 transition-colors">
                      <td className="px-4 py-3 font-mono text-blue-300 text-sm">{hotkey}</td>
                      <td className="px-4 py-3 text-gray-200">{func}</td>
                      <td className="px-4 py-3 text-gray-400">{use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-lg font-bold text-white mb-3">3.3 Game-Specific Configurations</h3>
            <div className="space-y-4 mb-6">
              {[
                {
                  game: "Daytona USA",
                  rom: "daytona",
                  color: "blue",
                  tips: [
                    "Set EnableFFB=1 and UseRawInput=1 for force feedback steering",
                    "Set XInput=0 to prevent conflicts with DirectInput wheels",
                    "WideScreen=1 works well — minimal visual anomalies",
                    "Use F2 to access service menu and set Free Play mode",
                  ]
                },
                {
                  game: "Virtua Fighter 2",
                  rom: "vf2",
                  color: "purple",
                  tips: [
                    "Map 6-button layout: Punch (3 strengths) + Kick (3 strengths)",
                    "Sanwa JLF in 8-way mode is ideal for directional inputs",
                    "No force feedback needed — pure joystick/button game",
                    "MeshTrans=1 helps with some character model transparency",
                  ]
                },
                {
                  game: "Sega Rally Championship",
                  rom: "srallyc",
                  color: "green",
                  tips: [
                    "Full force feedback support — EnableFFB=1 is essential",
                    "UseRawInput=1 dramatically improves wheel responsiveness",
                    "Calibrate steering axis carefully in Configure Controls",
                    "WideScreen=1 recommended for modern monitors",
                  ]
                },
                {
                  game: "Virtua Cop 2",
                  rom: "vcop2",
                  color: "red",
                  tips: [
                    "Light gun input via mouse emulation — Sinden or AimTrak recommended",
                    "Enable crosshair display for accurate aiming calibration",
                    "Two-player setup requires two separate mouse/gun inputs",
                    "Use F2 service menu to set Free Play and adjust difficulty",
                  ]
                },
              ].map(({ game, rom, color, tips }) => (
                <div key={game} className={`bg-gray-900 border border-${color}-900/40 rounded-xl p-5`}>
                  <div className="flex items-center gap-3 mb-3">
                    <h4 className={`font-bold text-${color}-300`}>{game}</h4>
                    <code className="text-xs bg-gray-800 px-2 py-0.5 rounded text-gray-400 font-mono">{rom}</code>
                  </div>
                  <ul className="space-y-1">
                    {tips.map((tip, i) => (
                      <li key={i} className="text-sm text-gray-300 flex gap-2">
                        <span className={`text-${color}-400 flex-shrink-0`}>•</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Video 3 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-4">
              <div className="p-4 border-b border-gray-800 flex items-center gap-3">
                <span className="text-red-500 text-xl">▶</span>
                <div>
                  <p className="font-bold text-white text-sm">Video Tutorial: Sega Model 2 — LaunchBox Integration</p>
                  <p className="text-xs text-gray-400">How to get Sega Model 2 games running in LaunchBox and BigBox with a standalone emulator</p>
                </div>
              </div>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/zzdOaaP0Pus"
                  title="Sega Model 2 - LaunchBox Tutorial"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Top Titles */}
          <section id="top-titles">
            <h2 className="text-2xl font-bold text-white mb-6">Top Sega Model 2 Titles</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The Sega Model 2 library spans racing, fighting, shooting, and sports titles. Here are the most significant games and their ROM names for M2EMU:
            </p>
            <div className="overflow-x-auto rounded-xl border border-gray-800">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-900 text-gray-400 uppercase text-xs tracking-wider">
                    <th className="text-left px-4 py-3">Game</th>
                    <th className="text-left px-4 py-3">ROM Name</th>
                    <th className="text-left px-4 py-3">Genre</th>
                    <th className="text-left px-4 py-3">Controls</th>
                    <th className="text-left px-4 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {[
                    ["Daytona USA", "daytona", "Racing", "Wheel + FFB", "The definitive Model 2 experience"],
                    ["Virtua Fighter 2", "vf2", "Fighting", "Joystick + 6 buttons", "Most popular VF entry"],
                    ["Sega Rally Championship", "srallyc", "Racing", "Wheel + FFB", "Off-road racing classic"],
                    ["Virtua Cop", "vcop", "Light Gun", "Light gun / mouse", "Pioneered the genre"],
                    ["Virtua Cop 2", "vcop2", "Light Gun", "Light gun / mouse", "2-player co-op shooter"],
                    ["House of the Dead", "hotd", "Light Gun", "Light gun / mouse", "Horror rail shooter"],
                    ["Virtua Striker", "vstriker", "Sports", "Joystick + buttons", "Soccer arcade classic"],
                    ["Dead or Alive", "doa", "Fighting", "Joystick + 4 buttons", "3D fighter with counters"],
                    ["Sonic the Fighters", "sfight", "Fighting", "Joystick + 4 buttons", "Sonic cast brawler"],
                    ["Last Bronx", "lastbrnx", "Fighting", "Joystick + 4 buttons", "Weapon-based fighter"],
                    ["Manx TT Superbike", "manxtt", "Racing", "Handlebar controller", "Motorcycle racing"],
                    ["Wave Runner", "waverunr", "Racing", "Handlebar controller", "Jet ski racing"],
                    ["Desert Tank", "dtank", "Shooter", "Joystick + buttons", "Tank combat game"],
                    ["Dynamite Cop", "dynmcop", "Beat 'em up", "Joystick + buttons", "Action brawler"],
                    ["Pilot Kids", "pltkids", "Shooter", "Joystick + buttons", "Aerial combat"],
                  ].map(([game, rom, genre, controls, notes]) => (
                    <tr key={game} className="hover:bg-gray-900/50 transition-colors">
                      <td className="px-4 py-3 font-semibold text-white">{game}</td>
                      <td className="px-4 py-3 font-mono text-blue-300 text-xs">{rom}</td>
                      <td className="px-4 py-3 text-gray-400">{genre}</td>
                      <td className="px-4 py-3 text-gray-400">{controls}</td>
                      <td className="px-4 py-3 text-gray-500 text-xs">{notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting">
            <h2 className="text-2xl font-bold text-white mb-6">Troubleshooting</h2>
            <div className="space-y-4">
              {[
                {
                  issue: "Screen Flash / White Screen on Launch",
                  cause: "Overlay rendering conflict or resolution mismatch",
                  solution: "Disable the 'Overlay' option in the emulator's GUI, or carefully adjust FullWidth and FullHeight in Emulator.ini to precisely match your monitor's native resolution. Mismatched resolutions are the most common cause.",
                },
                {
                  issue: "Controller Mapping Resets After Reconnect",
                  cause: "DirectInput device ID changes when USB port changes",
                  solution: "Always connect your controllers to the same USB ports. For a more robust solution, use a virtual joystick driver like vJoy to create persistent controller mappings that M2EMU can consistently recognize regardless of physical port.",
                },
                {
                  issue: "No Sound / Distorted Audio / Crackling",
                  cause: "Audio settings misconfiguration or sample rate mismatch",
                  solution: "Ensure Sound=1 is set in Emulator.ini. Verify that your Windows sound settings are correctly configured and that sample rates match. Try different audio output devices if available. Set the Windows audio sample rate to 44100 Hz for best compatibility.",
                },
                {
                  issue: "Game Not Launching / Emulator Closes Immediately",
                  cause: "ROM integrity issue or Emulator.ini misconfiguration",
                  solution: "Verify ROM integrity and compatibility with M2EMU v1.1a. Check the Emulator.ini for any misconfigurations. Ensure the ROM .zip file is in the roms/ directory and that you are passing only the ROM name (without extension or path) as the launch argument.",
                },
                {
                  issue: "Force Feedback Not Working",
                  cause: "FFB disabled or XInput conflict",
                  solution: "Set EnableFFB=1, UseRawInput=1, and XInput=0 in Emulator.ini. Ensure your wheel is connected before launching the emulator. Some wheels require their own driver software to be running for FFB to function.",
                },
                {
                  issue: "Light Gun Aiming Is Off / Crosshair Misaligned",
                  cause: "Mouse axis calibration or crosshair display settings",
                  solution: "Enable crosshair display in the emulator settings. Calibrate the mouse/gun axis in Configure Controls. For Sinden Lightgun users, ensure the Sinden software is running and the border is visible before launching the game.",
                },
              ].map(({ issue, cause, solution }) => (
                <div key={issue} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                  <h3 className="font-bold text-white mb-1">{issue}</h3>
                  <p className="text-xs text-yellow-400 mb-2">Cause: {cause}</p>
                  <p className="text-sm text-gray-300">{solution}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Legal */}
          <section id="legal">
            <h2 className="text-2xl font-bold text-white mb-4">Legal &amp; Compliance</h2>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4 text-sm text-gray-300 leading-relaxed">
              <p>
                <strong className="text-white">M2EMU itself is free, open-source software</strong> and legal to download and use. The emulator does not include any copyrighted Sega game data.
              </p>
              <p>
                <strong className="text-white">ROM files are a separate legal matter.</strong> Sega Model 2 games are copyrighted works owned by Sega. Downloading ROMs for games you do not own is generally considered copyright infringement in most jurisdictions. The only fully legal method of obtaining ROM files is to dump them yourself from original arcade PCBs that you own.
              </p>
              <p>
                <strong className="text-white">For commercial arcade cabinet operators:</strong> Running emulated games in a public, coin-operated environment without a license from the copyright holder is a commercial use of copyrighted material and carries additional legal risk. Consult a legal professional before deploying emulated content in a commercial setting.
              </p>
              <p className="text-gray-400 text-xs">
                This guide is provided for educational and informational purposes. G&amp;G Arcade does not host, distribute, or endorse the distribution of copyrighted ROM files.
              </p>
            </div>
          </section>

          {/* More Guides */}
          <section id="more-guides">
            <h2 className="text-2xl font-bold text-white mb-4">More Emulator Guides</h2>
            <p className="text-gray-400 mb-6">Continue building your arcade cabinet knowledge with these related guides:</p>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { name: "Supermodel", desc: "Sega Model 3 — Virtua Fighter 3, Daytona USA 2, Scud Race", href: "/emulation-guides/supermodel", color: "blue" },
                { name: "Flycast", desc: "Sega Dreamcast, NAOMI, Atomiswave — Crazy Taxi, MvC2", href: "/emulation-guides/flycast", color: "orange" },
                { name: "MAME", desc: "Classic arcade hardware — thousands of titles", href: "/emulation-guides/mame", color: "yellow" },
                { name: "TeknoParrot", desc: "Modern PC arcade boards — House of the Dead 4, Time Crisis 5", href: "/emulation-guides/teknoparrot", color: "purple" },
                { name: "RetroArch", desc: "Multi-system emulation with unified interface", href: "/emulation-guides/retroarch", color: "cyan" },
                { name: "PCSX2", desc: "PlayStation 2 — 4,000+ game library", href: "/emulation-guides/pcsx2", color: "blue" },
              ].map(({ name, desc, href, color }) => (
                <Link key={name} href={href} className={`block bg-gray-900 border border-${color}-900/40 hover:border-${color}-700/60 rounded-xl p-4 transition-colors group`}>
                  <h3 className={`font-bold text-${color}-400 group-hover:text-${color}-300 mb-1 transition-colors`}>{name}</h3>
                  <p className="text-xs text-gray-400">{desc}</p>
                </Link>
              ))}
            </div>
          </section>

        </article>
      </div>
    </div>
  );
}
