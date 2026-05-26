import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { Search, ChevronRight, ExternalLink, AlertTriangle, CheckCircle, Info, Gamepad2, Monitor, Cpu, Zap, Wifi, Settings } from "lucide-react";

const CEMU_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/CEMUClearLogo._7e5c42fc.png";

const tocSections = [
  { id: "architecture", label: "System Architecture & Hardware" },
  { id: "installation", label: "Installation & mlc01 Setup" },
  { id: "layer-precedence", label: "Layer Precedence: Globals, Profiles & Graphic Packs" },
  { id: "input", label: "Input & Controller Architecture" },
  { id: "shaders", label: "Demystifying Shaders: Stutter vs. Pop-in" },
  { id: "diagnostics", label: "Advanced Diagnostics & Edge Cases" },
  { id: "pretendo", label: "Networked Services: Pretendo Integration" },
  { id: "top-titles", label: "Top Wii U Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
];

const topTitles = [
  { title: "The Legend of Zelda: Breath of the Wild", genre: "Action-Adventure", notes: "Flagship title — use FPS++ graphic pack for 60fps" },
  { title: "Super Mario 3D World", genre: "Platformer", notes: "Update to Cemu 2.4 to fix level-end crash bug" },
  { title: "Mario Kart 8", genre: "Racing", notes: "Excellent performance; high-res graphic packs available" },
  { title: "Splatoon", genre: "Shooter", notes: "Pretendo Network for online play; gyro via SDL2" },
  { title: "Xenoblade Chronicles X", genre: "JRPG", notes: "Use Cemu 2.3+ to avoid AMD polygon corruption" },
  { title: "Super Smash Bros. for Wii U", genre: "Fighting", notes: "Arcade stick / Sanwa joystick compatible via XInput" },
  { title: "Donkey Kong Country: Tropical Freeze", genre: "Platformer", notes: "Runs near-perfectly; great for casual arcade play" },
  { title: "Bayonetta 2", genre: "Action", notes: "Excellent performance; arcade button layout ideal" },
  { title: "Pikmin 3", genre: "Strategy", notes: "Stable; pointer controls via mouse or motion" },
  { title: "New Super Mario Bros. U", genre: "Platformer", notes: "Ideal for multiplayer arcade cabinet setups" },
  { title: "Captain Toad: Treasure Tracker", genre: "Puzzle", notes: "Runs flawlessly; great for all ages" },
  { title: "Hyrule Warriors", genre: "Hack-and-Slash", notes: "Arcade button layout ideal; good performance" },
  { title: "Wind Waker HD", genre: "Action-Adventure", notes: "Gorgeous HD remaster; stable at 60fps with graphic packs" },
  { title: "Twilight Princess HD", genre: "Action-Adventure", notes: "Excellent performance; Vulkan recommended" },
  { title: "Yoshi's Woolly World", genre: "Platformer", notes: "Charming co-op title; runs excellently" },
];

export default function CemuGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("architecture");
  const articleRef = useRef<HTMLDivElement>(null);

  // Highlight search terms
  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;
    const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
    const textNodes: Text[] = [];
    let node;
    while ((node = walker.nextNode())) textNodes.push(node as Text);

    // Remove old highlights
    article.querySelectorAll("mark.search-hl").forEach(m => {
      const parent = m.parentNode;
      if (parent) { parent.replaceChild(document.createTextNode(m.textContent || ""), m); parent.normalize(); }
    });

    if (searchQuery.trim().length < 2) return;
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    textNodes.forEach(tn => {
      if (!tn.textContent || !regex.test(tn.textContent)) return;
      regex.lastIndex = 0;
      const span = document.createElement("span");
      span.innerHTML = tn.textContent.replace(regex, '<mark class="search-hl bg-yellow-400/40 text-yellow-200 rounded px-0.5">$1</mark>');
      tn.parentNode?.replaceChild(span, tn);
    });
  }, [searchQuery]);

  // Track active section on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => { if (entry.isIntersecting) setActiveSection(entry.target.id); });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    tocSections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const matchCount = searchQuery.trim().length >= 2
    ? (articleRef.current?.querySelectorAll("mark.search-hl").length ?? 0)
    : 0;

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": "Cemu Wii U Emulator: The Definitive Setup and Optimization Guide",
    "description": "Complete guide for setting up and optimizing Cemu, the premier Wii U emulator. Covers mlc01 directory structure, Vulkan configuration, graphic packs, FPS++, shader caches, SDL2 input, and Pretendo Network integration.",
    "author": { "@type": "Organization", "name": "G&G Arcade" },
    "publisher": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
    "keywords": "Cemu, Wii U emulator, Breath of the Wild emulation, Cemu setup guide, FPS++, graphic packs, mlc01, Vulkan, shader cache, Pretendo Network",
    "articleSection": "Emulation Guides"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-background/95">
      <ReadingProgressBar />
      <Navigation />

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="relative overflow-hidden border-b border-border/50" style={{ background: "linear-gradient(135deg, #0a0a1a 0%, #0d1a2e 50%, #0a1520 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 50%, #00bcd4 0%, transparent 60%), radial-gradient(circle at 70% 50%, #0097a7 0%, transparent 60%)" }} />
        <div className="container max-w-6xl mx-auto px-6 py-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="w-32 h-32 flex items-center justify-center flex-shrink-0" style={{ filter: "drop-shadow(0 0 20px rgba(0,188,212,0.6))" }}>
              <img src={CEMU_LOGO} alt="Cemu logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold border" style={{ background: "rgba(0,188,212,0.15)", borderColor: "rgba(0,188,212,0.4)", color: "#00bcd4" }}>Nintendo · Wii U</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold border" style={{ background: "rgba(34,197,94,0.15)", borderColor: "rgba(34,197,94,0.4)", color: "#22c55e" }}>● Active Development</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black mb-4" style={{ background: "linear-gradient(135deg, #00bcd4, #0097a7, #4dd0e1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                Cemu
              </h1>
              <p className="text-xl text-muted-foreground mb-2">The Premier Wii U Emulator</p>
              <p className="text-muted-foreground max-w-2xl">
                A sophisticated JIT recompiler bridging the Wii U's PowerPC Espresso architecture to modern x86-64 hardware. Run Breath of the Wild at 60fps, Mario Kart 8, Splatoon, and 700+ Wii U titles with near-perfect accuracy.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-6 py-8">
        <div className="flex gap-8">

          {/* Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-6 space-y-4">
              {/* Search */}
              <div className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.05)" }}>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#00bcd4" }}>Search This Guide</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search Cemu topics..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm bg-background/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
                  />
                </div>
                {searchQuery.trim().length >= 2 && (
                  <p className="text-xs text-muted-foreground mt-2">{matchCount} matches found</p>
                )}
              </div>

              {/* TOC */}
              <div className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.03)" }}>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#00bcd4" }}>Table of Contents</h3>
                <nav className="space-y-1">
                  {tocSections.map(s => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className={`flex items-center gap-2 text-xs py-1.5 px-2 rounded transition-all ${activeSection === s.id ? "text-cyan-400 bg-cyan-400/10" : "text-muted-foreground hover:text-foreground hover:bg-card/50"}`}
                    >
                      <ChevronRight className="w-3 h-3 flex-shrink-0" />
                      {s.label}
                    </a>
                  ))}
                </nav>
              </div>

              {/* Quick Facts */}
              <div className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.03)" }}>
                <h3 className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#00bcd4" }}>Quick Facts</h3>
                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex justify-between"><span>Platform</span><span className="text-foreground font-medium">Nintendo Wii U</span></div>
                  <div className="flex justify-between"><span>GPU API</span><span className="text-foreground font-medium">Vulkan (preferred)</span></div>
                  <div className="flex justify-between"><span>Min RAM</span><span className="text-foreground font-medium">8 GB (practical)</span></div>
                  <div className="flex justify-between"><span>CPU Priority</span><span className="text-foreground font-medium">Single-core speed</span></div>
                  <div className="flex justify-between"><span>Game Format</span><span className="text-foreground font-medium">.wua (modern)</span></div>
                  <div className="flex justify-between"><span>Online</span><span className="text-foreground font-medium">Pretendo Network</span></div>
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-xl border p-4 text-center" style={{ background: "linear-gradient(135deg, rgba(0,188,212,0.1), rgba(0,151,167,0.05))", borderColor: "rgba(0,188,212,0.3)" }}>
                <Gamepad2 className="w-8 h-8 mx-auto mb-2" style={{ color: "#00bcd4" }} />
                <p className="text-xs text-muted-foreground mb-3">Want Cemu pre-configured on your cabinet?</p>
                <Link href="/build-cabinet">
                  <button className="w-full py-2 px-3 rounded-lg text-xs font-bold text-white" style={{ background: "linear-gradient(135deg, #00bcd4, #0097a7)" }}>
                    Build Your Cabinet
                  </button>
                </Link>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article ref={articleRef} id="cemu-guide-content" className="flex-1 min-w-0 space-y-12">

            {/* Section I: Architecture */}
            <section id="architecture">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Cpu className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section I</p>
                  <h2 className="text-2xl font-bold">System Architecture & Hardware Philosophy</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Cemu is a sophisticated software translator that bridges the gap between the Wii U's unique multicore PowerPC architecture — the <strong className="text-foreground">Espresso microprocessor</strong> — and modern x86-64 PC hardware. It achieves this via a <strong className="text-foreground">Just-In-Time (JIT) recompiler</strong> that dynamically translates game instructions on the fly. Understanding your hardware's role is the first step to a stable, high-performance environment.
              </p>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {[
                  { icon: <Cpu className="w-5 h-5" />, title: "The CPU is King", desc: "The CPU dictates the JIT recompiler's pace. High single-core performance is far more critical than high core counts. A fast 4-core CPU outperforms a slow 16-core CPU in Cemu." },
                  { icon: <Monitor className="w-5 h-5" />, title: "The Memory Mandate", desc: "While the official minimum is 4 GB RAM, the practical consensus is that 8 GB or more is strictly required to avoid memory-related crashes during shader-heavy sequences." },
                  { icon: <Zap className="w-5 h-5" />, title: "Vulkan is the Standard", desc: "Vulkan is the definitive graphics API for optimal results, especially for AMD and Intel users. OpenGL is a legacy path that can cause severe performance degradation and should be avoided." },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.04)" }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: "rgba(0,188,212,0.15)", color: "#00bcd4" }}>{item.icon}</div>
                    <h3 className="font-bold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border-l-4 p-4" style={{ borderColor: "#00bcd4", background: "rgba(0,188,212,0.08)" }}>
                <p className="text-sm font-bold mb-1" style={{ color: "#00bcd4" }}>If You Only Remember One Thing</p>
                <p className="text-sm text-muted-foreground">Cemu is CPU-bound, not GPU-bound. Prioritize single-core clock speed when building or selecting a PC for Wii U emulation. A 5 GHz dual-core will outperform a 3 GHz octa-core in most Wii U titles.</p>
              </div>
            </section>

            {/* Section II: Installation */}
            <section id="installation">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Settings className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section II</p>
                  <h2 className="text-2xl font-bold">The mlc01 Paradigm and Installation</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Cemu's storage model relies heavily on strict directory structures. Deviating from these rules is the <strong className="text-foreground">most common cause of missing saves, broken updates, and unrecognized DLC</strong>. Understanding the mlc01 paradigm before installing a single game will save hours of troubleshooting.
              </p>

              {/* Video embed */}
              <div className="rounded-xl overflow-hidden border border-border/50 mb-6">
                <div className="px-4 py-3 border-b border-border/50 flex items-center gap-2" style={{ background: "rgba(0,188,212,0.08)" }}>
                  <ExternalLink className="w-4 h-4" style={{ color: "#00bcd4" }} />
                  <span className="text-sm font-medium">Video Tutorial: Cemu Initial Setup Guide & Directory Management</span>
                </div>
                <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                  <iframe
                    src="https://www.youtube.com/embed/CJzOMaYx_j0"
                    title="Cemu Full Setup Guide 2025"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  />
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <h3 className="text-lg font-bold">Configuration Rules</h3>
                {[
                  { title: "Windows Environment Adjustments", desc: "Right-click Cemu.exe, navigate to Properties, and check \"Disable full-screen optimizations\" to eliminate micro-stuttering caused by the Windows window manager interfering with the rendering loop." },
                  { title: "The mlc01 Directory", desc: "This acts as the root of the emulated Wii U's internal memory. It houses system files, installed applications, user save data, updates, and DLC. Think of it as the Wii U's internal NAND storage." },
                  { title: "Base Games vs. Updates — Critical Separation", desc: "Base games must be stored in a dedicated \"Game Path\" separate from your Cemu installation. Never manually place update or DLC folders into the game path or the mlc01 folder. This is the single most common setup mistake." },
                  { title: "Installation Protocol", desc: "Updates and DLC must exclusively be installed through Cemu's internal UI via File → Install game title, update or DLC. Manual file placement will result in the content being ignored or causing corruption." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-xl border border-border/50" style={{ background: "rgba(0,188,212,0.03)" }}>
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: "#22c55e" }} />
                    <div>
                      <h4 className="font-bold mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-border/50 p-5" style={{ background: "rgba(0,188,212,0.05)" }}>
                <h3 className="font-bold mb-3">The Modern Standard: .wua Format</h3>
                <p className="text-sm text-muted-foreground">
                  Modern deployments should utilize the <strong className="text-foreground">.wua (Wii U Archive)</strong> format. This compressed format consolidates the base game, all updates, and all DLC into a single file, eliminating library clutter and ensuring Cemu always loads the correct version. If you have separate base + update + DLC files, consider converting them to .wua using the Wii U USB Helper or similar tools.
                </p>
              </div>
            </section>

            {/* Section III: Layer Precedence */}
            <section id="layer-precedence">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Zap className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section III</p>
                  <h2 className="text-2xl font-bold">The Layer Precedence Map: Globals, Profiles & Graphic Packs</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Cemu is a <strong className="text-foreground">profile-first emulator</strong>. Global settings provide a baseline, but true stability and performance are achieved by tuning per-title. Cemu reads configuration in layers — understanding this hierarchy prevents hours of confusion when a setting "doesn't seem to apply."
              </p>

              <div className="space-y-6 mb-6">
                <div className="rounded-xl border border-border/50 p-5" style={{ background: "rgba(0,188,212,0.04)" }}>
                  <h3 className="text-lg font-bold mb-4">1. Game Profiles — The Silent Override</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Game profiles allow per-game settings management. When a game boots, its specific profile will <strong className="text-foreground">silently override global emulator settings</strong> without any notification. This is why a global setting change may appear to have no effect on a specific game.
                  </p>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-3 rounded-lg border border-border/30" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-xs font-bold mb-1" style={{ color: "#00bcd4" }}>Thread Quantum</p>
                      <p className="text-xs text-muted-foreground">Always leave at <strong className="text-foreground">45,000 cycles</strong>. Increasing this provides no performance benefit and significantly increases crash probability. This is one of the most misunderstood settings in Cemu.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/30" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-xs font-bold mb-1" style={{ color: "#00bcd4" }}>VSync (Vulkan)</p>
                      <p className="text-xs text-muted-foreground">Change to <strong className="text-foreground">"Match emulated display (Experimental)"</strong>. This uses the game's built-in frame-pacing logic to significantly reduce input latency and screen tearing.</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border/50 p-5" style={{ background: "rgba(0,188,212,0.04)" }}>
                  <h3 className="text-lg font-bold mb-4">2. Graphic Packs — The Active Configuration Layer</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Graphic packs are not merely cosmetic resolution scalers. They are <strong className="text-foreground">sophisticated, modular patches that act as active configuration layers</strong>, capable of modifying core game code, replacing textures, and overwriting shaders.
                  </p>

                  {/* Video embed */}
                  <div className="rounded-xl overflow-hidden border border-border/50 mb-4">
                    <div className="px-4 py-3 border-b border-border/50 flex items-center gap-2" style={{ background: "rgba(0,188,212,0.08)" }}>
                      <ExternalLink className="w-4 h-4" style={{ color: "#00bcd4" }} />
                      <span className="text-sm font-medium">Video Tutorial: Understanding Cemu Graphic Packs & FPS++</span>
                    </div>
                    <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                      <iframe
                        src="https://www.youtube.com/embed/GmzWeDhwBjI"
                        title="How to play Breath of the Wild on PC in 2026 at 60+ FPS"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-lg border" style={{ background: "rgba(34,197,94,0.08)", borderColor: "rgba(34,197,94,0.3)" }}>
                    <p className="text-sm font-bold mb-1" style={{ color: "#22c55e" }}>FPS++ for Breath of the Wild</p>
                    <p className="text-sm text-muted-foreground">
                      The <strong className="text-foreground">FPS++</strong> graphic pack dynamically adjusts the game's internal logic, allowing Breath of the Wild to run at 60 FPS or higher without breaking game physics. This is the single most impactful optimization available for the most popular Wii U title. Enable it via Right-click game → Edit graphics packs → Mods → FPS++.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Section IV: Input */}
            <section id="input">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Gamepad2 className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section IV</p>
                  <h2 className="text-2xl font-bold">Input & Controller Architecture</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Cemu has evolved from requiring third-party wrappers to utilizing <strong className="text-foreground">native hardware communication</strong>. The introduction of SDL2 represents a major milestone that eliminates historical dependencies on external tools.
              </p>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                {[
                  { title: "SDL2 Revolution", color: "#00bcd4", desc: "SDL2 provides native support for gyroscopes and accelerometers in the PlayStation DualSense, DualShock 4, and Nintendo Switch Pro controllers. No third-party tools required." },
                  { title: "Deprecating Cemuhook", color: "#f59e0b", desc: "SDL2 entirely removes the historical dependency on Cemuhook for motion-sensitive gameplay. If you previously used Cemuhook, you must change your GamePad motion source back to \"Default\" to avoid conflicts." },
                  { title: "XInput for Xbox Controllers", color: "#22c55e", desc: "Xbox controllers do not possess motion capabilities and should be mapped using XInput for standard gamepad play. This is the recommended path for arcade cabinet setups using Xbox-style controllers." },
                  { title: "Arcade Cabinet Setup", color: "#a855f7", desc: "Sanwa joysticks and arcade buttons map cleanly via XInput or DirectInput. For fighting games (Smash Bros.), an arcade stick layout is ideal. For Zelda/platformers, a standard gamepad layout is preferred." },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.03)" }}>
                    <h3 className="font-bold mb-2" style={{ color: item.color }}>{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border-l-4 p-4" style={{ borderColor: "#f59e0b", background: "rgba(245,158,11,0.08)" }}>
                <p className="text-sm font-bold mb-1" style={{ color: "#f59e0b" }}>Important: Cemuhook Migration</p>
                <p className="text-sm text-muted-foreground">If upgrading from an older Cemu installation that used Cemuhook, go to Settings → Input → GamePad → Motion Source and set it back to <strong className="text-foreground">Default</strong>. Leaving it on Cemuhook after SDL2 integration causes motion input to fail silently.</p>
              </div>
            </section>

            {/* Section V: Shaders */}
            <section id="shaders">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Monitor className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section V</p>
                  <h2 className="text-2xl font-bold">Demystifying Shaders: Stutter vs. Pop-in</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                The translation of Wii U graphics (Latte GPU) into a format your PC understands (SPIR-V for Vulkan) is historically the largest source of performance degradation in Cemu. Understanding the two cache systems is essential for diagnosing and resolving performance issues.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="rounded-xl border border-border/50 p-5" style={{ background: "rgba(0,188,212,0.04)" }}>
                  <h3 className="text-lg font-bold mb-3">Asynchronous Shader Compilation</h3>
                  <p className="text-sm text-muted-foreground mb-4">When Cemu encounters a brand-new shader, it has two choices: freeze the game to compile it, or keep the game moving and compile in the background.</p>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border/30" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-xs font-bold mb-1 text-green-400">✓ Async Enabled (Recommended)</p>
                      <p className="text-xs text-muted-foreground">Compilation happens in the background. Gameplay stays fluid. The trade-off is brief <strong className="text-foreground">visual pop-in</strong> — objects may be temporarily invisible for under 100ms until the shader compiles.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/30" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-xs font-bold mb-1 text-red-400">✗ Async Disabled</p>
                      <p className="text-xs text-muted-foreground">Compilation blocks the game loop, causing <strong className="text-foreground">shader stutter</strong> — momentary freezes every time a new shader is encountered. Eliminates pop-in but destroys gameplay fluidity.</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl border border-border/50 p-5" style={{ background: "rgba(0,188,212,0.04)" }}>
                  <h3 className="text-lg font-bold mb-3">Shader vs. Pipeline Caches</h3>
                  <p className="text-sm text-muted-foreground mb-4">These two cache types are frequently confused but serve fundamentally different purposes.</p>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg border border-border/30" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-xs font-bold mb-1" style={{ color: "#00bcd4" }}>Shader Caches</p>
                      <p className="text-xs text-muted-foreground">Store the translated shader programs. <strong className="text-foreground">Generally transferable</strong> between different regions of the same game. Can be shared online to skip the initial compilation phase.</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border/30" style={{ background: "rgba(0,0,0,0.2)" }}>
                      <p className="text-xs font-bold mb-1" style={{ color: "#a855f7" }}>Pipeline Caches</p>
                      <p className="text-xs text-muted-foreground">Store the specific state of the graphics pipeline. <strong className="text-foreground">Strictly locked</strong> to the exact hardware, GPU, and driver version that generated them. Never share pipeline caches between different machines.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border-l-4 p-4" style={{ borderColor: "#00bcd4", background: "rgba(0,188,212,0.08)" }}>
                <p className="text-sm font-bold mb-1" style={{ color: "#00bcd4" }}>If You Only Remember One Thing</p>
                <p className="text-sm text-muted-foreground">Enable Async shader compilation and accept the brief pop-in. Shader stutter is far more disruptive to gameplay than visual pop-in. After your first full playthrough, the shader cache is built and both problems disappear entirely.</p>
              </div>
            </section>

            {/* Section VI: Diagnostics */}
            <section id="diagnostics">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <AlertTriangle className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section VI</p>
                  <h2 className="text-2xl font-bold">Advanced Diagnostics & Edge Cases</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                Even in a highly optimized setup, specific edge cases require targeted solutions. These are the most commonly encountered hardware-specific issues and their verified workarounds.
              </p>

              <div className="space-y-4">
                {[
                  {
                    title: "Nvidia RTX 40-Series Driver Crashes",
                    severity: "high",
                    desc: "Users experiencing severe, system-locking crashes on modern Nvidia GPUs (RTX 40-series) may be suffering from driver instability.",
                    fix: "Roll back Nvidia drivers specifically to version 565.90 (October 2024). This has been identified as a reliable workaround for RTX 40-series instability in Cemu under Vulkan."
                  },
                  {
                    title: "AMD Polygon Corruption",
                    severity: "medium",
                    desc: "Recent AMD driver updates have occasionally introduced regressions causing severe polygon corruption in titles like Breath of the Wild and Xenoblade Chronicles X.",
                    fix: "Ensure you are using Cemu 2.3 or newer. These versions implemented specific race condition fixes for Vulkan that mitigate AMD driver bugs. If corruption persists, try temporarily switching to OpenGL to confirm the issue is driver-related."
                  },
                  {
                    title: "Super Mario 3D World Level-End Crashes",
                    severity: "medium",
                    desc: "A known bug causes crashes at the end of levels in Super Mario 3D World, specifically during the level completion animation.",
                    fix: "Update to Cemu version 2.4 or newer. This version implemented specific fixes for the level-end corruption that triggered the crash."
                  },
                ].map((item, i) => (
                  <div key={i} className="rounded-xl border border-border/50 p-5" style={{ background: "rgba(0,188,212,0.03)" }}>
                    <div className="flex items-start gap-3">
                      <div className={`px-2 py-0.5 rounded text-xs font-bold flex-shrink-0 mt-0.5 ${item.severity === "high" ? "bg-red-500/20 text-red-400" : "bg-yellow-500/20 text-yellow-400"}`}>
                        {item.severity === "high" ? "HIGH" : "MEDIUM"}
                      </div>
                      <div>
                        <h3 className="font-bold mb-2">{item.title}</h3>
                        <p className="text-sm text-muted-foreground mb-3">{item.desc}</p>
                        <div className="p-3 rounded-lg border border-green-500/30" style={{ background: "rgba(34,197,94,0.08)" }}>
                          <p className="text-xs font-bold mb-1 text-green-400">Verified Fix</p>
                          <p className="text-xs text-muted-foreground">{item.fix}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section VII: Pretendo */}
            <section id="pretendo">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Wifi className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Section VII</p>
                  <h2 className="text-2xl font-bold">Networked Services: The Pretendo Integration</h2>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed mb-6">
                With the official shutdown of Nintendo Network servers in 2024, online functionality in Cemu requires transitioning to community alternatives. Cemu now natively supports <strong className="text-foreground">Pretendo Network</strong>, a free, open-source replacement for Nintendo Network.
              </p>

              {/* Video embed */}
              <div className="rounded-xl overflow-hidden border border-border/50 mb-6">
                <div className="px-4 py-3 border-b border-border/50 flex items-center gap-2" style={{ background: "rgba(0,188,212,0.08)" }}>
                  <ExternalLink className="w-4 h-4" style={{ color: "#00bcd4" }} />
                  <span className="text-sm font-medium">Video Tutorial: Configuring Pretendo for Cemu Online Play</span>
                </div>
                <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
                  <iframe
                    src="https://www.youtube.com/embed/XDd36P3jQ1I"
                    title="Cemu Setup Guide with Pretendo Network 2024"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.04)" }}>
                  <h3 className="font-bold mb-3">Hardware Requirements</h3>
                  <p className="text-sm text-muted-foreground mb-3">To access Pretendo legally and securely, you must dump specific system files from a <strong className="text-foreground">physical Wii U console</strong> using the Dumpling tool.</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-muted-foreground"><strong className="text-foreground">otp.bin</strong> — One-Time Programmable data, unique to your console</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                      <span className="text-muted-foreground"><strong className="text-foreground">seeprom.bin</strong> — Serial EEPROM, contains console-specific identifiers</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-border/50 p-4" style={{ background: "rgba(0,188,212,0.04)" }}>
                  <h3 className="font-bold mb-3">Why These Files Matter</h3>
                  <p className="text-sm text-muted-foreground">These files provide the unique identifiers necessary for the emulator to interface with community servers. Missing either file will result in a connection rejection. They are tied to your specific physical console and cannot be substituted with files from another unit.</p>
                </div>
              </div>

              <div className="rounded-xl border-l-4 p-4" style={{ borderColor: "#f59e0b", background: "rgba(245,158,11,0.08)" }}>
                <p className="text-sm font-bold mb-1" style={{ color: "#f59e0b" }}>Legal Note</p>
                <p className="text-sm text-muted-foreground">Pretendo requires files dumped from a console you legally own. The Dumpling tool is the recommended method. Do not use otp.bin or seeprom.bin files obtained from third-party sources, as these are tied to another person's console and will result in account conflicts or bans.</p>
              </div>
            </section>

            {/* Top Titles */}
            <section id="top-titles">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <Gamepad2 className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Reference</p>
                  <h2 className="text-2xl font-bold">Top Wii U Titles in Cemu</h2>
                </div>
              </div>

              <div className="overflow-x-auto rounded-xl border border-border/50">
                <table className="w-full text-sm">
                  <thead>
                    <tr style={{ background: "rgba(0,188,212,0.1)" }}>
                      <th className="text-left p-3 font-bold text-xs uppercase tracking-wider" style={{ color: "#00bcd4" }}>#</th>
                      <th className="text-left p-3 font-bold text-xs uppercase tracking-wider" style={{ color: "#00bcd4" }}>Title</th>
                      <th className="text-left p-3 font-bold text-xs uppercase tracking-wider" style={{ color: "#00bcd4" }}>Genre</th>
                      <th className="text-left p-3 font-bold text-xs uppercase tracking-wider" style={{ color: "#00bcd4" }}>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topTitles.map((t, i) => (
                      <tr key={i} className="border-t border-border/30 hover:bg-card/30 transition-colors">
                        <td className="p-3 text-muted-foreground">{i + 1}</td>
                        <td className="p-3 font-medium">{t.title}</td>
                        <td className="p-3 text-muted-foreground">{t.genre}</td>
                        <td className="p-3 text-muted-foreground text-xs">{t.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(0,188,212,0.15)" }}>
                  <AlertTriangle className="w-5 h-5" style={{ color: "#00bcd4" }} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Reference</p>
                  <h2 className="text-2xl font-bold">Troubleshooting</h2>
                </div>
              </div>

              <div className="space-y-3">
                {[
                  { q: "Game shows as unrecognized or won't launch", a: "Verify the game is in a supported format (.wua, .wud, .rpx). Check that your game path is correctly set in Options → General Settings → Game Paths. Ensure you haven't accidentally placed the game inside the mlc01 folder." },
                  { q: "DLC or updates not being applied", a: "DLC and updates must be installed via File → Install game title, update or DLC. Never manually copy update/DLC folders into the game path or mlc01. After installation, verify via right-clicking the game → Properties." },
                  { q: "Severe stuttering in Breath of the Wild", a: "Enable Async shader compilation in Debug settings. Install the FPS++ graphic pack. On first launch, stuttering is normal as shaders compile — it will improve dramatically on subsequent sessions as the cache builds." },
                  { q: "Black screen on game launch", a: "Ensure Vulkan is selected as the graphics API. Verify your GPU drivers are up to date (or rolled back to 565.90 for Nvidia RTX 40-series). Check that the mlc01 directory is correctly configured." },
                  { q: "Controller not being detected", a: "Cemu uses SDL2 for modern controllers. Go to Options → Input Settings and configure your controller there. For Xbox controllers, use XInput. For PS4/PS5/Switch Pro, SDL2 should detect them automatically." },
                  { q: "Save data not persisting between sessions", a: "Save data is stored in the mlc01 directory. Ensure mlc01 is not located inside a read-only folder. If you moved Cemu, verify the mlc01 path in Options → General Settings → MLC Path." },
                  { q: "Pretendo connection rejected", a: "Ensure both otp.bin and seeprom.bin are present and correctly placed. These must be dumped from your own physical Wii U using the Dumpling tool. Files from other consoles will be rejected." },
                ].map((item, i) => (
                  <details key={i} className="group rounded-xl border border-border/50 overflow-hidden">
                    <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-card/30 transition-colors">
                      <span className="font-medium text-sm">{item.q}</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-open:rotate-90 transition-transform flex-shrink-0" />
                    </summary>
                    <div className="px-4 pb-4 text-sm text-muted-foreground border-t border-border/30 pt-3" style={{ background: "rgba(0,188,212,0.03)" }}>
                      {item.a}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Legal */}
            <section id="legal">
              <div className="rounded-xl border border-border/50 p-6" style={{ background: "rgba(0,188,212,0.04)" }}>
                <div className="flex items-center gap-3 mb-4">
                  <Info className="w-5 h-5 flex-shrink-0" style={{ color: "#00bcd4" }} />
                  <h2 className="text-xl font-bold">Legal & Compliance</h2>
                </div>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>Cemu is a free, open-source emulator distributed under the Mozilla Public License 2.0. The emulator software itself is entirely legal to download and use.</p>
                  <p>Game ROMs and disc images must be dumped from Wii U discs or digital purchases that you legally own. Downloading ROM files from the internet without owning the original software may violate copyright law in your jurisdiction.</p>
                  <p>This guide does not link to ROM sites, BIOS files, or any copyrighted game content. All information provided is for educational purposes regarding software you legally own.</p>
                  <p>Pretendo Network requires system files (otp.bin, seeprom.bin) dumped from a physical Wii U console you own. Using files obtained from third parties may violate Pretendo's terms of service.</p>
                </div>
              </div>
            </section>

            {/* Cross-guide links */}
            <section>
              <h2 className="text-xl font-bold mb-4">Explore More Emulator Guides</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { name: "Dolphin", path: "/emulation-guides/dolphin", desc: "GameCube & Wii" },
                  { name: "RPCS3", path: "/emulation-guides/rpcs3", desc: "PlayStation 3" },
                  { name: "Flycast", path: "/emulation-guides/flycast", desc: "Dreamcast & NAOMI" },
                  { name: "TeknoParrot", path: "/emulation-guides/teknoparrot", desc: "Modern PC Arcade" },
                ].map((guide, i) => (
                  <Link key={i} href={guide.path}>
                    <div className="rounded-xl border border-border/50 p-4 text-center hover:border-cyan-400/50 hover:bg-card/50 transition-all cursor-pointer">
                      <p className="font-bold text-sm mb-1">{guide.name}</p>
                      <p className="text-xs text-muted-foreground">{guide.desc}</p>
                    </div>
                  </Link>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Link href="/emulation-guides">
                  <button className="px-6 py-2 rounded-lg text-sm font-medium border border-border/50 hover:border-cyan-400/50 transition-all text-muted-foreground hover:text-foreground">
                    ← Back to All Emulation Guides
                  </button>
                </Link>
              </div>
            </section>

          </article>
        </div>
      </div>
    </div>
  );
}
