import React, { useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, RotateCcw, Volume2, VolumeX, Info } from 'lucide-react';
import { synthesizeSpeechGoogle } from '../services/api.js';

const SPEEDS = [0.75, 1, 1.25, 1.5];

export default function TtsPlayer({ text }) {
  const [status, setStatus] = useState('idle'); // idle | loading | playing | paused | error
  const [provider, setProvider] = useState(null); // 'google' | 'browser'
  const [providerNote, setProviderNote] = useState('');
  const [speed, setSpeed] = useState(1);
  const [volume, setVolume] = useState(0.9);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const audioRef = useRef(null);
  const audioUrlRef = useRef(null);
  const utteranceRef = useRef(null);
  const progressTimerRef = useRef(null);
  const approxStartRef = useRef(0);

  const stopAll = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (progressTimerRef.current) {
      clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    setProgress(0);
    setCurrentTime(0);
    setStatus('idle');
  };

  useEffect(() => {
    return () => {
      if (audioRef.current) audioRef.current.pause();
      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.playbackRate = speed;
    }
  }, [volume, speed]);

  const startBrowserSpeech = (note) => {
    if (!('speechSynthesis' in window)) {
      setStatus('error');
      setProviderNote('Tarayıcınız sesli okuma (SpeechSynthesis) özelliğini desteklemiyor.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = speed;
    utterance.volume = volume;

    const voices = window.speechSynthesis.getVoices();
    const trVoice = voices.find((v) => v.lang?.toLowerCase().startsWith('tr'));
    if (trVoice) utterance.voice = trVoice;

    const estDuration = Math.max(5, text.split(/\s+/).length / (2.5 * speed));
    setDuration(estDuration);
    approxStartRef.current = Date.now();

    utterance.onstart = () => {
      setStatus('playing');
      progressTimerRef.current = setInterval(() => {
        const elapsed = (Date.now() - approxStartRef.current) / 1000;
        setCurrentTime(Math.min(estDuration, elapsed));
        setProgress(Math.min(100, (elapsed / estDuration) * 100));
      }, 250);
    };

    utterance.onend = () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      setProgress(100);
      setStatus('idle');
    };

    utterance.onerror = () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      setStatus('error');
      setProviderNote('Tarayıcı seslendirmesi sırasında hata oluştu.');
    };

    utteranceRef.current = utterance;
    setProvider('browser');
    setProviderNote(note);
    window.speechSynthesis.speak(utterance);
  };

  const handlePlay = async () => {
    if (status === 'paused') {
      if (provider === 'google' && audioRef.current) {
        await audioRef.current.play();
        setStatus('playing');
      } else if (provider === 'browser' && window.speechSynthesis) {
        window.speechSynthesis.resume();
        setStatus('playing');
      }
      return;
    }

    if (provider === 'google' && audioRef.current && audioUrlRef.current) {
      audioRef.current.playbackRate = speed;
      audioRef.current.volume = volume;
      await audioRef.current.play();
      setStatus('playing');
      return;
    }

    setStatus('loading');
    setProviderNote('');

    try {
      const res = await synthesizeSpeechGoogle(text, speed);
      const binary = atob(res.audioContent);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: res.mimeType || 'audio/mpeg' });

      if (audioUrlRef.current) URL.revokeObjectURL(audioUrlRef.current);
      const url = URL.createObjectURL(blob);
      audioUrlRef.current = url;

      const audio = new Audio(url);
      audio.volume = volume;
      audio.playbackRate = speed;
      audio.onloadedmetadata = () => setDuration(audio.duration || 0);
      audio.ontimeupdate = () => {
        if (audio.duration) {
          setCurrentTime(audio.currentTime);
          setProgress((audio.currentTime / audio.duration) * 100);
        }
      };
      audio.onended = () => {
        setProgress(100);
        setStatus('idle');
      };

      audioRef.current = audio;
      setProvider('google');
      setProviderNote('Google Cloud Text-to-Speech (tr-TR doğal ses) kullanılıyor.');
      await audio.play();
      setStatus('playing');
    } catch (err) {
      startBrowserSpeech(
        `Google Cloud TTS kullanılamadığı için tarayıcınızın SpeechSynthesis özelliği kullanılıyor. (${err.message})`
      );
    }
  };

  const handlePause = () => {
    if (provider === 'google' && audioRef.current) {
      audioRef.current.pause();
      setStatus('paused');
    } else if (provider === 'browser' && window.speechSynthesis) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  };

  const handleRestart = () => {
    if (provider === 'google' && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setStatus('playing');
    } else if (provider === 'browser') {
      startBrowserSpeech(providerNote);
    } else {
      handlePlay();
    }
  };

  const formatTime = (sec) => {
    if (!Number.isFinite(sec) || sec <= 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="no-print rounded-2xl bg-navy-900 text-cream-100 p-4 border border-gold-500/40 shadow-md space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {status === 'playing' ? (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-sm hover:bg-gold-400 transition-colors"
            >
              <Pause className="w-4 h-4" />
              Duraklat
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePlay}
              disabled={status === 'loading'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-500 text-navy-950 font-bold text-sm hover:bg-gold-400 transition-colors disabled:opacity-70"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Ses Oluşturuluyor...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  {status === 'paused' ? 'Devam Et' : 'Gazeteyi Sesli Oku'}
                </>
              )}
            </button>
          )}

          {(status === 'playing' || status === 'paused' || progress > 0) && (
            <button
              type="button"
              onClick={handleRestart}
              title="Baştan başlat"
              className="p-2 rounded-xl bg-navy-800 hover:bg-navy-700 border border-navy-600 text-cream-100 transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          )}

          {(status === 'playing' || status === 'paused') && (
            <button
              type="button"
              onClick={stopAll}
              className="px-2.5 py-1.5 rounded-lg text-xs text-cream-300 hover:text-cream-50 hover:bg-navy-800 transition-colors"
            >
              Durdur
            </button>
          )}
        </div>

        {/* Speed & Volume */}
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1 bg-navy-800 px-2 py-1 rounded-lg border border-navy-700">
            <span className="text-cream-300/80 mr-1">Hız:</span>
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`px-1.5 py-0.5 rounded font-semibold transition-colors ${
                  speed === s ? 'bg-gold-500 text-navy-950' : 'text-cream-200 hover:bg-navy-700'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            {volume === 0 ? (
              <VolumeX className="w-4 h-4 text-cream-300" />
            ) : (
              <Volume2 className="w-4 h-4 text-gold-300" />
            )}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Ses seviyesi"
              className="w-20 accent-gold-500"
            />
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="h-1.5 w-full rounded-full bg-navy-700 overflow-hidden">
          <div
            className="h-full bg-gold-400 transition-all duration-200"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-cream-300/75">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Provider info */}
      {providerNote && (
        <div className="flex items-start gap-1.5 text-[11px] text-gold-200/90 bg-navy-800/80 px-3 py-2 rounded-lg">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{providerNote}</span>
        </div>
      )}
    </div>
  );
}
