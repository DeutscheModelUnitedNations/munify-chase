---
sidebar_position: 10
title: Acesso de IA
description: Deixar assistentes de IA como o Claude acompanhar uma conferência através do servidor MCP do CHASE
---

# Acesso de IA

Assistentes de IA como o Claude podem se conectar ao CHASE através do servidor MCP. Um assistente então lê a conferência com você: qual comitê debate o quê, quem está nas listas de oradores, como foram as votações e o que dizem as resoluções. Ele apenas lê. Nunca altera nada no CHASE.

## O que um assistente vê

Um assistente age com a conta da pessoa que o conecta, e apenas como equipe de uma conferência:

- Ele alcança apenas conferências que ativaram o acesso de IA, e apenas aquelas em que essa pessoa é **Admin** ou faz parte da **Equipe** (incluindo as mesas).
- Ele vê comitês, pontos da agenda, listas de oradores, votações, presença, documentos de trabalho e projetos de resolução com texto e emendas.
- Nomes e endereços de e-mail de pessoas aparecem como `[redacted]`. Delegações, comitês e textos continuam visíveis.
- Ele também pode pesquisar este manual e assim responder perguntas sobre o uso do CHASE.

## Ativar

Abra a **Configuração** e mude para a aba **Acesso de IA**. Apenas os administradores da conferência a veem.

- **Permitir assistentes de IA** ativa o acesso para esta conferência. Desativado, todo pedido de um assistente é recusado.
- **Endereço do servidor MCP** é o que você adiciona ao seu assistente como servidor MCP. O assistente então pede que você entre com sua conta do CHASE.

O próprio servidor é configurado uma vez por quem opera o CHASE. Sem ele, o endereço não responde.

## O registro

Abaixo do botão, o **Registro** lista cada chamada que um assistente fez nesta conferência: quando, qual ferramenta, se foi concluída, recusada ou falhou, e qual cliente a fez. Assim você vê o que os assistentes fizeram aqui.

Para as funções de IA dentro do próprio CHASE, veja [Assistência de IA](../chair/ai-assistance).
