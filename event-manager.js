/* Event Manager CLI */

const prompt = require("prompt-sync")();

const eventManager = {
  events: [],
  nextId: 1,

  tambahEvent() {
    console.clear();
    console.log("==============================");
    console.log("         TAMBAH EVENT         ");
    console.log("==============================");

    const judul = prompt("Masukkan Nama Event: ");
    if (judul.trim() === "") {
      console.log("\n❌ Nama event tidak boleh kosong!");
      return;
    }

    const kategori = prompt("Masukkan Kategori (Seminar/Workshop/dll): ");
    const tanggal = prompt("Masukkan Tanggal (YYYY-MM-DD): ");

    const eventBaru = {
      id: this.nextId++,
      judul: judul.trim(),
      kategori: kategori.trim() || "Umum",
      tanggal: tanggal.trim() || "Belum ditentukan",
    };

    this.events.push(eventBaru);
    console.log("\n✅ Event berhasil ditambahkan!");
  },

  lihatEvent() {
    console.clear();
    console.log("==============================");
    console.log("          DAFTAR EVENT        ");
    console.log("==============================");

    if (this.events.length === 0) {
      console.log("Belum ada event yang tersimpan.");
    } else {
      for (let item of this.events) {
        console.log(`${item.id}. [${item.kategori}] ${item.judul} - (${item.tanggal})`);
      }
    }
    console.log("==============================");
  },

  cariEvent() {
    console.clear();
    console.log("==============================");
    console.log("          CARI EVENT          ");
    console.log("==============================");

    if (this.events.length === 0) {
      console.log("Belum ada event untuk dicari.");
      return;
    }

    const kataKunci = prompt("Masukkan kata kunci pencarian: ");
    const hasil = this.events.filter(
      (item) =>
        item.judul.toLowerCase().includes(kataKunci.toLowerCase()) ||
        item.kategori.toLowerCase().includes(kataKunci.toLowerCase())
    );

    if (hasil.length === 0) {
      console.log("\n❌ Hasil pencarian tidak ditemukan.");
    } else {
      console.log(`\nDitemukan ${hasil.length} event:`);
      for (let item of hasil) {
        console.log(`📌 ID: ${item.id} | ${item.judul} [${item.kategori}] - Waktu: ${item.tanggal}`);
      }
    }
  },

  hapusEvent() {
    console.clear();
    console.log("==============================");
    console.log("          HAPUS EVENT         ");
    console.log("==============================");

    if (this.events.length === 0) {
      console.log("Belum ada event yang bisa dihapus.");
      return;
    }

    this.lihatEvent();
    const idInput = Number(prompt("\nMasukkan ID Event yang ingin dihapus: "));

    const indexHapus = this.events.findIndex((item) => item.id === idInput);

    if (indexHapus !== -1) {
      this.events.splice(indexHapus, 1);
      console.log("\n✅ Event berhasil dihapus!");
    } else {
      console.log("\n❌ Event dengan ID tersebut tidak ditemukan!");
    }
  },

  lihatStatistik() {
    console.clear();
    console.log("==============================");
    console.log("        STATISTIK EVENT       ");
    console.log("==============================");

    const totalEvent = this.events.length;
    console.log(`Total Event Tersimpan: ${totalEvent}`);

    if (totalEvent > 0) {
      // Hitung per kategori
      const kategoriCount = {};
      for (let item of this.events) {
        kategoriCount[item.kategori] = (kategoriCount[item.kategori] || 0) + 1;
      }

      console.log("\nJumlah per Kategori:");
      for (let [kategori, count] of Object.entries(kategoriCount)) {
        console.log(` - ${kategori}: ${count}`);
      }
    }
    console.log("==============================");
  },
};

// Loop Menu Utama
let berjalan = true;

while (berjalan) {
  console.clear();
  console.log(`
==============================
         EVENT MANAGER
==============================

1. Tambah Event
2. Lihat Event
3. Cari Event
4. Hapus Event
5. Lihat Statistik
6. Keluar

==============================
`);

  const pilihan = prompt("Pilih menu (1-6): ");

  switch (pilihan) {
    case "1":
      eventManager.tambahEvent();
      break;
    case "2":
      eventManager.lihatEvent();
      break;
    case "3":
      eventManager.cariEvent();
      break;
    case "4":
      eventManager.hapusEvent();
      break;
    case "5":
      eventManager.lihatStatistik();
      break;
    case "6":
      berjalan = false;
      console.clear();
      console.log("Terima kasih telah menggunakan Event Manager!");
      continue;
    default:
      console.log("\n❌ Menu tidak valid!");
  }

  if (berjalan) {
    prompt("\nTekan Enter untuk kembali ke menu...");
  }
}