---
title: "Mi SSD cifrado llevaba tiempo sin TRIM (y yo sin enterarme)"
date: 2026-12-17T10:29:11+01:00
draft: false
tags: ["linux", "hardware", "seguridad"]
description: "El SSD de mi portátil creía tener 119 GB ocupados cuando yo tenía 49. El cifrado del disco estaba bloqueando el TRIM. Cómo comprobarlo en 10 segundos y cómo arreglarlo."
cover:
  image: "/img/portadas/trim-ssd-cifrado-luks.webp"
  alt: "Portada: Mi SSD cifrado llevaba tiempo sin TRIM"
  hiddenInSingle: true
---

Fui a mirar la salud del disco de mi portátil, un ThinkPad de segunda mano con CachyOS y el disco cifrado. La salud, bien. Pero vi otra cosa rara: **el SSD creía tener 119 GB ocupados y yo solo tenía 49**.

## Qué es eso del TRIM

Cuando borras un archivo, el sistema apunta que ese hueco está libre. Pero el SSD no se entera solo: alguien se lo tiene que decir. Ese aviso es el **TRIM**.

```
Tú borras un archivo
        │
        ▼
Sistema de archivos: "hueco libre"
        │
        ▼
    TRIM  ──────►  SSD: "vale, puedo limpiarlo"
```

Sin TRIM, el disco sigue guardando como válido lo que tú ya borraste. Trabaja con menos hueco del que tiene, y a la larga eso se nota en velocidad y desgaste.

## Por qué el cifrado lo bloquea

En un disco cifrado con LUKS hay una capa en medio. Y esa capa, si no le dices otra cosa, **no deja pasar el aviso**.

```
btrfs  ──TRIM──►  [ LUKS ]  ✖  SSD
```

Viene así por seguridad, luego te cuento por qué.

## Cómo comprobarlo (10 segundos)

Este comando solo mira, no toca nada:

```bash
lsblk -D
```

Busca la fila de tipo cifrado (`luks-...`) y mira la columna `DISC-GRAN`:

- **`0B`**: el TRIM está bloqueado.
- **Un número** (por ejemplo `512B`): el TRIM pasa.

## Cómo lo arreglé

Un solo comando, cambiando `luks-XXXX` por el nombre que te salió en `lsblk`:

```bash
sudo cryptsetup refresh --allow-discards --persistent luks-XXXX
```

Qué hace cada trozo:

- `refresh`: vuelve a cargar el disco cifrado que ya está abierto.
- `--allow-discards`: deja pasar el TRIM.
- `--persistent`: lo guarda en la cabecera del disco, para que siga así al reiniciar. Solo funciona con LUKS2.

Te pedirá la contraseña del cifrado. Y ojo: **`--persistent` cambia la cabecera del disco**, así que ten copia de lo importante antes de tocarlo.

## Después de reiniciar

Después lancé `sudo fstrim -av` para limpiar de golpe y solo recortó `/boot`. De la partición principal, ni palabra.

Reinicié y ya estaba: btrfs había vuelto a montar con `discard=async`, que es avisar al disco poco a poco, en segundo plano. Se comprueba así:

```bash
findmnt -no OPTIONS /
lsblk -D
```

En la primera línea tiene que salir `discard=async`, y en la segunda, un número distinto de cero en la fila cifrada.

## Ojo, que tiene una pega

Con el TRIM activado, alguien con el disco en la mano puede ver **qué zonas están vacías**. No puede leer tus datos, que siguen cifrados, pero sí deducir cuánto tienes ocupado o qué sistema de archivos usas.

A mí, en un portátil de casa, me compensa. Si necesitas esconder hasta eso, no lo toques.

Y si tienes Linux con el disco cifrado, prueba el `lsblk -D`, a ver qué te sale.
