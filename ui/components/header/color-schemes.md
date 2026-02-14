# Header 配色指南

本 UI 庫採用統一的 **Creer Design 配色系統**，所有組件遵循一致的視覺風格。

## Creer Design 主題

Header 組件使用以下 Creer Design 配色：

```plaintext
主色 (Primary):     #c39b79  - 連結 Hover、Active 狀態
輔助色 (Secondary): #e9cab1  - Hover 背景
背景色 (Background): #fdfbf9  - 頁面背景
邊框色 (Border):    #d4d4d8  - 細微邊框
文字色 (Text):      #2c2c2c  - 主要文字
```

### 使用方式

Header 組件已預設套用 Creer Design 配色，使用以下 Tailwind classes：

```html
<!-- Header 背景 -->
<header class="bg-white">
  <!-- 文字顏色 -->
  <a class="text-text-primary">
    <!-- Hover 狀態 -->
    <a class="hover:text-primary-500">
      <!-- Hover 背景 -->
      <a class="hover:bg-primary-50"></a></a
  ></a>
</header>
```

---

## 配色替換清單

如果您需要將 Header 從預設配色改為 Creer Design 主題，使用全局搜尋替換：

### 基本配色替換

```plaintext
# 文字顏色
text-gray-800       → text-text-primary
text-gray-600       → text-text-secondary

# Hover 狀態
hover:text-blue-600 → hover:text-primary-500

# Hover 背景
hover:bg-gray-50    → hover:bg-primary-50
hover:bg-blue-50    → hover:bg-primary-50

# 按鈕顏色
bg-blue-600         → bg-primary-500
hover:bg-blue-700   → hover:bg-primary-600

# 背景顏色
bg-white            → bg-white (保持不變)
bg-gray-50          → bg-background-muted
```

---

## 深色模式變體

如需深色模式 Header（適合深色風格網站）：

```plaintext
# 背景
bg-white            → bg-neutral-9

# 文字
text-text-primary   → text-neutral-1
text-text-secondary → text-neutral-3

# Hover
hover:text-primary-500  → hover:text-primary-200
hover:bg-primary-50     → hover:bg-primary-900/20
```

---

## 完整範例

### 基本連結元素

```html
<!-- Creer Design 風格 -->
<a
  href="/about.html"
  class="text-text-primary hover:text-primary-500 text-base lg:text-lg font-medium transition-colors duration-200"
>
  關於我們
</a>
```

### 按鈕元素

```html
<!-- Primary Button -->
<a
  href="/contact.html"
  class="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors duration-200 font-medium"
>
  聯絡我們
</a>
```

### Hover 背景元素

```html
<!-- 手機版選單項目 -->
<a
  href="/services.html"
  class="text-text-primary hover:text-primary-500 hover:bg-primary-50 transition-colors duration-200 font-medium py-3 px-4 rounded-lg"
>
  服務項目
</a>
```

---

## 品牌配色客製化

如果您的客戶有指定品牌色，可以在 `ui/tailwind.config.js` 中自訂：

```javascript
colors: {
  primary: {
    500: '#YOUR_BRAND_COLOR',  // 替換為品牌主色
    600: '#YOUR_DARKER_COLOR',  // 深色變體
    50: '#YOUR_LIGHTER_COLOR',  // 淺色變體
  }
}
```

然後使用相同的 class 名稱，顏色會自動套用。

---

## 相關資源

- [完整設計系統文件](../../DESIGN-SYSTEM.md)
- [Creer Design 官網](https://creer-design.com/)
- [Tailwind CSS 配色工具](https://uicolors.app/create)

---

## 注意事項

- 本 UI 庫統一採用 Creer Design 配色，不再提供多種配色方案
- 如需其他配色風格，請參考設計系統文件自訂 `ui/tailwind.config.js`
- 所有組件皆使用相同的配色系統，確保視覺一致性
