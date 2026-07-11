// --- EVENT LISTENERS GLOBAIS ---
newGameBtn.addEventListener('click', () => {
    initAudio();
    playMusic();
    introOverlay.style.display = 'flex';
});
introStartBtn.addEventListener('click', () => {
    introOverlay.style.display = 'none';
    initGame();
    // Dica inicial para novos jogadores descobrirem a barra de ícones do HUD.
    setTimeout(() => showNotification("Dica: clique nos ícones do topo ou use I / C / Q / ESC", 4500), 900);
});
// Fecha a cena de fim do Ato 1 e devolve o controle ao jogador.
actContinueBtn.addEventListener('click', () => {
    actOverlay.style.display = 'none';
    currentState = GameState.ROAMING;
    showNotification('O portal desperto brilha no fundo da sala do Golem!', 4500);
    autoSave();
});
loadGameBtn.addEventListener('click', () => {
    const savedData = localStorage.getItem('adventuresOfDestinySave');
    if (savedData) {
        initAudio();
        playMusic();
        initGame(JSON.parse(savedData));
        showNotification("Jogo Carregado!");
    } else {
        showNotification("Nenhum jogo salvo encontrado.");
    }
});
musicToggleBtn.addEventListener('click', () => {
    initAudio();
    if(isMusicPlaying){
        stopMusic();
    } else {
        playMusic();
    }
});

// Seletor de dificuldade (cicla Fácil → Normal → Difícil)
function updateDifficultyLabel() {
    if (difficultyBtn) difficultyBtn.textContent = 'Dificuldade: ' + DIFFICULTY[currentDifficulty].name;
}
difficultyBtn.addEventListener('click', () => {
    const order = ['easy', 'normal', 'hard'];
    currentDifficulty = order[(order.indexOf(currentDifficulty) + 1) % order.length];
    updateDifficultyLabel();
});

// Seletor de personagem (Fase 16): cicla Herói ↔ Aventureira; aplicado ao iniciar Novo Jogo.
function updateHeroLabel() {
    if (heroBtn) heroBtn.textContent = 'Personagem: ' + (selectedHero === 'heroine' ? 'Aventureira' : 'Herói');
}
heroBtn.addEventListener('click', () => {
    selectedHero = selectedHero === 'hero' ? 'heroine' : 'hero';
    updateHeroLabel();
});

// Tela de controles
helpBtn.addEventListener('click', () => {
    helpOverlay.style.display = 'flex';
});
function closeHelp() {
    if (helpOverlay.style.display === 'flex') {
        helpOverlay.style.display = 'none';
        // Se os Controles foram abertos a partir da pausa, volta para a pausa.
        if (currentState === GameState.PAUSE) pauseOverlay.style.display = 'flex';
        return true;
    }
    return false;
}

// --- Menu de pausa ---
function closePause() {
    pauseOverlay.style.display = 'none';
    currentState = GameState.ROAMING;
}
resumeBtn.addEventListener('click', closePause);
pauseSaveBtn.addEventListener('click', () => {
    autoSave();
    showNotification("Jogo Salvo!");
});
pauseHelpBtn.addEventListener('click', () => {
    pauseOverlay.style.display = 'none';
    helpOverlay.style.display = 'flex';
});
// Mini-mapa: desativado por padrão (cobria área de jogo importante). Alternável aqui;
// o código do mini-mapa continua todo funcionando, só a exibição é que fica condicionada.
function updateMinimapToggleLabel() {
    if (pauseMinimapBtn) pauseMinimapBtn.textContent = 'Mini-mapa: ' + (minimapEnabled ? 'Ativado' : 'Desativado');
}
pauseMinimapBtn.addEventListener('click', () => {
    minimapEnabled = !minimapEnabled;
    updateMinimapToggleLabel();
    if (currentState === GameState.PAUSE || currentState === GameState.ROAMING) {
        minimapContainer.style.display = minimapEnabled ? 'block' : 'none';
    }
});
pauseTitleBtn.addEventListener('click', () => {
    location.reload();
});

