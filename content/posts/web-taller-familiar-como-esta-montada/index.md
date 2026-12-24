---
title: "Hice la web de un taller familiar: cómo está montada, cuánto cuesta y qué salió mal"
seo_title: "Web de un taller mecánico: estática, sin WordPress y barata"
date: 2026-12-02T20:35:00+01:00
draft: false
tags: ["web", "ia"]
cover:
  image: "portada-escritorio.webp"
  alt: "Portada de herranzmasia.com: la fachada del taller con el título y los botones de llamar y WhatsApp"
  relative: true
  hiddenInSingle: true
description: "La web de Herranz Masia, un taller mecánico de Riola (Valencia): estática, sin WordPress y casi sin coste. Arquitectura, fotos con IA local, SEO y fallos."
---

Herranz Masia es un taller mecánico familiar de Riola (Valencia). Lo fundó su padre en 1993, mecánico de vocación desde los 12 años, y hoy lo llevan sus dos hijos, Norman y Fran. Más de 30 años funcionando por el boca a boca. Tenían una ficha de Google con buenas reseñas, pero a nombre de otra persona, con la dirección y el teléfono desfasados y sin web. Me pidieron algo sencillo: **que los encuentren, que se vea serio y que se pueda llamar o escribir por WhatsApp con un toque.**

