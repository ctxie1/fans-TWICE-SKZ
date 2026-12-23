# ONCE × STAY — TWICE & Stray Kids 雙團入坑圖鑑

以 **React 19 + TypeScript + Vite 8 + Tailwind CSS v4** 打造的雙團粉絲入坑圖鑑網站，提供手機優先的互動瀏覽體驗。

## 功能特色

- **雙團首頁 (`DualGroupHome`)**：快速切換 TWICE、Stray Kids 或雙團總覽。
- **歷年大事記與獎項 (`GroupHistoryAwards`)**：整理重要里程碑與榮譽紀錄。
- **成員與虛擬角色圖鑑 (`MemberProfilesMascots` / `MemberDetailProfile`)**：收錄 17 位成員資料及對應的 LOVELY / SKZOO 角色。
- **專輯與應援詞 (`DiscographyFanchant`)**：瀏覽專輯分類排序、主打歌與中譯歌詞／應援資訊。
- **官方手燈模擬器 (`LightstickSimulator`)**：模擬 CANDYBONG 與 NACHIMBONG 應援色與閃爍模式（支援常亮、呼吸、閃爍）。

## 技術棧

- **核心框架**：React 19、TypeScript 7
- **建置工具**：Vite 8（`base` 預設 `./`，可用 `VITE_BASE_PATH` 覆寫）
- **樣式**：Tailwind CSS v4（`@tailwindcss/vite`）
- **路由模式**：URL Query String（`?page=...&group=...`）

## 專案結構

```text
fans-TWICE-SKZ/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages 自動部署工作流程
├── src/
│   ├── components/          # 共用元件（BottomNav、ImageWithFallback）
│   ├── data/                # 靜態資料（成員、專輯、歷史、手燈、圖片資源）
│   ├── pages/               # 各功能頁面元件
│   ├── App.tsx              # 狀態與 Query String 路由控制
│   ├── index.css            # Tailwind v4 主題設定與動畫樣式
│   ├── main.tsx             # 應用程式進入點
│   └── types.ts             # 共用 TypeScript 型別
├── .env.example             # 環境變數範例檔（請勿上傳真實金鑰）
├── .gitignore               # Git 忽略規則
├── index.html               # HTML 樣板
├── package.json             # 專案設定與腳本
├── tsconfig.json            # TypeScript 設定
└── vite.config.ts           # Vite 設定
```

## 本機開發與啟動

### 環境需求

- **Node.js**：`>= 20.0.0`
- **npm**：隨 Node.js 附帶

> **Windows PowerShell 提示**：若執行 `npm` 時出現「因為這個系統上已停用指令碼執行，所以無法載入 npm.ps1」，可執行以下指令（僅影響目前使用者，輸入 `Y` 確認）：
>
> ```powershell
> Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
> ```
>
> 若不想修改設定，也可改用 `npm.cmd` 或切換終端機為 Command Prompt (`cmd`)。

### 1. 安裝套件

```bash
npm install
```

### 2. 啟動開發伺服器

```bash
npm run dev
```

啟動後可於瀏覽器開啟：`http://localhost:3000/`

### 常用指令

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（port `3000`，支援區網手機預覽） |
| `npm run build` | 建置正式版靜態檔案至 `dist/` |
| `npm run preview` | 本機預覽 `dist/` 建置結果（port `4173`） |
| `npm run typecheck` | 執行 TypeScript 型別檢查（`tsc --noEmit`） |
| `npm run lint` | 同 `typecheck`（`tsc --noEmit`） |
| `npm run clean` | 跨平台清除 `dist/` 建置產物 |

## GitHub Actions 自動部署上線（GitHub Pages）

專案已內建 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)，會自動執行：

1. Checkout 程式碼並設定 Node.js 22（啟用 npm 快取）。
2. `npm ci` 依 `package-lock.json` 安裝固定版本套件。
3. `npm run typecheck` 驗證型別無誤。
4. 以 `VITE_BASE_PATH=/<repository-name>/` 執行 `npm run build`。
5. 複製 `dist/index.html` 為 `dist/404.html` 作為 SPA 回退頁。
6. 透過官方 `actions/upload-pages-artifact` 與 `actions/deploy-pages` 部署至 GitHub Pages。

### 首次啟用步驟

1. 確認已將本次變更（**包含 `package-lock.json`**）commit 並 push 至 GitHub 的 `main` 分支：
   ```bash
   git add .
   git commit -m "chore: configure package.json, gitignore, GitHub Pages deploy, and README"
   git push origin main
   ```
2. 前往 GitHub Repository → **Settings** → **Pages**。
3. 在 **Build and deployment** → **Source** 下拉選單選擇 **GitHub Actions**。
4. 之後每次 push 到 `main`，或到 **Actions** 分頁手動執行 **Deploy to GitHub Pages**，即可自動完成部署。
5. 上線網址（依 repo 名稱自動對應）：
   `https://ctxie1.github.io/fans-TWICE-SKZ/`

## `.gitignore` 說明

專案的 [`.gitignore`](.gitignore) 已排除以下內容，避免誤傳不必要的檔案或機密：

- **套件目錄**：`node_modules/`、`.pnp*`
- **建置產物**：`dist/`、`dist-ssr/`、`build/`、`*.local`
- **紀錄與暫存檔**：`logs/`、`*.log`、`npm-debug.log*`、`.cache/`、`.vite/`、`coverage/`、`*.tsbuildinfo`、`tmp/`、`temp/`、`*.tmp`、`*.bak`、`*.swp`
- **環境變數與隱私金鑰**：`.env`、`.env.*`（保留 `.env.example`）、`*.pem`、`*.key`、`*.p12`、`*.pfx`、`*.crt`、`*.secret`、`secrets.*`、`service-account*.json`
- **編輯器與作業系統設定檔**：`.vscode/*`（保留 `extensions.json` 與 `settings.example.json`）、`.idea/`、`.DS_Store`、`Thumbs.db`、`Desktop.ini`

> **注意**：`package-lock.json` **不可**加入 `.gitignore`，需提交至 Git 以確保 GitHub Actions 中的 `npm ci` 與快取能正常運作。

## 維護變更紀錄

- **精簡並重整 `package.json`**：
  - 更新專案名稱為 `fans-twice-skz`、補上 `description` 與 `engines`（`node >= 20`）。
  - 僅保留程式碼實際使用的執行期套件（`react`、`react-dom`），將 `vite`、`@vitejs/plugin-react`、`@tailwindcss/vite` 移至 `devDependencies`。
  - 移除專案未使用的範本套件：`@google/genai`、`express`、`@types/express`、`dotenv`、`tsx`、`esbuild`、`autoprefixer`、`lucide-react`、`motion`。
  - 新增 `typecheck` 腳本，並將 `clean` 改寫為跨平台 Node.js 指令（相容 Windows PowerShell / cmd）。
- **調整 `vite.config.ts`**：
  - 新增 `base: process.env.VITE_BASE_PATH || './'`，相容本機預覽與 GitHub Pages 子路徑部署。
  - 將 `__dirname` 改為 `import.meta.dirname`，消除 Vite 8 設定載入警告。
- **新增 GitHub Pages 自動部署**：建立 `.github/workflows/deploy.yml`。
- **完善 `.gitignore`**：補齊快取、暫存、編輯器、作業系統與機密憑證忽略規則。
- **驗證結果**：`npm install`（0 vulnerabilities）、`npm run typecheck`、`npm run build`、`npm run clean` 與本機 `vite` 開發伺服器 HTTP 200 皆已通過。
