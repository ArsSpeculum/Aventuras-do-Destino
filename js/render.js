// --- FOG OF WAR (névoa com memória) ---
let fogExplored = {};            // mapName -> Set de "x,y" já explorados (memória)
let fogVisible = new Set();      // tiles visíveis no frame atual
const FOG_RADIUS = 3.4;          // raio de revelação ao redor do herói (em tiles)

function fogTileKey(px, py) { return Math.floor(px / TILE_SIZE) + ',' + Math.floor(py / TILE_SIZE); }
// Entidade aparece só se o tile do seu centro está visível agora.
function fogShows(px, py) { return fogVisible.has(fogTileKey(px + TILE_SIZE / 2, py + TILE_SIZE / 2)); }

// Atualiza tiles visíveis (e acumula explorados) a partir da posição do herói.
function updateFog() {
    const map = player.currentMap;
    if (!fogExplored[map]) fogExplored[map] = new Set();
    const explored = fogExplored[map];
    fogVisible = new Set();
    const layout = gameMaps[map].layout;
    const pcx = (player.x + player.size / 2) / TILE_SIZE;
    const pcy = (player.y + player.size / 2) / TILE_SIZE;
    for (let y = 0; y < layout.length; y++) {
        for (let x = 0; x < layout[0].length; x++) {
            if (Math.hypot(x + 0.5 - pcx, y + 0.5 - pcy) <= FOG_RADIUS) {
                const k = x + ',' + y;
                fogVisible.add(k);
                explored.add(k);
            }
        }
    }
}

