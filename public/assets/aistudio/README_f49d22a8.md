# Hospital Lab Simulator – ATLM Edition

Starter kit Roblox Studio untuk simulasi pembelajaran ATLM. Proyek ini merupakan fondasi yang dapat dikembangkan, bukan game final dengan aset 3D profesional.

## Isi paket
- `ReplicatedStorage/Modules/CaseData.lua`: 50 kasus edukasi dan 150 pertanyaan (3 per kasus).
- `ServerScriptService/Bootstrap.server.lua`: RemoteEvents dan leaderboard stats.
- `ServerScriptService/HospitalMap.server.lua`: pembuatan peta rumah sakit sederhana, terminal departemen, dan pos profesi.
- `ServerScriptService/HospitalGame.server.lua`: validasi kuis di server, skor, progres, penyimpanan, leaderboard.
- `StarterPlayer/StarterPlayerScripts/HospitalClient.client.lua`: UI pemilihan kasus, kuis, feedback, dan leaderboard.
- `GOOGLE_AI_STUDIO_MASTER_PROMPT.txt`: prompt untuk mengembangkan proyek dengan Google AI Studio.

## Cara memasang di Roblox Studio
1. Buat pengalaman baru (Baseplate) di Roblox Studio.
2. Di `ReplicatedStorage`, buat Folder bernama `Modules`, lalu masukkan `CaseData.lua` sebagai ModuleScript dengan nama `CaseData`.
3. Di `ServerScriptService`, buat tiga Script: `Bootstrap`, `HospitalMap`, dan `HospitalGame`. Salin isi file yang sesuai.
4. Di `StarterPlayer > StarterPlayerScripts`, buat LocalScript bernama `HospitalClient`, lalu salin isi file.
5. Tekan Play untuk uji awal. Map dibuat otomatis saat server berjalan.
6. Untuk leaderboard persisten: Publish experience, buka Game Settings > Security, aktifkan **Enable Studio Access to API Services** untuk pengujian di Studio. Gunakan dengan hati-hati; idealnya uji pada experience terpisah.
7. Untuk uji multiplayer, gunakan Test > Start dengan beberapa pemain.
8. Publish, lalu uji melalui aplikasi Roblox di Android. Kontrol joystick dan lompat bawaan Roblox tetap tersedia.

## Kontrol
- Gerak dan lompat: kontrol default Roblox (otomatis tersedia di Android).
- Interaksi: dekati terminal/pos profesi dan tekan tombol ProximityPrompt.
- Chat: gunakan chat bawaan Roblox untuk komunikasi antarpemain.
- Terminal departemen: pilih kasus, baca skenario, jawab 3 soal, lalu selesaikan kasus.
- Leaderboard: tombol di kanan atas layar.

## Batasan versi starter
- Map menggunakan Part sederhana, bukan model rumah sakit realistis. Ganti dengan aset 3D orisinal dan optimalkan untuk perangkat mobile.
- NPC dokter/perawat dan alur kerja lintas profesi masih berupa fondasi interaksi pemain dan pemilihan peran.
- Kuis sudah memiliki 50 kasus dan 150 soal, tetapi beberapa soal menggunakan kerangka pertanyaan per departemen. Tinjau dan kembangkan agar setiap soal benar-benar spesifik terhadap kasus.
- Tidak ada file PPT yang disertakan. Unggah PPT/PDF ke Google AI Studio sebagai sumber materi; jangan menganggap materi sudah terintegrasi sebelum file diberikan dan diproses.
- Belum ada voice chat khusus. Voice chat Roblox bergantung pada kelayakan akun dan pengaturan platform.

## Catatan akademik dan keselamatan
Konten adalah simulasi pendidikan. Sesuaikan semua prosedur dengan kurikulum, SOP institusi, metode alat, pedoman nasional/internasional, dan supervisi dosen/ATLM penanggung jawab. Jangan gunakan hasil game untuk keputusan pasien nyata. Nilai rujukan, nilai kritis, interpretasi AST, dan cutoff molekuler tidak universal.
