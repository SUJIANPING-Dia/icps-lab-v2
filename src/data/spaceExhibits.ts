export const exhibitZones = {
  entry: { zh: "入口展示區", en: "Entrance" },
  central: { zh: "中央展示區", en: "Central gallery" },
  rear: { zh: "後方展示區", en: "Rear gallery" },
} as const;

// The positions use the room model's world coordinates: x, y (height), z.
export const spaceExhibits = [
  {
    id: 1,
    zone: "entry",
    position: [-3.08, 1.40, -2.92],
    zh: { title: "展間互動導覽", description: "以觸控介面示範如何查找展品，以及沿著室內地圖找到對應的展示位置。" },
    en: { title: "Interactive gallery guide", description: "A touchscreen example for finding exhibits and locating them on the room map." },
  },
  {
    id: 2,
    zone: "entry",
    position: [-0.41, 1.45, -2.82],
    zh: { title: "邊緣 AI 影像辨識", description: "用模擬影像展示小型裝置如何在現場判讀畫面，並即時顯示辨識結果。" },
    en: { title: "Edge AI image recognition", description: "Sample images illustrate how a compact device can classify images locally and display results." },
  },
  {
    id: 3,
    zone: "entry",
    position: [2.52, 1.38, -4.12],
    zh: { title: "低解析度熱感測", description: "以簡化熱影像展示溫度分布，並比較不同解析度下可觀察到的輪廓。" },
    en: { title: "Low-resolution thermal sensing", description: "Simplified thermal images show temperature patterns and the outlines visible at different resolutions." },
  },
  {
    id: 4,
    zone: "central",
    position: [2.92, 1.44, -1.86],
    zh: { title: "床邊動作感測", description: "用範例事件展示翻身、坐起與離床等動作如何在感測時間軸上呈現。" },
    en: { title: "Bedside motion sensing", description: "Example events show how turning, sitting up, and leaving a bed can appear on a sensing timeline." },
  },
  {
    id: 5,
    zone: "central",
    position: [0.55, 1.35, -0.57],
    zh: { title: "步態分析", description: "用一組模擬步行紀錄，展示步頻、步幅及左右腳接觸地面的時序。" },
    en: { title: "Gait analysis", description: "Sample walking records illustrate cadence, stride length, and foot contact timing." },
  },
  {
    id: 6,
    zone: "central",
    position: [-3.05, 1.53, -0.58],
    zh: { title: "穿戴式姿態感測", description: "示範穿戴感測器如何讀取方向變化，並把動作軌跡呈現在畫面上。" },
    en: { title: "Wearable motion sensing", description: "A wearable sensor example shows orientation changes and visualizes the motion path." },
  },
  {
    id: 7,
    zone: "central",
    position: [2.93, 1.44, 0.22],
    zh: { title: "製造外觀檢測", description: "以工件示意圖展示如何標出表面異常，並整理成便於複核的檢測畫面。" },
    en: { title: "Visual inspection for manufacturing", description: "Part diagrams show how surface anomalies can be marked for review." },
  },
  {
    id: 8,
    zone: "rear",
    position: [-3.20, 1.53, 2.56],
    zh: { title: "環境監測節點", description: "用模擬資料呈現多個感測節點量測溫度、濕度和光照的結果。" },
    en: { title: "Environmental monitoring node", description: "Simulated readings show how multiple sensor nodes measure temperature, humidity, and light." },
  },
  {
    id: 9,
    zone: "rear",
    position: [-0.92, 1.40, 2.30],
    zh: { title: "智慧灌溉示範", description: "以土壤濕度與灌溉紀錄示範如何觀察水分變化，並顯示灌溉提示。" },
    en: { title: "Smart irrigation demo", description: "Soil moisture and irrigation records show how moisture trends can inform irrigation prompts." },
  },
  {
    id: 10,
    zone: "rear",
    position: [-1.25, 1.50, 4.65],
    zh: { title: "感測資料儀表板", description: "把模擬感測讀值整理成趨勢圖，方便比較不同時間與區域的變化。" },
    en: { title: "Sensor data dashboard", description: "Trend charts let visitors compare simulated sensor readings across times and locations." },
  },
] as const;
