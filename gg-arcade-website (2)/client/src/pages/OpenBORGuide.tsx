import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const OPENBOR_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/dX7NfFkxPUKb_83b91be6.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "engine-vs-emulator", label: "Engine vs. Emulator" },
  { id: "core-setup", label: "Step 1: Core Setup" },
  { id: "pak-management", label: "Step 2: PAK Management" },
  { id: "frontend-integration", label: "Step 3: Frontend Integration" },
  { id: "advanced-scripting", label: "Advanced Scripting" },
  { id: "migration-protocols", label: "Migration Protocols" },
  { id: "top-titles", label: "Top OpenBOR Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "more-guides", label: "More Emulator Guides" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "OpenBOR",
      "applicationCategory": "GameApplication",
      "operatingSystem": "Windows, Linux, macOS, Android",
      "description": "OpenBOR (Open Beats of Rage) is an open-source beat-em-up game engine that runs fan-made PAK modules based on classic arcade brawler franchises. It is not an emulator — it is a software-driven runtime engine.",
      "url": "https://github.com/DCurrent/openbor",
      "softwareVersion": "7530+",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    },
    {
      "@type": "HowTo",
      "name": "How to Set Up OpenBOR for an Arcade Cabinet",
      "description": "Complete step-by-step guide to installing OpenBOR, managing PAK version dependencies, configuring joystick input, and integrating with LaunchBox or BigBox for arcade cabinet kiosk mode.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Download OpenBOR and Place PAK Files",
          "text": "Download the correct OpenBOR build for your target PAK. Place .pak files in the Paks/ subdirectory. Never mix PAK files that require different engine versions in the same instance.",
        },
        {
          "@type": "HowToStep",
          "name": "Configure Controller Input",
          "text": "Launch OpenBOR and navigate to Options > Controls. Map your arcade joystick and buttons. For multi-instance setups, copy a validated default.cfg to each game's save directory.",
        },
        {
          "@type": "HowToStep",
          "name": "Integrate with LaunchBox Using a Wrapper Script",
          "text": "Create a batch script that clears the Paks/ folder, copies the target .pak file, then launches OpenBOR.exe. Point LaunchBox to this batch script as the emulator executable.",
        },
        {
          "@type": "HowToStep",
          "name": "Verify PAK-Engine Compatibility",
          "text": "Test each PAK on its required engine build. Use the Pit Stop migration method for upgrading legacy PAKs: stop at Build 4153, then 6391, then 7530+.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is OpenBOR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "OpenBOR (Open Beats of Rage) is an open-source beat-em-up game engine, not a traditional emulator. It runs fan-made PAK modules that recreate or extend classic arcade brawler franchises like Streets of Rage, Final Fight, and Double Dragon. Each PAK is a self-contained project with its own assets and scripts.",
          },
        },
        {
          "@type": "Question",
          "name": "Why does OpenBOR need different engine versions for different games?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "OpenBOR PAK files are tightly coupled to the engine build used during their development. The engine's internal logic for collision, physics, and scripting changes between builds. A PAK developed on Build 4153 may crash or exhibit severe glitches on Build 7530 because the underlying C logic has been refactored.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I integrate OpenBOR with LaunchBox?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The recommended method is a wrapper batch script. The script clears a temporary Paks/ folder, copies the target .pak file into it, then launches OpenBOR.exe. Point LaunchBox to this batch script as the emulator executable. This allows each game to use its correct engine instance.",
          },
        },
        {
          "@type": "Question",
          "name": "What are Zombie Variables in OpenBOR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Zombie Variables occur when a saved game loads a value as a String that the new engine version expects to be an Integer. OpenBOR 4.0 introduced strict type separation. Use the typeof() script function during a Headless Boot to verify variable types match expected values (VT_INTEGER, VT_DECIMAL, etc.).",
          },
        },
        {
          "@type": "Question",
          "name": "What is the 200Hz logic loop in OpenBOR?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "OpenBOR's engine update rate is fixed at approximately 200 frames per second. Any logic placed in an updated.c script function executes 200 times per second. A NULL pointer error or unoptimized nested loop in this function will trigger 200 times per second, causing hard crashes or severe frame drops.",
          },
        },
      ],
    },
  ],
};

