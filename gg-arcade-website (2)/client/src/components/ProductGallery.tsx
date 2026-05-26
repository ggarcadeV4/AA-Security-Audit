import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

const CABINET_IMAGES: GalleryImage[] = [
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/uwxjmJkGjWTkVaXh.jpg",
    alt: "Tekken themed 2-player arcade cabinet with custom artwork",
    title: "Tekken Fighting Cabinet",
  },
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/KDCaMbmOCPeGaAym.JPG",
    alt: "Star Wars themed 2-player cabinet with X-Wing and Death Star artwork",
    title: "Star Wars Cabinet",
  },
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/xeCiMNdOKNYtczKI.JPG",
    alt: "Star Wars themed 2-player arcade cabinet with classic poster artwork",
    title: "Star Wars Cabinet",
  },
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/ivwKeOxySKAdMPpC.jpg",
    alt: "Harley-Davidson themed 4-player control panel",
    title: "Harley-Davidson 4-Player Panel",
  },
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/TjONlcQZuzcShzdk.JPG",
    alt: "4-player control panel close-up with joystick and buttons",
    title: "4-Player Control Panel Detail",
  },
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/qtfWsPEoHLnNyyCP.JPG",
    alt: "Dragon Ball Z themed 4-player arcade cabinet with yellow trim",
    title: "Dragon Ball Z 4-Player Cabinet",
  },
  {
    src: "https://files.manuscdn.com/user_upload_by_module/session_file/310419663026804586/FxfPFPyDljEIUGuY.jpg",
    alt: "Street Fighter/Dragon Ball Z themed 4-player cabinet with 3rd Strike marquee",
    title: "Street Fighter 4-Player Cabinet",
  },
  {
    src: "/images/cabinets/IMG_4154.JPG",
    alt: "One Punch Man themed arcade cabinet",
    title: "One Punch Man Cabinet",
  },
  {
    src: "/images/cabinets/IMG_4070.JPG",
    alt: "Star Wars themed arcade cabinet with LED marquee",
    title: "Star Wars Cabinet",
  },
  {
    src: "/images/cabinets/IMG_4048.JPG",
    alt: "Classic arcade cabinet with LED marquee displaying 1944",
    title: "Classic LED Marquee Cabinet",
  },
  {
    src: "/images/cabinets/IMG_4160.JPG",
    alt: "Dragon Ball Z cabinet control panel detail",
    title: "Control Panel Detail",
  },
  {
    src: "/images/cabinets/IMG_4147.JPG",
    alt: "Arcade cabinet joystick and button detail",
    title: "Joystick & Buttons",
  },
  {
    src: "/images/cabinets/IMG_4159.JPG",
    alt: "Cabinet marquee display with Shenron dragon artwork",
    title: "Marquee Display",
  },
  {
    src: "/images/cabinets/IMG_4143(1).JPG",
    alt: "Arcade components and wiring",
    title: "Quality Components",
  },
];

export default function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const openImage = (index: number) => {
    setSelectedImage(index);
  };

  const closeImage = () => {
    setSelectedImage(null);
  };

  const nextImage = () => {
    if (selectedImage !== null) {
      setSelectedImage((selectedImage + 1) % CABINET_IMAGES.length);
    }
  };

  const prevImage = () => {
    if (selectedImage !== null) {
      setSelectedImage(
        (selectedImage - 1 + CABINET_IMAGES.length) % CABINET_IMAGES.length
      );
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {CABINET_IMAGES.map((image, index) => (
          <Card
            key={index}
            className="overflow-hidden bg-gray-900 border-purple-600 hover:border-pink-500 transition-all cursor-pointer group"
            onClick={() => openImage(index)}
          >
            <CardContent className="p-0">
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="text-white font-bold text-lg">{image.title}</h3>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={selectedImage !== null} onOpenChange={closeImage}>
        <DialogContent className="max-w-5xl bg-black border-purple-600 p-0">
          {selectedImage !== null && (
            <div className="relative">
              <img
                src={CABINET_IMAGES[selectedImage].src}
                alt={CABINET_IMAGES[selectedImage].alt}
                className="w-full h-auto max-h-[90vh] object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6">
                <h3 className="text-white font-bold text-2xl">
                  {CABINET_IMAGES[selectedImage].title}
                </h3>
                <p className="text-gray-300 text-sm mt-1">
                  {CABINET_IMAGES[selectedImage].alt}
                </p>
              </div>
              
              {/* Navigation Arrows */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-purple-600/80 hover:bg-purple-600 text-white p-3 rounded-full transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-purple-600/80 hover:bg-purple-600 text-white p-3 rounded-full transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
