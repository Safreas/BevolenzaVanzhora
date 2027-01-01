/* =====================  UBAH DATA DI SINI  ===================== */

// Inti putra dan putri terpisah. Format: ["Nama", "Jabatan", "foto/namafile.jpg"]
const inti = {
  putra: [["Nama Ketua Putra","Ketua"], ["Nama Wakil Putra","Wakil Ketua"], ["Nama Sekretaris 1 Putra","Sekretaris 1"], ["Nama Sekretaris 2 Putra","Sekretaris 2"], ["Nama Bendahara 1 Putra","Bendahara 1"], ["Nama Bendahara 2 Putra","Bendahara 2"]],
  putri: [["Nama Ketua Putri","Ketua"], ["Nama Wakil Putri","Wakil Ketua"], ["Nama Sekretaris 1 Putri","Sekretaris 1"], ["Nama Sekretaris 2 Putri","Sekretaris 2"], ["Nama Bendahara 1 Putri","Bendahara 1"], ["Nama Bendahara 2 Putri","Bendahara 2"]]
};

// Contoh: ganti nama divisi, lalu isi daftar nama anggotanya.
// contoh("Putra", 5) membuat 5 nama sementara. Ganti dengan ["Ahmad", "Budi", ...]
let nomor = { Putra: 0, Putri: 0 };
const contoh = (g, n) => Array.from({ length: n }, () => `Anggota ${g} ${++nomor[g]}`);

// Putra: 7 divisi = 28 anggota + 6 inti = 34
const divisiPutra = {
  "Ibadah & Pendidikan": contoh("Putra", 4),
  "Bahasa": contoh("Putra", 4),
  "Keamanan": contoh("Putra", 4),
  "Kebersihan & Kesehatan": contoh("Putra", 4),
  "Olahraga & Kesenian": contoh("Putra", 4),
  "Penerangan & Konsumsi": contoh("Putra", 4),
  "Koperasi": contoh("Putra", 4)
};

// Putri: 11 divisi = 48 anggota + 6 inti = 54
const divisiPutri = {
  "Ibadah": contoh("Putri", 5),
  "Pendidikan": contoh("Putri", 5),
  "Bahasa": contoh("Putri", 5),
  "Keamanan": contoh("Putri", 5),
  "Kebersihan": contoh("Putri", 4),
  "Kesehatan": contoh("Putri", 4),
  "Olahraga": contoh("Putri", 4),
  "Kesenian": contoh("Putri", 4),
  "Penerangan": contoh("Putri", 4),
  "Konsumsi": contoh("Putri", 4),
  "Koperasi": contoh("Putri", 4)
};

// Tanggal: TAHUN-BULAN-HARI
// Foto: simpan di folder foto/<folder>/ dengan nama 1.jpg, 2.jpg, 3.jpg, ...
// "jumlah" = banyaknya foto. Foto 1.jpg menjadi sampul.
const acara = [
  { nama: "Acara Contoh 1", folder: "acara1", jumlah: 15, tanggal: "2027-01-16", tempat: "Aula", info: "Tulis deskripsi acara di sini." },
  { nama: "Acara Contoh 2", folder: "acara2", jumlah: 15, tanggal: "2027-02-13", tempat: "Lapangan", info: "Tulis deskripsi acara di sini." },
  { nama: "Acara Contoh 3", folder: "acara3", jumlah: 15, tanggal: "2027-03-06", tempat: "Masjid", info: "Tulis deskripsi acara di sini." },
  { nama: "Acara Contoh 4", folder: "acara4", jumlah: 15, tanggal: "2027-04-17", tempat: "Aula", info: "Tulis deskripsi acara di sini." },
  { nama: "Acara Contoh 5", folder: "acara5", jumlah: 15, tanggal: "2027-05-08", tempat: "Lapangan", info: "Tulis deskripsi acara di sini." },
  { nama: "Acara Contoh 6", folder: "acara6", jumlah: 15, tanggal: "2027-06-12", tempat: "Aula", info: "Tulis deskripsi acara di sini." }
];

const kontak = { Email: "emailopbs@contoh.com", Instagram: "@akun_opbs", Sekretariat: "Ruang OPBS" };

const JEDA_SLIDE = 4000;   // pindah otomatis tiap 4 detik
const JEDA_MANUAL = 8000;  // setelah digeser manual, tunggu 8 detik

/* =====================  KODE PROGRAM  ===================== */
const $ = id => document.getElementById(id);

