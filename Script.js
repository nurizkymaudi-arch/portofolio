// Ambil semua tombol dengan class .btn
const buttons = document.querySelectorAll('.btn');

// Tambahkan event click ke setiap tombol
buttons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault(); // Supaya tidak redirect halaman
    alert("Project detail akan segera tersedia!");
  });
});