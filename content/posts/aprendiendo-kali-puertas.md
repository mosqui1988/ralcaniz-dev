---
title: "Aprendiendo Kali: dos puertas abiertas y ni un exploit (root sin romper nada)"
seo_title: "Nmap en Kali: root en Metasploitable sin exploits"
date: 2026-12-18T11:30:00+01:00
description: "Escaneo mi máquina víctima con nmap y entro como root por dos puertas abiertas: un bindshell y un telnet con la clave en el cartel. Sin exploits."
tags: ["linux", "seguridad"]
series: ["Aprendiendo Kali"]
hook: "Entré como root sin exploit y sin romper ninguna clave. Solo llamé a las puertas."
cover:
  image: "/img/portadas/aprendiendo-kali-puertas.webp"
  alt: "Portada: Aprendiendo Kali, dos puertas abiertas"
  hiddenInSingle: true
---

En la lección anterior rompí 6 de 7 contraseñas con John the Ripper. Ahora voy a hacer algo más tonto todavía: **entrar sin romper nada**. Ni exploits, ni diccionarios. Solo llamar a las puertas que ya estaban abiertas.

Todo esto, como siempre, en mi laboratorio aislado y contra una máquina que es mía.

## Primero: qué es un puerto

Una IP es como la dirección de un edificio. Los **puertos** son las puertas numeradas de ese edificio, y detrás de cada una hay un programa esperando visitas:

- **21**: FTP (transferir ficheros)
- **22**: SSH (terminal remota, cifrada)
- **23**: telnet (terminal remota, **sin cifrar**)
- **80**: una web

Hay 65.535 puertas posibles. Auditar un equipo es, en el fondo, esto: **mirar qué puertas están abiertas, qué programa y versión hay detrás de cada una, y comprobar si ese programa tiene fallos conocidos**.

## Escanear con nmap

`nmap` (*Network Mapper*, mapeador de redes) es la herramienta para mirar las puertas:

```bash
nmap -n -sV 10.10.10.20
```

- `nmap`: el programa.
- `-n`: no intentes resolver nombres (DNS). En mi red aislada la versión que uso de nmap se cae con un error si no lo pongo, así que lo uso siempre.
- `-sV`: no te quedes en «la puerta está abierta», **pregunta qué programa y qué versión hay detrás**.
- `10.10.10.20`: la víctima.

En 11 segundos: **23 puertas abiertas**. Un edificio con las puertas de par en par. Me fijo en dos.

## Puerta 1: el puerto 1524, directo a root

Una de las líneas del escaneo era el puerto **1524**. Y no es de ningún servicio normal: es un *bindshell*, que es una terminal que alguien dejó escuchando. Quien llame, entra. Sin usuario y sin clave.

