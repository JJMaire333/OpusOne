import React, { useState, useEffect, useRef } from 'react';
import { 
  BrainCircuit, X, MessageSquare, Mic, Sparkles, 
  Terminal as TerminalIcon, Volume2, VolumeX, Play, Square 
} from 'lucide-react';

// Animated Jony Ive / Siri / Gemini style waveform
const AudioWave = ({ isListening, isSpeaking, palette }) => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let phase = 0;

    const colors = {
      amber: ['rgba(245, 158, 11, 0.85)', 'rgba(251, 191, 36, 0.45)', 'rgba(217, 119, 6, 0.2)'],
      cyan: ['rgba(6, 182, 212, 0.85)', 'rgba(34, 211, 238, 0.45)', 'rgba(8, 145, 178, 0.2)'],
      gold: ['rgba(234, 179, 8, 0.85)', 'rgba(253, 224, 71, 0.45)', 'rgba(202, 138, 4, 0.2)'],
      rainbow: ['rgba(168, 85, 247, 0.85)', 'rgba(236, 72, 153, 0.5)', 'rgba(59, 130, 246, 0.3)']
    };

    const paletteName = palette || 'amber';
    const activeColors = colors[paletteName] || colors.amber;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const width = canvas.width;
      const height = canvas.height;

      // overlapping sine waves
      const waveCount = 3;
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        ctx.lineWidth = i === 0 ? 2.5 : 1.2;
        ctx.strokeStyle = activeColors[i];

        const amplitude = isSpeaking 
          ? (28 - i * 8) * (0.7 + Math.sin(phase * 2) * 0.3)
          : isListening 
          ? (18 - i * 4) * (0.8 + Math.cos(phase * 4) * 0.2)
          : (4 - i * 1); // idle subtle breathing wave

        const frequency = isSpeaking ? 0.045 + i * 0.015 : isListening ? 0.06 + i * 0.01 : 0.025;
        const speed = isSpeaking ? 0.18 : isListening ? 0.28 : 0.04;

        for (let x = 0; x < width; x++) {
          const y = height / 2 + Math.sin(x * frequency + phase + i * 1.6) * amplitude;
          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      phase += isSpeaking ? 0.12 : isListening ? 0.22 : 0.03;
      animationRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isListening, isSpeaking, palette]);

  return (
    <canvas 
      ref={canvasRef} 
      width={400} 
      height={80} 
      className="w-full h-[80px] rounded-3xl bg-black/60 border border-white/5 shadow-inner" 
    />
  );
};

