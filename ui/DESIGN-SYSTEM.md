# Creer Design System

本 UI 庫採用 Creer Design 視覺美學，參考 shadcn/ui 極簡風格與 PrimeBlocks 組件架構。

## 配色系統

### Primary Colors（主色系統）

```css
/* 主色 - 用於按鈕、連結、Active 狀態 */
primary-500: #c39b79  /* 預設主色 */
primary-600: #a67b5b  /* Hover 深色 */
primary-400: #d19b79  /* 淺色變體 */

/* 輔助色 - 用於 Hover 狀態、淺色背景 */
primary-200: #e9cab1  /* secondary */
primary-100: #f5ede5  /* 極淺背景 */
primary-50:  #faf7f4  /* 接近白色 */
```

**使用範例：**

```html
<!-- 主要按鈕 -->
<button class="bg-primary-500 hover:bg-primary-600 text-white">按鈕</button>

<!-- 次要按鈕 -->
<button class="border border-primary-500 text-primary-500 hover:bg-primary-50">
  次要按鈕
</button>

<!-- 連結 -->
<a class="text-primary-500 hover:text-primary-600">連結</a>
```

### Background Colors（背景色系統）

```css
background:       #fdfbf9  /* 溫暖米白 - 頁面主背景 */
background-muted: #f5f1ed  /* 柔和背景 - 區塊背景 */
background-card:  #ffffff  /* 卡片背景 */
```

**使用範例：**

```html
<body class="bg-background">
  <section class="bg-background-muted">
    <div class="bg-background-card">卡片內容</div>
  </section>
</body>
```

### Border Colors（邊框色系統）

```css
border:       #d4d4d8  /* 細微邊框 */
border-light: #e9e9eb  /* 更淺邊框 */
border-dark:  #a8a8ad  /* 深色邊框 */
```

**使用範例：**

```html
<div class="border border-border rounded-lg">細微邊框</div>
```

### Text Colors（文字色系統）

```css
text-primary:   #2c2c2c  /* 主文字 - 標題、重要內容 */
text-secondary: #6e6e6e  /* 次要文字 - 描述、註解 */
text-muted:     #a0a0a0  /* 灰色文字 - 輔助資訊 */
```

**使用範例：**

```html
<h1 class="text-text-primary">主標題</h1>
<p class="text-text-secondary">次要內容</p>
<span class="text-text-muted">輔助資訊</span>
```

---

## 間距系統

基於 8px 基礎單位的間距系統：

```css
xs:  4px   /* 0.5 單位 */
sm:  8px   /* 1 單位 */
md:  16px  /* 2 單位 */
lg:  24px  /* 3 單位 */
xl:  40px  /* 5 單位 */
2xl: 80px  /* 10 單位 */
```

**使用準則：**

- 元件內間距：`p-4` (16px), `px-6` (24px)
- 元件間距：`space-y-4`, `gap-6`
- 區塊間距：`py-12`, `py-16`

---

## Typography（字體系統）

### 字體家族

```css
font-sans:    'Noto Sans TC', sans-serif  /* 預設中文 */
font-outfit:  'Outfit', sans-serif        /* 英文標題 */
font-sf-pro:  'SF Pro Text', system-ui    /* macOS 風格 */
```

### 字重層級

```css
font-normal:    400  /* 內文 */
font-medium:    500  /* 次要標題、按鈕 */
font-semibold:  600  /* 頁面標題 */
font-bold:      700  /* 強調標題 */
```

### 文字大小

```css
text-sm:   0.875rem  (14px)  /* 小字 */
text-base: 1rem      (16px)  /* 內文 */
text-lg:   1.125rem  (18px)  /* 大內文 */
text-xl:   1.25rem   (20px)  /* 小標題 */
text-2xl:  1.5rem    (24px)  /* 標題 */
text-3xl:  1.875rem  (30px)  /* 大標題 */
text-4xl:  2.25rem   (36px)  /* 主標題 */
```

---

## 圓角系統

