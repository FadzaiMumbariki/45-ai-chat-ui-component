import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function App() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome to the Nedbank SME Advisory Assistant for KuvakaHub merchants. How can I assist your business finances today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    const txt = input;
    setInput('');
    setMessages(prev => [...prev, { sender: 'user', text: txt }]);

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: 'bot', text: 'KuvakaBot: Your average daily turnover ($161.60) qualifies you for our 30-day working capital facility at 1.8% monthly interest.' }
      ]);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[520px]">
        <div className="p-4 bg-white border-b border-slate-200 flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#004B23] text-white flex items-center justify-center font-bold text-sm">N</div>
          <div>
            <h2 className="text-xs font-bold text-slate-900">Nedbank SME Advisory Assistant</h2>
            <p className="text-[10px] text-slate-500">Project 45 • Conversational AI Interface</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] p-3 rounded-lg text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-[#004B23] text-white font-medium'
                  : 'bg-white text-slate-800 border border-slate-200 shadow-sm'
              }`}>
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about micro-loans or delivery..."
            className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-1 focus:ring-[#004B23]"
          />
          <button type="submit" className="px-4 py-2 bg-[#004B23] text-white font-semibold rounded-lg text-xs hover:bg-[#00381A] transition">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
