let time = 1500; // 25 minutes
let timer;
let isRunning = false;

let sessions = localStorage.getItem("sessions") || 0;
let score = localStorage.getItem("score") || 0;

document.getElementById("sessions").innerText = sessions;
document.getElementById("score").innerText = score;

const quotes = [
  "Stay focused and never give up 💪",
  "Success comes from consistency 🔥",
  "Push yourself, no one else will 🚀",
  "Dream big, work hard ✨"
];

function updateDisplay() {
  let min = Math.floor(time / 60);
  let sec = time % 60;
  document.getElementById("time").innerText =
    `${min}:${sec < 10 ? "0" : ""}${sec}`;
}

function startTimer() {
  if (isRunning) return;

  isRunning = true;

  timer = setInterval(() => {
    time--;
    updateDisplay();

    if (time <= 0) {
      clearInterval(timer);
      isRunning = false;

      sessions++;
      score += 10;

      localStorage.setItem("sessions", sessions);
      localStorage.setItem("score", score);

      document.getElementById("sessions").innerText = sessions;
      document.getElementById("score").innerText = score;

      showMotivation();

      alert("Session Complete! Take a break 😊");
      resetTimer();
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timer);
  isRunning = false;
}

function resetTimer() {
  clearInterval(timer);
  isRunning = false;
  time = 1500;
  updateDisplay();
}

function showMotivation() {
  let random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}

updateDisplay();