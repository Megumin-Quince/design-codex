import type { LocalizedRecord } from "@/i18n/config";

export type ToastGrammar = "glass" | "minimal" | "obsidian" | "brutal";
export type ToastPosition = "top-right" | "bottom-right" | "top-center";
export type ToastKind = "success" | "loading" | "warning" | "error" | "undo";

export interface ToastCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  playgroundTitle: string;
  playgroundSubtitle: string;
  triggersLabel: string;
  grammarLabel: string;
  positionLabel: string;
  stageEmptyTitle: string;
  stageEmptyHint: string;
  copyCode: string;
  copied: string;
  copyAriaPrefix: string;
  dismissAria: string;
  hoverPauseHint: string;
  activeCountLabel: string;
  triggers: {
    success: string;
    async: string;
    warning: string;
    error: string;
    undo: string;
    clear: string;
  };
  grammars: Record<ToastGrammar, string>;
  positions: Record<ToastPosition, string>;
  messages: {
    successTitle: string;
    successDesc: string;
    loadingTitle: string;
    loadingDesc: string;
    doneTitle: string;
    doneDesc: string;
    warningTitle: string;
    warningDesc: string;
    errorTitle: string;
    errorDesc: string;
    retryAction: string;
    retryingTitle: string;
    retryingDesc: string;
    undoTitle: string;
    undoDesc: string;
    undoAction: string;
    undoneTitle: string;
    undoneDesc: string;
    seededSuccessTag: string;
    seededUndoTag: string;
  };
  gallery: {
    banners: {
      index: string;
      title: string;
      subtitle: string;
      restoreBtn: string;
      allDismissed: string;
      items: {
        info: { title: string; body: string };
        success: { title: string; body: string };
        warning: { title: string; body: string };
        error: { title: string; body: string };
      };
    };
    badges: {
      index: string;
      title: string;
      subtitle: string;
      labels: {
        online: { label: string; detail: string; metric: string };
        syncing: { label: string; detail: string; metric: string };
        degraded: { label: string; detail: string; metric: string };
        offline: { label: string; detail: string; metric: string };
      };
    };
    emptyState: {
      index: string;
      title: string;
      subtitle: string;
      cardTitle: string;
      cardDesc: string;
      primaryCta: string;
      restoringCta: string;
      restoredTitle: string;
      restoredDesc: string;
      resetCta: string;
      secondaryCta: string;
    };
  };
  footerNote: string;
}

