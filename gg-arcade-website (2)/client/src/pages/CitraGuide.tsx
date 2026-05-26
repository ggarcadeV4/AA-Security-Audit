import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";

const LIME3DS_LOGO = "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/lime3ds-logo_492a62a5.png";

const tocSections = [
  { id: "overview", label: "Overview" },
  { id: "core-setup", label: "Step 1: Core Setup" },
  { id: "arcade-config", label: "Step 2: Arcade Configuration" },
  { id: "advanced-tuning", label: "Step 3: Advanced Tuning" },
  { id: "special-features", label: "Step 4: Special Features" },
  { id: "top-titles", label: "Top 3DS Titles" },
  { id: "troubleshooting", label: "Troubleshooting" },
  { id: "legal", label: "Legal & Compliance" },
];

export default function CitraGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [matchCount, setMatchCount] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const articleRef = useRef<HTMLElement>(null);

  // Search highlight effect
  useEffect(() => {
    const article = articleRef.current;
    if (!article) return;

    // Remove previous highlights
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
      {/* Hero */}
      <div className="bg-gradient-to-b from-green-950/60 via-gray-900 to-gray-950 border-b border-green-900/30">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <Link href="/emulation-guides" className="inline-flex items-center gap-2 text-green-400 hover:text-green-300 text-sm mb-8 transition-colors">
            ← Back to All Emulator Guides
          </Link>
          {/* Deprecation Banner */}
          <div className="mb-6 bg-yellow-950/40 border border-yellow-600/50 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <span className="text-2xl flex-shrink-0">⚠️</span>
            <div>
              <p className="text-yellow-300 font-bold text-sm mb-1">Citra was discontinued in 2023. This guide covers Lime3DS, the community-maintained successor.</p>
              <p className="text-yellow-200/70 text-xs">As of 2026, <strong className="text-yellow-200">Azahar</strong> (formerly Lime3DS) is the most actively developed Citra fork and is recommended for new setups. This guide's configuration steps remain valid for Azahar — only the download source changes.</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0 bg-gray-900/60 rounded-2xl p-6 border border-green-900/40 flex items-center justify-center" style={{ minWidth: 200 }}>
              <img src={LIME3DS_LOGO} alt="Lime3DS Logo" className="object-contain" style={{ maxHeight: 100, maxWidth: 220 }} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-green-900/40 text-green-400 text-xs font-semibold rounded-full border border-green-700/40 uppercase tracking-wider">Nintendo 3DS</span>
                <span className="px-3 py-1 bg-blue-900/40 text-blue-400 text-xs font-semibold rounded-full border border-blue-700/40">Intermediate</span>
                <span className="px-3 py-1 bg-purple-900/40 text-purple-400 text-xs font-semibold rounded-full border border-purple-700/40">Lime3DS / Citra</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                Citra / Lime3DS: The Ultimate 3DS Emulation Guide
              </h1>
              <p className="text-gray-300 text-lg max-w-3xl">
                With the discontinuation of the official Citra project, <strong className="text-green-400">Lime3DS</strong> has emerged as the premier successor — offering robust development, enhanced features, and superior performance for Nintendo 3DS game emulation on arcade cabinets.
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
                  placeholder="Search Citra/Lime3DS topics..."
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-9 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500"
                />
              </div>
              {searchQuery.trim().length >= 2 && (
                <p className="text-xs text-gray-400 mt-2">
                  {matchCount > 0 ? (
                    <span className="text-green-400">{matchCount} match{matchCount !== 1 ? "es" : ""} found</span>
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
                        ? "bg-green-900/40 text-green-400 font-semibold"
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
                  { label: "Platform", value: "Nintendo 3DS" },
                  { label: "Emulator", value: "Lime3DS (Citra fork)" },
                  { label: "Best Backend", value: "Vulkan" },
                  { label: "Recommended Res", value: "3x–6x" },
                  { label: "Multiplayer", value: "Local wireless emulation" },
                  { label: "Frontend", value: "LaunchBox / BigBox" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between">
                    <span className="text-gray-500">{label}</span>
                    <span className="text-gray-200 font-medium">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <article ref={articleRef} className="flex-1 min-w-0 space-y-12" id="pcsx2-guide-content">

          {/* Overview */}
          <section id="overview">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Overview: Citra → Lime3DS</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              The Nintendo 3DS library spans over 1,500 titles — from Pokemon X/Y and Monster Hunter 4 Ultimate to Fire Emblem Fates and The Legend of Zelda: A Link Between Worlds. When the official Citra project was shut down in early 2024, the community responded immediately: <strong className="text-green-400">Lime3DS</strong> emerged as the primary maintained fork, preserving all of Citra's functionality while continuing active development.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              For arcade cabinet builders, the 3DS presents a unique challenge: dual screens. The top screen runs at 400×240 (3D capable) and the bottom at 320×240 (touch-sensitive). Lime3DS provides multiple layout modes to handle this elegantly on a single or dual-monitor cabinet setup.
            </p>
            <div className="bg-green-900/20 border border-green-700/40 rounded-xl p-5">
              <p className="text-green-300 font-semibold text-sm">⭐ If You Only Remember One Thing</p>
              <p className="text-gray-300 mt-2">Lime3DS is the direct, actively maintained successor to Citra. Download it from the official Lime3DS GitHub — not from third-party sites. All Citra configurations, save files, and settings transfer directly to Lime3DS.</p>
            </div>
          </section>

          {/* Step 1: Core Setup */}
          <section id="core-setup">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Step 1: Core Setup — Laying the Foundation</h2>

            <h3 className="text-xl font-semibold text-green-400 mb-3">1.1 Emulator Acquisition and Installation</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Download the latest stable release of Lime3DS from its official GitHub repository. While an installer is available, the <strong className="text-white">portable version is highly recommended</strong> for arcade cabinet setups. This self-contained package simplifies deployment and integration with frontend systems such as LaunchBox or Hyperspin — all necessary files reside within a single directory, making it easy to move or back up.
            </p>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">1.2 Essential System Files: BIOS and Firmware</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              For Lime3DS to function optimally and boot a wide array of games, specific system files are indispensable. These include:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">File</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Purpose</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Location</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { file: "sysdata/", purpose: "Shared fonts, configuration saves, system region data", location: "Lime3DS user directory" },
                    { file: "aes_keys.txt", purpose: "AES decryption keys for encrypted 3DS ROMs", location: "sysdata/ folder" },
                    { file: "seeds.dat", purpose: "Title key seeds for newer encrypted titles", location: "sysdata/ folder" },
                  ].map((row) => (
                    <tr key={row.file} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-mono text-green-400">{row.file}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.purpose}</td>
                      <td className="p-3 border border-gray-700 text-gray-400">{row.location}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-yellow-900/20 border border-yellow-700/40 rounded-xl p-4 mb-6">
              <p className="text-yellow-300 font-semibold text-sm">⚠️ Legal Requirement</p>
              <p className="text-gray-300 mt-1 text-sm">These files must be legally dumped from your own Nintendo 3DS console. Distributing or downloading them from unauthorized sources is illegal and not endorsed.</p>
            </div>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">1.3 Controller Configuration for Arcade Cabinets</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Navigate to <strong className="text-white">Emulation → Configure → Controls</strong> to assign your arcade hardware to 3DS inputs. A recommended mapping for standard arcade panels:
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">3DS Input</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Arcade Mapping</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { input: "Circle Pad", mapping: "Primary joystick (analog movement)" },
                    { input: "D-Pad", mapping: "Secondary joystick, hat switch, or dedicated buttons" },
                    { input: "A / B / X / Y", mapping: "Primary action buttons on arcade panel" },
                    { input: "L / R", mapping: "Shoulder buttons or extra panel buttons" },
                    { input: "Start / Select", mapping: "Dedicated panel buttons or coin/service buttons" },
                    { input: "Touch Screen", mapping: "Trackball, secondary joystick, or mapped buttons" },
                  ].map((row) => (
                    <tr key={row.input} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-semibold text-green-400">{row.input}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.mapping}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Video */}
            <div className="mt-6 rounded-xl overflow-hidden border border-gray-800">
              <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-400 text-xs ml-2">Tutorial: Lime3DS Complete Setup Guide</span>
              </div>
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/cJseFchHz6k"
                  title="Lime3DS Complete Setup Guide"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Step 2: Arcade-Specific Configuration */}
          <section id="arcade-config">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Step 2: Arcade-Specific Configuration</h2>

            <h3 className="text-xl font-semibold text-green-400 mb-3">2.1 Screen Layout Management</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              The Nintendo 3DS's dual-screen architecture requires careful consideration for arcade cabinet displays. Lime3DS offers several layout options:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Layout Option</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Description</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Ideal Use Case</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { layout: "Large Screen", desc: "Prioritizes the top screen; bottom screen smaller or hidden", use: "Single-monitor cabinets — primary gameplay on top screen" },
                    { layout: "Side by Side", desc: "Both screens displayed horizontally adjacent", use: "Widescreen monitors or dual-monitor setups" },
                    { layout: "Custom Layout", desc: "Granular control over position, size, and rotation of each screen", use: "Dual-monitor cabinets or highly customized setups" },
                  ].map((row) => (
                    <tr key={row.layout} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-semibold text-green-400">{row.layout}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.desc}</td>
                      <td className="p-3 border border-gray-700 text-gray-400">{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              For advanced custom layouts, the <strong className="text-white">Citra Screen Layout Generator</strong> is an invaluable web-based tool that allows pixel-perfect positioning and scaling of individual screens. Map <strong className="text-green-400">F9</strong> as a hotkey for screen swapping — this lets users quickly toggle between top and bottom screen focus for games requiring touch input.
            </p>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">2.2 Performance Tuning and Graphics Enhancements</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Navigate to the <strong className="text-white">Graphics</strong> tab in the configuration menu and apply these settings for arcade cabinet use:
            </p>
            <div className="space-y-4 mb-6">
              {[
                { setting: "Rendering Backend", value: "Vulkan (preferred)", detail: "Superior performance and multi-threading on modern AMD and Intel GPUs. Use OpenGL for older NVIDIA cards or specific compatibility issues." },
                { setting: "Internal Resolution", value: "3x–4x for 1080p / 6x–8x for 4K", detail: "Dramatically improves visual fidelity. Pushing beyond 8x may introduce performance bottlenecks without noticeable improvement on most displays." },
                { setting: "Texture Filtering", value: "Anime4K or Bicubic", detail: "Provides a cleaner, smoother look on large arcade screens. Use Nearest Neighbor for pixel art games to maintain sharp pixel definition." },
                { setting: "Async Shader Compilation", value: "Enabled", detail: "Compiles shaders in the background, preventing momentary freezes when new visual effects are rendered. Essential for smooth gameplay." },
              ].map(({ setting, value, detail }) => (
                <div key={setting} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-semibold text-white">{setting}</span>
                    <span className="px-2 py-0.5 bg-green-900/40 text-green-400 text-xs rounded font-mono">{value}</span>
                  </div>
                  <p className="text-gray-400 text-sm">{detail}</p>
                </div>
              ))}
            </div>

            {/* Video */}
            <div className="mt-6 rounded-xl overflow-hidden border border-gray-800">
              <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-400 text-xs ml-2">Tutorial: Lime3DS Best Graphics Settings</span>
              </div>
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/LMJtOFqG7gM"
                  title="Lime3DS Nintendo 3DS Emulator Beginners Guide"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Step 3: Advanced Tuning */}
          <section id="advanced-tuning">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Step 3: Advanced Tuning & Edge Cases</h2>

            <h3 className="text-xl font-semibold text-green-400 mb-3">3.1 Automation and Kiosk Mode Integration</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              For a truly integrated arcade experience, Lime3DS can be configured to launch games directly from a frontend in a seamless, kiosk-like manner using command-line arguments:
            </p>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-6 font-mono text-sm">
              <p className="text-gray-400 mb-2"># Launch a game directly in fullscreen:</p>
              <p className="text-green-400">lime3ds.exe "[ROM_PATH]" --fullscreen</p>
              <p className="text-gray-400 mt-3 mb-2"># Close gracefully from frontend (Alt+F4 or mapped button):</p>
              <p className="text-green-400">Disable "Confirm exit" in Lime3DS settings for clean frontend control</p>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Most frontends (LaunchBox, Hyperspin, BigBox) support passing arguments to the emulator executable. Disabling the "Confirm exit" option within Lime3DS settings allows the frontend to close the emulator without user intervention via a designated hotkey.
            </p>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">3.2 HD Texture Packs and Post-Processing</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Lime3DS supports custom HD texture packs that significantly enhance visual fidelity. Place texture packs in the following directory structure:
            </p>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 mb-4 font-mono text-sm">
              <p className="text-gray-400 mb-1"># HD Texture Pack directory:</p>
              <p className="text-green-400">[Lime3DS User Directory]/load/textures/[TitleID]/</p>
            </div>
            <p className="text-gray-300 leading-relaxed mb-4">
              Enable <strong className="text-white">Use Custom Textures</strong> in Graphics → Advanced settings. For optimal performance, enable <strong className="text-white">Pre-load Textures</strong> to load all custom textures into VRAM at game start, preventing in-game stutters (at the cost of longer initial load times).
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              Post-processing shaders (FXAA, SMAA, Deposterization) can further refine visual output, reducing aliasing and enhancing overall image quality on large arcade displays.
            </p>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">3.3 Networking and Multiplayer Emulation</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Lime3DS provides robust local wireless emulation, allowing players to enjoy 3DS multiplayer over the internet:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Connection Method</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Description</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Considerations</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { method: "Public Room Browser", desc: "Access community-hosted rooms directly within Lime3DS", notes: "Easiest method for casual multiplayer" },
                    { method: "Direct Connect", desc: "Connect to a specific IP address and port", notes: "Requires port forwarding (default: 24872) or ZeroTier/Radmin VPN" },
                    { method: "System ID Uniqueness", desc: "Each Lime3DS instance needs a unique System ID", notes: "Essential for multi-emulator arcade setups" },
                  ].map((row) => (
                    <tr key={row.method} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-semibold text-green-400">{row.method}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.desc}</td>
                      <td className="p-3 border border-gray-700 text-gray-400">{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">3.4 Hardware-Specific Optimizations</h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Hardware Scenario</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Recommended Settings</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { scenario: "Low-End PC", settings: "OpenGL backend, Internal Resolution 1x–2x, disable Hardware Shader if GPU is weak" },
                    { scenario: "Mid-Range PC (1080p Cabinet)", settings: "Vulkan backend, 3x–4x resolution, Bicubic filtering, Async Shader Compilation enabled" },
                    { scenario: "High-End PC / 4K Cabinet", settings: "Vulkan backend, 6x–10x resolution, Anime4K filtering, Pre-load Textures enabled" },
                  ].map((row) => (
                    <tr key={row.scenario} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-semibold text-green-400">{row.scenario}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.settings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">3.5 Directory Structure Reference</h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Directory</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Purpose</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Contents</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { dir: "config/", purpose: "Emulator configuration files", contents: "qt-config.ini (main settings), input profiles" },
                    { dir: "load/", purpose: "Custom content for games", contents: "textures/ (HD packs), mods/, cheats/" },
                    { dir: "nand/", purpose: "Emulates 3DS NAND memory", contents: "System files, firmware, installed CIAs (DLC, updates), save data" },
                    { dir: "sdmc/", purpose: "Emulates 3DS SD card", contents: "Game save data, extra data, custom content for non-NAND titles" },
                  ].map((row) => (
                    <tr key={row.dir} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-mono text-green-400">{row.dir}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.purpose}</td>
                      <td className="p-3 border border-gray-700 text-gray-400">{row.contents}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">3.6 Essential Hotkeys for Arcade Cabinets</h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Hotkey</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Function</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Arcade Use</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { key: "Alt+F4", func: "Close active application", use: "Map to arcade button for quick exit" },
                    { key: "F9", func: "Toggle screen layouts (top / bottom / side-by-side)", use: "Essential for games requiring touch screen interaction" },
                    { key: "F10", func: "Toggle screen layout mode", use: "Switch between predefined display configurations" },
                  ].map((row) => (
                    <tr key={row.key} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-mono text-green-400">{row.key}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.func}</td>
                      <td className="p-3 border border-gray-700 text-gray-400">{row.use}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Video */}
            <div className="mt-6 rounded-xl overflow-hidden border border-gray-800">
              <div className="bg-gray-800 px-4 py-2 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-400 text-xs ml-2">Tutorial: Citra/Lime3DS Online Multiplayer Setup</span>
              </div>
              <div className="aspect-video">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/pqCIbekcP28"
                  title="Citra Online Multiplayer 2025 Easy Setup Guide"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </section>

          {/* Step 4: Special Features */}
          <section id="special-features">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Step 4: Special Features & Niche Edge Cases</h2>

            <h3 className="text-xl font-semibold text-green-400 mb-3">4.1 Gyroscope and Motion Control Mapping</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Many 3DS titles — including The Legend of Zelda: Ocarina of Time 3D and Mario Kart 7 — utilize gyroscope and motion controls. In an arcade cabinet without a motion-sensing controller, you have two options:
            </p>
            <div className="space-y-3 mb-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="font-semibold text-white mb-1">Native Gyro (DualSense / Switch Pro)</p>
                <p className="text-gray-400 text-sm">If using a controller with built-in gyro, enable the <strong className="text-green-400">Motion capable input mode</strong> in the controls settings. The emulator will read motion data directly from the controller.</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="font-semibold text-white mb-1">Stick Emulation (Standard Arcade Sticks)</p>
                <p className="text-gray-400 text-sm">Use third-party tools like <strong className="text-green-400">BetterJoy</strong> or <strong className="text-green-400">DS4Windows</strong> to translate stick movement into emulated motion data. Direct mapping within Lime3DS is increasingly robust for this use case.</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">4.2 Microphone Integration</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              Games like <em>Nintendogs + Cats</em> and <em>WarioWare Gold</em> require microphone input. In an arcade setting:
            </p>
            <div className="space-y-3 mb-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="font-semibold text-white mb-1">Physical Microphone</p>
                <p className="text-gray-400 text-sm">Connect a standard USB microphone and select it as the input device in <strong className="text-green-400">Emulation → Configure → System → Audio</strong>.</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="font-semibold text-white mb-1">Static Noise Emulation</p>
                <p className="text-gray-400 text-sm">Some forks allow mapping a button to "Blow" or "Static Noise," sending a constant signal to the emulator and tricking the game into thinking you are speaking or blowing into the mic.</p>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-green-400 mb-3 mt-6">4.3 StreetPass and Pretendo Network</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              While the original StreetPass relay servers are offline, the experience can still be emulated:
            </p>
            <div className="space-y-3 mb-6">
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="font-semibold text-white mb-1">StreetPass Relay</p>
                <p className="text-gray-400 text-sm">Use homebrew tools like <strong className="text-green-400">JKSM</strong> on a real 3DS to dump StreetPass data and import it into Lime3DS's nand directory to unlock Mii Plaza features and in-game bonuses.</p>
              </div>
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
                <p className="font-semibold text-white mb-1">Pretendo Network</p>
                <p className="text-gray-400 text-sm">A community-led project replacing Nintendo's defunct online services. Integrating Pretendo into Lime3DS (via the mlc01 or nand directory) can restore online functionality for supported titles.</p>
              </div>
            </div>

            {/* Arcade Cabinet Callout */}
            <div className="bg-purple-900/20 border border-purple-700/40 rounded-xl p-6 mt-6">
              <h4 className="text-purple-300 font-bold text-lg mb-3">🕹️ Arcade Cabinet Hardware Notes</h4>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">
                The 3DS's dual-screen design makes it uniquely suited for dual-monitor arcade cabinet builds. Use the Custom Layout mode with the Citra Screen Layout Generator to assign the top screen to your primary display and the bottom (touch) screen to a secondary touchscreen monitor. This creates a fully authentic 3DS experience on a full-size cabinet.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                For single-monitor builds, the Large Screen layout with F9 hotkey mapped to an arcade button provides the best experience — players can toggle to the bottom screen when needed for map access, inventory management, or touch-based mini-games.
              </p>
            </div>
          </section>

          {/* Top Titles */}
          <section id="top-titles">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Top Nintendo 3DS Titles for Arcade Cabinets</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-800">
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Title</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Genre</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Arcade Appeal</th>
                    <th className="text-left p-3 text-gray-300 font-semibold border border-gray-700">Compatibility</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { title: "Mario Kart 7", genre: "Racing", appeal: "Multiplayer, competitive racing, familiar controls", compat: "Excellent" },
                    { title: "Super Smash Bros. for 3DS", genre: "Fighting", appeal: "Head-to-head competitive play, huge roster", compat: "Excellent" },
                    { title: "The Legend of Zelda: Ocarina of Time 3D", genre: "Action-Adventure", appeal: "Classic remaster, motion controls, stunning HD textures", compat: "Excellent" },
                    { title: "Pokemon X / Y", genre: "RPG", appeal: "Massive audience, 3D battles, trading features", compat: "Excellent" },
                    { title: "Monster Hunter 4 Ultimate", genre: "Action RPG", appeal: "Deep co-op multiplayer, long play sessions", compat: "Excellent" },
                    { title: "Fire Emblem Fates", genre: "Strategy RPG", appeal: "Complex strategy, high replayability", compat: "Very Good" },
                    { title: "Donkey Kong Country Returns 3D", genre: "Platformer", appeal: "Classic arcade-style platforming, co-op mode", compat: "Excellent" },
                    { title: "Luigi's Mansion: Dark Moon", genre: "Action-Adventure", appeal: "Unique gameplay, great for casual audiences", compat: "Excellent" },
                    { title: "Kid Icarus: Uprising", genre: "Shooter", appeal: "Fast-paced arcade shooter, multiplayer battles", compat: "Very Good" },
                    { title: "Kirby: Triple Deluxe", genre: "Platformer", appeal: "Accessible, colorful, great for all ages", compat: "Excellent" },
                    { title: "Bravely Default", genre: "JRPG", appeal: "Deep turn-based combat, long-form engagement", compat: "Excellent" },
                    { title: "Shovel Knight", genre: "Platformer", appeal: "Retro arcade feel, tight controls, high replay value", compat: "Excellent" },
                    { title: "Theatrhythm Final Fantasy", genre: "Rhythm", appeal: "Music-based gameplay, great for rhythm game fans", compat: "Very Good" },
                    { title: "Resident Evil Revelations", genre: "Survival Horror", appeal: "Mature audience, intense gameplay", compat: "Very Good" },
                    { title: "Tomodachi Life", genre: "Life Simulation", appeal: "Casual, social, unique experience", compat: "Excellent" },
                  ].map((row) => (
                    <tr key={row.title} className="border-b border-gray-800 hover:bg-gray-800/40">
                      <td className="p-3 border border-gray-700 font-semibold text-white">{row.title}</td>
                      <td className="p-3 border border-gray-700 text-gray-400">{row.genre}</td>
                      <td className="p-3 border border-gray-700 text-gray-300">{row.appeal}</td>
                      <td className="p-3 border border-gray-700">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${row.compat === "Excellent" ? "bg-green-900/40 text-green-400" : "bg-blue-900/40 text-blue-400"}`}>
                          {row.compat}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting">
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Troubleshooting</h2>
            <div className="space-y-4">
              {[
                { issue: "Shader Stutter", desc: "Brief freezes or slowdowns when new visual effects appear", fix: "Enable Asynchronous Shader Compilation in the graphics settings. This compiles shaders in the background, preventing in-game interruptions." },
                { issue: "Encrypted ROMs Error", desc: '"The game you are trying to load is encrypted."', fix: "Ensure your aes_keys.txt file is correctly placed in the sysdata folder and contains valid AES keys. Alternatively, use decrypted ROMs in .cia format." },
                { issue: "Double Input Bug", desc: "Frontend or system sending duplicate input signals to the emulator", fix: "This is often a frontend-specific issue. Consult your frontend's documentation for input configuration. Try adjusting controller polling rates or using specific input wrappers." },
                { issue: "Game Crashes / Freezes", desc: "Emulator unexpectedly closes or becomes unresponsive", fix: "Check game compatibility on the Lime3DS compatibility list. Ensure your emulator is up-to-date. Try disabling specific graphics enhancements or reverting to default settings." },
                { issue: "Black Screen on Launch", desc: "Game launches but displays nothing", fix: "Verify system files (sysdata) are correctly placed. Try switching between Vulkan and OpenGL backends. Check that your GPU drivers are current." },
                { issue: "Touch Screen Not Working", desc: "Bottom screen touch input unresponsive", fix: "Ensure your trackball or secondary input device is mapped to the touch screen in Controls settings. Toggle screen layout with F9 to bring the bottom screen into focus." },
              ].map(({ issue, desc, fix }) => (
                <div key={issue} className="bg-gray-900 border border-gray-800 rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <span className="text-red-400 text-lg mt-0.5">⚠</span>
                    <div>
                      <h4 className="font-bold text-white mb-1">{issue}</h4>
                      <p className="text-gray-500 text-sm mb-2 italic">{desc}</p>
                      <p className="text-gray-300 text-sm"><strong className="text-green-400">Fix:</strong> {fix}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Legal */}
          <section id="legal">
            <h2 className="text-2xl font-bold text-white mb-4 pb-2 border-b border-gray-800">Legal & Compliance</h2>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
              <p className="text-gray-300 leading-relaxed">
                Lime3DS is free, open-source software distributed under the GNU General Public License. The emulator itself is completely legal to download and use.
              </p>
              <p className="text-gray-300 leading-relaxed">
                <strong className="text-white">System files (BIOS, firmware, AES keys):</strong> These are copyrighted by Nintendo and must be legally obtained by dumping them from a Nintendo 3DS console you own. Downloading these files from the internet is illegal regardless of whether you own the hardware.
              </p>
              <p className="text-gray-300 leading-relaxed">
                <strong className="text-white">Game ROMs:</strong> You may only legally play ROMs of games you own. This guide does not link to or endorse any ROM distribution sites.
              </p>
              <div className="bg-blue-900/20 border border-blue-700/40 rounded-lg p-4">
                <p className="text-blue-300 text-sm font-semibold mb-1">Note on Citra Shutdown</p>
                <p className="text-gray-400 text-sm">The original Citra project was discontinued in early 2024 following a partnership announcement with Yuzu that raised legal concerns. Lime3DS is an independent community fork that continues development separately and is not associated with the circumstances that led to Citra's shutdown.</p>
              </div>
            </div>
          </section>

          {/* Cross-Guide Links */}
          <section>
            <h2 className="text-2xl font-bold text-white mb-6 pb-2 border-b border-gray-800">Explore More Emulator Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: "Cemu (Wii U)", path: "/emulation-guides/cemu", desc: "Breath of the Wild, Mario Kart 8, Splatoon", color: "teal" },
                { name: "Dolphin (GameCube / Wii)", path: "/emulation-guides/dolphin", desc: "Super Smash Bros. Melee, Mario Galaxy, Metroid Prime", color: "blue" },
                { name: "RetroArch", path: "/emulation-guides/retroarch", desc: "Multi-system frontend covering 100+ consoles", color: "purple" },
                { name: "MAME", path: "/emulation-guides/mame", desc: "Classic arcade hardware emulation", color: "yellow" },
                { name: "Flycast (Dreamcast)", path: "/emulation-guides/flycast", desc: "Dreamcast, NAOMI, Atomiswave arcade boards", color: "green" },
                { name: "PPSSPP (PSP)", path: "/emulation-guides/ppsspp", desc: "God of War, Monster Hunter, Gran Turismo", color: "orange" },
              ].map(({ name, path, desc, color }) => (
                <Link key={name} href={path} className={`block bg-gray-900 border border-gray-800 hover:border-${color}-700/50 rounded-xl p-4 transition-all hover:bg-gray-800/60 group`}>
                  <h4 className={`font-bold text-white group-hover:text-${color}-400 transition-colors mb-1`}>{name}</h4>
                  <p className="text-gray-500 text-xs">{desc}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* Back to Top */}
          <div className="flex justify-center pt-4">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-6 py-3 bg-green-600 hover:bg-green-500 text-white font-semibold rounded-xl transition-colors"
            >
              ↑ Back to Top
            </button>
          </div>
        </article>
      </div>

      {/* JSON-LD Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": "Citra / Lime3DS: The Ultimate Nintendo 3DS Emulation Guide for Arcade Cabinets",
        "description": "Complete setup guide for Lime3DS (Citra successor) on arcade cabinets — dual-screen layouts, Vulkan optimization, HD textures, multiplayer, kiosk mode, and troubleshooting.",
        "author": { "@type": "Organization", "name": "G&G Arcade" },
        "publisher": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
        "mainEntityOfPage": "https://ggarcadeai.com/emulation-guides/citra",
        "keywords": ["Lime3DS", "Citra", "Nintendo 3DS emulator", "3DS arcade cabinet", "Lime3DS setup guide", "Citra successor", "3DS emulation 2024"],
      })}} />
    </div>
  );
}
