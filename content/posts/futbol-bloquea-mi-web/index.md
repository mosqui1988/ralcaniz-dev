---
title: "Mi web no es pirata, pero hoy la han tratado como si lo fuera"
seo_title: "Bloqueos de LaLiga en Cloudflare: mi web cayó por el fútbol"
date: 2026-11-29T14:56:38+01:00
draft: false
description: "Por un partido de fútbol, mi blog ha dejado de abrir en España. No es justo, y le puede pasar a tu web, a tu tienda o a la de un cliente tuyo."
tags: ["redes", "web"]
cover:
  image: "portada.png"
  alt: "Tarjeta roja sobre una web que no carga: tu web no ha hecho nada, pero hoy hay fútbol"
  relative: true
  hiddenInSingle: true
---

Estoy cabreado. Hoy, domingo 29 de noviembre, mi blog no abría. No había roto nada ni tocado nada. Me lo habían bloqueado **por el fútbol**.

{{< captura wide="true" src="portada.png" alt="Tarjeta roja sobre una web que no carga" caption="Expulsada sin haber jugado" >}}

Las dos IPs de Cloudflare que usa mi web, `188.114.96.5` y `188.114.97.5`, figuraban bloqueadas en DIGI, MásMóvil, Movistar, Orange y Vodafone, según [hayahora.futbol](https://hayahora.futbol/). Yo no emito partidos. No enlazo a nadie que los emita. Escribo sobre cómo estoy pasando del reparto a la informática.

**Y no es justo.**

## Imagínate que te pasa a ti

Tienes una tienda online. Es domingo, has pagado un anuncio y la gente hace clic. No carga nada. No te escriben para avisarte: se van a otra. **Has perdido ventas y ni te has enterado.**

O le has hecho la web a un cliente. Te llama enfadado: «oye, la web que me hiciste no funciona». Revisas el código, el DNS, el servidor. Todo está bien. ¿Cómo le explicas que su peluquería no sale en internet porque hay partido? ¿Te va a creer? **El que queda mal eres tú.**

O es un restaurante que no recibe reservas. O alguien que acaba de mandar su currículum con el enlace a su portfolio, justo cuando lo van a abrir.

## Por qué pasa

Una sentencia de diciembre de 2024 de un juzgado mercantil de Barcelona permite a LaLiga y Telefónica pedir a las operadoras que bloqueen direcciones IP desde las que se difunden partidos pirata. Pero una IP no es una web: detrás de una sola dirección de Cloudflare conviven muchísimas.

LaLiga defiende que la piratería se esconde detrás de Cloudflare. Muy bien: **que persigan a los piratas.** Bloquear la dirección entera es cortar la luz a todo el edificio porque un vecino ha hecho algo.

Será legal, pero **que algo sea legal no lo convierte en justo.** Nadie avisa, nadie pregunta, nadie se disculpa. ¿Quién paga esas ventas? ¿Por qué vale más una retransmisión que el trabajo de los demás?

## Lo que pido

No pido barra libre para piratear. Pido lo mínimo:

- Que no se bloqueen direcciones compartidas a ciegas.
- Que se publique qué se bloquea y por orden de quién.
- Que el afectado pueda reclamar rápido y cobrar por el daño.

El fútbol puede defender su negocio. **Lo que no puede es defenderlo a costa del mío, del tuyo y del de cualquiera que pasaba por allí.**

## Para saber más

- [hayahora.futbol](https://hayahora.futbol/): qué está bloqueado ahora mismo.
- [Newtral: cómo funcionan los bloqueos](https://www.newtral.es/bloqueos-laliga/20250624/)
- [Euronews (en inglés): miles de webs caídas por los partidos](https://www.euronews.com/2026/09/18/in-spain-football-matches-knock-thousands-of-websites-and-services-offline)
- [El argumento de LaLiga, en Infobae](https://www.infobae.com/america/agencias/2026/01/21/laliga-explica-por-que-cloudflare-es-engranaje-clave-para-las-mafias-existentes-tras-la-pirateria/)
