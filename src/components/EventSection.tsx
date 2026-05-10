import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import Magnetic from "./Magnetic";
import EventDetailModal, { EventDataObject } from "./EventDetailModal";

interface Lead {
  name: string;
  role: string;
  image?: string;
  phone?: string;
}

interface Event {
  id: string;
  title: string;
  type: string;
  description: string;
  icon: string;
  prizePool?: string;
  teamSize?: string;
  rules?: string[];
  leads?: Lead[];
  registerUrl: string;
}

const TECHNICAL_EVENTS: Event[] = [
  {
    id: "royal-rumble",
    title: "ROYAL RUMBLE",
    type: "Technical Battle Royale",
    description: "A high-octane Battle Royale where teams answer technical questions to earn points and attack rival teams. The last team standing wins the crown.",
    icon: "/roman-art/helmet.png",
    prizePool: "₹15,000",
    teamSize: "4 Members",
    rules: [
      "All team members must be present at the venue.",
      "Use of internet or external tools during the technical round is prohibited.",
      "Points are awarded for speed and accuracy.",
      "The referee's decision is final."
    ],
    leads: [
      { name: "Marcus Aurelius", role: "Event Lead", phone: "+91 9876543210" },
      { name: "Lucius Verus", role: "Coordinator", phone: "+91 8765432109" }
    ],
    registerUrl: "https://docs.google.com/forms/d/e/1FAIpQLSd1lCb2Q28g_qxZW00HGZXY6CGyX7mE_RvRSLGtXnnQmPKIXw/viewform?usp=header",
  },
  {
    id: "clash-royal",
    title: "CLASH ROYAL",
    type: "Technical Team Battle",
    description: "Teams solve technical questions to activate troop cards and deploy them against opponents in a strategic head-to-head battle.",
    icon: "/roman-art/shield.png",
    prizePool: "₹10,000",
    teamSize: "2-4 Members",
    rules: [
      "Each team gets 5 troop cards at the start.",
      "Solving easy questions unlocks common troops; hard questions unlock epic troops.",
      "Battles last for 15 minutes max.",
      "Any form of malpractice leads to immediate disqualification."
    ],
    leads: [
      { name: "Julius Caesar", role: "Event Lead", phone: "+91 9998887776" }
    ],
    registerUrl: "https://forms.gle/technical-clash",
  },
  {
    id: "robowars",
    title: "ROBOWARS",
    type: "Virtual Robot Combat",
    description: "Construct virtual robots by selecting bodies and weapons, then battle in a 1v1 elimination bracket to outmaneuver opponents.",
    icon: "/roman-art/ballista.png",
    prizePool: "₹20,000",
    teamSize: "1-2 Members",
    rules: [
      "Robot weight must not exceed the specified limit in the virtual garage.",
      "Only one primary and one secondary weapon allowed.",
      "Matches are 1v1 elimination.",
      "Destruction of the opponent's core yields an instant win."
    ],
    leads: [
      { name: "Augustus", role: "Event Lead", phone: "+91 7776665554" }
    ],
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
    prizePool: "₹5,000",
    teamSize: "Individual",
    rules: [
      "Participants must use their own cameras/phones.",
      "Photos must be unedited or minimally color-corrected.",
      "No watermarks allowed.",
      "Submissions must be made within the 60-minute timeframe."
    ],
    leads: [
      { name: "Virgil", role: "Coordinator", phone: "+91 8887776665" }
    ],
    registerUrl: "https://forms.gle/cultural-photography",
  },
  {
    id: "bec-got-latent",
    title: "BEC'S GOT LATENT",
    type: "Open Talent Showcase",
    description: "An open platform for any student to showcase unique talents—singing, comedy, magic, or instrumental performance.",
    icon: "/roman-art/lyre.png",
    prizePool: "₹8,000",
    teamSize: "1-4 Members",
    rules: [
      "Performances must not exceed 4 minutes.",
      "Props must be arranged by the participants.",
      "No offensive or inappropriate content allowed.",
      "The judging panel's decision is final."
    ],
    leads: [
      { name: "Ovid", role: "Event Lead", phone: "+91 5554443332" }
    ],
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
          const mergeEvents = (defaultEvents: Event[]) => {
            return defaultEvents.map(event => {
              const adminEvent = data.events.find((e: any) => e.id === event.id);
              if (!adminEvent) return event;

              const updatedEvent = { ...event };
              if (adminEvent.description) updatedEvent.description = adminEvent.description;
              if (adminEvent.teamSize) updatedEvent.teamSize = adminEvent.teamSize;
              if (adminEvent.prizePool) updatedEvent.prizePool = adminEvent.prizePool;
              if (adminEvent.rulesContent) {
                updatedEvent.rules = adminEvent.rulesContent.split('\n').filter((r: string) => r.trim() !== '');
              }
              return updatedEvent;
            });
          };

          setTechEvents(mergeEvents(TECHNICAL_EVENTS));
          setCultEvents(mergeEvents(CULTURAL_EVENTS));

          setSelectedEvent(prev => {
            if (!prev) return prev;
            return mergeEvents([prev])[0];
          });
        }
      } catch (e) { }
    }
  }, []);

  const getModalData = (event: Event | null): EventDataObject | null => {
    if (!event) return null;
    return {
      eventId: event.id,
      eventName: event.title,
      eventSubtitle: event.type,
      category: event.type,
      description: {
        fullDescription: event.description,
      },
      prizePool: event.prizePool ? { amount: event.prizePool } : undefined,
      teamSize: event.teamSize ? { value: event.teamSize } : undefined,
      registrationLink: event.registerUrl,
      rules: event.rules,
      contactLeads: event.leads?.map((lead, idx) => ({
        id: `lead-${idx}`,
        name: lead.name,
        role: lead.role,
        image: lead.image,
        phone: lead.phone,
      })),
    };
  };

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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 items-center justify-center">
          {techEvents.map((event, i) => (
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

        <div className="flex flex-wrap justify-center gap-10">
          {cultEvents.map((event, i) => (
            <div key={event.id} className="w-full md:w-[calc(50%-1.25rem)] max-w-xl">
              <EventCard event={event} index={i} onClick={() => setSelectedEvent(event)} />
            </div>
          ))}
        </div>
      </div>

      {/* Event Detail Modal */}
      <EventDetailModal
        eventId={selectedEvent?.id || ''}
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        initialData={getModalData(selectedEvent)}
      />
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
        <div className="relative bg-stone-rome/10 border border-gold/10 p-12 flex flex-col items-center text-center transition-all duration-500 group-hover:border-gold/40 cursor-pointer overflow-hidden backdrop-blur-sm">
          {/* Background patterns */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]" />

          <div className="mb-10 w-48 h-48 relative z-10 transition-transform duration-700 group-hover:scale-110">
            <img
              src={event.icon}
              alt={event.title}
              className="w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]"
            />
          </div>

          <span className="font-heading text-gold tracking-[0.4em] text-[0.7rem] uppercase mb-4 opacity-60">
            {event.type}
          </span>

          <h4 className="font-display text-3xl text-gold-gradient mb-6 tracking-widest">
            {event.title}
          </h4>

          <p className="font-body text-parchment/60 text-base leading-relaxed italic line-clamp-4">
            {event.description}
          </p>

          <div className="mt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <span className="font-heading text-[0.6rem] text-gold tracking-[0.3em] uppercase border-b border-gold/30 pb-1">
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
