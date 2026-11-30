const languageButton = document.querySelector("#language-toggle");

let currentLanguage = localStorage.getItem("language") || "de";

function changeLanguage(language) {

    document.querySelectorAll("[data-de][data-en]").forEach(element => {
        element.textContent = element.getAttribute(`data-${language}`);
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