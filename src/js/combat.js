// ========================================
// D&D 5e Dynamic Sheet - Combat Functions
// ========================================

function updateHPStatus() {
    const current = parseInt(document.getElementById('hpCurrent').value) || 0;
    const max = parseInt(document.getElementById('hpMax').value) || 1;
    const bar = document.getElementById('hpBar');
    
    const pct = Math.min(100, Math.max(0, (current / max) * 100));
    bar.style.width = pct + "%";
    
    if(pct < 25) bar.className = "h-4 rounded-full transition-all duration-500 bg-red-600 animate-pulse";
    else if (pct < 50) bar.className = "h-4 rounded-full transition-all duration-500 bg-yellow-500";
    else bar.className = "h-4 rounded-full transition-all duration-500 bg-green-600";
}

function addAttackRow() {
    const list = document.getElementById('attacksList');
    const div = document.createElement('div');
    div.className = "flex gap-2 items-center bg-gray-50 p-2 rounded border border-gray-200";
    div.innerHTML = `
        <input type="text" placeholder="Arma / Conjuro" class="bg-transparent border-b border-gray-300 w-1/3 text-sm focus:outline-none focus:border-red-500">
        <input type="text" placeholder="Bono (+5)" class="bg-transparent border-b border-gray-300 w-16 text-center text-sm focus:outline-none focus:border-red-500">
        <input type="text" placeholder="Daño (1d8+3)" class="bg-transparent border-b border-gray-300 flex-1 text-center text-sm focus:outline-none focus:border-red-500">
        <input type="text" placeholder="Tipo" class="bg-transparent border-b border-gray-300 w-20 text-xs text-gray-500 focus:outline-none focus:border-red-500">
        <button onclick="this.parentElement.remove()" class="text-red-400 hover:text-red-700"><i class="fas fa-times"></i></button>
    `;
    list.appendChild(div);
}
