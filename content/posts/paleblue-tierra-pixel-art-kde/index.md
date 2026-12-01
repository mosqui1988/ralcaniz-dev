---
title: "Me puse la Tierra de fondo de pantalla (y cuando despega un cohete de SpaceX, gira sola para que lo vea)"
date: 2026-12-01T12:28:00+01:00
draft: false
description: "PaleBlue: un tema para KDE Plasma 6 con la Tierra en pixel art, el Sol, la Luna y los planetas en su sitio real, pasos de la ISS, eclipses y lanzamientos de SpaceX en directo. Se instala sin sudo, y cuento cómo lo hice, con los errores incluidos."
tags: ["kde", "plasma", "linux", "cachyos", "pixel-art", "astronomia", "spacex", "claude-code", "personalizacion"]
ShowToc: true
TocOpen: false
cover:
  image: "fondo.png"
  alt: "La Tierra en pixel art vista desde el espacio, con Europa de día, el Sol, la Luna y los planetas"
  relative: true
  hiddenInSingle: true
---

Después de [PixelZen]({{< ref "pixelzen-escritorio-kde-pixel-art" >}}) (Japón antiguo) y [NeonGrid]({{< ref "neongrid-ciudad-cyberpunk-kde" >}}) (ciudad cyberpunk) quería algo más grande: **el planeta entero**. Se llama **PaleBlue**, por el «punto azul pálido» de Carl Sagan, y es la Tierra vista desde el espacio, en pixel art, como fondo de mi escritorio KDE.

No es una imagen: **el día y la noche avanzan con la hora real**, y el Sol, la Luna y los planetas están **donde están de verdad** en mi cielo.

{{< captura wide="true" src="vuelta.gif" alt="Una vuelta al mundo: América de noche, Asia y vuelta a Europa" caption="Una vuelta al mundo. Pasa cada 30 minutos, o cuando tú quieras" >}}

## Si solo quieres instalarlo

1. Descarga `paleblue-1.0.0.tar.gz` desde [GitHub](https://github.com/mosqui1988/paleblue/releases).
2. Descomprímelo y ejecuta `./instalar.sh`.
3. Listo. **Sin `sudo`**: todo va a tu carpeta personal, y «Quitar PaleBlue» en el menú lo deja todo como estaba.

## Qué hace

{{< captura src="escritorio.png" alt="El escritorio completo con PaleBlue: la Tierra de fondo, ventanas con el tema y el recuadro del cielo" caption="El escritorio completo, con ventanas y el recuadro del cielo" >}}

- **El cielo de verdad.** Sol, Luna (con su fase) y planetas, calculados en tu equipo y contrastados con JPL Horizons y la NASA.
- **«Próximo en el cielo»**: qué planetas verás esta noche, eclipses (y si se ven desde tu ciudad), lluvias de estrellas, superlunas, solsticios, conjunciones… y te avisa el mismo día.
- **La ISS**: calcula cuándo pasa por encima y se ve a simple vista (de noche para ti y con la estación al sol).
- **Lanzamientos de SpaceX en directo**: un minuto antes, la Tierra rueda sola hasta la plataforma, cuenta atrás y despega un cohete.
- **Ir a cualquier sitio**: escribes una ciudad y la Tierra rueda hasta allí.
- 6 idiomas, y todo lo que usa internet viene **apagado** hasta que tú lo activas.

{{< captura src="lanzamiento.gif" alt="Lanzamiento de demostración desde Florida: cuenta atrás, despegue y estela" caption="Un lanzamiento de demostración desde Cabo Cañaveral" >}}

{{< captura src="viaje.gif" alt="La Tierra rueda de Madrid a Tokio" caption="IR A: de Madrid a Tokio" >}}

## Lo que me salió mal (y aprendí)

**El fondo no recibe clics.** Quería poner los botones encima del fondo, junto al recuadro. Antes de diseñar nada probé lo más tonto posible: un botón rojo que se pone verde al pulsarlo. Nunca se puso verde. En Plasma, el escritorio (la capa de los iconos) se queda los clics y el fondo no se entera. Así que los botones son **un widget aparte**, y las mismas opciones están en el menú del botón derecho.

**Plasma ignora dónde le dices que ponga un widget.** Le pedía «abajo a la derecha» y lo ponía arriba a la izquierda, encima de mis iconos. La posición de verdad se guarda en otra clave, en píxeles *lógicos* (con la escala de pantalla) y contando **desde debajo de la barra**. Tres intentos hasta que quedó encima del recuadro.

**Noruega no existía.** La ciudad sale de la zona horaria, con una tabla oficial. Pero en esa tabla Oslo está fusionada con Berlín, así que un noruego veía… el mar junto a Italia. Ahora miro también la tabla de alias, y funcionan Noruega, Svalbard y hasta la Antártida.

**Comprobar contra fuentes oficiales.** Cada cálculo tiene su prueba: los eclipses contra la NASA, las estaciones contra el observatorio naval de EE. UU. y los pasos de la ISS contra Heavens-Above (coinciden al minuto).

## Cómo está hecho

Python dibuja los mapas, estrellas, iconos y ventanas a partir de datos abiertos (Natural Earth, NOAA). Un shader en QML pinta la luz del Sol píxel a píxel, las nubes y las auroras. La astronomía es JavaScript, y la ISS usa SGP4, el mismo modelo orbital que usan los radioaficionados. Todo lo construí con Claude Code, mirando capturas en cada paso.

El código, las pruebas y las licencias de cada dato están en [GitHub](https://github.com/mosqui1988/paleblue).
