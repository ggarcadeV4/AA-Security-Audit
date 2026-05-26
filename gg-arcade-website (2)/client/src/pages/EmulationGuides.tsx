import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { Search, Cpu, Gamepad2, Monitor, ChevronDown, ChevronUp } from "lucide-react";
import { useState, useEffect } from "react";

// Emulator data structure
interface Emulator {
  id: string;
  name: string;
  system: string;
  category: string;
  icon: string;
  logo?: string;
  status: "available" | "coming-soon";
  description: string;
}

const emulators: Emulator[] = [
  {
    id: "retroarch",
    name: "RetroArch",
    system: "Multi-System",
    category: "Multi-System",
    icon: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/MLdJwpUPfeMuXHZW.png",
    status: "available",
    description: "The ultimate multi-system emulation frontend for arcade cabinets — runs 100+ cores covering MAME, SNES, PlayStation, N64, Sega, and more. Covers core setup, CRT shaders, overlays, RetroAchievements, input mapping, and full kiosk mode configuration."
  },
  {
    id: "mame",
    name: "MAME",
    system: "Arcade",
    category: "Arcade",
    icon: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/IgQABgYbFlWlNqQT.png",
    status: "available",
    description: "Standalone MAME — the definitive arcade preservation emulator. Covers mame.exe setup, mame.ini hierarchy, full 32K+ ROM set management, CRT Emudriver, hardware encoder boards (I-PAC, J-PAC), attract mode, and the complete mame.ini template for arcade cabinet builds."
  },
  {
    id: "mame-retroarch",
    name: "MAME via RetroArch",
    system: "Arcade",
    category: "Arcade",
    icon: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/IgQABgYbFlWlNqQT.png",
    status: "available",
    description: "MAME through RetroArch's libretro core system — covers core selection (2003-Plus, 2010, 2016, current), ROM set matching, RetroPad controller mapping, CRT shaders (Geom, Royale, Mega Bezel), overlays, RetroAchievements, and kiosk mode for arcade cabinet builds."
  },
  {
    id: "fbneo",
    name: "FinalBurn Neo",
    system: "Arcade (CPS1/2/3, Neo Geo, Capcom, SNK)",
    category: "Arcade",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/fbneo-logo_1883ff30.png",
    status: "available",
    description: "The go-to emulator for fighting game cabinets — Street Fighter II, King of Fighters, Metal Slug, Mortal Kombat, and 5,000+ CPS1/2/3, Neo Geo, and Capcom arcade titles. Covers ROM sets, input mapping, CRT shaders, and LaunchBox integration."
  },
  {
    id: "daphne-hypseus",
    name: "Daphne / Hypseus Singe",
    system: "Laserdisc Arcade",
    category: "Arcade",
    icon: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/IgQABgYbFlWlNqQT.png",
    status: "available",
    description: "The definitive Laserdisc arcade emulator — Dragon's Lair, Space Ace, Cliff Hanger, and 98%+ of the Laserdisc arcade library. Covers the two-component architecture (ROM + video), framefile protocol, command-line launch, Singe 2.0 fan games, and LaunchBox integration."
  },
  {
    id: "project64",
    name: "Project64 / Gopher64",
    system: "Nintendo 64",
    category: "Nintendo",
    icon: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/IgQABgYbFlWlNqQT.png",
    status: "available",
    description: "The two best Nintendo 64 emulators for PC — covers plugin selection (GLideN64), N64 controller mapping for arcade sticks, performance tuning, and LaunchBox integration for GoldenEye, Mario 64, Zelda, and Mario Kart 64 cabinet builds."
  },
  {
    id: "duckstation",
    name: "DuckStation",
    system: "PlayStation 1",
    category: "PlayStation",
    icon: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/XsOCIJqYCLwdNVFB.png",
    status: "available",
    description: "The fastest and most accurate PlayStation 1 emulator available. Run Crash Bandicoot, Tekken 3, Metal Gear Solid, Final Fantasy VII, and the full PS1 library. Covers BIOS setup, hardware renderer (Vulkan/OpenGL), PGXP geometry correction, texture filtering, per-game overrides, and LaunchBox integration for arcade cabinet builds."
  },
  {
    id: "dolphin",
    name: "Dolphin",
    system: "GameCube / Wii",
    category: "Nintendo",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/dolphin-logo-clean_66391d47.png",
    status: "available",
    description: "The gold standard for GameCube and Wii emulation. Run Super Smash Bros. Melee, Mario Kart Wii, Zelda: Twilight Princess, and 1,000+ titles at 4K with widescreen patches. Covers Vulkan rendering, Wii Remote mapping for arcade controls, netplay, shader presets, and LaunchBox integration for cabinet builds."
  },
  {
    id: "ppsspp",
    name: "PPSSPP",
    system: "PlayStation Portable",
    category: "PlayStation",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/ppsspp-gold-logo_fa0fe3ed.jpg",
    status: "available",
    description: "The definitive PlayStation Portable emulator. Run God of War: Chains of Olympus, Tekken 6, Street Fighter Alpha 3 MAX, and 2,000+ PSP titles. Covers Vulkan rendering, texture replacement, per-game overrides, analog stick mapping for arcade controls, and LaunchBox integration for cabinet builds."
  },
  {
    id: "pcsx2",
    name: "PCSX2",
    system: "PlayStation 2",
    category: "PlayStation",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/pcsx2-logo-clean_4fc3741c.png",
    status: "available",
    description: "The definitive PS2 emulator. Master BIOS setup, per-game overrides, the Double Input bug fix, and kiosk automation for arcade cabinet builds."
  },
  {
    id: "citra",
    name: "Citra / Lime3DS",
    system: "Nintendo 3DS",
    category: "Nintendo",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/lime3ds-logo_492a62a5.png",
    status: "available",
    description: "Nintendo 3DS emulation — Lime3DS is the actively maintained Citra successor. Run Pokémon X/Y, Fire Emblem Fates, Monster Hunter 4, and 1,000+ 3DS titles. Covers Vulkan support, HD texture packs, dual-screen layout management, and LaunchBox integration for cabinet builds.",
    guideUrl: "/emulation-guides/citra"
  } as Emulator & { guideUrl: string },
  {
    id: "rpcs3",
    name: "RPCS3",
    system: "PlayStation 3",
    category: "PlayStation",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/rpcs3-logo-white_a2a06e0f.png",
    status: "available",
    description: "The world's first functional PS3 emulator. Run Tekken 6, Street Fighter IV, God of War III, and 70%+ of the PS3 library with Cell architecture tuning, shader cache management, and per-game custom configurations."
  },
  {
    id: "cemu",
    name: "Cemu",
    system: "Nintendo Wii U",
    category: "Nintendo",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/CEMUClearLogo._7e5c42fc.png",
    status: "available",
    description: "Run Breath of the Wild at 60fps, Mario Kart 8, Splatoon, and 700+ Wii U titles. Covers mlc01 setup, Vulkan, FPS++ graphic packs, shader caches, SDL2 input, and Pretendo Network.",
    guideUrl: "/emulation-guides/cemu"
  } as Emulator & { guideUrl: string },
  {
    id: "flycast",
    name: "Flycast",
    system: "Dreamcast / NAOMI / Atomiswave",
    category: "Sega",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/39f4eef0175c754bb90417358b0133c3_e2ace44c.png",
    status: "available",
    description: "The definitive Sega 6th-generation emulator. Covers Dreamcast, NAOMI, NAOMI 2, Atomiswave, and System SP. Run Crazy Taxi, Marvel vs. Capcom 2, Virtua Fighter 4, and hundreds of arcade classics with Vulkan rendering, widescreen cheats, and DCnet online play."
  },
  {
    id: "teknoparrot",
    name: "TeknoParrot",
    system: "Modern PC Arcade (Lindbergh, RingEdge, Taito Type X, Namco ES3)",
    category: "Arcade",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/pasted_file_FB3dX7_TechnoParrotwithclearbackground._a983fc16.png",
    status: "available",
    description: "The definitive compatibility layer for modern PC-based arcade hardware. Run House of the Dead 4, Time Crisis 5, After Burner Climax, Street Fighter IV, and 150+ titles from Sega Lindbergh, RingEdge, Taito Type X, and Namco ES3. Deeply integrated with Arcade Assistant."
  },
  {
    id: "xenia",
    name: "Xenia",
    system: "Xbox 360",
    category: "Xbox",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/xenia-logo_d3c7a204.png",
    status: "available",
    description: "The leading Xbox 360 research emulator. Run Halo 3, Fable II, Gears of War, Red Dead Redemption, and 2,000+ titles. Covers Xenia Canary vs Master, AVX CPU requirements, D3D12 configuration, resolution scaling, game patches, and advanced troubleshooting."
  },
  {
    id: "supermodel",
    name: "Supermodel",
    system: "Sega Model 3",
    category: "Sega",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Untitled(19)_3d293f0d.png",
    status: "available",
    description: "The only high-accuracy emulator for the Sega Model 3 arcade hardware. Run Virtua Fighter 3, Daytona USA 2, Scud Race, Star Wars Trilogy, and more. Covers command-line setup, force feedback, light gun configuration, LaunchBox integration, and game-specific tuning."
  },
  {
    id: "model2",
    name: "Sega Model 2 Emulator",
    system: "Sega Model 2",
    category: "Sega",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Untitled(20)_0add9c7a.png",
    status: "available",
    description: "The definitive emulator for Sega Model 2 arcade hardware by Nebula. Run Daytona USA, Virtua Fighter 2, Sega Rally Championship, Virtua Cop, and more. Covers Emulator.ini configuration, force feedback wheels, light gun setup, LaunchBox integration, and game-specific tuning."
  },
  {
    id: "redream",
    name: "Redream",
    system: "Sega Dreamcast",
    category: "Sega",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/redream-logo_7ab48fb3.jpg",
    status: "available",
    description: "The premier standalone Sega Dreamcast emulator. Redream's monolithic design and sane defaults make it the easiest Dreamcast emulator to configure. Covers renderer selection (Vulkan vs OpenGL), VMU management, widescreen hacks, 4K upscaling, and LaunchBox integration for arcade cabinet builds."
  },
  {
    id: "scummvm",
    name: "ScummVM",
    system: "Classic PC Adventure Games",
    category: "Multi-System",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/SCUMMVMClearLogo_a75baaca.png",
    status: "available",
    description: "The definitive engine re-implementation for classic LucasArts and Sierra adventure games. Run Monkey Island, Day of the Tentacle, Sam & Max, Full Throttle, Grim Fandango, and 400+ more on your arcade cabinet. Covers joystick-to-mouse mapping, CRT shaders, LaunchBox integration, and per-game configuration."
  },
  {
    id: "openbor",
    name: "OpenBOR",
    system: "Beat-em-up Game Engine",
    category: "Arcade",
    icon: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/dX7NfFkxPUKb_83b91be6.png",
    status: "available",
    description: "The open-source beat-em-up game engine that runs fan-made PAK modules based on classic arcade brawler franchises. Run TMNT: Rescue-Palooza!, Streets of Rage remakes, Final Fight mods, and hundreds more. Covers PAK version management, engine-PAK coupling, joystick input, LaunchBox wrapper scripts, and migration protocols."
  },
];