¿Por qué está ahí? En mi víctima la pusieron a propósito, para que se pueda practicar. Pero el truco es real: el 1524 era el puerto de `ingreslock`, un servicio de una base de datos antigua, y desde los años 90 los atacantes lo usan de **puerta trasera** ([ya en 1997 aparece](https://seclists.org/bugtraq/1997/Jan/93) alguien que conecta a ese puerto y recibe una terminal de root). Cuando conseguían entrar en un servidor, dejaban configurado que ese puerto abriera una terminal, para poder volver cuando quisieran sin tener que repetir el ataque. Tan común era que, en 2002, el proyecto Honeynet [contaba el 1524 como puerta trasera en muchísimos ataques distintos](https://seclists.org/incidents/2002/Jun/28) y recomendaba escanearlo para detectar equipos ya comprometidos. Hoy el caso más habitual es parecido: alguien deja una terminal de pruebas abierta «solo un momento» y se olvida, o un equipo ya comprometido lleva una puerta trasera que nadie ha revisado.

Para llamar uso `nc` (*netcat*, algo así como «un `cat` pero por red»):

```bash
nc 10.10.10.20 1524
```

No sale ningún aviso ni prompt, pero está dentro. Pregunto quién soy:

```text
whoami
root
id
uid=0(root) gid=0(root)
uname -a
Linux metasploitable 2.6.24-16-server ... i686 GNU/Linux
```

- `whoami`: *who am I*, quién soy.
- `id`: *identity*, mi identidad. `uid=0` es el número de root.
- `uname -a`: *Unix name*, datos del sistema. Un kernel 2.6.24 de **abril de 2008**: casi 19 años.

Root a la primera, con una sola orden de una línea. `exit` y salgo.

## Puerta 2: telnet, con la clave en el cartel

Ahora el puerto 23. **Telnet** (*teletype network*) es un programa viejísimo para abrir una terminal en otro equipo. Su gran fallo es que **no cifra nada**: usuario, clave y comandos viajan en texto plano, y cualquiera en medio de la red los lee. Por eso hoy se usa SSH.

¿Está descatalogado? No oficialmente: el programa sigue existiendo y algunos lo usan para probar si un puerto responde. Pero **no debería usarse para entrar en un equipo**, y las distribuciones modernas ya no lo traen instalado ni activado de serie. Donde sigue vivo es en equipos viejos o baratos que nadie actualiza: routers, cámaras, impresoras, maquinaria industrial. De hecho, la botnet *Mirai* (2016) [escaneaba internet buscando telnet abierto y probaba una lista corta de 62 claves de fábrica](https://www.cisa.gov/ncas/alerts/TA16-288A). [Llegó a infectar más de 600.000 dispositivos](https://blog.cloudflare.com/inside-mirai-the-infamous-iot-botnet-a-retrospective-analysis), sobre todo cámaras, grabadores de vídeo y routers domésticos.

```bash
telnet 10.10.10.20
```

Y lo primero que enseña la máquina, en el banner de bienvenida, es esto:

```text
Contacting the Metasploitable VM ... login with msfadmin/msfadmin to get started
```

Ponía **la clave en el cartel de la puerta**. Entro con `msfadmin` / `msfadmin`:

```text
msfadmin@metasploitable:~$ id
uid=1000(msfadmin) ... groups=...,admin
```

Esta vez no soy root: soy un usuario normal (`uid=1000`, el prompt acaba en `$`). Pero fíjate en el grupo, `admin`. Miro qué puedo hacer con `sudo`:

```bash
sudo -l
```

- `sudo`: *superuser do*, «ejecuta esto como superusuario».
- `-l`: *list*, enséñame qué tengo permitido.

```text
User msfadmin may run the following commands: (ALL) ALL
```

`(ALL) ALL` significa **«puedes ejecutar cualquier cosa como cualquier usuario»**. Es root con otro nombre. Solo falta pedirlo:

```bash
sudo su -
```

- `su`: *switch user*, cambiar de usuario. Sin nombre, cambia a root.
- `-`: que cargue el entorno completo de root, como si hubiera iniciado sesión.

El prompt pasa de `$` a `#`: **root**. Sin pedirme la clave, porque `sudo` la recuerda un rato: por defecto **15 minutos** desde la última vez que la escribí, [según el manual de sudo](https://man7.org/linux/man-pages/man5/sudoers_timestamp.5.html) (ese tiempo se puede cambiar con `timestamp_timeout`, y mi víctima es de 2008, así que no te aseguro que use el mismo). Es una comodidad: si cada orden con `sudo` pidiera la clave, nadie lo soportaría. El precio es que, en esos 15 minutos, cualquiera que se siente en mi terminal (o que ya esté dentro) tiene los mismos poderes que yo.

## Resumen de las dos puertas

| Puerta | Cómo se entra | Qué falta para ser root |
|---|---|---|
| 1524 (bindshell) | `nc` directo | nada, ya es root |
| 23 (telnet) | `msfadmin/msfadmin`, lo dice el banner | `sudo` sin límites |

Dos formas distintas, mismo final: **root sin un solo exploit**.

¿Y si el banner no regalara la clave? Habría costado un poco más, pero poco. Tres caminos:

- **Probar las claves de fábrica.** `msfadmin/msfadmin` es la combinación por defecto de esta máquina y está en la documentación de Metasploitable. En equipos reales pasa igual: `admin/admin`, `root/root`, `user/user`... y hay listas enteras con las de cada fabricante.
- **Fuerza bruta contra el servicio.** Es lo mismo que hice con John, pero en vivo: una herramienta como `hydra` prueba usuarios y claves contra el telnet hasta que una entra. Con claves como las de la lección anterior, caen en segundos.
- **Escuchar la red.** Como telnet no cifra, si alguien entra mientras yo estoy en medio de la red, veo su usuario y su clave tal cual. No hay nada que romper.

El banner solo me ahorró el trabajo. El fallo de fondo es el mismo: una clave débil detrás de una puerta que no debería estar abierta.

## Cómo se defiende uno de esto

Lo que más me sorprendió es lo poco que hizo falta. Y la defensa es igual de simple:

- **Cierra lo que no uses.** El puerto 1524 no lo usa nadie. Cada puerta abierta es una entrada.
- **SSH en vez de telnet.** Hace lo mismo, pero cifrado.
- **Cambia las claves de fábrica** y no las anuncies en ningún cartel.
- **`sudo` solo a quien lo necesite**, y con permisos concretos, no `(ALL) ALL`.
- **Actualiza.** Un sistema de 2008 tiene todas las puertas de 2008.

Y fíjate en que esto conecta con la lección de las contraseñas: de nada sirve una clave blindada si hay una puerta abierta al lado.

## Lo que viene

En el escaneo salían más puertas que no he tocado: la de r* (512-514), un servidor IRC en el 6667, ProFTPD en el 2121, un Tomcat en el 8180... Material para varias lecciones más.
