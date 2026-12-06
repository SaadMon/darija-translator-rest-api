const API_URL = "http://localhost:8080/Translation_war_exploded/api/Translator/translate";
const els = {
  badge: document.getElementById("status-badge"),
  status: document.getElementById("status"),
  sourceSection: document.getElementById("source-section"),
  sourceText: document.getElementById("source-text"),
  result: document.getElementById("result"),
  copyBtn: document.getElementById("copy-btn")
};
let currentTranslation = "";
function setBadge(state, label) {
  els.badge.dataset.state = state;
  els.badge.textContent = label;
}
function setStatus(message) {
  els.status.textContent = message;
}
function showPlaceholder(message) {
  els.result.replaceChildren();
  const p = document.createElement("p");
  p.className = "placeholder";
  p.textContent = message;
  els.result.append(p);
}
function showLoading() {
  els.result.replaceChildren();
  const wrap = document.createElement("div");
  wrap.className = "loading";
  const spinner = document.createElement("span");
  spinner.className = "spinner";
  spinner.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.textContent = "Translating…";
  wrap.append(spinner, label);
  els.result.append(wrap);
}
function showResultText(text, isError = false) {
  els.result.replaceChildren();
  const p = document.createElement("p");
  p.className = isError ? "result-text error-text" : "result-text";
  p.dir = "auto";
  p.textContent = text;
  els.result.append(p);
}
async function readSelectedText() {
  // The service worker writes to session storage just before opening the panel,
  // so retry briefly in case the panel loads first.
  for (let attempt = 0; attempt < 4; attempt++) {
    const { textToTranslate } = await chrome.storage.session.get("textToTranslate");
    if (textToTranslate && textToTranslate.trim()) return textToTranslate;
    await new Promise((resolve) => setTimeout(resolve, 80));
  }
  return "";
}
async function translate() {
  const text = await readSelectedText();
  if (!text) {
    currentTranslation = "";
    els.sourceSection.classList.add("hidden");
    els.copyBtn.classList.add("hidden");
    setBadge("idle", "Idle");
    showPlaceholder("Right-click any text on a page and choose “Translate to Darija”.");
    setStatus("Waiting for a selection…");
    return;
  }
  currentTranslation = "";
  els.sourceText.textContent = text;
  els.sourceSection.classList.remove("hidden");
  els.copyBtn.classList.add("hidden");
  setBadge("loading", "Translating");
  showLoading();
  setStatus("Contacting the translation server…");
  const auth = btoa("test:test");
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Basic ${auth}`
      },
      body: JSON.stringify({ text })
    });
    if (!response.ok) {
      const details = (await response.text()).trim();
      setBadge("error", "Error");
      showResultText(
        `Server error ${response.status}${details ? " — " + details.slice(0, 180) : ""}`,
        true
      );
      setStatus("Make sure Tomcat is running and the URL matches the deployment context.");
      return;
    }
    const payload = await response.json();
    const translation =
      payload.tanslatedText || payload.translatedText || payload.translation || payload.result || "";
    if (!translation) {
      setBadge("error", "Error");
      showResultText("The server returned an empty translation.", true);
      setStatus("Received an empty response from the API.");
      return;
    }
    currentTranslation = translation;
    setBadge("success", "Done");
    showResultText(translation);
    els.copyBtn.classList.remove("hidden");
    setStatus(`Translated ${text.length} character${text.length === 1 ? "" : "s"}.`);
  } catch (error) {
    setBadge("error", "Offline");
    showResultText("Network error: " + error.message, true);
    setStatus("Could not reach http://localhost:8080 — is Tomcat running?");
  }
}
els.copyBtn.addEventListener("click", async () => {
  if (!currentTranslation) return;
  const original = els.copyBtn.textContent;
  try {
    await navigator.clipboard.writeText(currentTranslation);
    els.copyBtn.textContent = "Copied";
  } catch {
    els.copyBtn.textContent = "Failed";
  }
  setTimeout(() => {
    els.copyBtn.textContent = original;
  }, 1200);
});
// Re-run the translation when a new selection arrives while the panel is already open.
chrome.storage.session.onChanged.addListener((changes) => {
  if (changes.textToTranslate) translate();
});
translate();