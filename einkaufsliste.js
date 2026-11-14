// ====================================================
// EssReise – Einkaufsliste
// DE: Verwaltung einer persönlichen Einkaufsliste
// IT: Gestione di una lista della spesa personale
// ====================================================

"use strict";

// DE: Schlüssel für die lokale Speicherung
// IT: Chiave per il salvataggio locale
const STORAGE_KEY = "essreise_einkaufsliste_v1";

// DE: HTML-Elemente auswählen
// IT: Selezionare gli elementi HTML
const shoppingForm = document.getElementById("shopping-form");
const shoppingList = document.getElementById("shopping-list");
const shoppingCounter = document.getElementById("shopping-counter");
const shoppingStatus = document.getElementById("shopping-status");

// DE: Produkte aus dem Browser laden
// IT: Caricare i prodotti dal browser
function loadProducts() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (Array.isArray(saved)) {
            return saved.filter(item =>
                item &&
                typeof item.id === "string" &&
                typeof item.name === "string" &&
                Number.isFinite(Number(item.amount)) &&
                Number(item.amount) > 0
            );
        }
    } catch (error) {
        console.error("Fehler beim Laden:", error);
    }

    // DE: Beispielprodukte für eine neue Liste
    // IT: Prodotti di esempio per una nuova lista
    return [
        {
            id: "demo-1",
            name: "Kartoffeln",
            amount: 1,
            unit: "kg",
            completed: false
        },
        {
            id: "demo-2",
            name: "Eier",
            amount: 6,
            unit: "Stück",
            completed: false
        },
        {
            id: "demo-3",
            name: "Bananen",
            amount: 4,
            unit: "Stück",
            completed: false
        },
        {
            id: "demo-4",
            name: "Reis",
            amount: 500,
            unit: "g",
            completed: false
        }
    ];
}

let products = loadProducts();

// DE: Produkte dauerhaft speichern
// IT: Salvare permanentemente i prodotti
function saveProducts() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
        return true;
    } catch (error) {
        console.error("Fehler beim Speichern:", error);
        showStatus("Speichern nicht möglich.");
        return false;
    }
}

// DE: Statusmeldung anzeigen
// IT: Mostrare un messaggio di stato
function showStatus(message) {
    shoppingStatus.textContent = message;
}

// DE: Neue eindeutige ID erstellen
// IT: Creare un identificatore univoco
function createId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }

    return Date.now().toString(36) +
        Math.random().toString(36).slice(2);
}

// DE: Menge lesbar darstellen
// IT: Formattare la quantità
function formatAmount(amount) {
    return new Intl.NumberFormat("de-CH", {
        maximumFractionDigits: 3
    }).format(amount);
}

// DE: Produkte auf der Webseite anzeigen
// IT: Mostrare i prodotti nella pagina
function renderProducts() {
    shoppingList.replaceChildren();

    const completedCount = products.filter(
        product => product.completed
    ).length;

    shoppingCounter.textContent =
        `${products.length} Produkte – ${completedCount} erledigt`;

    if (products.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent =
            "Deine Einkaufsliste ist noch leer.";

        shoppingList.appendChild(emptyMessage);
        return;
    }

    // DE: Jedes Produkt als eigene Zeile darstellen
    // IT: Mostrare ogni prodotto in una riga
    products.forEach(product => {

        const row = document.createElement("div");
        row.className = "shopping-item";
        row.dataset.productId = product.id;

        if (product.completed) {
            row.classList.add("completed");
        }

        const productInfo = document.createElement("label");
        productInfo.className = "shopping-product";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(product.completed);

        checkbox.addEventListener("change", () => {
            product.completed = checkbox.checked;
            saveProducts();
            renderProducts();
        });

        const productLabel = document.createElement("span");
        productLabel.className = "product-label";
        productLabel.textContent =
            `${product.name} – ${formatAmount(product.amount)} ${product.unit}`;

        productInfo.append(checkbox, productLabel);

        // DE: Schaltflächen für Bearbeiten und Entfernen
        // IT: Pulsanti per modificare ed eliminare
        const actions = document.createElement("div");
        actions.className = "shopping-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "✏️ Menge ändern";

        editButton.addEventListener("click", () => {
            editProduct(product.id);
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "🗑️ Entfernen";

        removeButton.addEventListener("click", () => {
            removeProduct(product.id);
        });

        actions.append(editButton, removeButton);
        row.append(productInfo, actions);
        shoppingList.appendChild(row);
    });
}

// ====================================================
// DE: Produkt hinzufügen
// IT: Aggiungere un prodotto
// ====================================================

shoppingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("product-name")
        .value.trim();

    const amount = Number(
        document.getElementById("product-amount").value
    );

    const unit = document.getElementById("product-unit").value;

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        showStatus("Bitte gültige Produktdaten eingeben.");
        return;
    }

    products.push({
        id: createId(),
        name: name,
        amount: amount,
        unit: unit,
        completed: false
    });

    saveProducts();
    renderProducts();

    shoppingForm.reset();
    showStatus("Produkt hinzugefügt.");
    document.getElementById("product-name").focus();
});

