# E91 / ZRun JieLi diagnostic v0.1

E91実機で確認された GATT 構成 (AE00/AE01/AE02 + c2e6fd00/FD01..FD05 + Battery) を対象にした読み取り専用のWeb Bluetooth診断ページです。

## 実装済み
- Web Bluetooth接続
- AE02 / FD01 / FD03 / FD05 notify
- JieLi相互認証
- 認証暗号の実機由来テストベクタ自己試験
- RCSP target info (0x03)
- RCSP sys info (0x07)
- Standard Battery Service読み出し
- raw/FE/Qix通知ログ

## 未実装
- 画像/GIF/AVI upload
- filesystem write
- OTA / firmware update / raw flash

`index.html`, `app.js`, `jl-auth.js`, `app.css` を同じHTTPSサイトへ配置してください。
