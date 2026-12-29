---
name: tactile-bento-ui
description: >-
  Solid Warm-Stone Tactile Bento, Semantic Dark-Slab Focal Hierarchy & High Data-Ink
  Monochrome Micro-Visualization UI/UX Skill (v1.0.0) for building studio-grade web
  applications, dashboards, media tools, and custom Mini-Apps (zero photo-blur background).
  Combines 4-tier solid luminance stepping, 1-2 semantic Dark Charcoal Instrument Slabs per
  view, 1.5-second human brief strips, subtraction card headers with sunken sliding segmented
  controls, concentric corner-radius Bento geometry, 6 pure-SVG monochrome micro-charts,
  inline micro-actions with 28px floating stepper drawers, bilingual Latin + Traditional
  Chinese tabular typography, Light/Dark polarity + 5 studio palettes, and a zero-dependency
  CLI quality auditor (scripts/tactile_bento_audit.mjs).
license: MIT
metadata:
  version: "1.0.0"
  author: "Subtleinno"
---

# Tactile Bento UI Design System (`tactile-bento-ui` v1.0.0)

`tactile-bento-ui` 是一套專為高工藝桌面級網頁應用（Studio OS、媒體工具、企業工作台與 AI 自動生成 Custom Mini-Apps）而設的**固態空間 Bento 與功能驅動視覺階層技能**。它不依賴模糊相片背景或花巧霓虹漸層，而是以**物理石材亮度階梯、語義化深炭黑主角／儀器卡（Dark Charcoal Slab）、減法卡頭、單色微圖表與無表單牆抽屜動線**，令 AI 建構的每一個畫面都具備如 Braun、Teenage Engineering 與頂尖設計工作室軟件般的冷靜觸感。

> **與外框技能的分工邊界**：
> - **獨立全新應用模式（`shellMode: "standalone"`）**：直接啟用本技能隨附的完整雕塑級外框（懸浮圓角標題頂欄 `.tb-head` 微疊於主舞台面板 `.tb-panel` 領口之上、左側懸浮深色工具軌 `.tb-rail` 配白色圓盤指示器、底部懸浮主導覽膠囊 `.tb-dock` 配獨立 `+` 快速建立掣）。
> - **嵌入既有系統主畫布模式（`shellMode: "embedded"`，如嵌入 `spatial-islands-ui` 外框內）**：外層導覽交由宿主系統負責，主畫布舞台內的所有 Bento 網格、卡片表面、深炭黑焦點卡、微圖表、細線清單與詳情抽屜 100% 遵循本技能規範。

---

## 一、按需載入路由表（Progressive Disclosure Router）

動工前請只載入當前任務所需的最小參考檔案：

| 當前設計或前端開發任務 | 必讀檔案組合 |
| --- | --- |
| **1. 規劃新 App 資訊架構、決定每頁哪張卡用深炭黑 `.tb-slab` 與 Bento 排版** | 本文件（八大定律）＋ `references/01-surface-roles-and-bento-archetypes.md` |
| **2. 掛載固態暖石 Token、亮／暗極性反轉、5 套低飽和色盤與卡片／外框樣式** | `assets/tactile-tokens.css` ＋ `assets/tactile-bento.css` |
| **3. 實作 6 款純 SVG 單色微圖表、無框細線表、行內微操作或 `28px` 步進抽屜** | `references/02-monochrome-micro-charts-and-drawers.md` |
| **4. 撰寫「一句真人現況短句」、雙語等寬數字排版、獨立外框或嵌入模式切換** | `references/03-studio-copy-bilingual-type-and-shell-modes.md` |
| **5. 交付前執行靜態品質審計與瀏覽器實機視覺驗收** | `scripts/tactile_bento_audit.mjs` |

---

## 二、八大功能驅動視覺定律（The 8 Functional-Visual Laws）