// ====================================================
// DE: Menge direkt in der Zeile ändern
// IT: Modificare la quantità direttamente nella riga
// ====================================================

function editProduct(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const row = Array.from(shoppingList.children).find(
        element => element.dataset.productId === id
    );

    if (!row) return;

    const actions = row.querySelector(".shopping-actions");

    if (!actions) return;

    // DE: Eingabefeld erstellen
    // IT: Creare il campo di modifica
    const amountInput = document.createElement("input");
    amountInput.type = "number";
    amountInput.min = "0.01";
    amountInput.step = "any";
    amountInput.value = product.amount;
    amountInput.setAttribute("aria-label", "Neue Menge");

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.textContent = "💾 Speichern";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Abbrechen";

    actions.replaceChildren(
        amountInput,
        saveButton,
        cancelButton
    );

    amountInput.focus();
    amountInput.select();

    // DE: Neue Menge überprüfen und speichern
    // IT: Controllare e salvare la nuova quantità
    function saveNewAmount() {
        const newAmount = Number(amountInput.value);

        if (
            amountInput.value.trim() === "" ||
            !Number.isFinite(newAmount) ||
            newAmount <= 0
        ) {
            showStatus("Bitte eine gültige Menge eingeben.");
            amountInput.focus();
            return;
        }

        product.amount = newAmount;

        saveProducts();
        renderProducts();
        showStatus("Menge aktualisiert.");
    }

    saveButton.addEventListener("click", saveNewAmount);

    cancelButton.addEventListener("click", () => {
        renderProducts();
        showStatus("Bearbeitung abgebrochen.");
    });

    amountInput.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            event.preventDefault();
            saveNewAmount();
        }

        if (event.key === "Escape") {
            renderProducts();
        }
    });
}

// ====================================================
// DE: Einzelnes Produkt entfernen
// IT: Eliminare un singolo prodotto
// ====================================================

function removeProduct(id) {
    products = products.filter(product => product.id !== id);

    saveProducts();
    renderProducts();
    showStatus("Produkt entfernt.");
}

// ====================================================
// DE: Erledigte Produkte entfernen
// IT: Eliminare i prodotti già acquistati
// ====================================================

document.getElementById("remove-completed")
    .addEventListener("click", () => {

        products = products.filter(
            product => !product.completed
        );

        saveProducts();
        renderProducts();
        showStatus("Erledigte Produkte entfernt.");
    });

// ====================================================
// DE: Einkaufsliste vollständig leeren
// IT: Svuotare completamente la lista
// ====================================================

document.getElementById("clear-list")
    .addEventListener("click", () => {

        if (products.length === 0) return;

        const confirmed = confirm(
            "Möchtest du die gesamte Einkaufsliste löschen?"
        );

        if (!confirmed) return;

        products = [];

        saveProducts();
        renderProducts();
        showStatus("Einkaufsliste geleert.");
    });

// ====================================================
// DE: Einkaufsliste als PDF drucken
// IT: Stampare o salvare la lista in PDF
// ====================================================

document.getElementById("export-pdf")
    .addEventListener("click", () => {

        // DE: Browser-Druckdialog öffnen
        // IT: Aprire la finestra di stampa del browser
        window.print();
    });

// DE: Liste beim Start anzeigen
// IT: Mostrare la lista all'avvio
renderProducts();
