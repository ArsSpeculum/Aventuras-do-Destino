// --- LÓGICA DE COMBATE ---
// Parâmetros de profundidade estratégica (Fase 1).
const PLAYER_CRIT_CHANCE = 0.2;   // 20% de chance de acerto crítico
const PLAYER_CRIT_MULT = 1.7;     // multiplicador do crítico
const DEFEND_MP_GAIN = 8;         // MP recuperado ao Defender
const WEAKNESS_MULT = 1.5;        // dano mágico extra contra fraqueza elemental

function startCombat(enemy) {
    currentState = GameState.COMBAT;
    chasingEnemy = null;
    screenTransition();
    gameCanvas.style.display = 'none';
    hideGameChrome();
    combatScreen.style.display = 'flex';
    player.isDefending = false;

    const enemyType = enemyTypes[enemy.type];
    currentCombatEnemy = { ...enemy, ...enemyType };
    // Aplica a dificuldade selecionada (escala HP e dano do inimigo).
    const dm = DIFFICULTY[currentDifficulty] || DIFFICULTY.easy;
    currentCombatEnemy.maxHp = Math.round(currentCombatEnemy.maxHp * dm.enemyHp);
    currentCombatEnemy.hp = currentCombatEnemy.maxHp;
    currentCombatEnemy.damage = Math.max(1, Math.round(currentCombatEnemy.damage * dm.enemyDmg));
    // Inimigo de elite ("campeão"): mais resistente e perigoso, recompensa dobrada.
    if (currentCombatEnemy.elite) {
        currentCombatEnemy.maxHp = Math.round(currentCombatEnemy.maxHp * 1.5);
        currentCombatEnemy.hp = currentCombatEnemy.maxHp;
        currentCombatEnemy.damage = Math.round(currentCombatEnemy.damage * 1.3);
        currentCombatEnemy.xpReward = Math.round(currentCombatEnemy.xpReward * 2);
        currentCombatEnemy.goldReward = Math.round(currentCombatEnemy.goldReward * 2);
        currentCombatEnemy.name = 'Élite ' + currentCombatEnemy.name;
    }
    currentCombatEnemy.statuses = [];
    player.combatStatuses = [];
    player.combatBuffs = [];

    playerCombatAvatar.src = buildPlayerAvatar();
    enemyCombatAvatar.src = imageCache[enemy.type].src;
    enemyCombatAvatar.classList.toggle('elite-aura', !!currentCombatEnemy.elite);
    enemyNameText.textContent = currentCombatEnemy.name;
    updateCombatUI();
    setCombatButtonsState(true);
}

const STATUS_META = {
    burn: { icon: '🔥', label: 'Queimando', cls: 'status-burn' },
    poison: { icon: '☠️', label: 'Envenenado', cls: 'status-poison' },
    stun: { icon: '💫', label: 'Atordoado', cls: 'status-stun' }
};
// Badges com ícone para status ativos (queimadura, veneno, atordoamento...).
function statusChips(statuses) {
    if (!statuses || !statuses.length) return '';
    return statuses.map(s => {
        const m = STATUS_META[s.type] || { icon: '❓', label: s.type, cls: 'status-generic' };
        return `<span class="status-chip ${m.cls}">${m.icon} ${m.label}</span>`;
    }).join('');
}
// Soma dos buffs ativos do jogador de um dado tipo ('attack' | 'defense').
function combatBuff(type) {
    if (!player.combatBuffs) return 0;
    return player.combatBuffs.filter(b => b.type === type).reduce((s, b) => s + b.amount, 0);
}
// Badges com ícone para buffs temporários (ex.: Fortalecer).
function buffChips(buffs) {
    if (!buffs || !buffs.length) return '';
    return buffs.map(b => {
        const icon = b.type === 'attack' ? '⚔️' : '🛡️';
        const label = (b.type === 'attack' ? 'ATQ' : 'DEF') + '+' + b.amount;
        return `<span class="status-chip buff-chip">${icon} ${label}</span>`;
    }).join('');
}
function updateCombatUI() {
    const stats = getPlayerStats();
    const playerChips = statusChips(player.combatStatuses) + buffChips(player.combatBuffs);
    playerHPText.innerHTML = `HP: ${player.hp} / ${stats.maxHp} | MP: ${player.mp} / ${player.maxMp}` + (playerChips ? `<br>${playerChips}` : '');
    playerHPBar.style.width = `${(player.hp / stats.maxHp) * 100}%`;
    const enemyChips = statusChips(currentCombatEnemy.statuses);
    enemyHPText.innerHTML = `HP: ${currentCombatEnemy.hp} / ${currentCombatEnemy.maxHp}` + (enemyChips ? `<br>${enemyChips}` : '');
    enemyHPBar.style.width = `${(currentCombatEnemy.hp / currentCombatEnemy.maxHp) * 100}%`;
}