### 定律 1：四級固態表面角色 —— 深炭黑卡（Dark Slab）是「功能主角」，絕非隨機裝飾
放棄滿屏 `1px` 深灰線畫方格，亦不使用模糊相片背景。在恆定暖石色溫下以 `3%–4%` 感知亮度階梯區分層次，並嚴格按**資訊職責**分配四種卡片表面：
1. **深炭黑主角／儀器卡（`.tb-slab` · 每屏嚴格限 `1–2` 張）**：啞光炭黑漸層（`in oklab` `#4B4B4E → #2A2A2D`）配純白字與 `1px` 微頂光。**只有符合以下 4 種語義角色之一的卡片才可成為 `.tb-slab`**：
   - **此刻舞台主角（Active Hero Artifact）**：正在播放／打磨的核心作品、即時預覽舞台；
   - **可操作硬件儀器（Tactile Control Instrument）**：計時器錶盤、調音／升降調推桿、即時規則開關台；
   - **臨界注意項（Critical Attention Outlier）**：同排多張同類卡中，唯一快將用盡、即將到期或需優先處理的一張（如 4 張配額卡中唯一剩餘 `< 10%` 的一張自動反轉為 `.tb-slab`）；
   - **全頁唯一北極星總指標（North-Star KPI）**：整頁最核心的第一個結算總數。
   - *鐵律*：每頁 `0` 張 `.tb-slab` 會令畫面平淡無重心；超過 `2` 張則焦點互相抵消。
2. **高亮度主內容卡（`.tb-card`）**：暖白陶瓷面（`#FAF9F7`），頂緣帶 `inset 0 1px 0` 白色鏡面高光及雙層暖色接觸／漫射陰影，承載主要圖表、隊列與內容。
3. **退後次級卡（`.tb-card--muted`）**：淺暖石面（`#ECEBE7`），零浮起陰影，供次要對照指標或看板背景列主動退後。
4. **內凹操作槽（`.tb-well`）**：微內陰影凹槽（`#E3E2DD`），專供分段切換軌道、輸入框與抽屜頂部摘要槽使用；**嚴禁在 `.tb-card` 內再套一層帶邊框與陰影的 `.tb-card`（零 Box-in-Box）**。

### 定律 2：1.5 秒全局起手式 ——「一句真人現況短句 ＋ 無框細線二級分頁」
每個主頁進入 Bento 網格前，頂部必須包含：
- **左方一句平實真人現況匯報（`.tb-brief`）**：用自然平實口吻交代此刻狀態與關鍵數字（例如：「晚上好，302 號包廂已連線。候播隊列共 8 首歌曲，預計可唱 34 分鐘。」），**嚴禁寫成全大寫口號或教學說明書段落**；
- **右方 1–2 個頁面級主動作膠囊（`.tb-btn-primary` / `.tb-btn-ghost`）**；
- **緊接下方一條無方框細線二級分頁列（`.tb-subnav`）**：純文字配當前分頁黑字底線與全寬 `1px` 極淡橫線。

### 定律 3：減法卡頭與「原位分段折疊術」（省走一半冗餘卡片）
每張卡頂部 `.tb-chead` 嚴格遵守：
- **左上角只放兩行**：「`17px` 半粗體標題」＋「`13.5px–14px` 淺灰單行副標（**直接把該卡總數、單位或時間範圍寫進副標**，例如 `本週累計 17.4 小時` 或 `共 8 位成員 · 零人霸麥`）」——省去額外做一張總數卡；
- **右上角最多只准放 1 個互動控件**：一條內凹滑動分段膠囊（`.tb-seg`，如 `按歌手 | 按時段`，原位切換視角以減少一半卡片）或一粒 `34×34px` 圓形圖示動作掣（`.tb-icon-btn`，如 `↗`、`+`）。**嚴禁在卡頭堆砌多個彩色標籤或 `CHAPTER 01` 字眼**。

### 定律 4：12 欄不對稱 Bento 幾何與同心圓角數學
- **拒絕等大方格牆**：每個頁面使用 12 欄 Bento 網格（`.tb-bento`），每排跨度總和必須剛好等於 `12`（零空洞），且同頁必須至少包含**兩種不同闊度比例**（如頂排 `4+4+4` 或 `3+3+3+3` 緊湊指標 → 中排 `7+5` 或 `4+3+5` 主舞台配儀器卡 → 底排 `12` 全寬細線表或 `4+4+4` 專題微圖表）。
- **同心圓角公式（Concentric Radius）**：外卡圓角 `--tb-radius: 24px`、卡片間距 `16px`、內距 `20px` 時，卡內凹槽（`.tb-well`）與內嵌媒體圓角自動收斂為 `calc(var(--tb-radius) - 10px)`（`14px`），按鈕與輸入框為 `12px` 或 `999px` 膠囊，弧線平行順眼。

