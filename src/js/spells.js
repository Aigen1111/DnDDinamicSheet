// ========================================
// D&D 5e Dynamic Sheet - Spells System
// ========================================

function updateSpellStats() {
    const ability = document.getElementById('spellAbility').value;
    const mod = getModifier(character.stats[ability]);
    const pb = getProficiencyBonus();
    
    document.getElementById('spellDC').innerText = 8 + mod + pb;
    document.getElementById('spellAttackBonus').innerText = formatMod(mod + pb);
}

function renderSpells() {
    const container = document.getElementById('spellContainer');
    container.innerHTML = '';
    
    // Group spells by level
    const grouped = {};
    for(let i=0; i<=9; i++) grouped[i] = [];
    
    character.spells.forEach(s => {
        if(grouped[s.level]) grouped[s.level].push(s);
        else grouped[s.level] = [s];
    });

    // Create Columns
    for(let i=0; i<=9; i++) {
        if(grouped[i].length === 0 && i > 0) continue;
        if(grouped[i].length === 0 && i === 0 && character.spells.length > 0) continue;

        const spellsHtml = grouped[i].map(spell => `
            <div class="flex justify-between items-center text-sm p-1 border-b border-dashed border-gray-300">
                <span>${spell.name}</span>
                <button onclick="removeSpell('${spell.name}')" class="text-red-400 hover:text-red-600 ml-2"><i class="fas fa-trash-alt text-xs"></i></button>
            </div>
        `).join('');

        const levelTitle = i === 0 ? "Trucos (Nivel 0)" : `Nivel ${i}`;
        const card = document.createElement('div');
        card.className = "bg-white p-3 rounded shadow-sm border border-gray-200 h-fit";
        card.innerHTML = `
            <h4 class="font-bold text-purple-800 border-b border-purple-100 pb-1 mb-2">${levelTitle}</h4>
            <div class="space-y-1">
                ${spellsHtml || '<span class="text-xs text-gray-400 italic">Vacío...</span>'}
            </div>
        `;
        container.appendChild(card);
    }
}

function openSpellModal() {
    document.getElementById('modalSpell').classList.remove('hidden');
    filterSpells();
}

function filterSpells() {
    const term = document.getElementById('spellSearch').value.toLowerCase();
    const lvl = document.getElementById('spellFilterLevel').value;
    const list = document.getElementById('spellSearchList');
    list.innerHTML = '';

    const filtered = SPELL_DB.filter(s => {
        const matchesName = s.name.toLowerCase().includes(term);
        const matchesLevel = lvl === 'all' || s.level == lvl;
        return matchesName && matchesLevel;
    });

    filtered.forEach(s => {
        const div = document.createElement('div');
        div.className = "flex justify-between items-center bg-white p-3 rounded shadow-sm border hover:border-purple-300 transition";
        div.innerHTML = `
            <div>
                <div class="font-bold text-gray-800">${s.name} <span class="text-xs text-gray-500 font-normal ml-2">[Nivel ${s.level}]</span></div>
                <div class="text-xs text-gray-600">${s.desc}</div>
            </div>
            <button onclick="addSpell('${s.name}')" class="bg-purple-100 text-purple-700 hover:bg-purple-200 px-3 py-1 rounded text-sm font-bold">
                Añadir
            </button>
        `;
        list.appendChild(div);
    });
}

function addSpell(name) {
    const spell = SPELL_DB.find(s => s.name === name);
    if(!character.spells.find(s => s.name === name)) {
        character.spells.push(spell);
        renderSpells();
        const btn = event.target;
        btn.innerText = "¡Añadido!";
        btn.classList.replace('bg-purple-100', 'bg-green-100');
        btn.classList.replace('text-purple-700', 'text-green-700');
    }
}

function removeSpell(name) {
    character.spells = character.spells.filter(s => s.name !== name);
    renderSpells();
}