const faqItems = [
  {
    q: "What are the best emulators for arcade cabinets?",
    a: "The best emulators for arcade cabinets depend on the platform. For multi-system coverage, RetroArch is the gold standard. MAME is essential for classic arcade hardware. For modern consoles, PCSX2 (PS2), RPCS3 (PS3), Dolphin (GameCube/Wii), Cemu (Wii U), and PPSSPP (PSP) are all excellent. For Sega hardware, Flycast covers Dreamcast, NAOMI, and Atomiswave. TeknoParrot handles modern PC-based arcade boards like Sega Lindbergh and RingEdge."
  },
  {
    q: "How do I set up emulators for my custom arcade cabinet build?",
    a: "Each emulator guide on this page covers the full setup process for arcade cabinets: BIOS placement, controller mapping for Sanwa joysticks and buttons, resolution and aspect ratio configuration, kiosk/attract mode automation, and performance optimization. Start with the guide for your target platform and follow the step-by-step instructions."
  },
  {
    q: "What is the difference between Citra and Lime3DS?",
    a: "Citra was the original Nintendo 3DS emulator but was shut down in March 2024 following Nintendo legal action. Lime3DS is the actively maintained community fork that continues Citra's development with added Vulkan support, HD texture packs, and dual-screen layout management. For new setups, use Lime3DS."
  },
  {
    q: "Do I need a BIOS file to run emulators?",
    a: "Some emulators require BIOS files dumped from real hardware — notably PCSX2 (PS2 BIOS), DuckStation (PS1 BIOS), RPCS3 (PS3 firmware), and Flycast (Dreamcast BIOS). Others like Dolphin, Cemu, MAME, and RetroArch do not require a system BIOS. We do not provide, link to, or endorse BIOS downloads — you must legally dump them from hardware you own."
  },
  {
    q: "What is TeknoParrot and what arcade games does it support?",
    a: "TeknoParrot is a compatibility layer (not a traditional emulator) that allows modern PC hardware to run games originally designed for PC-based arcade boards including Sega Lindbergh, Sega RingEdge, Taito Type X, Namco ES3, and Raw Thrills platforms. It supports 150+ titles including House of the Dead 4, Time Crisis 5, After Burner Climax, Street Fighter IV Arcade, and Tekken 7 Fated Retribution."
  },
  {
    q: "Can I use a Sanwa joystick and arcade buttons with these emulators?",
    a: "Yes — all emulators on this page support USB arcade controllers including Sanwa joysticks, Seimitsu buttons, and encoder boards like the Brook Universal Fighting Board or Zero Delay encoders. Each guide includes an arcade hardware section covering button mapping, input API selection (SDL2, XInput, DInput), and per-game control profiles."
  },
  {
    q: "What is the best emulator for running PlayStation 2 games on an arcade cabinet?",
    a: "PCSX2 is the definitive PS2 emulator for arcade cabinets. It supports upscaling to 4K, widescreen patches, texture filtering, and per-game configurations. Key setup steps include placing your PS2 BIOS, enabling the EE Overclock for demanding titles, configuring the Double Input bug fix for arcade controls, and setting up kiosk automation for attract mode."
  },
  {
    q: "Is it legal to use emulators?",
    a: "Emulation software itself is legal. What matters is the source of your game files (ROMs/ISOs) and BIOS files. You must legally own the original games and hardware to use their digital copies. We do not provide, link to, or endorse ROM or BIOS downloads. Always verify the laws in your jurisdiction."
  }
];

