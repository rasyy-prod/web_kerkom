// Data artikel utama
const articles = [
  {
    title: "Pengertian Minyak Jelantah",
    content: `Minyak jelantah adalah minyak goreng bekas pakai yang telah digunakan berulang kali untuk menggoreng makanan. Setelah dipakai beberapa kali, minyak ini mengalami perubahan warna, bau, dan kandungan kimia akibat pemanasan terus-menerus dan reaksi dengan sisa makanan.

🔹 Ciri-ciri Minyak Jelantah
- Warna menjadi lebih gelap (kecokelatan hingga kehitaman)
- Bau tengik atau gosong
- Kental dan meninggalkan residu
- Mengandung senyawa berbahaya seperti asam lemak bebas, peroksida, dan akrolein

🔹 Penyebab Kerusakan Minyak Goreng
- Pemanasan berulang pada suhu tinggi (>180°C)
- Kontaminasi dari sisa makanan atau air
- Oksidasi oleh udara selama proses menggoreng

🔹 Dampak Penggunaan Minyak Jelantah
- Kesehatan: Dapat memicu penyakit jantung, kanker, gangguan pencernaan, dan kerusakan hati
- Lingkungan: Bila dibuang sembarangan, dapat mencemari tanah dan air, serta menyumbat saluran pembuangan

🔹 Pemanfaatan Ulang yang Aman
- Biodiesel (bahan bakar alternatif)
- Sabun cair atau padat
- Lilin atau pelumas industri`
  },
  {
    title: "Dampak Minyak Jelantah bagi Kesehatan",
    content: `🔹 1. Menyebabkan Penyakit Jantung
Minyak jelantah mengandung lemak trans dan senyawa radikal bebas akibat pemanasan berulang. Zat ini dapat:
- Meningkatkan kolesterol jahat (LDL)
- Menurunkan kolesterol baik (HDL)
- Menyebabkan penyumbatan pembuluh darah (aterosklerosis)

🔹 2. Memicu Kanker
Senyawa karsinogenik seperti akrolein dan PAH dapat merusak DNA dan memicu pertumbuhan sel kanker.

🔹 3. Mengganggu Sistem Pencernaan
Minyak jelantah sulit dicerna, menyebabkan mual, diare, iritasi usus, dan gangguan penyerapan nutrisi.

🔹 4. Merusak Hati (Liver)
Zat oksidatif menumpuk di hati, memicu peradangan, perlemakan, atau gagal hati.

🔹 5. Menurunkan Sistem Kekebalan Tubuh
Zat beracun menghambat kerja sel darah putih, meningkatkan risiko infeksi.`,
    link_img: "https://qu.ax/TbcGP.png"
  },
  {
    title: "Dampak Minyak Jelantah terhadap Lingkungan",
    content: `🌍 1. Mencemari Air dan Tanah
Minyak membentuk lapisan di permukaan air/tanah, menghambat oksigen dan kesuburan.

🛢️ 2. Menyumbat Saluran Pembuangan
Minyak membeku di pipa, menyebabkan penyumbatan dan bau.

🌫️ 3. Menimbulkan Polusi Udara
Pembakaran minyak menghasilkan asap beracun.

🦠 4. Menjadi Sumber Pertumbuhan Bakteri
Minyak bekas jadi tempat berkembang biaknya bakteri dan jamur.

🔄 5. Pemborosan dan Potensi Energi Terbuang
Minyak jelantah bisa diolah jadi biodiesel atau sabun, bukan dibuang.`
  },
  {
    title: "Potensi Daur Ulang Minyak Jelantah",
    content: `🔄 Pengertian Daur Ulang
Minyak jelantah dapat diolah menjadi produk baru yang bermanfaat.

⚙️ 1. Biodiesel
Melalui transesterifikasi, minyak jadi bahan bakar ramah lingkungan.

🧼 2. Sabun
Proses saponifikasi menghasilkan sabun cair atau padat.

🕯️ 3. Lilin
Minyak disaring dan dicampur dengan parafin untuk lilin dekoratif.

🧴 4. Pelumas Industri
Minyak dimurnikan jadi pelumas biodegradable.

💡 5. Potensi Sosial
UMKM bisa mengolah minyak jelantah jadi produk bernilai ekonomi.`
  },
  {
    title: "Kesimpulan",
    content: "Minyak jelantah berdampak negatif bagi kesehatan dan lingkungan. Pengelolaan dan daur ulang yang tepat sangat penting."
  }
];

