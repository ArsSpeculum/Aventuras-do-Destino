// --- MUNDO, MOVIMENTO E INTERAÇÃO ---
// `mover` (opcional) é o enemyTypes[...] de quem está se movendo — usado para dar
// exceções de terreno: `flies` (voa/escala, ignora paredes) e `amphibious` (também
// anda sobre água). Sem `mover` (jogador, ou checagem de linha de visão) valem as
// regras normais de chão.
function isWalkable(x, y, mover) {
    const layout = gameMaps[player.currentMap].layout;
    const mapX = Math.floor(x / TILE_SIZE);
    const mapY = Math.floor(y / TILE_SIZE);
    if (mapY < 0 || mapY >= layout.length || mapX < 0 || mapX >= layout[0].length) return false;
    const tile = layout[mapY][mapX];
    if (mover && mover.flies) return true;
    if (tile === 'G' || tile === 'F' || tile === 'c' || tile === 'k') return true;
    if (tile === 'W' && mover && mover.amphibious) return true;
    return false;
}

function typeWriter(text) {
    isTyping = true;
    dialoguePrompt.style.display = 'none';
    let i = 0;
    dialogueText.textContent = "";
    clearInterval(dialogueInterval);
    dialogueInterval = setInterval(() => {
        if (i < text.length) {
            dialogueText.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(dialogueInterval);
            isTyping = false;
            dialoguePrompt.style.display = 'block';
        }
    }, 40);
}

