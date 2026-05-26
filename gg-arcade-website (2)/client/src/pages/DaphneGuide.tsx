import ReadingProgressBar from "@/components/ReadingProgressBar";
import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Search, ChevronRight, Home, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";

const sections = [
  { id: "conceptual-orientation", title: "Video vs. Logic Architecture" },
  { id: "abc-setup", title: "The ABC Setup Workflow" },
  { id: "framefile-protocol", title: "Framefile Protocol" },
  { id: "launch-automation", title: "Launch & Automation" },
  { id: "novice-veteran", title: "Novice vs. Veteran Tier" },
  { id: "launchbox", title: "LaunchBox Integration" },
  { id: "troubleshooting", title: "Troubleshooting" },
  { id: "legal", title: "Legal & Compliance" },
];

export default function DaphneGuide() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    document.title = "Daphne & Hypseus Singe Laserdisc Emulator Guide 2026 | G&G Arcade";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Complete Daphne and Hypseus Singe setup guide for Laserdisc arcade games. Covers Dragon's Lair, Space Ace, framefile setup, LaunchBox integration, and Singe 2.0 fan games.");
    const canonical = document.querySelector('link[rel="canonical"]') || document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    canonical.setAttribute("href", "https://ggarcadeai.com/emulation-guides/daphne-hypseus");
    document.head.appendChild(canonical);

    const schema = document.createElement("script");
    schema.type = "application/ld+json";
    schema.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Daphne & Hypseus Singe Laserdisc Emulator Guide 2026",
      "description": "Complete Hypseus Singe setup guide for Laserdisc arcade games including Dragon's Lair, Space Ace, framefile configuration, and LaunchBox integration.",
      "author": { "@type": "Organization", "name": "G&G Arcade" },
      "publisher": { "@type": "Organization", "name": "G&G Arcade", "url": "https://ggarcadeai.com" },
      "dateModified": "2026-03-01",
      "breadcrumb": {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://ggarcadeai.com" },
          { "@type": "ListItem", "position": 2, "name": "Emulation Guides", "item": "https://ggarcadeai.com/emulation-guides" },
          { "@type": "ListItem", "position": 3, "name": "Daphne / Hypseus Singe", "item": "https://ggarcadeai.com/emulation-guides/daphne-hypseus" },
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
          { "@type": "ListItem", "position": 3, "name": "Daphne / Hypseus Singe", "item": "https://ggarcadeai.com/emulation-guides/daphne-hypseus" },
        ]
      })}} />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-amber-950 to-black border-b border-amber-900/40 pt-16">
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: "radial-gradient(circle at 20% 50%, #d97706 0%, transparent 50%), radial-gradient(circle at 80% 20%, #b45309 0%, transparent 40%)" }} />
        <div className="relative max-w-6xl mx-auto px-4 py-16">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-400 mb-6">
            <Link href="/"><Home className="w-4 h-4" /></Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/emulation-guides" className="hover:text-white transition-colors">Emulation Guides</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-amber-400">Daphne / Hypseus Singe</span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-600 to-orange-800 flex items-center justify-center text-3xl font-black text-white shadow-lg shadow-amber-900/50 flex-shrink-0">
              LD
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="px-3 py-1 bg-amber-600/20 border border-amber-500/40 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-wider">Laserdisc Arcade</span>
                <span className="px-3 py-1 bg-orange-600/20 border border-orange-500/40 rounded-full text-orange-300 text-xs font-semibold uppercase tracking-wider">Standalone</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white mb-2">Daphne & Hypseus Singe</h1>
              <p className="text-xl text-gray-300">The ultimate guide to Laserdisc arcade emulation — Dragon's Lair, Space Ace, and beyond.</p>
            </div>
          </div>

          {/* Quick Facts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Titles Supported", value: "98%+ Laserdisc" },
              { label: "Core", value: "SDL2 / 64-bit" },
              { label: "Singe 2.0", value: "Fan HD Games" },
              { label: "Framefiles", value: "Required" },
              { label: "Platform", value: "Laserdisc Arcade" },
              { label: "OS", value: "Windows 10/11 64-bit" },
              { label: "Frontend", value: "LaunchBox / BigBox" },
              { label: "Key Game", value: "Dragon's Lair" },
            ].map(f => (
              <div key={f.label} className="bg-gradient-to-br from-amber-900/40 to-black border border-amber-700/40 rounded-xl p-4 text-center">
                <div className="text-xs text-amber-400 uppercase tracking-wider mb-1">{f.label}</div>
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
              className="pl-10 bg-gray-800/60 border-amber-700/40 text-white placeholder-gray-400 focus:border-amber-500"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-8">
        {/* Sidebar TOC */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="sticky top-24 bg-gray-900/60 border border-amber-900/30 rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-amber-400 uppercase tracking-wider mb-4">Contents</h3>
            <nav className="space-y-1">
              {filteredSections.map(s => (
                <a key={s.id} href={`#${s.id}`}
                  className={`block px-3 py-2 rounded-lg text-sm transition-colors ${activeSection === s.id ? "bg-amber-600/20 text-amber-300 font-medium" : "text-gray-400 hover:text-white hover:bg-gray-800/60"}`}>
                  {s.title}
                </a>
              ))}
            </nav>
            <div className="mt-6 pt-4 border-t border-gray-800">
              <Link href="/emulation-guides">
                <Button variant="outline" size="sm" className="w-full border-amber-700/40 text-amber-400 hover:bg-amber-900/20">
                  <ArrowLeft className="w-3 h-3 mr-2" /> All Guides
                </Button>
              </Link>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0 space-y-16">

          {/* Intro */}
          <section>
            <p className="text-gray-300 leading-relaxed mb-4 text-lg">
              Laserdisc games like <em>Dragon's Lair</em>, <em>Space Ace</em>, and <em>Cliff Hanger</em> are the "interactive movies" of the arcade world. Unlike traditional emulators that process sprites and tiles, Laserdisc emulators are <strong className="text-white">high-performance video players that branch based on your inputs</strong>.
            </p>
            <p className="text-gray-300 leading-relaxed mb-6">
              This guide focuses on <strong className="text-white">Hypseus Singe</strong>, the modern SDL2-based successor to the original Daphne. It is faster, more compatible, and the only version worth using for a 2026 arcade cabinet build.
            </p>

            {/* Video 1 */}
            <div className="rounded-2xl overflow-hidden border border-amber-900/40 mb-4">
              <div className="aspect-video">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/KSav9xYIsi8" title="Hypseus Singe Emulator Setup Guide" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
              <div className="bg-gray-900/80 px-4 py-3">
                <p className="text-sm text-gray-300"><span className="text-amber-400 font-semibold">Video:</span> Hypseus Singe Emulator Setup Guide — Complete visual walkthrough of the modern SDL2 setup, covering the transition from the old DaphneLoader to the new command-line standard.</p>
              </div>
            </div>
          </section>

          {/* Conceptual Orientation */}
          <section id="conceptual-orientation">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">Video vs. Logic: The Two-Component Architecture</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              To troubleshoot Laserdisc emulation, you must understand the two distinct components required for every game. This is fundamentally different from every other emulator on this site.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-amber-950/30 border border-amber-700/40 rounded-xl p-5">
                <h3 className="text-amber-300 font-bold text-lg mb-3">1. The ROM (The Brain)</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  The ROM contains the game's program code — the logic that tells the hardware when to play a specific video clip, when to check for input, and how to track your score.
                </p>
                <div className="space-y-2">
                  <div className="flex gap-2 text-sm">
                    <span className="text-amber-400 font-semibold w-20 flex-shrink-0">Location:</span>
                    <span className="text-gray-300"><code className="bg-gray-800 px-1 rounded text-amber-300">roms/</code> folder</span>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <span className="text-amber-400 font-semibold w-20 flex-shrink-0">Format:</span>
                    <span className="text-gray-300">Small <code className="bg-gray-800 px-1 rounded text-amber-300">.zip</code> file (e.g., <code className="bg-gray-800 px-1 rounded text-amber-300">lair.zip</code>)</span>
                  </div>
                </div>
              </div>

              <div className="bg-orange-950/30 border border-orange-700/40 rounded-xl p-5">
                <h3 className="text-orange-300 font-bold text-lg mb-3">2. The Video Assets (The Eyes)</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  The video assets are the actual cartoon or live-action footage. Because these files are massive, they are stored as raw video and audio files.
                </p>
                <div className="space-y-2">
                  <div className="flex gap-2 text-sm">
                    <span className="text-orange-400 font-semibold w-20 flex-shrink-0">Location:</span>
                    <span className="text-gray-300"><code className="bg-gray-800 px-1 rounded text-orange-300">vldp/</code> or <code className="bg-gray-800 px-1 rounded text-orange-300">data/</code> folder</span>
                  </div>
                  <div className="flex gap-2 text-sm">
                    <span className="text-orange-400 font-semibold w-20 flex-shrink-0">Format:</span>
                    <span className="text-gray-300">Large <code className="bg-gray-800 px-1 rounded text-orange-300">.m2v</code> + <code className="bg-gray-800 px-1 rounded text-orange-300">.ogg</code>/<code className="bg-gray-800 px-1 rounded text-orange-300">.wav</code> + Framefile</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-950/30 border border-amber-700/40 rounded-xl p-5">
              <h3 className="text-amber-300 font-bold mb-2">💡 If You Only Remember One Thing</h3>
              <p className="text-gray-300 text-sm">The <strong className="text-white">Framefile</strong> is the bridge. It is a simple text file that tells the emulator exactly where your video files are located on your hard drive. If your framefile path is wrong, the game will crash instantly with a "File Not Found" error.</p>
            </div>
          </section>

          {/* ABC Setup */}
          <section id="abc-setup">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">The ABC Setup Workflow</h2>

            <h3 className="text-xl font-bold text-amber-300 mb-4">Phase A: Foundation & Portable Mode</h3>
            <ol className="space-y-3 mb-8">
              {[
                { step: "1", text: "Download: Get the latest 64-bit release of Hypseus Singe from the official GitHub repository at github.com/DirtBagXon/hypseus-singe." },
                { step: "2", text: "Portable Mode: Like all G&G Arcade recommendations, keep it self-contained. Extract the folder to D:\\Emulators\\Hypseus\\ — this prevents Windows permission issues and makes the installation easy to back up." },
                { step: "3", text: "Directory Structure: Ensure you have these subfolders inside the Hypseus directory: roms/ (for the .zip logic files) and vldp/ (for the game video folders)." },
              ].map(item => (
                <li key={item.step} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-amber-600/30 border border-amber-500/50 flex items-center justify-center text-amber-300 font-bold text-sm flex-shrink-0">{item.step}</span>
                  <p className="text-gray-300 leading-relaxed pt-1">{item.text}</p>
                </li>
              ))}
            </ol>

            <h3 className="text-xl font-bold text-amber-300 mb-4" id="framefile-protocol">Phase B: The Framefile Protocol</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              The most common mistake is a broken framefile. Open your <code className="bg-gray-800 px-1 rounded text-amber-300">.txt</code> framefile (e.g., <code className="bg-gray-800 px-1 rounded text-amber-300">lair.txt</code>) and ensure it follows this exact structure:
            </p>
            <div className="bg-gray-900 border border-amber-900/40 rounded-xl p-5 mb-4 font-mono text-sm">
              <div className="text-amber-400 mb-1"># lair.txt — example framefile</div>
              <div className="text-white">.</div>
              <div className="text-white">151 lair.m2v</div>
            </div>
            <div className="space-y-3 mb-6">
              {[
                { code: ".", desc: "The first line tells the emulator the video is in the same folder as the text file. If your video is in a subfolder, replace . with the relative path." },
                { code: "151", desc: "The frame offset — do not change this unless you are an expert. It is specific to each game's video encoding." },
                { code: "lair.m2v", desc: "The exact filename of your video file. This must match precisely — including capitalization on case-sensitive systems." },
              ].map(item => (
                <div key={item.code} className="flex gap-4 bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                  <code className="text-amber-300 font-mono text-sm w-16 flex-shrink-0 pt-0.5">{item.code}</code>
                  <p className="text-gray-300 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Video 2 */}
            <div className="rounded-2xl overflow-hidden border border-amber-900/40 mb-6">
              <div className="aspect-video">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/FeyTUFuIY8w" title="How to Use Frame Files in Daphne/Hypseus" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
              <div className="bg-gray-900/80 px-4 py-3">
                <p className="text-sm text-gray-300"><span className="text-amber-400 font-semibold">Video:</span> How to Use Frame Files in Daphne/Hypseus — A deep dive into editing .txt framefiles and resolving the "Missing Video" black screen issue.</p>
              </div>
            </div>
          </section>

          {/* Launch & Automation */}
          <section id="launch-automation">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">Phase C: Launch & Automation</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              For an arcade cabinet, you want to skip the GUI and launch directly from your frontend (LaunchBox/BigBox). Use the following command-line arguments:
            </p>
            <div className="bg-gray-900 border border-amber-900/40 rounded-xl p-5 mb-6 font-mono text-sm overflow-x-auto">
              <span className="text-amber-300">hypseus.exe</span>{" "}
              <span className="text-green-300">&lt;game_id&gt;</span>{" "}
              <span className="text-blue-300">vldp</span>{" "}
              <span className="text-white">-framefile</span>{" "}
              <span className="text-green-300">&lt;path_to_txt&gt;</span>{" "}
              <span className="text-white">-fullscreen -no60hz</span>
            </div>
            <div className="space-y-3 mb-6">
              {[
                { param: "<game_id>", desc: "The short name for the game. Examples: lair (Dragon's Lair), sa (Space Ace), ace (Cliff Hanger). The full list is in the Hypseus documentation." },
                { param: "-framefile <path>", desc: "The full path to your .txt framefile. Example: -framefile D:\\Hypseus\\vldp\\lair\\lair.txt" },
                { param: "-fullscreen", desc: "Launches directly into fullscreen. Essential for cabinet builds — omit this only for desktop testing." },
                { param: "-no60hz", desc: "Critical for modern monitors. Prevents stuttering in 24fps Laserdisc video on 60Hz displays. Always include this flag." },
              ].map(item => (
                <div key={item.param} className="flex gap-4 bg-gray-900/60 border border-gray-700/40 rounded-xl p-4">
                  <code className="text-amber-300 font-mono text-xs w-36 flex-shrink-0 pt-0.5 break-all">{item.param}</code>
                  <p className="text-gray-300 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold text-amber-300 mb-4">Common Game IDs</h3>
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-amber-900/40">
                    <th className="text-left py-3 px-4 text-amber-400 font-semibold">Game</th>
                    <th className="text-left py-3 px-4 text-amber-400 font-semibold">Game ID</th>
                    <th className="text-left py-3 px-4 text-amber-400 font-semibold">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {[
                    ["Dragon's Lair", "lair", "The most popular Laserdisc game"],
                    ["Dragon's Lair II", "lair2", "Sequel with improved animation"],
                    ["Space Ace", "sa", "Don Bluth's follow-up to Dragon's Lair"],
                    ["Cliff Hanger", "cliff", "Lupin III footage — rare and sought-after"],
                    ["Astron Belt", "astron", "Early Sega Laserdisc shooter"],
                    ["Galaxy Ranger", "galaxyr", "Space shooter variant"],
                  ].map(([game, id, note]) => (
                    <tr key={game} className="hover:bg-gray-800/20">
                      <td className="py-3 px-4 text-white font-medium">{game}</td>
                      <td className="py-3 px-4"><code className="bg-gray-800 px-2 py-0.5 rounded text-amber-300 text-xs">{id}</code></td>
                      <td className="py-3 px-4 text-gray-400">{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Novice vs Veteran */}
          <section id="novice-veteran">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">Novice vs. Veteran Tier</h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                <h3 className="text-white font-bold text-lg mb-3">🟢 For the Novice: The "Black Screen" Check</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  If the game starts but the screen is black, 99% of the time your <strong className="text-white">ROM version</strong> doesn't match your <strong className="text-white">Video version</strong>.
                </p>
                <div className="bg-green-950/30 border border-green-700/40 rounded-lg p-3">
                  <p className="text-green-300 text-sm font-semibold mb-1">Fix:</p>
                  <p className="text-gray-300 text-sm">Ensure your ROM is from a "Daphne-compatible" set. MAME ROMs often do not work with Hypseus/Daphne logic — they use different program code even for the same game.</p>
                </div>
              </div>

              <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
                <h3 className="text-white font-bold text-lg mb-3">🔴 For the Veteran: Singe 2.0 Integration</h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  Hypseus Singe allows you to run fan-made HD games and VHS-era classics like <em>Time Traveler</em>.
                </p>
                <div className="bg-amber-950/30 border border-amber-700/40 rounded-lg p-3">
                  <p className="text-amber-300 text-sm font-semibold mb-1">The Edge Case:</p>
                  <p className="text-gray-300 text-sm">Singe games use <code className="bg-gray-800 px-1 rounded text-amber-300">.lua</code> scripts instead of ROMs. Use the <code className="bg-gray-800 px-1 rounded text-amber-300">-retropath</code> argument to ensure high-definition video assets don't overflow the memory buffer on older hardware.</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-5">
              <h3 className="text-white font-bold text-lg mb-3">🎬 For the Veteran: Score Overlay Customization</h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">
                Original Laserdisc players had "Search" screens that appeared while the disc sought to a new chapter. Hypseus can hide these using the <code className="bg-gray-800 px-1 rounded text-amber-300">-blank_searches</code> flag, providing a seamless "movie" experience that was impossible on 1983 hardware.
              </p>
              <p className="text-gray-400 text-sm">Add <code className="bg-gray-800 px-1 rounded text-amber-300">-blank_searches</code> to your launch command to enable this. It is highly recommended for cabinet builds where you want the cleanest possible presentation.</p>
            </div>
          </section>

          {/* LaunchBox */}
          <section id="launchbox">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">LaunchBox Integration</h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              Setting up Laserdisc games in LaunchBox requires a slightly different approach than standard emulators because of the command-line launch system. Once configured, it works seamlessly in BigBox kiosk mode.
            </p>
            <ol className="space-y-3 mb-6">
              {[
                { step: "1", text: "In LaunchBox, go to Tools > Manage Emulators > Add. Name it 'Hypseus Singe' and point the Application Path to hypseus.exe." },
                { step: "2", text: "Leave the Default Command-Line Parameters blank — you will set per-game parameters for each Laserdisc title since each game has a unique game ID and framefile path." },
                { step: "3", text: "Add each Laserdisc game manually via Games > Add Game. Set the Platform to 'Daphne' and the Emulator to 'Hypseus Singe'." },
                { step: "4", text: "For each game, go to Edit Game > Emulation and set the Command-Line Parameters to the full launch string: lair vldp -framefile D:\\Hypseus\\vldp\\lair\\lair.txt -fullscreen -no60hz" },
                { step: "5", text: "LaunchBox has artwork and metadata for Dragon's Lair, Space Ace, and other major Laserdisc titles. Use the scrape function to pull box art and screenshots automatically." },
              ].map(item => (
                <li key={item.step} className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-amber-600/30 border border-amber-500/50 flex items-center justify-center text-amber-300 font-bold text-sm flex-shrink-0">{item.step}</span>
                  <p className="text-gray-300 leading-relaxed pt-1">{item.text}</p>
                </li>
              ))}
            </ol>

            {/* Video 3 */}
            <div className="rounded-2xl overflow-hidden border border-amber-900/40">
              <div className="aspect-video">
                <iframe className="w-full h-full" src="https://www.youtube.com/embed/6juFeBGH8vc" title="Setting up Daphne in LaunchBox/Big Box" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
              <div className="bg-gray-900/80 px-4 py-3">
                <p className="text-sm text-gray-300"><span className="text-amber-400 font-semibold">Video:</span> Setting up Daphne in LaunchBox/Big Box — The definitive guide for integrating Laserdisc games into your cabinet's frontend for a seamless experience.</p>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section id="troubleshooting">
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">Troubleshooting</h2>
            <div className="space-y-4">
              {[
                { problem: "Game crashes immediately with 'File Not Found'", cause: "Framefile path is incorrect", fix: "Open your .txt framefile and verify the path on the first line. The . means 'same folder as this file'. If your video is elsewhere, use the full path. Check for typos in the video filename." },
                { problem: "Black screen — game starts but no video", cause: "ROM version doesn't match video version", fix: "Ensure your ROM is from a Daphne-compatible set, not a MAME set. The ROM and video assets must be from the same release version. MAME ROMs use different program logic." },
                { problem: "Video stutters or skips frames", cause: "Missing -no60hz flag or slow storage", fix: "Add -no60hz to your launch command. Laserdisc video is 24fps — without this flag, 60Hz monitors cause stuttering. Also ensure your video files are on an SSD or fast HDD." },
                { problem: "Audio out of sync with video", cause: "Audio buffer or framefile frame offset issue", fix: "Check that your framefile frame offset (the number on line 2) matches the expected value for your video version. An incorrect offset causes audio/video desync." },
                { problem: "Singe 2.0 game won't load", cause: "Missing -retropath argument or .lua script path issue", fix: "Add -retropath to your launch command for Singe 2.0 games. Verify the path to the .lua script file is correct and that all associated video assets are in the expected location." },
                { problem: "Controls not responding in-game", cause: "Input not mapped or wrong input plugin", fix: "Run Hypseus with -keymapfile to specify a custom keymap. For cabinet builds with I-PAC encoders, map the keyboard outputs to the expected Hypseus input keys." },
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
            <h2 className="text-3xl font-black text-white mb-6 pb-3 border-b border-amber-900/40">Legal & Compliance</h2>
            <div className="bg-gray-900/60 border border-gray-700/40 rounded-xl p-6">
              <p className="text-gray-300 leading-relaxed mb-4">
                Hypseus Singe is free, open-source software. The emulator itself is completely legal to download and use.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                This guide provides configuration instructions only. We do not provide, link to, or endorse the download of copyrighted Laserdisc video assets or ROM files. You must own the original Laserdisc media or arcade PCB to legally emulate these titles.
              </p>
              <p className="text-gray-400 text-sm">G&G Arcade does not provide, link to, or endorse the download of copyrighted ROM files, video assets, or BIOS files.</p>
            </div>
          </section>

          {/* Back to guides */}
          <div className="pt-8 border-t border-gray-800">
            <Link href="/emulation-guides">
              <Button variant="outline" className="border-amber-700/40 text-amber-400 hover:bg-amber-900/20">
                <ArrowLeft className="w-4 h-4 mr-2" /> Back to All Emulation Guides
              </Button>
            </Link>
          </div>

        </main>
      </div>
    </div>
  );
}
