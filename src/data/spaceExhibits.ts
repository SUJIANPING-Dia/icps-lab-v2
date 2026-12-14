export const exhibitZones = {
  rehab: { zh: "耳科影像與復健", en: "Ear imaging and rehabilitation" },
  care: { zh: "照護情境", en: "Care settings" },
  training: { zh: "器械訓練與健康促進", en: "Instrument training and health promotion" },
} as const;

type Exhibit = {
  id: number;
  code: string;
  zone: keyof typeof exhibitZones;
  // The supplied visitor plan has the entrance at the bottom. Model +x is plan left, +z is plan up.
  position: [number, number, number];
  // Visitor stops on the supplied route plan can differ from the physical device positions.
  planXZ?: [number, number];
  planAnchor?: "farBed";
  facing: number;
  anchor: "woodCabinet" | "nearBed" | "farBed" | "counter" | null;
  figureCaption: { zh: string; en: string };
  zh: { title: string; description: string };
  en: { title: string; description: string };
};

const works: Exhibit[] = [
  {
    id: 1, code: "iEar", zone: "rehab", position: [-2.50, 1.58, 0.33], planXZ: [-3.15, -1.41], facing: Math.PI, anchor: "woodCabinet",
    figureCaption: { zh: "耳鏡影像辨識使用的運算裝置", en: "Computing device for otoscopic image recognition" },
    zh: { title: "耳鏡影像與耳膜病灶辨識", description: "這是配置圖上的 iEarᴸᴹ 耳科展示站。展出的 iEar 研究用方框標出耳鏡影像中的病灶位置，再以分割遮罩描繪病灶輪廓。" },
    en: { title: "Finding lesions in eardrum images", description: "The floor plan labels this ear imaging station iEarᴸᴹ. The iEar poster shows how researchers use bounding boxes to locate lesions in otoscopic images and segmentation masks to trace their outlines." },
  },
  {
    id: 2, code: "TonView", zone: "rehab", position: [-1.78, 1.54, 0.33], planXZ: [-2.43, .33], facing: Math.PI, anchor: "woodCabinet",
    figureCaption: { zh: "舌部動作測試中的相機與座位配置", en: "Camera and seating arrangement for the tongue movement test" },
    zh: { title: "舌肌復健互動遊戲", description: "鏡頭追蹤嘴部與舌尖的位置。參與者可以伸舌，或向上、下、左、右移動舌尖，在遊戲畫面看到即時回饋。" },
    en: { title: "Interactive tongue exercises", description: "A camera tracks the mouth and tongue tip. Participants extend their tongue or move it up, down, left or right to get immediate feedback in a game." },
  },
  {
    id: 3, code: "SmartPTR", zone: "care", position: [-2.25, 1.46, 1.88], facing: Math.PI / 2, anchor: "nearBed",
    figureCaption: { zh: "護膝感測器、攝影機與膝反射叩擊裝置示意", en: "Diagram of the knee sleeve sensor, camera and reflex tapping device" },
    zh: { title: "膝反射量測與評估", description: "護膝上的感測器記錄敲擊與反射時間，攝影機同步追蹤下肢動作。兩組資料一起呈現反應時間、膝關節角度與角速度。" },
    en: { title: "Measuring the knee reflex", description: "A sensor-equipped knee sleeve records the tap and the reflex while a camera tracks leg movement. Together the readings show response time, joint angle and angular velocity." },
  },
  {
    id: 4, code: "ToFCare", zone: "care", position: [-2.25, 1.46, 4.24], planAnchor: "farBed", facing: Math.PI / 2, anchor: null,
    figureCaption: { zh: "床邊深度影像與人體關節點", en: "Bedside depth image with body keypoints" },
    zh: { title: "翻身與拍背照護監測", description: "床邊的飛時測距（ToF）感測器記錄深度。系統追蹤人體關節點，從連續動作辨識翻身與拍背，並記錄拍背持續的時間。" },
    en: { title: "Monitoring turning and back percussion", description: "A bedside time-of-flight sensor records depth. The system tracks body keypoints over time to recognize turning and back percussion and to measure how long percussion lasts." },
  },
  {
    id: 5, code: "PsychiView", zone: "care", position: [1.82, 1.48, 3.53], facing: Math.PI, anchor: null,
    figureCaption: { zh: "熱影像姿態模型的資料分組與訓練流程", en: "Data splits and training stages for the thermal pose model" },
    zh: { title: "兼顧隱私的自傷行為辨識", description: "研究以低解析度熱影像追蹤人體姿勢，並分析異常聲音，探索如何在精神照護空間辨識需要照護人員關注的事件。" },
    en: { title: "Privacy-preserving self-harm monitoring", description: "The project tracks posture in low-resolution thermal images and analyzes unusual sounds to study how staff might identify events that need attention in psychiatric care." },
  },
  {
    id: 6, code: "iSLM", zone: "training", position: [1.26, 1.59, 0], facing: -Math.PI / 2, anchor: "counter",
    figureCaption: { zh: "學習模式顯示手術器械的名稱與用途", en: "Learning mode showing a surgical instrument's name and use" },
    zh: { title: "手術器械辨識與教育訓練", description: "將器械放在攝影機下，系統會顯示名稱與說明。學習者可接著觀看操作影片，再用測驗練習辨認器械。" },
    en: { title: "Learning to identify surgical instruments", description: "Place an instrument under the camera to see its name and description. Learners can watch a handling video and then test their recognition skills with a quiz." },
  },
  {
    id: 7, code: "iOP", zone: "training", position: [1.26, 1.59, -1.20], facing: -Math.PI / 2, anchor: "counter",
    figureCaption: { zh: "手術器械台與攝影範圍示意", en: "Diagram of the instrument table and the camera's field of view" },
    zh: { title: "手術器械辨識與盤點", description: "攝影機拍下整組器械。兩個辨識模型分別學習完整與局部外觀，協助辨認器械種類並清點數量。" },
    en: { title: "Recognizing and counting surgical instruments", description: "A camera captures an instrument set. Two models trained on full and partial views identify instrument types and help staff count the set." },
  },
  {
    id: 8, code: "iMirror", zone: "training", position: [2.99, 1.48, -3.43], facing: -Math.PI / 2, anchor: null,
    figureCaption: { zh: "步行時的腳步與追蹤到的關節點", en: "Foot placement and tracked joints during walking" },
    zh: {
      title: "步態分析與體適能智慧魔鏡",
      description: "在 iMirror 前走幾步，鏡面就會顯示步長與步速。選擇體適能模式後，魔鏡會引導你完成七項體適能測試，追蹤關節動作並即時顯示結果。\n\n計次｜手臂屈舉、30 秒坐站、2 分鐘原地踏步\n測量距離｜椅上坐姿體前彎、抓背測試\n計時｜單腳站立、8 英呎起身繞行",
    },
    en: {
      title: "Smart mirror for gait and fitness assessment",
      description: "Walk in front of iMirror to see your step length and walking speed. In fitness mode, the mirror guides you through seven fitness tests, tracks your movements and shows your results in real time.\n\nRepetitions · Arm curl, 30-second chair stand and 2-minute step test\nDistance · Chair sit-and-reach and back scratch\nTime · Single-leg stand and 8-foot up-and-go",
    },
  },
];

export const spaceExhibits = works.map(({ figureCaption, ...work }) => {
  const media = "/images/space-3d/" + work.code.toLowerCase();
  return {
    ...work, poster: media + ".webp", thumbnail: media + "-thumb.webp", figure: media + "-figure.webp",
    zh: { ...work.zh, figureCaption: figureCaption.zh },
    en: { ...work.en, figureCaption: figureCaption.en },
  };
});
