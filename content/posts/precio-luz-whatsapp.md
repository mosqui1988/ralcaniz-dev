+++
date = '2026-12-13T21:00:00+01:00'
draft = false
title = 'Mi servidor me dice por WhatsApp cuánta ducha caliente tengo mañana'
seo_title = 'Precio de la luz por WhatsApp con Python y Red Eléctrica'
description = 'Un script de Python coge cada tarde el precio de la luz de Red Eléctrica y me dice por WhatsApp cuándo hay agua caliente y a qué hora poner cada aparato.'
tags = ['homelab', 'python', 'automatizacion']

[cover]
  image = "/img/portadas/precio-luz-whatsapp.webp"
  alt = "Portada: Mi servidor me dice por WhatsApp cuánta ducha caliente tengo mañana"
  hiddenInSingle = true
+++

Todo empezó con un programador de enchufe roto.

El termo de casa va enchufado a uno de esos programadores que encienden la corriente a las horas que tú marcas. Un día la pestañita roja, la que se aparta al meter la clavija, se rompió y se quedó suelta dentro, tapando los agujeros. No había forma de enchufar nada.

La única manera de sacarla era abrirlo. Así que lo abrí (desenchufado, claro), quité la pestaña rota y volvió a funcionar. Y ya con el programador en la mano me pregunté: ¿las horas que tiene puestas son de verdad las más baratas?

De esa pregunta salió todo lo demás.

## La idea

El precio de la luz está en mil webs. Pero nadie en casa mira una tabla de 24 números antes de ducharse.

Así que le pedí a mi servidor que me lo contara de otra forma.

## Lo que llega cada tarde

A las 20:30 nos llega un WhatsApp con el precio de mañana, pero en «idioma de casa»:

```
⚡ Luz domingo 13/12
🟡 Madrugada 0–7h: 0,207
🟢 Mediodía 12–17h: 0,160
🔴 Tarde 17–21h: 0,254
👍 Lo más barato: 13h–15h
👎 Evita: 18h–21h

🚿 Agua caliente
✅ Desde las 5:30 hasta las 14h
✅ Desde las 16:30 hasta las 3h
⏱️ Cada recarga ≈ 14 min de ducha caliente, entre todos
```

Y justo después, otro con los aparatos de casa: a qué hora conviene poner la lavadora, el horno o el aire, y cuánto cuesta cada uso a la mejor y a la peor hora. Más un consejo de ahorro distinto cada día.

## Cómo funciona

Son cuatro piezas, y todas gratis:

1. **Los precios.** Red Eléctrica tiene una [API pública](https://www.ree.es/es/datos/apidatos) con el precio PVPC hora a hora. No pide registro ni clave. Los del día siguiente salen hacia las 20:15.
2. **Un script en Python.** Un solo fichero, sin instalar nada: solo la biblioteca estándar. Descarga los precios, hace las cuentas y escribe los mensajes.
3. **El envío.** [CallMeBot](https://www.callmebot.com/) manda WhatsApps con una simple llamada web. Cada persona activa el bot desde su móvil y recibe su propia clave.
4. **El reloj.** Una tarea de `cron` en el servidor lo lanza cada día a las 20:30. Si Red Eléctrica aún no ha publicado, lo vuelve a intentar cada 10 minutos.

Las claves viven en un fichero `.env` que solo puede leer mi usuario. Nunca en el código.

## La parte del termo

Esto es lo que más me gustó. El termo es de 74 litros y está en un enchufe programado que solo lo enciende dos veces al día, en horas baratas.

¿Cuánta ducha da eso? Física de instituto:

- Calentar un litro de agua un grado cuesta **1,163 Wh**.
- En diciembre el agua llega del grifo a unos 12 °C y el termo la sube a 60 °C.
- Mezclada a 38 °C, la de la ducha, salen unos **137 litros**.
- Con una alcachofa normal (unos 10 litros por minuto): **unos 14 minutos de ducha por recarga**.

En verano el agua del grifo llega más templada y salen más minutos. El script lo ajusta solo según el mes.

Y lo pone en el mensaje tal cual: *«Esto es lo normal en un termo de 74 L: no es que nadie gaste de más 😄»*.

## Lo que descubrí con los números

Antes de cambiar nada, saqué el precio de los últimos 31 días.

- El programa de madrugada del termo (3:00 a 5:30) resultó ser **el tramo de dos horas y media más barato del día**, de media.
- Las horas de 18:00 a 21:00 salieron **el doble de caras**.

O sea: el horario que ya tenía era bueno. Cambiarlo me habría ahorrado un céntimo al día.

También pensé en subir el termo a 70 °C para tener más agua. Lo descarté: con el agua dura de mi zona se llena antes de cal, y a esa temperatura el agua sale quemando del grifo. Lo dejé en 60.

## Lo que falló por el camino

- **Los grupos de WhatsApp.** Quería mandarlo a un grupo familiar. El bot no contesta en grupos, así que cada persona lo recibe por separado.
- **El «OK» que no era OK.** CallMeBot respondía bien aunque el mensaje no fuera a llegar. Ahora solo lo doy por enviado si dice que lo ha puesto en cola.
- **Mensajes cortados.** Los mensajes largos llegaban a medias. Ahora el script los parte en trozos de 600 caracteres.
- **Un secador muy caro.** Lo que dura menos de media hora salía al doble de precio. Un fallo de cuentas, ya arreglado.

## Para acabar

El programador sigue con las mismas horas que tenía antes de romperse. Lo que ha cambiado es que ahora en casa sabemos cuándo hay agua caliente, cuánta queda y cuándo no compensa poner el horno, sin abrir ninguna web.

Si tienes un ordenador encendido en casa (una Raspberry Pi vale), montarlo es un rato. Yo lo hice con Claude Code en el propio servidor, paso a paso. Si te interesa el script, escríbeme y lo subo a GitHub.

## Actualización (22 de diciembre): ahora lo puedes mirar tú

He dicho «sin abrir ninguna web» y al final he hecho una. El WhatsApp solo nos llega a los de casa, así que he montado una página para cualquiera:

**[¿Está cara la luz ahora?](/luz/)**

Entras y te dice si la luz está barata, normal o cara en este momento, qué aparatos puedes poner ya y con cuáles sale mejor esperar. Sin registro y sin anuncios.

Solo vale si tienes la tarifa regulada (PVPC). Y lo que gasta cada aparato es una media orientativa: tócalo y pon lo que gasta el tuyo.

Haciéndola me quedó clara una cosa: **esperar para poner la lavadora suele ahorrar céntimos; donde de verdad se nota es en el termo.** Justo por donde empezó todo.
