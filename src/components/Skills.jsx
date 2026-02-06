import { motion } from "framer-motion";
import { memo } from "react";
import { useMemorial } from "../context/MemorialContext";
import { Clock, MapPin, Download } from "lucide-react";
import { Clock as ClockIcon, MapPin as MapPinIcon, Download as DownloadIcon } from "lucide-react";

export default memo(function Skills() {
  const { data, loading } = useMemorial();

  if (loading) return <div className="min-h-[80vh] flex items-center justify-center text-muted-foreground">Loading program...</div>;

  const program = data.funeralProgram || [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full flex flex-col items-center pb-20 pt-10"
    >
      <div className="w-full max-w-4xl px-4">
        <div className="mb-12 text-center opacity-60">
          <p className="text-muted-foreground text-lg">Saturday, 8th February 2025</p>
        </div>

        <div className="bg-card/40 backdrop-blur-md rounded-3xl border border-border/50 overflow-hidden shadow-sm">
          {/* Program Info Header */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-b border-border/50">
            <div className="p-6 flex items-center gap-4 border-b md:border-b-0 md:border-r border-border/50">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                <ClockIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Service Start</p>
                <p className="text-xl font-bold">10:00 AM</p>
              </div>
            </div>
            <div className="p-6 flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-primary/10 text-primary">
                <MapPinIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Location</p>
                <p className="text-xl font-bold">ACK St. James Church</p>
              </div>
            </div>
          </div>

          {/* Timeline Body */}
          <div className="p-4 sm:p-8">
            <div className="space-y-0 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px before:h-full before:w-0.5 before:bg-linear-to-b before:from-transparent before:via-border before:to-transparent">
              {program.map((item, idx) => (
                <div key={idx} className="relative pl-12 pb-10 last:pb-0 group">
                  {/* Dot */}
                  <div className="absolute left-0 top-1.5 w-10 h-10 rounded-full border border-border bg-background shadow-sm flex items-center justify-center -translate-x-1/2 group-hover:border-primary/50 group-hover:scale-110 transition-all z-10">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6">
                    <span className="text-sm font-black uppercase tracking-tighter text-primary whitespace-nowrap pt-1">
                      {item.time}
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-foreground mb-1">{item.activity}</h3>
                      {item.details && (
                        <p className="text-muted-foreground leading-relaxed italic">
                          {item.details}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {program.length === 0 && (
              <div className="text-center py-10 text-muted-foreground">
                Program details will be available soon.
              </div>
            )}
          </div>
        </div>

        {/* Eulogy Download Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 p-8 rounded-3xl bg-linear-to-br from-primary/5 to-primary/10 border border-primary/20 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-2xl font-bold mb-2">Order of Service</h3>
            <p className="text-muted-foreground italic">Download the full eulogy and program booklet (PDF).</p>
          </div>
          <a
            href="#"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-bold shadow-lg hover:shadow-primary/20 hover:scale-105 transition-all flex items-center gap-2"
            onClick={(e) => e.preventDefault()}
          >
            <DownloadIcon className="w-5 h-5" />
            Download PDF
          </a>
        </motion.div>
      </div>
    </motion.div>
  );
});
