import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Search,
  BookOpen,
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  User,
  Sparkles,
  X,
  ArrowRight,
  BookMarked,
  Sun,
  Feather,
  Compass,
  Info,
  Home,
  Library,
  Shuffle,
  SlidersHorizontal,
  Palette
} from 'lucide-react';

/**
 * KOMOREBI (木漏れ日) — Dirección Artística: Romantic Woodland
 * «Romanticismo parisino, calidez de bosque y alma de biblioteca»
 *
 * Paleta oficial estricta:
 * - Superficies dominantes: Marfil claro (#F7F4EC) y Papel antiguo (#E8D9BD)
 * - Bosque y naturaleza: Verde salvia (#87977A) y Musgo claro (#A9B9A0)
 * - Romanticismo parisino: Azul bruma (#A9BED0), Azul cielo (#C5D5DF), Rosa antiguo (#D9AEB1), Rosa pétalo (#E8C9C8)
 * - Acentos editoriales: Arcilla (#B97965), Miel (#D5B878) y Tinta nogal (#51483B)
 */

// ============================================================================
// 1. DATOS DE DEMOSTRACIÓN Y CURADURÍA EDITORIAL
// ============================================================================

const GENRES = [
  'Fantasía',
  'Romance',
  'Misterio',
  'Ciencia ficción',
  'Aventuras',
  'Literatura clásica',
  'Drama',
  'Contemporánea'
];

const GENRE_DESCRIPTIONS = {
  'Fantasía': 'Herbarios antiguos, bosques con memoria y magia cotidiana.',
  'Romance': 'Correspondencias pacientes, encuentros sin prisa y afectos cálidos.',
  'Misterio': 'Relojes detenidos, archivos olvidados y pistas entre páginas.',
  'Ciencia ficción': 'Invernaderos orbitales y futuros luminosos centrados en el cuidado.',
  'Aventuras': 'Ríos sin mapa, senderos de montaña y cuadernos de viaje.',
  'Literatura clásica': 'Relatos restaurados con la serenidad de las tardes de antaño.',
  'Drama': 'Casas familiares, memorias compartidas y reconciliaciones.',
  'Contemporánea': 'Ensayos poéticos y pequeños refugios para días nublados.'
};

const BOOK_TYPES = ['Novela', 'Antología de cuentos', 'Ensayo poético', 'Crónica'];

const BOOKS_CATALOG = [
  {
    id: 'el-herbario-de-las-horas',
    title: 'El herbario de las horas quietas',
    author: 'Clara Valdés',
    genre: 'Fantasía',
    type: 'Novela',
    year: '2024',
    pages: 248,
    featuredByDormouse: true,
    curatorAttribution: 'Selección editorial de Mariana Solís, curadora de Komorebi',
    editorialNote:
      '«Una historia pausada, como el té que se enfría mientras lees junto a la ventana. Elegimos esta obra como lectura destacada de la temporada por su sensibilidad botánica y su mirada serena sobre la memoria».',
    shortDesc:
      'En un valle donde las plantas conservan los recuerdos de quienes las cuidan, una joven boticaria descubre una semilla que florece solo cuando alguien cuenta la verdad.',
    synopsis:
      'A los pies de la sierra de Niebla Alta existe un invernadero de cristal verdoso regentado por Elías y su nieta Marina. Cada frasco etiquetado con tinta ferrogálica no contiene remedios para el cuerpo, sino infusiones capaces de devolver un recuerdo extraviado: el aroma de una cocina de infancia, la melodía de una canción olvidada o la valentía de una despedida. Cuando un viajero sin memoria llega al pueblo llevando únicamente una libreta en blanco y un brote de helecho plateado, Marina deberá aprender a escuchar el lenguaje silencioso de las raíces antes de que llegue la primera helada.',
    coverStyle: { bg: '#738567', accent: '#D5B878', secondary: '#F7F4EC', ribbon: '#E8C9C8', motif: 'fern' },
    chapters: [
      {
        title: 'Capítulo I. La tinta de las hojas secas',
        paragraphs: [
          'La luz de octubre entraba en el invernadero filtrada por el musgo que trepaba por los cristales superiores, tiñendo las mesas de roble con ese resplandor dorado que los antiguos llamaban la hora mansa. Marina sostenía con pinzas de latón una hoja de salvia plateada recolectada antes del alba.',
          '—No todas las plantas quieren ser recordadas en voz alta —murmuró su abuelo sin levantar la vista del mortero—. Algunas prefieren guardar silencio hasta que alguien las necesita de verdad.',
          'Sobre el mostrador descansaban cuarenta frascos de vidrio ámbar. En sus etiquetas, escritas con caligrafía paciente, podían leerse nombres que ningún tratado de botánica reconocería: Suspiro de lluvia sobre teja, Claridad después del llanto, Regreso al sendero. Aquella mañana, sin embargo, la campanilla de cobre de la puerta sonó tres veces seguidas, anunciando a alguien que no conocía el camino habitual.'
        ]
      },
      {
        title: 'Capítulo II. El viajero de la libreta sin nombre',
        paragraphs: [
          'El hombre llevaba un abrigo color arcilla gastado por el polvo de muchos caminos y sostenía entre las manos enguantadas una maceta diminuta de barro cocido. Dentro crecía un brote pálido cuyas hojas parecían dibujadas con hilo de plata.',
          '—Me dijeron en la posada del cruce que aquí saben leer lo que las raíces esconden —dijo con voz serena—. Desperté hace tres inviernos junto a un río que no figura en mis mapas. Solo conservo esta planta y una libreta cuyas páginas vuelven a quedar en blanco cada vez que intento escribir mi propio nombre.',
          'Marina acercó una lámpara de aceite al brote. Al contacto con el calor suave, las nervaduras de la hoja emitieron un tenue destello color miel, como si respiraran al compás de una memoria dormida.'
        ]
      },
      {
        title: 'Capítulo III. Semillas bajo la escarcha',
        paragraphs: [
          'Aquella noche, mientras el viento peinaba los castaños del linde del bosque, Marina preparó una infusión con agua de lluvia, corteza de canela silvestre y tres gotas de rocío recogido sobre el helecho plateado.',
          'Al beberla, el viajero cerró los ojos. No vio grandes ciudades ni batallas, sino una mesa de madera junto a una ventana abierta, una taza humeante y la risa tranquila de alguien que le esperaba al otro lado del jardín. Comprendió entonces que perder el nombre no era una condena, sino la oportunidad de volver a elegir qué historia quería habitar.'
        ]
      }
    ]
  },
  {
    id: 'cartas-desde-el-faro-de-musgo',
    title: 'Cartas desde el faro de musgo',
    author: 'Julián Santamaría',
    genre: 'Romance',
    type: 'Novela',
    year: '2025',
    pages: 214,
    featuredByDormouse: false,
    curatorAttribution: 'Selección de Adrián Paredes, archivo epistolar',
    editorialNote:
      '«Una correspondencia llena de ternura entre dos personas que aprenden a acompañarse sin prisa, al ritmo de las mareas y los libros prestados».',
    shortDesc:
      'Dos desconocidos intercambian cartas escondidas en el hueco de un viejo faro costero durante cuatro estaciones sin llegar a coincidir en persona.',
    synopsis:
      'Cada martes, al terminar su turno en la biblioteca municipal de Puerto Sereno, Mateo camina hasta el acantilado norte para dejar una carta dentro de una lata de té escondida tras una piedra cubierta de liquen. Lo que comenzó como un ejercicio solitario para desahogar sus días se transforma cuando encuentra una respuesta escrita con pluma estilográfica y olor a lavanda. A través de libros prestados, dibujos de gaviotas y confesiones cotidianas, ambos descubren que a veces la cercanía más profunda nace en la espera.',
    coverStyle: { bg: '#BA8589', accent: '#F7F4EC', secondary: '#E8C9C8', ribbon: '#C5D5DF', motif: 'letter' },
    chapters: [
      {
        title: 'Capítulo I. El hueco bajo la piedra norte',
        paragraphs: [
          'El faro llevaba apagado treinta años, pero la piedra caliza de su base conservaba el calor del sol incluso cuando la bruma subía desde el cantil. Mateo deslizó el sobre color crema dentro de la caja metálica y acomodó el musgo para protegerlo de la humedad.',
          'No esperaba respuesta. Había escrito aquella primera nota como quien lanza una botella al mar sabiendo que el océano es demasiado ancho. Sin embargo, el martes siguiente, junto a su propio sobre intacto, descansaba una pequeña rama de romero atada con hilo crudo y un papel doblado en cuatro.'
        ]
      },
      {
        title: 'Capítulo II. Los márgenes de un libro prestado',
        paragraphs: [
          '«Quienquiera que seas —decía la letra inclinada y firme—, gracias por recordar que las tardes de lluvia también merecen ser celebradas. Te dejo mi ejemplar favorito de poemas; he subrayado con lápiz suave los versos que se parecen al sonido de este acantilado».',
          'Mateo leyó el libro entero esa misma noche bajo la luz cálida de su flexo, deteniéndose en cada marca de grafito como si pudiera escuchar la respiración de quien había sostenido aquellas páginas días atrás.'
        ]
      },
      {
        title: 'Capítulo III. La marea de primavera',
        paragraphs: [
          'En abril, cuando las flores amarillas de tojo cubrieron todo el sendero, la carta dentro de la lata contenía únicamente una hora y una invitación: «Mañana, cuando el sol toque la veleta del faro, traeré dos tazas y termo con té de manzanilla».',
          'Mateo subió la colina con el corazón latiéndole al compás de las olas, sabiendo que, pasara lo que pasara, ya había encontrado su hogar en aquellas palabras.'
        ]
      }
    ]
  },
  {
    id: 'el-relojero-de-la-calle-sin-sombra',
    title: 'El misterio del relojero de la calle sin sombra',
    author: 'Inés Aldana',
    genre: 'Misterio',
    type: 'Novela',
    year: '2023',
    pages: 296,
    featuredByDormouse: false,
    curatorAttribution: 'Selección de Mariana Solís, curadora de Komorebi',
    editorialNote:
      '«Pistas sutiles, engranajes silenciosos y una atmósfera de lluvia tras los cristales de un archivo antiguo que atrapa desde el primer párrafo».',
    shortDesc:
      'Cuando todos los relojes de un barrio antiguo se detienen a la misma hora exacta, una archivista rastrea un secreto guardado durante medio siglo.',
    synopsis:
      'En el callejón de los Tilos, exactamente a las cuatro y diecisiete de la tarde de un domingo nublado, cada péndulo, reloj de bolsillo y campanario deja de moverse. Nadie parece alarmarse excepto Nora, encargada del archivo histórico local, quien descubre que esa misma hora aparece marcada en los planos originales de la biblioteca del siglo XIX. Siguiendo pistas ocultas en exlibris antiguos y mecanismos de latón, Nora desentraña una promesa hecha entre dos hermanos constructores.',
    coverStyle: { bg: '#51483B', accent: '#D5B878', secondary: '#C5D5DF', ribbon: '#A9BED0', motif: 'compass' },
    chapters: [
      {
        title: 'Capítulo I. Cuatro y diecisiete',
        paragraphs: [
          'El silencio llegó antes que la lluvia. Nora levantó la vista de los legajos parroquiales cuando dejó de escuchar el tictac grave del reloj de pared que presidía la sala de lectura desde hacía ochenta años.',
          'Miró su propio reloj de pulsera: las manecillas descansaban inmóviles en las cuatro y diecisiete. Al asomarse al balcón, vio al panadero de enfrente sacudiendo su reloj de bolsillo con gesto perplejo. El tiempo, al menos en el callejón de los Tilos, había decidido tomarse un respiro.'
        ]
      },
      {
        title: 'Capítulo II. La marca del compás dorado',
        paragraphs: [
          'En el sótano del archivo, tras una estantería de encuadernaciones en piel gastada, Nora halló una caja de madera de nogal con un pequeño compás grabado en la tapa. Dentro había siete llaves diminutas y una nota: «Solo cuando el silencio regrese al callejón, abrirás la puerta que no tiene cerradura visible».',
          'Cada llave llevaba un número grabado y el nombre de uno de los árboles plantados en la plaza circular.'
        ]
      },
      {
        title: 'Capítulo III. El mecanismo bajo las raíces',
        paragraphs: [
          'Al girar la séptima llave en la base de bronce de la farola central, un panel cedió suavemente revelando una cámara seca iluminada por un tragaluz de vidrio esmerilado. Allí no había tesoros ni monedas, sino una colección intacta de crónicas escritas por los vecinos del barrio desde 1890, esperando ser leídas por las generaciones futuras.'
        ]
      }
    ]
  },
  {
    id: 'cronicas-del-invernadero-orbital',
    title: 'Crónicas del invernadero orbital',
    author: 'Tomás Bermejo',
    genre: 'Ciencia ficción',
    type: 'Crónica',
    year: '2025',
    pages: 260,
    featuredByDormouse: false,
    curatorAttribution: 'Selección de Adrián Paredes, archivo especulativo',
    editorialNote:
      '«Ciencia ficción serena y luminosa: en lugar de conflictos espaciales, explora el oficio paciente de cuidar un bosque en medio de las estrellas».',
    shortDesc:
      'A bordo de una estación botánica que orbita un planeta cubierto de nubes, una tripulación de cuatro jardineros preserva las semillas de la Tierra.',
    synopsis:
      'Lejos de las rutas comerciales interestelares, la estación Silvestre-IV funciona como un jardín suspendido en el silencio del cosmos. Su misión no es conquistar mundos, sino mantener vivas tres mil especies de árboles, musgos y flores terrestres mediante cúpulas de luz solar simulada. Cuando detectan una señal de radio proveniente de una luna helada que creían deshabitada, los guardianes del invernadero descubren que la vida siempre encuentra rendijas por donde brotar.',
    coverStyle: { bg: '#6E889E', accent: '#F7F4EC', secondary: '#C5D5DF', ribbon: '#D5B878', motif: 'stars' },
    chapters: [
      {
        title: 'Capítulo I. Luz artificial sobre los abedules',
        paragraphs: [
          'En la cúpula tres, el amanecer duraba exactamente cuarenta minutos. Los paneles difusores imitaban con precisión la luz filtrada entre ramas de abedul para que los helechos del suelo no extrañaran la gravedad ni el viento de la Tierra.',
          'Elena anotó en su cuaderno de papel reciclado la humedad del musgo antes de revisar los sensores externos. Fuera del cristal blindado solo existía la negrura aterciopelada del espacio, salpicada por el brillo ámbar del planeta Kepler-18.'
        ]
      },
      {
        title: 'Capítulo II. Una frecuencia entre las raíces',
        paragraphs: [
          'El receptor acústico captó el sonido al mediodía: no era un código binario ni una alarma de socorro, sino el zumbido rítmico de algo muy parecido a un enjambre de abejas mezclado con el crujido de madera vieja.',
          'Al triangular el origen, descubrieron que provenía de una antigua sonda botánica lanzada dos siglos antes y olvidada en un valle protegido de la luna vecina.'
        ]
      },
      {
        title: 'Capítulo III. El primer brote fuera de casa',
        paragraphs: [
          'Cuando descendieron en el módulo de exploración, encontraron una grieta geotérmica cubierta por una alfombra vibrante de tréboles y campanillas azules que habían adaptado sus pétalos para capturar la tenue luz estelar. La naturaleza no había necesitado instrucciones para hacer de aquel rincón un hogar.'
        ]
      }
    ]
  },
  {
    id: 'cuaderno-de-los-rios-olvidadizos',
    title: 'Cuaderno de los ríos sin mapa',
    author: 'Mateo Soler',
    genre: 'Aventuras',
    type: 'Novela',
    year: '2022',
    pages: 312,
    featuredByDormouse: false,
    curatorAttribution: 'Selección de Mariana Solís, curadora de Komorebi',
    editorialNote:
      '«Para quienes disfrutan seguir un arroyo hasta su nacimiento con cuaderno de acuarelas en mano».',
    shortDesc:
      'Tres amigos cartógrafos emprenden una expedición en barca de madera para dibujar el curso de un río que cambia de cauce cada otoño.',
    synopsis:
      'En los confines del valle de Bruma, el río Serpiente nunca aparece dos veces en el mismo lugar en los mapas antiguos. Armados con teodolitos de latón, acuarelas, tiendas de lona y una barca construida por ellos mismos, Alma, Bruno y Sofía remontan sus aguas durante seis semanas. A lo largo del viaje encuentran aldeas lacustres, puentes de piedra cubiertos de hiedra y hospitalarios guardianes de esclusas que conservan historias orales de siglos.',
    coverStyle: { bg: '#7E98AD', accent: '#F7F4EC', secondary: '#E8D9BD', ribbon: '#A9B9A0', motif: 'river' },
    chapters: [
      {
        title: 'Capítulo I. Botadura en el remanso',
        paragraphs: [
          'La barca Avellana tocó el agua al despuntar el alba, levantando apenas un círculo de ondas doradas sobre el espejo del remanso. Bruno aseguró las cajas estancas con los cuadernos de dibujo mientras Sofía desplegaba el mapa en blanco.',
          '—Si el río decide desviarse hacia el bosque de alisos, nosotros iremos detrás —dijo Alma empuñando el remo de fresno—. Un buen cartógrafo no corrige al paisaje; aprende a seguirle el paso.'
        ]
      },
      {
        title: 'Capítulo II. El puente de las siete piedras',
        paragraphs: [
          'Al quinto día, la corriente se estrechó entre paredes de roca tapizadas de helechos colgantes. Allí encontraron un puente tan antiguo que las raíces de dos robles centenarios formaban parte de su barandilla.',
          'En la orilla, un anciano pescador les ofreció sopa caliente de castañas y les señaló un afluente oculto tras una cortina de sauces llorones.'
        ]
      },
      {
        title: 'Capítulo III. Donde nace la niebla',
        paragraphs: [
          'En el nacimiento del río, una laguna cristalina reflejaba las nubes como un lienzo recién pintado. Comprendieron entonces por qué ningún mapa podía fijar su curso: el río era un ser vivo que cada año elegía qué tierras necesitaban beber.'
        ]
      }
    ]
  },
  {
    id: 'las-veladas-del-tilo-centenario',
    title: 'Las veladas del tilo centenario',
    author: 'Eugenio Montalvo',
    genre: 'Literatura clásica',
    type: 'Antología de cuentos',
    year: '1928',
    pages: 198,
    featuredByDormouse: false,
    curatorAttribution: 'Edición rescatada por el equipo de conservación de Komorebi',
    editorialNote:
      '«Doce estampas literarias recuperadas de una antigua imprenta rural, escritas con la hospitalidad de las noches de verano».',
    shortDesc:
      'Doce relatos breves narrados por los vecinos de una aldea rural bajo la copa de un tilo gigante durante las noches de verano.',
    synopsis:
      'Publicado originalmente en una pequeña imprenta artesanal de provincia y rescatado para esta biblioteca digital, este volumen reúne doce estampas literarias sobre la amistad, la generosidad entre vecinos, los oficios olvidados y la belleza de lo cotidiano. Cada relato está introducido por una breve acuarela verbal del paisaje que rodea la plaza del pueblo al caer la tarde.',
    coverStyle: { bg: '#6E6354', accent: '#D5B878', secondary: '#F7F4EC', ribbon: '#D9AEB1', motif: 'tree' },
    chapters: [
      {
        title: 'Capítulo I. El banco de piedra junto al tronco',
        paragraphs: [
          'Cuando el calor de julio empezaba a ceder y las golondrinas trazaban sus últimos círculos sobre los tejados de pizarra, los habitantes de Valdeluz sacaban sus sillas de enea hasta la sombra generosa del tilo mayor.',
          'Allí no había prisa ni relojes que marcaran el final de la conversación. Bastaba que alguien encendiera un farol de aceite para que comenzara la primera historia de la noche.'
        ]
      },
      {
        title: 'Capítulo II. El panadero que guardaba levadura de cien años',
        paragraphs: [
          'Don Anselmo aseguraba que la masa madre de su obrador había sido iniciada por su bisabuela el día en que se plantó el tilo de la plaza. Cada mañana amasaba con el mismo gesto pausado, convencido de que el pan absorbía el ánimo de quien lo preparaba.'
        ]
      },
      {
        title: 'Capítulo III. La última hoja del otoño',
        paragraphs: [
          'En noviembre, cuando el tilo quedaba desnudo mostrando la arquitectura noble de sus ramas contra el cielo gris, los niños recogían sus hojas amarillas para guardarlas entre las páginas de sus libros escolares, prolongando el verano hasta la primavera siguiente.'
        ]
      }
    ]
  },
  {
    id: 'la-casa-de-las-ventanas-abiertas',
    title: 'La casa de las ventanas abiertas',
    author: 'Beatriz Luján',
    genre: 'Drama',
    type: 'Novela',
    year: '2024',
    pages: 276,
    featuredByDormouse: false,
    curatorAttribution: 'Selección de Mariana Solís, curadora de Komorebi',
    editorialNote:
      '«Emotiva y luminosa; habla de reconciliarse con el pasado mientras se ordena una vieja biblioteca familiar».',
    shortDesc:
      'Tres hermanas regresan tras diez años a la casona de campo de su infancia para catalogar la biblioteca de su madre antes de decidir el futuro de la propiedad.',
    synopsis:
      'Durante una primavera lluviosa, Lucía, Carmen y Daniela conviven nuevamente bajo el mismo techo de vigas de castaño. Lo que parecía un trámite rápido de inventario se convierte en un viaje emocional cuando descubren notas escritas por su madre dentro de cada libro, revelando sueños, dudas y pequeños actos de amor que nunca habían comprendido en su juventud.',
    coverStyle: { bg: '#B97965', accent: '#F7F4EC', secondary: '#E8C9C8', ribbon: '#A9BED0', motif: 'window' },
    chapters: [
      {
        title: 'Capítulo I. Polvo dorado en el desván',
        paragraphs: [
          'Abrir los postigos de madera del salón principal fue como dejar entrar de golpe diez años de primavera. El aire fresco arrastró el olor a madera húmeda y lavanda seca que siempre había caracterizado la casa.',
          '—Empecemos por las estanterías del pasillo —propuso Carmen, atándose un pañuelo verde salvia en el cabello—. Si nos organizamos, terminaremos antes del domingo.'
        ]
      },
      {
        title: 'Capítulo II. Notas entre páginas amarillentas',
        paragraphs: [
          'Al abrir un ejemplar gastado de jardinería práctica, Lucía encontró una postal sin enviar fechada en mayo de 1998. En el reverso, la letra de su madre decía: «Hoy las peonías han abierto por fin. Ojalá mis hijas nunca olviden darse tiempo para florecer a su propio ritmo».'
        ]
      },
      {
        title: 'Capítulo III. El jardín vuelve a respirar',
        paragraphs: [
          'El domingo por la tarde, ninguna de las tres hablaba ya de vender la casa. Habían podado los rosales silvestres, limpiado la mesa del porche y decidido convertir el antiguo granero en una sala de lectura abierta para los vecinos de la comarca.'
        ]
      }
    ]
  },
  {
    id: 'pequenos-refugios-para-dias-nublados',
    title: 'Pequeños refugios para días nublados',
    author: 'Sofía Aranda',
    genre: 'Contemporánea',
    type: 'Ensayo poético',
    year: '2025',
    pages: 164,
    featuredByDormouse: false,
    curatorAttribution: 'Selección de Adrián Paredes, cuadernos contemporáneos',
    editorialNote:
      '«Un libro compañero para leer a sorbos; cada capítulo se siente como una conversación tranquila junto a una ventana abierta».',
    shortDesc:
      'Una colección de reflexiones serenas sobre la lectura pausada, los paseos sin destino y el arte de crear espacios acogedores en medio del ruido moderno.',
    synopsis:
      'Escrito a lo largo de cuatro estaciones en una cabaña con vistas a un robledal, este ensayo poético invita a recuperar la atención plena a través de gestos sencillos: preparar una taza de té mirando por la ventana, subrayar un libro con lápiz, caminar bajo los árboles después de la lluvia y encontrar en las bibliotecas un espacio de hospitalidad gratuita y silenciosa.',
    coverStyle: { bg: '#87977A', accent: '#F7F4EC', secondary: '#E8D9BD', ribbon: '#D9AEB1', motif: 'teacup' },
    chapters: [
      {
        title: 'Capítulo I. El elogio de la pausa',
        paragraphs: [
          'Vivimos rodeados de pantallas que reclaman nuestra urgencia, pero el bosque nunca tiene prisa. Un roble tarda décadas en ofrecer una sombra amplia, y sin embargo nadie lo acusa de llegar tarde.',
          'Abrir un libro de papel o detenerse en un rincón silencioso de la red es un pequeño acto de soberanía: elegir durante media hora el ritmo de nuestros propios pensamientos.'
        ]
      },
      {
        title: 'Capítulo II. La luz que se filtra',
        paragraphs: [
          'La belleza rara vez aparece bajo focos deslumbrantes. Suele habitar en los bordes: en el rayo de sol que atraviesa una cortina de lino, en el vapor que dibuja espirales sobre una taza de cerámica o en una frase encontrada por azar en medio de una tarde gris.'
        ]
      },
      {
        title: 'Capítulo III. Habitantes de lo cotidiano',
        paragraphs: [
          'Cuidar un espacio —ya sea una habitación, un jardín o una biblioteca compartida— transforma también a quien lo habita. Cuando regresamos a los lugares que nos hacen bien, dejamos de ser visitantes para convertirnos en parte de su historia.'
        ]
      }
    ]
  }
];

