# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).

# HakoDutch公式サイト｜更新・修正・本番公開 手順書

**プロジェクト：** HakoDutch Official Website  
**開発環境：** Mac / VS Code / Astro / Tailwind CSS  
**公開予定：** GitHub + Cloudflare Pages  
**目的：** 自分でページの追加・文章変更・画像変更・本番公開ができるようにする

---

## 1. 現在のサイト構成

### 使用している技術

| 技術 | 用途 |
|---|---|
| Astro | Webサイトの構築 |
| Tailwind CSS | デザイン・レイアウト |
| Git | 変更履歴の管理 |
| GitHub | ソースコードの保存 |
| Cloudflare Pages | Webサイトの公開 |

### フォルダ構成

```text
afraid-ablation/
├── public/
│   └── images/
│       └── hero.jpg
│
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Footer.astro
│   │   ├── SectionHeading.astro
│   │   └── PageHero.astro
│   │
│   ├── layouts/
│   │   └── Layout.astro
│   │
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── lesson.astro
│   │   ├── team.astro
│   │   ├── achievements.astro
│   │   ├── events.astro
│   │   ├── news.astro
│   │   └── contact.astro
│   │
│   └── styles/
│       └── global.css
│
├── astro.config.mjs
└── package.json
```

### 各ファイルの役割

| ファイル | 役割 |
|---|---|
| `index.astro` | HOMEページ |
| `about.astro` | HakoDutchの紹介 |
| `lesson.astro` | レッスン案内 |
| `team.astro` | Hi!JEXの紹介 |
| `achievements.astro` | 大会実績・活動実績 |
| `events.astro` | イベント情報 |
| `news.astro` | お知らせ |
| `contact.astro` | お問い合わせ |
| `Header.astro` | 全ページ共通のヘッダー |
| `Footer.astro` | 全ページ共通のフッター |
| `PageHero.astro` | 各ページ上部の共通パーツ |
| `Layout.astro` | 全ページ共通の土台 |
| `global.css` | サイト全体のCSS |

※フォルダ構成は現時点で確認できている内容。今後、機能追加に合わせて整理する。

---

## 2. 作業を始める方法

### ① VS Codeでプロジェクトを開く

VS Codeを起動し、`afraid-ablation` フォルダを開く。

### ② ターミナルを開く

VS Code上部のメニューから、

「ターミナル」→「新しいターミナル」

を選択する。

### ③ 開発サーバーを起動する

```bash
npm run dev
```

ターミナルに表示されたURLをブラウザで開く。

```text
http://localhost:4321/
```

これでローカルのサイトを確認できる。

**終了するとき：** ターミナルで `Control + C` を押す。

---

## 3. 各ページの修正方法

### HOMEを変更する

編集するファイル：

```text
src/pages/index.astro
```

HOMEの文章・見出し・リンク・セクション構成などを変更する。

### ABOUTを変更する

```text
src/pages/about.astro
```

HakoDutchの設立背景、理念、活動内容などを編集する。

### LESSONを変更する

```text
src/pages/lesson.astro
```

レッスン内容、対象年齢、料金、時間割、体験案内などを編集する。

### TEAMを変更する

```text
src/pages/team.astro
```

Hi!JEXの紹介、メンバー、活動内容などを編集する。

### ACHIEVEMENTSを変更する

```text
src/pages/achievements.astro
```

大会結果、受賞歴、全国大会出場、活動実績などを編集する。

### EVENTSを変更する

```text
src/pages/events.astro
```

イベントの開催情報、参加方法、過去イベントなどを編集する。

### NEWSを変更する

```text
src/pages/news.astro
```

最新のお知らせや活動報告などを編集する。

### CONTACTを変更する

```text
src/pages/contact.astro
```

問い合わせ方法、Instagramへのリンクなどを編集する。

---

## 4. 共通部分を変更する方法

### ヘッダー

```text
src/components/Header.astro
```

サイト全体のナビゲーション、ロゴ、メニューなどを変更する。

ここを変更すると全ページに反映される。

### フッター

```text
src/components/Footer.astro
```

SNSリンク、コピーライト、サイト内リンクなどを変更する。

### 各ページの上部

```text
src/components/PageHero.astro
```

