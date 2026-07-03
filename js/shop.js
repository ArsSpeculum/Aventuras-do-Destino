// --- LÓGICA DA LOJA ---
function renderShop() {
    playerGoldShop.textContent = player.gold;
    shopItemDescription.textContent = "Selecione um item.";
    buyItemBtn.style.display = 'none';
    sellItemBtn.style.display = 'none';
    selectedItem = null;

    shopList.innerHTML = '';
    const itemsForSale = gameMaps[player.currentMap].shopItems;
    itemsForSale.forEach(key => {
        const item = allItems[key];
        const li = document.createElement('li');
        const iconSrc = imageCache[item.icon] ? imageCache[item.icon].src : '';
        li.innerHTML = `<img class="item-icon" src='${iconSrc}'> ${item.name} - ${item.price} Ouro`;
        li.onclick = () => selectShopItem(key, 'buy');
        shopList.appendChild(li);
    });

    playerInventoryShop.innerHTML = '';
     if (player.inventory.length === 0) {
        playerInventoryShop.innerHTML = '<li>Vazio</li>';
    } else {
        const itemCounts = player.inventory.reduce((acc, itemKey) => {
            acc[itemKey] = (acc[itemKey] || 0) + 1;
            return acc;
        }, {});
        for (const itemKey in itemCounts) {
            const item = allItems[itemKey];
            const li = document.createElement('li');
            const iconSrc = imageCache[item.icon] ? imageCache[item.icon].src : '';
            li.innerHTML = `<img class="item-icon" src='${iconSrc}'> ${item.name} x${itemCounts[itemKey]}`;
            li.onclick = () => selectShopItem(itemKey, 'sell');
            playerInventoryShop.appendChild(li);
        }
    }
}

function selectShopItem(itemKey, type) {
    selectedItem = { key: itemKey, type: type };
    const item = allItems[itemKey];

    if (type === 'buy') {
        shopItemDescription.textContent = `${item.description} Preço: ${item.price} Ouro.`;
        buyItemBtn.style.display = 'block';
        sellItemBtn.style.display = 'none';
    } else {
        shopItemDescription.textContent = `${item.description} Vender por: ${item.sellPrice} Ouro.`;
        buyItemBtn.style.display = 'none';
        sellItemBtn.style.display = 'block';
    }
}

buyItemBtn.addEventListener('click', () => {
    if (!selectedItem || selectedItem.type !== 'buy') return;
    const item = allItems[selectedItem.key];
    if (player.gold >= item.price) {
        player.gold -= item.price;
        player.inventory.push(selectedItem.key);
        showNotification(`Você comprou ${item.name}!`);
        playSfx('menu');
        renderShop();
    } else {
        showNotification("Ouro insuficiente!");
    }
});

sellItemBtn.addEventListener('click', () => {
    if (!selectedItem || selectedItem.type !== 'sell') return;
    const item = allItems[selectedItem.key];
    const itemIndex = player.inventory.indexOf(selectedItem.key);
    if (itemIndex > -1 && player.equipment.weapon !== selectedItem.key && player.equipment.armor !== selectedItem.key && player.equipment.accessory !== selectedItem.key) {
        player.inventory.splice(itemIndex, 1);
        player.gold += item.sellPrice;
        showNotification(`Você vendeu ${item.name}.`);
        playSfx('menu');
        renderShop();
    } else {
        showNotification("Você não pode vender um item equipado!");
    }
});