// ============================================================================
// 2. ILUSTRACIONES EDITORIALES SVG CON ACABADO ACUARELA (ROMANTIC WOODLAND)
// ============================================================================

/**
 * Viñeta botánica fina en tinta nogal y verde salvia / rosa antiguo para separadores editoriales.
 */
const BotanicalDivider = ({ variant = 'sage' }) => {
  const blossomColor = variant === 'rose' ? '#D9AEB1' : variant === 'blue' ? '#A9BED0' : '#D5B878';
  return (
    <div className="flex items-center justify-center gap-3 my-2 select-none" aria-hidden="true">
      <div className="h-px w-14 sm:w-24 bg-[#51483B]/15" />
      <svg viewBox="0 0 120 26" className="w-24 h-5 overflow-visible">
        <path
          d="M 10 14 Q 36 10 60 14 Q 84 18 110 14"
          stroke="#87977A"
          strokeWidth="1.2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M 32 12 Q 25 6 19 9 Q 25 14 32 12 Z" fill="#A9B9A0" />
        <path d="M 44 13 Q 39 19 33 17 Q 38 12 44 13 Z" fill="#87977A" />
        <path d="M 88 15 Q 95 9 101 12 Q 95 17 88 15 Z" fill="#A9B9A0" />
        <path d="M 76 14 Q 81 20 87 18 Q 82 13 76 14 Z" fill="#87977A" />
        <circle cx="60" cy="14" r="3.6" fill={blossomColor} stroke="#51483B" strokeWidth="0.8" />
        <circle cx="60" cy="14" r="1.2" fill="#F7F4EC" />
      </svg>
      <div className="h-px w-14 sm:w-24 bg-[#51483B]/15" />
    </div>
  );
};

/**
 * Ilustración protagonista del Hero: Ventanal francés abierto de par en par hacia un jardín florido
 * con hortensias azul bruma, rosas antiguas, luz solar cálida, escritorio de madera clara con libros,
 * correspondencia lacrada y taza de té. Textura orgánica de acuarela mediante filtros SVG.
 */
