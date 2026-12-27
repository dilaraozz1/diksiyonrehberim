import React, { useState, useRef } from 'react';
import { PracticeHistoryItem, PronunciationEvaluation } from '../types';
import { VoiceAnalysisPanel } from './VoiceAnalysisPanel';
import {
  Mic,
  Play,
  Pause,
  Clock,
  CheckCircle2,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

interface FreePracticeStudioProps {
  history: PracticeHistoryItem[];
  onSaveResult: (result: {
    evaluation: PronunciationEvaluation;
    historyItem: PracticeHistoryItem;
    activityType: 'studio';
    contextTitle: string;
  }) => void;
}

const PRESET_PRACTICE_SENTENCES = [
  {
    id: 'p1',
    category: '01 · A Sesi – Abana’dan Adana’ya',
    text: "Abana'dan Adana'ya abarta abarta apar topar ahlatla ağdalı avuntuya ahmak Ahmet'in avandalıklarını aparanlardan Acar Abdullah ile aptal Abdi akşam akşam bize geldi.",
  },
  {
    id: 'p2',
    category: '02 · T-K Sesi – Takatukacı',
    text: 'Al bu tıkı tıkıları takatukacıya takatukalatmaya götür. Takatukacı takatukaları takatukalatmam derse takatukaları takatukacıdan takatukalatmadan al getir.',
  },
  {
    id: 'p3',
    category: '03 · A Sesi – Adalardan Adalara',
    text: "Adalardan adalara adanan Adanalı abruşun abarta abarta ahlatlı ağdacının avutucu avuntucu ahmak aptal Abdurrahman'ın apraşı ağır ağır gidiyordu.",
  },
  {
    id: 'p4',
    category: '04 · O Sesi – Ok Meydanı',
    text: "Ok meydanından Oğuz eline otostop yap. Oltu'da volta at. Olta al. Orhangazi'de Orhan Elili Orhan'a otostopçuluk öğret. Sonra da Osmancıklı Osman'a o toydu, fotoydu, lotoydu say dök.",
  },
  {
    id: 'p5',
    category: '05 · U Sesi – Uluborlulu Ulviye',
    text: "Uluborlulu utangaç Ulviye ile Urlalı uğursuz Ulvi uğraşa uğraşa Urfa'daki urgancıları uzun uzun ulam ulam urgan sattılar.",
  },
  {
    id: 'p6',
    category: '06 · İ Sesi – İbibikler',
    text: "İbibiklerin ibibiklerini iyice iyileştirmek için İstinyeli istifçi İbiş'in istif istiridyelerini mi yoksa İskilipli İspinoz işportacı İshak'ın işliğindeki ibrişimler mi daha iyi bilemiyorum.",
  },
  {
    id: 'p7',
    category: '07 · E Sesi – Eleştirmen Eşref',
    text: "Eğer eleştirel eleştirmen Eşref ile Edremitli Bedri'yi Ege'nin en iyi eğercisi biliyorlarsa ben de en iyi Ermenekli Erdem Ergeni'nin en iyi elektrikçisidir derim.",
  },
  {
    id: 'p8',
    category: '08 · Ö-Ü Sesi – Özdemir ve Özakman',
    text: "Özellikle özerklik üzerine Özdemir'e özgü özgün ve özgül özellikleri izleyen Özbekli Özcan'la Özakman ızgan usken özülken ozonlara ozanlara uzanarak ezeli üzüntülerini azalttılar azalttılar, sonra da kuşları azad ederek yan gelip yattılar.",
  },
  {
    id: 'p9',
    category: '09 · P Sesi – Pülverizatör',
    text: "Pınarbaşılı pimpirik pompacı Pötürgeli Pazvantoğlu pusaççı Paskalya'dan palaskasız pis bıyık Pascal Pasin, pülümsürlülere pülverizatörün Türkçesini satmış. Pülverizatörün Türkçesi mi ne? Püskürteç.",
  },
  {
    id: 'p10',
    category: '10 · M Sesi – Marmara Mermercileri',
    text: "Marmara'daki karmakarışık mermerciler mermerciliği meslek edinmişler ama Mamak'taki mamacılar manyetizmacılıkla marmelatçılığı meslek edinememişler.",
  },
  {
    id: 'p11',
    category: '11 · V Sesi – Veli ve Vahit',
    text: "Gııbırcı Veli ile vıdı vıdıcı Veli, Veli'nin nimeti Batman Vahit'e vilayette veda edip vefaya doğru vaveylasız velevasız velespitle volta vururlarken voleybolcu Vatran, virtüöz vicdani ve viranşehirli vatansever viyolonselist Vecibe ile karşılaştılar.",
  },
  {
    id: 'p12',
    category: '12 · S-Z Sesi – Sazende Şazi',
    text: "Sazende Şazi ile Zifoz Zihni zaman zaman sizin sokağın sağ köşesinde sinsi sinsi fiskoslaşarak sizi zibidi Suzi'ye sonsuz ve sorumsuz bir hayasızlıkla ikide bir şikayet ederler.",
  },
  {
    id: 'p13',
    category: '13 · Ş Sesi – Şavşatlı Şaban',
    text: 'Şavşatlı Şaban şakır şakır şaldır şupşakçı şekip bir de şıp sevdi Şehime şifahaneden şeytan kuşu mu, şömine masası mı, masa şemsiyesi mi, şoson mu, şezlong mu ne bir şeyler almaya gittiler.',
  },
  {
    id: 'p14',
    category: '14 · Ş-S Sesi – Şu Köşe Yaz Köşesi',
    text: 'Şu köşe yaz köşesi, şu köşe kış köşesi, ortada boş su şişesi.',
  },
  {
    id: 'p15',
    category: '15 · Ş-P Sesi – Paşa Tası',
    text: 'Paşa tası ile beş tas hoşaf, Şemse Paşa pasajında üç tas hoşaf.',
  },
  {
    id: 'p16',
    category: '16 · Ç Sesi – Çatalcalı Topal Çoban',
    text: 'Çatalcada topal çoban çatal yapar, çatal satar. Nesi için Çatalcada topal çoban çatal yapar, çatal satar? Karı için Çatalcada topal çoban çatal yapar, çatal satar.',
  },
  {
    id: 'p17',
    category: '17 · N Sesi – Namlı Nallıhan',
    text: "Namlı Nallıhan nesinin nallalarını nazikane nergis satan nöbet şekeri alan Nezaket'e vermesine ne dersin?",
  },
  {
    id: 'p18',
    category: '18 · R Sesi – Rizeli Remzi',
    text: "Ramazan'da Rizeli Remzi rüküş Rümeysa'ya rastlamış da römorkör riziko rokoko rühülkudüs, rüzgar gülü, rıhzır, rehabilitasyon, rızk, rot, rop, rint, ring, ray ve radyoaktivite nedir diye sormuş.",
  },
  {
    id: 'p19',
    category: '19 · Z-S Sesi – Samanı Saklayan Zihni',
    text: 'Zamanı gelsin diye samanı saklayan Zihni, saatinin zembereğinden saman sarısı seslerin serpildiğini hissedince zır zır ağladı.',
  },
  {
    id: 'p20',
    category: '20 · D Sesi – Vedat’ı Caddede Durdurdum',
    text: "Vedat'ı cadde de durdurdum da dedim ki şu dar dünyada delilerle dertli dedeler için de dindindin durdun da kendi derdini döküp dereden tepeden dört çift lakırtı edecek bir hem derdi neden bulamadın?",
  },
  {
    id: 'p21',
    category: '21 · K-G Sesi – Galata Kulesi Kahvecisi',
    text: 'Galata Kulesi kapısı karşısındaki kuru kahvecinin gagası çıkık dişi kırık kurbağa kapalı kara koncolos kalfası halkı karışıklığa getirip kahveye kavruk kakule kırığı kattı.',
  },
  {
    id: 'p22',
    category: '22 · B-D-T Sesi – Batıtepe',
    text: "Batıtepe'de tahta depo dibinde beytufe teden putlu dede tekkesinden matrut bitli Vedat dar derede tatlı duttan dürülüp pide yutup pösteki tidede dört ayda dört türlü derde tutuldu.",
  },
  {
    id: 'p23',
    category: '23 · L-A Sesi – Aladana',
    text: 'Elalem bir aladana aldı, aladanalandı da biz bir aladana alıp aladanalanamadık. Eller bazmalamandı da biz bazlanamadık.',
  },
  {
    id: 'p24',
    category: '24 · K Sesi – Kırk Kırık Küp',
    text: 'Kırk kırık küp, kırkının da kulbu kırık kara küp.',
  },
  {
    id: 'p25',
    category: '25 · M-Ş Sesi – Mahkemeleşmiş mi',
    text: 'Yemişlememiş mahkemeye gitmiş, mahkemeleşmiş mi mahkemeleşmemiş mi?',
  },
  {
    id: 'p26',
    category: '26 · K-L-R Sesi – Dal ve Kartal',
    text: 'Şu karşıda bir dal, dalda bir kartal. Dal sarkar, kartal kalkar; kartal kalkar, dal sarkar. Kantar tartar.',
  },
  {
    id: 'p27',
    category: '27 · K-R Sesi – Kara Kuru Kavak',
    text: 'Şu karşıda kara kuru kavak, karardı mı ey kara kuru kavak, sarardı mı ey kara kuru kavak?',
  },
  {
    id: 'p28',
    category: '28 · S-K-M Sesi – Yoğurdu Sarımsaklasak',
    text: 'Bu yoğurdu sarımsaklasak da mı saklasak, sarımsaklamasak da mı saklasak? Bu yoğurdu mayalamalı da mı saklamalı, mayalamamalı da mı saklamalı?',
  },
];

export const FreePracticeStudio: React.FC<FreePracticeStudioProps> = ({
  history,
  onSaveResult,
}) => {
  const [activeSentence, setActiveSentence] = useState<string>(PRESET_PRACTICE_SENTENCES[0].text);
  const [activeCategory, setActiveCategory] = useState<string>(PRESET_PRACTICE_SENTENCES[0].category);
  const [customDraft, setCustomDraft] = useState<string>('');
  const [playingHistoryId, setPlayingHistoryId] = useState<string | null>(null);
  const historyAudioRef = useRef<HTMLAudioElement | null>(null);

  const activePresetIndex = PRESET_PRACTICE_SENTENCES.findIndex(
    (preset) => preset.text === activeSentence
  );

  const handleApplyCustomSentence = () => {
    const trimmed = customDraft.trim();
    if (!trimmed) return;
    setActiveSentence(trimmed);
    setActiveCategory('Özel Öğrenci Cümlesi');
  };

  const handleSelectPreset = (preset: (typeof PRESET_PRACTICE_SENTENCES)[number]) => {
    setActiveSentence(preset.text);
    setActiveCategory(preset.category);
  };

  const handleStepPreset = (direction: -1 | 1) => {
    const currentIndex = activePresetIndex === -1 ? 0 : activePresetIndex;
    const nextIndex =
      (currentIndex + direction + PRESET_PRACTICE_SENTENCES.length) %
      PRESET_PRACTICE_SENTENCES.length;
    handleSelectPreset(PRESET_PRACTICE_SENTENCES[nextIndex]);
  };

  const handleToggleHistoryAudio = (item: PracticeHistoryItem) => {
    if (!item.audioUrl) return;

    if (playingHistoryId === item.id) {
      historyAudioRef.current?.pause();
      setPlayingHistoryId(null);
      return;
    }

    if (historyAudioRef.current) {
      historyAudioRef.current.pause();
    }
    const audio = new Audio(item.audioUrl);
    historyAudioRef.current = audio;
    audio.onended = () => setPlayingHistoryId(null);
    audio
      .play()
      .then(() => setPlayingHistoryId(item.id))
      .catch(() => setPlayingHistoryId(null));
  };

  return (
    <div className="space-y-6">
      {/* Studio Intro Header */}
      <div className="bg-white border border-[#E2DDD5] rounded-2xl p-6 shadow-2xs space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#059669]">
          <Mic className="w-4 h-4" />
          <span>Canlı Ses Kayıt ve Telaffuz Analiz Stüdyosu</span>
        </div>
        <h2 className="text-2xl font-extrabold text-[#1E1B4B] tracking-tight text-balance">
          Sesinizi Kaydedin, Telaffuz ve Tonlamanızı Anında Analiz Edin
        </h2>
        <p className="text-sm text-stone-600 max-w-3xl leading-relaxed">
          Aşağıdaki stüdyoda hedef cümleyi doğrudan mikrofona okuyun veya kendi cümlenizi yazın.
          Sistem ses dalganızı, konuşma hızınızı, ses şiddetinizi, tonlama aralığınızı ve kelime bazlı
          Türkçe diksiyon doğruluğunuzu gerçek zamanlı analiz eder.
        </p>
      </div>

      {/* Main Two-Zone Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Primary Voice Recording & Analysis Stage (Left 8 cols) */}
        <div className="lg:col-span-8">
          <VoiceAnalysisPanel
            targetSentence={activeSentence}
            contextTitle={activeCategory}
            onSaveResult={(res) =>
              onSaveResult({
                ...res,
                activityType: 'studio',
                contextTitle: activeCategory,
              })
            }
          />
        </div>

        {/* Right Side Control Deck: Custom Sentence + Presets (Right 4 cols) */}
        <aside className="lg:col-span-4 space-y-5">
          {/* Custom Sentence Card */}
          <div className="bg-white border border-[#E2DDD5] rounded-2xl p-5 shadow-2xs space-y-3">
            <label
              htmlFor="custom-practice-input"
              className="block text-sm font-bold text-[#1E1B4B]"
            >
              Kendi Cümlenizi Ekleyin
            </label>
            <textarea
              id="custom-practice-input"
              value={customDraft}
              onChange={(e) => setCustomDraft(e.target.value)}
              placeholder="Pratik yapmak istediğiniz Türkçe cümleyi buraya yazın..."
              rows={3}
              className="w-full p-3 bg-[#FAF8F5] border border-[#E2DDD5] focus:border-[#059669] focus:outline-none rounded-xl text-stone-900 text-sm leading-relaxed"
            />
            <button
              type="button"
              onClick={handleApplyCustomSentence}
              disabled={!customDraft.trim()}
              className="w-full py-2.5 px-4 bg-[#1E1B4B] hover:bg-[#312E81] disabled:bg-stone-300 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer disabled:cursor-not-allowed whitespace-nowrap"
            >
              Bu Cümleyi Stüdyoya Aktar
            </button>
          </div>

          {/* Preset Practice Sentences List */}
          <div className="bg-white border border-[#E2DDD5] rounded-2xl p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#1E1B4B]">Hazır Çalışma Cümleleri</h3>
                <span className="text-xs text-stone-400 font-mono tabular-nums">
                  {activePresetIndex >= 0
                    ? `${activePresetIndex + 1} / ${PRESET_PRACTICE_SENTENCES.length} seçili`
                    : `${PRESET_PRACTICE_SENTENCES.length} cümle`}
                </span>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() => handleStepPreset(-1)}
                  aria-label="Önceki cümle"
                  className="p-1.5 rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] hover:border-[#1E1B4B] text-[#1E1B4B] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStepPreset(1)}
                  aria-label="Sonraki cümle"
                  className="p-1.5 rounded-lg border border-[#E2DDD5] bg-[#FAF8F5] hover:border-[#1E1B4B] text-[#1E1B4B] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
              {PRESET_PRACTICE_SENTENCES.map((preset) => {
                const isSelected = activeSentence === preset.text;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset)}
                    className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                      isSelected
                        ? 'bg-emerald-50/70 border-[#059669] text-[#1E1B4B]'
                        : 'bg-[#FAF8F5] border-[#EAE6DF] hover:border-stone-300 text-stone-700'
                    }`}
                  >
                    <span className="block text-[11px] font-semibold text-[#059669] font-mono tabular-nums">
                      {preset.category}
                    </span>
                    <span className="block text-xs font-medium leading-relaxed line-clamp-3">
                      {preset.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>
      </div>

      {/* Session Recording & Analysis History */}
      {history.length > 0 && (
        <div className="bg-white border border-[#E2DDD5] rounded-2xl p-6 shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#059669]" />
              <h3 className="text-base font-bold text-[#1E1B4B]">
                Son Ses Kayıtlarım ve Analiz Geçmişi
              </h3>
            </div>
            <span className="text-xs text-stone-500 font-mono tabular-nums">
              {history.length} kayıt
            </span>
          </div>

          <div className="divide-y divide-[#EAE6DF]">
            {history.map((item) => (
              <div
                key={item.id}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-semibold text-[#1E1B4B] truncate">
                    "{item.targetSentence}"
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 font-mono tabular-nums">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.timestamp}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#059669] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Doğruluk %{item.accuracyScore}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>Akıcılık %{item.fluencyScore}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.durationSeconds.toFixed(1)} sn</span>
                    {item.intonationLabel && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-sans">{item.intonationLabel}</span>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.audioUrl && (
                    <button
                      type="button"
                      onClick={() => handleToggleHistoryAudio(item)}
                      className="px-3 py-1.5 bg-[#FAF8F5] border border-[#E2DDD5] hover:border-[#1E1B4B] text-[#1E1B4B] rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap"
                    >
                      {playingHistoryId === item.id ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Durdur</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>Kaydı Dinle</span>
                        </>
                      )}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSentence(item.targetSentence);
                      setActiveCategory('Tekrar Çalışması');
                    }}
                    className="px-3 py-1.5 bg-[#059669] hover:bg-[#047857] text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap"
                  >
                    Tekrar Dene
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
