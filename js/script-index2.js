/* =========================================================================
   1. BASE DE DATOS ÚNICA DE PRODUCTOS (72 PRODUCTOS REALES CLASIFICADOS)
   ========================================================================= */

const products = [
    // --- MÁS VENDIDOS Y VARIOS (IDs 1 al 10) ---
    {
        id: 1,
        title: "Nihon Buyo · Kabuki 1974",
        artist: "Ikko Tanaka",
        category: "enmarcados",
        tags: "masvendidos japones moderno minimalista intent-paz intent-equilibrio",
        badge: "Más Vendido",
        price: "$349 MXN",
        oldPrice: "$379 MXN",
        image: "imgs/Mas Vendidos/1.png",
        description: "Diseño gráfico japonés icónico de Ikko Tanaka enmarcado en madera sustentable con protección acrílica."
    },
    {
        id: 2,
        title: "El Jardín de las Delicias (Tríptico)",
        artist: "Hieronymus Bosch (El Bosco)",
        category: "enmarcados",
        tags: "masvendidos sets famoso vintage bosch intent-misterio intent-vanguardia",
        badge: "Más Vendido",
        price: "$944 MXN",
        oldPrice: "$1,150 MXN",
        image: "imgs/Mas Vendidos/2.png",
        description: "Obra maestra tríptica de El Bosco enmarcada en madera sustentable en alta definición."
    },
    {
        id: 3,
        title: "Trainspotting · Choose Life",
        artist: "Cinema Cult Series",
        category: "playeras",
        tags: "masvendidos cine pop intent-vanguardia",
        badge: "Más Vendido",
        price: "$299 MXN",
        oldPrice: "$379 MXN",
        image: "imgs/Mas Vendidos/3.png",
        description: "Playera 100% algodón peinado con estampado icónico de la película de culto Trainspotting."
    },
    {
        id: 4,
        title: "Prisma Dark Side of the Moon",
        artist: "Pink Floyd · Rock Legends",
        category: "acrilicos",
        tags: "masvendidos neon-clasico neon-uv culturapop musica intent-vanguardia",
        badge: "Más Vendido",
        price: "$943 MXN",
        oldPrice: "$1,190 MXN",
        image: "imgs/Mas Vendidos/4.webp",
        description: "Letrero en acrílico cristal con luz LED neón inspirado en el legendario prisma de Pink Floyd."
    },
    {
        id: 5,
        title: "La Danza Silenciosa de las Olas",
        artist: "Katsushika Hokusai",
        category: "enmarcados",
        tags: "masvendidos japones ukiyo paisajes fotografia intent-paz",
        badge: "Más Vendido",
        price: "$349 MXN",
        oldPrice: "$379 MXN",
        image: "imgs/Mas Vendidos/5.png",
        description: "Estampa japonesa serena enmarcada en madera sustentable con acabado mate antirreflejante."
    },
    {
        id: 6,
        title: "Árbol Abstracto Dorado",
        artist: "Colección Zen",
        category: "canvas",
        tags: "masvendidos clasico moderno abstractos paisajes zen intent-paz intent-equilibrio",
        badge: "Más Vendido",
        price: "$744 MXN",
        oldPrice: "$890 MXN",
        image: "imgs/Mas Vendidos/6.png",
        description: "Cuadro decorativo impreso sobre lienzo con fino acabado mate en alta definición calidad museo."
    },
    {
        id: 7,
        title: "El Jardín de las Delicias (Hombre Árbol)",
        artist: "Hieronymus Bosch (El Bosco)",
        category: "playeras",
        tags: "masvendidos arte cultura bosch intent-misterio intent-vanguardia",
        badge: "Más Vendido",
        price: "$299 MXN",
        oldPrice: "$379 MXN",
        image: "imgs/Mas Vendidos/7.png",
        description: "Corte regular recto unisex de manga corta y cuello redondo con ilustración surrealista de El Bosco."
    },
    {
        id: 8,
        title: "Set Neutral Abstracto Floral",
        artist: "Estudio Botánico",
        category: "enmarcados",
        tags: "masvendidos sets floral moderno intent-paz intent-equilibrio",
        badge: "Más Vendido",
        price: "$644 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/Mas Vendidos/8.png",
        description: "Díptico floral en tonos neutros enmarcado en madera, ideal para salas y recámaras luminosas."
    },
    {
        id: 9,
        title: "Francisco de Goya · Aquelarre",
        artist: "Colección Grandes Maestros",
        category: "playeras",
        tags: "masvendidos arte cultura goya intent-misterio",
        badge: "Más Vendido",
        price: "$299 MXN",
        oldPrice: "$379 MXN",
        image: "imgs/Mas Vendidos/9.png",
        description: "Playera negra de algodón peinado con retícula artística de las Pinturas Negras de Francisco de Goya."
    },
    {
        id: 10,
        title: "Versus Medici (1982)",
        artist: "Jean-Michel Basquiat",
        category: "enmarcados",
        tags: "masvendidos moderno famoso pop musica intent-vanguardia intent-expresion",
        badge: "Más Vendido",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/Mas Vendidos/10.png",
        description: "Obra neoexpresionista de Jean-Michel Basquiat enmarcada con carácter urbano y contemporáneo."
    },

    // --- ACRÍLICOS LUZ NEÓN (IDs 11 al 19) ---
    {
        id: 11,
        title: "Disco Vinilo Vinyl",
        artist: "Urban Neon Studio",
        category: "acrilicos",
        tags: "neon-uv neon-clasico culturapop musica imagenes-arte intent-vanguardia",
        badge: "Impresión UV",
        price: "$1,499 MXN",
        oldPrice: "$1,790 MXN",
        image: "imgs/acrilicos/1.webp",
        description: "Letrero con luz Neón Flex en tonos azul y magenta sobre acrílico cristal, ideal para amantes de la música."
    },
    {
        id: 12,
        title: "Hongo Amanita Muscaria",
        artist: "Neon Vibes",
        category: "acrilicos",
        tags: "neon-clasico culturapop imagenes-arte intent-vanguardia intent-paz",
        badge: "Letrero Neón",
        price: "$1,539 MXN",
        oldPrice: "$1,850 MXN",
        image: "imgs/acrilicos/2.webp",
        description: "Silueta luminosa de hongo mágico en luz neón cálida y rosa para dar un toque único a tu habitación."
    },
    {
        id: 13,
        title: "México Mi Amor",
        artist: "Neon Vibes",
        category: "acrilicos",
        tags: "neon-clasico frases personalizados intent-expresion",
        badge: "Frases",
        price: "$889 MXN",
        oldPrice: "$1,150 MXN",
        image: "imgs/acrilicos/3.webp",
        description: "Letrero tipográfico en luz neón roja intensa sobre acrílico, perfecto para salas, bares o comedores."
    },
    {
        id: 14,
        title: "Radiant Heart · Keith Haring",
        artist: "Keith Haring Pop Studio",
        category: "acrilicos",
        tags: "neon-uv culturapop imagenes-arte intent-expresion intent-vanguardia",
        badge: "Impresión UV",
        price: "$1,499 MXN",
        oldPrice: "$1,850 MXN",
        image: "imgs/acrilicos/5.webp",
        description: "Corazón icónico estilo Keith Haring con impresión UV en acrílico y contorno luminoso en neón LED."
    },
    {
        id: 15,
        title: "Barking Dog · Perro Ladrando",
        artist: "Keith Haring Pop Studio",
        category: "acrilicos",
        tags: "neon-clasico culturapop imagenes-arte intent-vanguardia",
        badge: "Cultura Pop",
        price: "$719 MXN",
        oldPrice: "$950 MXN",
        image: "imgs/acrilicos/6.webp",
        description: "Silueta pop art en luz neón naranja sobre base de acrílico transparente de fácil instalación."
    },
    {
        id: 16,
        title: "Fantasma Lector · Cozy Ghost",
        artist: "Pop Neon",
        category: "acrilicos",
        tags: "neon-uv culturapop imagenes-arte frases intent-misterio intent-paz",
        badge: "Impresión UV",
        price: "$1,890 MXN",
        oldPrice: "$2,200 MXN",
        image: "imgs/acrilicos/7.webp",
        description: "Diseño encantador para rincones de lectura, bibliotecas o cuartos creativos con luz LED cálida."
    },
    {
        id: 17,
        title: "Ramen Noodles · Neon Bowl",
        artist: "Custom Studio",
        category: "acrilicos",
        tags: "neon-clasico culturapop personalizados intent-expresion intent-vanguardia",
        badge: "Letrero Neón",
        price: "$1,539 MXN",
        oldPrice: "$1,850 MXN",
        image: "imgs/acrilicos/8.webp",
        description: "Letrero neón bicolor azul y rosa inspirado en la cultura japonesa y el street food."
    },
    {
        id: 18,
        title: "TV Retro Color · Silueta Neón",
        artist: "Deco Neon",
        category: "acrilicos",
        tags: "neon-clasico neon-uv culturapop imagenes-arte intent-equilibrio intent-vanguardia",
        badge: "Cultura Pop",
        price: "$1,890 MXN",
        oldPrice: "$2,200 MXN",
        image: "imgs/acrilicos/9.webp",
        description: "Televisión retro multicolor con barras de señal en luz LED neón para estudios y salas de TV."
    },
    {
        id: 19,
        title: "Acrílico Circular Floral con Luz LED",
        artist: "Custom Studio",
        category: "acrilicos",
        tags: "neon-uv personalizados imagenes-arte frases intent-misterio intent-paz",
        badge: "Personalizado",
        price: "$1,890 MXN",
        oldPrice: "$2,400 MXN",
        image: "imgs/acrilicos/10.webp",
        description: "Cuadro circular en acrílico con arte floral barroco impreso en UV, chapetones metálicos y halo de luz LED."
    },

    // --- CANVAS CLÁSICOS Y MODERNOS (IDs 20 al 28) ---
    {
        id: 20,
        title: "Figuras Abstractas Minimalistas",
        artist: "Colección Clásica",
        category: "canvas",
        tags: "clasico moderno abstractos midcentury minimalista intent-equilibrio",
        badge: "Clásico · Abstracto",
        price: "$1,890 MXN",
        oldPrice: "$2,150 MXN",
        image: "imgs/canvas clasicos/1.webp",
        description: "Tríptico en lienzo de algodón con equilibrio geométrico en tonos tierra, negro y crema."
    },
    {
        id: 21,
        title: "City Lights · Horizonte Urbano",
        artist: "Colección Moderna",
        category: "canvas",
        tags: "clasico moderno urban paisajes minimalista intent-vanguardia intent-equilibrio",
        badge: "Moderno · Urbano",
        price: "$1,890 MXN",
        oldPrice: "$2,150 MXN",
        image: "imgs/canvas clasicos/2.webp",
        description: "Panorámica arquitectónica con reflejos dorados y azules para salas modernas y oficinas."
    },
    {
        id: 22,
        title: "Hormigón Geométrico",
        artist: "Acervo Minimalista",
        category: "canvas",
        tags: "clasico moderno abstractos midcentury minimalista intent-equilibrio",
        badge: "Abstractos",
        price: "$1,890 MXN",
        oldPrice: "$2,200 MXN",
        image: "imgs/canvas clasicos/3.webp",
        description: "Composición de bloques geométricos y textura mineral con acentos cálidos en naranja y carbón."
    },
    {
        id: 23,
        title: "Mid Century Italian Tile",
        artist: "Estudio Color & Forma",
        category: "canvas",
        tags: "clasico moderno midcentury maximalismo mexicano bohemio intent-expresion intent-equilibrio",
        badge: "Mid Century",
        price: "$1,890 MXN",
        oldPrice: "$2,200 MXN",
        image: "imgs/canvas clasicos/4.webp",
        description: "Diseño vibrante de inspiración retro e italiana en lienzo de algodón de calidad museo."
    },
    {
        id: 24,
        title: "Neutral Soft Set · Tríptico",
        artist: "Serie Calma",
        category: "canvas",
        tags: "clasico moderno paisajes minimalista bohemio floral intent-paz",
        badge: "Minimalista",
        price: "$1,890 MXN",
        oldPrice: "$2,150 MXN",
        image: "imgs/canvas clasicos/5.webp",
        description: "Conjunto de 3 lienzos en tonos arena y crema que aportan amplitud visual, frescura y paz."
    },
    {
        id: 25,
        title: "Árbol Abstracto Zen",
        artist: "Estudio Botánico",
        category: "canvas",
        tags: "clasico paisajes zen ukiyo floral intent-paz",
        badge: "Buda Zen",
        price: "$1,890 MXN",
        oldPrice: "$2,150 MXN",
        image: "imgs/canvas clasicos/6.webp",
        description: "Lienzo panorámico de inspiración oriental para llenar de serenidad salas, recámaras o estudios."
    },
    {
        id: 26,
        title: "Calma Azul · Horizonte Marino",
        artist: "Colección Zen",
        category: "canvas",
        tags: "clasico zen paisajes ukiyo minimalista intent-paz",
        badge: "Paisajes & Zen",
        price: "$1,890 MXN",
        oldPrice: "$2,150 MXN",
        image: "imgs/canvas clasicos/7.webp",
        description: "Profundidad serena en tonos azul océano pensada para el descanso visual y la meditación."
    },
    {
        id: 27,
        title: "Caos Primordial No. 16 · Hilma af Klint",
        artist: "Hilma af Klint",
        category: "canvas",
        tags: "clasico moderno arte klint sagrado darkacademia abstractos intent-misterio intent-equilibrio",
        badge: "Hilma af Klint",
        price: "$1,890 MXN",
        oldPrice: "$2,200 MXN",
        image: "imgs/canvas clasicos/8.webp",
        description: "Simbolismo espiritual y espiral dorada sobre fondo azul profundo de la pionera Hilma af Klint."
    },
    {
        id: 28,
        title: "Conjunto Paisaje Abstracto Gold",
        artist: "Colección Moderna",
        category: "canvas",
        tags: "clasico moderno paisajes zen minimalista midcentury intent-paz intent-equilibrio",
        badge: "Moderno",
        price: "$1,890 MXN",
        oldPrice: "$2,200 MXN",
        image: "imgs/canvas clasicos/9.webp",
        description: "Díptico de montañas abstractas con toques dorados para comedores y estancias contemporáneas."
    },

    // --- CANVAS DE ARTE / ARTISTAS RECONOCIDOS (IDs 29 al 37) ---
    {
        id: 29,
        title: "La Guardiana del Ave Fénix",
        artist: "Colección Surrealismo & Color",
        category: "canvas",
        tags: "arte moderno rothko maximalismo mexicano bohemio intent-expresion intent-misterio",
        badge: "Arte · Color",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/1.webp",
        description: "Obra figurativa en tonos rosa y oro llena de misticismo y calidez para muros protagonistas."
    },
    {
        id: 30,
        title: "Secreto · Le Corbusier",
        artist: "Le Corbusier · Vanguardia",
        category: "canvas",
        tags: "arte moderno abstractos midcentury hopper pollock intent-equilibrio intent-vanguardia",
        badge: "Arte · Vanguardia",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/2.png",
        description: "Síntesis arquitectónica y cromática de Le Corbusier impresa en lienzo de algodón."
    },
    {
        id: 31,
        title: "Ajedrez Imposible · M.C. Escher",
        artist: "M.C. Escher",
        category: "canvas",
        tags: "arte moderno scifi darkacademia magritte bosch klint intent-equilibrio intent-vanguardia",
        badge: "Arte · M.C. Escher",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/3.webp",
        description: "Perspectiva matemática e ilusión óptica de M.C. Escher para mentes curiosas y estudios."
    },
    {
        id: 32,
        title: "Flora Nocturna & Botánica Clásica",
        artist: "Escuela Flamenca · Clásicos",
        category: "canvas",
        tags: "arte clasico floral darkacademia caravaggio vangogh goya intent-misterio intent-expresion",
        badge: "Arte · Botánica",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/4.webp",
        description: "Naturaleza muerta floral con claroscuro barroco que aporta elegancia clásica a cualquier estancia."
    },
    {
        id: 33,
        title: "Dos Mujeres · Leonor Fini",
        artist: "Leonor Fini · Surrealismo",
        category: "canvas",
        tags: "arte moderno maximalismo bohemio magritte hopper intent-expresion intent-vanguardia",
        badge: "Arte · Leonor Fini",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/5.webp",
        description: "Composición surrealista y magnética de Leonor Fini en tonos terracota para salas de conversación."
    },
    {
        id: 34,
        title: "Ventana al Bosque · Mirada Interior",
        artist: "Realismo Contemporáneo",
        category: "canvas",
        tags: "arte moderno minimalista hopper paisajes intent-paz intent-misterio",
        badge: "Arte · Hopper Style",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/6.webp",
        description: "Escena contemplativa en tonos verdes profundos que invita a la introspección y la calma."
    },
    {
        id: 35,
        title: "Tuxedo Vol. 1 · Abstracción",
        artist: "Expresionismo Abstracto",
        category: "canvas",
        tags: "arte moderno abstractos minimalista rothko caravaggio darkacademia intent-misterio intent-equilibrio",
        badge: "Arte · Abstracto",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/7.webp",
        description: "Contraste gestual en blanco, negro y gris carbón para interiores minimalistas de gran carácter."
    },
    {
        id: 36,
        title: "Vibrant Women · Arte Moderno",
        artist: "Vanguardia Figurativa",
        category: "canvas",
        tags: "arte moderno maximalismo urban pollock bosch intent-expresion intent-vanguardia",
        badge: "Arte · Vanguardia",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/8.webp",
        description: "Explosión de color azul, amarillo y coral que llena de energía creativa tu sala o estudio."
    },
    {
        id: 37,
        title: "Nómada de Sol · Expresión",
        artist: "Arte Contemporáneo",
        category: "canvas",
        tags: "arte moderno pollock magritte urban maximalismo intent-expresion intent-vanguardia",
        badge: "Arte · Contemporáneo",
        price: "$1,890 MXN",
        oldPrice: "$2,250 MXN",
        image: "imgs/canvas de arte/9.webp",
        description: "Trazos dinámicos y vibrantes que despiertan el movimiento y la conversación en tu hogar."
    },

    // --- CUADROS ENMARCADOS (IDs 38 al 45) ---
    {
        id: 38,
        title: "Alma de Cempasúchil",
        artist: "Colección Tradición & Temporada",
        category: "enmarcados",
        tags: "floral famoso vintage moderno intent-paz intent-expresion",
        badge: "Floral & Temporada",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/1.webp",
        description: "Ilustración encantadora con flores de cempasúchil enmarcada en madera sustentable."
    },
    {
        id: 39,
        title: "El Conde Gráznula",
        artist: "Colección Cultura Pop & Humor",
        category: "enmarcados",
        tags: "pop peliculas vintage famoso intent-vanguardia intent-misterio",
        badge: "Cultura Pop",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/2.webp",
        description: "Retrato ilustrado con toque gótico y divertido enmarcado en madera lista para colgar."
    },
    {
        id: 40,
        title: "El Fantasma de las Flores",
        artist: "Estudio Botánico & Vintage",
        category: "enmarcados",
        tags: "floral vintage moderno sets intent-paz intent-equilibrio",
        badge: "Floral Bloom",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/3.webp",
        description: "Obra botánica nostálgica que combina ternura, flores silvestres y estética vintage."
    },
    {
        id: 41,
        title: "Espécimen Nocturno · Gabinete",
        artist: "Colección Dark Academia",
        category: "enmarcados",
        tags: "vintage fotografia famoso intent-misterio",
        badge: "Vintage Retro",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/4.webp",
        description: "Ilustración de gabinete de curiosidades enmarcada en negro, ideal para estudios y bibliotecas."
    },
    {
        id: 42,
        title: "Salem Saberhagen · Cultura Pop",
        artist: "Series & Nostalgia 90s",
        category: "enmarcados",
        tags: "peliculas pop musica vintage intent-vanguardia intent-misterio",
        badge: "Películas y Series",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/5.webp",
        description: "Homenaje gráfico a los clásicos de televisión y el misterio noventero con marco de galería."
    },
    {
        id: 43,
        title: "Baile de Medianoche",
        artist: "Colección Vintage & Folklore",
        category: "enmarcados",
        tags: "vintage famoso musica fotografia intent-misterio intent-vanguardia",
        badge: "Vintage Retro",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/6.webp",
        description: "Escena nocturna de atmósfera mística impresa en alta definición con marco protector."
    },
    {
        id: 44,
        title: "Pumpkin Girl · Retrato Otoñal",
        artist: "Colección Arte Moderno",
        category: "enmarcados",
        tags: "moderno pop vintage floral intent-equilibrio intent-vanguardia",
        badge: "Arte Moderno",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/7.webp",
        description: "Retrato surrealista de temporada con paleta cálida otoñal y marco de madera sustentable."
    },
    {
        id: 45,
        title: "Witchcraft Matches · Tarot & Magia",
        artist: "Colección Gráfica Retro",
        category: "enmarcados",
        tags: "vintage pop moderno sets intent-misterio intent-equilibrio",
        badge: "Vintage Retro",
        price: "$454 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/enmarcados/8.webp",
        description: "Diseño gráfico estilo caja de cerillos antigua con ilustración mística enmarcada."
    },

    // --- FOTOMURALES (IDs 46 al 53) ---
    {
        id: 46,
        title: "Abstracción Vegetal en Acuarela",
        artist: "Estudio Mural Botánico",
        category: "fotomurales",
        tags: "naturaleza meditacion artediseno intent-paz",
        badge: "Naturaleza",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/1.webp",
        description: "Fotomural botánico en acuarela suave que llena de frescura y naturaleza comedores y salas."
    },
    {
        id: 47,
        title: "Círculo y Arcos Abstracto Boho",
        artist: "Aura Walls",
        category: "fotomurales",
        tags: "circulos artediseno meditacion intent-equilibrio intent-expresion",
        badge: "Círculos & Boho",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/2.webp",
        description: "Mural orgánico en tonos terracota y rosa empolvado ideal para cabeceras y salas modernas."
    },
    {
        id: 48,
        title: "A la Vista · Horizonte Marino",
        artist: "Serie Paisajes Inmersivos",
        category: "fotomurales",
        tags: "naturaleza meditacion ciudades mapas intent-paz intent-misterio",
        badge: "Meditación & Mar",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/3.webp",
        description: "Fotomural de océano profundo y bruma que amplía visualmente el espacio y transmite paz absoluta."
    },
    {
        id: 49,
        title: "Mural Abstracto Pop & Urbano",
        artist: "Vanguardia Mural",
        category: "fotomurales",
        tags: "artediseno ciudades circulos intent-vanguardia intent-expresion",
        badge: "Arte y Diseño",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/4.webp",
        description: "Composición mural de trazos expresionistas y color vibrante para estudios creativos y salas juveniles."
    },
    {
        id: 50,
        title: "Acrílico Pintura Azul & Oro",
        artist: "Estudio Texturas",
        category: "fotomurales",
        tags: "artediseno meditacion mapas ciudades intent-misterio intent-equilibrio",
        badge: "Arte y Diseño",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/5.webp",
        description: "Efecto pictórico fluido en tonos azul Prusia y dorado que viste de elegancia cualquier pared principal."
    },
    {
        id: 51,
        title: "Almendro en Flor Carmesí · Van Gogh",
        artist: "Vincent van Gogh Collection",
        category: "fotomurales",
        tags: "naturaleza artediseno meditacion intent-paz intent-expresion",
        badge: "Naturaleza & Arte",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/6.webp",
        description: "El clásico Almendro en Flor de Van Gogh reinventado en tono rosa carmesí a escala mural."
    },
    {
        id: 52,
        title: "Armonía Verde Aqua & Botánica",
        artist: "Colección Santuario",
        category: "fotomurales",
        tags: "naturaleza meditacion circulos intent-paz intent-equilibrio",
        badge: "Meditación",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/7.webp",
        description: "Mural relajante en tonos verde salvia y aqua diseñado para el descanso en recámaras principales."
    },
    {
        id: 53,
        title: "Bruma Azul Aquamarina",
        artist: "Serie Horizontes",
        category: "fotomurales",
        tags: "meditacion naturaleza mapas ciudades intent-paz intent-misterio",
        badge: "Meditación",
        price: "$2,450 MXN",
        oldPrice: "$3,100 MXN",
        image: "imgs/fotomural/8.webp",
        description: "Degradado acuarela en azul aquamarina que aporta luz, serenidad y profundidad arquitectónica."
    },

    // --- WALLPAPER / PAPEL TAPIZ (IDs 54 al 62) ---
    {
        id: 54,
        title: "Garzas Orientales en Vuelo",
        artist: "Colección Fauna & Oriente",
        category: "wallpaper",
        tags: "fauna artistico retro intent-paz intent-misterio",
        badge: "Fauna y Plantas",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/1.webp",
        description: "Papel tapiz elegante con ilustración de garzas sobre fondo contraste para muros con carácter."
    },
    {
        id: 55,
        title: "Mid-Century Arch Motif Terracotta",
        artist: "Aura Walls",
        category: "wallpaper",
        tags: "geometrico texturas boho retro intent-equilibrio intent-expresion",
        badge: "Minimalista Geométrico",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/2.webp",
        description: "Patrón de arcos Mid-Century en tonos terracota cálidos con acabado texturizado lavable."
    },
    {
        id: 56,
        title: "Stardust · Destellos Retro",
        artist: "Colección Diseño & Textura",
        category: "wallpaper",
        tags: "geometrico retro texturas infantil intent-equilibrio intent-vanguardia",
        badge: "Clásico Retro",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/3.webp",
        description: "Diseño sutil de constelaciones y puntos dorados que ilumina salas, estudios o recámaras."
    },
    {
        id: 57,
        title: "Sueño Otomí Azul · Raíces",
        artist: "Inspiración Artesanal Mexicana",
        category: "wallpaper",
        tags: "mexico boho fauna azulejos artistico intent-expresion",
        badge: "Inspiración México",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/4.webp",
        description: "Papel tapiz inspirado en los bordados tradicionales otomíes en azul índigo y blanco."
    },
    {
        id: 58,
        title: "Arcadian Muse · Clásico Botánico",
        artist: "Colección Heritage",
        category: "wallpaper",
        tags: "fauna flores retro artistico intent-misterio intent-paz",
        badge: "Clásico Retro",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/5.webp",
        description: "Patrón botánico de inspiración victoriana y Dark Academia para baños de visitas, estudios o salas."
    },
    {
        id: 59,
        title: "Art Déco Floral Soft Pink",
        artist: "Estudio Retro",
        category: "wallpaper",
        tags: "flores retro boho geometrico intent-paz intent-equilibrio",
        badge: "Flores & Retro",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/6.webp",
        description: "Abanicos florales estilo Art Déco en tonos rosa suave, crema y verde salvia."
    },
    {
        id: 60,
        title: "Brisa Botánica · Hojas Naturales",
        artist: "Serie Naturaleza Viva",
        category: "wallpaper",
        tags: "fauna flores boho texturas intent-paz",
        badge: "Fauna y Plantas",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/7.webp",
        description: "Follaje botánico fresco sobre fondo claro que llena de luz natural pasillos, comedores y recámaras."
    },
    {
        id: 61,
        title: "Mosaico de Estrellas & Azulejo",
        artist: "Colección Mediterránea & México",
        category: "wallpaper",
        tags: "azulejos mexico geometrico texturas intent-equilibrio intent-expresion",
        badge: "Azulejos",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/8.webp",
        description: "Efecto de mosaico artesanal ideal para dar vida a cocinas, baños, barras de café o comedores."
    },
    {
        id: 62,
        title: "Shabby Chic Pink · Líneas & Flores",
        artist: "Colección Romántica",
        category: "wallpaper",
        tags: "flores infantil texturas retro boho intent-paz intent-vanguardia",
        badge: "Flores & Juvenil",
        price: "$750 MXN",
        oldPrice: "$1,137 MXN",
        image: "imgs/wallpaper/9.webp",
        description: "Diseño cálido y acogedor en tonos rosa pastel para recámaras juveniles, infantiles o vestidores."
    },

    // --- PLAYERAS ARTÍSTICAS (IDs 63 al 72) ---
    {
        id: 63,
        title: "Charles Bukowski · Literatura",
        artist: "Colección Letras & Cultura",
        category: "playeras",
        tags: "cultura arte intent-misterio intent-expresion",
        badge: "Playeras Cultura",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/1.webp",
        description: "Playera negra 100% algodón peinado con retrato gráfico del escritor Charles Bukowski."
    },
    {
        id: 64,
        title: "Drácula de Bram Stoker",
        artist: "Cinema Cult Series",
        category: "playeras",
        tags: "cine cultura intent-misterio intent-vanguardia",
        badge: "Playeras Cine",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/2.webp",
        description: "Estampado vintage de alta durabilidad inspirado en el clásico cinematográfico Drácula de Bram Stoker."
    },
    {
        id: 65,
        title: "Donnie Darko · Frank the Rabbit",
        artist: "Cinema Cult Series",
        category: "playeras",
        tags: "cine intent-misterio intent-vanguardia",
        badge: "Playeras Cine",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/3.webp",
        description: "Diseño de culto de la película Donnie Darko sobre algodón suave de corte recto unisex."
    },
    {
        id: 66,
        title: "Joan of Arc (Juana de Arco)",
        artist: "Colección Historia & Arte",
        category: "playeras",
        tags: "cultura arte cine intent-misterio intent-expresion",
        badge: "Playeras Cultura",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/4.webp",
        description: "Tributo gráfico histórico y artístico a Juana de Arco impreso con tintas textiles de alta precisión."
    },
    {
        id: 67,
        title: "Orgullo y Prejuicio · Pride and Prejudice",
        artist: "Romance & Literatura en Cine",
        category: "playeras",
        tags: "cine cultura parejas intent-paz intent-equilibrio",
        badge: "Playeras Cine",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/5.webp",
        description: "Para amantes de Jane Austen y el cine romántico, confeccionada en algodón suave y fresco."
    },
    {
        id: 68,
        title: "Chungking Express · Wong Kar-wai",
        artist: "Autor Cinema Series",
        category: "playeras",
        tags: "cine arte intent-vanguardia intent-equilibrio",
        badge: "Playeras Cine",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/6.webp",
        description: "Homenaje visual al cine de Wong Kar-wai en playera negra de algodón peinado."
    },
    {
        id: 69,
        title: "Extracción de la Piedra de la Locura · El Bosco",
        artist: "Hieronymus Bosch · Museo",
        category: "playeras",
        tags: "arte cultura intent-equilibrio intent-misterio",
        badge: "Playeras Arte",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/7.webp",
        description: "Obra clásica de El Bosco llevada al streetwear en algodón premium de máxima suavidad."
    },
    {
        id: 70,
        title: "Franz Kafka · Praga & Metamorfosis",
        artist: "Colección Literatura & Cultura",
        category: "playeras",
        tags: "cultura arte intent-misterio intent-expresion",
        badge: "Playeras Cultura",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/8.webp",
        description: "Ilustración literaria inspirada en el universo de Franz Kafka, ideal para lectores y creativos."
    },
    {
        id: 71,
        title: "Talking Heads · Stop Making Sense",
        artist: "Music Legends Series",
        category: "playeras",
        tags: "musica pop intent-vanguardia",
        badge: "Playeras Música",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/9.webp",
        description: "Diseño musical icónico de Talking Heads impreso sobre playera blanca 100% algodón."
    },
    {
        id: 72,
        title: "The Smashing Pumpkins · Mellon Collie",
        artist: "90s Rock Legends",
        category: "playeras",
        tags: "musica arte intent-vanguardia intent-paz",
        badge: "Playeras Música",
        price: "$299 MXN",
        oldPrice: "$390 MXN",
        image: "imgs/playeras/10.webp",
        description: "El mítico arte estelar de Mellon Collie and the Infinite Sadness en playera azul marino."
    }
];

