# Header 元件

提供三種不同風格的 Header 導覽列元件，全部包含完整的 RWD 設計。

## 📦 元件列表

### 1. header-basic.html

基礎 Header 元件，適合大多數網站使用。

**特點：**

- 固定在頁面頂部
- 白色背景 + 陰影
- 桌面版：水平導覽選單
- 手機版：側邊滑出選單（從右側）
- 點擊遮罩或 ESC 鍵可關閉選單

**適用情境：**

- 一般企業網站
- 作品集網站
- 部落格

---

### 2. header-dropdown.html

帶下拉選單的 Header 元件。

**特點：**

- 固定在頁面頂部
- 支援多層選單（下拉選單）
- 桌面版：Hover 展開下拉選單
- 手機版：展開式子選單
- 點擊外部或 ESC 鍵可關閉下拉選單

**適用情境：**

- 有多層內容結構的網站
- 電商網站
- 內容豐富的企業網站

---

### 3. header-transparent.html

透明背景 Header 元件，滾動後變實色。

**特點：**

- 初始狀態：透明背景 + 白色文字
- 滾動後：白色背景 + 深色文字 + 陰影
- 適合有大型主視覺（Banner/Hero）的頁面
- 平滑過渡動畫

**適用情境：**

- Landing Page
- 首頁有大圖 Banner
- 作品展示頁面

---

## 🚀 使用方式

### 基本使用

1. **複製程式碼**：選擇你需要的 header 元件檔案
2. **引入到你的頁面**：直接複製 HTML 到你的頁面
3. **引入 JS 檔案**：確保引入 `ui-components.js`

```html
<!-- 引入 Tailwind CSS -->
<script src="https://cdn.tailwindcss.com"></script>

<!-- 引入 UI Components JS -->
<script src="../../assets/js/ui-components.js"></script>
```

### 自訂修改

#### 修改 Logo

```html
<!-- 找到這一行並替換圖片路徑 -->
<img src="/images/logo/logo.svg" alt="Logo" class="h-12 lg:h-16" />
```

#### 修改選單項目

```html
<!-- 桌面版選單 -->
<nav class="hidden md:flex items-center space-x-6 lg:space-x-10">
  <a
    href="/your-link.html"
    class="text-neutral-800 hover:text-primary-600 transition-colors font-medium"
  >
    你的選單項目
  </a>
</nav>

<!-- 記得同時修改手機版選單 -->
<nav class="flex flex-col p-4 space-y-4">
  <a
    href="/your-link.html"
    class="text-neutral-800 hover:text-primary-600 transition-colors font-medium py-2 border-b"
  >
    你的選單項目
  </a>
</nav>
```

#### 修改顏色

使用 Tailwind CSS 的顏色類別：

- `text-neutral-800` - 文字顏色
- `hover:text-primary-600` - Hover 顏色
- `bg-white` - 背景顏色

#### 調整滾動閾值（僅限 transparent 版本）

```javascript
// 修改這個數值（預設 100px）
UIComponents.initScrollHeader("header", 100, "scrolled");
// 改成
UIComponents.initScrollHeader("header", 200, "scrolled"); // 滾動 200px 後觸發
```

---

## 🎨 客製化範例

### 範例 1：調整選單間距

```html
<!-- 預設間距 -->
<nav class="hidden md:flex items-center space-x-6 lg:space-x-10">
  <!-- 改為固定間距 -->
  <nav class="hidden md:flex items-center space-x-8"></nav>
</nav>
```

### 範例 2：改變手機版選單滑出方向

在 `mobile-menu` 的 class 中：

```html
<!-- 從右側滑出（預設） -->
<div id="mobile-menu" class="... transform translate-x-full ...">
  <!-- 從左側滑出 -->
  <div
    id="mobile-menu"
    class="... left-0 transform -translate-x-full ..."
  ></div>
</div>
```

記得同時修改 JavaScript：

```javascript
// 右側滑出
menu.classList.add("translate-x-full");

// 左側滑出
menu.classList.add("-translate-x-full");
```

### 範例 3：添加 CTA 按鈕

在桌面版選單中加入：

```html
<nav class="hidden md:flex items-center space-x-6 lg:space-x-10">
  <!-- 原有選單項目 -->
  <a href="/about.html" class="...">關於我們</a>

  <!-- 新增 CTA 按鈕 -->
  <a
    href="/contact.html"
    class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
  >
    立即聯絡
  </a>
</nav>
```

---

## 📱 響應式斷點

| 斷點 | 寬度     | 說明                      |
| ---- | -------- | ------------------------- |
| 預設 | < 768px  | 手機版（顯示漢堡選單）    |
| md   | ≥ 768px  | 平板/桌面（顯示完整導覽） |
| lg   | ≥ 1024px | 桌面（增加間距）          |

---

## ⚙️ JavaScript API

### UIComponents.initMobileMenu()

初始化手機版選單。

```javascript
UIComponents.initMobileMenu(
  "mobile-menu-button", // 開啟按鈕 ID
  "mobile-menu", // 選單 ID
  "close-menu-button", // 關閉按鈕 ID
  "mobile-menu-backdrop", // 背景遮罩 ID
);
```

### UIComponents.initDropdown()

初始化下拉選單。

```javascript
UIComponents.initDropdown(
  "dropdown-button-id", // 下拉按鈕 ID
  "dropdown-menu-id", // 下拉選單 ID
);
```

### UIComponents.initScrollHeader()

初始化滾動變化效果。

```javascript
UIComponents.initScrollHeader(
  "header", // Header ID
  100, // 滾動閾值（px）
  "scrolled", // 添加的 class 名稱
);
```

---

## 🐛 常見問題

### Q: 手機版選單無法開啟？

A: 請確認：

1. 已正確引入 `ui-components.js`
2. 所有 ID 都正確對應
3. JavaScript 已在 DOM 載入後執行

### Q: Logo 圖片不顯示？

A: 請檢查圖片路徑是否正確，或使用絕對路徑。

### Q: 如何隱藏某些選單項目？

A: 使用 Tailwind 的響應式類別：

```html
<a href="/link.html" class="hidden lg:block"> 桌面版才顯示 </a>
```

### Q: 透明 Header 在淺色背景下看不清楚？

A: 可以加上文字陰影：

```html
<a href="/link.html" class="text-white hover:text-primary-300 drop-shadow-lg">
  選單項目
</a>
```

---

## 📋 待辦事項檢查清單

使用前請確認：

- [ ] 已引入 Tailwind CSS
- [ ] 已引入 ui-components.js
- [ ] 已更新 Logo 圖片路徑
- [ ] 已更新所有選單連結
- [ ] 桌面版和手機版選單內容一致
- [ ] 測試在不同螢幕尺寸下的顯示效果
- [ ] 測試手機版選單開關功能
- [ ] 測試下拉選單功能（如使用）
- [ ] 測試滾動效果（如使用透明版本）

---

## 🔗 相關資源

- [Tailwind CSS 官方文件](https://tailwindcss.com/docs)
- [UI 元件庫主頁](../../README.md)
- [查看展示頁面](./demo.html)
