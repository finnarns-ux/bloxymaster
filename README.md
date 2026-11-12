# Bloxy Master Online

## Lokal testen (Windows)
    npm.cmd install
    npm.cmd start
Dann http://localhost:3000 öffnen (Terminal offen lassen). Tests: `npm.cmd test`

## Online stellen (Render)
1. Ordner bei GitHub hochladen (neues Repository, "Add file > Upload files"). node_modules NICHT mit hochladen (steht in .gitignore).
2. Auf render.com mit GitHub anmelden > New > Blueprint > Repository wählen. Die Datei render.yaml legt Server + 1 GB Speicher an
   (Speicher gibt es nur im bezahlten Plan; ohne Speicher sind alle Guthaben nach jedem Neustart weg).
   Falls Render die Datei anders erwartet: New > Web Service, Build `npm install`, Start `npm start`, Disk Mount /var/data, Variable DATA_FILE=/var/data/data.db.
3. Domain: bei einem Anbieter kaufen, dann in Render > Settings > Custom Domains eintragen und die angezeigten DNS-Einträge beim Anbieter anlegen. HTTPS kommt automatisch.

## Wichtig
- Daten liegen in SQLite (data.db). Nie diese Datei löschen. Regelmäßig ein Backup ziehen.
- Gems sind reines Spielgeld. Kauf/Verkauf/Auszahlung = Glücksspielrecht, vorher rechtlich prüfen lassen.
- Noch offen: Mines/Towers laufen noch nicht über den Server (online gesperrt), Haus-Konto sieht nur der Server (Tabelle kv).
