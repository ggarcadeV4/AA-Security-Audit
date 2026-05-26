import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/xenia-logo_d3c7a204.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "choosing-branch", label: "Choosing Your Branch" },
  { id: "hardware-requirements", label: "Hardware Requirements" },
  { id: "game-formats", label: "Game Formats" },
  { id: "configuration", label: "Configuration File" },
  { id: "resolution-patches", label: "Resolution & Patches" },
  { id: "arcade-cabinet", label: "Arcade Cabinet Setup" },
  { id: "top-titles", label: "Top Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal Compliance" },
];

const topTitles = [
  { title: "Halo 3", genre: "FPS", notes: "Iconic multiplayer, runs well on Canary" },
  { title: "Halo: Reach", genre: "FPS", notes: "Best Halo campaign, excellent compatibility" },
  { title: "Fable II", genre: "RPG", notes: "Requires d3d12_readback_resolve = true" },
  { title: "Fable III", genre: "RPG", notes: "Strong compatibility on Canary" },
  { title: "Red Dead Redemption", genre: "Action", notes: "Playable with patches applied" },
  { title: "Gears of War", genre: "TPS", notes: "Solid performance on D3D12" },
  { title: "Gears of War 2", genre: "TPS", notes: "Good compatibility, minor glitches" },
  { title: "Jet Set Radio HD", genre: "Action", notes: "Excellent performance, vibrant visuals" },
  { title: "Banjo-Kazooie: N&B", genre: "Platformer", notes: "Great compatibility" },
  { title: "Sonic Generations", genre: "Platformer", notes: "Runs well, popular title" },
  { title: "Burnout Paradise", genre: "Racing", notes: "Use mount_cache = true" },
  { title: "Forza Motorsport 4", genre: "Racing", notes: "Strong compatibility" },
  { title: "Dead Rising", genre: "Action", notes: "Playable with minor issues" },
  { title: "Skate 3", genre: "Sports", notes: "Popular, good compatibility" },
  { title: "Chromehounds", genre: "Mech", notes: "Online via Xenia Netplay fork only" },
];

