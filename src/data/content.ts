import {
  BlogPost,
  MarathonRecord,
  MobileApp,
  ProfileData,
  TrainingNote,
} from '../types';

export const IMAGES = {
  profile: '/src/assets/images/profile_portrait_1796210020408.jpg',
  marathonCover: '/src/assets/images/marathon_run_cover_1796210020611.jpg',
  splitAndTravel: '/src/assets/images/app_split_travel_1796210021363.jpg',
  myRunningAssistant: '/src/assets/images/app_running_assistant_1796210233069.jpg',
};

export const INITIAL_PROFILE: ProfileData = {
  fullName: 'İhsan Zeki Aksu',
  kickerTr: 'İstanbul · Elektrik Mühendisi, Teknoloji Yöneticisi & Maraton Koşucusu',
  kickerEn: 'Istanbul · Electrical Engineer, Technology Executive & Marathon Runner',
  headlineTr: 'Teknoloji liderliğinden sade mobil ürünlere ve uzun mesafelere.',
  headlineEn: 'From technology leadership to quiet mobile software and long distances.',
  bio1Tr:
    'Elektrik Mühendisi olarak IBM bünyesinde uzun yıllar yöneticilik görevlerinde bulunduktan sonra Seri Ltd. Genel Müdürlüğü ve TÜBİSAD yönetim/denetim kurulu sorumlulukları üstlendim. Günümüzde günlük hayatı kolaylaştıran Split&Travel ve My Running Assistant mobil uygulamalarını geliştiriyorum.',
  bio2Tr:
    '2006 yılında İstanbul Avrasya Maratonu ile başladığım maraton yolculuğunda bugüne dek Oslo ve Montpellier gibi yurt dışı yarışlar dahil 30’un üzerinde maraton tamamladım. Her yıl koştuğum İstanbul Maratonu’nda bu yıl 16. kez bitirerek 10+\'lar Kulübü üyesi oldum. Ayrıca Kapadokya, UTMB Ayder Ultra, Sapanca ve İznik Ultra gibi trail/ultra maratonlara katılıyor; Adım Adım ile sivil toplum kuruluşları için koşuyorum.',
  bio1En:
    'An Electrical Engineer with extensive executive leadership at IBM and as General Manager of Seri Ltd., alongside board and audit roles at TÜBİSAD. Today I design and build focused mobile apps including Split&Travel and My Running Assistant.',
  bio2En:
    'Since my first marathon at the December 2006 Istanbul Eurasia Marathon (4:20:00), I have completed over 30 marathons including Oslo and Montpellier, finished my 16th Istanbul Marathon as a member of the 10+ Club, and race ultra-trail events such as Cappadocia, UTMB Ayder Ultra, Sapanca, and Iznik Ultra alongside Adım Adım charity runs.',
  linkedinUrl: 'https://www.linkedin.com/in/ihsan-zeki-aksu-2785947/',
  customPhotoDataUrl: null,
  experiences: [
    {
      id: 'exp-indie',
      role: 'Mobil Uygulama Geliştiricisi / Independent Mobile Developer',
      organization: 'Split&Travel · My Running Assistant',
      period: '2023 – Günümüz / Present',
      location: 'İstanbul',
      summary:
        'Çoklu para birimli seyahat masraf paylaşımı (Split&Travel) ve maraton tempo/antrenman planlama (My Running Assistant) mobil uygulamalarının tasarımı ve geliştirilmesi.',
    },
    {
      id: 'exp-seri',
      role: 'Genel Müdür / General Manager',
      organization: 'Seri Ltd.',
      period: 'Yönetici / Executive',
      location: 'İstanbul',
      summary:
        'Kurumsal bilişim sistemleri, bakım ve saha hizmetleri operasyonlarının yönetimi ve iş geliştirme stratejilerinin yürütülmesi.',
    },
    {
      id: 'exp-ibm',
      role: 'Donanım Bakım ve Destek Hizmetleri Müdürü / Hardware Maintenance & Support Manager',
      organization: 'IBM Türkiye',
      period: 'Kurumsal Kariyer / Corporate Tenure',
      location: 'İstanbul',
      summary:
        'Kurumsal altyapı destek operasyonları, SLA yönetimi ve teknik hizmet ekiplerinin liderliği.',
    },
    {
      id: 'exp-tubisad',
      role: 'Yönetim & Denetim Kurulu Üyesi / Board & Audit Committee Member',
      organization: 'TÜBİSAD (Bilişim Sanayicileri Derneği)',
      period: 'Sektörel Görev / Industry Leadership',
      location: 'Türkiye',
      summary:
        'Türkiye bilişim sektörünün kurumsal gelişimi, politika ve yönetişim süreçlerine katkı.',
    },
  ],
  education: [
    {
      id: 'edu-ee',
      degree: 'Elektrik Mühendisliği / Electrical Engineering',
      school: 'Mühendislik Fakültesi / Faculty of Engineering',
      period: 'Lisans / B.Sc.',
    },
  ],
};

