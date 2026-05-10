import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Magnetic from "./Magnetic";

interface Event {
  id: string;
  title: string;
  type: string;
  description: string;
  icon: string;
  videoUrl: string;
  registerUrl: string;
  coordinators?: string[];
}

const TECHNICAL_EVENTS: Event[] = [
  {
    id: "royal-rumble",
    title: "ROYAL RUMBLE",
    type: "Technical Battle Royale",
    description: "A high-octane Battle Royale where teams answer technical questions to earn points and attack rival teams. The last team standing wins the crown.",
    icon: "/roman-art/helmet.png",
    videoUrl: "/hero-video.mp4",
    registerUrl: "https://forms.gle/technical-rumble",
  },
  {
    id: "clash-royal",
    title: "CLASH ROYAL",
    type: "Technical Team Battle",
    description: "Teams solve technical questions to activate troop cards and deploy them against opponents in a strategic head-to-head battle.",
    icon: "/roman-art/shield.png",
    videoUrl: "/hero-video.mp4",
    registerUrl: "https://forms.gle/technical-clash",
  },
  {
    id: "robowars",
    title: "ROBOWARS",
    type: "Virtual Robot Combat",
    description: "Construct virtual robots by selecting bodies and weapons, then battle in a 1v1 elimination bracket to outmaneuver opponents.",
    icon: "/roman-art/ballista.png",
    videoUrl: "/hero-video.mp4",
    registerUrl: "https://forms.gle/technical-robowars",
  },
];

const CULTURAL_EVENTS: Event[] = [
  {
    id: "frame-the-chaos",
    title: "FRAME THE CHAOS",
    type: "Photography Sprint",
    description: "A 60-minute photography sprint across the campus to capture beauty, stillness, and meaning in the chaos of the festival.",
    icon: "/roman-art/mosaic.png",
    videoUrl: "/hero-video.mp4",
    registerUrl: "https://forms.gle/cultural-photography",
  },
  {
    id: "bec-got-latent",
    title: "BEC'S GOT LATENT",
    type: "Open Talent Showcase",
    description: "An open platform for any student to showcase unique talents—singing, comedy, magic, or instrumental performance.",
    icon: "/roman-art/lyre.png",
    videoUrl: "/hero-video.mp4",
    registerUrl: "https://forms.gle/cultural-talent",
  },
];

export default function EventSection() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [techEvents, setTechEvents] = useState(TECHNICAL_EVENTS);
  const [cultEvents, setCultEvents] = useState(CULTURAL_EVENTS);

  useEffect(() => {
    const saved = localStorage.getItem("colosseum_admin_data");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (data.events) {
          // Update leads/coordinators if needed, but here we mainly show the events
          // For now, let's just use the hardcoded structure but allow extending
        }
      } catch (e) {}
    }
  }, []);

  return (
    <div className="w-full py-20 px-6">
      {/* Technical Events */}
      <div className="max-w-7xl mx-auto mb-32">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 border border-gold/30 rounded-full mb-4"
          >
            <span className="font-heading text-gold text-[0.6rem] uppercase tracking-[0.3em]">The Arena</span>
          </motion.div>
          <h3 className="font-display text-4xl md:text-6xl text-gold-gradient uppercase tracking-widest">
            Technical Events
          </h3>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 items-center justify-center">
          {TECHNICAL_EVENTS.map((event, i) => (
            <EventCard key={event.id} event={event} index={i} onClick={() => setSelectedEvent(event)} />
          ))}
        </div>
      </div>

      {/* Cultural Events */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 border border-gold/30 rounded-full mb-4"
          >
            <span className="font-heading text-gold text-[0.6rem] uppercase tracking-[0.3em]">The Stage</span>
          </motion.div>
          <h3 className="font-display text-4xl md:text-6xl text-gold-gradient uppercase tracking-widest">
            Cultural Events
          </h3>
        </div>
        
        <div className="flex flex-wrap justify-center gap-8">
          {CULTURAL_EVENTS.map((event, i) => (
            <div key={event.id} className="w-full md:w-[calc(50%-1rem)] max-w-lg">
              <EventCard event={event} index={i} onClick={() => setSelectedEvent(event)} />
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            key="video-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-ash/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
          >
            <div className="relative w-full max-w-6xl aspect-video bg-black border border-gold/20 shadow-[0_0_100px_rgba(212,175,55,0.2)] overflow-hidden">
              <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-6 right-6 z-10 p-2 bg-ash/50 border border-gold/20 rounded-full text-gold hover:bg-gold hover:text-ash transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="absolute inset-0 flex flex-col md:flex-row">
                <div className="w-full md:w-2/3 h-full bg-black relative">
                  <video 
                    src={selectedEvent.videoUrl} 
                    className="w-full h-full object-cover"
                    autoPlay 
                    controls
                    playsInline
                    onError={(e) => {
                      (e.target as HTMLVideoElement).src = "https://www.w3schools.com/html/mov_bbb.mp4"; // Fallback
                    }}
                  />
                </div>
                <div className="w-full md:w-1/3 p-8 flex flex-col justify-center bg-stone-rome/20">
                  <span className="font-heading text-gold text-[0.7rem] uppercase tracking-[0.4em] mb-4">
                    {selectedEvent.type}
                  </span>
                  <h4 className="font-display text-3xl text-parchment mb-6 tracking-wider">
                    {selectedEvent.title}
                  </h4>
                  <p className="font-body text-parchment/70 text-sm leading-relaxed mb-8 italic">
                    {selectedEvent.description}
                  </p>
                  <a 
                    href={selectedEvent.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-center gap-3 py-4 bg-gold text-ash font-heading text-xs tracking-[0.3em] uppercase hover:bg-white transition-all"
                  >
                    Register Now <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EventCard({ event, index, onClick }: { event: Event; index: number; onClick: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      viewport={{ once: true }}
      className="group relative"
      onClick={onClick}
    >
      <Magnetic strength={0.2}>
        <div className="relative bg-stone-rome/10 border border-gold/10 p-10 flex flex-col items-center text-center transition-all duration-500 group-hover:border-gold/40 cursor-pointer overflow-hidden backdrop-blur-sm">
          {/* Background patterns */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]" />
          
          <div className="mb-10 w-24 h-24 relative z-10 transition-transform duration-700 group-hover:scale-110">
            <img 
              src={event.icon} 
              alt={event.title} 
              className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]" 
            />
          </div>
          
          <span className="font-heading text-gold tracking-[0.4em] text-[0.6rem] uppercase mb-4 opacity-60">
            {event.type}
          </span>
          
          <h4 className="font-display text-2xl text-gold-gradient mb-6 tracking-widest">
            {event.title}
          </h4>
          
          <p className="font-body text-parchment/60 text-sm leading-relaxed italic line-clamp-3">
            {event.description}
          </p>

          <div className="mt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="font-heading text-[0.55rem] text-gold tracking-[0.3em] uppercase border-b border-gold/30 pb-1">
              Explore Event
            </span>
          </div>

          {/* Decorative corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-gold/20 transition-all duration-500 group-hover:w-12 group-hover:h-12 group-hover:border-gold/40" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-gold/20 transition-all duration-500 group-hover:w-12 group-hover:h-12 group-hover:border-gold/40" />
        </div>
      </Magnetic>
      
      {/* Hover Glow */}
      <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-3xl -z-10" />
    </motion.div>
  );
}
