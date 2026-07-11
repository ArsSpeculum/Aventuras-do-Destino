// --- INICIALIZAÇÃO E SAVE/LOAD ---
const SAVE_VERSION = 2;

function createNewPlayer() {
    return {
        x: TILE_SIZE * 2, y: TILE_SIZE * 2, size: TILE_SIZE,
        heroId: (typeof selectedHero !== 'undefined' ? selectedHero : 'hero'),
        hp: 100, baseMaxHp: 100, mp: 30, maxMp: 30, baseDamage: 5, baseDefense: 0, level: 1, xp: 0,
        xpToNextLevel: 50, gold: 20, isDefending: false, magicPower: 0, deaths: 0,
        inventory: ['small_potion', 'wooden_sword'],
        spells: (typeof selectedHero !== 'undefined' && selectedHero === 'heroine')
            ? ['flameblade', 'herbs'] : ['fireball', 'heal'],
        skillChoices: {},
        equipment: { weapon: null, armor: null, accessory: null },
        quests: { defeatGolem: 'active', clearRuins: 'active', clearSwamp: 'active', clearCrypt: 'active' },
        achievements: [],
        visitedMaps: ['forest'],
        currentMap: 'forest'
    };
}

// Mescla o player salvo sobre os padrões atuais: assim saves antigos ganham campos
// novos (ex.: novas quests/slots) sem quebrar, em vez de carregar "cru".
function mergeSavedPlayer(saved) {
    const base = createNewPlayer();
    const merged = Object.assign(base, saved);
    merged.equipment = Object.assign({ weapon: null, armor: null, accessory: null }, saved.equipment);
    merged.quests = Object.assign(createNewPlayer().quests, saved.quests);
    merged.skillChoices = saved.skillChoices || {};
    // Saves antigos (sem heroId) são sempre do Herói — não herdam o seletor da tela de título.
    merged.heroId = saved.heroId || 'hero';
    return merged;
}

function initGame(savedData = null) {
    gameSessionId++; // invalida timers pendentes (ex.: escolha de habilidade) de uma partida anterior
    fogExplored = {}; // limpa a memória de exploração (névoa) ao (re)iniciar
    if (savedData) {
        player = mergeSavedPlayer(savedData.player);
        if (savedData.difficulty) currentDifficulty = savedData.difficulty;
        gameStartTime = savedData.gameStartTime || Date.now();
        // Restaura o mundo casando por id (não por índice): adicionar/reordenar
        // inimigos e baús em atualizações não corrompe saves antigos.
        for (const mapName in gameMaps) {
            const st = savedData.worldState && savedData.worldState[mapName];
            (gameMaps[mapName].enemies || []).forEach(enemy => {
                const s = st && (st.enemies || []).find(x => x.id === enemy.id);
                enemy.isAlive = s ? s.isAlive : true;
            });
            (gameMaps[mapName].chests || []).forEach(chest => {
                const s = st && (st.chests || []).find(x => x.id === chest.id);
                chest.isOpen = s ? s.isOpen : false;
            });
        }
    } else {
        gameStartTime = Date.now();
        player = createNewPlayer();
        for (const mapName in gameMaps) {
            if(gameMaps[mapName].enemies) gameMaps[mapName].enemies.forEach(e => e.isAlive = true);
            if (gameMaps[mapName].chests) gameMaps[mapName].chests.forEach(c => c.isOpen = false);
        }
    }

    titleScreen.style.display = 'none';
    endScreen.style.display = 'none';
    gameCanvas.style.display = 'block';
    showGameChrome();
    currentState = GameState.ROAMING;

    if (!gameLoop.running) {
        gameLoop.running = true;
        gameLoop();
    }

    updateRegionMusic();
}

function buildSaveData() {
    const worldState = {};
    for (const mapName in gameMaps) {
        worldState[mapName] = {
            enemies: gameMaps[mapName].enemies ? gameMaps[mapName].enemies.map(e => ({ id: e.id, isAlive: e.isAlive })) : [],
            chests: gameMaps[mapName].chests ? gameMaps[mapName].chests.map(c => ({ id: c.id, isOpen: c.isOpen })) : []
        };
    }
    return { version: SAVE_VERSION, player: player, worldState: worldState, gameStartTime: gameStartTime, difficulty: currentDifficulty };
}

// Autosave silencioso, usado ao atravessar portais.
function autoSave() {
    localStorage.setItem('adventuresOfDestinySave', JSON.stringify(buildSaveData()));
    loadGameBtn.disabled = false;
}

function saveGame() {
    if (currentState !== GameState.ROAMING) {
        showNotification("Você só pode salvar no mapa!");
        return;
    }
    localStorage.setItem('adventuresOfDestinySave', JSON.stringify(buildSaveData()));
    showNotification("Jogo Salvo!");
    loadGameBtn.disabled = false;
}