export const UI_COPY = {
  tr: {
    brand: 'İhsan Zeki Aksu',
    nav: {
      overview: 'Genel Bakış',
      running: 'Koşu',
      apps: 'Uygulamalar',
      blog: 'Blog',
    },
    ctaWrite: 'Yeni Yazı',
    themeLight: 'Açık',
    themeDark: 'Koyu',
    heroPrimaryAction: 'Uygulamaları İncele',
    heroSecondaryAction: 'Koşu Geçmişi',
    editProfileBtn: 'Özgeçmiş & Fotoğrafı Düzenle',
    linkedinProfileBtn: 'LinkedIn Profili',
    cvHeading: 'Özgeçmiş & Deneyim',
    cvSub: 'Mesleki deneyim, eğitim ve LinkedIn profil bağlantısı.',
    cvEmptyExp:
      'LinkedIn deneyiminizi veya eğitim bilgilerinizi eklemek için "Özgeçmiş & Fotoğrafı Düzenle" düğmesini kullanabilirsiniz.',
    experienceLabel: 'Deneyim',
    educationLabel: 'Eğitim',
    stats: [
      { value: '30+', label: 'Tamamlanan Maraton' },
      { value: '16', label: "İstanbul Maratonu (10+'lar)" },
      { value: '2006', label: 'İlk Maraton (4:20:00)' },
      { value: '2', label: 'Yayınlanan Mobil Uygulama' },
    ],
    sectionTitles: {
      running: '01. Koşu, Maraton ve Ultra Trail Geçmişim',
      runningSub:
        "30+ maraton, İstanbul Maratonu 10+'lar Kulübü (16. kez) ve ultra trail parkurları.",
      apps: '02. Mobil Uygulamalarım',
      appsSub: 'Günlük problemler için sade ve çevrimdışı öncelikli mobil ürünler.',
      blog: '03. Kısa Notlar & Blog',
      blogSub: 'Yazılım mimarisi, mobil ürün tasarımı ve uzun mesafe koşusu üzerine notlar.',
    },
    viewAll: 'Tümünü Gör',
    runningFilters: {
      all: 'Tümü',
      marathon: 'Maraton (42.2K)',
      ultra: 'Ultra & Trail',
    },
    marathonsHeading: 'Maratonlar & Ultra Trail Yarışları',
    trainingHeading: 'Haftalık Antrenman Notları',
    addTrainingBtn: 'Antrenman Notu Ekle',
    trainingForm: {
      weekLabel: 'Hafta Başlığı (ör. Hafta 49)',
      dateRange: 'Tarih Aralığı (ör. 1 – 7 Ara)',
      distanceKm: 'Toplam Mesafe (km)',
      avgPace: 'Ortalama Tempo (ör. 05:08 /km)',
      keySession: 'Ana Antrenman',
      summary: 'Haftalık Not ve Hisler',
      save: 'Notu Kaydet',
      cancel: 'Vazgeç',
    },
    deleteNote: 'Sil',
    distanceLabel: 'Mesafe',
    timeLabel: 'Süre',
    paceLabel: 'Tempo',
    keySessionLabel: 'Ana Seans',
    privacyPolicyBtn: 'Gizlilik Politikası',
    appDetailsBtn: 'Tanıtım Sayfası',
    backToApps: 'Tüm Uygulamalara Dön',
    closeBtn: 'Kapat',
    copyLinkBtn: 'Bağlantıyı Kopyala',
    copiedLink: 'Kopyalandı',
    lastUpdated: 'Son güncelleme',
    blogFilters: {
      all: 'Tümü',
      Engineering: 'Mühendislik',
      Running: 'Koşu',
      Product: 'Ürün',
    },
    searchPlaceholder: 'Yazılarda ara...',
    newPostBtn: 'Yeni Yazı Ekle',
    postForm: {
      heading: 'Yeni Blog Yazısı Oluştur',
      title: 'Yazı Başlığı',
      category: 'Kategori',
      excerpt: 'Kısa Özet (1–2 cümle)',
      body: 'Yazı İçeriği (Paragrafları boş satırla ayırın)',
      publish: 'Yayınla',
      cancel: 'İptal',
    },
    readMore: 'Yazıyı Oku',
    minRead: 'dk okuma',
    noPosts: 'Seçili filtreye uygun yazı bulunamadı.',
    confirmDeletePost: 'Yazıyı silmek istediğinizden emin misiniz?',
    confirmYes: 'Evet, Sil',
    confirmNo: 'Vazgeç',
    footerNote: '© 2026 İhsan Zeki Aksu. Tüm hakları saklıdır.',
    footerContact: 'İletişim',
  },
  en: {
    brand: 'İhsan Zeki Aksu',
    nav: {
      overview: 'Overview',
      running: 'Running',
      apps: 'Apps',
      blog: 'Blog',
    },
    ctaWrite: 'Write Post',
    themeLight: 'Light',
    themeDark: 'Dark',
    heroPrimaryAction: 'Explore Mobile Apps',
    heroSecondaryAction: 'Running History',
    editProfileBtn: 'Edit CV & Photo',
    linkedinProfileBtn: 'LinkedIn Profile',
    cvHeading: 'Resume & Experience',
    cvSub: 'Professional experience, education, and LinkedIn profile link.',
    cvEmptyExp:
      'Use "Edit CV & Photo" to add your LinkedIn work experience, education, and personal portrait.',
    experienceLabel: 'Experience',
    educationLabel: 'Education',
    stats: [
      { value: '30+', label: 'Marathons Finished' },
      { value: '16', label: 'Istanbul Marathons (10+ Club)' },
      { value: '2006', label: 'First Marathon (4:20:00)' },
      { value: '2', label: 'Published Mobile Apps' },
    ],
    sectionTitles: {
      running: '01. Marathons & Ultra Trail History',
      runningSub: '30+ road marathons, Istanbul 10+ Club (16 finishes), and ultra trail races.',
      apps: '02. Mobile Applications',
      appsSub: 'Clean, offline-first mobile products built for everyday clarity.',
      blog: '03. Essays & Short Notes',
      blogSub: 'Reflections on mobile architecture, product craft, and distance running.',
    },
    viewAll: 'View All',
    runningFilters: {
      all: 'All',
      marathon: 'Marathon (42.2K)',
      ultra: 'Ultra & Trail',
    },
    marathonsHeading: 'Marathons & Ultra Trail Races',
    trainingHeading: 'Weekly Training Notes',
    addTrainingBtn: 'Add Training Note',
    trainingForm: {
      weekLabel: 'Week Title (e.g. Week 49)',
      dateRange: 'Date Range (e.g. Dec 1 – 7)',
      distanceKm: 'Total Distance (km)',
      avgPace: 'Average Pace (e.g. 05:08 /km)',
      keySession: 'Key Workout',
      summary: 'Weekly Notes & Observations',
      save: 'Save Note',
      cancel: 'Cancel',
    },
    deleteNote: 'Delete',
    distanceLabel: 'Distance',
    timeLabel: 'Finish Time',
    paceLabel: 'Pace',
    keySessionLabel: 'Key Session',
    privacyPolicyBtn: 'Privacy Policy',
    appDetailsBtn: 'Product Page',
    backToApps: 'Back to All Apps',
    closeBtn: 'Close',
    copyLinkBtn: 'Copy Direct Link',
    copiedLink: 'Copied',
    lastUpdated: 'Last updated',
    blogFilters: {
      all: 'All',
      Engineering: 'Engineering',
      Running: 'Running',
      Product: 'Product',
    },
    searchPlaceholder: 'Search essays...',
    newPostBtn: 'New Post',
    postForm: {
      heading: 'Write a Short Blog Post',
      title: 'Post Title',
      category: 'Category',
      excerpt: 'Short Summary (1–2 sentences)',
      body: 'Article Content (separate paragraphs with blank lines)',
      publish: 'Publish Post',
      cancel: 'Cancel',
    },
    readMore: 'Read Essay',
    minRead: 'min read',
    noPosts: 'No essays match your current filter.',
    confirmDeletePost: 'Are you sure you want to delete this post?',
    confirmYes: 'Delete',
    confirmNo: 'Cancel',
    footerNote: '© 2026 İhsan Zeki Aksu. All rights reserved.',
    footerContact: 'Contact',
  },
} as const;

