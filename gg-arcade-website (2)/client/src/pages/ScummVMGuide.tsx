import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const SCUMMVM_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/SCUMMVMClearLogo_a75baaca.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "core-setup", label: "Step 1: Core Setup" },
  { id: "arcade-config", label: "Step 2: Arcade Configuration" },
  { id: "advanced-tuning", label: "Step 3: Advanced Tuning" },
  { id: "top-titles", label: "Top ScummVM Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "more-guides", label: "More Emulator Guides" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "ScummVM",
      "applicationCategory": "GameApplication",
      "operatingSystem": "Windows, Linux, macOS, Android, iOS",
      "description": "ScummVM is a powerful re-implementation of classic point-and-click adventure game engines, allowing modern systems to run LucasArts and Sierra On-Line classics like Monkey Island, Day of the Tentacle, and King's Quest.",
      "url": "https://www.scummvm.org",
      "softwareVersion": "Latest Stable",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    },
    {
      "@type": "HowTo",
      "name": "How to Set Up ScummVM for an Arcade Cabinet",
      "description": "Complete step-by-step guide to installing and configuring ScummVM for arcade cabinet use, covering game file setup, joystick-to-mouse mapping, CRT shaders, and LaunchBox integration.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Download and Install ScummVM",
          "text": "Download the latest stable version of ScummVM from scummvm.org. No BIOS files required — only your original game data folders.",
        },
        {
          "@type": "HowToStep",
          "name": "Add Games and Configure Display",
          "text": "Use the GUI to add game folders. Enable fullscreen, aspect ratio correction, and OpenGL graphics mode for optimal display on arcade monitors.",
        },
        {
          "@type": "HowToStep",
          "name": "Map Arcade Controls to Mouse Input",
          "text": "Use JoyToKey or Xpadder to translate joystick movements to mouse cursor movement and arcade buttons to left/right clicks. This is the gold standard for arcade cabinet integration.",
        },
        {
          "@type": "HowToStep",
          "name": "Integrate with LaunchBox or BigBox",
          "text": "Configure your frontend to launch ScummVM with the game's target_id and -f --aspect-ratio --graphics-mode=opengl arguments for seamless kiosk-mode launching.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is ScummVM?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ScummVM is not a traditional hardware emulator. It is a re-implementation of the game engines used by classic point-and-click adventure games from LucasArts (SCUMM engine) and Sierra On-Line, allowing these games to run on modern operating systems with enhanced compatibility and features.",
          },
        },
        {
          "@type": "Question",
          "name": "Does ScummVM require BIOS files?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. ScummVM does not require any BIOS files. It only needs the original game data files from your legally owned game copies.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I use a joystick with ScummVM on an arcade cabinet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The gold standard approach is to use JoyToKey (Windows) or Xpadder to map your arcade joystick movements to mouse cursor movements and arcade buttons to mouse clicks. ScummVM also has a built-in joystick option (--joystick=0) but external mapping tools provide better precision.",
          },
        },
        {
          "@type": "Question",
          "name": "What games does ScummVM support?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ScummVM supports hundreds of classic adventure games including the entire Monkey Island series, Day of the Tentacle, Sam & Max Hit the Road, Full Throttle, Grim Fandango, King's Quest series, Space Quest series, Leisure Suit Larry, Police Quest, Broken Sword, and many more.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I integrate ScummVM with LaunchBox?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Configure LaunchBox to use ScummVM as the emulator and pass the game's target_id with arguments: scummvm.exe [target_id] -f --aspect-ratio --graphics-mode=opengl. LaunchBox 13.15+ supports native ScummVM auto-importing.",
          },
        },
      ],
    },
  ],
};

