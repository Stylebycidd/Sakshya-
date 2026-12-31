/* ==================================================================
   CUSTOMIZE EVERYTHING HERE  (you don't need to edit HTML or CSS)
   - Keep the quotes and the commas.
   - {name} is replaced with the recipient's name.
   - Leave a text as "" to hide it.
   ================================================================== */
const CONFIG = {
  // Who it is for
  recipientName: "My Love",
  senderName: "Yours, Sakshu",
  pageTitle: "Happy New Year, {Anisha}",

  // 1. Opening card
  introKicker: "For {name}",
  welcomeHeading: "Happy New Year!",
  welcomeMessage: "Before the year begins, I wanted to give you something made only for you.",
  introSeconds: 4.5,

  // 2. Photo gallery
  galleryKicker: "Our little album",
  galleryHeading: "Moments of you",
  introMessage: "Every one of these is a moment I would happily live again. Take your time.",
  nextButton: "Move Next",

  // Photos: shown in this order. Move lines around to reorder.
  // If a face gets cropped, write the line like this:
  //   { file: "photo3.jpg", focus: "50% 20%" },
  //   (first number = left/right, second = up/down; smaller = higher)
  images: [
    "image1.jpg",
"image2.jpg",
"image3.jpg",
"image4.jpg",
"image5.jpg",
"image6.jpg",
"image7.jpg",
"image8.jpg",
"image9.jpg",
"image10.jpg",
"image11.jpg",
"image12.jpg",
"image13.jpg",
"image14.jpg",
"image15.jpg",
"image16.jpg",
"image17.jpg",
"image18.jpg",
"image19.jpg",
"image20.jpg",
"image21.jpg",
"image22.jpg",
"image23.jpg",
"image24.jpg",
"image25.jpg",
"image26.jpg",
"image27.jpg",
"image28.jpg"
  ],

  // 3. Music
  musicKicker: "A song for you",
  musicTitle: "The one you Love♥️",
  musicArtist: "",
  musicFile: "music.mp3",
  albumArt: "photo1.jpg",          // any photo file name
  pauseMusicOnFinalScreen: false,  // false = song keeps playing over the letter
  musicError: "The song couldn't play. Please check that the music file is in this folder.",

  // 4. Final letter (each line in [ ] is one paragraph)
  finalHeading: "Happy New Year!",
  salutation: "{name},",
  finalMessage: [
    "This year was tough nd tbh i didnt knew how to survive this year but, u were the only perosn who made me believe who iam nd what i can do♥️. You made me believe that giving up was never a choice sakshya...It was never an option..
As the days went i became more confident, though god took u away from me🥀 nd i respect that also ik that if it would have been written..we would be together nd i will make sure to change my self till then..i will make sure to become the best version for my self nd anishuuu... I would make sure u would be proud of me...
Happy new year my love..cutie patootiee🎀
Baccha ...princesss🎀
I hope this upcoming year will be filled with many happy things nd u would enjoy ur life trullly❤️‍🩹...
I would always be there watching over 👀u, supporting u🫂....
I will be always be standing beside u otherwise behind u

But on top of thst infront of u ...
Hehehe 
I love u 
Anisha.... 💗💌
"
  ],
  signOff: "With all my love,",

  // Small details
  floatingHearts: 14,
  photoAlt: "A photo of {name}",
  closeLabel: "Close photo",
  playLabel: "Play music",
  pauseLabel: "Pause music",
  seekLabel: "Song position"
};

/* ==================================================================
   CODE (no need to edit below)
   ================================================================== */
const $ = (id) => document.getElementById(id);
const fill = (text) => String(text).split("{name}").join(CONFIG.recipientName);
const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Text ---------- */
document.title = fill(CONFIG.pageTitle);
document.querySelectorAll("[data-text]").forEach((el) => {
  el.textContent = fill(CONFIG[el.dataset.text] || "");
});
$("close").setAttribute("aria-label", CONFIG.closeLabel);
$("play").setAttribute("aria-label", CONFIG.playLabel);
$("seek").setAttribute("aria-label", CONFIG.seekLabel);
document.documentElement.style.setProperty("--intro-time", CONFIG.introSeconds + "s");

