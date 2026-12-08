# 麻辣湯シミュレーター

## 起動方法
このフォルダでローカルHTTPサーバーを起動します。

```bash
python -m http.server 8000
```

ブラウザで http://localhost:8000/ を開いてください。

## GitHub Pagesへの公開
リポジトリ直下に `index.html` が来るようにファイルを配置し、Settings → Pages → Deploy from a branch → `main` / `/(root)` を選択します。

## 画像の差し替え
`images/` 内のWebP画像を差し替えるか、`data/ingredients.json` の `image` パスを変更してください。画像表示は全体が見える `contain` 方式です。
