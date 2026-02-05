// crucigrama.js
document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('next-button');
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            window.location.href = 'conectarbotones.html';
        });
    }

    const backButtonCrucigrama = document.getElementById('back-button-crucigrama');
    if (backButtonCrucigrama) {
        backButtonCrucigrama.addEventListener('click', () => {
            window.location.href = 'sopadeletras.html';
        });
    }
});
const gridSize = 20;
const gridContainer = document.querySelector('.crucigrama-grid');
const horizontalCluesList = document.getElementById('horizontal-clues');
const verticalCluesList = document.getElementById('vertical-clues');
const timerDisplayElement = document.createElement('div');
timerDisplayElement.classList.add('timer-retro');
const gameTitle = document.querySelector('.game-title');
gameTitle.parentNode.insertBefore(timerDisplayElement, gameTitle.nextSibling);

const palabras = [
    { palabra: "CODIGO", horizontal: true, fila: 2, columna: 2, pista: "Conjunto de instrucciones para una computadora." },
    { palabra: "INTERNET", horizontal: true, fila: 5, columna: 0, pista: "Red global de computadoras." },
    { palabra: "ALGORITMO", horizontal: true, fila: 8, columna: 4, pista: "Secuencia lógica de pasos para resolver un problema." },
    { palabra: "SOFTWARE", horizontal: true, fila: 12, columna: 1, pista: "Conjunto de programas y datos que permiten operar una computadora." },
    { palabra: "HARDWARE", horizontal: true, fila: 15, columna: 3, pista: "Componentes físicos de una computadora." },
    { palabra: "RED", vertical: true, fila: 0, columna: 2, pista: "Sistema de conexión entre dispositivos." },
    { palabra: "SISTEMA", vertical: true, fila: 3, columna: 5, pista: "Conjunto de elementos interconectados que trabajan juntos." },
    { palabra: "DATOS", vertical: true, fila: 6, columna: 8, pista: "Información sin procesar." },
    { palabra: "NUBE", vertical: true, fila: 9, columna: 12, pista: "Almacenamiento y acceso a datos a través de Internet." },
    { palabra: "ROBOT", vertical: true, fila: 13, columna: 15, pista: "Máquina programable capaz de llevar a cabo tareas." },
    { palabra: "CPU", horizontal: true, fila: 0, columna: 10, pista: "Unidad central de procesamiento." },
    { palabra: "RAM", vertical: true, fila: 1, columna: 10, pista: "Memoria de acceso aleatorio." },
    { palabra: "BIT", horizontal: true, fila: 3, columna: 12, pista: "Unidad básica de información." },
    { palabra: "BYTE", vertical: true, fila: 4, columna: 12, pista: "Conjunto de 8 bits." },
    { palabra: "KERNEL", horizontal: true, fila: 6, columna: 15, pista: "Núcleo del sistema operativo." },
    { palabra: "DRIVER", vertical: true, fila: 7, columna: 17, pista: "Programa que controla un dispositivo." },
    { palabra: "FIREWALL", horizontal: true, fila: 9, columna: 0, pista: "Sistema de seguridad para proteger una red." },
    { palabra: "PROTOCOL", vertical: true, fila: 10, columna: 3, pista: "Conjunto de reglas para la comunicación." },
    { palabra: "SERVIDOR", horizontal: true, fila: 17, columna: 7, pista: "Computadora que proporciona recursos a otras." },
    { palabra: "CLIENTE", vertical: true, fila: 16, columna: 7, pista: "Aplicación o sistema que accede a un servicio." },
    { palabra: "JAVASCRIPT", horizontal: true, fila: 1, columna: 15, pista: "Lenguaje de programación web." },
    { palabra: "ANGULAR", vertical: true, fila: 0, columna: 18, pista: "Framework de JavaScript para interfaces de usuario." },
    { palabra: "REACT", horizontal: true, fila: 19, columna: 0, pista: "Biblioteca de JavaScript para construir interfaces de usuario." },
    { palabra: "NODEJS", vertical: true, fila: 11, columna: 0, pista: "Entorno de ejecución para JavaScript en el servidor." },
    { palabra: "API", horizontal: true, fila: 11, columna: 10, pista: "Interfaz de programación de aplicaciones." },
    { palabra: "DATABASE", vertical: true, fila: 14, columna: 10, pista: "Sistema para almacenar y gestionar datos." },
    { palabra: "HTML", horizontal: true, fila: 13, columna: 0, pista: "Lenguaje de marcado para crear páginas web." },
    { palabra: "CSS", vertical: true, fila: 15, columna: 5, pista: "Lenguaje de estilos para páginas web." },
    { palabra: "DEBUG", horizontal: true, fila: 4, columna: 15, pista: "Proceso para encontrar y corregir errores." },
    { palabra: "DEPLOY", vertical: true, fila: 2, columna: 1, pista: "Poner en producción una aplicación." }
];

