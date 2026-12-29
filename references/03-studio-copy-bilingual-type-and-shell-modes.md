# 03 — 工作室真人語氣、雙語等寬排版與外框雙模式接線

---

## 一、平實工作室語氣（Calm Studio Copywriting）

1. **拒絕企業官腔與全大寫標語**：
   - 錯誤示範：`SYSTEM ANALYTICS DASHBOARD`、`CHAPTER 01: STRATEGIC OVERVIEW`、`一鍵賦能全方位智能音訊體驗！`
   - 正確示範：`今晚包廂累計獻唱 14 首（56 分鐘）— 整體音準穩定度達 89%，零人霸麥。`、`點按細桿預覽曲目 · 點擊歌名打開調音抽屜`
2. **把數字直接揉進短句與副標**：
   - 卡頭副標不寫空泛解釋（「此圖顯示每週時數」），直接寫真實匯總事實（「本週共 17.4 小時 · 較上週多 2.1 小時」）。
3. **零 Emoji、零感嘆號轟炸**：所有圖示統一使用 `1.75px` 圓頭單線 `<svg>`（`stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"`）。

---

## 二、中英雙語與精密數字排版調校

- **字族配對**：英文與數字優先使用幾何圓潤無襯線 `"Urbanist"` 或 `"Plus Jakarta Sans"`，無縫回退至香港繁體中文 `"PingFang HK"`、`"Noto Sans HK"`。
- **字級與行高階梯**：
  - 獨立頂欄主標題：`clamp(28px, 2.8vw, 42px)`，字重 `500`，英文緊字距 `-0.025em`（中文標題不加負字距，行高 `1.2`）；
  - 核心大數字指標（`.tb-kpi-value`）：`clamp(28px, 2.5vw, 38px)`，字重 `600`，強制 `tabular-nums`；
  - 卡片標題（`.tb-ctitle`）：`16.5px–17px`，字重 `600`；
  - 正文與表格（`body` / `.tb-table td`）：`14px–15px`，行高 `1.6–1.65`；
  - 卡片副標與表頭（`.tb-csub` / `.tb-table th`）：`12px–13.5px`，顏色 `var(--tb-ink-2)` / `var(--tb-ink-3)`。
- **防止排版孤字**：所有膠囊掣、分段切換項、狀態小標籤與短指標標題一律設 `white-space: nowrap`；彈性列子元素設 `min-inline-size: 0` 防止長字串撐破網格。

---

## 三、雙模式接線：獨立全新應用（Standalone）vs 嵌入系統舞台（Embedded）

### 模式 A：獨立全新應用（`shellMode: "standalone"`）
適用於從零建構完整獨立網站或桌面級 Web App（如獨立工作室系統、媒體點唱室、SaaS 工具）：
- 頂層使用 `<div class="tb-app">`：
  1. `<header class="tb-head">`：左上品牌圓標＋名稱＋狀態小膠囊、正中大號當前頁標題、右上圓形工具掣（搜尋、通知／房碼、亮暗切換、設定、頭像）；
  2. `<aside class="tb-rail">`：左側垂直居中深色膠囊軌，當前選中項呈現立體白色圓盤（`.is-active`）；
  3. `<main class="tb-panel">`：以 `margin-block-start: -28px` 微收入 `.tb-head` 下方形成雕塑領口層次，內部放置 `.tb-stage`（真人現況短句 → 細線二級分頁 → `.tb-bento`）；
  4. `<nav class="tb-dock-wrap">`：底部懸浮主導覽膠囊列 ＋ 右側獨立圓形 `+` 快速建立掣（觸發原生 `<dialog class="tb-dialog">`）。

### 模式 B：嵌入既有系統主畫布（`shellMode: "embedded"`，如嵌入 HeadX `spatial-islands-ui`）
適用於在已有外層導覽島與右側 AI 對話艙的系統內建構業務模組（如預設 Brand Book）或沙盒 Custom Mini-App（`MAPP-*` / `BSEC-*`）：
- 省略 `.tb-head`、`.tb-rail` 與 `.tb-dock-wrap`，直接在宿主舞台容器內渲染 `<section class="tb-stage">`，完整沿用 `.tb-brief-bar`、`.tb-subnav`、`.tb-bento`、`.tb-card`、`.tb-slab`、6 款單色微圖表與 `.tb-drawer`。
- 當舞台內含有「需跟隨客戶品牌 `design.md` `0ms` 即時換膚的作品樣張」時，外圍 Bento 骨架與 `.tb-slab` 保持 `var(--tb-*)` 冷靜中性石材與炭黑，僅在作品樣張預覽框內掛載 `.hx-content-stage` 與 `var(--cnt-*)`，做到外冷靜、內即時換膚。
