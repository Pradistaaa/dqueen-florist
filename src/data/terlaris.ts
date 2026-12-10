// ====== PRODUK TERLARIS SETIAP HARI (satu-satunya tempat edit) ======
// Urutan array = urutan tampil di web.
// Cara update katalog: timpa PDF dengan nama yang sama di public/katalog/,
// lalu ubah "v" (versi, supaya cache browser ikut refresh), "upd", dan "hal".
// Selama "file" kosong, kartu hanya menampilkan tombol pesan lewat WhatsApp.
import type { Katalog } from "./katalog";

export const terlarisHarian: Katalog[] = [
  { slug: "paket-peresmian", nama: "Paket Peresmian", hal: 38, upd: "21 Nov 2026", v: "20261121", harga: "Mulai Rp350.000",
    desc: "", file: "paket-peresmian.pdf" },
  { slug: "standing-flowers", nama: "Standing Flowers", hal: 83, upd: "4 Des 2026", v: "20261204", harga: "Mulai Rp499.000",
    desc: "", file: "standing-flowers.pdf" },
  { slug: "simbolis", nama: "Simbolis", hal: 26, upd: "7 Des 2026", v: "20261207", harga: "Mulai Rp100.000",
    desc: "", file: "simbolis.pdf",
    batas: [{ setelah: 6, judul: "Model " }, 
            { setelah: 14, judul: "Model B" },]},
  { slug: "pita-motor-mobil", nama: "Pita Motor / Mobil", hal: 83, upd: "10 Des 2026", v: "20261210", harga: "Mulai Rp35.000",
    desc: "", file: "pita-motor-mobil.pdf",
    batas: [{ setelah: 1, judul: "Pita Motor & Sepeda" },
            { setelah: 12, judul: "Pita Mobil Bahan Spon" },
            { setelah: 30, judul: "Pita Mobil Pita Jepang" },
            { setelah: 34, judul: "Pita Mobil Foam Lapis Spon" },
            { setelah: 48, judul: "Pita Mobil Foam Lapis Satin" },
            { setelah: 71, judul: "Pita Mobil Bahan Lainnya" },
            { setelah: 76, judul: "Paket, Box & Item Lainnya" }]},
  { slug: "pita-kain-peresmian", nama: "Pita Kain Peresmian", hal: 21, upd: "7 Des 2026", v: "20261207", harga: "Mulai Rp80.000",
    desc: "", file: "pita-kain-peresmian.pdf",
    batas: [{ setelah: 3, judul: "Kain Satin Tanpa Jambul" },
            { setelah: 7, judul: "Kain Satin + Jambul" },
            { setelah: 19, judul: "Bahan Khusus" }] },
  { slug: "artificial", nama: "Artificial", hal: 70, upd: "30 Nov 2026", v: "20261130", harga: "Mulai Rp130.000",
    desc: "", file: "artificial.pdf",
     batas: [{ setelah: 40, judul: "Model " }, 
             { setelah: 54, judul: "Model B" },]},
  { slug: "bunga-dukacita", nama: "Bunga Dukacita", hal: 127, upd: "5 Des 2026", v: "20261205", harga: "Mulai Rp250.000",
    desc: "", file: "bunga-dukacita.pdf",
    batas: [
      { setelah: 1, judul: "Standing Flowers" },
      { setelah: 31, judul: "Bunga Meja / Lilin / Altar" },
      { setelah: 60, judul: "Paket Duka Cita" },
      { setelah: 83, judul: "Bunga Foto" },
      { setelah: 99, judul: "Bunga Peti" },
      { setelah: 112, judul: "Bunga Salib" },
      { setelah: 122, judul: "Bunga Tabur" },
      { setelah: 125, judul: "Buket Mawar Khusus" },
      { setelah: 126, judul: "Mini Garden" },
    ] },
];
