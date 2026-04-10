import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, Cpu, User, Bot } from 'lucide-react';
import { useEditorStore } from '../../store/useEditorStore';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

export function AICopilot() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', role: 'ai', content: 'Hello. I am your local AI Copilot. I run entirely on your GPU via WebNN.\n\nTry commands like:\n- "Remove background"\n- "Make it black and white"\n- "Add dramatic music"\n- "Add text"\n- "Slow motion"\n- "Zoom in"' }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { aiContext, setAITask, executeAIPrompt } = useEditorStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, aiContext.currentTask]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMsg = input;
    setMessages(prev => [...prev, { id: Date.now().toString(), role: 'user', content: userMsg }]);
    setInput('');
    
    setAITask(userMsg, 10, 'processing');
    
    // Simulate AI processing and execute prompt
    setTimeout(() => setAITask(userMsg, 50, 'processing'), 800);
    setTimeout(() => {
      const response = executeAIPrompt(userMsg);
      setAITask(userMsg, 100, 'complete');
      setMessages(prev => [...prev, { id: Date.now().toString(), role: 'ai', content: response }]);
      
      // Clear task after a delay
      setTimeout(() => setAITask('', 0, 'idle'), 2000);
    }, 1500);
  };

  return (
    <div className="h-full w-full bg-[#0a0a0a] flex flex-col">
      <div className="p-4 border-b border-[#222] flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h2 className="text-xs font-semibold text-gray-300 uppercase tracking-wider">AI Copilot</h2>
        </div>
        <div className="flex items-center gap-1 bg-[#1a1a1a] px-2 py-1 rounded-full">
          <Cpu className="w-3 h-3 text-green-400" />
          <span className="text-[9px] text-green-400 font-mono">WebNN Active</span>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-[#2E6BFF]' : 'bg-indigo-500/20 text-indigo-400'}`}>
              {msg.role === 'user' ? <User className="w-3 h-3 text-white" /> : <Bot className="w-3 h-3" />}
            </div>
            <div className={`p-3 rounded-lg max-w-[85%] text-xs whitespace-pre-wrap ${
              msg.role === 'user' 
                ? 'bg-[#2E6BFF] text-white rounded-tr-none' 
                : 'bg-[#1a1a1a] border border-[#333] text-gray-300 rounded-tl-none'
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        
        {aiContext.status === 'processing' && (
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
              <Bot className="w-3 h-3" />
            </div>
            <div className="bg-[#1a1a1a] border border-[#333] p-3 rounded-lg rounded-tl-none w-[85%]">
              <p className="text-[10px] text-indigo-400 mb-2 flex items-center gap-2">
                <Sparkles className="w-3 h-3 animate-pulse" />
                Executing: {aiContext.currentTask}
              </p>
              <div className="h-1 bg-black rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 transition-all duration-300" 
                  style={{ width: `${aiContext.progress}%` }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="p-4 border-t border-[#222] shrink-0">
        <form onSubmit={handleSend} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={aiContext.status === 'processing'}
            placeholder="e.g., Remove background..."
            className="w-full bg-[#1a1a1a] border border-[#333] rounded-lg py-3 pl-3 pr-10 text-xs text-white focus:outline-none focus:border-indigo-500 transition-colors disabled:opacity-50"
          />
          <button 
            type="submit"
            disabled={!input.trim() || aiContext.status === 'processing'}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-indigo-400 transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