// Data anggota kelompok
const anggotaKelompok = [
  {
    nama: "Wahid hidayatullah",
    peran: "202343500944",
    foto: "https://qu.ax/bqNNj.jpg"
  },
  {
    nama: "Ahmad Al Rasyid",
    peran: "202343500897",
    foto: "https://qu.ax/KtGfc.png"
  },
  {
    nama: "Rafid Trian Rifadi",
    peran: "202343500988",
    foto: "https://qu.ax/RRJuB.jpeg"
  },
  {
    nama: "Rendi Feriyansah",
    peran: "202343500875",
    foto: "https://qu.ax/xfxeP.jpeg"
  },
  {
    nama: "Mohamad Abda Alif",
    peran: "202343500916",
    foto: "https://qu.ax/lYaNd.png"
  },
  {
    nama: "Yogi ismaya",
    peran: "202343501012",
    foto: "https://qu.ax/EAsUu.png"
  },
  {
    nama: "Diffa Algifari Adzsa",
    peran: "202343501007",
    foto: "https://qu.ax/VsCqm.jpg"
  },
  {
    nama: "Ridwan Nugraha Harahap",
    peran: "202343500917",
    foto: "https://qu.ax/rRoiN.png"
  }
];

// Data gambar & video galeri edukasi
const mediaData = [
  {
    type: "image",
    url: "https://qu.ax/eRlwk.jpeg",
    content: "Hasil pembuatan sabun dari minyak jelantah"
  },
  {
    type: "image",
    url: "https://qu.ax/lihfz.jpeg",
    content: "Hasil pembuatan lilin dari minyak jelantah"
  },
  {
    type: "image",
    url: "https://qu.ax/RHsor.jpeg",
    content: "Pelumas industri"
  },
  {
    type: "image",
    url: "https://qu.ax/wdAOG.jpeg",
    content: "Pengumpulan minyak jelantah"
  },
  {
    type: "image",
    url: "https://qu.ax/QxCJW.jpeg",
    content: "Biodiesel"
  },
  {
    type: "image",
    url: "https://qu.ax/SAwwT.jpeg",
    content: "Stop! Jangan buang minyak jelantah"
  }
];

// Render media slide
const mediaContainer = document.getElementById("mediaContainer");
if (mediaContainer) {
  mediaData.forEach((item) => {
    const card = document.createElement("div");
    card.className = "media-card";

    if (item.type === "image") {
      card.innerHTML = `
        <img src="${item.url}" alt="Media Edukasi" />
        <p>${item.content}</p>
      `;
    } else if (item.type === "video") {
      card.innerHTML = `
        <video controls>
          <source src="${item.url}" type="video/mp4" />
          Browser Anda tidak mendukung video.
        </video>
        <p>${item.content}</p>
      `;
    }

    mediaContainer.appendChild(card);
  });
}

// Slider logic (loop)
let currentIndex = 0;

const prevBtn = document.querySelector(".slide-btn.prev");
const nextBtn = document.querySelector(".slide-btn.next");
const cards = document.querySelectorAll(".media-card");

function updateSlider() {
  const cardWidth = cards[0].offsetWidth + 24; // card width + gap
  const visibleCount = Math.floor(mediaContainer.offsetWidth / cardWidth);
  const maxIndex = cards.length - visibleCount;

  if (currentIndex < 0) currentIndex = maxIndex;
  if (currentIndex > maxIndex) currentIndex = 0;

  const translateX = -(currentIndex * cardWidth);
  mediaContainer.style.transform = `translateX(${translateX}px)`;
}

nextBtn?.addEventListener("click", () => {
  currentIndex++;
  updateSlider();
});

prevBtn?.addEventListener("click", () => {
  currentIndex--;
  updateSlider();
});

window.addEventListener("resize", updateSlider);
updateSlider();

