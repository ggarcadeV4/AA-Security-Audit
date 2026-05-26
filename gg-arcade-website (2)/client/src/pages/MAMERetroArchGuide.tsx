import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";

const MAME_LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/IgQABgYbFlWlNqQT.png";
const RETROARCH_LOGO_URL = "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/MLdJwpUPfeMuXHZW.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "core-selection", label: "Choosing Your Core" },
  { id: "romset-matching", label: "ROM Set Matching" },
  { id: "installation", label: "Installation & Setup" },
  { id: "controller-mapping", label: "Controller Mapping" },
  { id: "shaders-overlays", label: "Shaders & Overlays" },
  { id: "overrides", label: "Core & Game Overrides" },
  { id: "arcade-cabinet", label: "Arcade Cabinet Setup" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "standalone-vs-retroarch", label: "Standalone vs RetroArch" },
  { id: "legal", label: "Legal Compliance" },
];

const coreComparison = [
  {
    core: "MAME 2003-Plus",
    romset: "MAME 0.78 (2003)",
    compatibility: "~4,000 games",
    performance: "Excellent",
    retroachievements: "Yes",
    bestFor: "Older hardware, Pi, low-spec PCs, RA achievements",
    color: "green",
  },
  {
    core: "MAME 2010",
    romset: "MAME 0.139 (2010)",
    compatibility: "~8,000 games",
    performance: "Good",
    retroachievements: "No",
    bestFor: "Mid-era titles, better accuracy than 2003",
    color: "yellow",
  },
  {
    core: "MAME 2016",
    romset: "MAME 0.174 (2016)",
    compatibility: "~30,000 games",
    performance: "Moderate",
    retroachievements: "No",
    bestFor: "Broad compatibility, newer titles, full-power PCs",
    color: "orange",
  },
  {
    core: "MAME (current)",
    romset: "Latest MAME",
    compatibility: "32,000+ games",
    performance: "Heavy",
    retroachievements: "No",
    bestFor: "Maximum accuracy, matches standalone MAME",
    color: "red",
  },
  {
    core: "FBNeo",
    romset: "FBNeo (own set)",
    compatibility: "~7,000 games",
    performance: "Excellent",
    retroachievements: "Yes",
    bestFor: "Fighting games, Neo Geo, CPS1/2/3, best playability",
    color: "purple",
  },
];

