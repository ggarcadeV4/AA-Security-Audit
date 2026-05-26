import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { ChevronRight, Search, X, PlayCircle, AlertTriangle, CheckCircle, Info, Zap, ArrowLeft, Shield, Monitor, Gamepad2, Wrench, List, BookOpen } from "lucide-react";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/pasted_file_FB3dX7_TechnoParrotwithclearbackground._a983fc16.png";

const tocSections = [
  { id: "what-is-teknoparrot", title: "What Is TeknoParrot?" },
  { id: "preflight-foundation", title: "Phase I: Pre-Flight Foundation" },
  { id: "security-trust", title: "Phase II: Security & Trust" },
  { id: "display-input", title: "Phase III: Display & Input Architecture" },
  { id: "advanced-profiling", title: "Phase IV: Advanced Profiling" },
  { id: "arcade-hardware", title: "Arcade Hardware: Light Guns & Controls" },
  { id: "supported-platforms", title: "Supported Arcade Platforms" },
  { id: "top-titles", title: "Top TeknoParrot Titles" },
  { id: "arcade-assistant", title: "TeknoParrot & Arcade Assistant" },
  { id: "troubleshooting", title: "Troubleshooting" },
  { id: "legal-compliance", title: "Legal Compliance" },
];

export default function TeknoParrotGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeSection, setActiveSection] = useState("");
  const articleRef = useRef<HTMLDivElement>(null);

  // Search highlight logic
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
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (["SCRIPT", "STYLE", "MARK"].includes(parent.tagName)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });

    const nodes: Text[] = [];
    while (walker.nextNode()) nodes.push(walker.currentNode as Text);

    const regex = new RegExp(searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
    nodes.forEach((node) => {
      const text = node.textContent || "";
      if (!regex.test(text)) return;
      regex.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      let m: RegExpExecArray | null;
      while ((m = regex.exec(text)) !== null) {
        frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const mark = document.createElement("mark");
        mark.className = "search-highlight bg-yellow-400 text-black rounded px-0.5";
        mark.textContent = m[0];
        frag.appendChild(mark);
        last = m.index + m[0].length;
        count++;
      }
      frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode?.replaceChild(frag, node);
    });

    setMatchCount(count);
  }, [searchQuery]);

  // Active section tracking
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

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <>
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            "headline": "The Ultimate TeknoParrot Architect Guide: From Setup to Edge-Case Mastery",
            "description": "The definitive guide to TeknoParrot arcade emulator — pre-flight dependencies, antivirus exclusions, display scaling, input API selection, XML profiles, ghost process fixes, and arcade cabinet integration.",
            "author": { "@type": "Organization", "name": "G&G Arcade" },
            "publisher": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
            "url": "https://ggarcadeai.com/emulation-guides/teknoparrot",
            "breadcrumb": {
              "@type": "BreadcrumbList",
              "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ggarcadeai.com" },
                { "@type": "ListItem", "position": 2, "name": "Emulation Guides", "item": "https://ggarcadeai.com/emulation-guides" },
                { "@type": "ListItem", "position": 3, "name": "TeknoParrot Guide", "item": "https://ggarcadeai.com/emulation-guides/teknoparrot" },
              ],
            },
            "keywords": "TeknoParrot, arcade emulator, arcade cabinet, light gun, RawInput, OpenParrot, JVS, Lindbergh, Sega RingEdge, Taito Type X, Namco ES3",
          }),
        }}
      />

      <div className="min-h-screen bg-slate-950 text-white">
        {/* Hero */}
        <div className="relative bg-gradient-to-br from-slate-900 via-red-950/20 to-slate-900 border-b border-red-500/20 py-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-transparent" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <Link href="/emulation-guides" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-6 transition-colors text-sm">
              <ArrowLeft size={16} />
              Back to All Emulation Guides
            </Link>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="flex-shrink-0">
                <img
                  src={LOGO_URL}
                  alt="TeknoParrot Logo"
                  className="h-24 w-auto object-contain drop-shadow-[0_0_20px_rgba(239,68,68,0.5)]"
                />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-3">
                  <span className="px-3 py-1 bg-red-500/20 border border-red-500/40 rounded-full text-red-400 text-xs font-medium">Modern Arcade PC</span>
                  <span className="px-3 py-1 bg-orange-500/20 border border-orange-500/40 rounded-full text-orange-400 text-xs font-medium">Compatibility Layer</span>
                  <span className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/40 rounded-full text-yellow-400 text-xs font-medium">Advanced</span>
                  <span className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-full text-green-400 text-xs font-medium">Arcade Assistant Integrated</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black text-white mb-4 leading-tight">
                  The Ultimate TeknoParrot Guide
                </h1>
                <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
                  The definitive architect's guide to TeknoParrot — from pre-flight dependencies and antivirus exclusions to XML profile mastery, ghost process fixes, and arcade-perfect light gun calibration. Whether you're a first-timer or a seasoned preservationist, this guide has the exact blueprints you need.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">

            {/* Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
              <div className="lg:sticky lg:top-24 space-y-6">

                {/* Search */}
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <Search size={14} />
                    Search This Guide
                  </h3>
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search TeknoParrot topics..."
                      className="w-full bg-slate-800 border border-slate-600 rounded-lg pl-9 pr-9 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-red-500 transition-colors"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white">
                        <X size={14} />
                      </button>
                    )}
                  </div>
                  {searchQuery.length >= 2 && (
                    <p className="text-xs text-slate-500 mt-2">
                      {matchCount > 0 ? <span className="text-yellow-400">{matchCount} match{matchCount !== 1 ? "es" : ""} found</span> : "No matches found"}
                    </p>
                  )}
                </div>

                {/* TOC */}
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-5">
                  <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                    <List size={14} />
                    Table of Contents
                  </h3>
                  <nav className="space-y-1">
                    {tocSections.map(({ id, title }) => (
                      <button
                        key={id}
                        onClick={() => scrollTo(id)}
                        className={`w-full text-left text-sm px-3 py-2 rounded-lg transition-all ${
                          activeSection === id
                            ? "bg-red-500/20 text-red-400 font-medium"
                            : "text-slate-400 hover:text-white hover:bg-slate-800"
                        }`}
                      >
                        {title}
                      </button>
                    ))}
                  </nav>
                </div>

                {/* Quick Stats */}
                <div className="bg-gradient-to-br from-red-900/20 to-orange-900/20 border border-red-500/20 rounded-xl p-5">
                  <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3">Quick Facts</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-slate-400">Type</span><span className="text-white font-medium">Compatibility Layer</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Platform</span><span className="text-white font-medium">Windows x86/x64</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Supported HW</span><span className="text-white font-medium">7+ arcade boards</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Game Count</span><span className="text-white font-medium">150+ titles</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">License</span><span className="text-white font-medium">Freeware (EV signed)</span></div>
                    <div className="flex justify-between"><span className="text-slate-400">Developer</span><span className="text-white font-medium">Boss Level Oy</span></div>
                  </div>
                </div>

              </div>
            </aside>

            {/* Main Content */}
            <article className="flex-1 min-w-0" ref={articleRef} id="teknoparrot-guide-content">

              {/* Section 1: What Is TeknoParrot */}
              <section id="what-is-teknoparrot" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <BookOpen className="text-red-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-red-400">Conceptual Orientation: What Is TeknoParrot?</h2>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">
                  To master TeknoParrot, you must first understand what it is — and what it is <em>not</em>. This distinction is the single most important concept in the entire guide, and misunderstanding it is the root cause of most configuration failures.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-900/60 border border-red-500/30 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-red-400 mb-3">❌ What TeknoParrot Is NOT</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      TeknoParrot is <strong className="text-white">not a traditional emulator</strong> like MAME. MAME virtualizes entirely different CPU instruction sets — it recreates the actual hardware in software. TeknoParrot does none of this.
                    </p>
                  </div>
                  <div className="bg-slate-900/60 border border-green-500/30 rounded-xl p-6">
                    <h3 className="text-lg font-bold text-green-400 mb-3">✅ What TeknoParrot IS</h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      TeknoParrot is a <strong className="text-white">compatibility layer</strong> — a digital bridge that allows modern, x86 PC-based arcade titles to run natively on standard Windows hardware by mapping proprietary I/O protocols, security dongles, and specialized network requirements.
                    </p>
                  </div>
                </div>

                <div className="bg-slate-900/40 border border-slate-700 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-white mb-4">How It Works: Native Execution</h3>
                  <p className="text-slate-300 leading-relaxed mb-4">
                    TeknoParrot relies on your host CPU to execute the game code <em>directly</em>. It intervenes only to:
                  </p>
                  <ul className="space-y-2 text-slate-300">
                    <li className="flex items-start gap-3"><CheckCircle size={16} className="text-green-400 flex-shrink-0 mt-1" /><span><strong className="text-white">Map proprietary I/O:</strong> Translates JVS (JAMMA Video Standard) arcade I/O board signals to standard Windows input APIs</span></li>
                    <li className="flex items-start gap-3"><CheckCircle size={16} className="text-green-400 flex-shrink-0 mt-1" /><span><strong className="text-white">Bypass security dongles:</strong> Patches memory to skip hardware authentication checks that require physical arcade boards</span></li>
                    <li className="flex items-start gap-3"><CheckCircle size={16} className="text-green-400 flex-shrink-0 mt-1" /><span><strong className="text-white">Spoof network requirements:</strong> Emulates the server-side components that arcade operators use for online leaderboards and card systems</span></li>
                    <li className="flex items-start gap-3"><CheckCircle size={16} className="text-green-400 flex-shrink-0 mt-1" /><span><strong className="text-white">Handle process injection:</strong> Uses OpenParrot.dll to hook into the game process and intercept hardware calls before they fail</span></li>
                  </ul>
                </div>

                {/* Video: TeknoParrot Setup Guide */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-800">
                    <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: TeknoParrot Setup Guide 2024</h3>
                  </div>
                  <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Why TeknoParrot isn't MAME — a deep dive into modern PC-based arcade hardware and how TeknoParrot bridges the gap.</p>
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/U0lz7GcFqq8"
                      title="One of the Best Modern Arcade Emulators! Teknoparrot Setup Guide for 2024"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </section>

              {/* Section 2: Pre-Flight Foundation */}
              <section id="preflight-foundation" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <Wrench className="text-orange-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-orange-400">Phase I: The Pre-Flight Foundation</h2>
                </div>
                <div className="bg-orange-900/20 border-l-4 border-orange-500 rounded-r-lg p-5 mb-6">
                  <p className="text-orange-300 font-semibold mb-1">⚠️ Mandatory Prerequisites</p>
                  <p className="text-slate-300 text-sm">Arcade binaries are fragile and designed for highly specific, locked-down hardware. They lack the fail-safes of consumer software. Before downloading TeknoParrot, you <strong className="text-white">must</strong> install the following dependencies. Missing these will result in silent crashes and missing DLL errors.</p>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">The Essential Toolkit</h3>
                <div className="space-y-4 mb-8">
                  <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center flex-shrink-0 font-bold text-orange-400 text-sm">1</div>
                      <div>
                        <h4 className="font-bold text-white mb-1">DirectX End-User Runtimes (June 2010)</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">Provides essential legacy DLLs including <code className="bg-slate-800 px-1.5 py-0.5 rounded text-red-300 text-xs">d3dx9_43.dll</code> and <code className="bg-slate-800 px-1.5 py-0.5 rounded text-red-300 text-xs">xinput1_3.dll</code>. Download directly from Microsoft's official site.</p>
                        <div className="mt-2 p-2 bg-yellow-900/20 border border-yellow-500/30 rounded text-yellow-400 text-xs">
                          ⚠️ <strong>Crucial:</strong> Uncheck the "Bing Bar" during installation to maintain a clean environment.
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center flex-shrink-0 font-bold text-orange-400 text-sm">2</div>
                      <div>
                        <h4 className="font-bold text-white mb-1">Visual C++ Redistributable (2005–2022 All-in-One)</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">Essential for the various loaders and game binaries themselves, which were often compiled using mid-2000s development tools. Install the complete all-in-one pack to cover every version.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center flex-shrink-0 font-bold text-orange-400 text-sm">3</div>
                      <div>
                        <h4 className="font-bold text-white mb-1">.NET Framework (4.6.2 or higher)</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">Required for the TeknoParrot UI and internal profile management.</p>
                        <div className="mt-2 p-2 bg-red-900/20 border border-red-500/30 rounded text-red-400 text-xs">
                          🚫 <strong>Critical:</strong> Older versions (4.5.2, 4.6, 4.6.1) were retired by Microsoft due to SHA1 signature expiration. You must use SHA2-signed versions (4.6.2 through 4.8.1) or TeknoParrot will fail to launch.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 border border-red-500/30 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-red-400 mb-3">🔑 The Golden Rule of DLLs</h3>
                  <p className="text-slate-300 leading-relaxed">
                    <strong className="text-white">Never download standalone DLL files</strong> (e.g., <code className="bg-slate-800 px-1.5 py-0.5 rounded text-red-300 text-xs">xinput1_3.dll</code>) from third-party sites. These files contain specific bits of code distributed and signed <em>only</em> by Microsoft through their official installers. Third-party DLL sites are a common malware vector. Always use the official Microsoft redistributable packages.
                  </p>
                </div>
              </section>

              {/* Section 3: Security & Trust */}
              <section id="security-trust" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="text-yellow-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-yellow-400">Phase II: Security & Establishing Trust</h2>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">
                  TeknoParrot uses <strong className="text-white">process hooking</strong>, code injection, and memory patching to bypass arcade hardware checks. To an antivirus (AV) suite, this behavior is indistinguishable from malware — leading to "false positive" detections that will silently delete critical files.
                </p>

                <div className="bg-slate-900/50 border border-yellow-500/30 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-yellow-400 mb-4">The Exclusion Protocol</h3>
                  <p className="text-slate-300 mb-4 text-sm">You must create antivirus exclusions for both directories <em>before</em> installing TeknoParrot:</p>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 bg-slate-800/60 rounded-lg p-3">
                      <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                      <div>
                        <p className="text-white text-sm font-medium">TeknoParrot Installation Folder</p>
                        <p className="text-slate-400 text-xs">The entire directory where TeknoParrotUi.exe and OpenParrot.dll reside</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-slate-800/60 rounded-lg p-3">
                      <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                      <div>
                        <p className="text-white text-sm font-medium">ROM / Game Dump Directory</p>
                        <p className="text-slate-400 text-xs">The folder containing your arcade game files — AV will flag patched executables</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-3 bg-red-900/20 border border-red-500/30 rounded text-sm">
                    <p className="text-red-400 font-semibold mb-1">What happens if you skip this:</p>
                    <p className="text-slate-300">Your AV will delete <code className="bg-slate-800 px-1 rounded text-red-300 text-xs">TeknoParrotUi.exe</code> or <code className="bg-slate-800 px-1 rounded text-red-300 text-xs">OpenParrot.dll</code> — often silently, with no notification. TeknoParrot will appear to crash on launch with no error message.</p>
                  </div>
                </div>

                <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-6">
                  <h3 className="text-xl font-bold text-green-400 mb-3">🔒 Is TeknoParrot Safe?</h3>
                  <p className="text-slate-300 leading-relaxed text-sm">
                    Yes. TeknoParrot software is digitally signed with <strong className="text-white">Extended Validation (EV) certificates from Sectigo</strong>, managed by the Finnish corporate entity <strong className="text-white">Boss Level Oy</strong>. EV certificates require rigorous identity verification — they cannot be obtained by anonymous actors. This ensures the software has not been tampered with. Always download TeknoParrot exclusively from the official website at <strong className="text-green-400">teknoparrot.com</strong>.
                  </p>
                </div>
              </section>

              {/* Section 4: Display & Input */}
              <section id="display-input" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <Monitor className="text-cyan-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-cyan-400">Phase III: Display & Input Architecture</h2>
                </div>
                <div className="bg-cyan-900/20 border-l-4 border-cyan-500 rounded-r-lg p-5 mb-6">
                  <p className="text-cyan-300 font-semibold mb-1">The "Silent Killers"</p>
                  <p className="text-slate-300 text-sm">Modern PC setups often break arcade games silently. If a game launches to a black screen or your light gun aim is broken, check these two environmental factors <em>immediately</em> before any other troubleshooting.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-900/50 border border-red-500/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-red-400 mb-3">📐 The 100% Scaling Rule</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      For <strong className="text-white">light gun and touchscreen titles</strong>, Windows Display Scaling <strong className="text-red-300">must be set to 100%</strong>.
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">
                      If scaling is set higher (125%, 150%, etc.), the aim tracking will be offset — crosshair movements may be restricted to a corner of the screen, rendering the game completely unplayable.
                    </p>
                    <div className="bg-slate-800/60 rounded-lg p-3 text-xs text-slate-400">
                      <strong className="text-white">How to fix:</strong> Right-click Desktop → Display Settings → Scale → Set to 100%
                    </div>
                  </div>

                  <div className="bg-slate-900/50 border border-orange-500/30 rounded-xl p-6">
                    <h3 className="text-xl font-bold text-orange-400 mb-3">🔒 The 60Hz Hard Lock</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      A game failing to load or display correctly in fullscreen often stems from monitor refresh rates exceeding the arcade standard. Developers have traced fullscreen issues in titles like <strong className="text-white">House of the Dead 4</strong>, <strong className="text-white">Golden Gun</strong>, and <strong className="text-white">Star Trek</strong> specifically to 144Hz monitors.
                    </p>
                    <div className="bg-slate-800/60 rounded-lg p-3 text-xs text-slate-400">
                      <strong className="text-white">How to fix:</strong> Display Settings → Advanced Display → Refresh Rate → Set to 60Hz before launching
                    </div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">Input API Selection</h3>
                <p className="text-slate-300 mb-4">TeknoParrot relies on three primary input APIs. Selecting the wrong one will break your controls entirely. This is one of the most common configuration mistakes.</p>

                <div className="overflow-x-auto mb-6">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700">
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">API</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Use Case</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Best For</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-800 hover:bg-slate-900/40">
                        <td className="py-3 px-4"><code className="bg-red-900/30 text-red-300 px-2 py-0.5 rounded font-bold">RawInput</code></td>
                        <td className="py-3 px-4 text-slate-300">Direct communication with Windows at the driver level</td>
                        <td className="py-3 px-4 text-white font-medium">Light guns (Sinden, AimTrak), dual mice, multiple identical devices</td>
                      </tr>
                      <tr className="border-b border-slate-800 hover:bg-slate-900/40">
                        <td className="py-3 px-4"><code className="bg-green-900/30 text-green-300 px-2 py-0.5 rounded font-bold">XInput</code></td>
                        <td className="py-3 px-4 text-slate-300">Plug-and-play Xbox controller protocol</td>
                        <td className="py-3 px-4 text-white font-medium">Modern gamepads (Xbox One, Xbox Series, compatible controllers)</td>
                      </tr>
                      <tr className="hover:bg-slate-900/40">
                        <td className="py-3 px-4"><code className="bg-blue-900/30 text-blue-300 px-2 py-0.5 rounded font-bold">DirectInput</code></td>
                        <td className="py-3 px-4 text-slate-300">Legacy Windows input standard</td>
                        <td className="py-3 px-4 text-white font-medium">Older PC peripherals, arcade sticks, legacy steering wheels</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Video: Light Gun Calibration */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-800">
                    <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: TeknoParrot Light Gun Mapping &amp; Calibration</h3>
                  </div>
                  <p className="text-slate-400 text-sm px-5 pt-3 pb-2">Mastering RawInput and the 100% Scaling Rule — the definitive guide to getting light gun games working perfectly in TeknoParrot.</p>
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/K2ga1ZMaGgE"
                      title="Updated Easy Teknoparrot Mapping Guide for Light Guns and Gun4IR"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </section>

              {/* Section 5: Advanced Profiling */}
              <section id="advanced-profiling" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <Zap className="text-purple-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-purple-400">Phase IV: Advanced Profiling & Edge Cases</h2>
                </div>
                <div className="bg-purple-900/20 border-l-4 border-purple-500 rounded-r-lg p-5 mb-6">
                  <p className="text-purple-300 font-semibold mb-1">Veteran Tier</p>
                  <p className="text-slate-300 text-sm">TeknoParrot enforces a strict Single-Responsibility Principle: each game acts as a unique instance requiring specific handling. Mass profile edits or global configuration changes are strictly prohibited.</p>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">Understanding XML Profiles</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-slate-900/50 border border-green-500/30 rounded-xl p-5">
                    <h4 className="font-bold text-green-400 mb-2">✅ UserProfiles Folder — EDIT THIS</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">Configuration is governed by individual XML files located here. This is the primary, mutable configuration layer. If a game breaks, <strong className="text-white">deleting its XML in this folder resets it</strong> to defaults — this is your first troubleshooting step for any per-game issue.</p>
                  </div>
                  <div className="bg-slate-900/50 border border-red-500/30 rounded-xl p-5">
                    <h4 className="font-bold text-red-400 mb-2">🚫 GameProfiles Folder — NEVER EDIT</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">These are <strong className="text-white">read-only templates</strong> that define entry points and JVS modes. Altering these base templates risks breaking the loader's logic for every game that uses that profile. Treat them as sacred.</p>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">Mandatory Input Overlaps: The "Logic Conflict"</h3>
                <p className="text-slate-300 mb-4">Standard automation logic might view mapping two functions to one button as a conflict, but in TeknoParrot, this is often a <em>hardware requirement</em> — not an error.</p>

                <div className="space-y-4 mb-8">
                  <div className="bg-slate-900/50 border border-yellow-500/30 rounded-xl p-5">
                    <h4 className="font-bold text-yellow-400 mb-2">The "FreePlay" Bypass</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      To bypass the "Insert Coin" check in games without a FreePlay menu (such as <strong className="text-white">2 Spicy</strong> or <strong className="text-white">Transformers: Human Alliance</strong>), you must map <code className="bg-slate-800 px-1.5 py-0.5 rounded text-yellow-300 text-xs">Coin 1</code> and <code className="bg-slate-800 px-1.5 py-0.5 rounded text-yellow-300 text-xs">Service 1</code> to the <strong className="text-white">exact same button</strong>. This is intentional and correct.
                    </p>
                  </div>

                  <div className="bg-slate-900/50 border border-cyan-500/30 rounded-xl p-5">
                    <h4 className="font-bold text-cyan-400 mb-2">Solo Play QTEs (Let's Go Island / Let's Go Jungle)</h4>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      In <strong className="text-white">Let's Go Island</strong> and <strong className="text-white">Let's Go Jungle</strong>, simultaneous inputs from both player stations are required during Quick Time Events. When playing solo, you must set both <code className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-300 text-xs">P1 Start</code> and <code className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-300 text-xs">P2 Start</code> to P1's gun trigger. This is not a bug — it's the game's hardware design.
                    </p>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">The Deadlock Protocol: Ghost Processes</h3>
                <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6 mb-6">
                  <p className="text-slate-300 leading-relaxed mb-4">
                    If a game crashes and refuses to relaunch, you likely have a <strong className="text-red-400">"Ghost Process"</strong>. TeknoParrot's configuration logic is decentralized — the UI is separate from the execution engine. Certain loader binaries can fail to exit properly, maintaining a lock on the game binaries and profile data.
                  </p>
                  <h4 className="font-bold text-white mb-3">Ghost Process Culprits:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                    {["OpenParrotLoader32.exe", "BudgieLoader.exe", "ElfLdr2.exe"].map((proc) => (
                      <div key={proc} className="bg-slate-800/60 rounded-lg p-3 text-center">
                        <code className="text-red-300 text-sm font-bold">{proc}</code>
                        <p className="text-slate-500 text-xs mt-1">{proc === "BudgieLoader.exe" ? "Linux/Lindbergh titles" : proc === "ElfLdr2.exe" ? "ELF binary titles" : "Standard loader"}</p>
                      </div>
                    ))}
                  </div>
                  <div className="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
                    <p className="text-green-400 font-bold mb-1">The Fix:</p>
                    <p className="text-slate-300 text-sm">Open Task Manager (Ctrl+Shift+Esc) → Details tab → Find and <strong className="text-white">End Task</strong> on any of the above processes plus the game executable itself. Then relaunch TeknoParrot normally.</p>
                  </div>
                </div>

                <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <PlayCircle className="text-blue-400 flex-shrink-0 mt-1" size={24} />
                    <div>
                      <h4 className="text-lg font-bold text-blue-400 mb-2">Video: TeknoParrot with LaunchBox 2024</h4>
                      <p className="text-slate-300 mb-3 text-sm">Complete walkthrough of setting up TeknoParrot with LaunchBox for a fully automated arcade cabinet experience — including profile management and game launching.</p>
                      <a href="https://www.youtube.com/live/sPk6KdtNLNM?t=50s" target="_blank" rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/40 rounded-lg text-blue-400 transition-colors text-sm">
                        <PlayCircle size={16} />
                        TeknoParrot + LaunchBox Setup — Watch on YouTube
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              {/* Section 6: Arcade Hardware */}
              <section id="arcade-hardware" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <Gamepad2 className="text-green-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-green-400">🕹️ Arcade Hardware: Light Guns, Steering Wheels & Sanwa Controls</h2>
                </div>
                <p className="text-slate-300 leading-relaxed mb-6">
                  TeknoParrot was built specifically for arcade hardware. Unlike console emulators that adapt to gamepads, TeknoParrot <em>expects</em> dedicated arcade input devices. Here is the definitive configuration guide for each hardware type.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-slate-900/50 border border-red-500/30 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-red-400 mb-3">🔫 Light Guns (Sinden / AimTrak)</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">Light guns are TeknoParrot's signature hardware. The setup is precise:</p>
                    <ol className="text-slate-300 text-sm space-y-2 list-decimal list-inside">
                      <li>Set Input API to <strong className="text-red-300">RawInput</strong> — mandatory for all light gun titles</li>
                      <li>Set Windows Display Scaling to <strong className="text-red-300">100%</strong> before launching</li>
                      <li>Set monitor refresh rate to <strong className="text-red-300">60Hz</strong></li>
                      <li>In TeknoParrot, assign gun to <strong className="text-red-300">Mouse Device 1</strong> (P1) and <strong className="text-red-300">Mouse Device 2</strong> (P2)</li>
                      <li>For Sinden: enable the <strong className="text-red-300">white border</strong> in Sinden software before launching</li>
                    </ol>
                    <p className="text-slate-400 text-xs mt-3">Top light gun titles: House of the Dead 4, Time Crisis 4, Deadstorm Pirates, Golden Gun, Star Trek</p>
                  </div>

                  <div className="bg-slate-900/50 border border-blue-500/30 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-blue-400 mb-3">🏎️ Steering Wheels (Racing Games)</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">For Sega racing titles (Initial D, Wangan Midnight, Let's Go Island 3D):</p>
                    <ol className="text-slate-300 text-sm space-y-2 list-decimal list-inside">
                      <li>Set Input API to <strong className="text-blue-300">DirectInput</strong> for most wheels</li>
                      <li>Use <strong className="text-blue-300">XInput</strong> for modern Logitech G-series wheels with XInput mode</li>
                      <li>Calibrate wheel axis in TeknoParrot's <strong className="text-blue-300">Test Mode</strong> (usually mapped to Service button)</li>
                      <li>Set <strong className="text-blue-300">Analog Deadzone</strong> to 0.05–0.10 to eliminate wheel drift</li>
                      <li>Map <strong className="text-blue-300">Gear Up/Down</strong> to paddle shifters or buttons</li>
                    </ol>
                    <p className="text-slate-400 text-xs mt-3">Works with: Logitech G29/G920, Thrustmaster T300, Fanatec wheels</p>
                  </div>

                  <div className="bg-slate-900/50 border border-cyan-500/30 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-cyan-400 mb-3">🕹️ Sanwa Joystick + 6-Button Panel</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">For fighting games and multi-genre cabinets with Sanwa JLF sticks:</p>
                    <ol className="text-slate-300 text-sm space-y-2 list-decimal list-inside">
                      <li>Use <strong className="text-cyan-300">XInput</strong> if using a Brook Universal Fight Board encoder</li>
                      <li>Use <strong className="text-cyan-300">DirectInput</strong> for Ultimarc IPAC encoders</li>
                      <li>Map <strong className="text-cyan-300">Coin 1 + Service 1</strong> to the same admin button for FreePlay bypass</li>
                      <li>Assign <strong className="text-cyan-300">Test Mode</strong> to a hidden button (not accessible to players)</li>
                      <li>Use <strong className="text-cyan-300">per-game UserProfile XMLs</strong> — never rely on global settings</li>
                    </ol>
                    <p className="text-slate-400 text-xs mt-3">Sanwa OBSF-30 buttons via Ultimarc IPAC2 or Brook Universal Fight Board</p>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border-l-4 border-yellow-500 rounded-r-lg p-5">
                  <p className="text-yellow-400 font-bold mb-1">Pro Tip: Pre-Configured Cabinet Advantage</p>
                  <p className="text-slate-300 text-sm">G&G Arcade cabinets ship with TeknoParrot pre-configured for light guns, steering wheels, and Sanwa joystick panels. All antivirus exclusions are pre-set, display scaling is locked at 100%, and per-game XML profiles are already assigned. No calibration required on delivery.</p>
                </div>
              </section>

              {/* Section 7: Supported Platforms */}
              <section id="supported-platforms" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-cyan-400 mb-6">Supported Arcade Platforms</h2>
                <p className="text-slate-300 mb-6">TeknoParrot supports the following modern PC-based arcade hardware platforms. Each has unique characteristics that affect how games are configured:</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700 bg-slate-900/60">
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Platform</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Manufacturer</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Era</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Notable Titles</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Loader</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { platform: "Sega Lindbergh", mfr: "Sega", era: "2005–2010", titles: "House of the Dead 4, After Burner Climax, Virtua Fighter 5", loader: "BudgieLoader" },
                        { platform: "Sega RingEdge", mfr: "Sega", era: "2009–2014", titles: "Sonic & Sega All-Stars Racing, Let's Go Island, 2 Spicy", loader: "OpenParrot" },
                        { platform: "Sega RingEdge 2", mfr: "Sega", era: "2011–2016", titles: "Pokémon Tretta, Star Trek, Transformers Human Alliance", loader: "OpenParrot" },
                        { platform: "Taito Type X / X2 / X3", mfr: "Taito", era: "2004–2015", titles: "Street Fighter IV, BlazBlue, Raiden IV, Deathsmiles", loader: "OpenParrot" },
                        { platform: "Namco ES3", mfr: "Bandai Namco", era: "2012–2018", titles: "Time Crisis 5, Deadstorm Pirates, Star Wars Battle Pod", loader: "OpenParrot" },
                        { platform: "Konami PC", mfr: "Konami", era: "2008–2015", titles: "Silent Hill: The Arcade, Mahjong Fight Club", loader: "OpenParrot" },
                        { platform: "Raw Thrills PC", mfr: "Raw Thrills", era: "2006–2015", titles: "Fast & Furious, Big Buck Hunter, Target Terror", loader: "OpenParrot" },
                      ].map((row, i) => (
                        <tr key={i} className={`border-b border-slate-800 hover:bg-slate-900/40 ${i % 2 === 0 ? "" : "bg-slate-900/20"}`}>
                          <td className="py-3 px-4 font-bold text-white">{row.platform}</td>
                          <td className="py-3 px-4 text-slate-300">{row.mfr}</td>
                          <td className="py-3 px-4 text-slate-400">{row.era}</td>
                          <td className="py-3 px-4 text-slate-300">{row.titles}</td>
                          <td className="py-3 px-4"><code className="bg-slate-800 px-1.5 py-0.5 rounded text-red-300 text-xs">{row.loader}</code></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Section 8: Top Titles */}
              <section id="top-titles" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-cyan-400 mb-6">Top TeknoParrot Titles for Arcade Cabinets</h2>
                <p className="text-slate-300 mb-6">These are the highest-impact games for a TeknoParrot arcade cabinet — selected for crowd appeal, hardware compatibility, and replay value:</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-700 bg-slate-900/60">
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Title</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Platform</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Genre</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Input</th>
                        <th className="text-left py-3 px-4 text-cyan-400 font-bold">Difficulty</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { title: "House of the Dead 4", platform: "Sega Lindbergh", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Medium" },
                        { title: "Time Crisis 5", platform: "Namco ES3", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Medium" },
                        { title: "Deadstorm Pirates", platform: "Namco ES3", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Easy" },
                        { title: "After Burner Climax", platform: "Sega Lindbergh", genre: "Flight Shooter", input: "Joystick (DirectInput)", diff: "Medium" },
                        { title: "Virtua Fighter 5", platform: "Sega Lindbergh", genre: "Fighting", input: "Sanwa Joystick", diff: "Hard" },
                        { title: "Street Fighter IV", platform: "Taito Type X2", genre: "Fighting", input: "Sanwa Joystick", diff: "Medium" },
                        { title: "BlazBlue: Calamity Trigger", platform: "Taito Type X2", genre: "Fighting", input: "Sanwa Joystick", diff: "Hard" },
                        { title: "Let's Go Island", platform: "Sega RingEdge", genre: "Light Gun / Rail", input: "Light Gun (RawInput)", diff: "Easy" },
                        { title: "Transformers: Human Alliance", platform: "Sega RingEdge 2", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Easy" },
                        { title: "Star Wars Battle Pod", platform: "Namco ES3", genre: "Flight Shooter", input: "Joystick (XInput)", diff: "Easy" },
                        { title: "Initial D Arcade Stage 8", platform: "Sega RingEdge 2", genre: "Racing", input: "Steering Wheel", diff: "Medium" },
                        { title: "Raiden IV", platform: "Taito Type X2", genre: "Shoot 'em Up", input: "Joystick (DirectInput)", diff: "Hard" },
                        { title: "Golden Gun", platform: "Sega RingEdge", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Easy" },
                        { title: "2 Spicy", platform: "Sega RingEdge", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Easy" },
                        { title: "Star Trek", platform: "Sega RingEdge 2", genre: "Light Gun Shooter", input: "Light Gun (RawInput)", diff: "Easy" },
                      ].map((row, i) => (
                        <tr key={i} className={`border-b border-slate-800 hover:bg-slate-900/40 ${i % 2 === 0 ? "" : "bg-slate-900/20"}`}>
                          <td className="py-3 px-4 font-bold text-white">{row.title}</td>
                          <td className="py-3 px-4 text-slate-400 text-xs">{row.platform}</td>
                          <td className="py-3 px-4 text-slate-300">{row.genre}</td>
                          <td className="py-3 px-4"><code className="bg-slate-800 px-1.5 py-0.5 rounded text-cyan-300 text-xs">{row.input}</code></td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${row.diff === "Easy" ? "bg-green-500/20 text-green-400" : row.diff === "Medium" ? "bg-yellow-500/20 text-yellow-400" : "bg-red-500/20 text-red-400"}`}>
                              {row.diff}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Section 9: Arcade Assistant Integration */}
              <section id="arcade-assistant" className="mb-16 scroll-mt-24">
                <h2 className="text-3xl font-bold text-cyan-400 mb-6">TeknoParrot & Arcade Assistant</h2>
                <p className="text-slate-300 leading-relaxed mb-6">
                  TeknoParrot is one of the most deeply integrated emulators in the <strong className="text-white">Arcade Assistant</strong> ecosystem. Because TeknoParrot's architecture requires per-game configuration, antivirus management, and precise display settings, it benefits enormously from automated management.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="bg-slate-900/50 border border-purple-500/30 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-purple-400 mb-3">What Arcade Assistant Automates</h3>
                    <ul className="space-y-2 text-slate-300 text-sm">
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span>Automatic antivirus exclusion management — no manual Windows Defender configuration</span></li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span>Per-game UserProfile XML management — correct settings applied automatically per title</span></li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span>Ghost process detection and cleanup — automatic termination of stuck loaders</span></li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span>Display scaling enforcement — locks to 100% before launching light gun titles</span></li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span>Refresh rate management — automatically switches to 60Hz for compatible titles</span></li>
                      <li className="flex items-start gap-2"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span>Kiosk mode integration — seamless return to game menu after exit</span></li>
                    </ul>
                  </div>
                  <div className="bg-slate-900/50 border border-cyan-500/30 rounded-xl p-5">
                    <h3 className="text-lg font-bold text-cyan-400 mb-3">Why This Matters for Cabinets</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-3">
                      TeknoParrot's fragility is its biggest barrier for arcade cabinet operators. A single Windows update can reset display scaling. A new game install can create a ghost process. An AV update can delete a critical DLL.
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed">
                      Arcade Assistant's TeknoParrot integration monitors for these failure states and self-heals automatically — so your cabinet stays operational without requiring technical intervention from the operator.
                    </p>
                  </div>
                </div>
                {/* Video: Portable TeknoParrot Setup */}
                <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  <div className="px-5 py-3 border-b border-gray-800">
                    <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: TeknoParrot Portable Setup Guide 2024</h3>
                  </div>
                  <p className="text-slate-400 text-sm px-5 pt-3 pb-2">How to make your TeknoParrot install portable — essential for cabinet builds where the drive letter may change between boots.</p>
                  <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                    <iframe
                      className="absolute inset-0 w-full h-full"
                      src="https://www.youtube.com/embed/2-MyLsm9Fxo"
                      title="Easy TeknoParrot Portable Guide 2024"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>
              </section>

              {/* Section 10: Troubleshooting */}
              <section id="troubleshooting" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="text-red-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-red-400">Troubleshooting</h2>
                </div>
                <div className="space-y-4">
                  {[
                    {
                      problem: "Game crashes immediately on launch with no error message",
                      cause: "Antivirus deleted OpenParrot.dll or TeknoParrotUi.exe",
                      fix: "Check AV quarantine, restore files, then add TeknoParrot folder to AV exclusions before relaunching",
                    },
                    {
                      problem: "Black screen after game launches",
                      cause: "Monitor refresh rate above 60Hz",
                      fix: "Set monitor to 60Hz in Display Settings → Advanced Display → Refresh Rate, then relaunch",
                    },
                    {
                      problem: "Light gun aim is offset or restricted to corner of screen",
                      cause: "Windows Display Scaling is above 100%",
                      fix: "Right-click Desktop → Display Settings → Scale → Set to 100%, then relaunch the game",
                    },
                    {
                      problem: "Game refuses to relaunch after crash",
                      cause: "Ghost process (loader binary still running)",
                      fix: "Open Task Manager → Details → End Task on OpenParrotLoader32.exe, BudgieLoader.exe, or the game .exe",
                    },
                    {
                      problem: "Controls work in menus but not in-game",
                      cause: "Wrong Input API selected for the device type",
                      fix: "Switch to RawInput for light guns, XInput for Xbox pads, DirectInput for legacy sticks/wheels",
                    },
                    {
                      problem: "Coin insert required even with FreePlay enabled",
                      cause: "Game doesn't support FreePlay menu — requires manual bypass",
                      fix: "Map both Coin 1 and Service 1 to the same button in the game's UserProfile XML",
                    },
                    {
                      problem: "Missing DLL error on launch",
                      cause: "DirectX June 2010 or Visual C++ Redistributable not installed",
                      fix: "Install DirectX End-User Runtimes (June 2010) and Visual C++ 2005–2022 All-in-One from Microsoft",
                    },
                    {
                      problem: "TeknoParrot UI fails to open",
                      cause: ".NET Framework version too old (SHA1 expired)",
                      fix: "Install .NET Framework 4.6.2 or higher (4.8.1 recommended) from Microsoft",
                    },
                  ].map((item, i) => (
                    <div key={i} className="bg-slate-900/50 border border-slate-700 rounded-xl p-5">
                      <div className="flex items-start gap-3 mb-2">
                        <AlertTriangle size={16} className="text-red-400 flex-shrink-0 mt-0.5" />
                        <h4 className="font-bold text-white">{item.problem}</h4>
                      </div>
                      <p className="text-slate-400 text-sm mb-2 ml-5"><strong className="text-slate-300">Cause:</strong> {item.cause}</p>
                      <div className="ml-5 p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
                        <p className="text-green-400 text-sm"><strong>Fix:</strong> {item.fix}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Section 11: Legal Compliance */}
              <section id="legal-compliance" className="mb-16 scroll-mt-24">
                <div className="flex items-center gap-3 mb-6">
                  <Info className="text-blue-400 flex-shrink-0" size={28} />
                  <h2 className="text-3xl font-bold text-blue-400">Legal Compliance</h2>
                </div>
                <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6">
                  <p className="text-slate-300 leading-relaxed mb-4">
                    TeknoParrot itself is <strong className="text-white">legal freeware</strong> — it is a compatibility tool, not a piracy tool. The software is digitally signed, openly developed, and freely distributed. However, the legality of using TeknoParrot depends entirely on the source of your game files.
                  </p>
                  <ul className="space-y-3 text-slate-300 text-sm">
                    <li className="flex items-start gap-3"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span><strong className="text-white">Legal:</strong> Using TeknoParrot with game dumps you personally own (e.g., you purchased the arcade board)</span></li>
                    <li className="flex items-start gap-3"><CheckCircle size={14} className="text-green-400 flex-shrink-0 mt-0.5" /><span><strong className="text-white">Legal:</strong> Using TeknoParrot for preservation research and private use in jurisdictions with fair use provisions</span></li>
                    <li className="flex items-start gap-3"><AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5" /><span><strong className="text-white">Illegal:</strong> Downloading game dumps from the internet that you do not own — this constitutes copyright infringement regardless of the tool used</span></li>
                  </ul>
                  <p className="text-slate-400 text-sm mt-4 italic">
                    This guide does not link to ROM sites, game dumps, or BIOS files. Always ensure you have legal ownership of any game files you use.
                  </p>
                </div>
              </section>

              {/* Cross-Guide Internal Links */}
              <section className="mt-12 mb-8">
                <h2 className="text-2xl font-bold text-cyan-400 mb-4">Explore More Emulator Guides</h2>
                <p className="text-slate-400 mb-4">TeknoParrot covers modern PC arcade hardware. For classic arcade boards and home console emulation, explore these guides:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a href="/emulation-guides/mame" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🕹️</span>
                    <div><p className="font-semibold text-white">MAME Guide</p><p className="text-slate-400 text-sm">Classic arcade ROMs, CHD files, trackball mapping</p></div>
                  </a>
                  <a href="/emulation-guides/flycast" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🌀</span>
                    <div><p className="font-semibold text-white">Flycast Guide</p><p className="text-slate-400 text-sm">Dreamcast, NAOMI, Atomiswave arcade boards</p></div>
                  </a>
                  <a href="/emulation-guides/rpcs3" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🎮</span>
                    <div><p className="font-semibold text-white">RPCS3 Guide</p><p className="text-slate-400 text-sm">PlayStation 3 emulation, Time Crisis 4, Deadstorm Pirates</p></div>
                  </a>
                  <a href="/emulation-guides/retroarch" className="flex items-center gap-3 p-4 bg-slate-800/60 hover:bg-slate-700/60 border border-slate-700 hover:border-cyan-500/40 rounded-lg transition-all">
                    <span className="text-2xl">🔁</span>
                    <div><p className="font-semibold text-white">RetroArch Guide</p><p className="text-slate-400 text-sm">Multi-system frontend, shaders, overlays</p></div>
                  </a>
                </div>
                <div className="mt-3 text-center">
                  <a href="/emulation-guides" className="text-cyan-400 hover:text-cyan-300 text-sm underline">← Back to All Emulation Guides</a>
                </div>
              </section>

              {/* CTA */}
              <section className="mt-12">
                <div className="bg-gradient-to-br from-red-900/30 to-orange-900/30 border border-red-500/30 rounded-xl p-8">
                  <h2 className="text-3xl font-bold text-white mb-4">Ready to Skip the Configuration Headaches?</h2>
                  <p className="text-xl text-slate-300 leading-relaxed mb-6">
                    TeknoParrot is one of the most technically demanding emulators to configure correctly. G&G Arcade cabinets ship with TeknoParrot fully configured, tested, and integrated with Arcade Assistant — antivirus exclusions pre-set, display scaling locked, per-game profiles assigned, and ghost process management automated.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="/configure" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold rounded-lg transition-all">
                      Build Your Custom Cabinet
                      <ChevronRight size={20} />
                    </a>
                    <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg border border-red-500/30 transition-all">
                      Request a Consultation
                    </a>
                    <a href="/arcade-assistant" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-lg border border-cyan-500/30 transition-all">
                      Learn About Arcade Assistant
                    </a>
                  </div>
                </div>
              </section>

            </article>
          </div>
        </div>
      </div>
    </>
  );
}
