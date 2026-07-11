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
    // Secundárias dos DOIS atos (Fase 12): as de limpar Picos/Fortaleza/Cidadela são
    // "principais" (destrancam o caminho ao fim) e não contam aqui.
    const side = ['clearRuins', 'clearSwamp', 'bringShards', 'clearCrypt', 'bringFeathers', 'bringEmbers', 'clearCitadel'];
    if (player.quests && side.every(k => player.quests[k] === 'done')) unlockAchievement('allSide');
    if (player.visitedMaps && player.visitedMaps.length >= 9) unlockAchievement('explorer');
}

// --- MISSÕES (conclusão genérica, data-driven) ---
// Marca a missão como concluída e aplica a recompensa definida em questData
// (ouro + itens). A notificação usa questData[key].notice, se existir —
// missões de entrega (fetch) preferem falar pela boca do NPC e não têm notice.
function completeQuest(key) {
    const q = questData[key];
    player.quests = player.quests || {};
    if (!q || player.quests[key] === 'done') return;
    player.quests[key] = 'done';
    const r = q.reward || {};
    if (r.gold) player.gold += r.gold;
    (r.items || []).forEach(it => player.inventory.push(it));
    updateHUD();
    if (q.notice) setTimeout(() => showNotification(q.notice), 1400);
}

// --- LÓGICA DO JOGADOR E ITENS ---
function getPlayerStats() {
    const stats = { baseDamage: player.baseDamage, maxHp: player.baseMaxHp, magicPower: player.magicPower || 0 };
    if (player.equipment.weapon && allItems[player.equipment.weapon]) {
        stats.damage = stats.baseDamage + allItems[player.equipment.weapon].effect.damage;
    } else {
        stats.damage = stats.baseDamage;
    }
    stats.defense = player.baseDefense;
    if (player.equipment.armor && allItems[player.equipment.armor]) {
        stats.defense += allItems[player.equipment.armor].effect.defense;
    }
    // Acessório: efeitos passivos (ataque, defesa, HP máximo e/ou poder mágico).
    if (player.equipment.accessory && allItems[player.equipment.accessory]) {
        const acc = allItems[player.equipment.accessory].effect || {};
        if (acc.damage) stats.damage += acc.damage;
        if (acc.defense) stats.defense += acc.defense;
        if (acc.maxHp) stats.maxHp += acc.maxHp;
        if (acc.magicPower) stats.magicPower += acc.magicPower;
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
        player.maxMp += 10;
        player.hp = getPlayerStats().maxHp;
        player.mp = player.maxMp;
        showNotification(`Você subiu para o nível ${player.level}!`);
        playSfx('levelup');

        // Aprende novas magias ao atingir certos níveis (progressão).
        const learned = spellUnlockTable()[player.level];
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

// Textos sensíveis a gênero (Fase 15): escolhe a forma conforme o protagonista.
// player.heroId: 'hero' (Herói) | 'heroine' (Aventureira, Fase 16). Saves antigos caem em 'hero'.
function heroWord(masc, fem) {
    return (typeof player !== 'undefined' && player && player.heroId === 'heroine') ? fem : masc;
}
// Nome exibido no painel de combate (a identidade-base da Aventureira é a Amazona).
function heroName() { return heroWord('Herói', 'Amazona'); }

// Classe do herói: definida pela escolha do nível 3 (null antes disso).
function playerClass() {
    return (player.skillChoices && player.skillChoices[3]) || null;
}

// Tabela de unlocks de magia do protagonista atual (Fase 16): o herói tem uma só;
// a Aventureira usa a da classe escolhida no nv3 (antes disso, a linha 'heroine').
function spellUnlockTable() {
    if (player.heroId !== 'heroine') return spellUnlocks.hero;
    return spellUnlocks[playerClass()] || spellUnlocks.heroine;
}

// Opções da escolha de habilidade: o nível 3 despacha por protagonista (byHero);
// 5/7/9 pela classe (byClass). Sem classe ainda (fluxo fora de ordem), cai no nv3.
function skillOptionsFor(level) {
    const c = skillChoices[level];
    if (c.byHero) return c.byHero[player.heroId === 'heroine' ? 'heroine' : 'hero'];
    const cls = playerClass();
    if (c.byClass) return cls ? c.byClass[cls] : skillOptionsFor(3);
    return c.options;
}

// Aplica o aprimoramento escolhido (permanente) e registra a escolha.
// Genérico: lê opt.effects (atk/def/hp/magic/mp/spell) — o conteúdo mora em skillChoices (data.js).
function applySkillChoice(level, opt) {
    player.skillChoices = player.skillChoices || {};
    const fx = opt.effects || {};
    if (fx.spell && spells[fx.spell] && !player.spells.includes(fx.spell)) player.spells.push(fx.spell);
    if (fx.atk) player.baseDamage += fx.atk;
    if (fx.def) player.baseDefense += fx.def;
    if (fx.hp) { player.baseMaxHp += fx.hp; player.hp = getPlayerStats().maxHp; }
    if (fx.magic) player.magicPower = (player.magicPower || 0) + fx.magic;
    if (fx.mp) { player.maxMp += fx.mp; player.mp = player.maxMp; }
    player.skillChoices[level] = opt.branch;
    // Unlocks retroativos: se a classe foi escolhida "atrasada" (level up múltiplo numa
    // única luta), aprende agora as magias de níveis já alcançados da árvore da classe.
    const table = spellUnlockTable();
    for (let lv = 2; lv <= player.level; lv++) {
        const s = table[lv];
        if (s && spells[s] && !player.spells.includes(s)) player.spells.push(s);
    }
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
    const cls = playerClass();
    // Sem classe ainda (só possível em fluxo fora de ordem): decide a classe agora.
    const applyLevel = (choice.byClass && !cls) ? 3 : level;
    const opts = skillOptionsFor(level);
    skillChoiceTitle.textContent = '🌟 ' + (choice.byClass && !cls ? skillChoices[3].title : choice.title);
    skillChoiceOptions.innerHTML = '';
    opts.forEach(opt => {
        const btn = document.createElement('button');
        btn.innerHTML = `<strong>${opt.name}</strong><br><span style="font-size:0.7em;">${opt.desc}</span>`;
        btn.onclick = () => {
            applySkillChoice(applyLevel, opt);
            skillOverlay.style.display = 'none';
            currentState = GameState.ROAMING;
            showNotification(`${opt.name} escolhido!`);
            playSfx('levelup');
        };
        skillChoiceOptions.appendChild(btn);
    });
    skillOverlay.style.display = 'flex';
}