/* SCRIPTS DE DECOGALERÍA (CATÁLOGO, CARRITO, CARRUSEL) */



        let cart = JSON.parse(localStorage.getItem('decogaleria_cart')) || [];
        let currentModalProduct = null;

        function parsePriceNumber(priceStr) {
            const num = parseFloat(String(priceStr).replace(/[^0-9.]/g, ''));
            return isNaN(num) ? 0 : num;
        }

        function renderProducts(list) {
            const grid = document.getElementById('product-grid');
            const empty = document.getElementById('no-products');
            if (!grid) return;

            if (!list || list.length === 0) {
                grid.innerHTML = '';
                if (empty) empty.classList.remove('hidden');
                return;
            }
            if (empty) empty.classList.add('hidden');

            grid.innerHTML = list.map(p => `
                <div class="group bg-[#f9f6f0] rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer" onclick="openProductModal(${p.id})">
                    <div class="relative aspect-[4/5] bg-white overflow-hidden">
                        <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                        ${p.badge ? `<span class="absolute top-3 left-3 bg-[#637b90] text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-semibold">${p.badge}</span>` : ''}
                    </div>
                    <div class="p-5 flex-1 flex flex-col justify-between">
                        <div>
                            <span class="text-[10px] uppercase tracking-widest text-[#637b90] font-bold">${p.artist}</span>
                            <h3 class="font-serif text-lg font-bold text-[#222222] mt-1 group-hover:text-[#637b90] transition-colors">${p.title}</h3>
                        </div>
                        <div class="flex items-center justify-between mt-4 pt-3 border-t border-gray-200/70">
                            <span class="text-sm font-bold text-[#222222]">${p.price}</span>
                            <span class="text-xs font-semibold text-[#637b90] group-hover:translate-x-1 transition-transform">Ver pieza →</span>
                        </div>
                    </div>
                </div>
            `).join('');
        }

        function filterCategory(category) {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('bg-[#222222]', 'text-white');
                btn.classList.add('bg-gray-100', 'text-[#222222]');
            });
            if (typeof event !== 'undefined' && event && event.target && event.target.classList && event.target.classList.contains('filter-btn')) {
                event.target.classList.add('bg-[#222222]', 'text-white');
                event.target.classList.remove('bg-gray-100', 'text-[#222222]');
            }
            if (category === 'all') {
                renderProducts(products);
            } else if (category === 'mas-vendidos') {
                renderProducts(products.filter(p =>
                    (p.badge && p.badge.toLowerCase().includes('vendido')) ||
                    (p.tags && p.tags.toLowerCase().includes('masvendidos'))
                ));
            } else {
                renderProducts(products.filter(p =>
                    p.category.toLowerCase() === category.toLowerCase() ||
                    (p.tags && p.tags.toLowerCase().includes(category.toLowerCase()))
                ));
            }
        }

        function searchProductsByText(query) {
            const q = query.toLowerCase().trim();
            if (!q) {
                renderProducts(products);
                return;
            }
            renderProducts(products.filter(p =>
                p.title.toLowerCase().includes(q) ||
                p.artist.toLowerCase().includes(q) ||
                p.category.toLowerCase().includes(q) ||
                (p.tags && p.tags.toLowerCase().includes(q))
            ));
        }

        function openProductModal(id) {
            const product = products.find(p => p.id === id);
            if (!product) return;
            currentModalProduct = {
                id: product.id,
                title: product.title,
                artist: product.artist,
                basePrice: parsePriceNumber(product.price),
                img: product.image,
                desc: product.description
            };
            const prodModal = document.getElementById('product-modal');
            if (prodModal) {
                document.getElementById('modal-img').src = product.image;
                document.getElementById('modal-tag').innerText = product.badge || "Colección";
                document.getElementById('modal-artist').innerText = product.artist;
                document.getElementById('modal-title').innerText = product.title;
                document.getElementById('modal-price').innerText = product.price;
                document.getElementById('modal-desc').innerText = product.description;
                const content = document.getElementById('modal-content-wrapper');
                prodModal.classList.remove('hidden');
                prodModal.classList.add('flex');
                setTimeout(() => {
                    if (content) {
                        content.classList.remove('scale-95', 'opacity-0');
                        content.classList.add('scale-100', 'opacity-100');
                    }
                }, 10);
            }
        }

        function closeProductModal() {
            const modal = document.getElementById('product-modal');
            const content = document.getElementById('modal-content-wrapper');
            if (!modal) return;
            if (content) {
                content.classList.remove('scale-100', 'opacity-100');
                content.classList.add('scale-95', 'opacity-0');
            }
            setTimeout(() => {
                modal.classList.remove('flex');
                modal.classList.add('hidden');
            }, 250);
        }

        function addToCartFromModal() {
            if (!currentModalProduct) return;
            cart.push({
                title: currentModalProduct.title,
                size: 'Estándar',
                frame: 'Acabado Galería',
                price: currentModalProduct.basePrice,
                img: currentModalProduct.img,
                qty: 1
            });
            localStorage.setItem('decogaleria_cart', JSON.stringify(cart));
            renderCart();
            closeProductModal();
            openCartDrawer();
        }

        function openCartDrawer() {
            const drawer = document.getElementById('cart-drawer-overlay');
            if (drawer) {
                drawer.classList.replace('hidden', 'flex');
                renderCart();
            }
        }

        function closeCartDrawer() {
            const drawer = document.getElementById('cart-drawer-overlay');
            if (drawer) drawer.classList.replace('flex', 'hidden');
        }

        function changeItemQty(idx, delta) {
            cart[idx].qty += delta;
            if (cart[idx].qty <= 0) cart.splice(idx, 1);
            localStorage.setItem('decogaleria_cart', JSON.stringify(cart));
            renderCart();
        }

        function removeItem(idx) {
            cart.splice(idx, 1);
            localStorage.setItem('decogaleria_cart', JSON.stringify(cart));
            renderCart();
        }

        function renderCart() {
            const list = document.getElementById('cart-items-list');
            const countEl = document.getElementById('cart-count');
            const subtotalEl = document.getElementById('cart-subtotal-display');
            let totalQty = 0, subtotal = 0;
            cart.forEach(item => {
                totalQty += item.qty;
                subtotal += item.price * item.qty;
            });
            if (countEl) countEl.textContent = totalQty;
            if (!list) return;
            if (cart.length === 0) {
                list.innerHTML = `<div class="text-center py-20 text-gray-400 text-sm">Su carrito está vacío.</div>`;
                if (subtotalEl) subtotalEl.textContent = '$ 0.00';
                return;
            }
            list.innerHTML = '';
            cart.forEach((item, idx) => {
                list.innerHTML += `
                    <div class="py-4 flex gap-4 relative">
                        <img src="${item.img}" class="w-20 h-20 object-cover rounded-lg bg-gray-100">
                        <div class="flex-1 pr-6">
                            <button onclick="removeItem(${idx})" class="absolute top-4 right-0 text-gray-400 hover:text-black text-xs"><i class="fa-solid fa-xmark"></i></button>
                            <h4 class="text-sm font-medium text-[#637b90]">${item.title}</h4>
                            <p class="text-[11px] text-gray-600 mt-1">Tamaño: ${item.size}</p>
                            <p class="text-xs font-bold text-[#222222] mt-2">$ ${(item.price * item.qty).toFixed(2)}</p>
                            <div class="inline-flex items-center border border-gray-200 rounded-md mt-2 px-2 py-1 gap-4 text-xs">
                                <button onclick="changeItemQty(${idx}, -1)">−</button>
                                <span>${item.qty}</span>
                                <button onclick="changeItemQty(${idx}, 1)">+</button>
                            </div>
                        </div>
                    </div>`;
            });
            if (subtotalEl) subtotalEl.textContent = '$ ' + subtotal.toFixed(2);
        }

        function showToast(message) {
            const toast = document.getElementById('toast');
            if (!toast) return;
            document.getElementById('toast-message').innerText = message;
            toast.classList.remove('translate-y-24', 'opacity-0');
            toast.classList.add('translate-y-0', 'opacity-100');
            setTimeout(() => {
                toast.classList.remove('translate-y-0', 'opacity-100');
                toast.classList.add('translate-y-24', 'opacity-0');
            }, 3000);
        }

        function toggleMobileMenu() {
            const m = document.getElementById('mobile-menu');
            if (m) m.classList.toggle('hidden');
        }

        function toggleSearch() {
            const sc = document.getElementById('search-container');
            if (!sc) return;
            sc.classList.toggle('hidden');
            if (!sc.classList.contains('hidden')) {
                const inp = document.getElementById('product-search-input');
                if (inp) inp.focus();
            }
        }

        let currentSlide = 0;
        function showSlide(index) {
            const slides = document.querySelectorAll('.hero-slide');
            const dots = document.querySelectorAll('#carousel-dots button');
            if (slides.length === 0) return;
            slides.forEach((slide, i) => slide.classList.toggle('hidden', i !== index));
            dots.forEach((dot, i) => {
                dot.classList.toggle('bg-[#637b90]', i === index);
                dot.classList.toggle('bg-gray-300', i !== index);
            });
            currentSlide = index;
        }
        function nextSlide() {
            const slides = document.querySelectorAll('.hero-slide');
            if (slides.length > 0) showSlide((currentSlide + 1) % slides.length);
        }
        function prevSlide() {
            const slides = document.querySelectorAll('.hero-slide');
            if (slides.length > 0) showSlide((currentSlide - 1 + slides.length) % slides.length);
        }
        function goToSlide(i) { showSlide(i); }

        function scrollBestsellers(direction) {
            const container = document.getElementById('bestsellers-scroll');
            if (container) container.scrollBy({ left: direction * 220, behavior: 'smooth' });
        }

        function handleNewsletter(e) {
            e.preventDefault();
            showToast('Gracias por suscribirte a nuestro Newsletter');
            const inp = document.getElementById('newsletter-email');
            if (inp) inp.value = '';
        }

        window.addEventListener('DOMContentLoaded', () => {
            renderProducts(products);
            renderCart();
            if (document.querySelectorAll('.hero-slide').length > 0) {
                setInterval(nextSlide, 6500);
            }
        });


        /* MÓDULO ENCAPSULADO: ESFERA 3D INTERACTIVA DE DECOGALERÍA (IIFE) */

        (function initEsferaCromatica() {
            const CATEGORIAS_COLOR = [
                {
                    id: 'terracota',
                    nombre: 'Terracota Solar',
                    subtitulo: 'Calidez Mineral & Energía Vital',
                    hex: '#d9534f',
                    rgb: '217, 83, 79',
                    espacioIdeal: 'Salas de estar & Comedores sociales',
                    acabadoSugerido: 'Canvas de algodón o Marco Madera Nogal',
                    armonia: 'Combina con tonos arena (#e9dfc7) y lino crudo',
                    descripcion: 'Aporta calidez arquitectónica y vitalidad a muros neutros. Ideal para piezas focales que invitan a la conversación.',
                    analisisExtendido: 'En interiorismo contemporáneo, el Terracota Solar equilibra la frialdad de los muros blancos o grises sin saturar la vista. Nuestras piezas en esta gama evocan pigmentos terrosos y luz del atardecer, creando puntos de anclaje acogedores en áreas de convivencia.',
                    principios: [
                        { titulo: 'Punto Focal Cálido', texto: 'Atrae la mirada de inmediato en paredes principales de salas y recibidores.' },
                        { titulo: 'Contraste Orgánico', texto: 'Realza vetas de madera natural, cerámica artesanal y textiles de lino.' },
                        { titulo: 'Vitalidad Equilibrada', texto: 'Estimula la calidez ambiental sin perder sobriedad editorial.' }
                    ],
                    svg: `
                        <svg viewBox="0 0 320 130" class="w-full h-full rounded-xl bg-[#efe5d1]" xmlns="http://www.w3.org/2000/svg">
                            <defs>
                                <radialGradient id="gradTerraDeco" cx="50%" cy="50%" r="50%">
                                    <stop offset="0%" stop-color="#d9534f" stop-opacity="0.35"/>
                                    <stop offset="100%" stop-color="#d9534f" stop-opacity="0"/>
                                </radialGradient>
                            </defs>
                            <circle cx="160" cy="65" r="55" fill="url(#gradTerraDeco)"/>
                            <path d="M0 105 Q 80 75, 160 95 T 320 85 L 320 130 L 0 130 Z" fill="#d9534f" opacity="0.22"/>
                            <path d="M0 115 Q 110 85, 210 108 T 320 98 L 320 130 L 0 130 Z" fill="#d9534f" opacity="0.45"/>
                            <circle cx="160" cy="54" r="22" fill="#d9534f"/>
                            <circle cx="160" cy="54" r="30" fill="none" stroke="#d9534f" stroke-width="1.5" stroke-dasharray="4 4"/>
                        </svg>
                    `
                },
                {
                    id: 'salvia',
                    nombre: 'Verde Salvia',
                    subtitulo: 'Serenidad Botánica & Equilibrio',
                    hex: '#4a7c59',
                    rgb: '74, 124, 89',
                    espacioIdeal: 'Dormitorios, Estudios & Rincones de lectura',
                    acabadoSugerido: 'Cuadros Enmarcados o Papel Tapiz Botánico',
                    armonia: 'Dialoga con azul pizarra (#637b90) y maderas claras',
                    descripcion: 'Conecta el interior con la calma natural. Su matiz orgánico reduce la fatiga visual y armoniza espacios de descanso.',
                    analisisExtendido: 'El Verde Salvia actúa como un neutral botánico sofisticado. En nuestra curaduría de arte, funciona como puente perfecto entre el mobiliario contemporáneo y elementos naturales, aportando frescura silenciosa a estudios y recámaras.',
                    principios: [
                        { titulo: 'Descanso Visual', texto: 'Su frecuencia cromática suave favorece la concentración y la relajación.' },
                        { titulo: 'Versatilidad Curatorial', texto: 'Se integra con naturalidad tanto en composiciones minimalistas como clásicas.' },
                        { titulo: 'Continuidad Biofílica', texto: 'Complementa plantas de interior y materiales sustentables.' }
                    ],
                    svg: `
                        <svg viewBox="0 0 320 130" class="w-full h-full rounded-xl bg-[#efe5d1]" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="160" cy="65" r="46" fill="#4a7c59" opacity="0.14"/>
                            <path d="M160 110 C160 70, 120 55, 105 32 C135 32, 155 50, 160 72 Z" fill="#4a7c59" opacity="0.75"/>
                            <path d="M160 110 C160 65, 205 48, 220 25 C188 26, 166 46, 160 70 Z" fill="#4a7c59"/>
                            <path d="M160 112 L160 36" stroke="#365c42" stroke-width="2.5" stroke-linecap="round"/>
                            <circle cx="105" cy="32" r="3" fill="#4a7c59"/>
                            <circle cx="220" cy="25" r="3" fill="#4a7c59"/>
                        </svg>
                    `
                },
                {
                    id: 'ocre',
                    nombre: 'Ocre Dorado',
                    subtitulo: 'Luminosidad & Acento Editorial',
                    hex: '#d49a2a',
                    rgb: '212, 154, 42',
                    espacioIdeal: 'Pasillos, Recibidores & Galerías de pared',
                    acabadoSugerido: 'Canvas con acentos cálidos o Acrílicos Neón',
                    armonia: 'Destaca sobre carbón (#222222) y crema (#f9f6f0)',
                    descripcion: 'Ilumina rincones con poca luz natural, evocando pigmentos clásicos y trazos de oro envejecido en cada composición.',
                    analisisExtendido: 'Inspirado en los pigmentos minerales de la pintura clásica, el Ocre Dorado inyecta claridad sin estridencia. Es el recurso predilecto de nuestros curadores para dar ritmo a muros de galería con múltiples cuadros.',
                    principios: [
                        { titulo: 'Captación de Luz', texto: 'Multiplica la sensación de calidez lumínica en espacios interiores.' },
                        { titulo: 'Acento de Galería', texto: 'Conecta visualmente dípticos y trípticos en composiciones asimétricas.' },
                        { titulo: 'Elegancia Atemporal', texto: 'Evoca marcos clásicos y pátinas artísticas de museo.' }
                    ],
                    svg: `
                        <svg viewBox="0 0 320 130" class="w-full h-full rounded-xl bg-[#efe5d1]" xmlns="http://www.w3.org/2000/svg">
                            <g stroke="#d49a2a" stroke-width="1.5" opacity="0.45">
                                <line x1="70" y1="90" x2="160" y2="42"/>
                                <line x1="160" y1="42" x2="250" y2="85"/>
                                <line x1="70" y1="90" x2="250" y2="85"/>
                                <line x1="160" y1="42" x2="160" y2="105"/>
                            </g>
                            <circle cx="160" cy="42" r="14" fill="#d49a2a"/>
                            <circle cx="160" cy="42" r="22" fill="none" stroke="#d49a2a" stroke-width="1.5" opacity="0.6"/>
                            <circle cx="70" cy="90" r="7" fill="#d49a2a" opacity="0.8"/>
                            <circle cx="250" cy="85" r="8" fill="#d49a2a" opacity="0.85"/>
                            <circle cx="160" cy="105" r="5" fill="#d49a2a" opacity="0.65"/>
                        </svg>
                    `
                },
                {
                    id: 'ciruela',
                    nombre: 'Ciruela Profundo',
                    subtitulo: 'Carácter Dark Academia & Profundidad',
                    hex: '#7b506f',
                    rgb: '123, 80, 111',
                    espacioIdeal: 'Bibliotecas, Oficinas & Salones íntimos',
                    acabadoSugerido: 'Fotomurales dramáticos o Retratos Clásicos',
                    armonia: 'Armoniza con tonos piedra, latón y madera oscura',
                    descripcion: 'El sello de nuestra colección Dark Academia: envolvente, literario y sofisticado para espacios con personalidad propia.',
                    analisisExtendido: 'El Ciruela Profundo aporta densidad poética y dramatismo controlado. En combinación con nuestra base azul pizarra (#637b90) y fondo arena (#e9dfc7), crea atmósferas introspectivas llenas de carácter artístico.',
                    principios: [
                        { titulo: 'Atmósfera Envolvente', texto: 'Transforma muros planos en escenarios con profundidad teatral.' },
                        { titulo: 'Estética Literaria', texto: 'Ideal para acompañar libreros, escritorios y piezas de arte clásico.' },
                        { titulo: 'Contraste Sofisticado', texto: 'Equilibra paletas claras aportando peso visual y distinción.' }
                    ],
                    svg: `
                        <svg viewBox="0 0 320 130" class="w-full h-full rounded-xl bg-[#efe5d1]" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="160" cy="65" rx="75" ry="26" fill="none" stroke="#7b506f" stroke-width="1.5" opacity="0.45" transform="rotate(-15 160 65)"/>
                            <ellipse cx="160" cy="65" rx="75" ry="26" fill="none" stroke="#7b506f" stroke-width="1.5" opacity="0.45" transform="rotate(15 160 65)"/>
                            <circle cx="160" cy="65" r="16" fill="#7b506f"/>
                            <circle cx="96" cy="48" r="5" fill="#7b506f" opacity="0.85"/>
                            <circle cx="224" cy="82" r="5" fill="#7b506f" opacity="0.85"/>
                        </svg>
                    `
                }
            ];

            let colorSeleccionadoId = null;

            // Referencias DOM encapsuladas
            const guiaLista = document.getElementById('guiaLista');
            const btnResetEsfera = document.getElementById('btnResetEsfera');
            const subvistaPrincipal = document.getElementById('esferaSubvistaPrincipal');
            const subvistaDetalle = document.getElementById('esferaSubvistaDetalle');
            const detalleContenido = document.getElementById('detalleContenido');
            const detalleCodigoBadge = document.getElementById('detalleCodigoBadge');
            const btnVolverEsfera = document.getElementById('btnVolverEsfera');
            const nodoTooltip = document.getElementById('nodoTooltip');
            const canvasWrapper = document.getElementById('esferaCanvasWrapper');
            const canvas = document.getElementById('esferaCanvas');

            if (!canvas || !canvasWrapper || !guiaLista) return;
            const ctx = canvas.getContext('2d');

            // Renderizar acordeón lateral
            function renderizarGuia() {
                guiaLista.innerHTML = '';

                CATEGORIAS_COLOR.forEach((cat) => {
                    const item = document.createElement('div');
                    item.className = 'esfera-accordion-item rounded-2xl border border-[#d6c9ad]/70 bg-[#e9dfc7]/45 hover:bg-[#e9dfc7]/80 transition-colors duration-200';
                    item.dataset.id = cat.id;

                    item.innerHTML = `
                        <button 
                            type="button"
                            class="w-full flex items-center justify-between p-3 text-left focus:outline-none rounded-2xl toggle-btn"
                            aria-expanded="false"
                        >
                            <div class="flex items-center gap-3">
                                <span 
                                    class="w-4 h-4 rounded-full shrink-0 shadow-sm ring-2 ring-white transition-transform duration-300 indicator-dot"
                                    style="background-color: ${cat.hex};"
                                ></span>
                                <div>
                                    <div class="font-serif text-sm font-bold text-[#222222] leading-tight">${cat.nombre}</div>
                                    <div class="text-[11px] text-[#637b90] font-medium">${cat.subtitulo}</div>
                                </div>
                            </div>
                            <i class="fa-solid fa-chevron-down text-xs text-[#637b90] transition-transform duration-300 chevron-icon shrink-0"></i>
                        </button>

                        <div class="esfera-accordion-content">
                            <div class="esfera-accordion-inner px-3.5 pb-3.5 pt-0.5">
                                <div class="h-24 mb-2.5 overflow-hidden rounded-xl border border-[#d6c9ad]/80 shadow-inner">
                                    ${cat.svg}
                                </div>
                                <p class="text-xs leading-relaxed text-[#4a5c6b] mb-3">
                                    ${cat.descripcion}
                                </p>
                                <button
                                    type="button"
                                    data-explorar="${cat.id}"
                                    class="w-full py-2.5 px-4 rounded-full text-[11px] uppercase tracking-widest font-bold text-white shadow-sm hover:opacity-95 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                                    style="background-color: ${cat.hex};"
                                >
                                    <span>Explorar atmósfera</span>
                                    <i class="fa-solid fa-arrow-right text-[10px]"></i>
                                </button>
                            </div>
                        </div>
                    `;

                    item.querySelector('.toggle-btn').addEventListener('click', () => alternarCategoria(cat.id));
                    item.querySelector('[data-explorar]').addEventListener('click', (e) => {
                        e.stopPropagation();
                        abrirVistaDetalle(cat.id);
                    });

                    guiaLista.appendChild(item);
                });
            }

            function alternarCategoria(id, forzarAbrir = false) {
                if (forzarAbrir) {
                    colorSeleccionadoId = id;
                } else {
                    colorSeleccionadoId = (colorSeleccionadoId === id) ? null : id;
                }
                actualizarInterfazGuia();
            }

            function actualizarInterfazGuia() {
                const items = guiaLista.querySelectorAll('.esfera-accordion-item');
                items.forEach((item) => {
                    const esActivo = item.dataset.id === colorSeleccionadoId;
                    const btn = item.querySelector('.toggle-btn');
                    const chevron = item.querySelector('.chevron-icon');
                    const dot = item.querySelector('.indicator-dot');

                    if (esActivo) {
                        item.classList.add('active', 'bg-white', 'border-[#637b90]', 'shadow-sm');
                        item.classList.remove('bg-[#e9dfc7]/45');
                        btn.setAttribute('aria-expanded', 'true');
                        chevron.style.transform = 'rotate(180deg)';
                        dot.style.transform = 'scale(1.25)';
                    } else {
                        item.classList.remove('active', 'bg-white', 'border-[#637b90]', 'shadow-sm');
                        item.classList.add('bg-[#e9dfc7]/45');
                        btn.setAttribute('aria-expanded', 'false');
                        chevron.style.transform = 'rotate(0deg)';
                        dot.style.transform = 'scale(1)';
                    }
                });

                if (colorSeleccionadoId) {
                    btnResetEsfera.classList.remove('hidden');
                } else {
                    btnResetEsfera.classList.add('hidden');
                }
            }

            btnResetEsfera.addEventListener('click', () => {
                colorSeleccionadoId = null;
                actualizarInterfazGuia();
            });

            // Navegación interna hacia la vista de detalle
            function abrirVistaDetalle(id) {
                const cat = CATEGORIAS_COLOR.find(c => c.id === id);
                if (!cat) return;

                colorSeleccionadoId = id;
                actualizarInterfazGuia();
                nodoTooltip.style.opacity = '0';

                detalleCodigoBadge.textContent = `HEX ${cat.hex.toUpperCase()} • RGB(${cat.rgb})`;
                detalleCodigoBadge.style.borderColor = cat.hex;

                detalleContenido.innerHTML = `
                    <div class="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center bg-[#e9dfc7]/45 p-6 sm:p-8 rounded-3xl border border-[#d6c9ad]">
                        <div class="md:col-span-7 space-y-4">
                            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider" style="background-color: rgba(${cat.rgb}, 0.15); color: ${cat.hex};">
                                <span class="w-2.5 h-2.5 rounded-full" style="background-color: ${cat.hex};"></span>
                                ${cat.subtitulo}
                            </div>
                            <h3 class="font-serif text-3xl sm:text-4xl font-bold text-[#222222]">
                                ${cat.nombre}
                            </h3>
                            <p class="text-sm sm:text-base leading-relaxed text-[#4a5c6b]">
                                ${cat.analisisExtendido}
                            </p>
                        </div>
                        <div class="md:col-span-5 h-44 sm:h-52 rounded-2xl overflow-hidden border border-[#d6c9ad] shadow-inner">
                            ${cat.svg}
                        </div>
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div class="p-5 rounded-2xl bg-white border border-[#d6c9ad]/80 shadow-sm">
                            <div class="text-[11px] uppercase tracking-wider text-[#637b90] font-bold mb-1">Espacio Recomendado</div>
                            <div class="text-sm font-semibold text-[#222222]">${cat.espacioIdeal}</div>
                        </div>
                        <div class="p-5 rounded-2xl bg-white border border-[#d6c9ad]/80 shadow-sm">
                            <div class="text-[11px] uppercase tracking-wider text-[#637b90] font-bold mb-1">Formato Sugerido</div>
                            <div class="text-sm font-semibold text-[#222222]">${cat.acabadoSugerido}</div>
                        </div>
                        <div class="p-5 rounded-2xl bg-white border border-[#d6c9ad]/80 shadow-sm">
                            <div class="text-[11px] uppercase tracking-wider text-[#637b90] font-bold mb-1">Armonía Cromática</div>
                            <div class="text-sm font-semibold text-[#222222]">${cat.armonia}</div>
                        </div>
                    </div>

                    <div class="space-y-4">
                        <h4 class="font-serif text-xl font-bold text-[#222222]">Claves de Curaduría</h4>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            ${cat.principios.map((p, idx) => `
                                <div class="p-5 rounded-2xl bg-white border border-[#d6c9ad]/80">
                                    <span class="inline-block text-xs font-bold mb-2 px-2.5 py-0.5 rounded-full" style="background-color: rgba(${cat.rgb}, 0.14); color: ${cat.hex};">
                                        0${idx + 1}
                                    </span>
                                    <h5 class="font-serif text-base font-bold text-[#222222] mb-1.5">${p.titulo}</h5>
                                    <p class="text-xs leading-relaxed text-[#4a5c6b]">${p.texto}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;

                subvistaPrincipal.classList.remove('esfera-subvista-activa');
                subvistaPrincipal.classList.add('esfera-subvista-oculta');
                subvistaPrincipal.setAttribute('aria-hidden', 'true');

                subvistaDetalle.scrollTop = 0;
                subvistaDetalle.classList.remove('esfera-subvista-oculta');
                subvistaDetalle.classList.add('esfera-subvista-activa');
                subvistaDetalle.setAttribute('aria-hidden', 'false');
            }

            function cerrarVistaDetalle() {
                subvistaDetalle.classList.remove('esfera-subvista-activa');
                subvistaDetalle.classList.add('esfera-subvista-oculta');
                subvistaDetalle.setAttribute('aria-hidden', 'true');

                subvistaPrincipal.classList.remove('esfera-subvista-oculta');
                subvistaPrincipal.classList.add('esfera-subvista-activa');
                subvistaPrincipal.setAttribute('aria-hidden', 'false');
            }

            btnVolverEsfera.addEventListener('click', cerrarVistaDetalle);

            renderizarGuia();

            // ==========================================
            // LÓGICA DEL LIENZO 3D RESPONSIVO AL CONTENEDOR
            // ==========================================
            let width = 0;
            let height = 0;
            let radio = 140;

            function actualizarDimensionesCanvas() {
                const rect = canvasWrapper.getBoundingClientRect();
                if (rect.width === 0 || rect.height === 0) return;

                const dpr = Math.min(window.devicePixelRatio || 1, 2);
                width = rect.width;
                height = rect.height;

                canvas.width = Math.round(width * dpr);
                canvas.height = Math.round(height * dpr);
                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                radio = Math.min(width, height) * 0.34;
            }

            // ResizeObserver para adaptarse automáticamente al tamaño real del contenedor
            if (typeof ResizeObserver !== 'undefined') {
                const observer = new ResizeObserver(() => actualizarDimensionesCanvas());
                observer.observe(canvasWrapper);
            } else {
                window.addEventListener('resize', actualizarDimensionesCanvas);
            }
            actualizarDimensionesCanvas();

            // Generar 600 puntos en Espiral de Fibonacci
            const puntos = [];
            const totalPuntos = 600;

            for (let i = 0; i < totalPuntos; i++) {
                const phi = Math.acos(1 - 2 * (i + 0.5) / totalPuntos);
                const theta = Math.PI * (1 + Math.sqrt(5)) * i;

                let categoria = null;
                if (i % 7 === 3) {
                    const indiceColor = Math.floor(i / 7) % CATEGORIAS_COLOR.length;
                    categoria = CATEGORIAS_COLOR[indiceColor];
                }

                puntos.push({
                    x: Math.cos(theta) * Math.sin(phi),
                    y: Math.sin(theta) * Math.sin(phi),
                    z: Math.cos(phi),
                    categoria: categoria,
                    screenX: 0,
                    screenY: 0,
                    screenRadius: 0
                });
            }

            let rotacionX = 0.0022;
            let rotacionY = 0.0042;
            let arrastrando = false;
            let mouseX = 0;
            let mouseY = 0;
            let distanciaArrastre = 0;
            let tiempoPulso = 0;
            let nodoHover = null;

            function rotarEnX(punto, angulo) {
                const cos = Math.cos(angulo);
                const sin = Math.sin(angulo);
                const y = punto.y * cos - punto.z * sin;
                const z = punto.z * cos + punto.y * sin;
                punto.y = y;
                punto.z = z;
            }

            function rotarEnY(punto, angulo) {
                const cos = Math.cos(angulo);
                const sin = Math.sin(angulo);
                const x = punto.x * cos - punto.z * sin;
                const z = punto.z * cos + punto.x * sin;
                punto.x = x;
                punto.z = z;
            }

            // Hit-testing en coordenadas locales del wrapper del canvas
            function detectarNodoLocal(localX, localY, margenExtra = 10) {
                let candidato = null;
                let menorDistancia = Infinity;

                for (let i = puntos.length - 1; i >= 0; i--) {
                    const p = puntos[i];
                    if (!p.categoria || p.z < -0.15) continue;

                    const dx = localX - p.screenX;
                    const dy = localY - p.screenY;
                    const dist = Math.hypot(dx, dy);
                    const radioDeteccion = Math.max(15, p.screenRadius + margenExtra);

                    if (dist <= radioDeteccion && dist < menorDistancia) {
                        menorDistancia = dist;
                        candidato = p;
                    }
                }
                return candidato;
            }

            function animar() {
                if (width > 0 && height > 0) {
                    ctx.clearRect(0, 0, width, height);
                    tiempoPulso += 0.06;

                    const centroX = width * 0.5;
                    const centroY = height * 0.48;
                    const perspectiva = 800;

                    puntos.sort((a, b) => a.z - b.z);

                    for (let p of puntos) {
                        if (!nodoHover || arrastrando) {
                            rotarEnX(p, rotacionX);
                            rotarEnY(p, rotacionY);
                        }

                        const zReal = p.z * radio;
                        const escala = perspectiva / (perspectiva - zReal);
                        const x2d = centroX + (p.x * radio) * escala;
                        const y2d = centroY + (p.y * radio) * escala;

                        let alfa = (p.z + 1) / 2 * 0.85 + 0.15;
                        let tamanoBase = 3.1;
                        let colorRGB = '99, 123, 144'; // #637b90 bluestone de Decogalería

                        const esDestacado = p.categoria !== null;
                        const esSeleccionado = esDestacado && (p.categoria.id === colorSeleccionadoId);
                        const esHovered = (p === nodoHover);

                        if (esDestacado) {
                            colorRGB = p.categoria.rgb;
                            tamanoBase = 4.9;

                            if (colorSeleccionadoId) {
                                if (esSeleccionado) {
                                    const pulso = Math.sin(tiempoPulso) * 1.4;
                                    tamanoBase = 7.0 + pulso;
                                    alfa = Math.min(1, alfa + 0.25);
                                } else {
                                    alfa *= 0.42;
                                }
                            }

                            if (esHovered) {
                                tamanoBase = Math.max(tamanoBase + 2.4, 8.4);
                                alfa = 1;
                            }
                        } else if (colorSeleccionadoId) {
                            alfa *= 0.5;
                        }

                        const tamano = Math.max(1.2, tamanoBase * escala);
                        p.screenX = x2d;
                        p.screenY = y2d;
                        p.screenRadius = tamano;

                        if ((esSeleccionado || esHovered) && p.z > -0.3) {
                            ctx.beginPath();
                            ctx.arc(x2d, y2d, tamano * (esHovered ? 2.5 : 2.1), 0, Math.PI * 2);
                            ctx.fillStyle = `rgba(${colorRGB}, ${alfa * (esHovered ? 0.34 : 0.24)})`;
                            ctx.fill();

                            if (esHovered) {
                                ctx.beginPath();
                                ctx.arc(x2d, y2d, tamano * 1.45, 0, Math.PI * 2);
                                ctx.strokeStyle = `rgba(${colorRGB}, 0.85)`;
                                ctx.lineWidth = 1.5;
                                ctx.stroke();
                            }
                        }

                        ctx.beginPath();
                        ctx.arc(x2d, y2d, tamano, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(${colorRGB}, ${alfa})`;
                        ctx.fill();
                    }

                    if (!arrastrando && !nodoHover) {
                        rotacionX *= 0.98;
                        rotacionY = rotacionY * 0.98 + 0.00012;
                    }
                }

                requestAnimationFrame(animar);
            }

            // Eventos de ratón limitados al canvas
            canvas.addEventListener('mousedown', (e) => {
                arrastrando = true;
                mouseX = e.clientX;
                mouseY = e.clientY;
                distanciaArrastre = 0;
            });

            window.addEventListener('mousemove', (e) => {
                if (arrastrando) {
                    const deltaX = e.clientX - mouseX;
                    const deltaY = e.clientY - mouseY;
                    distanciaArrastre += Math.hypot(deltaX, deltaY);

                    rotacionY = deltaX * 0.005;
                    rotacionX = -deltaY * 0.005;
                    mouseX = e.clientX;
                    mouseY = e.clientY;

                    nodoTooltip.style.opacity = '0';
                    return;
                }

                if (e.target === canvas && subvistaPrincipal.classList.contains('esfera-subvista-activa')) {
                    const rect = canvasWrapper.getBoundingClientRect();
                    const localX = e.clientX - rect.left;
                    const localY = e.clientY - rect.top;
                    const encontrado = detectarNodoLocal(localX, localY, 8);
                    nodoHover = encontrado;

                    if (encontrado) {
                        canvas.style.cursor = 'pointer';
                        nodoTooltip.textContent = encontrado.categoria.nombre;
                        nodoTooltip.style.left = `${encontrado.screenX}px`;
                        nodoTooltip.style.top = `${encontrado.screenY - encontrado.screenRadius - 10}px`;
                        nodoTooltip.style.opacity = '1';
                    } else {
                        canvas.style.cursor = 'grab';
                        nodoTooltip.style.opacity = '0';
                    }
                } else if (nodoHover) {
                    nodoHover = null;
                    nodoTooltip.style.opacity = '0';
                }
            });

            window.addEventListener('mouseup', (e) => {
                if (!arrastrando) return;
                arrastrando = false;

                if (distanciaArrastre < 6 && e.target === canvas) {
                    const rect = canvasWrapper.getBoundingClientRect();
                    const localX = e.clientX - rect.left;
                    const localY = e.clientY - rect.top;
                    const nodoClicado = detectarNodoLocal(localX, localY, 10);
                    if (nodoClicado && nodoClicado.categoria) {
                        alternarCategoria(nodoClicado.categoria.id, true);
                    }
                }
            });

            // Eventos táctiles sin bloquear el scroll vertical natural de la página
            canvas.addEventListener('touchstart', (e) => {
                if (e.touches.length > 0) {
                    arrastrando = true;
                    mouseX = e.touches[0].clientX;
                    mouseY = e.touches[0].clientY;
                    distanciaArrastre = 0;
                }
            }, { passive: true });

            canvas.addEventListener('touchmove', (e) => {
                if (!arrastrando || e.touches.length === 0) return;
                const deltaX = e.touches[0].clientX - mouseX;
                const deltaY = e.touches[0].clientY - mouseY;
                distanciaArrastre += Math.hypot(deltaX, deltaY);

                // Si el gesto es predominantemente horizontal, evitar scroll lateral accidental
                if (Math.abs(deltaX) > Math.abs(deltaY) && e.cancelable) {
                    e.preventDefault();
                }

                rotacionY = deltaX * 0.005;
                rotacionX = -deltaY * 0.005;
                mouseX = e.touches[0].clientX;
                mouseY = e.touches[0].clientY;
            }, { passive: false });

            canvas.addEventListener('touchend', (e) => {
                if (!arrastrando) return;
                arrastrando = false;

                if (distanciaArrastre < 10 && e.changedTouches && e.changedTouches.length > 0) {
                    const touch = e.changedTouches[0];
                    const rect = canvasWrapper.getBoundingClientRect();
                    const localX = touch.clientX - rect.left;
                    const localY = touch.clientY - rect.top;
                    const nodoTocado = detectarNodoLocal(localX, localY, 16);
                    if (nodoTocado && nodoTocado.categoria) {
                        alternarCategoria(nodoTocado.categoria.id, true);
                    }
                }
            });

            // Iniciar bucle de animación
            animar();
        })();