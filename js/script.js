/* ================================================
   File  : script.js
   Fungsi: berisi fungsi-fungsi yang dipakai
           di semua halaman (bersama / shared)
   ================================================ */


/* ------------------------------------------------
   FUNGSI GREETING
   menentukan salam berdasarkan jam sekarang
   ------------------------------------------------ */
function getGreeting() {
  var jam = new Date().getHours(); // ambil jam saat ini (0-23)

  if (jam >= 5 && jam < 12) {
    return "Selamat Pagi";
  } else if (jam >= 12 && jam < 15) {
    return "Selamat Siang";
  } else if (jam >= 15 && jam < 19) {
    return "Selamat Sore";
  } else {
    return "Selamat Malam";
  }
}


/* ------------------------------------------------
   FUNGSI SESSION (menyimpan user yang login)
   pakai sessionStorage supaya data hilang
   kalau tab browser ditutup
   ------------------------------------------------ */
function simpanSession(dataUser) {
  // ubah object jadi teks JSON lalu simpan
  sessionStorage.setItem("user_login", JSON.stringify(dataUser));
}

function ambilSession() {
  var data = sessionStorage.getItem("user_login");
  if (data) {
    return JSON.parse(data); // ubah teks JSON balik ke object
  }
  return null;
}

function hapusSession() {
  sessionStorage.removeItem("user_login");
}

// fungsi ini dipanggil di awal setiap halaman
// kalau belum login, paksa balik ke halaman login
function cekLogin() {
  var user = ambilSession();
  if (user === null) {
    window.location.href = "index.html";
  }
  return user;
}


/* ------------------------------------------------
   FUNGSI MODAL
   buka dan tutup pop-up / modal box
   ------------------------------------------------ */
function bukaModal(idModal) {
  var modal = document.getElementById(idModal);
  modal.classList.add("tampil");
}

function tutupModal(idModal) {
  var modal = document.getElementById(idModal);
  modal.classList.remove("tampil");
}

// tutup modal kalau klik di luar kotak
window.onclick = function(event) {
  // kalau yang diklik adalah elemen dengan class modal-latar
  if (event.target.classList.contains("modal-latar")) {
    event.target.classList.remove("tampil");
  }
};


/* ------------------------------------------------
   FUNGSI LOGOUT
   ------------------------------------------------ */
function logout() {
  var konfirmasi = confirm("Apakah Anda yakin ingin keluar?");
  if (konfirmasi) {
    hapusSession();
    window.location.href = "index.html";
  }
}


/* ------------------------------------------------
   FUNGSI DROPDOWN NAVBAR (untuk menu Laporan)
   ------------------------------------------------ */
function toggleDropdown(idDropdown) {
  var isi = document.getElementById(idDropdown);
  if (isi.style.display === "block") {
    isi.style.display = "none";
  } else {
    isi.style.display = "block";
  }
}

// tutup dropdown kalau klik di tempat lain
document.addEventListener("click", function(event) {
  // cek apakah yang diklik ada di dalam dropdown
  if (!event.target.closest(".dropdown")) {
    var semuaDropdown = document.querySelectorAll(".dropdown-isi");
    semuaDropdown.forEach(function(d) {
      d.style.display = "none";
    });
  }
});


/* ------------------------------------------------
   FUNGSI ISI NAVBAR (nama user & greeting)
   dipanggil setelah halaman selesai dimuat
   ------------------------------------------------ */
function isiInfoNavbar() {
  var user = ambilSession();
  if (!user) return;

  // isi nama user di navbar kalau ada elemennya
  var elNama = document.getElementById("navbar-nama");
  if (elNama) {
    elNama.textContent = user.nama;
  }
}
