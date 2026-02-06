import React from 'react';

const Candle = () => {
    return (
        <div className="flex flex-col items-center justify-center p-8">
            <div className="relative w-4 h-12 bg-linear-to-r from-neutral-50 via-neutral-200 to-neutral-50 rounded-t-sm shadow-inner group">
                {/* Wick */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-neutral-800" />

                {/* Flame */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-5 h-8 bg-radial-[circle_at_50%_100%] from-white from-0% via-amber-200 via-30% to-orange-500 to-70% rounded-[50%_50%_50%_50%/65%_65%_35%_35%] blur-[0.5px] animate-pulse shadow-[0_0_15px_rgba(251,191,36,0.6)]" />

                {/* Candle Body Shadow/Light */}
                <div className="absolute inset-0 bg-linear-to-r from-black/5 via-transparent to-white/20 rounded-t-sm" />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground animate-pulse">
                In Loving Memory
            </p>
        </div>
    );
};

export default Candle;