// --- Data anggota
function daftar(g) {
  const divisi = g === "putra" ? divisiPutra : divisiPutri;
  const semua = inti[g].map(([nama, jabatan, foto]) => ({ nama, jabatan, foto, divisi: "Inti" }));
  for (const [d, orang] of Object.entries(divisi))
    orang.forEach(o => {
      const [nama, foto] = Array.isArray(o) ? o : [o];
      semua.push({ nama, foto, divisi: d, jabatan: "Divisi " + d });
    });
  return semua;
}

let gender = "putra", saring = "Semua", indeks = 0, jumlah = 0, anggotaTampil = [], timer, anggotaTerlihat = false;

function tampilAnggota() {
  const semua = daftar(gender);
  const pilihan = ["Semua", ...new Set(semua.map(a => a.divisi))];
  const posisiGeser = $("pilihDivisi").scrollLeft;
  $("pilihDivisi").innerHTML = pilihan.map(d => `<button class="${d === saring ? "aktif" : ""}" data-d="${d}">${d}</button>`).join("");
  $("pilihDivisi").scrollLeft = posisiGeser;
  tandaiSisa();
  const hasil = semua.filter(a => saring === "Semua" || a.divisi === saring);
  jumlah = hasil.length;
  anggotaTampil = hasil;
  $("slider").innerHTML = hasil.map(a => `
    <article class="anggota">
      <div class="foto">${a.nama.split(" ").slice(-2).map(k => k[0]).join("")}
        ${a.foto ? `<img src="${a.foto}" alt="Foto ${a.nama}" draggable="false" onerror="this.remove()">` : ""}</div>
    </article>`).join("");
  indeks = 0;
  susun(0, false);
  tulisKeterangan();
  jadwalkan(JEDA_SLIDE);
}

// --- Karusel 3D
// posisi = kartu yang ada di tengah (boleh pecahan saat sedang diseret)
function susun(posisi, halus = true) {
  const setengah = Math.floor(jumlah / 2);
  [...$("slider").children].forEach((kartu, i) => {
    // jarak terpendek dari tengah, supaya putarannya tidak ada ujungnya
    const d = ((i - posisi + setengah) % jumlah + jumlah) % jumlah - setengah;
    const jauh = Math.abs(d);
    const lompat = Math.abs(d - (kartu.dataset.d ?? d)) > jumlah / 2;  // pindah ujung: tanpa animasi
    kartu.style.transition = halus && !lompat ? "" : "none";
    kartu.style.transform = `translateX(${d * 104}%) perspective(900px) rotateY(${-Math.max(-3, Math.min(3, d)) * 10}deg) scale(${1.05 - Math.min(jauh, 3) * .05})`;
    kartu.style.opacity = jauh > 3.5 ? 0 : 1;
    kartu.style.zIndex = 100 - Math.round(jauh);
    kartu.style.pointerEvents = jauh > 3.5 ? "none" : "";
    kartu.dataset.d = d;
  });
}

function tulisKeterangan() {
  const a = anggotaTampil[indeks];
  $("keterangan").innerHTML = a ? `<h3>${a.nama}</h3>
    <p>${a.divisi === "Inti" ? a.jabatan + " - Pengurus Inti" : "Anggota - " + a.divisi}</p>
    <p class="seksi">${a.divisi === "Inti" ? "Bagian" : "Divisi"} <b>${a.divisi}</b></p>` : "<p>Belum ada anggota</p>";
}

function keSlide(i) {
  if (!jumlah) return;
  indeks = (i % jumlah + jumlah) % jumlah;
  susun(indeks);
  tulisKeterangan();
}

function jadwalkan(jeda) {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (anggotaTerlihat && !document.hidden && mulaiX === null) keSlide(indeks + 1);
    jadwalkan(JEDA_SLIDE);
  }, jeda);
}

const tekan = arah => { keSlide(indeks + arah); jadwalkan(JEDA_MANUAL); };
$("mundur").onclick = () => tekan(-1);
$("maju").onclick = () => tekan(1);
$("slider").onkeydown = e => {
  if (e.key === "ArrowLeft") tekan(-1);
  if (e.key === "ArrowRight") tekan(1);
};

