// Praktikum JS - Mengubah Teks & Event Klik
// Demo 1: Mengubah Teks

// 1. Seleksi elemen h1 dengan id 'judul'
const judul = document.getElementById('judul');

// 2. Ubah teksnya
judul.textContent = '✅ Teks berhasil diubah oleh JS!';
console.log('Demo 1 Selesai: Teks h1 telah diubah.');


// Demo 2: Event Klik Sederhana
// 1. Seleksi tombol dengan id 'tombol-sapa'
const tombolSapa = document.getElementById('tombol-sapa');

// 2. Buat fungsi yang dijalankan saat tombol diklik
function sapa() {
    alert('HALO! ANDA BERHASIL MENGKLIK TOMBOL!');
}

// 3.Pasang event Listener 'click' ke tombol, dan hubungkan ke funtion
tombolSapa.addEventListener('click', sapa);

// --- Demo 3: dark Mode Toggle ---

// 1. Seleksi tombol mode dengan id ''tombol-mode'
const tombolMode = document.getElementById('tombol-mode');

// 2. Seleksi elemen body (karena kita ingin mengubah style seluruh)
const body = document.querySelector('body');

//