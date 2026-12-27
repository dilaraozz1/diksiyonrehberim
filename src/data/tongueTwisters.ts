export interface TongueTwisterExerciseItem {
  id: string;
  text: string;
  audioUrl?: string;
}

export interface TongueTwisterSoundSection {
  id: string;
  soundSymbol: string;
  title: string;
  items: TongueTwisterExerciseItem[];
}

export interface TongueTwisterExerciseGroup {
  id: string;
  title: string;
  subtitle: string;
  sections: TongueTwisterSoundSection[];
}

export const TONGUE_TWISTER_GROUPS: TongueTwisterExerciseGroup[] = [
  {
    id: 'bp-ses-alistirmasi',
    title: 'B - P Ses Alıştırması',
    subtitle: 'Dudak ünsüzleri (B ve P) için boğumlanma ve akıcılık tekerlemeleri',
    sections: [
      {
        id: 'b-sesi',
        soundSymbol: 'B',
        title: 'B Sesi Alıştırması',
        items: [
          {
            id: 'b-1',
            text: 'Bostanda boğazlaşan bodrumlu boksör bol bol boyalı boruları boylu boyunca boyadı.',
          },
          {
            id: 'b-2',
            text: 'Böceklenen börekleri bölük bölük bölenler böbürlendiler.',
          },
          {
            id: 'b-3',
            text: 'Buruşuk bulgar bulgur bularak bunak budalayı bunam bunam terletti.',
          },
          {
            id: 'b-4',
            text: 'Büyük büstü büklüm büklüm büken bünyanlı bücür büyücü bütün bütün büzüldü.',
          },
        ],
      },
      {
        id: 'p-sesi',
        soundSymbol: 'P',
        title: 'P Sesi Alıştırması',
        items: [
          {
            id: 'p-1',
            text: "Paçavracı Paskal, patronun paspasını paytak palabracı Pakize'nin paspal pabucunu patlattı.",
          },
          {
            id: 'p-2',
            text: 'Peltek pehlivan peçeli perişan perizatın pervazı perdesiz peykede pestenkari pembe pedagogla pençelendi.',
          },
          {
            id: 'p-3',
            text: 'Pospayıklı bıkkın pısırık pıtırcık pazarını pılısını pırtısını bıraktı.',
          },
          {
            id: 'p-4',
            text: 'Pinti pideci pişkin pideleri pijamalı pis boğaz piyadelerle piliçli pilavla pişirdi.',
          },
          {
            id: 'p-5',
            text: 'Polatlılı poturlu pokerci polis pokerdi Portekizli posbıyık politikacıyı pohpohlayarak portföyünü boşalttı.',
          },
          {
            id: 'p-6',
            text: 'Pösteki pörsük pörsük pörsüdü.',
          },
          {
            id: 'p-7',
            text: 'Pulcu pulları puflayarak pusulu pusulanın putuna pulladı.',
          },
          {
            id: 'p-8',
            text: 'Pürüzsüz püsküllü pülverizatörü püskürte püskürte püfleyerek püreyi yedi.',
          },
        ],
      },
    ],
  },
  {
    id: 'dt-ses-alistirmasi',
    title: 'D - T Ses Alıştırması',
    subtitle: 'Dil ucu-diş ünsüzleri (D ve T) için net boğumlanma ve ritim tekerlemeleri',
    sections: [
      {
        id: 'd-sesi',
        soundSymbol: 'D',
        title: 'D Sesi Alıştırması',
        items: [
          {
            id: 'd-1',
            text: 'Damla damla göl olur, damlacıktan sel olur.',
          },
          {
            id: 'd-2',
            text: 'Dadaylı davulcu davuluna dayanan Davut dayıyı darbukayla darp etti.',
          },
          {
            id: 'd-3',
            text: 'Dilber dilbaz dindar dilaveri dilbaz diyerek dikişlerini dikti.',
          },
          {
            id: 'd-4',
            text: 'Doksan dokuz dolaplı doktor dolandırıcı dondurmacıdan dopdolu dondurma dolabı aldı.',
          },
          {
            id: 'd-5',
            text: 'Dört yollu döşemeci döşemelerin döşüntülerini dört köşe döşeklere döndüre döndüre döktü.',
          },
        ],
      },
      {
        id: 't-sesi',
        soundSymbol: 'T',
        title: 'T Sesi Alıştırması',
        items: [
          {
            id: 't-1',
            text: 'Taçlı taze tahtında tahtadan tavandaki tahtaları takır takır takırdatan talibi taklit etti.',
          },
          {
            id: 't-2',
            text: 'Tembel tefeci teyze terliklerini teker teker terli tekinin tepesinden temiz tekere fırlattı.',
          },
          {
            id: 't-3',
            text: 'Tövbekar tömbekici tövbe töreninde tömbekiye tövbe ederek tökezledi.',
          },
          {
            id: 't-4',
            text: 'Tuzsuz tulumbacı Turgut turnaları tutarak tunç tulumbasına tutkalladı.',
          },
          {
            id: 't-5',
            text: 'Tümenin tüfekçisi tüneldeki tütüncüyle tütün tüttürdü.',
          },
          {
            id: 't-6',
            text: 'Tilki Tınaz, tekir tavşanı taşlı toprakta tünelin turuncu tuğlalarla tıkanmış ucundan tuttu.',
          },
        ],
      },
    ],
  },
  {
    id: 'gk-ses-alistirmasi',
    title: 'G - K Ses Alıştırması',
    subtitle: 'Damak ünsüzleri (G ve K) için güçlü çıkış ve akıcılık tekerlemeleri',
    sections: [
      {
        id: 'g-sesi',
        soundSymbol: 'G',
        title: 'G Sesi Alıştırması',
        items: [
          {
            id: 'g-1',
            text: 'Galatalı gamsız Galip, gambazlıktan suçlanıp gazetecilikten gazlandı.',
          },
          {
            id: 'g-2',
            text: "Geçimsiz gelin Gebze'den gelinliğindeki gerdanlığı getirdi.",
          },
          {
            id: 'g-3',
            text: 'Gıdasızlıktan gıcır gıcır gıcırdayanlara gıdıklanmaktan gına geldi.',
          },
          {
            id: 'g-4',
            text: 'Gizlice gizlenen Giritli gibi giyinen Giresunlu girdaba girdi.',
          },
          {
            id: 'g-5',
            text: 'Goriller gonglarla golf sahasına girdiler.',
          },
          {
            id: 'g-6',
            text: 'Gözleri görmeyen gözcüklü Gönül, gölgesinden gövdesini gönülsüz gönülsüz gözetti.',
          },
        ],
      },
      {
        id: 'k-sesi',
        soundSymbol: 'K',
        title: 'K Sesi Alıştırması',
        items: [
          {
            id: 'k-1',
            text: "Karabüklü kaba dayı, kafa kağıdını kalecikli Kazım'a kaptırdı.",
          },
          {
            id: 'k-2',
            text: "Kekeme Kerim, kemençeci Kemal'le kireçecilik yaptı.",
          },
          {
            id: 'k-3',
            text: 'Kırgızlı kıkır kıkır kıkırdayan kıkırdakçık kızıl kırlangıç beslemiş.',
          },
          {
            id: 'k-4',
            text: 'Kilisli Kemalettin kişiliksizlere kilim satıyor.',
          },
          {
            id: 'k-5',
            text: 'Koca kokainman kokorozlana kokorozlana kokoreç yedi.',
          },
          {
            id: 'k-6',
            text: 'Kökmantarcı köstebekler kör kandil ve kösnüklük ne demek diye sormuş.',
          },
          {
            id: 'k-7',
            text: 'Kürkçü kürkü kürke küskün küskün kürür, üst üste küskütüp koyar.',
          },
          {
            id: 'k-8',
            text: "Kuşadası'nın kukumav kuşu kucak kucak kuskusla kumlu kumlu kuş kirazını yutmuş.",
          },
        ],
      },
    ],
  },
  {
    id: 'mn-ses-alistirmasi',
    title: 'M - N Ses Alıştırması',
    subtitle: 'Geniz ünsüzleri (M ve N) için berrak tını ve ritim tekerlemeleri',
    sections: [
      {
        id: 'm-sesi',
        soundSymbol: 'M',
        title: 'M Sesi Alıştırması',
        items: [
          {
            id: 'm-1',
            text: 'Mısırlı mızıkacı mırıl mırıl mırıldanarak mızrağını mızrakla mıymıntıyaya mıhlattı.',
          },
          {
            id: 'm-2',
            text: "Midesiz miskin minik misafir Miço'nun mikroplu mini mini Mika min kalesini yaladı.",
          },
          {
            id: 'm-3',
            text: 'Moskovalı model mosmor morararak modern mozaiklerde mola verdi.',
          },
          {
            id: 'm-4',
            text: 'Möbleci mösyö möblerleri möbleciye satmış.',
          },
          {
            id: 'm-5',
            text: 'Umumunuzun mumu umumumuzun mumudur.',
          },
          {
            id: 'm-6',
            text: 'Müessese müdürü müştak mühim mücadelelerle mübadil mükerremi mükemmel müdafaa etti.',
          },
          {
            id: 'm-7',
            text: "Muhallebici melankolik Mısırlı Mirza modern mösyö ile Muradiye'de müzik dinledi.",
          },
        ],
      },
      {
        id: 'n-sesi',
        soundSymbol: 'N',
        title: 'N Sesi Alıştırması',
        items: [
          {
            id: 'n-1',
            text: 'Nazik Nadide narinlikten namelerini nallı hanlı nakliyatçı Nazife nankör Naci ile nakletti.',
          },
          {
            id: 'n-2',
            text: "Nezaketli Nedim nevrastenik neşesiz Necmiye'nin nefesine nezleli neşretti.",
          },
          {
            id: 'n-3',
            text: 'Nişastası nısfen nışadırlandı.',
          },
          {
            id: 'n-4',
            text: "Niğdeli Nihat'la nişanlı Nigar nisbetsiz Nilüfer'le nihayetsiz nikah ninnisi söyledi.",
          },
        ],
      },
    ],
  },
  {
    id: 'cc-ses-alistirmasi',
    title: 'C - Ç Ses Alıştırması',
    subtitle: 'Ön damak patlamalı-sürtünmeli ünsüzleri (C ve Ç) için çeviklik tekerlemeleri',
    sections: [
      {
        id: 'c-sesi',
        soundSymbol: 'C',
        title: 'C Sesi Alıştırması',
        items: [
          {
            id: 'c-1',
            text: "Caddedeki canfesçi Canan'ın camındaki canfeslerin cazibeleri cariyelerin canını cayır cayır yaktı.",
          },
          {
            id: 'c-2',
            text: "Ceylan Cemil cevizlikteki cezbeli Cemal'in cezvesini cebine indirdi.",
          },
          {
            id: 'c-3',
            text: 'Cıvık civanın cılız cırcırları ciyak ciyak çırlarken cızbızlar cızlandılar.',
          },
          {
            id: 'c-4',
            text: 'Cihangir cihetindeki cibilliyetsiz cimri ciğerci cici cins civcivleri cibinliklerinin cila sepetine koydu.',
          },
        ],
      },
      {
        id: 'c-cedilla-sesi',
        soundSymbol: 'Ç',
        title: 'Ç Sesi Alıştırması',
        items: [
          {
            id: 'cc-1',
            text: 'Çankırılı çarıkçı Çakır, çardaktaki çalgı çalınırken çapulcularla çan çan etti.',
          },
          {
            id: 'cc-2',
            text: "Çekirge'de çelimsiz Çetin, çelik çekiççinin çekçek arabasını çekti.",
          },
          {
            id: 'cc-3',
            text: 'Çimentodan çirkin çini çipil çiçekçi çilli çilekar çilekeş çingene çifte attı.',
          },
        ],
      },
    ],
  },
  {
    id: 'vf-ses-alistirmasi',
    title: 'V - F Ses Alıştırması',
    subtitle: 'Diş-dudak sürtünmeli ünsüzleri (V ve F) için nefes kontrolü ve netlik tekerlemeleri',
    sections: [
      {
        id: 'v-sesi',
        soundSymbol: 'V',
        title: 'V Sesi Alıştırması',
        items: [
          {
            id: 'v-1',
            text: 'Voleybolda voleybolcu voleybol oynadı.',
          },
          {
            id: 'v-2',
            text: 'Çavuşbekar virtüöz virtüözlere virtüözlük öğretti.',
          },
          {
            id: 'v-3',
            text: 'Vurguncular vurgunda vuruştular.',
          },
          {
            id: 'v-4',
            text: 'Vücutlu vükela vüzera vücut ettiler.',
          },
          {
            id: 'v-5',
            text: 'Viranede vıcık vıcık vişne suyunu vurur vurmaz dövünen Vedat avuçlarını ova ova vücuduna vurdu.',
          },
        ],
      },
      {
        id: 'f-sesi',
        soundSymbol: 'F',
        title: 'F Sesi Alıştırması',
        items: [
          {
            id: 'f-1',
            text: "Farfara Fatma falcı Filiz'le vanilya fabrikasında fasulye falına baktılar.",
          },
          {
            id: 'f-2',
            text: "Feraceli Fetiye fener yolunda fenerli Fatih'e feryat etmekle fenalaştı.",
          },
          {
            id: 'f-3',
            text: "Fındıklı'da fırçaları fırçalayan fıçıcı fırçaları fırıl fırıl fırlattı.",
          },
        ],
      },
    ],
  },
  {
    id: 'zs-ses-alistirmasi',
    title: 'Z - S Ses Alıştırması',
    subtitle: 'Diş sürtünmeli ünsüzleri (Z ve S) için keskinlik ve ıslıksız akış tekerlemeleri',
    sections: [
      {
        id: 'z-sesi',
        soundSymbol: 'Z',
        title: 'Z Sesi Alıştırması',
        items: [
          {
            id: 'z-1',
            text: 'Zurnacı Zuhal, zulümden zurnasıyla zuhur etti.',
          },
          {
            id: 'z-2',
            text: 'Zümrüt zübbe zülüflü Zühre ile züürtlendi.',
          },
          {
            id: 'z-3',
            text: "Zihni, zihnini Zeki'nin zikzak çizen zevzek zümrüt sözleriyle uzun uzun zorladı.",
          },
        ],
      },
      {
        id: 's-sesi',
        soundSymbol: 'S',
        title: 'S Sesi Alıştırması',
        items: [
          {
            id: 's-1',
            text: "Salepçi saf sadık sahtekar Sabuncu Salih'e salyalar saçarak sağlam saplı sopayla saldırdı.",
          },
          {
            id: 's-2',
            text: "Selimiye'de sekiz bin sekiz yüz seksen sekiz semerli semerci seçkin semerlerini sedefçi Sefer'e senetsiz sepetsiz verdi.",
          },
          {
            id: 's-3',
            text: 'Siyah sineklerle sivri sinekler sihirli sinemada sivilceli sivil sipahileri sinirlendirdiler.',
          },
        ],
      },
    ],
  },
  {
    id: 'js-ses-alistirmasi',
    title: 'J - Ş Ses Alıştırması',
    subtitle: 'Ön damak sürtünmeli ünsüzleri (J ve Ş) için berrak ve ıslıksız boğumlanma tekerlemeleri',
    sections: [
      {
        id: 'j-sesi',
        soundSymbol: 'J',
        title: 'J Sesi Alıştırması',
        items: [
          {
            id: 'j-1',
            text: 'Jale, Japonyalı jandarmadan Japonca öğrendi.',
          },
          {
            id: 'j-2',
            text: 'Jarseli jeolog, jestini jeolojide yaptı.',
          },
          {
            id: 'j-3',
            text: 'Jiletçi jileti jiletçiden aldım.',
          },
          {
            id: 'j-4',
            text: 'Jimnastikçi Japon jeolog, jübiledeki jüriye jurnal satıp jiletini jurnaliyle jüriye verdi.',
          },
        ],
      },
      {
        id: 'sh-sesi',
        soundSymbol: 'Ş',
        title: 'Ş Sesi Alıştırması',
        items: [
          {
            id: 'sh-1',
            text: 'Şaklaban şamdancı Şaban, şatafatlı şatosunda şaşmaz şakrak şairleri şanlı şakrak şapkacısının şarabıyla şaşırttı.',
          },
          {
            id: 'sh-2',
            text: 'Şemsiyeli şerbetçi Şefik, şehirli şekercinin şebboylarını şezlongun şeritlerine astı.',
          },
          {
            id: 'sh-3',
            text: 'Şıkırtıcı şımarık şıkır şıkır oynadı.',
          },
          {
            id: 'sh-4',
            text: 'Şişeci Şirin, şişko Şinasi şirkette şişmanlığından şikayet etti.',
          },
        ],
      },
    ],
  },
  {
    id: 'lr-ses-alistirmasi',
    title: 'L - R Ses Alıştırması',
    subtitle: 'Akıcı dil ucu ünsüzleri (L ve R) için esneklik ve çeviklik tekerlemeleri',
    sections: [
      {
        id: 'l-sesi',
        soundSymbol: 'L',
        title: 'L Sesi Alıştırması',
        items: [
          {
            id: 'l-1',
            text: 'Liseli lirik limonatacı limancılara limonlu likörler aldı.',
          },
          {
            id: 'l-2',
            text: 'Losyoncu lort lokomotifin loş lokantasında lokumcunun lokmalarını lokma lokma yuttu.',
          },
          {
            id: 'l-3',
            text: 'Lügatli Lütfü lütfen lügatini lütfetti.',
          },
          {
            id: 'l-4',
            text: 'Lüleburgazlı rece lüpçü lüfer lüzumlu lüks lüle taşlarını lüp etti.',
          },
        ],
      },
      {
        id: 'r-sesi',
        soundSymbol: 'R',
        title: 'R Sesi Alıştırması',
        items: [
          {
            id: 'r-1',
            text: 'Ramazanda Razaakızade rastıklı Rasim raftaki radyonun rabatasını kesti.',
          },
          {
            id: 'r-2',
            text: 'Reşitle Reşat reklamda rekabeti refakatten rezalet mertebemize çıkardılar.',
          },
          {
            id: 'r-3',
            text: "Rıfkı'yla Rıza rıhtımda rızıklarını aradılar.",
          },
          {
            id: 'r-4',
            text: 'Riyaziyeci Rıfat ricaen riyasetini rica etti.',
          },
        ],
      },
    ],
  },
];
