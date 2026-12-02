
// ===== SONIFICATION ENGINE =====
// Chaque hash SHA-256 devient une mélodie unique
// Chaque modèle a un timbre différent

const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function initAudio() {
    if (!audioCtx) audioCtx = new AudioCtx();
}

// Convertir un caractère hex en fréquence (pentatonique mineure)
function hexToFreq(hex) {
    const notes = [261.63, 293.66, 311.13, 349.23, 392.00, 415.30, 466.16, 523.25];
    const idx = parseInt(hex, 16) % 8;
    return notes[idx];
}

// Timbres par modèle
const TIMBRES = {
    'llama3.2': 'sine',
    'qwen2.5': 'triangle',
    'gemma3': 'sawtooth',
    'aricom': 'square'
};

function getTimbre(model) {
    for (const [key, timbre] of Object.entries(TIMBRES)) {
        if (model.includes(key)) return timbre;
    }
    return 'sine';
}

// Jouer une note
function playNote(freq, timbre, duration = 0.15, volume = 0.1) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = timbre;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
}

// Jouer la mélodie d'un hash
function playHash(hash, model) {
    initAudio();
    const timbre = getTimbre(model);
    const chars = hash.split('');
    chars.forEach((c, i) => {
        setTimeout(() => {
            playNote(hexToFreq(c), timbre, 0.12, 0.08);
        }, i * 100);
    });
}

// Ajouter le bouton dans le DOM
function addSoundButton() {
    const meta = document.getElementById('rs-meta');
    if (!meta) return;
    const btn = document.createElement('button');
    btn.className = 'chip';
    btn.style.cssText = 'background:#4f46e5;color:#fff;cursor:pointer;border:none;padding:4px 12px;border-radius:20px;font-size:10px;font-weight:600;';
    btn.textContent = '🔊 Play Hash';
    btn.onclick = () => {
        const hashChip = meta.querySelector('.chip.hash');
        if (hashChip) playHash(hashChip.textContent, meta.querySelector('.chip.indigo, .chip.teal, .chip.amber, .chip.rose').textContent);
    };
    meta.appendChild(btn);
}

// Hook dans le stream existant
const origType = window.type;
if (origType) {
    window.type = function(t) {
        origType(t);
        setTimeout(addSoundButton, 500);
    };
}

console.log('🎵 Sonification engine loaded');
