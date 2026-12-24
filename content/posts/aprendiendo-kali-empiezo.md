---
title: "Aprendiendo Kali desde cero: mi laboratorio y las primeras trampas"
seo_title: "Aprender Kali Linux desde cero: mi laboratorio en una VM"
date: 2026-12-16T13:00:00+01:00
draft: false
description: "Empiezo a aprender seguridad con Kali Linux en una máquina virtual aislada. Qué monté, qué se rompió y qué viene después."
tags: ["linux", "seguridad"]
series: ["Aprendiendo Kali"]
hook: "Monto el laboratorio y, a la primera, se me desaparece la IP."
cover:
  image: "/img/portadas/aprendiendo-kali-empiezo.webp"
  alt: "Portada: Aprendiendo Kali, empiezo desde cero"
  hiddenInSingle: true
---

Quiero aprender seguridad informática y empiezo desde cero. En esta serie voy a contar lo que haga, incluido lo que salga mal. Voy con Claude Code al lado, que me explica cada comando y de dónde viene su nombre.

Una norma antes de nada: **solo toco máquinas mías o laboratorios hechos para practicar**.

## El laboratorio

Kali Linux es una distribución con las herramientas de seguridad ya instaladas. La tengo dentro de una máquina virtual, un ordenador simulado dentro de mi portátil.

## Antes de VirtualBox: la batallita

Primero probé con KVM, el sistema de máquinas virtuales que trae Linux. Fui encadenando tropiezos:

- A mi instalación le faltaban piezas para la pantalla y hubo que añadirlas.
- Kali no conseguía dirección para salir a internet. Era el cortafuegos de mi portátil, que la bloqueaba.
- La pantalla no se ajustaba al tamaño de la ventana.
- Tras reiniciar, el disco de Kali se quedó en solo lectura. Aún no sé por qué.

{{< captura src="/img/blog/aprendiendo-kali/de-kvm-a-virtualbox.svg" alt="De KVM a VirtualBox: faltan piezas, sin dirección, pantalla pequeña y disco bloqueado" >}}

Me cambié a VirtualBox. Para aprender prefiero un laboratorio que funcione a uno más rápido. Ahora Kali está en una **red interna**: no ve internet ni mi red de casa.

## La primera trampa: una dirección que desaparecía

Imagina una calle. Para que te llegue una carta, tu casa necesita un número. En una red es igual: cada máquina necesita su número, que se llama **dirección IP**.

En la red de tu casa, el router hace de cartero jefe: llega un aparato nuevo y le da un número libre. Mi red aislada es una calle sin cartero jefe. Nadie reparte números.

{{< captura src="/img/blog/aprendiendo-kali/casa-y-laboratorio.svg" alt="En casa el router reparte las direcciones; en el laboratorio aislado nadie contesta" >}}

Así que pinté yo el número en la puerta, como con tiza. Al rato había desaparecido. El encargado de la red de Kali seguía esperando al cartero jefe y, como no llegaba, limpiaba la puerta.

La solución fue dejárselo por escrito: "en esta calle mi número es siempre el mismo, no esperes a nadie". Esa nota es un **perfil**, y se crea así:

Son cuatro líneas, y van una a una. Todas usan `nmcli`, que viene de *NetworkManager Command Line Interface*: el encargado de la red, pero manejado escribiendo.

**1. Creo la nota** (el perfil), la llamo `lab` y digo para qué tarjeta de red es (`eth0`):

```bash
sudo nmcli con add type ethernet ifname eth0 con-name lab
```

- `sudo`: hazlo como administrador.
- `nmcli`: habla con el encargado de la red.
- `con`: *connection*, una conexión (mi nota).
- `add`: añade una nueva.
- `type ethernet`: es de cable.
- `ifname eth0`: *interface name*, para la tarjeta `eth0`.
- `con-name lab`: la nota se llama `lab`.

**2. Apunto mi número.** El `/24` dice que los que empiezan por `10.10.10` son vecinos de mi calle:

```bash
sudo nmcli con modify lab ipv4.addresses 10.10.10.10/24
```

- `con modify lab`: cambia algo de la conexión `lab`.
- `ipv4.addresses`: las direcciones, las de cuatro números.
- `10.10.10.10`: mi número.
- `/24`: cuánto del número es el nombre de la calle. No cuenta trozos, cuenta *bits* (los unos y ceros con los que la máquina escribe el número). Cada trozo ocupa 8, así que 24 son tres trozos: 8 + 8 + 8.

Con `10.10.10.10/24` queda así:

```text
   10   .   10   .   10   .   10
 8 bits + 8 bits + 8 bits   8 bits
└────── 24: la calle ─────┘ └ mi casa
```

Todo lo que empiece por `10.10.10` es vecino mío, y solo cambia el último número.

**3. Aviso de que es fijo**, que no espere al cartero jefe:

```bash
sudo nmcli con modify lab ipv4.method manual
```

- `ipv4.method`: cómo consigo el número.
- `manual`: lo pongo yo a mano.

**4. Pego la nota en la puerta**, o sea, activo el perfil:

```bash
sudo nmcli con up lab
```

- `up`: súbela, o sea, enciéndela.
- `lab`: la conexión que acabo de preparar.

En la red de casa esto no pasa, porque el router reparte los números. Con Kali Live (la que arranca desde un USB) no lo he probado.

## Abrir una puerta y mirarla desde fuera

Arranqué un servidor web de prueba (`python3 -m http.server 8000`) y lo escaneé con `nmap`, la herramienta que se usa para ver qué puertas tiene abiertas una máquina. `nmap` viene de *Network Mapper*, "el que dibuja el mapa de la red".

Se estrelló. Por lo que parece, intentaba averiguar el nombre de la máquina y sin internet no tenía a quién preguntar. Con `-n` funcionó:

```bash
nmap -n -sV -p 8000 10.10.10.10
```

- `-n`: no busques nombres, quédate con los números.
- `-sV`: dime qué programa hay detrás y su versión (*service version*).
- `-p 8000`: mira solo la puerta 8000 (*port*).
- `10.10.10.10`: a qué máquina (aquí, la propia Kali).

Me dijo qué programa había detrás y hasta su versión.

Lo que más me gustó fue mirar el otro lado. El servidor había apuntado cada visita, y el escaneo dejó un reguero de peticiones raras en el mismo segundo, una con el nombre `nmap` escrito. **Escanear deja huellas.**

Al verlo me hice la pregunta: ¿y se pueden esconder? Por lo visto, algo se puede hacer para no armar tanto ruido, pero ya me han dicho que eso es para más adelante. Así que ahí queda apuntado.

{{< captura src="/img/blog/aprendiendo-kali/puerta-abierta.svg" alt="nmap llama a la puerta 8000 de 10.10.10.10 y el servidor apunta cada visita" >}}

## Lo que viene

Una segunda máquina, vulnerable a propósito, en la misma red aislada. Después, retos de OverTheWire y TryHackMe.
