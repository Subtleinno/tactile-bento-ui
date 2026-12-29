# 02 — 六款純 SVG 單色微圖表與 `28px` 步進詳情抽屜藍圖

所有圖表一律使用零外部依賴的原生 `<svg>` 搭配 `var(--tb-*)` 變數繪製，**禁止引入花巧彩虹色盤或密集背景網格線**。

---

## 一、六款高數據墨水比（Tufte Data-Ink）單色微圖表規格

### 1. 棒棒糖細桿圖（Lollipop Stem Chart ＋ 深色懸浮數值膠囊）
- **適用場景**：每日／每人工作量、輪唱次數、修改輪數排行。
- **幾何細節**：
  - 垂直細桿 `stroke: var(--tb-line-strong)`、`stroke-width: 2px`；
  - 一般節點為空心圓（`r="5.5"`、`fill: var(--tb-card)`、`stroke: var(--tb-ink)`、`stroke-width: 2.2px`）；
  - **當前選中／最高焦點桿**：細桿加粗為 `stroke: var(--tb-ink)`，圓點改為實心 `fill: var(--tb-ink)`，並在圓點正上方繪製一枚深色圓角數值膠囊（`fill: var(--tb-ink)`，白字 `11.5px` 半粗體等寬數字）。

### 2. 粗圓頭單色進度圓環（Thick Round-Cap Progress Ring）
- **適用場景**：準時率、音準吻合度、配額使用率（常以 2–3 枚並排於 `.tb-card` 或 `.tb-slab` 內）。
- **幾何細節**：
  - `viewBox="0 0 88 88"`，半徑 `r="35"`（周長 `C ≈ 219.9`）；
  - 底軌圓環：`stroke: currentColor`、`stroke-opacity: 0.14`、`stroke-width: 7.5px`；
  - 進度圓弧：`stroke: currentColor`、`stroke-width: 7.5px`、`stroke-linecap: round`、`transform="rotate(-90 44 44)"`、`stroke-dasharray="${(pct / 100) * 219.9} 220"`；
  - 圓心只擺一個等寬百分比（`18px` 粗體）與下方 `11px` 兩字短標。

### 3. 串聯階段膠囊（Connected Flow Capsules · `.tb-flow-capsules`）
- **適用場景**：三階段狀態流、品牌三層資產邊界、即時音訊／工作流管線。
- **幾何細節**：3 枚 `16px` 圓角膠囊以 `12px × 2.5px` 實心短橫桿相連；首枚主角膠囊用 `.tb-flow-node--lead`（深色底反白字），中段用 `.tb-flow-node--mid`，末段用 `.tb-well`，形成由深至淺的清晰推進感。

### 4. 實線主曲線 ＋ 虛線基準雙線圖（Dual Solid + Dotted Spline）
- **適用場景**：實時音高對照原唱旋律、工時對比精力、本月對比上月趨勢。
- **幾何細節**：
  - 僅保留 3 條極淡水平虛線基準（`stroke-dasharray="3 5"`、`stroke: var(--tb-line)`），省略垂直軸線；
  - 基準對照線：`stroke: var(--tb-ink-3)`、`stroke-width: 2px`、`stroke-dasharray="2.5 5.5"`、`fill: none`；
  - 主實線：平滑三次貝茲曲線 `stroke: var(--tb-ink)`、`stroke-width: 2.6px`、`stroke-linecap: round`，下方配 `8%` 透明度柔和面積漸層；末端以空心粗邊圓圈收尾，並附一枚圓角 `12px` 懸浮提示小卡。

### 5. 五階水墨灰度圓環圖（5-Step Monochrome Donut ＋ 對齊排行清單）
- **適用場景**：曲風佔比、客戶營收佔比、部門資源分佈。
- **幾何細節**：圓環各段只依序取用 `var(--tb-series-1)` 至 `var(--tb-series-5)`（段與段之間留 `2px` 乾淨縫隙），中央顯示總計大字；右側配單欄清單（色點 ＋ 名稱 ＋ `margin-inline-start: auto` 等寬數值）。

### 6. 點陣分佈矩陣（Dot-Matrix Pitch / Spatial Grid）
- **適用場景**：歌手舒適音域與曲庫音高配對圖、多城市據點時區地圖。
- **幾何細節**：背景鋪設規則 `3px` 低透明度圓點陣列（`opacity: 0.2`），活躍座標點放大為 `6px–8px` 實心墨點並配柔和脈衝外圈，點擊座標點即於右側明細欄同步切換該點詳情。

---

## 二、離邊 `28px` 步進詳情抽屜（`.tb-drawer`）標準解剖結構

點擊任何卡片、表格列或圖表節點時，一律滑出 `.tb-drawer`（**嚴禁在主畫面原地展開冗長編輯表單**）：

1. **抽屜頂欄**：左方為項目主標題（`18px` 半粗體）＋ 次級來源副標（`13px`）；右方為 `×` 關閉圓掣（支援點背景遮罩或按 `Esc` 關閉）。
2. **頂部核心摘要凹槽（`.tb-well`）**：以大號等寬字展示該項目的第一關鍵數值／音調／金額，右側配一枚狀態小膠囊。
3. **橫向圓點階段步進條（`.tb-stepper`）**：直觀標示已完成（實心黑圓勾號 `.is-done`）、當前所在階段（雙圈靶心 `.is-current`）與未到階段（空心灰圈），下方緊接 `< 上一步` 與 `推進下一步 >` 快捷膠囊。
4. **無框細線設定／鍵值區（`.tb-kv-list`）**：每行左標籤、右數值或輕巧步進掣／撥桿（`.tb-switch`），行間僅以 `1px` 極淡內陰影分隔。
5. **抽屜底欄**：單一全寬實心主動作膠囊（`.tb-btn-primary`），次級下載或移除動作以低調幽靈膠囊置於最底。
