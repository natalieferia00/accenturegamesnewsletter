const board = document.querySelector('.board');
const resetButton = document.getElementById('resetButton');
const finishButton = document.getElementById('finishButton');
const connectionsDisplay = document.getElementById('connections');
const timerDisplayElement = document.querySelector('.timer span');

const colors = ['color-1', 'color-2', 'color-3', 'color-4', 'color-5', 'color-6', 'color-7', 'color-8'];
const numPairs = 6;
let buttons = [];
let selectedButtons = [];
let connectedPairs = [];
let connections = 0;
let startTime;
let timerInterval;
const gameDuration = 60 * 1000;
let gameActive = true;
let gameFinishedManually = false;

function createBoard() {
    const gameColors = [];
    for (const color of colors) {
        for (let i = 0; i < numPairs; i++) {
            gameColors.push(color);
        }
    }

    gameColors.sort(() => Math.random() - 0.5);

    const gridCols = 6;
    board.style.gridTemplateColumns = `repeat(${gridCols}, 1fr)`;

    for (let i = 0; i < gameColors.length; i++) {
        const container = document.createElement('div');
        container.classList.add('button-container');
        const button = document.createElement('button');
        button.classList.add('connect-button', gameColors[i]);
        button.dataset.index = i;
        button.addEventListener('click', handleButtonClick);
        buttons.push(button);
        container.appendChild(button);
        board.appendChild(container);
    }
}

function handleButtonClick(event) {
    if (!gameActive || gameFinishedManually) return;

    const clickedButton = event.target;
    const index = parseInt(clickedButton.dataset.index);

    if (clickedButton.classList.contains('connected')) {
        return;
    }

    if (selectedButtons.length < 2) {
        if (!selectedButtons.includes(clickedButton)) {
            selectedButtons.push(clickedButton);
            clickedButton.classList.add('selected');

            if (selectedButtons.length === 2) {
                const [btn1, btn2] = selectedButtons;
                if (btn1.classList[1] === btn2.classList[1] && btn1 !== btn2) {
                    connectButtons(btn1, btn2);
                } else {
                    setTimeout(() => {
                        btn1.classList.remove('selected');
                        btn2.classList.remove('selected');
                        selectedButtons = [];
                    }, 500);
                }
            }
        } else {
            clickedButton.classList.remove('selected');
            selectedButtons = selectedButtons.filter(btn => btn !== clickedButton);
        }
    }
}

function connectButtons(button1, button2) {
    button1.classList.add('connected');
    button2.classList.add('connected');
    connections++;
    connectionsDisplay.textContent = `Conexiones: ${connections}`;
    selectedButtons = [];
    connectedPairs.push([button1, button2]);

    if (connections === (colors.length * numPairs) / 2) {
        endGame(true);
    }
}

function startTimer() {
    startTime = new Date().getTime();
    timerInterval = setInterval(updateTimerDisplay, 1000);
}

function updateTimerDisplay() {
    if (!gameActive || gameFinishedManually) return;

    const currentTime = new Date().getTime();
    const elapsedTime = currentTime - startTime;
    const remainingTime = gameDuration - elapsedTime;

    if (remainingTime <= 0) {
        endGame(false);
        return;
    }

    const minutes = Math.floor(remainingTime / (1000 * 60));
    const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);
    if (timerDisplayElement) {
        timerDisplayElement.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }

    // Check if all pairs are connected and the time is less than a minute
    if (connections === (colors.length * numPairs) / 2 && elapsedTime < gameDuration) {
        endGame(true);
    }
}

function finishGameManually() {
    if (!gameActive || gameFinishedManually) return;
    gameFinishedManually = true;
    endGame(null);
}

function endGame(winStatus) {
    gameActive = false;
    clearInterval(timerInterval);

    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    const endTime = `${year}-${month}-${day} ${hour}:${minute}:${second} (hora de Bogotá, Colombia)`;

    const elapsedTimeSeconds = Math.floor((new Date().getTime() - startTime) / 1000);
    const elapsedMinutes = Math.floor(elapsedTimeSeconds / 60);
    const remainingSeconds = elapsedTimeSeconds % 60;
    const timeTaken = `${String(elapsedMinutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;

    let message = '';
    if (winStatus === true) {
        message = `¡Ganaste! ¡Encontraste todos los ${connections} pares en ${timeTaken}! Finalizado el ${endTime}.`;
    } else if (winStatus === false) {
        message = `¡Tiempo agotado! Conectaste ${connections} de ${(colors.length * numPairs) / 2} pares. Finalizado el ${endTime}.`;
    } else { // Finalización manual
        message = `Juego finalizado manualmente. Encontraste ${connections} pares en ${timeTaken}. Finalizado el ${endTime}.`;
        if (elapsedTimeSeconds < 60) {
            message += ` ¡Finalizado antes del minuto!`;
        }
    }
    alert(message);
    resetGame();
}

function resetGame() {
    board.innerHTML = '';
    buttons = [];
    selectedButtons = [];
    connectedPairs = [];
    connections = 0;
    connectionsDisplay.textContent = `Conexiones: ${connections}`;
    gameActive = true;
    gameFinishedManually = false;
    if (timerDisplayElement) {
        timerDisplayElement.textContent = '01:00';
    }
    clearInterval(timerInterval);
    createBoard();
    startTimer();
}

createBoard();
startTimer();

resetButton.addEventListener('click', resetGame);
finishButton.addEventListener('click', finishGameManually);