// Desenha a névoa: preto onde nunca explorado, escurecido onde explorado mas fora de vista.
function drawFog() {
    const map = player.currentMap;
    const explored = fogExplored[map] || new Set();
    const layout = gameMaps[map].layout;
    for (let y = 0; y < layout.length; y++) {
        for (let x = 0; x < layout[0].length; x++) {
            const k = x + ',' + y;
            if (fogVisible.has(k)) continue;
            ctx.fillStyle = explored.has(k) ? 'rgba(0,0,0,0.55)' : 'rgba(8,8,20,1)';
            ctx.fillRect(x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        }
    }
}

// --- FUNÇÕES DE DESENHO E UI ---
function drawMap() {
    const layout = gameMaps[player.currentMap].layout;
    const tileMap = {
        'G': imageCache.grass,
        'A': imageCache.tree,
        'm': imageCache.mud,
        'W': imageCache.water,
        'F': imageCache.temple_floor,
        'X': imageCache.temple_wall,
        'C': imageCache.crystal_wall,
        'c': imageCache.crystal_floor,
        'K': imageCache.crypt_wall,
        'k': imageCache.crypt_floor,
        'S': imageCache.ice_wall,
        's': imageCache.snow,
        'o': imageCache.obsidian_floor,
        'O': imageCache.obsidian_wall,
        'L': imageCache.lava,
        't': imageCache.dusk_floor,
        'T': imageCache.dusk_wall,
        'P': imageCache.portal,
        'E': imageCache.portal,
        'Q': imageCache.portal,
    };
    for (let y = 0; y < layout.length; y++) {
        for (let x = 0; x < layout[y].length; x++) {
            const tileChar = layout[y][x];
            const tileImage = tileMap[tileChar];
            if (tileImage) {
                ctx.drawImage(tileImage, x * TILE_SIZE, y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
            }
        }
    }
}
// Sprite-base do protagonista (Fase 16): herói ou aventureira.
function playerBaseSprite() { return player.heroId === 'heroine' ? 'player_f' : 'player'; }
// Mapeia o item equipado para o sprite-camada correspondente (ou null).
function playerArmorSprite() {
    const a = player.equipment && player.equipment.armor;
    if (a === 'runic_armor') return 'armor_runic';
    if (a === 'crystal_armor') return 'armor_crystal';
    if (a === 'iron_armor') return 'armor_iron';
    if (a === 'leather_armor') return 'armor_leather';
    return null;
}
// Chapelaria de classe (nível 3): elmo do guerreiro ou chapéu do mago.
function playerHeadSprite() {
    const cls = player.skillChoices && player.skillChoices[3];
    if (cls === 'warrior') return 'head_warrior';
    if (cls === 'mage') return 'head_mage';
    if (cls === 'hunter') return 'head_hunter';
    if (cls === 'witch') return 'head_witch';
    return null;
}
function playerWeaponSprite() {
    const w = player.equipment && player.equipment.weapon;
    if (w === 'runic_sword') return 'weapon_runic';
    if (w === 'crystal_sword') return 'weapon_crystal';
    if (w === 'iron_sword') return 'weapon_iron';
    if (w === 'wooden_sword') return 'weapon_wooden';
    return null;
}
// Desenha o herói no mapa em camadas: base + armadura + arma.
function drawPlayer() {
    const base = imageCache[playerBaseSprite()];
    if (!base) return;
    ctx.drawImage(base, player.x, player.y, player.size, player.size);
    const arm = playerArmorSprite();
    if (arm && imageCache[arm]) ctx.drawImage(imageCache[arm], player.x, player.y, player.size, player.size);
    const head = playerHeadSprite();
    if (head && imageCache[head]) ctx.drawImage(imageCache[head], player.x, player.y, player.size, player.size);
    const wep = playerWeaponSprite();
    if (wep && imageCache[wep]) ctx.drawImage(imageCache[wep], player.x, player.y, player.size, player.size);
}
// Compõe o sprite do herói (base + gear) num canvas e devolve um data URL,
// usado para o avatar do combate refletir o equipamento.
function buildPlayerAvatar() {
    const c = document.createElement('canvas');
    c.width = 16; c.height = 16;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const base = imageCache[playerBaseSprite()];
    if (base) g.drawImage(base, 0, 0, 16, 16);
    const arm = playerArmorSprite();
    if (arm && imageCache[arm]) g.drawImage(imageCache[arm], 0, 0, 16, 16);
    const head = playerHeadSprite();
    if (head && imageCache[head]) g.drawImage(imageCache[head], 0, 0, 16, 16);
    const wep = playerWeaponSprite();
    if (wep && imageCache[wep]) g.drawImage(imageCache[wep], 0, 0, 16, 16);
    return c.toDataURL();
}
function drawNPCs() {
    const npcs = gameMaps[player.currentMap].npcs || [];
    npcs.forEach(npc => {
        if (npc && imageCache[npc.type] && fogShows(npc.x, npc.y)) ctx.drawImage(imageCache[npc.type], npc.x, npc.y, TILE_SIZE, TILE_SIZE);
    });
}
function drawEnemies() {
    const enemies = gameMaps[player.currentMap].enemies;
    enemies.forEach(enemy => {
        if (enemy.isAlive && imageCache[enemy.type] && fogShows(enemy.x, enemy.y)) {
            ctx.drawImage(imageCache[enemy.type], enemy.x, enemy.y, TILE_SIZE, TILE_SIZE);
            // Marcador de elite: pequeno losango dourado acima do inimigo.
            if (enemy.elite) {
                ctx.fillStyle = '#ffd54f';
                const cx = enemy.x + TILE_SIZE / 2, ty = enemy.y - 2;
                ctx.beginPath();
                ctx.moveTo(cx, ty - 5); ctx.lineTo(cx + 4, ty); ctx.lineTo(cx, ty + 5); ctx.lineTo(cx - 4, ty);
                ctx.closePath(); ctx.fill();
            }
        }
    });
}
function drawChests() {
    const chests = gameMaps[player.currentMap].chests || [];
    chests.forEach(chest => {
        if (!fogShows(chest.x, chest.y)) return;
        const image = chest.isOpen ? imageCache.chest_open : imageCache.chest_closed;
        ctx.drawImage(image, chest.x, chest.y, TILE_SIZE, TILE_SIZE);
    });
}
// --- MINI-MAPA (canto superior direito, abaixo do HUD) ---
// Mostra só o que já foi explorado (memória da névoa) + marcadores visíveis agora.
const MINIMAP_PORTAL_COLOR = '#9575cd';
const MINIMAP_NPC_COLOR = '#ba68c8';
const MINIMAP_ENEMY_COLOR = '#e53935';
const MINIMAP_CHEST_COLOR = '#ffd54f';
function drawMinimapDot(px, py, scaleX, scaleY, color) {
    const tx = (px + TILE_SIZE / 2) / TILE_SIZE;
    const ty = (py + TILE_SIZE / 2) / TILE_SIZE;
    minimapCtx.fillStyle = color;
    minimapCtx.beginPath();
    minimapCtx.arc(tx * scaleX, ty * scaleY, 1.6, 0, Math.PI * 2);
    minimapCtx.fill();
}
function drawMinimap() {
    const map = player.currentMap;
    const mapData = gameMaps[map];
    const layout = mapData.layout;
    const cols = layout[0].length;
    const rows = layout.length;
    const scaleX = minimapCanvas.width / cols;
    const scaleY = minimapCanvas.height / rows;
    const explored = fogExplored[map] || new Set();

    minimapCtx.clearRect(0, 0, minimapCanvas.width, minimapCanvas.height);
    minimapCtx.fillStyle = '#000';
    minimapCtx.fillRect(0, 0, minimapCanvas.width, minimapCanvas.height);

    for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
            if (!explored.has(x + ',' + y)) continue;
            const tile = layout[y][x];
            let color;
            if (mapData.exits && mapData.exits[tile]) color = MINIMAP_PORTAL_COLOR;
            else if (tile === 'G' || tile === 'F' || tile === 'c' || tile === 'k' || tile === 's' || tile === 'o' || tile === 't' || tile === 'm') color = 'rgba(210,210,210,0.35)';
            else color = 'rgba(90,90,100,0.55)';
            minimapCtx.fillStyle = color;
            minimapCtx.fillRect(x * scaleX, y * scaleY, Math.ceil(scaleX), Math.ceil(scaleY));
        }
    }

    // Marcadores: só aparecem se o tile estiver visível agora (mesma regra da névoa no mapa principal).
    (mapData.chests || []).forEach(chest => {
        if (chest.isOpen || !fogShows(chest.x, chest.y)) return;
        drawMinimapDot(chest.x, chest.y, scaleX, scaleY, MINIMAP_CHEST_COLOR);
    });
    (mapData.npcs || []).forEach(npc => {
        if (!npc || !fogShows(npc.x, npc.y)) return;
        drawMinimapDot(npc.x, npc.y, scaleX, scaleY, MINIMAP_NPC_COLOR);
    });
    (mapData.enemies || []).forEach(enemy => {
        if (!enemy.isAlive || !fogShows(enemy.x, enemy.y)) return;
        drawMinimapDot(enemy.x, enemy.y, scaleX, scaleY, MINIMAP_ENEMY_COLOR);
    });

    // Jogador: sempre visível na própria posição.
    const px = (player.x + player.size / 2) / TILE_SIZE;
    const py = (player.y + player.size / 2) / TILE_SIZE;
    minimapCtx.fillStyle = '#ffffff';
    minimapCtx.beginPath();
    minimapCtx.arc(px * scaleX, py * scaleY, 2.2, 0, Math.PI * 2);
    minimapCtx.fill();
}
// Mostra/esconde HUD + mini-mapa + controles de toque juntos (sempre andam em conjunto:
// visíveis no mapa, escondidos em combate). Centralizado aqui para não repetir os três
// toggles em cada lugar que muda de estado (fácil esquecer um deles em edições futuras).
function showGameChrome() {
    hud.style.display = 'flex';
    minimapContainer.style.display = minimapEnabled ? 'block' : 'none';
    touchControls.classList.add('visible');
}
function hideGameChrome() {
    hud.style.display = 'none';
    minimapContainer.style.display = 'none';
    touchControls.classList.remove('visible');
}
function updateHUD() {
    const stats = getPlayerStats();
    hudLevel.textContent = `Nv.${player.level} (${player.xp}/${player.xpToNextLevel} XP)`;
    const hpPct = Math.max(0, Math.min(100, (player.hp / stats.maxHp) * 100));
    const mpPct = Math.max(0, Math.min(100, (player.mp / player.maxMp) * 100));
    hudHpFill.style.width = hpPct + '%';
    hudMpFill.style.width = mpPct + '%';
    hudHpText.textContent = `${player.hp}/${stats.maxHp}`;
    hudMpText.textContent = `${player.mp}/${player.maxMp}`;
    hudGold.textContent = `Ouro: ${player.gold}`;
    checkPassiveAchievements();
}
function renderInventory() {
    inventoryList.innerHTML = '';
    if (player.inventory.length === 0) {
        inventoryList.innerHTML = '<li>Vazio</li>';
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
            li.onclick = () => selectInventoryItem(itemKey);
            inventoryList.appendChild(li);
        }
    }
    itemDescription.textContent = "Selecione um item.";
    useItemBtn.style.display = 'none';
    equipItemBtn.style.display = 'none';
}
function showNotification(message, duration = 2500) {
    notificationBox.textContent = message;
    notificationBox.classList.add('show');
    setTimeout(() => {
        notificationBox.classList.remove('show');
    }, duration);
}
function applyDamageFlash(element) {
    element.classList.add('damage-flash');
    setTimeout(() => element.classList.remove('damage-flash'), 300);
}

