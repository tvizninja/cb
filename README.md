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
