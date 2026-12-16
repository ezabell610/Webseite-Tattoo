const languageButton = document.querySelector("#language-toggle");

let currentLanguage = localStorage.getItem("language") || "de";

// Datenschutzerklärung aktualisieren
function updateDatenschutz(language) {
    const content = document.querySelector("#datenschutz-content");

    if (content) {
        content.innerHTML = translations[language].Datenschutz;
    }
}

// Impressum aktualisieren
function updateImpressum(language) {
    const content = document.querySelector("#impressum-content");

    if (content) {
        content.innerHTML = translations[language].Impressum;
    }
}

function changeLanguage(language) {

    // Normale Texte übersetzen
    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.getAttribute("data-translate");

        if (translations[language][key] !== undefined) {
            element.textContent = translations[language][key];
        }
    });

    // Rechtliche Seiten übersetzen
    updateDatenschutz(language);
    updateImpressum(language);

    document.documentElement.lang = language;
    currentLanguage = language;

    if (languageButton) {
        languageButton.textContent = language === "de" ? "EN" : "DE";
    }

    localStorage.setItem("language", language);
}

// Sprache beim Laden anwenden
changeLanguage(currentLanguage);

// Button
if (languageButton) {
    languageButton.addEventListener("click", () => {
        const newLanguage = currentLanguage === "de" ? "en" : "de";
        changeLanguage(newLanguage);
    });
}