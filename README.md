# Lembah Senja

Game bertani 3D di peramban, berbahasa Indonesia, dalam semangat Story of Seasons. Tidak perlu instalasi atau proses build.

## Cara main

Unduh repositori ini, lalu buka `index.html` di peramban yang mendukung WebGL. Permainan tersimpan otomatis di peramban itu.

| Aksi | Tombol |
| --- | --- |
| Gerak | WASD, panah, atau klik tempat tujuan |
| Aksi | Spasi atau E |
| Lompat | J |
| Pilih alat | 1 sampai 8 |
| Simpan alat | Q |
| Tas, peta, level | I, M, L |
| Zoom | Roda tetikus |

Di layar sentuh tersedia tuas gerak, tombol Aksi, dan tombol Lompat.

## Isi

- Empat musim, 11 tanaman, ternak, memancing, memasak, dan Festival Panen
- Rumah yang bisa diperluas dan ditata
- 10 warga desa, enam di antaranya bisa dinikahi
- Tambang 30 lantai berisi bijih, permata, dan lumpi
- Lima keahlian dengan level 1 sampai 10
- Ayam dan sapi bisa dimasukkan ke kandang saat hujan atau malam
- Bijih dan permata ditempa menjadi alat (sampai tingkat berlian) dan jimat di bengkel Raka
- Musik, suara alam, dan efek suara yang mengikuti waktu, cuaca, dan tempat

## Berkas

- `index.html`: halaman dan tampilan antarmuka
- `data.js`: tanaman, barang, warga, resep, dan tujuan
- `models.js`: model 3D dan animasi tokoh, semuanya dibuat lewat kode
- `view.js`: kamera, cahaya, cuaca, dan gambar dunia
- `game.js`: aturan permainan, peta, tambang, dan penyimpanan
- `musik.js`, `suara.js`: rekaman MP3 dalam base64, dibuat dengan AI lewat ElevenLabs
- `foto.js`: tekstur foto (warna, normal, kekasaran, AO) dan langit HDR dalam base64
- `grafis.js`: bahan, bayangan lembut, pantulan layar, bloom, motion blur, dan gradasi warna
- `three.min.js`: [three.js](https://threejs.org) 0.159.0, lisensi MIT (lihat `three.LICENSE.txt`)

## Sumber gambar

- Tekstur bahan: [ambientCG](https://ambientcg.com), CC0
- Foto rumput: OpenGameArt, [dark grass](http://opengameart.org/content/dark-grass) dan [backgrounds for topdown games](http://opengameart.org/content/backgrounds-topdown-games), [CC BY 3.0](http://creativecommons.org/licenses/by/3.0/). Diambil lewat contoh three.js, lalu diperkecil; peta normal, kekasaran, dan AO-nya diturunkan dari foto itu.
- Langit: Spruit Sunrise dari [Poly Haven](https://polyhaven.com), CC0, diperkecil
