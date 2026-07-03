// --- CONQUISTAS ---
function unlockAchievement(id) {
    if (!achievementsData[id]) return;
    if (!player.achievements) player.achievements = [];
    if (player.achievements.includes(id)) return;
    player.achievements.push(id);
    showNotification('★ Conquista: ' + achievementsData[id].name);
    playSfx('victory');
}
// Verifica conquistas passivas (estado acumulado); chamada barata a cada frame.
function checkPassiveAchievements() {
    if (!player || !player.level) return;
    if (player.level >= 5) unlockAchievement('level5');
    if (player.gold >= 1000) unlockAchievement('rich');
    const side = ['clearRuins', 'clearSwamp', 'bringShards', 'clearCrypt'];
    if (player.quests && side.every(k => player.quests[k] === 'done')) unlockAchievement('allSide');
    if (player.visitedMaps && player.visitedMaps.length >= 6) unlockAchievement('explorer');
}

// --- LÓGICA DO JOGADOR E ITENS ---
function getPlayerStats() {
    const stats = { baseDamage: player.baseDamage, maxHp: player.baseMaxHp };
    if (player.equipment.weapon && allItems[player.equipment.weapon]) {
        stats.damage = stats.baseDamage + allItems[player.equipment.weapon].effect.damage;
    } else {
        stats.damage = stats.baseDamage;
    }
    stats.defense = player.baseDefense;
    if (player.equipment.armor && allItems[player.equipment.armor]) {
        stats.defense += allItems[player.equipment.armor].effect.defense;
    }
    // Acessório: efeitos passivos (ataque, defesa e/ou HP máximo).
    if (player.equipment.accessory && allItems[player.equipment.accessory]) {
        const acc = allItems[player.equipment.accessory].effect || {};
        if (acc.damage) stats.damage += acc.damage;
        if (acc.defense) stats.defense += acc.defense;
        if (acc.maxHp) stats.maxHp += acc.maxHp;
    }
    return stats;
}

// Retorna true se o item foi efetivamente consumido, false caso contrário.
function useItem(itemKey, inCombat = false) {
    const item = allItems[itemKey];
    if (item.type !== 'consumable') return false;

    const stats = getPlayerStats();
    const restoresHp = item.effect.hp != null;
    const restoresMp = item.effect.mp != null;

    if (restoresHp && player.hp >= stats.maxHp) {
        showNotification("HP já está no máximo!");
        return false;
    }
    if (restoresMp && player.mp >= player.maxMp) {
        showNotification("MP já está no máximo!");
        return false;
    }

    let msg = `Você usou ${item.name}`;
    if (restoresHp) {
        const before = player.hp;
        player.hp = Math.min(stats.maxHp, player.hp + item.effect.hp);
        msg += ` e recuperou ${player.hp - before} HP`;
        if (inCombat) showFloatingNumber(playerCombatDisplay, player.hp - before, 'heal');
    }
    if (restoresMp) {
        const before = player.mp;
        player.mp = Math.min(player.maxMp, player.mp + item.effect.mp);
        msg += ` e recuperou ${player.mp - before} MP`;
    }
    if (inCombat && restoresHp && player.combatStatuses && player.combatStatuses.some(s => s.type === 'poison')) {
        player.combatStatuses = player.combatStatuses.filter(s => s.type !== 'poison');
        msg += " e curou o veneno";
    }
    showNotification(msg + ".");
    playSfx('heal');

    const itemIndex = player.inventory.indexOf(itemKey);
    player.inventory.splice(itemIndex, 1);

    if (inCombat) {
        updateCombatUI();
        setTimeout(enemyTurn, 1000);
    } else {
        renderInventory();
        updateHUD();
    }
    return true;
}

function equipItem(itemKey) {
    const item = allItems[itemKey];
    if (item.type === 'weapon' || item.type === 'armor' || item.type === 'accessory') {
        const currentItem = player.equipment[item.type];
        if (currentItem) {
            player.inventory.push(currentItem);
        }
        player.equipment[item.type] = itemKey;
        const itemIndex = player.inventory.indexOf(itemKey);
        player.inventory.splice(itemIndex, 1);
        // Ao trocar acessório, o HP máximo pode mudar — mantém o HP dentro do limite.
        player.hp = Math.min(player.hp, getPlayerStats().maxHp);
        showNotification(`Você equipou ${item.name}.`);
        playSfx('menu');
        renderInventory();
        updateHUD();
    }
}

