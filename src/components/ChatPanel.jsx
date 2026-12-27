import React, { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Bot, Loader2, MessageSquare, Send, Trash2, User } from 'lucide-react';
import { PRESET_QUESTIONS } from '../data/inventions.js';
import { askInventionChat } from '../services/api.js';
import { clearChatHistory, getChatHistory, saveChatHistory } from '../services/storage.js';

export default function ChatPanel({ invention }) {
  const [messages, setMessages] = useState(() => getChatHistory(invention.slug));
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef(null);

  // Switch chat history cleanly when user navigates between inventions
  useEffect(() => {
    setMessages(getChatHistory(invention.slug));
    setError('');
    setInput('');
  }, [invention.slug]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages, loading]);

  const sendQuestion = async (questionText) => {
    const q = (questionText ?? input).trim();
    if (!q || loading) return;

    setError('');
    setInput('');
    const userMsg = { role: 'user', content: q, ts: Date.now() };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    saveChatHistory(invention.slug, nextHistory);
    setLoading(true);

    try {
      const context = [
        `Adı: ${invention.name}`,
        `Tarih: ${invention.date}`,
        `Mucit/Uygarlık: ${invention.inventor}`,
        `Köken: ${invention.origin}`,
        `Amaç: ${invention.purpose}`,
        `Nasıl çalışır: ${invention.howItWorks}`,
      ].join('\n');

      const res = await askInventionChat({
        inventionName: invention.name,
        inventionContext: context,
        question: q,
        history: messages.slice(-6),
      });

      const botMsg = { role: 'assistant', content: res.answer, ts: Date.now() };
      const finalHistory = [...nextHistory, botMsg];
      setMessages(finalHistory);
      saveChatHistory(invention.slug, finalHistory);
    } catch (err) {
      setError(
        err.message ||
          'Yapay zekâ yanıtı alınamadı. GEMINI_API_KEY ortam değişkeninin tanımlı olduğundan emin olun.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    clearChatHistory(invention.slug);
    setMessages([]);
    setError('');
  };

  return (
    <section className="rounded-3xl bg-cream-50/95 dark:bg-navy-900/95 border border-sepia-200 dark:border-navy-700 p-5 sm:p-8 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-navy-900 dark:bg-gold-500 text-gold-300 dark:text-navy-950 flex items-center justify-center">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display font-bold text-2xl text-navy-900 dark:text-cream-50">
              Bu İcat Hakkında Soru Sor
            </h2>
            <p className="text-xs sm:text-sm text-sepia-600 dark:text-cream-300/80">
              <strong>{invention.name}</strong> hakkında yapay zekâ rehberine dilediğinizi sorun.
              Sohbet geçmişiniz yalnızca bu icat için saklanır.
            </p>
          </div>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-sepia-700 dark:text-cream-300 border border-sepia-200 dark:border-navy-700 hover:bg-cream-200/70 dark:hover:bg-navy-800 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Sohbeti Temizle
          </button>
        )}
      </div>

      {/* Preset question buttons */}
      <div className="mb-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-sepia-600 dark:text-gold-300 mb-2.5">
          Hazır Sorular
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESET_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={loading}
              onClick={() => sendQuestion(q)}
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-gold-50 dark:bg-navy-800 text-navy-900 dark:text-gold-200 border border-gold-300/70 dark:border-navy-700 hover:bg-gold-200/80 dark:hover:bg-navy-700 transition-colors disabled:opacity-60"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Messages area */}
      <div className="rounded-2xl bg-cream-100/90 dark:bg-navy-950/70 border border-sepia-200/70 dark:border-navy-800 p-4 min-h-[180px] max-h-[420px] overflow-y-auto space-y-4">
        {messages.length === 0 ? (
          <div className="h-36 flex flex-col items-center justify-center text-center text-sepia-600 dark:text-cream-300/70 text-sm px-4">
            <Bot className="w-8 h-8 text-gold-600 dark:text-gold-400 mb-2" />
            Yukarıdaki hazır sorulardan birini seçin veya aşağıya kendi sorunuzu yazın.
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div
                key={`${msg.ts || idx}-${idx}`}
                className={`flex items-start gap-2.5 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                    isUser
                      ? 'bg-gold-500 text-navy-950'
                      : 'bg-navy-900 dark:bg-navy-700 text-gold-300'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    isUser
                      ? 'bg-navy-900 text-cream-50 dark:bg-gold-500 dark:text-navy-950 rounded-tr-sm'
                      : 'bg-cream-50 dark:bg-navy-800 text-navy-900 dark:text-cream-100 border border-sepia-200/80 dark:border-navy-700 rounded-tl-sm'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            );
          })
        )}

        {loading && (
          <div className="flex items-center gap-2.5 text-sm text-sepia-700 dark:text-gold-300">
            <div className="w-8 h-8 rounded-full bg-navy-900 text-gold-300 flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
            <span>Yanıt hazırlanıyor...</span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {error && (
        <div className="mt-4 p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs sm:text-sm flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Custom input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="mt-4 flex gap-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`${invention.name} hakkında kendi sorunuzu yazın...`}
          className="flex-1 px-4 py-3 rounded-xl bg-cream-100 dark:bg-navy-950 border border-sepia-300/70 dark:border-navy-700 text-navy-900 dark:text-cream-100 placeholder:text-sepia-500 text-sm focus:outline-none focus:ring-2 focus:ring-gold-400"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-5 py-3 rounded-xl bg-navy-900 dark:bg-gold-500 text-gold-200 dark:text-navy-950 font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-navy-800 dark:hover:bg-gold-400 transition-colors disabled:opacity-50 shrink-0"
        >
          <Send className="w-4 h-4" />
          <span className="hidden sm:inline">Gönder</span>
        </button>
      </form>
    </section>
  );
}
