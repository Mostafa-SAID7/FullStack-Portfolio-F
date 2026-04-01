import { useState, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Minimize2 } from 'lucide-react';
import { PERSONAL_INFO } from '@/data';
const imgProfile = '/attachments/profile.webp';

interface Message {
  id: number;
  from: 'me' | 'user';
  text: string;
  time: string;
}

const now = () =>
  new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

const INITIAL_MESSAGES: Message[] = [
  {
    id: 1,
    from: 'me',
    text: `Hey there! 👋 I'm ${PERSONAL_INFO.name}. Thanks for checking out my portfolio!`,
    time: now(),
  },
  {
    id: 2,
    from: 'me',
    text: "I'd love to hear about your project. What are you working on?",
    time: now(),
  },
];

const AUTO_REPLIES = [
  "That sounds really interesting! Tell me more 🚀",
  "Great question! I'd be happy to discuss that further.",
  "I love working on projects like that. Let's connect!",
  "Absolutely! Feel free to reach me at said@example.com as well.",
  "Thanks for sharing! I'll get back to you shortly 😊",
];

interface ChatWidgetProps {
  open: boolean;
  onClose: () => void;
}

export const ChatWidget = memo(function ChatWidget({ open, onClose }: ChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyIndex = useRef(0);

  useEffect(() => {
    if (open && !minimized) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [open, minimized]);

  useEffect(() => {
    if (!minimized) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, minimized]);

  const send = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: Date.now(), from: 'user', text, time: now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const reply = AUTO_REPLIES[replyIndex.current % AUTO_REPLIES.length];
      replyIndex.current += 1;
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, from: 'me', text: reply, time: now() },
      ]);
    }, 1200 + Math.random() * 600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="chat-widget"
          initial={{ opacity: 0, scale: 0.85, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 40 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] flex flex-col rounded-3xl shadow-2xl border border-border overflow-hidden bg-background"
          style={{ boxShadow: '0 8px 48px 0 rgba(220,38,38,0.18), 0 2px 16px rgba(0,0,0,0.25)' }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 bg-primary text-primary-foreground shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/30 shrink-0 bg-primary-foreground/20">
              <img src={imgProfile} alt={PERSONAL_INFO.name} className="w-full h-full object-cover object-top" loading="lazy" width={36} height={36} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-black text-sm leading-none truncate">{PERSONAL_INFO.name}</p>
              <p className="text-xs text-primary-foreground/70 mt-0.5 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-300 inline-block" />
                Online now
              </p>
            </div>
            <button
              onClick={() => setMinimized((v) => !v)}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Minimize"
            >
              <Minimize2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Body — collapses when minimized */}
          <AnimatePresence initial={false}>
            {!minimized && (
              <motion.div
                key="chat-body"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
                className="overflow-hidden flex flex-col"
              >
                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 max-h-[420px] scroll-smooth"
                  style={{ minHeight: '300px' }}>
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className={`flex items-end gap-2 ${msg.from === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                      {msg.from === 'me' && (
                        <div className="w-6 h-6 rounded-full overflow-hidden shrink-0 mb-0.5">
                          <img src={imgProfile} alt="" className="w-full h-full object-cover object-top" loading="lazy" width={24} height={24} aria-hidden="true" />
                        </div>
                      )}
                      <div className="max-w-[75%]">
                        <div
                          className={`px-3.5 py-2.5 rounded-2xl text-sm leading-snug ${
                            msg.from === 'me'
                              ? 'bg-secondary text-foreground rounded-bl-sm'
                              : 'bg-primary text-primary-foreground rounded-br-sm'
                          }`}
                        >
                          {msg.text}
                        </div>
                        <p className={`text-[10px] text-muted-foreground mt-1 ${msg.from === 'user' ? 'text-right' : ''}`}>
                          {msg.time}
                        </p>
                      </div>
                    </motion.div>
                  ))}

                  {/* Typing indicator */}
                  <AnimatePresence>
                    {typing && (
                      <motion.div
                        key="typing"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="flex items-end gap-2"
                      >
                        <div className="w-6 h-6 rounded-full overflow-hidden shrink-0">
                          <img src={imgProfile} alt="" className="w-full h-full object-cover object-top" loading="lazy" width={24} height={24} aria-hidden="true" />
                        </div>
                        <div className="bg-secondary rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1">
                          {[0, 1, 2].map((i) => (
                            <motion.span
                              key={i}
                              className="w-1.5 h-1.5 rounded-full bg-muted-foreground inline-block"
                              animate={{ y: [0, -4, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                            />
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div ref={bottomRef} />
                </div>

                {/* Input */}
                <div className="px-3 py-3 border-t border-border flex items-center gap-2 bg-background shrink-0">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && send()}
                    placeholder="Type a message..."
                    className="flex-1 text-sm bg-secondary/60 rounded-xl px-3.5 py-2.5 outline-none border border-transparent focus:border-primary/40 transition-colors placeholder:text-muted-foreground text-foreground"
                  />
                  <button
                    onClick={send}
                    disabled={!input.trim()}
                    className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0 hover:opacity-90 transition-opacity disabled:opacity-40"
                    aria-label="Send"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
});
