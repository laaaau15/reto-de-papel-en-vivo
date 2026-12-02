# Cerebritos en vivo

Juego de retos para grupos: cada ronda es una tarjeta de uno de los 12 tipos de reto (ordenar, clasificar, relacionar, identificar, ¿cuál sobra?, verdadero o falso, mayor o menor, acércate, emojis, letras desordenadas, pistas y memoria relámpago) que sale en el ordenador o la tele, y cada jugador la resuelve desde su móvil con su avatar y su mote.

Web: https://laaaau15.github.io/reto-de-papel-en-vivo/

- `index.html`: el juego completo.
- `tarjetas.json`: la base de datos de tarjetas (669, en 22 categorías). El ordenador no repite tarjetas hasta haberlas jugado todas.

Puntuación: 1 punto por acierto, +2 por pleno, +1 «Rayo» si envías la tarjeta completa en menos de 20 s, rachas de plenos (+1 / +2), «Doble o nada» una vez por partida, la última tarjeta (Gran Reto) vale ×3 y una tarjeta sorpresa vale ×2 con la mitad de tiempo. En partidas de 6 tarjetas o más hay una ronda relámpago: 4 preguntas en 10 segundos que valen el doble.

Modos: todas las categorías, packs (Friki y ocio, Cultura general, Palabras y curiosidades, Familiar) o elegidas a mano; individual o por equipos (2 a 4). Al final, repaso de las tarjetas más falladas y salón de la fama guardado en el ordenador.

Los móviles y la pantalla se sincronizan a través de servidores MQTT públicos y gratuitos; no hace falta instalar nada.
