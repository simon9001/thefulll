import React from 'react';
import { motion } from 'framer-motion';

const Hero = ({ name, subtitle, imageUrl, quote }) => {
    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-20 px-4">
            {/* Background Video */}
            <div className="absolute inset-0 z-0">
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover filter brightness-[0.4]"
                >
                    <source src="/images/background_video.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />
            </div>

            {/* Content Container */}
            <div className="relative z-10 flex flex-col items-center max-w-4xl w-full text-center">
                <motion.h2
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="text-2xl md:text-3xl font-serif italic text-white/90 mb-12"
                >
                    In Loving Memory
                </motion.h2>

                {/* Decorative Photo Frame */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="relative mb-12 group"
                >
                    {/* The actual frame/photo container */}
                    <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-white/20 shadow-2xl z-10 mx-auto">
                        <img
                            src={imageUrl || "/images/portrait.jpg"}
                            alt={name}
                            className="w-full h-full object-cover"
                        />
                    </div>

                </motion.div>

                {/* Information */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.6 }}
                >
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif italic text-white mb-4 drop-shadow-2xl">
                        {name}
                    </h1>
                    <p className="text-xl md:text-2xl font-light tracking-[0.3em] text-white/80 mb-8">
                        {subtitle}
                    </p>
                    <div className="h-px w-24 bg-primary mx-auto mb-8" />
                    <p className="text-lg md:text-xl font-serif italic text-white/70 max-w-2xl mx-auto leading-relaxed">
                        {quote || '"I have fought the good fight, I have finished the race, and I have remained faithful." - 2 Timothy 4:7'}
                    </p>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/30"
            >
                <div className="w-6 h-10 border-2 border-current rounded-full flex justify-center pt-2">
                    <div className="w-1 h-2 bg-current rounded-full" />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
