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


## v4 update
- Ingredient catalog expanded from 36 to 70 items.
- The attached `index.html` supplied by the project owner is used verbatim.
- New ingredients currently reuse the closest existing ingredient image as a temporary visual reference where a dedicated photo is not yet available. This avoids showing a misleading unrelated photo as a supposedly exact product photo.
- Ingredient weights are estimates and should be calibrated against actual store portions.


## v5 visual update
- Ingredient images have been softened into a lightly stylized, illustration-like treatment.
- All 70 ingredient entries now point to their own image asset.
- Removed the small soup-bowl symbol from the summary heading for a simpler interface.
- The page header remains typographic with no Malatang hero photograph.


## v6 ingredient list update
- Renamed 豆腐 to 絹豆腐.
- Removed 鴨肉, 魚板（フィッシュケーキ／なると）, and うどん.
- Added ブンモジャ, サーカス（魚卵）, and サーカス（カニ）.
- Total ingredient count remains 70.
- Added ingredient weights are provisional estimates; dedicated illustrations for the new ingredients should be refined with the next image batch.


## v7 ingredient-list update
- Black hanpen (黒はんぺん) is excluded. The existing ingredient master did not contain a black-hanpen entry; regular hanpen remains.
- The current ingredient master contains 70 entries: vegetables 18, meat 10, dumplings/fish cakes 16, egg/tofu 11, noodles/mushrooms 15.
- `reference/watercolor_ingredient_style_reference.png` is included as the approved visual direction.
- Note: this reference is an overview illustration, not 69 separate per-ingredient image files. Existing individual app image assets remain in place until the exact individual watercolor illustrations are produced and mapped.


## v8 — individual watercolor ingredient images
- Replaced the active image path for all 70 ingredients with individual WebP assets.
- The artwork follows the approved soft watercolor / colored-pencil style on white.
- Each ingredient has its own file under `images/` and is referenced from `data/ingredients.json`.
- The illustrations are stylized ingredient icons, not photographs or official product images.
- A few visually similar ingredients use representative illustrations; ingredient names, estimated weights, and calculator behavior are unchanged.


## v9 — unified illustration sizing and presentation
- Normalized all 70 ingredient image canvases by trimming excess white margins and scaling the painted subject to a consistent, larger footprint.
- Applied a subtle softening/color adjustment to reduce hard digital edges while retaining the watercolor-like texture.
- Increased the image display window and changed the image element to fill the available display area with `object-fit: contain`.
- Updated both desktop and mobile image viewport heights.
