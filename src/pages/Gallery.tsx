import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import JourneyNav from "@/components/JourneyNav";

// UPDATED: Changed from 20 to 25
const PHOTO_COUNT = 25;

const Gallery = () => {
  const [selected, setSelected] = useState<number | null>(null);

  const photos = Array.from({ length: PHOTO_COUNT }, (_, i) => ({
    id: i + 1,
    label: `Photo ${i + 1}`,
    // Ensure images are in public/muse/1.jpg ... public/muse/25.jpg
    src: `/muse/${i + 1}.jpg` 
  }));

  return (
    <PageTransition>
      <div className="min-h-screen flex flex-col items-center px-4 py-12 relative z-10">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
          📸 My Beautiful Muse
        </h2>
        <p className="font-script text-lg text-muted-foreground mb-8">
          Every picture tells a story of your beauty
        </p>

        {/* Photo grid */}
        <div className="max-w-5xl w-full columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3 mb-10">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(photo.id)}
              className="break-inside-avoid cursor-pointer group mb-3"
            >
              <div
                className={`relative overflow-hidden rounded-xl border border-border bg-secondary shadow-sm transition-all duration-300 hover:shadow-lg ${
                  // Varied heights for the Masonry look
                  i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-[1/1]" : "aspect-[3/4]"
                }`}
              >
                <img 
                  src={photo.src} 
                  alt={photo.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    // Fallback placeholder if an image is missing
                    (e.target as HTMLImageElement).src = "https://placehold.co/400x600/pink/white?text=Her+Photo";
                  }}
                />
                
                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="relative max-w-4xl w-full max-h-[90vh] flex flex-col items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setSelected(null)}
                  className="absolute -top-12 right-0 md:top-0 md:-right-12 text-white/70 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                >
                  <X className="w-8 h-8" />
                </button>

                <img 
                  src={`/muse/${selected}.jpg`} 
                  alt={`Photo ${selected}`}
                  className="rounded-lg shadow-2xl max-h-[80vh] w-auto object-contain border-4 border-white/10"
                />

                <p className="mt-4 font-script text-xl text-white/90">
                  You are art. ({selected})
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <JourneyNav />
      </div>
    </PageTransition>
  );
};

export default Gallery;