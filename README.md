# AniGuess

アニメ作品を質問と推理で当てるゲームを開発するプロジェクトです。

## 公開ページ

https://the-rascal-of-Sakurasou.github.io/aniguess/

## 基本方針

- アカウント登録・ログイン不要
- 公開サイトに管理画面を設置しない
- 無料運営を基本とする
- PC・スマートフォン・タブレットに対応
- 日本語・英語の表示に対応
- 作品・キャラクターのデータを継続的に拡充する
- 同一作品の重複登録を防止する

## ゲーム構想

- **アニメ画像クイズ**：作品画像を見て、4択から作品名を当てる
- **アニメアキネーター**：プレイヤーが思い浮かべた作品を、質問によって推理する
- **逆アニメアキネーター**：ゲームが選んだ作品について、プレイヤーが質問して推理する

まず画像クイズを動作させ、作品データ・キャラクターデータの拡充に合わせて推理モードを追加します。

## 技術構成

- フロントエンド：GitHub Pages / HTML / CSS / JavaScript
- データベース：Supabase
- 作品情報の主な出典：メディア芸術データベース（MADB）
- 作品情報の補完：Wikidata
- 作品画像：AniList GraphQL API
- 推理方式：作品メタデータを利用した独自アルゴリズム

## 作品画像（AniList）

- AniList APIは作品画像の取得に使用する
- 出題時に必要な作品だけを検索し、画像を表示する
- タイトルの完全一致（正規化後）を確認できた画像だけを採用する
- 画像URLや作品データを大量に収集・複製する用途には使用しない
- APIのレート制限・利用規約を守る
- AniList非公式プロジェクトであり、AniListとの提携を示すものではない

API endpoint: https://graphql.anilist.co

## データ収集・重複防止

- MADBの作品識別子を出典IDとして保持する
- WikidataはMADB IDなどの識別子を使って照合する
- タイトル文字列が一致するだけでは自動統合しない
- TV版・OVA版・劇場版・リメイクなど、別作品として扱うべきものは分ける
- 識別結果が曖昧な場合は自動統合しない
- 既存データを消さずに補完する
- 取得元が空欄の情報で、既存の値を上書きしない
- 出典・ライセンス・帰属表示の情報を作品データと一緒に管理する

## データ出典と利用上の注意

### MADB

- データベース：https://mediaarts-db.artmuseums.go.jp/
- 利用条件：https://mediag.bunka.go.jp/madb_lab/user_terms/
- LOD・SPARQL：https://mediag.bunka.go.jp/madb_lab/lod/
- データセット：https://github.com/mediaarts-db/dataset

出典：国立アートリサーチセンター「メディア芸術データベース」。
データの利用条件を守り、編集・加工した場合はその旨を明記します。

### Wikidata

- データアクセス：https://www.wikidata.org/wiki/Wikidata:Data_access
- SPARQL：https://query.wikidata.org/

Wikidataの構造化データはCC0です。ただし、Wikidataに登録された画像や外部リンク先の素材は個別の利用条件を確認します。

## Supabase

Project ID: ztyngkrthfwtguuoxrwg

主なテーブル：

- anime_works：ゲームで扱う正規作品データ
- anime_work_sources：外部データ源のIDと正規作品IDの対応
- anime_genres / anime_work_genres：ジャンル
- anime_studios / anime_work_studios：制作会社
- anime_people / anime_work_staff：人物・スタッフ
- anime_characters / anime_work_characters：キャラクター
- anime_relations：作品間の関係

公開サイトは読み取り専用とし、サービスロールキーなどの秘密情報をブラウザ側に置かないこと。

## 現在の確認済みデータ状況

直近の確認時点：

- MADB由来の作品：325件
- MADB出典ID：325件（重複なし）
- 作品画像URL登録済み：0件
- あらすじ登録済み：1件
- 話数登録済み：4件
- ジャンル：0件
- キャラクター：0件

## 開発状況

- [x] Supabaseプロジェクト作成
- [x] 初期データベース構築
- [x] MADB同期Edge Function作成
- [x] 出典ID対応表の作成
- [x] Wikidata照合・情報補完Edge Function作成
- [x] 公開サイトからログイン・管理画面を除去
- [x] AniList画像検索を使った4択クイズ画面
- [x] 日本語・英語表示
- [x] スマートフォン対応
- [ ] MADB全件同期とデータ検証
- [ ] Wikidata補完の実行と検証
- [ ] ジャンル・制作会社・人物・キャラクター情報の整備
- [ ] アニメアキネーター
- [ ] 逆アニメアキネーター
- [ ] ゲーム動作テスト・出題品質改善
