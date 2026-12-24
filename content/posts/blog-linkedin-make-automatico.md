---
title: "Que cada post del blog salga solo en LinkedIn (y con una imagen bonita)"
date: 2026-12-17T13:00:00+01:00
draft: true
tags: ["automatizacion", "hugo", "linkedin"]
description: "Tres pasos en Make para que cada post nuevo de tu blog aparezca en LinkedIn con su imagen grande. Gratis y sin programar."
cover:
  image: "/img/portadas/blog-linkedin-make-automatico.webp"
  alt: "Portada: Que cada post del blog salga solo en LinkedIn"
  hiddenInSingle: true
---

Yo tenía montado que cada post nuevo del blog saliera solo en LinkedIn. Funcionaba, pero se veía mal: una miniatura diminuta y **la misma imagen para todos los posts**.

Lo arreglé y es más fácil de lo que parece. Son **tres pasos en Make**, sin programar.

## Qué necesitas

- Un blog con **RSS**. Casi todos lo tienen; el mío está en `/index.xml`.
- Una cuenta gratis en **make.com**.
- Tu cuenta de **LinkedIn**.

## Lo que vamos a hacer

```
Tu blog (RSS)  ──►  Make baja la imagen del post  ──►  LinkedIn
```

En Make creas un escenario nuevo y le añades tres pasos, uno detrás de otro.

## Paso 1: leer tu blog

1. Añade el módulo **RSS → Watch RSS feed items**.
2. Pega la dirección del RSS de tu blog.

Cada vez que publiques algo, este paso lo detecta.

## Paso 2: descargar la imagen del post

1. Añade el módulo **HTTP → Make a request**.
2. Deja el método en **GET**.
3. En **URL**, apunta a la imagen de ese post (en la sección de más abajo te cuento de dónde sacarla).

## Paso 3: publicar en LinkedIn

1. Añade el módulo **LinkedIn → Create a User Image Post**.
2. Conecta tu cuenta de LinkedIn (Make te lo pide la primera vez).
3. Rellena así:
   - **File name:** `portada.jpg`
   - **Data:** el campo *Data* del paso 2 (es la imagen descargada)
   - **Title:** el título del post, del paso 1
   - **Content:** el texto que quieras. El mío: «Lo último que he escrito en el blog:», el título y el enlace.

Guarda el escenario y actívalo. Ya está.

## ¿De dónde saco la imagen de cada post?

Esta es la única parte que depende de tu blog.

- Si tu blog ya da una imagen por post (WordPress, Ghost y similares la suelen tener), usa esa dirección en el paso 2.
- Si no la da, tienes que hacer que la dé. Yo lo resolví en mi blog, que es de Hugo, como te cuento ahora.

## Extra: si tu blog es Hugo

Hugo puede crear sola la imagen de cada post al publicarse. Pega esto en `layouts/_partials/extend_head.html`:

```go-html-template
{{- if and .IsPage (eq .Section "posts") }}
  {{- $ruta := "static/img/og-image.jpg" }}
  {{- with .Params.cover }}{{ with .image }}
    {{- $p := printf "static/%s" (strings.TrimPrefix "/" .) }}
    {{- if os.FileExists $p }}{{ $ruta = $p }}{{ end }}
  {{- end }}{{ end }}
  {{- $src := resources.FromString (printf "linkedin-src/%s%s" (path.Base .RelPermalink) (path.Ext $ruta)) (os.ReadFile $ruta) }}
  {{- $jpg := $src.Process "fill 1200x630 jpg q90" | resources.Copy (printf "%slinkedin.jpg" (strings.TrimPrefix "/" .RelPermalink)) }}
  {{- $_ := $jpg.RelPermalink }}
{{- end }}
```

Coge la portada de cada post (`cover.image`), la deja a 1200×630 y la guarda dentro de su carpeta como `linkedin.jpg`. Si un post no tiene portada, usa una genérica, para que nunca falle.

Entonces, en el paso 2 de Make, en **URL** pones la dirección del post (campo *URL* del paso 1) y detrás escribes `linkedin.jpg`. Por ejemplo: `https://tublog.com/posts/mi-post/linkedin.jpg`.

Para comprobar que va, abre esa dirección en el navegador. Si ves la imagen, está hecho.

## Tres trampas

- **Escape cierra el panel de Make sin guardar.** Guarda siempre con el botón.
- **Evita las fórmulas con comillas** en los campos de Make: fallan al escribirlas. Mejor campos pinchados más texto normal.
- **El módulo de «texto» solo enseña miniatura.** Para la foto grande hay que usar el de **imagen**.

Y a partir de ahí, solo te falta ponerle portada a cada post.
