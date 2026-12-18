---
sidebar_position: 10
title: AI access
description: Letting AI assistants such as Claude read along in a conference through CHASE's MCP server
---

# AI access

AI assistants such as Claude can connect to CHASE through its MCP server. An assistant then reads your conference with you: which committee is debating what, who is on the speakers lists, how votes went and what the resolutions say. It only reads. It never changes anything in CHASE.

## What an assistant can see

An assistant acts with the account of the person who connects it, and only as the team of a conference:

- It reaches only conferences that switched AI access on, and only those where that person is an **Admin** or on the **Team** (chairs included).
- It sees committees, agenda items, speakers lists, votes, presence, working papers, draft resolutions with their text and amendments.
- Names and email addresses of people read `[redacted]`. Delegations, committees and texts stay visible.
- It can also search this manual, so it can answer questions about how CHASE works.

## Switching it on

Open **Configuration** and switch to the **AI access** tab. Only admins of the conference see it.

- **Allow AI assistants** switches access on for this conference. Switched off, every request of an assistant is refused.
- **MCP server address** is what you add to your assistant as an MCP server. The assistant then asks you to sign in with your CHASE account.

The server itself has to be set up once by whoever runs CHASE. Without it the address answers nothing.

## The log

Below the switch, the **Log** lists every call an assistant made in this conference: when, which tool, whether it was done, refused or failed, and which client called. Use it to see what assistants did here.

For the AI features inside CHASE itself, see [AI assistance](../chair/ai-assistance).
