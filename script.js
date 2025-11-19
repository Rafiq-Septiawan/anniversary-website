// ===== LOADING SCREEN =====
window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loading').classList.add('hide');
    }, 2000);
});

// ===== MUSIC PLAYER =====
let audio = null;
let isPlaying = false;
const musicUrl = 'kota ini tak sama tanpamu.mp3';

function initAudio() {
    if (!audio) {
        audio = new Audio(musicUrl);
        audio.loop = true;
        audio.volume = 0.5;
    }
}

function closePopup() {
    document.getElementById("musicPopup").style.display = "none";
}

window.addEventListener("load", () => {
    document.getElementById("musicPopup").style.display = "flex";
});

// Autoplay fix
const starter = document.getElementById('starterClick');
starter.addEventListener('click', () => {
    initAudio();
    audio.play().catch(e => console.log('Autoplay blocked'));
    isPlaying = true;
    document.getElementById('muteBtn').textContent = '🔊';
    starter.remove();
}, { once: true });

document.addEventListener('click', function playOnce() {
    initAudio();
    if (!isPlaying) {
        audio.play().catch(e => console.log('Autoplay blocked'));
        isPlaying = true;
        document.getElementById('muteBtn').textContent = '🔊';
    }
    document.removeEventListener('click', playOnce);
}, { once: true });

// Mute/Unmute button
const muteBtn = document.getElementById('muteBtn');
muteBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    initAudio();
    
    if (audio.volume > 0) {
        audio.volume = 0;
        muteBtn.textContent = '🔇';
    } else {
        audio.volume = 0.5;
        muteBtn.textContent = '🔊';
    }
});

// Volume slider
const volumeSlider = document.getElementById('volumeSlider');
const volumePercentage = document.getElementById('volumePercentage');

volumeSlider.addEventListener('input', function(e) {
    e.stopPropagation();
    initAudio();
    audio.volume = this.value / 100;
    volumePercentage.textContent = this.value + '%';
    
    if (audio.volume === 0) {
        muteBtn.textContent = '🔇';
    } else {
        muteBtn.textContent = '🔊';
    }
});

// ===== CANVAS HEARTS ANIMATION =====
const canvas = document.createElement('canvas');
canvas.style.position = 'fixed';
canvas.style.top = '0';
canvas.style.left = '0';
canvas.style.width = '100%';
canvas.style.height = '100%';
canvas.style.zIndex = '-1';
canvas.style.pointerEvents = 'none';
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const hearts = [];

function createHeart() {
    return {
        x: Math.random() * canvas.width,
        y: canvas.height + 20,
        size: Math.random() * 15 + 8,
        speed: Math.random() * 1.5 + 0.8,
        opacity: Math.random() * 0.4 + 0.2
    };
}

// Initialize hearts
for (let i = 0; i < 20; i++) {
    hearts.push(createHeart());
}

