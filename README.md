# AR LASER TAG - Android wrapper

Proyek Android sederhana yang membuka prototipe game AR Laser Tag dari folder assets melalui WebView.

## Build APK melalui GitHub Actions
1. Unggah seluruh isi folder proyek ini ke repository GitHub `AR-LASER-TAG` pada branch `main`.
2. Buka tab **Actions**.
3. Pilih **Build AR Laser Tag APK** lalu tekan **Run workflow** (atau tunggu workflow berjalan setelah push).
4. Setelah selesai, buka hasil workflow dan unduh artifact `AR-LASER-TAG-debug-apk`.
5. Ekstrak ZIP artifact dan pasang `app-debug.apk` di Android.

## Multiplayer
`server.js` adalah server WebSocket terpisah, bukan bagian dari APK. Jalankan di HP host dengan Node.js dan paket `ws`:

```bash
npm install ws
node server.js
```

Server mendengarkan port **8081**. Pastikan HP pemain berada pada Wi-Fi yang sama dan masukkan IP lokal HP host di menu Multiplayer. Alamat awal dalam game disetel ke `192.168.1.2:8081`; ubah jika IP host berbeda.

## Catatan
- Aplikasi meminta izin kamera saat game mulai.
- Game ini adalah prototipe kamera + overlay Three.js, bukan pelacakan ruang ARCore.
- Koneksi multiplayer memerlukan server `server.js` berjalan dan firewall/router mengizinkan koneksi LAN ke port 8081.
- Model senjata berada di `app/src/main/assets/models/modern-assault-rifle.glb`.
