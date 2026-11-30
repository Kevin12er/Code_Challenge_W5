# Penjelasan Kenapa Memakai Vite, Bukan Next.js

Vite dan Next.js sama-sama berperan sebagai "dapur" untuk kode kita. Keduanya
menerjemahkan TypeScript, JSX, dan Tailwind menjadi JavaScript, HTML, dan CSS
yang dimengerti browser.

- Kode React = resep makanan
- Vite / Next.js = dapur tempat resep dimasak
- Hasil akhir = makanan yang disajikan ke browser

Bedanya, Vite hanya berfungsi sebagai build tool dan dev server, sedangkan
Next.js adalah framework yang membawa fitur tambahan seperti routing dan
server rendering.

## Kenapa Vite untuk kasus ini?

Soal mewajibkan React Router DOM dengan Data API (`createBrowserRouter` dan
`loader`), maka Vite dipilih karena lebih sederhana. Alasannya:

- Vite hanya sebagai penerjemah dan server. Next.js membawa banyak tugas
  sekaligus (penerjemah, server, sistem routing, server rendering) karena
  punya aturan sendiri.
- Routing di Vite bebas kita tentukan sendiri, sedangkan di Next.js sudah
  ditentukan oleh struktur folder `app/`.
- Next.js sudah memiliki sistem routing sendiri, sementara soal meminta
  React Router. Memakai keduanya akan membuat dua sistem routing bentrok dan
  membingungkan.

## Apakah ini keluar dari materi fakultas?

Tidak. Vite hanya dipakai untuk membuat dan menjalankan project. Seluruh kode
aplikasi tetap ditulis dengan React, TypeScript, dan Tailwind CSS, dan perintah
yang dipakai sama dengan Next.js (`npm run dev` dan `npm run build`).




