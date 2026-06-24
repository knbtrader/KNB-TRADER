// Menangkap elemen form
const loginForm = document.getElementById('loginForm');

// Menambahkan event listener saat form disubmit
loginForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah halaman reload

    // Mengambil nilai dari input
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Contoh validasi sederhana
    if(email === "admin@knb.com" && password === "123456") {
        alert("Login Berhasil! Selamat datang di KNB Trader.");
        // Anda bisa mengarahkan ke halaman dashboard di sini
        // window.location.href = "dashboard.html"; 
    } else {
        alert("Email atau Password salah!");
    }
});