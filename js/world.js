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
    if (tile === 'G' || tile === 'F' || tile === 'c' || tile === 'k' || tile === 's' || tile === 'o' || tile === 't' || tile === 'm') return true;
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

// O jogador "tem" um item se ele está no inventário ou equipado em qualquer slot.
function playerHasItem(key) {
    if (player.inventory && player.inventory.includes(key)) return true;
    return Object.values(player.equipment || {}).includes(key);
}

function updateForestDialogue(npc) {
    const q = player.quests || {};
    const golemDone = q.defeatGolem === 'done';
    const ruinsDone = q.clearRuins === 'done';
    const lines = [];
    if (playerHasItem('crystal_sword')) {
        lines.push("A Espada de Cristal... então as lendas eram verdadeiras!");
        lines.push(`Sinto um frio estranho vindo da Caverna. Dizem que a espada desperta portais antigos... Cuidado nas alturas, ${heroWord('herói', 'heroína')}.`);
    } else if (golemDone && ruinsDone) {
        lines.push(`Você é uma lenda, ${heroWord('aventureiro', 'aventureira')}!`);
        lines.push("Só falta o maior desafio: a Espada de Cristal aguarda na Caverna de Cristal, além do templo.");
    } else {
        lines.push(`Saudações, ${heroWord('aventureiro', 'aventureira')}!`);
        if (!golemDone) lines.push("O Golem de Pedra ainda guarda o templo a leste, pelo portal roxo. Lembre-se: ele teme o gelo.");
        else lines.push("O templo está livre graças a você!");
        if (!ruinsDone) lines.push("E as Ruínas Antigas, no canto noroeste, ainda guardam um tesouro entre golens.");
        else lines.push("As Ruínas Antigas estão em paz. Bom trabalho!");
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// Missão de buscar item (padrão genérico, data-driven via questData):
// checa a quantidade no inventário, consome os itens e conclui via completeQuest,
// que aplica a recompensa definida em questData[questKey].reward.
// Retorna: 'done' (já entregue antes), 'delivered' (entrega agora) ou o nº que o jogador tem.
function handleFetchQuest(questKey) {
    const q = questData[questKey];
    player.quests = player.quests || {};
    if (player.quests[questKey] === 'done') return 'done';
    const have = player.inventory.filter(i => i === q.item).length;
    if (have >= q.amount) {
        for (let n = 0; n < q.amount; n++) {
            const idx = player.inventory.indexOf(q.item);
            if (idx > -1) player.inventory.splice(idx, 1);
        }
        completeQuest(questKey);
        playSfx('pickup');
        return 'delivered';
    }
    if (player.quests[questKey] !== 'active') player.quests[questKey] = 'active';
    return have;
}

// O Pedreiro pede 3 Fragmentos de Pedra (drop dos golens).
function updateMasonDialogue(npc) {
    const result = handleFetchQuest('bringShards');
    const lines = [];
    if (result === 'done') {
        lines.push("Os fragmentos que você trouxe reforçaram nossas muralhas. O reino te deve uma!");
    } else if (result === 'delivered') {
        lines.push("Você trouxe os 3 Fragmentos de Pedra! Magnífico!");
        lines.push("Aceite esta recompensa: 150 de ouro e um bom suprimento de poções.");
    } else {
        lines.push("Sou o pedreiro da vila. Preciso de 3 Fragmentos de Pedra para reerguer nossas muralhas.");
        lines.push("Os golens de pedra os deixam cair ao serem derrotados — no templo a leste e nas Ruínas Antigas.");
        lines.push(`Você tem ${result} de 3 fragmentos. Volte quando tiver os três!`);
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// O Eremita da Montanha: lore do Ato 2, dicas de fraqueza e a missão das Penas.
function updateHermitDialogue(npc) {
    const result = handleFetchQuest('bringFeathers');
    const q = player.quests || {};
    const lines = [];
    if (result === 'delivered') {
        lines.push("As três penas! Com elas costuro meu manto contra o inverno eterno.");
        lines.push("Toma: 200 de ouro e este Talismã Gélido. Ele aguça a magia de quem suporta seu frio.");
    } else if (result === 'done') {
        lines.push("Meu manto está pronto, graças a ti. O vento já não morde tanto.");
        if (q.clearPeaks === 'done') lines.push("Os Picos respiram em paz... mas sentes esse calor? A leste, um portal ardente pulsa entre o gelo. Lá dentro é uma fortaleza de fogo. Isto ainda não acabou.");
        else lines.push(`Ainda ouço uivos e gritos lá fora. Purifica estes picos, ${heroWord('herói', 'heroína')}. E cuidado com aquele portal quente a leste — só te aproximes dele quando estiveres a postos.`);
    } else {
        lines.push("Um vivo, aqui em cima? Então a Espada de Cristal escolheu bem.");
        lines.push("Vivo nestes picos desde que o portal adormeceu. O gelo trouxe criaturas: lobos brancos, harpias e elementais nascidos do próprio frio.");
        lines.push("Escuta bem: o fogo derrete lobos e elementais. Já as harpias, só um bom raio derruba do céu.");
        lines.push("Cuidado com os elementais — o toque deles congela até a alma, e um corpo congelado não luta.");
        lines.push(`E se me trouxeres 3 Penas de Harpia, te pago bem. Tens ${result} de 3.`);
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// O Ferreiro da Fortaleza: forja (loja avançada), lore do Ato 2 e a missão das Brasas.
function updateSmithDialogue(npc) {
    const result = handleFetchQuest('bringEmbers');
    const q = player.quests || {};
    const lines = [];
    if (result === 'delivered') {
        lines.push("Três Brasas Eternas! Com elas reacendo a forja rúnica que julgava perdida.");
        lines.push("Toma: 300 de ouro e este Amuleto de Brasa. A chama nele aguça a magia de quem a domina.");
    } else if (result === 'done') {
        lines.push("A forja arde de novo graças às tuas brasas.");
        if (q.clearFortress === 'done') lines.push("Silenciaste o Senhor das Chamas... mas escuta: além daqui há uma cidadela onde o crepúsculo nunca acaba. O portal selado fica na parede sul, atrás do salão do Senhor — e só se abre para quem pacificou os Picos E esta Fortaleza. É lá que tudo termina.");
        else lines.push("Cuidado com o Senhor das Chamas, lá no fundo. O fogo o alimenta — leva gelo, ou o Terremoto, contra ele.");
    } else {
        lines.push("Gente de carne e osso, na minha fortaleza de fogo? Curioso.");
        lines.push("Fui ferreiro de reis antes que as chamas tomassem tudo. Ainda forjo, e ainda vendo — dá uma olhada nas minhas mercadorias.");
        lines.push("Aqui o fogo não fere quem o domina: as salamandras e o Senhor das Chamas RESISTEM ao fogo. Contra eles, gelo, raio ou o bom e velho Terremoto.");
        lines.push("Cuidado com os diabretes: eles roubam teu ouro e fogem rindo — mas devolvem tudo se caírem.");
        lines.push(`Se me trouxeres 3 Brasas Eternas (as salamandras as guardam), forjo-te algo especial. Tens ${result} de 3.`);
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// A Guardiã do Crepúsculo: última voz amiga antes do trono — lore e dicas do chefe final.
function updateWardenDialogue(npc) {
    const q = player.quests || {};
    const lines = [];
    if (q.clearCitadel === 'done') {
        lines.push(`O crepúsculo se desfez... A aurora voltou ao reino, e eu posso enfim descansar. Obrigada, ${heroWord('herói', 'heroína')}.`);
    } else {
        lines.push("Então alguém atravessou o fogo e o gelo... Eu guardava esta cidadela quando ainda havia dia.");
        lines.push("O Rei do Crepúsculo drena a luz do reino deste trono, no fundo do labirinto. As sombras que ele criou temem o FOGO; os cavaleiros, o RAIO; os magos do vazio, o GELO.");
        lines.push("E escuta bem: quando o Rei cair, NÃO baixes a guarda. O que o move não morre com o corpo — e a segunda forma teme o fogo, não o raio.");
        lines.push("Se ele invocar lacaios, derruba-os depressa. Ou varre tudo com uma magia que nada resiste.");
    }
    npc.dialogue = lines;
    npc.dialogueIndex = 0;
}

// Prepara a fala do NPC conforme o papel antes de abrir o diálogo.
function prepareNpcDialogue(npc) {
    if (npc.role === 'sage') updateForestDialogue(npc);
    else if (npc.role === 'mason') updateMasonDialogue(npc);
    else if (npc.role === 'hermit') updateHermitDialogue(npc);
    else if (npc.role === 'smith') updateSmithDialogue(npc);
    else if (npc.role === 'warden') updateWardenDialogue(npc);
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
        npc.dialogueIndex = 0;
        // NPC que também é lojista (ex.: Ferreiro): ao fim da fala, abre a loja.
        if (npc.opensShop) {
            currentState = GameState.SHOP;
            shopScreen.style.display = 'flex';
            renderShop();
        } else {
            currentState = GameState.ROAMING;
        }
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
                    // Qualquer char registrado em exits é um portal (P, E, Q...).
                    const exit = (mapData.exits || {})[tileChar];
                    if (exit) {
                        // Portal trancado: exige um item no inventário ou equipado.
                        if (exit.requires && !playerHasItem(exit.requires)) {
                            showNotification(exit.requireMsg || 'O portal está adormecido...', 3500);
                            return;
                        }
                        // Portal selado por missões (Fase 12): só abre com todas concluídas.
                        if (exit.requiresQuests && !exit.requiresQuests.every(k => player.quests && player.quests[k] === 'done')) {
                            showNotification(exit.requireMsg || 'O portal está selado...', 3500);
                            return;
                        }
                        player.currentMap = exit.map;
                        player.x = TILE_SIZE * exit.x;
                        player.y = TILE_SIZE * exit.y;
                        player.visitedMaps = player.visitedMaps || [];
                        if (!player.visitedMaps.includes(exit.map)) player.visitedMaps.push(exit.map);
                        // Missão ativada ao entrar pela primeira vez (ex.: clearPeaks).
                        player.quests = player.quests || {};
                        if (exit.activateQuest && player.quests[exit.activateQuest] !== 'done') {
                            player.quests[exit.activateQuest] = 'active';
                        }
                        // Conquista de chegada data-driven (campo `achievement` no exit).
                        if (exit.achievement) unlockAchievement(exit.achievement);
                        updateRegionMusic();
                        if (exit.notify) showNotification(exit.notify);
                        autoSave();
                        return;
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
