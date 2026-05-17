const heartButton = document.getElementById('clickable-heart');
const gradFilled = document.getElementById('grad-filled');
const gradEmpty = document.getElementById('grad-empty');
const percentDisplay = document.getElementById('percent-display');
const storyDisplay = document.getElementById('story-display');
const finalCard = document.getElementById('final-card');
const loveCanvas = document.getElementById('love-canvas');
const mainContainer = document.getElementById('main-container');
const btnNo = document.getElementById('btn-no');
const btnYes = document.getElementById('btn-yes');
const memeSticker = document.getElementById('meme-sticker');

const cardContentInteraction = document.getElementById('card-content-interaction');
const romanticEndScene = document.getElementById('romantic-end-scene');
const actionButtonsContainer = document.getElementById('action-buttons-container');
const ekgGlowPulse = document.querySelector('.ekg-glow-pulse');
const ekgLines = document.querySelectorAll('.ekg-line'); 

// EFEK KURSOR
const particleTypes = ['💙', '🩵', '🤍', '✨', '💎', '💝'];
const mouseParticles = ['✨', '💎', '🩵', '💙'];

// TEKS - LOVE DIKETUK
const storySteps = [
    "Buruan ketuk hatinya untuk mengisi..",
    "Eh? Mulai terisi sedikit..",
    "Ketuk lagi dong, jangan berhenti di tengah jalan..",
    "Ayo, isi sampai penuh!",
    "Hehehehee, kamu mau tau nggak?",
    "Setiap bertambahnya warna ini..",
    "Sama kayak rasa sayang aku ke kamu loh",
    "Makanya buruan. Tinggal dikit lagi",
    "Ketuk terus sampai 100%!",
    "OMG WARNANYA UDAH PENUH! 🎉"
];

// STIKER EMOJI
const stickerSteps = [
    "🥺", 
    "😮", 
    "🥰", 
    "😏", 
    "🫣", 
    "🤫", 
    "🤭", 
    "🔥", 
    "🤩", 
    "🥳" 
];

let clickCount = 0;
const maxClicks = storySteps.length - 1;
let isFinished = false;

let yesButtonScale = 1;
let heartScale = 1;

// ATUR LOOP DETAK EKG
let ekgHeartbeatInterval = null;

// EFEK SUARA
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// ATUR SUARA DETAK
function playHeartbeatSound() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    // Detak 1: "Lub" 
    const osc1 = audioCtx.createOscillator();
    const osc1Bass = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    
    osc1.type = 'triangle'; 
    osc1.frequency.setValueAtTime(85, now); 
    
    osc1Bass.type = 'sine';
    osc1Bass.frequency.setValueAtTime(45, now); 

    gain1.gain.setValueAtTime(0.4, now); 
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc1.connect(gain1);
    osc1Bass.connect(gain1);
    gain1.connect(audioCtx.destination);
    
    osc1.start(now);
    osc1Bass.start(now);
    osc1.stop(now + 0.1);
    osc1Bass.stop(now + 0.1);

    // Detak 2: "Dub" 
    setTimeout(() => {
        if (isFinished) return;
        const nowDub = audioCtx.currentTime;
        
        const osc2 = audioCtx.createOscillator();
        const gain2 = audioCtx.createGain();
        
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(95, nowDub);
        
        gain2.gain.setValueAtTime(0.35, nowDub);
        gain2.gain.exponentialRampToValueAtTime(0.001, nowDub + 0.1);
        
        osc2.connect(gain2);
        gain2.connect(audioCtx.destination);
        
        osc2.start(nowDub);
        osc2.stop(nowDub + 0.1);
    }, 140);
}

// SUARA KETUKAN LOVE
function playLoveClickSound() {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    
    osc.type = 'sine';

    const startFreq = 350 + (clickCount * 15);
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(startFreq * 1.5, now + 0.08);
    
    gainNode.gain.setValueAtTime(0.15, now);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    
    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    
    osc.start(now);
    osc.stop(now + 0.08);
}

// ATUR TEMPO DETAK JANTUNG REALTIME
function updateHeartbeatTempo() {
    if (ekgHeartbeatInterval) clearInterval(ekgHeartbeatInterval);

    if (isFinished) return; 

    const baseInterval = 1300;
    const speedFactor = clickCount * 95; 
    const currentInterval = Math.max(baseInterval - speedFactor, 380);

    ekgHeartbeatInterval = setInterval(() => {
        playHeartbeatSound();
    }, currentInterval);
}

