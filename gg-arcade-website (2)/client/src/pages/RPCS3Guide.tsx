import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Search } from "lucide-react";

export default function RPCS3Guide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  const tocItems = [
    { id: "introduction", title: "Introduction to RPCS3" },
    { id: "phase1-beginner", title: "Phase 1: Beginner Setup" },
    { id: "phase2-intermediate", title: "Phase 2: Intermediate Config" },
    { id: "phase3-advanced", title: "Phase 3: Advanced Architecture" },
    { id: "phase4-cache", title: "Phase 4: Cache Diagnostics" },
    { id: "top-games", title: "Top PS3 Games for Arcade Cabinets" },
    { id: "kiosk-mode", title: "Kiosk & Frontend Integration" },
    { id: "troubleshooting", title: "Troubleshooting" },
    { id: "legal", title: "Legal & Compliance" },
  ];

  const filteredToc = tocItems.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    const handleScroll = () => {
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
            setActiveSection(item.id);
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
    const existing = article.querySelectorAll("mark.search-highlight");
    existing.forEach((m) => {
      const p = m.parentNode;
      if (p) { p.replaceChild(document.createTextNode(m.textContent || ""), m); p.normalize(); }
    });
    if (searchQuery.length < 2) { setMatchCount(0); return; }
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
    const regex = new RegExp(`(${searchQuery.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
    textNodes.forEach((textNode) => {
      const text = textNode.textContent || "";
      if (regex.test(text)) {
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;
        text.replace(regex, (match, _p1, offset) => {
          fragment.appendChild(document.createTextNode(text.slice(lastIndex, offset)));
          const mark = document.createElement("mark");
          mark.className = "search-highlight";
          mark.style.backgroundColor = "#60a5fa";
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
    document.title = "RPCS3 PS3 Emulator Arcade Cabinet Setup Guide 2026 | G&G Arcade";
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "RPCS3 PS3 Emulator Arcade Cabinet Setup Guide 2026",
      "description": "The ultimate RPCS3 setup guide from beginner to advanced — firmware installation, graphics optimization, Cell architecture tuning, cache management, and top PS3 games for arcade cabinets.",
      "author": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
      "publisher": { "@type": "Organization", "name": "G&G Arcade", "logo": { "@type": "ImageObject", "url": "https://ggarcadeai.com/logo.png" } },
      "datePublished": "2026-03-08",
      "dateModified": "2026-03-08",
      "mainEntityOfPage": { "@type": "WebPage", "@id": "https://ggarcadeai.com/emulation-guides/rpcs3" },
      "articleSection": "Emulation Guides",
      "keywords": "RPCS3, PS3 emulator, PlayStation 3 emulator, arcade cabinet, Cell Broadband Engine, PPU threads, SPU threads, shader compilation, firmware installation, RPCS3 setup guide 2026"
    });
    document.head.appendChild(script);
    const breadcrumb = document.createElement("script");
    breadcrumb.type = "application/ld+json";
    breadcrumb.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ggarcadeai.com/" },
        { "@type": "ListItem", "position": 2, "name": "Emulation Guides", "item": "https://ggarcadeai.com/emulation-guides" },
        { "@type": "ListItem", "position": 3, "name": "RPCS3 Guide", "item": "https://ggarcadeai.com/emulation-guides/rpcs3" }
      ]
    });
    document.head.appendChild(breadcrumb);
    return () => {
      document.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
        if (s.textContent?.includes("RPCS3")) s.remove();
      });
    };
  }, []);

  const accentBlue = "text-blue-400";
  const accentSilver = "text-slate-300";
  const calloutBg = "bg-blue-950/40 border border-blue-500/30";
  const sectionHeader = "text-3xl font-bold text-blue-400 mb-6";
  const subHeader = "text-xl font-semibold text-slate-200 mb-3 mt-6";
  const bodyText = "text-slate-300 leading-relaxed mb-4";
  const codeStyle = "bg-slate-800 px-2 py-0.5 rounded text-blue-300 font-mono text-sm";
  const callout = `${calloutBg} rounded-lg p-4 mb-6`;
  const warningBg = "bg-amber-950/40 border border-amber-500/30 rounded-lg p-4 mb-6";
  const dangerBg = "bg-red-950/40 border border-red-500/30 rounded-lg p-4 mb-6";

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <ReadingProgressBar />
      <Navigation />

      {/* Hero */}
      <div className="container mx-auto px-4 pt-32 pb-16">
        <div className="flex items-center gap-6 mb-6">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/rpcs3-logo-white_a2a06e0f.png"
            alt="RPCS3 Logo"
            className="w-36 md:w-52 object-contain"
            style={{ filter: "drop-shadow(0 0 12px rgba(37,99,235,0.8)) drop-shadow(0 4px 16px rgba(0,0,0,0.9))" }}
          />
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-slate-300 to-blue-600 bg-clip-text text-transparent">
            RPCS3 PS3 Arcade Cabinet Setup Guide
          </h1>
        </div>
        <p className="text-xl text-slate-300 mb-8">
          From Digital Resurrection to Advanced Cell Architecture Tuning — the complete professional guide to PS3 emulation on arcade cabinets
        </p>
        <div className="bg-slate-900/50 border border-blue-500/20 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <Search className="text-blue-400" size={20} />
            <input
              type="text"
              placeholder="Search this guide..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent border-none outline-none text-white placeholder-slate-500"
            />
          </div>
          {matchCount > 0 && (
            <div className="text-sm text-blue-400 mt-2">{matchCount} {matchCount === 1 ? "match" : "matches"} found</div>
          )}
        </div>
      </div>

      {/* Main Layout */}
      <div className="container mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* TOC */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-slate-900/50 border border-blue-500/20 rounded-lg p-6">
              <h2 className="text-xl font-bold text-blue-400 mb-4">Table of Contents</h2>
              <nav className="space-y-2">
                {filteredToc.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className={`block py-2 px-3 rounded transition-all text-sm ${
                      activeSection === item.id
                        ? "bg-blue-500/20 text-blue-400 border-l-4 border-blue-400"
                        : "text-slate-400 hover:text-blue-400 hover:bg-slate-800/50"
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {item.title}
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Article */}
          <article className="lg:col-span-3 prose prose-invert prose-blue max-w-none">

            {/* Introduction */}
            <section id="introduction" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Introduction to RPCS3</h2>
              <p className={bodyText}>
                The digital preservation of the PlayStation 3 is one of the most complex achievements in modern emulation. The console's unique <strong>Cell Broadband Engine</strong> — featuring an asymmetric multi-core die with one PowerPC Processing Unit (PPU) and eight Synergistic Processing Units (SPUs) — makes it notoriously difficult to map to standard x86 architectures. No other consumer console has presented such a profound engineering challenge to the emulation community.
              </p>
              <p className={bodyText}>
                However, with the right hardware and configuration, <strong>over 70% of the PS3 library is now fully playable from start to finish</strong>. RPCS3 is the world's first functional PS3 emulator, developed entirely by open-source contributors with no commercial backing. For arcade cabinet owners, this means access to one of the greatest game libraries ever assembled — Tekken 6, Street Fighter IV, BlazBlue, God of War III, and hundreds more — running at resolutions the original hardware could never achieve.
              </p>
              <p className={bodyText}>
                This guide walks through the exact steps to resurrect your PS3 library on your arcade cabinet PC, progressing from the basics through surgical, low-level optimizations that most guides never cover.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">If You Only Remember One Thing</p>
                <p className={accentSilver}>RPCS3 requires three synchronized pillars to work: the emulator software, the official PS3 firmware, and legally acquired game data. Missing any one of these three will result in a non-functional setup.</p>
              </div>

              <h3 className={subHeader}>Why RPCS3 on an Arcade Cabinet?</h3>
              <p className={bodyText}>
                The PS3 library contains some of the most arcade-appropriate games ever released. Fighting game fans gain access to Tekken 6, Street Fighter IV, BlazBlue: Calamity Trigger, and Mortal Kombat (2011). Beat-em-up enthusiasts can run the full God of War trilogy, Bayonetta, and Ninja Gaiden Sigma. Racing fans get Gran Turismo 5 and Ridge Racer 7. Light gun owners can run Time Crisis 4 and Resident Evil 5 with the PS Move Sharp Shooter peripheral.
              </p>
              <p className={bodyText}>
                Running on the G&G Arcade Beelink Mini PC (32GB RAM, 4TB SSD), RPCS3 performs exceptionally well for the majority of the library. The AMD Ryzen processor handles the Cell architecture translation efficiently, and the Vulkan backend ensures maximum GPU utilization.
              </p>
            </section>

            {/* Phase 1 */}
            <section id="phase1-beginner" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Phase 1: Beginner Setup — The Digital Resurrection</h2>
              <p className={bodyText}>
                To successfully emulate a PS3 title, you must synchronize three distinct pillars: the emulator software (RPCS3), the system firmware, and the game data. This phase covers each pillar in sequence.
              </p>

              <h3 className={subHeader}>Step 1: Installing the Firmware — The "Soul"</h3>
              <p className={bodyText}>
                RPCS3 is an empty vessel until you install the official PlayStation 3 firmware. This is a legal requirement — Sony distributes the firmware freely on their website for use with legitimate PS3 hardware.
              </p>
              <ol className="list-decimal list-inside space-y-2 text-slate-300 mb-4 ml-4">
                <li>Download the official <code className={codeStyle}>PS3UPDAT.PUP</code> file directly from Sony's PlayStation website.</li>
                <li>Launch RPCS3 and navigate to <code className={codeStyle}>File &gt; Install Firmware</code>.</li>
                <li>Select the downloaded <code className={codeStyle}>PS3UPDAT.PUP</code> file and wait for the installation to complete.</li>
                <li>RPCS3 will display a progress bar. The process takes approximately 30-60 seconds on modern hardware.</li>
              </ol>
              <div className={warningBg}>
                <p className="text-amber-300 font-semibold mb-1">Antivirus Conflict Warning</p>
                <p className="text-slate-300">If the firmware installation fails or freezes at 17% with a "failed to write file" error (often citing a <code className={codeStyle}>.txt</code> file), this is almost always caused by a defective antivirus — particularly Avast — flagging RPCS3 as ransomware due to its file system access patterns. <strong>Whitelist the entire RPCS3 directory</strong> in your antivirus settings and retry the installation. Windows Defender does not exhibit this behavior.</p>
              </div>

              <div className="my-8 rounded-xl overflow-hidden border border-blue-500/20">
                <div className="bg-slate-800/60 px-4 py-2 text-sm text-blue-400 font-semibold">Video Tutorial — RPCS3 PS3 Emulator Setup Guide 2026 (UrCasualGamer)</div>
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/UZIE_tnFj54"
                    title="RPCS3 PS3 Emulator Setup Guide 2026 - UrCasualGamer"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <h3 className={subHeader}>Step 2: Adding Game Data — Discs vs. Digital</h3>
              <p className={bodyText}>
                RPCS3 does not support reading game data directly from standard physical PS3 discs. You must provide legally acquired game assets in one of two formats:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-800/50 border border-blue-500/20 rounded-lg p-4">
                  <h4 className="text-blue-400 font-semibold mb-2">Digital Games (PKG + RAP)</h4>
                  <p className="text-slate-300 text-sm">PlayStation Network titles come in two parts: the <code className={codeStyle}>.PKG</code> (game data) and the <code className={codeStyle}>.RAP</code> (decryption license). Navigate to <code className={codeStyle}>File &gt; Install Packages/Raps/Edats</code> and select both files to install them to the virtual hard drive (<code className={codeStyle}>dev_hdd0</code>).</p>
                </div>
                <div className="bg-slate-800/50 border border-blue-500/20 rounded-lg p-4">
                  <h4 className="text-blue-400 font-semibold mb-2">Physical Discs (ISO Dumping)</h4>
                  <p className="text-slate-300 text-sm">If you have a decrypted ISO backup of your game, mount it in Windows (Right-click &gt; Mount) to create a virtual Blu-ray drive. Then use a tool like "Disc Dumper Windows" to extract the raw game folders so RPCS3 can read them. Do not attempt to load an ISO directly — RPCS3 requires the extracted folder structure.</p>
                </div>
              </div>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">If You Only Remember One Thing</p>
                <p className={accentSilver}>RPCS3 cannot read standard PS3 disc ISOs directly. Digital games need both the PKG and the RAP license file. Physical games must be extracted to folder format using a disc dumper tool.</p>
              </div>
            </section>

            {/* Phase 2 */}
            <section id="phase2-intermediate" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Phase 2: Intermediate Configuration & Optimization</h2>
              <p className={bodyText}>
                Once your games are loaded, it is time to optimize the emulator's settings. The most important concept to understand before touching any setting is the relationship between global and custom configurations.
              </p>

              <h3 className={subHeader}>Global vs. Custom Configurations — The Most Important Rule</h3>
              <p className={bodyText}>
                RPCS3 is highly configurable, but a "one-size-fits-all" approach will break certain games. RPCS3 prioritizes <strong>Custom Game Configurations over Global Settings</strong> — meaning you can have completely different settings for each game without affecting others.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">The Golden Rule</p>
                <p className={accentSilver}>Always right-click a specific game in your list and select <strong>Create Custom Configuration</strong>. This creates a dedicated <code className={codeStyle}>config_BLUSXXXXX.yml</code> file that overrides global settings for that game only. Never rely on global settings alone for games that require specific tweaks.</p>
              </div>

              <h3 className={subHeader}>Graphics and Framelimits</h3>
              <p className={bodyText}>
                Two settings have the highest impact on performance and compatibility:
              </p>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm text-slate-300 border-collapse">
                  <thead>
                    <tr className="border-b border-blue-500/30">
                      <th className="text-left py-2 px-3 text-blue-400">Setting</th>
                      <th className="text-left py-2 px-3 text-blue-400">Recommended Value</th>
                      <th className="text-left py-2 px-3 text-blue-400">Why</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-2 px-3 font-mono">Renderer</td>
                      <td className="py-2 px-3">Vulkan</td>
                      <td className="py-2 px-3">Fastest and most efficient modern backend. Significantly outperforms OpenGL for PS3 emulation.</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-2 px-3 font-mono">Framelimit</td>
                      <td className="py-2 px-3">PS3 Native</td>
                      <td className="py-2 px-3">Some titles tie physics engines to framerate. Uncapped without patches causes the "Road Runner" effect — games run at double speed.</td>
                    </tr>
                    <tr className="border-b border-slate-700/50">
                      <td className="py-2 px-3 font-mono">Resolution Scale</td>
                      <td className="py-2 px-3">200% (1440p) or 300% (4K)</td>
                      <td className="py-2 px-3">PS3 native is 720p. Scaling to 1440p or 4K dramatically improves visual quality on arcade monitors.</td>
                    </tr>
                    <tr>
                      <td className="py-2 px-3 font-mono">Anisotropic Filtering</td>
                      <td className="py-2 px-3">16x</td>
                      <td className="py-2 px-3">Eliminates texture blurring on surfaces at oblique angles. Minimal performance cost on modern GPUs.</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <h3 className={subHeader}>Controller Setup — Preserving Sixaxis Motion</h3>
              <p className={bodyText}>
                To utilize Sixaxis motion controls — which are mandatory for games like Heavy Rain, Killzone, and Folklore — you must configure your controllers correctly. The most common mistake is using XInput wrappers.
              </p>
              <div className={dangerBg}>
                <p className="text-red-300 font-semibold mb-1">Critical: Do Not Use XInput Wrappers</p>
                <p className="text-slate-300">Software like DS4Windows translates your controller into a generic Xbox standard, <strong>stripping away all Sixaxis motion data</strong>. Games that require motion controls will either fail to launch or become unplayable. Uninstall or disable DS4Windows before configuring RPCS3.</p>
              </div>
              <p className={bodyText}>
                The correct approach: RPCS3 supports DualShock 3, DualShock 4, and DualSense natively. Navigate to <code className={codeStyle}>Configuration &gt; Pads</code> and select the <strong>DualShock 4</strong> or <strong>DualSense</strong> handler directly. For arcade cabinet joysticks, use the <strong>XInput</strong> handler for standard button mapping — motion controls are not relevant for arcade sticks.
              </p>

              <h3 className={subHeader}>Decoding Shader Compilation Stutter</h3>
              <p className={bodyText}>
                When playing a game for the first time, you will likely see a "Compiling Shaders" prompt accompanied by severe stuttering. Understanding why this happens prevents unnecessary panic and incorrect troubleshooting.
              </p>
              <p className={bodyText}>
                <strong>Why it happens:</strong> The emulator is translating the PS3's alien graphical instructions into a format your modern PC GPU understands. This translation is called shader compilation, and it must happen the first time each unique graphical effect is encountered.
              </p>
              <p className={bodyText}>
                <strong>The fix:</strong> This is normal and temporary. Enable <code className={codeStyle}>Async (multi-threaded)</code> in the GPU tab to allow the game to continue rendering while compiling. Once a shader is translated, it is saved to your cache permanently — returning to that same area later will be completely smooth.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">If You Only Remember One Thing</p>
                <p className={accentSilver}>Shader compilation stutter on first play is normal and expected. Enable Async (multi-threaded) to minimize it. The stutter disappears permanently once the shader cache is built — do not delete your shader cache unless you experience graphical corruption.</p>
              </div>

              <div className="my-8 rounded-xl overflow-hidden border border-blue-500/20">
                <div className="bg-slate-800/60 px-4 py-2 text-sm text-blue-400 font-semibold">Video Tutorial — RPCS3 Full Setup Guide 2025 — 17 Chapters (Keyvan)</div>
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/6kK3lW_lQV0"
                    title="RPCS3 PS3 Emulator Full Setup Guide 2025 - Keyvan"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Phase 3 */}
            <section id="phase3-advanced" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Phase 3: Advanced Architecture — The Specialist Toolkit</h2>
              <p className={bodyText}>
                For power users pushing the limits of their hardware, standard GUI settings are not enough. The PS3's Cell architecture — 1 PPU and 8 SPUs — creates massive thread scheduling hazards on PC processors that require manual intervention to resolve.
              </p>

              <h3 className={subHeader}>The "PPU Threads: 1" Hack — Legacy 4-Core CPUs</h3>
              <p className={bodyText}>
                If you are running an older 4-core processor (such as an Intel i5-2500K or i5-6600K), you will experience severe thread starvation that manifests as random stuttering and frame drops. The fix is not found anywhere in the emulator's menu — it requires direct file editing.
              </p>
              <div className="bg-slate-900 border border-blue-500/30 rounded-lg p-4 mb-4 font-mono text-sm">
                <p className="text-slate-400 mb-2"># Navigate to your RPCS3 installation folder:</p>
                <p className="text-blue-300">Config/Custom_configs/</p>
                <p className="text-slate-400 mt-3 mb-2"># Open your game's .yml file with a text editor</p>
                <p className="text-slate-400 mb-2"># Find this line:</p>
                <p className="text-red-400">PPU Threads: 2</p>
                <p className="text-slate-400 mt-2 mb-2"># Change it to:</p>
                <p className="text-green-400">PPU Threads: 1</p>
              </div>
              <p className={bodyText}>
                <strong>Why this works:</strong> Restricting the PPU to a single thread dedicates one hardware core entirely to the PPU, stopping the operating system from constantly shuffling tasks and overwhelming the CPU scheduler. This setting is intentionally absent from the UI because it is harmful on modern multi-core processors — use it only on 4-core or older systems.
              </p>

              <h3 className={subHeader}>Hybrid Architecture Hazards — Intel 12th Gen and Later</h3>
              <p className={bodyText}>
                Modern Intel processors (12th Gen Alder Lake and later) utilize a mix of <strong>Performance-cores (P-cores)</strong> and <strong>Efficiency-cores (E-cores)</strong>. This hybrid architecture is a scheduling nightmare for RPCS3's SPU threads.
              </p>
              <p className={bodyText}>
                The problem: If the Windows scheduler mistakes a momentarily idle SPU thread for background noise, it will migrate that thread to an E-core. Because E-cores lack AVX-512 support and have significantly lower IPC than P-cores, your framerate will instantly drop by 50% or more — often with no warning.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">The Fix for Intel 12th Gen+</p>
                <p className={accentSilver}>In the CPU tab, ensure <strong>Enable thread scheduler (RPCS3 Scheduler)</strong> is active. This enforces strict P-core residency for SPU threads, preventing the Windows scheduler from migrating critical emulation threads to E-cores.</p>
              </div>

              <h3 className={subHeader}>Advanced Audio Synchronization</h3>
              <p className={bodyText}>
                Audio thread starvation causes aggressive popping and crackling that can make games unplayable. The standard fix is counterintuitive:
              </p>
              <div className="bg-slate-800/50 border border-blue-500/20 rounded-lg p-4 mb-4">
                <p className="text-slate-300 mb-2"><strong className="text-blue-400">Step 1:</strong> Lower your Audio Buffering slider from <code className={codeStyle}>100ms</code> to <code className={codeStyle}>20ms</code>.</p>
                <p className="text-slate-400 text-sm mb-3">While counterintuitive, this forces the audio threads to stay tightly synchronized with the game's internal clock, preventing temporal "drift" that causes crackling.</p>
                <p className="text-slate-300 mb-2"><strong className="text-blue-400">Step 2 (if crackling persists):</strong> Open Windows Task Manager, locate <code className={codeStyle}>Windows Audio Device Graph Isolation</code>, and end the task.</p>
                <p className="text-slate-400 text-sm">It will immediately restart cleanly and often resolves deep system-level audio conflicts with RPCS3. This is a Windows service, not a critical process — ending it is safe.</p>
              </div>

              <div className="my-8 rounded-xl overflow-hidden border border-blue-500/20">
                <div className="bg-slate-800/60 px-4 py-2 text-sm text-blue-400 font-semibold">Video Tutorial — RPCS3 PS3 Emulator Setup Guide (UrCasualGamer — 1.1M views)</div>
                <div className="aspect-video">
                  <iframe
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/L3ndQ-fQdMM"
                    title="PS3 Emulator RPCS3 Setup Guide - UrCasualGamer"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">If You Only Remember One Thing</p>
                <p className={accentSilver}>For Intel 12th Gen+ CPUs: enable the RPCS3 Scheduler to prevent SPU thread migration to E-cores. For audio crackling: lower buffering to 20ms and restart Windows Audio Device Graph Isolation. Both fixes are counterintuitive but effective.</p>
              </div>
            </section>

            {/* Phase 4 */}
            <section id="phase4-cache" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Phase 4: Cache Diagnostics & Maintenance</h2>
              <p className={bodyText}>
                Automated PC cleaning tools — CCleaner, Disk Cleanup, and similar utilities — often ruin RPCS3 installations by deleting caches that the emulator depends on. Understanding which caches are safe to touch and which will cost you hours of recompiling is essential for long-term maintenance.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className={dangerBg}>
                  <h4 className="text-red-400 font-bold mb-2">DO NOT DELETE — PPU / SPU Caches</h4>
                  <p className="text-slate-300 text-sm">RPCS3 relies heavily on its LLVM recompilers. Deleting these caches forces the emulator to re-translate the game's core executable from scratch. This results in a massive, time-intensive "Compiling PPU/SPU Modules" delay on your next boot — often 10-30 minutes for complex titles. <strong>Preserve these at all costs.</strong></p>
                  <p className="text-slate-400 text-xs mt-2">Location: <code className={codeStyle}>RPCS3/cache/</code></p>
                </div>
                <div className="bg-green-950/40 border border-green-500/30 rounded-lg p-4">
                  <h4 className="text-green-400 font-bold mb-2">SAFE TO DELETE — Shader Caches</h4>
                  <p className="text-slate-300 text-sm">If you experience permanent graphical glitches, missing geometry, or severe visual "pop-in" that does not resolve itself, your shader cache may be corrupted. You can safely clear the shader cache. Be prepared for the temporary "Compiling Shaders" stutter to return as it rebuilds — this is normal and will resolve after one playthrough of the affected areas.</p>
                  <p className="text-slate-400 text-xs mt-2">Location: <code className={codeStyle}>RPCS3/cache/[game_id]/shaders/</code></p>
                </div>
              </div>

              <h3 className={subHeader}>Protecting Your Cache from Automated Cleaners</h3>
              <p className={bodyText}>
                Add the entire RPCS3 directory to the exclusion list of any automated cleaning tool you use. CCleaner, in particular, will identify the PPU/SPU cache files as "junk" due to their size and non-standard format. Deleting them is the single most common cause of "RPCS3 suddenly runs slowly" reports on forums — and the fix is always the same: wait for the recompilation to complete.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">If You Only Remember One Thing</p>
                <p className={accentSilver}>PPU and SPU caches = never delete (hours to rebuild). Shader caches = safe to delete if you have graphical corruption (rebuilds automatically during gameplay). Add RPCS3 to your antivirus and cleaner exclusion lists immediately after installation.</p>
              </div>
            </section>

            {/* Top Games */}
            <section id="top-games" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Top PS3 Games for Arcade Cabinets</h2>
              <p className={bodyText}>
                The PS3 library contains an extraordinary range of arcade-appropriate titles. The following games are selected for their compatibility with RPCS3, their suitability for arcade cabinet controls, and their entertainment value in a public or home arcade setting.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-slate-300 border-collapse">
                  <thead>
                    <tr className="border-b border-blue-500/30">
                      <th className="text-left py-2 px-3 text-blue-400">#</th>
                      <th className="text-left py-2 px-3 text-blue-400">Game</th>
                      <th className="text-left py-2 px-3 text-blue-400">Genre</th>
                      <th className="text-left py-2 px-3 text-blue-400">Compatibility</th>
                      <th className="text-left py-2 px-3 text-blue-400">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["1", "Tekken 6", "Fighting", "Playable", "60fps, excellent arcade stick support"],
                      ["2", "Street Fighter IV", "Fighting", "Playable", "Arcade-perfect port, all DLC characters"],
                      ["3", "BlazBlue: Calamity Trigger", "Fighting", "Playable", "60fps, outstanding on arcade sticks"],
                      ["4", "Mortal Kombat (2011)", "Fighting", "Playable", "Full roster, excellent performance"],
                      ["5", "Marvel vs. Capcom 3", "Fighting", "Playable", "60fps, all characters available"],
                      ["6", "God of War III", "Action", "Playable", "Stunning at 4K upscale"],
                      ["7", "Bayonetta", "Action", "Playable", "60fps on capable hardware"],
                      ["8", "Ninja Gaiden Sigma", "Action", "Playable", "Excellent performance"],
                      ["9", "Gran Turismo 5", "Racing", "Playable", "Requires custom config for best performance"],
                      ["10", "Ridge Racer 7", "Racing", "Playable", "Arcade-perfect, 60fps"],
                      ["11", "Wipeout HD", "Racing", "Playable", "60fps, stunning visuals at 4K"],
                      ["12", "Time Crisis 4", "Light Gun", "Playable", "Requires Sinden lightgun calibration"],
                      ["13", "Resident Evil 5", "Shooter", "Playable", "Co-op capable, excellent performance"],
                      ["14", "Metal Gear Solid 4", "Action", "Ingame", "Requires per-game config, some cutscene issues"],
                      ["15", "Uncharted 2", "Action", "Playable", "Excellent showcase title for cabinet demos"],
                      ["16", "Demon's Souls", "RPG/Action", "Playable", "60fps with custom config"],
                      ["17", "Virtua Fighter 5", "Fighting", "Playable", "Arcade-perfect, outstanding on sticks"],
                      ["18", "Dead or Alive 5", "Fighting", "Playable", "60fps, full roster"],
                      ["19", "Super Street Fighter IV: AE", "Fighting", "Playable", "Best version of SF4, all characters"],
                      ["20", "Guilty Gear Xrd -SIGN-", "Fighting", "Playable", "60fps, exceptional arcade stick title"],
                    ].map(([num, game, genre, compat, notes]) => (
                      <tr key={num} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                        <td className="py-2 px-3 text-slate-500">{num}</td>
                        <td className="py-2 px-3 font-medium text-slate-200">{game}</td>
                        <td className="py-2 px-3 text-slate-400">{genre}</td>
                        <td className="py-2 px-3">
                          <span className={`px-2 py-0.5 rounded text-xs font-semibold ${compat === "Playable" ? "bg-green-900/50 text-green-400" : "bg-yellow-900/50 text-yellow-400"}`}>
                            {compat}
                          </span>
                        </td>
                        <td className="py-2 px-3 text-slate-400 text-xs">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-slate-500 text-xs mt-2">Compatibility ratings based on RPCS3 compatibility list. "Playable" = completes without major issues. "Ingame" = starts and runs with minor issues.</p>
            </section>

            {/* Kiosk Mode */}
            <section id="kiosk-mode" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Kiosk & Frontend Integration</h2>
              <p className={bodyText}>
                Integrating RPCS3 into a LaunchBox or BigBox frontend for arcade cabinet use requires specific configuration to ensure games launch cleanly and exit properly without exposing the emulator's UI.
              </p>

              <h3 className={subHeader}>LaunchBox Integration</h3>
              <p className={bodyText}>
                In LaunchBox, add RPCS3 as an emulator and set the default command-line parameters to launch games directly:
              </p>
              <div className="bg-slate-900 border border-blue-500/30 rounded-lg p-4 mb-4 font-mono text-sm">
                <p className="text-slate-400 mb-2"># LaunchBox emulator path:</p>
                <p className="text-blue-300">C:\Emulators\RPCS3\rpcs3.exe</p>
                <p className="text-slate-400 mt-3 mb-2"># Command-line parameters (replace with your game path):</p>
                <p className="text-blue-300">--no-gui "%rompath%\%rom%"</p>
              </div>
              <p className={bodyText}>
                The <code className={codeStyle}>--no-gui</code> flag suppresses the RPCS3 interface entirely, launching directly into the game. This is essential for kiosk mode — customers should never see the emulator's configuration screens.
              </p>

              <h3 className={subHeader}>Safe Exit Protocol</h3>
              <p className={bodyText}>
                RPCS3 does not respond to standard process termination gracefully in all cases. For reliable exit from LaunchBox/BigBox, configure the exit hotkey within RPCS3 itself (<code className={codeStyle}>Configuration &gt; Hotkeys &gt; Exit Game</code>) and map it to a button combination on your arcade cabinet that players cannot accidentally trigger.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">Recommended Exit Combination</p>
                <p className={accentSilver}>Map the exit hotkey to a simultaneous press of Player 1 Start + Player 2 Start + a dedicated admin button. This three-button combination is virtually impossible to trigger accidentally during gameplay.</p>
              </div>
            </section>

            {/* Troubleshooting */}
            <section id="troubleshooting" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Troubleshooting</h2>
              <div className="space-y-4">
                {[
                  {
                    problem: "Black screen on game launch",
                    solution: "Verify firmware is installed correctly (File > Boot > check firmware status). Ensure game files are not corrupted. Try switching renderer from Vulkan to OpenGL temporarily to isolate GPU driver issues.",
                  },
                  {
                    problem: "Firmware installation fails at 17%",
                    solution: "Antivirus (especially Avast) is blocking the write. Whitelist the entire RPCS3 directory in your antivirus settings and retry. Windows Defender does not cause this issue.",
                  },
                  {
                    problem: "Severe stuttering on first play",
                    solution: "This is normal shader compilation. Enable Async (multi-threaded) in the GPU tab. The stuttering disappears permanently once the shader cache is built.",
                  },
                  {
                    problem: "Game runs at double speed (Road Runner effect)",
                    solution: "Set Framelimit to 'PS3 Native' in the CPU tab. The game's physics engine is tied to framerate and is running uncapped.",
                  },
                  {
                    problem: "Audio crackling and popping",
                    solution: "Lower Audio Buffering from 100ms to 20ms. If it persists, open Task Manager and end 'Windows Audio Device Graph Isolation' — it will restart cleanly.",
                  },
                  {
                    problem: "50% framerate drop on Intel 12th Gen+",
                    solution: "Enable 'Enable thread scheduler (RPCS3 Scheduler)' in the CPU tab. SPU threads are being migrated to E-cores by the Windows scheduler.",
                  },
                  {
                    problem: "RPCS3 suddenly runs slowly after PC cleanup",
                    solution: "A cleaning tool deleted your PPU/SPU cache. Wait for the 'Compiling PPU/SPU Modules' process to complete on next launch — this can take 10-30 minutes but only happens once per game.",
                  },
                  {
                    problem: "Motion controls not working (Heavy Rain, Killzone)",
                    solution: "Disable DS4Windows or any XInput wrapper. In RPCS3, go to Configuration > Pads and select the DualShock 4 or DualSense handler directly.",
                  },
                ].map(({ problem, solution }) => (
                  <div key={problem} className="bg-slate-800/50 border border-blue-500/20 rounded-lg p-4">
                    <p className="text-blue-400 font-semibold mb-1">{problem}</p>
                    <p className="text-slate-300 text-sm">{solution}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Legal */}
            <section id="legal" className="mb-16 scroll-mt-24">
              <h2 className={sectionHeader}>Legal & Compliance</h2>
              <p className={bodyText}>
                RPCS3 is a legal, open-source emulator. The software itself does not contain any copyrighted Sony code — it reimplements the PS3's functionality from scratch through clean-room reverse engineering. Using RPCS3 is legal in most jurisdictions.
              </p>
              <p className={bodyText}>
                <strong>What is legal:</strong> Downloading and using RPCS3. Downloading the official PS3 firmware from Sony's website. Playing backup copies of games you legally own.
              </p>
              <p className={bodyText}>
                <strong>What is not legal:</strong> Downloading game ROMs or ISOs from the internet for games you do not own. Distributing game files. Using RPCS3 to play games you have not purchased.
              </p>
              <div className={callout}>
                <p className="text-blue-300 font-semibold mb-1">The G&G Arcade Position</p>
                <p className={accentSilver}>G&G Arcade cabinets ship with RPCS3 pre-installed and configured. Game libraries are the responsibility of the customer. We provide the tools and the knowledge — you provide the games you legally own.</p>
              </div>

              {/* G&G CTA */}
              <div className="mt-12 bg-gradient-to-r from-blue-950/60 to-slate-900/60 border border-blue-500/30 rounded-xl p-8 text-center">
                <h3 className="text-2xl font-bold text-white mb-3">Want RPCS3 Pre-Configured on Your Cabinet?</h3>
                <p className="text-slate-300 mb-6">Every G&G Arcade cabinet ships with RPCS3 installed, configured, and integrated into LaunchBox — ready to run your PS3 library from day one.</p>
                <a
                  href="/build-cabinet"
                  className="inline-block bg-gradient-to-r from-blue-600 to-blue-800 text-white font-bold px-8 py-3 rounded-lg hover:from-blue-500 hover:to-blue-700 transition-all"
                >
                  Build Your Cabinet
                </a>
              </div>
            </section>

          </article>
        </div>
      </div>
    </div>
  );
}