```css
rounded-sm:  2px   /* 細微圓角 - Badge */
rounded:     4px   /* 小圓角 - Input, Badge */
rounded-lg:  8px   /* 標準圓角 - Button, Card（預設）*/
rounded-xl:  12px  /* 大圓角 - Modal, Dialog */
rounded-2xl: 16px  /* 極大圓角 - Hero Sections */
rounded-full: 9999px  /* 完全圓形 - Avatar, Badge */
```

**使用準則：**

- 按鈕：`rounded-lg` (8px)
- 卡片：`rounded-lg` (8px)
- 輸入框：`rounded-lg` (8px)
- 徽章：`rounded-full`
- 對話框：`rounded-xl` (12px)

---

## 陰影層級

```css
shadow-sm:  0px 1px 4px rgba(0,0,0,0.1)   /* 卡片、按鈕 */
shadow-md:  0px 4px 8px rgba(0,0,0,0.2)   /* Dropdown、Modal */
shadow-lg:  0 10px 15px rgba(0,0,0,0.1)   /* 浮動元素 */
shadow-xl:  0 20px 25px rgba(0,0,0,0.1)   /* 大型 Modal */
```

**使用準則：**

- 預設卡片：`shadow-sm`
- Hover 卡片：`hover:shadow-md`
- 下拉選單：`shadow-md`
- 對話框/Modal：`shadow-lg` 或 `shadow-xl`

---

## 過渡動畫

### 標準過渡

```css
/* 顏色變化（最常用）*/
transition-colors duration-200

/* 全部屬性 */
transition-all duration-300

/* 陰影變化 */
transition-shadow duration-200
```

**使用範例：**

```html
<!-- 按鈕 Hover -->
<button
  class="bg-primary-500 hover:bg-primary-600 transition-colors duration-200"
>
  <!-- 卡片 Hover -->
  <div class="shadow-sm hover:shadow-md transition-shadow duration-200"></div>
</button>
```

---

## 圖標系統

### Heroicons（官方推薦）

使用 Heroicons SVG 圖標系統，**不使用 Emoji**。

**常用圖標：**

```html
<!-- Menu Icon -->
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <path
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    d="M4 6h16M4 12h16M4 18h16"
  />
</svg>

<!-- Close Icon -->
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <path
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    d="M6 18L18 6M6 6l12 12"
  />
</svg>

<!-- Search Icon -->
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <path
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
  />
</svg>

<!-- Check Icon -->
<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  <path
    stroke-linecap="round"
    stroke-linejoin="round"
    stroke-width="2"
    d="M5 13l4 4L19 7"
  />
</svg>
```

**尺寸規範：**

```css
w-4 h-4   /* 16px - 小圖標（Badge 內）*/
w-5 h-5   /* 20px - 標準圖標（按鈕內）*/
w-6 h-6   /* 24px - 大圖標（預設）*/
w-8 h-8   /* 32px - 超大圖標（Hero）*/
```

---

## 組件規範

### Button（按鈕）

```html
<!-- Primary Button -->
<button
  class="
  bg-primary-500 hover:bg-primary-600 
  text-white font-medium
  px-4 py-2 rounded-lg
  transition-colors duration-200
"
>
  按鈕文字
</button>

<!-- Secondary Button -->
<button
  class="
  border border-primary-500 
  text-primary-500 hover:bg-primary-50
  font-medium px-4 py-2 rounded-lg
  transition-all duration-200
"
>
  次要按鈕
</button>

<!-- Ghost Button -->
<button
  class="
  text-primary-500 hover:bg-primary-50
  font-medium px-4 py-2 rounded-lg
  transition-colors duration-200
"
>
  幽靈按鈕
</button>
```

### Card（卡片）

```html
<div
  class="
  bg-background-card 
  border border-border
  rounded-lg p-6
  shadow-sm hover:shadow-md
  transition-shadow duration-200
"
>
  <h3 class="text-xl font-semibold text-text-primary mb-2">卡片標題</h3>
  <p class="text-text-secondary text-sm">卡片內容描述</p>
</div>
```

