const tempInput = document.getElementById("tempInput");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertBtn = document.getElementById("convertBtn");
const resultText = document.getElementById("resultText");
const errorSpan = document.getElementById("error");
const page = document.getElementById("page");
const tempMood = document.getElementById("tempMood");

function convertTemperature(value, from, to) {
  // First convert everything to Celsius
  let celsius;

  if (from === "C") {
    celsius = value;
  } else if (from === "F") {
    celsius = (value - 32) * (5 / 9);
  } else if (from === "K") {
    celsius = value - 273.15;
  }

  // Then convert Celsius to target unit
  let finalValue;
  if (to === "C") {
    finalValue = celsius;
  } else if (to === "F") {
    finalValue = celsius * (9 / 5) + 32;
  } else if (to === "K") {
    finalValue = celsius + 273.15;
  }

  return { finalValue, celsius };
}

/**
 * Change background to show:
 * - Winter (≤ 10°C)
 * - Spring (10–20°C)
 * - Rain/Monsoon (20–30°C)
 * - Summer (> 30°C)
 */
function setSeasonByCelsius(celsius) {
  if (celsius <= 10) {
    // Winter ❄
    page.style.background =
      "linear-gradient(135deg, #020617, #1d4ed8, #e0f2fe)";
    tempMood.textContent = "❄ Winter vibes – it's cold (≤ 10°C).";
  } else if (celsius > 10 && celsius <= 20) {
    // Spring 🌸
    page.style.background =
      "linear-gradient(135deg, #022c22, #16a34a, #bbf7d0)";
    tempMood.textContent =
      "🌸 Spring mood – cool and pleasant (10°C to 20°C).";
  } else if (celsius > 20 && celsius <= 30) {
    // Rain / Monsoon 🌧
    page.style.background =
      "linear-gradient(135deg, #020617, #1e293b, #38bdf8)";
    tempMood.textContent =
      "🌧 Rainy / Monsoon feel – fresh and cloudy (20°C to 30°C).";
  } else {
    // Summer ☀
    page.style.background =
      "linear-gradient(135deg, #451a03, #f97316, #facc15)";
    tempMood.textContent = "☀ Summer heat – it's hot (> 30°C).";
  }
}

convertBtn.addEventListener("click", () => {
  errorSpan.textContent = "";
  resultText.textContent = "";

  const rawValue = tempInput.value.trim();

  // Validation: input required and must be a number
  if (rawValue === "") {
    errorSpan.textContent = "Please enter a temperature value.";
    resultText.textContent = "No temperature to convert yet.";
    return;
  }

  const numericValue = Number(rawValue);

  if (Number.isNaN(numericValue)) {
    errorSpan.textContent = "Input must be a valid number.";
    resultText.textContent = "Conversion failed. Check your input.";
    return;
  }

  // If units are same
  if (fromUnit.value === toUnit.value) {
    // still convert to celsius for season background
    let celsiusEquivalent;
    if (fromUnit.value === "C") {
      celsiusEquivalent = numericValue;
    } else if (fromUnit.value === "F") {
      celsiusEquivalent = (numericValue - 32) * (5 / 9);
    } else {
      celsiusEquivalent = numericValue - 273.15;
    }

    setSeasonByCelsius(celsiusEquivalent);

    resultText.textContent = `Both units are same. Value remains ${numericValue.toFixed(
      2
    )} ${
      fromUnit.value === "K" ? "K" : `°${fromUnit.value}`
    }.`; // fixed template literal
    return;
  }

  // Normal conversion
  const { finalValue, celsius } = convertTemperature(
    numericValue,
    fromUnit.value,
    toUnit.value
  );

  const unitLabel =
    toUnit.value === "C" ? "°C" : toUnit.value === "F" ? "°F" : "K";

  resultText.textContent = `${numericValue.toFixed(
    2
  )} in ${fromUnit.value} = ${finalValue.toFixed(2)} ${unitLabel}`;

  // Change background season based on Celsius
  setSeasonByCelsius(celsius);
});
