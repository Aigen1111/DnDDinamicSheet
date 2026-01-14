// ========================================
// D&D 5e Dynamic Sheet - Inventory System
// ========================================

function renderInventory() {
    const tbody = document.getElementById('inventoryList');
    tbody.innerHTML = '';
    let totalW = 0;

    character.inventory.forEach((item, index) => {
        totalW += (item.weight * item.qty);
        const tr = document.createElement('tr');
        tr.className = "border-b border-gray-100 hover:bg-gray-50";
        tr.innerHTML = `
            <td class="p-2 w-16"><input type="number" value="${item.qty}" min="1" class="w-full text-center border rounded bg-transparent" onchange="updateItemQty(${index}, this.value)"></td>
            <td class="p-2 font-medium text-gray-800">${item.name}</td>
            <td class="p-2 text-gray-500">${item.weight} kg</td>
            <td class="p-2 text-right">
                <button onclick="deleteItem(${index})" class="text-red-500 hover:text-red-700"><i class="fas fa-trash-alt"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    // Update Capacity Bar
    const str = character.stats.fuerza;
    const maxCarry = str * 7.5;
    document.getElementById('totalWeight').innerText = totalW.toFixed(1) + " kg";
    document.getElementById('maxCarry').innerText = maxCarry + " kg";
    
    const pct = Math.min(100, (totalW / maxCarry) * 100);
    const bar = document.getElementById('weightBar');
    bar.style.width = pct + "%";
    if(pct > 100) bar.className = "h-2 rounded-full bg-red-600";
    else bar.className = "h-2 rounded-full bg-green-600";
}

function openItemModal() {
    document.getElementById('modalItem').classList.remove('hidden');
    document.getElementById('newItemName').value = '';
    document.getElementById('newItemWeight').value = 0;
    document.getElementById('newItemQty').value = 1;
    document.getElementById('newItemName').focus();
}

function confirmAddItem() {
    const name = document.getElementById('newItemName').value;
    const weight = parseFloat(document.getElementById('newItemWeight').value) || 0;
    const qty = parseInt(document.getElementById('newItemQty').value) || 1;

    if(name) {
        character.inventory.push({ name, weight, qty });
        renderInventory();
        closeModal('modalItem');
    }
}

function updateItemQty(index, val) {
    character.inventory[index].qty = parseInt(val);
    renderInventory();
}

function deleteItem(index) {
    character.inventory.splice(index, 1);
    renderInventory();
}
