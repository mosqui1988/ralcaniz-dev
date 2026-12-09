---
title: "Política de privacidad de Llevadera"
url: "/llevadera/privacidad/"
date: 2026-12-09
description: "Qué datos guarda Llevadera, dónde, cómo se protegen y para qué sirve cada permiso. Resumen: nada sale de tu móvil."
hidemeta: true
disableShare: true
comments: false
hiddenInRss: true
cover:
  image: /llevadera/portada.jpg
  hiddenInSingle: true
  hiddenInList: true
---

← [Volver a Llevadera](/llevadera/)

**Última actualización:** 9 de diciembre de 2026 · versión de la app 0.6.0

Llevadera es una app gratuita para acompañar el dolor crónico: diario del dolor, medicación, citas, documentos, grabaciones e informes. Está pensada para que **tus datos de salud no salgan de tu móvil**.

## Quién es el responsable

Rubén Alcañiz, desarrollador de Llevadera, a título personal. Contacto: **llevadera@ralcaniz.dev**.

## Resumen

- **No recogemos tus datos.** Llevadera no tiene cuentas, servidores, analítica ni publicidad.
- **No puede conectarse a internet.** La app no tiene el permiso de Android para usar la red.
- **Todo se guarda en tu móvil.** Solo sale de él si tú exportas una copia o compartes un informe, un documento o una grabación, con la app que tú elijas.

## Qué datos guarda la app en tu móvil

- **Lo que tú anotas:** registros de dolor (intensidad, zonas del cuerpo, tipo, ánimo, energía, sueño, limitaciones, desencadenantes, alivios y notas), medicación y tomas, citas y lo que te dijeron, ejercicios, medidas, días de baja, puestos de trabajo y trámites, documentos escaneados o adjuntos y grabaciones de conversaciones de tus citas.
- **Mis datos** (opcional, en Ajustes): teléfono, correo, número de la Seguridad Social y seguro. Solo salen en un informe si marcas su casilla, y no van en la copia salvo que lo elijas al exportarla.
- **Tus ajustes:** nombre (opcional), tamaño de letra, avisos, el cuerpo que quieres ver en el mapa y si tienes bloqueo.

Son datos de salud: por eso no salen del móvil. Nadie más, ni nosotros, puede verlos: no tenemos ninguna copia.

## Qué está protegido y cómo

- **Bloqueo con PIN o huella (opcional):** el PIN no se guarda tal cual, sino como una huella criptográfica (PBKDF2) protegida por el almacén seguro de Android (Android Keystore). Con el bloqueo puesto, Llevadera tapa su contenido en la lista de apps recientes y en las capturas de pantalla. Si olvidas el PIN, puedes poner otro confirmando con el bloqueo de tu móvil; si tu móvil no tiene bloqueo propio, la única salida es borrar los datos de Llevadera.
- **Documentos y grabaciones:** se guardan cifrados (AES-GCM de 256 bits) con una clave que vive en el Android Keystore de tu móvil.
- **Copia de seguridad con contraseña:** si le pones contraseña, cada archivo de la copia va cifrado (AES-GCM de 256 bits, clave derivada con PBKDF2 de 600 000 iteraciones). Sin la contraseña no se puede abrir; si la olvidas, esa copia no se puede recuperar.
- **El resto** (diario, medicación, citas…) lo protegen el cifrado de almacenamiento de Android y el aislamiento entre apps; Llevadera no le añade un cifrado propio.
- **No cifrados por Llevadera:** la copia de seguridad sin contraseña, los informes PDF que generas para compartir y las notificaciones (según el modo de avisos que elijas, pueden verse en la pantalla de bloqueo; en Ajustes puedes hacerlas discretas).

## Copias y cambio de móvil

La copia automática de Android en la nube y el traspaso de datos al cambiar de móvil están **desactivados** para Llevadera, a propósito: así tus datos de salud no acaban en ningún servidor. Para cambiar de móvil, haz una **copia completa** (un archivo ZIP con tus datos, documentos y grabaciones) y recupérala en el nuevo. Si desinstalas la app sin copia, tus datos se pierden.

## Permisos de Android y para qué sirven

| Permiso | Para qué |
|---|---|
| Notificaciones (`POST_NOTIFICATIONS`) | Recordatorios de medicación, citas y diario. |
| Alarmas exactas (`SCHEDULE_EXACT_ALARM`) | Que los recordatorios de medicación lleguen a su hora. Lo concedes tú. |
| Arranque (`RECEIVE_BOOT_COMPLETED`) | Volver a programar los recordatorios después de reiniciar el móvil. |
| Mantener activo (`WAKE_LOCK`) | Que un recordatorio se muestre aunque el móvil esté en reposo. |
| Estado de la red (`ACCESS_NETWORK_STATE`) | Lo añade una librería de Android. Solo deja saber si hay conexión; la app **no** puede usar internet. |
| Micrófono (`RECORD_AUDIO`) | Grabar las conversaciones de tus citas. Solo se pide la primera vez que pulsas «Grabar», nunca al abrir la app, y solo se usa mientras grabas. |
| Servicio de micrófono (`FOREGROUND_SERVICE`, `FOREGROUND_SERVICE_MICROPHONE`) | Que la grabación siga con el móvil bloqueado. Mientras graba, hay una notificación fija con «Parar». |
| Huella (`USE_BIOMETRIC`, `USE_FINGERPRINT`) | Entrar en la app con la huella si activas el bloqueo. La app no ve tu huella: solo pregunta al móvil si es correcta. |

**Grabaciones:** el audio se guarda cifrado en tu móvil y no sale de él. Solo lo compartes tú, si quieres, o va en la copia completa que hagas. Antes de grabar a otra persona, pídele permiso.

La app no pide cámara, ubicación, contactos ni calendario (el escáner usa la cámara a través del servicio de Google Play, sin que Llevadera tenga ese permiso).

## Servicios de terceros que intervienen

- **Escáner de documentos:** usa el escáner de Google Play Services (ML Kit Document Scanner), que procesa la imagen en tu móvil y entrega a Llevadera el PDF resultante. Google puede tratar datos técnicos de ese servicio según sus propias condiciones.
- **«Cómo llegar»** a una cita abre la app de mapas que tengas, con la dirección que escribiste. Desde ahí se aplica la privacidad de esa app.
- **Compartir** un informe, documento, grabación o copia abre el menú de Android: el destino (correo, WhatsApp, Drive…) lo eliges tú y se aplica su privacidad.
- **Google Play** registra por su cuenta instalaciones, actualizaciones y fallos según sus condiciones. Llevadera no recibe ni recoge esos datos.

## Tus derechos

Tus datos son tuyos y están en tu móvil, así que los controlas directamente:
- **Ver y exportar:** informe PDF y copia de seguridad, cuando quieras.
- **Rectificar:** edita cualquier registro.
- **Borrar:** «Borrar todos los datos» en Ajustes, o desinstala la app.

Como no tenemos tus datos, no podemos consultarlos, entregarlos ni borrarlos por ti. Para cualquier duda sobre esta política: **llevadera@ralcaniz.dev**. También puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).

## Menores

Llevadera está pensada para personas mayores de 18 años.

## Aviso médico

Llevadera no es un producto sanitario: no diagnostica, trata, cura ni previene ninguna enfermedad, y no recomienda tratamientos ni dosis. Consulta siempre a un profesional sanitario. En una urgencia, llama al 112.

## Cambios

Si esta política cambia, se publicará aquí la nueva versión con su fecha.