function endCombat(win) {
    if (win) {
        enemyCombatAvatar.classList.add('enemy-dying');
        unlockAchievement('firstBlood');
        const enemyInMap = gameMaps[player.currentMap].enemies.find(e => e.id === currentCombatEnemy.id);
        if(enemyInMap) enemyInMap.isAlive = false;

        player.gold += currentCombatEnemy.goldReward;
        player.xp += currentCombatEnemy.xpReward;
        if(currentCombatEnemy.itemDrop) player.inventory.push(currentCombatEnemy.itemDrop);
        showNotification(`Vitória! +${currentCombatEnemy.goldReward} Ouro, +${currentCombatEnemy.xpReward} XP`);
        playSfx('victory');
        checkLevelUp();

        // Missão: derrotar o Golem de Pedra que guardava o templo.
        if (currentCombatEnemy.type === 'golem' && player.quests && player.quests.defeatGolem === 'active') {
            player.quests.defeatGolem = 'done';
            player.gold += 120;
            player.inventory.push('small_potion', 'small_potion');
            setTimeout(() => showNotification("Missão concluída! +120 Ouro e poções!"), 1400);
        }

        // Missão: limpar as Ruínas Antigas (derrotar todos os seus guardiões).
        if (player.currentMap === 'ruins' && player.quests && player.quests.clearRuins === 'active'
            && gameMaps.ruins.enemies.every(e => !e.isAlive)) {
            player.quests.clearRuins = 'done';
            player.gold += 180;
            player.inventory.push('small_potion', 'small_potion', 'mana_potion');
            setTimeout(() => showNotification("Ruínas pacificadas! +180 Ouro e um suprimento de poções!"), 1400);
        }

        // Missão: drenar o Pântano Sombrio (derrotar todas as suas criaturas).
        if (player.currentMap === 'swamp' && player.quests && player.quests.clearSwamp === 'active'
            && gameMaps.swamp.enemies.every(e => !e.isAlive)) {
            player.quests.clearSwamp = 'done';
            player.gold += 220;
            player.inventory.push('vitality_amulet');
            setTimeout(() => showNotification("Pântano drenado! +220 Ouro e o Amuleto de Vitalidade!"), 1400);
        }

        // Missão: purificar a Cripta Esquecida (derrotar todos os mortos-vivos).
        if (player.currentMap === 'crypt' && player.quests && player.quests.clearCrypt === 'active'
            && gameMaps.crypt.enemies.every(e => !e.isAlive)) {
            player.quests.clearCrypt = 'done';
            player.gold += 300;
            player.inventory.push('crystal_armor');
            setTimeout(() => showNotification("Cripta purificada! +300 Ouro e a Armadura de Cristal!"), 1400);
        }

        // Drop garantido de chefe (data-driven em enemyTypes).
        if (currentCombatEnemy.bossDrop) {
            player.inventory.push(currentCombatEnemy.bossDrop);
            if (currentCombatEnemy.bossDrop === 'crystal_sword') unlockAchievement('crystalSword');
            showNotification(`Você obteve ${allItems[currentCombatEnemy.bossDrop].name}!`);
        }

        // Só o chefe com triggersEnding encerra o jogo (permite chefes intermediários).
        if(currentCombatEnemy.triggersEnding){
            const totalMilliseconds = Date.now() - gameStartTime;
            const totalSeconds = Math.floor(totalMilliseconds / 1000);
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            const q = player.quests || {};
            const sideKeys = ['clearRuins', 'clearSwamp', 'bringShards', 'clearCrypt'];
            const sideDone = sideKeys.filter(k => q[k] === 'done').length;
            const sideTotal = sideKeys.length;
            let epilogue = `Tempo final: ${minutes}m ${seconds}s`;
            epilogue += ` — Nível ${player.level}`;
            epilogue += ` — Missões secundárias: ${sideDone}/${sideTotal}`;
            if (sideDone === sideTotal) epilogue += " — Herói Lendário: você desbravou todo o reino!";
            else if (sideDone >= sideTotal / 2) epilogue += " — Você explorou boa parte dos segredos do reino.";
            else epilogue += " — O reino ainda guarda segredos por explorar.";
            finalTimeText.textContent = epilogue;

            currentState = GameState.END;
            setTimeout(() => {
                combatScreen.style.display = 'none';
                endScreen.style.display = 'flex';
            }, 2000);
            return;
        }

        // Vitória (não-chefe): aguarda a animação de morte antes de voltar ao mapa.
        setTimeout(() => {
            enemyCombatAvatar.classList.remove('enemy-dying');
            combatScreen.style.display = 'none';
            gameCanvas.style.display = 'block';
            showGameChrome();
            currentState = GameState.ROAMING;
        }, 650);
        return;
    }

    // Derrota: recarrega o último save (se houver) em vez de apagar o progresso.
    showNotification("Você foi derrotado!");
    playSfx('defeat');
    combatScreen.style.display = 'none';
    const savedData = localStorage.getItem('adventuresOfDestinySave');
    if (savedData) {
        initGame(JSON.parse(savedData));
        // Acorda com pelo menos metade do HP para não renascer moribundo.
        player.hp = Math.max(player.hp, Math.floor(getPlayerStats().maxHp / 2));
        player.combatStatuses = [];
        setTimeout(() => showNotification("Você acorda no último ponto salvo..."), 1500);
    } else {
        initGame();
    }
}

