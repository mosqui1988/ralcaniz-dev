---
title: "Cómo aprender un programa de terminal"
date: 2026-12-18T18:00:00+01:00
draft: false
description: "Cómo averiguar qué hace un comando y cada uno de sus parámetros sin depender de que alguien te lo explique."
url: "/hacking-etico/aprender-un-programa/"
---

Casi todos los programas de terminal te cuentan cómo usarlos. Hay que saber dónde preguntar. Esta página explica cuatro herramientas, de la más útil a la menos, y cada comando nuevo lleva su explicación en el momento en que aparece.

## Leer un comando como una frase

Un comando tiene tres partes: el **programa**, sus **opciones** (empiezan por `-`) y **con qué trabaja** (un fichero, una dirección...).

Ejemplo: `hashcat -m 500 --show shadow.txt`

- `hashcat`: el programa.
- `-m 500`: opción que indica el tipo de contraseña cifrada (el 500 es una clase concreta).
- `--show`: opción que significa «no pruebes nada, enséñame lo que ya has conseguido». «Conseguido» son las contraseñas que hashcat ya ha descubierto en ataques anteriores.
- `shadow.txt`: el fichero con las claves cifradas sobre el que se trabaja.

Leído en voz alta: «hashcat, tipo 500, enséñame las contraseñas ya descubiertas del fichero shadow.txt».

## 1. `--help`: la chuleta del propio programa

La mayoría de programas, si les añades `--help`, imprimen una lista de sus opciones y qué hace cada una:

```bash
hashcat --help
```

Sale **un texto larguísimo** (cientos de líneas) y solo ves el final. Para leerlo cómodo hay que usar un paginador.

### Leerlo página a página con `less`

`less` es un programa que muestra un texto largo **pantalla a pantalla**, como un libro, en vez de echarlo todo de golpe. Para enviarle el texto de `hashcat --help` se usa la **tubería** `|`:

```bash
hashcat --help | less
```

- `hashcat --help` produce el texto.
- `|` se lee «y lo que salga, pásaselo a...». Es como una tubería de verdad: lo que sale de un programa entra en el siguiente.
- `less` lo recibe y lo enseña por pantallas.

Dentro de `less` te mueves con el teclado:

| Tecla | Qué hace |
|---|---|
| Barra espaciadora | página siguiente |
| `b` | página anterior |
| `/` y luego una palabra y Enter | buscar esa palabra (con `n` saltas a la siguiente coincidencia) |
| `q` | salir |

Si te pierdes, `q` siempre te saca.

### Buscar solo lo que necesitas con `grep`

A veces no quieres leer todo, solo una línea. `grep` es un programa que **filtra**: de un texto largo, solo enseña las líneas que contienen cierta palabra.

```bash
hashcat --help | grep username
```

- Primero sale el texto de ayuda, la tubería lo pasa a `grep`, y `grep` solo enseña las líneas con la palabra `username`.

Un detalle: `grep` distingue mayúsculas de minúsculas, así que `username` no encontraría `Username`. Para que no distinga se le añade la opción **`-i`** (*ignore case*, «ignora mayúsculas»):

```bash
hashcat --help | grep -i username
```

`-i` es una opción de `grep`, no de hashcat: cada programa tiene las suyas. Y cómo saber las de `grep`: con `grep --help`, el mismo truco otra vez.

## 2. `man`: el manual completo

`--help` es un resumen. `man` (de *manual*) es el libro entero de un programa:

```bash
man john
```

Se maneja igual que `less` (de hecho usa `less` por dentro): espacio avanza, `/palabra` busca, `q` sale. Si un programa no tiene manual, saldrá un error y entonces te quedas con `--help`.

## 3. Buscar un valor concreto

Hay números que parecen mágicos y no lo son. El `500` de `-m` está en la tabla de tipos de hashcat, y lo encuentras así:

```bash
hashcat --help | grep -i md5crypt
```

Verás la línea con el `500` y su nombre. Si algún día tienes un hash de otro tipo, buscas su nombre y sale su número.

## 4. Fuera del terminal

[explainshell.com](https://explainshell.com): pegas un comando entero y te explica cada trozo. Sirve sobre todo para los comandos largos que encuentres por internet.
