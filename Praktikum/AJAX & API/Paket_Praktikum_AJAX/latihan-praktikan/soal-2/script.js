const btnMuat = document.getElementById('btnMuat');
const btnReload = document.getElementById('btnReload');
const btnBatal = document.getElementById('btnBatal');

let controller = null;

const status = document.getElementById('status');
const daftarPeserta = document.getElementById('daftarPeserta');

async function muatPeserta() {
    controller = new AbortController();

    btnBatal.disabled = false;

    status.textContent = 'Sedang memuat data peserta...';
    daftarPeserta.innerHTML = '';

    try {
        const response = await axios.get('/api/users?delay=1500', {
            signal: controller.signal
        });

        // const response = await axios.get('/api/users?delay=1500&mode=empty', {
        //     signal: controller.signal
        // }); // tidak ada data

        // const response = await axios.get('/api/users?mode=error&delay=1000', {
        //     signal: controller.signal
        // }); // eror 503

        // const response = await axios.get('/api/users?delay=1500', {
        //     signal: controller.signal,
        //     timeout: 500
        // }); // eror 500

        console.log(response.data);

        if (response.data.length === 0) {
            status.textContent = 'Tidak ada data peserta.';
            return;
        }

        status.textContent = 'Data peserta berhasil dimuat!';

        response.data.slice(0, 3).forEach((peserta) => {
            const item = document.createElement('p');

            item.textContent = `${peserta.name} - ${peserta.email}`;

            daftarPeserta.appendChild(item);
        });

    } catch (error) {
        if (axios.isCancel(error) || error.code === 'ERR_CANCELED') {
            status.textContent = 'Request berhasil dibatalkan!';
        } else {
            status.textContent = 'Gagal mengambil data peserta: ' + error.message;
        }

    } finally {
        btnBatal.disabled = true;
        controller = null;
    }
}

btnMuat.addEventListener('click', muatPeserta);
btnReload.addEventListener('click', muatPeserta);
btnBatal.addEventListener('click', function() {
    if (controller) {
        controller.abort();
    }
});


// Mengambil elemen form
const formPeserta = document.getElementById('formPeserta');
const inputNama = document.getElementById('nama');
const inputEmail = document.getElementById('email');
const btnKirim = document.getElementById('btnKirim');
const statusPOST = document.getElementById('statusPOST');

// Mengirim data peserta menggunakan Axios POST
formPeserta.addEventListener('submit', async function(event) {
    event.preventDefault();

    const nama = inputNama.value.trim();
    const email = inputEmail.value.trim();

    // Validasi input
    if (!nama || !email) {
        statusPOST.textContent = 'Nama dan email wajib diisi!';
        return;
    }

    try {
        btnKirim.disabled = true;
        btnKirim.textContent = 'Mengirim...';
        statusPOST.textContent = 'Sedang mengirim data peserta...';

        const response = await axios.post('/api/users', {
            name: nama,
            email: email
        });

        // const response = await axios.post('/api/users', {
        //     name: nama,
        //     email: 'email-salah'
        // });

        statusPOST.textContent =
            'Peserta berhasil didaftarkan! ID: ' + response.data.id;
        console.log('Respons POST:', response.data);
        formPeserta.reset();

        // Memuat ulang daftar peserta secara otomatis
        await muatPeserta();

    } catch (error) {
        statusPOST.textContent =
            'Gagal mendaftarkan peserta: ' + error.message;

    } finally {
        btnKirim.disabled = false;
        btnKirim.textContent = 'Daftarkan Peserta';
    }
});

