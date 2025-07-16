# 模板注意事項 (閱讀後刪除)

- 模板僅供參考，請依照各專案內容修改以下內容
- 創建 images 資料夾 放在 assets 內 -> /assets/images/
- (如有影片檔案，請創建 video 資料夾 放在 assets/ 內 -> /assets/video/)
- 避免覆蓋原有此模板 repo，模板請使用 zip 下載或 clone 後將 .git 檔案刪除，重新 git init

# 全地產一頁式

## 目錄

- [安裝](#安裝)
- [環境變數說明](#環境變數說明)
- [文件結構](#文件結構)
- [技術和套件](#技術和套件)
- [第三方服務](#第三方服務)
- [分支說明](#分支說明)
- [測試站](#測試站)
- [正式站](#正式站)
- [部署](#部署)
- [其他](#其他)

### 安裝

1. 取得專案
   `git clone http://cddev.creer-design.com:3000/creerdesign/proagent-onepage`
2. 移動到專案
   `cd proagent-onepage`
3. 安裝套件
   無
4. 環境變數設定
   無
5. 運行專案
   無
6. 開始專案

   #### 方式一：直接執行 index.html

   使用瀏覽器開啟 `index.html` 即可瀏覽網站。

   #### 方式二：使用開發伺服器

   將專案放在 Web 根目錄(例如/var/www/html 或 htdocs 內)，即可透過網址訪問。

### 環境變數說明

無

### 文件結構

```
root
├── /css/
├── /fonts/
├── /images/
│  ├── /bg/
│  ├── /icon/
│  ├── /lightbox/
│  ├── /partner/
│  └── /ph/
├── /js/
├── /libs/
│  ├── /aos-dist/
│  ├── /bootstrap-5.3.2-dist/
│  └── /swiper/
├── index.html
├── privacy.html
└── README.md
```

### 技術和套件

- AOS
- Bootstrap v5.3.2
- jQuery v3.6.0
- Lightbox v2.11.4
- SweetAlert2
- Swiper v11.0.7

### 第三方服務

- Google Tag Manager

### 分支說明

- cdDev
- cdTest

### 測試站

- 內審 [https://cddev.creer-design.com/proagent-onepage/](https://cddev.creer-design.com/proagent-onepage/)
- 客審 [https://cdtest.creer-design.com/proagent-onepage/](https://cdtest.creer-design.com/proagent-onepage/)

### 正式站

暫無

### 部署

已完成 webhook 設定，推送到對應分支即可。

### 其他

無
