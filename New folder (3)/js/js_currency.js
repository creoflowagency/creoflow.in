// Shared Currency Switcher (INR <-> USD) for CreoFlow
const INR_TO_USD_RATE = 92.39; // Approximate display conversion rate (₹85 = $1)

export function formatMoney(inrAmount, currency = "INR") {
  const num = Number(inrAmount) || 0;
  if (currency === "USD") {
    const usd = num / INR_TO_USD_RATE;
    return `$${usd.toLocaleString("en-US", { minimumFractionDigits: usd % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 })}`;
  }
  return `₹${num.toLocaleString("en-IN")}`;
}

export function getSavedCurrency() {
  return localStorage.getItem("creoflow_currency") === "USD" ? "USD" : "INR";
}

export function setSavedCurrency(currency) {
  const val = currency === "USD" ? "USD" : "INR";
  localStorage.setItem("creoflow_currency", val);
  return val;
}
