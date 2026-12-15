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

/* =========================================================================
   2. MOTOR AUTOMÁTICO QUE CONECTA TODAS LAS PÁGINAS (NO TOCAR)
   ========================================================================= */

let cart = JSON.parse(localStorage.getItem('decogaleria_cart')) || [];
let currentModalProduct = null;
let selectedQuizIntent = 'intent-paz';

// Convierte "$1,890 MXN" en el número 1890 para sumar en el carrito
function parsePriceNumber(priceStr) {
    if (typeof priceStr === 'number') return priceStr;
    const clean = String(priceStr).replace(/[^0-9.]/g, '');
    return parseFloat(clean) || 454;
}

// Dibuja las tarjetas en cualquier página donde exista id="product-grid" o id="bestsellers-grid"
function renderProducts(items) {
    const grid = document.getElementById('product-grid') || document.getElementById('bestsellers-grid');
    const noProducts = document.getElementById('no-products') || document.getElementById('empty-state');
    const countLabel = document.getElementById('items-count');

    if (!grid) return;
    grid.innerHTML = '';

    if (countLabel) countLabel.textContent = items.length;

    if (items.length === 0) {
        if (noProducts) noProducts.classList.remove('hidden');
        return;
    } else {
        if (noProducts) noProducts.classList.add('hidden');
    }

    items.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card group cursor-pointer text-center bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl flex flex-col justify-between';
        card.onclick = () => openProductModal(product.id);

        // Solo muestra el precio anterior tachado si tiene un número real
        const hasValidOldPrice = product.oldPrice && /[0-9]/.test(product.oldPrice);
        const oldPriceHtml = hasValidOldPrice 
            ? `<span class="line-through text-gray-400 text-xs">${product.oldPrice}</span>` 
            : '';

        const badgeHtml = product.badge 
            ? `<span class="absolute top-3 right-3 z-10 bg-white/90 text-[#222222] text-[10px] font-bold px-3 py-1 rounded-full shadow-xs">${product.badge}</span>`
            : '';

        card.innerHTML = `
            <div>
                <div class="relative aspect-[4/4] w-full bg-[#f9f6f0] overflow-hidden mb-3">
                    <span class="absolute top-3 left-3 z-10 bg-[#c5b358] text-white text-[10px] uppercase tracking-wider px-3 py-1 font-medium">OFERTA</span>
                    ${badgeHtml}
                    <img src="${product.image}" onerror="this.src='https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop'" alt="${product.title}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105">
                </div>
                <div class="px-4">
                    <span class="text-[10px] uppercase tracking-widest text-[#637b90] font-bold block">${product.artist}</span>
                    <h3 class="font-serif text-base font-bold text-[#222222] mt-0.5 group-hover:text-[#637b90] transition-colors">${product.title}</h3>
                </div>
            </div>
            <div class="p-4 pt-3 mt-2 border-t border-gray-100">
                <div class="text-sm font-bold text-[#222222] flex items-center justify-center gap-2 mb-3">
                    <span>Desde ${product.price}</span>
                    ${oldPriceHtml}
                </div>
                <button class="w-full bg-[#f9f6f0] group-hover:bg-[#222222] text-[#222222] group-hover:text-white font-bold py-2 rounded-xl transition-all text-[11px] uppercase tracking-wider">
                    Seleccionar Opciones
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Detecta qué categoría principal corresponde a la página abierta
function getBasePageProducts() {
    const pageCat = document.body.dataset.pageCategory;
    if (!pageCat || pageCat === 'all') return products;
    if (pageCat === 'mas-vendidos') {
        return products.filter(p => 
            (p.badge && p.badge.toLowerCase().includes('vendido')) || 
            (p.tags && p.tags.toLowerCase().includes('masvendidos'))
        );
    }
    return products.filter(p => p.category.toLowerCase() === pageCat.toLowerCase());
}

// Filtro para index2.html y galería.html
function filterCategory(category) {
    document.querySelectorAll('.filter-btn, .cat-filter-btn').forEach(btn => {
        btn.classList.remove('bg-[#222222]', 'text-white');
        btn.classList.add('bg-gray-100', 'text-[#222222]');
    });
    if (typeof event !== 'undefined' && event && event.target && event.target.classList) {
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

function applyCategoryFilter(category) {
    filterCategory(category);
}

// Filtro para tus páginas de categorías por subcategoría o intención
function filterProducts(tag, labelText) {
    const baseList = getBasePageProducts();
    if (tag === 'all') {
        renderProducts(baseList);
    } else {
        const filtered = baseList.filter(p => 
            (p.tags && p.tags.toLowerCase().includes(tag.toLowerCase())) ||
            (p.category && p.category.toLowerCase() === tag.toLowerCase())
        );
        renderProducts(filtered);
    }
    const label = document.getElementById('active-filter-label');
    if (label && labelText) label.textContent = labelText;
    const catGrid = document.getElementById('catalogo-grid') || document.getElementById('product-grid');
    if (catGrid) catGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Cambiar entre las tiras de imágenes (Pestaña 1, 2 o 3)
function switchCollectionTab(tabName) {
    document.querySelectorAll('.collection-strip').forEach(el => {
        el.classList.add('hidden');
        el.classList.remove('grid');
    });
    const activeStrip = document.getElementById('strip-' + tabName);
    if (activeStrip) {
        activeStrip.classList.remove('hidden');
        activeStrip.classList.add('grid');
    }
    document.querySelectorAll('.col-tab-btn').forEach(btn => {
        btn.classList.remove('bg-[#222222]', 'text-white');
        btn.classList.add('text-[#222222]');
    });
    const activeBtn = document.getElementById('tab-' + tabName);
    if (activeBtn) {
        activeBtn.classList.add('bg-[#222222]', 'text-white');
    }
}

// Buscador por texto en vivo
function searchProductsByText(query) {
    const q = query.toLowerCase().trim();
    const baseList = getBasePageProducts();
    if (!q) {
        renderProducts(baseList);
        return;
    }
    renderProducts(baseList.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.artist.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        (p.tags && p.tags.toLowerCase().includes(q))
    ));
}

// Abrir Modal de Producto
function openProductModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const hasValidOldPrice = product.oldPrice && /[0-9]/.test(product.oldPrice);

    currentModalProduct = {
        id: product.id,
        title: product.title,
        artist: product.artist,
        basePrice: parsePriceNumber(product.price),
        priceText: product.price,
        oldPrice: hasValidOldPrice ? product.oldPrice : "",
        img: product.image,
        desc: product.description,
        badge: product.badge || "OFERTA"
    };

    const artModal = document.getElementById('art-modal');
    if (artModal) {
        document.getElementById('modal-art-img').src = currentModalProduct.img;
        document.getElementById('modal-art-title').textContent = currentModalProduct.title;
        document.getElementById('modal-art-desc').textContent = currentModalProduct.desc;
        const oldPriceEl = document.getElementById('modal-art-oldprice');
        if (oldPriceEl) oldPriceEl.textContent = currentModalProduct.oldPrice;
        const sizeEl = document.getElementById('modal-size');
        if (sizeEl) sizeEl.value = "0";
        updateModalPriceBySize();
        artModal.classList.remove('hidden');
        artModal.classList.add('flex');
        return;
    }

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

function updateModalPriceBySize() {
    if (!currentModalProduct) return;
    const sizeSelect = document.getElementById('modal-size');
    const extra = sizeSelect ? parseFloat(sizeSelect.value) : 0;
    const priceEl = document.getElementById('modal-art-price');
    if (priceEl) {
        priceEl.textContent = '$ ' + (currentModalProduct.basePrice + extra).toFixed(2) + ' MXN';
    }
}

function closeArtModal() {
    const m = document.getElementById('art-modal');
    if (m) m.classList.replace('flex', 'hidden');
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

// Agregar al carrito
function addCurrentModalToCart() {
    if (!currentModalProduct) return;
    const sizeSelect = document.getElementById('modal-size');
    const sizeLabel = sizeSelect ? sizeSelect.options[sizeSelect.selectedIndex].dataset.label : '40x50cm';
    const extra = sizeSelect ? parseFloat(sizeSelect.value) : 0;
    const frameSelect = document.getElementById('modal-frame');
    const frameColor = frameSelect ? frameSelect.value : 'Estándar';

    cart.push({
        title: currentModalProduct.title,
        size: sizeLabel,
        frame: frameColor,
        price: currentModalProduct.basePrice + extra,
        img: currentModalProduct.img,
        qty: 1
    });

    localStorage.setItem('decogaleria_cart', JSON.stringify(cart));
    renderCart();
    closeArtModal();
    openCartDrawer();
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
    if (document.getElementById('cart-drawer-overlay')) {
        openCartDrawer();
    } else {
        showToast('Pieza agregada a tu carrito');
    }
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
                <img src="${item.img}" onerror="this.src='https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=200&h=200&fit=crop'" class="w-20 h-20 object-cover bg-gray-100">
                <div class="flex-1 pr-6">
                    <button onclick="removeItem(${idx})" class="absolute top-4 right-0 text-gray-400 hover:text-black text-xs"><i class="fa-solid fa-xmark"></i></button>
                    <h4 class="text-sm font-medium text-[#637b90]">${item.title}</h4>
                    <p class="text-[11px] text-gray-600 mt-1">Tamaño: ${item.size}</p>
                    <p class="text-[11px] text-gray-600">Opción: ${item.frame}</p>
                    <p class="text-xs font-bold text-[#222222] mt-2">$ ${(item.price * item.qty).toFixed(2)}</p>
                    <div class="inline-flex items-center border border-gray-200 mt-2 px-2 py-1 gap-4 text-xs">
                        <button onclick="changeItemQty(${idx}, -1)">−</button>
                        <span>${item.qty}</span>
                        <button onclick="changeItemQty(${idx}, 1)">+</button>
                    </div>
                </div>
            </div>`;
    });
    if (subtotalEl) subtotalEl.textContent = '$ ' + subtotal.toFixed(2);
}

// Funciones del Cuestionario
function openQuizModal() {
    document.getElementById('quiz-step-1').classList.remove('hidden');
    document.getElementById('quiz-step-2').classList.add('hidden');
    document.getElementById('quiz-step-3').classList.add('hidden');
    document.getElementById('quiz-modal').classList.replace('hidden', 'flex');
}

function closeQuizModal() {
    document.getElementById('quiz-modal').classList.replace('flex', 'hidden');
}

function nextQuizStep(currentStep, intent) {
    if (intent) selectedQuizIntent = intent;
    document.getElementById('quiz-step-' + currentStep).classList.add('hidden');
    document.getElementById('quiz-step-' + (currentStep + 1)).classList.remove('hidden');
}

function finishQuiz() {
    closeQuizModal();
    filterProducts(selectedQuizIntent, 'Recomendación personalizada según tu Test de Estilo');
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

// Carrusel del Inicio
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
    renderProducts(getBasePageProducts());
    renderCart();
    if (document.querySelectorAll('.hero-slide').length > 0) {
        setInterval(nextSlide, 6500);
    }
});