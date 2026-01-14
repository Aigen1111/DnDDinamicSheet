// ========================================
// D&D 5e Dynamic Sheet - Utility Functions
// ========================================

function getModifier(val) {
    return Math.floor((val - 10) / 2);
}

function formatMod(val) {
    return val >= 0 ? "+" + val : val;
}

function getProficiencyBonus() {
    const lvl = parseInt(document.getElementById('charLevel').value) || 1;
    return Math.floor((lvl - 1) / 4) + 2;
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}

function resetSheet() {
    if(confirm("¿Borrar toda la ficha y empezar de cero?")) {
        location.reload();
    }
}