export default function OpenBORGuide() {
  const [activeSection, setActiveSection] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [tocOpen, setTocOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    document.title = "OpenBOR Setup Guide for Arcade Cabinets | G&G Arcade";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.setAttribute("content", "The definitive OpenBOR setup guide for arcade cabinets. Covers PAK version management, engine-vs-emulator philosophy, joystick input configuration, LaunchBox integration, migration protocols, and advanced scripting.");
    }
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    tocSections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observerRef.current?.observe(el);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (!query.trim()) { setSearchResults([]); return; }
    const q = query.toLowerCase();
    const results = tocSections
      .filter(s => s.label.toLowerCase().includes(q))
      .map(s => s.label);
    setSearchResults(results);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setTocOpen(false);
    setSearchResults([]);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="relative bg-gradient-to-br from-[#0a0a0f] via-[#1a0a1f] to-[#0a0a0f] border-b border-purple-900/30 pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-purple-400 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/emulation-guides" className="hover:text-purple-400 transition-colors">Emulation Guides</Link>
            <span>/</span>
            <span className="text-gray-300">OpenBOR</span>
          </nav>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-32 h-24 flex items-center justify-center bg-[#111118] rounded-xl border border-purple-900/30 p-3 flex-shrink-0">
              <img src={OPENBOR_LOGO} alt="OpenBOR logo" className="w-full h-full object-contain" />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-orange-500/20 text-orange-400 rounded-full text-xs font-semibold uppercase tracking-wider border border-orange-500/30">Game Engine</span>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-semibold uppercase tracking-wider border border-green-500/30">Free & Open Source</span>
                <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-semibold uppercase tracking-wider border border-purple-500/30">Windows / Linux / macOS</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
                OpenBOR <span className="text-purple-400">Setup Guide</span>
              </h1>
              <p className="text-lg text-gray-400 max-w-2xl">
                The definitive guide to running OpenBOR beat-em-up PAK modules on your arcade cabinet. Covers PAK version management, joystick input, LaunchBox integration, and advanced engine migration protocols.
              </p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: "Type", value: "Game Engine" },
              { label: "Platform", value: "Beat-em-ups" },
              { label: "BIOS Required", value: "No" },
              { label: "ROM Format", value: ".pak files" },
              { label: "Input", value: "SDL2 / XInput" },
              { label: "Frontend", value: "LaunchBox / BigBox" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-[#111118] rounded-lg p-3 border border-purple-900/20">
                <div className="text-xs text-gray-500 mb-1">{label}</div>
                <div className="text-sm font-semibold text-white">{value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sticky Sidebar TOC */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="lg:sticky lg:top-6 space-y-4">
              {/* Search */}
              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-4">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Search This Guide</h3>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => handleSearch(e.target.value)}
                    placeholder="Search OpenBOR topics..."
                    className="w-full bg-[#0a0a0f] border border-purple-900/30 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-purple-500"
                  />
                  {searchResults.length > 0 && (
                    <div className="absolute top-full mt-1 left-0 right-0 bg-[#1a1a2e] border border-purple-900/40 rounded-lg z-10 overflow-hidden">
                      {searchResults.map(r => (
                        <button key={r} onClick={() => scrollTo(tocSections.find(s => s.label === r)!.id)} className="w-full text-left px-3 py-2 text-sm text-gray-300 hover:bg-purple-900/30 hover:text-purple-300 transition-colors">
                          {r}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* TOC */}
              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-4">
                <button onClick={() => setTocOpen(!tocOpen)} className="lg:hidden w-full flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Table of Contents <span>{tocOpen ? "▲" : "▼"}</span>
                </button>
                <h3 className="hidden lg:block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Table of Contents</h3>
                <nav className={`space-y-1 ${tocOpen ? "block" : "hidden lg:block"}`}>
                  {tocSections.map(({ id, label }) => (
                    <button
                      key={id}
                      onClick={() => scrollTo(id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === id ? "bg-purple-900/40 text-purple-300 font-medium" : "text-gray-400 hover:text-gray-200 hover:bg-white/5"}`}
                    >
                      {label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Quick Facts sidebar */}
              <div className="bg-[#111118] rounded-xl border border-orange-900/30 p-4">
                <h3 className="text-xs font-semibold text-orange-400 uppercase tracking-wider mb-3">⚡ Key Rule</h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  <strong className="text-orange-300">Engine-PAK coupling is mandatory.</strong> Never assume the latest OpenBOR build is the most stable for any given game. Always match the PAK to its required engine build.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 space-y-16">

            {/* Overview */}
            <section id="overview">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Overview</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                OpenBOR (Open Beats of Rage) is one of the most misunderstood tools in the arcade emulation space. It is <strong className="text-white">not a console emulator</strong> — it is an open-source beat-em-up game engine that interprets fan-made PAK modules at runtime. This distinction is critical for understanding how to manage, configure, and troubleshoot it on an arcade cabinet.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Originally derived from the Beats of Rage engine created by Senile Team in 2003, OpenBOR has grown into a full-featured 2D action game platform. The community has produced hundreds of PAK modules recreating and extending classic arcade brawler franchises — Final Fight, Streets of Rage, Double Dragon, Cadillacs and Dinosaurs, The Punisher, TMNT, and many more.
              </p>
              <div className="bg-orange-900/20 border border-orange-500/30 rounded-xl p-5">
                <h3 className="text-orange-400 font-semibold mb-2">If You Only Remember One Thing</h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Every OpenBOR PAK is coupled to a specific engine build. The most recent executable is <em>not</em> automatically the most stable for any given game. Always identify the correct build for each PAK before running it.
                </p>
              </div>
            </section>

            {/* Engine vs. Emulator */}
            <section id="engine-vs-emulator">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Engine vs. Emulator</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                Understanding OpenBOR's architecture is the foundation of every configuration and troubleshooting decision you will make.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-[#111118] rounded-xl border border-red-900/30 p-5">
                  <h3 className="text-red-400 font-semibold mb-3">Traditional Console Emulator</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>• Translates a static ROM image into host CPU instructions</li>
                    <li>• Hardware translation layer — mimics real silicon</li>
                    <li>• ROM is a fixed binary dump of original hardware</li>
                    <li>• Compatibility is measured against original hardware behavior</li>
                  </ul>
                </div>
                <div className="bg-[#111118] rounded-xl border border-green-900/30 p-5">
                  <h3 className="text-green-400 font-semibold mb-3">OpenBOR Game Engine</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>• Interprets human-readable text files and scripts at runtime</li>
                    <li>• Software-driven engine — no hardware to mimic</li>
                    <li>• PAK is a collection of assets + scripts defining the game world</li>
                    <li>• Compatibility is measured against the specific engine build used during development</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5 mb-6">
                <h3 className="text-purple-400 font-semibold mb-3">The Anatomy of a PAK File</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  An OpenBOR "game" is a project module called a <strong className="text-white">PAK</strong> (or mod). A PAK is a compressed archive containing:
                </p>
                <div className="grid sm:grid-cols-2 gap-3 text-sm">
                  {[
                    { item: "Data/", desc: "Uncompressed assets folder (overrides .pak if present)" },
                    { item: "levels/", desc: "Stage definitions and entity placement scripts" },
                    { item: "models/", desc: "Character and enemy sprite sheets + animation data" },
                    { item: "sounds/", desc: "SFX and music files" },
                    { item: "scripts/", desc: "C-derivative scripting files (.c extension)" },
                    { item: "video/", desc: "Cutscene and intro video files" },
                  ].map(({ item, desc }) => (
                    <div key={item} className="flex gap-2">
                      <code className="text-orange-400 text-xs bg-orange-900/20 px-2 py-1 rounded font-mono flex-shrink-0">{item}</code>
                      <span className="text-gray-400 text-xs">{desc}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Video 1 — TMNT Rescue-Palooza PAK version sensitivity */}
              <div className="bg-[#111118] rounded-xl border border-purple-900/30 overflow-hidden">
                <div className="bg-purple-900/20 px-5 py-3 border-b border-purple-900/30">
                  <h3 className="text-purple-300 font-semibold text-sm">PAK Version Sensitivity in Action — TMNT: Rescue-Palooza!</h3>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/1T7k9c6zEHg"
                    title="TMNT Rescue-Palooza OpenBOR PAK version sensitivity"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="px-5 py-3">
                  <p className="text-xs text-gray-500">This heavily scripted PAK requires specific 3.0-era builds (like Build 4153) and exhibits severe sound and glitch issues on newer builds like 6412 — a perfect illustration of engine-PAK coupling.</p>
                </div>
              </div>
            </section>

            {/* Step 1: Core Setup */}
            <section id="core-setup">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Step 1: Core Setup</h2>

              <div className="space-y-6">
                <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5">
                  <h3 className="text-white font-semibold mb-4">1.1 Downloading OpenBOR</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    OpenBOR is hosted on GitHub and distributed as pre-compiled builds. The key decision is <strong className="text-white">which build to download</strong> — not just the latest.
                  </p>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-purple-900/30">
                          <th className="text-left py-2 pr-4 text-gray-400 font-medium">Build Era</th>
                          <th className="text-left py-2 pr-4 text-gray-400 font-medium">Representative Build</th>
                          <th className="text-left py-2 text-gray-400 font-medium">Best For</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-purple-900/20">
                        {[
                          { era: "Legacy 3.0", build: "Build 4153", best: "Heavily scripted classic PAKs (TMNT: Rescue-Palooza, older Final Fight mods)" },
                          { era: "Transitional", build: "Build 6391", best: "SDL 2.0 backend, most community PAKs from 2015–2020" },
                          { era: "Modern 4.0+", build: "Build 7530+", best: "New PAKs built on the object-centric scripting model" },
                        ].map(({ era, build, best }) => (
                          <tr key={era}>
                            <td className="py-2 pr-4 text-orange-400 font-mono text-xs">{era}</td>
                            <td className="py-2 pr-4 text-gray-300">{build}</td>
                            <td className="py-2 text-gray-400 text-xs">{best}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5">
                  <h3 className="text-white font-semibold mb-4">1.2 Directory Structure</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    OpenBOR is entirely self-contained. The recommended structure for an arcade cabinet with multiple PAKs:
                  </p>
                  <div className="bg-[#0a0a0f] rounded-lg p-4 font-mono text-sm text-gray-300 border border-purple-900/20">
                    <div className="text-gray-500 mb-2"># Recommended multi-instance structure</div>
                    <div>OpenBOR/</div>
                    <div className="ml-4 text-orange-400">├── Build4153/</div>
                    <div className="ml-8">├── OpenBOR.exe</div>
                    <div className="ml-8">├── Paks/          <span className="text-gray-600"># PAKs for this build only</span></div>
                    <div className="ml-8">└── Saves/</div>
                    <div className="ml-4 text-orange-400">├── Build6391/</div>
                    <div className="ml-8">├── OpenBOR.exe</div>
                    <div className="ml-8">└── Paks/</div>
                    <div className="ml-4 text-orange-400">└── Build7530/</div>
                    <div className="ml-8">├── OpenBOR.exe</div>
                    <div className="ml-8">└── Paks/</div>
                  </div>
                  <div className="mt-4 bg-yellow-900/20 border border-yellow-500/30 rounded-lg p-3">
                    <p className="text-yellow-300 text-xs font-semibold mb-1">⚠️ Data Folder Override</p>
                    <p className="text-gray-400 text-xs">If both an uncompressed <code className="text-orange-400">Data/</code> folder and a <code className="text-orange-400">.pak</code> file exist in the root directory, OpenBOR prioritizes the <code className="text-orange-400">Data/</code> folder. This is useful for testing modifications without repacking.</p>
                  </div>
                </div>

                <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5">
                  <h3 className="text-white font-semibold mb-4">1.3 Controller Configuration</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">
                    OpenBOR reads input through SDL2 on modern builds. For arcade cabinets, configure controls from within the engine's built-in menu.
                  </p>
                  <div className="space-y-3 text-sm">
                    {[
                      { step: "1", action: "Launch OpenBOR.exe", detail: "The engine will display the PAK selection screen" },
                      { step: "2", action: "Navigate to Options → Controls", detail: "Use keyboard arrow keys on first launch" },
                      { step: "3", action: "Map each action to your arcade buttons", detail: "Attack, Jump, Special, Start, Select, Up, Down, Left, Right" },
                      { step: "4", action: "Save and exit", detail: "Config is saved to Saves/[gamename]/default.cfg" },
                    ].map(({ step, action, detail }) => (
                      <div key={step} className="flex gap-3">
                        <span className="w-6 h-6 rounded-full bg-purple-900/50 text-purple-300 text-xs flex items-center justify-center flex-shrink-0 font-bold">{step}</span>
                        <div>
                          <span className="text-white font-medium">{action}</span>
                          <span className="text-gray-500 text-xs ml-2">— {detail}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: PAK Management */}
            <section id="pak-management">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Step 2: PAK Management</h2>

              <p className="text-gray-300 leading-relaxed mb-6">
                Managing an OpenBOR library is fundamentally different from managing a ROM collection. Each PAK is a self-contained project with its own engine version dependency. Treating PAKs like ROMs — dropping them all into one folder and expecting a single executable to handle them — is the most common mistake in OpenBOR cabinet setups.
              </p>

              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5 mb-6">
                <h3 className="text-white font-semibold mb-4">2.1 Version Sensitivity — The Core Problem</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  A command or script that functions perfectly in Build 3016 may cause a catastrophic failure in Build 4.0 because the underlying C logic has been refactored. This is not a bug — it is an intentional consequence of engine evolution.
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { build: "Build 4153", risk: "Low", note: "Legacy 3.0 era. Most stable for pre-2015 PAKs. SDL 1.2 backend." },
                    { build: "Build 6391", risk: "Medium", note: "SDL 2.0 transition. Validates script interpreter. Most 2015–2020 community PAKs." },
                    { build: "Build 7530+", risk: "High (for legacy)", note: "Object-centric model. Modern PAKs only. Requires re-verification of all global variables." },
                  ].map(({ build, risk, note }) => (
                    <div key={build} className="bg-[#0a0a0f] rounded-lg p-3 border border-purple-900/20">
                      <div className="text-orange-400 font-mono text-sm font-semibold mb-1">{build}</div>
                      <div className={`text-xs font-semibold mb-2 ${risk === "Low" ? "text-green-400" : risk === "Medium" ? "text-yellow-400" : "text-red-400"}`}>Migration Risk: {risk}</div>
                      <div className="text-gray-500 text-xs">{note}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5 mb-6">
                <h3 className="text-white font-semibold mb-4">2.2 Identifying the Correct Build for a PAK</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  Most PAK authors document the required build in their release notes or readme file. If no documentation exists:
                </p>
                <ol className="space-y-2 text-sm text-gray-400 list-decimal list-inside">
                  <li>Check the PAK's release thread on ChronoCrash.com for the original post date — this narrows the build era</li>
                  <li>Try Build 6391 first — it covers the largest range of community PAKs</li>
                  <li>If audio glitches or crashes occur, step down to Build 4153</li>
                  <li>If the PAK uses object-centric scripting features, step up to Build 7530+</li>
                </ol>
              </div>

              {/* Video 2 — Night Slashers X */}
              <div className="bg-[#111118] rounded-xl border border-purple-900/30 overflow-hidden">
                <div className="bg-purple-900/20 px-5 py-3 border-b border-purple-900/30">
                  <h3 className="text-purple-300 font-semibold text-sm">Heavy OpenBOR Modifications in Action — Night Slashers X</h3>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/iA0fWpJ5PHs"
                    title="Night Slashers X OpenBOR fan game"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="px-5 py-3">
                  <p className="text-xs text-gray-500">Night Slashers X demonstrates the level of customization possible with OpenBOR's scripting system — entirely new mechanics built on top of the engine's base framework.</p>
                </div>
              </div>
            </section>

            {/* Step 3: Frontend Integration */}
            <section id="frontend-integration">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Step 3: Frontend Integration</h2>

              <p className="text-gray-300 leading-relaxed mb-6">
                Integrating OpenBOR into LaunchBox or BigBox requires a different approach than standard emulators because each PAK is its own runtime environment. The recommended method is a <strong className="text-white">wrapper batch script</strong> that handles PAK routing automatically.
              </p>

              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5 mb-6">
                <h3 className="text-white font-semibold mb-4">3.1 The LaunchBox Wrapper Method</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Create a batch script for each OpenBOR build instance. LaunchBox calls the script with the PAK file path as an argument. The script copies the PAK to the correct instance's Paks/ folder and launches the engine.
                </p>
                <div className="bg-[#0a0a0f] rounded-lg p-4 font-mono text-sm border border-purple-900/20">
                  <div className="text-gray-500 mb-2">@echo off</div>
                  <div className="text-gray-300">REM OpenBOR Build 6391 Wrapper</div>
                  <div className="text-gray-300">set <span className="text-orange-400">OPENBOR_DIR</span>=C:\Emulators\OpenBOR\Build6391</div>
                  <div className="text-gray-300">set <span className="text-orange-400">PAK_SOURCE</span>=%1</div>
                  <div className="text-gray-300 mt-2">REM Clear existing PAKs</div>
                  <div className="text-gray-300">del /Q "<span className="text-orange-400">%OPENBOR_DIR%\Paks\*.*</span>"</div>
                  <div className="text-gray-300 mt-2">REM Copy target PAK</div>
                  <div className="text-gray-300">copy "<span className="text-orange-400">%PAK_SOURCE%</span>" "<span className="text-orange-400">%OPENBOR_DIR%\Paks\</span>"</div>
                  <div className="text-gray-300 mt-2">REM Launch engine</div>
                  <div className="text-gray-300">start "" "<span className="text-orange-400">%OPENBOR_DIR%\OpenBOR.exe</span>"</div>
                </div>
                <p className="text-xs text-gray-500 mt-3">In LaunchBox, set the "Emulator" to this batch script. The PAK file becomes the "ROM" that LaunchBox passes as <code className="text-orange-400">%1</code>.</p>
              </div>

              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5 mb-6">
                <h3 className="text-white font-semibold mb-4">3.2 Unified Controller Config (Master Config Method)</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-4">
                  Because each PAK stores its controller config in its own save directory, a new PAK will always require re-mapping controls. The solution is a <strong className="text-white">master config copy</strong> step in your wrapper script.
                </p>
                <div className="bg-[#0a0a0f] rounded-lg p-4 font-mono text-sm border border-purple-900/20">
                  <div className="text-gray-500 mb-2">REM Add to wrapper script after PAK copy</div>
                  <div className="text-gray-300">set <span className="text-orange-400">GAME_NAME</span>=%~n1</div>
                  <div className="text-gray-300">set <span className="text-orange-400">SAVE_DIR</span>=%OPENBOR_DIR%\Saves\%GAME_NAME%</div>
                  <div className="text-gray-300">if not exist "<span className="text-orange-400">%SAVE_DIR%</span>" mkdir "<span className="text-orange-400">%SAVE_DIR%</span>"</div>
                  <div className="text-gray-300">copy "<span className="text-orange-400">%OPENBOR_DIR%\master.cfg</span>" "<span className="text-orange-400">%SAVE_DIR%\default.cfg</span>"</div>
                </div>
                <p className="text-xs text-gray-500 mt-3">Configure your arcade controls once in <code className="text-orange-400">master.cfg</code>, then the script automatically applies it to every new PAK's save directory on first launch.</p>
              </div>
            </section>

            {/* Advanced Scripting */}
            <section id="advanced-scripting">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Advanced Scripting</h2>

              <p className="text-gray-300 leading-relaxed mb-6">
                OpenBOR supports a C-derivative scripting interpreter that allows PAK creators to override nearly every engine limitation. For cabinet builders, understanding the scripting architecture is essential for diagnosing crashes and performance issues.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-[#111118] rounded-xl border border-red-900/30 p-5">
                  <h3 className="text-red-400 font-semibold mb-3">⚠️ The 200Hz Logic Loop</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    OpenBOR's engine update rate is fixed at approximately <strong className="text-white">200 frames per second</strong>. Any logic placed in an <code className="text-orange-400">updated.c</code> script function executes 200 times per second.
                  </p>
                  <div className="bg-red-900/20 rounded-lg p-3 text-xs text-red-300">
                    A NULL pointer error or unoptimized nested loop in <code>updated.c</code> triggers 200 times per second → hard crash or severe frame drops.
                  </div>
                </div>
                <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5">
                  <h3 className="text-purple-400 font-semibold mb-3">Input Priority Hierarchy</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    OpenBOR processes input through a strict, hard-coded hierarchy. External tools must operate as signal normalizers only — never inject logic states directly.
                  </p>
                  <ol className="space-y-1 text-xs text-gray-400 list-decimal list-inside">
                    <li><code className="text-orange-400">inputall</code> script — runs before engine key handling</li>
                    <li>Level keyscript — stage-specific input logic</li>
                    <li>Entity keyscript — character-specific input logic</li>
                    <li>Global scripts — general input monitoring</li>
                    <li>Default engine action — native response</li>
                  </ol>
                </div>
              </div>
            </section>

            {/* Migration Protocols */}
            <section id="migration-protocols">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Migration Protocols</h2>

              <p className="text-gray-300 leading-relaxed mb-6">
                Upgrading an OpenBOR PAK from a legacy engine to a modern version is a high-risk operation. Never attempt a direct jump from a legacy build to 4.0. Use the <strong className="text-white">Pit Stop Migration Method</strong>.
              </p>

              <div className="bg-[#111118] rounded-xl border border-purple-900/30 p-5 mb-6">
                <h3 className="text-white font-semibold mb-4">The Pit Stop Migration Method</h3>
                <div className="space-y-4">
                  {[
                    { stop: "Stop 1", build: "Build 4153", purpose: "Console parity check for legacy logic. Verify all scripts run without errors on the 3.0-era foundation." },
                    { stop: "Stop 2", build: "Build 6391", purpose: "Validates the script interpreter and SDL 2.0 backend. Catch input and audio regressions here." },
                    { stop: "Stop 3", build: "Build 7530+", purpose: "Modern object-centric migration. Re-verify all saved global variables and physics behavior." },
                  ].map(({ stop, build, purpose }) => (
                    <div key={stop} className="flex gap-4">
                      <div className="flex-shrink-0 w-20 text-center">
                        <div className="text-orange-400 font-semibold text-sm">{stop}</div>
                        <div className="text-gray-500 text-xs font-mono">{build}</div>
                      </div>
                      <div className="flex-1 border-l border-purple-900/30 pl-4">
                        <p className="text-gray-300 text-sm">{purpose}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-[#111118] rounded-xl border border-yellow-900/30 p-5">
                  <h3 className="text-yellow-400 font-semibold mb-3">Zombie Variables</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    OpenBOR 4.0 introduced strict type separation. A <strong className="text-white">Zombie Variable</strong> occurs when a saved game loads a value as a String that the new engine expects to be an Integer.
                  </p>
                  <div className="bg-[#0a0a0f] rounded-lg p-3 font-mono text-xs text-gray-300 border border-yellow-900/20">
                    <div className="text-gray-500">// Headless Boot type check</div>
                    <div>if(typeof(myVar) != <span className="text-orange-400">VT_INTEGER</span>) {'{'}</div>
                    <div className="ml-4">log(<span className="text-green-400">"ZOMBIE: myVar is not integer"</span>);</div>
                    <div>{'}'}</div>
                  </div>
                </div>
                <div className="bg-[#111118] rounded-xl border border-red-900/30 p-5">
                  <h3 className="text-red-400 font-semibold mb-3">Ebox Misalignment</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-3">
                    Between Build 6391 and 4.0, gravity handling changed from integer checks to bitwise flags. If the legacy translation layer fails, entities may fail to bounce, completely breaking hit detection.
                  </p>
                  <p className="text-gray-500 text-xs">
                    Use the engine's native visual debugger to verify Attack Box (Red) and Body Box (Blue) positions. Enable <code className="text-orange-400">PROPERTY_ACCESS_DUMP</code> to serialize entity coordinates to <code className="text-orange-400">OpenBorLog.txt</code>.
                  </p>
                </div>
              </div>

              {/* Video 3 — Collision Debug */}
              <div className="bg-[#111118] rounded-xl border border-purple-900/30 overflow-hidden">
                <div className="bg-purple-900/20 px-5 py-3 border-b border-purple-900/30">
                  <h3 className="text-purple-300 font-semibold text-sm">OpenBOR Native Collision and Range Debug Tools</h3>
                </div>
                <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/GpLQ--OATL0"
                    title="OpenBOR Collision and Range Debug"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <div className="px-5 py-3">
                  <p className="text-xs text-gray-500">How to access OpenBOR's native visual debugger to verify entity box positions — essential for diagnosing Ebox misalignment after engine migrations.</p>
                </div>
              </div>
            </section>

            {/* Top Titles */}
            <section id="top-titles">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Top OpenBOR Titles</h2>
              <p className="text-gray-300 leading-relaxed mb-6">
                The OpenBOR community has produced hundreds of PAK modules. These are among the most polished and well-regarded titles for arcade cabinet use.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-purple-900/30">
                      <th className="text-left py-3 pr-4 text-gray-400 font-medium">Title</th>
                      <th className="text-left py-3 pr-4 text-gray-400 font-medium">Based On</th>
                      <th className="text-left py-3 pr-4 text-gray-400 font-medium">Recommended Build</th>
                      <th className="text-left py-3 text-gray-400 font-medium">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-purple-900/20">
                    {[
                      { title: "TMNT: Rescue-Palooza!", based: "Teenage Mutant Ninja Turtles", build: "Build 4153", notes: "Requires legacy 3.0 build. Severe glitches on 6412+." },
                      { title: "Night Slashers X", based: "Night Slashers (Data East)", build: "Build 6391", notes: "Heavily modified with custom mechanics." },
                      { title: "Streets of Rage Remake", based: "Streets of Rage series", build: "Build 6391", notes: "Community classic. Extensive character roster." },
                      { title: "Final Fight: Double Impact", based: "Final Fight (Capcom)", build: "Build 6391", notes: "Faithful recreation with expanded content." },
                      { title: "Double Dragon Advance", based: "Double Dragon", build: "Build 7530+", notes: "Uses modern scripting features." },
                      { title: "The Punisher: No Mercy", based: "The Punisher (Capcom)", build: "Build 6391", notes: "Marvel characters, arcade-faithful gameplay." },
                      { title: "Cadillacs & Dinosaurs X", based: "Cadillacs and Dinosaurs", build: "Build 6391", notes: "Expanded roster, additional stages." },
                      { title: "Golden Axe: The Duel Reborn", based: "Golden Axe (Sega)", build: "Build 7530+", notes: "Object-centric scripting. Modern build required." },
                    ].map(({ title, based, build, notes }) => (
                      <tr key={title}>
                        <td className="py-3 pr-4 text-white font-medium">{title}</td>
                        <td className="py-3 pr-4 text-gray-400">{based}</td>
                        <td className="py-3 pr-4 text-orange-400 font-mono text-xs">{build}</td>
                        <td className="py-3 text-gray-500 text-xs">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Troubleshooting</h2>
              <div className="space-y-4">
                {[
                  {
                    issue: "Game crashes immediately on launch",
                    cause: "Wrong engine build for the PAK",
                    fix: "Identify the PAK's required build era from its release notes. Try Build 4153 for pre-2015 PAKs, Build 6391 for 2015–2020 PAKs, Build 7530+ for modern PAKs.",
                  },
                  {
                    issue: "Audio glitches, missing sounds, or wrong music",
                    cause: "SDL audio backend mismatch between build eras",
                    fix: "Build 4153 uses SDL 1.2 audio. Build 6391+ uses SDL 2.0. A PAK developed on SDL 1.2 may have audio issues on SDL 2.0 builds. Step down to Build 4153.",
                  },
                  {
                    issue: "Controls not working after adding a new PAK",
                    cause: "New PAK has no controller config in its save directory",
                    fix: "Copy your master.cfg to the new PAK's Saves/[gamename]/ directory, or add the master config copy step to your LaunchBox wrapper script.",
                  },
                  {
                    issue: "Hit detection broken — attacks pass through enemies",
                    cause: "Ebox misalignment from engine migration",
                    fix: "Enable the native visual debugger to verify Attack Box (Red) and Body Box (Blue) positions. Use PROPERTY_ACCESS_DUMP to log entity coordinates to OpenBorLog.txt.",
                  },
                  {
                    issue: "Severe frame drops or hard freeze during gameplay",
                    cause: "Unoptimized updated.c script executing at 200Hz",
                    fix: "Check the PAK's updated.c script for NULL pointer dereferences or nested loops. Any error in this function triggers 200 times per second.",
                  },
                  {
                    issue: "Input soft-locks — game stops responding to controls",
                    cause: "External tool bypassing OpenBOR's input hierarchy",
                    fix: "Ensure any input abstraction layer operates as a signal normalizer only. Never inject logic states directly into OpenBOR's input buffer — this breaks keyscript processing.",
                  },
                ].map(({ issue, cause, fix }) => (
                  <div key={issue} className="bg-[#111118] rounded-xl border border-purple-900/30 p-5">
                    <h3 className="text-white font-semibold mb-2">{issue}</h3>
                    <div className="grid sm:grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-red-400 font-medium text-xs uppercase tracking-wider">Cause</span>
                        <p className="text-gray-400 mt-1">{cause}</p>
                      </div>
                      <div>
                        <span className="text-green-400 font-medium text-xs uppercase tracking-wider">Fix</span>
                        <p className="text-gray-400 mt-1">{fix}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Legal */}
            <section id="legal">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">Legal & Compliance</h2>
              <div className="bg-[#111118] rounded-xl border border-yellow-900/30 p-6">
                <h3 className="text-yellow-400 font-semibold mb-4">Important Legal Notice</h3>
                <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
                  <p>
                    <strong className="text-white">OpenBOR itself is free and open-source software</strong> released under the BSD license. Downloading and using the engine is entirely legal.
                  </p>
                  <p>
                    <strong className="text-white">PAK files vary in legal status.</strong> Some PAKs are entirely original works created by the community. Others use assets (sprites, music, character designs) from copyrighted commercial games. The legality of these PAKs depends on the jurisdiction and the nature of the assets used.
                  </p>
                  <p>
                    <strong className="text-white">We do not provide, link to, or endorse PAK downloads.</strong> This guide covers engine setup and configuration only. Obtain PAK files through legitimate community sources and verify their licensing status independently.
                  </p>
                  <p>
                    Always verify the laws in your jurisdiction regarding fan-made content that incorporates copyrighted assets.
                  </p>
                </div>
              </div>
            </section>

            {/* More Guides */}
            <section id="more-guides">
              <h2 className="text-3xl font-bold text-white mb-6 pb-3 border-b border-purple-900/30">More Emulator Guides</h2>
              <p className="text-gray-400 mb-6">Explore our other arcade cabinet emulation guides:</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "MAME", path: "/emulation-guides/mame", desc: "Classic arcade hardware" },
                  { name: "TeknoParrot", path: "/emulation-guides/teknoparrot", desc: "Modern PC arcade boards" },
                  { name: "Flycast", path: "/emulation-guides/flycast", desc: "Dreamcast / NAOMI / Atomiswave" },
                  { name: "Redream", path: "/emulation-guides/redream", desc: "Sega Dreamcast standalone" },
                  { name: "ScummVM", path: "/emulation-guides/scummvm", desc: "Classic PC adventure games" },
                  { name: "RetroArch", path: "/emulation-guides/retroarch", desc: "Universal emulation frontend" },
                ].map(({ name, path, desc }) => (
                  <Link key={name} href={path} className="bg-[#111118] rounded-xl border border-purple-900/30 p-4 hover:border-purple-500/50 hover:bg-purple-900/10 transition-all group">
                    <div className="text-white font-semibold group-hover:text-purple-300 transition-colors">{name}</div>
                    <div className="text-gray-500 text-sm mt-1">{desc}</div>
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-center">
                <Link href="/emulation-guides" className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-colors">
                  View All Emulation Guides →
                </Link>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
