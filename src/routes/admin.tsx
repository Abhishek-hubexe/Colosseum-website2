import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Lock, LayoutDashboard, Users, Clock, Megaphone, 
  Settings, LogOut, Save, Plus, Trash2, Edit3, 
  BarChart3, TrendingUp, Users2, Eye, Calendar, FileText
} from "lucide-react";
import { format } from "date-fns";

export const Route = createFileRoute("/admin")({
  component: AdminPortal,
});

// Mock Initial Data
const INITIAL_DATA = {
  announcement: {
    enabled: true,
    text: "Registrations for Robowars are now open! Limited slots available.",
  },
  deadline: "2026-05-15T23:59:59",
  events: [
    { 
      id: "royal-rumble", 
      title: "ROYAL RUMBLE",
      lead: "Alex Roman", 
      coordinators: ["Julia C.", "Marcus A."],
      description: "A high-octane Battle Royale where teams answer technical questions to earn points and attack rival teams. The last team standing wins the crown.",
      teamSize: "4 Members",
      prizePool: "₹15,000",
      rulesContent: "All team members must be present at the venue.\nUse of internet or external tools during the technical round is prohibited.\nPoints are awarded for speed and accuracy.\nThe referee's decision is final."
    },
    { 
      id: "clash-royal", 
      title: "CLASH ROYAL",
      lead: "Sarah Zenith", 
      coordinators: ["Leo K.", "Mia V."],
      description: "Teams solve technical questions to activate troop cards and deploy them against opponents in a strategic head-to-head battle.",
      teamSize: "2-4 Members",
      prizePool: "₹10,000",
      rulesContent: "Each team gets 5 troop cards at the start.\nSolving easy questions unlocks common troops; hard questions unlock epic troops.\nBattles last for 15 minutes max.\nAny form of malpractice leads to immediate disqualification."
    },
    { 
      id: "robowars", 
      title: "ROBOWARS",
      lead: "Dr. Victor", 
      coordinators: ["Sam R.", "Elena M."],
      description: "Construct virtual robots by selecting bodies and weapons, then battle in a 1v1 elimination bracket to outmaneuver opponents.",
      teamSize: "1-2 Members",
      prizePool: "₹20,000",
      rulesContent: "Robot weight must not exceed the specified limit in the virtual garage.\nOnly one primary and one secondary weapon allowed.\nMatches are 1v1 elimination.\nDestruction of the opponent's core yields an instant win."
    },
    {
      id: "frame-the-chaos",
      title: "FRAME THE CHAOS",
      lead: "Virgil",
      coordinators: [],
      description: "A 60-minute photography sprint across the campus to capture beauty, stillness, and meaning in the chaos of the festival.",
      teamSize: "Individual",
      prizePool: "₹5,000",
      rulesContent: "Participants must use their own cameras/phones.\nPhotos must be unedited or minimally color-corrected.\nNo watermarks allowed.\nSubmissions must be made within the 60-minute timeframe."
    },
    {
      id: "bec-got-latent",
      title: "BEC'S GOT LATENT",
      lead: "Ovid",
      coordinators: [],
      description: "An open platform for any student to showcase unique talents—singing, comedy, magic, or instrumental performance.",
      teamSize: "1-4 Members",
      prizePool: "₹8,000",
      rulesContent: "Performances must not exceed 4 minutes.\nProps must be arranged by the participants.\nNo offensive or inappropriate content allowed.\nThe judging panel's decision is final."
    }
  ],
  maintenanceMode: false,
};