export const MARATHON_RECORDS: MarathonRecord[] = [
  {
    id: 'istanbul-16',
    name: {
      tr: "İstanbul Maratonu (16. Kez · 10+'lar Kulübü)",
      en: 'Istanbul Marathon (16th Finish · 10+ Club)',
    },
    location: { tr: 'İstanbul, Türkiye', en: 'Istanbul, Turkey' },
    date: { tr: '2006 – 2026 (Her Yıl)', en: '2006 – 2026 (Annual)' },
    distanceLabel: { tr: '42.2 km', en: '42.2 km' },
    category: 'marathon',
    metricTitle: { tr: 'Katılım', en: 'Finishes' },
    metricValue: { tr: '16. Kez', en: '16th Time' },
    detailTitle: { tr: 'Kulüp', en: 'Club' },
    detailValue: { tr: "10+'lar Kulübü", en: '10+ Club' },
    note: {
      tr: "Her yıl aralıksız koştuğum İstanbul Maratonu’nu bu yıl 16. kez tamamladım. İstanbul Maratonu 10+'lar Kulübü üyesiyim.",
      en: 'Completed the Istanbul Marathon for the 16th time this year as an active member of the Istanbul Marathon 10+ Club.',
    },
  },
  {
    id: 'istanbul-2006-first',
    name: {
      tr: 'İstanbul Avrasya Maratonu (İlk Maraton)',
      en: 'Istanbul Eurasia Marathon (First Marathon)',
    },
    location: { tr: 'İstanbul, Türkiye', en: 'Istanbul, Turkey' },
    date: { tr: 'Aralık 2006', en: 'December 2006' },
    distanceLabel: { tr: '42.2 km', en: '42.2 km' },
    category: 'marathon',
    metricTitle: { tr: 'Derece', en: 'Finish Time' },
    metricValue: { tr: '04:20:00', en: '04:20:00' },
    detailTitle: { tr: 'Tempo', en: 'Pace' },
    detailValue: { tr: '06:10 /km', en: '06:10 /km' },
    note: {
      tr: 'Maraton serüvenimin başlangıcı olan ilk 42.2 km yarışım. 2006 Aralık ayında 04:20:00 derece ile tamamladım.',
      en: 'My very first 42.2 km marathon in December 2006, finishing in 04:20:00 and sparking a 30+ marathon journey.',
    },
  },
  {
    id: 'oslo-montpellier',
    name: {
      tr: 'Oslo & Montpellier Maratonları',
      en: 'Oslo & Montpellier Marathons',
    },
    location: { tr: 'Norveç & Fransa', en: 'Norway & France' },
    date: { tr: 'Yurt Dışı Maratonlar', en: 'International Marathons' },
    distanceLabel: { tr: '42.2 km', en: '42.2 km' },
    category: 'marathon',
    metricTitle: { tr: 'Toplam', en: 'Career Total' },
    metricValue: { tr: '30+ Maraton', en: '30+ Marathons' },
    detailTitle: { tr: 'Tür', en: 'Category' },
    detailValue: { tr: 'Yol Maratonu', en: 'Road Marathon' },
    note: {
      tr: 'Oslo ve Montpellier başta olmak üzere yurt içi ve yurt dışında toplam 30’un üzerinde yol maratonu tamamladım.',
      en: 'Over 30 completed marathons across Turkey and abroad, including international road marathons in Oslo and Montpellier.',
    },
  },
  {
    id: 'kapadokya-ultra',
    name: {
      tr: 'Cappadocia Ultra-Trail (Kapadokya)',
      en: 'Cappadocia Ultra-Trail',
    },
    location: { tr: 'Ürgüp, Nevşehir', en: 'Ürgüp, Cappadocia' },
    date: { tr: 'Ultra & Trail', en: 'Ultra & Trail' },
    distanceLabel: { tr: 'Ultra Trail', en: 'Ultra Trail' },
    category: 'ultra',
    metricTitle: { tr: 'Parkur', en: 'Terrain' },
    metricValue: { tr: 'Vadi & Patika', en: 'Canyon & Trail' },
    detailTitle: { tr: 'Sınıf', en: 'Discipline' },
    detailValue: { tr: 'Ultra Maraton', en: 'Ultra Marathon' },
    note: {
      tr: 'Kapadokya’nın teknik vadi geçişleri ve yüksek tırmanışlı patikalarında gerçekleştirdiğim ultra trail mücadelesi.',
      en: 'Technical canyon climbs and rugged volcanic trail terrain across the Cappadocia Ultra-Trail course.',
    },
  },
  {
    id: 'utmb-ayder',
    name: {
      tr: 'Kaçkar by UTMB (Ayder Ultra)',
      en: 'Kaçkar by UTMB (Ayder Ultra)',
    },
    location: { tr: 'Ayder Yaylası, Rize', en: 'Ayder Plateau, Rize' },
    date: { tr: 'Ultra & Trail', en: 'Ultra & Trail' },
    distanceLabel: { tr: 'Dağ Ultra', en: 'Mountain Ultra' },
    category: 'ultra',
    metricTitle: { tr: 'Seri', en: 'Series' },
    metricValue: { tr: 'UTMB Ayder', en: 'UTMB Ayder' },
    detailTitle: { tr: 'Zemin', en: 'Surface' },
    detailValue: { tr: 'Yüksek İrtifa', en: 'Alpine Trail' },
    note: {
      tr: 'Kaçkar Dağları’nın dik tırmanışları ve değişken dağ ikliminde koşulan UTMB Ayder Ultra patika yarışı.',
      en: 'High-elevation mountain running through steep alpine climbs and unpredictable Kaçkar weather at UTMB Ayder Ultra.',
    },
  },
  {
    id: 'iznik-sapanca-ultra',
    name: {
      tr: 'İznik Ultra & Sapanca Trail',
      en: 'Iznik Ultra & Sapanca Trail',
    },
    location: { tr: 'İznik & Sapanca, Türkiye', en: 'Iznik & Sapanca, Turkey' },
    date: { tr: 'Ultra & Trail', en: 'Ultra & Trail' },
    distanceLabel: { tr: 'Trail / Ultra', en: 'Trail / Ultra' },
    category: 'ultra',
    metricTitle: { tr: 'Format', en: 'Format' },
    metricValue: { tr: 'Uzun Patika', en: 'Endurance Trail' },
    detailTitle: { tr: 'Bölge', en: 'Region' },
    detailValue: { tr: 'Marmara', en: 'Marmara' },
    note: {
      tr: 'İznik Gölü çevresi ve Sapanca orman patikalarında doğayla iç içe katıldığım dayanıklılık ultra ve trail koşuları.',
      en: 'Long-distance forest and lakeside endurance trail races across Iznik Ultra and Sapanca.',
    },
  },
];

