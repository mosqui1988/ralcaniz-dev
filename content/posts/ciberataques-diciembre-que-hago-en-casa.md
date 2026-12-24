---
title: "Renfe y GLS han perdido datos esta semana: lo que hago yo en casa para que me pille mejor preparado"
seo_title: "Ciberataques a Renfe y GLS: qué hago yo para protegerme"
date: 2026-12-19T21:00:00+01:00
draft: false
description: "Una ola de ciberataques ha alcanzado a Renfe, GLS y más empresas. No puedo evitar que roben los datos, pero sí que me hagan daño: cinco cosas que hago."
tags: ["seguridad", "linux"]
hook: "Cuando una empresa pierde tus datos, tu contraseña ya no es solo tuya. Lo que cambia si no la repites."
cover:
  image: "/img/portadas/ciberataques-diciembre-que-hago-en-casa.webp"
  alt: "Portada de periódico de edición especial con el titular «Diciembre negro», los nombres de tres empresas tachados con barras negras y un gran sello azul de «Aprobado, ciberdefensa, Anthropic, Cyber Verification Program, Defense Access»"
  hiddenInSingle: true
---

## Qué ha pasado (lo que sé y lo que no)

Esta semana ha salido una oleada de ciberataques a empresas españolas. Según la prensa, Renfe detectó un acceso no autorizado a su división de viajeros (correos, teléfonos, números de tarjeta Más Renfe y contraseñas), y GLS avisa de que se han extraído datos de proveedores y destinatarios de paquetes. También se habla de otras empresas y organismos.

Lo que **no** sé, y no voy a inventar: cuántas personas están afectadas, ni cómo entraron. Las investigaciones siguen abiertas. Y aunque se hable mucho de la inteligencia artificial, ninguna de las noticias que he leído dice que estos ataques concretos la usaran. Lo que sí dicen los expertos es que, con los datos robados, vendrán intentos de engaño más creíbles.

Esa es la parte que me interesa, porque es la que **sí** me toca a mí.

## El problema real: los datos robados se usan después

Yo no puedo evitar que a Renfe le roben la lista de clientes. Lo que puede pasar después es esto:

1. Te llega un correo o un SMS «de GLS» o «de Renfe», con tu nombre y datos reales, para que parezca de verdad.
2. Alguien prueba tu correo y tu contraseña robadas en otros sitios (banco, correo, redes), por si las repites.

Las dos cosas se pueden cortar desde casa. Esto es lo que hago yo.

## Cinco cosas que hago (y que puedes copiar)

**1. Una contraseña distinta para cada sitio.** Si la de Renfe se filtra y no la uso en ningún otro lado, el daño se queda en Renfe. Por eso me monté mi propio gestor: [lo conté aquí](/posts/post-vaultwarden-tailscale/). No hace falta montar nada: vale cualquier gestor de contraseñas.

**2. Passkeys donde se pueda.** Una passkey no se puede robar de una base de datos ni escribir en una web falsa, porque no es un texto que tú sepas. Mi cuenta de Google ya entra con ella.

**3. Doble factor en lo importante** (correo, banco, la cuenta del gestor). Si alguien tiene mi clave pero no mi móvil, no entra.

**4. No pulsar enlaces de un mensaje «de paquetería» o «de tren».** Si de verdad espero un paquete, entro yo a la web o a la app escribiendo la dirección. GLS mismo recuerda que nunca pide contraseñas ni códigos de verificación por mensaje.

**5. Probar que mis copias funcionan.** No es contra este ataque en concreto, pero es lo que decide si un problema es una tarde mala o un desastre. Hice [un simulacro de catástrofe](/posts/simulacro-catastrofe-contrasenas/) para comprobarlo.

## Lo que me ha enseñado mirar mi propia casa

Hace unas semanas [audité mi propio servidor](/posts/auditoria-mi-servidor-casa/) como si fuera ajeno. No fue por un ataque: fue por mirar con método. Estoy aprendiendo seguridad ofensiva y defensiva en un laboratorio aislado, sin tocar nada que no sea mío, y lo voy dejando por escrito en la serie [Aprendiendo Kali](/series/aprendiendo-kali/).

Esa forma de estudiar me ha servido de algo más: Anthropic me ha aprobado en su Cyber Verification Program (acceso defensivo). No es un título ni un permiso para atacar a nadie: es un acceso individual, solo para mis propios sistemas, con condiciones que he firmado y que cumplo. Me deja usar Claude para trabajo defensivo (analizar vulnerabilidades, detectar y responder a incidentes) sin que se corte cada vez que la conversación suena a seguridad.

Después de esta semana lo tengo más claro: la seguridad no es cosa de grandes empresas. Es una lista corta de costumbres, y casi todas cuestan cinco minutos.

## Si has sido cliente de Renfe o GLS

- Cambia la contraseña de esa cuenta, y de **cualquier otra donde usaras la misma**.
- Desconfía los próximos días de mensajes que mencionen un envío o un billete.
- Si tienes dudas, entra tú a la web oficial. No uses el enlace del mensaje.
