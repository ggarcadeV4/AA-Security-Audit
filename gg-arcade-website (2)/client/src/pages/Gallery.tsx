import { useState, useEffect } from "react";
import { X, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import Navigation from "@/components/Navigation";

interface CabinetPhoto {
  id: string;
  src: string;
  title: string;
  description: string;
  category: "2-player" | "4-player" | "all";
}

// Gallery photos - using the cabinet photos we have
const photos: CabinetPhoto[] = [
  {
    id: "tekken-2player",
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/uwxjmJkGjWTkVaXh.jpg",
    title: "Tekken 2-Player Cabinet",
    description: "Tekken themed 2-player cabinet with red/purple character artwork, white T-molding, and LCD marquee",
    category: "2-player"
  },
  {
    id: "starwars-blue-2player",
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/KDCaMbmOCPeGaAym.JPG",
    title: "Star Wars Cabinet",
    description: "Star Wars themed 2-player cabinet with X-Wing and Death Star space battle artwork",
    category: "2-player"
  },
  {
    id: "starwars-2player",
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/xeCiMNdOKNYtczKI.JPG",
    title: "Star Wars Cabinet",
    description: "Classic Star Wars themed 2-player cabinet with iconic poster artwork featuring Darth Vader and original trilogy characters",
    category: "2-player"
  },
  {
    id: "harley-4player",
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/ivwKeOxySKAdMPpC.jpg",
    title: "Harley-Davidson 4-Player Panel",
    description: "Harley-Davidson themed 4-player control panel with orange flame graphics and professional button layout",
    category: "4-player"
  },
  {
    id: "dbz-4player",
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/qtfWsPEoHLnNyyCP.JPG",
    title: "Dragon Ball Z 4-Player Cabinet",
    description: "Dragon Ball Z themed 4-player cabinet with yellow trim and Shenron dragon artwork",
    category: "4-player"
  },
  {
    id: "streetfighter-4player",
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/FxfPFPyDljEIUGuY.jpg",
    title: "Street Fighter 4-Player Cabinet",
    description: "Street Fighter 3rd Strike themed 4-player cabinet with yellow trim and character artwork",
    category: "4-player"
  },
];

export default function Gallery() {
  useEffect(() => {
    document.title = "Gallery | Custom Arcade Cabinet Builds | G&G Arcade";
  }, []);

  const [selectedPhoto, setSelectedPhoto] = useState<CabinetPhoto | null>(null);
  const [filter, setFilter] = useState<"all" | "2-player" | "4-player">("all");

  const filteredPhotos = photos.filter(
    photo => filter === "all" || photo.category === filter
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900/20 to-gray-900">
      <Navigation />
      
      <main className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Cabinet Gallery</h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Explore our custom arcade cabinets. Each one is handcrafted with attention to detail and built to last.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-4 mb-12">
          <button
            onClick={() => setFilter("all")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filter === "all"
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-purple-200 hover:bg-gray-700"
            }`}
          >
            All Cabinets
          </button>
          <button
            onClick={() => setFilter("2-player")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filter === "2-player"
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-purple-200 hover:bg-gray-700"
            }`}
          >
            2-Player
          </button>
          <button
            onClick={() => setFilter("4-player")}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              filter === "4-player"
                ? "bg-purple-600 text-white"
                : "bg-gray-800 text-purple-200 hover:bg-gray-700"
            }`}
          >
            4-Player
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPhotos.map((photo) => (
            <div
              key={photo.id}
              className="group cursor-pointer"
              onClick={() => setSelectedPhoto(photo)}
            >
              <div className="relative overflow-hidden rounded-lg bg-gray-800 border-2 border-purple-600/30 hover:border-purple-600 transition-all duration-300">
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-1">{photo.title}</h3>
                    <p className="text-purple-200 text-sm mb-4">{photo.description}</p>
                    <Link
                      href="/configure"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-500 text-white text-sm font-bold px-4 py-2 rounded-lg transition-colors duration-200"
                    >
                      Build Yours <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPhotos.length === 0 && (
          <div className="text-center py-16">
            <p className="text-xl text-purple-200">No cabinets found in this category.</p>
          </div>
        )}

        {/* General Gallery Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Behind the Scenes</h2>
            <p className="text-lg text-purple-200 max-w-2xl mx-auto">
              A glimpse into our workshop and the craftsmanship that goes into every cabinet
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group cursor-pointer" onClick={() => setSelectedPhoto({
              id: 'joysticks-workbench',
              src: 'https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/csAiEhNyXEXzZZzR.JPG',
              title: 'Arcade Controls Assembly',
              description: 'Professional arcade joysticks and buttons being assembled and tested in our workshop',
              category: 'all'
            })}>
              <div className="relative overflow-hidden rounded-lg bg-gray-800 border-2 border-purple-600/30 hover:border-purple-600 transition-all duration-300">
                <img
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/csAiEhNyXEXzZZzR.JPG"
                  alt="Arcade joysticks and buttons on workbench"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">Arcade Controls Assembly</h3>
                    <p className="text-purple-200 text-sm">Professional arcade joysticks and buttons being assembled and tested</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group cursor-pointer" onClick={() => setSelectedPhoto({
              id: 'shenron-detail',
              src: 'https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/pvJCOfGTCXZurLxs.JPG',
              title: 'One Punch Man Cabinet Detail',
              description: 'Close-up of Shenron dragon artwork on One Punch Man themed cabinet',
              category: 'all'
            })}>
              <div className="relative overflow-hidden rounded-lg bg-gray-800 border-2 border-purple-600/30 hover:border-purple-600 transition-all duration-300">
                <img
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/pvJCOfGTCXZurLxs.JPG"
                  alt="One Punch Man cabinet Shenron artwork detail"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">One Punch Man Cabinet Detail</h3>
                    <p className="text-purple-200 text-sm">Close-up of Shenron dragon artwork on custom cabinet</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="group cursor-pointer" onClick={() => setSelectedPhoto({
              id: 'star-wars-alt',
              src: 'https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/mIZxfdMIaGcupAjP.JPG',
              title: 'Star Wars Cabinet - Side View',
              description: 'Alternate angle of Star Wars themed cabinet showing classic poster artwork and control panel',
              category: 'all'
            })}>
              <div className="relative overflow-hidden rounded-lg bg-gray-800 border-2 border-purple-600/30 hover:border-purple-600 transition-all duration-300">
                <img
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/mIZxfdMIaGcupAjP.JPG"
                  alt="Star Wars cabinet side view"
                  className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">Star Wars Cabinet - Side View</h3>
                    <p className="text-purple-200 text-sm">Alternate angle showing classic poster artwork and control panel</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-lg p-12 border-2 border-purple-600/30">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Build Your Dream Cabinet?</h2>
          <p className="text-xl text-purple-200 mb-8">
            Contact us to discuss your custom arcade cabinet project
          </p>
          <a
            href="/contact"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 px-8 rounded-lg transition-colors duration-300"
          >
            Request a Quote
          </a>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-purple-600/30 py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-purple-200">
          <p>&copy; 2026 G&G Arcade. All rights reserved.</p>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-purple-400 transition-colors"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={32} />
          </button>
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.title}
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-6 text-center">
              <h3 className="text-2xl font-bold text-white mb-2">{selectedPhoto.title}</h3>
              <p className="text-purple-200">{selectedPhoto.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