function updateForestDialogue(npc) {
    const q = player.quests || {};
    const golemDone = q.defeatGolem === 'done';
    const ruinsDone = q.clearRuins === 'done';
    const lines = [];
    if (golemDone && ruinsDone) {
        lines.push("Você é uma lenda, aventureiro!");
        lines.push("Só falta o maior desafio: a Espada de Cristal aguarda na Caverna de Cristal, além do templo.");
    } else {
        lines.push("Saudações, aventureiro!");
        if (!golemDone) lines.push("O Golem de Pedra ainda guarda o templo a leste, pelo portal roxo. Lembre-se: ele teme o gelo.");
        else lines.push("O templo está livre graças a você!");
        if (!ruinsDone) lines.push("E as Ruínas Antigas, no canto noroeste, ainda guardam um tesouro entre golens.");
        else lines.push("As Ruínas Antigas estão em paz. Bom trabalho!");
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// Missão de buscar item: o Pedreiro pede Fragmentos de Pedra (drop dos golens).
// Constrói a fala dinamicamente e faz a entrega quando o jogador tem o bastante.
function updateMasonDialogue(npc) {
    const SHARDS_NEEDED = 3;
    player.quests = player.quests || {};
    const have = player.inventory.filter(i => i === 'rock_shard').length;
    const lines = [];

    if (player.quests.bringShards === 'done') {
        lines.push("Os fragmentos que trouxeste reforçaram nossas muralhas. O reino te deve uma, herói!");
    } else if (have >= SHARDS_NEEDED) {
        for (let n = 0; n < SHARDS_NEEDED; n++) {
            const idx = player.inventory.indexOf('rock_shard');
            if (idx > -1) player.inventory.splice(idx, 1);
        }
        player.quests.bringShards = 'done';
        player.gold += 150;
        player.inventory.push('small_potion', 'mana_potion', 'mana_potion');
        updateHUD();
        playSfx('pickup');
        lines.push("Trouxeste os 3 Fragmentos de Pedra! Magnífico!");
        lines.push("Aceita esta recompensa: 150 de ouro e um bom suprimento de poções.");
    } else {
        if (player.quests.bringShards !== 'active') player.quests.bringShards = 'active';
        lines.push("Sou o pedreiro da vila. Preciso de 3 Fragmentos de Pedra para reerguer nossas muralhas.");
        lines.push("Os golens de pedra os deixam cair ao serem derrotados — no templo a leste e nas Ruínas Antigas.");
        lines.push(`Você tem ${have} de 3 fragmentos. Volte quando tiver os três!`);
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// Prepara a fala do NPC conforme o papel antes de abrir o diálogo.
function prepareNpcDialogue(npc) {
    if (npc.role === 'sage') updateForestDialogue(npc);
    else if (npc.role === 'mason') updateMasonDialogue(npc);
}

function handleDialogue() {
    const npc = activeNpc;
    if (!npc) { dialogueBox.style.display = 'none'; currentState = GameState.ROAMING; return; }
    if (isTyping) {
        clearInterval(dialogueInterval);
        dialogueText.textContent = npc.dialogue[npc.dialogueIndex - 1];
        isTyping = false;
        dialoguePrompt.style.display = 'block';
        return;
    }
    if (npc.dialogueIndex < npc.dialogue.length) {
        typeWriter(npc.dialogue[npc.dialogueIndex]);
        npc.dialogueIndex++;
    } else {
        dialogueBox.style.display = 'none';
        currentState = GameState.ROAMING;
        npc.dialogueIndex = 0;
    }
}

// Colisão genérica de caixa, usada pelo herói e pelos inimigos.
function boxCanMoveTo(x, y, size, mover) {
    const inner = size - 16;
    const offset = 8;
    return isWalkable(x + offset, y + offset, mover) &&
           isWalkable(x + inner, y + offset, mover) &&
           isWalkable(x + offset, y + inner, mover) &&
           isWalkable(x + inner, y + inner, mover);
}
function canMoveTo(x, y) {
    return boxCanMoveTo(x, y, player.size);
}

function handleInput() {
    if (currentState === GameState.ROAMING) {
        const speed = 4;
        let moveX = 0;
        let moveY = 0;

        if (keys['arrowup'] || keys['w']) moveY -= speed;
        if (keys['arrowdown'] || keys['s']) moveY += speed;
        if (keys['arrowleft'] || keys['a']) moveX -= speed;
        if (keys['arrowright'] || keys['d']) moveX += speed;

        if (moveX !== 0) {
            if (canMoveTo(player.x + moveX, player.y)) {
                player.x += moveX;
            }
        }
        if (moveY !== 0) {
            if (canMoveTo(player.x, player.y + moveY)) {
                player.y += moveY;
            }
        }

        const mapData = gameMaps[player.currentMap];
        if (keys['enter']) {
            keys['enter'] = false;

            const playerTileX = Math.floor((player.x + player.size / 2) / TILE_SIZE);
            const playerTileY = Math.floor((player.y + player.size / 2) / TILE_SIZE);
            const adjacentTiles = [
                {x: playerTileX, y: playerTileY - 1}, {x: playerTileX, y: playerTileY + 1},
                {x: playerTileX - 1, y: playerTileY}, {x: playerTileX + 1, y: playerTileY}
            ];

            for(const tilePos of adjacentTiles) {
                if (tilePos.y >= 0 && tilePos.y < mapData.layout.length && tilePos.x >= 0 && tilePos.x < mapData.layout[0].length) {
                    const tileChar = mapData.layout[tilePos.y][tilePos.x];
                    if (tileChar === 'P' || tileChar === 'E') {
                        const exit = (mapData.exits || {})[tileChar];
                        if (exit) {
                            player.currentMap = exit.map;
                            player.x = TILE_SIZE * exit.x;
                            player.y = TILE_SIZE * exit.y;
                            player.visitedMaps = player.visitedMaps || [];
                            if (!player.visitedMaps.includes(exit.map)) player.visitedMaps.push(exit.map);
                            updateRegionMusic();
                            if (exit.notify) showNotification(exit.notify);
                            autoSave();
                            return;
                        }
                    }
                }
            }

            const npcs = mapData.npcs || [];
            for (const npc of npcs) {
                const npcDist = Math.hypot(player.x - npc.x, player.y - npc.y);
                if (npcDist < TILE_SIZE * 1.5) {
                    if (npc.type === 'vendor') {
                        currentState = GameState.SHOP;
                        shopScreen.style.display = 'flex';
                        renderShop();
                    } else {
                        prepareNpcDialogue(npc);
                        activeNpc = npc;
                        currentState = GameState.DIALOGUE;
                        dialogueBox.style.display = 'block';
                        handleDialogue();
                    }
                    break;
                }
            }
            const chests = mapData.chests || [];
            chests.forEach(chest => {
                if (!chest.isOpen) {
                    const chestDist = Math.hypot(player.x - chest.x, player.y - chest.y);
                    if (chestDist < TILE_SIZE * 1.5) {
                        chest.isOpen = true;
                        playSfx('pickup');
                        if (chest.gold) {
                            player.gold += chest.gold;
                            showNotification(`Você encontrou ${chest.gold} de Ouro!`);
                        }
                        if (chest.item) {
                            player.inventory.push(chest.item);
                            showNotification(`Você encontrou ${allItems[chest.item].name}!`);
                        }
                        updateHUD();
                    }
                }
            });
        }

        if (!chasingEnemy) {
            mapData.enemies.forEach(enemy => {
                if (enemy.isAlive && !(enemy.fledUntil && Date.now() < enemy.fledUntil)) {
                    const enemyInfo = enemyTypes[enemy.type];
                    const enemyDist = Math.hypot(player.x - enemy.x, player.y - enemy.y);
                    if (enemyDist < enemyInfo.aggroRadius) {
                        // Terrestres só engatam perseguição com linha de visão livre —
                        // senão "veem" o jogador através de uma parede que não conseguem
                        // atravessar e ficam presos. Voadores não têm essa restrição.
                        const canSee = enemyInfo.flies || hasLineOfSight(
                            player.x + player.size / 2, player.y + player.size / 2,
                            enemy.x + TILE_SIZE / 2, enemy.y + TILE_SIZE / 2
                        );
                        if (canSee) chasingEnemy = enemy;
                    }
                }
            });
        }

        if (keys['i']) {
            currentState = GameState.INVENTORY;
            renderInventory();
            inventoryScreen.style.display = 'flex';
            keys['i'] = false;
        }
        if (keys['c']) {
            currentState = GameState.STATUS;
            renderStatusScreen();
            statusScreen.style.display = 'flex';
            keys['c'] = false;
        }
        if (keys['q']) {
            currentState = GameState.JOURNAL;
            renderJournal();
            journalScreen.style.display = 'flex';
            keys['q'] = false;
        }
         if (keys['p']) {
            saveGame();
            keys['p'] = false;
        }
        if (keys['escape']) {
            currentState = GameState.PAUSE;
            pauseOverlay.style.display = 'flex';
            keys['escape'] = false;
        }
    } else if (currentState === GameState.DIALOGUE) {
        if (keys['enter']) {
            handleDialogue();
            keys['enter'] = false;
        }
    } else if (currentState === GameState.INVENTORY || currentState === GameState.SHOP) {
        if (keys['escape'] || (currentState === GameState.INVENTORY && keys['i'])) {
            inventoryScreen.style.display = 'none';
            shopScreen.style.display = 'none';
            currentState = GameState.ROAMING;
            keys['i'] = false;
            keys['escape'] = false;
        }
    } else if (currentState === GameState.STATUS) {
        if (keys['escape'] || keys['c']) {
            statusScreen.style.display = 'none';
            currentState = GameState.ROAMING;
            keys['c'] = false;
            keys['escape'] = false;
        }
    } else if (currentState === GameState.JOURNAL) {
        if (keys['escape'] || keys['q']) {
            journalScreen.style.display = 'none';
            currentState = GameState.ROAMING;
            keys['q'] = false;
            keys['escape'] = false;
        }
    } else if (currentState === GameState.PAUSE) {
        if (keys['escape']) {
            pauseOverlay.style.display = 'none';
            currentState = GameState.ROAMING;
            keys['escape'] = false;
        }
    }
}

// Linha de visão em linha reta entre dois pontos (amostragem a cada meio tile).
// Usada para não deixar inimigos terrestres perseguirem "através" de uma parede
// que eles não conseguem contornar (ficariam presos, visíveis, sem alcançar o jogador).
function hasLineOfSight(x1, y1, x2, y2) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.ceil(dist / (TILE_SIZE / 2)));
    for (let i = 1; i < steps; i++) {
        const t = i / steps;
        if (!isWalkable(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t)) return false;
    }
    return true;
}

function moveChasingEnemy() {
    if (!chasingEnemy || !chasingEnemy.isAlive) {
        chasingEnemy = null;
        return;
    }

    const enemyInfo = enemyTypes[chasingEnemy.type];
    const dx = player.x - chasingEnemy.x;
    const dy = player.y - chasingEnemy.y;
    const distance = Math.hypot(dx, dy);

    if (distance < TILE_SIZE * 0.8) {
        startCombat(chasingEnemy);
        return;
    }

    if (distance > enemyInfo.aggroRadius * 1.5) {
        chasingEnemy = null;
        return;
    }

    // Terrestres desistem se perderem a linha de visão (voadores nunca perdem, já
    // que atravessam qualquer obstáculo mesmo).
    if (!enemyInfo.flies && !hasLineOfSight(
        player.x + player.size / 2, player.y + player.size / 2,
        chasingEnemy.x + TILE_SIZE / 2, chasingEnemy.y + TILE_SIZE / 2
    )) {
        chasingEnemy = null;
        return;
    }

    const moveX = (dx / distance) * enemyInfo.speed;
    const moveY = (dy / distance) * enemyInfo.speed;
    // Respeita paredes (com exceções de terreno do próprio inimigo); eixos separados
    // deixam o inimigo deslizar ao longo delas.
    if (boxCanMoveTo(chasingEnemy.x + moveX, chasingEnemy.y, TILE_SIZE, enemyInfo)) chasingEnemy.x += moveX;
    if (boxCanMoveTo(chasingEnemy.x, chasingEnemy.y + moveY, TILE_SIZE, enemyInfo)) chasingEnemy.y += moveY;
}

// --- LOOP PRINCIPAL DO JOGO ---
function gameLoop() {
    if (currentState !== GameState.END) {
        handleInput();

        if (currentState === GameState.ROAMING || currentState === GameState.DIALOGUE) {
            if(chasingEnemy) {
                moveChasingEnemy();
            }
            ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
            drawMap();
            updateFog();
            drawNPCs();
            drawEnemies();
            drawChests();
            drawPlayer();
            drawFog();
            if (minimapEnabled) drawMinimap();
            updateHUD();
        }
    }
    requestAnimationFrame(gameLoop);
}
