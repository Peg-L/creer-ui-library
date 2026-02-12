# Header 配色速查表

快速替換 Header 配色方案，只需要全局搜尋替換以下 Tailwind class。

## 🎨 配色方案

### 1️⃣ 企業專業風格（預設）

**適用：**金融、法律、顧問公司

```plaintext
背景：bg-white
文字：text-gray-800
Hover：hover:text-blue-600
Hover 背景：hover:bg-blue-50
```

**搜尋替換：**

- 無需修改（預設就是這個配色）

---

### 2️⃣ 科技現代風格

**適用：**科技公司、新創、SaaS

```plaintext
背景：bg-slate-900
文字：text-slate-100
Hover：hover:text-cyan-400
Hover 背景：hover:bg-slate-800
```

**搜尋替換：**

```
bg-white          → bg-slate-900
text-gray-800     → text-slate-100
hover:text-blue-600 → hover:text-cyan-400
hover:bg-gray-50  → hover:bg-slate-800
shadow-md         → shadow-lg shadow-slate-900/50
```

---

### 3️⃣ 創意設計風格

**適用：**設計公司、創意產業、藝術工作室

```plaintext
背景：bg-purple-50
文字：text-purple-900
Hover：hover:text-pink-600
Hover 背景：hover:bg-purple-100
```

**搜尋替換：**

```
bg-white          → bg-purple-50
text-gray-800     → text-purple-900
hover:text-blue-600 → hover:text-pink-600
hover:bg-gray-50  → hover:bg-purple-100
```

---

### 4️⃣ 環保自然風格

**適用：**環保企業、有機產品、戶外品牌

```plaintext
背景：bg-green-50
文字：text-green-900
Hover：hover:text-emerald-600
Hover 背景：hover:bg-green-100
```

**搜尋替換：**

```
bg-white          → bg-green-50
text-gray-800     → text-green-900
hover:text-blue-600 → hover:text-emerald-600
hover:bg-gray-50  → hover:bg-green-100
```

---

### 5️⃣ 極簡黑白風格

**適用：**建築、攝影、高端品牌

```plaintext
背景：bg-neutral-950
文字：text-neutral-50
Hover：hover:text-white
Hover 背景：hover:bg-neutral-900
```

**搜尋替換：**

```
bg-white          → bg-neutral-950
text-gray-800     → text-neutral-50
hover:text-blue-600 → hover:text-white
hover:bg-gray-50  → hover:bg-neutral-900
shadow-md         → shadow-xl shadow-black/30
```

---

### 6️⃣ 溫暖友善風格

**適用：**餐飲、教育、社區服務

```plaintext
背景：bg-amber-50
文字：text-amber-900
Hover：hover:text-orange-600
Hover 背景：hover:bg-amber-100
```

**搜尋替換：**

```
bg-white          → bg-amber-50
text-gray-800     → text-amber-900
hover:text-blue-600 → hover:text-orange-600
hover:bg-gray-50  → hover:bg-amber-100
```

---

### 7️⃣ 醫療健康風格

**適用：**醫療、健康、診所

```plaintext
背景：bg-blue-50
文字：text-blue-900
Hover：hover:text-sky-600
Hover 背景：hover:bg-blue-100
```

**搜尋替換：**

```
bg-white          → bg-blue-50
text-gray-800     → text-blue-900
hover:text-blue-600 → hover:text-sky-600
hover:bg-gray-50  → hover:bg-blue-100
```

---

### 8️⃣ 奢華高端風格

**適用：**精品、珠寶、飯店

```plaintext
背景：bg-slate-800
文字：text-amber-100
Hover：hover:text-amber-400
Hover 背景：hover:bg-slate-700
```

**搜尋替換：**

```
bg-white          → bg-slate-800
text-gray-800     → text-amber-100
hover:text-blue-600 → hover:text-amber-400
hover:bg-gray-50  → hover:bg-slate-700
shadow-md         → shadow-xl shadow-black/50
```

---

## 🛠 使用方式

### 方法 1：全局搜尋替換（推薦）

1. 在 VS Code 中按 `Ctrl + H`（Windows）或 `Cmd + H`（Mac）
2. 開啟「在檔案中尋找和取代」
3. 限制搜尋範圍到你複製的 header 檔案
4. 按照上面的對照表逐一替換

### 方法 2：手動修改

直接在 HTML 中找到對應的 class 並替換

### 方法 3：使用 CSS 變數（進階）

如果同一個網站需要多個頁面共用配色：

```html
<!-- 在 <head> 中加入 -->
<style>
  :root {
    --header-bg: white;
    --header-text: #1f2937;
    --header-hover: #2563eb;
    --header-hover-bg: #f9fafb;
  }
</style>

<!-- 然後在 header 中使用 -->
<header class="bg-[--header-bg]">
  <a class="text-[--header-text] hover:text-[--header-hover]"></a>
</header>
```

---

## 🎯 快速決策指南

**我的客戶是...**

- 🏢 **傳統產業、需要專業感** → 企業專業風格
- 💻 **科技公司、年輕團隊** → 科技現代風格
- 🎨 **創意產業、個性品牌** → 創意設計風格
- 🌱 **環保相關、自然產品** → 環保自然風格
- 📐 **極簡設計、高端品牌** → 極簡黑白風格
- ☕ **親民服務、社區導向** → 溫暖友善風格
- 🏥 **醫療保健、專業服務** → 醫療健康風格
- 💎 **奢侈品、精品服務** → 奢華高端風格

---

## 💡 自訂配色技巧

### 使用品牌主色

如果客戶有品牌指定色（例如 `#FF6B35`）：

1. 到 [Tailwind Color Generator](https://uicolors.app/create)
2. 輸入品牌色，生成完整色階
3. 在 `tailwind.config.js` 加入自訂顏色：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff1f0",
          // ... 其他色階
          600: "#FF6B35",
          // ... 其他色階
        },
      },
    },
  },
};
```

4. 使用：`text-brand-600` `hover:text-brand-700`

---

## 📊 配色對照表（快速查閱）

| 風格     | 背景        | 文字       | Hover       | 適用產業   |
| -------- | ----------- | ---------- | ----------- | ---------- |
| 企業專業 | white       | gray-800   | blue-600    | 金融、法律 |
| 科技現代 | slate-900   | slate-100  | cyan-400    | 科技、新創 |
| 創意設計 | purple-50   | purple-900 | pink-600    | 設計、藝術 |
| 環保自然 | green-50    | green-900  | emerald-600 | 環保、有機 |
| 極簡黑白 | neutral-950 | neutral-50 | white       | 建築、攝影 |
| 溫暖友善 | amber-50    | amber-900  | orange-600  | 餐飲、教育 |
| 醫療健康 | blue-50     | blue-900   | sky-600     | 醫療、診所 |
| 奢華高端 | slate-800   | amber-100  | amber-400   | 精品、飯店 |
