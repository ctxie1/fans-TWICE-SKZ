# 本機圖片放置資料夾（`public/images/`）

請將從原本設計畫面或 AI Studio 另存下來的 **15 張圖片** 放入此資料夾，並依下表命名（預設副檔名為 `.png`）：

| 檔名 | 用途 |
| --- | --- |
| `twiceCandybong.png` | TWICE 官方手燈（CANDYBONG） |
| `skzNachimbong.png` | Stray Kids 官方手燈（NACHIMBONG） |
| `twiceLovelySheet.png` | TWICE LOVELY 虛擬角色 sprite sheet（9 宮格） |
| `skzSkzooSheet.png` | Stray Kids SKZOO 虛擬角色 sprite sheet（8 宮格） |
| `fanchantMegaphone.png` | 應援喇叭示意圖 |
| `concertCrowd.png` | 演唱會光海背景圖 |
| `twiceAlbumCover.png` | TWICE 專輯封面圖 |
| `skzAlbumCover.png` | Stray Kids 專輯封面圖 |
| `twicePhotoSheet.png` | TWICE 成員照 sprite sheet |
| `skzPhotoSheet.png` | Stray Kids 成員照 sprite sheet |
| `twiceGroupPhoto.png` | TWICE 團體照 |
| `skzGroupPhoto.png` | Stray Kids 團體照 |
| `twiceStickerBanner.png` | TWICE 貼紙橫幅圖 |
| `skzStickerBanner.png` | Stray Kids 貼紙橫幅圖 |
| `twiceCandybong9Chart.png` | TWICE CANDYBONG 9 色應援圖表 |

> **小提示**：
> - 若你下載的圖片是 `.jpg` 或 `.webp`，只要直接告訴我哪些檔案副檔名不同，我就會同步更新 `src/data/assets.ts`。
> - 圖片放入此資料夾後，建置時 Vite 會自動將它們複製到 `dist/images/`，本機預覽與 GitHub Pages 子路徑都能正常顯示。
> - 放好後記得 `git add public/images` 並 commit、push 到 GitHub。
