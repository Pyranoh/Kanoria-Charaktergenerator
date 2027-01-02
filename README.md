# Tides of Aranami · Charaktergenerator 1.6.0

Eigenständiges Browser-Werkzeug für Spielfiguren der Stufe 1. Öffne `index.html` lokal oder auf GitHub Pages. Keine Installation oder Anmeldung erforderlich.

- Geführte Erstellung und regelkonforme Zufallsfiguren
- Ausfüllbarer Unterwasserbogen (vier Seiten auf Deutsch/Englisch), Druckansicht und JSON-Export für das native Aranami-System in Foundry
- Deutsche Oberfläche; exportierte Schlüssel und Regelwerte bleiben unverändert
- Optionales Porträt (JPG, PNG, WebP) im PDF-Export. Das Bild wird im Browser verarbeitet, nicht übertragen und nicht in die Foundry-JSON geschrieben.

Die Seite enthält weder das Regelbuch noch das Foundry-Testpaket. Für GitHub Pages veröffentliche den Inhalt dieses Ordners von `main`, Verzeichnis `/ (root)`.

Für Foundry: In der Akteursleiste des nativen Aranami-Systems „Import Aranami JSON“ auswählen und die Datei öffnen. Der Import erstellt eine neue Figur. Im letzten Schritt kannst du unter „Originalbogen vollständig bearbeiten“ auch optionale Felder ergänzen. Originalbogen und Bibliothek werden lokal aus den Dateien in `assets/` geladen; die Liste der Drittanbieter-Lizenzen steht in `assets/PDF-licenses.txt`. Kopiere für Offline-Nutzung die gesamte Ordnerstruktur. Für PDFs, die du nach dem Download bearbeitest, nutze „Speichern unter“ im PDF-Programm.

## Ausrüstungskatalog und Werftwerkstatt

70 Waffen, 54 Rüstungen und Schilde, 55 Kleidungsstücke sowie 55 Gegenstände. Unter „Ausrüstung“ wählst du fertige Vorlagen aus oder filterst nach Typ, Familie und Quelle. Katalogeinträge, Schmiederezepte, optionale Profilvarianten und Entwürfe sind getrennt gekennzeichnet. „Selbst bauen“ öffnet den Baukasten.

- Waffen: Grundmodell, Stufe, erlaubte Zusätze und tatsächliche Schadensformel.
- Rüstungen: Schutz, Abdeckung, Haltbarkeit, Abwehrmalus sowie Schilde.
- Kleidung: Berufs- und Reisekleidung, Festgewänder und mehr. Normale Kleidung hat keinen Rüstungswert.
- Gegenstände: lokale Werkzeuge, Verbrauchsgüter und unveränderte medizinische Katalogpackungen.

Jede Vorlage zeigt den Preis in KR; Textkarte und Werkstatt-JSON enthalten denselben Preis. Werkstatt-JSON ist kein Foundry-Item-Import. Eigene Entwürfe sind Vorschläge, die die Spielleitung freigibt. Die Seite illustrieren die textlosen Motive aus dem Aranami-Regelwerk 1.2.1, Seiten 7 und 76.

### Porträt nach dem Export ändern

Klicke in Adobe Acrobat Desktop oder in einer kompatiblen PDF-Anwendung auf das Porträtfeld oben auf Seite 1 und wähle eine lokale Bilddatei. Browser-Vorschauen zeigen das vorhandene Porträt, unterstützen die Bildauswahl aber meist nicht. In diesem Fall ersetze das Bild im Generator und exportiere erneut.

**Ohne Acrobat:** Direkt im Generator „Porträt in vorhandener Aranami-PDF ändern“ öffnen, den gespeicherten Formularbogen und das neue Bild wählen. Das Bild wird proportional mittig zugeschnitten und füllt das quadratische Feld; manuelle Größenkorrekturen entfallen. Die anderen Formularwerte bleiben erhalten. Auch das Entfernen eines vorhandenen Porträts ist möglich. Druckkopien ohne Formularfelder oder fremde PDFs sind nicht kompatibel.

