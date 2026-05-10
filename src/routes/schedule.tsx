import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import Lenis from "lenis";

export const Route = createFileRoute("/schedule")({
  component: SchedulePage,
});

const SCHEDULE = [
  {
    day: "Day 1",
    date: "May 16, 2026",
    events: [
      { time: "09:00 AM", title: "Inauguration Ceremony", location: "Main Auditorium", type: "General" },
      { time: "11:00 AM", title: "Royal Rumble Prelims", location: "Arena A", type: "Technical" },
      { time: "02:00 PM", title: "Robowars: Round 1", location: "Arena B", type: "Technical" },
      { time: "04:00 PM", title: "Frame the Chaos: Briefing", location: "Design Studio", type: "Cultural" },
      { time: "06:00 PM", title: "Networking Night", location: "Campus Plaza", type: "General" },
    ],
  },
  {
    day: "Day 2",
    date: "May 17, 2026",
    events: [
      { time: "10:00 AM", title: "Clash Royal Finals", location: "Arena A", type: "Technical" },
      { time: "12:00 PM", title: "Robowars: Grand Finale", location: "Arena B", type: "Technical" },
      { time: "03:00 PM", title: "BEC's Got Latent", location: "Open Air Theater", type: "Cultural" },
      { time: "06:00 PM", title: "Award Ceremony", location: "Main Auditorium", type: "General" },
      { time: "08:00 PM", title: "Closing Concert", location: "Main Ground", type: "Cultural" },
    ],
  },
];

function SchedulePage() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="min-h-screen bg-ash text-parchment selection:bg-gold/30">
      <div className="marble-texture opacity-20" />
      
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-[100] backdrop-blur-md border-b border-gold/20 bg-ash/80">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <Link to="/" className="font-display font-black text-gold-gradient tracking-[0.2em] text-lg">
            ⚔ COLOSSEUM
          </Link>
          <Link to="/" className="font-heading text-[0.65rem] tracking-[0.4em] uppercase text-parchment/60 hover:text-gold transition-colors">
            Back to Arena
          </Link>
        </div>
      </nav>

      <main className="relative z-10 pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-20"
          >
            <h1 className="font-display text-5xl md:text-7xl text-gold-gradient uppercase tracking-widest mb-6">
              Event Schedule
            </h1>
            <div className="h-px w-24 bg-gold/30 mx-auto" />
          </motion.div>

          <div className="space-y-20">
            {SCHEDULE.map((day, dayIdx) => (
              <motion.section 
                key={day.day}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: dayIdx * 0.2 }}
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className="p-4 bg-gold/10 border border-gold/20 rounded-sm">
                    <Calendar className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <h2 className="font-display text-3xl text-gold tracking-wider">{day.day}</h2>
                    <p className="font-heading text-[0.7rem] uppercase tracking-[0.3em] text-gold/60">{day.date}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {day.events.map((event, eventIdx) => (
                    <motion.div 
                      key={eventIdx}
                      whileHover={{ x: 10 }}
                      className="group relative flex flex-col md:flex-row md:items-center gap-4 md:gap-8 p-6 bg-stone-rome/20 border border-gold/5 hover:border-gold/30 transition-all"
                    >
                      <div className="flex items-center gap-3 min-w-[120px]">
                        <Clock className="w-4 h-4 text-gold/40" />
                        <span className="font-heading text-sm text-gold tracking-widest">{event.time}</span>
                      </div>
                      
                      <div className="flex-1">
                        <span className={`inline-block px-2 py-0.5 mb-2 text-[0.5rem] font-heading uppercase tracking-widest border ${
                          event.type === 'Technical' ? 'border-cyan-500/30 text-cyan-500/70' : 
                          event.type === 'Cultural' ? 'border-pink-500/30 text-pink-500/70' : 
                          'border-gold/30 text-gold/70'
                        }`}>
                          {event.type}
                        </span>
                        <h3 className="font-display text-xl text-parchment tracking-wide group-hover:text-gold transition-colors">
                          {event.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-2 text-parchment/40">
                        <MapPin className="w-4 h-4" />
                        <span className="font-body text-xs italic">{event.location}</span>
                      </div>

                      {/* Accent Line */}
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold scale-y-0 group-hover:scale-y-100 transition-transform origin-top" />
                    </motion.div>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-ash to-transparent pointer-events-none z-20" />
    </div>
  );
}