document.addEventListener('keydown', (e) => {
    if (closeHelp()) return;
    keys[e.key.toLowerCase()] = true;
});
document.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
document.addEventListener('click', (e) => {
     if (combatActionMenu.style.display === 'flex' && !combatActionMenu.contains(e.target) && e.target !== magicBtn && e.target !== itemBtn) {
        combatActionMenu.style.display = 'none';
    }
});
useItemBtn.addEventListener('click', () => { if(selectedItem) useItem(selectedItem); });
equipItemBtn.addEventListener('click', () => { if(selectedItem) equipItem(selectedItem); });
restartBtn.addEventListener('click', () => {
     initGame();
});

// --- Barra de ícones do HUD (acesso por clique, além dos atalhos I/C/Q/ESC) ---
iconInventoryBtn.addEventListener('click', () => {
    if (currentState !== GameState.ROAMING) return;
    currentState = GameState.INVENTORY;
    renderInventory();
    inventoryScreen.style.display = 'flex';
});
iconStatusBtn.addEventListener('click', () => {
    if (currentState !== GameState.ROAMING) return;
    currentState = GameState.STATUS;
    renderStatusScreen();
    statusScreen.style.display = 'flex';
});
iconJournalBtn.addEventListener('click', () => {
    if (currentState !== GameState.ROAMING) return;
    currentState = GameState.JOURNAL;
    renderJournal();
    journalScreen.style.display = 'flex';
});
iconPauseBtn.addEventListener('click', () => {
    if (currentState !== GameState.ROAMING) return;
    currentState = GameState.PAUSE;
    pauseOverlay.style.display = 'flex';
});

// --- Botões "✕" para fechar overlays com o mouse ---
function closeInventoryOrShop() {
    inventoryScreen.style.display = 'none';
    shopScreen.style.display = 'none';
    currentState = GameState.ROAMING;
}
inventoryCloseBtn.addEventListener('click', closeInventoryOrShop);
shopCloseBtn.addEventListener('click', closeInventoryOrShop);
statusCloseBtn.addEventListener('click', () => {
    statusScreen.style.display = 'none';
    currentState = GameState.ROAMING;
});
journalCloseBtn.addEventListener('click', () => {
    journalScreen.style.display = 'none';
    currentState = GameState.ROAMING;
});
pauseCloseBtn.addEventListener('click', closePause);

// --- Controles de toque (mobile): D-pad + botão de interação, mapeados para as ---
// mesmas teclas do jogo (setas/Enter), assim reaproveitam toda a lógica existente.
function bindTouchButton(el, keyName) {
    if (!el) return;
    const press = (e) => { e.preventDefault(); keys[keyName] = true; };
    const release = (e) => { e.preventDefault(); keys[keyName] = false; };
    el.addEventListener('pointerdown', press);
    el.addEventListener('pointerup', release);
    el.addEventListener('pointercancel', release);
    el.addEventListener('pointerleave', release);
}
bindTouchButton(touchUpBtn, 'arrowup');
bindTouchButton(touchDownBtn, 'arrowdown');
bindTouchButton(touchLeftBtn, 'arrowleft');
bindTouchButton(touchRightBtn, 'arrowright');
bindTouchButton(touchInteractBtn, 'enter');

// --- Responsividade: escala o jogo para caber na janela, mantendo a resolução ---
// interna (800x600) intacta — só o tamanho visual muda, o pixel art continua nítido.
const gameContainerEl = document.querySelector('.game-container');
function fitGameToWindow() {
    const scale = Math.min(window.innerWidth / CANVAS_WIDTH, window.innerHeight / CANVAS_HEIGHT) * 0.96;
    gameContainerEl.style.transform = `scale(${Math.max(scale, 0.3)})`;
}
window.addEventListener('resize', fitGameToWindow);
fitGameToWindow();

// --- PONTO DE ENTRADA ---
preloadAssets().then(() => {
    loadingText.textContent = "Pronto para jogar!";
    updateDifficultyLabel();
    updateHeroLabel();
    updateMinimapToggleLabel();
    newGameBtn.disabled = false;
    if (localStorage.getItem('adventuresOfDestinySave')) {
        loadGameBtn.disabled = false;
    }
}).catch(err => {
    loadingText.textContent = "Erro ao carregar assets. Verifique o console.";
    console.error("Falha crítica ao carregar assets:", err);
});