export const TOAST_COPY: LocalizedRecord<ToastCopy> = {
  en: {
    eyebrow: "FEEDBACK COMPONENT KIT",
    title: "Toast & Feedback Kit",
    subtitle:
      "Transient toast stacks with four switchable visual grammars, hover-paused decay bars, interactive retry/undo recovery, inline banners, pulse badges, and a clean empty state.",
    playgroundTitle: "Interactive Live Toast Playground",
    playgroundSubtitle: "Trigger states below and switch visual grammar or viewport corner in real time.",
    triggersLabel: "Triggers",
    grammarLabel: "Grammar",
    positionLabel: "Position",
    stageEmptyTitle: "Viewport is clear",
    stageEmptyHint: "Trigger any notification above to inspect enter physics and progress decay.",
    copyCode: "Copy Code",
    copied: "Copied ✓",
    copyAriaPrefix: "Copy HTML and CSS for",
    dismissAria: "Dismiss notification",
    hoverPauseHint: "Hover a toast to pause decay",
    activeCountLabel: "active",
    triggers: {
      success: "Success",
      async: "Async Loading → Done",
      warning: "Warning",
      error: "Error + Retry",
      undo: "Undo Action",
      clear: "Clear All",
    },
    grammars: {
      glass: "Liquid Glass",
      minimal: "Crisp Minimal",
      obsidian: "Obsidian Dev",
      brutal: "Neo-Brutalist",
    },
    positions: {
      "top-right": "Top-Right",
      "bottom-right": "Bottom-Right",
      "top-center": "Top-Center",
    },
    messages: {
      successTitle: "Changes published",
      successDesc: "Edge cache invalidated across 14 regions in 180ms.",
      loadingTitle: "Deploying build #482",
      loadingDesc: "Uploading assets and running smoke checks...",
      doneTitle: "Deployment live",
      doneDesc: "Production traffic shifted cleanly to release #482.",
      warningTitle: "Rate limit at 84%",
      warningDesc: "Workspace API quota resets automatically in 12 minutes.",
      errorTitle: "Webhook delivery failed",
      errorDesc: "Upstream endpoint returned HTTP 503 after 3 attempts.",
      retryAction: "Retry",
      retryingTitle: "Retrying webhook",
      retryingDesc: "Sending signed payload to eu-central...",
      undoTitle: "Draft archived",
      undoDesc: "“Q4 Design Spec” was moved to Trash.",
      undoAction: "Undo",
      undoneTitle: "Draft restored",
      undoneDesc: "“Q4 Design Spec” is back in your active folder.",
      seededSuccessTag: "OK",
      seededUndoTag: "UNDO",
    },
    gallery: {
      banners: {
        index: "01",
        title: "Inline Semantic Alert Banners",
        subtitle: "Persistent contextual callouts with leading icons and keyboard dismissal.",
        restoreBtn: "Restore All",
        allDismissed: "All banners dismissed. Restore them to inspect semantic contrast.",
        items: {
          info: {
            title: "Scheduled maintenance window",
            body: "Read-only analytics replication runs Sunday from 02:00 to 02:15 UTC.",
          },
          success: {
            title: "Domain certificate renewed",
            body: "TLS 1.3 certificate is valid for the next 90 days with automatic rotation enabled.",
          },
          warning: {
            title: "Seat limit approaching",
            body: "18 of 20 collaborator seats are active. Upgrade before inviting external reviewers.",
          },
          error: {
            title: "Billing webhook unreachable",
            body: "Invoice sync paused until the signing secret is rotated in workspace settings.",
          },
        },
      },
      badges: {
        index: "02",
        title: "Live Pulse Status Badges",
        subtitle: "Ambient operational indicators pairing motion rings with tabular latency.",
        labels: {
          online: { label: "Online", detail: "All regions nominal", metric: "14ms" },
          syncing: { label: "Syncing", detail: "Replicating index", metric: "42%" },
          degraded: { label: "Degraded", detail: "Elevated queue wait", metric: "248ms" },
          offline: { label: "Offline", detail: "Fallback cache active", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "Clean Empty-State Card",
        subtitle: "Focused recovery path with calm illustration and inline async feedback.",
        cardTitle: "No saved presets match this filter",
        cardDesc:
          "Clear active tags or restore the starter pack to continue prototyping micro-interactions.",
        primaryCta: "Restore starter presets",
        restoringCta: "Restoring...",
        restoredTitle: "Starter presets restored",
        restoredDesc: "6 calibrated timing tokens are ready in your workspace library.",
        resetCta: "Reset preview",
        secondaryCta: "Clear filters",
      },
    },
    footerNote: "CSS snippets adapt automatically to the selected toast grammar and consume tokens.css.",
  },
  "zh-CN": {
    eyebrow: "反馈状态组件套件",
    title: "轻提示与反馈套件",
    subtitle: "支持四种视觉语法切换的 Toast 通知栈，内置悬停暂停倒计时进度条、重试/撤销恢复、内联警示条、实时脉冲徽章与空状态卡片。",
    playgroundTitle: "交互式实时 Toast 演练场",
    playgroundSubtitle: "点击下方按钮触发通知，实时切换视觉语法或视口停靠位置。",
    triggersLabel: "触发器",
    grammarLabel: "风格",
    positionLabel: "位置",
    stageEmptyTitle: "通知视口已清空",
    stageEmptyHint: "点击上方任意按钮，预览入场动画与倒计时进度条。",
    copyCode: "复制代码",
    copied: "已复制 ✓",
    copyAriaPrefix: "复制 HTML 与 CSS：",
    dismissAria: "关闭通知",
    hoverPauseHint: "悬停通知可暂停倒计时",
    activeCountLabel: "条活动",
    triggers: {
      success: "成功提示",
      async: "异步加载 → 完成",
      warning: "警告提示",
      error: "错误 + 重试",
      undo: "撤销操作",
      clear: "全部清空",
    },
    grammars: {
      glass: "液态玻璃",
      minimal: "纯净极简",
      obsidian: "黑曜开发者",
      brutal: "新粗野主义",
    },
    positions: {
      "top-right": "右上角",
      "bottom-right": "右下角",
      "top-center": "顶部居中",
    },
    messages: {
      successTitle: "更改已发布",
      successDesc: "14 个边缘节点的缓存已在 180ms 内完成刷新。",
      loadingTitle: "正在部署构建 #482",
      loadingDesc: "正在上传静态资源并执行冒烟检查...",
      doneTitle: "部署已上线",
      doneDesc: "生产流量已平滑切换至 #482 版本。",
      warningTitle: "配额使用已达 84%",
      warningDesc: "工作区 API 请求额度将在 12 分钟后自动重置。",
      errorTitle: "Webhook 投递失败",
      errorDesc: "上游端点连续 3 次返回 HTTP 503。",
      retryAction: "重试",
      retryingTitle: "正在重试 Webhook",
      retryingDesc: "正在向 eu-central 重新发送签名载荷...",
      undoTitle: "草稿已归档",
      undoDesc: "《Q4 设计规范》已移至回收站。",
      undoAction: "撤销",
      undoneTitle: "草稿已恢复",
      undoneDesc: "《Q4 设计规范》已回到当前目录。",
      seededSuccessTag: "成功",
      seededUndoTag: "撤销",
    },
    gallery: {
      banners: {
        index: "01",
        title: "内联语义警示条",
        subtitle: "带前导图标与键盘关闭交互的持久上下文提示。",
        restoreBtn: "全部恢复",
        allDismissed: "所有警示条已关闭，点击恢复按钮重新检查语义对比度。",
        items: {
          info: {
            title: "计划维护窗口",
            body: "只读分析副本将于周日 02:00 至 02:15 UTC 执行同步。",
          },
          success: {
            title: "域名证书已续签",
            body: "TLS 1.3 证书未来 90 天内有效，已开启自动轮换。",
          },
          warning: {
            title: "席位配额即将用满",
            body: "当前已启用 18 / 20 个协作者席位，邀请外部评审前请升级。",
          },
          error: {
            title: "账单 Webhook 无法连接",
            body: "在工作区轮换签名密钥之前，发票同步已暂停。",
          },
        },
      },
      badges: {
        index: "02",
        title: "实时脉冲状态徽章",
        subtitle: "结合声呐扩散圆环与等宽延迟读数的运行状态标签。",
        labels: {
          online: { label: "在线", detail: "全区域运行正常", metric: "14ms" },
          syncing: { label: "同步中", detail: "正在复制索引", metric: "42%" },
          degraded: { label: "性能降级", detail: "队列等待偏高", metric: "248ms" },
          offline: { label: "离线", detail: "备用缓存生效中", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "纯净空状态卡片",
        subtitle: "克制几何插画搭配清晰的主恢复按钮与异步状态反馈。",
        cardTitle: "当前筛选下没有匹配的预设",
        cardDesc: "清除筛选标签，或一键恢复初始预设包以继续原型调试。",
        primaryCta: "恢复初始预设",
        restoringCta: "正在恢复...",
        restoredTitle: "初始预设已恢复",
        restoredDesc: "6 组校准缓动令牌已就绪并加入工作区资产库。",
        resetCta: "重置预览",
        secondaryCta: "清除筛选",
      },
    },
    footerNote: "导出的 CSS 代码会自动匹配当前选中的通知视觉语法并引用 tokens.css。",
  },
  "zh-TW": {
    eyebrow: "回饋狀態元件套件",
    title: "輕提示與回饋套件",
    subtitle: "支援四種視覺語法切換的 Toast 通知堆疊，內建懸停暫停倒數進度條、重試/復原、內聯警示列、即時脈衝徽章與空狀態卡片。",
    playgroundTitle: "互動式即時 Toast 演練場",
    playgroundSubtitle: "點擊下方按鈕觸發通知，即時切換視覺語法或視口停靠位置。",
    triggersLabel: "觸發器",
    grammarLabel: "風格",
    positionLabel: "位置",
    stageEmptyTitle: "通知視口已清空",
    stageEmptyHint: "點擊上方任意按鈕，預覽進場動畫與倒數進度條。",
    copyCode: "複製程式碼",
    copied: "已複製 ✓",
    copyAriaPrefix: "複製 HTML 與 CSS：",
    dismissAria: "關閉通知",
    hoverPauseHint: "懸停通知可暫停倒數",
    activeCountLabel: "則啟用",
    triggers: {
      success: "成功提示",
      async: "非同步載入 → 完成",
      warning: "警告提示",
      error: "錯誤 + 重試",
      undo: "復原操作",
      clear: "全部清空",
    },
    grammars: {
      glass: "液態玻璃",
      minimal: "純淨極簡",
      obsidian: "黑曜開發者",
      brutal: "新粗野主義",
    },
    positions: {
      "top-right": "右上角",
      "bottom-right": "右下角",
      "top-center": "頂部置中",
    },
    messages: {
      successTitle: "變更已發佈",
      successDesc: "14 個邊緣節點的快取已在 180ms 內完成刷新。",
      loadingTitle: "正在部署建置 #482",
      loadingDesc: "正在上傳靜態資源並執行冒煙測試...",
      doneTitle: "部署已上線",
      doneDesc: "正式流量已平滑切換至 #482 版本。",
      warningTitle: "配額使用已達 84%",
      warningDesc: "工作區 API 請求額度將於 12 分鐘後自動重設。",
      errorTitle: "Webhook 傳送失敗",
      errorDesc: "上游端點連續 3 次回傳 HTTP 503。",
      retryAction: "重試",
      retryingTitle: "正在重試 Webhook",
      retryingDesc: "正在向 eu-central 重新傳送簽章負載...",
      undoTitle: "草稿已封存",
      undoDesc: "《Q4 設計規範》已移至垃圾桶。",
      undoAction: "復原",
      undoneTitle: "草稿已還原",
      undoneDesc: "《Q4 設計規範》已回到目前資料夾。",
      seededSuccessTag: "成功",
      seededUndoTag: "復原",
    },
    gallery: {
      banners: {
        index: "01",
        title: "內聯語意警示列",
        subtitle: "含前導圖示與鍵盤關閉互動的持久上下文提示。",
        restoreBtn: "全部還原",
        allDismissed: "所有警示列已關閉，點擊還原按鈕重新檢視語意對比度。",
        items: {
          info: {
            title: "排程維護視窗",
            body: "唯讀分析副本將於週日 02:00 至 02:15 UTC 執行同步。",
          },
          success: {
            title: "網域憑證已續簽",
            body: "TLS 1.3 憑證未來 90 天內有效，已啟用自動輪替。",
          },
          warning: {
            title: "席位配額即將額滿",
            body: "目前已啟用 18 / 20 個協作者席位，邀請外部審閱前請升級。",
          },
          error: {
            title: "帳單 Webhook 無法連線",
            body: "在工作區輪替簽章密鑰前，發票同步已暫停。",
          },
        },
      },
      badges: {
        index: "02",
        title: "即時脈衝狀態徽章",
        subtitle: "結合聲吶擴散圓環與等寬延遲讀數的運作狀態標籤。",
        labels: {
          online: { label: "上線", detail: "全區域運作正常", metric: "14ms" },
          syncing: { label: "同步中", detail: "正在複製索引", metric: "42%" },
          degraded: { label: "效能降級", detail: "佇列等待偏高", metric: "248ms" },
          offline: { label: "離線", detail: "備援快取生效中", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "純淨空狀態卡片",
        subtitle: "克制幾何插畫搭配清晰的主復原按鈕與非同步狀態回饋。",
        cardTitle: "目前篩選條件下沒有符合的預設",
        cardDesc: "清除篩選標籤，或一鍵還原初始預設包以繼續原型除錯。",
        primaryCta: "還原初始預設",
        restoringCta: "正在還原...",
        restoredTitle: "初始預設已還原",
        restoredDesc: "6 組校準緩動令牌已就緒並加入工作區資產庫。",
        resetCta: "重設預覽",
        secondaryCta: "清除篩選",
      },
    },
    footerNote: "匯出的 CSS 程式碼會自動匹配目前選取的通知視覺語法並引用 tokens.css。",
  },
  ja: {
    eyebrow: "フィードバックコンポーネントキット",
    title: "トースト＆フィードバックキット",
    subtitle: "4つのビジュアル文法を切り替えるトーストスタック、ホバー一時停止バー、再試行／元に戻す操作、インラインアラート、稼働バッジ、空状態カードを収録。",
    playgroundTitle: "インタラクティブ・トースト体験",
    playgroundSubtitle: "ボタンを押して通知を発火し、スタイル文法や表示位置を切り替えて確認できます。",
    triggersLabel: "トリガー",
    grammarLabel: "スタイル",
    positionLabel: "位置",
    stageEmptyTitle: "ビューポートは空です",
    stageEmptyHint: "上のボタンから通知を発火し、アニメーションとプログレス減衰を確認してください。",
    copyCode: "コードコピー",
    copied: "コピー済 ✓",
    copyAriaPrefix: "HTML/CSSをコピー：",
    dismissAria: "通知を閉じる",
    hoverPauseHint: "ホバーで減衰タイマーを一時停止",
    activeCountLabel: "件表示",
    triggers: {
      success: "成功",
      async: "非同期読込 → 完了",
      warning: "警告",
      error: "エラー + 再試行",
      undo: "元に戻す",
      clear: "すべて消去",
    },
    grammars: {
      glass: "リキッドグラス",
      minimal: "ミニマル",
      obsidian: "オブシディアン",
      brutal: "ネオブルータリスト",
    },
    positions: {
      "top-right": "右上",
      "bottom-right": "右下",
      "top-center": "上部中央",
    },
    messages: {
      successTitle: "変更を公開しました",
      successDesc: "14リージョンのエッジキャッシュを180msで更新しました。",
      loadingTitle: "ビルド #482 をデプロイ中",
      loadingDesc: "アセットをアップロードし動作確認を実行しています...",
      doneTitle: "デプロイ完了",
      doneDesc: "本番トラフィックをリリース #482 へ切り替えました。",
      warningTitle: "API使用率が84%に到達",
      warningDesc: "レート制限は12分後に自動リセットされます。",
      errorTitle: "Webhook送信に失敗",
      errorDesc: "3回試行後、上流エンドポイントがHTTP 503を返しました。",
      retryAction: "再試行",
      retryingTitle: "Webhookを再試行中",
      retryingDesc: "eu-central へ署名付きペイロードを再送信しています...",
      undoTitle: "下書きをアーカイブ",
      undoDesc: "「Q4デザイン仕様」をゴミ箱へ移動しました。",
      undoAction: "元に戻す",
      undoneTitle: "下書きを復元しました",
      undoneDesc: "「Q4デザイン仕様」が元のフォルダに戻りました。",
      seededSuccessTag: "OK",
      seededUndoTag: "UNDO",
    },
    gallery: {
      banners: {
        index: "01",
        title: "インライン・セマンティックバナー",
        subtitle: "アイコンと閉じる操作を備えた常設コンテキスト通知。",
        restoreBtn: "すべて復元",
        allDismissed: "すべてのバナーを閉じました。復元ボタンで再表示できます。",
        items: {
          info: {
            title: "定期メンテナンスのお知らせ",
            body: "日曜 02:00〜02:15 UTC に読み取り専用レプリケーションを実施します。",
          },
          success: {
            title: "SSL証明書を更新しました",
            body: "TLS 1.3証明書は自動更新有効で90日間有効です。",
          },
          warning: {
            title: "シート上限に近づいています",
            body: "20シート中18シートが使用中です。追加招待前にプランを確認してください。",
          },
          error: {
            title: "請求Webhookに到達できません",
            body: "署名シークレットを更新するまで請求同期を一時停止しています。",
          },
        },
      },
      badges: {
        index: "02",
        title: "ライブパルス稼働バッジ",
        subtitle: "ソナーリングと等幅レイテンシ値を組み合わせたステータス表示。",
        labels: {
          online: { label: "オンライン", detail: "全リージョン正常", metric: "14ms" },
          syncing: { label: "同期中", detail: "インデックス複製", metric: "42%" },
          degraded: { label: "遅延発生", detail: "キュー待ち増加", metric: "248ms" },
          offline: { label: "オフライン", detail: "フォールバック稼働", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "クリーン空状態カード",
        subtitle: "落ち着いた図形と非同期フィードバック付きの復旧アクション。",
        cardTitle: "条件に一致するプリセットがありません",
        cardDesc: "フィルタを解除するか、初期プリセットパックを復元して検証を続けてください。",
        primaryCta: "初期プリセットを復元",
        restoringCta: "復元中...",
        restoredTitle: "初期プリセットを復元しました",
        restoredDesc: "6つの調整済みタイミングトークンが利用可能です。",
        resetCta: "プレビューをリセット",
        secondaryCta: "フィルタ解除",
      },
    },
    footerNote: "コピーされるCSSスニペットは選択中のビジュアル文法とtokens.cssに連動します。",
  },
  ko: {
    eyebrow: "피드백 컴포넌트 키트",
    title: "토스트 & 피드백 키트",
    subtitle: "4가지 시각 문법을 전환하는 토스트 스택, 호버 일시정지 바, 재시도/실행취소 액션, 인라인 배너, 실시간 펄스 배지, 빈 상태 카드를 제공합니다.",
    playgroundTitle: "라이브 토스트 플레이그라운드",
    playgroundSubtitle: "아래 버튼으로 알림을 실행하고 스타일 문법과 위치를 실시간으로 전환하세요.",
    triggersLabel: "트리거",
    grammarLabel: "문법",
    positionLabel: "위치",
    stageEmptyTitle: "뷰포트가 비어 있습니다",
    stageEmptyHint: "상단 버튼을 눌러 진입 모션과 감쇠 진행 바를 확인하세요.",
    copyCode: "코드 복사",
    copied: "복사됨 ✓",
    copyAriaPrefix: "HTML 및 CSS 복사:",
    dismissAria: "알림 닫기",
    hoverPauseHint: "마우스를 올리면 타이머가 일시정지됩니다",
    activeCountLabel: "개 활성",
    triggers: {
      success: "성공",
      async: "비동기 로딩 → 완료",
      warning: "경고",
      error: "오류 + 재시도",
      undo: "실행 취소",
      clear: "모두 지우기",
    },
    grammars: {
      glass: "리퀴드 글래스",
      minimal: "크리스프 미니멀",
      obsidian: "옵시디언 데브",
      brutal: "네오 브루탈리스트",
    },
    positions: {
      "top-right": "우측 상단",
      "bottom-right": "우측 하단",
      "top-center": "상단 중앙",
    },
    messages: {
      successTitle: "변경 사항이 게시되었습니다",
      successDesc: "14개 리전의 엣지 캐시가 180ms 만에 무효화되었습니다.",
      loadingTitle: "빌드 #482 배포 중",
      loadingDesc: "자산을 업로드하고 스모크 테스트를 실행 중입니다...",
      doneTitle: "배포 완료",
      doneDesc: "프로덕션 트래픽이 #482 릴리스로 안전하게 전환되었습니다.",
      warningTitle: "호출 한도 84% 도달",
      warningDesc: "워크스페이스 API 쿼터는 12분 뒤 자동 초기화됩니다.",
      errorTitle: "Webhook 전송 실패",
      errorDesc: "3회 재시도 후 상위 엔드포인트가 HTTP 503을 반환했습니다.",
      retryAction: "재시도",
      retryingTitle: "Webhook 재시도 중",
      retryingDesc: "eu-central로 서명된 페이로드를 다시 전송합니다...",
      undoTitle: "초안이 보관됨",
      undoDesc: "“Q4 디자인 명세”가 휴지통으로 이동했습니다.",
      undoAction: "실행 취소",
      undoneTitle: "초안이 복원되었습니다",
      undoneDesc: "“Q4 디자인 명세”가 원래 폴더로 돌아왔습니다.",
      seededSuccessTag: "OK",
      seededUndoTag: "UNDO",
    },
    gallery: {
      banners: {
        index: "01",
        title: "인라인 시맨틱 알림 배너",
        subtitle: "아이콘과 닫기 기능을 갖춘 상시 컨텍스트 알림.",
        restoreBtn: "모두 복원",
        allDismissed: "모든 배너가 닫혔습니다. 복원 버튼을 눌러 다시 확인하세요.",
        items: {
          info: {
            title: "정기 점검 안내",
            body: "일요일 02:00~02:15 UTC 동안 읽기 전용 분석 복제가 진행됩니다.",
          },
          success: {
            title: "도메인 인증서 갱신 완료",
            body: "TLS 1.3 인증서가 자동 갱신 설정으로 90일간 유효합니다.",
          },
          warning: {
            title: "좌석 한도 임박",
            body: "20석 중 18석이 사용 중입니다. 추가 초대 전 플랜을 확인하세요.",
          },
          error: {
            title: "결제 Webhook 연결 불가",
            body: "서명 시크릿을 교체하기 전까지 인보이스 동기화가 일시정지됩니다.",
          },
        },
      },
      badges: {
        index: "02",
        title: "실시간 펄스 상태 배지",
        subtitle: "소나 링과 고정폭 지연 수치를 결합한 운영 상태 배지.",
        labels: {
          online: { label: "온라인", detail: "전 리전 정상", metric: "14ms" },
          syncing: { label: "동기화 중", detail: "인덱스 복제 중", metric: "42%" },
          degraded: { label: "성능 저하", detail: "대기열 지연 증가", metric: "248ms" },
          offline: { label: "오프라인", detail: "폴백 캐시 활성", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "클린 빈 상태 카드",
        subtitle: "간결한 일러스트와 비동기 복구 버튼이 있는 안내 카드.",
        cardTitle: "조건에 맞는 프리셋이 없습니다",
        cardDesc: "활성 태그를 지우거나 기본 프리셋 팩을 복원해 프로토타이핑을 계속하세요.",
        primaryCta: "기본 프리셋 복원",
        restoringCta: "복원 중...",
        restoredTitle: "기본 프리셋 복원 완료",
        restoredDesc: "6개의 보정된 타이밍 토큰이 라이브러리에 준비되었습니다.",
        resetCta: "미리보기 초기화",
        secondaryCta: "필터 지우기",
      },
    },
    footerNote: "복사된 CSS 스니펫은 선택된 문법과 tokens.css에 자동으로 맞춰집니다.",
  },
  es: {
    eyebrow: "KIT DE FEEDBACK UI",
    title: "Kit de Toast y Feedback",
    subtitle: "Pilas toast con cuatro gramáticas visuales, barra de progreso pausable al pasar el cursor, recuperación con Reintentar/Deshacer, banners, insignias y estado vacío.",
    playgroundTitle: "Laboratorio interactivo de Toast",
    playgroundSubtitle: "Dispara notificaciones y cambia la gramática visual o esquina en tiempo real.",
    triggersLabel: "Disparadores",
    grammarLabel: "Estilo",
    positionLabel: "Posición",
    stageEmptyTitle: "Área de notificaciones vacía",
    stageEmptyHint: "Activa cualquier aviso superior para inspeccionar su animación y progreso.",
    copyCode: "Copiar código",
    copied: "Copiado ✓",
    copyAriaPrefix: "Copiar HTML y CSS para",
    dismissAria: "Cerrar notificación",
    hoverPauseHint: "Pasa el cursor para pausar la barra",
    activeCountLabel: "activas",
    triggers: {
      success: "Éxito",
      async: "Carga asíncrona → Hecho",
      warning: "Aviso",
      error: "Error + Reintentar",
      undo: "Acción Deshacer",
      clear: "Limpiar todo",
    },
    grammars: {
      glass: "Cristal líquido",
      minimal: "Minimal nítido",
      obsidian: "Obsidian Dev",
      brutal: "Neo-Brutalista",
    },
    positions: {
      "top-right": "Arriba derecha",
      "bottom-right": "Abajo derecha",
      "top-center": "Arriba centro",
    },
    messages: {
      successTitle: "Cambios publicados",
      successDesc: "Caché perimetral invalidada en 14 regiones en 180ms.",
      loadingTitle: "Desplegando build #482",
      loadingDesc: "Subiendo recursos y verificando salud...",
      doneTitle: "Despliegue activo",
      doneDesc: "El tráfico de producción migró a la versión #482.",
      warningTitle: "Cuota al 84%",
      warningDesc: "El límite de la API se reinicia en 12 minutos.",
      errorTitle: "Error al enviar webhook",
      errorDesc: "El endpoint devolvió HTTP 503 tras 3 intentos.",
      retryAction: "Reintentar",
      retryingTitle: "Reintentando webhook",
      retryingDesc: "Reenviando carga firmada a eu-central...",
      undoTitle: "Borrador archivado",
      undoDesc: "“Spec Q4” se ha movido a la papelera.",
      undoAction: "Deshacer",
      undoneTitle: "Borrador restaurado",
      undoneDesc: "“Spec Q4” volvió a tu carpeta activa.",
      seededSuccessTag: "OK",
      seededUndoTag: "UNDO",
    },
    gallery: {
      banners: {
        index: "01",
        title: "Banners de alerta semánticos",
        subtitle: "Avisos contextuales persistentes con iconos y cierre accesible.",
        restoreBtn: "Restaurar todo",
        allDismissed: "Todos los banners ocultos. Restáuralos para revisar el contraste.",
        items: {
          info: {
            title: "Mantenimiento programado",
            body: "La réplica de analítica de solo lectura se ejecuta el domingo de 02:00 a 02:15 UTC.",
          },
          success: {
            title: "Certificado TLS renovado",
            body: "Válido durante los próximos 90 días con rotación automática activada.",
          },
          warning: {
            title: "Límite de asientos cercano",
            body: "18 de 20 plazas están ocupadas. Amplía antes de invitar revisores externos.",
          },
          error: {
            title: "Webhook de facturación inaccesible",
            body: "Sincronización pausada hasta rotar la clave de firma en ajustes.",
          },
        },
      },
      badges: {
        index: "02",
        title: "Insignias de estado en vivo",
        subtitle: "Indicadores operativos con anillo pulsante y latencia tabular.",
        labels: {
          online: { label: "En línea", detail: "Regiones operativas", metric: "14ms" },
          syncing: { label: "Sincronizando", detail: "Replicando índice", metric: "42%" },
          degraded: { label: "Degradado", detail: "Cola elevada", metric: "248ms" },
          offline: { label: "Desconectado", detail: "Caché local activa", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "Tarjeta de estado vacío",
        subtitle: "Ruta de recuperación clara con ilustración geométrica y feedback en línea.",
        cardTitle: "Ningún preset coincide con el filtro",
        cardDesc: "Limpia las etiquetas o restaura el paquete inicial para continuar.",
        primaryCta: "Restaurar presets iniciales",
        restoringCta: "Restaurando...",
        restoredTitle: "Presets restaurados",
        restoredDesc: "6 tokens de temporización listos en tu biblioteca.",
        resetCta: "Reiniciar vista",
        secondaryCta: "Limpiar filtros",
      },
    },
    footerNote: "El código exportado se adapta automáticamente al estilo seleccionado y usa tokens.css.",
  },
  fr: {
    eyebrow: "KIT DE RETOURS UI",
    title: "Kit Toast & Retours UI",
    subtitle: "Piles toast avec quatre grammaires visuelles, barre de progression pausable au survol, actions Réessayer/Annuler, bannières, badges et état vide.",
    playgroundTitle: "Terrain de jeu Toast en direct",
    playgroundSubtitle: "Déclenchez les notifications et changez le style ou la position en temps réel.",
    triggersLabel: "Déclencheurs",
    grammarLabel: "Style",
    positionLabel: "Position",
    stageEmptyTitle: "La vue est vide",
    stageEmptyHint: "Déclenchez un toast ci-dessus pour observer l'entrée et le décompte.",
    copyCode: "Copier le code",
    copied: "Copié ✓",
    copyAriaPrefix: "Copier HTML et CSS pour",
    dismissAria: "Fermer la notification",
    hoverPauseHint: "Survolez pour mettre en pause",
    activeCountLabel: "actives",
    triggers: {
      success: "Succès",
      async: "Chargement → Terminé",
      warning: "Avertissement",
      error: "Erreur + Réessayer",
      undo: "Action Annuler",
      clear: "Tout effacer",
    },
    grammars: {
      glass: "Verre liquide",
      minimal: "Minimal net",
      obsidian: "Obsidian Dev",
      brutal: "Néo-Brutaliste",
    },
    positions: {
      "top-right": "Haut droite",
      "bottom-right": "Bas droite",
      "top-center": "Haut centre",
    },
    messages: {
      successTitle: "Modifications publiées",
      successDesc: "Cache edge invalidé dans 14 régions en 180 ms.",
      loadingTitle: "Déploiement du build #482",
      loadingDesc: "Envoi des ressources et contrôles en cours...",
      doneTitle: "Déploiement en ligne",
      doneDesc: "Le trafic bascule proprement vers la version #482.",
      warningTitle: "Quota utilisé à 84 %",
      warningDesc: "La limite API se réinitialise automatiquement dans 12 minutes.",
      errorTitle: "Échec du webhook",
      errorDesc: "L'endpoint distant a renvoyé HTTP 503 après 3 essais.",
      retryAction: "Réessayer",
      retryingTitle: "Nouvel essai webhook",
      retryingDesc: "Renvoi de la requête signée vers eu-central...",
      undoTitle: "Brouillon archivé",
      undoDesc: "« Spec Q4 » a été déplacé dans la corbeille.",
      undoAction: "Annuler",
      undoneTitle: "Brouillon restauré",
      undoneDesc: "« Spec Q4 » est de retour dans votre dossier.",
      seededSuccessTag: "OK",
      seededUndoTag: "UNDO",
    },
    gallery: {
      banners: {
        index: "01",
        title: "Bannières d'alerte sémantiques",
        subtitle: "Messages contextuels persistants avec icônes et fermeture clavier.",
        restoreBtn: "Tout restaurer",
        allDismissed: "Toutes les bannières sont fermées. Restaurez-les pour inspecter le contraste.",
        items: {
          info: {
            title: "Maintenance planifiée",
            body: "Réplication analytique en lecture seule dimanche de 02:00 à 02:15 UTC.",
          },
          success: {
            title: "Certificat TLS renouvelé",
            body: "Valide pour 90 jours avec rotation automatique activée.",
          },
          warning: {
            title: "Limite de sièges proche",
            body: "18 sièges sur 20 sont actifs. Mettez à niveau avant d'inviter des externes.",
          },
          error: {
            title: "Webhook facturation inaccessible",
            body: "Synchronisation suspendue jusqu'à rotation du secret de signature.",
          },
        },
      },
      badges: {
        index: "02",
        title: "Badges d'état en direct",
        subtitle: "Indicateurs opérationnels avec onde pulsante et latence tabulaire.",
        labels: {
          online: { label: "En ligne", detail: "Régions nominales", metric: "14ms" },
          syncing: { label: "Synchro", detail: "Réplication index", metric: "42%" },
          degraded: { label: "Dégradé", detail: "Latence élevée", metric: "248ms" },
          offline: { label: "Hors ligne", detail: "Cache secours actif", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "Carte d'état vide épurée",
        subtitle: "Action de récupération claire avec retour asynchrone intégré.",
        cardTitle: "Aucun préréglage ne correspond",
        cardDesc: "Effacez les filtres ou restaurez le pack initial pour continuer.",
        primaryCta: "Restaurer le pack initial",
        restoringCta: "Restauration...",
        restoredTitle: "Préréglages restaurés",
        restoredDesc: "6 jetons de temporisation sont prêts dans votre bibliothèque.",
        resetCta: "Réinitialiser",
        secondaryCta: "Effacer filtres",
      },
    },
    footerNote: "Le snippet CSS exporté s'adapte au style choisi et consomme tokens.css.",
  },
  de: {
    eyebrow: "FEEDBACK-KOMPONENTEN-KIT",
    title: "Toast- & Feedback-Kit",
    subtitle: "Toast-Stacks mit vier umschaltbaren Stilgrammatiken, pausierbarem Ablaufbalken, Retry/Undo-Aktionen, Inline-Bannern, Live-Badges und leerem Zustand.",
    playgroundTitle: "Interaktives Toast-Labor",
    playgroundSubtitle: "Lösen Sie Meldungen aus und wechseln Sie Stilgrammatik oder Position in Echtzeit.",
    triggersLabel: "Auslöser",
    grammarLabel: "Stil",
    positionLabel: "Position",
    stageEmptyTitle: "Anzeigebereich ist leer",
    stageEmptyHint: "Lösen Sie oben eine Meldung aus, um Einblendung und Fortschritt zu prüfen.",
    copyCode: "Code kopieren",
    copied: "Kopiert ✓",
    copyAriaPrefix: "HTML und CSS kopieren für",
    dismissAria: "Benachrichtigung schließen",
    hoverPauseHint: "Zum Pausieren Mauszeiger darüber halten",
    activeCountLabel: "aktiv",
    triggers: {
      success: "Erfolg",
      async: "Async Laden → Fertig",
      warning: "Warnung",
      error: "Fehler + Retry",
      undo: "Rückgängig",
      clear: "Alle leeren",
    },
    grammars: {
      glass: "Liquid Glass",
      minimal: "Crisp Minimal",
      obsidian: "Obsidian Dev",
      brutal: "Neo-Brutalist",
    },
    positions: {
      "top-right": "Oben rechts",
      "bottom-right": "Unten rechts",
      "top-center": "Oben mittig",
    },
    messages: {
      successTitle: "Änderungen veröffentlicht",
      successDesc: "Edge-Cache in 14 Regionen in 180 ms aktualisiert.",
      loadingTitle: "Build #482 wird bereitgestellt",
      loadingDesc: "Assets werden hochgeladen und geprüft...",
      doneTitle: "Deployment aktiv",
      doneDesc: "Produktivverkehr wurde sauber auf Release #482 umgestellt.",
      warningTitle: "Limit zu 84 % erreicht",
      warningDesc: "Das API-Kontingent wird in 12 Minuten zurückgesetzt.",
      errorTitle: "Webhook fehlgeschlagen",
      errorDesc: "Zielserver meldete HTTP 503 nach 3 Versuchen.",
      retryAction: "Erneut",
      retryingTitle: "Webhook wird wiederholt",
      retryingDesc: "Signierte Nutzlast wird erneut an eu-central gesendet...",
      undoTitle: "Entwurf archiviert",
      undoDesc: "„Q4-Spezifikation“ wurde in den Papierkorb verschoben.",
      undoAction: "Rückgängig",
      undoneTitle: "Entwurf wiederhergestellt",
      undoneDesc: "„Q4-Spezifikation“ liegt wieder im aktiven Ordner.",
      seededSuccessTag: "OK",
      seededUndoTag: "UNDO",
    },
    gallery: {
      banners: {
        index: "01",
        title: "Semantische Inline-Banner",
        subtitle: "Dauerhafte Hinweise mit Symbolen und Tastatur-Schließen.",
        restoreBtn: "Alle wiederherstellen",
        allDismissed: "Alle Banner ausgeblendet. Stellen Sie sie wieder her, um den Kontrast zu prüfen.",
        items: {
          info: {
            title: "Geplantes Wartungsfenster",
            body: "Schreibgeschützte Replikation läuft sonntags von 02:00 bis 02:15 UTC.",
          },
          success: {
            title: "TLS-Zertifikat erneuert",
            body: "90 Tage gültig mit aktivierter automatischer Rotation.",
          },
          warning: {
            title: "Sitzlimit fast erreicht",
            body: "18 von 20 Plätzen belegt. Erweitern Sie vor weiteren Einladungen.",
          },
          error: {
            title: "Abrechnungs-Webhook nicht erreichbar",
            body: "Synchronisation pausiert, bis das Signatur-Secret erneuert wird.",
          },
        },
      },
      badges: {
        index: "02",
        title: "Live-Puls-Status-Badges",
        subtitle: "Betriebsindikatoren mit Sonarring und tabellarischer Latenz.",
        labels: {
          online: { label: "Online", detail: "Alle Regionen stabil", metric: "14ms" },
          syncing: { label: "Sync", detail: "Index wird repliziert", metric: "42%" },
          degraded: { label: "Verzögert", detail: "Warteschlange erhöht", metric: "248ms" },
          offline: { label: "Offline", detail: "Fallback-Cache aktiv", metric: "--" },
        },
      },
      emptyState: {
        index: "03",
        title: "Klare Empty-State-Karte",
        subtitle: "Fokussierter Wiederherstellungsweg mit asynchroner Rückmeldung.",
        cardTitle: "Keine Presets passen zu diesem Filter",
        cardDesc: "Filter leeren oder Starter-Paket wiederherstellen, um weiterzuarbeiten.",
        primaryCta: "Starter-Presets laden",
        restoringCta: "Wird geladen...",
        restoredTitle: "Starter-Presets bereit",
        restoredDesc: "6 abgestimmte Timing-Tokens sind jetzt in Ihrer Bibliothek.",
        resetCta: "Vorschau zurücksetzen",
        secondaryCta: "Filter leeren",
      },
    },
    footerNote: "Kopiertes CSS passt sich dem gewählten Toast-Stil an und nutzt tokens.css.",
  },
};
