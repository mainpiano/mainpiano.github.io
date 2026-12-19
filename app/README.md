# Main Piano: aplikasi Android dan iOS

Pembungkus [Capacitor](https://capacitorjs.com) di sekitar situs di folder induk. Kode situs tidak diduplikasi: `npm run sync-web` menyalinnya ke `app/www`.

## Android (APK)
Di GitHub: tab Actions, pilih **Build Android (APK)**, lalu Run workflow. Setelah selesai, unduh `main-piano-debug-apk` dari bagian Artifacts. Pasang di HP atau tablet Android (izinkan pemasangan dari sumber tak dikenal). APK ini mode debug, cocok untuk uji coba, belum untuk Play Store.

## iOS
Build iOS memerlukan Mac dengan Xcode dan akun Apple Developer (sekitar US$99 per tahun) untuk dipasang di iPad atau dikirim ke App Store.
Workflow **Build iOS** hanya memeriksa bahwa proyek bisa dikompilasi di server Mac milik GitHub, tanpa tanda tangan, jadi belum menghasilkan file yang bisa dipasang.

Di Mac:
```
cd app && npm install && npm run cap:sync && npx cap open ios
```
Lalu di Xcode pilih Team (akun Apple Developer), sambungkan iPad, dan tekan Run.

## Catatan
- Di dalam aplikasi, analisis YouTube memakai jalur mikrofon (sama seperti di HP dan tablet), karena tangkapan tab hanya ada di Chrome atau Edge komputer.
- Setelah mengubah `index.html` di folder induk, jalankan `npm run cap:sync` lagi sebelum build.
