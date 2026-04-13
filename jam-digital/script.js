function updateJam() {
    let sekarang = new Date();

    let jam = sekarang.getHours().toString().padStart(2, '0');
    let menit = sekarang.getMinutes().toString().padStart(2, '0');
    let detik = sekarang.getSeconds().toString().padStart(2, '0');

    document.getElementById("jam").innerText = `${jam}:${menit}:${detik}`;
}

setInterval(updateJam, 1000);

function updateTanggal() {
    let sekarang = new Date();

    let hari = sekarang.toLocaleDateString('id-ID', { weekday: 'long' });
    let tanggal = sekarang.getDate();
    let bulan = sekarang.toLocaleDateString('id-ID', { month: 'long' });
    let tahun = sekarang.getFullYear();

    document.getElementById("tanggal").innerText =
        `${hari}, ${tanggal} ${bulan} ${tahun}`;
}

function hitungWeton() {
    let sekarang = new Date();

    let hariMasehi = sekarang.getDay();

    let hariList = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
    let pasaranList = ["Wage", "Kliwon", "Legi","Pahing","Pon"];

    // acuan tanggal (boleh pakai 1 Januari 1970)
    let tanggalAwal = new Date(1970, 0, 1);
    let selisihHari = Math.floor((sekarang - tanggalAwal) / (1000 * 60 * 60 * 24));

    let pasaran = pasaranList[selisihHari % 5];
    let hari = hariList[hariMasehi];

    document.getElementById("weton").innerText =
        `Weton: ${hari} ${pasaran}`;
}

function updateSemua() {
    updateJam();
    updateTanggal();
    hitungWeton();
}

setInterval(updateSemua, 1000);
updateSemua();