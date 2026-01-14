// ========================================
// D&D 5e Dynamic Sheet - UI Functions
// ========================================

// === INITIALIZATION ===
window.onload = function() {
    initDropdowns();
    renderAttributes();
    renderSkills();
    renderInventory();
    renderSpells();
    initChart();
    updateDerivedStats();
    
    // Add default attack row
    if(document.getElementById('attacksList').children.length === 0) addAttackRow();
};

function initDropdowns() {
    const classSelect = document.getElementById('charClass');
    CLASSES.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c; opt.text = c;
        classSelect.add(opt);
    });

    const raceSelect = document.getElementById('charRace');
    RACES.forEach(r => {
        const opt = document.createElement('option');
        opt.value = r; opt.text = r;
        raceSelect.add(opt);
    });
}

// === NAVIGATION ===
function switchTab(tabId) {
    // Hide all views
    document.querySelectorAll('.tab-content').forEach(el => el.classList.add('hidden'));
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('block'));
    
    // Reset buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('bg-white', 'text-red-900', 'font-bold', 'border-b-0');
        btn.classList.add('bg-[#f5e6d3]', 'text-gray-600');
    });

    // Show selected view
    document.getElementById('view-' + tabId).classList.remove('hidden');
    document.getElementById('view-' + tabId).classList.add('block');
    
    // Highlight button
    const btn = document.getElementById('tab-' + tabId);
    btn.classList.remove('bg-[#f5e6d3]', 'text-gray-600');
    btn.classList.add('bg-white', 'text-red-900', 'font-bold', 'border-b-0');

    // Resize chart if showing stats
    if(tabId === 'stats' && statsChart) {
        statsChart.resize();
    }
}

// === ATTRIBUTES RENDERING ===
function renderAttributes() {
    const container = document.getElementById('attributesContainer');
    container.innerHTML = '';
    
    ATTRIBUTES.forEach(attr => {
        const val = character.stats[attr.id];
        const mod = getModifier(val);
        
        const div = document.createElement('div');
        div.className = "flex items-center justify-between bg-white p-2 rounded shadow-sm border border-gray-200";
        div.innerHTML = `
            <div class="flex items-center gap-3 w-full">
                <div class="bg-red-800 text-white font-bold w-12 h-12 flex items-center justify-center rounded text-lg">
                    ${formatMod(mod)}
                </div>
                <div class="flex-1">
                    <span class="block text-xs uppercase font-bold text-gray-500">${attr.label}</span>
                    <input type="number" id="attr-${attr.id}" value="${val}" 
                        class="font-bold text-lg w-full bg-transparent border-none focus:outline-none"
                        onchange="updateStat('${attr.id}', this.value)">
                </div>
            </div>
        `;
        container.appendChild(div);
    });
    updateChart();
}

function updateStat(id, value) {
    character.stats[id] = parseInt(value);
    renderAttributes();
    renderSkills();
    updateDerivedStats();
}

// === SKILLS RENDERING ===
function renderSkills() {
    const list = document.getElementById('skillsList');
    list.innerHTML = '';
    const pb = getProficiencyBonus();

    SKILLS.forEach(skill => {
        const attrVal = character.stats[skill.attr];
        const mod = getModifier(attrVal);
        const isProf = character.proficiencies.includes(skill.name);
        const total = isProf ? mod + pb : mod;

        const div = document.createElement('div');
        div.className = "flex items-center gap-2 p-1 hover:bg-gray-50 rounded";
        div.innerHTML = `
            <input type="checkbox" ${isProf ? 'checked' : ''} 
                class="w-4 h-4 text-red-600 rounded focus:ring-red-500 cursor-pointer"
                onchange="toggleProficiency('${skill.name}')">
            <span class="font-bold w-8 text-right text-sm ${isProf ? 'text-red-700' : 'text-gray-500'}">${formatMod(total)}</span>
            <span class="flex-1 text-sm text-gray-800">${skill.name} <span class="text-xs text-gray-400">(${ATTRIBUTES.find(a=>a.id===skill.attr).short})</span></span>
        `;
        list.appendChild(div);
    });
}

function toggleProficiency(skillName) {
    if (character.proficiencies.includes(skillName)) {
        character.proficiencies = character.proficiencies.filter(p => p !== skillName);
    } else {
        character.proficiencies.push(skillName);
    }
    renderSkills();
}

// === DERIVED STATS ===
function updateDerivedStats() {
    const pb = getProficiencyBonus();
    
    // Updates Summaries
    document.getElementById('summaryProf Bonus').innerText = "+" + pb;
    const dex = character.stats.destreza;
    const wis = character.stats.sabiduria;
    
    // Passive Perception
    let pp = 10 + getModifier(wis);
    if(character.proficiencies.includes('Percepción')) pp += pb;
    document.getElementById('summaryPassivePerception').innerText = pp;
    document.getElementById('summarySpeed').innerText = document.getElementById('combatSpeed').value;

    // Spell Stats
    updateSpellStats();
    updateChart();
    renderSavingThrows();
}

function updateClassFeatures() {
    const cls = document.getElementById('charClass').value;
    const hdInput = document.getElementById('hitDiceTotal');
    if(cls === 'Bárbaro') hdInput.value = "1d12";
    else if(cls === 'Guerrero' || cls === 'Paladín' || cls === 'Explorador') hdInput.value = "1d10";
    else if(cls === 'Mago' || cls === 'Hechicero') hdInput.value = "1d6";
    else hdInput.value = "1d8";
}

function updateRaceFeatures() {
    const race = document.getElementById('charRace').value;
    const speedInput = document.getElementById('combatSpeed');
    if(race.includes('Enano') || race.includes('Gnomo') || race.includes('Mediano')) {
        speedInput.value = 25;
    } else {
        speedInput.value = 30;
    }
    document.getElementById('summarySpeed').innerText = speedInput.value;
}

function renderSavingThrows() {
    const list = document.getElementById('savingThrowsList');
    list.innerHTML = '';
    const pb = getProficiencyBonus();
    
    ATTRIBUTES.forEach(attr => {
        const mod = getModifier(character.stats[attr.id]);
        const div = document.createElement('div');
        div.className = "bg-gray-100 rounded p-1 text-center";
        div.innerHTML = `<span class="font-bold text-gray-700">${attr.short}</span> <span class="text-red-700">${formatMod(mod)}</span>`;
        list.appendChild(div);
    });
}
