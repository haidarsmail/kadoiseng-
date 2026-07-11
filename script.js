let pageIndex = 0;
const pages = document.querySelectorAll(".page");

const pesan = `Haiiiiiiiiiii BEBEYYYYYYY,

Bebeyy, aku cuma mau bilang sesuatu dari hati aku yang paling dalam. Maaf ya kalau selama ini aku belum bisa jadi orang yang selalu ada setiap waktu buat kamu. Maaf kalau kadang aku terlalu sibuk, terlalu fokus sama urusan aku sendiri, sampai tanpa sadar bikin kamu merasa kurang diperhatikan. Tapi satu hal yang harus bebeyy tahu, sesibuk apa pun aku, sejauh apa pun keadaan bikin kita susah buat punya waktu bareng, perasaan aku ke bebeyy nggak pernah berubah.

Bebeyy itu bukan cuma seseorang yang aku cintai, tapi juga seseorang yang selalu punya tempat spesial di hati aku. Hadirnya bebeyy bikin hidup aku lebih berwarna, lebih tenang, dan lebih berarti. Cara bebeyy perhatian, cara bebeyy sabar menghadapi aku, cara bebeyy tetap bertahan walaupun aku kadang banyak kurangnya, itu semua benar-benar aku hargai.

Aku tahu mungkin aku belum sempurna. Aku masih banyak salah, masih sering kurang peka, masih sering bikin bebeyy nunggu, bahkan mungkin kadang bikin bebeyy kecewa. Tapi aku mau bebeyy tahu, aku nggak pernah berniat buat nyakitin hati bebeyy. Aku cuma manusia biasa yang masih belajar, tapi aku mau belajar jadi lebih baik untuk bebeyy.

Terima kasih ya bebeyy, karena sudah mau bertahan sejauh ini. Terima kasih karena tetap memilih aku, meskipun aku belum selalu bisa kasih yang terbaik. Terima kasih karena sudah jadi rumah yang nyaman buat aku pulang, jadi tempat aku bercerita, jadi alasan aku semangat, dan jadi seseorang yang selalu aku pikirkan di sela-sela hari aku.

Aku mungkin nggak selalu pandai merangkai kata, tapi perasaan aku ke bebeyy itu tulus. Aku ingin kita tetap sama-sama, saling mengerti, saling menjaga, dan saling menguatkan. Aku ingin terus memperbaiki diri supaya bebeyy nggak merasa sendirian lagi. Aku ingin bebeyy merasa dicintai, dihargai, dan diperjuangkan.

Bebeyy, jangan pernah merasa bahwa kamu nggak penting buat aku. Kamu penting banget. Kamu adalah salah satu hal terbaik yang pernah hadir di hidup aku. Aku bersyukur bisa kenal bebeyy, bisa dekat sama bebeyy, dan bisa punya seseorang sebaik bebeyy di hidup aku.

Aku janji akan berusaha lebih baik. Aku akan berusaha meluangkan waktu, lebih perhatian, lebih peka, dan lebih menjaga perasaan bebeyy. Aku nggak mau kehilangan bebeyy hanya karena aku terlalu lambat sadar bahwa bebeyy butuh aku. Aku mau kita tetap kuat, walaupun kadang keadaan nggak selalu mudah.

Aku cinta bebeyy, bukan cuma saat semuanya baik-baik saja, tapi juga saat kita sedang diuji. Aku cinta bebeyy dengan segala kelebihan dan kekurangan bebeyy. Semoga kita bisa terus bersama, saling memahami, dan saling membahagiakan.

Tetap sama aku ya, bebeyy. Aku masih mau banyak cerita sama kamu, masih mau banyak waktu sama kamu, masih mau bikin banyak kenangan indah sama kamu. Kamu selalu jadi orang spesial di hati aku, sekarang, nanti, dan seterusnya.
`;

let sudahKetik = false;

function nextPage() {
  pages[pageIndex].classList.remove("active");
  pageIndex++;

  if (pageIndex >= pages.length) {
    pageIndex = pages.length - 1;
  }

  pages[pageIndex].classList.add("active");

  if (pages[pageIndex].id === "page-letter" && !sudahKetik) {
    ketikPesan();
    sudahKetik = true;
  }
}

function ketikPesan() {
  const target = document.getElementById("typingText");
  let i = 0;
  target.innerHTML = "";

  const timer = setInterval(() => {
    target.innerHTML += pesan.charAt(i) === "\n" ? "<br>" : pesan.charAt(i);
    i++;

    if (i >= pesan.length) {
      clearInterval(timer);
    }
  }, 35);
}

const audio = document.getElementById("music");
const playBtn = document.getElementById("playBtn");
const barFill = document.getElementById("barFill");

function toggleMusic() {
  if (audio.paused) {
    audio.play();
    playBtn.textContent = "Ⅱ";
  } else {
    audio.pause();
    playBtn.textContent = "▶";
  }
}

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progress = (audio.currentTime / audio.duration) * 100;
    barFill.style.width = progress + "%";
  }
});

audio.addEventListener("ended", () => {
  playBtn.textContent = "▶";
  barFill.style.width = "0%";
});

function restart() {
  const music = document.getElementById("music");
  music.pause();
  music.currentTime = 0;
  pageIndex = 0;
  pages.forEach(p => p.classList.remove("active"));
  pages[0].classList.add("active");
  playBtn.textContent = "▶";
  barFill.style.width = "0%";
}
