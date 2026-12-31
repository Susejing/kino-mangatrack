// MangaTrack — lector de mangas multi-fuente para Kino · github.com/Susejing/kino-mangatrack
// Copyright (C) 2026 Susejing
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with this program.  If not, see <https://www.gnu.org/licenses/>.

// MangaTrack v0.9.6 «EL CAPÍTULO QUE MUDÓ DE PUERTA» — reporte del
// teléfono: la fuente ManhwaWeb carga su Inicio y sus fichas pero al
// ENTRAR A UN CAPÍTULO cualquiera saltaba «No se pudo conectar con
// ManhwaWeb (HTTP 404)». Causa verificada en vivo contra la API: la
// casa MUDÓ la ruta del lector — /chapters/see/<id> responde 404 para
// todos los capítulos y las páginas ahora viven en
// /chapters/see_new/<id> con el array «img» en la RAÍZ del JSON (la
// misma receta que adoptó la extensión oficial de la casa). CURA:
// mwImages pide la ruta nueva y lee «img» de la raíz; la vieja queda
// de RESPALDO con su formato de siempre (chapter.img), por si la casa
// volviera atrás. El resto de la fuente no se toca: biblioteca,
// fichas, búsqueda y rieles siguen en sus rutas de siempre (todas
// verificadas vivas el mismo día).
// MangaTrack v0.9.5 «LA VITRINA» — la persona estrenó las piezas
// nuevas y volvió a la pantalla del plugin: «Lo que sigo» y «Seguir
// leyendo» se ven bien con su marco del tema, pero «Recién
// actualizados», «Series añadidas» y la Estantería (favoritos y
// colecciones) mostraban las portadas SIN el marco. DOS CURAS.
// (1) EL MAT EN TODAS PARTES: el mat de galería (fondo
// primaryContainer + portada corrida 4 hacia adentro) deja de ser
// exclusivo de los rieles y viste TODAS las tarjetas de póster de la
// casa: las cuadrículas («Recién actualizados», «Series añadidas»,
// catálogo, «Ver más»), la Estantería y las colecciones (favCard),
// «Para ti» y el Descubrir (paraCard) y los Rankings (rankCard y el
// podio). (2) EL TÍTULO ACOTADO: en un riel horizontal un texto pide
// ancho infinito y un título largo ESTIRABA su tarjeta (la lección de
// «El Gran Villano Hermano Mayor…»): el título y su subtítulo viajan
// atados al ANCHO de la portada (los mismos tokens 160/200 por clase)
// con el mismo aire de 4 — las tarjetas de títulos largos ya no
// crecen más que las de títulos cortos.
// MangaTrack v0.9.4 «LA REDACCIÓN» — la persona estrenó la 0.9.3 y
// pidió las tarjetas de estilo TV de Kino que le enseñaron las
// muestras: sinopsis, horarios y géneros. TRES ESTRENOS. (1) LA
// SINOPSIS: cuando MangaDex la publica, la banda de la tarjeta la
// lleva bajo el título en tono apagado (dos líneas), como las
// tarjetas «De un tirón» — el Top 10 se queda limpio: el número
// manda. (2) LA PIEZA «Recién actualizados» (icono schedule): las
// series que se mueven ahora, cada tarjeta con su insignia de HORA
// («hace 40 min», «hace 3 h») y su sinopsis: el tablón de noticias
// del manga. (3) LA PIEZA «Por género» (icono filter_list): la fila
// de géneros de las muestras, tarjeta ancha con el género grande y
// una imagen horizontal debajo, cada una en un TONO DEL TEMA (la
// ronda primaryContainer/surfaceVariant/secondary: Kino solo deja
// los roles del tema en las piezas) y el FAVORITO del género dentro
// (el más seguido de MangaDex: su imagen y su ficha al tocar — el
// go.plugin se descarta desde el Inicio, el catálogo no se puede
// abrir desde una pieza). El mapa de géneros y la fila viven en el
// almacén: la pieza pinta sin red el resto del día. Sin nada, null
// honesto, como toda pieza de la casa.
// MangaTrack v0.9.3 «LA FIRMA DE LA CASA» — la persona actualizó y pidió
// lo que faltaba: portadas del MISMO tamaño en todas las piezas (las
// de fila de la 0.9.2 las achicaba) y tarjetas con identidad propia.
// La firma: TODAS verticales y del mismo tamaño (marco 120), con DOS
// TONOS — el marco en el contenedor primario del tema y, a sangre al
// pie, la banda del título en surfaceVariant (el tono neutro que
// contrasta sutil, como las tarjetas de muestra de Kino) con el
// título h5 en negrita; la insignia de la esquina cuenta la pieza
// («Cap. N» en Sigue, «NUEVO» en Novedades) y Populares conserva su
// número gigante. La tipografía propia (Bangers) viste los
// encabezados de la pantalla del plugin: en las piezas del Inicio el
// kit sentencia que la fuente de un texto se tira — manda el estilo
// del sistema, como en toda pieza.
// MangaTrack v0.9.2 «ESTILO DE CASA» — las portadas ya pintan (la 0.9.1
// puso las medidas en las escalas del kit) y llega la tarjeta PROPIA:
// «Seguir leyendo» estrena la tarjeta de FILA al estilo de las piezas
// elegantes de muestra de Kino («De un tirón»): la portada 2:3 en su
// marco de 80 a la izquierda y su ficha a la derecha sobre el mat
// teñido — la etiqueta «Cap. N» en el color primario, el título con
// aire en dos líneas (los títulos largos ya no se aprietan) y el
// subtítulo muted que invita a seguir; el toque abre la ficha del
// manga. «Populares» conserva su Top 10 con el número gigante sobre la
// portada, «Novedades» su galería con la insignia, y la portada de
// cine sigue igual. Y con bangers.ttf ya en el repositorio, el
// manifiesto CON fuentes viaja publicado: los encabezados de la
// pantalla propia visten la tipografía Bangers (en las piezas del
// Inicio mandan los estilos del sistema, como toda pieza de Kino).
// MangaTrack v0.9.1 «LA GALERÍA DE VERDAD» — la cura de las ESCALAS: la
// 0.9.0 vestía las tarjetas pero el teléfono TIRABA silenciosamente
// sus medidas: el kit solo acepta paddings de la escala de espaciado
// (0, 4, 8, 12, 16, 24, 32, 48) y anchos de la de tamaño (16, 24, 32,
// 40, 48, 64, 80, 96, 120, 160, 200, 240, 320, 400, 480, 560, 640);
// los paddings de 6 y 10 y el ancho de 124 morían al validar, la
// portada quedaba sin sitio y solo el mat y el título asomaban (lo
// que la persona vio en sus capturas). Ahora todo mide en escala: la
// portada 2:3 con ancho 120 y margen de 4 para que el color asome.
// MangaTrack v0.9.0 «LA GALERÍA» — el traje elegante pedido por la
// persona con las capturas en la mano: sus piezas del Inicio de Kino
// 1.2.0 funcionaban pero se veían planas (columnitas de póster y
// título) al lado de las piezas PROPIAS de Kino, que montan sus
// portadas sobre fondos de color suave. LA VÍA HONESTA: los degradados
// hex del dibujo 44 piden apiVersion 44 de base (el kit lo sentenció:
// la capability no entra por enhancement), y la casa mantiene la base
// 35 para que los Kinos viejos de la gente sigan actualizando — así
// que el marco de galería viaja en un ROL de color (primaryContainer,
// el contenedor teñido del tema: claro en los temas claros, tonal en
// los oscuros), que apiVersion 14 ya dibuja. (1) Las tarjetas de las
// piezas: Card flush de esquinas grandes con fondo primaryContainer,
// la portada 2:3 adentro con su margen de 4 para que el color asome,
// el título sobre el marco y la insignia «Cap. N» en la esquina de la
// Card (el puesto del NUEVO); «Populares» estrena su número ENORME
// pintado SOBRE la portada en el color primario del tema (la firma del
// Top 10 del Inicio del plugin, ahora también en el teléfono). (2) La
// portada «Tu manga de hoy» se vuelve de CINE: la portada a 16:9 y,
// debajo, su banda de ficha teñida con la etiqueta («Sigue leyendo»),
// el título h3 y el subtítulo, como las tarjetas elegantes de Kino.
// (3) Los RIELES de la pantalla propia visten el mismo mat de galería
// (las cuadrículas quedan limpias, como pide la dieta); el hero y todo
// lo demás queda intacto, al estilo que la persona ya eligió.
// MangaTrack v0.7.0 «EL ESTILO DE VIDEO» — la corrección del rumbo: la
// persona trajo LAS capturas de verdad (sus plugins de video Fylmo,
// TeleLatino y MegaVideo) y el estilo que le gusta NO era el Home de
// Bilibili: es el lienzo propio de esos plugins, hecho a mano — hero
// de pantalla completa con su título sobre la imagen y sus botones
// («Ver ahora» + «Más info»), filas con encabezados DE COLOR, tarjetas
// de portada 2:3 con esquinas redondeadas grandes, título y subtítulo
// gris («(2026)», «Cap. N»), cuadrículas de «recién agregadas» y, la
// firma de la casa, el «Top 10 de la semana» con NÚMEROS ENORMES
// pintados sobre la portada. Adaptado a mangas: (1) el hero estrena
// «Leer ahora» (antes «Ver serie») y viaja SIEMPRE con una imagen
// http/https (posterOrig si el muro ya decoró la portada como data: —
// el banner de la casa no digiere data:) con su presentación de
// Referer para las casas con muro. (2) NUEVO rail «Top 10 de la
// semana» justo debajo del hero, de las populares, con topCardDe():
// Stack con la portada y el número (style hero, bold, color primary
// del tema — el verde de Fylmo en su teléfono) posicionado abajo a la
// izquierda SOBRE la portada (positioned del contrato, Task 17). (3)
// TODAS las tarjetas vuelven a ser de lienzo propio (posterCard,
// refundada al estilo de video: Card flush con borderRadius large,
// insignia NUEVO en la esquina de la Card — el «EN VIVO» de Fylmo,
// contrato Task 15 — título y subtítulo muted), porque el subtítulo
// gris bajo el título NO existe en la tarjeta nativa y el número del
// Top 10 tampoco. (4) Los encabezados de sección van en color
// primario bold (seccionHeader): el verde de los títulos de Fylmo,
// con su insignia de contador de siempre. Mismas llaves, mismos
// eventos (openSeries/paraAbrir), mismos rieles guardados, misma
// dieta de nodos (el Top 10 suma ~60; la cuadrícula «Series de X»
// baja de 18 a 12 para pagarlos). titleCardDe queda definida (sin
// usos) por si la persona quiere volver a la casa nativa.
// MangaTrack v0.6.0 «LA CASA NATIVA» — el rediseño del Inicio que pidió la
// persona: que se vea como los plugins de VIDEO de Kino (su Bilibili, su
// FlixTrack), «hermoso, interfaz bien detallada, no solo portadas
// grandes». La clave hallada en el contrato: Kino dibuja ese look con
// SUS nodos de casa — heroCard (que el Inicio ya usa) y la tarjeta
// titleCard, «One Home poster card», la MISMA del Home de Kino, con su
// sombra, sus esquinas y su tipografía (lección 0.4.63: el fondo fijo
// de la 0.4.62 era de otra época; la persona la pide AHORA y el
// contrato maduró). El rediseño, SIN PERDER NADA (mismas llaves,
// eventos, secciones, orden y dieta): titleCardDe() viste TODAS las
// tarjetas del Inicio — rieles de fuente (Populares/Recientes/
// Actualizados), «Lo que sigo», «Seguir leyendo», «Para ti», el modo
// 18+ (que hereda por railOf) y las cuadrículas (Series de X, Ver
// más, catálogo). Con onTap propio la tarjeta manda NUESTRO evento de
// siempre (openSeries/paraAbrir: sin onTap abriría la página de
// título de Kino, go.title). Insignias nativas (badges del KinoItem):
// NUEVO, «Cap. N», «+18» (y adult:true, apiVersion 6, por si el modo
// se ve con el candado puesto). size por tokens de la casa: large
// (rieles protagonistas), medium (fuente y cuadrículas). PORTADAS:
// solo http/https viaja en el KinoItem (data: se rechaza, contrato) —
// para las casas con muro (ManhwaWeb/Mangas.in) decoraMuros guarda la
// ORIGINAL en posterOrig y la tarjeta la usa con su presentación
// (headers + Referer, que titleCard acepta): sin copia local no hay
// muro. heroCard, avisos, chips, scans y catálogo INTACTOS; posterCard
// queda para las pantallas internas (detalle, listas, búsqueda) donde
// la tarjeta propia ya probó su temple.
// MangaTrack v0.5.0 — SALAS DE LECTURA Y EL WIDGET DEL INICIO. Dos
// estrenos del contrato nuevo, pedidos por la persona: (1) EL WIDGET del
// inicio de Kino (capability "homeWidget", apiVersion 35): Kino llama
// widget() cada 2 horas, al abrir la app y con el botón de refrescar, y
// muestra hasta 6 series de la estantería con su último capítulo (el
// mapa "vigia" ya lo sabe — sin red, todo del almacén). (2) LAS SALAS
// (capability "room", apiVersion 14): una sala temporal con código que
// vive en el TELÉFONO del anfitrión (el túnel propio de Kino, sin
// servidor de nadie) para conversar hasta 8 personas mientras leen.
// open/join solo desde un toque; el chat sondea la buzonada con un
// temporizador de pantalla cada 3 s (ListView con stickToBottom, hecho
// para chats); la sala dura 2 horas, se cierra si Kino pasa 30 min en
// segundo plano y el anfitrión puede cerrarla para todos. La persona
// también preguntó por el botón de descarga y el modo sin conexión:
// verificado contra el contrato vigente — ningún plugin puede escribir
// archivos del aparato (files solo lee lo que la persona elige) y el
// botón de descarga nativo es solo para video; el modo sin conexión por
// capítulos cabe en el papel (16 MiB de storage, imágenes data:) pero
// queda para otra ronda. Lo que sí pidió y verificado: petición a
// KinoDev de una API de descargas para plugins.
// MangaTrack v0.4.78 — PANTALLA COMPLETA DE VERDAD. La 0.4.71 ya dibuja
// el lector sin AppBar, pero la barra de título de Kino («MangaTrack» y su
// campanita) y las barras del teléfono seguían mirando arriba del capítulo.
// Kino 0.9.84 trajo la cura oficial (changelog): la operación `ui`
// `{ fullscreen: true }` esconde ESAS barras para leer a borde a borde, y
// `{ fullscreen: false }` las devuelve. Ahora: la respuesta que abre (o
// cambia) el capítulo viaja con `{ fullscreen: true }` (el `set` del modo
// páginas viaja en la misma lista), y como en pantalla completa la única
// salida es la que dibuja el plugin, el Scaffold del lector declara
// `onBack`: el Atrás llega al evento salirLector, que devuelve las barras
// y sale; el panel de «Fin del capítulo» estrena «Salir del lector», y el
// popBack de toda la vida también devuelve las barras. Salida honesta,
// sin trampa: si la llamada de onBack falla, Kino cierra la pantalla solo).
// Un Kino anterior a 0.9.84 ignora la operación y queda como hoy. Sin
// hosts nuevos, sin settings, sin cambios en los parsers; manifest en
// 0.4.78 para obligar la actualización.

// MangaTrack v0.4.79 «LA PANTALLA ENTERA» — el pedido del teléfono (26 nov,
// con la captura del Inicio): hacer a la pantalla lo que la 0.4.78 le hizo
// al lector, y vestir mejor las tarjetas. Cinco curas juntas:
// (1) PORTADAS A SANGRE: las tarjetas del Inicio, del catálogo y de las
//     cuadrículas pintan su imagen con fit "cover" y focus "top" (Kino
//     0.9.81, aditivo): la portada recorta y llena su caja de 2:3 mirando
//     al tope, donde vive el arte; adiós los huecos a la derecha de las
//     portadas angostas. El lector no se toca: sus páginas se leen
//     completas, jamás recortadas.
// (2) PANTALLA ENTERA: la respuesta de apertura de la pantalla viaja con
//     la op fullscreen: true (Kino 0.9.84, sin apiVersion nueva), así que
//     el Inicio y todo el lienzo quedan a borde a borde (sin barra de
//     Kino ni del teléfono). El Atrás del teléfono siempre cierra la
//     pantalla (docs), y al salir del lector YA no se devuelven las
//     barras: la casa entera vive en pantalla completa. Un Kino anterior
//     a 0.9.84 ignora la op y queda como estaba.
// (3) NUEVO: la fila fresca del Inicio (la lista de recién actualizados
//     que cada fuente trae) luce la insignia NUEVO en sus tres primeros
//     títulos (copia ligera SOLO para el dibujo; el almacén sigue
//     guardando las originales intactas, y «Ver más» no hereda la
//     marca).
// (4) CONTADORES: cada riel llevan «· n» en su título: las series que el
//     riel trajo, con datos, no a ojo.
// (5) GÉNEROS AL TOQUE: los catálogos que la casa ya conoce por su
//     desplegable (LeerCapitulo, LectorXd, MangaDex, ManhwaWeb) estrenan
//     una tira de chips de género arriba de sus rieles: tocar un chip
//     abre el catálogo filtrado con el motor de siempre. InManga,
//     MangaOni y Mangas.in no exponen géneros por fuera: sin tira, y
//     LectorXd solo cuando ya visitó su catálogo (su lista vive en la
//     página, no en casa).

// MangaTrack v0.4.80 «SIN HUECOS» — la cura de la 0.4.79 solo vistió
// a la posterCard y la captura del teléfono (26 nov) lo mostró: la
// tira «Para ti» (paraCard) sigue con portadas angostas y a su lado
// el prado vacío. El barrido completo encontró siete portadas más sin
// la cura: paraCard (Para ti y el Descubrir), relCard (el riel de
// relacionados), el encabezado del detalle de la serie, favCard
// (favoritos), los resultados de AniList, las tarjetas de Mi AniList
// y las de la pantalla de vinculación. Todas las portadas de TODAS
// las tarjetas quedan a sangre: fit "cover" + focus "top" (Kino
// 0.9.81, aditivo; un Kino viejo las lee igual que hoy), recorte que
// llena la caja de 2:3 mirando al tope, donde vive el arte. Las
// PÁGINAS del lector siguen intocadas (su fit "width" es sagrado: se
// leen completas, jamás recortadas). La franja de estrellas que
// todavía se ve arriba del todo en pantalla completa es el FONDO DEL
// TEMA de Kino (la app lo pinta detrás del lienzo, también en la zona
// de la muesca de la cámara): ninguna operación del lienzo la alcanza,
// así que esa sí no sale con el plugin; de cambiarla, se cambia de
// tema en Kino, no de versión aquí. Sin hosts nuevos, sin settings,
// sin cambios en los parsers.

// MangaTrack v0.4.81 «LAS ETIQUETAS» — el pedido del teléfono (26 nov,
// con la captura del detalle): las etiquetas de género de la serie,
// abajito de la sinopsis. Qué trae cada fuente, verificado contra las
// páginas reales (una a una, lupa en mano):
// (1) MangaDex: la MISMA respuesta de la API que ya se pide para la
//     ficha trae attributes.tags con el nombre en español (o inglés):
//     sin pedidos nuevos.
// (2) ManhwaWeb: la ficha de la API trae _categoris ya TRADUCIDOS
//     ([{ «1»: «Drama» }, …]): solo se leen.
// (3) LeerCapitulo: la ficha trae los géneros como enlaces al catálogo
//     filtrado (/manga/?genre=<slug>, verificado en vivo); el slug se
//     viste con la tabla de siempre (action → Acción) y un género que
//     no esté en la tabla queda con el texto del propio enlace.
// (4) Mangas.in: igual, con sus enlaces a /manga-list/category/<slug>
//     (verificado en vivo): label del propio enlace.
// (5) LectorXd: detrás de Cloudflare para la lupa de fuera; el parser
//     intenta sus enlaces al catálogo con tags=<n> y si no encuentra
//     deja una huella en el Registro (géneros 0 + conteos de formas)
//     para curar de nuevo con datos, no a ciegas.
// (6) InManga y MangaOni: sus fichas NO traen géneros (verificado en
//     vivo): sin fila, como con los chips del Inicio. Honesto.
// La fila: Badges del lienzo (Row wrap), tope 10, sin repetidos.
// Las PÁGINAS del lector siguen intocadas. Sin hosts nuevos, sin
// settings, sin cambios en los parsers de capítulos.

// MangaTrack v0.4.82 «A SU MEDIDA» — la captura del teléfono (26 nov,
// 01:57) cantó el FINAL del misterio de la franja azul: la portada YA
// llena su caja (la 0.4.80 funciona), pero el ancho de la tarjeta lo
// manda su TEXTO: el título largo (dos líneas de 25+ letras) estira
// la tarjeta y la portada se queda de su 120 en la esquina, con el
// prado azul a la derecha. ES lo que veía la persona desde la 0.4.76,
// y lo de AniJing no lo tiene porque allá la tarjeta no crece más
// allá de la imagen. Cura: en los RIELES la tarjeta queda A LA MEDIDA
// de la portada (maxWidth 124 en la Card del riel: posterCard,
// paraCard y relCard); el título se parte en las líneas que haga
// falta y no estira nunca más. En las CUADRÍGULAS no se toca nada:
// la celda ya las acota. Sin hosts nuevos, sin settings, sin parsers.

// MangaTrack v0.4.86 «LA SECCIÓN QUE FALTABA» — pedido del teléfono (26 nov,
// con las capturas de Mangas.in y de la portada de m440.in en el navegador):
// el Inicio de Mangas.in no traía la sección «Últimas actualizaciones» de la
// portada (la de «Hoy» que la web y la app de Manga muestran). Nueva fila
// «Actualizados de Mangas.in»: la portada se pide UNA vez más (con su pausa
// de cortesía) y un parser PROPIO la lee: series recién actualizadas con su
// portada (la miniatura /uploads/manga/<slug>/cover/… del propio bloque) y
// el número del capítulo recién subido (el enlace /manga/<slug>/<num>-…, el
// primero de cada grupo es el más nuevo). msCards NO sirve aquí tal cual:
// los enlaces de capítulo caen en su misma captura y sus textos («#325.
// Capítulo 325») pisarían los títulos; el parser nuevo solo acepta enlaces
// de serie (href terminado en el slug) y deduplica. Falla blanda: si la
// portada no carga, la fila no sale y nada más se toca. Sin parsers viejos
// tocados, sin hosts nuevos, sin settings.
// MangaTrack v0.4.85 «LAS DOS PUERTAS» — revisión en vivo de ManhwaWeb y
// Mangas.in a cuenta de la persona: (1) algunos +18 de ManhwaWeb no abrían:
// dos motivos — series OFICIALES (toptoon, lezhin…) cuyas páginas viven en
// CDNs que el manifiesto no declaraba (smurfs.toptoon.com y *.akamaized.net,
// ya declarados) y series cuyo contenido no está servido por la API (oficial
// con muro de inicio de sesión y edad, o recién creada): ahora la ficha lo
// DICE con un aviso honesto en vez de abrirse muda con 0 capítulos, y el
// aviso también cubre el fallo de la API (antes: ficha vacía y silencio).
// (2) Mangas.in verificada en vivo: mangas.in redirige a m440.in (ya
// declarado en hosts) y sus dos secciones del Inicio responden igual que la
// página: Populares es su catálogo por visitas y Novedades su feed lasted.
// El vigía hereda el aviso: esas series devuelven sin capítulo y no avisan.
// MangaTrack v0.4.94 «EL PINTOR DE MANGABALL» — la prueba del teléfono
// (solo 3 series leían; el resto, páginas en blanco) destapó la cura
// a medias de la 0.4.93: el muro bajaba y convertía, pero el LECTOR
// dibujaba las páginas sin presentación y el CDN las negaba. Dos
// llaves que faltaban: (1) imgHeadersDeUrl ahora conoce a MangaBall
// (/mb/… y los CDN *.red-and-blue.net / *.poke-black-and-white.net →
// Referer https://mangaball.com): portadas y páginas viajan con su
// presentación y Kino las pide él mismo, sin tope de tamaño (las
// webtoon a color, de 200 a 500 KB, jamás cabían en la conversión de
// 149 KB); (2) el lector ahora cuenta a MangaBall como casa con muro
// (esMuro): copia local cuando existe, dibujo directo con headers
// cuando no. MangaTrack v0.4.93 «EL MURO DE MANGABALL» — dos curas del teléfono:
// (1) las páginas de MangaBall dan 403 sin Referer (el CDN de la
// familia *.red-and-blue.net lo exige): ahora MangaBall entra en el
// muro (muroHeadersMB con Referer https://mangaball.com) y sus páginas
// se bajan, convierten y miden como las de Mangas.in y ManhwaWeb.
// (2) «anitrack bad_input» en TODA lectura con otros nombres: la 0.14.1
// añadió «alts» al código de AniTrack pero no al esquema del
// manifiesto, y Kino valida estricto (campo extra = bad_input, contrato
// del protocolo). AniTrack 0.14.3 declara «alts»: "string[]?" en
// markChapter. Hasta actualizar AniTrack, los avisos con alts fallan.
// MangaTrack v0.4.92 «MANGABALL» — OCTAVA FUENTE: mangaball.com con su
// API JSON oficial /api/v1/ (mapeada de la extensión de keiyoushi y
// verificada en vivo: búsqueda, ficha, capítulos y páginas). Series
// /mb/t/<id>, capítulos /mb/c/<id>. Gotchas curados: el parámetro de
// búsqueda es «keyword» (los demás se ignoran), pide cabeceras de
// navegador (403 sin ellas), el listing quiere lang=es y los capítulos
// «enlace» de grupos externos NO se filtran: su detalle sirve las
// páginas rehospedadas igual (verificado con One Piece). La ficha trae
// alternateName: viajan como meta.alts al registro de AniTrack.
// MangaTrack v0.4.91 «LOS OTROS NOMBRES» — el registro AniList se topa
// con el muro de los títulos en español: la fuente bautiza la serie a su
// manera («Dolor De Corazon») y ese nombre NO existe en AniList, que la
// guarda como «Heart Aching» / «Please Don't Die!» / 죽지 말아 줘!
// (verificado en vivo: ni AniList, ni MAL, ni MangaDex la hallan así).
// Ahora el aviso a AniTrack viaja con los OTROS nombres de la ficha de
// MangaDex (inglés, original, romaji; meta.alts) y con los que el puente
// de idsPorTitulo rescate aunque la ficha no traiga enlaces: AniTrack
// (su 0.14.1) los prueba en AniList cuando el título principal no dio.
// Lo que ninguna base conozca sigue necesitando el vínculo a mano, que
// el mapa aprendido recuerda para siempre.
// MangaTrack v0.4.90 «LA MEZCLA» — remate de la fila (la persona la vio
// tomar solo los 19 de la estrella: el pool era completo (el contador
// decía 100) pero la estantería iba PRIMERO y la tira dibuja 12: solo se
// veían favoritas; y el «Ver más» abría la estantería de 19, no el lote).
// Dos curas: (1) sigoMezcla: la tira de la fila REPARTE su ventanita en
// torno (una de la estrella, una de las listas, una de la estrella…)
// sobre la lista ya ordenada por el vigía: favoritas y series de las
// listas se ven juntas desde el primer vistazo; (2) el «Ver más» de la
// fila abre AHORA la cuadrícula del lote completo (riel «railSigo» en el
// almacén, con ventanas de «Series siguientes» como las demás secciones;
// la estantería de la estrella sigue en el corazón y en la fila de
// siempre). El pool marca su origen (org: f estantería, c colección).
// Manifiesto 0.4.90: SOLO version.
// MangaTrack v0.4.89 «LA DIETA DEL INICIO» — el corazón flotante VOLVIÓ
// (cazó la persona con capturas: vieja versión con corazón, nueva sin
// él). Causa hallada en el contrato (AGENTS.md, apiVersion 14): el árbol
// de una pantalla tiene TOPE DE 600 NODOS y Kino SUELTA nodos cuando se
// pasa (los últimos del JSON van primero; «even when nodes are
// dropped»). El floatingActionButton es el ÚLTIMO nodo del Inicio: las
// filas nuevas (railUpd de la 0.4.86, railSigo de la 0.4.87) inflaron el
// árbol por encima del tope y Kino se comió el corazón. Sin tocar NINGÚN
// parser ni almacenamiento, la dieta: los rieles dibujan 12 tarjetas
// (antes 20; el «Ver más» y «Cargar más» siguen teniendo la lista
// entera), «Seguir leyendo» y «Lo que sigo» enseñan 12 (antes 15), la
// cuadrícula de series de la fuente dibuja 18 (antes 40; el catálogo
// completo sigue en su tarjeta). El Inicio vuelve a caber con aire y el
// corazón regresa. Manifiesto 0.4.89: SOLO version.
// MangaTrack v0.4.88 «TODO LO QUE SIGO» — remate de la 0.4.87 (la persona
// aclaró: la fila debe tomar TODO lo seguido, no solo la estantería): la
// fila «Lo que sigo» y el vigía trabajan ahora sobre el POOL completo:
// estantería (favs) + TODAS las colecciones (las manuales del corazón y
// las cinco vivas de AniList), unidas sin repetidos (la estantería gana
// en título/portada), tope 100. Así las series que viven en tus listas
// salen en la fila y el vigía TAMBIÉN las vigila: chip «Cap. N», NUEVO
// y aviso de campana para ellas igual que para las favoritas. El corazón
// flotante del Inicio y la pantalla de colecciones NO se tocaron (nunca
// se tocaron: la 0.4.87 solo añadió la fila; el «Ver más» de la fila
// abre la estantería de favoritos y el corazón sigue abriendo las
// listas). Purita la unión: sigoPoolDe(favs, cols), para el banco.
// MangaTrack v0.4.87 «LO QUE SIGO» — la fila que la persona pidió para el
// tope del Inicio: sus series seguidas de TODAS las fuentes en una sola
// tira (la estantería guarda título y portada al marcar favorita, así que
// la fila no pide nada a la red). Cada tarjeta abre la serie, lleva el
// chip «Cap. N» del mapa del vigía y la insignia NUEVO cuando el vigía
// vio subir un capítulo en los últimos 3 días (el mapa ahora guarda nv,
// la fecha de la subida; el resto de los turnos la conserva). Sin
// favoritas la fila no existe (falla blanda). Los avisos de campana
// siguen siendo trabajo del vigía de la 0.4.84, intacto. Historia
// honesta: la 0.4.22 retiró el riel «Mis favoritos» del Inicio porque
// entonces estorbaba; hoy vuelve POR PETICIÓN expresa, como primera fila
// y con la vida del vigía encima.
// MangaTrack v0.4.84 «EL VIGÍA» — la petición de la persona tras la 0.4.83:
// avisos de capítulos nuevos. Un trabajo de fondo (capability "schedule",
// Kino 0.9.81+) recorre por turnos las series seguidas (estantería +
// colecciones desde la 0.4.88, tope
// 100) y guarda el último capítulo visto en cada una; cuando una sube, deja
// un aviso en la campana de Inicio (capability "notifications", Kino
// 0.9.87+) que abre la serie con un toque. Cotas del contrato del trabajo
// (kino.d.ts): 20 s, 10 peticiones, 2 MB de respuestas y 256 KB escritos
// por corrida — por eso son CUATRO series por turno con rotación (las
// fuentes de doble página caben en las 10 peticiones; la 0.4.79 ya
// prohibió llamadas en rafaga) y el estado del
// vigía es un mapa pequeño. El interruptor es el toggle "vigiaOn" de
// Ajustes (enabledBy del manifiesto, encendido por defecto) y cada cuánto
// se cambia en la fila del propio trabajo (30 min a 6 h). La sonda es la
// MÁS BARATA de cada fuente: MangaDex solo el feed de capítulos en español,
// las de HTML solo la página de la serie con chapterList (nada de portadas
// al almacén ni de preparar el lector). Sin sesión ni puertas raras: lo que
// el vigía usa ya está en las listas de hosts del manifiesto. El primer
// vistazo de cada serie SIEMBRA (no avisa): nadie quiere 20 avisos el
// primer día.

// MangaTrack v0.4.83 «LA TARJETA JUSTA» — la captura del teléfono (26 nov,
// 02:08) juzgó a la 0.4.82: los chips, los contadores y el NUEVO llegaron,
// pero la franja azul al lado de las portadas seguía (y el maxWidth no se
// notó). La confesión la dio AniJing: la misma app que dibuja bien en el
// mismo teléfono y el mismo Kino, hoy abierta en el espejo. Su receta NO
// parte el título en dos Text y NO lleva maxWidth: un solo Text con
// maxLines 2, y el ancho lo manda la imagen de 120. El arreglo de acá,
// títulos troceados en Text sueltos SIN maxLines, dejaba que cada trozo
// pidiera su ancho y la tarjeta creciera para acomodarlos. Cura: en TODAS
// las tarjetas de portada (poster, para ti, relacionadas, favoritos,
// AniList, Mi AniList y vincular) el título toma la receta de AniJing, y
// las notas que la acompañan («por qué», fuente, estado) quedan a una
// línea. El maxWidth de la 0.4.82 sale: sin efecto en el teléfono, no se
// queda. Sin hosts nuevos, sin settings, sin parsers.

// MangaTrack v0.4.77 — LA PORTADA DE CASA. La lupa confesó (teléfono 20
// nov, 21:02): el pulgar de Recientes trae la portada real en un atributo
// propio del sitio Astro, data-home-cover-src, con el src siendo un SVG
// data: de mentira. Los tres lectores de caras aprenden el atributo nuevo
// y la casa se vista sola.
// MangaTrack v0.4.76 — LA LUPA. La huella de la 0.4.75 (Registro del
// teléfono 20 nov, 20:50) enseñó el patio del vecino: la zona Recientes
// trae 263 <img> y aun así el donante solo vistió a Populares — el sitio
// es Astro (data-astro-cid) y el pulgar queda más adentro del bloque de
// lo que mostrarón los 160 caracteres de la huella. Antes de curar a
// ciegas, la lupa hace el diagnóstico completo: por zona ahora cuenta
// data-src, perezosos y caras .avif/.webp/.jpg, enseña la PRIMERA
// etiqueta img entera de Recientes y la huérfana se ve a 720 letras.
// Sin cambios de comportamiento: solo el Registro habla.

// MangaTrack v0.4.75 — EL PULGAR PROPIO. La primera prueba del donante
// (captura del teléfono 20 nov, 20:35) vistió a «Populares de hoy» entera
// (el Registro: «caras donadas por el amplio: 10»), pero los pulgares de
// «Recientes» seguían desnudos: el sitio guarda cada pulgar en una ancla
// propia cerrada ANTES del título y la frontera de la 0.4.74 lo rechazaba
// por honesta. Ahora la frontera pesa su caso: si la ancla cerrada solo
// contiene la imagen (sin encabezado y sin otra ancla hasta la nuestra),
// es el pulgar de ESTA tarjeta. Y si el sitio inventa otra forma aún, el
// Registro nuevo deja la huella: cuántas imágenes de cada clase hay en
// cada zona y el HTML crudo de las primeras huérfanas de Recientes — con
// datos, no con adivinanzas. Atributos perezosos nuevos: data-lazy y
// data-original. Sin pedidos extra.

// MangaTrack v0.4.74 — EL DONANTE DE CARAS. La captura del teléfono (20
// nov, 15:04) celebró el lector amplio: «Populares de hoy» y «Recientes»
// volvieron a traer RIELES LLENOS de títulos — pero solo La Emperatriz
// Divorciada trajo su portada; las demás tarjetas quedaron con su icono.
// Causa exacta: con la plantilla nueva el lector ESTRECHO ya encuentra
// todas las tarjetas (antes apenas 1), así que la condición de la 0.4.73
// («si hay menos de 3, entra el amplio») dejaba de disparar y el lector
// que SÍ lee las imágenes nuevas nunca entraba. Ahora el amplio SIEMPRE
// se corre sobre cada zona y les dona la cara a las huérfanas (misma
// serie, su dirección del amplio); y el estrecho aprendió a leer las
// imágenes de la plantilla nueva: <source srcset> del <picture>, el
// srcset de la propia img (primera dirección del srcset) y el fondo
// pintado (background-image). Sin pedidos extra: todo en casa.

// MangaTrack v0.4.73 — EL PUENTE Y EL LECTOR AMPLIO. El Registro del
// teléfono (20 nov) dirimió las dos heridas con nombres: (1) LeerCapitulo
// y MangaDex amanecieron NEGADOS POR KINO («host not allowed» con el host
// BIEN puesto en el manifiesto — el mismo mal del almacén de hosts que ya
// embistió a AniJing: tercera y cuarta víctimas); la cura es la que ya
// sirvió allá — el PUENTE del traductor de Google (*.translate.goog entra
// al manifiesto, Kino la aprueba con la lista nueva): LC viaja por
// www-leercapitulo-co.translate.goog cuando el directo lo niegan, y la
// API de MangaDex por api-mangadex-org.translate.goog solo si el directo
// rebota. Si el sitio de verdad está caído, el puente cae en el mismo
// mensaje honesto — pero entonces la causa será la web, no el candado.
// (2) La PORTADA de LectorXd ya no pescaba tarjetas (html de 700 KB con
// secciones intactas, 1 tarjeta y 0): su plantilla cambió las imágenes —
// ahora hay un LECTOR AMPLIO (srcset/picture/background-image y tarjetas
// sin cara que entran con su icono) y la cadena completa de respaldo:
// lector estrecho → lector amplio → cuadrícula del catálogo (la que sí
// pescó 24). Todo lo demás queda igual.

// MangaTrack v0.4.72 — LA ARMADURA DEL INICIO. La captura del teléfono
// (19 nov 2026, 20:37) mostró la pantalla muerta: «MangaTrack no pudo
// mostrar esta pantalla». La causa estaba en el código: el Inicio —
// homeTree se llamaba FUERA del try de seguridad de screen(), y la
// portada de la fuente activa (LeerCapitulo por defecto, también
// LectorXd) se pedía sin red de seguridad — un solo fallo del sitio y la
// pantalla entera moría, sin siquiera dejar cambiar de fuente. Ahora:
// (1) el Inicio entero viaja dentro de un try que cae en su aviso
// honesto con botón Reintentar, y (2) el pedido de la portada de la
// fuente lleva su propio try: si LeerCapitulo (o LectorXd) no responde,
// el Inicio abre igual con el aviso de la fuente caída y las DEMÁS
// fuentes se siguen cambiando desde el selector de la barra. Una fuente
// enferma ya no puede tumbar el plugin entero. Todo lo demás queda igual.

// MangaTrack v0.4.68 — DESCUBRIR SIN REPETIR Y LISTAS QUE CRECEN. Dos
// pedidos de la persona tras probar en el teléfono: (1) «Buscar de
// nuevo» en Descubrir repetía las mismas sugerencias (el orden era
// fijo: mismos votos, misma tanda); ahora cada toque aparta a un lado
// lo que YA mostró y estrena la tanda siguiente, con un pozo más hondo
// (10 recomendaciones de la comunidad por serie, 50 parecidas a tu
// gusto, 20 de moda de relleno). (2) Las secciones cortas del Inicio
// crecen: «Actualizados de MangaOni» estrena «Cargar más del sitio»
// (su feed /recientes pagina con ?p=, verificado en vivo — el
// comentario de la 0.4.27 decía que no y estaba desactualizado), y
// «Recién actualizados» y «Series añadidas» de LeerCapitulo, junto con
// «Últimas actualizaciones» de InManga, suben su tope de 24 a 40
// series de la misma portada. Todo lo demás queda igual.

// MangaTrack v0.4.67 — DEL MISMO AUTOR Y EL MAPA QUE APRENDE. Dos
// pedidos aprobados de la persona: (1) al pie del detalle, junto al riel
// de relacionados, las demás obras de quien escribió o dibujó la serie
// (staff de AniList, mismo caché de 7 días, solo mangas, sin la propia);
// (2) cada vez que un vínculo queda con identidad CIERTA (elección de la
// persona o calce exacto), el par «título de la fuente → ids» viaja por
// la puerta a AniTrack («aprender», nueva en su 0.13.4): las próximas
// marcas de esa serie resuelven a la primera, aunque esta app pierda el
// vínculo o se lea desde otra fuente. Y Mi AniList estrena panel de
// números: cuántas series hay en las listas y cuántos capítulos tiene
// registrados la cuenta. Todo lo demás queda igual.

// MangaTrack v0.4.13 — lector de mangas para Kino con pantalla propia.
// v0.4.66 — VINCULACIÓN EN LOTE, +18 Y RELACIONADOS. Tres pedidos de
// la persona para Mi AniList y el detalle: (1) «Vincular las que
// pueda»: un botón en Mi AniList que recorre las series sin ✓ y
// busca su identidad cierta — id de AniList en MangaDex o título
// exacto en las fuentes — en tandas de 8 (o 20 segundos), con aviso
// de cómo fue y descanso de un día para las que no se hallan; solo
// vincula lo CIERTO, ante la duda nada (esa se toca a mano, como
// siempre). (2) La búsqueda de VINCULACIÓN en MangaDex pide ahora
// TODAS las categorías de contenido (también erotica y
// pornographic): las series +18 de la lista también se encuentran —
// el buscador general del plugin sigue limpio como siempre. (3) Riel
// de RELACIONADOS al pie de los capítulos del detalle, como en las
// apps de lectura: AniList conoce la familia de cada serie (secuela,
// precuela, spin-off, historia lateral…), solo mangas y one-shots,
// con caché de 7 días para no repetir la llamada; tocar un
// relacionado abre el flujo de vinculación de siempre.
// v0.4.65 — RASTREADOR MULTI-FUENTE Y PORTADAS NÍTIDAS. Mi AniList
// dejaba de vincular cuando la fuente activa no respondía (los
// sitios bloquean la conexión a veces): el vínculo se rendía con el
// aviso de conexión ANTES de llegar a la parte buena. Ahora, si la
// fuente activa no trae nada, la búsqueda sigue SOLA en las demás
// fuentes (MangaDex primero — su API es la más confiable) y las
// coincidencias llegan a la pantalla de vincular con la fuente dicha
// en cada tarjeta: toca la que lees y queda sincronizada — la
// manera de rastrear de AchyManga, hecha con las fuentes de siempre
// y sin ningún host nuevo. Y las portadas de Mi AniList y del riel
// «Para ti» pasan de la miniatura «medium» de AniList a la grande
// («extraLarge»): la misma foto, más nítida al estirarse.
// v0.4.64 — SIN NOMBRE REPETIDO EN LAS BARRAS. La captura del
// teléfono de la persona (y el ojo de KinoDev) enseñaron la verdad:
// su Kino aún no conoce la fusión de barras — dibuja la suya (con el
// nombre del plugin y su cerrar) ARRIBA de la del plugin, así que el
// texto "MangaTrack" de esta última hacía que el nombre saliera DOS
// veces. La barra del Inicio ya no escribe el nombre (la de arriba,
// la de Kino, ya lo dice y no se puede quitar: es regla del
// contrato); queda compactísima: el selector de fuente a la
// izquierda y la lupa a la derecha — el buscar «en la barra», como
// pidió KinoDev. mergeWithKinoBar se mantiene para el día en que su
// Kino aprenda a fusionar: entonces esta fila se une con la de
// arriba en una sola.
// v0.4.63 — VUELVEN LAS TARJETAS DEL TEMA (la elección de la persona
// tras probar la 0.4.62 en el teléfono). Las tarjetas del Home de
// Kino traen fondo negro FIJO que el plugin no puede pintar: con el
// tema claro de la persona el resto de la app cambia de color y las
// tarjetas se quedan negras. Nuestras tarjetas de siempre siguen el
// COLOR DEL TEMA de Kino y traen de vuelta la etiquetita «Cap. N»
// bajo el título. SE QUEDA de la 0.4.62: la barra única
// (mergeWithKinoBar) — el nombre sale una vez, con la fuente al
// lado y la lupa en la misma barra, como pidió KinoDev. El logo
// naranja (imagen data URL) se retira: el pintor de la barra solo
// acepta https y en el teléfono de la persona no se dibujaba (Kino
// ponía el nombre de texto en su lugar, que es el look que queda).
// v0.4.62 — EL INICIO ESTRENA LA CARA DE KINO (el consejo de KinoDev
// mirando la portada). (1) UNA sola barra: mergeWithKinoBar junta la
// barra del plugin con la de Kino, y el logo nuevo (la pastilla del
// color naranja del plugin) va donde estaba el nombre — sin
// "MangaTrack" dos veces; la fuente al lado del logo y la lupa en la
// misma barra. (2) Los rieles con las tarjetas del Home de Kino
// (titleCard): marco bonito, altura pareja y títulos sin cortes; el
// «Ver más» sube a la derecha del título, donde lo esperan los dedos.
// Las casas con muro (Mangas.in y ManhwaWeb) conservan su tarjeta de
// siempre: sus portadas viajan con cabeceras o copia local, y la
// tarjeta de Kino solo acepta https pelada.
// v0.4.61 — MÁS ANILIST. (1) El catálogo ya no se corta a las 3
// páginas: caben 240 series («Cargar más» sigue funcionando y se
// retira con honestidad si se llena). (2) GÉNEROS: el desplegable de
// siempre, con los 18 géneros oficiales de AniList — con el buscador
// vacío, un género convierte el catálogo en explorador. (3) Mi AniList
// muestra TODA la lista: cada sección tiene su «Cargar más» que trae
// el siguiente tramo de 60 (el tope pedido se guarda y sobrevive al
// refresco).
// v0.4.60 — MÁS «CARGAR MÁS DEL SITIO». Los rieles «Recientes» de
// LectorXd (el catálogo orderBy=recent, el mismo «Ver todo» de su
// portada) y «Nuevas obras» de ManhwaWeb (la biblioteca ordenada por
// creación, con las +18 de su lista aparte) ahora traen el botón. Las
// demás portadas siguen siendo listas fijas del sitio: sin botón.
// v0.4.58 — MI ANILIST. La petición: «todo lo que he leído y tengo en
// v0.4.59 — LA SINCRONIZACIÓN VUELVE A AVISAR. La puerta "manga" de
// AniTrack murió en silencio en su 0.13.0: el resumen de su manifiesto
// creció a 168 caracteres y el límite del motor es 120 — un bloque de
// enhancements que rompe una regla se descarta ENTERO (docs/protocol.md),
// así que markChapter y progress respondían not_declared y este plugin
// tragaba el error sin decir nada: ni toasts ni marcas en AniList/MAL.
// Tres arreglos: (1) AniTrack 0.13.1 acorta su resumen (la puerta
// revive — esta versión LO NECESITA para volver a sincronizar);
// (2) «whoami» entra por fin en consumes.anitrack.calls: sin
// declararla, el botón «Tomar mi nombre de AniTrack» de Mi AniList
// también daba not_declared; (3) si la puerta rechaza un aviso por
// cualquier otro motivo, el toast ahora lo dice en vez de callar —
// nunca más un fallo mudo.
// mi cuenta de AniList, bien organizado y sincronizado con mis
// colecciones — para mí y para quien apenas empieza». Las listas de
// cada cuenta son PÚBLICAS: con solo el nombre de usuario (escrito a
// mano o tomado de AniTrack vía la llamadita «whoami» de su v0.13.0)
// la sección Mi AniList trae TODO por estado (Leyendo, Completados,
// Por leer, En pausa, Abandonados) SIN iniciar sesión — por eso sirve
// al que recién instala. Lo vinculado abre directo; lo nuevo se toca
// y entra al flujo de vincular de siempre. «Colecciones vivas»
// mantiene 5 colecciones («AniList · …») reemplazándolas completas en
// cada actualización, SOLO con lo vinculado (las manuales quedan
// intactas; las sin vincular se quedan en Mi AniList hasta tocarlas).
// Y «Para ti» aprende de esa lista SOLO cuando el plugin está vacío
// (leyendo pesa 3, completado 2, tope 12): en cuanto la persona
// vincula series propias, manda su historial propio.
// v0.4.57 — EL INICIO VUELVE A DIBUJAR SUS PORTADAS. La 0.4.55/0.4.56
// dejó el Inicio con TODAS las portadas vacías (capturas: ni el riel
// «Para ti» ni las de la fuente dibujaban; las MISMAS tarjetas sí
// dibujaban en el Descubrir) y el log confesaba «para ti gustos:
// HTTP 400» dos veces por tanda. DOS bichos de raíz: (1) paraCard en
// el RIEL llevaba la imagen SIN width — todas las tarjetas de riel
// del plugin ponen width: 120 desde siempre; sin un ancho, la imagen
// queda sin tamaño en el eje infinito del desplazamiento lateral y el
// pintor de esa pantalla se rompía entera (en la cuadrícula la celda
// la acota y por eso el Descubrir sí dibujaba). Ahora el riel la pide
// con width: 120 como sus vecinas. (2) la consulta de gustos declaraba
// $g: [MediaGenre] y AniList espera los géneros como [String] (su
// ejemplo oficial): HTTP 400 seguro, y el respaldo repetía el mismo
// error; ahora van [String], sin géneros no se pregunta y el tag_in
// solo viaja cuando hay tags. Además la cuadrícula del Descubrir usa
// la portada «large» (la medium de la 0.4.56 salía borrosa al
// estirarse en la pantalla del teléfono), la del riel sigue siendo
// la medium chiquita, y la caché de «Para ti» se rearma sola al
// actualizar (pv: 3) para ganar la portada grande y las sugerencias
// de gustos que el 400 se comía. Sin hosts ni capacidades nuevas.
// v0.4.56 — PORTADAS LIGERAS EN «PARA TI». En el teléfono de la
// persona el Inicio se quedó con todas las portadas cargando para
// siempre tras usar «Para ti»: el riel y la pantalla Descubrir pedían
// la portada extraLarge de AniList (hasta ~1 MB por manga) y Kino
// baja las imágenes de 4 en 4, así que la fila de descargas se atascó
// y TODAS las imágenes de la pantalla quedaron esperando detrás —
// incluso las de la fuente, que siempre cargaron. Ahora las
// sugerencias piden la portada medium (~30 KB: el mismo dibujo con
// 20 veces menos peso), el riel muestra 8 en vez de 12 y la caché de
// «Para ti» se rearma sola al actualizar (marca pv: 2) para soltar
// las URLs pesadas que quedaron guardadas. Sin hosts ni
// capacidades nuevas.
// v0.4.55 — PARA TI: EL DESCUBRIMIENTO POR GUSTO. La persona pidió que
// descubrir mangas fuera más cómodo e intuitivo: sugerencias basadas
// en SUS favoritos y demás. La base son sus series (favoritos peso 3,
// colecciones peso 2, historial peso 1), cada una con su id de AniList
// (vínculo «alId:», mapa de títulos verificados o MangaDex por título,
// hasta 6 rescates por tanda con su caché). Con esos ids AniList da
// dos cosas: las recomendaciones de la COMUNIDAD sobre sus series (a
// quien le gustó tu serie, qué le gustó — la voz de miles de lectores
// reales) y los géneros/tags que más se repiten entre ellas (para
// buscar populares parecidos, CON +18: la persona lo eligió así). El
// resultado vive en el almacén 12 h y sale en un riel «Para ti» del
// Inicio + la pantalla «Descubrir» con la lista completa, su porqué y
// «Buscar de nuevo». Tocar una sugerencia abre el mismo flujo de la
// sección AniList: buscarla en la fuente y vincularla exacta. Sin
// series vinculadas, honesto: lo de moda de AniList y el aviso de
// vincular series para afinar. Sin hosts ni capacidades nuevas.
// v0.4.54 — LO VISTO LLEGA AL PLUGIN. La vuelta de la integración con
// AniTrack: hasta ahora el flujo era de una sola mano (leer aquí
// marcaba el capítulo en AniList/MAL); la persona pidió el círculo
// completo — si en AniList o MyAnimeList va por el capítulo 10 o 20,
// que aquí también salga como visto. Al abrir una serie, MangaTrack
// pregunta por la puerta "progress" (nueva en AniTrack 0.11.0)
// cuántos capítulos hay leídos HOY en esas listas y, si van más
// adelantados que el historial local, las marcas ✓ suben hasta ahí
// (el índice absoluto del último capítulo con num <= progreso) y
// «Llevas N de M» se pinta solo. NUNCA baja lo ya leído aquí. Con
// caché por serie (6 h si trajo progreso, 2 h si no) para no repetir
// el pedido en cada apertura; sin AniTrack o sin sesión no pasa nada
// (un mensaje de Registro, no un error). Solo series VINCULADAS
// (ids exactos de AniList/MAL): las de MangaDex los traen solos, las
// demás se vinculan desde la sección AniList.
// v0.4.53 — TODO LO QUE SE ARMA, SUBE. La persona lo recordó con
// razón: las colecciones las pedimos juntos en la 0.4.21 (el corazón)
// y los favoritos viven dentro desde la 0.4.22 — pero la subida a la
// nube solo se disparaba con el corazón de favoritos y las reseñas:
// crear/borrar una colección, meterle o quitarle una serie, y LEER un
// capítulo (el historial) quedaban en el aparato hasta que otra cosa
// subiera o alguien tocara «Sincronizar ahora». Ahora cada cambio de
// colección (crear, borrar, meter, sacar) sube solo, y el historial
// sube al abrir capítulos con FRENO (una subida cada 15 min como
// máximo, para no martillar al bot; «Sincronizar ahora» sube
// siempre). tgSubir anota la hora de la última subida (tgTs) para
// que el freno sepa. Así la copia del chat va al día con TODO lo que
// la persona arma, hoy y con lo que cree mañana, ella o cualquier
// usuario: el respaldo es la lista COMPLETA, no un parche.
// ANTES: v0.4.52 la nube lleva todo (colecciones e historial dentro).
// v0.4.52 — LA NUBE LLEVA TODO. Petición de la persona: el botón de
// «Sincronizar» vive en Mis favoritos, ¿pero lo de abajo también se
// respalda? Honestidad de la 0.4.51: solo favoritos y reseñas iban al
// chat de Telegram (las colecciones ni siquiera viajaban entre
// aparatos vinculados — solo favoritos, reseñas e historial). Ahora
// la copia mangatrack.json (v2) lleva favoritos, reseñas,
// COLECCIONES e HISTORIAL: al bajar se unen sin borrar nada local
// (colecciones por nombre y, dentro, por serie con la copia más
// nueva; historial por serie como las reseñas, gana el avance más
// nuevo, tope de 100 series igual que siempre), y al subir va la
// lista completa de las cuatro cosas. Así una reinstallación devuelve
// TODO lo que la persona había armado. Verificado el mismo día (ver
// la 0.4.51): las portadas grises del riel «Recién actualizados» de
// LeerCapitulo NO son del plugin — el sitio manda enlaces de portada
// muertos (404 de verdad) para las series publicadas hace pocas
// horas; sus páginas de serie sí traen la portada buena. No hay nada
// que arreglar aquí: el detalle de esas series abre con su portada.
// ANTES: v0.4.51 la nube es Telegram.
// v0.4.51 — LA NUBE ES TELEGRAM (y GitHub se retira). El usuario no
// quería que cada quien cree repos ni pegara tokens de GitHub: la
// petición volvió a su idea original — Telegram. Lo que antes parecía
// imposible (los bots no leen el historial) tiene solución oficial:
// el truco de Sync-Gram, el plugin de referencia de Kino. La copia
// viaja como archivo mangatrack.json enviado al chat privado de la
// persona con SU PROPIO bot (creado con @BotFather) y se FIJA
// (pinChatMessage); para leerla no hace falta leer el historial —
// getChat devuelve el mensaje fijado y getFile entrega el archivo.
// La vinculación: pegar el token (se comprueba con getMe) y «Buscar
// mi chat» (getUpdates reconoce el último humano que le escribió al
// bot; la lectura reconoce los mensajes con offset para no releer).
// Todo lo demás igual que la nube de GitHub que retira: baja y une al
// abrir, sube la lista completa al cambiar algo (la copia vieja se
// borra o desfija), «Sincronizar» prueba y deja activar/desactivar a
// mano. HONESTO: el último que sube manda; el token nunca va en
// mensajes ni registros (tgLimpio lo tapa); un mensaje que la persona
// fije por su cuenta nunca se lee ni se toca (aviso honesto).
// ANTES: v0.4.50 solo el token (GitHub); v0.4.49 reseñas y nube.
// v0.4.50 — SOLO EL TOKEN. Petición de la persona: que cada usuario
// pegue únicamente su token y nada más. GitHub le dice al plugin a
// cuáles repos alcanza ese token (uno fine-grained de un solo repo
// trae exactamente ese): si el campo repo va VACÍO, «Guardar y
// probar» los lista, toma el único alcanzable o el que diga
// «mangatrack», y si no hay ninguno intenta CREAR uno privado
// kino-mangatrack (posible solo si el token trae Administración);
// si tampoco puede, el mensaje honesto dice qué hacer a mano. El
// campo repo queda OPCIONAL para quien quiera otro nombre.
// ANTES: v0.4.49 reseñas y nube propia; v0.4.48 presupuesto de
// portadas.
// v0.4.49 — LAS RESEÑAS Y LA NUBE PROPIA. Dos peticiones de la
// persona: (1) comentar y reseñar cada manga — página «Mi reseña» en
// cada serie (botón en el detalle, texto visible bajo la sinopsis),
// guardada en el aparato y viajando a los vinculados; (2) que los
// favoritos (y ahora también las reseñas) sobrevivan a las
// reinstalaciones — respaldo en un repositorio del usuario en
// GitHub: token fine-grained (Contents: RW, solo ese repo), archivo
// data/mangatrack.json; al abrir se baja y une lo que falte, cada
// cambio sube la lista completa y «Sincronizar» (desde Mis favoritos)
// deja probar la conexión, activar/desactivar y sincronizar a mano.
// HONESTO: Telegram no puede leer sus mensajes viejos (sus bots no
// tienen getHistory), así que no sirve de nube — GitHub sí. Y la
// integración con Kino Social esperará a que expongan una puerta
// para plugins (como hace AniTrack): su feed y su servidor son suyos.
// ANTES: v0.4.48 presupuesto de portadas; v0.4.47 +18 de MW abren;
// v0.4.46 capítulos versions de MW.
// v0.4.48 — EL INICIO VOLVIÓ A ABRIR. Reporte del teléfono: tras abrir
// un +18 y volver, cada entrada al plugin caía en el mensaje rojo
// «plugin answer too large». La causa: las portadas convertidas de las
// casas con muro viajan como datos incrustados de hasta ~199 mil
// caracteres DENTRO de la respuesta, y el caché se había ido llenando
// con cada visita (los +18 traen portadas grandes) hasta cruzar el
// tope de 2 millones de Kino. El adorno de portadas ahora tiene
// PRESUPUESTO compartido por respuesta: se adornan las primeras de
// cada riel (lo que se ve) hasta ~700 mil caracteres y el resto viaja
// con su URL de siempre — la pantalla abre aunque el caché esté lleno.
// v0.4.47 — LOS +18 DE MANHWAWEB TAMBIÉN ABREN. Reporte del teléfono:
// los mangas normales ya abrían pero tocar uno +18 no hacía nada. La
// causa: los ids de las +18 rompen la forma limpia <slug>_<13 dígitos>
// — traen MAYÚSCULAS, guiones bajos en medio y hasta espacios (11 de
// 32 del feed, verificado en vivo), y la regla que valida la dirección
// del toque los rechazaba: ni siquiera encontraba la fuente. La regla
// ahora acepta cualquier id sin barra, y si la API falla con una serie
// concreta (una con espacio en el id respondió «error»), el detalle
// abre con el aviso honesto en vez de quedarse mudo.
// v0.4.46 — MANHWAWEB VOLVIÓ A ABRIR SUS SERIES. Reporte del teléfono:
// al abrir cualquier manga de ManhwaWeb salía «no entregó capítulos».
// La causa NO fue la 0.4.45: la API del sitio CAMBIÓ la forma de sus
// capítulos — antes cada fila traía el número y el enlace público con
// la subida tras el último guion («…-<cap>_<subida>»); ahora cada fila
// trae el número limpio y sus subidas DENTRO (versions: [{link, joint,
// create}]) y el id del capítulo es el tramo tras «/leer/» del enlace.
// El lector viejo exigía que ese tramo tuviera «_» y saltaba TODAS las
// filas → 0 capítulos. Ahora se leen las subidas de «versions» (con la
// fila misma como respaldo del formato viejo), se acepta el id
// interno en el enlace cambiándolo por el real (la receta de la
// extensión oficial) y de varias subidas del mismo capítulo se queda
// la más reciente — verificado en vivo: /chapters/see/<id>-<cap>
// sigue entregando sus páginas igual.
// v0.4.45 — LA PÁGINA DE MANHWAWEB ENTERA, Y DETALLES EN MANGADEX. La
// persona pidió traer lo que faltaba de la página y agregar en las
// demás fuentes lo que tuvieran. Hallado en vivo: /manhwa/nuevos trae
// MUCHO más que «Nuevas Obras» — también la pestaña Adulto +18 de las
// mismas (utimos_mangas_creados_18), el «Lo más Leído» (top.manhwas_esp,
// con visitas y capítulos por serie) y el RANKING DE GRUPOS SCAN
// (top._manhwas, tipo scan, con sus capítulos subidos). El Inicio de
// ManhwaWeb queda: «Nuevas obras» (Principal + Adulto +18 juntas, con
// «+18» marcado), «Nuevos capítulos» (como la 0.4.44), «Lo más leído»
// en su propio riel (con «N caps» bajo el título) y la vitrina «Top
// grupos scan» con el ranking completo — las cuatro secciones de su
// portada. En MangaDex, «más detalles»: cada tarjeta lleva el número
// de su último capítulo («Cap. N», el lastChapter de su API) en el
// Inicio, el catálogo y la búsqueda. Mangas.in no se pudo verificar
// desde el servidor de pruebas (su muro niega el paso sin
// presentación): sus posibles detalles quedan para el Registro del
// teléfono.
// v0.4.44 — PRINCIPAL Y ADULTO +18 JUNTAS, Y EL BUSCADOR MÁS FINO.
// La persona vio que el riel de «Nuevos capítulos» traía SOLO lo de la
// pestaña Adulto +18 de la página y faltaba la Principal. La causa: la
// extensión oficial aclara la forma de /latest/new-manhwa — el objeto
// manhwas trae TRES listas: manhwas_esp (Principal), manhwas_raw y
// _manhwas (las dos +18); el riel leía solo _manhwas. Ahora las tres
// van JUNTAS, sin repetir series y de la subida más reciente a la más
// vieja (como hace la página), con «+18» marcado en las que vienen de
// las listas adultas. Y el buscador de la vinculación con AniList/MAL
// gana precisión en ManhwaWeb y Mangas.in: (1) cada nombre de AniList
// se prueba también en su versión SIN puntuación («¿…?», «…:», «!» —
// esos buscadores se atragantan con ella); (2) ManhwaWeb guarda series
// con su título en español Y el original — el calce automático ahora
// acepta cualquiera de los dos contra cualquiera de los nombres de
// AniList, así que más series vinculan solas y bien.
// v0.4.43 — EL INICIO DE MANHWAWEB, COMO SU PÁGINA. La v0.4.42 puso el
// CATÁLOGO al día, pero las capturas de la persona comparaban el
// INICIO: los rieles seguían siendo «Biblioteca» (alfabético) y
// «Publicándose». La página enseña «Nuevas Obras» y «Nuevos
// Capítulos», que la API trae en dos endpoints propios: /manhwa/nuevos
// (las recién creadas) y /latest/new-manhwa (cada subida con su
// capítulo y el grupo que la subió). El Inicio de ManhwaWeb ahora
// muestra esas dos secciones con esos nombres, con «Cap. N · grupo»
// bajo cada tarjeta de nuevos capítulos; las listas son finitas (la
// API no les da páginas), así que sin «Cargar más» — igual que la
// página. El catálogo con sus filtros (género, demografía, orden)
// queda como en la 0.4.42.
// v0.4.42 — EL CATÁLOGO DE LAS OTRAS CASAS, AL DÍA. Dos pedidos de la
// persona: (1) LectorXd con la casilla de Género que tiene
// LeerCapitulo — su web trae la lista en la misma página del catálogo
// (labels con data-category-name y el número en input[name=tags]), se
// lee en vivo, se guarda en el almacén y alimenta el desplegable; con
// ella viajan la Demografía (shounen/seinen/shoujo/josei) y cuatro
// órdenes más (más leyendo / por leer / completados / capítulos).
// (2) ManhwaWeb concordando con la página: el catálogo pedía
// «alfabetico» mientras el sitio enseña «Nuevas Obras» — ahora el
// orden por defecto es «creacion» (verificado contra la API: devuelve
// exactamente las series del home) y el desplegable de Orden lo deja
// cambiar (más capítulos o A-Z); además, Género de verdad (los 27 de
// su API con sus números), la demografía aparte (kodomo no existía;
// shojo sí) y el número de capítulos de cada serie bajo el título de
// las tarjetas. Los rieles de la portada siguen con su orden de
// siempre para no mover lo que ya funciona.
// v0.4.41 — LA BARRA LIMPIA, SIEMPRE. Probado en el teléfono: el ojo
// hacía justo lo que la persona quiere ver — quitaba las letras y
// dejaba la fila fina con solo la flechita de salida — pero vivía
// como botón flotante naranja que tapa la esquina de las páginas. El
// lector queda ASÍ para siempre: barra siempre en mínimos (título
// invisible PNG + flechita de salida, sin divisoria), sin ojo en
// ningún lado y sin pantalla completa que activar — de la fila se
// sale con la flechita y los controles siguen al final del capítulo.
// También se retira la nota del muro al abrir el capítulo («Capítulo
// con muro: X de N páginas…»): con las imágenes ya dibujándose en
// directo (v0.4.40, probado ✓) no hay nada que explicar y solo
// tapaba las páginas; el aviso de «el sitio no entregó ninguna
// página» sigue (ese sí dice algo que hay que hacer) y el Registro y
// la ventanita siguen de respaldo.
// v0.4.40 — LAS PÁGINAS DEL MURO, EN DIRECTO. El pintor de imágenes de
// Kino 0.9.83 aprendió a presentarse (Image.headers: Referer y
// User-Agent, aditivo — un Kino anterior los ignora y sigue como
// siempre): la página SIN copia local ya no es un hueco — se dibuja
// en directo del sitio con la presentación que su casa de imágenes
// exige, y la baja el propio Kino (con su caché, de 4 en 4) SIN tope
// de tamaño (los 200.000 caracteres eran solo de las data URLs): las
// «demasiado grandes» (reader.grande), que jamás tuvieron copia
// local posible, por fin se ven. La copia convertida del almacén
// sigue ganando cuando existe (más rápida y sin red), las tandas
// siguen guardando, y el hueco honrado queda de fallback si el muro
// niega alguna — la ventanita sigue de respaldo.
// v0.4.39 — el nombre por fin invisible: Kino también descartó el
// título-nodo de espacio irrompible del 0.4.38 y «MangaTrack» siguió
// en la barra. La última carta (la que sugieren las docs para un logo
// en el lugar del nombre): el título es una IMAGEN PNG transparente
// de 1x1 (73 bytes, alfa 0) — una imagen no es texto vacío que
// descartar, se dibuja tal cual y no pinta nada: la fila en pantalla
// completa queda [atrás][nada][campana]. Si un Kino no pudiera leer
// la imagen, el respaldo es el mismo espacio (y si también lo
// descarta, el nombre vuelve — nada se rompe).
// v0.4.38 — el ojo se muda abajo: en pantalla completa la barra de
// arriba queda en mínimos absolutos — sin nombre (un espacio
// irrompible como título-nodo: Kino descartaba el espacio llano y
// ponía «MangaTrack» de vuelta), sin la línea divisoria del borde
// (divider: false) y con el botón de atrás como salida — y el ojo
// pasa a ser un botón flotante en la esquina de abajo, como los
// lectores de siempre: tocarlo trae la barra completa de vuelta.
// El color de esa fila no puede ser transparente: Kino solo acepta
// sus roles de color fijos (surface, primary...) para la barra, así
// que la fila conserva el color del tema — 56 dp sin nombre ni línea
// es lo más discreto que la app permite.
// v0.4.37 — el arreglo de la pantalla completa: el ojo usa
// mergeWithKinoBar y dense, funciones de apiVersion 19, y el manifiesto
// había quedado en 14 — Kino las ignoraba y dibujaba DOS barras
// apiladas (la suya con «MangaTrack» y la nuestra con el ojo debajo).
// Con el apiVersion 19 la barra del lector es UNA sola compacta:
// normal = «Capítulo N · versión» con atrás y ojo; con el ojo
// apretado la fila se queda en mínimos — el ojo y un espacio en
// blanco en el lugar del nombre, para que no se lea «MangaTrack».
// Esa fila fina es lo mínimo que Kino permite: es su salida y
// siempre la conserva (regla de la app, no del plugin).
// v0.4.36 — el panel del lector viaja al FINAL del capítulo: la
// persona lee sin nada encima y al terminar encuentra «Fin del
// capítulo» con Anterior / Ir a capítulo / Siguiente (como los
// lectores de siempre, p. ej. ZonaTMO). El ojo de la barra es ahora
// pantalla completa: esconde la barra de arriba y la deja en
// mínimos (solo el ojo, para traerla de vuelta con un toque).
// v0.4.35 — preparado para el pintor con presentación: las docs vivas
// de Kino traen Image.headers { Referer, User-Agent } (aditivo, llega
// con la próxima versión de la app). Las portadas de las casas con
// muro (Mangas.in y ManhwaWeb) viajan ahora con la misma presentación
// con la que el plugin ya las bajaba a mano: un Kino actual las pide
// desnudas como siempre (nada cambia) y el que traiga los headers las
// dibuja directas del sitio, sin conversión. El lector y sus tandas
// quedan como están hasta poder probar el Kino nuevo en un teléfono.
// v0.4.34 — el selector de fuentes de las apps de lectura: el nombre de
// la fuente activa vive ahora en la barra del Inicio, al lado de la
// lupa; al tocarlo se abre la lista de las 7 fuentes (la activa
// rellena con su ✓ y su color) con AniList al final, elegir una la
// activa y vuelve al Inicio cargado con su contenido. El riel de
// fuentes de abajo del Inicio se retira: su lista vive en el selector.
// v0.4.33 — la portada elegante: el Inicio estrena el «heroCard»
// oficial de Kino (una serie destacada que rota cada día, con su
// portada y botón directo a la serie), «Seguir leyendo» sube a
// protagonista con su cuenta en insignia y el capítulo de cada serie
// bajo el título, el detalle gana su barra de progreso («llevas X de
// Y capítulos») y las cargas muestran esqueletos con la forma del
// contenido en vez del molinillo. El orden de la portada cambia: el
// contenido primero y las fuentes al final. Todo aditivo: nada de
// lo que ya funcionaba se toca.
// v0.4.32 — presentación: icono propio del plugin (icon.png, PNG
// cuadrado en el repo), color de acento naranja e icono «bookmark» en
// la entrada del menú, y un README.md bien detallado en el repo (qué
// es, cómo se instala, cómo se usa, permisos y límites honestos). El
// código no cambia: solo sube el número para que el teléfono reciba
// el icono al actualizar.
// v0.4.31 — el reporte del teléfono tras la 0.4.30 lo dijo claro: el
// muro de Mangas.in YA SIRVE las páginas con presentación (la sonda
// del Registro: «al desnudo 403, con presentación 200») y el lector
// dibujó capítulos enteros por tandas. Lo que falla ahora es el
// TAMAÑO: el pintor de Kino solo acepta imágenes incrustadas de
// 200.000 caracteres (unos 150 KB de imagen) y las páginas de los
// manhuas kilométricos pesan más — el Registro las llamaba a todas
// «muy grande: no se convierte». Tres arreglos: (1) el tope de
// conversión sube al máximo real (149.000 bytes: las portadas y
// páginas que quedaban justo fuera ahora entran); (2) las «demasiado
// grandes» se distinguen de las «negadas por el muro»: se marcan en
// el lector (reader.grande), NO se reintentan solas (antes quemaba
// tandas re-pidiendo lo que jamás va a caber), y su hueco lo dice
// honrado — «demasiado grande para el pintor — se ve con Leer en
// ventanita»; solo el botón «Bajar más páginas» las reintenta a
// mano (tras una actualización de Kino podrían caber). (3) Los
// avisos del lector separan las tres suertes: dibujadas, negadas
// por el muro (reintentan solas) y muy grandes (ventanita).
// v0.4.30 — la gran news: el LECTOR INTEGRADO ya puede dibujar los
// capítulos de ManhwaWeb y Mangas.in. La mejora del pintor de Kino
// (0.9.82: las Image aceptan datos incrustados de hasta 200.000
// caracteres) que ya pintaba las portadas de ManhwaWeb se aplica ahora
// a las PÁGINAS: cada página se baja CON presentación (Referer+UA, la
// receta de scancore), se convierte a datos y se guarda en el almacén
// («pgd:», 16 MiB con storageLarge); el lector las dibuja desde ahí,
// en tira o por páginas, con su zoom de siempre. Como un capítulo
// entero no cabe de un viaje (20 s por evento), se baja por tandas: al
// abrir salen las primeras 6 y las demás llegan solas al acercarse al
// final (o con el botón «Bajar más páginas»). La página que el muro
// niega queda con su aviso honrado en su sitio y «Leer en ventanita»
// sigue ahí como siempre. Las PORTADAS DE MANGAS.IN reciben la misma
// receta que las de ManhwaWeb (bajar con presentación, convertir,
// decorar al dibujar): Inicio, buscador, catálogo, rieles y detalle.
// v0.4.29 — dos reportes de la persona. (1) «Ver más» faltaba en las
// secciones chicas de LeerCapitulo y LectorXd: la tarjetita salía
// solo con 10 series o más y muchas secciones traen menos; ahora sale
// con 3 o más, igual en todos los rieles, y el tope de «Populares» de
// LectorXd sube de 12 a 24. (2) ManhwaWeb cargaba todo menos las
// imágenes (su casa img1mw/img2mw niega al pintor de Kino): Kino
// acepta ahora imágenes incrustadas «data:image/…;base64,…» en las
// pantallas, así que las PORTADAS se bajan con presentación
// (Referer+UA, la receta de scancore), se convierten y se guardan en
// el almacén (capacidad «storageLarge», 16 MiB) — el dibujado las lee
// sin red. El lector de capítulos enteros sigue en la ventanita (una
// página pesa más de lo que viaja en el estado) y la sonda por hora
// ahora prueba también CON presentación, para saber si el muro
// cede desde el teléfono y el lector integrado tiene camino.
// v0.4.28 — dos peticiones de la persona. (1) Las secciones de «Ver más»
// ahora PAGINAN: la cuadrícula enseña 24 series por ventana con
// «‹ Series anteriores / Series siguientes ›» (el patrón del catálogo)
// y «Cargar más del sitio» salta directo a lo recién traído — las
// secciones pueden crecer hasta 120 series y una sola lista eterna ya
// cansaba el dedo. (2) ManhwaWeb entra como séptima fuente, por su API
// pública (api.manhwaweb.com, la misma que lee la app scancore, que
// inspiró la integración): biblioteca con paginación y filtros de
// estado/tipo/demografía, buscador, series con sus capítulos y
// capítulos con sus páginas. Dosquistes: su JSON llega a veces con
// saltos crudos dentro de las cadenas (se limpian antes de parsear) y
// su casa de imágenes (img1mw.xyz / img2mw.xyz) niega el paso a
// pedidos sin presentación («Sorry, you have been blocked», probado
// en vivo desde el servidor de pruebas) — el mismo muro que Mangas.in:
// el lector va con la nota honesta y el botón «Leer en ventanita», y
// el diagnóstico de una vez por hora dirá desde el TELÉFONO si el
// pintor de Kino pasa o no. Seis hosts nuevos en el manifiesto:
// ManhwaWeb pedirá su aprobación en rojo al actualizar.
// v0.4.27 — «Ver más» en cada sección del Inicio (petición de la
// persona): cada riel (Populares, Recién actualizados, Series
// añadidas, Seguir leyendo…) lleva al final de su tira una tarjetita
// «Ver más» que abre la sección entera en cuadrícula cómoda, y donde
// la fuente de verdad tiene más páginas de ESA sección (las consultas
// de MangaDex, el directorio de MangaOni, el catálogo POST de InManga,
// y las listas y el feed «lasted» de Mangas.in) un botón «Cargar más
// del sitio» va trayendo las siguientes páginas. Las secciones fijas
// de las portadas (LeerCapitulo, LectorXd, «Series añadidas», el
// historial) son todo lo que hay: la cuadrícula lo dice honesto («Es
// todo lo que esta sección trae») y no ofrece un botón que no pueda
// cumplir. La sección viaja por el almacén («riel:<key>», el patrón
// del catálogo) para no inflar el estado de la pantalla.
// v0.4.26 — la portada de LeerCapitulo muestra los «Ultimos capitulos
// agregados» del sitio: series con su capítulo más nuevo y su edad
// («Cap. 47 · 36 mins»), la lista que en la web se mueve minuto a
// minuto. Antes el riel «Actualizados recientes» se llenaba con
// «Ultimos mangas» — series AÑADIDAS, que pueden llevarse días ahí
// quietas: de ahí la impresión de portada estática que veía la
// persona comparando la web con el plugin. Ahora ese riel se llama
// «Recién actualizados» y trae los capítulos de verdad (con su edad
// bajo el título), y las series añadidas siguen debajo con nombre
// honesto («Series añadidas»).
// v0.4.25 — el buscador de LeerCapitulo, reparado: el sitio cambió cómo
// busca y la dirección vieja ("/?s=") ya no busca — contesta con la
// portada, así que el plugin raspe siempre las mismas ~24 tarjetas de
// «Tendencias» pusiera lo que pusiera (lo que la persona vio: «los
// mismos mangas al azar», y de ahí la impresión de fuente estática).
// El buscador nuevo del sitio vive en su catálogo: "/manga/?q=…" (la
// misma página del catálogo con el filtro de nombre; probado en vivo:
// «one piece» → 8 series con One Piece delante, «naruto» → 8, «solo
// leveling» → 4). El plugin pide esa página y la raspa con el mismo
// lector de tarjetas del catálogo, que ya entiende ese HTML. La
// portada y las páginas de series no cambiaron: siguen frescas (el
// capítulo 1198 de One Piece del día anterior sale en el sitio y en
// el plugin por igual).
// v0.4.24 — la sección de AniList con más alcance y precisión (petición
// de la persona: «no encuentra todos los títulos ni enlaza bien con la
// fuente»). Tres arreglos sobre el toque de una serie de AniList:
// (1) ALCANCE — antes se buscaba en la fuente con UN solo nombre (el
// inglés); ahora se prueban TODOS los nombres de la serie en AniList
// (inglés, romaji, original y sinónimos — a veces el español vive
// entre los sinónimos) hasta que la fuente dé resultados.
// (2) PRECISIÓN — el vínculo automático ya no exige que el título de
// la fuente calce con el inglés: calza con CUALQUIER nombre de la
// serie en AniList, incluidos sus sinónimos.
// (3) IDENTIDAD — si la fuente activa no la tiene clara, MangaDex
// puede tenerla, y publica el enlace de AniList de cada serie: si su
// id coincide con el de la serie tocada, es LA serie — el vínculo se
// da por bueno (o, si lees en otra fuente, la pantalla de vincular
// ofrece arriba «MangaDex la tiene, verificada por id: toca para
// abrirla»). Y en el buscador de la sección los +18 ya existen (la
// receta de AniTrack): si el título pedido no aparece, una segunda
// pasada SOLO entre adultos trae únicamente los que calzan exacto.
// (4) Un fallo viejo encontrado de paso: al tocar la PRIMERA tarjeta
// de resultados en la vinculación, «parseInt("0") || -1» volvía el
// índice -1 y nunca vinculaba — arreglado.
// v0.4.23 — el «Continuar» que retoma de verdad: en la tira vertical el
// lector recordaba QUÉ capítulo leías pero no por dónde ibas dentro de
// él, y volvía al principio. La documentación de las pantallas lo dice
// sin rodeos: a una tira vertical NO se le puede ordenar que se
// desplace a una posición guardada («guarda el punto, muéstralo y deja
// que la persona se desplace»). La salida honesta: la tira ahora avisa
// cada vez que te detienes (onScroll, de 0 a 1) y «Continuar» reabre el
// capítulo DIRECTO por la página en la que ibas, con un botoncito
// arriba («Volver a la página 1») para releer desde el principio. En
// modo páginas nada cambia: ya retomaba.
// v0.4.13 — entra Mangas.in (m440.in): otra fuente en español con su
// propio quiste: la lista de capítulos NO viene en la página, llega

// CIFRADA (AES, la receta de CryptoJS) y la llave vive en un script
// del sitio que va cambiando. El plugin descifra la lista dentro de
// sí mismo (AES a mano, sin depender de nada del entorno), con la
// llave conocida, la guardada y, si el sitio la cambia, candidatas
// probadas una a una contra el mensaje cifrado: solo la correcta
// produce una lista válida, así nunca se inventa un capítulo. El
// resto es igual que las demás fuentes: catálogo, buscador (JSON
// propio del sitio), lector (con sus imágenes escondidas en base64
// destapadas) y la galleta de acceso de la ventanita anti-revisión,
// con llave propia para esta fuente.
// v0.4.14 — Mangas.in afinado a la luz de la prueba real: la lista
// cifrada de capítulos mide MILES de caracteres y el rastreo la
// buscaba dentro de una ventana corta (nunca daba con ella: el
// «bloque ausente» del Registro); ahora la página entera se rastrea
// por sus marcas. El buscador lee la lista plana que el sitio
// devuelve, el catálogo y la portada van con la dirección limpia (la
// de antes, con huecos vacíos, le olía a robot al sitio y contestaba
// con su revisión), y entre las dos preguntas de la portada media una
// pausa corta. El aviso cuando una lista no se abre ahora DISTINGUE:
// llave cambiada (se renueva) o revisión del sitio pidiendo paso. Y el
// destapador quedó comprobado contra los vectores oficiales del
// estándar de cifrado, número por número.
// v0.4.15 — el lector de Mangas.in abre de verdad: las imágenes de los
// capítulos vienen a veces con comillas simples (invisibles para el
// rastreo de antes: de ahí el «1 página» que no cargaba), la dirección
// falsa «https://<base64>» de los capítulos viejos se destapa ahora
// del todo (antes quedaba a medias y la página moría), el loading.gif
// del tema ya no se cuela por página y la dirección de datos (data-src)
// manda sobre la de relleno (src). El título de la serie sale de la
// cabecera del tema (.listmanga-header / .widget-title, el orden que
// dicta el tema oficial): el respaldo genérico de antes agarraba el
// logo del sitio («M440.in» como título de TODAS las series). La
// portada prefiere la imagen que el tema guarda en /cover/. Y cuando
// el sitio contesta con su revisión (403) al catálogo por visitas,
// las mismas tarjetas se sirven del catálogo público de siempre
// (/manga-list, la página enlazada en el propio sitio).
// v0.4.22 — el Inicio sin el viejo riel de «Mis favoritos»: petición
// de la persona, que ya tiene el corazón de las colecciones y 17
// favoritos que solo ocupaban espacio en la portada. Los favoritos
// NO desaparecen: la estrella de cada serie sigue igual y su lista
// entera vive ahora dentro del corazón (primera tarjeta), para no
// perderlos de vista nunca.
// v0.4.21 — el corazón de las colecciones: listas con nombre que la
// persona se crea («Mis mangas de terror», «Los que releo»…) y un
// corazoncito flotante en el Inicio (lado derecho) que las lista.
// Tocar una abre su sección con sus series en cuadrícula; desde la
// página de cualquier serie, «Añadir a colección» la mete (o la
// saca si ya estaba) y hasta estrena una colección nueva con la
// serie dentro. Viven en el almacén del propio teléfono (no viajan
// entre aparatos: el espacio compartido ya lo ocupan favoritos e
// historial).
// v0.4.20 — la séptima prueba dejó el diagnóstico cerrado: las páginas
// de Mangas.in bajan todas cuando quien las pide se presenta (26/26,
// 38/38, 57/57 medidas) y el sitio las NIEGA al pedido sin
// presentación («HTTP 403 la niega»); el pintor de imágenes de Kino
// no puede presentarse → lector en blanco sin remedio desde el
// plugin (la solución de verdad es de Kino y ya está pedida en el
// repositorio oficial). Mientras eso llega, «leer en ventanita»: el
// lector de Mangas.in muestra el capítulo en la ventanita de
// navegador del propio sitio (el navegador SÍ se presenta y las
// imágenes se ven). El botón vive en la barra del lector y en la
// nota honesta de arriba; abre el capítulo ya cargado y espera
// hasta que la persona cierre (10 minutos por ventana).
// v0.4.19 — la sexta prueba real trajo la primera victoria grande: la
// ventana de rescate abrió el catálogo bloqueado, la revisión se pasó,
// la galleta llegó («galletas cf_clearance, html 108472 chars») y el
// catálogo se llenó con 30 series de verdad; las populares salieron de
// la portada del sitio sin ventanita ninguna. Pero el Registro enseñó
// dos cosas más: la galleta ganada NO abre las listas en las peticiones
// del plugin (el sitio la amarra a algo más que al disfraz del
// navegador — cada portada repetía los seis intentos fallidos), y el
// catálogo rescatado no se guardaba (cada entrada empezaba de cero).
// Ahora el catálogo rescatado vive 30 minutos en el almacén, la galleta
// «inútil» se recuerda una hora (sin reintentos vanos: directo a la
// caché, a la portada o a la ventanita), y una vez por hora el plugin
// pregunta al sitio si sus imágenes se sirven a un pedido SIN
// presentarse — la prueba que separa «el sitio niega la imagen al
// pintor de Kino» de cualquier otra causa del lector en blanco.
// v0.4.18 — la quinta prueba enseñó dónde vive el candado y dónde no:
// la ventanita de v0.4.17 cargó la portada del sitio COMPLETA (portadas
// y todo, sin pedir revisión) y no dejó galleta ninguna — en la portada
// no hay revisión que pasar; los 403 viven solo en las dos páginas de
// listas. Así que la ventanita abre ahora LA PÁGINA BLOQUEADA (el
// catálogo), con dos redes: si allí el sitio pide su revisión, la galleta
// llega; y venga o no, Kino entrega el HTML de la página cargada y las
// tarjetas se leen de él. Además la portada del sitio trae su propia
// sección de populares: se lee primero, sin ventanita, con caché de
// media hora para no repetir intentos en vano.
// v0.4.17 — la cuarta prueba real trajo dos verdades. La buena: las
// imágenes SÍ bajan cuando se piden con cara de navegador («Little
// Bully»: 26 de 26 páginas medidas). La amarga: Kino las mide bien
// pero al DIBUJARLAS no puede presentarse ante el sitio (su pintor de
// imágenes no manda Referer) y el sitio las niega: páginas en blanco.
// Y la ventanita de la revisión no apareció porque Kino solo la abre
// cuando la PERSONA toca algo, nunca en una carga de fondo como la
// portada. Esta versión pone la ventanita al alcance del dedo: si las
// populares vienen bloqueadas, la portada muestra un botón «Mangas.in
// pide su revisión» que abre la ventanita (toque de la persona:
// contexto legal), pasa la revisión una vez y recarga. El Registro
// cuenta ahora el porqué de CADA imagen que no baje (de cualquier
// casa, no solo las de Mangas.in) y en qué casa vive cada página del
// lector. Y si un capítulo de Mangas.in llega sin ninguna página
// entregada, el lector lo DICE en vez de mostrar un silencio blanco.
// v0.4.16 — la receta de LectorXd (v0.4.9) llega a Mangas.in: cuando el
// sitio le cierra la puerta a esta conexión en sus páginas de listas
// (el 403 del catálogo y de las populares en la prueba real), Kino abre
// su ventanita de navegador para pasar la revisión una vez y las
// peticiones viajan desde entonces con esa galleta de acceso. Y las
// imágenes de los capítulos, que el sitio no entregaba ni para medirlas,
// se piden ahora con cara de navegador (Referer de la casa, disfraz
// móvil y la galleta si ya se ganó) y, si alguna no baja, el Registro
// anota el PORQUÉ (permiso, 403, conexión…) y en qué casa vive: así se
// afina con datos y no con adivinanzas.
// v0.4.12 — vincular a mano: los títulos de traductor no se acaban
// nunca (cada serie nueva trae el suyo), así que el toque en una
// serie de AniList abre una pantalla de vinculación: se elige la
// fuente, se busca con el título en español TAL COMO LO MUESTRA esa
// fuente y al tocar la serie correcta queda vinculada para siempre
// con los ids exactos de AniList y MAL. Y el buscador de LectorXd
// deja de esconder las series +18: sin el filtro «adulto seguro» el
// catálogo las entrega y se pueden encontrar, leer y vincular.
// v0.4.11 — títulos de traductor: las fuentes en español bautizan sus
// series a su manera («La Academia está condenada») y ese nombre no
// existe en AniList ni en MAL, aunque la serie sí esté allí con su
// nombre original. Ahora el aviso a AniTrack consulta un mapa de
// equivalencias verificado a mano (solo ids comprobados, serie por
// serie) antes de buscar por título; y las series +18 también se
// buscan en MangaDex, que las guarda aparte pero con los mismos
// enlaces exactos a los catálogos.
// v0.4.10 — el catálogo y el buscador de LectorXd sirven sus tarjetas en
// una cuadrícula propia ("manga-grid", el marcado que leen las demás
// apps del sitio): ahora también se leen así, con el cierre de cada
// enlace respetado y el título aceptado en cualquier encabezado. Si la
// página no trajera ni eso, el registro anota qué encontró, para afinar
// con datos y no con adivinanzas. Y el aviso a AniTrack gana una segunda
// oportunidad: los títulos con adornos «(Sin Censura)» se reintentan sin
// el adorno en MangaDex, que los guarda limpios.
// v0.4.9 — cuando LectorXd le cierra la puerta a la conexión de la
// persona (el 403 que no se va; la portada carga porque la sirve la
// caché del propio filtro), Kino abre una ventanita de navegador real
// sobre el sitio: la revisión se pasa una vez y la galleta de acceso
// viaja desde entonces con cada petición, junto con el disfraz exacto
// del navegador que la ganó (Cloudflare las amarra juntas).
// v0.4.8 — el +18 de LectorXd es un aviso tapado: sin sesión el sitio ya
// entrega la lista de capítulos y las páginas debajo del aviso (verificado
// en una serie +18 real), y ahora el plugin las lee como hacen otras apps.
// v0.4.7 — el filtro anti-bots de LectorXd y MangaOni entra y sale: las
// peticiones ahora se reintentan (otro disfraz de navegador, la dirección
// www del sitio y una pequeña espera entre intentos) antes de rendirse.
// Fuentes: LeerCapitulo, LectorXd, MangaDex, InManga y MangaOni.
// Requiere Kino 0.9.74 o superior (apiVersion 14, capability "screen").
// Lector nuevo para Kino 0.9.81: páginas a ancho completo sin recortes
// (Image fit "width" + aspect de la proporción medida) y modo páginas
// (widget pages, de 2 a 250, con barra de progreso y zoom por página).
// Las dos son aditivas: un Kino más antiguo lo ignora y sigue con la
// tira vertical de siempre, sin queja ni rechazo.

// v0.5.11 — LA OPCIÓN A «EL TOQUE ELEGANTE» (petición de la persona, 16
// dic): la misma pantalla de siempre con las piezas finas del lienzo de
// Kino, estilo app de manga, SIN perder nada: (1) PORTADAS
// PROTAGONISTAS — las tarjetas de TODOS los rieles (Populares,
// Recién actualizados, Actualizados, Series añadidas, Scans, Seguir
// leyendo, Lo que sigo, relacionados y autor) pasan de 120 a 148 dp de
// ancho: la portada manda, como en las apps bonitas de referencia;
// la cuadrícula y el lector quedan intactos. (2) ENCABEZADOS CON
// CONTADOR-BADGE — todos los rieles estrenan el encabezado de la casa
// (título + Badge con el número de series), el mismo que ya lucían
// «Lo que sigo» y «Seguir leyendo». Mismas llaves, mismos eventos,
// misma dieta de nodos (tope 12 por riel, lección 0.4.89), mismas
// secciones y orden: nada se pierde.

// v0.5.13 — LA OPCIÓN B «PORTADAS QUE SÍ SE VEN» (20 dic 2026): la
// 0.5.11 puso 148 dp de ancho y las portadas DESAPARECIERON: 148 no es
// token de la escala de Kino (16|24|32|40|48|64|80|96|120|160|200|240|
// 320|400|480|640 — kino.d.ts, KinoScreenSize) y un token inválido se
// DESCARTA EN SILENCIO: la imagen quedaba sin ancho en el eje infinito
// del riel y el pintor no la dibujaba (la cura de la 0.5.12 fue volver
// a 120). La Opción B hace bien lo que la A intentó: (1) PORTADAS
// PROTAGONISTAS de verdad — 160 dp en el teléfono y 200 en TV/escritorio
// (ambos tokens VÁLIDOS de la escala; el patrón responsive
// { compact, expanded } ya lo usa la pantalla de detalle desde la
// 0.4.x), en las tarjetas de riel (posterCard) y en «Para ti»
// (paraCard); aspecto 2:3, fit cover y focus top intactos. (2)
// ENCABEZADOS UNIFORMES — «Para ti» y «Series de X» se suben al mismo
// encabezado con insignia de los rieles (Row título h3 + Badge), el
// estilo de las apps de manga de referencia. Mismas llaves, mismos
// eventos, mismas secciones y orden, dieta de nodos intacta (los
// agregados son 4 nodos chicos).

// MangaTrack v0.8.0 «LA CASA DE PELÍCULA» — la interfaz COMPLETA al
// estilo de los plugins de video de la persona (Fylmo, TeleLatino,
// MegaVideo), no solo las portadas: (1) hero de PELÍCULA a todo el
// ancho (heroFullDe) con el título montado sobre la imagen y sus dos
// botones; (2) los chips de géneros suben recién bajado del hero con
// la puerta «Adultos +18»; (3) orden de película (Top 10 tras los
// chips, servicio al final); (4) «Ver más» en cada encabezado; (5)
// las pantallas internas visten lo mismo; (6) los rieles de
// actualizados ahora en cuadrícula de 3 («recién agregadas»).

// MangaTrack v0.8.1 «LAS BARRAS DE PELÍCULA» — la barra de arriba
// fusionada con la de Kino en UNA sola (mergeWithKinoBar + flechita
// atrás que cierra de verdad), pintada del color primario del tema,
// con el selector de fuente y la puerta 18+ como PÍLDORAS (la del 18+
// se rellena cuando el modo está encendido); la barra de abajo con la
// boletera (movie) en Inicio y la INSIGNIA EN VIVO de la Estantería
// (cuántas series guardadas hay hoy).

// MangaTrack v0.8.2 «LA BARRA GEMELA» — la barra de abajo al estilo de
// la de arriba: la NavigationBar nativa de Kino (que el contrato no
// deja pintar) se RETIRA y el plugin dibuja la suya: verde del color
// primario del tema, la pestaña activa como PÍLDORA RELLENA y la
// insignia roja de favoritos en la Estantería. El cuerpo de cada
// pestaña viaja en un Scroll flex:1 (la forma oficial del contrato
// para contenido fijo abajo). navItemsDe queda definido sin usos: es
// el camino de reversión a la barra nativa.

// 0.8.8 «EL BUSCADOR Y LA BARRA»: el buscador vacío curado de raíz (los
// resultados viajaban ANIDADOS entre los hijos del Column y el pintor no
// aplana: nunca se dibujaban), la barra de abajo FLOTANTE en cápsula, la
// portada del detalle HORIZONTAL a todo el ancho, y los dos
// INVALID_OUTPUT del monitor curados (kino.error sin throw y poster/ref
// del widget sin sanéar).
// 0.8.9 «EL TOQUE DE ORO»: la barra flotante de verdad A LO ANCHO (la
// Card pinta la cápsula entera de azul y la fila `fill: true` reparte
// las pestañas de lado a lado: en la 0.8.8 el Row se quedaba con el
// ancho de su contenido y a la derecha quedaba el pedazo oscuro de la
// superficie de la Card), la portada del detalle COMPLETA (`contain`:
// sin recortes, la portada entera centrada), el buscador con HISTORIAL
// de búsquedas y sugerencias al abrirlo, y «Para ti» reencarnado: rota
// en CADA apertura sin tocar «Buscar de nuevo», excluye lo que ya está
// en tu biblioteca, las recomendaciones de la comunidad ganan puntos
// por afinidad de géneros, y si SusejingIA está a mano, la IA reordena
// el pozo y escribe su porqué en cada tarjeta.
// 0.8.10 «EL RANGO LARGO»: el buscador PAGINA («‹ Anterior / Siguiente
// ›», hasta donde llegue la búsqueda: MangaDex, InManga, MangaBall,
// ManhwaWeb, LeerCapitulo y LectorXd con páginas de verdad; Mangas.in,
// MangaOni y ShadeManga no exponen páginas y quedan honestas en una),
// «Para ti» a prueba de tropiezos (AniList caído o lento ya no deja la
// pantalla cerrada: se abre con lo último guardado, la base se rescata
// con tope de tiempo y cada etapa avisa al Registro dónde falló) y la
// pantalla de Recomendaciones IA abre CON la respuesta en la mano (el
// toque espera a SusejingIA, y la pantalla de carga gana su botón
// Reintentar: nunca más un «Pidiendo…» sin salida).
// 0.8.13 «EL PINYIN QUE NADIE ADIVINA»: la lección de «Juese Daolü
// Dou Shuo Wu Huang Tizhi Wudi»: AniList guarda los manhuas chinos
// bajo su romanización y a veces lleva tonos. DOS cosas: (1) el
// buscador de la sección AniList reintenta UNA vez con el título
// PLANO (sin acentos ni tonos) cuando el título tal cual no dio nada
// («Juese Daolü…» buscado tal cual podía quedar en cero); (2)
// normTituloMD también aplana los tonos del pinyin, igual que AniTrack
// 0.15.17, para que los calces de vinculación no fallen por un ü o un
// ǔ.
// 0.8.12 «EL VINCULADOR COMPLETO»: la vinculación a mano queda TODA
// aquí (el formulario que se estrenó en la pantalla de AniTrack se
// retira en su 0.15.16: ya vivía aquí y enseñaba los pares por la
// puerta «aprender»). Y dos huecos cerrados en la búsqueda manual de
// la pantalla de vincular: (1) usaba la búsqueda LIMPIA (sin +18)
// mientras el flujo automático busca con +18 — un manhwa +18 jamás
// salía al buscarlo a mano; ahora las dos usan buscarVincular. (2)
// Si la fuente elegida no tiene la serie, MangaDex se prueba SOLO
// una vez con el mismo título y sus resultados llegan etiquetados
// «En MangaDex»: la más ancha sin cambiar la fuente a mano.
// 0.8.11 «LA RESPUESTA RÁPIDA»: NINGÚN evento se pasa del presupuesto
// de 20 s de Kino (la lección del «tumbó el plugin»: el armado de
// «Para ti» corría 30-40 s y Kino derribaba la pantalla): todas las
// carreras quedan en 13 s y si algo tarda, se abre con lo guardado y
// el Registro cuenta qué se quedó lento. Y la IA lee los gustos de
// VERDAD: favoritos, colecciones e historial (antes solo favoritos,
// y quien guarda todo en colecciones recibía los populares de siempre).
// 0.8.14 «LAS SECCIONES CON PÁGINAS»: cada «Ver más» del Inicio y el
// «Catálogo completo» estrenan la fila de paginación del buscador
// («‹ Anterior / Página N / Siguiente ›») en TODAS las fuentes.
// Antes la pantalla de un riel era una ventana de 24 con botones
// «Series anteriores/siguientes» + «Cargar más del sitio»; ahora es
// PÁGINAS: «Anterior» y «Siguiente» por lo ya cargado son
// instantáneos (sin red) y, al llegarse al final de lo cargado,
// «Siguiente» pide la siguiente página del sitio si la fuente la
// tiene (la vieja lógica de cargarRiel, intacta, ahora viaja detrás
// del botón). Cada «Ver más» abre su sección en la página 1, el fin
// sigue siendo honesto («Es todo lo que esta sección trae.» cuando
// la fuente ya no tiene más) y los rieles locales (historial, «Lo
// que sigo», «Series añadidas») pagan igual, hasta donde lleguen.
// 0.8.15 «EL EXPORT PERDIDO»: la 0.8.14 salió con TODA la paginación
// pero con el «export» de screenEvent comido por el inserto de la
// función nueva (quedaba «export // comentario…» y el export se pegaba
// a catalogoSiguiente): el plugin no cargaba en Kino («le falta
// screenEvent»). Esta versión restaura el export donde va y no toca
// nada más.
// 0.8.16 «LA PÁGINA QUE REFRESCA»: el catálogo de LeerCapitulo se
// repetía al cambiar de página: el sitio trae 30 series por página
// pero la ventana era de 90, así que «Siguiente» caía de nuevo en las
// de arriba. Ahora la PÁGINA de la pantalla es la PÁGINA DEL SITIO
// (30 en el catálogo; en los rieles, las «marcas» de cada tanda que
// trajo la fuente): «Siguiente» que pide al sitio salta directo a la
// tanda nueva, sin repetir nada. Y exploración de las tres casas:
// Mangas.in estrena Género/Estado/Tipo en su Catálogo completo (su
// búsqueda avanzada real: POST /advSearchFilter con _token, opciones
// refrescadas cada semana), ManhwaWeb gana el orden «Más leído»
// (order_item=vistos, probado en vivo) y su «Lo más leído» ya pagina
// por la biblioteca; los populares de ShadeManga son lista fija por
// diseño de su API (sus recientes sí pagan, como siempre).
// 0.8.17 «ZONATMO Y EL SALTO DEL FEED»: tres curas del teléfono y la
// décima fuente. (1) Los desplegables de Género/Estado/Tipo de
// Mangas.in nunca llegaban porque su página de búsqueda avanzada cae
// en la revisión de Cloudflare cuando se pide directa: ahora viaja
// con el mismo respaldo del catálogo (la ventanita de rescate la
// abre, la persona pasa la revisión una vez y las opciones quedan
// guardadas una semana). (2) Los rieles que «seguían sin mostrar
// todo»: «Actualizados de Mangas.in» y «Series añadidas» de
// LeerCapitulo continúan por el catálogo/feed del sitio, las
// populares de Mangas.in y LeerCapitulo también, y los feeds que
// repiten series ya no mueren a la segunda página: si una tanda no
// trae nada nuevo, se SALTA a la siguiente página del sitio (hasta 3
// saltos) antes de declarar el fin. (3) ZONATMO (zonatmo.to), la casa
// ORIGINAL de las que dicen «TMO» (la que fue TuMangaOnline;
// lectortmo, zonatmo.org y zonatmo.net son clones): estrenó API JSON
// en /wp-api/api con populares del mes, listado con filtros, ficha,
// capítulos paginados y lector por cdn.zonatmo.to — su lado SFW
// (erotic=0, como MangaOni con adulto=false; el +18 de la casa sigue
// en TMOHentai).
const VERSION = "0.9.6";
// 0.8.22 «EL VECINO DEL INICIO»: Kino 1.2.0 arregló el Inicio del
// teléfono por pestañas y dejó que los plugins aportaran piezas.
// MangaTrack estrena sus SECCIONES DEL INICIO (enhancements["44"],
// capability "homeSections"): «Seguir leyendo» (el historial propio,
// sin red, sin las casas 18+), «Populares de manga» (el riel de la
// fuente activa o MangaDex por seguidores), «Novedades de manga»
// (el riel de recientes o MangaDex por último capítulo) y la PORTADA
// de la pestaña Manga («Sigue leyendo» con la última serie tocada o
// lo más popular del día, sobre un degradado cálido del dibujo 44).
// Ningún toque despierta al plugin: son puro go a la ficha (route
// detail). Y con las fuentes del apiVersion 44, los títulos de
// sección del plugin estrenan la letra «bangers» (feature-detected
// por caps). La base sigue en apiVersion 35: los Kinos viejos de la
// gente siguen actualizando igual (el bloque 44 se ignora solo).
// 0.8.21 «LA REVISIÓN DEL MODO 18+»: la persona pidió una revisión
// profunda de la sección 18+ (casa por casa, sección por sección) y
// clavó el síntoma con captura: «Populares de TMOHentai» y
// «Recientes de TMOHentai» con el MISMO catálogo (Dog Trick y Una
// mujer fácil de ligar en ambas filas). TRES CURAS. (1) TMOHENTAI
// VUELVE A LA RECETA OFICIAL: la extensión keiyoushi de la casa pide
// la /biblioteca como DOCUMENTO con page + order_item + order_dir
// (leída de su TMOHentaiUnoriginal.kt en el repo de keiyoushi) —
// thHome abandona el XHR del grid, que en el teléfono no distinguía
// creation del orden por defecto, y pide el GET con los parámetros
// exactos de la extensión. (2) LOS RIELES 18+ SIN CLONES: pase lo que
// pase del otro lado, la fila de recientes NUNCA repite lo que la de
// populares ya enseñó — tandas anchas (creation 40 en TMO, newest 40
// en NHentai, 10 gids en hitomi, página siguiente en ExHentai si
// hace falta) y, si después de eso no queda nada distinto, la NOTA
// HONESTA en vez del riel clonado. (3) HITOMI GANA SU FILA DE
// RECIENTES (la única casa que no la tenía: index-all.nozomi, la
// lista cronológica de verdad) y el riel huérfano railCat18 se
// RETIRA (nadie lo abría: la tarjeta del catálogo va a la pantalla
// con filtros; solo gastaba almacén copiando a populares). NHentai y
// ExHentai revisadas casa por casa: catálogo (idioma+orden en NN,
// populares de una página honesta en EX), búsqueda, ficha y lector
// quedan como estaban — ya estaban bien.
// 0.8.20 «LA UNDÉCIMA FUENTE / ZonaTMO.org, la Casa Viva»: la
// continuación natural del capítulo fantasma. zonatmo.to (la casa
// ORIGINAL de la 0.8.17) quedó CONGELADA: sus últimas subidas reales
// son del 8-jun-2026 y su CDN sirve capítulos enteros con el cuerpo
// vacío (la 0.8.19 lo confesaba con la sonda). El ESPEJO
// zonatmo.org sigue VIVO — la persona lo vio con sus ojos: subidas
// del mismo día (Blue Lock 370.5 del 2-dic-2026 por el bot de la
// casa, grupos reales, comunidad activa) — y pidió traerlo. Es la
// undécima fuente: misma plataforma de siempre de TMO, receta de la
// extensión keiyoushi «zonatmoorgunoriginal» — la /biblioteca por su
// ruta XHR (JSON {html} con el grid, como TMOHentai), las recién
// subidas de /ultimas-subidas (filas sin enlace que se resuelven con
// el /api/search/suggest de la casa), fichas /library/<type>/<id>/
// <slug> con .zt-hd__* — y sus otros nombres (p.zt-hd__alt +
// details.zt-hd__alts) viajan como meta.alts, la paridad de la
// 0.8.18: la misma serie marca en AniTrack desde aquí igual que
// desde MangaDex o Mangas Oni —, capítulos li.upload-link con
// data-chapter-number (varios grupos por número: manda el primero) y
// el lector #reader-wrap img.reader-image. Géneros dinámicos de la
// casa (labels gender_<id>) cacheados una semana. Construida a
// ciegas contra esa receta (el .org bloquea el sondeo automatizado
// desde esta casa de pruebas, igual que TMOHentai, que funciona en
// el teléfono): si algo no casa, el Registro queda lleno de huellas
// para afinar sin adivinar.
// 0.8.19 «EL CAPÍTULO FANTASMA»: la persona topó con «¡Mi Hija es un
// Dragón!» en ZonaTMO: la ficha y la lista de capítulos cargan pero
// el lector pintaba TODAS las páginas en negro. Sonda a fondo con la
// API viva: la casa ANUNCIA las páginas (35 en el cap 2, 41 en el
// cap 1…), pero su CDN (cdn.zonatmo.to) devuelve esas imágenes
// VACÍAS — cuerpo sin contenido, ni siquiera un 404 — para TODA la
// subida original del manga (caps 0.00 al 100, del 30-nov-2022);
// solo el cap 0.5 (re-subido el 9-may-2026) sirve imagen. Otras
// series sirven perfecto incluso con capítulos del 2015 (Skill of
// Lure) y 2016 (Star Martial God Technique): el CDN no borra por
// antigüedad — es ESTE manga el que quedó roto en el servidor de la
// casa, y le pasaría igual a cualquier lector (la extensión oficial
// de keiyoushi arma exactamente la misma URL, leída de su código).
// La cura de esta versión no puede inventar las páginas que la casa
// perdió: convierte el fallo mudo en un AVISO HONESTO. ztSondaRoto()
// pide el primer byte de la primera página (Range: bytes=0-0) con la
// presentación de la casa; si el CDN contesta 200 con el cuerpo VACÍO,
// el lector dice qué pasó y qué hacer, en vez de dejar a la persona
// mirando páginas negras sin saber si es su internet, el plugin o el
// manga. Si la sonda rebotara (red, timeout), no se concluye nada y
// el capítulo se sirve como siempre: el aviso solo sale con prueba.
// 0.8.18 «LOS OTROS NOMBRES DE ZONATMO»: la observación de la persona
// clavó la causa raíz de por qué la misma serie marca en AniTrack
// desde MangaDex o Mangas Oni pero no desde ZonaTMO: esas fuentes
// mandan los OTROS NOMBRES de la serie (inglés, original, romaji) y
// AniTrack los prueba cuando el título en español no da con nadie;
// ZonaTMO mandaba SOLO su título (muchas veces traducido a máquina y
// distinto del oficial). Su API ya trae esos nombres en la ficha
// (alt_titles: inglés/coreano/original; synonyms) y ztSerie no los
// leía. Ahora viajan como meta.alts (limpios, sin el propio título,
// sin repetidos, hasta 4) y AniTrack los recibe igual que desde
// cualquier otra fuente. Para las series oscuras cuya ficha en
// ZonaTMO no trae nombres alternativos, AniTrack 0.15.19 ya las
// cubre con su mapa verificado.
// v0.8.10 — espera larga por TROZOS: kino.sleep solo acepta 0..5000 ms,
// así que las carreras de 8/12/20/40 s esperan en cuotas de 5 s (una
// cuota que falle por límite ya no revienta la carrera entera).
async function mtEspera(ms) {
  let falta = Math.max(0, ms | 0);
  while (falta > 0) {
    const trozo = falta > 5000 ? 5000 : falta;
    await kino.sleep(trozo);
    falta -= trozo;
  }
  return null;
}
// 0.8.7 «LA PROPINA»: botón «Donar» en el Inicio, bajo el destacado de
// hoy, como la casa de Kinora — abre el Ko-fi de Susejing y Kino pide
// confirmación antes de salir al enlace.
// 0.8.6 «EL CANDADO VIVO»: la verificación vale ~24 h y se re-chequea con la bóveda de Kino (vault). Quien sale del grupo de Telegram queda fuera en máximo un día.
// ── El candado de Telegram (capacidades «identity» y «vault», Kino 0.9.90+) ───────────────
// MangaTrack solo funciona para quien está en el grupo de Kino en Telegram
// (t.me/Kinoapptv). Kino mismo lo exige al instalar o actualizar este plugin,
// y aquí se comprueba con la bóveda de Kino (kino.vault): la verificación
// vale ~24 h, se re-chequea sola y quien sale del grupo queda fuera en
// máximo un día; sin ella, el contenido queda cerrado con un mensaje que
// dice cómo activarlo.
var SJTG_GRUPO = 'https://t.me/Kinoapptv';
var SJTG_KEY = 'sjTg:mangatrack:v1';
var SJTG_NOMBRE = 'MangaTrack';
var SJTG_TTL = 24 * 60 * 60 * 1000; // el candado vivo: la verificación vale ~1 día y se re-chequea con la bóveda
function sjTgOk() {
  try {
    var v = JSON.parse(kino.storage.get(SJTG_KEY) || 'null');
    return !!(v && typeof v.id === 'string' && v.id && typeof v.at === 'number' && (Date.now() - v.at) < SJTG_TTL);
  } catch (e) { return false; }
}
function sjTgGuardar(id) {
  try { kino.storage.set(SJTG_KEY, JSON.stringify({ at: Date.now(), id: String(id) })); } catch (e) { /* almacen lleno: se vuelve a verificar */ }
}
function sjTgVaultHay() {
  return typeof kino.vault === 'object' && !!kino.vault && typeof kino.vault.get === 'function';
}
async function sjTgVerificar() {
  // La verificación de verdad: la bóveda de Kino solo sirve el secreto a quien
  // está en el grupo de Telegram (membresía viva; una copia sin grupo da not_member).
  if (!sjTgVaultHay()) return { ok: false, razon: 'antigua' };
  try {
    await kino.vault.get();
    sjTgGuardar('miembro');
    return { ok: true };
  } catch (e) {
    var c = e && e.code ? String(e.code) : '';
    if (c === 'not_found') { sjTgGuardar('sinsecreto'); return { ok: true }; } // el autor aún no registró el secreto: paso en tránsito
    if (c === 'not_member') return { ok: false, razon: 'salio' };
    if (c === 'permission_denied') return { ok: false, razon: 'permiso' };
    if (c === 'not_available') return { ok: false, razon: 'vincular' };
    if (c === 'rate_limited' || c === 'unavailable') return { ok: false, razon: 'calma' };
    return { ok: false, razon: 'otro' };
  }
}
async function sjTgVivo() {
  // Para lo que Kino llama sin la persona (Inicio, puertas, widgets): si la
  // verificación venció, prueba la bóveda (Kino sirve la copia validada de 24 h
  // del aparato, que se renueva sola y se borra si la membresía viva falla).
  if (sjTgOk()) return true;
  if (!sjTgVaultHay()) return false;
  try {
    await kino.vault.get();
    sjTgGuardar('miembro');
    return true;
  } catch (e) {
    var c = e && e.code ? String(e.code) : '';
    if (c === 'not_found') { sjTgGuardar('sinsecreto'); return true; }
    return false;
  }
}
function sjTgPorton() {
  return kino.error('auth_required', SJTG_NOMBRE + ': sin verificar en Telegram', { userMessage: SJTG_NOMBRE + ' solo funciona estando en el grupo de Kino en Telegram. Abre ' + SJTG_NOMBRE + ' desde el menú y toca «Verificar ahora» para activarlo.' });
}
function sjTgVista(razon) {
  var t = {
    antigua: ['Este Kino es muy viejo para verificar Telegram: actualiza Kino y vuelve a abrir ' + SJTG_NOMBRE + '.', 'This Kino is too old to verify Telegram: update Kino and reopen ' + SJTG_NOMBRE + '.'],
    vincular: ['Vincula tu Telegram en Kino para usar ' + SJTG_NOMBRE + ': se abre la hoja de Kino, el bot te invita al grupo y, al volver, toca «Verificar ahora».', 'Link your Telegram in Kino to use ' + SJTG_NOMBRE + ": Kino's sheet opens, the bot invites you to the group, then tap \"Verify now\"."],
    permiso: ['Activa «Dejar que sepa mi usuario de Telegram» en Ajustes ▸ ' + SJTG_NOMBRE + ' y toca «Verificar ahora».', 'Turn on "Let it know my Telegram user" in Settings ▸ ' + SJTG_NOMBRE + ' and tap "Verify now".'],
    salio: ['Ya no estás en el grupo de Kino: vuelve a unirte en t.me/Kinoapptv y toca «Verificar ahora».', "You are no longer in Kino's group: join again at t.me/Kinoapptv and tap \"Verify now\"."],
    calma: ['Kino pide un momento de calma: espera un poco y vuelve a tocar «Verificar ahora».', 'Kino asks for a moment: wait a bit and tap "Verify now" again.'],
    otro: ['No se pudo verificar ahora: revisa tu internet y vuelve a tocar «Verificar ahora».', 'Could not verify now: check your internet and tap "Verify now" again.'],
    rara: ['Kino no entregó la identidad completa: vuelve a tocar «Verificar ahora».', 'Kino did not return a full identity: tap "Verify now" again.']
  }[razon] || ['Este plugin solo funciona estando en el grupo de Kino en Telegram.', "This plugin only works for members of Kino's Telegram group."];
  var botones = [
    { type: 'ElevatedButton', key: 'sjTgVerificarBtn', icon: 'check_circle', labelText: 'Verificar ahora', labelTextEn: 'Verify now', onPressed: { event: 'sjTgVerificar' } },
    { type: 'Button', key: 'sjTgUnirmeBtn', variant: 'secondary', labelText: 'Unirme al grupo de Kino', labelTextEn: "Join Kino's group", onPressed: { go: { url: { href: SJTG_GRUPO, title: 'Vas a salir al grupo de Telegram de Kino' } } } }
  ];
  try {
    if (typeof kino.pluginApiVersion === 'number' && kino.pluginApiVersion >= 29) {
      botones.push({ type: 'Button', key: 'sjTgRelinkBtn', variant: 'secondary', labelText: 'Pantalla de Telegram de Kino', labelTextEn: 'Kino Telegram screen', onPressed: { go: { relinkTelegram: true } } });
    }
  } catch (e) { /* sin pluginApiVersion: los otros dos botones bastan */ }
  return {
    type: 'Scaffold', key: 'sjTgCandado',
    body: { type: 'SingleChildScrollView', key: 'sjTgScroll', children: [{ type: 'Column', key: 'sjTgCol', mainAxisAlignment: 'center', crossAxisAlignment: 'center', padding: 24, gap: 14, children: [
      { type: 'Icon', key: 'sjTgIcono', name: 'send', color: 'primary' },
      { type: 'Text', key: 'sjTgTitulo', style: 'h3', text: 'Verificación de Telegram', textEn: 'Telegram verification' },
      { type: 'Text', key: 'sjTgMsj', style: 'p', text: t[0], textEn: t[1] },
      { type: 'Text', key: 'sjTgNota', style: 'caption', color: 'muted', text: 'El plugin comprueba con Kino, más o menos una vez al día, que sigues en el grupo de Telegram de Kino (t.me/Kinoapptv).', textEn: "The plugin checks with Kino, about once a day, that you are still in Kino's Telegram group (t.me/Kinoapptv)." },
      { type: 'Column', key: 'sjTgBotones', gap: 10, crossAxisAlignment: 'center', children: botones }
    ] }] }
  };
}

const BASE = "https://www.leercapitulo.co";   // base de los helpers de LeerCapitulo
// Capítulos que se muestran a la vez en el detalle de una serie (una
// "ventana"): el estado de una pantalla de Kino admite 64 KB y una
// serie larga no cabe entera. Con la lista completa guardada en el
// almacén, los botones "más antiguos/recientes" van pasando de ventana
// en ventana (VENTANA_CAPS por vez), hasta 600 capítulos guardados:
// v0.4.4 — el almacén del plugin tiene tope (256 KB) y 1200 capítulos
// por serie lo llenaba sin aviso; 600 cabe holgado y el resto se
// pagina desde el sitio igual que siempre.
const VENTANA_CAPS = 300;
const TOPE_CAPS_SERIE = 600;
const MAX_CAPS = 490;              // capítulos por serie en LeerCapitulo
const MAX_CAPS_LX = 300;           // en LectorXd (URLs más largas, estado 64 KB)

// Dos fuentes, cada una con su propio scraping: la activa se guarda en
// el almacenamiento ("fuente") y las tarjetas de arriba de la portada
// la cambian.
const FUENTE_DEFECTO = "leercapitulo";
const FUENTES = [
  { id: "leercapitulo", nombre: "LeerCapitulo", base: "https://www.leercapitulo.co" },
  { id: "lectorxd", nombre: "LectorXd", base: "https://lectorxd.com" },
  { id: "mangadex", nombre: "MangaDex", base: "https://api.mangadex.org" },
  { id: "inmanga", nombre: "InManga", base: "https://inmanga.com" },
  { id: "mangaoni", nombre: "MangaOni", base: "https://manga-oni.com" },
  { id: "mangasin", nombre: "Mangas.in", base: "https://m440.in" },
  { id: "manhwaweb", nombre: "ManhwaWeb", base: "https://manhwaweb.com" },
  // v0.4.92 — la octava fuente: MangaBall, API JSON oficial /api/v1/.
  { id: "mangaball", nombre: "MangaBall", base: "https://mangaball.com" },
  // v0.4.95 — la novena fuente: ShadeManga, API JSON propia
  // /api/series-locales/ (mapeada de la extensión de keiyoushi y
  // verificada en vivo). La web tiene front de login con verificación
  // anti-bot, PERO su API responde abierta: ni muro ni ventanita.
  { id: "shademanga", nombre: "ShadeManga", base: "https://shademanga.com" },
  // v0.8.17 — la décima fuente: ZonaTMO, la casa ORIGINAL (la que fue
  // TuMangaOnline; los demás dominios son clones). Su API JSON vive en
  // /wp-api/api (receta de la extensión oficial multisrc zonatmo de
  // keiyoushi) y sus páginas se sirven de cdn.zonatmo.to.
  { id: "zonatmo", nombre: "ZonaTMO", base: "https://zonatmo.to" },
  // v0.8.20 — la undécima fuente: ZonaTMO.org, el ESPEJO VIVO de la
  // casa (zonatmo.to, la original, quedó congelada en jun-2026 y su
  // CDN sirve capítulos vacíos; el .org sigue subiendo capítulos al
  // día, verificado en vivo el 31-dic-2026). HTML clásico de la
  // plataforma (biblioteca XHR + /ultimas-subidas + suggest), la
  // receta de la extensión keiyoushi zonatmoorgunoriginal.
  { id: "zonatmoorg", nombre: "ZonaTMO.org", base: "https://zonatmo.org" },
];

// v0.4.105 — LA SECCIÓN 18+ (petición del 29 nov, con la captura de la
// portada): un segundo selector «18+» en la barra, hermano del selector
// de fuentes, con SUS fuentes adultas: Hitomi, TMOHentai, NHentai y
// ExHentai. Elegir una viste el Inicio con SOLO esa fuente (mismo
// modelo que el selector normal: la fuente normal queda intacta) y
// volver es tocar el selector normal y elegir cualquiera. Cada una
// viaja con su prefijo de URL exclusivo (/hn/, /th/, /nn/, /ex/), así
// favoritos, historial y colecciones saben a quién pedirle, igual que
// con /oni/, /ms/, /mw/, /mb/ y /sm/. El vigía y AniTrack pasan de
// largo en estas fuentes (el hentai no se marca en AniList).
const FUENTES18 = [
  { id: "hitomi", nombre: "Hitomi", base: "https://hitomi.la" },
  { id: "tmohentai", nombre: "TMOHentai", base: "https://tmohentai.app" },
  { id: "nhentaito", nombre: "NHentai", base: "https://nhentai.to" },
  { id: "exhentai", nombre: "ExHentai", base: "https://exhentai.org" },
];

function fuente18PorId(id) {
  for (let i = 0; i < FUENTES18.length; i++) if (FUENTES18[i].id === id) return FUENTES18[i];
  return FUENTES18[0];
}

function esFuente18(id) {
  for (let i = 0; i < FUENTES18.length; i++) if (FUENTES18[i].id === id) return true;
  return false;
}

// v0.4.112 — filtros del catálogo 18+ (el método ShadeManga).
// TMOHentai comparte la plataforma nueva de TMO (la misma /biblioteca
// que zonatmo.org): sus parámetros verificados en la extensión de
// referencia keiyoushi ZonaTmoOrgUnoriginal (Filters.kt): order_item
// (likes_count, alphabetically, score, creation, release_date,
// num_chapters), type, demography, status. El idioma NO aparece en
// ninguna de las dos extensiones: no se ofrece hasta confirmarlo.
const ORDEN_TH = [
  ["likes_count", "Más me gusta"], ["creation", "Recientes"],
  ["score", "Puntuación"], ["num_chapters", "Más capítulos"],
  ["release_date", "Fecha de estreno"], ["alphabetically", "A-Z"]];
const TIPOS_TH = [["", "Cualquier tipo"], ["manga", "Manga"], ["manhua", "Manhua"],
  ["manhwa", "Manhwa"], ["webtoon", "Webtoon"], ["novel", "Novela"],
  ["comic", "Comic"], ["one_shot", "One shot"], ["doujinshi", "Doujinshi"], ["oel", "OEL"]];
const DEMO_TH = [["", "Cualquier demografía"], ["seinen", "Seinen"], ["shoujo", "Shojo"],
  ["shounen", "Shonen"], ["josei", "Josei"], ["kodomo", "Kodomo"]];
const ESTADOS_TH = [["", "Cualquier estado"], ["ongoing", "En emisión"],
  ["completed", "Completado"], ["ended", "Finalizado"], ["hiatus", "En pausa"],
  ["cancelled", "Cancelado"]];
// hitomi: las áreas nozomi exactas (receta Aidoku multi.hitomi +
// ozonezone edge-hitomi getNozomiUri): índice = index-<idi>.nozomi
// (recientes de verdad) y popular/<clave>-<idi>.nozomi (today, week,
// month, year, published). El idioma va de sufijo SIN «-all» para el
// índice y con guion para los populares (popular/week-spanish.nozomi).
const ORDEN_HN = [
  ["week", "Populares de la semana"], ["today", "Populares hoy"],
  ["month", "Populares del mes"], ["year", "Populares del año"],
  ["published", "Populares de siempre"], ["index", "Recientes"]];
const IDIOMAS_HN = [["all", "Todos los idiomas"], ["spanish", "Español"],
  ["japanese", "Japonés"], ["english", "Inglés"], ["korean", "Coreano"],
  ["chinese", "Chino"]];
// NHentai: su buscador de este espejo no filtra por «language:»
// (verificado: 0 resultados con los dos puntos crudos y codificados),
// pero la página de idioma /language/spanish/ SÍ existe y pagina
// (?page=2 trae otras galerías). Sin sort en esa página: el orden solo
// se muestra cuando el idioma queda en «Todos».
const ORDEN_NN = [["most-favorited", "Populares"], ["newest", "Recientes"]];
const IDIOMAS_NN = [["", "Todos los idiomas"], ["spanish", "Español"],
  ["japanese", "Japonés"], ["english", "Inglés"]];

// El interruptor de la vista 18+ (el selector «18+» de la barra): 1 si
// el Inicio (y el buscador) están viendo la fuente 18+ elegida.
function modo18On() {
  const m = getJson("modo18", 0);
  return m === 1 || m === "1";
}

function fuente18Activa() {
  const id = String(getJson("fuente18", "") || "");
  return fuente18PorId(id);
}

// La fuente que la portada muestra AHORA: la 18+ si el selector «18+»
// está activo, la normal si no. La usan el Inicio y el buscador.
function fuenteVista() {
  if (modo18On()) {
    const f18 = fuente18Activa();
    return Object.assign({}, f18, { es18: true });
  }
  return fuenteActiva();
}

function fuentePorId(id) {
  for (let i = 0; i < FUENTES.length; i++) if (FUENTES[i].id === id) return FUENTES[i];
  return FUENTES[0];
}

function fuenteActiva() {
  const id = getJson("fuente", "") || FUENTE_DEFECTO;
  return fuentePorId(String(id));
}

// La fuente de una serie por la forma de su URL: los favoritos y el
// historial guardan URLs de las dos fuentes y el detalle sabe a cuál
// pedirle la página. LeerCapitulo usa /manga/<id>/<slug>/ (dos pedazos
// tras /manga/) y LectorXd /<tipo>/<slug>/ (uno solo): no chocan.
function fuenteDeUrl(url) {
  const u = String(url || "");
  if (/^[/]manga[/][a-z0-9]{4,}[/][a-z0-9-]+[/]?$/.test(u)) return fuentePorId("leercapitulo");
  if (/^[/](?:manga|manhwa|manhua|one[-_]shot|novela)[/][a-z0-9-]+[/]?$/.test(u)) return fuentePorId("lectorxd");
  // MangaDex guarda sus series como /title/<uuid> (API oficial, sin slugs).
  if (/^[/]title[/][0-9a-f]{8}-[0-9a-f]{4}-/i.test(u)) return fuentePorId("mangadex");
  // InManga: /ver/manga/<slug>/<uuid de la serie>.
  if (/^[/]ver[/]manga[/][a-z0-9-]+[/][0-9a-f]{8}-[0-9a-f]{4}-/i.test(u)) return fuentePorId("inmanga");
  // MangaOni: sus URL llevan el prefijo /oni para no chocar con las de
  // LectorXd, que también usa /manga/<slug>/.
  if (/^[/]oni[/]/.test(u)) return fuentePorId("mangaoni");
  // Mangas.in: sus series se guardan con el prefijo /ms para no
  // chocar con las /manga/<slug>/ de LectorXd y LeerCapitulo.
  if (/^[/]ms[/]manga[/][a-z0-9-]+(?:[/][a-z0-9-]+)?[/]?$/.test(u)) return fuentePorId("mangasin");
  // ManhwaWeb: sus ids son <slug>_<13 dígitos>… pero las series +18
  // rompen esa forma (verificado en vivo: 11 de 32 del feed traen
  // MAYÚSCULAS, guiones bajos en medio e incluso espacios —
  // «I_am_the_only_male…», «Mom_eat_first…», «MONEY_GAME…»). La regla
  // estrecha de antes las rechazaba y el toque no abría NADA; ahora se
  // acepta cualquier id sin barra. Series en /mw/manhwa/ y capítulos en
  // /mw/leer/ (el prefijo /mw evita chocar con las demás fuentes).
  if (/^[/]mw[/](?:manhwa|leer)[/][^/]+_[0-9]{10,}/.test(u)) return fuentePorId("manhwaweb");
  // MangaBall: series en /mb/t/<id> y capítulos en /mb/c/<id> (el id
  // interno de la casa; el prefijo /mb/ es exclusivo, así que el id no
  // necesita forma estricta).
  if (/^[/]mb[/]t[/][^/]+$/.test(u)) return fuentePorId("mangaball");
  // ShadeManga: series en /sm/t/<id numérico>, oneshots externas del
  // catálogo +18 en /sm/x/<smId> y capítulos en /sm/c/<serieId>/<capId>
  // (la API de capítulos pide los DOS ids:
  // /api/series-locales/<serie>/capitulos/<cap>/paginas). Prefijo /sm/
  // exclusivo, sin choque con /ms/ de Mangas.in.
  if (/^[/]sm[/]t[/][^/]+$/.test(u)) return fuentePorId("shademanga");
  if (/^[/]sm[/]x[/][^/]+$/.test(u)) return fuentePorId("shademanga");
  // ZonaTMO: series en /zt/manga/<slug>/ y capítulos en
  // /zt/manga/<slug>/<capSlug>/ (el prefijo /zt/ es exclusivo).
  if (/^[/]zt[/]manga[/][^/]+(?:[/][^/]+)?[/]?$/.test(u)) return fuentePorId("zonatmo");
  // ZonaTMO.org: series en /zo/library/<type>/<id>/<slug>/ y capítulos
  // en /zo/view_uploads/<id>/ (el prefijo /zo/ es exclusivo).
  if (/^[/]zo[/](?:library|view_uploads)[/]/.test(u)) return fuentePorId("zonatmoorg");
  // v0.4.105 — las 18+: Hitomi /hn/g/<gid>, TMOHentai /th/<ruta>,
  // NHentai /nn/g/<gid>/<token>/ y ExHentai /ex/g/<gid>/<token>/
  // (prefijos exclusivos, sin choque con las fuentes normales).
  if (/^[/]hn[/]g[/][^/]+/.test(u)) return Object.assign({}, fuente18PorId("hitomi"), { es18: true });
  if (/^[/]th[/]/.test(u)) return Object.assign({}, fuente18PorId("tmohentai"), { es18: true });
  if (/^[/]nn[/]g[/][^/]+/.test(u)) return Object.assign({}, fuente18PorId("nhentaito"), { es18: true });
  if (/^[/]ex[/]g[/][^/]+[/][^/]+/.test(u)) return Object.assign({}, fuente18PorId("exhentai"), { es18: true });
  return null;
}

// ------------------------------------------------------------------ red

// Disfraces de navegador: LectorXd atiende mejor a un celular y MangaOni
// a un escritorio; cuando el filtro anti-bots se activa, el reintento los
// intercambia para darle al sitio otra cara distinta.
const UA_MOVIL = "Mozilla/5.0 (Linux; Android 13; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36";
const UA_ESCRITORIO = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

async function getHtmlDe(f, path) {
  // Cloudflare (LectorXd y MangaOni) rechaza peticiones sin User-Agent:
  // se envían cabeceras de navegador para que no las confunda con bots
  // (receta verificada en la app de escritorio KageView, que lee ambos).
  const esNube = f.id === "lectorxd" || f.id === "mangaoni" || f.id === "mangasin";
  const hdrs = (f.id === "lectorxd" || f.id === "mangasin")
    ? {
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-419,es;q=0.9",
        "User-Agent": UA_MOVIL,
        Referer: f.base + "/",
      }
    : f.id === "mangaoni"
    ? {
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "es-419,es;q=0.9",
        "User-Agent": UA_ESCRITORIO,
        Referer: f.base + "/",
      }
    : { Accept: "text/html" };
  // MangaOni guarda sus series con el prefijo /oni: al pedir se quita.
  const ruta = f.id === "mangaoni" ? moPath(path) : f.id === "mangasin" ? msPath(path) : path;
  // v0.4.9 — si la persona ya pasó la revisión del filtro en la
  // ventanita de Kino, las peticiones de LectorXd viajan desde el
  // primer intento con esa galleta de acceso y con el disfraz exacto
  // del navegador que la ganó (Cloudflare amarra la galleta a él, así
  // que con galleta ya no se intercambian disfraces: la invalidaría).
  let hdrs0 = hdrs;
  // v0.4.13 — Mangas.in comparte con LectorXd la receta de la galleta
  // de acceso, cada fuente con su llave propia del almacén.
  if (f.id === "lectorxd" || f.id === "mangasin") {
    const g = getJson(f.id === "mangasin" ? "msCookies" : "lxCookies", null);
    if (g && typeof g === "object") {
      const par = [];
      for (const k in g) if (g[k]) par.push(k + "=" + g[k]);
      if (par.length) {
        hdrs0 = Object.assign({}, hdrs, { Cookie: par.join("; ") });
        const ua = getJson(f.id === "mangasin" ? "msUA" : "lxUA", "");
        if (ua) hdrs0["User-Agent"] = ua;
      }
    }
  }
  // v0.4.7 — el 403 del filtro anti-bots de Cloudflare entra y sale (en
  // el registro de la persona LectorXd a veces cargaba y a veces no):
  // ahora se reintenta hasta 3 veces — el 2º intento con el disfraz del
  // otro navegador y el 3º con la dirección alternativa del sitio (www),
  // esperando un poco entre intentos para no parecer un bombardeo. Las
  // demás fuentes siguen con un solo intento, igual que siempre, y un
  // sitio que no responde (timeout) tampoco se martilla.
  let ultimo = 0;   // el último estado que el sitio dio (0: conexión cortada)
  for (let intento = 1; intento <= 3; intento++) {
    const conGalleta = hdrs0 !== hdrs;
    const h = intento === 2 && esNube && !conGalleta
      ? Object.assign({}, hdrs, { "User-Agent": f.id === "lectorxd" ? UA_ESCRITORIO : UA_MOVIL })
      : hdrs0;
    const base = intento === 3 && esNube
      ? (f.id === "lectorxd" ? "https://www.lectorxd.com" : f.id === "mangasin" ? f.base : "https://www.manga-oni.com")
      : f.base;
    const ops = { headers: h, timeoutMs: 12000 };
    if (intento > 1) ops.timeoutMs = 7000;
    let r = null;
    try {
      r = await kino.fetch(base + ruta, ops);
    } catch (e) {
      // La petición ni siquiera recibió respuesta (conexión rechazada,
      // TLS cortado por el filtro anti-bots): queda en el log con su
      // causa y la persona recibe un mensaje honesto. Solo se reintenta
      // el corte rápido (code "network"): un timeout es un sitio caído
      // y no se desbloquea insistiendo.
      log(f.id + " conexión fallida en " + path + " (intento " + intento + "): " + ((e && e.message) || e));
      // v0.4.118 — el corte de Kino por presupuesto del turno («a
      // scheduled job makes at most 10 requests per run») NO se reintenta
      // ni se disfraza: se repropaga tal cual para que el vigía lo vea y
      // termine el turno de inmediato (antes quedaba «conexión cortada»
      // y el turno seguía golpeando con todo rechazado).
      if (e && /10 requests|scheduled job/.test(String(e.message || ""))) throw e;
      if (!esNube || !e || e.code !== "network") {
        // v0.4.73 — LeerCapitulo no muere aquí: el negativo de Kino
        // («host not allowed») entra por esta vía y el puente del
        // traductor lo espera tras el bucle.
        if (f.id === "leercapitulo") { ultimo = 0; break; }
        throw kino.error("network", "conexión: " + ((e && e.message) || e), {
          userMessage: "No se pudo conectar con " + f.nombre + ". Si tu internet va bien, el sitio bloqueó la conexión.",
        });
      }
      ultimo = 0;
    }
    if (r && r.ok) {
      const txt = await r.text();
      // Cloudflare a veces responde 200 con su página de revisión («Just
      // a moment…»): cuenta como bloqueo, no como página buena.
      if (esNube && /just a moment|cf-chl|checking your browser|attention required/i.test(txt.slice(0, 4000))) {
        log(f.id + " página de revisión en " + path + " (intento " + intento + ")");
        ultimo = 403;
      } else {
        if (intento > 1) log(f.id + " cargó en el intento " + intento + ": " + path);
        return txt;
      }
    } else if (r) {
      // El estado se anota en el log: con él se distingue un bloqueo +18
      // (403/451) de una caída real de la red.
      log(f.id + " HTTP " + r.status + " en " + path + " (intento " + intento + ")");
      ultimo = r.status;
      // Solo se reintentan el 403 y el 429 (el filtro anti-bots que va y
      // viene y el «demasiadas peticiones»); el 451 es el bloqueo +18 o
      // legal, y ningún otro estado se desbloquea insistiendo.
      if (!esNube || (r.status !== 403 && r.status !== 429)) {
        // v0.4.73 — un HTTP feo de LeerCapitulo tampoco cierra el turno:
        // el puente del traductor prueba antes del mensaje honesto.
        if (f.id === "leercapitulo") { break; }
        throw kino.error("network", "HTTP " + r.status, {
          userMessage: f.id === "lectorxd" && (r.status === 403 || r.status === 451)
            ? "LectorXd bloqueó la página (HTTP " + r.status + "). Si es una serie +18, la cierra sin cuenta; si no, es su filtro anti-bots. Prueba otra serie."
            : f.id === "mangaoni" && r.status === 403
            ? "MangaOni bloqueó la página (HTTP 403): es su protección anti-bots. Vuelve a intentarlo o prueba otra serie."
            : "No se pudo conectar con " + f.nombre + " (HTTP " + r.status + "). Inténtalo de nuevo.",
        });
      }
    }
    if (intento < 3) await kino.sleep(intento === 1 ? 1200 : 1800);
  }
  // Se agotaron los intentos: queda el mensaje honesto con el último
  // estado que el sitio dio.
  const est = ultimo ? "HTTP " + ultimo : "sin respuesta";
  // v0.4.73 — EL PUENTE DE LEERCAPITULO ante el negativo de Kino. El
  // Registro del teléfono (20 nov) lo cantó:「host not allowed:
  // www.leercapitulo.co」 con el host BIEN puesto en el manifiesto — el
  // mismo mal del almacén de hosts de Kino que ya embistió a ivanime.buzz
  // y donghualife.com (AniJing) y ahora a esta y a api.mangadex.org. El
  // puente que rescató a AniJing sirve igual: la página viaja por el
  // traductor de Google (host permitido — *.translate.goog entra al
  // manifiesto en esta versión y Kino lo aprueba con la lista nueva).
  // Si el sitio de verdad está caído, el puente también irá a parar al
  // mensaje honesto — pero entonces la causa será la web, no el candado.
  if (f.id === "leercapitulo") {
    const puente = "https://www-leercapitulo-co.translate.goog" + path +
      (path.indexOf("?") >= 0 ? "&" : "?") + "_x_tr_sl=auto&_x_tr_tl=es&_x_tr_hl=es";
    log("leercapitulo — Kino negó el directo (" + (ultimo ? "HTTP " + ultimo : "conexión cortada") + "): probando el puente del traductor");
    try {
      const rP = await kino.fetch(puente, { headers: { Accept: "text/html,application/xhtml+xml" }, timeoutMs: 14000 });
      if (rP && rP.ok) {
        const txtP = await rP.text();
        if (txtP && txtP.length > 300) {
          log("leercapitulo — el puente sirvió la página (" + txtP.length + " letras): " + path);
          return txtP;
        }
        log("leercapitulo — el puente no trajo cuerpo aprovechable (" + (txtP || "").length + " letras)");
      } else {
        log("leercapitulo — el puente no sirvió (HTTP " + ((rP && rP.status) || "sin") + ")");
      }
    } catch (ePuente) {
      log("leercapitulo — el puente rebotó: " + ((ePuente && ePuente.message) || ePuente));
    }
  }
  throw kino.error("network", ultimo ? "HTTP " + ultimo : "conexión cortada", {
    userMessage: f.id === "lectorxd"
      ? "LectorXd bloqueó la página (" + est + ") aunque se reintentó con otro disfraz de navegador. Si es una serie +18, la cierra sin cuenta; si no, su filtro anti-bots está activo ahora mismo: prueba otra serie o vuelve en un rato."
      : f.id === "mangaoni"
      ? "MangaOni bloqueó la página (" + est + ") aunque se reintentó: su protección anti-bots está activa ahora mismo. Vuelve en un rato o prueba otra serie."
      : "No se pudo conectar con " + f.nombre + ". Si tu internet va bien, el sitio bloqueó la conexión.",
  });
}

// v0.4.9 — Pasar la revisión de Cloudflare con las manos de la persona.
// Kino abre una ventanita de navegador real sobre la página de la serie:
// la persona la ve, la revisión se resuelve sola o con un toque (a veces
// es marcar un cuadrito), y al tocar "Listo" el plugin recibe la galleta
// de acceso y el disfraz exacto del navegador que la ganó. Una ventana
// por toque, solo tras un toque de la persona (requisito de Kino) y solo
// si este Kino tiene la ventanita disponible. Si la ventana se cierra sin
// resolver nada, devuelve false y sigue el mensaje honesto de siempre.
async function pasarRevision(f, path) {
  if (!kino.visualBrowser || !kino.visualBrowser.available) return false;
  try {
    const r = await kino.visualBrowser.open({
      url: f.base + path,
      title: f.nombre,
      collect: { cookies: ["cf_clearance", "__cf_bm"] },
      userAgent: "browser",
      timeoutMs: 120000,
    });
    const st = (r && r.status) || "sin-respuesta";
    // Las galletas pueden llegar de varias formas según el Kino: todas
    // se normalizan a un objeto {nombre: valor}.
    const g = {};
    const crudas = r && r.cookies;
    if (typeof crudas === "string" && crudas) {
      crudas.split(";").forEach(function (p) {
        const i = p.indexOf("=");
        if (i > 0) g[p.slice(0, i).trim()] = p.slice(i + 1).trim();
      });
    } else if (Array.isArray(crudas)) {
      crudas.forEach(function (c) {
        if (c && c.name && c.value !== undefined) g[String(c.name)] = String(c.value);
      });
    } else if (crudas && typeof crudas === "object") {
      for (const k in crudas) g[k] = String(crudas[k]);
    }
    const nombres = Object.keys(g);
    log("ventana " + f.id + ": " + st + ", galletas " + (nombres.length ? nombres.join(",") : "ninguna"));
    if (st !== "done" || !nombres.length) return false;
    const ck = f.id === "mangasin" ? "msCookies" : "lxCookies";
    if (!setJson(ck, g)) return false;
    if (r.userAgent) setJson(f.id === "mangasin" ? "msUA" : "lxUA", r.userAgent);
    return true;
  } catch (e) {
    log("ventana " + f.id + " falló: " + ((e && e.message) || e));
    return false;
  }
}

async function getHtml(path) {
  return getHtmlDe(fuenteActiva(), path);
}

// v0.4.18 — La ventana de rescate de Mangas.in. La quinta prueba real
// enseñó dos cosas: la portada del sitio NO pide revisión (la ventanita
// de v0.4.17 cargó la portada completa y no dejó galleta: «done, galletas
// ninguna» ×5 — no hay revisión que pasar en la portada), y los 403 viven
// SOLO en las dos páginas de listas. Así que la ventanita abre AHORA LA
// PÁGINA BLOQUEADA (las listas del catálogo) con dos redes: si el sitio
// pide su revisión allí, la persona la pasa y la galleta llega; y venga o
// no galleta, Kino entrega el HTML de la página cargada (collect.html del
// contrato oficial, hasta 2M de caracteres) y las tarjetas se leen aquí.
async function msVentanaRescate(f, manual, ruta) {
  if (!manual && Date.now() - (getJson("msVentanaFallo", 0) || 0) < 3600000) return null;
  setJson("msVentanaFallo", Date.now());
  if (!kino.visualBrowser || !kino.visualBrowser.available) return null;
  try {
    // Sin doneWhen: el botón «Listo» de la barra entrega las galletas y
    // el HTML solo con status «done»; si la galleta nunca llega, la
    // persona toca «Listo» con la página ya cargada y el HTML viaja igual.
    const r = await kino.visualBrowser.open({
      url: f.base + (ruta || "/manga-list?page=1"),
      title: f.nombre,
      collect: { cookies: ["cf_clearance", "__cf_bm"], html: true },
      userAgent: "browser",
      timeoutMs: 120000,
    });
    const st = (r && r.status) || "sin-respuesta";
    const g = {};
    const crudas = r && r.cookies;
    if (typeof crudas === "string" && crudas) {

      crudas.split(";").forEach(function (p) {
        const i = p.indexOf("=");
        if (i > 0) g[p.slice(0, i).trim()] = p.slice(i + 1).trim();
      });
    } else if (Array.isArray(crudas)) {
      crudas.forEach(function (c) {
        if (c && c.name && c.value !== undefined) g[String(c.name)] = String(c.value);
      });
    } else if (crudas && typeof crudas === "object") {
      for (const k in crudas) g[k] = String(crudas[k]);
    }
    const nombres = Object.keys(g);
    const nHtml = (r && typeof r.html === "string" && r.html.length) || 0;
    log("ventana mangasin: " + st + ", galletas " + (nombres.length ? nombres.join(",") : "ninguna") + ", html " + nHtml + " chars");
    if (st !== "done") return null;

    const out = { galleta: false, html: "" };
    if (nombres.length) {
      if (!setJson("msCookies", g)) return null;
      if (r.userAgent) setJson("msUA", r.userAgent);
      out.galleta = true;
    }
    if (nHtml > 500) out.html = r.html;
    if (!out.galleta && !out.html) return null;
    return out;
  } catch (e) {
    log("ventana mangasin falló: " + ((e && e.message) || e));
    return null;
  }
}

// v0.4.20 — «Leer en ventanita»: el diagnóstico de la séptima prueba
// cerró el caso — el sitio de Mangas.in niega sus imágenes a todo
// pedido sin presentación, y el pintor de imágenes de Kino no puede
// presentarse (la solución de verdad le toca a Kino; ya está pedida
// en su repositorio oficial). Mientras llega, el capítulo se puede
// leer en la ventanita de navegador: el navegador del propio sitio
// SÍ se presenta y las imágenes se ven. Abre la dirección real del
// capítulo (quitando el prefijo /ms interno) y espera a que la
// persona termine y cierre; 10 minutos por ventana.
async function msVentanaLeer(ch, f) {
  if (!kino.visualBrowser || !kino.visualBrowser.available) return { st: "sin-ventanita" };
  const urlMs = MS_BASE + msPath(ch.url);
  try {
    const r = await kino.visualBrowser.open({
      url: urlMs,
      title: f.nombre + " · cap. " + ch.num,
      timeoutMs: 600000,
    });
    const st = (r && r.status) || "sin-respuesta";
    log("ventana leer mangasin: " + st);
    return { st: st };
  } catch (e) {
    log("ventana leer mangasin falló: " + ((e && e.message) || e));
    return { st: "error" };
  }
}

// v0.4.19 — La galleta de Mangas.in ganada en la ventanita demostró (sexta
// prueba real: «galletas cf_clearance» en el Registro y las listas
// siguieron contestando 403 una y otra vez) NO abrir las puertas en las
// peticiones del plugin: el sitio la amarra a algo más que al disfraz del
// navegador. Se anota la hora y durante una hora las listas van directo
// a sus atajos (caché, portada del sitio o ventanita), sin repetir los
// seis intentos que ya se saben fallidos.
function msGalletaInutilFresca() {
  return Date.now() - (getJson("msGalletaInutil", 0) || 0) < 3600000;
}

// v0.4.19 — Una pregunta al sitio, una vez por hora: ¿sus imágenes se
// sirven a un pedido SIN presentarse (sin Referer ni disfraz)? El pintor
// de pantalla de Kino no puede presentarse ante el sitio y las páginas

// del lector salen en blanco aunque el plugin las descargue y mida
// perfectamente. Esta prueba separa «el sitio niega la imagen al pintor»
// de cualquier otra causa — lo que decida el Registro irá al reporte.
function msDiagPresentacion(f, etiqueta, url, clave) {
  const kDiag = clave || "msDiag";
  if (!url || Date.now() - (getJson(kDiag, 0) || 0) < 3600000) return Promise.resolve();
  setJson(kDiag, Date.now());
  const pref = kDiag === "mwDiag" ? "MW" : "MS";
  // v0.4.29 — dos sondas por hora: la desnuda (el pintor de Kino) y
  // la presentada (Referer + UA móvil, la receta de scancore). Si la
  // presentada pasa, el lector integrado tiene camino; el Registro lo
  // dirá desde el teléfono.
  const hdrs = { Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
    "User-Agent": UA_MOVIL, Referer: (pref === "MW" ? MW_BASE : MS_BASE) + "/" };
  return kino.fetch(url, {})
    .then(function (r) {
      log(pref + " " + etiqueta + " al desnudo: HTTP " + (r && r.status) + " (" + (r && r.ok ? "sí la sirve" : "la niega") + ")");
    })
    .catch(function (e) {
      log(pref + " " + etiqueta + " al desnudo: no bajó (" + ((e && e.message) || e) + ")");
    })
    .then(function () {
      return kino.fetch(url, { headers: hdrs })
        .then(function (r) {
          log(pref + " " + etiqueta + " con presentación: HTTP " + (r && r.status) + " (" + (r && r.ok ? "sí la sirve" : "la niega") + ")");
        })
        .catch(function (e) {
          log(pref + " " + etiqueta + " con presentación: no bajó (" + ((e && e.message) || e) + ")");
        });
    });
}

// ------------------------------------------------------------- manhwaweb
// v0.4.28 — ManhwaWeb (séptima fuente) por su API pública, la misma
// que lee scancore (api.manhwaweb.com): biblioteca con paginación y
// filtros, series con sus capítulos y capítulos con sus páginas. Sus
// dos quistes: el JSON llega a veces con saltos crudos dentro de las
// cadenas (se limpian antes de parsear) y sus imágenes viven tras un
// filtro que niega al pintor de Kino (img1mw/img2mw — «Sorry, you
// have been blocked», comprobado en vivo); el lector va con la nota
// honesta y el «Leer en ventanita» como en Mangas.in, y el diagnóstico
// por hora dirá desde el teléfono si el muro también corre allí.
const MW_BASE = "https://manhwaweb.com";
const MW_API = "https://api.manhwaweb.com";
const MW_ESTADOS = [["", "Cualquier estado"], ["publicandose", "Publicándose"],
  ["finalizado", "Finalizado"], ["pausado", "Pausado"], ["cancelado", "Cancelado"]];
const MW_TIPOS = [["", "Cualquier tipo"], ["manga", "Manga"], ["manhwa", "Manhwa"], ["manhua", "Manhua"]];
// v0.4.42 — demografías de la API (kodomo no existe allá; shojo sí).
const MW_DEMO = [["", "Cualquier demografía"], ["shonen", "Shonen"], ["seinen", "Seinen"],
  ["shojo", "Shojo"], ["josei", "Josei"]];
// v0.4.42 — los 27 géneros de la API de ManhwaWeb con sus números de
// categoría (el &generes= de /manhwa/library los filtra por número).
const MW_GENEROS = [["", "Todos los géneros"],
  ["3", "Acción"], ["29", "Aventura"], ["18", "Comedia"], ["1", "Drama"],
  ["42", "Recuentos de la vida"], ["2", "Romance"], ["5", "Venganza"], ["6", "Harem"],
  ["23", "Fantasía"], ["31", "Sobrenatural"], ["25", "Tragedia"], ["43", "Psicológico"],
  ["32", "Horror"], ["44", "Thriller"], ["28", "Historias cortas"], ["30", "Ecchi"],
  ["34", "Gore"], ["27", "Girls love"], ["45", "Boys love"], ["41", "Reencarnación"],
  ["37", "Sistema de niveles"], ["33", "Ciencia ficción"], ["38", "Apocalíptico"],
  ["39", "Artes marciales"], ["40", "Superpoderes"], ["35", "Cultivación (cultivo)"],
  ["8", "Milf"]];
// v0.4.42 — orden del catálogo: por defecto las obras nuevas de la
// página (creacion), que es lo que enseña el sitio en «Nuevas Obras».
const ORDEN_MW = [["", "Nuevas obras (como la página)"], ["num_chapter", "Más capítulos"], ["alfabetico", "A-Z"],
  // v0.8.16 — «vistos» verificado en vivo contra la API: la
  // biblioteca ordenada por lo más leído del sitio.
  ["vistos", "Más leído"]];

// v0.4.42 — la biblioteca también acepta género y orden; el catálogo
// pide «creacion» (las obras nuevas de la página) y los rieles de la
// portada siguen con su orden de siempre (alfabético).
function mwLib(estado, tipo, demo, pag, generes, orden) {
  return "/manhwa/library?buscar=&estado=" + encodeURIComponent(estado || "") +
    "&tipo=" + encodeURIComponent(tipo || "") +
    "&erotico=no&demografia=" + encodeURIComponent(demo || "") +
    "&order_item=" + encodeURIComponent(orden || "alfabetico") + "&order_dir=desc&page=" + (Math.max(0, parseInt(pag, 10) || 0)) +
    "&generes=" + encodeURIComponent(generes || "");
}

async function mwGet(ruta) {
  // v0.4.103 — despertador (ver smGet).
  // v0.4.112 — PUENTE del traductor ante el negativo del directo: la
  // API es JSON puro y el traductor la deja pasar sin tocar (escuela
  // MangaDex). El Monitor ya cantó «api.manhwaweb.com host negado» una
  // vez (21 nov): si el candado de Kino muerde de nuevo, el puente
  // salva la fuente entera (biblioteca, ficha, lector, búsqueda).
  let r = null;
  let motivo = "";
  try {
    r = await kino.fetch(MW_API + ruta, { headers: { Accept: "application/json" }, timeoutMs: 8000 });
    if (!r.ok) motivo = "HTTP " + r.status;
  } catch (eMw) {
    motivo = ((eMw && eMw.message) || eMw) + "";
  }
  if (!r || !r.ok) {
    const puente = "https://api-manhwaweb-com.translate.goog" + ruta +
      (ruta.indexOf("?") >= 0 ? "&" : "?") + "_x_tr_sl=es&_x_tr_tl=es&_x_tr_hl=es";
    log("manhwaweb — el directo falló (" + motivo + "): probando el puente del traductor");
    try {
      r = await kino.fetch(puente, { headers: { Accept: "application/json" }, timeoutMs: 14000 });
    } catch (ePuente) {
      throw kino.error("network", motivo || "conexión cortada", {
        userMessage: "No se pudo conectar con ManhwaWeb (" + (motivo || "sin respuesta") + "). Inténtalo de nuevo.",
      });
    }
    if (!r || !r.ok) throw kino.error("network", motivo || "HTTP " + ((r && r.status) || "?"), {
      userMessage: "No se pudo conectar con ManhwaWeb (" + motivo + "). Inténtalo de nuevo.",
    });
    log("manhwaweb — el puente sirvió la llamada (" + ruta + ")");
  }
  const t = await r.text();
  // v0.4.28 — a veces manda JSON con saltos crudos dentro de las
  // cadenas (lección del intento viejo de esta fuente): se limpian.
  // v0.4.46 — y a veces el salto cae en medio de un NÚMERO
  // («174101865\n91448»): se re-pega antes de blanquear el resto.
  try { return JSON.parse(t); } catch (e) {
    return JSON.parse(t.replace(/(\d)[\u0000-\u001F]+(\d)/g, "$1$2")
      .replace(/[\u0000-\u001F]/g, " "));
  }
}

// Tarjetas de la biblioteca: id real, título en español y su imagen.
// Las +18 quedan fuera (la receta de MangaOni), igual que en scancore.
function mwCards(j, max) {
  const arr = (j && j.data) || [];
  const out = [];
  const seen = {};
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i] || {};
    if (String(m._erotico || "") === "si") continue;
    const id = String(m.real_id || m._id || "");
    const t = clean(String(m.name_esp || m.the_real_name || ""));
    if (!id || !t || seen[id]) continue;
    seen[id] = 1;
    // v0.4.42 — la API entrega el número de capítulos de cada serie:
    // se enseña bajo el título de la tarjeta del catálogo.
    const nc = parseInt(m._numero_cap, 10) || 0;
    // v0.4.44 — el nombre ORIGINAL viaja aparte (alt): el buscador de
    // la vinculación con AniList puede calzar con él cuando el título
    // en español no coincide con ninguno de sus nombres.
    const alt = clean(String(m.name_esp ? m.the_real_name : ""));
    out.push({ url: "/mw/manhwa/" + id + "/", title: t, poster: String(m._imagen || ""),
      label: nc ? nc + " caps" : "", alt: alt && alt !== t ? alt : "" });
  }
  log("MW tarjetas: " + out.length);
  return out;
}

// v0.4.45 — «Nuevas Obras» de la página de ManhwaWeb: su endpoint
// propio (/manhwa/nuevos) trae las recién creadas de la pestaña
// Principal (utimos_mangas_creados) Y las de la pestaña Adulto +18
// (utimos_mangas_creados_18) — las dos juntas, con «+18» en las adultas.
function mwNuevas(j, max) {
  const filas = [];
  const mete = (arr) => {
    if (!Array.isArray(arr)) return;
    for (let i = 0; i < arr.length; i++) filas.push(arr[i] || {});
  };
  mete(j && (j.utimos_mangas_creados || j.ultimos_mangas_creados));
  mete(j && (j.utimos_mangas_creados_18 || j.ultimos_mangas_creados_18));
  const out = [];
  const seen = {};
  for (let i = 0; i < filas.length && out.length < max; i++) {
    const m = filas[i];
    const id = String(m.real_id || m._id || "");
    const t = clean(String(m.the_real_name || m.name_esp || ""));
    if (!id || !t || seen[id]) continue;
    seen[id] = 1;
    out.push({ url: "/mw/manhwa/" + id + "/", title: t, poster: String(m._imagen || ""),
      label: String(m._erotico || "") === "si" ? "+18" : "" });
  }
  log("MW nuevas obras: " + out.length);
  return out;
}

// v0.4.45 — «Lo más Leído» de la página (el top de /manhwa/nuevos):
// las series con sus visitas (numero) y su número de capítulos (caps);
// el link llega como /manhwa/<id> o /manga/<id>.
function mwTop(j, max) {
  const arr = (j && j.top && j.top.manhwas_esp) || [];
  const out = [];
  const seen = {};
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i] || {};
    const slug = String(m.link || "").replace(/^[/](manga|manhwa)[/]/, "").replace(/[/]$/, "");
    const t = clean(String(m.name || ""));
    if (!slug || !t || seen[slug]) continue;
    seen[slug] = 1;
    const caps = parseInt(m.caps, 10) || 0;
    out.push({ url: "/mw/manhwa/" + slug + "/", title: t, poster: String(m.imagen || ""),
      label: caps ? caps + " caps" : "" });
  }
  log("MW lo más leído: " + out.length);
  return out;
}

// v0.4.45 — el ranking de GRUPOS SCAN de la página (top._manhwas):
// quiénes han subido más capítulos. No abre series: es la vitrina del
// ranking, como en la página.
function mwScans(j, max) {
  const arr = (j && j.top && j.top._manhwas) || [];
  const out = [];
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i] || {};
    if (String(m.tipo || "") !== "scan") continue;
    const t = clean(String(m.name || ""));
    if (!t) continue;
    out.push({ name: t, caps: (m.numeros && (parseInt(m.numeros.ace, 10) || 0)) || 0 });
  }
  return out;
}

// v0.4.44 — «Nuevos Capítulos» de la página: la API trae TRES listas —
// manhwas_esp (la pestaña Principal) y manhwas_raw + _manhwas (las dos
// de Adulto +18, según la extensión oficial). Se juntan como en la
// página: sin repetir series y de la subida más reciente a la más
// vieja; las que vienen de las listas +18 van marcadas «+18».
function mwUltimos(j, max) {
  const mws = (j && j.manhwas) || {};
  const filas = [];
  const mete = (arr, adulto) => {
    if (!Array.isArray(arr)) return;
    for (let i = 0; i < arr.length; i++) filas.push({ m: arr[i] || {}, ad: adulto ? 1 : 0 });
  };
  mete(mws.manhwas_esp, false);
  mete(mws.manhwas_raw, true);
  mete(mws._manhwas, true);
  filas.sort((a, b) => ((b.m && b.m.create) || 0) - ((a.m && a.m.create) || 0));
  const out = [];
  const seen = {};
  for (let i = 0; i < filas.length && out.length < max; i++) {
    const m = filas[i].m;
    const id = String(m.id_rel || m.id_manhwa || "");
    const t = clean(String(m.name_manhwa || ""));
    if (!id || !t || seen[id]) continue;
    seen[id] = 1;
    const cap = parseInt(m.chapter, 10) || 0;
    const gru = clean(String(m.gru_name || ""));
    const partes = [];
    if (cap) partes.push("Cap. " + cap);
    if (gru) partes.push(gru);
    if (filas[i].ad) partes.push("+18");
    out.push({ url: "/mw/manhwa/" + id + "/", title: t, poster: String(m.img || ""),
      label: partes.join(" · ") });
  }
  log("MW nuevos capítulos: " + out.length);
  return out;
}

// v0.8.10 — página de la biblioteca de ManhwaWeb (page= 0-based, la
// misma del catálogo; retrocompatible).
async function mwBuscar(q, pagina) {
  const qq = String(q || "").trim();
  if (qq.length < 3) return [];
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
  const j = await mwGet("/manhwa/library?buscar=" + encodeURIComponent(qq) +
    "&estado=&tipo=&erotico=no&demografia=&order_item=alfabetico&order_dir=desc&page=" + (pag - 1) + "&generes=");
  return mwCards(j, 30);
}

// v0.4.100 — búsqueda SOLO +18 de ManhwaWeb: la misma biblioteca con
// erotico=si y buscar= (el teléfono la lee desde la 0.4.60: es el riel
// +18). mwCards SALTA las +18 (las manda a su lista aparte), así que
// las tarjetas se mapean a mano, igual que hace el riel.
// v0.8.10 — página también en la búsqueda +18 de ManhwaWeb.
async function mwBuscarAdultos(q, pagina) {
  const qq = String(q || "").trim();
  if (qq.length < 3) return [];
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
  const j = await mwGet("/manhwa/library?buscar=" + encodeURIComponent(qq) +
    "&estado=&tipo=&erotico=si&demografia=&order_item=alfabetico&order_dir=desc&page=" + (pag - 1) + "&generes=");
  const arr = (j && j.data) || [];
  const out = [];
  const seen = {};
  for (let i = 0; i < arr.length && out.length < 30; i++) {
    const m = arr[i] || {};
    const id = String(m.real_id || m._id || "");
    const t = clean(String(m.name_esp || m.the_real_name || ""));
    if (!id || !t || seen[id]) continue;
    seen[id] = 1;
    out.push({ url: "/mw/manhwa/" + id + "/", title: t,
      poster: String(m._imagen || ""), label: "+18" });
  }
  log("MW tarjetas +18: " + out.length);
  return out;
}

// Catálogo con paginación de verdad (page= en la API) y filtros de
// estado, tipo y demografía.
async function mwCatalog(cat, page1) {
  const p = Math.max(0, (parseInt(page1, 10) || 1) - 1);
  const j = await mwGet(mwLib((cat && cat.status) || "", (cat && cat.type) || "",
    (cat && cat.demo) || "", p, (cat && cat.genre) || "", (cat && cat.order) || "creacion"));
  const items = mwCards(j, 30);
  return { items: items, mas: items.length > 0 };
}

// La serie con TODOS sus capítulos (asc: del 1 al más nuevo). La API
// de ManhwaWeb CAMBIÓ la forma de sus capítulos (v0.4.46): cada fila
// trae el número limpio y sus subidas DENTRO (versions: [{link,
// joint, create}]) y el id público del capítulo es el tramo tras
// «/leer/» del enlace; de varias subidas del mismo capítulo se queda
// la más reciente (la receta de la extensión oficial). El formato
// viejo (fila con su link y la subida tras el último guion) también
// se acepta, por si la casa vuelve atrás.
async function mwSerie(url) {
  const id = String(url || "").replace(/^[/]mw[/]manhwa[/]/, "").replace(/[/]$/, "");
  if (!id || id.indexOf("_") < 0) return { meta: { title: "Serie", poster: "", overview: "" },
    chapters: [], aviso: "Esa serie de ManhwaWeb no tiene una dirección válida." };
  // v0.4.47 — a veces la API falla con una serie puntual (respondió
  // «error» con una de id con espacio): mejor el detalle honesto con 0
  // capítulos que un toque que no abre nada. v0.4.85 — y AHORA SE DICE:
  // la ficha muda con 0 capítulos parecía un error del plugin.
  let j = {}, falloMw = false, falloMsg = "";
  try { j = await mwGet("/manhwa/see/" + encodeURIComponent(id)); }
  catch (e) {
    falloMw = true;
    falloMsg = (e && e.userMessage) || (((e && e.message) || e) + "");
    log("MW serie falló (" + id + "): " + ((e && e.message) || e));
  }
  const meta = { title: clean(String(j.name_esp || j.the_real_name || id)),
    poster: String(j._imagen || ""), overview: clean(String(j._sinopsis || "")) };
  // v0.4.81 — la _categoris de la propia ficha ya viene TRADUCIDA
  // ([{ «1»: «Drama» }, …]): se pasan los valores a la lista.
  const catsMW = Array.isArray(j._categoris) ? j._categoris : [];
  meta.generos = generosLimpia(catsMW.map(function (c) {
    if (!c || typeof c !== "object") return "";
    for (const k in c) return String(c[k] || "");
    return "";
  }));
  const idReal = String(j._id || id);
  const rows = Array.isArray(j.chapters) ? j.chapters : (Array.isArray(j._chapters) ? j._chapters : []);
  const porNum = {};
  const orden = [];
  for (let i = 0; i < rows.length; i++) {
    const c = rows[i] || {};
    let num = String(c.chapter || "").trim();
    const mn = num.match(/^(\d+(?:[.]\d+)?)_/);
    if (mn) num = mn[1];
    if (!num) continue;
    // v0.4.46 — las subidas del capítulo vienen dentro de «versions»;
    // sin ellas, la fila misma es la subida (formato viejo).
    const vers = Array.isArray(c.versions) && c.versions.length ? c.versions : [c];
    for (let k = 0; k < vers.length; k++) {
      const v = vers[k] || {};
      let slug = String(v.link || "").replace(/^.*[/]leer[/]/, "").replace(/[/]$/, "").trim();
      if (!slug) continue;
      // El enlace puede traer el id interno en vez del real (la
      // extensión lo cambia): aquí igual, para que /chapters/see lo
      // encuentre.
      if (idReal && idReal !== id && slug.indexOf(idReal) >= 0) {
        slug = slug.split(idReal).join(id);
      }
      if (slug.indexOf(id) < 0) continue;
      const cr = v.create || c.create || 0;
      const prev = porNum[num];
      if (!prev) { orden.push(num); porNum[num] = { create: cr, cid: slug }; }
      else if (cr > (prev.create || 0)) { porNum[num] = { create: cr, cid: slug }; }
    }
  }
  const caps = orden.sort((a, b) => (parseFloat(a) || 0) - (parseFloat(b) || 0))
    .map((num) => ({ num: num, title: "Capítulo " + num,
      url: "/mw/leer/" + porNum[num].cid + "/" }));
  log("MW serie: " + caps.length + " capítulos");
  // v0.4.85 — ficha sin capítulos: aviso honesto con el motivo real
  // (verificado en vivo con «¡Gracias por la estadía, Jefe!», recién
  // creada sin capítulos, y con «Clases Secretas», oficial de toptoon
  // cuyo lector pide inicio de sesión y mayor de edad).
  if (!caps.length) {
    const plat = clean(String(j._plataforma || ""));
    return { meta: meta, chapters: [], aviso: falloMw
      ? "ManhwaWeb no entregó la ficha de esta serie (" + (falloMsg || "sin respuesta") + "). Inténtalo de nuevo."
      : (plat && plat !== "manual"
        ? "Serie oficial de " + plat + ": sus capítulos viven en la web oficial de ManhwaWeb, que pide iniciar sesión y ser mayor de edad, así que el plugin no puede leerlos."
        : "ManhwaWeb todavía no tiene capítulos de esta serie (la acaban de crear o no los ha subido).") };
  }
  return { meta: meta, chapters: caps.slice(0, TOPE_CAPS_SERIE) };
}

// Las páginas del capítulo. v0.9.6 — LA RUTA NUEVA DE LA CASA: la API
// empezó a responder 404 en /chapters/see/<id> (verificado en vivo el
// 31-dic-2026: el Inicio, las fichas y la biblioteca viven; el
// capítulo no) y las páginas ahora viven en /chapters/see_new/<id>
// con el array «img» en la RAÍZ del JSON — la receta de la extensión
// oficial de ManhwaWeb. La ruta vieja queda de RESPALDO con su
// formato de siempre (chapter.img), por si la casa volviera atrás.
async function mwImages(url) {
  const id = String(url || "").replace(/^[/]mw[/]leer[/]/, "").replace(/[/]$/, "");
  if (!id) return [];
  let j = null;
  try {
    j = await mwGet("/chapters/see_new/" + encodeURIComponent(id));
  } catch (eNueva) {
    j = await mwGet("/chapters/see/" + encodeURIComponent(id));
  }
  const ch = (j && j.chapter) || {};
  const imgs = Array.isArray(j && j.img) ? j.img : (Array.isArray(ch.img) ? ch.img : []);
  const out = [];
  const seen = {};
  for (let i = 0; i < imgs.length; i++) {
    const u = String(imgs[i] || "");
    if (u.indexOf("https://") === 0 && !seen[u]) { seen[u] = 1; out.push(u); }
  }
  log("MW lector: " + out.length + " páginas");
  return out;
}

// «Leer en ventanita»: el lector del propio sitio (el navegador SÍ
// pasa el filtro de img1mw/img2mw y las imágenes se ven).
async function mwVentanaLeer(ch) {
  if (!kino.visualBrowser || !kino.visualBrowser.available) return { st: "sin-ventanita" };
  const id = String(ch.url || "").replace(/^[/]mw[/]leer[/]/, "").replace(/[/]$/, "");
  try {
    const r = await kino.visualBrowser.open({
      url: MW_BASE + "/leer/" + id,
      title: "ManhwaWeb · cap. " + ch.num,
      timeoutMs: 600000,
    });
    const st = (r && r.status) || "sin-respuesta";
    log("ventana leer manhwaweb: " + st);
    return { st: st };
  } catch (e) {
    log("ventana leer manhwaweb falló: " + ((e && e.message) || e));
    return { st: "error" };
  }
}

// v0.4.29 — LAS PORTADAS DE MANHAWEB, DE VERDAD. Su casa de imágenes
// (img1mw/img2mw) niega al pintor de Kino (pedidos sin presentación),
// pero kino.fetch SÍ sabe presentarse (Referer + User-Agent móvil, la
// lección de scancore) y el componente Image de las pantallas acepta
// ahora datos incrustados «data:image/…;base64,…» de hasta 200.000
// caracteres. Receta: bajar la portada con presentación, convertirla
// a base64 y guardarla en el almacén (con «storageLarge» son 16 MiB);
// el dibujado la lee de ahí SIN red. La que no baje, pese demasiado o
// venga dañada se queda con su URL normal (el salvapantallas de
// siempre) — una portada nunca rompe una pantalla.
// v0.4.31 — el tope al máximo REAL del pintor: 149.000 bytes de
// imagen son 198.668 caracteres de base64 + el prefijo «data:» —
// cabe justo bajo los 200.000 del Image (y bajo el control de
// 199.000 de muroBaja). Las que pesen más, no caben: no hay
// miniatura en la API de ManhwaWeb (probado: solo entrega _imagen
// grande) ni quien les cambie el tamaño.
const MW_IMG_MAX = 149000; // bytes de imagen; en base64 cabe bajo el tope del Image

// v0.4.30 — LA RECETA GENÉRICA de las imágenes con muro: bajar CON
// presentación, validar, convertir a datos y guardar en el almacén.
// «etiqueta» nombra la línea del Registro; «cajon» elige el cajón
// («dimg:» portadas, «pgd:» páginas de capítulo). Devuelve
// { data, w, h } (las dimensiones salen de los mismos bytes, sin
// peticiones extra) o null; nunca lanza.
async function muroBaja(u, headers, etiqueta, cajon) {
  const ck = (cajon || "dimg:") + u;
  const hit = getJson(ck, null);
  if (hit && typeof hit === "string") return { data: hit, w: 0, h: 0 };
  try {
    const r = await kino.fetch(u, { maxBytes: MW_IMG_MAX, timeoutMs: 10000,
      headers: headers });
    if (!r.ok) { log(etiqueta + " HTTP " + r.status + " (" + u.replace(/^https?:\/\//, "").split("/")[0] + ")"); return null; }
    // v0.4.31 — «grande» marca la que NO CABRÁ NUNCA (no es un fallo
    // del muro ni algo que reintentar): el lector la aparta y solo el
    // botón manual la vuelve a probar.
    if (r.truncated) { log(etiqueta + " muy grande: no se convierte");
      return { data: null, w: 0, h: 0, grande: true }; }
    const ct = String((r.headers && r.headers["content-type"]) || "").toLowerCase();
    const m = ct.match(/image[/](png|jpe?g|webp|gif)/);
    if (!m) { log(etiqueta + " con tipo raro: " + ct.slice(0, 40)); return null; }
    const b64 = r.base64();
    if (!b64 || b64.length < 100) return null;
    const data = "data:image/" + (m[1] === "jpg" ? "jpeg" : m[1]) + ";base64," + b64;
    if (data.length > 199000) { log(etiqueta + " demasiado grande para el Image");
      return { data: null, w: 0, h: 0, grande: true }; }
    if (!setJsonCache(ck, data)) log(etiqueta + " sin guardar: almacén lleno");
    let w = 0, h = 0;
    try {
      const d = dimsDeBytes(deB64(b64));
      if (d && d.w > 0 && d.h > 0) { w = d.w; h = d.h; }
    } catch (e) {}
    return { data: data, w: w, h: h };
  } catch (e) {
    log(etiqueta + " no bajó: " + ((e && e.message) || e));
    return null;
  }
}

// La presentación de cada casa: la de ManhwaWeb es fija; la de
// Mangas.in viaja con el disfraz que ganó su galleta (si ya se ganó) y
// la galleta misma, como hacen sus otras apps.
function muroHeadersMW() {
  return { Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
    "User-Agent": UA_MOVIL, Referer: MW_BASE + "/" };
}

function muroHeadersMS() {
  const h = { Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
    "User-Agent": getJson("msUA", "") || UA_MOVIL, Referer: MS_BASE + "/" };
  const g = getJson("msCookies", null);
  if (g && typeof g === "object") {
    const par = [];
    for (const k in g) if (g[k]) par.push(k + "=" + g[k]);
    if (par.length) h.Cookie = par.join("; ");
  }
  return h;
}

// v0.4.93 — la de MangaBall: su CDN de páginas (*.red-and-blue.net)
// responde 403 sin el Referer de la casa (verificado en el teléfono:
// TODAS las páginas de One Piece en 403 sin él; la receta de keiyoushi
// y haruneko manda Referer https://mangaball.com).
function muroHeadersMB() {
  return { Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
    "User-Agent": UA_ESCRITORIO, Referer: MB_BASE + "/" };
}

async function mwImgData(url) {
  const u = String(url || "");
  if (!u || u.indexOf("data:") === 0) return u || null;
  const r = await muroBaja(u, muroHeadersMW(), "MW portada", "dimg:");
  return r ? r.data : null;
}

// v0.4.30 — Mangas.in con la misma receta que ManhwaWeb: sus portadas
// también se bajan con presentación y se guardan convertidas.
async function msImgData(url) {
  const u = String(url || "");
  if (!u || u.indexOf("data:") === 0) return u || null;
  const r = await muroBaja(u, muroHeadersMS(), "MS portada", "dimg:");
  return r ? r.data : null;
}

// Baja (si hace falta) las primeras «n» portadas de una lista al
// almacén; no toca la lista, solo llena la caché para el dibujado.
async function mwPrecarga(items, n) {
  const arr = Array.isArray(items) ? items : [];
  await Promise.all(arr.slice(0, n || 8).map(function (it) {
    return mwImgData(it && it.poster).catch(function () { return null; });
  }));
}

async function msPrecarga(items, n) {
  const arr = Array.isArray(items) ? items : [];
  await Promise.all(arr.slice(0, n || 8).map(function (it) {
    return msImgData(it && it.poster).catch(function () { return null; });
  }));
}

// ---------------------------------------------------------------- MangaBall
// v0.4.92 — OCTAVA FUENTE: MangaBall (mangaball.com), API JSON oficial
// /api/v1/ (mapeada de la extensión de keiyoushi y verificada en vivo:
// búsqueda, ficha, capítulos y páginas). Series guardadas como
// /mb/t/<id> y capítulos como /mb/c/<id> (el id interno de la casa,
// 24 hex: no choca con ninguna otra fuente). Gotchas de la casa: pide
// cabeceras de navegador (sin ellas hay 403, issue #246 de keiyoushi),
// el parámetro de búsqueda es «keyword» (name/query/search/title se
// IGNORAN, verificado) y portadas/páginas viven en CDN rotativos de la
// familia *.poke-black-and-white.net / *.red-and-blue.net (declarados
// con comodín en el manifiesto).
const MB_BASE = "https://mangaball.com";
const MB_LANGS = "es,es-ar,es-mx,es-es,es-la,es-419";
const ORDEN_MB = [["views", "Populares"], ["lastupdate", "Recientes"]];

async function mbGet(ruta) {
  // v0.4.103 — despertador (ver smGet).
  const r = await kino.fetch(MB_BASE + ruta, {
    headers: {
      Accept: "application/json",
      Referer: MB_BASE + "/",
      "User-Agent": UA_ESCRITORIO,
    },
    timeoutMs: 8000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {

    userMessage: "No se pudo conectar con MangaBall (HTTP " + r.status + "). Inténtalo de nuevo.",
  });
  const t = await r.text();
  try { return JSON.parse(t); } catch (e) {
    return JSON.parse(t.replace(/(\d)[\u0000-\u001F]+(\d)/g, "$1$2")
      .replace(/[\u0000-\u001F]/g, " "));
  }
}

// La portada de una ficha: cover.path llega con barras invertidas que
// se enderezan; el CDN de covers es fijo (bulbasaur…). Si el path ya
// trae su «covers/» no se duplica.
function mbCover(img) {
  const p = String((img && img.cover && img.cover.path) || "").replace(/\\/g, "/").replace(/^[/]+/, "");
  if (!p) return "";
  if (p.indexOf("https://") === 0) return p;
  if (p.indexOf("covers/") === 0) return "https://bulbasaur.poke-black-and-white.net/" + p;
  return "https://bulbasaur.poke-black-and-white.net/covers/" + p;
}

// Tarjetas del buscador avanzado: {data:[{id, slug, name, image}]}.
function mbCards(j, max) {
  const arr = (j && j.data) || [];
  const out = [];
  const seen = {};
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i] || {};
    const id = String(m.id || "");
    const t = clean(String(m.name || ""));
    if (!id || !t || seen[id]) continue;
    seen[id] = 1;
    out.push({ url: "/mb/t/" + id, title: t, poster: mbCover(m.image) });
  }
  log("MB tarjetas: " + out.length);
  return out;
}

// La ruta del buscador avanzado: keyword (verificado en vivo: los
// parámetros name/query/search/title se ignoran), orden views |
// lastupdate, español de todas las variantes. lax=true pide también
// los +18 (es la búsqueda de la vinculación con AniList).
function mbRuta(q, page, sortBy, lax) {
  return "/api/v1/title/search-advanced?page=" + (Math.max(1, parseInt(page, 10) || 1))
    + "&limit=30&keyword=" + encodeURIComponent(q || "")
    + "&sort_by=" + (sortBy || "lastupdate") + "&sort_order=desc"
    + "&adult_mode=" + (lax ? "all" : "no_18")
    + "&chapterLanguage=" + encodeURIComponent(MB_LANGS)
    + "&tag_mode=AND&included_tags=&excluded_tags=";
}

// v0.8.10 — página de la API de MangaBall (page= de mbRuta, la misma del
// catálogo; retrocompatible).
async function mbBuscar(q, lax, pagina) {
  const qq = String(q || "").trim();
  if (qq.length < 2) return [];
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
  const j = await mbGet(mbRuta(qq, pag, "lastupdate", !!lax));
  return mbCards(j, 30);
}

// Catálogo con paginación de verdad (page= en la API) y el orden
// Popularidad (views) / Recientes (lastupdate).
async function mbCatalog(cat, page1) {
  const j = await mbGet(mbRuta("", page1, (cat && cat.order) || "views", false));
  const items = mbCards(j, 30);
  return { items: items, mas: items.length > 0 };
}

// Los capítulos de una serie: listing por title_id (desc, páginas de
// 500) volteado a ascendente. Los capítulos que traen url/site de un
// grupo externo NO se filtran: verificado en vivo que el detalle del
// capítulo sirve sus páginas rehospedadas igual (One Piece).
async function mbCaps(id) {
  const out = [];
  const porNum = {};
  for (let page = 1; page <= 4; page++) {
    const j = await mbGet("/api/v1/title/chapter-listing?title_id=" + encodeURIComponent(id)
      + "&page=" + page + "&limit=500&sort_order=desc&lang=es");
    const arr = (j && j.data) || [];
    if (!arr.length) break;
    for (let i = 0; i < arr.length; i++) {
      const c = arr[i] || {};
      const cid = String(c.id || "");
      const num = String(c.number === undefined || c.number === null ? "" : c.number).trim();
      if (!cid || !num) continue;
      // Dedup POR NÚMERO (la casa repite filas del mismo capítulo): se
      // queda la primera, pero si la nueva es propia (sin url/site de
      // grupo externo) y la guardada era enlace, gana la propia.
      const fila = { num: num, title: "Capítulo " + num, url: "/mb/c/" + cid,
        ext: (c.url || c.site) ? 1 : 0 };
      const prev = porNum[num];
      if (prev === undefined) { porNum[num] = out.length; out.push(fila); }
      else if (!fila.ext && out[prev].ext) out[prev] = fila;
    }
    const t = parseInt((j && j.total) || "0", 10) || 0;
    if (t && out.length >= t) break;
  }
  out.sort((a, b) => (parseFloat(a.num) || 0) - (parseFloat(b.num) || 0));
  log("MB caps: " + out.length);
  return out;
}

// La ficha completa: título, portada, sinopsis (description puede venir
// como array de párrafos), géneros (tags), autor y LOS OTROS NOMBRES
// (alternateName): viajan en meta.alts para que AniTrack los pruebe en
// AniList cuando el título en español no calza (la cuarta tanda).
async function mbSerie(url) {
  const id = String(url || "").replace(/^[/]mb[/]t[/]/, "").replace(/[/]$/, "");
  if (!id) return { meta: { title: "Serie", poster: "", overview: "" },
    chapters: [], aviso: "Esa serie de MangaBall no tiene una dirección válida." };
  let j = {};
  try { j = await mbGet("/api/v1/title/detail/" + encodeURIComponent(id)); }
  catch (e) {
    log("MB serie falló (" + id + "): " + ((e && e.message) || e));
    return { meta: { title: "Serie", poster: "", overview: "" }, chapters: [],
      aviso: "MangaBall no entregó la ficha de esta serie: inténtalo de nuevo en un rato." };
  }
  const d = (j && j.data) || {};
  let sinop = "";
  if (Array.isArray(d.description)) sinop = d.description.map((x) => String(x || "")).join("\n\n");
  else sinop = String(d.description || "");
  const meta = { title: clean(String(d.name || id)), poster: mbCover(d.image),
    overview: clean(sinop) };
  const tags = Array.isArray(d.tags) ? d.tags : [];
  meta.generos = generosLimpia(tags.map((t) => String((t && t.name) || "")));
  const autor = Array.isArray(d.author)
    ? d.author.map((a) => String((a && a.name) || "")).filter(Boolean).join(", ") : "";
  if (autor) meta.autor = autor;
  // Los otros nombres (sin repetir el título ni entre sí, tope 4).
  const alts = [];
  const an = Array.isArray(d.alternateName) ? d.alternateName : [];
  for (let i = 0; i < an.length && alts.length < 4; i++) {
    const v = clean(String(typeof an[i] === "string" ? an[i] : ((an[i] && an[i].name) || "")));
    if (v && v !== meta.title && alts.indexOf(v) < 0) alts.push(v);
  }
  if (alts.length) meta.alts = alts;
  const caps = await mbCaps(id);
  log("MB serie: " + caps.length + " capítulos, " + alts.length + " otros nombres");
  if (!caps.length) {
    return { meta: meta, chapters: [],
      aviso: "MangaBall todavía no tiene capítulos en español de esta serie." };
  }
  return { meta: meta, chapters: caps.slice(0, TOPE_CAPS_SERIE) };
}

// Las páginas: chapter-detail sirve las páginas REHOSPEDADAS aunque el
// capítulo venga de un grupo externo (verificado en vivo con One
// Piece: 12 páginas en su CDN). CDN visto: chikorita.red-and-blue.net.
async function mbImages(url) {
  const id = String(url || "").replace(/^[/]mb[/]c[/]/, "").replace(/[/]$/, "");
  if (!id) return [];
  const j = await mbGet("/api/v1/chapter-detail?chapter_id=" + encodeURIComponent(id));
  const ch = (j && j.data && j.data.chapter) || {};
  const pages = Array.isArray(ch.pages) ? ch.pages : [];
  const out = [];
  const seen = {};
  for (let i = 0; i < pages.length; i++) {
    const u = String(pages[i] || "");
    if (u.indexOf("https://") === 0 && !seen[u]) { seen[u] = 1; out.push(u); }
  }
  log("MB lector: " + out.length + " páginas");
  return out;
}

// ---------------------------------------------------------------- ShadeManga
// v0.4.95 — NOVENA FUENTE: ShadeManga (shademanga.com). La web tiene
// front de login con verificación anti-bot, pero su API JSON propia
// (/api/series-locales/…) responde ABIERTA (verificado en vivo el
// 28 nov: popular, recientes, búsqueda, ficha con capítulos y
// páginas). Mapeada de la extensión de keiyoushi (src/es/shadowmanga).
// Series guardadas como /sm/t/<id numérico> y capítulos como
// /sm/c/<serieId>/<capId> (la API de páginas pide los dos). Sus
// imágenes viven en cdn.shademanga.com y media.shademanga.com; la
// extensión de referencia lleva un interceptor que, si el CDN niega
// una página, la repite por shademanga.com/api/media/<ruta>: en Kino
// el pintor dibuja directo con la presentación (imgHeadersDeUrl) y la
// ruta de respaldo queda documentada por si el teléfono la pide.
const SM_BASE = "https://shademanga.com";
// v0.4.97/0.4.98 — el catálogo +18 de la casa entra como tercer y
// cuarto orden: adultos pagina de verdad (47.545 series, totalPages
// 991 verificado) con su token cx_, obedece orden az y TAMBIÉN el
// filtro de géneros propios (generos=, verificado: Yuri 2.154, MILF
// 6.374, az+Ecchi 78).
const ORDEN_SM = [["recientes", "Recientes"], ["vistos", "Populares"],
  ["adultos", "+18 Populares"], ["adultosaz", "+18 A-Z"]];

async function smGet(ruta) {
  // v0.4.103 — despertador: sin timeoutMs Kino espera 60 s por pedido;
  // con la API de ShadeManga lenta la portada hacía DOS pedidos y
  // superaba los 20 s que Kino tolera: pantalla muerta («screen didn't
  // answer in 20000 ms», Registro del 28 nov 19:07-19:49) y cualquier
  // sonda de Kino sobre el plugin, muerta con ella. 8 s por pedido:
  // dos pedidos seguidos caben en el presupuesto de 20 s.
  const r = await kino.fetch(SM_BASE + ruta, {
    headers: {
      Accept: "application/json",
      Referer: SM_BASE + "/",
      "User-Agent": UA_ESCRITORIO,
    },
    timeoutMs: 8000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con ShadeManga (HTTP " + r.status + "). Inténtalo de nuevo.",
  });
  return JSON.parse(await r.text());
}

// Tarjetas de cualquier lista de series (popular, recientes,
// search-candidates comparten la forma {id, titulo, portadaUrl}).
function smCards(arr, max) {
  const out = [];
  const seen = {};
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i] || {};
    const id = String(m.id || "");
    const t = clean(String(m.titulo || ""));
    if (!id || !t || seen[id]) continue;
    seen[id] = 1;
    out.push({ url: "/sm/t/" + id, title: t, poster: String(m.portadaUrl || "") });
  }
  log("SM tarjetas: " + out.length);
  return out;
}

// v0.4.99 — búsqueda DENTRO del catálogo +18: el endpoint adultos
// obedece q= (verificado en vivo: «madre» trae 521). Tanda única de
// 48 (el buscador de la pantalla de búsqueda no pagina en ninguna
// fuente).
async function smBuscarAdultos(q) {
  const qq = String(q || "").trim();
  if (qq.length < 2) return [];
  const j = await smGet("/api/series-locales/adultos?orden=vistos&pageSize=48&q=" + encodeURIComponent(qq));
  return smCardsAdultos((j && j.items) || [], 48);
}

// Búsqueda: search-candidates (q es EL parámetro; take hasta 120). Se
// piden también las +18 (includeAdult=true): en la vinculación con
// AniList las series de Mi AniList tienen derecho a encontrarse, y en
// el buscador general la casa las muestra igual.
async function smBuscar(q) {
  const qq = String(q || "").trim();
  if (qq.length < 2) return [];
  const j = await smGet("/api/series-locales/search-candidates?q=" + encodeURIComponent(qq)
    + "&includeAdult=true&showSinPortada=false&take=30");
  const arr = Array.isArray(j) ? j : ((j && j.items) || []);
  return smCards(arr, 30);
}

// El token de página del catálogo +18: la casa pagina adultos con
// «p=cx_<base64url sin relleno de {"lo":n,"so":n}»» donde
// n = (página-1) * (pageSize/2) (receta EXACTA de la extensión de
// referencia, verificada en vivo: página 2 trae series distintas).
// Codificador base64url propio (sin btoa, que no está garantizado).
function smB64url(json) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  const bytes = [];
  for (let i = 0; i < json.length; i++) bytes.push(json.charCodeAt(i) & 255);
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b1 = bytes[i], b2 = bytes[i + 1], b3 = bytes[i + 2];
    out += chars[b1 >> 2];
    out += chars[((b1 & 3) << 4) | ((b2 === undefined ? 0 : b2) >> 4)];
    out += b2 === undefined ? "" : chars[((b2 & 15) << 2) | ((b3 === undefined ? 0 : b3) >> 6)];
    out += b3 === undefined ? "" : chars[b3 & 63];
  }
  return out;
}

function smToken(page, pageSize) {
  const half = (pageSize || 48) / 2;
  const n = (Math.max(1, page) - 1) * half;
  return "cx_" + smB64url(JSON.stringify({ lo: n, so: n }));
}

// Las tarjetas del catálogo +18: {id(0 en externas), titulo,
// portadaUrl, externo, smId}. Las externas viajan como /sm/x/<smId>
// (oneshots servidos por la casa) y las locales como /sm/t/<id>.
function smCardsAdultos(arr, max) {
  const out = [];
  const seen = {};
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i] || {};
    const esExt = !!m.externo || !m.id;
    const id = esExt ? String(m.smId || "") : String(m.id || "");
    const t = clean(String(m.titulo || ""));
    if (!id || !t || seen["x" + id]) continue;
    seen["x" + id] = 1;
    out.push({ url: (esExt ? "/sm/x/" : "/sm/t/") + id, title: t,
      poster: String(m.portadaUrl || ""), label: "+18" });
  }
  log("SM +18 tarjetas: " + out.length);
  return out;
}

// Catálogo (v0.4.96-0.4.98): los órdenes «+18» usan el catálogo
// adultos (paginación REAL por token cx_, orden vistos o az, y
// generos= si hay género del desplegable ADULTO elegido). Con género
// y orden general usa search-candidates con tags= (verificado: el
// filtro obedece; tanda de 120 navegable en ventanas). «Populares»
// es la lista fija por géneros (la API de popular NO pagina:
// skip/page/offset se ignoran, verificado) y «Recientes» (el orden
// POR DEFECTO) trae páginas de verdad (page/pageSize/totalPages).
async function smCatalog(cat, page1) {
  const orden = (cat && cat.order) || "";
  if (orden === "adultos" || orden === "adultosaz") {
    const j = await smGet("/api/series-locales/adultos?orden=" + (orden === "adultosaz" ? "az" : "vistos")
      + "&pageSize=48"
      + (cat.genre ? "&generos=" + encodeURIComponent(cat.genre) : "")
      + (page1 > 1 ? "&p=" + encodeURIComponent(smToken(page1, 48)) : ""));
    const items = smCardsAdultos((j && j.items) || [], 48);
    return { items: items, mas: !!(j && j.page < j.totalPages) };
  }
  if (cat && cat.genre) {
    const j = await smGet("/api/series-locales/search-candidates?q=&includeAdult=true"
      + "&showSinPortada=false&take=120&tags=" + encodeURIComponent(cat.genre));
    const arr = Array.isArray(j) ? j : ((j && j.items) || []);
    return { items: smCards(arr, 120), mas: false };
  }
  if ((cat && cat.order) === "vistos") {
    const j = await smGet("/api/series-locales/popular");
    const arr = (Array.isArray(j) ? j : []).flatMap((g) => (g && g.series) || []);
    return { items: smCards(arr, 30), mas: false };
  }
  const j = await smGet("/api/series-locales/capitulos/recientes?page=" + page1 + "&pageSize=30");
  const arr = ((j && j.items) || []).map((it) => (it && it.serie) || {}).filter(Boolean);
  const items = smCards(arr, 30);
  return { items: items, mas: !!(j && j.page < j.totalPages) };
}

// Los géneros del desplegable: la lista oficial vive en /tags (158
// entradas, verificada); se baja UNA vez y queda en el almacén
// ("smTags", el patrón de lxTags). Mientras no esté, un puñado fijo.
const SM_TAGS_BASE = ["Acción", "Aventura", "Comedia", "Drama", "Fantasía",
  "Isekai", "Romance", "Ciencia Ficción", "Slice of Life", "Deportes",
  "Sobrenatural", "Misterio", "Terror", "Psicológica", "Ecchi", "Yaoi", "Yuri"];

function smGeneros() {
  const base = [["", "Todos los géneros"]];
  const t = getJson("smTags", null);
  const lista = Array.isArray(t) && t.length ? t : SM_TAGS_BASE;
  for (let i = 0; i < lista.length; i++) {
    const v = String(lista[i] || "");
    if (v) base.push([v, v]);
  }
  return base;
}

// v0.4.98 — los géneros PROPIOS del catálogo +18 (los del desplegable
// adulto de la extensión de referencia, con las etiquetas EXACTAS que
// usa la casa en su campo generos: verificado Yuri/MILF/Ecchi).
const SM_TAGS_ADULTOS = ["Ahegao", "Anal", "Bañador", "Bondage",
  "Control mental", "Creampie", "DILF", "Doble penetración", "Embarazada",
  "Enfermera", "Femdom", "Footjob", "Futanari", "Gafas", "Grupal", "Gyaru",
  "Harén", "Incesto", "Infidelidad", "Juguetes", "Lactancia", "MILF",
  "Maid", "Medias", "Mind break", "Musculosa", "Netorare", "Netorase",
  "Non-con", "Oral", "Paizuri", "Pechos enormes", "Pechos grandes",
  "Piel morena", "Preñez", "Primera vez", "Profesora", "Tomboy",
  "Trasero grande", "Uniforme escolar", "Yaoi", "Yuri"];

function smGenerosAdultos() {
  const base = [["", "Todos los géneros"]];
  for (let i = 0; i < SM_TAGS_ADULTOS.length; i++) {
    const v = SM_TAGS_ADULTOS[i];
    base.push([v, v]);
  }
  return base;
}

// La ficha completa: título, portada, sinopsis, autor, géneros (llegan
// como «A, B, C») y LOS OTROS NOMBRES (titulosAlternativos, también
// csv): viajan en meta.alts para AniTrack (la cuarta tanda).
async function smSerie(url) {
  const u = String(url || "");
  // v0.4.97 — las EXTERNAS del catálogo +18 (/sm/x/<smId>): oneshots
  // con ficha propia (/api/series-locales/ext/<smId>) y UN capítulo.
  if (/^[/]sm[/]x[/][^/]+$/.test(u)) {
    const smId = u.replace(/^[/]sm[/]x[/]/, "").replace(/[/]$/, "");
    if (!smId) return { meta: { title: "Serie", poster: "", overview: "" },
      chapters: [], aviso: "Esa serie de ShadeManga no tiene una dirección válida." };
    let d = {};
    try { d = await smGet("/api/series-locales/ext/" + encodeURIComponent(smId)); }
    catch (e) {
      log("SM ext falló (" + smId + "): " + ((e && e.message) || e));
      return { meta: { title: "Serie", poster: "", overview: "" }, chapters: [],
        aviso: "ShadeManga no entregó la ficha de esta serie: inténtalo de nuevo en un rato." };
    }
    const meta = { title: clean(String(d.titulo || smId)), poster: String(d.portadaUrl || ""),
      overview: clean(String(d.descripcion || "")) };
    const gens = String(d.generos || "").split(",").map((g) => g.trim()).filter(Boolean);
    meta.generos = generosLimpia(gens);
    if (d.autor) meta.autor = clean(String(d.autor));
    const caps = [{ num: "1", title: "Capítulo 1",
      url: "/sm/x/" + smId + "/" + String(d.capituloId || 1) }];
    log("SM ext: oneshot de " + (d.totalPaginas || "?") + " páginas");
    return { meta: meta, chapters: caps };
  }
  const id = String(url || "").replace(/^[/]sm[/]t[/]/, "").replace(/[/]$/, "");
  if (!id) return { meta: { title: "Serie", poster: "", overview: "" },
    chapters: [], aviso: "Esa serie de ShadeManga no tiene una dirección válida." };
  let d = {};
  try { d = await smGet("/api/series-locales/" + encodeURIComponent(id)); }
  catch (e) {
    log("SM serie falló (" + id + "): " + ((e && e.message) || e));
    return { meta: { title: "Serie", poster: "", overview: "" }, chapters: [],
      aviso: "ShadeManga no entregó la ficha de esta serie: inténtalo de nuevo en un rato." };
  }
  const meta = { title: clean(String(d.titulo || id)), poster: String(d.portadaUrl || ""),
    overview: clean(String(d.descripcion || "")) };
  const gens = String(d.generos || "").split(",").map((g) => g.trim()).filter(Boolean);
  meta.generos = generosLimpia(gens);
  if (d.autor) meta.autor = clean(String(d.autor));
  const alts = [];
  const an = String(d.titulosAlternativos || "").split(",");
  for (let i = 0; i < an.length && alts.length < 4; i++) {
    const v = clean(an[i].trim());
    if (v && v !== meta.title && alts.indexOf(v) < 0) alts.push(v);
  }
  if (alts.length) meta.alts = alts;
  // Capítulos: {id, numeroCapitulo, titulo, fechaSubida}. Dedup POR
  // NÚMERO y orden ascendente (la API los trae del 1 para arriba).
  const caps = [];
  const porNum = {};
  const arr = Array.isArray(d.capitulos) ? d.capitulos : [];
  for (let i = 0; i < arr.length; i++) {
    const c = arr[i] || {};
    const cid = String(c.id || "");
    const num = String(c.numeroCapitulo === undefined || c.numeroCapitulo === null ? "" : c.numeroCapitulo).trim();
    if (!cid || !num) continue;
    if (porNum[num] === undefined) {
      porNum[num] = 1;
      caps.push({ num: num, title: "Capítulo " + String(num).replace(/[.]0$/, ""),
        url: "/sm/c/" + id + "/" + cid });
    }
  }
  caps.sort((a, b) => (parseFloat(a.num) || 0) - (parseFloat(b.num) || 0));
  log("SM caps: " + caps.length);
  if (!caps.length) {
    return { meta: meta, chapters: [],
      aviso: "ShadeManga todavía no tiene capítulos de esta serie." };
  }
  return { meta: meta, chapters: caps.slice(0, TOPE_CAPS_SERIE) };
}

// Las páginas: /capitulos/<capId>/paginas → {paginas:[URLs del CDN]}.
// v0.4.97 — las externas del +18: /ext/<smId>/paginas (misma forma).
async function smImages(url) {
  const ux = String(url || "").match(/^[/]sm[/]x[/]([^/]+)[/]([^/]+)/);
  if (ux) {
    const jx = await smGet("/api/series-locales/ext/" + encodeURIComponent(ux[1]) + "/paginas");
    const px = Array.isArray(jx && jx.paginas) ? jx.paginas : [];
    const ox = [];
    const sx = {};
    for (let i = 0; i < px.length; i++) {
      const uu = String(px[i] || "");
      if (uu.indexOf("https://") === 0 && !sx[uu]) { sx[uu] = 1; ox.push(uu); }
    }
    log("SM lector ext: " + ox.length + " páginas");
    return ox;
  }
  const m = String(url || "").match(/^[/]sm[/]c[/]([^/]+)[/]([^/]+)/);
  if (!m) return [];
  const j = await smGet("/api/series-locales/" + encodeURIComponent(m[1])
    + "/capitulos/" + encodeURIComponent(m[2]) + "/paginas");
  const pages = Array.isArray(j && j.paginas) ? j.paginas : [];
  const out = [];
  const seen = {};
  for (let i = 0; i < pages.length; i++) {
    const u = String(pages[i] || "");
    if (u.indexOf("https://") === 0 && !seen[u]) { seen[u] = 1; out.push(u); }
  }
  log("SM lector: " + out.length + " páginas");
  return out;
}

// ================================================ fuentes 18+ (v0.4.105)
// Cuatro casas adultas, cada una con su receta capturada de su
// extensión de referencia (keiyoushi para TMOHentai y NHentai;
// venera-configs para Hitomi; el parser de JSEhViewer para ExHentai).
// Todas viajan por getJson/setJson/setJsonCache, log() para las
// huellas y el mismo modelo de siempre: serie = ficha + capítulos,
// capítulo = lista de páginas. Un aviso honesto donde la casa niega.

// ------------------------------------------------------ TMOHentai (th)
// Receta de keiyoushi (TMOHentaiUnoriginal.kt): WordPress con tarjetas
// a.manga-card, fichas md-* y lector .reader-img-wrap. La casa pide
// 1 petición por segundo: cada pedido espera su turno con el reloj.
// v0.4.106 — el sitio migró de tmohentai.com a tmohentai.app (la
// extensión keiyoushi lo movió en su versionCode 2; el .com ya no
// resuelve DNS: «Unable to resolve host» en el teléfono del 29 nov).
const TH_BASE = "https://tmohentai.app";
let thUltimoPedido = 0;

function thAbs(u) {
  const s = String(u || "");
  if (!s) return "";
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.indexOf("http") === 0) return s;
  return TH_BASE + (s.charAt(0) === "/" ? "" : "/") + s;
}

async function thGet(ruta) {
  const espera = 1100 - (Date.now() - thUltimoPedido);
  if (espera > 0) await kino.sleep(espera);
  thUltimoPedido = Date.now();
  const r = await kino.fetch(TH_BASE + ruta, {
    headers: {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "es-419,es;q=0.9",
      "User-Agent": UA_MOVIL,
      Referer: TH_BASE + "/",
    },
    timeoutMs: 8000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con TMOHentai (HTTP " + r.status + "). Inténtalo de nuevo.",
  });
  const thTxt = await r.text();
  log("TH GET " + ruta.slice(0, 60) + " → " + r.status + ", " + thTxt.length + "b");
  return thTxt;
}

// v0.4.113 — la primera imagen de un bloque de tarjeta, con data-src
// (lazyload real) POR ENCIMA de src (que suele ser un placeholder
// data:image/gif de 1px). El regex anterior (codicioso) elegía el ÚLTIMO
// atributo y con marcado «data-src=real src=data:» devolvía el
// placeholder: por eso las portadas de NHentai quedaban en gris
// (teléfono 30 nov). Igual para TMO, que usa el mismo patrón.
function primeraImgDe(bloque) {
  const b = String(bloque || "");
  const m1 = b.match(/<img[^>]*?\bdata-src="([^"]+)"/i);
  if (m1 && m1[1] && m1[1].indexOf("data:") !== 0) return m1[1];
  const m2 = b.match(/<img[^>]*?\ssrc="([^"]+)"/i);
  if (m2 && m2[1] && m2[1].indexOf("data:") !== 0) return m2[1];
  return "";
}

// Tarjetas de la biblioteca: a.manga-card[href*=/library/] con su
// h3.manga-card__title y su portada (data-src/data-lazy-src/src).
function thCards(html, max) {
  const out = [];
  const seen = {};
  // v0.4.108 — la biblioteca real pesa 680KB, cada tarjeta puede traer
  // kilobytes de atributos y SVG: ventana de 20 a 20000 (antes 3000) y
  // comillas simples o dobles en el href.
  const re = /<a[^>]*href=(["'])([^"']*\/library\/[^"']*)\1[^>]*>([\s\S]{10,20000}?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    const b = m[3];
    const ruta = String(m[2]).replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
    const t = (b.match(/<h3[^>]*class="[^"]*manga-card__title[^"]*"[^>]*>([\s\S]*?)<\/h3>/i)
      || b.match(/<h4[^>]*\btitle="([^"]+)"/i)
      || b.match(/<img[^>]*\btitle="([^"]+)"/i) || ["", ""])[1] || "";
    const tit = clean(String(t).replace(/<[^>]*>/g, " "));
    // v0.4.113 — portada por data-src prioritario (el grid XHR nuevo de
    // la plataforma usa img.cover-bg-img; el título viaja en
    // h4.thumbnail-title[title]).
    const img = primeraImgDe(b) || (b.match(/data-lazy-src="([^"]+)"/i) || ["", ""])[1] || "";
    if (!tit || !ruta || seen[ruta]) continue;
    seen[ruta] = 1;
    out.push({ url: "/th" + ruta, title: tit, poster: thAbs(img), label: "+18" });
  }
  log("TH tarjetas: " + out.length);
  if (out.length) {
    // v0.4.111 — traza de portadas: el HOST real del que vienen (si no
    // está declarado en el manifiesto, Kino no la dibuja).
    const hosts = {};
    for (const it of out) {
      const mH = /^https?:\/\/([^/]+)/.exec(String(it.poster || ""));
      if (mH) hosts[mH[1]] = 1;
    }
    log("TH portadas: " + Object.keys(hosts).join(","));
  }
  if (!out.length) {
    // v0.4.108 — diagnóstico quirúrgico: si el marcado real usa
    // manga-card, enseño la ventana cruda alrededor de la primera (así
    // se ve el HTML EXACTO que trajo el teléfono, no una reconstrucción).
    const h = String(html || "");
    const i = h.indexOf("manga-card");
    const nC = (h.match(/manga-card/g) || []).length;
    const nL = (h.match(/\/library\//g) || []).length;
    log("TH html: " + h.length + "b, manga-card x" + nC + ", /library/ x" + nL
      + (i >= 0 ? ": " + h.slice(Math.max(0, i - 150), i + 650).replace(/\s+/g, " ")
               : ": " + h.replace(/\s+/g, " ").slice(0, 300)));
  }
  return out;
}

// v0.4.113 — la /biblioteca de la plataforma nueva atiende el orden y
// los filtros SOLO por su ruta XHR (responde JSON {html} con el grid;
// así lo pide la extensión keiyoushi de la plataforma nueva, con
// X-Requested-With). Por el GET de siempre sirve el orden por defecto
// SE SALTE el pedido: en el teléfono las filas «Populares» y
// «Recientes» salían idénticas (30 nov). Respaldo: si la ruta XHR no
// existe o no trae tarjetas, GET de siempre (comportamiento de antes).
async function thGetBiblio(ruta) {
  try {
    const espera = 1100 - (Date.now() - thUltimoPedido);
    if (espera > 0) await kino.sleep(espera);
    thUltimoPedido = Date.now();
    const r = await kino.fetch(TH_BASE + ruta, {
      headers: {
        Accept: "application/json, text/plain, */*",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent": UA_MOVIL,
        Referer: TH_BASE + "/biblioteca",
      },
      timeoutMs: 8000,
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const txt = await r.text();
    let html = String(txt);
    if (html.charAt(0) === "{") {
      const j = JSON.parse(txt);
      html = String(j.html || "");
    }
    if (html.length < 50 || html.indexOf("/library/") < 0) {
      throw new Error("XHR sin tarjetas (" + html.length + "b)");
    }
    log("TH biblio XHR: " + ruta.slice(0, 60) + " → " + html.length + "b");
    return html;
  } catch (eE) {
    log("TH biblio XHR falló (" + ((eE && eE.message) || eE) + "): GET de siempre");
    return thGet(ruta);
  }
}

// Biblioteca paginada: populares por likes_count, recientes por creation.
// v0.8.21 — LA RECETA OFICIAL, AL PIE DE LA LETRA: la extensión keiyoushi
// de TMOHentai pide la /biblioteca como DOCUMENTO (Fetch.DOCUMENT) con
// page + order_item + order_dir=desc — NO por el XHR del grid, que en el
// teléfono no distinguía creation del orden por defecto y dejaba
// «Populares» y «Recientes» con el mismo catálogo (la captura del 31-dic
// lo confirmó: Dog Trick y Una mujer fácil de ligar en ambas filas). El
// GET del documento trae los a.manga-card con su h3 y su portada, igual
// que los lee la extensión. `max` amplio (40) sirve al dedup del Inicio
// 18+: la tanda ancha de creation deja series nuevas aunque la casa
// sirva el mismo orden que likes_count.
async function thHome(page, orden, max) {
  return thCards(await thGet("/biblioteca?page=" + Math.max(1, page)
    + "&order_item=" + encodeURIComponent(orden || "likes_count")
    + "&order_dir=desc"), max || 20);
}

// v0.4.114 — recientes de VERDAD: /ultimas-subidas. El teléfono siguió
// viendo «Populares» y «Recientes» idénticas aun con la biblioteca XHR
// de la 0.4.113 (el orden creation no se distingue del por defecto en
// el grid del sitio). La plataforma nueva expone /ultimas-subidas
// (verificada en zonatmo.org, misma familia que tmohentai.app) con
// filas .upload-file-row que NO traen enlace a la ficha, solo el
// título (.upc__title): cada fila se resuelve con
// /api/search/suggest?q=<título> (la receta de la extensión keiyoushi
// de la plataforma; devuelve la ruta /library/ y la portada). Tope de
// 10 resoluciones por página (presupuesto del teléfono). Si la ruta no
// existe o no se resuelve ninguna, null → la biblioteca por creation
// queda de respaldo (comportamiento de la 0.4.113).
async function thSuggest(titulo) {
  const r = await kino.fetch(TH_BASE + "/api/search/suggest?q=" + encodeURIComponent(titulo), {
    headers: {
      Accept: "application/json, text/plain, */*",
      "X-Requested-With": "XMLHttpRequest",
      "User-Agent": UA_MOVIL,
      Referer: TH_BASE + "/",
    },
    timeoutMs: 8000,
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const arr = JSON.parse(await r.text());
  if (!Array.isArray(arr) || !arr.length) return null;
  const t = String(titulo).trim().toLowerCase();
  const hit = arr.find((x) => x && String(x.title || "").trim().toLowerCase() === t) || arr[0];
  const ruta = String(hit.url || "").replace(/^https?:\/\/[^/]+/i, "");
  if (ruta.indexOf("/library/") !== 0) return null;
  return { ruta: ruta, poster: String(hit.cover_url || hit.cover || "") };
}

async function thSubidas(page) {
  try {
    const html = await thGet("/ultimas-subidas?page=" + Math.max(1, page));
    const H = String(html);
    // v0.4.115 — el marcado real de tmohentai.app NO casa con el de
    // zonatmo.org (200 con cuerpo grande pero 0 filas en la 0.4.114): se
    // prueban las dos familias, comillas simples o dobles y fila
    // upload-file-row o upload-file; si nada casa, el Registro muestra un
    // trozo del HTML real para afinar sin adivinar.
    let filas = H.split(/class=["'][^"']*upload-file-row[^"']*["']/i).slice(1);
    if (filas.length < 2) filas = H.split(/class=["'][^"']*upload-file[^"']*["']/i).slice(1);
    if (!filas.length) {
      const p = H.search(/hace\s|upload-file|upc__title/i);
      log("TH subidas: sin filas, muestra: " + H.slice(Math.max(0, p - 150), p + 400).replace(/\s+/g, " "));
      log("TH subidas: sin filas, caigo a la biblioteca");
      return null;
    }
    const items = [];
    for (const fila of filas) {
      if (items.length >= 10) break;
      const mt = fila.match(/upc__title[^>]*>([\s\S]{1,300}?)<\//i)
        || fila.match(/<h[1-6][^>]*>([\s\S]{1,300}?)<\//i);
      const tit = clean(String(mt ? mt[1] : "").replace(/<[^>]*>/g, " "));
      if (!tit) continue;
      try {
        const res = await thSuggest(tit);
        if (!res) continue;
        items.push({ url: "/th" + res.ruta, title: tit,
          poster: thAbs(res.poster || primeraImgDe(fila)), label: "+18" });
      } catch (eS) {
        log("TH subidas: «" + tit.slice(0, 40) + "» sin resolver ("
          + ((eS && eS.message) || eS) + ")");
      }
    }
    log("TH subidas: " + filas.length + " filas, " + items.length + " resueltas");
    if (!items.length) return null;
    return items;
  } catch (eU) {
    log("TH subidas falló (" + ((eU && eU.message) || eU) + "): caigo a la biblioteca");
    return null;
  }
}

// v0.4.112 — catálogo completo de TMO con filtros (el método ShadeManga):
// la /biblioteca de la plataforma nueva acepta order_item, type,
// demography y status (extensiones keiyoushi de referencia).
async function thCatalogo(cat, page) {
  const pag = Math.max(1, page);
  const ruta = "/biblioteca?page=" + pag
    + "&order_item=" + encodeURIComponent(cat.order || "likes_count") + "&order_dir=desc"
    + "&type=" + encodeURIComponent(cat.type || "")
    + "&demography=" + encodeURIComponent(cat.demo || "")
    + "&status=" + encodeURIComponent(cat.status || "");
  log("TH catálogo: " + ruta);
  const html = await thGetBiblio(ruta);
  const items = thCards(html, CAT_POR_PAG);
  const tm = html.match(/([\d][\d,]*)\s*(?:series|mangas|resultados)/i);
  const num = tm ? tm[1].replace(/[^0-9]/g, "") : "";
  return { items: items, mas: items.length > 0,
    totalTxt: num ? num.replace(/(\d)(?=(\d{3})+$)/g, "$1.") : "" };
}

async function thBuscar(q) {
  const qq = String(q || "").trim();
  if (!qq) return [];
  return thCards(await thGet("/biblioteca?title=" + encodeURIComponent(qq)
    + "&order_item=likes_count&order_dir=desc"), 30);
}

// La ficha: h1#md-title, img#md-cover, sinopsis, tags label-info,
// autor md-badge--author y estado md-cover-card__status. Capítulos:
// a.md-preview-read-btn[href*=/view_uploads/] (si hay uno solo es el
// «Capítulo único» de la casa).
async function thSerie(url) {
  const html = await thGet(String(url).replace(/^\/th/, ""));
  const titulo = clean(((((html.match(/<h1[^>]*id="md-title"[^>]*>([\s\S]*?)<\/h1>/i)
    || html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)) || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const tagImg = (html.match(/<img[^>]*id="md-cover"[^>]*>/i) || [""])[0];
  const cov = thAbs((tagImg.match(/\b(?:data-src|data-lazy-src|src)="([^"]+)"/i) || ["", ""])[1] || "");
  const sin = clean((((html.match(/<div[^>]*class="[^"]*md-info-row--synopsis[^"]*"[^>]*>([\s\S]*?)<\/div>/i)
    || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const generos = [];
  const reTags = /<span[^>]*class="[^"]*label-info[^"]*"[^>]*>([\s\S]*?)<\/span>/gi;
  let mt;
  while ((mt = reTags.exec(html)) && generos.length < 12) {
    const g = clean(mt[1].replace(/<[^>]*>/g, " "));
    if (g) generos.push(g);
  }
  const autor = clean((((html.match(/class="[^"]*md-badge--author[^"]*"[^>]*>([\s\S]{0,200}?)<\//i)
    || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const estado = clean((((html.match(/class="[^"]*md-cover-card__status[^"]*"[^>]*>([\s\S]{0,80}?)<\//i)
    || ["", ""])[1]) || "").replace(/<[^>]*>/g, " ")).toLowerCase();
  const caps = [];
  const vistos = {};
  const reCaps = /<a[^>]*href="([^"]*\/view_uploads\/[^"]*)"[^>]*>([\s\S]{0,200}?)<\/a>/gi;
  let mc;
  while ((mc = reCaps.exec(html)) && caps.length < MAX_CAPS) {
    const rutaC = String(mc[1]).replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
    if (vistos[rutaC]) continue;
    vistos[rutaC] = 1;
    const txt = clean(mc[2].replace(/<[^>]*>/g, " "));
    const mn = txt.match(/[\d.]+/);
    const num = mn ? mn[0] : String(caps.length + 1);
    caps.push({ num: num, title: txt || ("Capítulo " + num), url: "/th" + rutaC });
  }
  // v0.4.111 — respaldo: enlaces /view_uploads/ sin depender de la
  // clase del botón (por si el marcado renombró md-preview-read-btn o
  // cambió comillas).
  if (!caps.length) {
    const reCaps2 = /<a[^>]*href=(["'])([^"']*\/view_uploads\/[^"']*)\1[^>]*>/gi;
    let md;
    while ((md = reCaps2.exec(html)) && caps.length < MAX_CAPS) {
      const rutaC = String(md[2]).replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
      if (vistos[rutaC]) continue;
      vistos[rutaC] = 1;
      caps.push({ num: String(caps.length + 1), title: "Capítulo " + (caps.length + 1), url: "/th" + rutaC });
    }
  }
  caps.sort((a, b) => (parseFloat(a.num) || 0) - (parseFloat(b.num) || 0));
  const meta = { title: titulo, poster: cov, overview: sin.slice(0, 600) };
  if (autor) meta.autor = autor;
  if (generos.length) meta.generos = generosLimpia(generos);
  if (estado) meta.estado = /complet/i.test(estado) ? "Completo" : "En curso";
  log("TH ficha: «" + titulo + "» con " + caps.length + " capítulos");
  if (!caps.length) {
    // v0.4.111 — diagnóstico: qué llegó de verdad en la ficha.
    const h = String(html || "");
    const nV = (h.match(/view_uploads/g) || []).length;
    const nB = (h.match(/md-preview-read-btn/g) || []).length;
    const iT = h.indexOf("md-title");
    log("TH ficha 0 caps: " + h.length + "b, view_uploads x" + nV + ", btn x" + nB
      + (iT >= 0 ? ": " + h.slice(Math.max(0, iT - 100), iT + 500).replace(/\s+/g, " ")
                 : ": " + h.replace(/\s+/g, " ").slice(0, 200)));
    return { meta: meta, chapters: [], aviso: "TMOHentai no trajo capítulos de esta serie: puede que la hayan retirado." };
  }
  return { meta: meta, chapters: caps.slice(0, TOPE_CAPS_SERIE) };
}

// Lector: #reader-wrap .reader-img-wrap img con data-src / data-original / src.
async function thImages(url) {
  const html = await thGet(String(url).replace(/^\/th/, ""));
  const out = [];
  const seen = {};
  const empuja = (u) => {
    const uu = thAbs(u);
    if (!uu || uu.indexOf("data:") === 0 || seen[uu]) return;
    seen[uu] = 1;
    out.push(uu);
  };
  const re = /<div[^>]*class="[^"]*reader-img-wrap[^"]*"[^>]*>([\s\S]{0,2000}?)<\/div>/gi;
  let m;
  while ((m = re.exec(html))) {
    const img = (m[1].match(/<img[^>]*>/i) || [""])[0];
    empuja((img.match(/\b(?:data-src|data-original|src)="([^"]+)"/i) || ["", ""])[1]);
  }
  if (!out.length) {
    // v0.4.111 — respaldo: las imágenes de la zona #reader-wrap, sin
    // depender de .reader-img-wrap (por si el marcado cambió).
    const iW = html.indexOf("reader-wrap");
    const zona = iW >= 0 ? html.slice(iW, iW + 400000) : html;
    const reI = /<img[^>]*>/gi;
    let mi;
    while ((mi = reI.exec(zona))) {
      const u = (mi[0].match(/\b(?:data-src|data-original|src)="([^"]+)"/i) || ["", ""])[1];
      if (u && /\.(jpe?g|png|gif|webp)([?#]|$)/i.test(u)) empuja(u);
    }
  }
  log("TH lector: " + out.length + " páginas");
  if (!out.length) {
    // v0.4.111 — diagnóstico: qué llegó de verdad en el lector.
    const h = String(html || "");
    const nW = (h.match(/reader-img-wrap/g) || []).length;
    const nI = (h.match(/<img/g) || []).length;
    log("TH lector 0 imgs: " + h.length + "b, reader-img-wrap x" + nW + ", img x" + nI
      + ": " + h.replace(/\s+/g, " ").slice(0, 200));
  }
  return out;
}

// ------------------------------------------------ ZonaTMO (zt)
// v0.8.17 — LA DÉCIMA FUENTE: ZonaTMO (zonatmo.to), la casa ORIGINAL
// (la que fue TuMangaOnline; lectortmo.online, zonatmo.org y zonatmo.net
// son clones — lo delatan sus propias páginas y las issues de keiyoushi:
// la oficial vive hoy en zonatmo.to). Estrenó plataforma nueva: una API
// JSON en /wp-api/api (receta de la extensión oficial multisrc «zonatmo»
// de keiyoushi): tops/views/month (populares), listing/manga (con
// orderBy y filtros genres[]/type[]/demography[]/status[]/erotic),
// single/manga/<slug> (ficha), single/manga/<slug>/chapters?page=N
// (capítulos paginados) y single/manga/<slug>/<capSlug> (el lector
// devuelve {chapter:{jit, images}} y las páginas se sirven de
// cdn.zonatmo.to/manga/<jit>/<archivo>). El +18 de la casa sigue en
// TMOHentai (la sección 18+ de siempre); aquí entra su lado SFW
// (erotic=0 en el listado, como MangaOni con adulto=false).
const ZT_BASE = "https://zonatmo.to";

// Los identificadores de la casa (la extensión oficial los lista
// completos; el sitio tiene algunos términos con dos ids — se usa uno).
const ZT_TIPO_NOMBRE = { 14: "Manga", 87: "Manhwa", 31: "Manhua", 207: "Doujinshi",
  976: "OEL", 12312: "One shot", 214: "Novela" };
const ZT_TIPOS = [["", "Cualquier tipo"], ["14", "Manga"], ["87", "Manhwa"], ["31", "Manhua"],
  ["12312", "One shot"], ["976", "OEL"], ["214", "Novela"], ["207", "Doujinshi"]];
const ZT_DEMO = [["", "Cualquiera"], ["13", "Shounen"], ["20", "Shoujo"], ["45", "Seinen"],
  ["55", "Josei"], ["633", "Kodomo"]];
const ZT_ESTADOS = [["", "Cualquier estado"], ["12", "Publicándose"], ["19", "Finalizado"],
  ["174", "Pausado"], ["198", "Cancelado"]];
const ZT_GENEROS = [["", "Todos los géneros"], ["2", "Acción"], ["3", "Aventura"], ["4", "Comedia"],
  ["15", "Drama"], ["16", "Romance"], ["5", "Fantasia"], ["21", "Ciencia Ficción"], ["7", "Sobrenatural"],
  ["36", "Psicológico"], ["8", "Harem"], ["6", "Magia"], ["23", "Vida Escolar"], ["32", "Ecchi"],
  ["26", "Artes Marciales"], ["40", "Misterio"], ["46", "Tragedia"], ["82", "Horror"], ["88", "Demonios"],
  ["99", "Samurái"], ["103", "Boys Love"], ["22", "Girls Love"], ["33", "Recuentos de la vida"],
  ["37", "Deporte"], ["60", "Reencarnación"], ["147", "Realidad"], ["116", "Superpoderes"],
  ["112", "Supervivencia"], ["144", "Mecha"], ["49", "Thriller"], ["181", "Gore"], ["183", "Género Bender"],
  ["342", "Militar"], ["1109", "Guerra"], ["81", "Historia"], ["1027", "Familia"], ["219", "Niños"],
  ["141", "Oeste"], ["111", "Policiaco"], ["41", "Crimen"], ["6198", "Animación"], ["861", "Apocalíptico"],
  ["356", "Ciberpunk"], ["27", "Realidad Virtual"], ["12915", "Academia"], ["12895", "Isekai"],
  ["12867", "Cultivo"], ["12868", "Sistema de Niveles"], ["12918", "Primer amor"], ["12921", "Universidad"],
  ["12923", "Amigos de la infancia"], ["12925", "Amigos con derechos"], ["12926", "Hombres lobo"],
  ["12891", "Venganza"], ["12892", "Historias cortas"], ["1168", "Extranjero"], ["820", "Parodia"],
  ["470", "Telenovela"], ["403", "Musica"], ["1464", "Traps"], ["345", "Vampiros"]];
// El listado ordena por orderBy (order asc/desc): los recién
// actualizados son el orden por defecto de la casa.
const ORDEN_ZT = [["", "Actualizados (como la página)"], ["manga_id", "Añadidos"],
  ["score", "Puntuación"], ["title", "A-Z"], ["total_chapters", "Más capítulos"],
  ["year_start", "Año de inicio"], ["year_end", "Año de fin"]];

// El JSON de la casa: todo viaja envuelto en {data: …} y las listas
// traen {items: […], pagination: {has_next, total_pages}}.
async function ztJson(ruta) {
  const r = await kino.fetch(ZT_BASE + "/wp-api/api" + ruta, {
    headers: {
      Accept: "application/json, text/plain, */*",
      "X-Requested-With": "XMLHttpRequest",
      "Accept-Language": "es-419,es;q=0.9",
      "User-Agent": UA_MOVIL,
      Referer: ZT_BASE + "/",
    },
    timeoutMs: 10000,
  });
  if (!r.ok) {
    throw kino.error("network", "HTTP " + r.status, {
      userMessage: "No se pudo conectar con ZonaTMO (HTTP " + r.status + "). Inténtalo de nuevo." });
  }
  const txt = await r.text();
  const j = JSON.parse(txt);
  log("ZT " + ruta.slice(0, 60) + " → " + txt.length + "b");
  return j;
}

// Las tarjetas del listado: slug, título, portada (el cover llega como
// ruta de /wp-content/uploads) y el tipo como etiqueta.
function ztCards(j, max) {
  const items = (j && j.data && j.data.items) || (j && j.data) || [];
  const out = [];
  for (let i = 0; i < items.length && out.length < (max || 30); i++) {
    const m = items[i] || {};
    const slug = String(m.slug || "").replace(/[^a-z0-9-]/gi, "");
    const t = clean(String(m.title || ""));
    if (!slug || !t) continue;
    const tipoId = Array.isArray(m.types) && m.types.length ? m.types[0] : 0;
    out.push({ url: "/zt/manga/" + slug + "/", title: t,
      poster: m.cover ? ZT_BASE + "/wp-content/uploads" + String(m.cover) : "",
      label: ZT_TIPO_NOMBRE[tipoId] || "" });
  }
  log("ZT tarjetas: " + out.length);
  return out;
}

// El listado con filtros (catálogo, búsqueda y «Actualizados» del
// Inicio): orderBy/order, un género, tipo, demografía, estado y el
// lado SFW de la casa (erotic=0, como MangaOni con adulto=false).
function ztRutaListado(cat, page1, q) {
  const orden = (cat && cat.order) || "last_chapter_date";
  let p = "/listing/manga?page=" + Math.max(1, page1 || 1) + "&postsPerPage=30&erotic=0"
    + "&orderBy=" + encodeURIComponent(orden)
    + "&order=" + (orden === "title" ? "asc" : "desc");
  if (q) p += "&search=" + encodeURIComponent(String(q));
  if (cat && cat.genre) p += "&genres[]=" + encodeURIComponent(cat.genre);
  if (cat && cat.type) p += "&type[]=" + encodeURIComponent(cat.type);
  if (cat && cat.demo) p += "&demography[]=" + encodeURIComponent(cat.demo);
  if (cat && cat.status) p += "&status[]=" + encodeURIComponent(cat.status);
  return p;
}

// El catálogo completo de ZonaTMO: el listado con sus filtros, con el
// «hay más» que la propia API declara (pagination.has_next).
async function ztCatalog(cat, page1) {
  const j = await ztJson(ztRutaListado(cat, page1, ""));
  const items = ztCards(j, CAT_POR_PAG);
  const mas = !!(j && j.data && j.data.pagination && j.data.pagination.has_next);
  return { items: items, mas: mas || items.length > 0 };
}

async function ztBuscar(q) {
  const qq = String(q || "").trim();
  if (!qq) return [];
  return ztCards(await ztJson(ztRutaListado({ order: "score" }, 1, qq)), 30);
}

// El id del estado/demografía/género → su nombre (la ficha los trae
// como arreglos de ids, como el listado).
function ztNombresDe(ids, tabla) {
  const out = [];
  for (let i = 0; i < (ids || []).length && out.length < 14; i++) {
    const n = tabla[ids[i]];
    if (n && out.indexOf(n) < 0) out.push(n);
  }
  return out;
}

const ZT_GENERO_NOMBRE = {};
for (const g of ZT_GENEROS) if (g[0]) ZT_GENERO_NOMBRE[parseInt(g[0], 10)] = g[1];
const ZT_ESTADO_NOMBRE = { 12: "Publicándose", 12856: "Publicándose", 12866: "Publicándose",
  12869: "Publicándose", 19: "Finalizado", 12874: "Finalizado", 174: "Pausado", 12922: "Pausado",
  198: "Cancelado" };
const ZT_DEMO_NOMBRE = { 55: "Josei", 633: "Kodomo", 45: "Seinen", 20: "Shoujo", 13: "Shounen" };

// La ficha con TODOS sus capítulos: la API los pagina (order=desc, de
// los más nuevos a los viejos) y declara total_pages; se recogen las
// páginas hasta agotarlas (tope de 12 páginas de presupuesto por si una
// serie es kilométrica) y se entregan del 1 al más nuevo, como las
// demás casas. El capítulo se guarda como /zt/manga/<slug>/<capSlug>/.
async function ztSerie(url) {
  const slug = String(url || "").replace(/^[/]zt[/]manga[/]/, "").split("/")[0];
  if (!slug) return { meta: { title: "Serie", poster: "", overview: "" }, chapters: [] };
  const j = await ztJson("/single/manga/" + slug);
  const m = (j && j.data) || {};
  const meta = { title: clean(String(m.title || "Serie")),
    poster: m.cover ? ZT_BASE + "/wp-content/uploads" + String(m.cover) : "",
    overview: clean(String(m.overview || "")) === "Información no completada" ? "" : clean(String(m.overview || "")) };
  meta.totalCaps = 0;
  const autores = [];
  for (const a of (m.author || [])) {
    const n = clean(String((a && a.name) || ""));
    if (n && autores.indexOf(n) < 0) autores.push(n);
  }
  if (autores.length) meta.autor = autores.join(", ");
  const generos = ztNombresDe(m.types, ZT_TIPO_NOMBRE).concat(ztNombresDe(m.demography, ZT_DEMO_NOMBRE))
    .concat(ztNombresDe(m.genres, ZT_GENERO_NOMBRE));
  if (generos.length) meta.generos = generosLimpia(generos);
  const estadoTxt = ztNombresDe(m.status, ZT_ESTADO_NOMBRE)[0] || "";
  if (estadoTxt) meta.estado = /finalizado/i.test(estadoTxt) ? "Completo" : /pausado|cancelado/i.test(estadoTxt) ? "Pausado" : "En curso";
  if (m.score && m.score > 0) meta.puntos = "★ " + String(m.score).slice(0, 4);
  // v0.8.18 — LOS OTROS NOMBRES DE ZONATMO: la ficha de la API trae
  // alt_titles (inglés, coreano, original) y synonyms; hasta hoy se
  // tiraban. Viajan como meta.alts para que AniTrack los pruebe
  // cuando el título en español no calce — así la misma serie marca
  // desde ZonaTMO igual que desde MangaDex o Mangas Oni. Sin el
  // propio título, sin repetidos, hasta 4 (avisarAnitrack deduplica
  // otra vez y manda 3).
  const altsZt = [];
  const altsZtSuma = (v) => {
    const s = clean(String(v || "")).trim();
    if (s && s.length >= 2 && s !== meta.title && altsZt.indexOf(s) < 0 && altsZt.length < 4) altsZt.push(s);
  };
  for (const s of (m.alt_titles || [])) altsZtSuma(s);
  for (const s of (m.synonyms || [])) altsZtSuma(s && s.text);
  if (altsZt.length) meta.alts = altsZt;
  // Los capítulos, página por página.
  const caps = [];
  const vistos = {};
  let total = 1;
  for (let pg = 1; pg <= total && pg <= 12; pg++) {
    const jc = await ztJson("/single/manga/" + slug + "/chapters?page=" + pg + "&order=desc");
    const d = (jc && jc.data) || {};
    const items = d.items || [];
    total = (d.pagination && d.pagination.total_pages) || pg;
    for (const c of items) {
      const cslug = String((c && c.slug) || "").replace(/[^a-z0-9-]/gi, "");
      if (!cslug || vistos[cslug]) continue;
      vistos[cslug] = 1;
      const num = String((c && c.chapter_number !== undefined && c.chapter_number !== null) ? c.chapter_number : (caps.length + 1));
      caps.push({ num: num, title: "Capítulo " + num.replace(/\.0$/, ""), url: "/zt/manga/" + slug + "/" + cslug + "/" });
    }
    if (!items.length) break;
  }
  // La API los trae de los más nuevos a los viejos: se entregan del 1
  // al más nuevo (el orden común del plugin).
  caps.sort(function (a, b) { return (parseFloat(a.num) || 0) - (parseFloat(b.num) || 0); });
  meta.totalCaps = caps.length;
  log("ZT ficha: «" + meta.title + "» con " + caps.length + " capítulos");
  if (!caps.length) {
    return { meta: meta, chapters: [],
      aviso: "ZonaTMO no trajo capítulos de esta serie: puede que la hayan retirado." };
  }
  return { meta: meta, chapters: caps.slice(0, TOPE_CAPS_SERIE) };
}

// El lector: /single/manga/<slug>/<capSlug> devuelve
// {chapter:{jit, images:[{image_url, page_number}]}} y las páginas se
// sirven del CDN de la casa: cdn.zonatmo.to/manga/<jit>/<archivo>.
async function ztImages(url) {
  const trozos = String(url || "").replace(/^[/]zt[/]manga[/]/, "").split("/");
  const slug = trozos[0] || "";
  const cslug = trozos[1] || "";
  if (!slug || !cslug) return [];
  const j = await ztJson("/single/manga/" + slug + "/" + cslug);
  const cap = (j && j.data && j.data.chapter) || {};
  const jit = String(cap.jit || "");
  if (!jit) {
    log("ZT lector sin jit: " + String(url).slice(0, 80));
    return [];
  }
  const imgs = (cap.images || []).slice().sort(function (a, b) {
    return (parseInt(a.page_number, 10) || 0) - (parseInt(b.page_number, 10) || 0); });
  const out = [];
  for (const im of imgs) {
    const f = String((im && im.image_url) || "");
    if (f) out.push("https://cdn.zonatmo.to/manga/" + jit + "/" + f.replace(/^[/]+/, ""));
  }
  log("ZT lector: " + out.length + " páginas");
  return out;
}

// v0.8.19 — LA SONDA DEL CAPÍTULO FANTASMA: pide el primer byte de la
// primera página con la presentación de la casa. El CDN de ZonaTMO,
// cuando una subida quedó rota en su servidor, contesta 200 con el
// cuerpo VACÍO (ni 404: por eso el lector pintaba negro sin decir
// nada). Con la sonda en la mano el lector puede avisar con la
// verdad. Solo concluye ROTO si el CDN CONTESTÓ y el cuerpo no trajo
// ni un byte; cualquier rebote (red, timeout) devuelve false y el
// capítulo se sirve tal cual: jamás un falso aviso.
async function ztSondaRoto(primerUrl) {
  try {
    const sonda = await kino.fetch(String(primerUrl || ""), {
      headers: { Referer: ZT_BASE + "/", "User-Agent": UA_MOVIL,
        Range: "bytes=0-0", Accept: "image/webp,image/*,*/*" },
      timeoutMs: 9000,
    });
    if (!sonda || !sonda.ok) {
      log("ZT sonda: HTTP " + ((sonda && sonda.status) || "sin") + " (no se concluye nada)");
      return false;
    }
    const cuerpo = await sonda.text();
    if (cuerpo && cuerpo.length) {
      log("ZT sonda: la primera página trae " + cuerpo.length + " letras: el capítulo está sano");
      return false;
    }
    log("ZT sonda: el CDN contestó 200 pero con el cuerpo VACÍO: capítulo fantasma");
    return true;
  } catch (e) {
    log("ZT sonda rebotó (" + ((e && e.message) || e) + "): no se concluye nada");
    return false;
  }
}

// --------------------------------------------- ZonaTMO.org (zo)
// v0.8.20 — LA UNDÉCIMA FUENTE: ZonaTMO.org, el ESPEJO VIVO de la casa
// TMO. La historia quedó contada en la 0.8.19: zonatmo.to (la original)
// quedó CONGELADA (sus últimas subidas reales son del 8-jun-2026) y su
// CDN sirve capítulos con el cuerpo vacío; el espejo .org sigue VIVO
// (subidas del mismo día, con grupos y bot de la casa — la persona lo
// comprobó con sus ojos y pidió traerlo). Receta de la extensión
// keiyoushi «zonatmoorgunoriginal»: HTML clásico de la plataforma —
// la /biblioteca atiende título, filtros y orden SOLO por su ruta XHR
// (X-Requested-With, responde JSON {html} con el grid), las recién
// subidas en /ultimas-subidas (filas .upload-file-row SIN enlace a la
// ficha: cada título se resuelve con /api/search/suggest), la ficha
// /library/<type>/<id>/<slug> con .zt-hd__* — y sus OTROS NOMBRES en
// p.zt-hd__alt + details.zt-hd__alts viajan como meta.alts (la paridad
// de la 0.8.18: la misma serie marca en AniTrack desde aquí igual que
// desde MangaDex o Mangas Oni) —, capítulos li.upload-link con
// data-chapter-number y enlaces /view_uploads/<id> (VARIOS grupos
// pueden subir el MISMO número: manda el primero) y el lector
// #reader-wrap img.reader-image. Construida a ciegas contra esa
// receta (el .org bloquea el sondeo automatizado de esta casa de
// pruebas), igual que TMOHentai — que funciona en el teléfono.
const ZO_BASE = "https://zonatmo.org";
let zoUltimoPedido = 0;

function zoAbs(u) {
  const s = String(u || "");
  if (!s) return "";
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.indexOf("http") === 0) return s;
  return ZO_BASE + (s.charAt(0) === "/" ? "" : "/") + s;
}

// La casa pide calma (su extensión oficial anda a 2 por segundo): cada
// pedido espera su turno con el reloj, a 600 ms.
async function zoGet(ruta) {
  const espera = 600 - (Date.now() - zoUltimoPedido);
  if (espera > 0) await kino.sleep(espera);
  zoUltimoPedido = Date.now();
  const r = await kino.fetch(ZO_BASE + ruta, {
    headers: {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "Accept-Language": "es-419,es;q=0.9",
      "User-Agent": UA_MOVIL,
      Referer: ZO_BASE + "/",
    },
    timeoutMs: 10000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con ZonaTMO.org (HTTP " + r.status + "). Inténtalo de nuevo.",
  });
  const zoTxt = await r.text();
  log("ZO GET " + ruta.slice(0, 60) + " → " + r.status + ", " + zoTxt.length + "b");
  return zoTxt;
}

// La /biblioteca de verdad: sus filtros y su orden viajan por la ruta
// XHR de la casa (JSON {html} con el grid), como en tmohentai.app —
// la plataforma es la misma. Respaldo: si el XHR no existe o no trae
// tarjetas, el GET de siempre.
async function zoBiblio(ruta) {
  try {
    const espera = 600 - (Date.now() - zoUltimoPedido);
    if (espera > 0) await kino.sleep(espera);
    zoUltimoPedido = Date.now();
    const r = await kino.fetch(ZO_BASE + ruta, {
      headers: {
        Accept: "application/json, text/plain, */*",
        "X-Requested-With": "XMLHttpRequest",
        "Accept-Language": "es-419,es;q=0.9",
        "User-Agent": UA_MOVIL,
        Referer: ZO_BASE + "/biblioteca",
      },
      timeoutMs: 10000,
    });
    if (!r.ok) throw new Error("HTTP " + r.status);
    const txt = await r.text();
    let html = String(txt);
    if (html.charAt(0) === "{") {
      const j = JSON.parse(txt);
      html = String(j.html || "");
    }
    if (html.length < 50 || html.indexOf("/library/") < 0) {
      throw new Error("XHR sin tarjetas (" + html.length + "b)");
    }
    log("ZO biblio XHR: " + ruta.slice(0, 60) + " → " + html.length + "b");
    return html;
  } catch (eE) {
    log("ZO biblio XHR falló (" + ((eE && eE.message) || eE) + "): GET de siempre");
    return zoGet(ruta);
  }
}

// Las tarjetas del grid #library-grid: enlaces /library/<type>/<id>/<slug>
// con el título en h4.thumbnail-title[title] y la portada en
// img.cover-bg-img (primeraImgDe ya prefiere data-src).
function zoCards(html, max) {
  const out = [];
  const seen = {};
  const re = /<a[^>]*href=(["'])([^"']*\/library\/[^"']*)\1[^>]*>([\s\S]{10,20000}?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    const b = m[3];
    const ruta = String(m[2]).replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
    const t = (b.match(/<h4[^>]*\btitle="([^"]+)"/i)
      || b.match(/<h4[^>]*class=["'][^"']*thumbnail-title[^"']*["'][^>]*>([\s\S]{1,300}?)<\/h4>/i)
      || b.match(/<h[1-6][^>]*>([\s\S]{1,300}?)<\/h[1-6]>/i) || ["", ""])[1] || "";
    const tit = clean(String(t).replace(/<[^>]*>/g, " "));
    const img = primeraImgDe(b);
    if (!tit || !ruta || seen[ruta]) continue;
    seen[ruta] = 1;
    out.push({ url: "/zo" + (ruta.charAt(0) === "/" ? "" : "/") + ruta, title: tit, poster: zoAbs(img) });
  }
  log("ZO tarjetas: " + out.length);
  if (!out.length) {
    const h = String(html || "");
    const nL = (h.match(/\/library\//g) || []).length;
    log("ZO html: " + h.length + "b, /library/ x" + nL
      + ": " + h.replace(/\s+/g, " ").slice(0, 300));
  }
  return out;
}

// El resolvedor de la casa: /api/search/suggest?q= devuelve el arreglo
// [{title,url,type,cover_url}] — la primera entrada /library/ gana.
async function zoSuggest(titulo) {
  const r = await kino.fetch(ZO_BASE + "/api/search/suggest?q=" + encodeURIComponent(titulo), {
    headers: {
      Accept: "application/json, text/plain, */*",
      "X-Requested-With": "XMLHttpRequest",
      "User-Agent": UA_MOVIL,
      Referer: ZO_BASE + "/",
    },
    timeoutMs: 10000,
  });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const arr = JSON.parse(await r.text());
  if (!Array.isArray(arr) || !arr.length) return null;
  const t = String(titulo).trim().toLowerCase();
  const conBiblio = arr.filter((x) => x && String(x.url || "").indexOf("/library/") >= 0);
  if (!conBiblio.length) return null;
  const hit = conBiblio.find((x) => String(x.title || "").trim().toLowerCase() === t) || conBiblio[0];
  const ruta = String(hit.url || "").replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
  if (ruta.indexOf("/library/") !== 0) return null;
  return { ruta: ruta, poster: String(hit.cover_url || hit.cover || "") };
}

// La ruta de la biblioteca con los filtros del catálogo (la firma de la
// casa: title, _pg, filter_by, order_item/order_dir, type, demography,
// status, genders[] y la página). Sin orden elegido NO se mandan los
// parámetros de orden: la casa sirve su página como siempre.
function zoRutaBiblio(cat, page1, q) {
  const c = cat || {};
  let p = "/biblioteca?title=" + encodeURIComponent(q || "") + "&_pg=1"
    + "&filter_by=" + encodeURIComponent(c.filterBy || "");
  if (c.order) p += "&order_item=" + encodeURIComponent(c.order)
    + "&order_dir=" + encodeURIComponent(c.orderDir || "desc");
  p += "&type=" + encodeURIComponent(c.type || "")
    + "&demography=" + encodeURIComponent(c.demo || "")
    + "&status=" + encodeURIComponent(c.status || "");
  if (c.genre) p += "&genders[]=" + encodeURIComponent(c.genre);
  p += "&page=" + Math.max(1, page1 || 1);
  return p;
}

// Una página de la biblioteca a tarjetas (populares = likes_count,
// recientes de respaldo = creation).
async function zoHome(page, orden, max) {
  return zoCards(await zoBiblio(zoRutaBiblio({ order: orden || "likes_count", orderDir: "desc" },
    page, "")), max || 20);
}

// Los tipos que etiquetan las filas de /ultimas-subidas (data-zt-type).
const ZO_TIPO_LABEL = { manga: "Manga", manhwa: "Manhwa", manhua: "Manhua", webtoon: "Webtoon",
  novel: "Novela", comic: "Comic", one_shot: "One shot", doujinshi: "Doujinshi", oel: "OEL" };

// Los filtros estáticos de la biblioteca del .org (los mismos valores
// de la extensión keiyoushi zonatmoorgunoriginal, Filters.kt); los
// géneros son dinámicos (zoGeneros).
const ZO_TIPOS = [["", "Cualquier tipo"], ["manga", "Manga"], ["manhua", "Manhua"],
  ["manhwa", "Manhwa"], ["webtoon", "Webtoon"], ["novel", "Novela"], ["comic", "Comic"],
  ["one_shot", "One shot"], ["doujinshi", "Doujinshi"], ["oel", "OEL"]];
const ZO_DEMO = [["", "Cualquiera"], ["seinen", "Seinen"], ["shoujo", "Shojo"],
  ["shounen", "Shonen"], ["josei", "Josei"], ["kodomo", "Kodomo"]];
const ZO_ESTADOS = [["", "Cualquier estado"], ["ongoing", "En emisión"],
  ["completed", "Completado"], ["ended", "Finalizado"], ["hiatus", "En pausa"],
  ["cancelled", "Cancelado"]];
const ORDEN_ZO = [["", "Como la página"], ["likes_count", "Más me gusta"],
  ["creation", "Recientes"], ["score", "Puntuación"], ["alphabetically", "A-Z"],
  ["num_chapters", "Más capítulos"], ["release_date", "Fecha de estreno"]];

// Las recién subidas de VERDAD: /ultimas-subidas con filas
// .upload-file-row (la misma página que la persona ve en el navegador)
// — la fila trae el título (.upc__title) pero NO el enlace a la ficha:
// cada título se resuelve con el suggest (tope de 10 resoluciones por
// página, el presupuesto del teléfono). Sin filas → null y la
// biblioteca por creation queda de respaldo.
async function zoSubidas(page) {
  try {
    const html = await zoGet("/ultimas-subidas?page=" + Math.max(1, page));
    const H = String(html);
    const filas = H.split(/class=["'][^"']*upload-file-row[^"']*["']/i).slice(1);
    if (!filas.length) {
      log("ZO subidas: sin filas, caigo a la biblioteca");
      return null;
    }
    const items = [];
    for (const fila of filas) {
      if (items.length >= 10) break;
      const mt = fila.match(/upc__title[^>]*>([\s\S]{1,300}?)<\//i)
        || fila.match(/<h[1-6][^>]*>([\s\S]{1,300}?)<\//i);
      const tit = clean(String(mt ? mt[1] : "").replace(/<[^>]*>/g, " "));
      if (!tit) continue;
      try {
        const res = await zoSuggest(tit);
        if (!res) continue;
        const tp = (fila.match(/data-zt-type=["']([^"']+)["']/i) || ["", ""])[1];
        items.push({ url: "/zo" + (res.ruta.charAt(0) === "/" ? "" : "/") + res.ruta, title: tit,
          poster: zoAbs(res.poster || primeraImgDe(fila)), label: ZO_TIPO_LABEL[tp] || "" });
      } catch (eS) {
        log("ZO subidas: «" + tit.slice(0, 40) + "» sin resolver ("
          + ((eS && eS.message) || eS) + ")");
      }
    }
    log("ZO subidas: " + filas.length + " filas, " + items.length + " resueltas");
    if (!items.length) return null;
    return items;
  } catch (eU) {
    log("ZO subidas falló (" + ((eU && eU.message) || eU) + "): caigo a la biblioteca");
    return null;
  }
}

// Los géneros de la casa son DINÁMICOS (labels for="gender_<id>" en la
// /biblioteca): se bajan UNA vez y viven una semana en el almacén (el
// patrón de las opciones de Mangas.in).
function zoGuardarGeneros(html) {
  const h = String(html || "");
  const out = [];
  const re = /<label[^>]*\bfor=["']gender_(\d+)["'][^>]*>([\s\S]{0,150}?)<\/label>/gi;
  let m;
  while ((m = re.exec(h)) && out.length < 90) {
    const id = m[1];
    const t = clean(String(m[2]).replace(/<[^>]*>/g, " "));
    if (id && t) out.push([id, t]);
  }
  if (out.length) {
    setJson("zoCats", { ts: Date.now(), cats: out });
    log("ZO géneros guardados: " + out.length);
    return true;
  }
  return false;
}

function zoGeneros() {
  const base = [["", "Todos los géneros"]];
  const c = getJson("zoCats", null);
  const cats = (c && Array.isArray(c.cats)) ? c.cats : [];
  for (let i = 0; i < cats.length && i < 90; i++) base.push([String(cats[i][0]), String(cats[i][1])]);
  return base;
}

// El catálogo completo del .org: la biblioteca con sus filtros (el
// «hay más» lo declara el rel=next del grid) y los géneros dinámicos
// refrescados si aún no han llegado.
async function zoCatalog(cat, page1) {
  try {
    const gc = getJson("zoCats", null);
    if (!gc || !Array.isArray(gc.cats) || !gc.cats.length) {
      zoGuardarGeneros(await zoGet("/biblioteca?page=1"));
    }
  } catch (eG) { log("ZO géneros: " + ((eG && eG.message) || eG)); }
  const ruta = zoRutaBiblio(cat, page1, "");
  log("ZO catálogo: " + ruta);
  const html = await zoBiblio(ruta);
  const items = zoCards(html, CAT_POR_PAG);
  const tm = html.match(/([\d][\d,]*)\s*(?:series|mangas|resultados)/i);
  const num = tm ? tm[1].replace(/[^0-9]/g, "") : "";
  return { items: items, mas: items.length > 0 && /rel=["']next["']/i.test(html),
    totalTxt: num ? num.replace(/(\d)(?=(\d{3})+$)/g, "$1.") : "" };
}

async function zoBuscar(q) {
  const qq = String(q || "").trim();
  if (!qq) return [];
  return zoCards(await zoBiblio(zoRutaBiblio({}, 1, qq)), 30);
}

// La ficha: título h1.zt-hd__title, portada .zt-hd__cover img, autor
// (.zt-hd__facts con filter_by=author), géneros a.zt-hd__genre, estado
// .zt-hd__state--publishing/ended/hiatus/cancelled, los OTROS NOMBRES
// (p.zt-hd__alt con «; » + details.zt-hd__alts) y la sinopsis
// #manga-synopsis. Capítulos: li.upload-link con data-chapter-number y
// su primer enlace /view_uploads/ (varios grupos pueden subir el MISMO
// número: manda el primero).
async function zoSerie(url) {
  const ruta = String(url || "").replace(/^[/]zo/, "").replace(/[?#].*$/, "");
  if (!/^[/]library[/][^/]+[/][^/]+[/][^/]+/.test(ruta)) {
    return { meta: { title: "Serie", poster: "", overview: "" }, chapters: [] };
  }
  const html = await zoGet(ruta);
  const H = String(html);
  const titulo = clean(((((H.match(/<h1[^>]*class=["'][^"']*zt-hd__title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i)
    || H.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)) || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const iCov = H.search(/zt-hd__cover/i);
  const tagCov = iCov >= 0
    ? ((H.slice(iCov, iCov + 900).match(/<img[^>]*>/i) || [""])[0])
    : ((H.match(/<img[^>]*class=["'][^"']*cover[^"']*["'][^>]*>/i) || [""])[0]);
  const cov = zoAbs((tagCov.match(/\b(?:data-src|data-lazy-src|src)="([^"]+)"/i) || ["", ""])[1] || "");
  const sin = clean((((H.match(/id=["']manga-synopsis["'][^>]*>([\s\S]{0,4000}?)<\/(?:p|div)>/i)
    || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const meta = { title: titulo || "Serie", poster: cov, overview: sin.slice(0, 600) };
  const autores = [];
  const reAut = /<a[^>]*href=["'][^"']*filter_by=author[^"']*["'][^>]*>([\s\S]{0,120}?)<\/a>/gi;
  let mA;
  while ((mA = reAut.exec(H)) && autores.length < 3) {
    const n = clean(String(mA[1]).replace(/<[^>]*>/g, " "));
    if (n && n.toLowerCase() !== "desconocido" && autores.indexOf(n) < 0) autores.push(n);
  }
  if (autores.length) meta.autor = autores.join(", ");
  const generos = [];
  const reG = /<a[^>]*class=["'][^"']*zt-hd__genre[^"']*["'][^>]*>([\s\S]{0,80}?)<\/a>/gi;
  let mG;
  while ((mG = reG.exec(H)) && generos.length < 14) {
    const g = clean(String(mG[1]).replace(/<[^>]*>/g, " "));
    if (g) generos.push(g);
  }
  if (generos.length) meta.generos = generosLimpia(generos);
  const est = (H.match(/class=["'][^"']*zt-hd__state--(publishing|ended|hiatus|cancelled)[^"']*["']/i) || ["", ""])[1];
  if (est) meta.estado = est === "publishing" ? "En curso"
    : (est === "hiatus" || est === "cancelled") ? "Pausado" : "Completo";
  // v0.8.18 (paridad) — LOS OTROS NOMBRES: p.zt-hd__alt (separados por
  // «; ») y los del details.zt-hd__alts viajan como meta.alts para que
  // AniTrack los pruebe cuando el título en español no calce. Sin el
  // propio título, sin repetidos, hasta 4.
  const zoAltLimpia = (s) => {
    let t = clean(String(s || "")).trim();
    const mm = t.match(/^([^:]{8,40}):\s*(.+)$/);
    if (mm && /\b(como|nombres|conocid|otro|tambi)/i.test(mm[1])) t = mm[2].trim();
    return t;
  };
  const alts = [];
  const altsSuma = (v) => {
    const s = zoAltLimpia(v);
    if (s && s.length >= 2 && s !== titulo && alts.indexOf(s) < 0 && alts.length < 4) alts.push(s);
  };
  const mAlt = H.match(/<p[^>]*class=["'][^"']*zt-hd__alt[^"']*["'][^>]*>([\s\S]*?)<\/p>/i);
  if (mAlt) {
    const partes = String(mAlt[1]).replace(/<[^>]*>/g, " ").split(/;\s*/);
    for (const s of partes) altsSuma(s);
  }
  const mAlts = H.match(/zt-hd__alts[\s\S]{0,3000}?<\/details>/i);
  if (mAlts) {
    const reLi = /<li[^>]*>([\s\S]{0,150}?)<\/li>/gi;
    let mL;
    while ((mL = reLi.exec(mAlts[0]))) altsSuma(mL[1]);
  }
  if (alts.length) meta.alts = alts;
  // Los capítulos: cada li.upload-link con su data-chapter-number; el
  // primer enlace /view_uploads/ del bloque (varios grupos pueden subir
  // el mismo número: manda el primero).
  const caps = [];
  const vistosNum = {};
  const reLi2 = /<li([^>]*class=["'][^"']*upload-link[^"']*["'][^>]*)>/gi;
  let mL2;
  while ((mL2 = reLi2.exec(H)) && caps.length < MAX_CAPS) {
    const attrs = mL2[1];
    const desde = mL2.index + mL2[0].length;
    const fin = H.indexOf("</li>", desde);
    const bl = H.slice(desde, fin > 0 ? Math.min(fin, desde + 3000) : desde + 3000);
    const numBruto = (attrs.match(/data-chapter-number=["']([^"']+)["']/i) || ["", ""])[1]
      || (bl.match(/data-chapter-number=["']([^"']+)["']/i) || ["", ""])[1] || "";
    const mUrl = bl.match(/href=["']([^"']*\/view_uploads\/[^"']+)["']/i);
    if (!mUrl) continue;
    const rutaC = String(mUrl[1]).replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
    const num = clean(String(numBruto)) || String(caps.length + 1);
    if (vistosNum[num]) continue;
    vistosNum[num] = 1;
    caps.push({ num: num, title: "Capítulo " + num.replace(/\.0$/, ""),
      url: "/zo" + (rutaC.charAt(0) === "/" ? "" : "/") + rutaC });
  }
  caps.sort(function (a, b) { return (parseFloat(a.num) || 0) - (parseFloat(b.num) || 0); });
  meta.totalCaps = caps.length;
  log("ZO ficha: «" + meta.title + "» con " + caps.length + " capítulos"
    + (meta.alts ? ", " + meta.alts.length + " otros nombres" : ""));
  if (!caps.length) {
    const nV = (H.match(/view_uploads/g) || []).length;
    const nL = (H.match(/upload-link/g) || []).length;
    log("ZO ficha 0 caps: " + H.length + "b, upload-link x" + nL + ", view_uploads x" + nV);
    return { meta: meta, chapters: [],
      aviso: "ZonaTMO.org no trajo capítulos de esta serie: puede que la hayan retirado." };
  }
  return { meta: meta, chapters: caps.slice(0, TOPE_CAPS_SERIE) };
}

// El lector: /view_uploads/<id> con #reader-wrap img.reader-image
// (con el respaldo de siempre: las <img> con extensión de imagen de la
// zona del lector, por si el marcado renombró la clase).
async function zoImages(url) {
  const ruta = String(url || "").replace(/^[/]zo/, "").replace(/[?#].*$/, "");
  if (!/^[/]view_uploads[/]/.test(ruta)) return [];
  const html = await zoGet(ruta);
  const out = [];
  const seen = {};
  const empuja = (u) => {
    const uu = zoAbs(u);
    if (!uu || uu.indexOf("data:") === 0 || seen[uu]) return;
    seen[uu] = 1;
    out.push(uu);
  };
  const re = /<img[^>]*class=["'][^"']*reader-image[^"']*["'][^>]*>/gi;
  let m;
  while ((m = re.exec(html))) {
    empuja((m[0].match(/\b(?:data-src|data-original|data-lazy-src|src)="([^"]+)"/i) || ["", ""])[1]);
  }
  if (!out.length) {
    const iW = html.indexOf("reader-wrap");
    const zona = iW >= 0 ? html.slice(iW, iW + 400000) : html;
    const reI = /<img[^>]*>/gi;
    let mi;
    while ((mi = reI.exec(zona))) {
      const u = (mi[0].match(/\b(?:data-src|data-original|data-lazy-src|src)="([^"]+)"/i) || ["", ""])[1];
      if (u && /\.(jpe?g|png|gif|webp)([?#]|$)/i.test(u)) empuja(u);
    }
  }
  log("ZO lector: " + out.length + " páginas");
  if (!out.length) {
    const h = String(html || "");
    const nW = (h.match(/reader-wrap/g) || []).length;
    const nI = (h.match(/<img/g) || []).length;
    log("ZO lector 0 imgs: " + h.length + "b, reader-wrap x" + nW + ", img x" + nI
      + ": " + h.replace(/\s+/g, " ").slice(0, 200));
  }
  return out;
}

// ------------------------------------------------------ NHentai (nn)
// Receta de keiyoushi (NHentaiTo.kt + multisrc GalleryAdults): listas
// /search?q=…&sort=…, fichas #bigcontainer/#info, miniaturas en
// #thumbnail-container .thumb-container y la imagen completa sin la
// «t» final del nombre del archivo (thumbnailToFull de la extensión).
const NN_BASE = "https://nhentai.to";

function nnAbs(u) {
  const s = String(u || "");
  if (!s) return "";
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.indexOf("http") === 0) return s;
  return NN_BASE + s;
}

async function nnGet(ruta) {
  const r = await kino.fetch(NN_BASE + ruta, {
    headers: {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "User-Agent": UA_ESCRITORIO,
      Referer: NN_BASE + "/",
    },
    timeoutMs: 8000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con NHentai (HTTP " + r.status + "). Inténtalo de nuevo.",
  });
  const nnTxt = await r.text();
  log("NN GET " + ruta.slice(0, 60) + " → " + r.status + ", " + nnTxt.length + "b");
  return nnTxt;
}

function nnCards(html, max) {
  const out = [];
  const seen = {};
  // v0.4.106 — en nhentai.to real el .caption del título es HERMANO del
  // enlace (fuera de él, como en la receta GalleryAdults) y las
  // miniaturas no traen alt: buscar el título SOLO dentro del <a>
  // daba 0 tarjetas («NN tarjetas: 0» en el teléfono del 29 nov). Se
  // mira la ventana tras el enlace hasta el siguiente <a> (el bloque
  // de la tarjeta), que cubre el marcado con el caption dentro Y fuera.
  const re = /<a[^>]*href="([^"]*\/g\/\d+\/[^"]*)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    const ruta = String(m[1]).replace(/^https?:\/\/[^/]+/i, "").replace(/[?#].*$/, "");
    // v0.4.108 — el nhentai.to REAL (confirmado contra el marcado vivo)
    // enlaza las galerías SIN token: /g/532611/. La prueba anterior exigía
    // /g/ID/token/ y rechazaba TODOS los enlaces («NN tarjetas: 0» en el
    // teléfono). Token opcional, pero si hay segunda parte no puede ser
    // solo dígitos (eso sería /g/ID/página/ de la ficha).
    if (!/^\/g\/\d+(?:\/[0-9a-z-]*[a-z][0-9a-z-]*)?\/?$/i.test(ruta)) continue;   // fuera enlaces patrocinados y de página
    const desde = m.index + m[0].length;
    let bloque = html.slice(desde, desde + 3000);
    const sigA = bloque.search(/<a[\s>]/i);
    if (sigA >= 0) bloque = bloque.slice(0, sigA);
    const t = (bloque.match(/class="[^"]*caption[^"]*"[^>]*>([\s\S]*?)<\/div>/i)
      || bloque.match(/<img[^>]*\balt="([^"]+)"/i) || ["", ""])[1] || "";
    const tit = clean(String(t).replace(/<[^>]*>/g, " "));
    // v0.4.113 — portada por data-src prioritario: el marcado real trae
    // «data-src=real» + «src=data:image/gif» de lazyload y el regex
    // codicioso de antes elegía el placeholder (portadas grises del
    // catálogo NN, teléfono 30 nov).
    const img = primeraImgDe(bloque);
    if (!tit || seen[ruta]) continue;
    seen[ruta] = 1;
    out.push({ url: "/nn" + ruta, title: tit, poster: nnAbs(img), label: "+18" });
  }
  log("NN tarjetas: " + out.length);
  if (out.length) {
    // v0.4.111 — traza de portadas: el HOST real del que vienen.
    const hosts = {};
    for (const it of out) {
      const mH = /^https?:\/\/([^/]+)/.exec(String(it.poster || ""));
      if (mH) hosts[mH[1]] = 1;
    }
    log("NN portadas: " + Object.keys(hosts).join(","));
  }
  if (!out.length) {
    // v0.4.108 — diagnóstico quirúrgico: ventana cruda alrededor de la
    // primera /g/ (el HTML EXACTO que trajo el teléfono).
    const h = String(html || "");
    const i = h.indexOf("/g/");
    const nG = (h.match(/\/g\/\d+/g) || []).length;
    log("NN html: " + h.length + "b, /g/ x" + nG
      + (i >= 0 ? ": " + h.slice(Math.max(0, i - 150), i + 650).replace(/\s+/g, " ")
                : ": " + h.replace(/\s+/g, " ").slice(0, 300)));
  }
  return out;
}

async function nnLista(sort, page, max) {
  return nnCards(await nnGet("/search?q=*&sort=" + sort + "&page=" + Math.max(1, page)), max || 20);
}

// v0.4.112 — catálogo completo de NHentai con idioma y orden: su
// buscador no entiende «language:» pero la página /language/<idi>/
// existe y pagina; el orden (sort del buscador) solo aplica sin idioma.
async function nnCatalogo(cat, page) {
  const pag = Math.max(1, page);
  const idi = String(cat.idi || "");
  if (idi) {
    const ruta = "/language/" + encodeURIComponent(idi) + "/?page=" + pag;
    log("NN catálogo idioma: " + ruta);
    return { items: await nnCards(await nnGet(ruta), CAT_POR_PAG), mas: true };
  }
  const ruta2 = "/search?q=*&sort=" + (cat.order || "most-favorited") + "&page=" + pag;
  log("NN catálogo: " + ruta2);
  return { items: await nnCards(await nnGet(ruta2), CAT_POR_PAG), mas: true };
}

async function nnBuscar(q) {
  const qq = String(q || "").trim();
  if (!qq) return [];
  return nnCards(await nnGet("/search?q=" + encodeURIComponent(qq) + "&page=1"), 30);
}

// La ficha: #info con su h1, #cover img, etiquetas a.tag .name y el
// «N Pages» del bloque de etiquetas. Galería = serie con UN capítulo.
async function nnSerie(url) {
  const ruta = String(url).replace(/^\/nn/, "").replace(/\/$/, "");
  const html = await nnGet(ruta + "/");
  const titulo = clean(((((html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)
    || html.match(/property="og:title"[^>]*content="([^"]+)"/i)) || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const tagImg = (html.match(/<div[^>]*id="cover"[^>]*>([\s\S]{0,800}?)<\/div>/i) || ["", ""])[1] || "";
  let cov = nnAbs((tagImg.match(/<img[^>]*(?:data-src|src)="([^"]+)"/i) || ["", ""])[1] || "");
  if (!cov) {
    // v0.4.108 — respaldo del marcado real: la primera imagen cuyo src
    // apunta a un /cover. del CDN (supercdn.site/galleries/GID/cover.jpg).
    const mc2 = html.match(/<img[^>]*src="([^"]*\/cover\.[a-z0-9]+)"/i) || ["", ""];
    cov = nnAbs(mc2[1] || "");
  }
  const generos = [];
  const reTags = /<a[^>]*class="[^"]*tag[^"]*"[^>]*>\s*(?:<span[^>]*class="[^"]*before[^"]*"[^>]*>[^<]*<\/span>)?\s*<span[^>]*class="[^"]*name[^"]*"[^>]*>([^<]+)<\/span>/gi;
  let mt;
  while ((mt = reTags.exec(html)) && generos.length < 12) {
    const g = clean(mt[1]);
    if (g && !/^\d+(,\d+)*\s*pages$/i.test(g)) generos.push(g);
  }
  // v0.4.108 — el nhentai.to real dice «Pages: 110» (antes: «110 Pages»).
  const mp = html.match(/([\d,]+)\s*Pages/i) || html.match(/Pages:\s*(?:<a[^>]*>)?\s*([\d,]+)/i);
  const nPags = mp ? parseInt(String(mp[1] || "").replace(/,/g, ""), 10) || 1 : 1;
  const meta = { title: titulo, poster: cov, overview: "" };
  if (generos.length) meta.generos = generosLimpia(generos);
  const caps = [{ num: "1", title: "Leer", url: "/nn" + ruta }];
  log("NN ficha: «" + titulo + "» (" + nPags + " páginas)");
  return { meta: meta, chapters: caps };
}

// Lector: la tira de miniaturas de la ficha. v0.4.108 — marcado real
// confirmado: cada miniatura vive en un <a href="/g/ID/N/"><img
// src=".../galleries/GID/Nt.jpg"></a> (con o sin div thumb-container
// alrededor); se quita la «t» final → la imagen completa. Respaldo: el
// contenedor #thumbnail-container .thumb-container del clon clásico.
async function nnImages(url) {
  const ruta = String(url).replace(/^\/nn/, "").replace(/\/$/, "");
  const html = await nnGet(ruta + "/");
  const out = [];
  const seen = {};
  const empuja = (u) => {
    const s = String(u || "");
    // v0.4.108 — la portada viaja envuelta en un ancla a /g/ID/1/ (marcado
    // real): sin este filtro colaría cover.jpg como «página 1».
    if (!s || /\/cover\.[a-z0-9]+$/i.test(s)) return;
    const full = s.replace(/(\d)t\.(jpe?g|png|gif|webp)/i, "$1.$2");
    const uu = nnAbs(full);
    if (!uu || uu.indexOf("data:") === 0 || seen[uu]) return;
    seen[uu] = 1;
    out.push(uu);
  };
  const reA = /<a[^>]*href="[^"]*\/g\/\d+\/(\d+)\/?"[^>]*>\s*<img[^>]*>/gi;
  let m;
  while ((m = reA.exec(html))) empuja((m[0].match(/\b(?:data-src|src)="([^"]+)"/i) || ["", ""])[1]);
  if (!out.length) {
    const re = /<div[^>]*class="[^"]*thumb-container[^"]*"[^>]*>([\s\S]{0,1200}?)<\/div>/gi;
    while ((m = re.exec(html))) {
      const img = (m[1].match(/<img[^>]*>/i) || [""])[0];
      empuja((img.match(/\b(?:data-src|src)="([^"]+)"/i) || ["", ""])[1]);
    }
  }
  log("NN lector: " + out.length + " páginas");
  return out;
}

// ------------------------------------------------------- Hitomi (hn)
// Receta de venera-configs (hitomi.js v1.1.2): la API pública de
// ltn.gold-usergeneratedcontent.net. Listas = archivos nozomi (enteros
// de 32 bits, una petición con Range por página); ficha =
// galleries/<gid>.js (JSON tras «var galleryinfo = »); páginas =
// avif/webp con el mapa de subdominios gg.js; búsqueda plana = el
// índice B-tree de galleriesindex (sha256 del término, 4 bytes).
const HN_DOM = "gold-usergeneratedcontent.net";
const HN_API = "https://ltn." + HN_DOM;
const HN_REF = "https://hitomi.la/";

function hnThumb(hash) {
  const h = String(hash || "");
  if (!/^[0-9a-f]{64}$/i.test(h)) return "";
  return "https://atn." + HN_DOM + "/avifbigtn/" + h.slice(-1) + "/" + h.slice(-3, -1) + "/" + h + ".avif";
}

// Decodificador base64 propio (sin atob, que no está garantizado).
function b64Bytes(s) {
  const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const out = [];
  let val = 0;
  let bits = 0;
  for (let i = 0; i < s.length; i++) {
    const c = A.indexOf(s.charAt(i));
    if (c < 0) continue;
    val = (val << 6) | c;
    bits += 6;
    if (bits >= 8) { bits -= 8; out.push((val >> bits) & 255); }
  }
  return new Uint8Array(out);
}

// sha256 compacto (FIPS 180-4): Hitomi solo pide los primeros 4 bytes.
function sha256H(bytes) {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const l = bytes.length;
  const bloques = ((l + 8) >> 6) + 1;
  const words = new Uint32Array(bloques * 16);
  for (let i = 0; i < l; i++) words[i >> 2] |= bytes[i] << ((3 - (i & 3)) * 8);
  words[l >> 2] |= 0x80 << ((3 - (l & 3)) * 8);
  words[bloques * 16 - 1] = l * 8;
  const w = new Uint32Array(64);
  const rr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let b = 0; b < bloques; b++) {
    for (let i = 0; i < 16; i++) w[i] = words[b * 16 + i];
    for (let i = 16; i < 64; i++) {
      const s0 = rr(w[i - 15], 7) ^ rr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rr(w[i - 2], 17) ^ rr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }
    let a = H[0], b2 = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
    for (let i = 0; i < 64; i++) {
      const S1 = rr(e, 6) ^ rr(e, 11) ^ rr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rr(a, 2) ^ rr(a, 13) ^ rr(a, 22);
      const mj = (a & b2) ^ (a & c) ^ (b2 & c);
      const t2 = (S0 + mj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b2; b2 = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b2) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H;
}

// La llave de búsqueda de Hitomi: los 4 PRIMEROS bytes del sha256.
function hnHashTermino(term) {
  const t = String(term || "");
  const bytes = new Uint8Array(t.length);
  for (let i = 0; i < t.length; i++) bytes[i] = t.charCodeAt(i) & 255;
  const H = sha256H(bytes);
  return [((H[0] >>> 24) & 255), ((H[0] >>> 16) & 255), ((H[0] >>> 8) & 255), (H[0] & 255)];
}

// Un rango de bytes de la API (los nozomi y el índice se leen por
// trozos con Range; la respuesta viaja como bytes en base64).
async function hnRango(url, desde, hasta) {
  const r = await kino.fetch(url, {
    headers: { Referer: HN_REF, Range: "bytes=" + desde + "-" + hasta },
    timeoutMs: 9000,
  });
  if (!r.ok && r.status !== 206) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "Hitomi no respondió (HTTP " + r.status + "). Inténtalo de nuevo.",
  });
  if (!r.headers || !String(r.headers["content-range"] || "")) {
    throw kino.error("network", "sin content-range", {
      userMessage: "Hitomi no atendió el rango pedido: su índice no se puede leer por trozos ahora.",
    });
  }
  return b64Bytes(r.base64());
}

// Un archivo nozomi: enteros de 32 bits BIG-ENDIAN, 25 galerías por
// página (100 bytes con Range; el total viaja en content-range).
async function hnNozomi(orden, clave, page, idi) {
  // v0.4.112 — la ruta nozomi exacta (receta Aidoku multi.hitomi):
  // recientes = index-<idi>.nozomi; populares = popular/<clave>-<idi>.nozomi.
  const suf = idi || "all";
  const ruta = (orden === "index" ? "index-" + suf : orden + "/" + clave + "-" + suf) + ".nozomi";
  const desde = (Math.max(1, page) - 1) * 100;
  let data = null;
  try {
    data = await hnRango(HN_API + "/" + ruta, desde, desde + 99);
  } catch (e) {
    // La variante comprimida (n/) es el plan B de la receta.
    data = await hnRango(HN_API + "/n/" + ruta, desde, desde + 99);
  }
  const ids = [];
  for (let i = 0; i + 3 < data.length; i += 4) {
    ids.push((((data[i] << 24) | (data[i + 1] << 16) | (data[i + 2] << 8) | data[i + 3]) >>> 0));
  }
  return ids;
}

// v0.4.112 — catálogo completo de hitomi con orden e idioma: tanda de
// 12 gids por página (cada tarjeta cuesta 1 galleryblock: presupuesto
// consciente, igual que los rieles) y traza del área pedida.
// v0.4.113 — CURA: cada gid son 4 bytes big-endian, así que 12 series
// son 48 bytes (antes se pedían 12 BYTES = 3 gids y el catálogo salía
// de 3 en 3; el teléfono lo confirmó el 30 nov).
async function hnCatalogo(cat, page) {
  const pag = Math.max(1, page);
  const suf = cat.idi || "all";
  const orden = cat.order || "week";
  const ruta = (orden === "index" ? "index-" + suf : "popular/" + orden + "-" + suf) + ".nozomi";
  const desde = (pag - 1) * 48;
  let data = null;
  try {
    data = await hnRango(HN_API + "/" + ruta, desde, desde + 47);
  } catch (e) {
    data = await hnRango(HN_API + "/n/" + ruta, desde, desde + 47);
  }
  const ids = [];
  for (let i = 0; i + 3 < data.length; i += 4) {
    ids.push((((data[i] << 24) | (data[i + 1] << 16) | (data[i + 2] << 8) | data[i + 3]) >>> 0));
  }
  log("HN catálogo: " + ruta + " pág " + pag + " (" + ids.length + " gids)");
  const items = await hnCardsDeGids(ids, 12);
  return { items: items, mas: items.length >= 12 };
}

// El bloque de UNA galería (galleryblock/<gid>.html): título (h1.lillie
// a), hash de la portada (img data-src), artistas (.artist-list).
function hnBloqueDeHtml(html, gidDefault) {
  const tA = html.match(/<h1[^>]*class="[^"]*lillie[^"]*"[^>]*>\s*<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i);
  if (!tA) return null;
  const gidM = String(tA[1] || "").match(/-(\d+)\.html/);
  const gid = gidM ? gidM[1] : String(gidDefault || "");
  const title = clean(tA[2].replace(/<[^>]*>/g, " "));
  const img = (html.match(/<img[^>]*data-src="([^"]+)"/i) || ["", ""])[1] || "";
  const hashM = img.match(/\/([0-9a-f]{64})\./i);
  const hash = hashM ? hashM[1] : "";
  const artists = [];
  const bloqA = (html.match(/<div[^>]*class="[^"]*artist-list[^"]*"[^>]*>([\s\S]*?)<\/div>/i) || ["", ""])[1] || "";
  const reL = /<a[^>]*>([\s\S]*?)<\/a>/gi;
  let mm;
  while ((mm = reL.exec(bloqA)) && artists.length < 4) {
    const a = clean(mm[1]);
    if (a) artists.push(a);
  }
  if (!gid || !title) return null;
  return { gid: gid, title: title, hash: hash, artists: artists };
}

// Las tarjetas de una tanda de gids: galleryblock por galería, en
// tandas de 6 en paralelo (el mismo patrón de las medidas de imágenes).
async function hnCardsDeGids(gids, max) {
  // v0.4.105 — las listas nozomi rellenan con ceros al final: gid 0 no
  // existe (los gids de Hitomi son 1-based) y no se pide.
  gids = (gids || []).filter(function (g) { return g; });
  const out = [];
  const seen = {};
  for (let i = 0; i < gids.length && out.length < max; i += 6) {
    const lote = gids.slice(i, Math.min(gids.length, i + 6, i + (max - out.length)));
    const rs = await Promise.all(lote.map(async (g) => {
      try {
        const r = await kino.fetch(HN_API + "/galleryblock/" + g + ".html",
          { headers: { Referer: HN_REF }, timeoutMs: 7000 });
        return r.ok ? hnBloqueDeHtml(await r.text(), String(g)) : null;
      } catch (e) { return null; }
    }));
    for (const b of rs) {
      if (!b || !b.title || seen[b.gid]) continue;
      seen[b.gid] = 1;
      out.push({ url: "/hn/g/" + b.gid, title: b.title, poster: hnThumb(b.hash), label: "+18" });
    }
  }
  log("HN tarjetas: " + out.length);
  return out;
}

// La ficha completa (galleries/<gid>.js: JSON tras «var galleryinfo = »
// exactamente 18 caracteres).
async function hnDetalle(gid) {
  const r = await kino.fetch(HN_API + "/galleries/" + gid + ".js",
    { headers: { Referer: HN_REF }, timeoutMs: 9000 });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "Hitomi no entregó la ficha de esta galería (HTTP " + r.status + ").",
  });
  const txt = await r.text();
  try {
    return JSON.parse(txt.slice(18).replace(/;\s*$/, ""));
  } catch (e) {
    throw kino.error("network", "galleries.js ilegible", {
      userMessage: "Hitomi devolvió una ficha ilegible: inténtalo de nuevo.",
    });
  }
}

async function hnSerie(url) {
  const gid = String(url).replace(/^\/hn\/g\//, "").replace(/\//g, "");
  if (!/^\d+$/.test(gid)) {
    return { meta: { title: "Galería", poster: "", overview: "" }, chapters: [],
      aviso: "Esa galería de Hitomi no tiene una dirección válida." };
  }
  const d = await hnDetalle(gid);
  const meta = { title: clean(String(d.title || gid)),
    poster: hnThumb(d.files && d.files[0] && d.files[0].hash) };
  if (Array.isArray(d.artists) && d.artists.length) {
    const aus = d.artists.map((a) => (a && a.artist) || "").filter(Boolean);
    if (aus.length) meta.autor = aus.slice(0, 3).join(", ");
  }
  const gens = [];
  if (d.type) gens.push(String(d.type));
  if (d.language && d.language !== "none") gens.push(String(d.language));
  if (Array.isArray(d.tags)) {
    for (const t of d.tags) { if (t && t.tag && gens.length < 10) gens.push(t.tag); }
  }
  if (gens.length) meta.generos = generosLimpia(gens);
  const caps = [{ num: "1", title: "Leer", url: "/hn/g/" + gid }];
  log("HN ficha: «" + meta.title + "» (" + (d.files ? d.files.length : "?") + " páginas)");
  return { meta: meta, chapters: caps };
}

// El mapa de subdominios (gg.js): se baja UNA vez por arranque y se
// evalúa (define gg con b, m y s, la receta exacta de venera).
let hnGg = null;
async function hnGgCargar() {
  if (hnGg) return hnGg;
  const r = await kino.fetch(HN_API + "/gg.js?_=" + Math.floor(Date.now() / 3600000),
    { headers: { Referer: HN_REF }, timeoutMs: 8000 });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "Hitomi no entregó su mapa de servidores (HTTP " + r.status + ").",
  });
  const txt = await r.text();
  // v0.4.111 — traza del teléfono: qué llegó de verdad (HTML de un
  // desafío, otra cosa, o el switch nuevo).
  log("HN gg.js: " + String(txt).length + "b: " + String(txt).replace(/\s+/g, " ").slice(0, 100));
  // El gg.js de hoy ya no es el objeto antiguo {b, m, s}: es un switch
  // con «var o = N», «case N:» y «b: '1/'» (así lo parsea el puerto
  // Python fa0311/hitomi-cloud, SIN eval). Plan A: eval si el sandbox
  // lo permite; plan B: parser propio por regex (el sandbox de Kino
  // puede bloquear new Function, y puede que ya no exista gg.s).
  let gg = null;
  try { gg = new Function(String(txt) + "\n;return (typeof gg !== 'undefined' && gg && typeof gg.m === 'function') ? gg : null;")(); } catch (e) { gg = null; }
  const hnSDe = function (h) {
    const m2 = /(..)(.)$/.exec(String(h));
    return m2 ? String(parseInt(m2[2] + m2[1], 16)) : "0";
  };
  if (gg && gg.b !== undefined && typeof gg.m === "function") {
    hnGg = { b: String(gg.b), m: gg.m, s: (typeof gg.s === "function") ? gg.s : hnSDe };
    return hnGg;
  }
  const bM = String(txt).match(/b\s*[:=]\s*['"]([0-9]+)\/['"]/);
  const oM = String(txt).match(/var\s+o\s*=\s*([0-9]+)\s*;/);
  const o2M = String(txt).match(/o\s*=\s*([0-9]+)\s*;\s*break\s*;/);
  const casos = [];
  const reC = /case\s+([0-9]+)\s*:/g;
  let mc;
  while ((mc = reC.exec(txt)) !== null) casos.push(mc[1]);
  if (!bM || !oM) {
    throw kino.error("network", "gg.js ilegible (" + String(txt).length + "b)", {
      userMessage: "Hitomi cambió su mapa de servidores: inténtalo más tarde.",
    });
  }
  const oN = parseInt(oM[1], 10);
  const o2N = o2M ? parseInt(o2M[1], 10) : oN;
  const conjunto = {};
  for (let i = 0; i < casos.length; i++) conjunto[casos[i]] = 1;
  hnGg = {
    b: bM[1] + "/",
    m: function (g) { return conjunto[String(g)] ? o2N : oN; },
    s: hnSDe,
  };
  return hnGg;
}

// Las páginas: avif (o webp) del CDN con el subdominio que dicta gg.js
// (la receta exacta de venera: g = los últimos nibbles del hash).
async function hnImages(url) {
  const gid = String(url).replace(/^\/hn\/g\//, "").replace(/\//g, "");
  const d = await hnDetalle(gid);
  const gg = await hnGgCargar();
  const out = [];
  const files = Array.isArray(d.files) ? d.files : [];
  for (let i = 0; i < files.length; i++) {
    const im = files[i];
    if (!im || !im.hash) continue;
    const esAvif = im.hasavif === true || String(im.hasavif) === "1";
    const esWebp = im.haswebp === true || String(im.haswebp) === "1";
    const ext = esAvif ? "avif" : esWebp ? "webp" : (String(im.name || "").split(".").pop() || "jpg");
    // v0.4.113 — la ruta real de hitomi NO lleva el directorio avif//webp/
    // (receta Aidoku gg.rs y venera hitomi.js: «/{b}/{s}/{hash}.{ext}»,
    // con gg.b trayendo su barra final). El prefijo extra daba 404 y el
    // lector quedaba en blanco (el teléfono lo confirmó el 30 nov).
    const ruta = "/" + gg.b + gg.s(im.hash) + "/" + im.hash + "." + ext;
    const url0 = "https://a." + HN_DOM + ruta;
    const mm = /\/[0-9a-f]{61}([0-9a-f]{2})([0-9a-f])/i.exec(url0);
    let sub = esAvif ? "a" : esWebp ? "w" : "";
    if (mm) {
      const g = parseInt(mm[2] + mm[1], 16);
      if (!isNaN(g)) sub = sub + (1 + gg.m(g));
    }
    out.push("https://" + sub + "." + HN_DOM + ruta);
  }
  log("HN lector: " + out.length + " páginas");
  return out;
}

// El índice B-tree de búsqueda plana (la receta de venera, reducida a
// términos planos): nodos de 464 bytes, B = 16, datos en galleries.data.
const HN_NODO_MAX = 464;
const HN_B = 16;

function hnNodoDecod(data) {
  const view = new DataView(data.buffer, data.byteOffset, data.byteLength);
  let pos = 0;
  const nKeys = view.getInt32(pos, false);
  pos += 4;
  const keys = [];
  for (let i = 0; i < nKeys; i++) {
    const tam = view.getInt32(pos, false);
    if (!tam || tam > 32) throw kino.error("network", "nodo roto", {
      userMessage: "El índice de búsqueda de Hitomi llegó dañado: inténtalo de nuevo." });
    pos += 4;
    keys.push(data.slice(pos, pos + tam));
    pos += tam;
  }
  const nDatas = view.getInt32(pos, false);
  pos += 4;
  const datas = [];
  for (let i = 0; i < nDatas; i++) {
    const izq = view.getUint32(pos, false);
    const der = view.getUint32(pos + 4, false);
    pos += 8;
    const offset = izq + 4294967296 * der;
    const length = view.getInt32(pos, false);
    pos += 4;
    datas.push([offset, length]);
  }
  const sub = [];
  for (let i = 0; i <= HN_B; i++) {
    const izq = view.getUint32(pos, false);
    const der = view.getUint32(pos + 4, false);
    pos += 8;
    sub.push(izq + 4294967296 * der);
  }
  return { keys: keys, datas: datas, sub: sub };
}

async function hnNodoEn(url, direccion) {
  const data = await hnRango(url, direccion, direccion + HN_NODO_MAX - 1);
  return hnNodoDecod(data);
}

async function hnIdsDeDato(url, dato) {
  const offset = dato[0];
  const length = dato[1];
  if (length > 100000000 || length <= 0) throw kino.error("network", "lote roto", {

    userMessage: "El índice de búsqueda de Hitomi llegó dañado: inténtalo de nuevo." });
  const buf = await hnRango(url, offset, offset + length - 1);
  const view = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const n = view.getInt32(0, false);
  if (n > 10000000 || n <= 0) return [];
  if (buf.byteLength !== n * 4 + 4) return [];
  const ids = [];
  for (let i = 0; i < n; i++) {
    ids.push(view.getInt32(4 + i * 4, false) >>> 0);
  }
  return ids;
}

function hnIguales(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
  return true;
}

function hnMenor(a, b) {
  const top = Math.min(a.length, b.length);
  for (let i = 0; i < top; i++) {
    if (a[i] < b[i]) return true;
    if (a[i] > b[i]) return false;
  }
  return a.length < b.length;
}

async function hnBuscarB(url, key, nodo) {
  if (!nodo || !nodo.keys.length) return null;
  let where = nodo.keys.length;
  let esta = false;
  for (let i = 0; i < nodo.keys.length; i++) {
    if (hnIguales(key, nodo.keys[i])) { esta = true; where = i; break; }
    if (hnMenor(key, nodo.keys[i])) { where = i; break; }
  }
  if (esta) return nodo.datas[where];
  let hoja = true;
  for (let i = 0; i < nodo.sub.length; i++) if (nodo.sub[i]) { hoja = false; break; }
  if (hoja) return null;
  if (!nodo.sub[where]) return null;
  const sub = await hnNodoEn(url, nodo.sub[where]);
  return await hnBuscarB(url, key, sub);
}

async function hnBuscaPlana(term) {
  let version = getJsonCache("hnIdxVer", "");
  if (!version) {
    const r = await kino.fetch(HN_API + "/galleriesindex/version",
      { headers: { Referer: HN_REF }, timeoutMs: 8000 });
    if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
      userMessage: "Hitomi no entregó la versión de su índice de búsqueda." });
    version = (await r.text()).replace(/[^0-9a-z]/gi, "");
    if (version) setJsonCache("hnIdxVer", version);
  }
  if (!version) return [];
  const idx = HN_API + "/galleriesindex/galleries." + version + ".index";
  const dat = HN_API + "/galleriesindex/galleries." + version + ".data";
  const key = hnHashTermino(term);
  const raiz = await hnNodoEn(idx, 0);
  const dato = await hnBuscarB(idx, key, raiz);
  if (!dato) return [];
  return await hnIdsDeDato(dat, dato);
}

async function hnBuscar(q) {
  const term = String(q || "").trim().toLowerCase().replace(/_/g, " ");
  if (!term) return [];
  const nm = term.match(/^(artist|female|male|tag|series|language|character|group|parody|type):(.+)$/);
  if (nm) {
    // término con namespace: la lista nozomi de esa etiqueta (la receta
    // de multiTagSearch con un solo término positivo).
    const val = nm[2].replace(/\s+/g, "_");
    const area = (nm[1] === "female" || nm[1] === "male") ? "tag" : nm[1];
    const tag = nm[1] === "female" ? "female:" + val : nm[1] === "male" ? "male:" + val : val;
    const ids = await hnNozomi(area, encodeURIComponent(tag), 1);
    return await hnCardsDeGids(ids, 24);
  }
  const ids = await hnBuscaPlana(term);
  return await hnCardsDeGids(ids.slice(0, 24), 24);
}

async function hnHome(page, orden) {
  const ids = orden === "semana"
    ? await hnNozomi("popular", "week", page)
    : await hnNozomi("date", "added", page);
  return hnCardsDeGids(ids, 12);
}

// ----------------------------------------------------- ExHentai (ex)
// Sin extensión de referencia (retirada por DMCA): la receta es la de
// los clientes abiertos (JSEhViewer/Ehentai-Parser, JHenTai). NECESITA
// CUENTA: las galletas (igneous, ipb_member_id, ipb_pass_hash) viajan
// en el setting «exGalletas» (Ajustes ▸ Plugins ▸ MangaTrack), una sola
// línea pegada tal cual. Listas y fichas = HTML; páginas = el visor
// continuo (mpv, que trae TODAS las llaves de una) + imagedispatch por
// página (URL real y medidas). Las imágenes viajan por ehgt.org (el
// espejo público: el pintor de Kino no lleva galletas).
const EX_BASE = "https://exhentai.org";

function exGalletas() {
  return String(kino.config.get("exGalletas") || "").trim();
}

async function exGet(ruta) {
  const g = exGalletas();
  if (!g) {
    throw kino.error("not_allowed", "sin galletas de ExHentai", {
      userMessage: "ExHentai necesita tu cuenta: pega tus galletas (igneous, ipb_member_id, ipb_pass_hash) en Ajustes ▸ Plugins ▸ MangaTrack ▸ Galletas de ExHentai.",
    });
  }
  const r = await kino.fetch(EX_BASE + ruta, {
    headers: {
      Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "User-Agent": UA_ESCRITORIO,
      Referer: EX_BASE + "/",
      Cookie: g,
    },
    timeoutMs: 9000,
  });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "ExHentai respondió " + r.status + ": revisa tus galletas en Ajustes ▸ Plugins ▸ MangaTrack.",
  });
  const html = await r.text();
  if (!/<\s*(?:!DOCTYPE|html)/i.test(html)) {
    throw kino.error("network", "respuesta sin página", {
      userMessage: "ExHentai no abrió esta página (galletas vencidas o cuenta sin acceso). Revisa las galletas en Ajustes.",
    });
  }
  return html;
}

function exCards(html, max) {
  const out = [];
  const seen = {};
  const re = /<a[^>]*href="https?:\/\/exhentai\.org\/g\/(\d+)\/(\w+)[/?"]*"[^>]*>([\s\S]{20,4000}?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    const b = m[3];
    const ruta = "/g/" + m[1] + "/" + m[2] + "/";
    const t = (b.match(/<div[^>]*class="[^"]*glink[^"]*"[^>]*>([\s\S]*?)<\/div>/i)
      || b.match(/<img[^>]*\btitle="([^"]+)"/i) || ["", ""])[1] || "";
    const tit = clean(String(t).replace(/<[^>]*>/g, " "));
    const img = (b.match(/<img[^>]*(?:data-src|src)="([^"]+)"/i) || ["", ""])[1] || "";
    if (!tit || seen[ruta]) continue;
    seen[ruta] = 1;
    out.push({ url: "/ex" + ruta, title: tit,
      poster: String(img).replace("https://s.exhentai.org/", "https://ehgt.org/"), label: "+18" });
  }
  log("EX tarjetas: " + out.length);
  return out;
}

// Recientes: /?page=N (cuenta desde 0). Populares: /popular (una página).
async function exHome(orden, page) {
  if (orden === "popular") return exCards(await exGet("/popular"), 20);
  return exCards(await exGet("/?page=" + Math.max(0, page - 1)), 20);
}

async function exBuscar(q) {
  const qq = String(q || "").trim();
  if (!qq) return [];
  return exCards(await exGet("/?f_search=" + encodeURIComponent(qq) + "&page=0"), 30);
}

// La ficha: #gn (título), #gd1 (portada), etiquetas y la fila
// «Length: N pages». Galería = serie con UN capítulo («Leer»).
async function exSerie(url) {
  const ruta = String(url).replace(/^\/ex/, "").replace(/\/$/, "");
  const html = await exGet(ruta + "/");
  const titulo = clean(((((html.match(/<h1[^>]*id="gn"[^>]*>([\s\S]*?)<\/h1>/i)
    || html.match(/property="og:title"[^>]*content="([^"]+)"/i)) || ["", ""])[1]) || "").replace(/<[^>]*>/g, " "));
  const gd1 = (html.match(/<div[^>]*id="gd1"[^>]*>([\s\S]{0,600}?)<\/div>/i) || ["", ""])[1] || "";
  const cov = ((gd1.match(/url\(([^)]+)\)/i) || ["", ""])[1] || "")
    .replace(/^['"]|['"]$/g, "")
    .replace("https://s.exhentai.org/", "https://ehgt.org/");
  const generos = [];
  const reT = /<a[^>]*href="https?:\/\/exhentai\.org\/tag\/[^"]*"[^>]*>([\s\S]{0,120}?)<\/a>/gi;
  let mt;
  while ((mt = reT.exec(html)) && generos.length < 14) {
    const g = clean(mt[1].replace(/<[^>]*>/g, " "));
    if (g && !/^\d+ pages$/i.test(g)) generos.push(g);
  }
  const ml = html.match(/Length:<\/td>\s*<td[^>]*>([\s\S]{0,80}?)<\/td>/i)
    || html.match(/([\d,]+)\s*pages/i);
  const nPags = ml ? parseInt(String(ml[1]).replace(/[^0-9]/g, ""), 10) || 0 : 0;
  const meta = { title: titulo, poster: cov };
  if (generos.length) meta.generos = generosLimpia(generos);
  const caps = [{ num: "1", title: "Leer", url: "/ex" + ruta + "/" }];
  log("EX ficha: «" + titulo + "» (" + (nPags || "?") + " páginas)");
  return { meta: meta, chapters: caps };
}

// Las páginas: 1) el visor continuo (mpv) trae TODAS las llaves de la
// galería; 2) imagedispatch por página da la URL real con sus medidas
// (sin medir después). Tandas de 6 con reloj: lo que no alcanzó queda
// dicho con franqueza (el presupuesto de pantalla de Kino es de 20 s).
let exUltimoCorte = "";
async function exImages(url) {
  const m = String(url).match(/^\/ex\/g\/(\d+)\/(\w+)/);
  if (!m) return [];
  const gid = m[1];
  const token = m[2];
  const t0 = Date.now();
  const htmlMpv = await exGet("/mpv/" + gid + "/" + token + "/");
  const script = (htmlMpv.match(/<script[^>]*>[\s\S]*?var gid=[\s\S]*?<\/script>/i) || [""])[0];
  const mpvkey = (script.match(/var mpvkey = "(\w+)"/) || [])[1] || "";
  const i0 = script.indexOf("["), i1 = script.lastIndexOf("]");
  let lista = [];
  try { lista = (i0 >= 0 && i1 > i0) ? JSON.parse(script.slice(i0, i1 + 1)) : []; }
  catch (e) { lista = []; }
  const imgkeys = lista.map((x) => (x && x.k) || "").filter(Boolean);
  if (!imgkeys.length || !mpvkey) {
    throw kino.error("network", "mpv sin llaves", {
      userMessage: "ExHentai no entregó la lista de páginas de esta galería.",
    });
  }
  const out = [];
  exUltimoCorte = "";
  for (let i = 0; i < imgkeys.length; i += 6) {
    if (Date.now() - t0 > 14000 && out.length) { exUltimoCorte = "Se cargaron " + out.length + " de " + imgkeys.length + " páginas: la galería es larga y el reloj de Kino es corto. Ábrela de nuevo para seguir."; break; }
    const lote = imgkeys.slice(i, i + 6);
    const rs = await Promise.all(lote.map(async (k, j) => {
      try {
        const r = await kino.fetch("https://s.exhentai.org/api.php", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "User-Agent": UA_ESCRITORIO,
            Referer: EX_BASE + "/",
            Cookie: exGalletas(),
          },
          body: { json: { method: "imagedispatch", gid: parseInt(gid, 10), page: i + j + 1, imgkey: k, mpvkey: mpvkey } },
          timeoutMs: 8000,
        });
        if (!r.ok) return null;
        return await r.json();
      } catch (e) { return null; }
    }));
    for (let j = 0; j < rs.length; j++) {
      const d = rs[j];
      if (!d || !d.i) continue;
      const im = { url: String(d.i).replace("https://s.exhentai.org/", "https://ehgt.org/") };
      const w = parseInt(d.xres, 10), h = parseInt(d.yres, 10);
      if (w > 0 && h > 0) { im.w = w; im.h = h; }
      out.push(im);
    }
  }
  log("EX lector: " + out.length + "/" + imgkeys.length + " páginas");
  return out;
}

// La copia local de una imagen si ya está en el almacén (lectura sin
// red para el dibujado); si no hay, null. Vale para cualquier casa:
// la clave es la propia dirección de la imagen.
function imgLocalDe(url) {
  const u = String(url || "");
  if (!u || u.indexOf("data:") === 0) return u || null;
  const hit = getJson("dimg:" + u, null);
  return hit && typeof hit === "string" ? hit : null;
}

// v0.4.35 — la presentación del pintor nuevo: `headers` en las Image
// (docs vivas de Kino: Referer y User-Agent, aditivo, llega con la
// PRÓXIMA versión de la app). Un Kino de hoy pide la imagen SIN ellos
// y todo queda como siempre (fallback o copia convertida); el que
// traiga los headers la dibuja DIRECTA del sitio, sin conversión. Es
// la misma presentación con la que el plugin baja sus imágenes a mano
// (la galleta no va: el pintor no la acepta, y las dos cabeceras
// bastan para el muro); solo viaja hacia hosts ya declarados en el
// manifiesto, como exigen las docs.
function imgHeadersDeUrl(u) {
  const s = String(u || "");
  if (s.indexOf("/ms/") === 0 || /(^|[.])m440[.]in([/:]|$)/i.test(s))
    return { Referer: MS_BASE + "/", "User-Agent": getJson("msUA", "") || UA_MOVIL };
  if (s.indexOf("/mw/") === 0 || /img[12]mw[.]xyz|(^|[.])manhwaweb[.]com([/:]|$)/i.test(s))
    return { Referer: MW_BASE + "/", "User-Agent": UA_MOVIL };
  // v0.4.94 — MangaBall: sus series viajan como /mb/… y sus páginas y
  // portadas viven en los CDN rotativos (*.red-and-blue.net y
  // *.poke-black-and-white.net). El Referer de la casa es la cura del
  // 403 (el teléfono lo confirmó: solo se dibujaban las páginas ya
  // convertidas; las webtoon a color superan el tope de conversión y
  // sin presentación quedaban en blanco).
  if (s.indexOf("/mb/") === 0 || /(^|[.])red-and-blue[.]net([/:]|$)/i.test(s)
    || /(^|[.])poke-black-and-white[.]net([/:]|$)/i.test(s))
    return { Referer: MB_BASE + "/", "User-Agent": UA_ESCRITORIO };
  // v0.4.95 — ShadeManga: sus páginas y portadas viven en
  // cdn.shademanga.com y media.shademanga.com. La extensión de
  // referencia lleva interceptor de respaldo porque el CDN a veces
  // niega un archivo suelto; aquí la presentación de la casa viaja
  // siempre (y shademanga.com/api/media/<ruta> queda como plan B).
  if (s.indexOf("/sm/") === 0 || /(^|[.])shademanga[.]com([/:]|$)/i.test(s))
    return { Referer: SM_BASE + "/", "User-Agent": UA_ESCRITORIO };
  // v0.4.105 — las 18+: cada casa con su presentación. Hitomi exige
  // Referer de hitomi.la en TODOS sus servidores (ltn/atn/a*/w* de
  // gold-usergeneratedcontent.net); NHentai sirve sus imágenes en
  // i*.nhentai.to; TMOHentai en su propio host; ExHentai en ehgt.org
  // (el espejo público, pues el pintor no lleva galletas).
  if (s.indexOf("/hn/") === 0 || /(^|[./])gold-usergeneratedcontent[.]net([/:]|$)/i.test(s)
    || /(^|[./])hitomi[.]la([/:]|$)/i.test(s))
    return { Referer: HN_REF, "User-Agent": UA_ESCRITORIO };
  // v0.4.108 — nhentai.to sirve portadas y páginas en supercdn.site:
  // misma presentación de la casa (por si el CDN mira el Referer).
  if (s.indexOf("/nn/") === 0 || /(^|[./])nhentai[.]to([/:]|$)/i.test(s)
    || /(^|[./])supercdn[.]site([/:]|$)/i.test(s))
    return { Referer: NN_BASE + "/", "User-Agent": UA_ESCRITORIO };
  if (s.indexOf("/th/") === 0 || /(^|[./])tmohentai[.](com|app)([/:]|$)/i.test(s))
    return { Referer: TH_BASE + "/", "User-Agent": UA_MOVIL };
  // v0.8.20 — ZonaTMO.org: sus portadas y páginas viven en la propia
  // casa y su CDN (*.zonatmo.org), con la presentación de siempre.
  if (s.indexOf("/zo/") === 0 || /(^|[.])zonatmo[.]org([/:]|$)/i.test(s))
    return { Referer: ZO_BASE + "/", "User-Agent": UA_MOVIL };
  // v0.8.17 — ZonaTMO: sus portadas viven en zonatmo.to/wp-content y
  // las páginas del lector en cdn.zonatmo.to (misma presentación de la
  // casa, por si el CDN mira el Referer).
  if (s.indexOf("/zt/") === 0 || /(^|[./])zonatmo[.]to([/:]|$)/i.test(s)
    || /(^|[./])cdn[.]zonatmo[.]to([/:]|$)/i.test(s))
    return { Referer: ZT_BASE + "/", "User-Agent": UA_MOVIL };
  if (s.indexOf("/ex/") === 0 || /(^|[./])exhentai[.]org([/:]|$)/i.test(s)
    || /(^|[./])ehgt[.]org([/:]|$)/i.test(s))
    return { Referer: EX_BASE + "/", "User-Agent": UA_ESCRITORIO };
  return null;
}

// Cambia las portadas de las tarjetas de las casas con muro por sus
// copias locales ya en el almacén (las tarjetas de otras fuentes
// pasan igualitas).
// v0.4.48 — las portadas convertidas son data URLs de hasta ~199.000
// caracteres cada una y viajan DENTRO de la respuesta; Kino la rechaza
// ENTERA si pasa de 2 millones («plugin answer too large», el mensaje
// rojo que rompía la entrada al plugin). Con el almacén lleno de
// portadas ya convertidas (los +18 traen portadas grandes y las
// visitas iban llenando el caché), el Inicio cruzó el tope. El adorno
// ahora tiene PRESUPUESTO compartido: se adorna en orden — lo primero
// de cada riel, que es lo que se ve — hasta llenarlo; el resto viaja
// con su URL (su icono de siempre si el muro la niega al pintor) y la
// pantalla ABRE aunque el caché esté lleno.
let decoraRestante = 0;
function decoraMurosReset(tope) { decoraRestante = tope || 700000; }
// Para las respuestas de UNA lista (búsqueda, catálogo, riel): cada
// respuesta estrena su propio presupuesto.
function decoraNueva(items) { decoraMurosReset(); return decoraMuros(items); }
function decoraMuros(items) {
  const arr = Array.isArray(items) ? items : [];
  let adornadas = 0;
  const out = arr.map(function (it) {
    if (!it || !it.poster) return it;
    const u = String(it.url || "");
    if (u.indexOf("/mw/") !== 0 && u.indexOf("/ms/") !== 0) return it;
    const d = imgLocalDe(it.poster);
    // Sin copia local o sin presupuesto: la tarjeta conserva su URL.
    if (!d || d.length > decoraRestante) return it;
    decoraRestante -= d.length;
    adornadas++;
    // v0.6.0 — la tarjeta nativa (titleCard) solo digiere portadas
    // http/https, nunca data: (contrato del KinoItem): la ORIGINAL
    // viaja aquí para que titleCardDe la vista con su presentación.
    return Object.assign({}, it, { poster: d, posterOrig: it.poster });
  });
  if (!adornadas && arr.length) log("decora: 0 portadas (sin copias o presupuesto " + Math.round(decoraRestante / 1000) + "k)");
  return out;
}

// v0.4.30 — LAS PÁGINAS de los capítulos con muro, con la misma
// receta: bajadas con presentación, convertidas y guardadas en
// «pgd:». Un capítulo entero no cabe de un viaje (20 s por evento),
// así que se convierte POR TANDAS: al abrir salen las primeras y las
// demás llegan solas al acercarse la persona al final (o con el
// botón «Bajar más páginas»). La que el muro niega queda con su
// hueco honrado — y se reintenta sola si la persona vuelve a ella.
const MURO_PAG_BATCH = 6; // páginas por tanda (6 en vuelo, 60 peticiones por evento)
const PGD_TOPE = 70;      // páginas guardadas por capítulo (16 MiB entre todas)

// La copia local de una PÁGINA convertida, si ya está en el almacén.
function pgdDe(url) {
  const u = String(url || "");
  if (!u || u.indexOf("data:") === 0) return u || null;
  const hit = getJson("pgd:" + u, null);
  return hit && typeof hit === "string" ? hit : null;
}

// Al abrir un capítulo con muro, las páginas de OTROS capítulos se
// van del almacén (las portadas «dimg:» se quedan: pequeñas y útiles).
function muroLimpiaPaginas(images) {
  try {
    const set = {};
    const arr = Array.isArray(images) ? images : [];
    for (let i = 0; i < arr.length; i++) set["pgd:" + String(arr[i] && arr[i].url)] = 1;
    const idx = cacheIdx();
    let fuera = 0;
    for (const k in idx) {
      if (k.indexOf("pgd:") === 0 && !set[k]) { borrarClave(k); fuera++; }
    }
    if (fuera) log("muro: " + fuera + " páginas de otros capítulos fuera del almacén");
  } catch (e) { log("muro limpia: " + ((e && e.message) || e)); }
}

// v0.4.31 — el conjunto de las páginas ya sabidas «demasiado grandes»
// (índices → 1): pasarlo evita re-pedir lo que jamás va a caber.
function muroSetDe(lista) {
  const s = {};
  (Array.isArray(lista) ? lista : []).forEach(function (i) { s[i] = 1; });
  return s;
}

// Convierte la tanda de páginas [desde, desde+cuantas) de un capítulo
// con muro: baja las que no tienen copia local (6 en vuelo), guarda las
// convertidas en «pgd:» y mide sus dimensiones de los mismos bytes.
// MUTA images (w/h de las convertidas). Devuelve { conv, neg, med }.
// v0.4.31 — «grandes» (índices ya sabidos demasiado grandes) se saltan
// sin red; las que RESULTAN grandes en esta tanda van a out.grande
// (aparte de out.negIdx: las grandes no se reintentan solas).
async function muroConvierte(images, desde, cuantas, pref, grandes) {
  const arr = Array.isArray(images) ? images : [];
  const hdrs = pref === "MS" ? muroHeadersMS() : (pref === "MB" ? muroHeadersMB() : muroHeadersMW());
  const et = pref === "MS" ? "MS" : (pref === "MB" ? "MB" : "MW");
  const fin = Math.min(arr.length, Math.max(0, desde | 0) + (cuantas || MURO_PAG_BATCH));
  const out = { conv: 0, nuevas: 0, neg: 0, med: 0, negIdx: [], grande: [] };
  const gset = grandes || {};
  const lote = [];
  // El tope manda sobre el capítulo ENTERO (las que ya hay en el
  // almacén cuentan): un capítulo kilométrico no cabe de golpe.
  let hay = 0;
  for (let i = 0; i < arr.length; i++) if (arr[i] && arr[i].url && pgdDe(arr[i].url)) hay++;
  for (let i = Math.max(0, desde | 0); i < fin; i++) {
    const im = arr[i];
    if (!im || !im.url) continue;
    if (pgdDe(im.url)) { hay++; out.conv++; if (im.w > 0 && im.h > 0) out.med++; continue; }
    if (gset[i]) continue; // demasiado grande ya lo sabemos: ni pedirla
    if (hay + lote.length >= PGD_TOPE) break;
    lote.push(i);
  }
  for (let g = 0; g < lote.length; g += 6) {
    const sub = lote.slice(g, g + 6);
    const rs = await Promise.all(sub.map(function (ix) {
      return muroBaja(String(arr[ix].url), hdrs, et + " página " + (ix + 1), "pgd:")
        .catch(function () { return null; });
    }));
    for (let j = 0; j < sub.length; j++) {
      const r = rs[j];
      const ix = sub[j];
      if (r && r.data) {
        out.conv++; out.nuevas++;
        if (r.w > 0 && r.h > 0) { arr[ix].w = r.w; arr[ix].h = r.h; out.med++; }
      } else if (r && r.grande) { out.grande.push(ix); }
      else { out.neg++; out.negIdx.push(ix); }
    }
  }
  log("muro: tanda " + out.conv + " convertidas, " + out.neg + " negadas"
    + (out.grande.length ? ", " + out.grande.length + " muy grandes" : ""));
  return out;
}

// El registro de las páginas que el muro negó (índices), unido y
// ordenado — vive en reader.mal y viaja en el estado (chico).
function muroJuntaMal(viejo, nuevos) {
  const s = {};
  (Array.isArray(viejo) ? viejo : []).forEach(function (i) { s[i] = 1; });
  (nuevos || []).forEach(function (i) { s[i] = 1; });
  return Object.keys(s).map(Number).sort(function (a, b) { return a - b; });
}

// La carga automática de los capítulos con muro (pgChanged y
// tiraScrolled): convierte la tanda [desde, +cuantas) SOLO si el
// capítulo es de una casa con muro y hay páginas pendientes en la
// tanda; devuelve el parche de estado para que Kino redibuje, o null
// si no hay nada nuevo que dibujar (nada de red si ya está al día).
async function muroAutoLote(state, desde, cuantas) {
  const r = state.reader;
  if (!r || !Array.isArray(r.images) || !r.images.length) return null;
  const d = state.detail;
  const fSer = d ? fuenteDeUrl(d.url) : null;
  const pref = fSer && fSer.id === "mangasin" ? "MS" : (fSer && fSer.id === "mangaball" ? "MB" : (fSer && fSer.id === "manhwaweb" ? "MW" : null));
  if (!pref) return null;
  const desdeOk = Math.max(0, desde | 0);
  if (desdeOk >= r.images.length) return null;
  const cuantasOk = cuantas || MURO_PAG_BATCH;
  const fin = Math.min(r.images.length, desdeOk + cuantasOk);
  // v0.4.31 — las demasiado grandes ya sabidas no cuentan ni se
  // piden: lo único que harían es fallar otra vez igual.
  const gset = muroSetDe(r.grande);
  let pendientes = 0;
  for (let i = desdeOk; i < fin; i++) if (!pgdDe(r.images[i].url) && !gset[i]) pendientes++;
  if (!pendientes) return null;
  const st = await muroConvierte(r.images, desdeOk, cuantasOk, pref, gset);
  if (!st.conv && !st.neg && !st.grande.length) return null;
  return { state: { reader: { images: r.images, idx: r.idx, tk: r.tk,
    pend: 0, fallos: r.fallos || 0, mal: muroJuntaMal(r.mal, st.negIdx),
    grande: muroJuntaMal(r.grande, st.grande) } } };
}

function log(msg) {
  try { kino.log("[MangaTrack] " + msg); } catch (e) {}
}

function clean(s) {
  return String(s)
    .replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#039;/g, "'")
    .replace(/&hellip;/g, "…").replace(/&nbsp;/g, " ").replace(/&#\d+;/g, "")
    .replace(/\s+/g, " ").trim();
}

function absoluta(u) {
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.indexOf("/") === 0) return BASE + u;
  return u;
}

// -------------------------------------------------------------- scraping

// Tarjetas de series: cada enlace /manga/<id>/<slug>/ con una imagen cerca.
// El título sale del alt o title de la imagen o del texto del enlace.
function homeCards(html, max) {
  const out = [];
  const seen = {};
  // Títulos de respaldo: en el catálogo las portadas no traen alt y el
  // texto del enlace es la insignia del tipo ("Manga"); el título de
  // verdad vive en OTRO enlace de texto puro a la misma serie.
  const titulos = {};
  const reT = /<a[^>]+href="([^"]*[/]manga[/][a-z0-9]{4,}[/][a-z0-9-]+[/])"[^>]*>([^<]{2,90})<[/]a>/gi;
  let mt;
  while ((mt = reT.exec(html)) !== null) {
    const u = mt[1].replace(/^https?:[/][/](?:www[.])?leercapitulo[.]co/i, "");
    const t = clean(mt[2]);
    if (t && !/^(manga|manhwa|manhua)$/i.test(t) && !titulos[u]) titulos[u] = t;
  }
  const reA = /<a[^>]+href="([^"]*[/]manga[/][a-z0-9]{4,}[/][a-z0-9-]+[/])"[^>]*>([\s\S]{0,600}?)<[/]a>/gi;
  let m;
  while ((m = reA.exec(html)) !== null) {
    const url = m[1].replace(/^https?:[/][/](?:www[.])?leercapitulo[.]co/i, "");
    if (seen[url]) continue;
    const inner = m[2];
    let poster = "";
    let title = "";
    const im = inner.match(/<img\b[^>]*>/i);
    if (im) {
      const tag = im[0];
      const p = tag.match(/\b(?:data-src|data-lazy-src|src)="([^"]+)"/i);
      if (p) poster = absoluta(p[1]);
      const a = tag.match(/\balt="([^"]*)"/i) || tag.match(/\btitle="([^"]*)"/i);
      // El alt de las portadas dice "Portada de <título>": se quita el
      // prefijo para que la tarjeta muestre solo el título de la serie.
      if (a) title = clean(a[1]).replace(/^portada de\s+/i, "");
    }
    if (!title) {
      const texto = clean(inner.replace(/<[^>]*>/g, " "));
      if (texto && texto.length <= 90) title = texto;
    }
    if (!title) title = url.split("/").filter(Boolean).pop() || url;
    const slug = url.split("/").filter(Boolean).pop() || url;
    if ((title === slug || /^(manga|manhwa|manhua)$/i.test(title)) && titulos[url]) title = titulos[url];
    if (poster && !/logo|banner|icon|avatar|placeholder|ads?[-_/]/i.test(poster)) {
      seen[url] = 1;
      out.push({ url: url, title: title, poster: poster });
    }
    if (out.length >= max) break;
  }
  if (!out.length) {
    const reB = /<img\b[^>]*\b(?:data-src|data-lazy-src|src)="([^"]+)"[^>]*>[\s\S]{0,300}?href="([^"]*[/]manga[/][a-z0-9]{4,}[/][a-z0-9-]+[/])"/gi;
    let mb;
    while ((mb = reB.exec(html)) !== null) {
      const url = mb[2].replace(/^https?:[/][/](?:www[.])?leercapitulo[.]co/i, "");
      if (seen[url]) continue;
      seen[url] = 1;
      out.push({ url: url, title: url.split("/").filter(Boolean).pop() || url, poster: absoluta(mb[1]) });
      if (out.length >= max) break;
    }
  }
  log("portada: " + out.length + " series");
  return out;
}

// v0.4.26 — «Ultimos capitulos agregados» de LeerCapitulo: series con
// su capítulo más nuevo y su edad («Cap. 47 · 36 mins»). Es la lista
// que en la web se actualiza minuto a minuto. Estructura verificada en
// vivo contra el sitio: cada serie trae su portada y un enlace a
// /manga/<id>/<slug>/, seguidos de hasta cuatro enlaces a
// /leer/<id>/<slug>/<número>/ con el texto de edad después de cada uno.
function capsRecientesLC(html, max) {
  const out = [];
  const pos = html.search(/ultimos\s+cap[ií]tulos\s+agregados/i);
  if (pos < 0) return out;
  const zona = html.slice(pos, pos + 150000);
  // Anclas a series: la entrada trae dos enlaces a la misma (portada y
  // título); se deduplican y cada serie se procesa una vez.
  const reS = /<a\b[^>]*href="([^"]*\/manga\/[a-z0-9]{4,}\/[a-z0-9-]+\/?)"[^>]*>([\s\S]{0,800}?)<\/a>/gi;
  const anclas = [];
  let m;
  while ((m = reS.exec(zona)) !== null) {
    anclas.push({ url: m[1].replace(/^https?:\/\/[^\/]+/i, ""),
      ini: m.index, fin: m.index + m[0].length, inner: m[2] });
    if (anclas.length > 200) break;
  }
  const vistos = {};
  for (let i = 0; i < anclas.length && out.length < max; i++) {
    const a = anclas[i];
    if (vistos[a.url]) continue;
    vistos[a.url] = 1;
    // El bloque de la serie llega hasta la ancla de la siguiente serie.
    let fin = zona.length;
    for (let j = i + 1; j < anclas.length; j++) {
      if (anclas[j].url !== a.url) { fin = anclas[j].ini; break; }
    }
    const bloque = zona.slice(a.fin, fin);
    // El primer enlace a /leer/ del bloque es el capítulo más nuevo.
    const mc = bloque.match(/<a\b[^>]*href="[^"]*\/leer\/[a-z0-9]{4,}\/[a-z0-9-]+\/([0-9]+(?:[.][0-9]+)?)\/?"/i);
    if (!mc) continue;   // sin capítulos: no es una entrada de esta lista
    const num = mc[1];
    let edad = "";
    const tras = bloque.slice(mc.index, mc.index + 250).replace(/<[^>]*>/g, " ");
    const ma = tras.match(/[0-9]{1,4}\s*(?:seg(?:undos?)?|min(?:utos?|s?)?|h(?:oras?)?|d[ií]as?|semanas?|mes(?:es)?|hours?|days?|weeks?|months?|mins?)/i);
    if (ma) edad = clean(ma[0]);
    // Título y portada de entre los enlaces de esta misma serie.
    let titulo = "", poster = "";
    for (let j = i; j < anclas.length && anclas[j].url === a.url; j++) {
      const texto = clean(anclas[j].inner.replace(/<[^>]*>/g, " "));
      if (!titulo && texto && texto.length <= 90) titulo = texto;
      const im = anclas[j].inner.match(/<img\b[^>]*>/i);
      if (im && !poster) {
        const p = im[0].match(/\b(?:data-src|data-lazy-src|src)=\"([^\"]+)\"/i);
        if (p) poster = absoluta(p[1]);
      }
    }
    if (!titulo) titulo = (a.url.split("/").filter(Boolean).pop() || a.url).replace(/-/g, " ");
    out.push({ url: a.url, title: titulo, poster: poster,
      label: "Cap. " + num + (edad ? " · " + edad : "") });
  }
  log("LC caps recientes: " + out.length + " series");
  return out;
}

// Tarjetas de LectorXd: enlaces a /<tipo>/<slug> con una imagen y el
// título en un h3/h4/h5 o en el alt de la imagen. Las novelas se excluyen.
// La tarjeta ya no tiene que vivir entera dentro del <a>: en el HTML real
// los títulos larguísimos y las etiquetas anidadas rompían el patrón
// corto, así que tras cada <a> se busca la primera imagen y el primer
// título hasta el siguiente enlace.
// v0.4.74 — LA CARA POR CERCANÍA. La plantilla nueva del sitio mueve las
// imágenes de la tarjeta: <picture>/<source srcset> ANTES del ancla,
// srcset en la propia img, perezosas detrás del enlace. La cara segura
// es la etiqueta de imagen MÁS CERCA del ancla de la serie, sin cruzar
// contenedores (</div>) ni anclas de OTRAS series en el camino.
function caraAtributoDe(tag) {
  if (!tag) return "";
  const m = tag.match(/\bdata-src="([^"]+)"/i) || tag.match(/\bdata-lazy-src="([^"]+)"/i)
    || tag.match(/\bdata-home-cover-src="([^"]+)"/i)
    || tag.match(/\b(?:data-lazy|data-original)="([^"]+)"/i)
    || tag.match(/\bsrc="([^"]+)"/i)
    || tag.match(/\b(?:data-srcset|srcset)="([^"\s,]+\.(?:jpe?g|png|webp)[^"]*)"/i);
  if (m && m[1]) return m[1].split(/\s+/)[0];
  const bg = tag.match(/background-image:\s*url\((['\"]?)([^'\")]+)/i);
  if (bg && bg[2]) return bg[2];
  return "";
}
function caraCerca(html, ini, fin) {
  // (a) ATRÁS: la última etiqueta de imagen antes del ancla; solo vale si
  // después de ella no cierra un contenedor ni abre otro enlace (esa
  // cara sería de la tarjeta anterior).
  const atras = html.slice(Math.max(0, ini - 1200), ini);
  const reT = /<(?:img|source)\b[^>]*>/gi;
  const candidatas = [];
  let mm;
  while ((mm = reT.exec(atras)) !== null) candidatas.push({ tag: mm[0], idx: mm.index });
  if (candidatas.length) {
    // v0.4.74 — la frontera de cierre: una cara más allá de un </div> o
    // de un </a> ajeno se respeta (no se roba la cara de la tarjeta
    // anterior). v0.4.75 — LA EXCEPCIÓN DEL PULGAR: la zona «Recientes»
    // del sitio guarda el pulgar en una ancla propia cerrada antes del
    // título; si esa ancla cerrada solo contiene la imagen (sin título
    // y sin otra ancla hasta la nuestra), ese pulgar es de ESTA tarjeta.
    const divC = atras.lastIndexOf("</div>");
    const aC = atras.lastIndexOf("</a>");
    for (let i = candidatas.length - 1; i >= 0; i--) {
      const c = candidatas[i];
      if (c.idx <= divC) break;
      if (c.idx <= aC) {
        if (/<h[1-6]/i.test(atras.slice(c.idx, aC))) break;
        if (/<a[\s>]/i.test(atras.slice(aC))) break;
      }
      const u = caraAtributoDe(c.tag);
      if (u) return u;
    }
  }
  // (b) ADELANTE: hasta el cierre del contenedor o la próxima ancla.
  const zona = html.slice(fin, Math.min(html.length, fin + 700));
  const c1 = zona.search(/<\/div>/i);
  const c2 = zona.search(/<a[\s>]/i);
  // v0.4.74 — la propia sección también muro: sin esto la ventana se mete
  // en la tarjeta siguiente y le roba su cara (hallado en el banco).
  const c3 = zona.search(/<\/section>/i);
  let corte = zona.length;
  if (c1 >= 0 && c1 < corte) corte = c1;
  if (c2 >= 0 && c2 < corte) corte = c2;
  if (c3 >= 0 && c3 < corte) corte = c3;
  const primer = zona.slice(0, corte).match(/<(?:img|source)\b[^>]*>/i);
  if (primer) {
    const u = caraAtributoDe(primer[0]);
    if (u) return u;
  }
  return "";
}

function cardsLX(html, max) {
  const out = [];
  const seen = {};
  let consumido = 0;
  const re = /<a\b[^>]*\bhref="([^"]*[/](?:manga|manhwa|manhua|one[-_]shot)[/][a-z0-9-]+[/]?)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    let url = m[1];
    if (/[/]novela[/]/i.test(url)) continue;
    url = url.replace(/^https?:[/][/](?:www[.])?lectorxd[.]com/i, "");
    if (!/^[/]/.test(url)) continue;
    if (seen[url]) continue;
    const start = m.index + m[0].length;
    let inner = html.slice(start, start + 2000);
    const corte = inner.search(/<a\b/i);
    if (corte > 0) inner = inner.slice(0, corte);
    let poster = "";
    // v0.4.74 — la cara por cercanía (atrás sin cruzar contenedores ni
    // anclas ajenas, dentro del ancla, o justo detrás hasta su cierre).
    {
      const cara = caraCerca(html, m.index, start);
      if (cara) poster = absLX(cara);
    }
    // v0.4.73 — una tarjeta sin cara ya NO se descarta: entra con su
    // icono de siempre (el fallback del pintor) y su título. La portada
    // no puede volver a quedarse casi vacía porque el sitio cambie la
    // manera en que carga sus imágenes.
    if (poster && poster.indexOf("data:") === 0) poster = "";
    let title = "";
    const h = inner.match(/<h[2-6][^>]*>([\s\S]{2,200}?)<\/h[2-6]>/i);
    if (h) title = clean(h[1].replace(/<[^>]*>/g, " "));
    if (!title) {
      const im = inner.match(/<img\b[^>]*>/i);
      if (im) {
        const a = im[0].match(/\balt="([^"]*)"/i);
        if (a && a[1]) title = clean(a[1]);
      }
    }
    if (!title) title = url.split("/").filter(Boolean).pop() || url;
    seen[url] = 1;
    consumido = start + inner.length;
    out.push({ url: url, title: title, poster: poster });
    if (out.length >= max) break;
  }
  log("LX tarjetas: " + out.length);
  return out;
}
function absLX(u) {
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.indexOf("/") === 0) return "https://lectorxd.com" + u;
  return u;
}

// v0.4.10 — el catálogo y el buscador de LectorXd sirven sus tarjetas
// en una cuadrícula "manga-grid" (el mismo marcado que leen las demás
// apps del sitio): cada tarjeta es UN enlace <a>…</a> completo con la
// portada y el título dentro. El lector de siempre (cardsLX) corta la
// tarjeta en el siguiente <a> y a veces se queda sin la portada: este
// segundo intento respeta el cierre </a>, acepta el título en cualquier
// encabezado h2-h6 y, si la página no trajo ni eso, anota en el registro
// qué encontró — para afinar con datos, no con adivinanzas.
function cardsLXCat(html, max) {
  const out = [];
  const seen = {};
  const iGrid = html.search(/manga-grid/i);
  if (iGrid < 0) {
    log("LX catálogo: sin cuadrícula en la página (html=" + html.length + ")");
    return out;
  }
  const zona = html.slice(iGrid);
  const re = /<a\b[^>]*\bhref="([^"]*\/(?:manga|manhwa|manhua|one[-_]shot)\/[a-z0-9-]+\/?)"[^>]*>([\s\S]{0,4000}?)<\/a>/gi;
  let m;
  while ((m = re.exec(zona)) !== null) {
    let url = m[1];
    if (/\/novela\//i.test(url)) continue;
    url = url.replace(/^https?:\/\/(?:www\.)?lectorxd\.com/i, "");
    if (!/^\//.test(url)) continue;
    if (seen[url]) continue;
    const inner = m[2];
    let poster = "";
    const imgs = inner.match(/<img\b[^>]*>/gi) || [];
    for (let i = 0; i < imgs.length; i++) {
      const u = caraAtributoDe(imgs[i]);
      if (u && u.indexOf("data:") !== 0) { poster = absLX(u); break; }
    }
    let title = "";
    const h = inner.match(/<h[2-6][^>]*>([\s\S]{2,200}?)<\/h[2-6]>/i);
    if (h) title = clean(h[1].replace(/<[^>]*>/g, " "));
    if (!title && imgs.length) {
      const a = imgs[0].match(/\balt="([^"]*)"/i);
      if (a && a[1]) title = clean(a[1]);
    }
    if (!title) title = url.split("/").filter(Boolean).pop() || url;
    seen[url] = 1;
    out.push({ url: url, title: title, poster: poster });
    if (out.length >= max) break;
  }
  log("LX catálogo: " + out.length + " tarjetas de la cuadrícula");
  return out;
}

// v0.4.73 — EL LECTOR AMPLIO de LectorXd: la plantilla nueva de su
// portada (Registro del teléfono 20 nov: html completo con las secciones,
// pero el lector estrecho pescó 1 tarjeta) anda con imágenes perezosas
// nuevas (srcset / picture / fuentes <source>) que el lector de siempre
// no ve. Este segundo lector: ancla a ancla (bloque hasta la siguiente
// serie), CUALQUIER URL de imagen del bloque por cualquier atributo (con
// srcset y background-image incluidos) y, si la tarjeta no trae cara,
// entra IGUAL con su icono de siempre — mejor 10 tarjetas honestas que
// una portada vacía. El título va del h2-h6, del alt o del texto.
function cardsLXAmplia(html, max) {
  const out = [];
  const seen = {};
  const re = /<a\b[^>]*\bhref="([^"]*\/(?:manga|manhwa|manhua|one[-_]shot)\/[a-z0-9-]+\/?)"[^>]*>/gi;
  const anclas = [];
  let m;
  while ((m = re.exec(html)) !== null && anclas.length < 200) {
    anclas.push({ url: m[1], ini: m.index, fin: m.index + m[0].length });
  }
  for (let i = 0; i < anclas.length && out.length < max; i++) {
    const a = anclas[i];
    let url = a.url.replace(/^https?:\/\/(?:www\.)?lectorxd\.com/i, "");
    if (!/^\//.test(url) || seen[url]) continue;
    // El bloque de la serie llega hasta el anclaje de la siguiente.
    let fin = html.length;
    for (let j = i + 1; j < anclas.length; j++) {
      if (anclas[j].url !== a.url) { fin = anclas[j].ini; break; }
    }
    const bloque = html.slice(a.fin, Math.min(html.length, fin));
    let poster = "";
    // v0.4.74 — la misma cara por cercanía que el lector estrecho:
    // una sola escuela para las dos plantillas.
    const caraBruta = caraCerca(html, a.ini, a.fin);
    poster = caraBruta ? absLX(caraBruta) : "";
    if (!poster) {
      const etiquetas = bloque.match(/<(?:img|source)\b[^>]*>/gi) || [];
      for (let k = 0; k < etiquetas.length && !poster; k++) {
        const tag = etiquetas[k];
        const p = tag.match(/\b(?:data-src|data-lazy-src|data-lazy|data-home-cover-src|data-original|src)=["']([^"']+\.(?:jpe?g|png|webp)[^"']*)["']/i)
          || tag.match(/\b(?:data-srcset|srcset)=["']([^"'\s,]+\.(?:jpe?g|png|webp)[^"']*)["']/i);
        if (p && p[1]) poster = absLX(p[1].split(/\s+/)[0]);
        if (!poster) {
          const bg = tag.match(/url\((['\"]?)([^'\")]+\.(?:jpe?g|png|webp)[^'\")]*)/i);
          if (bg) poster = absLX(bg[2]);
        }
      }
    }
    if (!poster) {
      const libre = bloque.match(/https?:\/\/[^"'\s)]+\.(?:jpe?g|png|webp)(?:\?[^"'\s)]*)?/i);
      if (libre) poster = absLX(libre[0]);
    }
    let title = "";
    const h = bloque.match(/<h[2-6][^>]*>([\s\S]{2,200}?)<\/h[2-6]>/i);
    if (h) title = clean(h[1].replace(/<[^>]*>/g, " "));
    if (!title) {
      const a2 = (bloque.match(/<img\b[^>]*>/i) || [""])[0].match(/\balt=["']([^"']{2,})["']/i);
      if (a2) title = clean(a2[1]);
    }
    if (!title) {
      const texto = clean(bloque.replace(/<[^>]*>/g, " "));
      if (texto && texto.length && texto.length <= 90) title = texto;
    }
    if (!title) title = url.split("/").filter(Boolean).pop() || url;
    seen[url] = 1;
    out.push({ url: url, title: title, poster: (poster && poster.indexOf("data:") !== 0) ? poster : "" });
  }
  log("LX tarjetas amplias: " + out.length);
  return out;
}

function cardsDe(f, html, max) {
  if (f.id === "mangasin") return msCards(html, max);
  if (f.id !== "lectorxd") return homeCards(html, max);
  // v0.4.124 — corren los TRES lectores (cuadrícula, amplio, general) y
  // gana el que traiga MÁS caras; empate lo resuelve el orden (cuadrícula
  // primero: es el lector a medida del catálogo). Si NINGUNO trae caras,
  // se queda el mejor por título y el log publica una radiografía de
  // etiquetas img para afinar con datos, no con adivinanzas.
  const lectores = [cardsLXCat, cardsLXAmplia, cardsLX];
  let mejor = null;
  for (let li = 0; li < lectores.length; li++) {
    let t = [];
    try { t = lectores[li](html, max) || []; } catch (e) { log("LX lector " + li + ": " + ((e && e.message) || e)); }
    let caras = 0;
    for (let ci = 0; ci < t.length; ci++) { if (t[ci] && t[ci].poster) caras++; }
    if (t.length && (!mejor || caras > mejor.caras)) mejor = { t: t, caras: caras };
  }
  if (!mejor) return [];
  if (!mejor.caras) lxRadiografia(html);
  return mejor.t;
}

// v0.4.124 — radiografía del catálogo de LectorXd: cuántas etiquetas de
// imagen hay en la zona de la cuadrícula, cuántas con cara legible y una
// muestra cruda de las 3 primeras (una sola vez por carga, al fallar).
function lxRadiografia(html) {
  try {
    const iGrid = html.search(/manga-grid/i);
    const zona = iGrid >= 0 ? html.slice(iGrid) : html;
    const imgs = zona.match(/<(?:img|source)\b[^>]*>/gi) || [];
    let caras = 0;
    for (let i = 0; i < imgs.length; i++) { if (caraAtributoDe(imgs[i])) caras++; }
    log("LX radiografía: imgs=" + imgs.length + " con cara=" + caras + " muestra: " + imgs.slice(0, 3).join(" ").slice(0, 500));
  } catch (e) { log("LX radiografía falló: " + ((e && e.message) || e)); }
}

// Metadatos de la página de una serie (etiquetas og: de WordPress)
// Portada de la serie: en las páginas de LeerCapitulo la portada es una
// imagen /covers/… (con ruta RELATIVA y a veces con ?v= de caché tras la
// extensión) cuyo alt dice "Portada de <título de la serie>", y vive junto
// al título. Antes del título vienen las portadas de la barra lateral
// ("Populares"), cada una con el alt de SU serie. Orden de búsqueda:
// og:image; la imagen cuyo alt calza con el título; la última portada
// antes del <h1>; la primera después; la primera de la página.
function posterDe(html, titulo) {
  const norm = (s) => clean(s).toLowerCase()
    .replace(/[áàäâã]/g, "a").replace(/[éèëê]/g, "e").replace(/[íìïî]/g, "i")
    .replace(/[óòöôõ]/g, "o").replace(/[úùüû]/g, "u")
    .replace(/[^a-z0-9]+/g, " ").trim();
  const og = (html.match(/property=["']og:image["'][^>]*content=["']([^"']+)["']/i) || [])[1] ||
    (html.match(/content=["']([^"']+)["'][^>]*property=["']og:image["']/i) || [])[1];
  if (og) return absoluta(og);
  const urlDe = (tag) => {
    const attrs = tag.match(/[a-z-]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi) || [];
    for (const a of attrs) {
      const v = a.slice(a.indexOf("=") + 1).replace(/^["']|["']$/g, "");
      const u = v.match(/(?:https?:)?(?:\/\/)?[^"'\s]*[/](?:covers|wp-content[/]uploads)[/][^\s"']*[.](?:jpe?g|png|webp)/i);
      if (u) return u[0];
    }
    return "";
  };
  const h1 = html.search(/<h1[^>]*>/i);
  const t = titulo ? norm(titulo).slice(0, 18) : "";
  let porAlt = "", ultimoAntes = "", primeroDespues = "", primeroTodo = "";
  let m;
  const reImg = /<img\b[^>]*>/gi;
  while ((m = reImg.exec(html)) !== null) {
    const url = urlDe(m[0]);
    if (!url) continue;
    if (!primeroTodo) primeroTodo = url;
    if (h1 >= 0 && m.index < h1 && h1 - m.index <= 3000) ultimoAntes = url;
    else if (h1 >= 0 && m.index >= h1 && m.index - h1 <= 8000 && !primeroDespues) primeroDespues = url;
    if (!porAlt && t) {
      const alt = (m[0].match(/\balt\s*=\s*(["'])(.*?)\1/i) || [])[2] || "";
      if (norm(alt.replace(/portada de/i, "")).slice(0, 18) === t) porAlt = url;
    }
  }
  return absoluta(porAlt || ultimoAntes || primeroDespues || primeroTodo || "");
}

// v0.4.81 — limpiador de la lista de géneros de una ficha: sin vacíos,
// sin repetidos (sin distinguir mayúsculas) y con tope: la fila de
// etiquetas bajo la sinopsis no es un catálogo.
function generosLimpia(arr) {
  const out = [];
  const vistos = {};
  for (let i = 0; i < (arr || []).length && out.length < 10; i++) {
    const g = clean(String(arr[i] || "")).replace(/\s+/g, " ");
    if (!g) continue;
    const k = g.toLowerCase();
    if (vistos[k]) continue;
    vistos[k] = 1;
    out.push(g);
  }
  return out;
}

// v0.4.81 — los géneros de una ficha como ANCLAS al propio catálogo
// filtrado de la fuente (cada sitio los trae así: LC ?genre=, LX
// tags=, MS /manga-list/category/): el nombre sale del texto del
// propio enlace. «patron» es un trozo de regex contra el href.
function generosDeAnclas(html, patron) {
  const out = [];
  const re = new RegExp("<a\\b[^>]*href=\"[^\"]*" + patron + "[^\"]*\"[^>]*>([\\s\\S]{1,80}?)<\\/a>", "gi");
  let m;
  while ((m = re.exec(html)) && out.length < 14) {
    const g = clean(m[1].replace(/<[^>]*>/g, " "));
    if (g) out.push(g);
  }
  return generosLimpia(out);
}

function seriesMeta(html) {
  const pick = (re) => { const m = html.match(re); return m ? clean(m[1]) : ""; };
  const titulo = pick(/<h1[^>]*>([\s\S]{1,200}?)<[/]h1>/) ||
    pick(/property=["']og:title["'][^>]*content=["']([^"']+)["']/i) ||
    pick(/content=["']([^"']+)["'][^>]*property=["']og:title["']/i);
  const poster = posterDe(html, titulo);
  // Descripción: la sinopsis de verdad vive en su propia sección; las
  // metas de la página son solo el respaldo. La sinopsis de algunas series
  // arrastra al final enlaces oficiales de traducción ("--- - [Official
  // … Translation](url)"): se corta ahí y se limpian enlaces y URLs.
  const sm = html.match(/<h[1-6][^>]*>\s*(?:Sinopsis|Synopsis|Descripci[oó]n|Resumen)[^<]{0,40}<[/]h[1-6]>([\s\S]{10,4000}?)<h[1-6]/i);
  const sinopsis = sm ? clean(sm[1]
    .replace(/<[^>]*>/g, " ")
    .split(/\s*[-—–]{3,}\s*/)[0]
    .replace(/\[([^\]]*)\]\([^)]*\)/g, " ")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\s+([,.;:!?])/g, "$1")).slice(0, 600) : "";
  const overview = sinopsis ||
    pick(/property=["']og:description["'][^>]*content=["']([^"']+)["']/i) ||
    pick(/content=["']([^"']+)["'][^>]*property=["']og:description["']/i) ||
    pick(/name=["']description["'][^>]*content=["']([^"']+)["']/i);
  // v0.4.81 — géneros de la ficha: enlaces al catálogo filtrado
  // (/manga/?genre=<slug>, verificado en vivo); el slug se viste con la
  // tabla de siempre (action → Acción) y el que falte, con el texto
  // del propio enlace.
  const reGLC = /<a\b[^>]*href="[^"]*[/]manga[/]\?genre=([^"'&]+)[^"]*"[^>]*>([\s\S]{1,80}?)<\/a>/gi;
  const halladosLC = [];
  let gM;
  while ((gM = reGLC.exec(html)) && halladosLC.length < 14) halladosLC.push(gM);
  const slugALabel = {};
  GENEROS.forEach(function (p) { if (p[0]) slugALabel[p[0]] = p[1]; });
  const generos = generosLimpia(halladosLC.map(function (x) {
    let slug = "";
    try { slug = decodeURIComponent(x[1]); } catch (eD) { slug = x[1]; }
    return slugALabel[slug] || clean(x[2].replace(/<[^>]*>/g, " "));
  }));
  return { title: titulo, poster: poster, overview: overview, generos: generos };
}

// ------------------------------------------------ favoritos (kino.storage)
// La lista vive en el aparato y, con la capacidad "shared" del manifiesto,
// viaja entre los aparatos vinculados: los favoritos marcados en el
// teléfono se ven también en la TV. Los valores que llegan de shared NO
// son de confianza (los escribió otro aparato): se valida cada campo.

function getJson(key, fallback) {
  try {
    const v = (typeof kino.storage === "object" && kino.storage) ? kino.storage.get(key) : null;
    return v ? JSON.parse(v) : fallback;
  } catch (e) { return fallback; }
}
function setJson(key, val) {
  try { kino.storage.set(key, JSON.stringify(val)); return true; } catch (e) {
    // v0.4.102 — almacén LLENO: una escritura estructural (favoritos,
    // seguidos, estado de pantallas) no debe morir por culpa de cachés
    // desechables. Registro, purga TODAS las cachés y reintenta UNA vez.
    log("storage: " + e);
    if (purgaCaches("rescate")) {
      try { kino.storage.set(key, JSON.stringify(val)); return true; } catch (e2) { log("storage: " + e2); }
    }
    return false;
  }
}

// ---------------------------------------------------------------- v0.4.5
// Guardián del almacén. El almacén del plugin tiene un tope (256 KB) y
// las cachés grandes (capítulos completos "caps:", catálogo "cat",
// resultados de AniList "al", dimensiones "dims") lo llenaban SIN
// aviso. Las cachés desechables se escriben con setJsonCache: si no
// caben, se BORRA la caché registrada más vieja (siempre se pueden
// volver a pedir al sitio) y se reintenta, una por una, hasta que
// quepa. Los datos personales —favoritos, historial, vínculos de
// AniList— no se tocan.

function setJsonTxt(clave, txt) {
  try { kino.storage.set(clave, txt); return true; } catch (e) { log("storage: " + e); return false; }
}

function cacheIdx() { return getJson("cacheIdx", {}); }

// v0.4.102 — presupuesto de caché. El cubo del almacén pasó a 16 MB
// (storageLarge) y las precargas de catálogos grandes (el +18 de
// ShadeManga precargó 120 portadas de golpe el 28 nov) lo llenaron
// ENTERO: la escritura estructural siguiente murió con
// «plugin storage full (16 MB)» y ese mismo día la actualización del
// plugin dejó de entrar («El plugin no carga», sin evaluar código
// nuevo: ni una línea en el log del teléfono). Ahora las cachés
// desechables se mantienen bajo CACHE_TOPE: pasado el tope salen las
// más viejas primero, jamás la recién escrita. Los datos personales
// no pasan por aquí nunca.
const CACHE_TOPE = 10 * 1024 * 1024;

function regCache(clave, bytes) {
  const idx = cacheIdx();
  idx[clave] = { t: Date.now(), b: bytes };
  purgaPresupuesto(idx, clave);
  setJsonTxt("cacheIdx", JSON.stringify(idx));
}

// v0.4.102 — mantiene el índice de cachés bajo CACHE_TOPE (o el tope
// que se le pase, para el banco). Devuelve cuántas salieron.
function purgaPresupuesto(idx, clave, tope) {
  const T = tope || CACHE_TOPE;
  let total = 0;
  for (const k in idx) total += (idx[k] && idx[k].b) || 0;
  if (total <= T) return 0;
  const ks = Object.keys(idx)
    .filter(function (k) { return k !== clave; })
    .sort(function (a, b) { return ((idx[a] && idx[a].t) || 0) - ((idx[b] && idx[b].t) || 0); });
  let fuera = 0;
  for (let i = 0; i < ks.length && total > T; i++) {
    total -= (idx[ks[i]] && idx[ks[i]].b) || 0;
    borrarClave(ks[i]);
    delete idx[ks[i]];
    fuera++;
  }
  return fuera;
}

// v0.4.102 — la válvula grande: borra TODAS las cachés desechables del
// almacén (las registradas en cacheIdx y las huérfanas con prefijo
// conocido: «dimg:» portadas, «pgd:» páginas, «caps:» capítulos) y
// deja el índice a cero. Favoritos, seguidos, progreso de lectura,
// colecciones, ajustes y sesiones NO se tocan: solo material que el
// plugin vuelve a pedir al sitio. La llama la acción «Vaciar caché»
// de ajustes y el rescate de setJson cuando el almacén se llenó.
function purgaCaches(motivo) {
  let ks = [];
  try { ks = (typeof kino.storage.keys === "function") ? (kino.storage.keys() || []) : []; } catch (e) { ks = []; }
  const idx = cacheIdx();
  let fuera = 0;
  for (let i = 0; i < ks.length; i++) {
    const k = ks[i];
    if (k === "cacheIdx") continue;
    if (!idx[k] && k.indexOf("dimg:") !== 0 && k.indexOf("pgd:") !== 0 && k.indexOf("caps:") !== 0) continue;
    if (borrarClave(k)) fuera++;
  }
  setJsonTxt("cacheIdx", "{}");
  log("purga (" + (motivo || "mano") + "): " + fuera + " cachés fuera");
  return fuera;
}

// v0.4.6 — borrar una clave DE VERDAD. La cuota de 256 KB de Kino
// mide "el JSON de todas las claves y valores": dejar el valor en ""
// liberaba el valor pero conservaba la CLAVE, y las de este plugin
// llevan URLs enteras en el nombre. kino.storage.remove() es el
// borrado de verdad; si no existiera, queda el valor vacío.
function borrarClave(clave) {
  try {
    if (typeof kino.storage.remove === "function") {
      kino.storage.remove(clave);
      return true;
    }
  } catch (e) { log("storage: " + e); }
  return setJsonTxt(clave, "");
}

// v0.4.105 — lectura de las cachés desechables (la contraparte de
// setJsonCache): JSON guardado o el defecto; nunca lanza.
function getJsonCache(clave, fallback) {
  try {
    const v = (typeof kino.storage === "object" && kino.storage) ? kino.storage.get(clave) : null;
    return v ? JSON.parse(v) : fallback;
  } catch (e) { return fallback; }
}

function setJsonCache(clave, val) {
  let txt = "";
  try { txt = JSON.stringify(val); } catch (e) { return false; }
  if (setJsonTxt(clave, txt)) { regCache(clave, txt.length); return true; }
  // v0.4.6 — Lleno: liberar las cachés registradas de una en una (la
  // más vieja primero, nunca la clave que se escribe) BORRÁNDOLAS de
  // verdad y reintentando la escritura tras cada una. Solo si no
  // queda ninguna caché registrada se devuelve false, para que el
  // llamador avise en vez de fingir que guardó.
  const idx = cacheIdx();
  const ks = Object.keys(idx)
    .filter(function (k) { return k !== clave; })
    .sort(function (a, b) { return ((idx[a] && idx[a].t) || 0) - ((idx[b] && idx[b].t) || 0); });
  let ok = false;
  for (let i = 0; i < ks.length && !ok; i++) {
    borrarClave(ks[i]);
    delete idx[ks[i]];
    setJsonTxt("cacheIdx", JSON.stringify(idx));
    if (setJsonTxt(clave, txt)) ok = true;
  }
  if (ok) { regCache(clave, txt.length); return true; }
  setJsonTxt("cacheIdx", JSON.stringify(idx));
  return false;

}

// v0.4.6 — limpieza única (flag "limpia046"). Las limpiezas
// anteriores no vaciaron el almacén por dos razones: dejaban los
// valores en "" (la cuota de Kino mide "el JSON de todas las claves y
// valores", y estas claves llevan URLs enteras en el nombre) y no
// veían las cachés "huérfanas" de series que ya salieron del
// historial. Esta pasada enumera el almacén COMPLETO con
// kino.storage.keys(): (1) recoge la página guardada de las claves
// legadas "pgAt:" (en orden de lectura, las más recientes primero)
// para migrarla a pgAtMap; (2) registra TODA caché "caps:" con su
// tamaño real (huérfanas con t=0, para que el guardián las suelte
// primero) y tira las cáscaras vacías que dejaron las limpiezas
// anteriores; (3) registra cat/al/dims; (4) borra las caps: de
// series más allá del puesto 20 que no son favoritas y las de series
// que ya no están en el historial; (5) válvula de seguridad: si el
// almacén sigue por encima de 192 KB, suelta las cachés registradas
// más viejas hasta bajar; (6) migra pgAtMap y BORRA las claves
// legadas. Los datos personales (favoritos, historial, vínculos) no
// se tocan; las cachés siempre se pueden volver a pedir al sitio.
// Corre una vez, al abrir el plugin.
function limpiaAlmacen() {
  if (getJson("limpia046", 0)) return;
  const idx = cacheIdx();
  const ahora = Date.now();
  let ks = [];
  try { if (typeof kino.storage.keys === "function") ks = kino.storage.keys() || []; } catch (e) { ks = []; }
  const h = hist();
  const favUrls = favs().map(function (x) { return x.url; });
  // (1) páginas legadas: recoger el valor para migrarlo al final,
  // cuando ya haya espacio (solo si el mapa no lo tiene y caben las
  // más recientes en el tope de 120).
  const m = getJson("pgAtMap", {}) || {};
  let enMapa = Object.keys(m).length;
  const pgLegacy = [];
  let pgBytes = 0;
  for (let i = ks.length - 1; i >= 0; i--) {
    if (ks[i].indexOf("pgAt:") !== 0) continue;
    let v = null;
    try { v = kino.storage.get(ks[i]); } catch (e) {}
    pgLegacy.push(ks[i]);
    pgBytes += ks[i].length + (v ? v.length : 0) + 6;
    const cu = ks[i].slice(5);
    if (v && !(cu in m)) {
      const nPg = parseInt(v, 10);

      if (isFinite(nPg) && nPg >= 0 && enMapa < 120) { m[cu] = nPg; enMapa++; }
    }
  }
  // (2) registrar TODA caché caps: (huérfanas con t=0) y tirar las
  // cáscaras vacías de las limpiezas anteriores.
  let regN = 0, casN = 0;
  for (let i = 0; i < ks.length; i++) {
    const k = ks[i];
    if (k.indexOf("caps:") !== 0) continue;
    let raw = null;
    try { raw = kino.storage.get(k); } catch (e) {}
    if (raw === "") { if (borrarClave(k)) casN++; continue; }
    if (raw && raw.length > 2 && !idx[k]) {
      idx[k] = { t: (h[k.slice(5)] && h[k.slice(5)].ts) || 0, b: raw.length };
      regN++;
    }
  }
  ["cat", "al", "dims"].forEach(function (k) {
    if (idx[k]) return;
    try {
      const raw = kino.storage.get(k);
      if (raw && raw.length > 2) { idx[k] = { t: ahora, b: raw.length }; regN++; }
    } catch (e) {}
  });
  // (3) caps: de series viejas (más de 20 puestos atrás y no
  // favoritas) y de series que ya salieron del historial: fuera.
  const urls = Object.keys(h).sort(function (a, b) { return (h[b].ts || 0) - (h[a].ts || 0); });
  let n = 0;
  for (let i = 20; i < urls.length; i++) {
    if (favUrls.indexOf(urls[i]) >= 0) continue;
    const ck = "caps:" + urls[i];
    if (borrarClave(ck)) { n++; delete idx[ck]; }
  }
  Object.keys(idx).forEach(function (k) {
    if (k.indexOf("caps:") === 0 && !h[k.slice(5)]) {
      if (borrarClave(k)) { n++; delete idx[k]; }
    }
  });
  // (4) válvula de seguridad: "el JSON de todas las claves y
  // valores"; si tras lo de arriba (menos las páginas legadas, que ya
  // van a salir) sigue por encima de 192 KB, se suelta la caché
  // registrada más vieja hasta quedar por debajo.
  let usados = 0;
  for (let i = 0; i < ks.length; i++) {
    let v = null;
    try { v = kino.storage.get(ks[i]); } catch (e) {}
    if (v === null) continue;
    usados += ks[i].length + v.length + 6;
  }
  usados -= pgBytes;
  let lib = 0;
  const porT = Object.keys(idx).sort(function (a, b) { return ((idx[a] && idx[a].t) || 0) - ((idx[b] && idx[b].t) || 0); });
  for (let i = 0; i < porT.length && usados > 192000; i++) {
    const b = (idx[porT[i]] && idx[porT[i]].b) || 0;
    if (borrarClave(porT[i])) { usados -= b + porT[i].length + 6; delete idx[porT[i]]; lib++; }
  }
  setJsonTxt("cacheIdx", JSON.stringify(idx));
  // (5) migrar pgAtMap (ya hay espacio) y borrar las claves legadas.
  let pgN = 0;
  if (setJson("pgAtMap", m)) {
    for (let i = 0; i < pgLegacy.length; i++) { if (borrarClave(pgLegacy[i])) pgN++; }
  }
  setJson("limpia046", 1);
  log("limpieza 0.4.6: " + regN + " cachés registradas, " + n + " series viejas liberadas, " +
    pgN + " páginas legadas borradas" + (casN ? ", " + casN + " cáscaras vacías" : "") +
    (lib ? ", " + lib + " cachés extra por válvula" : ""));
}

// v0.4.4 — la página donde quedó cada capítulo ya no es una clave por
// capítulo (se acumulaban sin remedio): es UN mapa con tope de 120, de
// lo más viejo afuera. Las claves viejas se siguen leyendo por si
// acaso, pero ya no se escriben.
function pgLeer(chUrl) {
  const m = getJson("pgAtMap", {});
  if (m && typeof m === "object" && (chUrl in m)) {
    const v = parseInt(m[chUrl], 10);
    if (isFinite(v) && v >= 0) return v;
  }
  const v = parseInt(getJson("pgAt:" + chUrl, 0), 10);
  return isFinite(v) && v >= 0 ? v : 0;
}

function pgGuardar(chUrl, pg) {
  if (!chUrl || !(pg >= 0)) return;
  const m = getJson("pgAtMap", {});
  if (!m || typeof m !== "object") return;
  delete m[chUrl];
  m[chUrl] = pg;
  const ks = Object.keys(m);
  while (ks.length > 120) delete m[ks.shift()];
  // v0.4.6 — al guardar la página en el mapa se borra la clave
  // legada de ese capítulo, para no dejar cáscaras en el almacén.
  if (setJson("pgAtMap", m)) borrarClave("pgAt:" + chUrl);
}

// v0.4.23 — la FRACCIÓN de la tira (0 = arriba, 1 = final) por la que
// iba la persona en cada capítulo: la guarda onScroll y la usa
// «Continuar» para reabrir el capítulo por donde se quedó (a la tira
// no se le puede ordenar que se desplace a un punto guardado, así que
// el capítulo se reabre directamente desde esa página).
function tiraLeer(chUrl) {
  const m = getJson("tiraAtMap", {});
  if (m && typeof m === "object" && (chUrl in m)) {
    const v = Number(m[chUrl]);
    if (isFinite(v) && v >= 0 && v <= 1) return v;
  }
  return 0;
}

function tiraGuardar(chUrl, f) {
  if (!chUrl || !isFinite(f) || f < 0) return;
  const m = getJson("tiraAtMap", {});
  if (!m || typeof m !== "object") return;
  m[chUrl] = f;
  const ks = Object.keys(m);
  while (ks.length > 120) delete m[ks.shift()];
  setJson("tiraAtMap", m);
}
function favs() { return getJson("favs", []); }

// ------------------------------------------------ colecciones (v0.4.21)

// Cada colección es una lista con nombre hecha por la persona; guarda
// series completas (título, portada, dirección) en el almacén local.
// El corazón flotante del Inicio abre la lista de colecciones; tocar
// una abre su sección. Los nombres van recortados a 40 caracteres
// (cabecera de la barra) y no se repiten.
function cols() { return getJson("cols", {}); }

function colCrear(nombre) {
  const nom = String(nombre || "").trim().slice(0, 40);
  if (!nom) return { err: "Ponle un nombre a la colección." };
  const cs = cols();
  if (cs[nom]) return { err: "Ya tienes una colección llamada «" + nom + "»." };
  cs[nom] = { ts: Date.now(), items: {} };
  return { ok: setJson("cols", cs), nom: nom };
}
function colEn(nom, url) {
  const cs = cols();
  return !!(cs[nom] && cs[nom].items && cs[nom].items[url]);
}
function colMeter(nom, it) {
  const cs = cols();
  if (!cs[nom]) return false;
  cs[nom].items[it.url] = { url: it.url, title: it.title || "", poster: it.poster || "", ts: Date.now() };
  cs[nom].ts = Date.now();
  return setJson("cols", cs);
}
function colSacar(nom, url) {
  const cs = cols();
  if (!cs[nom] || !cs[nom].items) return false;
  delete cs[nom].items[url];
  cs[nom].ts = Date.now();
  return setJson("cols", cs);
}
function colBorrar(nom) {
  const cs = cols();
  if (!cs[nom]) return false;
  delete cs[nom];
  return setJson("cols", cs);
}
function isFav(url) { return favs().some((f) => f.url === url); }

function favValido(f) {
  return !!f && typeof f === "object" && typeof f.url === "string" &&
    fuenteDeUrl(f.url) !== null;
}

function syncPushFavs() {
  try { if (typeof kino.shared === "object" && kino.shared) kino.shared.set("favs", favs()); }
  catch (e) { log("sync: " + e); }
}
function syncPullFavs() {
  let sf = null;
  try { if (typeof kino.shared === "object" && kino.shared) sf = kino.shared.get("favs"); }
  catch (e) { log("sync: " + e); }
  if (!Array.isArray(sf)) return;
  const local = favs();
  const have = new Set(local.map((f) => f.url));

  let changed = false;
  for (const f of sf.slice(0, 200)) {
    if (!favValido(f) || have.has(f.url)) continue;
    local.push({ url: f.url, title: String(f.title || "").slice(0, 200),
      poster: typeof f.poster === "string" ? f.poster.slice(0, 500) : "" });
    have.add(f.url);
    changed = true;
  }
  if (local.length > 100) local.length = 100;
  if (changed) { setJson("favs", local); syncPushFavs(); }
}

// Historial de lectura: el último capítulo abierto de cada serie,
// guardado en el aparato y sincronizado entre los vinculados (como
// los favoritos). Con él la portada muestra "Seguir leyendo", el
// detalle marca con ✓ los capítulos leídos y el botón "Continuar"
// vuelve al capítulo donde quedó la persona.
function hist() { return getJson("hist", {}); }

function histValido(v) {
  if (!v || typeof v !== "object" || typeof v.url !== "string") return false;
  if (/^[/]leer[/][a-z0-9]{4,}[/][a-z0-9-]+[/][0-9]+(?:[.][0-9]+)?[/]$/i.test(v.url)) return true;
  if (/^[/](?:manga|manhwa|manhua|one[-_]shot)[/][a-z0-9-]+[/]leer[/][^"?]+(?:[?]g=[-a-z0-9]+)?$/i.test(v.url)) return true;
  // MangaDex: los capítulos son /chapter/<uuid>.
  if (/^[/]chapter[/][0-9a-f]{8}-[0-9a-f]{4}-/i.test(v.url)) return true;
  // InManga: /ver/manga/<slug>/<num>/<uuid del capítulo>.
  if (/^[/]ver[/]manga[/][a-z0-9-]+[/][^/?]+[/][0-9a-f]{8}-[0-9a-f]{4}-/i.test(v.url)) return true;
  // ManhwaWeb: /leer/<slug>-<num>_01.
  return /^[/]leer[/][a-z0-9-]+_[0-9]+-[0-9]+(?:[_][0-9]+)?$/i.test(v.url);
}

function syncPushHist() {
  try { if (typeof kino.shared === "object" && kino.shared) kino.shared.set("hist", hist()); }
  catch (e) { log("sync hist: " + e); }
}
function syncPullHist() {
  let sh = null;
  try { if (typeof kino.shared === "object" && kino.shared) sh = kino.shared.get("hist"); }
  catch (e) { log("sync hist: " + e); }
  if (!sh || typeof sh !== "object") return;
  const local = hist();
  let changed = false;
  const sk = Object.keys(sh).slice(0, 200);
  for (let i = 0; i < sk.length; i++) {
    const k = sk[i];
    if (!fuenteDeUrl(k)) continue;
    const v = sh[k];
    if (!histValido(v) || typeof v.idx !== "number" || !(v.idx >= 0)) continue;
    const l = local[k];
    if (l && (l.ts || 0) >= (v.ts || 0)) continue;
    local[k] = { url: v.url, num: String(v.num || "").slice(0, 12), idx: v.idx, ts: v.ts || 0,
      title: String(v.title || "").slice(0, 200),
      poster: typeof v.poster === "string" ? v.poster.slice(0, 500) : "" };
    changed = true;
  }
  const lk = Object.keys(local);
  if (lk.length > 100) { lk.sort((a, b) => (local[b].ts || 0) - (local[a].ts || 0));
    for (let i = 100; i < lk.length; i++) delete local[lk[i]]; }
  if (changed) { setJson("hist", local); syncPushHist(); }
}

// ------------------------------------------------- v0.4.84 — EL VIGÍA
// El trabajo de fondo: favs → último capítulo de cada una → aviso en la
// campana de Inicio cuando sube. La sonda por fuente y las cotas del
// contrato están contadas en la cabecera de la versión.

// El id de aviso por serie: estable (el mismo id REEMPLAZA al aviso anterior
// de esa serie, que es lo correcto cuando salen dos capítulos seguidos) y

// corto (1 a 64 de A-Z a-z 0-9 . _ -): djb2 en base36.
function vigiaId(url) {
  let h = 5381;
  const s = String(url || "");
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) & 0x7fffffff;
  return "cap-" + h.toString(36);
}

// El ÚLTIMO capítulo de una serie, con la sonda más barata de cada fuente.
// Devuelve el número como texto ("84", "84.5") o "" si no se pudo.
async function vigiaUnUrl(url) {
  await null;
  const f = fuenteDeUrl(url);
  if (!f) return "";
  // v0.4.105 — el vigía tampoco revisa las fuentes 18+: el hentai no
  // toca la campana ni AniList.
  if (f.es18) return "";
  let caps = null;
  if (f.id === "mangadex") {
    const id = url.replace(/^[/]title[/]/, "").replace(/[/]$/, "");
    caps = await mdCaps(id);
  } else if (f.id === "inmanga") {
    caps = (await imSerie(url)).chapters;
  } else if (f.id === "mangaoni") {
    caps = (await moSerie(url)).chapters;
  } else if (f.id === "mangasin") {
    const s = await msSerie(url);
    if (s.aviso) return "";
    caps = s.chapters;
  } else if (f.id === "manhwaweb") {
    const s = await mwSerie(url);
    if (s.aviso) return "";
    caps = s.chapters;
  } else if (f.id === "mangaball") {
    const s = await mbSerie(url);
    if (s.aviso) return "";
    caps = s.chapters;
  } else if (f.id === "shademanga") {
    const s = await smSerie(url);
    if (s.aviso) return "";
    caps = s.chapters;
  } else {
    caps = chapterList(await getHtmlDe(f, url));
  }
  if (!Array.isArray(caps) || !caps.length) return "";
  let mejor = NaN;
  for (let i = 0; i < caps.length; i++) {
    const v = parseFloat((caps[i] && caps[i].num) || "");
    if (isFinite(v) && (isNaN(mejor) || v > mejor)) mejor = v;
  }
  return isFinite(mejor) ? String(mejor) : "";
}

// El propio trabajo. Headless y ciego: solo lo seguido (estantería +
// colecciones desde la 0.4.88), red barata, el mapa
// "vigia" del almacén y la campana. Nada de módulos ni pantallas: si el
// turno lo corta Kino (20 s), el siguiente turno retoma la rotación.
// ------------------------------------------------ v0.5.0 — WIDGET Y SALAS

// ---------- Puerta de protocolo «mangas» (llamada «populares») · v0.8.3 ----------
// SusejingIA (y cualquier plugin de la casa que la consuma) puede pedirle a
// MangaTrack sus mangas populares DE VERDAD: primero el riel «Populares»
// que el Inicio ya guardó (sin red, tal cual lo pinta el plugin, con la
// fuente activa de la persona), y si aún no hay riel (Inicio sin abrir),
// la lista de MangaDex por seguidores (español, contenido seguro). La
// sección 18+ queda fuera: sus rieles viven en claves propias que aquí
// no se leen. Sin inventar: si no hay nada, se devuelve vacío y quien
// llama decide su propio respaldo.
export async function proto_mangas_populares(arg) {
  await null;
  if (!await sjTgVivo()) throw sjTgPorton();
  const a = arg || {};
  const max = Math.max(3, Math.min(12, Math.floor(Number(a.max) || 6)));
  let items = [];
  let fuente = "";
  try {
    const r = getJsonCache("riel:railPop", null);
    if (r && Array.isArray(r.items) && r.items.length) {
      items = r.items;
      fuente = (fuentePorId(String(r.f || "")) || {}).nombre || "";
      log("puerta populares: riel del inicio (" + fuente + "): " + items.length);
    }
  } catch (e) { log("puerta populares: riel ilegible: " + ((e && e.message) || e)); }
  if (!items.length) {
    try {
      items = await mdCards(await mdJson(mdQuery("order[followedCount]=desc", 0, 20)), 20);
      fuente = "MangaDex";
      log("puerta populares: mangadex directo: " + items.length);
    } catch (e) { log("puerta populares: mangadex falló: " + ((e && e.message) || e)); }
  }
  const out = [];
  const vistos = {};
  for (let i = 0; i < items.length && out.length < max; i++) {
    const t = String(items[i] && items[i].title || "").trim();
    if (!t || vistos[t]) continue;
    vistos[t] = 1;
    out.push({ title: t, fuente: fuente, ref: items[i].url || undefined });
  }
  log("puerta populares: entregando " + out.length + " de " + fuente);
  return out;
}

// ---------- El widget del inicio de Kino (capability "homeWidget", 35) ----------
// Kino lo llama en segundo plano (20 s, sin "No responde"): cada 2 horas,
// al abrir la app y con el botón de refrescar. Hasta 6 series de la
// estantería, con el último capítulo que ya sabe el mapa "vigia" del
// trabajo de fondo. Sin red: todo del almacén; el toque de una serie abre
// su ficha en el plugin y el del título abre la pantalla.
export async function widget() {
  if (!await sjTgVivo()) return { title: SJTG_NOMBRE, items: [] };
  await null;
  try {
    const f = favs();
    const v = getJson("vigia", {});
    const items = [];
    for (let i = 0; i < f.length && items.length < 6; i++) {
      const it = f[i];
      if (!it || !it.url || !it.title) continue;
      const vi = v && v[it.url];
      const sub = vi && vi.num ? "Capítulo " + vi.num + " nuevo" : "En tu estantería";
      items.push({ title: String(it.title).slice(0, 60), subtitle: sub,
        image: it.poster || undefined, ref: it.url, kind: "series" });
    }
    return { title: "MangaTrack", items: items };
  } catch (e) {
    log("widget: " + ((e && e.message) || e));
    return { title: "MangaTrack", items: [] };
  }
}

// ------------------------------------------------ v0.8.22 — SECCIONES
// DEL INICIO DE KINO (apiVersion 44, Kino 1.2.0) ----------
// Kino 1.2.0 arregló su Inicio del teléfono por pestañas (Para ti,
// Películas, Series, Anime, MANGA, Doramas, Infantil) y dejó que los
// plugins aportaran PIEZAS propias: filas y portadas que la persona
// agrega en el editor del Inicio, bajo el nombre de MangaTrack (nada
// se instala solo). Van por enhancements["44"] con la capability
// "homeSections": un Kino anterior ignora el bloque entero y el
// plugin sigue siendo apiVersion 35 de base (la regla de la casa:
// los Kinos viejos de la gente siguen actualizando).
//
// SEIS PIEZAS, todas con toques que son puro «go» (nunca despiertan
// al plugin: la receta de la guía):
// · «sigue» (tabs manga + Para ti): «Seguir leyendo», el historial
//   propio ordenado por lo último tocado, con su «Cap. N». SIN red:
//   puro almacén. Las series de las casas 18+ quedan fuera (la regla
//   de las secciones de Kino aplica a plugins +18 enteros; siendo
//   honestos, el Inicio del teléfono se queda con el lado SFW).
// · «populares» (manga + Para ti): primero el riel «Populares» que
//   guardó el Inicio del plugin (la fuente ACTIVA de la persona,
//   decorada para las casas con muro); si no hay, MangaDex por
//   seguidores en UNA llamada corta de 4,5 s (sin puente del
//   traductor: aquí hay 8 s de techo y si no sale, null honesto).
// · «novedades» (manga): el riel «Recientes» guardado o MangaDex por
//   último capítulo subido (la misma llamada corta).
// · «portada» (kind cover, manga): LA PORTADA de la pestaña: si hay
//   historial, «Sigue leyendo» con la última serie tocada; si no, lo
//   más popular del riel (elegido por el día, para que gire). Con el
//   dibujo del apiVersion 44 lleva un degradado cálido suave (Kino
//   elige si el texto va en negro o blanco encima).
//
// REGLAS DE LA CASA RESPETADAS: nulo cuando no hay nada (la pieza no
// está y Kino vuelve a preguntar en una hora), ttlMinutes honestos
// (30 min el historial, 3 h las listas, 4 h la portada), 10 tarjetas
// (muy por debajo de los topes del contrato: 150 nodos, 24 imágenes,
// 200 KB de respuesta, 8 s), sin homeSectionEvent (ningún toque llama
// al plugin) y sjTgOk() SIN bóveda: en estas llamadas kino.vault
// rechaza con permission_denied, así que si la verificación venció
// la pieza simplemente no está hasta que la persona vuelva a abrir
// MangaTrack (honesto, igual que el resto del plugin).
var HS_RE_18 = /^\/(th|zt|nn|hn|ex)(\/|$)/;

function hsEs18(url) { return HS_RE_18.test(String(url || "")); }

// v0.9.3 — LA FIRMA DE LA CASA: TODAS las tarjetas de las piezas son
// verticales y del MISMO TAMAÑO (marco de 120, como pidió la persona:
// las portadas mandan), y cada una lleva la firma de dos tonos: el
// marco teñido con el contenedor primario del tema (background
// primaryContainer, el rol que apiVersion 14 ya dibuja — los hex del
// dibujo 44 quedan fuera porque la base sigue en 35) y, a sangre al
// pie, la BANDA del título en surfaceVariant (el tono neutro del tema:
// el contraste sutil que viste las piezas de muestra de Kino) con el
// título h5 en negrita. La insignia de la esquina cuenta de qué pieza
// se trata («Cap. N» en Sigue, «NUEVO» en Novedades) y, cuando va
// numerada (Populares), el número ENORME pintado SOBRE la portada en
// el color primario, como el Top 10 del Inicio del plugin. El toque
// sigue siendo un go a la ficha (route detail): Kino la abre sin
// despertarnos. (La tipografía propia de la casa, Bangers, viste los
// encabezados de la pantalla del plugin; en las piezas del Inicio el
// kit sentencia que un texto con fuente se tira: ahí manda el estilo
// del sistema, como en toda pieza.)
function hsTarjeta(it, idx, numero, marca) {
  const url = String((it && it.url) || "");
  const titulo = String((it && it.title) || "").trim();
  if (!url || !titulo || hsEs18(url)) return null;
  const img = { type: "Image", url: String(it.poster || ""), aspect: "2:3",
    fit: "cover", focus: "top", radius: "medium", alt: titulo, altEn: titulo,
    fallback: { type: "Icon", name: "list", color: "muted" } };
  const hdrs = imgHeadersDeUrl(url);
  if (hdrs) img.headers = hdrs;
  // El número de Populares: pintado sobre la portada, abajo a la
  // izquierda (positioned, Task 17), como el Top 10 del Inicio.
  const tapa = numero
    ? { type: "Stack", children: [img,
        { type: "Text", text: String(numero), textEn: String(numero),
          style: "hero", bold: true, color: "primary",
          positioned: { left: 6, bottom: 6 } }] }
    : img;
  const card = { type: "Card", flush: true, borderRadius: "large",
    onTap: { go: { screen: { route: "detail", args: { url: url } } } },
    background: "primaryContainer",
    children: [
      { type: "Column", width: 120, padding: { x: 4, top: 4 }, children: [tapa] },
      { type: "Column", width: 120, background: "surfaceVariant",
        padding: { x: 8, top: 4, bottom: 8 },
        children: [{ type: "Text", text: titulo.slice(0, 60), textEn: titulo.slice(0, 60),
          style: "h5", bold: true, maxLines: 2 }] },
    ] };
  // v0.9.4 — LA REDACCIÓN: cuando la tarjeta trae SINOPSIS (MangaDex
  // la publica), la banda la estrena bajo el título en tono apagado,
  // como las tarjetas «De un tirón» de las muestras de Kino. Las
  // numeradas (el Top 10) se quedan limpias: el número manda.
  const sino = !numero ? String((it && it.desc) || "").replace(/\s+/g, " ").trim().slice(0, 120) : "";
  if (sino) {
    card.children[1].children.push({ type: "Text", text: sino, textEn: sino,
      style: "caption", color: "muted", maxLines: 2 });
  }
  // La insignia de la esquina: la marca de la pieza (Cap. N / NUEVO) o
  // lo que traiga el riel.
  const label = String(marca || (it && it.label) || "").slice(0, 12);
  if (label) card.badge = { text: label, textEn: label };
  return card;
}

// v0.9.3 — la tarjeta de FILA se RETIRÓ (la persona prefirió las
// portadas grandes y uniformes del estilo de casa).

// El riel horizontal: el margen de 16 va DENTRO de lo que se
// desplaza (la fila nace donde el título de Kino y se sale por el
// borde del teléfono — la receta de la guía).
function hsRielDe(items, tipo) {
  const cards = [];
  const vistos = {};
  for (let i = 0; i < items.length && cards.length < 10; i++) {
    const u = String((items[i] && items[i].url) || "");
    if (!u || vistos[u]) continue;
    const c = hsTarjeta(items[i], cards.length,
      tipo === "numero" ? cards.length + 1 : 0,
      tipo === "nuevo" ? "NUEVO" : "");
    if (!c) continue;
    vistos[u] = 1;
    cards.push(c);
  }
  if (!cards.length) return null;
  return { type: "SingleChildScrollView", direction: "horizontal",
    children: [{ type: "Row", padding: { x: 16 }, gap: 12,
      crossAxisAlignment: "start", children: cards }] };
}

// El historial de la persona (la misma vista del riel «Seguir
// leyendo» del Inicio del plugin), sin las casas 18+.
function hsHistItems() {
  const hh = hist();
  const items = [];
  for (const k of Object.keys(hh)) {
    const h = hh[k] || {};
    if (!h.title || hsEs18(k)) continue;
    items.push({ url: k, title: String(h.title), poster: String(h.poster || ""),
      label: String(h.num || "") !== "" ? "Cap. " + h.num : "", ts: Number(h.ts) || 0 });
  }
  items.sort((a, b) => b.ts - a.ts);
  return items;
}

// MangaDex corto para las secciones: UNA llamada directa de 4,5 s,
// sin el puente del traductor (el techo de homeSection son 8 s y un
// fallo es null honesto, no un cuelgue).
async function hsMd(extra) {
  try {
    const r = await kino.fetch(MD_API + mdQuery(extra, 0, 12),
      { headers: { Accept: "application/json" }, timeoutMs: 4500 });
    if (!r.ok) return [];
    return mdCards(await r.json(), 12);
  } catch (e) {
    log("homeSection mangadex: " + ((e && e.message) || e));
    return [];
  }
}

// Un riel guardado por el Inicio del plugin, con las portadas de las
// casas con muro cambiadas por sus copias locales (decoraMuros).
function hsRielGuardado(clave) {
  const r = getJsonCache(clave, null);
  if (!r || !Array.isArray(r.items) || !r.items.length) return null;
  let items = r.items.slice();
  const fId = String(r.f || "");
  if (fId === "manhwaweb" || fId === "mangasin") {
    try { decoraMurosReset(); items = decoraMuros(items); } catch (e) {}
  }
  return items;
}

function hsSigue() {
  const items = hsHistItems().slice(0, 10);
  if (!items.length) return null;
  const root = hsRielDe(items, "poster");
  return root ? { ttlMinutes: 30, root: root } : null;
}

async function hsPopulares() {
  let items = hsRielGuardado("riel:railPop");
  if (!items || !items.length) items = await hsMd("order[followedCount]=desc");
  if (!items || !items.length) return null;
  const root = hsRielDe(items, "numero");
  return root ? { ttlMinutes: 180, root: root } : null;
}

async function hsNovedades() {
  let items = hsRielGuardado("riel:railRec");
  if (!items || !items.length) items = await hsMd("order[latestUploadedChapter]=desc");
  if (!items || !items.length) return null;
  const root = hsRielDe(items, "nuevo");
  return root ? { ttlMinutes: 180, root: root } : null;
}

// v0.9.4 — LA REDACCIÓN: dos piezas nuevas para el Inicio, al estilo
// de las tarjetas de las muestras de Kino que pidió la persona:
// · «emision» («Recién actualizados», icono schedule): las series que
//   se mueven AHORA, cada tarjeta con su insignia de HORA («hace
//   40 min», «hace 3 h» — la hora la publica MangaDex) y, cuando la
//   hay, su sinopsis bajo el título: las tarjetas de periódico de las
//   muestras. Primero su riel guardado (riel:hsUpd, 6 h de frescura);
//   si no, MangaDex por último capítulo subido en la llamada corta.
//   Sin nada que contar, null honesto.
// · «generos» («Por género», icono filter_list): la fila de géneros de
//   las muestras — tarjeta ancha con el NOMBRE DEL GÉNERO grande y una
//   imagen horizontal debajo, cada una teñida con un TONO DEL TEMA
//   (primaryContainer / surfaceVariant / secondary, la ronda): Kino
//   no deja colores inventados en las piezas (solo los roles del
//   tema), así que la fila alterna los tonos de la casa. Los géneros
//   son los de MangaDex (Acción, Romance, Fantasía, Terror, Comedia,
//   Deportes) y cada tarjeta lleva el FAVORITO del género (el más
//   seguido de la casa): su imagen y, al tocarla, su ficha — Kino no
//   deja abrir el catálogo del plugin desde el Inicio (el go.plugin
//   se descarta), así que el toque es un go a la ficha del favorito.
//   El mapa de géneros (riel:mdTags) y la fila armada (riel:hsGen)
//   viven en el almacén: la pieza pinta sin red el resto del día
//   (ttl 12 h) y sin nada, null honesto.
function hsHace(ts) {
  const d = Date.now() - (Number(ts) || 0);
  if (!(d > 0)) return "ahora";
  const min = Math.floor(d / 60000);
  if (min < 60) return "hace " + Math.max(1, min) + " min";
  const h = Math.floor(min / 60);
  if (h < 24) return "hace " + h + " h";
  const dias = Math.floor(h / 24);
  if (dias < 30) return "hace " + dias + (dias === 1 ? " día" : " días");
  const meses = Math.floor(dias / 30);
  if (meses < 12) return "hace " + meses + (meses === 1 ? " mes" : " meses");
  const anios = Math.floor(meses / 12);
  return "hace " + anios + (anios === 1 ? " año" : " años");
}

var HS_EMISION_MS = 6 * 3600 * 1000;

async function hsEmision() {
  const c = getJsonCache("riel:hsUpd", null);
  let items = (c && Array.isArray(c.items)) ? c.items.slice() : [];
  if (!items.length || !(c && c.t) || Date.now() - c.t > HS_EMISION_MS) {
    const frescos = await hsMd("order[latestUploadedChapter]=desc");
    if (frescos && frescos.length) {
      items = frescos;
      setJsonCache("riel:hsUpd", { t: Date.now(), items: frescos.slice(0, 12) });
    }
  }
  const cards = [];
  const vistos = {};
  for (let i = 0; i < items.length && cards.length < 10; i++) {
    const u = String((items[i] && items[i].url) || "");
    if (!u || vistos[u]) continue;
    // La insignia es la HORA cuando la hay; sin hora (un riel viejo),
    // lo que traiga la tarjeta o nada — nunca una hora inventada.
    const hora = (items[i] && Number(items[i].ts)) ? hsHace(items[i].ts) : "";
    const cd = hsTarjeta(items[i], cards.length, 0, hora);
    if (!cd) continue;
    vistos[u] = 1;
    cards.push(cd);
  }
  if (!cards.length) return null;
  const root = { type: "SingleChildScrollView", direction: "horizontal",
    children: [{ type: "Row", padding: { x: 16 }, gap: 12,
      crossAxisAlignment: "start", children: cards }] };
  return { ttlMinutes: 60, root: root };
}

var HS_GENEROS = [
  { es: "Acción", en: "Action" },
  { es: "Romance", en: "Romance" },
  { es: "Fantasía", en: "Fantasy" },
  { es: "Terror", en: "Horror" },
  { es: "Comedia", en: "Comedy" },
  { es: "Deportes", en: "Sports" }
];
var HS_GEN_ROLES = ["primaryContainer", "surfaceVariant", "secondary"];
var HS_GEN_MS = 12 * 3600 * 1000;

// El mapa nombre→id de los géneros de MangaDex (/manga/tag), a salvo
// en el almacén: ni siquiera la primera pieza del día gasta una
// llamada extra en él.
async function hsMdTags() {
  const c = getJsonCache("riel:mdTags", null);
  if (c && c.by) return c.by;
  let by = {};
  try {
    const r = await kino.fetch(MD_API + "/manga/tag",
      { headers: { Accept: "application/json" }, timeoutMs: 4500 });
    if (r.ok) {
      const j = await r.json();
      const arr = (j && j.data) || [];
      for (let i = 0; i < arr.length; i++) {
        const t = arr[i];
        if (t && t.id && t.attributes && t.attributes.name && t.attributes.name.en)
          by[String(t.attributes.name.en)] = String(t.id);
      }
      setJsonCache("riel:mdTags", { by: by });
    }
  } catch (e) { log("homeSection tags: " + ((e && e.message) || e)); }
  return by;
}

async function hsMdGenero(tagId) {
  try {
    const r = await kino.fetch(
      MD_API + mdQuery("includedTags[]=" + tagId + "&includedTagsMode=AND&order[followedCount]=desc", 0, 6),
      { headers: { Accept: "application/json" }, timeoutMs: 4500 });
    if (!r.ok) return null;
    return mdCards(await r.json(), 6);
  } catch (e) { return null; }
}

async function hsGeneros() {
  let cards = [];
  const c = getJsonCache("riel:hsGen", null);
  if (c && Array.isArray(c.cards) && c.cards.length && c.t && Date.now() - c.t <= HS_GEN_MS) {
    cards = c.cards.slice(0, 6);
  } else {
    const by = await hsMdTags();
    const res = await Promise.all(HS_GENEROS.map(async function (g) {
      const id = by[g.en];
      if (!id) return null;
      const items = await hsMdGenero(id);
      if (!items || !items.length) return null;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        if (it && it.url && it.title && it.poster && !hsEs18(it.url)) {
          return { genero: g.es, generoEn: g.en, url: String(it.url),
            title: String(it.title), poster: String(it.poster) };
        }
      }
      return null;
    }));
    cards = res.filter(Boolean).slice(0, 6);
    if (cards.length) setJsonCache("riel:hsGen", { t: Date.now(), cards: cards });
    else if (c && Array.isArray(c.cards) && c.cards.length) cards = c.cards.slice(0, 6);
  }
  if (!cards.length) return null;
  const hijos = [];
  for (let i = 0; i < cards.length; i++) {
    const g = cards[i];
    const img = { type: "Image", url: g.poster, aspect: "16:9",
      fit: "cover", focus: "top", radius: "medium",
      alt: g.title, altEn: g.title,
      fallback: { type: "Icon", name: "list", color: "muted" } };
    const hdrs = imgHeadersDeUrl(g.url);
    if (hdrs) img.headers = hdrs;
    hijos.push({ type: "Card", flush: true, borderRadius: "large",
      background: HS_GEN_ROLES[i % HS_GEN_ROLES.length],
      onTap: { go: { screen: { route: "detail", args: { url: g.url } } } },
      children: [{ type: "Column", width: 160, padding: { x: 12, top: 8, bottom: 12 },
        gap: 8, children: [
          { type: "Text", text: g.genero, textEn: g.generoEn, style: "h4", bold: true, maxLines: 1 },
          img,
          { type: "Text", text: g.title.slice(0, 40), textEn: g.title.slice(0, 40),
            style: "caption", color: "muted", maxLines: 1 },
        ] }] });
  }
  const root = { type: "SingleChildScrollView", direction: "horizontal",
    children: [{ type: "Row", padding: { x: 16 }, gap: 12,
      crossAxisAlignment: "start", children: hijos }] };
  return { ttlMinutes: 720, root: root };
}

// La portada de la pestaña Manga: la última serie tocada («Sigue
// leyendo») o, sin historial, lo más popular del riel (gira por día
// para no clavar siempre la misma). Degradado cálido del dibujo 44.
function hsPortada() {
  const propios = hsHistItems();
  let it = null;
  let modo = "";
  if (propios.length) { it = propios[0]; modo = "sigue"; }
  else {
    const items = (hsRielGuardado("riel:railPop") || [])
      .filter(function (x) { return x && x.url && x.title && !hsEs18(x.url); });
    if (items.length) {
      it = items[Math.floor(Date.now() / 86400000) % items.length];
      modo = "popular";
    }
  }
  if (!it) return null;
  // v0.9.0 «LA GALERÍA» — LA PORTADA DE CINE: la portada de la serie a
  // 16:9 arriba y, debajo, su BANDA de ficha sobre el mat teñido
  // (primaryContainer): la etiqueta en el color primario, el título h3
  // y el subtítulo muted — como las tarjetas elegantes del resto del
  // Inicio de Kino. El toque de toda la tarjeta sigue abriendo la
  // ficha (go detail, sin despertar al plugin).
  const img = { type: "Image", url: String(it.poster || ""), aspect: "16:9",
    fit: "cover", focus: "top",
    alt: String(it.title), altEn: String(it.title),
    fallback: { type: "Icon", name: "list", color: "muted" } };
  const hdrs = imgHeadersDeUrl(it.url);
  if (hdrs) img.headers = hdrs;
  const etiqueta = modo === "sigue"
    ? { text: "Sigue leyendo", textEn: "Keep reading" }
    : { text: "Lo más popular ahora", textEn: "Popular right now" };
  const sub = modo === "sigue"
    ? (it.label ? it.label + " · " : "") + "Toca para seguir donde quedaste"
    : "Toca para ver la serie";
  const subEn = modo === "sigue"
    ? (it.label ? it.label + " · " : "") + "Tap to pick up where you left off"
    : "Tap to open the series";
  const root = { type: "Card", flush: true, borderRadius: "large",
    background: "primaryContainer",
    onTap: { go: { screen: { route: "detail", args: { url: String(it.url) } } } },
    children: [img, { type: "Column", gap: 4, padding: { x: 12, top: 8, bottom: 12 },
      children: [
        { type: "Text", text: etiqueta.text, textEn: etiqueta.textEn,
          style: "caption", bold: true, color: "primary" },
        { type: "Text", text: String(it.title).slice(0, 80), textEn: String(it.title).slice(0, 80),
          style: "h3", bold: true, maxLines: 2 },
        { type: "Text", text: sub, textEn: subEn, style: "caption", color: "muted", maxLines: 1 },
      ] }] };
  return { ttlMinutes: 240, root: root };
}

export async function homeSection(ctx) {
  await null;
  const c = (ctx && typeof ctx === "object") ? ctx : {};
  const id = String(c.id || "");
  try {
    // Sin verificación viva la pieza no está (aquí no hay bóveda:
    // kino.vault rechaza en estas llamadas). Al reabrir MangaTrack
    // la verificación se refresca y las piezas vuelven.
    if (!sjTgOk()) return null;
    if (id === "sigue") return hsSigue();
    if (id === "populares") return await hsPopulares();
    if (id === "novedades") return await hsNovedades();
    if (id === "emision") return await hsEmision();
    if (id === "generos") return await hsGeneros();
    if (id === "portada") return hsPortada();
  } catch (e) {
    log("homeSection " + id + ": " + ((e && e.message) || e));
  }
  return null;
}

// ---------- v0.5.2 — resolve y search: la llave del widget ----------
// El selector de widget del launcher solo ofrece plugins que declaran
// homeWidget en capabilities BASE (las otorgadas por enhancements no
// cuentan: probado en el teléfono con la 0.5.1). Y homeWidget en base
// exige apiVersion 35 y quita la exención «standalone» del conjunto:
// un plugin de solo pantalla necesita ahora resolve y search de
// verdad. resolve NO inventa video: falla not_found con un aviso
// amable (la escuela de los catalogOnly para Kinos viejos). search
// usa el buscador de la fuente activa (el mismo de la pantalla):
// una consulta, un pedido, muy dentro del presupuesto de 15 s.

function idDeRef(ref) {
  const s = String(ref || "");
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return "m" + h.toString(36);
}

export async function search(q) {
  await null;
  if (!await sjTgVivo()) throw sjTgPorton();
  try {
    const query = (q && typeof q === "object") ? q : { q: String(q || "") };
    const texto = String(query.q || "").trim();
    if (!texto) return [];
    const caras = await buscarEnFuente(fuenteActiva(), texto);
    const items = [];
    for (let i = 0; i < caras.length && items.length < 20; i++) {
      const c = caras[i];
      if (!c || !c.url || !c.title) continue;
      // v0.8.8 — el monitor reportaba INVALID_OUTPUT en search: el
      // contrato exige poster http/https de ≤2048 y ref de ≤4096; un
      // poster relativo o un ref kilométrico tumbaba la respuesta.
      // Cada ítem se sanéa; el poster malo se omite (la ficha vive).
      const ref = String(c.url);
      if (ref.length > 4096) continue;
      const poster = String(c.poster || "");
      items.push({
        id: idDeRef(ref),
        ref: ref,
        title: String(c.title).slice(0, 200),
        kind: "series",
        poster: (/^https?:\/\/[^\s]+$/i.test(poster) && poster.length <= 2048) ? poster : undefined,
        open: { screen: { route: "detail", args: { url: ref } } },
      });
    }
    return items;
  } catch (e) {
    log("search: " + ((e && e.message) || e));
    return [];
  }
}

export async function episodes(ref) {
  await null;
  if (!await sjTgVivo()) throw sjTgPorton();
  try {
    const url = (ref && typeof ref === "object") ? String(ref.url || ref.ref || "") : String(ref || "");
    // v0.8.8 — el monitor reportaba INVALID_OUTPUT aquí: kino.error
    // DEVUELVE el error (no lo lanza); sin throw la función seguía de
    // largo y contestaba un episodes vacío. Ahora se lanza de verdad.
    if (!url) throw kino.error("not_found", "episodes: sin ref");
    const r = await cargarSerie(url, false);
    if (r && r.toast) throw kino.error("not_found", r.toast);
    const d = (r && r.state && r.state.detail) ? r.state.detail : null;
    let caps = d && Array.isArray(d.chapters) ? d.chapters : [];
    if (!caps.length) {
      const guardados = getJsonCache("caps:" + url, null);
      if (Array.isArray(guardados) && guardados.length) caps = guardados;
    }
    if (!caps.length) throw kino.error("not_found", "Sin capítulos todavía.");
    const eps = [];
    const usados = Object.create(null);
    for (let i = 0; i < caps.length && eps.length < 600; i++) {
      const c = caps[i];
      if (!c || !c.url) continue;
      let num = parseInt(String(c.num != null ? c.num : (i + 1)), 10);
      if (!(num >= 1 && num <= 99999) || usados[num]) {
        num = i + 1;
        while (usados[num]) num++;
      }
      usados[num] = true;
      eps.push({ number: num, ref: c.url, title: "Cap. " + num });
    }
    if (!eps.length) throw kino.error("not_found", "Sin capítulos todavía.");
    log("episodes: " + eps.length + " capítulos");
    return { episodes: eps };
  } catch (e) {
    // v0.8.8 — segunda mitad del INVALID_OUTPUT: este catch se tragaba
    // TODO (incluidos los kino.error lanzados arriba) y la función
    // devolvía undefined. Ahora re-lanza: el error de verdad, siempre.
    throw (e && e.code) ? e : kino.error("network", "episodes: " + ((e && e.message) || e));
  }
}

export async function resolve() {
  await null;
  if (!await sjTgVivo()) throw sjTgPorton();
  throw kino.error("not_found",
    "MangaTrack lee mangas en su propia pantalla: ábrelo y busca tu serie ahí. No reproduce video.");
}

// ---------- Salas de lectura (capability "room", apiVersion 14) ----------
// La sala vive en el teléfono del anfitrión (túnel propio de Kino, sin
// servidor). Reglas del contrato respetadas al pie: open y join SOLO
// desde el toque de la persona (screenEvent); send/inbox/members desde
// una pantalla abierta, ticks incluidos; nunca en segundo plano. El
// anfitrión manda a todos o a uno; un invitado escribe al anfitrión o a
// todos a través de él. El chat sondea la buzonada cada 3 s con un
// temporizador de pantalla y dibuja con ListView + stickToBottom.
function salasSoportadas() {
  return typeof kino.room === "object" && !!kino.room;
}
function salasNombreGuardado() {
  return String(getJson("salasNombre", "") || "").trim().slice(0, 24) || "Lector";
}
function salaMsjNodo(m, i) {
  if (m && m.sys) {
    return { type: "Text", key: "msjS" + i, text: String(m.tx || ""), textEn: String(m.tx || ""),
      style: "caption", color: "muted", padding: 8 };
  }
  return { type: "Card", key: "msj" + i, flush: true, margin: 4, children: [
    { type: "Column", crossAxisAlignment: m && m.mia ? "end" : "start", children: [
      { type: "Text", key: "msjD" + i, text: String((m && m.de) || "?"), textEn: String((m && m.de) || "?"),
        style: "caption", color: "muted" },
      { type: "Text", key: "msjT" + i, text: String((m && m.tx) || ""), textEn: String((m && m.tx) || "") },
    ] }] };
}
function salaTree(state) {
  const sala = state.sala || {};
  const msj = Array.isArray(state.msj) ? state.msj : [];
  const items = [{ type: "Card", key: "salaInfo", flush: true, margin: 8, children: [
    { type: "Column", children: [
      { type: "Text", key: "salaCode", text: "Código: " + String(sala.code || "-"),
        textEn: "Code: " + String(sala.code || "-"), style: "h4" },
      { type: "Text", key: "salaWords",
        text: "Palabras: " + String(sala.words || "-")
          + (sala.role === "host" ? " · tu teléfono es la casa de la sala" : ""),
        textEn: "Words: " + String(sala.words || "-"), style: "caption", color: "muted" },
      { type: "TextButton", key: "salaSalirBtn", icon: sala.role === "host" ? "close" : "arrow_back",
        labelText: sala.role === "host" ? "Cerrar sala (se cierra para todos)" : "Salir de la sala",
        labelTextEn: sala.role === "host" ? "Close room (closes for everyone)" : "Leave room",
        onPressed: { event: "salaSalir" } },
    ] }] }];
  for (let i = 0; i < msj.length; i++) items.push(salaMsjNodo(msj[i], i));
  return { type: "Scaffold", key: "salaRoot", layout: "fill",
    every: [{ ms: 3000, event: "salaTick" }],
    appBar: { type: "AppBar", key: "barSala", title: "Sala de lectura",
      leading: { type: "IconButton", key: "backSala", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } } },
    body: { type: "Column", key: "salaCol", children: [
      { type: "ListView", key: "salaChat", flex: 1, stickToBottom: true, items: items },
      { type: "Form", key: "salaForm", onSubmitted: "salaEnviar", padding: 8, children: [
        { type: "Row", gap: 8, crossAxisAlignment: "center", children: [
          { type: "TextField", key: "chatTxt", flex: 1, value: String(state.chatTxt || ""),
            labelText: "Mensaje", labelTextEn: "Message",
            hintText: "Escribe algo…", hintEn: "Say something…", maxLength: 300,
            onChanged: "salaTxt" },
          { type: "ElevatedButton", key: "salaSend", icon: "send", submit: true,
            labelText: "Enviar", labelTextEn: "Send" },
        ] }] },
    ] } };
}
async function salasTree(state) {
  const hijos = [];
  if (!salasSoportadas()) {
    hijos.push({ type: "Text", key: "salasNo",
      text: "Tu Kino todavía no tiene salas: hace falta una versión reciente de la app.",
      textEn: "Your Kino does not have rooms yet: it needs a recent app version.", padding: 16 });
  } else {
    let est = null;
    try { est = await kino.room.state(); } catch (e) { est = null; }
    const hosteada = est && est.hosted;
    const unida = est && Array.isArray(est.joined) && est.joined.length ? est.joined[0] : null;
    if (hosteada || unida) {
      const code = hosteada ? hosteada.code : (unida && unida.code) || "";
      const words = hosteada ? hosteada.words : (unida && unida.words) || "";
      hijos.push({ type: "Card", key: "salasActiva", flush: true, margin: 8, children: [
        { type: "Column", children: [
          { type: "Text", key: "salasActT", text: hosteada ? "Tu sala está abierta" : "Estás en una sala",
            textEn: hosteada ? "Your room is open" : "You are in a room", style: "h4" },
          { type: "Text", key: "salasActC", text: "Código: " + code + " · Palabras: " + words,
            textEn: "Code: " + code + " · Words: " + words, style: "caption", color: "muted" },
          { type: "ElevatedButton", key: "salaAbrir", icon: "send",
            labelText: "Abrir el chat", labelTextEn: "Open the chat", onPressed: { event: "salaAbrirChat" } },
        ] }] });
      hijos.push({ type: "TextButton", key: "salasSalir2", icon: "close",
        labelText: hosteada ? "Cerrar sala" : "Salir de la sala",
        labelTextEn: hosteada ? "Close room" : "Leave room", onPressed: { event: "salaSalir" } });
    } else {
      hijos.push({ type: "Card", key: "salasCrear", flush: true, margin: 8, onTap: { event: "salaCrear" },
        children: [{ type: "Row", padding: 16, gap: 12, children: [
          { type: "Icon", name: "send", color: "muted" },
          { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
            { type: "Text", text: "Abrir una sala", textEn: "Open a room", style: "h4" },
            { type: "Text",
              text: "Tu teléfono hace de casa: comparte el código y hasta 8 personas conversan mientras leen. Dura 2 horas o hasta que cierres Kino.",
              textEn: "Your phone hosts it: share the code and up to 8 people chat while reading. It lasts 2 hours or until Kino closes.",
              style: "caption", color: "muted" },
          ] }] }] });
      hijos.push({ type: "Form", key: "salasUnirse", onSubmitted: "salaUnirse", gap: 8, padding: 16, children: [
        { type: "Text", text: "Entrar a una sala", textEn: "Join a room", style: "h4" },
        { type: "TextField", key: "jCode", labelText: "Código", labelTextEn: "Code",
          hintText: "4 a 12 dígitos", hintEn: "4 to 12 digits" },
        { type: "TextField", key: "jWords", labelText: "Palabras", labelTextEn: "Words",
          hintText: "Las palabras que te compartieron", hintEn: "The words you were given" },
        { type: "TextField", key: "jName", labelText: "Tu nombre", labelTextEn: "Your name",
          value: salasNombreGuardado() },
        { type: "ElevatedButton", icon: "check", submit: true, labelText: "Entrar", labelTextEn: "Join" },
      ] });
      hijos.push({ type: "Text", key: "salasNota",
        text: "Las salas no pasan por ningún servidor: Kino las cifra y las aloja en el teléfono del anfitrión. Nadie entra sin el código.",
        textEn: "Rooms touch no server: Kino encrypts them and hosts them on the host's phone. Nobody enters without the code.",
        style: "caption", color: "muted", padding: 16 });
    }
  }
  return { type: "Scaffold", key: "salasRoot",
    appBar: { type: "AppBar", key: "barSalas", title: "Salas de lectura",
      leading: { type: "IconButton", key: "backSalas", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } } },
    body: { type: "SingleChildScrollView", key: "salasBody", children: [
      { type: "Column", children: hijos }] } };
}

export async function job(ctx) {
  await null;  if (!sjTgOk()) return;

  const manual = !!(ctx && ctx.reason === "manual");
  // La campana no existe en Kinos viejos: sin ella el turno solo siembra.
  if (typeof kino.notifications !== "object" || !kino.notifications) {
    log("vigía: este Kino no tiene campana, no aviso");
  }
  // El interruptor (enabledBy del manifiesto): apagado no hace NADA.
  // El toggle llega como boolean (o "false" por si acaso).
  if (kino.config.get("vigiaOn") === false || kino.config.get("vigiaOn") === "false") {
    log("vigía: apagado en Ajustes");
    return { omitido: true };
  }
  const fs = sigoPool();
  if (!fs.length) return { revisadas: 0 };
  // El mapa del vigía: url → { num, ts, nom }. Podas: series que ya no
  // están en lo seguido (estantería + colecciones) y tope 100.
  let v = getJson("vigia", {});
  if (!v || typeof v !== "object") v = {};
  const vivas = {};
  for (let i = 0; i < fs.length; i++) vivas[fs[i].url] = 1;
  for (const k in v) { if (!vivas[k]) delete v[k]; }
  // v0.4.117 — el turno se adapta a la biblioteca GRANDE y al presupuesto
  // real del contrato (10 consultas por turno): primero las que el vigía
  // nunca vio (los favoritos nuevos entran solos, hoy y siempre), luego
  // las de revisión más vieja (rotación natural: la más vieja vuelve
  // primera); cada fuente cuesta lo suyo (las de XHR con respaldo y la
  // galleta de Mangas.in cuestan más) y el lote se corta al agotar 8
  // consultas de presupuesto o 12 s de reloj (el corte de Kino son 20 s
  // y 10 consultas: jamás lo cruzamos, «hizo más de 10 consultas» se
  // acabó). Cientos de favoritos se cubren por turnos, sin prisa.
  // v0.4.118 — dos curas del mundo real: (1) LectorXd reintenta su 403
  // hasta 3 veces por serie, así que su costo real es 3, no 1; (2) si un
  // error trae el corte de Kino («at most 10 requests»), el turno SE
  // CORTA de inmediato: seguir corriendo solo inunda el log de
  // llamadas rechazadas. Y las fuentes que fallan 3 veces seguidas
  // (LectorXd con Cloudflare puesto en los jobs) descansan 12 horas:
  // no quemamos el presupuesto en un sitio que no va a responder.
  const COSTO = { mangadex: 2, inmanga: 2, mangaoni: 2, mangasin: 3, manhwaweb: 2, mangaball: 2, shademanga: 2, lectorxd: 3 };
  const PRESUPUESTO = 8;
  let caidas = getJson("vigiaCaidas", {});
  if (!caidas || typeof caidas !== "object") caidas = {};
  for (const k in caidas) { if (!caidas[k] || ((caidas[k].hasta || 0) > 0 && caidas[k].hasta <= Date.now())) delete caidas[k]; }
  const descanso = [];
  const t0 = Date.now();
  const candos = fs.slice().sort((a, b) => {
    const va = v[a.url], vb = v[b.url];
    if (!va && vb) return -1;
    if (va && !vb) return 1;
    if (!va && !vb) return 0;
    return (va.ts || 0) - (vb.ts || 0);
  });
  let revisadas = 0, avisos = 0, fallos = 0, gasto = 0;
  for (let n = 0; n < candos.length; n++) {
    const f = candos[n];
    const url = f && f.url;
    if (!url) continue;
    const fnt0 = fuenteDeUrl(url) || {};
    const costo = COSTO[fnt0.id] || 1;
    if (gasto > 0 && gasto + costo > PRESUPUESTO) break;
    if (Date.now() - t0 > 12000) { log("vigía: turno corto por reloj"); break; }
    // Descanso por fuente caída: si esta fuente lleva 3 fallos seguidos,
    // se salta sin gastar ni una consulta hasta que expire su pausa.
    const caida = caidas[fnt0.id];
    if (caida && caida.hasta > Date.now()) {
      if (descanso.indexOf(fnt0.id) < 0) {
        descanso.push(fnt0.id);
        log("vigía: " + fnt0.id + " en descanso (falló 3 veces seguidas), lo salto hasta dentro de unas horas");
      }
      continue;
    }
    let ultimo = "";
    try {
      ultimo = await vigiaUnUrl(url);
      gasto += costo;
      delete caidas[fnt0.id];
    } catch (e) {
      gasto += costo;
      fallos++;
      const msg = String(e && (String(e.code || "") + " " + String(e.message || "")) || e);
      log("vigía: «" + String(f.title || url).slice(0, 40) + "» falló: " + msg);
      // El corte de Kino por presupuesto: terminar YA, el resto del turno
      // solo produciría llamadas rechazadas una tras otra.
      if (msg.indexOf("10 requests") >= 0 || msg.indexOf("scheduled job") >= 0) {
        log("vigía: Kino cortó el turno por consultas, paro aquí");
        break;
      }
      caidas[fnt0.id] = caidas[fnt0.id] || { n: 0, hasta: 0 };
      caidas[fnt0.id].n++;
      if (caidas[fnt0.id].n >= 3) {
        caidas[fnt0.id] = { n: 0, hasta: Date.now() + 12 * 3600 * 1000 };
        log("vigía: " + fnt0.id + " falló 3 veces seguidas, descanso de 12 horas");
      }
      continue;
    }
    if (!ultimo) continue;
    revisadas++;
    const prev = v[url];
    const subio = !!(prev && prev.num && parseFloat(ultimo) > parseFloat(prev.num) + 1e-9);
    // v0.4.87 — la fecha de la subida (nv) viaja en el mapa: la fila
    // «Lo que sigo» la usa para su insignia NUEVO (3 días de vida). En
    // los turnos sin subida se conserva la nv previa para que la
    // insignia no parpadee entre turnos.
    v[url] = { num: ultimo, ts: Date.now(), nom: String(f.title || (prev && prev.nom) || "").slice(0, 80) };
    if (subio) v[url].nv = Date.now();
    else if (prev && prev.nv) v[url].nv = prev.nv;
    if (subio && typeof kino.notifications === "object" && kino.notifications) {
      const fnt = fuenteDeUrl(url);
      try {
        await kino.notifications.post({
          id: vigiaId(url),
          title: ("Capítulo " + ultimo + " de «" + (v[url].nom || "tu serie") + "»").slice(0, 80),
          text: ("Nuevo en " + (fnt && fnt.nombre ? fnt.nombre : "MangaTrack") + ": toca para leerlo.").slice(0, 160),
          go: { screen: { route: "detail", args: { url: url } } }
        });
        avisos++;
        log("vigía: aviso, «" + v[url].nom + "» ahora va por el " + ultimo);
      } catch (e2) {
        log("vigía: la campana rechazó el aviso: " + ((e2 && e2.code) || e2));
      }
    } else if (!prev) {
      log("vigía: siembro «" + v[url].nom + "» (" + ultimo + ")");
    }
  }
  setJson("vigia", v);
  setJson("vigiaCaidas", caidas);
  log("vigía: turno " + (manual ? "manual" : "programado") + ": " + revisadas + " revisadas, " + avisos + " avisos" + (fallos ? ", " + fallos + " fallos" : ""));
  return { revisadas: revisadas, avisos: avisos, fallos: fallos };
}

// ------------------------------------------------- v0.4.87 — lo que sigo
// La primera fila del Inicio (petición de la persona): las series de la
// estantería de TODAS las fuentes en una sola tira. La estantería aporta
// título y portada; el mapa del vigía aporta el chip «Cap. N» (su num),
// el orden (su ts: primero las que el vigía vio moverse más reciente) y
// la insignia NUEVO (su nv, la fecha de la subida; 3 días de vida).
// Purita: nada de kino, para el banco.
function sigoItemsDe(fs, vMap, ahora) {
  fs = Array.isArray(fs) ? fs : [];
  vMap = (vMap && typeof vMap === "object") ? vMap : {};
  const vida = 259200000; // 3 días de NUEVO
  return fs.map(function (x) {
    const vv = vMap[x.url] || {};
    return { url: x.url, title: x.title || vv.nom || "", poster: x.poster || "",
      label: vv.num ? "Cap. " + vv.num : "",
      nuevo: !!(vv.nv && (ahora - vv.nv) < vida),
      org: x.org };
  }).filter((x) => x.title)
    .sort((a, b) => ((vMap[b.url] && vMap[b.url].ts) || 0) - ((vMap[a.url] && vMap[a.url].ts) || 0));
}

// v0.4.88 — TODO lo seguido: la estantería (favs) Y todas las
// colecciones (manuales del corazón y las cinco vivas de AniList),
// unidas sin repetidos (la estantería gana en título/portada), tope 100
// (el mismo del vigía). La fila «Lo que sigo» Y el vigía trabajan sobre
// este pool: así las series que viven en tus listas salen en la fila y
// reciben chip, NUEVO y aviso igual que las favoritas. Purita, para el
// banco.
function sigoPoolDe(fs, cs) {
  fs = Array.isArray(fs) ? fs : [];
  cs = (cs && typeof cs === "object") ? cs : {};
  const out = [];
  const visto = {};
  const mete = function (it, org) {
    if (!it || typeof it.url !== "string" || !it.url || visto[it.url]) return;
    out.push({ url: it.url, title: String(it.title || "").slice(0, 200),
      poster: (typeof it.poster === "string") ? it.poster.slice(0, 500) : "",
      org: org });
  };
  for (let i = 0; i < fs.length && out.length < 500; i++) mete(fs[i], "f");
  for (const nom in cs) {
    const c = cs[nom];
    const items = (c && c.items && typeof c.items === "object") ? c.items : {};
    for (const u in items) {
      if (out.length >= 500) break;
      mete(items[u], "c");
    }
    if (out.length >= 500) break;
  }
  return out;
}
function sigoPool() { return sigoPoolDe(favs(), cols()); }

// v0.4.90 — la ventanita de la fila REPARTE: en torno entre lo que viene
// de la estantería (org f) y lo que viene de las listas (org c), sobre la
// lista ya ordenada por el vigía (recientes primero dentro de cada grupo).
// Así favoritas y series de las listas se ven juntas desde el primer
// vistazo (antes la estantería iba toda primera y las listas no se veían
// en las 12 de la tira). Purita, para el banco.
function sigoMezcla(items, tope) {
  items = Array.isArray(items) ? items : [];
  const f = [], c = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (!it) continue;
    (it.org === "c" ? c : f).push(it);
  }
  const out = [];
  let gi = 0;
  while (out.length < tope && (f.length || c.length)) {
    const q = (gi % 2 === 0) ? f : c;
    if (q.length) out.push(q.shift());
    gi++;
  }
  return out;
}

// ------------------------------------------------- v0.4.49 — mis reseñas
// Comentarios propios por serie: lo que la persona opina de cada manga,
// en la página de la serie. Viven en el aparato, viajan a los
// vinculados (como favoritos e historial) y, con la sincronización de
// GitHub activada, quedan respaldados en la nube propia.
function resenas() { return getJson("resenas", {}); }
function resenaDe(url) { return resenas()[url] || null; }
function resenaGuardar(url, texto) {
  const r = resenas();
  const t = String(texto || "").trim();
  if (t) r[url] = { text: t.slice(0, 2000), ts: Date.now() };
  else delete r[url];
  if (!setJson("resenas", r)) return false;
  syncPushResenas();
  return true;
}
function syncPushResenas() {
  try { if (typeof kino.shared === "object" && kino.shared) kino.shared.set("resenas", resenas()); }
  catch (e) { log("sync reseñas: " + e); }
}
function syncPullResenas() {
  let sr = null;
  try { if (typeof kino.shared === "object" && kino.shared) sr = kino.shared.get("resenas"); }
  catch (e) { log("sync reseñas: " + e); }
  if (!sr || typeof sr !== "object") return;
  const local = resenas();
  let changed = false;
  const claves = Object.keys(sr).slice(0, 200);
  for (let i = 0; i < claves.length; i++) {
    const k = claves[i];
    const v = sr[k];
    if (!v || typeof v !== "object" || typeof v.text !== "string" || !fuenteDeUrl(k)) continue;
    const l = local[k];
    if (l && (l.ts || 0) >= (v.ts || 0)) continue;
    local[k] = { text: v.text.slice(0, 2000), ts: v.ts || 0 };
    changed = true;
  }
  if (changed) { setJson("resenas", local); syncPushResenas(); }
}

// ------------------------------------------------- v0.4.51 — la nube propia
// (v0.4.49 la creó sobre GitHub; v0.4.51 la muda a TELEGRAM, la idea
// original del usuario, con la receta del plugin de referencia
// Sync-Gram de Kino). Respaldo de favoritos y reseñas en el chat
// privado de la persona con SU PROPIO bot de Telegram (creado con
// @BotFather): sobrevive a las reinstalaciones del plugin (el espacio
// compartido de Kino viaja entre aparatos VINCULADOS, pero no
// devuelve lo perdido al reinstalar). La copia viaja como archivo
// mangatrack.json FIJADO en ese chat: para leerla no hace falta leer
// el historial (los bots no pueden) — getChat devuelve el mensaje
// fijado y getFile entrega el archivo. Al abrir el plugin se baja y
// se une lo que falte; al cambiar algo se sube la lista completa (la
// copia nueva se fija y la vieja se borra o desfija). HONESTO: el
// último aparato que sube manda — si dos aparatos cambian cosas a la
// vez sin abrirse entre medias, el cambio más nuevo puede taparse;
// «Sincronizar ahora» (baja y vuelve a subir) lo deja derecho. El
// token del bot jamás viaja en mensajes ni registros (tgLimpio lo
// tapa), y un mensaje que la persona fije por su cuenta nunca se lee
// ni se toca (se avisa honesto).
const TG_API = "https://api.telegram.org";
const TG_ARCHIVO = "mangatrack.json";
const TG_TOKEN_FORMA = /^(\d{5,15}):[A-Za-z0-9_-]{30,}$/;

function tgCfg() {
  const c = getJson("tgSync", null);
  return c && typeof c === "object" && c.token &&
    TG_TOKEN_FORMA.test(String(c.token)) ? c : null;
}
function tgActiva() {
  const c = tgCfg();
  return !!(c && c.on && c.chatId > 0);
}
// El token jamás en un texto (mensajes, toasts o el registro).
function tgLimpio(texto) {
  let s = String(texto == null ? "" : texto);
  const c = tgCfg();
  if (c) {
    s = s.split(c.token).join("…");
    const secreto = c.token.slice(c.token.indexOf(":") + 1);
    if (secreto.length >= 8) s = s.split(secreto).join("…");
  }
  return s.replace(/\d{5,15}:[A-Za-z0-9_-]{20,}/g, "…")
    .replace(/\/(file\/)?bot[^/\s)]*/g, "/$1bot…");
}
// Texto como bytes UTF-8 en «cadena binaria» (un carácter por byte),
// lo que btoa codifica (receta de Sync-Gram).
function utf8Binario(texto) {
  const bytes = new TextEncoder().encode(texto);
  let s = "";
  for (let i = 0; i < bytes.length; i++) s += String.fromCharCode(bytes[i]);
  return s;
}
// Una llamada a la Bot API: responde su result o lanza Error con la
// frase honesta (nunca el token).
async function tgApi(token, metodo, params, opciones) {
  const op = opciones || {};
  let r = null;
  try {
    r = await kino.fetch(TG_API + "/bot" + token + "/" + metodo, {
      method: "POST", redirect: "manual", cookies: false,
      headers: op.body ? op.headers : { "Content-Type": "application/json" },
      body: op.body || { json: params || {} }, timeoutMs: op.timeoutMs || 15000 });
  } catch (e) {
    throw new Error("No pude llegar a Telegram: revisa la conexión. (" + ((e && e.code) || "red") + ")");
  }
  let j = null;
  try { j = JSON.parse(await r.text()); } catch (e) { j = null; }
  if (!r.ok || !j || j.ok !== true) {
    const desc = j && j.description ? String(j.description) : "";
    if (r.status === 401 || r.status === 404) throw new Error("Telegram no reconoce el token del bot: cópialo otra vez de @BotFather.");
    if (r.status === 429) throw new Error("Telegram pide esperar un momento: prueba otra vez en un rato.");
    if (r.status === 409) throw new Error("Otro programa lee este bot (otro plugin o un webhook): usa un bot solo para MangaTrack.");
    if (r.status === 403) throw new Error("Tu bot está bloqueado o no lo has iniciado: ábrelo en Telegram y toca Iniciar.");
    throw new Error("Telegram respondió HTTP " + r.status + (desc ? " (" + desc.slice(0, 120) + ")" : "") + ".");
  }
  return j.result;
}
// El mensaje fijado del chat como copia nuestra, o null. Solo cuenta
// un archivo mangatrack.json que envió ESTE bot: lo que la persona fije
// por su cuenta (ajeno) nunca se lee ni se toca — solo se avisa.
async function tgFijado(token, chatId) {
  const info = await tgApi(token, "getChat", { chat_id: chatId });
  const m = info && info.pinned_message;
  if (!m) return { ajeno: false, copia: null };
  const botId = Number(String(token).split(":")[0]);
  const nuestro = m.document && m.document.file_id && m.document.file_name === TG_ARCHIVO
    && m.from && Number(m.from.id) === botId;
  if (!nuestro) return { ajeno: true, copia: null };
  return { ajeno: false, copia: { id: m.message_id, fileId: m.document.file_id } };
}
// Baja el respaldo y UNE lo que falte: favoritos sin repetir, reseñas
// e historial con la más reciente por serie, colecciones por nombre y
// serie (v0.4.52 — la copia lleva TODO). No borra nada local.
async function tgBajar() {
  const c = tgCfg();
  if (!c || !(c.chatId > 0)) throw new Error("Configura primero tu bot de Telegram (Sincronizar).");
  const f = await tgFijado(c.token, c.chatId);
  if (f.ajeno) {
    log("sync nube: hay un mensaje tuyo fijado encima de la copia — desfíjalo en el chat con tu bot");
    return { ajeno: true, favs: 0, resenas: 0 };
  }
  if (!f.copia) return { favs: 0, resenas: 0 };
  const file = await tgApi(c.token, "getFile", { file_id: f.copia.fileId });
  if (!file || !file.file_path) throw new Error("Telegram no entregó la copia guardada.");
  const ruta = String(file.file_path).split("/").map(encodeURIComponent).join("/");
  const r = await kino.fetch(TG_API + "/file/bot" + c.token + "/" + ruta,
    { method: "GET", redirect: "manual", cookies: false, timeoutMs: 30000 });
  if (!r.ok) throw new Error("Bajar la copia falló (HTTP " + r.status + ").");
  let remoto = {};
  try { remoto = JSON.parse(await r.text()) || {}; }
  catch (e) { log("sync nube: respaldo ilegible: " + ((e && e.message) || e)); return { favs: 0, resenas: 0 }; }
  const local = favs();
  const have = {};
  for (let i = 0; i < local.length; i++) have[local[i].url] = 1;
  const rf = Array.isArray(remoto.favs) ? remoto.favs : [];
  let nuevosF = 0;
  for (let i = 0; i < rf.length && i < 200; i++) {
    const f2 = rf[i];
    if (!favValido(f2) || have[f2.url]) continue;
    local.push({ url: f2.url, title: String(f2.title || "").slice(0, 200),
      poster: typeof f2.poster === "string" ? f2.poster.slice(0, 500) : "" });
    have[f2.url] = 1;
    nuevosF++;
  }
  if (local.length > 100) local.length = 100;
  setJson("favs", local);
  syncPushFavs();
  const rr = remoto.resenas && typeof remoto.resenas === "object" ? remoto.resenas : {};
  const lr = resenas();
  let nuevasR = 0;
  const rk = Object.keys(rr).slice(0, 200);
  for (let i = 0; i < rk.length; i++) {
    const k = rk[i];
    const v = rr[k];
    if (!v || typeof v !== "object" || typeof v.text !== "string" || !fuenteDeUrl(k)) continue;
    const l = lr[k];
    if (l && (l.ts || 0) >= (v.ts || 0)) continue;
    lr[k] = { text: v.text.slice(0, 2000), ts: v.ts || 0 };
    nuevasR++;
  }
  if (nuevasR) { setJson("resenas", lr); syncPushResenas(); }
  // v0.4.52 — las COLECCIONES también viajan en la copia: se unen por
  // nombre y, dentro de cada una, por serie — la copia más nueva de
  // cada serie gana y nunca se borra nada local.
  const rc = remoto.cols && typeof remoto.cols === "object" ? remoto.cols : {};
  const lc = cols();
  let nuevasC = 0;
  const nomsC = Object.keys(rc).slice(0, 50);
  for (let i = 0; i < nomsC.length; i++) {
    const nom = String(nomsC[i]).slice(0, 40);
    const rCol = rc[nomsC[i]];
    if (!nom || !rCol || typeof rCol !== "object" ||
        typeof rCol.items !== "object" || rCol.items === null) continue;
    const ks = Object.keys(rCol.items).slice(0, 200);
    if (!lc[nom]) {
      const items = {};
      for (let j = 0; j < ks.length; j++) {
        const it = rCol.items[ks[j]];
        if (!it || typeof it.url !== "string" || !fuenteDeUrl(it.url)) continue;
        items[it.url] = { url: it.url, title: String(it.title || "").slice(0, 200),
          poster: typeof it.poster === "string" ? it.poster.slice(0, 500) : "", ts: it.ts || 0 };
        nuevasC++;
      }
      if (Object.keys(items).length) lc[nom] = { ts: rCol.ts || 0, items: items };
    } else {
      let changed = false;
      lc[nom].items = lc[nom].items || {};
      for (let j = 0; j < ks.length; j++) {
        const it = rCol.items[ks[j]];
        if (!it || typeof it.url !== "string" || !fuenteDeUrl(it.url)) continue;
        const l = lc[nom].items[it.url];
        if (l && (l.ts || 0) >= (it.ts || 0)) continue;
        lc[nom].items[it.url] = { url: it.url, title: String(it.title || "").slice(0, 200),
          poster: typeof it.poster === "string" ? it.poster.slice(0, 500) : "", ts: it.ts || 0 };
        changed = true;
        nuevasC++;
      }
      if (changed) lc[nom].ts = Math.max(lc[nom].ts || 0, rCol.ts || 0);
    }
  }
  if (nuevasC) setJson("cols", lc);
  // v0.4.52 — el HISTORIAL también: por serie gana el avance más nuevo
  // (como las reseñas); las que solo existen aquí no se tocan, y el
  // tope de 100 series es el de siempre.
  const rh = remoto.hist && typeof remoto.hist === "object" ? remoto.hist : {};
  const lh = hist();
  let nuevasH = 0;
  const ksH = Object.keys(rh).slice(0, 200);
  for (let i = 0; i < ksH.length; i++) {
    const v = rh[ksH[i]];
    if (!v || typeof v !== "object" || typeof v.url !== "string" || !fuenteDeUrl(v.url)) continue;
    const l = lh[v.url];
    if (l && (l.ts || 0) >= (v.ts || 0)) continue;
    lh[v.url] = { url: v.url, num: typeof v.num === "string" ? v.num.slice(0, 12) : v.num,
      idx: v.idx || 0, ts: v.ts || 0,
      title: String(v.title || "").slice(0, 200),
      poster: typeof v.poster === "string" ? v.poster.slice(0, 500) : "" };
    nuevasH++;
  }
  if (nuevasH) {
    const todos = Object.keys(lh);
    if (todos.length > 100) {
      todos.sort((a, b) => (lh[b].ts || 0) - (lh[a].ts || 0));
      for (let i = 100; i < todos.length; i++) delete lh[todos[i]];
    }
    setJson("hist", lh);
    syncPushHist();
  }
  return { favs: nuevosF, resenas: nuevasR, cols: nuevasC, hist: nuevasH };
}
// Sube la lista completa como archivo fijado en el chat: la copia nueva
// se fija (sin sonido) y la de antes se borra (o al menos se desfija).
async function tgSubir() {
  const c = tgCfg();
  if (!c || !(c.chatId > 0)) throw new Error("Configura primero tu bot de Telegram (Sincronizar).");
  const antes = await tgFijado(c.token, c.chatId);
  if (antes.ajeno) log("sync nube: mensaje ajeno fijado — la copia nueva se fija encima");
  const datos = { v: 2, ts: Date.now(), favs: favs(), resenas: resenas(),
    cols: cols(), hist: hist() };
  // Cuerpo multipart armado a mano (receta de Sync-Gram): los campos de
  // texto y el archivo mangatrack.json con las reseñas tal cual; el
  // cuerpo entero viaja como base64 de sus bytes UTF-8.
  const borde = "MangaTrack" + String(Date.now() % 100000000) + "x";
  let cuerpo = "";
  cuerpo += "--" + borde + "\r\nContent-Disposition: form-data; name=\"chat_id\"\r\n\r\n" + c.chatId + "\r\n";
  cuerpo += "--" + borde + "\r\nContent-Disposition: form-data; name=\"disable_notification\"\r\n\r\ntrue\r\n";
  cuerpo += "--" + borde + "\r\nContent-Disposition: form-data; name=\"caption\"\r\n\r\nCopia de respaldo de MangaTrack. No la borres ni la desfijes.\r\n";
  cuerpo += "--" + borde + "\r\nContent-Disposition: form-data; name=\"document\"; filename=\"" + TG_ARCHIVO + "\"\r\nContent-Type: application/json\r\n\r\n";
  cuerpo += JSON.stringify(datos) + "\r\n--" + borde + "--\r\n";
  const enviado = await tgApi(c.token, "sendDocument", null, {
    headers: { "Content-Type": "multipart/form-data; boundary=" + borde },
    body: { base64: btoa(utf8Binario(cuerpo)) }, timeoutMs: 30000 });
  const id = enviado && enviado.message_id;
  if (!(id >= 0)) throw new Error("Telegram no confirmó la copia.");
  try {
    await tgApi(c.token, "pinChatMessage", { chat_id: c.chatId, message_id: id, disable_notification: true });
  } catch (e) { log("sync nube: no pude fijar la copia (" + tgLimpio((e && e.message) || e) + ")"); }
  if (antes.copia && antes.copia.id !== id) {
    try { await tgApi(c.token, "deleteMessage", { chat_id: c.chatId, message_id: antes.copia.id }); }
    catch (e) {
      try { await tgApi(c.token, "unpinChatMessage", { chat_id: c.chatId, message_id: antes.copia.id }); }
      catch (e2) { log("sync nube: la copia vieja quedó más abajo en el chat"); }
    }
  }
  // v0.4.53 — la hora de la última subida la anota la subida misma:
  // el freno del historial y la pantalla de «Sincronizar» la leen.
  setJson("tgTs", Date.now());
  return datos;
}
// Busca el chat privado de la persona entre los mensajes que le
// llegaron al bot (getUpdates): el último humano que le escribió. La
// lectura reconoce los mensajes (offset) para no volver a leerlos.
async function tgBuscarChat(token) {
  const params = { timeout: 0, limit: 100, allowed_updates: ["message"] };
  const offset = Number(getJson("tgOffset", 0)) || 0;
  if (offset) params.offset = offset;
  const ups = await tgApi(token, "getUpdates", params);
  const lista = Array.isArray(ups) ? ups : [];
  let hallado = null;
  let ultimo = 0;
  for (let i = 0; i < lista.length; i++) {
    const u = lista[i];
    if (u && Number.isSafeInteger(u.update_id) && u.update_id > ultimo) ultimo = u.update_id;
    const m = u && u.message;
    if (!m || !m.chat || m.chat.type !== "private" || !m.from || m.from.is_bot ||
        Number(m.from.id) !== Number(m.chat.id)) continue;
    const nombre = m.from.username ? "@" + m.from.username
      : String(m.from.first_name || "").slice(0, 40);
    hallado = { id: Number(m.chat.id), nombre: nombre || "tu cuenta" };
  }
  if (ultimo) setJson("tgOffset", ultimo + 1);
  return hallado;
}

// Capítulos de una serie: enlaces /leer/<id>/<slug>/<número>/
function chapterList(html) {
  const map = new Map();
  const re = /href="([^"]*[/]leer[/][a-z0-9]{4,}[/][a-z0-9-]+[/]([0-9]+(?:[.][0-9]+)?)[/])"/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    if (!map.has(m[2])) map.set(m[2], { url: m[1], num: m[2] });
  }
  const arr = [...map.values()];
  arr.sort((a, b) => parseFloat(b.num) - parseFloat(a.num));
  if (arr.length) log("capítulos: " + arr.length + " (ej. " + arr[0].url + ")");
  return arr;
}

// Imágenes de un capítulo: varios métodos con registro de cada intento.
function readerImages(html) {
  let imgs = [];
  const mj = html.match(/ts_reader[.]run[(]([\s\S]*?)[)];/);
  if (mj) {
    try {
      const j = JSON.parse(mj[1]);
      const src = j.sources && j.sources[0] && j.sources[0].images;
      if (Array.isArray(src)) {
        imgs = src.filter((x) => typeof x === "string" && x);
        log("lector: ts_reader dio " + imgs.length + " páginas");
      }
    } catch (e) { log("lector: ts_reader JSON roto"); }
  }
  if (!imgs.length) {
    const rc = html.match(/class="[^"]*(?:reading-content|read-container|entry-content|chap-content)[^"]*"/i);
    imgs = imgsDe(rc ? rc[0] : html);
    log("lector: etiquetas img (" + (rc ? "zona de lectura" : "página completa") + ") dieron " + imgs.length + " páginas");
  }
  return imgs;
}

function imgsDe(zona) {
  const out = [];
  const seen = {};
  const re = /<img\b[^>]*>/gi;
  let m;
  while ((m = re.exec(zona)) !== null) {
    const tag = m[0];
    const p = tag.match(/\bdata-src="([^"]+)"/i) || tag.match(/\bdata-lazy-src="([^"]+)"/i)
    || tag.match(/\bdata-home-cover-src="([^"]+)"/i) || tag.match(/\bsrc="([^"]+)"/i);
    if (!p) continue;
    const src = absoluta(p[1]);
    if (!src || src.indexOf("data:") === 0) continue;
    if (!/[.](jpe?g|png|webp|gif)([?]|#|$)/i.test(src)) continue;
    if (/logo|banner|icon|avatar|placeholder|ads?[-_/]|loader|spinner/i.test(src)) continue;
    if (seen[src]) continue;
    seen[src] = 1;
    const w = parseInt((tag.match(/\bwidth="(\d+)"/) || [])[1] || "0", 10);
    const h = parseInt((tag.match(/\bheight="(\d+)"/) || [])[1] || "0", 10);
    out.push(w > 0 && h > 0 ? { url: src, w: w, h: h } : { url: src });
  }
  return out;
}

// ------------------------------------------------ LectorXd (2ª fuente)
// Metadatos de una serie de LectorXd: título h1, portada (img con
// /manga/covers/ en su src) y sinopsis (p.leading-relaxed).
function metaLX(html) {
  const titulo = (html.match(/<h1[^>]*>([\s\S]{2,200}?)<[/]h1>/i) || [])[1];
  let cov = "";
  const mC = html.match(/<img\b[^>]*\bsrc="([^"]*[/]manga[/]covers[/][^"]+)"/i) ||
    html.match(/<img\b[^>]*\bdata-src="([^"]*[/]manga[/]covers[/][^"]+)"/i);
  if (mC) cov = mC[1];
  if (!cov) cov = (html.match(/property=["']og:image["'][^>]*content=["']([^"']+)["']/i) || [])[1] || "";
  const sin = (html.match(/<p[^>]*class="[^"]*leading-relaxed[^"]*"[^>]*>([\s\S]{10,4000}?)<[/]p>/i) || [])[1];
  const ogd = (html.match(/property=["']og:description["'][^>]*content=["']([^"']+)["']/i) || [])[1] || "";
  // v0.4.81 — géneros de la ficha LX: enlaces al catálogo con tags=<n>.
  // El sitio mira de fuera con una cortina (Cloudflare), así que esta
  // cura va con huella: si en el teléfono sale 0, el Registro dirá
  // cuántas formas de etiqueta trae la página y se re-cura con datos.
  const generos = generosDeAnclas(html, "tags=");
  if (!generos.length) log("LX ficha: géneros 0 (formas " +
    ((html.match(/data-category-name/g) || []).length) + "/" +
    ((html.match(/genre/gi) || []).length) + ")");
  return {
    title: titulo ? clean(titulo.replace(/<[^>]*>/g, " ")) : "",
    poster: cov ? absLX(cov) : "",
    overview: sin ? clean(sin.replace(/<[^>]*>/g, " ")).slice(0, 600) : clean(ogd).slice(0, 600),
    generos: generos,
  };
}

// Capítulos de LectorXd: la lista no son enlaces sino un JSON dentro del
// atributo props de un astro-island (el formato de Astro guarda cada
// valor como un par [tipo, valor]: se desenvuelve recursivamente y queda
// { mangaType, mangaSlug, chapters: [{ chapter, groupId }] }). La URL de
// cada capítulo es /<mangaType>/<mangaSlug>/leer/<chapter>?g=<groupId>.
function capsLX(html) {
  const tag = html.match(/<astro-island[^>]*component-url="[^"]*ChapterList[^"]*"[^>]*>/i);
  if (!tag) return [];
  const pm = tag[0].match(/\bprops="([^"]*)"/i);
  if (!pm) return [];
  let data = null;
  try {
    data = JSON.parse(pm[1].replace(/&quot;/g, String.fromCharCode(34)).replace(/&amp;/g, "&").replace(/&#39;/g, "'"));
  } catch (e) { log("LX: props JSON roto"); return []; }
  const unwrap = (v) => {
    if (Array.isArray(v)) {
      if (v.length === 2 && (typeof v[0] === "string" || typeof v[0] === "number" || typeof v[0] === "boolean")) return unwrap(v[1]);
      return v.map(unwrap);
    }
    if (v && typeof v === "object") { const o = {}; for (const k in v) o[k] = unwrap(v[k]); return o; }
    return v;
  };
  data = unwrap(data);
  const tipo = String(data.mangaType || "");
  const slug = String(data.mangaSlug || "");
  const caps = Array.isArray(data.chapters) ? data.chapters : [];
  const map = new Map();
  for (let i = 0; i < caps.length; i++) {
    const c = caps[i];
    if (!c || typeof c !== "object") continue;
    const num = String(c.chapter || "").trim();
    if (!num || !tipo || !slug) continue;
    let url = "/" + tipo + "/" + slug + "/leer/" + num;
    if (c.groupId !== null && c.groupId !== undefined && c.groupId !== "") url += "?g=" + c.groupId;
    if (!map.has(num)) map.set(num, { url: url, num: num });
  }
  const arr = [...map.values()];
  arr.sort((a, b) => parseFloat(b.num) - parseFloat(a.num));
  log("LX capítulos: " + arr.length + " (ej. " + (arr[0] ? arr[0].url : "-") + ")");
  return arr;
}

// Imágenes de un capítulo de LectorXd: img.page-image, la dirección en
// data-src / data-lazy-src / src (mismo orden que su extensión de Mihon).
function imgsLX(html) {
  const out = [];
  const seen = {};
  const re = /<img\b[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null) {
    const tag = m[0];
    if (!/class="[^"]*page-image/i.test(tag)) continue;
    const p = tag.match(/\bdata-src="([^"]+)"/i) || tag.match(/\bdata-lazy-src="([^"]+)"/i)
    || tag.match(/\bdata-home-cover-src="([^"]+)"/i) || tag.match(/\bsrc="([^"]+)"/i);
    if (!p) continue;
    const u = absLX(p[1]);
    if (!u || u.indexOf("data:") === 0) continue;
    if (seen[u]) continue;
    seen[u] = 1;
    out.push(u);
  }
  log("LX lector: " + out.length + " páginas");
  return out;
}

function readerImagesDe(f, html) {
  if (f.id === "lectorxd") return imgsLX(html);
  if (f.id === "mangaoni") return moImages(html);
  if (f.id === "mangasin") return imgsMS(html);
  return readerImages(html);
}

// ------------------------------------------------ MangaDex (3ª fuente)
// MangaDex no se scrapea: tiene una API oficial pública que devuelve
// JSON. Las series se guardan como /title/<uuid> y los capítulos como
// /chapter/<uuid>; las páginas de un capítulo salen del servidor
// at-home (baseUrl + /data/<hash>/<archivo>, baseUrl fijo:
// uploads.mangadex.org) y se piden al ABRIR el capítulo porque las
// URLs caducan al poco rato.

const MD_API = "https://api.mangadex.org";
const MD_CDN = "https://uploads.mangadex.org";
const MAX_CAPS_MD = 300;

async function mdJson(path) {
  // v0.4.73 — MangaDex también amaneció negado por el almacén de hosts
  // de Kino (Registro 20 nov: «host not allowed: api.mangadex.org» con
  // el host BIEN en el manifiesto — el mismo bug que LeerCapitulo).
  // Su API es JSON puro y el traductor de Google la deja pasar sin
  // tocar: si el directo no sale, el mismo pedido viaja por el puente.
  let r = null;
  try {
    // v0.4.103 — despertador (ver smGet); el directo negado falla
    // rápido, el puente tiene su propio despertador de 14 s.
    r = await kino.fetch(MD_API + path, { headers: { Accept: "application/json" }, timeoutMs: 8000 });
  } catch (eMd) {
    const puenteMd = "https://api-mangadex-org.translate.goog" + path +
      (path.indexOf("?") >= 0 ? "&" : "?") + "_x_tr_sl=es&_x_tr_tl=es&_x_tr_hl=es";
    log("mangadex — Kino negó el directo (" + ((eMd && eMd.message) || eMd) + "): probando el puente del traductor");
    r = await kino.fetch(puenteMd, { headers: { Accept: "application/json" }, timeoutMs: 14000 });
  }
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con MangaDex. Inténtalo de nuevo.",
  });
  try { return await r.json(); } catch (e) { return JSON.parse((await r.text()).replace(/[\u0000-\u001F]/g, " ")); }
}

function mdTitulo(m) {
  const a = (m && m.attributes) || {};
  const t = a.title || {};
  if (t.es) return String(t.es);
  const alt = a.altTitles || [];
  for (let i = 0; i < alt.length; i++) if (alt[i] && alt[i].es) return String(alt[i].es);
  if (t.en) return String(t.en);
  for (const k in t) return String(t[k]);
  return "Sin título";
}

function mdPortada(m) {

  const rel = (m && m.relationships) || [];
  for (let i = 0; i < rel.length; i++) {
    const r = rel[i];
    if (r && r.type === "cover_art" && r.attributes && r.attributes.fileName) {
      return MD_CDN + "/covers/" + m.id + "/" + r.attributes.fileName + ".256.jpg";
    }
  }
  return "";
}

function mdCards(j, max) {
  const out = [];
  const arr = (j && j.data) || [];
  for (let i = 0; i < arr.length && out.length < max; i++) {
    const m = arr[i];
    if (!m || !m.id) continue;
    // v0.4.45 — «más detalles»: MangaDex publica el número del último
    // capítulo de cada serie (lastChapter); viaja bajo el título.
    const lc = String((m.attributes && m.attributes.lastChapter) || "").trim();
    // v0.9.4 — LA REDACCIÓN: las tarjetas de las piezas pueden vestir
    // su SINOPSIS (attributes.description, el español primero) y su
    // HORA (attributes.updatedAt, para la insignia «hace N» de la
    // pieza «Recién actualizados»). Campos aditivos: los rieles y las
    // búsquedas viejas que no los miran siguen iguales.
    const dd = (m.attributes && m.attributes.description) || {};
    const desc = String(dd.es || dd.en || "").replace(/\s+/g, " ").trim().slice(0, 140);
    let ts = 0;
    try { ts = Date.parse(String((m.attributes && m.attributes.updatedAt) || "")) || 0; } catch (eT) { ts = 0; }
    out.push({ url: "/title/" + m.id, title: mdTitulo(m), poster: mdPortada(m),
      label: /^\d+([.]\d+)?$/.test(lc) ? "Cap. " + lc : "" ,
      desc: desc, ts: ts });
  }
  log("MD tarjetas: " + out.length);
  return out;
}

function mdQuery(extra, offset, limit) {
  let p = "?includes[]=cover_art&contentRating[]=safe&availableTranslatedLanguage[]=es&limit=" + limit;
  if (offset) p += "&offset=" + offset;
  if (extra) p += "&" + extra;
  return "/manga" + p;
}

// v0.8.10 — PÁGINAS EN LA BÚSQUEDA: el parámetro `pagina` (1-based) es
// opcional y retrocompatible (los viejos llamadores siguen en página 1).
// MangaDex pagina por offset de su API.
async function mdSearch(q, pagina) {
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
  const j = await mdJson(mdQuery("title=" + encodeURIComponent(q) + "&order[relevance]=desc", (pag - 1) * 30, 30));
  return mdCards(j, 30);
}

// v0.4.100 — búsqueda SOLO +18 de MangaDex: la API filtra de verdad por
// contentRating (erotica + pornographic, SIN safe). A diferencia de
// ManhwaWeb aquí mdCards sirve tal cual. v0.8.10: página por offset.
async function mdBuscarAdultos(q, pagina) {
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
  const j = await mdJson("/manga?includes[]=cover_art" +
    "&contentRating[]=erotica&contentRating[]=pornographic" +
    "&availableTranslatedLanguage[]=es&limit=30&offset=" + ((pag - 1) * 30) + "&order[relevance]=desc" +
    "&title=" + encodeURIComponent(q));
  return mdCards(j, 30);
}

async function mdMeta(id) {
  const j = await mdJson("/manga/" + id + "?includes[]=cover_art");
  const m = (j && j.data) || null;
  if (!m) throw kino.error("network", "manga vacío", {
    userMessage: "No se encontró la serie en MangaDex.",
  });
  const d = (m.attributes && m.attributes.description) || {};
  let ov = String(d.es || d.en || "");
  ov = clean(ov.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[#*_]+/g, " ").slice(0, 600));
  // MangaDex publica los ids de AniList y MAL de cada serie en sus
  // "links": con ellos el registro en las listas es EXACTO, sin
  // búsqueda por título (lo usa la puerta de AniTrack).

  const L = ((m.attributes && m.attributes.links) || {});
  const idDe = (v) => {
    const s = String(v || "").trim();
    const mm = s.match(/(\d+)\D*$/);
    return mm && parseInt(mm[1], 10) > 0 ? parseInt(mm[1], 10) : 0;
  };
  // v0.4.81 — los tags de la ficha viajan en la MISMA respuesta
  // (attributes.tags) con nombre en español (o inglés): sin pedidos.
  const tagsMd = ((m.attributes && m.attributes.tags) || []);
  const generos = generosLimpia((Array.isArray(tagsMd) ? tagsMd : []).map(function (t) {
    const nm = (t && t.attributes && t.attributes.name) || {};
    return String(nm.es || nm.en || "");
  }));
  // v0.4.91 — LOS OTROS NOMBRES: MangaDex guarda cada serie en todos sus
  // idiomas (inglés, original, romaji…). Viajan en el meta (cap 4, sin
  // repetidos y sin el título elegido) para que AniTrack los pruebe en
  // AniList cuando el título en español no da con nadie.
  const titRaw = mdTitulo(m);
  const titElegido = normTituloMD(titRaw);
  const altsMd = [];
  const empujaAlt = (v) => {
    const s = String(v || "").trim().slice(0, 120);
    // El alfabeto original (coreano, japonés…) no deja huella en
    // normTituloMD: se admite con dos letras de cualquier escritura y
    // se compara crudo con el título elegido.
    if (!s || s.length < 2 || s === titRaw) return;
    const nq = normTituloMD(s);
    if (nq && titElegido && nq === titElegido) return;
    for (let i = 0; i < altsMd.length; i++) {
      if (altsMd[i] === s) return;
      const nc = normTituloMD(altsMd[i]);
      if (nq && nc && nq === nc) return;
    }
    if (altsMd.length < 4) altsMd.push(s);
  };
  Object.keys((m.attributes && m.attributes.title) || {}).forEach((k) => empujaAlt(m.attributes.title[k]));
  ((m.attributes && m.attributes.altTitles) || []).forEach((o) => { if (o && Object.keys(o).length) empujaAlt(o[Object.keys(o)[0]]); });
  return { title: mdTitulo(m), poster: mdPortada(m), overview: ov,
    anilistId: idDe(L.al), malId: idDe(L.mal), generos: generos, alts: altsMd };
}

async function mdCaps(id) {
  const all = [];
  const vistos = {};
  let offset = 0;
  while (offset < 1500) {
    const j = await mdJson("/manga/" + id + "/feed?translatedLanguage[]=es&contentRating[]=safe&order[chapter]=desc&limit=500&offset=" + offset + "&includeExternalUrl=0&includeEmptyPages=0");
    const arr = (j && j.data) || [];
    for (let i = 0; i < arr.length; i++) {
      const c = arr[i];
      const at = (c && c.attributes) || {};
      if (at.externalUrl) continue;
      if (at.chapter === null || at.chapter === undefined || at.chapter === "") continue;
      const num = String(at.chapter);
      if (vistos[num]) continue;
      vistos[num] = 1;
      all.push({ url: "/chapter/" + c.id, num: num });
    }
    offset += 500;
    if (arr.length < 500) break;
  }
  all.sort(function (a, b) { return parseFloat(b.num) - parseFloat(a.num); });
  log("MD capítulos: " + all.length);
  return all;
}

async function mdImages(chUrl) {
  const id = String(chUrl).replace(/^[/]chapter[/]/, "").split("?")[0];
  const j = await mdJson("/at-home/server/" + id);
  const ch = (j && j.chapter) || {};
  const base = String(j.baseUrl || MD_CDN);
  const hash = ch.hash || "";
  const files = ch.data || [];
  const out = [];
  for (let i = 0; i < files.length; i++) out.push(base + "/data/" + hash + "/" + files[i]);
  log("MD lector: " + out.length + " páginas (host " + base.replace(/^https?:[/][/]/, "") + ")");
  return out;
}

async function mdCatalog(cat, page1) {
  // Filtros de MangaDex por parámetros de su API: género (tag uuid),
  // estado y idioma original; el orden ya existía.
  let q = "order[" + (cat.order || "followedCount") + "]=desc";
  if (cat.genre) q += "&includedTags[]=" + encodeURIComponent(cat.genre) + "&includedTagsMode=AND";
  if (cat.status) q += "&status[]=" + encodeURIComponent(cat.status);
  if (cat.type) q += "&originalLanguage[]=" + encodeURIComponent(cat.type);
  const j = await mdJson(mdQuery(q, (page1 - 1) * CAT_POR_PAG, CAT_POR_PAG));
  const total = (j && j.total) || 0;
  return {
    items: mdCards(j, CAT_POR_PAG),
    totalTxt: total ? String(total).replace(/(\d)(?=(\d{3})+$)/g, "$1.") + " series" : "",
    mas: page1 * CAT_POR_PAG < total,
  };
}

// ------------------------------------------------ InManga (4ª fuente)
// InManga es un sitio clásico de mangas en español: el listado se pide
// por POST (un formulario), la página de una serie viene completa en
// HTML y las páginas de un capítulo se construyen con los IDs que
// trae el lector (igual que su extensión de Mihon).

const IM_BASE = "https://inmanga.com";
const IM_CDN = "https://cdn1.intomanga.com";
const MAX_CAPS_IM = 300;

async function imPostForm(path, q, sortby, skip, take) {
  const r = await kino.fetch(IM_BASE + path, {
    method: "POST",
    headers: { Accept: "text/html" },
    body: { form: {
      "filter[generes][]": "-1",
      "filter[queryString]": q || "",
      "filter[skip]": String(skip || 0),
      "filter[take]": String(take || 10),
      "filter[sortby]": String(sortby || 1),
      "filter[broadcastStatus]": "0",
      "filter[onlyFavorites]": "false",
      "d": "",
    } },
  });
  if (!r.ok) {
    // El POST es lo que más puede fallar en InManga (su catálogo y su
    // búsqueda solo responden a POST): el estado queda en el log.
    log("IM POST " + path + " → HTTP " + r.status);
    throw kino.error("network", "HTTP " + r.status, {
      userMessage: "No se pudo conectar con InManga (HTTP " + r.status + "). Inténtalo de nuevo.",
    });
  }
  const t = await r.text();
  log("IM POST " + path + " ok: " + t.length + " chars");
  return t;
}

function imCards(html, max) {
  const out = [];
  const seen = {};
  // Enlaces a la página de una serie (/ver/manga/<slug>/<guid>). La
  // tarjeta no tiene que vivir entera dentro del <a>: se busca la
  // primera imagen y el primer título hasta el siguiente enlace.
  const re = /<a\b[^>]*\bhref="([^"]*[/]ver[/]manga[/][a-z0-9-]+[/][0-9a-f-]{36}[/]?)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    let url = m[1];
    if (/^https?:/i.test(url)) url = url.replace(/^https?:[/][/][^/]+/i, "");
    if (seen[url]) continue;
    const start = m.index + m[0].length;
    let inner = html.slice(start, start + 1600);
    const corte = inner.search(/<a\b/i);
    if (corte > 0) inner = inner.slice(0, corte);
    const im = inner.match(/<img\b[^>]*>/i);
    let poster = "";
    let title = "";
    if (im) {
      const p = im[0].match(/\bdata-src="([^"]+)"/i) || im[0].match(/\bsrc="([^"]+)"/i);
      if (p) {
        poster = p[1];
        if (poster.indexOf("//") === 0) poster = "https:" + poster;
        else if (poster.indexOf("/") === 0) poster = IM_BASE + poster;
      }
      const a = im[0].match(/\balt="([^"]*)"/i);
      if (a && a[1]) title = clean(a[1]);
    }
    const h = inner.match(/<h[23456][^>]*>([\s\S]{2,150}?)<\/h[23456]>/i);
    if (h) {
      const t = clean(h[1].replace(/<[^>]*>/g, " "));
      if (t) title = t;
    }
    if (!title) {
      const st = inner.match(/<(?:strong|b)\b[^>]*>([^<]{2,120})<\/(?:strong|b)>/i);
      if (st) title = clean(st[1]);
    }
    if (!title) {
      const seg = url.split("/").filter(Boolean);
      title = seg[2] ? seg[2].replace(/-/g, " ") : "Sin título";
    }
    seen[url] = 1;
    out.push({ url: url, title: title, poster: poster });
  }
  log("IM tarjetas: " + out.length);
  return out;
}

// v0.8.10 — página por skip del formulario de InManga (retrocompatible).
async function imBuscar(q, pagina) {
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
  return imCards(await imPostForm("/manga/getMangasConsultResult", q, 1, (pag - 1) * 30, 30), 30);

}

async function imSerie(url) {
  const r = await kino.fetch(IM_BASE + url, { headers: { Accept: "text/html" } });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con InManga. Inténtalo de nuevo.",
  });

  const html = await r.text();
  const h1 = html.match(/<h1[^>]*>([\s\S]{2,150}?)<[/]h1>/i);
  let poster = "";
  const pm = html.match(/<div[^>]*col-md-3[\s\S]{0,800}?<img\b[^>]*\bsrc="([^"]+)"/i);
  if (pm) poster = pm[1];
  const dm = html.match(/<div[^>]*col-md-9[\s\S]{0,3000}?<div[^>]*panel-body[^>]*>([\s\S]{10,3000}?)<[/]div>/i);
  const caps = [];
  const seen = {};
  // Capítulos: el camino fiable es el JSON de getall (verificado en vivo);
  // el HTML de la serie trae los GUID en MAYÚSCULAS y a veces sin lista,
  // así que queda como respaldo con el patrón corregido.
  const guid = (String(url).match(/[0-9a-fA-F-]{36}/) || [])[0] || "";
  const slug = String(url).split("/").filter(Boolean)[2] || "";
  if (guid) {
    try {
      const gr = await kino.fetch(IM_BASE + "/chapter/getall?mangaIdentification=" + guid,
        { headers: { Accept: "application/json" } });
      if (gr.ok) {
        const j = JSON.parse(await gr.text());
        const inner = typeof j.data === "string" ? JSON.parse(j.data) : j;
        const arr = (inner && inner.result) || [];
        for (let i = 0; i < arr.length; i++) {
          const c = arr[i] || {};
          const cid = String(c.Identification || "");
          const num = String(c.FriendlyChapterNumberUrl || c.FriendlyChapterNumber || c.Number || "");
          if (!cid || !num) continue;
          const u = "/ver/manga/" + slug + "/" + num + "/" + cid;
          if (seen[u]) continue;
          seen[u] = 1;
          caps.push({ url: u, num: num });
        }
        log("IM getall: " + caps.length + " capítulos");
      } else {
        log("IM getall HTTP " + gr.status);
      }
    } catch (e) {
      log("IM getall falló: " + e);
    }
  }
  if (!caps.length) {
    const re = /href="([^"]*[/]ver[/]manga[/][a-zA-Z0-9-]+[/][^/"<]+[/][0-9a-fA-F-]{36})"/gi;
    let m;
    while ((m = re.exec(html)) !== null) {
      let u = m[1];
      if (/^https?:/i.test(u)) u = u.replace(/^https?:[/][/][^/]+/i, "");
      if (seen[u]) continue;
      seen[u] = 1;
      const seg = u.split("/").filter(Boolean);
      caps.push({ url: u, num: seg[3] || "" });
    }
    log("IM caps por HTML: " + caps.length);

  }
  const vnum = {};
  const caps2 = caps.filter(function (x) {
    const k = x.num + "";
    if (vnum[k]) return false;
    vnum[k] = 1;
    return true;
  });
  caps2.sort(function (a, b) { return parseFloat(b.num) - parseFloat(a.num); });
  log("IM capítulos: " + caps2.length);
  return {
    meta: {
      title: h1 ? clean(h1[1]) : "Sin título",
      poster: poster,
      overview: dm ? clean(dm[1].replace(/<[^>]*>/g, " ")).slice(0, 600) : "",
    },
    chapters: caps2,
  };
}

async function imImages(chUrl) {
  const guid = String(chUrl).split("/").filter(Boolean).pop().split("?")[0];
  const r = await kino.fetch(IM_BASE + "/chapter/chapterIndexControls?identification=" + guid, { headers: { Accept: "text/html" } });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con InManga. Inténtalo de nuevo.",
  });
  const html = await r.text();
  const chId = (html.match(/<input\b[^>]*\bid="ChapterIdentification"[^>]*\bvalue="([^"]+)"/i) ||
    html.match(/<input\b[^>]*\bvalue="([^"]+)"[^>]*\bid="ChapterIdentification"/i) || [])[1] || "";
  const mId = (html.match(/<input\b[^>]*\bid="MangaIdentification"[^>]*\bvalue="([^"]+)"/i) ||
    html.match(/<input\b[^>]*\bvalue="([^"]+)"[^>]*\bid="MangaIdentification"/i) || [])[1] || "";
  const ids = [];
  const re1 = /<img\b[^>]*\bid="([^"]+)"[^>]*class="[^"]*ImageContainer/gi;
  const re2 = /<img\b[^>]*class="[^"]*ImageContainer[^"]*"[^>]*\bid="([^"]+)"/gi;
  let m;
  while ((m = re1.exec(html)) !== null) ids.push(m[1]);
  while ((m = re2.exec(html)) !== null) { if (ids.indexOf(m[1]) < 0) ids.push(m[1]); }
  const out = [];
  for (let i = 0; i < ids.length; i++) out.push(IM_CDN + "/i/m/" + mId + "/c/" + chId + "/o/" + ids[i] + ".jpg");
  log("IM lector: " + out.length + " páginas");
  return out;
}

// InManga entrega como máximo 20 series por petición (con 30 devolvía 20
// y el catálogo creía que la lista se había acabado). Las páginas del
// catálogo usan 20 para que el salto cuadre con lo que el sitio sirve.
const IM_POR_PAG = 20;

async function imCatalog(page1) {
  const html = await imPostForm("/manga/getMangasConsultResult", "", 1, (page1 - 1) * IM_POR_PAG, IM_POR_PAG);
  const items = imCards(html, IM_POR_PAG);
  // Mientras la página traiga series nuevas hay más que pedir: la
  // guardia de cargarCatalogo corta si una página no aporta series
  // nuevas (antes el botón desaparecía con 19 de 20 series).
  return { items: items, mas: items.length > 0 };
}

// ------------------------------------------------ MangaOni (5ª fuente)
// MangaOni es un WordPress con Cloudflare que solo abre a peticiones
// presentadas como navegador de escritorio (receta verificada en la app
// KageView, que la lee con estas mismas cabeceras). Las series viven en
// /<tipo>/<slug>/ y los capítulos en /lector/<slug>/<id>/; las páginas
// de un capítulo vienen escondidas en un bloque base64 «var unicap»
// con la forma <dir>||["pág1","pág2",…]||<siguiente>. Sus URL se
// guardan con el prefijo /oni para no chocar con las de LectorXd, que
// también usa /manga/<slug>/.

const MAX_CAPS_MO = 300;
const MO_BASE = "https://manga-oni.com";
// Decodificador base64 (Kino no trae atob en el sandbox del plugin).
function b64dec(s) {
  const T = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const src = String(s || "").replace(/[^A-Za-z0-9+/]/g, "");
  let out = "";
  let bits = 0;
  let n = 0;
  for (let i = 0; i < src.length; i++) {
    const v = T.indexOf(src.charAt(i));
    if (v < 0) continue;
    bits = (bits << 6) | v;
    n += 6;
    if (n >= 8) {
      n -= 8;
      out += String.fromCharCode((bits >> n) & 255);
    }
  }
  return out;

}

function moPath(url) {
  let u = String(url || "");
  if (u.indexOf("/oni") === 0) u = u.slice(4);
  return u;
}

// Portadas relativas del directorio resueltas contra el dominio propio.
function moAbs(u) {
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.indexOf("/") === 0) return MO_BASE + u;
  if (/^https?:/i.test(u)) return u;
  return MO_BASE + "/" + u;
}

// Tarjetas del directorio de MangaOni: cada serie es un <a> con
// itemprop="url" (el orden de href e itemprop es libre en el HTML real),
// la portada en un <img> (data-src o src; el default.gif es la
// silueta) y las +18 marcadas con <b id="in" class="c1">. Si el
// itemprop cambiara o desapareciera, hay un respaldo con anclas
// genéricas; y si no sale NADA, el log muestra el inicio del HTML
// recibido para distinguir un bloqueo de un cambio de estructura.
function moCardDe(href, inner) {
  if (!/[/](?:manga|manhwa|manhua|one[-_]shot|novela)[/]/i.test(href)) return null;
  // +18: fuera (Kino es un salón familiar).
  if (/<b\b[^>]*(?:id="in"[^>]*class="[^"]*c1|class="[^"]*c1[^>]*id="in")/i.test(inner)) return null;
  let poster = "";
  let title = "";
  const im = inner.match(/<img\b[^>]*>/i);
  if (im) {
    const p = im[0].match(/\bdata-src="([^"]+)"/i) || im[0].match(/\bsrc="([^"]+)"/i);
    // La silueta default.gif marca entradas sin portada (a menudo
    // contenido oculto): fuera del directorio, como hace KageView.
    if (p && /default[.]gif/i.test(p[1])) return null;
    if (p) poster = moAbs(p[1]);
    const a = im[0].match(/\balt="([^"]*)"/i);
    if (a && a[1]) title = clean(a[1]);
  }
  const h = inner.match(/<h[23456][^>]*>([\s\S]{2,150}?)<\/h[23456]>/i);
  if (h) {
    const t = clean(h[1].replace(/<[^>]*>/g, " "));
    if (t) title = t;
  }
  let path = href.replace(/^https?:[/][/][^/]+/i, "");
  if (!/\/$/.test(path)) path += "/";
  if (!title) {
    const seg = path.split("/").filter(Boolean);
    title = seg[1] ? seg[1].replace(/-/g, " ") : "Sin título";
  }
  return { url: "/oni" + path, title: title, poster: poster };
}

function moCards(html, max) {
  const out = [];
  const seen = {};
  const add = (href, inner) => {
    const c = moCardDe(href, inner);
    if (!c || seen[c.url]) return;
    seen[c.url] = 1;
    out.push(c);
  };
  const innerDesde = (idx) => {
    let inner = html.slice(idx, idx + 2000);
    const corte = inner.search(/<a\b/i);
    if (corte > 0) inner = inner.slice(0, corte);
    return inner;
  };
  const re = /<a\b[^>]*itemprop="url"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    const h = m[0].match(/\bhref="([^"]+)"/i);
    if (!h) continue;
    add(h[1], innerDesde(m.index + m[0].length));
  }
  if (!out.length) {
    // Respaldo: anclas genéricas a serie con su contenido pegado.
    const re2 = /<a\b[^>]*\bhref="([^"]*[/](?:manga|manhwa|manhua|one[-_]shot|novela)[/][a-z0-9-]+[/]?)"[^>]*>/gi;
    let m2;
    while ((m2 = re2.exec(html)) !== null && out.length < max) {
      add(m2[1], innerDesde(m2.index + m2[0].length));
    }
  }
  log("MO tarjetas: " + out.length);
  if (!out.length && html) log("MO 0 tarjetas — html " + html.length + ": " + clean(html.slice(0, 140)));
  return out;
}

async function moCatalog(cat, page1) {
  const f = fuentePorId("mangaoni");
  const filtro = (cat && cat.order) || "visitas";
  const html = await getHtmlDe(f, "/directorio?filtro=" + encodeURIComponent(filtro) + "&orden=desc&adulto=false&p=" + page1);
  const items = moCards(html, 18);
  // Mientras traiga series, se ofrece "Cargar más" (el directorio no
  // siempre llena 18: hay saltadas por +18 o sin portada); la guardia
  // de cargarCatalogo corta cuando una página no aporta nada nuevo.
  return { items: items, mas: items.length > 0 };
}

async function moBuscar(q) {
  const f = fuentePorId("mangaoni");
  const html = await getHtmlDe(f, "/buscar/?q=" + encodeURIComponent(q));
  return moCards(html, 30);
}

// La página de una serie: título (h1), sinopsis (meta description) y
// capítulos de #c_list. Cada entrada es un <a> a /lector/<slug>/<id>/ —
// el id del PROPIO enlace es el id del capítulo (receta exacta de
// KageView: se sigue tal cual, sin inventarlo de las imágenes) — con
// el número en un .timeago (data-num).
async function moSerie(url) {
  const f = fuentePorId("mangaoni");
  const html = await getHtmlDe(f, moPath(url));
  let title = "";
  const h1 = html.match(/<h1\b[^>]*entry-title[^>]*>([\s\S]{2,200}?)<\/h1>/i);
  if (h1) title = clean(h1[1].replace(/<[^>]*>/g, " "));
  if (!title) {
    const og = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/i) ||
               html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:title"/i);
    if (og) title = clean(og[1]);
  }
  // El sitio rellena títulos con su eslogan de buscador («La serie —
  // leer manga en línea gratis español | MangaOni»): fuera.
  title = title
    .replace(/\s*[—–-]+\s*leer manga en l[ií]nea[^|]*/i, "")
    .replace(/\s*[|]\s*MangaOni\s*$/i, "")
    .trim();
  let poster = "";
  const ogi = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/i) ||
              html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:image"/i);
  if (ogi) poster = ogi[1];
  let overview = "";
  const md = html.match(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"/i) ||
             html.match(/<meta\b[^>]*content="([^"]*)"[^>]*name="description"/i);
  if (md) overview = clean(md[1]).slice(0, 600);
  const meta = { title: title || "Serie", poster: poster, overview: overview };

  const caps = [];
  const seen = {};
  const re = /<a\b[^>]*href="([^"]*[/]lector[/][^"]+)"[^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null && caps.length < TOPE_CAPS_SERIE) {
    const href = m[1].replace(/^https?:[/][/][^/]+/i, "");
    const seg = href.split("/").filter(Boolean); // [lector, slug, id]
    if (seg.length < 3 || seg[0] !== "lector") continue;
    const slug = seg[1];
    const start = m.index + m[0].length;
    // Hasta el ENLACE del siguiente capítulo (no cualquier <a>: el
    // HTML real trae anclas anidadas dentro de cada entrada).
    const resto = html.slice(start, start + 3000);
    const nxt = resto.search(/href="[^"]*[/]lector[/]/);
    const inner = nxt > 0 ? resto.slice(0, nxt) : resto;
    let num = "";
    const tn = inner.match(/class="[^"]*timeago[^"]*"[^>]*data-num="([0-9]+(?:[.][0-9]+)?)"/i) ||
               inner.match(/data-num="([0-9]+(?:[.][0-9]+)?)"[^>]*class="[^"]*timeago[^"]*"/i);
    if (tn) num = tn[1];
    if (!num) {
      const ct = inner.match(/cap[ií]tulo\s*(?: nº?)?\s*([0-9]+(?:[.][0-9]+)?)/i);
      if (ct) num = ct[1];
    }
    // KageView sigue la propia ruta del enlace: /lector/<slug>/<id>/.
    const chUrl = "/oni/lector/" + slug + "/" + seg[2] + "/";
    if (seen[chUrl]) continue;
    seen[chUrl] = 1;
    if (!num) num = String(caps.length + 1);
    caps.push({ url: chUrl, num: num });
  }
  // Del más nuevo al más viejo; cargarSerie luego voltaea la lista al
  // orden ascendente común (del capítulo 1 al último).
  caps.sort((a, b) => (parseFloat(b.num) || 0) - (parseFloat(a.num) || 0) ||
    String(b.num).localeCompare(String(a.num)));
  if (!caps.length) log("MO 0 capítulos — html " + html.length + (html.indexOf("c_list") >= 0 ? ", c_list presente" : ", SIN c_list"));
  log("MO capítulos: " + caps.length);
  return { meta: meta, chapters: caps };
}

// Las páginas del capítulo vienen en el bloque base64 «var unicap»,
// con el formato REAL de KageView: <dir>||["1.webp","2.webp",…]||<sig>
// — una lista con corchetes y comillas (a veces escritas &quot;).
function moImages(html) {
  const m = html.match(/var\s+unicap\s*=\s*'([^']+)'/);
  if (!m) {
    log("MO lector sin unicap (" + html.length + " chars)");
    return [];
  }
  const dec = b64dec(m[1]);
  const parts = dec.split("||");
  const dir = (parts[0] || "").trim();
  let raw = (parts[1] || "").replace(/&quot;/g, '"').trim();
  // Lista ["a","b",…] → sin corchetes y partir por ","; si viniera
  // en el formato simple antiguo (a,b,c), se parte por comas normales.
  if (/^\[/.test(raw) && /\]$/.test(raw)) raw = raw.slice(1, -1);
  const pags = raw.indexOf('","') >= 0 ? raw.split('","') : raw.split(",");
  const limpias = pags.map((x) => x.replace(/^["']+|["']+$/g, "").trim()).filter(Boolean);
  const out = limpias.map((p) => dir + p);
  if (out.length && out[0]) {
    const host = out[0].replace(/^https?:[/][/]/, "").split("/")[0];
    log("MO lector: " + out.length + " páginas (imágenes en " + host + ")");
  } else {
    log("MO lector: 0 páginas");
  }
  return out;
}

// --------------------------------------------- Mangas.in (6ª fuente)
// Mangas.in (dominio real: m440.in) usa el tema WordPress «Lector de
// Manga Online», el mismo que leen las apps libres de Android y de
// escritorio. Tiene dos rarezas que esas apps ya resolvieron y aquí
// se replican igual:
// 1) La lista de capítulos NO viene en la página: llega CIFRADA
//    (AES-256-CBC, la receta de CryptoJS con sal OpenSSL: clave e
//    vector derivados por MD5 de una contraseña y la sal del propio
//    mensaje). La contraseña vive en un script del sitio que va
//    cambiando; se prueban la guardada, la conocida y las candidatas
//    del propio script, una a una contra el mensaje cifrado: solo la
//    correcta produce una lista de capítulos válida, así nunca se
//    inventa un capítulo falso.
// 2) Algunas imágenes del lector viajan con la dirección escondida
//    en base64 («https://<base64>»): se destapan igual que hacen
//    esas apps.
const MS_BASE = "https://m440.in";
const MAX_CAPS_MS = 300;
// Contraseña de las listas cifradas, destapada y publicada por los
// lectores libres que ya la sacaron (Komikku). Si el sitio la
// cambia, la búsqueda en su script la renueva y la nueva queda
// guardada para la próxima.
const MS_CLAVE_FIJA = "X^Ib1O*HLVh%3W2t";

function msPath(url) {
  let u = String(url || "");
  if (u.indexOf("/ms") === 0) u = u.slice(3);
  return u || "/";
}

// Portadas relativas del catálogo resueltas contra el dominio propio.
function msAbs(u) {
  if (!u) return "";
  if (u.indexOf("//") === 0) return "https:" + u;
  if (u.indexOf("/") === 0) return MS_BASE + u;
  if (/^https?:/i.test(u)) return u;
  return MS_BASE + "/" + u;
}

// La portada de una serie de Mangas.in es adivinable: el tema del
// sitio la guarda siempre en /uploads/manga/<slug>/cover/.
function msCover(slug) {
  return MS_BASE + "/uploads/manga/" + String(slug || "") + "/cover/cover_250x350.jpg";
}

function msSlugDe(url) {
  const seg = String(url || "").split("/").filter(Boolean);
  return seg.length >= 3 && seg[0] === "ms" && seg[1] === "manga" ? seg[2] : "";
}

// ------------------------------------------------ cifrado a mano
// MD5, AES-256-CBC y la derivación OpenSSL EVP en JS puro: la lista

// de capítulos se descifra dentro del plugin, sin pedirle nada al
// entorno (verificado contra los vectores del propio estándar).

// MD5 de una tira de bytes → 16 bytes (receta RFC 1321).
function msMd5(msg) {
  const S = [7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21];
  const K = [];
  for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296);
  const data = msg.slice();
  const bl = msg.length * 8;
  data.push(128);
  while (data.length % 64 !== 56) data.push(0);

  data.push(bl & 255, (bl >>> 8) & 255, (bl >>> 16) & 255, (bl >>> 24) & 255, 0, 0, 0, 0);
  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;
  for (let ch = 0; ch < data.length; ch += 64) {
    const M = [];
    for (let j = 0; j < 16; j++) {
      const o = ch + j * 4;
      M[j] = (data[o] | (data[o + 1] << 8) | (data[o + 2] << 16) | (data[o + 3] << 24)) >>> 0;
    }
    let A = a0 >>> 0, B = b0 >>> 0, C = c0 >>> 0, D = d0 >>> 0;
    for (let i = 0; i < 64; i++) {
      let F = 0, g = 0;
      if (i < 16) { F = (B & C) | (~B & D); g = i; }
      else if (i < 32) { F = (D & B) | (~D & C); g = (5 * i + 1) & 15; }
      else if (i < 48) { F = B ^ C ^ D; g = (3 * i + 5) & 15; }
      else { F = C ^ (B | ~D); g = (7 * i) & 15; }
      const tmp = D;
      D = C;
      C = B;
      const s3 = ((((((A >>> 0) + (F >>> 0)) >>> 0) + K[i]) >>> 0) + M[g]) >>> 0;
      B = (B + ((s3 << S[i]) | (s3 >>> (32 - S[i])))) >>> 0;
      A = tmp;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  const out = [];
  const ns = [a0, b0, c0, d0];
  for (let i = 0; i < 4; i++) {
    out.push(ns[i] & 255, (ns[i] >>> 8) & 255, (ns[i] >>> 16) & 255, (ns[i] >>> 24) & 255);
  }
  return out;
}

// Derivación OpenSSL (EVP_BytesToKey con MD5, 1 vuelta): la clave y
// el vector salen de la contraseña + la sal. Es la receta interna de
// CryptoJS.AES.decrypt(mensaje, contraseña) que usa el sitio.
function msEvp(pw, salt) {
  const d1 = msMd5(pw.concat(salt));

  const d2 = msMd5(d1.concat(pw).concat(salt));
  const d3 = msMd5(d2.concat(pw).concat(salt));
  return { key: d1.concat(d2), iv: d3 };
}

function msHexBytes(h) {
  const s = String(h || "");
  const out = [];
  for (let i = 0; i + 1 < s.length; i += 2) {
    const v = parseInt(s.slice(i, i + 2), 16);
    if (isFinite(v)) out.push(v & 255);
  }
  return out;
}

function msBytesDeStr(s) {
  const out = [];
  const t = String(s || "");
  for (let i = 0; i < t.length; i++) {
    const c = t.charCodeAt(i);
    if (c < 128) out.push(c);
    else if (c < 2048) out.push(192 | (c >> 6), 128 | (c & 63));
    else out.push(224 | (c >> 12), 128 | ((c >> 6) & 63), 128 | (c & 63));
  }
  return out;
}

function msStrDeBytes(b) {
  let out = "";
  let i = 0;
  while (i < b.length) {
    const c = b[i];
    if (c < 128) { out += String.fromCharCode(c); i += 1; }
    else if ((c & 224) === 192) { out += String.fromCharCode(((c & 31) << 6) | (b[i + 1] & 63)); i += 2; }
    else { out += String.fromCharCode(((c & 15) << 12) | ((b[i + 1] & 63) << 6) | (b[i + 2] & 63)); i += 3; }
  }
  return out;
}

// AES: tablas del estándar (FIPS-197) generadas al vuelo con la
// aritmética GF(2^8), no copiadas a mano; verificado con el vector
// del propio estándar (C.3) y contra una segunda implementación de
// control, byte a byte.

function msAesTablas() {
  if (msAesTablas._t) return msAesTablas._t;
  const alog = [];
  const log = [];
  for (let i = 0; i < 256; i++) log[i] = 0;
  let v = 1;
  for (let i = 0; i < 255; i++) {
    alog[i] = v;
    log[v] = i;
    const xt = ((v << 1) ^ ((v & 128) ? 0x11b : 0)) & 255;
    v = (v ^ xt) & 255;
  }
  const mul = function (a, b) {
    if (a === 0 || b === 0) return 0;
    return alog[(log[a] + log[b]) % 255];
  };
  const inv = function (a) {
    if (a === 0) return 0;
    return alog[(255 - log[a]) % 255];
  };
  const S = [];
  const iS = [];
  for (let a = 0; a < 256; a++) {
    const b = inv(a);
    let s = b ^ (((b << 1) | (b >>> 7)) & 255) ^ (((b << 2) | (b >>> 6)) & 255) ^
      (((b << 3) | (b >>> 5)) & 255) ^ (((b << 4) | (b >>> 4)) & 255);
    s = (s ^ 0x63) & 255;
    S[a] = s;
    iS[s] = a;
  }
  const rcon = [0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54];
  msAesTablas._t = { S: S, iS: iS, mul: mul, rcon: rcon };
  return msAesTablas._t;
}

// Expansión de clave AES-256 (14 rondas, 60 palabras).
function msAesExpand(key) {
  const T = msAesTablas();
  const S = T.S;
  const w = [];
  for (let i = 0; i < 8; i++) w.push([key[i * 4], key[i * 4 + 1], key[i * 4 + 2], key[i * 4 + 3]]);
  for (let i = 8; i < 60; i++) {
    let t = w[i - 1].slice();
    if (i % 8 === 0) {
      t = [t[1], t[2], t[3], t[0]];
      t = [S[t[0]], S[t[1]], S[t[2]], S[t[3]]];
      t[0] = (t[0] ^ T.rcon[i / 8]) & 255;
    } else if (i % 8 === 4) {

      t = [S[t[0]], S[t[1]], S[t[2]], S[t[3]]];
    }
    w.push([w[i - 8][0] ^ t[0], w[i - 8][1] ^ t[1], w[i - 8][2] ^ t[2], w[i - 8][3] ^ t[3]]);
  }
  return w;
}

// Descifrado de UN bloque de 16 bytes (ronda inversa del estándar).
function msAesDecBloque(w, bl) {
  const T = msAesTablas();
  const iS = T.iS;
  const mul = T.mul;
  const s = bl.slice();
  const ark = function (r) {
    for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) s[c * 4 + i] ^= w[r * 4 + c][i];
  };
  const invShift = function () {
    const o = s.slice();
    for (let i = 1; i < 4; i++)
      for (let c = 0; c < 4; c++)
        s[c * 4 + i] = o[((c + 4 - i) % 4) * 4 + i];
  };
  const invMix = function () {
    for (let c = 0; c < 4; c++) {
      const p = c * 4;
      const a0 = s[p], a1 = s[p + 1], a2 = s[p + 2], a3 = s[p + 3];
      s[p] = mul(14, a0) ^ mul(11, a1) ^ mul(13, a2) ^ mul(9, a3);
      s[p + 1] = mul(9, a0) ^ mul(14, a1) ^ mul(11, a2) ^ mul(13, a3);
      s[p + 2] = mul(13, a0) ^ mul(9, a1) ^ mul(14, a2) ^ mul(11, a3);
      s[p + 3] = mul(11, a0) ^ mul(13, a1) ^ mul(9, a2) ^ mul(14, a3);
    }
  };
  ark(14);
  for (let r = 13; r >= 1; r--) {
    invShift();
    for (let i = 0; i < 16; i++) s[i] = iS[s[i]];
    ark(r);
    invMix();
  }
  invShift();
  for (let i = 0; i < 16; i++) s[i] = iS[s[i]];
  ark(0);
  return s;
}

// AES-256-CBC: cada bloque descifrado se mezcla con el anterior.
function msAesCbcDec(key, iv, datos) {
  const w = msAesExpand(key);
  const out = [];
  let prev = iv;
  for (let i = 0; i + 16 <= datos.length; i += 16) {
    const bl = datos.slice(i, i + 16);
    const dec = msAesDecBloque(w, bl);
    for (let j = 0; j < 16; j++) out.push(dec[j] ^ prev[j]);
    prev = bl;
  }
  return out;
}

// Quitar el relleno PKCS7; si no es válido, la clave era errada.
function msQuitaRelleno(b) {
  if (!b.length) return null;
  const n = b[b.length - 1];
  if (n < 1 || n > 16 || n > b.length) return null;
  for (let i = b.length - n; i < b.length; i++) if (b[i] !== n) return null;
  return b.slice(0, b.length - n);
}

// El bloque cifrado viaja dentro de un script de la página con sus
// comillas ESCAPADAS ({\"ct\":…,\"iv\":…,\"s\":…}) y la lista real
// mide MILES de caracteres: el rastreo de ventana corta nunca daba
// con ella (el «bloque ausente» del Registro). Ahora la página se
// mira entera: primero la forma clásica (receivedData = "…";) y, si
// no está, se escanean las marcas de \"ct\" (escapadas y planas)
// buscando hacia atrás el abrazo { } que las contiene. Solo vale el
// candidato con los tres campos (ct, iv y s) de verdad.
function msBlobDe(html) {
  const h = String(html || "");
  const bs = String.fromCharCode(92);
  const pr = (cad) => cad.replace(new RegExp(bs + bs + "(.)", "g"), "$1");
  const validar = (cad) => {
    try {
      const o = JSON.parse(cad);
      if (o && typeof o.ct === "string" && typeof o.iv === "string" && typeof o.s === "string") return o;
    } catch (e) { }
    return null;
  };
  const mRD = /receivedData\s*=\s*(['"])([\s\S]*?)\1\s*;/.exec(h);
  if (mRD) {
    const o = validar(pr(mRD[2]));
    if (o) return o;
  }
  const marcaEsc = bs + '"ct' + bs + '"';
  const marcas = [];
  let p = h.indexOf(marcaEsc);
  while (p >= 0 && marcas.length < 8) { marcas.push(p); p = h.indexOf(marcaEsc, p + 1); }
  p = h.indexOf('"ct"');
  while (p >= 0 && marcas.length < 16) { marcas.push(p); p = h.indexOf('"ct"', p + 1); }
  for (const m of marcas) {
    const fin = h.indexOf("}", m);
    if (fin < 0) continue;
    let q = m;
    for (let n = 0; n < 6; n++) {
      const a = h.lastIndexOf("{", q);
      if (a < 0) break;
      const o = validar(pr(h.slice(a, fin + 1)));
      if (o) return o;
      q = a - 1;
    }
  }
  return null;
}

// La lista descifrada llega como una tira JSON, a veces metida entre
// comillas y con \uXXXX: se destapa y se parte en capítulos con su
// número real (1, 271.6…).
function msCapsDeJson(txt, slug) {
  let t = String(txt || "");
  try {
    t = t.replace(/\\u([0-9a-fA-F]{4})/g, function (mm, hh) {
      return String.fromCharCode(parseInt(hh, 16));
    });
  } catch (e) { }
  t = t.replace(/^"|"$/g, "");
  t = t.replace(/\\(.)/g, "$1");
  const ini = t.indexOf("[");
  const fin = t.lastIndexOf("]");
  if (ini < 0 || fin <= ini) return null;
  let arr = null;
  try { arr = JSON.parse(t.slice(ini, fin + 1)); } catch (e) { return null; }
  if (!Array.isArray(arr) || !arr.length) return null;
  const caps = [];
  const seen = {};
  const pre = "/ms/manga/" + String(slug || "") + "/";
  for (let i = 0; i < arr.length && caps.length < TOPE_CAPS_SERIE; i++) {
    const c = arr[i];
    if (!c || typeof c !== "object" || !c.slug) continue;
    const num = String((c.number === undefined || c.number === null) ? "" : c.number).trim();
    const url = pre + String(c.slug) + "/";
    if (seen[url]) continue;
    seen[url] = 1;
    caps.push({ url: url, num: num || String(caps.length + 1) });
  }
  return caps.length ? caps : null;
}

// Un intento completo: derivar clave/vector y descifrar. Solo la
// contraseña correcta produce una lista válida; cualquier otra da
// puro ruido (el relleno no cuadra o el JSON no sale).
function msDesifrar(blob, clave, slug) {
  try {
    const ct = deB64(String((blob && blob.ct) || ""));
    const salt = msHexBytes(blob && blob.s);
    if (ct.length < 32 || ct.length % 16 !== 0 || salt.length !== 8) return null;
    const pw = msBytesDeStr(clave);
    const evp = msEvp(pw, salt);
    const ivs = [evp.iv];
    const ivBlob = msHexBytes(blob && blob.iv);
    if (ivBlob.length === 16) ivs.push(ivBlob);
    for (let k = 0; k < ivs.length; k++) {
      const dec = msQuitaRelleno(msAesCbcDec(evp.key, ivs[k], ct));
      if (!dec) continue;
      const caps = msCapsDeJson(msStrDeBytes(dec), slug);
      if (caps) return caps;
    }
  } catch (e) {
    log("MS descifrado: " + ((e && e.message) || e));
  }
  return null;
}

// Capítulos de una serie: el bloque cifrado de la página + la
// contraseña (la guardada → la conocida → candidatas del script del
// sitio, probadas una a una). Si ninguna abre la lista, se devuelve
// null y la persona recibe el aviso honesto.
async function msCaps(html, slug) {
  const blob = msBlobDe(html);
  if (!blob) return null;
  const claves = [];
  const guardada = getJson("msKey", "");
  if (guardada) claves.push(guardada);
  if (MS_CLAVE_FIJA) claves.push(MS_CLAVE_FIJA);
  for (let i = 0; i < claves.length; i++) {
    const caps = msDesifrar(blob, claves[i], slug);
    if (caps) return caps;
  }
  // El sitio cambió la contraseña: se buscan candidatas (literales
  // entre comillas) en su propio script y se prueban contra el
  // bloque cifrado. Si ya se acaba de fallar, no se martilla el
  // script en cada apertura (un toque por hora).
  const hacePoco = Date.now() - (getJson("msKeyFallo", 0) || 0) < 3600000;
  if (!hacePoco) {
    const base = claves.length;
    try {
      const js = await getHtmlDe(fuentePorId("mangasin"), "/js/ads2.js");
      const vistos = {};
      const re = /(['"])([^'"\r\n]{4,80})\1/g;
      let m;
      while ((m = re.exec(js)) !== null) {
        if (!vistos[m[2]]) { vistos[m[2]] = 1; claves.push(m[2]); }
        if (claves.length > 300) break;
      }
      log("MS candidatas del script: " + (claves.length - base));
    } catch (e) {
      log("MS script del sitio inalcanzable: " + ((e && e.message) || e));
    }
    for (let i = base; i < claves.length; i++) {
      const caps = msDesifrar(blob, claves[i], slug);
      if (caps) {
        setJson("msKey", claves[i]);
        log("MS contraseña renovada y guardada");
        return caps;
      }
    }
    setJson("msKeyFallo", Date.now());
  }
  return null;
}

// Tarjetas del catálogo de Mangas.in (/filterList): cada serie es un
// enlace a /manga/<slug> con la portada en un <img> (a veces dentro
// del enlace, a veces justo antes). El título puede venir como texto
// del enlace o en el alt de la imagen; la portada que falte se
// adivina por el slug (la guarda el propio tema del sitio).

// v0.4.15 — El valor de un atributo, con comillas dobles O simples: el
// sitio mezcla los dos estilos y un atributo con comillas simples es
// invisible para quien solo busque comillas dobles (el fallo del
// «1 página» del lector venía de ahí). Los nombres se prueban en
// orden: vale el primero que exista y no venga vacío.
function msAttrDe(tag, nombres) {
  for (let i = 0; i < nombres.length; i++) {
    const m = String(tag).match(new RegExp("\\b" + nombres[i] + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)')", "i"));
    if (m) return m[1] !== undefined ? m[1] : m[2];
  }
  return "";
}

function msCards(html, max) {
  const out = [];
  const seen = {};
  const re = /<a\b[^>]*href=(?:"([^"]*[/]manga[/][a-z0-9-]+(?:[/])?)"|'([^']*[/]manga[/][a-z0-9-]+(?:[/])?)')[^>]*>([\s\S]{0,800}?)<\/a>/gi;
  let m;
  while ((m = re.exec(html)) !== null && out.length < max) {
    const href = m[1] !== undefined ? m[1] : m[2];
    const mm = href.match(/[/]manga[/]([a-z0-9-]+)/i);
    if (!mm) continue;
    const url = "/ms/manga/" + mm[1] + "/";
    const inner = m[3];
    let title = clean(inner.replace(/<[^>]*>/g, " "));
    if (title.length > 120) title = "";
    if (/^(manga|manhwa|manhua|leer)$/i.test(title)) title = "";
    let poster = "";
    const im = inner.match(/<img\b[^>]*>/i);
    const tag = im ? im[0] : "";
    let deAlt = false;
    if (tag) {
      const p = msAttrDe(tag, ["data-background-image", "data-cfsrc", "data-lazy-src", "data-src", "src"]);
      if (p) poster = msAbs(p);
      if (!title) {
        const a = msAttrDe(tag, ["alt"]);
        if (a) { title = clean(a).replace(/^portada de\s+/i, ""); deAlt = true; }
      }
    }
    if (!poster) {
      const antes = html.slice(Math.max(0, m.index - 400), m.index);
      const ims = antes.match(/<img\b[^>]*>/gi) || [];
      const ult = ims.length ? ims[ims.length - 1] : "";
      if (ult) {
        // La portada de OTRA tarjeta no se roba: si entre esa imagen
        // y este enlace se cuela otro enlace, la imagen era de la
        // tarjeta anterior (y la de esta, si el sitio no la trajo,
        // la adivina el slug, que el propio tema guarda siempre igual).
        const medio = antes.slice(antes.lastIndexOf(ult) + ult.length);
        const p2 = msAttrDe(ult, ["data-background-image", "data-cfsrc", "data-lazy-src", "data-src", "src"]);
        if (p2 && !/<a\b/i.test(medio) && !/no-image|placeholder|logo|banner|avatar|icon/i.test(p2)) poster = msAbs(p2);
      }
    }
    if (poster && /no-image|placeholder|logo|banner|avatar|icon/i.test(poster)) poster = "";
    const c = seen[url];
    if (!c) {
      seen[url] = { url: url, title: title || mm[1], poster: poster, slug: mm[1], alt: deAlt && !!title };
      out.push(seen[url]);
    } else {
      // El título del texto del enlace manda sobre el del alt de la
      // imagen (el alt viene en minúsculas a veces).
      if (title && (!c.title || c.title === c.slug || c.alt)) { c.title = title; c.alt = deAlt && !!title; }
      if (poster && !c.poster) c.poster = poster;
    }
  }
  for (let i = 0; i < out.length; i++) {
    if (!out[i].poster) out[i].poster = msCover(out[i].slug);
    delete out[i].slug;
    delete out[i].alt;
  }
  log("MS tarjetas: " + out.length);
  return out;
}

// v0.4.18 — Las populares de la PORTADA del sitio: esa página sí carga
// (quinta prueba: la ventanita la mostró completa) y trae su propia
// sección de populares. Se busca la zona «populares» y se leen las
// tarjetas de ahí; si la marca no apareciera, se lee la página entera.
function msPopularesHome(h, max) {
  h = String(h || "");
  const pos = h.search(/populares/i);
  const zona = pos >= 0 ? h.slice(pos, pos + 60000) : h;
  let out = msCards(zona, max || 20);
  if (!out.length) out = msCards(h, max || 20);
  log("MS populares de portada: " + out.length);
  return out;
}

// v0.4.86 — «Últimas actualizaciones» de la portada de Mangas.in (la casa
// hoy vive en m440.in): las series recién actualizadas, cada una con su
// portada (la miniatura /uploads/manga/<slug>/cover/… del propio bloque)
// y el número del capítulo recién subido (el enlace /manga/<slug>/<num>-…;
// el primero de cada grupo es el más nuevo). Parser PROPIO: msCards
// también captura los enlaces de capítulo (su href arranca igual) y sus
// textos («#325. Capítulo 325») pisarían los títulos; aquí solo entran
// enlaces de SERIE (el href termina en el slug) y se deduplica por slug.
function msActualizadosHome(h, max) {
  h = String(h || "");
  const pos = h.search(/últimas actualizaciones/i);
  const zona = pos >= 0 ? h.slice(pos, pos + 150000) : h;
  const out = [], visto = {};
  const re = /<a\b[^>]*href=(?:"([^"]*[/]manga[/][a-z0-9-]+(?:[/])?)"|'([^']*[/]manga[/][a-z0-9-]+(?:[/])?)')[^>]*>([\s\S]{0,300}?)<\/a>/gi;
  let m;
  while ((m = re.exec(zona)) !== null && out.length < (max || 24)) {
    const href = m[1] !== undefined ? m[1] : m[2];
    const mm = href.match(/[/]manga[/]([a-z0-9-]+)/i);
    if (!mm || visto[mm[1]]) continue;
    const title = clean((m[3] || "").replace(/<[^>]*>/g, " "));
    if (!title || title.length > 120) continue;
    // La portada: la miniatura de cover más cercana ANTES del enlace
    // (el bloque del widget la trae encima); si no, la adivina msCover,
    // que sabe dónde guarda el tema la portada de cada slug.
    const antes = zona.slice(Math.max(0, m.index - 1200), m.index);
    const ims = antes.match(/<img\b[^>]*>/gi) || [];
    let poster = "";
    for (let k = ims.length - 1; k >= 0 && !poster; k--) {
      const p = msAttrDe(ims[k], ["src", "data-src", "data-lazy-src", "data-cfsrc", "data-background-image"]);
      if (p && /uploads[/]manga[/][a-z0-9-]+[/]cover/i.test(p)) poster = msAbs(p);
    }
    // El capítulo recién subido: el primer enlace de capítulo DESPUÉS.
    const luego = zona.slice(m.index + m[0].length, m.index + m[0].length + 3000);
    const mc = luego.match(new RegExp("[/]manga[/]" + mm[1] + "[/](\\d+(?:[.]\\d+)?)-[a-z0-9-]+", "i"));
    visto[mm[1]] = 1;
    out.push({ url: "/ms/manga/" + mm[1] + "/", title: title,
      poster: poster || msCover(mm[1]), label: mc ? "Cap. " + mc[1] : "" });
  }
  if (!out.length) {
    // Respaldo honesto: si el parser propio no pescó nada (el tema
    // cambió su HTML), msCards sobre la página entera igual trae las
    // series de la portada; el log deja la huella para afinar con datos.
    const alt = msCards(h, max || 24);
    log("MS actualizados: respaldo msCards: " + alt.length);
    return alt;
  }
  log("MS actualizados de portada: " + out.length);
  return out;
}

// El buscador de Mangas.in es un servicio JSON (/search?q=…):
// devuelve sugerencias {value: título, data: slug}. El sitio exige
// al menos 3 caracteres: con menos no responde nada.
async function msBuscar(q) {
  const qq = String(q || "").trim();
  if (qq.length < 3) return [];
  const txt = await getHtmlDe(fuentePorId("mangasin"), "/search?q=" + encodeURIComponent(qq));
  let j = null;
  try { j = JSON.parse(txt); } catch (e) {
    log("MS búsqueda sin JSON (" + txt.length + "): " + txt.slice(0, 80));
    return [];
  }
  // El sitio devuelve la LISTA PLANA [{value,data}]; otras veces la
  // trae envuelta ({suggestions:[…]}): se aceptan las dos formas.
  const sug = Array.isArray(j) ? j : (j && (j.suggestions || j.data)) || [];
  const out = [];
  for (let i = 0; i < sug.length && out.length < 30; i++) {
    const s = sug[i];
    if (!s || !s.data || !s.value) continue;
    out.push({ url: "/ms/manga/" + s.data + "/", title: clean(s.value), poster: msCover(s.data) });
  }
  log("MS búsqueda «" + qq + "»: " + out.length);
  return out;
}

// El catálogo (/filterList) ordena por visitas o por nombre. Si el
// sitio le contesta con su revisión (el 403 de la prueba real en el
// teléfono), las mismas tarjetas se sirven del catálogo público de
// siempre (/manga-list, la página enlazada en el propio sitio) — sin
// orden por visitas, pero de verdad.
// v0.8.16 — LA BÚSQUEDA AVANZADA DE MANGAS.IN: su página
// /advanced-search trae los filtros de verdad del catálogo (género,
// estado y tipo) en selects categories[]/status[]/types[] — la misma
// receta de la extensión de referencia de la casa: las opciones se
// leen para los desplegables y el resultado filtrado se pide por POST
// a /advSearchFilter con el _token fresco de la página (params, page,
// _token). Sin filtros el catálogo sigue siendo la filterList de
// siempre con su orden.
function msOpcionesDe(html, campo) {
  const h = String(html || "");
  const sel = h.match(new RegExp("<select[^>]*name=[\"']" + campo + "\\[\\][\"'][^>]*>([\\s\\S]*?)</select>", "i"));
  if (!sel) return [];
  const out = [];
  const re = /<option[^>]*value=["']([^"']*)["'][^>]*>([\s\S]*?)<\/option>/gi;
  let m;
  while ((m = re.exec(sel[1]))) {
    const v = m[1].trim();
    const t = clean(String(m[2]).replace(/<[^>]*>/g, " "));
    if (v && t && t.toLowerCase() !== "any" && t.toLowerCase() !== "cualquiera") out.push([v, t]);
  }
  return out;
}

// Las opciones guardadas (una semana de vida) para los desplegables.
function msGuardarOpciones(html) {
  const cats = msOpcionesDe(html, "categories");
  const estados = msOpcionesDe(html, "status");
  const tipos = msOpcionesDe(html, "types");
  if (cats.length || estados.length || tipos.length) {
    setJson("msCats", { ts: Date.now(), cats: cats, estados: estados, tipos: tipos });
    log("MS opciones adv guardadas: " + cats.length + " géneros, " + estados.length + " estados, " + tipos.length + " tipos");
    return true;
  }
  return false;
}

function msOpciones() {
  const c = getJson("msCats", null);
  return (c && typeof c === "object") ? c : { ts: 0, cats: [], estados: [], tipos: [] };
}

function msGeneros() {
  const base = [["", "Todos los géneros"]];
  const c = msOpciones();
  for (let i = 0; i < (c.cats || []).length && i < 80; i++) base.push([c.cats[i][0], c.cats[i][1]]);
  return base;
}

function msEstados() {
  const base = [["", "Cualquier estado"]];
  const c = msOpciones();
  for (let i = 0; i < (c.estados || []).length && i < 40; i++) base.push([c.estados[i][0], c.estados[i][1]]);
  return base;
}

function msTipos() {
  const base = [["", "Cualquier tipo"]];
  const c = msOpciones();
  for (let i = 0; i < (c.tipos || []).length && i < 40; i++) base.push([c.tipos[i][0], c.tipos[i][1]]);
  return base;
}

// Cabeceras de la casa para el POST de la búsqueda avanzada: las
// mismas de getHtmlDe (movil, referer y la galleta de acceso si la
// hay, amarrada a su User-Agent).
function msHdrsAdv() {
  const f = fuentePorId("mangasin");
  const hdrs = { Accept: "text/html", "Accept-Language": "es-419,es;q=0.9",
    "User-Agent": UA_MOVIL, Referer: f.base + "/" };
  const g = getJson("msCookies", null);
  if (g && typeof g === "object") {
    const par = [];
    for (const k in g) if (g[k]) par.push(k + "=" + g[k]);
    if (par.length) {
      hdrs.Cookie = par.join("; ");
      const ua = getJson("msUA", "");
      if (ua) hdrs["User-Agent"] = ua;
    }
  }
  return hdrs;
}

// v0.8.17 — la página de búsqueda avanzada de Mangas.in CON RESPALDO:
// en el teléfono el GET directo de /advanced-search cae en la revisión
// de Cloudflare (por eso los desplegables de Género/Estado/Tipo nunca
// llegaban y el catálogo solo dibujaba «Orden»), mientras las páginas
// del catálogo SÍ viajan por la ventanita de rescate. Ahora la
// avanzada usa LA MISMA receta: primero el GET directo y, si el sitio
// la bloquea, la ventanita abre /advanced-search (la persona pasa la
// revisión una vez, la galleta queda guardada y las opciones también).
async function msPagAdv(f, manual) {
  try {
    return await getHtmlDe(f, "/advanced-search");
  } catch (e) {
    log("MS adv directa falló (" + ((e && e.message) || e) + "): ventanita de rescate");
  }
  const res = await msVentanaRescate(f, manual !== false, "/advanced-search");
  if (res && res.html && res.html.length > 500) return res.html;
  throw kino.error("network", "sin página avanzada", {
    userMessage: "Mangas.in no entregó su página de búsqueda avanzada: prueba en un rato." });
}

// El catálogo FILTRADO de Mangas.in: POST a /advSearchFilter con los
// filtros elegidos y el _token fresco de /advanced-search (el token
// vive poco: se pide en cada búsqueda, como hace la extensión de
// referencia). La respuesta es la misma lista de tarjetas de siempre.
async function msAdvSearch(cat, page1) {
  const f = fuentePorId("mangasin");
  // v0.8.17 — la avanzada viaja por msPagAdv: directo y, si el sitio
  // la bloquea, la ventanita de rescate (la galleta que deja sirve
  // para el POST de abajo).
  const html = await msPagAdv(f, true);
  const tm = String(html || "").match(/['_"]_token['"]\s*:\s*['"]([0-9A-Za-z]+)['"]/);
  if (!tm) {
    throw kino.error("network", "sin _token", {
      userMessage: "Mangas.in no entregó su página de búsqueda avanzada: prueba en un rato." });
  }
  // Las opciones se refrescan al vuelo (la página ya está en la mano).
  try { msGuardarOpciones(html); } catch (e) { log("MS opciones adv: " + ((e && e.message) || e)); }
  // El «params» del POST: los filtros elegidos, codificados como query.
  let params = "";
  if (cat && cat.genre) params += (params ? "&" : "") + "categories%5B%5D=" + encodeURIComponent(cat.genre);
  if (cat && cat.status) params += (params ? "&" : "") + "status%5B%5D=" + encodeURIComponent(cat.status);
  if (cat && cat.type) params += (params ? "&" : "") + "types%5B%5D=" + encodeURIComponent(cat.type);
  const r = await kino.fetch(f.base + "/advSearchFilter", {
    method: "POST",
    headers: msHdrsAdv(),
    body: { form: { params: params, page: String(page1 || 1), _token: tm[1] } },
  });
  if (!r.ok) {
    log("MS advSearchFilter → HTTP " + r.status);
    throw kino.error("network", "HTTP " + r.status, {
      userMessage: "Mangas.in no quiso filtrar el catálogo ahora (HTTP " + r.status + "). Prueba en un rato." });
  }
  const cuerpo = await r.text();
  log("MS advSearchFilter ok: " + cuerpo.length + " chars");
  const items = msCards(cuerpo, CAT_POR_PAG);
  return { items: items, mas: items.length > 0 };
}

async function msCatalog(cat, page1) {
  const f = fuentePorId("mangasin");
  // v0.8.16 — con un filtro puesto (género, estado o tipo) el catálogo
  // viaja por la BÚSQUEDA AVANZADA de la casa; sin filtros sigue
  // siendo la filterList de siempre con su orden.
  if (cat && (cat.genre || cat.status || cat.type)) return await msAdvSearch(cat, page1);
  // v0.8.16 — las opciones de los desplegables se refrescan solas
  // (una semana de vida): se piden de la página de búsqueda avanzada
  // solo cuando hace falta, sin ventanita (falla blanda: si la página
  // no llega, el catálogo abre igual y los desplegables esperan).
  try {
    const c = msOpciones();
    if (!c.ts || Date.now() - c.ts > 604800000) {
      // v0.8.17 — con respaldo de ventanita: sin esto, el teléfono con
      // el sitio cerrado nunca cacheaba las opciones y los
      // desplegables no aparecían.
      const h = await msPagAdv(f, true);
      msGuardarOpciones(h);
    }
  } catch (e) { log("MS opciones adv (catálogo): " + ((e && e.message) || e)); }
  const orden = (cat && cat.order) === "name" ? "name" : "views";

  // v0.4.19 — el catálogo rescatado en la ventanita se guarda 30 min:
  // si las listas siguen cerradas, la próxima entrada al catálogo sale
  // del almacén, sin repetir intentos ni abrir otra ventanita. Y si la
  // galleta ya demostró no abrir estas puertas, no se martilla con
  // reintentos vanos: directo a la ventanita.

  const clave = "msCat:" + orden + ":" + page1;
  const inutil = msGalletaInutilFresca();

  const cache = getJson(clave, null);
  if (cache && Array.isArray(cache.items) && cache.items.length &&
      Date.now() - (cache.ts || 0) < 1800000 && (inutil || !getJson("msCookies", null))) {
    log("MS catálogo desde caché de rescate: " + cache.items.length);
    return { items: cache.items, mas: true };
  }
  let html = "";
  if (inutil) {
    // La galleta ganada no sirve (probado en vivo): la página sale de
    // la ventanita y punto — los seis intentos de siempre solo gastan
    // doce segundos de la persona.
    const res = await msVentanaRescate(f, true, "/manga-list?page=" + page1);
    if (res && res.html) {
      html = res.html;
      log("MS catálogo desde la ventana de rescate");
    } else if (res && res.galleta) {
      try {
        html = await getHtmlDe(f, "/filterList?page=" + page1 + "&sortBy=" + orden +
          "&asc=" + (orden === "name" ? "true" : "false"));
      } catch (e3) {
        log("MS catálogo tras revisión: " + ((e3 && e3.message) || e3));
        setJson("msGalletaInutil", Date.now());
        throw e3;
      }
    } else {
      throw kino.error("network", "HTTP 403", {
        userMessage: "La ventanita no entregó la página del catálogo. Vuelve a entrar al catálogo en un rato.",
      });
    }
  } else try {
    html = await getHtmlDe(f, "/filterList?page=" + page1 + "&sortBy=" + orden +
      "&asc=" + (orden === "name" ? "true" : "false"));
  } catch (e) {
    log("MS catálogo filterList bloqueado (" + ((e && e.message) || e) + "): probando /manga-list");
    try {
      html = await getHtmlDe(f, "/manga-list?page=" + page1);
    } catch (e2) {
      // v0.4.18 — también el catálogo público cerrado: la ventana de
      // rescate abre ESTA página bloqueada (las listas), con dos redes:
      // el HTML que Kino entrega de la página cargada, y si el sitio
      // pidió revisión allí, la galleta para reintentar.
      log("MS catálogo /manga-list también bloqueado (" + ((e2 && e2.message) || e2) + ")");
      // v0.4.19 — con galleta en la mano y las puertas aún cerradas,
      // queda anotado: esta galleta no abre las listas.
      if (getJson("msCookies", null)) setJson("msGalletaInutil", Date.now());
      const res = await msVentanaRescate(f, true, "/manga-list?page=" + page1);
      if (res && res.html) {
        html = res.html;
        log("MS catálogo desde la ventana de rescate");
      } else if (res && res.galleta) {
        try {
          html = await getHtmlDe(f, "/filterList?page=" + page1 + "&sortBy=" + orden +
            "&asc=" + (orden === "name" ? "true" : "false"));

        } catch (e3) {
          log("MS catálogo tras revisión: " + ((e3 && e3.message) || e3));
          setJson("msGalletaInutil", Date.now());
          throw e3;
        }
      } else throw e2;
    }
  }
  const items = msCards(html, CAT_POR_PAG);
  // v0.4.19 — lo rescatado se guarda: 30 minutos de catálogo sin
  // ventanita y sin intentos.
  if (items.length) setJsonCache(clave, { ts: Date.now(), items: items });
  return { items: items, mas: items.length > 0 };
}

// Metadatos de la página de una serie: título, sinopsis y portada.
// v0.4.15 — el título sale de la cabecera del tema oficial
// (.listmanga-header o .widget-title, en ese orden): el respaldo
// genérico de antes agarraba el primer <h1> de la página, que es el
// LOGO del sitio — por eso TODAS las series salían como «M440.in».
function msMeta(html, slug) {
  const h = String(html || "");
  const pick = (re) => { const m = h.match(re); return m ? clean(m[1]) : ""; };
  let title = "";
  // 1) La cabecera del tema: un bloque listmanga-header con el título
  //    dentro (en un <h1>/<h2> o como texto directo).
  const hTem = h.match(/class="[^"]*listmanga-header[^"]*"[^>]*>([\s\S]{2,1600}?)<\/div>/i);
  if (hTem) {
    const inH = hTem[1].match(/<h[1-3]\b[^>]*>([\s\S]{2,300}?)<\/h[1-3]>/i);
    if (inH) title = clean(inH[1].replace(/<[^>]*>/g, " "));
    else {
      const tx = hTem[1].replace(/<[^>]*>/g, "\n");
      const l1 = tx.split("\n").map(function (x) { return clean(x); }).filter(Boolean)[0];
      if (l1) title = l1;
    }
  }

  // 2) La otra forma del tema: un encabezado con clase widget-title.
  if (!title) {
    const hWid = h.match(/<h[1-3]\b[^>]*class="[^"]*widget-title[^"]*"[^>]*>([\s\S]{2,300}?)<\/h[1-3]>/i);
    if (hWid) title = clean(hWid[1].replace(/<[^>]*>/g, " "));
  }
  // 3) La etiqueta og:title del sitio.
  if (!title) title = pick(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/i) ||
    pick(/<meta[^>]*content="([^"]*)"[^>]*property="og:title"/i);
  // 4) Último recurso: cualquier <h1>/<h2> que NO sea el logo del sitio.
  if (!title) {
    const h1s = h.match(/<h[12]\b[^>]*>([\s\S]{2,200}?)<\/h[12]>/gi) || [];
    for (let i = 0; i < h1s.length && !title; i++) {
      const t = clean(h1s[i].replace(/<[^>]*>/g, " "));
      if (t && !/m440\.in/i.test(t) && !/^mangas?\.?\s*in$/i.test(t)) title = t;
    }
  }
  title = title.replace(/\s*[|–—]+\s*(mangas[.]in|m440[.]in).*$/i, "").trim();
  if (/^(?:mangas?\.?\s*in|m440\.in)$/i.test(title)) title = "";
  let poster = "";
  // La portada: entre las img-responsive de la página, la que apunte
  // al /cover/ del tema (la receta del tema oficial); de no estar, la
  // primera que no sea adorno. La de relleno (no-image) no vale.
  const ims = h.match(/<img\b[^>]*img-responsive[^>]*>/gi) || [];
  for (let i = 0; i < ims.length && !poster; i++) {
    const u = msAttrDe(ims[i], ["data-background-image", "data-cfsrc", "data-lazy-src", "data-src", "src"]);
    if (u && /cover/i.test(u) && !/no-image|placeholder/i.test(u)) poster = msAbs(u);
  }
  for (let i = 0; i < ims.length && !poster; i++) {
    const u = msAttrDe(ims[i], ["data-background-image", "data-cfsrc", "data-lazy-src", "data-src", "src"]);
    if (u && !/no-image|placeholder|logo|banner|icon|avatar/i.test(u)) poster = msAbs(u);
  }
  if (!poster) poster = pick(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/i) ||
    pick(/<meta[^>]*content="([^"]*)"[^>]*property="og:image"/i);
  if (!poster || /no-image|placeholder/i.test(poster)) poster = msCover(slug);
  let overview = "";
  const well = h.match(/class="[^"]*well[^"]*"[^>]*>([\s\S]{0,4000}?)<\/div>/i);
  if (well) overview = clean(well[1].replace(/<h[1-6][^>]*>[\s\S]*?<\/h[1-6]>/gi, " ").replace(/<[^>]*>/g, " "));
  if (!overview) overview = pick(/<meta[^>]*name="description"[^>]*content="([^"]*)"/i) ||
    pick(/<meta[^>]*content="([^"]*)"[^>]*name="description"/i);
  // v0.4.81 — géneros: enlaces a /manga-list/category/<slug> en la
  // ficha (verificado en vivo): label del propio enlace.
  const generos = generosDeAnclas(h, "manga-list[/]category[/]");
  return { title: title || "Serie", poster: poster, overview: overview.slice(0, 600), generos: generos };
}

// La serie completa: metadatos + capítulos (la lista cifrada). Si la
// lista no se puede abrir, se devuelve el aviso honesto en vez de
// fingir una serie vacía.
async function msSerie(url) {
  const f = fuentePorId("mangasin");
  const slug = msSlugDe(url);
  if (!slug) return { meta: { title: "Serie", poster: "", overview: "" }, chapters: [], aviso: "Esa serie de Mangas.in no tiene una dirección válida." };
  const html = await getHtmlDe(f, "/manga/" + slug);
  const meta = msMeta(html, slug);
  const caps = await msCaps(html, slug);
  if (!caps) {
    // El aviso DISTINGUE los dos casos (se ve en el Registro):
    // bloque presente pero indescifrable = el sitio cambió la llave;
    // bloque ausente = la revisión del sitio tapando la página.
    const blob = msBlobDe(html);
    log("MS sin capítulos para " + url + " (bloque " + (blob ? "cifrado presente" : "ausente") + ")");
    return { meta: meta, chapters: [], aviso: blob
      ? "Mangas.in trae su lista de capítulos cifrada y esta vez no pude abrirla: el sitio cambió su llave. Mándame una captura del Registro y la renuevo."
      : "Mangas.in no entregó la página de esta serie con su lista (parece su revisión anti-robot tapándola). Prueba de nuevo en un rato y, si sigue igual, mándame una captura del Registro." };
  }
  caps.sort(function (a, b) {
    const fa = parseFloat(a.num), fb = parseFloat(b.num);
    if (isFinite(fa) && isFinite(fb) && fa !== fb) return fa - fb;
    return String(a.num).localeCompare(String(b.num));
  });
  log("MS capítulos: " + caps.length);
  return { meta: meta, chapters: caps.slice(0, MAX_CAPS_MS) };
}

// Las páginas del capítulo: las <img> de la zona «#all» del lector del
// tema (con clase img-responsive), respetando el orden del sitio.
// v0.4.15 — tres arreglos de la prueba real: (1) los atributos pueden
// venir con comillas simples y el rastreo de antes solo veía dobles
// (de ahí el «1 página» que además no cargaba); (2) la dirección falsa
// «https://<base64>» de los capítulos viejos guarda la dirección real
// codificada porcentaje a porcentaje — se destapa y se descodifica las
// dos veces, como hacen las apps que leen el sitio; (3) el loading.gif
// del tema (el src de relleno mientras carga) ya no se cuela por
// página: la dirección de datos (data-src) manda sobre la de relleno.
function imgsMS(html) {
  const h = String(html || "");
  let zona = h;
  const iAll = h.search(/id=(?:"all"|'all')/i);
  if (iAll >= 0) zona = h.slice(iAll);
  const out = [];
  const seen = {};
  const re = /<img\b[^>]*>/gi;
  let m;
  let nImgs = 0;
  let nResp = 0;
  while ((m = re.exec(zona)) !== null && out.length < 250) {
    const tag = m[0];
    nImgs++;
    const resp = /img-responsive/i.test(tag);
    if (resp) nResp++;
    // La dirección de datos primero (la que el tema carga de verdad);
    // el src de puro relleno, al final.
    let u = msAttrDe(tag, ["data-src", "data-lazy-src", "data-background-image", "data-cfsrc", "src"]).trim();
    if (!u || /^data:/i.test(u)) continue;
    // Capítulo viejo: «https://» falso + base64 de la dirección real
    // (de Blogspot) codificada porcentaje a porcentaje.
    if (/^https?:\/\/[A-Za-z0-9+/_=-]{20,8192}$/.test(u)) {
      try {
        const dec = msStrDeBytes(deB64(u.replace(/^https?:\/\//, "")));
        if (dec) {
          let d2 = dec;
          try { d2 = decodeURIComponent(dec); } catch (e) { d2 = dec; }
          if (/^https?:\/\//i.test(d2) || /^https?%/i.test(dec)) u = d2;
        }
      } catch (e) { }
    }
    if (!/^https?:/i.test(u)) u = msAbs(u);
    // Página de verdad: la marca del tema (/chapters/, donde guarda
    // TODAS las páginas de sus capítulos) o el Blogspot de los
    // capítulos viejos. Anillos de anuncios y logos se quedan fuera.
    if (!/\/chapters\/|\.bp\.blogspot\.com/i.test(u)) continue;
    if (seen[u] || /loading\.gif|logo|banner|icon|avatar|placeholder|1x1/i.test(u)) continue;
    seen[u] = 1;
    out.push(u);
  }
  // v0.4.17 — todas las casas donde viven las páginas del capítulo
  // (la cuarta prueba real solo anotaba la primera; los capítulos
  // fallidos no decían dónde vivían sus imágenes).
  const hosts = {};
  for (let i = 0; i < out.length; i++) hosts[out[i].replace(/^https?:\/\//, "").split("/")[0]] = 1;
  log("MS lector: " + out.length + " páginas [" + Object.keys(hosts).join(", ") + "] (" +
    nResp + " resp de " + nImgs + " imgs en la zona)");
  return out;
}

// --------------------------------------- dimensiones de las páginas
// El contrato del Image (kino.d.ts de la galería oficial) solo admite
// width/height de una escala fija de tamaños, y el Image SIEMPRE
// rellena su caja recortando lo que sobre (cover): una página solo se
// ve entera si su caja tiene la proporción de la imagen. Las páginas
// del sitio no traen dimensiones en el HTML: se leen de los
// WebP, la cabecera del GIF) con kino.fetch + maxBytes, y se guardan en
// kino.storage para no volver a medirlas. Kino acepta 60 peticiones por
// llamada: se miden 50 por evento y las que falten las mide un
// temporizador (dimsTick) mientras se lee. Patrón del lector de
// Yuri Online, que funciona en este mismo teléfono.

const DIMS_BATCH = 50;
const DIMS_TOPE = 600;

function deB64(s) {
  const ABC = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const out = [];
  let acc = 0, bits = 0;
  for (let i = 0; i < s.length; i++) {
    const v = ABC.indexOf(s.charAt(i));
    if (v < 0) continue;
    acc = (acc * 64) + v;
    bits += 6;
    if (bits >= 8) { bits -= 8; out.push((acc >> bits) & 0xFF); acc = acc % Math.pow(2, bits); }
  }
  return out;
}

function dimsDeBytes(b) {
  if (!Array.isArray(b) || b.length < 12) return null;
  if (b[0] === 0xFF && b[1] === 0xD8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xFF) { i++; continue; }
      const m = b[i + 1];
      if (m === 0x01 || (m >= 0xD0 && m <= 0xD9)) { i += 2; continue; }
      const len = (b[i + 2] << 8) | b[i + 3];
      if (m >= 0xC0 && m <= 0xCF && m !== 0xC4 && m !== 0xC8 && m !== 0xCC) {
        return { w: (b[i + 7] << 8) | b[i + 8], h: (b[i + 5] << 8) | b[i + 6] };
      }
      if (m === 0xDA) break;
      i += 2 + len;
    }
    return null;
  }
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4E && b[3] === 0x47) {
    return { w: (b[16] << 24) | (b[17] << 16) | (b[18] << 8) | b[19],
      h: (b[20] << 24) | (b[21] << 16) | (b[22] << 8) | b[23] };
  }
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46) {
    return { w: b[6] | (b[7] << 8), h: b[8] | (b[9] << 8) };
  }
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 &&
      b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) {
    const tag = String.fromCharCode(b[12], b[13], b[14], b[15]);
    if (tag === "VP8X" && b.length > 29) {
      return { w: 1 + (b[24] | (b[25] << 8) | (b[26] << 16)),
        h: 1 + (b[27] | (b[28] << 8) | (b[29] << 16)) };
    }
    if (tag === "VP8 " && b.length > 29 && b[23] === 0x9D && b[24] === 0x01 && b[25] === 0x2A) {
      return { w: b[26] | (b[27] << 8), h: b[28] | (b[29] << 8) };
    }
    if (tag === "VP8L" && b.length > 25 && b[20] === 0x2F) {
      const v = b[21] | (b[22] << 8) | (b[23] << 16) | (b[24] << 24);
      return { w: 1 + (v & 0x3FFF), h: 1 + ((v >>> 14) & 0x3FFF) };
    }
    return null;
  }
  return null;
}

function hashUrl(u) {
  let h = 5381;
  for (let i = 0; i < u.length; i++) h = ((h * 33) + u.charCodeAt(i)) >>> 0;
  return ("0000000" + h.toString(16)).slice(-8);
}

function dimsTodas() { return getJson("dims", {}); }

function dimPut(nuevos) {
  try {
    const all = dimsTodas();
    for (let i = 0; i < nuevos.length; i++) all[nuevos[i][0]] = nuevos[i][1];
    const ks = Object.keys(all);
    if (ks.length > DIMS_TOPE) {
      for (let i = 0; i < ks.length - DIMS_TOPE; i++) delete all[ks[i]];
    }
    setJsonCache("dims", all);
  } catch (e) { log("dims: " + e); }
}

// v0.4.16 — Las imágenes de Mangas.in (y las viejas de Blogspot) se
// piden con cara de navegador: el sitio les niega el paso a las
// peticiones desnudas (Referer de la casa, disfraz de navegador —el
// mismo que ganó la galleta, si ya se ganó— y la galleta misma). Y si
// una no baja, el Registro anota el PORQUÉ una sola vez por imagen:
// permiso, 403, conexión cortada… con eso se afina, no se adivina.
const msImgFalladas = {};
async function dimsDeImagen(url) {
  const u = String(url || "");
  try {
    const ops = { maxBytes: 16384, timeoutMs: 5000 };
    // v0.4.105 — las casas que niegan el paso a las peticiones desnudas
    // se miden presentándose (la misma cabecera que usa el pintor).
    const hh18 = imgHeadersDeUrl(u);
    if (hh18) ops.headers = Object.assign({
      Accept: "image/webp,image/apng,image/*,*/*;q=0.8" }, hh18);
    if (/m440\.in|bp\.blogspot\.com/i.test(u)) {
      ops.headers = {
        Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
        "User-Agent": getJson("msUA", "") || UA_MOVIL,
        Referer: MS_BASE + "/",
      };
      const g = getJson("msCookies", null);
      if (g && typeof g === "object") {
        const par = [];
        for (const k in g) if (g[k]) par.push(k + "=" + g[k]);
        if (par.length) ops.headers.Cookie = par.join("; ");
      }
    }
    // v0.4.28 — ManhwaWeb mide sus imágenes presentándose igual (su casa
    // img1mw/img2mw niega a los pedidos desnudos): el lector las DIBUJA
    // con el pintor, que no puede presentarse — de ahí la ventanita.
    if (/img[12]mw[.]xyz/i.test(u)) {
      ops.headers = {
        Accept: "image/webp,image/apng,image/*,*/*;q=0.8",
        "User-Agent": UA_MOVIL,
        Referer: MW_BASE + "/",
      };
    }
    const r = await kino.fetch(url, ops);
    if (!r.ok) {
      // v0.4.17 — el porqué de CADA imagen que no baje, de cualquier
      // casa (la cuarta prueba real mostró capítulos que fallaban sin
      // dejar rastro porque el diagnóstico solo miraba a Mangas.in).
      if (!msImgFalladas[u]) {
        msImgFalladas[u] = 1;
        log("dims imagen HTTP " + r.status + " (" + u.replace(/^https?:\/\//, "").split("/")[0] + "): " + u.slice(0, 120));
      }
      return null;
    }
    const d = dimsDeBytes(deB64(r.base64()));
    return d && d.w > 0 && d.h > 0 ? d : null;
  } catch (e) {
    if (!msImgFalladas[u]) {
      msImgFalladas[u] = 1;
      log("dims imagen no bajó (" + u.replace(/^https?:\/\//, "").split("/")[0] + "): " + ((e && e.message) || e));
    }
    return null;
  }
}

// Mide hasta DIMS_BATCH páginas sin dimensiones (el caché primero) y
// guarda las nuevas. Devuelve cuántas quedan medidas en total.
async function medirImagenes(images, presupuesto) {
  const t0 = Date.now();
  const cache = dimsTodas();
  const pend = [];
  let listas = 0;
  for (let i = 0; i < images.length; i++) {
    const im = images[i];
    if (im.w > 0 && im.h > 0) { listas++; continue; }
    const c = cache[hashUrl(im.url)];
    if (Array.isArray(c) && c[0] > 0 && c[1] > 0) { im.w = c[0]; im.h = c[1]; listas++; continue; }
    pend.push(im);
  }
  const nuevas = [];
  let hechas = 0;
  for (let i = 0; i < pend.length && hechas < DIMS_BATCH; i += 12) {
    if (Date.now() - t0 > (presupuesto || 9000)) break;
    const fin = Math.min(pend.length, i + 12, i + DIMS_BATCH - hechas);
    const lote = pend.slice(i, fin);
    hechas += lote.length;
    const rs = await Promise.all(lote.map((im) => dimsDeImagen(im.url).catch(() => null)));
    for (let j = 0; j < lote.length; j++) {
      const d = rs[j];
      if (d) {
        lote[j].w = d.w;
        lote[j].h = d.h;
        listas++;
        nuevas.push([hashUrl(lote[j].url), [d.w, d.h]]);
      }
    }
  }
  if (nuevas.length) dimPut(nuevas);
  log("dims: " + listas + " de " + images.length + " medidas");
  return listas;
}

// ------------------------------------------------------------- interfaz

function loadingTree(msg) {
  // v0.4.33 — skeleton: mientras llega la serie o el catálogo, un
  // marcador de lugar con la FORMA del contenido (portadas y líneas,
  // en el color atenuado de Kino con su pulso suave) se lee mejor
  // que un molinillo suelto. Con wrap las cuatro tarjetas se reparten
  // solas: dos por fila en el teléfono, las cuatro en la TV.
  return { type: "Column", padding: 16, gap: 12, children: [
    { type: "Row", gap: 8, wrap: true, children: [0, 1, 2, 3].map((i) => (
      { type: "Skeleton", shape: "card", width: 110, key: "sk" + i })) },
    { type: "Text", text: msg || "Cargando…", textEn: "Loading…", color: "muted" },
  ] };
}

function errorTree(msg) {
  return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
    { type: "Icon", name: "error", color: "muted" },
    { type: "Text", text: msg || "No se pudo cargar.", textEn: "Could not load.", color: "muted" },
    { type: "ElevatedButton", icon: "refresh", labelText: "Reintentar", labelTextEn: "Retry",
      onPressed: { event: "retry" } },
  ] };
}

function serieKey(prefix, url) {
  return prefix + String(url).replace(/[^a-z0-9]/gi, "").slice(-40);
}

function twoLines(t) {
  const s = String(t || "");
  return s.length > 42 ? [s.slice(0, 40) + "…", s.slice(40, 80)] : [s];
}

// v0.4.79 — el contador honesto de riel: «título · n» (sin número no
// muestra nada: un título sin series no existe; un título también con
// «· 0» mentiría).
// v0.4.83 — el título de tarjeta, a la manera de AniJing: UN Text con
// maxLines 2. La versión de dos Text sueltos (sin maxLines) hacía que
// cada trozo pidiera su ancho y la tarjeta creciera: la franja azul.
function textoTitulo(t) {
  return { type: "Text", text: String(t || ""), textEn: String(t || ""),
    style: "caption", maxLines: 2, padding: 8 };
}
function contado(titulo, n) {
  const t = String(titulo || "");
  if (!t || !n) return t;
  return t + " · " + n;
}

// v0.4.79 — los géneros que la casa ya conoce por fuente (los mismos
// valores y etiquetas del desplegable del catálogo, para que el chip y el
// desplegable cuenten lo mismo). InManga/MangaOni/Mangas.in: sin lista
// propia por fuera, se devuelve vacío y la tira no se dibuja.
function listaGenerosDe(f) {
  if (f.id === "leercapitulo") return GENEROS;
  if (f.id === "lectorxd") return lxGeneros();
  if (f.id === "mangadex") return GENEROS_MD;
  if (f.id === "manhwaweb") return MW_GENEROS;
  return [];
}

// La tira de chips del Inicio: «Todos» primero (vuelve al catálogo
// entero), luego los géneros de la fuente, tope 17 (el Chips de Kino
// digiere esa tira bien y las 27 de ManhwaWeb no caben sin dolor).
function chipsGenero(f) {
  const lista = listaGenerosDe(f);
  const propias = lista.filter(function (g) { return g && g[0]; });
  if (!propias.length) return [];
  const opciones = [["", "Todos"]].concat(propias).slice(0, 18);
  return [{ type: "Chips", key: "chipsGenero", value: "",
    onChanged: "generoChip",
    options: opciones.map(function (g) { return { value: g[0], label: g[1] }; }) }];
}

// v0.7.0 «EL ESTILO DE VIDEO» — la tarjeta del Inicio, refundada al
// estilo de los plugins de video de la persona (Fylmo, TeleLatino,
// MegaVideo): Card flush con esquinas GRANDES (borderRadius large, el
// token de la casa — «esquinas redondeadas grandes» de las capturas),
// la portada a sangre (fit cover, focus top, 2:3), el título y, cuando
// lo hay, el SUBTÍTULO GRIS de las capturas («Cap. N», la edad del
// capítulo). La insignia NUEVO ya no es un hijo apilado sobre la
// portada (la 0.4.79 comía un renglón entero): es el `badge` del
// contrato (Task 15, sobre una Card con onTap), dibujada por Kino en
// la esquina superior derecha de la tarjeta — el mismo puesto del
// «EN VIVO» de Fylmo. El toque sigue mandando openSeries de siempre.
function posterCard(it, prefix, rail, idx) {
  const img = {
    type: "Image", url: it.poster || "", aspect: "2:3",
    fit: "cover", focus: "top",
    alt: it.title, altEn: it.title,
    // v0.7.0 — respaldo liviano (un Icon, no la Columna de dos nodos
    // de la 0.4.79): la dieta de nodos paga el Top 10 nuevo.
    fallback: { type: "Icon", name: "list", color: "muted" },
  };
  if (rail) img.width = { compact: 160, expanded: 200 }; // tokens de la escala de Kino (lección 0.5.12)
  // Las casas con muro viajan con su presentación para el pintor.
  const hdrs = imgHeadersDeUrl(it.url);
  if (hdrs) img.headers = hdrs;
  const titulo = textoTitulo(it.title);
  const sub = it.label ? { type: "Text", text: it.label, textEn: it.label,
    style: "caption", maxLines: 1, color: "muted", padding: { x: 8, bottom: 8 } } : null;
  const card = {
    type: "Card", key: serieKey(prefix, it.url), flush: true,
    borderRadius: "large",
    onTap: { event: "openSeries", arg: it.url },
    children: [img, titulo].concat(sub ? [sub] : []),
  };
  if (it.nuevo) card.badge = { text: "NUEVO", textEn: "NEW" }; // esquina de la Card (Task 15)
  // v0.9.5 «LA VITRINA» — el mat de galería viste TODAS las tarjetas
  // de la pantalla (0.9.0 lo daba solo a los rieles y la persona echó
  // de menos el marco en «Recién actualizados», «Series añadidas», el
  // catálogo, «Ver más», la Estantería y las colecciones): fondo
  // primaryContainer y la portada corrida 4 hacia adentro, para que
  // el tono del tema asome por los bordes en todas partes igual.
  card.background = "primaryContainer";
  img.margin = { x: 4, top: 4 };
  if (rail) {
    // v0.9.5 — EL TÍTULO ACOTADO: en un riel horizontal el texto pide
    // ancho infinito y un título largo ESTIRABA su tarjeta (la lección
    // de «El Gran Villano Hermano Mayor…»): el título y su subtítulo
    // viajan atados al ANCHO de la portada (los mismos tokens), con
    // el mismo aire de 4 — la tarjeta ya no crece por un nombre largo.
    titulo.width = { compact: 160, expanded: 200 };
    titulo.margin = { x: 4 };
    if (sub) { sub.width = { compact: 160, expanded: 200 }; sub.margin = { x: 4 }; }
  }
  return card;
}

// v0.7.0 — el encabezado de sección al estilo de video: título en el
// COLOR PRIMARIO del tema, bold (el verde de los títulos de Fylmo en
// las capturas de la persona), con su insignia de contador de siempre
// («Lo que sigo 500», el pedido de la 0.5.11, intacto).
var FUENTE_PROPIA = false; // v0.8.22: se enciende cuando este Kino trae las fuentes (caps "fonts", apiVersion 44)

function seccionHeader(titulo, tituloEn, n, verMasKey, verMasEvento) {
  // v0.8.22 — con la fuente propia disponible (Kino 1.2.0 y la
  // «bangers» del manifiesto), los títulos de sección estrenan su
  // letra de cómic; sin caps, el estilo de siempre intacto.
  const tRow = { type: "Text", text: String(titulo || ""), textEn: String(tituloEn || titulo || ""),
    style: "h3", bold: true, color: "primary" };
  if (FUENTE_PROPIA) { tRow.font = "bangers"; tRow.size = 24; }
  const row = [tRow];
  if (n) row.push({ type: "Badge", text: String(n) });
  // v0.8.0 — el «Ver más» SUBE al encabezado (la flecha a la derecha
  // de los plugins de video): Spacer empuja el botón al borde y el
  // evento es el de siempre (verMas con la llave del riel).
  if (verMasKey) row.push({ type: "Spacer" },
    { type: "TextButton", labelText: "Ver más", labelTextEn: "See more",
      onPressed: { event: verMasEvento || "verMas", arg: verMasKey } });
  return { type: "Row", gap: 8, padding: { x: 16 }, children: row };
}

// v0.7.0 — la portada http/https de una tarjeta (para los banners de
// la casa, que no digieren data:): si el muro ya decoró la portada
// como copia local (data:), la ORIGINAL viaja en posterOrig.
function posterHttpDe(it) {
  const p = String((it && it.poster) || "");
  if (p.indexOf("https://") === 0 || p.indexOf("http://") === 0) return p;
  const o = String((it && it.posterOrig) || "");
  if (o.indexOf("https://") === 0 || o.indexOf("http://") === 0) return o;
  return "";
}

// v0.8.0 «LA CASA DE PELÍCULA» — el hero DE PELÍCULA a todo el ancho,
// el banner de Fylmo/MegaVideo adaptado a mangas: la portada 16:9 a
// sangre de borde a borde (Card flush SIN esquinas), el título h2
// bold MONTADO SOBRE la imagen (onPrimary, positioned) y, abajo, la
// fila de DOS botones («Leer ahora» + el segundo que llame quien la
// use). Sin imagen http/https devuelve null: el Inicio cae al
// heroCard de la casa de siempre (el hero jamás muere).
function heroFullDe(it, subtitulo, subtituloEn, b2Texto, b2TextoEn, b2Evento, b2Arg) {
  const img = posterHttpDe(it);
  if (!img) return null;
  const titulo = String(it.title).slice(0, 60);
  const imgNodo = { type: "Image", url: img, aspect: "16:9", fit: "cover", focus: "top",
    alt: titulo, altEn: titulo,
    fallback: { type: "Icon", name: "list", color: "muted" } };
  const hdrs = imgHeadersDeUrl(it.url);
  if (hdrs) imgNodo.headers = hdrs;
  const botones = { type: "Row", gap: 8, children: [
    { type: "ElevatedButton", labelText: "Leer ahora", labelTextEn: "Read now",
      onPressed: { event: "openSeries", arg: it.url } },
    { type: "TextButton", labelText: b2Texto, labelTextEn: b2TextoEn,
      onPressed: { event: b2Evento } },
  ] };
  if (b2Arg) botones.children[1].onPressed.arg = b2Arg;
  const pila = { type: "Stack", children: [
    imgNodo,
    { type: "Text", text: titulo, textEn: titulo,
      style: "h2", bold: true, color: "onPrimary",
      positioned: { left: 16, top: 16, right: 16 } },
    { type: "Text", text: subtitulo, textEn: subtituloEn,
      style: "caption", color: "onPrimary", maxLines: 2,
      positioned: { left: 16, top: 84, right: 16 } },
    Object.assign({}, botones, { positioned: { left: 16, bottom: 16 } }),
  ] };
  return { type: "Card", key: "heroFull", flush: true, borderRadius: "none",
    onTap: { event: "openSeries", arg: it.url },
    children: [pila] };
}

// v0.8.0 — la fila de puertas junto a los chips: el «Adultos +18» de
// MegaVideo (el chip rosa de sus capturas), recién bajado del hero,
// abre el selector 18+ de la barra de siempre.
function chipsPuertas() {
  return [{ type: "Row", key: "chipsPuertas", padding: { x: 16 }, children: [
    { type: "TextButton", key: "btnAdultos18",
      labelText: "Adultos +18", labelTextEn: "Adults 18+",
      onPressed: { event: "fuente18Open" } },
  ] }];
}

// v0.7.0 «EL ESTILO DE VIDEO» — LA FIRMA DE LOS PLUGINS DE VIDEO: la
// tarjeta numerada del «Top 10 de la semana» (Fylmo lo trae verde,
// MegaVideo con borde blanco; el número ENORME pintado SOBRE la
// portada, abajo a la izquierda, tapando el arte — Netflix y sus
// discípulos). Aquí: Card flush con esquinas grandes, Stack con la
// portada 2:3 a sangre y el número (style hero, bold, color primary
// del tema de la persona) posicionado (Task 17 del contrato) abajo a
// la izquierda; el título debajo, como en la fila de Fylmo. El toque
// manda openSeries de siempre; la llave lleva el prefijo propio «t-».
function topCardDe(it, idx, prefix) {
  const img = {
    type: "Image", url: it.poster || "", aspect: "2:3",
    fit: "cover", focus: "top",
    alt: it.title, altEn: it.title,
    fallback: { type: "Icon", name: "list", color: "muted" },
    width: { compact: 160, expanded: 200 },
  };
  const hdrs = imgHeadersDeUrl(it.url);
  if (hdrs) img.headers = hdrs;
  return { type: "Card", key: serieKey(prefix, it.url), flush: true,
    borderRadius: "large",
    onTap: { event: "openSeries", arg: it.url },
    children: [
      { type: "Stack", children: [
        img,
        { type: "Text", text: String(idx), style: "hero", bold: true, color: "primary",
          positioned: { left: 4, bottom: 4 } },
      ] },
      textoTitulo(it.title),
    ] };
}

// v0.6.0 «LA CASA NATIVA» — la tarjeta del Inicio es la del Home de
// Kino: titleCard, «One Home poster card», con su sombra, sus
// esquinas y su tipografía (el look de los plugins de video). Con
// onTap propio el toque manda NUESTRO evento de siempre (openSeries);
// sin onTap abriría la página de título de Kino (go.title). Las
// insignias van en el KinoItem (badges, máx 3 de 20): NUEVO de la
// fila fresca, «Cap. N» del historial y «+18» (con adult:true, que
// Kino esconde con el candado puesto, apiVersion 6). PORTADAS: solo
// http/https (data: se rechaza): si el muro ya decoró la portada
// (copia data:), se usa la ORIGINAL (posterOrig) con la presentación
// de la casa (headers, que titleCard acepta); sin ORIGINAL no viaja
// poster (el icono de la casa, jamás una tarjeta rota). id: idDeRef,
// el hash estable del contrato (^…{1,128}$); size por TOKENS:
// «large» rieles protagonistas, «medium» fuente y cuadrículas (la
// lección 0.5.12: fuera de tokens, Kino descarta la imagen).
function titleCardDe(it, prefix, size) {
  const badges = [];
  if (it.nuevo) badges.push("NUEVO");
  if (it.label && String(it.label).slice(0, 20) !== "+18") badges.push(String(it.label).slice(0, 20));
  // La insignia de edad al FINAL (NUEVO, Cap. N, +18: máx 3 del contrato).
  if (it.label && String(it.label).slice(0, 20) === "+18") badges.push("+18");
  const item = {
    id: idDeRef(it.url),
    ref: String(it.url || "").slice(0, 4096),
    title: String(it.title || "").slice(0, 200),
    kind: "series",
  };
  // Solo http/https en el KinoItem; data: (la copia del muro) NUNCA.
  const poster = String(it.poster || "");
  const posterOk = poster.indexOf("https://") === 0 || poster.indexOf("http://") === 0;
  if (posterOk) item.poster = poster.slice(0, 2048);
  else {
    const orig = String(it.posterOrig || "");
    if (orig.indexOf("https://") === 0 || orig.indexOf("http://") === 0) item.poster = orig.slice(0, 2048);
  }
  if (badges.length) item.badges = badges.slice(0, 3);
  if (String(it.label || "").slice(0, 20) === "+18") item.adult = true;
  const nodo = { type: "titleCard", key: serieKey(prefix, it.url), item: item };
  if (size) nodo.size = size;
  nodo.onTap = { event: "openSeries", arg: it.url };
  const hdrs = imgHeadersDeUrl(it.url);
  if (hdrs) nodo.headers = hdrs;
  return nodo;
}

function gridOf(items, vacio) {
  if (!items || !items.length) return vacio;
  return {
    type: "ListView", key: "grid",
    columns: { compact: 3, medium: 4, expanded: 6 },
    // v0.7.0 — la cuadrícula también viste el estilo de video
    // (posterCard con subtítulo y esquinas grandes): mismo evento
    // openSeries, mismo prefijo de llave «c-» de siempre.
    items: items.map((it) => posterCard(it, "c-", false)),
  };
}

const VACIO_SERIES = { type: "emptyState", icon: "list",
  title: "No se encontraron series.", titleEn: "No series found." };
const VACIO_BUSQUEDA = { type: "emptyState", icon: "search",
  title: "Sin resultados.", titleEn: "No results." };

// v0.4.27 — la tarjetita «Ver más» al final de un riel: abre la
// sección entera en cuadrícula (y con «Cargar más» donde la fuente
// tiene más páginas de esa sección).
// v0.4.63 — VUELVE EL RIEL DE SIEMPRE: la persona probó las tarjetas
// del Home de Kino de la 0.4.62 y prefiere las de antes — las
// nuestras siguen el COLOR DEL TEMA de Kino (las de Kino traen fondo
// negro fijo que el plugin no puede pintar) y la etiquetita «Cap. N»
// vuelve bajo el título.
function verMasCard(key) {
  return { type: "Card", key: "vermas-" + key, flush: true,
    onTap: { event: "verMas", arg: key },
    children: [{ type: "Column", padding: 16, gap: 4, crossAxisAlignment: "center",
      children: [
        { type: "Icon", name: "arrow_forward", color: "muted" },
        { type: "Text", text: "Ver más", textEn: "See more", style: "caption", color: "muted" },
      ] }] };
}

function railOf(titulo, tituloEn, items, key, prefix, size) {
  if (!items || !items.length) return [];
  return [
    // v0.7.0 — encabezado de sección al estilo de video (título en el
    // color primario del tema + insignia con el contador de siempre).
    seccionHeader(titulo, tituloEn, items.length, items.length >= 3 ? key : null),
    { type: "SingleChildScrollView", key: key, direction: "horizontal", padding: 16,
      children: [{ type: "Row", gap: 8,
        // v0.7.0 — las tarjetas del riel son las del estilo de video
        // (posterCard: portada 2:3, esquinas grandes, título y
        // subtítulo gris); mismo evento openSeries, mismas llaves,
        // misma dieta de 12.
        children: items.slice(0, 12).map((it, i) => posterCard(it, prefix, true, i))
          // v0.4.29 — con 3 series o más ya sale la tarjetita que abre
          // la sección entera (antes pedía 10 y las secciones chicas
          // de LeerCapitulo/LectorXd se quedaban sin su «Ver más»).
          }] },
  ];
}

function fuenteCard(nombre, nota, evento, arg) {
  return { type: "Card", key: "fuente-" + nombre.replace(/[^a-z0-9]/gi, ""), flush: true,
    onTap: { event: evento, arg: arg },
    children: [
      { type: "Text", text: nombre, textEn: nombre, style: "h3", padding: 16 },
      { type: "Text", text: nota, textEn: nota, style: "caption", color: "muted", padding: 16 },
    ] };
}

// v0.4.34 — la lista de fuentes del selector de la barra (la receta de
// las apps de lectura como AchyManga): cada fuente con la activa
// RELENDA por selected (el color propio de Kino) y su ✓ del trailing;
// tocar otra la activa, recarga el Inicio con su contenido y vuelve.
// AniList al final para buscar y descubrir manga, como hacía el riel
// viejo de fuentes que esta pantalla reemplaza.
function fuentesTree() {
  const f = fuenteActiva();
  const items = [
    { type: "Text", text: "Elige tu fuente de lectura", textEn: "Pick your reading source",
      style: "caption", color: "muted", padding: { x: 16, y: 8 } },
  ].concat(FUENTES.map(function (x) {
    const activa = x.id === f.id;
    const t = {
      type: "ListTile", key: "fs-" + x.id, selected: activa,
      title: x.nombre,
      subtitle: activa ? "Fuente activa" : "Toca para cambiar",
      subtitleEn: activa ? "Active source" : "Tap to switch",
      onTap: activa ? { event: "fuenteActual" } : { event: "fuenteElegir", arg: x.id },
    };
    if (activa) t.trailing = { type: "Icon", name: "check", color: "primary" };
    return t;
  })).concat([
    { type: "ListTile", key: "fs-anilist", title: "AniList",
      subtitle: "Buscar y descubrir manga", subtitleEn: "Search and discover manga",
      onTap: { event: "alOpen", arg: "anilist" } },
  ]);
  return { type: "Scaffold",
    appBar: { type: "AppBar", key: "barFuentes", title: "Fuentes", titleEn: "Sources",
      leading: { type: "IconButton", key: "backFuentes", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "ListView", key: "listaFuentes", items: items } };
}

// v0.4.105 — el Inicio del modo 18+: SOLO la fuente 18+ activa, con
// sus dos rieles (populares y recientes) y la tarjeta de búsqueda.
// Sin «Seguir leyendo», «Lo que sigo», chips ni catálogo: el hentai no
// se mezcla con la estantería normal. Presupuesto de peticiones por
// pantalla respetado casa por casa: TMO/NHentai/ExHentai piden sus dos
// listas HTML (2 pedidos); Hitomi factura 1 pedido POR galería (su
// API de bloques), así que su riel trae 6 tarjetas (7 pedidos) y su
// segundo riel no sale: la búsqueda y el «Ver más» (del almacén, sin
// red) completan la pantalla.
async function home18Tree() {
  const f18 = fuente18Activa();
  let populares = [];
  let recientes = [];
  let caida = "";
  try {
    if (f18.id === "hitomi") {
      const ids = await hnNozomi("popular", "week", 1);
      populares = await hnCardsDeGids(ids.slice(0, 6), 6);
      // v0.8.21 — EL RIEL QUE FALTABA: las recién añadidas del índice
      // (index-all.nozomi, la lista cronológica de la casa). Se piden 10
      // gids: la fila sobrevive al dedup contra las populares sin pedir
      // nada extra (el presupuesto: cada tarjeta cuesta un galleryblock;
      // 16 bloques + 2 nozomi, y hitomi responde al vuelo).
      const idsRec = await hnNozomi("index", "", 1);
      recientes = await hnCardsDeGids(idsRec.slice(0, 10), 10);
    } else if (f18.id === "tmohentai") {
      populares = await thHome(1, "likes_count");
      await kino.sleep(1100);   // su rate limit: 1 pedido por segundo
      // v0.4.114 — recientes por /ultimas-subidas (la biblioteca por
      // creation daba la MISMA fila que populares en el teléfono).
      // v0.8.21 — si las subidas no traen filas, la biblioteca por
      // creation CON TANDA ANCHA (40): el dedup de abajo deja las
      // series nuevas aunque la casa sirva el mismo orden que los
      // gustados (la captura del 31-dic: ambas filas clavadas).
      recientes = (await thSubidas(1)) || (await thHome(1, "creation", 40));
    } else if (f18.id === "nhentaito") {
      populares = await nnLista("most-favorited", 1);
      // v0.8.21 — tanda ancha también aquí: el dedup del Inicio 18+
      // necesita margen para dejar lo nuevo sin repetir lo de arriba.
      recientes = await nnLista("newest", 1, 40);
    } else {
      populares = await exHome("popular", 1);
      recientes = await exHome("recientes", 1);
    }
  } catch (e) {
    log("home 18+ " + f18.id + ": " + ((e && e.message) || e));
    caida = (e && e.userMessage) || (f18.nombre + " no respondió.");
  }
  // v0.8.21 — LOS RIELES 18+ SIN CLONES: la captura del 31-dic enseñó
  // «Populares de TMOHentai» y «Recientes de TMOHentai» con el MISMO
  // catálogo (Dog Trick y Una mujer fácil de ligar en ambas filas): la
  // casa no distingue sus órdenes o lo nuevo coincide con lo gustado.
  // La cura esstructural: el riel de recientes nunca repite lo que el
  // de populares ya enseñó — fuera las vistas y, si no quedó nada, la
  // tanda siguiente de recientes rellena (ExHentai es el único que
  // necesita una página más; las demás ya trajeron tanda ancha). Y si
  // después de eso no hay nada distinto, la NOTA HONESTA en vez del
  // riel clonado.
  const vistos18 = {};
  for (const it of populares) vistos18[it.url] = 1;
  let recientes18 = recientes.filter((x) => !vistos18[x.url]);
  if (populares.length && recientes.length && !recientes18.length) {
    try {
      if (f18.id === "exhentai") {
        recientes18 = (await exHome("recientes", 2)).filter((x) => !vistos18[x.url]);
      }
    } catch (eR) { log("recientes 18+ sin relleno: " + ((eR && eR.message) || eR)); }
  }
  if (recientes18.length) recientes = recientes18.slice(0, 20);
  else if (recientes.length && populares.length) {
    // La casa no trajo NADA distinto: el riel clonado no se dibuja (la
    // nota honesta ocupa su lugar; el riel de populares y el catálogo
    // completo siguen a un toque).
    log("riel recientes 18+ clonado: retirado (" + f18.nombre + ")");
    recientes = [];
  }
  const sinNuevas18 = populares.length > 0 && !recientes.length && !caida;
  const vp18 = {};
  populares = populares.filter((x) => (!vp18[x.url] && (vp18[x.url] = 1)));
  const vr18 = {};
  recientes = recientes.filter((x) => (!vr18[x.url] && (vr18[x.url] = 1)));
  const guardarRiel18 = function (key, obj) {
    try {
      // v0.8.16 — igual que los rieles de la portada: nacen con su
      // primera marca y su página de vista en 1.
      if (!setJsonCache("riel:" + key, Object.assign({ marcas: [0], vpag: 1 }, obj))) log("riel " + key + " sin guardar: almacén lleno");
    } catch (e) { log("riel " + key + " sin guardar: " + ((e && e.message) || e)); }
  };
  // v0.4.110 — los rieles 18+ se guardan con mas:true donde la casa
  // pagina de verdad (TMO /biblioteca?page=N, NN /search?page=N, los
  // nozomi de hitomi por rangos, el /?page= de ExHentai): el «Ver más»
  // se vuelve catálogo completo con «Cargar más del sitio». ExHentai
  // no pagina sus populares (/popular es de una sola página): sus
  // rieles de populares y catálogo van honestos, sin botón.
  const mas18 = f18.id === "exhentai" ? false : true;
  if (populares.length) guardarRiel18("railPop18", { f: f18.id, tit: "Populares de " + f18.nombre,
    titEn: "Popular on " + f18.nombre, items: populares, page: 1, mas: mas18, start: 0 });
  if (recientes.length) guardarRiel18("railRec18", { f: f18.id, tit: "Recientes de " + f18.nombre,
    titEn: "Recent on " + f18.nombre, items: recientes, page: 1, mas: true, start: 0 });
  // v0.8.21 — el riel «railCat18» se RETIRA: era un huérfano (nadie lo
  // abría: la tarjeta «Catálogo completo» va a la pantalla del catálogo
  // con filtros, cat18Open) y solo gastaba almacén copiando a populares.
  // El verMas de un railCat18 VIEJO que quede en el almacén de alguien
  // sigue atendido en su rama (carga populares), por si las dudas.
  // v0.4.112 — la tarjeta «Catálogo completo» abre la PANTALLA del
  // catálogo con los filtros de la casa (el método ShadeManga): orden
  // e idioma (hitomi, NHentai) u orden, tipo, demografía y estado (TMO).
  const cat18 = populares.length ? [{ type: "Card", key: "catEntry18", flush: true,
    onTap: { event: "cat18Open", arg: f18.id },
    children: [
      { type: "Text", text: "Catálogo completo · " + f18.nombre, textEn: "Full catalog · " + f18.nombre,
        style: "h3", padding: 16 },
      { type: "Text",
        text: f18.id === "hitomi" || f18.id === "nhentaito" ? "Con orden e idioma, página a página." : "Con orden y filtros, página a página.",
        textEn: f18.id === "hitomi" || f18.id === "nhentaito" ? "With order and language, page by page." : "With order and filters, page by page.",
        style: "caption", color: "muted", padding: 16 },
    ] }] : [];
  // El aviso honesto cuando la casa no abrió (sin galletas de ExHentai,
  // el muro de hitomi.la, una caída): su mensaje y el selector 18+ a
  // un toque para probar otra casa.
  const aviso18 = caida ? [
    { type: "Card", key: "caida18", flush: true, onTap: { event: "fuente18Open" },
      children: [
        { type: "Text", text: f18.nombre + " (18+) no respondió", textEn: f18.nombre + " (18+) did not respond",
          style: "h3", padding: 16 },
        { type: "Text", text: caida + " Toca aquí para elegir otra fuente 18+.",
          textEn: caida + " Tap here to pick another 18+ source.",
          style: "caption", color: "muted", padding: 16 },
      ] },
  ] : [];
  // El hero del modo 18+ (el mismo banner de Kino, con su etiqueta
  // honesta): sale de las populares del día, sin pedido extra.
  let hero18 = [];
  if (populares.length) {
    const dia18 = Math.floor(Date.now() / 86400000);
    const it18 = populares[dia18 % populares.length];
    if (it18 && it18.title && it18.url) {
      // v0.8.0 — el hero de película también en el modo 18+ (mismo
      // banner; su segundo botón abre la búsqueda de siempre).
      const hFull18 = heroFullDe(it18,
        "Destacado de hoy en " + f18.nombre + " (18+)",
        "Today's pick on " + f18.nombre + " (18+)",
        "Buscar", "Search", "goSearch", "");
      if (hFull18) {
        hero18 = [hFull18];
      } else {
      const hNodo18 = {
        type: "heroCard",
        title: String(it18.title).slice(0, 60),
        titleEn: String(it18.title).slice(0, 60),
        text: "Destacado de hoy en " + f18.nombre + " (18+)",
        textEn: "Today's pick on " + f18.nombre + " (18+)",
        buttons: [
          // v0.7.0 — el botón habla de LEER (adaptación manga del
          // «Ver ahora» de los plugins de video; antes «Ver serie»).
          { type: "ElevatedButton", labelText: "Leer ahora", labelTextEn: "Read now",
            onPressed: { event: "openSeries", arg: it18.url } },
          { type: "TextButton", labelText: "Buscar", labelTextEn: "Search",
            onPressed: { event: "goSearch" } },
        ],
      };
      // v0.7.0 — el banner solo digiere http/https (posterOrig si el
      // muro decoró la portada como data:), con su presentación.
      const hImg18 = posterHttpDe(it18);
      if (hImg18) {
        hNodo18.image = hImg18;
        const hHdrs18 = imgHeadersDeUrl(it18.url);
        if (hHdrs18) hNodo18.headers = hHdrs18;
      }
      hero18 = [hNodo18];
      }
    }
  }
  if (!populares.length && !recientes.length && !caida) {
    return { type: "Column", padding: 16, gap: 12, children: [
      { type: "Text", text: f18.nombre + " (18+) no trajo nada ahora.",
        textEn: f18.nombre + " (18+) brought nothing now.", color: "muted" },
      { type: "ElevatedButton", icon: "search", labelText: "Buscar en " + f18.nombre,
        labelTextEn: "Search on " + f18.nombre, onPressed: { event: "goSearch" } },
    ] };
  }
  return { type: "SingleChildScrollView", key: "home18", children: []
    .concat(hero18)
    .concat(aviso18)
    .concat(railOf("Populares de " + f18.nombre, "Popular on " + f18.nombre, populares, "railPop18", "p-"))
    // v0.8.21 — la nota honesta donde iría el riel clonado: lo más
    // nuevo coincide con lo más gustado AHORA; el catálogo completo
    // (con su orden de recientes) está a un toque abajo.
    .concat(sinNuevas18 ? [{ type: "Text",
      text: "Ahora mismo lo más nuevo de " + f18.nombre + " coincide con lo más gustado: no hay series distintas para la fila de recientes.",
      textEn: "Right now the newest on " + f18.nombre + " matches the most liked: no distinct series for the recent row.",
      style: "caption", color: "muted", padding: 16 }] : [])
    .concat(railOf("Recientes de " + f18.nombre, "Recent on " + f18.nombre, recientes, "railRec18", "r-"))
    .concat(cat18)
    .concat([{ type: "Card", key: "busca18", flush: true, onTap: { event: "goSearch" },
      children: [
        { type: "Text", text: "Buscar en " + f18.nombre + " (18+)", textEn: "Search on " + f18.nombre + " (18+)",
          style: "h3", padding: 16 },
        { type: "Text", text: "Título, artista (artist: …) o etiqueta (female: …) según la fuente.",
          textEn: "Title, artist (artist: …) or tag (female: …) depending on the source.",
          style: "caption", color: "muted", padding: 16 },
      ] }]) };
}

// v0.4.105 — la lista de fuentes 18+ del selector «18+» de la barra:
// la activa relenda con su ✓ y, arriba de todo, la salida limpia del
// modo (la misma puerta que elegir una fuente normal).
function fuentes18Tree() {
  const f18 = fuente18Activa();
  const on18 = modo18On();
  const items = [
    { type: "ListTile", key: "fs18-salir", title: "Salir del modo 18+",
      subtitle: "Vuelve a " + fuenteActiva().nombre,
      subtitleEn: "Back to " + fuenteActiva().nombre,
      leading: { type: "Icon", name: "arrow_back", color: "muted" },
      onTap: { event: "fuente18Salir" } },
    { type: "Text", text: "Fuentes 18+ (contenido adulto)", textEn: "18+ sources (adult content)",
      style: "caption", color: "muted", padding: { x: 16, y: 8 } },
  ].concat(FUENTES18.map(function (x) {
    const activa = on18 && x.id === f18.id;
    const t = {
      type: "ListTile", key: "fs18-" + x.id, selected: activa,
      title: x.nombre,
      subtitle: activa ? "Fuente 18+ activa" : "Toca para cambiar",
      subtitleEn: activa ? "Active 18+ source" : "Tap to switch",
      onTap: activa ? { event: "fuente18Actual" } : { event: "fuente18Elegir", arg: x.id },
    };
    if (activa) t.trailing = { type: "Icon", name: "check", color: "primary" };
    return t;
  }));
  return { type: "Scaffold",
    appBar: { type: "AppBar", key: "barFuentes18", title: "Fuentes 18+", titleEn: "18+ sources",
      leading: { type: "IconButton", key: "backFuentes18", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "ListView", key: "listaFuentes18", items: items } };
}

async function homeTree() {
  // v0.4.105 — en modo 18+ el Inicio entero es de la fuente 18+
  // (la sección la viste el selector «18+» de la barra).
  if (modo18On()) return home18Tree();
  const f = fuenteActiva();
  let html = "";
  let populares = [];
  let recientes = [];
  let actualizados = [];
  let mixtas = [];
  let msPopBloqueada = false;
  // v0.4.45 — la vitrina del ranking de grupos scan (solo ManhwaWeb).
  let seccionScans = [];
  // v0.4.27 — «Ver más»: qué secciones tienen más páginas en el sitio
  // (para el botón «Cargar más» de su cuadrícula) y por qué puerta se
  // piden las de Mangas.in (sus listas cambian de entrada).
  let masPop = false;
  let masRec = false;
  let msVia = "";
  // v0.4.72 — la confesión de la fuente caída: si la portada de la
  // fuente activa no llega, este aviso (no el silencio ni la muerte)
  // ocupa su lugar en el Inicio, y el selector de la barra queda a
  // un toque para cambiar de fuente y seguir leyendo.
  let fuenteCaida = "";
  let titPop = "Populares en español";
  let titPopEn = "Popular in Spanish";
  let titRec = "Actualizados recientes";
  let titRecEn = "Recently updated";
  let titUpd = "Actualizados recientes";
  let titUpdEn = "Recently updated";
  if (f.id === "mangadex") {
    // MangaDex es una API: la portada son dos consultas (populares y

    // series con capítulo reciente en español).
    titPop = "Populares de MangaDex"; titPopEn = "Popular on MangaDex";
    titRec = "Actualizados en MangaDex"; titRecEn = "Updated on MangaDex";
    try { populares = mdCards(await mdJson(mdQuery("order[followedCount]=desc", 0, 20)), 20); } catch (e) { log("MD home pop: " + e); }
    try { recientes = mdCards(await mdJson(mdQuery("order[latestUploadedChapter]=desc", 0, 20)), 20); } catch (e) { log("MD home rec: " + e); }
    // v0.4.27 — ambas consultas de MangaDex pagan más páginas con
    // offset: «Cargar más» puede seguir pidiendo.
    masPop = true; masRec = true;
  } else if (f.id === "inmanga") {
    // El catálogo popular sale del POST; si el POST no responde, la

    // portada misma de InManga (un GET, que sí funciona) trae
    // «Últimas actualizaciones» con sus enlaces.
    titPop = "Populares de InManga"; titPopEn = "Popular on InManga";
    titRec = "Últimas actualizaciones"; titRecEn = "Latest updates";
    let pag = "";
    try { pag = await imPostForm("/manga/getMangasConsultResult", "", 1, 0, 20); } catch (e) { log("IM POST falló: " + e); }
    try { populares = pag ? imCards(pag, 20) : []; } catch (e) { log("IM cards POST: " + e); }
    // v0.4.27 — el POST pagina (skip/take): si llenó las populares,
    // «Cargar más» puede pedir la siguiente ventana. Si el POST falló
    // y las populares vinieron de la portada (GET), esa lista no
    // pagina: sin botón.
    if (populares.length && pag) masPop = true;
    if (populares.length) {
      try { recientes = imCards(await getHtmlDe(f, "/"), 40); } catch (e) { log("IM home GET: " + e); }
    } else {
      titPop = "Últimas actualizaciones"; titPopEn = "Latest updates";
      try { populares = imCards(await getHtmlDe(f, "/"), 24); } catch (e) { log("IM home GET: " + e); }
    }
  } else if (f.id === "mangaoni") {
    // El directorio ordenado por visitas (populares) o por id (novedades),
    // sin contenido +18, 18 series por página; /recientes trae el
    // feed de capítulos recién publicados.
    titPop = "Populares de MangaOni"; titPopEn = "Popular on MangaOni";
    titRec = "Novedades de MangaOni"; titRecEn = "New on MangaOni";
    titUpd = "Actualizados de MangaOni"; titUpdEn = "Updated on MangaOni";
    // v0.4.126 «LA FUENTE ENFERMA NO TUMBA NADA»: MangaOni amaneció caída
    // (su servidor responde con la página genérica del hosting) y las tres
    // preguntas del Inicio, en fila (12 s de timeout cada una), superaban el
    // presupuesto de la pantalla de Kino (20 s): el plugin entero moría con
    // «Tardó demasiado en responder». Ahora viajan EN PARALELO (peor caso:
    // un solo timeout, ~12 s) y si las tres fallan el Inicio se pinta con el
    // aviso de fuente caída de la casa, con el selector a un toque.
    const moRails = await Promise.allSettled([
      getHtmlDe(f, "/directorio?filtro=visitas&orden=desc&adulto=false&p=1").then(function (h) { return moCards(h, 20); }),
      getHtmlDe(f, "/directorio?filtro=id&orden=desc&adulto=false&p=1").then(function (h) { return moCards(h, 20); }),
      getHtmlDe(f, "/recientes").then(function (h) { return moCards(h, 40); }),
    ]);
    populares = moRails[0].status === "fulfilled" ? moRails[0].value : [];
    recientes = moRails[1].status === "fulfilled" ? moRails[1].value : [];
    actualizados = moRails[2].status === "fulfilled" ? moRails[2].value : [];
    if (moRails[0].status === "rejected") log("MO home pop: " + moRails[0].reason);
    if (moRails[1].status === "rejected") log("MO home rec: " + moRails[1].reason);
    if (moRails[2].status === "rejected") log("MO home upd: " + moRails[2].reason);
    if (!populares.length && !recientes.length && !actualizados.length) {
      fuenteCaida = "MangaOni no responde: el sitio está caído o bloqueando la conexión. Cambia de fuente en la barra y vuelve a intentarlo más tarde.";
    }
    // v0.4.27 — el directorio pagina con p=: Populares y Novedades
    // pueden seguir. v0.4.68 — el feed /recientes TAMBIÉN pagina
    // (?p=, verificado en vivo: la p=2 trae capítulos más viejos):
    // «Actualizados de MangaOni» estrena «Cargar más del sitio».
    masPop = true; masRec = true;
  } else if (f.id === "mangasin") {
    // Portada de Mangas.in: populares (su catálogo por visitas) y
    // novedades (el servicio «lasted» que alimenta la propia web).
    titPop = "Populares de Mangas.in"; titPopEn = "Popular on Mangas.in";
    titRec = "Novedades de Mangas.in"; titRecEn = "New on Mangas.in";
    // v0.4.19 — atajos honestos: si hay populares guardadas de la
    // portada del sitio (menos de media hora) Y la galleta no sirve (o
    // no hay), se usan sin repetir los seis intentos que ya se saben
    // fallidos; si la galleta no sirve y no hay nada guardado, directo
    // a la portada del sitio, que la sexta prueba demostró que SÍ
    // carga. Aquí nunca se abre ventanita: es una carga de fondo.
    const cachePop = getJson("msPopHome", null);
    const inutil = msGalletaInutilFresca();
    const cacheFresca = !!(cachePop && Array.isArray(cachePop.items) && cachePop.items.length &&
      Date.now() - (cachePop.ts || 0) < 1800000);
    if (cacheFresca && (inutil || !getJson("msCookies", null))) {
      populares = cachePop.items.slice(0, 20);
      log("MS home pop desde caché: " + populares.length);
    } else if (inutil) {
      try {
        populares = msPopularesHome(await getHtmlDe(f, "/"), 20);
        if (populares.length) setJson("msPopHome", { ts: Date.now(), items: populares });
      } catch (e3) {
        log("MS home pop portada también falló: " + ((e3 && e3.message) || e3));
      }

      if (!populares.length && cachePop && Array.isArray(cachePop.items) && cachePop.items.length) {
        populares = cachePop.items.slice(0, 20);
        log("MS home pop desde caché vieja: " + populares.length);
      } else if (!populares.length) {
        msPopBloqueada = true;
        log("MS home pop portada sin tarjetas: botón de rescate en la portada");

      }
    } else try {
      populares = msCards(await getHtmlDe(f, "/filterList?page=1&sortBy=views&asc=false"), 20);
      // v0.4.27 — por aquí paginó: «Cargar más» puede volver a pedir
      // filterList con la página siguiente.
      if (populares.length) msVia = "filterList";
    } catch (e) {
      // v0.4.15 — el sitio le contestó con su revisión al catálogo por
      // visitas (el 403 de la prueba real): las mismas tarjetas se
      // sirven del catálogo público de siempre (/manga-list).
      log("MS home pop filterList bloqueado (" + ((e && e.message) || e) + "): probando /manga-list");
      try {
        populares = msCards(await getHtmlDe(f, "/manga-list?page=1"), 20);
        // v0.4.27 — la puerta pública también pagina.
        if (populares.length) msVia = "manga-list";
      } catch (e2) {
        // v0.4.18 — también el catálogo público cerrado: queda la
        // PORTADA del sitio, que la quinta prueba demostró que SÍ
        // carga (la ventanita la mostró completa) y trae su propia
        // sección de populares. Aquí NO se intenta la ventanita: Kino
        // solo la abre cuando la PERSONA toca algo y esta es una
        // carga de fondo; si la portada tampoco da tarjetas, el botón
        // de rescate queda plantado en la portada de Kino.
        // v0.4.19 — con galleta en la mano y las puertas aún cerradas,
        // queda anotado: esta galleta no abre las listas.
        if (getJson("msCookies", null)) setJson("msGalletaInutil", Date.now());
        try {
          populares = msPopularesHome(await getHtmlDe(f, "/"), 20);
          if (populares.length) setJson("msPopHome", { ts: Date.now(), items: populares });
        } catch (e3) {
          log("MS home pop portada también falló: " + ((e3 && e3.message) || e3));
        }
        if (!populares.length) {
          const vieja = cachePop && cachePop.items ? cachePop.items : [];
          if (vieja.length) {
            populares = vieja.slice(0, 20);
            log("MS home pop desde caché vieja: " + populares.length);
          } else {
            msPopBloqueada = true;
            log("MS home pop /manga-list también bloqueado (" + ((e2 && e2.message) || e2) + "): botón de rescate en la portada");
          }
        }
      }
    }
    // v0.4.27 — «Cargar más» solo si las populares entraron por una
    // puerta que pagina (filterList o manga-list); de la portada o de
    // la caché no hay más páginas que pedir.
    masPop = !!msVia;
    try {
      // Pausa entre las dos preguntas de la portada: el sitio atiende
      // mejor a quien no se las mete seguidas (así lo hacen sus otras apps).
      await kino.sleep(900);
      recientes = msRecientesDe(JSON.parse(await getHtmlDe(f, "/lasted?p=1")), 20);
      // v0.4.27 — el feed «lasted» pagina con p=: si contestó, se
      // puede pedir la siguiente.
      masRec = recientes.length > 0;
    } catch (e) { log("MS home rec: " + e); }
    // v0.4.86 — «Actualizados de Mangas.in»: la sección «Últimas
    // actualizaciones» de la portada (la de «Hoy» de m440.in), con
    // portadas y el capítulo recién subido. Sin paginación (la portada
    // no la tiene). Falla blanda: si la portada no carga, la fila no
    // sale y nada más se toca.
    titUpd = "Actualizados de Mangas.in"; titUpdEn = "Updated on Mangas.in";
    try {
      await kino.sleep(900);
      actualizados = msActualizadosHome(await getHtmlDe(f, "/"), 24);
      // Sus portadas al almacén, como las de las otras dos secciones.
      try { await msPrecarga(actualizados, 8); } catch (e5) { log("MS portadas act: " + ((e5 && e5.message) || e5)); }
    } catch (e4) { log("MS home act: " + ((e4 && e4.message) || e4)); }
    // v0.4.30 — las portadas de Mangas.in al almacén con la misma
    // receta de ManhwaWeb (bajar con presentación, convertir); el
    // dibujado las toma de ahí sin red.
    try { await msPrecarga(populares, 8); await msPrecarga(recientes, 8); }
    catch (e) { log("MS portadas home: " + ((e && e.message) || e)); }
  } else if (f.id === "manhwaweb") {
    // v0.4.45 — el Inicio de ManhwaWeb como su página COMPLETA: la
    // misma llamada (/manhwa/nuevos) trae «Nuevas Obras» (Principal y
    // Adulto +18 juntas) y el top («Lo más leído» y el ranking de
    // grupos scan); /latest/new-manhwa trae «Nuevos capítulos» (las
    // tres listas, Principal y +18). v0.4.60 — «Nuevas obras» ya
    // pagina (la biblioteca por creación); las demás siguen finitas.
    titPop = "Nuevas obras de ManhwaWeb"; titPopEn = "New works on ManhwaWeb";
    titRec = "Nuevos capítulos de ManhwaWeb"; titRecEn = "New chapters on ManhwaWeb";
    titUpd = "Lo más leído de ManhwaWeb"; titUpdEn = "Most read on ManhwaWeb";
    try {
      const jn = await mwGet("/manhwa/nuevos");
      populares = mwNuevas(jn, 20);
      actualizados = mwTop(jn, 20);
      const sc = mwScans(jn, 10);
      if (sc.length) {
        seccionScans = [seccionHeader("Top grupos scan de ManhwaWeb",
          "ManhwaWeb top scan groups", sc.length),
          { type: "Column", key: "mwScans", padding: 16, gap: 4,
            children: sc.map((s, i) => ({ type: "Text",
              text: (i + 1) + ". " + s.name + " — " + String(s.caps).replace(/(\d)(?=(\d{3})+$)/g, "$1.") + " capítulos",
              textEn: (i + 1) + ". " + s.name + " — " + String(s.caps) + " chapters",
              style: "caption", color: "muted" })) }];
      }
    } catch (e) { log("MW home nuevas: " + ((e && e.message) || e)); }
    try { recientes = mwUltimos(await mwGet("/latest/new-manhwa"), 20); } catch (e) { log("MW home caps: " + ((e && e.message) || e)); }
    // v0.4.60 — «Nuevas obras» sí tiene más páginas: la biblioteca del
    // sitio ordenada por creación (el mismo orden de esta portada).
    // «Nuevos capítulos» sigue siendo lista fija; «Lo más leído» ya
    // pagina (v0.8.16: la biblioteca con order_item=vistos, probado
    // en vivo contra la API).
    masPop = populares.length > 0; masRec = false;
    // v0.4.29 — portadas de verdad: se bajan con presentación y se
    // guardan convertidas para el dibujado (caída suave si el muro las
    // niega: quedan con su URL normal y su salvapantallas).
    try { await mwPrecarga(populares, 8); await mwPrecarga(recientes, 8); }
    catch (e) { log("MW portadas home: " + ((e && e.message) || e)); }
  } else if (f.id === "mangaball") {
    // v0.4.92 — el Inicio de MangaBall con su API: populares (views) y
    // recientes (lastupdate) del buscador avanzado, en español.
    titPop = "Populares de MangaBall"; titPopEn = "Popular on MangaBall";
    titRec = "Recientes de MangaBall"; titRecEn = "Recent on MangaBall";
    try {
      const jp = await mbGet(mbRuta("", 1, "views", false));
      populares = mbCards(jp, 20);
      const jr = await mbGet(mbRuta("", 1, "lastupdate", false));
      recientes = mbCards(jr, 20);
    } catch (e) { log("MB home: " + ((e && e.message) || e)); }
    masPop = populares.length > 0; masRec = recientes.length > 0;
  } else if (f.id === "shademanga") {
    // v0.4.95 — el Inicio de ShadeManga con su API: populares (lista
    // fija por géneros) y recientes (por capítulo subido).
    titPop = "Populares de ShadeManga"; titPopEn = "Popular on ShadeManga";
    titRec = "Recientes de ShadeManga"; titRecEn = "Recent on ShadeManga";
    try {
      const jp = await smGet("/api/series-locales/popular");
      populares = smCards((Array.isArray(jp) ? jp : []).flatMap((g) => (g && g.series) || []), 20);
    } catch (e) { log("SM home pop: " + ((e && e.message) || e)); }
    try {
      const jr = await smGet("/api/series-locales/capitulos/recientes?page=1&pageSize=20");
      recientes = smCards(((jr && jr.items) || []).map((it) => (it && it.serie) || {}).filter(Boolean), 20);
    } catch (e) { log("SM home rec: " + ((e && e.message) || e)); }
    // v0.4.96 — populares es lista FIJA (la API no pagina): sin
    // «Cargar más» mentiroso; recientes sí pagina desde el riel.
    masPop = false; masRec = recientes.length > 0;
  } else if (f.id === "zonatmo") {
    // v0.8.17 — el Inicio de ZonaTMO: los populares del mes de la casa
    // (tops/views/month, la lista que la propia web enseña) y los
    // recién actualizados (listing por last_chapter_date). En PARALELO
    // (la lección de MangaOni: un timeout no tumba el Inicio).
    titPop = "Populares de ZonaTMO"; titPopEn = "Popular on ZonaTMO";
    titRec = "Actualizados en ZonaTMO"; titRecEn = "Updated on ZonaTMO";
    const ztRails = await Promise.allSettled([
      ztJson("/tops/views/month?page=1&postsPerPage=50").then(function (j) { return ztCards(j, 20); }),
      ztJson(ztRutaListado({ order: "last_chapter_date" }, 1, "")).then(function (j) { return ztCards(j, 20); }),
    ]);
    populares = ztRails[0].status === "fulfilled" ? ztRails[0].value : [];
    recientes = ztRails[1].status === "fulfilled" ? ztRails[1].value : [];
    if (ztRails[0].status === "rejected") log("ZT home pop: " + ztRails[0].reason);
    if (ztRails[1].status === "rejected") log("ZT home rec: " + ztRails[1].reason);
    if (!populares.length && !recientes.length) {
      fuenteCaida = "ZonaTMO no responde: el sitio está caído o bloqueando la conexión. Cambia de fuente en la barra y vuelve a intentarlo más tarde.";
    }
    // Las dos listas pagina la propia API (tops y listing).
    masPop = populares.length > 0; masRec = recientes.length > 0;
  } else if (f.id === "zonatmoorg") {
    // v0.8.20 — el Inicio de ZonaTMO.org: los populares de su
    // biblioteca (likes_count) y las recién subidas de VERDAD
    // (/ultimas-subidas, las filas que la persona ve en el navegador,
    // resueltas con el suggest; respaldo: la biblioteca por creation).
    // En PARALELO (la lección de siempre: un timeout no tumba el
    // Inicio).
    titPop = "Populares de ZonaTMO.org"; titPopEn = "Popular on ZonaTMO.org";
    titRec = "Actualizados en ZonaTMO.org"; titRecEn = "Updated on ZonaTMO.org";
    const zoRails = await Promise.allSettled([
      zoHome(1, "likes_count"),
      zoSubidas(1).then(async function (items) { return items || await zoHome(1, "creation"); }),
    ]);
    populares = zoRails[0].status === "fulfilled" ? zoRails[0].value : [];
    recientes = zoRails[1].status === "fulfilled" ? zoRails[1].value : [];
    if (zoRails[0].status === "rejected") log("ZO home pop: " + zoRails[0].reason);
    if (zoRails[1].status === "rejected") log("ZO home rec: " + zoRails[1].reason);
    if (!populares.length && !recientes.length) {
      fuenteCaida = "ZonaTMO.org no responde: el sitio está caído o bloqueando la conexión. Cambia de fuente en la barra y vuelve a intentarlo más tarde.";
    }
    // La biblioteca y las subidas pagina la propia casa.
    masPop = populares.length > 0; masRec = recientes.length > 0;
  } else {
    // v0.4.72 — armadura de la portada: LeerCapitulo y LectorXd pedían
    // su página SIN red de seguridad (esta línea es la que tumbar la
    // pantalla entera en el teléfono: la fuente se cayó y el Inicio con
    // ella). Ahora el fallo queda confesado en el aviso y el Inicio
    // abre igual — con las demás fuentes vivas en el selector de la
    // barra y el log con la causa exacta.
    try {
      html = await getHtmlDe(f, "/");
    } catch (eHomHtml) {
      fuenteCaida = (eHomHtml && eHomHtml.userMessage) || "No respondió (" + ((eHomHtml && (eHomHtml.code || eHomHtml.message)) || "error") + ")";
      log("portada falló: " + ((eHomHtml && eHomHtml.message) || eHomHtml));
    }
    if (f.id === "lectorxd") {
    // La portada de LectorXd trae "Populares de hoy" y "Recientes". Los
    // encabezados se buscan tolerando etiquetas en medio (el HTML real
    // viene con <span> dentro de los títulos) y "Recientes" se busca
    // DESPUÉS de "Populares de hoy", porque la palabra puede aparecer
    // antes en un menú. Si algo no aparece, se vuelve a la cuadrícula
    // mixta y el log anota los encabezados que trajo la página.
    titPop = "Populares de hoy"; titPopEn = "Popular today";
    titRec = "Recientes"; titRecEn = "Recent";
    const mP = html.match(/populares(?:[^<>]|<[^>]*>){1,80}?hoy/i);
    const posP = mP ? mP.index : -1;
    const mR = posP >= 0 ? html.slice(posP + 5).match(/recientes/i) : null;
    const posR = mR ? posP + 5 + mR.index : -1;
    log("LX portada: posP=" + posP + " posR=" + posR + " html=" + html.length);
    if (posP >= 0 && posR > posP) {
      populares = cardsLX(html.slice(posP, posR), 24);
      recientes = cardsLX(html.slice(posR), 24);
      // v0.4.74 — EL DONANTE DE CARAS. Con la plantilla nueva del sitio el
      // lector estrecho ya encuentra tarjetas PERO SIN PÓSTER (captura del
      // teléfono 20 nov 15:04: los títulos salieron, las caras no) — la
      // condición de la 0.4.73 (< 3 tarjetas) ya no dispara y el amplio,
      // que sí lee las imágenes nuevas, ni entraba. Ahora el amplio SIEMPRE
      // se corre sobre cada zona: les dona la cara a las huérfanas (misma
      // serie, dirección del amplio) y si juntó más pósters que el
      // estrecho, lo reemplaza entero. Todo local, sin pedidos extra.
      const ampP = cardsLXAmplia(html.slice(posP, posR), 24);
      const ampR = cardsLXAmplia(html.slice(posR), 24);
      const donar = (amp) => {
        const mapa = {};
        for (let k = 0; k < amp.length; k++) if (amp[k].poster) mapa[amp[k].url] = amp[k].poster;
        return mapa;
      };
      const mapaP = donar(ampP);
      const mapaR = donar(ampR);
      let donadas = 0;
      populares = populares.map((x) => (!x.poster && mapaP[x.url]) ? (donadas++, Object.assign({}, x, { poster: mapaP[x.url] })) : x);
      recientes = recientes.map((x) => (!x.poster && mapaR[x.url]) ? (donadas++, Object.assign({}, x, { poster: mapaR[x.url] })) : x);
      // Respaldo: si el estrecho no pescó nada y el amplio sí, gana el amplio.
      if (!populares.length && ampP.length) populares = ampP;
      if (!recientes.length && ampR.length) recientes = ampR;
      if (donadas) log("LX caras donadas por el amplio: " + donadas);
      // v0.4.75 — LA HUELLA: el Registro del teléfono dirime con datos qué
      // hay en cada zona cuando las caras no llegan (con datos, no con
      // adivinanzas): cuántas imágenes de cada clase y el HTML crudo de
      // las primeras huérfanas de Recientes.
      const zP = html.slice(posP, posR), zR = html.slice(posR);
      // v0.4.76 — la lupa: por zona ya no cuentan solo etiquetas sino
      // VOCABULARIO (data-src, perezosos, y cuántas caras .avif/.webp/.jpg)
      // y se enseña la PRIMERA etiqueta img completa de Recientes, con la
      // huérfana ampliada a 720 letras para ver el img entero.
      const cenisos = (z) => "img=" + (z.match(/<img\b/gi) || []).length
        + " dsrc=" + (z.match(/\bdata-src=/gi) || []).length
        + " lazys=" + (z.match(/\bdata-(?:lazy|lazy-src|original|cfsrc)/gi) || []).length
        + " avif=" + (z.match(/\.avif/gi) || []).length
        + " webp=" + (z.match(/\.webp/gi) || []).length
        + " jpg=" + (z.match(/\.jpe?g/gi) || []).length;
      log("LX zona populares: " + cenisos(zP));
      log("LX zona recientes: " + cenisos(zR));
      const pir = zR.match(/<img\b[^>]*>/i);
      if (pir) log("LX recientes primera img: " + pir[0].replace(/\s+/g, " ").slice(0, 380));
      let huellas = 0;
      for (let k = 0; k < recientes.length && huellas < 2; k++) {
        if (!recientes[k].poster) {
          const posX = zR.indexOf(recientes[k].url);
          if (posX >= 0) {
            huellas++;
            log("LX huérfana sin cara: " + zR.slice(posX, posX + 720).replace(/\s+/g, " "));
          }
        }
      }
    }
    // v0.4.60 — «Recientes» de LectorXd sí tiene más: el sitio le pone
    // «Ver todo» y abre su catálogo ordenado por recientes (el mismo
    // orden del riel). «Populares de hoy» es un top fijo de 10: se
    // queda sin botón, como siempre.
    if (recientes.length) masRec = true;
    // v0.4.73 — la cadena de respaldo completa para la portada: lector
    // estrecho → lector amplio → cuadrícula del catálogo (la que SÍ
    // funciona: 24 tarjetas en el Registro del 20 nov). Si la plantilla
    // cambió de raíz, alguna de las tres la pinta.
    if (!populares.length && !recientes.length) {
      mixtas = cardsLX(html, 40);
      if (!mixtas.length) mixtas = cardsLXAmplia(html, 40);
      if (!mixtas.length) mixtas = cardsLXCat(html, 40);
    }
    if (!populares.length && !recientes.length) {
      const heads = (html.match(/<h[123][^>]*>[^<]{2,50}/gi) || []).slice(0, 6);
      log("LX portada sin secciones; h: " + heads.join(" ~ ").replace(/\s+/g, " ").slice(0, 300));
    }
  } else {
    // La portada de LeerCapitulo trae tres secciones (Tendencias,
    // Populares, Ultimos mangas) y al final «Ultimos capitulos
    // agregados». v0.4.26: el riel «Recién actualizados» se llena con
    // ESA lista (series con su capítulo más nuevo y su edad — la que
    // en la web se mueve minuto a minuto); «Ultimos mangas» son series
    // AÑADIDAS y van debajo con nombre honesto («Series añadidas»).
    const posT = html.search(/tendencias/i);
    const posP = html.search(/populares/i);
    const posU = html.search(/ultimos\s+mangas/i);
    if (posT >= 0 && posP > posT && posU > posP) {
      populares = homeCards(html.slice(posP, posU), 10)
        .concat(homeCards(html.slice(posT, posP), 24));
      actualizados = homeCards(html.slice(posU), 40);
      titUpd = "Series añadidas"; titUpdEn = "Recently added";
    } else {
      mixtas = homeCards(html, 40);
    }
    try { recientes = capsRecientesLC(html, 40); } catch (e) { log("LC caps recientes: " + ((e && e.message) || e)); }
    if (recientes.length) {
      titRec = "Recién actualizados"; titRecEn = "Just updated";
    }
    // v0.8.17 — «Populares» y «Series añadidas» de LeerCapitulo
    // continúan por el catálogo del sitio: la portada solo trae la
    // primera tanda, pero el fondo de la casa tiene miles de series
    // (el «Siguiente» de su «Ver más» las recorre página a página).
    masPop = populares.length > 0;
    }
  }
  const vp = {};
  populares = populares.filter((x) => (!vp[x.url] && (vp[x.url] = 1)));
  const vr = {};
  recientes = recientes.filter((x) => (!vr[x.url] && (vr[x.url] = 1)));
  if (!populares.length && !recientes.length && !mixtas.length) mixtas = cardsDe(f, html, 40);
  // v0.4.22 — el riel de «Mis favoritos» se retira del Inicio
  // (petición de la persona: con las colecciones del corazón ya no
  // hace falta aquí; su lista entera está en la pantalla del
  // corazón, como primera tarjeta).
  const hh = hist();
  const hTodos = Object.keys(hh).map((k) => ({ url: k, title: hh[k].title || "",
      poster: hh[k].poster || "", ts: hh[k].ts || 0,
      // v0.4.33 — la etiqueta de capítulo bajo el título (la misma
      // vía de it.label de los «Recién actualizados»): donde estabas
      // de cada serie, a la vista en el riel y en su «Ver más».
      label: (hh[k].num || "") !== "" ? "Cap. " + hh[k].num : "" }))
    .filter((x) => x.title).sort((a, b) => b.ts - a.ts);
  const hItems = hTodos.slice(0, 12);
  const railHist = hItems.length ? [
    // v0.7.0 — encabezado al estilo de video (color primario + insignia).
    seccionHeader("Seguir leyendo", "Keep reading", hTodos.length, hTodos.length >= 3 ? "railHist" : null),
    { type: "SingleChildScrollView", key: "railHist", direction: "horizontal", padding: 16,
      children: [{ type: "Row", gap: 8,
        children: hItems.map((it, i) => posterCard(it, "h-", true, i))
          // v0.4.27 — el riel enseña 12 (15 antes de la dieta 0.4.89);
          // «Ver más» abre el historial
          // entero (hasta 100 series) en cuadrícula.
          // v0.4.29 — mismo umbral bajo que los demás rieles.
          }] },
  ] : [];
  // v0.4.34 — el riel de fuentes se retira del Inicio: su lista
  // vive ahora en el selector de la barra (fuenteBtn → pantalla
  // «fuentes»), con la activa marcada y AniList al final.
  // v0.4.87 — «Lo que sigo»: la primera fila del Inicio (petición de
  // la persona), las series seguidas de TODAS las fuentes en una tira
  // sola, con chip «Cap. N» y NUEVO del vigía. Sin favoritas no hay
  // fila. El «Ver más» abre la estantería del corazón (evento
  // favsOpen, la pantalla que ya existe).
  const sigoTodos = sigoItemsDe(sigoPool(), getJson("vigia", {}), Date.now());
  // v0.4.90 — la ventanita de la fila se REPARTE (estrella / listas en
  // torno); el lote completo va al riel «railSigo» para su «Ver más».
  const sigoItems = sigoMezcla(sigoTodos, 12);
  const railSigo = sigoItems.length ? [
    seccionHeader("Lo que sigo", "Following", sigoTodos.length, sigoTodos.length >= 3 ? "railSigo" : null),
    { type: "SingleChildScrollView", key: "railSigo", direction: "horizontal", padding: 16,
      children: [{ type: "Row", gap: 8,
        children: sigoItems.map((it, i) => posterCard(it, "s-", true, i))
          }] },
  ] : [];
  const gridSeries = mixtas.length ? [
    // v0.7.0 — encabezado al estilo de video; la cuadrícula baja de 18
    // a 12 tarjetas para pagar los nodos del Top 10 nuevo (dieta del
    // tope de 600 del contrato, lección 0.4.89).
    seccionHeader("Series de " + f.nombre, f.nombre + " series", mixtas.length),
    gridOf(mixtas.slice(0, 12), VACIO_SERIES),
  ] : [];
  const catalogo = [
    { type: "Card", key: "catEntry", flush: true, onTap: { event: "openCatalog" },
      children: [
        { type: "Text", text: "Catálogo completo · " + f.nombre, textEn: "Full catalog · " + f.nombre,
          style: "h3", padding: 16 },
        { type: "Text", text: f.id === "lectorxd"
            ? "Explora por tipo, estado y orden"
            : "Explora por género, tipo y estado",
          textEn: "Browse with filters", style: "caption", color: "muted", padding: 16 },
      ] },
  ];
  // v0.4.17 — Mangas.in con sus listas cerradas: el botón de la
  // revisión donde deberían estar las populares. La persona lo toca,
  // Kino abre su ventanita sobre el catálogo bloqueado (toque =
  // contexto legal) y la portada se recarga con sus series.
  const msAviso = msPopBloqueada ? [
    seccionHeader(titPop, titPopEn, 0),
    { type: "Card", key: "msRevision", flush: true, onTap: { event: "msRevision" },
      children: [
        { type: "Text", text: "Mangas.in tiene sus listas cerradas",
          textEn: "Mangas.in has its lists closed", style: "h3", padding: 16 },
        { type: "Text",
          text: "Toca aquí: se abre el catálogo del sitio en una ventanita. Espera a que cargue, toca «Listo» y las populares salen de esa página.",
          textEn: "Tap here: the site catalog opens in a small window. Wait for it to load, tap \"Done\" and the popular list comes from that page.",
          style: "caption", color: "muted", padding: 16 },
      ] },
  ] : [];
  // v0.4.55 — el riel «Para ti» se dibuja también cuando la fuente
  // no trajo nada: la puerta del descubrimiento siempre visible.
  const paraRail = paraTiRail();
  // v0.8.0 «LA CASA DE PELÍCULA» — LOS CHIPS SUBEN: los géneros recién
  // bajado del hero (como en Fylmo/MegaVideo) con su puerta «Adultos
  // +18» al lado (el chip rosa de MegaVideo). Solo donde la fuente
  // tiene lista propia; honesto, sin tira vacía.
  const chipsArriba = chipsGenero(f).concat(chipsPuertas());
  // v0.4.72 — el aviso de la fuente caída: su sección con tarjeta
  // honesta arriba de las populares (que ahora estarían vacías).
  const avisoFuente = fuenteCaida ? [
    { type: "Card", key: "fuenteCaidaCard", flush: true, onTap: { event: "fuentesOpen" },
      children: [
        { type: "Text", text: f.nombre + " no respondió", textEn: f.nombre + " did not respond",
          style: "h3", padding: 16 },
        { type: "Text",
          text: fuenteCaida + " — toca aquí para leer esta serie en otra fuente (o Reintentar más abajo cuando el sitio vuelva).",
          textEn: fuenteCaida + " — tap here to switch to another source, or Retry below when the site is back.",
          style: "caption", color: "muted", padding: 16 },
      ] },
  ] : [];
  if (!populares.length && !recientes.length && !mixtas.length && !msAviso.length && !paraRail.length && !avisoFuente.length && !railSigo.length) return VACIO_SERIES;
  // v0.4.27 — cada riel deja su sección en el almacén para su «Ver
  // más»: la cuadrícula la lee de ahí (el patrón del catálogo), y el
  // botón «Cargar más del sitio» solo aparece donde mas dice que la
  // fuente tiene otra página de ESA sección.
  const guardarRiel = function (key, obj) {
    try {
      // v0.8.16 — cada riel nace con su primera marca (la página 1 del
      // sitio empieza en 0) y su página de vista en 1.
      if (!setJsonCache("riel:" + key, Object.assign({ marcas: [0], vpag: 1 }, obj))) log("riel " + key + " sin guardar: almacén lleno");
    } catch (e) { log("riel " + key + " sin guardar: " + ((e && e.message) || e)); }
  };
  if (populares.length) guardarRiel("railPop", { f: f.id, tit: titPop, titEn: titPopEn,
    via: msVia, items: populares, page: 1, mas: masPop, start: 0 });
  if (recientes.length) guardarRiel("railRec", { f: f.id, tit: titRec, titEn: titRecEn,
    via: "", items: recientes, page: 1, mas: masRec, start: 0 });
  if (actualizados.length) guardarRiel("railUpd", { f: f.id, tit: titUpd, titEn: titUpdEn,
    via: "", items: actualizados, page: 1,
    // v0.8.17 — Mangas.in (el feed lasted) y LeerCapitulo (el catálogo
    // del sitio) también tienen más páginas tras su tanda de portada.
    mas: f.id === "mangaoni" || f.id === "manhwaweb" || f.id === "mangasin" || f.id === "leercapitulo",
    start: 0 });
  if (hTodos.length) guardarRiel("railHist", { f: "hist", tit: "Seguir leyendo",
    titEn: "Keep reading", items: hTodos, page: 1, mas: false, start: 0 });
  // v0.4.90 — el lote completo de «Lo que sigo» también deja su riel:
  // su «Ver más» abre la cuadrícula con TODO (estrella + listas).
  if (sigoTodos.length) guardarRiel("railSigo", { f: "sigo", tit: "Lo que sigo",
    titEn: "Following", items: sigoTodos, page: 1, mas: false, start: 0 });
  // v0.4.29 — ya están los rieles guardados con sus URLs cortas; para
  // ESTE dibujado las portadas de las casas con muro (ManhwaWeb y,
  // desde la v0.4.30, Mangas.in) se cambian por sus copias locales
  // del almacén.
  if (f.id === "manhwaweb" || f.id === "mangasin") {
    decoraMurosReset();
    populares = decoraMuros(populares);
    recientes = decoraMuros(recientes);
    // v0.4.45 — «Lo más leído» de ManhwaWeb también es de la casa con
    // muro: su portada viaja como copia local cuando ya está.
    actualizados = decoraMuros(actualizados);
  }
  // v0.4.33 — el hero del Inicio: una sola serie destacada arriba de
  // todo, el banner oficial de Kino (el mismo de la portada de su
  // lado de video). Sale de las populares de la fuente activa y rota
  // de a una por día (la fecha decide, no el azar: el mismo día, la
  // misma serie — así el Inicio no cambia bajo los dedos). En las
  // casas con muro la portada ya es la copia local convertida; si el
  // pintor no la admite en un banner, el hero se dibuja igual con su
  // título, su línea y sus botones (la imagen se descarta, no la
  // pantalla). El segundo botón abre las populares en cuadrícula.
  // v0.4.79 — NUEVO en la cabeza de la fila fresca del Inicio (la lista
  // de «Recién actualizados»/«Últimas actualizaciones» de cada fuente,
  // llámese como la llame su riel): copias ligeras SOLO para el dibujo
  // de hoy; el almacén guardó el riel con las originales, así «Ver más»
  // y «Cargar más» no heredan la insignia. Tope 3: la fila dice
  // «novedad reciente», no catálogo completo. La tira «Series añadidas»
  // de LeerCapitulo queda FUERA (añadida no es actualizada).
  const conNuevo = function (lista) {
    return lista.map(function (it, i) {
      return i < 3 ? Object.assign({}, it, { nuevo: true }) : it;
    });
  };
  const recVista = conNuevo(recientes);
  let hero = [];
  if (populares.length) {
    const dia = Math.floor(Date.now() / 86400000);
    const it = populares[dia % populares.length];
    if (it && it.title && it.url) {
    // v0.8.0 «LA CASA DE PELÍCULA» — el hero de película primero: la
    // portada 16:9 a sangre con el título montado sobre la imagen y
    // sus dos botones («Leer ahora» + «Populares»). Sin imagen
    // http/https cae al heroCard de la casa (el hero jamás muere).
    const hFull = heroFullDe(it, "Destacado de hoy en " + f.nombre,
      "Today's pick on " + f.nombre, "Populares", "Popular", "verMas", "railPop");
    if (hFull) {
      hero = [hFull];
    } else {
    const hNodo = {
      type: "heroCard",
      title: String(it.title).slice(0, 60),
      titleEn: String(it.title).slice(0, 60),
      text: "Destacado de hoy en " + f.nombre,
      textEn: "Today's pick on " + f.nombre,
      buttons: [
        // v0.7.0 — el botón habla de LEER (la adaptación manga del
        // «Ver ahora» de Fylmo/MegaVideo; antes «Ver serie»).
        { type: "ElevatedButton", labelText: "Leer ahora", labelTextEn: "Read now",
          onPressed: { event: "openSeries", arg: it.url } },
        { type: "TextButton", labelText: "Populares", labelTextEn: "Popular",
          onPressed: { event: "verMas", arg: "railPop" } },
      ],
    };
    // v0.7.0 — el banner de la casa SOLO digiere http/https: si el
    // muro ya decoró la portada como copia local (data:), viaja la
    // ORIGINAL (posterOrig) con su presentación de Referer (headers,
    // que heroCard acepta). Sin imagen http/https el hero se dibuja
    // igual con su título y sus botones (el banner no muere).
    const hImg = posterHttpDe(it);
    if (hImg) {
      hNodo.image = hImg;
      const hHdrs = imgHeadersDeUrl(it.url);
      if (hHdrs) hNodo.headers = hHdrs;
    }
    hero = [hNodo];
    }
    }
  }
  // v0.7.0 «EL ESTILO DE VIDEO» — LA FIRMA: el «Top 10 de la semana»,
  // de las populares de la fuente, con el número ENORME pintado sobre
  // la portada (Fylmo lo trae verde, MegaVideo con borde: aquí viaja
  // en el color primario del tema de la persona). Después del hero,
  // como en las capturas. Su «Ver más» abre las populares enteras
  // (railPop, el riel guardado de siempre: sin sección nueva en el
  // almacén). Con menos de 3 no se dibuja (el riel honesto de siempre).
  const topItems = populares.slice(0, 10);
  const railTop = topItems.length >= 3 ? [
    seccionHeader("Top 10 de la semana", "Top 10 of the week", topItems.length, "railPop"),
    { type: "SingleChildScrollView", key: "railTop", direction: "horizontal", padding: 16,
      children: [{ type: "Row", gap: 8,
        children: topItems.map((it, i) => topCardDe(it, i + 1, "t-"))
          }] },
  ] : [];
  // v0.8.0 — los actualizados dejan el riel y viven en CUADRÍCULA de 3
  // (la de «recién agregadas» de las capturas), con su «Ver más» en el
  // encabezado hacia el riel de siempre (que ya quedó en el almacén).
  // Aquí, ya pasadas por decoraMuros: las portadas de las casas con
  // muro viajan como copias locales convertidas, como en los rieles.
  const gridUpd = actualizados.length ? [
    seccionHeader(titUpd, titUpdEn, actualizados.length, actualizados.length >= 3 ? "railUpd" : null),
    { type: "ListView", key: "gridUpd",
      columns: { compact: 3, medium: 4, expanded: 6 },
      items: actualizados.slice(0, 12).map((it) => posterCard(it, "u-", false)) },
  ] : [];
  // v0.4.33 — orden de la portada: el hero, «Seguir leyendo» de
  // protagonista, el contenido de la fuente y al final el catálogo
  // (las fuentes viven en el selector de la barra desde la v0.4.34).
  // v0.4.87 — «Lo que sigo» se mete como PRIMERA fila de series, entre
  // el hero (el banner de «Destacado de hoy») y «Seguir leyendo».
  // v0.8.0 «LA CASA DE PELÍCULA» — ORDEN DE PELÍCULA: hero, la alerta
  // de la fuente caída arriba de todo lo demás (que no la tape el
  // contenido), los chips recién bajado del hero, el Top 10 y las
  // filas de la persona; el SERVICIO (aviso de Mangas.in, scans,
  // catálogo) al FINAL, como pidió la persona.
  // v0.8.7 «LA PROPINA»: el botón Donar bajo el destacado, como la
  // casa de Kinora — el Ko-fi de Susejing; Kino pide confirmación
  // antes de abrir el enlace externo. Va tras el hero y antes de los
  // avisos: siempre a la vista, caiga o no la fuente.
  const donar = [
    { type: "Button", key: "btnDonar", labelText: "Donar", labelTextEn: "Donate",
      onPressed: { go: { url: { href: "https://ko-fi.com/susejlegend", title: "Apoyar a Susejing en Ko-fi" } } },
      alignSelf: "center" },
  ];
  return { type: "SingleChildScrollView", key: "home", children: []
    .concat(hero)
    .concat(donar)
    .concat(avisoFuente)
    .concat(chipsArriba)
    .concat(railTop)
    .concat(railSigo)
    .concat(railHist)
    .concat(paraRail)
    .concat(railOf(titPop, titPopEn, populares, "railPop", "p-"))
    .concat(railOf(titRec, titRecEn, recVista, "railRec", "r-"))
    .concat(gridUpd)
    .concat(msAviso)
    .concat(seccionScans)
    .concat(gridSeries)
    .concat(catalogo) };
}

function detalleSinCaps(url) {
  const f = fuenteDeUrl(url);
  if (f && f.id === "lectorxd")
    return "No hay capítulos legibles de esta serie en LectorXd: si es +18, la cierra sin cuenta. Prueba otra serie.";
  if (f && f.id === "manhwaweb")
    return "ManhwaWeb no entregó capítulos de esta serie: puede ser +18 (quedan fuera de su biblioteca pública, como en MangaOni) o estar retirada. Prueba otra serie.";
  if (f && f.id === "mangadex")
    return "MangaDex no tiene capítulos legibles en español de esta serie: sus capítulos en español suelen ser solo enlaces a otras webs (series licenciadas) o la serie está retirada. Prueba esta serie en otra fuente.";
  if (f && f.id === "inmanga")
    return "InManga no devolvió capítulos de esta serie. Si vuelve a pasar, mándame el log de depuración.";
  if (f && f.id === "mangaoni")
    return "MangaOni no devolvió capítulos de esta serie: si es +18, su puerta la bloquea; si no, mándame el log de depuración.";
  return "No se encontraron capítulos para esta serie.";
}

function detailTree(state) {
  const d = state.detail;
  if (!d) return loadingTree("Cargando serie…");
  const meta = d.meta || {};
  const chapters = Array.isArray(d.chapters) ? d.chapters : [];
  const hInfo = hist()[d.url];
  // v0.4.49 — la reseña propia de la serie, si ya la escribió.
  const res = resenaDe(d.url);
  const resTxt = res ? res.text : "";
  // El historial guarda el índice ABSOLUTO del capítulo (independiente
  // de la ventana que se esté viendo); "Continuar" lo abre aunque esté
  // en otra ventana de la lista.
  const hIdx = hInfo && hInfo.idx >= 0 ? hInfo.idx : -1;
  const capStart = d.capStart || 0;
  const capsTotal = d.capsTotal || chapters.length;
  if (!chapters.length) {
    return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
      { type: "Icon", name: "error", color: "muted" },
      { type: "Text", text: detalleSinCaps(d.url), color: "muted" },
      { type: "ElevatedButton", icon: "arrow_back", labelText: "Volver", labelTextEn: "Back",
        onPressed: { event: "popBack" } },
    ] };
  }
  // v0.8.9 — LA PORTADA COMPLETA, SIN RECORTES: la persona probó la
  // horizontal 16:9 de la 0.8.8 en su teléfono y TODA portada salía
  // recortada (las portadas de manga son verticales: el recorte
  // `cover` a lo ancho solo enseña una franja). Ahora el banner es
  // 3:2 (más bajito) con fit: "contain": la portada entera, sin
  // perder ni un pelo, centrada a lo ancho. Sin width: se estira sola.
  const cover = meta.poster
    ? { type: "Image", key: "portadaDetalle", url: imgLocalDe(meta.poster) || meta.poster,
        aspect: "3:2", fit: "contain",
        alt: meta.title, fallback: { type: "Icon", name: "list" } }
    : { type: "Icon", name: "list", key: "portadaDetalle" };
  // v0.4.35 — la portada del detalle de una serie con muro, con su
  // presentación para el pintor nuevo (la copia local convertida sigue
  // ganando si existe: esta es su red de respaldo).
  const hdrsC = imgHeadersDeUrl(d.url);
  if (hdrsC && meta.poster) cover.headers = hdrsC;
  // v0.8.8 — la cabecera pasa de fila (miniatura al lado de la info)
  // a COLUMNA: primero la portada horizontal a todo el ancho, debajo
  // la info completa. Sin espacios muertos: la portada lo tapa todo.
  const head = {
    type: "Column", key: "cabeceraDetalle", crossAxisAlignment: "stretch",
    children: [
      cover,
      { type: "Column", key: "infoDetalle", gap: 8, padding: 16, crossAxisAlignment: "start", children: [
        { type: "Text", text: meta.title || d.url, style: "h2" },
        { type: "Text", text: chapters.length + " capítulos",
          textEn: chapters.length + " chapters", color: "muted", style: "caption" },
        // v0.4.33 — la barra de progreso de lectura: cuánto llevas de
        // la serie, a la vista (el índice del historial es absoluto,
        // así que el conteo es correcto en cualquier ventana de la
        // lista). Sin historial de esta serie no se dibuja.
        hIdx >= 0 && capsTotal > 0 ? { type: "LinearProgressIndicator",
          value: Math.min(1, (hIdx + 1) / capsTotal),
          labelText: "Llevas " + (hIdx + 1) + " de " + capsTotal + " capítulos",
          labelTextEn: (hIdx + 1) + " of " + capsTotal + " chapters" } : null,
        meta.overview ? { type: "Text", text: meta.overview.slice(0, 1500), style: "p", color: "muted" } : null,
        // v0.4.81 — LAS ETIQUETAS: los géneros de la ficha, abajito de
        // la sinopsis (Badges del lienzo, tope 10, sin repetidos).
        (meta.generos && meta.generos.length) ? { type: "Row", gap: 8, wrap: true, key: "filaGeneros",
          children: meta.generos.map(function (g) { return { type: "Badge", text: g }; }) } : null,
        // v0.4.49 — la reseña propia, a la vista bajo la sinopsis.
        resTxt ? { type: "Text", text: "Tu reseña: " + resTxt.slice(0, 600),
          textEn: "Your review: " + resTxt.slice(0, 600),
          style: "p", color: "muted" } : null,
        {
          type: "Row", gap: 8, wrap: true, children: [
            { type: "ElevatedButton", key: "start", icon: "play",
              labelText: "Empezar a leer", labelTextEn: "Start reading",
              onPressed: { event: "read", arg: "0" } },
            { type: "ElevatedButton", key: "latest", icon: "expand_more",
              labelText: "Leer lo último", labelTextEn: "Read latest",
              onPressed: { event: "read", arg: String(chapters.length - 1) } },
            { type: "ElevatedButton", key: "continuar", icon: "play_arrow",
              labelText: hIdx >= 0 ? "Continuar: cap. " + (hInfo.num || "?") : "Continuar",
              labelTextEn: hIdx >= 0 ? "Continue: ch. " + (hInfo.num || "?") : "Continue",
              onPressed: { event: "seguirLeyendo", arg: String(hIdx) },
              enabled: hIdx >= 0, hidden: hIdx < 0 },
            { type: "ElevatedButton", key: "fav", icon: isFav(d.url) ? "heart" : "star",
              labelText: isFav(d.url) ? "Quitar de favoritos" : "Añadir a favoritos",
              labelTextEn: isFav(d.url) ? "Remove favourite" : "Add favourite",
              onPressed: "fav" },
            { type: "ElevatedButton", key: "colAddBtn", icon: "add",
              labelText: "Añadir a colección", labelTextEn: "Add to collection",
              onPressed: "colAdd" },
            // v0.4.49 — la reseña propia: escribir, editar o borrar lo
            // que la persona opina de la serie.
            { type: "ElevatedButton", key: "resBtn", icon: resTxt ? "edit" : "rate_review",
              labelText: resTxt ? "Editar reseña" : "Mi reseña",
              labelTextEn: resTxt ? "Edit review" : "My review",
              onPressed: "resenaAbrir" },
          ],
        },
      ].filter(Boolean) },
    ],
  };
  // Lista única estilo Yuri Online: un ListView con head + contador + un
  // ListTile por capítulo (1 nodo por capítulo). La lista vieja usaba
  // Card+Text (2 nodos por capítulo): con series largas superaba los 600
  // nodos que Kino admite por pantalla y la descartaba entera (pantalla negra).
  const items = [head];
  const totalTxt = capsTotal > chapters.length
    ? "Capítulos " + (capStart + 1) + "–" + (capStart + chapters.length) + " de " + capsTotal
    : chapters.length + " capítulos";
  // v0.8.0 — el encabezado de la lista de capítulos al estilo de video.
  items.push(seccionHeader(totalTxt, chapters.length + " chapters", capsTotal));
  // Fila de ventanas: en series largas la lista se pasea de VENTANA_CAPS
  // en VENTANA_CAPS con estos dos botones (arriba y abajo de la lista).
  const navFila = (pref) => ({ type: "Row", key: pref + "nav", gap: 8, wrap: true, padding: { x: 16 }, children: [
    capStart > 0
      ? { type: "ElevatedButton", key: pref + "navPrev", icon: "arrow_upward",
          labelText: "Capítulos más recientes", labelTextEn: "Newer chapters",
          onPressed: { event: "capsPrev" } } : null,
    capStart + chapters.length < capsTotal
      ? { type: "ElevatedButton", key: pref + "navNext", icon: "arrow_downward",
          labelText: "Capítulos más antiguos", labelTextEn: "Older chapters",
          onPressed: { event: "capsNext" } } : null,
  ].filter(Boolean) });
  if (capStart > 0 || capStart + chapters.length < capsTotal) {
    items.push(navFila("ar"));
  }
  const leidos = hIdx - capStart;   // hasta qué fila de ESTA ventana llegó
  for (let i = 0; i < chapters.length; i++) {
    items.push({
      type: "ListTile", key: "cap" + i, dense: true,
      title: "Capítulo " + chapters[i].num + (hIdx >= 0 && i <= leidos ? " ✓" : ""),
      onTap: { event: "read", arg: String(i) },
    });
  }
  if (capStart > 0 || capStart + chapters.length < capsTotal) {
    items.push(navFila("ab"));
  }
  // v0.4.66 — RIEL DE RELACIONADOS: al pie de los capítulos, las
  // portadas de la familia de la serie (secuela, precuela, spin-off…)
  // según AniList — las trae cargarSerie con su caché de 7 días; sin
  // vínculo con AniList (o sin relacionados) no se dibuja nada.
  try {
    const alVincD = getJson("alId:" + d.url, null);
    const alIdD = (meta.anilistId) || (alVincD && alVincD.al) || 0;
    if (alIdD) {
      const relC = getJson("rel:" + d.url, null);
      const rel = relC && Array.isArray(relC.items) ? relC.items : [];
      if (rel.length) {
        items.push(seccionHeader("Relacionados", "Related", rel.length));
        items.push({ type: "SingleChildScrollView", key: "relRail", direction: "horizontal", padding: 16,
          children: [{ type: "Row", gap: 8,
            children: rel.map((it, i) => relCard(it, i)) }] });
      }
      // v0.4.67 — EL RIEL DEL AUTOR: sus otras obras, si AniList las
      // trajo (mismo caché de 7 días que los relacionados).
      const autC = getJson("autor:" + d.url, null);
      const aut = autC && Array.isArray(autC.items) ? autC.items : [];
      if (aut.length) {
        items.push(seccionHeader("Del mismo autor", "By the same author", aut.length));
        items.push({ type: "SingleChildScrollView", key: "autorRail", direction: "horizontal", padding: 16,
          children: [{ type: "Row", gap: 8,
            children: aut.map((it, i) => { const c = relCard(it, i); c.key = "aut-" + i; return c; }) }] });
      }
    }
  } catch (e) { /* sin relacionados no pasa nada */ }
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barDetail", title: String(meta.title || "Serie").slice(0, 30),
      leading: { type: "IconButton", key: "backFromDetail", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "ListView", key: "detailBody", items: items },
  };
}

// Lector de Kino 0.9.81 (docs screen-components.md, "Image" y "Un
// lector" de screen-reference.md): con fit "width" la imagen toma el
// ANCHO de su caja y su alto propio, así una página o una tira larga
// nunca se corta — sin medir bytes, sin tabla de cajas. El aspect
// "w:h" (cualquier ancho sobre alto de 0,2 a 5) solo guarda el hueco
// hasta que la imagen carga; se arma con la proporción MEDIDA de cada
// página (dims) o con la mediana del capítulo como guía. Un Kino más
// antiguo lee fit como cover y aspect solo en las 4 formas fijas: por
// eso el aspect va en la forma "1:X" y el nodo no lleva width/height
// (una caja explícita angosta limitaría el ancho incluso con fit).

function pageNodes(p, i, ratioGuia, sinFallback) {
  const url = typeof p === "string" ? p : p.url;
  const w = (p && p.w) || 0, h = (p && p.h) || 0;
  let ratio = w > 0 && h > 0 ? h / w : (ratioGuia || 1.4);
  if (!(ratio >= 0.2)) ratio = 0.2;
  if (ratio > 5) ratio = 5;
  const aspect = "1:" + (Math.round(ratio * 100) / 100);
  // El fallback (un nodo Column + un Text) sobra en el modo páginas:
  // con 250 páginas llevaría el árbol por encima de los 600 nodos que
  // Kino admite por pantalla. Sin fallback, una imagen que falla
  // muestra la marca de Kino.
  const nodo = {
    type: "Image", key: "p" + i, url: url,
    alt: "Página " + (i + 1), altEn: "Page " + (i + 1),
    fit: "width",
    aspect: aspect,
  };
  if (!sinFallback) {
    nodo.fallback = { type: "Column", padding: 16, children: [
      { type: "Text", text: "Página " + (i + 1), textEn: "Page " + (i + 1), color: "muted" } ] };
  }
  return [nodo];
}

// v0.4.40 — la página de un capítulo con muro SIN copia local, dibujada
// EN DIRECTO del sitio: el mismo Image de siempre con la presentación
// nueva (headers, Kino 0.9.83) — la baja el propio Kino (caché, de 4
// en 4) y sin tope de tamaño. La presentación solo viaja si la
// dirección de la página y su Referer están en los hosts del
// manifiesto (las casas del muro ya están); un Kino sin `headers` la
// pide desnuda, el muro la niega y queda el hueco honrado del
// fallback — la ventanita sigue de respaldo. En el modo páginas no
// hay fallback (el tope de nodos del widget pages manda).
function muroPageDirecta(p, i, ratioGuia, sinFallback) {
  const nodo = pageNodes(p, i, ratioGuia, true)[0];
  const hdrs = imgHeadersDeUrl(p && p.url);
  if (hdrs) nodo.headers = hdrs;
  if (!sinFallback) {
    nodo.fallback = { type: "Text", key: "nf" + i,
      text: "Página " + (i + 1) + " no se dibujó — abre el capítulo de nuevo o toca «Leer en ventanita»",
      textEn: "Page " + (i + 1) + " did not draw — reopen the chapter or use «Read in the small window»",
      color: "muted", style: "caption", padding: 12 };
  }
  return nodo;
}

// El widget pages (apiVersion 17, Kino 0.9.81): páginas a pantalla
// completa que se pasan con el dedo, con la barra de progreso fina de
// Kino y zoom en cada página. Un Kino más antiguo descarta el nodo,
// así que SOLO se ofrece si el runtime lo declara.
function pagesDisponible() {
  try {
    return typeof kino === "object" && kino !== null &&
      typeof kino.screen === "object" && kino.screen !== null &&
      Array.isArray(kino.screen.widgets) &&
      kino.screen.widgets.indexOf("pages") >= 0;
  } catch (e) { return false; }
}

function modoLectorPref() {
  return getJson("modoLector", "tira") === "paginas" ? "paginas" : "tira";
}

// El modo páginas solo procede con el widget disponible y un capítulo
// de 2 a 250 páginas (los límites del widget con progress "bar").
function modoLectorEfectivo(n) {
  const puede = pagesDisponible() && n >= 2 && n <= 250;
  return puede && modoLectorPref() === "paginas" ? "paginas" : "tira";
}

function readerTree(state, ev) {
  // v0.4.125 «A PANTALLA COMPLETA DE VERDAD»: Kino 0.9.94+ trae la
  // capacidad immersive (additiva: no pide apiVersion nuevo). El Scaffold
  // del lector la pide cuando el Kino la anuncia (caps): sin barra de
  // Kino, contenido de borde a borde y el cierre flotante lo dibuja Kino
  // (mas Atras y «Salir del lector»). Los controles se apartan de la
  // barra de gestos con insets.bottom. En un Kino viejo (sin caps) todo
  // queda exactamente como hoy.
  const capsEv = (ev && ev.caps) || null;
  const insetsEv = (ev && ev.insets) || null;
  const full = !!(capsEv && capsEv.indexOf && capsEv.indexOf("immersive") !== -1);
  const insBottom = full && insetsEv ? (Number(insetsEv.bottom) || 0) : 0;
  const r = state.reader;
  if (!r || !Array.isArray(r.images) || !r.images.length) {
    return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
      { type: "Icon", name: "error", color: "muted" },
      { type: "Text", text: "Este capítulo no tiene páginas cargadas.",
        textEn: "This chapter has no pages loaded.", color: "muted" },

      { type: "ElevatedButton", icon: "arrow_back", labelText: "Volver", labelTextEn: "Back",
        onPressed: { event: "popBack" } },
    ] };
  }
  const d = state.detail;
  const chapters = (d && Array.isArray(d.chapters)) ? d.chapters : [];
  const idx = r.idx || 0;
  const ch = chapters[idx];
  const hasNext = idx + 1 < chapters.length;
  const hasPrev = idx > 0;
  const chKey = ch ? String(ch.num).replace(/[^a-z0-9]/gi, "") : String(idx);
  const scrollKey = "pages-" + idx + "-" + chKey + "-" + (r.tk || 0);
  const medidas = r.images.filter((p) => p && p.w > 0 && p.h > 0).map((p) => p.h / p.w);
  medidas.sort((a, b) => a - b);
  const ratioGuia = medidas.length ? medidas[parseInt((medidas.length - 1) / 2, 10)] : 0;
  // v0.4.20 — el diagnóstico de la séptima prueba cerró el caso: Kino
  // no puede DIBUJAR las páginas de Mangas.in (el sitio las niega a su
  // pintor de imágenes porque no sabe presentarse). La nota honesta lo
  // dice arriba, con el botón «leer en ventanita» al lado (el lector
  // del propio sitio SÍ las enseña). Si el sitio no entregó ninguna
  // página ni siquiera para medir, el aviso de v0.4.17 sigue mandando
  // — ahora con el mismo botón.
  const esMs = d && d.url && d.url.indexOf("/ms/") === 0;
  // v0.4.28 — ManhwaWeb en la misma situación que Mangas.in: su casa
  // de imágenes niega el paso al pintor de Kino (comprobado desde el
  // servidor de pruebas; el diagnóstico por hora dirá si desde el
  // teléfono es distinto).
  const esMw = d && d.url && d.url.indexOf("/mw/") === 0;
  // v0.4.94 — MangaBall entra al lector con muro: sus páginas sin
  // copia local se dibujan EN DIRECTO con la presentación (el 403 del
  // teléfono lo exigió: solo leían las páginas ya convertidas).
  const esMb = d && d.url && d.url.indexOf("/mb/") === 0;
  const esMuro = esMs || esMw || esMb;
  // v0.4.114 — hitomi entra al lector con presentación: su CDN niega
  // el paso sin el Referer de la casa (el teléfono lo confirmó el
  // 30 nov: catálogo y fichas listos, páginas sin pintar, el mismo
  // cuadro del 403 de MangaBall). Sin muro (hitomi no guarda copias
  // locales): cada página viaja como Image.headers con el Referer de
  // hitomi.la — la receta de muroPageDirecta, aplicada a la tira y al
  // modo páginas. Un Kino sin `headers` la pide desnuda y queda el
  // hueco honrado del fallback, como siempre.
  const esHn = d && d.url && d.url.indexOf("/hn/") === 0;
  function paginaConPresentacion(p, i, ratio, sinFallback) {
    const nodo = pageNodes(p, i, ratio, sinFallback)[0];
    const hdrs = imgHeadersDeUrl(typeof p === "string" ? p : (p && p.url));
    if (hdrs && nodo) nodo.headers = hdrs;
    return nodo;
  }
  // v0.4.30 — el lector con muro dibuja las páginas CONVERTIDAS (las
  // copias locales «pgd:»: la receta de las portadas aplicada a las
  // páginas). v0.4.40 — la que aún no está guardada ya no es un hueco:
  // se dibuja EN DIRECTO del sitio con presentación (Image.headers),
  // y el hueco honrado solo queda de fallback si el muro la niega.
  // Las tandas siguen guardando copias al acercarse la persona al
  // final (o con «Bajar más páginas»).
  let convN = 0;
  if (esMuro) for (let ci = 0; ci < r.images.length; ci++) if (pgdDe(r.images[ci].url)) convN++;
  // v0.4.31 — las demasiado grandes (reader.grande): nunca tendrán
  // copia local posible (el tope de data URL), pero desde v0.4.40 se
  // dibujan en directo sin tope; no cuentan como «por bajar».
  const gset = muroSetDe(r.grande);
  let grandeN = 0;
  for (let gi = 0; gi < r.images.length; gi++) if (gset[gi]) grandeN++;
  const btnVentanaLeer = { type: "TextButton", key: "btnLeerVentana", labelText: "Leer en ventanita",
    labelTextEn: "Read in the small window", onPressed: "msLeerVentana" };
  // v0.4.41 — las notas del muro al abrir el capítulo se retiran:
  // pedidas por la persona tras probarlas en el teléfono («solo tapan
  // más las páginas»). Con las imágenes ya dibujándose en directo
  // (v0.4.40) no hay nada que explicar — el Registro y la ventanita
  // (al final del capítulo) siguen de respaldo, y el aviso de «el
  // sitio no entregó ninguna página» sigue: ese sí dice algo que
  // hacer.
  const avisoMs = ((esMs || esMw) && !medidas.length && !convN) ? [
    { type: "Column", padding: 16, gap: 8, crossAxisAlignment: "center", children: [
      { type: "Text", text: "El sitio no entregó ninguna de las " + r.images.length + " páginas.",
        textEn: "The site served none of the " + r.images.length + " pages.", style: "h4" },
      { type: "Text",
        text: esMw
          ? "ManhwaWeb no entregó ni una página para medir: su casa de imágenes suele negarlas a quien no se presenta. Toca «Leer en ventanita» para leer el capítulo en el lector del propio sitio, y manda el Registro si quieres que vea el motivo exacto."
          : "Si las listas de Mangas.in siguen cerradas, ábrelas desde la portada (el botón «Mangas.in tiene sus listas cerradas») y vuelve a abrir el capítulo. Si ya lo hiciste, manda el Registro: dirá el motivo exacto.",
        textEn: "If the site keeps refusing, open it from home and retry. If already done, send the log: it will say the exact reason.",
        style: "caption", color: "muted" },
      Object.assign({}, btnVentanaLeer, { key: "btnLeerVentanaAviso" }),
    ] },
  ] : [];
  const modo = modoLectorEfectivo(r.images.length);
  // v0.4.41 — LA BARRA LIMPIA, SIEMPRE: probado en el teléfono, el
  // ojo ocultaba las letras y dejaba la fila fina con solo la
  // flechita de salida — exactamente lo que la persona quiere ver
  // SIEMPRE, sin botón naranja flotante que tape las páginas. El
  // título invisible (PNG transparente) y la flechita de salida se
  // quedan; el ojo (barra y flotante) y la pantalla completa se
  // retiran. El panel de controles sigue viajando al final del
  // capítulo.
  const pg = state.inputs && typeof state.inputs.pgs === "number" && state.inputs.pgs >= 0
    ? state.inputs.pgs : 0;
  let cuerpo;
  let desde = 0;
  if (modo === "paginas") {
    // Modo páginas (Kino 0.9.81): una página a la vez, se pasa con el
    // dedo, barra fina de progreso de Kino y zoom (pellizco) dentro de
    // cada página. La página en la que se quedó vive en
    // state.inputs.pgs y la guarda el evento pgChanged.
    // v0.4.30 — con muro: cada página convertida se dibuja desde el
    // almacén y la que no, EN DIRECTO del sitio con presentación
    // (v0.4.40); el botón «Bajar más páginas» guarda copias locales y
    // va de última página del pages. Muy atrás de la página vista las
    // páginas se dibujan como texto barato para no inflar el árbol: al
    // volver a ellas, el aviso de página las trae al presente.
    const maxPag = Math.min(r.images.length, 249);
    const ventIni = esMuro ? Math.max(0, pg - 25) : 0;
    const hijos = [];
    for (let i = 0; i < maxPag; i++) {
      const p = r.images[i];
      const dat = esMuro && i >= ventIni ? pgdDe(p.url) : null;
      hijos.push({ type: "SingleChildScrollView", key: "z" + i, zoom: true,
        children: [dat
          ? pageNodes({ url: dat, w: p.w, h: p.h }, i, ratioGuia, true)[0]
          : (esMuro
            ? (i >= ventIni
              // v0.4.40 — sin copia local pero a la vista: en directo
              // del sitio con presentación (sin fallback: el tope de
              // nodos del pages manda).
              ? muroPageDirecta(p, i, ratioGuia, true)
              : { type: "Text", key: "np" + i,
                  text: "Página " + (i + 1) + " — se dibuja al llegar a ella",
                  textEn: "Page " + (i + 1) + " — it draws as you reach it",
                  color: "muted", style: "caption", padding: 24 })
            : (esHn
              ? paginaConPresentacion(p, i, ratioGuia, true)
              : pageNodes(p, i, ratioGuia, true)[0]))] });
    }
    if (esMuro) {
      let pendPg = 0;
      for (let i = 0; i < maxPag; i++) if (!pgdDe(r.images[i].url) && !gset[i]) pendPg++;
      const restantes = Math.max(pendPg, r.images.length - maxPag);
      if (restantes > 0) {
        hijos.push({ type: "Column", key: "btnMasPag", padding: 24, gap: 8, crossAxisAlignment: "center", children: [
          { type: "Text", text: restantes + " páginas por bajar", textEn: restantes + " pages to download",
            color: "muted", style: "caption" },
          { type: "ElevatedButton", key: "btnMuroCarga", icon: "download",
            labelText: "Bajar más páginas", labelTextEn: "Download more pages", onPressed: "muroCarga" },
        ] });
      } else if (grandeN) {
        // v0.4.40 — no queda nada por GUARDAR: las que faltan son las
        // demasiado grandes para la copia local — pero ya se dibujan
        // en directo del sitio con presentación, sin tope de tamaño.
        hijos.push({ type: "Text", key: "notaGrandes", padding: 24,
          text: "Las " + grandeN + " páginas que faltan son las más pesadas: no caben como copia local, pero se dibujan en directo del sitio.",
          textEn: "The " + grandeN + " missing pages are the heaviest ones: they do not fit as a local copy, but they are drawn straight from the site.",
          color: "muted", style: "caption" });
      }
    }
    cuerpo = { type: "pages", key: "pgs", flex: 1, progress: "bar", onPageChanged: "pgChanged",
      children: hijos };
  } else {
    // v0.4.23 — la tira avisa dónde se detiene la persona (onScroll,
    // 0..1) para que «Continuar» retome; y si el capítulo se reabrió
    // retomado (r.desde), se dibuja desde esa página con un botoncito
    // arriba para volver al principio.
    desde = (r.desde | 0) > 0 && r.desde < r.images.length ? (r.desde | 0) : 0;
    const visibles = desde > 0 ? r.images.slice(desde) : r.images;
    const inicio = desde > 0 ? [{ type: "TextButton", key: "btnTiraInicio", icon: "refresh",
      labelText: "◀ Volver a la página 1", labelTextEn: "◀ Back to page 1", onPressed: "tiraReinicia" }] : [];
    // Tira vertical de siempre: las páginas pegadas (gap 0) a ancho
    // completo — fit "width" toma el ancho de la caja y el alto propio
    // de la imagen — y zoom de pellizco en todo el capítulo. Con muro,
    // las convertidas se dibujan desde el almacén y las demás EN
    // DIRECTO del sitio con presentación (v0.4.40): ya no hay corte a
    // los 12 huecos — todas las páginas traen su dibujo, como en
    // cualquier capítulo sin muro, y el hueco honrado queda de
    // fallback si el muro niega alguna.
    let nodos = [];
    let pendTotal = 0;
    for (let i = 0; i < visibles.length; i++) {
      const p = visibles[i];
      const dat = esMuro ? pgdDe(p.url) : null;
      if (esMuro && !dat) pendTotal++;
      nodos.push(esMuro && !dat
        ? muroPageDirecta(p, desde + i, ratioGuia, false)
        : (esHn
          ? paginaConPresentacion(p, desde + i, ratioGuia)
          : pageNodes(dat ? { url: dat, w: p.w, h: p.h } : p, desde + i, ratioGuia)[0]));
    }
    const btnMasTira = (esMuro && pendTotal > 0) ? [
      { type: "Column", key: "btnMasTira", padding: 16, gap: 8, crossAxisAlignment: "center", children: [
        { type: "ElevatedButton", key: "btnMuroCarga", icon: "download",
          labelText: "Bajar más páginas (" + pendTotal + ")", labelTextEn: "Download more pages", onPressed: "muroCarga" },
        { type: "Text", text: "Las páginas ya se dibujan en directo del sitio; este botón guarda sus copias locales (más rápidas y sin red). El muro puede negar alguna.",
          textEn: "Pages already draw straight from the site; this button stores their local copies (faster and offline). The wall may deny some.",
          style: "caption", color: "muted" },
      ] },
    ] : [];
    cuerpo = { type: "SingleChildScrollView", key: scrollKey, flex: 1, zoom: true, onScroll: "tiraScrolled",
      children: [{ type: "Column", gap: 0, crossAxisAlignment: "center",
        children: inicio.concat(nodos).concat(btnMasTira) }] };
  }
  const barraTexto = esMuro
    ? "v" + VERSION + " · cap. " + (idx + 1) + " de " + chapters.length
      + (modo === "paginas" ? " · pág " + (pg + 1) + " de " + r.images.length : "")
      + " · " + convN + " de " + r.images.length + " páginas guardadas · pellizca para acercar"
      + (desde > 0 ? " · retomado en la pág " + (desde + 1) : "")
    : modo === "paginas"
    ? "v" + VERSION + " · cap. " + (idx + 1) + " de " + chapters.length + " · pág " + (pg + 1)
      + " de " + r.images.length + " · pellizca para acercar"
    : "v" + VERSION + " · cap. " + (idx + 1) + " de " + chapters.length + " · "
      + medidas.length + " pág medidas · mediana " + (Math.round(ratioGuia * 100) / 100)
      + (desde > 0 ? " · retomado en la pág " + (desde + 1) : "")
      + " · pellizca para acercar";
  // v0.4.36 — el panel de capítulos ya no vive fijo abajo de la
  // pantalla: la persona lee sin nada encima y el panel aparece al
  // TERMINAR el capítulo, dentro del contenido (como los lectores de
  // siempre, p. ej. ZonaTMO): «Fin del capítulo» + Anterior / Ir a
  // capítulo / Siguiente (+ ventanita y modo cuando tocan).
  const panelFin = { type: "Column", key: "finCap", padding: 16, gap: 12, crossAxisAlignment: "center", children: [
    { type: "Text", key: "finTitulo", text: "Fin del capítulo" + (ch ? " " + ch.num : ""),
      textEn: "End of chapter" + (ch ? " " + ch.num : ""), style: "h5", color: "muted" },
    { type: "Row", key: "barraLector", gap: 12, mainAxisAlignment: "center", wrap: true, children: [
      { type: "ElevatedButton", icon: "arrow_back", labelText: "Anterior", labelTextEn: "Previous",
        onPressed: "prevChap", enabled: hasPrev },
      { type: "DropdownButton", key: "jumpChap", labelText: "Ir a capítulo", labelTextEn: "Go to chapter",
        value: String(idx), onChanged: "jumpChap",
        options: chapters.length ? chapters.map((c, i) => ({ value: String(i), label: "Capítulo " + c.num })) : [{ value: "0", label: "—" }] },
      { type: "ElevatedButton", labelText: hasNext ? "Siguiente" : "Último capítulo",
        labelTextEn: hasNext ? "Next" : "Last chapter",
        icon: "arrow_forward", onPressed: "nextChap", enabled: hasNext },
    ].concat(esMuro ? [btnVentanaLeer] : []).concat(pagesDisponible() ? [
      { type: "TextButton", key: "btnModo", labelText: modo === "paginas" ? "Modo tira" : "Modo páginas",
        labelTextEn: modo === "paginas" ? "Strip mode" : "Page mode", onPressed: "modoLector" },
    ] : []).concat([{ type: "TextButton", key: "btnSalirLector", icon: "close",
      labelText: "Salir del lector", labelTextEn: "Leave the reader", onPressed: "popBack" }]) },
    { type: "Text", key: "finInfo", text: barraTexto, style: "caption", color: "muted" },
  ] };
  if (modo === "paginas") cuerpo.children.push(panelFin);
  else cuerpo.children[0].children.push(panelFin);
  const body = avisoMs.concat([cuerpo]);
  // v0.4.41 — la barra del lector es SIEMPRE la limpia: una sola fila
  // compacta (56 dp, dense) fundida con la de Kino (mergeWithKinoBar),
  // sin divisoria (divider: false), con la flechita de salida a la
  // izquierda y el título invisible (Image PNG transparente de 1x1:
  // una imagen no es texto vacío que descartar — probado en el
  // teléfono, el nombre «MangaTrack» ya no aparece) — así la fila
  // queda [flechita][nada][campana de Kino si hay avisos]. Sin ojo en
  // ningún lado: de la fila se sale con la flechita y los controles
  // siguen al final del capítulo.
  // v0.4.71 — PANTALLA COMPLETA EN LOS DOS MODOS (el pedido de la
  // persona: «me gusta más el modo tira» — la captura era la tira sin
  // nada encima): la receta oficial del lector de Kino dibuja la tira
  // Y el pages como raíz SIN AppBar — sin barra negra, sin X, sin
  // flechita, sin nada; se sale con el Atrás del teléfono (docs:
  // «Atrás y el cierre de Kino salen») y los controles siguen al final
  // del capítulo. La barra barReader se retira de los dos modos.
  // v0.4.78 — con la pantalla completa de Kino 0.9.84 activa, la salida
  // se dibuja: el Scaffold declara onBack (el Atrás llega como
  // salirLector, que devuelve las barras y sale; docs: nunca trampa, un
  // fallo de onBack cierra la pantalla solo) y el panel de fin de
  // capítulo estrena «Salir del lector».
  const raiz = {
    type: "Scaffold",
    // v0.4.125: immersive cuando el Kino lo soporta (0.9.94+)
    immersive: full === true ? true : undefined,
    every: (r.pend || 0) > 0 && (r.fallos || 0) < 3 ? { ms: 3000, event: "dimsTick" } : undefined,
    onBack: { event: "salirLector" },
    body: { type: "Column", padding: insBottom > 0 ? { bottom: insBottom } : undefined, children: body },
  };  return raiz;
}

// ─────────────────── v0.5.4 — Recomendaciones IA (SusejingIA) ───────────────────
// SusejingIA (plugin hermano del mismo autor) abre su puerta "ai": askJson
// devuelve JSON validado. La sección vive en Mi espacio y guarda su última
// respuesta 6 h (la "despensa"): si la IA falla, se sirven las anteriores.
function iaErrorTxt(e) {
  const code = String((e && (e.code || e.message)) || e);
  if (code.indexOf("sin_federacion") >= 0) return "Tu Kino todavía no deja que los plugins se hablen (federación). Actualiza Kino.";
  if (code.indexOf("provider_missing") >= 0 || code.indexOf("not_declared") >= 0) return "Instala SusejingIA (del mismo autor) para que esto funcione.";
  if (code.indexOf("rate_limited") >= 0) return "Muchas consultas seguidas: espera un minuto y toca Reintentar.";
  if (code.indexOf("timeout") >= 0) return "La IA tardó demasiado. Toca Reintentar.";
  if (code.indexOf("unavailable") >= 0) return "Ningún motor de IA está disponible ahora. Revisa las llaves en SusejingIA.";
  return "La IA no respondió (" + code.slice(0, 60) + "). Toca Reintentar.";
}
// v0.8.11 — LOS GUSTOS DE VERDAD: la pantalla IA antes solo miraba
// FAVORITOS, y quien guarda sus series en colecciones (o solo lee del
// historial) llegaba con las manos vacías: SusejingIA recibía «sin
// favoritos» y contestaba con los populares de siempre (One Piece,
// Death Note…). Ahora se leen favoritos (peso 3), colecciones (2) e
// historial (1), sin repetidos, los más queridos primero.
function iaGustos() {
  const visto = {}, notas = [];
  const mete = (t, peso) => {
    const limpio = String(t || "").trim().slice(0, 80);
    if (!limpio) return;
    const n = normTituloMD(limpio);
    if (!n || visto[n]) return;
    visto[n] = 1;
    notas.push({ t: limpio, peso: peso });
  };
  const fs = favs();
  for (let i = 0; i < fs.length; i++) mete(fs[i].title, 3);
  const cs = cols();
  for (const nom in cs) {
    const items = (cs[nom] && cs[nom].items) || {};
    for (const u in items) mete(items[u].title, 2);
  }
  const h = hist();
  for (const u in h) mete(h[u].title, 1);
  notas.sort((a, b) => b.peso - a.peso);
  return notas.slice(0, 15).map((x) => x.t);
}
async function iaPedir() {
  if (typeof kino.plugins !== "object" || !kino.plugins || typeof kino.plugins.callAll !== "function") {
    const e = new Error("sin_federacion"); e.code = "sin_federacion"; throw e;
  }
  const gustos = iaGustos();
  const base = gustos.length
    ? "Recomienda 8 series PARECIDAS a estas que la persona ya lee y le gustan (mismo género, tono y ambientación; pueden ser manga, manhwa o manhua; NO repitas NINGUNA de la lista ni le des los clásicos que todo el mundo nombra: quiero descubrimiento a partir de SUS gustos): " + gustos.join(", ") + "."
    : "Recomienda 8 mangas populares y variados, de distintos géneros.";
  const prompt = base + ' Responde SOLO un JSON con esta forma exacta: {"lista":[{"titulo":"nombre del manga","motivo":"por qué, en una frase corta"}]}. Sin texto fuera del JSON.';
  const rs = await kino.plugins.callAll("sia", "askJson", {
    prompt: prompt,
    system: "Eres un recomendador experto de manga. Respondes únicamente JSON válido, sin markdown."
  }, { only: ["susejing/susejingia"] });
  const buena = (rs || []).find(function (e) { return e && e.ok && e.value && typeof e.value.json === "string"; });
  if (!buena) {
    const fallo = (rs || []).find(function (e) { return e && !e.ok; });
    const e2 = new Error(fallo ? String(fallo.code || "sin_respuesta") : "sin_respuesta");
    e2.code = e2.message; throw e2;
  }
  const datos = JSON.parse(buena.value.json);
  const lista = (datos && Array.isArray(datos.lista) ? datos.lista : []).map(function (x) {
    return { titulo: String((x && x.titulo) || "").trim().slice(0, 120), motivo: String((x && x.motivo) || "").trim().slice(0, 160) };
  }).filter(function (x) { return x.titulo; }).slice(0, 8);
  if (!lista.length) { const e3 = new Error("respuesta_vacia"); e3.code = "respuesta_vacia"; throw e3; }
  return lista;
}
async function iaCargar(state, fuerza) {
  if (!fuerza) {
    const cache = getJson("iaRec", null);
    if (cache && Array.isArray(cache.lista) && cache.lista.length && (Date.now() - (cache.ts || 0)) < 6 * 3600 * 1000) {
      return { state: { iaLista: cache.lista, iaDe: "despensa", iaError: "" } };
    }
  }
  try {
    const lista = await iaPedir();
    setJson("iaRec", { ts: Date.now(), lista: lista });
    return { state: { iaLista: lista, iaDe: "nueva", iaError: "" } };
  } catch (e) {
    log("ia recomendaciones: " + ((e && (e.code || e.message)) || e));
    const vieja = getJson("iaRec", null);
    if (vieja && Array.isArray(vieja.lista) && vieja.lista.length) {
      return { state: { iaLista: vieja.lista, iaDe: "despensa", iaError: "La IA no respondió ahora; te enseño las anteriores." } };
    }
    return { state: { iaLista: null, iaDe: "", iaError: iaErrorTxt(e) } };
  }
}
function iaTree(state) {
  const lista = Array.isArray(state.iaLista) ? state.iaLista : null;
  const hijos = [
    { type: "Text", text: "SusejingIA (tu plugin de IA) sugiere mangas según tus favoritos. Toca una recomendación para buscarla en tu fuente.",
      textEn: "SusejingIA (your AI plugin) suggests manga from your favourites. Tap one to search it on your source.",
      style: "caption", color: "muted", padding: 16 }
  ];
  if (state.iaError) hijos.push({ type: "Text", text: state.iaError, textEn: state.iaError, style: "caption", color: "muted", padding: 16 });
  if (!lista) {
    hijos.push({ type: "Text", text: "Pidiendo recomendaciones a SusejingIA…", textEn: "Asking SusejingIA for recommendations…", padding: 16 });
    // v0.8.10 — salida de la pantalla de carga: si SusejingIA no
    // contesta, el botón reintenta aquí mismo; nunca más «Pidiendo…»
    // sin salida (la respuesta lenta que llegue después se guarda en
    // la despensa para el próximo intento).
    hijos.push({ type: "ElevatedButton", key: "iaRetry", labelText: "Reintentar", labelTextEn: "Retry",
      icon: "refresh", padding: 16, onPressed: { event: "iaRecargar" } });
  } else {
    if (state.iaDe === "despensa") hijos.push({ type: "Text", text: "Servidas de la última respuesta guardada.", textEn: "Served from the last saved answer.", style: "caption", color: "muted", padding: 16 });
    lista.forEach(function (r, i) {
      hijos.push({ type: "Card", key: "ia-" + i, flush: true, onTap: { event: "iaIr", arg: r.titulo }, children: [
        textoTitulo(r.titulo),
        { type: "Text", text: r.motivo || "", textEn: r.motivo || "", style: "caption", color: "muted", padding: 8, maxLines: 2 }
      ] });
    });
    hijos.push({ type: "Card", key: "ia-recargar", flush: true, onTap: { event: "iaRecargar" }, children: [
      { type: "Text", text: "Pedir otras recomendaciones", textEn: "Ask for other recommendations", padding: 16 }
    ] });
  }
  return { type: "Scaffold",
    appBar: { type: "AppBar", key: "barIa", title: "Recomendaciones IA", titleEn: "AI recommendations", actions: [] },
    body: { type: "SingleChildScrollView", key: "iaBody", children: [{ type: "Column", children: hijos }] } };
}
// v0.8.9 — EL HISTORIAL DEL BUSCADOR: las últimas 8 búsquedas de la
// persona, sin repetidos y la más reciente primero, guardadas solo
// cuando la búsqueda se hizo de verdad (un error de red no cuenta).
// Es la memoria del buscador: al abrirlo en virgen, sus búsquedas
// quedan a un toque de distancia.
function busqHistorial() {
  const h = getJson("busqHist", null);
  return (h && Array.isArray(h.lista)) ? h.lista.filter((x) => typeof x === "string" && x) : [];
}

function busqGuardar(q) {
  const limpio = String(q || "").trim().slice(0, 80);
  if (!limpio) return;
  let lista = busqHistorial().filter((x) => x.toLowerCase() !== limpio.toLowerCase());
  lista.unshift(limpio);
  if (!setJson("busqHist", { lista: lista.slice(0, 8) })) log("historial sin guardar: almacén lleno");
}

function searchTree(state) {
  const q = typeof state.resultsQ === "string" ? state.resultsQ : "";
  const results = Array.isArray(state.results) ? state.results : null;
  // v0.8.10 — LA PÁGINA DE LA BÚSQUEDA: «‹ Anterior / Siguiente ›»
  // hasta donde llegue la búsqueda de la fuente.
  const pag = Math.max(1, parseInt(state.resultsPage, 10) || 1);
  const mas = !!state.resultsMas;
  // v0.4.99 — ShadeManga: desplegable de sección en su buscador
  // (Todo el sitio / Solo +18, el catálogo adultos con su q= propio).
  // v0.4.100 — generalizado: MangaDex y ManhwaWeb sí tienen búsqueda
  // +18 real; MangaBall no distingue +18 en su respuesta (flag adulto
  // ausente por ítem), así que su opción mezcla todo el sitio.
  const sec = state.resultsSec === "adultos" ? "adultos" : "";
  const fid = fuenteActiva().id;
  // v0.4.105 — en modo 18+ el buscador es de la fuente 18+ activa: su
  // título lo dice y el desplegable de sección no aplica ahí.
  const en18 = modo18On();
  const secSolo = !en18 && (fid === "shademanga" || fid === "manhwaweb" || fid === "mangadex");
  const secMezcla = !en18 && fid === "mangaball";
  const hijosBusca = [{
    type: "TextField", key: "q", kind: "search", value: q,
    labelText: "Título", labelTextEn: "Title",
    hintText: "P. ej. one piece", hintEn: "e.g. one piece",
    required: true }];
  if (secSolo) hijosBusca.push({
    type: "DropdownButton", key: "sec", value: sec,
    labelText: "Sección", labelTextEn: "Section",
    options: [{ value: "", label: "Todo el sitio" }, { value: "adultos", label: "Solo +18" }] });
  else if (secMezcla) hijosBusca.push({
    type: "DropdownButton", key: "sec", value: sec,
    labelText: "Sección", labelTextEn: "Section",
    options: [{ value: "", label: "Sin +18" }, { value: "adultos", label: "Con +18 (mezclado)" }] });
  hijosBusca.push({ type: "ElevatedButton", icon: "search",
    labelText: "Buscar", labelTextEn: "Search", submit: true });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barSearch",
      title: en18 ? "Buscar en " + fuente18Activa().nombre + " (18+)" : "Buscar manga",
      titleEn: en18 ? "Search on " + fuente18Activa().nombre + " (18+)" : "Search manga",
      actions: [] },
    // v0.8.8 — EL BUSCADOR VACÍO, curado de raíz: los resultados iban como
    // ARREGLO ANIDADO entre los hijos del Column y el contrato no aplana
    // (children son NODOS): la cuadrícula jamás se dibujaba, aunque el
    // toast cantara «30 resultados». Ahora todo va PLANO, un nodo por hijo.
    body: { type: "SingleChildScrollView", key: "searchBody", children: [{
      type: "Column", children: (function () {
        const buscaHijos = [{ type: "Form", key: "search", onSubmitted: "search", gap: 8, padding: 16, children: hijosBusca }];
        if (results) {
          if (results.length) {
            buscaHijos.push(seccionHeader("Resultados", "Results", results.length));
            buscaHijos.push(gridOf(decoraNueva(results), VACIO_BUSQUEDA));
            // v0.8.10 — LA PAGINACIÓN DEL BUSCADOR: «‹ Anterior /
            // Siguiente ›» con la página a la vista. «Anterior» solo
            // desde la 2; «Siguiente» solo si la fuente trajo página
            // llena (la guard del evento corta el viaje si la lista ya
            // se acabó). Fuentes de una sola página no la dibujan.
            if (pag > 1 || mas) buscaHijos.push({ type: "Row", key: "filaPagBusca",
              gap: 8, padding: 16, mainAxisAlignment: "center",
              crossAxisAlignment: "center", children: [
                pag > 1 ? { type: "ElevatedButton", key: "buscaPrev", icon: "arrow_back",
                  labelText: "Anterior", labelTextEn: "Previous",
                  onPressed: { event: "searchPag", arg: String(pag - 1) } } : null,
                { type: "Text", text: "Página " + pag, textEn: "Page " + pag,
                  style: "caption", color: "muted" },
                mas ? { type: "ElevatedButton", key: "buscaNext", icon: "arrow_forward",
                  labelText: "Siguiente", labelTextEn: "Next",
                  onPressed: { event: "searchPag", arg: String(pag + 1) } } : null,
              ].filter(Boolean) });
          } else buscaHijos.push(VACIO_BUSQUEDA);
        } else {
          buscaHijos.push({ type: "Text", text: "Escribe un título y pulsa Buscar.",
            textEn: "Type a title and press Search.", color: "muted", padding: 16 });
          // v0.8.9 — LA MEMORIA DEL BUSCADOR: sus últimas búsquedas a
          // un toque (y el basurero para borrarlas de un viaje); si
          // todavía no hay historial, cinco clásicos para arrancar.
          const hist = busqHistorial();
          if (hist.length) {
            buscaHijos.push(seccionHeader("Búsquedas recientes", "Recent searches", hist.length));
            buscaHijos.push({ type: "Row", key: "filaHist", gap: 8, wrap: true, padding: { x: 16 },
              children: hist.map(function (qq) {
                return { type: "TextButton", key: "hist-" + qq.slice(0, 12), icon: "history",
                  labelText: qq, labelTextEn: qq, onPressed: { event: "searchHist", arg: qq } };
              }).concat([{ type: "TextButton", key: "histLimpiar", icon: "delete",
                labelText: "Limpiar", labelTextEn: "Clear", onPressed: { event: "busqLimpiar" } }]) });
          } else {
            buscaHijos.push(seccionHeader("Prueba con", "Try with", 0));
            buscaHijos.push({ type: "Row", key: "filaSuge", gap: 8, wrap: true, padding: { x: 16 },
              children: ["one piece", "solo leveling", "berserk", "vagabond", "slam dunk"].map(function (qq) {
                return { type: "TextButton", key: "suge-" + qq.replace(/[^a-z0-9]+/g, "-"),
                  labelText: qq, labelTextEn: qq, onPressed: { event: "searchHist", arg: qq } };
              }) });
          }
        }
        return buscaHijos;
      })() }] },
  };

}

// ------------------------------------------------------------- los exports

// v0.4.102 — la acción de ajustes: la válvula manual. Kino la llama
// cuando la persona toca el botón «Vaciar caché de imágenes» en la
// pestaña del plugin (Ajustes ▸ Plugins ▸ MangaTrack). Mensaje de
// hasta 300 caracteres; los datos personales jamás se tocan.
// v0.4.104 — EXPORTADA: la guía exige el export action cuando el
// manifiesto declara un setting type "action".
export async function action(key) {
  if (key === "vaciarCache") {
    const n = purgaCaches("ajustes");
    return { message: n > 0
      ? "Caché vaciada: " + n + " portadas y páginas fuera. Favoritos y seguidos intactos."
      : "No había caché que vaciar. Favoritos y seguidos intactos." };
  }
  return { message: "Nada que hacer." };
}

// ------------------------------------------------- catálogo completo
// La página /manga/ del sitio lista TODO el catálogo con filtros
// (?genre=, ?type=, ?status=) y paginación (?page=, 30 series por
// página). Slugs verificados contra el sitio el 1 nov 2026: genre:
// action, adventure, comedy, drama, fantasy, horror, isekai, josei,
// mecha, mystery, psychological, romance, sci-fi, seinen, shoujo,
// shounen, slice-of-life — type: manga, manhwa, manhua — status:
// ongoing, completed. El catálogo tiene 28.312 series: la cuadrícula
// se limita a CAT_TOPE tarjetas porque Kino admite 600 nodos por
// pantalla y cada tarjeta son 5 o 6 nodos.
const GENEROS = [
  ["", "Todos los géneros"],
  ["action", "Acción"], ["adventure", "Aventura"], ["comedy", "Comedia"],
  ["drama", "Drama"], ["fantasy", "Fantasía"], ["horror", "Terror"],
  ["isekai", "Isekai"], ["josei", "Josei"], ["mecha", "Mecha"],
  ["mystery", "Misterio"], ["psychological", "Psicológico"], ["romance", "Romance"],
  ["sci-fi", "Ciencia ficción"], ["seinen", "Seinen"], ["shoujo", "Shoujo"],
  ["shounen", "Shounen"], ["slice-of-life", "Slice of life"],
];
const TIPOS = [["", "Todos"], ["manga", "Manga"], ["manhwa", "Manhwa"], ["manhua", "Manhua"]];
const ESTADOS = [["", "Todos"], ["ongoing", "En emisión"], ["completed", "Finalizado"]];
// Filtros del catálogo de LectorXd (mismos slugs que su extensión de Mihon).
const TIPOS_LX = [["", "Todos"], ["manga", "Manga"], ["manhwa", "Manhwa"], ["manhua", "Manhua"], ["one_shot", "One Shot"]];
const ESTADOS_LX = [["", "Todos"], ["en_emision", "En emisión"], ["completado", "Completado"]];
// v0.4.42 — más órdenes del catálogo de LectorXd (los 7 de su web).
const ORDEN_LX = [["", "Recientes"], ["rating", "Mejor valorados"], ["views", "Más vistos"],
  ["leyendo", "Más leyendo"], ["por_leer", "Más por leer"], ["completado", "Más completados"],
  ["chapters", "Más capítulos"]];
// v0.4.42 — la demografía del catálogo de LectorXd (&demographics=).
const DEMO_LX = [["", "Todas"], ["shounen", "Shounen"], ["seinen", "Seinen"],
  ["shoujo", "Shoujo"], ["josei", "Josei"]];
// Orden del catálogo de MangaDex (los nombres de orden de su API).
const ORDEN_MD = [["followedCount", "Populares"], ["latestUploadedChapter", "Actualizados"], ["createdAt", "Recién añadidos"]];
// Géneros oficiales de MangaDex (grupo "genre" de su API de tags: el
// uuid se pasa a la API tal cual, el nombre se ve en el desplegable).
const GENEROS_MD = [
  ["391b0423-d847-456f-aff0-8b0cfc03066b", "Acción"], ["87cc87cd-a395-47af-b27a-93258283bbc6", "Aventura"],
  ["4d32cc48-9f00-4cca-9b5a-a839f0764984", "Comedia"], ["5ca48985-9a9d-4bd8-be29-80dc0303db72", "Crimen"],

  ["b9af3a63-f058-46de-a9a0-e0c13906197a", "Drama"], ["39730448-9a5f-48a2-85b0-a70db87b123b", "Demonios"],
  ["ace04997-f6bd-436e-b261-779182193d3d", "Isekai"], ["cdc58593-87dd-415e-bbc0-2ec27bf404cc", "Fantasía"],
  ["cdad7e68-1419-41dd-bdce-27753074a640", "Horror"], ["33771934-028e-4cb3-8744-691e866a923e", "Histórico"],
  ["5920b825-4181-4a17-beeb-9918b0ff7a30", "Boys' Love"], ["a3c67850-4684-404e-9b7f-c69850ee5da6", "Girls' Love"],
  ["81c836c9-914e-4eca-981a-560dad663e73", "Magical Girls"], ["50880a9d-5440-4732-9afb-8f457127e836", "Mecha"],
  ["ee968100-4191-4968-93d3-f82d72be7e46", "Misterio"], ["c8cbe35b-1b2b-4a3f-9c37-db84c4514856", "Médico"],
  ["3b60b75c-a2d7-4860-ab56-05f391bb889c", "Psicológico"], ["b1e97889-25b4-4258-b28b-cd7f4d28ea9b", "Filosófico"],
  ["423e2eae-a7a2-4a8b-ac03-a8351462d71d", "Romance"], ["69964a64-2f90-4d33-beeb-f3ed2875eb4c", "Deportes"],
  ["256c8bd9-4904-4360-bf4f-508a76d67183", "Sci-Fi"], ["e5301a23-ebd9-49dd-a0cb-2add944c7fe9", "Slice of Life"],
  ["7064a261-a137-4d3a-8848-2d385de3a99c", "Superhéroes"], ["07251805-a27e-4d59-b488-f0bfbec15168", "Thriller"],
  ["f8f62932-27da-4fe4-8ee1-6779a8c5edba", "Tragedia"],
];
// Idioma original de MangaDex: manga (Japón), manhwa (Corea), manhua (China).
const TIPOS_MD = [["", "Todos"], ["ja", "Manga (Japón)"], ["ko", "Manhwa (Corea)"], ["zh", "Manhua (China)"]];
const ESTADOS_MD = [["", "Todos"], ["ongoing", "En curso"], ["completed", "Completado"], ["hiatus", "Pausado"], ["cancelled", "Cancelado"]];
// Orden del catálogo de MangaOni (los "filtro" de su directorio).
const ORDEN_MO = [["visitas", "Populares"], ["id", "Novedades"]];
const ORDEN_MS = [["views", "Populares"], ["name", "A-Z"]];
const CAT_POR_PAG = 30;
const CAT_TOPE = 90;
// v0.4.3 — el catálogo guarda hasta CAT_ALMACEN series y enseña una
// ventana de CAT_TOPE: los botones "‹ / ›" mueven la ventana sin
// pedirle nada al sitio y "Cargar más" trae otra página del sitio.
const CAT_ALMACEN = 240;
// v0.4.28 — las pantallas «Ver más» de los rieles enseñan una ventana
// de RIEL_TOPE series: «‹ / ›» recorre lo ya cargado sin pedirle nada
// al sitio y «Cargar más» (donde la fuente pagina) trae otra página.
const RIEL_TOPE = 24;

function catalogoUrlDe(f, cat, page) {
  if (f.id !== "lectorxd") return catalogoUrl(cat, page);
  let p = "/catalogo?filters=true&adult=safe&orderBy=" + (cat.order || "recent") + "&page=" + (page || 1);
  if (cat.type) p += "&types=" + encodeURIComponent(cat.type);
  if (cat.status) p += "&status=" + encodeURIComponent(cat.status);
  // v0.4.42 — género por número (tags=) y demografía (demographics=).
  if (cat.genre) p += "&tags=" + encodeURIComponent(cat.genre);
  if (cat.demo) p += "&demographics=" + encodeURIComponent(cat.demo);
  return p;
}

function catalogoUrl(cat, page) {
  let p = "/manga/?page=" + (page || 1);
  if (cat.genre) p += "&genre=" + encodeURIComponent(cat.genre);
  if (cat.type) p += "&type=" + encodeURIComponent(cat.type);
  if (cat.status) p += "&status=" + encodeURIComponent(cat.status);
  return p;
}

// v0.4.42 — géneros del catálogo de LectorXd: su página los trae como
// labels con data-category-name y un input[name=tags] con el número de
// cada uno; se leen en vivo y se guardan en el almacén ("lxTags") para
// el desplegable (la lista puede cambiar y así no queda vieja).
function lxTagsDe(html) {
  const out = [];
  const re = /<label[^>]*data-category-name=["']([^"']*)["'][^>]*>([\s\S]*?)<\/label>/gi;
  let m;
  while ((m = re.exec(html))) {
    const name = clean(m[1]);
    const im = m[2].match(/name=["']tags["'][^>]*value=["']([^"']*)["']/i) ||
      m[2].match(/value=["']([^"']*)["'][^>]*name=["']tags["']/i);
    const id = im ? im[1].trim() : "";
    if (name && id && /^\d+$/.test(id)) out.push({ id: id, name: name });
  }
  return out;
}

function lxGeneros() {
  const t = getJson("lxTags", null);
  const base = [["", "Todos los géneros"]];
  if (Array.isArray(t) && t.length) {
    for (let i = 0; i < t.length && i < 50; i++) base.push([t[i].id, t[i].name]);
  }
  return base;
}

function catDrop(label, key, opciones, valor, evento) {
  return { type: "DropdownButton", key: key, labelText: label, labelTextEn: label,
    value: valor || "", onChanged: evento,
    options: opciones.map((o) => ({ value: o[0], label: o[1] })) };
}

function catalogTree(c) {
  // v0.4.112 — el catálogo también viste a las fuentes 18+ (c.f).
  const f = (c.f && esFuente18(c.f)) ? fuente18PorId(c.f) : fuentePorId(c.f || "leercapitulo");
  const todos = Array.isArray(c.items) ? c.items : [];
  // v0.8.16 — LA PÁGINA QUE REFRESCA: la lección de la 0.8.14 en el
  // teléfono — el sitio trae CAT_POR_PAG (30) series por página pero
  // la ventana era de CAT_TOPE (90): tras «Siguiente» el salto caía
  // en floor(prev/90)*90 = 0 y la vista VOLVÍA A MOSTRAR las mismas
  // series de arriba («no está refrescando»). Ahora la PÁGINA de la
  // pantalla es la PÁGINA DEL SITIO: la N enseña las series
  // [(N-1)*30 .. N*30) de lo acumulado — «Siguiente» que pide al
  // sitio salta DIRECTO a la tanda recién traída, sin repetir nada.
  const vpagBruto = Math.max(1, parseInt(c.vpag, 10) || 0 ||
    Math.floor(Math.max(0, parseInt(c.start, 10) || 0) / CAT_POR_PAG) + 1);
  const vpag = todos.length
    ? Math.min(Math.max(1, vpagBruto), Math.max(1, Math.ceil(todos.length / CAT_POR_PAG)))
    : 1;
  const start = (vpag - 1) * CAT_POR_PAG;
  // v0.4.29 — las portadas MW de la ventana visible se cambian por
  // sus copias locales (si ya están en el almacén).
  const items = decoraNueva(todos.slice(start, start + CAT_POR_PAG));
  const total = parseInt(String(c.totalTxt || "").replace(/[^0-9]/g, ""), 10) || 0;
  const hayMas = c.mas === undefined || c.mas === null
    ? (todos.length < total)
    : !!c.mas;
  const pagCat = vpag;
  const hayNextCat = start + CAT_POR_PAG < todos.length || hayMas;
  let drops = [];
  if (f.id === "lectorxd") {
    drops = [
      catDrop("Género", "catGenre", lxGeneros(), c.genre, "catGenre"),
      catDrop("Demografía", "catDemo", DEMO_LX, c.demo, "catDemo"),
      catDrop("Tipo", "catType", TIPOS_LX, c.type, "catType"),
      catDrop("Estado", "catStatus", ESTADOS_LX, c.status, "catStatus"),
      catDrop("Orden", "catOrder", ORDEN_LX, c.order, "catOrder"),
    ];
  } else if (f.id === "mangadex") {
    drops = [
      catDrop("Género", "catGenre", GENEROS_MD, c.genre, "catGenre"),
      catDrop("Tipo", "catType", TIPOS_MD, c.type, "catType"),
      catDrop("Estado", "catStatus", ESTADOS_MD, c.status, "catStatus"),
      catDrop("Orden", "catOrder", ORDEN_MD, c.order, "catOrder"),
    ];
  } else if (f.id === "mangaoni") {
    drops = [catDrop("Orden", "catOrder", ORDEN_MO, c.order, "catOrder")];
  } else if (f.id === "mangasin") {
    // v0.8.16 — el Catálogo completo de Mangas.in con los filtros de
    // su búsqueda avanzada (género, estado y tipo, leídos de
    // /advanced-search) más el orden de siempre para la lista sin
    // filtros. Si las opciones aún no llegaron (sitio cerrado), solo
    // el Orden: los desplegables aparecen al primer refresco.
    const mc = msOpciones();
    drops = [];
    if ((mc.cats || []).length) drops.push(catDrop("Género", "catGenre", msGeneros(), c.genre, "catGenre"));
    if ((mc.estados || []).length) drops.push(catDrop("Estado", "catStatus", msEstados(), c.status, "catStatus"));
    if ((mc.tipos || []).length) drops.push(catDrop("Tipo", "catType", msTipos(), c.type, "catType"));
    drops.push(catDrop("Orden", "catOrder", ORDEN_MS, c.order, "catOrder"));
  } else if (f.id === "mangaball") {
    drops = [catDrop("Orden", "catOrder", ORDEN_MB, c.order, "catOrder")];
  } else if (f.id === "shademanga") {
    // v0.4.96/0.4.98 — Género según el orden: en los órdenes +18 el
    // desplegable lista los géneros ADULTOS de la casa (generos=);
    // en los generales, los 158 tags oficiales bajados una vez.
    const esAdulto = c.order === "adultos" || c.order === "adultosaz";
    drops = [
      catDrop("Género", "catGenre", esAdulto ? smGenerosAdultos() : smGeneros(), c.genre, "catGenre"),
      catDrop("Orden", "catOrder", ORDEN_SM, c.order, "catOrder"),
    ];
  } else if (f.id === "manhwaweb") {
    // v0.4.42 — el catálogo de ManhwaWeb como la página: género (27 de
    // su API), demografía aparte y el orden «Nuevas obras» por defecto.
    drops = [
      catDrop("Estado", "catStatus", MW_ESTADOS, c.status, "catStatus"),
      catDrop("Tipo", "catType", MW_TIPOS, c.type, "catType"),
      catDrop("Género", "catGenre", MW_GENEROS, c.genre, "catGenre"),
      catDrop("Demografía", "catDemo", MW_DEMO, c.demo, "catDemo"),
      catDrop("Orden", "catOrder", ORDEN_MW, c.order, "catOrder"),
    ];
  } else if (f.id === "zonatmo") {
    // v0.8.17 — el catálogo de ZonaTMO como su biblioteca: género (los
    // ids oficiales de la casa), tipo, demografía, estado y el orden
    // (last_chapter_date por defecto, como la página).
    drops = [
      catDrop("Género", "catGenre", ZT_GENEROS, c.genre, "catGenre"),
      catDrop("Tipo", "catType", ZT_TIPOS, c.type, "catType"),
      catDrop("Demografía", "catDemo", ZT_DEMO, c.demo, "catDemo"),
      catDrop("Estado", "catStatus", ZT_ESTADOS, c.status, "catStatus"),
      catDrop("Orden", "catOrder", ORDEN_ZT, c.order, "catOrder"),
    ];
  } else if (f.id === "zonatmoorg") {
    // v0.8.20 — el catálogo de ZonaTMO.org como su biblioteca: género
    // (los ids DINÁMICOS de la casa, cacheados una semana), tipo,
    // demografía, estado y el orden de la plataforma.
    drops = [
      catDrop("Género", "catGenre", zoGeneros(), c.genre, "catGenre"),
      catDrop("Tipo", "catType", ZO_TIPOS, c.type, "catType"),
      catDrop("Demografía", "catDemo", ZO_DEMO, c.demo, "catDemo"),
      catDrop("Estado", "catStatus", ZO_ESTADOS, c.status, "catStatus"),
      catDrop("Orden", "catOrder", ORDEN_ZO, c.order, "catOrder"),
    ];
  } else if (f.id === "tmohentai") {
    // v0.4.112 — los filtros de la /biblioteca de la plataforma de TMO.
    drops = [
      catDrop("Estado", "catStatus", ESTADOS_TH, c.status, "catStatus"),
      catDrop("Tipo", "catType", TIPOS_TH, c.type, "catType"),
      catDrop("Demografía", "catDemo", DEMO_TH, c.demo, "catDemo"),
      catDrop("Orden", "catOrder", ORDEN_TH, c.order, "catOrder"),
    ];
  } else if (f.id === "nhentaito") {
    // v0.4.112 — idioma propio; el orden solo combina sin idioma (la
    // página /language/<idi>/ del sitio no acepta sort).
    drops = [
      catDrop("Idioma", "catIdioma", IDIOMAS_NN, c.idi, "catIdioma"),
    ].concat(c.idi ? [] : [catDrop("Orden", "catOrder", ORDEN_NN, c.order, "catOrder")]);
  } else if (f.id === "hitomi") {
    // v0.4.112 — orden e idioma se combinan (popular/week-spanish.nozomi).
    drops = [
      catDrop("Idioma", "catIdioma", IDIOMAS_HN, c.idi, "catIdioma"),
      catDrop("Orden", "catOrder", ORDEN_HN, c.order, "catOrder"),
    ];
  } else if (f.id === "leercapitulo") {
    drops = [
      catDrop("Género", "catGenre", GENEROS, c.genre, "catGenre"),
      catDrop("Tipo", "catType", TIPOS, c.type, "catType"),
      catDrop("Estado", "catStatus", ESTADOS, c.status, "catStatus"),
    ];
  }
  // InManga: catálogo simple, sin filtros (su web no los expone por
  // fuera; su buscador interno no se puede alcanzar desde el plugin).
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barCatalog", title: "Catálogo · " + f.nombre,
      leading: { type: "IconButton", key: "backFromCatalog", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "catBody", children: [{
      type: "Column", children: [
        drops.length ? { type: "Row", gap: 8, padding: 16, wrap: true, children: drops } : null,
        c.totalTxt ? { type: "Text", text: c.totalTxt + " en el catálogo",
          textEn: c.totalTxt + " in catalog", style: "caption", color: "muted", padding: 16 } : null,
        items.length ? gridOf(items, VACIO_SERIES) :
          { type: "Text", text: "Sin resultados con estos filtros.",
            textEn: "No results with these filters.", color: "muted", padding: 16 },
        items.length && (todos.length > CAT_POR_PAG || start > 0) ?
          { type: "Text", text: "Mostrando " + (start + 1) + "–" + (start + items.length) + " de " +
              (c.totalTxt || todos.length + " series") + ".",
            textEn: "Showing " + (start + 1) + "–" + (start + items.length) + ".",
            style: "caption", color: "muted", padding: 16 } : null,
        // v0.8.14 — LA PAGINACIÓN DEL CATÁLOGO, gemela de la del
        // buscador y de los rieles: «Anterior» solo desde la 2;
        // «Siguiente» recorre lo ya cargado (instantáneo, sin red) y,
        // al acabarse, pide la siguiente página del sitio (el viejo
        // «Cargar más del sitio» viaja ahora detrás del botón).
        pagCat > 1 || hayNextCat ? { type: "Row", key: "filaPagCat",
          gap: 8, padding: 16, mainAxisAlignment: "center",
          crossAxisAlignment: "center", children: [
            pagCat > 1 ? { type: "ElevatedButton", key: "catPrev", icon: "arrow_back",
              labelText: "Anterior", labelTextEn: "Previous", onPressed: "catPrev" } : null,
            { type: "Text", text: "Página " + pagCat, textEn: "Page " + pagCat,
              style: "caption", color: "muted" },
            hayNextCat ? { type: "ElevatedButton", key: "catNext", icon: "arrow_forward",
              labelText: "Siguiente", labelTextEn: "Next", onPressed: "catNext" } : null,
          ].filter(Boolean) } : null,
        !hayMas && start + CAT_POR_PAG >= todos.length ? { type: "Text",
          text: "Es todo el catálogo que esta fuente trae.",
          textEn: "This is all this catalog has.", style: "caption", color: "muted", padding: 16 } : null,
      ].filter(Boolean) }] },
  };
}

// Carga una página del catálogo con los filtros pedidos y la deja en
// kino.storage ("cat"); la respuesta solo avisa del cambio (catTk)
// para que Kino vuelva a pedir la pantalla, que lee el catálogo del
// almacenamiento — así el estado de la pantalla no crece (Kino admite
// 64 KB de estado y un catálogo de 90 series pesaría 14 KB). Si es
// una página siguiente de los MISMOS filtros, se añade a lo ya
// cargado (botón "Cargar más"); con filtros nuevos empieza de cero.
async function cargarCatalogo(cat, page, conRuta) {
  // v0.4.112 — el catálogo también sirve a las fuentes 18+ (cat.f):
  // mismo almacén, misma pantalla, loaders propios.
  const es18 = !!(cat.f && esFuente18(cat.f));
  const f = es18 ? fuente18PorId(cat.f) : fuenteActiva();
  const page1 = Math.max(1, parseInt(page, 10) || 1);
  let nuevos = [];
  let totalTxt = "";
  let mas;
  if (es18) {
    if (f.id === "tmohentai") {
      const r2 = await thCatalogo(cat, page1);
      nuevos = r2.items; mas = r2.mas;
      if (r2.totalTxt) totalTxt = r2.totalTxt;
    } else if (f.id === "nhentaito") {
      const r2 = await nnCatalogo(cat, page1);
      nuevos = r2.items; mas = r2.mas;
    } else if (f.id === "hitomi") {
      const r2 = await hnCatalogo(cat, page1);
      nuevos = r2.items; mas = r2.mas;
    } else {
      // ExHentai: sin galletas no hay catálogo; con ellas, sus
      // populares son de una página (honesto, sin botón).
      nuevos = await exHome("popular", page1);
      mas = false;
    }
  } else if (f.id === "mangadex") {
    const r2 = await mdCatalog(cat, page1);
    nuevos = r2.items; totalTxt = r2.totalTxt; mas = r2.mas;

  } else if (f.id === "inmanga") {
    const r2 = await imCatalog(page1);
    nuevos = r2.items; mas = r2.mas;
  } else if (f.id === "mangaoni") {
    const r2 = await moCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
  } else if (f.id === "mangasin") {
    const r2 = await msCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
    // v0.4.30 — portadas de la página nueva al almacén.
    try { await msPrecarga(nuevos, 12); } catch (e) { log("MS portadas catálogo: " + ((e && e.message) || e)); }
  } else if (f.id === "manhwaweb") {
    const r2 = await mwCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
    // v0.4.29 — portadas de la página nueva al almacén.
    try { await mwPrecarga(nuevos, 12); } catch (e) { log("MW portadas catálogo: " + ((e && e.message) || e)); }
  } else if (f.id === "mangaball") {
    const r2 = await mbCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
  } else if (f.id === "shademanga") {
    // v0.4.96 — la lista de géneros se baja UNA vez para el desplegable.
    try {
      if (!getJson("smTags", null)) {
        const ts = await smGet("/api/series-locales/tags");
        if (Array.isArray(ts) && ts.length) setJson("smTags", ts);
      }
    } catch (e) { log("SM tags: " + ((e && e.message) || e)); }
    const r2 = await smCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
  } else if (f.id === "zonatmo") {
    const r2 = await ztCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
  } else if (f.id === "zonatmoorg") {
    const r2 = await zoCatalog(cat, page1);
    nuevos = r2.items; mas = r2.mas;
    if (r2.totalTxt) totalTxt = r2.totalTxt;
  } else {
    const html = await getHtmlDe(f, catalogoUrlDe(f, cat, page1));
    // v0.4.42 — LectorXd trae la lista de sus géneros en la misma
    // página del catálogo: se guarda para el desplegable (la primera
    // vez solo se ve «Todos los géneros»; al cargar de nuevo ya están).
    if (f.id === "lectorxd") {
      try {
        const tags = lxTagsDe(html);
        if (tags.length) setJson("lxTags", tags);
      } catch (e) { log("LX géneros: " + ((e && e.message) || e)); }
    }
    nuevos = cardsDe(f, html, CAT_POR_PAG);
    const tm = html.match(/([\d][\d,]*)\s*series/i);
    const num = tm ? tm[1].replace(/[^0-9]/g, "") : "";
    if (num) totalTxt = num.replace(/(\d)(?=(\d{3})+$)/g, "$1.") + " series";
  }
  const prevCat = page1 > 1 ? getJson("cat", null) : null;
  const prev = prevCat && Array.isArray(prevCat.items) &&
    (prevCat.f || "leercapitulo") === f.id &&
    (prevCat.genre || "") === (cat.genre || "") &&
    (prevCat.type || "") === (cat.type || "") &&
    (prevCat.status || "") === (cat.status || "") &&
    (prevCat.order || "") === (cat.order || "") &&
    (prevCat.demo || "") === (cat.demo || "") &&
    (prevCat.idi || "") === (cat.idi || "") ? prevCat.items : [];
  if (!totalTxt && prevCat && prevCat.totalTxt) totalTxt = prevCat.totalTxt;
  const vistos = {};
  const items = prev.concat(nuevos)
    .filter((x) => (!vistos[x.url] && (vistos[x.url] = 1)))
    .slice(0, CAT_ALMACEN);
  // Guardia: si una página siguiente no trajo ni una serie nueva (el
  // sitio ignoró el salto o la lista se acabó), no se ofrece otro
  // "Cargar más" en bucle.
  const sinNuevas = page1 > 1 && prev.length && items.length <= prev.length;
  if (sinNuevas) {
    mas = false;
    log("catálogo " + f.nombre + ": la pág. " + page1 + " no trajo series nuevas; fin de la lista");
  }
  if (mas === undefined || mas === null) mas = nuevos.length > 0 && !sinNuevas;
  const capLleno = sinNuevas && nuevos.length > 0 && items.length >= CAT_ALMACEN;
  // v0.8.16 — la vista salta a la PÁGINA DEL SITIO recién traída: tras
  // un «Siguiente» que pide al sitio, la pantalla muestra la tanda
  // nueva de una (las series [(page1-1)*30 .. page1*30) del acumulado);
  // «‹ Anterior» recorre las más viejas ya guardadas.
  const start = Math.min(Math.max(0, (page1 - 1) * CAT_POR_PAG),
    Math.max(0, items.length - 1));
  // v0.4.4 — con el guardián del almacén; si no se puede guardar, se
  // avisa y NO se abre la pantalla (antes quedaba "cargando" para
  // siempre o el botón "Cargar más" fingía que no pasaba nada).
  const catOk = setJsonCache("cat", { f: f.id, items: items, start: start, vpag: page1, page: page1, genre: cat.genre || "",
    type: cat.type || "", status: cat.status || "", order: cat.order || "", demo: cat.demo || "",
    idi: cat.idi || "", totalTxt: totalTxt,
    mas: mas === undefined ? null : mas, lleno: capLleno ? 1 : 0,
    ultimos: page1 > 1 ? Math.max(0, items.length - prev.length) : 0 });
  if (!catOk) return { toast: "El almacén del plugin está lleno: no pude guardar el catálogo." };
  log("catálogo " + f.nombre + " pág. " + page1 + ": +" + nuevos.length + " → " + items.length +
    " series, filtros " + (cat.genre || cat.type || "-") + "/" + (cat.status || "-") + "/" + (cat.order || "-"));
  const resp = { state: { catTk: Date.now() } };
  if (conRuta) resp.route = { push: "catalog" };
  return resp;
}

// v0.4.27 — el feed «lasted» de Mangas.in a tarjetas (la portada y el
// «Cargar más» de su riel usan el mismo lector: una sola receta).
function msRecientesDe(j, max) {
  const datos = (j && j.data) || [];
  const out = [];
  for (let i = 0; i < datos.length && out.length < max; i++) {
    const x = datos[i] || {};
    if (!x.manga_slug) continue;
    out.push({ url: "/ms/manga/" + x.manga_slug + "/", title: clean(x.manga_name),
      poster: msCover(x.manga_slug) });
  }
  return out;
}

// v0.8.17 — el feed lasted de Mangas.in a tarjetas CON su capítulo:
// lo mismo que msRecientesDe pero intentando leer el número del
// capítulo recién subido (los nombres de campo se prueban en orden;
// si el feed no lo trae, la tarjeta viaja sin etiqueta y listo).
function msActFeedDe(j, max) {
  const datos = (j && j.data) || [];
  const out = [];
  for (let i = 0; i < datos.length && out.length < (max || 30); i++) {
    const x = datos[i] || {};
    if (!x.manga_slug) continue;
    const c = x.chapter || x.chapter_number || x.number || x.last_chapter || x.capitulo || x.num;
    const cap = (c !== undefined && c !== null && String(c).length && String(c).length <= 12)
      ? "Cap. " + String(c) : "";
    out.push({ url: "/ms/manga/" + x.manga_slug + "/", title: clean(x.manga_name),
      poster: msCover(x.manga_slug), label: cap });
  }
  log("MS act feed: " + out.length);
  return out;
}

// v0.4.27 — la sección de un riel en cuadrícula («Ver más»): lo que
// la portada trajo (y lo que «Cargar más» fue añadiendo) vive en el
// almacén («riel:<key>»); la pantalla lo lee de ahí, igual que el
// catálogo, para no inflar el estado.
function rielTree(key) {
  const r = getJson("riel:" + key, null);
  if (!r || typeof r !== "object" || !Array.isArray(r.items)) {
    return errorTree("Esta sección ya no está en el almacén: vuelve al Inicio y toca «Ver más» otra vez.");
  }
  // v0.4.105 — los rieles del modo 18+ viajan con el id de su fuente
  // 18+ (hitomi, tmohentai…): no está en FUENTES, así que se resuelve
  // primero ahí antes de caer al selector normal.
  let f = null;
  for (let i = 0; i < FUENTES18.length; i++) if (FUENTES18[i].id === r.f) f = FUENTES18[i];
  if (!f) f = fuentePorId(r.f || "leercapitulo");
  const todos = r.items;
  // v0.8.16 — LA PÁGINA QUE REFRESCA también en los rieles: cada
  // página de la pantalla es una PÁGINA DEL SITIO (las «marcas»
  // guardan dónde empieza cada tanda que trajo la fuente: 20 de
  // MangaDex, 30 de LectorXd…). «Siguiente» que pide al sitio salta
  // DIRECTO a la tanda nueva: nada de volver a mostrar las de arriba.
  // Los rieles sin paginación del sitio (historial, «Lo que sigo»,
  // «Series añadidas») y los rieles viejos cacheados pagan en ventanas
  // de RIEL_TOPE, hasta donde lleguen.
  let marcas = Array.isArray(r.marcas) && r.marcas.length ? r.marcas.filter(function (m) {
    return typeof m === "number" && m >= 0;
  }) : [];
  if (!marcas.length || !r.mas) {
    marcas = [];
    for (let i = 0; i < todos.length; i += RIEL_TOPE) marcas.push(i);
    if (!marcas.length) marcas = [0];
  }
  let vpag = Math.max(1, parseInt(r.vpag, 10) || 0 ||
    Math.floor(Math.max(0, parseInt(r.start, 10) || 0) / RIEL_TOPE) + 1);
  vpag = Math.min(Math.max(1, vpag), marcas.length);
  const start = marcas[vpag - 1];
  const fin = vpag < marcas.length ? Math.min(marcas[vpag], start + 60) : todos.length;
  const items = decoraNueva(todos.slice(start, fin));
  const pag = vpag;
  const hayNextLocal = vpag < marcas.length;
  const hayNext = hayNextLocal || !!r.mas;
  const cuantos = todos.length + (todos.length === 1 ? " serie" : " series") +
    (r.f === "hist" || r.f === "sigo" ? "" : " · " + f.nombre);
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barRiel", title: String(r.tit || "Sección").slice(0, 40),
      titleEn: String(r.titEn || r.tit || "Section").slice(0, 40),
      leading: { type: "IconButton", key: "backFromRiel", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "rielBody", children: [{ type: "Column", children: [
      // v0.8.0 — el título de la sección al estilo de video y, debajo,
      // su fuente como subtítulo gris de las capturas.
      seccionHeader(String(r.tit || "Sección").slice(0, 40),
        String(r.titEn || r.tit || "Section").slice(0, 40), todos.length),
      { type: "Text", text: cuantos, textEn: cuantos, style: "caption", color: "muted", padding: 16 },
      items.length && (todos.length > RIEL_TOPE || start > 0) ?
        { type: "Text", text: "Mostrando " + (start + 1) + "–" + (start + items.length) + " de " + todos.length + ".",
          textEn: "Showing " + (start + 1) + "–" + (start + items.length) + " of " + todos.length + ".",
          style: "caption", color: "muted", padding: 16 } : null,
      items.length ? gridOf(items, VACIO_SERIES) : VACIO_SERIES,
      // v0.8.14 — LA PAGINACIÓN DE LAS SECCIONES, gemela de la del
      // buscador: «Anterior» solo desde la 2; «Siguiente» recorre lo
      // ya cargado (instantáneo, sin red) y, al acabarse, pide la
      // siguiente página del sitio (cargarRiel decide si la fuente
      // la tiene y avisa cuando ya no quedan).
      pag > 1 || hayNext ? { type: "Row", key: "filaPagRiel",
        gap: 8, padding: 16, mainAxisAlignment: "center",
        crossAxisAlignment: "center", children: [
          pag > 1 ? { type: "ElevatedButton", key: "rielPrev", icon: "arrow_back",
            labelText: "Anterior", labelTextEn: "Previous",
            onPressed: { event: "rielPrev", arg: key } } : null,
          { type: "Text", text: "Página " + pag, textEn: "Page " + pag,
            style: "caption", color: "muted" },
          hayNext ? { type: "ElevatedButton", key: "rielNext", icon: "arrow_forward",
            labelText: "Siguiente", labelTextEn: "Next",
            onPressed: { event: "rielNext", arg: key } } : null,
        ].filter(Boolean) } : null,
      !r.mas && !hayNextLocal ? { type: "Text", text: "Es todo lo que esta sección trae.",
          textEn: "This is all this section has.", style: "caption", color: "muted", padding: 16 } : null,
    ].filter(Boolean) }] },
  };
}

// v0.4.27 — «Cargar más» de una sección: donde la fuente tiene más
// páginas de ESA sección (las consultas de MangaDex, el directorio de
// MangaOni, el catálogo POST de InManga, las listas de Mangas.in y su
// feed «lasted»), la siguiente página se pide y se añade a lo ya
// guardado. v0.4.60 — se suman «Recientes» de LectorXd (el catálogo
// orderBy=recent, el mismo «Ver todo» de su portada) y «Nuevas obras»
// de ManhwaWeb (la biblioteca por creación, con las +18 aparte). Las
// secciones que no pagina (portadas de LeerCapitulo, el top del día de
// LectorXd, «Series añadidas», el historial) ni traen el botón.
// v0.4.68 — se suma «Actualizados de MangaOni»: su feed /recientes
// SÍ pagina con ?p= (verificado en vivo), así que el botón es suyo.
async function cargarRiel(key) {
  const r = getJson("riel:" + key, null);
  if (!r || typeof r !== "object" || !Array.isArray(r.items)) {
    return { toast: "Esta sección ya no está: vuelve al Inicio y toca «Ver más» otra vez." };
  }
  if (!r.mas) return { toast: "Es todo lo que esta sección trae." };
  const f = fuentePorId(r.f || "leercapitulo");
  const page0 = (parseInt(r.page, 10) || 1) + 1;
  // v0.8.17 — la tanda de la página N del sitio: todo el despacho de
  // fuentes vive dentro de pedirTanda (con su `page` propio); afuera
  // queda el SALTO de los feeds que repiten series.
  const pedirTanda = async function (page) {
  let nuevos = [];
  try {
    // v0.4.110 — los rieles 18+ también cargan más del sitio: cada casa
    // con su paginación (TMO /biblioteca?page=N, NN /search?page=N,
    // los nozomi de hitomi por rangos de 100, ExHentai /?page=N en sus
    // recientes). Hitomi pide tandas de 12 (cada tarjeta cuesta una
    // petición de galleries/<gid>.js: presupuesto consciente).
    if (key === "railPop18" || key === "railRec18" || key === "railCat18") {
      const f18 = fuente18PorId(r.f);
      if (f18.id === "hitomi") {
        // v0.4.112 — recientes de verdad (index-<idi>.nozomi); antes los
        // recientes repetían la semana popular.
        const ids = await hnNozomi(key === "railRec18" ? "index" : "popular",
          key === "railRec18" ? "" : "week", page);
        nuevos = await hnCardsDeGids(ids.slice(0, 12), 12);
      } else if (f18.id === "tmohentai") {
        // v0.4.114 — recientes por /ultimas-subidas (con respaldo).
        nuevos = key === "railRec18"
          ? ((await thSubidas(page)) || (await thHome(page, "creation")))
          : await thHome(page, "likes_count");
      } else if (f18.id === "nhentaito") {
        nuevos = await nnLista(key === "railRec18" ? "newest" : "most-favorited", page);
      } else {
        nuevos = await exHome(key === "railRec18" ? "recientes" : "popular", page);
      }
    } else if (key === "railPop") {
      if (f.id === "mangadex") {
        nuevos = mdCards(await mdJson(mdQuery("order[followedCount]=desc", (page - 1) * 20, 20)), 20);
      } else if (f.id === "inmanga") {
        nuevos = imCards(await imPostForm("/manga/getMangasConsultResult", "", 1, (page - 1) * 20, 20), 20);
      } else if (f.id === "mangaoni") {
        nuevos = moCards(await getHtmlDe(f, "/directorio?filtro=visitas&orden=desc&adulto=false&p=" + page), 20);
      } else if (f.id === "mangasin") {
        // v0.8.17 — las populares continúan aunque hayan entrado por la
        // portada o por la caché (antes r.via vacía = «sin páginas»):
        // se pide la filterList por visitas (la misma lista de la casa)
        // y, si esa puerta está cerrada, la manga-list pública — las
        // dos puertas que ya demostraron servir páginas del catálogo.
        let tanda = "";
        try {
          tanda = await getHtmlDe(f, "/filterList?page=" + page + "&sortBy=views&asc=false");
        } catch (eF) {
          log("MS riel pop filterList (" + ((eF && eF.message) || eF) + "): manga-list");
          try { tanda = await getHtmlDe(f, "/manga-list?page=" + page); } catch (eM) { throw eF; }
        }
        nuevos = msCards(tanda, 40);
        // v0.4.30 — portadas de la página nueva al almacén.
        try { await msPrecarga(nuevos, 8); } catch (e) { log("MS portadas riel: " + ((e && e.message) || e)); }
      } else if (f.id === "zonatmo") {
        // v0.8.17 — los populares del mes de ZonaTMO pagina la propia
        // API (tops/views/month).
        nuevos = ztCards(await ztJson("/tops/views/month?page=" + page + "&postsPerPage=50"), 40);
      } else if (f.id === "zonatmoorg") {
        // v0.8.20 — los populares del .org continúan por su biblioteca
        // (likes_count, la misma lista del Inicio).
        nuevos = await zoHome(page, "likes_count", 30);
      } else if (f.id === "leercapitulo") {
        // v0.8.17 — las populares del Inicio de LeerCapitulo continúan
        // por el catálogo del sitio (la lista grande de la casa, la
        // misma del «Catálogo completo»): «Siguiente» sigue dando
        // series hasta el fondo del sitio.
        nuevos = cardsDe(f, await getHtmlDe(f, catalogoUrl({ genre: "", type: "", status: "", order: "" }, page)), 30);
      } else if (f.id === "manhwaweb") {
        // v0.4.60 — «Nuevas obras»: la biblioteca ordenada por creación
        // (el mismo orden de la portada). La API cuenta sus páginas
        // desde 0 y su página 0 repite la portada: el riel va una
        // atrás y el filtro anti-repetidos de abajo tapa el hueco.
        // Las +18 viven en su lista aparte (mwCards las salta) y se
        // mapean aquí a mano, como en la portada.
        const libPag = Math.max(0, page - 2);
        const urlLib = (ero) => "/manhwa/library?buscar=&estado=&tipo=&erotico=" + ero +
          "&demografia=&order_item=creacion&order_dir=desc&page=" + libPag + "&generes=";
        nuevos = mwCards(await mwGet(urlLib("no")), 30);
        try {
          const j18 = await mwGet(urlLib("si"));
          const arr18 = (j18 && j18.data) || [];
          for (let i = 0; i < arr18.length; i++) {
            const m = arr18[i] || {};
            const id = String(m.real_id || m._id || "");
            const t = clean(String(m.name_esp || m.the_real_name || ""));
            if (!id || !t) continue;
            nuevos.push({ url: "/mw/manhwa/" + id + "/", title: t,
              poster: String(m._imagen || ""), label: "+18" });
          }
        } catch (e) { log("MW riel 18: " + ((e && e.message) || e)); }
        const du = {};
        nuevos = nuevos.filter(function (x) { if (du[x.url]) return false; du[x.url] = 1; return true; });
        try { await mwPrecarga(nuevos, 8); } catch (e) { log("MW portadas riel: " + ((e && e.message) || e)); }
      }
    } else if (key === "railRec") {
      if (f.id === "mangadex") {
        nuevos = mdCards(await mdJson(mdQuery("order[latestUploadedChapter]=desc", (page - 1) * 20, 20)), 20);
      } else if (f.id === "mangaoni") {
        nuevos = moCards(await getHtmlDe(f, "/directorio?filtro=id&orden=desc&adulto=false&p=" + page), 20);
      } else if (f.id === "mangasin") {
        nuevos = msRecientesDe(JSON.parse(await getHtmlDe(f, "/lasted?p=" + page)), 20);
        // v0.4.30 — portadas de la página nueva al almacén.
        try { await msPrecarga(nuevos, 8); } catch (e) { log("MS portadas riel: " + ((e && e.message) || e)); }
      } else if (f.id === "zonatmo") {
        // v0.8.17 — «Actualizados en ZonaTMO»: el listado por
        // last_chapter_date, la misma lista de la portada.
        nuevos = ztCards(await ztJson(ztRutaListado({ order: "last_chapter_date" }, page, "")), 30);
      } else if (f.id === "zonatmoorg") {
        // v0.8.20 — «Actualizados en ZonaTMO.org» continúa por
        // /ultimas-subidas; sin filas, la biblioteca por creation (el
        // mismo respaldo del Inicio).
        nuevos = await zoSubidas(page) || await zoHome(page, "creation", 30);
      } else if (f.id === "lectorxd") {
        // v0.4.60 — «Recientes» de LectorXd: el catálogo con
        // orderBy=recent, el mismo «Ver todo» de la portada del sitio.
        nuevos = cardsDe(f, await getHtmlDe(f, "/catalogo?filters=true&adult=safe&orderBy=recent&page=" + page), CAT_POR_PAG);
      } else if (f.id === "manhwaweb") {
        nuevos = mwCards(await mwGet(mwLib("publicandose", "", "", page - 1)), 20);
        try { await mwPrecarga(nuevos, 8); } catch (e) { log("MW portadas riel: " + ((e && e.message) || e)); }
      } else if (f.id === "shademanga") {
        // v0.4.96 — «Recientes de ShadeManga» pagina de verdad.
        const jr = await smGet("/api/series-locales/capitulos/recientes?page=" + page + "&pageSize=20");
        nuevos = smCards(((jr && jr.items) || []).map((it) => (it && it.serie) || {}).filter(Boolean), 20);
      }
    } else if (key === "railUpd") {
      // v0.4.68 — «Actualizados de MangaOni»: el feed /recientes SÍ
      // pagina con ?p= (verificado en vivo) — el botón puede seguir
      // pidiendo tandas de capítulos más viejos.
      if (f.id === "mangaoni") {
        nuevos = moCards(await getHtmlDe(f, "/recientes?p=" + page), 40);
      } else if (f.id === "mangasin") {
        // v0.8.17 — «Actualizados de Mangas.in» continúa por el feed
        // lasted de la casa (el que alimenta su propia sección de
        // «Últimas actualizaciones»): la portada solo trae la primera
        // tanda, pero el feed pagina con p= de verdad.
        nuevos = msActFeedDe(JSON.parse(await getHtmlDe(f, "/lasted?p=" + page)), 30);
        try { await msPrecarga(nuevos, 8); } catch (e) { log("MS portadas riel upd: " + ((e && e.message) || e)); }
      } else if (f.id === "leercapitulo") {
        // v0.8.17 — «Series añadidas» de LeerCapitulo continúa por el
        // catálogo del sitio (la lista grande de la casa).
        nuevos = cardsDe(f, await getHtmlDe(f, catalogoUrl({ genre: "", type: "", status: "", order: "" }, page)), 30);
      } else if (f.id === "manhwaweb") {
        // v0.8.16 — «Lo más leído de ManhwaWeb» ya no es lista fija:
        // la biblioteca del sitio ordenada por vistos pagina de
        // verdad (order_item=vistos, probado en vivo; la API es
        // 0-based como el catálogo) y las portadas nuevas se guardan
        // para el muro, como en los demás rieles de la casa.
        nuevos = mwCards(await mwGet(mwLib("", "", "", page - 1, "", "vistos")), 30);
        try { await mwPrecarga(nuevos, 8); } catch (e) { log("MW portadas riel upd: " + ((e && e.message) || e)); }
      }
    }
  } catch (e) {
    log("riel " + key + " pág " + page + ": " + ((e && e.message) || e));
    throw e;
  }
  return nuevos;
  };
  // Lo ya cargado, para el filtro anti-repetidos de siempre.
  const vistos = {};
  r.items.forEach(function (x) { vistos[x.url] = 1; });
  // v0.8.17 — EL SALTO DEL FEED: los feeds de actualizaciones
  // (recientes de MangaOni, lasted de Mangas.in…) intercalan las
  // MISMAS series entre páginas, y una página podía venir sin NADA
  // nuevo y matar la sección antes de tiempo («Página 2 y es todo»).
  // Ahora, si la tanda no trajo nada nuevo, se SALTA a la siguiente
  // página del sitio (hasta 3 saltos, presupuesto mediante) antes de
  // declarar el fin: la sección sigue mientras el sitio tenga series
  // que no se hayan visto.
  let page = page0;
  let nuevos = [];
  const hayFrescos = function (t) {
    for (let i = 0; i < t.length; i++) if (!vistos[t[i].url]) return true;
    return false;
  };
  try {
    nuevos = await pedirTanda(page0);
    for (let salto = 1; salto <= 3 && nuevos.length && !hayFrescos(nuevos); salto++) {
      page = page0 + salto;
      log("riel " + key + ": pág " + (page - 1) + " sin series nuevas, salto a la " + page);
      nuevos = await pedirTanda(page);
    }
  } catch (e) {
    return { toast: (e && e.userMessage) || "El sitio no quiso dar más de esta sección ahora; prueba en un rato." };
  }
  const frescos = nuevos.filter(function (x) { return !vistos[x.url]; });
  if (!frescos.length) {
    // La página siguiente no trajo nada nuevo: fin honesto de la
    // lista (no se ofrece otro «Cargar más» en bucle).
    setJsonCache("riel:" + key, Object.assign({}, r, { mas: false }));
    return { state: { rielTk: Date.now() }, toast: "No quedan más en esta sección." };
  }
  const items = r.items.concat(frescos).slice(0, 120);
  // v0.8.16 — tras pedir la siguiente página del sitio, la vista salta
  // a ESA página: la marca nueva dice dónde empieza la tanda recién
  // traída (una página del sitio por página de la pantalla, sin
  // repetir las de arriba) y vpag apunta a ella.
  const marcas = (Array.isArray(r.marcas) && r.marcas.length ? r.marcas.slice() : [0])
    .concat([Math.min(r.items.length, items.length - 1)]);
  const ok = setJsonCache("riel:" + key, { f: r.f, tit: r.tit, titEn: r.titEn, via: r.via || "",
    items: items, page: page, mas: true, marcas: marcas,
    vpag: marcas.length, start: marcas[marcas.length - 1] });
  if (!ok) return { toast: "El almacén del plugin está lleno: no pude guardar más." };
  log("riel " + key + " pág " + page + ": +" + frescos.length + " → " + items.length + " series");
  return { state: { rielTk: Date.now() } };
}

function routeUrl(r) {
  if (!r) return "";
  return String((r.params && r.params.url) || (r.args && r.args.url) || r.url || "");
}

// v0.8.1 — las píldoras de la barra: el selector de fuente y la puerta
// 18+ con contorno redondeado (borde onPrimary sobre la barra pintada
// del color primario del tema). La píldora «encendida» se RELLENA de
// onPrimary y su texto y su chevron pasan solos al color legible del
// relleno (regla de las propiedades de caja del contrato) — la puerta
// 18+ encendida se ve llena, apagada solo con su contorno.
function pillBarra(key, texto, textoEn, evento, encendida) {
  const txt = { type: "Text", key: key + "Txt", text: texto, textEn: textoEn };
  const chev = { type: "Icon", key: key + "Chev", name: "expand_more" };
  if (!encendida) { txt.color = "onPrimary"; chev.color = "onPrimary"; }
  const pill = { type: "Row", key: key, padding: { x: 12, y: 4 }, gap: 4,
    crossAxisAlignment: "center", borderRadius: "full",
    onTap: { event: evento }, children: [txt, chev] };
  if (encendida) pill.background = "onPrimary";
  else pill.border = { width: 1, color: "onPrimary" };
  return pill;
}

function pillFuente() {
  return pillBarra("pillFuente", fuenteActiva().nombre, fuenteActiva().nombre,
    "fuentesOpen", false);
}

function pill18() {
  const on = modo18On();
  const nom = on ? fuente18Activa().nombre + " 18+" : "18+";
  return pillBarra("pill18", nom, nom, "fuente18Open", on);
}

// v0.8.1 — las pestañas de la casa con su toque de cine: Inicio con la
// boletera (movie), la Estantería con su INSIGNIA EN VIVO (cuántas
// series guardadas hay hoy) y las demás como siempre. La insignia se
// recalcula en cada dibujado (regla del contrato: «ponlo en cada
// dibujado»); sin favoritos no hay insignia (nada que contar).
function navItemsDe() {
  const items = [
    { key: "inicio", icon: "movie", label: "Inicio", labelEn: "Home" },
    { key: "estanteria", icon: "bookmark", label: "Estantería", labelEn: "Shelf" },
    { key: "rankings", icon: "star", label: "Rankings", labelEn: "Rankings" },
    { key: "yo", icon: "person", label: "Mi espacio", labelEn: "My space" },
  ];
  try {
    const n = favs().length;
    if (n > 0) items[1].badge = { text: String(n).slice(0, 12) };
  } catch (e) { log("insignia favs: " + ((e && e.message) || e)); }
  return items;
}

// v0.8.2 «LA BARRA GEMELA» — la barra de abajo dibujada por el plugin,
// al estilo de la de arriba: el fondo del color primario del tema (el
// texto y los iconos se leen solos en el color legible del rol, regla
// de las propiedades de caja), la pestaña ACTIVA como píldora rellena
// de onPrimary (igual que la píldora 18+ encendida) y la insignia de
// favoritos en ROJO (el numerito de notificación). Toca una pestaña y
// cambia igual que siempre (evento mtTab).
function tabCasa(key, icono, label, labelEn, activa, conteo) {
  const hijos = [
    { type: "Icon", key: "nav" + key + "Ico", name: icono },
    { type: "Text", key: "nav" + key + "Txt", text: label, textEn: labelEn,
      style: "caption", textAlign: "center" }
  ];
  if (conteo > 0) hijos.push({ type: "Badge", key: "nav" + key + "Bdg",
    text: String(conteo).slice(0, 12), color: "error" });
  const tabNode = { type: "Column", key: "nav" + key, gap: 4,
    crossAxisAlignment: "center", padding: { x: 16, y: 4 },
    borderRadius: "full",
    onTap: { event: "mtTab", arg: key },
    children: hijos };
  if (activa) tabNode.background = "onPrimary";
  return tabNode;
}

function barraCasaDe(tab, insBottom) {
  let nFavs = 0;
  try { nFavs = favs().length; } catch (e) { log("insignia favs: " + ((e && e.message) || e)); }
  // v0.8.9 — LA BARRA, A LO ANCHO DE VERDAD: en la 0.8.8 la Card sí se
  // estiraba pero su fila interior NO (viajaba con el ancho de su
  // contenido, pegada a la izquierda), así que a la derecha quedaba al
  // descubierto el pedazo oscuro de la superficie de la Card — lo que
  // la persona vio en su teléfono («la barra azul y luego un pedazo
  // negro»). Doble seguro ahora: la Card pinta ELLA MISMA la cápsula
  // de azul (background: "primary") y la fila lleva fill: true («take
  // the parent's whole width», del contrato) para repartir las
  // pestañas spaceAround de lado a lado, centradas.
  return { type: "Card", key: "navCasaCard", flush: true, elevation: 6,
    borderRadius: "full", background: "primary",
    margin: { x: 12, bottom: 12 + (insBottom || 0) },
    children: [{ type: "Row", key: "navCasa", fill: true, background: "primary",
      padding: { x: 8, y: 8 }, gap: 4, borderRadius: "full",
      mainAxisAlignment: "spaceAround", crossAxisAlignment: "center",
      children: [
        tabCasa("inicio", "movie", "Inicio", "Home", tab === "inicio", 0),
        tabCasa("estanteria", "bookmark", "Estantería", "Shelf", tab === "estanteria", nFavs),
        tabCasa("rankings", "star", "Rankings", "Rankings", tab === "rankings", 0),
        tabCasa("yo", "person", "Mi espacio", "My space", tab === "yo", 0)
      ] }] };
}

// v0.8.2 — el cuerpo de cada pestaña, listo para la columna de la casa:
// si su raíz ya es un desplazamiento, se le da el flex:1 que pide el
// contrato para el contenido sobre una parte fija; cualquier otra raíz
// (los avisos de error, las pantallas de carga) viaja ENVUELTA en un
// Scroll flex:1 para que la columna nunca se corte (una Column raíz
// más alta que la ventana se corta, no se desplaza: regla del
// contrato).
function cuerpoFlexDe(b) {
  if (!b || typeof b !== "object") {
    return { type: "SingleChildScrollView", key: "cuerpoCasa", flex: 1, children: [] };
  }
  if (b.type === "SingleChildScrollView") {
    if (b.flex === undefined) b.flex = 1;
    return b;
  }
  return { type: "SingleChildScrollView", key: "cuerpoCasa", flex: 1, children: [b] };
}

export async function screen(ev) {
  const state = (ev && ev.state) || {};
  // v0.8.22 — feature-detect de las fuentes propias (caps "fonts"):
  // solo un Kino 1.2.0+ con el bloque 44 aplicado las dibuja.
  try { FUENTE_PROPIA = !!(ev && ev.caps && ev.caps.indexOf && ev.caps.indexOf("fonts") >= 0); } catch (e) {}
  if (!sjTgOk()) {
    var sjTgR = await sjTgVerificar();
    if (!sjTgR.ok) return sjTgVista(sjTgR.razon);
  }
  const route = (ev && ev.route) || { name: "home" };
  try {
    if (route.name === "detail") {
      const url = routeUrl(route);
      if (!state.detail || (url && state.detail.url !== url)) return loadingTree("Cargando serie…");
      return detailTree(state);
    }
    if (route.name === "read") return readerTree(state, ev);
    if (route.name === "search") return searchTree(state);
    if (route.name === "catalog") {
      const c = getJson("cat", null);
      if (!c || typeof c !== "object") return loadingTree("Cargando catálogo…");
      return catalogTree(c);
    }
    if (route.name === "anilist") {
      return anilistTree(getJson("al", null));
    }
    if (route.name === "vincular") return vincularTree();
    // v0.5.4 — Recomendaciones IA (SusejingIA).
    if (route.name === "ia") return iaTree(state);
    if (route.name === "favs") return favsTree();
    // v0.4.49 — la reseña de la serie abierta y la sincronización.
    if (route.name === "resena") return resenaTree(state);
    if (route.name === "sync") return syncTree(state);
    // v0.4.21 — las colecciones del corazón flotante.
    if (route.name === "colecciones") return coleccionesTree();
    if (route.name === "coleccion") return coleccionTree(String((route.params && route.params.nombre) || ""));
    // v0.4.27 — la sección de un riel en cuadrícula («Ver más»).
    if (route.name === "riel") return rielTree(String((route.params && route.params.key) || ""));
    if (route.name === "colElegir") return colElegirTree(state);
    // v0.4.34 — la lista de fuentes del selector de la barra.
    if (route.name === "fuentes") return fuentesTree();
    // v0.4.105 — la lista de fuentes 18+ del selector «18+» de la barra.
    if (route.name === "fuentes18") return fuentes18Tree();
    // v0.4.55 — la pantalla «Descubrir» de Para ti.
    if (route.name === "descubre") return descubreTree(getJson("paraTi", null));
    // v0.4.58 — Mi AniList: la cuenta de la persona, por estados.
    if (route.name === "mianilist") return miAniTree(getJson("miAniList", null));
    // v0.5.0 — las salas de lectura.
    if (route.name === "salas") return await salasTree(state);
    if (route.name === "sala") return salaTree(state);
  } catch (e) {
    log("error en pantalla: " + ((e && e.message) || e));
    return errorTree((e && e.userMessage) ||
      ("No se pudo cargar (" + ((e && e.code) || "error") + ")."));
  }
  // v0.4.119 «LA CASA EN CUATRO PESTAÑAS»: la barra de abajo del modelo
  // AniJing llega a MangaTrack: Inicio | Estantería | Rankings | Mi espacio.
  // El Inicio queda EXACTO (sus rieles y su red de seguridad); la
  // Estantería junta favoritos y colecciones; Rankings trae los mangas
  // del momento según AniList (tocar abre el mismo flujo de vinculación:
  // se busca la serie en tu fuente); Mi espacio reúne el perfil: cuentas,
  // colecciones, nube, AniList y fuentes. La barra de arriba no cambia:
  // selector de fuente, 18+ y lupa viven igual en todas las pestañas.
  const tab = (state.mtTab === "estanteria" || state.mtTab === "rankings" || state.mtTab === "yo") ? state.mtTab : "inicio";
  let body = null;
  if (tab === "estanteria") {
    body = estanteriaBody();
  } else if (tab === "rankings") {
    body = rankingsBody(state);
  } else if (tab === "yo") {
    body = yoBody();
  } else {
    // v0.4.72 — el Inicio también viaja con red de seguridad: si algo de
    // su árbol falla (una fuente caída, un dato sucio), la pantalla
    // muestra su aviso con botón Reintentar en vez de la pantalla muerta
    // del teléfono («no pudo mostrar esta pantalla», captura del 19 nov).
    try {
      body = await homeTree();
    } catch (eHom) {
      log("error en el Inicio: " + ((eHom && eHom.message) || eHom));
      body = errorTree((eHom && eHom.userMessage) ||
        "No se pudo cargar el Inicio de " + fuenteActiva().nombre + ".");
    }
  }
  // v0.8.2 — la barra gemela vive en el cuerpo, pegada abajo: con
  // insets del sistema (Kino 0.9.94+) se aparta del borde que el
  // teléfono le robó; sin ellos, cero.
  const insBottom = (ev && ev.insets && typeof ev.insets.bottom === "number") ? ev.insets.bottom : 0;
  const casa = {
    type: "Scaffold",
    // v0.4.34 — el selector de fuentes de las apps de lectura: el
    // título de la barra admite una fila de nodos, así que el nombre
    // de la fuente activa viaja ahí, al lado de la lupa — al tocarlo
    // se abre la lista de las 7 fuentes (y AniList) para cambiar.
        appBar: { type: "AppBar", key: "barHome",
      // v0.8.1 «LAS BARRAS DE PELÍCULA» — el estilo de las apps de
      // video de la persona (Fylmo, MegaVideo): UNA sola barra (la
      // flechita atrás ocupa el lugar del Cerrar de Kino y cierra de
      // verdad, { close: true } de la receta oficial), pintada del
      // color primario del tema, con el selector de fuente y la
      // puerta 18+ como píldoras de contorno redondeado; la del 18+
      // encendida se RELLENA. La lupa se queda al final, igual.
      mergeWithKinoBar: true, dense: true, divider: false,
      backgroundColor: "primary",
      leading: { type: "IconButton", icon: "arrow_back", key: "barHomeAtras",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { close: true } },
      title: { type: "Row", key: "barHomeTitulo", gap: 8,
        crossAxisAlignment: "center", children: [pillFuente(), pill18()] },
      actions: [
        { type: "IconButton", icon: "search", key: "goSearch",
          labelText: "Buscar", labelTextEn: "Search", onPressed: { event: "goSearch" } },
      ] },
    // v0.8.2 «LA BARRA GEMELA» — el cuerpo es una columna: el contenido
    // de la pestaña en un Scroll flex:1 (que conserva su lugar por su
    // key, como siempre) y la barra de abajo DIBUJADA por el plugin,
    // gemela de la de arriba (verde primario, pestaña activa como
    // píldora rellena). La NavigationBar nativa se retiró: el contrato
    // no deja pintarla y la persona pidió la casa entera de película.
    body: { type: "Column", key: "casaCuerpo", crossAxisAlignment: "stretch",
      children: [cuerpoFlexDe(body), barraCasaDe(tab, insBottom)] },
  };
  // v0.4.120 — el corazón flotante SE RETIRA: todo lo del corazón vive
  // en la Estantería (favoritos + colecciones, pedido del teléfono).
  return casa;
}

// v0.8.10 — buscarQ GANA PÁGINAS: `pagina` 1-based (retrocompatible).
// Cada fuente dice si hay más (`resultsMas`): las que pagan por página
// de verdad ofrecen «Siguiente ›»; Mangas.in, MangaOni y ShadeManga no
// exponen páginas de búsqueda y quedan honestas en una sola.
async function buscarQ(q, sec, pagina) {
  const pag = Math.max(1, parseInt(pagina, 10) || 1);
      // v0.4.105 — en modo 18+ la búsqueda le pregunta a la fuente 18+
      // activa (Hitomi con sus nozomi/B-tree, TMO/NHentai/ExHentai con
      // su buscador web). El desplegable de sección no existe aquí.
      // v0.8.10 — las 18+ quedan de una página por ahora.
      if (modo18On()) {
        const f18 = fuente18Activa();
        let res18 = [];
        try {
          if (f18.id === "hitomi") res18 = await hnBuscar(q);
          else if (f18.id === "tmohentai") res18 = await thBuscar(q);
          else if (f18.id === "nhentaito") res18 = await nnBuscar(q);
          else res18 = await exBuscar(q);
        } catch (e18) {
          log("busca 18+ " + f18.id + ": " + ((e18 && e18.message) || e18));
          return { toast: (e18 && e18.userMessage) || "La búsqueda en " + f18.nombre + " falló. Inténtalo de nuevo." };
        }
        return { state: { results: res18, resultsQ: q, resultsSec: "", resultsPage: 1, resultsMas: false },
          toast: res18.length ? res18.length + " resultados" : "Sin resultados" };
      }
      // v0.4.99 — ShadeManga: el desplegable de la pantalla de busca
      // elige sección (Todo el sitio / Solo +18). BUG de la 0.4.95
      // arreglado de paso: la pantalla de búsqueda tenía su propia
      // cadena de fuentes y ShadeManga NO estaba (caía al scraping de
      // /manga/?q=, que su muro niega): buscar no devolvía nada.
      // v0.4.100 — el desplegable se generaliza: MangaDex y ManhwaWeb
      // buscan de verdad SOLO dentro del +18; MangaBall no expone flag
      // adulto por ítem, así que su «+18» mezcla todo el sitio.
      const f = fuenteActiva();
      let results = [];
      let mas = false;
      if (f.id === "mangadex") {
        results = sec === "adultos" ? await mdBuscarAdultos(q, pag) : await mdSearch(q, pag);
        mas = results.length >= 30;
      } else if (f.id === "inmanga") {
        results = await imBuscar(q, pag);
        mas = results.length >= 30;
      } else if (f.id === "mangaoni") {
        // v0.8.10 — sin páginas de búsqueda conocidas: una sola, honesta.
        results = await moBuscar(q);
      } else if (f.id === "mangasin") {
        results = await msBuscar(q);
        // v0.4.30 — sus portadas al almacén, igual que las de MW.
        try { await msPrecarga(results, 8); } catch (e) { log("MS portadas búsqueda: " + ((e && e.message) || e)); }
      } else if (f.id === "mangaball") {
        // BUG de la 0.4.92 arreglado de paso: MangaBall tampoco tenía
        // rama aquí (caía al scraping de /manga/?q= tras su muro).
        results = await mbBuscar(q, sec === "adultos", pag);
        mas = results.length >= 30;
      } else if (f.id === "manhwaweb") {
        results = sec === "adultos" ? await mwBuscarAdultos(q, pag) : await mwBuscar(q, pag);
        mas = results.length >= 30;
        // v0.4.29 — sus portadas al almacén; el dibujado las toma de
        // ahí (el estado viaja con URLs cortas: 64 KB de tope).
        try { await mwPrecarga(results, 8); } catch (e) { log("MW portadas búsqueda: " + ((e && e.message) || e)); }
      } else if (f.id === "shademanga") {
        results = sec === "adultos" ? await smBuscarAdultos(q) : await smBuscar(q);
      } else {
        // v0.4.25 — LeerCapitulo: "/?s=" ya no busca (devuelve la portada);
        // el buscador del sitio es ahora la página del catálogo con ?q=.
        // v0.8.10 — ambas casas pagan la búsqueda por páginas (?page=):
        // «hasta donde llegue», como pidió la persona.
        const ruta = f.id === "lectorxd"
          ? "/catalogo?filters=true&orderBy=recent&search=" + encodeURIComponent(q) + "&page=" + pag
          : "/manga/?q=" + encodeURIComponent(q) + "&page=" + pag;
        const html = await getHtmlDe(f, ruta);
        results = cardsDe(f, html, 30);
        mas = results.length >= 30;
      }
      return { state: { results: results, resultsQ: q, resultsSec: sec, resultsPage: pag, resultsMas: mas },
        toast: results.length
          ? results.length + " resultados" + (pag > 1 ? " · página " + pag : "")
          : "Sin resultados" + (pag > 1 ? " en la página " + pag : "") };
}
// v0.8.15 — LA LECCIÓN DEL EXPORT PERDIDO: 0.8.14 salió con este
// comentario ENCIMA de la palabra clave y el «export» se pegó a la
// función nueva: screenEvent quedaba declarada pero SIN exportar y
// Kino cantaba «le falta screenEvent» (el banco de humo no lo vio
// porque le arranca los «export» antes de probar). El export vuelve
// a su dueño.
// v0.8.14 — la acción del viejo «Cargar más del sitio» del catálogo,
// ahora compartida: la llama el botón «Siguiente» cuando ya se
// recorrió todo lo cargado (y «catMore», por si una pantalla vieja
// cacheada todavía lo manda). Pide la página siguiente del sitio con
// los MISMOS filtros y avisa con la cuenta honesta.
async function catalogoSiguiente() {
  const c = getJson("cat", null);
  if (!c || !Array.isArray(c.items) || !c.items.length) {
    return await cargarCatalogo({ genre: "", type: "", status: "", order: "", demo: "" }, 1, true);
  }
  const antes = c.items.length;
  const r = await cargarCatalogo({ genre: c.genre || "", type: c.type || "", status: c.status || "", order: c.order || "", demo: c.demo || "",
    f: c.f || "", idi: c.idi || "" },
    (c.page || 1) + 1, false);
  const c2 = getJson("cat", null) || {};
  const ahora = Array.isArray(c2.items) ? c2.items.length : 0;
  const nuevosN = Math.max(0, ahora - antes);
  // v0.4.4 — guarda honesta: si la página guardada no avanzó, la
  // escritura falló (almacén lleno) y se avisa en vez de fingir
  // que cargó.
  const falloGuardado = (c2.page || 1) <= (c.page || 1);
  return { state: (r && r.state) || {}, toast: falloGuardado
    ? "El almacén del plugin está lleno: no pude guardar más series."
    : nuevosN > 0
    ? "+" + nuevosN + " series (" + ahora + " en el catálogo)"
    : (c2.lleno ? "Catálogo lleno (" + CAT_ALMACEN + " series): recórrelo con ‹ Anterior."
      : "El sitio no trajo series nuevas: fin de la lista.") };
}

export async function screenEvent(ev) {
  const name = ev.name;
  const state = ev.state || {};
  // v0.8.22 — lo mismo que screen: las caps de este Kino dicen si
  // la fuente propia se dibuja (apiVersion 44).
  try { FUENTE_PROPIA = !!(ev && ev.caps && ev.caps.indexOf && ev.caps.indexOf("fonts") >= 0); } catch (e) {}
  if (name === 'sjTgVerificar') {
    const rTg = await sjTgVerificar();
    return rTg.ok ? { go: { screen: {} } } : { state: { sjTgRazon: rTg.razon } };
  }
  if (!sjTgOk()) return { state: { sjTgRazon: state.sjTgRazon || 'candado' } };
  try {
    if (name === "open") {
      limpiaAlmacen();
      syncPullFavs();
      syncPullHist();
      syncPullResenas();
      // v0.4.49 — con la nube propia activada, al abrir se baja el
      // respaldo y se une lo que falte (sin bloquear la entrada: si
      // falla, queda en el Registro y la pantalla abre igual).
      try { if (tgActiva()) await tgBajar(); }
      catch (e) { log("sync bajar: " + ((e && e.message) || e)); }
      const r = ev.route || {};
      if (r.name === "detail") {
        const url = routeUrl(r);
        if (url && fuenteDeUrl(url) &&
            (!state.detail || state.detail.url !== url)) {
          return await cargarSerie(url, false);
        }
      }

      if (r.name === "catalog") {
        const c = getJson("cat", null);
        if (!c || typeof c !== "object") return await cargarCatalogo({ genre: "", type: "", status: "", order: "", demo: "" }, 1, false);
      }
      // v0.5.4 — al abrir la ruta de IA: despensa o petición nueva.
      if (r.name === "ia") {
        log("ia: abriendo pantalla");
        try {
          // v0.5.10 — tope: si SusejingIA no responde (sin llave y
          // Kilo saturado), la pantalla avisa en vez de quedarse pidiendo
          // para siempre. La respuesta tardía se descarta.
          // v0.8.11 — 13 s (antes 20): a los 20 Kino ya mató el evento.
          const ria0 = await Promise.race([
            iaCargar(state, false),
            mtEspera(13000)
          ]);
          if (!ria0) {
            log("ia: abierto sin respuesta en 20s");
            return { state: { iaLista: null, iaDe: "", iaError: "SusejingIA tardó demasiado en responder. Pega una llave (Mistral, Groq u OpenRouter) en Ajustes ▸ SusejingIA, o reintenta en un rato." } };
          }
          return ria0;
        }
        catch (eIa0) {
          log("ia: fallo abierto " + ((eIa0 && (eIa0.code || eIa0.message)) || eIa0));
          return { state: { iaLista: null, iaDe: "", iaError: iaErrorTxt(eIa0) } };
        }
      }
      // v0.4.79 — PANTALLA ENTERA: la op fullscreen (Kino 0.9.84) viste
      // TODO el lienzo de MangaTrack, no solo el lector: Inicio, fichas,
      // catálogo y buscador a borde a borde, sin barra de Kino ni del
      // teléfono. El Atrás del teléfono siempre cierra la pantalla
      // (docs), y no hace falta botón propio: envolver la salida era la
      // trampa que las docs prohíben. Un Kino anterior a 0.9.84 ignora
      // la op y queda como estaba (la 0.4.78 demostró el baile vivo).
      return { ui: [{ fullscreen: true }] };
    }
    if (name === "goSearch") return { route: { push: "search" } };
    if (name === "favsOpen") return { route: { push: "favs" } };
    // v0.4.119 — la barra de abajo: Inicio | Estantería | Rankings | Mi espacio.
    if (name === "mtTab") {
      // v0.8.2 — la barra gemela manda la pestaña como arg del tap; la
      // nativa la mandaba como value. Las dos viven.
      const vTab = String(ev.value || ev.arg || "");
      const nuevo = (vTab === "estanteria" || vTab === "rankings" || vTab === "yo") ? vTab : "inicio";
      if (nuevo === "rankings" && !Array.isArray(state.rankDatos) && !state.rankError) {
        return await rankCargar(state, "POPULARITY_DESC", 1, [], state.rankQ || "", state.rankGenero || "");
      }
      return { state: Object.assign({}, state, { mtTab: nuevo }) };
    }
    if (name === "rankReintentar") {
      return await rankCargar(state, state.rankOrden || "POPULARITY_DESC", 1, [], state.rankQ || "", state.rankGenero || "");
    }
    if (name === "rankOrden") {
      return await rankCargar(state, String(ev.value || "POPULARITY_DESC"), 1, [], state.rankQ || "", state.rankGenero || "");
    }
    if (name === "rankGenero") {
      return await rankCargar(state, state.rankOrden || "POPULARITY_DESC", 1, [], state.rankQ || "", String(ev.value || ""));
    }
    if (name === "rankSearch") {
      // v0.4.121 — el buscador de la sección AniList, ahora en Rankings.
      const q = String((ev.value && (ev.value.rankQ || ev.value.q)) || "").trim();
      if (!q) return { toast: "Escribe un título." };
      return await rankCargar(state, state.rankOrden || "POPULARITY_DESC", 1, [], q, state.rankGenero || "");
    }
    if (name === "rankMas") {
      return await rankCargar(state, state.rankOrden || "POPULARITY_DESC",
        (parseInt(state.rankPag, 10) || 1) + 1, Array.isArray(state.rankDatos) ? state.rankDatos : [],
        state.rankQ || "", state.rankGenero || "");
    }
    if (name === "rankAbrir") {
      // El mismo flujo de AniList/Para ti: tocar busca la serie en la
      // fuente y la persona confirma la correcta (alVincularFlujo).
      const items = Array.isArray(state.rankDatos) ? state.rankDatos : [];
      const id = parseInt(String(ev.arg || ""), 10) || 0;
      const m = items.filter(function (x) { return x && x.id === id; })[0];
      if (!m) return { toast: "Esa serie ya no está en la lista: toca Reintentar." };
      return await alVincularFlujo(m);
    }
    // v0.4.49 — la nube propia y las reseñas.
    if (name === "syncAbrir") return { route: { push: "sync" } };
    if (name === "resenaAbrir") return { route: { push: "resena" } };
    if (name === "tgGuardar") {
      const token = String((ev.value && ev.value.tgToken) || "").trim();
      if (!TG_TOKEN_FORMA.test(token)) return { toast: "Ese no parece un token de bot: son números, dos puntos y unas 35 letras. Cópialo de @BotFather." };
      try {
        // Se comprueba el token con Telegram antes de guardarlo: uno
        // que no funciona nunca se queda. Un token nuevo es OTRO bot:
        // el chat vinculado con el anterior ya no sirve.
        const me = await tgApi(token, "getMe", {});
        const bot = me && me.username ? "@" + me.username : "tu bot";
        const viejo = getJson("tgSync", null) || {};
        const cfg = { token: token,
          chatId: viejo.token === token && viejo.chatId > 0 ? viejo.chatId : 0,
          chatName: viejo.token === token ? (viejo.chatName || "") : "",
          on: true };
        setJson("tgSync", cfg);
        return { state: { syncTk: Date.now() },
          toast: cfg.chatId > 0 ? "✓ " + bot + " listo: la nube sigue activada."
            : "✓ " + bot + " listo. Ahora ábrelo en Telegram, toca Iniciar y escríbele algo; después, «Buscar mi chat»." };
      } catch (e) { return { state: { syncTk: Date.now() }, toast: tgLimpio((e && e.message) || e) }; }
    }
    if (name === "tgBuscar") {
      const c = tgCfg();
      if (!c) return { toast: "Primero guarda el token de tu bot." };
      try {
        const r = await tgBuscarChat(c.token);
        if (!r) return { state: { syncTk: Date.now() },
          toast: "Aún no hay mensajes de nadie: abre tu bot en Telegram, toca Iniciar y escríbele algo. Vuelve a tocar aquí." };
        c.pend = r.id;
        c.pendNombre = r.nombre;
        setJson("tgSync", c);
        return { state: { syncTk: Date.now() },
          toast: "Te escribió " + r.nombre + " desde esa cuenta de Telegram. Confirma que eres tú (abajo)." };
      } catch (e) { return { state: { syncTk: Date.now() }, toast: tgLimpio((e && e.message) || e) }; }
    }
    if (name === "tgConfirmar") {
      const c = tgCfg();
      if (c && c.pend) {
        c.chatId = c.pend;
        c.chatName = c.pendNombre || "";
        delete c.pend;
        delete c.pendNombre;
        setJson("tgSync", c);
        return { state: { syncTk: Date.now() },
          toast: "✓ Chat vinculado" + (c.chatName ? " (" + c.chatName + ")" : "") + ": tu nube queda lista." };
      }
      return { toast: "Primero toca «Buscar mi chat»." };
    }
    if (name === "tgRechazar") {
      const c = tgCfg();
      if (c && c.pend) { delete c.pend; delete c.pendNombre; setJson("tgSync", c); }
      return { state: { syncTk: Date.now() }, toast: "Descartado: vuelve a tocar «Buscar mi chat»." };
    }
    if (name === "tgOlvidar") {
      setJson("tgSync", null);
      return { state: { syncTk: Date.now() }, toast: "Bot olvidado: la nube quedó apagada." };
    }
    if (name === "syncOnOff") {
      const c = tgCfg();
      if (!c) return { toast: "Primero guarda el token de tu bot." };
      if (!(c.chatId > 0)) return { toast: "Primero vincula tu chat con «Buscar mi chat»." };
      c.on = !c.on;
      setJson("tgSync", c);
      return { state: { syncTk: Date.now() },
        toast: c.on ? "Sincronización activada." : "Sincronización desactivada." };
    }
    if (name === "syncAhora") {
      if (!tgActiva()) return { toast: "Activa primero la sincronización." };
      try {
        const r = await tgBajar();
        await tgSubir();
        setJson("tgTs", Date.now());
        // v0.4.52 — el resumen cuenta lo que la copia trajo de las
        // cuatro cosas (favoritos, colecciones, historial, reseñas).
        const tr = [];
        if (r && r.favs) tr.push(r.favs + " favorito" + (r.favs === 1 ? "" : "s"));
        if (r && r.cols) tr.push(r.cols + " a colecciones");
        if (r && r.hist) tr.push(r.hist + " con historial");
        if (r && r.resenas) tr.push(r.resenas + " reseña" + (r.resenas === 1 ? "" : "s"));
        return { state: { favTk: Date.now(), revTk: Date.now(), syncTk: Date.now() },
          toast: (r && r.ajeno ? "Hay un mensaje tuyo fijado encima de la copia: desfíjalo en el chat con tu bot. " : "") +
            "✓ Sincronizado con Telegram" +
            (tr.length ? " (traje " + tr.join(", ") + ")" : "") + "." };
      } catch (e) { return { toast: "No pude sincronizar: " + tgLimpio((e && e.message) || e) }; }
    }
    if (name === "resenaSave") {
      const d = state.detail;
      if (!d || !d.url) return { toast: "Abre una serie primero." };
      const ok = resenaGuardar(d.url, (ev.value && ev.value.resTxt) || "");
      if (ok) { try { if (tgActiva()) await tgSubir(); }
        catch (e) { log("sync subir: " + ((e && e.message) || e)); } }
      return { state: { revTk: Date.now() }, route: { pop: true },
        toast: ok ? "✓ Reseña guardada." : "El almacén del plugin está lleno: no pude guardarla." };
    }
    if (name === "resenaBorrar") {
      const d = state.detail;
      if (d && d.url) {
        resenaGuardar(d.url, "");
        try { if (tgActiva()) await tgSubir(); }
        catch (e) { log("sync subir: " + ((e && e.message) || e)); }
      }
      return { state: { revTk: Date.now() }, route: { pop: true }, toast: "Reseña borrada." };
    }
    // v0.4.21 — el corazón: abrir colecciones, crearlas, borrarlas,
    // meter y sacar series, y elegirla desde la página de una serie.
    if (name === "colsOpen") return { route: { push: "colecciones" } };
    if (name === "colAbrir") {
      const nom = String(ev.arg || "");
      if (!cols()[nom]) return { toast: "Esa colección ya no existe." };
      return { route: { push: "coleccion", params: { nombre: nom } } };
    }
    if (name === "colNueva") {
      const r = colCrear((ev.value && ev.value.colNom) || "");
      if (r.err) return { toast: r.err };
      // v0.4.53 — lo que se arma sube: la colección nueva viaja a la
      // nube en cuanto existe (si está activada).
      if (r.ok) { try { if (tgActiva()) await tgSubir(); }
        catch (e) { log("sync subir cols: " + ((e && e.message) || e)); } }
      return { state: { colTk: Date.now() },
        toast: r.ok ? "✓ Colección «" + r.nom + "» creada." : "El almacén del plugin está lleno: no pude guardarla." };
    }
    if (name === "colDel") {
      const nom = String(ev.arg || "");
      if (!colBorrar(nom)) return { toast: "No encontré esa colección." };
      // v0.4.53 — borrar también sube: la copia deja de traer lo
      // borrado a las reinstalaciones.
      try { if (tgActiva()) await tgSubir(); }
      catch (e) { log("sync subir cols: " + ((e && e.message) || e)); }
      return { state: { colTk: Date.now() }, toast: "Colección «" + nom + "» borrada." };
    }
    if (name === "colAdd") {
      const d = state.detail;
      if (!d || !d.url) return { toast: "Abre una serie primero." };
      return { state: { colPend: { url: d.url, title: (d.meta && d.meta.title) || "",
          poster: (d.meta && d.meta.poster) || "" } },
        route: { push: "colElegir" } };
    }
    if (name === "colAddA") {
      const nom = String(ev.arg || "");
      const pend = state.colPend;
      if (!pend || !cols()[nom]) return { toast: "No encontré esa colección." };
      if (colEn(nom, pend.url)) {
        if (!colSacar(nom, pend.url)) return { toast: "El almacén del plugin está lleno." };
        // v0.4.53 — sacar una serie también sube.
        try { if (tgActiva()) await tgSubir(); }
        catch (e) { log("sync subir cols: " + ((e && e.message) || e)); }
        return { route: { pop: true }, toast: "Quitada de «" + nom + "»." };
      }
      if (!colMeter(nom, pend)) return { toast: "El almacén del plugin está lleno: no pude guardarla." };
      // v0.4.53 — meter una serie también sube.
      try { if (tgActiva()) await tgSubir(); }
      catch (e) { log("sync subir cols: " + ((e && e.message) || e)); }
      return { route: { pop: true },
        toast: "✓ «" + String(pend.title || "Serie").slice(0, 40) + "» añadida a «" + nom + "»." };
    }
    if (name === "colNuevaDesde") {
      const r = colCrear((ev.value && ev.value.colNom2) || "");
      if (r.err) return { toast: r.err };
      const pend = state.colPend;
      if (!pend) {
        // v0.4.53 — la colección estrenada sola también sube.
        if (r.ok) { try { if (tgActiva()) await tgSubir(); }
          catch (e) { log("sync subir cols: " + ((e && e.message) || e)); } }
        return { route: { pop: true }, toast: "✓ Colección «" + r.nom + "» creada." };
      }
      if (!r.ok || !colMeter(r.nom, pend)) return { toast: "El almacén del plugin está lleno: no pude guardarla." };
      // v0.4.53 — estrenada con serie dentro también sube.
      try { if (tgActiva()) await tgSubir(); }
      catch (e) { log("sync subir cols: " + ((e && e.message) || e)); }
      return { route: { pop: true },
        toast: "✓ Colección «" + r.nom + "» creada con «" + String(pend.title || "Serie").slice(0, 40) + "» dentro." };
    }
    // v0.4.18 — el botón de rescate: la PERSONA toca (contexto legal
    // para la ventanita) y esta abre EL CATÁLOGO BLOQUEADO, no la
    // portada (que no pide revisión ninguna). Dos caminos de salida:
    // el HTML de la página cargada (tarjetas leídas aquí mismo) o la
    // galleta de la revisión, si el sitio la pidió allí.
    if (name === "msRevision") {
      const fMs = fuentePorId("mangasin");
      const r = await msVentanaRescate(fMs, true, "/manga-list?page=1");
      if (r) {
        let pop = r.html ? msCards(r.html, 20) : [];
        let inutilAhora = false;
        if (!pop.length && r.galleta) {
          try { pop = msCards(await getHtmlDe(fMs, "/filterList?page=1&sortBy=views&asc=false"), 20); }
          catch (e4) {
            try { pop = msCards(await getHtmlDe(fMs, "/manga-list?page=1"), 20); }
            catch (e5) { log("MS revisión: listas aún bloqueadas: " + ((e5 && e5.message) || e5)); }
          }
          // v0.4.19 — la revisión se pasó, la galleta llegó, pero las
          // listas siguen cerradas para el plugin: queda anotado para
          // no repetir el intento en cada portada.
          if (!pop.length) { setJson("msGalletaInutil", Date.now()); inutilAhora = true; }
        }
        if (pop.length) setJson("msPopHome", { ts: Date.now(), items: pop });
        return { state: { detail: null, reader: null, results: null, resultsQ: null },
          toast: pop.length
            ? "✓ Mangas.in desbloqueado: " + pop.length + " populares."
            : (inutilAhora
              ? "La revisión pasó, pero su galleta no abre las listas del sitio: las series saldrán de la portada y del catálogo en ventanita."
              : (r.galleta
                ? "✓ Revisión superada: Mangas.in desbloqueado."
                : "La página cargó pero sin series: manda el Registro.")) };
      }
      return { toast: "La ventanita no entregó la página: vuelve a tocar el botón en un rato." };
    }
    // v0.4.20 — «leer en ventanita»: la PERSONA toca (contexto legal
    // para la ventana) y el capítulo abierto en el lector se muestra
    // en la ventanita de navegador, donde el sitio SÍ sirve sus
    // imágenes. No se recoge nada: solo se lee. Al cerrar, el lector
    // sigue donde estaba (el capítulo ya quedó registrado en
    // AniTrack al abrirlo).
    if (name === "msLeerVentana") {
      const d = state.detail;
      const rS = state.reader || {};
      const idx = parseInt(rS.idx, 10) || 0;
      const ch = d && Array.isArray(d.chapters) ? d.chapters[idx] : null;
      const cu = String(ch && ch.url || "");
      // v0.4.28 — el mismo botón sirve a Mangas.in y a ManhwaWeb:
      // cada una abre el capítulo en el lector de su propio sitio.
      if (!ch || !ch.url || (cu.indexOf("/ms/") !== 0 && cu.indexOf("/mw/") !== 0))
        return { toast: "No hay un capítulo de Mangas.in o ManhwaWeb abierto en el lector." };
      const r = cu.indexOf("/mw/") === 0
        ? await mwVentanaLeer(ch)
        : await msVentanaLeer(ch, fuentePorId("mangasin"));
      if (r.st === "sin-ventanita")
        return { toast: "Este Kino no trae la ventanita de navegador: actualiza la app." };
      if (r.st === "timeout")
        return { toast: "La ventanita se cerró sola a los 10 minutos: vuelve a tocar «Leer en ventanita» para seguir donde ibas." };
      if (r.st === "done" || r.st === "closed")
        return { toast: "Ventanita cerrada. Toca «Leer en ventanita» si quieres seguir con otro capítulo." };
      return { toast: "La ventanita no se pudo abrir: inténtalo de nuevo en un rato." };
    }
    if (name === "alRetry") {
      // v0.4.4 — reintentar la carga de AniList sin cambiar de pantalla.
      try {
        const r = await alBuscar("", 1, "TRENDING_DESC", false, false);
        if (!r.ok) return { toast: "El almacén del plugin está lleno: no pude cargar AniList." };
        return { state: r.resp.state };
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo conectar con AniList. Inténtalo de nuevo." };
      }
    }
    if (name === "openCatalog") {
      return await cargarCatalogo({ genre: "", type: "", status: "", order: "", demo: "" }, 1, true);
    }
    // v0.4.27 — «Ver más»: la tarjetita del riel abre su sección en
    // cuadrícula; v0.8.14 — cada visita abre su sección en la PÁGINA 1
    // (antes heredaba la última ventana en la que quedó).
    if (name === "verMas") {
      const key = String(ev.arg || "");
      const r = getJson("riel:" + key, null);
      if (!r) {
        return { toast: "Esa sección ya no está: vuelve al Inicio y toca «Ver más» otra vez." };
      }
      if (Array.isArray(r.items)) setJsonCache("riel:" + key, Object.assign({}, r, { start: 0, vpag: 1 }));
      return { route: { push: "riel", params: { key: key } } };
    }
    if (name === "rielMas") return await cargarRiel(String(ev.arg || ""));
    if (name === "alOpen") {
      try {
        const r = await alBuscar("", 1, "TRENDING_DESC", true, false);
        // v0.4.4 — si no se pudo guardar, no abrir la pantalla: se
        // quedaría "cargando" para siempre.
        if (!r.ok) return { toast: "El almacén del plugin está lleno: no pude abrir AniList." };
        return r.resp;
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo conectar con AniList. Inténtalo de nuevo." };
      }
    }
    if (name === "alSearch") {
      const q = String((ev.value && (ev.value.alQ || ev.value.q)) || "").trim();
      if (!q) return { toast: "Escribe un título." };
      const a = getJson("al", null) || {};
      try {
        const r = await alBuscar(q, 1, a.order || "TRENDING_DESC", false, false, a.genero || "");
        if (!r.ok) return { toast: "El almacén del plugin está lleno: no pude guardar la búsqueda." };
        return { state: r.resp.state, toast: r.n > 0
          ? r.n + (r.n === 1 ? " resultado en AniList" : " resultados en AniList")
          : "Sin resultados en AniList." };
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo conectar con AniList. Inténtalo de nuevo." };
      }
    }
    if (name === "alOrder") {

      const v = String(ev.value || "");
      const a = getJson("al", null) || {};

      try {
        const r = await alBuscar(a.q || "", 1, v, false, false, a.genero || "");
        if (!r.ok) return { toast: "El almacén del plugin está lleno: no pude guardar el orden." };
        return { state: r.resp.state, toast: "Orden cambiado." };
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo conectar con AniList. Inténtalo de nuevo." };
      }
    }
    // v0.4.61 — el género del catálogo de AniList: el mismo buscador,
    // ahora filtrado por el género oficial que elija la persona (con
    // el buscador vacío, un género convierte el catálogo en
    // explorador).
    if (name === "alGenero") {
      const v = String(ev.value || "");
      const a = getJson("al", null) || {};
      let etiq = "todos los géneros";
      for (let i = 0; i < AL_GENEROS.length; i++) {
        if (AL_GENEROS[i][0] === v && v) etiq = AL_GENEROS[i][1];
      }
      try {
        const r = await alBuscar(a.q || "", 1, a.order || "TRENDING_DESC", false, false, v);
        if (!r.ok) return { toast: "El almacén del plugin está lleno: no pude guardar el género." };
        return { state: r.resp.state, toast: "Género: " + etiq + "." };
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo conectar con AniList. Inténtalo de nuevo." };
      }
    }
    if (name === "alMore") {
      const a = getJson("al", null);
      if (!a || !Array.isArray(a.items) || !a.items.length) return null;
      if (a.info && a.info.has === false) return { toast: "No hay más resultados en AniList." };
      try {
        const r = await alBuscar(a.q || "", (a.page || 1) + 1, a.order || "TRENDING_DESC", false, true, a.genero || "");
        if (!r.ok) return { toast: "El almacén del plugin está lleno: no pude cargar más." };
        return { state: r.resp.state, toast: r.n > 0
          ? "+" + r.n + " series de AniList"
          : "No hay más resultados en AniList." };
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo conectar con AniList. Inténtalo de nuevo." };
      }
    }
    if (name === "alAbrir") {
      const a = getJson("al", null);
      const id = parseInt(String(ev.arg || ""), 10) || 0;
      const m = a && Array.isArray(a.items) ? a.items.filter((x) => x && x.id === id)[0] : null;
      if (!m) return null;
      return await alVincularFlujo(m);
    }
    if (name === "paraAbrir") {
      // v0.4.55 — la sugerencia de «Para ti» abre el mismo flujo de
      // vinculación de siempre: la serie se busca en su fuente con
      // todos sus nombres y la persona toca la correcta.
      const pPara = getJson("paraTi", null);
      const pid = parseInt(String(ev.arg || ""), 10) || 0;
      const mPara = pPara && Array.isArray(pPara.items)
        ? pPara.items.filter((x) => x && x.id === pid)[0] : null;
      if (!mPara) return { toast: "Esa sugerencia ya no está: toca «Descubrir» para armar la lista de nuevo." };
      return await alVincularFlujo(mPara);
    }
    if (name === "vinFuente") {
      const v = getJson("vin", null) || {};
      v.fuente = fuentePorId(String(ev.value || "")).id;
      if (!setJsonCache("vin", v)) return { toast: "El almacén del plugin está lleno: no pude guardar la fuente." };
      return { state: { vinTk: Date.now() } };
    }
    if (name === "vinBuscar") {
      const v = getJson("vin", null);
      if (!v || typeof v !== "object" || !v.al) return { toast: "La vinculación expiró: vuelve a tocar la serie en AniList." };
      const q = String((ev.value && (ev.value.vinQ || ev.value.q)) || "").trim();
      if (!q) return { toast: "Escribe el título tal como aparece en la fuente." };
      const f = fuentePorId(String(v.fuente || fuenteActiva().id));
      let results = [];
      let errorFuente = null;
      // v0.8.12 — LA MISMA VARA QUE EL FLUJO AUTOMÁTICO: la búsqueda
      // manual usaba buscarEnFuente (la LIMPIA, sin +18), mientras la
      // automática usa buscarVincular (con +18): un manhwa +18 jamás
      // aparecía al buscarlo a mano en la pantalla de vincular. Ahora
      // las dos buscan igual.
      try { results = await buscarVincular(f, q); }
      catch (e) { errorFuente = (e && e.userMessage) || ("No se pudo buscar en " + f.nombre + "."); }
      // v0.8.12 — RESPALDO MANGADEX: si la fuente elegida no la tiene
      // (o ni respondió), MangaDex (el catálogo más ancho, +18
      // incluidos) se prueba solo una vez con el mismo título y sus
      // resultados llegan etiquetados «En MangaDex»: la persona no
      // tiene que cambiar la fuente a mano para probar la más completa.
      let extra = [];
      if (!results.length && f.id !== "mangadex") {
        try {
          const md = await buscarVincular(fuentePorId("mangadex"), q);
          for (let i = 0; i < md.length && i < 12; i++) {
            md[i].fuente = "mangadex";
            extra.push(md[i]);
          }
        } catch (e) { /* MangaDex no respondió: sigue sin resultados */ }
      }
      // v0.4.65 — la tarjeta dice su fuente también en la búsqueda
      // manual de la pantalla de vincular.
      for (let i = 0; i < results.length; i++) results[i].fuente = f.id;
      results = results.concat(extra);
      v.q = q;
      v.res = results.slice(0, 30);
      v.fuente = f.id;
      if (!setJsonCache("vin", v)) return { toast: "El almacén del plugin está lleno: no pude guardar los resultados." };
      if (!results.length && errorFuente) return { toast: errorFuente };
      return { state: { vinTk: Date.now() },
        toast: results.length
          ? (extra.length
              ? (errorFuente
                  ? f.nombre + " no respondió: te traje " + results.length + " de MangaDex — toca la serie que lees."
                  : results.length + " resultados: los de " + f.nombre + " no salieron, así que te traje también MangaDex — toca la serie que lees.")
              : results.length + " resultados en " + f.nombre + ": toca la serie que lees para vincularla.")
          : "Sin resultados en " + f.nombre + (f.id === "mangadex" ? ": prueba con otro título." : " (probé también MangaDex): prueba con otro título.") };

    }
    if (name === "vinPick") {
      const v = getJson("vin", null);
      if (!v || typeof v !== "object" || !v.al) return { toast: "La vinculación expiró: vuelve a tocar la serie en AniList." };
      const res = Array.isArray(v.res) ? v.res : [];
      // v0.4.24 — arreglo de un fallo viejo: «parseInt("0") || -1»
      // convertía el índice 0 en -1 y la PRIMERA tarjeta de resultados
      // nunca vinculaba. Ahora el índice se lee sin truco.
      const vinIdx = parseInt(String(ev.arg || ""), 10);
      const it = isNaN(vinIdx) ? null : res[vinIdx];
      if (!it || !it.url) return { toast: "Esa serie ya no está en la lista: busca de nuevo." };
      setJson("alId:" + it.url, { al: v.al, mal: v.mal || 0 });
      alAprender(it.title, v.al, v.mal || 0);
      v.linked = it.url;
      v.linkedTitle = it.title || "";
      setJsonCache("vin", v);
      return { state: { vinTk: Date.now() },
        toast: "✓ «" + String(it.title || "").slice(0, 40) + "» vinculada con «" + String(v.titulo || "").slice(0, 40)
          + "»: cada capítulo que leas se registrará en AniList" + (v.mal ? " y MAL" : "") + "." };
    }
    if (name === "vinAbrirMD") {
      // v0.4.24 — abre la serie de MangaDex verificada por id de
      // AniList: el vínculo queda hecho ahí mismo, porque el id no
      // miente — no es un parecido de títulos.
      const v = getJson("vin", null);
      if (!v || typeof v !== "object" || !v.al || !(v.mdSegura && v.mdSegura.url)) {
        return { toast: "La vinculación expiró: vuelve a tocar la serie en AniList." };
      }
      setJson("alId:" + v.mdSegura.url, { al: v.al, mal: v.mal || 0 });
      alAprender(v.mdSegura.title, v.al, v.mal || 0);
      v.linked = v.mdSegura.url;
      v.linkedTitle = v.mdSegura.title || "";
      setJsonCache("vin", v);
      try {
        const r = await cargarSerie(v.mdSegura.url, true);
        return { state: (r && r.state) || null, route: (r && r.route) || null,
          toast: (r && r.toast) || ("✓ Vinculada por id exacto de MangaDex: «"
            + String(v.mdSegura.title || "").slice(0, 40) + "».") };
      } catch (e) {
        return { toast: "✓ Vinculada por id exacto de MangaDex, pero la serie no cargó: tócala de nuevo."
          + ((e && e.userMessage) ? " " + e.userMessage : "") };
      }
    }
    if (name === "fuentePronto") {
      return { toast: String(ev.arg || "Esa fuente") + " está bloqueada por su protección anti-bots: no se puede leer desde Kino." };
    }
    if (name === "fuenteActual") {
      return { toast: "Ya estás viendo " + fuenteActiva().nombre + "." };
    }
    // v0.4.34 — el selector de la barra: abre la lista de fuentes y
    // elegir una la activa, vuelve al Inicio y lo recarga con el
    // contenido de la nueva fuente (mismo efecto que el riel viejo,
    // con el regreso a casa encima).
    if (name === "fuentesOpen") {
      return { route: { push: "fuentes" } };
    }
    if (name === "fuenteElegir") {
      const f2 = fuentePorId(String(ev.arg || ""));
      if (f2.id === fuenteActiva().id && !modo18On()) return { toast: "Ya estás viendo " + f2.nombre + "." };
      // v0.4.105 — elegir una fuente normal TAMBIÉN sale del modo 18+
      // (la portada vuelve a la fuente elegida, como pidió el diseño).
      const salia18 = modo18On();
      setJson("modo18", 0);
      setJson("fuente", f2.id);
      return { state: { detail: null, reader: null, results: null, resultsQ: null },
        route: { pop: true },
        toast: (salia18 ? "Saliendo del modo 18+. " : "") + "Cambiando a " + f2.nombre + "…" };
    }
    if (name === "cambiarFuente") {
      const f2 = fuentePorId(String(ev.arg || ""));
      if (f2.id === fuenteActiva().id && !modo18On()) return { toast: "Ya estás viendo " + f2.nombre + "." };
      setJson("modo18", 0);
      setJson("fuente", f2.id);
      return { state: { detail: null, reader: null, results: null, resultsQ: null },
        toast: "Cambiando a " + f2.nombre + "…" };
    }
    // v0.4.105 — los eventos del selector «18+»: abrir su lista,
    // elegir una fuente adulta (activa el modo y recarga el Inicio),
    // la activa avisada y la salida limpia al modo normal.
    if (name === "fuente18Open") return { route: { push: "fuentes18" } };
    if (name === "fuente18Actual") {
      return { toast: "Ya estás viendo " + fuente18Activa().nombre + " (18+)." };
    }
    if (name === "fuente18Elegir") {
      const f18n = fuente18PorId(String(ev.arg || ""));

      if (modo18On() && fuente18Activa().id === f18n.id) {
        return { toast: "Ya estás viendo " + f18n.nombre + " (18+)." };
      }
      setJson("fuente18", f18n.id);
      setJson("modo18", 1);
      return { state: { detail: null, reader: null, results: null, resultsQ: null },
        route: { pop: true },
        toast: "Modo 18+ en " + f18n.nombre + "…" };
    }
    if (name === "fuente18Salir") {
      setJson("modo18", 0);
      return { state: { detail: null, reader: null, results: null, resultsQ: null },
        route: { pop: true },
        toast: "Volviendo a " + fuenteActiva().nombre + "…" };
    }
    if (name === "catGenre" || name === "catType" || name === "catStatus" || name === "catOrder" || name === "catDemo" || name === "catIdioma") {
      const c = getJson("cat", {}) || {};
      // v0.4.112 — f e idi viajan con los filtros: el catálogo 18+
      // mantiene su fuente y su idioma al cambiar cualquier desplegable.
      const nuevo = { genre: c.genre || "", type: c.type || "", status: c.status || "", order: c.order || "", demo: c.demo || "",
        f: c.f || "", idi: c.idi || "" };
      const v = String(ev.value || "");
      if (name === "catGenre") nuevo.genre = v;
      else if (name === "catType") nuevo.type = v;
      else if (name === "catStatus") nuevo.status = v;
      else if (name === "catDemo") nuevo.demo = v;
      else if (name === "catIdioma") nuevo.idi = v;
      else nuevo.order = v;
      return await cargarCatalogo(nuevo, 1, false);
    }
    if (name === "cat18Open") {
      // v0.4.112 — la tarjeta «Catálogo completo» 18+ abre la pantalla
      // del catálogo con la fuente 18+ elegida.
      const fid = String((ev && ev.arg) || "");
      if (!esFuente18(fid)) return { toast: "Esa fuente 18+ no está disponible." };
      return await cargarCatalogo({ f: fid, genre: "", type: "", status: "", order: "", demo: "", idi: "" }, 1, true);
    }
    if (name === "generoChip") {
      // v0.4.79 — los chips de género del Inicio: el motor del catálogo
      // de siempre (cargarCatalogo) con el género tocado; «Todos» abre
      // el catálogo entero. La respuesta manda el push a la pantalla
      // del catálogo (conRuta), donde el desplegable queda Relendo la
      // elección del chip.
      const v = String(ev.value || "");
      return await cargarCatalogo({ genre: v, type: "", status: "", order: "", demo: "" }, 1, true);
    }
    if (name === "catMore") return await catalogoSiguiente();
    if (name === "catPrev" || name === "catNext") {
      // v0.8.16 — paginación del catálogo por PÁGINAS DEL SITIO
      // (CAT_POR_PAG por página): «Anterior»/«Siguiente» por lo ya
      // cargado mueven la página sin red (instantáneo); al acabarse lo
      // cargado, «Siguiente» pide la siguiente página del sitio y salta
      // a la tanda nueva (nada de repetir las de arriba).
      const c = getJson("cat", null);
      if (!c || !Array.isArray(c.items) || !c.items.length) return null;
      const vpag = Math.max(1, parseInt(c.vpag, 10) || 0 ||
        Math.floor(Math.max(0, parseInt(c.start, 10) || 0) / CAT_POR_PAG) + 1);
      if (name === "catPrev") {
        if (vpag <= 1) return null;
        const ns = (vpag - 2) * CAT_POR_PAG;
        setJsonCache("cat", Object.assign({}, c, { vpag: vpag - 1, start: ns }));
        return { state: { catTk: Date.now() } };
      }
      if (vpag * CAT_POR_PAG < c.items.length) {
        const ns = vpag * CAT_POR_PAG;
        setJsonCache("cat", Object.assign({}, c, { vpag: vpag + 1, start: ns }));
        return { state: { catTk: Date.now() } };
      }
      return await catalogoSiguiente();
    }
    if (name === "rielPrev" || name === "rielNext") {
      // v0.8.16 — paginación de la pantalla «Ver más» por PÁGINAS DEL
      // SITIO (las «marcas» del riel): «Anterior» y «Siguiente» por lo
      // ya cargado mueven la página sin red (instantáneo); al
      // llegarse al final de lo cargado, «Siguiente» pide la siguiente
      // página del sitio y salta a la tanda nueva (cargarRiel decide y
      // avisa si la fuente ya no tiene más).
      const rkey = String(ev.arg || "");
      const r = getJson("riel:" + rkey, null);
      if (!r || !Array.isArray(r.items) || !r.items.length) return null;
      let marcas = Array.isArray(r.marcas) && r.marcas.length ? r.marcas.filter(function (m) {
        return typeof m === "number" && m >= 0;
      }) : [];
      if (!marcas.length || !r.mas) {
        marcas = [];
        for (let i = 0; i < r.items.length; i += RIEL_TOPE) marcas.push(i);
        if (!marcas.length) marcas = [0];
      }
      const vpag = Math.min(Math.max(1, parseInt(r.vpag, 10) || 0 ||
        Math.floor(Math.max(0, parseInt(r.start, 10) || 0) / RIEL_TOPE) + 1), marcas.length);
      if (name === "rielPrev") {
        if (vpag <= 1) return null;
        const ns = Math.max(0, marcas[vpag - 2]);
        setJsonCache("riel:" + rkey, Object.assign({}, r, { vpag: vpag - 1, start: ns }));
        return { state: { rielTk: Date.now() } };
      }
      if (vpag < marcas.length) {
        const ns = marcas[vpag];
        setJsonCache("riel:" + rkey, Object.assign({}, r, { vpag: vpag + 1, start: ns }));
        return { state: { rielTk: Date.now() } };
      }
      return await cargarRiel(rkey);
    }
    // v0.5.0 — SALAS DE LECTURA (capability "room"). open y join SOLO
    // aquí (toque de la persona); send/inbox desde pantalla o tick.
    if (name === "salasOpen") return { route: { push: "salas" } };
    if (name === "salaAbrirChat") {
      if (!salasSoportadas()) return { toast: "Tu Kino no tiene salas." };
      let est = null;
      try { est = await kino.room.state(); } catch (e) { est = null; }
      const hosteada = est && est.hosted;
      const unida = est && Array.isArray(est.joined) && est.joined.length ? est.joined[0] : null;
      if (!hosteada && !unida) return { toast: "La sala ya no está activa." };
      return { state: { sala: { role: hosteada ? "host" : "guest",
          code: hosteada ? hosteada.code : (unida && unida.code) || "",
          words: hosteada ? hosteada.words : (unida && unida.words) || "" },
        msj: [], seq: 0, chatTxt: "" }, route: { push: "sala" } };
    }
    if (name === "salaCrear") {
      if (!salasSoportadas()) return { toast: "Tu Kino todavía no tiene salas." };
      try {
        const r = await kino.room.open({ ttlMin: 120, name: salasNombreGuardado() });
        return { state: { sala: { role: "host", code: r.code, words: r.words, exp: r.expiresAtMs },
          msj: [{ sys: true, tx: "Sala creada. Comparte el código " + String(r.code)
            + " y las palabras: " + String(r.words) }], seq: 0, chatTxt: "" },
          route: { push: "sala" } };
      } catch (e) {
        return { toast: "No se pudo abrir: " + String((e && (e.userMessage || e.code)) || e).slice(0, 80) };
      }
    }
    if (name === "salaUnirse") {
      if (!salasSoportadas()) return { toast: "Tu Kino todavía no tiene salas." };
      const code = String((ev.value && ev.value.jCode) || "").trim();
      const words = String((ev.value && ev.value.jWords) || "").trim();
      const nom = String((ev.value && ev.value.jName) || "").trim().slice(0, 24) || "Lector";
      if (!code || !words) return { toast: "Escribe el código y las palabras." };
      try {
        const r = await kino.room.join({ code: code, words: words, name: nom });
        setJson("salasNombre", nom);
        return { state: { sala: { role: "guest", code: code, words: words,
            memberId: r.memberId, exp: r.expiresAtMs },
          msj: [{ sys: true, tx: "Entraste a la sala." }], seq: 0, chatTxt: "" },
          route: { push: "sala" } };
      } catch (e) {
        return { toast: "No se pudo entrar: " + String((e && (e.userMessage || e.code)) || e).slice(0, 80) };
      }
    }
    if (name === "salaTxt") {
      return { state: { chatTxt: String((ev.value && ev.value.chatTxt) || "").slice(0, 300) } };
    }
    if (name === "salaEnviar") {
      const tx = String((ev.value && ev.value.chatTxt) || state.chatTxt || "").trim().slice(0, 300);
      if (!tx) return {};
      if (!salasSoportadas()) return { toast: "Tu Kino no tiene salas." };
      try {
        const sala = state.sala || {};
        await kino.room.send({ t: "msg", de: salasNombreGuardado(), tx: tx },
          sala.role === "guest" ? { to: "all" } : undefined);
        const msj = (state.msj || []).slice();
        msj.push({ de: salasNombreGuardado(), tx: tx, mia: true });
        while (msj.length > 80) msj.shift();
        return { state: { msj: msj, chatTxt: "" } };
      } catch (e) {
        return { toast: "No salió el mensaje (" + String((e && e.code) || "error") + ")." };
      }
    }
    if (name === "salaTick") {
      if (!salasSoportadas()) return {};
      try {
        const r = await kino.room.inbox({ since: state.seq || 0, limit: 50 });
        const evs = (r && r.events) || [];
        const msj = (state.msj || []).slice();
        let seq = state.seq || 0;
        for (let i = 0; i < evs.length; i++) {
          const e2 = evs[i];
          if (typeof e2.seq === "number" && e2.seq > seq) seq = e2.seq;
          if (e2.kind === "msg") {
            const p = e2.payload || {};
            msj.push({ de: String(p.de || e2.name || "?").slice(0, 24), tx: String(p.tx || "").slice(0, 300) });
          } else if (e2.kind === "join") msj.push({ sys: true, tx: String(e2.name || "Alguien") + " se unió." });
          else if (e2.kind === "leave") msj.push({ sys: true, tx: String(e2.name || "Alguien") + " salió." });
          else if (e2.kind === "closed") msj.push({ sys: true, tx: "La sala se cerró." });
        }
        if (evs.length) {
          while (msj.length > 80) msj.shift();
          return { state: { msj: msj, seq: seq } };
        }
        return { state: { seq: seq } };
      } catch (e) {
        const c2 = e && e.code;
        if (c2 === "room_closed" || c2 === "permission_denied") return { toast: "La sala se cerró." };
        return {}; // room_unreachable u otro: el próximo tick reintenta
      }
    }
    if (name === "salaSalir") {
      try { if (salasSoportadas()) await kino.room.close({}); } catch (e) { /* ya estaba */ }
      return { route: { pop: true }, toast: "Saliste de la sala." };
    }
    if (name === "popBack") return { route: { pop: true } };
    if (name === "salirLector") {
      // v0.4.79 — se sale del capítulo SIN devolver las barras: desde
      // esta versión toda la pantalla de MangaTrack vive en pantalla
      // completa, y bajarlas aquí apagaría el Inicio que vuelve a
      // verse. El Atrás del teléfono sigue cerrando la pantalla entera
      // (docs).
      return { route: { pop: true } };
    }
    if (name === "openSeries") {
      const url = String(ev.arg || "");
      if (!fuenteDeUrl(url)) return null;
      return await cargarSerie(url, true);
    }
    if (name === "capsPrev" || name === "capsNext") {
      // Ventanas de capítulos en series largas: la lista completa vive en
      // el almacén; estos botones muestran la ventana anterior (más
      // recientes) o la siguiente (más antiguos).
      const d = state.detail;
      if (!d || !Array.isArray(d.chapters)) return null;
      const full = getJson("caps:" + d.url, null);
      if (!Array.isArray(full) || !full.length) return { toast: "No hay más capítulos de esta serie." };
      const cs = d.capStart || 0;
      let start = 0;

      if (name === "capsPrev") {
        if (cs <= 0) return null;
        start = Math.max(0, cs - VENTANA_CAPS);
      } else {
        start = cs + d.chapters.length;
        if (start >= full.length) return null;
      }
      const caps = full.slice(start, start + VENTANA_CAPS);
      log("capítulos " + (start + 1) + "–" + (start + caps.length) + " de " + full.length);
      return { state: { detail: { url: d.url, meta: d.meta, chapters: caps, capStart: start, capsTotal: full.length } } };
    }
    if (name === "read" || name === "nextChap" || name === "prevChap" || name === "jumpChap" || name === "seguirLeyendo") {
      const d = state.detail;
      if (!d || !Array.isArray(d.chapters) || !d.chapters.length) return null;
      if (name === "seguirLeyendo") {
        // Capítulo por índice ABSOLUTO (botón "Continuar"): si está en
        // otra ventana, se carga su ventana y se abre directo al lector.
        let abs = parseInt(String(ev.arg || ""), 10);
        if (!(abs >= 0)) return null;
        // v0.4.2 — guarda anti-desfase: MangaOni listaba sus capítulos
        // al revés y un índice guardado antes de esta versión puede
        // apuntar a otro capítulo; si no cuadra, manda el número que
        // guardó el historial.
        const hInfo2 = hist()[d.url];
        const hNum = hInfo2 && hInfo2.num;
        if (hNum !== undefined && hNum !== null && String(((d.chapters || [])[abs] || {}).num) !== String(hNum)) {
          const enVentana = (d.chapters || []).findIndex((c) => String(c.num) === String(hNum));
          if (enVentana >= 0) abs = (d.capStart || 0) + enVentana;
          else {
            const fullG = getJson("caps:" + d.url, null);
            const enFull = Array.isArray(fullG) ? fullG.findIndex((c) => String(c.num) === String(hNum)) : -1;
            if (enFull >= 0) abs = enFull;
          }
        }
        const cs = d.capStart || 0;
        let d2 = d;
        if (abs < cs || abs >= cs + d.chapters.length) {
          const full = getJson("caps:" + d.url, null);
          if (!Array.isArray(full) || !full.length || abs >= full.length) {
            return { toast: "No se encontró ese capítulo guardado." };
          }
          let start = Math.floor(abs / VENTANA_CAPS) * VENTANA_CAPS;
          if (start >= full.length) start = Math.max(0, full.length - VENTANA_CAPS);
          d2 = { url: d.url, meta: d.meta, chapters: full.slice(start, start + VENTANA_CAPS), capStart: start, capsTotal: full.length };
        }
        const r = await abrirCapitulo(d2, abs - (d2.capStart || 0), true, true);
        if (!r) return { toast: "No se pudieron leer las páginas de este capítulo." };
        if (d2 !== d) r.state.detail = d2;
        return r;
      }
      let idx;
      if (name === "read") {
        idx = parseInt(String(ev.arg || "0"), 10) || 0;
      } else if (name === "jumpChap") {
        idx = parseInt(String(ev.value || ""), 10);
        if (!(idx >= 0) || idx >= d.chapters.length) return null;
      } else {
        idx = ((state.reader && state.reader.idx) || 0) + (name === "nextChap" ? 1 : -1);
      }
      if (idx < 0 || idx >= d.chapters.length) return null;
      const r2 = await abrirCapitulo(d, idx, name === "read");
      if (!r2) return { toast: "No se pudieron leer las páginas de este capítulo." };
      return r2;
    }
    if (name === "modoLector") {
      // Cambia entre la tira vertical de siempre y el modo páginas del
      // Kino nuevo (una página a la vez, con la barra de progreso de
      // Kino y zoom en cada página).
      const nuevo = modoLectorPref() === "paginas" ? "tira" : "paginas";
      setJson("modoLector", nuevo);
      const r = state.reader;
      if (!r || !Array.isArray(r.images) || !r.images.length) {
        return { toast: nuevo === "paginas" ? "Modo páginas" : "Modo tira" };
      }
      if (nuevo === "paginas" && (r.images.length < 2 || r.images.length > 250)) {
        return { toast: "Este capítulo no entra en el modo páginas (2 a 250 páginas): se queda en tira." };
      }
      const resp = { state: { reader: { images: r.images, idx: r.idx, tk: Date.now(),
          pend: r.pend || 0, fallos: r.fallos || 0, mal: r.mal } },
        toast: nuevo === "paginas" ? "Leyendo por páginas" : "Leyendo en tira" };
      if (nuevo === "paginas") {
        const d = state.detail;
        const ch = d && Array.isArray(d.chapters) ? d.chapters[r.idx || 0] : null;
        let at = ch ? pgLeer(ch.url) : 0;
        at = parseInt(at, 10);
        if (!(at >= 0) || at >= r.images.length) at = 0;
        resp.ui = [{ fullscreen: true }, { set: { key: "pgs", value: at } }];
      } else {
        // v0.4.23 — al volver a la tira, se retoma por la página que
        // guardó el modo páginas (la misma vara del «Continuar»).
        const d = state.detail;
        const ch = d && Array.isArray(d.chapters) ? d.chapters[r.idx || 0] : null;
        let at = ch ? pgLeer(ch.url) : 0;
        at = parseInt(at, 10);
        if (!(at >= 0) || at >= r.images.length) at = 0;
        if (at > 0) resp.state.reader.desde = at;
      }
      return resp;
    }
    if (name === "pgChanged") {
      // El pages del Kino nuevo avisa en qué página se quedó: se
      // guarda por capítulo para retomar la próxima vez.
      const r = state.reader;
      const d = state.detail;
      if (!r || !d || !Array.isArray(d.chapters)) return null;
      const ch = d.chapters[r.idx || 0];
      if (!ch) return null;
      const pg = parseInt(String(ev.value), 10);
      if (pg >= 0) pgGuardar(ch.url, pg);
      // v0.4.30 — capítulo con muro: la tanda alrededor de la página
      // que se está viendo se convierte SOLA (con reintento de las
      // negadas de antes, si la persona vuelve a ellas).
      return await muroAutoLote(state, Math.max(0, pg - 2), MURO_PAG_BATCH + 4);
    }
    if (name === "tiraScrolled") {
      // v0.4.23 — la tira avisa cada vez que la persona se detiene
      // (valor de 0 a 1): se guarda la fracción por capítulo para que
      // «Continuar» reabra por donde se quedó. La escritura es barata
      // (Kino ya espera 0,3 s tras dejar de desplazar).
      const r = state.reader;
      const d = state.detail;
      if (!r || !d || !Array.isArray(d.chapters)) return null;
      const ch = d.chapters[r.idx || 0];
      if (!ch) return null;
      const f = Number(ev.value);
      if (isFinite(f) && f >= 0) tiraGuardar(ch.url, f);
      // v0.4.30 — cerca del final de lo dibujado, la tanda siguiente
      // del capítulo con muro se convierte sola.
      if (isFinite(f) && f >= 0.7) {
        const hacia = Math.min(r.images.length - 1, Math.round(f * r.images.length));
        return await muroAutoLote(state, hacia, MURO_PAG_BATCH + 2);
      }
      return null;
    }
    if (name === "muroCarga") {
      // v0.4.30 — «Bajar más páginas»: la siguiente tanda pendiente
      // del capítulo con muro; si solo quedan las que el muro negó,
      // se reintentan una vez más (a veces cede) y se dice honesto.
      // v0.4.31 — las demasiado grandes van aparte (reader.grande):
      // el botón busca primero lo que SÍ puede llegar, y en el
      // reintento manual a mano las vuelve a probar también (tras
      // una actualización de Kino su tope podría crecer).
      const r = state.reader;
      if (!r || !Array.isArray(r.images) || !r.images.length) return null;
      const d = state.detail;
      const fSer = d ? fuenteDeUrl(d.url) : null;
      const pref = fSer && fSer.id === "mangasin" ? "MS" : (fSer && fSer.id === "mangaball" ? "MB" : (fSer && fSer.id === "manhwaweb" ? "MW" : null));
      if (!pref) return null;
      const mal = Array.isArray(r.mal) ? r.mal : [];
      const grandes = Array.isArray(r.grande) ? r.grande : [];
      let desde = -1;
      let reintento = false;
      for (let i = 0; i < r.images.length; i++) {
        if (!pgdDe(r.images[i].url) && mal.indexOf(i) < 0 && grandes.indexOf(i) < 0) { desde = i; break; }
      }
      if (desde < 0) {
        reintento = true;
        for (let i = 0; i < r.images.length; i++) {
          if (!pgdDe(r.images[i].url)) { desde = i; break; }
        }
        if (desde < 0) return { toast: "Ya están bajadas todas las páginas posibles." };
      }
      const st = await muroConvierte(r.images, desde, 12, pref, reintento ? null : muroSetDe(grandes));
      if (!st.conv && !st.neg && !st.grande.length) return { toast: "No se pudo bajar ninguna página ahora: prueba en un rato o usa «Leer en ventanita»." };
      const tt = (st.nuevas ? st.nuevas + " páginas más dibujadas" : "Ninguna página nueva");
      return { state: { reader: { images: r.images, idx: r.idx, tk: r.tk,
          pend: 0, fallos: r.fallos || 0, mal: muroJuntaMal(mal, st.negIdx),
          grande: muroJuntaMal(grandes, st.grande) } },
        toast: tt + (st.neg ? " · " + st.neg + " negadas por el muro" : "")
          + (st.grande.length ? " · " + st.grande.length + " demasiado grandes para el pintor (ventanita)" : "") };
    }
    if (name === "tiraReinicia") {
      // El botoncito «◀ Volver a la página 1» de la tira retomada: se
      // vuelve a dibujar el capítulo completo desde arriba.
      const r = state.reader;
      if (!r) return null;
      return { state: { reader: { images: r.images, idx: r.idx, tk: r.tk,
          pend: r.pend || 0, fallos: r.fallos || 0, mal: r.mal, desde: 0 } },
        toast: "Capítulo desde la página 1", toastEn: "Chapter from page 1" };
    }
    if (name === "search") {
      const q = String((ev.value && ev.value.q) || "").trim();
      if (!q) return { toast: "Escribe un título." };
      const r = await buscarQ(q, String((ev.value && ev.value.sec) || ""));
      // v0.8.9 — la búsqueda se hizo de verdad: al historial (un
      // error de red habría saltado antes de llegar aquí).
      busqGuardar(q);
      return r;
    }
    // v0.8.9 — el toque en una búsqueda reciente o una sugerencia del
    // buscador: se repite tal cual, en la sección de siempre.
    if (name === "searchHist") {
      const q = String(ev.arg || "").trim().slice(0, 80);
      if (!q) return { toast: "Escribe un título." };
      const r = await buscarQ(q, "");
      busqGuardar(q);
      return r;
    }
    // v0.8.10 — LA PÁGINA DE LA BÚSQUEDA: «‹ Anterior / Siguiente ›».
    // La GUARDA: si la página siguiente vino vacía (la lista se acabó
    // justo en el límite), no se pisa lo que ya se veía: se apaga
    // «Siguiente» y el toast lo dice con honestidad.
    if (name === "searchPag") {
      const q = String(state.resultsQ || "").trim();
      const sec = String(state.resultsSec === "adultos" ? "adultos" : "");
      if (!q) return { toast: "Busca un título primero." };
      const nuevaPag = Math.max(1, parseInt(String(ev.arg || ""), 10) || 1);
      try {
        const r = await buscarQ(q, sec, nuevaPag);
        const res = (r && r.state && Array.isArray(r.state.results)) ? r.state.results : [];
        if (!res.length) {
          return { state: { resultsMas: false },
            toast: "No hay más resultados para «" + q.slice(0, 40) + "»." };
        }
        return r;
      } catch (e) {
        return { toast: (e && e.userMessage) || "No se pudo cargar esa página. Inténtalo de nuevo." };
      }
    }
    if (name === "busqLimpiar") {
      setJson("busqHist", { lista: [] });
      return { state: { results: null, resultsQ: null, resultsSec: null, resultsPage: null, resultsMas: false, searchTk: Date.now() },
        toast: "Historial de búsquedas borrado." };
    }
    if (name === "dimsTick") {
      const r = state.reader;
      if (!r || !Array.isArray(r.images) || !r.images.length || !(r.pend > 0)) return null;
      const imgs = r.images.map((im) => ({ url: im.url, w: im.w || 0, h: im.h || 0 }));
      const antes = imgs.filter((im) => im.w > 0 && im.h > 0).length;
      await medirImagenes(imgs, 11000);
      const despues = imgs.filter((im) => im.w > 0 && im.h > 0).length;
      let pend = imgs.filter((im) => !(im.w > 0 && im.h > 0)).length;
      const fallos = despues > antes ? 0 : (r.fallos || 0) + 1;
      if (fallos >= 3) pend = 0;
      log("dimsTick: " + pend + " pendientes, fallos " + fallos);
      return { state: { reader: { images: imgs, idx: r.idx, tk: r.tk, pend: pend, fallos: fallos, desde: r.desde || 0 } } };
    }
    if (name === "fav") {
      const d = state.detail;
      if (!d) return null;
      const f = favs();
      const i = f.findIndex((x) => x.url === d.url);
      let added = false;
      if (i >= 0) f.splice(i, 1);
      else {
        f.unshift({ url: d.url, title: (d.meta && d.meta.title) || "",
          poster: (d.meta && d.meta.poster) || "" });
        added = true;
      }
      if (f.length > 100) f.length = 100;
      setJson("favs", f);
      syncPushFavs();
      // v0.4.49 — con la nube propia activada, todo cambio de
      // favoritos sube el respaldo (la lista completa).
      try { if (tgActiva()) await tgSubir(); }
      catch (e) { log("sync subir: " + ((e && e.message) || e)); }
      return { state: { favTk: Date.now() },
        toast: added ? "Añadido a favoritos" : "Quitado de favoritos" };
    }
    // v0.4.55 — «Para ti»: arma (o reusa) las sugerencias y abre la
    // pantalla Descubrir; «Buscar de nuevo» las recalcula hoy mismo.
    if (name === "descubreAbrir") {
      try {
        // v0.8.11 — 13 s, NO 40: Kino mata el screenEvent a los 20 s
        // y con 40 la carrera perdía SIEMPRE (el «tumbó el plugin» del
        // 30-dic). A los 13 s se abre con la última tanda buena y el
        // armado lento queda en el Registro para la próxima.
        const r = await Promise.race([
          paraTiComputar(false),
          mtEspera(13000).then(function () { throw kino.error("timeout", "AniList no respondió a tiempo."); })
        ]);
        return { state: { paraTk: Date.now() }, route: { push: "descubre" },
          toast: r.motivo === "sin-vinculos"
            ? "Mientras vinculas series en AniList: esto es lo de moda. Las sugerencias tuyas llegan solas."
            : (r.items.length
              ? "Para ti: " + r.items.length + " sugerencias. Toca una para buscarla en tu fuente."
              : "No pude armar sugerencias ahora: prueba «Buscar de nuevo».") };
      } catch (e) {
        // v0.8.10 — LA PANTALLA SIEMPRE ABRE: si el armado falló (red,
        // AniList caído, lo que sea) se enseña la última tanda buena
        // del pozo propio, girada para que no repita. Antes esto
        // dejaba a la persona fuera con solo un toast.
        log("para ti armado falló: " + ((e && (e.code || e.userMessage || e.message)) || e));
        const cacheP = getJson("paraTi", null);
        let itemsP = [];
        if (cacheP && Array.isArray(cacheP.items) && cacheP.items.length) {
          itemsP = paraTiRotar(cacheP) || cacheP.items.slice(0, 12);
          setJson("paraTi", cacheP);
        }
        if (itemsP.length) {
          return { state: { paraTk: Date.now() }, route: { push: "descubre" },
            toast: "AniList no respondió: te enseño las sugerencias de la última vez." };
        }
        return { route: { push: "descubre" },
          toast: (e && e.userMessage) ||
            "No pude armar sugerencias ahora: toca «Buscar de nuevo» dentro." };
      }
    }
    if (name === "descubreRefrescar") {
      // v0.8.11 — el mismo presupuesto de 13 s que descubreAbrir: este
      // botón TAMBIÉN corre en un screenEvent de 20 s y antes podía
      // pasarse (sin carrera propia) y tumbar el plugin.
      try {
        const r = await Promise.race([
          paraTiComputar(true),
          mtEspera(13000).then(function () { throw kino.error("timeout", "AniList no respondió a tiempo."); })
        ]);
        return { state: { paraTk: Date.now() },
          toast: r.motivo === "sin-vinculos"
            ? "Sin series vinculadas no hay gusto que leer: mientras, lo de moda."
            : "✓ " + r.items.length + " sugerencias." };
      } catch (e) {
        log("para ti refrescar falló: " + ((e && (e.code || e.userMessage || e.message)) || e));
        return { state: { paraTk: Date.now() },
          toast: (e && e.userMessage) || "AniList tardó demasiado: te dejo las sugerencias de antes. Inténtalo en un rato." };
      }
    }
    // v0.4.58 — Mi AniList: la cuenta de la persona dentro del plugin.
    if (name === "miAniSeccion") {
      const dato = getJson("miAniList", null);
      const nombre = String(getJson("miAniUser", "") || "").trim();
      if (dato && dato.listas && dato.nombre === nombre) {
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" } };
      }
      if (!nombre) return { route: { push: "mianilist" } };
      try {
        await miAniComputar(false);
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" } };
      } catch (e) {
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" },
          toast: (e && e.userMessage) ||
            "No pude leer tu lista de AniList: se abre igual para que revises el nombre." };
      }
    }
    // v0.4.61 — «Cargar más» de una sección de Mi AniList: el tope de
    // ESA sección sube 60 y la lista se vuelve a traer (pública, sin
    // login) para rellenar el tramo pedido.
    if (name === "miAniMore") {
      const st = String((ev && ev.arg) || "");
      let valido = false;
      for (let i = 0; i < MIANI_ESTADOS.length; i++) if (MIANI_ESTADOS[i][0] === st) valido = true;
      if (!valido) return null;
      const dato = getJson("miAniList", null);
      if (!dato || !dato.listas) {
        return { toast: "Primero trae tu lista: entra a Mi AniList desde la sección AniList." };
      }
      const visibles = (dato.listas[st] || []).length;
      const total = (dato.totales && dato.totales[st]) || visibles;
      const nuevos = Math.min(total, visibles + 60);
      const topes = getJson("miAniTopes", null) || {};
      topes[st] = nuevos;
      if (!setJson("miAniTopes", topes)) {
        return { toast: "El almacén del plugin está lleno: no pude guardar el tope." };
      }
      try {
        await miAniComputar(true);
        return { state: { miAniTk: Date.now() },
          toast: "✓ " + nuevos + " de " + total + " en esta sección." };
      } catch (e) {
        return { toast: (e && e.userMessage) || "No pude ampliar esta sección. Inténtalo de nuevo." };
      }
    }
    if (name === "miAniUser") {
      const nombre = String((ev.value && ev.value.alUser) || "").trim().slice(0, 64);
      if (!nombre) {
        return { toast: "Escribe tu nombre de usuario de AniList — el de la dirección de tu perfil." };
      }
      setJson("miAniUser", nombre);
      try {
        await miAniComputar(true);
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" },
          toast: "✓ Traída la lista de " + nombre + "." };
      } catch (e) {
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" },
          toast: (e && e.userMessage) ||
            "No pude leer esa lista: revisa el nombre e inténtalo de nuevo." };
      }
    }
    if (name === "miAniDeAnitrack") {
      let r = null;
      try { r = await kino.plugins.call("anitrack", "whoami", {}); }
      catch (e) {
        return { toast: "No pude preguntarle a AniTrack (¿lo tienes activado?). Escribe tu nombre abajo." };
      }
      const nombre = String((r && r.anilist) || "").trim().slice(0, 64);
      if (!nombre) {
        return { toast: "AniTrack no tiene sesión de AniList todavía: inicia sesión ahí o escribe tu nombre abajo." };
      }
      setJson("miAniUser", nombre);
      try {
        await miAniComputar(true);
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" },
          toast: "✓ Tomado de AniTrack: " + nombre + "." };
      } catch (e) {
        return { state: { miAniTk: Date.now() }, route: { push: "mianilist" },
          toast: (e && e.userMessage) ||
            ("Tengo tu nombre (" + nombre + ") pero no pude leer la lista: reintenta arriba.") };
      }
    }
    if (name === "miAniRefrescar") {
      try {
        const dato = await miAniComputar(true);
        let extra = "";
        if (getJson("miAniSync", false)) {
          const s = miAniSyncColecciones(dato);
          if (s.ok) {
            try { if (tgActiva()) await tgSubir(); }
            catch (e) { log("sync subir cols: " + ((e && e.message) || e)); }
            extra = " Colecciones al día.";
          }
        }
        return { state: { miAniTk: Date.now(), colTk: Date.now() },
          toast: "✓ Tu lista de AniList está al día." + extra };
      } catch (e) {
        return { toast: (e && e.userMessage) ||
          "No pude actualizar tu lista de AniList. Inténtalo de nuevo." };
      }
    }
    if (name === "miAniSync") {
      const dato = getJson("miAniList", null);
      if (!dato || !dato.listas) {
        return { toast: "Primero trae tu lista: entra a Mi AniList desde la sección AniList." };
      }
      setJson("miAniSync", true);
      const s = miAniSyncColecciones(dato);
      if (!s.ok) return { toast: "El almacén del plugin está lleno: no pude actualizar las colecciones." };
      try { if (tgActiva()) await tgSubir(); }
      catch (e) { log("sync subir cols: " + ((e && e.message) || e)); }
      return { state: { miAniTk: Date.now(), colTk: Date.now() },
        toast: "✓ Colecciones vivas: " + s.vinculadas + " series vinculadas." +
          (s.sin ? " " + s.sin + " sin vincular quedan en Mi AniList hasta que las toques."
                 : " Nada pendiente.") };
    }
    if (name === "miAniAbrir") {
      const dato = getJson("miAniList", null);
      const id = Number(ev.arg) || 0;
      let it = null;
      if (dato && dato.listas) {
        for (const st in dato.listas) {
          const arr = dato.listas[st] || [];
          for (let k = 0; k < arr.length; k++) {
            if (Number(arr[k].id) === id) { it = arr[k]; break; }
          }
          if (it) break;
        }
      }
      if (!it) return { toast: "No encontré esa serie en tu lista: actualiza Mi AniList." };
      const rev = miAniAlRev();
      const url = miAniUrl(it, rev);
      if (url && fuenteDeUrl(url)) return await cargarSerie(url, true);
      return await alVincularFlujo(it);
    }
    // v0.4.66 — «Vincular las que pueda»: el lote de Mi AniList. En
    // tandas de hasta 8 series (o 20 segundos) recorre las que no
    // tienen ✓ y busca su identidad cierta con el rastreador: id de
    // AniList en MangaDex o título exacto en las fuentes. Las que no
    // se hallan descansan un día (no se reintentan en cada toque) y
    // el aviso dice cómo fue. Toca de nuevo para seguir con el resto.
    if (name === "miAniLote") {
      const datoL = getJson("miAniList", null);
      if (!datoL || !datoL.listas) {
        return { toast: "Primero trae tu lista: entra a Mi AniList desde la sección AniList." };
      }
      const revL = miAniAlRev();
      const fall = getJson("miAniFall", null) || {};
      const ahoraL = Date.now();
      const pend = [];
      const vistos = {};
      for (const st in datoL.listas) {
        const arr = datoL.listas[st] || [];
        for (let k = 0; k < arr.length; k++) {
          const it = arr[k];
          if (!it || !it.id || vistos[it.id]) continue;
          vistos[it.id] = 1;
          if (miAniUrl(it, revL)) continue;
          if (fall["" + it.id] && ahoraL - fall["" + it.id] < 86400000) continue;
          pend.push(it);
          if (pend.length >= 8) break;
        }
        if (pend.length >= 8) break;
      }
      if (!pend.length) {
        const nF = Object.keys(fall).length;
        return { toast: "No hay series pendientes de vincular" +
          (nF ? " (" + nF + " que no se hallaron descansan un día)." : ".") };
      }
      let ok = 0, fallaron = 0, hechas = 0;
      const t0 = Date.now();
      for (let i = 0; i < pend.length && Date.now() - t0 < 20000; i++) {
        hechas++;
        try {
          const uL = await alVincularAuto(pend[i]);
          if (uL) { ok++; delete fall["" + pend[i].id]; }
          else { fallaron++; fall["" + pend[i].id] = Date.now(); }
        } catch (e) {
          fallaron++; fall["" + pend[i].id] = Date.now();
          log("lote vincular: " + ((e && e.message) || e));
        }
      }
      if (!setJson("miAniFall", fall)) log("lote: fallos sin guardar (almacén lleno)");
      const corte = hechas < pend.length;
      return { state: { miAniTk: Date.now() },
        toast: "✓ Vinculadas " + ok + " de " + hechas + " probadas." +
          (fallaron ? " " + fallaron + " sin hallar: descansan un día." : "") +
          (corte ? " Se quedó a medias por tiempo: toca otra vez."
                 : (pend.length >= 8 ? " Hay más pendientes: toca otra vez." : " Quedó al día.")) };
    }
    // v0.4.66 — un relacionado del riel del detalle abre el mismo
    // flujo de vinculación de siempre: se busca en las fuentes y la
    // persona toca la correcta (el id de AniList sirve también para
    // la verificación por id de MangaDex).
    if (name === "relAbrir") {
      const idR = Number(ev.arg) || 0;
      if (!idR) return { toast: "Ese relacionado ya no está: abre la serie de nuevo." };
      let m = null;
      const urlsR = [String((state.detail && state.detail.url) || "")];
      try {
        const ksR = kino.storage.keys() || [];
        for (let i = 0; i < ksR.length && !m; i++) {
          const kR = String(ksR[i] || "");
          if (kR.indexOf("rel:") === 0 && urlsR.indexOf(kR.slice(4)) < 0) urlsR.push(kR.slice(4));
          if (kR.indexOf("autor:") === 0 && urlsR.indexOf(kR.slice(6)) < 0) urlsR.push(kR.slice(6));
        }
      } catch (e) { /* sin llaves: solo la serie actual */ }
      for (let i = 0; i < urlsR.length && !m; i++) {
        if (!urlsR[i]) continue;
        const cR = getJson("rel:" + urlsR[i], null);
        const cA = getJson("autor:" + urlsR[i], null);
        const its = ((cR && cR.items) || []).concat((cA && cA.items) || []);
        for (let k = 0; k < its.length; k++) {
          if (Number(its[k].id) === idR) { m = its[k]; break; }
        }
      }
      if (!m) return { toast: "Ese relacionado ya no está: abre la serie de nuevo." };
      return await alVincularFlujo(m);
    }
    if (name === "retry") return { state: { _r: Date.now() } };
    if (name === "iaAbrir") {
      // v0.8.10 — el toque CARGA y ABRE: antes solo devolvía route y la
      // pantalla dependía de la rama open de la ruta, que en el teléfono
      // de la persona no corría y la dejaba en «Pidiendo…» para siempre.
      // Ahora la respuesta y el route van JUNTOS (la rama open queda de
      // respaldo por si algo entra directo a la ruta).
      log("ia: toque recibido, cargando aquí");
      let ria1 = null;
      try {
        ria1 = await Promise.race([iaCargar(state, false), mtEspera(13000)]);
      } catch (eIa1) {
        log("ia: fallo toque " + ((eIa1 && (eIa1.code || eIa1.message)) || eIa1));
        ria1 = { state: { iaLista: null, iaDe: "", iaError: iaErrorTxt(eIa1) } };
      }
      if (!ria1) {
        log("ia: toque sin respuesta en 20s");
        ria1 = { state: { iaLista: null, iaDe: "",
          iaError: "SusejingIA tardó demasiado en responder. Pega una llave (Mistral, Groq u OpenRouter) en Ajustes ▸ SusejingIA, o reintenta en un rato." } };
      }
      return Object.assign({ route: { push: "ia" } }, ria1);
    }

    if (name === "iaRecargar") {
      let ria1 = null;
      try {
        ria1 = await Promise.race([
          iaCargar(state, true),
          mtEspera(13000)
        ]);
      } catch (eIa1) { ria1 = null; }
      if (!ria1) ria1 = { state: { iaLista: state.iaLista || null, iaError: "SusejingIA tardó demasiado en responder. Inténtalo otra vez en un momento." } };
      return ria1;
    }
    if (name === "iaIr") {
      const tIa = String(ev.arg || "").trim();
      if (!tIa) return { toast: "Recomendación sin título." };
      const ria = await buscarQ(tIa, "");
      return Object.assign({ route: { push: "search" } }, ria);
    }
    return null;
  } catch (e) {
    log("error en evento " + name + ": " + ((e && e.message) || e));
    // v0.4.9 — un 403 de LectorXd al tocar una serie es el filtro de
    // Cloudflare cerrándole la puerta a ESTA conexión (la portada carga
    // porque la sirve la caché del propio filtro). La llave la tiene la
    // persona: una ventanita para pasar la revisión una vez y reintentar
    // la serie ya con su galleta de acceso. Solo tras su toque (este
    // evento lo es), una ventana por toque, solo LectorXd.
    const msg403 = String((e && e.message) || "");
    if (name === "openSeries" && e && e.code === "network" &&
        (/^HTTP 403/.test(msg403) || msg403 === "conexión cortada")) {
      const url403 = String(ev.arg || "");
      const f403 = fuenteDeUrl(url403);
      if (f403 && (f403.id === "lectorxd" || f403.id === "mangasin")) {
        const paso = await pasarRevision(f403, url403);
        if (paso) {
          try {
            const r2 = await cargarSerie(url403, true);
            if (r2 && r2.state && !r2.toast) r2.toast = "✓ Revisión superada: " + f403.nombre + " desbloqueado.";
            return r2;
          } catch (e2) {
            log("serie tras revisión: " + ((e2 && e2.message) || e2));
            const um2 = (e2 && e2.userMessage) || "";
            return { toast: um2 || "La revisión pasó pero la serie no cargó: vuelve a tocarla." };
          }
        }
      }
    }
    // v0.4.18 — el 403 del catálogo de Mangas.in YA NO abre ventanita
    // aquí: msCatalog hace su propia ventana de rescate (manual, con
    // la página bloqueada de verdad y lectura de su HTML). Abrir dos
    // ventanas seguidas sería martillar a la persona.
    // Si el fallo traía un mensaje para la persona (bloqueo +18, HTTP,
    // conexión rechazada), ese mensaje gana al genérico: antes se
    // perdía aquí y la persona solo veía "Algo falló".
    const um = (e && e.userMessage) || "";
    if (um) return { toast: um };
    return { toast: "Algo falló (" + ((e && e.code) || "error") + ")." };
  }
}

// ---------------------------------------------------------------- v0.4.4
// ------------------------------------------- colecciones (v0.4.21)
// La pantalla del corazón: las listas con nombre de la persona, cada
// una con su cuenta, y el formulario para estrenar una. Tocar una
// abre su sección; el botoncito de borrar solo borra la LISTA (las
// series quedan donde estén: favoritos, historial, la fuente).
function coleccionesTree() {
  const cs = cols();
  const mf = favs();
  // v0.4.22 — los favoritos retirados del Inicio viven aquí: primera
  // tarjeta fija, con su cuenta y un toque abre la lista de siempre.
  const favEntry = mf.length ? { type: "Card", key: "favEntry", flush: true,
    onTap: { event: "favsOpen" },
    children: [{ type: "Row", padding: 16, gap: 12, children: [
      { type: "Icon", name: "star", color: "muted" },
      { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
        { type: "Text", text: "Mis favoritos (" + mf.length + ")",
          textEn: "My favourites (" + mf.length + ")", style: "h4" },
        { type: "Text", text: "Tus mangas marcados con la estrella",
          textEn: "Your manga marked with the star", style: "caption", color: "muted" },
      ] },
    ] }] } : null;
  const nombres = Object.keys(cs).sort(function (a, b) { return (cs[b].ts || 0) - (cs[a].ts || 0); });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barCols", title: "Mis colecciones", titleEn: "My collections",
      leading: { type: "IconButton", key: "backFromCols", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "colsBody", children: [{ type: "Column", children: [
      { type: "Form", key: "colNueva", onSubmitted: "colNueva", gap: 8, padding: 16, children: [
        { type: "TextField", key: "colNom",
          labelText: "Nueva colección", labelTextEn: "New collection",
          hintText: "P. ej. Mangas de terror", hintEn: "e.g. Horror manga",
          required: true },
        { type: "ElevatedButton", icon: "add",
          labelText: "Crear colección", labelTextEn: "Create collection", submit: true },
      ] },
      favEntry,
      nombres.length
        ? { type: "Column", gap: 8, padding: 16, children: nombres.map(function (n) {
            const items = cs[n].items || {};
            const cuantos = Object.keys(items).length;
            return { type: "Card", key: "colCard-" + serieKey("", n), flush: true,
              onTap: { event: "colAbrir", arg: n },
              children: [{ type: "Row", padding: 16, gap: 12, children: [
                { type: "Icon", name: "list", color: "muted" },
                { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
                  { type: "Text", text: n, textEn: n, style: "h4" },
                  { type: "Text", text: cuantos + (cuantos === 1 ? " manga" : " mangas"),
                    textEn: cuantos + (cuantos === 1 ? " manga" : " mangas"),
                    style: "caption", color: "muted" },
                ] },
                { type: "IconButton", key: "colDel-" + serieKey("", n), icon: "delete",
                  labelText: "Borrar colección", labelTextEn: "Delete collection",
                  onPressed: { event: "colDel", arg: n } },
              ] }] };
          }) }
        : { type: "Column", padding: 16, gap: 8, crossAxisAlignment: "center", children: [
            { type: "emptyState", icon: "heart", title: "Sin colecciones todavía.", titleEn: "No collections yet." },
            { type: "Text",
              text: "Crea una con nombre («Mis mangas de terror», «Los que releo»…) y añádeles series desde su página con «Añadir a colección». El corazón del Inicio siempre te trae aquí.",
              textEn: "Create one with a name and add series from their page with «Add to collection». The home heart always brings you here.",
              style: "caption", color: "muted" },
          ] },
    ].filter(Boolean) }] },
  };
}

// Una colección abierta: su nombre arriba y sus series en cuadrícula
// (las mismas tarjetas de los favoritos: portada + título + fuente).
function coleccionTree(nombre) {
  const cs = cols();
  const c = cs[nombre];
  const items = c && c.items
    ? Object.keys(c.items).map(function (k) { return c.items[k]; })
      .sort(function (a, b) { return (b.ts || 0) - (a.ts || 0); })
    : [];
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barCol", title: nombre, titleEn: nombre,
      leading: { type: "IconButton", key: "backFromCol", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "colBody", children: [{ type: "Column", children: [
      { type: "Text", text: items.length + (items.length === 1 ? " manga en «" : " mangas en «") + nombre + "»",
        textEn: items.length + (items.length === 1 ? " manga in «" : " mangas in «") + nombre + "»",
        style: "caption", color: "muted", padding: 16 },
      items.length
        ? { type: "ListView", key: "gridCol", columns: { compact: 3, medium: 4, expanded: 6 },
            items: items.map(function (it) { return favCard(it); }) }

        : { type: "Column", padding: 16, gap: 8, crossAxisAlignment: "center", children: [
            { type: "emptyState", icon: "list", title: "Esta colección está vacía.", titleEn: "This collection is empty." },
            { type: "Text",
              text: "Abre una serie y toca «Añadir a colección» para meterla en «" + nombre + "».",
              textEn: "Open a series and tap «Add to collection» to put it in «" + nombre + "».",
              style: "caption", color: "muted" },
          ] },
    ] }] },
  };
}

// Elegir colección para una serie (desde su página): tocar una la mete
// o la saca si ya estaba; el formulario estrena una nueva con la serie

// dentro. La serie pendiente llega en el estado (colPend).
function colElegirTree(state) {
  const pend = (state && state.colPend) || null;
  const cs = cols();
  const nombres = Object.keys(cs).sort(function (a, b) { return (cs[b].ts || 0) - (cs[a].ts || 0); });
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barColE",
      title: "«" + String((pend && pend.title) || "Serie").slice(0, 30) + "»",
      titleEn: "«" + String((pend && pend.title) || "Series").slice(0, 30) + "»",
      leading: { type: "IconButton", key: "backFromColE", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "colEBody", children: [{ type: "Column", children: [
      pend
        ? { type: "Text", text: "¿A cuál colección?", textEn: "Which collection?",
            style: "h3", padding: 16 }
        : { type: "Column", padding: 16, gap: 8, crossAxisAlignment: "center", children: [
            { type: "Text", text: "La serie pendiente se perdió (pasó un rato): vuelve a la serie y toca «Añadir a colección».",
              textEn: "The pending series was lost (time passed): go back to the series and tap «Add to collection».",
              style: "caption", color: "muted" },
          ] },
      { type: "Form", key: "colNuevaD", onSubmitted: "colNuevaDesde", gap: 8, padding: 16, children: [
        { type: "TextField", key: "colNom2",
          labelText: "Colección nueva", labelTextEn: "New collection",
          hintText: "P. ej. Mangas de terror", hintEn: "e.g. Horror manga",
          required: true },
        { type: "ElevatedButton", icon: "add",
          labelText: "Crear y añadir aquí", labelTextEn: "Create and add here", submit: true },
      ] },
      nombres.length
        ? { type: "Column", gap: 8, padding: 16, children: nombres.map(function (n) {
            const dentro = pend ? colEn(n, pend.url) : false;
            return { type: "Card", key: "colE-" + serieKey("", n), flush: true,
              onTap: { event: "colAddA", arg: n },
              children: [{ type: "Row", padding: 16, gap: 12, children: [
                { type: "Icon", name: dentro ? "check" : "heart", color: "muted" },
                { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
                  { type: "Text", text: n, textEn: n, style: "h4" },
                  { type: "Text",
                    text: dentro ? "Ya está dentro: tocar la quita" : "Tocar la añade",
                    textEn: dentro ? "Already inside: tapping removes it" : "Tap to add it",
                    style: "caption", color: "muted" },
                ] },
              ] }] };
          }) }
        : null,
    ].filter(Boolean) }] },
  };
}

// Mis favoritos: cuadrícula con el nombre de la fuente debajo (antes
// eran una tira horizontal apretada) y pantalla completa para verlos
// todos cuando son más de 12.
function favCard(it) {
  const titulo = String(it.title || "");
  const fSer = fuenteDeUrl(it.url);
  // v0.9.5 «LA VITRINA» — la Estantería («Mis favoritos») y las
  // colecciones abiertas visten el mismo mat de galería que los
  // rieles: fondo primaryContainer y la portada corrida 4 hacia
  // adentro (la persona lo pidió: el marco verde en todas partes).
  const img = { type: "Image", url: it.poster || "", aspect: "2:3", fit: "cover", focus: "top", alt: titulo, altEn: titulo,
      fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
        children: [{ type: "Icon", name: "list", color: "muted" }] } };
  img.margin = { x: 4, top: 4 };
  return {
    type: "Card", key: serieKey("f-", it.url), flush: true, borderRadius: "large",
    background: "primaryContainer",
    onTap: { event: "openSeries", arg: it.url },
    children: [img]
      .concat([textoTitulo(titulo)])
      .concat([{ type: "Text", text: (fSer && fSer.nombre) || "",
        textEn: (fSer && fSer.nombre) || "", style: "caption", maxLines: 1, color: "muted", padding: 8 }]),
  };
}

// ------------------------- v0.4.119 «LA CASA EN CUATRO PESTAÑAS»
// La barra de abajo (modelo AniJing) necesita el cuerpo de cada pestaña.
// Todas viven en la MISMA pantalla del home (route "home") y cambian con
// state.mtTab vía el evento "mtTab": así el estado viaja intacto y las
// rutas de siempre (detalle, lector, catálogo…) siguen empujándose igual.

// ESTANTERÍA: TODO lo del corazón vive aquí desde la 0.4.120 (el FAB
// del Inicio se retiró): primero los favoritos de la estrella y debajo
// la sección completa de colecciones (crear, listar, borrar, abrir).
function estanteriaBody() {
  const mf = favs();
  const cs = cols();
  const nombres = Object.keys(cs).sort(function (a, b) { return (cs[b].ts || 0) - (cs[a].ts || 0); });
  const seccionCols = [
    seccionHeader("Mis colecciones", "My collections", nombres.length),
    { type: "Form", key: "colNueva", onSubmitted: "colNueva", gap: 8, padding: 16, children: [
      { type: "TextField", key: "colNom",
        labelText: "Nueva colección", labelTextEn: "New collection",
        hintText: "P. ej. Mangas de terror", hintEn: "e.g. Horror manga",
        required: true },
      { type: "ElevatedButton", icon: "add",
        labelText: "Crear colección", labelTextEn: "Create collection", submit: true },
    ] },
  ];
  if (nombres.length) {
    seccionCols.push({ type: "Column", gap: 8, padding: 16, children: nombres.map(function (n) {
      const items = cs[n].items || {};
      const cuantos = Object.keys(items).length;
      return { type: "Card", key: "colCard-" + serieKey("", n), flush: true,
        onTap: { event: "colAbrir", arg: n },
        children: [{ type: "Row", padding: 16, gap: 12, children: [
          { type: "Icon", name: "list", color: "muted" },
          { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
            { type: "Text", text: n, textEn: n, style: "h4" },
            { type: "Text", text: cuantos + (cuantos === 1 ? " manga" : " mangas"),
              textEn: cuantos + (cuantos === 1 ? " manga" : " mangas"),
              style: "caption", color: "muted" },
          ] },
          { type: "IconButton", key: "colDel-" + serieKey("", n), icon: "delete",
            labelText: "Borrar colección", labelTextEn: "Delete collection",
            onPressed: { event: "colDel", arg: n } },
        ] }] };
    }) });
  } else {
    seccionCols.push({ type: "Text",
      text: "Sin colecciones todavía: crea una con nombre («Mis mangas de terror», «Los que releo»…) y añádeles series desde su página con «Añadir a colección».",
      textEn: "No collections yet: create one with a name and add series from their page with «Add to collection».",
      style: "caption", color: "muted", padding: 16 });
  }
  return { type: "SingleChildScrollView", key: "estBody", children: [{ type: "Column", children: [
    seccionHeader("Mis favoritos", "My favourites", mf.length),
    mf.length
      ? { type: "ListView", key: "gridFavsEst", columns: { compact: 3, medium: 4, expanded: 6 },
          padding: 16,
          items: mf.map(function (it) { return favCard(it); }) }
      : { type: "Column", children: [
          { type: "emptyState", icon: "bookmark", title: "Tu estantería está vacía.",
            titleEn: "Your shelf is empty." },
          { type: "Text", text: "Abre una serie y toca la estrella para guardarla aquí.",
            textEn: "Open a series and tap the star to save it here.",
            style: "caption", color: "muted", padding: 16 },
        ] },
  ].concat(seccionCols) }] };
}

// RANKINGS: los mangas del momento según AniList (la misma casa de
// «Para ti» y de la búsqueda en AniList). Los datos viajan en el estado
// (rankDatos); la carga la dispara el evento "mtTab" al entrar a la
// pestaña, y "rankMas" / "rankOrden" / "rankReintentar" la siguen.
const RANK_TOPE = 240;

function rankCard(m, pos) {
  const titulo = alTitulo(m);
  const notaTxt = (m.nota === null || m.nota === undefined) ? "-" : (m.nota / 10).toFixed(1);
  // v0.9.5 «LA VITRINA» — el mat de galería también en la cuadrícula
  // de Rankings (el mismo aire del resto de la casa).
  const img = { type: "Image", url: m.cover, aspect: "2:3", fit: "cover", focus: "top", alt: titulo, altEn: titulo,
    fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
      children: [{ type: "Icon", name: "list", color: "muted" }] } };
  img.margin = { x: 4, top: 4 };
  return { type: "Card", key: "rk-" + m.id, flush: true, background: "primaryContainer",
    onTap: { event: "rankAbrir", arg: String(m.id) },
    children: [
      img,
      textoTitulo(titulo),
      { type: "Text", text: "#" + pos + " · ★ " + notaTxt,
        textEn: "#" + pos + " · ★ " + notaTxt, style: "caption", maxLines: 1, color: "muted", padding: 8 },
    ] };
}

// v0.4.122 «EL PODIO» — el modelo de la referencia: los 3 primeros con
// sus medallas en fila (2º, 1º, 3º) y del 4º en adelante filas
// numeradas con portada chica. El «♥ guardados» de la referencia aquí
// es honesto: los favoritos REALES de la serie en AniList (millones de
// lectores), porque MangaTrack no tiene datos de comunidad propios.
function rankGuardadosTxt(n) {
  if (!n) return "";
  let t = "";
  if (n >= 1000000) t = (n / 1000000).toFixed(1).replace(/\.0$/, "") + " M";
  else if (n >= 1000) t = (n / 1000).toFixed(1).replace(/\.0$/, "") + " mil";
  else t = String(n);
  return " · ♥ " + t;
}

function rankLineaDatos(m) {
  const notaTxt = (m.nota === null || m.nota === undefined) ? "-" : (m.nota / 10).toFixed(1);
  return "★ " + notaTxt + rankGuardadosTxt(m.favoritos);
}

function rankPodio(m, pos) {
  const titulo = alTitulo(m);
  const medalla = pos === 1 ? "🥇 " : (pos === 2 ? "🥈 " : "🥉 ");
  // v0.9.5 «LA VITRINA» — el podio también viste el mat de la casa.
  const imgPodio = { type: "Image", url: m.cover, aspect: "2:3", fit: "cover", focus: "top", alt: titulo, altEn: titulo,
    fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
      children: [{ type: "Icon", name: "list", color: "muted" }] } };
  imgPodio.margin = { x: 4, top: 4 };
  return { type: "Card", key: "rkd-" + m.id, flex: 1, flush: true, background: "primaryContainer",
    onTap: { event: "rankAbrir", arg: String(m.id) },
    children: [
      imgPodio,
      textoTitulo(titulo),
      { type: "Text", text: medalla + rankLineaDatos(m),
        textEn: medalla + rankLineaDatos(m), style: "caption", maxLines: 1, color: "muted", padding: 8 },
    ] };
}

function rankFila(m, pos) {
  const titulo = alTitulo(m);
  return { type: "Card", key: "rkr-" + m.id, flush: true,
    onTap: { event: "rankAbrir", arg: String(m.id) },
    children: [{ type: "Row", padding: 12, gap: 12, crossAxisAlignment: "center", children: [
      { type: "Text", text: String(pos), textEn: String(pos), style: "h4", color: "muted" },
      { type: "Image", url: m.cover, aspect: "2:3", width: 64, fit: "cover", focus: "top", alt: titulo, altEn: titulo,
        fallback: { type: "Column", crossAxisAlignment: "center",
          children: [{ type: "Icon", name: "list", color: "muted" }] } },
      { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
        { type: "Text", text: titulo, textEn: titulo, style: "h4", maxLines: 2 },
        { type: "Text", text: rankLineaDatos(m), textEn: rankLineaDatos(m),
          style: "caption", maxLines: 1, color: "muted" },
      ] },
      { type: "Icon", name: "arrow_forward", color: "muted" },
    ] }] };
}

function rankingsBody(state) {
  const hijos = [
    // v0.8.0 — el encabezado de la pestaña al estilo de video, con el
    // conteo de lo que trajo AniList (cuando ya llegó).
    seccionHeader(state.rankQ ? "Resultados de AniList" : "Rankings de AniList",
      state.rankQ ? "AniList results" : "AniList rankings",
      Array.isArray(state.rankDatos) ? state.rankDatos.length : 0),
    { type: "Text", text: state.rankQ
      ? "Resultados de AniList para «" + state.rankQ + "». Toca uno para buscarlo en tu fuente y abrirlo."
      : "Los mangas del momento, según AniList. Toca uno para buscarlo en tu fuente y abrirlo.",
      textEn: state.rankQ
      ? "AniList results for «" + state.rankQ + "». Tap one to search it in your source and open it."
      : "The manga of the moment, by AniList. Tap one to search it in your source and open it.",
      style: "caption", color: "muted", padding: 16 },
    // v0.4.121 — el buscador y el filtro de género de la sección AniList,
    // ahora también aquí (el pedido del teléfono).
    { type: "Form", key: "rankForm", onSubmitted: "rankSearch", gap: 8, padding: 16, children: [
      { type: "TextField", key: "rankQ", kind: "search", value: state.rankQ || "",
        labelText: "Título en AniList", labelTextEn: "AniList title",
        hintText: "P. ej. one piece", hintEn: "e.g. one piece" },
      { type: "ElevatedButton", icon: "search", labelText: "Buscar", labelTextEn: "Search", submit: true },
    ] },
    { type: "Row", gap: 8, padding: 16, children: [
      catDrop("Género", "rankGenero", AL_GENEROS, state.rankGenero || "", "rankGenero"),
      catDrop("Ordenar", "rankOrden", AL_ORDEN, state.rankOrden || "POPULARITY_DESC", "rankOrden"),
    ] },
  ];
  if (state.rankError) {
    hijos.push({ type: "emptyState", icon: "warning", title: "Rankings no disponibles",
      titleEn: "Rankings unavailable",
      text: "AniList no respondió (aviso " + String(state.rankError) + "). Revisa tu conexión y vuelve a probar.",
      textEn: "AniList did not answer (code " + String(state.rankError) + "). Check your connection and try again." });
    hijos.push({ type: "ElevatedButton", key: "rankRetry", icon: "refresh",
      labelText: "Reintentar", labelTextEn: "Retry", onPressed: "rankReintentar" });
  } else if (!Array.isArray(state.rankDatos)) {
    hijos.push({ type: "Skeleton", shape: "block", height: 160 });
    hijos.push({ type: "Skeleton", shape: "block", height: 160 });
  } else if (!state.rankDatos.length) {
    hijos.push({ type: "emptyState", icon: "star", title: "Sin datos ahora mismo",
      titleEn: "No data right now",
      text: "AniList no trajo la lista. Vuelve a probar en un rato.",
      textEn: "AniList returned nothing. Try again later." });
  } else {
    // v0.4.122 — el podio (2º, 1º, 3º) con los tres primeros y, del
    // cuarto en adelante, la lista numerada con portada chica.
    const datos = state.rankDatos;
    if (datos.length >= 3) {
      hijos.push({ type: "Row", key: "podioRank", gap: 8, padding: 16, crossAxisAlignment: "end", children: [
        rankPodio(datos[1], 2), rankPodio(datos[0], 1), rankPodio(datos[2], 3),
      ] });
      hijos.push({ type: "Column", key: "rankResto", gap: 8, padding: 16,
        children: datos.slice(3).map(function (m, i) { return rankFila(m, i + 4); }) });
    } else {
      hijos.push({ type: "Column", key: "rankResto", gap: 8, padding: 16,
        children: datos.map(function (m, i) { return rankFila(m, i + 1); }) });
    }
    if (state.rankHas && datos.length < RANK_TOPE) {
      hijos.push({ type: "ElevatedButton", key: "rankMore", icon: "expand_more",
        labelText: "Cargar más", labelTextEn: "Load more", onPressed: "rankMas" });
    }
  }
  return { type: "SingleChildScrollView", key: "rankBody", children: [{ type: "Column", children: hijos }] };
}

// La carga de rankings: una página de AniList (con búsqueda y género
// desde la 0.4.121), unida a lo que ya había (sin repetidos), guardada
// en el estado. Si la PRIMERA página falla, el aviso viaja en
// rankError; si falla una siguiente, el aviso es un toast y lo que ya
// había se queda.
async function rankCargar(state, orden, pagina, previos, q, genero) {
  try {
    const j = await alJson(q || "", pagina, orden || "POPULARITY_DESC", genero || "");
    const nuevos = alItemsDe(j);
    const vistos = {};
    const items = (previos || []).concat(nuevos)
      .filter(function (x) { return x && !vistos[x.id] && (vistos[x.id] = 1); })
      .slice(0, RANK_TOPE);
    const has = !!(j && j.data && j.data.Page && j.data.Page.pageInfo && j.data.Page.pageInfo.hasNextPage);
    return { state: Object.assign({}, state, { mtTab: "rankings",
      rankDatos: items, rankOrden: orden || "POPULARITY_DESC", rankPag: pagina,
      rankQ: q || "", rankGenero: genero || "",
      rankHas: has, rankError: false }) };
  } catch (e) {
    if (pagina > 1 && Array.isArray(previos) && previos.length) {
      return { state: Object.assign({}, state, { mtTab: "rankings", rankHas: false }),
        toast: "No llegó la página " + pagina + " (" + ((e && e.code) || "error") + ")." };
    }
    return { state: Object.assign({}, state, { mtTab: "rankings",
      rankError: (e && e.code) || "network", rankDatos: null }) };
  }
}

// MI ESPACIO: el perfil. Cuentas de un vistazo (favoritos, colecciones,
// capítulos leídos, reseñas) y las puertas a todo lo de la casa.
function yoStat(icono, n, etiqueta, etiquetaEn) {
  return { type: "Card", variant: "outlined", flex: 1,
    children: [{ type: "Column", gap: 4, padding: 12, crossAxisAlignment: "center", children: [
      { type: "Icon", name: icono, color: "muted" },
      { type: "Text", text: String(n), textEn: String(n), style: "h3" },
      { type: "Text", text: etiqueta, textEn: etiquetaEn, style: "caption", color: "muted", maxLines: 1 },
    ] }] };
}

function yoPuerta(key, icono, titulo, tituloEn, sub, subEn, evento) {
  return { type: "Card", key: key, flush: true, onTap: { event: evento },
    children: [{ type: "Row", padding: 16, gap: 12, children: [
      { type: "Icon", name: icono, color: "muted" },
      { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
        { type: "Text", text: titulo, textEn: tituloEn, style: "h4" },
        { type: "Text", text: sub, textEn: subEn, style: "caption", color: "muted" },
      ] },
      { type: "Icon", name: "arrow_forward", color: "muted" },
    ] }] };
}

function yoBody() {
  const nFavs = favs().length;
  const nCols = Object.keys(cols()).length;
  const nCaps = Object.keys(hist()).length;
  const nRes = Object.keys(resenas()).length;
  const tg = tgCfg();
  return { type: "SingleChildScrollView", key: "yoBody", children: [{ type: "Column", children: [
    { type: "Row", gap: 8, padding: 16, children: [
      yoStat("star", nFavs, "Favoritos", "Favourites"),
      yoStat("list", nCols, "Colecciones", "Collections"),
      yoStat("schedule", nCaps, "Capítulos", "Chapters"),
      yoStat("edit", nRes, "Reseñas", "Reviews"),
    ] },
    yoPuerta("yoCols", "list", "Mis colecciones", "My collections",
      "Tus listas con nombre y sus series", "Your named lists and their series", "colsOpen"),
    yoPuerta("yoSync", "sync", "Sincronizar", "Sync",
      tg && tg.on && tg.chatId > 0
        ? "Nube activa en tu chat de Telegram" + (tg.chatName ? " (" + tg.chatName + ")" : "")
        : "Respalda favoritos, reseñas, colecciones e historial en tu chat de Telegram",
      tg && tg.on && tg.chatId > 0
        ? "Cloud active on your Telegram chat" + (tg.chatName ? " (" + tg.chatName + ")" : "")
        : "Back up favourites, reviews, collections and history to your Telegram chat",
      "syncAbrir"),
    yoPuerta("yoAni", "heart", "Mi AniList", "My AniList",
      "Tu cuenta: leyendo, pendiente, completos… y colecciones vivas", "Your account: reading, planned, completed… and live collections", "miAniSeccion"),
    yoPuerta("yoIA", "magic", "Recomendaciones IA", "AI recommendations",
      "SusejingIA te sugiere mangas según tus favoritos",
      "SusejingIA suggests manga from your favourites", "iaAbrir"),
    yoPuerta("yoFuentes", "language", "Fuentes del Inicio", "Home sources",
      "Cambia la fuente de los rieles del Inicio", "Switch the source of the Home rails", "fuentesOpen"),
    yoPuerta("yoFuentes18", "lock", "Fuentes 18+", "18+ sources",
      modo18On() ? "Activadas: " + fuente18Activa().nombre : "Apagadas: actívalas aquí cuando quieras",
      modo18On() ? "On: " + fuente18Activa().nombre : "Off: turn them on here", "fuente18Open"),
    yoPuerta("yoSalas", "mood", "Salas de lectura", "Reading rooms",
      salasSoportadas() ? "Conversa con hasta 8 personas mientras leen" : "Tu Kino todavía no las tiene",
      salasSoportadas() ? "Chat with up to 8 people while you read" : "Your Kino does not have them yet",
      "salasOpen"),
    { type: "Text", text: "MangaTrack v" + VERSION + " · GPL-3.0 · hecho para Kino",
      textEn: "MangaTrack v" + VERSION + " · GPL-3.0 · built for Kino",
      style: "caption", color: "muted", padding: 16 },
  ] }] };
}

function favsTree() {
  const mf = favs();
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barFavs", title: "Mis favoritos (" + mf.length + ")",
      leading: { type: "IconButton", key: "backFromFavs", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "favsBody", children: [{ type: "Column", children: [
      // v0.4.49 — la nube propia al alcance: respaldo de esta lista.
      { type: "Card", key: "favsSync", flush: true,
        onTap: { event: "syncAbrir" },
        children: [{ type: "Row", padding: 16, gap: 12, children: [
          { type: "Icon", name: "sync", color: "muted" },
          { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
            { type: "Text", text: "Sincronizar", textEn: "Sync", style: "h4" },
            { type: "Text", text: "Respaldo en tu chat de Telegram: favoritos, reseñas, colecciones e historial sobreviven a las reinstalaciones",
              textEn: "Backed up to your Telegram chat: favourites, reviews, collections and history survive reinstalls",
              style: "caption", color: "muted" },
          ] }] }] },
      mf.length
        ? { type: "ListView", key: "gridFavsT", columns: { compact: 3, medium: 4, expanded: 6 },
            items: mf.map(function (it) { return favCard(it); }) }
        : { type: "Column", children: [
            { type: "emptyState", icon: "list", title: "Sin favoritos todavía.", titleEn: "No favourites yet." },
            { type: "Text", text: "Abre una serie y toca el corazón para guardarla aquí.",
              textEn: "Open a series and tap the heart to save it here.",
              style: "caption", color: "muted", padding: 16 },
          ] },
    ] }] },
  };
}

// ------------------------------------------------- v0.4.49 — mis reseñas
// La página de la reseña de la serie abierta: escribir, guardar y
// borrar lo que la persona opina de cada manga.
function resenaTree(state) {
  const d = (state && state.detail) || {};
  const url = d.url || "";
  const r = url ? resenaDe(url) : null;
  const titulo = (d.meta && d.meta.title) || "Serie";
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barRes", title: "Mi reseña", titleEn: "My review",
      leading: { type: "IconButton", key: "backFromRes", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "resBody", children: [{ type: "Column", children: [
      { type: "Text", text: titulo, textEn: titulo, style: "h3", padding: 16 },
      { type: "Text",
        text: "Tu opinión de la serie. Se guarda en este aparato, viaja a tus aparatos vinculados y, con la sincronización activada, queda respaldada en tu chat de Telegram.",
        textEn: "Your take on the series. Saved on this device, shared with your linked devices and, with sync on, backed up to your Telegram chat.",
        style: "caption", color: "muted", padding: 16 },
      { type: "Form", key: "resForm", onSubmitted: "resenaSave", gap: 8, padding: 16, children: [
        { type: "TextField", key: "resTxt",
          labelText: "Tu reseña", labelTextEn: "Your review",
          hintText: "P. ej. Buena historia, dibujo excelente…", hintEn: "e.g. Good story, great art…",
          value: r ? r.text : "" },
        { type: "ElevatedButton", icon: "check",
          labelText: "Guardar", labelTextEn: "Save", submit: true },
      ] },
      r ? { type: "TextButton", key: "resBor", icon: "delete",
        labelText: "Borrar reseña", labelTextEn: "Delete review",
        onPressed: { event: "resenaBorrar" } } : null,
    ].filter(Boolean) }] },
  };
}

// ------------------------------------------------- v0.4.49 — sincronizar
// La nube propia: el respaldo de favoritos y reseñas. v0.4.49 lo puso

// en un repositorio de GitHub del usuario; v0.4.51 lo muda a Telegram
// (un bot propio de cada usuario): GitHub se retira del todo.
function syncTree(state) {
  const c = getJson("tgSync", null) || {};
  const ts = getJson("tgTs", 0);
  const hace = ts ? Math.max(1, Math.round((Date.now() - ts) / 60000)) : 0;
  const tokenOk = TG_TOKEN_FORMA.test(c.token || "");
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barSync", title: "Sincronizar", titleEn: "Sync",
      leading: { type: "IconButton", key: "backFromSync", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "syncBody", children: [{ type: "Column", children: [
      { type: "Text", text: "Tu nube de respaldo (Telegram)", textEn: "Your backup cloud (Telegram)",
        style: "h3", padding: 16 },
      { type: "Text",
        text: "Los favoritos, las reseñas y el historial ya viajan entre tus aparatos vinculados; aquí respaldas TODO (favoritos, reseñas, colecciones e historial) en tu propio chat de Telegram, con un bot que creas tú, para que sobreviva aunque reinstales el plugin.",
        textEn: "Favourites, reviews and history already travel between your linked devices; here you back up EVERYTHING (favourites, reviews, collections and history) to your own Telegram chat, with a bot you create, so it survives a plugin reinstall.",
        style: "caption", color: "muted", padding: 16 },
      !tokenOk ? { type: "Form", key: "syncForm", onSubmitted: "tgGuardar", gap: 8, padding: 16, children: [
        { type: "Text",
          text: "1. Abre @BotFather en Telegram, pídele un bot con /newbot y copia el token que te da.",
          textEn: "1. Open @BotFather in Telegram, ask for a bot with /newbot and copy the token it gives you.",
          style: "caption", color: "muted" },
        { type: "TextField", key: "tgToken", obscureText: true,
          labelText: "Token del bot", labelTextEn: "Bot token",
          hintText: "123456789:AAH…", hintEn: "123456789:AAH…" },
        { type: "ElevatedButton", icon: "cloud_done",
          labelText: "Guardar", labelTextEn: "Save", submit: true },
      ] } : null,
      tokenOk && !(c.chatId > 0) ? { type: "Column", padding: 16, gap: 8, children: [
        { type: "Text",
          text: "2. Abre tu bot en Telegram, toca «Iniciar» y escríbele algo (p. ej. «hola»).",
          textEn: "2. Open your bot in Telegram, tap «Start» and write something to it (e.g. «hello»).",
          style: "caption", color: "muted" },
        { type: "ElevatedButton", key: "syncBuscar", icon: "person_search",
          labelText: "Buscar mi chat", labelTextEn: "Find my chat", onPressed: "tgBuscar" },
        c.pend ? { type: "Text", text: "Te escribió " + (c.pendNombre || "una cuenta") + " desde esa cuenta de Telegram. ¿Eres tú?",
          textEn: (c.pendNombre || "An account") + " wrote to the bot from that Telegram account. Is it you?",
          style: "h4" } : null,
        c.pend ? { type: "Row", gap: 12, children: [
          { type: "ElevatedButton", key: "syncSi", icon: "check",
            labelText: "Sí, soy yo", labelTextEn: "Yes, it's me", onPressed: "tgConfirmar" },
          { type: "TextButton", key: "syncNo", icon: "close",
            labelText: "No soy yo", labelTextEn: "Not me", onPressed: "tgRechazar" },
        ] } : null,
      ].filter(Boolean) } : null,
      tokenOk && (c.chatId > 0) ? { type: "Card", key: "syncOnOff", flush: true,
        onTap: { event: "syncOnOff" },
        children: [{ type: "Row", padding: 16, gap: 12, children: [
          { type: "Icon", name: c.on ? "sync" : "sync_disabled", color: "muted" },
          { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
            { type: "Text", text: "Sincronización: " + (c.on ? "ACTIVADA" : "DESACTIVADA"),
              textEn: "Sync: " + (c.on ? "ON" : "OFF"), style: "h4" },
            { type: "Text", text: "Tocar la " + (c.on ? "desactiva" : "activa"),
              textEn: "Tap to turn " + (c.on ? "it off" : "it on"),
              style: "caption", color: "muted" },
            { type: "Text", text: "Vinculado: " + (c.chatName || "tu chat"),
              textEn: "Linked: " + (c.chatName || "your chat"),
              style: "caption", color: "muted" },
          ] }] }] } : null,
      tokenOk && (c.chatId > 0) ? { type: "Column", padding: 16, gap: 8, children: [
        { type: "ElevatedButton", key: "syncAhora", icon: "sync",
          labelText: "Sincronizar ahora", labelTextEn: "Sync now",
          onPressed: "syncAhora", enabled: !!(c.on && c.chatId > 0) },
        { type: "Text",
          text: hace ? "Última sincronización: hace " + (hace < 60 ? hace + " min" : Math.round(hace / 60) + " h") + ". Al abrir el plugin se baja el respaldo y todo cambio sube solo."
            : "Aún no has sincronizado. Al abrir el plugin se bajará el respaldo y todo cambio subirá solo.",
          textEn: hace ? "Last sync: " + (hace < 60 ? hace + " min" : Math.round(hace / 60) + " h") + " ago. On open the backup is pulled and every change uploads on its own."
            : "You haven't synced yet. On open the backup will be pulled and every change will upload on its own.",
          style: "caption", color: "muted" },
        { type: "Text",
          text: "La copia queda FIJADA en el chat con tu bot: no la borres ni la desfijes. Puedes silenciar el chat para que las copias no avisen.",
          textEn: "The backup stays PINNED in your bot chat: don't delete or unpin it. You can mute the chat so copies don't notify.",
          style: "caption", color: "muted" },
        { type: "TextButton", key: "syncOlvidar", icon: "link_off",
          labelText: "Olvidar el bot", labelTextEn: "Forget the bot", onPressed: "tgOlvidar" },
      ] } : null,
    ].filter(Boolean) }] },
  };
}

// ---------------------------------------------------------------- AniList
// v0.4.3 — sección AniList: su catálogo sirve para DESCUBRIR manga
// (tendencia, populares, mejor valorados, A-Z o por búsqueda). AniList
// no aloja capítulos: al tocar una serie se abre la pantalla de
// VINCULACIÓN (v0.4.12) — se elige la fuente, se busca con el título
// en español y al tocar la serie correcta queda vinculada con los
// ids de AniList/MAL (clave "alId:<url>"): el registro pasa a ser
// exacto porque lo confirma la persona, nunca un parecido. Ante la
// duda no se vincula
// nada: nunca se marca una serie equivocada.

const ANI_POR_PAG = 20;
// v0.4.61 — el catálogo de AniList ya no se corta a las 3 páginas:
// caben 240 series y, si algún día se llena, el botón «Cargar más» se
// retira con honestidad (nada de prometer lo que no cabe).
const ANI_TOPE = 240;
const AL_ORDEN = [["TRENDING_DESC", "Tendencia"], ["POPULARITY_DESC", "Populares"],
  ["SCORE_DESC", "Mejor valorados"], ["TITLE_ROMAJI_ASC", "A → Z"]];

// v0.4.61 — los géneros oficiales de AniList (los mismos de su
// página): «» es «todos». Con el buscador vacío y un género elegido,
// el catálogo se vuelve un explorador por género.
const AL_GENEROS = [["", "Todos los géneros"],
  ["Action", "Acción"], ["Adventure", "Aventura"], ["Comedy", "Comedia"],
  ["Drama", "Drama"], ["Ecchi", "Ecchi"], ["Fantasy", "Fantasía"],
  ["Horror", "Horror"], ["Mahou Shoujo", "Mahou Shoujo"], ["Mecha", "Mecha"],
  ["Music", "Música"], ["Mystery", "Misterio"], ["Psychological", "Psicológico"],
  ["Romance", "Romance"], ["Sci-Fi", "Ciencia ficción"],
  ["Slice of Life", "Recuentos de la vida"], ["Sports", "Deportes"],
  ["Supernatural", "Sobrenatural"], ["Thriller", "Suspenso"]];

// v0.4.61 — GENRES: la variable genre filtra por el género oficial;
// null la deja pasar sin filtro (como siempre).
const AL_QUERY = "query ($p: Int, $s: String, $sort: [MediaSort], $g: String) { Page(page: $p, perPage: " + ANI_POR_PAG + ") " +
  "{ pageInfo { hasNextPage } media(type: MANGA, isAdult: false, search: $s, genre: $g, sort: $sort) " +
  "{ id idMal title { romaji english native } synonyms coverImage { extraLarge } format chapters averageScore favourites } } }";

// v0.4.24 — la misma búsqueda SOLO entre adultos (los +18 existen: la
// receta de AniTrack v0.8.0). El buscador normal de AniList aparta el
// contenido adulto; si el título pedido no aparece, esta segunda
// pasada lo trae — y solo entra el que calza exacto.
const AL_QUERY_ADULT = AL_QUERY.replace("isAdult: false", "isAdult: true");

async function alJsonAdulto(q) {
  const r = await kino.fetch("https://graphql.anilist.co", { method: "POST",
    body: { json: { query: AL_QUERY_ADULT, variables: { p: 1, s: q, sort: ["SEARCH_MATCH"] } } } });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con AniList. Inténtalo de nuevo.",
  });
  return await r.json();
}

async function alJson(q, page, sort, genero) {
  const r = await kino.fetch("https://graphql.anilist.co", { method: "POST",
    body: { json: { query: AL_QUERY, variables: { p: page, s: q || null, sort: [sort], g: genero || null } } } });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con AniList. Inténtalo de nuevo.",
  });
  return await r.json();
}

function alItemsDe(j) {
  const media = (j && j.data && j.data.Page && j.data.Page.media) || [];
  return media.map((m) => {
    const t = (m && m.title) || {};
    return {
      id: m.id, mal: m.idMal || 0,
      romaji: String(t.romaji || ""), english: String(t.english || ""),
      native: String(t.native || ""), sinonimos: (m.synonyms || []).map(String).slice(0, 8),
      cover: ((m.coverImage && m.coverImage.extraLarge) || ""),
      nota: typeof m.averageScore === "number" ? m.averageScore : null,
      favoritos: (typeof m.favourites === "number" && m.favourites) || 0,
      formato: String(m.format || ""), caps: (typeof m.chapters === "number" && m.chapters) || 0,
    };
  });
}

function alTitulo(m) { return m.english || m.romaji || ""; }

// v0.4.24 — TODOS los nombres de la serie en AniList: inglés, romaji,
// sus sinónimos (a veces el español vive entre ellos) y el original.
// Sirven para buscar en las fuentes y para el vínculo exacto. El
// orden importa: primero los dos oficiales, luego los sinónimos —
// el original va al final porque casi nunca busca mejor en español.
function alNombres(m) {
  const out = [];
  const mete = (s) => {
    const t = String(s || "").trim();
    if (t && out.indexOf(t) < 0) out.push(t);
  };
  mete(m.english); mete(m.romaji);
  if (Array.isArray(m.sinonimos)) for (let i = 0; i < m.sinonimos.length && i < 4; i++) mete(m.sinonimos[i]);
  mete(m.native);
  // v0.4.44 — PRECISIÓN: los buscadores de ManhwaWeb y Mangas.in se
  // atragantan con la puntuación de varios títulos («¿…?», «…:», «!»);
  // por cada nombre se prueba también su versión limpia.
  const base = out.slice(0);
  for (let i = 0; i < base.length; i++) {
    const limpio = String(base[i] || "")
      .replace(/[\u00BF\u00A1?!:;,.()\u2014\u2013"'\u2026]+/g, " ")
      .replace(/\s+/g, " ").trim();
    if (limpio && limpio !== base[i]) mete(limpio);
  }
  return out.slice(0, 12);
}

// v0.4.24 — buscar en la fuente elegida con el buscador de siempre de
// cada casa (el mismo que usan la sección de AniList y la vinculación).
async function buscarEnFuente(f, q) {
  await null;
  if (f.id === "mangadex") return await mdSearch(q);
  if (f.id === "inmanga") return await imBuscar(q);
  if (f.id === "mangaoni") return await moBuscar(q);
  if (f.id === "mangasin") return await msBuscar(q);
  if (f.id === "manhwaweb") return await mwBuscar(q);
  if (f.id === "mangaball") return await mbBuscar(q);
  if (f.id === "shademanga") return await smBuscar(q);
  if (f.id === "zonatmo") return await ztBuscar(q);
  if (f.id === "zonatmoorg") return await zoBuscar(q);
  // v0.4.25 — LeerCapitulo ya no responde a "/?s=" (devuelve su portada):
  // su buscador vive ahora en la página del catálogo, "/manga/?q=…".
  const ruta = f.id === "lectorxd"
    ? "/catalogo?filters=true&orderBy=recent&search=" + encodeURIComponent(q)
    : "/manga/?q=" + encodeURIComponent(q);
  const html = await getHtmlDe(f, ruta);
  return cardsDe(f, html, 30);
}

// v0.4.66 — búsqueda de VINCULACIÓN: igual que la de siempre, pero
// en MangaDex se piden TODAS las categorías de contenido (también
// erotica y pornographic): las series +18 de Mi AniList también
// tienen derecho a encontrarse cuando se vinculan. El buscador
// general del plugin sigue con la búsqueda limpia de siempre.
async function mdSearchLax(q) {
  const j = await mdJson("/manga?includes[]=cover_art&contentRating[]=safe"
    + "&contentRating[]=suggestive&contentRating[]=erotica&contentRating[]=pornographic"
    + "&availableTranslatedLanguage[]=es&limit=30&order[relevance]=desc&title="
    + encodeURIComponent(q));
  return mdCards(j, 30);
}

async function buscarVincular(f, q) {
  await null;
  if (f.id === "mangadex") return await mdSearchLax(q);
  // MangaBall: la vinculación SÍ pide los +18 (adult_mode=all).
  if (f.id === "mangaball") return await mbBuscar(q, true);
  // ShadeManga: su búsqueda ya trae los +18 (includeAdult=true).
  if (f.id === "shademanga") return await smBuscar(q);
  return await buscarEnFuente(f, q);
}

// v0.4.24 — verificación por id exacto: MangaDex publica el enlace de
// AniList de cada serie en sus «links»; si la búsqueda por título trae
// una cuyo id de AniList es el de la serie tocada, es LA serie —
// identidad, no parecido. Las cuatro categorías de contenido van
// incluidas (los +18 también).
async function mdVerificarAl(titulo, alId) {
  await null;
  const t = String(titulo || "").trim();
  if (!t || !alId) return null;
  try {
    const j = await mdJson("/manga?limit=10&title=" + encodeURIComponent(t)
      + "&contentRating[]=safe&contentRating[]=suggestive&contentRating[]=erotica&contentRating[]=pornographic");
    const datos = (j && j.data) || [];
    for (let i = 0; i < datos.length; i++) {
      const m = datos[i];
      const s = String(((m.attributes && m.attributes.links) || {}).al || "").trim();
      const mm = s.match(/(\d+)\D*$/);
      if (mm && parseInt(mm[1], 10) === alId) {
        return { url: "/title/" + m.id, title: mdTitulo(m) };
      }
    }
  } catch (e) { log("md verificar al: " + ((e && e.message) || e)); }
  return null;
}

function alCard(m) {
  const titulo = alTitulo(m);
  const fmt = { MANGA: "Manga", NOVEL: "Novela", ONE_SHOT: "One-shot" }[m.formato] || m.formato;
  const notaTxt = m.nota === null ? "-" : (m.nota / 10).toFixed(1);
  return { type: "Card", key: "al-" + m.id, flush: true,
    onTap: { event: "alAbrir", arg: String(m.id) },
    children: [
      { type: "Image", url: m.cover, aspect: "2:3", fit: "cover", focus: "top", alt: titulo, altEn: titulo,
        fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
          children: [{ type: "Icon", name: "list", color: "muted" }] } },
    ].concat([textoTitulo(titulo)])
      .concat([{ type: "Text",
        text: "★ " + notaTxt + " · " + fmt + (m.caps ? " · " + m.caps + " caps" : ""),
        textEn: "★ " + notaTxt + " · " + fmt + (m.caps ? " · " + m.caps + " ch." : ""),
        style: "caption", maxLines: 1, color: "muted", padding: 8 }]),
  };
}

function anilistTree(a) {
  if (!a || typeof a !== "object" || !Array.isArray(a.items)) {
    // v0.4.4 — si la carga falla, no girar para siempre: botón para
    // reintentar.
    return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
      { type: "CircularProgressIndicator" },
      { type: "Text", text: "Cargando AniList…", textEn: "Loading AniList…", color: "muted" },
      { type: "ElevatedButton", key: "alRetry", icon: "refresh",
        labelText: "Reintentar", labelTextEn: "Retry", onPressed: "alRetry" },
    ] };
  }
  const hasNext = !!(a.info && a.info.has);
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barAnilist",
      title: "AniList · " + (a.q ? "«" + a.q + "»" : (a.ordTxt || "Tendencia")),
      leading: { type: "IconButton", key: "backFromAnilist", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "alBody", children: [{
      type: "Column", children: [
        { type: "Text", text: "Descubre manga en AniList y tócalo para vincularlo: en la pantalla que se abre, busca con el título en español de tu fuente y toca la serie correcta.",
          textEn: "Discover manga on AniList and tap it to link: on the next screen, search with your source's Spanish title and tap the right series.",
          style: "caption", color: "muted", padding: 16 },
        { type: "Card", key: "miAniListCard", flush: true,
          onTap: { event: "miAniSeccion" },
          children: [{ type: "Row", padding: 16, gap: 12, children: [
            { type: "Icon", name: "star", color: "muted" },
            { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
              { type: "Text", text: "Mi AniList", textEn: "My AniList", style: "h4" },
              { type: "Text", text: "Todo lo que lees y tienes en tu cuenta, por estado — y en colecciones vivas que se mantienen solas.",
                textEn: "Everything you read and have in your account, by status — and in live collections that keep themselves up to date.",
                style: "caption", color: "muted" },
            ] },
          ] }] },
        { type: "Form", key: "alForm", onSubmitted: "alSearch", gap: 8, padding: 16, children: [
          { type: "TextField", key: "alQ", kind: "search", value: a.q || "",
            labelText: "Título en AniList", labelTextEn: "AniList title",
            hintText: "P. ej. one piece", hintEn: "e.g. one piece" },
          { type: "ElevatedButton", icon: "search", labelText: "Buscar", labelTextEn: "Search", submit: true },
        ] },
        { type: "Row", gap: 8, padding: 16, children: [
          catDrop("Género", "alGenero", AL_GENEROS, a.genero, "alGenero"),
          catDrop("Ordenar", "alOrder", AL_ORDEN, a.order, "alOrder"),
        ] },
        a.items.length ? { type: "ListView", key: "alGrid",
          columns: { compact: 3, medium: 4, expanded: 6 },
          items: a.items.map((m) => alCard(m)) } :
          { type: "Text", text: "Sin resultados en AniList.", textEn: "No AniList results.",
            color: "muted", padding: 16 },
        hasNext ? { type: "ElevatedButton", key: "alMore", icon: "expand_more",
          labelText: "Cargar más", labelTextEn: "Load more", onPressed: "alMore" } : null,
      ].filter(Boolean) }] },
  };
}

async function alBuscar(q, page, order, conRuta, anadir, genero) {
  const ord = order || "TRENDING_DESC";
  const prev = anadir ? (getJson("al", null) || {}) : {};
  const prevItems = Array.isArray(prev.items) ? prev.items : [];
  const page1 = Math.max(1, parseInt(page, 10) || 1);
  const j = await alJson(q, page1, ord, genero);
  let nuevos = alItemsDe(j);
  // v0.8.13 — EL BUSCADOR QUE NO TEME A LOS TONOS: si la búsqueda con
  // el título tal cual no dio nada y el título lleva acentos o tonos
  // (el pinyin de AniList trae «Daolü», «Wǔ»…), se reintenta UNA vez
  // con el título plano (sin acentos ni tonos) antes de rendirse: la
  // lección de «Juese Daolü…» buscado tal cual y sin hallazgo.
  if (q && !nuevos.length && page1 === 1) {
    const qPlana = normTituloMD(q);
    if (qPlana && qPlana !== String(q).toLowerCase().replace(/\s+/g, " ").trim()) {
      try {
        const jT = await alJson(qPlana, page1, ord, genero);
        nuevos = alItemsDe(jT);
        if (nuevos.length) log("al: 0 con el título tal cual, " + nuevos.length + " con el título sin tonos ni acentos");
      } catch (e) { log("al sin tonos: " + ((e && e.message) || e)); }
    }
  }
  // v0.4.24 — los +18 existen: si el título pedido no apareció en la
  // búsqueda normal (que aparta los adultos), una segunda pasada SOLO
  // entre adultos trae únicamente los que calzan exacto con el título
  // pedido — nada de colar el primero de la lista.
  if (q && !nuevos.length && page1 === 1) {
    try {
      const j2 = await alJsonAdulto(q);
      const cand = alItemsDe(j2);
      const qn = normTituloMD(q);
      nuevos = cand.filter((x) => {
        const ns = alNombres(x).map(normTituloMD);
        for (let i = 0; i < ns.length; i++) if (ns[i] && ns[i] === qn) return true;
        return false;
      });
      if (nuevos.length) log("al: " + nuevos.length + " +18 hallados con el título exacto");
    } catch (e) { log("al +18: " + ((e && e.message) || e)); }
  }
  const vistos = {};
  const items = prevItems.concat(nuevos)
    .filter((x) => (x && !vistos[x.id] && (vistos[x.id] = 1)))
    .slice(0, ANI_TOPE);
  let ordTxt = "";
  for (let i = 0; i < AL_ORDEN.length; i++) if (AL_ORDEN[i][0] === ord) ordTxt = AL_ORDEN[i][1];
  // v0.4.61 — honestidad del tope: si ya se llegó a ANI_TOPE, no se
  // ofrece otro «Cargar más» que no traiga nada.
  const hasNextPag = !!(j && j.data && j.data.Page && j.data.Page.pageInfo && j.data.Page.pageInfo.hasNextPage);
  const lleno = items.length >= ANI_TOPE;
  // v0.4.4 — con el guardián: si no se puede guardar, se avisa al
  // llamador para que NO abra la pantalla (nada de "cargando" eterno).
  const alOk = setJsonCache("al", { items: items, q: q || "", page: page1, order: ord, ordTxt: ordTxt,
    genero: genero || "",
    info: { has: hasNextPag && !lleno } });
  const resp = { state: { alTk: Date.now() } };
  if (conRuta) resp.route = { push: "anilist" };
  return { resp: resp, n: nuevos.length, ok: alOk };
}



// ------------------------------------------------ Para ti (v0.4.55)

// v0.4.55 — PARA TI: descubrimiento de mangas según el gusto de la
// persona. La base son SUS series: favoritos (peso 3), colecciones
// (peso 2) e historial de lectura (peso 1), cada una con su id de
// AniList (el vínculo «alId:», el mapa de títulos verificados y,
// hasta 6 rescates por tanda, MangaDex por título — su caché evita
// repetir búsquedas). Con esos ids AniList cuenta dos cosas: (1) las
// RECOMENDACIONES DE LA COMUNIDAD sobre cada serie suya (a quien le
// gustó tu serie, qué le gustó — la voz de miles de lectores reales,
// no un parecido de géneros) y (2) los géneros y tags que más se
// repiten entre sus series, para buscar series populares que los
// compartan (con y sin +18: la persona lo eligió así). Tocar una
// sugerencia abre el MISMO flujo de la sección AniList: se busca en
// su fuente con todos los nombres y se vincula exacta. Sin series
// vinculadas no hay gusto que leer: la pantalla lo dice honesto y
// muestra lo de moda mientras tanto.
const PARA_TI_TTL = 21600000; // 6 h (v0.8.9: de 12 h a 6 h, se refresca solo el doble de seguido)
const PARA_CAMPOS = "id idMal title { romaji english native } synonyms " +
  "coverImage { medium large extraLarge } format chapters averageScore";

async function paraTiJson(query, variables) {
  const r = await kino.fetch("https://graphql.anilist.co", { method: "POST",
    body: { json: { query: query, variables: variables } } });
  if (!r.ok) throw kino.error("network", "HTTP " + r.status, {
    userMessage: "No se pudo conectar con AniList. Inténtalo de nuevo.",
  });
  return await r.json();
}

// Las series de la persona con su id de AniList, sin repetir y
// ordenadas por peso (favoritos > colecciones > historial).
async function paraTiBase() {
  const vistos = {};
  const mete = (url, title, peso) => {
    const u = String(url || "");
    const t = String(title || "").trim();
    if (!u || !t) return;
    if (vistos[u]) { if (peso > vistos[u].peso) vistos[u].peso = peso; return; }
    vistos[u] = { url: u, title: t.slice(0, 120), peso: peso };
  };
  const fs = favs();
  for (let i = 0; i < fs.length; i++) mete(fs[i].url, fs[i].title, 3);
  const cs = cols();
  for (const nom in cs) {
    const items = (cs[nom] && cs[nom].items) || {};
    for (const u in items) mete(u, items[u].title, 2);
  }
  const h = hist();
  for (const u in h) mete(u, h[u].title, 1);
  let lista = Object.keys(vistos).map((u) => vistos[u]);
  lista.sort((a, b) => b.peso - a.peso);
  lista = lista.slice(0, 14);
  const res = [];
  let rescates = 0;
  for (let i = 0; i < lista.length; i++) {
    const it = lista[i];
    let al = 0;
    const vinc = getJson("alId:" + it.url, null);
    if (vinc && vinc.al) al = vinc.al;
    if (!al) {
      const esp = idsEspeciales(it.title, tituloLimpioMD(it.title));
      if (esp && esp.al) al = esp.al;
    }
    // v0.8.10 — el rescate por título YA NO PUEDE TENER LA PANTALLA
    // rehén. v0.8.11 — PRESUPUESTO: Kino mata todo screenEvent a los
    // 20 s, así que aquí se gastan máximo 2 rescates de 5 s (10 s):
    // el armado entero de «Para ti» tiene que quedar listo antes de
    // los 13 s de la carrera global de descubreAbrir (la lección del
    // «tumbó el plugin» del 30-dic: 3 rescates de 8 s + la IA sin
    // tope = 30 s y Kino derriba la pantalla).
    if (!al && rescates < 2) {
      rescates++;
      try {
        const ids = await Promise.race([
          idsPorTitulo(tituloLimpioMD(it.title) || it.title),
          mtEspera(5000)
        ]);
        if (ids && ids.al) al = ids.al;
        else log("para ti rescate " + rescates + " sin ids a tiempo («" + it.title.slice(0, 30) + "»)");
      } catch (e) { log("para ti ids: " + ((e && e.message) || e)); }
    }
    if (al) res.push({ al: al, title: it.title, peso: it.peso });
  }
  return res.slice(0, 12);
}

// v0.8.9 — LA VENTANA QUE ROTA: sirve hasta 12 del pozo poniendo las
// NO VISTAS primero (y si faltan, rellena con las vistas más viejas),
// marca lo servido en `vistos` (tope 48) y deja en `ventana` los ids
// en pantalla — riel y Descubrir leen esa ventana, así cada apertura
// estrena sugerencias sin tocar «Buscar de nuevo». Devuelve null si
// el pozo está agotado (menos de 4 sin ver): quien llama rearma el
// pozo con red. Sin `forzar` en el nombre: esta mitad es gratis.
function paraTiRotar(cache) {
  const items = Array.isArray(cache.items) ? cache.items : [];
  if (!items.length) return null;
  const vistos = Array.isArray(cache.vistos) ? cache.vistos.slice() : [];
  const setV = {};
  for (let i = 0; i < vistos.length; i++) setV[vistos[i]] = 1;
  const nuevos = [];
  for (let i = 0; i < items.length; i++) if (!setV[items[i].id]) nuevos.push(items[i]);
  if (nuevos.length < 4) return null;
  const tanda = nuevos.slice(0, 12);
  if (tanda.length < 12) {
    for (let i = 0; i < items.length && tanda.length < 12; i++)
      if (setV[items[i].id]) tanda.push(items[i]);
  }
  for (let i = 0; i < tanda.length; i++) { vistos.push(tanda[i].id); setV[tanda[i].id] = 1; }
  cache.vistos = vistos.slice(-48);
  cache.ventana = tanda.map(function (x) { return x.id; });
  if (!setJson("paraTi", cache)) log("para ti rotación sin guardar: almacén lleno");
  return tanda;
}

// v0.8.9 — LO TUYO, POR TÍTULO: aunque una serie no esté vinculada a
// AniList, si ya vive en tus favoritos, colecciones o historial no
// tiene nada que hacer en «Para ti» (antes solo se excluían los ids
// vinculados y las series sin vínculo se colaban entre las
// sugerencias). Un set de títulos normalizados: la misma vara del
// calce exacto de la vinculación.
function paraTiTitulosTuyos() {
  const set = {};
  const mete = (t) => { const n = normTituloMD(String(t || "")); if (n) set[n] = 1; };
  const fs = favs();
  for (let i = 0; i < fs.length; i++) mete(fs[i].title);
  const cs = cols();
  for (const nom in cs) {
    const items = (cs[nom] && cs[nom].items) || {};
    for (const u in items) mete(items[u].title);
  }
  const h = hist();
  for (const u in h) mete(h[u].title);
  return set;
}

// v0.8.9 — EL TOQUE DE LA IA: si SusejingIA está a mano (la federación
// de Kino y el plugin hermano con sus llaves), la IA reordena el pozo
// candidato y le escribe a cada elegida su porqué en español; si no
// está, si no responde o si contesta cualquier cosa, devuelve null y
// la lista algorítmica queda tal cual, en silencio — es un adorno, no
// una pata: «Para ti» nunca depende de la IA para funcionar.
async function paraTiIaOrdenar(recorte, gustosTxt) {
  if (!recorte || recorte.length < 6) return null;
  if (typeof kino.plugins !== "object" || !kino.plugins ||
      typeof kino.plugins.callAll !== "function") return null;
  let rs = null;
  try {
    const candidatas = recorte.map(function (x) { return alTitulo(x); })
      .filter(function (x) { return x; }).slice(0, 20);
    if (candidatas.length < 6) return null;
    const prompt = "Una persona lee manga. Le gustan: " + (gustosTxt || "varios mangas populares") +
      ". De esta lista de candidatos: " + candidatas.join(" | ") +
      '. Elige los 12 MÁS adecuados a sus gustos, de mejor a peor. Responde SOLO un JSON exacto: {"ranking":[{"titulo":"nombre exacto de la lista","motivo":"por qué, una frase corta en español"}]}. Sin texto fuera del JSON.';
    // v0.8.11 — TOPE a la IA aquí también: sin esto el callAll podía
    // comerse 20-30 s solo (presupuesto de screenEvent: 20 s); si no
    // llega a tiempo, el orden algorítmico queda tal cual.
    rs = await Promise.race([
      kino.plugins.callAll("sia", "askJson", {
        prompt: prompt,
        system: "Eres un recomendador experto de manga. Respondes únicamente JSON válido, sin markdown."
      }, { only: ["susejing/susejingia"] }),
      mtEspera(6000).then(function () { return null; })
    ]);
  } catch (e) { log("para ti ia: " + ((e && (e.code || e.message)) || e)); return null; }
  try {
    const buena = (rs || []).find(function (e) { return e && e.ok && e.value && typeof e.value.json === "string"; });
    if (!buena) return null;
    const datos = JSON.parse(buena.value.json);
    const ranking = (datos && Array.isArray(datos.ranking) ? datos.ranking : [])
      .map(function (x) { return { titulo: String((x && x.titulo) || "").trim().slice(0, 120),
        motivo: String((x && x.motivo) || "").trim().slice(0, 120) }; })
      .filter(function (x) { return x.titulo; });
    if (!ranking.length) return null;
    const porNorm = {};
    for (let i = 0; i < recorte.length; i++) {
      const n = normTituloMD(alTitulo(recorte[i]));
      if (n && !porNorm[n]) porNorm[n] = recorte[i];
    }
    const fuera = {}, orden = [];
    for (let i = 0; i < ranking.length; i++) {
      const n = normTituloMD(ranking[i].titulo);
      const it = n ? porNorm[n] : null;
      if (it && !fuera[it.id]) {
        fuera[it.id] = 1;
        if (ranking[i].motivo) it.porque = ("IA: " + ranking[i].motivo).slice(0, 120);
        orden.push(it);
      }
    }
    return orden.length >= 6 ? orden : null;
  } catch (e) { log("para ti ia json: " + ((e && e.message) || e)); return null; }
}

// Arma (o reusa) la lista «Para ti». Sin series vinculadas quedan las
// tendencias de AniList y el aviso honesto de vincular para afinar.
async function paraTiComputar(forzar) {
  let base = await paraTiBase();
  // v0.4.58 — recién llegado sin nada propio: si ya trajo su cuenta en
  // Mi AniList, esa lista dice sus gustos (leyendo pesa más que lo
  // completado). Solo cuando el plugin está vacío — en cuanto vincula
  // series propias, manda lo suyo.
  if (!base.length) base = miAniBaseParaTi();
  const sig = base.map((x) => x.al).join(",");
  const cache = getJson("paraTi", null);
  const edad = cache ? Date.now() - (cache.ts || 0) : Infinity;
  if (!forzar && cache && cache.pv === 4 && cache.sig === sig && Array.isArray(cache.items) &&
      (cache.motivo === "sin-vinculos" ? edad < 3600000 : edad < PARA_TI_TTL)) {
    // v0.8.9 — LA ROTACIÓN DE SIEMPRE: aunque la caché esté fresca,
    // cada apertura sirve una ventana DISTINTA del pozo (las no
    // vistas primero). El reclamo de la persona era justo este:
    // «tengo que estar dándole a actualizar para que me muestre
    // nuevos». Ahora la rotación es gratis (cero red); cuando el pozo
    // se agota (menos de 4 sin ver), se rearma abajo con red.
    const rotada = paraTiRotar(cache);
    if (rotada) return { items: rotada, motivo: cache.motivo || "" };
  }
  if (!base.length) {
    // v0.4.68 — sin vínculos también rota: se piden 20 de moda y las
    // de la tanda anterior quedan al final, así «Buscar de nuevo»
    // estrena en cada toque (antes repetía la misma lista del día).
    // v0.8.10 — si las tendencias no responden aquí, se enseña lo
    // último que haya en cache en vez de reventar la pantalla.
    let tendencias = [];
    try { tendencias = await paraTiTendencias(20); }
    catch (eTen) { log("para ti tendencias (sin vínculos): " + ((eTen && (eTen.code || eTen.message)) || eTen)); }
    const vistosT = {};
    if (cache && Array.isArray(cache.items))
      for (let i = 0; i < cache.items.length; i++) vistosT[cache.items[i].id] = 1;
    const tanda = tendencias.filter((m) => !vistosT[m.id])
      .concat(tendencias.filter((m) => vistosT[m.id]))
      .slice(0, 12);
    // v0.8.9 — ventana y vistos también aquí: la rotación de cada
    // apertura funciona igual sin vínculos.
    const vistosSV = (cache && Array.isArray(cache.vistos)) ? cache.vistos.slice() : [];
    for (let i = 0; i < tanda.length; i++) vistosSV.push(tanda[i].id);
    setJson("paraTi", { pv: 4, ts: Date.now(), sig: sig, base: 0,
      motivo: "sin-vinculos", items: tanda, vistos: vistosSV.slice(-48),
      ventana: tanda.map(function (x) { return x.id; }) });
    return { items: tanda, motivo: "sin-vinculos" };
  }
  // (1) Perfil y recomendaciones de la comunidad: una sola consulta
  // con un alias por serie de la base. v0.8.9 — DOS CAMBIOS: el
  // mediaRecommendation trae también sus `genres` (para el bonus de
  // afinidad), y el perfil se arma en DOS pases — primero el gusto
  // (géneros y tags de tus series), y solo entonces las
  // recomendaciones, ya puntuadas CONTRA ese gusto: una reco
  // recomendada por muchos pero de géneros que no compartes deja de
  // ganarle el puesto a una que sí calza con tu perfil.
  const alias = base.map((x, i) => "m" + i + ": Media(id: " + x.al + ") { genres " +
    "tags { name rank isGeneralSpoiler } " +
    "recommendations(sort: RATING_DESC, perPage: 10) { nodes { rating " +
    "mediaRecommendation { " + PARA_CAMPOS + " genres } } } }").join(" ");
  // v0.8.10 — la consulta del perfil YA NO ARRUINA EL ARMADO: si AniList
  // no responde aquí, las recomendaciones quedan vacías pero TODO
  // sigue (gustos, tendencias, lo que haya). El Registro dice qué
  // pasó, para no volver a adivinar.
  let j1 = null;
  try { j1 = await Promise.race([
    paraTiJson("query { " + alias + " }", null), mtEspera(6000).then(function () { return null; }) ]); }
  catch (eJ1) { log("para ti perfil AniList: " + ((eJ1 && (eJ1.code || eJ1.message)) || eJ1)); }
  const d1 = (j1 && j1.data) || {};
  const genC = {}, tagC = {}, recs = {};
  const baseIds = {};
  base.forEach((x) => { baseIds[x.al] = 1; });
  const tuyos = paraTiTitulosTuyos();
  // pase A: el gusto, puro.
  for (let i = 0; i < base.length; i++) {
    const m = d1["m" + i];
    if (!m) continue;
    const w = base[i].peso;
    const gens = Array.isArray(m.genres) ? m.genres : [];
    for (let g = 0; g < gens.length; g++) genC[gens[g]] = (genC[gens[g]] || 0) + w;
    const tgs = Array.isArray(m.tags) ? m.tags : [];
    for (let t = 0; t < tgs.length; t++) {
      const tg = tgs[t];
      if (tg && tg.name && !tg.isGeneralSpoiler)
        tagC[tg.name] = (tagC[tg.name] || 0) + w * (1 + ((tg.rank || 0) / 100));
    }
  }
  // (2) Los géneros y tags que más se repiten entre sus series: su
  // gusto, para puntuar las recomendaciones y buscar series
  // populares parecidas (con y sin +18).
  const topGen = Object.keys(genC).sort((a, b) => genC[b] - genC[a]).slice(0, 4);
  const topTag = Object.keys(tagC).sort((a, b) => tagC[b] - tagC[a]).slice(0, 6);
  const genSet = {}; for (let i = 0; i < topGen.length; i++) genSet[topGen[i]] = 1;
  const tagSet = {}; for (let i = 0; i < topTag.length; i++) tagSet[topTag[i]] = 1;
  const gustosTxt = base.map(function (x) { return String(x.title || "").trim(); })
    .filter(Boolean).slice(0, 8).join(", ");
  const gustos = {};
  let cand = [];
  // pase B (v0.8.9): las recomendaciones, con su afinidad.
  for (let i = 0; i < base.length; i++) {
    const m = d1["m" + i];
    if (!m) continue;
    const w = base[i].peso;
    const nodos = (m.recommendations && m.recommendations.nodes) || [];
    for (let k = 0; k < nodos.length; k++) {
      const n = nodos[k];
      const r = n && n.mediaRecommendation;
      if (!r || !r.id || !(n.rating > 0) || baseIds[r.id]) continue;
      if (!recs[r.id]) {
        const item = paraTiItem(r, "por «" + String(base[i].title || "").slice(0, 24) + "»");
        // v0.8.9 — lo que ya está en tu biblioteca (favoritos,
        // colecciones, historial), aunque no tenga vínculo con
        // AniList, no se sugiere jamás.
        if (tuyos[normTituloMD(alTitulo(item))]) continue;
        recs[r.id] = { item: item, puntos: 0, votos: 0, afin: 0 };
      }
      recs[r.id].puntos += w * (1 + (n.rating / 100));
      recs[r.id].votos += 1;
      const rg = Array.isArray(r.genres) ? r.genres : [];
      for (let g = 0; g < rg.length; g++) if (genSet[rg[g]]) recs[r.id].afin += 0.5;
    }
  }
  // v0.4.57 — AniList espera los géneros como [String] (su ejemplo
  // oficial los declara así): [MediaGenre] era un HTTP 400 seguro y el
  // respaldo traía el mismo error de raíz. Sin géneros no se pregunta,
  // y el tag_in solo va cuando hay tags (su variable y su valor).
  if (topGen.length) {
    try {
      const qg = "query ($g: [String]" + (topTag.length ? ", $t: [String]" : "") +
        ", $a: Boolean) { " +
        "Page(perPage: 50) { media(type: MANGA, isAdult: $a, genre_in: $g" +
        (topTag.length ? ", tag_in: $t" : "") + ", " +
        "sort: [POPULARITY_DESC]) { " + PARA_CAMPOS + " genres tags { name } } } }";
      const vars = { g: topGen.slice(0, 3), a: false };
      if (topTag.length) vars.t = topTag.slice(0, 4);
      const jn = await paraTiJson(qg, vars);
      cand = (jn && jn.data && jn.data.Page && jn.data.Page.media) || [];
      const ja = await paraTiJson(qg, Object.assign({}, vars, { a: true }));
      cand = cand.concat((ja && ja.data && ja.data.Page && ja.data.Page.media) || []);
    } catch (e) {
      log("para ti gustos: " + ((e && e.message) || e));
      try {
        const qg2 = "query ($g: [String]) { Page(perPage: 40) { " +
          "media(type: MANGA, genre_in: $g, sort: [POPULARITY_DESC]) { " +
          PARA_CAMPOS + " genres tags { name } } } }";
        const jn2 = await paraTiJson(qg2, { g: topGen.slice(0, 2) });
        cand = (jn2 && jn2.data && jn2.data.Page && jn2.data.Page.media) || [];
      } catch (e2) { log("para ti gustos respaldo: " + ((e2 && e2.message) || e2)); }
    }
  }
  for (let i = 0; i < cand.length; i++) {
    const m = cand[i];
    if (!m || !m.id || baseIds[m.id] || recs[m.id]) continue;
    let pts = 0;
    const matchG = [], matchT = [];
    const gens = Array.isArray(m.genres) ? m.genres : [];
    for (let g = 0; g < gens.length; g++) if (genSet[gens[g]]) { pts += 2; matchG.push(gens[g]); }
    const tgs = Array.isArray(m.tags) ? m.tags : [];
    for (let t = 0; t < tgs.length; t++)
      if (tgs[t] && tgs[t].name && tagSet[tgs[t].name]) { pts += 1; matchT.push(tgs[t].name); }
    if (pts < 4) continue;
    const por = (matchG.slice(0, 2).join(" · ")) || (matchT.slice(0, 2).join(" · "));
    const itemG = paraTiItem(m, por);
    // v0.8.9 — tampoco aquí se sugiere lo que ya es tuyo.
    if (tuyos[normTituloMD(alTitulo(itemG))]) continue;
    gustos[m.id] = { item: itemG, puntos: pts };
  }
  // (3) La mezcla, v0.4.68 — EL POZO QUE ROTA: primero las recos de
  // la comunidad (cuantas más series tuyas la recomiendan, mejor),
  // luego las de gustos parecidos — y detrás, dos tramos más de
  // profundidad. Lo que YA se mostró (los ids de la última tanda,
  // viva en la caché) queda MARCADO: al armar la lista, las
  // sugerencias nuevas pasan al frente y las vistas van de relleno
  // al final. Así «Buscar de nuevo» estrena en cada toque en vez de
  // repetir la misma tanda; cuando el pozo se vacía, vuelve a lo
  // mejor de siempre, con honestidad.
  const items = [];
  const seen = {};
  const vistos = {};
  if (cache && Array.isArray(cache.items))
    for (let i = 0; i < cache.items.length; i++) vistos[cache.items[i].id] = 1;
  const mete = (lista, hasta) => {
    for (let i = 0; i < lista.length && items.length < hasta; i++) {
      const it = lista[i].item;
      if (seen[it.id]) continue;
      seen[it.id] = 1;
      items.push({ item: it, ya: !!vistos[it.id] });
    }
  };
  const listaRec = Object.keys(recs).map((k) => recs[k])
    .sort((a, b) => (b.votos - a.votos) || (b.afin - a.afin) || (b.puntos - a.puntos));
  const listaGus = Object.keys(gustos).map((k) => gustos[k])
    .sort((a, b) => b.puntos - a.puntos);
  mete(listaRec, 12);
  mete(listaGus, 24);
  mete(listaRec, 40);
  mete(listaGus, 56);
  if (items.length < 12) {
    // v0.8.10 — el relleno de tendencias tampoco puede tirar la
    // pantalla: si falla, se arma con lo que ya se tuvo.
    let ten = [];
    try { ten = await paraTiTendencias(20); }
    catch (eTen2) { log("para ti tendencias (relleno): " + ((eTen2 && (eTen2.code || eTen2.message)) || eTen2)); }
    for (let i = 0; i < ten.length && items.length < 12; i++) {
      const m = ten[i];
      if (!seen[m.id]) { seen[m.id] = 1; items.push({ item: m, ya: !!vistos[m.id] }); }
    }
  }
  const recorte = items.filter((x) => !x.ya).map((x) => x.item)
    .concat(items.filter((x) => x.ya).map((x) => x.item))
    .slice(0, 24);
  // v0.8.9 — EL TOQUE DE LA IA: si SusejingIA está a mano, reordena el
  // pozo candidato y le escribe a cada elegida su porqué en español;
  // si no está o no responde, la lista algorítmica queda tal cual (la
  // IA es un adorno, no una pata: «Para ti» funciona sin ella).
  const ordenIa = await paraTiIaOrdenar(recorte, gustosTxt);
  if (ordenIa && ordenIa.length >= 6) {
    const idsIa = {};
    for (let i = 0; i < ordenIa.length; i++) idsIa[ordenIa[i].id] = 1;
    recorte = ordenIa.concat(recorte.filter(function (it) { return !idsIa[it.id]; })).slice(0, 24);
  }
  // v0.8.9 — LA VENTANA: se sirven 12 y quedan marcadas en `vistos`;
  // la próxima apertura rota a las demás sin gastar red. El pozo
  // entero (24) queda guardado en `items` para los toques (paraAbrir
  // lee el pozo) y para el relleno de las próximas ventanas.
  const ventana = recorte.slice(0, 12);
  const vistosNuevos = (cache && Array.isArray(cache.vistos)) ? cache.vistos.slice() : [];
  for (let i = 0; i < ventana.length; i++) vistosNuevos.push(ventana[i].id);
  const okGuardar = setJson("paraTi", { pv: 4, ts: Date.now(), sig: sig, base: base.length,
    motivo: "", items: recorte, vistos: vistosNuevos.slice(-48),
    ventana: ventana.map(function (x) { return x.id; }) });
  if (!okGuardar) log("para ti sin guardar: almacén lleno");
  return { items: ventana, motivo: "" };
}

// Lo de moda hoy en AniList (manga), para cuando no hay base o la
// mezcla quedó corta — siempre con su porqué honesto.
async function paraTiTendencias(cuantos) {
  const n = Math.max(1, parseInt(cuantos, 10) || 12);
  const j = await paraTiJson("query { Page(perPage: " + n + ") { " +
    "media(type: MANGA, isAdult: false, sort: [TRENDING_DESC]) { " + PARA_CAMPOS + " } } }", null);
  const med = (j && j.data && j.data.Page && j.data.Page.media) || [];
  return med.map((m) => paraTiItem(m, "de moda en AniList"));
}

// Del objeto Media de AniList a la tarjeta de sugerencia — la misma
// forma que los resultados de la sección AniList, así el flujo de
// vinculación es el mismo de siempre.
function paraTiItem(r, porque) {
  const t = (r && r.title) || {};
  return {
    id: r.id, mal: r.idMal || 0,
    romaji: String(t.romaji || ""), english: String(t.english || ""),
    native: String(t.native || ""),
    sinonimos: (r.synonyms || []).map(String).slice(0, 8),
    cover: ((r.coverImage && (r.coverImage.extraLarge || r.coverImage.large || r.coverImage.medium)) || ""),
    coverG: ((r.coverImage && (r.coverImage.extraLarge || r.coverImage.large)) || ""),
    nota: typeof r.averageScore === "number" ? r.averageScore : null,
    formato: String(r.format || ""),
    caps: (typeof r.chapters === "number" && r.chapters) || 0,
    porque: String(porque || "").slice(0, 40),
  };
}

// v0.4.57 — en el RIEL la imagen lleva width: 120 como TODAS las
// tarjetas de riel del plugin (posterCard lo hace desde siempre): sin
// un ancho, la imagen queda sin tamaño en el eje infinito del
// desplazamiento lateral y el pintor del Inicio se rompía — ninguna
// portada de la pantalla dibujaba, ni la de este riel ni la de los
// demás. En la cuadrícula del Descubrir la celda ya la acota: ahí la
// imagen es la «large» de AniList (la medium de la 0.4.56 salía
// borrosa al estirarse), con la medium de respaldo.
// v0.7.0 — «Para ti» viste el estilo de video de las capturas
// (posterCard refundada: portada 2:3 con esquinas grandes, título y
// el «por qué» como subtítulo gris — «de moda en AniList», el pariente
// del «(2026)» de Fylmo). El toque sigue mandando paraAbrir con el id
// de siempre; en el riel la portada lleva ancho de riel (tokens), en
// la cuadrícula del Descubrir la celda la acota (la «large» de
// AniList, con la medium de respaldo).
function paraCard(it, rail) {
  const titulo = alTitulo(it);
  const cover = rail ? (it.cover || "") : (it.coverG || it.cover || "");
  const url = String(cover || "");
  const img = {
    type: "Image", url: url, aspect: "2:3", fit: "cover", focus: "top",
    alt: titulo, altEn: titulo,
    fallback: { type: "Icon", name: "list", color: "muted" },
  };
  if (rail) img.width = { compact: 160, expanded: 200 };
  // v0.9.5 «LA VITRINA» — el mat de galería también en «Para ti» y el
  // Descubrir (antes iban sin marco) y, en el riel, el título y su
  // «por qué» ACOTADOS al ancho de la portada: un título largo ya no
  // estira la tarjeta (la lección de «El Gran Villano Hermano Mayor…»).
  const tt = textoTitulo(titulo);
  const pq = it.porque ? { type: "Text", text: String(it.porque).slice(0, 40),
    textEn: String(it.porque).slice(0, 40),
    style: "caption", maxLines: 1, color: "muted", padding: { x: 8, bottom: 8 } } : null;
  img.margin = { x: 4, top: 4 };
  if (rail) {
    tt.width = { compact: 160, expanded: 200 };
    tt.margin = { x: 4 };
    if (pq) { pq.width = { compact: 160, expanded: 200 }; pq.margin = { x: 4 }; }
  }
  return { type: "Card", key: "pt-" + it.id, flush: true, borderRadius: "large",
    background: "primaryContainer",
    onTap: { event: "paraAbrir", arg: String(it.id) },
    children: [img, tt].concat(pq ? [pq] : []) };
}

// El riel «Para ti» del Inicio: si ya hay sugerencias (caché de 12 h),
// sus tarjetas; si todavía no, la puerta de entrada que las arma.
function paraTiRail() {
  const p = getJson("paraTi", null);
  const todos = (p && Array.isArray(p.items)) ? p.items : [];
  // v0.8.9 — el riel muestra la VENTANA servida (la que rota en cada
  // apertura de Descubrir), no siempre las primeras 8 del pozo: lo
  // que la persona acaba de ver arriba es lo que le espera en el riel.
  const porId = {};
  for (let i = 0; i < todos.length; i++) porId[todos[i].id] = todos[i];
  const ventana = (p && Array.isArray(p.ventana) ? p.ventana : [])
    .map(function (id) { return porId[id]; }).filter(Boolean);
  const items = (ventana.length ? ventana : todos).slice(0, 8);
  if (items.length >= 3) return [
    // v0.7.0 — encabezado al estilo de video (color primario + insignia).
    seccionHeader("Para ti", "For you", ventana.length || todos.length, "descubre", "descubreAbrir"),
    { type: "SingleChildScrollView", key: "railPara", direction: "horizontal", padding: 16,
      children: [{ type: "Row", gap: 8,
        children: items.map((it) => paraCard(it, true)) }] },
  ];
  return [{ type: "Card", key: "paraEntry", flush: true, onTap: { event: "descubreAbrir" },
    children: [
      { type: "Text", text: "Para ti — descubre mangas según tu gusto",
        textEn: "For you — discover manga by your taste", style: "h3", padding: 16 },
      { type: "Text",
        text: "Sugerencias armadas con tus favoritos, colecciones e historial. Toca para armarlas.",
        textEn: "Suggestions from your favorites, collections and history. Tap to build them.",
        style: "caption", color: "muted", padding: 16 },
    ] }];
}

// La pantalla «Descubrir»: la lista completa con su porqué y el botón
// de volver a buscar hoy.
function descubreTree(p) {
  const todos = (p && Array.isArray(p.items)) ? p.items : [];
  // v0.8.9 — la pantalla muestra la VENTANA servida (la rotación de
  // cada apertura), con el pozo como respaldo si no hay ventana aún.
  const porId = {};
  for (let i = 0; i < todos.length; i++) porId[todos[i].id] = todos[i];
  const ventana = (p && Array.isArray(p.ventana) ? p.ventana : [])
    .map(function (id) { return porId[id]; }).filter(Boolean);
  const items = ventana.length ? ventana : todos;
  const base = (p && p.base) || 0;
  if (!p || typeof p !== "object" || !p.ts) {
    return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
      { type: "CircularProgressIndicator" },
      { type: "Text", text: "Armando tus sugerencias…",
        textEn: "Building your suggestions…", color: "muted" },
      { type: "ElevatedButton", key: "paraRetry", icon: "explore",
        labelText: "Descubrir", labelTextEn: "Discover", onPressed: { event: "descubreAbrir" } },
    ] };
  }
  return { type: "Scaffold",
    appBar: { type: "AppBar", key: "barDescubre", title: "Descubrir · Para ti",
      titleEn: "Discover · For you",
      leading: { type: "IconButton", key: "backDescubre", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "descBody", children: [{
      type: "Column", children: [
        base
          ? { type: "Text",
              text: "Según tus " + base + " series (favoritos, colecciones e historial): las recomendaciones de los lectores de AniList y lo popular que comparte tus géneros. Toca una: se busca en tu fuente y se vincula para registrar lo que leas.",
              textEn: "From your " + base + " series (favorites, collections and history): AniList readers' recommendations and popular series sharing your genres. Tap one: it gets searched on your source and linked.",
              style: "caption", color: "muted", padding: 16 }
          : { type: "Text",
              text: "Aún no hay series vinculadas a AniList, así que no hay gusto que leer: vincula tus favoritos desde la sección AniList (se tocan y se elige la serie de tu fuente) y esto se afina solo. Mientras tanto, lo de moda.",
              textEn: "No series linked to AniList yet, so there is no taste to read: link your favorites from the AniList section (tap and pick your source's series) and this refines itself. Meanwhile, what is trending.",
              style: "caption", color: "muted", padding: 16 },
        { type: "Row", gap: 8, padding: 16, children: [
          { type: "ElevatedButton", key: "descRefrescar", icon: "refresh",
            labelText: "Buscar de nuevo", labelTextEn: "Search again",
            onPressed: { event: "descubreRefrescar" } },
        ] },
        // v0.8.8 — mismo bug del buscador: el par header+cuadrícula iba
        // ANIDADO y nunca se dibujaba. Con el spread queda plano.
        ...(items.length ? [seccionHeader("Sugerencias para ti", "Suggestions for you", items.length),
          { type: "ListView", key: "paraGrid",
          columns: { compact: 2, medium: 3, expanded: 4 },
          items: items.map((it) => paraCard(it)) }] :
          [{ type: "Text", text: "Sin sugerencias todavía.",
            textEn: "No suggestions yet.", color: "muted", padding: 16 }]),
      ].filter(Boolean) }] },
  };
}

// v0.4.55 — el flujo de vincular una serie de AniList con la fuente:
// antes era el cuerpo del evento «alAbrir»; «Para ti» lo reusa tal
// cual (buscarla con todos sus nombres, proponer el vínculo
// exacto y abrir la pantalla de vincular).
// v0.4.66 — las dos varas del calce exacto, compartidas por el flujo
// de vinculación (pantalla) y el lote de Mi AniList: el conjunto de
// títulos normalizados de AniList, y la prueba de si una serie de
// una fuente calza con alguno (título en español o nombre original).
function qSetDe(nombres) {
  const qSet = {};
  for (let i = 0; i < nombres.length; i++) {
    const n = normTituloMD(nombres[i]);
    if (n) qSet[n] = 1;
  }
  return qSet;
}

function calzaExacto(it, qSet) {
  if (!it || !it.url) return false;
  const nq = normTituloMD(it.title);
  const na = it.alt ? normTituloMD(it.alt) : "";
  return !!(nq && qSet[nq]) || !!(na && qSet[na]);
}

async function alVincularFlujo(m) {
      const tituloAL = alTitulo(m);
      if (!tituloAL) return { toast: "Esa serie no tiene título en AniList." };
      const f = fuenteActiva();
      // v0.4.24 — ALCANCE: la serie puede llamarse distinto en cada
      // lado; se buscan TODOS sus nombres de AniList (inglés, romaji,
      // sinónimos — a veces el español está entre ellos — y el
      // original, cada uno también en su versión sin puntuación para
      // los buscadores que se atragantan con ella) hasta que la fuente
      // dé resultados.
      const nombres = alNombres(m);
      let results = [];
      let qUsada = "";
      let primerError = null;
      for (let i = 0; i < nombres.length && i < 12 && !results.length; i++) {
        try {
          // v0.4.66 — buscarVincular: la búsqueda de vinculación en
          // MangaDex trae también las +18 (buscarEnFuente es la limpia).
          results = await buscarVincular(f, nombres[i]);
          qUsada = nombres[i];
        } catch (e) { if (!primerError) primerError = e; }
      }
      // v0.4.65 — RASTREADOR MULTI-FUENTE: si la fuente activa no
      // respondió (o no tiene la serie), el vínculo ya NO se rinde
      // con el aviso de conexión — la idea del rastreador de
      // AchyManga: se buscan los mismos nombres de AniList en las
      // DEMÁS fuentes, de la más confiable a la menos, y las
      // coincidencias llegan a la pantalla de vincular con su
      // fuente dicha en cada tarjeta. La persona toca la que lee y
      // queda sincronizada. Presupuesto corto para no demorar el
      // toque: 2 nombres por fuente, 5 fuentes como máximo, y se
      // corta en cuanto hay de sobra (12 series o 2 fuentes con
      // hallazgos). Sin ningún host nuevo: son las de siempre.
      let otras = [];
      let fuentesOk = [];
      if (!results.length) {
        const orden = ["mangadex", "lectorxd", "leercapitulo", "inmanga",
          "mangaoni", "manhwaweb", "mangasin"];
        let probadas = 0;
        for (let s = 0; s < orden.length && probadas < 5; s++) {
          const fid = orden[s];
          if (fid === f.id) continue;
          probadas++;
          const fx = fuentePorId(fid);
          const suyos = [];
          for (let i = 0; i < nombres.length && i < 2 && !suyos.length; i++) {
            try {
              const r = await buscarVincular(fx, nombres[i]);
              if (r && r.length) {
                for (let k = 0; k < r.length && k < 10; k++) {
                  r[k].fuente = fid;
                  suyos.push(r[k]);
                }
              }
            } catch (e) { /* esta fuente no respondió: sigue la siguiente */ }
          }
          for (let i = 0; i < suyos.length; i++) otras.push(suyos[i]);
          if (suyos.length) fuentesOk.push(fx.nombre);
          if (otras.length >= 12 || fuentesOk.length >= 2) break;
        }
      }
      // v0.4.24 — PRECISIÓN: vínculo exacto si la fuente tiene la
      // serie con el mismo título (normalizado) que CUALQUIER nombre de
      // AniList — el título oficial o cualquiera de sus sinónimos.
      // Se guarda el vínculo ya, sin esperar a la mano: el registro
      // pasa a ser exacto, nunca por parecido.
      let vinUrl = "", vinTitulo = "", vinFuenteId = "";
      const qSet = qSetDe(nombres);
      // v0.4.65 — cada tarjeta de resultados dice su fuente: las de
      // la activa se etiquetan aquí y las demás ya vienen etiquetadas
      // por el rastreador multi-fuente.
      for (let i = 0; i < results.length; i++) results[i].fuente = f.id;
      const todos = results.concat(otras);
      // v0.4.44 — ManhwaWeb trae el nombre original de cada serie
      // (alt): calza si el título en español O el original coinciden
      // con cualquiera de los nombres de AniList — la misma vara
      // exacta que usa el lote de Mi AniList (v0.4.66).
      if (Object.keys(qSet).length) {
        for (let i = 0; i < todos.length; i++) {
          if (calzaExacto(todos[i], qSet)) {
            setJson("alId:" + todos[i].url, { al: m.id, mal: m.mal || 0 });
            alAprender(todos[i].title, m.id, m.mal || 0);
            vinUrl = todos[i].url;
            vinTitulo = todos[i].title || "";
            vinFuenteId = todos[i].fuente || f.id;
            break;
          }
        }
      }
      // v0.4.24 — IDENTIDAD: si la fuente activa no la tuvo clara,
      // MangaDex puede tenerla — y publica el enlace de AniList de
      // cada serie: si su id coincide con el de la serie tocada, es
      // LA serie, sin duda de parecido. Con la fuente activa en
      // MangaDex el vínculo se da por bueno ahí mismo; leyendo en otra
      // fuente, la pantalla de vincular la ofrece arriba.
      let mdSegura = null;
      if (!vinUrl) {
        for (let i = 0; i < nombres.length && i < 3 && !mdSegura; i++) {
          mdSegura = await mdVerificarAl(nombres[i], m.id);
        }
        if (mdSegura && f.id === "mangadex") {
          setJson("alId:" + mdSegura.url, { al: m.id, mal: m.mal || 0 });
          alAprender(mdSegura.title, m.id, m.mal || 0);
          vinUrl = mdSegura.url;
          vinTitulo = mdSegura.title;
          mdSegura = null;
        }
      }
      // v0.4.12 — pantalla de vinculación: el título de AniList casi
      // nunca es el que la fuente muestra en español; aquí la persona
      // busca con SU título y toca la serie correcta.
      const vin = { al: m.id, mal: m.mal || 0, titulo: tituloAL,
        q: qUsada || tituloAL, fuente: f.id, res: todos.slice(0, 30),
        linked: vinUrl, linkedTitle: vinTitulo, mdSegura: mdSegura };
      if (!setJsonCache("vin", vin)) {
        return { toast: "El almacén del plugin está lleno: no pude abrir la vinculación." };
      }
      return { state: { vinTk: Date.now() }, route: { push: "vincular" },
        toast: vinUrl
          ? ("✓ Vinculada automáticamente" + (vinFuenteId && vinFuenteId !== f.id
              ? " — la encontró " + fuentePorId(vinFuenteId).nombre + ": si no es la serie que lees, búscala abajo."
              : ": si no es la serie que lees, búscala abajo con el título en español."))
          : (vin.mdSegura
            ? "Sin vínculo claro en " + f.nombre + ", pero MangaDex la tiene verificada por id: tócala arriba para abrirla ya vinculada."
            : (fuentesOk.length
              ? f.nombre + " no respondió: te traje coincidencias de " + fuentesOk.join(" y ") + " — toca la serie que lees y queda vinculada."
              : (((primerError && primerError.userMessage) || ("No se pudo buscar en " + f.nombre + ".")) +
                " Probé también en las demás fuentes y ninguna respondió."))) };
}

// v0.4.66 — VINCULACIÓN EN LOTE: la mano silenciosa del rastreador
// multi-fuente para el botón de Mi AniList. Por cada serie sin
// vincular busca, en orden de rapidez: (1) la verificación por id
// exacto de AniList en MangaDex (la identidad más cierta que hay,
// incluye los +18), (2) el calce exacto de título en la fuente activa
// y (3) en MangaDex, LectorXd y ManhwaWeb. SOLO vincula cuando la
// identidad es cierta (id o título exacto): ante la duda, nada — esa
// serie se toca a mano, como siempre.
async function alVincularAuto(m) {
  await null;
  const nombres = alNombres(m);
  if (!nombres.length) return "";
  const qSet = qSetDe(nombres);
  for (let i = 0; i < nombres.length && i < 2; i++) {
    const mdSeg = await mdVerificarAl(nombres[i], m.id);
    if (mdSeg && mdSeg.url) {
      setJson("alId:" + mdSeg.url, { al: m.id, mal: m.mal || 0 });
      alAprender(mdSeg.title, m.id, m.mal || 0);
      return mdSeg.url;
    }
  }
  const f = fuenteActiva();
  const plan = [[f.id, 2], ["mangadex", 1], ["lectorxd", 1], ["manhwaweb", 1]];
  const probados = {};
  for (let s = 0; s < plan.length; s++) {
    const fid = plan[s][0];
    if (probados[fid]) continue;
    probados[fid] = 1;
    const fx = fuentePorId(fid);
    for (let i = 0; i < nombres.length && i < plan[s][1]; i++) {
      try {
        const r = await buscarVincular(fx, nombres[i]);
        for (let k = 0; k < (r || []).length; k++) {
          if (calzaExacto(r[k], qSet)) {
            setJson("alId:" + r[k].url, { al: m.id, mal: m.mal || 0 });
            alAprender(r[k].title, m.id, m.mal || 0);
            return r[k].url;
          }
        }
      } catch (e) { /* esta fuente no respondió: sigue la siguiente */ }
    }
  }
  return "";
}

// v0.4.66 — RELACIONADOS: AniList conoce la FAMILIA de cada serie
// (secuela, precuela, spin-off, historia lateral…): se trae la de
// esta serie para el riel al pie de los capítulos del detalle, como
// en las apps de lectura. Solo mangas y one-shots; con caché de 7
// días para no repetir la llamada en cada apertura.
const RELACION_TRAD = { SEQUEL: "Secuela", PREQUEL: "Precuela", PARENT: "Obra madre",
  SIDE_STORY: "Historia lateral", SPIN_OFF: "Spin-off", ALTERNATIVE: "Versión alternativa",
  ADAPTATION: "Adaptación", SUMMARY: "Resumen", SOURCE: "Obra original",
  CONTAINS: "Contiene", CHARACTER: "De personajes", OTHER: "Relacionada" };

function relacionTxt(t) {
  const s = String(t || "");
  return RELACION_TRAD[s] ||
    (s ? s.charAt(0) + s.slice(1).toLowerCase().replace(/_/g, " ") : "Relacionada");
}

const REL_TTL = 604800000;

async function relDe(url, alId) {
  await null;
  if (!alId) return [];
  const clave = "rel:" + url;
  const ahora = Date.now();
  let c = null;
  try { c = getJson(clave, null); } catch (e) { c = null; }
  if (c && Array.isArray(c.items) && ahora - (c.ts || 0) < REL_TTL) return c.items;
  let items = [];
  try {
    const j = await paraTiJson("query ($id: Int) { Media(id: $id) { relations { edges "
      + "{ relationType node { " + PARA_CAMPOS + " type } } } } }", { id: alId });
    const edges = (j && j.data && j.data.Media && j.data.Media.relations
      && j.data.Media.relations.edges) || [];
    for (let i = 0; i < edges.length && items.length < 12; i++) {
      const e = edges[i] || {};
      const n = e.node;
      if (!n || !n.id) continue;
      const tp = String(n.type || "");
      if (tp !== "MANGA" && tp !== "ONE_SHOT") continue;
      const it = paraTiItem(n, "");
      it.rel = String(e.relationType || "");
      items.push(it);
    }
  } catch (e) {
    // Sin red hoy: nada que mostrar ni guardar — la próxima apertura
    // lo vuelve a intentar.
    log("relacionados: " + ((e && e.message) || e));
    return [];
  }
  try { setJsonCache(clave, { ts: ahora, items: items }); } catch (e) { /* almacén lleno */ }
  return items;
}

// v0.4.67 — EL MAPA QUE APRENDE (EMISOR). Cada vez que una serie queda
// vinculada con identidad cierta (elección de la persona o calce exacto),
// el par «título de la fuente → ids de AniList/MAL» viaja por la puerta
// a AniTrack: la próxima marca con ese título resuelve a la primera,
// aunque esta app pierda el vínculo o la serie se lea desde otra fuente.
// Es un regalo sin esperar respuesta: si la puerta no existe o falla,
// no pasa nada — vincular y marcar ya funcionan igual que siempre.
function alAprender(titulo, al, mal) {
  const t = String(titulo || "").trim();
  if (!t || !Number(al)) return;
  try {
    const p = kino.plugins.call("anitrack", "aprender",
      { title: t.slice(0, 120), anilistId: Number(al), malId: Number(mal) || 0 });
    if (p && typeof p.catch === "function") p.catch(function () { /* regalo sin respuesta */ });
  } catch (e) { /* aprender es un regalo: si falla, nada */ }
}

// v0.4.67 — EL RIEL DEL AUTOR: las otras obras de quien escribió o
// dibujó la serie, según el staff de AniList (el primer papel de
// historia o arte es el autor). Igual que los relacionados: caché de
// 7 días, solo mangas y one-shots, sin la propia serie, y si AniList
// no conoce al autor no se dibuja nada — el detalle abre igual.
async function autorDe(url, alId) {
  await null;
  if (!alId) return [];
  const clave = "autor:" + url;
  const ahora = Date.now();
  let c = null;
  try { c = getJson(clave, null); } catch (e) { c = null; }
  if (c && Array.isArray(c.items) && ahora - (c.ts || 0) < 604800000) return c.items;
  let items = [];
  try {
    const j1 = await paraTiJson("query ($id: Int) { Media(id: $id) { staff(perPage: 6) "
      + "{ edges { role node { id name } } } } }", { id: alId });
    const edges = (j1 && j1.data && j1.data.Media && j1.data.Media.staff
      && j1.data.Media.staff.edges) || [];
    let autorId = 0;
    for (let i = 0; i < edges.length && !autorId; i++) {
      const e = edges[i] || {};
      const papel = String(e.role || "").toUpperCase();
      if ((e.node && e.node.id) && (papel.indexOf("STORY") >= 0 || papel.indexOf("ART") >= 0)) autorId = e.node.id;
    }
    if (!autorId) return [];
    const j2 = await paraTiJson("query ($id: Int) { Staff(id: $id) { staffMedia(perPage: 14, "
      + "sort: POPULARITY_DESC) { edges { node { " + PARA_CAMPOS + " type } } } } }", { id: autorId });
    const medias = (j2 && j2.data && j2.data.Staff && j2.data.Staff.staffMedia
      && j2.data.Staff.staffMedia.edges) || [];
    for (let i = 0; i < medias.length && items.length < 12; i++) {
      const n = medias[i] && medias[i].node;
      if (!n || !n.id) continue;
      if (Number(n.id) === Number(alId)) continue;
      const tp = String(n.type || "");
      if (tp !== "MANGA" && tp !== "ONE_SHOT") continue;
      items.push(paraTiItem(n, ""));
    }
  } catch (e) {
    log("autor: " + ((e && e.message) || e));
    return [];
  }
  try { setJsonCache(clave, { ts: ahora, items: items }); } catch (e) { /* almacén lleno */ }
  return items;
}

// v0.4.66 — la tarjeta del riel de relacionados: portada nítida de
// AniList, dos líneas de título y su parentesco (secuela, spin-off…).
// Tocarla abre el flujo de vinculación de siempre. El width 120 de
// la imagen es la regla de las tarjetas de riel horizontales.
function relCard(it, i) {
  const titulo = alTitulo(it) || it.romaji || it.english || "";
  const img = { type: "Image", url: it.cover || "", aspect: "2:3",
    fit: "cover", focus: "top",
    alt: titulo, altEn: titulo, width: 120,
    fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
      children: [{ type: "Icon", name: "list", color: "muted" }] } };
  // v0.4.83 — LA TARJETA JUSTA: fuera el maxWidth de la 0.4.82, dentro la
  // receta de AniJing (título UN Text maxLines 2, nota a una línea).
  return { type: "Card", key: "rel-" + i, flush: true,
    onTap: { event: "relAbrir", arg: String(it.id) },
    children: [img].concat([textoTitulo(titulo)])
      .concat(it.rel ? [{ type: "Text", text: relacionTxt(it.rel), textEn: it.rel,
        style: "caption", maxLines: 1, color: "muted", padding: 8 }] : []),
  };
}

// ---------- Mi AniList (v0.4.58) ----------

// Lo que la persona lee y tiene en SU cuenta de AniList, traído al
// plugin sin iniciar sesión: las listas de cada cuenta son públicas y
// bastan con el nombre de usuario (AniTrack lo sabe si hay sesión).
// Todo lo que ya está vinculado (claves "alId:") abre directo desde
// aquí; lo nuevo se toca y sigue el flujo de vincular de siempre. Y
// con «colecciones vivas», cinco colecciones («AniList · …») se
// reemplazan solas con lo vinculado de cada estado en cada
// actualización — las colecciones manuales nunca se tocan.
const MIANI_ESTADOS = [
  ["CURRENT", "Leyendo", "Reading", "AniList · Leyendo"],
  ["COMPLETED", "Completados", "Completed", "AniList · Completados"],
  ["PLANNING", "Por leer", "Planning", "AniList · Por leer"],
  ["PAUSED", "En pausa", "Paused", "AniList · En pausa"],
  ["DROPPED", "Abandonados", "Dropped", "AniList · Abandonados"],
];
const MIANI_TTL = 3600000;
const MIANI_TOPES = { CURRENT: 40, COMPLETED: 40, PLANNING: 24, PAUSED: 24, DROPPED: 24 };

// Del objeto Media de la lista al item de sección: la misma forma que
// las sugerencias de Para ti, más el progreso de la cuenta.
function miAniItem(m, progreso) {
  const it = paraTiItem(m, "");
  it.progreso = Math.max(0, Number(progreso) || 0);
  return it;
}

// Mapa inverso de los vínculos: id de AniList/MAL → url de la fuente.
// Se arma del inventario del almacén (claves "alId:") en cada uso —
// los vínculos cambian al vincular series nuevas.
function miAniAlRev() {
  const rev = {};
  try {
    const ks = (typeof kino.storage === "object" && kino.storage &&
      typeof kino.storage.keys === "function") ? (kino.storage.keys() || []) : [];
    for (let i = 0; i < ks.length; i++) {
      const k = String(ks[i] || "");
      if (k.indexOf("alId:") !== 0) continue;
      const v = getJson(k, null);
      if (!v) continue;
      const url = k.slice(5);
      if (v.al) rev["a" + v.al] = url;
      if (v.mal) rev["m" + v.mal] = url;
    }
  } catch (e) { log("mi anilist rev: " + ((e && e.message) || e)); }
  return rev;
}

function miAniUrl(it, rev) {
  return rev["a" + it.id] || (it.mal ? rev["m" + it.mal] : "") || "";
}

// Trae la MediaListCollection de la cuenta (pública, sin login) y la
// guarda por estado con tope por sección: el almacén es de 256 KB y
// las bibliotecas pueden ser enormes — se guardan las más recientes
// y el total queda dicho en cada sección.
async function miAniComputar(forzar) {
  const nombre = String(getJson("miAniUser", "") || "").trim().slice(0, 64);
  if (!nombre) return { err: "sin-usuario" };
  const cache = getJson("miAniList", null);
  const edad = cache ? Date.now() - (cache.ts || 0) : Infinity;
  if (!forzar && cache && cache.pv === 1 && cache.nombre === nombre &&
    cache.listas && edad < MIANI_TTL) return cache;
  let j = null;
  try {
    j = await paraTiJson("query ($u: String) { MediaListCollection(userName: $u, " +
      "type: MANGA, sort: [UPDATED_TIME_DESC]) { lists { entries { status progress " +
      "media { " + PARA_CAMPOS + " } } } } }", { u: nombre });
  } catch (e) {
    // Sin el sort la lista es la misma; solo pierde el orden de
    // recencia. Cubre cuentas/respuestas que rechacen el argumento.
    log("mi anilist sin sort: " + ((e && e.message) || e));
    j = await paraTiJson("query ($u: String) { MediaListCollection(userName: $u, " +
      "type: MANGA) { lists { entries { status progress media { " + PARA_CAMPOS +
      " } } } } }", { u: nombre });
  }
  const lists = (j && j.data && j.data.MediaListCollection &&
    j.data.MediaListCollection.lists) || [];
  // Las listas llegan partidas (una por estado, a veces varias si la
  // cuenta las separa): se juntan por estado y sin repetir serie.
  const porEstado = {};
  // v0.4.67 — EL PANEL DE NÚMEROS: los capítulos registrados de toda
  // la cuenta, contados aquí mismo con los datos que ya bajamos.
  let capsLeidos = 0;
  for (let i = 0; i < lists.length; i++) {
    const ents = (lists[i] && lists[i].entries) || [];
    for (let k = 0; k < ents.length; k++) {
      const en = ents[k];
      const m = en && en.media;
      if (!m || !m.id || !en.status) continue;
      const st = String(en.status);
      if (!porEstado[st]) porEstado[st] = { arr: [], visto: {} };
      if (porEstado[st].visto[m.id]) continue;
      porEstado[st].visto[m.id] = 1;
      capsLeidos += Math.max(0, parseInt(en.progress, 10) || 0);
      porEstado[st].arr.push(miAniItem(m, en.progress));
    }
  }
  const arma = function (topes) {
    const listas = {};
    const totales = {};
    for (let i = 0; i < MIANI_ESTADOS.length; i++) {
      const st = MIANI_ESTADOS[i][0];
      const grp = porEstado[st];
      totales[st] = grp ? grp.arr.length : 0;
      listas[st] = grp ? grp.arr.slice(0, topes[st] || 24) : [];
    }
    return { pv: 1, ts: Date.now(), nombre: nombre, listas: listas, totales: totales, caps: capsLeidos };
  };
  // v0.4.61 — TODA la lista: los topes de cada sección crecen con sus
  // «Cargar más» y se guardan aparte, así sobreviven al refresco.
  const topesDe = function () {
    const extra = getJson("miAniTopes", null);
    const t = { CURRENT: MIANI_TOPES.CURRENT, COMPLETED: MIANI_TOPES.COMPLETED,
      PLANNING: MIANI_TOPES.PLANNING, PAUSED: MIANI_TOPES.PAUSED, DROPPED: MIANI_TOPES.DROPPED };
    if (extra && typeof extra === "object") {
      for (const st in t) {
        const n = parseInt(extra[st], 10);
        if (isFinite(n) && n > t[st]) t[st] = n;
      }
    }
    return t;
  };
  let dato = arma(topesDe());
  if (!setJson("miAniList", dato)) {
    // Almacén lleno: recorte de emergencia (menos series por estado).
    dato = arma({ CURRENT: 24, COMPLETED: 24, PLANNING: 12, PAUSED: 12, DROPPED: 12 });
    if (!setJson("miAniList", dato)) log("mi anilist sin guardar: almacén lleno");
  }
  return dato;
}

// Las cinco colecciones vivas: solo lo VINCULADO entra (lo demás se
// queda en Mi AniList hasta vincularlo); cada sincronización las
// REEMPLAZA completas y las colecciones manuales quedan intactas.
function miAniSyncColecciones(dato) {
  const rev = miAniAlRev();
  const cs = cols();
  let vin = 0, sin = 0;
  for (let i = 0; i < MIANI_ESTADOS.length; i++) {
    const st = MIANI_ESTADOS[i][0];
    const nomCol = MIANI_ESTADOS[i][3];
    const arr = (dato && dato.listas && dato.listas[st]) || [];
    const items = {};
    for (let k = 0; k < arr.length; k++) {
      const it = arr[k];
      const url = miAniUrl(it, rev);
      if (!url) { sin++; continue; }
      items[url] = { url: url,
        title: String(alTitulo(it) || it.romaji || it.english || "").slice(0, 160),
        poster: it.cover || "", ts: Date.now() };
      vin++;
    }
    cs[nomCol] = { ts: Date.now(), items: items };
  }
  return { ok: setJson("cols", cs), vinculadas: vin, sin: sin };
}

// La base de gustos de la cuenta para «Para ti»: SOLO se usa cuando
// el plugin no tiene nada propio — leyendo pesa más que lo completado.
function miAniBaseParaTi() {
  const cache = getJson("miAniList", null);
  if (!cache || !cache.listas) return [];
  const out = [];
  const mete = function (arr, peso, tope) {
    if (!Array.isArray(arr)) return;
    for (let i = 0; i < arr.length && i < tope && out.length < 12; i++) {
      const it = arr[i];
      if (!it || !it.id) continue;
      out.push({ al: it.id,
        title: alTitulo(it) || it.romaji || it.english || "", peso: peso });
    }
  };
  mete(cache.listas.CURRENT, 3, 8);
  mete(cache.listas.COMPLETED, 2, 6);
  return out;
}

// La tarjeta de una serie de la cuenta: portada, título y su estado —
// «✓» si ya está en la fuente del plugin, «Sin vincular» si toca
// buscarla (el toque abre la vinculación de siempre).
function miAniCard(it, rev) {
  const titulo = alTitulo(it) || it.romaji || it.english || "";
  const url = miAniUrl(it, rev);
  const caps = it.caps ? (" de " + it.caps) : "";
  const etiq = it.progreso ? ("Cap. " + it.progreso + caps)
    : (it.caps ? (it.caps + " caps") : "En tu lista");
  const etiqEn = it.progreso ? ("Ch. " + it.progreso + caps)
    : (it.caps ? (it.caps + " ch.") : "On your list");
  return { type: "Card", key: "ma-" + it.id, flush: true,
    onTap: { event: "miAniAbrir", arg: String(it.id) },
    children: [
      { type: "Image", url: it.cover || "", aspect: "2:3", fit: "cover", focus: "top", alt: titulo, altEn: titulo,

        fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
          children: [{ type: "Icon", name: "list", color: "muted" }] } },
    ].concat([textoTitulo(titulo)]).concat([{ type: "Text",
      text: (url ? "✓ " : "Sin vincular · ") + etiq,
      textEn: (url ? "✓ " : "Unlinked · ") + etiqEn,
      style: "caption", maxLines: 1, color: "muted", padding: 8 }]),
  };
}

// La pantalla Mi AniList: sin nombre de usuario, la configuración
// honesta (escribirlo o tomarlo de AniTrack); con nombre, las
// secciones por estado de todo lo leído y tenido en la cuenta.
function miAniTree(dato) {
  const nombre = String(getJson("miAniUser", "") || "").trim();
  if (!nombre) {
    return { type: "Scaffold",
      appBar: { type: "AppBar", key: "barMiAni", title: "Mi AniList", titleEn: "My AniList",
        leading: { type: "IconButton", key: "backMiAni", icon: "arrow_back",
          labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
        actions: [] },
      body: { type: "SingleChildScrollView", key: "miAniCfg", children: [{ type: "Column", children: [
        { type: "Text", text: "Las listas de cada cuenta de AniList son públicas: con solo tu nombre de usuario, aquí aparece todo lo que lees y tienes — sin iniciar sesión. Si ya usas el plugin AniTrack con sesión, también puedo tomar tu nombre de ahí.",
          textEn: "Every AniList account's lists are public: with just your username, everything you read and have appears here — no login needed. If you already use the AniTrack plugin signed in, I can take your name from there too.",
          style: "caption", color: "muted", padding: 16 },
        { type: "Form", key: "miAniForm", onSubmitted: "miAniUser", gap: 8, padding: 16, children: [
          { type: "TextField", key: "alUser",
            labelText: "Tu nombre de usuario de AniList", labelTextEn: "Your AniList username",
            hintText: "El de la dirección de tu perfil", hintEn: "The one in your profile address",
            required: true },
          { type: "ElevatedButton", icon: "search", labelText: "Traer mi lista",
            labelTextEn: "Bring my list", submit: true },
        ] },
        { type: "Column", padding: 16, children: [
          { type: "ElevatedButton", key: "miAniDeAt", icon: "sync",
            labelText: "Tomar mi nombre de AniTrack", labelTextEn: "Take my name from AniTrack",
            onPressed: "miAniDeAnitrack" },
        ] },
      ] }] } };
  }
  if (!dato || !dato.listas) {
    return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
      { type: "CircularProgressIndicator" },
      { type: "Text", text: "Cargando tu lista de AniList…", textEn: "Loading your AniList…", color: "muted" },
      { type: "ElevatedButton", key: "miAniRe", icon: "refresh",
        labelText: "Reintentar", labelTextEn: "Retry", onPressed: "miAniRefrescar" },
    ] };
  }
  const sync = !!getJson("miAniSync", false);
  const rev = miAniAlRev();
  // v0.4.67 — EL PANEL DE NÚMEROS: lo que la cuenta dice en total.
  const stTotal = MIANI_ESTADOS.reduce(function (a, e) { return a + ((dato.totales && dato.totales[e[0]]) || 0); }, 0);
  const stCaps = Math.max(0, parseInt(dato.caps, 10) || 0);
  const secciones = [];
  for (let i = 0; i < MIANI_ESTADOS.length; i++) {
    const st = MIANI_ESTADOS[i][0];
    const arr = dato.listas[st] || [];
    if (!arr.length) continue;
    const total = (dato.totales && dato.totales[st]) || arr.length;
    secciones.push({ type: "Row", padding: 16, gap: 8, children: [
      { type: "Text", text: MIANI_ESTADOS[i][1], textEn: MIANI_ESTADOS[i][2], style: "h3" },
      { type: "Badge", text: String(total) },
    ] });
    secciones.push({ type: "ListView", key: "miAni-" + st,
      columns: { compact: 3, medium: 4, expanded: 6 },
      items: arr.map(function (it) { return miAniCard(it, rev); }) });
    if (total > arr.length) {
      secciones.push({ type: "Text",
        text: "Mostrando " + arr.length + " de " + total + ".",
        textEn: "Showing " + arr.length + " of " + total + ".",
        style: "caption", color: "muted", padding: 16 });
      // v0.4.61 — TODA la lista, a pedidos de 60: cada toque trae el
      // siguiente tramo de ESA sección (la lista completa vive en
      // AniList; aquí se guarda lo que la persona pidió ver).
      secciones.push({ type: "ElevatedButton", key: "miAniMore-" + st,
        icon: "expand_more",
        labelText: "Cargar más (" + (total - arr.length) + ")",
        labelTextEn: "Load more (" + (total - arr.length) + ")",
        onPressed: { event: "miAniMore", arg: st } });
    }
  }
  return { type: "Scaffold",
    appBar: { type: "AppBar", key: "barMiAni",
      title: "Mi AniList · " + nombre, titleEn: "My AniList · " + nombre,
      leading: { type: "IconButton", key: "backMiAni", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [{ type: "IconButton", key: "miAniRe", icon: "refresh",
        labelText: "Actualizar", labelTextEn: "Refresh", onPressed: "miAniRefrescar" }] },
    body: { type: "SingleChildScrollView", key: "miAniBody", children: [{ type: "Column", children: [
      { type: "Text", text: "Todo lo que lees y tienes en tu cuenta de AniList, por estado. Lo con ✓ abre directo; lo nuevo se toca y se busca en tu fuente.",
        textEn: "Everything you read and have in your AniList account, by status. ✓ opens directly; tap what's new to find it in your source.",
        style: "caption", color: "muted", padding: 16 },
      { type: "Card", key: "miAniStats", flush: true, children: [{ type: "Row", padding: 16, gap: 12, children: [
        { type: "Icon", name: "bar_chart", color: "muted" },
        { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
          { type: "Text", text: "Tu cuenta en números", textEn: "Your account in numbers", style: "h4" },
          { type: "Text", text: "En tus listas: " + stTotal + " mangas · " + stCaps + " capítulos leídos (según tu cuenta de AniList).",
            textEn: "In your lists: " + stTotal + " mangas · " + stCaps + " chapters read (per your AniList account).",
            style: "caption", color: "muted" },
        ] },
      ] }] },
      { type: "Card", key: "miAniSyncCard", flush: true,
        onTap: { event: "miAniSync" },
        children: [{ type: "Row", padding: 16, gap: 12, children: [
          { type: "Icon", name: sync ? "check" : "sync", color: "muted" },
          { type: "Column", flex: 1, gap: 4, crossAxisAlignment: "start", children: [
            { type: "Text", text: sync ? "Colecciones vivas: activadas" : "Colecciones vivas",
              textEn: sync ? "Live collections: on" : "Live collections", style: "h4" },
            { type: "Text", text: sync
                ? "Cinco colecciones (Leyendo, Completados, Por leer, En pausa, Abandonados) se mantienen solas con lo vinculado de tu cuenta. Toca para actualizarlas ahora."
                : "Activa cinco colecciones que se mantienen solas al día con tu cuenta de AniList — solo con las series ya vinculadas.",
              textEn: sync ? "Five collections (Reading, Completed, Planning, Paused, Dropped) keep themselves up to date with what's linked from your account. Tap to update them now."
                : "Turn on five collections that keep themselves up to date with your AniList account — linked series only.",
              style: "caption", color: "muted" },
          ] },
        ] }] },
      // v0.4.66 — el lote: vincular en tandas las series sin ✓ con
      // el rastreador multi-fuente en modo silencioso (solo lo cierto).
      { type: "Column", padding: 16, gap: 8, children: [
        { type: "Text",
          text: "«Vincular las que pueda» recorre tus series sin ✓ y busca su identidad cierta (id de AniList en MangaDex o título exacto) en las fuentes, en tandas de 8.",
          textEn: "“Link what it can” goes through your unlinked series and finds their certain identity (AniList id on MangaDex or exact title) across sources, in batches of 8.",
          style: "caption", color: "muted" },
        { type: "ElevatedButton", key: "miAniLoteBtn", icon: "link",
          labelText: "Vincular las que pueda", labelTextEn: "Link what it can",
          onPressed: { event: "miAniLote" } },
      ] },
      secciones.length ? null : { type: "Text",
        text: "Tu lista está vacía o no pude leerla: toca actualizar arriba.",
        textEn: "Your list is empty or I could not read it: tap refresh above.",
        color: "muted", padding: 16 },
    ].filter(Boolean).concat(secciones) }] } };
}

// v0.4.12 — VINCULACIÓN A MANO: los títulos de AniList son los
// oficiales (inglés/romaji) y casi nunca coinciden con el título en
// español que pone cada fuente. Esta pantalla (ruta "vincular") abre
// al tocar una serie de AniList: abajo se elige la fuente, se busca
// con el título TAL COMO LO MUESTRA la fuente y al tocar una serie
// se guarda el vínculo "alId:<url>" con los ids de AniList/MAL.
// Desde entonces cada capítulo leído se registra exacto — la
// persona es la que confirma cuál es la serie, nunca un parecido.
function vinCard(it, i) {
  const img = {
    type: "Image", url: it.poster || "", aspect: "2:3",
    fit: "cover", focus: "top",
    alt: it.title, altEn: it.title,
    fallback: { type: "Column", padding: 16, crossAxisAlignment: "center",
      children: [{ type: "Icon", name: "list", color: "muted" }] },
  };
  return {
    type: "Card", key: "vin-" + i, flush: true,
    onTap: { event: "vinPick", arg: String(i) },
    children: [img].concat([textoTitulo(it.title)])
      // v0.4.65 — cada tarjeta dice de qué fuente es la serie: con el
      // rastreador multi-fuente conviven resultados de varios sitios en
      // la misma pantalla y la persona debe saber cuál toca.
      .concat(it.fuente ? [{ type: "Text",
        text: "En " + fuentePorId(String(it.fuente)).nombre,
        textEn: "On " + fuentePorId(String(it.fuente)).nombre,
        style: "caption", maxLines: 1, color: "muted", padding: 8 }] : []),
  };

}

function vincularTree() {
  const v = getJson("vin", null);
  if (!v || typeof v !== "object" || !v.al) {
    return { type: "Column", padding: 32, gap: 12, crossAxisAlignment: "center", children: [
      { type: "Text", text: "Vuelve a la sección de AniList y toca la serie para vincularla.",
        textEn: "Go back to the AniList section and tap the series to link it.",
        color: "muted" },
    ] };

  }
  const fSel = fuentePorId(String(v.fuente || fuenteActiva().id));
  const res = Array.isArray(v.res) ? v.res : [];
  const esc = (s) => String(s || "").slice(0, 60);
  return {
    type: "Scaffold",
    appBar: { type: "AppBar", key: "barVin", title: "Vincular con AniList", titleEn: "Link to AniList",
      leading: { type: "IconButton", key: "backFromVin", icon: "arrow_back",
        labelText: "Atrás", labelTextEn: "Back", onPressed: { event: "popBack" } },
      actions: [] },
    body: { type: "SingleChildScrollView", key: "vinBody", children: [{
      type: "Column", children: [
        { type: "Text", text: "En AniList: «" + esc(v.titulo) + "»", textEn: "On AniList: “" + esc(v.titulo) + "”", padding: 16 },
        v.linked
          ? { type: "Text", text: "✓ Vinculada: «" + esc(v.linkedTitle) + "». Toca otra serie si quieres cambiarla.",
              textEn: "✓ Linked: “" + esc(v.linkedTitle) + "”. Tap another series to change it.",
              color: "muted", padding: 16 }
          : { type: "Text", text: "Todavía sin vincular.", textEn: "Not linked yet.", color: "muted", padding: 16 },
        { type: "Text",
          text: "Cada capítulo que leas de la serie vinculada se registra exacto en AniList y MAL.",
          textEn: "Every chapter you read of the linked series is tracked exactly on AniList and MAL.",
          style: "caption", color: "muted", padding: 16 },
      ].concat((v.mdSegura && v.mdSegura.url && !v.linked)
        ? [{ type: "Card", key: "vinMdSegura", flush: true,
             onTap: { event: "vinAbrirMD" },
             children: [
               { type: "Text", text: "✓ MangaDex la tiene: «" + String(v.mdSegura.title || "").slice(0, 60) + "»",
                 textEn: "✓ MangaDex has it: “" + String(v.mdSegura.title || "").slice(0, 60) + "”",
                 padding: 12 },
               { type: "Text", text: "Verificada por id exacto de AniList: toca para abrirla ya vinculada.",
                 textEn: "Verified by exact AniList id: tap to open it already linked.",
                 style: "caption", color: "muted", padding: 12 },
             ] }]
        : []).concat([
        { type: "Row", gap: 8, padding: 16, children: [
          catDrop("Buscar en", "vinFuente", FUENTES.map((x) => [x.id, x.nombre]), fSel.id, "vinFuente"),
        ] },
        { type: "Form", key: "vinForm", onSubmitted: "vinBuscar", gap: 8, padding: 16, children: [
          { type: "TextField", key: "vinQ", kind: "search", value: v.q || "",
            labelText: "Título en " + fSel.nombre, labelTextEn: "Title on " + fSel.nombre,
            hintText: "Tal como aparece en la fuente", hintEn: "As shown on the source" },
          { type: "ElevatedButton", icon: "search", labelText: "Buscar", labelTextEn: "Search", submit: true },
        ] },
        res.length
          ? { type: "ListView", key: "vinGrid",
              columns: { compact: 3, medium: 4, expanded: 6 },
              items: res.map((it, i) => vinCard(it, i)) }
          : { type: "Text",
              text: "Toca una serie para vincularla. Si no aparece, prueba otro título u otra fuente.",
              textEn: "Tap a series to link it. If it does not show up, try another title or source.",
              color: "muted", padding: 16 },
      ]) }] },
  };
}

// v0.4.2 — Título normalizado para comparar (minúsculas, sin
// acentos, solo letras y números): el mismo criterio que usa
// AniTrack para emparejar series.
function normTituloMD(s) {
  // v0.8.13 — LOS TONOS DEL PINYIN (la lección de «Juese Daolü Dou
  // Shuo Wu Huang Tizhi Wudi»: AniList guarda manhuas chinos con su
  // romanización y a veces lleva tonos). Igual que AniTrack 0.15.17.
  const conA = "áàäâãāăǎ" + "éèëêēĕě" + "íìïîīǐ" + "óòöôõōŏǒ" + "úùüûūŭǔ" + "ǖǘǚǜ" + "ñçńǹň";
  const sinA = "aaaaaaaa" + "eeeeeee" + "iiiiii" + "oooooooo" + "uuuuuuu" + "uuuu" + "nncnn";
  const t = String(s || "").toLowerCase();
  let out = "";
  for (let i = 0; i < t.length; i++) {
    const j = conA.indexOf(t[i]);
    out += j >= 0 ? sinA[j] : t[i];
  }
  return out.replace(/[^a-z0-9]+/g, " ").trim();
}

// Busca en MangaDex (por título, en cualquier idioma — guarda
// títulos en español) los ids de AniList y MAL de una serie, y los
// guarda en el almacén para no repetir la búsqueda. Solo devuelve ids
// si el parecido es claro: ante la duda, nada — AniTrack seguirá con
// su búsqueda por título, como siempre, y nunca se marca una serie
// equivocada.
// Título sin los adornos que ponen las fuentes al final — «(Sin
// Censura)», «(Novela)»… — para buscar en MangaDex como la guarda la
// gente: solo se usa como reintento, el título tal cual va primero.
function tituloLimpioMD(t) {
  let s = String(t || "").trim();
  let antes = "";
  while (antes !== s) {
    antes = s;
    s = s.replace(/\s*\([^()]{1,40}\)\s*$/, "").trim();
  }
  return s;
}

async function idsPorTitulo(titulo) {
  const clave = "idsMd:" + titulo.slice(0, 80);
  const cache = getJson(clave, null);
  if (cache && (cache.al || cache.mal)) return cache;
  if (cache && cache.fallo && Date.now() - cache.fallo < 6 * 3600000) return null;
  try {
    const j = await mdJson("/manga?limit=5&title=" + encodeURIComponent(titulo)
      + "&contentRating[]=safe&contentRating[]=suggestive&contentRating[]=erotica&contentRating[]=pornographic");
    const datos = (j && j.data) || [];
    const q = normTituloMD(titulo);
    if (!q) return null;
    let mejor = null, mejorP = 0, empate = false;
    for (let i = 0; i < datos.length; i++) {
      const m = datos[i];
      if (!m || !m.attributes) continue;
      const a = m.attributes;
      const nombres = Object.keys(a.title || {}).map((k) => a.title[k])
        .concat((a.altTitles || []).map((o) => o && Object.keys(o).length ? o[Object.keys(o)[0]] : ""));
      let p = 0;
      for (let t = 0; t < nombres.length; t++) {
        const nt = normTituloMD(nombres[t]);
        if (!nt) continue;
        if (nt === q) { p = 3; break; }
        if (nt.length >= 10 && q.length >= 10 && (nt.indexOf(q) >= 0 || q.indexOf(nt) >= 0)) p = Math.max(p, 2);
      }
      if (p > mejorP) { mejorP = p; mejor = m; empate = false; }
      else if (p > 0 && p === mejorP) empate = true;
    }
    if (mejor && mejorP >= 2 && !empate) {
      const Lk = (mejor.attributes && mejor.attributes.links) || {};
      const idDe = (v) => { const mm = String(v || "").match(/(\d+)\D*$/); return mm ? parseInt(mm[1], 10) : 0; };
      const ids = { al: idDe(Lk.al), mal: idDe(Lk.mal) };
      if (ids.al || ids.mal) {
        setJson(clave, ids);
        log("ids de MangaDex para «" + titulo.slice(0, 40) + "»: al " + ids.al + ", mal " + ids.mal);
        return ids;
      }
      // v0.4.91 — hallazgo SIN enlaces: la serie calzó por nombre pero
      // su ficha no trae al/mal. Sus OTROS nombres (inglés, original,
      // romaji) viajan al aviso de AniTrack, que los probará en AniList.
      // Sin ids no hay cache que valga: solo pasa en caminos de fracaso.
      const aM = mejor.attributes || {};
      const q2 = normTituloMD(titulo);
      const nombres = [];
      const empujaN = (v) => {
        const s = String(v || "").trim().slice(0, 120);
        if (!s || s.length < 2 || s === titulo) return;
        const nq = normTituloMD(s);
        if (nq && nq === q2) return;
        for (let c = 0; c < nombres.length; c++) {
          if (nombres[c] === s) return;
          const nc = normTituloMD(nombres[c]);
          if (nq && nc && nq === nc) return;
        }
        if (nombres.length < 4) nombres.push(s);
      };
      Object.keys(aM.title || {}).forEach((k) => empujaN(aM.title[k]));
      (aM.altTitles || []).forEach((o) => { if (o && Object.keys(o).length) empujaN(o[Object.keys(o)[0]]); });
      if (nombres.length) return { al: 0, mal: 0, nombres: nombres };
    }
    setJson(clave, { fallo: Date.now() });
  } catch (e) {
    log("ids MangaDex: " + ((e && e.message) || e));
  }
  return null;
}

// v0.4.11 — mapa de títulos de traductor: cada fuente en español pone
// sus propios títulos («La Academia está condenada», «El regreso del
// genio despreciado»…) y esos nombres no existen en AniList, MAL ni
// MangaDex, aunque las series sí estén allí con su nombre original.
// Este mapa se armó verificando serie por serie la identidad real de
// cada una y sus ids exactos; solo entra lo comprobado: ante la duda,
// una serie no entra y AniTrack sigue con su búsqueda por título —
// nunca se marca una serie equivocada.
const IDS_ESPECIALES = {
  "La Academia está condenada": { al: 0, mal: 172907 },
  "Conquistando La Academia Con Solo Un Cuchillo De Sashimi": { al: 184502, mal: 174162 },
  "El regreso del genio despreciado": { al: 170554, mal: 165084 },
  "Las amigas de mi madrastra": { al: 119648, mal: 0 },
  "Obligado a ser Demonio Celestial": { al: 198252, mal: 0 },
};
// Series de título tan largo que el propio sitio lo corta: se casan por
// prefijo, y el prefijo es lo bastante largo para no confundirse con
// otra serie.
const PREFIJOS_ESPECIALES = [
  { p: "Hazure Skill Soine ga Kakuseishi", ids: { al: 175861, mal: 0 } },
];
function idsEspeciales(titulo, limpio) {
  const t = String(titulo || "").trim();
  const l = String(limpio || "").trim();
  let e = IDS_ESPECIALES[t] || IDS_ESPECIALES[l];
  if (!e) {
    const tl = t.toLowerCase();
    const ll = l.toLowerCase();
    for (const k in IDS_ESPECIALES) {
      if (k.toLowerCase() === tl || k.toLowerCase() === ll) { e = IDS_ESPECIALES[k]; break; }
    }
  }
  if (!e) {
    for (let i = 0; i < PREFIJOS_ESPECIALES.length; i++) {
      const pref = PREFIJOS_ESPECIALES[i].p;
      if (t.slice(0, pref.length) === pref || l.slice(0, pref.length) === pref) { e = PREFIJOS_ESPECIALES[i].ids; break; }
    }
  }
  if (e) log("ids del mapa para «" + t.slice(0, 40) + "»: al " + (e.al || 0) + ", mal " + (e.mal || 0));
  return e || null;
}

// Aviso de progreso a AniTrack por la puerta "manga" del protocolo
// entre plugins (Kino 0.9.81+; MangaTrack declara la puerta en
// enhancements["20"], invisible para los Kino viejos). Cada capítulo
// que abre la persona se le cuenta a AniTrack, que lo busca en
// AniList/MAL y lo marca en las listas. Si AniTrack no está o el Kino
// es anterior, no pasa nada: queda en el registro y el capítulo abre
// igual.
function avisarAnitrack(d, ch, fSer) {
  try {
    // v0.4.105 — las fuentes 18+ jamás se marcan en AniList/MAL: el
    // hentai no viaja a las listas de la persona.
    if (fSer && fSer.es18) return Promise.resolve(null);
    if (typeof kino.plugins !== "object" || !kino.plugins) return Promise.resolve(null);
    const titulo = ((d && d.meta && d.meta.title) || "").trim();
    const num = parseFloat(ch && ch.num);
    if (!titulo || !isFinite(num)) return Promise.resolve(null);
    const arg = { title: titulo.slice(0, 200), chapter: num, source: (fSer && fSer.id) || "" };
    if (d.meta.anilistId) arg.anilistId = d.meta.anilistId;
    if (d.meta.malId) arg.malId = d.meta.malId;
    // v0.4.91 — LOS OTROS NOMBRES: la ficha de MangaDex trae la serie en
    // todos sus idiomas (inglés, original, romaji). Viajan a AniTrack
    // (su 0.14.1) para que los pruebe en AniList cuando el título en
    // español no dé con nadie. Se deduplican aquí mismo; el puente de
    // idsPorTitulo puede sumar más abajo.
    const altsBrutas = (Array.isArray(d.meta.alts) ? d.meta.alts : [])
      .map((s) => String(s || "").trim().slice(0, 120));
    const altsMeta = [];
    for (let i = 0; i < altsBrutas.length && altsMeta.length < 4; i++) {
      const s = altsBrutas[i];
      if (!s || s.length < 2) continue;
      const ns = normTituloMD(s);
      let ya = false;
      for (let j = 0; j < altsMeta.length; j++) {
        if (altsMeta[j] === s) { ya = true; break; }
        const nj = normTituloMD(altsMeta[j]);
        if (ns && nj && nj === ns) { ya = true; break; }
      }
      if (!ya) altsMeta.push(s);
    }
    // v0.4.3 — vínculo AniList: si esta serie se vinculó desde la
    // sección de AniList, sus ids son exactos y no hace falta buscar
    // por título (prioridad: ids de la serie > vínculo > búsqueda).
    if (!arg.anilistId && !arg.malId) {
      const alV = getJson("alId:" + ((d && d.url) || ""), null);
      if (alV && (alV.al || alV.mal)) {
        if (alV.al) arg.anilistId = alV.al;
        if (alV.mal) arg.malId = alV.mal;
      }
    }
    // v0.4.2 — rescate de títulos en español: si la serie no viene de
    // MangaDex (sin ids), se buscan sus ids en MangaDex POR TÍTULO —
    // MangaDex guarda títulos en español (altTitles) y publica los
    // enlaces exactos a AniList y MAL de cada serie. Con esos ids el
    // registro es exacto, no un parecido de título.
    // v0.4.10 — segunda oportunidad: los adornos «(Sin Censura)» y
    // parecidos no los conoce MangaDex, pero el título limpio sí.
    const limpio = tituloLimpioMD(titulo);
    // v0.4.11 — mapa de títulos de traductor: si esta serie vive en
    // AniList y MAL con otro nombre, se usan sus ids verificados sin
    // más búsquedas (el vínculo de la sección AniList sigue mandando).
    const esp = (arg.anilistId || arg.malId) ? null : idsEspeciales(titulo, limpio);
    const idsP = esp
      ? Promise.resolve(esp)
      : (arg.anilistId || arg.malId) ? Promise.resolve(null) : idsPorTitulo(titulo)
      .then(function (ids) {
        if (ids || !limpio || limpio === titulo) return ids;
        return idsPorTitulo(limpio);
      });
    return idsP
      .then(function (ids) {
        if (ids && ids.al) arg.anilistId = ids.al;
        if (ids && ids.mal) arg.malId = ids.mal;
        // v0.4.91 — el puente halló la serie pero sin ids: sus otros
        // nombres se suman a los de la ficha (sin repetidos).
        const otros = (Array.isArray(ids && ids.nombres) ? ids.nombres : []);
        for (let i = 0; i < otros.length && altsMeta.length < 4; i++) {
          const s = String(otros[i] || "").trim().slice(0, 120);
          if (!s || s.length < 2) continue;
          let ya = false;
          for (let j = 0; j < altsMeta.length; j++) {
            if (altsMeta[j] === s) { ya = true; break; }
            const nj = normTituloMD(altsMeta[j]);
            const ns = normTituloMD(s);
            if (nj && ns && nj === ns) { ya = true; break; }
          }
          if (!ya) altsMeta.push(s);
        }
        if (altsMeta.length) arg.alts = altsMeta.slice(0, 3);
        return kino.plugins.call("anitrack", "markChapter", arg);
      })
      .then(function (r) {
        if (!r || r.marked !== true) {
          const motivo = (r && r.reason) || "";
          if (motivo === "sin-sesion") return "AniTrack no tiene sesión: entra a sus Ajustes e inicia sesión para registrar lo que lees.";
          if (motivo === "no-encontrada") return "AniTrack no encontró «" + titulo.slice(0, 60) + "» en AniList ni en MAL: este capítulo no se marcó.";
          if (motivo) return "AniTrack no registró el capítulo (" + motivo + ").";
          return null;
        }
        if (r.dup) return null;   // ya estaba (releído o más adelante): silencio
        return "✓ Cap. " + num + " de «" + String(r.title || titulo).slice(0, 40) + "» registrado en " + (r.where || "AniList") + ".";
      })
      .catch(function (e) {
        const code = (e && e.code) || "";
        log("anitrack " + code + ": " + ((e && e.message) || e));

        if (code === "provider_missing" && !getJson("avisoAnitrackFalta", 0)) {
          setJson("avisoAnitrackFalta", 1);
          return "AniTrack no está instalado o está apagado: el capítulo no quedó registrado en tus listas.";
        }
        // v0.4.59 — nunca más un fallo mudo: si la puerta rechaza el
        // aviso (not_declared, bad_input, rate_limited, timeout…), la
        // persona se entera de que el capítulo no quedó registrado —
        // el porqué exacto queda en el Registro (log "anitrack <código>").
        return "AniTrack no registró este capítulo (detalle en su Registro).";
      });
  } catch (e) {
    log("anitrack aviso: " + ((e && e.message) || e));
    return Promise.resolve(null);
  }
}

// Abre en el lector el capítulo idx de la ventana actual del detalle:
// descarga las páginas, las mide y guarda el historial con su índice

// ABSOLUTO (capStart + idx) para que "Continuar" y las marcas ✓
// funcionen sin importar desde qué ventana se leyó.
async function abrirCapitulo(d, idx, conRuta, retomar) {
  const ch = d.chapters[idx];
  const fSer = fuenteDeUrl(d.url) || fuenteActiva();
  // El registro en AniList/MAL corre en PARALELO con la descarga de las
  // páginas: se dispara ya y se recoge al final, así el capítulo no
  // espera por él.
  const avisoAnitrack = avisarAnitrack(d, ch, fSer);
  let images = [];
  // v0.4.105 — las 18+: cada casa trae su lector propio (Hitomi con su
  // API y gg.js, TMO con su reader, NHentai con sus miniaturas, y
  // ExHentai con mpv + imagedispatch, que ya trae medidas).
  if (fSer.es18) {
    if (fSer.id === "hitomi") images = await hnImages(ch.url);
    else if (fSer.id === "tmohentai") images = await thImages(ch.url);
    else if (fSer.id === "nhentaito") images = await nnImages(ch.url);
    else images = await exImages(ch.url);
  } else if (fSer.id === "mangadex") {
    images = await mdImages(ch.url);
  } else if (fSer.id === "inmanga") {
    images = await imImages(ch.url);
  } else if (fSer.id === "manhwaweb") {
    images = await mwImages(ch.url);
  } else if (fSer.id === "mangaball") {
    images = await mbImages(ch.url);
  } else if (fSer.id === "shademanga") {
    images = await smImages(ch.url);
  } else if (fSer.id === "zonatmo") {
    images = await ztImages(ch.url);
    // v0.8.19 — la sonda del capítulo fantasma: si el CDN de la casa
    // anuncia páginas pero las sirve vacías (subida rota en su
    // servidor), el aviso honesto en vez del lector pintando negro.
    if (images && images.length && typeof images[0] === "string") {
      if (await ztSondaRoto(images[0])) {
        log("ZT capítulo fantasma en " + ch.url + " (" + images.length + " páginas anunciadas, CDN vacío)");
        return { toast: "ZonaTMO anuncia " + images.length + " páginas pero su servidor las entrega vacías: este capítulo está roto en la casa (no es tu conexión ni el plugin). Prueba otro capítulo o lee la serie en otra fuente." };
      }
    }
  } else if (fSer.id === "zonatmoorg") {
    // v0.8.20 — el lector del espejo vivo (sin sonda: el vacío del CDN
    // era cosa del .to congelado; aquí un capítulo sin páginas se
    // confiesa solo con el aviso de «sin páginas» de siempre).
    images = await zoImages(ch.url);
  } else {
    const html = await getHtmlDe(fSer, ch.url);
    images = readerImagesDe(fSer, html);
    // v0.4.8 — un capítulo +18 de LectorXd con aviso pero sin imágenes:
    // ese capítulo sí está cerrado de verdad; mensaje honesto en vez de
    // un fallo mudo.
    if (!images.length && fSer.id === "lectorxd" && /contenido para adultos/i.test(html)) {
      log("LX capítulo +18 sin imágenes servidas: " + ch.url);
      return { toast: "Este capítulo es +18 y LectorXd no entregó sus imágenes: ese sí necesita cuenta en el sitio." };
    }
  }
  if (!images.length) return null;
  images = images.map((x) => (typeof x === "string" ? { url: x } : x));
  // v0.4.30 — el gran cambio del lector: los capítulos con muro
  // (ManhwaWeb y Mangas.in) ya no se miden con peticiones sueltas —
  // sus PÁGINAS se bajan enteras con presentación y se guardan
  // convertidas («pgd:»); las dimensiones salen de los mismos bytes.
  // La primera tanda sale con el capítulo; las demás llegan solas al
  // acercarse la persona al final (o con «Bajar más páginas»). Solo
  // si el muro niega hasta la primera tanda se cae a la medición de
  // siempre, para que la nota honrada sepa decir cuál fue el motivo.
  const muro = fSer.id === "mangasin" ? "MS" : (fSer.id === "manhwaweb" ? "MW" : (fSer.id === "mangaball" ? "MB" : null));
  let pend = 0;
  let muroSt = null;
  if (muro) {
    muroLimpiaPaginas(images);
    const st = await muroConvierte(images, 0, MURO_PAG_BATCH, muro);
    muroSt = st;
    if (!st.conv) await medirImagenes(images, 6000);
    pend = 0; // sin temporizador de medición: ahora se convierte, no se mide
    log("capítulo " + ch.num + " listo: " + images.length + " páginas, " + st.conv + " dibujables, " + st.neg + " negadas"
      + (st.grande.length ? ", " + st.grande.length + " muy grandes" : ""));
  } else if (fSer.id === "hitomi") {
    // v0.4.115 — hitomi SIN medición: el CDN (gold-usergeneratedcontent)
    // responde 503 a la avalancha de medición (12 paralelos por lote, hasta
    // 50 por capítulo) y ese bloqueo luego le llega AL DIBUJO mismo (por
    // eso pintaban algunas páginas y otras quedaban grises). Las páginas
    // viajan con ratioGuia y su relación sale sola cuando Kino baja la
    // imagen; el temporizador de medición queda apagado (pend = 0).
    pend = 0;
    log("capítulo " + ch.num + " listo: " + images.length + " páginas, sin medir (el CDN de hitomi niega la avalancha)");
  } else {
    await medirImagenes(images, 9000);
    pend = images.filter((im) => !(im.w > 0 && im.h > 0)).length;
    log("capítulo " + ch.num + " listo: " + images.length + " páginas, " + pend + " sin medir");
  }
  // v0.4.19 — una vez por hora, el diagnóstico que separa las causas del
  // lector en blanco: ¿el sitio de Mangas.in sirve sus imágenes a un
  // pedido SIN presentarse (como el pintor de pantalla de Kino)? Lo que
  // diga el Registro de ESTA prueba es la evidencia para el reporte.
  if (fSer.id === "mangasin") {
    msDiagPresentacion(fSer, "imagen del capítulo", images[0] && images[0].url);
    msDiagPresentacion(fSer, "portada", (d.meta && d.meta.poster) || msCover(msSlugDe(d.url)));
  }
  // v0.4.28 — ManhwaWeb con el mismo diagnóstico: ¿sus imágenes se
  // sirven a un pedido sin presentarse (el pintor de Kino)? Lo que diga
  // el Registro desde el TELÉFONO decide si el lector puede dibujar o
  // si la ventanita es el camino (desde el servidor de pruebas, el
  // filtro de img1mw/img2mw niega el paso).
  if (fSer.id === "manhwaweb") {
    msDiagPresentacion(fSer, "imagen del capítulo", images[0] && images[0].url, "mwDiag");
  }
  // Historial: el último capítulo abierto de la serie (para
  // "Seguir leyendo", el botón "Continuar" y las marcas de leído).
  const h = hist();
  h[d.url] = { url: ch.url, num: ch.num, idx: (d.capStart || 0) + idx, ts: Date.now(),
    title: (d.meta && d.meta.title) || "", poster: (d.meta && d.meta.poster) || "" };
  const hk = Object.keys(h);
  if (hk.length > 100) { hk.sort((a, b) => (h[b].ts || 0) - (h[a].ts || 0));
    for (let i = 100; i < hk.length; i++) delete h[hk[i]]; }
  setJson("hist", h);
  syncPushHist();
  // v0.4.53 — el historial también sube a la nube, con FRENO: como
  // máximo una subida cada 15 minutos al abrir capítulos (para no
  // martillar al bot con capítulo tras capítulo); «Sincronizar
  // ahora» y los corazones/reseñas siguen subiendo siempre.
  try {
    if (tgActiva() && Date.now() - Number(getJson("tgTs", 0)) > 900000) await tgSubir();
  } catch (e) { log("sync subir hist: " + ((e && e.message) || e)); }
  const reader = { images: images, idx: idx, tk: Date.now(), pend: pend, fallos: 0 };
  // v0.4.30 — el registro de las páginas que el muro negó (índices
  // chicos): el botón «Bajar más páginas» distingue «todas listas» de
  // «solo quedan las negadas».
  if (muroSt && muroSt.negIdx && muroSt.negIdx.length) reader.mal = muroSt.negIdx;
  // v0.4.31 — las demasiado grandes viajan APARTE (reader.grande):
  // su hueco lo dice honrado y las tandas automáticas las saltan.
  if (muroSt && muroSt.grande && muroSt.grande.length) reader.grande = muroSt.grande;
  // v0.4.23 — tira vertical: «Continuar» reabre el capítulo por la
  // página en la que ibas (la fracción la fue guardando onScroll). A la
  // tira no se le puede ordenar que se desplace a un punto guardado
  // (la receta del lector de las docs lo dice claro), así que el
  // capítulo se abre directamente desde esa página — con un botoncito
  // arriba para volver al principio. Solo con fracción de verdad
  // (12 %) y capítulos de 8 páginas o más; abrir un capítulo a mano
  // (el botón de siempre) empieza en la página 1 como siempre.
  let retomoMsg = "";
  if (retomar && modoLectorEfectivo(images.length) === "tira") {
    const f = tiraLeer(ch.url);
    if (f >= 0.12 && images.length >= 8) {
      let desde = Math.round(f * images.length);
      if (desde >= images.length) desde = images.length - 1;
      if (desde > 0) {
        reader.desde = desde;
        retomoMsg = "Retomado por la pág " + (desde + 1) + " de " + images.length
          + " · toca «Volver a la página 1» arriba para empezar de cero";
      }
    }
  }
  const resp = { state: { reader: reader } };
  if (conRuta) resp.route = { push: "read" };
  // v0.4.78 — PANTALLA COMPLETA: la respuesta que abre (o cambia) el
  // capítulo viaja con `{ fullscreen: true }` (Kino 0.9.84, sin
  // apiVersion nueva); esconde la barra de título de Kino y las barras
  // del teléfono mientras se lee. El `set` del modo páginas va en la
  // misma lista (tope: 8 operaciones locales).
  resp.ui = [{ fullscreen: true }];
  // Modo páginas (Kino 0.9.81): retomar donde se quedó (la receta del
  // lector de la docs: un `set` de ui sobre la key del pages en la
  // respuesta que abre el capítulo).
  if (modoLectorEfectivo(images.length) === "paginas") {
    let at = pgLeer(ch.url);
    at = parseInt(at, 10);
    if (!(at >= 0) || at >= images.length) at = 0;
    resp.ui.push({ set: { key: "pgs", value: at } });
    log("modo páginas: retomando en la pág " + (at + 1));
  }
  // Recoge el aviso de AniTrack (venía corriendo en paralelo): si hay
  // algo que decir, viaja como toast del capítulo recién abierto.
  try {
    const aviso = await avisoAnitrack;
    if (aviso) resp.toast = aviso;
  } catch (e) { log("anitrack aviso: " + ((e && e.message) || e)); }
  if (retomoMsg) resp.toast = resp.toast ? retomoMsg + " · " + resp.toast : retomoMsg;
  return resp;
}

// Carga la página de una serie y prepara su detalle; si conRuta, empuja la
// pantalla de la serie al terminar.
async function cargarSerie(url, conRuta) {
  const f = fuenteDeUrl(url);
  if (!f) return { toast: "Esa serie no es de ninguna fuente conocida." };
  // v0.4.105 — las 18+: cada galería es una serie con UN capítulo
  // («Leer»). Sin progreso de AniTrack ni relacionados (el hentai no
  // se marca en AniList) y sin ventana de capítulos: directo al detalle.
  if (f.es18) {
    let s18;
    if (f.id === "hitomi") s18 = await hnSerie(url);
    else if (f.id === "tmohentai") s18 = await thSerie(url);
    else if (f.id === "nhentaito") s18 = await nnSerie(url);
    else s18 = await exSerie(url);
    if (s18.aviso) return { toast: s18.aviso };
    const meta18 = s18.meta;
    meta18.totalCaps = s18.chapters.length;
    log("serie lista (" + f.nombre + " 18+): " + meta18.title + " / " + s18.chapters.length + " capítulo(s)");
    const resp18 = { state: { detail: { url: url, meta: meta18, chapters: s18.chapters, capStart: 0, capsTotal: s18.chapters.length } } };
    if (conRuta) resp18.route = { push: "detail", params: { url: url } };
    return resp18;
  }
  let meta;
  let full = null;   // lista COMPLETA (asc: del capítulo 1 al más nuevo), hasta 1200
  if (f.id === "mangadex") {
    const id = url.replace(/^[/]title[/]/, "").replace(/[/]$/, "");
    meta = await mdMeta(id);
    const allCaps = await mdCaps(id);
    meta.totalCaps = allCaps.length;
    full = allCaps.slice(0, TOPE_CAPS_SERIE).slice().reverse();
  } else if (f.id === "inmanga") {
    const s = await imSerie(url);
    meta = s.meta;
    meta.totalCaps = s.chapters.length;
    full = s.chapters.slice(0, TOPE_CAPS_SERIE).slice().reverse();
  } else if (f.id === "mangaoni") {
    const s = await moSerie(url);
    meta = s.meta;
    meta.totalCaps = s.chapters.length;
    // v0.4.2 — MangaOni venía al revés (del capítulo más nuevo al 1):
    // con el volteo queda en el orden ascendente común y "Empezar a
    // leer" abre el capítulo 1, no el último.
    full = s.chapters.slice(0, TOPE_CAPS_SERIE).slice().reverse();
  } else if (f.id === "mangasin") {
    const s = await msSerie(url);
    if (s.aviso) return { toast: s.aviso };
    meta = s.meta;
    // v0.4.30 — la portada de la serie al almacén (el detalle la
    // dibuja desde ahí; el estado viaja con la URL corta).
    try { await msImgData(meta.poster); } catch (e) { log("MS portada serie: " + ((e && e.message) || e)); }
    meta.totalCaps = s.chapters.length;
    // msSerie ya entrega los capítulos del 1 al más nuevo.
    full = s.chapters.slice(0, TOPE_CAPS_SERIE);
  } else if (f.id === "manhwaweb") {
    const s = await mwSerie(url);
    if (s.aviso) return { toast: s.aviso };
    meta = s.meta;
    // v0.4.29 — la portada de la serie al almacén (el detalle la
    // dibuja desde ahí; el estado viaja con la URL corta).
    try { await mwImgData(meta.poster); } catch (e) { log("MW portada serie: " + ((e && e.message) || e)); }
    meta.totalCaps = s.chapters.length;
    // mwSerie ya entrega los capítulos del 1 al más nuevo.
    full = s.chapters.slice(0, TOPE_CAPS_SERIE);
  } else if (f.id === "mangaball") {
    const s = await mbSerie(url);
    if (s.aviso) return { toast: s.aviso };
    meta = s.meta;
    // Los otros nombres de la ficha viajan a AniTrack con el aviso.
    meta.totalCaps = s.chapters.length;
    full = s.chapters.slice(0, TOPE_CAPS_SERIE);
  } else if (f.id === "shademanga") {
    const s = await smSerie(url);
    if (s.aviso) return { toast: s.aviso };
    meta = s.meta;
    // Los otros nombres de la ficha viajan a AniTrack con el aviso.
    meta.totalCaps = s.chapters.length;
    full = s.chapters.slice(0, TOPE_CAPS_SERIE);
  } else if (f.id === "zonatmo") {
    const s = await ztSerie(url);
    if (s.aviso) return { toast: s.aviso };
    meta = s.meta;
    meta.totalCaps = s.chapters.length;
    // ztSerie ya entrega los capítulos del 1 al más nuevo.
    full = s.chapters.slice(0, TOPE_CAPS_SERIE);
  } else if (f.id === "zonatmoorg") {
    const s = await zoSerie(url);
    if (s.aviso) return { toast: s.aviso };
    meta = s.meta;
    // Los otros nombres de la ficha viajan a AniTrack con el aviso.
    meta.totalCaps = s.chapters.length;
    // zoSerie ya entrega los capítulos del 1 al más nuevo.
    full = s.chapters.slice(0, TOPE_CAPS_SERIE);
  } else {
    const html = await getHtmlDe(f, url);
    if (f.id === "lectorxd") {
    // v0.4.8 — El +18 de LectorXd es un AVISO TAPADO: sin sesión el sitio
    // ya entrega la lista de capítulos debajo del aviso (verificado en una
    // serie +18 real: los capítulos y el lector con sus páginas vienen
    // servidos). Así lo leen las otras apps: sin cuentas, leyendo los datos
    // que ya vinieron. Si la lista no llegara, ahí sí el aviso honesto.
    const adultoLX = /contenido para adultos/i.test(html) && /cambiar tus preferencias/i.test(html);
    if (adultoLX) log("LX serie +18 (aviso tapado, leyendo debajo): " + url);
    meta = metaLX(html);
    const allCaps = capsLX(html);
    if (!allCaps.length && adultoLX) {
      // El aviso venía sin lista debajo: ese contenido sí está cerrado sin
      // cuenta y la persona merece saberlo con franqueza.
      log("LX serie +18 sin capítulos servidos: " + url);
      return { toast: "Esta serie es +18 y LectorXd no entregó su lista de capítulos: esa sí necesita cuenta en el sitio." };
    }
    meta.totalCaps = allCaps.length;
    full = allCaps.slice(0, TOPE_CAPS_SERIE).slice().reverse();
  } else {
    meta = seriesMeta(html);
    const allCaps = chapterList(html);
    meta.totalCaps = allCaps.length;
    full = allCaps.slice(0, TOPE_CAPS_SERIE).slice().reverse();
  }
  }
  // El detalle solo enseña la primera ventana (VENTANA_CAPS); la lista
  // completa se guarda en el almacén para que los botones "más
  // antiguos/recientes" puedan pasar de ventana sin inflar el estado.
  const chapters = full.slice(0, VENTANA_CAPS);
  let capsTotal = full.length;
  if (full.length > chapters.length) {
    try { if (!setJsonCache("caps:" + url, full)) log("caps sin guardar: almacén lleno"); } catch (e) { log("caps sin guardar: " + e); }
  }
  // v0.4.54 — LO VISTO LLEGA AL PLUGIN: la otra mano de la integración
  // con AniTrack. Si esta serie tiene ids de AniList/MAL (los de
  // MangaDex vienen en meta; las demás series se vinculan en la
  // sección AniList y quedan en "alId:<url>"), se pregunta por la
  // puerta "progress" cuántos capítulos hay leídos HOY en las listas
  // de la persona, y si van MÁS adelantados que el historial local,
  // las marcas ✓ suben hasta ese capítulo (índice absoluto en `full`).
  // Nunca baja lo ya leído aquí; sin AniTrack o sin sesión, solo una
  // línea de Registro (adorno, no error). Caché por serie: 6 h si
  // trajo progreso, 2 h si no (cubre sin-lista y fallos de red).
  try {
    const alVinc = getJson("alId:" + url, null);
    const alId = (meta && meta.anilistId) || (alVinc && alVinc.al) || 0;
    const malId = (meta && meta.malId) || (alVinc && alVinc.mal) || 0;
    if (!f.es18 && (alId || malId) && full && full.length) {
      const ahora = Date.now();
      const clave = "alProg:" + url;
      let visto = null;
      let cache = null;
      try { cache = getJson(clave, null); } catch (eC) { cache = null; }
      if (cache && typeof cache === "object" && typeof cache.n === "number"
        && ahora - (cache.ts || 0) < (cache.n > 0 ? 21600000 : 7200000)) {
        visto = cache;
      } else {
        let r = null;
        try {
          r = await kino.plugins.call("anitrack", "progress",
            { title: String((meta && meta.title) || "").slice(0, 200), anilistId: alId, malId: malId });
        } catch (eP) {
          log("anitrack progress: " + ((eP && (eP.message || eP.code)) || eP));
        }
        visto = { ts: ahora, n: (r && r.found && typeof r.progress === "number")
          ? Math.max(0, Math.floor(r.progress)) : 0,
          where: (r && r.where) || "" };
        try { setJson(clave, visto); } catch (eS) { /* almacén lleno */ }
      }
      if (visto && visto.n > 0) {
        // Índice del ÚLTIMO capítulo ascendente con num <= lo visto.
        let idx = -1;
        for (let i = 0; i < full.length; i++) {
          if (Number(full[i].num) <= visto.n) idx = i;
          else break;
        }
        if (idx >= 0) {
          const h = hist();
          const actual = h[url];
          if (!actual || (actual.idx || 0) < idx) {
            h[url] = { url: full[idx].url, num: full[idx].num, idx: idx, ts: Date.now(),
              title: (meta && meta.title) || (actual && actual.title) || "",
              poster: (meta && meta.poster) || (actual && actual.poster) || "" };
            setJson("hist", h);
            syncPushHist();
            log("visto importado de " + (visto.where || "AniList/MAL") + ": «"
              + ((meta && meta.title) || url) + "» hasta cap. " + full[idx].num);
          }
        }
      }
    }
  } catch (ePro) {
    log("anitrack progress (importar): " + ((ePro && ePro.message) || ePro));
  }
  // v0.4.66 — los RELACIONADOS de la serie (si AniList la conoce):
  // se traen con su caché de 7 días para el riel del detalle. Con la
  // caché fresca no toca la red; si AniList no responde, el detalle
  // abre igual y sin riel.
  try {
    const alVincR = getJson("alId:" + url, null);
    const alIdR = (meta && meta.anilistId) || (alVincR && alVincR.al) || 0;
    if (alIdR) {
      await relDe(url, alIdR);
      await autorDe(url, alIdR);
    }
  } catch (eR) { log("relacionados (serie): " + ((eR && eR.message) || eR)); }
  log("serie lista (" + f.nombre + "): " + meta.title + " / " + chapters.length + " de " + capsTotal + " capítulos");
  // Con 0 capítulos también se abre el detalle: ahí explica por qué
  // (serie +18, licenciada o enlaces externos) en vez de un toast seco.
  const resp = { state: { detail: { url: url, meta: meta, chapters: chapters, capStart: 0, capsTotal: capsTotal } } };
  if (conRuta) resp.route = { push: "detail", params: { url: url } };
  return resp;
}
