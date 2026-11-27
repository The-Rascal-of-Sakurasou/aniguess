# Anime Random Draw

AniListに登録されたアニメ作品から、公式サイトとして登録されたリンクをランダムに1件選び、転送するサービスです。

## 仕組み

- GitHub Pagesで公開する静的サイトです。
- GitHub ActionsがAniList GraphQL APIからアニメ作品を取得します。
- AniListの作品形式がアニメである作品だけを対象にします。
- AniListの外部リンクのうち、種別が `OFFICIAL` のリンクだけを抽選対象にします。
- 抽選対象がない場合は、転送せず案内文を表示します。

## データ

- `data/anime-candidates.json`: AniListから取得した候補作品カタログ。目標は10,000作品です。
- `data/anime-sites.json`: AniListで公式サイトリンク（`OFFICIAL`）として登録されているリンクの抽選用データです。
- 作品ID・タイトル・公式サイトURLの出典はAniList GraphQL APIに統一します。
- Wikidataなど、別の作品情報APIは使用しません。
- 10,000件に届かない場合も、取得できた実数を記録し、水増ししません。

## 更新

GitHubの **Actions → Import AniList anime candidates → Run workflow** から手動実行できます。取得処理の変更時にも実行されます。

## 技術構成

GitHub Pages / GitHub Actions / Python / AniList GraphQL API
