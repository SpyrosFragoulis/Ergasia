const display = document.querySelector("#display");
const startBtn = document.querySelector("#start");
const resetBtn = document.querySelector("#reset");

const STUDY_SECONDS = 25 * 60;
let remaining = STUDY_SECONDS;
let intervalId = null;

function render() {
  const m = String(Math.floor(remaining / 60)).padStart(2, "0");
  const s = String(remaining % 60).padStart(2, "0");
  display.textContent = m + ":" + s;
}

function tick() {
  remaining -= 1;
  render();
  if (remaining <= 0) {
    clearInterval(intervalId);
    intervalId = null;
    display.textContent = "Τέλος!";
  }
}

startBtn.addEventListener("click", () => {
  if (intervalId === null) intervalId = setInterval(tick, 1000);
});

resetBtn.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  remaining = STUDY_SECONDS;
  render();
});

render();
