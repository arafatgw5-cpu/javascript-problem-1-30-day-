// ==================== Currency Converter - Clean Version ====================

const BASE_URL = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const amountInput = document.querySelector(".amount input");

// Populate dropdowns with currencies
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = true;
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = true;
    }

    select.append(newOption);
  }

  // Update flag when currency changes
  select.addEventListener("change", (e) => {
    updateFlag(e.target);
  });
}

// Update flag image
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;

  let img = element.parentElement.querySelector("img");
  if (img) img.src = newSrc;
};

// Main function to fetch and update exchange rate
const updateExchangeRate = async () => {
  let amtVal = parseFloat(amountInput.value);

  // Validation
  if (isNaN(amtVal) || amtVal < 1) {
    amtVal = 1;
    amountInput.value = "1";
  }

  const fromCurrency = fromCurr.value.toLowerCase();
  const toCurrency = toCurr.value.toLowerCase();

  const URL = `${BASE_URL}/${fromCurrency}.json`;

  try {
    let response = await fetch(URL);
    
    if (!response.ok) {
      throw new Error("Failed to fetch exchange rates");
    }

    let data = await response.json();

    // Get the rate (new API structure)
    let rate = data[fromCurrency][toCurrency];

    let finalAmount = amtVal * rate;

    // Show result with 4 decimal places
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(4)} ${toCurr.value}`;

  } catch (error) {
    console.error("Error:", error);
    msg.innerText = "Something went wrong! Please check your internet connection.";
  }
};

// Event Listeners
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// Live update when amount or currency changes (better UX)
amountInput.addEventListener("input", updateExchangeRate);
fromCurr.addEventListener("change", updateExchangeRate);
toCurr.addEventListener("change", updateExchangeRate);

// Load exchange rate when page loads
window.addEventListener("load", () => {
  updateExchangeRate();
});