# Media Interaktif Jelajah Peta Indonesia

Media pembelajaran interaktif berbasis web untuk siswa **SMPN 1 Kuala** (IPS Kelas VII) dalam menjelajahi peta provinsi-provinsi di Indonesia, lengkap dengan materi dasar, pencarian provinsi, efek suara, dan kuis evaluasi.

## Struktur Proyek

```text
mediainteraktif/
├── index.html          # Halaman utama aplikasi (HTML, CSS, JS, dan Peta SVG)
├── assets/
│   ├── audio/          # Musik latar (backsound.mp3)
│   └── svg/            # Ikon, tombol, dan elemen dekoratif SVG
├── vercel.json         # Konfigurasi deployment statis & header cache Vercel
├── .vercelignore       # File yang dikecualikan saat deploy ke Vercel
├── .gitignore          # File yang dikecualikan dari Git
├── id.svg              # Referensi vektor peta Indonesia
├── script.js           # Skrip referensi versi awal
├── style.css           # Stylesheet referensi versi awal
└── aset.ai             # File sumber desain Adobe Illustrator
```

## Menjalankan Secara Lokal

Karena ini merupakan situs statis murni, cukup jalankan server statis lokal dari root folder:

```bash
npx serve .
# atau dengan Python:
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

## Deploy ke Vercel

Proyek ini sudah dikonfigurasi untuk deployment statis tanpa proses build (*zero-config*):

1. Login ke [Vercel](https://vercel.com) dan pilih **Add New Project**.
2. Import repositori GitHub `skimatt/mediainteraktif`.
3. Pada pengaturan **Build & Deployment**:
   - **Framework Preset**: `Other`
   - **Build Command**: *(kosongkan / none)*
   - **Output Directory**: `.` *(default root)*
4. Klik **Deploy**.
