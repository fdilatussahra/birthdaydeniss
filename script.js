const pages = document.querySelectorAll(".page");
const music = document.getElementById("bgMusic");
const musicButton = document.getElementById("musicButton");
const counter = document.getElementById("counter");
const confettiContainer = document.getElementById("confettiContainer");
const transitionScreen = document.getElementById("pageTransition");
const flame = document.getElementById("flame");
const cakeNote = document.getElementById("cakeNote");
const photoModal = document.getElementById("photoModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

let isPlaying = false;
let isBlown = false;
let birthdayConfettiDone = false;

const pageIds = ["home", "birthday", "message", "cake", "memories", "ending"];

function goTo(id) {
  const targetIndex = pageIds.indexOf(id);
  if (targetIndex === -1) return;
  pages.forEach((page) => page.classList.remove("active"));
  const target = document.getElementById(id);
  if (target) target.classList.add("active");
  if (counter) {
    const num = String(targetIndex + 1).padStart(2, "0");
    counter.textContent = `${num} / 06`;
  }
  if (id === "birthday" && !birthdayConfettiDone) {
    birthdayConfettiDone = true;
    createConfetti();
    createConfetti();
  }
  if (id === "cake") resetCake();
}

function startSurprise() {
  if (transitionScreen) {
    transitionScreen.classList.add("active");
    setTimeout(() => {
      transitionScreen.classList.remove("active");
      goTo("birthday");
      playMusic();
    }, 900);
  } else {
    goTo("birthday");
    playMusic();
  }
}

function playMusic() {
  if (!music) return;
  music.volume = 0.6;
  const p = music.play();
  if (p) {
    p.then(() => {
      isPlaying = true;
      if (musicButton) musicButton.textContent = "♫";
    }).catch(() => {
      isPlaying = false;
    });
  }
}

function toggleMusic() {
  if (!music) return;
  if (isPlaying) {
    music.pause();
    isPlaying = false;
    if (musicButton) musicButton.textContent = "♫";
  } else {
    playMusic();
  }
}

function createConfetti() {
  if (!confettiContainer) return;
  const colors = ["#5798c6", "#e4b95f", "#f7d9e5", "#b6d2e8", "#ffffff", "#ffca70"];
  for (let i = 0; i < 150; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 6 + Math.random() * 8;
    const left = Math.random() * 150;
    const duration = 2 + Math.random() * 2.5;
    const delay = Math.random() * 0.8;
    const isCircle = Math.random() > 0.5;
    const isStrip = !isCircle && Math.random() > 0.5;
    confetti.style.background = color;
    confetti.style.left = left + "vw";
    confetti.style.width = size + "px";
    confetti.style.height = isStrip ? size * 1.8 + "px" : size + "px";
    confetti.style.animationDuration = duration + "s";
    confetti.style.animationDelay = delay + "s";
    if (isCircle) confetti.style.borderRadius = "50%";
    confettiContainer.appendChild(confetti);
    setTimeout(() => {
      confetti.remove();
    }, (duration + delay) * 1000 + 500);
  }
}

function resetCake() {
  isBlown = false;
  if (flame) flame.classList.remove("blown");
  if (cakeNote) cakeNote.textContent = "Cepaat buat keinginan sebelum lilinnya matii! 🎉";
}

function blowCandle() {
  if (isBlown) return;
  isBlown = true;
  if (flame) flame.classList.add("blowing");
  setTimeout(() => {
    if (flame) flame.classList.add("blown");
    createConfetti();
    if (cakeNote) {
      cakeNote.textContent = "Yeayy! Semoga semua keinginan kamu terkabul ya! ✨";
    }
  }, 550);
  setTimeout(() => {
    goTo("memories");
  }, 4000);
}

const photoData = [
  { title: "memory 1", desc: "iki pas foto gae hpne vikoo" },
  { title: "memory 2", desc: "iki pas foto nde komputer labb" },
  { title: "memory 3", desc: "lek iki foto nggawe smart tv" },
  { title: "memory 4", desc: "ekhemm pro player te lewat senggol donkkkk" },
  { title: "memory 5", desc: "kaka tabola balee~" },
  { title: "memory 6", desc: "iki yo sek tabola bale" },
  { title: "memory 7", desc: "double date jareee, udan e garai malesss" },
  { title: "memory 8", desc: "foto nggae ipad e paks satu juniiii" },
  { title: "memory 9", desc: "ciakhhh menanggg" },
  { title: "memory 10", desc: "cisssss cekrek" },
  { title: "memory 11", desc: "iki lapo yo" },
  { title: "memory 12", desc: "HARI GURU ANJIRRR, TIWAS NYANG" },
  { title: "memory 13", desc: "cekrikkk" },
  { title: "memory 14", desc: "marani embege jier pas posoan" },
  { title: "memory 15", desc: "keracunan embegoy, cakit peyut🥺" },
  { title: "memory 16", desc: "stravaaa stravaaaa" },
  { title: "memory 17", desc: "kesell, foto sek" },
  { title: "memory 18", desc: "pbb syumm" },
  { title: "memory 19", desc: "otw cethol bar iki" },
  { title: "memory 20", desc: "embo iki pas opo" },
];

const aibData = [
  { title: "memmory 21", desc: "kok raimu koyo terpaksa ngunu den" },
  { title: "memory 22", desc: "'dennnn' 'op- cekrikkkkkkkk" },
  { title: "aib 3", desc: "KASUTMU ANJIRRRRR💔😭😭😭" },
  { title: "memmory 23", desc: "lapooo lapooo te ngamen a" },
  { title: "memmory 24", desc: "ade boboo" },
  { title: "memmory 25", desc: "ade bangun bobo terus senyum senyum" },
  { title: "memmory 26", desc: "salfok rasyaa jir" },
  { title: "memmory 27", desc: "iki mari dulinan mbe justin bieber mangkane ngene" },
  { title: "memmory 28", desc: "mbenakno kudung sekk" },
  { title: "memmory 29", desc: "hujannnnn ohh hujannnnn" },
  { title: "memmory 30", desc: "tutu sekk, loro weteng" },
  { title: "memmory 31", desc: "nglamun opo dennnn, kok koyo budrek ngunuu" },
  { title: "memmory 32", desc: "ade bobo dulu yaaa, tak kancingi lawanggg🥺" },
];

function openEnvelope() {
  const yellow = document.getElementById("envelopeYellow");
  const wrap = document.getElementById("envelopeWrap");
  const stack = document.getElementById("photoStack");
  const subtitle = document.getElementById("gallerySubtitle");
  const btn = document.querySelector(".envelope-btn");
  const nextBtn = document.getElementById("memoriesNextBtn");
  const aibWrap = document.getElementById("aibWrap"); // <-- INI YANG KURANG TADI
  
  if (yellow) yellow.classList.add("open");
  if (btn) btn.classList.add("opened");
  
  setTimeout(() => {
    if (wrap) wrap.style.display = "none";
    if (subtitle) subtitle.style.display = "none";
    if (stack) {
      stack.classList.remove("hidden");
      stack.querySelectorAll(".photo-vertical").forEach((el, i) => {
        el.style.animationDelay = (i * 0.12) + "s";
      });
    }
    if (aibWrap) aibWrap.classList.remove("hidden");
    if (nextBtn) nextBtn.classList.remove("hidden");
    createConfetti();
  }, 900);
}

// --- INI YANG BELUM ADA TADI, BIAR AMPLOP MERAH BISA DIBUKA ---
function openAibEnvelope() {
  const yellow = document.getElementById("envelopeAib");
  const wrap = document.getElementById("aibWrap");
  const stack = document.getElementById("aibStack");
  
  if (yellow) yellow.classList.add("open");
  
  setTimeout(() => {
    if (wrap) wrap.style.display = "none";
    if (stack) {
      stack.classList.remove("hidden");
      stack.querySelectorAll(".photo-vertical").forEach((el, i) => {
        el.style.animationDelay = (i * 0.12) + "s";
      });
    }
    createConfetti();
  }, 900);
}

function openPhoto(index) {
  const card = document.querySelectorAll("#photoStack .photo-card")[index];
  const img = card ? card.querySelector("img") : null;
  if (modalImage && img) {
    modalImage.src = img.src;
    modalImage.alt = img.alt;
  }
  if (modalTitle) modalTitle.textContent = photoData[index]?.title || "Little Moments";
  if (modalDescription) modalDescription.textContent = photoData[index]?.desc || "";
  if (photoModal) photoModal.classList.add("active");
}

function openAibPhoto(index) {
  const card = document.querySelectorAll("#aibStack .photo-card")[index];
  const img = card ? card.querySelector("img") : null;
  if (modalImage && img) {
    modalImage.src = img.src;
    modalImage.alt = img.alt;
  }
  if (modalTitle) modalTitle.textContent = aibData[index]?.title || "Aib";
  if (modalDescription) modalDescription.textContent = aibData[index]?.desc || "";
  if (photoModal) photoModal.classList.add("active");
}

function closePhoto(event) {
  if (event.target.id === "photoModal" || event.target.classList.contains("modal-close")) {
    if (photoModal) photoModal.classList.remove("active");
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && photoModal) {
    photoModal.classList.remove("active");
  }
});

function openWhatsApp() {
  const phone = "628816295798";
  window.open(`https://wa.me/${phone}`, "_blank");
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden && music) {
    music.pause();
    isPlaying = false;
    if (musicButton) musicButton.textContent = "♫";
  }
});

window.addEventListener("pagehide", () => {
  if (music) music.pause();
});
