const gameCanvas = document.getElementById('gameCanvas');
const lixeira = document.getElementById('lixeira');
const scoreboard = document.getElementById('scoreboard');
const scoreSpan = document.getElementById('score');
const message = document.getElementById('message');

const loginForm = document.getElementById('loginForm');
const loginBtn = document.getElementById('loginBtn');
const nomeInput = document.getElementById('nome');
const telefoneInput = document.getElementById('telefone');
const emailInput = document.getElementById('email');

const userDisplay = document.getElementById('userDisplay');

let score = 0;
let interval;
let gameRunning = false;

const itens = ['📚', '🖊️', '🖌️', '🎨', '🖍️', '📏', '✂️', '🎒'];

// --- colisão ---
function isColliding(rect1, rect2) {
  return !(
    rect1.right < rect2.left ||
    rect1.left > rect2.right ||
    rect1.bottom < rect2.top ||
    rect1.top > rect2.bottom
  );
}

// --- cria item que cai ---
function criarItem() {
  const item = document.createElement('div');
  item.classList.add('item');
  item.innerText = itens[Math.floor(Math.random() * itens.length)];

  const left = Math.random() * (gameCanvas.clientWidth - 50);
  item.style.left = `${left}px`;
  item.style.top = `-50px`;

  gameCanvas.appendChild(item);

  let posY = -50;
  const speed = 8 + Math.random() * 4;

  function queda() {
    if (!gameRunning) {
      if (gameCanvas.contains(item)) {
        gameCanvas.removeChild(item);
      }
      return;
    }

    posY += speed;
    item.style.top = `${posY}px`;

    const itemRect = item.getBoundingClientRect();
    const lixeiraRect = lixeira.getBoundingClientRect();

    if (isColliding(itemRect, lixeiraRect)) {
      score += 150;
      scoreSpan.textContent = score;
      if (gameCanvas.contains(item)) gameCanvas.removeChild(item);
      return;
    } else if (posY > window.innerHeight) {
      score -= 300;
      if (score < 0) score = 0;
      scoreSpan.textContent = score;
      if (gameCanvas.contains(item)) gameCanvas.removeChild(item);
      return;
    }

    requestAnimationFrame(queda);
  }

  requestAnimationFrame(queda);
}

// --- inicia jogo ---
function startGame() {
  score = 0;
  scoreSpan.textContent = score;
  scoreboard.style.display = 'block';
  message.style.display = 'none';

  loginForm.style.display = 'none';

  gameRunning = true;
  interval = setInterval(criarItem, 400);

  document.addEventListener('mousemove', seguirMouse);

  setTimeout(() => {
    endGame();
  }, 30000);
}

// --- fim de jogo ---
function endGame() {
  gameRunning = false;
  clearInterval(interval);

  const itensAtivos = gameCanvas.querySelectorAll('.item');
  itensAtivos.forEach(item => gameCanvas.removeChild(item));

  const overlay = document.createElement('div');
  overlay.id = 'gameOverOverlay';
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.color = '#fff';
  overlay.style.fontSize = '2em';
  overlay.style.zIndex = 1000;

  const mensagem = document.createElement('div');
  mensagem.textContent = `Fim de jogo! Pontuação: ${score}`;
  mensagem.style.marginBottom = '20px';

  const btnVoltar = document.createElement('button');
  btnVoltar.textContent = 'Voltar ao Início';
  btnVoltar.style.fontSize = '1em';
  btnVoltar.style.padding = '10px 20px';
  btnVoltar.style.cursor = 'pointer';

  btnVoltar.addEventListener('click', () => {
    document.body.removeChild(overlay);

    score = 0;
    scoreSpan.textContent = '0';
    scoreboard.style.display = 'none';
    message.style.display = 'block';

    loginForm.style.display = 'block';
    userDisplay.style.display = 'none';

    posicionarLixeiraFixada();
  });

  overlay.appendChild(mensagem);
  overlay.appendChild(btnVoltar);

  document.body.appendChild(overlay);

  document.removeEventListener('mousemove', seguirMouse);
}

// --- movimenta a lixeira com mouse ou toque ---
function moverLixeira(x) {
  const minX = lixeira.offsetWidth / 2;
  const maxX = window.innerWidth - minX;

  if (x < minX) x = minX;
  if (x > maxX) x = maxX;

  lixeira.style.position = 'fixed';
  lixeira.style.bottom = '10px';
  lixeira.style.left = `${x}px`;
  lixeira.style.top = '';
  lixeira.style.transform = 'translateX(-50%)';
}

// Mouse
function seguirMouse(e) {
  moverLixeira(e.clientX);
}

// Touch
function seguirToque(e) {
  const touch = e.touches[0];
  moverLixeira(touch.clientX);
}

// Adicionando eventos
document.addEventListener('mousemove', seguirMouse);
document.addEventListener('touchmove', seguirToque, { passive: false });

// --- posição inicial da lixeira ---
function posicionarLixeiraFixada() {
  lixeira.style.position = 'fixed';
  lixeira.style.left = '50%';
  lixeira.style.bottom = '10px';
  lixeira.style.top = '';
  lixeira.style.transform = 'translateX(-50%)';
}

posicionarLixeiraFixada();

// --- botão iniciar ---
loginBtn.addEventListener('click', () => {
  const nome = nomeInput.value.trim();
  const telefone = telefoneInput.value.trim();
  const email = emailInput.value.trim();

  if (!nome || !telefone || !email) {
    alert('Por favor, preencha todos os campos para entrar.');
    return;
  }

  alert(`Bem-vindo(a), ${nome}! O jogo vai começar.`);

  userDisplay.textContent = `Usuário: ${nome}`;
  userDisplay.style.display = 'block';

  startGame();
  
});