export default function MAMERetroArchGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const articleRef = useRef<HTMLDivElement>(null);

  // Search highlight effect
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
    if (searchQuery.length < 2) { setMatchCount(0); return; }
    let count = 0;
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "MARK"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    const nodesToProcess: Text[] = [];
    let node: Node | null;
    while ((node = walker.nextNode())) nodesToProcess.push(node as Text);
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    nodesToProcess.forEach((textNode) => {
      const text = textNode.textContent || "";
      if (!regex.test(text)) return;
      regex.lastIndex = 0;
      const fragment = document.createDocumentFragment();
      let lastIndex = 0;
      let match;
      while ((match = regex.exec(text)) !== null) {
        if (match.index > lastIndex) fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
        const mark = document.createElement("mark");
        mark.className = "search-highlight bg-yellow-400 text-black rounded px-0.5";
        mark.textContent = match[0];
        fragment.appendChild(mark);
        count++;
        lastIndex = regex.lastIndex;
      }
      if (lastIndex < text.length) fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
      textNode.parentNode?.replaceChild(fragment, textNode);
    });
    setMatchCount(count);
  }, [searchQuery]);

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach((entry) => { if (entry.isIntersecting) setActiveSection(entry.target.id); }); },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    tocSections.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "MAME via RetroArch: Complete Core Setup Guide for Arcade Cabinets",
    description:
      "Complete guide to running MAME games through RetroArch libretro cores. Covers core selection (MAME 2003-Plus, 2010, 2016, FBNeo), ROM set matching, controller mapping, shaders, overlays, and arcade cabinet kiosk configuration.",
    author: { "@type": "Organization", name: "G&G Arcade" },
    publisher: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
    keywords: "MAME RetroArch, MAME libretro core, MAME 2003 Plus, FBNeo RetroArch, arcade cabinet RetroArch, MAME core setup",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ReadingProgressBar />
      <Navigation />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-purple-950 to-black border-b border-purple-900/40 pt-16">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #a855f7 0%, transparent 50%), radial-gradient(circle at 80% 20%, #06b6d4 0%, transparent 40%)" }} />
        <div className="container py-12 relative z-10">
          <Link href="/emulation-guides">
            <button className="mb-6 text-sm text-purple-400 hover:text-purple-300 flex items-center gap-2 transition-colors">
              ← Back to All Guides
            </button>
          </Link>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Dual logos */}
            <div className="flex-shrink-0">
              <div className="flex items-center gap-2">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(168,85,247,0.15)", boxShadow: "0 0 30px rgba(168,85,247,0.3)" }}>
                  <img src={MAME_LOGO_URL} alt="MAME Logo" className="w-14 h-14 object-contain" />
                </div>
                <span className="text-2xl text-slate-500 font-light">+</span>
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center"
                  style={{ background: "rgba(6,182,212,0.15)", boxShadow: "0 0 30px rgba(6,182,212,0.3)" }}>
                  <img src={RETROARCH_LOGO_URL} alt="RetroArch Logo" className="w-14 h-14 object-contain" />
                </div>
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start mb-3">
                <span className="px-3 py-1 bg-purple-500/20 border border-purple-500/40 rounded-full text-purple-400 text-xs font-semibold uppercase tracking-wider">Arcade</span>
                <span className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 rounded-full text-cyan-400 text-xs font-semibold uppercase tracking-wider">RetroArch</span>
                <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-xs font-semibold uppercase tracking-wider">Free & Open Source</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-3 text-white">MAME via RetroArch</h1>
              <p className="text-xl text-purple-400 font-semibold mb-2">Arcade Emulation Through the RetroArch Frontend</p>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Run MAME games through RetroArch's libretro core system — combining MAME's arcade accuracy with RetroArch's shader pipeline, overlay system, controller mapping, and unified frontend. The right choice when you're already running RetroArch for other systems.
              </p>
              {/* Cross-link to Standalone */}
              <div className="flex items-center gap-3 mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg max-w-2xl">
                <span className="text-purple-400 text-lg">🔀</span>
                <p className="text-sm text-slate-300 flex-1"><strong className="text-purple-400">Building a dedicated MAME cabinet?</strong> The standalone <code className="bg-slate-800 px-1 rounded text-xs">mame.exe</code> approach gives you the full mame.ini hierarchy and direct hardware access.</p>
                <Link href="/emulation-guides/mame">
                  <button className="flex-shrink-0 px-3 py-1.5 bg-purple-500/20 hover:bg-purple-500/30 border border-purple-500/40 rounded text-purple-300 text-xs font-semibold transition-colors whitespace-nowrap">Standalone MAME →</button>
                </Link>
              </div>
              {/* Quick Facts Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                {[
                  { label: "Platform", value: "Arcade" },
                  { label: "Frontend", value: "RetroArch" },
                  { label: "Best Core", value: "MAME 2003-Plus" },
                  { label: "ROM Set", value: "Core-Specific" },
                  { label: "Shaders", value: "CRT-Geom / Royale" },
                  { label: "OS", value: "Windows / Linux" },
                  { label: "Achievements", value: "2003-Plus / FBNeo" },
                  { label: "Kiosk Mode", value: "Via RA Config" },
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
      </div>

      {/* Main Layout */}
      <div className="container py-8">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="lg:sticky lg:top-6 space-y-4">

              {/* Search */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Search This Guide</h3>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">🔍</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search MAME + RetroArch topics..."
                    className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50"
                  />
                </div>
                {searchQuery.length >= 2 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {matchCount > 0 ? <span className="text-purple-400">{matchCount} match{matchCount !== 1 ? "es" : ""} found</span> : <span className="text-red-400">No matches found</span>}
                  </p>
                )}
              </div>

              {/* TOC */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Table of Contents</h3>
                <nav className="space-y-1">
                  {tocSections.map(({ id, label }) => (
                    <button
                      key={id}
                      onClick={() => scrollToSection(id)}
                      className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all ${
                        activeSection === id
                          ? "bg-purple-500/20 text-purple-400 font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-purple-900/40 to-black border border-purple-700/40 rounded-xl p-4 text-center">
                <p className="text-sm font-semibold text-white mb-1">Want It Pre-Configured?</p>
                <p className="text-xs text-muted-foreground mb-3">G&G Arcade cabinets ship with RetroArch + MAME cores fully tuned for arcade play.</p>
                <Link href="/configure">
                  <button className="w-full py-2 bg-purple-500 hover:bg-purple-400 text-black font-bold rounded-lg text-sm transition-all">
                    Build Your Cabinet
                  </button>
                </Link>
              </div>
            </div>
          </aside>

          {/* Article */}
          <div className="flex-1 min-w-0 space-y-10" ref={articleRef}>

            {/* Overview */}
            <section id="overview">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Running MAME through RetroArch means using a <strong className="text-white">libretro core</strong> — a shared library that wraps MAME's emulation engine and exposes it to RetroArch's unified frontend. You get MAME's arcade accuracy combined with RetroArch's shader pipeline, overlay system, controller remapping, and save state management.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The key difference from standalone MAME is that configuration happens through RetroArch's menu system and <code className="bg-muted px-1 rounded text-xs">.cfg</code> override files rather than <code className="bg-muted px-1 rounded text-xs">mame.ini</code>. This approach is ideal if you're already using RetroArch for other systems (PS1, SNES, N64) and want a single unified frontend for your entire cabinet.
              </p>
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4 mb-4">
                <p className="text-sm font-bold text-purple-400 mb-2">💡 If You Only Remember One Thing</p>
                <p className="text-sm text-muted-foreground">Each MAME core requires a <strong className="text-white">specific ROM set version</strong>. Using the wrong ROM set version is the #1 cause of games failing to load. Match your ROMs to your core version — not to the latest MAME release.</p>
              </div>
            </section>

            {/* Core Selection */}
            <section id="core-selection">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Choosing Your Core</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                RetroArch offers multiple MAME cores, each frozen at a different MAME version. The core version determines which ROM set you need, what games are supported, and how much CPU power is required. There is no single "best" core — the right choice depends on your hardware and game library.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left p-3 font-semibold text-muted-foreground">Core</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">ROM Set</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">Games</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">Performance</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">RA Achievements</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">Best For</th>
                    </tr>
                  </thead>
                  <tbody>
                    {coreComparison.map((c, i) => (
                      <tr key={c.core} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                        <td className="p-3 font-medium text-white">{c.core}</td>
                        <td className="p-3 text-muted-foreground font-mono text-xs">{c.romset}</td>
                        <td className="p-3 text-muted-foreground">{c.compatibility}</td>
                        <td className="p-3">
                          <span className={`text-xs px-2 py-0.5 rounded font-semibold ${
                            c.performance === "Excellent" ? "bg-green-500/20 text-green-400" :
                            c.performance === "Good" ? "bg-blue-500/20 text-blue-400" :
                            c.performance === "Moderate" ? "bg-yellow-500/20 text-yellow-400" :
                            "bg-red-500/20 text-red-400"
                          }`}>{c.performance}</span>
                        </td>
                        <td className="p-3 text-center">{c.retroachievements === "Yes" ? <span className="text-green-400 font-semibold">✓ Yes</span> : <span className="text-muted-foreground">—</span>}</td>
                        <td className="p-3 text-muted-foreground text-xs">{c.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4">
                  <p className="text-sm font-bold text-green-400 mb-2">✅ Recommended for Arcade Cabinets</p>
                  <p className="text-sm text-muted-foreground"><strong className="text-white">MAME 2003-Plus</strong> is the sweet spot for most arcade cabinet builds. It covers the golden age of arcade (1980s–early 2000s), supports RetroAchievements, runs well on modest hardware, and has the most active community support for core options and bug fixes.</p>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
                  <p className="text-sm font-bold text-purple-400 mb-2">🥊 Fighting Game Cabinets: Use FBNeo</p>
                  <p className="text-sm text-muted-foreground">If your cabinet focuses on fighting games (Street Fighter, King of Fighters, Mortal Kombat, Neo Geo), <strong className="text-white">FBNeo</strong> is the better choice. It has superior CPS1/CPS2/CPS3 and Neo Geo compatibility, supports RetroAchievements, and is actively maintained for playability.</p>
                </div>
              </div>

              {/* Video: Arcade joystick mapping */}
              <div className="rounded-xl overflow-hidden border border-border mt-6">
                <div className="bg-muted/50 px-4 py-2 flex items-center gap-2">
                  <span className="text-red-500 text-lg">▶</span>
                  <span className="text-sm font-semibold text-white">How to Map Arcade Joysticks to RetroArch & MAME Libretro</span>
                  <span className="text-xs text-muted-foreground ml-auto">Ultimarc I-PAC demo</span>
                </div>
                <p className="text-sm text-muted-foreground px-4 pt-3 pb-2">Demonstrates mapping arcade controls (Ultimarc I-PAC-4) to RetroArch with the MAME libretro core — directly applicable to any arcade panel encoder including Zero Delay, Brook UFB, and J-PAC.</p>
                <div className="relative" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/TEYM6UrLTL0"
                    title="How to map arcade joysticks to RetroArch and MAME libretro"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* ROM Set Matching */}
            <section id="romset-matching">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">ROM Set Matching</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This is the most critical concept in MAME via RetroArch. Every MAME core is frozen at a specific MAME version, and it requires ROMs built for <em>that exact version</em>. A ROM that works in standalone MAME 0.281 will often fail in MAME 2003-Plus because the internal file structure changed between versions.
              </p>
              <div className="space-y-4 mb-6">
                {[
                  {
                    title: "MAME 2003-Plus → MAME 0.78 ROM set",
                    detail: "The '2003-Plus' suffix means the core has been extended beyond the original 0.78 freeze with community patches, but it still requires the 0.78-based ROM set as its foundation. Do not use a current MAME ROM set with this core.",
                    severity: "critical",
                  },
                  {
                    title: "Parent/Clone ROM structure must be preserved",
                    detail: "MAME uses a parent/clone ROM set structure. Many games are 'clones' of a parent ROM (e.g., Street Fighter II has dozens of regional variants). You must have the parent ROM present even if you only want to play a clone. Do not delete parent ROMs to save space.",
                    severity: "high",
                  },
                  {
                    title: "BIOS ROMs go in the same folder as game ROMs",
                    detail: "Some arcade boards require a BIOS ROM (e.g., neogeo.zip for Neo Geo games, pgm.zip for PolyGame Master). These BIOS files must be in the same directory as your game ROMs, not in a separate BIOS folder. RetroArch does not have a separate BIOS path for MAME cores.",
                    severity: "high",
                  },
                  {
                    title: "CHD files go in a subfolder named after the game",
                    detail: "Games that use CHD (Compressed Hunks of Data) disk images require the CHD file in a subfolder matching the game's ROM name. Example: if the game ROM is 'mktrio.zip', the CHD goes in 'mktrio/mktrio.chd' relative to your ROM directory.",
                    severity: "medium",
                  },
                ].map((item) => (
                  <div key={item.title} className={`border rounded-xl p-4 ${
                    item.severity === "critical" ? "bg-red-500/10 border-red-500/30" :
                    item.severity === "high" ? "bg-yellow-500/10 border-yellow-500/30" :
                    "bg-blue-500/10 border-blue-500/30"
                  }`}>
                    <div className="flex items-start gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-bold flex-shrink-0 mt-0.5 ${
                        item.severity === "critical" ? "bg-red-500/20 text-red-400" :
                        item.severity === "high" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-blue-500/20 text-blue-400"
                      }`}>{item.severity.toUpperCase()}</span>
                      <div>
                        <p className="text-sm font-semibold text-white mb-1">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.detail}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Installation & Setup */}
            <section id="installation">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Installation & Setup</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Step 1: Install the Core</h3>
                  <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Open RetroArch → <strong className="text-white">Main Menu → Load Core → Download a Core</strong></li>
                    <li>Navigate to <strong className="text-white">Arcade</strong> in the core browser</li>
                    <li>Select your target core (e.g., <code className="bg-muted px-1 rounded text-xs">MAME 2003-Plus</code>) and download it</li>
                    <li>The core installs to <code className="bg-muted px-1 rounded text-xs">RetroArch/cores/mame2003_plus_libretro.dll</code> (Windows)</li>
                  </ol>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Step 2: Set Up Your ROM Directory</h3>
                  <div className="bg-muted/30 rounded-xl p-4 font-mono text-xs text-green-400 mb-3">
                    <p className="text-muted-foreground mb-2"># Recommended folder structure</p>
                    <p>ROMs/</p>
                    <p>  arcade/           ← all .zip ROM files here</p>
                    <p>    neogeo.zip      ← BIOS ROMs in same folder</p>
                    <p>    sf2.zip</p>
                    <p>    sf2ce.zip       ← clone of sf2</p>
                    <p>    mktrio/</p>
                    <p>      mktrio.chd    ← CHD in subfolder named after game</p>
                  </div>
                  <p className="text-sm text-muted-foreground">In RetroArch, go to <strong className="text-white">Settings → Directory → File Browser</strong> and point it to your arcade ROM folder.</p>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Step 3: Load a Game</h3>
                  <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li><strong className="text-white">Main Menu → Load Content</strong> → navigate to your arcade ROM folder</li>
                    <li>Select a <code className="bg-muted px-1 rounded text-xs">.zip</code> file</li>
                    <li>When prompted to select a core, choose your MAME core</li>
                    <li>To make this core the default for arcade ROMs: after loading, go to <strong className="text-white">Quick Menu → Core Options → Save Content Directory Core Override</strong></li>
                  </ol>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-3">Step 4: Add to Playlist (LaunchBox / BigBox)</h3>
                  <p className="text-sm text-muted-foreground mb-3">For arcade cabinet use, you'll want your games in a playlist for the frontend to display. In RetroArch:</p>
                  <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Go to <strong className="text-white">Import Content → Scan Directory</strong></li>
                    <li>Point it to your arcade ROM folder</li>
                    <li>RetroArch creates an <code className="bg-muted px-1 rounded text-xs">Arcade.lpl</code> playlist automatically</li>
                    <li>In LaunchBox, add RetroArch as an emulator and point it to the MAME core for arcade games</li>
                  </ol>
                </div>
              </div>

              {/* Video: MAME 2003 Plus Configuration Guide */}
              <div className="rounded-xl overflow-hidden border border-border mt-6">
                <div className="bg-muted/50 px-4 py-2 flex items-center gap-2">
                  <span className="text-red-500 text-lg">▶</span>
                  <span className="text-sm font-semibold text-white">RetroArch MAME 2003 Plus Configuration Guide</span>
                  <span className="text-xs text-muted-foreground ml-auto">Core options deep-dive</span>
                </div>
                <p className="text-sm text-muted-foreground px-4 pt-3 pb-2">Detailed walkthrough of MAME 2003-Plus core options inside RetroArch — covers controller support, core-specific settings, and configuration that goes beyond the basic setup.</p>
                <div className="relative" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/7vDLn5SKi1g"
                    title="RetroArch MAME 2003 Plus Configuration Guide"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Controller Mapping */}
            <section id="controller-mapping">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Controller Mapping</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                RetroArch uses a universal controller abstraction called <strong className="text-white">RetroPad</strong>. All arcade inputs are mapped through RetroPad first, then the MAME core translates RetroPad buttons to arcade inputs. This two-layer system is different from standalone MAME's direct input mapping.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-card border border-border rounded-xl p-4">
                  <h3 className="text-base font-bold text-white mb-3">Standard 6-Button Arcade Panel</h3>
                  <div className="space-y-2 text-sm">
                    {[
                      { arcade: "Button 1 (LP)", retropad: "B (South)" },
                      { arcade: "Button 2 (MP)", retropad: "A (East)" },
                      { arcade: "Button 3 (HP)", retropad: "Y (West)" },
                      { arcade: "Button 4 (LK)", retropad: "X (North)" },
                      { arcade: "Button 5 (MK)", retropad: "L (L1)" },
                      { arcade: "Button 6 (HK)", retropad: "R (R1)" },
                      { arcade: "Start", retropad: "Start" },
                      { arcade: "Coin / Select", retropad: "Select" },
                    ].map((m) => (
                      <div key={m.arcade} className="flex justify-between items-center">
                        <span className="text-muted-foreground">{m.arcade}</span>
                        <span className="text-xs font-mono bg-muted px-2 py-0.5 rounded text-purple-300">{m.retropad}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                  <h3 className="text-base font-bold text-white mb-3">Mapping Workflow</h3>
                  <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Connect your arcade panel encoder (I-PAC, Zero Delay, Brook UFB) — it registers as an XInput or DInput device</li>
                    <li>In RetroArch: <strong className="text-white">Settings → Input → Port 1 Controls</strong></li>
                    <li>Map each physical button to the corresponding RetroPad button</li>
                    <li>Save: <strong className="text-white">Quick Menu → Controls → Save Core Remap File</strong> (applies to all arcade games)</li>
                    <li>For game-specific overrides: <strong className="text-white">Save Game Remap File</strong> instead</li>
                  </ol>
                  <div className="mt-3 p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <p className="text-xs text-yellow-400"><strong>Tip:</strong> Map your encoder in the encoder's own software first (e.g., WinIPAC for I-PAC), then map in RetroArch. This gives you two layers of remapping flexibility.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Shaders & Overlays */}
            <section id="shaders-overlays">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Shaders & Overlays</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                One of the main reasons to use MAME via RetroArch over standalone is access to RetroArch's shader pipeline. CRT shaders simulate the scanline and phosphor glow of original arcade monitors, which significantly improves the visual authenticity of low-resolution arcade games on modern displays.
              </p>
              <div className="space-y-4 mb-6">
                <div className="bg-card border border-border rounded-xl p-4">
                  <h3 className="text-base font-bold text-white mb-3">Recommended CRT Shaders for Arcade</h3>
                  <div className="space-y-3">
                    {[
                      { name: "CRT-Geom", path: "shaders/crt/crt-geom.glslp", desc: "Classic CRT simulation with curvature and scanlines. The standard starting point for arcade CRT emulation. Moderate performance cost.", best: "General arcade" },
                      { name: "CRT-Royale", path: "shaders/crt/crt-royale.slangp", desc: "High-quality multi-pass CRT shader with accurate phosphor simulation, bloom, and halation. Requires a capable GPU.", best: "High-end builds" },
                      { name: "CRT-Easymode", path: "shaders/crt/crt-easymode.glslp", desc: "Lightweight CRT shader with good scanline quality. Best for lower-spec hardware where CRT-Geom is too heavy.", best: "Low-spec / Pi" },
                      { name: "Mega Bezel", path: "shaders/bezel/Mega_Bezel/", desc: "Full cabinet bezel overlay + CRT simulation in one shader pack. Creates a complete arcade monitor-in-cabinet look.", best: "Showcase cabinets" },
                    ].map((s) => (
                      <div key={s.name} className="flex items-start gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-semibold text-purple-400">{s.name}</span>
                            <span className="text-xs px-2 py-0.5 bg-muted rounded text-muted-foreground">{s.best}</span>
                          </div>
                          <p className="text-xs text-muted-foreground">{s.desc}</p>
                          <code className="text-xs text-slate-500">{s.path}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                    <p className="text-xs text-muted-foreground"><strong className="text-purple-400">How to apply:</strong> Load a game → Quick Menu → Shaders → Load Shader Preset → navigate to your shader → Apply Shader. To make it permanent: Save Shader Preset As → Core Preset (applies to all arcade games) or Game Preset (game-specific).</p>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                  <h3 className="text-base font-bold text-white mb-3">Bezels & Overlays</h3>
                  <p className="text-sm text-muted-foreground mb-3">Overlays add artwork borders around the game image, simulating the cabinet bezel artwork. For arcade cabinets with a monitor that's smaller than the screen area, overlays fill the unused screen space with game-appropriate artwork.</p>
                  <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                    <li>Download arcade bezel packs from the Libretro forums or Orionsangel's overlay pack</li>
                    <li>Place <code className="bg-muted px-1 rounded text-xs">.cfg</code> and <code className="bg-muted px-1 rounded text-xs">.png</code> files in <code className="bg-muted px-1 rounded text-xs">RetroArch/overlays/arcade/</code></li>
                    <li>Quick Menu → On-Screen Overlay → Overlay Preset → select your overlay file</li>
                    <li>Save as Game Overlay to apply per-game, or Core Overlay for all arcade games</li>
                  </ol>
                </div>
              </div>

              {/* Video: Setting up MAME with RetroArch + Mega Bezels */}
              <div className="rounded-xl overflow-hidden border border-border">
                <div className="bg-muted/50 px-4 py-2 flex items-center gap-2">
                  <span className="text-red-500 text-lg">▶</span>
                  <span className="text-sm font-semibold text-white">Setting Up MAME with RetroArch Emulation + Mega Bezels</span>
                  <span className="text-xs text-muted-foreground ml-auto">MAME 2016 core + bezel setup</span>
                </div>
                <p className="text-sm text-muted-foreground px-4 pt-3 pb-2">Full walkthrough of MAME 2016 core setup in RetroArch including Mega Bezel shader installation — shows exactly how the shader + overlay pipeline works for arcade cabinet displays.</p>
                <div className="relative" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/lvXMaLzjwFI"
                    title="Setting up MAME with RetroArch Emulation"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Overrides */}
            <section id="overrides">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Core & Game Overrides</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                RetroArch's override system is the equivalent of standalone MAME's <code className="bg-muted px-1 rounded text-xs">mame.ini</code> hierarchy. Overrides let you save different settings at different levels — global, per-core, per-content-directory, or per-game — without affecting other systems.
              </p>
              <div className="bg-muted/30 rounded-xl p-4 font-mono text-xs mb-6">
                <p className="text-muted-foreground mb-2"># RetroArch override hierarchy (highest priority wins)</p>
                <p className="text-purple-300">Game Override          ← [gamename].cfg  (highest priority)</p>
                <p className="text-cyan-300">Content Dir Override   ← [foldername].cfg</p>
                <p className="text-yellow-300">Core Override          ← [corename].cfg</p>
                <p className="text-slate-400">Global Config          ← retroarch.cfg   (lowest priority)</p>
              </div>
              <div className="space-y-3 mb-4">
                {[
                  { action: "Save Core Override", path: "Quick Menu → Overrides → Save Core Overrides", use: "Settings that should apply to all MAME games (e.g., your controller mapping, shader preset)" },
                  { action: "Save Content Dir Override", path: "Quick Menu → Overrides → Save Content Directory Overrides", use: "Settings for a specific ROM folder (e.g., a dedicated Neo Geo folder with different aspect ratio)" },
                  { action: "Save Game Override", path: "Quick Menu → Overrides → Save Game Overrides", use: "Per-game settings (e.g., a specific game needs a different shader or aspect ratio)" },
                ].map((o) => (
                  <div key={o.action} className="bg-card border border-border rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <div>
                        <p className="text-sm font-semibold text-white mb-1">{o.action}</p>
                        <p className="text-xs font-mono text-purple-300 mb-2">{o.path}</p>
                        <p className="text-sm text-muted-foreground">{o.use}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Arcade Cabinet Setup */}
            <section id="arcade-cabinet">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Arcade Cabinet Setup</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white">Kiosk Mode Configuration</h3>
                  <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-purple-400 mb-1">Hide RetroArch UI</p>
                      <p className="text-sm text-muted-foreground">In <code className="bg-muted px-1 rounded text-xs">retroarch.cfg</code>, set <code className="bg-muted px-1 rounded text-xs">menu_driver = "rgui"</code> and configure <code className="bg-muted px-1 rounded text-xs">pause_nonactive = "false"</code>. For full kiosk lockdown, use RetroArch's built-in Kiosk Mode: <strong className="text-white">Settings → User Interface → Kiosk Mode</strong>.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-purple-400 mb-1">LaunchBox / BigBox Integration</p>
                      <p className="text-sm text-muted-foreground">Add RetroArch as an emulator in LaunchBox. Set the command line to: <code className="bg-muted px-1 rounded text-xs">retroarch.exe -L cores\mame2003_plus_libretro.dll "%ROM%"</code>. BigBox handles the frontend — RetroArch launches games directly without showing its menu.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-purple-400 mb-1">Fullscreen Autostart</p>
                      <p className="text-sm text-muted-foreground">Set <code className="bg-muted px-1 rounded text-xs">video_fullscreen = "true"</code> in <code className="bg-muted px-1 rounded text-xs">retroarch.cfg</code>. Combine with Windows startup scripts to launch BigBox on boot for a true kiosk experience.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white">G&G Arcade Cabinet Notes</h3>
                  <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-purple-400 mb-1">Pre-Configured Setup</p>
                      <p className="text-sm text-muted-foreground">All G&G Arcade cabinets ship with RetroArch pre-configured with MAME 2003-Plus and FBNeo cores, optimized core options, CRT shader presets, and arcade panel controller mappings already in place.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-purple-400 mb-1">Arcade Assistant Integration</p>
                      <p className="text-sm text-muted-foreground">The Arcade Assistant AI can answer questions about MAME core selection, ROM compatibility, and controller mapping in real time — accessible directly from the cabinet's interface.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-purple-400 mb-1">Vertical Game Rotation</p>
                      <p className="text-sm text-muted-foreground">For vertical arcade games (Galaga, Pac-Man, Donkey Kong), use RetroArch's <strong className="text-white">Quick Menu → Video → Rotation</strong> to rotate 90°. Save as a Game Override so only that game rotates.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Troubleshooting</h2>
              <div className="space-y-4">
                {[
                  {
                    problem: "Game fails to load / \"No game\" error",
                    cause: "Wrong ROM set version for the core",
                    fix: "Verify your ROM set matches the core version. MAME 2003-Plus requires MAME 0.78-based ROMs. Use a ROM set auditing tool (CLRMamePro, RomVault) to verify against the core's DAT file.",
                    severity: "critical",
                  },
                  {
                    problem: "Game loads but shows missing ROMs",
                    cause: "Missing parent ROM or BIOS file",
                    fix: "Ensure the parent ROM is present in the same directory as the clone. BIOS files (neogeo.zip, pgm.zip, etc.) must also be in the ROM directory, not a separate BIOS folder.",
                    severity: "critical",
                  },
                  {
                    problem: "Controls not working in game",
                    cause: "RetroPad mapping not saved, or encoder not recognized",
                    fix: "Go to Settings → Input → Port 1 Controls and remap. Ensure your encoder is connected before launching RetroArch. Save the remap file via Quick Menu → Controls → Save Core Remap File.",
                    severity: "high",
                  },
                  {
                    problem: "Black screen after loading game",
                    cause: "Video driver incompatibility or shader crash",
                    fix: "Disable shaders first (Quick Menu → Shaders → Unload). If the game loads without shaders, the shader is the issue. Try a different video driver: Settings → Drivers → Video (try d3d11, d3d12, or vulkan).",
                    severity: "high",
                  },
                  {
                    problem: "Game runs too slow",
                    cause: "Core too heavy for hardware, or shader overhead",
                    fix: "Switch to a lighter core (MAME 2003-Plus instead of MAME 2016/current). Disable or simplify shaders. Check Settings → Frame Throttle → Fast-Forward Rate is not accidentally enabled.",
                    severity: "medium",
                  },
                  {
                    problem: "Vertical game not rotating",
                    cause: "Rotation not set or not saved as override",
                    fix: "Quick Menu → Video → Rotation → 90°. Then Quick Menu → Overrides → Save Game Overrides. The rotation must be saved as a game override or it resets on next load.",
                    severity: "medium",
                  },
                ].map((item) => (
                  <div key={item.problem} className={`border rounded-xl p-4 ${
                    item.severity === "critical" ? "bg-red-500/10 border-red-500/30" :
                    item.severity === "high" ? "bg-yellow-500/10 border-yellow-500/30" :
                    "bg-blue-500/10 border-blue-500/30"
                  }`}>
                    <div className="flex items-start gap-3">
                      <span className={`text-xs px-2 py-0.5 rounded font-bold flex-shrink-0 mt-0.5 ${
                        item.severity === "critical" ? "bg-red-500/20 text-red-400" :
                        item.severity === "high" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-blue-500/20 text-blue-400"
                      }`}>{item.severity.toUpperCase()}</span>
                      <div>
                        <p className="text-sm font-semibold text-white mb-1">{item.problem}</p>
                        <p className="text-xs text-muted-foreground mb-2"><strong className="text-slate-400">Cause:</strong> {item.cause}</p>
                        <p className="text-sm text-muted-foreground"><strong className="text-white">Fix:</strong> {item.fix}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Standalone vs RetroArch */}
            <section id="standalone-vs-retroarch">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Standalone MAME vs MAME via RetroArch</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Both approaches run MAME games, but they serve different use cases. Here's a direct comparison to help you decide which is right for your build.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border mb-4">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left p-3 font-semibold text-muted-foreground">Feature</th>
                      <th className="text-left p-3 font-semibold text-purple-400">MAME via RetroArch</th>
                      <th className="text-left p-3 font-semibold text-cyan-400">Standalone MAME</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { feature: "ROM set required", ra: "Core-specific (e.g., 0.78)", sa: "Latest MAME" },
                      { feature: "Shader pipeline", ra: "✓ Full RetroArch shaders", sa: "Limited (HLSL/BGFX)" },
                      { feature: "Overlay / bezels", ra: "✓ Native overlay system", sa: "Artwork packs only" },
                      { feature: "RetroAchievements", ra: "✓ (2003-Plus, FBNeo)", sa: "✗ Not supported" },
                      { feature: "Multi-system frontend", ra: "✓ One frontend for all systems", sa: "✗ MAME only" },
                      { feature: "Game compatibility", ra: "Core-limited (~4K–30K games)", sa: "32,000+ games" },
                      { feature: "Configuration method", ra: "RetroArch menus + .cfg files", sa: "mame.ini hierarchy" },
                      { feature: "Hardware accuracy", ra: "Good (frozen core version)", sa: "Best (always current)" },
                      { feature: "Vertical game rotation", ra: "Quick Menu → Video", sa: "mame.ini / vertical.ini" },
                      { feature: "Best for", ra: "Multi-system cabinets, achievements", sa: "Dedicated MAME cabinets, preservation" },
                    ].map((r, i) => (
                      <tr key={r.feature} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                        <td className="p-3 font-medium text-white">{r.feature}</td>
                        <td className="p-3 text-muted-foreground">{r.ra}</td>
                        <td className="p-3 text-muted-foreground">{r.sa}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4">
                  <p className="text-sm font-bold text-purple-400 mb-2">Choose MAME via RetroArch if…</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• You're already using RetroArch for other systems</li>
                    <li>• You want CRT shaders and bezel overlays</li>
                    <li>• You want RetroAchievements support</li>
                    <li>• Your cabinet covers multiple platforms (PS1, SNES, N64, Arcade)</li>
                    <li>• You prefer a unified menu system</li>
                  </ul>
                </div>
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-xl p-4">
                  <p className="text-sm font-bold text-cyan-400 mb-2">Choose Standalone MAME if…</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Your cabinet is dedicated to arcade games only</li>
                    <li>• You need the latest MAME ROM set (32,000+ games)</li>
                    <li>• You need maximum hardware accuracy</li>
                    <li>• You want the full mame.ini configuration hierarchy</li>
                    <li>• You're running GroovyMAME on a CRT monitor</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Legal */}
            <section id="legal">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Legal Compliance</h2>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
                <p className="text-sm font-bold text-yellow-400 mb-3">⚠️ Legal Notice</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>RetroArch and all MAME libretro cores are free, open-source software. Using them is legal. However, playing games requires legally obtained ROM files.</p>
                  <p><strong className="text-white">You must own the original arcade PCB</strong> of any game you emulate. Downloading ROM files from the internet for games you do not own is copyright infringement in most jurisdictions.</p>
                  <p>G&G Arcade does not provide, link to, or endorse ROM or BIOS file downloads. This guide covers configuration of legally obtained software only.</p>
                </div>
              </div>
            </section>

            {/* Cross-links */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Explore More Emulator Guides</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { href: "/emulation-guides/mame", label: "Standalone MAME", sub: "Full mame.ini · 32K+ games", color: "purple" },
                  { href: "/emulation-guides/retroarch", label: "RetroArch", sub: "Multi-system frontend", color: "cyan" },
                  { href: "/emulation-guides/teknoparrot", label: "TeknoParrot", sub: "Modern Arcade", color: "red" },
                  { href: "/emulation-guides/flycast", label: "Flycast", sub: "Dreamcast / NAOMI", color: "orange" },
                  { href: "/emulation-guides/dolphin", label: "Dolphin", sub: "GameCube / Wii", color: "purple" },
                  { href: "/emulation-guides/pcsx2", label: "PCSX2", sub: "PlayStation 2", color: "blue" },
                ].map(({ href, label, sub, color }) => (
                  <Link key={href} href={href}>
                    <div className={`bg-card border border-border hover:border-${color}-500/50 rounded-xl p-4 cursor-pointer transition-all hover:bg-muted/30`}>
                      <p className="font-bold text-white text-sm">{label}</p>
                      <p className="text-xs text-muted-foreground">{sub}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}
