<div align="center">

# 📚 Rak Baca

**Rak buku pribadi: catat progres halaman, kejar target baca tahunan, dan beri rating setelah tamat.**

[![Live demo](https://img.shields.io/badge/Live_demo-Vercel-000000?logo=vercel)][demo]
[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Versi](https://img.shields.io/badge/versi-1.1.0-1d2145)](package.json)

[Buka aplikasinya][demo] · [Portfolio saya][portfolio] · [Riwayat commit][commits]

</div>

---

## Tentang proyek

Rak Baca adalah catatan bacaan pribadi yang tampil seperti rak buku sungguhan. Buku yang **sedang dibaca** ada paling atas lengkap dengan progres halamannya, lalu di bawahnya rak **Ingin dibaca** dan **Selesai** berisi sampul asli buku (diambil dari Open Library lewat ISBN). Di bagian atas ada target baca tahunan dan komposisi isi rak, jadi sekali lihat langsung tahu sudah sejauh mana.

Proyek ini dibuat untuk **Tugas Pertemuan 7** mata kuliah *Pengembangan Aplikasi Web* dengan materi **Component-Based UI Development with React**. Seluruh tampilan disusun dari 18 komponen React yang saling berbagi data lewat props, sementara datanya dikelola dengan `useState`.

| | |
|---|---|
| **Disusun oleh** | M. Caesar Rayvha Ul Haque |
| **NIM** | 1247050130 |
| **Kampus** | UIN Sunan Gunung Djati Bandung, Semester 5 |
| **Portfolio** | [Kunjungi website portfolio][portfolio] |

## Tampilan

<table>
  <tr>
    <td width="70%"><img src="screenshots/desktop-beranda.png" alt="Target baca, komposisi rak, dan buku yang sedang dibaca di desktop"></td>
    <td width="30%" rowspan="2"><img src="screenshots/hp-beranda.png" alt="Halaman awal di HP"></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-rak.png" alt="Rak Ingin dibaca dan Selesai dengan sampul buku"></td>
  </tr>
  <tr>
    <td align="center"><sub>Desktop: target baca, buku yang sedang dibaca, lalu rak per status</sub></td>
    <td align="center"><sub>Layar HP</sub></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-detail.png" alt="Panel detail buku dengan status, rating, dan sinopsis"></td>
    <td rowspan="2"><img src="screenshots/hp-detail.png" alt="Panel detail buku di HP"></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-daftar.png" alt="Rak dalam tampilan daftar"></td>
  </tr>
  <tr>
    <td align="center"><sub>Panel detail buku, dan rak dalam tampilan daftar</sub></td>
    <td align="center"><sub>Panel detail di HP muncul dari bawah</sub></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-toast.png" alt="Notifikasi dengan tombol Urungkan setelah buku dipindah"></td>
    <td rowspan="2"><img src="screenshots/hp-gelap.png" alt="Mode gelap di HP"></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-gelap.png" alt="Mode gelap di desktop"></td>
  </tr>
  <tr>
    <td align="center"><sub>Notifikasi dengan tombol <i>Urungkan</i>, dan mode gelap</sub></td>
    <td align="center"><sub>Mode gelap di HP</sub></td>
  </tr>
</table>

## Yang bisa dilakukan

| Aksi | Cara | Konsep React di baliknya |
|---|---|---|
| Menambah buku | **+ Tambah buku** → isi form di panel samping (ISBN dan jumlah halaman boleh dikosongkan) → **Simpan ke rak** | form terkontrol, `onSubmit`, state `isian` dan `galat` |
| Mencatat progres | Tombol **−** / **+** menggeser halaman terbaca 10 halaman | callback `onUbahHalaman`, komponen `ReadingProgress` |
| Memindah rak | Menu **⋯** → *Pindah ke …*, atau tombol status di panel detail | state lokal `terbuka` di `BookMenu`, callback `onUbahStatus` |
| Membatalkan aksi | Tombol **Urungkan** di notifikasi setelah memindah atau menghapus buku | state `toast` yang menyimpan buku sebelum diubah |
| Melihat detail | Klik sampul buku → panel berisi sampul besar, status, progres atau rating, dan sinopsis | state `idDetail` + komponen `Drawer` |
| Memberi rating | Klik bintang di panel detail (untuk buku *Selesai*) | komponen `RatingStars`, `onUbahRating` |
| Mengatur target tahunan | Tombol **−** / **+** di samping target baca | state `target` |
| Mencari, memfilter, mengurutkan | Kolom pencarian, pilihan genre dan urutan, chip status | state `kataKunci`, `filterGenre`, `urutan`, `filterStatus` |
| Mengganti tampilan rak | Tombol sampul atau daftar | state `tampilan` |
| Mode gelap | Tombol bulan / matahari di header | state `tema` |

Isi rak, target, tema, dan pilihan tampilan disimpan di `localStorage` lewat custom hook `useLocalStorage`, jadi tidak hilang saat halaman dimuat ulang. Buku yang sudah ditambahkan di versi sebelumnya ikut terbawa. Untuk kembali ke isi awal, hapus data situs di browser.

## Pohon komponen

`App` adalah satu-satunya pemilik data buku. Komponen lain menerima data dan fungsi lewat props.

```mermaid
flowchart TD
    App["App<br/><sub>pemilik state</sub>"]
    App --> Header
    App --> ReadingSummary
    App --> ShelfSection["ShelfSection ×3"]
    App --> FilterBar
    App --> Drawer["Drawer ×2"]
    App --> Toast
    App --> Footer
    ShelfSection --> ReadingNow
    ShelfSection --> BookList
    ShelfSection --> EmptyState
    BookList --> BookCard["BookCard<br/><sub>satu per buku</sub>"]
    ReadingNow --> ReadingProgress
    Drawer --> BookForm
    Drawer --> BookDetail
    BookDetail --> ReadingProgress
    BookDetail --> RatingStars
    BookCard --> BookCover
    BookCard --> BookMenu
    BookCard --> RatingStars
    ReadingNow --> BookCover
    ReadingNow --> BookMenu
    BookDetail --> BookCover

    classDef induk fill:#1d2145,color:#fff,stroke:#1d2145
    classDef pakaiUlang fill:#ffe14d,stroke:#1d2145,color:#1d2145
    class App induk
    class BookCover,BookMenu,ReadingProgress,RatingStars,ShelfSection,Drawer,EmptyState pakaiUlang
```

<sub>Kotak kuning adalah komponen yang dipakai ulang di beberapa tempat dengan props berbeda. `Ikon` dipakai hampir di semua komponen sehingga tidak digambar.</sub>

## Alur data: props turun, event naik

```mermaid
flowchart LR
    subgraph state["State di App"]
        daftar[("daftarBuku<br/>target")]
        filter[("kataKunci<br/>filterStatus<br/>filterGenre<br/>urutan")]
        layar[("idDetail<br/>formTerbuka<br/>toast · tema<br/>tampilan")]
    end

    daftar -- "+ filter" --> cocok["bukuCocok<br/><sub>dihitung ulang</sub>"]
    cocok -- "dipisah per status" --> rak["perRak"]
    rak -- "props: daftarBuku" --> BookList
    rak -- "props: daftarBuku" --> ReadingNow
    BookList -- "props: buku" --> BookCard

    BookCard -. "onUbahStatus · onHapus · onBuka" .-> daftar
    ReadingNow -. "onUbahHalaman" .-> daftar
    BookDetail -. "onUbahRating · onUbahHalaman" .-> daftar
    BookForm -. "onSimpan(data)" .-> daftar
    FilterBar -. "onKataKunciChange · onFilterStatusChange ·<br/>onFilterGenreChange · onUrutanChange" .-> filter
    daftar -. "useLocalStorage" .-> ls[("localStorage")]
```

Garis tegas = data yang dikirim lewat props. Garis putus-putus = event dari komponen anak yang memanggil fungsi milik `App`, lalu `App` memperbarui state dan React menggambar ulang tampilan.

## Penjelasan komponen

Semua komponen ada di [`src/components/`](src/components), satu komponen per file, dan semua props diberi tipe dengan `interface`.

| Komponen | Tugas | Props utama | State sendiri |
|---|---|---|---|
| [`Header`](src/components/Header.tsx) | Logo, navigasi, tombol mode gelap, tombol tambah buku | `menu`, `tema`, `onGantiTema`, `onTambahBuku` | – |
| [`ReadingSummary`](src/components/ReadingSummary.tsx) | Nama dan NIM pemilik rak, target baca tahunan, dan bar komposisi rak | `nama`, `nim`, `target`, `selesaiTahunIni`, `jumlahPerStatus`, `onUbahTarget` | – |
| [`ShelfSection`](src/components/ShelfSection.tsx) | Bingkai satu rak: judul, jumlah buku, isi | `id`, `judul`, `jumlah`, `children` | – |
| [`ReadingNow`](src/components/ReadingNow.tsx) | Kartu besar untuk buku yang sedang dibaca | `daftarBuku`, `onUbahHalaman`, fungsi aksi | – |
| [`ReadingProgress`](src/components/ReadingProgress.tsx) | Garis progres halaman dengan tombol −10 / +10 | `halamanDibaca`, `halaman?`, `judulBuku`, `onUbah?` | – |
| [`BookList`](src/components/BookList.tsx) | Me-render `BookCard` dengan `map()` dalam papan rak atau daftar | `daftarBuku`, `tampilan`, fungsi aksi | – |
| [`BookCard`](src/components/BookCard.tsx) | Satu buku di rak (versi sampul atau baris daftar) | `buku`, `tampilan`, `onBuka`, `onUbahStatus`, `onHapus` | – |
| [`BookCover`](src/components/BookCover.tsx) | Sampul dari Open Library; selama dimuat atau jika tidak ada, tampil sampul cadangan berisi judul dan penulis dengan warna genre | `buku`, `ukuran?` | `isbnGagal`, `isbnTermuat` |
| [`BookMenu`](src/components/BookMenu.tsx) | Menu ⋯: pindah rak, lihat detail, hapus | `judulBuku`, `status`, `onUbahStatus`, `onDetail`, `onHapus` | `terbuka` |
| [`BookDetail`](src/components/BookDetail.tsx) | Isi panel detail: status, progres atau rating, sinopsis, hapus | `buku`, 5 fungsi `on…` | `isianHalaman` |
| [`BookForm`](src/components/BookForm.tsx) | Form terkontrol untuk menambah buku, dengan validasi (termasuk ISBN) | `daftarGenre`, `onSimpan`, `onBatal` | `isian`, `galat` |
| [`FilterBar`](src/components/FilterBar.tsx) | Pencarian, genre, urutan, pilihan tampilan, chip status | nilai filter + fungsi `on…Change`, `onReset` | – (dikendalikan `App`) |
| [`Drawer`](src/components/Drawer.tsx) | Panel samping (desktop) atau dari bawah (HP) memakai `<dialog>` | `terbuka`, `judul`, `onTutup`, `children` | – |
| [`Toast`](src/components/Toast.tsx) | Notifikasi singkat dengan tombol Urungkan | `pesan`, `onUrungkan?`, `onTutup` | `ditahan` |
| [`RatingStars`](src/components/RatingStars.tsx) | Lima bintang; bisa diklik jika diberi `onUbah`, jika tidak hanya tampilan | `nilai`, `onUbah?`, `judulBuku?` | – |
| [`EmptyState`](src/components/EmptyState.tsx) | Pesan saat rak kosong atau pencarian tidak menemukan apa pun | `judul`, `pesan`, `labelAksi?`, `onAksi?` | – |
| [`Ikon`](src/components/Ikon.tsx) | Ikon SVG kecil yang dipakai di tombol | `nama`, `ukuran?` | – |
| [`Footer`](src/components/Footer.tsx) | Bagian *Tentang*: identitas dan tautan | `mahasiswa` | – |

### Props

Data identitas ditulis sekali di [`src/data/profil.ts`](src/data/profil.ts), lalu dikirim ke `ReadingSummary` dan `Footer`:

```tsx
<ReadingSummary nama={mahasiswa.nama} nim={mahasiswa.nim} target={target} ... />
```

Fungsi juga dikirim sebagai props. `BookMenu` tidak mengubah data sendiri, melainkan memanggil fungsi dari `App`:

```tsx
<button onClick={() => pilih(() => onUbahStatus(s))}>
```

### State (`useState`)

| Di mana | State | Isinya |
|---|---|---|
| `App` | `daftarBuku`, `target`, `tema`, `tampilan` | Data yang disimpan (lewat `useLocalStorage`, yang memakai `useState` + `useEffect`) |
| `App` | `formTerbuka`, `idDetail`, `toast`, `idDisorot` | Panel yang terbuka, notifikasi, dan buku yang baru dipindah |
| `App` | `kataKunci`, `filterStatus`, `filterGenre`, `urutan` | Filter rak |
| `BookForm` | `isian`, `galat` | Isi form dan pesan validasi |
| `BookMenu` | `terbuka` | Menu ⋯ terbuka atau tertutup |
| `BookCover` | `isbnGagal`, `isbnTermuat` | ISBN yang sampulnya gagal atau sudah selesai dimuat |
| `BookDetail` | `isianHalaman` | Isian jumlah halaman |
| `Toast` | `ditahan` | Toast tidak menutup sendiri selama disentuh atau difokus |

State selalu diperbarui tanpa mengubah array lama, misalnya `setDaftarBuku((lama) => lama.filter((buku) => buku.id !== id))`.

### Event handling

`onClick` (tombol progres, menu ⋯, status, bintang, hapus, Urungkan, target, mode gelap), `onChange` (semua input dan select), `onSubmit` dengan `event.preventDefault()` di form, `onLoad` dan `onError` pada gambar sampul untuk menampilkan sampul asli atau tetap memakai sampul cadangan, serta `onClose` dan tombol Esc pada panel dan menu.

## Peta ketentuan tugas

| Ketentuan | Bukti |
|---|---|
| Proyek React + Vite | [`package.json`](package.json), [`vite.config.ts`](vite.config.ts) |
| JSX untuk tampilan | Semua file `.tsx` di [`src/`](src) |
| Minimal 5 komponen di file berbeda | 18 komponen di [`src/components/`](src/components) |
| Komponen reusable | `BookCover` (3 ukuran), `ReadingProgress` (kartu dan panel detail), `RatingStars` (mode tampil dan mode ubah), `ShelfSection` (3 rak), `Drawer` (form dan detail), `EmptyState` (4 pesan berbeda) |
| Components | [Pohon komponen](#pohon-komponen) |
| Props | [`App.tsx`](src/App.tsx) → `ShelfSection` → `BookList` → [`BookCard`](src/components/BookCard.tsx) → `BookCover`, `BookMenu` |
| State `useState` | [`App.tsx` baris 87–94](src/App.tsx#L87-L94), [`BookForm.tsx#L37`](src/components/BookForm.tsx#L37), [`BookMenu.tsx#L16`](src/components/BookMenu.tsx#L16), [`BookCover.tsx#L26-L27`](src/components/BookCover.tsx#L26-L27) |
| Event handling | [`BookForm.tsx`](src/components/BookForm.tsx) (`onChange`, `onSubmit`), [`ReadingProgress.tsx`](src/components/ReadingProgress.tsx) dan [`BookMenu.tsx`](src/components/BookMenu.tsx) (`onClick`), [`BookCover.tsx`](src/components/BookCover.tsx) (`onLoad`, `onError`) |
| Conditional rendering | Sampul asli atau cadangan ([`BookCover.tsx#L42`](src/components/BookCover.tsx#L42)), progres untuk buku dibaca dan rating untuk buku selesai ([`BookDetail.tsx#L79`](src/components/BookDetail.tsx#L79), [`#L113`](src/components/BookDetail.tsx#L113)), menu ⋯ ([`BookMenu.tsx#L58`](src/components/BookMenu.tsx#L58)), rak kosong dan hasil kosong ([`App.tsx#L250`](src/App.tsx#L250), [`#L309`](src/App.tsx#L309)), toast ([`#L339`](src/App.tsx#L339)) |
| List rendering `map()` + `key` | [`BookList.tsx#L19`](src/components/BookList.tsx#L19) dan [`ReadingNow.tsx#L24`](src/components/ReadingNow.tsx#L24) (`key={buku.id}`), juga rak per status, chip filter, menu, dan opsi select |
| Minimal 3 fitur interaktif | 10 fitur, lihat [Yang bisa dilakukan](#yang-bisa-dilakukan) |
| Rapi dan responsif | Breakpoint 960, 760, dan 560 px di [`App.css`](src/App.css); di HP panel muncul dari bawah dan semua tombol minimal 44 px, lihat [screenshot HP](#tampilan) |
| Navigasi jelas | Menu *Sedang dibaca · Rak · Tentang* yang tetap terlihat di atas, plus tautan "Langsung ke rak" untuk pengguna keyboard |
| Nama dan NIM tampil | Baris pembuka di atas target baca, dan footer |
| Source code di GitHub, minimal 5 commit | [Riwayat commit][commits] |
| Aplikasi online | [rak-baca-seven.vercel.app][demo], deploy otomatis setiap push ke `main` |
| Link dari website pribadi | [Portfolio][portfolio] menautkan ke aplikasi ini |

## Struktur folder

```text
rak-baca/
├── public/favicon.svg
├── screenshots/            gambar untuk README
├── src/
│   ├── components/         18 komponen React, satu per file
│   ├── data/
│   │   ├── bukuAwal.ts     isi rak saat pertama dibuka (dengan ISBN asli)
│   │   ├── konstanta.ts    daftar status, genre, label, warna sampul
│   │   └── profil.ts       identitas mahasiswa
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── types.ts            Buku, StatusBaca, Genre, Mahasiswa, …
│   ├── App.tsx             pemilik state, merangkai semua komponen
│   ├── App.css             gaya komponen, papan rak, panel, responsif
│   ├── index.css           warna (terang dan gelap), font, gaya dasar
│   └── main.tsx            titik masuk React
└── index.html
```

## Menjalankan di komputer sendiri

Butuh Node.js 20 atau lebih baru.

```bash
git clone https://github.com/reyrayvha/rak-baca.git
cd rak-baca
npm install
npm run dev
```

Lalu buka `http://localhost:5173`.

| Script | Fungsi |
|---|---|
| `npm run dev` | Server development dengan hot reload |
| `npm run build` | Cek tipe dengan `tsc -b`, lalu build produksi ke `dist/` |
| `npm run preview` | Menjalankan hasil build secara lokal |
| `npm run lint` | Memeriksa kode dengan oxlint |

## Deploy

Repository ini terhubung ke Vercel (preset **Vite**, build `npm run build`, output `dist`). Setiap push ke `main` otomatis membuat deployment baru di [rak-baca-seven.vercel.app][demo].

[demo]: https://rak-baca-seven.vercel.app/
[commits]: https://github.com/reyrayvha/rak-baca/commits/main

<!--
  URL website portfolio hanya ditulis di baris di bawah ini.
  Semua tautan "[...][portfolio]" di README ini mengambil alamatnya dari sini,
  jadi kalau alamat portfolio berubah, cukup ganti baris ini saja.
-->
[portfolio]: https://portfolio-reyrayvha.vercel.app/
