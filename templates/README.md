# templates/

このディレクトリはビルド・デプロイの対象外です（`tsconfig` の `include` にも `vite` の解決パスにも入っていません）。

## vercel-fetch-proxy.example.ts

現状、キャラクターシート倉庫（マージナルヒーローズ）・ゆとシート（DX3rd）とも
ブラウザから直接 `fetch` できるため、サーバーサイド経由のプロキシは使っていません。

将来、参照先が CORS 非対応になった場合や、CORS 非対応の新しいシート形式に
対応する場合のために、Vercel Serverless Function のひな形だけ置いています。
使い方はファイル冒頭のコメントを参照してください。