// seret dengan mouse atau jari; klik foto samping untuk memindahkannya ke tengah
let mulaiX = null, geser = 0, diklik = null;
const langkah = () => ($("slider").firstElementChild?.offsetWidth || 1) * 1.04;
$("slider").addEventListener("pointerdown", e => {
  mulaiX = e.clientX; geser = 0; diklik = e.target.closest(".anggota");
  $("slider").setPointerCapture(e.pointerId);
});
$("slider").addEventListener("pointermove", e => {
  if (mulaiX === null) return;
  geser = (e.clientX - mulaiX) / langkah();
  if (Math.abs(geser) > .03) susun(indeks - geser, false);
});
function lepas(e) {
  if (mulaiX === null) return;
  mulaiX = null;
  if (Math.abs(geser) > .03) keSlide(indeks - (Math.round(geser) || Math.sign(geser) * (Math.abs(geser) > .2)));
  else if (e.type === "pointerup" && diklik) keSlide([...$("slider").children].indexOf(diklik));
  jadwalkan(JEDA_MANUAL);
}
$("slider").addEventListener("pointerup", lepas);
$("slider").addEventListener("pointercancel", lepas);

$("pilihGender").onclick = e => {
  if (!e.target.dataset.g) return;
  gender = e.target.dataset.g; saring = "Semua"; $("pilihDivisi").scrollLeft = 0;
  [...$("pilihGender").children].forEach(b => b.classList.toggle("aktif", b === e.target));
  tampilAnggota();
};
$("pilihDivisi").onclick = e => {
  if (!e.target.dataset.d) return;
  saring = e.target.dataset.d;
  tampilAnggota();
};

// --- Acara, hitung mundur, angka, kontak
const awalHari = new Date(); awalHari.setHours(0, 0, 0, 0);
const semuaAcara = acara
  .map(a => ({ ...a, waktu: new Date(a.tanggal + "T00:00:00") }))
  .sort((a, b) => a.waktu - b.waktu);
const mendatang = semuaAcara.filter(a => a.waktu >= awalHari);

if (mendatang.length) {
  const hari = Math.round((mendatang[0].waktu - awalHari) / 86400000);
  $("hitung").innerHTML = `Acara terdekat: <b>${mendatang[0].nama}</b><strong>${hari ? hari + " hari lagi" : "Hari ini!"}</strong>`;
} else $("hitung").textContent = "Belum ada acara mendatang.";

const putra = daftar("putra").length, putri = daftar("putri").length;
$("angka").innerHTML = [[putra + putri, "Anggota"], [putra, "Putra"], [putri, "Putri"]]
  .map(([n, t]) => `<div><b>${n}</b>${t}</div>`).join("");
$("daftarKontak").innerHTML = Object.entries(kontak).map(([k, v]) => `<p><b>${k}:</b> ${v}</p>`).join("");

tampilAnggota();

// --- Tulisan berjalan (diulang dua kali supaya tidak putus)
const kata = ["Bevolenza Vanzhora", ...Object.keys(divisiPutri)];
$("pita").innerHTML = [...kata, ...kata].map(k => `<span>${k}</span>`).join("");

// --- Menu atas
// tombol Instagram memakai akun di data "kontak" (selama masih contoh, menuju bagian Kontak)
if (kontak.Instagram && kontak.Instagram !== "@akun_opbs") {
  $("instagram").href = "https://instagram.com/" + kontak.Instagram.replace("@", "");
  $("instagram").target = "_blank";
  $("instagram").rel = "noopener";
}
const atas = $("atas");
const bukaMenu = buka => { atas.classList.toggle("buka", buka); $("tombolMenu").setAttribute("aria-expanded", buka); };
$("tombolMenu").onclick = () => bukaMenu(!atas.classList.contains("buka"));
document.querySelectorAll("header a").forEach(a => a.onclick = () => bukaMenu(false));

// tandai menu sesuai bagian yang sedang dibaca
function saatGulir() {
  const mentok = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  let kini = "";
  document.querySelectorAll("main section").forEach(s => { if (s.getBoundingClientRect().top <= innerHeight / 3) kini = s.id; });
  if (mentok) kini = "kontak";
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("aktif", a.hash === "#" + kini));
}
addEventListener("scroll", saatGulir, { passive: true });
saatGulir();

// kartu anggota hanya berputar saat terlihat di layar
new IntersectionObserver(([e]) => anggotaTerlihat = e.isIntersecting).observe($("slider"));

