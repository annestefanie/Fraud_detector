import { applyAccessibilityPreferences, defaultAccessibilityPreferences, getAccessibilityPreferences, saveAccessibilityPreferences } from "../components/accessibility.js";

let preferences = getAccessibilityPreferences();
const status = document.querySelector("#accessibility-status");
const readButton = document.querySelector("#read-page-btn");
const stopButton = document.querySelector("#stop-reading-btn");

function updateControls() {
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
        status.textContent = "Text size updated.";
    });
});

document.querySelectorAll("[data-accessibility]").forEach((input) => {
    input.addEventListener("change", () => {
        preferences[input.dataset.accessibility === "high-contrast" ? "highContrast" : "reduceMotion"] = input.checked;
        saveAccessibilityPreferences(preferences);
        updateControls();
        status.textContent = "Accessibility preference updated.";
    });
});

document.querySelector("#reset-accessibility-btn").addEventListener("click", () => {
    preferences = { ...defaultAccessibilityPreferences };
    saveAccessibilityPreferences(preferences);
    updateControls();
    status.textContent = "Accessibility preferences reset.";
});

function stopReading() {
    window.speechSynthesis?.cancel();
    readButton.hidden = false;
    stopButton.hidden = true;
}

readButton.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
        status.textContent = "Text-to-speech is not supported by this browser.";
        return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(document.querySelector("main").innerText.replace(/\s+/g, " ").trim());
    utterance.lang = "en-US";
    const englishVoice = window.speechSynthesis.getVoices().find((voice) => voice.lang.toLowerCase().startsWith("en"));
    if (englishVoice) utterance.voice = englishVoice;
    utterance.onend = stopReading;
    utterance.onerror = stopReading;
    window.speechSynthesis.speak(utterance);
    readButton.hidden = true;
    stopButton.hidden = false;
    status.textContent = "Reading page content in English.";
});

stopButton.addEventListener("click", () => {
    stopReading();
    status.textContent = "Reading stopped.";
});

updateControls();
