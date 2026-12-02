---
title: "Audité mi propio servidor (y quedaban puertas abiertas)"
date: 2026-11-27T12:00:00+01:00
draft: false
description: "> **En corto:** revisé mi servidor de casa, cerré tres puertas y me quedan unas cuantas. Sin ser experto y entendiendo cada paso.

Quería saber si lo que tengo montado en casa es seguro. Qué encontré en mi servidor, qué arreglé, dónde me equivoqué y qué sigue pendiente."
tags: ["seguridad", "homelab", "linux"]
series: ["Mi homelab"]
cover:
  image: "portada.png"
  alt: "Tres puertas cerradas con candado: lo que arreglé en mi servidor"
  relative: true
  hiddenInSingle: true
---

Quería saber si lo que tengo montado en casa es seguro. En ese servidor guardo cosas que me importan, y hoy en día, con tantos bots y tanta IA maliciosa suelta buscando puertas de entrada, para mí la ciberseguridad es más importante que nunca. No hace falta ser una empresa para que merezca la pena cerrar bien la casa.

{{< captura wide="true" src="portada.png" alt="Tres puertas con candado: un programa de pruebas apagado, un script que solo cambia root y un límite de intentos de acceso" caption="Las tres puertas que cerré" >}}

Aviso como siempre: no me sé estos comandos de memoria. Los hice con Claude Code echándome una mano, que me explicaba qué hacía cada uno antes de que yo lo ejecutara. Y todo es sobre **mi propio equipo**.

## Cómo lo miré

En octubre ya había hecho una primera auditoría con Claude Code. Salió una lista de cosas por arreglar, y bastantes seguían ahí. Así que volví a mirar, primero sin tocar nada: qué programas estaban escuchando en la red, qué servicios estaban activos y quién podía modificar qué.

Después, un arreglo cada vez, comprobando que lo demás seguía funcionando.

## Una puerta que sobraba

Tenía encendido `iperf3`, un programa para medir la velocidad de la red. Útil el día que lo usas, pero estaba **siempre escuchando**, para cualquiera de mi red y sin pedir ninguna contraseña.

```bash
sudo systemctl disable --now iperf3
```

`disable` hace que no vuelva a arrancar solo, y `--now` lo apaga en el momento. Luego comprobamos que ya no había nada escuchando ahí.

## El script que ejecutaba el administrador

Una vez por semana, el administrador del sistema (`root`) ejecuta un pequeño script mío. El problema: **ese archivo lo podía modificar mi usuario normal**. Cualquier programa que corriera con mi usuario podía meterle una línea, y `root` la ejecutaría con permisos totales.

{{< captura wide="true" src="script-root.png" alt="Antes mi usuario podía editar el script que ejecuta root; después solo root puede" caption="El mismo script, en un sitio donde solo manda root" >}}

El arreglo fue copiarlo a una carpeta del sistema, donde solo `root` puede escribir, y cambiar la tarea programada para que use esa copia. Antes guardamos una copia de la tarea, por si había que volver atrás.

Aquí me equivoqué: ejecuté primero el comando de **deshacer**.

```
/root/crontab.bak-2026-11-27: No such file or directory
```

No pasó nada, porque todavía no existía ninguna copia que restaurar. Pero me sirvió para leer con más calma qué estaba pegando en la terminal.

Esto cierra la vía directa, pero **no lo deja blindado**: el script sigue tocando cosas que mi usuario puede modificar. Y me falta ver que la próxima renovación programada funciona.

## Un límite a los intentos

Esto es lo que más me sorprendió: no tenía algo tan básico como **un contador de intentos de acceso al servidor**. Alguien dentro de mi red podía probar contraseñas una detrás de otra, con un diccionario por ejemplo, y no había nada que lo parase.

La solución es `fail2ban`, un programa que vigila los intentos fallidos y bloquea a quien insiste. Lo dejé así: **5 fallos en 10 minutos, bloqueo de 1 hora**.

```ini
[sshd]
enabled = true
backend = systemd
maxretry = 5
findtime = 10m
bantime = 1h
```

{{< captura wide="true" src="fail2ban.png" alt="Alguien prueba una contraseña, falla 5 veces en 10 minutos, fail2ban lo ve y lo bloquea 1 hora" caption="Qué pasa ahora con quien insiste" >}}

Para probarlo había que fallar a propósito. A la primera puse la contraseña buena sin pensar y entré tan tranquilo. A la segunda escribí una inventada, y el contador lo apuntó:

```
|- Currently failed: 1
|- Total failed:     1
```

Con eso sé que **ve** los fallos. No he provocado un bloqueo de verdad.

### Cuánto tardaría alguien en acertar

Alguien listo no se deja bloquear: prueba 4 veces cada 10 minutos, justo por debajo del límite. Son unos **576 intentos al día** desde una sola dirección. Con ese ritmo, el tiempo medio para acertar sería:

| Tipo de contraseña (ejemplos) | Tiempo medio aproximado |
|---|---|
| Una fecha de nacimiento (día, mes y año) | alrededor de 1 mes |
| 6 números al azar | algo más de 2 años |
| 8 números al azar | más de 200 años |
| 8 letras minúsculas al azar | unos 500.000 años |
| 4 palabras al azar | miles de millones de años |

Son cuentas hechas sobre el papel, no una prueba. Y tienen letra pequeña: si el atacante usa muchas direcciones a la vez, los tiempos bajan en la misma proporción, y si la contraseña es una palabra común o algo que se sabe de ti, la tabla no sirve de nada.

No he quitado la entrada por contraseña, porque entro desde el móvil. Lo mejor es entrar solo con claves; `fail2ban` frena mucho, pero no lo sustituye.

## Antes y después

| Antes | Después |
|---|---|
| Un programa de pruebas siempre escuchando | Apagado |
| Un script del administrador que mi usuario podía cambiar | Solo lo cambia el administrador |
| Intentos de contraseña sin límite | 5 fallos en 10 minutos = 1 hora fuera |

Después de los cambios, los servicios que tenía montados seguían funcionando.

## Lo que queda abierto

No está todo hecho. Me quedan el cortafuegos, las actualizaciones automáticas, limitar algún servicio a quien de verdad lo necesita y revisar el router. Prefiero ir de uno en uno, y entendiendo cada paso, que tocarlo todo de golpe y no saber qué he roto.

## Lo que me llevo

Aprendí que nunca estás protegido al 100%: siempre hay algo que cerrar, mejorar u optimizar. Y es lo bonito: cerrar unas puertas, abrir otras y proteger las que dejas abiertas. Lo que hoy me parece bien montado, dentro de un mes puede tener algo que repasar, y volver a mirar forma parte de tener un servidor en casa.