export default function XeniaGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const articleRef = useRef<HTMLDivElement>(null);

  // Search highlight effect
  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    // Remove existing highlights
    article.querySelectorAll("mark.search-highlight").forEach((el) => {
      const parent = el.parentNode;
      if (parent) {
        parent.replaceChild(document.createTextNode(el.textContent || ""), el);
        parent.normalize();
      }
    });

    if (searchQuery.length < 2) {
      setMatchCount(0);
      return;
    }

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
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // JSON-LD Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Xenia Xbox 360 Emulator: Complete Setup & Configuration Guide",
    description:
      "The definitive guide to setting up Xenia for Xbox 360 emulation. Covers branch selection, AVX requirements, D3D12 vs Vulkan, .toml configuration, resolution scaling, patches, and troubleshooting.",
    author: { "@type": "Organization", name: "G&G Arcade" },
    publisher: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
    keywords: "Xenia, Xbox 360 emulator, Xenia Canary, Xenia setup, Xbox 360 emulation, Xenia configuration",
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-green-950 to-black border-b border-green-900/40">
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #22c55e 0%, transparent 50%), radial-gradient(circle at 80% 20%, #16a34a 0%, transparent 40%)" }} />
        <div className="container py-12 relative z-10">
          <Link href="/emulation-guides">
            <button className="mb-6 text-sm text-green-400 hover:text-green-300 flex items-center gap-2 transition-colors">
              ← Back to All Guides
            </button>
          </Link>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-2xl flex items-center justify-center"
                style={{ background: "rgba(34,197,94,0.15)", boxShadow: "0 0 40px rgba(34,197,94,0.3)" }}>
                <img src={LOGO_URL} alt="Xenia Xbox 360 Emulator Logo" className="w-24 h-24 object-contain" />
              </div>
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center gap-3 justify-center md:justify-start mb-3">
                <span className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full text-green-400 text-xs font-semibold uppercase tracking-wider">Xbox 360</span>
                <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded-full text-yellow-400 text-xs font-semibold uppercase tracking-wider">Experimental</span>
                <span className="px-3 py-1 bg-blue-500/20 border border-blue-500/40 rounded-full text-blue-400 text-xs font-semibold uppercase tracking-wider">Free & Open Source</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-3 text-white">Xenia</h1>
              <p className="text-xl text-green-400 font-semibold mb-2">Xbox 360 Research Emulator</p>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                The definitive guide to Xenia — the leading Xbox 360 emulator. Learn branch selection, hardware requirements, configuration tuning, and advanced troubleshooting for the best Xbox 360 emulation experience.
              </p>
              {/* Quick Facts Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-6">
                {[
                  { label: "Platform", value: "Xbox 360" },
                  { label: "Branch", value: "Xenia Canary" },
                  { label: "API", value: "D3D12 / Vulkan" },
                  { label: "CPU Req.", value: "AVX / AVX2" },
                  { label: "Frontend", value: "LaunchBox / BigBox" },
                  { label: "OS", value: "Windows 10/11" },
                  { label: "ROM Format", value: ".iso / .xex" },
                  { label: "License", value: "BSD 3-Clause" },
                ].map((f) => (
                  <div key={f.label} className="bg-white/5 border border-green-900/20 rounded-lg p-3">
                    <div className="text-xs text-slate-500 mb-1">{f.label}</div>
                    <div className="text-sm font-semibold text-green-400">{f.value}</div>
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
                    placeholder="Search Xenia topics..."
                    className="w-full pl-9 pr-3 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-green-500/50"
                  />
                </div>
                {searchQuery.length >= 2 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    {matchCount > 0 ? <span className="text-green-400">{matchCount} match{matchCount !== 1 ? "es" : ""} found</span> : <span className="text-red-400">No matches found</span>}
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
                          ? "bg-green-500/20 text-green-400 font-semibold"
                          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Quick Stats */}
              <div className="bg-card border border-border rounded-xl p-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">Quick Facts</h3>
                <div className="space-y-2 text-sm">
                  {[
                    { label: "Platform", value: "Xbox 360" },
                    { label: "Best Branch", value: "Xenia Canary" },
                    { label: "API", value: "D3D12 / Vulkan" },
                    { label: "CPU Req.", value: "AVX / AVX2" },
                    { label: "OS", value: "Windows 10/11" },
                    { label: "License", value: "BSD 3-Clause" },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between">
                      <span className="text-muted-foreground">{label}</span>
                      <span className="font-semibold text-green-400">{value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-green-900/40 to-black border border-green-700/40 rounded-xl p-4 text-center">
                <p className="text-sm font-semibold text-white mb-1">Want It Pre-Configured?</p>
                <p className="text-xs text-muted-foreground mb-3">G&G Arcade cabinets ship with Xenia Canary fully tuned.</p>
                <Link href="/configure">
                  <button className="w-full py-2 bg-green-500 hover:bg-green-400 text-black font-bold rounded-lg text-sm transition-all">
                    Build Your Cabinet
                  </button>
                </Link>
              </div>
            </div>
          </aside>

          {/* Article */}
          <article ref={articleRef} className="flex-1 min-w-0 space-y-10 text-foreground">

            {/* Overview */}
            <section id="overview">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xenia is the leading open-source Xbox 360 emulator, and it is important to understand what it actually is before diving into setup: <strong className="text-foreground">Xenia is an experimental research project</strong>, not a polished consumer product. It uses High-Level Emulation (HLE) to translate the Xbox 360's PowerPC architecture to modern x86-64 systems — a fundamentally complex translation that means compatibility varies significantly by title.
              </p>
              <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-5 mb-4">
                <p className="text-sm font-bold text-green-400 mb-1">If You Only Remember One Thing</p>
                <p className="text-sm text-muted-foreground">
                  Always use <strong className="text-white">Xenia Canary</strong> (not Xenia Master) for gaming. Canary includes performance optimizations, game patches, and resolution scaling that Master lacks. The official download is at <strong className="text-white">github.com/xenia-canary/xenia-canary</strong>.
                </p>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                With over 2,000 compatible titles and active development, Xenia brings the Xbox 360's legendary library — Halo, Fable, Gears of War, Red Dead Redemption — to modern hardware. For arcade cabinet builds, it opens up a generation of titles that were previously console-exclusive.
              </p>
            </section>

            {/* Choosing Branch */}
            <section id="choosing-branch">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Choosing Your Branch</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xenia has three distinct builds, each serving a different purpose. Choosing the wrong one is the most common beginner mistake.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                {[
                  {
                    name: "Xenia Master",
                    badge: "Developers",
                    color: "blue",
                    desc: "The stable baseline branch. Prioritizes architectural accuracy and code cleanliness over playability. Ideal for developers studying Xbox 360 architecture, but lacks the performance optimizations gamers need.",
                    rec: false,
                  },
                  {
                    name: "Xenia Canary",
                    badge: "Recommended",
                    color: "green",
                    desc: "The experimental fork designed for performance and playability. Supports custom game patches, resolution scaling, and specific engine workarounds. This is what you want for gaming.",
                    rec: true,
                  },
                  {
                    name: "Xenia Netplay",
                    badge: "Online Play",
                    color: "purple",
                    desc: "Maintained by Adrian Cassar. Intercepts Xbox network APIs to simulate System Link and Xbox Live. The only way to play titles like Chromehounds online. Requires specific configuration.",
                    rec: false,
                  },
                ].map((b) => (
                  <div key={b.name} className={`rounded-xl p-4 border ${b.rec ? "border-green-500/50 bg-green-500/10" : "border-border bg-card"}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-white text-sm">{b.name}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        b.color === "green" ? "bg-green-500/20 text-green-400" :
                        b.color === "blue" ? "bg-blue-500/20 text-blue-400" :
                        "bg-purple-500/20 text-purple-400"
                      }`}>{b.badge}</span>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
                <p className="text-sm font-bold text-yellow-400 mb-1">⚠️ Important Note</p>
                <p className="text-sm text-muted-foreground">Xenia is not a "plug-and-play" emulator. Expect to spend time configuring it. Some titles will never run perfectly due to the fundamental complexity of PowerPC-to-x86 translation.</p>
              </div>
            </section>

            {/* Hardware Requirements */}
            <section id="hardware-requirements">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Hardware Requirements & The Graphics Pipeline</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Xenia has strict hardware dependencies — there are no software fallbacks. Understanding these requirements before setup will save significant frustration.
              </p>

              <h3 className="text-lg font-bold text-white mb-3">The AVX CPU Mandate</h3>
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-6">
                <p className="text-sm font-bold text-red-400 mb-2">Critical Requirement: AVX Support</p>
                <p className="text-sm text-muted-foreground mb-2">
                  Your CPU <strong className="text-white">must</strong> support Advanced Vector Extensions (AVX or AVX2). The Xbox 360 used a VMX128 vector unit for heavy floating-point operations. Xenia maps these instructions directly to your host CPU's AVX registers via a Just-In-Time (JIT) compiler.
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong className="text-red-400">There is no software fallback.</strong> Attempting to run Xenia on older CPUs (Pentiums, Celerons, pre-2011 processors) will result in immediate initialization failure. Check your CPU's AVX support at cpu.userbenchmark.com before proceeding.
                </p>
              </div>

              <h3 className="text-lg font-bold text-white mb-3">GPU API: Direct3D 12 vs. Vulkan</h3>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-card border border-green-500/30 rounded-xl p-4">
                  <h4 className="font-bold text-green-400 mb-2">Direct3D 12 (Primary)</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    The most mature and recommended backend. Uses Rasterizer Ordered Views (ROV) to accurately simulate the Xbox 360's 10MB embedded DRAM (eDRAM). This atomic read-modify-write ordering is critical for correct depth testing and blending. Use this on Windows.
                  </p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4">
                  <h4 className="font-bold text-blue-400 mb-2">Vulkan (Secondary)</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Best suited for Linux ecosystems via Proton/Wine. Lacks the maturity of D3D12 and is prone to driver-specific bugs — particularly on AMD hardware — resulting in missing textures or system crashes. Avoid on Windows unless D3D12 fails.
                  </p>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-3">Minimum Specifications</h3>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left p-3 font-semibold text-muted-foreground">Component</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">Minimum</th>
                      <th className="text-left p-3 font-semibold text-green-400">Recommended</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["CPU", "Quad-core with AVX support", "Intel Core i7 / AMD Ryzen 7 (AVX2)"],
                      ["RAM", "8 GB", "16 GB or more"],
                      ["GPU", "DirectX 12 capable", "NVIDIA GTX 1060 / AMD RX 580 or better"],
                      ["Storage", "SSD recommended", "NVMe SSD for faster load times"],
                      ["OS", "Windows 10 (64-bit)", "Windows 11 (64-bit)"],
                    ].map(([comp, min, rec], i) => (
                      <tr key={comp} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                        <td className="p-3 font-medium text-white">{comp}</td>
                        <td className="p-3 text-muted-foreground">{min}</td>
                        <td className="p-3 text-green-400">{rec}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Game Formats */}
            <section id="game-formats">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Game Formats & Extraction</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xenia supports several game formats. Understanding the differences helps with troubleshooting loading issues and applying mods.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mb-4">
                {[
                  { format: "ISO", desc: "Standard uncompressed disc images. The most common format. Direct drag-and-drop into Xenia." },
                  { format: "GOD", desc: "Game-on-Demand containers. Digital title format from Xbox Live Marketplace. Fully supported." },
                  { format: "XEX", desc: "Extracted Executable format. Maximum control — exposes the default.xex and individual game files. Best for bypassing container-related crashes and applying deep mods." },
                ].map(({ format, desc }) => (
                  <div key={format} className="bg-card border border-border rounded-xl p-4">
                    <h3 className="font-bold text-green-400 text-lg mb-2">{format}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4">
                <p className="text-sm font-bold text-blue-400 mb-1">💡 Pro Tip: When to Extract to XEX</p>
                <p className="text-sm text-muted-foreground">If a game crashes on load from ISO, extract it to XEX format using Xbox Backup Creator or Iso2God. This bypasses container-related loading failures and gives you direct access to the game executable.</p>
              </div>
            </section>

            {/* Configuration */}
            <section id="configuration">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Configuration File (.toml)</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xenia's behavior is controlled entirely by text-based configuration files. For Canary, this is <code className="bg-muted px-1.5 py-0.5 rounded text-green-400 text-sm">xenia-canary.config.toml</code>. Open it with any text editor — never modify it through a GUI wrapper, as these can corrupt the file.
              </p>

              {/* Video embed */}
              <div className="rounded-xl overflow-hidden border border-border mb-6">
                <div className="bg-muted/50 px-4 py-2 flex items-center gap-2">
                  <span className="text-red-500 text-lg">▶</span>
                  <span className="text-sm font-semibold text-white">Xenia Setup Guide & Best Settings</span>
                  <span className="text-xs text-muted-foreground ml-auto">TechSimplest · 69K views</span>
                </div>
                <div className="relative" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src="https://www.youtube.com/embed/em3DuFO69T8"
                    title="Xenia Xbox 360 Emulator Setup Guide"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <h3 className="text-lg font-bold text-white mb-3">Essential Parameters</h3>
              <div className="space-y-3 mb-4">
                {[
                  {
                    param: "license_mask = 1",
                    why: "Digital titles load in Trial mode by default. Setting this to 1 activates the full game. Required for any Game-on-Demand title.",
                    priority: "Critical",
                  },
                  {
                    param: "mount_cache = true",
                    why: "Emulates the console's local cache drive. Prevents crashes in racing games and other titles that rely on local cache storage. Enable this for all builds.",
                    priority: "High",
                  },
                  {
                    param: "d3d12_readback_resolve = true",
                    why: "Required for games that force the GPU to read back eDRAM data to the CPU. Fixes black character textures in Fable II. Performance-expensive — only enable when needed.",
                    priority: "Situational",
                  },
                  {
                    param: "gpu = d3d12",
                    why: "Explicitly sets the GPU backend to Direct3D 12. Recommended for all Windows users over Vulkan.",
                    priority: "Recommended",
                  },
                ].map(({ param, why, priority }) => (
                  <div key={param} className="bg-card border border-border rounded-xl p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <code className="text-green-400 font-mono text-sm bg-black/30 px-2 py-1 rounded">{param}</code>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-semibold flex-shrink-0 ${
                        priority === "Critical" ? "bg-red-500/20 text-red-400" :
                        priority === "High" ? "bg-orange-500/20 text-orange-400" :
                        priority === "Recommended" ? "bg-green-500/20 text-green-400" :
                        "bg-blue-500/20 text-blue-400"
                      }`}>{priority}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{why}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Resolution & Patches */}
            <section id="resolution-patches">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Resolution Scaling & Game Patches</h2>

              <h3 className="text-lg font-bold text-white mb-3">The Danger of Resolution Scaling</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xenia Canary allows you to force higher rendering resolutions using <code className="bg-muted px-1.5 py-0.5 rounded text-green-400 text-sm">draw_resolution_scale_x = 2</code> (for 1440p). However, this comes with significant caveats that you must understand before enabling it.
              </p>
              <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-5 mb-6">
                <p className="text-sm font-bold text-red-400 mb-2">⚠️ Resolution Scaling Warning</p>
                <p className="text-sm text-muted-foreground mb-2">
                  Scaling breaks games that rely on fixed-size memory buffers. You will frequently encounter:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li><strong className="text-white">Vertex explosions</strong> — 3D geometry corrupting and stretching across the screen</li>
                  <li><strong className="text-white">UI misalignment</strong> — menus and HUD elements rendered at wrong positions</li>
                  <li><strong className="text-white">Broken lighting engines</strong> — like the Fable II "black room" bug</li>
                </ul>
                <p className="text-sm text-muted-foreground mt-2">These are <strong className="text-white">not emulator bugs</strong> — they are inherent flaws of forcing modern scales on legacy fixed buffers. Test each game individually before committing to a resolution scale.</p>
              </div>

              <h3 className="text-lg font-bold text-white mb-3">Implementing Game Patches</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Xenia Canary supports external <code className="bg-muted px-1.5 py-0.5 rounded text-green-400 text-sm">.patch.toml</code> files that modify game memory at runtime. These patches can unlock 60FPS, fix aspect ratios, or disable heavy post-processing effects.
              </p>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4">
                <p className="text-sm font-bold text-yellow-400 mb-1">⚠️ Patch Compatibility Warning</p>
                <p className="text-sm text-muted-foreground">A patch will only work if its internal <strong className="text-white">Module Hash</strong> exactly matches the specific version or Title Update of your game. Applying a patch from a different game version will either have no effect or cause crashes. Always verify the hash before applying.</p>
              </div>
            </section>

            {/* Arcade Cabinet */}
            <section id="arcade-cabinet">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Arcade Cabinet Setup</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Running Xenia in an arcade cabinet environment requires specific configuration for kiosk operation, controller mapping, and display output.
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white">Controller Configuration</h3>
                  <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-green-400 mb-1">Sanwa Joystick / Arcade Panel</p>
                      <p className="text-sm text-muted-foreground">Xenia reads standard XInput. Connect your arcade panel encoder (Brook UFB, Zero Delay, etc.) and it will be recognized as an Xbox 360 controller automatically. Map buttons in the encoder software, not in Xenia.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400 mb-1">Racing Wheel Setup</p>
                      <p className="text-sm text-muted-foreground">For racing titles (Forza, Burnout), connect your wheel as XInput. Enable <code className="bg-muted px-1 rounded text-xs">mount_cache = true</code> to prevent cache-related crashes common in racing games.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400 mb-1">Multiplayer</p>
                      <p className="text-sm text-muted-foreground">Xenia supports up to 4 XInput controllers simultaneously. For online multiplayer, use the Xenia Netplay fork maintained by Adrian Cassar.</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white">Kiosk / Autostart</h3>
                  <div className="bg-card border border-border rounded-xl p-4 space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-green-400 mb-1">Command Line Launch</p>
                      <p className="text-sm text-muted-foreground">Xenia supports direct game launch via command line: <code className="bg-muted px-1 rounded text-xs">xenia_canary.exe "path\to\game.iso"</code>. Use this in your frontend launcher (LaunchBox, BigBox) for seamless cabinet operation.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400 mb-1">Display Configuration</p>
                      <p className="text-sm text-muted-foreground">Set <code className="bg-muted px-1 rounded text-xs">fullscreen = true</code> in the config file for kiosk mode. Xenia will launch directly into the game without the file picker UI.</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-green-400 mb-1">G&G Arcade Integration</p>
                      <p className="text-sm text-muted-foreground">All G&G Arcade cabinets ship with Xenia Canary pre-configured with optimized settings, Arcade Assistant integration, and a curated game library ready to play.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Top Titles */}
            <section id="top-titles">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Top Titles for Xenia</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The following titles represent the best combination of compatibility and playability on Xenia Canary. Compatibility is always improving — check the Xenia compatibility list at github.com/xenia-project/game-compatibility for the latest status.
              </p>
              <div className="overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-muted/50">
                      <th className="text-left p-3 font-semibold text-muted-foreground">Title</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">Genre</th>
                      <th className="text-left p-3 font-semibold text-muted-foreground">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topTitles.map((t, i) => (
                      <tr key={t.title} className={i % 2 === 0 ? "bg-background" : "bg-muted/20"}>
                        <td className="p-3 font-medium text-white">{t.title}</td>
                        <td className="p-3 text-muted-foreground">{t.genre}</td>
                        <td className="p-3 text-muted-foreground">{t.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Video: Xenia Master Setup Guide */}
            <div className="rounded-xl overflow-hidden border border-border mb-6">
              <div className="bg-muted/50 px-4 py-2 flex items-center gap-2">
                <span className="text-red-500 text-lg">▶</span>
                <span className="text-sm font-semibold text-white">EASY Xenia Master Setup Guide 2024</span>
                <span className="text-xs text-muted-foreground ml-auto">Full PC setup walkthrough</span>
              </div>
              <p className="text-sm text-muted-foreground px-4 pt-3 pb-2">Step-by-step Xenia installation, configuration file setup, game loading, and performance optimization for Xbox 360 emulation.</p>
              <div className="relative" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/sYHrSHszw4E"
                  title="EASY Xenia Master Setup Guide 2024"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Troubleshooting */}
            <section id="troubleshooting">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Troubleshooting</h2>
              <div className="space-y-4">
                {[
                  {
                    problem: "Xenia fails to launch immediately",
                    cause: "CPU does not support AVX/AVX2",
                    fix: "Check your CPU's AVX support. There is no workaround — Xenia requires AVX at the hardware level. Upgrade your CPU if necessary.",
                    severity: "critical",
                  },
                  {
                    problem: "Vertex explosions / geometry corruption",
                    cause: "Resolution scaling breaking fixed-size memory buffers",
                    fix: "Press F5 to flush the GPU cache for a temporary fix. For a permanent solution, disable resolution scaling (set draw_resolution_scale_x = 1). This is an inherent limitation, not an emulator bug.",
                    severity: "warning",
                  },
                  {
                    problem: "Black character textures (Fable II)",
                    cause: "Game forces GPU-to-CPU eDRAM readback",
                    fix: "Add d3d12_readback_resolve = true to your config file. Note this is performance-expensive and should only be enabled for affected titles.",
                    severity: "info",
                  },
                  {
                    problem: "Digital game loads in Trial mode",
                    cause: "license_mask not set",
                    fix: "Set license_mask = 1 in xenia-canary.config.toml. This activates the full game for all Game-on-Demand titles.",
                    severity: "info",
                  },
                  {
                    problem: "Racing game crashes on load",
                    cause: "Missing local cache emulation",
                    fix: "Enable mount_cache = true in the config file. Racing games frequently rely on the console's local cache drive.",
                    severity: "warning",
                  },
                  {
                    problem: "Audio desync during gameplay",
                    cause: "XMA decoder buffer management issue",
                    fix: "Tweaking apu_max_queued_frames may offer minor relief, but deep desyncs cannot be fixed superficially. This is a known limitation requiring a subsystem rewrite.",
                    severity: "info",
                  },
                  {
                    problem: "Xenia fails to launch on Linux (Proton)",
                    cause: "Corrupted Proton Prefix environment",
                    fix: "Delete the generated Proton Prefix (the virtual C: drive folder). This flushes the environment without deleting your configurations or save files.",
                    severity: "info",
                  },
                ].map(({ problem, cause, fix, severity }) => (
                  <div key={problem} className={`rounded-xl p-5 border ${
                    severity === "critical" ? "border-red-500/40 bg-red-500/10" :
                    severity === "warning" ? "border-yellow-500/40 bg-yellow-500/10" :
                    "border-border bg-card"
                  }`}>
                    <div className="flex items-start gap-3">
                      <span className="text-lg flex-shrink-0">{severity === "critical" ? "🔴" : severity === "warning" ? "🟡" : "🔵"}</span>
                      <div>
                        <h3 className="font-bold text-white mb-1">{problem}</h3>
                        <p className="text-xs text-muted-foreground mb-2"><strong>Cause:</strong> {cause}</p>
                        <p className="text-sm text-muted-foreground"><strong className="text-foreground">Fix:</strong> {fix}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Video: Xenia Canary Setup Guide */}
            <div className="rounded-xl overflow-hidden border border-border mb-6">
              <div className="bg-muted/50 px-4 py-2 flex items-center gap-2">
                <span className="text-red-500 text-lg">▶</span>
                <span className="text-sm font-semibold text-white">EASY Xenia Canary Setup Guide 2024</span>
                <span className="text-xs text-muted-foreground ml-auto">Canary branch walkthrough</span>
              </div>
              <p className="text-sm text-muted-foreground px-4 pt-3 pb-2">Dedicated guide for Xenia Canary — the recommended branch for arcade cabinets. Covers the extra steps needed for patches and per-game settings.</p>
              <div className="relative" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/29iNvjfO-Ec"
                  title="EASY Xenia Canary Setup Guide 2024"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Legal */}
            <section id="legal">
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Legal Compliance</h2>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-6">
                <p className="text-sm font-bold text-yellow-400 mb-3">⚠️ Legal Notice</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>Xenia itself is legal open-source software licensed under the BSD 3-Clause License. However, playing games requires legally obtained copies of those games.</p>
                  <p><strong className="text-white">You must own a physical copy</strong> of any Xbox 360 game you emulate. Downloading ISOs or XEX files from the internet for games you do not own is copyright infringement.</p>
                  <p>G&G Arcade does not provide, link to, or endorse ROM or game file downloads. This guide covers configuration of legally obtained software only.</p>
                </div>
              </div>
            </section>

            {/* Cross-links */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-white border-b border-border pb-2">Explore More Emulator Guides</h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { href: "/emulation-guides/pcsx2", label: "PCSX2", sub: "PlayStation 2", color: "blue" },
                  { href: "/emulation-guides/rpcs3", label: "RPCS3", sub: "PlayStation 3", color: "blue" },
                  { href: "/emulation-guides/dolphin", label: "Dolphin", sub: "GameCube / Wii", color: "purple" },
                  { href: "/emulation-guides/flycast", label: "Flycast", sub: "Dreamcast / NAOMI", color: "orange" },
                  { href: "/emulation-guides/teknoparrot", label: "TeknoParrot", sub: "Modern Arcade", color: "red" },
                  { href: "/emulation-guides/ppsspp", label: "PPSSPP", sub: "PlayStation Portable", color: "green" },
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

            {/* CTA */}
            <div className="bg-gradient-to-br from-green-900/40 via-black to-gray-900/40 border border-green-700/40 rounded-2xl p-8 text-center">
              <h2 className="text-2xl font-bold text-white mb-3">Want Xenia Pre-Configured?</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                We've configured Xenia Canary in dozens of custom arcade cabinets. Skip the setup and get a professionally built cabinet with everything tuned and ready to play.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/configure">
                  <button className="px-8 py-4 bg-green-500 hover:bg-green-400 text-black font-bold rounded-lg transition-all hover:scale-105">
                    Build Your Cabinet
                  </button>
                </Link>
                <Link href="/contact">
                  <button className="px-8 py-4 bg-transparent border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-bold rounded-lg transition-all">
                    Request Consultation
                  </button>
                </Link>
              </div>
            </div>

            {/* Back to top */}
            <div className="text-center pt-4">
              <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="text-sm text-muted-foreground hover:text-green-400 transition-colors">
                ↑ Back to Top
              </button>
            </div>

          </article>
        </div>
      </div>
    </div>
  );
}
