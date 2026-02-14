// ========================
// ค่าพื้นฐาน
// ========================

const startDate = new Date("2023-09-03T00:00:00");

let typingIndex = 0;
let typingInterval;
let letterOpened = false;

// ========================
// โหลด DOM
// ========================

document.addEventListener("DOMContentLoaded", () => {
  updateLoveTime();
  setInterval(updateLoveTime, 1000);
});

// ========================
// เปลี่ยนหน้า
// ========================

function switchScreen(from, to) {
  const fromEl = document.getElementById(from);
  const toEl = document.getElementById(to);

  if (!fromEl || !toEl) return;

  // ⭐ รีเซ็ต swipe state ก่อนเปลี่ยนหน้า (สำคัญมาก)
  isDragging = false;
  isAnimating = false;
  currentX = 0;

  // ⭐ ถ้าออกจาก memory ให้รีเซ็ตทันที (กันค้างตอนกลับ)
  if (from === "memoryScreen") {
    resetMemoryCards();
  }

  // ซ่อนหน้าปัจจุบัน
  fromEl.classList.remove("active");

  // บังคับ browser reflow กันบั๊ก iPad/Safari
  void fromEl.offsetWidth;

  // แสดงหน้าปลายทาง
  toEl.classList.add("active");

  // ⭐ ถ้าเข้า memory ให้รีหลังจาก DOM แสดงแล้ว (เสถียรกว่า setTimeout ธรรมดา)
  if (to === "memoryScreen") {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        resetMemoryCards();
      });
    });
  }
}



// ========================
// ตรวจชื่อ
// ========================

function checkName() {
  const input = document
    .getElementById("nameInput")
    .value
    .replace(/\s+/g, "") // 🔥 ลบช่องว่างทั้งหมด
    .toLowerCase();

  const allowedNames = [
    "จ๋า",
    "จ๊ะจ๋า",
    "กรรณิการ์",
    "กรรณิการ์ สายแวว",
    "Jah",
    "Ja",
    "JaJah",
    "Kunnika",
    "Kunnika Saiweaw"
  ].map(name => name.replace(/\s+/g, "").toLowerCase());

  if (allowedNames.includes(input)) {
    switchScreen("login", "flowerScreen");
    document.getElementById("error").textContent = "";
  } else {
    document.getElementById("error").textContent =
      "เอ้าใส่ชื่อใครมาน่ะ 💔";
  }
}


// ========================
// ดอกไม้
// ========================

function giveFlower() {

  const flowerScreen = document.getElementById("flowerScreen");
  const flowerImg = document.getElementById("flowerImg");
  const giftBtn = document.getElementById("giftBtn");
  const msg = document.getElementById("message");

  flowerImg.classList.add("zoom");
  giftBtn.style.display = "none";

  msg.innerText = "รับไปเลยย ดอกไม้ของคนน่ารัก 💐";
  msg.classList.add("show");

  setTimeout(() => {

    flowerScreen.classList.add("fade-out");

    setTimeout(() => {
      switchScreen("flowerScreen", "menuScreen");
      flowerScreen.classList.remove("fade-out");
    }, 1500);

  }, 6000);
}

// ========================
// ตัวนับเวลา
// ========================

function updateLoveTime() {

  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  if (document.getElementById("days")) {
    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;
  }
}

// ========================
// จดหมาย
// ========================

const loveLetterText =
`Happy Valentine's Day Naaaa 💖

ขอบคุณที่เข้ามาเป็นความสุขในทุกๆวัน น้าาา
อยู่ข้างกันแบบนี้ไปนานๆเลยนะ 🌸
เค้าตั้งใจทำเว็บนี้มากๆเลยนะ ถึงมันจะไม่ค่อยมีอะไรก็เหอะ
แต่เค้าว่าเว็บนี้นะ สวยกว่าโปรเจคที่เค้าทำอีก55555
สุดท้ายนี้เค้าอยากจะบอกแกว่า
"เค้ารักแกมากกว่าช็อกโกแลตอีกนะ!" 🍫💖  คิคิ`;

function openLetter() {

  if (letterOpened) return;
  letterOpened = true;

  const envelope = document.getElementById("envelope");
  const letterContainer = document.querySelector(".letter-container");
  const finalBox = document.getElementById("finalBox");
  const letterMessage = document.getElementById("letterMessage");

  // 🔥 สำคัญ: ทำให้รองรับการเว้นบรรทัดจาก \n
  letterMessage.style.whiteSpace = "pre-line";

  envelope.classList.add("open");

  // ยิงหัวใจ
  setTimeout(() => {
    explodeHearts(envelope);
  }, 600);

  // หัวใจจบ → fade ซอง
  setTimeout(() => {
    letterContainer.classList.add("fade-out");
  }, 2000);

  // fade เสร็จ → กล่องขึ้น + เริ่มพิมพ์จดหมาย
  setTimeout(() => {
    finalBox.classList.add("show");

    // 🔥 เคลียร์ข้อความก่อนพิมพ์ใหม่ (กันบั๊กซ้อน)
    letterMessage.textContent = "";

    // เริ่มพิมพ์แบบมีเว้นบรรทัดสวย
    startTyping();
  }, 2500);
}




