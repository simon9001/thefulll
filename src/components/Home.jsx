import React, { useMemo, useEffect } from 'react';
import Hero from './ui/Hero';
import About from './About';
import Skills from './Skills';
import Projects from './Projects';
import CP from './CP';
import Contact from './Contact';
import { useMemorial } from '../context/MemorialContext';

const Home = () => {
    const { data } = useMemorial();
    const { gallery, memorialInfo } = data;

    // Extract memorial info with defaults
    const info = useMemo(() => {
        const getVal = (key, def) => {
            if (!memorialInfo) return def;
            return (memorialInfo.find(i => i.key === key) || {}).value || def;
        };
        return {
            name: getVal('name', 'Harison Kibuu Muchiri'),
            subtitle: getVal('subtitle', '1958 — 2025'),
            heroImage: getVal('hero_image', ''),
            quote: getVal('quote', '')
        };
    }, [memorialInfo]);

    // Use specific hero image or fallback to first gallery image
    const heroImageUrl = useMemo(() => {
        if (info.heroImage) return info.heroImage;
        if (gallery && gallery.length > 0) return gallery[0].imageurl;
        return null;
    }, [info.heroImage, gallery]);

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <div id="hero">
                <Hero
                    name={info.name}
                    subtitle={info.subtitle}
                    imageUrl={heroImageUrl}
                    quote={info.quote}
                />
            </div>

            {/* Life Story Section */}
            <section id="about" className="py-20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-serif italic text-center mb-12 text-primary">Life Story</h2>
                    <About />
                </div>
            </section>

            {/* Program Section */}
            <section id="program" className="py-20 bg-muted/30 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-serif italic text-center mb-12 text-primary">Funeral Program</h2>
                    <Skills />
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" className="py-20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-serif italic text-center mb-12 text-primary">Photo Gallery</h2>
                    <Projects />
                </div>
            </section>

            {/* Hymns Section */}
            <section id="hymns" className="py-20 bg-muted/30 backdrop-blur-sm">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-serif italic text-center mb-12 text-primary">Sacred Hymns</h2>
                    <CP />
                </div>
            </section>

            {/* Tributes Section */}
            <section id="tributes" className="py-20 pb-40">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-4xl font-serif italic text-center mb-12 text-primary">Shared Tributes</h2>
                    <Contact />
                </div>
            </section>
        </div>
    );
};

export default Home;