export default function EmulationGuides() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    document.title = "Emulation Guides for Arcade Cabinets | Setup & Troubleshooting | G&G Arcade";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Explore the most comprehensive emulation guides for arcade cabinets. Learn to set up RetroArch, MAME, Citra/Lime3DS, PCSX2, RPCS3, TeknoParrot, Flycast, and more with expert tips and troubleshooting from G&G Arcade.');
    }
    return () => {
      document.title = "Custom Arcade Cabinets | G&G Arcade | Retro Gaming Machines";
    };
  }, []);

  const categories = ["All", "Arcade", "PlayStation", "Nintendo", "Sega", "Xbox", "Multi-System"];

  const filteredEmulators = emulators.filter(emu => {
    const matchesSearch = emu.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emu.system.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         emu.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || emu.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-background/95">
      <Navigation />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* CRT Scan Lines Effect */}
        <div className="absolute inset-0 pointer-events-none opacity-10">
          <div className="h-full w-full" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,255,255,0.1) 0px, transparent 1px, transparent 2px, rgba(0,255,255,0.1) 3px)',
            backgroundSize: '100% 4px'
          }} />
        </div>

        <div className="container py-16 md:py-24 relative z-10">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-block">
              <div className="flex items-center gap-3 justify-center mb-4">
                <Monitor className="w-12 h-12 text-cyan-400" />
                <Cpu className="w-12 h-12 text-purple-400" />
                <Gamepad2 className="w-12 h-12 text-pink-400" />
              </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Emulation Knowledge Base
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              The most comprehensive emulator setup guides for arcade cabinets—built by professional cabinet builders
            </p>

            <div className="flex flex-wrap gap-4 justify-center text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                <span>Professional Builder Knowledge</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-purple-400" />
                <span>Arcade-Specific Configurations</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-pink-400" />
                <span>Real-World Troubleshooting</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="container py-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search emulators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-card/50 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400/50 transition-all"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg transition-all ${
                  selectedCategory === category
                    ? 'bg-cyan-400/20 text-cyan-400 border border-cyan-400/50'
                    : 'bg-card/30 border border-border hover:border-cyan-400/30 hover:bg-card/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-center text-sm text-muted-foreground">
            Showing {filteredEmulators.length} of {emulators.length} emulators
          </div>
        </div>
      </div>

      {/* CRT Grid Section */}
      <div className="container pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {filteredEmulators.map((emulator) => (
            <div
              key={emulator.id}
              className="group relative"
            >
              {/* CRT-style card with rounded corners */}
              <div className="relative h-full bg-gradient-to-br from-card/80 to-card/40 border-2 border-cyan-400/30 rounded-2xl p-6 transition-all duration-300 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-105">
                {/* Scan line effect on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none" style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, rgba(34,211,238,0.1) 0px, transparent 1px, transparent 2px, rgba(34,211,238,0.1) 3px)',
                  backgroundSize: '100% 4px'
                }} />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center text-center space-y-4">
                  {/* Icon */}
                  <div className="w-20 h-20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {(emulator.icon.startsWith('http') || emulator.icon.startsWith('/')) ? (
                      <>
                        {/* the dolphin logo goes here. */}
                        <img 
                          src={emulator.icon} 
                          alt={`${emulator.name} logo`}
                          className="w-full h-full object-contain"
                        />
                      </>
                    ) : (
                      <span className="text-6xl">{emulator.icon}</span>
                    )}
                  </div>

                  {/* Name */}
                  <h3 className="text-2xl font-bold text-cyan-400 group-hover:text-cyan-300 transition-colors">
                    {emulator.name}
                  </h3>

                  {/* System */}
                  <p className="text-sm text-purple-400 font-semibold">
                    {emulator.system}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground flex-grow">
                    {emulator.description}
                  </p>

                  {/* Status Badge */}
                  {emulator.status === "coming-soon" ? (
                    <div className="px-3 py-1 bg-purple-400/20 border border-purple-400/50 rounded-full text-xs text-purple-400">
                      Coming Soon
                    </div>
                  ) : (
                    <Link href={`/emulation-guides/${emulator.id}`}>
                      <button className="px-4 py-2 bg-cyan-400/20 border border-cyan-400 rounded-lg text-cyan-400 hover:bg-cyan-400 hover:text-black transition-all font-semibold">
                        View Guide
                      </button>
                    </Link>
                  )}
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/0 via-purple-400/0 to-pink-400/0 group-hover:from-cyan-400/5 group-hover:via-purple-400/5 group-hover:to-pink-400/5 transition-all pointer-events-none" />
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {filteredEmulators.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground">
              No emulators found matching your search.
            </p>
          </div>
        )}
      </div>

      {/* CTA Section */}
      <div className="container pb-24">
        <div className="max-w-4xl mx-auto bg-gradient-to-br from-cyan-400/10 via-purple-400/10 to-pink-400/10 border border-cyan-400/30 rounded-2xl p-8 md:p-12 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Need a Cabinet with Everything Pre-Configured?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We've configured these emulators in over 50+ custom arcade cabinets. Skip the DIY process and get a professionally built cabinet with everything set up perfectly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/configure">
              <button className="px-8 py-4 bg-cyan-400 hover:bg-cyan-300 text-black font-bold rounded-lg transition-all hover:scale-105">
                Build Your Cabinet
              </button>
            </Link>
            <Link href="/contact">
              <button className="px-8 py-4 bg-transparent border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black font-bold rounded-lg transition-all">
                Request Consultation
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Frequently Asked Questions
            </span>
          </h2>
          <div className="space-y-3">
            {faqItems.map((item, idx) => (
              <div key={idx} className="border border-cyan-400/20 rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-4 bg-card/40 hover:bg-card/60 transition-colors text-left"
                >
                  <span className="font-semibold text-foreground pr-4">{item.q}</span>
                  {openFaq === idx
                    ? <ChevronUp className="w-5 h-5 text-cyan-400 shrink-0" />
                    : <ChevronDown className="w-5 h-5 text-cyan-400 shrink-0" />}
                </button>
                {openFaq === idx && (
                  <div className="px-6 py-4 bg-card/20 text-muted-foreground text-sm leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQPage JSON-LD Schema */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqItems.map(item => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a
          }
        }))
      }) }} />

      {/* Legal Notice */}
      <div className="container pb-12">
        <div className="max-w-4xl mx-auto text-center text-sm text-muted-foreground space-y-2">
          <p className="font-semibold text-yellow-400">⚠️ Legal Notice</p>
          <p>
            These guides provide configuration and setup instructions for emulation software. 
            <strong className="text-foreground"> We do not provide, link to, or endorse ROM or BIOS file downloads.</strong> You must legally own the games you emulate.
          </p>
        </div>
      </div>
    </div>
  );
}
