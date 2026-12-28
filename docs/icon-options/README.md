# App 圖示候選版本（2026-12-28，Blue 選 B 星塵）

**使用中＝B 星塵**：`b.py` 會直接寫出 `icons/icon-192.png`、`icon-512.png`、`apple-touch-icon.png`。A 留作參考，C 已移走。換圖規則見根目錄 `README.md`「換圖示或 App 名稱」。

| 版本 | 圖 | 來源 | 同一家的圖示 |
|---|---|---|---|
| A 引潮 | `a.png`／`a.svg` | `a.py` | ÆtherSky、ÆONRACLE（金色、細圓環） |
| B 星塵 | `b.png` | `b.py`（要 numpy、Pillow） | Blue Nexus、Redstar（黑底、光點） |

- 重畫：在本資料夾跑 `python3 b.py`；A 版 `python3 a.py && NODE_PATH=$(npm root -g) node shot.cjs`。
- Android 會裁掉外圍，實際約露出中間 85%；圖案都留在安全範圍內。
- 刻意不放「月牙＋星星」：容易看成宗教符號。