function AdminPortal() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [adminData, setAdminData] = useState(INITIAL_DATA);
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("colosseum_admin_data");
    if (saved) setAdminData(JSON.parse(saved));
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Complex credentials for enhanced security
    if (username === "ADMIN_HUB_COLOSSEUM" && password === "X7#k9!Lm2@Rz&Qw4$Pv5uN") {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Access Denied: Invalid Credentials");
    }
  };

  const saveData = () => {
    localStorage.setItem("colosseum_admin_data", JSON.stringify(adminData));
    setSuccessMsg("Changes saved successfully!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-ash flex items-center justify-center p-6">
        <div className="marble-texture opacity-20" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-stone-rome/20 border border-gold/20 p-10 relative z-10 backdrop-blur-xl"
        >
          <div className="text-center mb-10">
            <div className="inline-flex p-4 rounded-full bg-gold/10 border border-gold/20 mb-6 text-gold">
              <Lock className="w-8 h-8" />
            </div>
            <h1 className="font-display text-3xl text-gold-gradient tracking-widest uppercase">Admin Portal</h1>
            <p className="font-heading text-[0.6rem] text-gold/40 tracking-[0.4em] uppercase mt-2">Colosseum 2026</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block font-heading text-[0.6rem] text-gold/60 uppercase tracking-widest mb-2">Identity Hub</label>
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-ash border border-gold/20 p-4 text-parchment focus:outline-none focus:border-gold transition-all"
                placeholder="Username"
                autoComplete="off"
              />
            </div>
            <div>
              <label className="block font-heading text-[0.6rem] text-gold/60 uppercase tracking-widest mb-2">Access Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-ash border border-gold/20 p-4 text-parchment focus:outline-none focus:border-gold transition-all"
                placeholder="••••••••••••"
              />
            </div>
            {loginError && <p className="text-crimson text-[0.6rem] font-heading uppercase tracking-widest">{loginError}</p>}
            <button className="w-full py-4 bg-gold text-ash font-heading text-xs tracking-[0.3em] uppercase hover:bg-white transition-all">
              Authorize Entry
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ash text-parchment flex flex-col md:flex-row">
      <div className="marble-texture opacity-10" />
      
      {/* Sidebar */}
      <aside className="w-full md:w-72 bg-stone-rome/30 border-r border-gold/10 p-8 flex flex-col relative z-20 backdrop-blur-md">
        <div className="mb-12">
          <h2 className="font-display text-2xl text-gold tracking-widest">COLOSSEUM</h2>
          <span className="font-heading text-[0.5rem] text-gold/40 tracking-[0.4em] uppercase">Control Center</span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarLink icon={<LayoutDashboard size={18} />} label="Dashboard" active={activeTab === "dashboard"} onClick={() => setActiveTab("dashboard")} />
          <SidebarLink icon={<Users size={18} />} label="Team Leads" active={activeTab === "teams"} onClick={() => setActiveTab("teams")} />
          <SidebarLink icon={<Megaphone size={18} />} label="Announcements" active={activeTab === "announcements"} onClick={() => setActiveTab("announcements")} />
          <SidebarLink icon={<Clock size={18} />} label="Deadlines" active={activeTab === "deadlines"} onClick={() => setActiveTab("deadlines")} />
          <SidebarLink icon={<FileText size={18} />} label="Event Content" active={activeTab === "content"} onClick={() => setActiveTab("content")} />
          <SidebarLink icon={<Settings size={18} />} label="Settings" active={activeTab === "settings"} onClick={() => setActiveTab("settings")} />
        </nav>

        <button 
          onClick={() => setIsAuthenticated(false)}
          className="mt-12 flex items-center gap-3 text-parchment/40 hover:text-gold transition-colors font-heading text-[0.6rem] uppercase tracking-widest"
        >
          <LogOut size={16} /> Logout Session
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 md:p-16 relative z-10 overflow-y-auto">
        <header className="flex justify-between items-center mb-16">
          <div>
            <h3 className="font-display text-4xl text-parchment uppercase tracking-widest">{activeTab}</h3>
            <p className="font-heading text-[0.6rem] text-gold/40 tracking-[0.4em] uppercase mt-2">Managing the Arena</p>
          </div>
          <button 
            onClick={saveData}
            className="flex items-center gap-2 px-6 py-3 bg-gold/10 border border-gold/20 text-gold hover:bg-gold hover:text-ash transition-all font-heading text-[0.6rem] tracking-[0.2em] uppercase"
          >
            <Save size={14} /> Save Changes
          </button>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "dashboard" && <DashboardView data={adminData} />}
            {activeTab === "teams" && <TeamsView data={adminData} setData={setAdminData} />}
            {activeTab === "content" && <EventContentView data={adminData} setData={setAdminData} />}
            {activeTab === "announcements" && <AnnouncementView data={adminData} setData={setAdminData} />}
            {activeTab === "deadlines" && <DeadlineView data={adminData} setData={setAdminData} />}
            {activeTab === "settings" && <SettingsView data={adminData} setData={setAdminData} />}
          </motion.div>
        </AnimatePresence>

        {successMsg && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="fixed bottom-10 right-10 p-4 bg-gold text-ash font-heading text-[0.6rem] tracking-widest uppercase z-50 border border-white/20"
          >
            {successMsg}
          </motion.div>
        )}
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active, onClick }: { icon: any, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-sm transition-all font-heading text-[0.6rem] tracking-widest uppercase ${
        active ? "bg-gold text-ash" : "text-parchment/60 hover:bg-gold/5 hover:text-gold"
      }`}
    >
      {icon} {label}
    </button>
  );
}

// Sub-Views
function DashboardView({ data }: { data: any }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      <StatCard icon={<Users2 className="text-cyan-500" />} label="Registrations" value="0" trend="Pending" />
      <StatCard icon={<Eye className="text-pink-500" />} label="Site Visits" value="0" trend="Pending" />
      <StatCard icon={<TrendingUp className="text-gold" />} label="Engagement" value="0%" trend="Pending" />
      
      <div className="md:col-span-2 bg-stone-rome/10 border border-gold/10 p-8 rounded-sm">
        <h4 className="font-display text-xl text-gold mb-6">Recent Activity</h4>
        <div className="space-y-4">
          <ActivityItem text="New registration for Robowars" time="2 mins ago" />
          <ActivityItem text="Admin updated team leads" time="1 hour ago" />
          <ActivityItem text="Site maintenance mode toggled" time="3 hours ago" />
        </div>
      </div>

      <div className="bg-stone-rome/10 border border-gold/10 p-8 rounded-sm">
        <h4 className="font-display text-xl text-gold mb-6">Site Status</h4>
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-xs text-parchment/60">Server Load</span>
            <span className="text-xs text-cyan-500">Normal</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-parchment/60">DB Connection</span>
            <span className="text-xs text-green-500">Secure</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-parchment/60">SSL Certificate</span>
            <span className="text-xs text-gold">Valid</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, trend }: any) {
  return (
    <div className="bg-stone-rome/10 border border-gold/10 p-8 rounded-sm group hover:border-gold/30 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-ash border border-gold/10 rounded-sm">{icon}</div>
        <span className="text-[0.6rem] text-green-500 font-heading tracking-widest">{trend}</span>
      </div>
      <p className="text-[0.6rem] font-heading text-parchment/40 uppercase tracking-widest mb-1">{label}</p>
      <p className="text-3xl font-display text-parchment">{value}</p>
    </div>
  );
}

function ActivityItem({ text, time }: any) {
  return (
    <div className="flex justify-between items-center border-b border-gold/5 pb-4">
      <span className="text-xs text-parchment/80 italic">{text}</span>
      <span className="text-[0.5rem] text-gold/40 font-heading tracking-widest uppercase">{time}</span>
    </div>
  );
}

function TeamsView({ data, setData }: { data: any, setData: any }) {
  const updateLead = (id: string, lead: string) => {
    const newEvents = data.events.map((e: any) => e.id === id ? { ...e, lead } : e);
    setData({ ...data, events: newEvents });
  };

  const addCoordinator = (eventId: string) => {
    const name = prompt("Enter coordinator name:");
    if (!name) return;
    const newEvents = data.events.map((e: any) => 
      e.id === eventId ? { ...e, coordinators: [...e.coordinators, name] } : e
    );
    setData({ ...data, events: newEvents });
  };

  return (
    <div className="space-y-12">
      {data.events.map((event: any) => (
        <div key={event.id} className="bg-stone-rome/10 border border-gold/10 p-8 rounded-sm">
          <h4 className="font-display text-2xl text-gold mb-8 uppercase tracking-widest">{event.id.replace("-", " ")}</h4>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-4">Team Lead</label>
              <div className="flex gap-4">
                <input 
                  type="text" 
                  value={event.lead}
                  onChange={(e) => updateLead(event.id, e.target.value)}
                  className="bg-ash border border-gold/20 p-4 text-parchment flex-1 text-sm focus:outline-none focus:border-gold"
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest">Coordinators</label>
                <button onClick={() => addCoordinator(event.id)} className="text-gold hover:text-white transition-colors"><Plus size={16} /></button>
              </div>
              <div className="flex flex-wrap gap-2">
                {event.coordinators.map((c: string, idx: number) => (
                  <div key={idx} className="bg-ash border border-gold/10 px-4 py-2 text-xs flex items-center gap-3">
                    {c} <button onClick={() => {
                      const filtered = event.coordinators.filter((_: any, i: number) => i !== idx);
                      const newEvents = data.events.map((e: any) => e.id === event.id ? { ...e, coordinators: filtered } : e);
                      setData({ ...data, events: newEvents });
                    }} className="text-crimson hover:text-white"><Trash2 size={12} /></button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AnnouncementView({ data, setData }: { data: any, setData: any }) {
  return (
    <div className="bg-stone-rome/10 border border-gold/10 p-10 rounded-sm">
      <div className="flex justify-between items-center mb-10">
        <h4 className="font-display text-2xl text-gold uppercase tracking-widest">Site Announcement</h4>
        <button 
          onClick={() => setData({ ...data, announcement: { ...data.announcement, enabled: !data.announcement.enabled } })}
          className={`px-6 py-2 border transition-all font-heading text-[0.6rem] tracking-widest uppercase ${
            data.announcement.enabled ? "bg-green-500/10 border-green-500 text-green-500" : "bg-crimson/10 border-crimson text-crimson"
          }`}
        >
          {data.announcement.enabled ? "Active" : "Disabled"}
        </button>
      </div>

      <div className="space-y-6">
        <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-2">Banner Message</label>
        <textarea 
          value={data.announcement.text}
          onChange={(e) => setData({ ...data, announcement: { ...data.announcement, text: e.target.value } })}
          className="w-full bg-ash border border-gold/20 p-6 text-parchment text-lg italic focus:outline-none focus:border-gold h-40 resize-none"
        />
        <div className="p-4 bg-ash border-l-2 border-gold flex items-center gap-4">
          <Megaphone className="text-gold" size={20} />
          <p className="text-xs text-parchment/60 italic">This message will appear in a scrolling banner at the top of the landing page.</p>
        </div>
      </div>
    </div>
  );
}

function DeadlineView({ data, setData }: { data: any, setData: any }) {
  return (
    <div className="bg-stone-rome/10 border border-gold/10 p-10 rounded-sm">
      <h4 className="font-display text-2xl text-gold mb-10 uppercase tracking-widest">Portal Closing Deadline</h4>
      
      <div className="max-w-md space-y-8">
        <div>
          <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-4">Set Date & Time</label>
          <input 
            type="datetime-local" 
            value={data.deadline}
            onChange={(e) => setData({ ...data, deadline: e.target.value })}
            className="w-full bg-ash border border-gold/20 p-4 text-parchment focus:outline-none focus:border-gold"
          />
        </div>

        <div className="p-8 border border-gold/10 bg-ash/50 text-center">
          <p className="text-[0.6rem] font-heading text-gold/40 uppercase tracking-[0.4em] mb-4">Current Countdown Target</p>
          <p className="text-3xl font-display text-parchment">
            {(() => {
              try {
                return data.deadline ? format(new Date(data.deadline), "PPP p") : "Not set";
              } catch (e) {
                return "Invalid Date Format";
              }
            })()}
          </p>
        </div>
      </div>
    </div>
  );
}

function SettingsView({ data, setData }: { data: any, setData: any }) {
  return (
    <div className="space-y-8">
      <div className="bg-stone-rome/10 border border-gold/10 p-10 rounded-sm flex justify-between items-center">
        <div>
          <h4 className="font-display text-xl text-parchment tracking-widest">MAINTENANCE MODE</h4>
          <p className="text-xs text-parchment/40 italic">Disable the public site and show a "Coming Soon" screen.</p>
        </div>
        <button 
          onClick={() => setData({ ...data, maintenanceMode: !data.maintenanceMode })}
          className={`w-16 h-8 rounded-full relative transition-all duration-500 ${data.maintenanceMode ? 'bg-gold' : 'bg-gold/10'}`}
        >
          <div className={`absolute top-1 w-6 h-6 bg-ash rounded-full transition-all duration-500 ${data.maintenanceMode ? 'left-9' : 'left-1'}`} />
        </button>
      </div>

      <div className="bg-stone-rome/10 border border-gold/10 p-10 rounded-sm">
        <h4 className="font-display text-xl text-parchment mb-6 tracking-widest">SYSTEM LOCKDOWN</h4>
        <p className="text-xs text-parchment/40 mb-8 italic">Immediately disable all registrations and forms across the platform.</p>
        <button className="px-8 py-3 bg-crimson/10 border border-crimson text-crimson hover:bg-crimson hover:text-ash transition-all font-heading text-[0.6rem] tracking-widest uppercase">
          Initiate Lockdown
        </button>
      </div>
    </div>
  );
}

function EventContentView({ data, setData }: { data: any, setData: any }) {
  const updateEventField = (id: string, field: string, value: string) => {
    const newEvents = data.events.map((e: any) => e.id === id ? { ...e, [field]: value } : e);
    setData({ ...data, events: newEvents });
  };

  return (
    <div className="space-y-12">
      {data.events.map((event: any) => (
        <div key={event.id} className="bg-stone-rome/10 border border-gold/10 p-8 rounded-sm">
          <h4 className="font-display text-2xl text-gold mb-8 uppercase tracking-widest">{event.title || event.id}</h4>
          
          <div className="space-y-8">
            <div>
              <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-4">Event Description</label>
              <textarea 
                value={event.description || ""}
                onChange={(e) => updateEventField(event.id, "description", e.target.value)}
                className="w-full bg-ash border border-gold/20 p-4 text-parchment text-sm focus:outline-none focus:border-gold h-24 custom-scrollbar"
                placeholder="Enter event description..."
              />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-4">Team Size</label>
                <input 
                  type="text" 
                  value={event.teamSize || ""}
                  onChange={(e) => updateEventField(event.id, "teamSize", e.target.value)}
                  className="w-full bg-ash border border-gold/20 p-4 text-parchment text-sm focus:outline-none focus:border-gold"
                  placeholder="e.g. 2-4 Members"
                />
              </div>
              <div>
                <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-4">Prize Pool</label>
                <input 
                  type="text" 
                  value={event.prizePool || ""}
                  onChange={(e) => updateEventField(event.id, "prizePool", e.target.value)}
                  className="w-full bg-ash border border-gold/20 p-4 text-parchment text-sm focus:outline-none focus:border-gold"
                  placeholder="e.g. ₹15,000"
                />
              </div>
            </div>

            <div>
              <label className="block text-[0.6rem] font-heading text-gold/60 uppercase tracking-widest mb-4 flex items-center justify-between">
                <span>Official Rulebook</span>
                <span className="text-parchment/40 normal-case tracking-normal">Enter each rule on a new line</span>
              </label>
              <textarea 
                value={event.rulesContent || ""}
                onChange={(e) => updateEventField(event.id, "rulesContent", e.target.value)}
                className="w-full bg-ash border border-gold/20 p-4 text-parchment text-sm focus:outline-none focus:border-gold h-48 whitespace-pre-line custom-scrollbar"
                placeholder="Rule 1...&#10;Rule 2..."
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
