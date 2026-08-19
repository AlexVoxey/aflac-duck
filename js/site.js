const CA = "3EJ1C3Eit7AS2o3JLCsySNqF1TfR1iHkYkPvESw9pump";
const PAIR = "https://api.dexscreener.com/token-pairs/v1/solana/" + CA;

const toast = document.getElementById("toast");

function money(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "—";
  if (n >= 1_000_000) return "$" + (n / 1_000_000).toFixed(2) + "M";
  if (n >= 1_000) return "$" + (n / 1_000).toFixed(1) + "K";
  return "$" + n.toFixed(0);
}

async function copyCa() {
  try {
    await navigator.clipboard.writeText(CA);
  } catch {
    const field = document.createElement("textarea");
    field.value = CA;
    document.body.appendChild(field);
    field.select();
    document.execCommand("copy");
    field.remove();
  }
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1600);
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", copyCa);
});

async function loadStats() {
  try {
    const res = await fetch(PAIR);
    if (!res.ok) return;
    const pairs = await res.json();
    const pair = Array.isArray(pairs) ? pairs[0] : null;
    if (!pair) return;
    document.getElementById("mcap").textContent = money(pair.marketCap || pair.fdv);
    document.getElementById("vol").textContent = money(pair.volume?.h24 || pair.volume?.h1);
  } catch {
    // Live stats are decorative; the CA and buy links still work.
  }
}

loadStats();
setInterval(loadStats, 20000);