const HeroForestLibraryIllustration = () => (
  <svg
    viewBox="0 0 660 500"
    className="w-full h-auto max-w-2xl mx-auto select-none"
    role="img"
    aria-label="Ilustración en estilo acuarela editorial de un ventanal francés de madera clara abierto hacia un jardín florido con hortensias azul bruma, rosas antiguas, libros abiertos y luz solar cálida"
  >
    <defs>
      {/* Filtro sutil de textura de papel y borde de acuarela */}
      <filter id="watercolorWash" x="-8%" y="-8%" width="116%" height="116%">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="11" result="noise" />
        <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.5" xChannelSelector="R" yChannelSelector="G" />
      </filter>

      {/* Degradados suaves de acuarela */}
      <linearGradient id="parisSkyWash" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#C5D5DF" stopOpacity="0.85" />
        <stop offset="52%" stopColor="#E6EEF3" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#F7F4EC" stopOpacity="0.95" />
      </linearGradient>

      <radialGradient id="komorebiSunHalo" cx="68%" cy="22%" r="62%">
        <stop offset="0%" stopColor="#F7F4EC" stopOpacity="0.95" />
        <stop offset="35%" stopColor="#D5B878" stopOpacity="0.45" />
        <stop offset="75%" stopColor="#E8C9C8" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#F7F4EC" stopOpacity="0" />
      </radialGradient>

      <linearGradient id="sunRayDiagonal" x1="100%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.62" />
        <stop offset="55%" stopColor="#D5B878" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#F7F4EC" stopOpacity="0" />
      </linearGradient>

      <linearGradient id="lightWoodDesk" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#E9D8BE" />
        <stop offset="55%" stopColor="#DFC9A8" />
        <stop offset="100%" stopColor="#CFB48E" />
      </linearGradient>

      <linearGradient id="windowFrameWood" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#F3ECE0" />
        <stop offset="50%" stopColor="#E7DAC5" />
        <stop offset="100%" stopColor="#D9C7AB" />
      </linearGradient>

      <clipPath id="archWindowClip">
        <path d="M 135 375 L 135 165 A 195 155 0 0 1 525 165 L 525 375 Z" />
      </clipPath>
    </defs>

    {/* Halo atmosférico detrás de la composición */}
    <ellipse cx="330" cy="245" rx="305" ry="225" fill="url(#komorebiSunHalo)" />

    {/* =====================================================================
        PAISAJE DEL JARDÍN FLORIDO A TRAVÉS DEL VENTANAL FRANCÉS
       ===================================================================== */}
    <g clipPath="url(#archWindowClip)">
      {/* Cielo azul empolvado */}
      <rect x="125" y="10" width="410" height="370" fill="url(#parisSkyWash)" />

      {/* Resplandor solar entre copas */}
      <circle cx="430" cy="95" r="95" fill="url(#komorebiSunHalo)" />

      {/* Arboleda distante en acuarela verde salvia y azul bruma */}
      <g filter="url(#watercolorWash)" opacity="0.72">
        <circle cx="195" cy="165" r="78" fill="#A9B9A0" />
        <circle cx="275" cy="148" r="85" fill="#87977A" />
        <circle cx="385" cy="142" r="92" fill="#A9B9A0" />
        <circle cx="475" cy="168" r="80" fill="#87977A" />
        <path d="M 130 275 Q 260 225 385 255 T 535 245 L 535 380 L 130 380 Z" fill="#A9B9A0" />
      </g>

      {/* Sendero florido del jardín */}
      <path
        d="M 290 375 Q 320 315 352 275 L 372 275 Q 355 320 348 375 Z"
        fill="#F7F4EC"
        opacity="0.75"
      />

      {/* Arbustos de hortensias Azul Bruma (#A9BED0 / #C5D5DF) a la izquierda */}
      <g filter="url(#watercolorWash)">
        <ellipse cx="185" cy="318" rx="68" ry="48" fill="#7C9070" opacity="0.82" />
        <circle cx="165" cy="296" r="24" fill="#A9BED0" />
        <circle cx="196" cy="288" r="26" fill="#C5D5DF" />
        <circle cx="215" cy="310" r="22" fill="#A9BED0" />
        <circle cx="172" cy="322" r="20" fill="#C5D5DF" />
      </g>
      {/* Detalles florales de hortensias */}
      <g fill="#F7F4EC" opacity="0.78">
        <circle cx="162" cy="292" r="2.3" />
        <circle cx="170" cy="298" r="2" />
        <circle cx="194" cy="284" r="2.5" />
        <circle cx="202" cy="291" r="2" />
        <circle cx="214" cy="308" r="2.2" />
      </g>

      {/* Rosales silvestres en Rosa Antiguo (#D9AEB1) y Rosa Pétalo (#E8C9C8) a la derecha */}
      <g filter="url(#watercolorWash)">
        <ellipse cx="468" cy="315" rx="74" ry="52" fill="#87977A" opacity="0.85" />
        <circle cx="435" cy="292" r="18" fill="#D9AEB1" />
        <circle cx="465" cy="278" r="21" fill="#E8C9C8" />
        <circle cx="492" cy="298" r="19" fill="#D9AEB1" />
        <circle cx="452" cy="318" r="17" fill="#E8C9C8" />
        <circle cx="484" cy="324" r="16" fill="#D9AEB1" />
      </g>
      {/* Centros de rosas en miel suave */}
      <g fill="#D5B878" opacity="0.85">
        <circle cx="435" cy="292" r="3" />
        <circle cx="465" cy="278" r="3.2" />
        <circle cx="492" cy="298" r="2.8" />
        <circle cx="452" cy="318" r="2.5" />
      </g>

      {/* Ramas colgantes de salvia y flores desde el arco superior */}
      <g>
        <path d="M 140 135 Q 205 152 255 122" stroke="#6F8263" strokeWidth="2" fill="none" />
        <ellipse cx="175" cy="144" rx="9" ry="4" transform="rotate(15 175 144)" fill="#87977A" />
        <ellipse cx="208" cy="143" rx="9" ry="4" transform="rotate(-10 208 143)" fill="#A9B9A0" />
        <circle cx="232" cy="133" r="5.5" fill="#E8C9C8" />
        <circle cx="192" cy="149" r="5" fill="#D9AEB1" />

        <path d="M 520 130 Q 455 155 402 124" stroke="#6F8263" strokeWidth="2" fill="none" />
        <ellipse cx="482" cy="142" rx="9" ry="4" transform="rotate(-16 482 142)" fill="#87977A" />
        <ellipse cx="445" cy="144" rx="9" ry="4" transform="rotate(12 445 144)" fill="#A9B9A0" />
        <circle cx="424" cy="135" r="5.5" fill="#C5D5DF" />
        <circle cx="466" cy="148" r="5" fill="#A9BED0" />
      </g>

      {/* Rayos de luz Komorebi entrando por el ventanal */}
      <g className="komorebi-rays">
        <polygon points="465,30 530,65 255,375 180,375" fill="url(#sunRayDiagonal)" />
        <polygon points="375,20 425,40 165,355 125,330" fill="url(#sunRayDiagonal)" opacity="0.7" />
      </g>
    </g>

    {/* =====================================================================
        ARCO Y HOJAS ABIERTAS DEL VENTANAL FRANCÉS (MADERA CLARA / MARFIL)
       ===================================================================== */}
    <path
      d="M 135 375 L 135 165 A 195 155 0 0 1 525 165 L 525 375"
      fill="none"
      stroke="#51483B"
      strokeWidth="2.2"
    />
    <path
      d="M 125 375 L 125 162 A 205 165 0 0 1 535 162 L 535 375"
      fill="none"
      stroke="#D5C3A6"
      strokeWidth="9"
    />
    <path
      d="M 121 375 L 121 162 A 209 169 0 0 1 539 162 L 539 375"
      fill="none"
      stroke="#51483B"
      strokeWidth="1.2"
      opacity="0.55"
    />

    {/* Batiente izquierdo entreabierto hacia adentro */}
    <g>
      <polygon
        points="135,165 212,184 212,375 135,375"
        fill="url(#windowFrameWood)"
        fillOpacity="0.72"
        stroke="#51483B"
        strokeWidth="1.5"
      />
      <rect x="147" y="192" width="52" height="72" fill="#F7F4EC" fillOpacity="0.45" stroke="#51483B" strokeWidth="1.1" />
      <rect x="147" y="276" width="52" height="84" fill="#F7F4EC" fillOpacity="0.45" stroke="#51483B" strokeWidth="1.1" />
      {/* Picaporte de latón miel */}
      <circle cx="204" cy="272" r="3" fill="#D5B878" stroke="#51483B" strokeWidth="1" />
    </g>

    {/* Batiente derecho entreabierto hacia adentro */}
    <g>
      <polygon
        points="525,165 448,184 448,375 525,375"
        fill="url(#windowFrameWood)"
        fillOpacity="0.72"
        stroke="#51483B"
        strokeWidth="1.5"
      />
      <rect x="461" y="192" width="52" height="72" fill="#F7F4EC" fillOpacity="0.45" stroke="#51483B" strokeWidth="1.1" />
      <rect x="461" y="276" width="52" height="84" fill="#F7F4EC" fillOpacity="0.45" stroke="#51483B" strokeWidth="1.1" />
      <circle cx="456" cy="272" r="3" fill="#D5B878" stroke="#51483B" strokeWidth="1" />
    </g>

    {/* Cortina ligera de lino marfil recogida a ambos lados */}
    <path
      d="M 118 125 Q 146 215 112 315 Q 102 348 118 375 L 92 375 Q 84 240 104 125 Z"
      fill="#F7F4EC"
      stroke="#51483B"
      strokeWidth="1.2"
      opacity="0.92"
    />
    <path
      d="M 105 268 Q 124 274 134 265"
      stroke="#D9AEB1"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />

    <path
      d="M 542 125 Q 514 215 548 315 Q 558 348 542 375 L 568 375 Q 576 240 556 125 Z"
      fill="#F7F4EC"
      stroke="#51483B"
      strokeWidth="1.2"
      opacity="0.92"
    />
    <path
      d="M 555 268 Q 536 274 526 265"
      stroke="#D9AEB1"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />

    {/* =====================================================================
        ESCRITORIO DE LECTURA FRENTE AL VENTANAL (LIBROS, CARTA LACRADA, TÉ)
       ===================================================================== */}
    <rect
      x="68"
      y="375"
      width="524"
      height="16"
      rx="4"
      fill="url(#lightWoodDesk)"
      stroke="#51483B"
      strokeWidth="1.6"
    />
    <rect
      x="88"
      y="391"
      width="484"
      height="14"
      fill="#D7BE9A"
      stroke="#51483B"
      strokeWidth="1.3"
    />

    {/* Pila de libros encuadernados a la izquierda del escritorio */}
    <g transform="translate(112, 331)">
      <rect x="0" y="28" width="96" height="16" rx="3" fill="#A9BED0" stroke="#51483B" strokeWidth="1.4" />
      <rect x="8" y="31" width="80" height="10" rx="1.5" fill="#F7F4EC" />
      <rect x="8" y="13" width="84" height="15" rx="3" fill="#D9AEB1" stroke="#51483B" strokeWidth="1.4" />
      <rect x="15" y="16" width="70" height="9" rx="1.5" fill="#F7F4EC" />
      <rect x="16" y="0" width="72" height="13" rx="3" fill="#87977A" stroke="#51483B" strokeWidth="1.4" />
      <line x1="26" y1="6.5" x2="76" y2="6.5" stroke="#D5B878" strokeWidth="1.5" />
    </g>

    {/* Libro abierto en el centro del escritorio con marcapáginas de cinta rosa */}
    <g transform="translate(245, 344)">
      <path
        d="M 8 28 Q 48 18 82 27 L 82 33 Q 48 25 6 33 Z"
        fill="#D5C3A6"
        stroke="#51483B"
        strokeWidth="1.3"
      />
      <path
        d="M 156 28 Q 116 18 82 27 L 82 33 Q 116 25 158 33 Z"
        fill="#D5C3A6"
        stroke="#51483B"
        strokeWidth="1.3"
      />
      <path
        d="M 12 24 Q 48 12 82 23 L 82 30 Q 48 20 12 29 Z"
        fill="#F7F4EC"
        stroke="#51483B"
        strokeWidth="1.4"
      />
      <path
        d="M 152 24 Q 116 12 82 23 L 82 30 Q 116 20 152 29 Z"
        fill="#EFE6D5"
        stroke="#51483B"
        strokeWidth="1.4"
      />
      {/* Cinta marcapáginas en rosa antiguo */}
      <path d="M 82 23 Q 78 36 86 45 L 81 43 L 77 46 Q 76 35 82 23 Z" fill="#D9AEB1" stroke="#51483B" strokeWidth="1" />
    </g>

    {/* Sobre de papelería artesanal lacrado y taza de porcelana a la derecha */}
    <g transform="translate(432, 336)">
      {/* Taza de porcelana marfil con té dorado */}
      <ellipse cx="78" cy="36" rx="22" ry="4.5" fill="#F7F4EC" stroke="#51483B" strokeWidth="1.3" />
      <path d="M 62 18 L 94 18 L 90 34 A 12 10 0 0 1 66 34 Z" fill="#F7F4EC" stroke="#51483B" strokeWidth="1.4" />
      <path d="M 94 21 Q 102 21 102 26 Q 102 31 92 31" fill="none" stroke="#51483B" strokeWidth="1.4" />
      <path d="M 73 12 Q 70 6 74 1 M 83 12 Q 80 6 84 1" stroke="#A9BED0" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      {/* Carta artesanal inclinada con sello de lacre */}
      <g transform="rotate(-6 26 28)">
        <rect x="0" y="18" width="52" height="22" rx="2" fill="#F7F4EC" stroke="#51483B" strokeWidth="1.3" />
        <path d="M 0 18 L 26 30 L 52 18" fill="none" stroke="#51483B" strokeWidth="1.1" />
        <circle cx="26" cy="29" r="4.2" fill="#B97965" stroke="#51483B" strokeWidth="0.9" />
      </g>
    </g>

    {/* Pequeñas flores prensadas y motas de luz Komorebi */}
    <g fill="#D5B878" opacity="0.85">
      <circle cx="228" cy="195" r="3" />
      <circle cx="395" cy="175" r="3.5" />
      <circle cx="348" cy="235" r="2.5" />
      <circle cx="268" cy="265" r="2.8" />
    </g>
  </svg>
);

/**
 * Ficha de personaje consistente del Lirón Bibliotecario (sin nombre propio):
 * Estilo acuarela editorial, pelaje crema (#F7F4EC / #F2E4CC) y avellana cálida (#C9A57C),
 * orejas redondeadas con interior rosa pétalo (#E8C9C8), bufanda verde salvia (#87977A)
 * con ribete miel (#D5B878) y libro abierto. Mantiene exactamente la misma fisonomía
 * en todas sus apariciones.
 */
const DormouseLibrarianIllustration = ({ size = 'md', message, showStudioBadge = false }) => {
  const dimensions =
    size === 'xs'
      ? 'w-16 h-16'
      : size === 'sm'
      ? 'w-28 h-28'
      : size === 'lg'
      ? 'w-44 h-44'
      : 'w-36 h-36';
  return (
    <div className="inline-flex flex-col items-center">
      <svg
        viewBox="0 0 220 220"
        className={`${dimensions} select-none`}
        role="img"
        aria-label="Ilustración en estilo acuarela del pequeño lirón bibliotecario con bufanda verde salvia y ribete miel sosteniendo un libro abierto"
      >
        <defs>
          <radialGradient id="dormouseHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C5D5DF" stopOpacity="0.48" />
            <stop offset="60%" stopColor="#E8C9C8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#F7F4EC" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Lavado suave de acuarela azul cielo y rosa pétalo */}
        <circle cx="110" cy="112" r="96" fill="url(#dormouseHalo)" />

        {/* Libros encuadernados sobre los que se sienta */}
        <rect x="36" y="176" width="148" height="20" rx="4" fill="#A9BED0" stroke="#51483B" strokeWidth="1.6" />
        <rect x="44" y="180" width="132" height="12" rx="2" fill="#F7F4EC" />
        <line x1="48" y1="184" x2="170" y2="184" stroke="#B9A788" strokeWidth="0.9" />
        <line x1="48" y1="188" x2="165" y2="188" stroke="#B9A788" strokeWidth="0.9" />

        <rect x="46" y="156" width="128" height="20" rx="4" fill="#D9AEB1" stroke="#51483B" strokeWidth="1.6" />
        <rect x="54" y="160" width="112" height="12" rx="2" fill="#F7F4EC" />
        <line x1="58" y1="164" x2="160" y2="164" stroke="#B9A788" strokeWidth="0.9" />
        <line x1="58" y1="168" x2="156" y2="168" stroke="#B9A788" strokeWidth="0.9" />

        {/* Cola curva de pelaje avellana */}
        <path
          d="M 142 142 Q 186 138 184 104 Q 182 82 166 86"
          stroke="#B58E69"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />

        {/* Cuerpo y barriguita crema */}
        <ellipse cx="110" cy="126" rx="34" ry="32" fill="#C9A57C" stroke="#51483B" strokeWidth="1.6" />
        <ellipse cx="106" cy="129" rx="21" ry="22" fill="#F7F4EC" />

        {/* Orejas redondeadas con interior rosa pétalo */}
        <circle cx="84" cy="68" r="14" fill="#C9A57C" stroke="#51483B" strokeWidth="1.6" />
        <circle cx="84" cy="68" r="8" fill="#E8C9C8" />
        <circle cx="134" cy="68" r="14" fill="#C9A57C" stroke="#51483B" strokeWidth="1.6" />
        <circle cx="134" cy="68" r="8" fill="#E8C9C8" />

        {/* Cabeza y rostro */}
        <ellipse cx="109" cy="84" rx="28" ry="24" fill="#C9A57C" stroke="#51483B" strokeWidth="1.6" />
        <ellipse cx="106" cy="91" rx="16" ry="12" fill="#F7F4EC" />

        {/* Ojos expresivos y brillo */}
        <circle cx="96" cy="81" r="4" fill="#51483B" />
        <circle cx="94.8" cy="79.5" r="1.4" fill="#F7F4EC" />
        <circle cx="118" cy="81" r="4" fill="#51483B" />
        <circle cx="116.8" cy="79.5" r="1.4" fill="#F7F4EC" />

        {/* Mejillas suaves en rosa pétalo */}
        <ellipse cx="89" cy="89" rx="4" ry="2.2" fill="#D9AEB1" opacity="0.65" />
        <ellipse cx="123" cy="89" rx="4" ry="2.2" fill="#D9AEB1" opacity="0.65" />

        {/* Hocico y bigotes */}
        <ellipse cx="106" cy="88" rx="3.2" ry="2.2" fill="#B97965" />
        <path d="M 101 93 Q 106 97 111 93" stroke="#51483B" strokeWidth="1.4" strokeLinecap="round" fill="none" />

        <line x1="88" y1="88" x2="74" y2="85" stroke="#51483B" strokeWidth="0.9" opacity="0.6" />
        <line x1="88" y1="92" x2="75" y2="93" stroke="#51483B" strokeWidth="0.9" opacity="0.6" />
        <line x1="124" y1="88" x2="138" y2="85" stroke="#51483B" strokeWidth="0.9" opacity="0.6" />
        <line x1="124" y1="92" x2="137" y2="93" stroke="#51483B" strokeWidth="0.9" opacity="0.6" />

        {/* Bufanda verde salvia con ribete miel */}
        <path
          d="M 83 103 Q 109 113 135 103 Q 137 112 131 116 Q 109 124 86 116 Q 81 111 83 103 Z"
          fill="#87977A"
          stroke="#51483B"
          strokeWidth="1.5"
        />
        <path
          d="M 121 113 L 128 136 L 137 133 L 131 111 Z"
          fill="#87977A"
          stroke="#51483B"
          strokeWidth="1.4"
        />
        <line x1="124" y1="132" x2="136" y2="129" stroke="#D5B878" strokeWidth="2" />

        {/* Libro abierto en sus patitas */}
        <path
          d="M 84 128 Q 106 123 108 130 L 108 150 Q 96 144 82 148 Z"
          fill="#F7F4EC"
          stroke="#51483B"
          strokeWidth="1.4"
        />
        <path
          d="M 132 128 Q 110 123 108 130 L 108 150 Q 120 144 134 148 Z"
          fill="#E8D9BD"
          stroke="#51483B"
          strokeWidth="1.4"
        />
        <circle cx="83" cy="138" r="5" fill="#E8C9C8" stroke="#51483B" strokeWidth="1.3" />
        <circle cx="133" cy="138" r="5" fill="#E8C9C8" stroke="#51483B" strokeWidth="1.3" />

        {/* Hojita de salvia y destello miel */}
        <path d="M 164 52 Q 176 42 184 52 Q 174 62 164 52 Z" fill="#87977A" opacity="0.85" />
        <circle cx="52" cy="54" r="2.8" fill="#D5B878" />
      </svg>
      {message && (
        <span className="mt-1.5 text-xs italic text-[#51483B]/80 font-serif text-center max-w-[220px]">
          {message}
        </span>
      )}
      {showStudioBadge && (
        <span className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C5D5DF]/40 border border-[#A9BED0]/60 text-[10px] text-[#51483B]/80">
          Ficha de personaje · Espacio listo para acuarela final de estudio
        </span>
      )}
    </div>
  );
};

/**
 * Puertas ilustradas SVG en arco francés para cada categoría literaria (Romantic Woodland).
 */
