---
title: "Aprendiendo Kali: probé hydra con una lista de claves y falló; con una sola idea funcionó"
seo_title: "Hydra en Kali Linux: cómo atacar un servicio en vivo"
date: 2026-12-19T20:30:00+01:00
draft: false
description: "Hydra no ataca ficheros, ataca el servicio en vivo. Cómo se usa en Kali, qué significa cada opción y por qué un «0 encontradas» no prueba nada."
tags: ["linux", "seguridad"]
series: ["Aprendiendo Kali"]
hook: "Hydra probó toda la lista y no encontró nada. La clave era el nombre del usuario."
cover:
  image: "/img/portadas/aprendiendo-kali-hydra.webp"
  alt: "Llavero con etiquetas de claves típicas (123456, password, qwerty, letmein) y una etiqueta dorada que dice msfadmin, igual que el usuario; HYDRA, 0 con una lista entera y 4 de 6 con el nombre del usuario"
  hiddenInSingle: true
---

## Qué vamos a hacer hoy (sin rodeos)

Voy a **adivinar contraseñas en vivo**, llamando a la puerta de un servicio de mi máquina víctima (la de mi laboratorio, aislada de internet). Hasta ahora, con `john` y `hashcat`, rompía contraseñas de un **fichero** que ya tenía. Hoy no hay fichero: pruebo usuario y clave una detrás de otra, contra el servicio de verdad, con un programa llamado **hydra**.

Como en la lección anterior, cada opción la busco en el propio programa (`hydra -h`) antes de usarla. Cómo hacerlo con cualquier programa está en una [página aparte](/hacking-etico/aprender-un-programa/).

## La diferencia con john y hashcat

Piensa en una cerradura:

- **john y hashcat** son como tener la cerradura desmontada en la mesa y probar llaves con calma, sin que nadie lo vea.
- **hydra** es probar llaves **en la puerta, con el vecino mirando**. Cada intento llega al servicio, que lo apunta en sus registros. Además, un servicio bien montado te bloquea tras unos fallos.

Por eso hydra es más ruidoso, pero tiene una ventaja: no necesitas robar ningún fichero antes. Solo hace falta que la puerta esté abierta.

{{< captura src="/img/blog/aprendiendo-kali-hydra/donde-ataca.svg" alt="john y hashcat trabajan sobre un fichero en tu mesa; hydra prueba claves contra el servicio en vivo y cada intento queda en el registro" >}}

## Paso 0: mirar el manual antes de escribir

Antes de lanzar nada, leo `hydra -h` y busco las opciones que voy a necesitar:

| Opción | Qué hace |
|---|---|
| `-l` / `-L` | `l` minúscula = **un** usuario; `L` mayúscula = un **fichero** con usuarios |
| `-p` / `-P` | `p` minúscula = **una** clave; `P` mayúscula = un **fichero** de claves |
| `-f` | parar en cuanto encuentre una pareja válida |
| `-V` | enseñar cada intento en pantalla |
| `-e s` | probar además **el usuario como clave** (`n` = clave vacía, `r` = usuario al revés) |
| `servicio://IP` | qué puerta atacar: `ftp://10.10.10.20` |

La regla de las mayúsculas se repite en medio mundo de comandos: minúscula = uno, mayúscula = una lista.

## Paso 1: el ataque «normal»… y no encontró nada

```bash
hydra -l msfadmin -P /usr/share/wordlists/metasploit/unix_passwords.txt -f -V ftp://10.10.10.20
```

Leído como una frase: «hydra, con el **usuario** `msfadmin`, probando **todas las claves** de esa lista, **parando** al acertar, **enseñando** cada intento, contra el **FTP** de esa IP».

Resultado:

```text
1 of 1 target completed, 0 valid password found
```

Probó toda la lista y **ninguna valía**. Pero yo ya sabía que la clave de `msfadmin` es… `msfadmin`. Esa palabra no estaba en la lista.

## Paso 2: una sola opción lo cambia todo

```bash
hydra -l msfadmin -P /usr/share/wordlists/metasploit/unix_passwords.txt -e s -f -V ftp://10.10.10.20
```

Mismo comando, con `-e s` añadido: «prueba también el usuario como clave». Cayó casi al instante. **Una lista entera de claves no encontró lo que un solo intento sí**: mucha gente pone como clave su propio nombre de usuario.

Antes de fiarme, lo comprobé a mano, como haría cualquiera:

```bash
ftp 10.10.10.20
```

Usuario y clave `msfadmin` → `230 Login successful`. Dentro. Esto es lo importante: **una clave encontrada no vale hasta que entras con ella**.

## Paso 3: varios usuarios a la vez

Hice un fichero con los usuarios de la víctima (uno por línea: `msfadmin`, `user`, `postgres`, `service`, `sys`, `klog`) y probé cada uno con su propio nombre como clave:

```bash
hydra -L usuario.txt -e s -V ftp://10.10.10.20
```

Resultado en **4 segundos**: 4 de los 6 usuarios tenían como clave su propio nombre. Son exactamente las mismas cuentas que `john --single` había roto en la lección 7: es el fallo más común en la vida real.

## Paso 4: telnet, donde hydra se equivocó

Repetí lo mismo con otro servicio, telnet:

```bash
hydra -L usuario.txt -e s -V telnet://10.10.10.20
```

Hydra avisó antes de empezar: `telnet is by its nature unreliable to analyze`. Y tenía razón: **se quedó colgado 13 minutos** con un intento sin respuesta y no dio ninguna clave válida. Lo paré con `Ctrl+C`.

Entonces lo probé a mano:

```bash
telnet 10.10.10.20
```

Con `postgres` / `postgres` **entré sin problema**. Hydra había dado un **falso negativo**: la clave era buena, pero no supo verlo.

{{< captura src="/img/blog/aprendiendo-kali-hydra/ftp-vs-telnet.svg" alt="FTP responde con un código claro y hydra acierta; telnet solo muestra una pantalla de texto y hydra se pierde" >}}

## Lo que me llevo

Dos cosas.

La primera: una lista entera de claves no encontró nada, y probar el nombre del usuario como clave lo resolvió en segundos. Antes de buscar claves raras, conviene probar las más tontas, porque es lo que hace mucha gente.

La segunda: hydra me dijo «no hay nada» en telnet y sí había. Desde ahora, si una herramienta no encuentra nada, no me fío: lo compruebo yo a mano.

Y si fuera yo quien protege el servicio: claves que no sean el nombre de usuario, bloqueo tras unos cuantos fallos y nada de telnet.

Todo esto lo hice en mi laboratorio. Probar claves contra sistemas ajenos, sin permiso, es un delito.