let gridData = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));
let clueNumber = 1;
const placedWords = [];
let startTime;
let timerInterval;
const timeLimitSeconds = 5400; 
let gameActive = true;

function createGrid() {
    gridContainer.innerHTML = '';
    gridData = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));
    clueNumber = 1;
    placedWords.length = 0;
    horizontalCluesList.innerHTML = '';
    verticalCluesList.innerHTML = '';

 
    let placementAttempts = 0;
    const maxPlacementAttempts = 1000; 

    palabras.forEach(palabraInfo => {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 100) { 
            attempts++;
            const fila = palabraInfo.fila;
            const columna = palabraInfo.columna;
            const horizontal = palabraInfo.horizontal;
            const palabra = palabraInfo.palabra.toUpperCase();

            if (canPlaceWord(palabra, fila, columna, horizontal, gridData)) {
                placeWordInGrid(palabra, fila, columna, horizontal, gridData, palabraInfo);
                placed = true;
            } else {
                // Estrategia de colocación aleatoria (más robusta)
                const randomFila = Math.floor(Math.random() * gridSize);
                const randomColumna = Math.floor(Math.random() * gridSize);
                if (canPlaceWord(palabra, randomFila, randomColumna, horizontal, gridData)) {
                    palabraInfo.fila = randomFila;
                    palabraInfo.columna = randomColumna;
                    placeWordInGrid(palabra, randomFila, randomColumna, horizontal, gridData, palabraInfo);
                    placed = true;
                }
            }
            if (placementAttempts > maxPlacementAttempts) {
                console.warn(`No se pudieron colocar todas las palabras.`);
                gameActive = false;
                clearInterval(timerInterval);
                timerDisplayElement.textContent = 'Error al generar el crucigrama';
                return;
            }
        }
        if (!placed) {
            console.warn(`No se pudo colocar la palabra "${palabraInfo.palabra}" después de varios intentos.`);
        }
        placementAttempts++;
    });

    if (gameActive) {
        for (let i = 0; i < gridSize; i++) {
            for (let j = 0; j < gridSize; j++) {
                const cellDiv = document.createElement('div');
                cellDiv.classList.add('cell');
                if (gridData[i][j] !== '') {
                    cellDiv.classList.add('filled');
                    const input = document.createElement('input');
                    input.type = 'text';
                    input.maxLength = 1;
                    input.dataset.row = i;
                    input.dataset.col = j;
                    cellDiv.appendChild(input);
                }
                const startWord = placedWords.find(pw =>
                    (pw.horizontal && pw.fila === i && pw.columna === j && pw.palabra[0] === gridData[i][j]) ||
                    (pw.vertical && pw.fila === i && pw.columna === j && pw.palabra[0] === gridData[i][j])
                );
                if (startWord && startWord.numeroPista) {
                    cellDiv.classList.add('start-number');
                    cellDiv.dataset.number = startWord.numeroPista;
                }
                gridContainer.appendChild(cellDiv);
            }
        }
        populateClues();
        startTimer();
    }
}

function canPlaceWord(palabra, fila, columna, horizontal, grid) {
    const longitud = palabra.length;
    if (horizontal) {
        if (columna + longitud > gridSize) return false;
        for (let i = 0; i < longitud; i++) {
            if (grid[fila][columna + i] !== '' && grid[fila][columna + i] !== palabra[i]) {
                return false;
            }
           
            if ((i > 0 && columna + i < gridSize && grid[fila][columna + i - 1] !== '' && grid[fila][columna + i - 1] !== palabra[i - 1]) ||
                (i < longitud - 1 && columna + i + 1 < gridSize && grid[fila][columna + i + 1] !== '' && grid[fila][columna + i + 1] !== palabra[i + 1]) ||
                (fila > 0 && grid[fila - 1][columna + i] !== '') ||
                (fila < gridSize - 1 && grid[fila + 1][columna + i] !== '')) {
                if (i > 0 && grid[fila][columna + i - 1] === palabra[i - 1]) continue;
                if (i < longitud - 1 && grid[fila][columna + i + 1] === palabra[i + 1]) continue;
                if (fila > 0 && grid[fila - 1][columna + i] !== '') return false;
                if (fila < gridSize - 1 && grid[fila + 1][columna + i] !== '') return false;
            }
        }
    } else {
        if (fila + longitud > gridSize) return false;
        for (let i = 0; i < longitud; i++) {
            if (grid[fila + i][columna] !== '' && grid[fila + i][columna] !== palabra[i]) {
                return false;
            }
         
            if ((i > 0 && fila + i < gridSize && grid[fila + i - 1][columna] !== '' && grid[fila + i - 1][columna] !== palabra[i - 1]) ||
                (i < longitud - 1 && fila + i + 1 < gridSize && grid[fila + i + 1][columna] !== '' && grid[fila + i + 1][columna] !== palabra[i + 1]) ||
                (columna > 0 && grid[fila + i][columna - 1] !== '') ||
                (columna < gridSize - 1 && grid[fila + i][columna + 1] !== '')) {
                if (i > 0 && grid[fila + i - 1][columna] === palabra[i - 1]) continue;
                if (i < longitud - 1 && grid[fila + i + 1][columna] === palabra[i + 1]) continue;
                if (columna > 0 && grid[fila + i][columna - 1] !== '') return false;
                if (columna < gridSize - 1 && grid[fila + i][columna + 1] !== '') return false;
            }
        }
    }
    return true;
}

