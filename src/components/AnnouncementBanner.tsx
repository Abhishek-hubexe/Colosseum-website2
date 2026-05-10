import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Megaphone } from "lucide-react";

export default function AnnouncementBanner() {
  const [data, setData] = useState({ enabled: false, text: "" });

  useEffect(() => {
    const saved = localStorage.getItem("colosseum_admin_data");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.announcement) setData(parsed.announcement);
      } catch (e) {}
    }
  }, []);

  if (!data.enabled) return null;

  return (
    <div className="w-full bg-gold py-2 relative overflow-hidden z-[110]">
      <div className="flex whitespace-nowrap animate-scroll">
        <div className="flex items-center gap-8 px-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center gap-3">
              <Megaphone size={14} className="text-ash" />
              <span className="font-heading text-[0.65rem] text-ash uppercase tracking-widest font-bold">
                {data.text}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
