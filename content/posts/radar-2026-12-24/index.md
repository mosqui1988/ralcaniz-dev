---
title: "Radar de seguridad: semana del 24 de diciembre de 2026"
date: 2026-12-24T02:04:45+01:00
draft: true  # BORRADOR AUTOMÁTICO: se revisa con Rubén y solo se publica con su «sí».
tags: ["seguridad", "radar"]
series: ["Radar de seguridad"]
description: "Antes de Navidad, toca actualizar: iPhone, navegador y los aparatos de la oficina"
hook: "Antes de Navidad, toca actualizar: iPhone, navegador y los aparatos de la oficina"
# cover: falta (se hace en la revisión: esquema explicativo en negro y naranja)
---

<!--
PARA REVISAR CON RUBÉN (esto no se publica, pero bórralo antes de publicar):
Idea de imagen: Dos iPhones lado a lado: el de la izquierda, sin actualizar, con un anuncio trampa y un archivo malicioso entrando por una puerta abierta; el de la derecha, actualizado, con la puerta cerrada con candado. Debajo, la ruta Ajustes > General > Actualización de software en tres pasos.
Dudas / términos a explicar:
- Actualiza tu iPhone ya: hay fallos que se están aprovechando: Los resúmenes no dicen el número exacto de la versión de iOS que lo arregla: comprobarlo en la web de Apple.
- Actualiza tu iPhone ya: hay fallos que se están aprovechando: El aviso de INCIBE sobre Instagram (1) y el fallo de las copias de seguridad (47, 82) son hechos distintos: valorar si contarlos juntos o por separado.
- Actualiza tu iPhone ya: hay fallos que se están aprovechando: No se dice qué pasa con iPhones antiguos que ya no reciben iOS nuevos.
- Actualiza tu iPhone ya: hay fallos que se están aprovechando: Los fallos de 96 y 97 también afectan a macOS, watchOS y tvOS; no hay versiones.
- Chrome, Edge y Opera tienen un fallo que ya se está usando: El aviso no da la versión de Chrome ni de Edge que lo corrige: comprobarlo en los blogs oficiales de Google y Microsoft.
- Chrome, Edge y Opera tienen un fallo que ya se está usando: Falta el número de fallo (CVE) en el resumen.
- Chrome, Edge y Opera tienen un fallo que ya se está usando: Explicar qué es Chromium si se quiere detallar.
- ¿Te han avisado de que tus datos se han filtrado? Ojo con quién te escribe: El resumen de INCIBE está cortado: revisar el aviso completo para ver sus consejos exactos y si menciona entidades concretas.
- ¿Te han avisado de que tus datos se han filtrado? Ojo con quién te escribe: No se dice a qué ataques recientes se refiere.
- Cortafuegos Zyxel: un fallo deja entrar como administrador sin contraseña: El aviso no da versiones afectadas ni la versión de firmware que lo arregla: consultarlo en la web de Zyxel.
- Cortafuegos Zyxel: un fallo deja entrar como administrador sin contraseña: Falta el número CVE.
- Cortafuegos Zyxel: un fallo deja entrar como administrador sin contraseña: No se sabe si es un fallo nuevo o uno antiguo que se sigue explotando.
- NAS de Synology: actualiza el paquete PHP: El resumen está cortado: confirmar qué otros paquetes afectan (aparece «Hype…», quizá Hyper Backup).
- NAS de Synology: actualiza el paquete PHP: No se indica la gravedad de los fallos ni si se están explotando.
- NAS de Synology: actualiza el paquete PHP: Para DSM Enterprise la versión corregida es otra (8.2.37-0136).
Descartadas por no estar contrastadas: ninguna
-->

Llegan las fiestas y los ciberdelincuentes no se van de vacaciones. Esta semana hay fallos que ya se están usando en ataques reales contra el iPhone y contra navegadores como Chrome o Edge, y también avisos importantes para los cortafuegos y los NAS de muchas pymes. La buena noticia es que casi todo se arregla igual: actualizando.

## Actualiza tu iPhone ya: hay fallos que se están aprovechando

Apple sacó el lunes 22 una actualización de iOS y iPadOS para tapar un fallo que, según la propia Apple, puede haberse usado en ataques muy dirigidos. El problema está en las copias de seguridad del iPhone: un archivo preparado con mala idea podría colar órdenes en el teléfono. La agencia de ciberseguridad de EE. UU. (CISA) lo ha añadido a su lista de fallos que ya se están explotando, junto a otros dos de Apple de la semana pasada.

**Qué significa para ti:** Un iPhone sin actualizar es una puerta abierta. Además, INCIBE avisa de una estafa con anuncios falsos en Instagram que puede infectar iPhones con iOS entre la 18.4 y la 18.7 si no se han puesto los parches.

**Qué hacer:**

- Ve a Ajustes > General > Actualización de software e instala lo que salga.
- Activa las actualizaciones automáticas en esa misma pantalla.
- Actualiza también el iPad, el Mac y el Apple Watch si los tienes.
- Desconfía de anuncios en Instagram que prometen chollos o inversiones fáciles.

