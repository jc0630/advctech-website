import { writeFileSync } from 'fs';
import { head, header, footer, cta, banner, head2, fig, ic, src, flow, shw, fico } from './layout.mjs';

/* ---------- 三大分類資料 ---------- */
export const CAPS = [
  {
    id: 'large', file: 'products-large.html', t: '大型機台射出', en: 'Large Tonnage Injection',
    img: 'large', type: 'large',
    desc: '大型鎖模設備與大件成型經驗，適合結構件、箱體與大面積零件。',
    badge: ['1200T', '最大鎖模噸數'],
    intro: '大型機台射出以高鎖模噸數設備承接大尺寸、厚肉或投影面積大的零件。這類零件在成型時容易出現翹曲、縮水與充填不足，需要在模具流道配置、保壓曲線與冷卻時間上逐步調整。前行以實際試模數據固定製程參數，再轉入量產，確保批次間尺寸穩定。',
    feats: [
      ['expand', '大投影面積成型', '適合箱體、面板、承載結構等大面積零件，降低分件與組裝成本。'],
      ['layers', '厚肉件製程控制', '以保壓與冷卻條件抑制縮水與內應力，維持尺寸精度。'],
      ['mold', '模具評估協助', '於開模前檢討澆口位置、脫模角與頂出方式，減少後續修模。'],
      ['calendar', '量產排程彈性', '可依專案安排專機生產，配合交期調整產線。'],
    ],
    equip: ['大型臥式射出成型機，涵蓋中大噸數區間', '搭配吊掛與模具搬運設備，縮短換模時間', '模溫機與乾燥設備依材料需求配置'],
    equipNote: '設備清單與可成型尺寸範圍，歡迎於詢價時索取。',
    mats: [['PP', '耐化學、成本低'], ['PE', '韌性佳、耐衝擊'], ['ABS', '尺寸穩定、易加工'], ['PC', '高透明、耐衝擊'], ['PA', '耐磨、機械強度高'], ['玻纖強化料', '剛性與尺寸穩定性提升']],
    apps: [['gear', '設備機構件', '機台外殼、承載座與結構支架'], ['box', '物流與載具', '週轉箱、托盤類大型件'], ['nut', '工業零組件', '需整件成型的大面積零件']],
  },
  {
    id: 'teflon', file: 'products-teflon.html', t: '鐵氟龍射出', en: 'Fluoropolymer Injection',
    img: 'teflon', type: 'teflon',
    desc: '可熔融加工的氟樹脂（PFA、FEP）射出，耐化學、耐高溫、高潔淨。',
    badge: ['260°C', 'PFA 連續使用溫度'],
    intro: '一般所稱的「鐵氟龍」為氟樹脂的通稱。其中 PTFE 熔融黏度極高，無法以一般射出成型加工，須採壓製燒結；可射出成型的為 PFA、FEP 等可熔融加工的氟樹脂。前行以專用料管與模具配置進行氟樹脂成型，並在換料與清機流程上管控，避免交叉污染。',
    feats: [
      ['flask', '耐化學腐蝕', '可接觸強酸、強鹼與有機溶劑，適用化工與製程設備。'],
      ['temp', '耐高溫穩定', 'PFA 可長期於高溫環境使用，材質不易劣化。'],
      ['micro', '高潔淨低析出', '表面不沾黏、析出量低，適合高潔淨度製程環境。'],
      ['clip', '專用製程管控', '氟樹脂與一般料分開管理，換料與清機有標準程序。'],
    ],
    equip: ['氟樹脂專用料管與螺桿配置', '高溫模溫控制設備', '換料清機標準作業，避免材料交叉污染'],
    equipNote: 'PTFE 無法熔融射出，若需求為 PTFE 件，建議改以壓製燒結加工評估。',
    mats: [['PFA', '耐高溫、耐化學，透明度佳'], ['FEP', '加工溫度較低，電氣性質優異'], ['ETFE', '機械強度較高、耐輻射'], ['PVDF', '剛性佳、耐磨耗'], ['PTFE', '無法熔融射出，須壓製燒結']],
    apps: [['pipe', '化工製程設備', '管件、閥件、襯裡零件'], ['chip', '半導體相關設備', '高潔淨度流體件'], ['scope', '實驗與分析器材', '耐藥品容器與配件']],
  },
  {
    id: 'special', file: 'products-special.html', t: '特殊材料射出', en: 'Engineering Plastics Injection',
    img: 'special', type: 'special',
    desc: 'PEEK、PPS、PEI 等工程塑膠與改質材料成型，依特性調整製程。',
    badge: ['300°C+', '高溫料成型能力'],
    intro: '特殊材料射出處理的是高溫工程塑膠與改質材料。這類材料的成型溫度高、流動窗口窄，對乾燥條件、模溫與射速都較敏感。前行依材料供應商的建議條件為基準，透過試模收斂參數，並記錄每批材料的成型條件供後續追溯。',
    feats: [
      ['flame', '高溫工程塑膠成型', 'PEEK、PPS、PEI 等高熔點材料的成型經驗。'],
      ['dry', '材料乾燥管控', '依材料規格進行除濕乾燥，避免水解與銀紋。'],
      ['fiber', '改質料加工', '玻纖、碳纖與導電填充料的成型與磨耗對策。'],
      ['trace', '參數可追溯', '每批次記錄成型條件，便於後續重現與檢討。'],
    ],
    equip: ['高溫料專用螺桿與加熱配置', '除濕乾燥機，依材料設定露點與時間', '高溫模溫機，維持模面溫度穩定'],
    equipNote: '新材料導入前會先進行小批試模，確認成型窗口後再報價。',
    mats: [['PEEK', '耐高溫、耐磨、機械強度高'], ['PPS', '尺寸穩定、耐化學'], ['PEI', '耐熱、阻燃、尺寸穩定'], ['PSU／PPSU', '耐蒸氣滅菌、韌性佳'], ['LCP', '流動性佳、適合薄件'], ['GF／CF 強化料', '剛性與耐磨耗提升']],
    apps: [['gear', '精密機構件', '耐磨、耐熱的傳動與定位件'], ['bolt', '電子相關零件', '需耐焊接高溫與尺寸穩定之件'], ['temp', '工業設備零件', '長時間高溫運轉環境使用']],
  },
];

