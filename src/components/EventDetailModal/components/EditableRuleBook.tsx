import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, Save } from 'lucide-react';

export default function EditableRuleBook() {
  const [isOpen, setIsOpen] = useState(false);
  const [rules, setRules] = useState({
    page1: "1. Robot weight must not exceed the specified limit in the virtual garage.\n2. Only one primary and one secondary weapon allowed.",
    page2: "3. Matches are 1v1 elimination.\n4. Destruction of the opponent's core yields an instant win."
  });

  const handleSave = () => {
    // Integrate your backend/API save logic here
    console.log("Rules saved:", rules);
    setIsOpen(false);
  };

  return (
    <>
      {/* New Trigger Button to replace the old link */}
      <button 
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 text-gold hover:text-yellow-400 transition-colors duration-300 font-medium tracking-wide bg-transparent border-none p-0 cursor-pointer text-sm"
      >
        <BookOpen size={16} />
        Open Rule Book Editor
      </button>

      {/* The Book Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl h-[60vh] bg-[#1a1a1a] border border-neutral-800 rounded-lg shadow-2xl flex flex-col md:flex-row overflow-hidden"
            >
              {/* Close Button */}
              <button 
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 text-neutral-400 hover:text-white z-10"
              >
                <X size={24} />
              </button>

              {/* Page 1 */}
              <div className="flex-1 border-b md:border-b-0 md:border-r border-neutral-800 p-8 flex flex-col bg-gradient-to-br from-[#1e1e1e] to-[#121212]">
                <h3 className="text-gold font-serif text-xl mb-4 tracking-widest border-b border-gold/30 pb-2">PAGE 1</h3>
                <textarea
                  value={rules.page1}
                  onChange={(e) => setRules({...rules, page1: e.target.value})}
                  className="flex-1 w-full bg-transparent text-neutral-300 resize-none outline-none leading-relaxed custom-scrollbar"
                  placeholder="Write the first set of rules here..."
                />
              </div>

              {/* Page 2 */}
              <div className="flex-1 p-8 flex flex-col bg-gradient-to-bl from-[#1e1e1e] to-[#121212]">
                <h3 className="text-gold font-serif text-xl mb-4 tracking-widest border-b border-gold/30 pb-2">PAGE 2</h3>
                <textarea
                  value={rules.page2}
                  onChange={(e) => setRules({...rules, page2: e.target.value})}
                  className="flex-1 w-full bg-transparent text-neutral-300 resize-none outline-none leading-relaxed custom-scrollbar"
                  placeholder="Continue rules here..."
                />
                
                <div className="mt-4 flex justify-end">
                  <button 
                    onClick={handleSave}
                    className="flex items-center gap-2 bg-gold hover:bg-yellow-500 text-black px-6 py-2 rounded-md font-bold transition-all"
                  >
                    <Save size={18} />
                    Save & Publish
                  </button>
                </div>
              </div>

              {/* Book Spine Effect */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-8 -ml-4 bg-gradient-to-r from-transparent via-black/40 to-transparent pointer-events-none" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
