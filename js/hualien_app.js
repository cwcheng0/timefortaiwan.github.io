/* ==========================================================================
   TIME FOR HUALIEN · 黃金軸帶慢旅手帖 (Bilingual Interactive Controller)
   ========================================================================== */

(function () {
  "use strict";

  const photoUrl = (filename) => `img/hualien/${encodeURIComponent(filename)}`;

  /* ---------- UI Static Copy Dictionary ---------- */
  const I18N = {
    zh: {
      pageTitle: "花蓮黃金軸帶二日慢旅手帖｜TIME FOR HUALIEN · Golden Axis",
      brandKicker: "TIME FOR HUALIEN · ROUTE 02",
      brandTitle: "黃金軸帶慢旅手帖",
      navStory: "五色軸帶",
      navRoute: "行旅路線",
      navItinerary: "二日手帖",
      navGallery: "風土影像",
      navTips: "慢旅叮嚀",

      heroBadgeRoute: "路線二｜黃金軸帶 GOLDEN AXIS",
      heroBadgePlaces: "玉里鎮 · 卓溪鄉 · 富里鄉",
      heroTitle: "花蓮黃金軸帶二日慢旅手帖",
      heroSubtitle:
        "稻浪里山 × 泥火山鹽滷豆腐 × 布農部落遷徙記憶。乘著東線自強號走進南花蓮縱谷，從全台首座有機村到循環農業與山林餐桌，以不疾不徐的步調閱讀土地的豐饒故事。",
      metaZoneLabel: "軸帶範圍",
      metaZoneValue: "玉里 · 卓溪 · 富里",
      metaRailLabel: "往返鐵道",
      metaRailValue: "去 408 / 回 439 自強號",
      metaStayLabel: "夜宿溫泉",
      metaStayValue: "瑞穗蜜滋賀溫泉飯店",
      metaThemeLabel: "風土關鍵字",
      metaThemeValue: "ESG契作 · 循環農業 · 布農",
      heroCta: "展開二日行程手帖 ↓",

      storyKicker: "PROLOGUE · 區域農遊軸帶故事",
      storyTitle: "從單點觀光到一條有故事線的「風土軸帶」",
      storyLead:
        "花蓮縣政府將全縣的休閒農業與農村資源依地理位置與風土脈絡劃分為五條色彩軸帶——翠綠、碧藍、琥珀、黃金、湛藍。每條軸帶串聯 2 至 4 個鄉鎮市，將分散的農場、部落與職人手作織成一張完整的慢旅地圖。",
      storyQuote:
        "「遊客不再只是短暫停留某個單一景點，而是沿著一條有主題、有呼吸感的『軸帶』前行——看見有機稻浪如何與企業 ESG 相遇，聽見石磨與泥火山鹽滷如何凝結土地的滋味，並在布農族迪娜的菜園裡觸摸祖先帶下山的種子。」",
      storySourceLabel: "故事脈絡來源：",
      storySourceLink: "PeoPo 公民新聞 #866541〈花蓮縣農業處區域農遊軸帶結合農場與觀光旅遊〉",
      polaroid1: "羅山草原竹構地景｜流變的棲居",
      polaroid2: "古法手作｜羅山泥火山鹽滷豆腐",

      axesKicker: "FIVE-COLOR TERROIR MAP",
      axesTitle: "花蓮五大區域農遊軸帶全覽",

      routeKicker: "JOURNEY ARC · 行旅動線",
      routeTitle: "兩天一夜，沿著縱谷金線向南慢行",
      routeLead:
        "清晨從台北出發，越過中央山脈與太平洋之間的縱谷走廊，在富里羅山、瑞穗溫泉、玉里東豐與卓溪卓麓之間，完成一趟產地到心靈的循環旅程。",

      itinKicker: "FIELD JOURNAL · 二日慢旅手帖",
      itinTitle: "路線二｜黃金軸帶完整行程時間軸",
      itinLead:
        "收錄每日確切班次、農村體驗、風土餐桌與在地故事現場，點擊照片可放大檢視實地影像。",
      filterAllDays: "全部行程（Day 1–2）",
      filterDay1: "Day 1｜羅山有機村",
      filterDay2: "Day 2｜東豐與卓溪",
      printBtn: "🖨 列印／存為手帖 PDF",

      galleryKicker: "PHOTO FIELD NOTES · 風土影像手帖",
      galleryTitle: "實地踏查寫真紀錄",
      galleryLead:
        "來自玉里、富里羅山、卓溪部落與瑞穗溫泉的真實影像紀實，依主題篩選瀏覽，點擊任何照片即可開啟燈箱檢視。",

      tipsKicker: "SLOW TRAVEL NOTES · 慢旅小叮嚀",
      tipsTitle: "出發前的縱谷風土行囊筆記",
      tipsLead:
        "延續慢旅手帖的貼心傳統，為你整理南花蓮縱谷的天氣穿著、溫泉禮儀、部落共學與軸帶伴手禮筆記。",

      footerBrand: "TIME FOR HUALIEN · 花蓮黃金軸帶慢旅手帖",
      footerDesc:
        "以慢旅手帖的編輯視角呈現花蓮縣區域農遊軸帶「路線二｜黃金軸帶」，連結玉里鎮、卓溪鄉、富里鄉的有機土地、職人工藝與原民智慧。",
      footerNavHeading: "手帖章節",
      footerRefHeading: "資料與靈感出處",
      footerPeopo: "PeoPo 公民新聞：花蓮區域農遊軸帶 (#866541)",
      footerStyleRef: "版面美學參考：Time for Taiwan 慢旅手帖風格",
      footerTowns: "路線鄉鎮：花蓮縣玉里鎮、卓溪鄉、富里鄉",
      footerCopy: "花蓮縣區域農遊軸帶｜路線二・黃金軸帶雙語展示網頁",
      footerTag: "Organic Farming · Circular Agriculture · Bunun Heritage",
    },
    en: {
      pageTitle: "Time for Hualien: Golden Axis 2-Day Slow Travel Journal",
      brandKicker: "TIME FOR HUALIEN · ROUTE 02",
      brandTitle: "Golden Axis Journal",
      navStory: "Five Axes",
      navRoute: "Journey Map",
      navItinerary: "Itinerary",
      navGallery: "Photo Journal",
      navTips: "Travel Notes",

      heroBadgeRoute: "ROUTE 02 · GOLDEN AXIS",
      heroBadgePlaces: "Yuli · Zhuoxi · Fuli",
      heroTitle: "Time for Hualien: Golden Axis 2-Day Slow Travel Journal",
      heroSubtitle:
        "Golden Rice Waves × Mud Volcano Brine Tofu × Bunun Mountain Heritage. Ride the East Coast Express into southern Hualien's Rift Valley, exploring Taiwan's first organic village, circular agriculture, and indigenous seed gardens at an unhurried pace.",
      metaZoneLabel: "Townships",
      metaZoneValue: "Yuli · Zhuoxi · Fuli",
      metaRailLabel: "Rail Connection",
      metaRailValue: "TRA #408 Out / #439 Return",
      metaStayLabel: "Hot Spring Stay",
      metaStayValue: "Ruisui Miziga Hot Spring Hotel",
      metaThemeLabel: "Field Themes",
      metaThemeValue: "ESG Rice · Circular Farm · Bunun",
      heroCta: "Read the 2-Day Field Journal ↓",

      storyKicker: "PROLOGUE · THE FIVE-AXIS STORY",
      storyTitle: "From Isolated Stops to Story-Driven Rural Travel Axes",
      storyLead:
        "Hualien County Government organized the county's leisure farms and rural heritage by geography into five themed color axes—Emerald Green, Azure, Amber, Golden, and Deep Cobalt. Each links 2 to 4 townships into a cohesive narrative route.",
      storyQuote:
        "“Travelers no longer rush between isolated checklists. Instead, they follow a living storyline—walking ESG-contracted organic paddies, pressing tofu with natural mud-volcano brine over wood fires, and touching heirloom seeds in a Bunun Tina's garden.”",
      storySourceLabel: "Story Reference: ",
      storySourceLink: "PeoPo Citizen News #866541 — Hualien Regional Rural Travel Axes",
      polaroid1: "Luoshan Bamboo Pavilion | Flowing Dwelling",
      polaroid2: "Heritage Craft | Mud Volcano Brine Tofu",

      axesKicker: "FIVE-COLOR TERROIR MAP",
      axesTitle: "Hualien's Five Regional Rural Travel Axes",

      routeKicker: "JOURNEY ARC · ROUTE FLOW",
      routeTitle: "Two Days Southward Along the Golden Rift Valley",
      routeLead:
        "Departing Taipei at dawn for the East Rift Valley, connecting Fuli's Luoshan Organic Village, Ruisui hot springs, Yuli's Dongfeng circular farm, and Zhuoxi's Bunun settlements.",

      itinKicker: "FIELD JOURNAL · TWO-DAY TIMELINE",
      itinTitle: "Route 02 | Golden Axis Complete Itinerary",
      itinLead:
        "Every rail transfer, farm-to-table meal, hands-on workshop, and cultural walk in exact chronological order. Click any photograph to inspect full-screen.",
      filterAllDays: "Full Journey (Day 1–2)",
      filterDay1: "Day 1 · Luoshan Village",
      filterDay2: "Day 2 · Dongfeng & Zhuoxi",
      printBtn: "🖨 Print / Save Journal PDF",

      galleryKicker: "PHOTO FIELD NOTES · VISUAL ARCHIVE",
      galleryTitle: "On-Site Field Photography",
      galleryLead:
        "Documentary photographs from Yuli, Luoshan, Zhuoxi, and Ruisui. Filter by theme and click any frame to open the lightbox viewer.",

      tipsKicker: "SLOW TRAVEL NOTES · FIELD REMINDERS",
      tipsTitle: "Before You Pack for the Rift Valley",
      tipsLead:
        "In the tradition of slow-travel notebooks, here are practical notes on valley weather, hot spring etiquette, e-bike manners, and local axis crafts.",

      footerBrand: "TIME FOR HUALIEN · Golden Axis Slow Travel Journal",
      footerDesc:
        "An editorial bilingual showcase of Hualien County's Regional Rural Travel Route 02 (Golden Axis), weaving together Yuli, Zhuoxi, and Fuli's organic lands, artisans, and indigenous wisdom.",
      footerNavHeading: "Journal Chapters",
      footerRefHeading: "Sources & Aesthetic Inspiration",
      footerPeopo: "PeoPo Citizen News: Hualien Rural Travel Axes (#866541)",
      footerStyleRef: "Editorial Inspiration: Time for Taiwan Slow-Travel Journal",
      footerTowns: "Route Townships: Yuli, Zhuoxi & Fuli, Hualien",
      footerCopy: "Hualien Regional Rural Travel Axes · Route 02 Golden Axis Bilingual Page",
      footerTag: "Organic Farming · Circular Agriculture · Bunun Heritage",
    },
  };

  /* ---------- Five Axes Data (from PeoPo #866541) ---------- */
  const AXES_DATA = [
    {
      id: "emerald",
      color: "#3B7A57",
      zhName: "翠綠軸帶",
      enName: "Emerald Green Axis",
      zhTowns: "新城 · 吉安",
      enTowns: "Xincheng · Ji'an",
      featured: false,
      zhDesc: "結合永續農遊與香草療癒。走訪七星潭柴魚加工與食魚教育，以及吉安的有機香草手作與野菜料理。",
      enDesc: "Sustainable agritourism and herbal wellness—combining Qixingtan bonito processing and ocean-food education with Ji'an organic herb crafts and wild-greens cuisine.",
      zhSpots: ["七星潭", "君達休閒農場", "櫻の田野", "吉安慶修院"],
      enSpots: ["Qixingtan", "Gaeavilla Organic Farm", "Sakura Field Farm", "Ji'an Chingxiu Temple"],
    },
    {
      id: "azure",
      color: "#2D6A7A",
      zhName: "碧藍軸帶",
      enName: "Azure Axis",
      zhTowns: "壽豐 · 鳳林 · 萬榮",
      enTowns: "Shoufeng · Fenglin · Wanrong",
      featured: false,
      zhDesc: "有機田園與客庄慢生活。串聯壽豐養殖漁業與湖泊風景、鳳林客家菸樓與林田山林業文化聚落。",
      enDesc: "Organic pastures and Hakka slow living—linking Shoufeng aquaculture lakes, Fenglin's historic tobacco barns, and Lintianshan forestry heritage.",
      zhSpots: ["立川漁場", "雲山水", "林田山", "廖快菸樓"],
      enSpots: ["Lichuan Aquafarm", "Yunshanshui", "Lintianshan", "Liaokuai Tobacco Barn"],
    },
    {
      id: "amber",
      color: "#A66127",
      zhName: "琥珀軸帶",
      enName: "Amber Axis",
      zhTowns: "光復 · 瑞穗",
      enTowns: "Guangfu · Ruisui",
      featured: false,
      zhDesc: "北回歸線上的食農與湧泉風土。聚焦舞鶴台地蜜香紅茶、溫泉牧場與馬太鞍濕地巴拉告生態捕魚法。",
      enDesc: "Tropic of Cancer tea, spring pastures, and wetland ecology—spotlighting Wuhe honey-scented black tea, Ruisui dairy pastures, and Fata'an Palakaw fishing.",
      zhSpots: ["花蓮觀光糖廠", "舞鶴蜜香紅茶", "瑞穗牧場", "馬太鞍濕地"],
      enSpots: ["Hualien Sugar Factory", "Wuhe Black Tea", "Ruisui Ranch", "Fata'an Wetland"],
    },
    {
      id: "golden",
      color: "#B67D1A",
      zhName: "黃金軸帶",
      enName: "Golden Axis",
      zhTowns: "玉里 · 卓溪 · 富里",
      enTowns: "Yuli · Zhuoxi · Fuli",
      featured: true,
      zhDesc: "本路線主角！展現稻浪、里山與多元族群文化。包含羅山有機村、泥火山鹽滷豆腐、東豐循環農業與卓溪布農部落山林導覽。",
      enDesc: "Featured Route! Golden rice waves, Satoyama landscapes, and multi-ethnic heritage—featuring Luoshan Organic Village, mud-volcano brine tofu, Dongfeng circular farming, and Zhuoxi Bunun trails.",
      zhSpots: ["羅山有機村", "豆奏會", "泥火山豆腐", "東豐拾穗農場", "卓溪布農部落", "九日良田"],
      enSpots: ["Luoshan Organic Village", "Dozohuei", "Mud Volcano Tofu", "Dongfeng Pick-Ears Farm", "Zhuoxi Bunun Tribe", "Jiuri Liangtian"],
    },
    {
      id: "cobalt",
      color: "#294D73",
      zhName: "湛藍軸帶",
      enName: "Deep Cobalt Axis",
      zhTowns: "壽豐濱海 · 豐濱",
      enTowns: "Coastal Shoufeng · Fengbin",
      featured: false,
      zhDesc: "沿台 11 線串聯海梯田與濱海部落文化，體驗噶瑪蘭族香蕉絲編織、復興部落天然藍染與飛魚風味。",
      enDesc: "Pacific coastal terraces along Provincial Highway 11—Kavalan banana-fiber weaving at Xinshe, natural indigo dyeing, and coastal indigenous flying-fish traditions.",
      zhSpots: ["新社海梯田", "香蕉絲工坊", "石梯坪", "復興部落"],
      enSpots: ["Xinshe Sea Terraces", "Banana Fiber Studio", "Shitiping", "Fuxing Tribe"],
    },
  ];

  /* ---------- Route Strip Nodes ---------- */
  const ROUTE_NODES = [
    {
      step: "01",
      highlight: false,
      zhTitle: "台北車站 → 玉里",
      enTitle: "Taipei → Yuli",
      zhSub: "07:20 搭乘 408 自強號\n10:27 抵達縱谷門戶",
      enSub: "07:20 TRA Express #408\n10:27 Arrive at Yuli",
    },
    {
      step: "02",
      highlight: true,
      zhTitle: "富里｜羅山有機村",
      enTitle: "Fuli · Luoshan",
      zhSub: "豆奏會餐盒 · 綠羅山 ESG 契作\n泥火山鹽滷豆腐手作",
      enSub: "Dozohuei Bento · ESG Paddies\nMud Volcano Tofu DIY",
    },
    {
      step: "03",
      highlight: false,
      zhTitle: "老山後家菜 · 瑞穗",
      enTitle: "Dinner & Ruisui",
      zhSub: "在地特色雞料理晚餐\n夜宿瑞穗蜜滋賀溫泉飯店",
      enSub: "Signature Chicken Dinner\nMiziga Hot Spring Stay",
    },
    {
      step: "04",
      highlight: true,
      zhTitle: "玉里｜東豐拾穗農場",
      enTitle: "Yuli · Dongfeng",
      zhSub: "完整循環農業導覽\n有機米布丁 DIY",
      enSub: "Circular Agriculture Tour\nOrganic Rice Pudding DIY",
    },
    {
      step: "05",
      highlight: true,
      zhTitle: "卓溪｜布農文化之旅",
      enTitle: "Zhuoxi · Bunun",
      zhSub: "布農特色餐 · 電動單車走讀\n迪娜菜園原生作物",
      enSub: "Bunun Feast · E-Bike Ride\nTina's Heirloom Garden",
    },
    {
      step: "06",
      highlight: false,
      zhTitle: "九日良田 → 台北",
      enTitle: "Jiuri Liangtian → TPE",
      zhSub: "軸帶商品座談體驗\n17:58 搭乘 439 自強號賦歸",
      enSub: "Axis Craft Tasting & Salon\n17:58 TRA #439 Return",
    },
  ];

  /* ---------- Itinerary Data (Exact User Schedule) ---------- */
  const ITINERARY_DAYS = [
    {
      id: "day1",
      dayLabel: "DAY 01",
      zhTitle: "羅山有機村與泥火山豆腐",
      enTitle: "Luoshan Organic Village & Mud Volcano Tofu",
      zhRoute: "台北 → 玉里 → 富里羅山 → 瑞穗溫泉",
      enRoute: "Taipei → Yuli → Fuli Luoshan → Ruisui Hot Spring",
      stops: [
        {
          time: "06:30",
          cat: "transit",
          zhCat: "集合啟程",
          enCat: "Assembly",
          zhTitle: "台北車站東一門集合",
          enTitle: "Assemble at Taipei Main Station East Gate 1",
          zhDesc: "晨光微亮之際於台北車站東一門會合，領取黃金軸帶慢旅資料，準備搭上東線鐵道展開兩天一夜的南花蓮縱谷行。",
          enDesc: "Meet at Taipei Main Station East Gate 1 at dawn, collect field notes for the Golden Axis route, and get ready for the eastbound express train.",
          tagsZh: ["台北車站東一門", "行前會合"],
          tagsEn: ["Taipei Main Station", "Morning Briefing"],
          photo: null,
        },
        {
          time: "07:20－10:27",
          cat: "transit",
          zhCat: "鐵道移動",
          enCat: "Rail Journey",
          zhTitle: "搭乘 408 自強號前往玉里",
          enTitle: "Board TRA Tze-Chiang Express #408 to Yuli",
          zhDesc: "沿著北迴線與花東縱谷線南下，車窗風景從太平洋蔚藍海岸切換為中央山脈與海岸山脈夾抱的翠綠稻田，於 10:27 抵達玉里車站。",
          enDesc: "Glide south along the Pacific coast and into the East Rift Valley between the Central and Coastal mountain ranges, arriving at Yuli Station at 10:27.",
          tagsZh: ["台鐵 408 次自強號", "玉里車站"],
          tagsEn: ["TRA Express #408", "Yuli Station"],
          photo: "TR_taroko.jpg",
          photoCaptionZh: "東線鐵道列車與月台晨光",
          photoCaptionEn: "Eastbound TRA express train on the platform",
        },
        {
          time: "10:30－11:20",
          cat: "transit",
          zhCat: "接駁前進",
          enCat: "Valley Transfer",
          zhTitle: "前往羅山有機村（車程約 40 分鐘）",
          enTitle: "Transfer to Luoshan Organic Village (~40 min drive)",
          zhDesc: "轉乘專車穿過玉里與富里田野，沿海岸山脈西麓一路向南，駛入群山環繞的羅山村。",
          enDesc: "Transfer by coach south across the Yuli and Fuli plains along the foothills of the Coastal Range into mountain-rimmed Luoshan Village.",
          tagsZh: ["富里鄉羅山村", "約 40 分鐘車程"],
          tagsEn: ["Fuli Luoshan", "~40 min transfer"],
          photo: "Taiwan_Bus.jpg",
          photoCaptionZh: "接駁專車出發前往羅山",
          photoCaptionEn: "Tour coach departing toward Luoshan",
        },
        {
          time: "11:20",
          cat: "meal",
          zhCat: "午餐 · 風土餐盒",
          enCat: "Lunch · Rural Bento",
          zhTitle: "豆奏會｜豆腐風味農村特色餐盒",
          enTitle: "Dozohuei | Artisanal Tofu Rural Specialty Bento",
          zhDesc: "取台語「鬥做伙」諧音的「豆奏會」，嚴選羅山在地有機黃豆與泥火山豆腐入菜，化為一份充滿豆香與人情味的農村特色餐盒。",
          enDesc: "Named after the Taiwanese phrase 'gathering together,' Dozohuei crafts a flavorful rural bento spotlighting locally grown organic soybeans and Luoshan mud-volcano tofu.",
          tagsZh: ["豆奏會", "在地有機黃豆", "豆腐風味餐盒"],
          tagsEn: ["Dozohuei", "Organic Soybeans", "Tofu Bento"],
          photo: "Bean_lunch.jpg",
          photoCaptionZh: "豆奏會在地有機午餐",
          photoCaptionEn: "Organic Bean Lunch in the Bean House(Dozohuei)",
        },
        {
          time: "13:10－15:00",
          cat: "craft",
          featured: true,
          zhCat: "田野走讀 · ESG",
          enCat: "Field Walk · ESG",
          zhTitle: "綠羅山園區｜全國首座有機村，有機稻田走讀與「ESG 企業契作田」現場勘查",
          enTitle: "Green Luoshan Park | Taiwan's 1st Organic Village Walk & ESG Contract Farming Inspection",
          zhDesc: "走進台灣第一座有機農業村，漫步羅山大魚池、竹林步道與竹構地景「流變的棲居」，並實地踏查有機稻田與「ESG 企業契作田」，理解農村如何以永續農法連結企業減碳與生物多樣性。",
          enDesc: "Explore Taiwan's pioneer organic village around Luoshan Pond, bamboo trails, and the 'Flowing Dwelling' bamboo pavilion—followed by a field inspection of organic rice paddies and ESG corporate contract farms.",
          tagsZh: ["全台首座有機村", "ESG 企業契作田", "羅山大魚池", "流變的棲居"],
          tagsEn: ["Taiwan's 1st Organic Village", "ESG Contract Farming", "Luoshan Pond", "Flowing Dwelling"],
          photo: "Losan_pond.jpg",
          photoCaptionZh: "綠意與山嵐倒映的羅山大魚池",
          photoCaptionEn: "Luoshan Pond reflecting the Coastal Range mist",
        },
        {
          time: "15:00－17:30",
          cat: "craft",
          featured: true,
          zhCat: "核心手作體驗",
          enCat: "Signature Workshop",
          zhTitle: "泥火山豆腐 DIY｜古法手作，石磨、大灶、天然泥火山鹽鹵水",
          enTitle: "Mud Volcano Tofu DIY | Stone Mill, Wood-Fired Stove & Natural Mud-Volcano Brine",
          zhDesc: "親訪滲出天然鹼性泥漿水的羅山泥火山，隨後體驗承襲百年的古法工藝：石磨慢磨浸泡黃豆、柴火大灶煮沸豆漿、紗布濾漿，最後點入天然泥火山鹽鹵水，壓製成扎實帶有淡淡大地礦物香的手工鹽滷豆腐。",
          enDesc: "Visit Luoshan's bubbling mud volcano, then craft tofu from scratch: grinding soaked soybeans on a stone mill, simmering soy milk over a wood-fired stove, straining through muslin, and coagulating curds with natural mineral-rich mud-volcano brine.",
          tagsZh: ["石磨磨豆", "柴燒大灶", "天然泥火山鹽鹵水"],
          tagsEn: ["Stone Mill", "Wood-Fired Wok", "Natural Mud Brine"],
          photo: "tofu-1.jpg",
          photoCaptionZh: "大灶滾煮豆漿，體驗泥火山豆腐古法製作",
          photoCaptionEn: "Simmering fresh soy milk in the traditional wood-fired wok",
        },
        {
          time: "17:30",
          cat: "meal",
          zhCat: "晚餐 · 縱谷家常",
          enCat: "Dinner · Local Cuisine",
          zhTitle: "老山後家菜｜在地特色雞料理",
          enTitle: "Laoshanhou Homestyle Cuisine | Local Signature Chicken Dishes",
          zhDesc: "結束充實的田野與手作午後，在「老山後家菜」圍桌享用結合花蓮縱谷物產的在地特色雞料理與家常熱炒，以溫暖滋味撫慰旅途辛勞。",
          enDesc: "Gather around the table at Laoshanhou Homestyle Cuisine for signature Rift Valley chicken dishes and comforting seasonal stir-fries.",
          tagsZh: ["老山後家菜", "在地特色雞料理"],
          tagsEn: ["Laoshanhou Cuisine", "Signature Chicken"],
          photo: "OldMountainRestaurant.jpg",
          photoCaptionZh: "在地農產 + 雞肉料理",
          photoCaptionEn: "Local Vegetable + local checken Cruise",
        },
        {
          time: "19:30",
          cat: "stay",
          featured: true,
          zhCat: "夜宿 · 黃金溫泉",
          enCat: "Stay · Hot Spring",
          zhTitle: "瑞穗蜜滋賀溫泉飯店｜夜宿與泡湯舒活",
          enTitle: "Ruisui Miziga Hot Spring Hotel | Check-In & Mineral Soak",
          zhDesc: "入住瑞穗蜜滋賀溫泉飯店（沐舍），在房內專屬石砌泡湯池中享受珍貴的碳酸鹽泉，洗去整日步行的疲憊，於縱谷靜謐夜色中好眠。",
          enDesc: "Check in at Ruisui Miziga Hot Spring Hotel. Unwind in your private stone-tiled mineral bath and rest peacefully under the quiet Rift Valley night sky.",
          tagsZh: ["瑞穗蜜滋賀溫泉飯店", "房內獨立湯池", "身心沉澱"],
          tagsEn: ["Miziga Hot Spring Hotel", "In-Room Mineral Bath", "Evening Rest"],
          photo: "mizuhohotel_front.jpg",
          photoCaptionZh: "瑞穗蜜滋賀溫泉飯店外觀",
          photoCaptionEn: "Ruisui Miziga Hot Spring Hotel exterior",
        },
      ],
    },
    {
      id: "day2",
      dayLabel: "DAY 02",
      zhTitle: "東豐拾穗農場與布農族部落文化",
      enTitle: "Dongfeng Pick-Ears Farm & Bunun Tribal Culture",
      zhRoute: "瑞穗 → 玉里東豐 → 卓溪卓麓 → 玉里 → 台北",
      enRoute: "Ruisui → Yuli Dongfeng → Zhuoxi Zhuolu → Yuli → Taipei",
      stops: [
        {
          time: "08:30－09:30",
          cat: "meal",
          zhCat: "晨間餐食",
          enCat: "Morning Meal",
          zhTitle: "飯店早餐",
          enTitle: "Hotel Breakfast",
          zhDesc: "在晨光中悠閒享用飯店早餐，整理行囊後迎接第二天的玉里循環農業與卓溪布農部落慢旅。",
          enDesc: "Enjoy a relaxed breakfast at the hotel before heading out to explore circular farming in Yuli and Bunun cultural heritage in Zhuoxi.",
          tagsZh: ["瑞穗蜜滋賀", "晨間補給"],
          tagsEn: ["Miziga Breakfast", "Morning Recharge"],
          photo: "mizuhohotel_night-1.jpg",
          photoCaptionZh: "蜜滋賀飯店庭園與泳池休憩空間",
          photoCaptionEn: "Courtyard lounge and pool area at Miziga Hotel",
        },
        {
          time: "10:00－12:00",
          cat: "craft",
          featured: true,
          zhCat: "循環農業 · 手作",
          enCat: "Circular Farm · DIY",
          zhTitle: "東豐拾穗農場｜農場導覽＋米布丁；從育苗、有機肥、生產到碾米包裝的完整循環農業",
          enTitle: "Dongfeng Pick-Ears Farm | Farm Tour & Rice Pudding DIY: Full Circular Agriculture",
          zhDesc: "走訪玉里 193 縣道旁的東豐拾穗農場，見證深耕逾三十年的有機實踐：從育苗、自製有機肥、稻作雜糧輪作到碾米包裝的完整六級化循環農業，並親手製作香醇滑順的有機豆漿米布丁。",
          enDesc: "Visit Dongfeng Pick-Ears Farm along County Highway 193 to trace three decades of circular organic agriculture—from seedlings and organic compost to milling and packaging—topped off with a hands-on organic soy-milk rice pudding workshop.",
          tagsZh: ["東豐拾穗農場", "循環農業六級化", "米布丁 DIY"],
          tagsEn: ["Dongfeng Pick-Ears Farm", "Circular Agriculture", "Rice Pudding DIY"],
          photo: "dongfon_edu.jpg",
          photoCaptionZh: "東豐拾穗農場戶外生態與循環農業導覽",
          photoCaptionEn: "Outdoor eco-agriculture tour at Dongfeng Pick-Ears Farm",
        },
        {
          time: "12:00",
          cat: "meal",
          zhCat: "午餐 · 部落風味",
          enCat: "Lunch · Tribal Feast",
          zhTitle: "卓溪布農族特色餐",
          enTitle: "Zhuoxi Bunun Indigenous Specialty Lunch",
          zhDesc: "在卓溪山腳下圍著石灶炭火品嘗布農族特色風味餐：炭烤山豬肉與鮮魚、柴燒熱湯與現煎野菜煎餅，感受山林民族豪邁又細膩的款待。",
          enDesc: "Feast on authentic Bunun cuisine cooked over stone-ringed wood fires—charcoal-grilled pork belly and fish, hearty hearth soup, and freshly pan-fried wild-greens pancakes.",
          tagsZh: ["石灶炭烤", "野菜煎餅", "布農族料理"],
          tagsEn: ["Stone-Hearth Grill", "Wild Greens Pancake", "Bunun Cuisine"],
          photo: "jolu-lunch1.jpg",
          photoCaptionZh: "石灶炭火烤肉烤魚與大鍋熱湯",
          photoCaptionEn: "Traditional stone-hearth grilling and wood-fired soup",
        },
        {
          time: "13:30－15:30",
          cat: "craft",
          featured: true,
          zhCat: "電動單車 · 部落走讀",
          enCat: "E-Bike · Cultural Walk",
          zhTitle: "卓溪布農飲食文化之旅｜電動單車走訪部落，聆聽族群遷徙故事；迪娜菜園認識油芒、小米、紅藜、地瓜",
          enTitle: "Zhuoxi Bunun Culinary & Cultural Tour | E-Bike Ride, Migration Stories & Tina's Garden",
          zhDesc: "騎乘電動單車迎風穿梭卓麓部落與長老教會巷弄，聆聽布農族跨越中央山脈的遷徙記憶；走入「迪娜（Tina，布農族母親）的菜園」，近距離認識台灣油芒、小米、紅藜與地瓜等保種作物。",
          enDesc: "Pedal e-bikes effortlessly through Zhuolu village and its historic Presbyterian church, listening to stories of Bunun trans-mountain migration, then step into Tina's (Bunun mother's) garden to meet heirloom crops: Taiwan oil millet, foxtail millet, red quinoa, and sweet potato.",
          tagsZh: ["電動單車走讀", "族群遷徙故事", "迪娜菜園", "油芒・小米・紅藜・地瓜"],
          tagsEn: ["E-Bike Village Ride", "Migration Oral History", "Tina's Garden", "Millet & Quinoa"],
          photo: "jolu_image1.jpg",
          photoCaptionZh: "卓麓部落獵人與忠犬入口意象",
          photoCaptionEn: "Bunun hunter & dog landmark at Zhuolu village entrance",
        },
        {
          time: "15:30－16:30",
          cat: "craft",
          zhCat: "軸帶座談 · 60 分鐘",
          enCat: "Axis Salon · 60 min",
          zhTitle: "九日良田｜軸帶商品體驗及遊程意見座談與問卷（60 分鐘）",
          enTitle: "Jiuri Liangtian | Axis Product Tasting, Feedback Salon & Survey (60 min)",
          zhDesc: "走入台九線玉里長良的「九日良田」，品嘗結合舞鶴蜜香紅茶與在地風土的和菓子與伴手禮，並參與 60 分鐘遊程意見座談與問卷交流，為黃金軸帶的下一段旅程留下共創建議。",
          enDesc: "Arrive at Jiuri Liangtian—named for the first sunlit rice field along Provincial Highway 9—for a 60-minute tasting of local axis crafts, route feedback salon, and traveler survey.",
          tagsZh: ["九日良田", "軸帶商品體驗", "遊程意見座談", "60 分鐘"],
          tagsEn: ["Jiuri Liangtian", "Axis Product Tasting", "Feedback Salon", "60 min"],
          photo: "chiuyuehbistro.jpg",
          photoCaptionZh: "玉里返程前的小鎮食堂休憩交流",
          photoCaptionEn: "Warm gathering spot in Yuli prior to departure",
        },
        {
          time: "17:58－21:27",
          cat: "transit",
          zhCat: "鐵道賦歸",
          enCat: "Return Rail",
          zhTitle: "搭乘 439 自強號返回台北",
          enTitle: "Board TRA Tze-Chiang Express #439 Back to Taipei",
          zhDesc: "於夕陽餘暉中從玉里車站搭上 17:58 的 439 次自強號北返，帶著泥火山豆腐的餘韻、東豐米香與布農山林記憶，於 21:27 平安返抵台北。",
          enDesc: "Board the 17:58 TRA #439 express from Yuli Station as twilight settles over the Rift Valley, carrying home memories of artisanal tofu, organic rice, and Bunun hospitality by 21:27.",
          tagsZh: ["台鐵 439 次自強號", "17:58 玉里發車", "21:27 返抵台北"],
          tagsEn: ["TRA Express #439", "Depart Yuli 17:58", "Arrive Taipei 21:27"],
          photo: "YuliTrainStation.jpg",
          photoCaptionZh: "玉里車站外觀與晴朗縱谷藍天",
          photoCaptionEn: "Yuli Train Station under clear Rift Valley skies",
        },
      ],
    },
  ];

  /* ---------- Curated Photo Gallery ---------- */
  const GALLERY_ITEMS = [
    {
      file: "Losan_pond.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山有機村",
      enPlace: "Fuli · Luoshan",
      zhTitle: "羅山大魚池山嵐倒影",
      enTitle: "Luoshan Pond Morning Mist",
      zhCaption: "海岸山脈腳下的鏡面湖泊，遠方可見羅山瀑布懸掛山壁。",
      enCaption: "Mirror-still pond beneath the Coastal Range with distant waterfall views.",
    },
    {
      file: "losan_house.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山村",
      enPlace: "Fuli · Luoshan",
      zhTitle: "縱谷地景《流變的棲居》",
      enTitle: "Bamboo Art: Flowing Dwelling",
      zhCaption: "竹編構築在青翠草坡與竹林之間，成為旅人休憩對話的風土空間。",
      enCaption: "Woven bamboo pavilion nestled in Luoshan's emerald meadow.",
    },
    {
      file: "losan_bamboo_trail.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山村",
      enPlace: "Fuli · Luoshan",
      zhTitle: "羅山靜謐竹林步道",
      enTitle: "Luoshan Bamboo Forest Trail",
      zhCaption: "石階穿梭在高聳桂竹林中，微風吹拂帶來山間清涼。",
      enCaption: "Stone steps winding quietly through sunlit bamboo groves.",
    },
    {
      file: "losan_volcano.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山泥火山",
      enPlace: "Fuli · Mud Volcano",
      zhTitle: "天然鹼性泥火山噴發口",
      enTitle: "Natural Mud Volcano Crater",
      zhCaption: "旅人蹲身觸摸富含礦物質的泥漿水，正是羅山豆腐的天然凝固關鍵。",
      enCaption: "Mineral-rich alkaline brine bubbling naturally—the secret behind Luoshan tofu.",
    },
    {
      file: "tofu-1.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 泥火山豆腐 DIY",
      enPlace: "Fuli · Tofu Craft",
      zhTitle: "大灶慢煮有機豆漿",
      enTitle: "Wood-Fired Soy Milk Kettle",
      zhCaption: "用傳統大灶不斷攪拌加熱豆漿，空氣裡瀰漫濃郁豆香。",
      enCaption: "Stirring fresh organic soy milk over a traditional wood-fired stove.",
    },
    {
      file: "tofu-2.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 泥火山豆腐 DIY",
      enPlace: "Fuli · Tofu Craft",
      zhTitle: "紗布濾漿與鹽滷凝結",
      enTitle: "Muslin Straining & Brine Setting",
      zhCaption: "雙人協力提起紗布濾出豆花凝乳，展現古法手作的默契與溫度。",
      enCaption: "Hand-lifting muslin cloth to press delicate soy curds set with volcano brine.",
    },
    {
      file: "losan_tofu-3.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 泥火山豆腐 DIY",
      enPlace: "Fuli · Tofu Craft",
      zhTitle: "剛壓製完成的泥火山豆腐",
      enTitle: "Freshly Pressed Mud Volcano Tofu",
      zhCaption: "切塊盛盤的熱騰騰手工豆腐，口感綿密扎實、帶著淡淡天然鹹香。",
      enCaption: "Warm, dense handmade tofu blocks ready to taste with pure soy aroma.",
    },
    {
      file: "Bean_lunch.jpg",
      cat: "luoshan",
      zhPlace: "午餐 · 風土餐盒",
      enPlace: "Lunch · Rural Bento",
      zhTitle: "豆奏會｜豆腐風味農村特色餐盒",
      enTitle: "Dozohuei | Artisanal Tofu Rural Specialty Bento",
      zhCaption: "豆奏會在地有機午餐。",
      enCaption: "Organic Bean Lunch in the Bean House(Dozohuei).",
    },
    {
      file: "LocalGroceryStore.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山柑仔店",
      enPlace: "Fuli · Village Store",
      zhTitle: "山村裡的懷舊柑仔店",
      enTitle: "Nostalgic Village Grocery",
      zhCaption: "門前掛著「富麗米」與舊式鐵牌的傳統雜貨鋪，濃縮農村人情味。",
      enCaption: "Classic countryside general store preserving decades of rural memory.",
    },
    {
      file: "LocalGroceryStore-2.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山柑仔店",
      enPlace: "Fuli · Village Store",
      zhTitle: "古早味零嘴與彈珠汽水",
      enTitle: "Retro Snacks & Marble Soda",
      zhCaption: "木格櫃裡擺滿兒時記憶的古早味零食與彈珠汽水，宛如時光膠囊。",
      enCaption: "Wooden trays brimming with nostalgic Taiwanese treats and ramune soda.",
    },
    {
      file: "BambooBusStation.jpg",
      cat: "luoshan",
      zhPlace: "富里 · 羅山遊客區",
      enPlace: "Fuli · Luoshan",
      zhTitle: "竹構候車亭與縱谷藍天",
      enTitle: "Bamboo Bus Pavilion",
      zhCaption: "以竹材打造的農村候車亭，背景是連綿不絕的海岸山脈與白雲。",
      enCaption: "Local bamboo shelter framed by bright valley clouds and mountain ridges.",
    },
    {
      file: "dongfon_edu.jpg",
      cat: "dongfeng",
      zhPlace: "玉里 · 東豐拾穗農場",
      enPlace: "Yuli · Dongfeng Farm",
      zhTitle: "有機生態池與循環農業導覽",
      enTitle: "Ecological Pond & Farm Walk",
      zhCaption: "導覽員在綠樹與生態池畔分享東豐三十年的有機水旱輪作理念。",
      enCaption: "Guided tour beside the farm's eco-pond on 30 years of organic crop rotation.",
    },
    {
      file: "dongfon_ricepudding1.jpg",
      cat: "dongfeng",
      zhPlace: "玉里 · 東豐拾穗農場",
      enPlace: "Yuli · Dongfeng Farm",
      zhTitle: "循環農業六級化簡報現場",
      enTitle: "Circular Agriculture Briefing",
      zhCaption: "從育苗、有機堆肥到碾米與雜糧加工，看見農村青農的永續堅持。",
      enCaption: "Inside Dongfeng's hall learning how organic rice and compost form a closed loop.",
    },
    {
      file: "dongfon_ricepudding2.jpg",
      cat: "dongfeng",
      zhPlace: "玉里 · 東豐拾穗農場",
      enPlace: "Yuli · Dongfeng Farm",
      zhTitle: "有機豆漿米布丁 DIY 材料",
      enTitle: "Organic Soy-Milk Rice Pudding Kit",
      zhCaption: "印有「有機嚴選・品味花蓮」的濃醇豆漿瓶與玻璃布丁罐組。",
      enCaption: "Dongfeng's signature organic soy milk and glass jars ready for pudding making.",
    },
    {
      file: "jolu-lunch1.jpg",
      cat: "zhuoxi",
      zhPlace: "卓溪 · 卓麓部落",
      enPlace: "Zhuoxi · Zhuolu",
      zhTitle: "石灶炭火烤肉與山林熱湯",
      enTitle: "Stone-Hearth Grilled Feast",
      zhCaption: "以溪石圍起的柴火大灶，慢火烤出油脂香氣四溢的山豬肉與鮮魚。",
      enCaption: "Pork belly and fish roasting over a river-stone hearth beside simmering broth.",
    },
    {
      file: "jolu-lunch2.jpg",
      cat: "zhuoxi",
      zhPlace: "卓溪 · 卓麓部落",
      enPlace: "Zhuoxi · Zhuolu",
      zhTitle: "手作野菜麵糊備料",
      enTitle: "Fresh Wild-Greens Batter Prep",
      zhCaption: "現採部落野菜切碎拌入麵糊，展現布農族順應山林時令的飲食智慧。",
      enCaption: "Freshly harvested wild mountain herbs folded into savory pancake batter.",
    },
    {
      file: "jolu-lunch3.jpg",
      cat: "zhuoxi",
      zhPlace: "卓溪 · 卓麓部落",
      enPlace: "Zhuoxi · Zhuolu",
      zhTitle: "現場香煎部落野菜煎餅",
      enTitle: "Pan-Frying Herbal Pancakes",
      zhCaption: "金黃微焦的翠綠野菜煎餅起鍋，香氣撲鼻、簡單卻最動人。",
      enCaption: "Golden-edged green herbal pancakes sizzling hot off the skillet.",
    },
    {
      file: "jolu_image1.jpg",
      cat: "zhuoxi",
      zhPlace: "卓溪 · 卓麓部落",
      enPlace: "Zhuoxi · Zhuolu",
      zhTitle: "卓麓部落入口獵人雕像",
      enTitle: "Zhuolu Hunter Landmark",
      zhCaption: "肩扛山豬、攜帶獵犬的布農族獵人意象，訴說人與山林共存的勇氣。",
      enCaption: "Sculpture of a Bunun hunter and faithful dog welcoming visitors to Zhuolu.",
    },
    {
      file: "jolu_church.jpg",
      cat: "zhuoxi",
      zhPlace: "卓溪 · 卓麓部落",
      enPlace: "Zhuoxi · Zhuolu",
      zhTitle: "卓樂基督長老教會",
      enTitle: "Zhuolu Presbyterian Church",
      zhCaption: "紅磚拱門與三角花簇擁的部落教堂，見證族群遷徙定居後的信仰凝聚。",
      enCaption: "Red-brick arched village church framed by bougainvillea in Zhuoxi.",
    },
    {
      file: "mizuhohotel_front.jpg",
      cat: "hotel",
      zhPlace: "瑞穗 · 蜜滋賀溫泉飯店",
      enPlace: "Ruisui · Miziga Hotel",
      zhTitle: "瑞穗蜜滋賀溫泉飯店正面",
      enTitle: "Miziga Hot Spring Hotel Facade",
      zhCaption: "融入石材與暖粉立面的渡假建築，為縱谷旅人提供舒適休憩據點。",
      enCaption: "Welcoming stone-and-blush architecture at Ruisui Miziga Hot Spring Hotel.",
    },
    {
      file: "mizuhohotel_hotspring.jpg",
      cat: "hotel",
      zhPlace: "瑞穗 · 蜜滋賀溫泉飯店",
      enPlace: "Ruisui · Miziga Hotel",
      zhTitle: "客房專屬石砌溫泉湯池",
      enTitle: "In-Room Stone Mineral Tub",
      zhCaption: "深邃寬敞的磨石子湯池，讓旅人隨時在房內靜靜浸泡溫暖泉水。",
      enCaption: "Deep terrazzo soaking tub inside the guest room for private hot spring bliss.",
    },
    {
      file: "mizuhohotel_room.jpg",
      cat: "hotel",
      zhPlace: "瑞穗 · 蜜滋賀溫泉飯店",
      enPlace: "Ruisui · Miziga Hotel",
      zhTitle: "溫潤木質雙床客房",
      enTitle: "Warm Timber Twin Guestroom",
      zhCaption: "柔和暖黃燈光與潔白床鋪，洗完溫泉後一夜好眠到天亮。",
      enCaption: "Cozy minimalist twin bedroom with warm wood accents and soft lighting.",
    },
    {
      file: "mizuhohotel_night-1.jpg",
      cat: "hotel",
      zhPlace: "瑞穗 · 蜜滋賀溫泉飯店",
      enPlace: "Ruisui · Miziga Hotel",
      zhTitle: "夜色串燈與池畔休憩涼亭",
      enTitle: "Evening Pergola & Poolside Glow",
      zhCaption: "夜晚點亮暖色串燈的戶外搖椅涼亭，適合泡湯後乘涼談天。",
      enCaption: "String-lit wooden pergola beside the swimming pool on a quiet Ruisui night.",
    },
    {
      file: "TR_taroko.jpg",
      cat: "rail",
      zhPlace: "東線鐵道 · 台鐵",
      enPlace: "TRA East Line",
      zhTitle: "太魯閣號與縱谷月台晴空",
      enTitle: "Taroko Express Under Blue Skies",
      zhCaption: "紅白塗裝列車停靠花東鐵道月台，電子看板還可見觀光列車「山嵐號」。",
      enCaption: "Iconic red-and-white express train gleaming under crisp eastern Taiwan skies.",
    },
    {
      file: "YuliTrainStation.jpg",
      cat: "rail",
      zhPlace: "玉里 · 玉里車站",
      enPlace: "Yuli · Train Station",
      zhTitle: "玉里火車站迎賓廣場",
      enTitle: "Yuli Train Station Plaza",
      zhCaption: "南花蓮縱谷的重要交通樞紐，連結玉里、卓溪與富里的起終點。",
      enCaption: "Gateway rail hub connecting Yuli, Zhuoxi, and Fuli in southern Hualien.",
    },
    {
      file: "chiuyuehbistro.jpg",
      cat: "rail",
      zhPlace: "玉里 · 秋月食堂",
      enPlace: "Yuli · Qiuyue Bistro",
      zhTitle: "玉里站旁秋月食堂暖心交流",
      enTitle: "Warm Gathering at Qiuyue Bistro",
      zhCaption: "充滿復古電影海報與吊燈的小鎮空間，在搭上 439 自強號前交換旅行故事。",
      enCaption: "Nostalgic bistro near Yuli Station where travelers share reflections before the return train.",
    },
  ];

  const GALLERY_CATEGORIES = [
    { id: "all", zh: "全部影像", en: "All Photos" },
    { id: "luoshan", zh: "羅山有機村・豆腐", en: "Luoshan & Tofu" },
    { id: "dongfeng", zh: "東豐拾穗農場", en: "Dongfeng Farm" },
    { id: "zhuoxi", zh: "卓溪布農部落", en: "Zhuoxi Bunun" },
    { id: "hotel", zh: "蜜滋賀溫泉", en: "Miziga Hot Spring" },
    { id: "rail", zh: "鐵道與小鎮", en: "Rail & Towns" },
  ];

  /* ---------- Travel Tips (Slow-Travel Field Notes) ---------- */
  const TIPS_DATA = [
    {
      icon: "🌾",
      zhTitle: "縱谷氣候與洋蔥式穿搭",
      enTitle: "Rift Valley Weather & Layering",
      zhBody: "花東縱谷白天日照晴朗溫暖，早晚與山區竹林、部落微涼；建議洋蔥式穿搭、準備防風薄外套與止滑好走的休閒鞋，方便深入稻田田埂與泥火山地形。",
      enBody: "Days in the Rift Valley are sunny and mild while mornings, bamboo groves, and mountain foothills cool down. Dress in breathable layers with a light windbreaker and grippy walking shoes.",
    },
    {
      icon: "♨️",
      zhTitle: "瑞穗溫泉浸泡小常識",
      enTitle: "Ruisui Hot Spring Etiquette",
      zhBody: "泡湯前請先淋浴並補充水分，每次浸泡約 10–15 分鐘為宜，起身時留意石砌湯池地面濕滑；晚餐與泡湯間隔 30 分鐘以上更能舒適放鬆。",
      enBody: "Rinse off and hydrate before soaking. Limit each soak to 10–15 minutes, watch your step on wet stone surfaces, and wait at least 30 minutes after dinner.",
    },
    {
      icon: "🚲",
      zhTitle: "電動單車與部落共學禮儀",
      enTitle: "E-Bike & Tribal Respect",
      zhBody: "騎乘電動單車走訪卓溪部落與迪娜菜園時請放慢車速、禮讓長輩與居民；進入教會、家庭菜園或拍攝族人肖像前，請先微笑詢問並尊重導覽規範。",
      enBody: "Keep e-bike speeds gentle along village lanes in Zhuoxi. Always greet elders, follow your guide inside Tina's garden and church grounds, and ask before photographing residents.",
    },
    {
      icon: "🎁",
      zhTitle: "黃金軸帶風土伴手禮筆記",
      enTitle: "Golden Axis Souvenir Notes",
      zhBody: "別錯過東豐拾穗的有機米與雜糧製品、豆奏會的有機黃豆與豆腐點心，以及九日良田結合蜜香紅茶與在地稻米的精緻和菓子，將縱谷金黃滋味帶回日常。",
      enBody: "Look out for Dongfeng Pick-Ears organic rice, Dozohuei soybean treats, and Jiuri Liangtian's refined wagashi crafted with Wuhe honey black tea and Yuli rice.",
    },
  ];

  /* ---------- State ---------- */
  let state = {
    lang: "zh",
    activeAxis: "golden",
    activeDay: "all",
    activeGalleryCat: "all",
    lightboxIndex: -1,
    filteredGallery: GALLERY_ITEMS,
  };

  /* ---------- DOM References ---------- */
  const headerEl = document.getElementById("siteHeader");
  const navLinksEl = document.getElementById("navLinks");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const axesTabsEl = document.getElementById("axesTabs");
  const axisDetailEl = document.getElementById("axisDetailCard");
  const routeNodesEl = document.getElementById("routeNodes");
  const itineraryEl = document.getElementById("itineraryContainer");
  const galleryFiltersEl = document.getElementById("galleryFilters");
  const galleryGridEl = document.getElementById("galleryGrid");
  const tipsGridEl = document.getElementById("tipsGrid");
  const printBtn = document.getElementById("printBtn");

  const lightboxEl = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");

  /* ---------- Render Functions ---------- */
  function applyStaticI18n() {
    const dict = I18N[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === state.lang);
    });
  }

  function renderAxes() {
    const isZh = state.lang === "zh";
    axesTabsEl.innerHTML = AXES_DATA.map((axis) => {
      const active = axis.id === state.activeAxis;
      return `
        <button
          type="button"
          class="axis-tab ${active ? "active" : ""}"
          style="--axis-color: ${axis.color}"
          data-axis="${axis.id}"
          role="tab"
          aria-selected="${active}"
        >
          <span class="axis-dot" style="background:${axis.color}"></span>
          <span class="axis-tab-name">${isZh ? axis.zhName : axis.enName}</span>
          <span class="axis-tab-towns">${isZh ? axis.zhTowns : axis.enTowns}</span>
          ${
            axis.featured
              ? `<span class="axis-tab-badge">${isZh ? "本趟路線" : "Featured"}</span>`
              : ""
          }
        </button>
      `;
    }).join("");

    const current = AXES_DATA.find((a) => a.id === state.activeAxis) || AXES_DATA[3];
    const spots = isZh ? current.zhSpots : current.enSpots;

    axisDetailEl.innerHTML = `
      <div class="axis-detail-info">
        <h4 class="axis-detail-title" style="color:${current.color}">
          ${isZh ? current.zhName : current.enName} · ${isZh ? current.zhTowns : current.enTowns}
        </h4>
        <p class="axis-detail-desc">${isZh ? current.zhDesc : current.enDesc}</p>
        <div class="axis-detail-spots">
          ${spots.map((s) => `<span class="spot-chip">${s}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function renderRouteStrip() {
    const isZh = state.lang === "zh";
    routeNodesEl.innerHTML = ROUTE_NODES.map((node) => {
      const sub = (isZh ? node.zhSub : node.enSub).replace(/\n/g, "<br/>");
      return `
        <div class="route-node ${node.highlight ? "highlight" : ""}">
          <div class="route-pin">${node.step}</div>
          <div class="route-node-title">${isZh ? node.zhTitle : node.enTitle}</div>
          <div class="route-node-sub">${sub}</div>
        </div>
      `;
    }).join("");
  }

  function renderItinerary() {
    const isZh = state.lang === "zh";

    itineraryEl.innerHTML = ITINERARY_DAYS.map((day) => {
      const hidden = state.activeDay !== "all" && state.activeDay !== day.id;
      const stopsHtml = day.stops
        .map((stop) => {
          const catClass = stop.cat;
          const tags = isZh ? stop.tagsZh : stop.tagsEn;
          const title = isZh ? stop.zhTitle : stop.enTitle;
          const desc = isZh ? stop.zhDesc : stop.enDesc;
          const catLabel = isZh ? stop.zhCat : stop.enCat;
          const cap = isZh ? stop.photoCaptionZh : stop.photoCaptionEn;

          const photoHtml = stop.photo
            ? `
              <div class="stop-photo" data-photo-file="${stop.photo}" data-photo-title="${title}" data-photo-desc="${cap || desc}">
                <img src="${photoUrl(stop.photo)}" alt="${cap || title}" loading="lazy" />
                ${cap ? `<span class="stop-photo-caption">${cap}</span>` : ""}
              </div>
            `
            : "";

          return `
            <article class="stop-card ${stop.featured ? "featured" : ""} ${stop.photo ? "" : "no-photo"}">
              <div>
                <div class="stop-top">
                  <span class="stop-time">${stop.time}</span>
                  <span class="stop-cat ${catClass}">${catLabel}</span>
                </div>
                <h4 class="stop-title">${title}</h4>
                <p class="stop-desc">${desc}</p>
                <div class="stop-tags">
                  ${tags.map((t) => `<span class="stop-tag"># ${t}</span>`).join("")}
                </div>
              </div>
              ${photoHtml}
            </article>
          `;
        })
        .join("");

      return `
        <div class="day-block ${hidden ? "hidden" : ""}" id="${day.id}">
          <div class="day-banner">
            <div class="day-banner-left">
              <span class="day-number">${day.dayLabel}</span>
              <h3 class="day-title">${isZh ? day.zhTitle : day.enTitle}</h3>
            </div>
            <span class="day-route-pill">${isZh ? day.zhRoute : day.enRoute}</span>
          </div>
          <div class="timeline">${stopsHtml}</div>
        </div>
      `;
    }).join("");
  }

  function renderGallery() {
    const isZh = state.lang === "zh";

    galleryFiltersEl.innerHTML = GALLERY_CATEGORIES.map((c) => {
      const active = c.id === state.activeGalleryCat;
      return `
        <button type="button" class="filter-btn ${active ? "active" : ""}" data-cat="${c.id}">
          ${isZh ? c.zh : c.en}
        </button>
      `;
    }).join("");

    state.filteredGallery =
      state.activeGalleryCat === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.cat === state.activeGalleryCat);

    galleryGridEl.innerHTML = state.filteredGallery
      .map((item, idx) => {
        const title = isZh ? item.zhTitle : item.enTitle;
        const caption = isZh ? item.zhCaption : item.enCaption;
        const place = isZh ? item.zhPlace : item.enPlace;
        return `
          <figure class="gallery-card" data-gallery-idx="${idx}">
            <div class="gallery-thumb">
              <img src="${photoUrl(item.file)}" alt="${title}" loading="lazy" />
            </div>
            <figcaption class="gallery-meta">
              <div class="gallery-place">${place}</div>
              <h4 class="gallery-title">${title}</h4>
              <p class="gallery-caption">${caption}</p>
            </figcaption>
          </figure>
        `;
      })
      .join("");
  }

  function renderTips() {
    const isZh = state.lang === "zh";
    tipsGridEl.innerHTML = TIPS_DATA.map((tip) => {
      return `
        <article class="tip-card">
          <div class="tip-icon" aria-hidden="true">${tip.icon}</div>
          <h3 class="tip-title">${isZh ? tip.zhTitle : tip.enTitle}</h3>
          <p class="tip-body">${isZh ? tip.zhBody : tip.enBody}</p>
        </article>
      `;
    }).join("");
  }

  function renderAll() {
    applyStaticI18n();
    renderAxes();
    renderRouteStrip();
    renderItinerary();
    renderGallery();
    renderTips();
  }

  /* ---------- Lightbox Controls ---------- */
  function openLightboxByIndex(idx) {
    if (!state.filteredGallery.length) return;
    const isZh = state.lang === "zh";
    state.lightboxIndex = (idx + state.filteredGallery.length) % state.filteredGallery.length;
    const item = state.filteredGallery[state.lightboxIndex];
    lightboxImg.src = photoUrl(item.file);
    lightboxImg.alt = isZh ? item.zhTitle : item.enTitle;
    lightboxTitle.textContent = isZh ? item.zhTitle : item.enTitle;
    lightboxDesc.textContent = isZh ? item.zhCaption : item.enCaption;
    lightboxEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function openLightboxSingle(file, title, desc) {
    const matchIdx = GALLERY_ITEMS.findIndex((g) => g.file === file);
    if (matchIdx >= 0) {
      state.activeGalleryCat = "all";
      renderGallery();
      openLightboxByIndex(matchIdx);
      return;
    }
    state.lightboxIndex = -1;
    lightboxImg.src = photoUrl(file);
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightboxDesc.textContent = desc;
    lightboxEl.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightboxEl.classList.remove("open");
    document.body.style.overflow = "";
  }

  /* ---------- Event Listeners ---------- */
  window.addEventListener("scroll", () => {
    headerEl.classList.toggle("scrolled", window.scrollY > 40);
  });

  mobileMenuBtn.addEventListener("click", () => {
    navLinksEl.classList.toggle("open");
  });

  navLinksEl.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinksEl.classList.remove("open");
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang;
      renderAll();
    });
  });

  axesTabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest(".axis-tab");
    if (!tab) return;
    state.activeAxis = tab.dataset.axis;
    renderAxes();
  });

  document.querySelectorAll(".day-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeDay = btn.dataset.day;
      document.querySelectorAll(".day-tab").forEach((b) => {
        b.classList.toggle("active", b.dataset.day === state.activeDay);
      });
      renderItinerary();
    });
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });

  itineraryEl.addEventListener("click", (e) => {
    const photoBox = e.target.closest(".stop-photo");
    if (!photoBox) return;
    openLightboxSingle(
      photoBox.dataset.photoFile,
      photoBox.dataset.photoTitle,
      photoBox.dataset.photoDesc
    );
  });

  galleryFiltersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    state.activeGalleryCat = btn.dataset.cat;
    renderGallery();
  });

  galleryGridEl.addEventListener("click", (e) => {
    const card = e.target.closest(".gallery-card");
    if (!card) return;
    openLightboxByIndex(Number(card.dataset.galleryIdx));
  });

  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => {
    if (state.lightboxIndex >= 0) openLightboxByIndex(state.lightboxIndex - 1);
  });
  document.getElementById("lightboxNext").addEventListener("click", () => {
    if (state.lightboxIndex >= 0) openLightboxByIndex(state.lightboxIndex + 1);
  });
  lightboxEl.addEventListener("click", (e) => {
    if (e.target === lightboxEl) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightboxEl.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && state.lightboxIndex >= 0) {
      openLightboxByIndex(state.lightboxIndex - 1);
    }
    if (e.key === "ArrowRight" && state.lightboxIndex >= 0) {
      openLightboxByIndex(state.lightboxIndex + 1);
    }
  });

  /* ---------- Initialize ---------- */
  renderAll();
})();