// ========================
// หัวใจระเบิด
// ========================

function explodeHearts(envelope) {

  const rect = envelope.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top;

  for (let i = 0; i < 120; i++) {
    setTimeout(() => {
      createHeart(centerX, centerY);
    }, i * 8);
  }
}

function createHeart(x, y) {

  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = ["💖","💘","💝","💕","💗"][Math.floor(Math.random()*5)];

  document.body.appendChild(heart);

  heart.style.left = x + "px";
  heart.style.top = y + "px";

  const angle = Math.random() * 2 * Math.PI;
  const distance = 120 + Math.random() * 300;

  heart.style.setProperty("--moveX", Math.cos(angle) * distance + "px");
  heart.style.setProperty("--moveY", Math.sin(angle) * distance - 200 + "px");
  heart.style.setProperty("--rotate", (Math.random() * 720 - 360) + "deg");

  setTimeout(() => heart.remove(), 1500);
}

// ========================
// พิมพ์ข้อความ
// ========================

function startTyping() {
  const letterMessage = document.getElementById("letterMessage");
  const text = loveLetterText;
  let index = 0;

  letterMessage.textContent = ""; // เคลียร์ก่อนพิมพ์

  function type() {
    if (index < text.length) {
      const char = text[index];

      // ถ้าเจอขึ้นบรรทัด ให้เว้นจังหวะ + แสดงจริง
      if (char === "\n") {
        letterMessage.textContent += "\n";
        index++;
        setTimeout(type, 120); // เว้นจังหวะย่อหน้า (ฟีลจดหมาย)
        return;
      }

      letterMessage.textContent += char;
      index++;
      setTimeout(type, 45); // ความเร็วพิมพ์
    }
  }

  type();
}


// ========================
// รีเซ็ต
// ========================

function resetLetter() {

  const envelope = document.getElementById("envelope");
  const letterContainer = document.querySelector(".letter-container");
  const finalBox = document.getElementById("finalBox");

  envelope.classList.remove("open");
  letterContainer.classList.remove("fade-out");
  finalBox.classList.remove("show");

  document.getElementById("letterMessage").innerText = "";

  clearInterval(typingInterval);
  typingIndex = 0;
  letterOpened = false;
}

// ========================
// PREMIUM FLOATING MODE
// ========================

const floatingIcons = ["💖","💗","💘","🌸","✨","💕","💞"];

function createFloatingIcon() {

  const icon = document.createElement("div");
  icon.classList.add("floating-icon");

  icon.innerText =
    floatingIcons[Math.floor(Math.random() * floatingIcons.length)];

  // กระจายเต็มหน้าจอ
  icon.style.left = Math.random() * window.innerWidth + "px";

  // ขนาดสุ่ม
  const size = 16 + Math.random() * 26;
  icon.style.fontSize = size + "px";

  // ความเร็วสุ่ม
  const duration = 7 + Math.random() * 6;
  icon.style.animationDuration = duration + "s";

  // drift ซ้ายขวาแบบโค้ง
  const drift = (Math.random() - 0.5) * 200;
  icon.style.setProperty("--drift", drift + "px");

  // depth effect (บางดวงเบลอ)
  if (Math.random() > 0.7) {
    icon.style.filter = "blur(2px)";
    icon.style.opacity = "0.4";
  }

  document.getElementById("floating-bg").appendChild(icon);

  setTimeout(() => {
    icon.remove();
  }, duration * 1000);
}

// ยิงทีละหลายดวงพร้อมกัน
function burstPremium() {
  for (let i = 0; i < 8; i++) {
    createFloatingIcon();
  }
}

// ยิงทุก 900ms
setInterval(burstPremium, 900);


// ========================
// LOOP SWIPE CARD STACK (PREMIUM + FIX RESET)
// ========================

let startX = 0;
let currentX = 0;
let isDragging = false;
let isAnimating = false;

// ⭐ สำคัญ: เก็บลำดับการ์ดดั้งเดิม
let originalCards = [];

const stack = document.getElementById("cardStack");

