/* =========================================================
   PROYECTOS DEL PORTFOLIO
   Para agregar uno nuevo: copiá un bloque, cambiá los datos
   y poné las capturas en img/proyectos/<carpeta>/01.webp, 02.webp...
   La galería de index.html y la página project.html se arman solas.
   ========================================================= */
const GITHUB = "https://github.com/matiasalbanogonzalez-cell/";

const proyectos = [
    {
        id: "overclock",
        titulo: "Overclock · Tienda gamer",
        categoria: "Full Stack · Next.js + Mercado Pago",
        descripcion: "Tienda online de periféricos y equipos para streaming. Tiene catálogo con categorías y buscador, carrito, checkout con Mercado Pago (Checkout Pro) y aviso por mail de cada compra. Incluye un panel de administración con resumen de ventas, gestión de pedidos y alta de productos con fotos.",
        tecnologias: ["Next.js 16", "TypeScript", "Tailwind CSS", "Drizzle ORM", "PostgreSQL", "Mercado Pago", "Zustand"],
        repo: GITHUB + "overclock-store",
        demo: "",
        pantallas: [
            { titulo: "Inicio", texto: "Portada de la tienda con categorías, destacados y los beneficios de compra." },
            { titulo: "Producto", texto: "Precio con descuento, cuotas con Mercado Pago, stock y especificaciones técnicas." },
            { titulo: "Carrito", texto: "Cantidades editables, envío gratis según el monto y total actualizado al instante." },
            { titulo: "Pago", texto: "Checkout con Mercado Pago; en modo demo se puede aprobar o rechazar el pago para probar cada caso." },
            { titulo: "Compra confirmada", texto: "Detalle del pedido y datos de envío; el cliente recibe un mail con el resumen." },
            { titulo: "Panel: resumen", texto: "Ventas de los últimos 30 días, ticket promedio, gráfico de ventas por día y alertas de stock bajo." },
            { titulo: "Panel: pedidos", texto: "Todos los pedidos con buscador y filtro por estado: pagado, enviado, entregado, rechazado…" },
            { titulo: "Panel: productos", texto: "ABM de productos con precio, stock, categoría, fotos y estado de publicación." },
            { titulo: "Versión celular", texto: "Diseño responsive pensado para comprar desde el teléfono." }
        ]
    },
    {
        id: "cochera",
        titulo: "Cochera Cubierta · Hotel Eleton",
        categoria: "Full Stack · Next.js + Supabase",
        descripcion: "Sistema interno para manejar la cochera cubierta de un hotel, hecho a partir de la planilla en papel que usaba la guardia. Muestra el plano con cada lugar libre, ocupado, bloqueado o reservado para suites; registra ingresos, pagos y salidas; ubica autos en los pasillos en temporada alta y guarda un registro de cambios que nadie puede editar. Cada área (recepción, reservas, seguridad, valet) tiene sus propios permisos.",
        tecnologias: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "Zod", "Vitest"],
        repo: GITHUB + "cochera_eleton",
        demo: "",
        pantallas: [
            { titulo: "Plano de la cochera", texto: "Cada lugar con patente, habitación y fecha de salida; colores por estado y contadores del día arriba." },
            { titulo: "Ficha del auto", texto: "Datos del huésped y del vehículo, noches, total, pagos por medio y saldo pendiente, más notas y fotos." },
            { titulo: "Reservas", texto: "Listado con buscador y filtros (en cochera, próximas, con saldo, finalizadas) y descarga a Excel." },
            { titulo: "Registro de cambios", texto: "Quién hizo qué y cuándo, filtrable por área. Lo escribe la base con triggers y no se puede modificar." },
            { titulo: "Configuración", texto: "Tarifa por noche, cocheras de suites, hora de salida y el plano editable igual que la planilla de guardia." },
            { titulo: "Versión celular", texto: "Pensada para usarla desde el teléfono en la cochera; los autos de pasillo se arrastran con el dedo." }
        ]
    },
    {
        id: "elit",
        titulo: "Elit Peluquería",
        categoria: "Full Stack · React + Supabase",
        descripcion: "Sitio y sistema de turnos para una peluquería. La landing muestra servicios, equipo y la propuesta del salón, y tiene una reserva online en pasos: servicio, profesional, fecha, horario disponible y datos del cliente. Los horarios libres se calculan según la duración del servicio, la agenda de cada profesional y los turnos ya tomados. El salón tiene un panel para confirmar turnos, cargar servicios y profesionales y bloquear días.",
        tecnologias: ["React 19", "Vite", "Tailwind CSS", "Supabase", "PostgreSQL", "React Hook Form", "Zod"],
        repo: "",
        demo: "",
        pantallas: [
            { titulo: "Inicio", texto: "Portada del salón con llamado a reservar turno." },
            { titulo: "Servicios", texto: "Servicios con precio y duración, filtrables por categoría; se cargan desde la base." },
            { titulo: "La experiencia", texto: "Sección institucional del salón." },
            { titulo: "Reserva: servicio", texto: "Primer paso del asistente de reserva, con precio y duración de cada servicio." },
            { titulo: "Reserva: horario", texto: "Solo aparecen los horarios libres: se descuentan los turnos tomados y los días bloqueados." },
            { titulo: "Reserva: resumen", texto: "Revisión del turno antes de confirmarlo; después se avisa por WhatsApp." },
            { titulo: "Panel: turnos", texto: "Turnos del salón con filtro por fecha y estado, y contadores de pendientes y confirmados." },
            { titulo: "Panel: horarios", texto: "Semana laboral de cada profesional y bloqueo de días por feriados o vacaciones." },
            { titulo: "Panel: contenido", texto: "Alta y edición de servicios y profesionales, con subida de imágenes." },
            { titulo: "Versión celular", texto: "Diseño mobile first con botón fijo para reservar." }
        ]
    },
    {
        id: "eleton",
        titulo: "Eleton Digital Guest",
        categoria: "Full Stack · React + Node",
        descripcion: "Aplicación para los huéspedes de un hotel resort. Desde el celular pueden ver la agenda de recreación, inscribirse a actividades y reservar turnos de spa, mesas en el restó y funciones de teatro. El personal tiene paneles propios para gestionar actividades, cupos, reservas y avisos.",
        tecnologias: ["React 19", "Tailwind CSS", "Node.js", "Express", "Prisma", "PostgreSQL", "JWT"],
        repo: GITHUB + "eleton-digital-guest",
        demo: "",
        pantallas: [
            { titulo: "Inicio", texto: "Portada del resort con acceso a todos los servicios y lo destacado del día." },
            { titulo: "Agenda de recreación", texto: "Actividades por día, horario y edad (kids, teens, adultos), cada una con su botón de reserva." },
            { titulo: "Spa", texto: "Servicios del spa e ingreso a la reserva del circuito hídrico." },
            { titulo: "Reserva de spa", texto: "Reserva paso a paso: cantidad de adultos y niños, día y turno disponible." },
            { titulo: "Reserva en el restó", texto: "Elección del servicio (desayuno, almuerzo, merienda o cena) para reservar mesa." },
            { titulo: "Teatro", texto: "Próximas funciones con fecha, horario y lugares disponibles." },
            { titulo: "Acceso del personal", texto: "Login con JWT; cada rol (recreador, spa, restó, teatro, admin) ve su propio panel." },
            { titulo: "Panel del recreador", texto: "Gestión de actividades: cupos, inscriptos, lista de participantes y cancelación." },
            { titulo: "Dashboard de administración", texto: "Resumen del día por área: reservas, inscriptos y avisos activos, con filtro por fecha." },
            { titulo: "Avisos", texto: "Publicación de avisos que los huéspedes ven en la parte superior de la app." }
        ]
    },
    {
        id: "lune-nails",
        titulo: "Lune Nails",
        categoria: "Frontend · Landing page",
        descripcion: "Landing premium para un estudio de uñas, con animaciones, servicios con precios, galería de diseños filtrable por técnica, carrusel de reseñas, formulario de reserva que confirma por WhatsApp y sección de contacto. Tiene empezada una API con Node.js, Express y MongoDB para guardar las reservas.",
        tecnologias: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
        repo: "",
        demo: "",
        pantallas: [
            { titulo: "Inicio", texto: "Hero animado con fondo de estrellas, llamado a reservar y redes flotantes." },
            { titulo: "Servicios", texto: "Tarjetas de servicios con precio desde y el más pedido destacado." },
            { titulo: "Galería", texto: "Diseños filtrables por técnica: gel, nail art, francesitas, soft gel y kapping." },
            { titulo: "Reseñas", texto: "Carrusel de opiniones de clientas." },
            { titulo: "Reservar turno", texto: "Formulario con servicio, fecha, horario y notas, que se confirma por WhatsApp." },
            { titulo: "Contacto", texto: "Dirección, horarios, WhatsApp e Instagram, con acceso al mapa." },
            { titulo: "Versión celular", texto: "Diseño responsive con menú adaptado al teléfono." }
        ]
    },
    {
        id: "dino-salto",
        titulo: "Dino Salto",
        categoria: "Android · Kotlin",
        descripcion: "Juego para Android que hice para mi hija, inspirado en el dinosaurio de Chrome. Una dina con moño corre por el desierto: salta cactus, vuela con doble salto, baja en picada, junta estrellas para ganar vidas y esquiva pterodáctilos. Todo está dibujado con código, sin imágenes, y se adapta a cualquier pantalla.",
        tecnologias: ["Kotlin", "Android SDK", "SurfaceView", "Canvas", "SoundPool"],
        repo: GITHUB + "JuegoDino",
        demo: "",
        pantallas: [
            { titulo: "Inicio", texto: "Pantalla de inicio con las instrucciones: tocar para saltar, otra vez para volar y otra para bajar en picada." },
            { titulo: "Estrellas", texto: "Cada estrella suma puntos; con 10 se gana una vida extra." },
            { titulo: "Doble salto", texto: "Aleteo en el aire para esquivar a los pterodáctilos, que aparecen a medida que sube el puntaje." },
            { titulo: "Festejo", texto: "Cada 100 puntos hay confeti y un mensaje de aliento; el récord queda guardado en el celular." }
        ]
    },
    {
        id: "academia-react",
        titulo: "Academia React",
        categoria: "Frontend · React",
        descripcion: "Plataforma de cursos hecha con React y Vite. Permite ver el catálogo, buscar y filtrar cursos, inscribirse y revisar las inscripciones con el total a pagar. El estado global se maneja con Zustand y la navegación con React Router.",
        tecnologias: ["React", "Vite", "Zustand", "React Router", "React Bootstrap"],
        repo: GITHUB + "academiareact",
        demo: "",
        pantallas: [
            { titulo: "Inicio", texto: "Landing de la academia con propuesta de valor y llamado a la acción." },
            { titulo: "Catálogo de cursos", texto: "Cursos con buscador, filtro por categoría, cupos disponibles y precio." },
            { titulo: "Inscripción", texto: "Al inscribirse, el botón cambia a «Quitar» y el contador del menú se actualiza al instante." },
            { titulo: "Mis inscripciones", texto: "Resumen del pedido con el total y la opción de confirmar o vaciar la inscripción." }
        ]
    },
    {
        id: "techvision",
        titulo: "TechVision",
        categoria: "Frontend · Landing page",
        descripcion: "Landing page para una agencia de soluciones digitales, con estilo glassmorphism, fondos animados, tarjetas flotantes y menú responsive.",
        tecnologias: ["HTML", "CSS", "JavaScript"],
        repo: GITHUB + "TechVision",
        demo: "",
        pantallas: [
            { titulo: "Hero", texto: "Encabezado con llamado a la acción y tarjetas flotantes animadas." },
            { titulo: "Servicios", texto: "Tarjetas de servicios con efecto de vidrio esmerilado." },
            { titulo: "Contacto", texto: "Formulario de contacto con campos validados." },
            { titulo: "Versión celular", texto: "Diseño responsive con menú hamburguesa." }
        ]
    },
    {
        id: "finanzas",
        titulo: "Control de Gastos Pro",
        categoria: "JavaScript · Firebase",
        descripcion: "App de finanzas personales para registrar ingresos y gastos. Calcula el saldo al instante, guarda los datos en tiempo real en Firebase Firestore y está publicada en Firebase Hosting.",
        tecnologias: ["JavaScript", "Firebase Firestore", "Firebase Hosting", "CSS"],
        repo: GITHUB + "Finanzas-Personales",
        demo: "https://finanzas-personales-42337.web.app",
        pantallas: [
            { titulo: "Cargar movimiento", texto: "Descripción y monto con formato de miles automático en pesos argentinos." },
            { titulo: "Saldo e historial", texto: "Saldo, total de ingresos y de gastos, y el historial sincronizado en tiempo real." },
            { titulo: "Versión celular", texto: "Pensada para cargar gastos rápido desde el teléfono." }
        ]
    }
];

/* Ruta de la captura N (empieza en 1) de un proyecto */
function rutaPantalla(proyecto, n) {
    return `img/proyectos/${proyecto.id}/${String(n).padStart(2, "0")}.webp`;
}
