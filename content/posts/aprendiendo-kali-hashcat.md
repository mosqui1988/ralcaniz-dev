---
title: "Aprendiendo Kali: probé hashcat, «el más rápido», y John le ganó"
seo_title: "Hashcat en Kali Linux: cómo se usa y por qué perdió con John"
date: 2026-12-18T18:00:00+01:00
draft: false
description: "Vuelvo a atacar las claves de la lección anterior con hashcat en Kali Linux: cómo se usa, qué significa cada parámetro y por qué en una VM no ganó a John."
tags: ["linux", "seguridad"]
series: ["Aprendiendo Kali"]
hook: "hashcat tiene fama de ser el más rápido. En mi máquina virtual, John le ganó."
cover:
  image: "/img/portadas/aprendiendo-kali-hashcat.webp"
  alt: "Cartel de combate: john contra hashcat. John acaba el diccionario en 2 min 50 s; hashcat llega al 13 % y se acaba el tiempo"
  hiddenInSingle: true
---

## Qué vamos a hacer hoy (sin rodeos)

Voy a **romper contraseñas**, las de mi propia máquina víctima, que es de mi laboratorio y está aislada de internet. Son las mismas siete claves de la lección anterior, pero con otro programa, **hashcat**, para comparar con **John the Ripper** (`john`), el que usé entonces: un programa que prueba contraseñas una detrás de otra hasta dar con la correcta.

Cada paso lleva el comando, qué significa cada trozo y **dónde se mira para no depender de que alguien te lo cuente**. Eso me preocupa: copiando comandos no siento que aprenda, así que esta vez insisto en cómo descubrirlos. Lo que se aplica a cualquier programa está en una [página aparte](/hacking-etico/aprender-un-programa/).

## Qué es una contraseña «cifrada» (repaso rápido)

Linux no guarda tu contraseña: guarda su *huella*, que se llama **hash**. Piensa en una trituradora de papel: la misma contraseña da siempre el mismo código, pero del código no se vuelve atrás. Para «romper» una clave no se deshace nada: se prueban palabras, se pasan por la misma trituradora y se espera a que un código coincida con el guardado.

Hashcat y John hacen exactamente eso. La diferencia es de dónde sacan la fuerza.

## Por qué hashcat tiene fama de ser tan rápido

Hashcat está pensado para **tarjetas gráficas** (GPU). Una CPU, el cerebro normal del ordenador, tiene pocos núcleos muy listos (mi portátil tiene 8 y a la máquina virtual le di 4). Una GPU tiene **miles de núcleos pequeños y tontos**, y probar contraseñas es justo un trabajo tonto y repetido: ideal para ellos.

