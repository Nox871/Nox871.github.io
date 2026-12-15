import type { Localized } from './types'

/** A horizontal strip of animation frames, played with CSS. Sizes are of one frame. */
export interface Sprite {
  src: string
  frames: number
  width: number
  height: number
  name: Localized
}

/** The visual that goes with a chapter. */
export type Block =
  | { type: 'quote'; text: Localized; by: string }
  | { type: 'receipt'; title: Localized; rows: { label: Localized; value: string; best?: boolean }[]; note: Localized }
  | { type: 'scope'; kept: Localized[]; dropped: Localized[] }
  | { type: 'flow'; sources?: string[]; steps: Localized[] }
  | { type: 'sprites'; sprites: Sprite[] }
  | { type: 'demo' }
  | { type: 'guide' }
  /** Something only I can answer. Shown as a marked gap until it is written. */
  | { type: 'pending'; question: Localized }

export interface Chapter {
  kicker: Localized
  title: Localized
  body: Localized[]
  block?: Block
}

export interface Story {
  /** Colour that sets this project's page apart. */
  tone: string
  hook: Localized
  facts: { label: Localized; value: Localized }[]
  visual: 'phones' | 'screens' | 'pixel' | 'mark'
  draft?: boolean
  play?: string
  video?: { src: string; poster: string; caption: Localized }
  chapters: Chapter[]
}

const l = (es: string, en: string): Localized => ({ es, en })

export const lino: Sprite = { src: 'assets/hilo/lino_walk.webp', frames: 5, width: 53, height: 75, name: l('Lino', 'Lino') }
export const manchitas: Sprite = { src: 'assets/hilo/manchitas_run.webp', frames: 6, width: 45, height: 39, name: l('Manchitas', 'Manchitas') }

