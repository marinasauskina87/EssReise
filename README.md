# EssReise 🌱

> **„Struktur im Bauch, Freiheit im Kopf – Ihre persönliche EssReise.“**

**EssReise** ist ein digitaler e-Health-Alltagsbegleiter für Menschen mit Reizdarmsyndrom (RDS) und Nahrungsmittelunverträglichkeiten. Die App bündelt ein 5-stufiges Lebensmittel-Ampelsystem, Symptom-Tracking, geführte Low-FODMAP-Phasen, einen Barcode-Scanner, einen Rezept-Rechner sowie verträglichkeitsgefilterte Speisekarten lokaler Partner-Restaurants an einem zentralen Ort – nach dem **Privacy-First-Prinzip**.

Entstanden als **e-Health-Projekt im Modul MI.PM3 (26HS)** an der **Zürcher Hochschule für Angewandte Wissenschaften (ZHAW)**, School of Engineering (Gruppe K2-G2, MI25a).

---

## 📋 Inhaltsverzeichnis

- [Über das Projekt](#über-das-projekt)
- [Kernfunktionen](#kernfunktionen)
- [Tech-Stack & Architektur](#tech-stack--architektur)
- [Datenschutz & Sicherheit](#datenschutz--sicherheit)
- [Testing & Qualitätssicherung](#testing--qualitätssicherung)
- [Roadmap](#roadmap)
- [Team](#team)
- [Hinweis (Non-SaMD)](#hinweis-non-samd)

---

## Über das Projekt

Menschen mit Reizdarmsyndrom (RDS) oder funktionellen Nahrungsmittelunverträglichkeiten stehen im Alltag – beim Einkaufen, im Restaurant und im Arztgespräch – oft vor unübersichtlichen Informationen. EssReise reduziert kognitive Überlastung durch eine ruhige, barrierearme Benutzeroberfläche mit grossen Touch-Flächen und klaren Workflows.

Der Marktstart erfolgt bewusst als datengetriebene Selbstmanagement- und Ernährungs-App (**Non-SaMD**). Eine perspektivische Zertifizierung als Medizinprodukt (EU-MDR / MepV) ist vorgesehen, sobald in der Schweiz ein verbindlicher Vergütungsrahmen für Digitale Gesundheitsanwendungen (analog DiGA) etabliert ist.

---

## Kernfunktionen

- **5-stufiges Lebensmittel-Ampelsystem**
  - 🔴 **Rot:** Allergien
  - 🟠 **Orange:** Passt nicht
  - 🟡 **Gelb:** Unter Verdacht
  - 🟢 **Grün:** Passt
  - ⚪ **Grau:** Noch offen
- **Geführter Low-FODMAP-Pfad:** Schritt-für-Schritt-Begleitung durch die Eliminationsphase (2–4 Wochen) und die anschliessende Aufbauphase (bis zu 6 Monate).
- **Symptom- & Mahlzeiten-Tracking:** Strukturierte Erfassung (angelehnt an GSRS-IBS / RDF und IBS-SSS) inklusive **Foto-Report** zur visuellen Dokumentation.
- **Barcode-Scanner & Einkaufsliste:** Schnelle Produktprüfung im Supermarkt über [Open Food Facts](https://world.openfoodfacts.org/).
- **Kochbuch & dynamischer Rezept-Rechner:** Filterung nach individuell als „grün“ eingestuften Lebensmitteln mit automatischer Portions- und FODMAP-Skalierung.
- **Partner-Restaurant-Menüfilter (B2B):** Verträglichkeitsgefilterte Speisekarten lokaler Partner-Restaurants direkt in der App (ab v1.0).
- **Lokaler PDF-Verlaufsbericht:** Automatisch generierte Zusammenfassung für Arzt- und Ernährungsberatungsgespräche – ausschliesslich lokal auf dem Endgerät erzeugt.

---

## Tech-Stack & Architektur

EssReise basiert auf einer modularen **3-Tier-Architektur**:

| Schicht | Technologie | Beschreibung |
| :--- | :--- | :--- |
| **Frontend (Mobile)** | **React Native** | Cross-Platform-App für Android & iOS (Rollout zuerst Android, danach iOS) |
| **Backend (API)** | **Java Spring (Spring Boot)** | REST-API, Business-Logik, Spring Security, JWT-Authentifizierung & RBAC |
| **Datenbank** | **PostgreSQL** | Relationale Speicherung der Verträglichkeitsmatrix, Zutaten, Menüs & Logs |
| **Hosting** | **Schweizer Rechenzentrum** | revDSG-konforme Datenhaltung, tägliche Backups & Monitoring |

### Externe Datenquellen
- **Open Food Facts** – Produktdaten, Barcodes und Inhaltsstoffe verpackter Lebensmittel
- **Food Ingredients Database & USDA FoodData Central (FNDDS)** – Zerlegung komplexer Gerichte in Einzelzutaten und Nährwerte

---

## Datenschutz & Sicherheit

Der Schutz sensibler Gesundheitsdaten hat höchste Priorität (**Privacy-by-Design**):

- **Anonyme Nutzung:** Keine Erhebung von Klarnamen, E-Mail-Adressen oder Wohnanschriften; Authentifizierung über **UUID / sichere Tokens**.
- **Lokaler PDF-Export:** Zusammenhängende Patientenberichte werden ausschliesslich lokal auf dem Smartphone generiert und nicht auf zentrale Server hochgeladen.
- **Kein Tracking / Keine Werbung:** Keine Weitergabe oder Monetarisierung von Nutzerdaten.
- **Verschlüsselung & Rollen (RBAC):** Durchgängiges **HTTPS / TLS 1.3** sowie strikte Zugriffstrennung zwischen B2C-Nutzenden, B2B-Partner-Restaurants und Administratoren (Least Privilege).
- **OWASP-Orientierung:** Ausrichtung an **OWASP ASVS 5.0** (Backend/REST-API) und **OWASP MASVS** (React Native Frontend, u. a. Secure Storage / Keychain).

---

## Testing & Qualitätssicherung

- **Backend:** JUnit 5 (Ziel: ≥ 80 % Code Coverage in der kritischen Logik)
- **Frontend (E2E):** Detox (React Native)
- **API-Tests:** Postman
- **CI/CD:** Automatisierte Tests bei jedem Commit (z. B. via GitHub Actions)

---

## Roadmap

- **Abgeschlossen:** Konzeption, User-Centered-Design-Interviews, UI-Mockups & erster lokaler Prototyp (Suche über Open Food Facts & Ampel-Kategorisierung).
- **Phase 1 (Q1 2027) – MVP & Infrastruktur:** Fertigstellung der Kernmodule in React Native, Aufbau des Java-Spring-Backends & PostgreSQL-Hostings in der Schweiz.
- **Phase 2 (Q2–Q4 2027) – Praxistests & v1.0 Launch:** Praxistests mit Betroffenen und Fachpersonen, Veröffentlichung im Google Play Store (Android) und anschliessend im Apple App Store (iOS) inkl. Partner-Restaurants.
- **Phase 3 (ab v2.0 / Jahr 2–3) – Weiterentwicklung:** Reisemodus (Speisekarten-Fotoerkennung / OCR & Übersetzung), „Wunsch-Restaurant“-Vorschläge, erweiterte Verlaufsdiagramme, dreisprachiger Ausbau (DE/FR/IT), DACH-Expansion sowie perspektivische MDR-Zertifizierung.

---

## Team

| Name | Rolle | Schwerpunkte |
| :--- | :--- | :--- |
| **Natalie Brög** | Marketing & UX | UI/UX-Konzeption, Nutzertests, Community & Partner-Restaurants |
| **Marina Sauskina** | Management & QM | Projektkoordination, fachliche Qualität, Datenschutz (revDSG) & Regulatorik |
| **Ivan Vranjes** | Tech Lead & Architektur | React Native, Java Spring Backend, PostgreSQL, APIs & Schweizer Hosting |

---

## Hinweis (Non-SaMD)

EssReise dient ausschliesslich der persönlichen Orientierung und Selbstorganisation im Ernährungsalltag. Die App stellt **keine medizinischen Diagnosen**, gibt keine Therapieempfehlungen und ersetzt keine ärztliche Abklärung oder Ernährungsberatung. Alle Lebensmittel-Einstufungen basieren auf individuellen Eingaben und Erfahrungen der Nutzenden.
```[cite: 1, 2]

Wenn du möchtest, dass ich zusätzlich noch Setup-Anweisungen (`npm install`, `./mvnw spring-boot:run`, `docker-compose`) oder eine Lizenz-Sektion ergänze, sag einfach Bescheid!
