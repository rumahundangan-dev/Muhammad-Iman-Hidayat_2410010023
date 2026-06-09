// ==========================================================
// Langkah 1: Seleksi Elemen (Membuat variabel const untuk memegang elemen)
// ==========================================================

// Seleksi elemen bohlam (lampu)
const bohlam = document.getElementById('bohlam');

// Seleksi tombol ON
const tombolOn = document.getElementById('tombol-on');

// Seleksi tombol OFF
const tombolOff = document.getElementById('tombol-off');


// ==========================================================
// Langkah 2: Buat Fungsi (Event Handler)
// ==========================================================

/*
 * Fungsi untuk menyalakan lampu.
 * Menambahkan class 'nyala' ke elemen bohlam.
 */
function nyalakanLampu() {
    bohlam.classList.add('nyala'); // Tambah class CSS 'nyala' ke elemen bohlam
    console.log('Lampu dinyalakan.');
}

/*
 * Fungsi untuk mematikan lampu.
 * Menghapus class 'nyala' dari elemen bohlam.
 */
function matikanLampu() {
    bohlam.classList.remove('nyala'); // Hapus class CSS 'nyala' dari elemen bohlam
    console.log('Lampu dimatikan.');
}


// ==========================================================
// Langkah 3: Pasang Pendengar (Event Listener)
// ==========================================================

// Pasang listener 'click' pada tombol ON untuk memanggil nyalakanLampu()
tombolOn.addEventListener('click', nyalakanLampu);

// Pasang listener 'click' pada tombol OFF untuk memanggil matikanLampu()
tombolOff.addEventListener('click', matikanLampu);