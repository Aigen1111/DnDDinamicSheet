// ========================================
// D&D 5e Dynamic Sheet - Application State
// ========================================

let character = {
    stats: { 
        fuerza: 10, 
        destreza: 10, 
        constitucion: 10, 
        inteligencia: 10, 
        sabiduria: 10, 
        carisma: 10 
    },
    proficiencies: [], // array of skill names
    spells: [], // array of spell objects
    inventory: [], // array of items
    attacks: [] // array of attack objects
};

let statsChart = null;
