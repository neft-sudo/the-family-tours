/*
==================================================
THE FAMILY TOURS
CONFIGURACIÓN GENERAL
BASE DE DATOS
==================================================
*/

const SITE_CONFIG = {

    /*
    ==============================================
    INFORMACIÓN GENERAL Y LOGO
    ==============================================
    */
    company:{
        name:"The Family Tours",
        country:"República Dominicana",
        whatsapp:"18099076826",
        email:"info@thefamilytours.com",
        address:"República Dominicana",
        logo: "assets/img/logo.png",
        logoWidth: "180px", 
        description:
        "Creamos aventuras familiares inolvidables combinando naturaleza, seguridad y experiencias auténticas en República Dominicana."
    },

    /*
    ==============================================
    TEXTOS PRINCIPALES (HERO)
    ==============================================
    */
    hero:{
        badge:"Turismo Familiar en República Dominicana",
        title:
        "AVENTURAS INOLVIDABLES EN FAMILIA. SEGUROS, JUNTOS, EN RD.",
        subtitle:
        "Descubre destinos únicos, naturaleza, playas y aventuras diseñadas para crear recuerdos que permanecerán para siempre.",
        primaryButton:
        "Reservar por WhatsApp",
        secondaryButton:
        "Contáctanos"
    },

    /*
    ==============================================
    SERVICIOS (EXPERIENCIAS)
    - iconScale: Permite ajustar el Zoom de cada ícono de forma individual.
    - Ejemplo: 1.0 (normal), 1.3 (30% más grande), 1.5 (50% más grande)
    ==============================================
    */
    services:[
        {
            title:"Buggies",
            icon:"buggies.png",
            iconScale: 1.3, // Zoom individual para Buggies
            description:"Recorre senderos naturales llenos de adrenalina conduciendo vehículos todo terreno."
        },
        {
            title:"Ecoturismo",
            icon:"ecoturismo.png",
            iconScale: 1.4, // Zoom individual para Ecoturismo
            description:"Conecta con la naturaleza mediante experiencias responsables y auténticas."
        },
        {
            title:"Senderismo",
            icon:"senderismo.png",
            iconScale: 1.3, // Zoom individual para Senderismo
            description:"Explora montañas, ríos y paisajes escondidos junto a guías expertos."
        },
        {
            title:"Playa",
            icon:"playa.png",
            iconScale: 1.4, // Zoom individual para Playa
            description:"Relájate en las mejores playas dominicanas con experiencias familiares."
        },
        {
            title:"Personalizados",
            icon:"personalizados.png",
            iconScale: 1.3, // Zoom individual para Personalizados
            description:"Creamos viajes adaptados a tus gustos, necesidades y grupo familiar."
        }
    ],

    /*
    ==============================================
    BENEFICIOS (VENTAJAS)
    ==============================================
    */
    benefits:[
        {
            title:"Experiencias auténticas",
            icon:"authentic.png",
            iconScale: 1.3,
            description:"Momentos reales conectando con la cultura y naturaleza local."
        },
        {
            title:"Guías locales",
            icon:"guide.png",
            iconScale: 1.3,
            description:"Personas expertas que conocen cada rincón del destino."
        },
        {
            title:"Grupos pequeños",
            icon:"groups.png",
            iconScale: 1.3,
            description:"Atención personalizada y experiencias más cómodas."
        },
        {
            title:"Seguridad",
            icon:"security.png",
            iconScale: 1.3,
            description:"Protocolos diseñados para disfrutar con tranquilidad."
        },
        {
            title:"Turismo responsable",
            icon:"eco.png",
            iconScale: 1.3,
            description:"Cuidamos los destinos que hacen posible nuestras aventuras."
        }
    ],

    /*
    ==============================================
    DESTINOS
    ==============================================
    */
    destinations:[
        {
            id:1,
            name:"Playa Macao",
            image:"destino-1.jpg",
            price:75,
            difficulty:"Fácil",
            duration:"6 horas",
            bring:"Protector solar, ropa cómoda, cámara y agua.",
            description:"Una experiencia familiar combinando playa, cultura y aventura."
        },
        {
            id:2,
            name:"Montaña Redonda",
            image:"destino-2.jpg",
            price:90,
            difficulty:"Media",
            duration:"8 horas",
            bring:"Zapatos cómodos, gorra y mochila pequeña.",
            description:"Paisajes impresionantes y una vista única de la naturaleza dominicana."
        },
        {
            id:3,
            name:"Salto El Limón",
            image:"destino-3.jpg",
            price:85,
            difficulty:"Media",
            duration:"7 horas",
            bring:"Traje de baño, repelente y ropa ligera.",
            description:"Una aventura natural hacia una de las cascadas más famosas del país."
        },
        {
            id:4,
            name:"Los Haitises",
            image:"destino-4.jpg",
            price:95,
            difficulty:"Fácil",
            duration:"1 día",
            bring:"Cámara, agua y ropa fresca.",
            description:"Explora manglares, cuevas y paisajes protegidos."
        },
        {
            id:5,
            name:"Isla Saona",
            image:"destino-5.jpg",
            price:120,
            difficulty:"Fácil",
            duration:"1 día",
            bring:"Traje de baño, lentes y protector solar.",
            description:"Un paraíso tropical perfecto para compartir en familia."
        },
        {
            id:6,
            name:"27 Charcos",
            image:"destino-6.jpg",
            price:100,
            difficulty:"Alta",
            duration:"8 horas",
            bring:"Zapatos acuáticos y ropa deportiva.",
            description:"Saltos, agua cristalina y aventura extrema."
        },
        {
            id:7,
            name:"Bahía de las Águilas",
            image:"destino-7.jpg",
            price:150,
            difficulty:"Media",
            duration:"2 días",
            bring:"Equipaje ligero y cámara.",
            description:"Una de las playas más impresionantes del Caribe."
        },
        {
            id:8,
            name:"Pico Duarte",
            image:"destino-8.jpg",
            price:180,
            difficulty:"Alta",
            duration:"3 días",
            bring:"Equipo de montaña y ropa térmica.",
            description:"El reto natural más grande de República Dominicana."
        },
        {
            id:9,
            name:"Cueva Fun Fun",
            image:"destino-9.jpg",
            price:110,
            difficulty:"Media",
            duration:"9 horas",
            bring:"Ropa cómoda y zapatos cerrados.",
            description:"Exploración subterránea llena de emoción."
        },
        {
            id:10,
            name:"Aventura Rural",
            image:"destino-10.jpg",
            price:80,
            difficulty:"Fácil",
            duration:"5 horas",
            bring:"Protector solar y cámara.",
            description:"Conoce la vida rural dominicana y sus tradiciones."
        }
    ],

    /*
    ==============================================
    FECHAS Y TIPOS DE RESERVA
    ==============================================
    */
    dates:[
        "Próximo fin de semana",
        "Dentro de 15 días",
        "Próximo mes",
        "Servicio para grupo privado"
    ]
};
