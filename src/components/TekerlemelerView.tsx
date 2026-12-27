import React, { useState, useEffect, useRef } from 'react';
import { TONGUE_TWISTER_GROUPS } from '../data/tongueTwisters';
import { speakTurkishText, stopTurkishSpeech } from '../utils/speech';
import { Play, Square, Mic, Target } from 'lucide-react';

interface TekerlemelerViewProps {
  onPracticeSentence: (sentence: string, contextTitle: string) => void;
}

export const TekerlemelerView: React.FC<TekerlemelerViewProps> = ({ onPracticeSentence }) => {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stopPlayback = () => {
    stopTurkishSpeech();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlayingId(null);
  };

  useEffect(() => {
    return () => {
      stopTurkishSpeech();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handlePlayTwister = (id: string, text: string, audioUrl?: string) => {
    if (playingId === id) {
      stopPlayback();
      return;
    }

    stopPlayback();
    setPlayingId(id);

    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        if (audioRef.current === audio) audioRef.current = null;
        setPlayingId((prev) => (prev === id ? null : prev));
      };

      audio.onerror = () => {
        if (audioRef.current === audio) audioRef.current = null;
        speakTurkishText(text, {
          rate: 0.9,
          onEnd: () => setPlayingId((prev) => (prev === id ? null : prev)),
          onError: () => setPlayingId((prev) => (prev === id ? null : prev)),
        });
      };

      audio.play().catch(() => {
        if (audioRef.current === audio) audioRef.current = null;
        speakTurkishText(text, {
          rate: 0.9,
          onEnd: () => setPlayingId((prev) => (prev === id ? null : prev)),
          onError: () => setPlayingId((prev) => (prev === id ? null : prev)),
        });
      });
      return;
    }

    speakTurkishText(text, {
      rate: 0.9,
      onEnd: () => setPlayingId((prev) => (prev === id ? null : prev)),
      onError: () => setPlayingId((prev) => (prev === id ? null : prev)),
    });
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white border border-[#E2DDD5] rounded-2xl p-6 shadow-2xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#059669] uppercase tracking-wider">
          <Target className="w-4 h-4" />
          <span>Diksiyon & Artikülasyon Antrenmanı</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#1E1B4B] tracking-tight">
          Tekerlemeler
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Ses gruplarına göre düzenlenmiş diksiyon tekerlemeleriyle dudak, dil ve çene kaslarınızı
          güçlendirin. Önce dinleyin, ardından mikrofona okuyarak telaffuzunuzu analiz edin.
        </p>
      </div>

      {/* Grouped Sound Exercises */}
      <div className="space-y-8">
        {TONGUE_TWISTER_GROUPS.map((group) => (
          <section key={group.id} className="space-y-5">
            {/* Group Banner (e.g., B - P Ses Alıştırması) */}
            <div className="bg-[#1E1B4B] text-white rounded-2xl px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  {group.title}
                </h3>
                <p className="text-xs sm:text-sm text-indigo-200">{group.subtitle}</p>
              </div>
              <div className="text-xs font-mono tabular-nums text-[#34D399] font-semibold">
                {group.sections.reduce((sum, s) => sum + s.items.length, 0)} Tekerleme
              </div>
            </div>

            {/* Sub-sections (e.g., B Sesi Alıştırması, P Sesi Alıştırması) */}
            <div className="space-y-6">
              {group.sections.map((section) => (
                <div
                  key={section.id}
                  className="bg-white border border-[#E2DDD5] rounded-2xl p-5 sm:p-6 shadow-2xs space-y-4"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-[#EAE6DF] pb-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#059669] text-white font-extrabold text-lg flex items-center justify-center shrink-0">
                        {section.soundSymbol}
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-extrabold text-[#1E1B4B]">
                          {section.title}
                        </h4>
                        <p className="text-xs text-stone-500 font-mono tabular-nums">
                          {section.items.length} örnek cümle
                        </p>
                      </div>
                    </div>
                  </div>

                  <ol className="divide-y divide-[#EAE6DF]">
                    {section.items.map((item, idx) => {
                      const isPlaying = playingId === item.id;

                      return (
                        <li
                          key={item.id}
                          className="py-4 first:pt-1 last:pb-0 flex flex-col md:flex-row md:items-center justify-between gap-4"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="w-6 h-6 rounded-lg bg-[#FAF8F5] border border-[#E2DDD5] text-stone-500 font-mono tabular-nums text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                              {idx + 1}
                            </span>
                            <p className="text-sm sm:text-base font-medium text-[#1E1B4B] leading-relaxed">
                              {item.text}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 pl-9 md:pl-0">
                            <button
                              type="button"
                              onClick={() => handlePlayTwister(item.id, item.text, item.audioUrl)}
                              aria-label={isPlaying ? 'Seslendirmeyi durdur' : 'Dinle'}
                              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                                isPlaying
                                  ? 'bg-[#059669] border-[#059669] text-white'
                                  : 'bg-[#FAF8F5] border-[#D5CFE8] text-[#1E1B4B] hover:border-[#059669] hover:text-[#059669]'
                              }`}
                            >
                              {isPlaying ? (
                                <>
                                  <Square className="w-3.5 h-3.5 fill-current" />
                                  <span>Durdur</span>
                                </>
                              ) : (
                                <>
                                  <Play className="w-3.5 h-3.5 fill-current" />
                                  <span>Dinle</span>
                                </>
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                stopPlayback();
                                onPracticeSentence(
                                  item.text,
                                  `${group.title} · ${section.title}`
                                );
                              }}
                              className="px-3.5 py-2 bg-[#1E1B4B] hover:bg-[#312E81] text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                            >
                              <Mic className="w-3.5 h-3.5 text-[#34D399]" />
                              <span>Telaffuz Et & Puan Al</span>
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
