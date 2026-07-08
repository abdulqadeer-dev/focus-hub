const plannerGrid = document.getElementById("plannerGrid");

function formatHour(hour) {
  let period = "AM";

  if (hour >= 12) {
    period = "PM";
  }

  let displayHour = hour % 12;

  if (displayHour === 0) {
    displayHour = 12;
  }

  let formattedHour = String(displayHour).padStart(2, "0");

  return formattedHour + ":00 " + period;
}

function savePlans() {
  const plans = [];

  document.querySelectorAll(".plan-input").forEach((textarea) => {
    plans.push(textarea.value);
  });

  localStorage.setItem("plans", JSON.stringify(plans));
}

document.addEventListener("input", (e) => {
  if (e.target.classList.contains("plan-input")) {
    savePlans();
  }
});

let startHour = 6;
let renderTotalCards = 10;

let clutter = "";

for (let i = 0; i < renderTotalCards; i++) {
  let currentHour = (startHour + i) % 24;
  let nextHour = (currentHour + 1) % 24;

  clutter += `
    <div class="card plan-block">
      <div class="plan-time">${formatHour(currentHour)}<span class="arrow">→</span> ${formatHour(nextHour)}</div>
      <textarea class="plan-input" placeholder="Plan your work..." rows="2" spellcheck="false"></textarea>
    </div>`;
}

plannerGrid.innerHTML = clutter;

const savedPlans = JSON.parse(localStorage.getItem("plans")) || [];

document.querySelectorAll(".plan-input").forEach((textarea, index) => {
  textarea.value = savedPlans[index] || "";
});
