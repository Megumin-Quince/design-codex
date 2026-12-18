import type { LocalizedRecord } from "@/i18n/config";

export type EditionId = "rose-gold" | "titanium" | "platinum";
export type SalonId = "geneva" | "tokyo" | "shanghai";

export interface ObsidianFlagshipCopy {
  brandName: string;
  navLinks: [string, string, string];
  salonCta: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  editionLabel: string;
  refLabel: string;
  reserveLabel: string;
  freqLabel: string;
  editions: Record<
    EditionId,
    {
      name: string;
      caseMat: string;
      ref: string;
      reserve: string;
      freq: string;
      note: string;
    }
  >;
  craftEyebrow: string;
  craftTitle: string;
  chapters: [
    { num: string; title: string; desc: string },
    { num: string; title: string; desc: string },
    { num: string; title: string; desc: string },
  ];
  salonEyebrow: string;
  salonTitle: string;
  requestBtn: string;
  confirmedBtn: string;
  salons: Record<
    SalonId,
    {
      city: string;
      address: string;
      hours: string;
    }
  >;
  footer: string;
}

export const OBSIDIAN_FLAGSHIP_COPY: LocalizedRecord<ObsidianFlagshipCopy> = {
  en: {
    brandName: "ATELIER VANCE · GENÈVE",
    navLinks: ["Calibre 09", "Savoir-Faire", "Private Salon"],
    salonCta: "Private Salon",
    eyebrow: "CALIBRE 09 · EDITION OF 36 PIECES",
    headline: "Architecture measured in fifths of a second.",
    subtitle:
      "Hand-beveled bridges in brushed champagne gold suspended beneath domed obsidian sapphire.",
    editionLabel: "SELECT EDITION",
    refLabel: "REFERENCE",
    reserveLabel: "POWER RESERVE",
    freqLabel: "OSCILLATION",
    editions: {
      "rose-gold": {
        name: "Champagne Gold & Onyx",
        caseMat: "18k Champagne Gold",
        ref: "AV-09-AU",
        reserve: "84 Hours",
        freq: "28,800 vph",
        note: "Blackened solid silver dial paired with hand-frosted gold bridges.",
      },
      titanium: {
        name: "Grade 5 Brushed Titanium",
        caseMat: "Micro-Blasted Titanium",
        ref: "AV-09-TI",
        reserve: "84 Hours",
        freq: "28,800 vph",
        note: "Featherweight case with exposed gunmetal ruthenium escapement.",
      },
      platinum: {
        name: "Platinum Lunar Edition",
        caseMat: "950 Mirror Platinum",
        ref: "AV-09-PT",
        reserve: "96 Hours",
        freq: "21,600 vph",
        note: "Twin-barrel extended reserve housed in high-density 950 platinum.",
      },
    },
    craftEyebrow: "SAVOIR-FAIRE",
    craftTitle: "Three hundred hours of silent handcraft.",
    chapters: [
      {
        num: "01",
        title: "Hand-Beveled Bridges",
        desc: "Every interior angle is filed and burnished with gentian wood over 42 bench hours.",
      },
      {
        num: "02",
        title: "Free-Sprung Balance",
        desc: "Variable-inertia gold timing weights calibrated across six astronomical positions.",
      },
      {
        num: "03",
        title: "Acoustic Chime Case",
        desc: "Hollowed acoustic lugs amplify the minute repeater without synthetic gaskets.",
      },
    ],
    salonEyebrow: "BY APPOINTMENT",
    salonTitle: "Experience Calibre 09 in a private salon.",
    requestBtn: "Request Private Viewing",
    confirmedBtn: "Invitation Request Sent",
    salons: {
      geneva: {
        city: "Geneva",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "Mon – Sat · By Appointment",
      },
      tokyo: {
        city: "Tokyo",
        address: "Minami-Aoyama 5-7, Minato-ku, Tokyo",
        hours: "Tue – Sun · By Appointment",
      },
      shanghai: {
        city: "Shanghai",
        address: "Middle Huaihai Rd 796, Huangpu, Shanghai",
        hours: "Tue – Sun · By Appointment",
      },
    },
    footer: "Fictional noir luxury flagship website for Design Codex (obsidian-flagship).",
  },
  "zh-CN": {
    brandName: "ATELIER VANCE · 日内瓦",
    navLinks: ["09 号机芯", "制表工艺", "私人沙龙"],
    salonCta: "私人沙龙",
    eyebrow: "CALIBRE 09 · 全球限量 36 枚",
    headline: "以五分之一秒雕刻的精密建筑。",
    subtitle:
      "穹顶黑曜石蓝宝石表镜下，悬浮着手工倒角的拉丝香槟金夹板与精密机械韵律。",
    editionLabel: "选择典藏材质",
    refLabel: "典藏型号",
    reserveLabel: "动力储存",
    freqLabel: "摆轮振频",
    editions: {
      "rose-gold": {
        name: "香槟金与黑玛瑙",
        caseMat: "18K 香槟金表壳",
        ref: "AV-09-AU",
        reserve: "84 小时",
        freq: "28,800 vph",
        note: "熏黑纯银表盘搭配手工霜化香槟金夹板，沉稳而不失锋芒。",
      },
      titanium: {
        name: "5 级拉丝钛金属",
        caseMat: "微喷砂 5 级钛金属",
        ref: "AV-09-TI",
        reserve: "84 小时",
        freq: "28,800 vph",
        note: "轻量化钛金属表壳搭载枪色钌镀层擒纵机构。",
      },
      platinum: {
        name: "950 铂金月相版",
        caseMat: "950 镜面铂金",
        ref: "AV-09-PT",
        reserve: "96 小时",
        freq: "21,600 vph",
        note: "高密度 950 铂金壳身搭配双发条盒长效动储。",
      },
    },
    craftEyebrow: "高级制表典范",
    craftTitle: "三百小时静默手工雕琢。",
    chapters: [
      {
        num: "01",
        title: "手工锐角倒角",
        desc: "每一处内角均由制表师耗费 42 小时用龙胆木棒手工推磨抛光。",
      },
      {
        num: "02",
        title: "无卡度游丝摆轮",
        desc: "可调惯量金质砝码在六个天文台方位下完成精密等时校准。",
      },
      {
        num: "03",
        title: "共鸣音簧表壳",
        desc: "镂空表耳充当天然声学共鸣腔，还原通透的三问报时音色。",
      },
    ],
    salonEyebrow: "仅限预约",
    salonTitle: "莅临私人沙龙，近距离品鉴 09 号机芯。",
    requestBtn: "预约私人品鉴",
    confirmedBtn: "已登记私人品鉴预约",
    salons: {
      geneva: {
        city: "日内瓦",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "周一至周六 · 仅限预约",
      },
      tokyo: {
        city: "东京",
        address: "东京都港区南青山 5-7",
        hours: "周二至周日 · 仅限预约",
      },
      shanghai: {
        city: "上海",
        address: "上海市黄浦区淮海中路 796 号",
        hours: "周二至周日 · 仅限预约",
      },
    },
    footer: "Design Codex 原创虚构黑金奢华品牌官网（obsidian-flagship 规范实现）。",
  },
  "zh-TW": {
    brandName: "ATELIER VANCE · 日內瓦",
    navLinks: ["09 號機芯", "製錶工藝", "私人沙龍"],
    salonCta: "私人沙龍",
    eyebrow: "CALIBRE 09 · 全球限量 36 枚",
    headline: "以五分之一秒雕刻的精密建築。",
    subtitle:
      "穹頂黑曜石藍寶石錶鏡下，懸浮著手工倒角的拉絲香檳金夾板與精密機械韻律。",
    editionLabel: "選擇典藏材質",
    refLabel: "典藏型號",
    reserveLabel: "動力儲存",
    freqLabel: "擺輪振頻",
    editions: {
      "rose-gold": {
        name: "香檳金與黑瑪瑙",
        caseMat: "18K 香檳金錶殼",
        ref: "AV-09-AU",
        reserve: "84 小時",
        freq: "28,800 vph",
        note: "燻黑純銀錶盤搭配手工霜化香檳金夾板，沉穩而不失鋒芒。",
      },
      titanium: {
        name: "5 級拉絲鈦金屬",
        caseMat: "微噴砂 5 級鈦金屬",
        ref: "AV-09-TI",
        reserve: "84 小時",
        freq: "28,800 vph",
        note: "輕量化鈦金屬錶殼搭載槍色釕鍍層擒縱機構。",
      },
      platinum: {
        name: "950 鉑金月相版",
        caseMat: "950 鏡面鉑金",
        ref: "AV-09-PT",
        reserve: "96 小時",
        freq: "21,600 vph",
        note: "高密度 950 鉑金殼身搭配雙發條盒長效動儲。",
      },
    },
    craftEyebrow: "高級製錶典範",
    craftTitle: "三百小時靜默手工雕琢。",
    chapters: [
      {
        num: "01",
        title: "手工銳角倒角",
        desc: "每一處內角均由製錶師耗費 42 小時以龍膽木棒手工推磨拋光。",
      },
      {
        num: "02",
        title: "無卡度游絲擺輪",
        desc: "可調慣量金質砝碼於六個天文台方位完成精密等時校準。",
      },
      {
        num: "03",
        title: "共鳴音簧錶殼",
        desc: "鏤空錶耳化為天然聲學共鳴腔，還原通透的三問報時音色。",
      },
    ],
    salonEyebrow: "僅限預約",
    salonTitle: "蒞臨私人沙龍，近距離鑑賞 09 號機芯。",
    requestBtn: "預約私人鑑賞",
    confirmedBtn: "已登記私人鑑賞預約",
    salons: {
      geneva: {
        city: "日內瓦",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "週一至週六 · 僅限預約",
      },
      tokyo: {
        city: "東京",
        address: "東京都港區南青山 5-7",
        hours: "週二至週日 · 僅限預約",
      },
      shanghai: {
        city: "上海",
        address: "上海市黃浦區淮海中路 796 號",
        hours: "週二至週日 · 僅限預約",
      },
    },
    footer: "Design Codex 原創虛構黑金奢華品牌官網（obsidian-flagship 規範實作）。",
  },
  ja: {
    brandName: "ATELIER VANCE · ジュネーブ",
    navLinks: ["キャリバー 09", "サヴォアフェール", "プライベートサロン"],
    salonCta: "プライベートサロン",
    eyebrow: "CALIBRE 09 · 世界限定 36 本",
    headline: "1/5 秒単位で彫刻された機械建築。",
    subtitle:
      "漆黒のサファイア風防の下で、手彫りのシャンパンゴールド・ブリッジが静かに時を刻みます。",
    editionLabel: "エディション選択",
    refLabel: "リファレンス",
    reserveLabel: "パワーリザーブ",
    freqLabel: "振動数",
    editions: {
      "rose-gold": {
        name: "シャンパンゴールド＆オニキス",
        caseMat: "18K シャンパンゴールド",
        ref: "AV-09-AU",
        reserve: "84 時間",
        freq: "28,800 vph",
        note: "黒化シルバー文字盤とフロスト仕上げゴールドブリッジの調和。",
      },
      titanium: {
        name: "グレード 5 チタン",
        caseMat: "マイクロブラスト・チタン",
        ref: "AV-09-TI",
        reserve: "84 時間",
        freq: "28,800 vph",
        note: "超軽量チタンケースとルテニウムコーティング脱進機。",
      },
      platinum: {
        name: "プラチナ・ルナ",
        caseMat: "950 プラチナ",
        ref: "AV-09-PT",
        reserve: "96 時間",
        freq: "21,600 vph",
        note: "高密度 950 プラチナに収められたツインバレル長時間駆動。",
      },
    },
    craftEyebrow: "サヴォアフェール",
    craftTitle: "300 時間に及ぶ静謐な手仕事。",
    chapters: [
      {
        num: "01",
        title: "手作業の面取り加工",
        desc: "すべての入り隅をリンドウの木材で 42 時間かけて磨き上げます。",
      },
      {
        num: "02",
        title: "フリースプラング・テンプ",
        desc: "可変慣性ウェイトを 6 姿勢で厳密に天文台規格調整。",
      },
      {
        num: "03",
        title: "共鳴音響ケース",
        desc: "中空ラグ構造により、澄んだミニッツリピーターの響きを実現。",
      },
    ],
    salonEyebrow: "完全予約制",
    salonTitle: "プライベートサロンで Calibre 09 をご体感ください。",
    requestBtn: "プライベート鑑賞を予約",
    confirmedBtn: "ご予約リクエストを受付済み",
    salons: {
      geneva: {
        city: "ジュネーブ",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "月曜–土曜 · 完全予約制",
      },
      tokyo: {
        city: "東京",
        address: "東京都港区南青山 5-7",
        hours: "火曜–日曜 · 完全予約制",
      },
      shanghai: {
        city: "上海",
        address: "上海市黄浦区淮海中路 796",
        hours: "火曜–日曜 · 完全予約制",
      },
    },
    footer: "Design Codex 向け架空ラグジュアリー公式（obsidian-flagship）。",
  },
  ko: {
    brandName: "ATELIER VANCE · 제네바",
    navLinks: ["칼리버 09", "사부아 페르", "프라이빗 살롱"],
    salonCta: "프라이빗 살롱",
    eyebrow: "CALIBRE 09 · 전 세계 36피스 한정",
    headline: "5분의 1초 단위로 조각된 기계식 건축.",
    subtitle:
      "돔형 사파이어 글라스 아래, 수작업 베벨링이 적용된 샴페인 골드 브리지가 정교하게 맞물립니다.",
    editionLabel: "에디션 선택",
    refLabel: "레퍼런스",
    reserveLabel: "파워 리저브",
    freqLabel: "진동수",
    editions: {
      "rose-gold": {
        name: "샴페인 골드 & 오닉스",
        caseMat: "18K 샴페인 골드",
        ref: "AV-09-AU",
        reserve: "84시간",
        freq: "28,800 vph",
        note: "블랙 실버 다이얼과 프로스트 골드 브리지의 대담한 대비.",
      },
      titanium: {
        name: "그레이드 5 티타늄",
        caseMat: "마이크로 블라스트 티타늄",
        ref: "AV-09-TI",
        reserve: "84시간",
        freq: "28,800 vph",
        note: "초경량 티타늄 케이스와 루테늄 코팅 이스케이프먼트.",
      },
      platinum: {
        name: "플래티넘 루나 에디션",
        caseMat: "950 미러 플래티넘",
        ref: "AV-09-PT",
        reserve: "96시간",
        freq: "21,600 vph",
        note: "트윈 배럴 96시간 파워 리저브를 품은 고밀도 플래티넘 케이스.",
      },
    },
    craftEyebrow: "SAVOIR-FAIRE",
    craftTitle: "300시간의 고요한 장인정신.",
    chapters: [
      {
        num: "01",
        title: "수작업 베벨링 브리지",
        desc: "모든 내부 각도를 용담나무 스틱으로 42시간에 걸쳐 정성스레 연마합니다.",
      },
      {
        num: "02",
        title: "프리스프렁 밸런스",
        desc: "가변 관성 골드 웨이트를 6개 천문대 자세에서 정밀 조율했습니다.",
      },
      {
        num: "03",
        title: "어쿠스틱 공명 케이스",
        desc: "중공 러그 구조가 미닛 리피터의 맑은 타종 음향을 증폭합니다.",
      },
    ],
    salonEyebrow: "사전 예약제",
    salonTitle: "프라이빗 살롱에서 Calibre 09를 직접 경험하세요.",
    requestBtn: "프라이빗 뷰잉 신청",
    confirmedBtn: "예약 요청이 완료되었습니다",
    salons: {
      geneva: {
        city: "제네바",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "월 – 토 · 예약제 운영",
      },
      tokyo: {
        city: "도쿄",
        address: "Minami-Aoyama 5-7, Minato-ku, Tokyo",
        hours: "화 – 일 · 예약제 운영",
      },
      shanghai: {
        city: "상하이",
        address: "Middle Huaihai Rd 796, Huangpu, Shanghai",
        hours: "화 – 일 · 예약제 운영",
      },
    },
    footer: "Design Codex용 가상 럭셔리 플래그십 공식 사이트 (obsidian-flagship).",
  },
  es: {
    brandName: "ATELIER VANCE · GINEBRA",
    navLinks: ["Calibre 09", "Savoir-Faire", "Salón Privado"],
    salonCta: "Salón Privado",
    eyebrow: "CALIBRE 09 · EDICIÓN DE 36 PIEZAS",
    headline: "Arquitectura medida en quintos de segundo.",
    subtitle:
      "Puentes biselados a mano en oro champán cepillado suspendidos bajo cristal de zafiro negro.",
    editionLabel: "SELECCIONAR EDICIÓN",
    refLabel: "REFERENCIA",
    reserveLabel: "RESERVA DE MARCHA",
    freqLabel: "OSCILACIÓN",
    editions: {
      "rose-gold": {
        name: "Oro Champán y Ónice",
        caseMat: "Oro Champán 18k",
        ref: "AV-09-AU",
        reserve: "84 Horas",
        freq: "28,800 vph",
        note: "Esfera de plata ennegrecida con puentes dorados escarchados a mano.",
      },
      titanium: {
        name: "Titanio Cepillado Grado 5",
        caseMat: "Titanio microgranallado",
        ref: "AV-09-TI",
        reserve: "84 Horas",
        freq: "28,800 vph",
        note: "Caja ultraligera con escape tratado en rutenio oscuro.",
      },
      platinum: {
        name: "Platino Edición Lunar",
        caseMat: "Platino 950 pulido",
        ref: "AV-09-PT",
        reserve: "96 Horas",
        freq: "21,600 vph",
        note: "Doble barrilete de autonomía extendida en platino macizo 950.",
      },
    },
    craftEyebrow: "SAVOIR-FAIRE",
    craftTitle: "Trescientas horas de maestría silenciosa.",
    chapters: [
      {
        num: "01",
        title: "Puentes biselados a mano",
        desc: "Cada ángulo interior se pule manualmente con madera de genciana durante 42 horas.",
      },
      {
        num: "02",
        title: "Volante de inercia libre",
        desc: "Masas de ajuste en oro calibradas en seis posiciones astronómicas.",
      },
      {
        num: "03",
        title: "Caja acústica resonante",
        desc: "Asas huecas que amplifican la sonería sin juntas sintéticas.",
      },
    ],
    salonEyebrow: "CON CITA PREVIA",
    salonTitle: "Descubre el Calibre 09 en un salón privado.",
    requestBtn: "Solicitar cita privada",
    confirmedBtn: "Solicitud de invitación enviada",
    salons: {
      geneva: {
        city: "Ginebra",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "Lun – Sáb · Cita previa",
      },
      tokyo: {
        city: "Tokio",
        address: "Minami-Aoyama 5-7, Minato-ku, Tokyo",
        hours: "Mar – Dom · Cita previa",
      },
      shanghai: {
        city: "Shanghái",
        address: "Middle Huaihai Rd 796, Huangpu, Shanghai",
        hours: "Mar – Dom · Cita previa",
      },
    },
    footer: "Sitio oficial de lujo noir ficticio para Design Codex (obsidian-flagship).",
  },
  fr: {
    brandName: "ATELIER VANCE · GENÈVE",
    navLinks: ["Calibre 09", "Savoir-Faire", "Salon Privé"],
    salonCta: "Salon Privé",
    eyebrow: "CALIBRE 09 · ÉDITION LIMITÉE À 36 PIÈCES",
    headline: "L'architecture mesurée au cinquième de seconde.",
    subtitle:
      "Ponts anglés à la main en or champagne brossé suspendus sous un verre saphir fumé noir.",
    editionLabel: "CHOISIR L'ÉDITION",
    refLabel: "RÉFÉRENCE",
    reserveLabel: "RÉSERVE DE MARCHE",
    freqLabel: "FRÉQUENCE",
    editions: {
      "rose-gold": {
        name: "Or Champagne & Onyx",
        caseMat: "Or Champagne 18 ct",
        ref: "AV-09-AU",
        reserve: "84 Heures",
        freq: "28 800 alt/h",
        note: "Cadran argent noirci et ponts en or grené à la main.",
      },
      titanium: {
        name: "Titane Brossé Grade 5",
        caseMat: "Titane microbillé",
        ref: "AV-09-TI",
        reserve: "84 Heures",
        freq: "28 800 alt/h",
        note: "Boîtier aérien révélant un échappement traité au ruthénium.",
      },
      platinum: {
        name: "Platine Édition Lunaire",
        caseMat: "Platine 950 miroir",
        ref: "AV-09-PT",
        reserve: "96 Heures",
        freq: "21 600 alt/h",
        note: "Double barillet longue durée abrité dans un boîtier en platine 950.",
      },
    },
    craftEyebrow: "SAVOIR-FAIRE",
    craftTitle: "Trois cents heures d'horlogerie silencieuse.",
    chapters: [
      {
        num: "01",
        title: "Ponts anglés à la main",
        desc: "Chaque angle rentrant est poli au bois de gentiane durant 42 heures d'établi.",
      },
      {
        num: "02",
        title: "Balancier à inertie variable",
        desc: "Masselottes en or réglées avec précision sur six positions.",
      },
      {
        num: "03",
        title: "Boîtier acoustique",
        desc: "Cornes évidées amplifiant naturellement la répétition minutes.",
      },
    ],
    salonEyebrow: "SUR RENDEZ-VOUS",
    salonTitle: "Découvrez le Calibre 09 en salon privé.",
    requestBtn: "Demander une présentation",
    confirmedBtn: "Demande d'invitation enregistrée",
    salons: {
      geneva: {
        city: "Genève",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "Lun – Sam · Sur rendez-vous",
      },
      tokyo: {
        city: "Tokyo",
        address: "Minami-Aoyama 5-7, Minato-ku, Tokyo",
        hours: "Mar – Dim · Sur rendez-vous",
      },
      shanghai: {
        city: "Shanghai",
        address: "Middle Huaihai Rd 796, Huangpu, Shanghai",
        hours: "Mar – Dim · Sur rendez-vous",
      },
    },
    footer: "Site officiel de haute horlogerie fictif pour Design Codex (obsidian-flagship).",
  },
  de: {
    brandName: "ATELIER VANCE · GENF",
    navLinks: ["Kaliber 09", "Savoir-Faire", "Privatsalon"],
    salonCta: "Privatsalon",
    eyebrow: "KALIBER 09 · LIMITIERT AUF 36 EXEMPLARE",
    headline: "Architektur gemessen in Fünftelsekunden.",
    subtitle:
      "Handanglierte Brücken aus gebürstetem Champagnergold unter gewölbtem schwarzem Saphirglas.",
    editionLabel: "EDITION WÄHLEN",
    refLabel: "REFERENZ",
    reserveLabel: "GANGRESERVE",
    freqLabel: "FREQUENZ",
    editions: {
      "rose-gold": {
        name: "Champagnergold & Onyx",
        caseMat: "18k Champagnergold",
        ref: "AV-09-AU",
        reserve: "84 Stunden",
        freq: "28.800 A/h",
        note: "Geschwärztes Silberzifferblatt mit handmattierten Goldbrücken.",
      },
      titanium: {
        name: "Titan Grade 5 Gebürstet",
        caseMat: "Mikrogestrahltes Titan",
        ref: "AV-09-TI",
        reserve: "84 Stunden",
        freq: "28.800 A/h",
        note: "Ultraleichtes Gehäuse mit Ruthenium-veredelter Hemmung.",
      },
      platinum: {
        name: "Platin Lunar Edition",
        caseMat: "950er Spiegelplatin",
        ref: "AV-09-PT",
        reserve: "96 Stunden",
        freq: "21.600 A/h",
        note: "Zwillingsfederhaus mit 96 Stunden Gangautonomie in massivem Platin.",
      },
    },
    craftEyebrow: "SAVOIR-FAIRE",
    craftTitle: "Dreihundert Stunden stille Uhrmacherkunst.",
    chapters: [
      {
        num: "01",
        title: "Handanglierte Brücken",
        desc: "Jede Innenkante wird 42 Stunden lang mit Enzianholz poliert.",
      },
      {
        num: "02",
        title: "Freischwingende Unruh",
        desc: "Reguliert über goldene Trägheitsschrauben in sechs Lagen.",
      },
      {
        num: "03",
        title: "Akustisches Klanggehäuse",
        desc: "Ausgehöhlte Bandanstöße verstärken den Minutenrepetitions-Klang.",
      },
    ],
    salonEyebrow: "NACH VEREINBARUNG",
    salonTitle: "Erleben Sie Kaliber 09 im Privatsalon.",
    requestBtn: "Privattermin anfragen",
    confirmedBtn: "Einladungsanfrage vorgemerkt",
    salons: {
      geneva: {
        city: "Genf",
        address: "Rue du Rhône 42, 1204 Genève",
        hours: "Mo – Sa · Nach Vereinbarung",
      },
      tokyo: {
        city: "Tokio",
        address: "Minami-Aoyama 5-7, Minato-ku, Tokyo",
        hours: "Di – So · Nach Vereinbarung",
      },
      shanghai: {
        city: "Shanghai",
        address: "Middle Huaihai Rd 796, Huangpu, Shanghai",
        hours: "Di – So · Nach Vereinbarung",
      },
    },
    footer: "Fiktive Noir-Luxus-Website für Design Codex (obsidian-flagship).",
  },
};
