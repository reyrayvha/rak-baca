<div align="center">

# 📚 Rak Baca

**Catat buku yang ingin, sedang, dan sudah kamu baca, lalu beri rating setelah tamat.**

[![Live demo](https://img.shields.io/badge/Live_demo-Vercel-000000?logo=vercel)][demo]
[![React](https://img.shields.io/badge/React-19.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.0-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Versi](https://img.shields.io/badge/versi-1.0.0-2f4a3a)](package.json)

[Buka aplikasinya][demo] · [Portfolio saya][portfolio] · [Riwayat commit][commits]

</div>

---

## Tentang proyek

Rak Baca adalah katalog buku bacaan pribadi. Setiap buku berada di salah satu dari tiga rak status, yaitu **Ingin dibaca**, **Sedang dibaca**, dan **Selesai**. Buku yang sudah selesai bisa diberi rating 1–5 bintang, dan ringkasan di bagian atas menghitung ulang angkanya setiap kali isi rak berubah.

Proyek ini dibuat untuk **Tugas Pertemuan 7** mata kuliah *Pengembangan Aplikasi Web* dengan materi **Component-Based UI Development with React**. Seluruh tampilan disusun dari 10 komponen React yang saling berbagi data lewat props, sementara datanya dikelola dengan `useState`.

| | |
|---|---|
| **Disusun oleh** | M. Caesar Rayvha Ul Haque |
| **NIM** | 1247050130 |
| **Kampus** | UIN Sunan Gunung Djati Bandung, Semester 5 |
| **Portfolio** | [Kunjungi website portfolio][portfolio] |

## Tampilan

<table>
  <tr>
    <td width="70%"><img src="screenshots/desktop-beranda.png" alt="Ringkasan rak di desktop"></td>
    <td width="30%" rowspan="2"><img src="screenshots/hp-rak.png" alt="Daftar buku di HP"></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-filter.png" alt="Filter Selesai, pencarian, dan sinopsis terbuka"></td>
  </tr>
  <tr>
    <td align="center"><sub>Desktop: ringkasan, lalu filter <i>Selesai</i> + pencarian + sinopsis terbuka</sub></td>
    <td align="center"><sub>Layar HP</sub></td>
  </tr>
  <tr>
    <td><img src="screenshots/desktop-form.png" alt="Form tambah buku dengan pesan validasi"></td>
    <td><img src="screenshots/hp-menu.png" alt="Menu navigasi di HP"></td>
  </tr>
  <tr>
    <td align="center"><sub>Form tambah buku menolak isian yang belum lengkap</sub></td>
    <td align="center"><sub>Menu navigasi di HP</sub></td>
  </tr>
</table>

## Yang bisa dilakukan

| Aksi | Cara | Konsep React di baliknya |
|---|---|---|
| Menambah buku | **+ Tambah buku** → isi form → **Simpan ke rak** | form terkontrol, `onSubmit`, state `isian` |
| Menghapus buku | **Hapus** → konfirmasi **Ya, hapus** | state lokal `konfirmasiHapus` + conditional rendering |
| Mengubah status | Tombol **Ingin / Dibaca / Selesai** di tiap kartu | callback prop `onUbahStatus` |
| Memberi rating | Klik bintang (hanya muncul untuk buku *Selesai*); klik bintang yang sama untuk menghapus | komponen `RatingStars`, `onUbahRating` |
| Mencari | Ketik judul atau penulis di kolom pencarian | `onChange` → state `kataKunci` |
| Memfilter dan mengurutkan | Tab status (dengan jumlah buku), pilihan genre, pilihan urutan | state `filterStatus`, `filterGenre`, `urutan` |
| Melihat sinopsis | **Lihat sinopsis** / **Sembunyikan sinopsis** | toggle state `sinopsisTerbuka` |
| Membuka menu di HP | Tombol garis tiga di pojok kanan atas | toggle state `menuTerbuka` |

Isi rak disimpan di `localStorage` lewat custom hook `useLocalStorage`, jadi tidak hilang saat halaman dimuat ulang. Untuk kembali ke isi awal, hapus data situs di browser.

## Pohon komponen

`App` adalah satu-satunya pemilik data buku. Komponen lain menerima data dan fungsi lewat props.

```mermaid
flowchart TD
    App["App<br/><sub>pemilik state</sub>"]
    App --> Header
    App --> StatCard["StatCard ×4"]
    App --> BookForm
    App --> FilterBar
    App --> BookList
    App --> Footer
    BookList --> BookCard["BookCard<br/><sub>satu per buku</sub>"]
    BookList --> EmptyState
    BookCard --> StatusBadge
    BookCard --> RatingStars

    classDef induk fill:#2f4a3a,color:#fff,stroke:#2f4a3a
    classDef pakaiUlang fill:#f8ead0,stroke:#d39a45,color:#22302a
    class App induk
    class StatCard,StatusBadge,RatingStars,EmptyState pakaiUlang
```

<sub>Kotak kuning adalah komponen kecil yang dipakai ulang di beberapa tempat dengan props berbeda.</sub>

## Alur data: props turun, event naik

```mermaid
flowchart LR
    subgraph state["State di App"]
        daftar[("daftarBuku")]
        filter[("kataKunci<br/>filterStatus<br/>filterGenre<br/>urutan")]
    end

    daftar -- "+ filter" --> tampil["bukuTampil<br/><sub>dihitung ulang</sub>"]
    tampil -- "props: daftarBuku" --> BookList
    BookList -- "props: buku" --> BookCard

    BookCard -. "onUbahStatus · onUbahRating · onHapus" .-> daftar
    BookForm -. "onSimpan(data)" .-> daftar
    FilterBar -. "onKataKunciChange · onFilterStatusChange ·<br/>onFilterGenreChange · onUrutanChange" .-> filter
    daftar -. "useLocalStorage" .-> ls[("localStorage")]
```

Garis tegas = data yang dikirim lewat props. Garis putus-putus = event dari komponen anak yang memanggil fungsi milik `App`, lalu `App` memperbarui state dan React menggambar ulang tampilan.

## Penjelasan komponen

Semua komponen ada di [`src/components/`](src/components), satu komponen per file, dan semua props diberi tipe dengan `interface`.

| Komponen | Tugas | Props utama | State sendiri |
|---|---|---|---|
| [`Header`](src/components/Header.tsx) | Logo, navigasi, nama dan NIM | `nama`, `nim`, `menu` | `menuTerbuka` |
| [`StatCard`](src/components/StatCard.tsx) | Kartu angka ringkasan (dipakai 4 kali) | `label`, `nilai`, `keterangan`, `aksen` | – |
| [`BookForm`](src/components/BookForm.tsx) | Form terkontrol untuk menambah buku, dengan validasi | `daftarGenre`, `onSimpan`, `onBatal` | `isian`, `galat` |
| [`FilterBar`](src/components/FilterBar.tsx) | Tab status, pencarian, genre, urutan | nilai filter + 4 fungsi `on…Change`, `onReset` | – (dikendalikan `App`) |
| [`BookList`](src/components/BookList.tsx) | Me-render daftar `BookCard` dengan `map()` | `daftarBuku`, `adaFilter`, fungsi aksi | – |
| [`BookCard`](src/components/BookCard.tsx) | Satu buku: status, rating, sinopsis, hapus | `buku`, `onUbahStatus`, `onUbahRating`, `onHapus` | `sinopsisTerbuka`, `konfirmasiHapus` |
| [`StatusBadge`](src/components/StatusBadge.tsx) | Label status berwarna | `status` | – |
| [`RatingStars`](src/components/RatingStars.tsx) | Lima bintang; bisa diklik jika diberi `onUbah`, jika tidak hanya tampilan | `nilai`, `onUbah?`, `judulBuku?` | – |
| [`EmptyState`](src/components/EmptyState.tsx) | Pesan saat rak kosong atau pencarian tidak menemukan apa pun | `judul`, `pesan`, `labelAksi?`, `onAksi?` | – |
| [`Footer`](src/components/Footer.tsx) | Bagian *Tentang*: identitas dan tautan | `mahasiswa` | – |

### Props

Data identitas ditulis sekali di [`src/data/profil.ts`](src/data/profil.ts), lalu dikirim ke `Header` dan `Footer`:

```tsx
<Header nama={mahasiswa.nama} nim={mahasiswa.nim} menu={MENU} />
```

Fungsi juga dikirim sebagai props. `BookCard` tidak mengubah data sendiri, melainkan memanggil fungsi dari `App`:

```tsx
<button onClick={() => onUbahStatus(buku.id, status)}>
```

### State (`useState`)

| Di mana | State | Isinya |
|---|---|---|
| `App` | `daftarBuku` | Semua buku (lewat `useLocalStorage`, yang memakai `useState` + `useEffect`) |
| `App` | `formTerbuka`, `kataKunci`, `filterStatus`, `filterGenre`, `urutan` | Keadaan tampilan dan filter |
| `BookForm` | `isian`, `galat` | Isi form dan pesan validasi |
| `BookCard` | `sinopsisTerbuka`, `konfirmasiHapus` | Keadaan lokal per kartu |
| `Header` | `menuTerbuka` | Menu di layar HP |

State selalu diperbarui tanpa mengubah array lama, misalnya `setDaftarBuku((lama) => lama.filter((buku) => buku.id !== id))`.

### Event handling

`onClick` (tombol status, bintang, hapus, toggle sinopsis, menu), `onChange` (semua input dan select), dan `onSubmit` dengan `event.preventDefault()` di form. `BookForm` memakai satu `handleChange` untuk semua field berdasarkan atribut `name`.

## Peta ketentuan tugas

| Ketentuan | Bukti |
|---|---|
| Proyek React + Vite | [`package.json`](package.json), [`vite.config.ts`](vite.config.ts) |
| JSX untuk tampilan | Semua file `.tsx` di [`src/`](src) |
| Minimal 5 komponen di file berbeda | 10 komponen di [`src/components/`](src/components) |
| Komponen reusable | `StatCard` (4×), `RatingStars` (mode tampil dan mode ubah), `EmptyState` (2 pesan berbeda), `StatusBadge` |
| Components | [Pohon komponen](#pohon-komponen) |
| Props | [`App.tsx`](src/App.tsx) → `Header`, `FilterBar`, `BookList` → [`BookCard`](src/components/BookCard.tsx) |
| State `useState` | [`App.tsx` baris 25–29](src/App.tsx#L25-L29), [`BookForm.tsx`](src/components/BookForm.tsx), [`BookCard.tsx`](src/components/BookCard.tsx) |
| Event handling | [`BookForm.tsx`](src/components/BookForm.tsx) (`onChange`, `onSubmit`), [`FilterBar.tsx`](src/components/FilterBar.tsx), [`BookCard.tsx`](src/components/BookCard.tsx) (`onClick`) |
| Conditional rendering | Rating hanya untuk buku selesai ([`BookCard.tsx#L50`](src/components/BookCard.tsx#L50)), sinopsis ([`#L64`](src/components/BookCard.tsx#L64)), konfirmasi hapus ([`#L92`](src/components/BookCard.tsx#L92)), rak kosong ([`BookList.tsx#L25`](src/components/BookList.tsx#L25)), form ([`App.tsx#L148`](src/App.tsx#L148)) |
| List rendering `map()` + `key` | [`BookList.tsx#L47`](src/components/BookList.tsx#L47) (`key={buku.id}`), juga menu, tab filter, dan opsi select |
| Minimal 3 fitur interaktif | 8 fitur, lihat [Yang bisa dilakukan](#yang-bisa-dilakukan) |
| Rapi dan responsif | Breakpoint 900, 760, dan 560 px di [`App.css`](src/App.css), lihat [screenshot HP](#tampilan) |
| Navigasi jelas | Menu *Ringkasan · Rak Buku · Tentang*, berubah menjadi menu lipat di HP |
| Nama dan NIM tampil | Header, bagian pembuka, dan footer |
| Source code di GitHub, minimal 5 commit | [Riwayat commit][commits] |
| Aplikasi online | [rak-baca-seven.vercel.app][demo], deploy otomatis setiap push ke `main` |
| Link dari website pribadi | [Portfolio][portfolio] menautkan ke aplikasi ini |

## Struktur folder

```text
rak-baca/
├── public/favicon.svg
├── screenshots/            gambar untuk README
├── src/
│   ├── components/         10 komponen React, satu per file
│   ├── data/
│   │   ├── bukuAwal.ts     isi rak saat pertama dibuka
│   │   ├── konstanta.ts    daftar status, genre, label, warna sampul
│   │   └── profil.ts       identitas mahasiswa
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── types.ts            Buku, StatusBaca, Genre, Mahasiswa, …
│   ├── App.tsx             pemilik state, merangkai semua komponen
│   ├── App.css             gaya komponen + responsif
│   ├── index.css           warna, font, gaya dasar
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
