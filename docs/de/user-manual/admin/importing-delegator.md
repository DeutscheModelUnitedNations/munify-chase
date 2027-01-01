---
sidebar_position: 8
title: Import aus DELEGATOR
description: Eine Konferenz aus einem MUNify-DELEGATOR-Export anlegen oder von Grund auf neu
---

# Import aus DELEGATOR

Neue Konferenzen in CHASE durchlaufen denselben Assistenten, egal ob du Daten aus MUNify DELEGATOR (dem Schwesterprodukt für die Anmeldung) übernimmst oder bei null anfängst. Ausfüllen kann ihn jede Person, die Konferenz anlegen können am Ende aber nur Global Admins.

## Den Assistenten starten

Klicke im Launcher auf **Konferenz erstellen** (oder **Aus DELEGATOR-Datei importieren**). Du wählst zwischen:

- **Datei hochladen**: ein DELEGATOR-JSON-Export oder eine zuvor gespeicherte JSON-Datei (**JSON-Datei wählen** oder eine .json-Datei auf die Seite ziehen).
- **Neu beginnen**: eine leere Konferenz, in der jeder UN-Mitgliedstaat sofort als mögliche Delegation bereitsteht, fertig zum Zuweisen und Konfigurieren von Hand.

Bist du kein Global Admin, erklärt ein Hinweis, dass du die Datei vorbereiten, aber nicht anwenden kannst.

![Der Bildschirm "Wie möchtest du beginnen?" mit den Optionen Datei hochladen und Neu beginnen](shot:admin/import-start)

## Schritte

