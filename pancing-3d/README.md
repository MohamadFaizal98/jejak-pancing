# Jejak Pancing Malaysia

Simulator memancing dan kemandirian 3D dunia terbuka dalam pelayar, untuk telefon dan komputer. Dibina dengan three.js tanpa langkah binaan.

## Main di komputer sendiri

```bash
cd pancing-3d
python3 -m http.server 8000
```

Buka `http://localhost:8000`. Sambungan internet diperlukan untuk memuat three.js dan fon. Bilik berbilang pemain, papan rekod dan simpanan awan hanya berfungsi apabila permainan dibuka sebagai artifak Claude.

## Kawalan

| Tindakan | Komputer | Telefon |
|---|---|---|
| Berjalan, berlari | WASD, Shift | Kayu ria di kiri, ikon lari |
| Memandu | W, S, A, D, Space brek | Minyak, Brek, Undur di kiri, ◀ ▶ di kanan |
| Brek tangan | H | Tangan |
| Pandu sendiri ke sesuatu tempat | P | Auto |
| Pandang | Tetikus | Leret sebelah kanan skrin |
| Keluarkan joran | Q | Pancing |
| Lontar, rentap | Tahan dan lepas klik | Butang merah |
| Gulung | R atau klik kanan | Gulung |
| Drag | Roda tetikus, `[` `]` | Gelangsar |
| Kamera umpan | B | Umpan |
| Kamera orang pertama atau ketiga | V | Ikon kamera |
| Tindakan berdekatan | E, Z, X | Butang di skrin |
| Bot jeti (percuma, satu di setiap lokasi) | E untuk naik, kemudian Bawa ke tengah | Butang di skrin |
| Kedai runcit (kit rawatan, makanan, satu di setiap lokasi) | E di hadapan kedai | Butang di skrin |
| Radar ikan | Ikon radar | Ikon radar di atas, muncul di tepi air |
| Menyelam | C | Selam (tahan) |
| Beg, teknik, peta, misi | I, T, M, J | Ikon atas |

## Kandungan

| Fail | Fungsi |
|---|---|
| `js/bumi.js`, `pokok.js`, `binaan.js` | Peta, rupa bumi, hutan, kampung dan jeti |
| `js/rupa.js`, `alam.js`, `bunyi.js` | Air, cahaya, cuaca dan bunyi |
| `js/dunia.js`, `borneo.js` | Bentuk muka bumi dua wilayah: Semenanjung, serta Sabah dan Sarawak mengikut garis pantai dan ketinggian sebenar. Satu wilayah dimuat pada satu masa |
| `js/raya.js`, `kotadata.js`, `bandaraya.js`, `trafik.js` | Wilayah Lebuh Raya E1: Kuala Lumpur, Ipoh dan George Town daripada data OpenStreetMap, tol, R&R, trafik dan pandu arah. Jarak antara bandar dipendekkan |
| `js/wilraya.js`, `kota-timur.js`, `kota-selatan.js`, `kota-sarawak.js`, `kota-sabah.js`, `mercu.js` | Empat wilayah lebuh raya: Kuantan dan Kuala Terengganu, Melaka dan Johor Bahru, Kuching dan Miri, Kota Kinabalu dan Sandakan, serta mercu tanda |
| `js/masjid.js`, `solatJ.js`, `melayu.js` | Masjid dan surau yang boleh dimasuki di setiap wilayah, wuduk, solat berjemaah dan baju Melayu |
| `js/peta.js` | Peta realistik Malaysia dan pilihan tempat memancing |
| `js/terbang.js` | Penerbangan antara dua wilayah |
| `js/lapangan.js` | Lapangan terbang KLIA, Miri dan Sandakan |
| `js/panggang.js` | Adegan membakar ikan di unggun |
| `js/ikan.js`, `pancing.js` | 18 spesies, kelakuan ikan, joran, tali dan lawan |
| `js/hidup.js`, `pemain.js`, `kenderaan.js` | Kemandirian, watak dan kenderaan |
| `js/pandu.js`, `hantu.js` | Pandu sendiri mengikut jalan, dan suasana seram waktu malam |
| `js/rumah.js`, `radio.js` | Rumah yang boleh dimasuki, dan radio kereta dengan siaran langsung penyiar Malaysia |
| `js/kokpit.js` | Dalaman kereta dan pacuan, meter motor dan skrin radar ikan bot |
| `js/kira.js` | Kiraan pemain tanpa nama (GoatCounter), hanya di laman web |
| `js/main.js`, `ui.js`, `data.js`, `ramai.js` | Gelung utama, menu, misi, ekonomi dan bermain bersama |
| `aset/bunyi/` | Bunyi langkah ikut permukaan, lontaran, sambaran, gulungan dan drag |
| `alat/` | Skrip penyediaan model dan tekstur, dan bank bunyi (`bunyi.py`) |

Pada telefon, mutu grafik asal ialah Telefon (paling ringan). Butang anak panah boleh dipilih menggantikan kayu ria dalam Tetapan. Lampu jalan rapat berhampiran kampung dan jarang di dalam hutan, jadi masih ada kawasan gelap. Mod seram boleh ditukar kepada Ringan atau Mati dalam Tetapan.

Peta ialah versi padat bagi lokasi sebenar, bukan salinan ukuran sebenar. Kredit aset berada dalam `aset/LESEN.txt`.
