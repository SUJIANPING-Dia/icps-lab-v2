import { load } from "cheerio";

export type NewsItem = {
  isPinned?: boolean;
  slug: string;
  date: string;
  tag: string;
  tagTheme: string;
  title: string;
  img: string;
  imgAlt: string;
  imgAltEn?: string;
  hideCoverCaption?: boolean;
  content: string;
  contentEn?: string;
};

export const englishNewsTitles: Record<string, string> = {
  "2026-national-innovation-award-ai-ar": "Our Lab Wins the 23rd National Innovation Award for the AI-AR Smart Neurotology System Developed with YunTech and Kaohsiung Chang Gung Memorial Hospital",
  "2026-scholarly-index-wan-jung-chang": "Our Lab Advisor Prof. Wan-Jung Chang Named a 2026 Scholarly Index World Top 5% Scholar, Ranks 659th Worldwide in Context-Aware Activity Recognition",
  "2026-itri-smart-healthcare-base-visit": "ITRI Visits Our Lab's Smart Healthcare Demonstration Site",
  "2026-kaohsiung-smart-healthcare-showcase": "Our Lab Hosts Its First Smart Healthcare Showcase at Kaohsiung Industrial High School",
  "2026-vtca-best-presentation-awards": "Our Lab Presents 12 Papers and Wins Four Best Presentation Awards at VTCA 2026",
  "2026-nkust-flexible-salary-awards-wan-jung-chang": "Prof. Wan-Jung Chang Wins NKUST Flexible Salary Awards in All Four Categories",
  "2026-nkust-electronics-senior-project-awards": "Six Lab Projects Win Awards, Including Two First Places, at NKUST Electronics Senior Project Competition",
  "2026-inoodle-ai-manufacturing-first-place": "iNoodle Wins First Place and Most Popular Award at AI Manufacturing 2026",
  "2026-inoodle-tainan-sbir-award": "Miin Jiang Earns Tainan SBIR Recognition and Showcases iNoodle",
  "2026-innoserve-awards-two-winning-projects": "Two iCPS Lab Smart Healthcare Projects Win Second Place in Information Applications and an Honorable Mention in Industry-Academia Collaboration at the 2026 InnoServe Awards",
  "2026-ieee-gcce-iear-excellent-demo-silver-prize": "iCPS Lab iEar Research Wins Silver Prize in the Excellent Demo Awards at IEEE GCCE 2026",
  "2026-stanford-worlds-top-2-percent-scientists-wan-jung-chang": "Prof. Wan-Jung Chang Selected for the World's Top 2% Scientists List for the Third Consecutive Year",
  "2026-compassion-technology-iearlm-third-place": "iCPS Lab's \"iEarLM Smart Ear Diagnosis Platform\" Wins Third Place at the 10th National Compassion Technology Innovation Competition in 2026",
  "2026-taiwan-innotech-expo-future-tech-imirror": "iCPS Lab Invited to Taiwan Innotech Expo 2026, Showcasing Industry-Academia Collaboration in AI-Powered Smart Health",
  "2026-gpm-ai-automation-exhibition": "iCPS Lab Award-Winning AI Automation Project Showcased at Taipei Automation 2026",
  "2026-isocip-contest-two-honorable-mentions": "iCPS Lab Student Teams Receive Two Honorable Mentions at the 2026 Interdisciplinary SoC Contest",
  "2026-master-defense-hsu-lai": "iCPS Lab Students Hsu Ting-Hsuan and Lai Ying-Kuan Complete Master's Thesis Defenses",
  "2026-asia-biotech-iearlm-exhibition": "iCPS Lab Showcases iEarLM at Bio Asia-Taiwan 2026",
  "2026-ai-automation-equipment-award-second-place": "iCPS Lab Team Wins Second Place at the 15th National AI Automation Equipment Creation Award",
  "2026-nstc-t2-pose-three-year-project": "Prof. Wan-Jung Chang Receives Three-Year NSTC Grant for T²-Pose Near-Bed Care Sensing System",
  "2026-consumer-electronics-contribution-award": "Prof. Wan-Jung Chang Receives Outstanding Contribution Award from Taiwan Consumer Electronics Society (TCES)",
  "2026-nstc-undergrad-project-tsai-yiming": "iCPS Lab Undergraduate Student Yi-Ming Tsai Receives NSTC Student Research Grant",
  "2026-medical-taiwan-ai-surgical-instrument-recognition": "iCPS Lab Showcases AI Surgical Instrument Recognition at Medical Taiwan 2026",
  "2026-international-nursing-summit-indonesia": "Prof. Wan-Jung Chang Joins International Nursing Summit 2026 in Bandung, Indonesia",
  "2026-icme-ai-surgical-instrument-award": "iCPS Lab Receives Excellent Poster Submission Recognition at ICME 2026",
  "2026-itaoi-honorable-mention": "iCPS Lab Receives Honorable Mention at ITAOI 2026",
  "2026-neihu-vocational-school-visit": "Neihu Vocational School Visits iCPS Lab",
  "2026-atlife-expo-ai-care": "AI Care Technologies Showcased at the 2026 ATLife Expo",
  "2026-student-project-competition-second-place": "Student Project Team Wins Second Place in National Competition",
  "2026-ustv-ai-smart-glasses-report": "USTV Features iCPS Lab AI Smart Glasses Research",
  "2026-ustv-ar-glasses-tof-interview": "USTV Interview on AR Glasses and ToF Applications",
  "2026-student-project-competition-finalist": "Student Project Team Selected as National Competition Finalist",
  "2026-japan-patent-tongue-rehabilitation": "Japan Patent Granted for Tongue Rehabilitation Game Platform",
  "2026-icct-pacific-papers": "iCPS Lab Presents Papers at ICCT-Pacific 2026",
  "2026-dsp-competition-celebration": "DSP Competition Celebration",
  "2026-website-launch": "iCPS Lab Website Launch",
  "2026-master-student-recruitment": "Master's Student Recruitment Announcement",
};
export const getEnglishNewsTag = (slug: string) => {
  if (slug === "2026-national-innovation-award-ai-ar") return "Award";
  if (slug === "2026-scholarly-index-wan-jung-chang") return "Academic Honor";
  if (slug === "2026-itri-smart-healthcare-base-visit") return "Visit";
  if (slug === "2026-kaohsiung-smart-healthcare-showcase") return "Visit";
  if (slug === "2026-vtca-best-presentation-awards") return "Award";
  if (slug === "2026-nkust-flexible-salary-awards-wan-jung-chang") return "Award";
  if (slug === "2026-nkust-electronics-senior-project-awards") return "Competition";
  if (slug === "2026-inoodle-ai-manufacturing-first-place") return "Competition";
  if (slug === "2026-inoodle-tainan-sbir-award") return "Industry Partnership";
  if (slug === "2026-innoserve-awards-two-winning-projects") return "Competition";
  if (slug === "2026-ieee-gcce-iear-excellent-demo-silver-prize") return "Award";
  if (slug.includes("worlds-top-2-percent-scientists")) return "Academic Honor";
  if (slug.includes("compassion-technology")) return "Competition";
  if (slug.includes("taiwan-innotech-expo")) return "Exhibition";
  if (slug.includes("gpm-ai-automation")) return "Exhibition";
  if (slug.includes("isocip")) return "Competition";
  if (slug.includes("master-defense")) return "Academic";
  if (slug.includes("asia-biotech")) return "Exhibition";
  if (slug.includes("ai-automation-equipment-award")) return "Competition";
  if (slug.includes("nstc-t2-pose")) return "Research Grant";
  if (slug.includes("contribution-award")) return "Award";
  if (slug.includes("nstc-undergrad-project")) return "Student Honor";
  if (slug.includes("medical-taiwan")) return "Exhibition";
  if (slug.includes("nursing-summit")) return "International";
  if (slug.includes("icme") || slug.includes("itaoi")) return "Award";
  if (slug.includes("neihu")) return "Visit";
  if (slug.includes("atlife")) return "Exhibition";
  if (slug.includes("competition") || slug.includes("dsp")) return "Competition";
  if (slug.includes("ustv")) return "Media";
  if (slug.includes("patent")) return "Patent";
  if (slug.includes("icct")) return "Publication";
  return "Announcement";
};

/** Pinned announcements come first; dates use the source's YYYY.MM.DD format. */
export const sortNews = (items: readonly NewsItem[]): NewsItem[] => [...items].sort((a, b) =>
  Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned)) || b.date.localeCompare(a.date)
);

