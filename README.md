# anime-random-draw

アニメ作品の公式サイトをランダムに抽選し、自動転送するサービスです。

## 仕組み

- GitHub Pagesで静的ページを公開します。
- ページを開くと、収録データから1作品をランダムに選び、公式サイトへ自動転送します。
- 転送には `window.location.replace()` を使い、抽選ページをブラウザー履歴に残しにくくしています。
- GitHub Actionsが週1回Wikidataの情報を取得し、公式サイトURLの到達確認後にデータを更新します。

## 公開設定

GitHubの **Settings → Pages** で、Build and deployment を **Deploy from a branch**、Branch を **main**、Folder を **/(root)** に設定してください。

## データ更新

GitHubの **Actions → Update anime official websites → Run workflow** から手動実行できます。週次更新も設定済みです。

## データの扱いと注意点

- 作品候補はWikidataの「anime」分類と公式ウェブサイトプロパティ（P856）を基に取得します。
- URLへのHTTP到達確認は行いますが、HTTP応答だけで運営主体や公式性を完全に証明することはできません。Wikidataの登録内容自体もコミュニティ編集です。
- URLの応答拒否・タイムアウトなどにより、実際には閲覧可能なサイトが収録されない場合があります。
- 作品名はWikidataに日本語ラベルがあるものを対象にします。
- GitHub Pagesは静的ホスティングです。そのため本サービスはブラウザー側のJavaScriptで転送します。HTTP 302を返すサーバーサイド転送ではありません。

## 技術構成

GitHub Pages / GitHub Actions / Python / Wikidata SPARQL