// 🎨 Floating Color Button & Custom Theme Logic
const colorButton = document.getElementById("colorButton");
const colorPanel = document.getElementById("colorPanel");
const navColorInput = document.getElementById("navColor");
const cardColorInput = document.getElementById("cardColor");
const textColorInput = document.getElementById("textColor");
const applyButton = document.getElementById("applyColor");
const resetButton = document.getElementById("resetColor");

const defaultColors = {
  "--primary-color": "#006400",
  "--card-bg": "#f5f5f5",
  "--text-color": "#333333"
};

// Toggle buka/tutup panel
if (colorButton && colorPanel) {
  colorButton.addEventListener("click", () => {
    colorPanel.classList.toggle("hidden");
  });
}

// Simpan warna sementara
let tempColors = {
  primary: navColorInput?.value || "#006400",
  card: cardColorInput?.value || "#f5f5f5",
  text: textColorInput?.value || "#333333"
};

// Update sementara
navColorInput?.addEventListener("input", (e) => tempColors.primary = e.target.value);
cardColorInput?.addEventListener("input", (e) => tempColors.card = e.target.value);
textColorInput?.addEventListener("input", (e) => tempColors.text = e.target.value);

// Terapkan warna baru
applyButton?.addEventListener("click", () => {
  document.documentElement.style.setProperty("--primary-color", tempColors.primary);
  document.documentElement.style.setProperty("--card-bg", tempColors.card);
  document.documentElement.style.setProperty("--text-color", tempColors.text);
  colorPanel.classList.add("hidden");
});

// Reset ke default
resetButton?.addEventListener("click", () => {
  for (const variable in defaultColors) {
    document.documentElement.style.setProperty(variable, defaultColors[variable]);
  }
  navColorInput.value = defaultColors["--primary-color"];
  cardColorInput.value = defaultColors["--card-bg"];
  textColorInput.value = defaultColors["--text-color"];
  tempColors = { primary: navColorInput.value, card: cardColorInput.value, text: textColorInput.value };
});

// Render kartu artikel utama
const articleContainer = document.getElementById("cardContainer");
if (articleContainer) {
  articles.forEach((article, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <h3>${article.title}</h3>
      <p>${article.content.slice(0, 120)}...</p>
      <button class="read-more" data-index="${index}">Read More</button>
    `;
    articleContainer.appendChild(card);
  });
}

// Render kartu anggota + buat loop mulus kanan
const anggotaContainer = document.getElementById("anggotaContainer");
if (anggotaContainer) {
  anggotaKelompok.forEach((anggota) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${anggota.foto}" alt="${anggota.nama}" />
      <h3>${anggota.nama}</h3>
      <p>${anggota.peran}</p>
    `;
    anggotaContainer.appendChild(card);
  });

  // Gandakan isi agar looping tanpa putus
  const clone = anggotaContainer.innerHTML;
  anggotaContainer.innerHTML += clone;
}


// Modal logic
const modal = document.getElementById("popupModal");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const modalImage = document.getElementById("modalImage");
const closeBtn = document.querySelector(".close");

document.addEventListener("click", function (e) {
  if (e.target.classList.contains("read-more")) {
    const index = e.target.getAttribute("data-index");
    const article = articles[index];
    modalTitle.textContent = article.title;
    modalContent.textContent = article.content;

    if (article.link_img) {
      modalImage.src = article.link_img;
      modalImage.style.display = "block";
      modalImage.alt = article.title;
    } else {
      modalImage.style.display = "none";
      modalImage.src = "";
    }

    modal.style.display = "block";
  }
});

closeBtn.onclick = () => {
  modal.style.display = "none";
};

window.onclick = e => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};

// Toggle dark mode
const modeToggle = document.getElementById("modeToggle");
if (modeToggle) {
  modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    modeToggle.src = document.body.classList.contains("dark-mode")
      ? "https://qu.ax/JEYYv.png"
      : "https://qu.ax/KEmMv.png";
  });
}


// Form kirim pesan (dummy)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Terima kasih, pesan Anda telah dikirim!");
    contactForm.reset();
  });
}