各ページで共通して使っているタイトル部分を変更する。

### サイト全体の設定

```text
src/layouts/Layout.astro
```

全ページ共通の読み込み、タイトル、説明文、ヘッダー、フッターなどを管理する。

### CSS・デザイン

```text
src/styles/global.css
```

サイト全体の基本設定や共通スタイルを変更する。

※デザインを大きく変更する場合は、各ページの `.astro` ファイル内にあるTailwind CSSのクラスも確認する。

---

## 5. 写真・画像を変更する方法

画像は以下のフォルダに保存する。

```text
public/images/
```

例えば、新しい画像を追加する場合：

```text
public/images/
├── hero.jpg
├── team.jpg
├── lesson.jpg
└── event.jpg
```

ページ内では以下のように指定する。

```html
<img src="/images/team.jpg" alt="HakoDutchのチーム写真">
```

### 画像変更の手順

1. 使用したい画像を用意する。
2. `public/images/` に保存する。
3. `.astro` ファイル内の画像パスを変更する。
4. ブラウザで表示を確認する。

画像のファイル名を変更した場合は、ページ内の画像パスも変更すること。

---

## 6. 新しいページを追加する方法

例えば「PRICE」というページを追加する場合。

### ① ファイルを作成

```text
src/pages/price.astro
```

### ② ページの基本構造を作る

```astro
---
import Layout from '../layouts/Layout.astro';
import PageHero from '../components/PageHero.astro';
---

<Layout title="PRICE | HAKODUTCH">
  <main>
    <PageHero
      eyebrow="LESSON PRICE"
      title="PRICE"
      description="レッスン料金のご案内。"
    />

    <section class="section">
      <div class="container">
        <h2>料金案内</h2>
        <p>ここに料金情報を追加する。</p>
      </div>
    </section>
  </main>
</Layout>
```

### ③ ヘッダーにリンクを追加

```text
src/components/Header.astro
```

PRICEへのリンクを追加する。

```html
<a href="/price">PRICE</a>
```

### ④ ブラウザで確認

```text
http://localhost:4321/price
```

Astroでは `src/pages/` にファイルを作成すると、そのファイル名をもとにURLが作られる。

---

## 7. 修正した内容を本番公開する前に確認する

作業が終わったら、必ず以下を実行する。

### ① サイトをローカルで確認

```bash
npm run dev
```

確認すること：

- HOMEが表示される
- 全ページが表示される
- リンクが正しく動く
- 画像が表示される
- スマートフォンでも崩れていない
- ヘッダー・フッターが正常に表示される

### ② 本番用のビルド確認

```bash
npm run build
```

エラーが出ずに終了すれば、公開用ファイルの生成に成功。

生成されたファイルは `dist/` に出力される。

エラーが出た場合は、公開せずに修正する。

---

## 8. GitHubに保存する方法

GitHubはソースコードの保存場所として使う。

### ① 現在の変更状況を確認

```bash
git status
```

### ② 変更したファイルを登録

```bash
git add .
```

### ③ 変更内容を記録

```bash
git commit -m "Update website"
```

変更内容に合わせてコメントを変えてもよい。

例：

```bash
git commit -m "Update lesson page"
git commit -m "Add new achievements"
git commit -m "Replace hero image"
```

### ④ GitHubへ送信

```bash
git push
```

初回の接続がまだの場合は、先にGitHubリポジトリの作成と接続が必要。

初回接続時は、GitHubで作成したリポジトリのURLを使う。

```bash
git remote add origin https://github.com/ユーザー名/リポジトリ名.git
git branch -M main
git push -u origin main
```

※すでに `origin` が設定されている場合は、`git remote add origin` を繰り返さないこと。

※このプロジェクトはローカルGitの初期化と最初のコミットまでは完了。GitHubへの初回送信は未完了。

---

## 9. Cloudflare Pagesで本番公開する方法

GitHubとCloudflare Pagesを連携すると、GitHubに変更を送るたびに自動でサイトが更新される。

### ① GitHubリポジトリを準備

GitHubにプロジェクトを保存しておく。

### ② Cloudflareにログイン

```text
https://dash.cloudflare.com/
```

### ③ Pagesのプロジェクトを作成

