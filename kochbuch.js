"use strict";

// DE: Zutatenmengen für eine Person
// IT: Quantità degli ingredienti per una persona
const zutaten = {
    reis: 100,
    haehnchen: 150,
    karotten: 100,
    oel: 10
};

// DE: Elemente aus der HTML-Seite auswählen
// IT: Selezionare gli elementi dalla pagina HTML
const personenInput = document.getElementById("personen");
const minusButton = document.getElementById("personen-minus");
const plusButton = document.getElementById("personen-plus");

// DE: Mengen anhand der Personenzahl berechnen
// IT: Calcolare le quantità in base alle persone
function berechneMengen() {

    const personen = Number(personenInput.value);

    // DE: Nur ganze Zahlen zwischen 1 und 10 erlauben
    // IT: Consentire solo numeri interi tra 1 e 10
    if (!Number.isInteger(personen) ||
        personen < 1 ||
        personen > 10) {
        return;
    }

    document.getElementById("menge-reis").textContent =
        (zutaten.reis * personen) + " g";

    document.getElementById("menge-haehnchen").textContent =
        (zutaten.haehnchen * personen) + " g";

    document.getElementById("menge-karotten").textContent =
        (zutaten.karotten * personen) + " g";

    document.getElementById("menge-oel").textContent =
        (zutaten.oel * personen) + " ml";
}

// DE: Personenanzahl sicher begrenzen
// IT: Limitare il numero di persone
function setzePersonen(wert) {

    const personen = Math.min(
        10,
        Math.max(1, Math.round(wert))
    );

    personenInput.value = personen;
    berechneMengen();
}

// DE: Eine Person hinzufügen
// IT: Aggiungere una persona
plusButton.addEventListener("click", function () {
    setzePersonen(Number(personenInput.value) + 1);
});

// DE: Eine Person entfernen
// IT: Rimuovere una persona
minusButton.addEventListener("click", function () {
    setzePersonen(Number(personenInput.value) - 1);
});

// DE: Manuelle Eingabe prüfen
// IT: Controllare l'inserimento manuale
personenInput.addEventListener("change", function () {

    const wert = Number(personenInput.value);

    if (!Number.isFinite(wert) || wert === 0) {
        setzePersonen(1);
    } else {
        setzePersonen(wert);
    }
});

// DE: Mengen bei manueller Eingabe aktualisieren
// IT: Aggiornare le quantità durante l'inserimento
personenInput.addEventListener("input", berechneMengen);

// DE: Anfangswerte anzeigen
// IT: Mostrare i valori iniziali
berechneMengen();