/** Prepare trusted local article HTML without contacting a video provider during render. */
export const prepareNewsContent = (content: string, lang: "zh" | "en", fallbackTitle: string): string => {
  const $ = load(content, null, false);
  $("img").attr("loading", "lazy").attr("decoding", "async");
  $("iframe").each((_, element) => {
    const frame = $(element);
    const source = frame.attr("src");
    if (!source) return;
    let url: URL;
    try { url = new URL(source); } catch { return; }
    if (!["www.youtube.com", "youtube.com", "www.youtube-nocookie.com"].includes(url.hostname)) {
      frame.attr("loading", "lazy");
      return;
    }
    const videoId = url.pathname.match(/^\/embed\/([A-Za-z0-9_-]{11})$/)?.[1];
    if (!videoId) return;
    const originalTitle = frame.attr("title");
    const title = originalTitle && originalTitle !== "YouTube video player" ? originalTitle : fallbackTitle;
    const label = lang === "en" ? "Play video" : "播放影片";
    const frameClass = frame.attr("class") || "w-full aspect-video";
    const positionClass = frameClass.split(/\s+/).includes("absolute") ? "" : "relative";
    const trigger = $("<a></a>").attr({
      href: `https://www.youtube.com/watch?v=${videoId}`,
      class: `${frameClass} ${positionClass} overflow-hidden flex items-center justify-center bg-slate-950 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600`,
      "aria-label": `${label}: ${title}`,
      "data-video-trigger": "",
      "data-video-src": source,
      "data-video-title": title,
      "data-video-class": frameClass,
    });
    const describedBy = frame.attr("aria-describedby");
    if (describedBy) trigger.attr("aria-describedby", describedBy);
    trigger.append($("<img>").attr({
      src: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`, alt: "", loading: "lazy", decoding: "async",
      class: "absolute inset-0 w-full h-full object-cover opacity-60",
    }));
    trigger.append($("<span></span>").attr("class", "relative z-10 rounded-full bg-slate-950/90 px-5 py-3 text-sm font-bold text-center").text(`▶ ${label}`));
    frame.replaceWith(trigger);
  });
  return $.html();
};

export const newsData: NewsItem[] = [
  {
    slug: "2026-national-innovation-award-ai-ar",
    date: "2026.12.29",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室與雲科大、高雄長庚攜手研發「AI-AR 智慧神經耳科系統」，榮獲第 23 屆國家新創獎",
    img: "/images/2026-national-innovation-award-ai-ar.jpg",
    imgAlt: "研究團隊於第 23 屆國家新創獎頒獎典禮現場合影。",
    imgAltEn: "The research team poses for a group photo at the 23rd National Innovation Award ceremony.",
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">本實驗室指導教授張萬榮教授與國立雲林科技大學陳銘哲教授、高雄長庚紀念醫院吳靖農醫師共同研發的「AI-AR 智慧神經耳科系統」，榮獲第 23 屆國家新創獎。頒獎典禮於 2026 年 12 月 29 日在台北漢來大飯店舉行。這是張萬榮教授與陳銘哲教授自 2021 年以來，第四度以共同研發的成果獲得國家新創獎。</p>
      <p class="mb-6 text-slate-700 text-justify">這次獲獎的研究聚焦於眩暈患者的臨床評估。團隊將人工智慧（AI）、擴增實境（AR）與眼球追蹤技術整合至佐臻股份有限公司的智慧眼鏡，讓醫師在檢查過程中能透過眼鏡取得患者的眼球運動資訊，作為評估眩暈症狀與輔助診斷的參考。</p>
      <p class="mb-6 text-slate-700 text-justify">回顧兩位教授的合作歷程，從任教於南臺科技大學時期便攜手投入研究。2021 年，兩人以「人工智慧義肢手臂」及「智慧防跌照明暨警示系統」兩項作品獲獎；2023 年，再以「智能膳魔師－數位恆溫腹膜透析液監控裝置」獲得肯定。如今兩人分別任教於高科大與雲科大，仍持續帶領學生共同研發，今年更將合作範圍拓展至神經耳科，累積四項獲獎成果。</p>
      <p class="mb-6 text-slate-700 text-justify">張萬榮教授特別感謝一路合作的醫療團隊、教授與實驗室同學。對團隊而言，最令人振奮的，是有機會把實驗室裡的研究想法帶到醫療現場，與第一線醫師一起探討，如何讓技術真正幫上臨床照護的忙。</p>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">The AI-AR Smart Neurotology System won the 23rd National Innovation Award. Our lab advisor, Prof. Wan-Jung Chang, developed the system with Prof. Ming-Che Chen of National Yunlin University of Science and Technology and Dr. Ching-Nung Wu of Kaohsiung Chang Gung Memorial Hospital. The award ceremony took place at the Grand HiLai Taipei on December 29, 2026. This is the fourth National Innovation Award that Prof. Chang and Prof. Chen have received for their joint research since 2021.</p>
      <p class="mb-6 text-slate-700 text-justify">The award-winning research focuses on the clinical assessment of patients with vertigo. The team integrated artificial intelligence (AI), augmented reality (AR), and eye tracking into smart glasses made by Jorjin Technologies. During an examination, physicians can use the glasses to obtain data on a patient's eye movements to help assess vertigo symptoms and guide diagnosis.</p>
      <p class="mb-6 text-slate-700 text-justify">The two professors began collaborating when they both taught at Southern Taiwan University of Science and Technology. In 2021, they won awards for two projects: “AI Prosthetic Arm” and “Smart Fall Prevention Lighting and Alert System.” In 2023, they received another award for “Smart Thermos: A Digital Device for Monitoring Peritoneal Dialysis Fluid at a Constant Temperature.” Prof. Chang now teaches at National Kaohsiung University of Science and Technology and Prof. Chen at National Yunlin University of Science and Technology. They continue to lead joint research projects with their students. This year, they expanded their collaboration into neurotology, bringing their total to four award-winning projects.</p>
      <p class="mb-6 text-slate-700 text-justify">Prof. Chang expressed special thanks to the medical team, faculty members, and lab students who have worked with him over the years. For the team, the most exciting part is the chance to bring ideas from the lab into the clinic and explore with frontline physicians how the technology can help them care for patients.</p>
    `,
  },
  {
    slug: "2026-scholarly-index-wan-jung-chang",
    date: "2026.12.27",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室指導教授張萬榮入選 2026 Scholarly Index 全球前 5% 學者，情境感知式活動辨識研究名列全球第 659 名",
    img: "/images/2026-scholarly-index-top5.png",
    imgAlt: "張萬榮教授入選 2026 年 Scholarly Index 全球前 5% 學者",
    imgAltEn: "Prof. Wan-Jung Chang named a 2026 Scholarly Index World Top 5% Scholar",
    hideCoverCaption: true,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">本實驗室指導教授張萬榮教授入選 2026 年 Scholarly Index「<strong>全球前 5% 學者</strong>」（World Top 5% Scholar），在「電腦科學與資訊科技」領域獲得國際學術肯定。這是張教授繼 2024 至 2026 年連續三年入選「全球前 2% 頂尖科學家」榜單後，再度傳來好消息。</p>
      <p class="mb-6 text-slate-700 text-justify">在「情境感知式活動辨識系統」（Context-Aware Activity Recognition Systems）研究主題方面，Scholarly Index 依據 2021 至 2025 年的研究表現進行評比。張教授名列<strong>全球第 659 名</strong>，在該主題全球前 1,000 名的臺灣學者中<strong>排名第 9</strong>。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-scholarly-index-rank659.png" alt="Scholarly Index 情境感知式活動辨識系統研究排名：張萬榮教授名列全球第 659 名" class="w-full h-auto block" loading="lazy">
      </figure>
      <p class="mb-6 text-slate-700 text-justify">張教授表示，這份榮耀屬於一路並肩努力的研究夥伴、實驗室同學，以及來自產業界、學術界、研究機構與醫療院所的合作團隊。從提出研究問題、反覆驗證想法，到將研究成果帶進實際應用場域，每一步都仰賴團隊成員投入時間與心力。他也特別感謝所有夥伴長期以來的支持與付出。</p>
      <p class="mb-6 text-slate-700 text-justify">展望 2027 年，本實驗室將持續與各領域夥伴合作，從產業與臨床照護現場的實際需求出發，讓同學有機會參與系統開發與實地驗證，並將使用者的回饋帶回實驗室，作為下一階段改進的方向。</p>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">Scholarly Index named our lab advisor, Prof. Wan-Jung Chang, a <strong>World Top 5% Scholar</strong> for 2026, recognizing his contributions to Computer Science and Information Technology. This international honor follows three consecutive years on the World's Top 2% Scientists list from 2024 to 2026.</p>
      <p class="mb-6 text-slate-700 text-justify">Scholarly Index evaluated research on Context-Aware Activity Recognition Systems based on research performance from 2021 to 2025. Prof. Chang ranked <strong>659th worldwide</strong> and <strong>9th among scholars from Taiwan</strong> who placed in the global top 1,000 in this research area.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-scholarly-index-rank659.png" alt="Scholarly Index ranks Prof. Wan-Jung Chang 659th worldwide in Context-Aware Activity Recognition Systems" class="w-full h-auto block" loading="lazy">
      </figure>
      <p class="mb-6 text-slate-700 text-justify">Prof. Chang said the honor belongs to the research partners and students who have worked alongside him, as well as collaborating teams from industry, academia, research institutes, and healthcare institutions. Every step, from framing research questions and repeatedly testing ideas to putting the results into practice, has depended on the time and effort of the entire team. He especially thanked all his partners for their longstanding support and dedication.</p>
      <p class="mb-6 text-slate-700 text-justify">In 2027, our lab will continue working with partners across disciplines, starting with practical needs in industry and clinical care. Students will have opportunities to develop systems, test them in the field, and bring user feedback back to the lab to guide the next round of improvements.</p>
    `,
  },
  {
    slug: "2026-itri-smart-healthcare-base-visit",
    date: "2026.12.21",
    tag: "交流參訪",
    tagTheme: "text-purple-800 bg-purple-50 border-purple-200",
    title: "工研院資通所參訪本實驗室智慧醫療實作基地，交流 AI 與智慧照護應用",
    img: "/images/2026-itri-visit-group.jpg",
    imgAlt: "工研院資通所參訪團與本實驗室團隊合影",
    imgAltEn: "The ITRI delegation and our lab team in a group photo",
    hideCoverCaption: true,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">2026 年 12 月 21 日，工業技術研究院（ITRI）資通所數位信任整合應用技術部團隊參訪本實驗室建置於高雄市立高雄高級工業職業學校（高雄高工）的「智慧醫療實作基地」。本實驗室透過研究簡報、系統展示與現場操作，分享近期研發成果，並與來訪團隊交流智慧醫療技術的實作與應用。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-itri-visit-briefing.jpg" alt="工研院資通所參訪團聆聽本實驗室的研究簡報" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">智慧醫療研究簡報</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">參訪期間，本實驗室介紹多模態視覺 AI 系統架構，說明影像分析與智慧感測如何結合，並展示智慧照護、復健評估與手術器械智慧辨識等研究。以手術器械辨識為例，團隊在展示台旁說明設備配置與操作方式，讓來賓了解研究原型如何從影像擷取到辨識結果呈現。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-itri-visit-demo.jpg" alt="本實驗室團隊在展示台旁向來賓解說系統操作" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">智慧醫療系統現場示範</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">對參與研發的同學而言，這次展示也是一次向外部研究團隊說明系統設計與應用構想的機會。本實驗室期待以智慧醫療實作基地為交流據點，持續與工研院探討技術驗證與合作的可能，讓研究成果更貼近醫療照護現場的需求。</p>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">On Dec 21, 2026, a team from the Industrial Technology Research Institute (ITRI) visited our lab's smart healthcare demonstration site at Kaohsiung Industrial High School. The visitors were from the department for integrated digital trust application technologies within ITRI's information and communications research unit. Through a research briefing, system demonstrations, and hands-on operation, our lab shared recent research and development results and exchanged ideas with the visitors on how to implement and apply smart healthcare technologies.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-itri-visit-briefing.jpg" alt="The ITRI delegation listening to our lab's research briefing" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Smart healthcare research briefing</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">During the visit, our lab introduced its multimodal vision AI system architecture, explained how image analysis and smart sensing work together, and showcased research on smart care, rehabilitation assessment, and AI-based surgical instrument recognition. At the demonstration station, the team used instrument recognition as an example to explain how the equipment was set up and operated, showing visitors how the research prototype captures images and displays recognition results.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-itri-visit-demo.jpg" alt="Our lab team explaining how to operate the system at the demonstration station" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Live demonstration of a smart healthcare system</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">For the students involved in the research and development, the demonstration was also an opportunity to explain the system design and possible applications to an outside research team. Our lab hopes to use the smart healthcare demonstration site as a place for continued exchange with ITRI, exploring opportunities to validate the technology and collaborate so that our research can better address the needs of healthcare practice.</p>
    `,
  },
  {
    slug: "2026-kaohsiung-smart-healthcare-showcase",
    date: "2026.12.11",
    tag: "交流參訪",
    tagTheme: "text-purple-800 bg-purple-50 border-purple-200",
    title: "本實驗室於高雄高工舉辦首場智慧醫療照護展示，接待印尼護理學者與國軍高雄總醫院來訪",
    img: "/images/2026-kihs-healthcare-visit-group.jpg",
    imgAlt: "印尼護理學者、國軍高雄總醫院醫護人員與本實驗室團隊合影",
    imgAltEn: "Indonesian nursing scholars, Kaohsiung Armed Forces General Hospital staff, and our lab team in a group photo",
    hideCoverCaption: true,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">本實驗室在高雄市立高雄高級工業職業學校（高雄高工）建置的智慧醫療照護展示場域，迎來首場展示與交流。印尼 STIKep PPNI Jawa Barat 護理學院教授一行與國軍高雄總醫院（國軍 802 醫院）的醫護人員共同來訪，透過現場示範與操作體驗，與本實驗室團隊討論智慧科技在護理教學及臨床照護上的應用。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-kihs-healthcare-visit-welcome.jpg" alt="來賓在高雄高工的展示場域聆聽介紹" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">交流開場與場域介紹</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">活動中，同學們解說並示範智慧照護、體適能評估及擴增實境（AR）醫療應用，讓來賓親自操作設備，了解各項研究成果如何對應不同的照護情境。來賓也從護理教育與第一線照護的角度分享觀察，和團隊討論如何讓系統操作更貼近實際工作流程。這些交流可作為後續改進系統與規劃展示的參考。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-kihs-healthcare-bedside-demo.jpg" alt="來賓在病床旁觀看智慧照護設備示範" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">床邊智慧照護設備示範</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">從場域建置、設備整合與反覆測試，到當天的解說與示範，這次活動由參與籌備的夥伴和同學共同完成。本實驗室感謝所有投入準備的成員，也感謝來賓分享實務經驗。未來將以這處展示場域為交流據點，持續邀請護理教育與臨床照護人員參與，探索跨領域研究、教學應用及臺印尼合作的機會。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-kihs-healthcare-delegation-banners.jpg" alt="來賓與本實驗室團隊持布條合影" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">參訪團與本實驗室團隊持布條合影</figcaption>
      </figure>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">Our lab held its first showcase and exchange at the smart healthcare demonstration site it established at Kaohsiung Industrial High School. Nursing faculty from Indonesia's STIKep PPNI Jawa Barat and healthcare staff from Kaohsiung Armed Forces General Hospital (802 Hospital) visited together. Through live demonstrations and hands-on use of the equipment, they discussed with our team how smart technologies could be used in nursing education and clinical care.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-kihs-healthcare-visit-welcome.jpg" alt="Visitors listening to an introduction at the demonstration site at Kaohsiung Industrial High School" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Welcome and introduction to the demonstration site</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">Students explained and demonstrated smart care tools, fitness assessment, and medical uses of augmented reality (AR). Visitors tried the equipment themselves to see how the research could apply to different care settings. They shared observations from nursing education and frontline care, and discussed with the team how to make the systems fit everyday workflows more closely. These conversations can guide future system improvements and demonstrations.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-kihs-healthcare-bedside-demo.jpg" alt="Visitors watching a demonstration of smart care equipment beside a hospital bed" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Bedside demonstration of smart care equipment</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">The partners and students who helped organize the event worked together to set up the site, integrate and repeatedly test the equipment, and lead the explanations and demonstrations. Our lab thanks everyone who helped prepare for the event and the visitors who shared their practical experience. We will continue to invite nursing educators and clinical care staff to the site to exchange ideas and explore opportunities for interdisciplinary research, teaching applications, and collaboration between Taiwan and Indonesia.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/2026-kihs-healthcare-delegation-banners.jpg" alt="Visitors and our lab team posing with banners" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Visiting delegation and lab team with banners</figcaption>
      </figure>
    `,
  },
  {
    slug: "2026-vtca-best-presentation-awards",
    date: "2026.11.27",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室赴日本宮崎參加 VTCA 2026，發表 12 篇論文、獲 4 項最佳發表獎",
    img: "/images/vtca-2026-awards-team.png",
    imgAlt: "本實驗室團隊於 VTCA 2026 手持獎狀合影",
    imgAltEn: "Our lab team with award certificates at VTCA 2026",
    hideCoverCaption: true,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">2026 年 11 月 25 至 27 日，本實驗室指導教授張萬榮教授率領 14 位同學赴日本宮崎，參加於宮崎大學 Hinata Campus 舉行的第八屆智慧車輛技術、交通、通訊與應用國際研討會（VTCA 2026）。<strong>本實驗室共發表 12 篇論文，其中 4 篇獲頒最佳發表獎（Best Presentation Award）。</strong></p>
      <p class="mb-6 text-slate-700 text-justify">為了讓更多同學有機會親自參與國際學術交流，<strong>本實驗室此次補助多位同學赴日參會。</strong>對同學而言，研討會除了是分享研究成果的場合，也是練習把技術說清楚的機會。面對不同研究背景的聽眾，報告人需要說明研究解決了什麼問題、為何採用這樣的方法，以及如何驗證結果。現場的提問與其他團隊的報告，也能為後續研究帶來新的想法。</p>
      <p class="mb-6 text-slate-700 text-justify">四篇獲獎論文各自回應不同的應用需求，從兼顧隱私的翻身與拍背照護監測、不同開合狀態的手術器械辨識，到乳牛咀嚼與反芻監測，以及主機板電容缺陷檢測。</p>
      <h2 class="mb-2 text-lg font-bold text-slate-800">獲獎論文與報告人</h2>
      <ul class="mb-6 list-disc space-y-1 pl-6 text-slate-700">
        <li><strong>李家馨</strong>｜ToFCare: A Privacy-Preserving ToF-Based System for Turning-Over and Back-Percussion Monitoring</li>
        <li><strong>鍾詩威</strong>｜Multi-State Surgical Instrument Recognition Using YOLOv11 Under Articulation-Induced Geometric Variations</li>
        <li><strong>施為元</strong>｜iCattle: A Facial Keypoint-Based Vision System for Chewing and Rumination Monitoring in Dairy Cattle</li>
        <li><strong>楊宗翰</strong>｜iCapa: A Task-Decoupled Dual-Stage Lightweight System for SMD Capacitor Defect Detection on High-Resolution Motherboards</li>
      </ul>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/vtca-2026-session-team.png" alt="VTCA 2026 論文發表場次的團體照" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">論文發表場次合影</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">張萬榮教授表示，這趟行程最讓他開心的，是看見同學從行前反覆練習，到站上國際研討會的舞臺，能夠有條理地分享研究、回應現場提問。每一場簡報的背後，都是團隊長時間投入研究、反覆測試與一起準備的成果。本實驗室恭喜四位獲獎同學，也肯定所有參與研究與發表的同學。</p>
      <p class="mb-6 text-slate-700 text-justify">本實驗室將持續提供同學參與研究、練習發表與對外交流的機會，並依研究進度及會議安排，支持同學投稿與參會。<strong>歡迎對人工智慧、智慧感測或系統實作有興趣的同學加入本實驗室。</strong>從參與專題、動手做出原型，到把研究成果寫成論文，同學都能逐步累積經驗，也有機會把自己的研究帶到國際研討會，與不同領域的研究者交流。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/vtca-2026-miyazaki-visit.png" alt="宮崎參訪行程的團體照" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">宮崎參訪合影</figcaption>
      </figure>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/vtca-2026-conference-event.png" alt="VTCA 2026 研討會活動的團體照" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">研討會活動合影</figcaption>
      </figure>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">From November 25 to 27, 2026, our lab advisor, Prof. Wan-Jung Chang, led 14 students to Miyazaki, Japan, to attend the 8th International Conference on Smart Vehicular Technology, Transportation, Communication and Applications (VTCA 2026), held at the University of Miyazaki's Hinata Campus. <strong>Our lab presented 12 papers, four of which received Best Presentation Awards.</strong></p>
      <p class="mb-6 text-slate-700 text-justify">To give more students a chance to take part in international academic exchange in person, <strong>our lab provided financial support for several students to attend the conference in Japan.</strong> For the students, the conference was both a place to share their findings and a chance to practice explaining their technical work clearly. Presenters speaking to audiences from different research backgrounds needed to explain what problem their work addressed, why they chose their approach, and how they validated their results. Questions from the audience and presentations by other teams could also offer new ideas for future research.</p>
      <p class="mb-6 text-slate-700 text-justify">The four award-winning papers addressed different needs: monitoring repositioning and back percussion during care while protecting privacy, recognizing surgical instruments in different states of articulation, monitoring chewing and rumination in dairy cattle, and detecting motherboard capacitor defects.</p>
      <h2 class="mb-2 text-lg font-bold text-slate-800">Award-Winning Papers and Presenters</h2>
      <ul class="mb-6 list-disc space-y-1 pl-6 text-slate-700">
        <li><strong><span lang="zh-TW">李家馨</span></strong>: ToFCare: A Privacy-Preserving ToF-Based System for Turning-Over and Back-Percussion Monitoring</li>
        <li><strong><span lang="zh-TW">鍾詩威</span></strong>: Multi-State Surgical Instrument Recognition Using YOLOv11 Under Articulation-Induced Geometric Variations</li>
        <li><strong><span lang="zh-TW">施為元</span></strong>: iCattle: A Facial Keypoint-Based Vision System for Chewing and Rumination Monitoring in Dairy Cattle</li>
        <li><strong><span lang="zh-TW">楊宗翰</span></strong>: iCapa: A Task-Decoupled Dual-Stage Lightweight System for SMD Capacitor Defect Detection on High-Resolution Motherboards</li>
      </ul>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/vtca-2026-session-team.png" alt="Group photo at a VTCA 2026 paper session" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Paper session group photo</figcaption>
      </figure>
      <p class="mb-6 text-slate-700 text-justify">Prof. Chang said the highlight of the trip was seeing the students go from repeated practice before departure to presenting their research clearly and answering audience questions at an international conference. Behind every presentation was the team's sustained research, repeated testing, and preparation together. Our lab congratulates the four award recipients and recognizes everyone who contributed to the research and presentations.</p>
      <p class="mb-6 text-slate-700 text-justify">Our lab will continue to offer students opportunities to take part in research, practice presenting, and engage with researchers outside the lab. Support for paper submissions and conference participation will depend on research progress and conference schedules. <strong>We welcome students interested in artificial intelligence, smart sensing, or building systems.</strong> From joining a project and building a prototype to writing up results as a paper, students can build experience step by step and may have the chance to present their research at an international conference and exchange ideas with researchers from other fields.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/vtca-2026-miyazaki-visit.png" alt="Group photo from the Miyazaki tour" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Miyazaki tour group photo</figcaption>
      </figure>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/vtca-2026-conference-event.png" alt="Group photo at a VTCA 2026 conference event" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Conference event group photo</figcaption>
      </figure>
    `,
  },
  {
    slug: "2026-nkust-flexible-salary-awards-wan-jung-chang",
    date: "2026.11.26",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "張萬榮教授獲高科大彈性薪資獎勵，學術、產學、教學、服務四類全數獲獎",
    img: "/images/nkust-2026-flexible-salary-awards-wan-jung-chang.png",
    imgAlt: "張萬榮教授身穿淺灰色西裝，旁列高科大彈性薪資獎勵的四個類別。",
    imgAltEn: "Prof. Wan-Jung Chang in a light gray suit beside a list of the four NKUST Flexible Salary Award categories.",
    hideCoverCaption: true,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify"><strong>本實驗室指導教授張萬榮教授</strong>榮獲國立高雄科技大學 115 年度「特殊優秀研究人才彈性薪資獎勵」，在學術類、產學類、教學類及服務類四個類別全數獲獎，肯定他過去一年在研究、產學合作、教學與服務上的投入。</p>
      <p class="mb-6 text-slate-700 text-justify">張萬榮教授感謝合作夥伴、實驗室同學，以及一路支持與協助的師長和朋友。從研究構想到實際執行，每一項成果都仰賴團隊與夥伴的共同努力。他也特別感謝本實驗室<strong>林穎琪經理</strong>協助整理與彙整成果資料，讓各項工作的累積得以完整呈現。</p>
      <p class="mb-6 text-slate-700 text-justify">本實驗室恭賀張萬榮教授獲此肯定，也將持續投入研究與教學，和合作夥伴一起推動研究成果的實際應用。</p>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify"><strong>Our lab advisor, Prof. Wan-Jung Chang,</strong> received 2026 Flexible Salary Awards for Outstanding Research Talent from National Kaohsiung University of Science and Technology (NKUST) in all four categories: academic research, industry-academia collaboration, teaching, and service. The awards recognize his work in these areas over the past year.</p>
      <p class="mb-6 text-slate-700 text-justify">Prof. Chang thanked his collaborators, lab students, and the mentors and friends who have supported him. From the initial research ideas to implementation, every result depended on the combined efforts of the team and its partners. He especially thanked <strong>lab manager <span lang="zh-TW">林穎琪</span></strong> for compiling and organizing the records so the full scope of their work could be presented.</p>
      <p class="mb-6 text-slate-700 text-justify">Our lab congratulates Prof. Chang on this recognition and will continue its research and teaching while working with partners to put research findings into practice.</p>
    `,
  },
  {
    slug: "2026-nkust-electronics-senior-project-awards",
    date: "2026.11.24",
    tag: "競賽獲獎",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室六件畢業專題全數獲獎，勇奪通訊組與資訊組雙第一",
    img: "/images/nkust-2026-senior-project-smart-ptrlm.jpg",
    imgAlt: "通訊組第一名作品 Smart PTRLM 團隊於競賽現場與膝反射評估設備合影。",
    imgAltEn: "The Smart PTRLM team, winners of first place in the Communications category, poses with its knee reflex assessment equipment at the competition.",
    content: `
      <p class="mb-6 text-slate-700 text-justify">國立高雄科技大學電子工程系於 11 月 21 日舉辦「115 學年度畢業班學生實務專題競賽」，並於 11 月 23 日公布得獎名單。<strong>本實驗室六件參賽作品全數獲獎</strong>，其中 Smart PTRLM 智慧膝反射量化與輔助評估系統拿下<strong>通訊組第一名</strong>，AOI+ 主機板電容缺漏焊自動化識別系統拿下<strong>資訊組第一名</strong>。</p>
      <h2 class="mb-2 text-lg font-bold text-slate-800">獲獎作品</h2>
      <ul class="mb-6 list-disc space-y-1 pl-6 text-slate-700">
        <li><strong>通訊組第一名</strong>｜Smart PTRLM 智慧膝反射量化與輔助評估系統</li>
        <li><strong>資訊組第一名</strong>｜AOI+ 主機板電容缺漏焊自動化識別系統</li>
        <li><strong>綜合組第二名</strong>｜iSLM 人工智慧手術器械辨識與教育訓練平台</li>
        <li><strong>資訊組第三名</strong>｜FitSense 銀髮族體適能檢測暨功能性訓練系統</li>
        <li><strong>綜合組第三名</strong>｜iEarLM 智慧耳診平台</li>
        <li><strong>通訊組佳作</strong>｜iMP Viewer 空氣中微塑膠偵測系統</li>
      </ul>
      <p class="mb-6 text-slate-700 text-justify">六件作品從不同的實際需求出發，涵蓋健康評估、護理教育、智慧製造與環境監測。從發想、系統設計、反覆測試到現場展示，同學們把課堂所學做成可操作、可展示的專題成果。</p>
      <p class="mb-6 text-slate-700 text-justify">本實驗室恭喜所有獲獎同學，也感謝研究生學長姐在專題製作與備賽期間的陪伴與協助，讓同學們能把最初的構想一步步做成作品。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/nkust-2026-senior-project-islm.jpg" alt="iSLM 團隊與專題海報及手術器械辨識與教育訓練平台合影" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">綜合組第二名作品 iSLM 團隊於專題海報及手術器械辨識與教育訓練平台旁合影。</figcaption>
      </figure>
    `,
    contentEn: `
      <p class="mb-6 text-slate-700 text-justify">The Department of Electronics Engineering at National Kaohsiung University of Science and Technology held its 2026 academic year Senior Project Competition on November 21 and announced the winners on November 23. <strong>All six projects entered by our lab won awards.</strong> Smart PTRLM, a system for quantifying knee reflexes and supporting assessment, won <strong>first place in the Communications category</strong>, while AOI+, an automated system for identifying missing or poorly soldered motherboard capacitors, won <strong>first place in the Information Technology category</strong>.</p>
      <h2 class="mb-2 text-lg font-bold text-slate-800">Award-Winning Projects</h2>
      <ul class="mb-6 list-disc space-y-1 pl-6 text-slate-700">
        <li><strong>First Place, Communications:</strong> Smart PTRLM, Smart Knee Reflex Quantification and Assisted Assessment System</li>
        <li><strong>First Place, Information Technology:</strong> AOI+, Automated Detection of Missing and Poorly Soldered Motherboard Capacitors</li>
        <li><strong>Second Place, General:</strong> iSLM, AI Platform for Surgical Instrument Recognition and Training</li>
        <li><strong>Third Place, Information Technology:</strong> FitSense, Physical Fitness Assessment and Functional Training System for Older Adults</li>
        <li><strong>Third Place, General:</strong> iEarLM, Smart Ear Diagnosis Platform</li>
        <li><strong>Honorable Mention, Communications:</strong> iMP Viewer, Airborne Microplastics Detection System</li>
      </ul>
      <p class="mb-6 text-slate-700 text-justify">The six projects address practical needs in health assessment, nursing education, smart manufacturing, and environmental monitoring. From developing ideas and designing systems to repeated testing and on-site demonstrations, the students applied what they learned in class to build working projects they could demonstrate.</p>
      <p class="mb-6 text-slate-700 text-justify">Our lab congratulates all the award-winning students and thanks the graduate students who supported them as they developed their projects and prepared for the competition. With that help, the teams turned their initial ideas into working projects step by step.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/nkust-2026-senior-project-islm.jpg" alt="The iSLM team poses beside its project poster and surgical instrument recognition and training platform" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">The iSLM team, winners of second place in the General category, poses beside its project poster and surgical instrument recognition and training platform.</figcaption>
      </figure>
    `,
  },
  {
    slug: "2026-inoodle-ai-manufacturing-first-place",
    date: "2026.11.18",
    tag: "競賽獲獎",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室以 iNoodle 奪下 AI Manufacturing 2026 全國競賽第一名及最佳人氣獎",
    img: "/images/inoodle-2026-ai-manufacturing-first-place.png",
    imgAlt: "iCPS Lab 團隊以 iNoodle 榮獲 AI Manufacturing 2026 全國競賽第一名，獎金新臺幣 20 萬元。",
    imgAltEn: "The iCPS Lab team won first place and NT$200,000 with iNoodle at the national AI Manufacturing 2026 competition.",
    content: `
      <p class="mb-6 text-slate-700 text-justify">國立高雄科技大學電子工程系 iCPS Lab 的吳嘉祐、蔡柏昀、施為元三位同學，以「<strong>iNoodle－應用於製麵產線之 AI 智慧品檢與即時響應系統</strong>」參加 AI Manufacturing 2026 全國 AI 智慧製造競賽，一舉拿下<strong>第一名與最佳人氣獎</strong>，分別獲得新臺幣 20 萬元及 1 萬 5,000 元，合計獎金 <strong>21 萬 5,000 元</strong>。</p>
      <p class="mb-6 text-slate-700 text-justify">iNoodle 從乾麵包裝產線的品檢需求出發，透過 AI 即時分析影像，<strong>核對調味包的種類與數量，並偵測麵塊上的毛髮異物</strong>。發現異常時，系統即發出警示，讓現場人員能及時確認與處理。這項作品把影像辨識接到實際的品檢流程，讓 AI 不只看得出異常，也能協助產線即時應對。</p>
      <p class="mb-6 text-slate-700 text-justify">本屆競賽由國立雲林科技大學主辦、勤誠興業股份有限公司贊助，鼓勵學生將 AI 技術做成可實際展示的製造應用。本實驗室恭喜三位同學，把食品包裝現場的品檢問題做成可運作的系統，並在全國競賽中獲得兩項肯定。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/inoodle-2026-ai-manufacturing-popularity-award.png" alt="iCPS Lab 團隊上台領取最佳人氣獎" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">iCPS Lab 團隊於頒獎典禮獲頒最佳人氣獎，獎金新臺幣 1 萬 5,000 元。</figcaption>
      </figure>
    `,
    contentEn: `
      <p class="mb-6 text-slate-700 text-justify">Chia-Yu Wu, Bo-Yun Tsai, and Wei-Yuan Shih of iCPS Lab in the Department of Electronics Engineering at National Kaohsiung University of Science and Technology entered the national AI Manufacturing 2026 competition with <strong>iNoodle, an AI quality inspection and real-time response system for noodle production lines</strong>. They won <strong>first place and the Most Popular Award</strong>, earning NT$200,000 and NT$15,000 respectively, for a total of <strong>NT$215,000</strong>.</p>
      <p class="mb-6 text-slate-700 text-justify">Designed for quality inspection on dried noodle packaging lines, iNoodle analyzes images in real time to <strong>check the types and quantities of seasoning packets and detect stray hairs on noodle blocks</strong>. When the system detects a problem, it alerts operators so they can check and address it promptly. By integrating image recognition into the inspection workflow, iNoodle helps operators respond to problems as they occur.</p>
      <p class="mb-6 text-slate-700 text-justify">Organized by National Yunlin University of Science and Technology and sponsored by Chenbro Micom Co., Ltd., the competition encouraged students to build AI applications for manufacturing that they could demonstrate. We congratulate the three students on building a working system that addresses a real food-packaging inspection problem and winning two awards in the national competition.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/inoodle-2026-ai-manufacturing-popularity-award.png" alt="The iCPS Lab team accepts the Most Popular Award" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">The iCPS Lab team received the Most Popular Award and NT$15,000 at the awards ceremony.</figcaption>
      </figure>
    `,
  },
  {
    slug: "2026-inoodle-tainan-sbir-award",
    date: "2026.11.11",
    tag: "產學合作",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "iNoodle 協助乾麵產線品檢，名將實業獲選臺南市地方型 SBIR 績優廠商",
    img: "/images/inoodle-2026-sbir-exhibit.png",
    imgAlt: "iNoodle 於臺南市聯合成果展展出，現場陳列系統展板、乾麵產品與產線品檢影像。",
    imgAltEn: "The iNoodle display at the Tainan Joint Results Exhibition featured a system poster, dried noodle products, and images from packaging-line inspections.",
    content: `
      <p class="mb-6 text-slate-700 text-justify">本實驗室的產學合作夥伴<strong>名將實業有限公司</strong>獲選臺南市「地方產業創新研發推動計畫」（地方型 SBIR）數位轉型類 <strong>114 年度績優廠商</strong>，並於 2026 年 11 月 11 日在贏地創新育成基地舉行的臺南市聯合成果展接受表揚。名將實業也在現場展出與本實驗室合作的成果「iNoodle：人工智慧製麵包裝產線之影像辨識系統」。</p>
      <p class="mb-6 text-slate-700 text-justify">iNoodle 由國立高雄科技大學電子工程系張萬榮教授帶領本實驗室團隊，受名將實業委託研發。系統透過 AI 即時分析乾麵包裝產線的影像，自動檢查調味包的數量與種類，並偵測毛髮異物，減輕人工目視檢查的負擔，讓品檢流程更一致。</p>
      <p class="mb-6 text-slate-700 text-justify">依名將實業在成果展公布的資料，導入 iNoodle 後，<strong>品檢時間由約 30 秒縮短至約 6 秒</strong>。本實驗室恭賀名將實業獲獎，也感謝合作夥伴，讓 AI 影像辨識技術能實際用於食品包裝產線的品質檢查。</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/inoodle-2026-sbir-trophy.png" alt="臺南市地方型 SBIR 數位轉型類績優廠商獎座" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">名將實業有限公司獲頒臺南市地方型 SBIR 數位轉型類「114 年度績優廠商」獎座。</figcaption>
      </figure>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/inoodle-2026-sbir-booth.png" alt="iNoodle 成果展攤位與現場來賓" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">iNoodle 成果展攤位與現場來賓。</figcaption>
      </figure>
    `,
    contentEn: `
      <p class="mb-6 text-slate-700 text-justify">Our industry partner, Miin Jiang Industrial Co., Ltd., was named a 2025 Outstanding Company in the Digital Transformation category of Tainan City's local Small Business Innovation Research (SBIR) program. The company received the award on November 11, 2026, at the Tainan Joint Results Exhibition at the WinWin Innovation &amp; Incubation Base. It also showcased iNoodle, an AI vision system for noodle packaging lines developed in collaboration with our lab.</p>
      <p class="mb-6 text-slate-700 text-justify">Miin Jiang commissioned iCPS Lab to develop iNoodle under the leadership of Professor Wan-Jung Chang of the Department of Electronics Engineering at National Kaohsiung University of Science and Technology. The system analyzes images from the dried noodle packaging line in real time, checks the number and types of seasoning packets, and detects stray hairs. This reduces the need for manual visual inspection and makes quality checks more consistent.</p>
      <p class="mb-6 text-slate-700 text-justify">According to figures Miin Jiang shared at the exhibition, inspection time fell from about 30 seconds to about 6 seconds after iNoodle was introduced. We congratulate Miin Jiang on the award and thank our partners for helping put AI vision to work in food packaging quality control.</p>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/inoodle-2026-sbir-trophy.png" alt="Tainan local SBIR Outstanding Company trophy for Digital Transformation" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">Miin Jiang Industrial Co., Ltd. received Tainan's local SBIR trophy as a 2025 Outstanding Company in the Digital Transformation category.</figcaption>
      </figure>
      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/inoodle-2026-sbir-booth.png" alt="Visitors at the iNoodle exhibition booth" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 text-center">The iNoodle exhibition booth and its visitors.</figcaption>
      </figure>
    `,
  },
  {
    slug: "2026-innoserve-awards-two-winning-projects",
    date: "2026.11.07",
    tag: "競賽獲獎",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室兩項智慧醫療作品獲 2026 InnoServe 資訊應用組第二名及產學合作組佳作",
    img: "/images/innoserve-2026-award-ceremony.jpg",
    imgAlt: "本實驗室團隊於 2026 InnoServe 決賽頒獎典禮上台領取資訊應用組（IP7）第二名。",
    imgAltEn: "The iCPS Lab team accepts second place in the Information Applications category (IP7) onstage at the 2026 InnoServe Awards finals ceremony.",
    content: `
      <p class="mb-6 text-slate-700 text-justify">2026 年 11 月 7 日，第 31 屆大專校院資訊應用服務創新競賽（InnoServe Awards）在國立臺灣大學綜合體育館舉行決賽。國立高雄科技大學電子工程系 iCPS Lab 兩項作品獲獎：智慧膝反射量化系統榮獲<strong>資訊應用組（IP7）第二名</strong>，iSLM 手術器械辨識與教育訓練平台獲得<strong>產學合作組佳作</strong>。</p>
      <p class="mb-6 text-slate-700 text-justify">獲得第二名的作品「基於 Edge AI 與多模態感知之智慧膝反射量化系統」，由本實驗室與國立中正大學周盈年教授跨校合作開發。作品結合多模態感測與邊緣人工智慧，將膝反射的量測、紀錄與分析整合至同一平台，讓不同次的量測結果能在一致的流程下進行比較。</p>
      <p class="mb-6 text-slate-700 text-justify">獲得產學合作組佳作的「iSLM－人工智慧手術器械辨識與教育訓練平台」，在臺北臺安醫院協力下開發。團隊將 AI 影像辨識融入手術器械教學，協助新進護理人員練習辨認不同器械，作為手術室教育訓練的輔助工具。</p>
      <p class="mb-6 text-slate-700 text-justify">本屆競賽吸引全臺 149 所大專校院、共 1,982 隊次報名，累計 9,870 人次參與。本實驗室恭喜兩組同學獲獎，也感謝周盈年教授與臺北臺安醫院的協力，讓同學能從健康量測與護理教育的實際需求出發，將研究構想做成可操作的系統。</p>
    `,
    contentEn: `
      <p class="mb-6 text-slate-700 text-justify">On November 7, 2026, the finals of the 31st InnoServe Awards, a competition in information application and service innovation for colleges and universities, took place at the National Taiwan University Sports Center. Two projects from iCPS Lab in the Department of Electronics Engineering at National Kaohsiung University of Science and Technology won awards: the smart knee reflex quantification system took <strong>second place in the Information Applications category (IP7)</strong>, and the iSLM surgical instrument recognition and training platform received <strong>an honorable mention in the Industry-Academia Collaboration category</strong>.</p>
      <p class="mb-6 text-slate-700 text-justify">The second-place project, "Smart Knee Reflex Quantification System Based on Edge AI and Multimodal Sensing," was jointly developed by iCPS Lab and Professor Ying-Nien Chou of National Chung Cheng University. It combines multimodal sensing and edge AI to measure, record, and analyze knee reflexes on one platform. This allows results from different measurement sessions to be compared using a consistent procedure.</p>
      <p class="mb-6 text-slate-700 text-justify">The honorable mention went to "iSLM: AI Surgical Instrument Recognition and Training Platform," developed with support from Taiwan Adventist Hospital in Taipei. The team incorporated AI image recognition into surgical instrument instruction so newly hired nursing staff can practice identifying different instruments. The platform serves as a supplementary tool for operating room training.</p>
      <p class="mb-6 text-slate-700 text-justify">This year's competition drew 1,982 team registrations from 149 colleges and universities across Taiwan, with 9,870 instances of participation in total. We congratulate both student teams and thank Professor Ying-Nien Chou and Taiwan Adventist Hospital for helping the students turn research ideas into working systems that address practical needs in health measurement and nursing education.</p>
    `,
  },
  {
    slug: "2026-ieee-gcce-iear-excellent-demo-silver-prize",
    date: "2026.10.28",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室 iEar 耳膜病灶辨識研究榮獲 IEEE GCCE 2026 優秀技術展示銀獎",
    img: "/images/gcce-2026-iear-team.jpg",
    imgAlt: "本實驗室團隊參與 IEEE GCCE 2026 研討會合影",
    imgAltEn: "Group photo of the iCPS Lab team at the IEEE GCCE 2026 conference.",
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        本實驗室研究團隊在張萬榮教授帶領下，以耳膜病灶辨識研究成果「iEar」參與 2026 IEEE 第十五屆全球消費性電子研討會（GCCE 2026），榮獲優秀技術展示銀獎（Excellent Demo Awards－Silver Prize），展現本實驗室在人工智慧影像分析、智慧醫療與跨領域合作上的研究成果。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        GCCE 2026 於 2026 年 10 月 26 日至 29 日，在日本神戶國際會議場（Kobe International Conference Center）舉行。這項由 IEEE Consumer Technology Society 贊助的年度國際研討會，匯集消費性電子及相關科技領域的學界與產業專業人士，交流系統設計、創新技術與應用研究成果。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-team.jpg" alt="本實驗室團隊參與 IEEE GCCE 2026 研討會合影" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          本實驗室團隊參與 IEEE GCCE 2026 研討會合影。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        根據大會現場公布的統計，本屆共收到來自 28 個國家的 894 篇投稿，錄取 605 篇，包含 404 篇口頭發表、179 篇海報發表及 22 篇 Demo 展示。本實驗室透過此次參與，將研究成果帶上國際展示平台，分享人工智慧於耳科影像分析的研究方向，並拓展與不同領域研究團隊的交流機會。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        本次獲獎論文題為「iEar: A Dual-Representation Approach for Eardrum Lesion Recognition Using Detection and Segmentation」，聚焦耳膜影像中的病灶辨識問題，結合偵測與分割方法，探索雙重表徵在耳膜病灶分析上的應用。偵測著重辨識目標所在位置，分割則描述目標區域的範圍；研究透過這兩種分析角度，探索耳膜病灶的影像辨識方法。這項成果亦結合跨校、產業及醫療合作夥伴的投入，呈現跨領域共同研究的成果。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-demo.jpg" alt="本實驗室於 GCCE 2026 Demo 展示現場介紹 iEar 研究成果" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          本實驗室於 GCCE 2026 Demo 展示現場介紹 iEar 研究成果。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        依大會官方評選辦法，優秀展示獎綜合考量論文審查結果與會議發表表現，並特別重視現場技術展示的吸引力及說明清晰度。此次獲得銀獎，肯定了團隊的研究成果與技術展示表現，也為本實驗室持續推動研究實作及國際交流增添重要成果。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-award-ceremony.jpg" alt="本實驗室團隊於 IEEE GCCE 2026 頒獎典禮領取優秀技術展示銀獎。" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          本實驗室團隊於 IEEE GCCE 2026 頒獎典禮領取優秀技術展示銀獎。
        </figcaption>
      </figure>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-silver-prize-certificate.jpg" alt="iEar 研究獲頒 GCCE 2026 Excellent Demo Awards 銀獎（Silver Prize）獎狀" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          iEar 研究獲頒 GCCE 2026 Excellent Demo Awards 銀獎（Silver Prize）獎狀。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        本實驗室感謝所有研究成員與合作夥伴的共同投入。未來將持續深化人工智慧與醫學影像分析研究，透過跨領域合作推進智慧醫療相關技術，並培養學生從問題定義、方法設計、系統實作到國際發表的完整能力，持續累積兼具學術與應用價值的研究成果。
      </p>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        Led by Prof. Wan-Jung Chang, the iCPS Lab research team presented its eardrum lesion recognition research, "iEar," at the 2026 IEEE 15th Global Conference on Consumer Electronics (GCCE 2026) and received the Silver Prize in the Excellent Demo Awards. The award highlights the lab's research achievements in artificial intelligence-based image analysis, smart healthcare, and interdisciplinary collaboration.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        GCCE 2026 takes place from October 26 to 29, 2026, at the Kobe International Conference Center in Kobe, Japan. Sponsored by the IEEE Consumer Technology Society, this annual international conference brings together academic and industry professionals in consumer electronics and related technologies to exchange findings in system design, innovative technologies, and applied research.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-team.jpg" alt="Group photo of the iCPS Lab team at the IEEE GCCE 2026 conference." class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Group photo of the iCPS Lab team at the IEEE GCCE 2026 conference.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        According to statistics announced at the conference venue, this year's conference received 894 submissions from 28 countries and accepted 605, comprising 404 oral presentations, 179 poster presentations, and 22 demonstrations. Through its participation, iCPS Lab brought its research to an international showcase, shared its research direction in applying artificial intelligence to otologic image analysis, and expanded opportunities for exchanges with research teams across different fields.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        The award-winning paper, iEar: A Dual-Representation Approach for Eardrum Lesion Recognition Using Detection and Segmentation, focuses on recognizing lesions in eardrum images. It combines detection and segmentation methods to explore the application of dual representations to eardrum lesion analysis. Detection identifies where a target is located, while segmentation describes the extent of the target region. Through these two analytical perspectives, the study explores image recognition methods for eardrum lesions. This work also reflects contributions from partners across academic institutions, industry, and healthcare, representing the results of interdisciplinary research.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-demo.jpg" alt="iCPS Lab presents its iEar research at the GCCE 2026 demo session." class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          iCPS Lab presents its iEar research at the GCCE 2026 demo session.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        Under the conference's official selection criteria, the Excellent Demo Awards consider both paper review results and conference presentation performance, with particular emphasis on the appeal of the live technical demonstration and the clarity of its explanation. The Silver Prize recognizes the team's research and technical demonstration performance and marks an important achievement in the lab's continued work in research implementation and international exchange.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-award-ceremony.jpg" alt="The iCPS Lab team receives the Silver Prize in the Excellent Demo Awards at IEEE GCCE 2026." class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          The iCPS Lab team receives the Silver Prize in the Excellent Demo Awards at IEEE GCCE 2026.
        </figcaption>
      </figure>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gcce-2026-iear-silver-prize-certificate.jpg" alt="Certificate recognizing iEar's Silver Prize in the Excellent Demo Awards at GCCE 2026." class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Certificate recognizing iEar's Silver Prize in the Excellent Demo Awards at GCCE 2026.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        iCPS Lab thanks all research team members and collaborating partners for their shared contributions. The lab will continue to deepen its research in artificial intelligence and medical image analysis, advance smart healthcare technologies through interdisciplinary collaboration, and develop students' capabilities across the full research process, from problem definition and method design to system implementation and international presentation. It will continue to build a body of research with both academic and applied value.
      </p>
    `
  },
  {
    slug: "2026-stanford-worlds-top-2-percent-scientists-wan-jung-chang",
    date: "2026.10.08",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室張萬榮教授連續三年入選史丹佛大學「全球前 2% 頂尖科學家」榜單",
    img: "/images/worlds-top-2-percent-scientists-2026-wan-jung-chang.png",
    imgAlt: "張萬榮教授連續三年入選史丹佛大學「全球前 2% 頂尖科學家」榜單",
    imgAltEn: "Prof. Wan-Jung Chang selected for the World's Top 2% Scientists list for the third consecutive year",
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        <strong>國立高雄科技大學電子工程系張萬榮教授，連續三年（2024–2026）入選「全球前 2% 頂尖科學家」（World’s Top 2% Scientists）名單，展現長期累積的學術研究成果與國際影響力。</strong>
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        2026 年最新公布的全球前 2% 頂尖科學家名單，由美國史丹佛大學研究團隊依據 Elsevier Scopus 學術資料庫建立，透過論文引用次數、h-index、作者貢獻及綜合引用指標等多項標準化數據，評估全球研究人員的學術影響力。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/worlds-top-2-percent-scientists-2026-wan-jung-chang.png" alt="張萬榮教授連續三年入選史丹佛大學「全球前 2% 頂尖科學家」榜單" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：張萬榮教授連續三年入選「全球前 2% 頂尖科學家」榜單。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        張萬榮教授長期致力於人工智慧、智慧感測、AIoT 及跨領域智慧科技應用研究，積極推動創新技術研發與產學合作，並將研究成果應用於智慧製造、智慧照護等領域。此次連續三年入選，不僅反映其研究成果持續受到國際學術界關注，也展現研究團隊在科技創新與學術研究上的長期投入。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        本實驗室將持續秉持創新研究與跨域合作的精神，深化人工智慧與智慧科技的研究應用，積極培育優秀研究人才，並拓展國際學術交流與產學合作機會，持續提升研究成果的學術與實務價值。
      </p>

      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        <strong>恭賀張萬榮教授連續三年入選全球前 2% 頂尖科學家！</strong>
      </p>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        <strong>Prof. Wan-Jung Chang of the Department of Electronic Engineering at National Kaohsiung University of Science and Technology has been named to the “World’s Top 2% Scientists” list for three consecutive years (2024–2026), reflecting the academic research achievements and international influence he has built over time.</strong>
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        The latest 2026 World’s Top 2% Scientists list was compiled by a research team at Stanford University in the United States using the Elsevier Scopus academic database. It evaluates the academic influence of researchers worldwide based on multiple standardized measures, including paper citation counts, h-index, author contributions, and composite citation indicators.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/worlds-top-2-percent-scientists-2026-wan-jung-chang.png" alt="Prof. Wan-Jung Chang selected for the World's Top 2% Scientists list for the third consecutive year" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Prof. Wan-Jung Chang was selected for the World's Top 2% Scientists list for the third consecutive year.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        Prof. Wan-Jung Chang has long focused on research into artificial intelligence, intelligent sensing, AIoT, and cross-disciplinary applications of intelligent technologies. He actively promotes the development of innovative technologies and industry–academia collaboration, and applies research outcomes in fields such as smart manufacturing and intelligent care. Being named to the list for three consecutive years not only reflects the continued international academic attention his research has received, but also demonstrates the research team’s sustained commitment to technological innovation and academic research.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        Our laboratory will continue to uphold a spirit of innovative research and cross-disciplinary collaboration, deepen research and applications in artificial intelligence and intelligent technologies, actively cultivate outstanding research talent, and expand opportunities for international academic exchange and industry–academia collaboration, continually enhancing the academic and practical value of its research outcomes.
      </p>

      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        <strong>Congratulations to Prof. Wan-Jung Chang on being named to the World’s Top 2% Scientists list for three consecutive years!</strong>
      </p>
    `
  },
  {
    slug: "2026-compassion-technology-iearlm-third-place",
    date: "2026.10.03",
    tag: "競賽佳績",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "本實驗室「iEarLM智慧耳診平台」榮獲2026第十屆全國慈悲科技創新競賽大專院校組第三名",
    img: "/images/compassion-technology-2026-iearlm-third-place.png",
    imgAlt: "本實驗室iEarLM智慧耳診平台團隊於2026第十屆全國慈悲科技創新競賽獲頒大專院校組第三名",
    imgAltEn: "The iCPS Lab iEarLM Smart Ear Diagnosis Platform team receiving Third Place in the University and College Division at the 10th National Compassion Technology Innovation Competition",
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        本實驗室團隊<strong>「圓圓的腦袋,大大耳朵」</strong>以作品<strong>「iEarLM智慧耳診平台」</strong>參加<strong>「2026第十屆全國慈悲科技創新競賽」</strong>，於<strong>2026年10月3日</strong>在<strong>華山1914文創園區西5-1、5-2館</strong>舉行的決賽暨頒獎中，榮獲<strong>大專院校組第三名</strong>，並獲得獎金<strong>新臺幣30,000元</strong>。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        「2026第十屆全國慈悲科技創新競賽」由<strong>慈濟學校財團法人慈濟大學</strong>主辦，聚焦聯合國永續發展目標（SDGs）與慈悲科技應用，鼓勵參賽團隊以創新科技回應社會、健康與照護需求。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/compassion-technology-2026-iearlm-third-place.png" alt="本實驗室iEarLM智慧耳診平台團隊於2026第十屆全國慈悲科技創新競賽獲頒大專院校組第三名" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：本實驗室團隊於2026第十屆全國慈悲科技創新競賽決賽暨頒獎現場獲頒大專院校組第三名。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        本次參賽學生為<strong>丁維暘、謝修瑜、楊宗翰、胡景翔、藍信安、陳閔昱</strong>。團隊共同完成作品準備與現場展示，並以「iEarLM智慧耳診平台」獲得競賽肯定。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        「iEarLM智慧耳診平台」結合AI影像辨識、擴增實境與臨床診斷報告自動生成技術，針對中外耳病灶影像提供分析與資訊整理，並支援臨床紀錄、跨專業協作及醫學教育等應用情境。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/compassion-technology-2026-iearlm-project-display.png" alt="iEarLM智慧耳診平台於2026第十屆全國慈悲科技創新競賽現場展示" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：「iEarLM智慧耳診平台」於競賽現場展示，呈現系統介面、智慧耳鏡與擴增實境輔助設備。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        決賽過程中，團隊透過現場展示與評審問答，說明作品的問題意識、系統設計與應用構想。此次獲獎肯定本實驗室師生在人工智慧與智慧醫療跨域整合上的投入，也展現學生將研究成果轉化為完整系統的實作能力。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        未來，本實驗室將持續推動人工智慧、影像辨識、擴增實境與智慧醫療相關研究，鼓勵學生從真實需求出發，透過專題實作與競賽交流累積跨域整合與系統開發經驗。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">獲獎資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>競賽名稱：</strong>2026第十屆全國慈悲科技創新競賽</li>
            <li><strong>決賽暨頒獎日期：</strong>2026年10月3日</li>
            <li><strong>地點：</strong>華山1914文創園區西5-1、5-2館</li>
            <li><strong>主辦單位：</strong>慈濟學校財團法人慈濟大學</li>
            <li><strong>組別與名次：</strong>大專院校組第三名</li>
            <li><strong>獎金：</strong>新臺幣30,000元</li>
            <li><strong>團隊名稱：</strong>圓圓的腦袋,大大耳朵</li>
            <li><strong>作品名稱：</strong>iEarLM智慧耳診平台</li>
            <li><strong>參賽學生：</strong>丁維暘、謝修瑜、楊宗翰、胡景翔、藍信安、陳閔昱</li>
          </ul>
        </div>
      </div>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        The iCPS Lab team <strong>"圓圓的腦袋,大大耳朵"</strong> entered the <strong>"iEarLM Smart Ear Diagnosis Platform"</strong> in the <strong>10th National Compassion Technology Innovation Competition in 2026</strong>. At the final and award ceremony held on <strong>October 3, 2026</strong>, at <strong>Huashan 1914 Creative Park, West Halls 5-1 and 5-2</strong>, the team won <strong>Third Place in the University and College Division</strong> and received a cash prize of <strong>NT$30,000</strong>.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        Organized by <strong>Tzu Chi University</strong>, the competition focuses on the United Nations Sustainable Development Goals (SDGs) and compassionate technology, encouraging teams to apply innovation to social, health, and care-related needs.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/compassion-technology-2026-iearlm-third-place.png" alt="The iCPS Lab iEarLM Smart Ear Diagnosis Platform team receiving Third Place in the University and College Division at the 10th National Compassion Technology Innovation Competition" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          The iCPS Lab team receives Third Place in the University and College Division at the final and award ceremony of the 10th National Compassion Technology Innovation Competition.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        The participating students were <strong>丁維暘、謝修瑜、楊宗翰、胡景翔、藍信安、陳閔昱</strong>. The team worked together to prepare and present the project, earning competition recognition for the iEarLM Smart Ear Diagnosis Platform.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        The iEarLM Smart Ear Diagnosis Platform combines AI image recognition, augmented reality, and automated generation of clinical diagnostic reports. It supports image analysis and information organization for middle- and outer-ear lesions, as well as use cases involving clinical documentation, interdisciplinary collaboration, and medical education.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/compassion-technology-2026-iearlm-project-display.png" alt="The iEarLM Smart Ear Diagnosis Platform displayed at the 10th National Compassion Technology Innovation Competition in 2026" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          The iEarLM Smart Ear Diagnosis Platform on display at the competition, featuring the system interface, smart otoscope, and augmented-reality assistive equipment.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        During the final, the team presented the system and answered questions from the judges, explaining the problem addressed, system design, and intended applications. The award recognizes the lab's work in integrating AI with smart healthcare and the students' ability to turn research into a complete system.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        iCPS Lab will continue advancing research in AI, image recognition, augmented reality, and smart healthcare while encouraging students to develop cross-disciplinary integration and system-building experience through project work and competitions grounded in real-world needs.
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">Award Information</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>Competition:</strong> 10th National Compassion Technology Innovation Competition in 2026</li>
            <li><strong>Final and award ceremony:</strong> October 3, 2026</li>
            <li><strong>Venue:</strong> Huashan 1914 Creative Park, West Halls 5-1 and 5-2</li>
            <li><strong>Organizer:</strong> Tzu Chi University</li>
            <li><strong>Division and award:</strong> Third Place, University and College Division</li>
            <li><strong>Cash prize:</strong> NT$30,000</li>
            <li><strong>Team:</strong> 圓圓的腦袋,大大耳朵</li>
            <li><strong>Project:</strong> iEarLM Smart Ear Diagnosis Platform</li>
            <li><strong>Students:</strong> 丁維暘、謝修瑜、楊宗翰、胡景翔、藍信安、陳閔昱</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    slug: "2026-taiwan-innotech-expo-future-tech-imirror",
    date: "2026.09.18",
    tag: "展覽活動",
    tagTheme: "text-cyan-800 bg-cyan-50 border-cyan-200",
    title: "iCPS Lab受邀參展2026台灣創新技術博覽會　展現AI智慧健康產學合作成果",
    img: "/images/taiwan-innotech-expo-2026-gaitmirror-presentation.jpg",
    imgAlt: "張萬榮教授於2026台灣創新技術博覽會進行人工智慧體適能運動分析技術發表",
    imgAltEn: "Prof. Wan-Jung Chang presenting AI-based physical fitness motion analysis technology at Taiwan Innotech Expo 2026",
    content: `
      <iframe
        class="w-full aspect-video block rounded-t-lg border border-slate-200 shadow-md"
        src="https://www.youtube.com/embed/G5AQFzzx2No"
        title="2026 未來科技－技術發表 GaitMirror"
        frameborder="0"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        aria-describedby="gaitmirror-video-caption-zh"
        allowfullscreen>
      </iframe>
      <div id="gaitmirror-video-caption-zh" class="mb-6 px-4 py-3 text-sm text-slate-600 bg-slate-50 border border-t-0 border-slate-200 rounded-b-lg">
        張萬榮教授於2026台灣創新技術博覽會進行GaitMirror技術發表，分享人工智慧體適能運動分析與智慧健康評估研究成果。
      </div>

      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        iCPS Lab 受<strong>國家科學及技術委員會</strong>邀請，於<strong>2026年9月17日至19日</strong>參展<strong>2026台灣創新技術博覽會</strong>，在未來科技館產學合作專區展出<strong>「iMirror：人工智慧健康促進暨賦能互動式魔鏡」</strong>，呈現與<strong>雄欣科技股份有限公司</strong>合作的產學成果。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        9月18日，張萬榮教授於現場進行人工智慧體適能運動分析技術發表，說明系統如何結合姿態辨識、步態分析與體適能評估，並分享其於智慧健康照護、復健、長者照護與居家健康等場域的應用。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/taiwan-innotech-expo-2026-gaitmirror-presentation.jpg" alt="張萬榮教授於2026台灣創新技術博覽會進行人工智慧體適能運動分析技術發表" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          張萬榮教授於2026台灣創新技術博覽會進行技術發表，介紹人工智慧體適能運動分析與智慧健康評估技術。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        iMirror 以單一攝影機擷取人體動作影像，透過 AI 姿態辨識與邊緣運算進行即時分析。系統包含步態分析與體適能評估兩大功能分支，可量化步數、步長、行走速度、身體擺動、角度、動作次數與伸展距離等指標。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        系統整合 YOLO-Pose、AlphaPose 與 MediaPipe 等姿態估測技術，分析人體關鍵點與動作軌跡，協助辨識動作表現下降或代償情形。資料可於邊緣端進行運算，降低影像傳輸與集中儲存需求，在支援即時評估的同時兼顧隱私保護。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        展覽期間，參觀民眾於展區實際體驗 iMirror 智慧健康評估技術，現場團隊同步進行系統操作與功能解說，讓參觀者了解人工智慧姿態辨識、體適能評估與互動式健康應用的運作方式。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/taiwan-innotech-expo-2026-imirror-experience.jpg" alt="參觀民眾於2026台灣創新技術博覽會展區體驗iMirror智慧健康評估技術" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          參觀民眾於展區體驗iMirror智慧健康評估技術，現場團隊進行系統操作與功能解說。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        iMirror 可應用於醫院復健、長期照護、社區照護與居家健康等情境，用於追蹤復健進度、評估跌倒風險、提供肌少症預警、檢視運動品質，並依評估結果提供個人化建議。
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        透過本次展覽與技術發表，iCPS Lab 與產業及參觀民眾交流研究成果與實際使用需求，促進智慧健康技術從研究走向實務應用。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-cyan-500 pl-4">
          <h3 class="font-semibold text-cyan-700 mb-2">展覽資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>展覽名稱：</strong>2026台灣創新技術博覽會－未來科技館</li>
            <li><strong>展出專區：</strong>產學合作專區</li>
            <li><strong>展覽日期：</strong>2026/9/17（四）–9/19（六）</li>
            <li><strong>開放時間：</strong>9/17–18 09:30–17:30；9/19 09:30–16:30</li>
            <li><strong>展覽地點：</strong>台北世貿一館</li>
          </ul>
        </div>
      </div>
    `,
    contentEn: `
      <iframe
        class="w-full aspect-video block rounded-t-lg border border-slate-200 shadow-md"
        src="https://www.youtube.com/embed/G5AQFzzx2No"
        title="Future Tech 2026 - GaitMirror Technology Presentation"
        frameborder="0"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        aria-describedby="gaitmirror-video-caption-en"
        allowfullscreen>
      </iframe>
      <div id="gaitmirror-video-caption-en" class="mb-6 px-4 py-3 text-sm text-slate-600 bg-slate-50 border border-t-0 border-slate-200 rounded-b-lg">
        Prof. Wan-Jung Chang presents GaitMirror at Taiwan Innotech Expo 2026, sharing research outcomes in AI-based physical fitness motion analysis and smart health assessment.
      </div>

      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        At the invitation of the <strong>National Science and Technology Council (NSTC)</strong>, iCPS Lab exhibited in the <strong>Industry-Academia Collaboration Area</strong> of the <strong>Future Tech Pavilion at Taiwan Innotech Expo 2026</strong> from <strong>September 17 to 19, 2026</strong>. The lab showcased <strong>"iMirror: An Interactive Mirror for AI-Powered Health Promotion and Empowerment,"</strong> an industry-academia collaboration with <strong>iAMBITION TECHNOLOGY CO., LTD.</strong>
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        On September 18, Prof. Wan-Jung Chang presented the lab's AI-based physical fitness motion analysis technology. He introduced how the system combines pose recognition, gait analysis, and physical fitness assessment, and discussed its applications in smart healthcare, rehabilitation, elder care, and home health.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/taiwan-innotech-expo-2026-gaitmirror-presentation.jpg" alt="Prof. Wan-Jung Chang presenting AI-based physical fitness motion analysis technology at Taiwan Innotech Expo 2026" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Prof. Wan-Jung Chang gives a technology presentation at Taiwan Innotech Expo 2026, introducing AI-based physical fitness motion analysis and smart health assessment technologies.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        iMirror uses a single camera to capture human movement and combines AI-based pose recognition with edge computing for real-time analysis. The system has two branches: gait analysis and physical fitness assessment. It can quantify step count, step length, walking speed, body sway, angles, repetitions, and stretching distance.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        The system integrates YOLO-Pose, AlphaPose, and MediaPipe to analyze body keypoints and motion trajectories, helping identify declining movement performance or compensatory movements. Processing data at the edge reduces the need to transmit or centrally store images, supporting responsive assessment while providing privacy benefits.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        During the exhibition, visitors experienced the iMirror smart health assessment technology at the booth while the team demonstrated the system and explained its functions. The hands-on experience showed how AI-based pose recognition and physical fitness assessment can support interactive health applications.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/taiwan-innotech-expo-2026-imirror-experience.jpg" alt="Visitors experiencing the iMirror smart health assessment technology at Taiwan Innotech Expo 2026" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Visitors experience the iMirror smart health assessment technology while the on-site team demonstrates the system and explains its functions.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        iMirror can be applied in hospital rehabilitation, long-term care, community care, and home health settings to track rehabilitation progress, assess fall risk, provide early warnings for sarcopenia, evaluate exercise quality, and offer personalized recommendations.
      </p>

      <p class="mb-6 text-slate-700 text-justify">
        The exhibition and technology presentation created an opportunity to exchange research outcomes and practical perspectives with industry representatives and visitors, supporting the translation of smart health research into practice.
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-cyan-500 pl-4">
          <h3 class="font-semibold text-cyan-700 mb-2">Exhibition Information</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>Name:</strong> Taiwan Innotech Expo 2026 - Future Tech Pavilion</li>
            <li><strong>Area:</strong> Industry-Academia Collaboration Area</li>
            <li><strong>Dates:</strong> 2026/9/17 (Thu)–9/19 (Sat)</li>
            <li><strong>Hours:</strong> September 17–18, 09:30–17:30; September 19, 09:30–16:30</li>
            <li><strong>Venue:</strong> Taipei World Trade Center, Hall 1</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    slug: "2026-gpm-ai-automation-exhibition",
    date: "2026.08.20",
    tag: "展覽活動",
    tagTheme: "text-cyan-800 bg-cyan-50 border-cyan-200",
    title: "iCPS Lab AI 智動化競賽獲獎作品受邀於 2026 台北國際自動化工業大展展出",
    img: "/images/gpm-ai-automation-2026-booth-team.jpg",
    imgAlt: "iCPS Lab 團隊於 GPM 展區展示 AI 智動化競賽獲獎作品",
    imgAltEn: "The iCPS Lab team demonstrates its award-winning AI automation project at the GPM booth.",
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        iCPS Lab 學生團隊參加由 <strong>均豪精密工業股份有限公司（GPM）</strong>舉辦之<strong>「第十五屆全國大專院校 AI 智動化設備創作獎」</strong>，以作品 <strong>「AOI+－主機板 CPU 周圍電容缺漏焊自動化識別系統」</strong>榮獲第二名。因競賽成果受到肯定，團隊獲邀於 <strong>2026 台灣機器人與智慧自動化展 & 2026 台北國際自動化工業大展</strong>現場展示作品。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gpm-ai-automation-2026-booth-team.jpg" alt="iCPS Lab 團隊於 GPM 展區展示 AI 智動化競賽獲獎作品" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：iCPS Lab 團隊受邀於 GPM 展區展示 AI 智動化競賽獲獎作品。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        本次展出作品聚焦於主機板 CPU 周圍電容缺漏焊檢測，結合影像擷取、AI 辨識、邊緣運算與自動化檢測流程，期望協助提升產線品質檢測效率，降低人工檢測可能產生的漏判與誤判風險，展現 AI 技術導入智慧製造場域的實作潛力。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gpm-ai-automation-2026-aoi-display.jpg" alt="AOI+ 主機板 CPU 周圍電容缺漏焊自動化識別系統於展場展示" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：「AOI+－主機板 CPU 周圍電容缺漏焊自動化識別系統」於展場展示。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        透過本次受邀參展，iCPS Lab 團隊將競賽成果帶入產業展會現場，與自動化設備、智慧製造及相關產業人士交流，也讓更多參觀者看見學生團隊從問題定義、模型訓練到系統整合的完整實作能力。未來實驗室將持續鼓勵學生以真實產業需求為題，推動人工智慧、影像辨識、AIoT 與自動化系統整合等技術落地應用。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-cyan-500 pl-4">
          <h3 class="font-semibold text-cyan-700 mb-2">展出資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>競賽名稱：</strong>第十五屆全國大專院校 AI 智動化設備創作獎</li>
            <li><strong>獲獎名次：</strong>第二名</li>
            <li><strong>作品名稱：</strong>AOI+－主機板 CPU 周圍電容缺漏焊自動化識別系統</li>
            <li><strong>展覽名稱：</strong>2026 台灣機器人與智慧自動化展 & 2026 台北國際自動化工業大展</li>
            <li><strong>展覽日期：</strong>2026 年 8 月 19 日至 8 月 22 日</li>
            <li><strong>展覽地點：</strong>台北南港展覽館一、二館</li>
          </ul>
        </div>
      </div>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4 text-justify">
        The iCPS Lab student team participated in the <strong>15th National University and College AI Automation Equipment Creation Award</strong> organized by <strong>Gallant Precision Machining Co., Ltd. (GPM)</strong>, and won second place with the project <strong>"AOI+ Automated Recognition System for Missing and Defective Soldering of Capacitors Around a Motherboard CPU."</strong> In recognition of this achievement, the team was invited to showcase the work at the <strong>2026 Taiwan Automation Intelligence and Robot Show & 2026 Taipei International Industrial Automation Exhibition</strong>.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gpm-ai-automation-2026-booth-team.jpg" alt="iCPS Lab team showcasing the award-winning AI automation project at the GPM booth" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          iCPS Lab team showcasing the award-winning AI automation project at the GPM booth.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        The showcased project focuses on detecting missing and defective soldering of capacitors around a motherboard CPU. It integrates image acquisition, AI recognition, edge computing, and automated inspection workflows to support manufacturing quality inspection and reduce potential missed or incorrect manual judgments.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/gpm-ai-automation-2026-aoi-display.jpg" alt="AOI+ automated recognition system displayed at the exhibition" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          AOI+ automated recognition system displayed at the exhibition.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700 text-justify">
        Through this invited exhibition, the iCPS Lab team brought its competition achievement into an industrial exhibition setting and exchanged ideas with professionals in automation equipment and smart manufacturing. The experience highlights the team's end-to-end practical capability from problem definition and model training to system integration.
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-cyan-500 pl-4">
          <h3 class="font-semibold text-cyan-700 mb-2">Exhibition Information</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>Competition:</strong> 15th National University and College AI Automation Equipment Creation Award</li>
            <li><strong>Award:</strong> Second Place</li>
            <li><strong>Project:</strong> AOI+ Automated Recognition System for Missing and Defective Soldering of Capacitors Around a Motherboard CPU</li>
            <li><strong>Exhibition:</strong> 2026 Taiwan Automation Intelligence and Robot Show & 2026 Taipei International Industrial Automation Exhibition</li>
            <li><strong>Date:</strong> August 19-22, 2026</li>
            <li><strong>Venue:</strong> Taipei Nangang Exhibition Center, Halls 1 and 2</li>
          </ul>
        </div>
      </div>
    `
  },
  {
    slug: "2026-isocip-contest-two-honorable-mentions",
    date: "2026.07.31",
    tag: "競賽佳績",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "iCPS Lab 指導學生於教育部 2026 跨域智慧晶片競賽雙獲佳作",
    img: "/images/chip-contest-2026-terminal-team.jpg",
    imgAlt: "智慧終端裝置組學生團隊於 2026 跨域智慧晶片設計應用創新專題實作競賽現場展示 AOI 作品",
    imgAltEn: "Students demonstrate their automated optical inspection project in the smart device category at the 2026 interdisciplinary chip design competition.",
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        恭喜 iCPS Lab 指導學生團隊參加 <strong>「教育部 2026 跨域智慧晶片設計應用創新專題實作競賽」</strong>，共有兩件作品分別於智慧健康組與智慧終端裝置組榮獲 <strong>佳作</strong>，展現實驗室在邊緣 AI、智慧感測、智慧健康與智慧製造應用上的跨域研發成果。
      </p>

      <p class="mb-6 text-slate-700">
        本次智慧健康組獲獎作品為 <strong>「整合多模態穿戴式感測與邊緣 AI 視覺運算之神經膝反射量化系統」</strong>，由國立高雄科技大學與國立中正大學跨校合作完成，指導老師為張萬榮教授與周盈年教授。作品結合穿戴式感測、邊緣 AI 與視覺運算技術，聚焦於神經膝反射量化分析，期望將智慧晶片技術導入健康評估與臨床輔助應用。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/chip-contest-2026-health-team.jpg" alt="智慧健康組學生團隊於競賽現場展示神經膝反射量化系統作品" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：智慧健康組學生團隊於競賽現場展示神經膝反射量化系統作品。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700">
        另一件智慧終端裝置組獲獎作品為 <strong>「AOI＋主機板 CPU 周圍電容缺漏焊異常自動化識別系統」</strong>，由國立高雄科技大學團隊完成，指導老師為張萬榮教授。此作品延續 iCPS Lab 在 AI 自動光學檢測與智慧製造應用的研究基礎，針對主機板 CPU 周圍電容缺漏焊異常進行自動化辨識，協助提升檢測效率與品質穩定性。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/chip-contest-2026-award-list.jpg" alt="教育部 2026 跨域智慧晶片設計應用創新專題實作競賽獲獎名單" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：教育部 2026 跨域智慧晶片設計應用創新專題實作競賽獲獎名單，iCPS Lab 指導學生團隊共有兩件作品獲得佳作。
        </figcaption>
      </figure>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">獲獎資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>競賽名稱：</strong>教育部 2026 跨域智慧晶片設計應用創新專題實作競賽</li>
            <li><strong>智慧健康組：</strong>佳作，作品「整合多模態穿戴式感測與邊緣 AI 視覺運算之神經膝反射量化系統」</li>
            <li><strong>智慧終端裝置組：</strong>佳作，作品「AOI＋主機板 CPU 周圍電容缺漏焊異常自動化識別系統」</li>
            <li><strong>指導老師：</strong>張萬榮教授、周盈年教授</li>
            <li><strong>參賽學校：</strong>國立高雄科技大學、國立中正大學</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">跨域智慧晶片應用實作成果</h3>
          <p class="text-slate-700 mb-3">
            本屆競賽鼓勵學生以智慧晶片與跨域應用回應產業與社會場域需求。兩件作品分別聚焦智慧健康與智慧終端裝置，呈現學生團隊從感測資料、AI 模型、邊緣運算到系統整合的完整實作能力。
          </p>
          <p class="text-slate-700">
            iCPS Lab 感謝學生團隊的投入與跨校合作夥伴的共同指導，也將持續推動 AIoT、邊緣智慧、智慧健康與智慧製造相關研究成果落地。
          </p>
        </div>
      </div>
    `,
    contentEn: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        Congratulations to the iCPS Lab student teams for receiving two <strong>Honorable Mention</strong> awards at the <strong>2026 Ministry of Education Interdisciplinary SoC Innovative Project Contest</strong>, with winning works in the Smart Healthcare and Smart Terminal Device categories.
      </p>

      <p class="mb-6 text-slate-700">
        The Smart Healthcare award-winning work, <strong>"A Neural Knee Reflex Quantification System Integrating Multimodal Wearable Sensing and Edge AI Visual Computing,"</strong> was completed through collaboration between National Kaohsiung University of Science and Technology and National Chung Cheng University, advised by Prof. Wan-Jung Chang and Prof. Ying-Nien Chou. The work integrates wearable sensing, edge AI, and visual computing for quantitative neural knee reflex analysis.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/chip-contest-2026-health-team.jpg" alt="Smart Healthcare student team presenting the neural knee reflex quantification system at the contest venue" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Smart Healthcare student team presenting the neural knee reflex quantification system at the contest venue.
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700">
        The Smart Terminal Device award-winning work, <strong>"AOI+ Automated Recognition System for Missing and Defective Soldering of Capacitors Around a Motherboard CPU,"</strong> was completed by a National Kaohsiung University of Science and Technology student team advised by Prof. Wan-Jung Chang. The work applies AI-based automated optical inspection to smart manufacturing scenarios and supports more efficient defect recognition.
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/chip-contest-2026-award-list.jpg" alt="Award list for the 2026 Ministry of Education Interdisciplinary SoC Innovative Project Contest" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          Award list for the 2026 Ministry of Education Interdisciplinary SoC Innovative Project Contest.
        </figcaption>
      </figure>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">Award Information</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>Contest:</strong> 2026 Ministry of Education Interdisciplinary SoC Innovative Project Contest</li>
            <li><strong>Smart Healthcare:</strong> Honorable Mention, "A Neural Knee Reflex Quantification System Integrating Multimodal Wearable Sensing and Edge AI Visual Computing"</li>
            <li><strong>Smart Terminal Device:</strong> Honorable Mention, "AOI+ Automated Recognition System for Missing and Defective Soldering of Capacitors Around a Motherboard CPU"</li>
            <li><strong>Advisors:</strong> Prof. Wan-Jung Chang and Prof. Ying-Nien Chou</li>
            <li><strong>Participating universities:</strong> National Kaohsiung University of Science and Technology and National Chung Cheng University</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">Interdisciplinary SoC Application Practice</h3>
          <p class="text-slate-700 mb-3">
            The two works reflect the student teams' practical capabilities across sensing data, AI models, edge computing, and system integration, addressing applications in smart healthcare and smart terminal devices.
          </p>
          <p class="text-slate-700">
            iCPS Lab appreciates the dedication of the student teams and the guidance from cross-university collaborators. The lab will continue advancing AIoT, edge intelligence, smart healthcare, and smart manufacturing research toward real-world applications.
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-master-defense-hsu-lai",
    date: "2026.07.30",
    tag: "學術活動",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "iCPS Lab 學生許庭瑄、賴穎寬完成碩士學位口試",
    img: "/images/master-defense-2026-committee-group.jpg",
    imgAlt: "iCPS Lab 碩士學位口試學生與口試委員合影",
    imgAltEn: "Hsu Ting-Hsuan and Lai Ying-Kuan with their master's defense committee.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">Hsu Ting-Hsuan and Lai Ying-Kuan, both advised by Professor Wan-Jung Chang in NKUST’s Department of Electronics Engineering, completed their master’s thesis defenses on July 30, 2026. The defenses took place from 1:30 to 3:30 p.m. in Room 403 of the Information Industry Building on the Jiangong Campus.</p>
      <p class="mb-4 text-justify text-slate-700">Hsu evaluated how well AI can recognize older adults’ daily activities from time-of-flight (ToF) sensor images. Lai developed a system that uses low-resolution thermal images to help care teams detect self-injurious behavior in psychiatric settings. Both projects started with care teams’ practical needs and examined how sensing can support timely responses.</p>
      <p class="mb-4 text-justify text-slate-700">The lab thanks the committee members for their feedback: Professor <span lang="zh-TW">林輝堂</span> of National Cheng Kung University, Professor <span lang="zh-TW">吳庭育</span> of National Pingtung University of Science and Technology, and Distinguished Professor <span lang="zh-TW">洪盟峰</span>, Professor <span lang="zh-TW">林志學</span> and Professor Wan-Jung Chang of NKUST.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/master-defense-2026-committee-group.jpg" alt="The students and the examination committee after the defenses." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The students and the examination committee after the defenses.</figcaption>
      </figure>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/master-defense-2026-hsu-ting-hsuan.jpg" alt="Hsu Ting-Hsuan with the committee after the defense." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">Hsu Ting-Hsuan with the committee after the defense.</figcaption>
      </figure>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/master-defense-2026-lai-ying-kuan.jpg" alt="Lai Ying-Kuan with the committee after the defense." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">Lai Ying-Kuan with the committee after the defense.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        國立高雄科技大學電子工程系 iCPS Lab 智慧型網宇實體系統實驗室於 <strong>2026 年 7 月 30 日</strong>，在建工校區資訊工業大樓 4 樓 403 會議室舉行碩士學位口試。本次口試學生為 <strong>許庭瑄</strong> 與 <strong>賴穎寬</strong>，指導教授為 <strong>張萬榮教授</strong>。
      </p>

      <figure class="max-w-4xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/master-defense-2026-committee-group.jpg" alt="iCPS Lab 碩士學位口試學生與口試委員合影" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：iCPS Lab 碩士學位口試學生與口試委員合影。
        </figcaption>
      </figure>

      <div class="grid md:grid-cols-2 gap-4 mb-6">
        <figure class="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <img src="/images/master-defense-2026-hsu-ting-hsuan.jpg" alt="許庭瑄同學完成碩士學位口試後與口試委員合影" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
          <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
            圖：許庭瑄同學完成碩士學位口試。
          </figcaption>
        </figure>
        <figure class="overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <img src="/images/master-defense-2026-lai-ying-kuan.jpg" alt="賴穎寬同學完成碩士學位口試後與口試委員合影" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
          <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
            圖：賴穎寬同學完成碩士學位口試。
          </figcaption>
        </figure>
      </div>

      <div class="space-y-6">
        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">口試論文題目</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-2 ml-2">
            <li><strong>許庭瑄：</strong>基於飛時測距感測影像之人工智慧銀髮族日常行為辨識技術效能評估與分析研究</li>
            <li><strong>賴穎寬：</strong>基於低解析熱影像之人工智慧精神病患自我傷害行為照護偵測系統</li>
          </ul>
        </div>

        <p class="text-slate-700">
          許庭瑄同學的研究聚焦於 ToF 感測影像與人工智慧技術，探討銀髮族日常行為辨識在智慧照護場域中的應用與效能表現。賴穎寬同學的研究則以低解析熱影像與 AI 偵測技術為核心，應用於精神照護場域中自我傷害行為之輔助偵測，期望提升照護安全與即時反應能力。
        </p>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">感謝口試委員蒞臨指導</h3>
          <p class="text-slate-700 mb-3">
            本次口試感謝 <strong>國立成功大學林輝堂教授</strong>、<strong>國立屏東科技大學吳庭育教授</strong>、<strong>國立高雄科技大學洪盟峰特聘教授</strong>、<strong>國立高雄科技大學林志學教授</strong>，以及 <strong>國立高雄科技大學張萬榮教授</strong> 擔任口試委員，蒞臨指導並提供寶貴建議。
          </p>
          <p class="text-slate-700">
            兩位同學的研究皆延續 iCPS Lab 長期投入智慧醫療、AIoT、感測影像分析與臨床照護應用的研究方向，從實際照護需求出發，結合人工智慧與感測技術，探索 AI 系統在高齡照護與精神照護場域中的應用價值。
          </p>
        </div>

        <div class="border border-blue-100 bg-blue-50 rounded p-4">
          <h3 class="font-semibold text-blue-800 mb-2">口試資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>口試學生：</strong>許庭瑄、賴穎寬</li>
            <li><strong>指導教授：</strong>張萬榮教授</li>
            <li><strong>時間：</strong>2026 年 7 月 30 日（四）13:30 至 15:30</li>
            <li><strong>地點：</strong>國立高雄科技大學建工校區 資訊工業大樓 4 樓 403 會議室</li>
          </ul>
        </div>

        <p class="text-slate-700">
          恭喜許庭瑄與賴穎寬完成碩士學位口試，也感謝口試委員與實驗室師生的支持與協助。期待兩位同學未來持續將研究成果延伸到更多智慧照護與醫療科技應用場域。
        </p>
      </div>
    `
  },
  {
    slug: "2026-asia-biotech-iearlm-exhibition",
    date: "2026.07.16",
    tag: "展覽活動",
    tagTheme: "text-cyan-800 bg-cyan-50 border-cyan-200",
    title: "iCPS Lab 參展 2026 亞洲生技大展，展示「iEarᴸᴹ：整合人工智慧與擴增實境技術之中外耳病灶識別暨臨床診斷報告自動生成系統」",
    img: "/images/asia-biotech-2026-iearlm-team.png",
    imgAlt: "iCPS Lab 團隊於 2026 亞洲生技大展展示 iEarLM 研究成果",
    imgAltEn: "The iCPS Lab team presents iEarLM at Bio Asia-Taiwan 2026.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">iCPS Lab exhibited iEarLM at Bio Asia-Taiwan from July 16 to 19, 2026, at the Taipei Nangang Exhibition Center. The system combines AI and augmented reality (AR) to identify lesions of the outer and middle ear and draft clinical reports.</p>
      <p class="mb-4 text-justify text-slate-700">Visitors could follow an ear examination from image analysis to the AR display and report interface. The team designed this workflow to help clinicians interpret images and reduce the time they spend documenting examinations. The lab plans to continue developing these applications with clinical and industry partners.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/asia-biotech-2026-iearlm-demo.png" alt="The iEarLM demonstration included ear image recognition, AR equipment and a clinical report interface." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The iEarLM demonstration included ear image recognition, AR equipment and a clinical report interface.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        iCPS Lab 於 <strong>2026 年 7 月 16 日至 19 日</strong> 參與 <strong>2026 亞洲生技大展</strong>，在台北南港展覽館展示最新智慧醫療研究成果：<strong>iEar<sup>LM</sup>：整合人工智慧與擴增實境技術之中外耳病灶識別暨臨床診斷報告自動生成系統</strong>。
      </p>

      <p class="mb-6 text-slate-700">
        本系統結合人工智慧影像辨識、擴增實境輔助與臨床診斷報告自動生成技術，針對中外耳病灶影像進行智慧化分析，協助醫療人員提升判讀效率，並降低臨床診斷紀錄撰寫負擔。透過現場展示，參觀者可實際了解 AI 技術如何應用於耳科檢查、病灶辨識與臨床診斷流程輔助。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/asia-biotech-2026-iearlm-demo.png" alt="iEarLM 系統於亞洲生技大展現場展示耳科影像辨識與 AR 輔助設備" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：iEar<sup>LM</sup> 系統於亞洲生技大展現場展示，包含耳科影像辨識、AR 輔助設備與臨床報告生成介面。
        </figcaption>
      </figure>

      <div class="space-y-6">
        <div class="border-l-4 border-cyan-500 pl-4">
          <h3 class="font-semibold text-cyan-700 mb-2">展出資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>展覽名稱：</strong>2026 亞洲生技大展</li>
            <li><strong>展出時間：</strong>2026 年 7 月 16 日至 7 月 19 日</li>
            <li><strong>展出地點：</strong>台北南港展覽館</li>
            <li><strong>展出題目：</strong>iEar<sup>LM</sup>：整合人工智慧與擴增實境技術之中外耳病灶識別暨臨床診斷報告自動生成系統</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">將 AI 技術帶入臨床耳科診斷輔助</h3>
          <p class="text-slate-700 mb-3">
            iCPS Lab 長期投入智慧醫療、AIoT、邊緣運算與臨床場域應用研究。本次展出的 iEar<sup>LM</sup> 展示實驗室如何將工程技術結合真實醫療需求，讓人工智慧不只停留在模型辨識，而能進一步支援臨床流程、報告生成與醫療人員決策輔助。
          </p>
          <p class="text-slate-700">
            未來，實驗室將持續與醫療場域及產業夥伴合作，推動 AI、AR 與智慧感測技術在臨床診斷與健康照護中的實際應用。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-ai-automation-equipment-award-second-place",
    date: "2026.07.08",
    tag: "競賽佳績",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "iCPS Lab 團隊榮獲第十五屆全國大專院校 AI 智動化設備創作獎第二名",
    img: "/images/ai-automation-award-2026-second-place.png",
    imgAlt: "iCPS Lab 團隊榮獲第十五屆全國大專院校 AI 智動化設備創作獎第二名合影",
    imgAltEn: "The AOI+ team celebrates second place at the 15th national AI automation equipment competition.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">The iCPS Lab student team took second place and won NT$150,000 at the 15th National AI Automation Equipment Creation Award. Their project, AOI+, inspects solder joints on capacitors around the CPU on a motherboard.</p>
      <p class="mb-4 text-justify text-slate-700">The team members were <span lang="zh-TW">藍信安、胡景翔、謝修瑜、丁維暘、楊宗翰</span>. They combined a YOLO deep-learning model with edge computing to identify missing solder joints during automated optical inspection. The system was developed to reduce errors in manual inspections and improve consistency on the production line.</p>
      <p class="mb-4 text-justify text-slate-700">The students defined the inspection problem, trained the model, integrated the system and demonstrated it at the competition. The lab congratulates them on bringing their project work to a manufacturing application.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        恭喜 iCPS Lab 學生團隊參加 <strong>「第十五屆全國大專院校 AI 智動化設備創作獎」</strong>，以作品 <strong>「AOI＋主機板 CPU 周圍電容缺漏焊自動化識別系統」</strong> 榮獲 <strong>第二名</strong>，並獲得獎金 <strong>15 萬元</strong>。
      </p>

      <p class="mb-6 text-slate-700">
        本次獲獎團隊由 <strong>藍信安、胡景翔、謝修瑜、丁維暘、楊宗翰</strong> 同學共同完成。作品結合 YOLO 深度學習與邊緣運算技術，開發 CPU 周圍電容缺漏焊自動檢測系統，可快速且精準辨識缺陷，協助降低人工檢測可能產生的誤判，並提升產線檢測效率與品質穩定性。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">獲獎資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>競賽名稱：</strong>第十五屆全國大專院校 AI 智動化設備創作獎</li>
            <li><strong>獲獎名次：</strong>第二名</li>
            <li><strong>獎金：</strong>15 萬元</li>
            <li><strong>作品名稱：</strong>AOI＋主機板 CPU 周圍電容缺漏焊自動化識別系統</li>
            <li><strong>獲獎學生：</strong>藍信安、胡景翔、謝修瑜、丁維暘、楊宗翰</li>
            <li><strong>技術亮點：</strong>YOLO 深度學習、邊緣運算、AOI 自動光學檢測、缺漏焊辨識、智慧製造應用</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">AI 智動化與智慧製造實作成果</h3>
          <p class="text-slate-700 mb-3">
            此項作品展現 iCPS Lab 在 AI 影像辨識、智慧製造、邊緣運算與自動化檢測應用上的研究能量，也體現學生團隊將課堂所學、專題實作與產業需求結合的能力。從問題定義、模型訓練、系統整合到現場展示，團隊在過程中累積了完整的 AI 智動化應用開發經驗。
          </p>
          <p class="text-slate-700">
            iCPS Lab 長期鼓勵學生投入真實場域問題，透過專題研究、競賽實作與跨域合作，培養學生在人工智慧、智慧感測、AIoT、邊緣運算與智慧製造等領域的實戰能力。再次恭喜團隊榮獲佳績，也期待同學們持續將 AI 技術應用於更多產業檢測與智慧製造場域。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-nstc-t2-pose-three-year-project",
    date: "2026.07.07",
    tag: "研究計畫",
    tagTheme: "text-emerald-800 bg-emerald-50 border-emerald-200",
    title: "張萬榮教授通過國科會三年期專題研究計畫，推動 T²-Pose 隱私友善近床照護感知系統",
    img: "/images/nstc-t2-pose-project-approval-2026.webp",
    imgAlt: "張萬榮教授 T²-Pose 三年期國科會專題研究計畫核定通過畫面",
    imgAltEn: "NSTC approval of Professor Wan-Jung Chang’s three-year T²-Pose project.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">The National Science and Technology Council (NSTC) approved Professor Wan-Jung Chang’s three-year T²-Pose project at NKUST. Grant 115-2221-E-992-104-MY3 runs from August 1, 2026, through July 31, 2029. The project combines low-resolution thermal and time-of-flight images to recognize movements during bedside care.</p>
      <p class="mb-4 text-justify text-slate-700">The proposed system extracts skeletal structure and motion sequences without collecting images that show identifiable appearance. The team will study warnings as a person begins to leave bed, detection of falls beside the bed, and recognition of care activities such as turning and back patting.</p>
      <p class="mb-4 text-justify text-slate-700">In year one, the researchers will build a synchronized sensing platform and de-identified dataset and develop LRTh-Pose and ToF-Pose models. Year two focuses on motion sequences, event alerts and strategies for combining sensors in different situations. In year three the team will integrate edge and cloud processing with mobile and web interfaces and evaluate performance in a clinical or simulated clinical setting.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/nstc-t2-pose-project-approval-2026.webp" alt="The NSTC approval record for the T²-Pose bedside sensing project." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The NSTC approval record for the T²-Pose bedside sensing project.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        國立高雄科技大學電子工程系暨智慧網宇實體系統實驗室（iCPS Lab）張萬榮教授通過國家科學及技術委員會三年期專題研究計畫，計畫名稱為 <strong>「T<sup>2</sup>-Pose：融合低解析熱影像與飛時測距影像之近床照護動作感知系統實現」</strong>，計畫編號為 <strong>115-2221-E-992-104-MY3</strong>，執行期間自 <strong>2026 年 8 月 1 日至 2029 年 7 月 31 日</strong>。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/nstc-t2-pose-project-approval-2026.webp" alt="張萬榮教授 T²-Pose 三年期國科會專題研究計畫核定通過畫面" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：張萬榮教授通過國科會三年期專題研究計畫，推動 T<sup>2</sup>-Pose 近床照護動作感知系統研究。
        </figcaption>
      </figure>

      <p class="mb-6 text-slate-700">
        本計畫以「隱私友善之近床照護動作感知」為核心，結合低解析度熱影像（Low-Resolution Thermal Imaging, LRTh）與飛時測距影像（Time-of-Flight, ToF），在不蒐集可識別外觀影像的前提下，萃取人體骨幹結構與動作歷程，支援近床照護情境中的動作辨識、事件判斷與即時通報。
      </p>

      <p class="mb-6 text-slate-700">
        計畫將聚焦於臨床與長照場域中高度關注的近床照護需求，包括離床進程預警、床邊跌倒即時偵測，以及翻身拍背等照護勤務落實情形之辨識。透過多模態感測與骨幹時間序列分析，系統可望在兼顧受照護者隱私的同時，提升長時間監測、風險預警與照護反應效率。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-emerald-500 pl-4">
          <h3 class="font-semibold text-emerald-700 mb-2">計畫資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>計畫名稱：</strong>T<sup>2</sup>-Pose：融合低解析熱影像與飛時測距影像之近床照護動作感知系統實現</li>
            <li><strong>計畫編號：</strong>115-2221-E-992-104-MY3</li>
            <li><strong>補助單位：</strong>國家科學及技術委員會</li>
            <li><strong>計畫主持人：</strong>張萬榮教授</li>
            <li><strong>執行期間：</strong>2026/08/01 至 2029/07/31</li>
            <li><strong>研究主軸：</strong>低解析熱影像、ToF 影像、人體骨幹辨識、近床照護、事件預警、隱私友善感測</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">三年期研究規劃</h3>
          <p class="text-slate-700 mb-3">
            第一年將建置近床多模態同步感測平台與去識別化資料集，並發展 LRTh-Pose 與 ToF-Pose 人體骨幹辨識模型；第二年將建立近床動作歷程表徵與事件預警演算法，並設計具情境切換能力的多模態融合策略；第三年則完成端到端系統整合，結合邊緣運算、雲端平台、行動端與網頁端介面，並規劃於臨床或類臨床場域進行效能驗證。
          </p>
          <p class="text-slate-700">
            此計畫延續 iCPS Lab 在人工智慧、邊緣運算、智慧醫療與照護科技領域的研究基礎，預期可為智慧病房、長照機構與居家照護場域提供更具隱私保護、穩定性與實務導入潛力的智慧照護技術方案。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-consumer-electronics-contribution-award",
    date: "2026.07.02",
    tag: "學術榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "張萬榮教授榮獲中華民國消費電子學會「傑出貢獻獎」",
    img: "/images/consumer-electronics-contribution-award-group.jpg",
    imgAlt: "張萬榮教授榮獲中華民國消費電子學會傑出貢獻獎活動合影",
    imgAltEn: "Professor Wan-Jung Chang at the Taiwan Consumer Electronics Society award ceremony.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">The Taiwan Consumer Electronics Society (TCES) presented Professor Wan-Jung Chang of NKUST with its Outstanding Contribution Award on July 2, 2026. The award recognizes his research in AI, AIoT, healthcare, manufacturing and consumer electronics, as well as his academic service and work with industry.</p>
      <p class="mb-4 text-justify text-slate-700">Under Professor Chang’s direction, iCPS Lab has combined sensing, image recognition and edge AI in systems for care and other real-world settings. The lab will continue this work with clinical, academic and industry partners.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/consumer-electronics-contribution-award-presentation.jpg" alt="The ceremony presentation highlights Professor Chang’s research and contributions." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The ceremony presentation highlights Professor Chang’s research and contributions.</figcaption>
      </figure>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/consumer-electronics-contribution-award-trophy.jpg" alt="The TCES Outstanding Contribution Award trophy." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The TCES Outstanding Contribution Award trophy.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        國立高雄科技大學電子工程系暨智慧網宇實體系統實驗室（iCPS Lab）張萬榮教授，榮獲 <strong>中華民國消費電子學會</strong> 頒發 <strong>「傑出貢獻獎」</strong>，肯定其長期投入人工智慧、AIoT、智慧醫療、智慧製造與消費電子相關研究，以及對學術推動與產學合作的持續貢獻。
      </p>

      <p class="mb-6 text-slate-700">
        張萬榮教授長期致力於智慧網宇實體系統、邊緣人工智慧與跨域應用研究，並帶領 iCPS Lab 推動多項結合感測、影像辨識、醫療照護與智慧系統整合的研究成果。此次獲獎不僅是對個人研究能量與學術服務的肯定，也展現實驗室在 AIoT 與消費電子應用領域持續深耕的成果。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/consumer-electronics-contribution-award-presentation.jpg" alt="活動現場介紹張萬榮教授研究成果與傑出貢獻獎得獎事蹟" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：活動現場介紹張萬榮教授研究成果與得獎事蹟。
        </figcaption>
      </figure>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">獎項資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>獎項名稱：</strong>傑出貢獻獎</li>
            <li><strong>頒發單位：</strong>中華民國消費電子學會</li>
            <li><strong>獲獎人：</strong>國立高雄科技大學 張萬榮教授</li>
            <li><strong>頒獎日期：</strong>2026 年 7 月 2 日</li>
          </ul>
        </div>

        <figure class="max-w-2xl mx-auto overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
          <img src="/images/consumer-electronics-contribution-award-trophy.jpg" alt="中華民國消費電子學會傑出貢獻獎獎座" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
          <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
            圖：中華民國消費電子學會「傑出貢獻獎」獎座。
          </figcaption>
        </figure>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">持續推動 AIoT 與智慧應用研究</h3>
          <p class="text-slate-700">
            iCPS Lab 將持續投入人工智慧物聯網、智慧醫療、智慧照護、邊緣運算與消費電子應用研究，並透過跨域合作推動研究成果落地，讓工程技術在真實場域中創造更高的應用價值。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-nstc-undergrad-project-tsai-yiming",
    date: "2026.06.27",
    tag: "學生榮譽",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "恭喜 iCPS Lab 大三專題生蔡一銘獲國科會大專學生研究計畫補助",
    img: "/images/nstc-undergrad-project-2026-tsai-yiming.png",
    imgAlt: "蔡一銘同學通過國科會 115 年度大專學生研究計畫補助查詢結果",
    imgAltEn: "NSTC approval record for Yi-Ming Tsai’s undergraduate research project.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">Yi-Ming Tsai, a third-year iCPS Lab undergraduate advised by Professor Wan-Jung Chang, received an NSTC undergraduate research grant of NT$58,000. Project 115-2813-C-992-075-E runs from July 1, 2026, to February 28, 2027.</p>
      <p class="mb-4 text-justify text-slate-700">The project will evaluate the quality of older adults’ fitness movements using multi-stream spatiotemporal pose analysis and deep regression. Tsai will combine motion data, deep learning and sensing to develop a tool for assessing exercise form and fitness.</p>
      <p class="mb-4 text-justify text-slate-700">iCPS Lab encourages undergraduates to participate in research from the project stage, gaining experience in model design, data analysis and system integration. We congratulate Yi-Ming on the award.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        恭喜 iCPS Lab 大三專題生 <strong>蔡一銘</strong> 同學通過國科會 115 年度大專學生研究計畫補助，計畫題目為 <strong>「基於多流時空姿態分析與深度迴歸技術之銀髮族體適能品質偵測系統」</strong>，核定金額為 58,000 元，執行期間自 2026 年 7 月 1 日至 2027 年 2 月 28 日，指導教授為張萬榮教授。
      </p>

      <p class="mb-6 text-slate-700">
        本計畫結合多流時空姿態分析、深度學習與智慧感測技術，期望建立可協助評估銀髮族動作品質與體適能狀態的智慧系統。通過國科會審查，也代表蔡一銘同學的研究主題、方法規劃與執行潛力獲得肯定。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">計畫資訊</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>學生姓名：</strong>蔡一銘</li>
            <li><strong>計畫名稱：</strong>基於多流時空姿態分析與深度迴歸技術之銀髮族體適能品質偵測系統</li>
            <li><strong>計畫編號：</strong>115-2813-C-992-075-E</li>
            <li><strong>補助單位：</strong>國科會</li>
            <li><strong>指導教授：</strong>張萬榮教授</li>
            <li><strong>執行期間：</strong>2026/07/01 至 2027/02/28</li>
            <li><strong>核定金額：</strong>58,000 元</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">從專題走向研究實作</h3>
          <p class="text-slate-700 mb-3">
            iCPS Lab 長期投入 AIoT、智慧醫療、智慧照護、人體姿態辨識與邊緣 AI 應用研究，也鼓勵大學部學生從專題階段參與真實研究問題。透過實驗室的研究訓練，學生能逐步累積 AI 模型設計、資料分析、系統整合與跨域應用能力。
          </p>
          <p class="text-slate-700">
            再次恭喜蔡一銘同學，也期待本研究後續能在智慧照護與銀髮族健康評估應用上展現更多成果。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-medical-taiwan-ai-surgical-instrument-recognition",
    date: "2026.06.26",
    tag: "展覽動態",
    tagTheme: "text-cyan-800 bg-cyan-50 border-cyan-200",
    title: "iCPS Lab 於 2026 台灣國際醫療暨健康照護展展出 AI 外科手術器械識別技術",
    img: "/images/medical-taiwan-2026-group-photo.jpg",
    imgAlt: "iCPS Lab 團隊於 2026 台灣國際醫療暨健康照護展現場合影",
    imgAltEn: "iCPS Lab team members at Medical Taiwan 2026.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">At the invitation of Taiwan’s Intellectual Property Office, iCPS Lab presented its AI surgical instrument recognition technology at Medical Taiwan 2026. The lab developed the technology with Taiwan Adventist Hospital. Sanlih News covered the demonstration.</p>
      <p class="mb-4 text-justify text-slate-700">The system uses image recognition and a teaching interface to help newly assigned operating-room nurses learn to identify surgical instruments. It can also assist with checks before and after surgery. The associated invention patent is I907322.</p>
      <p class="mb-4 text-justify text-slate-700">The exhibition gave the team a chance to discuss training, patient safety and the pace of work in operating rooms with people who would use the technology.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/medical-taiwan-2026-technology-demo.jpg" alt="The team demonstrates instrument recognition and its uses in nursing education." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The team demonstrates instrument recognition and its uses in nursing education.</figcaption>
      </figure>
      <iframe src="https://www.youtube.com/embed/ou1L5Okv2eA" title="Sanlih News coverage of iCPS Lab’s surgical instrument recognition technology" class="w-full aspect-video" allowfullscreen></iframe>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        iCPS Lab 受 <strong>經濟部智慧財產局</strong> 邀請，於 <strong>2026 台灣國際醫療暨健康照護展</strong> 展出與 <strong>臺安醫院</strong> 合作開發的 <strong>AI 外科手術器械識別技術</strong>，將人工智慧研究成果帶到醫療照護與手術室教育訓練場域中展示。
      </p>

      <p class="mb-6 text-slate-700">
        本項技術可應用於醫院外科護理人員的手術器械識別教育訓練，並協助手術器械在術前與術後的清點檢核流程。透過 AI 影像辨識與系統化教學介面，期待降低臨床教學負擔，也讓新進護理人員能更有效率地熟悉手術器械與照護流程。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/medical-taiwan-2026-technology-demo.jpg" alt="iCPS Lab 於展場展示 AI 外科手術器械識別技術與系統成果" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：iCPS Lab 於 2026 台灣國際醫療暨健康照護展現場展示 AI 外科手術器械識別技術，分享智慧醫療與護理教育應用成果。
        </figcaption>
      </figure>

      <div class="relative w-full mb-6 overflow-hidden rounded-lg shadow-md" style="padding-top: 56.25%;">
        <iframe
          class="absolute top-0 left-0 w-full h-full"
          src="https://www.youtube.com/embed/ou1L5Okv2eA"
          title="三立新聞報導 iCPS Lab AI 外科手術器械識別技術"
          frameborder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen>
        </iframe>
      </div>

      <div class="space-y-6">
        <div class="border-l-4 border-cyan-500 pl-4">
          <h3 class="font-semibold text-cyan-700 mb-2">展出重點</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>展出活動：</strong>2026 台灣國際醫療暨健康照護展</li>
            <li><strong>邀請單位：</strong>經濟部智慧財產局</li>
            <li><strong>合作單位：</strong>臺安醫院</li>
            <li><strong>技術主題：</strong>AI 外科手術器械識別技術</li>
            <li><strong>專利資訊：</strong>發明專利證書號 I907322</li>
            <li><strong>媒體曝光：</strong>三立新聞採訪報導</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">從專利成果走向醫療照護應用</h3>
          <p class="text-slate-700 mb-3">
            對 iCPS Lab 而言，這次展出不只是專利成果的展示，更是把工程技術帶到真實醫療照護現場中被看見、被討論。手術室教育訓練涉及器械辨識、流程熟悉、病人安全與臨床工作節奏，這些都是智慧醫療系統設計時必須共同考量的關鍵因素。
          </p>
          <p class="text-slate-700">
            未來實驗室將持續推動 AIoT、智慧醫療、臨床教育科技與照護場域應用研究，並期待透過跨域合作，讓 AI 技術能更實際地支持醫療與護理人員的工作需求。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-international-nursing-summit-indonesia",
    date: "2026.06.18",
    tag: "國際交流",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "張萬榮教授赴印尼參與 International Nursing Summit 2026，分享 AI 智慧照護研究",
    img: "/images/international-nursing-summit-2026-keynote.jpg",
    imgAlt: "張萬榮教授於 International Nursing Summit 2026 交流活動現場",
    imgAltEn: "Professor Wan-Jung Chang at the International Nursing Summit 2026 in Indonesia.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">Professor Wan-Jung Chang traveled to Bandung, Indonesia, from June 15 to 18 to give an invited keynote at the International Nursing Summit 2026. He presented the lab’s work on ward sensing, detecting unusual behavior in bedridden older adults and the use of AI systems in hospital care.</p>
      <p class="mb-4 text-justify text-slate-700">A workshop based on the Stanford Biodesign Program examined how to identify unmet clinical needs and turn them into practical designs. Professor Chang also served as a guest professor for nursing students’ final project presentations, which included AI tools, platforms and apps for nursing education.</p>
      <p class="mb-4 text-justify text-slate-700">The delegation visited Universitas Negeri Jakarta (UNJ) and the Taiwan Education Center in Jakarta to discuss collaborative research and student exchange. The conversations highlighted the importance of understanding nursing workloads, patient safety and clinical workflows when introducing care technology. The lab welcomes international students and partners interested in AI, AIoT and nursing technology.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/international-nursing-summit-2026-unj-visit.jpg" alt="Professor Chang and the delegation visit Universitas Negeri Jakarta and the Taiwan Education Center." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">Professor Chang and the delegation visit Universitas Negeri Jakarta and the Taiwan Education Center.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        2026 年 6 月 15 日至 18 日，國立高雄科技大學電子工程系 iCPS Lab 張萬榮教授赴印尼萬隆，參與 <strong>International Nursing Summit 2026</strong>，並受邀擔任 Keynote Speech 講者，分享實驗室在 AI 智慧照護與醫療場域應用上的研究成果。
      </p>

      <p class="mb-6 text-slate-700">
        本次行程涵蓋專題演講、Workshop、護理學院學生專題交流，以及雅加達 Universitas Negeri Jakarta（UNJ）與 Taiwan Education Center 參訪。透過與護理、醫療照護、健康科技與學術研究領域夥伴的交流，也讓我們看見 AI、智慧照護與護理教育在東南亞地區的發展潛力。
      </p>

      <figure class="max-w-3xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/international-nursing-summit-2026-unj-visit.jpg" alt="張萬榮教授與團隊參訪 Universitas Negeri Jakarta 與 Taiwan Education Center" class="w-full h-auto block" loading="lazy" onerror="this.closest('figure').style.display='none';">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：張萬榮教授與團隊於印尼行程期間參訪 UNJ 與 Taiwan Education Center，交流智慧照護與跨國合作可能。
        </figcaption>
      </figure>

      <div class="space-y-6">
        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">交流重點</h3>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>Keynote Speech：</strong>分享 AI 智慧照護、病房環境感知、臥床長者異常行為偵測與醫院照護場域 AI 系統應用。</li>
            <li><strong>Workshop：</strong>以 Stanford Biodesign Program 為核心，討論如何從臨床與照護現場尋找 Unmet Needs，並轉化為可實作的創新方案。</li>
            <li><strong>學生專題交流：</strong>受邀擔任印尼護理學院學生期末專題報告客座教授，觀察 AI 工具、系統平台與 APP 在護理教育中的應用。</li>
            <li><strong>國際參訪：</strong>前往 UNJ 與 Taiwan Education Center 交流，建立後續跨國研究、學生交流與智慧照護合作的連結。</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">從技術展示走向場域合作</h3>
          <p class="text-slate-700 mb-3">
            對 iCPS Lab 而言，這次交流的意義不只是展示研究成果，更是將工程技術帶到真實醫療與護理場域中討論。智慧照護系統的設計，需要同時理解臨床流程、護理人員工作負擔、病人安全需求，以及系統導入後可能面對的實際情境。
          </p>
          <p class="text-slate-700 mb-3">
            未來實驗室將持續推動 AIoT、邊緣 AI、智慧醫療、照護感知與臨床場域應用研究，也期待與國際學生、研究夥伴與合作單位建立更多連結，共同探索智慧照護技術在真實世界中的應用價值。
          </p>
          <p class="font-semibold text-blue-800">
            Welcome international students and research partners who are interested in AI, smart healthcare, AIoT, and nursing technology to connect with iCPS Lab.
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-icme-ai-surgical-instrument-award",
    date: "2026.06.03",
    tag: "競賽佳績",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "iCPS Lab 於 2026 醫學教育研討會獲選傑出海報論文，為唯一非醫院獲獎團隊",
    img: "/images/icme-2026-award-ceremony.jpg",
    imgAlt: "iCPS Lab 團隊於 2026 醫學教育研討會獲選傑出海報論文合影",
    imgAltEn: "The iCPS Lab team at the 2026 medical education conference.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">On its first submission to the 2026 medical education conference hosted by Kaohsiung Medical University, iCPS Lab received an Excellent Poster Submission award. The conference received 72 posters, accepted 52 for presentation and recognized six. iCPS Lab was the only award recipient outside a hospital.</p>
      <p class="mb-4 text-justify text-slate-700">The poster described the design and implementation of an AI-assisted surgical instrument recognition system for competency-based nursing education. Developed with the Department of Nursing at Taiwan Adventist Hospital in Taipei, it gives new operating-room nurses a way to practice instrument identification. The team aims to reduce the time senior nurses spend teaching and help trainees become familiar with instruments and workflows.</p>
      <p class="mb-4 text-justify text-slate-700">The lab thanks the students and the hospital team for supporting the design and evaluation of the system.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/icme-2026-award-certificate.jpg" alt="The Excellent Poster Submission certificate from the 2026 medical education conference." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The Excellent Poster Submission certificate from the 2026 medical education conference.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        iCPS Lab 團隊首次投稿由高雄醫學大學主辦的 <strong>2026 醫學教育研討會</strong>，以作品 <strong>「AI輔助手術器械辨識教學系統於勝任能力導向護理教育之設計與實踐」</strong> 獲選 <strong>Excellent Poster Submission（傑出海報論文）</strong>，很高興獲得大會委員的肯定。
      </p>

      <p class="mb-6 text-slate-700">
        本次大會共收到 72 篇 Poster 稿件，其中 52 篇接受發表，最後選出 6 篇 Excellent Poster Submission。iCPS Lab 為本次 <strong>唯一獲獎的非醫院研究團隊</strong>，謝謝團隊同學的努力，也感謝合作場域在研究與驗證過程中的支持。
      </p>

      <figure class="max-w-2xl mx-auto mb-6 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
        <img src="/images/icme-2026-award-certificate.jpg" alt="2026 醫學教育研討會 Excellent Poster Submission 獎狀" class="w-full h-auto block" loading="lazy">
        <figcaption class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
          圖：iCPS Lab 以「AI輔助手術器械辨識教學系統於勝任能力導向護理教育之設計與實踐」獲選 Excellent Poster Submission（傑出海報論文）。
        </figcaption>
      </figure>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">作品亮點</h3>
          <p class="text-slate-700 mb-2">
            本篇論文與台北臺安醫院護理部合作，開發可用來協助外科手術房新進護理師進行手術器械辨識訓練的 AI 教育系統。系統除了可望大幅降低資深護理師的教學時間，也能縮短新進護理師熟悉器械辨識與流程訓練的學習時間。
          </p>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>作品題目：</strong>AI輔助手術器械辨識教學系統於勝任能力導向護理教育之設計與實踐</li>
            <li><strong>獲獎獎項：</strong>Excellent Poster Submission（傑出海報論文）</li>
            <li><strong>獲獎單位：</strong>國立高雄科技大學電子工程系 iCPS Lab</li>
            <li><strong>合作場域：</strong>台北臺安醫院護理部</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">跨域合作的肯定</h3>
          <p class="text-slate-700">
            這次獲獎不僅是對系統設計與研究成果的肯定，也代表 AI、智慧感測與醫學教育之間的跨域合作具備實際落地價值。未來 iCPS Lab 將持續推動智慧醫療、AI 教學輔助與臨床教育科技相關研究，讓工程研發能更貼近醫療現場與教學需求。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-itaoi-honorable-mention",
    date: "2026.05.30",
    tag: "學術發表",
    tagTheme: "text-purple-800 bg-purple-50 border-purple-200",
    title: "狂賀！iCPS Lab 團隊於 ITAOI 2026 榮獲佳作論文獎",
    img: "/images/itaoi-2026-team.jpg",
    imgAlt: "iCPS Lab 團隊於 ITAOI 2026 會場合影",
    imgAltEn: "The iCPS Lab team at ITAOI 2026.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">Twelve iCPS Lab master’s and undergraduate project students presented five papers at the 24th ITAOI conference, held May 29–31, 2026, at the Baoshan Campus of National Changhua University of Education. The conference received 403 submissions. The lab’s FitSense paper received an Honorable Mention Award.</p>
      <p class="mb-4 text-justify text-slate-700">FitSense combines hand and body skeletal pose recognition to help assess fitness exercises performed by older adults. The team credited on the paper included Wan-Jung Chang, Yi-Ming Tsai and Jian-Ping Su, with Professors <span lang="zh-TW">陳嬿今</span> and <span lang="zh-TW">李佳倫</span> of National Sun Yat-sen University as collaborators. The lab thanks the students and collaborating faculty for their work on the research and presentations.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/itaoi-2026-award.jpg" alt="The ITAOI 2026 Honorable Mention Award certificate for FitSense." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The ITAOI 2026 Honorable Mention Award certificate for FitSense.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        iCPS Lab 團隊參與第二十四屆離島資訊技術與應用研討會（ITAOI 2026），本次共帶領 12 位碩士班與大學部專題生發表五篇論文，並以論文 <strong>「FitSense：整合手部與身體骨幹姿態辨識之銀髮族體適能運動評估系統」</strong> 榮獲 <strong>Honorable Mention Award（佳作論文獎）</strong>。
      </p>

      <p class="mb-6 text-slate-700">
        ITAOI 2026 於 2026 年 5 月 29 日至 31 日在國立彰化師範大學寶山校區舉行。今年大會共收到 403 篇投稿，iCPS Lab 很榮幸能在眾多研究成果中獲得肯定，也感謝同學們的努力與跨校教授的指導。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-purple-500 pl-4">
          <h3 class="font-semibold text-purple-700 mb-2">得獎論文與團隊成員</h3>
          <p class="text-slate-700 mb-2">
            本次獲獎論文聚焦於銀髮族體適能運動評估，整合手部與身體骨幹姿態辨識技術，期望提供更智慧且易於應用的健康評估輔助工具。
          </p>
          <div class="my-4 overflow-hidden rounded border border-slate-200 bg-white shadow-sm">
            <img src="/images/itaoi-2026-award.jpg" alt="ITAOI 2026 Honorable Mention Award 獎狀" class="w-full h-auto block" loading="lazy" onerror="this.style.display='none';">
            <p class="px-4 py-3 text-sm text-slate-600 bg-slate-50 border-t border-slate-200">
              圖：FitSense 論文榮獲 ITAOI 2026 Honorable Mention Award（佳作論文獎），肯定團隊在智慧照護與姿態辨識應用上的研究成果。
            </p>
          </div>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>論文題目：</strong>FitSense：整合手部與身體骨幹姿態辨識之銀髮族體適能運動評估系統</li>
            <li><strong>獲獎學生：</strong>張萬榮、蔡一銘、蘇健平</li>
            <li><strong>合作教授：</strong>國立中山大學陳嬿今教授、李佳倫教授</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">持續推動跨校合作與智慧照護研究</h3>
          <p class="text-slate-700">
            感謝各位同學在研究、投稿與發表過程中的投入，也感謝跨校合作教授的指導與支持。iCPS Lab 將持續深耕 AI、姿態辨識與智慧照護相關研究，讓技術成果走向更具實用價值的應用場域。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-neihu-vocational-school-visit",
    date: "2026.05.21", 
    tag: "交流參訪",
    tagTheme: "text-purple-800 bg-purple-50 border-purple-200",
    title: "台北市立內湖高工電子科蒞臨參訪，iCPS Lab 展示 AI 跨域應用成果",
    img: "/images/visit-neihu-vs.jpg", 
    imgAlt: "內湖高工師生參訪實驗室合影與體驗實況",
    imgAltEn: "Neihu Vocational High School visitors with iCPS Lab members during the hands-on demonstrations.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">Students and teachers from the electronics program at Taipei Municipal Neihu Vocational High School visited NKUST’s Department of Electronics Engineering on the Jiangong Campus on May 21. iCPS Lab hosted the group on behalf of the department.</p>
      <p class="mb-4 text-justify text-slate-700">At three hands-on stations, visitors tried exercise guidance based on visual pose analysis, saw how AI can help identify lesions in medical images, and explored how de-identified sensor data can help monitor safety in older adults’ homes. The lab welcomed the students’ questions and invites those interested in electronics and AI to learn more about the department.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        今日，台北市立內湖高級工業職業學校（內湖高工）電子科師生團隊蒞臨國立高雄科技大學電子工程系（建工校區）進行參訪，iCPS Lab 非常榮幸代表系上接待，並展出近期的重點研究成果。
      </p>

      <p class="mb-6 text-slate-700">
        為了讓參訪的高中職同學們能親身感受人工智慧的魅力與實際應用，實驗室團隊特別安排了豐富的實機展示環節，讓同學們在聽取技術解說之餘，也能親自上陣體驗各項前瞻的 AI 代表性作品。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-purple-500 pl-4">
          <h3 class="font-semibold text-purple-700 mb-2">✨ 豐富的 AI 實作展示陣容</h3>
          <p class="text-slate-700 mb-2">
            本次參訪活動中，團隊帶領同學們輪流體驗了實驗室在智慧照護與智慧醫療領域的研發結晶，包含：
          </p>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>AI 體適能檢測：</strong> 結合視覺辨識分析動作姿態，體驗智慧化的運動引導。</li>
            <li><strong>AI 醫學影像病灶識別：</strong> 展現 AI 影像辨識在臨床醫療輔助上的精準度與應用潛力。</li>
            <li><strong>AI 照護安全偵測：</strong> 透過去識別化感測技術，了解如何兼顧隱私與高齡居家防護。</li>
          </ul>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">🎓 結語與展望</h3>
          <p class="text-slate-700">
            看到同學們在體驗過程中充滿好奇與熱情，正是我們持續落實科技教育的動力。如同我們粉專所說：「選高科大電子系就對了啦！」期盼透過本次交流，能激發高中職學子對科技領域的嚮往，也歡迎未來有更多優秀人才加入高科大電子系與 iCPS Lab 的行列。
          </p>
        </div>
      </div>
    `
 },
  {
    slug: "2026-atlife-expo-ai-care",
    date: "2026.05.14", 
    tag: "展覽動態",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "iCPS Lab 雙作品參展「2026 台灣輔具暨長期照護大展」，展現 AI 智慧照護研發能量",
    img: "/images/exhibition-atlife.jpg", 
    imgAlt: "2026台灣輔具暨長期照護大展參展合影",
    imgAltEn: "The iCPS Lab team at the 2026 Assistive Technology for Life exhibition.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">From May 14 to 17, iCPS Lab presented two projects at the 2026 Assistive Technology for Life exhibition at the Taipei Nangang Exhibition Center. The team joined NKUST’s smart care technology booth to demonstrate applications for safety and rehabilitation.</p>
      <p class="mb-4 text-justify text-slate-700">ToFEye uses 3D time-of-flight sensing and edge AI to recognize falls and unusual postures in bathrooms and send alerts. The depth sensor is designed to protect the privacy of patients and older adults in homes and care facilities.</p>
      <p class="mb-4 text-justify text-slate-700">FitMirror uses image recognition to track older adults’ skeletal movements during exercise and rehabilitation. It guides users through movement and helps them identify poor form that could lead to injury. Students and faculty demonstrated both systems and discussed their use with visitors and industry partners.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        2026 年 5 月 14 日至 17 日，iCPS Lab 團隊前往台北世貿南港展覽館，參與年度長照盛會「2026 台灣輔具暨長期照護大展」。
      </p>

      <p class="mb-6 text-slate-700">
        本次展期中，實驗室於國立高雄科技大學（NKUST）「智慧照護科技」主題攤位上，盛大展出兩項深耕已久的 AI 照護科技作品，分別對應「智慧照護安全」與「智慧照護復能」兩大長照關鍵核心，期盼透過 AI 技術解決高齡化社會的實務需求。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">🛡️ 智慧照護安全：ToFEye 系統</h3>
          <p class="text-slate-700">
            <strong>「ToFEye 基於3D飛時測距之AI浴廁異常姿態辨識系統」</strong><br>
            針對高風險的浴廁空間，本系統採用具備「去識別化」特性的 3D ToF 感測器，能在完全保護病患與長者隱私的前提下，透過 AI 邊緣運算即時偵測跌倒或異常姿態。一旦發生意外即可迅速通報，為居家與醫療機構的浴廁安全提供強力後盾。
          </p>
        </div>

        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">💪 智慧照護復能：FitMirror 系統</h3>
          <p class="text-slate-700">
            <strong>「FitMirror AI銀髮族體適能運動品質檢測系統」</strong><br>
            專為高齡者復健與日常運動設計，系統結合 AI 影像辨識技術，能精準捕捉並分析長者的運動骨架與姿態。除了引導正確的動作以提升運動品質，更能有效防範因姿勢錯誤造成的二次運動傷害，讓長輩們動得安心又健康。
          </p>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">👋 現場交流與展出</h3>
          <p class="text-slate-700">
            團隊同學與指導老師皆於展會現場親自為參觀民眾及產學界先進進行系統解說與實機展示。感謝大家對實驗室作品的肯定與回饋，未來我們也將持續在 AI 智慧醫療與照護領域投入研發量能！
          </p>
        </div>
      </div>
    `
  },
 {
    slug: "2026-student-project-competition-second-place",
    date: "2026.05.18", 
    tag: "競賽佳績",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "狂賀！實驗室團隊勇奪「2026年全國技專校院學生實務專題製作競賽」全國第二名",
    img: "/images/competition-second-place.jpg", 
    imgAlt: "2026全國技專院校實務專題實作競賽頒獎典禮合影",
    imgAltEn: "The iCPS Lab team at the national student project competition awards ceremony.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">iCPS Lab’s third-year undergraduates won national second place in the Computer Science and Communications category at the Ministry of Education’s 2026 practical project competition for technical colleges and universities. Their system for identifying outer- and middle-ear lesions and generating clinical reports competed in a field of more than 200 entries from across Taiwan, according to the final award announcement.</p>
      <p class="mb-4 text-justify text-slate-700">The iEarLM system uses instance segmentation to outline lesions, a medical knowledge base with retrieval-augmented generation (RAG), and a large language model to draft reports. NVIDIA edge computing and Jorjin AR glasses stream images with low latency, allowing trainees and attending physicians to share an examination view. The system has been introduced at Kaohsiung Chang Gung Memorial Hospital for clinical validation.</p>
      <p class="mb-4 text-justify text-slate-700">The team thanks the NKUST Department of Electronics Engineering and co-adviser Professor <span lang="zh-TW">林志學</span>. Dr. <span lang="zh-TW">吳靖農</span> of Kaohsiung Chang Gung Memorial Hospital assisted with the clinical data collection.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        決賽捷報！由教育部主辦之「2026全國技專院校實務專題實作競賽暨成果展」為期兩天的競賽與展覽圓滿落幕，恭喜 iCPS Lab 大三專題同學們勇奪「資工通訊群」全國第二名的殊榮！
      </p>

      <p class="mb-6 text-slate-700">
        本次獲獎作品為「中外耳病灶識別暨臨床診斷報告自動生成系統」。團隊在競爭極度激烈的資工通訊群中，從全國超過 200 件報名作品裡過關斬將、脫穎而出，展現了極高的研發量能與實作潛力。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">💡 獲獎作品簡介：iEarᴸᴹ 智慧耳科診療平台</h3>
          <p class="text-slate-700">
            本作品（iEarᴸᴹ）是一個整合人工智慧與擴增實境技術的診療與串流直播教育平台。系統透過 <strong>AI 影像識別（實例分割技術）</strong> 精準辨識中外耳病灶輪廓，並結合 <strong>RAG 醫學知識庫與 LLM 大語言模型</strong>，自動生成具備臨床可信度的診斷報告。同時，藉由串聯 NVIDIA 邊緣運算與佐臻 AR 智慧眼鏡，實現低延遲的醫療影像同步串流。這不僅能減輕醫師文書負擔，還能讓實習醫師與主治醫師透過 AR 眼鏡「共享視角」，大幅提升臨床協作與醫學教學效率，目前該系統亦已導入高雄長庚醫院進行臨床驗證。
          </p>
        </div>

        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">🏆 專題亮點與殊榮</h3>
          <p class="text-slate-700">
            能夠在全國頂尖作品中榮獲第二名，充分展現了實驗室在跨領域醫療科技應用的研發深度。系統成功整合了硬體穿戴裝置與先進的 AI 模型，為臨床診斷與醫學教學提供了極具潛力的智慧化解決方案。
          </p>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">🤝 特別感謝</h3>
          <p class="text-slate-700">
            專題能獲得如此佳績，除了高科大電子工程系的栽培，更要謝謝林志學老師的共同用心指導。同時，特別感謝高雄長庚醫院 吳靖農醫師 在臨床資料蒐集上給予的大力協助，讓系統的開發得以貼近最真實的醫療實務需求。
          </p>
        </div>
      </div>
    `
  },
 {
    slug: "2026-ustv-ai-smart-glasses-report",
    date: "2026.05.12", 
    tag: "媒體報導",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "非凡新聞專題報導：AI智慧眼鏡化身「電子導盲犬」！解析ToF感測與多模態技術突破",
    img: "", 
    imgAlt: "",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">USTV News released its feature on the AI smart glasses demonstrated by Professor Wan-Jung Chang and the iCPS Lab team. The report explores how the glasses could complement a cane or guide dog by converting information about obstacles ahead into audible cues for people with visual impairments.</p>
      <p class="mb-4 text-justify text-slate-700">The glasses combine image recognition and a multimodal model with an infrared camera and a time-of-flight (ToF) depth sensor. The camera captures details in dark areas, while the sensor measures the return time of infrared signals to estimate the distance and depth of nearby objects.</p>
      <p class="mb-4 text-justify text-slate-700">The sensing system can also track hand movements to manipulate virtual objects in AR. The team is exploring spatial interaction, first-person video streaming and applications in healthcare and remote care. The lab welcomes students and partners interested in this work.</p>
      <iframe src="https://www.youtube.com/embed/FYVEmAv1t38" title="USTV News feature on AI smart glasses, time-of-flight sensing and navigation assistance" class="w-full aspect-video" allowfullscreen></iframe>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        正式報導影片上線！非凡新聞台日前蒞臨高科大 iCPS Lab（智慧網宇實體系統實驗室）進行深度專題採訪，由張萬榮教授帶領團隊展示最新研發的「AI 智慧眼鏡」技術。看前瞻科技如何結合先進感測器，化身視障朋友的「電子導盲犬」，落實大學社會責任並為醫療照護領域帶來革命性的改變。
      </p>

      <div class="relative w-full mb-6 overflow-hidden rounded-lg shadow-md" style="padding-top: 56.25%;">
        <iframe 
          class="absolute top-0 left-0 w-full h-full"
          src="https://www.youtube.com/embed/FYVEmAv1t38" 
          title="YouTube video player" 
          frameborder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
          allowfullscreen>
        </iframe>
      </div>

      <div class="space-y-6">
        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">🦮 核心功能：視障族群的「電子導盲犬」</h3>
          <p class="text-slate-700">
            長久以來，視障人士多半仰賴導盲杖或導盲犬，但在反應速度、精準度與便利性上仍有侷限。本實驗室將 AI 眼鏡結合<strong>「多模態大模型」</strong>，能透過影像辨識即時分析前方障礙物，並將環境資訊<strong>「轉換成聲音」</strong>，讓視障者透過聽覺掌握路況。未來發展更朝向空間即時互動與第一視角影像串流邁進。
          </p>
        </div>

        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">👁️‍🗨️ 突破性的空間感測技術</h3>
          <p class="text-slate-700 mb-2">
            這項技術的視覺系統超越了傳統平面影像，主要整合以下核心技術，讓系統能全面且精準地理解周遭環境：
          </p>
          <ul class="list-disc list-inside text-slate-700 space-y-1 ml-2">
            <li><strong>紅外線相機：</strong>專門用來捕捉環境中的影像暗部與細節。</li>
            <li><strong>飛時測距雷達（ToF）與深度感測：</strong>主動向環境發射紅外線訊號，利用訊號反彈時間差描繪出不同深度的圖像，藉此精準測量物體的距離與立體深度。</li>
          </ul>
        </div>

        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">🖐️ 手勢與空間控制延伸應用</h3>
          <p class="text-slate-700">
            當這套高精度的感測技術應用在 AR 或智慧眼鏡上時，除了探測外部環境，同時也能精準偵測使用者的<strong>手部移動與手勢</strong>。這讓系統得以實現對不同虛擬物件的操作與空間移動控制，充分展現實驗室在軟硬體系統整合上的研發實力。
          </p>
        </div>

        <div class="border-l-4 border-blue-500 pl-4 bg-blue-50/50 p-3 rounded-r-lg">
          <h3 class="font-semibold text-blue-800 mb-2">🚀 總結與未來展望：落實智慧照護與系統落地</h3>
          <p class="text-slate-700">
            透過本次非凡新聞的報導，充分展現了 iCPS Lab <strong>「不只做 AI 模型，更打造可運作、可落地系統」</strong> 的核心精神。從 ToF 深度感測到多模態大模型的跨域整合，這款 AI 智慧眼鏡不僅是視障導航技術的一大突破，相關感測技術未來也將持續推廣至智慧醫療與遠端照護等場域，讓學術研究成果真正走入應用、造福社會。歡迎對前瞻虛實整合系統有熱忱的學子與產學夥伴加入及洽談合作！
          </p>
        </div>
      </div>
    `
 },
  {
    slug: "2026-ustv-ar-glasses-tof-interview",
    date: "2026.04.21", 
    tag: "媒體報導",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "非凡新聞台專訪！聚焦實驗室「AR智慧眼鏡」與「ToF感測技術」研究成果",
    img: "/images/media-ustv-interview.jpg", 
    imgAlt: "非凡電視台記者至實驗室進行採訪",
    imgAltEn: "USTV reporters interview the iCPS Lab team on the Jiangong Campus.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">A USTV News crew visited iCPS Lab in NKUST’s Department of Electronics Engineering on the Jiangong Campus on April 21. Students demonstrated the lab’s AR smart glasses and time-of-flight (ToF) sensing research on camera.</p>
      <p class="mb-4 text-justify text-slate-700">The interview focused on how these technologies can assist people with visual impairments while walking and support work in healthcare settings. At the time of the visit, USTV expected to air the feature in mid-May.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        感謝非凡電視台（非凡新聞台）蒞臨高科大建工校區電子工程系 ICPS Lab 進行專題採訪！
      </p>

      <p class="mb-6 text-slate-700">
        今日非凡新聞台記者團隊特別來到實驗室，針對我們近期的重點研究成果進行深度報導。同學們在鏡頭前大方操作展示，展現了平時扎實的實作心血，準備好要在電視上亮相啦！
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">🔬 採訪核心技術與應用</h3>
          <p class="text-slate-700">
            本次採訪主要聚焦於實驗室的兩項前瞻技術：<strong>「AR智慧眼鏡」</strong>與<strong>「ToF感測技術」</strong>。報導深入探討了團隊如何將這些技術實際落地，應用於<strong>「視障朋友行走安全」</strong>輔助以及<strong>「醫療照護」</strong>等兩大重要領域，展現科技結合人文關懷的實用價值。
          </p>
        </div>

        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">📺 播出資訊預告</h3>
          <p class="text-slate-700">
            精彩的專題採訪內容預計將於 <strong>五月中旬</strong> 在非凡新聞台正式播出。屆時歡迎大家鎖定頻道，一起見證實驗室師生團隊的研究成果與專業展現！
          </p>
        </div>

      </div>
    `
 },
 {
    slug: "2026-student-project-competition-finalist",
    date: "2026.04.17", 
    tag: "競賽佳績",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "狂賀！實驗室團隊入圍「2026年全國技專校院學生實務專題製作競賽」決賽",
    img: "/images/competition-shortlist.png", 
    imgAlt: "全國技專校院實務專題競賽入圍名單",
    imgAltEn: "Finalist list for the national practical project competition for technical colleges and universities.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">iCPS Lab advanced to the final of the Ministry of Education’s 2026 national practical project competition for students at technical colleges and universities. Of 1,167 entries nationwide, 137 reached the final.</p>
      <p class="mb-4 text-justify text-slate-700">In Group C, Computer Science and Communications, eight of 83 entries qualified. The lab was one of three NKUST teams selected in that category. The students were preparing to demonstrate their project at the final beginning May 14. The team thanks its advisers, including co-adviser Professor <span lang="zh-TW">林志學</span>, for their guidance.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        狂賀！ICPS Lab 專題團隊傳來捷報，成功晉級教育部主辦之「2026年全國技專校院學生實務專題製作競賽暨成果展」決賽！
      </p>

      <p class="mb-6 text-slate-700">
        本次競賽全國總報名件數高達 1,167 件，最終僅 137 件入圍決賽。我們的參賽作品在競爭激烈的「C.資工通訊群」共 83 件報名作品中脫穎而出，成為全國僅有的 8 組決賽隊伍之一。除了肯定同學們這段時間的努力與心血，也特別感謝林志學教授的共同用心指導。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">🏆 競賽殊榮</h3>
          <p class="text-slate-700">
            「全國技專校院學生實務專題製作競賽」為技職體系年度指標性賽事，團隊能從同群 83 件作品中擠進「資工通訊群」全國僅八個名額的窄門（錄取率不到 10%），充分展現了實驗室堅強的實作與研發能力。
          </p>
        </div>

        <div class="border-l-4 border-amber-500 pl-4">
          <h3 class="font-semibold text-amber-700 mb-2">🎯 決賽展望與備戰</h3>
          <p class="text-slate-700">
            全國決賽將於 5 月 14 日盛大登場。特別的是，本次高科大共有三組優秀隊伍入圍同群集決賽，即將上演頂尖對決的「網內互打」。團隊將持續精進作品，期盼在決賽中再創佳績、為校爭光！
          </p>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">🤝 特別感謝</h3>
          <p class="text-slate-700">
            專題成果得以完美呈現，特別感謝指導教授們的傾囊相授與林志學教授的共同指導，帶領學生將理論轉化為具體的實務應用。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-japan-patent-tongue-rehabilitation",
    date: "2026.04.16",
    tag: "專利核准",
    tagTheme: "text-rose-800 bg-rose-50 border-rose-200",
    title: "捷報！實驗室榮獲第一件日本發明專利「舌部追蹤方法及其舌肌復健系統」",
    img: "/images/japan-patent-certificate.jpg", 
    imgAlt: "日本發明專利特許證",
    imgAltEn: "The Japanese patent certificate for the tongue tracking and rehabilitation system.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">iCPS Lab received its first Japanese invention patent for a tongue tracking method and tongue-muscle rehabilitation system. The patent’s Japanese title is <span lang="ja">舌部追跡法とその舌筋リハビリテーションシステム</span>. The system combines tracking technology and human-factors design to make rehabilitation exercises interactive.</p>
      <p class="mb-4 text-justify text-slate-700">The lab thanks the collaborating team at Kaohsiung Medical University. Professor <span lang="zh-TW">歐陽昆</span> contributed the interactive game scenarios and screen designs, drawing on users’ needs during implementation. NKUST provided full funding for the Japanese patent application and subsequent maintenance.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        ICPS Lab 迎來重大突破，榮獲實驗室第一件「日本發明專利」！本項專利名稱為「舌部追蹤方法及其舌肌復健系統」（舌部追跡法とその舌筋リハビリテーションシステム）。
      </p>

      <p class="mb-6 text-slate-700">
        本系統結合了跨領域的專業技術與人因工程設計，旨在提供更完善且具互動性的復健體驗，為智慧醫療與復健科技再添一筆重要成果。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-rose-500 pl-4">
          <h3 class="font-semibold text-rose-700 mb-2">🤝 跨域團隊合作</h3>
          <p class="text-slate-700">
            這項專利的誕生，特別感謝<strong>高雄醫學大學</strong>研究團隊的共同努力。同時，也深謝<strong>歐陽昆教授</strong>在系統實作過程中，針對使用者人因工程，提供了專業的互動遊戲腳本與畫面設計，讓復健系統更貼近使用者需求。
          </p>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">🏫 感謝學校鼎力支持</h3>
          <p class="text-slate-700">
            國際專利的申請與維護需要龐大的資源，特別感謝學校（國立高雄科技大學）提供了本專利申請與後續維護的「全額補助」，讓實驗室的研發成果得以順利取得國際專利保護，躍上國際舞台。
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-icct-pacific-papers",
    date: "2026.03.31",
    tag: "學術發表",
    tagTheme: "text-purple-800 bg-purple-50 border-purple-200",
    title: "狂賀！實驗室大四同學赴日參加 2026 IEEE ICCT-Pacific 國際研討會，成功發表兩篇論文",
    img: "/images/icct2026-group.jpg",
    imgAlt: "實驗室師生於日本山口大學 ICCT-Pacific 2026 研討會現場合影",
    imgAltEn: "iCPS Lab faculty and students at ICCT-Pacific 2026 at Yamaguchi University, Japan.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">On March 29, iCPS Lab final-year undergraduates gave two oral presentations at the 2026 IEEE 2nd International Conference on Consumer Technology – Pacific (ICCT-Pacific 2026), held at Yamaguchi University’s Yoshida Campus in Japan.</p>
      <p class="mb-4 text-justify text-slate-700"><strong>PigView: A Minimum Bounding-Box Pig Weight Estimation System Using Artificial Intelligence Deep Learning.</strong> The team used deep learning and minimum bounding boxes to estimate pigs’ weight, with the aim of reducing the need for physical handling in farm management.</p>
      <p class="mb-4 text-justify text-slate-700"><strong>iNoodle: An Artificial Intelligence Seasoning-Packet Recognition System Applied to Packaged Dried Noodle Production Line.</strong> This system inspects seasoning packets using image recognition to support quality control and packaging efficiency on dried noodle production lines.</p>
      <p class="mb-4 text-justify text-slate-700">The conference gave the students an opportunity to present their project work and discuss it with researchers from other countries.</p>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/icct2026-pigview.jpg" alt="A student presents the PigView paper at ICCT-Pacific." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">A student presents the PigView paper at ICCT-Pacific.</figcaption>
      </figure>
      <figure class="max-w-4xl mx-auto my-6">
        <img src="/images/icct2026-inoodle.jpg" alt="The iNoodle oral presentation at ICCT-Pacific." class="w-full h-auto rounded-lg" loading="lazy">
        <figcaption class="mt-2 text-sm text-slate-600">The iNoodle oral presentation at ICCT-Pacific.</figcaption>
      </figure>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        本實驗室大四專題生於 2026 年 3 月 29 日，前往日本山口大學（Yamaguchi University, Yoshida Campus, Yamaguchi, Japan），參加 <strong>2026 IEEE 2nd International Conference on Consumer Technology – Pacific (ICCT-Pacific 2026)</strong> 國際研討會，並成功進行兩篇論文的口頭發表！
      </p>

      <p class="mb-6 text-slate-700">
        本次發表的兩篇論文皆展現了實驗室在人工智慧與影像辨識技術上的扎實應用，從智慧農業的精準測量到智慧製造的自動化品質控管，深獲與會學者肯定。發表的兩篇論文題目與現場實況如下：
      </p>

      <div class="space-y-6">
        <div class="border border-slate-200 bg-slate-50 rounded p-5 border-l-4 border-l-purple-500">
          <h3 class="font-bold text-purple-800 mb-2 leading-tight">
            📄 PigView: A Minimum Bounding-Box Pig Weight Estimation System Using Artificial Intelligence Deep Learning
          </h3>
          <p class="text-slate-700 mb-4 text-sm">
            本研究提出一套名為 PigView 的系統，利用人工智慧深度學習技術，透過最小邊界框來精準估測豬隻重量，期能為智慧農業帶來更高效、低接觸的飼養管理方案。
          </p>
          <div class="w-full bg-slate-200 rounded overflow-hidden flex justify-center items-center relative aspect-video border border-slate-200 mt-3">
            <img src="/images/icct2026-pigview.jpg" alt="PigView 論文發表實況" class="w-full h-full object-cover absolute inset-0 z-10" onerror="this.style.display='none';">
            <span class="text-slate-500 font-medium z-0">[ PigView 報告現場照片 ]</span>
          </div>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-5 border-l-4 border-l-purple-500">
          <h3 class="font-bold text-purple-800 mb-2 leading-tight">
            📄 iNoodle: An Artificial Intelligence Seasoning-Packet Recognition System Applied to Packaged Dried Noodle Production Line
          </h3>
          <p class="text-slate-700 mb-4 text-sm">
            針對包裝乾麵生產線，團隊開發了 iNoodle 人工智慧調味包辨識系統，透過自動化影像辨識技術，提升生產線的品質控管與包裝效率，展現 AI 落地產線的實力。
          </p>
          <div class="w-full bg-slate-200 rounded overflow-hidden flex justify-center items-center relative aspect-video border border-slate-200 mt-3">
            <img src="/images/icct2026-inoodle.jpg" alt="iNoodle 論文發表實況" class="w-full h-full object-cover absolute inset-0 z-10" onerror="this.style.display='none';">
            <span class="text-slate-500 font-medium z-0">[ iNoodle 報告現場照片 ]</span>
          </div>
        </div>
      </div>

      <p class="mt-6 text-slate-700">
        這次遠赴日本參加國際研討會，對大四同學來說是非常難得且寶貴的經驗，不僅能將專題成果推向國際舞台，更能與各國學者進行學術交流，拓展國際視野。再次恭喜同學們順利完成發表！
      </p>
    `
  },
  {
    slug: "2026-dsp-competition-celebration",
    date: "2026.03.15",
    tag: "活動花絮",
    tagTheme: "text-emerald-800 bg-emerald-50 border-emerald-200",
    title: "實驗室慶功聚餐！狂賀「第21屆數位訊號處理創思設計競賽」榮獲一亞三佳作",
    img: "/images/momo-paradise-dinner.jpg",
    imgAlt: "ICPS Lab 實驗室成員於 MO-MO-PARADISE 慶功聚餐大合照",
    imgAltEn: "iCPS Lab members at their celebration dinner at MO-MO-PARADISE.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">Professor Chang invited iCPS Lab members to dinner to celebrate their results at the 21st Digital Signal Processing Creative Design Competition. The teams received one second-place award and three honorable mentions.</p>
      <p class="mb-4 text-justify text-slate-700">Over sukiyaki at MO-MO-PARADISE, the students shared what it took to move from their first ideas to working demonstrations and the final competition. The dinner gave them time to thank one another and pass those experiences on to fellow lab members.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        為了慶祝實驗室團隊在「第21屆數位訊號處理創思設計競賽」中取得優異成績，張教授特別舉辦了慶功聚餐，慰勞大家這段時間備賽的辛勞！
      </p>

      <p class="mb-6 text-slate-700">
        在此次競賽中，ICPS Lab 團隊展現了扎實的研發實力與創新思維，一舉斬獲了<strong>一個第二名（亞軍）</strong>以及<strong>三個佳作</strong>的亮眼殊榮。這份佳績不僅是對參賽同學們技術能力的肯定，更是實驗室全體成員互相支持、共同努力的成果。
      </p>

      <div class="space-y-6">
        <div class="border border-slate-200 bg-slate-50 rounded p-4 border-l-4 border-l-emerald-500">
          <h3 class="font-semibold text-emerald-800 mb-2">🥩 歡聚壽喜燒：共享榮耀與傳承經驗</h3>
          <p class="text-slate-700 mb-2">
            賽後，大家帶著輕鬆愉快的心情一同前往 MO-MO-PARADISE 享用豐盛的壽喜燒。席間氣氛熱絡，參賽團隊熱情分享了從發想、實作到最終上場比賽的甘苦談與寶貴經驗。
          </p>
          <p class="text-slate-700">
            這次的小聚餐不僅讓平時埋首於研究的大家得以放鬆身心，也讓實驗室成員間的感情更加緊密。吃飽喝足後，我們將帶著滿滿的動力回到實驗室，期許未來 ICPS Lab 能持續突破自我，在各項挑戰中再創佳績！
          </p>
        </div>
      </div>
    `
  },
  {
    slug: "2026-website-launch",
    date: "2026.03.01",
    tag: "系統公告",
    tagTheme: "text-blue-800 bg-blue-50 border-blue-200",
    title: "ICPS Lab 官方網站正式上線",
    img: "/images/news-placeholder.jpg",
    imgAlt: "實驗室大合照",
    imgAltEn: "A group photo of iCPS Lab members.",
    contentEn: `
      <p class="mb-4 text-justify text-slate-700">iCPS Lab has launched its official website. Visitors can meet the research team, find the latest lab news and learn about its work in the Artificial Intelligence of Things (AIoT), edge computing and intelligent systems.</p>
      <p class="mb-4 text-justify text-slate-700">The lab will continue to publish news and updates here.</p>
    `,
    content: `
      <p class="text-base font-semibold text-slate-900 mb-4">
        ICPS Lab 智慧網宇實體系統實驗室官方網站正式啟用。
      </p>

      <p class="mb-6 text-slate-700">
        本網站將作為實驗室對外資訊與交流平台，提供成員介紹與最新消息更新。
      </p>

      <div class="space-y-6">
        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">📡 平台內容</h3>
          <p class="text-slate-700">
            提供實驗室成員資訊與最新動態，讓訪客能快速了解 ICPS Lab 的研究團隊與發展。
          </p>
        </div>

        <div class="border-l-4 border-blue-500 pl-4">
          <h3 class="font-semibold text-blue-700 mb-2">🧪 研究領域</h3>
          <p class="text-slate-700">
            涵蓋人工智慧物聯網（AIoT）、邊緣運算及智慧應用等相關研究方向。
          </p>
        </div>

        <div class="border border-slate-200 bg-slate-50 rounded p-4">
          <h3 class="font-semibold text-slate-800 mb-2">📢 後續更新</h3>
          <p class="text-slate-700">
            未來將持續於本站發布實驗室最新消息與相關資訊，歡迎定期關注。
          </p>
        </div>
      </div>
    `
  },
  {
    isPinned: true, // 🌟 新增這一行：只要設定為 true 就可以將此新聞置頂！
    slug: "2026-master-student-recruitment",
    date: "2026.03.01",
    tag: "招生資訊",
    tagTheme: "text-amber-800 bg-amber-50 border-amber-200",
    title: "熱烈招收博士生、碩士生與大學部專題生，歡迎加入 iCPS Lab 研究團隊！",
    img: "",
    imgAlt: "",
    content: `
      <p class="text-base font-bold text-slate-900 mb-4">
        iCPS Lab 智慧型網宇實體系統實驗室持續招收對人工智慧、智慧物聯網、智慧醫療、邊緣運算、智慧製造、擴增實境，以及 Agentic AI / AI Agents 應用有興趣的博士生、碩士生與大學部專題生。
      </p>

      <a href="/about#lab-intro" class="inline-block mb-4 font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
        觀看實驗室介紹影片（4:42）
      </a>

      <div class="mb-4">
        <h4 class="font-bold text-blue-800 mb-2 border-l-2 border-blue-500 pl-2">🔬 實驗室重點研究方向：</h4>
        <p>
          在本實驗室，你將有機會參與大型產學合作計畫，並將 AI 技術實際導入產業與醫療照護場域。
          我們目前的研究涵蓋：智慧物聯網 (AIoT) 與邊緣 AI、醫療影像分析、穿戴式生理訊號辨識、
          智慧照護、智慧製造瑕疵檢測、擴增實境 (AR) 協作系統，以及結合多代理協作、自動化流程、工具使用與人機互動的 Agentic AI 系統應用。
        </p>
      </div>

      <div class="mb-4">
        <h4 class="font-bold text-blue-800 mb-2 border-l-2 border-blue-500 pl-2">💡 我們能提供給你：</h4>
        <ul class="list-disc list-inside space-y-1 pl-2 text-slate-700">
          <li>依參與計畫表現，提供<span class="font-bold text-amber-700">優渥的每月計畫津貼</span>。</li>
          <li>豐富的硬體資源：多台高階 GPU 伺服器、AR/VR 設備、多元感測器與開發板。</li>
          <li>扎實的實作訓練與產學接軌經驗，累積從資料處理、模型訓練、系統整合到成果展示的完整能力。</li>
          <li>參與國科會計畫、產學合作、競賽、專利、論文發表與實際場域驗證的機會。</li>
          <li>融洽的實驗室氛圍與不定期聚餐活動。</li>
        </ul>
      </div>

      <div class="bg-blue-50 p-4 rounded border border-blue-100 mb-4">
        <h4 class="font-bold text-slate-900 mb-2">📩 面談報名方式：</h4>
        <p>
          歡迎具備電機、資工、醫工或相關科系背景，且對軟硬體整合與實作研究有熱忱的同學加入。意者請將您的 
          <strong class="text-blue-700">1. 個人簡歷</strong>、
          <strong class="text-blue-700">2. 歷年成績單</strong> 與 
          <strong class="text-blue-700">3. 專題報告、GitHub、競賽或相關作品(若有)</strong> 
          寄至張教授信箱：
          <a href="mailto:allenchang@nkust.edu.tw" class="text-blue-600 hover:underline">
            allenchang@nkust.edu.tw
          </a>
        </p>
        <p class="text-xs text-slate-500 mt-2">
          ※ 信件主旨請註明：「[加入實驗室] 姓名 - 博士生/碩士生/專題生」，我們收到後將盡快與您安排實驗室參觀與面談時間！
        </p>
      </div>

      <div class="text-sm text-slate-600">
        👉 若對實驗室生活、研究內容或申請流程有其他疑問，
        歡迎參考我們的常見問題：
        <a href="https://icps-lab.com/faq" target="_blank" class="text-blue-600 hover:underline font-medium">
          ICPS Lab FAQ
        </a>
      </div>
    `,
    contentEn: `
      <p class="text-base font-bold text-slate-900 mb-4">
        The iCPS Lab, Intelligent Cyber-Physical Systems Laboratory, is recruiting PhD students, master's students, and undergraduate project students who are interested in artificial intelligence, AIoT, smart healthcare, edge computing, smart manufacturing, augmented reality, and Agentic AI / AI Agents applications. International students are also very welcome to contact us.
      </p>

      <a href="/en/about#lab-intro" class="inline-block mb-4 font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
        Watch the lab introduction (4:42)
      </a>

      <div class="mb-4">
        <h4 class="font-bold text-blue-800 mb-2 border-l-2 border-blue-500 pl-2">Research Focus</h4>
        <p>
          In our lab, you will have opportunities to join large-scale industry-academia collaboration projects and apply AI technologies in real industrial and healthcare settings.
          Our current research areas include AIoT and edge AI, medical image analysis, wearable physiological signal recognition,
          smart care, smart manufacturing defect detection, augmented reality (AR) collaboration systems, and Agentic AI system applications that combine multi-agent collaboration, workflow automation, tool use, and human-computer interaction.
        </p>
      </div>

      <div class="mb-4">
        <h4 class="font-bold text-blue-800 mb-2 border-l-2 border-blue-500 pl-2">What We Offer</h4>
        <ul class="list-disc list-inside space-y-1 pl-2 text-slate-700">
          <li>A <span class="font-bold text-amber-700">competitive monthly project stipend</span>, based on project participation and performance.</li>
          <li>Rich hardware resources, including multiple high-end GPU servers, AR/VR devices, diverse sensors, and development boards.</li>
          <li>Solid hands-on training and industry-academia experience, covering data processing, model training, system integration, and result presentation.</li>
          <li>Opportunities to participate in NSTC projects, industry-academia collaborations, competitions, patent development, paper publication, and real-world field validation.</li>
          <li>A friendly lab atmosphere with occasional group meals and lab activities.</li>
        </ul>
      </div>

      <div class="bg-blue-50 p-4 rounded border border-blue-100 mb-4">
        <h4 class="font-bold text-slate-900 mb-2">Interview Application</h4>
        <p>
          Students with backgrounds in electrical engineering, computer science, biomedical engineering, or related fields, and with enthusiasm for hardware-software integration and hands-on research, are welcome to apply. If interested, please send your
          <strong class="text-blue-700">1. CV or resume</strong>,
          <strong class="text-blue-700">2. academic transcripts</strong>, and
          <strong class="text-blue-700">3. project report, GitHub profile, competition records, or related portfolio, if available</strong>
          to Prof. Chang:
          <a href="mailto:allenchang@nkust.edu.tw" class="text-blue-600 hover:underline">
            allenchang@nkust.edu.tw
          </a>
        </p>
        <p class="text-xs text-slate-500 mt-2">
          Please use the email subject line: "[Join iCPS Lab] Name - PhD Student / Master's Student / Undergraduate Project Student". After receiving your message, we will contact you as soon as possible to arrange a lab visit and interview.
        </p>
      </div>

      <div class="text-sm text-slate-600">
        If you have questions about lab life, research topics, or the application process,
        please refer to our FAQ:
        <a href="/en/faq" class="text-blue-600 hover:underline font-medium">
          iCPS Lab FAQ
        </a>
      </div>
    `
  }
];
