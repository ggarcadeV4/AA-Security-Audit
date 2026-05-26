import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ExternalLink } from "lucide-react";
import Navigation from "@/components/Navigation";

interface Video {
  id: string;
  title: string;
  description: string;
  url: string;
  category: string;
  tags: string[];
  thumbnail: string;
  isShort?: boolean;
}

const videos: Video[] = [
  {
    id: "arcade-assistant",
    title: "Introducing Arcade Assistant",
    description: "Meet Arcade Assistant - an AI-powered assistant developed over a year to help you find the perfect game for any mood or occasion. Ask questions in natural language and get personalized recommendations.",
    url: "https://www.youtube.com/watch?v=kPVvNzvnJaQ",
    category: "Features",
    tags: ["arcade assistant", "ai", "game selection", "software"],
    thumbnail: "https://img.youtube.com/vi/kPVvNzvnJaQ/mqdefault.jpg",
  },
  {
    id: "shop-manager-interview",
    title: "A Chat with G&G Arcade's Shop Manager",
    description: "Meet Joe, our shop manager with 15 years of experience using Cabinet Vision software. Discover how precision design and manufacturing ensures every G&G Arcade cabinet is built to perfection - creating family memories that last for years.",
    url: "https://www.youtube.com/watch?v=puJCftORdEo",
    category: "Builds",
    tags: ["shop manager", "manufacturing", "cabinet vision", "craftsmanship", "interview"],
    thumbnail: "https://img.youtube.com/vi/puJCftORdEo/mqdefault.jpg",
  },
  {
    id: "wiring-showcase",
    title: "Behind the Panel: 4-Player Wiring Showcase",
    description: "See the intricate craftsmanship behind our 4-player trackball-ready control panels. This behind-the-scenes look reveals the meticulous wiring methodology that powers every joystick, button, and trackball in our custom cabinets.",
    url: "https://www.youtube.com/shorts/Z-73dZlGAkc",
    category: "Builds",
    tags: ["wiring", "craftsmanship", "4-player", "control panel", "behind-the-scenes"],
    thumbnail: "https://img.youtube.com/vi/Z-73dZlGAkc/mqdefault.jpg",
    isShort: true,
  },
  {
    id: "1",
    title: "LED Blinky Buttons Demonstration",
    description: "See how our programmable LED buttons light up and sync with game actions for an authentic arcade experience.",
    url: "https://www.youtube.com/watch?v=VJF1XP2LKV0&t=794s",
    category: "Features",
    tags: ["led", "buttons", "lighting", "customization"],
    thumbnail: "https://img.youtube.com/vi/VJF1XP2LKV0/mqdefault.jpg",
  },
  {
    id: "2",
    title: "Dynamic Marquee in Action",
    description: "Watch our animated LED marquee display scrolling game titles and custom graphics at the top of the cabinet.",
    url: "https://www.youtube.com/watch?v=ivGgb4URET4",
    category: "Features",
    tags: ["marquee", "led", "display", "animation"],
    thumbnail: "https://img.youtube.com/vi/ivGgb4URET4/mqdefault.jpg",
  },
  {
    id: "3",
    title: "Light Gun Gameplay",
    description: "Experience classic arcade shooting games with our professional light gun setup.",
    url: "https://www.youtube.com/watch?v=iE509rzRf18&t=13s",
    category: "Gameplay",
    tags: ["light gun", "shooting", "games", "arcade"],
    thumbnail: "https://img.youtube.com/vi/iE509rzRf18/mqdefault.jpg",
  },
  {
    id: "4",
    title: "Cabinet Build & Features Overview",
    description: "Detailed walkthrough of our cabinet construction process and available features.",
    url: "https://www.youtube.com/watch?v=OGDL-szB_xM&t=135s",
    category: "Builds",
    tags: ["build", "construction", "features", "overview"],
    thumbnail: "https://img.youtube.com/vi/OGDL-szB_xM/mqdefault.jpg",
  },
  {
    id: "5",
    title: "Complete Cabinet Tour",
    description: "Full tour of a finished custom arcade cabinet showcasing all features and gameplay.",
    url: "https://www.youtube.com/watch?v=_ZJTQpt-M30",
    category: "Tours",
    tags: ["tour", "showcase", "complete", "finished"],
    thumbnail: "https://img.youtube.com/vi/_ZJTQpt-M30/mqdefault.jpg",
  },
  {
    id: "6",
    title: "Cabinet Showcase",
    description: "Showcase of a custom arcade cabinet with premium features and artwork.",
    url: "https://www.youtube.com/watch?v=PL59y5lk_BQ&t=75s",
    category: "Tours",
    tags: ["showcase", "custom", "artwork", "premium"],
    thumbnail: "https://img.youtube.com/vi/PL59y5lk_BQ/mqdefault.jpg",
  },
  {
    id: "7",
    title: "Arcade Cabinet Demo",
    description: "Demonstration of cabinet features, controls, and gaming experience.",
    url: "https://www.youtube.com/watch?v=NjUY8cZMH6M&t=14s",
    category: "Gameplay",
    tags: ["demo", "controls", "gaming", "experience"],
    thumbnail: "https://img.youtube.com/vi/NjUY8cZMH6M/mqdefault.jpg",
  },
];

