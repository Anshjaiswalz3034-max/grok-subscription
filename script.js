const timer = document.getElementById("timer");
const message = document.getElementById("timer-message");

const KEY = "grok_demo_deadline_2h_v2";
const DURATION = 2 * 60 * 60 * 1000;

let deadline = Number(localStorage.getItem(KEY));

if (!deadline || !Number.isFinite(deadline)) {
  deadline = Date.now() + DURATION;
  localStorage.setItem(KEY, String(deadline));
}

function updateTimer() {
  const remaining = deadline - Date.now();

  if (remaining <= 0) {
    timer.textContent = "00:00:00";
    message.textContent =
      "Demo countdown ended. No real price change occurs.";
    return;
  }

  const h = Math.floor(remaining / 3600000);
  const m = Math.floor((remaining % 3600000) / 60000);
  const s = Math.floor((remaining % 60000) / 1000);

  timer.textContent =
    String(h).padStart(2, "0") + ":" +
    String(m).padStart(2, "0") + ":" +
    String(s).padStart(2, "0");
}

updateTimer();
setInterval(updateTimer, 1000);
