/**
 * Spanish version of `../en/about.ts`. The `# Intro` heading is structural
 * (it is never shown), so it stays in English. The section titles are
 * mapped to their layouts in `src/components/About/Sections.tsx`.
 */

import profile from '@/data/profile.json';
import { AUTHOR_NAME } from '@/lib/utils';

import type { AboutText } from '../en/about';

export const about: AboutText = {
  title: 'Sobre mí',
  description: `Conoce a ${AUTHOR_NAME}: ${profile.role_01}, ${profile.role_02} y ${profile.role_03} en Madrid, España.`,
};

export const aboutMarkdown = `
# Intro

Desde el principio de mi carrera (2012) he pasado por varios ámbitos ligados a la industria: empecé como desarrollador indie (con más ganas que conocimientos); me formé en diseño de videojuegos; entré en la industria y trabajé como profesional durante 4 años; volví a la misma universidad que me vio convertirme en profesional y enseñé diseño de videojuegos durante 3 años, sin perder el contacto con equipos de desarrollo; y después regresé a la industria para seguir creciendo durante casi 6 años.

En esos casi 6 años volqué mis esfuerzos en una start-up que me dio la oportunidad de desempeñar un doble papel, como Producer y como Game Designer. Durante ese tiempo pude crear un entorno de trabajo en el que las personas importaban, la creatividad iba por delante y la sostenibilidad era primordial, mientras la industria encajaba la pandemia y la crisis económica posterior. En esos años ayudé a desarrollar 3 juegos, varios pitches y un contexto creativo que dio lugar a uno de los estudios más estables que he conocido, incluso mientras crecía de 6 personas en 2020 a 31 en 2025.

Desde diciembre de 2025 trabajo como freelance, de Game & Level Design Consultant, en un juego de acción 3D sin anunciar (bajo NDA), y estoy listo para embarcarme en la siguiente etapa de mi vida profesional.

# Mis batallitas

- En 1989 todo cambió: uno de mis tíos se compró un Amstrad CPC 128k que me descubrió los videojuegos: Bobsleigh, Match Day, Pirates!, Platoon, Saboteur! y alguno más que ya ni recuerdo.
- Hacia 1991 mis primos y yo conseguimos una Game Boy y empezamos a jugar a Nintendo World Cup, Battletoads, Castlevania: The Adventure, Captain Tsubasa I, II y III, Super Mario Land y muchos más.
- En 1992 mi tío se compró un i286. En esas sesiones pude trastear un poco con MS-DOS y aprender cómo funcionaba un ordenador de la época. A base de muchos intentos. De eso mejor no hablamos.
- Por la misma época, mi otro tío tuvo la buena idea de dejarme ir a su casa, que estaba cerca, a jugar con su i486, lo que me llevó a simulaciones más profundas: Sim City, A-Train, Railroad Tycoon de Sid Meier... además de algunos wargames como North & South y simuladores de vuelo de combate como TFX o Comanche: Maximum Overkill.
- En 1993 me regalaron una SEGA Mega Drive (o SEGA Genesis Model 2 en Europa) y jugué a mi primer RPG: Light Crusader. Me costó varias revistas e incontables tardes intentar terminarlo. No pude. Todavía.
- En 1994 los recreativos seguían vivos, así que me acostumbré a ayudar con la compra para ganarme unas pesetas y gastarlas en Marvel vs Capcom, Altered Beast o Gals Panic. Sí, no muy aptos para niños.
- En 1997 recibí el mejor regalo que podía pedir un niño de 12 años por su cumpleaños: una PlayStation de SONY con Final Fantasy VII. Aquello lo cambió todo. Aunque tuve que aguantarme una semana antes de poder avanzar en el juego, porque mi madre no compró una Memory Card con ella.
- Los años siguientes asentaron las bases: FF VIII y IX, Vagrant Story, Grandia, Pro Evolution Soccer, Metal Gear Solid, Suikoden 2, Music 2000, V-Rally, Gran Turismo... el dinero escaseaba, así que pensaba mucho cada juego que entraba en mi colección (que sigue intacta).
- Con el cambio de siglo hice lo que hacían casi todos los chavales de 15 años a los que les gustaban los videojuegos: ir al cibercafé a jugar a Diablo 2, Counter-Strike 1.3 o Quake. Nunca he jugado tanto como entre 1997 y 2004.
- A los 16 (2001) empecé a meterme en la emulación al darme cuenta de que algunos juegos nunca llegarían a Europa. De repente, clásicos de Super Nintendo y PSX como Tactics Ogre, Valkyrie Profile, Front Mission 3, Earthbound o Secret of Mana estaban a mi alcance y me abrieron la mente, sobre todo en cuanto a los RPG.
- Con veintipocos (2005-2010) me centré más en ganarme la vida para pagarme los estudios y ayudar a mis padres durante la crisis de 2008, que fue especialmente dura en España. No dejé de jugar del todo, pero los videojuegos pasaron a un segundo plano.
- Tras mi año en el Reino Unido volví completamente cambiado y decidido a empezar por fin una carrera en los videojuegos: en 2011 formé un equipo y nos apoyamos unos a otros para entrar en la industria. Lo conseguimos 4 de 13.
- En 2012 empecé el Master's Degree in Game Design en U-TAD y, antes de que acabara el año, comenzó mi andadura en la industria del videojuego.

Por supuesto, esto es solo un resumen de mi relación con los videojuegos.

¿Quieres saber más? ;)

# Más allá de los videojuegos

- Disfruto del cine como cualquiera, tanto clásico como moderno.
- Dejé atrás mi etapa otaku, pero eso siempre queda.
- Soy un gran aficionado al fútbol.
- Muy friki de la ciencia ficción, sobre todo trekkie.
- Jugué al baloncesto en la universidad durante unos años.
- Estudié Historia en la [UAM](https://www.uam.es/uam/inicio).
- Me encanta el invierno. Lo siento, me gusta el recogimiento.
- Me apasiona la música, tanto que acabé pinchando como [DJ](http://www.disainerdj.com).
- Defensor del transporte público. No conduzco.
- Amante del urbanismo.
- Cocinero aficionado, pero me sale una tortilla de patatas de escándalo.

# Lo que me inspira

- Descubrí algo tarde, ya con veintitantos, que hacer juegos era mi vocación. Nunca voy a renunciar a esa sensación: me encanta entretener a la gente...
- ...y eso me llevó a pinchar. Crear una comunidad en torno a lo que te gusta es algo indestructible.
- Echo de menos mi pelo largo :_)
- Voy en bici siempre que puedo.
- Desde los 21 me regalan un pato en cada cumpleaños. No tiene ningún sentido, pero todo el mundo a mi alrededor me ve como una especie de Rey Pato.

# Por el mundo

- Soy de Madrid, España. Como mis padres. Y los padres de mis padres. Y los padres de estos. Gato de los pies a la cabeza.
- Viví un año fuera (2010-2011), en Exeter, Reino Unido, gracias a [Erasmus](https://erasmus-plus.ec.europa.eu).
- Desde entonces he vuelto a la pérfida Albión más veces de las que puedo contar, hasta el punto de oficiar la boda de uno de mis mejores amigos.
- He recorrido mucho Europa en tren (París, Ámsterdam, Berlín, Lisboa, etc.) y espero seguir haciéndolo: Roma, Viena, Budapest, Praga... os estoy mirando.
- Una semana después de cumplir 40 me fui a Japón tres semanas. La experiencia de mi vida.

# Webs de gente que admiro

- [Damjan Jovanovic](https://worldmakingproject.substack.com)
- [Prof. Ethan Mollick](https://www.oneusefulthing.org)
`;