### 定律 5：Tufte 高數據墨水比 —— 6 款單色微圖表取代文字牆
凡涉及比例、分佈、進度、旋律／趨勢或階段，一律轉為零格線雜訊的單色幾何圖形（詳見 `references/02`）：
1. **棒棒糖細桿圖（Lollipop Stems）**配深黑懸浮數值小膠囊；
2. **粗圓頭單色進度圓環（Progress Rings）**中央只擺單一核心百分比；
3. **串聯階段膠囊（Connected Flow Capsules）**橫向串起前後狀態與數量；
4. **實線主曲線 ＋ 虛線基準對照雙線圖（Dual Solid + Dotted Spline）**配深色懸浮提示卡；
5. **五階水墨灰度圓環圖（Monochrome Stepped Donut）**配右側對齊排行明細；
6. **點陣矩陣／音域／地圖分佈（Dot-Matrix Grid）**配即時選中詳情欄。

### 定律 6：行內單步微操作 ＋ 離邊 `28px` 步進詳情抽屜（零滿屏 CRUD 表單）
- **清單不畫垂直格線**：表格（`.tb-table`）全部收進單一乾淨大卡內，只留極淡水平細線（`inset 0 1px 0`）與 `12px` 圓角懸浮高亮列；
- **高頻微操作直接嵌在行尾或卡底**：如一鍵升降半音 `- / +`、頂置 `↑`、標記完成膠囊；
- **深層編輯一律滑出離邊懸浮抽屜（`.tb-drawer`）**：離視窗上／右／下緣 `10px`、圓角 `28px`，頂部放 `.tb-well` 核心摘要槽，緊接**橫向圓點階段步進條（`01 ✓ ━ 02 ✓ ━ 03 ◉ ━ 04 ○`）**，下方為無框左右對齊鍵值設定列與單一全寬實心近黑主按鈕；阻斷式新建／搜尋則使用原生 `<dialog>`（`showModal()` + `overscroll-behavior: contain`）。

### 定律 7：95% 無彩色暖石水墨 ＋ `< 2%` 高語義微信號
- 介面與圖表 95% 保持無彩色暖石白與炭黑水墨階梯，令任何嵌入其中的相片、影片封面或品牌作品都成為最乾淨的視覺焦點；
- 語義色（琥珀黃 `--tb-warn`、磚紅 `--tb-bad`、森林綠 `--tb-good`、礦藍 `--tb-info`）**全屏佔比嚴格低於 `2%`**，只用於微型狀態圓點或臨界提示小膠囊，且必配文字或符號（符合 WCAG 1.4.1 不單靠顏色表意）。

### 定律 8：儀器級雙語等寬數字排版與參數化外觀引擎
- 英文與數字採用幾何人文無襯線（`Urbanist` / `Plus Jakarta Sans`），配香港繁體中文（`Noto Sans HK` / `PingFang HK`，正文行高 `1.65`、標題行高 `1.22`、中文零負字距）；
- 全站所有數字、時間碼、金額、半音階與百分比強制啟用 **`font-variant-numeric: tabular-nums`** 等寬對齊；
- 支援原生 `color-scheme: light dark` 與 `[data-theme="light" | "dark"]` 明暗極性自動對調、5 套低飽和石材色盤（`mono | clay | slate | moss | sea`）、圓角滑桿與舒適／緊湊密度即時切換。

---

## 三、每次建構新應用／新模組的標準 5 步工作流

1. **先寫頁面角色藍圖（勿先寫散裝 JSX）**：為每個分頁定出①「一句真人現況短句」、②「哪 `1–2` 張卡符合資格做 `.tb-slab` 深炭黑主角／儀器卡」、③「哪幾項數據可用 6 款單色微圖表取代文字」。
2. **引入標準樣式底座**：直接載入 `assets/tactile-tokens.css` 與 `assets/tactile-bento.css`（漸層與混色一律走 `in oklab` 防偏色，禁止在元件內硬編碼色碼）。
3. **組裝不對稱 12 欄 Bento 與滑出步進抽屜**：套用 `references/01` 與 `references/02` 的標準結構，把進階欄位收進 `.tb-drawer` 或原生 `<dialog>`。
4. **跑靜態審計腳本**：執行 `node scripts/tactile_bento_audit.mjs <src-dir>`，確保 **0 彩虹硬編碼、0 Emoji、0 盒中套邊框盒、0 `100vw` 爆版、每頁 `.tb-slab` 比例合規且已開 `tabular-nums`**。
5. **實機瀏覽器多頁與雙模驗收**：逐一點擊所有分頁、分段膠囊、滑出抽屜、彈出 `<dialog>` 及亮／暗模式切換，親眼確認層次與呼吸感達標。
