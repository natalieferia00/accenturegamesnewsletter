const referenceGridElement = document.querySelector('.reference-grid');
const drawingGridElement = document.querySelector('.drawing-grid');
const checkButton = document.getElementById('checkButton');
const exerciseNumberDisplay = document.getElementById('exercise-number');
const timerDisplay = document.getElementById('timer');
const messageDisplay = document.getElementById('message');
const finalMessageDisplay = document.getElementById('finalMessage');

const gridSize = 5;
const totalExercises = 20;
let currentExercise = 0;
let referencePattern = [];
let playerPattern = Array(gridSize).fill(null).map(() => Array(gridSize).fill(false));
let startTime;
let timerInterval;
let bestTime = Infinity;
let canClick = true;
let gameLost = false; 

const accenturePurple = '#A100FF';
const backgroundColor = '#222';

function createGrid(element) {
    element.innerHTML = '';
    for (let i = 0; i < gridSize * gridSize; i++) {
        const cell = document.createElement('div');
        cell.dataset.index = i;
        element.appendChild(cell);
    }
}

function generateSimplePattern() {
    const pattern = Array(gridSize).fill(null).map(() => Array(gridSize).fill(false));
    const numSquares = 2;
    const filledCells = [];

    while (filledCells.length < numSquares) {
        const row = Math.floor(Math.random() * gridSize);
        const col = Math.floor(Math.random() * gridSize);
        if (!pattern[row][col]) {
            pattern[row][col] = true;
            filledCells.push({ row, col });
        }
    }
    return pattern;
}

function displayPattern(pattern, element) {
    const cells = element.children;
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const index = i * gridSize + j;
            cells[index].classList.toggle('filled', pattern[i][j]);
        }
    }
}

function mirrorPattern(pattern) {
    const mirrored = [];
    for (let i = 0; i < gridSize; i++) {
        mirrored[i] = [];
        for (let j = 0; j < gridSize; j++) {
            mirrored[i][j] = pattern[i][gridSize - 1 - j];
        }
    }
    return mirrored;
}

function resetDrawingGrid() {
    const cells = drawingGridElement.children;
    for (let i = 0; i < cells.length; i++) {
        cells[i].classList.remove('selected');
    }
    playerPattern = Array(gridSize).fill(null).map(() => Array(gridSize).fill(false));
}

function handleDrawingClick(event) {
    if (!canClick || gameLost) return; 
    const cell = event.target;
    if (cell.dataset.index) {
        const index = parseInt(cell.dataset.index);
        const row = Math.floor(index / gridSize);
        const col = index % gridSize;
        playerPattern[row][col] = !playerPattern[row][col];
        cell.classList.toggle('selected', playerPattern[row][col]);
    }
}

function startExercise() {
    resetDrawingGrid();
    referencePattern = generateSimplePattern();
    displayPattern(referencePattern, referenceGridElement);
    exerciseNumberDisplay.textContent = `${currentExercise + 1}`;
    messageDisplay.textContent = '';
    startTime = performance.now();
    clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 10);
    canClick = true;
    gameLost = false;
    finalMessageDisplay.textContent = '';
}

function updateTimer() {
    if (gameLost) return;
    const currentTime = performance.now();
    const elapsedTime = (currentTime - startTime) / 1000;
    timerDisplay.textContent = elapsedTime.toFixed(2) + ' s';
}

function checkAnswer() {
    clearInterval(timerInterval);
    canClick = false;
    const mirroredReference = mirrorPattern(referencePattern);
    const isCorrect = JSON.stringify(playerPattern) === JSON.stringify(mirroredReference);

    if (isCorrect) {
        const timeTaken = (performance.now() - startTime) / 1000;
        messageDisplay.textContent = `¡Correcto! Tiempo: ${timeTaken.toFixed(2)} s`;
        bestTime = Math.min(bestTime, timeTaken);
        currentExercise++;
        if (currentExercise < totalExercises) {
            setTimeout(startExercise, 1500);
        } else {
            endGame();
        }
    } else {
        messageDisplay.textContent = '¡Incorrecto! Has perdido. Intentando de nuevo...';
        gameLost = true;
        setTimeout(startExercise, 2500);
    }
}

function endGame() {
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    const endTime = `${year}-${month}-${day} ${hour}:${minute}:${second}`;

    finalMessageDisplay.textContent = `¡Juego Completado! Tiempo récord: ${bestTime === Infinity ? 'N/A' : bestTime.toFixed(2) + ' s'} finalizado el ${endTime} (hora de Medellín, Colombia).`;
}

// Initialization
createGrid(referenceGridElement);
createGrid(drawingGridElement);
drawingGridElement.addEventListener('click', handleDrawingClick);
startExercise();

// Event listeners
checkButton.addEventListener('click', checkAnswer);

document.addEventListener('DOMContentLoaded', () => {
    const backButtonPares = document.getElementById('back-button-pares');
    if (backButtonPares) {
        backButtonPares.addEventListener('click', () => {
            window.location.href = 'matematicas.html';
        });
    }

    const finishButtonPares = document.getElementById('finish-button-pares');
    if (finishButtonPares) {
        finishButtonPares.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
});