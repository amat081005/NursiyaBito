/* ============================================================
   PENGATURAN KONTAK DAN WAKTU. Ubah nilai di antara tanda kutip.
   Kosongkan ("") untuk menyembunyikan kartu kontak tertentu.
   ============================================================ */
window.KONTAK = {
  instagram: "nursiya.bito",  /* tanpa @ */
  tiktok: "nursiya.bito",        /* tanpa @ */
  email: "nursiyabito@ung.ac.id"
};

/* ============================================================
   ZONA WAKTU: WIB = "Asia/Jakarta", WITA = "Asia/Makassar", WIT = "Asia/Jayapura"

   API KEY (agar daftar materi tampil rapi dengan jam yang benar):
   1. Buka console.cloud.google.com, buat proyek, lalu aktifkan "Google Drive API".
   2. Menu Credentials > Create credentials > API key.
   3. Batasi key: "Websites" = alamat website Anda (misal https://nama.netlify.app/*),
      dan "API restrictions" = Google Drive API.
   4. Tempel key di apiKey di bawah.
   Tanpa apiKey, website memakai tampilan bawaan Google Drive
   (jamnya mengikuti Google dan tidak bisa diatur).
   ============================================================ */
window.PENGATURAN = {
  apiKey: "",
  zona: "Asia/Makassar",
  zonaLabel: "WITA"
};
