# Badge Web BLE v0.7.0

Web Bluetooth から 368x368 デジタルバッジを扱う統合PoCです。2系統のデバイスバックエンドを1つのUIに統合しています。

## 対応バックエンド

### KEIYO / Beambox F1系

- GATT service: `000001f0-0000-1000-8000-00805f9b34fb`
- write: `000001f1-0000-1000-8000-00805f9b34fb`
- notify: `000001f2-0000-1000-8000-00805f9b34fb`
- 静止画: `F1 06` / `type:6` / IMB + JPEG（実機確認済み）
- アニメーション: `F1 05` / `type:5` JPEG-frame container（実機確認済み）
- `type:6 / F1 06` にアニメーションコンテナを与える実験は、実機で先頭フレームのみ静止画表示になることを確認済み

### ZRun / JieLi E91系

- RCSP service: `0000ae00-0000-1000-8000-00805f9b34fb`
  - AE01 Write Without Response
  - AE02 Notify
- Qix/control service: `c2e6fd00-e966-1000-8000-bef9c223df6a`
  - FD02 write
  - FD01/FD03/FD05 notify
- JieLi challenge-response authentication（実機確認済み）
- TargetInfo / SysInfo（実機確認済み）
- Battery: standard 180F read + Qix 0x29/0x27 fallback（Qix経路を実機確認済み）
- JPEG large-file transfer（実機確認済み）
  - CRC-16/XMODEM
  - metadata: `seq + size32BE + crc16BE + filename NUL`
  - E91実機では upstream の random2 付きmetadataを拒否したため、キャプチャ確認済みの random2なし形式を使用
  - chunk 490 bytes / window 3920 bytesを実機確認済み
- アニメーション/動画: JPEG列をMJPEG AVIへ変換して同じlarge-file transferを利用（実装済み・E91実機再生確認待ち）

## E91アニメーション試験

公開されている E87/ZRun 系実装では、動画・GIF・画像列をMJPEG AVIとしてlarge-file transferする実装が存在します。v0.7.0では、既存のGIF/MP4フレーム抽出を共通利用し、生成済み368x368 JPEG列を標準MJPEG AVIへパックします。

AVIビルダーはローカルで `ffprobe` による構造検証を行い、368x368 / MJPEG / 指定fps / 指定フレーム数として認識されることを確認しています。

初回E91実機試験では保守的に900 KiB以下を推奨し、それを超えるAVIは送信をブロックします。まず「ムービングカラーバー / 1秒 / 5〜10fps」で試してください。

## 使い方

HTTPS（または localhost）の静的Webサーバーへこのディレクトリを配置します。Android ChromeなどWeb Bluetooth対応ブラウザを使います。

1. 接続タブでデバイス系統を選択
2. デバイスを選択して接続
3. E91の場合は「E91認証」を実行（画像転送時にも必要なら自動認証）
4. 画像タブでクロップ・JPEG生成・送信
5. アニメーションタブでJPEG列生成・プレビュー・送信

E91の初回アニメーション試験は、ムービングカラーバー 1秒 / 5fps または 10fps / JPEG品質 0.70〜0.82 を推奨します。

## 安全範囲

- OTA / firmware flash / erase は実装していません。
- E91では通常のメディアファイル転送経路だけを使用します。
- 転送中はBLE接続を維持してください。
- E91のアニメーション表示についてはv0.7.0時点で実機確認待ちです。転送ACKはファイル受理を意味し、表示・再生成功とは区別してください。

## 参照した公開プロジェクト

- `hybridherbst/web-bluetooth-e87` — Web BluetoothによるE87/JieLi RCSP、windowed upload、AVI upload mode
- `jumpingmushroom/e87_badge` — E87プロトコル解析、JPEG/GIF/MJPEG AVI等の実機実装
- `ElectronicCats/jieli-ble-badge-research` — JieLi RCSP / Qixサービス解析
- `Manaiakalani/auracast` — Web BluetoothでのE87/L8/X9系、GIF/動画からMJPEG AVIへの変換と転送

公開コードは仕様・実機挙動の照合に利用し、本アプリ側は既存F1アプリの構造に合わせて独立したバックエンドとして統合しています。
