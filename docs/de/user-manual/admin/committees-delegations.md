---
sidebar_position: 4
title: Gremien & Delegationen
description: Gremien anlegen und Delegationen hinzufügen
---

# Gremien & Delegationen

## Gremien

Der Reiter **Gremien** listet jedes Gremium mit Abkürzung, Name und Mitgliederzahl. Um eines hinzuzufügen, trage **Gremien-Abkürzung** (z. B. „GV“) und **Gremienname** ein und klicke auf **Gremium hinzufügen**. Bestehende Gremien kannst du direkt in der Liste bearbeiten (Stift-Symbol) oder löschen (Papierkorb-Symbol, mit Rückfrage, entfernt alle Daten dieses Gremiums).

Ein neues Gremium startet ohne Delegationen. Tagesordnungspunkte werden hier nicht verwaltet. Die legt der Vorsitz in seinem Gremium an, und im Import-Assistenten kannst du sie schon vorab pro Gremium eintragen.

![Der Reiter Gremien mit General Assembly und Security Council samt Mitgliederzahl](shot:admin/committees-tab)

Der Schalter **Beobachter stimmen über Verfahren ab** gehört zur Generalversammlung. Dort stimmen Beobachterstaaten über Verfahrensfragen ab und können alle Anträge stellen. Lass ihn überall sonst aus.

## Delegationen

Der Reiter **Delegationen** listet jede Delegation (jedes Land) mit Flagge, Name, Alpha-3-Code und den Gremien, in denen sie gerade sitzt.

![Der Reiter Delegationen mit Ländern, Flaggen, Alpha-3-Codes und Gremienzuordnungen](shot:admin/delegations-tab)

### Delegationen hinzufügen

Klicke auf **Delegation hinzufügen**, um den Dialog zum Sammel-Hinzufügen zu öffnen. Füge beliebig gemischte Alpha-2- oder Alpha-3-Ländercodes ein (getrennt durch Leerzeichen, Kommas, Semikolons oder Zeilenumbrüche). CHASE gleicht sie mit seiner Länderliste ab, zeigt eine Vorschau der erkannten Länder und markiert alles, was es nicht zuordnen konnte. Bestätige, um alle erkannten Länder auf einmal hinzuzufügen.

Neue Delegationen bekommen automatisch einen Sitz in **jedem bestehenden Gremium**. Entferne die Sitze, die du nicht brauchst, wie unten beschrieben.

### Delegationen Gremien zuordnen

Klicke auf das Stift-Symbol einer Delegation, um ihren Bearbeiten-Dialog zu öffnen, eine Checkliste aller Gremien der Konferenz. Hake Gremien an oder ab, um den Sitz der Delegation hinzuzufügen oder zu entfernen, und klicke dann auf **Speichern**.

### Beobachterstaaten

Klicke auf **Beobachterstaaten hinzufügen** und füge ihre Ländercodes wie bei Delegationen ein. Beobachterstaaten stehen in der Liste der Delegationen und sind als **Beobachterstaat** markiert. Sie bekommen keinen Sitz von selbst: Öffne das Stift-Symbol und hake die Gremien an, in denen sie sitzen. Wie du einen bestehenden NA in einen Beobachterstaat umwandelst, steht unter [NA-Verwaltung](./nsa-management#convert-to-observer-state).

### Eine Delegation entfernen

Das Papierkorb-Symbol (**Delegation entfernen**) löscht eine Delegation nach einer Rückfrage. Ihre Sitze in den Gremien werden mit entfernt.

:::tip
Bei Delegationen und Beobachterstaaten wird die Regionalgruppe (Afrika, Asien-Pazifik, Osteuropa, Lateinamerika und Karibik, Westeuropa und andere Staaten) automatisch aus der UN-Einordnung des Landes übernommen. Ein manuelles Feld dafür gibt es nicht.
:::
