---
sidebar_position: 10
title: Displays
description: Room screens on a Raspberry Pi that show a committee, all committees or Mission Control
---

# Displays

A display is a Raspberry Pi with the CHASE display image, connected to a screen or TV in a room or hallway. It has no keyboard or mouse. You set it up once, and from then on you choose what it shows from **Displays** in CHASE.

## Pairing a display

1. Switch the Pi on. Without a network it first offers its own WiFi, where you choose the venue's WiFi.
2. The screen shows a QR code to sign in. Scan it and sign in with your own CHASE account. The display stays read-only whatever your role is.
   Only team members, conference admins and Global Admins can pair a display, a delegate account is refused. The display shows only conferences whose team you're on, unless you're a Global Admin.
3. The screen then shows a pairing QR code and the display's device ID. Scan it to open **Displays** with this display highlighted.

## Assigning a display

On **Displays** every display has a row. Global Admins see every display, and you see the ones you paired yourself and the ones assigned to your conferences.

- **Display name**: shown in the list, so you can tell displays apart, for example "Hallway 1st floor".
- **Conference**: you can claim a display you paired yourself for one of your conferences while it's still unassigned. Moving it to another conference afterwards is up to the Global Admins.
- **Shows**: what the screen shows.
  - **All committees**: a card per committee with its agenda item and status.
  - **Mission Control**: the conference dashboard with the tiles you choose.
  - **A committee**: that committee's presentation view, the same a chair puts on the projector.
- **Language** and **Timezone**: without them the display uses its own. Picking a conference fills in your timezone if the display has none yet. The clock shows the timezone, and Mission Control counts "today" from its midnight.

Click **Save**. The display changes within seconds, no restart needed.

## Mission Control on a display

With **Shows** set to **Mission Control**, the button **Choose tiles** below it opens the same choice as on [Mission Control](./mission-control): tick the tiles this display shows and pick a chart type for the charts. Without a choice the display shows the default tiles. **Use the default tiles** goes back to them. The choice belongs to this display only and takes effect once you save.

Nobody can scroll a display, so everything shares the screen: the committee cards first, then the tiles, all in cells of the same size. If the cells get too small to read, choose fewer tiles. When a committee adopts a resolution, the display plays a gong and shows confetti.

## Revoking and deleting

**Revoke** a display that was lost or shouldn't show anything for now. It switches to a notice at once, and **Restore** brings it back without pairing it again. To retire a display for good, revoke it and then **Delete** it. Deleting is up to Admins.

## A new SD card

A display proves it's the same display with a key it keeps on its SD card. After the SD card was re-flashed or replaced, the display shows the pairing QR code again, and CHASE refuses it until you click **Reset pairing** on its row. The display then pairs again by itself and keeps its name, conference and settings. The old SD card can't show anything from then on. A display marked **Waiting to pair** has no SD card paired to it.
