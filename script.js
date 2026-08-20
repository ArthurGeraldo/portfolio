// 1. Lógica da Tela de Carregamento (Boot Screen)
const progressBar = document.getElementById('progress-bar');
const bootScreen = document.getElementById('boot-screen');
const bootStatus = document.getElementById('boot-status');
let progress = 0;

const bootInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 15) + 5;

    if (progress >= 100) {
        progress = 100;
        progressBar.style.width = progress + '%';
        bootStatus.innerText = "System Ready.";
        clearInterval(bootInterval);

        setTimeout(() => {
            bootScreen.style.opacity = '0';
            setTimeout(() => {
                bootScreen.style.display = 'none';
                startMainTyping();
            }, 500);
        }, 400);
    } else {
        progressBar.style.width = progress + '%';
        if(progress > 30 && progress < 70) {
            bootStatus.innerText = "Carregando extensões do sistema...";
        } else if(progress >= 70) {
            bootStatus.innerText = "Configurando interface de usuário...";
        }
    }
}, 120);

// 2. Efeito Código Caindo (Sutil)
const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = [];

for (let x = 0; x < columns; x++) { drops[x] = 1; }

function drawMatrix() {
    ctx.fillStyle = 'rgba(26, 26, 26, 0.1)'; // Mesma cor do fundo para apagar suave
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#6c92a6';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
        const text = letters.charAt(Math.floor(Math.random() * letters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
        }
        drops[i]++;
    }
}
setInterval(drawMatrix, 40);

window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// 3. Efeito de digitação da tela principal
const mainTextArray = "> Login efetuado. Bem-vindo ao NAVI.";
const typingElement = document.getElementById("main-terminal-text");
let textIndex = 0;

function startMainTyping() {
    if (textIndex < mainTextArray.length) {
        typingElement.innerHTML += mainTextArray.charAt(textIndex);
        textIndex++;
        setTimeout(startMainTyping, 40);
    }
}

// 4. Rolagem suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});