// โหลดครั้งแรก: เก็บการ์ดต้นฉบับ
document.addEventListener("DOMContentLoaded", () => {
  if (!stack) return;

  // ⭐ กำหนดลำดับดั้งเดิมให้การ์ดทุกใบ
  const cards = stack.querySelectorAll(".memory-card");
  cards.forEach((card, index) => {
    card.dataset.order = index;
  });

  resetStackStyles();
});


function getTopCard() {
  if (!stack) return null;
  const cards = stack.querySelectorAll(".memory-card");
  return cards.length ? cards[0] : null;
}

// เริ่มจับการ์ด
function startDrag(x) {
  if (isAnimating) return;

  const card = getTopCard();
  if (!card) return;

  isDragging = true;
  startX = x;
  currentX = 0;

  card.style.transition = "none";
  card.classList.add("swiping");
}

// ระหว่างลาก
function moveDrag(x) {
  if (!isDragging || isAnimating) return;

  const card = getTopCard();
  if (!card) return;

  currentX = x - startX;

  const limitedX = Math.max(Math.min(currentX, 260), -260);
  const rotate = limitedX * 0.06;
  const opacity = 1 - Math.min(Math.abs(limitedX) / 350, 0.3);

  card.style.transform = `translate3d(${limitedX}px, 0, 0) rotate(${rotate}deg)`;
  card.style.opacity = opacity;
}

// ปล่อยการ์ด
function endDrag() {
  if (!isDragging || isAnimating) return;
  isDragging = false;

  const card = getTopCard();
  if (!card) return;

  const swipeThreshold = 70;

  // เด้งกลับ
  if (Math.abs(currentX) < swipeThreshold) {
    card.style.transition =
      "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease";
    card.style.transform = "translate3d(0, 0, 0) rotate(0deg)";
    card.style.opacity = "1";
    card.classList.remove("swiping");
    currentX = 0;
    return;
  }

  // เริ่ม animation swipe
  isAnimating = true;
  const direction = currentX > 0 ? 1 : -1;

  card.style.transition =
    "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease";
  card.style.transform = `translate3d(${direction * 480}px, 0, 0) rotate(${direction * 14}deg)`;
  card.style.opacity = "0";

  setTimeout(() => {
    // รีเซ็ต style ก่อนย้าย
    card.style.transition = "none";
    card.style.transform = "translate3d(0, 40px, 0) scale(0.9)";
    card.style.opacity = "0";

    // ย้ายไปหลังสุด (loop)
    stack.appendChild(card);

    requestAnimationFrame(() => {
      resetStackStyles();
      card.classList.remove("swiping");
      currentX = 0;
      isAnimating = false;
    });
  }, 450);
}

// รีเซ็ต layout stack
function resetStackStyles() {
  if (!stack) return;

  const cards = stack.querySelectorAll(".memory-card");

  cards.forEach((card, index) => {
    card.style.transition = "transform 0.35s ease, opacity 0.35s ease";

    if (index === 0) {
      card.style.transform = "translate3d(0, 0, 0) scale(1)";
      card.style.zIndex = 5;
      card.style.opacity = "1";
    } else if (index === 1) {
      card.style.transform = "translate3d(0, 12px, 0) scale(0.96)";
      card.style.zIndex = 4;
      card.style.opacity = "0.9";
    } else if (index === 2) {
      card.style.transform = "translate3d(0, 24px, 0) scale(0.92)";
      card.style.zIndex = 3;
      card.style.opacity = "0.8";
    } else {
      card.style.transform = "translate3d(0, 36px, 0) scale(0.88)";
      card.style.zIndex = 2;
      card.style.opacity = "0.7";
    }
  });
}

// ⭐ รีเซ็ต Memory แบบ “รีจริง 100%” (เข้าใหม่ไม่ค้าง)
function resetMemoryCards() {
  if (!stack) return;

  // 🔥 รีเซ็ต state กันค้าง (มือถือ/iPad สำคัญมาก)
  isDragging = false;
  isAnimating = false;
  currentX = 0;

  // ⭐ เอาการ์ดทั้งหมดใน DOM ปัจจุบัน
  const cards = Array.from(stack.querySelectorAll(".memory-card"));

  if (cards.length === 0) return;

  // ⭐ เรียงกลับตามลำดับ index เดิม (แทน originalCards)
  cards.sort((a, b) => {
    return a.dataset.order - b.dataset.order;
  });

  // ⭐ เคลียร์ stack แล้วใส่ใหม่เรียงลำดับเดิม
  stack.innerHTML = "";
  cards.forEach(card => {
    // ล้าง style ที่ค้างจาก animation
    card.style.transition = "none";
    card.style.transform = "";
    card.style.opacity = "";
    card.classList.remove("swiping");

    stack.appendChild(card);
  });

  // จัด stack ใหม่ให้ซ้อนสวยเหมือนตอนแรก
  requestAnimationFrame(() => {
    resetStackStyles();
  });
}


