import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, ChevronRight, Home, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";

const sections = [
  { id: "what-is-fbneo", title: "What Is FinalBurn Neo?" },
  { id: "fbneo-vs-mame", title: "FBNeo vs. MAME" },
  { id: "installation", title: "Installation & Setup" },
  { id: "rom-sets", title: "ROM Sets & 1G1R" },
  { id: "controller-mapping", title: "Controller Mapping" },
  { id: "video-settings", title: "Video & CRT Settings" },
  { id: "launchbox", title: "LaunchBox Integration" },
  { id: "neogeo-bios", title: "Neo Geo BIOS Setup" },
  { id: "troubleshooting", title: "Troubleshooting" },
  { id: "legal", title: "Legal & Compliance" },
];

export default function FBNeoGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    document.title = "FinalBurn Neo (FBNeo) Setup Guide 2026 | G&G Arcade";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Complete FinalBurn Neo (FBNeo) setup guide for arcade cabinets. Covers CPS1/2/3, Neo Geo, Capcom classics, ROM sets, controller mapping, LaunchBox integration, and CRT shaders.");
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    canonical.setAttribute("href", "https://ggarcadeai.com/emulation-guides/fbneo");
    document.head.appendChild(canonical);

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "FinalBurn Neo (FBNeo) Setup Guide 2026",
      "description": "Complete FinalBurn Neo setup guide for arcade cabinet builders covering CPS1/2/3, Neo Geo, controller mapping, and LaunchBox integration.",
      "author": { "@type": "Organization", "name": "G&G Arcade" },
      "publisher": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
      "dateModified": "2026-03-01",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ggarcadeai.com" },
          { "@type": "ListItem", "position": 2, "name": "Emulation Guides", "item": "https://ggarcadeai.com/emulation-guides" },
          { "@type": "ListItem", "position": 3, "name": "FinalBurn Neo", "item": "https://ggarcadeai.com/emulation-guides/fbneo" },
        ]
      }
    });
    document.head.appendChild(schema);
    return () => { document.head.removeChild(schema); };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }); },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach(s => { const el = document.getElementById(s.id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, []);

  const filteredSections = sections.filter(s =>
    s.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <ReadingProgressBar />
      <Navigation />

      {/* JSON-LD BreadcrumbList */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ggarcadeai.com" },
          { "@type": "ListItem", "position": 2, "name": "Emulation Guides", "item": "https://ggarcadeai.com/emulation-guides" },
          { "@type": "ListItem", "position": 3, "name": "FinalBurn Neo", "item": "https://ggarcadeai.com/emulation-guides/fbneo" },
        ]
      })}} />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-red-950 to-black border-b border-red-900/40 pt-16">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #ef4444 0%, transparent 50%), radial-gradient(circle at 80% 20%, #f97316 0%, transparent 40%)" }} />
        <div className="relative max-w-6xl mx-auto px-4 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/"><Home className="w-4 h-4" /></Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/emulation-guides" className="hover:text-white transition-colors">Emulation Guides</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-red-400">FinalBurn Neo</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            <div className="w-24 h-24 flex items-center justify-center flex-shrink-0">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/fbneo-logo_1883ff30.png"
                alt="FinalBurn Neo logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-red-600/20 border border-red-500/40 rounded-full text-red-300 text-xs font-semibold uppercase tracking-wider">Arcade Emulator</span>
                <span className="px-3 py-1 bg-orange-600/20 border border-orange-500/40 rounded-full text-orange-300 text-xs font-semibold uppercase tracking-wider">Standalone</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">FinalBurn Neo</h1>
              <p className="text-xl text-gray-300">The definitive emulator for CPS1/2/3, Neo Geo, and Capcom arcade classics.</p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Platform", value: "Arcade / Neo Geo" },
              { label: "Version", value: "FBNeo 1.0.0.03+" },
              { label: "ROM Set", value: "FBNeo DAT (1G1R)" },
              { label: "Input", value: "DirectInput / XInput" },
              { label: "Frontend", value: "LaunchBox / BigBox" },
              { label: "OS", value: "Windows 10/11 64-bit" },
              { label: "Best For", value: "Fighting / Beat-em-up" },
              { label: "Kiosk Mode", value: "Via LaunchBox BigBox" },
            ].map(f => (
              <div key={f.label} className="bg-gradient-to-br from-red-900/40 to-black border border-red-700/40 rounded-xl p-4 text-center">
                <div className="text-xs text-red-400 uppercase tracking-wider mb-1">{f.label}</div>
                <div className="text-sm font-semibold text-white">{f.value}</div>
              </div>
            ))}
          </div>

          {/* Search */}
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search this guide..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-800/60 border-red-700/40 text-white placeholder-gray-400 focus:border-red-500"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar TOC */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 bg-gray-900/60 border border-red-900/30 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-red-400 uppercase tracking-wider mb-4">Contents</h3>
            <nav className="space-y-1">
              {filteredSections.map(s => (
                <a key={s.id} href={`#${s.id}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === s.id ? "bg-red-600/20 text-red-300 font-medium" : "text-gray-400 hover:text-white hover:bg-gray-800/60"}`}>
                  {s.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 pt-4 border-t border-gray-800">
              <Link href="/emulation-guides">
                <Button variant="outline" size="sm" className="w-full border-red-700/40 text-red-400 hover:bg-red-900/20">
                  <ArrowLeft className="w-3 h-3 mr-2" /> All Guides
                </Button>
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-16">

          {/* What Is FBNeo */}
          <section id="what-is-fbneo">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">What Is FinalBurn Neo?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              <strong className="text-white">FinalBurn Neo (FBNeo)</strong> is the most accurate and actively maintained arcade emulator for Capcom, SNK, and Sega arcade hardware. It is the direct successor to FinalBurn Alpha (FBA) and has become the gold standard for fighting game and beat-em-up emulation — covering <strong className="text-white">CPS-1, CPS-2, CPS-3</strong> (Street Fighter, Darkstalkers, Dungeons & Dragons), <strong className="text-white">Neo Geo MVS/AES</strong> (King of Fighters, Metal Slug, Samurai Shodown), and dozens of other arcade boards.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              Unlike MAME, which prioritizes documentation and accuracy across thousands of systems, FBNeo is laser-focused on playability. It runs faster on modest hardware, has tighter input latency, and is the preferred choice for competitive and cabinet builds where frame-perfect timing matters.
            </p>
            <div className="bg-red-950/30 border border-red-700/40 rounded-xl p-5 mb-6">
              <h3 className="text-red-300 font-bold mb-2">💡 If You Only Remember One Thing</h3>
              <p className="text-gray-300 text-sm">FBNeo uses its <strong className="text-white">own ROM set</strong> — not MAME ROMs. If you try to load a MAME ROM set in FBNeo, most games will fail to load. Always use a ROM set matched to the FBNeo DAT file.</p>
            </div>

            {/* Video 1 */}
            <div className="rounded-2xl overflow-hidden border border-red-900/40 mb-4">
              <div className="aspect-video">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/--DecPwkaIw" title="FinalBurn Neo Full PC Setup Guide" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
              <div className="bg-gray-900/80 px-4 py-3">
                <p className="text-sm text-gray-300"><span className="text-red-400 font-semibold">Video:</span> FinalBurn Neo Full PC Setup Guide — Standalone installation, ROM loading, and first-run configuration.</p>
              </div>
            </div>
          </section>

          {/* FBNeo vs MAME */}
          <section id="fbneo-vs-mame">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">FBNeo vs. MAME: Which Should You Use?</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Both FBNeo and MAME can run many of the same arcade titles, but they serve different purposes. For an arcade cabinet build focused on fighting games and Capcom/SNK classics, FBNeo is almost always the better choice.
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-red-900/40">
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">Feature</th>
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">FBNeo</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold">MAME</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {[
                    ["Primary Focus", "Playability & accuracy for popular arcade boards", "Documentation & preservation of all arcade hardware"],
                    ["Input Latency", "Lower — optimized for competitive play", "Higher — accuracy-first design"],
                    ["CPS-1/2/3 Support", "Excellent — primary target hardware", "Good — but FBNeo is more optimized"],
                    ["Neo Geo Support", "Excellent — MVS, AES, CD all supported", "Good — but FBNeo has better compatibility"],
                    ["ROM Set", "FBNeo-specific DAT required", "MAME-specific DAT required"],
                    ["Hardware Requirements", "Lower — runs well on modest PCs", "Higher for accurate emulation"],
                    ["Active Development", "Yes — frequent updates", "Yes — frequent updates"],
                    ["Best Use Case", "Fighting game / beat-em-up cabinets", "Comprehensive arcade preservation"],
                  ].map(([f, fb, m]) => (
                    <tr key={f} className="hover:bg-gray-800/20">
                      <td className="py-3 px-4 text-gray-300 font-medium">{f}</td>
                      <td className="py-3 px-4 text-green-400">{fb}</td>
                      <td className="py-3 px-4 text-gray-400">{m}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
              <p className="text-gray-300 text-sm"><strong className="text-white">Recommendation for arcade cabinet builds:</strong> Use FBNeo for your fighting game and Capcom/SNK library. Use MAME Standalone for everything else — obscure hardware, lightgun games, and titles not covered by FBNeo. Many builders run both side-by-side in LaunchBox with different platform entries.</p>
            </div>
          </section>

          {/* Installation */}
          <section id="installation">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Installation & Setup</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              FBNeo is a standalone Windows application. The setup is straightforward — no installer required, making it ideal for portable cabinet builds.
            </p>

            <h3 className="text-xl font-bold text-red-300 mb-4">Phase A: Download & Extract</h3>
            <ol className="space-y-3 mb-6">
              {[
                { step: "1", text: "Download the latest 64-bit release from the official FinalBurn Neo GitHub repository at github.com/finalburnneo/FBNeo — look for the Assets section under the latest release tag." },
                { step: "2", text: "Extract the ZIP to a dedicated folder. Recommended path: D:\\Emulators\\FBNeo\\ — keeping it on a secondary drive separate from your OS prevents permission issues." },
                { step: "3", text: "Create a roms\\ subfolder inside the FBNeo directory. This is where all your ROM ZIP files will live." },
                { step: "4", text: "On first launch, FBNeo will scan the roms\\ folder and build its game list automatically. This may take 30–60 seconds on first run." },
              ].map(item => (
                <li key={item.step} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-red-600/30 border border-red-500/50 flex items-center justify-center text-red-300 font-bold text-sm flex-shrink-0">{item.step}</span>
                  <p className="text-gray-300 leading-relaxed pt-1">{item.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-red-300 mb-4">Phase B: First-Run Configuration</h3>
            <div className="space-y-4 mb-6">
              {[
                { title: "Video Driver", desc: "Set to DirectX 9 or DirectX 11 for best compatibility. Avoid OpenGL unless you're on a system with driver issues." },
                { title: "Aspect Ratio", desc: "Set to 'Correct aspect ratio' — this preserves the original 4:3 arcade monitor ratio. Do not use 'Stretch to window' for cabinet builds." },
                { title: "Scanlines", desc: "Enable the built-in scanline filter for a CRT-authentic look on LCD panels. Intensity of 25–40% is recommended for cabinet use." },
                { title: "Sound", desc: "Set audio latency to 60ms or lower. Higher values cause noticeable audio lag during gameplay." },
              ].map(item => (
                <div key={item.title} className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                  <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ROM Sets */}
          <section id="rom-sets">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">ROM Sets & 1G1R</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              FBNeo uses its own ROM set format that is <strong className="text-white">not interchangeable with MAME ROMs</strong>. Understanding ROM set management is the single most important skill for maintaining a clean FBNeo library.
            </p>

            <h3 className="text-xl font-bold text-red-300 mb-4">Understanding the FBNeo DAT File</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              A <strong className="text-white">DAT file</strong> is a database that describes exactly which ROM files FBNeo expects — including file names, sizes, and checksums. Tools like <strong className="text-white">ClrMamePro</strong> or <strong className="text-white">RomVault</strong> use the DAT to verify and fix your ROM set. The FBNeo DAT is available directly from the FBNeo GitHub repository under the <code className="bg-gray-800 px-1 rounded text-red-300 text-sm">dats/</code> folder.
            </p>

            <h3 className="text-xl font-bold text-red-300 mb-4">1G1R: One Game, One ROM</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              Arcade ROM sets contain many regional variants of the same game (US, Japan, World, bootleg). A <strong className="text-white">1G1R (One Game, One ROM)</strong> set keeps only the best version of each title — typically the World or US release — eliminating duplicates. For a cabinet build, 1G1R is the recommended approach: it keeps your game list clean and prevents LaunchBox from showing 6 versions of Street Fighter II.
            </p>

            {/* Video 2 */}
            <div className="rounded-2xl overflow-hidden border border-red-900/40 mb-6">
              <div className="aspect-video">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/qwv7d_6ZSFc" title="Final Burn Neo 1G1R Guide" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
              <div className="bg-gray-900/80 px-4 py-3">
                <p className="text-sm text-gray-300"><span className="text-red-400 font-semibold">Video:</span> Final Burn Neo — 1G1R Guide. How to build a clean, deduplicated ROM set using ClrMamePro and the FBNeo DAT file.</p>
              </div>
            </div>

            <div className="bg-red-950/30 border border-red-700/40 rounded-xl p-5">
              <h3 className="text-red-300 font-bold mb-2">⚠️ ROM Compliance Notice</h3>
              <p className="text-gray-300 text-sm">This guide covers ROM set management tools and techniques only. We do not provide, link to, or endorse the download of copyrighted ROM files. You must own the original arcade PCB or licensed media to legally use ROM files.</p>
            </div>
          </section>

          {/* Controller Mapping */}
          <section id="controller-mapping">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Controller Mapping</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              FBNeo has one of the most flexible input systems of any arcade emulator. It supports <strong className="text-white">per-game input remapping</strong>, which is essential for arcade cabinets where button layouts vary between games.
            </p>

            <h3 className="text-xl font-bold text-red-300 mb-4">Global vs. Per-Game Mapping</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-2">Global Mapping</h4>
                <p className="text-gray-400 text-sm">Set via <strong className="text-white">Game &gt; Input &gt; Map Inputs</strong> with no game loaded. Applies to all games as a default. Best for joystick and common button assignments.</p>
              </div>
              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                <h4 className="text-white font-semibold mb-2">Per-Game Mapping</h4>
                <p className="text-gray-400 text-sm">Set via <strong className="text-white">Game &gt; Input &gt; Map Inputs</strong> with a game loaded. Overrides global mapping for that specific game only. Essential for CPS-3 titles with unique button layouts.</p>
              </div>
            </div>

            <h3 className="text-xl font-bold text-red-300 mb-4">Arcade Cabinet Wiring (I-PAC / J-PAC)</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              If your cabinet uses an <strong className="text-white">Ultimarc I-PAC</strong> or <strong className="text-white">J-PAC</strong> encoder, FBNeo sees it as a standard keyboard or DirectInput device. Map your physical buttons to the FBNeo inputs using the per-game mapping system. Key assignments to configure:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-red-900/40">
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">Cabinet Button</th>
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">FBNeo Action</th>
                    <th className="text-left py-3 px-4 text-red-400 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {[
                    ["1P Start", "P1 Start", "Usually mapped to keyboard 1"],
                    ["2P Start", "P2 Start", "Usually mapped to keyboard 2"],
                    ["Coin", "Insert Coin P1", "Map to coin slot switch"],
                    ["Buttons 1–6", "P1 Button 1–6", "Map to your physical layout"],
                    ["Service", "Service Credit", "Hidden operator button"],
                  ].map(([btn, action, note]) => (
                    <tr key={btn} className="hover:bg-gray-800/20">
                      <td className="py-3 px-4 text-white font-medium">{btn}</td>
                      <td className="py-3 px-4 text-red-300">{action}</td>
                      <td className="py-3 px-4 text-gray-400">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Video Settings */}
          <section id="video-settings">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Video & CRT Settings</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              FBNeo's built-in video options are sufficient for most cabinet builds. For advanced CRT shader effects, pairing FBNeo with a shader overlay via ReShade or running it through RetroArch's FBNeo core gives you access to Mega Bezel and other premium CRT pipelines.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              {[
                { title: "Scanlines (Built-in)", desc: "Enable in Video settings. Set intensity to 25–40% for LCD panels. Simulates the horizontal line structure of original CRT monitors." },
                { title: "Aspect Ratio", desc: "Always use 'Correct aspect ratio' for cabinet builds. Original arcade monitors were 4:3 — stretching to 16:9 distorts the gameplay area." },
                { title: "Integer Scaling", desc: "Enable if your monitor resolution is a clean multiple of the game's native resolution (e.g., 4x scale for 240p content on a 1080p display)." },
                { title: "Triple Buffering", desc: "Enable to eliminate screen tearing without VSync input lag. Recommended for all cabinet builds on LCD panels." },
                { title: "Rotation", desc: "FBNeo handles vertical games (Galaga, 1942, DoDonPachi) automatically — it rotates the display to match the original cabinet orientation." },
                { title: "ReShade Integration", desc: "For premium CRT shaders (Royale, Geom), install ReShade into the FBNeo directory. It intercepts the DirectX output and applies GPU-accelerated shader effects." },
              ].map(item => (
                <div key={item.title} className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                  <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* LaunchBox */}
          <section id="launchbox">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">LaunchBox Integration</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              LaunchBox is the recommended frontend for FBNeo on arcade cabinet builds. It handles game metadata, artwork scraping, and BigBox kiosk mode — giving your cabinet a polished, professional interface.
            </p>

            <h3 className="text-xl font-bold text-red-300 mb-4">Adding FBNeo to LaunchBox</h3>
            <ol className="space-y-3 mb-6">
              {[
                { step: "1", text: "In LaunchBox, go to Tools > Manage Emulators > Add. Name it 'FinalBurn Neo' and point the Application Path to your FBNeo executable." },
                { step: "2", text: "Set the Default Command-Line Parameters to: -fullscreen (this launches games directly into fullscreen without the FBNeo GUI)." },
                { step: "3", text: "Import your ROM set via Tools > Import > ROM Files. Set the Platform to 'Arcade' and select your FBNeo roms\\ folder." },
                { step: "4", text: "LaunchBox will scrape metadata and artwork from its database automatically. Arcade games have excellent coverage — expect 90%+ match rates for popular titles." },
                { step: "5", text: "For BigBox kiosk mode, assign your cabinet's Start/Coin buttons to the BigBox navigation keys in the BigBox settings." },
              ].map(item => (
                <li key={item.step} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-red-600/30 border border-red-500/50 flex items-center justify-center text-red-300 font-bold text-sm flex-shrink-0">{item.step}</span>
                  <p className="text-gray-300 leading-relaxed pt-1">{item.text}</p>
                </li>
              ))}
            </ol>

            {/* Video 3 */}
            <div className="rounded-2xl overflow-hidden border border-red-900/40 mb-6">
              <div className="aspect-video">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/2ReiA4a1L5c" title="LaunchBox Tutorial - Final Burn Neo" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
              <div className="bg-gray-900/80 px-4 py-3">
                <p className="text-sm text-gray-300"><span className="text-red-400 font-semibold">Video:</span> LaunchBox Tutorial — Final Burn Neo. Complete walkthrough of importing, scraping, and configuring FBNeo within LaunchBox for a cabinet build.</p>
              </div>
            </div>
          </section>

          {/* Neo Geo BIOS */}
          <section id="neogeo-bios">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Neo Geo BIOS Setup</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Neo Geo games require a BIOS file to run. Unlike most emulators where the BIOS is a separate file, FBNeo treats the Neo Geo BIOS as a ROM — it must be present in your <code className="bg-gray-800 px-1 rounded text-red-300 text-sm">roms/</code> folder as <code className="bg-gray-800 px-1 rounded text-red-300 text-sm">neogeo.zip</code>.
            </p>

            <div className="bg-red-950/30 border border-red-700/40 rounded-xl p-5 mb-6">
              <h3 className="text-red-300 font-bold mb-3">Neo Geo BIOS Modes</h3>
              <div className="space-y-3">
                {[
                  { mode: "MVS (Arcade)", desc: "The default mode. Simulates the original arcade hardware. Shows the operator menu on startup. Recommended for cabinet builds." },
                  { mode: "AES (Home Console)", desc: "Simulates the home console version. No operator menu, slightly different game behavior on some titles." },
                  { mode: "UniBIOS", desc: "A third-party replacement BIOS that adds cheat codes, region switching, and diagnostic tools. Popular for home setups." },
                ].map(item => (
                  <div key={item.mode} className="flex gap-3">
                    <span className="text-red-400 font-bold text-sm w-32 flex-shrink-0 pt-0.5">{item.mode}</span>
                    <p className="text-gray-300 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-gray-400 text-sm">To switch BIOS mode in FBNeo: load any Neo Geo game, then go to <strong className="text-white">Game &gt; Properties</strong> and change the BIOS setting. The change takes effect on the next game load.</p>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Troubleshooting</h2>
            <div className="space-y-4">
              {[
                { problem: "Game shows 'ROM not found' or won't load", cause: "ROM file doesn't match the FBNeo DAT checksum", fix: "Run your ROM set through ClrMamePro with the FBNeo DAT file. MAME ROMs will not work — FBNeo requires its own ROM set." },
                { problem: "Neo Geo games crash on startup", cause: "Missing or incorrect neogeo.zip BIOS file", fix: "Ensure neogeo.zip is in your roms\\ folder and is matched to the FBNeo DAT. The BIOS file must match the exact version FBNeo expects." },
                { problem: "Audio crackle or stuttering", cause: "Audio buffer too small or CPU spike", fix: "Increase audio latency to 80–100ms in Video/Audio settings. Also check that no background processes are competing for CPU time." },
                { problem: "Screen tearing in fullscreen", cause: "VSync not enabled or conflicting GPU settings", fix: "Enable Triple Buffering in FBNeo video settings. If tearing persists, force VSync on in your GPU control panel (NVIDIA/AMD) for the FBNeo executable." },
                { problem: "Input lag on cabinet controls", cause: "VSync or audio buffer adding latency", fix: "Disable VSync and use Triple Buffering instead. Set audio latency to 40–60ms. FBNeo is designed for low-latency input — most lag comes from VSync or audio buffering." },
                { problem: "CPS-3 games (Street Fighter III) won't load", cause: "CPS-3 requires a CD image in addition to the ROM", fix: "CPS-3 titles need both the ROM zip and the corresponding CD image file. Ensure both are present and correctly named per the FBNeo DAT." },
              ].map(item => (
                <div key={item.problem} className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                  <h4 className="text-white font-semibold mb-1">{item.problem}</h4>
                  <p className="text-gray-500 text-xs mb-2">Cause: {item.cause}</p>
                  <p className="text-gray-300 text-sm"><span className="text-green-400 font-semibold">Fix:</span> {item.fix}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Legal */}
          <section id="legal">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-red-900/40">Legal & Compliance</h2>
            <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-6">
              <p className="text-gray-300 leading-relaxed mb-4">
                FinalBurn Neo is free, open-source software distributed under the Non-Commercial License. The emulator itself is completely legal to download and use.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                ROM files are a separate matter. Arcade ROM files are copyrighted by their respective publishers (Capcom, SNK, Sega, etc.). To legally use ROM files, you must own the original arcade PCB or have obtained a license from the copyright holder. This guide covers configuration and setup only.
              </p>
              <p className="text-gray-400 text-sm">G&G Arcade does not provide, link to, or endorse the download of copyrighted ROM files or BIOS files.</p>
            </div>
          </section>

          {/* Back to guides */}
          <div className="pt-8 border-t border-gray-800">
            <Link href="/emulation-guides">
              <Button variant="outline" className="border-red-700/40 text-red-400 hover:bg-red-900/20">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Emulation Guides
              </Button>
            </Link>
          </div>

        </main>
      </div>
    </div>
  );
}
