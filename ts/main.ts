const NOMOR_WA: string = "6282124686280";

const KUNCI_DRAF: string = "draf_kontak_umar";


type Draf = {
  nama: string;
  email: string;
  pesan: string;
};


const form = document.getElementById("formKontak") as HTMLFormElement;
const inputNama = document.getElementById("nama") as HTMLInputElement;
const inputEmail = document.getElementById("email") as HTMLInputElement;
const inputPesan = document.getElementById("pesan") as HTMLTextAreaElement;
const pesanInfo = document.getElementById("pesanInfo") as HTMLParagraphElement;
const tahun = document.getElementById("tahun") as HTMLSpanElement;


tahun.textContent = String(new Date().getFullYear());


function tampilkanInfo(teks: string, jenis: "salah" | "berhasil"): void {
  pesanInfo.textContent = teks;
  pesanInfo.className = "pesan-info " + jenis;
}


function simpanDraf(): void {
  const draf: Draf = {
    nama: inputNama.value,
    email: inputEmail.value,
    pesan: inputPesan.value,
  };
  localStorage.setItem(KUNCI_DRAF, JSON.stringify(draf));
}

function muatDraf(): void {
  const isi = localStorage.getItem(KUNCI_DRAF);

  if (isi === null) {
    return;
  }

  const draf: Draf = JSON.parse(isi);
  inputNama.value = draf.nama;
  inputEmail.value = draf.email;
  inputPesan.value = draf.pesan;
}

muatDraf();

inputNama.addEventListener("input", simpanDraf);
inputEmail.addEventListener("input", simpanDraf);
inputPesan.addEventListener("input", simpanDraf);


form.addEventListener("submit", function (event: Event): void {
  event.preventDefault();

  const nama: string = inputNama.value.trim();
  const email: string = inputEmail.value.trim();
  const pesan: string = inputPesan.value.trim();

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

  const teks: string =
    `Halo Umar, saya ${nama}.\n` +
    `Email: ${email}\n\n` +
    `${pesan}`;

  const alamat: string = `https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(teks)}`;

  window.open(alamat, "_blank");

  form.reset();
  localStorage.removeItem(KUNCI_DRAF);
  tampilkanInfo("Pesan siap dikirim. Tab WhatsApp sedang dibuka.", "berhasil");
});