### Input（輸入框）

```html
<div>
  <label class="block text-sm font-medium text-text-primary mb-1.5">
    標籤文字
  </label>
  <input
    type="text"
    class="
      w-full px-4 py-2
      border border-border rounded-lg
      bg-background-card
      text-text-primary
      focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent
      transition-all duration-200
    "
    placeholder="請輸入..."
  />
</div>
```

### Badge（徽章）

```html
<!-- Primary Badge -->
<span
  class="
  inline-flex items-center
  px-2.5 py-0.5 rounded-full
  text-xs font-medium
  bg-primary-100 text-primary-700
"
>
  徽章
</span>

<!-- Secondary Badge -->
<span
  class="
  inline-flex items-center
  px-2.5 py-0.5 rounded-full
  text-xs font-medium
  bg-background-muted text-text-secondary
"
>
  次要徽章
</span>
```

---

## 響應式斷點

遵循 Tailwind CSS 預設斷點：

```css
sm:  640px   /* 平板裝置（直向）*/
md:  768px   /* 平板裝置（橫向）*/
lg:  1024px  /* 筆記型電腦 */
xl:  1280px  /* 桌面電腦 */
2xl: 1536px  /* 大螢幕 */
```

**使用範例：**

```html
<div
  class="
  text-base md:text-lg lg:text-xl
  px-4 md:px-6 lg:px-10
  grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
"
>
  響應式內容
</div>
```

---

## 最佳實踐

### 1. 配色使用原則

- **主色**：按鈕、連結、Active 狀態 → `primary-500`
- **輔助色**：Hover 狀態、淺色背景 → `primary-50/100/200`
- **深色變體**：Hover/Press 狀態 → `primary-600/700`
- **文字**：標題用 `text-text-primary`，內文用 `text-text-secondary`

### 2. 間距使用原則

- **元件內部間距**：`p-4`, `p-6`（16px, 24px）
- **元件間距**：`gap-4`, `gap-6`, `space-y-6`
- **區塊間距**：`py-12`, `py-16`（48px, 64px）

### 3. 動畫使用原則

- **顏色變化**：`transition-colors duration-200`
- **位置/大小變化**：`transition-all duration-300`
- **避免過長動畫**：最長不超過 300ms

### 4. 無障礙設計

- **對比度**：文字與背景對比度需符合 WCAG AA 標準
- **可點擊區域**：按鈕最小 44x44px
- **Focus 狀態**：使用 `focus:ring-2 focus:ring-primary-500`

---

## 與 shadcn/ui 對齊

本設計系統參考 shadcn/ui 美學：

- **極簡風格**：移除冗餘裝飾
- **功能優先**：清晰的層級與資訊架構
- **細微互動**：Hover/Focus 狀態明確但不過度
- **靈活可擴展**：基於 Tailwind utility classes

---

## 快速參考

### 常用組合

```html
<!-- 主要按鈕 -->
class="bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg
font-medium transition-colors duration-200"

<!-- 卡片 -->
class="bg-background-card border border-border rounded-lg p-6 shadow-sm
hover:shadow-md transition-shadow duration-200"

<!-- 輸入框 -->
class="w-full px-4 py-2 border border-border rounded-lg focus:outline-none
focus:ring-2 focus:ring-primary-500 transition-all duration-200"

<!-- 連結 -->
class="text-primary-500 hover:text-primary-600 transition-colors duration-200"
```

---

## 配置檔案

UI 庫使用獨立的 Tailwind 配置檔案：`ui/tailwind.config.js`

所有組件都基於此配置開發，與專案主配置分離，確保 UI 庫的獨立性與可移植性。

---

## 版本資訊

- **版本**：1.0.0
- **最後更新**：2026-02-13
- **配色來源**：[Creer Design](https://creer-design.com/)
- **參考**：[shadcn/ui](https://ui.shadcn.com/), [PrimeBlocks](https://primeblocks.org/)
