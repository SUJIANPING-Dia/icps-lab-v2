export const videoCategories = [
  { id: "projects", zh: "作品介紹", en: "Projects" },
  { id: "tours", zh: "實驗室導覽", en: "Lab tours" },
  { id: "media", zh: "媒體報導", en: "Media coverage" },
  { id: "events", zh: "展會與合作", en: "Events & partnerships" },
] as const;

export type VideoItem = {
  title: string;
  titleEn: string;
  youtubeId: string;
  category: (typeof videoCategories)[number]["id"];
};

export const labIntroFilm = {
  title: "走進高科大 iCPS Lab｜實驗室介紹",
  titleEn: "Inside iCPS Lab at NKUST",
  youtubeId: "KxdCegvZz4I",
  category: "tours",
  duration: "4:42",
  get poster() {
    return `https://i.ytimg.com/vi/${this.youtubeId}/maxres3.jpg`;
  },
} as const;

export const videos: VideoItem[] = [
  labIntroFilm,
  {
    title: "60 秒認識高科大 iCPS Lab｜邊緣 AI、多模態視覺與 AI 代理",
    titleEn: "iCPS Lab at NKUST in 60 Seconds | Edge AI, Multimodal Vision & AI Agents",
    youtubeId: "2nLo-pJ7nXM",
    category: "tours",
  },
  {
    title: "ToF-POSE｜飛時測距人體姿態估測與動作辨識",
    titleEn: "ToF-POSE | Pose Estimation and Activity Recognition with Depth Images",
    youtubeId: "4XfjdgLPAg4",
    category: "projects",
  },
  {
    title: "KneeEye｜結合感測護膝與 AI 姿態追蹤量測膝反射",
    titleEn: "KneeEye | Measuring Knee Reflexes with a Sensing Sleeve and AI",
    youtubeId: "ASAuWOyEWuE",
    category: "projects",
  },
  {
    title: "iNoodle｜乾麵包裝產線的 AI 調味包檢測",
    titleEn: "iNoodle | AI Inspection of Seasoning Packets on a Noodle Packaging Line",
    youtubeId: "X-K6uwmB27w",
    category: "projects",
  },
  {
    title: "iEar｜AI 耳膜病灶定位與輪廓辨識",
    titleEn: "iEar | Locating and Outlining Eardrum Lesions with AI",
    youtubeId: "utH6ritRJSU",
    category: "projects",
  },
  {
    title: "AOI+｜以邊緣 AI 檢測 CPU 插槽周圍的電容",
    titleEn: "AOI+ | Edge AI Inspection of Capacitors Around a CPU Socket",
    youtubeId: "91V_uc8Wfyo",
    category: "projects",
  },
  {
    title: "SDView｜以 AI 與結構相似度檢測 SD 卡印刷瑕疵",
    titleEn: "SDView | Detecting SD Card Printing Defects with AI and Structural Similarity",
    youtubeId: "EFXvO5sh10A",
    category: "projects",
  },
  {
    title: "走進智慧醫療的未來｜高科大電子工程系 iCPS Lab 展示空間導覽（中文版）｜4K",
    titleEn: "Inside Smart Healthcare | NKUST iCPS Lab Exhibition Tour (Chinese) | 4K",
    youtubeId: "tPQKJpEXk58",
    category: "tours",
  },
  {
    title: "走進智慧醫療的未來｜高科大電子工程系 iCPS Lab 展示空間導覽（英文版）｜4K",
    titleEn: "Inside Smart Healthcare | NKUST iCPS Lab Exhibition Tour (English) | 4K",
    youtubeId: "xZinRSi2i7A",
    category: "tours",
  },
  {
    title: "iMirror 步態分析+體適能偵測 Demo",
    titleEn: "iMirror Gait Analysis + Physical Fitness Detection Demo",
    youtubeId: "7-TLPOKCebc",
    category: "projects",
  },
  {
    title: "AI會統治人類嗎？來TIE提早看未來科技【劉沛 VLOG】",
    titleEn: "Will AI Rule Humanity? Get an Early Look at Future Tech at TIE | Liu Pei Vlog",
    youtubeId: "zmEHOqSvDPE",
    category: "media",
  },
  {
    title: "2026 未來科技 - 技術發表GaitMirror",
    titleEn: "Future Tech 2026: GaitMirror Technology Presentation",
    youtubeId: "G5AQFzzx2No",
    category: "events",
  },
  {
    title: "三立新聞報導｜2026 台灣國際醫療暨健康照護展 iCPS Lab AI 外科手術器械識別技術",
    titleEn: "Sanlih News: iCPS Lab AI Surgical Instrument Recognition at Medical Taiwan 2026",
    youtubeId: "ou1L5Okv2eA",
    category: "media",
  },
  {
    title: "2026醫學教育國際研討會 | 高雄醫學大學 | iCps Lab",
    titleEn: "2026 International Conference on Medical Education | Kaohsiung Medical University | iCPS Lab",
    youtubeId: "CWx9cUO4ym0",
    category: "events",
  },
  {
    title: "非凡新聞｜AI 眼鏡化身電子導盲犬，協助視障者辨識障礙物",
    titleEn: "USTV News: AI Glasses Help People with Visual Impairments Identify Obstacles",
    youtubeId: "FYVEmAv1t38",
    category: "media",
  },
  {
    title: "華電聯網產學合作成果｜高科電子系張萬榮老師",
    titleEn: "華電聯網 Industry–Academia Collaboration | NKUST Prof. Wan-Jung Chang",
    youtubeId: "x6QEfvkknOM",
    category: "events",
  },
  {
    title: "ToFEye：應用於浴廁環境之人工智慧飛時測距異常姿態辨識系統",
    titleEn: "ToFEye: AI Time-of-Flight Abnormal Posture Recognition for Bathroom Environments",
    youtubeId: "1LYw3fPlm5s",
    category: "projects",
  },
];