function setCombatButtonsState(enabled) {
    attackBtn.disabled = !enabled;
    magicBtn.disabled = !enabled;
    itemBtn.disabled = !enabled;
    defendBtn.disabled = !enabled;
    fleeBtn.disabled = !enabled;
    // Destaque visual de quem age no turno: botões ativos = turno do jogador.
    playerCombatDisplay.classList.toggle('active-turn', enabled);
    enemyCombatDisplay.classList.toggle('active-turn', !enabled);
}

const FLEE_CHANCE = 0.6;        // chance de fuga bem-sucedida
const FLEE_COOLDOWN = 3000;     // ms de imunidade de aggro após fugir

fleeBtn.addEventListener('click', () => {
    if (currentState !== GameState.COMBAT) return;
    if (currentCombatEnemy.isBoss) { showNotification("Não dá para fugir do chefe!"); return; }
    setCombatButtonsState(false);
    player.isDefending = false;
    if (Math.random() < FLEE_CHANCE) {
        const mapEnemy = gameMaps[player.currentMap].enemies.find(e => e.id === currentCombatEnemy.id);
        if (mapEnemy) mapEnemy.fledUntil = Date.now() + FLEE_COOLDOWN;
        chasingEnemy = null;
        showNotification("Você conseguiu fugir!");
        playSfx('menu');
        combatScreen.style.display = 'none';
        gameCanvas.style.display = 'block';
        showGameChrome();
        currentState = GameState.ROAMING;
    } else {
        showNotification("Não conseguiu fugir!");
        setTimeout(enemyTurn, 800);
    }
});

attackBtn.addEventListener('click', () => {
    if (currentState !== GameState.COMBAT) return;
    setCombatButtonsState(false);
    player.isDefending = false;

    const rawDamage = getPlayerStats().damage + combatBuff('attack');
    const isCrit = Math.random() < PLAYER_CRIT_CHANCE;
    let damage = Math.max(1, rawDamage - currentCombatEnemy.defense);
    if (isCrit) damage = Math.floor(damage * PLAYER_CRIT_MULT);
    if (currentCombatEnemy.defending) { damage = Math.max(1, Math.floor(damage / 2)); currentCombatEnemy.defending = false; }

    currentCombatEnemy.hp -= damage;
    lungeAttack('player');
    applyDamageFlash(enemyCombatAvatar);
    showFloatingNumber(enemyCombatDisplay, damage, isCrit ? 'crit' : 'damage');
    if (isCrit) {
        showNotification(`Acerto crítico! ${damage} de dano!`);
        playSfx('crit');
    } else {
        showNotification(`Você causou ${damage} de dano!`);
        playSfx('hit');
    }

    if (currentCombatEnemy.hp <= 0) {
        endCombat(true);
        return;
    }

    updateCombatUI();
    setTimeout(enemyTurn, 1000);
});

