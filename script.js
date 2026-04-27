const characters = ["🍩","👨","👧","🐶","💰","⚪","🎮","🔥"];

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let moves = 0;
let seconds = 0;
let timer;

function startGame() {
  const name = document.getElementById("name").value;

  if (!name) {
    alert("Digite seu nome!");
    return;
  }

  document.body.innerHTML = `
    <header>
      <h2>👤 ${name}</h2>
      <h2>🎮 Memory Game</h2>
      <button onclick="restart()">🔁 Reiniciar</button>
    </header>

    <div class="info">
      <p id="moves">Jogadas: 0</p>
      <p id="time">Tempo: 0s</p>
    </div>

    <div class="grid"></div>

    <div id="win" class="win hidden">
      <h1>🎉 Você venceu!</h1>
      <p id="stats"></p>
      <button onclick="restart()">Jogar novamente</button>
    </div>
  `;

  loadGame();
  startTimer();
}

function startTimer() {
  timer = setInterval(() => {
    seconds++;
    document.getElementById("time").innerText = `Tempo: ${seconds}s`;
  }, 1000);
}

function loadGame() {
  const grid = document.querySelector(".grid");

  const cards = [...characters, ...characters]
    .sort(() => Math.random() - 0.5);

  cards.forEach(char => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
      <div class="front">?</div>
      <div class="back">${char}</div>
    `;

    card.addEventListener("click", () => flip(card, char));

    grid.appendChild(card);
  });
}

function flip(card, char) {
  if (lockBoard || card.classList.contains("open")) return;

  card.classList.add("open");

  if (!firstCard) {
    firstCard = { card, char };
    return;
  }

  secondCard = { card, char };

  moves++;
  document.getElementById("moves").innerText = `Jogadas: ${moves}`;

  checkMatch();
}

function checkMatch() {
  if (firstCard.char === secondCard.char) {
    reset();
    checkWin();
  } else {
    lockBoard = true;

    setTimeout(() => {
      firstCard.card.classList.remove("open");
      secondCard.card.classList.remove("open");

      reset();
    }, 600);
  }
}

function reset() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function checkWin() {
  const opened = document.querySelectorAll(".card.open");

  if (opened.length === characters.length * 2) {
    clearInterval(timer);

    document.getElementById("win").classList.remove("hidden");

    document.getElementById("stats").innerText =
      `Tempo: ${seconds}s | Jogadas: ${moves}`;
  }
}

function restart() {
  location.reload();
}