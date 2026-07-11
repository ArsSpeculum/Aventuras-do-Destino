// --- LÓGICA DE COMBATE ---
// Parâmetros de profundidade estratégica (Fase 1).
const PLAYER_CRIT_CHANCE = 0.2;   // 20% de chance de acerto crítico
const PLAYER_CRIT_MULT = 1.7;     // multiplicador do crítico
const DEFEND_MP_GAIN = 8;         // MP recuperado ao Defender
const WEAKNESS_MULT = 1.5;        // dano mágico extra contra fraqueza elemental
const RESIST_MULT = 0.5;          // dano mágico reduzido contra resistência elemental (Fase 11)

function startCombat(enemy) {
    currentState = GameState.COMBAT;
    chasingEnemy = null;
    // Encerra qualquer diálogo aberto ao entrar em combate: se o inimigo alcança
    // o jogador durante uma conversa, a caixa de diálogo ficava presa na tela.
    if (activeNpc) { activeNpc.dialogueIndex = 0; activeNpc = null; }
    clearInterval(dialogueInterval);
    isTyping = false;
    dialogueBox.style.display = 'none';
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
        currentCombatEnemy.name = 'Elite ' + currentCombatEnemy.name;
    }
    currentCombatEnemy.statuses = [];
    currentCombatEnemy.minion = null;
    player.combatStatuses = [];
    player.combatBuffs = [];
    player.combatImbue = null;

    playerCombatAvatar.src = buildPlayerAvatar();
    playerNameText.textContent = heroName();
    enemyCombatAvatar.src = imageCache[enemy.type].src;
    enemyCombatAvatar.classList.toggle('elite-aura', !!currentCombatEnemy.elite);
    enemyNameText.textContent = currentCombatEnemy.name;
    updateCombatUI();
    setCombatButtonsState(true);
}