/** "How I thought about it" page of each project, by project id. */
export const stories: Record<string, Story> = {
  convenia: {
    tone: '#6d5ae6',
    hook: l('En Colombia no sabía si algo era caro o barato.', 'In Colombia I could not tell whether something was cheap or expensive.'),
    facts: [
      { label: l('Nació en', 'Born in'), value: l('Mi intercambio en Bucaramanga', 'My exchange in Bucaramanga') },
      { label: l('Piezas', 'Pieces'), value: l('Scrapers, datos, API y app', 'Scrapers, data, API and app') },
      { label: l('Compara', 'Compares'), value: l('D1, Éxito, Carulla, Jumbo y Olímpica', 'D1, Éxito, Carulla, Jumbo and Olímpica') },
    ],
    visual: 'phones',
    chapters: [
      {
        kicker: l('El problema', 'The problem'),
        title: l('No sabía si algo era caro', 'I could not tell what was expensive'),
        body: [
          l(
            'Llegué a Bucaramanga con una beca, y en el supermercado no sabía si lo que tenía en la mano era caro o barato. Otra moneda, marcas que nunca había visto y ningún precio en la cabeza para comparar.',
            'I arrived in Bucaramanga on a scholarship, and in the supermarket I could not tell whether what I was holding was expensive or cheap. A different currency, brands I had never seen and no price in my head to compare with.',
          ),
          l(
            'Había varios supermercados cerca, así que me propuse ponerlos uno al lado del otro y dejar de adivinar.',
            'There were several supermarkets nearby, so I set out to put them side by side and stop guessing.',
          ),
        ],
        block: {
          type: 'receipt',
          title: l('Una lista de desayuno, en la app', 'A breakfast list, in the app'),
          rows: [
            { label: l('Todo en Éxito', 'Everything at Éxito'), value: '$29.100' },
            { label: l('Repartida entre Jumbo y Éxito', 'Split between Jumbo and Éxito'), value: '$28.610', best: true },
            { label: l('Presupuesto', 'Budget'), value: '$30.000' },
          ],
          note: l('Los precios de la lista «Desayunos» que armé en la app, en pesos colombianos.', 'Prices from the “Desayunos” list I built in the app, in Colombian pesos.'),
        },
      },
      {
        kicker: l('Lo que fue pidiendo', 'What it started asking for'),
        title: l('De un precio a una lista de compras', 'From one price to a shopping list'),
        body: [
          l(
            'Comparar un solo precio se quedó corto enseguida. Uno llega al supermercado con una lista y con un presupuesto.',
            'Comparing a single price quickly fell short. You walk into a supermarket with a list and a budget.',
          ),
          l(
            'Así que fui sumando listas, el reparto entre tiendas y el reconocimiento de texto, hasta que usarla dejó de costar trabajo.',
            'So I kept adding lists, splitting between stores and text recognition, until using it stopped being a chore.',
          ),
        ],
        block: { type: 'demo' },
      },
      {
        kicker: l('El recorte', 'The cut'),
        title: l('Tuve que recortar', 'I had to cut back'),
        body: [
          l(
            'Yo quería abarcarlo todo, pero recoger los precios le pesaba demasiado a mi laptop y cada corrida se hacía eterna.',
            'I wanted to cover everything, but collecting the prices was too heavy for my laptop and every run took forever.',
          ),
          l(
            'Me quedé con lo que no puede faltar en una casa: alimentos, aseo y lo de consumo frecuente.',
            'I kept what a home cannot go without: food, cleaning and everyday goods.',
          ),
        ],
        block: {
          type: 'scope',
          kept: [l('Alimentación', 'Food'), l('Aseo', 'Cleaning'), l('Hogar de consumo frecuente', 'Everyday household goods')],
          dropped: [l('El resto del catálogo', 'The rest of the catalogue')],
        },
      },
      {
        kicker: l('Lo difícil', 'The hard part'),
        title: l('Pelear con cinco tiendas', 'Wrestling with five stores'),
        body: [
          l(
            'El scraping casi nunca salía a la primera. D1 no usa VTEX como las otras cuatro, así que tuve que leer el HTML de su tienda.',
            'The scraping rarely worked on the first try. D1 does not run on VTEX like the other four, so I had to read its store’s HTML.',
          ),
          l(
            'En las demás, los productos aparecían en categorías que no eran. La correcta resultó ser la primera de la lista, no la última.',
            'In the others, products showed up in the wrong categories. The right one turned out to be the first on the list, not the last.',
          ),
        ],
        block: {
          type: 'flow',
          sources: ['D1', 'Éxito', 'Carulla', 'Jumbo', 'Olímpica'],
          steps: [l('Scrapers', 'Scrapers'), l('ETL', 'ETL'), l('PostgreSQL con historial', 'PostgreSQL with history'), l('API en FastAPI', 'FastAPI API'), l('App en Flutter', 'Flutter app')],
        },
      },
      {
        kicker: l('Pendiente', 'Still open'),
        title: l('Lo que le falta', 'What it still needs'),
        body: [
          l(
            'Ya puedo comparar dónde me conviene comprar, que era lo que buscaba. Lo que quiero mejorar es la interfaz: que se vea más moderna y sea más agradable de usar.',
            'I can now compare where it pays to shop, which is what I was after. What I want to improve is the interface: a more modern look that is nicer to use.',
          ),
        ],
      },
    ],
  },

  hilo: {
    tone: '#c98a2b',
    hook: l('Pensé que, cuando acabara mi juego… todavía te encontraría en la puerta.', 'I thought that when my game was over… I would still find you at the door.'),
    facts: [
      { label: l('Nació en', 'Born at'), value: l('GameLab 6.0', 'GameLab 6.0') },
      { label: l('Remasterización', 'Remaster'), value: l('Mecánicas y assets nuevos', 'New mechanics and assets') },
      { label: l('Hoy', 'Today'), value: l('En el repositorio oficial de Threadbare', 'In the official Threadbare repository') },
    ],
    visual: 'pixel',
    play: 'https://nox871.github.io/threadbare-contrib/#quests/story_quests/el_hilo_que_no_teji/0_intro/el_hilo_que_no_teji_intro',
    chapters: [
      {
        kicker: l('La idea', 'The idea'),
        title: l('Tenía algo que contar', 'I had something to tell'),
        body: [
          l(
            'El Hilo no empezó por un género ni por una mecánica. Empezó por algo que me pasó con mi perro y que yo quería contar.',
            'El Hilo did not start with a genre or a mechanic. It started with something that happened with my dog and that I wanted to tell.',
          ),
          l(
            'Todo lo demás salió de ahí: los personajes, el lugar, los colores y hasta la forma de jugar cada nivel.',
            'Everything else came out of that: the characters, the place, the colours and even the way each level is played.',
          ),
        ],
        block: {
          type: 'quote',
          text: l('Manchitas... sigue ladrando, por favor...', 'Manchitas... keep barking, please...'),
          by: 'Lino',
        },
      },
      {
        kicker: l('La historia', 'The story'),
        title: l('Lino no abrió la puerta', 'Lino did not open the door'),
        body: [
          l(
            'Lino tiene doce años. Es una noche de tormenta, él juega con su consola y Manchitas rasguña la puerta para entrar. “Ya voy”, le promete. Sigue jugando y se queda dormido.',
            'Lino is twelve. It is a stormy night, he is playing on his console and Manchitas is scratching at the door to get in. “Coming,” he promises. He keeps playing and falls asleep.',
          ),
          l(
            'Cuando lo despierta el frío, la puerta está abierta de par en par. En un charco está el collar. Al recogerlo, el suelo se hunde y cae en El Deshilado, un mundo gris hecho con los recuerdos y la culpa de quienes se perdieron allí.',
            'When the cold wakes him, the door is wide open. The collar lies in a puddle. As he picks it up, the ground gives way and he falls into El Deshilado, a grey world made of the memories and guilt of those who got lost there.',
          ),
          l(
            'Lino no es un héroe. No lo hizo por maldad: solo no estaba prestando atención a lo que más quería.',
            'Lino is no hero. He did not do it out of malice: he simply was not paying attention to what he loved most.',
          ),
        ],
        block: {
          type: 'quote',
          text: l('¿Dónde estoy…? ¿Por qué todo es tan gris…?', 'Where am I…? Why is everything so grey…?'),
          by: 'Lino',
        },
      },
      {
        kicker: l('Los personajes', 'The characters'),
        title: l('Cada uno carga con algo', 'Each one carries something'),
        body: [
          l(
            'Lázaro es un viejo tejedor que entró a buscar a su perro y lleva cuarenta años allí. Es lo que Lino puede llegar a ser si no logra mirar lo que hizo.',
            'Lázaro is an old weaver who came in looking for his dog and has been there for forty years. He is what Lino could become if he cannot face what he did.',
          ),
          l(
            'Luto es su perro, hoy una silueta de tinta que ya no habla con nadie: solo ladra, y con sus ladridos guía a Lino. El nombre se lo puso Lázaro la noche en que lo adoptó, después del entierro de su padre.',
            'Luto is his dog, now a silhouette of ink that only barks, and guides Lino with those barks. Lázaro named him the night he adopted him, after his father’s funeral.',
          ),
          l(
            'Elián, el Archivero, guarda los recuerdos de todos los que se perdieron. Entró para rescatarlos y se quedó, cargando la pérdida de Clara, su aprendiz, que se desvaneció mientras él la sostenía. El hilo del título es suyo: el del perdón, el que nunca llegó a tejer.',
            'Elián, the Archivist, keeps the memories of everyone who got lost. He came in to rescue them and stayed, carrying the loss of Clara, his apprentice, who faded away while he was holding her. The thread in the title is his: the thread of forgiveness, the one he never wove.',
          ),
        ],
        block: {
          type: 'quote',
          text: l('Sabes, es una carga muy pesada para unas manos tan pequeñas.', 'You know, that is a very heavy load for such small hands.'),
          by: 'Lázaro',
        },
      },
      {
        kicker: l('El mundo', 'The world'),
        title: l('El color también cuenta', 'Colour tells the story too'),
        body: [
          l(
            'El Deshilado empieza casi en blanco y negro. Lino no sube de nivel ni gana puntos: lo único que crece es el color del mundo, que vuelve con cada hilo de memoria que recupera.',
            'El Deshilado begins almost in black and white. Lino does not level up or earn points: the only thing that grows is the colour of the world, which returns with every thread of memory he recovers.',
          ),
          l(
            'Primero vino la historia y después busqué qué mecánica le tocaba a cada momento. En la colina hay que esconderse, por el miedo a que te vean. En el puente se huye. Con Lázaro se conversa. Y en el almacén ya no se escapa: se desvían los proyectiles, que es enfrentar la culpa.',
            'The story came first, and then I looked for the mechanic each moment called for. On the hill you hide, out of fear of being seen. On the bridge you flee. With Lázaro you talk. And in the storeroom you stop running: you deflect the projectiles, which is facing the guilt.',
          ),
        ],
      },
      {
        kicker: l('El dibujo', 'The art'),
        title: l('Quería contarlo con imágenes, y no sabía dibujar', 'I wanted to tell it in pictures, and I could not draw'),
        body: [
          l(
            'Nadie en el equipo se dedicaba a dibujar. Investigué y aprendí probando.',
            'Nobody on the team was an artist. I researched and learned by trying.',
          ),
          l(
            'Lo más duro fueron las animaciones. Las primeras no me salían, y las repetí hasta que se movieran como yo las veía.',
            'Animation was the hardest part. My first ones did not work, and I redid them until they moved the way I saw them.',
          ),
        ],
        block: {
          type: 'sprites',
          sprites: [
            lino,
            manchitas,
            { src: 'assets/hilo/manchitas_bark.webp', frames: 6, width: 43, height: 38, name: l('Ladrido', 'Bark') },
            { src: 'assets/hilo/luto_idle.webp', frames: 4, width: 40, height: 39, name: l('Luto', 'Luto') },
            { src: 'assets/hilo/shadow_01_walk.webp', frames: 6, width: 91, height: 176, name: l('Una culpa', 'A guilt') },
          ],
        },
      },
      {
        kicker: l('El motor', 'The engine'),
        title: l('La interfaz de Godot me perdía', 'Godot’s interface had me lost'),
        body: [
          l(
            'También tuve que aprender a armar el juego, y al principio no entendía dónde estaba cada cosa.',
            'I also had to learn to build the game, and at first I could not tell where anything was.',
          ),
          l(
            'Con la práctica entendí el flujo. Hoy me estoy formando como mentor en GameLab 7.0.',
            'With practice the workflow made sense. Today I am training as a mentor at GameLab 7.0.',
          ),
        ],
      },
      {
        kicker: l('La remasterización', 'The remaster'),
        title: l('Volví a la primera versión', 'I went back to the first version'),
        body: [
          l(
            'La primera versión salió en GameLab 6.0, junto a Alán y Jair. Después la remastericé, con mecánicas nuevas y más assets.',
            'The first version came out of GameLab 6.0, with Alán and Jair. Then I remastered it, with new mechanics and more assets.',
          ),
          l(
            'Ahora los proyectiles de las sombras se desvían hacia los jarrones. Y a quien se atasca no se le deja solo: Lázaro le da una guía para apuntar y, tras la primera derrota, aparece Luto y frena los proyectiles.',
            'Now the shadows’ projectiles are deflected into the jars. And players who get stuck are not left alone: Lázaro gives them an aiming guide and, after the first defeat, Luto appears and slows the projectiles down.',
          ),
        ],
      },
      {
        kicker: l('Pendiente', 'Still open'),
        title: l('El último nivel todavía me espera', 'The last level is still waiting for me'),
        body: [
          l(
            'Quedan mecánicas, el diseño del último nivel y pulir animaciones y pixel art. Ahora estoy en otros proyectos; volveré cuando tenga tiempo libre.',
            'Some mechanics, the last level’s design and polishing the animation and pixel art remain. Right now I am on other projects; I will return when I have free time.',
          ),
        ],
        block: {
          type: 'quote',
          text: l('Perdonarse no es olvidar lo que hiciste… es atreverte a mirarlo sin apartar la vista.', 'Forgiving yourself is not forgetting what you did… it is daring to look at it without looking away.'),
          by: 'Lázaro',
        },
      },
      {
        kicker: l('Lo que vino después', 'What came next'),
        title: l('La guía que me habría gustado tener', 'The guide I wish I had had'),
        body: [
          l(
            'Lo que aprendí dibujando lo ordené en veintiuna páginas, desde instalar la herramienta hasta animar.',
            'What I learned by drawing I put into twenty-one pages, from installing the tool to animating.',
          ),
        ],
        block: { type: 'guide' },
      },
    ],
  },

  silabus: {
    tone: '#2f8f6b',
    hook: l('Para que ninguna evaluación te agarre por sorpresa.', 'So that no exam catches you by surprise.'),
    facts: [
      { label: l('Lee', 'Reads'), value: l('Sílabos en PDF, hoy de la UTP', 'PDF syllabi, UTP for now') },
      { label: l('Entrega', 'Gives'), value: l('Temas, evaluaciones y carga por semana', 'Topics, assessments and weekly workload') },
      { label: l('Funciona', 'Works'), value: l('Con o sin cuenta', 'With or without an account') },
    ],
    visual: 'screens',
    chapters: [
      {
        kicker: l('El origen', 'The origin'),
        title: l('Nadie consultaba su sílabo', 'Nobody was checking their syllabus'),
        body: [
          l(
            'Veía que muchas personas tenían el sílabo de su ciclo y no lo consultaban nunca. Y cuando abrían el archivo, era complicado de leer o no se entendía del todo.',
            'I saw that many people had their term’s syllabus and never looked at it. And when they did open the file, it was hard to read or not entirely clear.',
          ),
          l(
            'De ahí nació la idea: un sitio que saque toda esa información y la ordene, para ver las semanas clave, estudiar, repasar y dar simulacros. Que te ayude a organizarte durante el ciclo.',
            'That is where the idea came from: a site that pulls all that information out and arranges it, so you can see the key weeks, study, review and take mock exams. Something that helps you stay organised through the term.',
          ),
        ],
      },
      {
        kicker: l('Una decisión', 'One decision'),
        title: l('Leer el PDF tal como viene', 'Reading the PDF just as it is'),
        body: [
          l(
            'La app tenía que entender el documento sin que nadie lo ordenara antes. Hoy un parser determinista lee el texto, la posición de cada fragmento y los bordes de las tablas.',
            'The app had to understand the document without anyone tidying it first. Today a deterministic parser reads the text, the position of each fragment and the table borders.',
          ),
          l(
            'Subes el archivo y el semestre aparece. Como no depende de una IA, no hay límite de archivos ni de tokens.',
            'You upload the file and the semester appears. Since it does not rely on an AI, there is no limit on files or tokens.',
          ),
        ],
        block: { type: 'flow', steps: [l('PDF', 'PDF'), l('Lectura de texto y tablas', 'Text and table reading'), l('Parser determinista', 'Deterministic parser'), l('SQLite', 'SQLite'), l('Planificador semanal', 'Weekly planner')] },
      },
      {
        kicker: l('Lo difícil', 'The hard part'),
        title: l('Una celda me corría las semanas', 'One cell kept shifting my weeks'),
        body: [
          l(
            'La extracción fue lo que más me costó. Al principio la hacía con IA, hasta que encontré la forma de leer los datos directamente.',
            'Extraction was what I struggled with most. At first I did it with AI, until I found a way to read the data directly.',
          ),
          l(
            'Un ejemplo: en el cronograma, el número de semana va centrado en su celda, y en las celdas altas el texto de abajo terminaba en la semana siguiente. Al leer los bordes, cada texto quedó en la suya, incluso cuando un salto de página cortaba la tabla.',
            'One example: in the schedule table the week number sits in the middle of its cell, so in tall cells the lower text ended up in the following week. Reading the borders put each piece of text in its own week, even when a page break cut the table.',
          ),
        ],
      },
      {
        kicker: l('Si empezara de nuevo', 'Starting over'),
        title: l('Empezaría por la extracción', 'I would start with extraction'),
        body: [
          l(
            'Si volviera a empezar, empezaría por ahí, el primer día. Es lo que más tiempo me consumió.',
            'If I started over, I would begin there, on day one. It is what took most of my time.',
          ),
        ],
      },
    ],
  },

  mentora: {
    tone: '#b4533c',
    hook: l('Una librería que también arma sus facturas para SUNAT.', 'A bookshop that also builds its invoices for SUNAT.'),
    facts: [
      { label: l('Hace', 'Does'), value: l('Catálogo, pedidos y facturación', 'Catalogue, orders and invoicing') },
      { label: l('Curso', 'Course'), value: l('Arquitectura Empresarial', 'Enterprise Architecture') },
      { label: l('Roles', 'Roles'), value: l('Administrador y usuario', 'Admin and user') },
    ],
    visual: 'screens',
    chapters: [
      {
        kicker: l('El origen', 'The origin'),
        title: l('Faltaba el microservicio', 'The microservice was still missing'),
        body: [
          l(
            'Mentora fue un proyecto del curso de Diseño e Implementación de Arquitectura Empresarial. Ya había completado el frontend y el backend cuando tocó construir un microservicio e integrarlo a algo que ya existía, el de SUNAT.',
            'Mentora was a project for the Enterprise Architecture Design and Implementation course. I had already finished the frontend and the backend when it was time to build a microservice and plug it into something that already existed, the SUNAT one.',
          ),
          l(
            'Ahí empecé a entender un poco más sobre los microservicios.',
            'That is when I started to understand microservices better.',
          ),
        ],
      },
      {
        kicker: l('Cómo está armado', 'How it is built'),
        title: l('Tres piezas que se llaman entre sí', 'Three pieces that call each other'),
        body: [
          l(
            'El frontend en Vue 3 habla con una API en Flask, con JWT y PostgreSQL.',
            'The Vue 3 frontend talks to a Flask API with JWT and PostgreSQL.',
          ),
          l(
            'Cuando hay que facturar, esa API llama a un servicio aparte en PHP, que arma la factura con Greenter. El envío a SUNAT quedó simulado.',
            'When an invoice is due, that API calls a separate PHP service, which builds the invoice with Greenter. Submission to SUNAT is simulated.',
          ),
        ],
        block: { type: 'flow', steps: [l('Vue 3', 'Vue 3'), l('API en Flask', 'Flask API'), l('Servicio en PHP', 'PHP service'), l('SUNAT', 'SUNAT')] },
      },
      {
        kicker: l('Lo difícil', 'The hard part'),
        title: l('Lo complicado de SUNAT', 'The hard part was SUNAT'),
        body: [
          l(
            'Trabajar con SUNAT fue muy complicado, sobre todo decidir con qué hacerlo. Al final lo saqué adelante con PHP y la librería Greenter.',
            'Working with SUNAT was very complicated, above all deciding what to do it with. In the end I got it done with PHP and the Greenter library.',
          ),
        ],
      },
      {
        kicker: l('Lo que aprendí', 'What I learned'),
        title: l('La herramienta se elige por el problema', 'The problem picks the tool'),
        body: [
          l(
            'Primero intenté hacer la facturación en Java y me enredé. Con PHP y Greenter el camino era mucho más directo, así que cambié.',
            'I first tried building the invoicing in Java and got tangled up. With PHP and Greenter the route was far more direct, so I switched.',
          ),
          l(
            'Entendí que no hacía falta que todo el sistema estuviera en un solo lenguaje: cada pieza podía usar el que mejor le sirviera.',
            'I understood that the whole system did not have to be in one language: each piece could use whatever suited it best.',
          ),
        ],
      },
    ],
  },

  medisol: {
    tone: '#2480b3',
    hook: l('Uno de mis primeros proyectos, y al que le agarré mucho cariño.', 'One of my first projects, and one I grew very fond of.'),
    facts: [
      { label: l('Origen', 'Origin'), value: l('Una versión de escritorio que rehíce para la web', 'A desktop version I rebuilt for the web') },
      { label: l('Para', 'For'), value: l('Una clínica universitaria', 'A university clinic') },
      { label: l('Reemplaza', 'Replaces'), value: l('Los registros físicos', 'Paper records') },
      { label: l('Base', 'Built on'), value: l('Spring Boot y MySQL', 'Spring Boot and MySQL') },
    ],
    visual: 'screens',
    chapters: [
      {
        kicker: l('El origen', 'The origin'),
        title: l('Me interesaba la salud', 'I cared about health'),
        body: [
          l(
            'MediSol fue un proyecto universitario y de los primeros que hice. El tema de salud me interesaba mucho. Antes había hecho una versión de escritorio, pero no se podía rescatar, así que la volví a hacer como página web.',
            'MediSol was a university project and one of the first I built. Health was a subject I cared about a lot. I had made a desktop version before, but it could not be salvaged, so I built it again as a website.',
          ),
          l(
            'Lo trabajé bastante a lo largo de varios cursos, entre ellos Desarrollo Web, Programación Orientada a Objetos y Herramientas de Prototipado.',
            'I worked on it a great deal across several courses, among them Web Development, Object-Oriented Programming and Prototyping Tools.',
          ),
        ],
      },
      {
        kicker: l('Cómo está armado', 'How it is built'),
        title: l('Cada rol ve lo suyo', 'Each role sees its own'),
        body: [
          l(
            'El paciente reserva su cita, el doctor revisa su agenda y el administrador gestiona el resto. Cada uno ve lo suyo.',
            'The patient books an appointment, the doctor checks the schedule and the administrator manages the rest. Each one sees their own.',
          ),
          l(
            'Por debajo hay una arquitectura en capas con Spring Boot, Spring Security para el acceso y MySQL para guardar las citas.',
            'Underneath is a layered architecture with Spring Boot, Spring Security for access and MySQL to store the appointments.',
          ),
        ],
      },
      {
        kicker: l('Lo que me dejó', 'What it gave me'),
        title: l('Mi base', 'My foundation'),
        body: [
          l(
            'Con MediSol aprendí a trabajar con roles, vistas y seguridad, y a mantener el orden tanto en el backend como en el frontend.',
            'With MediSol I learned to work with roles, views and security, and to keep things in order on both the backend and the frontend.',
          ),
        ],
      },
    ],
  },
}