// --- HELPERS DE GAME FEEL (Fase 2) ---
// Número de dano/cura que sobe e some sobre o alvo no combate.
function showFloatingNumber(container, value, kind) {
    const el = document.createElement('div');
    el.className = 'float-number ' + kind;
    el.textContent = (kind === 'heal' ? '+' : '') + value;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}
// Anima o avatar avançando em direção ao oponente.
function lungeAttack(who) {
    if (who === 'player') {
        playerCombatAvatar.classList.add('attack-lunge-player');
        setTimeout(() => playerCombatAvatar.classList.remove('attack-lunge-player'), 300);
    } else {
        enemyCombatAvatar.classList.add('attack-lunge-enemy');
        setTimeout(() => enemyCombatAvatar.classList.remove('attack-lunge-enemy'), 300);
    }
}
// Flash branco rápido na transição mapa -> combate.
function screenTransition() {
    screenFlash.classList.remove('active');
    void screenFlash.offsetWidth; // força reinício da animação
    screenFlash.classList.add('active');
}

// Tela de status do personagem (tecla C).
function equipSlotHtml(label, itemKey) {
    const item = itemKey ? allItems[itemKey] : null;
    const iconSrc = item && imageCache[item.icon] ? imageCache[item.icon].src : '';
    const boxContent = item
        ? `<img src='${iconSrc}' alt="${item.name}">`
        : `<span class="equip-slot-empty">—</span>`;
    return `<div class="equip-slot">
        <span class="equip-slot-label">${label}</span>
        <div class="equip-slot-box">${boxContent}</div>
        <span class="equip-slot-name">${item ? item.name : 'Vazio'}</span>
    </div>`;
}
function renderStatusScreen() {
    const stats = getPlayerStats();
    const spellNames = (player.spells || []).map(k => spells[k] ? spells[k].name : k).join(', ') || 'Nenhuma';
    statusBody.innerHTML =
        `Nível: ${player.level} &nbsp; (XP ${player.xp}/${player.xpToNextLevel})<br>` +
        `HP: ${player.hp} / ${stats.maxHp}<br>` +
        `MP: ${player.mp} / ${player.maxMp}<br>` +
        `Ataque: ${stats.damage}<br>` +
        `Defesa: ${stats.defense}<br>` +
        (stats.magicPower ? `Poder mágico: +${stats.magicPower}<br>` : '') +
        `Ouro: ${player.gold}<br>` +
        `Magias: ${spellNames}`;
    statusEquipmentSlots.innerHTML =
        equipSlotHtml('Arma', player.equipment.weapon) +
        equipSlotHtml('Armadura', player.equipment.armor) +
        equipSlotHtml('Acessório', player.equipment.accessory);
}

