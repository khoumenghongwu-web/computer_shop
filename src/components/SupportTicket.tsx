import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, CheckCircle2, Cpu, Sparkles, MessageSquare, AlertCircle, FileText, User } from 'lucide-react';

interface Ticket {
  id: string;
  subject: string;
  category: string;
  status: 'PENDING' | 'RESOLVING' | 'SECURED';
  date: string;
}

export default function SupportTicket() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('hardware');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Active tickets logger state representing durable local interactions
  const [tickets, setTickets] = useState<Ticket[]>([
    { id: 'TKT-8480', subject: 'Titan 16 Vapor chamber fan rattle at idle', category: 'Hardware', status: 'RESOLVING', date: '6/15/2026' },
    { id: 'TKT-9214', subject: 'Custom firmware RGB flash protocol validation', category: 'Software', status: 'SECURED', date: '6/12/2026' }
  ]);

  // Chatbot Assistant state
  const [chatInput, setChatInput] = useState('');
  const [chatLogs, setChatLogs] = useState([
    { sender: 'assistant', text: 'Diagnostic bot online. Ask me about mechanical switches, liquid metal cooling buffers, or cargo logistics.' }
  ]);
  const [botResolving, setBotResolving] = useState(false);

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    setSubmitting(true);
    
    // Simulate active binary security checks
    setTimeout(() => {
      const newTicket: Ticket = {
        id: `TKT-${Math.floor(1000 + Math.random() * 9000)}`,
        subject,
        category: category.toUpperCase(),
        status: 'PENDING',
        date: new Date().toLocaleDateString()
      };
      
      setTickets(prev => [newTicket, ...prev]);
      setSubmitting(false);
      setSuccess(true);
      
      // Cleanup
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      
      setTimeout(() => setSuccess(false), 3000);
    }, 1500);
  };

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = chatInput.trim();
    setChatLogs(prev => [...prev, { sender: 'user', text: userMessage }]);
    setChatInput('');
    setBotResolving(true);

    // Dynamic, simulated expert answers according to what was requested
    setTimeout(() => {
      let botResponse = 'Packet received. Standard diagnostic: optimize battery schedules or lube keycaps.';
      const query = userMessage.toLowerCase();

      if (query.includes('switch') || query.includes('keyboard') || query.includes('click')) {
        botResponse = 'Menghong_shop mechanical keyboard: switch testing sandbox is active in the "Accessories" menu! Gateron Brown tactiles provide minor bump friction, while Cherry Blue clickies require high-pitch tactile snapping.';
      } else if (query.includes('titan') || query.includes('rtx') || query.includes('laptop')) {
        botResponse = 'The Menghong Titan 16 integrates core Ultra 9 processors with dual vapor cooling layouts. You can spec configurator upgraded GPUs (up to RTX 4090 extreme) in our interactive Laptops Spec customizer!';
      } else if (query.includes('shipping') || query.includes('order') || query.includes('arrive')) {
        botResponse = 'All high-powered hardware components are priority packed inside custom padded security containers. Sub-total items over $500 enjoy free priority cargo lines shipping.';
      } else if (query.includes('discount') || query.includes('coupon') || query.includes('promo')) {
        botResponse = 'Apply code TECHNOVA30 at checkout inside your Shopping Cart drawer to instantly overclock sub-total totals by 30% OFF!';
      }

      setChatLogs(prev => [...prev, { sender: 'assistant', text: botResponse }]);
      setBotResolving(false);
    }, 1000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10" id="support-ticket-root">
      
      {/* Target headers */}
      <div className="border-b border-cyan-950/40 pb-6 text-center sm:text-left">
        <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] text-cyan-400 bg-cyan-950/20 px-3 py-1 rounded-full border border-cyan-500/10 mb-2">
          <MessageSquare className="h-3.5 w-3.5" />
          <span>SUPPORT PORTAL: LIVE SECURED CONNECTION</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          Secure Contact & Support Center
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-lg">
          Lodge official repair inquiry tickets, query shipping logs, or consult our dynamic system diagnostic assistant dynamically in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Aspect: The ticket filer form */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-900 bg-slate-950/40 p-5 space-y-4">
            <h2 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <FileText className="h-4.5 w-4.5 text-cyan-400" />
              Lodge Hardware Ticket
            </h2>

            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-950/20 border border-emerald-500/20 rounded-xl p-4 text-center space-y-3"
                >
                  <CheckCircle2 className="h-10 w-10 text-emerald-400 mx-auto animate-bounce" />
                  <p className="font-display text-xs font-bold text-white">Ticket Filed Successfully!</p>
                  <p className="text-[10px] text-slate-400 font-mono">
                    ID_AUTH: REGISTERED_SECURED. Tracking details logged inside console monitor.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleCreateTicket} className="space-y-3.5">
                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase">Operator Name</label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name..."
                      className="w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/20"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase">Secure Email address</label>
                    <input
                      required
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="secure@example.com"
                      className="w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/20"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase">Subject</label>
                    <input
                      required
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Summary of issue..."
                      className="w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/20"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase">Category</label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-400 bg-[#0f172a] focus:outline-none"
                    >
                      <option value="hardware">Hardware Repair / Mod</option>
                      <option value="logistics">Cargo & Shipping Logistics</option>
                      <option value="firmware">OLED Controller Firmware</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono text-slate-400 uppercase">Inquiry log Description</label>
                    <textarea
                      required
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="State technical details here..."
                      className="w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-cyan-950 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 font-bold py-2 px-4 rounded-lg text-xs leading-normal tracking-wider border border-cyan-500/20 transition-all cursor-pointer inline-flex items-center justify-center space-x-1"
                  >
                    {submitting ? (
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent" />
                    ) : (
                      'Lodge Authorization'
                    )}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Center/Right Aspects: The active console logger & AI Assistant */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Active ticket terminals dashboard */}
          <div className="rounded-2xl border border-slate-900 bg-slate-950/40 p-5 space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <h2 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-900/60 pb-3">
                <Terminal className="h-4.5 w-4.5 text-cyan-400" />
                Inquiry Logging Dashboard
              </h2>

              <div className="space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
                {tickets.map((t) => (
                  <div key={t.id} className="rounded-lg border border-slate-900 bg-slate-950 p-3 font-mono text-[10px] space-y-1.5 hover:border-cyan-500/10 transition-colors">
                    <div className="flex justify-between items-center text-slate-500">
                      <span className="text-cyan-400 font-bold">{t.id}</span>
                      <span>Filed: {t.date}</span>
                    </div>
                    <div className="text-slate-200 font-bold line-clamp-1">{t.subject}</div>
                    <div className="flex justify-between items-center pt-1 text-[8.5px]">
                      <span className="text-slate-500">CAT: <span className="text-slate-300">{t.category}</span></span>
                      <span className={`px-2 py-0.5 rounded-full font-bold ${
                        t.status === 'PENDING' ? 'bg-amber-950/40 text-amber-400 border border-amber-500/25' :
                        t.status === 'RESOLVING' ? 'bg-blue-950/40 text-blue-400 border border-blue-500/25' :
                        'bg-emerald-950/40 text-emerald-400 border border-emerald-500/25'
                      }`}>
                        {t.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="text-[9px] font-mono text-slate-500 pt-3 border-t border-slate-900/60 leading-normal flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 text-cyan-400/40 shrink-0" />
              Pending inquiries receive automated human technician allocation profiles within 12 standard solar cycles.
            </div>
          </div>

          {/* AI Companion consult bot helper */}
          <div className="rounded-2xl border border-cyan-950 bg-slate-950/50 p-5 flex flex-col justify-between min-h-[380px]">
            <div className="space-y-3 flex-1 flex flex-col justify-between">
              
              <div className="flex items-center justify-between border-b border-cyan-950/40 pb-3 shrink-0">
                <div className="flex items-center space-x-2">
                  <div className="h-2 w-2 rounded-full bg-cyan-400 animate-ping shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  <h2 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                    Menghong Diag-Bot
                  </h2>
                </div>
                <span className="font-mono text-[8px] text-cyan-400 bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-500/10 uppercase">
                  ACTIVE_SHELL
                </span>
              </div>

              {/* Chat logs render window */}
              <div className="flex-1 overflow-y-auto space-y-3.5 py-4 max-h-[220px] scrollbar-thin text-[10px] font-mono leading-relaxed pr-1">
                {chatLogs.map((log, idx) => (
                  <div key={idx} className={`flex ${log.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`rounded-xl px-3 py-2.5 max-w-[85%] border shadow-sm ${
                      log.sender === 'user' 
                        ? 'bg-cyan-950/30 border-cyan-500/20 text-cyan-300' 
                        : 'bg-slate-950 border-slate-900 text-slate-300'
                    }`}>
                      <div className="text-[8px] text-slate-500 uppercase font-bold mb-1">
                        {log.sender === 'user' ? 'USER_PROMPT' : 'DIAGNOSTIC_OUTPUT'}
                      </div>
                      <p>{log.text}</p>
                    </div>
                  </div>
                ))}

                {botResolving && (
                  <div className="flex justify-start">
                    <div className="bg-slate-950 rounded-xl px-3 py-2 border border-slate-900 flex items-center space-x-1 text-slate-500 text-[9px]">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* In-chat input form bar */}
            <form onSubmit={handleChatSend} className="relative flex items-center pt-3 border-t border-cyan-950/30 shrink-0">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about setup recommendations..."
                className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3.5 py-2 pl-3.5 pr-10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/20 font-mono"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-5 cursor-pointer rounded-md p-1.5 text-cyan-400 hover:text-cyan-300 bg-cyan-950/40 border border-cyan-500/15"
                aria-label="Send query"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