defendBtn.addEventListener('click', () => {
    if (currentState !== GameState.COMBAT) return;
    setCombatButtonsState(false);
    player.isDefending = true;
    // Defender também recupera MP: torna a defesa uma escolha estratégica
    // (renunciar ao ataque para acumular mana e desferir magias depois).
    const before = player.mp;
    player.mp = Math.min(player.maxMp, player.mp + DEFEND_MP_GAIN);
    const gained = player.mp - before;
    playSfx('menu');
    if (gained > 0) {
        showNotification(`Você se defende e concentra ${gained} de MP.`);
    } else {
        showNotification("Você está a defender-se!");
    }
    updateCombatUI();
    setTimeout(enemyTurn, 1000);
});

function openCombatActionMenu(type) {
    combatActionMenu.innerHTML = '';
    let hasAction = false;

    if (type === 'magic') {
        player.spells.forEach(spellKey => {
            const spell = spells[spellKey];
            const btn = document.createElement('button');
            let label = `${spell.name} (${spell.cost} MP)`;
            // Dica de fraqueza: marca magias super eficazes contra o inimigo atual
            if (spell.element && currentCombatEnemy.weakness === spell.element) {
                label += ' ★';
            }
            btn.textContent = label;
            if (player.mp < spell.cost) btn.disabled = true;
            btn.onclick = () => useMagic(spellKey);
            combatActionMenu.appendChild(btn);
            hasAction = true;
        });
    } else if (type === 'item') {
        const usableItems = [...new Set(player.inventory.filter(key => allItems[key].type === 'consumable'))];
        if (usableItems.length > 0) {
            usableItems.forEach(itemKey => {
                const item = allItems[itemKey];
                const btn = document.createElement('button');
                btn.textContent = item.name;
                btn.onclick = () => {
                    const used = useItem(itemKey, true);
                    combatActionMenu.style.display = 'none';
                    if (used) {
                        setCombatButtonsState(false);
                    } else {
                        setCombatButtonsState(true);
                    }
                };
                combatActionMenu.appendChild(btn);
                hasAction = true;
            });
        }
    }

    if (hasAction) {
        combatActionMenu.style.display = 'flex';
    } else {
        showNotification(type === 'magic' ? "Nenhuma magia conhecida!" : "Nenhum item utilizável!");
    }
}

magicBtn.addEventListener('click', () => openCombatActionMenu('magic'));
itemBtn.addEventListener('click', () => openCombatActionMenu('item'));

