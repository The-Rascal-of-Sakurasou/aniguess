# AniGuess

日本制作アニメを対象とした、2種類のアニメ推理ゲームです。

- **アニメアキネーター**：プレイヤーが思い浮かべた作品を質問で推理する
- **逆アニメアキネーター**：AIが選んだ作品について、プレイヤーが自由入力で質問して推理する

## 技術構成

- フロントエンド：GitHub Pages / HTML / CSS / JavaScript
- データベース・認証：Supabase
- アニメ情報の一次データ候補：メディア芸術データベース（MADB）
- 推理方式：作品メタデータを利用した独自アルゴリズム（生成AI APIへの依存なし）

## データの出典と利用上の注意

AniGuessでは、国立アートリサーチセンターが提供する「メディア芸術データベース（MADB）」のアニメ分野データを基礎データとして利用します。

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

### MADBカタログ同期

Edge Function `sync-madb-catalog` は、管理者として認証されたユーザーのみ実行できます。1回あたり最大50件を取得・登録し、返された `next_offset` を次回リクエストの `offset` に指定して続きから同期します。

リクエスト例：

```json
{
  "offset": 0,
  "limit": 50
}
```

この関数はまだ初回同期を実行していません。利用前に、ログインユーザーの `profiles.is_admin` を管理者に設定する必要があります。

## 開発状況

- [x] Supabaseプロジェクト作成
- [x] 初期データベース構築
- [x] MADB出典情報用カラム追加
- [x] MADB同期Edge Function作成
- [ ] 管理者認証の設定
- [ ] MADB初回同期とデータ検証
- [ ] 不足情報の追加ソース調査
- [ ] 推理アルゴリズム
- [ ] ゲーム画面
