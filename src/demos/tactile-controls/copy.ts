import type { LocalizedRecord } from "@/i18n/config";

export interface TactileCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  controlsAria: string;
  labLabel: string;
  interactionsLabel: string;
  resetAll: string;
  resetDoneSr: string;
  copyCode: string;
  copied: string;
  copyAriaPrefix: string;
  controls: {
    asyncSubmit: {
      index: string;
      title: string;
      subtitle: string;
      spec: string;
      idle: string;
      pending: string;
      success: string;
      hint: string;
    };
    liquidGlass: {
      index: string;
      title: string;
      subtitle: string;
      spec: string;
      segments: [string, string, string];
      toggleA: string;
      toggleB: string;
      onLabel: string;
      offLabel: string;
    };
    copyMorph: {
      index: string;
      title: string;
      subtitle: string;
      spec: string;
      buttonIdle: string;
      buttonCopied: string;
      iconAria: string;
      hint: string;
    };
    pressHold: {
      index: string;
      title: string;
      subtitle: string;
      spec: string;
      idle: string;
      holding: string;
      confirmed: string;
      releasedEarly: string;
      rearm: string;
      hint: string;
    };
    keycap: {
      index: string;
      title: string;
      subtitle: string;
      spec: string;
      primary: string;
      secondary: string;
      pressesLabel: string;
      hint: string;
    };
    holoCta: {
      index: string;
      title: string;
      subtitle: string;
      spec: string;
      primary: string;
      secondary: string;
      clickedToast: string;
      hint: string;
    };
  };
  footerNote: string;
}