Der Figurenname wird nur auf Seite 1 gezeigt und im Generator nur einmal bearbeitet. Beim Ändern eines älteren PDF-Bogens bleibt der vorhandene Hauptname erhalten; fehlt er, wird der Name aus dem früheren zweiten Feld übernommen.

### Optionale Magie

Im Schritt „Magie (optional)“ bleibt Magie standardmäßig aus. Falls eure Runde sie erlaubt, wähle zwei verschiedene Einstiegsformeln aus dem Atlas. Sie sind bekannt und vorbereitet; der Charakter startet mit 3 Mana, Pulse bleiben unverändert. Die Werte stehen auf Blatt 3 des vierseitigen, ausfüllbaren Bogens. Foundry-JSON speichert nur die geprüften Atlas-IDs für die Magieoption, keine vom Browser vorgegebenen Manawerte. Die Porträtreparatur unterstützt weiterhin alte zweiseitige wie auch neue dreiseitige Aranami-Bögen.

### Bordberufe und Techniken

„Rolle und Beruf“ zeigt die echte Berufstechnik mit Auslöser, Kosten, Wirkung und Beispielen an Land, unterwegs und im Gefecht. Vergleiche alle acht Berufe oder ordne einem eigenen Beruf als Merkhilfe eine passende Technik zu. Die Figur erhält dadurch keine zusätzliche Technik, keinen Angriff und keine Änderung ihrer Werte. Auf Blatt 4 des ausfüllbaren Bogens steht die gewählte Berufstechnik. Den einmaligen Einsatz pro Szene vermerkt ihr am Spieltisch; das PDF enthält dafür keinen automatischen Zähler. Foundry-JSON verwendet weiterhin denselben Bordberuf-Schlüssel; Magie-Export und Porträt bleiben unverändert.

### Zauberwerkstatt und vollständiger Atlas (DE / EN)

`zauberwerkstatt.html` läuft offline mit allen 400 kanonischen Einträgen in Deutsch und Englisch. Filter nach Name/Text, Tradition, Stufe und Zeitbedarf. Eine Einstiegsformel kann als Vorschlag im Charaktergenerator angezeigt werden. Die Figur bleibt unverändert, bis die optionale Magie eingeschaltet und der Vorschlag bewusst in einen freien Platz übernommen wird. Die zweite Startformel muss getrennt gewählt werden.

Die Werkstatt exportiert **ein** strukturiertes, regelbegrenztes **Entwurfs-JSON**, kein kanonisches Zauber-Item und keine Spielfigur. Der gewählte Zeitbedarf und die Mindeststufe bestimmen Mana/Kosten. Zusätzliche Schadens- oder Heilwerte, offensichtliche Mehrfachwirkungen und Änderungen an Mana oder Pulse werden abgewiesen. Die Spielleitung prüft die tatsächliche Wirkung und Balance weiterhin. Die Zauberwerkstatt führt keinen Zauber aus und ändert weder bekannte noch vorbereitete Formeln. Das genaue Format und die erlaubten Werte stehen in `assets/spell-draft-rules.js`.

Die öffentliche Zaubersuche enthält die 400 Namen, IDs und Kerndaten. Vollständige Formeln stehen im Grundregelwerk (A01 ff.). Der Zauberbaukasten dient zum Prüfen und Exportieren eigener Entwürfe. Er macht einen Entwurf nicht zu einem erlernten Zauber.


## Vierseitiger Unterwasserbogen

In der letzten Ansicht lädt **PDF · Deutsch** oder **PDF · English** die entsprechende Ausgabe herunter. Die vier Seiten sind ausfüllbar. Wenn du nicht zauberst, bleiben die Magiefelder leer. Das Porträt wird im Browser quadratisch zugeschnitten. Die im Browser eingegebenen Werte und Bilder werden nicht übertragen. Der Foundry-JSON-Export wird durch die Bogenwahl nicht verändert.