Y cuanto más cara es la tarjeta, más núcleos y más velocidad. Una tope de gama como la RTX 4090 [alcanza unos 60 millones de intentos por segundo](https://hashcat.net/forum/post-63595.html) con este mismo tipo de clave (md5crypt). Mi máquina virtual hizo unos 46.000. No tengo cifras fiables de una gama media o baja, pero en mi torre tengo una RTX 4070 Ti, una gama alta, y la mediré yo mismo.

{{< captura src="/img/blog/aprendiendo-kali-hashcat/velocidad.svg" alt="Intentos por segundo: la máquina virtual 46.000, la RTX 4090 unos 60 millones, la 4070 Ti de mi torre por medir" >}}

Mi Kali vive en una máquina virtual y **no ve la tarjeta gráfica** del portátil: solo tiene 4 núcleos de CPU. Probar hashcat en casa, sin máquinas virtuales, con una GPU de verdad, queda para otro día.

## Paso 0: comprobar que tengo el material

Necesito dos ficheros, que preparé en la lección anterior:

- **`shadow.txt`**: las 7 contraseñas cifradas (los hashes) de la víctima, con el nombre de cada cuenta delante.
- **`rockyou.txt`**: un diccionario con 14 millones de contraseñas reales que alguien filtró en una web en 2009. Es la lista clásica para practicar.

```bash
ls -l ~/shadow.txt ~/rockyou.txt && hashcat --version
```

Leído en humano: «enséñame la ficha de `shadow.txt` y de `rockyou.txt` y, si existen los dos, dime qué versión de hashcat tengo».

- `ls -l` enseña la «ficha» de un fichero (permisos, dueño, tamaño, fecha). Vale para ficheros y para carpetas.
- `&&` significa «si lo anterior fue bien, haz lo siguiente». Lo siguiente, `hashcat --version`, enseña qué versión de hashcat hay instalada. Si el programa no estuviera, daría error.

## Paso 1: medir la velocidad

```bash
hashcat -b -m 500
```

- `-b` es *benchmark*: una prueba de velocidad. No ataca nada.
- `-m` es el *modo*: **qué tipo de hash vamos a atacar**. Cada tipo se calcula de una forma distinta y hashcat necesita saber cuál. Cada tipo tiene un número. Algunos ejemplos reales:

| `-m` | Tipo | Dónde lo encuentras |
|---|---|---|
| `0` | MD5 | webs antiguas |
| `100` | SHA1 | webs antiguas |
| `500` | md5crypt (`$1$`) | Linux muy viejo, como mi víctima |
| `1000` | NTLM | contraseñas de Windows |
| `1800` | sha512crypt (`$6$`) | Linux de hace años |
| `3200` | bcrypt | webs y apps modernas |

No hace falta aprendérselos: se buscan con `hashcat --help | grep -i md5crypt`. Cuanto más moderno es el tipo, más lento es de probar, a propósito (lo explico al final).

Resultado: unos **46.000 intentos por segundo**. ¿Es mucho? Para una persona, muchísimo. Para esto, **muy poco**: lo normal en una tarjeta gráfica buena son millones.

## Paso 2: atacar con una lista corta

```bash
hashcat -m 500 -a 0 --username ~/shadow.txt /usr/share/wordlists/metasploit/unix_passwords.txt
```

- `-m 500`: el tipo de hash (md5crypt).
- `-a` es el *modo de ataque*, **cómo se generan las palabras que se prueban**. El `0` es el «diccionario»: probar las palabras de una lista, tal cual. Hay más:

| `-a` | Nombre | Qué hace |
|---|---|---|
| `0` | Diccionario | prueba las palabras de la lista |
| `1` | Combinación | junta palabras de dos listas (`sol` + `luna`) |
| `3` | Máscara (fuerza bruta) | prueba todas las combinaciones de un patrón, p. ej. cuatro cifras |
| `6` y `7` | Híbridos | una palabra de lista más un patrón (`perro` + dos cifras) |

  Para verlos en el propio programa: `hashcat --help | grep -A8 "Attack Modes"`. El `-A8` de `grep` significa «enséñame también las 8 líneas siguientes».
- `--username`: cada línea de `shadow.txt` tiene este aspecto (los datos aquí son inventados):

  ```text
  sys:$1$AbCdEfGh$xxxxxxxxxxxxxxxxxxxxxx:19000:0:99999:7:::
  ```

  Delante va el nombre de la cuenta (`sys`), luego el hash y luego otros datos. Sin `--username`, hashcat podría tomar la línea entera por el hash y no entender nada. Con `--username` le avisas: «el primer trozo es el nombre, lo anotas, y el hash es lo que viene después».

  Los dos puntos (`:`) son **la separación entre trozos**: hashcat los lee y los usa para saber dónde acaba el nombre y dónde empieza el hash. No forman parte de ninguno de los dos.
- Después van el fichero de hashes y el diccionario.

En 7 segundos cayeron **dos de las siete contraseñas**: `batman` y `123456789`.

hashcat anota lo que consigue en un cuaderno propio llamado *potfile* (`~/.local/share/hashcat/hashcat.potfile`), para no repetir trabajo. En el cuaderno solo hay hashes y claves, sin nombres de cuenta. Para ver de quién es cada una se le pide que lo enseñe, emparejado con `shadow.txt`:

```bash
hashcat -m 500 --username --show ~/shadow.txt
```

- `--show`: «no pruebes nada, enséñame lo que ya tienes en el cuaderno».
- Resultado: `sys` → `batman` y `klog` → `123456789`.

## Paso 3: el diccionario grande

```bash
hashcat -m 500 -a 0 -O --username --runtime=180 ~/shadow.txt ~/rockyou.txt
```

Leído de izquierda a derecha como una frase: «**hashcat**, tipo **md5crypt** (`-m 500`), en modo **diccionario** (`-a 0`), en versión **optimizada** (`-O`), sabiendo que cada línea empieza por el **nombre de usuario** (`--username`), **parando a los 180 segundos** (`--runtime=180`), con las claves de `shadow.txt` y las palabras de `rockyou.txt`».

Las opciones nuevas:

- `-O`: modo optimizado. Va unas 5 veces más rápido porque usa atajos que solo valen con contraseñas de **15 caracteres como máximo**. Compensa para practicar.
- `--runtime=180`: «para a los 180 segundos». Sin esto hashcat seguiría hasta acabar, unos 22 minutos.

¿Y de dónde saco yo opciones como `-O` o `--runtime`? **No me las sé.** Salen de `hashcat --help | less` (el texto completo) o de `hashcat --help | grep -i runtime` (solo esa). Y la pista también la dio el propio programa. Al acabar el segundo ataque, entre tanto texto, hashcat escribió esto (es lo que se llama un **aviso**: un mensaje que no es un error, pero que te sugiere algo):

```text
ATTENTION! Pure (unoptimized) backend kernels selected.
If you want to switch to optimized kernels, append -O to your commandline.
```

En cristiano: «estoy yendo despacio; si quieres ir más rápido, añade `-O`». Merece la pena leer lo que escupe un programa antes de ejecutarlo todo de golpe.

Cayó **una más**: `service`. Y hashcat solo llegó al **13 %** del diccionario en esos 3 minutos. John había recorrido **todo** rockyou en 2 min 50 s.

## Por qué ganó John

**hashcat sin GPU y dentro de una máquina virtual es mal corredor de CPU.** Su especialidad son las tarjetas gráficas, y mi máquina virtual no tiene. John está muy afinado para la CPU. Es como comparar un coche de Fórmula 1 y un coche normal en un camino de tierra: el de Fórmula 1 es mejor, pero ahí no lo puede demostrar.

## Dos cosas que explican los números

Mientras hashcat trabajaba aparecían cifras raras, como «100 millones de intentos» para un diccionario de 14 millones de palabras. Viene de dos detalles del tipo de clave que atacamos (`md5crypt`).

### 1. La sal

**El problema sin sal.** Recuerda la trituradora: la misma clave da siempre el mismo código. Si 1.000 personas usan `123456`, las 1.000 tendrían exactamente el mismo código guardado. Quien se lleve el fichero ve 1.000 códigos iguales y piensa: «si rompo uno, rompo los 1.000». Y puede llevar ya preparada una tabla con los códigos de las claves más típicas, y solo mirar si coinciden.

**La sal.** Para evitarlo, antes de triturar, el sistema **añade a tu clave unas letras al azar**, distintas para cada cuenta. Esas letras son la **sal** (en inglés *salt*, la sal que se echa a la comida: no son siglas). Se guardan junto al hash, a la vista; no es un secreto.

{{< captura src="/img/blog/aprendiendo-kali-hashcat/sal.svg" alt="Sin sal, Ana y Luis con la clave 123456 tienen el mismo código. Con sal, sus códigos son distintos" >}}

Para comprobar tu clave al entrar, el sistema coge tu sal, se la añade a lo que has escrito, tritura y compara.

**En nuestro caso**, `shadow.txt` tiene 7 cuentas, cada una con su sal. Para probar `batman` hay que hacer el cálculo **siete veces**, una con la sal de cada cuenta. 14 millones de palabras × 7 cuentas = unos **100 millones de intentos**. Esa era la cifra rara de la pantalla de hashcat.

Así se ve la sal dentro de un hash real de este tipo, con tres trozos separados por `$`:

{{< captura src="/img/blog/aprendiendo-kali-hashcat/anatomia-hash.svg" alt="Un hash md5crypt tiene tres partes: el tipo de cálculo, la sal y el hash" >}}

### 2. Es lento a propósito

`md5crypt` repite el cálculo 1000 veces. Imagina una cerradura que tarda un segundo en abrirse. Tú la abres una vez al día y ni lo notas, pero un ladrón con un millón de llaves tarda días. Con las contraseñas pasa igual: entrar tú es un cálculo, atacar son millones. Esa lentitud es una defensa.

## Lo que aprendí hoy

1. En una máquina virtual sin GPU, **John fue más rápido**; hashcat es para tarjetas gráficas y se vería en otra máquina.
2. Casi todo lo que he usado se puede descubrir con `--help`, `grep` y `less`. Lo importante no es acordarse de los números, sino saber dónde buscarlos.

Más adelante, cuando pueda: probar hashcat en mi ordenador de casa, sin máquinas virtuales, con una GPU de verdad.
