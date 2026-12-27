---
title: "Hice la web de una funeraria familiar: pensada para alguien que no está para webs"
seo_title: "Web de una funeraria: accesible, bilingüe y con esquelas"
date: 2026-12-27T16:00:00+01:00
draft: false
tags: ["web", "ia"]
cover:
  image: "portada-escritorio.webp"
  alt: "Portada de funerariaramirezsl.es: el título «Estamos a su lado día y noche», el botón de llamar y un ramo de flores blancas"
  relative: true
  hiddenInSingle: true
description: "La web de Funeraria Ramirez, en Alginet (Valencia): accesible, en castellano y valenciano y con panel de esquelas. Cómo está montada y qué salió mal."
hook: "Quien entra en la web de una funeraria suele estar pasando uno de sus peores días. Eso lo cambia todo a la hora de hacerla."
---

Funeraria Ramirez es un negocio familiar de Alginet (Valencia). Es de la familia de mi pareja y no tenían web, así que se la regalé. La primera demo la monté el 24 de noviembre y se publicó el 24 de diciembre: un mes, a ratos.

Está en [funerariaramirezsl.es](https://funerariaramirezsl.es). Aquí cuento cómo está montada, qué decidí y en qué la lié. El código está hecho con IA bajo mi dirección: yo planteo, decido y compruebo.

{{< captura wide="true" src="portada-escritorio.webp" alt="Portada de funerariaramirezsl.es en el ordenador: título, botón grande de llamar y un ramo de flores blancas" caption="La portada en el ordenador" >}}

## Para quién es

Quien entra ahí puede estar nervioso, llorando o a las cuatro de la mañana en un hospital. Muchas veces es una persona mayor. Con eso en la cabeza salieron casi todas las decisiones:

- El botón de llamar es lo más grande de la portada y en el móvil está siempre a mano.
- Lo siguiente que ves es «Ha fallecido un familiar», con los pasos en orden.
- La letra base es de 18 px, y hay dos botones para ponerla más grande o subir el contraste.
- Está en castellano y en valenciano, cada idioma con su propia dirección.
- No hay ventanas emergentes, ni cookies de publicidad, ni mapa incrustado. «Cómo llegar» abre el mapa del móvil.

{{< captura wide="true" src="portada-movil.webp" alt="Tres pantallas del móvil: la portada, la guía «Qué hacer» y la portada en valenciano, siempre con el botón de llamar a la vista" caption="En el móvil: la portada, la guía «Qué hacer» y la versión en valenciano" >}}

## Cómo está montada

```
Visitante
    │  https://funerariaramirezsl.es
    ▼
Worker de Cloudflare
    ├──►  páginas de la web, ya generadas (Astro)
    ├──►  esquelas y panel privado  ──►  base de datos (D1)
    └──►  formulario de contacto    ──►  correo de la funeraria
```

- La web es estática, hecha con Astro, TypeScript y Tailwind.
- Las esquelas sí cambian, así que esa parte lleva código propio y una base de datos pequeña.
- El dominio y las cuentas están a nombre de la empresa. Si mañana quieren cambiar de informático, no dependen de mí.

## El panel de esquelas

Con el taller mecánico hice una web que los dueños no pueden tocar. Aquí no valía: una esquela se publica hoy y tiene que estar bien en diez minutos.

La familia entra en un panel, rellena los datos, elige el estilo y comprueba el resultado. De ahí sale la página para compartir por WhatsApp y la hoja para imprimir. Se entra con un código que llega al correo, sin contraseñas que olvidar.

La primera versión tenía demasiados diseños y opciones. La dejé en tres pasos y lo avanzado, escondido.

Las esquelas llevan datos de personas que acaban de morir, así que hay reglas: no salen en Google, la foto necesita permiso aparte y la vista previa de WhatsApp va sin foto, porque lo que se queda en un chat ya no se puede retirar.

## Que la pueda usar cualquiera

Pasé las páginas por axe, una herramienta que busca fallos de accesibilidad, hasta dejarla en cero. También comprobé que nada se sale de la pantalla en un móvil de 320 px y que se puede usar solo con el teclado. Las herramientas automáticas no lo ven todo: aún me falta probarla con personas mayores de verdad.

{{< captura wide="true" src="servicios.webp" alt="Página de servicios de la funeraria, con ocho tarjetas con foto" caption="Los servicios, contados en una frase cada uno" >}}

## Cuánto costó

- Para ellos, el dominio: del orden de 10 € al año. Lo demás cabe, de momento, en planes gratuitos.
- Mi tarifa: cero euros. Por la del taller cobré dos entrecots, pero a la familia de mi pareja no se le pasa factura. Me conformo con seguir teniendo sitio en la mesa.

## Lo que salió mal

1. **La IA inventó un cementerio.** Generé imágenes para los servicios y en una aparecieron cruces, retratos y nombres falsos y hasta un rótulo de cementerio. En una funeraria eso no puede pasar. Las quité, puse dibujos y ahora hay fotos libres, provisionales hasta tener las suyas.
2. **Empecé con una dirección equivocada.** Era la del tanatorio, no la de la oficina. Desde entonces, cada dato sin confirmar salía marcado en la web y la versión final no se podía generar mientras quedara alguno en la ficha del negocio.
3. **El primer color no gustó.** El fondo crema recordaba al de un huevo. Hice nueve paletas, las probaron en vivo y eligieron otra.
4. **La foto principal no salía en el móvil.** La había quitado para no empujar el botón de llamar. Bastaba con ponerla debajo.

## Lo que falta

- Fotos propias de la oficina y de la familia. Las de ahora cumplen, pero no son ellos.
- Que un profesional revise los textos legales y que alguien que hable bien valenciano repase la traducción.
- Probarla en más móviles.

## Qué me llevo

Con el taller aprendí a hacer una web que no hubiera que tocar. Con esta he aprendido a quitar cosas. Cada vez que dudaba, me preguntaba si eso le servía a alguien que acaba de perder a su padre, y casi siempre la respuesta era borrarlo.

La otra web que he contado aquí es la de [un taller mecánico familiar](/posts/web-taller-familiar-como-esta-montada/), y las dos están juntas en [Webs](/webs/).
