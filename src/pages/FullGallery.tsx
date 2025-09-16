import React, { useState, useCallback, useEffect } from "react";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import * as Dialog from "@radix-ui/react-dialog";

// ✅ Dynamically import all images from src/assets/gallery
const imageModules = import.meta.glob("@/assets/gallery/*.{jpeg,jpg,png}", {
  eager: true,
});

const images = Object.keys(imageModules)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((path, index) => {
    const mod = imageModules[path] as { default: string };
    return {
      id: index + 1,
      src: mod.default,
      title: `Memory ${index + 1}`,
    };
  });

const FullGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // ⬇️ Force scroll to top whenever this page mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Next/Prev navigation
  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev! + 1) % images.length);
  }, [activeIndex]);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    setActiveIndex((prev) => (prev! - 1 + images.length) % images.length);
  }, [activeIndex]);

  // Keyboard support
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") setActiveIndex(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex, goNext, goPrev]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <Navigation />

      {/* Gallery Section */}
      <main className="flex-1 py-20 bg-background">
        <div className="container mx-auto px-4">
          {/* Page Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center bg-secondary/10 rounded-full px-4 py-2 mb-4">
              <Camera className="w-4 h-4 text-secondary mr-2" />
              <span className="text-sm font-medium text-secondary">
                Full Gallery
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Explore <span className="block text-gradient">All Memories</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A complete collection of adventures, sports, trekking, events, and
              more.
            </p>
          </div>

          {/* Image Grid */}
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((img, idx) => (
              <div
                key={img.id}
                className="group relative aspect-square rounded-xl overflow-hidden card-hover cursor-pointer"
                onClick={() => setActiveIndex(idx)}
              >
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <p className="text-white text-lg font-semibold">{img.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Lightbox */}
      <Dialog.Root
        open={activeIndex !== null}
        onOpenChange={() => setActiveIndex(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/80 z-40" />
          <Dialog.Content className="fixed inset-0 flex items-center justify-center z-50">
            {activeIndex !== null && (
              <div className="relative flex items-center justify-center w-full h-full">
                {/* Close Button */}
                <button
                  onClick={() => setActiveIndex(null)}
                  className="absolute top-6 right-6 text-white bg-black/60 rounded-full p-2 hover:bg-black/80 z-50"
                >
                  <X className="w-6 h-6" />
                </button>

                {/* Prev Button */}
                <button
                  onClick={goPrev}
                  className="absolute left-4 md:left-10 text-white bg-black/60 rounded-full p-2 hover:bg-black/80 z-50"
                >
                  <ChevronLeft className="w-8 h-8" />
                </button>

                {/* Active Image */}
                <img
                  src={images[activeIndex].src}
                  alt={images[activeIndex].title}
                  className="max-h-[90vh] max-w-[90vw] rounded-lg shadow-lg"
                />

                {/* Next Button */}
                <button
                  onClick={goNext}
                  className="absolute right-4 md:right-10 text-white bg-black/60 rounded-full p-2 hover:bg-black/80 z-50"
                >
                  <ChevronRight className="w-8 h-8" />
                </button>
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
};

export default FullGallery;