const CategoryDoorIllustration = ({ genre, compact = false }) => {
  const configs = {
    'Fantasía': { frame: '#87977A', door: '#DFC9A8', windowGlow: '#F7F4EC', accent: '#D5B878', floral: '#E8C9C8', symbol: 'moon' },
    'Romance': { frame: '#D9AEB1', door: '#E8C9C8', windowGlow: '#F7F4EC', accent: '#B97965', floral: '#C5D5DF', symbol: 'rose' },
    'Misterio': { frame: '#51483B', door: '#7A6B58', windowGlow: '#E8D9BD', accent: '#D5B878', floral: '#A9BED0', symbol: 'key' },
    'Ciencia ficción': { frame: '#A9BED0', door: '#C5D5DF', windowGlow: '#F7F4EC', accent: '#51483B', floral: '#D5B878', symbol: 'orbit' },
    'Aventuras': { frame: '#9C8265', door: '#D8C29F', windowGlow: '#F7F4EC', accent: '#87977A', floral: '#C5D5DF', symbol: 'compass' },
    'Literatura clásica': { frame: '#7A6B58', door: '#E8D9BD', windowGlow: '#F7F4EC', accent: '#D5B878', floral: '#D9AEB1', symbol: 'quill' },
    'Drama': { frame: '#B97965', door: '#E3B9A4', windowGlow: '#F7F4EC', accent: '#51483B', floral: '#A9B9A0', symbol: 'window' },
    'Contemporánea': { frame: '#A9B9A0', door: '#E8D9BD', windowGlow: '#F7F4EC', accent: '#87977A', floral: '#D9AEB1', symbol: 'leaf' }
  };

  const c = configs[genre] || configs['Fantasía'];
  const sizeClass = compact ? 'w-14 h-16' : 'w-20 h-24 sm:w-24 sm:h-28';

  return (
    <svg viewBox="0 0 110 130" className={`${sizeClass} shrink-0 transition-transform duration-300 group-hover:scale-105`}>
      <path
        d="M 18 122 L 18 54 A 37 37 0 0 1 92 54 L 92 122 Z"
        fill={c.frame}
        stroke="#51483B"
        strokeWidth="1.5"
      />
      <path
        d="M 26 122 L 26 56 A 29 29 0 0 1 84 56 L 84 122 Z"
        fill={c.door}
        stroke="#51483B"
        strokeWidth="1.4"
      />
      <circle cx="55" cy="54" r="15" fill={c.windowGlow} stroke="#51483B" strokeWidth="1.3" />

      {c.symbol === 'moon' && (
        <path d="M 58 45 A 9 9 0 1 0 63 60 A 7 7 0 1 1 58 45 Z" fill="#87977A" />
      )}
      {c.symbol === 'rose' && (
        <g>
          <circle cx="55" cy="53" r="5" fill="#D9AEB1" stroke="#51483B" strokeWidth="0.8" />
          <path d="M 55 58 L 55 65 M 55 61 L 60 59" stroke="#6F8063" strokeWidth="1.5" />
        </g>
      )}
      {c.symbol === 'key' && (
        <g stroke="#51483B" strokeWidth="1.5" fill="none">
          <circle cx="55" cy="49" r="3.5" />
          <line x1="55" y1="53" x2="55" y2="62" />
          <line x1="55" y1="59" x2="59" y2="59" />
        </g>
      )}
      {c.symbol === 'orbit' && (
        <g stroke="#51483B" strokeWidth="1.3" fill="none">
          <circle cx="55" cy="54" r="3" fill="#A9BED0" />
          <ellipse cx="55" cy="54" rx="10" ry="4" transform="rotate(-25 55 54)" />
        </g>
      )}
      {c.symbol === 'compass' && (
        <polygon points="55,44 58,54 55,64 52,54" fill="#B97965" stroke="#51483B" strokeWidth="1" />
      )}
      {c.symbol === 'quill' && (
        <path d="M 49 61 Q 54 48 62 46 Q 59 56 49 61 Z" fill="#87977A" stroke="#51483B" strokeWidth="1" />
      )}
      {c.symbol === 'window' && (
        <g stroke="#51483B" strokeWidth="1.2">
          <line x1="55" y1="39" x2="55" y2="69" />
          <line x1="40" y1="54" x2="70" y2="54" />
        </g>
      )}
      {c.symbol === 'leaf' && (
        <path d="M 48 59 Q 53 46 63 48 Q 59 58 48 59 Z" fill="#87977A" stroke="#51483B" strokeWidth="1" />
      )}

      <line x1="55" y1="74" x2="55" y2="122" stroke="#51483B" strokeWidth="0.9" opacity="0.35" />
      <circle cx="74" cy="92" r="2.6" fill="#D5B878" stroke="#51483B" strokeWidth="0.9" />

      {/* Guirnalda floral en arco */}
      <path d="M 22 44 Q 35 22 55 18 Q 75 22 88 44" stroke="#87977A" strokeWidth="2.2" fill="none" />
      <circle cx="34" cy="28" r="3.8" fill={c.floral} />
      <circle cx="55" cy="18" r="4.2" fill="#F7F4EC" stroke="#51483B" strokeWidth="0.7" />
      <circle cx="76" cy="28" r="3.8" fill={c.floral} />

      <rect x="12" y="120" width="86" height="6" rx="2" fill="#E8D9BD" stroke="#51483B" strokeWidth="1.1" />
    </svg>
  );
};

/**
 * Portada Editorial Ilustrada inspirada en encuadernaciones de papelería francesa clásica:
 * tela teñida, nervios sutiles en el lomo, exlibris tipográfico en marfil claro y viñeta grabada.
 */
