# AniGuess

日本制作アニメを中心に、2種類のアニメ推理ゲームを提供するプロジェクトです。

- **アニメアキネーター**：プレイヤーが思い浮かべた作品を質問で推理する
- **逆アニメアキネーター**：システムが選んだ作品について、プレイヤーが自由入力で質問して推理する

## 公開ページ

- トップページ：https://the-rascal-of-sakurasou.github.io/aniguess/
- ログイン・新規登録：https://the-rascal-of-sakurasou.github.io/aniguess/auth.html
- 管理画面：https://the-rascal-of-sakurasou.github.io/aniguess/admin.html

## 技術構成

- フロントエンド：GitHub Pages / HTML / CSS / JavaScript
- 認証・データベース：Supabase
- 主要データ源：メディア芸術データベース（MADB）
- 補完データ源：Wikidata（作品IDで照合できる情報を中心に利用）
- 推理方式：作品メタデータを利用した独自アルゴリズム

AniList APIは使用しません。

## データの出典と利用上の注意

### MADB

国立アートリサーチセンター「メディア芸術データベース」のアニメ分野データを基礎データとして利用します。

- データベース：https://mediaarts-db.artmuseums.go.jp/
- 利用条件：https://mediag.bunka.go.jp/madb_lab/user_terms/
- LOD・SPARQL案内：https://mediag.bunka.go.jp/madb_lab/lod/
- データセット：https://github.com/mediaarts-db/dataset

出典：国立アートリサーチセンター「メディア芸術データベース」
データを編集・加工して利用する場合は、その旨を明記します。画像・肖像・商標など第三者の権利が関係する情報は、データセット自体の利用条件とは別に確認します。

### Wikidata

- データアクセス：https://www.wikidata.org/wiki/Wikidata:Data_access
- SPARQL：https://query.wikidata.org/

Wikidataの情報はMADB IDなどの識別子で照合し、タイトルだけで別作品を統合しない方針です。WikidataのデータはCC0ですが、外部リンク先の画像等には別の利用条件があるため、画像はライセンス情報を確認してから扱います。

## 重複防止の設計

- `anime_works`：ゲームで扱う作品の正規レコード
- `anime_work_sources`：MADB・Wikidataなど各データ源のIDと正規作品IDの対応表
- 同一データ源のIDは `(source, source_id)` の一意制約で二重登録を防止
- 別データ源の作品は、識別子で一致を確認してから既存作品に紐付ける
- タイトルが同じだけでは自動統合しない。TV版・OVA版・劇場版・リメイクなどは別作品として扱う
- あいまいな候補は自動統合せず、確認対象にする

## Supabase

- Dashboard: https://supabase.com/dashboard/project/ztyngkrthfwtguuoxrwg
- Project URL: https://ztyngkrthfwtguuoxrwg.supabase.co
- Edge Functions: `sync-madb-catalog`, `sync-wikidata-enrichment`

### 認証・管理

- メールアドレス・パスワードによる新規登録とログイン
- Supabase Authのセッション維持
- 新規登録時のプロフィール自動作成
- 管理者フラグは利用者自身では変更不可
- 管理画面とデータ同期は管理者のみ利用可能

### MADBカタログ同期

`sync-madb-catalog` は管理者のみ実行でき、1回あたり最大50件をMADBから取得します。取得した作品情報を `anime_works` に登録・更新し、各MADB IDを `anime_work_sources` に記録します。

`sync-wikidata-enrichment` は管理者のみ実行でき、1回あたり最大25件についてMADB IDを使ってWikidataと照合します。英語タイトル・公式サイト・公開日・話数など、既存データにない情報だけを補完します。Wikidataの画像ファイル名はライセンス確認用に記録し、確認前に作品画像として公開しません。

既存の情報を取得元の空欄で上書きしないようにし、出典が不明な段階では日本原産と断定しません。同期は管理画面からバッチ単位で実行します。

## 現在のデータ状況

- 既存作品：325件
- 既存のMADB出典ID対応：325件
- 同一出典IDの重複：0件
- 作品画像：未登録のため、利用条件を確認できる画像データ源の調査が必要
- あらすじ・話数など：追加取得・補完が必要

## 開発状況

- [x] Supabaseプロジェクト作成
- [x] 初期データベース構築
- [x] MADB出典情報用カラム追加
- [x] MADB同期Edge Function作成
- [x] メールアドレス認証画面
- [x] プロフィール自動作成
- [x] 管理者権限の保護
- [x] 管理画面・同期操作画面
- [x] 出典ID対応表の作成と既存325件の移行
- [x] MADB同期時の出典ID対応表への記録
- [x] Wikidata照合・情報補完Edge Function
- [x] 管理画面のWikidata補完操作
- [ ] MADB初回全件同期とデータ検証
- [ ] Wikidata補完の初回実行と検証
- [ ] 画像の利用条件を確認できる取得元の整備
- [ ] ジャンル・制作会社・人物・キャラクター情報の整備
- [ ] 推理アルゴリズム
- [ ] ゲーム画面