export const INITIAL_TRAINING_NOTES: TrainingNote[] = [
  {
    id: 'week-48',
    weekLabel: 'Hafta 48 / Week 48',
    dateRange: '23 – 29 Nov 2026',
    distanceKm: 64.5,
    avgPace: '05:06 /km',
    keySession: '26 km @ 05:12 /km (Bebek – Sarıyer)',
    summary:
      'Sabah 06:00 çıkışlı uzun koşuda son 6 km maraton temposuna hızlanıldı. Bacaklar taze, nabız kontrolü stabil.',
  },
  {
    id: 'week-47',
    weekLabel: 'Hafta 47 / Week 47',
    dateRange: '16 – 22 Nov 2026',
    distanceKm: 52.0,
    avgPace: '05:15 /km',
    keySession: '6 × 1000m @ 04:18 /km (90s jog)',
    summary:
      'Yoğun blok öncesi toparlanma ve kısa eşik tekrarları. Uyku düzeni ve kadans (176 spm) üzerine odaklanıldı.',
  },
  {
    id: 'week-46',
    weekLabel: 'Hafta 46 / Week 46',
    dateRange: '9 – 15 Nov 2026',
    distanceKm: 71.2,
    avgPace: '05:09 /km',
    keySession: '14 km Tempo @ 04:45 /km',
    summary:
      'Yağmurlu havada Caddebostan parkurunda kesintisiz tempo blokları. Karbonhidrat jel denemesi sorunsuz geçti.',
  },
];