/* ---------- Screen changes ---------- */
let current = null;
let busy = false;

function showScreen(id, done) {
  if (busy) return;
  busy = true;
  const next = $(id);
  const previous = current;

  const enter = () => {
    if (previous) previous.classList.remove("shown");
    next.classList.add("shown");
    window.scrollTo(0, 0);
    void next.offsetWidth; // lets the fade-in start
    next.classList.add("active");
    current = next;
    busy = false;
    if (done) done();
  };

  if (previous) {
    previous.classList.remove("active");
    setTimeout(enter, calm ? 0 : 900);
  } else {
    enter();
  }
}

/* ---------- Floating hearts ---------- */
(function makeHearts() {
  if (calm) return;
  const colors = ["#d8c19a", "#dcb8ae", "#c99a95", "#e4d3bc"];
  const box = $("hearts");
  for (let i = 0; i < CONFIG.floatingHearts; i++) {
    const size = 9 + Math.random() * 15;
    const duration = 16 + Math.random() * 16;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.innerHTML = '<path d="M12 21S3 15 3 8.8C3 6 5 4 7.6 4c1.900 0 3.500 1 4.400 2.600C12.900 5 14.500 4 16.400 4 19 4 21 6 21 8.800 21 15 12 21 12 21z"/>';
    svg.style.cssText =
      "width:" + size + "px;height:" + size + "px;" +
      "left:" + ((i + Math.random()) / CONFIG.floatingHearts) * 100 + "%;" +
      "color:" + colors[i % colors.length] + ";" +
      "animation-duration:" + duration + "s;" +
      "animation-delay:-" + Math.random() * duration + "s";
    box.appendChild(svg);
  }
})();

/* ---------- Gallery ---------- */
const photos = CONFIG.images.map((item) =>
  typeof item === "string" ? { file: item, focus: "50% 30%" } : item
);
let openIndex = -1;
let opener = null;

const watcher = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          watcher.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -5% 0px" })
  : null;

(function buildGallery() {
  const fragment = document.createDocumentFragment();
  photos.forEach((photo, i) => {
    const frame = document.createElement("button");
    frame.type = "button";
    frame.className = "photo";

    const img = document.createElement("img");
    img.alt = fill(CONFIG.photoAlt);
    img.loading = i < 3 ? "eager" : "lazy";
    img.decoding = "async";
    img.style.objectPosition = photo.focus || "50% 30%";
    img.onerror = () => {
      photo.broken = true;
      frame.classList.add("missing");
      frame.textContent = "\u2661";
      frame.disabled = true;
    };
    img.src = photo.file;

    frame.appendChild(img);
    frame.addEventListener("click", () => openPhoto(i, frame));
    fragment.appendChild(frame);
    if (watcher) watcher.observe(frame);
    else frame.classList.add("visible");
  });
  $("grid").appendChild(fragment);
})();

/* ---------- Lightbox (tap outside or X to close, swipe to browse) ---------- */
function openPhoto(i, from) {
  if (photos[i].broken) return;
  openIndex = i;
  if (from) opener = from;
  $("bigPhoto").src = photos[i].file;
  $("bigPhoto").alt = fill(CONFIG.photoAlt);
  $("lightbox").hidden = false;
  document.body.classList.add("locked");
  $("close").focus({ preventScroll: true });
}

function closePhoto() {
  $("lightbox").hidden = true;
  document.body.classList.remove("locked");
  if (opener) opener.focus({ preventScroll: true });
}

function stepPhoto(direction) {
  let i = openIndex;
  for (let n = 0; n < photos.length; n++) {
    i = (i + direction + photos.length) % photos.length;
    if (!photos[i].broken) return openPhoto(i);
  }
}

let touchX = null;
let swiped = false;
$("lightbox").addEventListener("touchstart", (e) => {
  touchX = e.touches.length === 1 ? e.touches[0].clientX : null;
  swiped = false;
}, { passive: true });
$("lightbox").addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const moved = e.changedTouches[0].clientX - touchX;
  if (Math.abs(moved) > 50) {
    swiped = true;
    stepPhoto(moved < 0 ? 1 : -1);
  }
}, { passive: true });
$("lightbox").addEventListener("click", (e) => {
  if (!swiped && e.target !== $("bigPhoto")) closePhoto();
  swiped = false;
});
document.addEventListener("keydown", (e) => {
  if ($("lightbox").hidden) return;
  if (e.key === "Escape") closePhoto();
  if (e.key === "ArrowRight") stepPhoto(1);
  if (e.key === "ArrowLeft") stepPhoto(-1);
});