// --- Geser pilihan divisi (jari: otomatis; mouse: seret atau roda)
function tandaiSisa() {
  const el = $("pilihDivisi");
  el.classList.toggle("sisa-kiri", el.scrollLeft > 4);
  el.classList.toggle("sisa-kanan", el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
}
const baris = $("pilihDivisi");
let awalX = null, awalGeser = 0, terseret = false;
baris.addEventListener("scroll", tandaiSisa, { passive: true });
addEventListener("resize", tandaiSisa);
baris.addEventListener("pointerdown", e => {
  terseret = false;
  if (e.pointerType !== "mouse" || e.button) return;
  awalX = e.clientX; awalGeser = baris.scrollLeft;
});
addEventListener("pointermove", e => {
  if (awalX === null) return;
  if (Math.abs(e.clientX - awalX) > 5) terseret = true;
  if (terseret) baris.scrollLeft = awalGeser - (e.clientX - awalX);
});
addEventListener("pointerup", () => awalX = null);
// setelah menyeret, jangan dianggap klik
baris.addEventListener("click", e => { if (terseret) e.stopPropagation(); terseret = false; }, true);
baris.addEventListener("wheel", e => {
  const lama = baris.scrollLeft;
  baris.scrollLeft += e.deltaY;
  if (baris.scrollLeft !== lama) e.preventDefault();
}, { passive: false });
tandaiSisa();

// =====================  GALERI ACARA  =====================
const panggung = $("bingkai");
const tanggalPanjang = w => w.toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
const gambar = (a, no, tambahan = "") =>
  `<span class="gambar" ${tambahan}>${no}<img src="foto/${a.folder}/${no}.jpg" alt="${a.nama}, foto ${no}" draggable="false" onerror="this.remove()"></span>`;

// bingkai diulang sampai minimal 10, supaya putarannya tidak terlihat putus
const ulang = semuaAcara.length ? Math.ceil(10 / semuaAcara.length) : 0;
const urutan = Array.from({ length: ulang }, () => semuaAcara.map((_, i) => i)).flat();
panggung.innerHTML = urutan.map(i => {
  const a = semuaAcara[i];
  return `<button class="bingkai" data-acara="${i}" aria-label="Buka galeri ${a.nama}">
    ${gambar(a, 1)}
    <span class="info"><b>${a.nama}</b><span>📍 ${a.tempat}</span><span>${tanggalPanjang(a.waktu)}</span><small>${a.info}</small></span>
  </button>`;
}).join("");
const bingkai = [...panggung.children];

let tengah = 0, terbuka = null, terlihatAcara = false, tekanX = null, jarak = 0, ditekan = null, gantiTerakhir = 0, timerAcara;

// atur posisi semua bingkai; yang melebar mendorong tetangganya ke kiri dan kanan
function susunBingkai(posisi = tengah, halus = true) {
  const n = bingkai.length;
  if (!n || !panggung.clientWidth) return;
  const W = panggung.clientWidth;
  const lebar = lebarBingkai(), celah = Math.max(16, lebar * .16), langkahB = lebar + celah, setengah = Math.floor(n / 2);
  const besar = W <= 600 ? Math.min(W - 16, 420) : Math.min(W - 16, 920);
  const tambah = terbuka === null ? 0 : besar - lebar;
  const jarakDari = i => ((i - posisi + setengah) % n + n) % n - setengah;
  let dBuka = 0, koreksi = 0;
  if (terbuka !== null) {
    dBuka = jarakDari(terbuka);
    const kiri = W / 2 + dBuka * langkahB - besar / 2;
    koreksi = Math.min(Math.max(kiri, 8), W - besar - 8) - kiri;  // jangan keluar layar
  }
  bingkai.forEach((el, i) => {
    const d = jarakDari(i);
    const lompat = Math.abs(d - (el.dataset.d ?? d)) > n / 2;
    let x = W / 2 + d * langkahB - lebar / 2;
    if (terbuka !== null) x += koreksi + (i === terbuka ? -tambah / 2 : d < dBuka ? -tambah / 2 : tambah / 2);
    el.style.transition = halus && !lompat ? "" : "none";
    el.style.transform = `translateX(${x}px)`;
    el.style.width = i === terbuka ? besar + "px" : "";
    el.classList.toggle("lebar", i === terbuka);
    el.dataset.d = d;
  });
}
// lebar normal bingkai (diukur dari bingkai yang tidak sedang melebar)
const lebarBingkai = () => {
  const uji = document.createElement("div");
  uji.style.cssText = "position:absolute;visibility:hidden;width:var(--lebar)";
  panggung.appendChild(uji);
  const l = uji.offsetWidth;
  uji.remove();
  return l;
};

const buka = i => { terbuka = i; gantiTerakhir = Date.now(); susunBingkai(); };
const tutup = () => { if (terbuka !== null) buka(null); };
const pindah = arah => { tengah = (tengah + arah + bingkai.length) % bingkai.length; susunBingkai(); };

// otomatis bergeser, kecuali sedang disorot, diseret, atau galeri dibuka
function putarAcara() {
  clearTimeout(timerAcara);
  timerAcara = setTimeout(() => {
    if (terlihatAcara && !document.hidden && terbuka === null && tekanX === null && !panggung.hidden) pindah(1);
    putarAcara();
  }, 3000);
}

panggung.addEventListener("pointermove", e => {
  if (tekanX !== null) {
    jarak = e.clientX - tekanX;
    if (Math.abs(jarak) > 8) { terbuka = null; susunBingkai(tengah - jarak / (lebarBingkai() * 1.16), false); }
  } else if (e.pointerType !== "touch") {
    const el = e.target.closest(".bingkai");
    const i = bingkai.indexOf(el);
    if (el && i !== terbuka && Date.now() - gantiTerakhir > 500) buka(i);
  }
});
panggung.addEventListener("pointerleave", e => { if (e.pointerType !== "touch" && tekanX === null) { tutup(); putarAcara(); } });
panggung.addEventListener("pointerdown", e => {
  if (e.button) return;
  tekanX = e.clientX; jarak = 0; ditekan = e.target.closest(".bingkai");
});
addEventListener("pointerup", e => {
  if (tekanX === null) return;
  tekanX = null;
  if (Math.abs(jarak) > 8) {
    const n = bingkai.length, geserN = Math.round(jarak / (lebarBingkai() * 1.16)) || Math.sign(jarak) * (Math.abs(jarak) > 50);
    tengah = ((tengah - geserN) % n + n) % n;
    susunBingkai(); putarAcara();
  } else if (ditekan) {
    const i = bingkai.indexOf(ditekan);
    // HP: ketukan pertama melebarkan, ketukan kedua membuka galeri
    if (e.pointerType === "touch" && terbuka !== i) buka(i);
    else bukaGaleri(+ditekan.dataset.acara);
  }
});
addEventListener("pointercancel", () => { tekanX = null; susunBingkai(); });
addEventListener("pointerdown", e => { if (!panggung.contains(e.target)) tutup(); });
panggung.addEventListener("keydown", e => {
  const i = bingkai.indexOf(e.target);
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") { tutup(); pindah(e.key === "ArrowLeft" ? -1 : 1); }
  if (i >= 0 && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); bukaGaleri(+e.target.dataset.acara); }
});

