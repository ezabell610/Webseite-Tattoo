const languageButton = document.querySelector("#language-toggle");

let currentLanguage = localStorage.getItem("language") || "de";

function changeLanguage(language) {

    // Texte aus translations.js einsetzen
    document.querySelectorAll("[data-translate]").forEach(element => {
        const key = element.getAttribute("data-translate");
        element.textContent = translations[language][key];
    });

    document.documentElement.lang = language;
    currentLanguage = language;

    languageButton.textContent = language === "de" ? "EN" : "DE";

    localStorage.setItem("language", language);
}

// Sprache beim Laden anwenden
changeLanguage(currentLanguage);

// Button
languageButton.addEventListener("click", () => {
    const newLanguage = currentLanguage === "de" ? "en" : "de";
    changeLanguage(newLanguage);
});