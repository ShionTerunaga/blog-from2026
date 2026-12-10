# TERUSI Blog

Vueの単一ファイルコンポーネントを使い、Ox ContentとViteで静的生成するブログです。トップページと記事のOGP画像は、VueのテンプレートをPlaywrightのChromiumで撮影して1200 × 630のPNGに生成します。

## ローカル開発

Node.js 24.22以降の24系、または26.12以降とpnpmを使用します。

```sh
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

開発サーバーは `http://localhost:4321` で起動します。記事は `src/content/blog/` にMarkdownまたはMDXで置き、frontmatterに `title`、`description`、`pubDate` を指定します。 `updatedDate` と `heroImage` は任意です。

## ビルド

```sh
pnpm type-check
pnpm build
pnpm preview
```

型チェックには Vize を使います。公開ディレクトリは `dist/` です。記事は `/blog/<slug>/`、OGP画像は `/og/<slug>.png`、RSSは `/rss.xml` に出力します。公開先のURLを変更する場合は、ビルド時に `SITE_URL` を指定してください。

Cloudflare Pages のビルドコマンドは `npm run build`、出力ディレクトリは `dist` です。ビルドは Playwright の Chromium ヘッドレスシェルを用意してから静的生成を実行します。Pages が使う Node.js のバージョンは `.node-version` で指定しています。

ブログの元のテーマは [Bear Blog](https://github.com/HermanMartinus/bearblog/) をベースにしています。