const STATUS_META = {
    burn: { icon: '🔥', label: 'Queimadura', cls: 'status-burn' },
    poison: { icon: '☠️', label: 'Veneno', cls: 'status-poison' },
    stun: { icon: '💫', label: 'Atordoamento', cls: 'status-stun' },
    freeze: { icon: '❄️', label: 'Congelamento', cls: 'status-freeze' },
    weaken: { icon: '⬇️', label: 'Enfraquecimento', cls: 'status-generic' }
};
// Badges com ícone para status ativos (queimadura, veneno, atordoamento...).
function statusChips(statuses) {
    if (!statuses || !statuses.length) return '';
    return statuses.map(s => {
        const m = STATUS_META[s.type] || { icon: '❓', label: s.type, cls: 'status-generic' };
        return `<span class="status-chip ${m.cls}">${m.icon} ${m.label}</span>`;
    }).join('');
}
// Soma dos enfraquecimentos ativos no inimigo (Maldição da Bruxa, Fase 16):
// reduz o dano dos ataques dele enquanto o status 'weaken' durar.
function enemyWeaken() {
    if (!currentCombatEnemy.statuses) return 0;
    return currentCombatEnemy.statuses.filter(s => s.type === 'weaken').reduce((t, s) => t + s.amount, 0);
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
// Chip da arma imbuída (Espada Flamejante): elemento + golpes restantes.
const IMBUE_ICONS = { fire: '🔥', ice: '❄️', lightning: '⚡' };
function imbueChip() {
    const imb = player.combatImbue;
    if (!imb) return '';
    return `<span class="status-chip status-burn">${IMBUE_ICONS[imb.element] || '✨'} Arma Imbuída (${imb.hits})</span>`;
}
function updateCombatUI() {
    const stats = getPlayerStats();
    const playerChips = statusChips(player.combatStatuses) + buffChips(player.combatBuffs) + imbueChip();
    playerHPText.innerHTML = `HP: ${player.hp} / ${stats.maxHp} | MP: ${player.mp} / ${player.maxMp}` + (playerChips ? `<br>${playerChips}` : '');
    playerHPBar.style.width = `${(player.hp / stats.maxHp) * 100}%`;
    const minionChip = currentCombatEnemy.minion
        ? `<span class="status-chip status-generic">\u{1F47E} ${currentCombatEnemy.minion.name}: ${currentCombatEnemy.minion.hp} HP</span>` : '';
    const enemyChips = statusChips(currentCombatEnemy.statuses) + minionChip;
    enemyHPText.innerHTML = `HP: ${currentCombatEnemy.hp} / ${currentCombatEnemy.maxHp}` + (enemyChips ? `<br>${enemyChips}` : '');
    enemyHPBar.style.width = `${(currentCombatEnemy.hp / currentCombatEnemy.maxHp) * 100}%`;
}

function endCombat(win) {
    // Chefe em 2 fases (Fase 12): zerar o HP da 1ª forma não vence o combate —
    // a forma seguinte assume, com stats/IA/fraqueza próprios. Recompensas, quests
    // e fim de jogo só valem quando a ÚLTIMA forma cai.
    if (win && currentCombatEnemy.nextPhase) {
        transformBoss(currentCombatEnemy.nextPhase);
        return;
    }
    if (win) {
        enemyCombatAvatar.classList.add('enemy-dying');
        unlockAchievement('firstBlood');
        const enemyInMap = gameMaps[player.currentMap].enemies.find(e => e.id === currentCombatEnemy.id);
        if(enemyInMap) enemyInMap.isAlive = false;

        player.gold += currentCombatEnemy.goldReward;
        player.xp += currentCombatEnemy.xpReward;
        if(currentCombatEnemy.itemDrop) player.inventory.push(currentCombatEnemy.itemDrop);
        showNotification(`Vitória! +${currentCombatEnemy.goldReward} Ouro, +${currentCombatEnemy.xpReward} XP`);
        // Devolve o ouro que o Diabrete havia roubado durante a luta.
        if (currentCombatEnemy.goldStolen) {
            player.gold += currentCombatEnemy.goldStolen;
            setTimeout(() => showNotification(`Você recuperou ${currentCombatEnemy.goldStolen} de ouro roubado!`), 500);
        }
        playSfx('victory');
        checkLevelUp();

        // Missões data-driven: condição e recompensa vêm de questData.
        // 'kill'     → derrotar um tipo de inimigo (ex.: o Golem do templo);
        // 'clearMap' → derrotar todos os inimigos de um mapa.
        // ('fetch' é tratado no diálogo do NPC — handleFetchQuest em world.js.)
        Object.keys(questData).forEach(key => {
            const q = questData[key];
            if (!player.quests || player.quests[key] !== 'active') return;
            const done =
                (q.type === 'kill' && currentCombatEnemy.type === q.target) ||
                (q.type === 'clearMap' && player.currentMap === q.map &&
                    gameMaps[q.map].enemies.every(e => !e.isAlive));
            if (done) completeQuest(key);
        });

        // Drop garantido de chefe (data-driven em enemyTypes).
        if (currentCombatEnemy.bossDrop) {
            player.inventory.push(currentCombatEnemy.bossDrop);
            if (currentCombatEnemy.bossDrop === 'crystal_sword') unlockAchievement('crystalSword');
            showNotification(`Você obteve ${allItems[currentCombatEnemy.bossDrop].name}!`);
        }

        // Fim de ato (sem encerrar o jogo): cena curta de transição — a vitória
        // sobre o Golem de Cristal fecha o Ato 1 e desperta o portal dos Picos.
        if (currentCombatEnemy.endsAct) {
            setTimeout(() => {
                enemyCombatAvatar.classList.remove('enemy-dying');
                combatScreen.style.display = 'none';
                gameCanvas.style.display = 'block';
                showGameChrome();
                currentState = GameState.ACT_SCENE;
                actOverlay.style.display = 'flex';
            }, 1200);
            return;
        }

        // Só o chefe com triggersEnding encerra o jogo (permite chefes intermediários).
        if(currentCombatEnemy.triggersEnding){
            const totalMilliseconds = Date.now() - gameStartTime;
            const totalSeconds = Math.floor(totalMilliseconds / 1000);
            const minutes = Math.floor(totalSeconds / 60);
            const seconds = totalSeconds % 60;
            // Epílogo expandido (Fase 12): considera os DOIS atos (0–7 secundárias)
            // e dá um título final por completude. clearPeaks/clearFortress não contam
            // (são obrigatórias para abrir o portal final).
            const q = player.quests || {};
            const sideKeys = ['clearRuins', 'clearSwamp', 'bringShards', 'clearCrypt', 'bringFeathers', 'bringEmbers', 'clearCitadel'];
            const sideDone = sideKeys.filter(k => q[k] === 'done').length;
            const sideTotal = sideKeys.length;
            let epilogue = `Tempo final: ${minutes}m ${seconds}s`;
            epilogue += ` — Nível ${player.level}`;
            epilogue += ` — Missões secundárias: ${sideDone}/${sideTotal}`;
            if (sideDone === sideTotal) epilogue += " — Lenda Eterna: dois atos, e nenhum segredo deixado para trás!";
            else if (sideDone >= 5) epilogue += ` — ${heroWord('Herói', 'Heroína')} de Dois Atos: o reino inteiro canta seus feitos.`;
            else if (sideDone >= 3) epilogue += " — Você explorou boa parte dos segredos do reino.";
            else epilogue += " — O reino ainda guarda segredos por explorar.";
            finalTimeText.textContent = epilogue;

            // Conquistas de fim de jogo (Fase 12).
            unlockAchievement('dawn');
            if ((player.deaths || 0) === 0) unlockAchievement('flawless');
            if (sideDone === sideTotal && player.visitedMaps && player.visitedMaps.length >= 9) unlockAchievement('completionist');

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
    showNotification(`Você foi ${heroWord('derrotado', 'derrotada')}!`);
    playSfx('defeat');
    combatScreen.style.display = 'none';
    const savedData = localStorage.getItem('adventuresOfDestinySave');
    if (savedData) {
        initGame(JSON.parse(savedData));
        // Derrota registrada APÓS recarregar (o reload substituiria o contador).
        player.deaths = (player.deaths || 0) + 1;
        // Acorda com pelo menos metade do HP para não renascer moribundo.
        player.hp = Math.max(player.hp, Math.floor(getPlayerStats().maxHp / 2));
        player.combatStatuses = [];
        setTimeout(() => showNotification("Você acorda no último ponto salvo..."), 1500);
    } else {
        initGame();
    }
}

// Chefe em 2 fases (Fase 12): troca a forma em plena tela de combate — novo nome,
// sprite, stats (reescalados pela dificuldade) e padrão de IA. O id do inimigo do
// mapa é preservado para que a morte final marque a instância certa.
function transformBoss(nextKey) {
    setCombatButtonsState(false);
    const t = enemyTypes[nextKey];
    const dm = DIFFICULTY[currentDifficulty] || DIFFICULTY.easy;
    const id = currentCombatEnemy.id;
    currentCombatEnemy = { id: id, type: nextKey, ...t };
    currentCombatEnemy.maxHp = Math.round(t.maxHp * dm.enemyHp);
    currentCombatEnemy.hp = currentCombatEnemy.maxHp;
    currentCombatEnemy.damage = Math.max(1, Math.round(t.damage * dm.enemyDmg));
    currentCombatEnemy.statuses = [];
    currentCombatEnemy.minion = null;
    currentCombatEnemy.charging = false;
    currentCombatEnemy.defending = false;
    enemyCombatAvatar.classList.add('enemy-dying');
    showNotification('A coroa cai... mas a escuridão se recompõe!', 3000);
    playSfx('defeat');
    setTimeout(() => {
        enemyCombatAvatar.classList.remove('enemy-dying');
        enemyCombatAvatar.src = imageCache[nextKey].src;
        enemyNameText.textContent = currentCombatEnemy.name;
        showNotification(`${currentCombatEnemy.name} se ergue das sombras!`, 3000);
        playSfx('magic');
        updateCombatUI();
        startPlayerTurn();
    }, 1400);
}

// Lacaio invocado (2ª fase do chefe final): intercepta os golpes do jogador até
// ser destruído — pressão para gastar turnos (ou usar magias fortes) nele.
function hitMinion(damage) {
    const m = currentCombatEnemy.minion;
    m.hp -= damage;
    showFloatingNumber(enemyCombatDisplay, damage, 'damage');
    if (m.hp <= 0) {
        currentCombatEnemy.minion = null;
        showNotification(`O ${m.name} se desfaz em fumaça!`);
    } else {
        showNotification(`O ${m.name} intercepta o golpe! ${damage} de dano nele.`);
    }
}

// Início do turno do jogador: se estiver Congelado (elemental de gelo), perde
// o turno — o gelo derrete e a vez volta ao inimigo. Senão, libera os botões.
function startPlayerTurn() {
    if (currentState !== GameState.COMBAT) return;
    const frozen = player.combatStatuses && player.combatStatuses.find(s => s.type === 'freeze');
    if (frozen) {
        player.combatStatuses = player.combatStatuses.filter(s => s.type !== 'freeze');
        showNotification(`Você está ${heroWord('congelado', 'congelada')} e perde o turno!`);
        updateCombatUI();
        setCombatButtonsState(false);
        setTimeout(enemyTurn, 1200);
        return;
    }
    setCombatButtonsState(true);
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
    // Ataque imbuído (Fase 16 — Espada Flamejante): o golpe físico ganha o elemento,
    // explorando fraqueza/resistência como uma magia. Consome 1 dos golpes imbuídos
    // (mesmo se o lacaio interceptar — o golpe foi desferido).
    const imb = player.combatImbue;
    let imbWeak = false;
    if (imb) {
        if (currentCombatEnemy.weakness === imb.element) { damage = Math.floor(damage * WEAKNESS_MULT); imbWeak = true; }
        else if (currentCombatEnemy.resist === imb.element) damage = Math.max(1, Math.floor(damage * RESIST_MULT));
        imb.hits--;
        if (imb.hits <= 0) player.combatImbue = null;
    }
    // O lacaio invocado intercepta o golpe no lugar do chefe.
    if (currentCombatEnemy.minion) {
        hitMinion(damage);
        lungeAttack('player');
        playSfx('hit');
        updateCombatUI();
        setTimeout(enemyTurn, 1000);
        return;
    }
    if (currentCombatEnemy.defending) { damage = Math.max(1, Math.floor(damage / 2)); currentCombatEnemy.defending = false; }

    currentCombatEnemy.hp -= damage;
    lungeAttack('player');
    applyDamageFlash(enemyCombatAvatar);
    showFloatingNumber(enemyCombatDisplay, damage, isCrit ? 'crit' : 'damage');
    if (isCrit) {
        showNotification(`Acerto crítico! ${damage} de dano!`);
        playSfx('crit');
    } else if (imbWeak) {
        showNotification(`O golpe imbuído explora a fraqueza! ${damage} de dano!`);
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
        showNotification("Você segura firme a guarda!");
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
            // Só a RESISTÊNCIA (▽) é sinalizada — os NPCs já a telegrafam e errar nela
            // frustra. Fraquezas ficam para o jogador descobrir (sem ★ de graça);
            // o feedback de "explora a fraqueza!" ao acertar é a recompensa da atenção.
            if (spell.element && currentCombatEnemy.resist === spell.element) {
                label += ' ▽';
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
        let damage = spell.damage + getPlayerStats().magicPower;
        const isWeak = spell.element && currentCombatEnemy.weakness === spell.element;
        // Resistência elemental (Fase 11): contraparte da fraqueza — o elemento
        // "certo" contra um inimigo resistente causa metade do dano.
        const isResisted = spell.element && currentCombatEnemy.resist === spell.element;
        if (isWeak) damage = Math.floor(damage * WEAKNESS_MULT);
        else if (isResisted) damage = Math.max(1, Math.floor(damage * RESIST_MULT));
        // O lacaio intercepta também as magias (sem fraqueza/resistência própria) —
        // EXCETO as de área (aoe), que atingem o lacaio E seguem até o chefe.
        if (currentCombatEnemy.minion) {
            hitMinion(damage);
            if (!spell.aoe) {
                lungeAttack('player');
                updateCombatUI();
                setTimeout(enemyTurn, 1000);
                return;
            }
        }
        if (currentCombatEnemy.defending) { damage = Math.max(1, Math.floor(damage / 2)); currentCombatEnemy.defending = false; }
        currentCombatEnemy.hp -= damage;
        lungeAttack('player');
        applyDamageFlash(enemyCombatAvatar);
        showFloatingNumber(enemyCombatDisplay, damage, isWeak ? 'crit' : 'damage');
        // Roubo de vida (Fase 16 — Instinto Predador): cura uma fração do dano causado.
        if (spell.lifesteal) {
            const healed = Math.min(getPlayerStats().maxHp - player.hp, Math.floor(damage * spell.lifesteal));
            if (healed > 0) {
                player.hp += healed;
                showFloatingNumber(playerCombatDisplay, healed, 'heal');
            }
        }
        if (isWeak) {
            showNotification(`${spell.name} explora a fraqueza! ${damage} de dano!`);
        } else if (isResisted) {
            showNotification(`${currentCombatEnemy.name} resiste! Só ${damage} de dano.`);
        } else {
            showNotification(`Você usou ${spell.name} e causou ${damage} de dano!`);
        }
        // Imbuição (Fase 16 — Espada Flamejante): carrega a arma com o elemento.
        if (spell.imbue) {
            player.combatImbue = { element: spell.imbue.element, hits: spell.imbue.hits };
            const el = { fire: 'fogo', ice: 'gelo', lightning: 'raio' }[spell.imbue.element] || spell.imbue.element;
            setTimeout(() => showNotification(`Sua arma se imbui de ${el}! Vale pelos próximos ${spell.imbue.hits} ataques.`), 600);
        }
        // Maldição (Fase 16): enfraquece os ataques do inimigo por alguns turnos.
        if (spell.debuff && currentCombatEnemy.statuses && currentCombatEnemy.hp > 0) {
            currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.type !== 'weaken');
            currentCombatEnemy.statuses.push({ type: 'weaken', amount: spell.debuff.amount, turns: spell.debuff.turns });
            setTimeout(() => showNotification(`A maldição drena a força de ${currentCombatEnemy.name}! Ataque -${spell.debuff.amount}.`), 600);
        }
        // Aplica status (queimadura, atordoamento...) ao inimigo, respeitando chance.
        if (spell.status && currentCombatEnemy.statuses && currentCombatEnemy.hp > 0) {
            const st = spell.status;
            const chance = st.chance != null ? st.chance : 1;
            const immune = (st.type === 'stun' || st.type === 'freeze') && currentCombatEnemy.isBoss; // chefe não atordoa nem congela
            if (!immune && Math.random() < chance) {
                currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.type !== st.type);
                currentCombatEnemy.statuses.push({ ...st });
                const word = st.type === 'burn' ? 'está em chamas!' : (st.type === 'stun' ? 'cambaleia e perderá o turno!' : (st.type === 'freeze' ? 'congela — vai perder o turno!' : 'sofre um efeito!'));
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
    if (e.canSummon && !e.minion && Math.random() < 0.35) return 'summon';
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
            else if (st.type === 'weaken') st.turns--; // expira, mas ainda vale para o ataque deste turno
        });
        // weaken fica até turns < 0: o tique acontece ANTES do ataque do inimigo, então
        // remover em 0 roubaria o último turno prometido pela Maldição.
        currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.type === 'weaken' ? s.turns >= 0 : s.turns > 0);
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

    // Tique de status do jogador (DoTs: veneno E queimadura da salamandra causam
    // dano por turno). Genérico: qualquer status com `damage` conta. O congelamento
    // (sem damage) não entra aqui — é consumido em startPlayerTurn.
    if (player.combatStatuses && player.combatStatuses.length) {
        let poisonTotal = 0;
        player.combatStatuses.forEach(st => {
            if (st.damage) { player.hp -= st.damage; poisonTotal += st.damage; st.turns--; }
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
        const stun = currentCombatEnemy.statuses.find(s => s.type === 'stun' || s.type === 'freeze');
        if (stun) {
            currentCombatEnemy.statuses = currentCombatEnemy.statuses.filter(s => s.type !== stun.type);
            showNotification(stun.type === 'freeze'
                ? `O gelo prende ${currentCombatEnemy.name} — turno perdido!`
                : `${currentCombatEnemy.name} cambaleia e perde o turno!`);
            updateCombatUI();
            startPlayerTurn();
            return;
        }
    }

    // --- Chefe: desencadeia o golpe carregado telegrafado no turno anterior. ---
    if (currentCombatEnemy.charging) {
        currentCombatEnemy.charging = false;
        let dmg = Math.max(1, Math.floor((currentCombatEnemy.damage - enemyWeaken()) * 1.8) - getPlayerStats().defense - combatBuff('defense'));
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
            startPlayerTurn();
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
        startPlayerTurn();
        return;
    }
    if (aiAction === 'summon') {
        const dm = DIFFICULTY[currentDifficulty] || DIFFICULTY.easy;
        currentCombatEnemy.minion = { name: 'Lacaio do Vazio', hp: Math.round(60 * dm.enemyHp) };
        showNotification(`${currentCombatEnemy.name} invoca um Lacaio do Vazio! Ele intercepta seus golpes!`, 3000);
        playSfx('magic');
        updateCombatUI();
        startPlayerTurn();
        return;
    }
    if (aiAction === 'charge') {
        currentCombatEnemy.charging = true;
        showNotification(`${currentCombatEnemy.name} concentra energia! Defenda-se no próximo turno!`);
        playSfx('magic');
        updateCombatUI();
        startPlayerTurn();
        return;
    }
    if (aiAction === 'defend') {
        currentCombatEnemy.defending = true;
        showNotification(`${currentCombatEnemy.name} assume postura defensiva!`);
        playSfx('menu');
        updateCombatUI();
        startPlayerTurn();
        return;
    }
    currentCombatEnemy.defending = false;

    let damageDealt = Math.max(1, currentCombatEnemy.damage - enemyWeaken() - getPlayerStats().defense - combatBuff('defense'));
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

    // Diabrete (Fase 11): rouba ouro ao acertar; acumulado em goldStolen e
    // devolvido ao derrotá-lo (em endCombat). Se ele fugir/vencer, o ouro se perde.
    if (currentCombatEnemy.stealsGold && player.gold > 0) {
        const stolen = Math.min(currentCombatEnemy.stealsGold, player.gold);
        player.gold -= stolen;
        currentCombatEnemy.goldStolen = (currentCombatEnemy.goldStolen || 0) + stolen;
        setTimeout(() => showNotification(`${currentCombatEnemy.name} rouba ${stolen} de ouro!`), 400);
    }

    // Inimigo pode infligir status ao jogador (ex.: aranha envenena, elemental congela).
    if (player.hp > 0 && currentCombatEnemy.inflicts && player.combatStatuses) {
        const inf = currentCombatEnemy.inflicts;
        const alreadyHasIt = player.combatStatuses.some(s => s.type === inf.type);
        if (!alreadyHasIt && Math.random() < (inf.chance || 1)) {
            player.combatStatuses.push({ type: inf.type, turns: inf.turns, damage: inf.damage });
            const inflictMsgs = {
                poison: `Você foi ${heroWord('envenenado', 'envenenada')}! A cura remove o veneno.`,
                freeze: `Você foi ${heroWord('congelado', 'congelada')}! Perderá o próximo turno.`,
                burn: "Você está em chamas! Vai queimar por alguns turnos."
            };
            setTimeout(() => showNotification(inflictMsgs[inf.type] || "Você sofre um efeito!"), 600);
        }
    }

    if (player.hp <= 0) {
        player.hp = 0;
        updateCombatUI();
        setTimeout(() => endCombat(false), 1000);
    } else {
        updateCombatUI();
        startPlayerTurn();
    }
}
