# たくぱれっと (taku-pallet2)

マージナルヒーローズ（キャラクターシート倉庫）／ダブルクロス第3版（ゆとシート）の
キャラクターシートURLから、[CCFOLIA](https://ccfolia.com/) 用のチャットパレット・駒データを生成するツールです。

## 開発

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 型チェック + 本番ビルド (dist/)
npm run preview  # ビルド結果をローカルで確認
npm run lint      # oxlint
```

## デプロイ

Vite の静的ビルド (`dist/`) をそのまま配信するだけです。Vercel であれば
Framework Preset を `Vite` にして `npm run build` / 出力先 `dist` を指定してください。
サーバーサイド関数は使っていないので、Node.js ランタイムの設定は不要です。

## 対応シート

- キャラクターシート倉庫（マージナルヒーローズ） — `https://character-sheets.appspot.com/mar/...`
- ゆとシート（ダブルクロス第3版 エフェクト一覧のみ） — `https://yutorize.work/ytsheet/dx3rd/...`

## 構成

```
src/
  components/   UIコンポーネント (PaletteConsole, ToastHost, icons)
  lib/          変換ロジック (ccfolia, mar, dx3, marType, loader, jsonp, toast, utils)
templates/       未使用のVercelサーバーサイドfetchテンプレート（配線されていません）
```