// ========================
// INPUT EVENTS (PC + Mobile + iPad FIX)
// ========================

// Mouse
stack.addEventListener("mousedown", (e) => {
  if (e.button !== 0) return;
  startDrag(e.clientX);
});

window.addEventListener("mousemove", (e) => moveDrag(e.clientX));
window.addEventListener("mouseup", endDrag);
window.addEventListener("mouseleave", endDrag);

// Touch (มือถือ / iPad / Tablet)
stack.addEventListener(
  "touchstart",
  (e) => {
    if (!e.touches || e.touches.length === 0) return;
    startDrag(e.touches[0].clientX);
  },
  { passive: true }
);

stack.addEventListener(
  "touchmove",
  (e) => {
    if (!e.touches || e.touches.length === 0) return;
    moveDrag(e.touches[0].clientX);
  },
  { passive: true }
);

stack.addEventListener("touchend", endDrag);

// แก้บั๊ก Safari / iPad ต้องกดกลับ 2 รอบ
window.addEventListener("touchcancel", endDrag);

// กันค้างตอนเปลี่ยนหน้า
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    isDragging = false;
    isAnimating = false;
    currentX = 0;
  }
});



// ========================
// ADVANCED MINI GAME 💖💣
// ========================

let gameScore = 0;
let gameTime = 25;
let gameRunning = false;
let spawnInterval;
let timerInterval;

// เปิดหน้าเกม + รีเฟรชทุกครั้ง
function openGameScreen() {
  switchScreen("menuScreen", "gameScreen");
  resetGameState(); // 🔥 รีเฟรชเกมทุกครั้ง
}


// รีเซ็ตเกมทุกครั้งที่เข้าใหม่
function resetGameState() {

  gameRunning = false;
  gameScore = 0;
  gameTime = 25;

  // รีเซ็ตคะแนน & เวลา
  const scoreEl = document.getElementById("score");
  const timeEl = document.getElementById("time");
  if (scoreEl) scoreEl.innerText = 0;
  if (timeEl) timeEl.innerText = 25;

  // ล้างสนามเกม
  const gameArea = document.getElementById("gameArea");
  if (gameArea) gameArea.innerHTML = "";

  // 🔥 สำคัญมาก: เอาปุ่มเริ่มกลับมา
  const startBtn = document.getElementById("startGameBtn");
  if (startBtn) {
    startBtn.style.display = "inline-block";
  }

  // ซ่อนหน้าสรุปคะแนน
  const resultScreen = document.getElementById("gameResultScreen");
  if (resultScreen) {
    resultScreen.classList.remove("show");
  }

  // clear interval กันบัคเวลา
  clearInterval(spawnInterval);
  clearInterval(timerInterval);
}


// เริ่มเกม (เวอร์ชันท้าทาย)
function startHeartGame() {

  if (gameRunning) return;
  gameRunning = true;

  const gameArea = document.getElementById("gameArea");

  // ซ่อนปุ่มเริ่ม
  document.getElementById("startGameBtn").style.display = "none";

  // สุ่มวัตถุเร็วขึ้น (ยากขึ้น)
  spawnInterval = setInterval(() => {
    spawnObject();
  }, 450); // เร็วกว่าเดิม

  // นับเวลา
  timerInterval = setInterval(() => {
    gameTime--;
    document.getElementById("time").innerText = gameTime;

    if (gameTime <= 0) {
      endGame();
    }
  }, 1000);
}

// สุ่มหัวใจหรือระเบิด
function spawnObject() {

  const gameArea = document.getElementById("gameArea");
  const obj = document.createElement("div");

  const isBomb = Math.random() < 0.25; // 25% เป็นระเบิด

  if (isBomb) {
    obj.className = "game-bomb";
    obj.innerText = "💣";
  } else {
    obj.className = "game-heart";
    obj.innerText = ["💖","💘","💕","💗","💝"][Math.floor(Math.random()*5)];
  }

  const maxWidth = gameArea.clientWidth - 60;
  obj.style.left = Math.random() * maxWidth + "px";
  obj.style.top = "-60px";
  obj.style.animationDuration = (1.8 + Math.random() * 1.2) + "s";

  obj.onclick = () => {
    if (!gameRunning) return;

    if (isBomb) {
      gameScore = Math.max(0, gameScore - 3); // โดนระเบิด -3
      obj.innerText = "💥";
    } else {
      gameScore += 1;
    }

    document.getElementById("score").innerText = gameScore;
    obj.remove();
  };

  gameArea.appendChild(obj);

  setTimeout(() => obj.remove(), 3000);
}

