import { motion, AnimatePresence } from "framer-motion";
import { memo, useState } from "react";
import { useMemorial } from "../context/MemorialContext";
import { X, Maximize2, Calendar } from "lucide-react";

export default memo(function Projects() {
  const { data, loading } = useMemorial();
  const [selectedImg, setSelectedImg] = useState(null);

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-muted-foreground">Loading gallery...</div>;

  const gallery = data.gallery || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full flex flex-col items-center pb-20 pt-10"
    >
      <div className="w-full max-w-6xl px-4">
        <div className="mb-12 text-center opacity-60">
          <p className="text-muted-foreground text-lg">Capturing the precious moments of a life well-lived.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.map((img, idx) => (
            <motion.div
              key={img.id || idx}
              layoutId={`img-${img.id || idx}`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => setSelectedImg(img)}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-muted cursor-pointer border border-border/50 shadow-sm hover:shadow-xl transition-all"
            >
              <img
                src={img.imageurl}
                alt={img.caption}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <p className="text-white font-bold text-lg mb-1 line-clamp-2">{img.caption}</p>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>{img.date || 'Memory'}</span>
                </div>
                <div className="absolute top-4 right-4 p-2 rounded-full bg-white/20 backdrop-blur-md text-white">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {gallery.length === 0 && (
          <div className="text-center py-20 text-muted-foreground border-2 border-dashed border-border rounded-3xl">
            No photos added to the gallery yet.
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/95 backdrop-blur-lg"
            onClick={() => setSelectedImg(null)}
          >
            <button
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors z-10"
              onClick={() => setSelectedImg(null)}
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              layoutId={`img-${selectedImg.id}`}
              className="relative max-w-5xl w-full h-full flex flex-col justify-center gap-4"
              onClick={e => e.stopPropagation()}
            >
              <img
                src={selectedImg.imageurl}
                alt={selectedImg.caption}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />
              <div className="text-center text-white px-4">
                <h3 className="text-xl sm:text-2xl font-bold mb-2">{selectedImg.caption}</h3>
                <p className="text-white/60">{selectedImg.date || 'Memory'}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
});