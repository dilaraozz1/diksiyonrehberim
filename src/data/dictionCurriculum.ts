export interface DictionQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface DictionExampleWord {
  written: string;
  pronounced: string;
  note: string;
}

export interface DictionLessonWordItem {
  label: string;
  spokenText: string;
  audioUrl?: string;
}

export interface DictionLessonRuleBullet {
  label: string;
  description: string;
}

export interface DictionLessonSection {
  id: string;
  title?: string;
  description?: string;
  rules?: DictionLessonRuleBullet[];
  words?: DictionLessonWordItem[];
  subgroups?: {
    id: string;
    description: string;
    words: DictionLessonWordItem[];
  }[];
}

export interface DictionDetailedLesson {
  heading: string;
  intro?: string;
  introBullets?: string[];
  sections: DictionLessonSection[];
}

export interface DictionLevelModule {
  id: string;
  order: number;
  unitNumber: 1 | 2;
  unitTitle: string;
  symbol: string;
  title: string;
  subtitle: string;
  phoneticClassification: string;
  mouthPosture: string;
  keyRule: string;
  commonMistakes: string[];
  examples: DictionExampleWord[];
  detailedLesson?: DictionDetailedLesson;
  quiz: DictionQuizQuestion[];
  voiceEvaluation: {
    instruction: string;
    targetSentence: string;
    minAccuracy: number;
  };
}