/* ---------- 產品項目資料（每個分類下的可代工品項） ----------
   所有品項皆為依客戶圖面製造的代工類型，非現貨標準品。
   規格欄位為一般可承接的範圍，實際以圖面評估結果為準。 */
export const PRODUCTS = [
  /* 大型機台射出 */
  {
    id: 'large-housing', cat: 'large', t: '設備機構外殼件', en: 'Equipment Housing',
    desc: '機台外殼、護罩與面蓋類大面積件，以整件成型取代鈑金分件組裝。',
    lead: '設備外殼件多為大投影面積、薄肉搭配局部加強肋的結構。成型重點在於充填平衡與翹曲控制：肋位過厚會在外觀面留下縮水痕，分模與頂出位置則直接影響外觀等級。開模前會先就肉厚分布與澆口位置提出調整建議。',
    specs: [['常用材料', 'PP、ABS、PC／ABS、玻纖強化 PP'], ['一般尺寸範圍', '單邊 300–1200 mm'], ['一般肉厚', '2.5–5 mm，肋厚建議為主肉厚 0.5–0.6 倍'], ['外觀處理', '咬花、鏡面、噴漆或貼標，依需求安排二次加工'], ['一般公差', '依 DIN 16742 一般等級，關鍵尺寸可另行協議']],
    feats: [['link', '整件成型，減少分件與組裝工時'], ['draw', '外觀面縮水與夾線位置於開模前先行檢討'], ['tool', '可配合咬花、噴漆等後處理'], ['nut', '支援埋入螺母與嵌件成型']],
    apps: [
      ['工具機與自動化設備外罩', '以整件成型取代鈑金分件，外觀面的接縫與段差一併消除。', 'hero-1'],
      ['檢測儀器機殼', '薄肉搭配局部加強肋，兼顧外殼剛性與整體重量。', 'shot-4'],
      ['電控箱與面蓋', '可一併成型螺母埋入位與線槽結構，減少後加工工序。', 'shot-6'],
    ],
    note: '大面積外觀件建議於詢價時提供外觀等級定義（A／B 面），以便評估模具與產線安排。',
  },
  {
    id: 'large-crate', cat: 'large', t: '物流週轉箱與棧板', en: 'Logistics Crate & Pallet',
    desc: '週轉箱、料箱與棧板類結構件，耐重複堆疊與長期使用。',
    lead: '週轉與承載類零件的設計重點在於剛性與重量的平衡。成型上須控制長流道的充填壓力差，避免遠端缺料或近澆口過保壓造成變形。此類產品多為長期重複使用，材料的耐候與耐衝擊性也會一併評估。',
    specs: [['常用材料', 'PP、HDPE、改質 PP（提升耐衝擊）'], ['一般尺寸範圍', '長邊 400–1200 mm'], ['一般肉厚', '3–6 mm'], ['可選加工', '模內貼標、雷射標示、顏色客製'], ['結構選項', '可堆疊、可折疊、底部補強肋']],
    feats: [['wave', '長流道充填與保壓條件已有實際調校經驗'], ['layers', '可依堆疊負載調整肋位設計'], ['cycle', '支援回收料比例評估'], ['tag', '顏色與標示可依客戶規範配置']],
    apps: [
      ['廠內物料週轉', '耐重複堆疊與碰撞，材料以耐衝擊改質 PP 為主。', 'plant-1'],
      ['成品出貨包裝', '可依客戶料件尺寸客製內格配置與標示位置。', 'shot-2'],
      ['倉儲棧板與料架配件', '底部補強肋依堆疊負載配置，長期使用不易變形。', 'hero-1'],
    ],
    note: '若有承載重量或堆疊層數的明確規範，請於詢價時提供，便於同步檢討肋位與材料。',
  },
  {
    id: 'large-panel', cat: 'large', t: '大面積面板件', en: 'Large Panel',
    desc: '平板、蓋板與擋板類零件，重點在平面度與翹曲控制。',
    lead: '大面積平板件最常見的問題是翹曲。成型時模面兩側的冷卻速率差異、玻纖配向與頂出時機都會影響最終平面度。前行以模溫分區控制與延長冷卻時間收斂變形量，並在試模階段以實測數據確認可達到的平面度範圍。',
    specs: [['常用材料', 'ABS、PC、PP、玻纖強化 PA'], ['一般尺寸範圍', '單邊 300–1000 mm'], ['一般肉厚', '2–4 mm'], ['平面度', '依尺寸與材料而異，試模後提供實測值'], ['可選加工', '鑽孔、CNC 修邊、埋入件']],
    feats: [['grid', '模溫分區控制，降低兩面冷卻差異'], ['flat', '試模階段提供平面度實測數據'], ['clamp', '可搭配治具矯正與定型'], ['tool', '支援後續鑽孔與修邊加工']],
    apps: [
      ['設備擋板與隔板', '大面積平板以模溫分區控制收斂翹曲，維持平面度。', 'shot-2'],
      ['檢修蓋板', '可搭配鑽孔與 CNC 修邊，直接對應既有鎖固孔位。', 'plant-2'],
      ['面板基材', '平面度於試模階段提供實測值，再據以定義圖面公差。', 'shot-1'],
    ],
    note: '平面度要求嚴格時，建議先以小批試模確認可達範圍，再據以定義圖面公差。',
  },
  {
    id: 'large-frame', cat: 'large', t: '承載結構支架', en: 'Structural Frame',
    desc: '需承受負載的支架、底座與固定件，以強化材料取代金屬件。',
    lead: '結構支架類零件常以玻纖強化材料取代金屬，以減輕重量並降低加工成本。設計上需注意玻纖配向造成的異向收縮，以及結合線位置落在受力區時的強度折減。澆口配置會依受力方向調整，讓結合線避開關鍵斷面。',
    specs: [['常用材料', '玻纖強化 PA、PP-GF、PBT-GF'], ['一般尺寸範圍', '單邊 200–800 mm'], ['一般肉厚', '3–8 mm'], ['嵌件', '可埋入螺母、軸套與金屬補強件'], ['一般公差', '關鍵孔位可加嚴，依試模結果協議']],
    feats: [['draw', '澆口配置考量受力方向與結合線位置'], ['nut', '可埋入金屬嵌件提升鎖固強度'], ['fiber', '玻纖異向收縮於模具設計階段先行補償'], ['weight', '減重與耐蝕優於金屬加工件']],
    apps: [
      ['設備底座與支撐件', '以玻纖強化料取代金屬件，減重同時維持結構剛性。', 'hero-2'],
      ['馬達與泵浦固定座', '可埋入金屬嵌件，提升鎖固強度與重複拆裝壽命。', 'plant-2'],
      ['機構連結件', '澆口配置避開受力斷面，降低結合線造成的強度折減。', 'shot-1'],
    ],
    note: '若零件有明確受力規範，請提供負載條件；必要時可建議改以模流分析輔助評估。',
  },

  /* 鐵氟龍射出（PFA／FEP） */
  {
    id: 'teflon-fitting', cat: 'teflon', t: 'PFA 管件與接頭', en: 'PFA Fitting',
    desc: '接頭、三通與轉接件，耐強酸鹼與高溫流體。',
    lead: 'PFA 管件用於輸送腐蝕性或高純度流體。成型重點在於螺牙與密封面的尺寸穩定，以及避免內部殘留應力造成使用中變形。氟樹脂收縮率較一般塑膠大，模具尺寸須依實測收縮率修正，通常需經一至兩次試模才能收斂。',
    specs: [['材料', 'PFA（主要）、FEP'], ['一般口徑範圍', '1/8"–2"，特殊規格另行評估'], ['耐溫', 'PFA 連續使用約 260°C；FEP 約 200°C'], ['耐化學', '可接觸強酸、強鹼與多數有機溶劑'], ['成型注意', '收縮率大，模具尺寸需依實測修正']],
    feats: [['seal', '螺牙與密封面尺寸經試模收斂後固定參數'], ['pipe', '氟樹脂專用料管，避免交叉污染'], ['drop', '可依流體規格建議 PFA 或 FEP'], ['micro', '低析出，適合高純度流體']],
    apps: [
      ['化工製程配管', 'PFA 長期接觸強酸鹼不劣化，且無金屬離子溶出疑慮。', 'teflon'],
      ['酸鹼輸送系統', '螺牙與密封面尺寸經試模收斂後固定成型參數。', 'shot-3'],
      ['半導體濕製程流路', '低析出、低顆粒，適合高純度藥液輸送。', 'p-teflon-fluid'],
    ],
    note: 'PTFE 無法以射出成型加工，若圖面指定 PTFE，須改以壓製燒結評估或變更為 PFA。',
  },
  {
    id: 'teflon-valve', cat: 'teflon', t: '閥體與內襯零件', en: 'Valve & Lining',
    desc: '閥內襯、襯裡件與密封相關零件，提供金屬件的耐蝕保護層。',
    lead: '襯裡類零件的作用是在金屬結構內側提供耐蝕層。成型上需控制厚度均勻性與貼合度，厚薄不均會在熱循環下產生剝離或裂紋。此類零件通常搭配金屬本體使用，尺寸配合度須在試模階段與客戶的金屬件一併確認。',
    specs: [['材料', 'PFA、FEP、PVDF'], ['一般肉厚', '1.5–5 mm'], ['耐溫', '依材料而異，PFA 可達約 260°C'], ['配合方式', '可與客戶提供之金屬本體試配'], ['表面要求', '內表面平整、無夾線於密封區']],
    feats: [['layers', '厚度均勻性為主要管控項目'], ['seal', '密封面避開夾線與澆口位置'], ['ruler', '可與客戶金屬件試配確認尺寸'], ['cycle', '耐熱循環，降低剝離風險']],
    apps: [
      ['耐蝕閥件內襯', '在金屬本體內側提供耐蝕層，厚度均勻性為主要管控項目。', 'teflon'],
      ['泵浦與管路襯裡', '可與客戶提供的金屬件試配，確認配合公差與組裝方式。', 'shot-3'],
      ['反應槽配件', '耐熱循環，降低長期使用後的剝離與裂紋風險。', 'p-teflon-fluid'],
    ],
    note: '襯裡件建議提供金屬本體圖面或實品，以便檢討配合公差與組裝方式。',
  },
  {
    id: 'teflon-fluid', cat: 'teflon', t: '高潔淨流體零件', en: 'High-purity Fluid Part',
    desc: '低析出、低顆粒的流體接觸件，適用高潔淨度製程環境。',
    lead: '高潔淨度零件的管控重點不在尺寸，而在污染控制。前行以氟樹脂專用料管生產，換料與清機有固定程序，成型後依客戶要求安排清潔與包裝方式，避免搬運過程中引入顆粒。相關作業條件可於詢價時一併討論。',
    specs: [['材料', 'PFA（高純度等級）、FEP'], ['潔淨管控', '專用料管、固定清機程序'], ['包裝', '可依需求採雙層潔淨包裝'], ['可提供文件', '材料證明、成型條件紀錄'], ['後加工', '視需求安排清洗，條件另行議定']],
    feats: [['grid', '氟樹脂與一般料完全分開管理'], ['clip', '換料清機有標準作業程序'], ['box', '可配合客戶指定的包裝與標示方式'], ['trace', '保留每批次成型條件紀錄']],
    apps: [
      ['半導體濕製程流體件', '氟樹脂專用料管與固定清機程序，避免交叉污染。', 'p-teflon-fluid'],
      ['分析儀器流路配件', '析出量低，不影響微量分析的量測結果。', 'shot-4'],
      ['高純度化學品輸送', '可依需求採雙層潔淨包裝，並附材料證明文件。', 'teflon'],
    ],
    note: '潔淨度等級需求請於詢價時明確說明，前行會先確認現有條件是否符合再行報價。',
  },
  {
    id: 'teflon-thin', cat: 'teflon', t: 'FEP 薄件與護套', en: 'FEP Thin-wall Part',
    desc: '薄壁套管、護套與絕緣件，兼具耐化學與電氣特性。',
    lead: 'FEP 的成型溫度較 PFA 低、流動性佳，適合薄壁與需要一定透明度的零件；電氣絕緣性質亦優於多數工程塑膠。薄壁件的難點在於充填速度與冷卻時間的平衡，過快易產生應力、過慢則會短射，需以試模逐步收斂。',
    specs: [['材料', 'FEP（主要）、PFA'], ['一般肉厚', '0.8–2.5 mm'], ['耐溫', 'FEP 連續使用約 200°C'], ['電氣特性', '介電常數低、絕緣性佳'], ['外觀', '半透明，可辨識內部流體']],
    feats: [['wave', '薄壁充填參數經試模收斂'], ['bolt', '兼具耐化學與電氣絕緣特性'], ['scope', '半透明外觀便於流體目視確認'], ['temp', '成型溫度較 PFA 低，製程窗口較寬']],
    apps: [
      ['線材與感測器護套', '薄壁成型兼具耐化學與電氣絕緣，半透明可目視內部。', 'p-teflon-thin'],
      ['薄壁套管與墊片', '肉厚 0.8–2.5 mm，充填速度與冷卻時間經試模收斂。', 'shot-3'],
      ['絕緣隔離件', '介電常數低，適合高頻與高壓環境使用。', 'special'],
    ],
    note: '肉厚低於 1 mm 的零件，建議先提供圖面評估成型可行性再安排開模。',
  },

  /* 特殊材料射出 */
  {
    id: 'special-peek', cat: 'special', t: 'PEEK 耐磨傳動件', en: 'PEEK Wear Part',
    desc: '齒輪、軸套與滑動件，取代金屬以降低磨耗與重量。',
    lead: 'PEEK 兼具耐高溫、耐磨與機械強度，常用於取代金屬傳動件。成型關鍵在乾燥與模溫：乾燥不足會在成型後出現銀紋與強度下降，模溫不足則結晶度不均、尺寸會隨使用時間變化。前行依材料規格設定乾燥露點與時間，並以高溫模溫機維持模面溫度。',
    specs: [['材料', 'PEEK（純料）、PEEK-GF30、PEEK-CF30'], ['一般尺寸範圍', '單邊 5–200 mm'], ['一般肉厚', '1–8 mm'], ['模溫', '約 170–200°C，依材料規格設定'], ['乾燥條件', '依材料規格設定露點與時間並留存紀錄']],
    feats: [['dry', '乾燥與模溫條件依材料規格執行並記錄'], ['fiber', '可選純料或玻纖／碳纖強化等級'], ['gear', '耐磨耗，適合連續運轉環境'], ['weight', '重量與加工成本低於金屬件']],
    apps: [
      ['傳動齒輪與軸套', '耐磨耗且自潤性佳，取代金屬件可降低運轉噪音。', 'p-special-peek'],
      ['滑動與導引件', '長時間運轉下尺寸穩定，減少定期更換頻率。', 'shot-3'],
      ['高溫環境運轉零件', '模溫控制於 170–200°C，確保結晶度均勻。', 'hero-1'],
    ],
    note: 'PEEK 材料成本較高，建議於詢價時一併提供年用量，以便評估模具與批量方案。',
  },
  {
    id: 'special-pps', cat: 'special', t: 'PPS 耐化學結構件', en: 'PPS Structural Part',
    desc: '尺寸穩定、耐藥品的結構零件，適合長期高溫環境。',
    lead: 'PPS 的吸水率低、尺寸穩定性佳，在高溫與化學環境下不易變形，常用於泵浦、閥件與電子封裝周邊。其流動性佳但脆性較高，澆口與頂出設計需避免應力集中；玻纖強化等級的異向收縮亦須在模具尺寸上預先補償。',
    specs: [['材料', 'PPS-GF40、PPS-GF/MF 複合強化'], ['一般尺寸範圍', '單邊 10–250 mm'], ['一般肉厚', '1.5–6 mm'], ['耐溫', '連續使用約 200–220°C'], ['特性', '吸水率低，濕度對尺寸影響小']],
    feats: [['fiber', '玻纖異向收縮於模具階段先行補償'], ['mold', '頂出位置避開薄弱斷面，降低碎裂風險'], ['temp', '長期高溫下尺寸穩定'], ['flask', '耐多數工業用化學品']],
    apps: [
      ['泵浦與閥件零組件', '耐多數工業用化學品，吸水率低、濕度對尺寸影響小。', 'p-special-pps'],
      ['電子封裝周邊件', '可承受迴焊高溫，製程中不變形。', 'shot-3'],
      ['高溫流體接觸件', '連續使用約 200–220°C，長期不劣化。', 'teflon'],
    ],
    note: 'PPS 脆性較高，若零件有組裝鎖固需求，建議一併檢討是否採用金屬嵌件。',
  },
  {
    id: 'special-pei', cat: 'special', t: 'PEI 耐熱電子件', en: 'PEI Heat-resistant Part',
    desc: '耐熱、阻燃且尺寸穩定的零件，可承受焊接製程溫度。',
    lead: 'PEI（常見商品名 Ultem）具備耐熱、阻燃與良好的尺寸穩定性，適合須通過回焊或高溫清洗的零件。成型上對水分敏感，乾燥不足會造成水解並明顯降低強度；料溫偏高則易產生黃化與分解，製程窗口需以試模確認。',
    specs: [['材料', 'PEI（純料）、PEI-GF30'], ['一般尺寸範圍', '單邊 5–150 mm'], ['一般肉厚', '1–5 mm'], ['耐溫', '玻璃轉移溫度約 215°C'], ['阻燃', '多數等級具 UL94 V-0，依材料規格為準']],
    feats: [['dry', '除濕乾燥條件依材料規格執行'], ['temp', '料溫管控避免黃化與分解'], ['flame', '耐焊接與高溫清洗製程'], ['ruler', '尺寸穩定，適合精密組裝件']],
    apps: [
      ['電子連接器周邊件', '尺寸穩定且多數等級具阻燃性，適合精密組裝。', 'p-special-pei'],
      ['需通過回焊之結構件', '玻璃轉移溫度約 215°C，可承受焊接製程溫度。', 'shot-6'],
      ['醫療與分析設備耐熱零件', '可耐高溫清洗，材料等級依客戶指定規範確認。', 'plant-4'],
    ],
    note: '若零件須通過特定阻燃或生物相容性規範，請提供標準編號，以便確認材料等級是否符合。',
  },
  {
    id: 'special-fiber', cat: 'special', t: '玻纖／碳纖強化件', en: 'Fiber-reinforced Part',
    desc: '以纖維強化提升剛性與尺寸穩定性的結構零件。',
    lead: '纖維強化料可大幅提升剛性與耐熱變形溫度，但也帶來兩個製程課題：一是異向收縮造成的翹曲，二是纖維對螺桿與模具的磨耗。前行在模具設計階段即依纖維配向補償收縮，並對高磨耗料採用耐磨螺桿與定期檢查，維持尺寸一致性。',
    specs: [['材料', 'PA-GF、PBT-GF、PP-GF、PEEK-CF 等'], ['纖維含量', '一般 15–40%，依需求選用'], ['一般肉厚', '2–6 mm'], ['表面', '纖維可能浮出表面，外觀件需先確認等級'], ['磨耗對策', '耐磨螺桿與模具鋼材選用']],
    feats: [['fiber', '依纖維配向補償異向收縮'], ['gear', '高磨耗料採耐磨螺桿並定期檢查'], ['temp', '剛性與耐熱變形溫度明顯提升'], ['flex', '可依需求調整纖維含量']],
    apps: [
      ['取代金屬的結構支架', '剛性接近金屬件，重量與加工成本明顯降低。', 'hero-2'],
      ['高剛性機構件', '纖維含量一般 15–40%，可依剛性需求調整。', 'p-special-pps'],
      ['耐熱負載零件', '熱變形溫度提升，適合長時間高溫承載。', 'hero-1'],
    ],
    note: '纖維強化件的外觀面會有纖維浮纖現象，若為外觀零件建議改以純料或搭配表面處理。',
  },
];

