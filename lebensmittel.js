
"use strict";

// ==========================================
// EssReise - Lebensmittelverwaltung
// DE: Open Food Facts und Bewertungen
// IT: Open Food Facts e valutazioni
// ==========================================

// DE: HTML-Elemente auswählen
// IT: Seleziona gli elementi HTML
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchSection = document.getElementById("search-section");
const searchStatus = document.getElementById("search-status");
const productResults = document.getElementById("product-results");
const savedProducts = document.getElementById("saved-products");

// DE: Konfiguration
// IT: Configurazione
const API_URL = "https://world.openfoodfacts.org/cgi/search.pl";

const STORAGE_KEY = "essreise_food_ratings_v2";
const MAX_PRODUCTS = 12;

// DE: Verfügbare Kategorien
// IT: Categorie disponibili
const CATEGORIES = {
    "allergien": "Allergien",
    "passt-nicht": "Passt nicht",
    "verdacht": "Unter Verdacht",
    "passt": "Passt",
    "offen": "Noch offen"
};

let activeController = null;

// ==========================================
// Speicherung / Salvataggio
// ==========================================

// DE: Bewertungen aus dem Browser laden
// IT: Carica le valutazioni dal browser
function loadRatings() {
    try {
        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "{}"
        );

        if (
            data &&
            typeof data === "object" &&
            !Array.isArray(data)
        ) {
            return data;
        }

        return {};

    } catch (error) {
        console.error("Ladefehler:", error);
        return {};
    }
}

let ratings = loadRatings();

// DE: Bewertungen dauerhaft speichern
// IT: Salva le valutazioni nel browser
function saveRatings() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(ratings)
        );

        return true;

    } catch (error) {
        console.error("Speicherfehler:", error);
        return false;
    }
}

// ==========================================
// Zähler / Contatori
// ==========================================

// DE: Kategorien zählen
// IT: Conta gli alimenti per categoria
function updateCounters() {

    const counts = {
        "allergien": 0,
        "passt-nicht": 0,
        "verdacht": 0,
        "passt": 0,
        "offen": 0
    };

    Object.values(ratings).forEach(function (item) {
        if (Object.hasOwn(counts, item.category)) {
            counts[item.category]++;
        }
    });

    Object.keys(counts).forEach(function (category) {

        const element = document.getElementById(
            "count-" + category
        );

        if (element) {
            element.textContent =
                counts[category] + " " +
                CATEGORIES[category];
        }
    });
}

// ==========================================
// Bewertung / Valutazione
// ==========================================

// DE: Bewertung speichern oder entfernen
// IT: Salva o elimina una valutazione
function setRating(product, category) {

    const code = String(product.code || "");

    if (!code) return false;

    const previous = ratings[code];

    if (category === "") {
        delete ratings[code];
    } else {
        ratings[code] = {
            code: code,
            name: product.name,
            brand: product.brand,
            category: category
        };
    }

    if (!saveRatings()) {

        if (previous) {
            ratings[code] = previous;
        } else {
            delete ratings[code];
        }

        return false;
    }

    updateCounters();
    displaySavedProducts();

    return true;
}

// DE: Auswahlmenü für Kategorien erstellen
// IT: Crea il menu delle categorie
function createRatingSelect(product) {

    const select = document.createElement("select");
    select.className = "rating-select";

    select.setAttribute(
        "aria-label",
        "Bewertung für " + product.name
    );

    const options = [
        ["", "Bitte auswählen"],
        ["passt", "Passt"],
        ["passt-nicht", "Passt nicht"],
        ["verdacht", "Unter Verdacht"],
        ["offen", "Noch offen"],
        ["allergien", "Allergien (bekannt)"]
    ];

    options.forEach(function (item) {

        const option = document.createElement("option");

        option.value = item[0];
        option.textContent = item[1];

        select.appendChild(option);
    });

    if (ratings[product.code]) {
        select.value = ratings[product.code].category;
    }

    const feedback = document.createElement("p");
    feedback.className = "rating-feedback";
    feedback.setAttribute("role", "status");

    select.addEventListener("change", function () {

        const success = setRating(
            product,
            select.value
        );

        if (success) {
            feedback.textContent = select.value
                ? "Bewertung gespeichert ✓"
                : "Bewertung entfernt";
        } else {
            feedback.textContent =
                "Speichern nicht möglich.";

            select.value = ratings[product.code]
                ? ratings[product.code].category
                : "";
        }
    });

    const wrapper = document.createElement("div");
    wrapper.className = "rating-wrapper";

    const label = document.createElement("label");
    label.className = "rating-label";
    label.textContent = "Meine Bewertung:";

    wrapper.append(label, select, feedback);

    return wrapper;
}

// ==========================================
// Gespeicherte Produkte / Prodotti salvati
// ==========================================

function displaySavedProducts() {

    savedProducts.replaceChildren();

    const products = Object.values(ratings);

    if (products.length === 0) {

        const message = document.createElement("p");
        message.className = "description";

        message.textContent =
            "Noch keine Lebensmittel bewertet.";

        savedProducts.appendChild(message);
        return;
    }

    const list = document.createElement("div");
    list.className = "saved-list";

    products.forEach(function (product) {

        const item = document.createElement("div");
        item.className = "saved-item";

        const info = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = product.name;

        const category = document.createElement("p");
        category.textContent =
            CATEGORIES[product.category] ||
            "Unbekannt";

        info.append(name, category);

        // DE: Kategorie direkt ändern
        // IT: Modifica direttamente la categoria
        const select = document.createElement("select");
        select.className = "rating-select";

        Object.entries(CATEGORIES).forEach(
            function ([value, label]) {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = label;

                select.appendChild(option);
            }
        );

        select.value = product.category;

        select.setAttribute(
            "aria-label",
            "Kategorie ändern für " + product.name
        );

        select.addEventListener("change", function () {
            setRating(product, select.value);
        });

        // DE: Produkt aus der Liste entfernen
        // IT: Elimina il prodotto dalla lista
        const removeButton = document.createElement("button");

        removeButton.type = "button";
        removeButton.className = "remove-button";
        removeButton.textContent = "Entfernen";

        removeButton.addEventListener("click", function () {
            setRating(product, "");
        });

        item.append(info, select, removeButton);
        list.appendChild(item);
    });

    savedProducts.appendChild(list);
}

