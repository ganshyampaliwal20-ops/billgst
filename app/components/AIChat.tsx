'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/lib/store';
import { getAiStrings, getSpeechRecognitionLang } from '@/lib/ai-i18n';
import { FaRobot, FaPaperPlane, FaTimes, FaMinus, FaLightbulb, FaMicrophone } from 'react-icons/fa';
import { toast } from 'react-hot-toast';

export default function AIChat() {
    const router = useRouter();
    const isOpen = useStore((state) => state.aiChatOpen);
    const setIsOpen = useStore((state) => state.setAiChatOpen);
    const settings = useStore((state: any) => state.settings) || { language: 'en' };
    const customers = useStore((state: any) => state.customers) || [];
    const products = useStore((state: any) => state.products) || [];
    const staff = useStore((state: any) => state.staff) || [];
    const selectedLang = settings?.language || 'en';
    const aiUi = getAiStrings(selectedLang);

    const [isHidden, setIsHidden] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'ai', text: aiUi.chatGreeting }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMessages((prev) => {
            if (prev.length === 1 && prev[0].role === 'ai' && prev[0].text !== aiUi.chatGreeting) {
                return [{ role: 'ai', text: aiUi.chatGreeting }];
            }
            return prev;
        });
    }, [aiUi.chatGreeting]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = async () => {
        if (!input.trim() || isLoading) return;

        const userMsg = input.trim();
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setIsLoading(true);

        try {
            const res = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMsg,
                    language: selectedLang,
                    customerNames: customers.map((c: any) => c.name),
                    productNames: products.map((p: any) => p.name),
                    staffNames: staff.map((s: any) => s.name),
                })
            });
            const data = await res.json();
            setMessages(prev => [...prev, { role: 'ai', text: data.reply || aiUi.chatFallback }]);
            
            if (data.action === 'NAVIGATE' && (data.payload?.path || data.path)) {
                const targetPath = data.payload?.path || data.path;
                setTimeout(() => {
                    setIsOpen(false);
                    router.push(targetPath);
                }, 1500);
            }
        } catch (e) {
            setMessages(prev => [...prev, { role: 'ai', text: aiUi.chatNetworkError }]);
        } finally {
            setIsLoading(false);
        }
    };

    if (isHidden) return null;

    return (
        <>


            {/* Centered Chat Boat/Window */}
            {isOpen && (
                <div className="fixed inset-0 z-[1001] flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-300" style={{ paddingLeft: '8px', paddingRight: '8px', paddingTop: '8px', paddingBottom: '8px' }}>
                    <div
                        className={`w-full max-w-[450px] bg-white rounded-[2.5rem] shadow-[0_30px_100px_-20px_rgba(0,0,0,0.4)] border border-slate-200 overflow-hidden flex flex-col transition-all duration-500 transform ${isMinimized ? 'h-16' : 'h-[650px] max-h-[90vh]'}`}
                        style={{ paddingBottom: '8px' }}
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 flex items-center justify-between text-white shrink-0" style={{ padding: '8px' }}>
                            <div className="flex items-center gap-2">
                                <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                                    <FaRobot size={24} />
                                </div>
                                <div className="text-left" style={{ paddingTop: '2px' }}>
                                    <h4 className="font-bold text-sm leading-tight text-white">BillGST AI Assistant</h4>
                                    <div className="flex items-center gap-1.5">
                                        <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                                        <span className="text-[10px] text-indigo-100 font-bold uppercase tracking-wider">Active Now</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-1">
                                <button onClick={() => setIsMinimized(!isMinimized)} className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-xl transition-colors">
                                    <FaMinus size={14} />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-rose-500/20 rounded-xl transition-colors border border-white/10 active:scale-95">
                                    <FaTimes size={18} />
                                </button>
                            </div>
                        </div>

                        {!isMinimized && (
                            <>
                                {/* Chat Area */}
                                <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50" style={{ paddingLeft: '8px', paddingRight: '8px', paddingTop: '8px', paddingBottom: '8px' }}>
                                    {messages.map((m, i) => (
                                        <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`} style={{ paddingLeft: '8px', paddingRight: '8px', paddingTop: '4px', paddingBottom: '4px' }}>
                                            <div className={`max-w-[85%] text-sm leading-relaxed ${m.role === 'user'
                                                ? 'bg-indigo-600 text-white rounded-3xl rounded-tr-none shadow-md'
                                                : 'bg-white text-slate-700 border border-slate-100 rounded-3xl rounded-tl-none shadow-sm'
                                                }`}
                                                style={{ padding: '8px' }}
                                            >
                                                {m.text}
                                            </div>
                                        </div>
                                    ))}
                                    {isLoading && (
                                        <div className="flex justify-start" style={{ paddingLeft: '8px' }}>
                                            <div className="bg-white border border-slate-100 rounded-3xl rounded-tl-none flex gap-1.5 shadow-sm" style={{ padding: '8px' }}>
                                                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
                                                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                            </div>
                                        </div>
                                    )}

                                    {messages.length < 3 && (
                                        <div className="flex flex-wrap gap-2 pt-2" style={{ paddingLeft: '8px' }}>
                                            {aiUi.suggestions.map((s, i) => (
                                                <button
                                                    key={i}
                                                    onClick={() => { setInput(s); }}
                                                    className="text-[10px] font-bold bg-white text-indigo-600 rounded-full border border-indigo-50 shadow-sm hover:bg-indigo-50 transition-all flex items-center gap-1.5"
                                                    style={{ padding: '8px 12px' }}
                                                >
                                                    <FaLightbulb className="text-amber-500" /> {s}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Input Area */}
                                <div className="p-6 bg-white border-t border-slate-100 shrink-0" style={{ paddingLeft: '8px', paddingRight: '8px', paddingTop: '8px', paddingBottom: '8px' }}>
                                    <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-[1.5rem] border border-slate-200 focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500 transition-all" style={{ paddingLeft: '8px', paddingRight: '8px' }}>
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                            placeholder={aiUi.askAnythingPlaceholder}
                                            className="flex-1 bg-transparent border-none outline-none px-4 py-3 text-sm text-slate-700 font-medium"
                                        />
                                        <button
                                            onClick={async () => {
                                                const speechLang = getSpeechRecognitionLang(selectedLang, true);
                                                try {
                                                    const { isNativeApp, getNativePlugin } = await import('@/lib/utils');
                                                    if (isNativeApp()) {
                                                        const SpeechRecognition = getNativePlugin('SpeechRecognition');
                                                        if (SpeechRecognition) {
                                                            const hasPerm = await SpeechRecognition.checkPermissions();
                                                            if (hasPerm.speechRecognition !== 'granted') {
                                                                const request = await SpeechRecognition.requestPermissions();
                                                                if (request.speechRecognition !== 'granted') {
                                                                    toast.error(aiUi.micDenied);
                                                                    return;
                                                                }
                                                            }
                                                            toast.success(aiUi.listeningToast, { icon: '🎙️', style: { borderRadius: '15px' } });
                                                            const result = await SpeechRecognition.start({
                                                                language: speechLang,
                                                                maxResults: 1,
                                                                prompt: aiUi.speakPrompt,
                                                                partialResults: false,
                                                            });
                                                            if (result.matches && result.matches.length > 0) {
                                                                setInput(result.matches[0]);
                                                            }
                                                            return;
                                                        }
                                                    }
                                                } catch(e) { }

                                                const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
                                                if(!SpeechRecognitionClass) {
                                                    toast.error(aiUi.voiceUnsupported);
                                                    return;
                                                }
                                                try {
                                                    const recognition = new SpeechRecognitionClass();
                                                    recognition.lang = speechLang;
                                                    recognition.onstart = () => {
                                                        toast.success(aiUi.listeningToast, { icon: '🎙️', style: { borderRadius: '15px' } });
                                                    };
                                                    recognition.onresult = (event: any) => {
                                                        const transcript = event.results[0][0].transcript;
                                                        setInput(transcript);
                                                    };
                                                    recognition.onerror = (e: any) => {
                                                        if(e.error === 'not-allowed') toast.error(aiUi.micDenied);
                                                    };
                                                    recognition.start();
                                                } catch(e) {
                                                    toast.error(aiUi.voiceStartFailed);
                                                }
                                            }}
                                            className="p-3 text-slate-400 hover:text-indigo-600 transition-colors"
                                            title={aiUi.speakPrompt}
                                        >
                                            <FaMicrophone size={18} />
                                        </button>
                                        <button
                                            onClick={handleSend}
                                            disabled={!input.trim() || isLoading}
                                            className="w-12 h-12 bg-indigo-600 text-white rounded-2xl flex items-center justify-center hover:bg-indigo-700 disabled:opacity-50 shadow-lg shadow-indigo-200 transition-all active:scale-95"
                                        >
                                            <FaPaperPlane size={16} />
                                        </button>
                                    </div>
                                    <p className="text-[10px] text-center text-slate-400 mt-4 font-black uppercase tracking-[0.2em]">BillGST Intelligence</p>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
