const applianceList = document.querySelector("#appliance-list");
const applianceTemplate = document.querySelector("#appliance-template");
const emptyState = document.querySelector("#empty-state");
const rateInput = document.querySelector("#rate");
const currencyInput = document.querySelector("#currency");
const currencyPreview = document.querySelector("#currency-preview");

const numberFrom = (input) => {
  const value = Number(input.value);
  return Number.isFinite(value) && value >= 0 ? value : 0;
};

function updateTotals() {
  let dailyTotal = 0;

  for (const row of applianceList.querySelectorAll(".appliance-row")) {
    const watts = numberFrom(row.querySelector(".appliance-watts"));
    const quantity = Math.max(1, Math.floor(numberFrom(row.querySelector(".appliance-quantity"))));
    const hours = Math.min(24, numberFrom(row.querySelector(".appliance-hours")));
    const dailyKwh = (watts * quantity * hours) / 1000;

    dailyTotal += dailyKwh;
    row.querySelector(".row-energy").textContent = `${dailyKwh.toFixed(2)} kWh`;
  }

  const monthlyTotal = dailyTotal * 30;
  const monthlyCost = monthlyTotal * numberFrom(rateInput);
  const currency = currencyInput.value.trim() || "$";

  document.querySelector("#daily-total").innerHTML = `${dailyTotal.toFixed(2)} <span>kWh</span>`;
  document.querySelector("#monthly-total").innerHTML = `${monthlyTotal.toFixed(2)} <span>kWh</span>`;
  document.querySelector("#cost-total").textContent = `${currency}${monthlyCost.toFixed(2)}`;
  currencyPreview.textContent = currency;
  emptyState.hidden = applianceList.children.length > 0;
}

function addAppliance() {
  const row = applianceTemplate.content.firstElementChild.cloneNode(true);
  applianceList.append(row);
  updateTotals();
  row.querySelector(".appliance-name").focus();
}

document.querySelector("#add-appliance").addEventListener("click", addAppliance);
applianceList.addEventListener("input", updateTotals);
rateInput.addEventListener("input", updateTotals);
currencyInput.addEventListener("input", updateTotals);
applianceList.addEventListener("click", (event) => {
  if (event.target.closest(".remove-button")) {
    event.target.closest(".appliance-row").remove();
    updateTotals();
  }
});

addAppliance();
