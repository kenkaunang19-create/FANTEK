// 1. Mengambil semua elemen DOM yang diperlukan
const tombol = document.getElementById('tombol-hitung');
const tampilanHitung = document.getElementById('jumlah-klik');
const teksSalam = document.getElementById('teks-salam');

// 2. Data (State)
let hitungan = 0;
const namaPengguna = 'Developer Keren';
const targetPerubahan = 5; // Teks akan berubah saat klik ke-5

// 3. Menambahkan Event Listener
tombol.addEventListener('click', function() {
    
    // Logika Hitungan
    hitungan = hitungan + 1;
    tampilanHitung.textContent = hitungan;

    // Logika Perubahan Teks Salam
    if (hitungan === targetPerubahan) {
        // Mengubah konten teks H2
        teksSalam.textContent = `PENDO NGANA`;
        
        // Mengubah warna H2 dan tombol sebagai umpan balik visual
        teksSalam.style.color = '#ff6347'; // Merah
        tombol.style.backgroundColor = '#ff6347';
        
    } else if (hitungan > 10) {
        teksSalam.textContent = `Anda Sudah Klik ${hitungan} Kali!`;
    }
    
    console.log(`Jumlah klik: ${hitungan}`);
});