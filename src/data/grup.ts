// ====== GRUP KATALOG BARU (file terpisah dari katalog.ts) ======
// Produk yang PDF-nya sudah ada pakai pdf(...): "file", "upd", "v" terisi otomatis.
// Isi "hal" (jumlah halaman), "harga", dan "desc" lewat objek di belakangnya, contoh:
//   pdf("papan-balon", "Papan Balon", { hal: 40, harga: "Mulai Rp200.000", desc: "..." })
// Produk yang PDF-nya belum ada pakai baru(...) (kartu hanya punya tombol Tanya produk).
// Cover: public/img/{slug}.jpg. PDF: public/katalog/{slug}.pdf

export type Item = {
  slug: string;
  nama: string;
  hal: number;
  upd: string;
  v: string;
  harga: string;
  desc: string;
  file: string;
  tautan?: string; // kalau diisi, kartu menuju link ini (mis. "#hari-raya")
  batas?: { setelah: number; judul: string }[];
};

export type Grup = { id: string; judul: string; kecil?: boolean; dua?: boolean; items: Item[] };

const UPD = "11 Nov 2026"; // tanggal update yang tampil di web
const V = "20261111";      // versi cache PDF (ubah kalau PDF ditimpa)

const baru = (slug: string, nama: string, o: Partial<Item> = {}): Item =>
  ({ slug, nama, hal: 0, upd: "", v: "1", harga: "", desc: "", file: "", ...o });

const pdf = (slug: string, nama: string, o: Partial<Item> = {}): Item =>
  baru(slug, nama, { file: `${slug}.pdf`, upd: UPD, v: V, ...o });

export const grupBaru: Grup[] = [
  {
    id: "pilihan",
    judul: "Produk Pilihan Kami",
    items: [
      pdf("papan-balon", "Papan Balon", { hal: 24, upd: "8 Des 2026", v: "20261208" }),
      pdf("graduation", "Graduation", { hal: 25 }),
      pdf("bunga-papan-unik", "Bunga Papan Unik", { hal: 15, upd: "1 Des 2026", v: "20261201" }),
    ],
  },
  {
    id: "unggulan",
    judul: "Produk Unggulan",
    kecil: true,
    items: [
      pdf("paket-bundling", "Paket Bundling", { hal: 5 }),
      pdf("buket-duit-snack-box", "Buket Duit Snack Box", { hal: 17, upd: "30 Nov 2026", v: "20261130" }),
      pdf("bunga-vas", "Bunga Vas", { hal: 51 }),
      pdf("balon-mosaic", "Balon Mosaic", { hal: 15, upd: "30 Nov 2026", v: "20261130" }),
      pdf("new-born-gift", "New Born Gift", { hal: 30, upd: "28 Nov 2026", v: "20261128" }),
      pdf("rangkaian-anggrek", "Rangkaian Anggrek", { hal: 15 }),
      pdf("hampers-buah", "Hampers Buah", { hal: 35 }),
      pdf("bunga-papan-mini", "Bunga Papan Mini", { hal: 20, upd: "14 Des 2026", v: "20261214" }),
      pdf("bunga-papan-kertas", "Bunga Papan Kertas", { hal: 43 }),
      pdf("hari-raya", "Hari Raya", { hal: 54 }),
      pdf("bunga-papan-banner", "Bunga Papan Banner", { hal: 16 }),
      pdf("papan-backdrop", "Papan Backdrop", { hal: 22, upd: "1 Des 2026", v: "20261201" }),
      pdf("balon-gate", "Balon Gate", {
        hal: 15,
        upd: "26 Des 2026",
        v: "20261226b",
        batas: [
          { setelah: 3, judul: "Balon Gate & Gantung" },
          { setelah: 9, judul: "Balon Tower & Model Lainnya" },
        ],
      }),
      pdf("kusudama", "Kusudama", {
        hal: 6,
        upd: "17 Des 2026",
        v: "20261217",
        batas: [
          { setelah: 1, judul: "Kain Satin Premium" },
          { setelah: 3, judul: "Pinata Kusudama" },
          { setelah: 5, judul: "Bahan Cetakan Flexy" },
        ],
      }),
      pdf("bunga-wedding", "Bunga Wedding", {
        hal: 8,
        upd: "1 Des 2026",
        v: "20261201",
        batas: [
          { setelah: 3, judul: "Bunga Spion & Handle Pintu" },
          { setelah: 5, judul: "Corsage & Bunga Pengantin" },
        ],
      }),
      pdf("rupa-rupa", "Rupa-Rupa", { hal: 36, upd: "14 Des 2026", v: "20261214" }),
    ],
  },
];
