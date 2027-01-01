---
sidebar_position: 5
title: NSA Management
description: Configuring non-state actors and UN actors
---

# NSA Management

The **Non-state Actors** tab lists every NSA and UN actor registered for the conference, alongside their icon and role type.

To add one, fill in a **Name**, choose the **Role** (**Non-state Actor** or **UN Actor**), and an **Icon** to represent them instead of a flag. Click the icon button to open the picker, search by name or keyword (for example "health" or "building") and click an icon to choose it. Click **Add NGO** to save.

Entries can't be edited. To change one, remove it with the trash icon (asks for confirmation) and add it again.

![The Non-state Actors tab, listing the General Secretary and ICRC with their role types](shot:admin/nsa-tab)

Unlike delegations, NSAs and UN actors aren't tied to a single committee. They're conference-wide, since the same person may move between committees during a conference.

## People and NSA cards {#people-and-attendance-codes}

To give someone access as an NSA, add them in [Users & Roles](./users-roles) with the **Non-state Actor** role and link them to the NSA. Chairs check them in and out of whichever committee sessions they attend (see [Roll Call & Attendance](../chair/roll-call-attendance)), by scanning their printed NSA card or, for a conference from MUNify DELEGATOR, their digital nametag, or by finding them by name.

You print the cards from **Attendance**, tab **By NSA**. It lists every NSA person with their current committee. Use **QR card** for a single card, **Print all cards** for the whole set, or **Export CSV** for a list. Each card carries the person's name and a signed code that counts until the day after the conference ends, so set the conference's end date first. Printing cards needs `SIGNED_CODE_SECRET` to be set on the server.

If someone loses their card, open their **QR card** and choose **New card**. The new card gets the next number, and the scanners refuse the earlier ones.

For a conference that comes from a linked MUNify DELEGATOR, DELEGATOR prints the cards (on its downloads page and in each person's user card), and the tab says so. People you added here yourself still get their card here.

![The By NSA attendance tab with QR card buttons and Print all cards](shot:admin/attendance-by-nsa)

## Convert to observer state {#convert-to-observer-state}

When an NSA turns out to be an observer state, click the eye icon in its row. Enter the country code and pick a committee for each person of the NSA, then confirm. The NSA becomes the country with a seat in each picked committee and its people become Delegates there. Its speeches and requests are deleted, its people keep their attendance.

DELEGATOR knows observer states only as NSAs, so an NSA from a linked DELEGATOR is converted here the same way. CHASE keeps the conversion and the committees you picked, and applies them on every sync. Such an observer state is marked **NSA in DELEGATOR** in the [delegations tab](./committees-delegations). There, the chair icon picks the committee of each person: someone DELEGATOR adds to the NSA later shows up without a committee and joins as a spectator until you pick one. The arrow icon turns the observer state back into the NSA DELEGATOR has, with the next sync. Attendance reaches DELEGATOR as that of a delegation. If DELEGATOR later seats the same country as a delegation, the sync leaves the NSA as it is and the link card in the launcher names it in a warning. The conversion and the committees you picked stay saved and apply again once the country is gone.