function drawHeart(x, y, size) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(size / 20, size / 20);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-10, -10, -20, 0, -10, 15);
    ctx.bezierCurveTo(-10, 20, 0, 25, 0, 30);
    ctx.bezierCurveTo(0, 25, 10, 20, 10, 15);
    ctx.bezierCurveTo(20, 0, 10, -10, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    hearts.forEach((heart, index) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${heart.opacity})`;
        drawHeart(heart.x, heart.y, heart.size);
        
        heart.y -= heart.speed;
        heart.x += Math.sin(heart.y * 0.01) * 0.5;
        
        if (heart.y < -50) {
            hearts[index] = createHeart();
        }
    });
    
    requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== FLOATING SHAPES =====
const shapes = ['⭐', '✨', '💫', '🌸', '🌺', '🌼', '💖', '💝', '💗', '🎀'];

function createFloatingShape() {
    const shape = document.createElement('div');
    shape.className = 'floating-shape';
    
    const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
    shape.textContent = randomShape;
    
    const startX = Math.random() * window.innerWidth;
    shape.style.left = startX + 'px';
    shape.style.bottom = '-50px';
    shape.style.fontSize = (Math.random() * 20 + 25) + 'px';
    shape.style.opacity = '0.7';
    
    document.body.appendChild(shape);
    
    const speed = Math.random() * 2 + 1;
    let posY = -50;
    let posX = startX;
    let rotation = 0;
    
    function animateShape() {
        posY += speed;
        posX += Math.sin(posY * 0.02) * 1.5;
        rotation += 2;
        
        // Boundary check
        if (posX < -50) posX = window.innerWidth + 50;
        if (posX > window.innerWidth + 50) posX = -50;
        
        shape.style.bottom = posY + 'px';
        shape.style.left = posX + 'px';
        shape.style.transform = `rotate(${rotation}deg)`;
        
        if (posY < window.innerHeight + 100) {
            requestAnimationFrame(animateShape);
        } else {
            shape.remove();
            createFloatingShape();
        }
    }
    
    animateShape();
}

// Initialize floating shapes
for (let i = 0; i < 8; i++) {
    setTimeout(() => createFloatingShape(), i * 2000);
}

// ===== BUBBLE EFFECT =====
function createBubble() {
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    
    const size = Math.random() * 60 + 40;
    const leftPos = Math.random() * (window.innerWidth - size);
    
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.left = leftPos + 'px';
    bubble.style.animationDuration = (Math.random() * 10 + 10) + 's';
    bubble.style.animationDelay = Math.random() * 5 + 's';
    
    document.body.appendChild(bubble);
    
    setTimeout(() => {
        bubble.remove();
        createBubble();
    }, 15000);
}

// Initialize bubbles
for (let i = 0; i < 6; i++) {
    setTimeout(() => createBubble(), i * 2500);
}

function goToSection(sectionId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    window.scrollTo(0, 0);
    
    if (sectionId === 'messages') {
        showMessagePopup();
    }
}

// ===== QUIZ SECTION =====
const quizData = [
    {
        question: "Kamu inget ga, tanggal berapa kita pertama kali chat/kenal?",
        options: ["16 Juni", "28 Februari", "08 November", "12 Desember"],
        correct: 2,
        correctMsg: "Yeayy benerr! itu pertama kali kita chat di tele sih sayang hehe",
        wrongMsg: "Hehe salah sayang, tapi gapapa kok 😘"
    },
    {
        question: "Makanan favorit aku apa hayoo?",
        options: ["Mie Ayam", "Nasi Goreng", "Batagor", "Rendang"],
        correct: 0,
        correctMsg: "Sebenernya aku suka semua sih klo lagi laper mah sayang wkwkw, tapi utamanya yaa yang kamu pilih itu",
        wrongMsg: "Salah sayang, tapi tetep lucu banget kamu"
    },
    {
        question: "Warna kesukaan aku apa tebak?",
        options: ["Pink", "Biru", "Coklat", "Hijau"],
        correct: 3,
        correctMsg: "Kalo ini harusnya mah kamu tau banget kan sayang",
        wrongMsg: "Yah masa salah sayang:(( kan aku udh sering ngomong ke kamuu"
    },
    {
        question: "Kalo minuman favorit aku apa ya sayang?",
        options: ["Es Teh", "Es jeruk peras", "Matcha", "Air Putih"],
        correct: 2,
        correctMsg: "Nah kamu bener sayang, karena aku suka warna hijau jadi aku juga suka matcha",
        wrongMsg: "Salah sayang, itumah favorit kamu kali wkwkw"
    },
    {
        question: "Kalimat apa yang paling sering aku bilang ke kamu? hehe",
        options: ["Aku sayang kamu", "Maaf ya sayangg", "Jangan lupa mam sama solat", "Sorry dah namanya juga orang dagang", "Semuanya"],
        correct: 4,
        correctMsg: "Hehe semua itu emang sering aku bilang ke kamu kan sayang wkwk",
        wrongMsg: "Salah sayang, tapi ga cuma itu"
    }
];

let currentQuiz = 0;
let quizScore = 0;

function loadQuiz() {
    if (currentQuiz >= quizData.length) {
        showQuizResult();
        return;
    }
    
    const quiz = quizData[currentQuiz];
    document.getElementById('quizQuestion').textContent = quiz.question;
    
    const optionsHtml = quiz.options.map((option, index) => 
        `<button class="option-btn" onclick="checkAnswer(${index})">${option}</button>`
    ).join('');
    
    document.getElementById('quizOptions').innerHTML = optionsHtml;
    document.getElementById('quizResult').textContent = '';
    document.getElementById('nextQuizBtn').style.display = 'none';
}

function checkAnswer(selectedIndex) {
    const quiz = quizData[currentQuiz];
    const buttons = document.querySelectorAll('.option-btn');
    
    buttons.forEach((btn, index) => {
        btn.disabled = true;
        if (index === quiz.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex && index !== quiz.correct) {
            btn.classList.add('wrong');
        }
    });
    
    if (selectedIndex === quiz.correct) {
        quizScore++;
        document.getElementById('quizResult').textContent = quiz.correctMsg;
    } else {
        document.getElementById('quizResult').textContent = quiz.wrongMsg;
    }
    
    document.getElementById('nextQuizBtn').style.display = 'inline-block';
}

document.getElementById('nextQuizBtn').addEventListener('click', function() {
    currentQuiz++;
    loadQuiz();
});

function showQuizResult() {
    const percentage = (quizScore / quizData.length) * 100;
    let message = '';
    
    if (percentage === 100) {
        message = 'PERFECT! Wahhh kamuu bener semua sayangg, udah klop banget inimah kita, jadi kapan kita nikah sayang hehe';
    } else if (percentage >= 60) {
        message = 'Wahhh kamuu banyak bener nya sayangg, lucuuu bangett pacar akuu, sayang banyak banyak';
    } else {
        message = 'Padahal pertanyaan simpel sayang, masa kamu gabisa jawab nya huhuu sedihh';
    }
    
    document.getElementById('quizQuestion').textContent = `Score: ${quizScore}/${quizData.length}`;
    document.getElementById('quizOptions').innerHTML = '';
    document.getElementById('quizResult').innerHTML = `<h3>${message}</h3>`;
    document.getElementById('nextQuizBtn').style.display = 'none';
}

loadQuiz();

// ===== PHOTO GALLERY =====
const photos = [
    { src: 'images/photo1.png', caption: 'Foto pertama yang kamu kirim ke aku ❤️' },
    { src: 'images/photo2.png', caption: 'Senyum ini yang bikin aku jatuh cinta' },
    { src: 'images/photo3.png', caption: 'Kamu cantik banget sayang' },
    { src: 'images/photo4.png', caption: 'Ini manis banget si sayang sumpah ga boong😍' },
    { src: 'images/photo5.png', caption: 'Kamu tuh punya aura yang selalu bikin aku senyum sendiri.' },
    { src: 'images/photo6.png', caption: 'Kalo pakai kacamata kaya bu guru (bu guru dari anak kita hehe)' },
    { src: 'images/photo7.png', caption: 'Terlihat galak tapi aslinya baik banget☺️' },
    { src: 'images/photo8.png', caption: 'Ini pas lebaran ya? Kamu keliatan anggun banget di sini, sumpah wow.' },
    { src: 'images/photo9.png', caption: 'Putih-putih gini vibes “suster baik hati”. Cantiknya bikin kaget 🤍' },
    { src: 'images/photo10.png', caption: 'Gemes + cantik dalam satu foto? Kamu memang paket lengkap, sayang 😚' }
];

let currentPhoto = 0;

function updatePhoto() {
    document.getElementById('currentPhoto').src = photos[currentPhoto].src;
    document.getElementById('photoCaption').textContent = photos[currentPhoto].caption;
    updateDots();
}

function changePhoto(direction) {
    currentPhoto += direction;
    if (currentPhoto < 0) currentPhoto = photos.length - 1;
    if (currentPhoto >= photos.length) currentPhoto = 0;
    updatePhoto();
}

function createDots() {
    const dotsHtml = photos.map((_, index) => 
        `<span class="dot ${index === 0 ? 'active' : ''}" onclick="goToPhoto(${index})"></span>`
    ).join('');
    document.getElementById('photoDots').innerHTML = dotsHtml;
}

function updateDots() {
    document.querySelectorAll('.dot').forEach((dot, index) => {
        dot.classList.toggle('active', index === currentPhoto);
    });
}

function goToPhoto(index) {
    currentPhoto = index;
    updatePhoto();
}

createDots();
updatePhoto();

// ===== MINI GAME =====
let gameScore = 0;
let gameTime = 30;
let gameInterval = null;
let gameActive = false;

function startGame() {
    gameScore = 0;
    gameTime = 30;
    gameActive = true;
    
    document.getElementById('score').textContent = gameScore;
    document.getElementById('timer').textContent = gameTime;
    document.getElementById('startGameBtn').style.display = 'none';
    document.getElementById('gameResult').textContent = '';
    
    gameInterval = setInterval(() => {
        gameTime--;
        document.getElementById('timer').textContent = gameTime;
        
        if (gameTime <= 0) {
            endGame();
        }
    }, 1000);
    
    spawnHeart();
}

function spawnHeart() {
    if (!gameActive) return;
    
    const gameArea = document.getElementById('gameArea');
    const heart = document.createElement('div');
    heart.className = 'heart-target';
    heart.textContent = '💖';
    heart.style.left = Math.random() * (gameArea.offsetWidth - 50) + 'px';
    heart.style.top = Math.random() * (gameArea.offsetHeight - 50) + 'px';
    
    heart.addEventListener('click', function() {
        gameScore++;
        document.getElementById('score').textContent = gameScore;
        this.remove();
        spawnHeart();
    });
    
    gameArea.appendChild(heart);
    
    setTimeout(() => {
        if (heart.parentElement) {
            heart.remove();
            if (gameActive) spawnHeart();
        }
    }, 1500);
}

function endGame() {
    gameActive = false;
    clearInterval(gameInterval);
    
    document.querySelectorAll('.heart-target').forEach(h => h.remove());
    
    let message = '';
    if (gameScore >= 20) {
        message = 'Wahh Kamu jago banget sayangg, hadiah nya peyukkk yaa🫂';
    } else if (gameScore >= 10) {
        message = '😊 Good job! Lumayan banget!';
    } else {
        message = '😅 Hehe santai aja, yang penting fun!';
    }
    
    document.getElementById('gameResult').innerHTML = `
        <h3>${message}</h3>
        <p>Score Akhir: ${gameScore}</p>
    `;
    
    document.getElementById('startGameBtn').style.display = 'inline-block';
}

// ===== POP-UP MESSAGE INFO =====
function closeMessagePopup() {
    document.getElementById("messageInfoPopup").style.display = "none";
}

function showMessagePopup() {
    document.getElementById("messageInfoPopup").style.display = "flex";
}

// ===== RANDOM MESSAGES =====
const messages = [
    "Aku kangen dan sayang banget sama kamuu",
    "Suatu hari nanti kita bakal ketemu langsung",
    "Maacii banyak banyak yaa sayang udh mau nerima akuu",
    "Kamu adalah alasan aku tersenyum setiap hari",
    "Aku bersyukur punya kamu",
    "Kamu tahu ga? Aku selalu mikirin kamu",
    "Ga sabar pengen peluk kamu langsung",
    "Kamu adalah yang terbaik dalam hidupku",
    "Love you to the moon and back! 🌙",
    "Setiap hari bersamamu adalah anugerah",
    "Kamu bikin hidup aku lebih berwarna",
    "Tetap kuat ya sayang, kita pasti bisa!",
    "Aku bangga punya pacar sekuat kamu",
    "You're my everything ❤️",
    "Aku percaya kita kuat, bukan karena janji, tapi karena kita sama-sama mau ngejaga."
];

function showRandomMessage() {
    const randomMsg = messages[Math.floor(Math.random() * messages.length)];
    const msgElement = document.getElementById('messageText');
    
    msgElement.style.opacity = '0';
    setTimeout(() => {
        msgElement.textContent = randomMsg;
        msgElement.style.transition = 'opacity 0.5s ease';
        msgElement.style.opacity = '1';
    }, 300);
}

function goToStart() {
    goToSection('opening');
}

function closeWeb() {
    window.close();

    window.location.href = "about:blank";
}