export default function ScummVMGuide() {
  const [activeSection, setActiveSection] = useState("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    document.title = "ScummVM Setup Guide for Arcade Cabinets | Classic Adventure Games | G&G Arcade";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Complete ScummVM setup guide for arcade cabinets. Learn joystick-to-mouse mapping, CRT shaders, LaunchBox integration, and how to run Monkey Island, Day of the Tentacle, and 400+ classic adventure games on your custom arcade build.");
    }
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify(jsonLd);
    document.head.appendChild(script);
    return () => {
      document.title = "Custom Arcade Cabinets | G&G Arcade | Retro Gaming Machines";
      document.head.removeChild(script);
    };
  }, []);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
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

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (!q.trim()) { setSearchResults([]); return; }
    const lower = q.toLowerCase();
    const matches = tocSections
      .filter((s) => s.label.toLowerCase().includes(lower))
      .map((s) => s.label);
    setSearchResults(matches);
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setSearchResults([]);
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-[#0d0d14] text-gray-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <div className="relative bg-gradient-to-br from-[#0d1a0d] via-[#0d1a12] to-[#0d0d14] border-b border-green-900/30 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-green-400 transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/emulation-guides" className="hover:text-green-400 transition-colors">Emulation Guides</Link>
            <span className="mx-2">/</span>
            <span className="text-green-400">ScummVM</span>
          </nav>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-24 h-24 rounded-xl bg-white/5 border border-green-900/30 flex items-center justify-center p-3 flex-shrink-0">
              <img src={SCUMMVM_LOGO} alt="ScummVM Logo" className="w-full h-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-green-900/40 text-green-400 border border-green-700/40">Game Engine</span>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-purple-900/40 text-purple-400 border border-purple-700/40">No BIOS Required</span>
                <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-900/40 text-blue-400 border border-blue-700/40">400+ Games</span>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">ScummVM</h1>
              <p className="text-gray-400 text-lg max-w-2xl">The definitive engine re-implementation for classic LucasArts and Sierra adventure games. Run Monkey Island, Day of the Tentacle, Sam & Max, and 400+ more on your arcade cabinet — no BIOS required.</p>
            </div>
          </div>
          {/* Quick Facts */}
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Platform", value: "Classic PC / Multi" },
              { label: "Engine Type", value: "Game Engine Re-impl." },
              { label: "BIOS Required", value: "No" },
              { label: "Input", value: "Mouse / Joystick-to-Mouse" },
              { label: "Frontend", value: "LaunchBox / BigBox" },
              { label: "Graphics Mode", value: "OpenGL (Recommended)" },
              { label: "Shaders", value: "GLSL / CRT Support" },
              { label: "OS", value: "Windows / Linux / macOS" },
            ].map((f) => (
              <div key={f.label} className="bg-white/5 border border-green-900/20 rounded-lg p-3">
                <div className="text-xs text-gray-500 mb-1">{f.label}</div>
                <div className="text-sm font-semibold text-green-300">{f.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="lg:w-72 flex-shrink-0">
            <div className="sticky top-6 space-y-4">
              {/* Search */}
              <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Search This Guide</div>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Search ScummVM topics..."
                    className="w-full bg-white/5 border border-green-900/30 rounded-lg px-3 py-2 text-sm text-gray-200 placeholder-gray-500 focus:outline-none focus:border-green-500"
                  />
                  {searchResults.length > 0 && (
                    <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a2e] border border-green-900/30 rounded-lg overflow-hidden z-10">
                      {searchResults.map((r) => (
                        <button key={r} onClick={() => scrollTo(tocSections.find((s) => s.label === r)?.id || "")} className="w-full text-left px-3 py-2 text-sm text-green-300 hover:bg-green-900/20 transition-colors">
                          {r}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              {/* TOC */}
              <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Table of Contents</div>
                <nav className="space-y-1">
                  {tocSections.map((s) => (
                    <button key={s.id} onClick={() => scrollTo(s.id)} className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${activeSection === s.id ? "bg-green-900/30 text-green-300 font-medium" : "text-gray-400 hover:text-gray-200 hover:bg-white/5"}`}>
                      {s.label}
                    </button>
                  ))}
                </nav>
              </div>
              {/* Quick Facts Sidebar */}
              <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Quick Facts</div>
                <div className="space-y-2 text-sm">
                  {[
                    ["Platform", "Classic PC / Multi"],
                    ["Emulator", "ScummVM (Latest Stable)"],
                    ["OS", "Windows / Linux / macOS"],
                    ["BIOS Required", "No"],
                    ["ROM Format", "Original game folders"],
                    ["Input", "Mouse / Joystick-to-Mouse"],
                    ["Frontend", "LaunchBox / BigBox"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between">
                      <span className="text-gray-500">{k}</span>
                      <span className="text-gray-200 font-medium text-right">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0 space-y-12">

            {/* Overview */}
            <section id="overview">
              <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 leading-relaxed mb-4">
                  ScummVM is not a traditional hardware emulator. Rather than recreating the internals of a specific piece of hardware, ScummVM is a <strong className="text-green-400">re-implementation of the game engines</strong> used by classic point-and-click adventure games — primarily the SCUMM engine developed by LucasArts and the AGI/SCI engines used by Sierra On-Line. The result is that games originally written for DOS, Amiga, Atari ST, and other platforms run natively on modern operating systems with enhanced compatibility, higher resolutions, and improved audio.
                </p>
                <p className="text-gray-300 leading-relaxed mb-4">
                  For arcade cabinet builders, ScummVM represents a unique opportunity. Bartop cabinets, cocktail tables, and multi-game cabinets can offer a curated selection of classic adventure games alongside traditional arcade titles — and ScummVM's LaunchBox integration makes this seamless. The primary challenge is input: these games were designed for mouse-driven interfaces, and adapting them to joystick and button controls requires a specific approach covered in detail in Step 2.
                </p>
                <div className="bg-green-900/20 border border-green-700/30 rounded-xl p-5 mt-6">
                  <div className="text-green-400 font-bold text-sm uppercase tracking-wider mb-2">If You Only Remember One Thing</div>
                  <p className="text-gray-200">ScummVM requires no BIOS files — only your original game data folders. The single most important configuration step for arcade cabinets is using <strong>JoyToKey or Xpadder</strong> to map your joystick to mouse movement. Without this, point-and-click games are unplayable on arcade hardware.</p>
                </div>
              </div>
            </section>

            {/* Step 1: Core Setup */}
            <section id="core-setup">
              <h2 className="text-2xl font-bold text-white mb-6">Step 1: Core Setup</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">1.1 Acquisition and Version Selection</h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    Always use the <strong className="text-white">latest stable version</strong> of ScummVM from the official website at scummvm.org. The project is continuously updated with new engine re-implementations and bug fixes. Select the correct build for your operating system — Windows users should download the 64-bit installer.
                  </p>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Version Selection Guide</div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Version</th>
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Recommendation</th>
                            <th className="text-left py-2 text-gray-400 font-medium">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {[
                            ["Latest Stable", "✅ Recommended", "Best compatibility, fully tested"],
                            ["Daily Build", "⚠️ Advanced users only", "Newer engine support, may have bugs"],
                            ["Older releases", "❌ Avoid", "Missing engine support and bug fixes"],
                          ].map(([v, r, n]) => (
                            <tr key={v}>
                              <td className="py-2 pr-4 text-green-300 font-mono text-xs">{v}</td>
                              <td className="py-2 pr-4 text-gray-200">{r}</td>
                              <td className="py-2 text-gray-400">{n}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">1.2 Game Files — No BIOS Required</h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    ScummVM does not require BIOS files. It only needs the <strong className="text-white">original game data files</strong> from your legally owned copies. These are typically found in the installation directory of the original game. Copy each game's folder to a designated location on your arcade cabinet system — for example, <code className="bg-white/10 px-1 rounded text-green-300">C:\Games\ScummVM\</code> with a subfolder for each title.
                  </p>
                  <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-4">
                    <div className="text-amber-400 font-bold text-sm mb-1">Important: Legal Compliance</div>
                    <p className="text-gray-300 text-sm">We do not provide, link to, or endorse game file downloads. You must legally own the original games. Many ScummVM-compatible titles are available for purchase on GOG.com, which provides DRM-free versions that work directly with ScummVM.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">1.3 Adding Games and Initial Configuration</h3>
                  <p className="text-gray-300 leading-relaxed mb-3">Launch ScummVM and use the GUI to add your games:</p>
                  <ol className="space-y-2 text-gray-300 text-sm mb-4">
                    <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">1.</span><span>Click <strong>Add Game</strong> and navigate to the folder containing your game files. ScummVM auto-detects the game and engine.</span></li>
                    <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">2.</span><span>Once added, right-click the game and select <strong>Edit Game</strong> to access per-game settings.</span></li>
                    <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">3.</span><span>Note the <strong>Game ID (target_id)</strong> shown in the game properties — you will need this for LaunchBox integration.</span></li>
                    <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">4.</span><span>In Global Options → Graphics, set <strong>Graphics Mode to OpenGL</strong> and enable <strong>Aspect Ratio Correction</strong>.</span></li>
                  </ol>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Configuration File Location</div>
                    <p className="text-gray-300 text-sm">All settings are stored in <code className="bg-white/10 px-1 rounded text-green-300">scummvm.ini</code>, located at <code className="bg-white/10 px-1 rounded text-green-300">%APPDATA%\ScummVM\scummvm.ini</code> on Windows. Back this file up after configuring your setup.</p>
                  </div>
                </div>

                {/* Video 1 */}
                <div className="bg-white/5 border border-green-900/20 rounded-xl overflow-hidden">
                  <div className="bg-green-900/20 px-4 py-3 border-b border-green-900/20">
                    <div className="text-sm font-semibold text-green-300">Video Tutorial: ScummVM + LaunchBox Integration</div>
                    <div className="text-xs text-gray-500 mt-0.5">Unbroken Software — Complete LaunchBox 13.15 native ScummVM setup</div>
                  </div>
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/xT76hvUrJ_A"
                      title="ScummVM - LaunchBox Tutorial"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Step 2: Arcade Configuration */}
            <section id="arcade-config">
              <h2 className="text-2xl font-bold text-white mb-6">Step 2: Arcade-Specific Configuration</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">2.1 Command-Line Arguments for Automation</h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    For seamless LaunchBox or Hyperspin integration, ScummVM accepts command-line arguments that allow games to launch directly with specific settings — no GUI interaction required.
                  </p>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Essential Command-Line Arguments</div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Argument</th>
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Effect</th>
                            <th className="text-left py-2 text-gray-400 font-medium">Example</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {[
                            ["[target_id]", "Launch specific game directly", "scummvm.exe monkey"],
                            ["-f / --fullscreen", "Launch in fullscreen mode", "scummvm.exe monkey -f"],
                            ["--aspect-ratio", "Force original 4:3 aspect ratio", "scummvm.exe monkey -f --aspect-ratio"],
                            ["--graphics-mode=opengl", "Use OpenGL renderer (recommended)", "scummvm.exe monkey --graphics-mode=opengl"],
                            ["--no-console", "Hide background terminal window", "scummvm.exe monkey -f --no-console"],
                            ["--joystick=0", "Enable basic joystick support", "scummvm.exe monkey --joystick=0"],
                          ].map(([arg, effect, ex]) => (
                            <tr key={arg}>
                              <td className="py-2 pr-4 font-mono text-xs text-green-300">{arg}</td>
                              <td className="py-2 pr-4 text-gray-300">{effect}</td>
                              <td className="py-2 font-mono text-xs text-gray-400">{ex}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="mt-4 bg-green-900/20 rounded-lg p-3">
                      <div className="text-xs font-semibold text-green-400 mb-1">Recommended LaunchBox Launch String</div>
                      <code className="text-xs text-gray-200 font-mono">scummvm.exe [target_id] -f --aspect-ratio --graphics-mode=opengl --no-console</code>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">2.2 Input Mapping: The Arcade Challenge</h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    This is the most critical configuration step for arcade cabinet integration. Classic adventure games are designed entirely for mouse input — cursor movement, left-click to interact, right-click to examine. An arcade joystick and buttons must be translated into this mouse-driven interface.
                  </p>
                  <div className="bg-red-900/20 border border-red-700/30 rounded-xl p-4 mb-4">
                    <div className="text-red-400 font-bold text-sm mb-1">The Core Problem</div>
                    <p className="text-gray-300 text-sm">ScummVM's built-in joystick support (<code className="bg-white/10 px-1 rounded">--joystick=0</code>) maps the joystick to cursor movement but lacks the precision and configurability needed for a comfortable arcade experience. For serious arcade cabinet use, external mapping tools are required.</p>
                  </div>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Joystick-to-Mouse Mapping Solutions</div>
                    <div className="space-y-4">
                      <div>
                        <div className="text-green-300 font-semibold text-sm mb-1">JoyToKey (Windows) — Recommended</div>
                        <p className="text-gray-400 text-sm">Maps joystick axes to mouse cursor movement with configurable speed and acceleration. Map Button 1 to left mouse click, Button 2 to right mouse click. Runs in the background and works with any arcade encoder board.</p>
                      </div>
                      <div>
                        <div className="text-green-300 font-semibold text-sm mb-1">Xpadder (Windows)</div>
                        <p className="text-gray-400 text-sm">Similar to JoyToKey with a more visual interface. Supports per-game profiles, making it easy to switch between different button layouts for different ScummVM titles.</p>
                      </div>
                      <div>
                        <div className="text-green-300 font-semibold text-sm mb-1">Recommended Button Mapping</div>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {[
                            ["Joystick", "Mouse cursor movement"],
                            ["Button 1", "Left mouse click (interact)"],
                            ["Button 2", "Right mouse click (examine)"],
                            ["Button 3", "F5 (in-game menu / save)"],
                            ["Button 4", "Escape (exit to launcher)"],
                            ["Button 5", "Space (skip dialogue)"],
                          ].map(([btn, action]) => (
                            <div key={btn} className="flex justify-between text-xs">
                              <span className="text-green-300 font-mono">{btn}</span>
                              <span className="text-gray-400">{action}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">2.3 Graphics and CRT Shaders</h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    ScummVM offers robust graphics options for arcade monitor optimization, including GLSL shader support for authentic CRT aesthetics.
                  </p>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Graphics Configuration</div>
                    <div className="space-y-3 text-sm">
                      <div className="flex gap-3">
                        <span className="text-green-400 font-bold flex-shrink-0">Graphics Mode:</span>
                        <span className="text-gray-300"><code className="bg-white/10 px-1 rounded text-green-300">opengl</code> is the recommended mode for modern arcade hardware. Enables hardware acceleration and shader support.</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-green-400 font-bold flex-shrink-0">Aspect Ratio:</span>
                        <span className="text-gray-300">Always enable <code className="bg-white/10 px-1 rounded text-green-300">--aspect-ratio</code> to prevent classic 4:3 games from stretching on widescreen arcade monitors.</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-green-400 font-bold flex-shrink-0">CRT Shaders:</span>
                        <span className="text-gray-300">Apply GLSL shaders via <code className="bg-white/10 px-1 rounded text-green-300">--shader=[path]</code> or through GUI Settings → Graphics → Shader. Popular choices: <code className="bg-white/10 px-1 rounded text-green-300">crt-geom</code>, <code className="bg-white/10 px-1 rounded text-green-300">crt-lonescreen</code>.</span>
                      </div>
                      <div className="flex gap-3">
                        <span className="text-green-400 font-bold flex-shrink-0">Stretch Mode:</span>
                        <span className="text-gray-300">Set to <strong>Fit to window (keep aspect ratio)</strong> in Global Options for clean letterboxed display on widescreen monitors.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video 2 */}
                <div className="bg-white/5 border border-green-900/20 rounded-xl overflow-hidden">
                  <div className="bg-green-900/20 px-4 py-3 border-b border-green-900/20">
                    <div className="text-sm font-semibold text-green-300">Video Tutorial: ScummVM via RetroArch Core</div>
                    <div className="text-xs text-gray-500 mt-0.5">Alternative setup using the RetroArch ScummVM core for unified frontend management</div>
                  </div>
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/IW-z2wSgBuo"
                      title="RetroArch - How to Setup: ScummVM"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Step 3: Advanced Tuning */}
            <section id="advanced-tuning">
              <h2 className="text-2xl font-bold text-white mb-6">Step 3: Advanced Tuning & Edge Cases</h2>

              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">3.1 Kiosk Mode and Frontend Integration</h3>
                  <p className="text-gray-300 leading-relaxed mb-4">
                    For a fully integrated arcade experience, ScummVM games should launch directly from LaunchBox or BigBox without showing the ScummVM launcher GUI. LaunchBox 13.15+ supports native ScummVM auto-importing, which is the recommended approach.
                  </p>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">LaunchBox Integration Steps</div>
                    <ol className="space-y-2 text-sm text-gray-300">
                      <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">1.</span><span>In LaunchBox, go to <strong>Tools → Manage Emulators → Add</strong>. Set the emulator path to <code className="bg-white/10 px-1 rounded text-green-300">scummvm.exe</code>.</span></li>
                      <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">2.</span><span>Set the <strong>Default Command-Line Parameters</strong> to: <code className="bg-white/10 px-1 rounded text-green-300">-f --aspect-ratio --graphics-mode=opengl --no-console</code></span></li>
                      <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">3.</span><span>When importing games, use the game's <strong>target_id</strong> (visible in ScummVM's game properties) as the ROM file name.</span></li>
                      <li className="flex gap-3"><span className="text-green-400 font-bold flex-shrink-0">4.</span><span>LaunchBox 13.15+: Use <strong>Tools → Import ScummVM Games</strong> for automatic detection and import of all added ScummVM titles.</span></li>
                    </ol>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">3.2 ScummVM Directory Structure</h3>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Path / File</th>
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Purpose</th>
                            <th className="text-left py-2 text-gray-400 font-medium">Notes</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {[
                            ["scummvm.exe", "Main executable", "Run directly or via frontend"],
                            ["%APPDATA%\\ScummVM\\scummvm.ini", "Configuration file", "All global and per-game settings"],
                            ["C:\\Games\\ScummVM\\[game_folder]\\", "Game data files", "One subfolder per game"],
                            ["shaders\\", "GLSL shader files", ".glsl files for CRT effects"],
                            ["%APPDATA%\\ScummVM\\saves\\", "Save game files", "Backed up automatically"],
                          ].map(([path, purpose, notes]) => (
                            <tr key={path}>
                              <td className="py-2 pr-4 font-mono text-xs text-green-300">{path}</td>
                              <td className="py-2 pr-4 text-gray-300">{purpose}</td>
                              <td className="py-2 text-gray-400 text-xs">{notes}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-green-300 mb-3">3.3 Essential Hotkeys for Arcade Cabinets</h3>
                  <div className="bg-white/5 border border-green-900/20 rounded-xl p-4">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Hotkey</th>
                            <th className="text-left py-2 pr-4 text-gray-400 font-medium">Function</th>
                            <th className="text-left py-2 text-gray-400 font-medium">Cabinet Mapping Tip</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {[
                            ["F5", "Open in-game menu (save/load)", "Map to a dedicated button"],
                            ["Escape", "Exit to ScummVM launcher", "Map to coin/exit button"],
                            ["Space", "Skip dialogue / pause", "Map to Button 5 or 6"],
                            ["Ctrl+F5", "Open ScummVM global menu", "Advanced users only"],
                            ["Alt+F4", "Close ScummVM entirely", "Map to admin exit combo"],
                            ["Ctrl+Z", "Undo last action (some games)", "Optional mapping"],
                          ].map(([key, fn, tip]) => (
                            <tr key={key}>
                              <td className="py-2 pr-4 font-mono text-xs text-green-300">{key}</td>
                              <td className="py-2 pr-4 text-gray-300">{fn}</td>
                              <td className="py-2 text-gray-400 text-xs">{tip}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Video 3 */}
                <div className="bg-white/5 border border-green-900/20 rounded-xl overflow-hidden">
                  <div className="bg-green-900/20 px-4 py-3 border-b border-green-900/20">
                    <div className="text-sm font-semibold text-green-300">Video Tutorial: ScummVM Advanced Setup & Game Showcase</div>
                    <div className="text-xs text-gray-500 mt-0.5">90s point-and-click adventure games — configuration, CRT shaders, and game showcase on Steam Deck</div>
                  </div>
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/jacbxexk8Eg"
                      title="ScummVM Tutorial and Guide! 90's Point and Click Adventure Games"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Top Titles */}
            <section id="top-titles">
              <h2 className="text-2xl font-bold text-white mb-6">Top ScummVM Titles for Arcade Cabinets</h2>
              <p className="text-gray-400 mb-4 text-sm">These are among the most popular and well-supported titles in ScummVM. All require legally owned game files.</p>
              <div className="bg-white/5 border border-green-900/20 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-green-900/20 border-b border-green-900/30">
                        <th className="text-left py-3 px-4 text-gray-300 font-semibold">Game</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-semibold">Developer</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-semibold">Engine</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-semibold">Target ID</th>
                        <th className="text-left py-3 px-4 text-gray-300 font-semibold">Cabinet Fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {[
                        ["The Secret of Monkey Island", "LucasArts", "SCUMM", "monkey", "⭐⭐⭐⭐⭐"],
                        ["Monkey Island 2: LeChuck's Revenge", "LucasArts", "SCUMM", "monkey2", "⭐⭐⭐⭐⭐"],
                        ["Day of the Tentacle", "LucasArts", "SCUMM", "tentacle", "⭐⭐⭐⭐⭐"],
                        ["Sam & Max Hit the Road", "LucasArts", "SCUMM", "samnmax", "⭐⭐⭐⭐⭐"],
                        ["Full Throttle", "LucasArts", "SCUMM", "ft", "⭐⭐⭐⭐"],
                        ["Grim Fandango", "LucasArts", "GrimE", "grim", "⭐⭐⭐⭐"],
                        ["Indiana Jones and the Fate of Atlantis", "LucasArts", "SCUMM", "atlantis", "⭐⭐⭐⭐"],
                        ["King's Quest VI", "Sierra On-Line", "SCI", "kq6cd", "⭐⭐⭐⭐"],
                        ["Space Quest IV", "Sierra On-Line", "SCI", "sq4cd", "⭐⭐⭐⭐"],
                        ["Broken Sword: Shadow of the Templars", "Revolution Software", "Sword1", "sword1", "⭐⭐⭐⭐"],
                        ["Maniac Mansion", "LucasArts", "SCUMM", "maniac", "⭐⭐⭐"],
                        ["Zak McKracken and the Alien Mindbenders", "LucasArts", "SCUMM", "zak", "⭐⭐⭐"],
                      ].map(([game, dev, engine, id, fit]) => (
                        <tr key={game} className="hover:bg-white/5 transition-colors">
                          <td className="py-2.5 px-4 text-gray-200 font-medium">{game}</td>
                          <td className="py-2.5 px-4 text-gray-400">{dev}</td>
                          <td className="py-2.5 px-4 text-blue-300 font-mono text-xs">{engine}</td>
                          <td className="py-2.5 px-4 text-green-300 font-mono text-xs">{id}</td>
                          <td className="py-2.5 px-4 text-yellow-400 text-xs">{fit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting">
              <h2 className="text-2xl font-bold text-white mb-6">Troubleshooting</h2>
              <div className="space-y-4">
                {[
                  {
                    issue: "Resolution Mismatch / Stretching",
                    desc: "Games appear stretched or have incorrect aspect ratios on widescreen arcade monitors.",
                    fix: "Always use --aspect-ratio in your launch string. In Global Options, set Stretch Mode to 'Fit to window (keep aspect ratio)'. For 4K monitors, consider launching ScummVM at a lower native 4:3 resolution using a display resolution utility.",
                  },
                  {
                    issue: "Audio Issues — No Sound or Distorted Audio",
                    desc: "No sound, distorted audio, or incorrect musical instrument playback (especially MIDI).",
                    fix: "Ensure correct audio device is selected in ScummVM's Audio settings. For games that originally used Roland MT-32 MIDI, configure ScummVM to use FluidSynth with a high-quality SoundFont (.sf2 file) for optimal music reproduction.",
                  },
                  {
                    issue: "Cursor Lag / Input Delay",
                    desc: "Mouse cursor movement feels sluggish or unresponsive when using joystick-to-mouse mapping.",
                    fix: "Switch graphics driver to OpenGL if not already set. In JoyToKey/Xpadder, increase mouse movement speed and reduce polling interval. Close unnecessary background applications to improve system responsiveness.",
                  },
                  {
                    issue: "Game Not Launching",
                    desc: "ScummVM closes immediately or shows an error when attempting to launch a game.",
                    fix: "Verify game data files are complete and correctly located. Ensure the target_id in your launch string exactly matches the ID shown in ScummVM's game properties. Remove --no-console temporarily to see error messages in the console output.",
                  },
                  {
                    issue: "ScummVM Launcher Appears Instead of Game",
                    desc: "When launched from LaunchBox, the ScummVM GUI appears instead of launching the game directly.",
                    fix: "Verify the target_id is being passed correctly in LaunchBox's command-line parameters. The target_id must be the first argument after scummvm.exe. Check for spaces or special characters in the game ID.",
                  },
                  {
                    issue: "Save Games Not Persisting",
                    desc: "Save games are lost between sessions or cannot be found.",
                    fix: "Check that ScummVM has write permissions to its save directory (%APPDATA%\\ScummVM\\saves\\). Do not run ScummVM as administrator unless necessary, as this can redirect save paths. Back up the saves folder regularly.",
                  },
                ].map((item) => (
                  <div key={item.issue} className="bg-white/5 border border-green-900/20 rounded-xl p-5">
                    <div className="font-semibold text-white mb-1">{item.issue}</div>
                    <div className="text-gray-400 text-sm mb-2">{item.desc}</div>
                    <div className="text-green-300 text-sm"><span className="font-semibold text-green-400">Fix: </span>{item.fix}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Legal */}
            <section id="legal">
              <h2 className="text-2xl font-bold text-white mb-4">Legal & Compliance</h2>
              <div className="bg-amber-900/20 border border-amber-700/30 rounded-xl p-6">
                <p className="text-gray-300 leading-relaxed mb-3">
                  ScummVM itself is free, open-source software distributed under the GNU General Public License. The software is entirely legal to download and use.
                </p>
                <p className="text-gray-300 leading-relaxed mb-3">
                  <strong className="text-amber-400">Game files are a separate matter.</strong> You must legally own the original games to use their data files with ScummVM. Many compatible titles are available for purchase on GOG.com, which provides DRM-free versions that work directly with ScummVM without any modification.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  We do not provide, link to, or endorse game file downloads from any source. Always verify the laws in your jurisdiction regarding software ownership and backup copies.
                </p>
              </div>
            </section>

            {/* More Guides */}
            <section id="more-guides">
              <h2 className="text-2xl font-bold text-white mb-6">More Emulator Guides</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "RetroArch", path: "/emulation-guides/retroarch", desc: "Universal multi-system frontend" },
                  { name: "MAME", path: "/emulation-guides/mame", desc: "Classic arcade hardware emulation" },
                  { name: "Flycast", path: "/emulation-guides/flycast", desc: "Dreamcast / NAOMI / Atomiswave" },
                  { name: "Redream", path: "/emulation-guides/redream", desc: "Standalone Sega Dreamcast emulator" },
                  { name: "PCSX2", path: "/emulation-guides/pcsx2", desc: "PlayStation 2 emulation" },
                  { name: "TeknoParrot", path: "/emulation-guides/teknoparrot", desc: "Modern PC arcade hardware" },
                ].map((g) => (
                  <Link key={g.path} href={g.path} className="bg-white/5 border border-green-900/20 rounded-xl p-4 hover:border-green-700/40 hover:bg-green-900/10 transition-all group">
                    <div className="font-semibold text-white group-hover:text-green-300 transition-colors">{g.name}</div>
                    <div className="text-gray-400 text-sm mt-1">{g.desc}</div>
                  </Link>
                ))}
              </div>
              <div className="mt-4">
                <Link href="/emulation-guides" className="text-green-400 hover:text-green-300 text-sm font-medium transition-colors">
                  ← View All Emulation Guides
                </Link>
              </div>
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