export const TACTILE_COPY: LocalizedRecord<TactileCopy> = {
  en: {
    eyebrow: "INTERACTIVE FEEDBACK KIT",
    title: "Tactile Micro-Controls",
    subtitle:
      "Six high-frequency stateful micro-controls built on archival chalk surfaces—pairing spring physics, zero-jump async morphs, mechanical keycap depth, and accessible press-and-hold safety.",
    controlsAria: "Tactile controls lab bar",
    labLabel: "Component Lab",
    interactionsLabel: "interactions",
    resetAll: "Reset All States",
    resetDoneSr: "All interactive control states have been reset",
    copyCode: "Copy Code",
    copied: "Copied ✓",
    copyAriaPrefix: "Copy HTML and CSS for",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "Async Submit Button",
        subtitle: "Smooth Idle → Spinning Wait → Success morph with fixed-min-width stability.",
        spec: "aria-busy · 2600ms auto-reset",
        idle: "Publish release",
        pending: "Publishing...",
        success: "Published ✓",
        hint: "Click to run a simulated 1.3s async commit",
      },
      liquidGlass: {
        index: "02",
        title: "Liquid Glass Segment & Spring Toggle",
        subtitle: "Viscous sliding capsule pill with overshoot curve paired with tactile switches.",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["Design", "Motion", "Code"],
        toggleA: "Specular rim",
        toggleB: "Haptic click",
        onLabel: "ON",
        offLabel: "OFF",
      },
      copyMorph: {
        index: "03",
        title: "One-Click Copy → Copied Morph",
        subtitle: "Clipboard token bar with icon scale morph and emerald confirmation ring.",
        spec: "2200ms morph revert",
        buttonIdle: "Copy token",
        buttonCopied: "Copied ✓",
        iconAria: "Copy token icon button",
        hint: "Click either the pill or compact icon button",
      },
      pressHold: {
        index: "04",
        title: "Press-and-Hold Destructive Confirm",
        subtitle: "Sweeping GPU fill bar prevents accidental deletes across pointer and keyboard.",
        spec: "Hold 1.1s · Space / Enter",
        idle: "Hold to purge cache",
        holding: "Keep holding...",
        confirmed: "Cache purged ✓",
        releasedEarly: "Released early — hold to confirm",
        rearm: "Re-arm button",
        hint: "Press & hold mouse, touch, Space, or Enter for 1.1s",
      },
      keycap: {
        index: "05",
        title: "Swiss Neo-Brutalist Hard-Press Keycap",
        subtitle: "2px ink frame and 4px solid offset shadow snapping down cleanly on press.",
        spec: "+2px mechanical travel · 80ms",
        primary: "Run Deploy",
        secondary: "Inspect Log",
        pressesLabel: "presses",
        hint: "Click or tap repeatedly to feel the 2px snap travel",
      },
      holoCta: {
        index: "06",
        title: "Holographic Sheen Primary CTA",
        subtitle: "Cursor-aware iridescent light sweep with directional arrow glide on hover.",
        spec: "680ms sweep · +4px arrow",
        primary: "Explore specification",
        secondary: "Start building",
        clickedToast: "Launched ✓",
        hint: "Move pointer across either button to track the sheen",
      },
    },
    footerNote: "All six micro-controls reference tokens.css custom properties with standalone fallbacks.",
  },
  "zh-CN": {
    eyebrow: "微交互反馈组件套件",
    title: "触控微交互控件集",
    subtitle: "六款高频状态化微控件，以档案粉白为底，结合弹簧物理、零抖动异步变形、机械键帽行程以及无障碍长按防误触确认。",
    controlsAria: "触控微交互实验栏",
    labLabel: "控件实验台",
    interactionsLabel: "次交互",
    resetAll: "重置全部状态",
    resetDoneSr: "已重置所有交互控件状态",
    copyCode: "复制代码",
    copied: "已复制 ✓",
    copyAriaPrefix: "复制 HTML 与 CSS：",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "异步提交变形按钮",
        subtitle: "在待机 → 旋转等待 → 成功确认间平滑变形，固定最小宽度避免抖动。",
        spec: "aria-busy · 2600ms 自动复原",
        idle: "发布版本",
        pending: "发布中...",
        success: "已发布 ✓",
        hint: "点击体验 1.3 秒模拟异步提交流程",
      },
      liquidGlass: {
        index: "02",
        title: "液态玻璃分段器与弹簧开关",
        subtitle: "带弹性过冲曲线的粘性滑动胶囊与高质感拨动开关。",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["设计", "动效", "代码"],
        toggleA: "镜面高光",
        toggleB: "触感反馈",
        onLabel: "开",
        offLabel: "关",
      },
      copyMorph: {
        index: "03",
        title: "一键复制 → 已复制变形按钮",
        subtitle: "令牌代码条搭配图标缩放变形与祖母绿确认描边。",
        spec: "2200ms 自动还原",
        buttonIdle: "复制令牌",
        buttonCopied: "已复制 ✓",
        iconAria: "复制令牌图标按钮",
        hint: "点击主按钮或右侧图标按钮均可复制",
      },
      pressHold: {
        index: "04",
        title: "长按破坏性确认按钮",
        subtitle: "GPU 缩放进度条防止误删，同时兼容鼠标、触屏与键盘长按。",
        spec: "长按 1.1s · 空格 / 回车",
        idle: "长按清空缓存",
        holding: "请继续按住...",
        confirmed: "缓存已清空 ✓",
        releasedEarly: "松开过早，请按住以确认",
        rearm: "重新武装按钮",
        hint: "按住鼠标、触摸屏、Space 或 Enter 键 1.1 秒",
      },
      keycap: {
        index: "05",
        title: "瑞士新粗野机械键帽按钮",
        subtitle: "2px 墨黑描边与 4px 硬投影，按下瞬间产生 +2px 机械下陷行程。",
        spec: "+2px 机械行程 · 80ms",
        primary: "执行部署",
        secondary: "查看日志",
        pressesLabel: "次按压",
        hint: "连续点击感受干脆利落的 2px 键帽按压",
      },
      holoCta: {
        index: "06",
        title: "全息扫光主操作按钮",
        subtitle: "随光标流动的柔和彩虹高光扫过，配合箭头 +4px 导向滑移。",
        spec: "680ms 扫光 · +4px 箭头",
        primary: "浏览规范文档",
        secondary: "立即开始",
        clickedToast: "已触发 ✓",
        hint: "在按钮表面移动指针体验光标折射高光",
      },
    },
    footerNote: "六款微交互控件均引用 tokens.css 变量，并自带独立运行回退值。",
  },
  "zh-TW": {
    eyebrow: "微互動回饋元件套件",
    title: "觸控微互動控制集",
    subtitle: "六款高頻狀態化微控制，以檔案粉白為底，結合彈簧物理、零抖動非同步變形、機械鍵帽行程以及無障礙長按防誤觸確認。",
    controlsAria: "觸控微互動實驗列",
    labLabel: "控制實驗台",
    interactionsLabel: "次互動",
    resetAll: "重設全部狀態",
    resetDoneSr: "已重設所有互動控制狀態",
    copyCode: "複製程式碼",
    copied: "已複製 ✓",
    copyAriaPrefix: "複製 HTML 與 CSS：",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "非同步送出變形按鈕",
        subtitle: "在待機 → 旋轉等待 → 成功確認間平滑變形，固定最小寬度避免抖動。",
        spec: "aria-busy · 2600ms 自動復原",
        idle: "發佈版本",
        pending: "發佈中...",
        success: "已發佈 ✓",
        hint: "點擊體驗 1.3 秒模擬非同步送出流程",
      },
      liquidGlass: {
        index: "02",
        title: "液態玻璃分段器與彈簧開關",
        subtitle: "帶彈性過衝曲線的黏性滑動膠囊與高質感撥動開關。",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["設計", "動效", "程式"],
        toggleA: "鏡面高光",
        toggleB: "觸感回饋",
        onLabel: "開",
        offLabel: "關",
      },
      copyMorph: {
        index: "03",
        title: "一鍵複製 → 已複製變形按鈕",
        subtitle: "令牌程式碼列搭配圖示縮放變形與祖母綠確認描邊。",
        spec: "2200ms 自動還原",
        buttonIdle: "複製令牌",
        buttonCopied: "已複製 ✓",
        iconAria: "複製令牌圖示按鈕",
        hint: "點擊主按鈕或右側圖示按鈕皆可複製",
      },
      pressHold: {
        index: "04",
        title: "長按破壞性確認按鈕",
        subtitle: "GPU 縮放進度條防止誤刪，同時相容滑鼠、觸控與鍵盤長按。",
        spec: "長按 1.1s · 空白鍵 / Enter",
        idle: "長按清除快取",
        holding: "請繼續按住...",
        confirmed: "快取已清除 ✓",
        releasedEarly: "放開過早，請按住以確認",
        rearm: "重新武裝按鈕",
        hint: "按住滑鼠、觸控螢幕、Space 或 Enter 鍵 1.1 秒",
      },
      keycap: {
        index: "05",
        title: "瑞士新粗野機械鍵帽按鈕",
        subtitle: "2px 墨黑描邊與 4px 硬投影，按下瞬間產生 +2px 機械下陷行程。",
        spec: "+2px 機械行程 · 80ms",
        primary: "執行部署",
        secondary: "檢視日誌",
        pressesLabel: "次按壓",
        hint: "連續點擊感受乾脆俐落的 2px 鍵帽按壓",
      },
      holoCta: {
        index: "06",
        title: "全息掃光主操作按鈕",
        subtitle: "隨游標流動的柔和虹光掃過，搭配箭頭 +4px 導向滑移。",
        spec: "680ms 掃光 · +4px 箭頭",
        primary: "瀏覽規範文件",
        secondary: "立即開始",
        clickedToast: "已觸發 ✓",
        hint: "在按鈕表面移動指標體驗游標折射高光",
      },
    },
    footerNote: "六款微互動控制皆引用 tokens.css 變數，並自帶獨立執行回退值。",
  },
  ja: {
    eyebrow: "インタラクティブ・フィードバック",
    title: "タクタイル・マイクロコントロール",
    subtitle: "アーカイブチョーク基調にスプリング物理、非同期モーフ、機械式キーキャップ、長押し破壊確認を収めた6つの状態遷移コントロール。",
    controlsAria: "タクタイル操作バー",
    labLabel: "ラボ制御",
    interactionsLabel: "回操作",
    resetAll: "すべてリセット",
    resetDoneSr: "すべてのコントロール状態をリセットしました",
    copyCode: "コードコピー",
    copied: "コピー済 ✓",
    copyAriaPrefix: "HTML/CSSをコピー：",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "非同期送信ボタン",
        subtitle: "待機 → 回転処理 → 成功 ✓ へ最小幅を固定したまま滑らかに遷移。",
        spec: "aria-busy · 2600ms 自動復帰",
        idle: "リリースを公開",
        pending: "公開中...",
        success: "公開完了 ✓",
        hint: "クリックで1.3秒の疑似非同期コミットを実行",
      },
      liquidGlass: {
        index: "02",
        title: "リキッドグラス切替＆トグル",
        subtitle: "オーバーシュート付きの粘性スライドピルとスプリングスイッチ。",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["設計", "動き", "コード"],
        toggleA: "鏡面リム",
        toggleB: "触覚クリック",
        onLabel: "ON",
        offLabel: "OFF",
      },
      copyMorph: {
        index: "03",
        title: "ワンクリックコピー変形ボタン",
        subtitle: "トークン表示欄とアイコン縮小拡大モーフ＋エメラルド枠線。",
        spec: "2200ms 復帰",
        buttonIdle: "コピー",
        buttonCopied: "コピー済 ✓",
        iconAria: "トークンをコピー",
        hint: "ピルボタンまたは右のアイコンからコピー",
      },
      pressHold: {
        index: "04",
        title: "長押し破壊確認ボタン",
        subtitle: "誤操作を防ぐ進行バー。ポインタとキーボード長押しに両対応。",
        spec: "1.1s 長押し · Space / Enter",
        idle: "長押しでキャッシュ消去",
        holding: "そのまま押し続ける...",
        confirmed: "消去完了 ✓",
        releasedEarly: "離すのが早すぎます",
        rearm: "ボタンを復帰",
        hint: "マウス・タッチ・Space・Enterを1.1秒長押し",
      },
      keycap: {
        index: "05",
        title: "スイス・ネオブルータルキーキャップ",
        subtitle: "2pxインク枠と4pxオフセット影が押下時に+2px沈み込む感触。",
        spec: "+2px 押下量 · 80ms",
        primary: "デプロイ実行",
        secondary: "ログ確認",
        pressesLabel: "回押下",
        hint: "連打して2pxのメカニカルな打鍵感を体感",
      },
      holoCta: {
        index: "06",
        title: "ホログラフィック光沢CTA",
        subtitle: "カーソル追従の虹色シマーと矢印+4pxのグライド演出。",
        spec: "680ms スイープ · +4px 矢印",
        primary: "仕様を見る",
        secondary: "今すぐ開始",
        clickedToast: "起動済 ✓",
        hint: "ポインタをボタン上で動かして光沢を確認",
      },
    },
    footerNote: "全6種のコントロールはtokens.cssのカスタムプロパティと安全なフォールバックを使用。",
  },
  ko: {
    eyebrow: "인터랙티브 피드백 키트",
    title: "택타일 마이크로 컨트롤",
    subtitle: "아카이벌 초크 캔버스 위에 스프링 물리, 비동기 모핑, 기계식 키캡, 길게 누르기 안전 확인을 담은 6종의 상태형 컨트롤입니다.",
    controlsAria: "택타일 컨트롤 실험 바",
    labLabel: "실험실",
    interactionsLabel: "회 상호작용",
    resetAll: "전체 초기화",
    resetDoneSr: "모든 컨트롤 상태가 초기화되었습니다",
    copyCode: "코드 복사",
    copied: "복사됨 ✓",
    copyAriaPrefix: "HTML 및 CSS 복사:",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "비동기 제출 버튼",
        subtitle: "대기 → 스피너 → 성공 ✓ 전환 시 최소 너비를 유지해 흔들림이 없습니다.",
        spec: "aria-busy · 2600ms 자동 복귀",
        idle: "릴리스 게시",
        pending: "게시 중...",
        success: "게시 완료 ✓",
        hint: "클릭하여 1.3초 비동기 커밋 시뮬레이션",
      },
      liquidGlass: {
        index: "02",
        title: "리퀴드 글래스 세그먼트 & 토글",
        subtitle: "오버슈트 곡선의 점성 슬라이딩 캡슐과 스프링 스위치 조합.",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["디자인", "모션", "코드"],
        toggleA: "스페큘러 림",
        toggleB: "촉각 클릭",
        onLabel: "켜짐",
        offLabel: "꺼짐",
      },
      copyMorph: {
        index: "03",
        title: "원클릭 복사 → 완료 모핑 버튼",
        subtitle: "토큰 라인과 아이콘 스케일 모핑, 에메랄드 확인 링.",
        spec: "2200ms 복원",
        buttonIdle: "토큰 복사",
        buttonCopied: "복사됨 ✓",
        iconAria: "토큰 복사 아이콘 버튼",
        hint: "버튼 또는 오른쪽 아이콘을 클릭하세요",
      },
      pressHold: {
        index: "04",
        title: "길게 누르기 파괴적 확인 버튼",
        subtitle: "실수 삭제를 막는 GPU 채우기 바. 마우스·터치·키보드 지원.",
        spec: "1.1s 유지 · Space / Enter",
        idle: "길게 눌러 캐시 삭제",
        holding: "계속 누르세요...",
        confirmed: "캐시 삭제됨 ✓",
        releasedEarly: "너무 일찍 놓았습니다",
        rearm: "다시 활성화",
        hint: "마우스, 터치, Space 또는 Enter를 1.1초 유지",
      },
      keycap: {
        index: "05",
        title: "스위스 네오 브루탈리스트 키캡",
        subtitle: "2px 잉크 테두리와 4px 그림자가 누를 때 +2px 깊이로 눌립니다.",
        spec: "+2px 기계식 눌림 · 80ms",
        primary: "배포 실행",
        secondary: "로그 보기",
        pressesLabel: "회 클릭",
        hint: "반복 클릭해 2px 키캡 눌림감을 느껴보세요",
      },
      holoCta: {
        index: "06",
        title: "홀로그래픽 광택 프라이머리 CTA",
        subtitle: "커서를 따라 흐르는 광택과 화살표 +4px 글라이드.",
        spec: "680ms 스윕 · +4px 화살표",
        primary: "명세 살펴보기",
        secondary: "시작하기",
        clickedToast: "실행됨 ✓",
        hint: "버튼 위로 포인터를 움직여 빛의 각도를 확인하세요",
      },
    },
    footerNote: "모든 컨트롤은 tokens.css 변수를 사용하며 단독 폴백 값을 포함합니다.",
  },
  es: {
    eyebrow: "KIT DE FEEDBACK TÁCTIL",
    title: "Controles Táctiles UI",
    subtitle: "Seis microcontroles con estado sobre fondo tiza archival: física elástica, transiciones asíncronas, teclas mecánicas y confirmación al mantener pulsado.",
    controlsAria: "Barra de laboratorio de controles táctiles",
    labLabel: "Laboratorio",
    interactionsLabel: "interacciones",
    resetAll: "Reiniciar todo",
    resetDoneSr: "Se han reiniciado todos los controles interactivos",
    copyCode: "Copiar código",
    copied: "Copiado ✓",
    copyAriaPrefix: "Copiar HTML y CSS para",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "Botón de envío asíncrono",
        subtitle: "Transición fluida Reposo → Espera → Éxito sin cambiar de ancho.",
        spec: "aria-busy · 2600ms auto-reinicio",
        idle: "Publicar versión",
        pending: "Publicando...",
        success: "Publicado ✓",
        hint: "Pulsa para simular un envío asíncrono de 1.3s",
      },
      liquidGlass: {
        index: "02",
        title: "Segmento Liquid Glass y Toggle",
        subtitle: "Píldora deslizante viscosa con rebote suave e interruptores táctiles.",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["Diseño", "Motion", "Código"],
        toggleA: "Borde especular",
        toggleB: "Clic háptico",
        onLabel: "ON",
        offLabel: "OFF",
      },
      copyMorph: {
        index: "03",
        title: "Botón Copiar → Copiado ✓",
        subtitle: "Token en monoespaciado con transformación de icono y borde esmeralda.",
        spec: "2200ms restauración",
        buttonIdle: "Copiar token",
        buttonCopied: "Copiado ✓",
        iconAria: "Copiar token con icono",
        hint: "Pulsa el botón o el icono compacto",
      },
      pressHold: {
        index: "04",
        title: "Confirmación al mantener pulsado",
        subtitle: "Barra de progreso GPU que evita borrados accidentales con ratón o teclado.",
        spec: "Mantener 1.1s · Espacio / Enter",
        idle: "Mantén para purgar",
        holding: "Sigue manteniendo...",
        confirmed: "Caché purgada ✓",
        releasedEarly: "Soltado antes de tiempo",
        rearm: "Reactivar botón",
        hint: "Mantén clic, toque, Espacio o Enter durante 1.1s",
      },
      keycap: {
        index: "05",
        title: "Tecla mecánica Neo-Brutalista",
        subtitle: "Borde de 2px y sombra dura de 4px que baja +2px al presionar.",
        spec: "+2px recorrido · 80ms",
        primary: "Desplegar",
        secondary: "Ver registro",
        pressesLabel: "pulsaciones",
        hint: "Pulsa repetidamente para probar el recorrido de 2px",
      },
      holoCta: {
        index: "06",
        title: "CTA primario con brillo holográfico",
        subtitle: "Destello iridiscente guiado por el cursor con flecha deslizante.",
        spec: "680ms barrido · +4px flecha",
        primary: "Explorar especificación",
        secondary: "Empezar ahora",
        clickedToast: "Iniciado ✓",
        hint: "Mueve el puntero sobre el botón para seguir el reflejo",
      },
    },
    footerNote: "Los seis controles consumen tokens.css con respaldos independientes.",
  },
  fr: {
    eyebrow: "KIT DE FEEDBACK TACTILE",
    title: "Micro-Contrôles Tactiles",
    subtitle: "Six micro-contrôles à états sur toile craie archivistique : physique à ressort, transitions asynchrones, touches mécaniques et appui long sécurisé.",
    controlsAria: "Barre du laboratoire tactile",
    labLabel: "Laboratoire",
    interactionsLabel: "interactions",
    resetAll: "Tout réinitialiser",
    resetDoneSr: "Tous les états des contrôles ont été réinitialisés",
    copyCode: "Copier le code",
    copied: "Copié ✓",
    copyAriaPrefix: "Copier HTML et CSS pour",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "Bouton d'envoi asynchrone",
        subtitle: "Transition fluide Repos → Attente → Succès à largeur stable.",
        spec: "aria-busy · 2600ms auto-retour",
        idle: "Publier la version",
        pending: "Publication...",
        success: "Publié ✓",
        hint: "Cliquez pour simuler un envoi asynchrone de 1,3 s",
      },
      liquidGlass: {
        index: "02",
        title: "Segment verre liquide et toggle",
        subtitle: "Capsule glissante visqueuse à léger rebond et interrupteurs réactifs.",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["Design", "Motion", "Code"],
        toggleA: "Bord spéculaire",
        toggleB: "Clic haptique",
        onLabel: "ON",
        offLabel: "OFF",
      },
      copyMorph: {
        index: "03",
        title: "Bouton Copier → Copié ✓",
        subtitle: "Barre de jeton avec métamorphose d'icône et halo émeraude.",
        spec: "2200ms retour",
        buttonIdle: "Copier le jeton",
        buttonCopied: "Copié ✓",
        iconAria: "Bouton icône de copie",
        hint: "Cliquez sur le bouton ou l'icône à droite",
      },
      pressHold: {
        index: "04",
        title: "Confirmation destructive par appui long",
        subtitle: "Barre de remplissage GPU évitant les suppressions accidentelles.",
        spec: "Maintenir 1,1s · Espace / Entrée",
        idle: "Maintenir pour vider",
        holding: "Continuez à maintenir...",
        confirmed: "Cache vidé ✓",
        releasedEarly: "Relâché trop tôt",
        rearm: "Réarmer le bouton",
        hint: "Maintenez clic, doigt, Espace ou Entrée 1,1 s",
      },
      keycap: {
        index: "05",
        title: "Touche mécanique néo-brutaliste",
        subtitle: "Bordure 2px et ombre franche 4px s'enfonçant de +2px au clic.",
        spec: "+2px course · 80ms",
        primary: "Déployer",
        secondary: "Voir les logs",
        pressesLabel: "pressions",
        hint: "Cliquez plusieurs fois pour sentir l'enfoncement net",
      },
      holoCta: {
        index: "06",
        title: "CTA primaire à reflet holographique",
        subtitle: "Reflet irisé suivant le curseur et glissement de flèche +4px.",
        spec: "680ms balayage · +4px flèche",
        primary: "Lire la spécification",
        secondary: "Commencer",
        clickedToast: "Lancé ✓",
        hint: "Survolez le bouton pour orienter le reflet lumineux",
      },
    },
    footerNote: "Les six contrôles utilisent les variables tokens.css avec replis autonomes.",
  },
  de: {
    eyebrow: "TAKTILES FEEDBACK-KIT",
    title: "Taktile Mikro-Controls",
    subtitle: "Sechs zustandsbehaftete Mikro-Controls auf Kreide-Grund: Federphysik, Async-Morph, mechanische Keycaps und sichere Press-and-Hold-Bestätigung.",
    controlsAria: "Steuerleiste für Taktile Controls",
    labLabel: "Labor",
    interactionsLabel: "Interaktionen",
    resetAll: "Alle zurücksetzen",
    resetDoneSr: "Alle Steuerungszustände wurden zurückgesetzt",
    copyCode: "Code kopieren",
    copied: "Kopiert ✓",
    copyAriaPrefix: "HTML und CSS kopieren für",
    controls: {
      asyncSubmit: {
        index: "01",
        title: "Async-Submit-Button",
        subtitle: "Sanfter Wechsel Ruhe → Laden → Erfolg ohne Breitensprünge.",
        spec: "aria-busy · 2600ms Auto-Reset",
        idle: "Release senden",
        pending: "Wird gesendet...",
        success: "Gesendet ✓",
        hint: "Klicken für simulierten 1,3-Sek.-Async-Commit",
      },
      liquidGlass: {
        index: "02",
        title: "Liquid-Glass-Segment & Toggle",
        subtitle: "Viskose Gleitpille mit Federkurve kombiniert mit taktilen Schaltern.",
        spec: "cubic-bezier(0.34, 1.38, 0.64, 1)",
        segments: ["Design", "Motion", "Code"],
        toggleA: "Lichtkante",
        toggleB: "Haptik-Klick",
        onLabel: "EIN",
        offLabel: "AUS",
      },
      copyMorph: {
        index: "03",
        title: "One-Click-Copy → Kopiert ✓",
        subtitle: "Token-Zeile mit Icon-Morph und smaragdgrünem Bestätigungsrand.",
        spec: "2200ms Rückkehr",
        buttonIdle: "Token kopieren",
        buttonCopied: "Kopiert ✓",
        iconAria: "Token-Kopier-Icon",
        hint: "Klicken Sie auf die Pille oder das kompakte Icon",
      },
      pressHold: {
        index: "04",
        title: "Press-and-Hold-Bestätigung",
        subtitle: "GPU-Füllbalken schützt vor versehentlichem Löschen per Maus & Tastatur.",
        spec: "1,1s halten · Leertaste / Enter",
        idle: "Halten zum Leeren",
        holding: "Weiter gedrückt halten...",
        confirmed: "Cache geleert ✓",
        releasedEarly: "Zu früh losgelassen",
        rearm: "Neu aktivieren",
        hint: "Maus, Touch, Leertaste oder Enter 1,1 s halten",
      },
      keycap: {
        index: "05",
        title: "Schweizer Neo-Brutalist-Keycap",
        subtitle: "2px-Rahmen und 4px-Schatten mit +2px mechanischem Druckpunkt.",
        spec: "+2px Tastenhub · 80ms",
        primary: "Deploy starten",
        secondary: "Log öffnen",
        pressesLabel: "Klicks",
        hint: "Mehrfach tippen, um den 2px-Snap zu spüren",
      },
      holoCta: {
        index: "06",
        title: "Holografischer Primär-CTA",
        subtitle: "Cursor-geführter Schimmer mit +4px-Pfeilbewegung beim Hover.",
        spec: "680ms Sweep · +4px Pfeil",
        primary: "Spezifikation lesen",
        secondary: "Jetzt starten",
        clickedToast: "Gestartet ✓",
        hint: "Maus über den Button führen, um den Glanz zu lenken",
      },
    },
    footerNote: "Alle sechs Controls nutzen tokens.css mit eigenständigen Fallback-Werten.",
  },
};