El resultado está en **[herranzmasia.com](https://herranzmasia.com)**. Esto es cómo lo monté, cuánto cuesta y, sobre todo, lo que salió mal.

{{< captura wide="true" src="portada-escritorio.webp" alt="Portada de herranzmasia.com en el ordenador: la fachada del taller oscurecida, el título y los botones de Llamar y WhatsApp" caption="La portada en el ordenador" >}}

## La decisión que lo simplifica todo: web estática

Para un negocio así no hace falta WordPress. Una web de una página que no cambia cada día es **HTML, CSS y un JavaScript de unas 100 líneas**. Sin base de datos, sin plugins que actualizar, sin panel que hackear.

| | WordPress | Web estática |
|---|---|---|
| Mantenimiento | actualizaciones, plugins, copias | casi ninguno |
| Seguridad | superficie grande | prácticamente nada que atacar |
| Velocidad | depende del hosting | instantánea (archivos en la red de Cloudflare) |
| Cambiar un texto | panel | editar un archivo y desplegar |
| Coste | hosting de pago | 0 € |

El precio es que **los dueños no pueden cambiar nada por sí solos**. Lo cuento más abajo, en los límites.

## Cómo está montada

```
Cliente (móvil/PC)
      │  https://dominio
      ▼
 Cloudflare ── DNS + dominio (Registrar)
      │
      ▼
 Worker de assets  ──►  archivos estáticos (HTML, CSS, JS, fotos .webp)

 Correo:  info@ ──► Email Routing ──► Worker ──► buzones de los dueños
```

- **Dominio y DNS** en Cloudflare Registrar (unos 11 dólares al año).
- **Hosting** en un Worker de Cloudflare que sirve los archivos: gratis.
- **Correo del dominio**: `info@` y `taller@` reenviados a los buzones personales de los dos hermanos mediante Email Routing y un pequeño Worker. Los destinos son un secreto, no están en el código.
- **Despliegue**: un solo comando (`wrangler deploy`) desde mi ordenador. Git solo en local.

## Lo que lleva por dentro

- **Bilingüe, castellano y valenciano**, con un botón y una sola dirección. Cada texto va dos veces en el HTML y el CSS enseña solo el del idioma activo.
- **Sin cookies, sin estadísticas y sin nada de terceros.** La política de seguridad (CSP) lo impone: ni estilos ni scripts en línea, ni fuentes ni mapas de otros dominios. Así el aviso legal puede decir con verdad que la web no recoge datos.
- **SEO básico, bien hecho:** título con la zona, descripción, `canonical`, `sitemap.xml`, imagen para compartir en redes y datos estructurados (JSON-LD de tipo taller de reparación). **No** marqué la valoración de estrellas en los datos estructurados: Google no da resultados enriquecidos por reseñas propias y puede penalizarlo.
- **Accesible y rápida:** textos alternativos descriptivos, un solo `h1`, tamaños de imagen declarados, modo claro y oscuro.
- **Aviso legal estándar** y prudente, sin formularios que obliguen a más.

## La marca, generada con código

El logo (una tuerca hexagonal con el monograma HM, donde la H y la M comparten un palo, como los dos hermanos) lo dibujé con un script de Python que genera todas las versiones: color, oscuro, una tinta, tarjeta de visita, pegatina de revisión y los PDF para imprenta con sangrado. Cambiar un color o un texto es tocar una constante y volver a ejecutar.

## Las fotos: la parte que más trabajo dio

Las hicieron ellos con el móvil. Después vino la limpieza:

- **Matrículas difuminadas y sin GPS** (los metadatos EXIF se borran).
- **Borrar lo que sobra** (coches aparcados, desconchones de la pared, manchas del asfalto). Primero con la herramienta de borrado del móvil, que dio el mejor resultado. Para lo demás instalé **LaMa**, un modelo de borrado de objetos que corre **en local en mi GPU**, sin enviar nada a ningún servicio. Funciona muy bien con superficies lisas y máscaras precisas; con objetos grandes deja manchas, y con una máscara demasiado grande llegó a **inventarse una persiana**.
- **Gemini** para limpiar paredes y ordenar herramientas. Útil, pero **repinta de más: cambió letreros, inventó objetos**. Lo usé solo en fotos donde el fallo no engaña al cliente y lo avisé en el aviso legal: *las fotografías pueden tener retoques ligeros de luz y limpieza*.

La regla que me quedó: **retocar sí, inventar no.** Si la foto va a prometer algo, tiene que ser verdad.

{{< captura wide="true" src="fachada-antes-despues.webp" alt="La fachada del taller antes y después de borrar los desconchones del zócalo y de la pared con LaMa" caption="Los desconchones del zócalo, borrados en local con LaMa" >}}

## Cuánto costó

- **Para ellos:** el dominio (~11 US$/año). El resto es gratis (hosting, DNS, correo).
- **Mi tarifa:** dos entrecots de ternera. Buenos, buenos. Precio de amigo, y no me arrepiento.
- **Tiempo:** unas dos semanas, en ratos, contando la web, la marca, el aviso legal, las fotos y el SEO. Sin contar esperar respuestas de los dueños, que fue lo más lento.

## Lo que salió mal

1. **Desplegué con la cuenta equivocada de Cloudflare.** Tenía la sesión de otro proyecto. Ahora, antes de cada despliegue, compruebo con `wrangler whoami` que es la cuenta del taller.
2. **La vista previa de WhatsApp enseñaba la foto vieja.** WhatsApp guarda en caché cada enlace, y mi web declaraba `og:url`, así que cualquier variante del enlace volvía a la vista previa antigua. Quitar esa etiqueta y cambiar el nombre de la imagen lo arregló.
3. **En el móvil, la portada enseñaba las ventanas y no la puerta.** El recorte `object-fit: cover` centra la foto y, en vertical, se come los lados. Hubo que fijar el encuadre a mano y poner el texto abajo, sobre la foto oscurecida.
4. **Las capturas de Chrome en modo headless dejaban imágenes en blanco**, aunque los archivos estaban bien. Solución: comprobar los archivos aparte y mirar el resultado en un navegador real.
5. **Un cambio «pequeño» en una foto se veía distinto según el sitio** (miniatura de redes, portada, galería). Cada uso tiene su recorte; hay que mirarlo todo.

{{< captura wide="true" src="portada-movil.webp" alt="Portada de herranzmasia.com en el móvil: la puerta del taller arriba y el texto y los botones abajo, sobre la foto oscurecida" caption="La portada en el móvil, con el encuadre arreglado (punto 3)" >}}

## Límites y mantenimiento (lo que no cuentan los tutoriales)

- **Todo es manual.** Cada cambio es editar un archivo y desplegar. Sin panel para los dueños.
- **Los datos repetidos hay que cambiarlos en varios sitios** (el teléfono, sobre todo).
- **Las reseñas y la nota media son una copia fija**: no se actualizan solas.
- **Sin formulario ni cita online:** se llama o se escribe por WhatsApp. Es una decisión de privacidad, pero también un límite.
- **Una sola URL bilingüe:** Google ve el castellano; para posicionar en valenciano haría falta una dirección propia.
- **El valenciano lo redactó la IA** a partir del castellano. Conviene que lo revise alguien que lo hable.

Escribí una guía de mantenimiento con todo esto, para que la web no dependa de que yo me acuerde.

## Que funcione sola

La cobré en entrecots, así que el objetivo era que nadie tuviera que tocarla: ni ellos ni yo. Lo que queda:

- **Nada que actualizar:** sin servidor ni plugins, y el certificado HTTPS lo renueva Cloudflare.
- **Textos que no envejecen:** «más de 50 reseñas» en vez de un número exacto, y el copyright sin año.
- **El único punto débil es el dominio:** si caduca la tarjeta, la web se cae. Por eso la recomendación es pagarlo por adelantado los años que permite el registrador.
- **A los dueños, una sola hoja:** lo que se hace una vez y se olvida, y qué avisarme si cambia algo.

## Qué me llevo

- **Empezar por la decisión aburrida** (web estática) ahorra el 80 % de los problemas.
- **La IA acelera, pero el criterio es tuyo:** donde dio mejor resultado fue en lo que se podía comprobar (código, tests, enlaces); donde más falló, en lo que no (fotos que parecen reales).
- **Lo más lento no es técnico:** son las respuestas de quien tiene el negocio. Un cuestionario corto por WhatsApp ayuda mucho.
- **El mejor texto lo escribieron ellos.** Yo redacté un «Quiénes somos» correcto; ellos mandaron el suyo, con su padre empezando a los 12 años, y ganó por goleada. También me corrigieron «coches» por «vehículos»: arreglan más que coches. La IA no sabe eso; el dueño, sí.
- **Documentar el mantenimiento el mismo día.** Si no, en seis meses nadie sabe cómo se cambia un teléfono.

Si estás montando algo parecido para un negocio pequeño, escríbeme y lo comparamos.
