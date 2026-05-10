import React from 'react';

export interface LeadData {
  id: string;
  name: string;
  role: string;
  designation?: string;
  image?: string;
  phone?: string;
  email?: string;
  social?: Record<string, string>;
}

interface ContactLeadsProps {
  leads?: LeadData[];
}

const ContactLeads: React.FC<ContactLeadsProps> = ({ leads = [] }) => {
  if (!leads || leads.length === 0) {
    return (
      <div className="p-6 bg-white/5 border border-white/10 rounded-md text-center text-gray-400">
        <p>Organizers will be announced soon.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {leads.map((lead) => (
        <div key={lead.id} className="flex items-center gap-4 p-3 bg-white/5 rounded-lg border border-transparent hover:border-gold/30 transition-colors">
          {lead.image ? (
            <img 
              src={lead.image} 
              alt={lead.name} 
              className="w-16 h-16 rounded-full object-cover border-2 border-gold flex-shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center text-gold font-bold text-xl flex-shrink-0">
              {lead.name.charAt(0)}
            </div>
          )}
          <div>
            <p className="font-bold text-white mb-0.5">{lead.name}</p>
            <p className="text-xs text-gold mb-1">{lead.role}</p>
            {lead.phone && <p className="text-sm text-gray-400">{lead.phone}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactLeads;
