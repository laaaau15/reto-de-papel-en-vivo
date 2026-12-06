# Cerebritos en vivo

Juego de retos para grupos: cada ronda es una tarjeta de uno de los 14 tipos de reto (ordenar, clasificar, relacionar, identificar, ¿cuál sobra?, verdadero o falso, mayor o menor, acércate, emojis, letras desordenadas, pistas, trivial, adivina la canción y adivina la escena) que sale en el ordenador o la tele, y cada jugador la resuelve desde su móvil con su avatar y su mote.

Web: https://laaaau15.github.io/reto-de-papel-en-vivo/

- `index.html`: el juego completo.
- `tarjetas.json`: la base de datos de tarjetas (4079, en 39 categorías, con Matemáticas), cada una con un nivel de dificultad: Familiar, Normal o Experto. El ordenador no repite tarjetas hasta haberlas jugado todas.

Puntuación: 1 punto por acierto, +2 por pleno, +1 «Rayo» si envías la tarjeta completa en el primer tercio del tiempo (5 s en las de una sola pregunta) y aciertas algo. Ordenar puntúa cada pareja seguida bien ordenada y en Acércate la opción de al lado vale medio punto, rachas de plenos (+1 / +2), «Doble o nada» una vez por partida, la última tarjeta (Gran Reto) vale ×3 y una tarjeta sorpresa (el Gran Reto, la sorpresa y el duelo caen siempre en tarjetas largas) vale ×2 con la mitad de tiempo. En partidas de 6 tarjetas o más hay una ronda relámpago: 4 preguntas rápidas que valen el doble.

Trucos (una vez por partida cada uno): 💡 Pista, ⏭️ Saltar y 👥 Comodín del público. Además: duelo entre el primero y el último (el que más acierte roba 3 puntos), apuesta final en el Gran Reto y penaltis si hay empate al final.

Prueba «La palabra más larga» (como en Cifras y letras): salen 9 letras y cada uno forma en el móvil la palabra más larga que pueda; el ordenador la comprueba con un diccionario (`palabras.txt`). Vale letras − 2, +3 la más larga de la sala y +2 si llega a la palabra escondida.

Modos: todas las categorías, packs (Friki y ocio, Cultura general, Palabras y curiosidades…) o elegidas a mano; individual o por equipos (2 a 4); modo normal o supervivencia (3 vidas, gana el último en pie). Al final, repaso de las tarjetas más falladas y salón de la fama guardado en el ordenador.

Estilo concurso de televisión: presentación de concursantes, rótulo inferior con comentarios automáticos, focos, confeti, música de tensión y efectos de plató generados en el navegador (Sin sonido / Solo efectos TV / Show TV completo), redoble antes del podio, más de 90 avatares con color de fondo y reacciones en vivo desde el móvil (👏 😂 😱 🔥 🍅) que aparecen flotando en la tele.

Pruebas especiales (una por cada 5 tarjetas, se pueden apagar en «Personalizar → Pruebas»): «La palabra más larga», «Cifras» (llegar a un número con cuentas), «Pulsador» (solo puntúa el primero que acierta: +5, fallo −1), «¿Quién de nosotros…?» (votar como la mayoría: +3) y «Dibuja y adivina» (uno dibuja en el móvil, la tele lo enseña en directo y los demás lo adivinan). Modo velocidad opcional: hasta +4 por contestar rápido en lugar del Rayo.

Ayudas: la primera vez que sale cada tipo de tarjeta (y la sorpresa, el relámpago, el duelo, el Gran Reto y los penaltis) la tele explica cómo se juega con un ejemplo; el móvil enseña las tarjetas largas de una en una y avisa de quién falta por contestar. Menú del presentador (⚙️ o tecla M): pausa (P), pantalla completa (F), cambiar la tarjeta, dar o quitar puntos, cambiar motes, expulsar y dar un 50 % más de tiempo a quien lo necesite. Opciones de texto grande y menos movimiento.

Jugar a distancia: desde la sala de espera se puede invitar a alguien que está lejos (enlace directo o WhatsApp). Funciona desde cualquier red, en móvil u ordenador; quien juega a distancia ve en su pantalla las escenas, la música y la clasificación.

Mando: al empezar se elige quién pasa de pantalla (el ordenador, un jugador desde su móvil o un móvil que solo hace de mando).

Los móviles y la pantalla se sincronizan a través de un servidor MQTT propio (EMQX) con las salas cifradas, y uno público de reserva; no hace falta instalar nada. Las fuentes (Baloo 2 y Nunito, licencia OFL) se sirven desde la propia web.

## Créditos

- Siluetas de animales y monumentos: [game-icons.net](https://game-icons.net) (CC BY 3.0), más algunos dibujos propios.
- Logos: [Simple Icons](https://simpleicons.org) (CC0). Las marcas pertenecen a sus dueños.
- Avatares de comida, robots y monstruos: dibujos vectoriales propios.
- Canciones: fragmentos de 30 s de Deezer o iTunes. Escenas: imágenes de TMDB (this product uses the TMDB API but is not endorsed or certified by TMDB).
- Mapas: Natural Earth vía world-atlas y es-atlas. Banderas: flag-icons (MIT).
