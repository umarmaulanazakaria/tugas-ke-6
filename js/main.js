"use strict";
const NOMOR_WA = "6281234567890";
const KUNCI_DRAF = "draf_kontak_umar";
const form = document.getElementById("formKontak");
const inputNama = document.getElementById("nama");
const inputEmail = document.getElementById("email");
const inputPesan = document.getElementById("pesan");
const pesanInfo = document.getElementById("pesanInfo");
const tahun = document.getElementById("tahun");
tahun.textContent = String(new Date().getFullYear());
function tampilkanInfo(teks, jenis) {
  pesanInfo.textContent = teks;
  pesanInfo.className = "pesan-info " + jenis;
}
function simpanDraf() {
  const draf = {
    nama: inputNama.value,
    email: inputEmail.value,
    pesan: inputPesan.value,
  };
  localStorage.setItem(KUNCI_DRAF, JSON.stringify(draf));
}
function muatDraf() {
  const isi = localStorage.getItem(KUNCI_DRAF);
  // Kalau belum pernah menyimpan, isi bernilai null. Hentikan fungsi.
  if (isi === null) {
    return;
  }
  const draf = JSON.parse(isi);
  inputNama.value = draf.nama;
  inputEmail.value = draf.email;
  inputPesan.value = draf.pesan;
}
muatDraf();
inputNama.addEventListener("input", simpanDraf);
inputEmail.addEventListener("input", simpanDraf);
inputPesan.addEventListener("input", simpanDraf);
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  const pesan = inputPesan.value.trim();
  if (nama === "") {
    tampilkanInfo("Nama belum diisi.", "salah");
    inputNama.focus();
    return;
  }

  if (email === "" || !email.includes("@")) {
    tampilkanInfo("Email belum benar. Contoh: nama@email.com", "salah");
    inputEmail.focus();
    return;
  }
  if (pesan.length < 10) {
    tampilkanInfo("Pesan terlalu pendek, minimal 10 huruf.", "salah");
    inputPesan.focus();
    return;
  }
  const teks =
    `Halo Umar, saya ${nama}.\n` + `Email: ${email}\n\n` + `${pesan}`;
  const alamat = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`;
  window.open(alamat, "_blank");
  form.reset();
  localStorage.removeItem(KUNCI_DRAF);
  tampilkanInfo("Pesan siap dikirim. Tab WhatsApp sedang dibuka.", "berhasil");
});
