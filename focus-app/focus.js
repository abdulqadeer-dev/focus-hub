let totalSeconds = 25 * 60;
let remainingSeconds = totalSeconds;
let timer = null;

const timerDisplay = document.getElementById("timerDisplay");

function renderTimer() {
  let minutes = Math.floor(remainingSeconds / 60);
  let seconds = remainingSeconds % 60;

  let displayMinutes = String(minutes).padStart(2, "0");
  let displaySeconds = String(seconds).padStart(2, "0");

  timerDisplay.textContent = displayMinutes + ":" + displaySeconds;
}

renderTimer();

document.getElementById("startBtn").addEventListener("click", function () {
  if (timer !== null) {
    return;
  }

  timer = setInterval(function () {
    if (remainingSeconds > 0) {
      remainingSeconds--;
      renderTimer();
    } else {
      clearInterval(timer);
      timer = null;
    }
  }, 1000);
});

document.getElementById("pauseBtn").addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
});

document.getElementById("resetBtn").addEventListener("click", function () {
    clearInterval(timer);
    timer = null;
    remainingSeconds = totalSeconds;
    renderTimer();
});