// Diário de missões (tecla Q).
function renderJournal() {
    const quests = player.quests || {};
    const keys = Object.keys(quests);
    let html = '<h3 style="margin:0 0 8px;">Missões</h3>';
    if (keys.length === 0) {
        html += '<p>Nenhuma missão por enquanto.</p>';
    } else {
        html += keys.map(key => {
            const meta = questData[key] || { name: key, desc: '' };
            const done = quests[key] === 'done';
            return `<div class="journal-quest ${done ? 'done' : ''}">` +
                `<span class="q-name">${meta.name}</span> — ${done ? 'Concluída' : 'Em andamento'}<br>` +
                `<span style="font-size: 0.9em;">${meta.desc}</span></div>`;
        }).join('');
    }
    const unlocked = player.achievements || [];
    const total = Object.keys(achievementsData).length;
    html += `<h3 style="margin:16px 0 8px;">Conquistas (${unlocked.length}/${total})</h3>`;
    html += Object.keys(achievementsData).map(id => {
        const a = achievementsData[id];
        const got = unlocked.includes(id);
        return `<div class="journal-quest" style="${got ? '' : 'opacity:0.5;'}">` +
            `<span class="q-name">${a.name}</span> — ${got ? 'Desbloqueada' : 'Bloqueada'}<br>` +
            `<span style="font-size: 0.9em;">${a.desc}</span></div>`;
    }).join('');
    journalBody.innerHTML = html;
}