// ==========================================
// Open Food Facts API
// ==========================================

// DE: Suchformular verarbeiten
// IT: Gestisce il modulo di ricerca
searchForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const term = searchInput.value.trim();

    if (term.length < 2) {
        showStatus("Bitte mindestens 2 Zeichen eingeben.");
        return;
    }

    await searchProducts(term);
});

// DE: Suchstatus anzeigen
// IT: Mostra lo stato della ricerca
function showStatus(message) {
    searchSection.hidden = false;
    searchStatus.textContent = message;
}

// DE: Lebensmittel über die API suchen
// IT: Cerca alimenti tramite API
async function searchProducts(term) {

    if (activeController) {
        activeController.abort();
    }

    const controller = new AbortController();
    activeController = controller;

    productResults.replaceChildren();
    showStatus("Produkte werden gesucht...");

    const params = new URLSearchParams({
        search_terms: term,
        search_simple: "1",
        action: "process",
        json: "1",
        page_size: String(MAX_PRODUCTS),
        fields: [
            "code",
            "product_name",
            "product_name_de",
            "brands",
            "image_front_small_url",
            "image_small_url",
            "ingredients_text",
            "ingredients_text_de"
        ].join(",")
    });

    try {

        const response = await fetch(
            API_URL + "?" + params.toString(),
            {
                signal: controller.signal,
                headers: {
                    "Accept": "application/json"
                }
            }
        );

        if (!response.ok) {
            throw new Error("HTTP " + response.status);
        }

        const data = await response.json();

        const products = Array.isArray(data.products)
            ? data.products
            : [];

        if (products.length === 0) {
            showStatus("Keine Produkte gefunden.");
            return;
        }

        showStatus(
            products.length + " Produkte angezeigt."
        );

        displayProducts(products);

    } catch (error) {

        if (error.name === "AbortError") {
            return;
        }

        console.error("API-Fehler:", error);

        showStatus(
            "Die Produktsuche ist momentan nicht verfügbar."
        );

    } finally {

        if (activeController === controller) {
            activeController = null;
        }
    }
}

// ==========================================
// Suchergebnisse / Risultati
// ==========================================

function displayProducts(products) {

    productResults.replaceChildren();

    products.forEach(function (data) {

        const code = String(data.code || "");

        if (!code) return;

        const product = {
            code: code,
            name:
                data.product_name_de ||
                data.product_name ||
                "Unbekanntes Produkt",
            brand: data.brands || "Nicht angegeben",
            ingredients:
                data.ingredients_text_de ||
                data.ingredients_text ||
                "Keine Zutateninformationen verfügbar.",
            image:
                data.image_front_small_url ||
                data.image_small_url ||
                ""
        };

        const card = document.createElement("article");
        card.className = "product-card";

        // DE: Bild oder Platzhalter
        // IT: Immagine o segnaposto
        if (product.image.startsWith("https://")) {

            const image = document.createElement("img");

            image.src = product.image;
            image.alt = product.name;
            image.className = "product-image";
            image.loading = "lazy";

            card.appendChild(image);

        } else {

            const placeholder = document.createElement("div");

            placeholder.className = "product-placeholder";
            placeholder.textContent = "🥗";

            card.appendChild(placeholder);
        }

        const content = document.createElement("div");
        content.className = "product-content";

        const title = document.createElement("h3");
        title.textContent = product.name;

        const brand = document.createElement("p");
        brand.textContent = "Marke: " + product.brand;

        const ingredientsTitle = document.createElement("strong");
        ingredientsTitle.textContent = "Zutaten:";

        const ingredients = document.createElement("p");
        ingredients.textContent = product.ingredients;

        const rating = createRatingSelect(product);

        const allergyNote = document.createElement("p");
        allergyNote.className = "allergy-note";

        allergyNote.textContent =
            "Allergien nur als bereits bekannte Allergien " +
            "eintragen. Die App stellt keine Diagnose.";

        content.append(
            title,
            brand,
            ingredientsTitle,
            ingredients,
            rating,
            allergyNote
        );

        card.appendChild(content);
        productResults.appendChild(card);
    });
}

// ==========================================
// Initialisierung / Inizializzazione
// ==========================================

// DE: Gespeicherte Daten beim Start anzeigen
// IT: Mostra i dati salvati all'avvio
updateCounters();
displaySavedProducts();

// ==========================================
// NEU: Suche aus anderen Seiten
// NUOVO: Ricerca dalle altre pagine
// ==========================================

// DE: Suchbegriff aus der URL lesen
// IT: Legge il termine cercato dall'URL
const urlParams = new URLSearchParams(window.location.search);
const suchbegriff = urlParams.get("suche");

// DE: Automatische Suche starten
// IT: Avvia automaticamente la ricerca
if (suchbegriff && suchbegriff.trim().length >= 2) {

    const term = suchbegriff.trim();

    searchInput.value = term;
    searchProducts(term);
}
