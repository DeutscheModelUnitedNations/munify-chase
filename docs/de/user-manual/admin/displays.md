---
sidebar_position: 10
title: Anzeigen
description: Raumbildschirme mit einem Raspberry Pi, die ein Gremium, alle Gremien oder Mission Control zeigen
---

# Anzeigen

Eine Anzeige ist ein Raspberry Pi mit dem CHASE-Display-Image, angeschlossen an einen Bildschirm oder Fernseher im Raum oder auf dem Flur. Sie hat weder Tastatur noch Maus. Du richtest sie einmal ein und legst danach unter **Anzeigen** in CHASE fest, was sie zeigt.

## Eine Anzeige koppeln

1. Schalte den Pi ein. Ohne Netzwerk bietet er zuerst ein eigenes WLAN an, in dem du das WLAN des Veranstaltungsorts auswählst.
2. Der Bildschirm zeigt einen QR-Code zum Anmelden. Scanne ihn und melde dich mit deinem eigenen CHASE-Konto an. Die Anzeige bleibt unabhängig von deiner Rolle schreibgeschützt.
   Nur Teammitglieder, Konferenz-Admins und globale Admins können eine Anzeige koppeln, ein Delegiertenkonto wird abgelehnt. Die Anzeige zeigt nur Konferenzen, in deren Team du bist, außer du bist globaler Admin.
3. Danach zeigt der Bildschirm einen QR-Code zum Koppeln und die Geräte-ID der Anzeige. Scanne ihn, dann öffnet sich **Anzeigen** mit dieser Anzeige hervorgehoben.

## Eine Anzeige zuweisen

Unter **Anzeigen** hat jede Anzeige eine Zeile. Globale Admins sehen alle Anzeigen, du siehst die, die du selbst gekoppelt hast, und die, die deinen Konferenzen zugewiesen sind.

- **Anzeigename**: erscheint in der Liste, damit du Anzeigen auseinanderhältst, zum Beispiel „Flur 1. OG“.
- **Konferenz**: Eine selbst gekoppelte Anzeige kannst du einer deiner Konferenzen zuweisen, solange sie noch keiner zugewiesen ist. Sie danach in eine andere Konferenz zu verschieben, bleibt globalen Admins vorbehalten.
- **Zeigt**: was der Bildschirm zeigt.
  - **Alle Gremien**: eine Karte je Gremium mit Tagesordnungspunkt und Status.
  - **Mission Control**: das Konferenz-Dashboard mit den Kacheln, die du auswählst.
  - **Ein Gremium**: die Präsentationsansicht dieses Gremiums, wie sie der Vorsitz auf den Beamer legt.
- **Sprache** und **Zeitzone**: Ohne Angabe nutzt die Anzeige ihre eigene. Wählst du eine Konferenz, wird deine Zeitzone eingetragen, falls die Anzeige noch keine hat. Die Uhr zeigt die Zeitzone, und Mission Control zählt „heute“ ab ihrer Mitternacht.

Klicke auf **Speichern**. Die Anzeige wechselt innerhalb von Sekunden, ohne Neustart.

## Mission Control auf einer Anzeige

Steht **Zeigt** auf **Mission Control**, öffnet der Button **Kacheln auswählen** darunter dieselbe Auswahl wie in [Mission Control](./mission-control): Hake die Kacheln an, die diese Anzeige zeigt, und wähle für Diagramme einen Diagrammtyp. Ohne Auswahl zeigt die Anzeige die Standardkacheln. **Standardkacheln verwenden** kehrt zu ihnen zurück. Die Auswahl gilt nur für diese Anzeige und wirkt, sobald du speicherst.

Auf einer Anzeige kann niemand scrollen, deshalb teilt sich alles den Bildschirm: zuerst die Gremienkarten, dann die Kacheln, alle in gleich großen Feldern. Werden die Felder zu klein zum Lesen, wähle weniger Kacheln. Verabschiedet ein Gremium eine Resolution, spielt die Anzeige einen Gong und zeigt Konfetti.

## Sperren und löschen

**Sperre** eine Anzeige, die verloren gegangen ist oder vorerst nichts zeigen soll. Sie wechselt sofort zu einem Hinweis, und **Wiederherstellen** holt sie zurück, ohne sie neu zu koppeln. Um eine Anzeige endgültig auszumustern, sperre sie und **lösche** sie dann. Löschen dürfen nur Admins.

## Eine neue SD-Karte

Eine Anzeige weist mit einem Schlüssel auf ihrer SD-Karte nach, dass sie dieselbe Anzeige ist. Nachdem die SD-Karte neu bespielt oder getauscht wurde, zeigt die Anzeige wieder den Kopplungs-QR-Code, und CHASE weist sie ab, bis du in ihrer Zeile **Kopplung zurücksetzen** klickst. Danach koppelt sich die Anzeige von selbst und behält Name, Konferenz und Einstellungen. Die alte SD-Karte zeigt von da an nichts mehr. Eine Anzeige mit **Wartet auf Kopplung** ist mit keiner SD-Karte gekoppelt.