const photos = ['shot-1', 'shot-2', 'shot-3', 'shot-4', 'shot-5'];
const capOf = (id) => CAPS.find(c => c.id === id);
const prodFile = (p) => `product-${p.id}.html`;
const prodImg = (p) => `p-${p.id}`;

/* 產品卡片（分類頁與相關產品共用） */
const pcard = (p) => `<a class="card" href="${prodFile(p)}">
<div class="card__im"><div class="ph" style="background-image:url(${src(prodImg(p))})"></div></div>
<div class="card__bd"><span class="card__en">${p.en}</span><h3>${p.t}</h3><p>${p.desc}</p>
<span class="tlink"><span class="ul">產品介紹</span>${ic.ar}</span></div></a>`;

/* ---------- 分類總覽頁 ---------- */
function category(c) {
  const list = PRODUCTS.filter(p => p.cat === c.id);
  const others = CAPS.filter(x => x.id !== c.id);
  const body = `
<section class="sec"><div class="wrap split">
<div class="split__tx rv-l">${head2({ eyebrow: 'Overview', title: '分類簡介' })}
<p class="lead">${c.intro}</p>
<a class="btn btn--ghost" style="margin-top:14px" href="contact.html?type=${c.type}#inquiry">就此分類詢價${ic.ar}</a></div>
<div class="split__im rv-r">${fig(c.img, '4x3')}<span class="accent"></span></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Products', title: '產品項目', desc: `此分類目前承接的 ${list.length} 類品項，點選可查看各品項的規格與製程說明。所有零件皆依客戶圖面製造，不提供標準品販售。`, center: true })}
<div class="grid g-4 swipe" data-stag>${list.map(pcard).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Features', title: '分類特色', center: true })}
<div class="grid g-4 duo" data-stag>${c.feats.map(([k, t, d], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><div class="ic__ico">${fico(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec sec--gray"><div class="wrap split split--rev">
<div class="split__im rv-l">${fig('oem', '4x3', '生產現場｜替換實拍照')}</div>
<div class="split__tx rv-r">${head2({ eyebrow: 'Equipment', title: '主要設備' })}
<ul class="ticks">${c.equip.map(e => `<li>${e}</li>`).join('')}</ul>
<p class="sec-desc" style="margin-top:22px">${c.equipNote}</p></div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Materials', title: '可加工材料', desc: '以下為常用材料，其他材料可提供規格書評估。' })}
<div class="tbl-wrap rv"><table class="tbl"><thead><tr><th class="tbl__k">材料</th><th>特性與適用說明</th></tr></thead>
<tbody>${c.mats.map(([m, d]) => `<tr><td><strong class="en">${m}</strong></td><td>${d}</td></tr>`).join('')}</tbody></table></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Applications', title: '應用領域', desc: '以下為目前實際服務的產業與零件類型。', center: true })}
<div class="grid g-3 duo" data-stag>${c.apps.map(([k, t, d]) => `<div class="ic">
<div class="ic__ico">${fico(k)}</div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Gallery', title: '製程照片', desc: '點擊可放大檢視。', center: true })}
<div class="wallg rv">${photos.map((p, i) => `<div class="it" data-lb="${src(p)}" data-cap="${c.t}｜製程照片 ${i + 1}">
<div class="ph" style="background-image:url(${src(p)})"></div>
<div class="zi">${ic.zoom}</div><div class="cp">${c.t}｜製程照片 ${i + 1}</div></div>`).join('')}</div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Other Categories', title: '其他分類', center: true })}
<div class="grid g-2 swipe" data-stag>${others.map(o => `<a class="card" href="${o.file}">
<div class="card__im" style="aspect-ratio:21/9"><div class="ph" style="background-image:url(${src(o.img)})"></div></div>
<div class="card__bd"><span class="card__en">${o.en}</span><h3>${o.t}</h3><p>${o.desc}</p>
<span class="tlink"><span class="ul">查看分類</span>${ic.ar}</span></div></a>`).join('')}</div>
</div></section>`;

  writeFileSync(c.file, head({ title: c.t, desc: `${c.t}｜${c.desc}前行科技提供 OEM／ODM 射出代工，歡迎提供圖面評估。` })
    + header('products.html')
    + banner({ title: c.t, en: c.en, img: c.img, crumbs: [{ t: '產品項目', h: 'products.html' }, { t: c.t }] })
    + body + cta({ title: `需要${c.t}的代工評估？`, type: c.type }) + footer());
}

/* ---------- 產品詳細頁 ---------- */
const makeFlow = [
  { ico: 'draw', t: '圖面評估', d: '確認成型可行性與模具方案；檢討肉厚、拔模角與公差設定，提出可能影響成型穩定度的項目。' },
  { ico: 'mold', t: '模具規劃', d: '依零件外形與材料流動性決定澆口位置，規劃冷卻水路與頂出方式。' },
  { ico: 'scope', t: '試模驗證', d: '試模後量測關鍵尺寸，調整溫度、壓力與保壓時間，直到結果穩定收斂。' },
  { ico: 'gear', t: '量產製造', d: '參數固定後排入量產，製程中依規範巡檢，確保批次之間的尺寸與外觀一致。' },
  { ico: 'box', t: '檢驗出貨', d: '完成檢驗後依客戶指定方式包裝與標示，隨貨附上檢驗紀錄交付。' },
];

function detail(p) {
  const c = capOf(p.cat);
  const rel = PRODUCTS.filter(x => x.cat === p.cat && x.id !== p.id);
  const body = `
<section class="sec"><div class="wrap split">
<div class="split__im rv-l">${fig(prodImg(p), '4x3')}<span class="accent"></span></div>
<div class="split__tx rv-r">
<div class="eyebrow en">Overview</div>
<h2 class="sec-title" style="margin-bottom:18px">產品說明</h2>
<p class="lead">${p.lead}</p>
<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:28px">
<a class="btn" href="contact.html?type=${c.type}#inquiry" data-mag>提供圖面詢價${ic.ar}</a>
<a class="btn btn--ghost" href="${c.file}">回到${c.t}${ic.ar}</a></div>
</div></div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Specifications', title: '規格與製程條件', desc: '以下為一般可承接的範圍，實際規格以圖面評估結果為準。' })}
<div class="tbl-wrap rv"><table class="tbl"><tbody>
${p.specs.map(([k, v]) => `<tr><th class="tbl__k">${k}</th><td>${v}</td></tr>`).join('')}
</tbody></table></div>
<p class="sec-desc" style="margin-top:22px">${p.note}</p>
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Features', title: '製程重點', center: true })}
<div class="grid g-4 duo" data-stag>${p.feats.map(([k, f], i) => `<div class="ic">
<div class="ic__n en">0${i + 1}</div><div class="ic__ico">${fico(k)}</div><h3 style="font-size:17px">${f}</h3></div>`).join('')}</div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Applications', title: '常見應用', desc: '點選右側項目可切換對應的照片與說明。', center: true })}
${shw(p.apps.map(([t, d, img]) => ({ img, t, d })))}
</div></section>

<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Process', title: '製作流程', desc: '自圖面評估到出貨的一貫化流程，各階段時程依專案複雜度調整。', center: true })}
${flow(makeFlow)}
<div style="text-align:center;margin-top:52px"><a class="btn btn--ghost" href="services-material.html">了解合作方式${ic.ar}</a></div>
</div></section>

<section class="sec sec--gray"><div class="wrap">
${head2({ eyebrow: 'Related', title: `${c.t}的其他品項`, center: true })}
<div class="grid g-3 swipe" data-stag>${rel.map(pcard).join('')}</div>
</div></section>`;

  writeFileSync(prodFile(p), head({ title: `${p.t}｜${c.t}`, desc: `${p.t}（${p.en}）｜${p.desc}前行科技依客戶圖面提供射出成型代工。` })
    + header('products.html')
    + banner({
      title: p.t, en: p.en, img: prodImg(p),
      crumbs: [{ t: '產品項目', h: 'products.html' }, { t: c.t, h: c.file }, { t: p.t }],
    })
    + body + cta({ title: `需要${p.t}的代工評估？`, type: c.type }) + footer());
}

/* ---------- 產品項目總覽頁 ---------- */
const overview = `<section class="sec"><div class="wrap">
${head2({ eyebrow: 'Categories', title: '依零件尺寸與材料特性，選擇對應產線', desc: `前行科技的射出能力分為三大分類，共 ${PRODUCTS.length} 類代工品項。此頁為製造能力介紹，不提供標準品販售；所有零件皆依客戶圖面與規格客製製造。`, center: true })}
${CAPS.map((c, i) => {
  const list = PRODUCTS.filter(p => p.cat === c.id);
  return `<div class="cap">
<div class="cap__im ${i % 2 ? 'rv-r' : 'rv-l'}">${fig(c.img, '4x3')}</div>
<div class="cap__tx ${i % 2 ? 'rv-l' : 'rv-r'}">
<span class="cap__n en">0${i + 1}</span><h3>${c.t}</h3><div class="cap__en">${c.en}</div>
<div class="cap__spec"><b class="en">${c.badge[0]}</b><span>${c.badge[1]}</span></div>
<p>${c.intro.slice(0, 110)}…</p>
<ul class="ticks" style="margin:20px 0 28px">${list.map(p => `<li><a href="${prodFile(p)}">${p.t}</a></li>`).join('')}</ul>
<a class="btn btn--ghost" href="${c.file}">查看分類總覽${ic.ar}</a></div>
</div>`;
}).join('')}
</div></section>`;

writeFileSync('products.html', head({ title: '產品項目', desc: '前行科技三大射出分類：大型機台射出、氟樹脂（PFA／FEP）射出、特殊材料射出，共 12 類代工品項，提供 OEM／ODM 客製化製造。' })
  + header('products.html')
  + banner({ title: '產品項目', en: 'Products', img: 'hero-1', crumbs: [{ t: '產品項目' }] })
  + overview + cta() + footer());

CAPS.forEach(category);
PRODUCTS.forEach(detail);
console.log(`products.html + ${CAPS.length} 分類頁 + ${PRODUCTS.length} 產品頁`);
