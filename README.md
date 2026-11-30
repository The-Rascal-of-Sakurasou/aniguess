# AniGuess

アニメ作品を質問と推理で当てる、2種類のゲームを開発するプロジェクトです。

- **アニメアキネーター**：プレイヤーが思い浮かべた作品を、ゲームが質問して推理する
- **逆アニメアキネーター**：ゲームが選んだ作品について、プレイヤーが自由に質問して推理する

## 公開ページ

https://the-rascal-of-Sakurasou.github.io/aniguess/

## 基本方針

- アカウント登録・ログインは不要
- 公開サイトに管理画面を設置しない
- 利用者はトップページからそのままゲームを利用できる
- AniList APIは使用しない
- デザインは一般的な日本語Webサービスを参考に、装飾を抑えたシンプルなものにする
- PC・スマートフォン・タブレットに対応する

## 技術構成

- フロントエンド：GitHub Pages / HTML / CSS / JavaScript
- データベース：Supabase
- 主要データ源：メディア芸術データベース（MADB）
- 補完データ源：Wikidata
- 推理方式：作品メタデータを利用した独自アルゴリズム

## データ収集・重複防止

作品数と作品情報をできるだけ増やしつつ、同一作品の重複登録を防ぎます。

- MADBの作品識別子を出典IDとして保持する
- WikidataはMADB IDなどの識別子を使って照合する
- タイトル文字列が一致するだけでは自動統合しない
- TV版・OVA版・劇場版・リメイクなど、別作品として扱うべきものは分ける
- 識別結果が曖昧な場合は自動統合せず、確認対象にする
- 既存の325作品を維持し、既存データを消さずに補完する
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

Wikidataの構造化データはCC0です。ただし、Wikidataに登録された画像や外部リンク先の素材は個別の利用条件を確認します。画像はライセンス確認前に自動公開しません。

## データベース

Supabase project: `ztyngkrthfwtguuoxrwg`

主なテーブル：

- `anime_works`：ゲームで扱う正規作品データ
- `anime_work_sources`：MADBなど外部データ源のIDと正規作品IDの対応
- `anime_genres` / `anime_work_genres`：ジャンル
- `anime_studios` / `anime_work_studios`：制作会社
- `anime_people` / `anime_work_staff`：人物・スタッフ
- `anime_characters` / `anime_work_characters`：キャラクター
- `anime_relations`：作品間の関係

データ同期や保守は公開サイトの画面とは分離し、利用者向けページに管理機能を置きません。サービスキーなどの秘密情報をブラウザ側に置かないこと。

## 現在の確認済みデータ状況

直近のデータベース確認時点：

- MADB由来の作品：325件
- 作品画像URLが登録された作品：0件
- あらすじ登録済み：1件
- 話数登録済み：4件

上記は取得・補完が必要な項目です。件数は同期・検証後に更新します。

## 開発状況

- [x] Supabaseプロジェクト作成
- [x] 初期データベース構築
- [x] MADB出典情報用カラム追加
- [x] MADB同期Edge Function作成
- [x] 出典ID対応表の作成と既存作品の移行
- [x] Wikidata照合・情報補完Edge Function作成
- [x] 公開サイトからログイン・新規登録機能を除去
- [x] 公開サイトから管理画面を除去
- [ ] MADB初回全件同期とデータ検証
- [ ] Wikidata補完の実行と検証
- [ ] 画像の利用条件を確認できる取得元の整備
- [ ] ジャンル・制作会社・人物・キャラクター情報の整備
- [ ] 推理アルゴリズム
- [ ] アニメアキネーター画面
- [ ] 逆アニメアキネーター画面
- [ ] ゲーム動作テスト