// EFEK SUARA LOVE - DIKLIK
function playCuteSound(isFinal = false) {
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    if (isFinal) {
        if (ekgHeartbeatInterval) clearInterval(ekgHeartbeatInterval);

        // TEMPO
        const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
        notes.forEach((freq, index) => {
            const timeOffset = index * 0.06;
            const subOsc = audioCtx.createOscillator();
            const subGain = audioCtx.createGain();
            
            subOsc.type = 'sine';
            subOsc.frequency.setValueAtTime(freq, audioCtx.currentTime + timeOffset);
            
            subGain.gain.setValueAtTime(0.12, audioCtx.currentTime + timeOffset);
            subGain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + timeOffset + 0.25);
            
            subOsc.connect(subGain);
            subGain.connect(audioCtx.destination);
            
            subOsc.start(audioCtx.currentTime + timeOffset);
            subOsc.stop(audioCtx.currentTime + timeOffset + 0.25);
        });
    }
}

// EFEK JEJAK PARTIKEL YG DITINGGALKAN KURSOR
window.addEventListener('mousemove', (e) => {
    if (Math.random() > 0.25 || isFinished) return;
    createCursorParticle(e.clientX, e.clientY);
});

// EFEK KILAUAN PARTIKEL KURSOR
function createCursorParticle(x, y) {
    const p = document.createElement('div');
    p.className = 'mini-heart';
    p.innerHTML = mouseParticles[Math.floor(Math.random() * mouseParticles.length)];
    p.style.left = x + 'px';
    p.style.top = y + 'px';

    const destX = (Math.random() - 0.5) * 35 + 'px';
    const destY = (Math.random() * 25 + 15) + 'px';

    p.style.setProperty('--x', destX);
    p.style.setProperty('--y', destY);
    p.style.setProperty('--scale', Math.random() * 0.4 + 0.4);
    p.style.setProperty('--rotate', (Math.random() * 360) + 'deg');
    p.style.fontSize = '0.7rem';
    p.style.animationDuration = '0.65s';

    loveCanvas.appendChild(p);
    setTimeout(() => p.remove(), 650);
}

// TOMBOL UTAMA KETUK HATI
heartButton.addEventListener('click', () => {
    if (isFinished) return;

    clickCount++;

    playLoveClickSound();
    updateHeartbeatTempo();

    const percentFilled = Math.min(Math.round((clickCount / maxClicks) * 100), 100);
    
    gradFilled.setAttribute('offset', `${percentFilled}%`);
    gradEmpty.setAttribute('offset', `${percentFilled}%`);
    percentDisplay.innerHTML = `${percentFilled}%`;

    if (percentFilled === 100) {
        playCuteSound(true);
    }

    heartButton.classList.add('pulse-active');
    setTimeout(() => heartButton.classList.remove('pulse-active'), 100);

    mainContainer.classList.add('shake');
    setTimeout(() => mainContainer.classList.remove('shake'), 150);

    const rect = heartButton.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;

    createExplosion(originX, originY, 6);

    ekgLines.forEach(line => {
        const currentSpeed = 4.5 - (clickCount * 0.32);
        line.style.animationDuration = `${Math.max(currentSpeed, 1.1)}s`;
    });

    if (clickCount <= maxClicks) {
        storyDisplay.classList.add('fade');
        memeSticker.style.transform = 'scale(1.2)';
        setTimeout(() => memeSticker.style.transform = 'scale(1)', 110);

        setTimeout(() => {
            storyDisplay.innerHTML = storySteps[clickCount];
            memeSticker.innerHTML = stickerSteps[clickCount];
            storyDisplay.classList.remove('fade');
            
            if (clickCount === maxClicks) {
                triggerFinalKlimaks(originX, originY);
            }
        }, 180);
    }
});

// PARTIKEL EMOJI ACAK
function createExplosion(x, y, count) {
    for (let i = 0; i < count; i++) {
        createMiniHeart(x, y);
    }
}

