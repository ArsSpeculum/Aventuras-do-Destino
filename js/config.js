// --- CONFIGURAÇÃO E CONSTANTES ---
const CANVAS_WIDTH = 800;
const CANVAS_HEIGHT = 600;
const TILE_SIZE = 32;

// --- ESTADO DO JOGO ---
const GameState = { TITLE: 0, ROAMING: 1, DIALOGUE: 2, COMBAT: 3, INVENTORY: 4, SHOP: 5, END: 6, STATUS: 7, JOURNAL: 8, PAUSE: 9, SKILL_CHOICE: 10, ACT_SCENE: 11 };
let currentState = GameState.TITLE;
// Incrementado a cada initGame(): permite que timers pendentes de uma partida
// anterior (ex.: escolha de habilidade agendada) se autoanulem após reiniciar.
let gameSessionId = 0;
let player = {};
let currentCombatEnemy = {};
let chasingEnemy = null;
let activeNpc = null;
let currentDifficulty = 'easy';
// Protagonista escolhido na tela de título (Fase 16): 'hero' | 'heroine'. Vale só p/ Novo Jogo.
let selectedHero = 'hero';
// Mini-mapa: desativado por padrão (cobria área de jogo importante); toggle no menu de Pausa.
let minimapEnabled = false;
let selectedItem = null;
const keys = {};
let isTyping = false;
let dialogueInterval;
let gameStartTime;
