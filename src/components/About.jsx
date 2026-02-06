import { motion } from "framer-motion";
import { memo, useState } from "react";
import { useMemorial } from "../context/MemorialContext";
import Candle from "./ui/Candle";
import { GraduationCap, Heart, Briefcase, Church, Users, Sparkles } from "lucide-react";

const SectionIcon = ({ type }) => {
  switch (type?.toLowerCase()) {
    case 'birth': return <Sparkles className="w-5 h-5" />;
    case 'education': return <GraduationCap className="w-5 h-5" />;
    case 'marriage': return <Heart className="w-5 h-5" />;
    case 'work': return <Briefcase className="w-5 h-5" />;
    case 'church': return <Church className="w-5 h-5" />;
    default: return <Users className="w-5 h-5" />;
  }
};

export default memo(function About() {
  const { data, loading } = useMemorial();

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-muted-foreground">Loading memories...</div>;

  const lifeStory = data.lifeStory || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full flex flex-col items-center"
    >
      <div className="w-full max-w-4xl px-4 py-8 text-center mb-12">
        <Candle />
        <p className="text-lg italic text-muted-foreground max-w-2xl mx-auto leading-relaxed mt-6">
          "I have fought the good fight, I have finished the race, and I have remained faithful." <br className="hidden sm:block" />
          <span className="font-bold opacity-70">— 2 Timothy 4:7</span>
        </p>
      </div>

      {/* Life Story Timeline */}
      <div className="w-full max-w-3xl px-4 pb-20">
        <div className="flex items-center gap-3 mb-10">
          <div className="h-0.5 flex-1 bg-linear-to-r from-transparent to-border"></div>
          <h2 className="text-2xl font-bold uppercase tracking-widest text-primary">Life Story</h2>
          <div className="h-0.5 flex-1 bg-linear-to-l from-transparent to-border"></div>
        </div>

        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-border before:to-transparent">
          {lifeStory.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
            >
              {/* Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-background shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <SectionIcon type={event.sectiontitle} />
              </div>

              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-card/40 backdrop-blur-xs border border-border/50 hover:border-primary/30 transition-colors shadow-sm">
                <h3 className="text-xl font-bold mb-2 text-foreground">{event.sectiontitle}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {event.content}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Fallback if no story yet */}
          {lifeStory.length === 0 && (
            <div className="text-center py-10 text-muted-foreground">
              Sharing his beautiful journey soon.
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
});
