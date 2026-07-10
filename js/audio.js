// --- ÁUDIO ---
let audioContext;
let musicSource;
let musicOscillator;
let musicGain;
let isMusicPlaying = false;

function initAudio() {
    if (audioContext) return;
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
}

// Trilha melódica própria de cada região (loop de notas em Hz), com timbre,
// andamento e volume distintos para dar atmosfera. 'default' toca no título.
const musicTracks = {
    default: { notes: [261, 293, 329, 349, 392, 440, 493, 523], type: 'sine',     interval: 400, gain: 0.09 },
    forest:  { notes: [392, 440, 523, 440, 392, 349, 392, 440], type: 'triangle', interval: 380, gain: 0.07 },
    temple:  { notes: [293, 349, 392, 349, 293, 261, 293, 220], type: 'triangle', interval: 520, gain: 0.07 },
    cave:    { notes: [196, 233, 261, 233, 196, 174, 196, 147], type: 'sine',     interval: 560, gain: 0.08 },
    ruins:   { notes: [220, 261, 311, 261, 220, 207, 220, 261], type: 'triangle', interval: 460, gain: 0.06 },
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

    const notes = track.notes;
    let noteIndex = 0;
    const noteLen = (track.interval / 1000) * 0.5;

    musicGain.gain.setValueAtTime(track.gain, audioContext.currentTime);

    musicSource = setInterval(() => {
        const freq = notes[noteIndex % notes.length];
        musicOscillator.frequency.setValueAtTime(freq, audioContext.currentTime);
        musicGain.gain.setTargetAtTime(track.gain, audioContext.currentTime, 0.01);
        musicGain.gain.setTargetAtTime(0, audioContext.currentTime + noteLen, 0.02);
        noteIndex++;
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