const categories = ["All", "Features", "Builds", "Gameplay", "Tours"];

export default function Videos() {
  useEffect(() => {
    document.title = "Videos | Arcade Cabinet Builds & Tutorials | G&G Arcade";
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [visibleVideosCount, setVisibleVideosCount] = useState(6);
  const [visibleShortsCount, setVisibleShortsCount] = useState(4);

  const regularVideos = videos.filter(v => !v.isShort);
  const shortsVideos = videos.filter(v => v.isShort);

  const filteredRegularVideos = regularVideos.filter((video) => {
    const matchesSearch =
      searchQuery === "" ||
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" || video.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const filteredShortsVideos = shortsVideos.filter((video) => {
    const matchesSearch =
      searchQuery === "" ||
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      );

    const matchesCategory =
      selectedCategory === "All" || video.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getYouTubeEmbedUrl = (url: string) => {
    const videoId = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/)?.[1];
    const timestamp = url.match(/[?&]t=(\d+)s?/)?.[1];
    return `https://www.youtube.com/embed/${videoId}${timestamp ? `?start=${timestamp}` : ""}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-900 via-purple-800 to-gray-900">
      {/* Header */}
      <Navigation />

      {/* Main Content */}
      <main className="container mx-auto py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-5xl font-bold text-white">
            Video Gallery
          </h1>
          <p className="text-xl text-purple-200">
            Watch demonstrations of our custom arcade cabinets and features
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <Input
              type="text"
              placeholder="Search videos by title, description, or tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="border-purple-600 bg-purple-900/50 pl-10 text-white placeholder:text-gray-400"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-purple-600 hover:bg-purple-700"
                    : "border-purple-600 text-purple-200 hover:bg-purple-900/50"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Regular Videos Section */}
        {filteredRegularVideos.length > 0 && (
          <div className="mb-16">
            <h2 className="mb-6 text-3xl font-bold text-white">Videos</h2>
            <p className="mb-4 text-purple-200">
              Showing {filteredRegularVideos.length} of {regularVideos.length} videos
            </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredRegularVideos.slice(0, visibleVideosCount).map((video) => (
                <div
                  key={video.id}
                  className="overflow-hidden rounded-lg bg-purple-900/30 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  <div className="aspect-video">
                    <iframe
                      src={getYouTubeEmbedUrl(video.url)}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  </div>
                  <div className="p-6">
                    <span className="mb-2 inline-block rounded-full bg-purple-600 px-3 py-1 text-sm text-white">
                      {video.category}
                    </span>
                    <h3 className="mb-2 text-xl font-bold text-white">
                      {video.title}
                    </h3>
                    <p className="mb-4 text-purple-200">{video.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {video.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-sm text-purple-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Load More Button for Videos */}
            {filteredRegularVideos.length > visibleVideosCount && (
              <div className="mt-8 text-center">
                <Button
                  onClick={() => setVisibleVideosCount(prev => prev + 6)}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
                >
                  Load More Videos
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Shorts Section */}
        {filteredShortsVideos.length > 0 && (
          <div>
            <h2 className="mb-6 text-3xl font-bold text-white">Shorts</h2>
            <p className="mb-4 text-purple-200">
              Quick clips and behind-the-scenes content
            </p>
            <div className="grid gap-6 md:grid-cols-3 lg:grid-cols-5">
              {filteredShortsVideos.slice(0, visibleShortsCount).map((video) => (
                <a
                  key={video.id}
                  href={video.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative overflow-hidden rounded-lg bg-purple-900/30 shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                  style={{ aspectRatio: "9/16", maxHeight: "400px" }}
                >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity group-hover:bg-black/60">
                      <div className="flex flex-col items-center gap-2">
                        <ExternalLink className="h-12 w-12 text-white" />
                        <span className="text-sm font-semibold text-white">Watch on YouTube</span>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white">
                      SHORT
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                    <span className="mb-2 inline-block rounded-full bg-purple-600 px-3 py-1 text-sm text-white">
                      {video.category}
                    </span>
                    <h3 className="mb-2 text-lg font-bold text-white">
                      {video.title}
                    </h3>
                    <p className="mb-3 line-clamp-2 text-sm text-purple-200">{video.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {video.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs text-purple-300"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              ))}
            </div>
            
            {/* Load More Button for Shorts */}
            {filteredShortsVideos.length > visibleShortsCount && (
              <div className="mt-8 text-center">
                <Button
                  onClick={() => setVisibleShortsCount(prev => prev + 4)}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
                >
                  Load More Shorts
                </Button>
              </div>
            )}
          </div>
        )}

        {/* No Results */}
        {filteredRegularVideos.length === 0 && filteredShortsVideos.length === 0 && (
          <div className="py-12 text-center">
            <p className="text-xl text-purple-200">
              No videos found matching your search criteria.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
