# App 圖示三個候選版本（2026-12-28，等 Blue 選）

還沒換上線：`icons/` 沒有動。選定後才切成 `icon-192／512`、`apple-touch-icon`，並一起加 `APP_VERSION` 和 `sw.js` 的 `CACHE`。

| 版本 | 圖 | 來源 | 同一家的圖示 |
|---|---|---|---|
| A 引潮 | `a.png`／`a.svg` | `a.py` | ÆtherSky、ÆONRACLE（金色、細圓環） |
| B 星塵 | `b.png` | `b.py`（要 numpy、Pillow） | Blue Nexus、Redstar（黑底、光點） |
| C 月相 | `c.png` | `c.html`（用 INDIGO 的 `social/paper-motion/kit`，兩個 repo 要放在同一層） | 青定觀象樞院（紙雕） |

- 重畫：在本資料夾跑 `python3 a.py && python3 b.py && NODE_PATH=$(npm root -g) node shot.cjs`。
- Android 會裁掉外圍，實際約露出中間 85%；圖案都留在安全範圍內。
- 刻意不放「月牙＋星星」：容易看成宗教符號。
