import type { LocalizedRecord } from "@/i18n/config";

export type ArchiveChapterId = "I" | "II" | "III";
export type AtelierCityId = "kyoto" | "copenhagen" | "milan";

export interface EditorialAtelierCopy {
  issueLabel: string;
  navLinks: [string, string, string];
  inquiryCta: string;
  chapterEyebrow: string;
  headline: string;
  manifesto: string;
  exploreCta: string;
  plateCaption: string;
  archiveEyebrow: string;
  archiveTitle: string;
  materialLabel: string;
  dimensionsLabel: string;
  yearLabel: string;
  chapters: Record<
    ArchiveChapterId,
    {
      numeral: ArchiveChapterId;
      title: string;
      subtitle: string;
      material: string;
      dimensions: string;
      year: string;
      essay: string;
    }
  >;
  directoryEyebrow: string;
  directoryTitle: string;
  hoursLabel: string;
  appointmentBtn: string;
  appointmentConfirmed: string;
  cities: Record<
    AtelierCityId,
    {
      name: string;
      address: string;
      focus: string;
      hours: string;
    }
  >;
  footer: string;
}

export const EDITORIAL_ATELIER_COPY: LocalizedRecord<EditorialAtelierCopy> = {
  en: {
    issueLabel: "ISSUE N° 14 · KYOTO · COPENHAGEN · MILAN",
    navLinks: ["Monograph", "Archive", "Ateliers"],
    inquiryCta: "Inquire",
    chapterEyebrow: "AUTUMN MONOGRAPH — FORM & MINERAL",
    headline: "Objects shaped by time and mineral quiet.",
    manifesto:
      "Maison Verlair crafts architectural vessels, botanical distillations, and timber furniture in measured annual editions—built to patina gracefully over decades.",
    exploreCta: "Read Chapter Archive",
    plateCaption: "PLATE 01 — TRAVERTINE PLINTH & BRONZE ARCH",
    archiveEyebrow: "CURATORIAL ARCHIVE",
    archiveTitle: "Three material studies from the current edition.",
    materialLabel: "MATERIAL",
    dimensionsLabel: "DIMENSIONS",
    yearLabel: "EDITION",
    chapters: {
      I: {
        numeral: "I",
        title: "Roman Travertine Vessel",
        subtitle: "Hand-lathed porous limestone",
        material: "Unfilled Tivoli Travertine",
        dimensions: "280 × 190 × 190 mm",
        year: "Ed. 45 / 2026",
        essay: "Leaves open mineral cavities unsealed so light settles unevenly across every meridian.",
      },
      II: {
        numeral: "II",
        title: "Aged Bronze Incense Tray",
        subtitle: "Lost-wax cast architectural channel",
        material: "Brushed Silicon Bronze",
        dimensions: "340 × 68 × 24 mm",
        year: "Ed. 80 / 2026",
        essay: "Oxidation deepens organically along the milled ridge through daily botanical burning.",
      },
      III: {
        numeral: "III",
        title: "Charred Cedar Reading Stool",
        subtitle: "Mortise-and-tenon joinery without metal",
        material: "Yoshino Cedar, Beeswax",
        dimensions: "420 × 310 × 440 mm",
        year: "Ed. 24 / 2026",
        essay: "Kiln-charred grain sealed in raw mountain beeswax balances dry warmth with sculptural permanence.",
      },
    },
    directoryEyebrow: "GLOBAL ATELIERS",
    directoryTitle: "Visit a physical listening and material room.",
    hoursLabel: "OPENING HOURS",
    appointmentBtn: "Request Private Viewing",
    appointmentConfirmed: "Private viewing request noted",
    cities: {
      kyoto: {
        name: "Kyoto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kyoto",
        focus: "Cedar joinery, raw paper acoustics, botanical essence bar",
        hours: "Wed – Sun, 11:00 – 18:30",
      },
      copenhagen: {
        name: "Copenhagen",
        address: "Bredgade 62, Indre By, København",
        focus: "Nordic limestone monoliths & natural daylight gallery",
        hours: "Tue – Sat, 10:30 – 18:00",
      },
      milan: {
        name: "Milan",
        address: "Via Solferino 19, Brera, Milano",
        focus: "Cast bronze editions & architectural study library",
        hours: "Tue – Sat, 11:00 – 19:00",
      },
    },
    footer: "Fictional editorial brand website for Design Codex (editorial-atelier).",
  },
  "zh-CN": {
    issueLabel: "第 14 辑 · 京都 · 哥本哈根 · 米兰",
    navLinks: ["品牌刊物", "材质档案", "全球工坊"],
    inquiryCta: "预约品鉴",
    chapterEyebrow: "秋季专刊 — 器物与矿石之静",
    headline: "经由时间与矿物打磨的恒久器物。",
    manifesto:
      "Maison Verlair 以年度限量编号形式打造建筑感器皿、植物萃取香氛与实木家具，让材质在几十年日常使用中自然沉淀温润包浆。",
    exploreCta: "翻阅章节档案",
    plateCaption: "图版 01 — 洞石基座与铸铜拱门器皿",
    archiveEyebrow: "策展材质档案",
    archiveTitle: "本季年度刊录的三组材质实验。",
    materialLabel: "核心材质",
    dimensionsLabel: "器物尺寸",
    yearLabel: "发行编号",
    chapters: {
      I: {
        numeral: "I",
        title: "罗马洞石静物花器",
        subtitle: "手工车削多孔天然石灰华",
        material: "未填孔蒂沃利白洞石",
        dimensions: "280 × 190 × 190 mm",
        year: "限量 45 件 / 2026",
        essay: "特意保留天然石材表面微小孔隙，让日光与空气随四季流转在石壁上留下柔和阴影。",
      },
      II: {
        numeral: "II",
        title: "手作氧化青铜香盘",
        subtitle: "失蜡法铸造建筑凹槽线香器",
        material: "拉丝硅青铜",
        dimensions: "340 × 68 × 24 mm",
        year: "限量 80 件 / 2026",
        essay: "随着植物线香日复一日燃烧，铜面沿切削棱线缓慢生成沉稳深棕氧化层。",
      },
      III: {
        numeral: "III",
        title: "烧杉实木阅读矮凳",
        subtitle: "零五金传统榫卯结构",
        material: "吉野杉木、天然蜂蜡",
        dimensions: "420 × 310 × 440 mm",
        year: "限量 24 件 / 2026",
        essay: "窑火轻炙后刷涂天然山蜡的木纹，在克制的几何尺度中保有温润触感。",
      },
    },
    directoryEyebrow: "全球实体工坊",
    directoryTitle: "预约造访线下材质陈列与静思空间。",
    hoursLabel: "开放时间",
    appointmentBtn: "申请私人预约",
    appointmentConfirmed: "已登记您的私人品鉴意向",
    cities: {
      kyoto: {
        name: "京都",
        address: "京都市中京区三条通 48 号",
        focus: "吉野杉榫卯陈列、和纸声学空间与植物香氛吧台",
        hours: "周三至周日 11:00 – 18:30",
      },
      copenhagen: {
        name: "哥本哈根",
        address: "Bredgade 62, Indre By, 哥本哈根",
        focus: "北欧石灰石整石陈列与自然天光画廊",
        hours: "周二至周六 10:30 – 18:00",
      },
      milan: {
        name: "米兰",
        address: "Via Solferino 19, Brera, 米兰",
        focus: "铸铜限量典藏系列与建筑设计图书馆",
        hours: "周二至周六 11:00 – 19:00",
      },
    },
    footer: "Design Codex 原创虚构杂志感品牌官网（editorial-atelier 规范实现）。",
  },
  "zh-TW": {
    issueLabel: "第 14 輯 · 京都 · 哥本哈根 · 米蘭",
    navLinks: ["品牌刊物", "材質檔案", "全球工坊"],
    inquiryCta: "預約鑑賞",
    chapterEyebrow: "秋季專刊 — 器物與礦石之靜",
    headline: "經由時間與礦物打磨的恆久器物。",
    manifesto:
      "Maison Verlair 以年度限量編號形式打造建築感器皿、植物萃取香氛與實木家具，讓材質在數十年日常使用中自然沉澱溫潤光澤。",
    exploreCta: "翻閱章節檔案",
    plateCaption: "圖版 01 — 洞石基座與鑄銅拱門器皿",
    archiveEyebrow: "策展材質檔案",
    archiveTitle: "本季年度刊錄的三組材質實驗。",
    materialLabel: "核心材質",
    dimensionsLabel: "器物尺寸",
    yearLabel: "發行編號",
    chapters: {
      I: {
        numeral: "I",
        title: "羅馬洞石靜物花器",
        subtitle: "手工車削多孔天然石灰華",
        material: "未填孔蒂沃利白洞石",
        dimensions: "280 × 190 × 190 mm",
        year: "限量 45 件 / 2026",
        essay: "特意保留天然石材表面微小孔隙，讓日光與空氣隨四季流轉在石壁上留下柔和陰影。",
      },
      II: {
        numeral: "II",
        title: "手作氧化青銅香盤",
        subtitle: "失蠟法鑄造建築凹槽線香器",
        material: "拉絲矽青銅",
        dimensions: "340 × 68 × 24 mm",
        year: "限量 80 件 / 2026",
        essay: "隨著植物線香日復一日燃燒，銅面沿切削稜線緩慢生成沉穩深棕氧化層。",
      },
      III: {
        numeral: "III",
        title: "燒杉實木閱讀矮凳",
        subtitle: "零五金傳統榫卯結構",
        material: "吉野杉木、天然蜂蠟",
        dimensions: "420 × 310 × 440 mm",
        year: "限量 24 件 / 2026",
        essay: "窯火輕炙後刷塗天然山蠟的木紋，在克制的幾何尺度中保有溫潤觸感。",
      },
    },
    directoryEyebrow: "全球實體工坊",
    directoryTitle: "預約造訪線下材質陳列與靜思空間。",
    hoursLabel: "開放時間",
    appointmentBtn: "申請私人預約",
    appointmentConfirmed: "已登記您的私人鑑賞意向",
    cities: {
      kyoto: {
        name: "京都",
        address: "京都市中京區三條通 48 號",
        focus: "吉野杉榫卯陳列、和紙聲學空間與植物香氛吧台",
        hours: "週三至週日 11:00 – 18:30",
      },
      copenhagen: {
        name: "哥本哈根",
        address: "Bredgade 62, Indre By, 哥本哈根",
        focus: "北歐石灰石整石陳列與自然天光畫廊",
        hours: "週二至週六 10:30 – 18:00",
      },
      milan: {
        name: "米蘭",
        address: "Via Solferino 19, Brera, 米蘭",
        focus: "鑄銅限量典藏系列與建築設計圖書館",
        hours: "週二至週六 11:00 – 19:00",
      },
    },
    footer: "Design Codex 原創虛構雜誌感品牌官網（editorial-atelier 規範實作）。",
  },
  ja: {
    issueLabel: "ISSUE N° 14 · 京都 · コペンハーゲン · ミラノ",
    navLinks: ["モノグラフ", "アーカイブ", "アトリエ"],
    inquiryCta: "お問い合わせ",
    chapterEyebrow: "秋季特集 — 造形と鉱物の静寂",
    headline: "歳月と鉱物が形づくる静かな器。",
    manifesto:
      "Maison Verlair は建築的な器、植物蒸留のアロマ、無垢材家具を毎年の限定エディションとして制作しています。",
    exploreCta: "章アーカイブを読む",
    plateCaption: "図版 01 — トラバーチン台座とブロンズのアーチ",
    archiveEyebrow: "キュレーション・アーカイブ",
    archiveTitle: "今号に収録された 3 つの素材研究。",
    materialLabel: "素材",
    dimensionsLabel: "寸法",
    yearLabel: "エディション",
    chapters: {
      I: {
        numeral: "I",
        title: "ローマ・トラバーチン花器",
        subtitle: "無垢多孔質石灰岩の旋盤加工",
        material: "無充填ティボリ産トラバーチン",
        dimensions: "280 × 190 × 190 mm",
        year: "限定 45 点 / 2026",
        essay: "石の自然な気孔を埋めずに残すことで、差し込む光が陰影を豊かに刻みます。",
      },
      II: {
        numeral: "II",
        title: "経年変化ブロンズ香皿",
        subtitle: "ロストワックス鋳造の溝型香炉",
        material: "ヘアライン仕上げシリコンブロンズ",
        dimensions: "340 × 68 × 24 mm",
        year: "限定 80 点 / 2026",
        essay: "日々の薫香を重ねることで、エッジに沿って深みのある酸化被膜が育ちます。",
      },
      III: {
        numeral: "III",
        title: "焼杉の読書スツール",
        subtitle: "金物不使用の伝統木組み",
        material: "吉野杉・天然蜜蝋仕上げ",
        dimensions: "420 × 310 × 440 mm",
        year: "限定 24 点 / 2026",
        essay: "炭化させた木目に天然蜜蝋を擦り込み、建築的な剛性と温もりを両立。",
      },
    },
    directoryEyebrow: "グローバル・アトリエ",
    directoryTitle: "素材に触れる静謐なアトリエを訪問する。",
    hoursLabel: "営業時間",
    appointmentBtn: "プライベート鑑賞を予約",
    appointmentConfirmed: "予約リクエストを承りました",
    cities: {
      kyoto: {
        name: "京都",
        address: "京都市中京区三条通 48",
        focus: "吉野杉の木組み展示、和紙音響室、ボタニカルバー",
        hours: "水曜–日曜 11:00 – 18:30",
      },
      copenhagen: {
        name: "コペンハーゲン",
        address: "Bredgade 62, København",
        focus: "北欧石灰岩モノリス＆自然光ギャラリー",
        hours: "火曜–土曜 10:30 – 18:00",
      },
      milan: {
        name: "ミラノ",
        address: "Via Solferino 19, Brera, Milano",
        focus: "鋳造ブロンズ限定版＆建築資料ライブラリー",
        hours: "火曜–土曜 11:00 – 19:00",
      },
    },
    footer: "Design Codex 向け架空ブランド公式サイト（editorial-atelier）。",
  },
  ko: {
    issueLabel: "ISSUE N° 14 · 교토 · 코펜하겐 · 밀라노",
    navLinks: ["모노그래프", "아카이브", "아틀리에"],
    inquiryCta: "문의하기",
    chapterEyebrow: "가을 모노그래프 — 형태와 광물",
    headline: "시간과 광물의 고요함이 빚은 오브제.",
    manifesto:
      "Maison Verlair는 세월이 흐를수록 자연스러운 에이징이 깊어지는 건축적 오브제와 목가구를 연간 한정 에디션으로 제작합니다.",
    exploreCta: "아카이브 열기",
    plateCaption: "도판 01 — 트래버틴 플린스와 브론즈 아치",
    archiveEyebrow: "큐레이터 아카이브",
    archiveTitle: "이번 에디션에 담긴 세 가지 물성 연구.",
    materialLabel: "소재",
    dimensionsLabel: "규격",
    yearLabel: "에디션",
    chapters: {
      I: {
        numeral: "I",
        title: "로만 트래버틴 화병",
        subtitle: "수작업 선반 가공 다공성 석회암",
        material: "티볼리 원석 트래버틴",
        dimensions: "280 × 190 × 190 mm",
        year: "45점 한정 / 2026",
        essay: "천연 기공을 메우지 않고 그대로 두어 빛의 각도에 따라 섬세한 음영이 맺힙니다.",
      },
      II: {
        numeral: "II",
        title: "에이징 브론즈 인센스 트레이",
        subtitle: "로스트 왁스 주조 건축 채널",
        material: "브러시드 실리콘 브론즈",
        dimensions: "340 × 68 × 24 mm",
        year: "80점 한정 / 2026",
        essay: "매일 향을 피우며 날을 따라 깊고 차분한 산화 파티나가 자연스레 쌓입니다.",
      },
      III: {
        numeral: "III",
        title: "탄화 삼나무 리딩 스툴",
        subtitle: "금속 없이 짜 맞춘 전통 장부 결합",
        material: "요시노 삼나무, 천연 밀랍",
        dimensions: "420 × 310 × 440 mm",
        year: "24점 한정 / 2026",
        essay: "가마에서 살짝 태운 나뭇결과 생밀랍 마감이 단정한 온기를 전합니다.",
      },
    },
    directoryEyebrow: "글로벌 아틀리에",
    directoryTitle: "오프라인 물성 라운지를 예약 방문하세요.",
    hoursLabel: "운영 시간",
    appointmentBtn: "프라이빗 뷰잉 신청",
    appointmentConfirmed: "프라이빗 뷰잉 요청이 접수되었습니다",
    cities: {
      kyoto: {
        name: "교토",
        address: "교토시 나카교구 산조도리 48",
        focus: "삼나무 가구 아카이브, 한지 음향실, 보태니컬 바",
        hours: "수 – 일, 11:00 – 18:30",
      },
      copenhagen: {
        name: "코펜하겐",
        address: "Bredgade 62, København",
        focus: "북유럽 석회석 모놀리스 & 자연광 갤러리",
        hours: "화 – 토, 10:30 – 18:00",
      },
      milan: {
        name: "밀라노",
        address: "Via Solferino 19, Brera, Milano",
        focus: "주조 브론즈 한정판 & 건축 서재",
        hours: "화 – 토, 11:00 – 19:00",
      },
    },
    footer: "Design Codex용 가상 에디토리얼 브랜드 웹사이트 (editorial-atelier).",
  },
  es: {
    issueLabel: "NÚMERO 14 · KIOTO · COPENHAGUE · MILÁN",
    navLinks: ["Monografía", "Archivo", "Ateliers"],
    inquiryCta: "Consultar",
    chapterEyebrow: "MONOGRAFÍA DE OTOÑO — FORMA Y MINERAL",
    headline: "Objetos esculpidos por el tiempo y la quietud mineral.",
    manifesto:
      "Maison Verlair elabora vasijas arquitectónicas, destilaciones botánicas y mobiliario en ediciones anuales numeradas.",
    exploreCta: "Leer archivo",
    plateCaption: "LÁMINA 01 — PLINTO DE TRAVERTINO Y ARCO DE BRONCE",
    archiveEyebrow: "ARCHIVO CURATORIAL",
    archiveTitle: "Tres estudios materiales de la edición actual.",
    materialLabel: "MATERIAL",
    dimensionsLabel: "DIMENSIONES",
    yearLabel: "EDICIÓN",
    chapters: {
      I: {
        numeral: "I",
        title: "Vasija en travertino romano",
        subtitle: "Caliza porosa torneada a mano",
        material: "Travertino natural de Tívoli",
        dimensions: "280 × 190 × 190 mm",
        year: "Ed. 45 / 2026",
        essay: "Preserva las cavidades abiertas de la piedra para capturar la luz rasante.",
      },
      II: {
        numeral: "II",
        title: "Bandeja de bronce envejecido",
        subtitle: "Fundición a la cera perdida",
        material: "Bronce silicio cepillado",
        dimensions: "340 × 68 × 24 mm",
        year: "Ed. 80 / 2026",
        essay: "La pátina se oscurece suavemente a lo largo del canal fresado con el uso diario.",
      },
      III: {
        numeral: "III",
        title: "Taburete de cedro carbonizado",
        subtitle: "Ensamble tradicional sin herrajes",
        material: "Cedro Yoshino, cera de abeja",
        dimensions: "420 × 310 × 440 mm",
        year: "Ed. 24 / 2026",
        essay: "Veta tostada al horno y sellada con cera cruda para una calidez serena.",
      },
    },
    directoryEyebrow: "ATELIERS GLOBALES",
    directoryTitle: "Visita nuestras salas físicas de materia y silencio.",
    hoursLabel: "HORARIO",
    appointmentBtn: "Solicitar cita privada",
    appointmentConfirmed: "Solicitud de visita privada registrada",
    cities: {
      kyoto: {
        name: "Kioto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kioto",
        focus: "Carpintería en cedro y barra botánica",
        hours: "Mié – Dom, 11:00 – 18:30",
      },
      copenhagen: {
        name: "Copenhague",
        address: "Bredgade 62, Indre By, Copenhague",
        focus: "Monolitos nórdicos y galería de luz natural",
        hours: "Mar – Sáb, 10:30 – 18:00",
      },
      milan: {
        name: "Milán",
        address: "Via Solferino 19, Brera, Milán",
        focus: "Ediciones en bronce fundido y biblioteca de diseño",
        hours: "Mar – Sáb, 11:00 – 19:00",
      },
    },
    footer: "Sitio oficial editorial ficticio para Design Codex (editorial-atelier).",
  },
  fr: {
    issueLabel: "NUMÉRO 14 · KYOTO · COPENHAGUE · MILAN",
    navLinks: ["Monographie", "Archives", "Ateliers"],
    inquiryCta: "Contacter",
    chapterEyebrow: "MONOGRAPHIE D'AUTOMNE — FORME & MINÉRAL",
    headline: "Des objets façonnés par le temps et le silence minéral.",
    manifesto:
      "Maison Verlair conçoit des vases architecturaux, extraits botaniques et assises en bois massif en éditions annuelles numérotées.",
    exploreCta: "Explorer les archives",
    plateCaption: "PLANCHE 01 — SOCLE EN TRAVERTIN & ARCHE DE BRONZE",
    archiveEyebrow: "ARCHIVES CURATORIALES",
    archiveTitle: "Trois études matérielles de la collection.",
    materialLabel: "MATIÈRE",
    dimensionsLabel: "DIMENSIONS",
    yearLabel: "ÉDITION",
    chapters: {
      I: {
        numeral: "I",
        title: "Vase en travertin romain",
        subtitle: "Calcaire poreux tourné à la main",
        material: "Travertin brut de Tivoli",
        dimensions: "280 × 190 × 190 mm",
        year: "Éd. 45 / 2026",
        essay: "Conserve les cavités minérales ouvertes afin de retenir les ombres obliques.",
      },
      II: {
        numeral: "II",
        title: "Porte-encens en bronze patiné",
        subtitle: "Fonte à la cire perdue",
        material: "Bronze silicium brossé",
        dimensions: "340 × 68 × 24 mm",
        year: "Éd. 80 / 2026",
        essay: "Une oxydation progressive enrichit la rigole centrale au fil des rituels.",
      },
      III: {
        numeral: "III",
        title: "Tabouret en cèdre brûlé",
        subtitle: "Assemblage tenon-mortaise sans métal",
        material: "Cèdre de Yoshino, cire d'abeille",
        dimensions: "420 × 310 × 440 mm",
        year: "Éd. 24 / 2026",
        essay: "Bois noirci au four puis nourri à la cire brute pour une patine chaleureuse.",
      },
    },
    directoryEyebrow: "ATELIERS DANS LE MONDE",
    directoryTitle: "Visitez nos salons d'écoute et de matière.",
    hoursLabel: "HORAIRES",
    appointmentBtn: "Demander une visite privée",
    appointmentConfirmed: "Demande de visite privée enregistrée",
    cities: {
      kyoto: {
        name: "Kyoto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kyoto",
        focus: "Ébénisterie en cèdre et comptoir botanique",
        hours: "Mer – Dim, 11h00 – 18h30",
      },
      copenhagen: {
        name: "Copenhague",
        address: "Bredgade 62, København",
        focus: "Monolithes nordiques et galerie à lumière naturelle",
        hours: "Mar – Sam, 10h30 – 18h00",
      },
      milan: {
        name: "Milan",
        address: "Via Solferino 19, Brera, Milano",
        focus: "Éditions en bronze coulé et bibliothèque d'architecture",
        hours: "Mar – Sam, 11h00 – 19h00",
      },
    },
    footer: "Site officiel éditorial fictif pour Design Codex (editorial-atelier).",
  },
  de: {
    issueLabel: "AUSGABE N° 14 · KYOTO · KOPENHAGEN · MAILAND",
    navLinks: ["Monografie", "Archiv", "Ateliers"],
    inquiryCta: "Anfragen",
    chapterEyebrow: "HERBST-MONOGRAFIE — FORM & MINERAL",
    headline: "Objekte, geformt von Zeit und mineralischer Ruhe.",
    manifesto:
      "Maison Verlair fertigt architektonische Gefäße, botanische Essenzen und Massivholzmöbel in nummerierten Jahreseditionen.",
    exploreCta: "Archiv lesen",
    plateCaption: "TAFEL 01 — TRAVERTIN-SOCKEL & BRONZEBOGEN",
    archiveEyebrow: "KURATORISCHES ARCHIV",
    archiveTitle: "Drei Materialstudien der aktuellen Edition.",
    materialLabel: "MATERIAL",
    dimensionsLabel: "MASSE",
    yearLabel: "EDITION",
    chapters: {
      I: {
        numeral: "I",
        title: "Römisches Travertin-Gefäß",
        subtitle: "Handgedrechselter poröser Kalkstein",
        material: "Unverfüllter Tivoli-Travertin",
        dimensions: "280 × 190 × 190 mm",
        year: "Ed. 45 / 2026",
        essay: "Offene Gesteinsporen bleiben bewusst unversiegelt und fangen streifendes Tageslicht ein.",
      },
      II: {
        numeral: "II",
        title: "Patiniertes Bronze-Räucherobjekt",
        subtitle: "Wachsausschmelzverfahren",
        material: "Gebürstete Siliziumbronze",
        dimensions: "340 × 68 × 24 mm",
        year: "Ed. 80 / 2026",
        essay: "Durch täglichen Gebrauch vertieft sich die Patina entlang der gefrästen Rille.",
      },
      III: {
        numeral: "III",
        title: "Lesehocker aus geflämmter Zeder",
        subtitle: "Metallfreie Zapfenverbindung",
        material: "Yoshino-Zeder, Bienenwachs",
        dimensions: "420 × 310 × 440 mm",
        year: "Ed. 24 / 2026",
        essay: "Im Ofen veredelte Maserung trifft auf ruhige architektonische Proportionen.",
      },
    },
    directoryEyebrow: "WELTWEITE ATELIERS",
    directoryTitle: "Besuchen Sie unsere Material- und Klangräume.",
    hoursLabel: "ÖFFNUNGSZEITEN",
    appointmentBtn: "Privattermin anfragen",
    appointmentConfirmed: "Anfrage für Privattermin vorgemerkt",
    cities: {
      kyoto: {
        name: "Kyoto",
        address: "Nakagyo-ku, Sanjo-dori 48, Kyoto",
        focus: "Zedernholz-Handwerk & botanische Essenzbar",
        hours: "Mi – So, 11:00 – 18:30",
      },
      copenhagen: {
        name: "Kopenhagen",
        address: "Bredgade 62, København",
        focus: "Nordische Kalkstein-Monolithe & Tageslichtgalerie",
        hours: "Di – Sa, 10:30 – 18:00",
      },
      milan: {
        name: "Mailand",
        address: "Via Solferino 19, Brera, Milano",
        focus: "Bronzeguss-Editionen & Architekturbibliothek",
        hours: "Di – Sa, 11:00 – 19:00",
      },
    },
    footer: "Fiktive Editorial-Markenwebsite für Design Codex (editorial-atelier).",
  },
};