1. Workers & Pagesを開く。
2. Create applicationを選択。
3. Pagesを選択。
4. GitHubリポジトリを接続する。
5. 対象のHakoDutchプロジェクトを選ぶ。

### ④ ビルド設定

以下の設定にする。

| 設定項目 | 入力内容 |
|---|---|
| Framework preset | Astro |
| Production branch | main |
| Build command | npm run build |
| Build output directory | dist |
| Root directory | /（プロジェクト直下） |

### ⑤ Save and Deploy

設定を保存し、デプロイを開始する。

成功するとCloudflareから公開URLが発行される。

例：

```text
https://プロジェクト名.pages.dev
```

### ⑥ 本番サイトを確認

- HOMEが表示される
- 全ページが開ける
- 画像が表示される
- スマートフォンで問題がない
- リンクが正しく動く

問題がなければ公開完了。

---

## 10. 2回目以降の更新方法

一度CloudflareとGitHubを連携すれば、基本的に次の作業だけでよい。

```bash
# 変更内容を確認
git status

# 変更を登録
git add .

# 変更を記録
git commit -m "Update website"

# GitHubへ送信
git push
```

GitHubへの送信後、Cloudflareが自動でビルド・公開する。

Cloudflareのダッシュボードでデプロイが成功したことを確認してから、本番サイトを開く。

---

## 11. トラブルが起きたとき

### サイトが表示されない

- `npm run dev` が起動しているか確認
- URLが `http://localhost:4321/` になっているか確認
- ターミナルにエラーが出ていないか確認

### 画像が表示されない

- 画像が `public/images/` にあるか確認
- ファイル名の大文字・小文字が一致しているか確認
- 画像パスが `/images/ファイル名.jpg` になっているか確認

### 本番公開に失敗した

- `npm run build` を実行してエラーを確認
- GitHubに変更が送信されているか確認
- Cloudflareのデプロイログを確認

### 変更前の状態に戻したい

GitHubに保存した過去のコミットを確認し、必要に応じて元に戻す。

不慣れなうちは、無理にコマンドで戻さず、変更前のファイルをバックアップしてから修正する。

---

## 12. 公開前チェックリスト

### サイト内容

- [ ] HOMEの内容が完成している
- [ ] ABOUTの内容が完成している
- [ ] LESSONの内容が完成している
- [ ] TEAMの内容が完成している
- [ ] ACHIEVEMENTSの内容が完成している
- [ ] EVENTSの内容が完成している
- [ ] NEWSの内容が完成している
- [ ] CONTACTの内容が完成している

### 機能

- [ ] ヘッダーのリンクが正常
- [ ] スマートフォンメニューが正常
- [ ] フッターのリンクが正常
- [ ] 全ページのURLが正常
- [ ] 画像が正常に表示される
- [ ] 問い合わせ方法が機能する

### 公開

- [ ] `npm run build` が成功
- [ ] GitHubに最新コードが保存されている
- [ ] Cloudflareのデプロイが成功
- [ ] 本番URLで全ページを確認した

---

## 13. 今後追加する予定の機能

| 機能 | 内容 | 優先度 |
|---|---|---|
| 実績データ管理 | 大会名・日付・結果・写真を整理して追加しやすくする | 高 |
| NEWS管理 | お知らせを追加・更新しやすくする | 高 |
| EVENTS管理 | イベント情報を整理する | 高 |
| 問い合わせ導線 | Instagramや問い合わせ先への誘導 | 高 |
| Instagram連携 | 最新投稿をHOMEに表示する | 後回し |
| SEO設定 | 検索結果に表示されるタイトル・説明文などを整える | 中 |
| 独自ドメイン | HakoDutchの公式ドメインを設定する | 中 |

---

## 公式ドキュメント

- Astro：https://docs.astro.build/
- AstroのCloudflare公開ガイド：https://docs.astro.build/en/guides/deploy/cloudflare/
- Cloudflare Pages：https://developers.cloudflare.com/pages/
- GitHub：https://docs.github.com/

**運用の基本ルール：**

「ローカルで修正 → ブラウザで確認 → ビルド確認 → GitHubへ保存 → Cloudflareで公開確認」

この流れを守れば、日々の更新を自分で進められる。