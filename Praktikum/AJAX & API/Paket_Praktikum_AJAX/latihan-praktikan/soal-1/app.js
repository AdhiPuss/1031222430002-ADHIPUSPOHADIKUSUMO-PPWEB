// =====================================
// 1. MENGAMBIL ELEMEN HTML
// =====================================

const catatan = document.getElementById("catatan");
const hitungan = document.getElementById("hitungan");
const tombolHitungan = document.getElementById("tambahHitungan");
const waktuAwal = document.getElementById("waktuAwal");


// =====================================
// 2. MENAMPILKAN WAKTU AWAL
// =====================================

const waktu = new Date();

waktuAwal.textContent = waktu.toLocaleString("id-ID");


// =====================================
// 3. FITUR TAMBAH HITUNGAN
// =====================================

let jumlah = 0;

tombolHitungan.addEventListener("click", function () {

    jumlah++;

    hitungan.textContent = jumlah;

});


// =====================================
// 4. CATATAN PRAKTIKAN
// =====================================

catatan.addEventListener("input", function () {

    console.log("Catatan praktikan:", catatan.value);

});

// =====================================
// 5. MEMUAT PENGUMUMAN DENGAN XHR
// =====================================

const tombolPengumuman = document.getElementById("muatPengumuman");
const hasilPengumuman = document.getElementById("hasilPengumuman");

tombolPengumuman.addEventListener("click", function () {

    // Membuat objek XMLHttpRequest
    const xhr = new XMLHttpRequest();

    // Menampilkan status loading
    hasilPengumuman.textContent = "Sedang memuat pengumuman...";

    // Menonaktifkan tombol selama proses berlangsung
    tombolPengumuman.disabled = true;

    // Menentukan request GET secara asynchronous
    xhr.open("GET", "pengumuman.txt", true);

    // Menangani respons dari server
    xhr.onreadystatechange = function () {

        // Memastikan request sudah selesai
        if (xhr.readyState === 4) {

            // Memeriksa apakah respons berhasil
            if (xhr.status >= 200 && xhr.status < 300) {

                hasilPengumuman.textContent = xhr.responseText;

            } else {

                hasilPengumuman.textContent =
                    "Gagal memuat pengumuman. Status: " + xhr.status;

            }

            // Mengaktifkan tombol kembali
            tombolPengumuman.disabled = false;
        }
    };

    // Menangani kesalahan jaringan
    xhr.onerror = function () {

        hasilPengumuman.textContent =
            "Terjadi kesalahan jaringan.";

        tombolPengumuman.disabled = false;

    };

    // Mengirim request ke server
    xhr.send();

});

// =====================================
// 6. MENGAMBIL DATA PESERTA DENGAN FETCH
// =====================================

const sumber = document.getElementById("sumber");
const tombolPeserta = document.getElementById("ambilPeserta");
const statusPeserta = document.getElementById("statusPeserta");
const daftarPeserta = document.getElementById("daftarPeserta");

tombolPeserta.addEventListener("click", async function () {

    // Mengosongkan daftar peserta sebelumnya
    daftarPeserta.innerHTML = "";

    // Menampilkan status loading
    statusPeserta.textContent = "Sedang mengambil data peserta...";

    // Menonaktifkan tombol selama request
    tombolPeserta.disabled = true;

    // Menentukan URL berdasarkan sumber data
    let url;

    if (sumber.value === "mock") {
        url = "/api/users?delay=1500";
        // url = "/api/users?mode=error&delay=10000"; // eror 503
    } else {
        url = "https://jsonplaceholder.typicode.com/users";
    }

    try {

        // Mengirim request menggunakan Fetch
        const response = await fetch(url);

        // Memeriksa status HTTP
        if (!response.ok) {
            throw new Error("HTTP Error: " + response.status);
        }

        // Mengubah respons menjadi JSON
        const data = await response.json();

        // Membatasi maksimal 3 peserta
        const peserta = data.slice(0, 3);

        // Menampilkan data peserta
        peserta.forEach(function (user) {

            const item = document.createElement("li");

            item.textContent = user.name + " - " + user.email;

            daftarPeserta.appendChild(item);

        });

        statusPeserta.textContent =
            "Berhasil mengambil " + peserta.length + " peserta.";

    } catch (error) {

        // Menampilkan pesan jika terjadi error
        statusPeserta.textContent =
            "Gagal mengambil data: " + error.message;

    } finally {

        // Mengaktifkan tombol kembali
        tombolPeserta.disabled = false;

    }

});