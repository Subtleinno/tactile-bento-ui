---
name: tactile-bento-ui
description: >-
  Pure Inner-Stage Tactile Bento, Semantic Dark-Slab Focal Hierarchy & Monochrome
  Micro-Visualization Component Skill (v1.1.0) designed to pair directly inside
  spatial-islands-ui (HeadX Floating Islands outer shell) or any workspace canvas
  with zero outer-chrome duplication and zero photo-blur background. Standardizes
  11 high-craft component families: stage human brief + hairline sub-tabs, 4-tier
  solid surfaces with 1-2 semantic Dark Charcoal Slabs (.tb-slab), subtraction card
  headers with sunken sliding segmented pills, borderless hairline tables with inline
  steppers, split hairline settings + live preview cards, 6 pure-SVG monochrome
  micro-charts, compact summary-well popovers, 28px floating stepper drawers, and
  sunken-input native <dialog> modals, backed by scripts/tactile_bento_audit.mjs.
license: MIT
metadata:
  version: "1.1.0"
  author: "Subtleinno"
---

# Tactile Bento UI Component System (`tactile-bento-ui` v1.1.0)

`tactile-bento-ui` 是專門負責**主畫布舞台內部（Inner Stage）與客製 Mini-App（`MAPP-*` / `BSEC-*`）組件工藝**的設計與工程技能，與負責系統外框導覽（頂部三座懸浮陶瓷島、左上 `[☰]` 樹狀側欄、右側純文字 AI 對話艙）的 `spatial-islands-ui` 形成**零重疊雙技能分工**。

> **嚴格邊界（Zero Outer-Shell Duplication）**：
> - **絕不使用或生成額外頂欄、左側深色小圓軌或桌面底部導覽 Dock**；外層導覽 100% 交由宿主外框（如 HeadX `spatial-islands-ui`）負責。
> - 本技能專注將主畫布內的所有卡片、表格、圖表、設定列、小彈窗、滑出編輯抽屜與新建對話窗，統一升級為**無模糊相片背景、零「盒中套硬框盒」的 11 款固態空間觸感組件**。

---

## 一、11 款核心舞台與浮層組件家族（The 11 Canonical Component Families）

1. **舞台起手脈絡列 ＋ 無框細線二級分頁（`.tb-brief-bar` + `.tb-subnav`）**
   - 左方一句平實真人現況匯報（直接點出數量與當前焦點，1.5 秒看懂全局，零教學廢話），右方 1–2 粒主副動作膠囊；下方緊接純文字黑底線二級分頁列（無多餘捲軸與方框）。
2. **三階／四格語義指標列（3-Tier Semantic KPI Strip）**
   - 同排指標卡按重要性分為：**深炭黑北極星卡（`.tb-slab`）** → **高亮度陶瓷主卡（`.tb-card`）** → **退後淺石次級卡（`.tb-card--muted`）**，大數字強制啟用 `tabular-nums` 等寬對齊。
3. **不對稱三卡英雄 Bento（左微圖表卡 ＋ 中深炭黑主角展示卡 `.tb-slab` ＋ 右串聯流程雙圓環卡）**
   - 中卡 `.tb-slab` 專供當前核心作品／標誌／焦點企劃使用：右上配白色圓形 `↗` 動作掣，中央為深色內凹展示窗，底部細線分隔三欄等寬關鍵規格；右卡以**三格串聯流程膠囊（`.tb-flow-capsules`）**配**兩枚粗圓頭單色進度圓環**直觀交代管線健康度。
4. **無垂直格線細線大表卡（`.tb-table` + 內凹搜尋與行內步進器）**
   - 整張清單收進單一 `24px` 圓角陶瓷卡：頂部為左內凹搜尋框（`.tb-input`）＋右實心／細框篩選膠囊列（`.tb-filter-pill`）；表格零垂直線、僅留極淡水平細線，支援圓形縮寫小頭像、**行內內凹步進掣（`.tb-stepper-inline` 如 `- / +`）**、低飽和狀態小膠囊與列尾輕巧動作掣。
5. **深炭黑撥桿儀器卡（`.tb-slab` Switch & Rule Console）**
   - 承載當前頁面的即時防護閘或規則開關：右上配深色凹槽分段切換掣（`.tb-seg`），內部以細線列（`.tb-kv-row`）排列高對比黑白單色撥桿（`.tb-switch`），右下配實心白主動作膠囊。
6. **左無框細線控制列 × 右常駐即時工藝預覽卡（`7 + 5` Settings & Live Specimen Split）**
   - 徹底消滅「盒中套盒」：左卡以水平細線逐行排列設定項（分段掣、色盤膠囊、滑尺），右卡常駐即時預覽（內嵌迷你 `.tb-slab`、狀態膠囊與進度圓環），左改右 `0ms` 同步。
7. **實線＋虛線平滑雙曲線圖卡 ＋ 章節一鍵跳段膠囊卡**
   - 雙曲線圖只留 3 條極淡水平虛線基準，底部嵌入一條**內凹 `.tb-well` 即時讀數摘要條**；下方配實心／細框章節跳轉膠囊卡。
8. **棒棒糖細桿圖（Lollipop Stems ＋ 深黑懸浮數值膠囊）**
   - 右上配凹槽滑動分段掣原位切換統計維度（省走一半重複卡片），焦點細桿頂部浮現深黑圓角數值小膠囊，底部可附可點擊項目長膠囊列。
9. **五階水墨圓環圖 ＋ 雙柱圓頂對照圖 ＋ 深炭黑三圓環卡（Three Rings Slab）**
   - 全圖表 95% 採用五階水墨灰度（`--tb-series-1..5`），零彩虹色盤干擾。
10. **內凹摘要槽懸浮小彈窗（`.tb-popover`）**
    - `22px` 圓角暖陶瓷小浮層：頂部標題配 `收起` 細框膠囊，中段為**內凹 `.tb-well` 大字短碼／狀態槽**，下接精簡動態列與全寬實心近黑主膠囊掣。
11. **離邊 `28px` 五點橫向步進詳情抽屜（`.tb-drawer`）與無硬框凹槽輸入 `<dialog>`（`.tb-dialog`）**
    - 點按任何卡片或表格列由右滑出離邊 `10px`、`28px` 圓角抽屜（頂部 `.tb-well` 核心摘要 ＋ 橫向五點階段步進器 `✓ ━ ✓ ━ ◉ ━ ○` ＋ 無框細線鍵值控制列）；阻斷式新建／快搜則採用原生 `<dialog>` 配無邊框內凹 `.tb-input` 輸入槽。

---

## 二、深炭黑卡（`.tb-slab`）語義配額鐵律與審計工作流

- **每屏嚴守 `1–2` 張 `.tb-slab`**：只准分配給①此刻核心作品／標誌舞台、②即時撥桿／控制儀器、③同排多卡中唯一處於臨界警示的異常項、或④全頁唯一北極星總指標。嚴禁 0 張（無重心）或超過 2 張（焦點抵消）。
- **減法卡頭（`.tb-chead`）**：左上僅放 `16.5px` 標題 ＋ `13.5px` 單行灰字副標（直接寫入總數與單位），右上最多只放 1 個 `.tb-seg` 或 1 粒 `34px` 圓形動作掣。
- **同心圓角與零 Box-in-Box**：外卡圓角 `24px`、內距 `20px`，卡內凹槽自動收斂為 `14px`；卡內分區一律用 `.tb-well` 或 `.tb-kv-row` 細線，嚴禁 `.tb-card` 內再套 `.tb-card`。
- **交付前必跑審計**：`node scripts/tactile_bento_audit.mjs <src-dir>`。
