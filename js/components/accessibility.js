const storageKey = "fraud-detector-accessibility";
export const defaultAccessibilityPreferences = { textSize: "normal", highContrast: false, reduceMotion: false };

export function getAccessibilityPreferences() {
    try {
        return { ...defaultAccessibilityPreferences, ...JSON.parse(localStorage.getItem(storageKey) || "{}") };
    } catch {
        return { ...defaultAccessibilityPreferences };
    }
}

export function saveAccessibilityPreferences(preferences) {
    localStorage.setItem(storageKey, JSON.stringify(preferences));
}

export function applyAccessibilityPreferences(preferences = getAccessibilityPreferences()) {
    const root = document.documentElement;
    root.classList.toggle("large-text", preferences.textSize === "large");
    root.classList.toggle("extra-large-text", preferences.textSize === "extra-large");
    root.classList.toggle("high-contrast", preferences.highContrast);
    root.classList.toggle("reduce-motion", preferences.reduceMotion);
}

applyAccessibilityPreferences();
