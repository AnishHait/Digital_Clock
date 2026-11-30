const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const periodEl = document.getElementById("period");
const dayEl = document.getElementById("day");
const dateEl = document.getElementById("date");
const toggleBtn = document.getElementById("toggle");

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

let use24Hour = false;

function pad(num) {
  return String(num).padStart(2, "0");
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();

  if (use24Hour) {
    periodEl.style.display = "none";
  } else {
    periodEl.style.display = "inline";
    periodEl.textContent = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
  }

  hoursEl.textContent = pad(hours);
  minutesEl.textContent = pad(now.getMinutes());
  secondsEl.textContent = pad(now.getSeconds());

  dayEl.textContent = days[now.getDay()];
  dateEl.textContent = now.getDate() + " " + months[now.getMonth()] + " " + now.getFullYear();
}

toggleBtn.addEventListener("click", function () {
  use24Hour = !use24Hour;
  toggleBtn.textContent = use24Hour ? "Switch to 12-hour" : "Switch to 24-hour";
  updateClock();
});

updateClock();
setInterval(updateClock, 1000);