/* ---------- Music player ---------- */
const audio = new Audio();
audio.preload = "metadata";
let seeking = false;

const clock = (s) =>
  isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "--:--";

function setPlaying(on) {
  $("player").classList.toggle("playing", on);
  $("play").setAttribute("aria-label", on ? CONFIG.pauseLabel : CONFIG.playLabel);
}

function setBar(ratio) {
  $("seek").value = Math.round(ratio * 1000);
  $("seek").style.setProperty("--fill", ratio * 100 + "%");
}

function updateTime() {
  if (seeking) return;
  $("current").textContent = clock(audio.currentTime);
  if (isFinite(audio.duration) && audio.duration > 0) setBar(audio.currentTime / audio.duration);
}

function showDuration() {
  $("total").textContent = clock(audio.duration);
  $("seek").disabled = !isFinite(audio.duration);
}

audio.addEventListener("loadedmetadata", showDuration);
audio.addEventListener("durationchange", showDuration);
audio.addEventListener("timeupdate", updateTime);
audio.addEventListener("playing", () => { $("status").textContent = ""; setPlaying(true); });
audio.addEventListener("pause", () => setPlaying(false));
audio.addEventListener("waiting", () => setPlaying(false));
audio.addEventListener("ended", () => {
  audio.currentTime = 0;
  setPlaying(false);
  updateTime();
});
audio.addEventListener("error", () => {
  setPlaying(false);
  $("status").textContent = CONFIG.musicError;
});
audio.src = CONFIG.musicFile;

$("play").addEventListener("click", () => {
  if (!audio.paused) return audio.pause();
  if (audio.error) audio.load(); // try again
  const attempt = audio.play();
  if (attempt) attempt.catch((err) => {
    if (err.name !== "AbortError") $("status").textContent = CONFIG.musicError;
  });
});

$("seek").addEventListener("input", () => {
  seeking = true;
  const ratio = $("seek").value / 1000;
  setBar(ratio);
  $("current").textContent = clock(ratio * audio.duration);
});
$("seek").addEventListener("change", () => {
  if (isFinite(audio.duration)) audio.currentTime = ($("seek").value / 1000) * audio.duration;
  seeking = false;
});

if (CONFIG.albumArt) {
  const art = new Image();
  art.onload = () => {
    const url = 'url("' + CONFIG.albumArt + '")';
    $("sleeve").style.backgroundImage = url;
    $("recordLabel").style.backgroundImage = url;
  };
  art.src = CONFIG.albumArt;
}