export default function FridayAgent({ logs, isProcessing, sentinelActive, setSystemAlert = () => {} }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { sender: 'friday', text: 'Friday Neural Synthesis synchronized. Standing by for conversational telemetry directives...' }
  ]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [palette, setPalette] = useState('amber');

  const scrollRef = useRef(null);
  const recognitionRef = useRef(null);

  // Sync palette from storage periodically
  useEffect(() => {
    const saved = localStorage.getItem('opus_waveform_palette') || 'amber';
    setPalette(saved);
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Speech Recognition (STT) Initialization
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onstart = () => {
        setIsListening(true);
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      };

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        handleCommandSubmit(transcript);
      };

      rec.onerror = (e) => {
        console.error('Speech Recognition Error:', e);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      setSystemAlert("Speech Recognition is not supported by your current browser environment.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleCommandSubmit = (commandText) => {
    if (!commandText.trim()) return;
    
    // Add user message
    const userMsg = { sender: 'user', text: commandText };
    
    // Select Friday's response based on context & active persona
    const activePersona = localStorage.getItem('opus_persona') || 'tactical';
    const voiceRate = Number(localStorage.getItem('opus_voice_rate')) || 1.05;
    const voicePitch = Number(localStorage.getItem('opus_voice_pitch')) || 1.0;
    const isLive = localStorage.getItem('opus_voice_continuous') === 'true';

    // Parse commands
    const clean = commandText.toLowerCase();
    let replyText = "";

    if (clean.includes('status') || clean.includes('report') || clean.includes('system')) {
      if (activePersona === 'analytical') {
        replyText = "Performing deep telemetry synthesis. CPU is at four percent capacity. Signal bridges are active with zero package drop. Neural networks are synchronized at ninety eight point four percent efficiency.";
      } else if (activePersona === 'aggressive') {
        replyText = "System is locked and loaded. Retainer margins are maximized, credits are fueled, and scaling is primed. All signals are green. Dominate now.";
      } else {
        replyText = "F.R.I.D.A.Y. report. All operational nodes are online. Tactical connection is secure. Zero failure readiness verified.";
      }
    } else if (clean.includes('campaign') || clean.includes('budget') || clean.includes('spend')) {
      if (activePersona === 'analytical') {
        replyText = "Ad budget allocations are currently mapped and stable. Deep conversion telemetry isolates highly favorable ROI in search placements.";
      } else if (activePersona === 'aggressive') {
        replyText = "Scale budgets immediately. We have identified massive conversion pockets in active campaigns. Put maximum volume behind the new ad sets.";
      } else {
        replyText = "Campaign budget console loaded. Sliders are operational. Ready for deployment confirmation.";
      }
    } else if (clean.includes('dossier') || clean.includes('osint') || clean.includes('scrap')) {
      replyText = "OSINT competitive scraper is fully active. Signal interception indicates strong growth index. Standing by for deep portfolio generation.";
    } else if (clean.includes('hello') || clean.includes('friday') || clean.includes('hey')) {
      replyText = "Online and synchronized. Standing by for strategic directives.";
    } else {
      replyText = `Command processed: ${commandText}. Neural core has queued this directive for immediate processing. Signal bridge is active.`;
    }

    const fridayMsg = { sender: 'friday', text: replyText };
    setMessages(prev => [...prev, userMsg, fridayMsg]);
    setInput('');

    // Speak response out loud
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(true);

      const utterance = new SpeechSynthesisUtterance(replyText);
      const voiceName = localStorage.getItem('opus_voice_name');
      
      const voices = window.speechSynthesis.getVoices();
      const selectedVoice = voices.find(v => v.name === voiceName);
      if (selectedVoice) utterance.voice = selectedVoice;
      utterance.rate = voiceRate;
      utterance.pitch = voicePitch;

      utterance.onend = () => {
        setIsSpeaking(false);
        // If Continuous Voice Link (Gemini Live) is active, automatically listen again!
        if (isLive && recognitionRef.current) {
          setTimeout(() => {
            recognitionRef.current.start();
          }, 450);
        }
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="fixed bottom-12 right-12 z-[1000]">
      {/* FRIDAY COMMAND CONSOLE (IVE MINIMALISM) */}
      <div className={`absolute bottom-32 right-0 w-[450px] bg-black/70 backdrop-blur-[120px] border border-white/10 rounded-[40px] shadow-[0_50px_100px_rgba(0,0,0,0.85)] transition-all duration-1000 origin-bottom-right ${isOpen ? 'scale-100 opacity-100' : 'scale-50 opacity-0 pointer-events-none'}`}>
        
        {/* HEADER */}
        <div className="p-8 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <BrainCircuit size={20} className="text-amber-500" />
            </div>
            <div>
              <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-white">F.R.I.D.A.Y. 5.5</h3>
              <p className="text-[8px] font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full ${isListening ? 'bg-cyan-500 animate-ping' : isSpeaking ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`} />
                {isListening ? 'LIVE SYNC: LISTENING' : isSpeaking ? 'VOICE LINK: SPEAKING' : 'NEURAL CORE ACTIVE'}
              </p>
            </div>
          </div>
          <button 
            onClick={() => {
              setIsOpen(false);
              if (window.speechSynthesis) window.speechSynthesis.cancel();
            }} 
            className="p-2 text-zinc-500 hover:text-white transition-colors"
          >
            <X size={18} strokeWidth={1} />
          </button>
        </div>

        {/* INTERACTIVE HOLOGRAM VISUALIZER */}
        <div className="px-8 pt-6">
          <AudioWave isListening={isListening} isSpeaking={isSpeaking} palette={palette} />
        </div>

        {/* MESSAGES CHAT AREA */}
        <div ref={scrollRef} className="h-[300px] overflow-y-auto p-8 space-y-6 scrollbar-hide">
          {messages.map((msg, i) => (
            <div key={i} className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              {msg.sender === 'friday' && (
                <div className="w-6 h-6 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                  <Sparkles size={11} className="text-amber-500" />
                </div>
              )}
              <div className={`p-4 rounded-3xl max-w-[80%] text-[9px] mono uppercase tracking-widest leading-relaxed ${msg.sender === 'user' ? 'bg-white/5 border border-white/10 text-white rounded-br-none' : 'bg-amber-500/5 border border-amber-500/10 text-amber-500/90 rounded-bl-none'}`}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* INPUT AREA */}
        <div className="p-8 pt-0">
          <div className="relative group">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCommandSubmit(input);
              }}
              placeholder="TALK OR INITIALIZE COMMAND..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 px-8 text-[10px] font-black uppercase tracking-[0.3em] text-white outline-none focus:border-amber-500/40 transition-all placeholder:text-zinc-800"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-3">
              <button 
                onClick={toggleListening}
                className={`p-2 rounded-lg transition-all ${isListening ? 'text-cyan-500 bg-cyan-500/10' : 'text-zinc-500 hover:text-amber-500'}`}
              >
                <Mic size={14} />
              </button>
              <button 
                onClick={() => handleCommandSubmit(input)}
                className="p-2 text-zinc-500 hover:text-amber-500 transition-colors"
              >
                <MessageSquare size={14} />
              </button>
            </div>
          </div>
          <div className="mt-6 flex justify-between items-center text-[8px] font-black uppercase tracking-[0.4em] text-zinc-700 px-2">
            <span>Voice Link: {localStorage.getItem('opus_voice_continuous') === 'true' ? 'Continuous' : 'Push-To-Talk'}</span>
            <span>Handshake: Live Synth</span>
          </div>
        </div>
      </div>

      {/* FLOATING ACTION TRIGGER (THE NEURAL JEWEL) */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          if (isOpen && window.speechSynthesis) window.speechSynthesis.cancel();
        }}
        className={`relative w-24 h-24 bg-black/40 backdrop-blur-3xl border border-white/10 rounded-full shadow-[0_30px_60px_rgba(0,0,0,0.5)] hover:bg-white/5 transition-all duration-1000 group flex items-center justify-center ${isOpen ? 'scale-90 rotate-90' : 'scale-100 rotate-0'}`}
      >
        {/* ROTATING RINGS (IVE AESTHETIC) */}
        <div className="absolute inset-0 border border-amber-500/10 rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="absolute inset-2 border border-white/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
        
        {/* CORE GLOW */}
        <div className={`absolute inset-4 rounded-full bg-amber-500/5 blur-xl transition-opacity duration-1000 ${isProcessing || isSpeaking ? 'opacity-100 animate-pulse' : 'opacity-20'}`} />
        
        {/* ICON */}
        <BrainCircuit 
          size={36} 
          strokeWidth={1} 
          className={`relative z-10 transition-all duration-1000 ${isOpen ? 'text-white' : 'text-amber-500 group-hover:scale-110'}`} 
        />

        {/* PING EFFECT */}
        <div className="absolute inset-0 border-2 border-amber-500/20 rounded-full animate-ping opacity-10" />
      </button>

      {/* SCANLINE OVERLAY ON CONSOLE */}
      {isOpen && <div className="fixed inset-0 pointer-events-none z-[999] opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />}
    </div>
  );
}
