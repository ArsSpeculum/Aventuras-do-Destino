// --- ÁUDIO ---
let audioContext;
let musicSource;
let musicOscillator;
let musicGain;
let musicBassOsc;   // voz grave opcional (bass.notes por compasso)
let musicBassGain;
let isMusicPlaying = false;

function initAudio() {
    if (audioContext) return;
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
}

// Trilha melódica própria de cada região, com timbre, andamento e volume distintos.
// Notas em Hz; 0 = pausa (respiro rítmico). Trilhas podem ter uma voz grave opcional
// (`bass`: uma nota sustentada por compasso de 4 passos) que dá corpo sem virar ruído.
// As trilhas do título e do início do Ato 1 usam frases de 16 passos (revisão jul/2026);
// as demais seguem nos loops de 8 — o motor aceita os dois formatos. 'default' = título.
const musicTracks = {
    // Título: acolhedor, arpejo de dó maior subindo e assentando de volta na tônica.
    default: { notes: [261, 0, 329, 392, 0, 523, 392, 329, 349, 0, 293, 349, 329, 0, 261, 0],
               type: 'sine', interval: 200, gain: 0.09,
               bass: { notes: [131, 87, 98, 131], type: 'triangle', gain: 0.045 } },
    // Floresta: pentatônica saltitante com respiros — trilha entre bosques, manhã clara.
    forest:  { notes: [392, 0, 440, 523, 0, 523, 587, 523, 440, 0, 392, 349, 392, 440, 0, 0],
               type: 'triangle', interval: 190, gain: 0.07,
               bass: { notes: [131, 174, 196, 174], type: 'sine', gain: 0.05 } },
    // Templo: modo menor solene, frases longas descendo ao baixo — pedra e eco.
    temple:  { notes: [293, 0, 0, 349, 392, 0, 349, 293, 261, 0, 0, 293, 220, 0, 261, 0],
               type: 'triangle', interval: 260, gain: 0.07,
               bass: { notes: [110, 98, 87, 98], type: 'sine', gain: 0.05 } },
    // Caverna: gotejante e espaçada, muitas pausas — escuridão que responde.
    cave:    { notes: [196, 0, 233, 0, 261, 0, 233, 196, 0, 174, 0, 196, 147, 0, 0, 0],
               type: 'sine', interval: 280, gain: 0.08,
               bass: { notes: [98, 87, 82, 87], type: 'triangle', gain: 0.04 } },
    // Ruínas: semitons tensos em volta da tônica — vigília entre pedras caídas.
    ruins:   { notes: [220, 0, 261, 220, 311, 0, 261, 220, 207, 0, 220, 0, 261, 207, 220, 0],
               type: 'triangle', interval: 230, gain: 0.06,
               bass: { notes: [110, 104, 110, 82], type: 'sine', gain: 0.04 } },
    swamp:   { notes: [174, 196, 233, 196, 174, 155, 174, 131], type: 'sine',     interval: 620, gain: 0.08 },
    crypt:   { notes: [165, 174, 208, 174, 165, 139, 165, 131], type: 'triangle', interval: 540, gain: 0.07 },
    peaks:   { notes: [523, 587, 659, 587, 523, 494, 440, 494], type: 'sine',     interval: 500, gain: 0.06 }, // agudo e esparso: vento gelado
    fortress:{ notes: [110, 131, 110, 147, 165, 147, 110, 98],  type: 'sawtooth', interval: 340, gain: 0.06 }, // grave e insistente: forja e brasa
    citadel: { notes: [147, 156, 175, 156, 147, 131, 117, 131], type: 'triangle', interval: 640, gain: 0.07 } // lento e suspenso: o crepúsculo que não acaba
};
function currentMusicTrack() {
    const m = (typeof player !== 'undefined' && player && player.currentMap) ? player.currentMap : 'default';
    return musicTracks[m] || musicTracks.default;
}

