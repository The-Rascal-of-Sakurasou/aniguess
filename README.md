# AniGuess

日本制作アニメを対象とした、2種類のアニメ推理ゲームです。

- **アニメアキネーター**：プレイヤーが思い浮かべた作品を質問で推理する
- **逆アニメアキネーター**：システムが選んだ作品について、プレイヤーが自由入力で質問して推理する

## 公開ページ

- トップページ：https://the-rascal-of-sakurasou.github.io/aniguess/
- ログイン・新規登録：https://the-rascal-of-sakurasou.github.io/aniguess/auth.html
- 管理画面：https://the-rascal-of-sakurasou.github.io/aniguess/admin.html

## 技術構成

- フロントエンド：GitHub Pages / HTML / CSS / JavaScript
- 認証・データベース：Supabase
- アニメ情報の一次データ候補：メディア芸術データベース（MADB）
- 推理方式：作品メタデータを利用した独自アルゴリズム（生成AI APIへの依存なし）

## データの出典と利用上の注意

AniGuessでは、国立アートリサーチセンターが提供する「メディア芸術データベース（MADB）」のアニメ分野データを基礎データとして利用する設計です。

出典：国立アートリサーチセンター「メディア芸術データベース」
https://mediaarts-db.artmuseums.go.jp/

MADB Labの利用条件・データセットの案内：
- https://mediag.bunka.go.jp/madb_lab/user_terms/
- https://mediag.bunka.go.jp/madb_lab/lod/
- https://github.com/mediaarts-db/dataset

データを編集・加工して利用する場合は、その旨を明記します。画像、肖像、商標など第三者の権利が関係する情報は、データセットの再利用条件とは別に確認します。

AniList APIは、大量収集およびデータ保存用途が禁止されているため、AniGuessの一括カタログ取り込み元には使用しません。

## Supabase

- Dashboard: https://supabase.com/dashboard/project/ztyngkrthfwtguuoxrwg
- Project URL: https://ztyngkrthfwtguuoxrwg.supabase.co
- Edge Function: `sync-madb-catalog`

### 認証

- メールアドレス・パスワードによる新規登録とログイン
- Supabase Authのセッション維持
- 新規登録時のプロフィール自動作成
- 管理者フラグは利用者自身では変更不可
- 管理画面とデータ同期は管理者のみ利用可能
- `profiles` は本人の行だけ参照可能。匿名ユーザーには公開しない

### MADBカタログ同期

Edge Function `sync-madb-catalog` は、管理者として認証されたユーザーのみ実行できます。1回あたり最大50件を取得・登録し、返された `next_offset` を次回リクエストの `offset` に指定して続きから同期します。

初回同期はまだ実行していません。同期前に、最初の管理者アカウントを手動で指定する必要があります。

## 開発状況

- [x] Supabaseプロジェクト作成
- [x] 初期データベース構築
- [x] MADB出典情報用カラム追加
- [x] MADB同期Edge Function作成
- [x] メールアドレス認証画面
- [x] プロフィール自動作成
- [x] 管理者権限の保護
- [x] 管理画面・同期操作画面
- [ ] Supabaseのメール確認リダイレクト設定
- [ ] 最初の管理者アカウント設定
- [ ] MADB初回同期とデータ検証
- [ ] 不足情報の追加ソース調査
- [ ] 推理アルゴリズム
- [ ] ゲーム画面
