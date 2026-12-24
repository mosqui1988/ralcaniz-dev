---
title: "Mi servidor se quedaba sin RAM: el culpable eran 6 sesiones de Claude que olvidé cerrar"
seo_title: "Servidor sin RAM: 6 sesiones de Claude Code olvidadas"
date: 2026-12-18T14:14:00+01:00
draft: false
description: "Mi servidor casero iba con 388 MB libres y tirando de swap. El culpable: seis sesiones de Claude Code abiertas desde hacía días. Cómo lo encontré."
tags: ["homelab", "linux", "ia"]
hook: "Mi servidor se quedaba sin RAM y el culpable era yo: seis sesiones de Claude olvidadas durante una semana."
cover:
  image: "/img/portadas/servidor-sin-ram-sesiones-claude.webp"
  alt: "Portada: Mi servidor se quedaba sin RAM"
  hiddenInSingle: true
---

Mi servidor de casa tiene 3,7 GB de RAM. Un día fui a mirarlo y le quedaban **388 MB libres** y estaba usando 1 GB de swap. Estaba tan justo que cualquier cosa nueva lo iba a ahogar.

Lo primero que piensas es en lo pesado: las fotos, Docker, el backup. No era ninguno.

## Quién se comía la memoria

Ordené los procesos por memoria:

```bash
ps -eo pid,lstart,rss,args --sort=-rss | head
```

Y ahí estaban: **seis procesos de Claude Code**, cada uno de unos 200 MB, con fechas de arranque del día 5 al día 13. En total, más de un tercio de la RAM del servidor.

Tengo Claude Code funcionando en el servidor para manejarlo desde el móvil (`claude remote-control`). Cada vez que abría una conversación, se creaba un proceso nuevo. Y cuando dejaba de usarla, **el proceso se quedaba vivo**. Yo creía que al cerrar la conversación se cerraba todo. No.

## Cómo lo arreglé

Cerré las sesiones sobrantes desde la app. Las que ya estaban huérfanas, las maté a mano, una por una:

```bash
kill <pid>
```

Ojo: solo las sesiones, **no el proceso `remote-control`**, que es el puente que me deja conectarme.

## Cómo evito que vuelva a pasar

Dos cosas:

- **Reinicio diario.** El Claude remoto del servidor se reinicia solo cada día a las 5:00. Si se me olvida cerrar una sesión, no dura más de un día.
- **Mirar de vez en cuando.** El mismo `ps` de antes, o `ss -tlnp` para ver qué está escuchando en la red. En mi caso también había un servidor web de prueba que Claude había lanzado y nadie recordaba, abierto a toda la red desde una carpeta que ya no existía.

## Lo que me llevo

- Que algo no se vea no significa que esté cerrado. Cerrar la pestaña no es cerrar el proceso.
- Cuando un servidor va justo de RAM, mira primero **qué has dejado tú abierto** antes de culpar a lo pesado.
- Las herramientas que dejan procesos en segundo plano necesitan un reinicio programado. Es más fiable que acordarte.

Todavía no he comprobado si escribir `exit` dentro de la sesión mata el proceso. Si lo pruebo, lo cuento.
