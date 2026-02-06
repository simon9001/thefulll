import { useEffect, useCallback, memo, useMemo } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Calendar,
  Image,
  Music,
  Heart,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

// Move static data outside component
const navLinks = [
  { to: "#about", icon: BookOpen, text: "Life Story" },
  { to: "#program", icon: Calendar, text: "Program" },
  { to: "#gallery", icon: Image, text: "Gallery" },
  { to: "#hymns", icon: Music, text: "Hymns" },
  { to: "#tributes", icon: Heart, text: "Tributes" },
];

// Animation variants
const navVariants = {
  closed: {
    x: "100%",
    opacity: 0.5,
    transition: {
      type: "spring",
      stiffness: 250,
      damping: 30,
      mass: 0.8,
      when: "afterChildren",
    },
  },
  open: {
    x: "0%",
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 250,
      damping: 30,
      mass: 0.8,
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  closed: { y: 20, opacity: 0 },
  open: { y: 0, opacity: 1 },
};

const overlayVariants = {
  hidden: { opacity: 0, pointerEvents: "none" },
  visible: { opacity: 0.4, pointerEvents: "auto" },
};

// Memoized nav item component
const NavItem = memo(({ link, onNavClick }) => {
  const Icon = link.icon;
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    onNavClick();
  };

  return (
    <motion.li variants={itemVariants} className="w-full">
      <a
        href={link.to}
        onClick={(e) => scrollToSection(e, link.to)}
        className="flex flex-row items-center justify-start gap-4 text-xl font-bold uppercase tracking-widest transition-colors duration-200 py-3 w-full text-foreground/70 hover:text-primary"
      >
        <div className="p-2 rounded-xl bg-muted/50 group-hover:bg-primary/5 transition-colors">
          <Icon className="w-6 h-6 flex-shrink-0" />
        </div>
        <span className="leading-none">{link.text}</span>
      </a>
    </motion.li>
  );
});
NavItem.displayName = "NavItem";

const SideNav = memo(({ open, onClose }) => {
  const location = useLocation();

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Escape") onClose();
  }, [onClose]);

  const handleClickOutside = useCallback((e) => {
    if (!e.target.closest(".side-nav-panel") && !e.target.closest(".hamburger")) {
      onClose();
    }
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown, handleClickOutside]);

  // Memoize nav items
  const navItems = useMemo(() =>
    navLinks.map((link) => (
      <NavItem
        key={link.to}
        link={link}
        onNavClick={onClose}
      />
    )), [onClose]
  );

  return (
    <>
      <motion.div
        initial={false}
        animate={open ? "visible" : "hidden"}
        variants={overlayVariants}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 bg-black/60 z-40 lg:hidden backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.nav
        initial={false}
        animate={open ? "open" : "closed"}
        variants={navVariants}
        className="side-nav-panel fixed top-0 right-0 w-[300px] h-screen bg-card/95 backdrop-blur-xl border-l border-border/50 shadow-2xl z-50 flex flex-col p-8"
        aria-label="Main Navigation"
      >
        <div className="flex items-center justify-between mb-12">
          <span className="text-xl font-black tracking-tighter text-primary">Memorial</span>
          <button
            type="button"
            onClick={onClose}
            className="p-3 rounded-full bg-muted/50 hover:bg-primary/10 text-muted-foreground hover:text-primary transition-all duration-300"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <ul className="flex-1 space-y-4">
          {navItems}
        </ul>

        <div className="mt-auto pt-8 border-t border-border/50">
          <p className="text-xs font-bold text-muted-foreground/50 uppercase tracking-[0.2em] mb-4 text-center">In Loving Memory</p>
          <div className="flex justify-center gap-4 text-primary opacity-40">
            <Heart className="w-5 h-5" />
          </div>
        </div>
      </motion.nav>
    </>
  );
});

SideNav.displayName = "SideNav";

export default SideNav;