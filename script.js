
let currentLanguage = "ms";

function toggleLanguage() {
  currentLanguage =
    currentLanguage === "ms" ? "en" : "ms";

  document.querySelectorAll("[data-ms][data-en]")
    .forEach(element => {
      element.textContent =
        element.getAttribute("data-" + currentLanguage);
    });

  document.getElementById("languageBtn").textContent =
    currentLanguage === "ms"
      ? "ENGLISH"
      : "BAHASA MELAYU";

  document.documentElement.lang = currentLanguage;
}

console.log("NADI Sarawak Website Loaded");
