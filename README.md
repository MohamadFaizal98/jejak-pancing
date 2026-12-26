# video-ai-tentang-hang-tua

Video animasi 2D tentang Hang Tuah dalam Bahasa Melayu, lengkap dengan narasi, sari kata, muzik dan kesan bunyi. Semuanya dijana dengan kod.

- **Mendatar** (1920×1080, 2 min 14 s): siap.
- **Menegak untuk TikTok** (1080×1920): susun atur siap, video penuh belum dirender.

## Bina video

Perlu Python 3, Node.js, ffmpeg dan Chromium untuk Playwright.

```bash
npm install
npx playwright install chromium
pip install -r requirements.txt
./bina.sh mendatar   # output/hang-tuah-epik.mp4
./bina.sh menegak    # output/hang-tuah-tiktok.mp4
```

## Kandungan

| Fail | Fungsi |
|---|---|
| `script.json` | Teks narasi |
| `best/` | Rakaman suara terpilih bagi setiap ayat |
| `ref/m1.wav` | Suara rujukan pencerita (suara rekaan AI) |
| `timeline.py` | Mengira masa setiap babak |
| `music.py` | Muzik, kesan bunyi dan adunan audio |
| `r/` | Animasi mendatar |
| `rv/` | Animasi menegak |
| `sheet.js`, `sheetv.js` | Pratonton bingkai, contoh: `node sheetv.js output/pratonton 430 12 54 93` |
| `ref.py`, `epic.py`, `epic2.py`, `pick.py` | Merakam dan memilih suara semula |
| `judge.py`, `lid.py`, `pitch.py`, `asr.py` | Menilai sebutan, loghat dan nada |
| `arkib/versi-1/` | Kod dan suara versi pertama, untuk rujukan sahaja |

Untuk merakam suara semula, muat turun model [VoxCPM2](https://huggingface.co/openbmb/VoxCPM2) ke `vox2/` dan model `sherpa-onnx-whisper-small` ke `tts/`. Kedua-duanya tidak disimpan di sini kerana saiznya besar.

## Catatan sejarah

Kisah ini berdasarkan *Hikayat Hang Tuah*. Dalam *Sejarah Melayu*, lawan Hang Tuah ialah Hang Kasturi, bukan Hang Jebat. Ahli sejarah masih membahaskan sama ada Hang Tuah benar-benar wujud.

## Sumber

Suara: VoxCPM2 (Apache 2.0). Fon: Cinzel dan Cormorant Garamond (SIL OFL, lesen dalam `fonts/`). Peta: Natural Earth melalui `world-atlas`.

## Permainan memancing 3D

Folder [`pancing-3d/`](pancing-3d/) mengandungi *Jejak Pancing Malaysia*, simulator memancing dan kemandirian dalam pelayar. Ia projek berasingan daripada video Hang Tuah.
