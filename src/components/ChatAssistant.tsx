import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, User, Bot, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const KNOWLEDGE_BASE = {
  faq: [
    { 
      keywords: ["core focus", "specialize", "what do you do", "services"], 
      a: "Agrest and Gandelsonas Architects specialize in high-end Urban Design & Master Planning, Building Design, and Residential Architecture. Our expertise often addresses social and community-oriented infrastructure, blending theoretical research with practical architectural interventions." 
    },
    { 
      keywords: ["founded", "started", "who founded", "history", "long"], 
      a: "The firm was established in 1980 in New York City by Diana Agrest and Mario Gandelsonas. For over four decades, we've been at the forefront of architectural theory and urban vision planning." 
    },
    { 
      keywords: ["work", "projects", "portfolio", "exhibitions", "moma"], 
      a: "Our work has been globally recognized and exhibited at major institutions like MoMA and SFMoMA. Notable projects include the Breukelen Houses community center and large-scale metropolitan masterplans. You can explore these in the 'Buildings' and 'Urban Design' sections of our site." 
    },
    { 
      keywords: ["vision planning", "philosophy", "theory", "semiotics"], 
      a: "Vision Planning is our signature transdisciplinary approach. We apply semiotics, film theory, and environmental studies to large-scale urbanism, treating the city as a dynamic narrative rather than just a collection of buildings." 
    },
    { 
      keywords: ["contact", "email", "address", "reach", "location"], 
      a: "Our primary studio is in New York City. You can reach us at office@ag-architects.com. For direct inquiries with Diana Agrest, use agrest@ag-architects.com. Would you like me to take you to our Contact page?" 
    }
  ],
  greetings: {
    hi: "Hello! I am the Agrest & Gandelsonas AI assistant. I'm trained on 40 years of architectural excellence. How can I guide you today?",
    hey: "Greetings. I can provide details on our urban masterplans, residential work, or theoretical foundations. What interests you?",
    hello: "Welcome. How can I assist you with exploring our practice today?"
  }
};

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', content: string }[]>([
    { role: 'bot', content: 'Welcome to the digital home of Agrest & Gandelsonas. I can provide deep insights into our practice, history, and projects. How can I help?' }
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput('');

    // Simulate thinking
    setTimeout(() => {
      const response = generateResponse(userMsg);
      setMessages(prev => [...prev, { role: 'bot', content: response }]);
    }, 450);
  };

  const generateResponse = (query: string) => {
    const q = query.toLowerCase();
    
    // Check for "intelligent" sentiment or social cues
    if (q.includes("thank") || q.includes("cool") || q.includes("wow") || q.includes("amazing")) {
      return "I appreciate the sentiment. Our goal is to make architectural theory as accessible as the buildings themselves. Is there a specific project or urban concept you'd like to dive into next?";
    }

    if (q.includes("help") && q.length < 10) {
      return "I can explain our 'Vision Planning' methodology, give you the history of Diana Agrest and Mario Gandelsonas, or provide contact details for the New York office. What can I clarify for you?";
    }

    // Greeting check
    for (const [key, val] of Object.entries(KNOWLEDGE_BASE.greetings)) {
      if (q.startsWith(key)) return val;
    }

    // FAQ Knowledge Base check
    const matchedFaq = KNOWLEDGE_BASE.faq.find(item => 
      item.keywords.some(kw => q.includes(kw))
    );
    if (matchedFaq) return matchedFaq.a;

    // Specific people/founders check
    if (q.includes("diana") || q.includes("agrest")) {
      return "Diana Agrest is a legendary figure in architectural theory, known for her film 'The Making of an Avant-Garde' and her extensive research on the intersection of urbanism and semiotics.";
    }
    
    if (q.includes("mario") || q.includes("gandelsonas")) {
      return "Mario Gandelsonas is a pioneer in metropolitan architecture. His work focuses on the semiotic 'reading' of the city, which has redefined how designers look at urban masterplans.";
    }

    // Complexity fallback
    return "That's a nuanced question. While I'm specialized in the firm's core history and portfolio, a complex inquiry like that might be best handled by our human partners. I recommend reaching out via our Contact section or emailing office@ag-architects.com directly.";
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] h-[500px] bg-paper shadow-2xl rounded-2xl border border-ink/10 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="bg-ink text-paper p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-stone flex items-center justify-center">
                  <Bot size={16} className="text-ink" />
                </div>
                <div>
                  <h3 className="text-sm font-medium tracking-wide">A&G Assistant</h3>
                  <p className="text-[10px] opacity-60">Online / 1980 - Present</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-60 transition-opacity">
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-paper/50 custom-scrollbar">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-ink text-paper rounded-br-none' 
                      : 'bg-stone/20 text-ink rounded-bl-none border border-ink/5'
                  }`}>
                    {msg.content}
                    {msg.content.includes("Contact section") && (
                      <Link to="/contact" onClick={() => setIsOpen(false)} className="inline-flex items-center gap-1 mt-2 text-stone font-semibold hover:underline">
                        Contact Section <ArrowRight size={10} />
                      </Link>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-ink/10 bg-paper">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-stone/10 border-none rounded-full px-4 py-2 text-xs focus:ring-1 focus:ring-ink outline-none"
                />
                <button type="submit" className="w-8 h-8 rounded-full bg-ink text-paper flex items-center justify-center hover:scale-105 transition-transform">
                  <Send size={14} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-ink text-paper shadow-2xl flex items-center justify-center hover:bg-stone transition-colors group"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />}
      </motion.button>
    </div>
  );
}
