---
sidebar_position: 10
title: Telas
description: Ecrãs de sala com um Raspberry Pi que mostram um comité, todos os comités ou o Controlo de Missão
---

# Telas

Uma tela é um Raspberry Pi com a imagem de tela do CHASE, ligado a um monitor ou televisor numa sala ou num corredor. Não tem teclado nem rato. Configura-a uma vez e, a partir daí, escolhe o que mostra em **Telas** no CHASE.

## Emparelhar uma tela

1. Ligue o Pi. Sem rede, oferece primeiro a sua própria rede WiFi, onde escolhe o WiFi do local.
2. O ecrã mostra um código QR para iniciar sessão. Leia-o e inicie sessão com a sua própria conta CHASE. A tela fica só de leitura, seja qual for a sua função.
   Só membros da equipa, administradores da conferência e administradores globais podem emparelhar uma tela, uma conta de delegado é recusada. A tela mostra só conferências de cuja equipa faz parte, a menos que seja administrador global.
3. Depois, o ecrã mostra um código QR de emparelhamento e o ID do dispositivo. Leia-o para abrir **Telas** com esta tela destacada.

## Atribuir uma tela

Em **Telas**, cada tela tem uma linha. Os administradores globais veem todas as telas, e você vê as que emparelhou e as atribuídas às suas conferências.

- **Nome da tela**: aparece na lista, para distinguir as telas, por exemplo "Corredor 1.º piso".
- **Conferência**: pode atribuir uma tela que emparelhou a uma das suas conferências enquanto ainda não estiver atribuída. Mudá-la depois para outra conferência fica a cargo dos administradores globais.
- **Mostra**: o que o ecrã mostra.
  - **Todos os comitês**: um cartão por comité com o ponto da agenda e o estado.
  - **Controlo de Missão**: o painel da conferência com os mosaicos que escolher.
  - **Um comité**: a vista de apresentação desse comité, a mesma que a mesa projeta.
- **Idioma** e **Fuso horário**: sem eles, a tela usa os seus próprios. Ao escolher uma conferência, o seu fuso horário é preenchido se a tela ainda não tiver nenhum. O relógio mostra o fuso horário, e o Controlo de Missão conta "hoje" a partir da meia-noite desse fuso.

Clique em **Guardar**. A tela muda em segundos, sem reiniciar.

## Controlo de Missão numa tela

Com **Mostra** em **Controlo de Missão**, o botão **Escolher mosaicos** abre a mesma escolha que no [Controlo de Missão](./mission-control): marque os mosaicos que esta tela mostra e escolha um tipo de gráfico para os gráficos. Sem escolha, a tela mostra os mosaicos predefinidos. **Usar os mosaicos predefinidos** volta a eles. A escolha pertence só a esta tela e aplica-se quando guardar.

Ninguém consegue deslocar uma tela, por isso tudo partilha o ecrã: primeiro os cartões dos comités, depois os mosaicos, todos em células do mesmo tamanho. Se as células ficarem pequenas demais para ler, escolha menos mosaicos. Quando um comité adota uma resolução, a tela toca um gongo e mostra confetes.

## Revogar e eliminar

**Revogue** uma tela que se perdeu ou que não deve mostrar nada por agora. Passa logo para um aviso, e **Restaurar** trá-la de volta sem a emparelhar de novo. Para retirar uma tela de vez, revogue-a e depois **elimine-a**. Eliminar cabe aos administradores.

## Um novo cartão SD

Uma tela prova que é a mesma tela com uma chave guardada no seu cartão SD. Depois de o cartão SD ter sido regravado ou substituído, a tela volta a mostrar o código QR de emparelhamento, e o CHASE recusa-a até clicar em **Repor emparelhamento** na sua linha. A tela emparelha-se então sozinha e mantém o nome, a conferência e as definições. O cartão SD antigo deixa de mostrar o que quer que seja. Uma tela marcada **À espera de emparelhamento** não tem nenhum cartão SD emparelhado.
