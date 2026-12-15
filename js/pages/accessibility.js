import { applyAccessibilityPreferences, defaultAccessibilityPreferences, getAccessibilityPreferences, saveAccessibilityPreferences } from "../components/accessibility.js";
import { getLanguage, t } from "../services/i18n.js";

let preferences = getAccessibilityPreferences();
const status = document.querySelector("#accessibility-status");
const readButton = document.querySelector("#read-page-btn");
const stopButton = document.querySelector("#stop-reading-btn");

function updateControls() {
    document.title = t("a11y.docTitle");
    applyAccessibilityPreferences(preferences);

    document.querySelectorAll("[data-text-size]").forEach((button) => {
        button.setAttribute("aria-pressed", String(button.dataset.textSize === preferences.textSize));
    });
    document.querySelector('[data-accessibility="high-contrast"]').checked = preferences.highContrast;
    document.querySelector('[data-accessibility="reduce-motion"]').checked = preferences.reduceMotion;
}

document.querySelectorAll("[data-text-size]").forEach((button) => {
    button.addEventListener("click", () => {
        preferences.textSize = button.dataset.textSize;
        saveAccessibilityPreferences(preferences);
        updateControls();
        status.textContent = t("a11y.status.textSize");
    });
});

document.querySelectorAll("[data-accessibility]").forEach((input) => {
    input.addEventListener("change", () => {
        preferences[input.dataset.accessibility === "high-contrast" ? "highContrast" : "reduceMotion"] = input.checked;
        saveAccessibilityPreferences(preferences);
        updateControls();
        status.textContent = t("a11y.status.prefUpdated");
    });
});

document.querySelector("#reset-accessibility-btn").addEventListener("click", () => {
    preferences = { ...defaultAccessibilityPreferences };
    saveAccessibilityPreferences(preferences);
    updateControls();
    status.textContent = t("a11y.status.reset");
});

function stopReading() {
    window.speechSynthesis?.cancel();
    readButton.hidden = false;
    stopButton.hidden = true;
}

readButton.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
        status.textContent = t("a11y.status.noSpeech");
        return;
    }

    const lang = getLanguage();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(document.querySelector("main").innerText.replace(/\s+/g, " ").trim());
    utterance.lang = lang === "pt" ? "pt-BR" : "en-US";
    const prefix = lang === "pt" ? "pt" : "en";
    const matchingVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith(prefix));
    if (matchingVoice) utterance.voice = matchingVoice;
    utterance.onend = stopReading;
    utterance.onerror = stopReading;
    window.speechSynthesis.speak(utterance);
    readButton.hidden = true;
    stopButton.hidden = false;
    status.textContent = t("a11y.status.reading");
});

stopButton.addEventListener("click", () => {
    stopReading();
    status.textContent = t("a11y.status.stopped");
});

window.addEventListener("fraud-detector:language-changed", updateControls);
updateControls();
