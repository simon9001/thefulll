import { motion, AnimatePresence } from "framer-motion";
import { memo, useState } from "react";
import { useMemorial } from "../context/MemorialContext";
import { Music, ChevronDown, ChevronUp, Search } from "lucide-react";

const HymnItem = ({ hymn }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-border/50 rounded-2xl overflow-hidden bg-card/30 backdrop-blur-xs transition-all hover:border-primary/30 shadow-sm">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-6 flex items-center justify-between text-left group"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground leading-tight">
              {hymn.title}
            </h3>
            {hymn.pagenumber && (
              <span className="text-sm font-semibold text-primary/70">Hymn No. {hymn.pagenumber}</span>
            )}
          </div>
        </div>
        {isOpen ? <ChevronUp className="w-6 h-6 text-muted-foreground" /> : <ChevronDown className="w-6 h-6 text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-8 pt-2">
              <div className="h-px bg-border/50 mb-6" />
              <p className="text-lg text-muted-foreground leading-relaxed whitespace-pre-wrap font-serif italic text-center">
                {hymn.lyrics}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default memo(function CP() {
  const { data, loading } = useMemorial();
  const [search, setSearch] = useState("");

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-muted-foreground">Loading hymns...</div>;

  const hymns = data.hymns || [];
  const filteredHymns = hymns.filter(h =>
    h.title?.toLowerCase().includes(search.toLowerCase()) ||
    h.pagenumber?.toString().includes(search)
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full flex flex-col items-center pb-20 pt-10"
    >
      <div className="w-full max-w-4xl px-4">
        <div className="mb-12 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="opacity-60">
            <p className="text-muted-foreground text-lg italic">"Sing to the Lord a new song, for he has done marvelous things."</p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-64">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search hymns..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-muted/50 border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {filteredHymns.map((hymn, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <HymnItem hymn={hymn} />
            </motion.div>
          ))}

          {filteredHymns.length === 0 && (
            <div className="text-center py-20 text-muted-foreground border-2 border-dashed border-border rounded-3xl">
              {search ? "No hymns match your search." : "Hymns will be listed here."}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
});
