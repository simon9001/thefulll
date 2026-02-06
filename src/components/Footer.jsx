import { Heart } from "lucide-react";
import { memo, useMemo } from "react";
import { useMemorial } from "../context/MemorialContext";

const Footer = memo(() => {
  const { data } = useMemorial();
  const { memorialInfo } = data;

  const info = useMemo(() => {
    const getVal = (key, def) => {
      if (!memorialInfo) return def;
      return (memorialInfo.find(i => i.key === key) || {}).value || def;
    };
    return {
      name: getVal('name', 'Harison Kibuu Muchiri'),
      subtitle: getVal('subtitle', '1958 — 2025')
    };
  }, [memorialInfo]);

  return (
    <footer className="w-full bg-muted/30 border-t border-border pt-12 pb-16 mt-20 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 flex flex-col items-center text-center gap-6">
        <div className="p-4 rounded-full bg-primary/5 text-primary">
          <Heart className="w-6 h-6 animate-pulse" />
        </div>

        <div className="space-y-2">
          <p className="text-xl font-black tracking-tight text-foreground">{info.name}</p>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted-foreground/60">{info.subtitle}</p>
        </div>

        <div className="h-px w-12 bg-border/50" />

        <div className="text-sm text-muted-foreground max-w-md leading-relaxed">
          This digital memorial was created with love to honor the memory of a father, husband, and friend.
        </div>

        <div className="text-sm text-muted-foreground flex flex-col items-center gap-2">
          <span>© 2025 • Rest in Eternal Peace</span>
          <a href="/admin.html" className="opacity-20 hover:opacity-100 transition-opacity text-[10px] uppercase tracking-widest">Admin Panel</a>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;