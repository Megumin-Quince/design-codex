import type { LocalizedRecord } from "@/i18n/config";

export type WorkspaceDocId = "spec" | "synthesis" | "release";
export type BillingCycle = "monthly" | "annual";

export interface AiCanvasCopy {
  navLinks: [string, string, string];
  signIn: string;
  getStarted: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  sandboxTitle: string;
  runAiBtn: string;
  hideAiBtn: string;
  aiSummaryLabel: string;
  docs: Record<
    WorkspaceDocId,
    {
      tab: string;
      docTitle: string;
      updated: string;
      tasks: [string, string, string];
      aiSummary: string;
    }
  >;
  featuresEyebrow: string;
  featuresTitle: string;
  features: [
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
    { tag: string; title: string; desc: string },
  ];
  pricingEyebrow: string;
  pricingTitle: string;
  monthlyLabel: string;
  annualLabel: string;
  saveBadge: string;
  perMonth: string;
  tiers: {
    name: string;
    monthlyPrice: string;
    annualPrice: string;
    desc: string;
    bullets: [string, string, string];
    cta: string;
    highlighted?: boolean;
  }[];
  footer: string;
}

export const AI_CANVAS_COPY: LocalizedRecord<AiCanvasCopy> = {
  en: {
    navLinks: ["Workspace", "Workflow", "Pricing"],
    signIn: "Sign in",
    getStarted: "Start free",
    eyebrow: "NOTEWEAVE 3.0 · AI RESEARCH WORKSPACE",
    headline: "Turn raw customer notes into shippable product specs.",
    subtitle:
      "A calm paper-tactile workspace where transcripts, structured specs, and citation-backed AI synthesis live together.",
    primaryCta: "Try Noteweave Free",
    secondaryCta: "Test Live Sandbox",
    sandboxTitle: "Q4 Audio Engine Workspace",
    runAiBtn: "Run AI Synthesis",
    hideAiBtn: "Synthesis Complete",
    aiSummaryLabel: "CITED AI SYNTHESIS · 14 INTERVIEWS",
    docs: {
      spec: {
        tab: "Product Spec",
        docTitle: "Offline Sync Architecture v3",
        updated: "Updated 4m ago",
        tasks: [
          "Persist CRDT snapshots in IndexedDB before background flush",
          "Expose conflict banner only on divergent schema versions",
          "Verify sub-50ms local search across 10k markdown blocks",
        ],
        aiSummary:
          "11 of 14 engineering leads prioritized silent background merge over modal conflict popups. Target < 40 ms cold resume latency.",
      },
      synthesis: {
        tab: "User Synthesis",
        docTitle: "Enterprise Design Review Findings",
        updated: "Synced just now",
        tasks: [
          "Tag 24 onboarding drop-off timestamps from customer calls",
          "Cluster keyboard-first navigation requests for power users",
          "Link Jira epic IDs directly to verified customer quotes",
        ],
        aiSummary:
          "Keyboard command palette adoption jumped 3.2x once shortcut hints were placed inline beside tab titles.",
      },
      release: {
        tab: "Release Plan",
        docTitle: "Public Beta Rollout Checklist",
        updated: "Ready for launch",
        tasks: [
          "Enable regional edge caches across Frankfurt, Tokyo, Virginia",
          "Publish migration guide for Markdown + Notion imports",
          "Monitor p99 webhook delivery during first 48 hours",
        ],
        aiSummary:
          "Staged 10% -> 50% -> 100% rollout keeps write throughput balanced while giving early adopters immediate import parity.",
      },
    },
    featuresEyebrow: "BUILT FOR CLARITY",
    featuresTitle: "Every stage from raw spark to signed-off release.",
    features: [
      {
        tag: "01 / CAPTURE",
        title: "Zero-friction meeting & voice capture",
        desc: "Drop audio, markdown, or screenshots onto one canvas without hunting through nested folders.",
      },
      {
        tag: "02 / SYNTHESIZE",
        title: "Inline AI citations you can audit",
        desc: "Every generated requirement links directly back to the exact timestamped customer quote.",
      },
      {
        tag: "03 / SHIP",
        title: "Synced engineering checklists",
        desc: "Turn approved insight summaries into interactive tasks and export directly to your tracker.",
      },
    ],
    pricingEyebrow: "TRANSPARENT PRICING",
    pricingTitle: "Start small, scale with your product team.",
    monthlyLabel: "Monthly",
    annualLabel: "Annual",
    saveBadge: "Save 20%",
    perMonth: "/ seat / mo",
    tiers: [
      {
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "For solo makers drafting specs and personal research libraries.",
        bullets: [
          "Up to 250 workspace documents",
          "50 monthly AI synthesis runs",
          "Full Markdown & JSON export",
        ],
        cta: "Start Free",
      },
      {
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "For fast-moving product, design, and engineering squads.",
        bullets: [
          "Unlimited shared canvases & history",
          "Unlimited cited AI synthesis runs",
          "Real-time multiplayer & Linear sync",
        ],
        cta: "Launch Pro Trial",
        highlighted: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "Dedicated workspace isolation, SSO, and audit logs.",
        bullets: [
          "SAML SSO & SCIM provisioning",
          "Zero-data-retention AI guarantee",
          "Dedicated solution architect",
        ],
        cta: "Contact Sales",
      },
    ],
    footer: "Fictional AI & product landing page for Design Codex (ai-canvas-product).",
  },
  "zh-CN": {
    navLinks: ["产品工作区", "协作流程", "定价方案"],
    signIn: "登录",
    getStarted: "免费开始",
    eyebrow: "NOTEWEAVE 3.0 · AI 产品研究工作台",
    headline: "把零散的用户访谈，沉淀为可落地的产品方案。",
    subtitle:
      "纸感温润的现代产品工作台：将会议纪要、结构化 PRD 与可溯源 AI 摘要凝聚在同一张画布中。",
    primaryCta: "免费试用 Noteweave",
    secondaryCta: "体验首屏沙盒",
    sandboxTitle: "Q4 音频引擎产品工作区",
    runAiBtn: "运行 AI 提炼",
    hideAiBtn: "已完成提炼",
    aiSummaryLabel: "可溯源 AI 洞察 · 14 份访谈记录",
    docs: {
      spec: {
        tab: "产品需求文档",
        docTitle: "离线同步引擎 v3 架构方案",
        updated: "4 分钟前更新",
        tasks: [
          "后台刷新前先将 CRDT 快照持久化写入本地 IndexedDB",
          "仅在数据结构版本分歧时再弹出轻量化冲突提醒条",
          "确保 1 万条文档块下的本地模糊搜索低于 50ms",
        ],
        aiSummary:
          "14 位技术负责人中有 11 位明确倾向于无感静默合并，建议将冷启动恢复延迟控制在 40ms 以内。",
      },
      synthesis: {
        tab: "用户洞察归因",
        docTitle: "企业级设计评审核心发现",
        updated: "刚刚同步",
        tasks: [
          "标记 24 处客户首次上手引导流失的关键时间戳",
          "归类高频用户最关注的纯键盘快捷跳转指令",
          "把开发工单编号直接关联到原始客户原话引用",
        ],
        aiSummary:
          "当标签栏旁内嵌快捷键提示后，命令面板的日均唤起率提升了 3.2 倍。",
      },
      release: {
        tab: "上线发布清单",
        docTitle: "公测灰度发布检查表",
        updated: "准备就绪",
        tasks: [
          "在法兰克福、东京与弗吉尼亚节点开启边缘只读缓存",
          "发布 Markdown 与 Notion 数据一键迁移指南",
          "上线后前 48 小时重点盯防 Webhook p99 投递延迟",
        ],
        aiSummary:
          "按 10% → 50% → 100% 阶梯放量既能保证写入峰值平稳，又能让早期用户立刻体验无缝迁移。",
      },
    },
    featuresEyebrow: "专为清晰思考而造",
    featuresTitle: "打通从灵感捕捉到版本交付的每一步。",
    features: [
      {
        tag: "01 / 捕捉",
        title: "零阻力记录访谈与灵感碎片",
        desc: "录音、Markdown 与截图直接拖入画布，不再迷失在层层嵌套的文件夹里。",
      },
      {
        tag: "02 / 提炼",
        title: "每一条 AI 结论都可点击溯源",
        desc: "自动生成的每一项需求摘要都附带原始客户录音时间戳，拒绝幻觉拍脑袋。",
      },
      {
        tag: "03 / 交付",
        title: "结论一键转化为可勾选研发清单",
        desc: "确认无误后直接拆分任务卡片，实时同步至团队研发协作流。",
      },
    ],
    pricingEyebrow: "透明清晰的定价",
    pricingTitle: "轻装起步，随团队成长平滑扩展。",
    monthlyLabel: "按月付费",
    annualLabel: "按年付费",
    saveBadge: "省 20%",
    perMonth: "/ 席位 / 月",
    tiers: [
      {
        name: "Starter 入门版",
        monthlyPrice: "¥0",
        annualPrice: "¥0",
        desc: "适合独立创作者撰写产品方案与个人研究归档。",
        bullets: [
          "最多 250 篇工作区文档",
          "每月 50 次 AI 洞察提炼",
          "完整导出 Markdown 与 JSON",
        ],
        cta: "免费使用",
      },
      {
        name: "Pro 团队版",
        monthlyPrice: "¥128",
        annualPrice: "¥98",
        desc: "适合追求高效协同的产品、设计与研发小队。",
        bullets: [
          "无限共享画布与历史版本回溯",
          "不限次数可溯源 AI 摘要分析",
          "多人实时协同与 Linear 双向同步",
        ],
        cta: "开启团队试用",
        highlighted: true,
      },
      {
        name: "Enterprise 企业版",
        monthlyPrice: "¥268",
        annualPrice: "¥210",
        desc: "独立租户隔离、SSO 单点登录与完整审计日志。",
        bullets: [
          "SAML SSO 单点登录与组织同步",
          "零数据留存商业级 AI 合规承诺",
          "专属解决方案架构师支持",
        ],
        cta: "联系商务",
      },
    ],
    footer: "Design Codex 原创虚构现代 AI 与产品落地页（ai-canvas-product 规范实现）。",
  },
  "zh-TW": {
    navLinks: ["產品工作區", "協作流程", "定價方案"],
    signIn: "登入",
    getStarted: "免費開始",
    eyebrow: "NOTEWEAVE 3.0 · AI 產品研究工作台",
    headline: "把零散的使用者訪談，沉澱為可落地的產品方案。",
    subtitle:
      "紙感溫潤的現代產品工作台：將會議紀錄、結構化 PRD 與可溯源 AI 摘要凝聚在同一張畫布中。",
    primaryCta: "免費試用 Noteweave",
    secondaryCta: "體驗首屏沙盒",
    sandboxTitle: "Q4 音訊引擎產品工作區",
    runAiBtn: "執行 AI 提煉",
    hideAiBtn: "已完成提煉",
    aiSummaryLabel: "可溯源 AI 洞察 · 14 份訪談紀錄",
    docs: {
      spec: {
        tab: "產品需求文件",
        docTitle: "離線同步引擎 v3 架構方案",
        updated: "4 分鐘前更新",
        tasks: [
          "背景重新整理前先將 CRDT 快照寫入本地 IndexedDB",
          "僅在資料結構版本分歧時再顯示輕量化衝突提醒",
          "確保 1 萬筆區塊下的本地搜尋延遲低於 50ms",
        ],
        aiSummary:
          "14 位技術負責人中有 11 位傾向於無感靜默合併，建議將冷啟動恢復延遲控制在 40ms 以內。",
      },
      synthesis: {
        tab: "使用者洞察歸因",
        docTitle: "企業級設計評審核心發現",
        updated: "剛剛同步",
        tasks: [
          "標記 24 處客戶首次引導流失的關鍵時間戳",
          "歸類高頻使用者最關注的鍵盤快捷指令",
          "將開發工單編號直接關聯到原始客戶原話引用",
        ],
        aiSummary:
          "當分頁旁內嵌快捷鍵提示後，命令面板的日均喚起率提升了 3.2 倍。",
      },
      release: {
        tab: "上線發布清單",
        docTitle: "公測漸進式發布檢查表",
        updated: "準備就緒",
        tasks: [
          "在法蘭克福、東京與維吉尼亞節點開啟邊緣快取",
          "發布 Markdown 與 Notion 資料一鍵遷移指南",
          "上線後前 48 小時重點監控 Webhook p99 延遲",
        ],
        aiSummary:
          "依 10% → 50% → 100% 階梯放量可保持寫入平穩，並讓早期團隊無縫遷移。",
      },
    },
    featuresEyebrow: "專為清晰思考而造",
    featuresTitle: "打通從靈感捕捉到版本交付的每一步。",
    features: [
      {
        tag: "01 / 捕捉",
        title: "零阻力記錄訪談與靈感碎片",
        desc: "錄音、Markdown 與截圖直接拖入畫布，不再迷失在層層巢狀資料夾裡。",
      },
      {
        tag: "02 / 提煉",
        title: "每一條 AI 結論都可點擊溯源",
        desc: "自動產生的每一項需求摘要都附帶原始客戶錄音時間戳記。",
      },
      {
        tag: "03 / 交付",
        title: "結論一鍵轉化為可勾選研發清單",
        desc: "確認無誤後直接拆分任務卡片，即時同步至團隊協作流。",
      },
    ],
    pricingEyebrow: "透明清晰的定價",
    pricingTitle: "輕裝起步，隨團隊成長平滑擴展。",
    monthlyLabel: "按月付費",
    annualLabel: "按年付費",
    saveBadge: "省 20%",
    perMonth: "/ 席位 / 月",
    tiers: [
      {
        name: "Starter 入門版",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "適合獨立創作者撰寫產品方案與個人研究歸檔。",
        bullets: [
          "最多 250 篇工作區文件",
          "每月 50 次 AI 洞察提煉",
          "完整匯出 Markdown 與 JSON",
        ],
        cta: "免費使用",
      },
      {
        name: "Pro 團隊版",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "適合追求高效協同的產品、設計與研發小隊。",
        bullets: [
          "無限共享畫布與歷史版本回溯",
          "不限次數可溯源 AI 摘要分析",
          "多人即時協同與 Linear 同步",
        ],
        cta: "開啟團隊試用",
        highlighted: true,
      },
      {
        name: "Enterprise 企業版",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "獨立租戶隔離、SSO 單一登入與完整稽核日誌。",
        bullets: [
          "SAML SSO 單一登入與組織同步",
          "零資料留存商業級 AI 合規承諾",
          "專屬解決方案架構師支援",
        ],
        cta: "聯繫商務",
      },
    ],
    footer: "Design Codex 原創虛構現代 AI 與產品落地頁（ai-canvas-product 規範實作）。",
  },
  ja: {
    navLinks: ["ワークスペース", "ワークフロー", "料金プラン"],
    signIn: "ログイン",
    getStarted: "無料で始める",
    eyebrow: "NOTEWEAVE 3.0 · AI リサーチワークスペース",
    headline: "散らばったメモを、実装できる製品仕様へ。",
    subtitle:
      "温かな紙質感のキャンバス上で、顧客インタビュー・仕様書・引用付き AI 要約がひとつに繋がります。",
    primaryCta: "Noteweave を無料で試す",
    secondaryCta: "ライブサンドボックス",
    sandboxTitle: "Q4 オーディオエンジン作業場",
    runAiBtn: "AI 要約を実行",
    hideAiBtn: "要約完了",
    aiSummaryLabel: "引用付き AI サマリー · インタビュー 14 件",
    docs: {
      spec: {
        tab: "製品仕様書",
        docTitle: "オフライン同期設計 v3",
        updated: "4 分前",
        tasks: [
          "バックグラウンド送信前に CRDT スナップショットを保存",
          "スキーマ競合時のみ非モーダルバナーを表示",
          "1 万ブロック規模でも 50ms 未満でローカル検索",
        ],
        aiSummary:
          "技術リード 14 名中 11 名がサイレントマージを支持。復帰レイテンシ目標は 40ms 未満です。",
      },
      synthesis: {
        tab: "ユーザー分析",
        docTitle: "導入レビュー調査結果",
        updated: "たった今同期",
        tasks: [
          "通話記録から離脱タイムスタンプ 24 箇所をタグ付け",
          "キーボードショートカット要望のクラスタリング",
          "顧客の発言引用へ開発チケット ID を紐付け",
        ],
        aiSummary:
          "タブ横にショートカット表記を追加したところ、コマンドパレット利用が 3.2 倍に増加しました。",
      },
      release: {
        tab: "リリース計画",
        docTitle: "パブリックベータ公開チェックリスト",
        updated: "公開準備完了",
        tasks: [
          "フランクフルト・東京・バージニアでエッジキャッシュ有効化",
          "Markdown / Notion インポート移行ガイドの公開",
          "公開後 48 時間の Webhook p99 レイテンシ監視",
        ],
        aiSummary:
          "10% → 50% → 100% の段階的ロールアウトで書き込み負荷を平準化します。",
      },
    },
    featuresEyebrow: "明快さのための設計",
    featuresTitle: "着想からリリース承認までをシームレスに。",
    features: [
      {
        tag: "01 / 収集",
        title: "音声やメモを瞬時にキャンバスへ",
        desc: "録音データや Markdown、スクリーンショットを階層迷子なしで整理。",
      },
      {
        tag: "02 / 要約",
        title: "根拠のある引用付き AI サマリー",
        desc: "生成された要件ごとに顧客発言のタイムスタンプへ直接ジャンプ可能。",
      },
      {
        tag: "03 / 開発",
        title: "そのまま使えるタスクチェックリスト",
        desc: "合意された仕様をそのままチェック可能な開発タスクへ変換。",
      },
    ],
    pricingEyebrow: "明朗な料金体系",
    pricingTitle: "小さく始めて、チームの成長に合わせて拡張。",
    monthlyLabel: "月払い",
    annualLabel: "年払い",
    saveBadge: "20% 割引",
    perMonth: "/ 席 / 月",
    tiers: [
      {
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "個人メーカーや仕様書ドラフト向けの無料プラン。",
        bullets: [
          "ワークスペース文書 250 件まで",
          "月間 50 回の AI 要約実行",
          "Markdown / JSON 完全エクスポート",
        ],
        cta: "無料で始める",
      },
      {
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "スピード重視のプロダクト・デザインチーム向け。",
        bullets: [
          "共有キャンバスと履歴が無制限",
          "引用付き AI 要約が無制限",
          "リアルタイム共同編集と Linear 連携",
        ],
        cta: "Pro トライアル開始",
        highlighted: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "専有環境、SSO、監査ログを備えた組織向け。",
        bullets: [
          "SAML SSO & SCIM プロビジョニング",
          "データ非保持 AI プライバシー保証",
          "専任ソリューションアーキテクト",
        ],
        cta: "営業に相談",
      },
    ],
    footer: "Design Codex 向け架空 AI・製品ページ（ai-canvas-product）。",
  },
  ko: {
    navLinks: ["워크스페이스", "워크플로우", "요금제"],
    signIn: "로그인",
    getStarted: "무료 시작",
    eyebrow: "NOTEWEAVE 3.0 · AI 리서치 워크스페이스",
    headline: "흩어진 고객 노트를 즉시 실행 가능한 스펙으로.",
    subtitle:
      "따뜻한 종이 질감의 워크스페이스에서 인터뷰 기록, 구조화된 기획서, 출처 기반 AI 요약을 하나로 연결합니다.",
    primaryCta: "Noteweave 무료 체험",
    secondaryCta: "라이브 샌드박스 체험",
    sandboxTitle: "Q4 오디오 엔진 워크스페이스",
    runAiBtn: "AI 요약 실행",
    hideAiBtn: "요약 완료",
    aiSummaryLabel: "출처 기반 AI 요약 · 인터뷰 14건",
    docs: {
      spec: {
        tab: "제품 스펙",
        docTitle: "오프라인 동기화 아키텍처 v3",
        updated: "4분 전 업데이트",
        tasks: [
          "백그라운드 전송 전 IndexedDB에 CRDT 스냅샷 저장",
          "스키마 버전이 충돌할 때만 상단 알림 배너 노출",
          "1만 개 블록 기준 50ms 이내 로컬 검색 속도 검증",
        ],
        aiSummary:
          "엔지니어링 리드 14명 중 11명이 팝업 없는 자동 병합을 선호했습니다. 콜드 복구 목표는 40ms 미만입니다.",
      },
      synthesis: {
        tab: "사용자 분석",
        docTitle: "엔터프라이즈 디자인 리뷰 인사이트",
        updated: "방금 동기화됨",
        tasks: [
          "고객 통화에서 온보딩 이탈 구간 24개 타임스탬프 태깅",
          "파워 유저용 키보드 단축키 요청 군집화",
          "검증된 고객 인용문에 Jira 에픽 ID 직접 연결",
        ],
        aiSummary:
          "탭 제목 옆에 단축키 힌트를 인라인 배치한 뒤 커맨드 팔레트 사용량이 3.2배 증가했습니다.",
      },
      release: {
        tab: "출시 계획",
        docTitle: "퍼블릭 베타 출시 체크리스트",
        updated: "출시 준비 완료",
        tasks: [
          "프랑크푸르트·도쿄·버지니아 엣지 캐시 활성화",
          "Markdown 및 Notion 마이그레이션 가이드 배포",
          "출시 후 첫 48시간 웹훅 p99 지연 시간 모니터링",
        ],
        aiSummary:
          "10% → 50% → 100% 단계적 배포로 쓰기 부하 균형을 유지합니다.",
      },
    },
    featuresEyebrow: "명료한 협업을 위한 설계",
    featuresTitle: "아이디어 포착부터 최종 릴리스까지 한 흐름으로.",
    features: [
      {
        tag: "01 / 수집",
        title: "회의록과 음성을 막힘없이 기록",
        desc: "복잡한 폴더 트리 없이 녹음, 마크다운, 스크린샷을 한 캔버스에 모읍니다.",
      },
      {
        tag: "02 / 요약",
        title: "근거를 확인할 수 있는 AI 인사이트",
        desc: "생성된 모든 요구사항이 고객 원문 타임스탬프로 바로 연결됩니다.",
      },
      {
        tag: "03 / 실행",
        title: "체크리스트로 바로 전환되는 스펙",
        desc: "승인된 요약을 클릭 가능한 할 일 목록으로 바꾸고 이슈 트래커와 동기화하세요.",
      },
    ],
    pricingEyebrow: "투명한 요금제",
    pricingTitle: "가볍게 시작하고 팀 규모에 맞게 확장하세요.",
    monthlyLabel: "월간 결제",
    annualLabel: "연간 결제",
    saveBadge: "20% 할인",
    perMonth: "/ 좌석 / 월",
    tiers: [
      {
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "개인 메이커의 스펙 작성 및 리서치 아카이브용.",
        bullets: [
          "최대 250개 워크스페이스 문서",
          "월 50회 AI 요약 실행",
          "Markdown 및 JSON 전체 내보내기",
        ],
        cta: "무료 시작",
      },
      {
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "빠르게 움직이는 제품·디자인·엔지니어링 팀용.",
        bullets: [
          "무제한 공유 캔버스 및 히스토리",
          "무제한 출처 기반 AI 요약",
          "실시간 협업 및 Linear 동기화",
        ],
        cta: "Pro 무료 체험",
        highlighted: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "전용 격리 환경, SSO, 감사 로그를 제공합니다.",
        bullets: [
          "SAML SSO 및 SCIM 프로비저닝",
          "데이터 비보관 AI 보안 보증",
          "전담 솔루션 아키텍트 지원",
        ],
        cta: "영업팀 문의",
      },
    ],
    footer: "Design Codex용 가상 AI 및 제품 랜딩 페이지 (ai-canvas-product).",
  },
  es: {
    navLinks: ["Espacio", "Flujo", "Precios"],
    signIn: "Acceder",
    getStarted: "Empezar gratis",
    eyebrow: "NOTEWEAVE 3.0 · ESPACIO DE INVESTIGACIÓN IA",
    headline: "Convierte notas dispersas en especificaciones listas.",
    subtitle:
      "Un espacio táctil sobre papel cálido donde conviven entrevistas, requisitos y síntesis IA con citas verificables.",
    primaryCta: "Probar Noteweave gratis",
    secondaryCta: "Probar sandbox en vivo",
    sandboxTitle: "Espacio Motor de Audio Q4",
    runAiBtn: "Ejecutar síntesis IA",
    hideAiBtn: "Síntesis lista",
    aiSummaryLabel: "SÍNTESIS IA CON CITAS · 14 ENTREVISTAS",
    docs: {
      spec: {
        tab: "Especificación",
        docTitle: "Arquitectura Sync Offline v3",
        updated: "Hace 4 min",
        tasks: [
          "Persistir instantáneas CRDT en IndexedDB antes de sincronizar",
          "Mostrar aviso solo ante versiones divergentes de esquema",
          "Verificar búsqueda local < 50ms en 10k bloques Markdown",
        ],
        aiSummary:
          "11 de 14 líderes prefirieron fusión silenciosa en segundo plano frente a ventanas modales.",
      },
      synthesis: {
        tab: "Síntesis de usuarios",
        docTitle: "Hallazgos de revisión empresarial",
        updated: "Sincronizado ahora",
        tasks: [
          "Etiquetar 24 momentos de abandono en llamadas iniciales",
          "Agrupar peticiones de atajos de teclado avanzados",
          "Vincular citas reales con tickets de ingeniería",
        ],
        aiSummary:
          "La paleta de comandos creció 3.2x al mostrar atajos junto a las pestañas.",
      },
      release: {
        tab: "Plan de lanzamiento",
        docTitle: "Lista de despliegue Beta pública",
        updated: "Listo para lanzar",
        tasks: [
          "Activar cachés en Fráncfort, Tokio y Virginia",
          "Publicar guía de importación desde Markdown y Notion",
          "Supervisar latencia p99 de webhooks 48 horas",
        ],
        aiSummary:
          "Despliegue progresivo 10% -> 50% -> 100% equilibra la carga de escritura inicial.",
      },
    },
    featuresEyebrow: "DISEÑADO PARA CLARIDAD",
    featuresTitle: "Cada paso de la nota cruda al lanzamiento.",
    features: [
      {
        tag: "01 / CAPTURA",
        title: "Captura de reuniones sin fricción",
        desc: "Suelta audio, Markdown o capturas en un único lienzo sin perderte en carpetas.",
      },
      {
        tag: "02 / SÍNTESIS",
        title: "Citas de IA auditables al clic",
        desc: "Cada requisito generado enlaza con el minuto exacto de la entrevista.",
      },
      {
        tag: "03 / ENTREGA",
        title: "Listas de tareas sincronizadas",
        desc: "Transforma conclusiones aprobadas en checklists interactivos para ingeniería.",
      },
    ],
    pricingEyebrow: "PRECIOS TRANSPARENTES",
    pricingTitle: "Empieza ligero y escala con tu equipo.",
    monthlyLabel: "Mensual",
    annualLabel: "Anual",
    saveBadge: "Ahorra 20%",
    perMonth: "/ asiento / mes",
    tiers: [
      {
        name: "Starter",
        monthlyPrice: "$0",
        annualPrice: "$0",
        desc: "Para creadores independientes y notas de producto.",
        bullets: [
          "Hasta 250 documentos en el espacio",
          "50 síntesis IA al mes",
          "Exportación completa Markdown y JSON",
        ],
        cta: "Empezar gratis",
      },
      {
        name: "Pro Team",
        monthlyPrice: "$18",
        annualPrice: "$14",
        desc: "Para equipos ágiles de producto, diseño e ingeniería.",
        bullets: [
          "Lienzos compartidos e historial ilimitados",
          "Síntesis IA con citas ilimitadas",
          "Colaboración en vivo y sync con Linear",
        ],
        cta: "Probar Pro",
        highlighted: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: "$38",
        annualPrice: "$30",
        desc: "Aislamiento dedicado, SSO y registros de auditoría.",
        bullets: [
          "SAML SSO y aprovisionamiento SCIM",
          "Garantía de cero retención de datos IA",
          "Arquitecto de soluciones dedicado",
        ],
        cta: "Contactar ventas",
      },
    ],
    footer: "Página de producto IA ficticia para Design Codex (ai-canvas-product).",
  },
  fr: {
    navLinks: ["Espace", "Flux", "Tarifs"],
    signIn: "Connexion",
    getStarted: "Essai gratuit",
    eyebrow: "NOTEWEAVE 3.0 · ESPACE DE RECHERCHE IA",
    headline: "Transformez vos notes brutes en specs prêtes à livrer.",
    subtitle:
      "Un espace au toucher papier réunissant entretiens clients, spécifications et synthèses IA sourcées sur un même canevas.",
    primaryCta: "Essayer Noteweave",
    secondaryCta: "Tester le bac à sable",
    sandboxTitle: "Espace Moteur Audio Q4",
    runAiBtn: "Lancer la synthèse IA",
    hideAiBtn: "Synthèse terminée",
    aiSummaryLabel: "SYNTHÈSE IA SOURCÉE · 14 ENTRETIENS",
    docs: {
      spec: {
        tab: "Spec Produit",
        docTitle: "Architecture Sync Hors-Ligne v3",
        updated: "Il y a 4 min",
        tasks: [
          "Sauvegarder les instantanés CRDT dans IndexedDB avant envoi",
          "Afficher l'alerte uniquement en cas de divergence de schéma",
          "Vérifier une recherche locale < 50ms sur 10k blocs",
        ],
        aiSummary:
          "11 responsables techniques sur 14 préfèrent une fusion silencieuse en arrière-plan.",
      },
      synthesis: {
        tab: "Synthèse Utilisateurs",
        docTitle: "Retours de revue entreprise",
        updated: "Synchronisé à l'instant",
        tasks: [
          "Annoter 24 points de friction lors des appels d'onboarding",
          "Regrouper les demandes de raccourcis clavier",
          "Lier les tickets d'ingénierie aux citations clients",
        ],
        aiSummary:
          "La palette de commandes a progressé de 3,2x après affichage des raccourcis en ligne.",
      },
      release: {
        tab: "Plan de Sortie",
        docTitle: "Checklist Bêta Publique",
        updated: "Prêt à publier",
        tasks: [
          "Activer les caches edge à Francfort, Tokyo et Virginie",
          "Publier le guide d'import Markdown & Notion",
          "Surveiller la latence p99 des webhooks sur 48h",
        ],
        aiSummary:
          "Le déploiement progressif 10% -> 50% -> 100% stabilise la charge d'écriture.",
      },
    },
    featuresEyebrow: "CONÇU POUR LA CLARTÉ",
    featuresTitle: "Chaque étape, de l'idée brute à la mise en ligne.",
    features: [
      {
        tag: "01 / CAPTURE",
        title: "Capture audio et notes sans friction",
        desc: "Déposez enregistrements, Markdown et captures sur un seul canevas.",
      },
      {
        tag: "02 / SYNTHÈSE",
        title: "Citations IA vérifiables au clic",
        desc: "Chaque exigence pointe directement vers l'extrait client horodaté.",
      },
      {
        tag: "03 / LIVRAISON",
        title: "Checklists synchronisées pour l'équipe",
        desc: "Convertissez vos conclusions en tâches interactives prêtes pour le sprint.",
      },
    ],
    pricingEyebrow: "TARIFS TRANSPARENTS",
    pricingTitle: "Commencez simplement, évoluez avec votre équipe.",
    monthlyLabel: "Mensuel",
    annualLabel: "Annuel",
    saveBadge: "-20%",
    perMonth: "/ membre / mois",
    tiers: [
      {
        name: "Starter",
        monthlyPrice: "0 €",
        annualPrice: "0 €",
        desc: "Pour les créateurs solos et carnets de recherche.",
        bullets: [
          "Jusqu'à 250 documents dans l'espace",
          "50 synthèses IA par mois",
          "Export complet Markdown & JSON",
        ],
        cta: "Démarrer",
      },
      {
        name: "Pro Team",
        monthlyPrice: "18 €",
        annualPrice: "14 €",
        desc: "Pour les équipes produit, design et ingénierie.",
        bullets: [
          "Canevas partagés et historique illimités",
          "Synthèses IA sourcées illimitées",
          "Édition temps réel & synchro Linear",
        ],
        cta: "Essayer Pro",
        highlighted: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: "38 €",
        annualPrice: "30 €",
        desc: "Isolation dédiée, SSO et journaux d'audit.",
        bullets: [
          "SAML SSO & provisioning SCIM",
          "Garantie zéro rétention IA",
          "Architecte solutions dédié",
        ],
        cta: "Contacter l'équipe",
      },
    ],
    footer: "Page produit IA fictive pour Design Codex (ai-canvas-product).",
  },
  de: {
    navLinks: ["Workspace", "Workflow", "Preise"],
    signIn: "Anmelden",
    getStarted: "Kostenlos starten",
    eyebrow: "NOTEWEAVE 3.0 · KI-FORSCHUNGS-WORKSPACE",
    headline: "Aus verstreuten Notizen werden klare Produktspecs.",
    subtitle:
      "Ein ruhiger Papier-Workspace, in dem Interviews, Spezifikationen und zitierte KI-Synthese auf einer Fläche zusammenlaufen.",
    primaryCta: "Noteweave kostenlos testen",
    secondaryCta: "Live-Sandbox testen",
    sandboxTitle: "Q4 Audio-Engine Workspace",
    runAiBtn: "KI-Synthese starten",
    hideAiBtn: "Synthese fertig",
    aiSummaryLabel: "ZITIERTE KI-SYNTHESE · 14 INTERVIEWS",
    docs: {
      spec: {
        tab: "Produktspec",
        docTitle: "Offline-Sync-Architektur v3",
        updated: "Vor 4 Min.",
        tasks: [
          "CRDT-Snapshots vor dem Hintergrund-Sync in IndexedDB sichern",
          "Konflikthinweis nur bei abweichenden Schemaversionen zeigen",
          "Lokale Suche < 50ms über 10.000 Markdown-Blöcke prüfen",
        ],
        aiSummary:
          "11 von 14 Tech-Leads bevorzugen stilles Background-Merging gegenüber störenden Popups.",
      },
      synthesis: {
        tab: "Nutzer-Synthese",
        docTitle: "Erkenntnisse aus Design-Reviews",
        updated: "Gerade synchronisiert",
        tasks: [
          "24 Onboarding-Abbruchstellen in Kundengesprächen markieren",
          "Wünsche nach Tastatur-Navigation bündeln",
          "Jira-Tickets direkt mit verifizierten Kundenzitaten verknüpfen",
        ],
        aiSummary:
          "Die Nutzung der Befehlspalette stieg um das 3,2-Fache durch direkte Shortcut-Hinweise.",
      },
      release: {
        tab: "Release-Plan",
        docTitle: "Public-Beta-Rollout-Checkliste",
        updated: "Startklar",
        tasks: [
          "Edge-Caches in Frankfurt, Tokio und Virginia aktivieren",
          "Migrationsleitfaden für Markdown & Notion veröffentlichen",
          "Webhook-p99-Latenz in den ersten 48 Stunden überwachen",
        ],
        aiSummary:
          "Gestaffelter Rollout (10% -> 50% -> 100%) hält die Schreiblast stabil.",
      },
    },
    featuresEyebrow: "FÜR KLARHEIT ENTWICKELT",
    featuresTitle: "Jeder Schritt von der Notiz bis zum fertigen Release.",
    features: [
      {
        tag: "01 / ERFASSEN",
        title: "Notizen und Audio ohne Umwege",
        desc: "Legen Sie Aufnahmen, Markdown und Screenshots direkt auf einer Fläche ab.",
      },
      {
        tag: "02 / VERDICHTEN",
        title: "Nachprüfbare KI-Zitate per Klick",
        desc: "Jede Anforderung verweist direkt auf die exakte Interview-Stelle.",
      },
      {
        tag: "03 / LIEFERN",
        title: "Synchronisierte Checklisten fürs Team",
        desc: "Verwandeln Sie abgestimmte Erkenntnisse direkt in abhakbare Aufgaben.",
      },
    ],
    pricingEyebrow: "TRANSPARENTE PREISE",
    pricingTitle: "Klein starten, im Tempo Ihres Teams skalieren.",
    monthlyLabel: "Monatlich",
    annualLabel: "Jährlich",
    saveBadge: "20% sparen",
    perMonth: "/ Platz / Monat",
    tiers: [
      {
        name: "Starter",
        monthlyPrice: "0 €",
        annualPrice: "0 €",
        desc: "Für Solo-Maker und persönliche Produktnotizen.",
        bullets: [
          "Bis zu 250 Workspace-Dokumente",
          "50 KI-Synthesen pro Monat",
          "Vollständiger Markdown- & JSON-Export",
        ],
        cta: "Kostenlos starten",
      },
      {
        name: "Pro Team",
        monthlyPrice: "18 €",
        annualPrice: "14 €",
        desc: "Für schnelle Produkt-, Design- und Engineering-Teams.",
        bullets: [
          "Unbegrenzte geteilte Canvases & Verlauf",
          "Unbegrenzte zitierte KI-Synthesen",
          "Echtzeit-Kollaboration & Linear-Sync",
        ],
        cta: "Pro testen",
        highlighted: true,
      },
      {
        name: "Enterprise",
        monthlyPrice: "38 €",
        annualPrice: "30 €",
        desc: "Dedizierte Isolation, SSO und Audit-Protokolle.",
        bullets: [
          "SAML SSO & SCIM-Provisioning",
          "Zero-Data-Retention KI-Garantie",
          "Dedizierter Solution Architect",
        ],
        cta: "Vertrieb kontaktieren",
      },
    ],
    footer: "Fiktive KI- & Produkt-Landingpage für Design Codex (ai-canvas-product).",
  },
};