function playMusic() {
    if (!audioContext || isMusicPlaying) return;
    const track = currentMusicTrack();

    musicOscillator = audioContext.createOscillator();
    musicGain = audioContext.createGain();
    musicOscillator.type = track.type;

    musicOscillator.connect(musicGain);
    musicGain.connect(audioContext.destination);

    // Voz grave opcional: uma nota longa por compasso (4 passos da melodia),
    // sustentada baixinho — harmonia de fundo, sem competir com a melodia.
    if (track.bass) {
        musicBassOsc = audioContext.createOscillator();
        musicBassGain = audioContext.createGain();
        musicBassOsc.type = track.bass.type || 'sine';
        musicBassOsc.connect(musicBassGain);
        musicBassGain.connect(audioContext.destination);
        musicBassGain.gain.setValueAtTime(track.bass.gain || 0.04, audioContext.currentTime);
        musicBassOsc.frequency.setValueAtTime(track.bass.notes[0], audioContext.currentTime);
        musicBassOsc.start();
    }

    const notes = track.notes;
    let step = 0;
    const noteLen = (track.interval / 1000) * 0.55;

    musicGain.gain.setValueAtTime(0, audioContext.currentTime);

    musicSource = setInterval(() => {
        const freq = notes[step % notes.length];
        if (freq) {
            musicOscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
            musicGain.gain.setTargetAtTime(track.gain, audioContext.currentTime, 0.01);
            musicGain.gain.setTargetAtTime(0, audioContext.currentTime + noteLen, 0.03);
        } else {
            // Pausa (nota 0): silencia o passo — dá fraseado em vez de fluxo contínuo.
            musicGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.02);
        }
        if (track.bass && step % 4 === 0) {
            const b = track.bass.notes[(step / 4) % track.bass.notes.length];
            musicBassOsc.frequency.setTargetAtTime(b, audioContext.currentTime, 0.03);
        }
        step++;
    }, track.interval);

    musicOscillator.start();
    isMusicPlaying = true;
}

// Troca a trilha para a da região atual (só se a música estiver tocando).
function updateRegionMusic() {
    if (isMusicPlaying) { stopMusic(); playMusic(); }
}

function stopMusic() {
    if (musicSource) {
        clearInterval(musicSource);
        musicSource = null;
    }
    if (musicOscillator) {
        try { musicOscillator.stop(); } catch (e) {}
        musicOscillator.disconnect();
        musicOscillator = null;
    }
    if (musicGain) {
        musicGain.disconnect();
        musicGain = null;
    }
    if (musicBassOsc) {
        try { musicBassOsc.stop(); } catch (e) {}
        musicBassOsc.disconnect();
        musicBassOsc = null;
    }
    if (musicBassGain) {
        musicBassGain.disconnect();
        musicBassGain = null;
    }
    isMusicPlaying = false;
}

// --- EFEITOS SONOROS (sintetizados, sem arquivos) ---
// Toca um pequeno som procedural. type define o "instrumento".
function playSfx(type) {
    if (!audioContext) return;
    const now = audioContext.currentTime;
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    osc.connect(gain);
    gain.connect(audioContext.destination);

    let dur = 0.15;
    switch (type) {
        case 'hit':
            osc.type = 'square';
            osc.frequency.setValueAtTime(180, now);
            osc.frequency.exponentialRampToValueAtTime(90, now + 0.12);
            gain.gain.setValueAtTime(0.18, now);
            dur = 0.12;
            break;
        case 'crit':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(120, now + 0.2);
            gain.gain.setValueAtTime(0.22, now);
            dur = 0.22;
            break;
        case 'hurt':
            osc.type = 'square';
            osc.frequency.setValueAtTime(120, now);
            osc.frequency.exponentialRampToValueAtTime(60, now + 0.18);
            gain.gain.setValueAtTime(0.16, now);
            dur = 0.18;
            break;
        case 'heal':
            osc.type = 'sine';
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.linearRampToValueAtTime(740, now + 0.18);
            gain.gain.setValueAtTime(0.18, now);
            dur = 0.2;
            break;
        case 'magic':
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.18);
            gain.gain.setValueAtTime(0.18, now);
            dur = 0.2;
            break;
        case 'levelup':
            osc.type = 'square';
            osc.frequency.setValueAtTime(523, now);
            osc.frequency.setValueAtTime(659, now + 0.1);
            osc.frequency.setValueAtTime(784, now + 0.2);
            gain.gain.setValueAtTime(0.18, now);
            dur = 0.35;
            break;
        case 'victory':
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(523, now);
            osc.frequency.setValueAtTime(659, now + 0.12);
            osc.frequency.setValueAtTime(880, now + 0.24);
            gain.gain.setValueAtTime(0.2, now);
            dur = 0.45;
            break;
        case 'defeat':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(330, now);
            osc.frequency.exponentialRampToValueAtTime(80, now + 0.5);
            gain.gain.setValueAtTime(0.2, now);
            dur = 0.5;
            break;
        case 'menu':
            osc.type = 'square';
            osc.frequency.setValueAtTime(660, now);
            gain.gain.setValueAtTime(0.1, now);
            dur = 0.06;
            break;
        case 'pickup':
            osc.type = 'sine';
            osc.frequency.setValueAtTime(660, now);
            osc.frequency.linearRampToValueAtTime(990, now + 0.1);
            gain.gain.setValueAtTime(0.16, now);
            dur = 0.14;
            break;
        default:
            osc.type = 'square';
            osc.frequency.setValueAtTime(440, now);
            gain.gain.setValueAtTime(0.12, now);
    }

    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.start(now);
    osc.stop(now + dur + 0.02);
}
