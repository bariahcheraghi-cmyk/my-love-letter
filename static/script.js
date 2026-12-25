let current = 0;

const scenes = document.querySelectorAll(".scene");

function showScene(index) {

    current = Math.max(0, Math.min(index, scenes.length - 1));

    scenes.forEach((scene, i) => {
        scene.classList.toggle("active", i === current);
    });

    document.getElementById("number").textContent =
        `${current + 1} / ${scenes.length}`;

    document.getElementById("prev").disabled = current === 0;

    document.getElementById("next").disabled =
        current === scenes.length - 1;
}

function change(direction) {
    showScene(current + direction);
}

function start() {
    showScene(1);
    startMusic();
}

function restart() {
    showScene(0);
}

// موسیقی پیانوی ساده و ساخته‌شده با کد

let audioContext;
let musicTimer;
let musicEnabled = true;

function startMusic() {

    if (!musicEnabled) return;

    const AudioContext = window.AudioContext ||
                         window.webkitAudioContext;

    if (!AudioContext) return;

    if (!audioContext) {
        audioContext = new AudioContext();
    }

    audioContext.resume();

    if (musicTimer) return;

    const notes = [
        261.63, 329.63, 392,
        329.63, 293.66, 349.23,
        440, 349.23
    ];

    let index = 0;

    musicTimer = setInterval(() => {

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.value =
            notes[index++ % notes.length];

        const now = audioContext.currentTime;

        gain.gain.setValueAtTime(0.001, now);

        gain.gain.exponentialRampToValueAtTime(
            0.035, now + 0.1
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001, now + 1.2
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(now);
        oscillator.stop(now + 1.3);

    }, 650);
}

function toggleMusic() {

    musicEnabled = !musicEnabled;

    if (musicEnabled) {
        startMusic();
    } else {
        clearInterval(musicTimer);
        musicTimer = null;
    }

    document.getElementById("musicButton").textContent =
        musicEnabled ? "♫ موسیقی روشن" : "♫ موسیقی خاموش";
}

// قلب‌های متحرک

function createHeart() {

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (7 + Math.random() * 7) + "s";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => heart.remove(), 15000);
}

setInterval(createHeart, 500);

showScene(0);