export const MOBILE_APPS: MobileApp[] = [
  {
    id: 'splitandtravel',
    name: 'Split&Travel',
    platform: 'iOS · Android',
    category: { tr: 'Seyahat & Ortak Bütçe', en: 'Travel & Expense Splitting' },
    tagline: {
      tr: 'Grup seyahatlerinde çoklu para birimiyle adil masraf paylaşımı.',
      en: 'Effortless multi-currency expense splitting for group trips.',
    },
    description: {
      tr: 'Arkadaş gruplarıyla yapılan yurt içi ve yurt dışı seyahatlerde harcamaları anlık kurlarla kaydeder, internet bağlantısı olmadan bile çalışır ve gezi sonunda en az transferle borçları sadeleştirir.',
      en: 'Track shared travel expenses across currencies even when offline, and settle balances at the end of a trip with the minimum number of transfers.',
    },
    showcaseLead: {
      tr: 'Seyahat boyunca kimin ne ödediğini düşünmeden ana odaklanın. Split&Travel tüm harcamaları çevrimdışı kaydeder, farklı para birimlerini otomatik dengeler ve gezi bitiminde borçları en az sayıda transferle çözer.',
      en: 'Stay present on the trip instead of tracking receipts in spreadsheets. Split&Travel logs multi-currency expenses offline and settles group balances with the fewest possible transfers.',
    },
    highlights: {
      tr: [
        'Çevrimdışı harcama ekleme ve otomatik kur eşitleme',
        'Minimum transfer algoritması ile tek adımda hesap kapatma',
        'Üyelik gerektirmeyen yerel çalışma modu',
      ],
      en: [
        'Offline expense logging with automatic FX sync',
        'Minimum-transfer debt simplification engine',
        'Local-first mode requiring zero mandatory sign-up',
      ],
    },
    pillars: [
      {
        title: { tr: 'Çoklu Para Birimi & Anlık Kur', en: 'Multi-Currency Precision' },
        detail: {
          tr: 'EUR, USD, GBP veya TRY harcamalarını aynı gezide karıştırın; uygulama ana para biriminize otomatik olarak dönüştürür.',
          en: 'Mix EUR, USD, GBP, and TRY inside a single trip ledger with automatic conversion to your base settlement currency.',
        },
      },
      {
        title: { tr: 'En Az Transfer Algoritması', en: 'Minimum Transfer Settlement' },
        detail: {
          tr: '6 kişilik bir tatilde 40 ayrı harcamayı yalnızca 3–4 net ödeme talimatına indirger.',
          en: 'Condenses dozens of shared receipts among a group into the fewest possible final settlement payments.',
        },
      },
      {
        title: { tr: 'Çevrimdışı Öncelikli Mimari', en: 'Offline-First Ledger' },
        detail: {
          tr: 'Uçakta, trende veya dağ yolunda internet olmadan masraf ekleyin; bağlantı geldiğinde otomatik eşitlenir.',
          en: 'Log expenses in flights, trains, or remote valleys without signal; syncs cleanly once back online.',
        },
      },
    ],
    imagePath: IMAGES.splitAndTravel,
    privacyUpdated: { tr: '15 Ekim 2026', en: 'October 15, 2026' },
    privacySections: [
      {
        heading: { tr: '1. Toplanan Veriler', en: '1. Data Collection' },
        body: {
          tr: 'Split&Travel varsayılan olarak harcama kayıtlarınızı, katılımcı isimlerini ve gezi notlarınızı yalnızca kendi cihazınızın yerel depolama alanında saklar. İsteğe bağlı bulut senkronizasyonu açılmadıkça sunucularımıza kişisel finansal veri gönderilmez.',
          en: 'By default, Split&Travel stores trip expenses, participant names, and notes strictly in your device’s local storage. No personal financial records are transmitted to external servers unless optional cloud sync is explicitly enabled.',
        },
      },
      {
        heading: { tr: '2. Döviz Kuru ve Üçüncü Taraf Servisler', en: '2. Exchange Rates & Third-Party Services' },
        body: {
          tr: 'Güncel döviz kurlarını almak için anonim kur API çağrıları yapılır; bu istekler kullanıcı kimliği veya konum bilgisi içermez. Uygulama içinde reklam ağı veya üçüncü taraf davranışsal izleme SDK’sı bulunmaz.',
          en: 'Anonymous API requests are made solely to fetch daily currency exchange rates without device identifiers or location headers. Split&Travel contains zero third-party ad networks or behavioral tracking SDKs.',
        },
      },
      {
        heading: { tr: '3. Veri Silme ve İletişim', en: '3. Data Deletion & Contact' },
        body: {
          tr: 'Ayarlar > Tüm Verileri Temizle adımından veya uygulamayı cihazınızdan kaldırarak tüm yerel verileri kalıcı olarak silebilirsiniz. Gizlilik sorularınız için iletisim@ihsanzeki.dev adresine ulaşabilirsiniz.',
          en: 'You can permanently erase all local data via Settings > Clear All Data or by uninstalling the app. For privacy inquiries, contact iletisim@ihsanzeki.dev.',
        },
      },
    ],
  },
  {
    id: 'myrunningassistant',
    name: 'My Running Assistant',
    platform: 'iOS · Android',
    category: { tr: 'Koşu & Antrenman Planlama', en: 'Running & Race Pacing' },
    tagline: {
      tr: 'Kişisel maraton tempo hesaplayıcı, split planlayıcı ve antrenman günlüğü.',
      en: 'Personal marathon pace planner, split calculator, and training block companion.',
    },
    description: {
      tr: '5K, 10K, yarı maraton ve tam maraton hedefleri için akıllı tempo bölgeleri, negatif split stratejileri ve haftalık koşu hacmi takibini tek bir sade arayüzde sunar.',
      en: 'Plan negative-split race strategies, compute accurate training pace zones, and track weekly mileage build-ups for 5K through full marathon goals.',
    },
    showcaseLead: {
      tr: 'Yarış günü tahminlere değil somut tempo matematiğine güvenin. My Running Assistant hedef bitiriş sürenizi kilometre bazlı split hedeflerine böler ve haftalık yüklenmeyi dengede tutar.',
      en: 'Replace race-day guesswork with clear pace math. My Running Assistant breaks down your target finish time into disciplined kilometer splits and structured weekly mileage blocks.',
    },
    highlights: {
      tr: [
        'Hedef süreye göre negatif ve sabit split yarış planı oluşturma',
        'Eşik, tempo, interval ve uzun koşu nabız/tempo bölgeleri',
        'Cihaz içi yerel koşu günlüğü ve haftalık hacim uyarıları',
      ],
      en: [
        'Negative and even-split race pace strategy generator',
        'Threshold, tempo, interval, and easy-run pace zones',
        'On-device training log with weekly load progression guards',
      ],
    },
    pillars: [
      {
        title: { tr: 'Akıllı Yarış Split Stratejisi', en: 'Race Split Strategy' },
        detail: {
          tr: '42.2 km maraton veya 21.1 km yarı maraton hedeflerinizi 5K kontrol noktalarına bölerek ilk kilometrelerde fazla hızlanmanızı önler.',
          en: 'Maps your marathon or half-marathon goal onto 5K checkpoints so you avoid going out too fast in the opening kilometers.',
        },
      },
      {
        title: { tr: 'Antrenman Tempo Bölgeleri', en: 'Structured Pace Zones' },
        detail: {
          tr: 'Son yarış derecenizden kolay koşu, maraton temposu, laktat eşiği ve VO2max tekrar hızlarınızı otomatik türetir.',
          en: 'Derives easy, marathon-pace, lactate threshold, and interval paces directly from your latest race benchmark.',
        },
      },
      {
        title: { tr: 'Sade ve Reklamsız Koşu Günlüğü', en: 'Zero-Clutter Training Log' },
        detail: {
          tr: 'Sosyal akış gürültüsü olmadan yalnızca mesafe, tempo, his ve haftalık hacim ilerleyişinizi kaydeder.',
          en: 'Focused purely on distance, cadence, perceived effort, and weekly volume progression without social feed distractions.',
        },
      },
    ],
    imagePath: IMAGES.myRunningAssistant,
    privacyUpdated: { tr: '28 Kasım 2026', en: 'November 28, 2026' },
    privacySections: [
      {
        heading: { tr: '1. Sağlık ve Antrenman Verileri', en: '1. Workout & Training Data' },
        body: {
          tr: 'My Running Assistant içine kaydettiğiniz hedef süreler, antrenman notları ve koşu mesafeleri yalnızca cihazınızda saklanır. Üçüncü taraf reklam veya veri simsarlarıyla kesinlikle paylaşılmaz.',
          en: 'Target race times, training notes, and mileage logs saved in My Running Assistant stay strictly on your device and are never shared with ad networks or data brokers.',
        },
      },
      {
        heading: { tr: '2. İsteğe Bağlı Cihaz İzinleri', en: '2. Optional Device Permissions' },
        body: {
          tr: 'Uygulama temel tempo planlayıcı ve günlüğü için konum veya arka plan GPS izni gerektirmez. İsteğe bağlı içe aktarma özellikleri yalnızca kullanıcının seçtiği GPX/FIT dosyalarını cihaz üzerinde okur.',
          en: 'Core pacing and log features require zero background GPS permissions. Optional GPX/FIT imports are parsed locally on-device.',
        },
      },
      {
        heading: { tr: '3. Veri Kontrolü ve İletişim', en: '3. Data Control & Contact' },
        body: {
          tr: 'Tüm antrenman kayıtlarını dilediğiniz zaman CSV olarak dışa aktarabilir veya uygulama ayarlarından tek dokunuşla silebilirsiniz. Sorularınız için iletisim@ihsanzeki.dev adresine yazabilirsiniz.',
          en: 'Export your training records as CSV or wipe all local data at any time from Settings. Contact iletisim@ihsanzeki.dev for privacy inquiries.',
        },
      },
    ],
  },
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-marathon-architecture',
    title: '35. Kilometreden Sonra Yazılım Mimarisi Düşünmek',
    category: 'Running',
    date: '2026-11-24',
    readTimeMin: 3,
    excerpt:
      'Maratonun son yedi kilometresinde ayakta kalmayı sağlayan sadelik ilkesi, mobil uygulamalarda gereksiz soyutlamalardan kaçınmaya çok benziyor.',
    content: [
      'Bir maratonun ilk 25 kilometresinde kendinizi güçlü hissedersiniz; planladığınız her ek detayı kaldırabilecekmiş gibi görünürsünüz. Ancak 35. kilometrede bacaklar ağırlaştığında yalnızca gerçekten işe yarayan alışkanlıklar ayakta kalır.',
      'Mobil yazılım mimarisinde de benzer bir durum geçerli. Proje başlangıcında eklenen karmaşık durum yönetim katmanları veya erken soyutlamalar ilk haftalarda zararsız görünür; fakat altı ay sonra hata ayıklarken tüm enerjiyi tüketir.',
      'Split&Travel ve My Running Assistant’ı geliştirirken kendime tek bir kural koydum: Bir bağımlılığı veya ekranı çıkarınca ürün daha anlaşılır oluyorsa, onu hiç ekleme.',
    ],
    localized: {
      tr: {
        title: '35. Kilometreden Sonra Yazılım Mimarisi Düşünmek',
        date: '24 Kasım 2026',
        excerpt:
          'Maratonun son yedi kilometresinde ayakta kalmayı sağlayan sadelik ilkesi, mobil uygulamalarda gereksiz soyutlamalardan kaçınmaya çok benziyor.',
        content: [
          'Bir maratonun ilk 25 kilometresinde kendinizi güçlü hissedersiniz; planladığınız her ek detayı kaldırabilecekmiş gibi görünürsünüz. Ancak 35. kilometrede bacaklar ağırlaştığında yalnızca gerçekten işe yarayan alışkanlıklar ayakta kalır.',
          'Mobil yazılım mimarisinde de benzer bir durum geçerli. Proje başlangıcında eklenen karmaşık durum yönetim katmanları veya erken soyutlamalar ilk haftalarda zararsız görünür; fakat altı ay sonra hata ayıklarken tüm enerjiyi tüketir.',
          'Split&Travel ve My Running Assistant’ı geliştirirken kendime tek bir kural koydum: Bir bağımlılığı veya ekranı çıkarınca ürün daha anlaşılır oluyorsa, onu hiç ekleme.',
        ],
      },
      en: {
        title: 'Thinking About Software Architecture Past Kilometer 35',
        date: 'Nov 24, 2026',
        excerpt:
          'The discipline that keeps you moving through the final seven kilometers of a marathon mirrors avoiding premature abstractions in mobile apps.',
        content: [
          'During the first 25 kilometers of a marathon, every pacing ambition feels effortless. Yet past kilometer 35, when glycogen runs low, only essential habits survive.',
          'Software architecture behaves the same way. Over-engineered state layers added on day one feel harmless at launch, but six months later they drain debugging clarity.',
          'While building Split&Travel and My Running Assistant, I kept one rule: if removing a dependency or screen makes the product clearer, leave it out from the start.',
        ],
      },
    },
  },
  {
    id: 'post-offline-sync',
    title: 'Split&Travel’da Çevrimdışı Öncelikli Veri Modeli',
    category: 'Engineering',
    date: '2026-11-10',
    readTimeMin: 4,
    excerpt:
      'Yurt dışında internet bağlantısı kesildiğinde bile masraf bölüşmenin gecikmesiz çalışması için nasıl bir yerel kayıt defteri kurguladım?',
    content: [
      'Bir seyahat masraf uygulamasının en çok kullanıldığı anlar genellikle metro istasyonları, dağ yolları veya dolaşım paketinin henüz aktif olmadığı havalimanlarıdır.',
      'Bu nedenle Split&Travel’da ağ isteği bekleyen klasik bir CRUD akışı yerine ekleme-tabanlı (append-only) yerel işlem günlüğü kullandım. Kullanıcı harcamayı girdiği anda yerel veritabanına işlenir ve bakiye grafiği anında güncellenir.',
      'Döviz kurları ise bağlantı bulunduğunda arka planda önbelleğe alınır; böylece çevrimdışı anlarda bile son bilinen güncel kur üzerinden net hesaplama yapılabilir.',
    ],
    localized: {
      tr: {
        title: 'Split&Travel’da Çevrimdışı Öncelikli Veri Modeli',
        date: '10 Kasım 2026',
        excerpt:
          'Yurt dışında internet bağlantısı kesildiğinde bile masraf bölüşmenin gecikmesiz çalışması için nasıl bir yerel kayıt defteri kurguladım?',
        content: [
          'Bir seyahat masraf uygulamasının en çok kullanıldığı anlar genellikle metro istasyonları, dağ yolları veya dolaşım paketinin henüz aktif olmadığı havalimanlarıdır.',
          'Bu nedenle Split&Travel’da ağ isteği bekleyen klasik bir CRUD akışı yerine ekleme-tabanlı (append-only) yerel işlem günlüğü kullandım. Kullanıcı harcamayı girdiği anda yerel veritabanına işlenir ve bakiye grafiği anında güncellenir.',
          'Döviz kurları ise bağlantı bulunduğunda arka planda önbelleğe alınır; böylece çevrimdışı anlarda bile son bilinen güncel kur üzerinden net hesaplama yapılabilir.',
        ],
      },
      en: {
        title: 'Designing an Offline-First Ledger in Split&Travel',
        date: 'Nov 10, 2026',
        excerpt:
          'How an append-only local expense log keeps group trip balances responsive inside airports and mountain roads with zero signal.',
        content: [
          'Travel expense apps are needed most in places with poor connectivity—underground stations, ferry crossings, or arrivals before roaming kicks in.',
          'Instead of blocking on network round-trips, Split&Travel writes every expense into a local append-only ledger so balances recalculate immediately.',
          'Daily exchange rates are cached silently whenever a connection is present, keeping multi-currency splits accurate offline.',
        ],
      },
    },
  },
  {
    id: 'post-negative-split-math',
    title: 'Negatif Split Matematiği ve My Running Assistant',
    category: 'Product',
    date: '2026-10-28',
    readTimeMin: 3,
    excerpt:
      'Maratonun ilk yarısını yüzde 1.8 daha kontrollü koşmanın son 10 kilometredeki zihinsel rahatlığa etkisini nasıl modelleyebiliriz?',
    content: [
      'Birçok koşucu yarış gününe hedefledikleri ortalama tempoyla değil, başlangıç çizgisindeki adrenalinle birkaç saniye daha hızlı çıkar. İlk 10 kilometrede kazanılan otuz saniye ise 32. kilometreden sonra dakikalar olarak geri döner.',
      'My Running Assistant içindeki yarış planlayıcısını bu hatayı önlemek için tasarladım. Hedef bitiriş süresini girdiğinizde uygulama ilk yarı için hafif muhafazakar, ikinci yarı içinse kontrollü hızlanma payı bırakan 5K geçiş süreleri üretir.',
      'Sonuçta yarış sırasında yalnızca bir sonraki 5K tabelasına odaklanırsınız; geriye kalan tempo matematiği tamamen arka planda çözülür.',
    ],
    localized: {
      tr: {
        title: 'Negatif Split Matematiği ve My Running Assistant',
        date: '28 Ekim 2026',
        excerpt:
          'Maratonun ilk yarısını yüzde 1.8 daha kontrollü koşmanın son 10 kilometredeki zihinsel rahatlığa etkisini nasıl modelleyebiliriz?',
        content: [
          'Birçok koşucu yarış gününe hedefledikleri ortalama tempoyla değil, başlangıç çizgisindeki adrenalinle birkaç saniye daha hızlı çıkar. İlk 10 kilometrede kazanılan otuz saniye ise 32. kilometreden sonra dakikalar olarak geri döner.',
          'My Running Assistant içindeki yarış planlayıcısını bu hatayı önlemek için tasarladım. Hedef bitiriş süresini girdiğinizde uygulama ilk yarı için hafif muhafazakar, ikinci yarı içinse kontrollü hızlanma payı bırakan 5K geçiş süreleri üretir.',
          'Sonuçta yarış sırasında yalnızca bir sonraki 5K tabelasına odaklanırsınız; geriye kalan tempo matematiği tamamen arka planda çözülür.',
        ],
      },
      en: {
        title: 'Negative Split Math Inside My Running Assistant',
        date: 'Oct 28, 2026',
        excerpt:
          'How pacing the opening half 1.8% slower than goal pace protects your legs and mental clarity through the final 10K.',
        content: [
          'Most runners start race morning fueled by corral adrenaline, running a few seconds per kilometer faster than goal pace. Thirty seconds banked in the first 10K often cost several minutes past kilometer 32.',
          'I built the pace planner inside My Running Assistant to prevent that trap. Given your target finish time, it calculates 5K checkpoints that start slightly conservative and leave room for a controlled negative split.',
          'On race day you only focus on hitting the next 5K marker—the pace math stays simple and calm.',
        ],
      },
    },
  },
];
