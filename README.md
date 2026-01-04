# Gyuuun!! (これ何でしょう？)

このプロジェクトは [Next.js](https://nextjs.org) で作成された「これ何でしょう？」パーティーゲームです。
スマートフォンの画像をアップロードし、超拡大した一部分を見せて、他の人に当ててもらうゲームです。

## 技術スタック

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Icons:** Lucide React
- **Animation:** Framer Motion
- **Image Handling:** react-easy-crop

## 始め方

開発サーバーを起動します：

```bash
npm run dev
# または
yarn dev
# または
pnpm dev
# または
bun dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いて結果を確認してください。

## 使い方

1. **Home:** ゲームを開始します。
2. **Setup (出題):** 画像をアップロードし、ピンチ・ドラッグ操作で「正解に見せたい部分」を超拡大してセットします。
3. **Game (回答):** 回答者にスマホを渡します。画面には超拡大された部分だけが表示されています。
4. **Reveal (正解発表):** 「正解を見る」ボタンを押すと、アニメーション付きで元の画像に戻り、正解が表示されます。
