import type { LocalizedRecord } from "@/i18n/config";

export interface CorporateDemoCopy {
  nav: string[];
  signIn: string;
  ctaNav: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  startPilot: string;
  readDocs: string;
  assurance: string;
  widgetHeader: string;
  metrics: { value: string; label: string }[];
  capEyebrow: string;
  capTitle: string;
  capabilities: { title: string; desc: string }[];
  closingTitle: string;
  closingDesc: string;
  closingCta: string;
  footer: string;
}

export const CORPORATE_COPY: LocalizedRecord<CorporateDemoCopy> = {
  en: {
    nav: ["Platform", "Solutions", "Security", "Pricing"],
    signIn: "Sign in",
    ctaNav: "Request demo",
    eyebrow: "PROGRAMMABLE TREASURY INFRASTRUCTURE",
    title: "Deterministic settlement for global enterprises.",
    subtitle:
      "Unify multi-currency liquidity, automated ledger reconciliation, and audit-grade compliance across 135 markets through a single verifiable API.",
    startPilot: "Start a pilot",
    readDocs: "Architecture brief",
    assurance: "SOC 2 Type II · ISO 27001 · Zero-knowledge audit logs",
    widgetHeader: "LIVE SETTLEMENT LEDGER",
    metrics: [
      { value: "$142B+", label: "Annualized settlement volume" },
      { value: "99.998%", label: "Multi-region uptime SLA" },
      { value: "135", label: "Supported local currency rails" },
      { value: "< 180ms", label: "Median compliance check latency" },
    ],
    capEyebrow: "CORE ARCHITECTURE",
    capTitle: "Built for finance teams that audit every cent.",
    capabilities: [
      {
        title: "Immutable Double-Entry Ledger",
        desc: "Every liquidity movement writes an append-only cryptographic journal entry before clearing instructions leave your perimeter.",
      },
      {
        title: "Programmable Policy Guardrails",
        desc: "Enforce dual-signature thresholds, corridor caps, and sanctions screening rules in declarative TypeScript.",
      },
      {
        title: "Deterministic Multi-Rail Routing",
        desc: "Automatically fail over between local instant rails and correspondent banks without duplicate settlement risk.",
      },
    ],
    closingTitle: "Ready to modernize your global treasury stack?",
    closingDesc:
      "Deploy a dedicated sandbox environment in under 15 minutes with full ledger replay.",
    closingCta: "Schedule architecture review",
    footer: "Fictional enterprise showcase for Design Codex (corporate-trust).",
  },
  "zh-CN": {
    nav: ["核心平台", "行业方案", "安全合规", "定价"],
    signIn: "登录",
    ctaNav: "预约演示",
    eyebrow: "可编程企业级资金清算基础设施",
    title: "面向全球企业的确定性资金清算平台。",
    subtitle:
      "通过单一可审计 API，统一管理 135 个市场的多币种流动性、自动化复式对账与实时合规风控。",
    startPilot: "申请试用",
    readDocs: "架构白皮书",
    assurance: "通过 SOC 2 Type II · ISO 27001 · 全链路不可篡改审计日志",
    widgetHeader: "实时清算账本预览",
    metrics: [
      { value: "$142B+", label: "年化资金清算规模" },
      { value: "99.998%", label: "多活区域可用性 SLA" },
      { value: "135", label: "支持本地实时清算通道" },
      { value: "< 180ms", label: "合规校验中位延迟" },
    ],
    capEyebrow: "底层架构能力",
    capTitle: "为每一笔资金都要求可审计的财务团队而建。",
    capabilities: [
      {
        title: "不可篡改复式总账",
        desc: "每一笔头寸调拨在发出指令前，均先写入只增不改的密码学流水凭证。",
      },
      {
        title: "声明式合规风控策略",
        desc: "以可测试的策略规则统一管控双人复核额度、通道上限与制裁名单实时筛查。",
      },
      {
        title: "确定性多通道智能路由",
        desc: "在本地即时支付网与代理行之间自动切换容灾，彻底杜绝重复入账风险。",
      },
    ],
    closingTitle: "准备好升级您的全球资金技术栈了吗？",
    closingDesc: "15 分钟即可部署独立沙箱环境，完整支持历史账本回放测试。",
    closingCta: "预约架构师评审",
    footer: "Design Codex 原创虚构企业官网展示（corporate-trust 规范实现）。",
  },
  "zh-TW": {
    nav: ["核心平台", "產業方案", "安全合規", "定價"],
    signIn: "登入",
    ctaNav: "預約展示",
    eyebrow: "可程式化企業級資金清算基礎設施",
    title: "面向全球企業的確定性資金清算平台。",
    subtitle:
      "透過單一可稽核 API，統一管理 135 個市場的多幣別流動性、自動化複式對帳與即時合規風控。",
    startPilot: "申請試用",
    readDocs: "架構白皮書",
    assurance: "通過 SOC 2 Type II · ISO 27001 · 全鏈路不可竄改稽核日誌",
    widgetHeader: "即時清算帳本預覽",
    metrics: [
      { value: "$142B+", label: "年化資金清算規模" },
      { value: "99.998%", label: "多活區域可用性 SLA" },
      { value: "135", label: "支援本地即時清算通道" },
      { value: "< 180ms", label: "合規校驗中位延遲" },
    ],
    capEyebrow: "底層架構能力",
    capTitle: "為每一筆資金都要求可稽核的財務團隊而建。",
    capabilities: [
      {
        title: "不可竄改複式總帳",
        desc: "每一筆頭寸調撥在發出指令前，均先寫入只增不改的密碼學流水憑證。",
      },
      {
        title: "宣告式合規風控策略",
        desc: "以可測試的策略規則統一管控雙人覆核額度、通道上限與制裁名單即時篩查。",
      },
      {
        title: "確定性多通道智慧路由",
        desc: "在本地即時支付網與代理行之間自動切換容災，徹底杜絕重複入帳風險。",
      },
    ],
    closingTitle: "準備好升級您的全球資金技術堆疊了嗎？",
    closingDesc: "15 分鐘即可部署獨立沙盒環境，完整支援歷史帳本重播測試。",
    closingCta: "預約架構師評審",
    footer: "Design Codex 原創虛構企業官網展示（corporate-trust 規範實作）。",
  },
  ja: {
    nav: ["プラットフォーム", "ソリューション", "セキュリティ", "料金"],
    signIn: "サインイン",
    ctaNav: "デモを依頼",
    eyebrow: "プログラマブル財務インフラストラクチャ",
    title: "グローバル企業のための確定的決済基盤。",
    subtitle:
      "単一の検証可能な API を通じて、135 市場の多通貨流動性、自動台帳照合、監査対応コンプライアンスを一元管理します。",
    startPilot: "パイロットを開始",
    readDocs: "アーキテクチャ概要",
    assurance: "SOC 2 Type II · ISO 27001 · ゼロ知識監査ログ",
    widgetHeader: "リアルタイム決済台帳",
    metrics: [
      { value: "$142B+", label: "年間決済取扱高" },
      { value: "99.998%", label: "マルチリージョン稼働 SLA" },
      { value: "135", label: "対応ローカル通貨レール" },
      { value: "< 180ms", label: "コンプライアンス検証中央値" },
    ],
    capEyebrow: "コアアーキテクチャ",
    capTitle: "1 セント単位の監査を求める財務チームのために。",
    capabilities: [
      {
        title: "改ざん不可の複式台帳",
        desc: "すべての資金移動は、決済指示を送出する前に追記専用の暗号化仕訳として記録されます。",
      },
      {
        title: "プログラマブルなポリシー制御",
        desc: "二重承認しきい値、コリドー上限、制裁スクリーニングを宣言的な TypeScript で強制します。",
      },
      {
        title: "確定的マルチレール・ルーティング",
        desc: "二重決済リスクなしに、現地即時決済網とコルレス銀行間を自動フェイルオーバーします。",
      },
    ],
    closingTitle: "グローバル財務基盤を刷新しませんか？",
    closingDesc:
      "完全な台帳リプレイを備えた専用サンドボックスを 15 分未満で展開できます。",
    closingCta: "アーキテクチャ相談を予約",
    footer: "Design Codex 向けの架空エンタープライズ展示（corporate-trust）。",
  },
  ko: {
    nav: ["플랫폼", "솔루션", "보안", "요금제"],
    signIn: "로그인",
    ctaNav: "데모 요청",
    eyebrow: "프로그래머블 재무 인프라",
    title: "글로벌 기업을 위한 결정론적 결제 플랫폼.",
    subtitle:
      "단일 검증 가능 API로 135개 시장의 다중 통화 유동성, 자동 원장 대사, 감사 수준의 컴플라이언스를 통합하세요.",
    startPilot: "파일럿 시작",
    readDocs: "아키텍처 브리프",
    assurance: "SOC 2 Type II · ISO 27001 · 영지식 감사 로그",
    widgetHeader: "실시간 결제 원장",
    metrics: [
      { value: "$142B+", label: "연간 환산 결제 규모" },
      { value: "99.998%", label: "멀티 리전 가동 SLA" },
      { value: "135", label: "지원 현지 통화 레일" },
      { value: "< 180ms", label: "컴플라이언스 검사 중앙 지연" },
    ],
    capEyebrow: "핵심 아키텍처",
    capTitle: "단 1원까지 감사하는 재무 팀을 위해 설계.",
    capabilities: [
      {
        title: "불변 복식부기 원장",
        desc: "모든 유동성 이동은 청산 지시가 외부로 나가기 전 추가 전용 암호화 분개로 기록됩니다.",
      },
      {
        title: "선언적 정책 가드레일",
        desc: "이중 서명 한도, 코리더 상한, 제재 스크리닝 규칙을 테스트 가능한 정책 코드로 적용합니다.",
      },
      {
        title: "결정론적 멀티 레일 라우팅",
        desc: "중복 결제 위험 없이 현지 즉시 결제망과 환거래 은행 간 자동 장애 조치를 수행합니다.",
      },
    ],
    closingTitle: "글로벌 자금 인프라를 현대화할 준비가 되셨나요?",
    closingDesc:
      "전체 원장 리플레이를 지원하는 전용 샌드박스를 15분 이내에 배포하세요.",
    closingCta: "아키텍처 리뷰 예약",
    footer: "Design Codex용 가상 엔터프라이즈 쇼케이스 (corporate-trust).",
  },
  es: {
    nav: ["Plataforma", "Soluciones", "Seguridad", "Precios"],
    signIn: "Iniciar sesión",
    ctaNav: "Solicitar demo",
    eyebrow: "INFRAESTRUCTURA DE TESORERÍA PROGRAMABLE",
    title: "Liquidación determinista para empresas globales.",
    subtitle:
      "Unifica liquidez multidivisa, conciliación contable automatizada y cumplimiento auditable en 135 mercados mediante una sola API verificable.",
    startPilot: "Iniciar piloto",
    readDocs: "Resumen técnico",
    assurance: "SOC 2 Tipo II · ISO 27001 · Registros de auditoría verificables",
    widgetHeader: "LIBRO DE LIQUIDACIÓN EN VIVO",
    metrics: [
      { value: "$142B+", label: "Volumen anualizado liquidado" },
      { value: "99.998%", label: "SLA de disponibilidad multirregión" },
      { value: "135", label: "Rieles de moneda local" },
      { value: "< 180ms", label: "Latencia media de cumplimiento" },
    ],
    capEyebrow: "ARQUITECTURA PRINCIPAL",
    capTitle: "Creado para equipos financieros que auditan cada céntimo.",
    capabilities: [
      {
        title: "Libro mayor inmutable de partida doble",
        desc: "Cada movimiento de liquidez registra un asiento criptográfico de solo anexión antes de enviar instrucciones.",
      },
      {
        title: "Controles de política programables",
        desc: "Aplica umbrales de doble firma, límites por corredor y filtrado de sanciones en TypeScript declarativo.",
      },
      {
        title: "Enrutamiento determinista multirriel",
        desc: "Conmuta automáticamente entre redes locales instantáneas y bancos corresponsales sin riesgo de duplicados.",
      },
    ],
    closingTitle: "¿Listo para modernizar tu infraestructura de tesorería?",
    closingDesc:
      "Despliega un entorno sandbox dedicado en menos de 15 minutos con reproducción completa del libro.",
    closingCta: "Agendar revisión",
    footer: "Muestra empresarial ficticia para Design Codex (corporate-trust).",
  },
  fr: {
    nav: ["Plateforme", "Solutions", "Sécurité", "Tarifs"],
    signIn: "Connexion",
    ctaNav: "Demander une démo",
    eyebrow: "INFRASTRUCTURE DE TRÉSORERIE PROGRAMMABLE",
    title: "Règlement déterministe pour entreprises mondiales.",
    subtitle:
      "Unifiez liquidité multidevise, rapprochement comptable automatisé et conformité auditable sur 135 marchés via une seule API vérifiable.",
    startPilot: "Lancer un pilote",
    readDocs: "Note d'architecture",
    assurance: "SOC 2 Type II · ISO 27001 · Journaux d'audit vérifiables",
    widgetHeader: "GRAND LIVRE DE RÈGLEMENT EN DIRECT",
    metrics: [
      { value: "142 Md$+", label: "Volume annuel réglé" },
      { value: "99,998 %", label: "SLA de disponibilité multi-région" },
      { value: "135", label: "Réseaux de devises locales" },
      { value: "< 180 ms", label: "Latence médiane de conformité" },
    ],
    capEyebrow: "ARCHITECTURE CŒUR",
    capTitle: "Conçu pour les équipes finance qui auditent chaque centime.",
    capabilities: [
      {
        title: "Grand livre immuable en partie double",
        desc: "Chaque mouvement de liquidité inscrit une écriture cryptographique non modifiable avant l'envoi de l'ordre.",
      },
      {
        title: "Garde-fous de conformité programmables",
        desc: "Appliquez seuils de double signature, plafonds et filtrage des sanctions en TypeScript déclaratif.",
      },
      {
        title: "Routage multi-réseaux déterministe",
        desc: "Basculez automatiquement entre rails locaux instantanés et banques correspondantes sans risque de doublon.",
      },
    ],
    closingTitle: "Prêt à moderniser votre trésorerie mondiale ?",
    closingDesc:
      "Déployez un bac à sable dédié en moins de 15 minutes avec relecture complète du grand livre.",
    closingCta: "Planifier une revue",
    footer: "Vitrine entreprise fictive pour Design Codex (corporate-trust).",
  },
  de: {
    nav: ["Plattform", "Lösungen", "Sicherheit", "Preise"],
    signIn: "Anmelden",
    ctaNav: "Demo anfragen",
    eyebrow: "PROGRAMMIERBARE TREASURY-INFRASTRUKTUR",
    title: "Deterministische Abwicklung für globale Unternehmen.",
    subtitle:
      "Vereinen Sie Mehrwährungsliquidität, automatischen Hauptbuchabgleich und revisionssichere Compliance in 135 Märkten über eine einzige API.",
    startPilot: "Pilot starten",
    readDocs: "Architektur-Briefing",
    assurance: "SOC 2 Typ II · ISO 27001 · Revisionssichere Audit-Logs",
    widgetHeader: "LIVE-ABWICKLUNGSBUCH",
    metrics: [
      { value: "$142B+", label: "Annualisiertes Volumen" },
      { value: "99,998 %", label: "Multi-Region-Verfügbarkeit" },
      { value: "135", label: "Lokale Zahlungsnetzwerke" },
      { value: "< 180 ms", label: "Median-Compliance-Latenz" },
    ],
    capEyebrow: "KERNARCHITEKTUR",
    capTitle: "Gebaut für Finanzteams, die jeden Cent prüfen.",
    capabilities: [
      {
        title: "Unveränderliches doppeltes Hauptbuch",
        desc: "Jede Liquiditätsbewegung schreibt einen kryptografischen Append-only-Eintrag, bevor Zahlungen rausgehen.",
      },
      {
        title: "Programmierbare Policy-Leitplanken",
        desc: "Setzen Sie Vier-Augen-Grenzen, Korridor-Limits und Sanktionsprüfungen deklarativ in TypeScript durch.",
      },
      {
        title: "Deterministisches Multi-Rail-Routing",
        desc: "Wechseln Sie automatisch zwischen lokalen Echtzeitnetzen und Korrespondenzbanken ohne Doppelbuchungsrisiko.",
      },
    ],
    closingTitle: "Bereit für einen modernen globalen Treasury-Stack?",
    closingDesc:
      "Starten Sie in unter 15 Minuten eine dedizierte Sandbox inklusive vollständigem Ledger-Replay.",
    closingCta: "Architektur-Review buchen",
    footer: "Fiktive Enterprise-Demo für Design Codex (corporate-trust).",
  },
};