// จบเกม + เด้งหน้าสรุป
function endGame() {

  gameRunning = false;
  clearInterval(spawnInterval);
  clearInterval(timerInterval);

  // ลบของในสนามเกม
  document.getElementById("gameArea").innerHTML = "";

  const resultScreen = document.getElementById("gameResultScreen");
  const finalScoreEl = document.getElementById("finalScore");
  const resultText = document.getElementById("resultText");
  const rewardSection = document.getElementById("rewardSection");
  const retrySection = document.getElementById("retrySection");

  // เช็คกัน error (สำคัญมาก)
  if (!resultScreen) {
    console.error("หา gameResultScreen ไม่เจอ!");
    return;
  }

  // ใส่คะแนน
  finalScoreEl.innerText = gameScore;

  // เงื่อนไขตามที่คุณตั้งไว้ > 10
  if (gameScore > 10) {
    resultText.innerText = "เก่งมากๆเลยชนะแล้วว 💖";
    rewardSection.style.display = "block";
    retrySection.style.display = "none";
  } else {
    resultText.innerText = "ลองใหม่อีกครั้งน้าา 💕";
    rewardSection.style.display = "none";
    retrySection.style.display = "block";
  }

  // เด้ง Popup (หน่วงนิดให้ลื่น)
  setTimeout(() => {
    resultScreen.classList.add("show");
  }, 300);
}


// ลองใหม่
function restartGame() {
  resetGameState();
  startHeartGame();
}

// เลิกเล่น
function exitGame() {
  resetGameState();
  switchScreen("gameScreen", "menuScreen");
}


// ========================
// REWARD FLOW 🎁💖
// ========================

// แก้ฟังก์ชันรับรางวัล (แทนของเดิม)
function claimReward() {
  switchScreen("gameScreen", "rewardScreen");
}

// กดปุ่ม "ต่อไป"
function showGiftPhase() {

  const intro = document.getElementById("rewardIntro");
  const nextBtn = document.getElementById("nextRewardBtn");
  const giftPhase = document.getElementById("giftPhase");

  // ข้อความ Fade หาย
  intro.classList.add("fade-out");
  nextBtn.style.display = "none";

  // รอ fade เสร็จแล้วค่อยโชว์ของขวัญ
  setTimeout(() => {
    intro.style.display = "none";
    giftPhase.classList.add("show");
  }, 800);
}

// กดกล่องของขวัญ → โชว์อั่งเปา
function openAngpao() {

  const angpao = document.getElementById("angpaoBox");
  const giftBox = document.getElementById("giftBox");

  // เอฟเฟกต์เปิดของขวัญ
  giftBox.innerText = "✨";
  giftBox.style.transform = "scale(1.3)";

  // โชว์ซองอั่งเปา
  setTimeout(() => {
    angpao.classList.add("show");
  }, 400);
}


// 🧧 กดซองอั่งเปา → ไปหน้า Google
function openAngpaoLink() {

  const angpao = document.getElementById("angpaoBox");

  // เอฟเฟกต์กด
  angpao.style.transform = "scale(1.2)";
  angpao.style.transition = "0.2s";

  // ดีเลย์นิดนึงให้มีฟีลกดก่อนเด้งลิงก์
  setTimeout(() => {
    window.open("https://gift.truemoney.com/campaign?v=019c5ac14f9178a49b092d889ae03e4a65u", "_blank");
  }, 300);
}


function exitReward() {

  // รีเซ็ตหน้า reward ทั้งหมด
  const intro = document.getElementById("rewardIntro");
  const giftPhase = document.getElementById("giftPhase");
  const angpao = document.getElementById("angpaoBox");
  const nextBtn = document.getElementById("nextRewardBtn");

  if (intro) {
    intro.style.display = "block";
    intro.classList.remove("fade-out");
  }

  if (giftPhase) giftPhase.classList.remove("show");
  if (angpao) angpao.classList.remove("show");
  if (nextBtn) nextBtn.style.display = "inline-block";

  // กลับไปเมนูหลัก
  switchScreen("rewardScreen", "menuScreen");
}


function exitMemory() {
  // รีเซ็ตสถานะ swipe กันบั๊กมือถือ
  isDragging = false;
  isAnimating = false;
  currentX = 0;

  // รีเซ็ตการ์ด
  resetMemoryCards();

  // เปลี่ยนหน้าทันที
  switchScreen('memoryScreen', 'menuScreen');
}