export const DICTION_CURRICULUM: DictionLevelModule[] = [
  // ==================== ÜNİTE 1: ÜNLÜ HARFLER (A - Ü) ====================
  {
    id: 'unlu-a',
    order: 1,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'A',
    title: 'Seviye 1: A Ünlüsü',
    subtitle: 'A: Düz, geniş, arka dil ünlüsüdür',
    phoneticClassification: 'Düz · Geniş · Arka Dil Ünlüsü',
    mouthPosture:
      'Alt çene rahatça aşağı iner, dil tabanda ve hafif geride düz durur, dudaklar gerginleşmeden doğal biçimde açılır. Ses boğazda sıkışmadan doğrudan ağız boşluğundan çıkmalıdır.',
    keyRule:
      'Konuşma dilimizde birbirinden ayrı söylenen iki A vardır. Bunlardan biri kalın A, diğeri de ince A’dır. Her iki A bazen uzun, bazen kısa okunabilir.',
    commonMistakes: [
      'Kısa söylenmesi gerekirken "Yarın, Zarif, Laik, Sait, Yararı, Zararı, Tarikat" gibi kelimelerde A ünlüsünü yanlış olarak uzun telaffuz etmek.',
      'İnce A gerektiren "kâr" (kazanç) ile kalın A içeren "kar" (yağış) kelimelerini aynı okumak.',
    ],
    examples: [
      { written: 'Kar / Kâr', pronounced: 'Kar (kalın) / Kyar (ince A)', note: 'Anlam farkı yaratan kalın-ince A çifti' },
      { written: 'Kağan', pronounced: 'Ka:n', note: 'A + Ğ + A birleşimiyle iki ses birim A' },
    ],
    detailedLesson: {
      heading: 'A: Düz, geniş, arka dil ünlüsüdür',
      intro:
        "Konuşma dilimizde birbirinden ayrı söylenen iki A vardır. Bunlardan biri kalın A, diğeri de ince A'dır. Her iki A bazen uzun, bazen kısa okunabilir.",
      sections: [
        {
          id: 'kalin-a',
          title: 'Kalın A',
          description:
            'Dilin ön kısmı alt sıra dişlerin ardına dokunur, arka kısmı ağız boşluğunda kaşıksı bir biçim alır.',
          words: [
            { label: 'Can', spokenText: 'Can' },
            { label: 'Cam', spokenText: 'Cam' },
            { label: 'Kaya', spokenText: 'Kaya' },
            { label: 'Ada', spokenText: 'Ada' },
            { label: 'Ata', spokenText: 'Ata' },
            { label: 'Aday', spokenText: 'Aday' },
            { label: 'Damak', spokenText: 'Damak' },
            { label: 'Amaç', spokenText: 'Amaç' },
            { label: 'Atlas', spokenText: 'Atlas' },
          ],
        },
        {
          id: 'ince-a',
          title: 'İnce A',
          description:
            'Dilin ön kısmı alt dişlerin ardına dokunur, sırtı ağız boşluğunda yaygın biçim alır, ağız açıktır.',
          words: [
            { label: 'Laf', spokenText: 'Laf' },
            { label: 'La:civert', spokenText: 'Lacivert' },
            { label: 'Lastik', spokenText: 'Lastik' },
            { label: 'Lâ:zım', spokenText: 'Lâzım' },
            { label: 'Lavanta', spokenText: 'Lavanta' },
            { label: 'Kemal', spokenText: 'Kemal' },
            { label: 'Alkol', spokenText: 'Alkol' },
            { label: 'İskan', spokenText: 'İskan' },
            { label: 'Kâr', spokenText: 'Kâr' },
          ],
        },
        {
          id: 'uzun-soylem',
          title: 'A ünlüsünün uzun söylemi',
          description: 'A ünlüsünün uzun söylemi yabancı sözcüklerde bulunur.',
          words: [
            { label: 'Ca:hil', spokenText: 'Cahil' },
            { label: 'Lâ:zım', spokenText: 'Lâzım' },
            { label: 'Hâ:kim', spokenText: 'Hâkim' },
            { label: 'Ka:nun', spokenText: 'Kanun' },
            { label: 'Siya:set', spokenText: 'Siyaset' },
            { label: 'Nâ:me', spokenText: 'Nâme' },
            { label: 'A:zerbaycan', spokenText: 'Azerbaycan' },
            { label: 'Ha:cettepe', spokenText: 'Hacettepe' },
            { label: 'İka:metgâh', spokenText: 'İkametgâh' },
          ],
        },
        {
          id: 'ek-veya-ulama-uzun',
          description:
            'Bazı sözcükler kendi dillerinde uzun ünlü içermelerine rağmen dilimize geçişleri kısa olmuştur. Ancak ünlüyle başlayan ek almaları ya da ulama yapılması durumunda kendi dillerindeki uzun ünlü özelliği dilimizde de görülür.',
          words: [
            { label: 'Deva:m Etmek', spokenText: 'Devam etmek' },
            { label: 'Sela:mı', spokenText: 'Selamı' },
            { label: 'Hesa:bı', spokenText: 'Hesabı' },
            { label: 'Ceva:bı', spokenText: 'Cevabı' },
            { label: 'Va:r Olmak', spokenText: 'Var olmak' },
            { label: 'Tama:mı', spokenText: 'Tamamı' },
            { label: 'Edebiya:tı', spokenText: 'Edebiyatı' },
            { label: 'Ahla:kı', spokenText: 'Ahlakı' },
            { label: 'Ta:cı', spokenText: 'Tacı' },
          ],
        },
        {
          id: 'yanlis-uzun-telaffuz',
          description:
            'Kısa söylenmesi gerekirken toplumumuzun bazı kesiminde yanlış uzun telaffuz edilir:',
          words: [
            { label: 'Yarın', spokenText: 'Yarın' },
            { label: 'Zarif', spokenText: 'Zarif' },
            { label: 'Laik', spokenText: 'Laik' },
            { label: 'Sait', spokenText: 'Sait' },
            { label: 'Yararı', spokenText: 'Yararı' },
            { label: 'Zararı', spokenText: 'Zararı' },
            { label: 'Tari:kat', spokenText: 'Tarikat' },
          ],
        },
        {
          id: 'a-yumusak-g',
          title: 'A ünlüsünün yumuşak G ile birlikte kullanımı',
          description: 'A + Ğ + ünlü sadece A, I, U ünlüleri gelir.',
          rules: [
            {
              label: 'A + Ğ + A',
              description:
                'Söyleyişte iki A ünlüsü birbirine ulanır, yani tek A sesi iki ses birim şeklinde okunur.',
            },
            {
              label: 'A + Ğ + I',
              description: 'Söyleyişte I sesi düşer, A sesi iki ses birim uzunluğunda okunur.',
            },
            {
              label: 'A + Ğ + U',
              description:
                'Bu dizide Türkçede tek sözcük vardır: Ağustos. Latinceden dilimize geçmiştir. A sesinden U sesine ulama yapılarak okunur.',
            },
            {
              label: 'A + Ğ + Ünsüz',
              description: 'Bu dizimde yumuşak G düşer, A ünlüsü iki ses birim uzunluğunda uzar.',
            },
          ],
          words: [
            { label: 'Kağan (Ka:n)', spokenText: 'Kağan' },
            { label: 'Kağıt (Ka:t)', spokenText: 'Kağıt' },
            { label: 'Ağaç (A:ç)', spokenText: 'Ağaç' },
            { label: 'Dağınık (Da:nık)', spokenText: 'Dağınık' },
            { label: 'Buzağı (Buza:)', spokenText: 'Buzağı' },
          ],
        },
        {
          id: 'gelecek-zaman-acak',
          subgroups: [
            {
              id: 'acak-tekil-1',
              description:
                'Gelecek zaman eki -acak birinci tekil kişi kullanılırsa I düşer, A uzar.',
              words: [
                { label: 'Yapacağım (yapıca:m)', spokenText: 'Yapacağım' },
                { label: 'Bakmayacağım (bakmıyca:m)', spokenText: 'Bakmayacağım' },
                { label: 'Duracağım (duruca:m)', spokenText: 'Duracağım' },
              ],
            },
            {
              id: 'acak-cogul-1',
              description:
                'Gelecek zaman eki -acak birinci çoğul kişi ile kullanılırsa I düşer, A uzar.',
              words: [
                { label: 'Yapacağız (yapıca:z)', spokenText: 'Yapacağız' },
                { label: 'Bakmayacağız (bakmıyca:z)', spokenText: 'Bakmayacağız' },
                { label: 'Duracağız (duruca:z)', spokenText: 'Duracağız' },
              ],
            },
            {
              id: 'acak-belirtme',
              description:
                'Gelecek zaman eki -acak, ad belirtme durum eki ile kullanılırsa I düşer, A uzar.',
              words: [
                { label: 'Yapacağını (yapıca:nı)', spokenText: 'Yapacağını' },
                { label: 'Bakmayacağını (bakmıyca:nı)', spokenText: 'Bakmayacağını' },
                { label: 'Duracağını (duruca:nı)', spokenText: 'Duracağını' },
              ],
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-a-1',
        question: 'Aşağıdaki sözcüklerden hangisinin okunuşu yanlış verilmiştir?',
        options: [
          'bakmayacağım: bakmıyca:m',
          'durucağız: duruca:z',
          'dağınık: da:nık',
          'buzağı: bu:za',
        ],
        correctIndex: 3,
        explanation:
          '"Buzağı" sözcüğünde A + Ğ + I dizimi gereği I düşer ve A sesi uzar; doğru okunuşu "buza:" şeklindedir, "bu:za" yanlıştır.',
      },
      {
        id: 'q-a-2',
        question:
          'Aşağıdaki kelime çiftlerinden hangisinde ince A ve kalın A telaffuz farkı anlamı değiştirmez?',
        options: ['Hala', 'Kar', 'Kemal'],
        correctIndex: 2,
        explanation:
          '"Hala / Hâlâ" ve "Kar / Kâr" sözcüklerinde A telaffuzu anlamı değiştirir; "Kemal" sözcüğünde ise böyle bir anlam farkı oluşmaz.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Alt çenenizi rahatça açarak tüm A ünlülerini berrak ve boğuklaşmadan okuyun:',
      targetSentence: 'Ankara sabahında parkta rahatça kitap okuduk.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-e',
    order: 2,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'E',
    title: 'Seviye 2: E Ünlüsü',
    subtitle: 'Açık E ve Kapalı E Ayrımı',
    phoneticClassification: 'İnce · Düz · Geniş Ünlü',
    mouthPosture:
      'Dudaklar hafifçe gülümser gibi yanlara açılır, dilin ön kısmı hafifçe ön damağa yaklaşır. Çene A harfine göre daha az açılır.',
    keyRule:
      'İstanbul Türkçesinde E ünlüsünün iki tonu vardır: "Açık E" (el, gel, ses) ve özellikle ilk hecede "i"ye hafif yaklaşan "Kapalı E" (gece, kendi, pencere, mendil, yedi). Kapalı E’yi aşırı açık "a" gibi söylemek diksiyonu sertleştirir.',
    commonMistakes: [
      '"Kendi, pencere, mendil" gibi kelimelerde kapalı E yerine aşırı geniş ve sert açık E kullanmak.',
      'Kelime sonundaki E harfini yutarak veya kısarak belirsizleştirmek.',
    ],
    examples: [
      { written: 'El / Gel', pronounced: 'Açık E', note: 'Geniş ve berrak ön ünlü çıkışı' },
      { written: 'Kendi', pronounced: 'Kêndi (kapalı E)', note: 'İlk hecede hafif kapalı E tınısı' },
      { written: 'Pencere', pronounced: 'Pêncere', note: 'İlk E kapalı, sonraki E’ler açık' },
      { written: 'Gece', pronounced: 'Gêce', note: 'Zarif İstanbul Türkçesi tonlaması' },
    ],
    detailedLesson: {
      heading: 'İki türlü E vardır:',
      introBullets: ['Açık E', 'Kapalı E'],
      sections: [
        {
          id: 'acik-e',
          title: 'Açık E',
          description:
            'Çene açılır, dil ileri doğru uzanır, ucu alt dişlere dokunur, dil önü sert damağa yükselir, iki yanıyla üst sıra dişlerin kıyısına değecek kadar yaklaşır.',
          words: [
            {
              label: 'Her',
              spokenText: 'Her',
              audioUrl: '/assets/aistudio/Her.m4a_249bd885.mp4',
            },
            {
              label: 'Sen',
              spokenText: 'Sen',
              audioUrl: '/assets/aistudio/Sen.m4a_a6b9e69b.mp4',
            },
            {
              label: 'Ben',
              spokenText: 'Ben',
              audioUrl: '/assets/aistudio/Ben.m4a_f76433e1.mp4',
            },
            {
              label: 'Yer',
              spokenText: 'Yer',
              audioUrl: '/assets/aistudio/Yer.m4a_dc566f1c.mp4',
            },
            {
              label: 'Berber',
              spokenText: 'Berber',
              audioUrl: '/assets/aistudio/Berber.m4a_662d023b.mp4',
            },
            {
              label: 'Sel',
              spokenText: 'Sel',
              audioUrl: '/assets/aistudio/Sel.m4a_b3cd7785.mp4',
            },
            {
              label: 'Kel',
              spokenText: 'Kel',
              audioUrl: '/assets/aistudio/Kel.m4a_ae6ceb1e.mp4',
            },
            {
              label: 'Mermer',
              spokenText: 'Mermer',
              audioUrl: '/assets/aistudio/Mermer.m4a_5a73fa67.mp4',
            },
            {
              label: 'Erken',
              spokenText: 'Erken',
              audioUrl: '/assets/aistudio/Erken.m4a_acacfb55.mp4',
            },
            {
              label: 'Terbiye',
              spokenText: 'Terbiye',
              audioUrl: '/assets/aistudio/Terbiye.m4a_10badbf6.mp4',
            },
            {
              label: 'Sersem',
              spokenText: 'Sersem',
              audioUrl: '/assets/aistudio/Sersem.m4a_7075c6f4.mp4',
            },
          ],
        },
        {
          id: 'kapali-e',
          title: 'Kapalı E',
          description:
            "Açık E'ye oranla ağız daha kapalı, dudaklar daha gergin ve söyleyiş noktası daha ileridedir.",
          words: [
            {
              label: 'Kedi',
              spokenText: 'Kedi',
              audioUrl: '/assets/aistudio/Kedi.m4a_b096de34.mp4',
            },
            {
              label: 'Kendi',
              spokenText: 'Kendi',
              audioUrl: '/assets/aistudio/Kendi.m4a_457ee55d.mp4',
            },
            {
              label: 'Kendi kendine',
              spokenText: 'Kendi kendine',
              audioUrl: '/assets/aistudio/Kendi_kendine.m4a_9e7ef0eb.mp4',
            },
            {
              label: 'Mendil',
              spokenText: 'Mendil',
              audioUrl: '/assets/aistudio/Mendil.m4a_c4cd936d.mp4',
            },
            {
              label: 'Temsil',
              spokenText: 'Temsil',
              audioUrl: '/assets/aistudio/Temsil.m4a_262c6acd.mp4',
            },
            {
              label: 'Belli',
              spokenText: 'Belli',
              audioUrl: '/assets/aistudio/Belli.m4a_693c14d1.mp4',
            },
            {
              label: 'Belki',
              spokenText: 'Belki',
              audioUrl: '/assets/aistudio/Belki.m4a_09d243a7.mp4',
            },
            {
              label: 'Cem',
              spokenText: 'Cem',
              audioUrl: '/assets/aistudio/Cem.m4a_03622dd6.mp4',
            },
            {
              label: 'Benzer',
              spokenText: 'Benzer',
              audioUrl: '/assets/aistudio/Benzer.m4a_35a5d8e0.mp4',
            },
            {
              label: 'Benzin',
              spokenText: 'Benzin',
              audioUrl: '/assets/aistudio/Benzin.m4a_27162849.mp4',
            },
            {
              label: 'Elçilik',
              spokenText: 'Elçilik',
              audioUrl: '/assets/aistudio/Elc_ilik.m4a_2dcd7099.mp4',
            },
            {
              label: 'Büyükelçi',
              spokenText: 'Büyükelçi',
              audioUrl: '/assets/aistudio/Bu_yu_kelc_i.m4a_d1c544f9.mp4',
            },
            {
              label: 'Mühendis',
              spokenText: 'Mühendis',
              audioUrl: '/assets/aistudio/Mu_hendis.m4a_d4a2cd2a.mp4',
            },
            {
              label: 'Pencere',
              spokenText: 'Pencere',
              audioUrl: '/assets/aistudio/Pencere.m4a_73f15091.mp4',
            },
            {
              label: 'Tencere',
              spokenText: 'Tencere',
              audioUrl: '/assets/aistudio/Tencere.m4a_ce314fca.mp4',
            },
            {
              label: 'Önem',
              spokenText: 'Önem',
              audioUrl: '/assets/aistudio/O_nem.m4a_8c74592b.mp4',
            },
            {
              label: 'Önemli',
              spokenText: 'Önemli',
              audioUrl: '/assets/aistudio/O_nemli.m4a_e5fbf8d5.mp4',
            },
            {
              label: 'Şemsiye',
              spokenText: 'Şemsiye',
              audioUrl: '/assets/aistudio/S_emsiye.m4a_2ddbc8d9.mp4',
            },
          ],
        },
        {
          id: 'e-yumusak-g',
          title: 'E ünlüsünün Ğ ile kullanımı',
          description: 'E + Ğ + ünlü: Sadece e, i ünlüleri gelir.',
          rules: [
            {
              label: 'E + Ğ + E ve E + Ğ + İ',
              description: 'Söyleyişte ğ, y sesine dönüşür.',
            },
            {
              label: 'E + Ğ + Ünsüz',
              description: 'Söyleyişte ğ, y sesine dönüşür.',
            },
          ],
          words: [
            {
              label: 'Eğer = Eyer',
              spokenText: 'Eğer',
              audioUrl: '/assets/aistudio/Eyer.m4a_47f06dba.mp4',
            },
            {
              label: 'Meğer = Meyer',
              spokenText: 'Meğer',
              audioUrl: '/assets/aistudio/Meyer.m4a_84d9aa1e.mp4',
            },
            {
              label: 'Değer = Deyer',
              spokenText: 'Değer',
              audioUrl: '/assets/aistudio/Deyer.m4a_c14bd98b.mp4',
            },
            {
              label: 'Örneğin = Örneyin',
              spokenText: 'Örneğin',
              audioUrl: '/assets/aistudio/O_rneg_in.m4a_c7418d30.mp4',
            },
            {
              label: 'Eğitim = Eytim',
              spokenText: 'Eğitim',
              audioUrl: '/assets/aistudio/Eg_itim.m4a_6a3792f9.mp4',
            },
          ],
          subgroups: [
            {
              id: 'e-yumusak-g-istisna',
              description: 'İstisna:',
              words: [
                {
                  label: 'Değil = Di:l',
                  spokenText: 'Değil',
                  audioUrl: '/assets/aistudio/Deg_il.m4a_baa5411d.mp4',
                },
              ],
            },
          ],
        },
        {
          id: 'gelecek-zaman-ecek',
          subgroups: [
            {
              id: 'ecek-tekil-1',
              description:
                'Gelecek zaman eki -ecek birinci tekil kişi kullanılırsa i düşer, e açık e olarak uzar.',
              words: [
                {
                  label: 'Geleceğim = Gelece:m',
                  spokenText: 'Geleceğim',
                  audioUrl: '/assets/aistudio/Gelecem.m4a_be3933e7.mp4',
                },
                {
                  label: 'Üzmeyeceğim = Üzmiyce:m',
                  spokenText: 'Üzmeyeceğim',
                  audioUrl: '/assets/aistudio/U_zmicem.m4a_167f9cbd.mp4',
                },
                {
                  label: 'Bükeceğim = Bükece:m',
                  spokenText: 'Bükeceğim',
                  audioUrl: '/assets/aistudio/Bu_ku_cem.m4a_45fbd636.mp4',
                },
              ],
            },
            {
              id: 'ecek-cogul-1',
              description:
                'Gelecek zaman eki -ecek birinci çoğul kişi ile kullanılırsa i düşer, e kapalı e olarak uzar.',
              words: [
                {
                  label: 'Geleceğiz = Gelicez',
                  spokenText: 'Geleceğiz',
                  audioUrl: '/assets/aistudio/Gelicez.m4a_cc9bcde2.mp4',
                },
                {
                  label: 'Seveceğiz = Sevicez',
                  spokenText: 'Seveceğiz',
                  audioUrl: '/assets/aistudio/Sevicez.m4a_3174bab3.mp4',
                },
                {
                  label: 'Göreceğiz = Görücez',
                  spokenText: 'Göreceğiz',
                  audioUrl: '/assets/aistudio/Go_ru_cez.m4a_cb7895f7.mp4',
                },
              ],
            },
            {
              id: 'ecek-belirtme',
              description:
                'Gelecek zaman eki -ecek ad belirtme durum eki ile kullanılırsa i düşer, e kapalı e olarak uzar.',
              words: [
                {
                  label: 'Geleceğini = Gelice:ni',
                  spokenText: 'Geleceğini',
                  audioUrl: '/assets/aistudio/Geliceni.m4a_35e22ae3.mp4',
                },
                {
                  label: 'İstemeyeceğini = İstemice:ni',
                  spokenText: 'İstemeyeceğini',
                  audioUrl: '/assets/aistudio/I_stemiceni.m4a_0fc50ea1.mp4',
                },
                {
                  label: 'Döneceğini = Dönüce:ni',
                  spokenText: 'Döneceğini',
                  audioUrl: '/assets/aistudio/Do_nu_ceni.m4a_15e0aa24.mp4',
                },
              ],
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-e-1',
        question: 'Aşağıdaki sözcüklerden hangisinin ilk hecesinde diksiyonda "Kapalı E" kullanılır?',
        options: ['Kendi', 'Elma', 'Eski'],
        correctIndex: 0,
        explanation: '"Kendi, pencere, mendil, gece, yedi" gibi sözcüklerin ilk hecesinde kapalı E telaffuzu esastır.',
      },
      {
        id: 'q-e-2',
        question: 'E ünlüsü fonetik özellik bakımından aşağıdakilerden hangisidir?',
        options: ['Kalın, yuvarlak, dar', 'İnce, düz, geniş', 'Kalın, düz, dar'],
        correctIndex: 1,
        explanation: 'E harfi dilin ön kısmında oluşan ince, düz ve geniş bir ünlüdür.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Kapalı E (pencere, gece, kendi) ve açık E dengesine dikkat ederek seslendirin:',
      targetSentence: 'Gece pencereden esen serin rüzgarı kendi evimizde hissettik.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-i-noktasiz',
    order: 3,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'I',
    title: 'Seviye 3: I Ünlüsü (Noktasız I)',
    subtitle: 'I: Düz, dar, orta dil ünlüsüdür',
    phoneticClassification: 'Düz · Dar · Orta Dil Ünlüsü',
    mouthPosture:
      'Ağız dar, dudaklar yarı kapalıdır. Dil ucu geriye çekilir. Kenarları üst sıra dişlere değer. Dilin arka sırtı yumuşak damağa doğru kalkıktır.',
    keyRule:
      'Noktasız I Türkçeye özgü en karakteristik seslerden biridir. Dudaklar büzülürse "u"ya, dil öne kayarsa "i"ye dönüşür. Temiz bir "I" için dudaklar düz, dil geride olmalıdır.',
    commonMistakes: [
      'Noktasız "ı" harfini "i" gibi ince söylemek (ör. "ılık" yerine "ilik" demek).',
      'Dudakları yuvarlayarak "ı" sesini "u"ya benzetmek.',
    ],
    examples: [
      { written: 'Ilık', pronounced: 'I-lık', note: 'Her iki ünlü de kalın ve düz' },
      { written: 'Irmak', pronounced: 'Ir-mak', note: 'Başlangıçtaki I boğazdan tok çıkar' },
      { written: 'Kış', pronounced: 'Kış', note: 'Dudaklar büzülmeden kısa ve net' },
      { written: 'Işık', pronounced: 'I-şık', note: 'Ş ünsüzü öncesi ve sonrası dengeli I' },
    ],
    detailedLesson: {
      heading: 'I: Düz, dar, orta dil ünlüsüdür',
      intro:
        'Ağız dar, dudaklar yarı kapalıdır. Dil ucu geriye çekilir. Kenarları üst sıra dişlere değer. Dilin arka sırtı yumuşak damağa doğru kalkıktır.',
      sections: [
        {
          id: 'i-noktasiz-ornekler',
          title: 'I Ünlüsü Örnekleri',
          words: [
            { label: 'Ilık', spokenText: 'Ilık' },
            { label: 'Irak', spokenText: 'Irak' },
            { label: 'Islak', spokenText: 'Islak' },
            { label: 'Ilımlılık', spokenText: 'Ilımlılık' },
            { label: 'Islık', spokenText: 'Islık' },
            { label: 'Sır', spokenText: 'Sır' },
            { label: 'Isıtıcı', spokenText: 'Isıtıcı' },
          ],
        },
        {
          id: 'i-noktasiz-yumusak-g',
          title: 'I Ünlüsünün Ğ ile kullanımı',
          rules: [
            {
              label: 'I + Ğ + I',
              description: 'Söyleyişte 2 ünlü birbirine ulanır.',
            },
            {
              label: 'I + Ğ + A',
              description: 'Söyleyişte ğ düşer, iki ünlü birbirine ulanır.',
            },
            {
              label: 'I + Ğ + Z',
              description: "Söyleyişte ğ'den önceki ı ünlüsü 2 ses birim uzunluğunda okunur.",
            },
          ],
          words: [
            {
              label: 'Sığınak: Sı:nak',
              spokenText: 'Sığınak',
              audioUrl: '/assets/aistudio/S_nak.m4a_9b4946cd.mp4',
            },
            {
              label: 'Sığırcık: Sı:rcık',
              spokenText: 'Sığırcık',
              audioUrl: '/assets/aistudio/S_g__rc_k.m4a_02525b20.mp4',
            },
            {
              label: 'Yığınak: Yı:nak',
              spokenText: 'Yığınak',
              audioUrl: '/assets/aistudio/Y_nak.m4a_a950d8ba.mp4',
            },
            {
              label: 'Işığa: Işıa',
              spokenText: 'Işığa',
              audioUrl: '/assets/aistudio/Is__a.m4a_88964572.mp4',
            },
            {
              label: 'Ilığa: Ilıa',
              spokenText: 'Ilığa',
              audioUrl: '/assets/aistudio/Il_a.m4a_e769a1a6.mp4',
            },
            {
              label: 'Yığmak: Yı:mak',
              spokenText: 'Yığmak',
              audioUrl: '/assets/aistudio/Y_mak.m4a__1__841bb5c7.mp4',
            },
            {
              label: 'Sığmak: Sı:mak',
              spokenText: 'Sığmak',
              audioUrl: '/assets/aistudio/S_mak.m4a__1__23c345a0.mp4',
            },
            {
              label: 'Çığlık: Çı:lık',
              spokenText: 'Çığlık',
              audioUrl: '/assets/aistudio/C__l_k.m4a__2__ce4092a5.mp4',
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-i1-1',
        question: 'Noktasız "I" sesini çıkarırken dudakların ve dilin konumu nasıl olmalıdır?',
        options: [
          'Dudaklar öne yuvarlanmalı, dil önde olmalıdır.',
          'Dudaklar düz ve gerginsiz tutulmalı, dil geriye çekilmelidir.',
          'Ağız tamamen açılmalı, dil öne uzatılmalıdır.',
        ],
        correctIndex: 1,
        explanation: 'I ünlüsü kalın, düz ve dardır; dudaklar düz kalır, dil arkaya çekilir.',
      },
      {
        id: 'q-i1-2',
        question: '"Ilık" sözcüğündeki I harfleri yanlışlıkla İ gibi okunursa hangi farklı sözcük ortaya çıkar?',
        options: ['İlik', 'Islık', 'Işık'],
        correctIndex: 0,
        explanation: '"Ilık" (ne sıcak ne soğuk) ile "ilik" (kemik iliği / düğme iliği) tamamen farklı anlamlara sahiptir.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Dudaklarınızı büzmeden, noktasız I seslerini kalın ve net telaffuz edin:',
      targetSentence: 'Ilık kış sabahında ırmak kıyısında parlak ışık gördük.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-i-noktali',
    order: 4,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'İ',
    title: 'Seviye 4: İ Ünlüsü (Noktalı İ)',
    subtitle: 'İ: Düz, dar, ön dil ünlüsüdür',
    phoneticClassification: 'Düz · Dar · Ön Dil Ünlüsü',
    mouthPosture:
      'Dudaklar dar biçimde açıktır. Dilin ön kısmı öne doğru biraz kabarır, iki yanı üst sıra dişlerin kenarına değer.',
    keyRule:
      'Noktalı İ, Türkçenin en ince ve parlak ünlüsüdür. Özellikle I ve İ seslerinin yan yana veya yakın hecelerde bulunduğu cümlelerde dilin ön-arka geçişi çevik olmalıdır.',
    commonMistakes: [
      'İ sesini tembel bir dil duruşuyla "ı" veya "e"ye yaklaştırmak.',
      'Kelime sonundaki "-iyor" şimdiki zaman ekinde gereksiz hece yutması yapmak.',
    ],
    examples: [
      { written: 'İlik / Ilık', pronounced: 'İ-lik / I-lık', note: 'Ön dil (İ) ve art dil (I) ayrımı' },
      { written: 'Kişi / Kış', pronounced: 'Ki-şi / Kış', note: 'Berrak ve ince İ çıkışı' },
      { written: 'Bilim', pronounced: 'Bi-lim', note: 'İnce L ile uyumlu parlak İ' },
      { written: 'İyi', pronounced: 'İ-yi', note: 'Yumuşak Y köprüsüyle akıcı İ' },
    ],
    detailedLesson: {
      heading: 'İ: Düz, dar, ön dil ünlüsüdür',
      intro:
        'Dudaklar dar biçimde açıktır. Dilin ön kısmı öne doğru biraz kabarır, iki yanı üst sıra dişlerin kenarına değer.',
      sections: [
        {
          id: 'i-noktali-ornekler',
          title: 'İ Ünlüsü Örnekleri',
          words: [
            { label: 'İyilik', spokenText: 'İyilik' },
            { label: 'İçişleri', spokenText: 'İçişleri' },
            { label: 'İncir', spokenText: 'İncir' },
            { label: 'İplikçi', spokenText: 'İplikçi' },
            { label: 'İskambil', spokenText: 'İskambil' },
            { label: 'Aile', spokenText: 'Aile' },
            { label: 'Kilim', spokenText: 'Kilim' },
            { label: 'Bilim', spokenText: 'Bilim' },
            { label: 'Lise', spokenText: 'Lise' },
          ],
        },
        {
          id: 'i-noktali-yumusak-g',
          title: 'İ Ünlüsünün Ğ ile birlikte kullanımı',
          rules: [
            {
              label: 'İ + Ğ + İ',
              description:
                'Söyleyişte iki ünlü birbirine ulanır. Tek i sesi 2 ses birim uzunluğunda uzar.',
            },
            {
              label: 'İ + Ğ + E',
              description: 'Söyleyişte ğ, y sesine dönüşür.',
            },
            {
              label: 'İ + Ğ + ÜNSÜZ',
              description: "Söyleyişte ğ'den önceki i ünlüsü 1.5 ses birim uzunluğunda uzar.",
            },
          ],
          words: [
            { label: 'yiğit = yi:t', spokenText: 'yiğit' },
            { label: 'siğil = si:l', spokenText: 'siğil' },
            { label: 'diğer = diyer', spokenText: 'diğer' },
            { label: 'ciğer = ciyer', spokenText: 'ciğer' },
            { label: 'iğne = i:ne', spokenText: 'iğne' },
            { label: 'iğde = i:de', spokenText: 'iğde' },
            { label: 'çiğdem = çi:dem', spokenText: 'çiğdem' },
          ],
        },
        {
          id: 'i-noktali-yabanci-uzun',
          description: 'Dilimize yabancı dillerden geçmiş bazı sözcüklerde i sesi uzundur:',
          words: [
            { label: 'mi:de', spokenText: 'mide' },
            { label: 'endi:şe', spokenText: 'endişe' },
            { label: 'isti:fa', spokenText: 'istifa' },
            { label: 'i:lan', spokenText: 'ilan' },
            { label: 'yemi:n etmek', spokenText: 'yemin etmek' },
            { label: 'i:da:m etmek', spokenText: 'idam etmek' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-i2-1',
        question: '"İ" ünlüsü ile "I" ünlüsü arasındaki temel boğumlanma farkı nedir?',
        options: [
          'İ ünlüsünde dil öne yükselir (ince), I ünlüsünde dil geriye çekilir (kalın).',
          'İ ünlüsünde dudaklar yuvarlanır, I ünlüsünde çene tamamen açılır.',
          'İki ses arasında fonetik bir fark yoktur.',
        ],
        correctIndex: 0,
        explanation: 'Her ikisi de düz ve dardır; temel fark dilin önde (İ - ince) ya da arkada (I - kalın) olmasıdır.',
      },
      {
        id: 'q-i2-2',
        question: 'Aşağıdaki sözcüklerden hangisinde tüm ünlüler noktalı İ sesinden oluşur?',
        options: ['Bilim', 'Işıltı', 'Kırmızı'],
        correctIndex: 0,
        explanation: '"Bilim" kelimesinin her iki hecesinde de ince, düz, dar İ ünlüsü bulunur.',
      },
    ],
    voiceEvaluation: {
      instruction: 'İ seslerini parlak, ince ve net; I seslerini ise kalın ayrımıyla okuyun:',
      targetSentence: 'İki bilinçli kişi bilim ve iletişim üzerine fikir birliğine vardı.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-o',
    order: 5,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'O',
    title: 'Seviye 5: O Ünlüsü',
    subtitle: 'O: Yuvarlak, geniş, arka dil ünlüsüdür',
    phoneticClassification: 'Yuvarlak · Geniş · Arka Dil Ünlüsü',
    mouthPosture:
      'Çene aşağı doğru hafif sarkık, dil ucu ağız boşluğunun içinde serbest, dil sırtı arka damağa doğru hafif kabarıktır. Dudakların alt ve üst köşeleri birbirine yaklaşır, dudaklar öne doğru uzar, küçük bir yuvarlak gibi olur.',
    keyRule:
      'Türkçe kökenli sözcüklerde "O" ünlüsü (şimdiki zaman "-yor" eki hariç) yalnızca ilk hecede bulunur. Dudakların yuvarlaklığı tam verilmezse ses bozulup "a" veya "ö"ye yaklaşır.',
    commonMistakes: [
      'Dudakları öne yuvarlamadan tembelce konuşarak O sesini A’ya benzetmek.',
      'Alıntı kelimelerde (doktor, otomobil) ardışık O seslerinde dudak gerginliğini kaybetmek.',
    ],
    examples: [
      { written: 'Okul', pronounced: 'O-kul', note: 'İlk hecede dolgun, yuvarlak O' },
      { written: 'Orman', pronounced: 'Or-man', note: 'R öncesi tok ve açık O çıkışı' },
      { written: 'Sonbahar', pronounced: 'Son-ba-har', note: 'Yuvarlak O’dan düz A’ya temiz geçiş' },
      { written: 'Doğru', pronounced: 'Doo-ru', note: 'Ğ ile bir ses uzayan yumuşak O' },
    ],
    detailedLesson: {
      heading: 'O: Yuvarlak, geniş, arka dil ünlüsüdür',
      intro: '2 çeşit O vardır:',
      introBullets: ['Kalın O', 'İnce O'],
      sections: [
        {
          id: 'kalin-o',
          title: 'Kalın O',
          description:
            'Çene aşağı doğru hafif sarkık, dil ucu ağız boşluğunun içinde serbest, dil sırtı arka damağa doğru hafif kabarıktır. Dudakların alt ve üst köşeleri birbirine yaklaşık, dudaklar öne doğru uzar, küçük bir yuvarlak gibi olur.',
          words: [
            { label: 'Ot', spokenText: 'Ot' },
            { label: 'Ova', spokenText: 'Ova' },
            { label: 'Orman', spokenText: 'Orman' },
            { label: 'Otlak', spokenText: 'Otlak' },
            { label: 'Okyanus', spokenText: 'Okyanus' },
          ],
        },
        {
          id: 'ince-o',
          title: 'İnce O',
          description:
            "Çıkış biçimi kalın O'ya benzer. Sadece, dil arkaya doğru değil de az daha öne doğru kabarır. Dilimizde yabancı kökenli kelimelerde bulunur.",
          words: [
            { label: 'Lokomotif', spokenText: 'Lokomotif' },
            { label: 'Alkol', spokenText: 'Alkol' },
            { label: 'Psikolog', spokenText: 'Psikolog' },
            { label: 'Sosyolog', spokenText: 'Sosyolog' },
            { label: 'Lokma', spokenText: 'Lokma' },
          ],
        },
        {
          id: 'o-yumusak-g',
          title: 'O Ünlüsünün Ğ ile birlikte kullanımı',
          rules: [
            {
              label: 'O + Ğ + Ünlü',
              description: 'O + Ğ + Ünlü dizisini sadece a ve u ünlüleri izler. İki ünlü birbirine ulanır.',
            },
            {
              label: 'O + Ğ + ÜNSÜZ',
              description: "Söyleyişte ğ'den önceki o ünlüsü 2 ses birimi uzunluğunda uzar.",
            },
          ],
          words: [
            { label: 'doğa = doa', spokenText: 'doğa' },
            { label: 'oğul = oul', spokenText: 'oğul' },
            { label: 'doğu = dou', spokenText: 'doğu' },
            { label: 'koğuş = kouş', spokenText: 'koğuş' },
            { label: 'doğum = doum', spokenText: 'doğum' },
            { label: 'oğlak = o:lak', spokenText: 'oğlak' },
            { label: 'oğlan = o:lan', spokenText: 'oğlan' },
            { label: 'doğmak = do:mak', spokenText: 'doğmak' },
            { label: 'boğmak = bo:mak', spokenText: 'boğmak' },
          ],
          subgroups: [
            {
              id: 'o-yumusak-g-istisna',
              description: 'İSTİSNA:',
              words: [{ label: 'SONRA = SO:RA', spokenText: 'sonra' }],
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-o-1',
        question: 'Türkçe kökenli sözcüklerde "O" ünlüsüyle ilgili temel kural nedir?',
        options: [
          '"-yor" eki dışında yalnızca ilk hecede bulunur.',
          'Yalnızca kelimenin son hecesinde yer alır.',
          'Dudaklar düz tutularak söylenir.',
        ],
        correctIndex: 0,
        explanation: 'Büyük ve küçük ünlü uyumu gereği Türkçe kelimelerde O ve Ö (-yor eki hariç) sadece ilk hecede bulunur.',
      },
      {
        id: 'q-o-2',
        question: 'O ünlüsünün doğru fonetik sınıflandırması hangisidir?',
        options: ['İnce · Yuvarlak · Dar', 'Kalın · Yuvarlak · Geniş', 'Kalın · Düz · Geniş'],
        correctIndex: 1,
        explanation: 'O harfi dilin geride, dudakların yuvarlak ve ağız açıklığının geniş olduğu bir ünlüdür.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Dudaklarınızı belirgin biçimde yuvarlayarak O seslerini dolgun okuyun:',
      targetSentence: 'Okul yolundaki ormanda sonbahar yaprakları topladık.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-o-noktali',
    order: 6,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'Ö',
    title: 'Seviye 6: Ö Ünlüsü',
    subtitle: 'Ö: Yuvarlak, geniş, ön dil ünlüsüdür',
    phoneticClassification: 'Yuvarlak · Geniş · Ön Dil Ünlüsü',
    mouthPosture:
      'Dudaklar öne doğru uzar, yuvarlak bir biçim alır, küçük bir yuvarlak gibi olur. Dil sırtı öne doğru kalkıktır.',
    keyRule:
      'Ö sesi, O sesinin ince karşılığıdır. Yabancı konuşmacılar veya acele konuşanlar Ö’yü O’ya ya da E’ye kaydırabilir. Dudak yuvarlaklığı ile dilin ön konumunu aynı anda korumak temel kuraldır.',
    commonMistakes: [
      'Dudakları gevşek bırakıp Ö yerine E veya O söylemek ("göz" yerine "goz" ya da "gez").',
      '"Öğrenci, öğretmen" kelimelerinde ğ harfini sert g gibi okuyarak Ö uzamasını bozmak.',
    ],
    examples: [
      { written: 'Göz / Koz', pronounced: 'Göz (ince) / Koz (kalın)', note: 'Ö ve O ayrımı' },
      { written: 'Söz', pronounced: 'Söz', note: 'Önde yuvarlak ve zarif çıkış' },
      { written: 'Öğrenci', pronounced: 'Öö-ren-ci', note: 'Ğ etkisiyle yumuşakça uzayan Ö' },
      { written: 'Gökyüzü', pronounced: 'Gök-yü-zü', note: 'Ö’den Ü’ye pürüzsüz yuvarlak geçiş' },
    ],
    detailedLesson: {
      heading: 'Ö: Yuvarlak, geniş, ön dil ünlüsüdür',
      intro:
        'Dudaklar öne doğru uzar, yuvarlak bir biçim alır, küçük bir yuvarlak gibi olur. Dil sırtı öne doğru kalkıktır.',
      sections: [
        {
          id: 'o-noktali-ornekler',
          title: 'Ö Ünlüsü Örnekleri',
          words: [
            { label: 'Söz', spokenText: 'Söz' },
            { label: 'Göz', spokenText: 'Göz' },
            { label: 'Ödenek', spokenText: 'Ödenek' },
            { label: 'Örtü', spokenText: 'Örtü' },
            { label: 'Öbek', spokenText: 'Öbek' },
            { label: 'Ödünç', spokenText: 'Ödünç' },
            { label: 'Öykü', spokenText: 'Öykü' },
          ],
        },
        {
          id: 'o-noktali-yumusak-g',
          title: 'Ö ünlüsü Ğ ile birlikte kullanımı',
          rules: [
            {
              label: 'Ö + Ğ + ÜNLÜ',
              description: 'Ö + Ğ + E ve Ö + Ğ + Ü iki ünlü birbirine ulanarak söylenir.',
            },
            {
              label: 'Ö + Ğ + ÜNSÜZ',
              description: "Söylenişte ğ'den önce Ö ünlüsü iki ses birim uzar.",
            },
          ],
          words: [
            { label: 'Öğüt = öüt', spokenText: 'Öğüt' },
            { label: 'Öğün = öün', spokenText: 'Öğün' },
            { label: 'Söğüt = söüt', spokenText: 'Söğüt' },
            { label: 'Öğretmen = ö:retmen', spokenText: 'Öğretmen' },
            { label: 'Öğrenci = ö:renci', spokenText: 'Öğrenci' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-o2-1',
        question: '"Ö" sesini doğru çıkarmak için hangi iki hareket birlikte yapılmalıdır?',
        options: [
          'Dil geride tutulmalı, dudaklar yanlara gerilmelidir.',
          'Dil önde (E konumunda) olmalı, dudaklar öne yuvarlanmalıdır.',
          'Çene tamamen açılmalı, dudaklar düz bırakılmalıdır.',
        ],
        correctIndex: 1,
        explanation: 'Ö ince ve yuvarlak bir ünlüdür; dil önde dururken dudaklar yuvarlaklaştırılır.',
      },
      {
        id: 'q-o2-2',
        question: '"Öğrenci" kelimesi diksiyon kurallarına göre nasıl seslendirilir?',
        options: ['Ogrenci', 'Öörenci (ö sesi yumuşakça uzatılır)', 'Ögrengi'],
        correctIndex: 1,
        explanation: 'Yumuşak g (ğ) okunmaz, kendisinden önceki Ö ünlüsünü hafifçe uzatır.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Dudaklarınızı yuvarlak ve dilinizi önde tutarak Ö ünlülerini net seslendirin:',
      targetSentence: 'Özgür öğrenci gökyüzündeki ördekleri hayranlıkla gözlemledi.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-u',
    order: 7,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'U',
    title: 'Seviye 7: U Ünlüsü',
    subtitle: 'U: Yuvarlak, dar, arka dil ünlüsüdür',
    phoneticClassification: 'Yuvarlak · Dar · Arka Dil Ünlüsü',
    mouthPosture:
      'Dudaklar öne doğru uzar, yuvarlak bir biçim alır. Ağız az açık durumdadır. Dil, ardı damağa doğru, öteki arka dil ünlülerinin çıkışında olduğundan daha çok kalkıktır.',
    keyRule:
      'U ünlüsü derin, tok ve dar yuvarlak bir sestir. Dudaklar yeterince ileri uzatılmazsa ses sönükleşir ve "ı"ya kayar.',
    commonMistakes: [
      'Dudak kaslarını çalıştırmadan "bulut, umut" gibi kelimelerde U sesini yutmak.',
      'U ve Ü seslerinin bir arada olduğu cümlelerde kalın-ince geçişini karıştırmak.',
    ],
    examples: [
      { written: 'Umut', pronounced: 'U-mut', note: 'Her iki hecede güçlü dudak yuvarlaklığı' },
      { written: 'Bulut', pronounced: 'Bu-lut', note: 'B ve L ile dengeli kalın U' },
      { written: 'Uzun', pronounced: 'U-zun', note: 'Akıcı Z ile uyumlu tok U' },
      { written: 'Huzur', pronounced: 'Hu-zur', note: 'Son R yumuşak biter' },
    ],
    detailedLesson: {
      heading: 'U: Yuvarlak, dar, arka dil ünlüsüdür',
      intro:
        'Dudaklar öne doğru uzar, yuvarlak bir biçim alır. Ağız az açık durumdadır. Dil, ardı damağa doğru, öteki arka dil ünlülerinin çıkışında olduğundan daha çok kalkıktır.',
      sections: [
        {
          id: 'u-ornekler',
          title: 'U Ünlüsü Örnekleri',
          words: [
            { label: 'Kulak', spokenText: 'Kulak' },
            { label: 'Uzak', spokenText: 'Uzak' },
            { label: 'Ucuz', spokenText: 'Ucuz' },
            { label: 'Ulaştırma', spokenText: 'Ulaştırma' },
            { label: 'Uzun', spokenText: 'Uzun' },
            { label: 'Uzunluk', spokenText: 'Uzunluk' },
          ],
        },
        {
          id: 'u-yumusak-g',
          title: 'U ünlüsünün Ğ ile kullanımı',
          rules: [
            {
              label: 'U + Ğ + ÜNLÜ',
              description:
                'U + Ğ + U dizisini sadece u ünlüsü izler. İki ünlü birbirine ulanarak söylenir.',
            },
            {
              label: 'U + Ğ + ÜNSÜZ',
              description: "Söyleyişte ğ'den önceki u ünlüsü iki ses birimi uzunluğunda uzar.",
            },
          ],
          words: [
            { label: 'Uğultu = uultu', spokenText: 'Uğultu' },
            { label: 'Uğur = uur', spokenText: 'Uğur' },
            { label: 'Kuğu = kuu', spokenText: 'Kuğu' },
            { label: 'Uğraşmak = u:raşmak', spokenText: 'Uğraşmak' },
            { label: 'Buğday = bu:day', spokenText: 'Buğday' },
          ],
        },
        {
          id: 'u-onemli-not',
          title: 'ÖNEMLİ NOT',
          description:
            'Türkçede ince "u" diye ayrı bir harf bulunmasa da diksiyon kurallarına göre Arapça ve Farsça kökenli kelimelerde ince "k, g, l" harflerinin yanında gelen "u" sesleri, "u" ile "ü" arası ince ve yumuşak bir tonda telaffuz edilir.',
          words: [
            { label: 'Mahkum', spokenText: 'Mahkum' },
            { label: 'Sükunet', spokenText: 'Sükunet' },
            { label: 'Hükümet', spokenText: 'Hükümet' },
            { label: 'Billur', spokenText: 'Billur' },
            { label: 'Hukuka', spokenText: 'Hukuka' },
            { label: 'Vücudu', spokenText: 'Vücudu' },
            { label: 'Kabul etmek', spokenText: 'Kabul etmek' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-u1-1',
        question: '"U" ünlüsü ile "O" ünlüsü arasındaki en belirgin fark nedir?',
        options: [
          'U daha dardır ve dudaklar daha fazla öne büzülür.',
          'U ince bir ünlüdür, O kalın bir ünlüdür.',
          'U düz dudakla söylenir.',
        ],
        correctIndex: 0,
        explanation: 'Her ikisi de kalın ve yuvarlaktır; ancak O geniş, U ise dar bir ünlüdür.',
      },
      {
        id: 'q-u1-2',
        question: 'U ünlüsünün fonetik özellikleri hangisidir?',
        options: ['Kalın · Yuvarlak · Dar', 'İnce · Düz · Dar', 'Kalın · Düz · Geniş'],
        correctIndex: 0,
        explanation: 'U ünlüsü dilin arkada, dudakların yuvarlak ve çene açıklığının dar olduğu sestir.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Dudaklarınızı öne büzerek U seslerini tok ve berrak telaffuz edin:',
      targetSentence: 'Uzun yolculukta bulutların altında huzurlu bir umut bulduk.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unlu-u-noktali',
    order: 8,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler (Sesliler)',
    symbol: 'Ü',
    title: 'Seviye 8: Ü Ünlüsü',
    subtitle: 'Ü: Yuvarlak, dar, ön dil ünlüsüdür',
    phoneticClassification: 'Yuvarlak · Dar · Ön Dil Ünlüsü',
    mouthPosture:
      'Dudaklar öne doğru uzar, yuvarlak bir biçim alır ve büzülür. Dilin ön sırtı sert damağa doğru yükselir.',
    keyRule:
      'Ü harfi, U harfinin ince eşidir. Dudaklar büzülmezse "i"ye, dil geriye kayarsa "u"ya dönüşür. Bu seviyeyi tamamladığınızda Türkçenin 8 ünlüsünü eksiksiz bitirmiş olacaksınız!',
    commonMistakes: [
      'Dudak büzmeyi ihmal edip "gül" yerine "gil", "yüz" yerine "yiz" gibi telaffuz etmek.',
      'Dili geriye çekerek "güneş" yerine "guneş" demek.',
    ],
    examples: [
      { written: 'Gül / Kul', pronounced: 'Gül (ince) / Kul (kalın)', note: 'Ü ve U karşıtlığı' },
      { written: 'Güneş', pronounced: 'Gü-neş', note: 'İnce G ve parlak Ü uyumu' },
      { written: 'Kültür', pronounced: 'Kül-tür', note: 'İki hecede de büzük dudak korunur' },
      { written: 'Teşekkür', pronounced: 'Te-şek-kür', note: 'Son hecede vurgu ve net Ü' },
    ],
    detailedLesson: {
      heading: 'Ü: Yuvarlak, dar, ön dil ünlüsüdür',
      intro:
        'Dudaklar öne doğru uzar, yuvarlak bir biçim alır ve büzülür. Dilin ön sırtı sert damağa doğru yükselir.',
      sections: [
        {
          id: 'u-noktali-ornekler',
          title: 'Ü Ünlüsü Örnekleri',
          words: [
            { label: 'Ümit', spokenText: 'Ümit' },
            { label: 'Üçüz', spokenText: 'Üçüz' },
            { label: 'Ücret', spokenText: 'Ücret' },
            { label: 'Üniversite', spokenText: 'Üniversite' },
            { label: 'Üzüm', spokenText: 'Üzüm' },
            { label: 'Ürün', spokenText: 'Ürün' },
            { label: 'Ürdün', spokenText: 'Ürdün' },
          ],
        },
        {
          id: 'u-noktali-yumusak-g',
          title: 'Ü ünlüsünün yumuşak g ile kullanımı',
          rules: [
            {
              label: 'Ü + ğ + ünlü',
              description: 'Sadece ü ünlüsü izler.',
            },
            {
              label: 'Ü + ğ + ü',
              description: 'İki ünlü birbirine ulanarak söylenir.',
            },
            {
              label: 'Ü + ğ + ünsüz',
              description:
                "Söyleyişte yumuşak g'den önceki ü ünlüsü iki ses birimi uzunluğunda uzar.",
            },
          ],
          words: [
            { label: 'Düğün → düün', spokenText: 'Düğün' },
            { label: 'Düğüm → Düüm', spokenText: 'Düğüm' },
            { label: 'Güğüm → Güüm', spokenText: 'Güğüm' },
            { label: 'Düğme → Dü:me', spokenText: 'Düğme' },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-u2-1',
        question: '"Ü" sesini doğru çıkarırken dudaklar ve dil nasıl konumlanır?',
        options: [
          'Dil geride, dudaklar düz olmalıdır.',
          'Dil önde (İ gibi), dudaklar ıslık çalar gibi öne büzülmelidir.',
          'Ağız tamamen açık ve dudaklar gevşek olmalıdır.',
        ],
        correctIndex: 1,
        explanation: 'Ü, ince, yuvarlak ve dar bir ünlüdür; dil önde, dudaklar büzüktür.',
      },
      {
        id: 'q-u2-2',
        question: 'Türkçedeki 8 ünlü harf içinde "ince, yuvarlak, dar" tek ünlü hangisidir?',
        options: ['Ö', 'Ü', 'İ'],
        correctIndex: 1,
        explanation: 'Ö geniş, İ düz ünlüdür; ince, yuvarlak ve dar olan tek ünlü Ü’dür.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Dudaklarınızı büzerek tüm Ü seslerini ince ve temiz biçimde okuyun:',
      targetSentence: 'Gülümseyen gençler güneşli günde kültür müzesini gezdi.',
      minAccuracy: 60,
    },
  },

  {
    id: 'unlu-daralmasi',
    order: 9,
    unitNumber: 1,
    unitTitle: 'Ünite 1 · Ünlü Harfler ve Kuralları',
    symbol: 'a→ı',
    title: 'Seviye 9: Geniş Ünlülerin Daralması',
    subtitle: '-ecek/-acak Ekleri ve y Kaynaştırma Sesi',
    phoneticClassification: 'Konuşma Dili Ses Olayı · Ünlü Daralması',
    mouthPosture:
      'Konuşma akışında -ecek/-acak eklerinin başındaki geniş ünlüler ve y kaynaştırma sesinin yanındaki geniş ünlüler ağız açıklığı daralarak ı, i, u, ü seslerine dönüşür.',
    keyRule:
      'Düz ünlülü köklerden sonra a→ı, e→i; yuvarlak ünlülü köklerden sonra a→u, e→ü daralması olur. Ünlüyle biten köklerde araya giren y kaynaştırma sesi önceki geniş ünlüyü daraltır ve gelecek zamanda -acak/-ecek başındaki ünlüyü düşürür.',
    commonMistakes: [
      'Konuşma dilinde "gelecek, olacak, anlayacak" gibi sözcükleri yazıldığı gibi sert ve kesik okumak.',
      'Yuvarlak ünlülü köklerde (görecek, duracak) daralmayı düz ünlüyle (göricek, durıcak) yapmak.',
    ],
    examples: [
      { written: 'Gelecek', pronounced: 'Gelicek', note: 'Düz ünlü sonrası e→i daralması' },
      { written: 'Görecek', pronounced: 'Görücek', note: 'Yuvarlak ünlü sonrası e→ü daralması' },
      { written: 'Anlayacak', pronounced: 'Anlıycak', note: 'y kaynaştırma sesiyle daralma ve ünlü düşmesi' },
    ],
    detailedLesson: {
      heading: 'Geniş Ünlülerin Daralması',
      sections: [
        {
          id: 'ecek-acak-ekleri',
          title: '-ecek/-acak Ekleri',
          subgroups: [
            {
              id: 'daralma-duz-unluler',
              description:
                "1. Konuşmada -ecek/-acak ekleri sonu ünsüzle biten eylem köklerine bağlandığı durumlarda, bağlandıkları eylem köklerinin içinde a, e, ı, i gibi düz ünlüler varsa bu eklerin başındaki a'lar ı, e'ler i olarak darlaşır.",
              words: [
                { label: 'Kan+acak = Kanıcak', spokenText: 'Kanacak' },
                { label: 'Kır+acak = Kırıcak', spokenText: 'Kıracak' },
                { label: 'Sil+ecek = Silicek', spokenText: 'Silecek' },
                { label: 'Getir+ecek = Getiricek', spokenText: 'Getirecek' },
                { label: 'Gel+ecek = Gelicek', spokenText: 'Gelecek' },
                { label: 'Yap+acak = Yapıcak', spokenText: 'Yapacak' },
              ],
            },
            {
              id: 'daralma-yuvarlak-unluler',
              description:
                "2. Konuşmada -ecek/-acak eklerinin bağlandıkları eylem köklerinin içinde o, ö, u, ü gibi yuvarlak ünlüler varsa bu eklerin başındaki a'lar u, e'ler ü olarak darlaşır.",
              words: [
                { label: 'Don+acak = Donucak', spokenText: 'Donacak' },
                { label: 'Ol+acak = Olucak', spokenText: 'Olacak' },
                { label: 'Gör+ecek = Görücek', spokenText: 'Görecek' },
                { label: 'Dön+ecek = Dönücek', spokenText: 'Dönecek' },
                { label: 'Dur+acak = Durucak', spokenText: 'Duracak' },
                { label: 'Kur+acak = Kurucak', spokenText: 'Kuracak' },
                { label: 'Gül+ecek = Gülücek', spokenText: 'Gülecek' },
                { label: 'Sür+ecek = Sürücek', spokenText: 'Sürecek' },
              ],
            },
          ],
        },
        {
          id: 'y-kaynastirma-sesi',
          title: '3. y Kaynaştırma Sesi',
          subgroups: [
            {
              id: 'y-kaynastirma-a',
              description:
                "a) Eylem, eylemsi ekler olan -a, -e, -an, -en, -arak, -erek, -acak, -ecek ekleri sonu ünlüyle biten eylem köklerine bağlandıklarında Türkçe sözcüklerde iki ünlü yan yana gelemeyeceği için araya y kaynaştırma sesi girer. Konuşmada y kaynaştırma sesi kendinden önceki a'ları ı, e'leri i olarak darlaştırır.",
              words: [
                { label: 'Anlaya = Anlıya', spokenText: 'Anlaya' },
                { label: 'Anlayan = Anlıyan', spokenText: 'Anlayan' },
                { label: 'Anla+ya+rak = Anlıyarak', spokenText: 'Anlayarak' },
                { label: 'Söyle+y+e = Sö:liye', spokenText: 'Söyleye' },
                { label: 'Söyle+y+en = Sö:liyen', spokenText: 'Söyleyen' },
                { label: 'Söyle+y+erek = Sö:liyerek', spokenText: 'Söyleyerek' },
              ],
            },
            {
              id: 'y-kaynastirma-b',
              description:
                "b) Konuşmada -acak/-ecek ekleri bağlandıkları eylem köklerini gelecek zaman kipine dönüştürdüğü durumlarda bu y kaynaştırma sesi gene sonuna bağlandığı eylem kökünün sonundaki ünlüyü darlaştırdığı gibi kendinden sonra gelen -acak ve -ecek başındaki ünlüler a ve e'yi düşürür.",
              words: [
                { label: 'Anla+y+acak = Anlıycak', spokenText: 'Anlayacak' },
                { label: 'Söyle+y+ecek = Sö:ylicek', spokenText: 'Söyleyecek' },
                { label: 'Oturma+y+acak = Oturmıycak', spokenText: 'Oturmayacak' },
                { label: 'Gülme+y+ecek = Gülmiycek', spokenText: 'Gülmeyecek' },
              ],
            },
          ],
        },
      ],
    },
    quiz: [
      {
        id: 'q-dar-1',
        question:
          'Konuşmada -ecek/-acak ekleri içinde o, ö, u, ü gibi yuvarlak ünlü bulunan köklere bağlandığında ek başındaki a ve e sesleri nasıl darlaşır?',
        options: [
          "a'lar ı, e'ler i olarak darlaşır.",
          "a'lar u, e'ler ü olarak darlaşır.",
          'Herhangi bir daralma olmaz.',
        ],
        correctIndex: 1,
        explanation:
          "Yuvarlak ünlülü (o, ö, u, ü) köklerden sonra -acak/-ecek başındaki a'lar u (olucak, durucak), e'ler ü (görücek, gülücek) olarak darlaşır.",
      },
      {
        id: 'q-dar-2',
        question: 'Aşağıdaki sözcüklerden hangisinin konuşma dilindeki okunuşu doğru verilmiştir?',
        options: [
          'Oturmayacak = Oturmıycak',
          'Görecek = Göricek',
          'Söyleyerek = Söyleyarak',
        ],
        correctIndex: 0,
        explanation:
          'y kaynaştırma sesi "oturmayacak" sözcüğünde önceki a sesini ı\'ya daraltır ve -acak başındaki a sesini düşürerek "oturmıycak" şeklinde okunmasını sağlar.',
      },
    ],
    voiceEvaluation: {
      instruction:
        'Konuşma dilindeki doğal ünlü daralmasına dikkat ederek cümleyi akıcı biçimde okuyun:',
      targetSentence: 'Gelecek hafta anlayarak söyleyecek ve gülecek zamanlar olacak.',
      minAccuracy: 60,
    },
  },

  // ==================== ÜNİTE 2: ÜNSÜZLER VE AKICILIK KURALLARI ====================
  {
    id: 'unsuz-yumusak-g',
    order: 10,
    unitNumber: 2,
    unitTitle: 'Ünite 2 · Ünsüzler ve Akıcılık Kuralları',
    symbol: 'Ğ',
    title: 'Seviye 10: Yumuşak G (Ğ) Kuralı',
    subtitle: 'Ünlü Uzatma ve Yumuşak Geçiş Köprüsü',
    phoneticClassification: 'Sessiz Uzatıcı · Yumuşak Geçiş Ünsüzü',
    mouthPosture:
      'Gırtlakta sert bir sürtünme veya "g" patlaması yapılmaz. Kendisinden önceki ünlü yaklaşık bir ses birimi uzatılır; ince ünlüler arasında hafif "y"ye yakın bir geçiş oluşur.',
    keyRule:
      'Türkçede yumuşak g (ğ) kendi başına bağımsız bir ünsüz olarak seslendirilmez. "Dağ → Daa", "Yağmur → Yaamur", "Değil → Deyil/Deil" biçiminde akıcı okunur.',
    commonMistakes: [
      'Ğ harfini gırtlaktan hırıltılı veya sert "g" gibi okumak.',
      'İki ünlü arasındaki ğ harfinde gereksiz kesinti/duraksama yapmak.',
    ],
    examples: [
      { written: 'Dağ', pronounced: 'Daa', note: '"a" ünlüsü yumuşakça uzatılır' },
      { written: 'Yağmur', pronounced: 'Yaa-mur', note: 'Akıcı ünlü uzaması' },
      { written: 'Değil', pronounced: 'De-yil / De-il', note: 'Asla "degil" denmez' },
      { written: 'Ağaç', pronounced: 'A-aç', note: 'İki A arasında kesintisiz geçiş' },
    ],
    quiz: [
      {
        id: 'q-g-1',
        question: 'Standart Türkçe diksiyonunda "ğ" (yumuşak g) harfinin temel işlevi nedir?',
        options: [
          'Gırtlaktan sert bir G sesi çıkarmak',
          'Kendinden önceki ünlüyü uzatmak veya iki ünlü arasında yumuşak geçiş sağlamak',
          'Kelime başında vurgu yapmak',
        ],
        correctIndex: 1,
        explanation: 'Yumuşak g okunmaz; önceki ünlüyü uzatarak ya da ince ünlülerde hafif geçiş kurarak akıcılık sağlar.',
      },
      {
        id: 'q-g-2',
        question: '"Sağanak" kelimesi diksiyonda nasıl telaffuz edilir?',
        options: ['Sag-anak', 'Saa-nak', 'Sak-anak'],
        correctIndex: 1,
        explanation: 'İki A arasındaki ğ düşerek A sesini yumuşakça uzatır: "Saa-nak".',
      },
    ],
    voiceEvaluation: {
      instruction: 'Ğ harflerini sertleştirmeden, önceki ünlüleri yumuşakça uzatarak okuyun:',
      targetSentence: 'Sağanak yağmurda dağdaki bağ evine sığındık.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unsuz-r',
    order: 11,
    unitNumber: 2,
    unitTitle: 'Ünite 2 · Ünsüzler ve Akıcılık Kuralları',
    symbol: 'R',
    title: 'Seviye 11: R Harfi ve Son Ses Yumuşatması',
    subtitle: 'Dil Ucu Titreşimi ve Kelime Sonu R Dengesi',
    phoneticClassification: 'Akıcı · Dil Ucu Titrek Ünsüz',
    mouthPosture:
      'Dil ucu üst diş etine tek bir nazik vuruşla dokunur. Kelime sonundaki R’de ise dil ucu sertçe titretilmez; hafif nefesli ve yumuşak biter.',
    keyRule:
      'Türkçede kelime ortasındaki R tek vuruşlu ve nettir; kelime sonundaki R ise (gelir, gider, teşekkürler) abartılı biçimde "rrrr" diye yuvarlanmadan zarifçe söndürülür.',
    commonMistakes: [
      'Kelime sonundaki R sesini tamamen yutmak ("gidi-yo" yerine net ama yumuşak R olmalıdır).',
      'R sesini aşırı sert ve uzun titretmek.',
    ],
    examples: [
      { written: 'Gelir', pronounced: 'Ge-li(r)', note: 'Son R yumuşak fısıltıyla biter' },
      { written: 'Berber', pronounced: 'Ber-be(r)', note: 'Orta R net, son R zarif' },
      { written: 'Teşekkürler', pronounced: 'Te-şek-kür-le(r)', note: 'Doğal son ses dengesi' },
    ],
    quiz: [
      {
        id: 'q-r-1',
        question: 'Türkçede kelime sonundaki "R" harfi (örn. gelir, teşekkürler) nasıl telaffuz edilmelidir?',
        options: [
          'Çok sert ve uzun süre titretilerek',
          'Hafif nefesli ve yumuşak bir dokunuşla',
          'L harfine dönüştürülerek',
        ],
        correctIndex: 1,
        explanation: 'Kelime sonundaki R sert yuvarlanmaz; hafif fısıltılı, nazik bir titreşimle tamamlanır.',
      },
      {
        id: 'q-r-2',
        question: 'R sesinin oluşumunda ağız içi hangi organ temel rol oynar?',
        options: ['Alt dudak', 'Dil ucu ve üst diş eti', 'Yumuşak damak'],
        correctIndex: 1,
        explanation: 'R sesi dil ucunun üst diş etine hafifçe dokunup titreşmesiyle oluşur.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Orta hecelerdeki R’leri net, kelime sonlarındaki R’leri yumuşak tamamlayın:',
      targetSentence: 'Bir berber bir berbere teşekkür eder.',
      minAccuracy: 60,
    },
  },
  {
    id: 'unsuz-s-c',
    order: 12,
    unitNumber: 2,
    unitTitle: 'Ünite 2 · Ünsüzler ve Akıcılık Kuralları',
    symbol: 'Ş · Ç',
    title: 'Seviye 12: Ş ve Ç Ünsüzleri',
    subtitle: 'Islıksız Net Boğumlanma ve Dudak Çevikliği',
    phoneticClassification: 'Sert · Ön Damak Sürtünmeli / Patlamalı',
    mouthPosture:
      'Ş harfinde dudaklar hafif öne gelir, hava dil sırtı ile ön damak arasından tok akar. Ç harfinde dil ucu önce diş etine basar, ardından kısa bir patlamayla açılır.',
    keyRule:
      'S–Ş ve C–Ç karışıklığı diksiyonda en sık görülen artikülasyon sorunudur. Dudakların öne hareketini belirginleştirmek Ş ve Ç seslerini S’den net biçimde ayırır.',
    commonMistakes: [
      'Ş sesini fazla ıslıklı (sivri) çıkarmak veya S ile karıştırmak.',
      'Hızlı konuşmada Ç sesini yumuşatıp C’ye dönüştürmek.',
    ],
    examples: [
      { written: 'Şişe', pronounced: 'Şi-şe', note: 'S ile karışmayan tok Ş' },
      { written: 'Çiçek', pronounced: 'Çi-çek', note: 'Kısa ve temiz Ç patlaması' },
      { written: 'Köşe', pronounced: 'Kö-şe', note: 'Ö yuvarlaklığından Ş’ye rahat geçiş' },
    ],
    quiz: [
      {
        id: 'q-sc-1',
        question: '"Ş" sesini "S" sesinden net biçimde ayırmak için dudaklar nasıl konumlanmalıdır?',
        options: [
          'Dudaklar hafifçe öne uzatılmalıdır.',
          'Dudaklar tamamen içeri çekilmelidir.',
          'Alt çene sonuna kadar açılmalıdır.',
        ],
        correctIndex: 0,
        explanation: 'Ş sesinde dudakların hafifçe öne uzatılması sesin tok ve ıslıksız çıkmasını sağlar.',
      },
      {
        id: 'q-sc-2',
        question: 'Aşağıdaki tekerleme parçası özellikle hangi seslerin çevikliğini geliştirir? "Şu köşe yaz köşesi, ortadaki su şişesi."',
        options: ['Ğ ve R', 'Ş ve S', 'M ve N'],
        correctIndex: 1,
        explanation: 'Bu klasik tekerleme S ve Ş arasındaki hızlı dil-dudak geçişini çalıştırır.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Ş, S ve Ç seslerini birbirine karıştırmadan berrak biçimde okuyun:',
      targetSentence: 'Şu köşe yaz köşesi, şu köşe kış köşesi, ortadaki su şişesi.',
      minAccuracy: 60,
    },
  },
  {
    id: 'kural-ulama',
    order: 13,
    unitNumber: 2,
    unitTitle: 'Ünite 2 · Ünsüzler ve Akıcılık Kuralları',
    symbol: 'Ulama',
    title: 'Seviye 13: Ulama ve Konuşma Ritmi',
    subtitle: 'Sözcükleri Birbirine Bağlayan Melodik Akış',
    phoneticClassification: 'Bürünsel Akıcılık Kuralı (Liaison)',
    mouthPosture:
      'Ünsüzle biten bir sözcükten hemen sonra ünlüyle başlayan bir sözcük geldiğinde (arada noktalama yoksa), ilk sözcüğün son ünsüzü sonraki ünlünün başına bağlanarak kesintisiz okunur.',
    keyRule:
      'Ulama, konuşmayı kesik kesik "robotik" okumaktan kurtarıp doğal İstanbul Türkçesi melodisine kavuşturur. Ancak arada virgül veya nokta varsa ulama yapılmaz!',
    commonMistakes: [
      'Her kelimeden sonra duraksayarak cümlenin melodisini kırmak.',
      'Araya virgül girdiği halde iki kelimeyi birbirine ulamak.',
    ],
    examples: [
      { written: 'Dün akşam', pronounced: 'Dü-nak-şam', note: 'N harfi A’ya bağlanır' },
      { written: 'Sonbahar akşamı', pronounced: 'Son-ba-ha-rak-şa-mı', note: 'R ve A pürüzsüz birleşir' },
      { written: 'Bir an', pronounced: 'Bi-ran', note: 'Kesintisiz doğal akış' },
    ],
    quiz: [
      {
        id: 'q-ul-1',
        question: 'Aşağıdaki ifadelerin hangisinde ulama yapılabilir?',
        options: ['Dün akşam', 'Kırmızı araba', 'Dün, akşam'],
        correctIndex: 0,
        explanation: '"Dün akşam" ifadesinde ilk kelime ünsüzle biter, ikinci kelime ünlüyle başlar ve arada noktalama yoktur.',
      },
      {
        id: 'q-ul-2',
        question: 'İki kelime arasında virgül (,) bulunuyorsa ulama kuralı nasıl uygulanır?',
        options: [
          'Ulama yapılmaz, kısa bir durak verilir.',
          'Kelimeler mutlaka birbirine bağlanır.',
          'İkinci kelime sessiz okunur.',
        ],
        correctIndex: 0,
        explanation: 'Noktalama işaretleri nefes ve anlam durağıdır; bu nedenle virgül varsa ulama yapılmaz.',
      },
    ],
    voiceEvaluation: {
      instruction: 'Ünsüz-ünlü geçişlerini (dün akşam, uzun bir) kesmeden melodik bir akışla okuyun:',
      targetSentence: 'Dün akşam İstanbul sokaklarında uzun bir yürüyüş yaptık.',
      minAccuracy: 60,
    },
  },
];