function selectInventoryItem(itemKey) {
    selectedItem = itemKey;
    const item = allItems[itemKey];
    itemDescription.textContent = item.description;
    useItemBtn.style.display = item.type === 'consumable' ? 'block' : 'none';
    equipItemBtn.style.display = (item.type === 'weapon' || item.type === 'armor' || item.type === 'accessory') ? 'block' : 'none';
}

function checkLevelUp() {
    // while: um ganho grande de XP pode subir mais de um nível de uma vez.
    while (player.xp >= player.xpToNextLevel) {
        player.level++;
        player.xp -= player.xpToNextLevel;
        player.xpToNextLevel = Math.floor(player.xpToNextLevel * 1.5);
        player.baseMaxHp += 15;
        player.baseDamage += 3;
        player.maxMp += 8;
        player.hp = getPlayerStats().maxHp;
        player.mp = player.maxMp;
        showNotification(`Você subiu para o nível ${player.level}!`);
        playSfx('levelup');

        // Aprende novas magias ao atingir certos níveis (progressão).
        const learned = spellUnlocks[player.level];
        if (learned && spells[learned] && !player.spells.includes(learned)) {
            player.spells.push(learned);
            setTimeout(() => showNotification(`Nova magia aprendida: ${spells[learned].name}!`), 1200);
        }

        // Árvore de habilidades: oferece a escolha de ramo nos níveis-chave.
        // sessionId "trava" este timer à partida atual: se o jogo reiniciar antes
        // de disparar, a checagem se autoanula em vez de vazar para a partida nova.
        if (skillChoices[player.level] && !(player.skillChoices && player.skillChoices[player.level])) {
            const sessionId = gameSessionId;
            setTimeout(() => showSkillChoice(player.level, sessionId), 1500);
        }
    }
}

// Aplica o aprimoramento escolhido (permanente) e registra a escolha.
function applySkillChoice(level, branch) {
    player.skillChoices = player.skillChoices || {};
    if (level === 3) {
        if (branch === 'warrior') {
            if (!player.spells.includes('empower')) player.spells.push('empower');
            player.baseDamage += 2;
        } else {
            player.magicPower = (player.magicPower || 0) + 6;
            player.maxMp += 15;
            player.mp = player.maxMp;
        }
    } else if (level === 5) {
        if (branch === 'warrior') {
            player.baseMaxHp += 25;
            player.baseDefense += 3;
            player.hp = getPlayerStats().maxHp;
        } else {
            player.magicPower = (player.magicPower || 0) + 8;
            player.maxMp += 25;
            player.mp = player.maxMp;
        }
    }
    player.skillChoices[level] = branch;
    updateHUD();
}

// Mostra o overlay de escolha de ramo e conecta os botões.
// Bloqueia o jogo (currentState = SKILL_CHOICE) enquanto está aberto — antes disso,
// o jogo continuava rodando por baixo do overlay (o jogador podia andar, entrar em
// combate, abrir outras telas, tudo "escondido" atrás da escolha "permanente").
function showSkillChoice(level, sessionId) {
    if (sessionId !== gameSessionId) return; // partida em que foi agendado já acabou/reiniciou
    const choice = skillChoices[level];
    if (!choice) return;
    // Se o jogo não está livre (em combate, na tela de fim, em outro overlay...),
    // espera e tenta de novo — nunca interrompe outra coisa no meio.
    if (currentState !== GameState.ROAMING) {
        setTimeout(() => showSkillChoice(level, sessionId), 500);
        return;
    }
    currentState = GameState.SKILL_CHOICE;
    skillChoiceTitle.textContent = '🌟 ' + choice.title;
    skillChoiceOptions.innerHTML = '';
    choice.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerHTML = `<strong>${opt.name}</strong><br><span style="font-size:0.7em;">${opt.desc}</span>`;
        btn.onclick = () => {
            applySkillChoice(level, opt.branch);
            skillOverlay.style.display = 'none';
            currentState = GameState.ROAMING;
            showNotification(`${opt.name} escolhido!`);
            playSfx('levelup');
        };
        skillChoiceOptions.appendChild(btn);
    });
    skillOverlay.style.display = 'flex';
}
