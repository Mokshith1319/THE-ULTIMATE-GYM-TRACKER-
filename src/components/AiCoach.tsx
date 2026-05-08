import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export function AiCoach() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'ai', text: 'Yo! I am your GYMFUEL AI Coach. Ask me anything about nutrition, supplements, or meal timing.' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg: Message = { id: Date.now().toString(), sender: 'user', text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    // Mock AI Response
    setTimeout(() => {
      let aiText = "That's a solid question. Keep your protein high (1.6-2.2g per kg of bodyweight) and stay in a slight caloric surplus if you want to build mass.";

      if (newMsg.text.toLowerCase().includes('creatine')) {
        aiText = "Creatine is S-tier. Take 5g daily. No need to load, just stay consistent. It pulls water into the muscle cells and boosts ATP production for heavy lifts.";
      } else if (newMsg.text.toLowerCase().includes('pre-workout') || newMsg.text.toLowerCase().includes('pre workout')) {
        aiText = "For pre-workout, aim for complex carbs and fast protein 1.5-2 hours before. Think oats and whey. If you're 30 mins out, go for simple carbs like a banana.";
      }

      setMessages(prev => [...prev, { id: Date.now().toString(), sender: 'ai', text: aiText }]);
    }, 1000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 h-[calc(100vh-80px)] flex flex-col"
    >
      <div className="flex items-center gap-3 mb-6 border-b border-darker pb-4">
        <div className="bg-neon p-2 rounded-lg">
          <Bot className="text-dark w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bebas text-white tracking-wider">AI COACH</h1>
          <div className="text-xs text-neon uppercase font-bold tracking-widest">Online</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
        {messages.map((msg) => (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-neon text-dark rounded-br-sm font-medium'
                  : 'bg-gray text-white rounded-bl-sm border border-darker'
              }`}
            >
              {msg.text}
            </div>
          </motion.div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your coach..."
          className="flex-1 bg-gray text-white p-3 rounded-xl outline-none focus:ring-2 focus:ring-neon border border-darker"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="bg-neon text-dark p-3 rounded-xl hover:bg-white transition-colors disabled:opacity-50 disabled:hover:bg-neon"
        >
          <Send className="w-5 h-5" />
        </button>
      </form>
    </motion.div>
  );
}
