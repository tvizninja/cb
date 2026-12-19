# E91 diagnostic v0.2.1

Regression fix for v0.2 connection-button initialization.

- Bundles JieLi auth code into app.js; no ES-module import dependency.
- Adds `UI ready` and `Connect button clicked` diagnostics.
- Checks HTTPS/localhost and `navigator.bluetooth` before requestDevice.
- Fixes invalid `meta.at(-1)=0` upload code to indexed assignment.
- Keeps v0.2 image-transfer implementation unchanged otherwise.

# E91 / ZRun JieLi diagnostic v0.2

E91/ZRun/JieLi系バッジ向けのWeb Bluetooth診断・静止画アップロードPoCです。

## v0.2
- v0.1で実機確認済みのJieLi相互認証、TargetInfo、SysInfoを維持。
- Battery Serviceが0-byteを返す場合にDataView例外を出さず、FD02/Qix battery queryへフォールバック。
- 画像を368x368 JPEGへ変換（cover/contain/stretch、quality可変）。
- CRC-16/XMODEM whole-file/per-chunk。
- AE01のRCSP large-file transfer (`0x21`, `0x27`, `0x1B`, `0x01/0x1D`, `0x20`, `0x1C`) を実装。
- window ACK (`0x1D`) に従うフロー制御。ACKなしのburst送信は行いません。
- OTA / flash / eraseは実装していません。

HTTPSまたはlocalhostで開いてください。


## v0.2.2

- E91 `0x1B` metadata now uses the capture-verified layout: `seq + size32BE + CRC16BE + filename + NUL` (no random 2-byte token).
- `0x1B` response status is validated explicitly; non-zero status aborts before waiting for a window ACK.
- Metadata request/ack bytes are logged for E91 variant comparison.


## v0.2.3
- Fixed missing `bytesToHex()` helper that caused a ReferenceError immediately before metadata upload.
- Added helper-reference regression check for the image upload path.