<small>Fuentes: [The Hacker News](https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html) · [CISA · fallos explotados (KEV)](https://nvd.nist.gov/vuln/detail/CVE-2026-145459) · [CISA · fallos explotados (KEV)](https://nvd.nist.gov/vuln/detail/CVE-2022-32793) · [CISA · fallos explotados (KEV)](https://nvd.nist.gov/vuln/detail/CVE-2022-26771) · [INCIBE · Ciudadanía](https://www.incibe.es/ciudadania/avisos/un-anuncio-malicioso-en-instagram-puede-comprometer-un-iphone-sin-actualizar)</small>

## Chrome, Edge y Opera tienen un fallo que ya se está usando

CISA ha metido en su lista de fallos explotados uno del motor que comparten Chrome, Edge, Opera y otros navegadores (Chromium). Permite a un atacante que ya ha conseguido un primer paso saltarse la «caja de arena» (la zona aislada donde el navegador encierra las páginas web para que no toquen el resto del ordenador).

**Qué significa para ti:** Si usas casi cualquier navegador que no sea Firefox o Safari, te afecta. Al estar ya en uso por atacantes, conviene no esperar.

**Qué hacer:**

- En Chrome: menú de los tres puntos > Ayuda > Información de Google Chrome, deja que se actualice y pulsa «Reiniciar».
- En Edge: menú > Ayuda y comentarios > Acerca de Microsoft Edge, y reinicia.
- Cierra del todo el navegador de vez en cuando: muchas actualizaciones no se aplican hasta que lo reinicias.

<small>Fuentes: [CISA · fallos explotados (KEV)](https://nvd.nist.gov/vuln/detail/CVE-2024-3157)</small>

## ¿Te han avisado de que tus datos se han filtrado? Ojo con quién te escribe

Tras varios ciberataques recientes a empresas y organismos públicos, INCIBE ha publicado consejos para quien reciba un mensaje sobre una supuesta filtración. Es especialmente importante si usas los servicios de la empresa afectada o si ella misma te ha avisado de que tus datos han quedado expuestos.

**Qué significa para ti:** Los estafadores aprovechan estas noticias para escribirte haciéndose pasar por tu banco, tu compañía o la propia empresa atacada, y así sacarte claves o dinero.

**Qué hacer:**

- No pulses enlaces ni llames a números que vengan en el mensaje: entra tú en la web o la app oficial.
- Si usabas la misma contraseña en otros sitios, cámbiala en todos.
- Activa la verificación en dos pasos (un código extra además de la contraseña) donde puedas.
- Revisa los movimientos del banco estos días.

<small>Fuentes: [INCIBE · Ciudadanía](https://www.incibe.es/ciudadania/avisos/recomendaciones-de-ciberseguridad-ante-ciberincidentes)</small>

## Cortafuegos Zyxel: un fallo deja entrar como administrador sin contraseña

CISA avisa de que se está explotando un fallo en varios cortafuegos de Zyxel (aparatos que protegen la red de la oficina): series USG/ZyWALL, USG FLEX, ATP, VPN y NSG. Un atacante desde internet podría saltarse el inicio de sesión del panel web y tomar el control del aparato.

**Qué significa para ti:** Zyxel es muy común en pymes y gestorías. Si el atacante controla el cortafuegos, controla la puerta de entrada de toda tu red.

**Qué hacer:**

- Mira la marca y el modelo del aparato de seguridad de tu oficina o pregunta a quien os lleva la informática.
- Si es uno de esos modelos, actualiza su firmware (el programa interno del aparato).
- Asegúrate de que el panel de administración no se puede abrir desde internet, solo desde dentro de la oficina.
- Revisa que no haya usuarios administradores que no conozcas.

<small>Fuentes: [CISA · fallos explotados (KEV)](https://nvd.nist.gov/vuln/detail/CVE-2022-0342)</small>

## NAS de Synology: actualiza el paquete PHP

INCIBE avisa de varios fallos en el paquete PHP de los NAS de Synology (los discos en red donde muchas oficinas guardan archivos y copias). Afecta a PHP 8.2 en DSM 7.2 o posterior por debajo de la versión 8.2.37-0173, a PHP 8.3 por debajo de la 8.3.38-0053 y a PHP 8.4 por debajo de la 8.4.29-0053. El aviso también menciona otros paquetes, como Glacier Backup.

**Qué significa para ti:** Si tu NAS tiene PHP instalado (a veces lo instala otro paquete sin que te enteres), conviene actualizar. No se dice que ya se esté explotando, pero es fácil de arreglar.

**Qué hacer:**

- Entra en el NAS y abre el Centro de paquetes.
- Pulsa «Actualizar todo» o actualiza PHP y los paquetes de copias de seguridad.
- No dejes el NAS accesible desde internet si no hace falta.

<small>Fuentes: [INCIBE-CERT](https://www.incibe.es/incibe-cert/alerta-temprana/avisos/multiples-vulnerabilidades-en-el-paquete-php-de-synology)</small>

---

*Cada semana reviso los avisos de INCIBE, CISA y medios especializados, y te cuento en cristiano lo que te afecta. ¿Dudas con algo de esto? [Escríbeme](mailto:ruben@ralcaniz.dev).*