// --- perpindahan tahap dengan animasi geser
const gerak = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350;
let sedangPindah = false;
async function geserTahap(dari, ke, arah, siapkan) {
  if (sedangPindah) return;
  sedangPindah = true;
  await dari.animate([{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateX(${-80 * arah}px)` }], { duration: gerak, easing: "ease-in" }).finished;
  dari.hidden = true; ke.hidden = false;
  siapkan?.();
  await ke.animate([{ opacity: 0, transform: `translateX(${80 * arah}px)` }, { opacity: 1, transform: "none" }], { duration: gerak, easing: "ease-out" }).finished;
  sedangPindah = false;
}

// rasio lebar:tinggi contoh, diganti rasio asli begitu foto termuat
const RASIO = [.7, 1, 2.3, .8, .85, 1.7, .7, 1.3, 1.3, .7, 3.2, 1.3, 2.3, 2, 1.4];
function bukaGaleri(i) {
  const a = semuaAcara[i];
  geserTahap(panggung, $("galeri"), 1, () => {
    $("kembali").innerHTML = gambar(a, 1) + `<b>${a.nama}</b>`;
    $("isiGaleri").innerHTML = Array.from({ length: a.jumlah }, (_, n) =>
      gambar(a, n + 1, `style="--r:${RASIO[n % RASIO.length]};--i:${n}"`)).join("") || "<p>Belum ada foto.</p>";
    $("isiGaleri").querySelectorAll("img").forEach(img =>
      img.addEventListener("load", () => img.parentElement.style.setProperty("--r", img.naturalWidth / img.naturalHeight)));
    $("acara").scrollIntoView();
  });
}
const tutupGaleri = () => geserTahap($("galeri"), panggung, -1, () => { terbuka = null; susunBingkai(tengah, false); });
$("kembali").onclick = tutupGaleri;
addEventListener("keydown", e => { if (e.key === "Escape" && !$("galeri").hidden) tutupGaleri(); });

addEventListener("resize", () => susunBingkai(tengah, false));
new IntersectionObserver(([e]) => terlihatAcara = e.isIntersecting, { threshold: .3 }).observe($("acara"));
susunBingkai(tengah, false);
putarAcara();
