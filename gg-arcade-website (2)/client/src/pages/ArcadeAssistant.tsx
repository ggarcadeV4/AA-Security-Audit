import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";
import { useEffect, useState } from "react";
import { Gamepad2, Trophy, Target, Zap, Lightbulb, Crosshair, Stethoscope, BookOpen, Mic, CheckCircle, Clock } from "lucide-react";

export default function ArcadeAssistant() {
  const [selectedFunction, setSelectedFunction] = useState<{ personality: string; functionText: string; demoUrl: string } | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openFunctionDemo = (personality: string, functionText: string, demoUrl: string) => {
    setSelectedFunction({ personality, functionText, demoUrl });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedFunction(null), 300);
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isModalOpen]);

  useEffect(() => {
      document.title = "Arcade Assistant - Cloud-Powered Arcade Intelligence | G&G Arcade";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Arcade Assistant is the cloud-powered AI system built into every G&G Arcade cabinet — included for life. It gets smarter over time, delivers new capabilities automatically, and is always there when you need it.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Arcade Assistant is the cloud-powered AI system built into every G&G Arcade cabinet — included for life. It gets smarter over time, delivers new capabilities automatically, and is always there when you need it.';
      document.head.appendChild(meta);
    }
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'Arcade Assistant, arcade software, arcade management system, LaunchBox, high score tracking, arcade AI, cabinet intelligence, smart arcade');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'Arcade Assistant, arcade software, arcade management system, LaunchBox, high score tracking, arcade AI, cabinet intelligence, smart arcade';
      document.head.appendChild(meta);
    }
  }, []);

  const personalities = [
    {
      name: "LaunchBox Lora",
      icon: Gamepad2,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/LaunchBoxLora,perfectforwebsite_b80a70b5.png",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/LaunchBoxLora,perfectforwebsite_b80a70b5.png",
      tagline: "AI Agent: Lora",
      roles: ["Smart Game Search", "Smart Game Search", "Voice Game Launcher"],
      color: "from-cyan-500 to-blue-500",
      borderColor: "border-cyan-500",
      glowColor: "rgba(6,182,212,0.4)",
      videoId: "",
      detailedFunctions: [
        "Knows every game on the hard drive — ask for any genre, era, or title and she finds it",
        "Launches any game on command — just ask, no menu navigation needed"
      ]
    },
    {
      name: "Dewey",
      icon: BookOpen,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Deweyremovedtextperfectforwebsite_5e0a0662.png",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Deweyremovedtextperfectforwebsite_5e0a0662.png",
      tagline: "AI Agent: Dewey",
      roles: ["System Concierge", "Arcade Historian", "Trivia Host & News"],
      color: "from-cyan-400 to-teal-400",
      borderColor: "border-cyan-400",
      glowColor: "rgba(34,211,238,0.4)",
      videoId: "",
      detailedFunctions: [
        "Routes you to the right expert panel — the entry point for the entire Arcade Assistant system",
        "Answers arcade history questions, hosts trivia games, and delivers the latest gaming news"
      ]
    },
    {
      name: "Scorekeeper Sam",
      icon: Trophy,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_i59f32i59f32i59f_00735e8b.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_i59f32i59f32i59f_00735e8b.jpeg",
      tagline: "AI Agent: Sam",
      roles: ["High Score Keeper", "Tournament Manager", "The Truth Teller"],
      color: "from-teal-400 to-green-400",
      borderColor: "border-teal-400",
      glowColor: "rgba(45,212,191,0.4)",
      videoId: "",
      detailedFunctions: [
        "Records high scores permanently — that record stands until someone breaks it",
        "Runs full tournament brackets: tell Sam who's playing and he manages the rest"
      ]
    },
    {
      name: "Vicky Voice",
      icon: Mic,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_k0n63qk0n63qk0n6_4557f0de.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_k0n63qk0n63qk0n6_4557f0de.jpeg",
      tagline: "AI Agent: Vicky",
      roles: ["Player Registration Hub", "Active Player Declaration", "Voice & Mic Support"],
      color: "from-green-400 to-emerald-500",
      borderColor: "border-green-400",
      glowColor: "rgba(74,222,128,0.4)",
      videoId: "",
      detailedFunctions: [
        "Register your player profile here — your name and preferences flow through the entire system",
        "Declare who is Player 1 for the session and handle all voice and microphone troubleshooting"
      ]
    },
    {
      name: "Controller Chuck",
      icon: Target,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_xm1os8xm1os8xm1o_27ddcd60.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_xm1os8xm1os8xm1o_27ddcd60.jpeg",
      tagline: "AI Agent: Chuck",
      roles: ["Encoder Board Expert", "Universal Input Config", "Arcade Controls Diagnostics"],
      color: "from-green-400 to-green-600",
      borderColor: "border-green-400",
      glowColor: "rgba(74,222,128,0.4)",
      videoId: "",
      detailedFunctions: [
        "Bridges the physical encoder board with config files — up is up, down is down, across every game",
        "Diagnoses and fixes arcade stick and button mapping issues so you just play"
      ]
    },
    {
      name: "Control-a-Wizard",
      icon: Zap,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_cfnrf2cfnrf2cfnr_04b5e6a8.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_cfnrf2cfnrf2cfnr_04b5e6a8.jpeg",
      tagline: "AI Agent: Wizard",
      roles: ["Handheld Controller Expert", "Gamepad Config Fixer", "USB Controller Support"],
      color: "from-green-400 to-emerald-400",
      borderColor: "border-green-400",
      glowColor: "rgba(52,211,153,0.4)",
      videoId: "",
      detailedFunctions: [
        "Fixes configuration files for any handheld controller or gamepad that isn't working",
        "The specialist for controllers you hold in your hand — Chuck handles the arcade stick, Wizard handles everything else"
      ]
    },
    {
      name: "L.E.D. Blinky",
      icon: Lightbulb,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_b56k38b56k38b56k_80612d9c.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_b56k38b56k38b56k_80612d9c.jpeg",
      tagline: "AI Agent: Blinky",
      roles: ["LED Lighting by Conversation", "No Menu Diving Required", "Real-Time Color Changes"],
      color: "from-purple-400 to-violet-500",
      borderColor: "border-purple-400",
      glowColor: "rgba(168,85,247,0.5)",
      videoId: "",
      detailedFunctions: [
        "Change your button lighting colors just by asking — no complex LEDBlinky menus to navigate",
        "Set colors per game or per preference in real time during the conversation"
      ]
    },
    {
      name: "Gunner",
      icon: Crosshair,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_5mpkhx5mpkhx5mpk_989c662d.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_5mpkhx5mpkhx5mpk_989c662d.jpeg",
      tagline: "AI Agent: Gunner",
      roles: ["RetroShooter Gun Expert", "Per-Game Config Repair", "Light Gun Troubleshooter"],
      color: "from-purple-500 to-fuchsia-500",
      borderColor: "border-purple-500",
      glowColor: "rgba(168,85,247,0.4)",
      videoId: "",
      detailedFunctions: [
        "Specializes in the RetroShooter gun included with every G&G Arcade cabinet",
        "Fixes per-game config files that cause gun malfunctions — diagnosed and resolved in real time"
      ]
    },
    {
      name: "Doc",
      icon: Stethoscope,
      sceneImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_pg3zpfpg3zpfpg3z_ac65289a.jpeg",
      avatarImage: "https://d2xsxph8kpxj0f.cloudfront.net/310419663026804586/gqVDaKHQH8RwSun5HVyNAy/Gemini_Generated_Image_pg3zpfpg3zpfpg3z_ac65289a.jpeg",
      tagline: "AI Agent: Doc",
      roles: ["Cabinet Telemetry Monitor", "Hard Drive Health Watcher", "System Status Expert"],
      color: "from-violet-400 to-purple-600",
      borderColor: "border-violet-400",
      glowColor: "rgba(139,92,246,0.4)",
      videoId: "",
      detailedFunctions: [
        "Real-time telemetry: CPU/GPU temperature, system load, hard drive health, and Arcade Assistant status",
        "Reveals what's happening inside your cabinet and helps resolve minor issues through conversation"
      ]
    }
  ];

  const availableNow = [
    {
      icon: "🎮",
      title: "Game Launching",
      description: "LaunchBox Lora is your intelligent game launcher. Ask for any title, genre, or era and she finds it instantly — no menus, no manual setup required."
    },
    {
      icon: "🕹️",
      title: "Controller Setup",
      description: "Controller Chuck and Controller Wizard handle all input configuration. Buttons, joysticks, and emulator profiles are mapped and ready to go from day one."
    },
    {
      icon: "💡",
      title: "LED Button Lighting",
      description: "L.E.D. Blinky automatically lights the correct buttons for each game. Lighting changes with every title — no configuration needed on your end."
    },
    {
      icon: "🏆",
      title: "High Score Tracking",
      description: "Scorekeeper Sam records every score automatically. Your family's leaderboard builds itself over time without anyone touching a setting."
    }
  ];

  const comingSoon = [
    {
      icon: "🎤",
      title: "Voice Control",
      description: "Hands-free game launching and navigation using natural voice commands."
    },
    {
      icon: "📖",
      title: "Game Manuals & Repair Help",
      description: "Dewey will surface game manuals and walk you through common fixes step by step."
    },
    {
      icon: "🎯",
      title: "Light Gun Auto-Calibration",
      description: "Gunner will handle Sinden and GunCon setup automatically, including CRT-friendly profiles."
    },
    {
      icon: "🩺",
      title: "System Health Monitoring",
      description: "Doc will watch your cabinet's hardware in real time and flag issues before they become problems."
    },
    {
      icon: "🏅",
      title: "Tournaments & Brackets",
      description: "Full tournament management with bracket systems, player profiles, and milestone celebrations."
    },
    {
      icon: "🔄",
      title: "Automatic Updates",
      description: "New capabilities, improvements, and features are delivered to your cabinet automatically over the cloud — no action needed on your end, ever."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-foreground">
      <Navigation />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent"></div>
        <div className="container relative z-10">
          <div className="max-w-5xl mx-auto text-center">
            <div className="mb-6">
              <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent" style={{ textShadow: '0 0 40px rgba(6, 182, 212, 0.5)' }}>
                ARCADE ASSISTANT
              </h1>
              <div className="h-1 w-32 mx-auto bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full mb-4"></div>
            </div>
            <p className="text-2xl md:text-3xl mb-4 text-cyan-300 font-bold uppercase tracking-wider">
              Built In. Cloud-Powered. Yours for Life.
            </p>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-6">
              Arcade Assistant is the cloud-powered AI system included with every G&amp;G Arcade cabinet — at no extra cost, for as long as you own it. It learns, grows, and gets better over time, delivering new capabilities directly to your cabinet without you lifting a finger.
            </p>
            <p className="text-base text-cyan-400 font-semibold max-w-2xl mx-auto">
              Plug it in, turn it on, and play. Arcade Assistant handles the rest — today, tomorrow, and for years to come.
            </p>
          </div>
        </div>
      </section>

      {/* Available Now Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900/50 to-transparent">
        <div className="container max-w-5xl">
          <div className="flex items-center justify-center gap-3 mb-4">
            <CheckCircle className="h-7 w-7 text-green-400" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              What You Get Today
            </h2>
          </div>
          <p className="text-center text-gray-400 mb-10 max-w-2xl mx-auto">
            These features are live and cloud-connected the moment your cabinet arrives. No setup. No configuration. No technical knowledge required.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {availableNow.map((item, index) => (
              <div key={index} className="p-6 bg-gradient-to-br from-gray-900 to-gray-950 border border-green-500/40 rounded-xl">
                <div className="flex items-start gap-4">
                  <span className="text-3xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-white">{item.title}</h3>
                      <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/50 rounded-full text-xs font-bold text-green-400 uppercase tracking-wider">Active</span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the System Section */}
      <section className="py-16">
        <div className="container max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
              Meet the System
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Arcade Assistant is a team of purpose-built AI agents — each one connected to the cloud and quietly handling a different part of owning and enjoying your cabinet. They update automatically, improve over time, and are always on call. You don't manage them. They just work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {personalities.map((personality, index) => {
              const Icon = personality.icon;
              return (
                <div
                  key={index}
                  className={`relative bg-gray-950 border-2 ${personality.borderColor} rounded-2xl overflow-hidden group transition-all duration-300 hover:shadow-[0_0_40px_var(--card-glow)]`}
                  style={{ '--card-glow': personality.glowColor } as React.CSSProperties}
                >
                  {/* Scene Image — top portion of card */}
                  <div className="relative w-full overflow-hidden" style={{ paddingTop: '66%' }}>
                    <img
                      src={personality.sceneImage}
                      alt={`${personality.name} scene`}
                      className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Gradient fade at bottom of image into card body */}
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-gray-950 to-transparent"></div>

                    {/* Tagline badge — top right */}
                    <div className="absolute top-3 right-3 px-3 py-1 bg-gray-950/80 backdrop-blur-sm border border-cyan-500/50 rounded-full">
                      <span className="text-[10px] font-bold text-cyan-400 tracking-wider">{personality.tagline}</span>
                    </div>
                  </div>

                  {/* Card body — text content */}
                  <div className="relative px-5 pb-5" style={{ marginTop: '0' }}>

                    {/* Character Name */}
                    <h3 className="text-xl font-bold mt-3 mb-3 bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">
                      {personality.name}
                    </h3>

                    {/* Role bullets */}
                    <ul className="space-y-1.5 mb-4">
                      {personality.roles.map((role, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                          <span
                            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 bg-gradient-to-br ${personality.color}`}
                          ></span>
                          {role}
                        </li>
                      ))}
                    </ul>

                    {/* Divider */}
                    <div className={`h-px w-full bg-gradient-to-r ${personality.color} opacity-30 mb-4`}></div>

                    {/* Interactive functions */}
                    <div>
                      <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider mb-2">Key Functions</h4>
                      <ul className="space-y-1.5">
                        {personality.detailedFunctions.map((func, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs text-gray-400 cursor-pointer hover:text-cyan-300 hover:bg-gray-800/50 p-2 rounded transition-all duration-200 group/func"
                            onClick={() => openFunctionDemo(personality.name, func, `https://placeholder-demo-${personality.name.toLowerCase().replace(/\s+/g, '-')}-${i}.gif`)}
                          >
                            <span className="text-cyan-500 mt-0.5 flex-shrink-0 group-hover/func:scale-125 transition-transform">▹</span>
                            <span className="flex-1">{func}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Video thumbnail if available */}
                    {personality.videoId && (
                      <div className="mt-4">
                        <div
                          className="relative w-full aspect-video bg-gray-950 rounded-lg overflow-hidden cursor-pointer group/video border border-cyan-500/30 hover:border-cyan-400 transition-all duration-300"
                          onClick={() => {
                            setSelectedFunction({
                              personality: personality.name,
                              functionText: "Watch Demo Video",
                              demoUrl: `https://www.youtube.com/embed/${personality.videoId}?autoplay=1`
                            });
                            setIsModalOpen(true);
                          }}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${personality.videoId}/maxresdefault.jpg`}
                            alt={`${personality.name} Demo`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover/video:bg-black/20 transition-all duration-300">
                            <div className="w-12 h-12 rounded-full bg-cyan-500 group-hover/video:bg-cyan-400 group-hover/video:scale-110 transition-all duration-300 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.6)]">
                              <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z"/>
                              </svg>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-16 bg-gradient-to-b from-gray-900/30 to-transparent">
        <div className="container max-w-5xl">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="h-7 w-7 text-purple-400" />
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Expanding Over Time
            </h2>
          </div>
          <p className="text-center text-gray-400 mb-10 max-w-2xl mx-auto">
            Because Arcade Assistant is cloud-based, new capabilities roll out to your cabinet automatically — no hardware upgrades, no downloads, no action required on your part. These are coming next.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {comingSoon.map((item, index) => (
              <div key={index} className="p-5 bg-gradient-to-br from-gray-900 to-gray-950 border border-purple-500/30 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white">{item.title}</h3>
                    <span className="px-2 py-0.5 bg-purple-500/20 border border-purple-500/50 rounded-full text-xs font-bold text-purple-400 uppercase tracking-wider">Soon</span>
                  </div>
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-b from-transparent to-gray-900/50">
        <div className="container max-w-4xl text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Experience the Difference
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Every G&amp;G Arcade cabinet comes with Arcade Assistant built in and connected for life — no subscriptions, no extra fees, no expiration. Start building yours today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/configure">
              <Button size="lg" className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold px-8 py-4 text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                Build Your Cabinet
              </Button>
            </Link>
            <Link href="/#contact">
              <Button size="lg" variant="outline" className="border-cyan-500 text-cyan-400 hover:bg-cyan-500/10">
                Ask Questions
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Function Demo Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
          onClick={closeModal}
        >
          <div
            className="relative max-w-4xl w-full bg-gradient-to-br from-gray-900 to-gray-950 border-2 border-cyan-500 rounded-2xl shadow-[0_0_50px_rgba(6,182,212,0.5)] animate-in zoom-in duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white transition-all duration-200 z-10"
            >
              <span className="text-2xl leading-none">×</span>
            </button>

            <div className="p-6 border-b border-gray-800">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></div>
                <h3 className="text-2xl font-bold text-cyan-400">{selectedFunction?.personality}</h3>
              </div>
              <p className="text-sm text-gray-400 pl-5">{selectedFunction?.functionText}</p>
            </div>

            <div className="p-8">
              <div className="relative aspect-video bg-gray-950 rounded-lg border border-gray-800 overflow-hidden">
                {selectedFunction?.demoUrl && selectedFunction.demoUrl.includes('youtube.com') ? (
                  <iframe
                    className="w-full h-full"
                    src={selectedFunction.demoUrl}
                    title={`${selectedFunction.personality} Demo`}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div className="flex items-center justify-center h-full text-center space-y-4">
                    <div>
                      <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center animate-pulse mb-4">
                        <span className="text-4xl">▶️</span>
                      </div>
                      <p className="text-cyan-400 font-bold mb-2">Demo Video Coming Soon</p>
                      <p className="text-xs text-gray-500">Upload your demo video to YouTube and add the video ID</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-gray-800 flex justify-between items-center">
              <p className="text-xs text-gray-500">Click outside or press ESC to close</p>
              <button
                onClick={closeModal}
                className="px-6 py-2 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-colors duration-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 bg-gray-950">
        <div className="container text-center text-gray-500">
          <p>&copy; 2026 G&amp;G Arcade. All rights reserved.</p>
          <p className="text-sm mt-2">Handcrafted custom arcade cabinets with passion and precision.</p>
        </div>
      </footer>
    </div>
  );
}