function useMagic(spellKey) {
    const spell = spells[spellKey];
    const poisoned = player.combatStatuses && player.combatStatuses.some(s => s.type === 'poison');
    if (spell.type === 'heal' && player.hp === getPlayerStats().maxHp && !poisoned) {
        showNotification("HP já está no máximo!");
        combatActionMenu.style.display = 'none';
        setCombatButtonsState(true);
        return;
    }
    combatActionMenu.style.display = 'none';
    setCombatButtonsState(false);
    player.isDefending = false;

    player.mp -= spell.cost;
    playSfx('magic');

    if (spell.type === 'damage') {
        let damage = spell.damage + (player.magicPower || 0);
        const isWeak = spell.element && currentCombatEnemy.weakness === spell.element;
        if (isWeak) damage = Math.floor(damage * WEAKNESS_MULT);
        if (currentCombatEnemy.defending) { damage = Math.max(1, Math.floor(damage / 2)); currentCombatEnemy.defending = false; }
        currentCombatEnemy.hp -= damage;
        lungeAttack('player');
        applyDamageFlash(enemyCombatAvatar);
        showFloatingNumber(enemyCombatDisplay, damage, isWeak ? 'crit' : 'damage');
        if (isWeak) {
            showNotification(`${spell.name} explora a fraqueza! ${damage} de dano!`);
        } else {
            showNotification(`Você usou ${spell.name} e causou ${damage} de dano!`);
        }
        // Aplica status (queimadura, atordoamento...) ao inimigo, respeitando chance.
        if (spell.status && currentCombatEnemy.statuses && currentCombatEnemy.hp > 0) {
            const st = spell.status;
            const chance = st.chance != null ? st.chance : 1;
            const immune = st.type === 'stun' && currentCombatEnemy.isBoss; // chefe não atordoa
            if (!immune && Math.random() < chance) {
                currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.type !== st.type);
                currentCombatEnemy.statuses.push({ ...st });
                const word = st.type === 'burn' ? 'está em chamas!' : (st.type === 'stun' ? 'foi atordoado!' : 'sofre um efeito!');
                setTimeout(() => showNotification(`${currentCombatEnemy.name} ${word}`), 600);
            }
        }
    } else if (spell.type === 'heal') {
        const before = player.hp;
        player.hp = Math.min(getPlayerStats().maxHp, player.hp + spell.heal);
        showFloatingNumber(playerCombatDisplay, player.hp - before, 'heal');
        let msg = `Você usou ${spell.name} e curou ${player.hp - before} HP.`;
        if (player.combatStatuses && player.combatStatuses.some(s => s.type === 'poison')) {
            player.combatStatuses = player.combatStatuses.filter(s => s.type !== 'poison');
            msg += " Veneno curado!";
        }
        showNotification(msg);
    } else if (spell.type === 'buff') {
        const b = spell.buff;
        player.combatBuffs = player.combatBuffs || [];
        player.combatBuffs = player.combatBuffs.filter(x => x.type !== b.type);
        player.combatBuffs.push({ type: b.type, amount: b.amount, turns: b.turns });
        showFloatingNumber(playerCombatDisplay, b.amount, 'heal');
        const label = b.type === 'attack' ? 'Ataque' : 'Defesa';
        showNotification(`${spell.name}! ${label} +${b.amount} por ${b.turns} turnos.`);
    }

    if (currentCombatEnemy.hp <= 0) {
        endCombat(true);
        return;
    }
    updateCombatUI();
    setTimeout(enemyTurn, 1000);
}

// IA simples do inimigo: cura quando em perigo, às vezes carrega um golpe ou defende.
function enemyDecideAction() {
    const e = currentCombatEnemy;
    const hpFrac = e.hp / e.maxHp;
    if (e.canHeal && hpFrac < 0.35 && Math.random() < 0.5) return 'heal';
    if (e.canCharge && hpFrac < 0.6 && Math.random() < 0.3) return 'charge';
    if (e.canDefend && Math.random() < 0.25) return 'defend';
    return 'attack';
}

