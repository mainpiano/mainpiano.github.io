# Main Piano: aplikasi Android dan iOS

Pembungkus [Capacitor](https://capacitorjs.com) di sekitar situs di folder induk. Kode situs tidak diduplikasi: `npm run sync-web` menyalinnya ke `app/www`.

## Android (APK)
Di GitHub: tab Actions, pilih **Build Android (APK)**, lalu Run workflow. Setelah selesai, unduh `main-piano-debug-apk` dari bagian Artifacts. Pasang di HP atau tablet Android (izinkan pemasangan dari sumber tak dikenal). APK ini mode debug, cocok untuk uji coba, belum untuk Play Store.

## iPad / iPhone tanpa Apple Developer berbayar (sideload)
1. Di GitHub: tab Actions, pilih **Build iPad/iPhone IPA**, Run workflow. Setelah selesai, unduh `MainPiano-ipa` (zip berisi `MainPiano.ipa`).
2. Di iPad: Pengaturan, Privasi & Keamanan, aktifkan **Mode Pengembang** (iPad restart).
3. Di Windows: pasang iTunes dan iCloud dari situs Apple (bukan Microsoft Store), lalu pasang [Sideloadly](https://sideloadly.io) atau [AltStore](https://altstore.io).
4. Sambungkan iPad dengan kabel, buka Sideloadly, tarik `MainPiano.ipa`, isi Apple ID Anda, tekan Start.
5. Di iPad: Pengaturan, Umum, VPN & Manajemen Perangkat, percayai profil Apple ID Anda.

Batas akun gratis: aplikasi kedaluwarsa tiap **7 hari** dan harus dipasang ulang dengan cara yang sama (AltStore bisa memperbarui otomatis saat iPad dan komputer satu Wi-Fi), maksimal 3 aplikasi sideload sekaligus. Untuk App Store atau TestFlight tetap perlu akun berbayar.

## Catatan
- Di dalam aplikasi, analisis YouTube memakai jalur mikrofon (sama seperti di HP dan tablet), karena tangkapan tab hanya ada di Chrome atau Edge komputer.
- Setelah mengubah `index.html` di folder induk, jalankan `npm run cap:sync` lagi sebelum build.