1. **Wie heißt deine Konferenz?**: Titel, Start- und Enddatum, Veranstaltungsort. Unter **Konferenz-ID** kannst du die ID aus DELEGATOR übernehmen. Sonst lass die generierte stehen.
2. **Gremien**: lege deine Gremien an und füge mit **Punkt hinzufügen** ihre Punkte der **Tagesordnung** hinzu.
3. **Delegationen**: prüfe importierte Delegationen oder nutze **Land hinzufügen** bei einem Gremium, um Delegationen über denselben Ländercode-Dialog wie in Mission Control hinzuzufügen. **Beobachterstaaten hinzufügen** fügt Länder stattdessen als [Beobachterstaaten](../roles-overview#beobachterstaaten) hinzu, und **Beobachter stimmen über Verfahren ab** kennzeichnet die Generalversammlung. Ein Staat ist in der ganzen Konferenz entweder Delegation oder Beobachterstaat.
4. **Weitere Akteure**: nichtstaatliche Akteure und UN-Akteure. Diese sind optional.
5. **Anträge**: die Antragstypen, die Delegierte an den Vorsitz schicken können. Eine neue Konferenz startet mit DMUNs Standardset, ebenso eine Datei ohne Antragstypen. Nutze **Standardset laden**, um fehlende Standardtypen wieder hinzuzufügen, oder **Antrag hinzufügen** für eigene, und stelle **Aktiviert** und **Nur Delegierte** pro Typ ein. Alles lässt sich später im Reiter [Anträge](./requests) ändern.
6. **Bearbeiten**: eine Zusammenfassung der ganzen Konferenz mit allen Hinweisen, jeweils mit einem Button **Springen** zum Schritt, der korrigiert werden muss.

![Schritt 1 des Import-Assistenten, der nach Konferenztitel, Daten und Veranstaltungsort fragt](shot:admin/import-wizard-basics)

![Der Schritt Anträge im Import-Assistenten mit geladenen Standard-Antragstypen](shot:admin/import-wizard-requests)

Mit **Zurück** und **Weiter** unten wechselst du zwischen den Schritten, oder du klickst oben in der Schrittleiste auf einen beliebigen Schritt. **JSON ansehen** in der oberen Leiste zeigt dir währenddessen die Rohdaten des Imports, und **Speichern** lädt sie als JSON-Datei herunter. Das ist praktisch, um deinen Fortschritt zu sichern oder einen Import zu debuggen, der sich nicht wie erwartet verhält.

## Prüfungen vor dem Abschließen

Diese Probleme verhindern das Anlegen der Konferenz:

- der Konferenztitel fehlt,
- es gibt keine Gremien,
- ein Gremium hat keinen Namen oder keine Abkürzung,
- zwei Gremien haben denselben Namen oder dieselbe Abkürzung.

Ein Gremium ohne Delegationen erzeugt nur eine Warnung.

## Abschließen

Im letzten Schritt **Bearbeiten** klicken Global Admins auf **Konferenz erstellen**. Du landest direkt im Launcher, wo deine neue Konferenz nun erscheint. Alle können mit **Als JSON herunterladen** die Datei speichern, zum Beispiel um sie einem Global Admin zu geben, der sie anwenden kann.

## Mit DELEGATOR verbinden

Statt Dateien hin- und herzuschieben, lässt sich CHASE mit einer MUNify-DELEGATOR-Instanz verbinden. Die Verbindung wird auf dem Server eingerichtet, nicht in der Oberfläche: Beide Instanzen melden Personen beim selben Anbieter an und kennen sich über ihn. Steht sie, zeigt der Launcher Global Admins ihren Stand. Danach gilt:

- Jede DELEGATOR-Konferenz erscheint hier von selbst, mit Gremien, Tagesordnungspunkten, Rollen, Team und, sobald die Zuteilung veröffentlicht ist, den Teilnehmenden.
- Eigene Konferenzen legst du weiterhin über **Konferenz erstellen** an. Sie werden komplett in CHASE verwaltet, und DELEGATOR erfährt nichts von ihnen. Global Admins sehen im Launcher an jeder Konferenz, ob sie **Verwaltet in DELEGATOR** oder **Verwaltet in CHASE** ist.
- Was aus DELEGATOR kommt, wird dort geändert: Namen, Kürzel, Daten und Personen lassen sich hier weder bearbeiten noch löschen, auch nicht die Konferenz selbst. In der Konfiguration sind sie gesperrt. Sitzungsstand, Präsentationseinstellungen und alles, was du hier ergänzt, bleiben bei dir.
- Liefert DELEGATOR später selbst ein Gremium mit demselben Namen oder ein Land, das du hier ergänzt hast, übernimmt es deinen Eintrag samt allem, was damit schon gelaufen ist. Haben zwei verschiedene Gremien dasselbe Kürzel oder benennt DELEGATOR eines seiner Gremien so um, dass es wie deines heißt, stoppt die Synchronisierung dieser Konferenz, bis du dein Gremium umbenennst oder löschst. Den Fehler sehen Global Admins auf der Verbindungskarte im Launcher.
- Entfernt DELEGATOR ein Land, dem du hier einen Sitz gegeben hast, bleibt das Land mit diesem Sitz hier, solange es das Gremium noch gibt, und wird ab dann in CHASE verwaltet.
- DELEGATOR liest die Anwesenheit und die angenommenen Resolutionen zurück, und angenommene Arbeitspapiere kommen hier als Entwürfe an (markiert mit **Aus DELEGATOR, Version n**), bis sie hier jemand ändert. Löschst du so einen Entwurf hier, kommt er nicht wieder.
- Änderungen kommen von selbst an. Fehlt doch etwas, klicken Global Admins auf **Jetzt synchronisieren**, auf der Verbindungskarte im Launcher oder über den Personen einer Konferenz in der Konfiguration: CHASE fragt alles erneut bei DELEGATOR ab, und DELEGATOR liest CHASE erneut.
- Endet eine Konferenz in DELEGATOR oder wird sie dort gelöscht, bleibt sie hier und wird ab dann in CHASE verwaltet.
- Eine Datei einer Konferenz, die schon hier ist, lässt sich nicht noch einmal importieren. Übernimmst du beim Anlegen die Konferenz-ID aus DELEGATOR, gehört die Konferenz DELEGATOR, sobald sie von dort kommt.
- Wird die Verbindung aus der Einrichtung entfernt, endet all das. Die Einträge bleiben als gewöhnliche lokale erhalten.

Der Dateiimport und der Anwesenheitsexport bleiben für Konferenzen erhalten, die nicht über die Verbindung kommen.
