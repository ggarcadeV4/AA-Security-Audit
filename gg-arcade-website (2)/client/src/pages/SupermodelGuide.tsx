import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const SUPERMODEL_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Untitled(19)_3d293f0d.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "core-setup", label: "Step 1: Core Setup" },
  { id: "arcade-config", label: "Step 2: Arcade Configuration" },
  { id: "advanced-tuning", label: "Step 3: Advanced Tuning" },
  { id: "top-titles", label: "Top Model 3 Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
  { id: "more-guides", label: "More Emulator Guides" },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "name": "Supermodel",
      "applicationCategory": "GameApplication",
      "operatingSystem": "Windows, Linux, macOS",
      "description": "Supermodel is the definitive Sega Model 3 arcade hardware emulator, enabling high-accuracy emulation of iconic titles like Virtua Fighter 3, Daytona USA 2, Scud Race, and Star Wars Trilogy.",
      "url": "https://supermodel3.com",
      "softwareVersion": "Nightly / Git Build",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    },
    {
      "@type": "HowTo",
      "name": "How to Set Up Supermodel (Sega Model 3 Emulator) for an Arcade Cabinet",
      "description": "Complete step-by-step guide to installing and configuring Supermodel for arcade cabinet use, covering ROM setup, command-line arguments, input mapping, performance tuning, and frontend integration.",
      "step": [
        {
          "@type": "HowToStep",
          "name": "Download the Latest Nightly Build",
          "text": "Download the latest nightly or Git build of Supermodel from the official project repository. Avoid the outdated 0.3a release.",
        },
        {
          "@type": "HowToStep",
          "name": "Organize ROMs and Directory Structure",
          "text": "Place MAME-compatible .zip ROM files in the roms/ directory. Create nvram/ for save data. No separate BIOS file is required.",
        },
        {
          "@type": "HowToStep",
          "name": "Configure Command-Line Arguments",
          "text": "Use -fullscreen and -res=WIDTH,HEIGHT for display. Use -config-inputs to map arcade controls. Edit Supermodel.ini for PowerPCFrequency and MultiThreaded settings.",
        },
        {
          "@type": "HowToStep",
          "name": "Integrate with LaunchBox or BigBox Frontend",
          "text": "Configure your frontend to pass the ROM path and command-line arguments to Supermodel.exe for seamless kiosk-mode launching.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the Supermodel emulator?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Supermodel is the only high-accuracy emulator for the Sega Model 3 arcade hardware, which powered iconic titles like Virtua Fighter 3, Daytona USA 2, Scud Race, and Star Wars Trilogy in the late 1990s.",
          },
        },
        {
          "@type": "Question",
          "name": "Does Supermodel need a BIOS file?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Unlike many other emulators, Supermodel integrates the necessary system components directly into the executable. No separate BIOS file is required for most games.",
          },
        },
        {
          "@type": "Question",
          "name": "What ROM format does Supermodel use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Supermodel uses MAME-style .zip ROM archives. Ensure your ROM set matches the version of Supermodel you are running for best compatibility.",
          },
        },
        {
          "@type": "Question",
          "name": "How do I get Supermodel to run full screen on my arcade cabinet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Use the command-line argument -fullscreen combined with -res=WIDTH,HEIGHT (e.g., -res=1920,1080) to match your cabinet monitor's native resolution.",
          },
        },
      ],
    },
  ],
};

