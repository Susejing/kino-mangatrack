# MangaTrack

**MangaTrack** es un plugin de [Kino](https://github.com/kinotvapp/kino-plugins) para leer mangas en español en tu teléfono o tu TV, con pantalla propia: Inicio con rieles, catálogo, buscador, favoritos, historial y un lector con tira vertical o página por página.

No es una web dentro de la app: MangaTrack dibuja sus propias pantallas y lee las páginas de cada sitio para armar sus listas, sus portadas y su lector.

---

## Qué puede hacer

- **Siete fuentes de manga en español e inglés**, para elegir cuál leer en cada serie:
  - **LeerCapitulo** — mangas en español, portada fresca con capítulos recién agregados.
  - **LectorXd** — mangas en español.
  - **MangaDex** — el catálogo grande multilingüe (con capítulos en español).
  - **InManga** — mangas en español.
  - **MangaOni** — mangas en español.
  - **Mangas.in** — manhuas y mangas en español.
  - **ManhwaWeb** — manhuas en español.
- **Descubrir manga con AniList**: una sección con lo popular y lo nuevo de cada temporada; al tocar una serie, MangaTrack busca si alguna de las fuentes la tiene (prueba todos sus nombres y sinónimos, y verifica la identidad con MangaDex) y te lleva directo a ella.
- **Inicio con rieles**: Populares, Recién actualizados, Series añadidas, Seguir leyendo… cada riel tiene su **«Ver más»** que abre la sección entera en cuadrícula cómoda, con ventana de 24 series y botones «‹ Series anteriores / Series siguientes ›». Donde el sitio tiene más páginas de esa sección, un botón **«Cargar más del sitio»** sigue trayendo.
- **Catálogo por fuente**, con filtros (género, estado, orden) donde el sitio los ofrece, y paginación.
- **Buscador** en cada fuente.
- **Favoritos y colecciones**: el corazón guarda series en colecciones propias.
- **Historial**: los últimos capítulos abiertos, con **«Continuar»** para volver justo donde ibas — el lector recuerda la página en la que te quedaste y retoma desde ahí.
- **Lector** en tira vertical o página por página, con zoom, ventanas de capítulos («‹ Capítulos más antiguos / Capítulos más recientes ›») y marcado de leído.
- **Sincronización entre aparatos**: favoritos e historial viajan con la capacidad `shared` (respaldados por la nube de Kino), así lo que lees en el teléfono sigue en la TV.
- **Integración con [AniTrack](https://github.com/Susejing/kino-anitrack)**: si lo tienes instalado, MangaTrack le avisa de cada capítulo leído para llevar tu progreso al día (recomendado, no obligatorio).
- **Secciones y portada en el Inicio del teléfono (Kino 1.2.0)**: MangaTrack vive también entre las piezas del Inicio de Kino — **«Sigue»** (tus series y lo último leído), **«Populares»**, **«Novedades»** y la portada **«Tu manga de hoy»**, con dibujo degradado y tipografía propia (fuente Bangers). Se agregan desde el editor del Inicio, pestaña Manga, y cada pieza abre la ficha de la serie al tocarla.

## Instalación

1. Actualiza **Kino a 0.9.82 o más nuevo** (recomendado: es la versión cuyo pintor de pantallas dibuja imágenes incrustadas, de la que dependen las portadas y el lector de ManhwaWeb y Mangas.in).
2. En Kino, ve a **Ajustes ▸ Plugins** y agrega el plugin con la dirección de este repo: `github.com/Susejing/kino-mangatrack`.
3. Kino te pedirá aprobar **la lista de hosts** (las direcciones que el plugin puede visitar). Son las de las siete fuentes más sus casas de imágenes y el API de AniList. Apruébalas una por una — sin ellas, esa fuente no puede traer sus listas.
4. Listo: MangaTrack aparece en el menú de Kino (con su icono de marcador) y también entre tus plugins en Ajustes.

## Cómo se usa

- **Inicio**: rieles con lo popular y lo nuevo de la fuente activa. Toca cualquier portada para ver la serie.
- **Detalle de la serie**: portada, sinopsis, lista de capítulos por ventanas y botón **«Empezar a leer»** (capítulo 1) o **«Continuar»** (por donde ibas).
- **Catálogo**: cambia de fuente con los chips, filtra y pasa páginas. «Ver más» desde cualquier riel del Inicio abre aquí la sección completa.
- **Buscador**: escribe y MangaTrack busca en la fuente activa.
- **AniList**: para descubrir manga nuevo. Al tocar una serie se busca en tus fuentes; si aparece, un toque más y ya estás leyendo.
- **Lector**: elige tira vertical o página por página (ajustes del lector); en tira, las páginas llegan por tandas — al acercarte al final llegan las siguientes, o pídelas con **«Bajar más páginas»**.
- **Reportes**: si algo no carga, abre el **Registro** (Ajustes ▸ Registro de MangaTrack): ahí dice qué pasó con cada petición, y es lo primero que hay que mandar al reportar un problema.

## Verificación de Telegram

MangaTrack usa la verificación oficial de Kino: para usarlo hay que estar verificado en el [grupo de Telegram de Kino](https://t.me/Kinoapptv). Al instalar o actualizar, Kino te invita a unirte y vincular tu cuenta de Telegram (una sola vez por aparato); la primera vez que abras MangaTrack verás un candado con un botón **«Verificar ahora»** y otro para unirte al grupo.

- La verificación vale ~24 horas y Kino la re-chequea sola con su bóveda: si sales del grupo de Telegram, MangaTrack vuelve a cerrarse en máximo un día. También se repite si reinstalas o apagas «Dejar que sepa mi usuario de Telegram» en Ajustes.
- Kino le da al plugin un identificador estable de tu Telegram (un pseudónimo), nunca tu nombre ni tu número.


## Permisos (capacidades) explicadas

- **`screen`** — dibujar sus propias pantallas dentro de Kino.
- **`shared`** — respaldar favoritos e historial en la nube de Kino para que sigan en otro aparato.
- **`storageLarge`** — un almacén local más grande (16 MB) para guardar las portadas y páginas convertidas; sin red se vuelven a dibujar desde ahí.
- **`identity`** — la verificación de Telegram (mira «Verificación de Telegram»).

No pide cuentas de ningún sitio: lee lo que los sitios sirven sin sesión, como lo hacen las apps de lectura habituales.

## Límites honestos

- **El muro de imágenes de ManhwaWeb y Mangas.in.** Sus casas de imágenes niegan el paso a pedidos que no se presentan. MangaTrack baja cada imagen *con presentación* (como el navegador del teléfono) y la convierte para que el pintor de Kino la dibuje — por eso ahora se ven las portadas. Pero el pintor de Kino solo dibuja imágenes incrustadas de hasta ~150 KB:
  - Las **portadas** casi siempre caben: se ven en Inicio, buscador, catálogo y detalle.
  - Las **páginas** más livianas también se dibujan en el lector; las más pesadas quedan con su hueco y un aviso honesto («demasiado grande para el pintor — se ve con Leer en ventanita»), y las que el muro niega quedan con su aviso y se reintentan con «Bajar más páginas».
  - Para esos casos sigue el botón **«Leer en ventanita»**: abre el capítulo en el navegador integrado de Kino, que no tiene ese tope.
  - Cuando Kino suba el tope de su pintor, esas páginas empezarán a dibujarse solas (el botón «Bajar más páginas» las reintenta a mano en cualquier momento).
- **Las portadas que el muro niega** quedan con su ícono de siempre — nada se rompe, solo no se ve esa imagen.
- Los sitios cambian: si una fuente deja de traer sus listas, el Registro dice qué pasó y con qué dirección; con eso se arregla en la siguiente versión.

## Historial de versiones (lo esencial)

- **0.9.2 — «Estilo de casa»** — la tarjeta propia para **«Seguir leyendo»**, al estilo de las piezas de muestra de Kino: portada enmarcada a la izquierda y su **ficha** a la derecha sobre el mat de color (etiqueta **«Cap. N»** en el color del tema, título con aire en dos líneas y el subtítulo que invita a seguir), con el toque que abre la ficha del manga. «Populares» conserva su Top 10 con **número gigante** y «Novedades» su galería con insignia. Y con **bangers.ttf ya en el repositorio**, el manifiesto publicado ahora viaja **con la tipografía**: los encabezados de la pantalla de MangaTrack visten **Bangers** (las piezas del Inicio siguen usando los estilos del sistema, como toda pieza de Kino).
- **0.9.1 — «La Galería de verdad»** — la cura de las escalas: la 0.9.0 vestía las tarjetas, pero sus medidas no existían para Kino — el teléfono solo acepta paddings de la escala **0/4/8/12/16/24/32/48** y anchos de **16/24/…/120/160/…**, y los paddings de 6 y 10 y el ancho de 124 morían al validar: la portada quedaba sin sitio y solo asomaban el mat de color y el título. Ahora todo mide en escala y las piezas pintan de verdad: **portada 2:3 real (ancho 120) sobre el mat de color** en «Sigue», «Populares» y «Novedades», el **número gigante** del Top 10 y la insignia **«Cap. N»**, la portada **«Tu manga de hoy»** con su banda de ficha completa, y los rieles de la pantalla de adentro con el mismo aire. Cada tarjeta abre **la ficha de su manga** al tocarla.
- **0.9.0 — «La Galería»** — las piezas del Inicio se visten de gala, al estilo de las piezas propias de Kino: las tarjetas de **«Sigue»**, **«Populares»** y **«Novedades»** ahora asoman sobre un **mat de color** que rodea cada portada y le da aire; «Populares» numera su Top 10 con un **número gigante** en la esquina de la tarjeta y «Sigue» estrena la insignia **«Cap. N»** con lo último leído. La portada **«Tu manga de hoy»** se vuelve de cine: imagen ancha a sangre completa con una **banda de ficha** al pie (etiqueta, título y el detalle que importa). Y la pantalla dentro del plugin estrena el mismo mat en sus rieles de portadas, para que adentro se vea tan elegante como afuera. Honesto con los colores: no los elige MangaTrack sino **el tema del teléfono** (claro u oscuro), porque las piezas deben verse bien en cualquier Kino — incluidos los que aún no llegan a la 1.2.0, donde el dibujo sigue siendo el de siempre.
- **0.8.22 — «El Vecino del Inicio»** — desde **Kino 1.2.0**, MangaTrack se muda también al **Inicio del teléfono**: cuatro piezas para el editor del Inicio — **«Sigue»** (tus series seguidas y lo último leído, refrescado a cada rato), **«Populares»** (lo más seguido de MangaDex, numerado), **«Novedades»** (recién subido, sin contenido adulto) y la portada **«Tu manga de hoy»** (degradado cálido con «Sigue leyendo» si tienes historial reciente). Las piezas **respetan el modo 18+**: apagado, nada adulto sale al Inicio; y con la verificación de Telegram vencida no traen nada (honesto). Estrena **tipografía propia** en los encabezados — la fuente **Bangers** (SIL OFL) viaja incrustada en el plugin, así que el dibujo ya no depende de las fuentes de la TV.
- **0.8.17 — «ZonaTMO y el salto del feed»** — entra **ZonaTMO (zonatmo.to)**, la décima fuente: la casa **original** de las que dicen «TMO» (la que fue TuMangaOnline; lectortmo, zonatmo.org y zonatmo.net son clones). Estrenó una API JSON propia: Populares del mes, Actualizados, catálogo con **Género, Tipo, Demografía, Estado y Orden**, ficha con capítulos paginados y lector servido de su CDN. Entra por su lado SFW (`erotic=0`, como MangaOni con `adulto=false`; el +18 de la casa sigue en TMOHentai). Y tres curas del teléfono: **(1) Mangas.in dibuja Género/Estado/Tipo de verdad** — su búsqueda avanzada caía en la revisión de Cloudflare al pedirla directa; ahora usa la ventanita de rescate del catálogo (se pasa la revisión una vez y las opciones quedan guardadas una semana). **(2) Los rieles ya no mueren a la segunda página**: si una página del feed no trae series nuevas, se salta a la siguiente del sitio (hasta 3 saltos) antes de declarar el fin. **(3) Secciones más largas**: «Actualizados de Mangas.in» (por su feed lasted) y «Populares»/«Series añadidas» de LeerCapitulo (por el catálogo del sitio) ahora tienen «Siguiente» hasta el fondo de la casa.
- **0.8.16 — «la página que refresca»** — el catálogo de **LeerCapitulo ya no se repite** al cambiar de página: el sitio trae 30 series por página pero la ventana dibujaba 90, así que «Siguiente» caía de nuevo en las de arriba. Ahora **la página de la pantalla es la página del sitio** (30 en el catálogo; en cada «Ver más», las tandas que de verdad trajo la fuente): «Siguiente» que pide al sitio **salta directo a la tanda nueva**, sin repetir nada. Y la exploración profunda de las casas: **Mangas.in estrena Género, Estado y Tipo** en su Catálogo completo (su búsqueda avanzada real, opciones refrescadas cada semana; los desplegables aparecen al primer refresco), **ManhwaWeb gana el orden «Más leído»** en el catálogo y su riel «Lo más leído» ahora pagina por la biblioteca del sitio; los populares de ShadeManga son **lista fija por diseño de su API** (sus recientes sí pagan, como siempre).
- **0.8.15 — «el export perdido»** — reparo de la 0.8.14: al insertar la función nueva de la paginación del catálogo, el inserto quedó justo encima de la palabra `export` de `screenEvent` y el export se pegó a la función nueva: la 0.8.14 **no cargaba en Kino** («El plugin no carga: le falta screenEvent»). Esta versión restaura el export de `screenEvent` (y el banco de humo estrena un candado que revisa los exports del fuente tal cual viaja, para que ningún inserto vuelva a comerse una palabra clave). Todo lo demás, igual que la 0.8.14.
- **0.8.14 — «las secciones con páginas»** — cada «Ver más» del Inicio y el «Catálogo completo» estrenan la paginación del buscador: **«‹ Anterior / Página N / Siguiente ›»** al fondo, en todas las fuentes (LeerCapitulo, LectorXd, MangaDex, InManga, Mangas.in, MangaOni, ManhwaWeb, MangaBall, ShadeManga y las 18+). «Anterior» y «Siguiente» por lo ya cargado son **instantáneos** (sin red); al acabarse lo cargado, «Siguiente» **pide la siguiente página del sitio** donde la fuente la tiene y salta a la página con las series nuevas. Los rieles locales (historial, «Lo que sigo», «Series añadidas») pagan igual hasta donde lleguen, cada «Ver más» abre su sección en la página 1 y el fin sigue siendo honesto: cuando la fuente ya no trae más, «Es todo lo que esta sección trae.».
- **0.8.13 — «el pinyin que nadie adivina»** — la lección de «Juese Daolü Dou Shuo Wu Huang Tizhi Wudi»: AniList guarda los manhuas chinos bajo su **romanización pinyin**, a veces con tonos (ü, ǔ, ǎ…). Ahora el buscador de la sección AniList **reintenta con el título plano** (sin acentos ni tonos) cuando el título tal cual no da nada, y los calces de vinculación ya no fallan por un signo: «Daolü» y «Daolu» son el mismo título. (Su compañero AniTrack 0.15.17 aprendió lo mismo y trae la serie «Cultivo Dual con mi HAREM de Bellezas Inmortales» ya mapeada a su ficha real.)
- **0.8.12 — «el vinculador completo»** — la vinculación a mano queda **toda aquí**: la pantalla de vincular ya enseña cada par a AniTrack (la ventanita que se estrenó en la pantalla de AniTrack se retira en su 0.15.16, era doble trabajo). Y la búsqueda manual de la pantalla de vincular se puso a la altura del flujo automático: ahora busca **también los +18** (antes usaba la búsqueda limpia y un manhwa +18 jamás aparecía al buscarlo a mano) y, si la fuente elegida no tiene la serie o no responde, **MangaDex se prueba solo** con el mismo título y sus resultados llegan etiquetados «En MangaDex»: el catálogo más ancho sin cambiar la fuente a mano.
- **0.8.11 — «la respuesta rápida»** — la lección del «tumbó el plugin»: Kino mata cualquier evento de pantalla a los **20 s**, y el armado de «Para ti» corría 30-40 s (rescates de 8 s, la IA sin tope). Ahora **ninguna carrera pasa de 13 s**: si AniList o SusejingIA tardan, la pantalla abre igual con lo guardado y el Registro cuenta qué se quedó lento («Buscar de nuevo» también quedó con presupuesto). Y la IA lee los gustos **de verdad**: antes solo miraba favoritos, y quien guarda sus series en **colecciones** recibía los populares de siempre (One Piece, Death Note…); ahora se leen **favoritos, colecciones e historial** (los más queridos primero) y se le pide descubrimiento a partir de TUS gustos, sin repetir nada de la lista ni caer en los clásicos que todo el mundo nombra.
- **0.8.10 — «el rango largo»** — el buscador ya no se queda en 30: las fuentes que tienen búsqueda por páginas (MangaDex, InManga, MangaBall, ManhwaWeb, LeerCapitulo, LectorXd) pagan página tras página con **«‹ Anterior / Siguiente»** hasta donde llegue la búsqueda, y el contador del toast dice en qué página vas (las fuentes sin páginas siguen honestas: muestran lo que hay y ya). **«Para ti» a prueba de fallos**: si AniList no responde en cualquier etapa (perfil, tendencias o armado), la pantalla **abre igual** con la última tanda buena del pozo propio y el Registro cuenta exactamente qué pasó (antes un fallo de red dejaba fuera con solo un aviso). Y la pantalla de **Recomendaciones IA se curó**: el toque carga la respuesta de SusejingIA y abre con ella en la mano (hasta 20 s), con botón **«Reintentar»** en la pantalla de carga — nunca más un «Pidiendo recomendaciones…» sin salida. Además, todas las esperas largas se hacen por cuotas de 5 s porque `kino.sleep` solo acepta hasta 5000 ms (el contrato), así ninguna carrera revienta.
- **0.8.9 — «el toque de oro»** — la barra flotante ahora ocupa **el ancho entero de verdad**: la Card pinta la cápsula completa de azul y la fila reparte las pestañas de lado a lado (la 0.8.8 dejaba la fila con el ancho de su contenido y a la derecha asomaba el pedazo oscuro de la superficie de la Card). La portada del detalle se muestra **completa, sin recortes** (`3:2` con `contain`: la portada vertical entera, centrada — la 0.8.8 la recortaba a franja). El buscador gana **historial**: tus últimas 8 búsquedas quedan a un toque al abrirlo (con su botón Limpiar) y, sin historial, cinco clásicos para arrancar. Y **«Para ti» reencarnado**: rota en **cada apertura** sin tocar «Buscar de nuevo» (la ventana servida se marca y la próxima estrena), no sugiere nada que ya esté en tu biblioteca (favoritos, colecciones o historial, con o sin vínculo a AniList), las recomendaciones de la comunidad se puntúan también por **afinidad de géneros** con tu perfil, el TTL baja de 12 h a 6 h, y si **SusejingIA** está a mano la IA reordena el pozo y escribe su porqué en cada tarjeta (si no está, todo funciona igual en silencio).
- **0.8.8 — «el buscador y la barra»** — el buscador se curó de una vez: los resultados existían pero nunca se dibujaban (la cuadrícula viajaba anidada y el pintor de Kino no aplana arreglos: solo el toast cantaba «N resultados» sobre una pantalla vacía). La barra de abajo se volvió **flotante** (cápsula redondeada con sombra, despegada del borde, como las apps de manga de moda). La portada del detalle de cada manga ahora es **horizontal, recta y a todo el ancho** (recorte 16:9 con foco arriba), sin la miniatura vertical ni su espacio muerto. Y los dos INVALID_OUTPUT del monitor curados: los ítems del widget del buscador global se sanéan (poster http/https válido, ref con tope) y `kino.error` se lanza de verdad en `episodes`.
- **0.4.13** — primera versión con pantalla propia.
- **0.4.23–0.4.27** — lector en tira y por páginas con retomar página, «Ver más» en cada sección del Inicio, buscador de LeerCapitulo reparado, capítulos recientes de verdad.
- **0.4.28** — entra **ManhwaWeb** (séptima fuente) y las secciones de «Ver más» paginan.
- **0.4.29** — «Ver más» desde 3 series; portadas de ManhwaWeb visibles (bajar con presentación + convertir a datos incrustados); almacén grande `storageLarge`.
- **0.4.30** — el lector integrado dibuja capítulos de ManhwaWeb y Mangas.in bajando las páginas con presentación y por tandas; portadas de Mangas.in con la misma receta.
- **0.4.31** — páginas «demasiado grandes» marcadas con aviso honesto y sin reintentos inútiles; «Bajar más páginas» reintenta a mano.
- **0.4.71** — **pantalla completa en los dos modos del lector** (tira y páginas): sin barra ninguna — solo el manga, nada encima; se sale con el Atrás del teléfono.
- **0.4.72** — **la armadura del Inicio**: una fuente caída (LeerCapitulo) ya no tumba el plugin entero con «no pudo mostrar esta pantalla» — el Inicio abre igual con el aviso de la fuente, el botón Reintentar y las demás fuentes a un toque en el selector de la barra.
- **0.4.73** — **el puente y el lector amplio**: cuando Kino niega el directo a www.leercapitulo.co y a la API de MangaDex, ambas viajan por el puente del traductor de Google (*.translate.goog entra a la lista de hosts — al actualizar, el teléfono pedirá re-aprobarla); y la plantilla nueva de LectorXd ya no deja la portada casi vacía: un lector amplio de imágenes (srcset/picture/background) repecha las tarjetas, con la cadena estrecho → amplio → cuadrícula del catálogo.
- **0.4.77** — **la portada de casa**: la lupa confesó el secreto del vecino: la portada de Recientes viaja en el atributo `data-home-cover-src` (site Astro, con un `src` SVG data: de mentira); los tres lectores de caras (estrecho, amplio y catálogo) aprenden el atributo y la casa se viste sola. Sin hosts nuevos, sin re-aprobación.
- **0.4.76** — **la lupa**: el Registro del teléfono enseña ahora el vocabulario completo de imágenes de cada zona del Inicio (data-src, perezosos, .avif/.webp/.jpg), la primera etiqueta img entera de «Recientes» y la huérfana a 720 letras — diagnóstico puro para clavar la cura de los pulgares con datos, no con adivinanzas.
- **0.4.75** — **el pulgar propio**: la primera prueba del donante vistió «Populares de hoy» entera, pero los pulgares de «Recientes» seguían sin portada: el sitio guarda cada pulgar en un ancla propia cerrada antes del título y la frontera de la 0.4.74 lo rechazaba por honesta; ahora la frontera la pesa (ancla cerrada sin título ni otra ancla = el pulgar de esta tarjeta), entran los atributos perezosos `data-lazy`/`data-original`, y el Registro del teléfono deja la huella del HTML de las huérfanas por si el sitio inventa otra forma.
- **0.4.74** — **el donante de caras**: el Inicio de LectorXd ya llenaba sus rieles con la plantilla nueva, pero las tarjetas salían sin portada (la condición del amplio ya no disparaba); ahora el lector amplio siempre se corre y le dona la portada a las huérfanas, y el lector estrecho aprendió a leer `<picture>/<source srcset>`, el srcset de la propia imagen y el fondo pintado — sin pedidos extra.

## Créditos

- Hecho por **Susejing**.
- Los datos de descubrimiento vienen de la API pública de **AniList**.
- Agradecimientos a las siete fuentes; este plugin solo lee lo que ellas publican.
- Tipografía **Bangers**, de **Caroline Hadilaksono** (publicada en [google/fonts](https://github.com/google/fonts) bajo licencia [SIL Open Font License 1.1](https://openfontlicense.org)); su licencia viaja junto al plugin.

*Los sitios de lectura cambian con el tiempo. Si una fuente falla, revisa el Registro y repórtalo: casi siempre tiene arreglo.*


## Licencia

Código bajo la **GPL-3.0**: puedes usarlo y modificarlo, pero tu versión debe seguir abierta y con crédito. © 2026 **Susejing** (Bogotá, Colombia). El texto completo está en el archivo [LICENSE](LICENSE).
