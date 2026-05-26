import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Search, ChevronRight } from "lucide-react";

export default function FlycastGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");
  const [matchCount, setMatchCount] = useState(0);

  const sections = [
    { id: "introduction", title: "Introduction to Flycast" },
    { id: "supported-hardware", title: "Supported Hardware Platforms" },
    { id: "rom-formats", title: "ROM Formats & Game Files" },
    { id: "bios-setup", title: "BIOS Setup" },
    { id: "installation", title: "Installation & First Launch" },
    { id: "graphics-performance", title: "Graphics & Performance" },
    { id: "controller-configuration", title: "Controller Configuration" },
    { id: "advanced-config", title: "Advanced Configurations" },
    { id: "arcade-automation", title: "Arcade Automation & Kiosk Mode" },
    { id: "top-games", title: "Top Dreamcast & NAOMI Games for Cabinets" },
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
          mark.style.backgroundColor = "#8b5cf6";
          mark.style.color = "#fff";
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
    document.title = "Flycast Arcade Cabinet Setup: The Definitive Dreamcast & NAOMI Emulator Guide | G&G Arcade";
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
            { "@type": "ListItem", position: 3, name: "Flycast Guide", item: "https://ggarcadeai.com/emulation-guides/flycast" },
          ],
        },
        {
          "@type": "TechArticle",
          headline: "Flycast Arcade Cabinet Setup: The Definitive Dreamcast & NAOMI Emulator Guide",
          description: "The most comprehensive Flycast setup guide for arcade cabinets. Covers Dreamcast, NAOMI, NAOMI 2, Atomiswave, and System SP hardware, BIOS setup, ROM formats, graphics optimization, widescreen cheats, light gun configuration, DCnet online play, HD texture packs, and the top arcade titles for cabinet use.",
          author: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
          publisher: { "@type": "Organization", name: "G&G Arcade", url: "https://ggarcadeai.com" },
          datePublished: "2025-01-01",
          dateModified: new Date().toISOString().split("T")[0],
          url: "https://ggarcadeai.com/emulation-guides/flycast",
          about: { "@type": "SoftwareApplication", name: "Flycast", applicationCategory: "Emulator", operatingSystem: "Windows" },
          keywords: "Flycast setup, Dreamcast emulator arcade cabinet, NAOMI emulator, Atomiswave emulator, Flycast best settings, Flycast BIOS, Flycast widescreen, Flycast light gun, Flycast DCnet, Flycast kiosk mode",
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
      <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 border-b border-purple-500/20 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="flex items-center gap-3 text-purple-400 text-sm mb-4">
            <a href="/emulation-guides" className="hover:text-purple-300 transition-colors">Emulation Guides</a>
            <ChevronRight className="w-4 h-4" />
            <span>Flycast</span>
          </div>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
            <div className="w-28 h-28 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center shrink-0 p-3">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/39f4eef0175c754bb90417358b0133c3_e2ace44c.png"
                alt="Flycast Logo"
                className="w-full h-full object-contain"
                style={{ filter: "drop-shadow(0 0 14px rgba(139, 92, 246, 0.8)) drop-shadow(0 4px 16px rgba(0, 0, 0, 0.8))" }}
              />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-3">
                Flycast: The Definitive<br />
                <span className="text-purple-400">Arcade Cabinet Guide</span>
              </h1>
              <p className="text-slate-300 text-lg max-w-2xl">
                From Dreamcast living room classics to NAOMI arcade board legends — the complete guide to running Sega's 6th-generation hardware on your arcade cabinet.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["Dreamcast", "NAOMI 1 & 2", "Atomiswave", "System SP", "Windows 10/11", "Arcade-Ready"].map((tag) => (
                  <span key={tag} className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full text-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* Sidebar */}
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-24 space-y-4">
              <div className="bg-slate-900 border border-purple-500/20 rounded-xl p-5">
                <h3 className="text-purple-400 font-bold text-sm uppercase tracking-wider mb-4">Search This Guide</h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search Flycast topics..."
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                {searchQuery.length >= 2 && (
                  <p className="text-xs text-slate-400 mt-2">{matchCount} match{matchCount !== 1 ? "es" : ""} found</p>
                )}
              </div>
              <div className="bg-slate-900 border border-purple-500/20 rounded-xl p-5">
                <h3 className="text-purple-400 font-bold text-sm uppercase tracking-wider mb-4">Table of Contents</h3>
                <nav className="space-y-1">
                  {filteredSections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`block text-sm py-1.5 px-3 rounded-lg transition-all ${
                        activeSection === section.id
                          ? "bg-purple-500/20 text-purple-300 font-medium"
                          : "text-slate-400 hover:text-white hover:bg-slate-800"
                      }`}
                    >
                      {section.title}
                    </a>
                  ))}
                </nav>
              </div>
              <div className="bg-purple-900/20 border border-purple-500/30 rounded-xl p-5">
                <h3 className="text-purple-300 font-bold text-sm mb-2">Want It Pre-Built?</h3>
                <p className="text-slate-400 text-xs mb-3">Every G&G Arcade cabinet ships with Flycast pre-configured, BIOS loaded, and your favorite Dreamcast & NAOMI titles ready to play.</p>
                <a href="/build-cabinet" className="block text-center bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">
                  Build My Cabinet →
                </a>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article className="flex-1 min-w-0">

            {/* Section 1: Introduction */}
            <section id="introduction" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">01.</span> Introduction to Flycast
              </h2>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Flycast is the gold-standard emulator for Sega's 6th-generation arcade and console hardware. It is an open-source, multi-platform emulator that accurately recreates the Sega Dreamcast console alongside a family of professional arcade boards that powered some of the most iconic titles in arcade history. If you have ever wanted to play Crazy Taxi, Marvel vs. Capcom 2, Virtua Fighter 4, or House of the Dead 2 on your arcade cabinet exactly as they were meant to be experienced, Flycast is your answer.
              </p>
              <p className="text-slate-300 mb-4 leading-relaxed">
                What makes Flycast exceptional for arcade cabinet builders is its scope. Unlike most emulators that target a single platform, Flycast covers the entire Sega 6th-generation ecosystem: the Dreamcast home console, the NAOMI arcade board (and its successor NAOMI 2), the Sammy Atomiswave, and the Sega System SP. This means a single emulator handles hundreds of arcade titles that would otherwise require multiple separate setups.
              </p>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Flycast is actively maintained, receives regular updates, and supports modern features like Vulkan rendering, HD texture packs, widescreen cheats, light gun input, and even restored online multiplayer through DCnet. For arcade cabinet builders, it is one of the most rewarding emulators to configure correctly — and this guide will take you through every step.
              </p>

              <div className="bg-purple-900/20 border-l-4 border-purple-500 rounded-r-xl p-5 mb-6">
                <p className="text-purple-300 font-bold text-sm uppercase tracking-wider mb-1">If You Only Remember One Thing</p>
                <p className="text-white">Flycast covers five distinct hardware platforms in one emulator. Always match your BIOS files to the platform you are running — Dreamcast, NAOMI, NAOMI 2, Atomiswave, and System SP each require their own BIOS files for full compatibility.</p>
              </div>
            </section>

            {/* Section 2: Supported Hardware */}
            <section id="supported-hardware" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">02.</span> Supported Hardware Platforms
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Understanding what Flycast emulates is essential for building the right game library and configuring the right settings. Each platform has distinct hardware characteristics that affect how you set up ROMs, BIOS files, and performance options.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {[
                  {
                    name: "Sega Dreamcast",
                    years: "1998–2001",
                    color: "purple",
                    desc: "The home console that launched Sega's online gaming era. Runs GDI and CHD disc images. Home to Sonic Adventure, Shenmue, Jet Grind Radio, and the definitive version of many fighting games.",
                    highlight: "Best for: Living room classics brought to the arcade"
                  },
                  {
                    name: "Sega NAOMI",
                    years: "1998–2006",
                    color: "violet",
                    desc: "The arcade board that shared its architecture with the Dreamcast. Powered Crazy Taxi, House of the Dead 2, Marvel vs. Capcom 2, and Virtua Tennis. Uses .zip ROM archives.",
                    highlight: "Best for: Pure arcade cabinet authenticity"
                  },
                  {
                    name: "Sega NAOMI 2",
                    years: "2000–2005",
                    color: "fuchsia",
                    desc: "The successor to NAOMI with two CPUs and two GPUs for dramatically improved 3D performance. Runs Virtua Fighter 4, Virtua Fighter 4 Evolution, and Guilty Gear XX. Requires Vulkan or OpenGL — DirectX will crash.",
                    highlight: "Best for: The most demanding 3D arcade titles"
                  },
                  {
                    name: "Sammy Atomiswave",
                    years: "2003–2007",
                    color: "indigo",
                    desc: "Sammy's arcade platform built on Dreamcast hardware. Home to Guilty Gear Isuka, King of Fighters XI, Metal Slug 6, and Fist of the North Star. Uses .zip ROM archives with awbios.zip.",
                    highlight: "Best for: Fighting game collections"
                  },
                  {
                    name: "Sega System SP",
                    years: "2004–2008",
                    color: "blue",
                    desc: "A compact arcade platform designed for redemption and card-based games. Famous for Mushiking and Dinosaur King, which used physical barcode trading cards. Flycast emulates the card scanner.",
                    highlight: "Best for: Novelty and collector arcade experiences"
                  },
                ].map((platform) => (
                  <div key={platform.name} className="bg-slate-900 border border-slate-700 rounded-xl p-5">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-white font-bold text-lg">{platform.name}</h3>
                      <span className="text-slate-500 text-xs">{platform.years}</span>
                    </div>
                    <p className="text-slate-400 text-sm mb-3 leading-relaxed">{platform.desc}</p>
                    <p className="text-purple-400 text-xs font-semibold">{platform.highlight}</p>
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 border border-purple-500/20 rounded-xl p-5">
                <h3 className="text-white font-bold mb-3">NAOMI 2 Critical Warning</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  NAOMI 2 games (Virtua Fighter 4, Virtua Fighter 4 Evolution) will <strong className="text-red-400">crash or boot loop</strong> if you use DirectX 9 or DirectX 11 as your graphics API. This is a known hardware limitation — NAOMI 2's dual-GPU architecture is incompatible with DirectX rendering in Flycast. Always use <strong className="text-purple-300">Vulkan</strong> or <strong className="text-purple-300">OpenGL</strong> for NAOMI 2 titles.
                </p>
              </div>
            </section>

            {/* Section 3: ROM Formats */}
            <section id="rom-formats" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">03.</span> ROM Formats & Game Files
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Flycast supports multiple file formats depending on which platform you are running. Choosing the right format saves storage space, ensures compatibility, and prevents audio or video quality loss. Here is a plain-English breakdown of every format you will encounter.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    format: "CHD",
                    badge: "RECOMMENDED",
                    badgeColor: "green",
                    desc: "The best format for Dreamcast games. CHD (Compressed Hunks of Data) takes a perfect copy of the original disc and compresses it into a single file with zero quality loss. Smaller than GDI, easier to manage, and fully accurate. Always choose CHD when available.",
                  },
                  {
                    format: "GDI",
                    badge: "GOOD",
                    badgeColor: "blue",
                    desc: "A perfect, raw dump of the original GD-ROM disc. Fully accurate but consists of multiple files (a .gdi index plus multiple .bin/.raw tracks) that must be kept together in the same folder. Takes significantly more storage than CHD.",
                  },
                  {
                    format: "CDI",
                    badge: "AVOID",
                    badgeColor: "red",
                    desc: "Originally created to fit Dreamcast games onto blank CD-Rs. These are not accurate dumps — they often have cut content, compressed audio, or lower-quality video to save space. Only use CDI if no GDI or CHD version exists.",
                  },
                  {
                    format: "Arcade .zip",
                    badge: "REQUIRED FOR ARCADE",
                    badgeColor: "purple",
                    desc: "NAOMI, NAOMI 2, Atomiswave, and System SP games use compressed .zip archives — exactly like MAME. Do not extract these. Flycast reads them directly from the zip, just as the original arcade hardware would read from its ROM chips.",
                  },
                ].map((item) => (
                  <div key={item.format} className="bg-slate-900 border border-slate-700 rounded-xl p-5 flex gap-4">
                    <div className="shrink-0">
                      <span className="font-mono font-black text-purple-300 text-lg">.{item.format.toLowerCase().replace(" ", "")}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-white font-bold">{item.format}</span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          item.badgeColor === "green" ? "bg-green-500/20 text-green-400" :
                          item.badgeColor === "blue" ? "bg-blue-500/20 text-blue-400" :
                          item.badgeColor === "red" ? "bg-red-500/20 text-red-400" :
                          "bg-purple-500/20 text-purple-400"
                        }`}>{item.badge}</span>
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-purple-900/20 border-l-4 border-purple-500 rounded-r-xl p-5">
                <p className="text-purple-300 font-bold text-sm uppercase tracking-wider mb-1">If You Only Remember One Thing</p>
                <p className="text-white">For Dreamcast: always use CHD. For arcade boards (NAOMI, Atomiswave): always leave ROMs in their .zip archives. Never extract arcade zips.</p>
              </div>
            </section>

            {/* Section 4: BIOS Setup */}
            <section id="bios-setup" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">04.</span> BIOS Setup
              </h2>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Flycast includes a built-in "HLE" (High-Level Emulation) BIOS that can boot many games without real firmware files. However, for maximum compatibility — especially with arcade hardware — you need the original BIOS files. Missing or incorrect BIOS files are the number-one cause of games failing to boot.
              </p>

              <h3 className="text-xl font-bold text-white mb-4">BIOS File Placement</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Where you place BIOS files depends on whether you are using standalone Flycast or Flycast through RetroArch:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <h4 className="text-purple-300 font-bold mb-2">Standalone Flycast</h4>
                  <code className="text-green-400 text-sm font-mono">flycast/data/</code>
                  <p className="text-slate-400 text-sm mt-2">Place all BIOS files directly in the <code className="text-green-400 font-mono">data</code> folder inside your Flycast installation directory.</p>
                </div>
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                  <h4 className="text-purple-300 font-bold mb-2">RetroArch (Flycast Core)</h4>
                  <code className="text-green-400 text-sm font-mono">RetroArch/system/dc/</code>
                  <p className="text-slate-400 text-sm mt-2">Place all BIOS files in the <code className="text-green-400 font-mono">system/dc</code> subfolder of your RetroArch installation.</p>
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Required BIOS Files by Platform</h3>
              <div className="overflow-x-auto mb-6">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left text-purple-400 font-bold py-3 pr-4">Platform</th>
                      <th className="text-left text-purple-400 font-bold py-3 pr-4">File Name</th>
                      <th className="text-left text-purple-400 font-bold py-3">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {[
                      { platform: "Dreamcast", file: "dc_boot.bin", purpose: "System menu and boot ROM — the console's main firmware" },
                      { platform: "Dreamcast", file: "dc_flash.bin", purpose: "Stores time, date, language, and regional settings" },
                      { platform: "NAOMI 1", file: "naomi.zip", purpose: "NAOMI arcade board firmware — required for all NAOMI 1 games" },
                      { platform: "NAOMI 2", file: "naomi2.zip", purpose: "NAOMI 2 arcade board firmware — required for VF4 and other NAOMI 2 titles" },
                      { platform: "Atomiswave", file: "awbios.zip", purpose: "Sammy Atomiswave board firmware — required for all Atomiswave games" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-900/50">
                        <td className="py-3 pr-4 text-white font-medium">{row.platform}</td>
                        <td className="py-3 pr-4 font-mono text-green-400">{row.file}</td>
                        <td className="py-3 text-slate-400">{row.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-5">
                <h4 className="text-amber-300 font-bold mb-2">BIOS Sourcing Note</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  BIOS files are copyrighted firmware owned by Sega. They must be dumped from hardware you legally own. G&G Arcade does not distribute BIOS files. Every G&G Arcade cabinet ships with all necessary BIOS files pre-loaded and pre-configured — no hunting required.
                </p>
              </div>
            </section>

            {/* Section 5: Installation */}
            <section id="installation" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">05.</span> Installation & First Launch
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Flycast is available as a standalone application and as a RetroArch core. For arcade cabinet use, standalone Flycast gives you the most direct control over settings and is the recommended approach for dedicated cabinet builds.
              </p>

              <h3 className="text-xl font-bold text-white mb-4">Standalone Installation Steps</h3>
              <div className="space-y-3 mb-8">
                {[
                  { step: "1", title: "Download Flycast", desc: "Get the latest release from the official GitHub repository at github.com/flyinghead/flycast. Download the Windows x64 build (.zip)." },
                  { step: "2", title: "Extract to a Permanent Location", desc: "Extract the zip to a stable folder such as C:\\Emulators\\Flycast\\. Avoid the Downloads folder or Desktop — these locations can cause permission issues." },
                  { step: "3", title: "Create the Data Folder", desc: "Inside the Flycast folder, create a subfolder named data. This is where all BIOS files will live." },
                  { step: "4", title: "Place BIOS Files", desc: "Copy dc_boot.bin, dc_flash.bin, naomi.zip, naomi2.zip, and awbios.zip into the data folder. Flycast will auto-detect them on first launch." },
                  { step: "5", title: "Launch and Set ROM Path", desc: "Run flycast.exe. Go to Settings → General and set your Content Path to the folder containing your game files. Flycast will scan and build a game library automatically." },
                  { step: "6", title: "Verify BIOS Detection", desc: "Go to Settings → About. If your BIOS files are detected correctly, you will see green checkmarks next to each platform. Red X marks indicate missing or misnamed files." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4 bg-slate-900 border border-slate-700 rounded-xl p-4">
                    <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center shrink-0 font-bold text-sm">{item.step}</div>
                    <div>
                      <p className="text-white font-semibold mb-1">{item.title}</p>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Embedded Video 1: Full Setup Guide */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-3">Video Tutorial: Complete Flycast Setup Guide</h3>
                <p className="text-slate-400 text-sm mb-4">A thorough walkthrough covering installation, BIOS setup, and first launch for Dreamcast, NAOMI, and Atomiswave.</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-purple-500/30" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/rYOxtdwNEk0"
                    title="Flycast Complete Setup Guide"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Section 6: Graphics & Performance */}
            <section id="graphics-performance" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">06.</span> Graphics & Performance
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Flycast's graphics settings have a dramatic impact on both visual quality and performance. Understanding the three core settings — Graphics API, Alpha Sorting, and Widescreen — will let you dial in a perfect image for any game.
              </p>

              <h3 className="text-xl font-bold text-white mb-4">Choosing Your Graphics API</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  { api: "Vulkan", badge: "RECOMMENDED", color: "green", desc: "Best option for modern hardware. Highest performance, lowest input delay, and full NAOMI 2 compatibility. Use this as your default." },
                  { api: "OpenGL", badge: "GOOD FALLBACK", color: "blue", desc: "Excellent stability on Windows. Fully compatible with NAOMI 2. Use this if you experience Vulkan driver issues on older GPUs." },
                  { api: "DirectX 11", badge: "AVOID FOR NAOMI 2", color: "red", desc: "Works for Dreamcast and NAOMI 1, but will crash or boot loop on NAOMI 2 games. Not recommended for mixed-platform cabinets." },
                ].map((item) => (
                  <div key={item.api} className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-bold">{item.api}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        item.color === "green" ? "bg-green-500/20 text-green-400" :
                        item.color === "blue" ? "bg-blue-500/20 text-blue-400" :
                        "bg-red-500/20 text-red-400"
                      }`}>{item.badge}</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Alpha Sorting: Fixing Transparency</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Sega arcade boards used complex methods to render transparent objects — glass, water, fog, character effects. Flycast gives you three modes to handle this, each with a different performance vs. accuracy tradeoff:
              </p>
              <div className="space-y-3 mb-8">
                {[
                  { mode: "Per-Strip", perf: "Fastest", acc: "Low", desc: "Designed for weak devices. Causes visible graphical glitches — \"holes\" in character models, incorrect transparency on water and glass. Avoid on modern hardware." },
                  { mode: "Per-Triangle", perf: "Balanced", acc: "Medium", desc: "The default setting. Balances speed and accuracy well for most games. A good starting point for any title." },
                  { mode: "Per-Pixel", perf: "Demanding", acc: "Highest", desc: "The most accurate method. Perfectly fixes all transparency bugs at the cost of GPU load. Use this on modern hardware for the best visual experience." },
                ].map((item) => (
                  <div key={item.mode} className="bg-slate-900 border border-slate-700 rounded-xl p-4 flex gap-4">
                    <div className="shrink-0 w-28">
                      <p className="text-purple-300 font-bold">{item.mode}</p>
                      <p className="text-slate-500 text-xs">Perf: {item.perf}</p>
                      <p className="text-slate-500 text-xs">Accuracy: {item.acc}</p>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Widescreen: The Right Way</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Every modern arcade cabinet runs a 16:9 display, but Dreamcast and NAOMI games were built for 4:3 CRT TVs. There are two ways to fill your screen — one is broken, and one is correct:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-4">
                  <h4 className="text-red-400 font-bold mb-2">❌ Widescreen Hack (Avoid)</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">Forces the emulator to draw outside the original 4:3 frame, but the game engine does not know this is happening. Objects pop in and disappear at screen edges because the game's culling system still thinks it is rendering a 4:3 image.</p>
                </div>
                <div className="bg-green-900/20 border border-green-500/30 rounded-xl p-4">
                  <h4 className="text-green-400 font-bold mb-2">✅ Widescreen Cheats (Recommended)</h4>
                  <p className="text-slate-300 text-sm leading-relaxed">Memory patches that modify the game's rendering code to natively output widescreen. The game engine knows it is in widescreen mode, so no pop-in occurs. Enable "Widescreen Cheats" and set Horizontal Stretching to 133% for a perfect 16:9 image.</p>
                </div>
              </div>

              {/* Embedded Video 2: Best Settings Guide */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3">Video Tutorial: Best Settings & Graphics Optimization</h3>
                <p className="text-slate-400 text-sm mb-4">Deep dive into Flycast's graphics settings, alpha sorting, and performance tuning for modern hardware.</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-purple-500/30" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/I8h_VM8Id4Q"
                    title="Flycast Best Settings & Graphics Guide"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="bg-purple-900/20 border-l-4 border-purple-500 rounded-r-xl p-5">
                <p className="text-purple-300 font-bold text-sm uppercase tracking-wider mb-1">If You Only Remember One Thing</p>
                <p className="text-white">Use Vulkan + Per-Pixel alpha sorting + Widescreen Cheats at 133% horizontal stretch. This combination gives you the most accurate, visually stunning image on any modern arcade cabinet display.</p>
              </div>
            </section>

            {/* Section 7: Controller Configuration */}
            <section id="controller-configuration" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">07.</span> Controller Configuration
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                The Dreamcast controller had a unique design with two expansion slots per controller — one for a memory card (VMU) and one for accessories like the rumble pack. Flycast faithfully emulates this slot system, which means a few configuration quirks to be aware of.
              </p>

              <h3 className="text-xl font-bold text-white mb-4">Rumble Pack Slot Mapping</h3>
              <div className="bg-amber-900/20 border border-amber-500/30 rounded-xl p-5 mb-6">
                <h4 className="text-amber-300 font-bold mb-2">The Slot 2 Trick</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  On the original Dreamcast hardware, the vibration pack (Purupuru Pack) was typically placed in the <strong>second slot</strong> of the controller, not the first. Many games check specifically for rumble in Slot 2. When mapping your controller in Flycast, assign rumble/vibration to <strong>Slot 2</strong> to ensure maximum game compatibility. Games that do not detect rumble in Slot 1 will work correctly with this configuration.
                </p>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Per-Game VMU (Memory Cards)</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                The original Dreamcast VMU only held 200 blocks of save data — enough for a handful of games before it fills up. Flycast solves this elegantly with the Per-Game VMU feature:
              </p>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-6">
                <p className="text-white font-semibold mb-2">Enable Per-Game VMU A1</p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Go to Settings → Controls and enable <strong className="text-purple-300">Per-Game VMU A1</strong>. This creates a separate, dedicated VMU file for every single game you boot. You will never run out of save space, and saves from different games will never conflict with each other. This is the recommended setting for all arcade cabinet builds.
                </p>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Light Gun Setup (House of the Dead, Confidential Mission)</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Flycast has excellent light gun support for arcade shooters. Whether you are using a Sinden Light Gun, a mouse, or any other pointing device, the setup process is straightforward:
              </p>
              <div className="space-y-3 mb-6">
                {[
                  { step: "1", text: "Go to Settings → Controls and set the input device for Port A to Light Gun." },
                  { step: "2", text: "Enable Use Raw Input. This is mandatory for 2-player light gun games — it allows Flycast to distinguish between two separate mice or guns connected to the same PC." },
                  { step: "3", text: "Map your Reload button to the Trigger Offscreen command. Alternatively, many games support flicking the cursor to the edge of the screen to auto-reload — test your specific game to see which method works." },
                  { step: "4", text: "For Sinden Light Gun users: enable the Sinden border overlay in the Sinden software before launching Flycast. The border is required for the Sinden's camera-based tracking to function." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-3 text-sm">
                    <span className="w-6 h-6 rounded-full bg-purple-600/50 flex items-center justify-center shrink-0 text-xs font-bold">{item.step}</span>
                    <p className="text-slate-300 leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 8: Advanced Configurations */}
            <section id="advanced-config" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">08.</span> Advanced Configurations
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Some games require specific settings to run correctly, and Flycast has several advanced features that unlock unique capabilities. This section covers the configurations that separate a basic setup from a truly polished arcade experience.
              </p>

              <h3 className="text-xl font-bold text-white mb-4">Windows CE Games</h3>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-6">
                <p className="text-slate-300 text-sm leading-relaxed mb-3">
                  Approximately 25% of Dreamcast games were built using the Windows CE operating system — including Sega Rally 2, Resident Evil 2, and several sports titles. These games are significantly more demanding to emulate because they require full emulation of the console's Memory Management Unit (MMU).
                </p>
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> Enable <strong className="text-white">Force Windows CE Mode</strong> in Settings for these titles.</li>
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> For <strong className="text-white">Sega Rally 2</strong> specifically: also disable <strong className="text-white">DIV matching</strong>, or the game will hang and crash during startup.</li>
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> Windows CE games may run slower than non-CE titles on the same hardware. This is expected behavior due to the increased emulation complexity.</li>
                </ul>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">HD Texture Packs</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                The Flycast community has created stunning 4K texture packs for popular titles like Sonic Adventure, Marvel vs. Capcom 2, and Crazy Taxi. Installing them is straightforward:
              </p>
              <div className="space-y-2 mb-6 text-sm text-slate-400">
                {[
                  "Inside your Flycast data folder, create a new folder called TEXTURES (all caps — this is required).",
                  "Place your downloaded texture pack inside the TEXTURES folder. Each game's textures go in a subfolder named after the game's serial number.",
                  "In Settings → Video, enable Load Custom Textures.",
                  "Also enable Preload Custom Textures. This loads all textures into RAM when the game boots, preventing stuttering when entering new areas.",
                ].map((text, i) => (
                  <div key={i} className="flex gap-3">
                    <span className="text-purple-400 shrink-0">{i + 1}.</span>
                    <p className="text-slate-300 leading-relaxed">{text}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-white mb-4">DCnet: Restored Online Multiplayer</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                The Dreamcast was a pioneer in console online gaming, and Flycast has brought it back through DCnet — a free, built-in VPN that connects to revived community servers with zero router configuration required.
              </p>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-6">
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> Go to Settings → Network and check <strong className="text-white">Use DCnet</strong>.</li>
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> <strong className="text-amber-300">Critical Rule:</strong> When a game asks you to register an account (NFL 2K2, Pod Racer, etc.), your username and password must be <strong className="text-white">exactly 6 characters long</strong>. Anything else will fail silently. Use the same credentials every time to track global high scores.</li>
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> Supported games include NFL 2K2, NBA 2K2, Quake III Arena, Alien Front Online, and many others.</li>
                </ul>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Microphone Games (Seaman)</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Seaman — the legendary game where you raise and converse with a fish-man hybrid — required a microphone peripheral. Flycast supports this through your PC's built-in or external microphone:
              </p>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-6 text-sm text-slate-400">
                <p className="mb-2">Go to <strong className="text-white">Controls → Port A</strong>. Set the first slot to <strong className="text-white">Sega VMU</strong> and the second slot to <strong className="text-white">Microphone</strong>. Flycast will route your PC microphone directly into the game.</p>
              </div>

              <h3 className="text-xl font-bold text-white mb-4">System SP: RFID Card Scanning</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                Arcade games like Mushiking and Dinosaur King required players to physically swipe barcode trading cards at the cabinet. Flycast emulates this scanner completely:
              </p>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-4 mb-6 text-sm text-slate-400">
                <p>When the arcade game prompts for a card, open the Flycast quick menu, manually type the barcode number of the card you want, and press your mapped <strong className="text-white">Insert Card</strong> button. Full card databases are available from the community.</p>
              </div>

              {/* Embedded Video 3: Advanced Features */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3">Video Tutorial: NAOMI Arcade Setup Deep Dive</h3>
                <p className="text-slate-400 text-sm mb-4">Covers NAOMI 1 and 2 ROM setup, BIOS configuration, and arcade-specific settings for cabinet use.</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-purple-500/30" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/4NbXtx0FyKg"
                    title="Flycast NAOMI Arcade Setup"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="bg-purple-900/20 border-l-4 border-purple-500 rounded-r-xl p-5">
                <p className="text-purple-300 font-bold text-sm uppercase tracking-wider mb-1">If You Only Remember One Thing</p>
                <p className="text-white">Enable Per-Game VMU A1 for unlimited save space, use Widescreen Cheats (not the Widescreen Hack) for clean 16:9 output, and always use Vulkan for NAOMI 2 titles. These three settings alone eliminate 90% of common Flycast problems.</p>
              </div>
            </section>

            {/* Section 9: Arcade Automation */}
            <section id="arcade-automation" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">09.</span> Arcade Automation & Kiosk Mode
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                For arcade cabinet use, Flycast needs to behave like a dedicated appliance — launching games automatically, hiding desktop elements, and returning to the game library when a session ends. The following configurations transform Flycast from a desktop application into a true arcade experience.
              </p>

              <h3 className="text-xl font-bold text-white mb-4">LaunchBox / BigBox Integration</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                LaunchBox is the recommended frontend for managing Flycast on an arcade cabinet. It handles game launching, artwork display, and controller navigation without requiring a keyboard or mouse.
              </p>
              <div className="space-y-3 mb-6">
                {[
                  { title: "Add Flycast as an Emulator", desc: "In LaunchBox, go to Tools → Manage Emulators → Add. Set the emulator path to flycast.exe. Use the command-line parameter %romfile% to pass the game path." },
                  { title: "Separate Platforms", desc: "Create separate LaunchBox platforms for Dreamcast, NAOMI, and Atomiswave. This allows per-platform artwork, metadata, and settings." },
                  { title: "Full-Screen Launch", desc: "In Flycast settings, enable Full Screen on Launch. Combined with LaunchBox's BigBox mode, games launch directly into full-screen without any desktop visible." },
                  { title: "Exit Button Mapping", desc: "Map a controller button combination (e.g., Start + Select held for 3 seconds) to the Flycast exit command. This returns players to BigBox without needing a keyboard." },
                ].map((item) => (
                  <div key={item.title} className="bg-slate-900 border border-slate-700 rounded-xl p-4">
                    <p className="text-white font-semibold mb-1">{item.title}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <h3 className="text-xl font-bold text-white mb-4">Attract Mode Configuration</h3>
              <p className="text-slate-300 mb-4 leading-relaxed">
                For cabinets in public or semi-public spaces, attract mode keeps the screen active and draws attention when no one is playing. Configure BigBox to cycle through game trailers and screenshots automatically after a set idle period.
              </p>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-5 mb-6">
                <ul className="space-y-2 text-sm text-slate-400">
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> In BigBox Options → Attract Mode, set the idle timeout to 3–5 minutes.</li>
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> Enable video snaps for Dreamcast and NAOMI games — LaunchBox's community database has trailers for virtually every title.</li>
                  <li className="flex gap-2"><span className="text-purple-400 shrink-0">→</span> Set attract mode to shuffle through your entire Flycast library for maximum visual variety.</li>
                </ul>
              </div>

              <div className="bg-purple-900/20 border-l-4 border-purple-500 rounded-r-xl p-5">
                <p className="text-purple-300 font-bold text-sm uppercase tracking-wider mb-1">If You Only Remember One Thing</p>
                <p className="text-white">Enable Full Screen on Launch in Flycast and map a controller exit combo. These two settings are the foundation of a seamless arcade cabinet experience — no keyboard needed, no desktop visible.</p>
              </div>
            </section>

            {/* Section 10: Top Games */}
            <section id="top-games" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">10.</span> Top Dreamcast & NAOMI Games for Arcade Cabinets
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                The Sega Dreamcast and NAOMI library contains some of the most iconic arcade titles ever made. These are the games that draw crowds, generate repeat plays, and define what a great arcade cabinet experience feels like.
              </p>

              <div className="overflow-x-auto mb-8">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-slate-700">
                      <th className="text-left text-purple-400 font-bold py-3 pr-4">Game</th>
                      <th className="text-left text-purple-400 font-bold py-3 pr-4">Platform</th>
                      <th className="text-left text-purple-400 font-bold py-3 pr-4">Genre</th>
                      <th className="text-left text-purple-400 font-bold py-3">Cabinet Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {[
                      { game: "Crazy Taxi", platform: "NAOMI / DC", genre: "Arcade Racing", notes: "Iconic soundtrack, simple controls, endlessly replayable. Perfect crowd-pleaser." },
                      { game: "Marvel vs. Capcom 2", platform: "NAOMI / DC", genre: "Fighting", notes: "The definitive version. 56-character roster. Requires Per-Pixel alpha for clean visuals." },
                      { game: "House of the Dead 2", platform: "NAOMI / DC", genre: "Light Gun Shooter", notes: "Requires light gun setup. 2-player co-op is a cabinet highlight." },
                      { game: "Virtua Fighter 4 Evolution", platform: "NAOMI 2", genre: "Fighting", notes: "NAOMI 2 only — use Vulkan. The most technically impressive fighter of its era." },
                      { game: "Guilty Gear XX #Reload", platform: "Atomiswave", genre: "Fighting", notes: "Stunning hand-drawn sprites. Atomiswave version is arcade-authentic." },
                      { game: "Virtua Tennis", platform: "NAOMI", genre: "Sports", notes: "Accessible, fun for all ages. 4-player doubles mode is a cabinet party game." },
                      { game: "Sega Rally 2", platform: "NAOMI / DC", genre: "Racing", notes: "Enable Windows CE Mode + disable DIV matching for stable performance." },
                      { game: "Jet Grind Radio", platform: "Dreamcast", genre: "Action", notes: "Cel-shaded visuals hold up beautifully. Widescreen cheats work perfectly." },
                      { game: "Sonic Adventure 2", platform: "Dreamcast", genre: "Platformer", notes: "HD texture packs available. Widescreen cheats supported." },
                      { game: "Confidential Mission", platform: "NAOMI", genre: "Light Gun Shooter", notes: "Excellent 2-player co-op. Pairs perfectly with House of the Dead 2." },
                      { game: "Metal Slug 6", platform: "Atomiswave", genre: "Run & Gun", notes: "The only console-quality Metal Slug on Atomiswave. Stunning sprite work." },
                      { game: "King of Fighters XI", platform: "Atomiswave", genre: "Fighting", notes: "Excellent roster, smooth gameplay. Great complement to Marvel vs. Capcom 2." },
                      { game: "Ikaruga", platform: "NAOMI", genre: "Shoot 'em Up", notes: "One of the greatest shmups ever made. Vertical orientation recommended." },
                      { game: "Power Stone 2", platform: "Dreamcast", genre: "Arena Fighter", notes: "4-player chaos. One of the best multiplayer games in the Dreamcast library." },
                      { game: "Shenmue", platform: "Dreamcast", genre: "Adventure", notes: "A landmark title. Best experienced as a showcase piece on a premium cabinet." },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-900/50">
                        <td className="py-3 pr-4 text-white font-medium">{row.game}</td>
                        <td className="py-3 pr-4 text-purple-300 text-xs font-mono">{row.platform}</td>
                        <td className="py-3 pr-4 text-slate-400">{row.genre}</td>
                        <td className="py-3 text-slate-400 text-xs">{row.notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Embedded Video 4: Top Games Showcase */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-3">Video: Flycast 2025 — Dreamcast, NAOMI & Atomiswave Showcase</h3>
                <p className="text-slate-400 text-sm mb-4">See the full range of Flycast-supported hardware in action, including NAOMI and Atomiswave arcade titles.</p>
                <div className="relative w-full rounded-xl overflow-hidden border border-purple-500/30" style={{ paddingBottom: "56.25%" }}>
                  <iframe
                    className="absolute top-0 left-0 w-full h-full"
                    src="https://www.youtube.com/embed/0x2pNq9ELeg"
                    title="Flycast 2025 Showcase"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            </section>

            {/* Section 11: Troubleshooting */}
            <section id="troubleshooting" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">11.</span> Troubleshooting
              </h2>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Most Flycast issues have straightforward solutions. Here are the most common problems and their fixes, organized by symptom.
              </p>

              <div className="space-y-4">
                {[
                  {
                    problem: "Game is stuck in a loop asking for the Date and Time",
                    cause: "Corrupted save data or incorrect BIOS flash file",
                    fix: "Delete any .nvmem files or vmu_save.bin files in your Flycast data directory. Verify that your dc_flash.bin BIOS file is the correct version for your region. The flash file stores the console's clock and language settings — a corrupted or wrong-region flash causes this loop.",
                  },
                  {
                    problem: "NAOMI 2 games are lagging and stuttering",
                    cause: "NAOMI 2 used two CPUs and two GPUs — it is the most demanding platform Flycast emulates",
                    fix: "Drop internal resolution to native (640x480), change Alpha Sorting to Per-Strip, and confirm you are using Vulkan. If you are using save states during testing, disable Multi-threaded emulation — it can cause crashes when combined with save states.",
                  },
                  {
                    problem: "NAOMI 2 game crashes or boot loops immediately",
                    cause: "Using DirectX as the graphics API",
                    fix: "Switch your Graphics API to Vulkan or OpenGL. DirectX 9 and DirectX 11 do not support NAOMI 2's dual-GPU architecture and will cause immediate crashes.",
                  },
                  {
                    problem: "Windows CE game hangs or crashes at startup",
                    cause: "Windows CE mode not enabled, or DIV matching issue (Sega Rally 2)",
                    fix: "Enable Force Windows CE Mode in Settings. For Sega Rally 2 specifically, also disable DIV matching. These settings are required for all Windows CE-based Dreamcast games.",
                  },
                  {
                    problem: "Light gun not working or only one gun recognized in 2-player mode",
                    cause: "Raw Input not enabled",
                    fix: "Go to Settings → Controls and enable Use Raw Input. This is mandatory for multi-gun setups — without it, the system cannot distinguish between two separate pointing devices.",
                  },
                  {
                    problem: "Objects popping in at screen edges in widescreen mode",
                    cause: "Using the Widescreen Hack instead of Widescreen Cheats",
                    fix: "Disable the Widescreen Hack. Instead, enable Widescreen Cheats and set Horizontal Stretching to 133%. The cheats modify the game's rendering code so the engine knows it is in widescreen mode, eliminating pop-in.",
                  },
                  {
                    problem: "Rumble/vibration not working in some games",
                    cause: "Rumble mapped to controller Slot 1 instead of Slot 2",
                    fix: "In controller mapping, move your rumble/vibration assignment to Slot 2. The original Dreamcast hardware placed the vibration pack in the second expansion slot, and many games check specifically for it there.",
                  },
                  {
                    problem: "Game stutters when entering new areas with HD textures",
                    cause: "Custom textures loading on-demand instead of preloading",
                    fix: "In Settings → Video, enable Preload Custom Textures. This loads all texture data into RAM when the game boots, preventing mid-game stuttering at the cost of a longer initial load time.",
                  },
                ].map((item, i) => (
                  <div key={i} className="bg-slate-900 border border-slate-700 rounded-xl p-5">
                    <h3 className="text-red-400 font-bold mb-1 text-sm">Problem: {item.problem}</h3>
                    <p className="text-slate-500 text-xs mb-2">Cause: {item.cause}</p>
                    <p className="text-slate-300 text-sm leading-relaxed"><span className="text-green-400 font-semibold">Fix: </span>{item.fix}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 12: Legal */}
            <section id="legal-compliance" className="mb-16">
              <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-purple-500/20">
                <span className="text-purple-400">12.</span> Legal & Compliance
              </h2>
              <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-4 text-slate-300 text-sm leading-relaxed">
                <p>
                  <strong className="text-white">Flycast itself is 100% legal.</strong> It is an open-source emulator released under the GNU General Public License v2. Downloading, using, and distributing Flycast is entirely lawful.
                </p>
                <p>
                  <strong className="text-white">BIOS files are copyrighted firmware.</strong> The dc_boot.bin, dc_flash.bin, naomi.zip, naomi2.zip, and awbios.zip files are proprietary Sega firmware. They must be dumped from hardware you legally own. Distributing or downloading these files from the internet without owning the original hardware is a copyright infringement.
                </p>
                <p>
                  <strong className="text-white">Game ROMs and disc images are copyrighted software.</strong> Dreamcast GDI/CHD files and arcade ROM zips are protected by copyright. The legality of possessing ROM files varies by jurisdiction. Many legal scholars argue that backup copies of software you own are permissible under fair use, but this has not been definitively established in court. G&G Arcade does not distribute game files.
                </p>
                <p>
                  <strong className="text-white">Commercial use requires licensing.</strong> Operating a public arcade cabinet with copyrighted games for commercial purposes (charging per-play, operating in a business open to the public) requires proper licensing from the rights holders. This applies regardless of whether you are using original hardware or emulation.
                </p>
                <p className="text-slate-400 italic">
                  This section is provided for informational purposes only and does not constitute legal advice. Consult a qualified attorney for guidance specific to your situation and jurisdiction.
                </p>
              </div>
            </section>

            {/* Section 13: CTA */}
            <section id="ready-to-skip" className="mb-16">
              <div className="bg-gradient-to-br from-purple-900/40 to-slate-900 border border-purple-500/30 rounded-2xl p-8 text-center">
                <h2 className="text-3xl font-black text-white mb-4">Ready to Skip the Setup?</h2>
                <p className="text-slate-300 text-lg mb-6 max-w-2xl mx-auto">
                  Every G&G Arcade cabinet ships with Flycast pre-configured, all BIOS files loaded, Vulkan optimized, widescreen cheats enabled, and your favorite Dreamcast and NAOMI titles ready to play. No BIOS hunting. No settings tweaking. Just plug in and play.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/build-cabinet" className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-3 px-8 rounded-xl transition-colors">
                    Build My Cabinet →
                  </a>
                  <a href="/emulation-guides" className="bg-slate-800 hover:bg-slate-700 text-white font-bold py-3 px-8 rounded-xl transition-colors border border-slate-600">
                    ← Back to All Guides
                  </a>
                </div>
              </div>
            </section>

          </article>
        </div>
      </div>
    </div>
  );
}
