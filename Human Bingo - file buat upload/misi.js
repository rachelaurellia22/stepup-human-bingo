// =====================================================================
//  HUMAN BINGO StepUp: daftar misi
//  Edit file ini pakai Notepad. Satu baris = satu kotak.
//    misi  : tulisan di kotak bingo
//    tanya : pertanyaan lanjutan yang wajib ditanya sebelum foto bareng
//  Isi 16 misi. Kalau lebih dari 16, tiap kartu ambil 16 secara acak.
//  Ganti angka "acak" (misal 1 jadi 2) buat ngacak ulang susunan semua kartu.
// =====================================================================
window.BINGO = {
  acak: 1,          // ganti angkanya buat susunan kartu baru
  jumlahTipe: 3,    // jumlah tipe kartu (A, B, C)
  wajibFoto: true,  // kotak baru dianggap terisi kalau ada foto bareng
  misi: [
    { misi: "Ke sini naik lebih dari 1 kendaraan",              tanya: "Naik apa aja tadi?" },
    { misi: "Pernah jualan sesuatu",                            tanya: "Jualan apa? Laku nggak?" },
    { misi: "Bisa gulung lidah",                                tanya: "Coba tunjukin dong!" },
    { misi: "Pengen kuliah di ITB",                             tanya: "Mau ambil jurusan apa?" },
    { misi: "Punya hewan peliharaan",                           tanya: "Hewan apa, siapa namanya?" },
    { misi: "Bulan lahirnya sama dengan kamu",                  tanya: "Bulan apa tuh?" },
    { misi: "Bisa lebih dari 3 bahasa",                         tanya: "Bahasa apa aja?" },
    { misi: "Anak tunggal",                                     tanya: "Enak nggak jadi anak tunggal?" },
    { misi: "Pernah jadi ketua kelas/ketua OSIS",               tanya: "Ketua apa, pas kelas berapa?" },
    { misi: "Kidal",                                            tanya: "Coba tulis namamu pakai tangan kiri!" },
    { misi: "Ga suka minum kopi",                               tanya: "Terus minum apa biar melek?" },
    { misi: "Suka banget anime :VVV",                           tanya: "Anime apa favoritnya?" },
    { misi: "Pake baju dengan warna sama dengan kamu",          tanya: "Kompakan! Warna favoritmu juga?" },
    { misi: "Postingan di IG/TikToknya lebih banyak dari kamu", tanya: "Kontennya tentang apa?" },
    { misi: "Lahirnya di luar Jabodetabek",                     tanya: "Lahir di mana?" },
    { misi: "Punya lebih dari 3 mantan",                        tanya: "Yang paling berkesan yang mana? 😆" },
  ],
};
