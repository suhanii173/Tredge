import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, ArrowLeft, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { useAuth } from '@/lib/AuthContext';
import ReactMarkdown from 'react-markdown';

const suggestions = [
  'How can I reduce my transport emissions?',
  'What is a good eco score?',
  'Give me 5 tips to go zero waste',
  'How does diet affect carbon footprint?',
];

export default function AIChat() {
  const { currentUser } = useAuth();
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "Hi! I'm **TREDGE AI**, your personal sustainability coach. Ask me anything about reducing your carbon footprint, eco habits, or climate action. 🌿" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (text) => {
    const userMsg = text || input.trim();
    if (!userMsg || loading) return;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setLoading(true);
    const history = messages.slice(-8).map(m => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n');
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `You are TREDGE AI, a helpful, friendly, and knowledgeable sustainability coach. Give practical, actionable advice about carbon footprints, eco-friendly habits, climate change, and environmental impact.\n\nConversation history:\n${history}\n\nUser: ${userMsg}\n\nRespond helpfully in 2-4 paragraphs max. Use markdown for formatting when helpful.`,
    });
    setMessages(prev => [...prev, { role: 'assistant', content: result }]);
    setLoading(false);
  };

  return (
    <div className="min-h-screen pt-16 flex flex-col">
      <div className="flex-1 max-w-3xl mx-auto w-full px-4 flex flex-col">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="py-6 border-b border-white/5 mb-4">
          <Link to="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-3">
            <ArrowLeft className="w-4 h-4" /> Back
          </Link>
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 mb-3">
              <Bot className="w-6 h-6 text-blue-400" />
            </div>
            <h1 className="font-display text-2xl font-black gradient-text">TREDGE AI Coach</h1>
            <p className="text-muted-foreground text-sm mt-1">Your personal sustainability advisor</p>
          </div>
        </motion.div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 mb-4 justify-center">
            {suggestions.map((s, i) => (
              <button key={i} onClick={() => send(s)}
                className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-muted-foreground hover:border-primary/30 hover:text-primary transition-all bg-white/3">
                {s}
              </button>
            ))}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 pb-4 scrollbar-none min-h-0" style={{ maxHeight: 'calc(100vh - 280px)' }}>
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-primary/20 border border-primary/30' : 'bg-blue-500/10 border border-blue-500/20'
                }`}>
                  {msg.role === 'user' ? <User className="w-4 h-4 text-primary" /> : <Bot className="w-4 h-4 text-blue-400" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  msg.role === 'user' ? 'bg-primary/10 border border-primary/20' : 'glass-card border border-white/6'
                }`}>
                  {msg.role === 'assistant' ? (
                    <ReactMarkdown className="text-sm leading-relaxed prose prose-sm prose-invert max-w-none">
                      {msg.content}
                    </ReactMarkdown>
                  ) : (
                    <p className="text-sm leading-relaxed">{msg.content}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Bot className="w-4 h-4 text-blue-400" />
              </div>
              <div className="glass-card border border-white/6 rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  {[0,1,2].map(j => <div key={j} className="w-2 h-2 bg-primary/60 rounded-full animate-bounce" style={{ animationDelay: `${j * 0.15}s` }} />)}
                </div>
              </div>
            </motion.div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="py-4 border-t border-white/5">
          <div className="flex gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && !e.shiftKey && send()}
              placeholder="Ask about sustainability, carbon footprint, eco tips..."
              className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary/30 transition-colors placeholder:text-muted-foreground"
            />
            <Button onClick={() => send()} disabled={!input.trim() || loading}
              className="bg-primary text-primary-foreground hover:bg-primary/90 glow-green px-4">
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}