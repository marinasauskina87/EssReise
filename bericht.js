"use strict";

// DE: Lokale Speicherung der Foto-Einträge
// IT: Salvataggio locale delle fotografie
const STORAGE_KEY = "essreise_foto_tagebuch";

const form = document.getElementById("foto-form");
const dateInput = document.getElementById("foto-date");
const fileInput = document.getElementById("foto-file");
const descriptionInput = document.getElementById("foto-description");
const fotoList = document.getElementById("foto-list");
const statusText = document.getElementById("foto-status");

// DE: Heutiges Datum voreinstellen
// IT: Imposta automaticamente la data odierna
function todayLocal() {
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offset)
        .toISOString().slice(0, 10);
}

dateInput.value = todayLocal();

// DE: Gespeicherte Einträge laden
// IT: Carica le fotografie salvate
function loadEntries() {
    try {
        const data = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );
        return Array.isArray(data) ? data : [];
    } catch {
        return [];
    }
}

let entries = loadEntries();

// DE: Bild verkleinern, um Speicherplatz zu sparen
// IT: Ridimensiona l'immagine per risparmiare memoria
function compressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onerror = () => reject(
            new Error("Datei konnte nicht gelesen werden.")
        );

        reader.onload = () => {
            const img = new Image();

            img.onerror = () => reject(
                new Error("Ungültiges Bild.")
            );

            img.onload = () => {
                const maxSize = 900;
                const scale = Math.min(
                    1,
                    maxSize / Math.max(img.width, img.height)
                );

                const canvas = document.createElement("canvas");
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);

                const context = canvas.getContext("2d");
                context.drawImage(
                    img, 0, 0, canvas.width, canvas.height
                );

                resolve(canvas.toDataURL("image/jpeg", 0.7));
            };

            img.src = reader.result;
        };

        reader.readAsDataURL(file);
    });
}

// DE: Einträge sicher als HTML-Elemente anzeigen
// IT: Visualizza gli elementi senza inserire HTML dell'utente
function renderEntries() {
    fotoList.replaceChildren();

    if (entries.length === 0) {
        const empty = document.createElement("p");
        empty.textContent = "Noch keine Foto-Einträge vorhanden.";
        fotoList.appendChild(empty);
        return;
    }

    entries.forEach((entry) => {
        const card = document.createElement("div");
        card.className = "foto-entry";

        const image = document.createElement("img");
        image.src = entry.image;
        image.alt = "Foto der Mahlzeit";
        image.className = "foto-preview";

        const date = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = entry.date;
        date.appendChild(strong);

        const description = document.createElement("p");
        description.textContent =
            entry.description || "Keine Beschreibung.";

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "foto-remove";
        removeButton.textContent = "🗑️ Entfernen";

        removeButton.addEventListener("click", () => {
            const updated = entries.filter(
                (item) => item.id !== entry.id
            );

            try {
                localStorage.setItem(
                    STORAGE_KEY,
                    JSON.stringify(updated)
                );
                entries = updated;
                renderEntries();
                statusText.textContent = "Eintrag entfernt.";
            } catch {
                statusText.textContent =
                    "Der Eintrag konnte nicht entfernt werden.";
            }
        });

        card.append(image, date, description, removeButton);
        fotoList.appendChild(card);
    });
}

// DE: Neuen Foto-Eintrag speichern
// IT: Salva una nuova fotografia
form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const file = fileInput.files[0];

    if (!file || !file.type.startsWith("image/")) {
        statusText.textContent =
            "Bitte wähle eine gültige Bilddatei.";
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        statusText.textContent =
            "Das Bild darf maximal 10 MB gross sein.";
        return;
    }

    statusText.textContent = "Foto wird verarbeitet...";

    try {
        const image = await compressImage(file);

        const entry = {
            id: crypto.randomUUID(),
            date: dateInput.value,
            description: descriptionInput.value.trim(),
            image: image
        };

        const updated = [entry, ...entries];

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updated)
        );

        entries = updated;
        renderEntries();
        form.reset();
        dateInput.value = todayLocal();

        statusText.textContent =
            "Foto-Eintrag erfolgreich gespeichert.";
    } catch (error) {
        statusText.textContent =
            "Speichern fehlgeschlagen. Möglicherweise ist " +
            "der lokale Speicher voll.";
        console.error(error);
    }
});

renderEntries();
