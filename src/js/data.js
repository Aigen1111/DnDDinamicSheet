// ========================================
// D&D 5e Dynamic Sheet - Data Database
// ========================================

const RACES = [
    "Humano", "Elfo", "Elfo Alto", "Elfo de los Bosques", "Elfo Oscuro (Drow)",
    "Enano", "Enano de las Colinas", "Enano de las Montañas",
    "Mediano", "Mediano Piesligeros", "Mediano Robusto",
    "Dracónido", "Gnomo", "Gnomo de las Rocas", "Gnomo de los Bosques",
    "Semielfo", "Semiorco", "Tiefling"
];

const CLASSES = [
    "Bárbaro", "Bardo", "Clérigo", "Druida", "Guerrero", "Monje", 
    "Paladín", "Explorador", "Pícaro", "Hechicero", "Brujo", "Mago"
];

const ATTRIBUTES = [
    { id: 'fuerza', label: 'Fuerza', short: 'FUE' },
    { id: 'destreza', label: 'Destreza', short: 'DES' },
    { id: 'constitucion', label: 'Constitución', short: 'CON' },
    { id: 'inteligencia', label: 'Inteligencia', short: 'INT' },
    { id: 'sabiduria', label: 'Sabiduría', short: 'SAB' },
    { id: 'carisma', label: 'Carisma', short: 'CAR' }
];

const SKILLS = [
    { name: 'Acrobacias', attr: 'destreza' },
    { name: 'Trato con Animales', attr: 'sabiduria' },
    { name: 'Arcano', attr: 'inteligencia' },
    { name: 'Atletismo', attr: 'fuerza' },
    { name: 'Engaño', attr: 'carisma' },
    { name: 'Historia', attr: 'inteligencia' },
    { name: 'Perspicacia', attr: 'sabiduria' },
    { name: 'Intimidación', attr: 'carisma' },
    { name: 'Investigación', attr: 'inteligencia' },
    { name: 'Medicina', attr: 'sabiduria' },
    { name: 'Naturaleza', attr: 'inteligencia' },
    { name: 'Percepción', attr: 'sabiduria' },
    { name: 'Interpretación', attr: 'carisma' },
    { name: 'Persuasión', attr: 'carisma' },
    { name: 'Religión', attr: 'inteligencia' },
    { name: 'Juego de Manos', attr: 'destreza' },
    { name: 'Sigilo', attr: 'destreza' },
    { name: 'Supervivencia', attr: 'sabiduria' }
];

// Sample Spell Database (Condensed SRD)
const SPELL_DB = [
    // Trucos
    { name: "Luces Danzantes", level: 0, desc: "Crea luces tenues." },
    { name: "Luz", level: 0, desc: "Un objeto brilla como una antorcha." },
    { name: "Mano de Mago", level: 0, desc: "Mano espectral manipula objetos." },
    { name: "Prestidigitación", level: 0, desc: "Trucos menores mágicos." },
    { name: "Rayo de Escarcha", level: 0, desc: "1d8 daño frío y reduce velocidad." },
    { name: "Descarga de Fuego", level: 0, desc: "1d10 daño fuego." },
    { name: "Agarre Electrizante", level: 0, desc: "1d8 daño relámpago, toque." },
    { name: "Burla Dañina", level: 0, desc: "1d4 psíquico y desventaja." },
    { name: "Estabilizar", level: 0, desc: "Estabiliza criatura moribunda." },
    { name: "Guía", level: 0, desc: "+1d4 a una prueba de habilidad." },
    { name: "Eldritch Blast", level: 0, desc: "1d10 fuerza." },
    
    // Nivel 1
    { name: "Curar Heridas", level: 1, desc: "Cura 1d8 + mod." },
    { name: "Palabra de Curación", level: 1, desc: "Cura 1d4 + mod (Acción bonus)." },
    { name: "Detectar Magia", level: 1, desc: "Siente presencia mágica." },
    { name: "Escudo", level: 1, desc: "+5 CA como reacción." },
    { name: "Identificar", level: 1, desc: "Conoce propiedades de objeto mágico." },
    { name: "Manos Ardientes", level: 1, desc: "Cono fuego 3d6." },
    { name: "Misil Mágico", level: 1, desc: "3 dardos de 1d4+1 infalibles." },
    { name: "Armadura de Mago", level: 1, desc: "CA base 13 + Des." },
    { name: "Sueño", level: 1, desc: "Duerme criaturas por 5d8 HP." },
    
    // Nivel 2
    { name: "Invisibilidad", level: 2, desc: "Criatura invisible 1 hora." },
    { name: "Paso Brumoso", level: 2, desc: "Teletransporte 30 pies." },
    { name: "Sugestión", level: 2, desc: "Influencia acciones." },
    { name: "Restauración Menor", level: 2, desc: "Cura condiciones." },
    
    // Nivel 3
    { name: "Bola de Fuego", level: 3, desc: "8d6 fuego en radio 20 pies." },
    { name: "Contrahechizo", level: 3, desc: "Interrumpe conjuro." },
    { name: "Volar", level: 3, desc: "Velocidad vuelo 60 pies." },
    { name: "Revivificar", level: 3, desc: "Revive muerto reciente." }
];