function placeWordInGrid(palabra, fila, columna, horizontal, grid, palabraInfo) {
    const longitud = palabra.length;
    if (horizontal) {
        for (let i = 0; i < longitud; i++) {
            grid[fila][columna + i] = palabra[i];
        }
    } else {
        for (let i = 0; i < longitud; i++) {
            grid[fila + i][columna] = palabra[i];
        }
    }
    palabraInfo.numeroPista = clueNumber++;
    placedWords.push(palabraInfo);
}

function populateClues() {
    const horizontalClues = placedWords.filter(p => p.horizontal).sort((a, b) => a.numeroPista - b.numeroPista);
    const verticalClues = placedWords.filter(p => !p.horizontal).sort((a, b) => a.numeroPista - b.numeroPista);

    horizontalClues.forEach(clue => {
        const listItem = document.createElement('li');
        listItem.textContent = `${clue.numeroPista}. ${clue.pista}`;
        horizontalCluesList.appendChild(listItem);
    });

    verticalClues.forEach(clue => {
        const listItem = document.createElement('li');
        listItem.textContent = `${clue.numeroPista}. ${clue.pista}`;
        verticalCluesList.appendChild(listItem);
    });
}

function startTimer() {
    startTime = new Date();
    timerInterval = setInterval(updateTimerDisplay, 1000);
}

function updateTimerDisplay() {
    if (!gameActive) return;
    const currentTime = new Date();
    const elapsedTime = Math.floor((currentTime - startTime) / 1000);
    const remainingTime = timeLimitSeconds - elapsedTime;

    if (remainingTime <= 0) {
        clearInterval(timerInterval);
        timerDisplayElement.textContent = 'Tiempo Agotado';
        gameLost();
        return;
    }

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;
    timerDisplayElement.textContent = `${minutes < 10 ? '0' : ''}${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function gameLost() {
    gameActive = false;
    alert('¡Tiempo agotado! No completaste el crucigrama.');
  
}

createGrid();


const inputCells = document.querySelectorAll('.crucigrama-grid input');
inputCells.forEach(input => {
    input.addEventListener('input', () => {

        const allFilled = Array.from(inputCells).every(input => input.value !== '');
        if (allFilled) {
            checkSolution();
        }
    });
});

function checkSolution() {
    let correct = true;
    for (const palabraInfo of placedWords) {
        const palabra = palabraInfo.palabra.toUpperCase();
        const fila = palabraInfo.fila;
        const columna = palabraInfo.columna;
        const horizontal = palabraInfo.horizontal;

        for (let i = 0; i < palabra.length; i++) {
            const row = horizontal ? fila : fila + i;
            const col = horizontal ? columna + i : columna;
            const inputCell = document.querySelector(`.crucigrama-grid input[data-row="${row}"][data-col="${col}"]`);
            if (!inputCell || inputCell.value.toUpperCase() !== palabra[i]) {
                correct = false;
                break;
            }
        }
        if (!correct) break;
    }

    if (correct) {
        gameWon();
    }
}

function gameWon() {
    gameActive = false;
    clearInterval(timerInterval);
    const endTime = new Date();
    const timeTakenSeconds = Math.floor((endTime - startTime) / 1000);
    const minutes = Math.floor(timeTakenSeconds / 60);
    const seconds = timeTakenSeconds % 60;
    alert(`¡Crucigrama completado! Tiempo: ${minutes}:${seconds < 10 ? '0' : ''}${seconds}.`);
}