function enemyTurn() {
    if (currentState !== GameState.COMBAT) return;

    // Tique de status do inimigo (queimadura causa dano por turno).
    if (currentCombatEnemy.statuses && currentCombatEnemy.statuses.length) {
        let burnTotal = 0;
        currentCombatEnemy.statuses.forEach(st => {
            if (st.type === 'burn') { currentCombatEnemy.hp -= st.damage; burnTotal += st.damage; st.turns--; }
        });
        currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.turns > 0);
        if (burnTotal > 0) {
            showFloatingNumber(enemyCombatDisplay, burnTotal, 'damage');
            applyDamageFlash(enemyCombatAvatar);
            updateCombatUI();
            if (currentCombatEnemy.hp <= 0) {
                showNotification("O inimigo sucumbiu às chamas!");
                setTimeout(() => endCombat(true), 700);
                return;
            }
        }
    }

    // Tique de status do jogador (veneno causa dano por turno).
    if (player.combatStatuses && player.combatStatuses.length) {
        let poisonTotal = 0;
        player.combatStatuses.forEach(st => {
            if (st.type === 'poison') { player.hp -= st.damage; poisonTotal += st.damage; st.turns--; }
        });
        player.combatStatuses = player.combatStatuses.filter(s => s.turns > 0);
        if (poisonTotal > 0) {
            showFloatingNumber(playerCombatDisplay, poisonTotal, 'damage');
            applyDamageFlash(playerCombatAvatar);
            updateCombatUI();
            if (player.hp <= 0) {
                player.hp = 0;
                updateCombatUI();
                setTimeout(() => endCombat(false), 1000);
                return;
            }
        }
    }

    // Buffs temporários do jogador expiram a cada rodada.
    if (player.combatBuffs && player.combatBuffs.length) {
        player.combatBuffs.forEach(b => b.turns--);
        player.combatBuffs = player.combatBuffs.filter(b => b.turns > 0);
    }

    // --- Atordoamento: inimigo perde o turno (DoTs já foram aplicados acima). ---
    if (currentCombatEnemy.statuses) {
        const stun = currentCombatEnemy.statuses.find(s => s.type === 'stun');
        if (stun) {
            currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.type !== 'stun');
            showNotification(`${currentCombatEnemy.name} está atordoado e perde o turno!`);
            updateCombatUI();
            setCombatButtonsState(true);
            return;
        }
    }

    // --- Chefe: desencadeia o golpe carregado telegrafado no turno anterior. ---
    if (currentCombatEnemy.charging) {
        currentCombatEnemy.charging = false;
        let dmg = Math.max(1, Math.floor(currentCombatEnemy.damage * 1.8) - getPlayerStats().defense - combatBuff('defense'));
        if (player.isDefending) {
            dmg = Math.max(1, Math.floor(dmg / 2));
            showNotification(`Você defendeu o golpe carregado! Só ${dmg} de dano.`);
            player.isDefending = false;
        } else {
            showNotification(`GOLPE CARREGADO de ${currentCombatEnemy.name}! ${dmg} de dano!`);
        }
        player.hp -= dmg;
        lungeAttack('enemy');
        applyDamageFlash(playerCombatAvatar);
        showFloatingNumber(playerCombatDisplay, dmg, 'damage');
        playSfx('hurt');
        if (player.hp <= 0) {
            player.hp = 0;
            updateCombatUI();
            setTimeout(() => endCombat(false), 1000);
        } else {
            updateCombatUI();
            setCombatButtonsState(true);
        }
        return;
    }

    // --- IA: decide a ação conforme o HP (curar / carregar / defender / atacar). ---
    const aiAction = enemyDecideAction();
    if (aiAction === 'heal') {
        const amount = Math.floor(currentCombatEnemy.maxHp * 0.2);
        currentCombatEnemy.hp = Math.min(currentCombatEnemy.maxHp, currentCombatEnemy.hp + amount);
        showFloatingNumber(enemyCombatDisplay, amount, 'heal');
        showNotification(`${currentCombatEnemy.name} conjura uma cura (+${amount} HP)!`);
        playSfx('heal');
        updateCombatUI();
        setCombatButtonsState(true);
        return;
    }
    if (aiAction === 'charge') {
        currentCombatEnemy.charging = true;
        showNotification(`${currentCombatEnemy.name} concentra energia! Defenda-se no próximo turno!`);
        playSfx('magic');
        updateCombatUI();
        setCombatButtonsState(true);
        return;
    }
    if (aiAction === 'defend') {
        currentCombatEnemy.defending = true;
        showNotification(`${currentCombatEnemy.name} assume postura defensiva!`);
        playSfx('menu');
        updateCombatUI();
        setCombatButtonsState(true);
        return;
    }
    currentCombatEnemy.defending = false;

    let damageDealt = Math.max(1, currentCombatEnemy.damage - getPlayerStats().defense - combatBuff('defense'));
    if(player.isDefending) {
        damageDealt = Math.max(1, Math.floor(damageDealt / 2));
        showNotification(`Inimigo atacou! Você defendeu e recebeu ${damageDealt} de dano.`);
        player.isDefending = false;
    } else {
        showNotification(`Inimigo atacou e causou ${damageDealt} de dano.`);
    }

    player.hp -= damageDealt;
    lungeAttack('enemy');
    applyDamageFlash(playerCombatAvatar);
    showFloatingNumber(playerCombatDisplay, damageDealt, 'damage');
    playSfx('hurt');

    // Inimigo pode infligir status ao jogador (ex.: aranha envenena).
    if (player.hp > 0 && currentCombatEnemy.inflicts && player.combatStatuses) {
        const inf = currentCombatEnemy.inflicts;
        const alreadyPoisoned = player.combatStatuses.some(s => s.type === inf.type);
        if (!alreadyPoisoned && Math.random() < (inf.chance || 1)) {
            player.combatStatuses.push({ type: inf.type, turns: inf.turns, damage: inf.damage });
            setTimeout(() => showNotification("Você foi envenenado! A cura remove o veneno."), 600);
        }
    }

    if (player.hp <= 0) {
        player.hp = 0;
        updateCombatUI();
        setTimeout(() => endCombat(false), 1000);
    } else {
        updateCombatUI();
        setCombatButtonsState(true);
    }
}