/* ---------- Fireworks ---------- */
const fireworks = (function () {
  const canvas = $("sky");
  const ctx = canvas.getContext("2d");
  const colors = ["#e8c98a", "#fff4df", "#f3c1a0", "#d59a96"];
  const MAX_SPARKS = 750;
  let width = 0, height = 0, frame = 0, last = 0, wait = 0, age = 0, running = false;
  let rockets = [], sparks = [];

  // one small glow image per colour (much faster than canvas shadows)
  const glows = colors.map((color) => {
    const c = document.createElement("canvas");
    c.width = c.height = 32;
    const g = c.getContext("2d");
    const shade = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    shade.addColorStop(0, "#fff");
    shade.addColorStop(0.18, color);
    shade.addColorStop(0.45, color + "55");
    shade.addColorStop(1, color + "00");
    g.fillStyle = shade;
    g.fillRect(0, 0, 32, 32);
    return c;
  });

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth, h = window.innerHeight;
    // ignore the small height jumps when a phone's address bar moves
    if (w === width && Math.abs(h - height) < 120) return;
    width = w;
    height = h;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function launch() {
    const x = width * (0.12 + Math.random() * 0.76);
    const target = height * (0.08 + Math.random() * 0.3);
    rockets.push({ x: x, y: height, target: target, speed: (height - target) / (0.8 + Math.random() * 0.4), color: Math.floor(Math.random() * colors.length) });
  }

  function burst(x, y, color) {
    const count = width < 600 ? 80 : 120;
    const power = Math.min(width, 700) * (0.3 + Math.random() * 0.2);
    for (let i = 0; i < count && sparks.length < MAX_SPARKS; i++) {
      const angle = Math.random() * Math.PI * 2;
      const force = power * (i % 4 ? 0.65 + Math.random() * 0.35 : Math.random() * 0.6);
      sparks.push({
        x: x, y: y,
        vx: Math.cos(angle) * force,
        vy: Math.sin(angle) * force,
        life: 1,
        fade: 0.42 + Math.random() * 0.3,
        size: 5 + Math.random() * 6,
        color: i % 9 ? color : 1
      });
    }
  }

  function tick(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    age += dt;

    // fade old light to leave soft trails
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0," + Math.min(1, dt * 13) + ")";
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = "lighter";

    wait -= dt;
    if (wait <= 0) {
      launch();
      if (Math.random() < 0.3) setTimeout(() => running && launch(), 200);
      // busy opening, then calmer so she can read
      wait = age < 9 ? 0.45 + Math.random() * 0.35 : 1.1 + Math.random() * 0.9;
    }

    rockets = rockets.filter((r) => {
      r.y -= r.speed * dt;
      ctx.drawImage(glows[r.color], r.x - 5, r.y - 5, 10, 10);
      if (r.y > r.target) return true;
      burst(r.x, r.y, r.color);
      return false;
    });

    const drag = Math.pow(0.22, dt);
    sparks = sparks.filter((s) => {
      s.life -= s.fade * dt;
      if (s.life <= 0) return false;
      s.vx *= drag;
      s.vy = s.vy * drag + 60 * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const size = s.size * (0.5 + s.life * 0.5);
      ctx.globalAlpha = Math.min(1, s.life * 1.5);
      ctx.drawImage(glows[s.color], s.x - size / 2, s.y - size / 2, size, size);
      return true;
    });
    ctx.globalAlpha = 1;

    frame = requestAnimationFrame(tick);
  }

  // still picture for people who prefer reduced motion
  function still() {
    ctx.clearRect(0, 0, width, height);
    [[0.25, 0.14, 0], [0.75, 0.2, 3], [0.55, 0.08, 2]].forEach((b) => {
      for (let i = 0; i < 48; i++) {
        const angle = (i / 48) * Math.PI * 2;
        const r = i % 2 ? 60 : 38;
        ctx.drawImage(glows[b[2]], width * b[0] + Math.cos(angle) * r - 4, height * b[1] + Math.sin(angle) * r - 4, 8, 8);
      }
    });
  }

  function start() {
    width = height = 0;
    resize();
    if (calm) return still();
    if (running) return;
    running = true;
    last = performance.now();
    wait = 0;
    frame = requestAnimationFrame(tick);
  }

  function pause() {
    running = false;
    cancelAnimationFrame(frame);
  }

  let started = false;
  window.addEventListener("resize", () => {
    if (!started) return;
    resize();
    if (calm) still();
  });
  document.addEventListener("visibilitychange", () => {
    if (!started) return;
    if (document.hidden) pause();
    else start();
  });

  return { start: () => { started = true; start(); } };
})();

/* ---------- Final letter ---------- */
function revealLetter() {
  const body = $("letterBody");
  body.textContent = "";
  CONFIG.finalMessage.forEach((line) => {
    const p = document.createElement("p");
    p.textContent = fill(line);
    body.appendChild(p);
  });
  document.querySelectorAll(".letter h2, .letter .divider, .letter p").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.animationDelay = 0.6 + i * 0.7 + "s";
  });
}

/* ---------- Flow ---------- */
$("toMusic").addEventListener("click", () => showScreen("music"));
$("toFinal").addEventListener("click", () => {
  if (CONFIG.pauseMusicOnFinalScreen) audio.pause();
  revealLetter();
  showScreen("final", () => fireworks.start());
});

showScreen("intro");
setTimeout(() => showScreen("gallery"), CONFIG.introSeconds * 1000);