// MEMBERSIHKAN, MENGATUR VEKTOR FISIKA ANIMASI, DAN MERENDER ELEMEN PARTIKEL INDIVIDUAL
function createMiniHeart(x, y) {
    const miniHeart = document.createElement('div');
    miniHeart.className = 'mini-heart';
    miniHeart.innerHTML = particleTypes[Math.floor(Math.random() * particleTypes.length)];
    miniHeart.style.left = x + 'px';
    miniHeart.style.top = y + 'px';
    
    const destinationX = (Math.random() - 0.5) * 340 + 'px';
    const destinationY = -1 * (Math.random() * 240 + 90) + 'px';
    const randomScale = (Math.random() * 0.9 + 0.4);
    const randomRotate = (Math.random() * 360 - 180) + 'deg';

    miniHeart.style.setProperty('--x', destinationX);
    miniHeart.style.setProperty('--y', destinationY);
    miniHeart.style.setProperty('--scale', randomScale);
    miniHeart.style.setProperty('--rotate', randomRotate);
    
    miniHeart.style.fontSize = (Math.random() * 1.2 + 1) + 'rem';
    miniHeart.style.animationDuration = (Math.random() * 0.5 + 1.0) + 's';

    loveCanvas.appendChild(miniHeart);
    setTimeout(() => miniHeart.remove(), 1400);
}

// EFEK BINTANG DAN LOVE - LOVE DIKLIK
function triggerFinalKlimaks(x, y) {
    isFinished = true;
    heartButton.classList.add('complete');
    createExplosion(x, y, 60);

    if (ekgGlowPulse) {
        ekgGlowPulse.style.animation = 'ekgPulseEffect 0.65s infinite ease-in-out';
    }

    setTimeout(() => {
        finalCard.classList.add('show');
        if (actionButtonsContainer) actionButtonsContainer.classList.add('show');
        
        if (actionButtonsContainer) {
            actionButtonsContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
        }

        setInterval(() => {
            if(romanticEndScene && romanticEndScene.classList.contains('fade-in')) {
                createMiniHeart(Math.random() * window.innerWidth, -20);
            } else {
                if (Math.random() > 0.5) createMiniHeart(Math.random() * window.innerWidth, -20);
            }
        }, 250);
    }, 400);
}

// TOMBOL "NGGAK MAU" PINDAH - SEKALIGUS MEMBESARKAN ELEMEN LAIN
function moveButtonAway() {
    const randomX = (Math.random() - 0.5) * 260; 
    const randomY = (Math.random() - 0.5) * 140; 
    const randomRotate = (Math.random() - 0.5) * 40; 

    btnNo.style.transform = `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg)`;
    
    memeSticker.innerHTML = "😭";
    memeSticker.style.transform = 'scale(1.2)';

    yesButtonScale += 0.15;
    btnYes.style.transform = `scale(${yesButtonScale})`;

    heartScale += 0.08;
    heartButton.style.transform = `scale(${heartScale})`;
}

function restoreStickerExpression() {
    if (isFinished) {
        memeSticker.innerHTML = "🥰";
        memeSticker.style.transform = 'scale(1)';
    }
}

btnNo.addEventListener('pointerenter', (e) => {
    moveButtonAway();
});

btnNo.addEventListener('mouseleave', restoreStickerExpression);

btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButtonAway();
});

// TOMBOL "Mau Donk"
btnYes.addEventListener('click', () => {
    playCuteSound(true);
    
    memeSticker.innerHTML = "💝";
    memeSticker.style.transform = 'scale(1.35)';
    
    heartButton.style.opacity = '0';
    heartButton.style.transform = 'scale(0)';
    heartButton.style.margin = '0';
    heartButton.style.height = '0';
    storyDisplay.style.opacity = '0';
    storyDisplay.style.height = '0';
    storyDisplay.style.marginTop = '0';

    ekgLines.forEach(line => {
        line.style.animationDuration = '0.4s';
        if(line.classList.contains('ekg-glow')) {
            line.style.stroke = '#ef476f'; 
        }
    });

    if (ekgGlowPulse) {
        ekgGlowPulse.style.animation = 'ekgPulseEffect 0.3s infinite ease-in-out';
        ekgGlowPulse.style.background = 'radial-gradient(circle, rgba(239, 71, 111, 0.22) 0%, rgba(255, 255, 255, 0) 70%)';
    }

    createExplosion(window.innerWidth / 2, window.innerHeight / 2, 75);

    cardContentInteraction.classList.add('fade-out');
    actionButtonsContainer.classList.add('fade-out');
    
    setTimeout(() => {
        cardContentInteraction.style.display = 'none';
        actionButtonsContainer.style.display = 'none';
        romanticEndScene.classList.add('fade-in');
        
        if (romanticEndScene) {
            romanticEndScene.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        for(let i = 0; i < 20; i++) {
            setTimeout(() => {
                createExplosion(Math.random() * window.innerWidth, Math.random() * (window.innerHeight / 1.7), 3);
            }, i * 75);
        }
    }, 400);
});