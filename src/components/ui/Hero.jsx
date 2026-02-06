import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ name, subtitle, imageUrl }) => {
    return (
        <section className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden">
            {/* Background Image with Parallax effect */}
            <motion.div
                initial={{ scale: 1.1 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, ease: "easeOut" }}
                className="absolute inset-0 z-0"
            >
                <img
                    src={imageUrl || "https://images.unsplash.com/photo-1519370334111-26755743f976?q=80&w=2070&auto=format&fit=crop"}
                    alt={name}
                    className="w-full h-full object-cover filter brightness-[0.4] grayscale-[0.3]"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
            </motion.div>

            {/* Content */}
            <div className="relative z-10 text-center px-4">
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif italic text-primary-foreground mb-4 drop-shadow-2xl">
                        {name}
                    </h1>
                    <div className="h-px w-24 bg-primary mx-auto mb-6" />
                    <p className="text-xl md:text-2xl font-light tracking-[0.3em] uppercase text-primary-foreground/80">
                        {subtitle}
                    </p>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-primary-foreground/50"
            >
                <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
                    <div className="w-1 h-2 bg-current rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