export default function SupermodelGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const articleRef = useRef<HTMLElement>(null);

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

    if (searchQuery.trim().length < 2) {
      setMatchCount(0);
      return;
    }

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
      } else if (
        node.nodeType === Node.ELEMENT_NODE &&
        !["SCRIPT", "STYLE", "MARK"].includes((node as Element).tagName)
      ) {
        Array.from(node.childNodes).forEach(walkAndHighlight);
      }
    };

    walkAndHighlight(article);
    setMatchCount(count);
  }, [searchQuery]);

  // Active section tracker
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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <div className="bg-gradient-to-b from-blue-950/60 via-gray-900 to-gray-950 border-b border-blue-900/30">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link href="/emulation-guides" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm mb-8 transition-colors">
            ← Back to All Emulator Guides
          </Link>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 bg-gray-900/60 rounded-2xl p-6 border border-blue-900/40 flex items-center justify-center" style={{ minWidth: 200 }}>
              <img src={SUPERMODEL_LOGO} alt="Supermodel Sega Model 3 Emulator Logo" className="object-contain" style={{ maxHeight: 110, maxWidth: 220 }} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3 flex-wrap">
                <span className="px-3 py-1 bg-blue-900/40 text-blue-400 text-xs font-semibold rounded-full border border-blue-700/40 uppercase tracking-wider">Sega Model 3</span>
                <span className="px-3 py-1 bg-orange-900/40 text-orange-400 text-xs font-semibold rounded-full border border-orange-700/40">Intermediate</span>
                <span className="px-3 py-1 bg-purple-900/40 text-purple-400 text-xs font-semibold rounded-full border border-purple-700/40">Arcade Hardware</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                Supermodel: The Ultimate Sega Model 3 Emulation Guide
              </h1>
              <p className="text-gray-300 text-lg max-w-3xl">
                The Sega Model 3 was the most powerful arcade hardware of the late 1990s — home to <strong className="text-blue-400">Virtua Fighter 3</strong>, <strong className="text-blue-400">Daytona USA 2</strong>, <strong className="text-blue-400">Scud Race</strong>, and <strong className="text-blue-400">Star Wars Trilogy</strong>. <strong className="text-white">Supermodel</strong> is the only emulator capable of running this hardware with high accuracy, making it an essential tool for any serious arcade cabinet build.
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
                  placeholder="Search Supermodel topics..."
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
                  { label: "Hardware", value: "Sega Model 3" },
                  { label: "Emulator", value: "Supermodel" },
                  { label: "ROM Format", value: "MAME-style .zip" },
                  { label: "BIOS Required", value: "No" },
                  { label: "OS Support", value: "Windows / Linux" },
                  { label: "Frontend", value: "LaunchBox / BigBox" },
                  { label: "Force Feedback", value: "Supported (racing)" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-200 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-700/40 rounded-xl p-4">
              <h3 className="text-sm font-bold text-white mb-2">Need Arcade Help?</h3>
              <p className="text-xs text-gray-400 mb-3">Our Arcade Assistant can help you configure Supermodel and other emulators for your cabinet.</p>
              <Link href="/" className="block w-full text-center bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2 px-4 rounded-lg transition-colors">
                Try Arcade Assistant
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <article ref={articleRef} className="flex-1 min-w-0 space-y-12">

          {/* Overview */}
          <section id="overview">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Overview: The Sega Model 3 Legacy</h2>
            <p className="text-gray-300 mb-4">
              Released between 1996 and 1998, the Sega Model 3 represented the absolute pinnacle of arcade hardware for its era. Powered by a <strong className="text-white">PowerPC 603e CPU</strong> and a custom "Real3D Pro-1000" GPU co-developed with Lockheed Martin, the board delivered polygon counts and visual effects that console hardware wouldn't match for years. The result was a lineup of games that defined the late-1990s arcade experience.
            </p>
            <p className="text-gray-300 mb-6">
              <strong className="text-white">Supermodel</strong> is the only emulator capable of running Model 3 hardware with meaningful accuracy. Unlike MAME's partial support, Supermodel is purpose-built for this specific hardware — handling the complex multi-processor architecture, the proprietary GPU pipeline, and the force-feedback motor controllers that made Model 3 racing games legendary.
            </p>

            {/* Key Takeaway */}
            <div className="bg-blue-950/40 border border-blue-700/40 rounded-xl p-5 mb-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">🎯</span>
                <div>
                  <h3 className="text-blue-400 font-bold mb-1">If You Only Remember One Thing</h3>
                  <p className="text-gray-300 text-sm">
                    Always use the latest <strong className="text-white">Nightly or Git build</strong> of Supermodel — never the old 0.3a release. The nightly builds have dramatically better game compatibility, improved rendering accuracy, and active bug fixes that make the difference between a frustrating experience and a flawless one.
                  </p>
                </div>
              </div>
            </div>

            {/* Hardware Overview Table */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-800 bg-gray-900/80">
                <h3 className="text-sm font-bold text-gray-300 uppercase tracking-wider">Sega Model 3 Hardware Specifications</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Component</th>
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Specification</th>
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {[
                      ["Main CPU", "PowerPC 603e @ 66 MHz", "IBM RISC architecture, demanding to emulate"],
                      ["Sound CPU", "68000 + SCSP", "Same audio chip as Sega Saturn"],
                      ["GPU", "Real3D Pro-1000", "Co-developed with Lockheed Martin"],
                      ["RAM", "8 MB Main + 8 MB Video", "High for its era"],
                      ["Storage", "ROM boards (game-specific)", "MAME-compatible .zip format for emulation"],
                      ["I/O", "SCSI + custom I/O boards", "Handles force feedback, guns, special controls"],
                      ["Display", "24 kHz / 31 kHz RGB", "Requires sync-on-green or VGA adapter for CRTs"],
                    ].map(([comp, spec, notes]) => (
                      <tr key={comp} className="hover:bg-gray-800/40 transition-colors">
                        <td className="px-5 py-3 text-blue-400 font-medium">{comp}</td>
                        <td className="px-5 py-3 text-white">{spec}</td>
                        <td className="px-5 py-3 text-gray-400">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Step 1: Core Setup */}
          <section id="core-setup">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Step 1: Core Setup — Laying the Foundation</h2>
            <p className="text-gray-300 mb-6">
              Before launching any games, you need to acquire the correct build of Supermodel, organize your ROM files, and understand the emulator's directory structure. Getting this foundation right prevents the vast majority of issues users encounter.
            </p>

            {/* 1.1 Emulator Acquisition */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">1.1 Emulator Acquisition and Version Selection</h3>
              <p className="text-gray-300 mb-4">
                Supermodel is an actively developed open-source project. The critical decision is which build to use:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-red-950/30 border border-red-800/40 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-red-400 text-lg">✗</span>
                    <h4 className="text-red-400 font-bold">Version 0.3a (Avoid)</h4>
                  </div>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li>• Released in 2011 — severely outdated</li>
                    <li>• Poor game compatibility</li>
                    <li>• Missing modern rendering features</li>
                    <li>• No active bug fixes or improvements</li>
                  </ul>
                </div>
                <div className="bg-green-950/30 border border-green-800/40 rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-green-400 text-lg">✓</span>
                    <h4 className="text-green-400 font-bold">Nightly / Git Build (Recommended)</h4>
                  </div>
                  <ul className="text-gray-400 text-sm space-y-1">
                    <li>• Actively maintained and improved</li>
                    <li>• Dramatically better game compatibility</li>
                    <li>• New 3D rendering engine option</li>
                    <li>• Community-reported bugs get fixed</li>
                  </ul>
                </div>
              </div>
              <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
                <p className="text-sm text-gray-300">
                  <strong className="text-white">Where to find nightly builds:</strong> The official Supermodel project page at <span className="text-blue-400">supermodel3.com</span> links to the latest builds. Community forums like EmuTalk and Reddit's r/emulation also maintain updated download links. Look for builds dated within the last 6–12 months for the best experience.
                </p>
              </div>
            </div>

            {/* 1.2 ROMs */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">1.2 ROMs and System Files</h3>
              <p className="text-gray-300 mb-4">
                Supermodel uses <strong className="text-white">MAME-style .zip ROM archives</strong>. One of its most convenient features is that it does <strong className="text-white">not require a separate BIOS file</strong> — the necessary system components are integrated directly into the emulator executable. This simplifies setup considerably compared to emulators like PCSX2 or Flycast.
              </p>
              <div className="bg-amber-950/30 border border-amber-800/40 rounded-xl p-4 mb-4">
                <div className="flex items-start gap-3">
                  <span className="text-amber-400 text-xl mt-0.5">⚠️</span>
                  <div>
                    <h4 className="text-amber-400 font-bold mb-1">ROM Compatibility Note</h4>
                    <p className="text-gray-300 text-sm">
                      ROM sets must match the specific version of Supermodel you are running. A ROM set built for MAME may have different file names or structures than what Supermodel expects. Always verify ROM compatibility against the Supermodel compatibility list for your build version.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 1.3 Directory Structure */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">1.3 Directory Structure</h3>
              <p className="text-gray-300 mb-4">
                Understanding the Supermodel directory layout is essential for managing games and configuration files correctly:
              </p>
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-800 bg-gray-800/50">
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Path</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Purpose</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Contents</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {[
                        ["Supermodel.exe", "Main executable", "The emulator itself — run this to launch games"],
                        ["Supermodel.ini", "Master config file", "All settings: graphics, inputs, performance, audio"],
                        ["roms/", "ROM storage", ".zip files for each Sega Model 3 game"],
                        ["nvram/", "Non-volatile RAM", "Game settings, high scores, coin counters, attract mode data"],
                        ["Assets/", "Emulator assets", "Crosshair images, UI elements (do not modify)"],
                      ].map(([path, purpose, contents]) => (
                        <tr key={path} className="hover:bg-gray-800/40 transition-colors">
                          <td className="px-5 py-3 font-mono text-blue-300 text-xs">{path}</td>
                          <td className="px-5 py-3 text-white font-medium">{purpose}</td>
                          <td className="px-5 py-3 text-gray-400">{contents}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 1.4 UI vs CLI */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-blue-400 mb-3">1.4 UI vs. Command-Line Operation</h3>
              <p className="text-gray-300 mb-4">
                Supermodel is fundamentally a <strong className="text-white">command-line emulator</strong>. Games are launched by passing the ROM path and arguments directly to the executable. For users who prefer a graphical interface, community-developed frontends are available:
              </p>
              <div className="grid md:grid-cols-3 gap-4">
                {[
                  { name: "Supermodel UI", desc: "Lightweight GUI wrapper for quick game selection and basic configuration. Good for casual use.", badge: "Beginner-Friendly" },
                  { name: "LaunchBox / BigBox", desc: "Full-featured frontend with artwork scraping, playlists, and kiosk mode. The gold standard for arcade cabinets.", badge: "Recommended for Cabinets" },
                  { name: "Hyperspin", desc: "Classic wheel-based frontend popular in dedicated arcade builds. Highly customizable with themes.", badge: "Advanced" },
                ].map(({ name, desc, badge }) => (
                  <div key={name} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-bold text-sm">{name}</h4>
                      <span className="text-xs px-2 py-0.5 bg-blue-900/40 text-blue-400 rounded-full">{badge}</span>
                    </div>
                    <p className="text-gray-400 text-xs">{desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Video 1 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-800">
                <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Supermodel 2025 Setup Guide</h3>
              </div>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/_BG8VZnTxlk"
                  title="Supermodel Emulator Guide for 2025 - Sega Model 3 Emulation Made Easy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-5 py-3">
                <p className="text-xs text-gray-500">Supermodel Emulator Guide for 2025 — covers installation, ROM setup, and initial configuration for the latest builds.</p>
              </div>
            </div>
          </section>

          {/* Step 2: Arcade Configuration */}
          <section id="arcade-config">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Step 2: Arcade-Specific Configuration</h2>
            <p className="text-gray-300 mb-6">
              Once the core setup is complete, the next phase involves fine-tuning Supermodel for your arcade cabinet's specific display, controls, and performance requirements. This is where command-line mastery pays off.
            </p>

            {/* 2.1 Command Line Arguments */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">2.1 Essential Command-Line Arguments</h3>
              <p className="text-gray-300 mb-4">
                Supermodel's power lies in its command-line flexibility. Every aspect of the emulator's behavior can be controlled through arguments passed at launch. For arcade cabinet integration, these are the most critical:
              </p>
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden mb-4">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-800 bg-gray-800/50">
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Argument</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Description</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Example</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {[
                        ["-fullscreen", "Launches in fullscreen mode — essential for cabinet use", "Supermodel.exe game.zip -fullscreen"],
                        ["-res=W,H", "Sets display resolution to match your monitor", "Supermodel.exe game.zip -res=1920,1080"],
                        ["-quad-rendering", "Enables quad rendering for improved accuracy on some titles", "Supermodel.exe game.zip -quad-rendering"],
                        ["-no-gpu-thread", "Disables GPU threading — can improve stability on some hardware", "Supermodel.exe game.zip -no-gpu-thread"],
                        ["-config-inputs", "Opens the graphical input configuration utility", "Supermodel.exe -config-inputs"],
                        ["-new3d", "Enables the newer 3D rendering engine (better accuracy)", "Supermodel.exe game.zip -new3d"],
                        ["-no-throttle", "Removes frame rate cap — useful for performance testing", "Supermodel.exe game.zip -no-throttle"],
                      ].map(([arg, desc, example]) => (
                        <tr key={arg} className="hover:bg-gray-800/40 transition-colors">
                          <td className="px-5 py-3 font-mono text-blue-300 text-xs whitespace-nowrap">{arg}</td>
                          <td className="px-5 py-3 text-gray-300">{desc}</td>
                          <td className="px-5 py-3 font-mono text-gray-500 text-xs">{example}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Launch command example */}
              <div className="bg-gray-950 border border-blue-800/40 rounded-xl p-4">
                <h4 className="text-blue-400 font-bold text-sm mb-2">Recommended Cabinet Launch Command</h4>
                <div className="bg-black rounded-lg p-3 font-mono text-sm text-green-400 overflow-x-auto">
                  Supermodel.exe "roms/daytona2.zip" -res=1920,1080 -fullscreen -new3d -quad-rendering
                </div>
                <p className="text-xs text-gray-500 mt-2">Replace <span className="font-mono text-gray-400">daytona2.zip</span> with your ROM filename. Add <span className="font-mono text-gray-400">-no-gpu-thread</span> if you experience instability.</p>
              </div>
            </div>

            {/* 2.2 Input Mapping */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">2.2 Input Mapping for Arcade Controls</h3>
              <p className="text-gray-300 mb-4">
                Supermodel uses <strong className="text-white">DirectInput</strong> for controller handling on Windows. There are two methods for configuring inputs:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-2">Method 1: GUI Configurator</h4>
                  <p className="text-gray-400 text-sm mb-2">Run <span className="font-mono text-blue-300 text-xs">Supermodel.exe -config-inputs</span> to open the graphical input mapper. Click each action and press the corresponding button or axis on your arcade controls.</p>
                  <span className="text-xs px-2 py-0.5 bg-green-900/40 text-green-400 rounded-full">Recommended for initial setup</span>
                </div>
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-2">Method 2: Edit Supermodel.ini</h4>
                  <p className="text-gray-400 text-sm mb-2">Directly edit the <span className="font-mono text-blue-300 text-xs">Supermodel.ini</span> file to set input bindings. Useful for fine-tuning or copying configurations between machines.</p>
                  <span className="text-xs px-2 py-0.5 bg-blue-900/40 text-blue-400 rounded-full">Best for advanced users</span>
                </div>
              </div>

              {/* Arcade hardware callouts */}
              <div className="space-y-3">
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                    <span className="text-yellow-400">🕹️</span> Sanwa JLF Joystick (Fighting Games)
                  </h4>
                  <p className="text-gray-400 text-sm">Map the joystick X/Y axes to <span className="font-mono text-blue-300 text-xs">InputJoyX</span> and <span className="font-mono text-blue-300 text-xs">InputJoyY</span> in Supermodel.ini. For Virtua Fighter 3, assign your 6-button layout to <span className="font-mono text-blue-300 text-xs">InputButton1</span> through <span className="font-mono text-blue-300 text-xs">InputButton6</span>. The Sanwa JLF's 8-way gate works perfectly for VF3's directional inputs.</p>
                </div>
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                    <span className="text-red-400">🔫</span> Light Gun Setup (Star Wars Trilogy, Ocean Hunter)
                  </h4>
                  <p className="text-gray-400 text-sm">Supermodel supports light gun input via mouse emulation. Guns like the <strong className="text-white">Sinden Lightgun</strong> or <strong className="text-white">AimTrak</strong> work through the mouse interface. Enable crosshair display in Supermodel.ini with <span className="font-mono text-blue-300 text-xs">CrosshairsStyle=1</span>. For Star Wars Trilogy, the lightsaber controls are handled through the gun input axis.</p>
                </div>
                <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                    <span className="text-blue-400">🏎️</span> Force Feedback Steering Wheels (Racing Games)
                  </h4>
                  <p className="text-gray-400 text-sm">Supermodel has native force feedback support for compatible steering wheels. For Daytona USA 2, Scud Race, and Sega Rally 2, configure your wheel's DirectInput axis as the steering input and enable FFB in Supermodel.ini. Wheels like the <strong className="text-white">Logitech G29/G920</strong> work well with the built-in FFB implementation.</p>
                </div>
              </div>
            </div>

            {/* 2.3 Performance Tuning */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-blue-400 mb-3">2.3 Initial Performance Tuning</h3>
              <p className="text-gray-300 mb-4">
                Sega Model 3 emulation is CPU-intensive due to the PowerPC architecture. These <span className="font-mono text-blue-300 text-xs">Supermodel.ini</span> settings have the most significant impact on performance:
              </p>
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-800 bg-gray-800/50">
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Setting</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Default</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Recommended</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Effect</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {[
                        ["PowerPCFrequency", "50 (MHz)", "100–120 MHz", "Higher values reduce slowdown in demanding games. Requires a powerful CPU."],
                        ["MultiThreaded", "0", "1", "Enables multi-core CPU usage. Always enable on modern hardware."],
                        ["New3DEngine", "0", "1", "Enables the newer, more accurate 3D renderer. Slightly more demanding."],
                        ["QuadRendering", "0", "1", "More accurate polygon rendering. Small performance cost."],
                        ["TextureFiltering", "1", "1", "0 = nearest neighbor (sharp), 1 = linear (smooth). Personal preference."],
                      ].map(([setting, def, rec, effect]) => (
                        <tr key={setting} className="hover:bg-gray-800/40 transition-colors">
                          <td className="px-5 py-3 font-mono text-blue-300 text-xs">{setting}</td>
                          <td className="px-5 py-3 text-gray-400 text-xs">{def}</td>
                          <td className="px-5 py-3 text-green-400 font-bold text-xs">{rec}</td>
                          <td className="px-5 py-3 text-gray-400 text-xs">{effect}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Video 2 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-800">
                <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: Supermodel UI Setup & Pre-Configuration 2024</h3>
              </div>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/htNM8kbpEFk"
                  title="NEW Sega Model 3 UI | Supermodel Super Fast Emulator Setup Guide with Pre Configuration 2024"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-5 py-3">
                <p className="text-xs text-gray-500">Covers the new Supermodel UI, pre-configuration files, and rapid setup workflow — ideal for getting a cabinet running quickly.</p>
              </div>
            </div>
          </section>

          {/* Step 3: Advanced Tuning */}
          <section id="advanced-tuning">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Step 3: Advanced Tuning & Frontend Integration</h2>
            <p className="text-gray-300 mb-6">
              This section covers the expert-level configurations that transform a working Supermodel setup into a polished, professional arcade cabinet experience — including frontend integration, graphics accuracy options, kiosk mode automation, and game-specific configurations.
            </p>

            {/* 3.1 Frontend Integration */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">3.1 Frontend Integration for Kiosk Mode</h3>
              <p className="text-gray-300 mb-4">
                For a seamless arcade experience, Supermodel should be launched directly from a frontend like LaunchBox or BigBox without any visible console windows or desktop elements. The key is constructing the correct launch command:
              </p>
              <div className="bg-gray-950 border border-blue-800/40 rounded-xl p-4 mb-4">
                <h4 className="text-blue-400 font-bold text-sm mb-2">LaunchBox Emulator Configuration</h4>
                <div className="space-y-2 text-sm font-mono">
                  <div className="bg-black rounded-lg p-3 text-green-400 overflow-x-auto">
                    <div className="text-gray-500 text-xs mb-1"># Emulator Path</div>
                    C:\Emulators\Supermodel\Supermodel.exe
                  </div>
                  <div className="bg-black rounded-lg p-3 text-green-400 overflow-x-auto">
                    <div className="text-gray-500 text-xs mb-1"># Default Command-Line Parameters</div>
                    "{"{"}RomPath{"}"}" -res=1920,1080 -fullscreen -new3d -quad-rendering
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">LaunchBox automatically substitutes <span className="font-mono text-gray-400">{"{"}RomPath{"}"}</span> with the full path to the selected ROM file.</p>
              </div>

              <div className="bg-amber-950/30 border border-amber-800/40 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <span className="text-amber-400 text-xl mt-0.5">💡</span>
                  <div>
                    <h4 className="text-amber-400 font-bold mb-1">Hiding the Console Window</h4>
                    <p className="text-gray-300 text-sm">
                      Supermodel outputs diagnostic information to a console window by default. In LaunchBox, set the emulator to launch with "Don't Use Quotes" and enable "Hide Console" in the emulator settings. Alternatively, use a batch file wrapper that launches Supermodel with the <span className="font-mono text-blue-300 text-xs">start /B</span> command to suppress the console window entirely.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 3.2 Graphics Enhancements */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">3.2 Graphics Enhancements and Accuracy</h3>
              <p className="text-gray-300 mb-4">
                Supermodel offers a range of graphics settings that balance visual accuracy against performance. Understanding these options helps you dial in the best experience for your hardware:
              </p>
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-800 bg-gray-800/50">
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Setting</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Description</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Performance Impact</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {[
                        ["New3DEngine=1", "Enables the newer 3D rendering engine — better accuracy, more complete polygon handling", "Medium — requires a capable GPU"],
                        ["QuadRendering=1", "More accurate polygon rendering method that matches original hardware behavior", "Low-Medium — worth enabling"],
                        ["TextureFiltering=0", "Nearest-neighbor filtering — sharp, pixel-accurate textures matching original CRT output", "None — purely visual choice"],
                        ["TextureFiltering=1", "Bilinear filtering — smoother textures, more palatable on modern flat panels", "None — purely visual choice"],
                        ["WideScreen=1", "Enables widescreen rendering (16:9). Some games support this natively, others may have artifacts", "None — display mode change"],
                        ["CrosshairsStyle=1", "Shows crosshair for light gun games. Required for Star Wars Trilogy, Ocean Hunter", "None — UI element"],
                      ].map(([setting, desc, impact]) => (
                        <tr key={setting} className="hover:bg-gray-800/40 transition-colors">
                          <td className="px-5 py-3 font-mono text-blue-300 text-xs whitespace-nowrap">{setting}</td>
                          <td className="px-5 py-3 text-gray-300 text-xs">{desc}</td>
                          <td className="px-5 py-3 text-yellow-400 text-xs">{impact}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 3.3 Hotkeys */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">3.3 Essential Hotkeys for Arcade Cabinets</h3>
              <p className="text-gray-300 mb-4">
                Mapping exit and control hotkeys to physical buttons on your cabinet is essential for a professional kiosk experience. Players should never need to reach for a keyboard.
              </p>
              <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-800 bg-gray-800/50">
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Hotkey</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Function</th>
                        <th className="text-left px-5 py-3 text-gray-400 font-semibold">Cabinet Recommendation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                      {[
                        ["Alt+F4", "Close the emulator", "Map to a hidden operator button or button combo (e.g., P1+P2+Start)"],
                        ["Esc", "Exit emulator (windowed mode)", "Useful during setup; disable in final kiosk configuration"],
                        ["F10", "Toggle windowed/fullscreen", "Useful for debugging; disable in production"],
                        ["F2", "Service menu (in-game)", "Map to operator panel button for coin counter and game settings access"],
                        ["F3", "Test mode", "Map to operator panel — accesses DIP switch equivalents and diagnostics"],
                      ].map(([key, func, rec]) => (
                        <tr key={key} className="hover:bg-gray-800/40 transition-colors">
                          <td className="px-5 py-3 font-mono text-blue-300 text-xs">{key}</td>
                          <td className="px-5 py-3 text-white">{func}</td>
                          <td className="px-5 py-3 text-gray-400 text-xs">{rec}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* 3.4 Game-Specific Configs */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-blue-400 mb-3">3.4 Game-Specific Configuration Notes</h3>
              <p className="text-gray-300 mb-4">
                Some Model 3 titles require specific settings or have known quirks. Here are the most important game-specific considerations:
              </p>
              <div className="space-y-3">
                {[
                  {
                    game: "Virtua Fighter 3 / 3tb",
                    color: "blue",
                    notes: "The definitive Model 3 fighting game. Use a 6-button Sanwa layout. The 'tb' (Team Battle) version adds team-based gameplay. Requires higher PowerPCFrequency (100+ MHz) for smooth performance at full speed.",
                  },
                  {
                    game: "Daytona USA 2 / Power Edition",
                    color: "orange",
                    notes: "Force feedback is supported — configure your wheel's FFB axis in Supermodel.ini. The 'Power Edition' adds more cars and tracks. Multiplayer linking is not supported in emulation. Set PowerPCFrequency=120 for best performance.",
                  },
                  {
                    game: "Scud Race / Super GT",
                    color: "red",
                    notes: "Known as 'Super GT' outside Japan. One of the most demanding Model 3 titles. Force feedback supported. The widescreen hack works well with this title. Requires a strong CPU for consistent 60 FPS.",
                  },
                  {
                    game: "Star Wars Trilogy Arcade",
                    color: "yellow",
                    notes: "Uses a yoke controller (flight stick) in the original arcade. Map to your joystick axes. Enable CrosshairsStyle=1 for the lightsaber targeting sections. The 'Star Wars Trilogy' ROM name in Supermodel is 'swtrilgy'.",
                  },
                  {
                    game: "The Ocean Hunter",
                    color: "cyan",
                    notes: "Light gun game. Requires CrosshairsStyle=1 and mouse/light gun input mapping. Works well with Sinden Lightgun or AimTrak. Two-player simultaneous light gun play is supported.",
                  },
                  {
                    game: "Ski Champ",
                    color: "purple",
                    notes: "Uses a unique ski pole controller. Map to analog axes. The view can be changed in-game — this is a known quirk, not an emulation bug. Requires specific input axis configuration for the leaning mechanic.",
                  },
                ].map(({ game, color, notes }) => (
                  <div key={game} className={`bg-gray-900 border border-gray-800 rounded-xl p-4 border-l-4 border-l-${color}-500`}>
                    <h4 className="text-white font-bold mb-1">{game}</h4>
                    <p className="text-gray-400 text-sm">{notes}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Video 3 */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-gray-800">
                <h3 className="text-sm font-bold text-gray-300">📺 Video Tutorial: LaunchBox + Supermodel Cabinet Integration</h3>
              </div>
              <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src="https://www.youtube.com/embed/QnIZmEaBom4"
                  title="Sega Model 3 Emulator Pre Configured with LaunchBox | Supermodel Setup Guide Tutorial"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="px-5 py-3">
                <p className="text-xs text-gray-500">Comprehensive 24-minute walkthrough covering LaunchBox integration, pre-configured files, ROM organization, and full cabinet setup — 30 chapters covering every aspect.</p>
              </div>
            </div>
          </section>

          {/* Top Titles */}
          <section id="top-titles">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Top Sega Model 3 Titles</h2>
            <p className="text-gray-300 mb-6">
              The Sega Model 3 library is relatively small but extraordinarily dense with classics. Every title in the lineup is worth playing — here are the essential games for any Model 3 cabinet:
            </p>
            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-800 bg-gray-800/50">
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Title</th>
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Genre</th>
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">ROM Name</th>
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Special Controls</th>
                      <th className="text-left px-5 py-3 text-gray-400 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800">
                    {[
                      ["Virtua Fighter 3", "3D Fighting", "vf3", "6-button + joystick", "The definitive VF3 experience — smoother than the Dreamcast port"],
                      ["Virtua Fighter 3tb", "3D Fighting", "vf3tb", "6-button + joystick", "Team Battle variant with additional gameplay modes"],
                      ["Daytona USA 2", "Racing", "daytona2", "Steering wheel + FFB", "Sequel to the iconic Daytona; force feedback supported"],
                      ["Daytona USA 2 Power Edition", "Racing", "dayto2pe", "Steering wheel + FFB", "Expanded version with more cars and tracks"],
                      ["Scud Race / Super GT", "Racing", "scud", "Steering wheel + FFB", "Visually stunning; one of the best-looking Model 3 titles"],
                      ["Scud Race Plus", "Racing", "scudp", "Steering wheel + FFB", "Enhanced version with additional content"],
                      ["Star Wars Trilogy Arcade", "Rail Shooter", "swtrilgy", "Yoke / joystick + light gun", "Iconic Star Wars experience; lightsaber and space combat"],
                      ["The Ocean Hunter", "Light Gun", "oceanhun", "Light gun (2P)", "Two-player light gun shooter; works with Sinden/AimTrak"],
                      ["Sega Rally 2", "Rally Racing", "srally2", "Steering wheel", "Off-road racing sequel; excellent physics simulation"],
                      ["Sega Rally 2 DX", "Rally Racing", "srally2dx", "Steering wheel", "Deluxe version with additional content"],
                      ["Ski Champ", "Sports", "skichamp", "Ski pole controller", "Unique control scheme; maps to analog axes"],
                      ["Harley-Davidson & L.A. Riders", "Racing", "harley", "Handlebar controller", "Motorcycle racing with tilt controls"],
                      ["Lost World: Jurassic Park", "Light Gun", "lostwsga", "Light gun", "Dinosaur-themed light gun shooter"],
                      ["Fighting Vipers 2", "3D Fighting", "fvipers2", "6-button + joystick", "Armor-based fighting game; sequel to the Saturn original"],
                      ["Virtua Striker 2", "Sports", "vs2", "Joystick + buttons", "Arcade soccer with Model 3 visuals"],
                    ].map(([title, genre, rom, controls, notes]) => (
                      <tr key={title} className="hover:bg-gray-800/40 transition-colors">
                        <td className="px-5 py-3 text-white font-medium">{title}</td>
                        <td className="px-5 py-3 text-gray-400">{genre}</td>
                        <td className="px-5 py-3 font-mono text-blue-300 text-xs">{rom}</td>
                        <td className="px-5 py-3 text-gray-400 text-xs">{controls}</td>
                        <td className="px-5 py-3 text-gray-500 text-xs">{notes}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Troubleshooting</h2>
            <p className="text-gray-300 mb-6">
              The most common Supermodel issues fall into four categories: performance, graphics, input, and launch failures. Here is a systematic approach to each:
            </p>
            <div className="space-y-4">
              {[
                {
                  issue: "Slowdown / Stuttering",
                  severity: "Common",
                  color: "yellow",
                  solutions: [
                    "Increase PowerPCFrequency in Supermodel.ini to 100 or 120 MHz",
                    "Enable MultiThreaded=1 to use all CPU cores",
                    "Close background applications — Supermodel is CPU-bound",
                    "Lower the display resolution with -res=1280,720 to reduce GPU load",
                    "Disable New3DEngine if performance is still insufficient",
                    "Check CPU temperature — thermal throttling causes stuttering",
                  ],
                },
                {
                  issue: "Graphics Glitches / Visual Artifacts",
                  severity: "Common",
                  color: "orange",
                  solutions: [
                    "Toggle New3DEngine in Supermodel.ini (try both 0 and 1)",
                    "Toggle QuadRendering (some games work better with it off)",
                    "Update your GPU drivers to the latest version",
                    "Try switching between -no-gpu-thread and default GPU threading",
                    "Verify ROM integrity — corrupted ROMs cause visual corruption",
                    "Check the Supermodel compatibility list for known issues with your specific game",
                  ],
                },
                {
                  issue: "Controller / Arcade Controls Not Detected",
                  severity: "Common",
                  color: "red",
                  solutions: [
                    "Verify your controls are recognized by Windows before launching Supermodel",
                    "Supermodel uses DirectInput — XInput-only controllers may need a wrapper",
                    "Run Supermodel.exe -config-inputs to re-map all inputs from scratch",
                    "Check Supermodel.ini for correct InputJoyX and InputJoyY assignments",
                    "For USB encoder boards (Ultimarc, Brook), ensure correct driver installation",
                    "Try running Supermodel as Administrator if inputs are blocked",
                  ],
                },
                {
                  issue: "Game Not Launching / Immediate Crash",
                  severity: "Critical",
                  color: "red",
                  solutions: [
                    "Verify ROM file integrity using a hash checker against the Supermodel compatibility list",
                    "Ensure the ROM .zip filename matches exactly what Supermodel expects (case-sensitive on Linux)",
                    "Check for typos in command-line arguments — a single wrong character prevents launch",
                    "Ensure the roms/ directory path is correct relative to Supermodel.exe",
                    "Check the Supermodel console output for specific error messages",
                    "Try a different ROM version (some regional variants have better compatibility)",
                  ],
                },
                {
                  issue: "Game Runs Too Fast",
                  severity: "Uncommon",
                  color: "blue",
                  solutions: [
                    "Remove -no-throttle from your launch command if present",
                    "Enable VSync in your GPU driver settings for Supermodel",
                    "Some games have known timing issues — check the Supermodel forums for game-specific fixes",
                    "Ensure your monitor's refresh rate matches the expected 60 Hz output",
                  ],
                },
                {
                  issue: "Force Feedback Not Working",
                  severity: "Uncommon",
                  color: "purple",
                  solutions: [
                    "Verify your wheel is recognized as a DirectInput FFB device in Windows",
                    "Check Supermodel.ini for ForceFeedback settings and ensure they are enabled",
                    "Some wheels require specific drivers for FFB to work with DirectInput applications",
                    "Test FFB in another DirectInput application to confirm the wheel hardware is functional",
                    "Logitech wheels may need the Logitech Gaming Software (not G HUB) for full DirectInput FFB",
                  ],
                },
              ].map(({ issue, severity, color, solutions }) => (
                <div key={issue} className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                  <div className={`px-5 py-3 border-b border-gray-800 flex items-center justify-between bg-${color}-950/20`}>
                    <h3 className="font-bold text-white">{issue}</h3>
                    <span className={`text-xs px-2 py-0.5 bg-${color}-900/40 text-${color}-400 rounded-full`}>{severity}</span>
                  </div>
                  <ul className="px-5 py-4 space-y-2">
                    {solutions.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                        <span className="text-blue-400 mt-0.5 flex-shrink-0">→</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Legal */}
          <section id="legal">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Legal & Compliance</h2>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <span className="text-3xl">⚖️</span>
                <div className="space-y-3 text-sm text-gray-300">
                  <p>
                    <strong className="text-white">Supermodel itself is free, open-source software</strong> distributed under the GNU General Public License. Downloading and using the emulator is completely legal.
                  </p>
                  <p>
                    <strong className="text-white">ROM files are a separate matter.</strong> Sega Model 3 arcade ROMs are copyrighted by Sega and their respective publishers. Distributing or downloading ROM files without authorization from the copyright holder is illegal in most jurisdictions, regardless of the age of the hardware.
                  </p>
                  <p>
                    <strong className="text-white">The "abandonware" argument does not hold legal weight.</strong> Sega has not abandoned its intellectual property rights to Model 3 titles. The games remain commercially valuable as part of Sega's legacy arcade portfolio.
                  </p>
                  <p>
                    <strong className="text-white">Legitimate paths to ROMs:</strong> If you own original Model 3 PCBs, creating ROM dumps for personal use may be permissible under fair use doctrine in some jurisdictions. Consult a legal professional for guidance specific to your location.
                  </p>
                  <p className="text-gray-500 text-xs">
                    This guide is provided for educational and informational purposes. G&G Arcade does not host, distribute, or link to ROM files. Always respect intellectual property rights.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* More Guides */}
          <section id="more-guides">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">More Emulator Guides</h2>
            <p className="text-gray-300 mb-6">
              Building the ultimate arcade cabinet often means running multiple emulators. Explore our other comprehensive guides:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { href: "/emulation-guides/mame", name: "MAME", desc: "The definitive multi-arcade emulator — covers CPS2, Neo Geo, and thousands of classic arcade boards.", badge: "Arcade" },
                { href: "/emulation-guides/teknoparrot", name: "TeknoParrot", desc: "Modern arcade hardware emulation — RingEdge, Type X, Lindbergh, and more recent Sega/Namco boards.", badge: "Modern Arcade" },
                { href: "/emulation-guides/flycast", name: "Flycast", desc: "Sega Dreamcast, NAOMI, and Atomiswave emulation — covers the hardware that preceded Model 3's successors.", badge: "Sega" },
                { href: "/emulation-guides/retroarch", name: "RetroArch", desc: "The universal emulation frontend — manage dozens of emulators including Sega Saturn and Genesis cores.", badge: "Multi-System" },
              ].map(({ href, name, desc, badge }) => (
                <Link key={href} href={href} className="block bg-gray-900 border border-gray-800 hover:border-blue-700/50 rounded-xl p-4 transition-colors group">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-bold group-hover:text-blue-400 transition-colors">{name}</h3>
                    <span className="text-xs px-2 py-0.5 bg-blue-900/40 text-blue-400 rounded-full">{badge}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{desc}</p>
                </Link>
              ))}
            </div>
            <div className="mt-6 text-center">
              <Link href="/emulation-guides" className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-6 rounded-xl transition-colors">
                ← View All Emulator Guides
              </Link>
            </div>
          </section>

        </article>
      </div>
    </div>
  );
}