const BookCoverArt = ({ book, size = 'md' }) => {
  const { bg, accent, secondary, ribbon, motif } = book.coverStyle;
  const heightClass =
    size === 'lg'
      ? 'h-80 w-56'
      : size === 'sm'
      ? 'h-36 w-24'
      : size === 'xs'
      ? 'h-28 w-20'
      : 'h-64 w-44';

  return (
    <div
      className={`${heightClass} relative rounded-r-lg rounded-l-xs shadow-sm overflow-hidden flex flex-col justify-between ${
        size === 'xs' ? 'p-2' : 'p-3.5'
      } select-none border border-[#51483B]/25 transition-transform duration-300`}
      style={{ backgroundColor: bg }}
    >
      {/* Lomo encuadernado con nervios editoriales */}
      <div
        className="absolute inset-y-0 left-0 w-3 opacity-25"
        style={{ background: 'linear-gradient(90deg, #2B241B 0%, transparent 100%)' }}
      />
      <div className="absolute inset-y-0 left-2.5 w-px bg-[#F7F4EC]/30" />

      {/* Cinta marcapáginas discreta en el borde superior */}
      {size !== 'xs' && (
        <div
          className="absolute top-0 right-4 w-2 h-5 rounded-b-xs opacity-90"
          style={{ backgroundColor: ribbon || accent }}
        />
      )}

      {/* Marco tipográfico interior */}
      <div
        className={`h-full w-full border rounded-xs ${
          size === 'xs' ? 'p-1.5' : 'p-2.5'
        } flex flex-col justify-between relative`}
        style={{ borderColor: `${accent}88` }}
      >
        {size !== 'xs' && (
          <div className="text-center">
            <span
              className="text-[8.5px] uppercase tracking-[0.2em] block opacity-90"
              style={{ color: secondary }}
            >
              Édition Komorebi
            </span>
            <div className="w-8 h-px mx-auto mt-1" style={{ backgroundColor: accent }} />
          </div>
        )}

        {/* Viñeta central grabada */}
        <div className="my-auto flex items-center justify-center">
          <svg viewBox="0 0 80 80" className={size === 'xs' ? 'w-9 h-9' : 'w-14 h-14'}>
            <circle cx="40" cy="40" r="30" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="2.5 2.5" />
            {motif === 'fern' && (
              <g stroke={secondary} strokeWidth="1.5" fill="none">
                <path d="M 40 62 Q 38 38 40 18" />
                <path d="M 40 50 L 28 43 M 40 42 L 26 34 M 40 34 L 29 26" />
                <path d="M 40 50 L 52 43 M 40 42 L 54 34 M 40 34 L 51 26" />
              </g>
            )}
            {motif === 'letter' && (
              <g stroke={secondary} strokeWidth="1.5" fill="none">
                <rect x="22" y="28" width="36" height="24" rx="2" />
                <path d="M 22 28 L 40 42 L 58 28" />
                <circle cx="40" cy="42" r="3" fill={accent} />
              </g>
            )}
            {motif === 'compass' && (
              <g stroke={secondary} strokeWidth="1.4" fill="none">
                <circle cx="40" cy="40" r="18" />
                <polygon points="40,22 44,40 40,58 36,40" fill={accent} />
              </g>
            )}
            {motif === 'stars' && (
              <g fill={accent}>
                <circle cx="40" cy="40" r="5.5" />
                <ellipse cx="40" cy="40" rx="22" ry="8" fill="none" stroke={secondary} strokeWidth="1.3" transform="rotate(-25 40 40)" />
                <circle cx="56" cy="28" r="2.2" />
                <circle cx="24" cy="50" r="2" />
              </g>
            )}
            {motif === 'river' && (
              <g stroke={secondary} strokeWidth="1.7" fill="none">
                <path d="M 24 24 Q 48 32 34 42 T 48 58" />
                <path d="M 32 22 Q 56 30 42 40 T 56 56" opacity="0.65" />
              </g>
            )}
            {motif === 'tree' && (
              <g>
                <line x1="40" y1="60" x2="40" y2="38" stroke={secondary} strokeWidth="2.3" />
                <circle cx="40" cy="33" r="14" fill={accent} opacity="0.88" />
              </g>
            )}
            {motif === 'window' && (
              <g stroke={secondary} strokeWidth="1.5" fill="none">
                <path d="M 28 58 L 28 34 A 12 12 0 0 1 52 34 L 52 58 Z" />
                <line x1="40" y1="22" x2="40" y2="58" />
                <line x1="28" y1="40" x2="52" y2="40" />
              </g>
            )}
            {motif === 'teacup' && (
              <g stroke={secondary} strokeWidth="1.5" fill="none">
                <path d="M 26 38 L 52 38 L 49 52 A 8 8 0 0 1 29 52 Z" fill={accent} fillOpacity="0.28" />
                <path d="M 52 41 Q 58 41 58 45 Q 58 49 51 49" />
                <path d="M 35 32 Q 33 27 36 23 M 43 32 Q 41 27 44 23" />
              </g>
            )}
          </svg>
        </div>

        {/* Cartela tipográfica en Marfil claro */}
        <div
          className={`text-center rounded-xs ${
            size === 'xs' ? 'py-1 px-1' : 'py-1.5 px-2'
          } bg-[#F7F4EC]/95 border border-[#51483B]/15`}
        >
          <h4
            className={`font-serif font-bold leading-tight line-clamp-2 text-[#51483B] ${
              size === 'xs' ? 'text-[9.5px]' : 'text-xs sm:text-[13px]'
            }`}
          >
            {book.title}
          </h4>
          {size !== 'xs' && (
            <p className="mt-0.5 text-[9.5px] tracking-wide font-sans text-[#51483B]/75 truncate">
              {book.author}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. COMPONENTE PRINCIPAL DE KOMOREBI
// ============================================================================

export default function App() {
  // 4 destinos principales + vistas de detalle: 'home' | 'library' | 'discover' | 'shelf' | 'book' | 'reader'
  const [activeView, setActiveView] = useState('home');
  const [previousView, setPreviousView] = useState('library');
  const [selectedBookId, setSelectedBookId] = useState(BOOKS_CATALOG[0].id);
  const [currentChapterIdx, setCurrentChapterIdx] = useState(0);

  // Filtros de Biblioteca (donde viven ahora las categorías literarias)
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Todos');
  const [selectedType, setSelectedType] = useState('Todos');
  const [sortBy, setSortBy] = useState('newest');
  const searchInputRef = useRef(null);

  // Hallazgo al azar en Descubrir
  const [randomDiscoveryBook, setRandomDiscoveryBook] = useState(BOOKS_CATALOG[1]);

  // Estantería personal persistida en localStorage
  // IMPORTANTE: Iniciamos vacía por defecto si no hay datos previos para respetar la regla de
  // no mostrar actividad ficticia simulada en "Continúa leyendo".
  const [shelf, setShelf] = useState(() => {
    try {
      const savedShelf = localStorage.getItem('komorebi_shelf_v1');
      if (savedShelf) return JSON.parse(savedShelf);
    } catch (e) {}
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem('komorebi_shelf_v1', JSON.stringify(shelf));
    } catch (e) {}
  }, [shelf]);

  // Perfil local del Habitante de Komorebi
  const [inhabitant, setInhabitant] = useState(() => {
    try {
      const savedUser = localStorage.getItem('komorebi_inhabitant_v1');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [nameInput, setNameInput] = useState('');

  // Modal informativo para enlaces legales/ayuda
  const [infoModal, setInfoModal] = useState(null);

  // Toast sutil artesanal
  const [toastMessage, setToastMessage] = useState(null);

  // Preferencias del Lector Digital persistidas en localStorage (tema por defecto: Marfil claro)
  const [readerPrefs, setReaderPrefs] = useState(() => {
    try {
      const savedPrefs = localStorage.getItem('komorebi_reader_prefs_v1');
      if (savedPrefs) return JSON.parse(savedPrefs);
    } catch (e) {}
    return { fontSize: 19, lineHeight: 1.85, theme: 'ivory' };
  });

  useEffect(() => {
    try {
      localStorage.setItem('komorebi_reader_prefs_v1', JSON.stringify(readerPrefs));
    } catch (e) {}
  }, [readerPrefs]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Navegación centralizada
  const navigateTo = (view, options = {}) => {
    if (view === 'book' || view === 'reader') {
      if (activeView !== 'book' && activeView !== 'reader') {
        setPreviousView(activeView);
      }
    }
    if (options.genre !== undefined) {
      setSelectedGenre(options.genre);
    }
    if (options.bookId) {
      setSelectedBookId(options.bookId);
    }
    if (typeof options.chapter === 'number') {
      setCurrentChapterIdx(options.chapter);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (options.focusSearch) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 120);
    }
  };

  // Atajos de teclado globales ( '/' para búsqueda rápida, flechas y Escape en el lector)
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === '/' && !isTyping && activeView !== 'reader') {
        e.preventDefault();
        navigateTo('library', { focusSearch: true });
      }

      if (activeView === 'reader') {
        const book = BOOKS_CATALOG.find((b) => b.id === selectedBookId) || BOOKS_CATALOG[0];
        if (e.key === 'Escape') {
          navigateTo('book', { bookId: book.id });
        } else if (e.key === 'ArrowRight' && currentChapterIdx < book.chapters.length - 1) {
          handleChapterChange(currentChapterIdx + 1);
        } else if (e.key === 'ArrowLeft' && currentChapterIdx > 0) {
          handleChapterChange(currentChapterIdx - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  // Gestión de Mi estantería
  const handleSaveToShelf = (bookId, status = 'want') => {
    setShelf((prev) => {
      const existing = prev[bookId];
      return {
        ...prev,
        [bookId]: {
          status,
          chapter: existing ? existing.chapter : 0,
          updatedAt: Date.now()
        }
      };
    });
    const messages = {
      want: 'Guardado en «Quiero leer» · Mi estantería',
      reading: 'Marcado en «Leyendo» · Disfruta tu momento Komorebi',
      finished: 'Marcado como «Terminado» · Hasta tu próximo Komorebi'
    };
    showToast(messages[status] || 'Estantería actualizada');
  };

  const handleRemoveFromShelf = (bookId) => {
    setShelf((prev) => {
      const updated = { ...prev };
      delete updated[bookId];
      return updated;
    });
    showToast('Libro retirado de Mi estantería');
  };

  const openBookReader = (bookId, startChapter = null) => {
    const book = BOOKS_CATALOG.find((b) => b.id === bookId) || BOOKS_CATALOG[0];
    const savedProgress = shelf[book.id]?.chapter ?? 0;
    const chapterToOpen = startChapter !== null ? startChapter : savedProgress;
    const clampedChapter = Math.min(Math.max(0, chapterToOpen), book.chapters.length - 1);

    if (activeView !== 'book' && activeView !== 'reader') {
      setPreviousView(activeView);
    }

    setSelectedBookId(book.id);
    setCurrentChapterIdx(clampedChapter);

    setShelf((prev) => ({
      ...prev,
      [book.id]: {
        status: prev[book.id]?.status === 'finished' ? 'finished' : 'reading',
        chapter: clampedChapter,
        updatedAt: Date.now()
      }
    }));

    setActiveView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChapterChange = (newIdx) => {
    setCurrentChapterIdx(newIdx);
    setShelf((prev) => ({
      ...prev,
      [selectedBookId]: {
        status: prev[selectedBookId]?.status === 'finished' ? 'finished' : 'reading',
        chapter: newIdx,
        updatedAt: Date.now()
      }
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRandomDiscovery = () => {
    const candidates = BOOKS_CATALOG.filter((b) => b.id !== randomDiscoveryBook.id);
    const chosen = candidates[Math.floor(Math.random() * candidates.length)] || BOOKS_CATALOG[0];
    setRandomDiscoveryBook(chosen);
    showToast(`Un rayito de Komorebi: «${chosen.title}»`);
  };

  // Libros filtrados para Biblioteca
  const filteredBooks = useMemo(() => {
    return BOOKS_CATALOG.filter((book) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.shortDesc.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q);
      const matchesGenre = selectedGenre === 'Todos' || book.genre === selectedGenre;
      const matchesType = selectedType === 'Todos' || book.type === selectedType;
      return matchesQuery && matchesGenre && matchesType;
    }).sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return Number(b.year) - Number(a.year);
    });
  }, [searchQuery, selectedGenre, selectedType, sortBy]);

  const currentBook = useMemo(
    () => BOOKS_CATALOG.find((b) => b.id === selectedBookId) || BOOKS_CATALOG[0],
    [selectedBookId]
  );

  const featuredDormouseBook = useMemo(
    () => BOOKS_CATALOG.find((b) => b.featuredByDormouse) || BOOKS_CATALOG[0],
    []
  );

  const shelfBooks = useMemo(() => {
    return Object.entries(shelf)
      .map(([id, meta]) => {
        const book = BOOKS_CATALOG.find((b) => b.id === id);
        return book ? { ...book, shelfMeta: meta } : null;
      })
      .filter(Boolean)
      .sort((a, b) => (b.shelfMeta.updatedAt || 0) - (a.shelfMeta.updatedAt || 0));
  }, [shelf]);

  // Libros actualmente en lectura real (para la sección "Continúa leyendo" del Inicio)
  const currentlyReadingBooks = useMemo(
    () => shelfBooks.filter((b) => b.shelfMeta.status === 'reading'),
    [shelfBooks]
  );

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const cleanName = nameInput.trim() || 'Habitante del bosque';
    const profile = { name: cleanName };
    setInhabitant(profile);
    try {
      localStorage.setItem('komorebi_inhabitant_v1', JSON.stringify(profile));
    } catch (err) {}
    setAuthModalOpen(false);
    showToast(`Qué bueno que encontraste el camino, ${cleanName}`);
  };

  const handleLogout = () => {
    setInhabitant(null);
    try {
      localStorage.removeItem('komorebi_inhabitant_v1');
    } catch (err) {}
    setAuthModalOpen(false);
    showToast('Hasta tu próximo Komorebi');
  };

  // Items de navegación principal (4 destinos exactos)
  const navItems = [
    { id: 'home', label: 'Inicio', icon: Home },
    { id: 'library', label: 'Biblioteca', icon: Library },
    { id: 'discover', label: 'Descubrir', icon: Compass },
    { id: 'shelf', label: 'Mi estantería', icon: BookMarked, count: shelfBooks.length }
  ];

  // Determinar qué ítem de navegación está activo incluso cuando se consulta una ficha
  const currentNavId = activeView === 'book' ? previousView : activeView;

  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#51483B] font-sans selection:bg-[#A9BED0]/35 selection:text-[#51483B] relative overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

        .font-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }
        .font-sans {
          font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        /* Textura sutil de papel artesanal */
        .paper-texture {
          background-image: radial-gradient(rgba(81, 72, 59, 0.032) 1px, transparent 0),
                            radial-gradient(rgba(169, 190, 208, 0.04) 1px, transparent 0);
          background-size: 30px 30px;
          background-position: 0 0, 15px 15px;
        }

        /* Estados de enfoque accesibles y claros */
        button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible {
          outline: 2px solid #B97965;
          outline-offset: 2px;
        }

        @keyframes komorebiBreathe {
          0%, 100% { opacity: 0.75; transform: translateY(0px); }
          50% { opacity: 1; transform: translateY(-2px); }
        }
        .komorebi-rays {
          animation: komorebiBreathe 7s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .komorebi-rays { animation: none !important; }
          * { transition-duration: 0.01ms !important; }
        }
      `}</style>

      <div className="paper-texture min-h-screen flex flex-col pb-20 md:pb-0">
        {/* ====================================================================
            1. ENCABEZADO GLOBAL SIMPLIFICADO (MARFIL CLARO + VERDE SALVIA)
           ==================================================================== */}
        {activeView !== 'reader' && (
          <header className="sticky top-0 z-40 bg-[#F7F4EC]/95 backdrop-blur-sm border-b border-[#51483B]/10">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
              {/* Marca tipográfica KOMOREBI */}
              <button
                onClick={() => navigateTo('home')}
                className="flex items-center gap-3 text-left group min-h-[44px]"
                aria-label="Komorebi — Volver al inicio"
              >
                <div className="w-9 h-9 rounded-full bg-[#C5D5DF]/40 border border-[#A9BED0]/60 flex items-center justify-center transition-transform duration-300 group-hover:rotate-6">
                  <svg viewBox="0 0 32 32" className="w-5 h-5" aria-hidden="true">
                    <circle cx="22" cy="9" r="3.8" fill="#D5B878" opacity="0.9" />
                    <path
                      d="M 8 24 Q 10 11 23 10 Q 21 22 8 24 Z"
                      fill="#87977A"
                      stroke="#51483B"
                      strokeWidth="1.2"
                    />
                    <circle cx="11" cy="13" r="2.4" fill="#D9AEB1" />
                  </svg>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.15em] text-[#51483B]">
                      KOMOREBI
                    </span>
                    <span className="text-[11px] text-[#87977A] font-medium tracking-widest hidden sm:inline">
                      木漏れ日
                    </span>
                  </div>
                </div>
              </button>

              {/* Navegación Desktop (4 destinos limpios) */}
              <nav className="hidden md:flex items-center gap-1.5" aria-label="Navegación principal">
                {navItems.map((item) => {
                  const isActive = currentNavId === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-colors flex items-center gap-2 min-h-[40px] ${
                        isActive
                          ? 'bg-[#87977A] text-[#F7F4EC]'
                          : 'text-[#51483B] hover:bg-[#E8D9BD]/60'
                      }`}
                    >
                      <span>{item.label}</span>
                      {typeof item.count === 'number' && item.count > 0 && (
                        <span
                          className={`text-[11px] px-1.5 py-0.2 rounded-full font-semibold ${
                            isActive
                              ? 'bg-[#F7F4EC] text-[#51483B]'
                              : 'bg-[#E8C9C8]/70 text-[#51483B]'
                          }`}
                        >
                          {item.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              {/* Acciones discretas: Búsqueda rápida (/) y Perfil local del habitante */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigateTo('library', { focusSearch: true })}
                  className="px-3 py-2 rounded-full text-[#51483B] hover:bg-[#C5D5DF]/35 transition-colors flex items-center gap-2 text-sm min-h-[44px]"
                  aria-label="Buscar libros en la biblioteca"
                  title="Buscar historia (Atajo: /)"
                >
                  <Search className="w-4 h-4 text-[#51483B]" />
                  <span className="hidden lg:inline text-[#51483B]/80">Buscar</span>
                  <kbd className="hidden lg:inline-block text-[10px] px-1.5 py-0.5 rounded bg-[#E8D9BD]/70 border border-[#51483B]/15 text-[#51483B]/70">
                    /
                  </kbd>
                </button>

                <button
                  onClick={() => {
                    setNameInput(inhabitant?.name || '');
                    setAuthModalOpen(true);
                  }}
                  className="px-3 py-2 rounded-full text-xs sm:text-sm text-[#51483B]/85 hover:text-[#51483B] hover:bg-[#E8C9C8]/35 flex items-center gap-1.5 transition-colors min-h-[44px]"
                  aria-label="Perfil local de habitante"
                  title="Pase local de habitante"
                >
                  <User className="w-4 h-4 text-[#87977A]" />
                  <span className="max-w-[96px] truncate hidden sm:inline">
                    {inhabitant ? inhabitant.name : 'Habitante'}
                  </span>
                </button>
              </div>
            </div>
          </header>
        )}

        {/* ====================================================================
            BARRA INFERIOR MÓVIL (THUMB-FRIENDLY < 768px)
           ==================================================================== */}
        {activeView !== 'reader' && (
          <nav
            className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F7F4EC]/95 backdrop-blur-md border-t border-[#51483B]/12 px-2 py-1.5"
            aria-label="Navegación móvil"
          >
            <div className="grid grid-cols-4 gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentNavId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative flex flex-col items-center justify-center py-1.5 px-1 rounded-xl min-h-[48px] transition-colors ${
                      isActive
                        ? 'text-[#51483B] bg-[#A9B9A0]/30 font-semibold'
                        : 'text-[#51483B]/75 hover:text-[#51483B]'
                    }`}
                  >
                    <div className="relative">
                      <Icon className={`w-5 h-5 ${isActive ? 'text-[#51483B]' : ''}`} />
                      {typeof item.count === 'number' && item.count > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#D9AEB1] text-[#51483B] text-[10px] font-bold flex items-center justify-center">
                          {item.count}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] mt-0.5 tracking-tight">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* ====================================================================
            CONTENIDO PRINCIPAL SEGÚN LA VISTA
           ==================================================================== */}
        <main className="flex-1">
          {/* ------------------------------------------------------------------
              VISTA 1: INICIO (ENTRADA A UNA BIBLIOTECA ESCONDIDA EN UN JARDÍN)
             ------------------------------------------------------------------ */}
          {activeView === 'home' && (
            <div>
              {/* A. ENTRADA A LA BIBLIOTECA (HERO ROMANTIC WOODLAND: MARFIL + AZUL BRUMA + SALVIA) */}
              <section className="pt-8 pb-10 sm:pt-12 sm:pb-14 px-4 sm:px-6 max-w-6xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Mensaje de bienvenida con estética editorial */}
                  <div className="lg:col-span-5 space-y-5 text-center lg:text-left order-2 lg:order-1">
                    <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#87977A] font-semibold">
                      <Sun className="w-3.5 h-3.5 text-[#D5B878]" />
                      <span>Romanticismo parisino · Calidez de bosque</span>
                    </p>

                    <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] text-[#51483B]">
                      Qué bueno que encontraste el camino.
                    </h1>

                    <p className="text-base sm:text-lg text-[#51483B]/85 leading-relaxed">
                      Una biblioteca escondida con ventanales abiertos hacia un jardín florido.
                      Aquí las historias se leen sin prisa, entre hojas de salvia, rosas antiguas y
                      luz de tarde.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
                      <button
                        onClick={() => navigateTo('library')}
                        className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] font-medium text-base flex items-center justify-center gap-2.5 transition-colors min-h-[48px]"
                      >
                        <BookOpen className="w-5 h-5" />
                        <span>Entrar a la biblioteca</span>
                      </button>

                      <button
                        onClick={() => navigateTo('library', { focusSearch: true })}
                        className="w-full sm:w-auto px-6 py-3.5 rounded-full border border-[#51483B]/25 hover:bg-[#C5D5DF]/30 text-[#51483B] font-medium text-base flex items-center justify-center gap-2 transition-colors min-h-[48px]"
                      >
                        <Search className="w-4 h-4" />
                        <span>Buscar una historia</span>
                      </button>
                    </div>
                  </div>

                  {/* Ventanal francés abierto hacia el jardín florido */}
                  <div className="lg:col-span-7 order-1 lg:order-2 relative">
                    <HeroForestLibraryIllustration />
                    {/* El lirón como anfitrión natural al pie del escritorio */}
                    <div className="hidden sm:flex items-center gap-2.5 bg-[#F7F4EC]/95 backdrop-blur-xs border border-[#A9BED0]/60 rounded-full pr-5 pl-1.5 py-1 w-fit mx-auto -mt-5 relative z-10">
                      <DormouseLibrarianIllustration size="xs" />
                      <span className="font-serif italic text-sm text-[#51483B]">
                        «Las ventanas están abiertas; elige una historia y quédate un ratito».
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* B. CONTINÚA LEYENDO (CONDICIONAL REAL O INVITACIÓN SERENA) */}
              <section className="px-4 sm:px-6 max-w-6xl mx-auto py-4">
                {currentlyReadingBooks.length > 0 ? (
                  <div className="rounded-2xl bg-[#E8D9BD]/60 border border-[#51483B]/12 p-5 sm:p-7">
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div>
                        <span className="text-xs uppercase tracking-[0.16em] text-[#87977A] font-semibold">
                          Tu marcapáginas abierto
                        </span>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
                          Continúa leyendo
                        </h2>
                      </div>
                      <button
                        onClick={() => navigateTo('shelf')}
                        className="text-xs sm:text-sm font-medium text-[#51483B] hover:text-[#B97965] underline decoration-[#87977A]"
                      >
                        Ver mi estantería ({shelfBooks.length})
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {currentlyReadingBooks.slice(0, 2).map((book) => {
                        const chapterIdx = book.shelfMeta.chapter || 0;
                        const totalCaps = book.chapters.length;
                        const percent = Math.round(((chapterIdx + 1) / totalCaps) * 100);
                        return (
                          <div
                            key={book.id}
                            className="flex items-center gap-4 sm:gap-5 p-4 rounded-xl bg-[#F7F4EC] border border-[#51483B]/10"
                          >
                            <div
                              onClick={() => navigateTo('book', { bookId: book.id })}
                              className="shrink-0 cursor-pointer"
                            >
                              <BookCoverArt book={book} size="xs" />
                            </div>
                            <div className="flex-1 min-w-0 space-y-2">
                              <div>
                                <h3 className="font-serif text-xl font-bold text-[#51483B] truncate">
                                  {book.title}
                                </h3>
                                <p className="text-xs text-[#51483B]/75">{book.author}</p>
                              </div>

                              <div className="space-y-1">
                                <div className="flex justify-between text-[11px] text-[#51483B]/80">
                                  <span>
                                    Capítulo {chapterIdx + 1} de {totalCaps}
                                  </span>
                                  <span>{percent}%</span>
                                </div>
                                <div className="h-1.5 rounded-full bg-[#C5D5DF]/45 overflow-hidden">
                                  <div
                                    className="h-full bg-[#87977A] rounded-full"
                                    style={{ width: `${percent}%` }}
                                  />
                                </div>
                              </div>

                              <button
                                onClick={() => openBookReader(book.id)}
                                className="mt-1 px-4 py-2 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] text-xs font-medium inline-flex items-center gap-1.5 transition-colors min-h-[38px]"
                              >
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>Seguir leyendo</span>
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="border-y border-[#51483B]/12 py-5 px-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 text-center sm:text-left">
                      <Feather className="w-5 h-5 text-[#A9BED0] shrink-0 hidden sm:block" />
                      <p className="font-serif italic text-lg sm:text-xl text-[#51483B]">
                        Aún no tienes una lectura en curso. Abre cualquier volumen de los estantes y
                        conservaremos tu página aquí.
                      </p>
                    </div>
                    <button
                      onClick={() => openBookReader(featuredDormouseBook.id)}
                      className="shrink-0 px-5 py-2.5 rounded-full border border-[#87977A] text-[#51483B] hover:bg-[#87977A] hover:text-[#F7F4EC] text-sm font-medium transition-colors min-h-[44px]"
                    >
                      Comenzar primera lectura
                    </button>
                  </div>
                )}
              </section>

              {/* C. LIBROS QUE ESPERAN SER ENCONTRADOS (COMPOSICIÓN EDITORIAL ASIMÉTRICA) */}
              <section className="py-14 px-4 sm:px-6 max-w-6xl mx-auto">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
                  <div>
                    <span className="text-xs uppercase tracking-[0.16em] text-[#B97965] font-semibold">
                      Estantería abierta
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#51483B] mt-1">
                      Libros que esperan ser encontrados
                    </h2>
                  </div>
                  <button
                    onClick={() => navigateTo('library')}
                    className="text-sm font-medium text-[#51483B] hover:text-[#B97965] inline-flex items-center gap-1.5 self-start sm:self-auto min-h-[40px]"
                  >
                    <span>Ver catálogo completo ({BOOKS_CATALOG.length})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Composición asimétrica: 1 pliego editorial destacado a la izquierda + 3 portadas protagonistas a la derecha */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                  {/* Pieza destacada asimétrica */}
                  {(() => {
                    const spotlight = BOOKS_CATALOG[1];
                    const isSaved = Boolean(shelf[spotlight.id]);
                    return (
                      <article className="lg:col-span-5 pb-8 lg:pb-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-[#51483B]/12 flex flex-col sm:flex-row lg:flex-col items-center sm:items-start gap-6">
                        <div className="relative shrink-0">
                          <div
                            onClick={() => navigateTo('book', { bookId: spotlight.id })}
                            className="cursor-pointer hover:-translate-y-1 transition-transform"
                          >
                            <BookCoverArt book={spotlight} size="lg" />
                          </div>
                          <button
                            onClick={() =>
                              isSaved
                                ? handleRemoveFromShelf(spotlight.id)
                                : handleSaveToShelf(spotlight.id, 'want')
                            }
                            aria-label={
                              isSaved
                                ? `Quitar ${spotlight.title} de mi estantería`
                                : `Guardar ${spotlight.title} en mi estantería`
                            }
                            className={`absolute -top-2 -right-2 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                              isSaved
                                ? 'bg-[#D9AEB1] border-[#B97965] text-[#51483B]'
                                : 'bg-[#F7F4EC] border-[#51483B]/20 text-[#51483B] hover:bg-[#E8C9C8]'
                            }`}
                          >
                            {isSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                          </button>
                        </div>

                        <div className="space-y-2.5 text-center sm:text-left">
                          <span className="inline-block px-3 py-0.5 rounded-full bg-[#E8C9C8]/55 text-xs font-medium text-[#51483B]">
                            {spotlight.genre} · {spotlight.type}
                          </span>
                          <h3
                            onClick={() => navigateTo('book', { bookId: spotlight.id })}
                            className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B] cursor-pointer hover:text-[#B97965]"
                          >
                            {spotlight.title}
                          </h3>
                          <p className="text-xs text-[#51483B]/75">Por {spotlight.author}</p>
                          <p className="text-sm text-[#51483B]/85 leading-relaxed">
                            {spotlight.shortDesc}
                          </p>
                          <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-3">
                            <button
                              onClick={() => openBookReader(spotlight.id)}
                              className="px-5 py-2.5 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] text-xs font-medium inline-flex items-center gap-1.5 min-h-[40px]"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Leer ahora</span>
                            </button>
                            <button
                              onClick={() => navigateTo('book', { bookId: spotlight.id })}
                              className="text-xs font-semibold text-[#51483B] hover:text-[#B97965] underline decoration-[#D9AEB1] py-2"
                            >
                              Abrir ficha →
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })()}

                  {/* Tres portadas protagonistas sin contenedores pesados */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
                    {[BOOKS_CATALOG[0], BOOKS_CATALOG[2], BOOKS_CATALOG[3]].map((book) => {
                      const isSaved = Boolean(shelf[book.id]);
                      return (
                        <article key={book.id} className="group flex flex-col items-center text-center">
                          <div className="relative mb-4">
                            <div
                              onClick={() => navigateTo('book', { bookId: book.id })}
                              className="cursor-pointer transition-transform duration-300 group-hover:-translate-y-1.5"
                            >
                              <BookCoverArt book={book} size="md" />
                            </div>
                            <button
                              onClick={() =>
                                isSaved
                                  ? handleRemoveFromShelf(book.id)
                                  : handleSaveToShelf(book.id, 'want')
                              }
                              aria-label={
                                isSaved
                                  ? `Quitar ${book.title} de mi estantería`
                                  : `Guardar ${book.title} en mi estantería`
                              }
                              className={`absolute -top-2 -right-2 w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                                isSaved
                                  ? 'bg-[#D9AEB1] border-[#B97965] text-[#51483B]'
                                  : 'bg-[#F7F4EC] border-[#51483B]/20 text-[#51483B] hover:bg-[#C5D5DF]'
                              }`}
                            >
                              {isSaved ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Bookmark className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>

                          <span className="text-[11px] text-[#87977A] font-medium">
                            {book.genre}
                          </span>
                          <h3
                            onClick={() => navigateTo('book', { bookId: book.id })}
                            className="font-serif text-xl font-bold text-[#51483B] leading-snug mt-0.5 cursor-pointer group-hover:text-[#B97965] transition-colors"
                          >
                            {book.title}
                          </h3>
                          <p className="text-xs text-[#51483B]/75 mt-1">{book.author}</p>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* D. SENDEROS LITERARIOS (FRANJA MARFIL + AZUL BRUMA / CIELO, ÍNDICE EDITORIAL) */}
              <section className="py-14 px-4 sm:px-6 bg-[#C5D5DF]/22 border-y border-[#A9BED0]/45">
                <div className="max-w-6xl mx-auto">
                  <div className="max-w-2xl mb-10">
                    <span className="text-xs uppercase tracking-[0.16em] text-[#51483B]/75 font-semibold">
                      Senderos literarios
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#51483B] mt-1">
                      Un rincón para cada historia
                    </h2>
                    <p className="text-sm sm:text-base text-[#51483B]/80 mt-2">
                      Cada arco conduce a una atmósfera distinta dentro del jardín de Komorebi.
                    </p>
                  </div>

                  {/* Dos puertas arqueadas destacadas */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {['Fantasía', 'Romance'].map((genre) => (
                      <button
                        key={genre}
                        onClick={() => navigateTo('library', { genre })}
                        className="group text-left p-5 sm:p-6 rounded-2xl bg-[#F7F4EC] border border-[#A9BED0]/65 hover:border-[#87977A] transition-all flex items-center gap-5"
                      >
                        <CategoryDoorIllustration genre={genre} />
                        <div className="space-y-1.5">
                          <span className="text-[11px] uppercase tracking-wider text-[#B97965] font-semibold">
                            Sendero principal
                          </span>
                          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B] group-hover:text-[#B97965] transition-colors">
                            {genre}
                          </h3>
                          <p className="text-sm text-[#51483B]/80 leading-relaxed">
                            {GENRE_DESCRIPTIONS[genre]}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Seis senderos en índice editorial abierto */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2 divide-y sm:divide-y-0 divide-[#51483B]/10">
                    {GENRES.filter((g) => g !== 'Fantasía' && g !== 'Romance').map((genre) => (
                      <button
                        key={genre}
                        onClick={() => navigateTo('library', { genre })}
                        className="group text-left py-3.5 px-3 rounded-xl hover:bg-[#F7F4EC]/85 transition-all flex items-center gap-4 min-h-[76px]"
                      >
                        <CategoryDoorIllustration genre={genre} compact />
                        <div className="min-w-0">
                          <h3 className="font-serif text-xl font-bold text-[#51483B] group-hover:text-[#B97965] transition-colors">
                            {genre}
                          </h3>
                          <p className="text-xs text-[#51483B]/75 line-clamp-2 mt-0.5">
                            {GENRE_DESCRIPTIONS[genre]}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* E. EL RINCÓN DEL LIRÓN (PAPEL ANTIGUO + ROSA PÉTALO / ANTIGUO + CURADURÍA HUMANA) */}
              <section className="py-16 px-4 sm:px-6 bg-[#E8D9BD]/45 border-b border-[#51483B]/10">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
                  {/* Anfitrión ilustrado con ficha consistente */}
                  <div className="shrink-0 text-center">
                    <DormouseLibrarianIllustration
                      size="lg"
                      message="El lirón custodia las notas del equipo editorial"
                      showStudioBadge
                    />
                  </div>

                  {/* Recomendación principal */}
                  <div className="flex-1 space-y-5">
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#B97965] font-semibold">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>El rincón del lirón</span>
                      </span>
                      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#51483B] mt-1">
                        Lectura recomendada de la semana
                      </h2>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start pt-1">
                      <div
                        onClick={() => navigateTo('book', { bookId: featuredDormouseBook.id })}
                        className="shrink-0 cursor-pointer hover:scale-[1.02] transition-transform"
                      >
                        <BookCoverArt book={featuredDormouseBook} size="md" />
                      </div>

                      <div className="space-y-3 text-center sm:text-left">
                        <span className="inline-block px-3 py-0.5 rounded-full bg-[#E8C9C8]/75 text-xs font-medium text-[#51483B]">
                          {featuredDormouseBook.genre}
                        </span>
                        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
                          {featuredDormouseBook.title}
                        </h3>
                        <p className="text-sm text-[#51483B]/75">
                          Por {featuredDormouseBook.author}
                        </p>

                        <blockquote className="p-4 rounded-xl bg-[#F7F4EC] border-l-4 border-[#D9AEB1] font-serif italic text-lg text-[#51483B] leading-relaxed">
                          {featuredDormouseBook.editorialNote}
                          <footer className="not-italic font-sans text-xs text-[#51483B]/70 mt-2">
                            — {featuredDormouseBook.curatorAttribution}
                          </footer>
                        </blockquote>

                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                          <button
                            onClick={() => openBookReader(featuredDormouseBook.id)}
                            className="px-6 py-3 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] text-sm font-medium inline-flex items-center gap-2 transition-colors min-h-[44px]"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>Comenzar a leer</span>
                          </button>
                          <button
                            onClick={() => navigateTo('book', { bookId: featuredDormouseBook.id })}
                            className="px-5 py-3 rounded-full border border-[#51483B]/25 hover:bg-[#F7F4EC] text-[#51483B] text-sm font-medium transition-colors min-h-[44px]"
                          >
                            Consultar libro
                          </button>
                          <button
                            onClick={() => navigateTo('discover')}
                            className="text-xs font-medium text-[#B97965] hover:underline px-2 py-2"
                          >
                            Más descubrimientos →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* F. CIERRE POÉTICO CON VIÑETA BOTÁNICA */}
              <section className="py-14 px-4 sm:px-6 text-center max-w-2xl mx-auto space-y-3">
                <BotanicalDivider variant="rose" />
                <p className="font-serif italic text-2xl sm:text-3xl text-[#51483B] leading-relaxed">
                  «Aquí siempre hay una historia esperándote».
                </p>
                <p className="text-xs text-[#51483B]/70">
                  Vuelve cuando necesites un rayito de Komorebi entre las hojas.
                </p>
              </section>
            </div>
          )}

          {/* ------------------------------------------------------------------
              VISTA 2: BIBLIOTECA (CATÁLOGO + SENDEROS INTEGRADOS)
             ------------------------------------------------------------------ */}
          {activeView === 'library' && (
            <section className="py-8 sm:py-12 px-4 sm:px-6 max-w-6xl mx-auto">
              <div className="mb-8">
                <span className="text-xs uppercase tracking-[0.16em] text-[#87977A] font-semibold">
                  Archivo abierto · Contenido de demostración
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#51483B] mt-1">
                  La biblioteca
                </h1>
                <p className="text-base text-[#51483B]/80 mt-2 max-w-2xl">
                  Explora por sendero literario o busca directamente por título y autor. Todas las
                  obras están disponibles para leer en el momento.
                </p>
              </div>

              {/* CATEGORÍAS INTEGRADAS COMO SENDEROS SELECCIONABLES */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#51483B]/70">
                    Senderos literarios
                  </span>
                  {selectedGenre !== 'Todos' && (
                    <button
                      onClick={() => setSelectedGenre('Todos')}
                      className="text-xs font-medium text-[#B97965] hover:underline"
                    >
                      Ver todos los senderos
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  <button
                    onClick={() => setSelectedGenre('Todos')}
                    className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors min-h-[42px] ${
                      selectedGenre === 'Todos'
                        ? 'bg-[#87977A] border-[#87977A] text-[#F7F4EC]'
                        : 'bg-[#E8D9BD]/50 border-[#51483B]/15 text-[#51483B] hover:bg-[#C5D5DF]/35'
                    }`}
                  >
                    Todos ({BOOKS_CATALOG.length})
                  </button>

                  {GENRES.map((genre) => {
                    const active = selectedGenre === genre;
                    return (
                      <button
                        key={genre}
                        onClick={() => setSelectedGenre(active ? 'Todos' : genre)}
                        className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors min-h-[42px] ${
                          active
                            ? 'bg-[#87977A] border-[#87977A] text-[#F7F4EC]'
                            : 'bg-[#E8D9BD]/50 border-[#51483B]/15 text-[#51483B] hover:bg-[#C5D5DF]/35'
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Buscador + Filtros secundarios limpios */}
              <div className="flex flex-col md:flex-row gap-3 mb-6">
                <div className="flex-1 relative">
                  <Search className="w-5 h-5 text-[#51483B]/55 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    ref={searchInputRef}
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar por título o autor..."
                    aria-label="Buscar por título o autor"
                    className="w-full pl-11 pr-4 py-3 rounded-full bg-[#E8D9BD]/45 border border-[#51483B]/18 text-[#51483B] placeholder:text-[#51483B]/50 min-h-[48px]"
                  />
                </div>

                <div className="flex gap-3">
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    aria-label="Filtrar por tipo de obra"
                    className="flex-1 md:w-48 px-4 py-3 rounded-full bg-[#E8D9BD]/45 border border-[#51483B]/18 text-sm text-[#51483B] min-h-[48px]"
                  >
                    <option value="Todos">Tipo de obra: Todos</option>
                    {BOOK_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>

                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Ordenar catálogo"
                    className="flex-1 md:w-44 px-4 py-3 rounded-full bg-[#E8D9BD]/45 border border-[#51483B]/18 text-sm text-[#51483B] min-h-[48px]"
                  >
                    <option value="newest">Más recientes</option>
                    <option value="title">Título (A – Z)</option>
                  </select>
                </div>
              </div>

              {/* Chips visibles de filtros activos */}
              {(searchQuery || selectedGenre !== 'Todos' || selectedType !== 'Todos') && (
                <div className="flex flex-wrap items-center gap-2 mb-8">
                  <span className="text-xs text-[#51483B]/70 inline-flex items-center gap-1">
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    Filtros activos:
                  </span>
                  {selectedGenre !== 'Todos' && (
                    <button
                      onClick={() => setSelectedGenre('Todos')}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5D5DF]/55 text-xs font-medium text-[#51483B]"
                    >
                      <span>Sendero: {selectedGenre}</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {selectedType !== 'Todos' && (
                    <button
                      onClick={() => setSelectedType('Todos')}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8C9C8]/65 text-xs font-medium text-[#51483B]"
                    >
                      <span>Formato: {selectedType}</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#A9B9A0]/40 text-xs font-medium text-[#51483B]"
                    >
                      <span>«{searchQuery}»</span>
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGenre('Todos');
                      setSelectedType('Todos');
                    }}
                    className="text-xs font-semibold text-[#B97965] hover:underline ml-1"
                  >
                    Limpiar filtros
                  </button>
                </div>
              )}

              {/* Cuadrícula editorial limpia de libros */}
              {filteredBooks.length === 0 ? (
                <div className="rounded-2xl bg-[#E8D9BD]/55 border border-[#51483B]/12 p-10 text-center max-w-xl mx-auto my-8 space-y-4">
                  <DormouseLibrarianIllustration size="md" />
                  <h2 className="font-serif text-2xl font-bold text-[#51483B]">
                    Parece que esta historia todavía no ha llegado a nuestro bosque.
                  </h2>
                  <p className="text-sm text-[#51483B]/80">
                    No encontramos libros con esa combinación de búsqueda. Prueba con otro término o
                    regresa al catálogo completo.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedGenre('Todos');
                      setSelectedType('Todos');
                    }}
                    className="px-5 py-2.5 rounded-full bg-[#87977A] text-[#F7F4EC] text-sm font-medium min-h-[44px]"
                  >
                    Mostrar toda la biblioteca
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-11">
                  {filteredBooks.map((book) => {
                    const isSaved = Boolean(shelf[book.id]);
                    return (
                      <article
                        key={book.id}
                        className="group flex flex-col items-center text-center sm:items-start sm:text-left"
                      >
                        <div className="relative mb-4 self-center sm:self-start">
                          <div
                            onClick={() => navigateTo('book', { bookId: book.id })}
                            className="cursor-pointer transition-transform duration-300 group-hover:-translate-y-1.5"
                          >
                            <BookCoverArt book={book} size="md" />
                          </div>
                          <button
                            onClick={() =>
                              isSaved
                                ? handleRemoveFromShelf(book.id)
                                : handleSaveToShelf(book.id, 'want')
                            }
                            aria-label={
                              isSaved
                                ? `Quitar ${book.title} de mi estantería`
                                : `Guardar ${book.title} en mi estantería`
                            }
                            className={`absolute -top-2 -right-2 w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                              isSaved
                                ? 'bg-[#D9AEB1] border-[#B97965] text-[#51483B]'
                                : 'bg-[#F7F4EC] border-[#51483B]/20 text-[#51483B] hover:bg-[#C5D5DF]'
                            }`}
                          >
                            {isSaved ? (
                              <Check className="w-4 h-4" />
                            ) : (
                              <Bookmark className="w-4 h-4" />
                            )}
                          </button>
                        </div>

                        <div className="flex items-center gap-2 text-[11px] text-[#87977A] font-medium mb-1">
                          <span>{book.genre}</span>
                          <span>·</span>
                          <span className="text-[#51483B]/65">{book.type}</span>
                        </div>

                        <h2
                          onClick={() => navigateTo('book', { bookId: book.id })}
                          className="font-serif text-xl font-bold text-[#51483B] leading-snug cursor-pointer group-hover:text-[#B97965] transition-colors"
                        >
                          {book.title}
                        </h2>
                        <p className="text-xs text-[#51483B]/75 mt-0.5 mb-2">{book.author}</p>
                        <p className="text-xs text-[#51483B]/80 leading-relaxed line-clamp-2 mb-3">
                          {book.shortDesc}
                        </p>

                        <button
                          onClick={() => navigateTo('book', { bookId: book.id })}
                          className="mt-auto text-xs font-semibold text-[#51483B] hover:text-[#B97965] underline decoration-[#A9BED0] py-1"
                        >
                          Abrir ficha y leer →
                        </button>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* ------------------------------------------------------------------
              VISTA 3: DESCUBRIR (EL RINCÓN DEL LIRÓN + HALLAZGO AL AZAR)
             ------------------------------------------------------------------ */}
          {activeView === 'discover' && (
            <section className="py-8 sm:py-12 px-4 sm:px-6 max-w-5xl mx-auto space-y-14">
              {/* Cabecera con El rincón del lirón integrado */}
              <div className="flex flex-col md:flex-row items-center gap-8 border-b border-[#51483B]/12 pb-10">
                <DormouseLibrarianIllustration
                  size="lg"
                  message="Nuestro bibliotecario presenta las notas del equipo editorial"
                  showStudioBadge
                />
                <div className="space-y-3 text-center md:text-left">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#B97965] font-semibold">
                    Descubrir · El rincón del lirón
                  </span>
                  <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#51483B]">
                    Historias elegidas con calma
                  </h1>
                  <p className="text-base text-[#51483B]/85 leading-relaxed">
                    Si no sabes por qué sendero empezar hoy, aquí reunimos las recomendaciones
                    comentadas por nuestro equipo de curaduría y un pequeño rincón para encontrar un
                    libro por azar.
                  </p>
                </div>
              </div>

              {/* Hallazgo al azar: Un rayito de Komorebi (Azul bruma + Marfil) */}
              <div className="rounded-2xl bg-[#C5D5DF]/30 border border-[#A9BED0]/60 p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs uppercase tracking-[0.16em] text-[#51483B]/75 font-semibold">
                      Azar literario
                    </span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
                      Un rayito de Komorebi para hoy
                    </h2>
                  </div>
                  <button
                    onClick={handleRandomDiscovery}
                    className="px-4 py-2.5 rounded-full border border-[#51483B]/25 bg-[#F7F4EC] hover:bg-[#87977A] hover:text-[#F7F4EC] text-sm font-medium inline-flex items-center gap-2 transition-colors self-start sm:self-auto min-h-[44px]"
                  >
                    <Shuffle className="w-4 h-4" />
                    <span>Probar otro libro al azar</span>
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                  <div
                    onClick={() => navigateTo('book', { bookId: randomDiscoveryBook.id })}
                    className="shrink-0 cursor-pointer"
                  >
                    <BookCoverArt book={randomDiscoveryBook} size="md" />
                  </div>
                  <div className="space-y-3 text-center sm:text-left">
                    <span className="inline-block px-3 py-0.5 rounded-full bg-[#F7F4EC] text-xs font-medium text-[#51483B]">
                      {randomDiscoveryBook.genre} · {randomDiscoveryBook.type}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
                      {randomDiscoveryBook.title}
                    </h3>
                    <p className="text-sm text-[#51483B]/75">Por {randomDiscoveryBook.author}</p>
                    <p className="text-sm sm:text-base text-[#51483B]/85 leading-relaxed max-w-xl">
                      {randomDiscoveryBook.shortDesc}
                    </p>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-3 pt-2">
                      <button
                        onClick={() => openBookReader(randomDiscoveryBook.id)}
                        className="px-5 py-2.5 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] text-sm font-medium inline-flex items-center gap-2 min-h-[44px]"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Leer ahora</span>
                      </button>
                      <button
                        onClick={() => navigateTo('book', { bookId: randomDiscoveryBook.id })}
                        className="px-4 py-2.5 rounded-full border border-[#51483B]/25 hover:bg-[#F7F4EC] text-sm font-medium min-h-[44px]"
                      >
                        Ver ficha completa
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Selecciones editoriales comentadas (con atribución humana explícita) */}
              <div className="space-y-8">
                <h2 className="font-serif text-3xl font-bold text-[#51483B]">
                  Notas de curaduría del archivo
                </h2>

                <div className="space-y-6">
                  {BOOKS_CATALOG.slice(0, 4).map((book) => (
                    <article
                      key={book.id}
                      className="pb-6 border-b border-[#51483B]/12 last:border-none flex flex-col sm:flex-row gap-6 items-center sm:items-start"
                    >
                      <div
                        onClick={() => navigateTo('book', { bookId: book.id })}
                        className="shrink-0 cursor-pointer"
                      >
                        <BookCoverArt book={book} size="sm" />
                      </div>
                      <div className="flex-1 space-y-2.5 text-center sm:text-left">
                        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                          <span className="text-xs font-medium text-[#87977A]">{book.genre}</span>
                          <span className="text-xs text-[#51483B]/50">·</span>
                          <span className="text-xs text-[#51483B]/75">{book.author}</span>
                        </div>
                        <h3
                          onClick={() => navigateTo('book', { bookId: book.id })}
                          className="font-serif text-2xl font-bold text-[#51483B] cursor-pointer hover:text-[#B97965]"
                        >
                          {book.title}
                        </h3>
                        <blockquote className="font-serif italic text-lg text-[#51483B]/90 leading-relaxed">
                          {book.editorialNote}
                        </blockquote>
                        <p className="text-xs text-[#51483B]/70">— {book.curatorAttribution}</p>
                        <div className="pt-1 flex flex-wrap justify-center sm:justify-start gap-3">
                          <button
                            onClick={() => openBookReader(book.id)}
                            className="text-xs font-semibold text-[#87977A] hover:underline py-1"
                          >
                            Leer esta obra →
                          </button>
                          <button
                            onClick={() => navigateTo('book', { bookId: book.id })}
                            className="text-xs font-medium text-[#51483B]/80 hover:text-[#51483B] py-1"
                          >
                            Consultar ficha
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ------------------------------------------------------------------
              VISTA 4: MI ESTANTERÍA (REPISAS VISUALES PERSONALES)
             ------------------------------------------------------------------ */}
          {activeView === 'shelf' && (
            <section className="py-8 sm:py-12 px-4 sm:px-6 max-w-6xl mx-auto">
              <div className="mb-10">
                <span className="text-xs uppercase tracking-[0.16em] text-[#87977A] font-semibold">
                  Refugio guardado en este navegador
                </span>
                <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#51483B] mt-1">
                  {inhabitant ? `Mi estantería · ${inhabitant.name}` : 'Mi estantería'}
                </h1>
                <p className="text-base text-[#51483B]/80 mt-2">
                  Organiza tus lecturas por repisas. Todo se conserva automáticamente en tu
                  dispositivo.
                </p>
              </div>

              {shelfBooks.length === 0 ? (
                <div className="rounded-2xl bg-[#E8D9BD]/50 border border-[#51483B]/12 p-10 sm:p-14 text-center max-w-xl mx-auto my-6 space-y-5">
                  <DormouseLibrarianIllustration size="lg" />
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
                    Tu estantería todavía tiene espacio para muchas historias.
                  </h2>
                  <p className="text-sm sm:text-base text-[#51483B]/80">
                    Cuando guardes un libro o empieces a leerlo, aparecerá colocado en tus repisas
                    personales para que puedas retomarlo cuando quieras.
                  </p>
                  <button
                    onClick={() => navigateTo('library')}
                    className="px-6 py-3 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] font-medium text-sm inline-flex items-center gap-2 transition-colors min-h-[44px]"
                  >
                    <Library className="w-4 h-4" />
                    <span>Ir a la biblioteca</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-12">
                  {[
                    {
                      status: 'reading',
                      title: 'Leyendo ahora',
                      subtitle: 'Libros con marcapáginas abierto'
                    },
                    {
                      status: 'want',
                      title: 'Quiero leer',
                      subtitle: 'Historias reservadas para próximas tardes'
                    },
                    {
                      status: 'finished',
                      title: 'Terminados',
                      subtitle: 'Caminos ya recorridos'
                    }
                  ].map((group) => {
                    const groupBooks = shelfBooks.filter(
                      (b) => b.shelfMeta.status === group.status
                    );
                    if (groupBooks.length === 0) return null;

                    return (
                      <div key={group.status} className="space-y-5">
                        <div className="border-b border-[#51483B]/18 pb-2 flex items-baseline justify-between">
                          <div>
                            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
                              {group.title}
                            </h2>
                            <p className="text-xs text-[#51483B]/70">{group.subtitle}</p>
                          </div>
                          <span className="text-xs font-semibold text-[#87977A]">
                            {groupBooks.length} {groupBooks.length === 1 ? 'libro' : 'libros'}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {groupBooks.map((book) => {
                            const chapterIdx = book.shelfMeta.chapter || 0;
                            const totalCaps = book.chapters.length;
                            const percent =
                              group.status === 'finished'
                                ? 100
                                : Math.round(((chapterIdx + 1) / totalCaps) * 100);

                            return (
                              <article
                                key={book.id}
                                className="p-4 rounded-xl bg-[#E8D9BD]/45 border border-[#51483B]/12 flex gap-4 items-start"
                              >
                                <div
                                  onClick={() => navigateTo('book', { bookId: book.id })}
                                  className="shrink-0 cursor-pointer"
                                >
                                  <BookCoverArt book={book} size="sm" />
                                </div>

                                <div className="flex-1 min-w-0 space-y-2.5">
                                  <div>
                                    <h3
                                      onClick={() => navigateTo('book', { bookId: book.id })}
                                      className="font-serif text-xl font-bold text-[#51483B] leading-snug cursor-pointer hover:text-[#B97965]"
                                    >
                                      {book.title}
                                    </h3>
                                    <p className="text-xs text-[#51483B]/75">{book.author}</p>
                                  </div>

                                  {group.status === 'reading' && (
                                    <div className="space-y-1">
                                      <div className="flex justify-between text-[11px] text-[#51483B]/75">
                                        <span>
                                          Cap. {chapterIdx + 1}/{totalCaps}
                                        </span>
                                        <span>{percent}%</span>
                                      </div>
                                      <div className="h-1.5 rounded-full bg-[#C5D5DF]/45 overflow-hidden">
                                        <div
                                          className="h-full bg-[#87977A]"
                                          style={{ width: `${percent}%` }}
                                        />
                                      </div>
                                    </div>
                                  )}

                                  <select
                                    value={book.shelfMeta.status}
                                    onChange={(e) => handleSaveToShelf(book.id, e.target.value)}
                                    aria-label={`Cambiar repisa para ${book.title}`}
                                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#F7F4EC] border border-[#51483B]/18 text-xs text-[#51483B] min-h-[36px]"
                                  >
                                    <option value="want">Repisa: Quiero leer</option>
                                    <option value="reading">Repisa: Leyendo</option>
                                    <option value="finished">Repisa: Terminados</option>
                                  </select>

                                  <div className="flex items-center gap-2 pt-1">
                                    <button
                                      onClick={() => openBookReader(book.id)}
                                      className="flex-1 py-2 px-3 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] text-xs font-medium text-center min-h-[38px]"
                                    >
                                      {group.status === 'reading' ? 'Continuar' : 'Leer'}
                                    </button>
                                    <button
                                      onClick={() => handleRemoveFromShelf(book.id)}
                                      className="py-2 px-3 rounded-full border border-[#51483B]/20 hover:bg-[#E8C9C8]/50 text-xs text-[#51483B]/80 min-h-[38px]"
                                      aria-label={`Quitar ${book.title} de la estantería`}
                                    >
                                      Quitar
                                    </button>
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* ------------------------------------------------------------------
              VISTA 5: FICHA EDITORIAL INDIVIDUAL DEL LIBRO
             ------------------------------------------------------------------ */}
          {activeView === 'book' && (
            <section className="py-8 sm:py-12 px-4 sm:px-6 max-w-5xl mx-auto">
              <button
                onClick={() => navigateTo(previousView || 'library')}
                className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#51483B]/80 hover:text-[#51483B] min-h-[40px]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Volver</span>
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
                {/* Columna de portada y marcapáginas */}
                <div className="md:col-span-4 flex flex-col items-center space-y-5">
                  <BookCoverArt book={currentBook} size="lg" />

                  <div className="w-full max-w-xs space-y-2">
                    <span className="block text-xs uppercase tracking-wider text-[#51483B]/70 text-center font-semibold">
                      Guardar en repisa
                    </span>
                    <div className="grid grid-cols-3 gap-1.5 bg-[#E8D9BD]/60 p-1.5 rounded-full border border-[#51483B]/15">
                      {[
                        { id: 'want', label: 'Quiero leer' },
                        { id: 'reading', label: 'Leyendo' },
                        { id: 'finished', label: 'Terminado' }
                      ].map((st) => {
                        const active = shelf[currentBook.id]?.status === st.id;
                        return (
                          <button
                            key={st.id}
                            onClick={() => handleSaveToShelf(currentBook.id, st.id)}
                            className={`py-2 px-1.5 rounded-full text-xs font-medium transition-colors min-h-[38px] ${
                              active
                                ? 'bg-[#87977A] text-[#F7F4EC]'
                                : 'text-[#51483B] hover:bg-[#F7F4EC]'
                            }`}
                          >
                            {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Columna editorial */}
                <div className="md:col-span-8 space-y-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <button
                        onClick={() => navigateTo('library', { genre: currentBook.genre })}
                        className="px-3 py-1 rounded-full bg-[#C5D5DF]/55 hover:bg-[#A9BED0]/55 text-xs font-medium text-[#51483B]"
                      >
                        {currentBook.genre}
                      </button>
                      <span className="px-3 py-1 rounded-full bg-[#E8C9C8]/65 text-xs font-medium text-[#51483B]">
                        {currentBook.type}
                      </span>
                      <span className="text-xs text-[#51483B]/65">
                        · Obra de demostración Komorebi
                      </span>
                    </div>

                    <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#51483B] leading-tight">
                      {currentBook.title}
                    </h1>
                    <p className="text-lg text-[#51483B]/80 mt-2 font-medium">
                      Por {currentBook.author}
                    </p>
                  </div>

                  {/* Acciones principales */}
                  <div className="flex flex-wrap items-center gap-3.5 pt-1">
                    <button
                      onClick={() => openBookReader(currentBook.id)}
                      className="px-7 py-3.5 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] font-medium text-base inline-flex items-center gap-2.5 transition-colors min-h-[48px]"
                    >
                      <BookOpen className="w-5 h-5" />
                      <span>
                        {shelf[currentBook.id]?.chapter > 0
                          ? `Continuar lectura (Cap. ${shelf[currentBook.id].chapter + 1})`
                          : 'Leer ahora'}
                      </span>
                    </button>

                    <button
                      onClick={() =>
                        shelf[currentBook.id]
                          ? handleRemoveFromShelf(currentBook.id)
                          : handleSaveToShelf(currentBook.id, 'want')
                      }
                      className={`px-6 py-3.5 rounded-full border font-medium text-base inline-flex items-center gap-2 transition-colors min-h-[48px] ${
                        shelf[currentBook.id]
                          ? 'bg-[#E8C9C8]/55 border-[#D9AEB1] text-[#51483B]'
                          : 'border-[#51483B]/25 hover:bg-[#E8C9C8]/35 text-[#51483B]'
                      }`}
                    >
                      <Bookmark className="w-5 h-5 text-[#B97965]" />
                      <span>
                        {shelf[currentBook.id]
                          ? 'Guardado en mi estantería'
                          : 'Guardar en mi estantería'}
                      </span>
                    </button>
                  </div>

                  {/* Sinopsis amplia */}
                  <div className="pt-4 border-t border-[#51483B]/12 space-y-3">
                    <h2 className="font-serif text-2xl font-bold text-[#51483B]">Sinopsis</h2>
                    <p className="text-base text-[#51483B]/90 leading-[1.85] max-w-[65ch]">
                      {currentBook.synopsis}
                    </p>
                  </div>

                  {/* Metadatos editoriales */}
                  <div className="grid grid-cols-3 gap-4 py-4 border-y border-[#51483B]/12 text-sm">
                    <div>
                      <span className="text-xs text-[#51483B]/65 block">Capítulos</span>
                      <strong className="font-semibold text-[#51483B]">
                        {currentBook.chapters.length} disponibles
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs text-[#51483B]/65 block">Extensión aprox.</span>
                      <strong className="font-semibold text-[#51483B]">
                        {currentBook.pages} páginas
                      </strong>
                    </div>
                    <div>
                      <span className="text-xs text-[#51483B]/65 block">Edición</span>
                      <strong className="font-semibold text-[#51483B]">{currentBook.year}</strong>
                    </div>
                  </div>

                  {/* Índice de capítulos */}
                  <div className="space-y-2.5">
                    <h3 className="font-serif text-xl font-bold text-[#51483B]">
                      Capítulos disponibles
                    </h3>
                    <div className="divide-y divide-[#51483B]/10 rounded-xl border border-[#51483B]/12 bg-[#E8D9BD]/35 overflow-hidden">
                      {currentBook.chapters.map((cap, i) => (
                        <button
                          key={cap.title}
                          onClick={() => openBookReader(currentBook.id, i)}
                          className="w-full px-4 py-3.5 text-left flex items-center justify-between hover:bg-[#C5D5DF]/30 transition-colors min-h-[48px]"
                        >
                          <span className="font-serif text-lg text-[#51483B]">{cap.title}</span>
                          <span className="text-xs font-medium text-[#87977A]">Leer →</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ------------------------------------------------------------------
              VISTA 6: LECTOR DIGITAL INMERSIVO (MARFIL CLARO, PAPEL ANTIGUO, SEPIA)
             ------------------------------------------------------------------ */}
          {activeView === 'reader' && (() => {
            const chapter = currentBook.chapters[currentChapterIdx] || currentBook.chapters[0];
            const totalChapters = currentBook.chapters.length;
            const progressPercent = Math.round(((currentChapterIdx + 1) / totalChapters) * 100);

            const themeStyles = {
              ivory: { bg: '#F7F4EC', text: '#51483B' },
              parchment: { bg: '#E8D9BD', text: '#51483B' },
              sepia: { bg: '#DFC9A6', text: '#463C2E' }
            }[readerPrefs.theme] || { bg: '#F7F4EC', text: '#51483B' };

            return (
              <div
                className="min-h-screen flex flex-col transition-colors duration-300"
                style={{ backgroundColor: themeStyles.bg, color: themeStyles.text }}
              >
                {/* Barra superior minimalista del lector */}
                <header
                  className="sticky top-0 z-30 border-b border-[#51483B]/12 px-4 sm:px-6 py-3"
                  style={{ backgroundColor: themeStyles.bg }}
                >
                  <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => navigateTo('book', { bookId: currentBook.id })}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium hover:opacity-75 py-2 px-3 rounded-full border border-[#51483B]/20 min-h-[40px]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Ficha</span>
                      </button>
                      <button
                        onClick={() => navigateTo('library')}
                        className="hidden sm:inline-flex items-center text-xs font-medium opacity-75 hover:opacity-100 py-2 px-2.5 rounded-full"
                      >
                        Biblioteca
                      </button>
                    </div>

                    {/* Selector rápido de capítulo y progreso */}
                    <div className="flex items-center gap-2">
                      <select
                        value={currentChapterIdx}
                        onChange={(e) => handleChapterChange(Number(e.target.value))}
                        aria-label="Seleccionar capítulo"
                        className="px-3 py-1.5 rounded-full bg-transparent border border-[#51483B]/20 text-xs font-medium max-w-[170px] sm:max-w-[240px] truncate min-h-[38px]"
                      >
                        {currentBook.chapters.map((c, idx) => (
                          <option key={c.title} value={idx} className="bg-[#F7F4EC] text-[#51483B]">
                            {c.title}
                          </option>
                        ))}
                      </select>
                      <span className="text-[11px] opacity-70 hidden md:inline">
                        {progressPercent}%
                      </span>
                    </div>

                    {/* Controles tipográficos y de tema */}
                    <div className="flex items-center gap-1.5">
                      <div className="flex items-center rounded-full border border-[#51483B]/20 overflow-hidden">
                        <button
                          onClick={() =>
                            setReaderPrefs((p) => ({ ...p, fontSize: Math.max(15, p.fontSize - 2) }))
                          }
                          className="px-2.5 py-1.5 text-xs font-semibold hover:bg-[#51483B]/10 min-h-[36px]"
                          aria-label="Reducir tamaño de letra"
                        >
                          A-
                        </button>
                        <span className="px-1 text-[11px] opacity-70">{readerPrefs.fontSize}</span>
                        <button
                          onClick={() =>
                            setReaderPrefs((p) => ({ ...p, fontSize: Math.min(26, p.fontSize + 2) }))
                          }
                          className="px-2.5 py-1.5 text-xs font-semibold hover:bg-[#51483B]/10 min-h-[36px]"
                          aria-label="Aumentar tamaño de letra"
                        >
                          A+
                        </button>
                      </div>

                      <button
                        onClick={() =>
                          setReaderPrefs((p) => ({
                            ...p,
                            lineHeight:
                              p.lineHeight === 1.65 ? 1.85 : p.lineHeight === 1.85 ? 2.1 : 1.65
                          }))
                        }
                        className="px-3 py-1.5 rounded-full border border-[#51483B]/20 text-xs font-medium hover:bg-[#51483B]/10 hidden md:inline-block min-h-[36px]"
                        aria-label="Cambiar interlineado"
                      >
                        Interlineado
                      </button>

                      <div className="flex items-center gap-1 pl-1">
                        {[
                          { id: 'ivory', color: '#F7F4EC', title: 'Tema marfil claro' },
                          { id: 'parchment', color: '#E8D9BD', title: 'Tema papel antiguo' },
                          { id: 'sepia', color: '#DFC9A6', title: 'Tema sepia cálido' }
                        ].map((t) => (
                          <button
                            key={t.id}
                            onClick={() => setReaderPrefs((p) => ({ ...p, theme: t.id }))}
                            title={t.title}
                            aria-label={t.title}
                            className={`w-7 h-7 rounded-full border ${
                              readerPrefs.theme === t.id
                                ? 'border-[#51483B] ring-2 ring-[#87977A]'
                                : 'border-[#51483B]/35'
                            }`}
                            style={{ backgroundColor: t.color }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Barra de progreso */}
                  <div className="max-w-4xl mx-auto mt-2.5 h-1 rounded-full bg-[#51483B]/12 overflow-hidden">
                    <div
                      className="h-full bg-[#87977A] transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </header>

                {/* Área central de lectura limpia */}
                <article className="flex-1 px-5 sm:px-8 py-12 sm:py-16">
                  <div className="max-w-[64ch] mx-auto">
                    <header className="mb-10 pb-6 border-b border-[#51483B]/12 text-center">
                      <p className="text-xs uppercase tracking-[0.2em] opacity-65">
                        {currentBook.title} · Capítulo {currentChapterIdx + 1} de {totalChapters}
                      </p>
                      <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-2 leading-snug">
                        {chapter.title}
                      </h1>
                    </header>

                    <div
                      className="font-serif space-y-6"
                      style={{
                        fontSize: `${readerPrefs.fontSize}px`,
                        lineHeight: readerPrefs.lineHeight
                      }}
                    >
                      {chapter.paragraphs.map((para, pIdx) => (
                        <p key={pIdx} className="first-letter:text-2xl first-letter:font-semibold">
                          {para}
                        </p>
                      ))}
                    </div>

                    {/* Navegación entre capítulos */}
                    <footer className="mt-16 pt-8 border-t border-[#51483B]/15 flex items-center justify-between gap-4">
                      <button
                        onClick={() => handleChapterChange(Math.max(0, currentChapterIdx - 1))}
                        disabled={currentChapterIdx === 0}
                        className="px-4 py-3 rounded-full border border-[#51483B]/25 text-sm font-medium inline-flex items-center gap-1.5 disabled:opacity-35 hover:bg-[#51483B]/10 min-h-[44px]"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Anterior</span>
                      </button>

                      <span className="text-xs opacity-65 hidden sm:inline">
                        Usa las flechas ← → para pasar página
                      </span>

                      {currentChapterIdx < totalChapters - 1 ? (
                        <button
                          onClick={() => handleChapterChange(currentChapterIdx + 1)}
                          className="px-5 py-3 rounded-full bg-[#87977A] text-[#F7F4EC] text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[#768669] min-h-[44px]"
                        >
                          <span>Siguiente capítulo</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          onClick={() => {
                            handleSaveToShelf(currentBook.id, 'finished');
                            navigateTo('shelf');
                          }}
                          className="px-5 py-3 rounded-full bg-[#B97965] text-[#F7F4EC] text-sm font-medium inline-flex items-center gap-2 hover:bg-[#a66956] min-h-[44px]"
                        >
                          <Check className="w-4 h-4" />
                          <span>Marcar como terminado</span>
                        </button>
                      )}
                    </footer>
                  </div>
                </article>
              </div>
            );
          })()}
        </main>

        {/* ====================================================================
            PIE DE PÁGINA SERENO Y CUADERNO DE DIRECCIÓN ARTÍSTICA
           ==================================================================== */}
        {activeView !== 'reader' && (
          <footer className="mt-12 bg-[#E8D9BD]/55 border-t border-[#51483B]/12 text-[#51483B]">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-6 space-y-2.5">
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-xl font-bold tracking-[0.15em]">KOMOREBI</span>
                  <span className="text-xs text-[#87977A] font-medium">木漏れ日</span>
                </div>
                <p className="text-sm text-[#51483B]/80 leading-relaxed max-w-md">
                  Romanticismo parisino, calidez de bosque y alma de biblioteca. Un refugio digital
                  abierto hacia un jardín florido para leer y guardar historias sin prisa.
                </p>
              </div>

              <div className="md:col-span-3 space-y-2">
                <h2 className="font-serif text-lg font-bold">Explorar</h2>
                <ul className="space-y-1 text-sm text-[#51483B]/85">
                  <li>
                    <button onClick={() => navigateTo('home')} className="hover:text-[#B97965] py-1">
                      Inicio
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigateTo('library')} className="hover:text-[#B97965] py-1">
                      Biblioteca
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigateTo('discover')} className="hover:text-[#B97965] py-1">
                      Descubrir
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigateTo('shelf')} className="hover:text-[#B97965] py-1">
                      Mi estantería
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3 space-y-2">
                <h2 className="font-serif text-lg font-bold">Archivo y arte</h2>
                <ul className="space-y-1 text-sm text-[#51483B]/85">
                  <li>
                    <button
                      onClick={() =>
                        setInfoModal({
                          type: 'artbook',
                          title: 'Cuaderno de dirección artística y recursos',
                          body: ''
                        })
                      }
                      className="hover:text-[#B97965] py-1 inline-flex items-center gap-1.5 font-medium"
                    >
                      <Palette className="w-3.5 h-3.5 text-[#87977A]" />
                      <span>Cuaderno de dirección artística</span>
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        setInfoModal({
                          type: 'text',
                          title: 'Cómo funciona Komorebi',
                          body: 'En este prototipo funcional puedes explorar el catálogo demostrativo, filtrar por sendero literario, abrir cualquier libro en el lector digital y conservar tus lecturas y preferencias en este navegador.'
                        })
                      }
                      className="hover:text-[#B97965] py-1"
                    >
                      Ayuda de lectura
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() =>
                        setInfoModal({
                          type: 'text',
                          title: 'Privacidad local',
                          body: 'Komorebi no envía datos personales a ningún servidor externo: tu estantería, capítulo actual y preferencias de lectura permanecen únicamente en tu navegador.'
                        })
                      }
                      className="hover:text-[#B97965] py-1"
                    >
                      Privacidad local
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="border-t border-[#51483B]/10 py-4 px-4 text-center text-xs text-[#51483B]/70">
              Komorebi (木漏れ日) · Romantic Woodland · Textos e ilustraciones SVG originales de demostración
            </div>
          </footer>
        )}
      </div>

      {/* ======================================================================
          MODAL DE PERFIL LOCAL ("HABITANTE DE KOMOREBI")
         ====================================================================== */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2B241B]/45 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
        >
          <div className="w-full max-w-md rounded-2xl bg-[#F7F4EC] border border-[#51483B]/20 p-6 sm:p-8 shadow-xl relative">
            <button
              onClick={() => setAuthModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-[#51483B]/70 hover:bg-[#51483B]/10 min-w-[40px] min-h-[40px] flex items-center justify-center"
              aria-label="Cerrar ventana"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2 mb-6">
              <span className="text-xs uppercase tracking-[0.16em] text-[#87977A] font-semibold">
                Pase local de lectura
              </span>
              <h2 id="auth-modal-title" className="font-serif text-3xl font-bold text-[#51483B]">
                Habitante de Komorebi
              </h2>
              <p className="text-sm text-[#51483B]/80">
                Personaliza el nombre de tu estantería en este navegador. No requiere cuenta ni
                contraseña.
              </p>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="inhabitant-name-input"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#51483B]/75 mb-1.5"
                >
                  Tu nombre o seudónimo
                </label>
                <input
                  id="inhabitant-name-input"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Ej. Valeria, Lectora de otoño..."
                  className="w-full px-4 py-3 rounded-full bg-[#E8D9BD]/50 border border-[#51483B]/20 text-[#51483B] min-h-[48px]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#87977A] hover:bg-[#768669] text-[#F7F4EC] font-medium text-sm transition-colors min-h-[48px]"
              >
                {inhabitant ? 'Guardar nombre' : 'Entrar como habitante'}
              </button>

              {inhabitant && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full py-2.5 rounded-full border border-[#B97965]/50 text-[#B97965] text-xs font-medium hover:bg-[#B97965]/10 min-h-[42px]"
                >
                  Restablecer pase local
                </button>
              )}
            </form>
          </div>
        </div>
      )}

      {/* ======================================================================
          MODAL INFORMATIVO / CUADERNO DE DIRECCIÓN ARTÍSTICA
         ====================================================================== */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-[#2B241B]/45 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#F7F4EC] border border-[#51483B]/20 p-6 sm:p-8 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-[#51483B]/12 pb-3">
              <div className="flex items-center gap-2 text-[#87977A]">
                <Info className="w-5 h-5" />
                <span className="text-xs uppercase tracking-widest font-semibold">
                  Komorebi · Documentación
                </span>
              </div>
              <button
                onClick={() => setInfoModal(null)}
                className="p-1.5 rounded-full hover:bg-[#51483B]/10"
                aria-label="Cerrar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#51483B]">
              {infoModal.title}
            </h3>

            {infoModal.type === 'artbook' ? (
              <div className="space-y-4 text-sm text-[#51483B]/85 leading-relaxed">
                <p>
                  <strong>Concepto rector:</strong> <em>Romantic Woodland</em> — fusión entre el
                  romanticismo editorial parisino (azul bruma, rosa antiguo, papelería clásica) y la
                  calidez botánica del bosque (verde salvia, marfil claro y luz solar filtrada).
                </p>

                <div className="p-4 rounded-xl bg-[#E8D9BD]/45 border border-[#51483B]/12 space-y-2">
                  <h4 className="font-serif text-lg font-bold text-[#51483B]">
                    1. Recursos visuales incorporados en este prototipo (100% libres y originales)
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                    <li>
                      <strong>Ilustración protagonista del Hero:</strong> SVG original con filtros de
                      acuarela (<code>feTurbulence</code> / <code>feDisplacementMap</code>) de un
                      ventanal francés abierto hacia un jardín con hortensias azul bruma, rosas
                      antiguas y escritorio de lectura.
                    </li>
                    <li>
                      <strong>Ficha de personaje del Lirón Bibliotecario:</strong> Ilustración SVG
                      consistente (pelaje crema/avellana, interior de orejas rosa pétalo, bufanda
                      verde salvia con ribete miel) reutilizada en Hero, Descubrir y estados vacíos.
                    </li>
                    <li>
                      <strong>Puertas de senderos y portadas editoriales:</strong> 8 puertas
                      arqueadas temáticas y 8 encuadernaciones estilo papelería francesa diseñadas
                      a medida para cada obra de demostración.
                    </li>
                    <li>
                      <strong>Tipografía e iconografía:</strong> Google Fonts (
                      <em>Cormorant Garamond</em> y <em>Plus Jakarta Sans</em>, licencia SIL OFL) e
                      iconos <em>Lucide React</em> (licencia ISC).
                    </li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-[#C5D5DF]/25 border border-[#A9BED0]/50 space-y-2">
                  <h4 className="font-serif text-lg font-bold text-[#51483B]">
                    2. Recursos definitivos previstos para producción
                  </h4>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm">
                    <li>
                      <strong>Acuarela de estudio del lirón:</strong> El espacio y la ficha de
                      personaje están preparados para sustituir el SVG vectorial por una acuarela
                      digital pintada a mano manteniendo exactamente la misma vestimenta y paleta.
                    </li>
                    <li>
                      <strong>Fotografía editorial verificada:</strong> Para la versión conectada a
                      CDN se seleccionarán fotografías de luz natural suave, rincones de lectura y
                      flores silvestres bajo licencias Unsplash / CC0 con atribución verificada.
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[#51483B]/85 leading-relaxed">{infoModal.body}</p>
            )}

            <div className="pt-2 text-right">
              <button
                onClick={() => setInfoModal(null)}
                className="px-5 py-2.5 rounded-full bg-[#87977A] text-[#F7F4EC] text-sm font-medium min-h-[42px]"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================
          NOTIFICACIÓN DISCRETA (TOAST)
         ====================================================================== */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 max-w-sm rounded-full bg-[#51483B] text-[#F7F4EC] px-5 py-3 shadow-lg border border-[#D5B878]/40 flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-[#D9AEB1] shrink-0" />
          <p className="text-xs sm:text-sm font-medium">{toastMessage}</p>
        </div>
      )}
    </div>
  );
}