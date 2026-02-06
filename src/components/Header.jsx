import React, { memo, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { Sun, Moon, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { useMemorial } from "../context/MemorialContext";

const headerVariants = {
  hidden: { y: -100, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 120,
      damping: 20,
    },
  },
};

const navLinks = [
  { to: "#about", label: "Life Story" },
  { to: "#program", label: "Program" },
  { to: "#gallery", label: "Gallery" },
  { to: "#hymns", label: "Hymns" },
  { to: "#tributes", label: "Tributes" },
];

const Header = memo(({ toggleTheme, currentTheme, onHamburgerClick }) => {
  const { data } = useMemorial();
  const { memorialInfo } = data;
  const { name, heroImage } = useMemo(() => {
    if (!memorialInfo) return { name: "Harison Kibuu Muchiri", heroImage: "" };
    const getVal = (key, def) => (memorialInfo.find(i => i.key === key) || {}).value || def;
    return {
      name: getVal('name', 'Harison Kibuu Muchiri'),
      heroImage: getVal('hero_image', '')
    };
  }, [memorialInfo]);

  const handleThemeToggle = useCallback((e) => {
    toggleTheme();
    e.currentTarget.blur();
  }, [toggleTheme]);

  const ThemeIcon = useMemo(() => (currentTheme === "light" ? Moon : Sun), [currentTheme]);
  const themeAriaLabel = useMemo(() => `Switch to ${currentTheme === "light" ? "dark" : "light"} mode`, [currentTheme]);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      variants={headerVariants}
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-8 py-3 bg-muted/80 dark:bg-muted/50 backdrop-blur-md shadow-md border-b border-border/40"
      style={{ willChange: "transform", transform: "translate3d(0, 0, 0)" }}
    >
      <Link to="/" onClick={(e) => scrollToSection(e, '#hero')} className="flex items-center gap-3 group">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/50 group-hover:border-primary transition-colors">
          <img
            src={heroImage || "/images/portrait.jpg"}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-lg sm:text-xl font-serif italic text-primary select-none group-hover:opacity-80 transition">
          {name}
        </span>
      </Link>

      <div className="flex items-center gap-4 lg:gap-8">
        {/* Eternal Flame (Simplified) */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
          <div className="relative w-3 h-3">
            <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75" />
            <div className="relative w-3 h-3 bg-primary rounded-full" />
          </div>
          <span className="text-xs font-medium uppercase tracking-widest text-primary/80">Eternal Flame</span>
        </div>

        <nav className="hidden min-[935px]:flex gap-2 sm:gap-4 md:gap-6 items-center">
          {navLinks.map(link => {
            return (
              <a
                key={link.to}
                href={link.to}
                onClick={(e) => scrollToSection(e, link.to)}
                className="px-3 py-1.5 rounded-md text-base font-medium transition-colors duration-150 text-muted-foreground hover:text-primary hover:bg-primary/5"
              >
                {link.label}
              </a>
            );
          })}
          <button
            onClick={handleThemeToggle}
            type="button"
            className="ml-2 p-2 rounded-full text-muted-foreground hover:text-primary transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 will-change-transform"
            aria-label={themeAriaLabel}
          >
            <ThemeIcon className="w-6 h-6" />
          </button>
        </nav>

        <div className="flex max-[934px]:flex hidden items-center gap-2">
          <button
            onClick={handleThemeToggle}
            type="button"
            className="p-2 rounded-full text-muted-foreground hover:text-primary transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 will-change-transform"
            aria-label={themeAriaLabel}
          >
            <ThemeIcon className="w-6 h-6" />
          </button>
          <button
            type="button"
            onClick={onHamburgerClick}
            aria-label="Open menu"
            className="ml-1 flex items-center justify-center w-14 h-14 rounded-full hover:bg-primary/10 active:scale-95 transition"
          >
            <Menu className="w-9 h-9 text-primary" />
          </button>
        </div>
      </div>
    </motion.header>
  );
});

Header.displayName = "Header";

export default Header;