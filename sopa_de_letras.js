document.addEventListener('DOMContentLoaded', () => {
    const nextButton = document.getElementById('next-button');
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            window.location.href = 'crucigrama.html';
        });
    }

    const backToIndexButton = document.getElementById('back-to-index');
    if (backToIndexButton) {
        backToIndexButton.addEventListener('click', () => {
            window.location.href = 'index.html';
        });
    }
});
const wordsToFind = ["CODIGO", "INTERNET", "ALGORITMO", "SOFTWARE", "HARDWARE", "RED", "SISTEMA", "DATOS", "NUBE", "ROBOT",
    "CPU", "RAM", "BIT", "BYTE", "KERNEL", "DRIVER", "FIREWALL", "PROTOCOL", "SERVIDOR", "CLIENTE",
    "API", "PLUGIN", "DATABASE", "ENCRIPTAR", "DEBUGEAR", "COMPILAR", "VARIABLE", "FUNCION", "CLASE", "OBJETO"];
const gridSize = 18; 
const gridContainer = document.querySelector('.grid-container');
const wordList = document.querySelector('.word-list');
const foundCountSpan = document.getElementById('found-count');
const totalCountSpan = document.getElementById('total-count');
const timerDisplayElement = document.getElementById('timer-display');
const winMessageElement = document.getElementById('win-message');

let grid = [];
let selectedLetters = [];
let foundWords = [];
let startTime;
let timerInterval;
const timeLimitSeconds = 3600;
let gameActive = true;

totalCountSpan.textContent = wordsToFind.length;

function createWordList() {
    wordsToFind.forEach(word => {
        const listItem = document.createElement('li');
        listItem.textContent = word.toUpperCase();
        listItem.dataset.word = word.toUpperCase();
        wordList.appendChild(listItem);
    });
}

function createGrid() {
    grid = Array(gridSize).fill(null).map(() => Array(gridSize).fill(''));
    placeWords();
    fillEmptySpaces();
    renderGrid();
}

function placeWords() {
  
    const sortedWords = [...wordsToFind].sort((a, b) => b.length - a.length);
    sortedWords.forEach(word => {
        placeWord(word.toUpperCase());
    });
}

function placeWord(word) {
    let placed = false;
    let attempts = 0;
    while (!placed && attempts < 200) {
        attempts++;
        const direction = Math.floor(Math.random() * 8);
        const row = Math.floor(Math.random() * gridSize);
        const col = Math.floor(Math.random() * gridSize);

        if (canPlaceWord(word, row, col, direction)) {
            placeWordInGrid(word, row, col, direction);
            placed = true;
        }
    }
    if (!placed) {
        console.warn(`No se pudo colocar la palabra: ${word}`);
    }
}

function canPlaceWord(word, row, col, direction) {
    const len = word.length;
    for (let i = 0; i < len; i++) {
        let newRow = row;
        let newCol = col;
        switch (direction) {
            case 0: newCol += i; break;
            case 1: newRow += i; newCol += i; break;
            case 2: newRow += i; break;
            case 3: newRow += i; newCol -= i; break;
            case 4: newCol -= i; break;
            case 5: newRow -= i; newCol -= i; break;
            case 6: newRow -= i; break;
            case 7: newRow -= i; newCol += i; break;
        }
        if (newRow < 0 || newRow >= gridSize || newCol < 0 || newCol >= gridSize || (grid[newRow][newCol] !== '' && grid[newRow][newCol] !== word[i])) {
            return false;
        }
    }
    return true;
}

function placeWordInGrid(word, row, col, direction) {
    const len = word.length;
    for (let i = 0; i < len; i++) {
        let newRow = row;
        let newCol = col;
        switch (direction) {
            case 0: newCol += i; break;
            case 1: newRow += i; newCol += i; break;
            case 2: newRow += i; break;
            case 3: newRow += i; newCol -= i; break;
            case 4: newCol -= i; break;
            case 5: newRow -= i; newCol -= i; break;
            case 6: newRow -= i; break;
            case 7: newRow -= i; newCol += i; break;
        }
        grid[newRow][newCol] = word[i];
    }
}

function fillEmptySpaces() {
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (grid[i][j] === '') {
                grid[i][j] = alphabet[Math.floor(Math.random() * alphabet.length)];
            }
        }
    }
}

function renderGrid() {
    gridContainer.innerHTML = '';
    grid.forEach((row, rowIndex) => {
        const rowDiv = document.createElement('div');
        rowDiv.classList.add('grid-row');
        row.forEach((letter, colIndex) => {
            const cell = document.createElement('div');
            cell.classList.add('grid-cell');
            cell.textContent = letter;
            cell.dataset.row = rowIndex;
            cell.dataset.col = colIndex;
            cell.addEventListener('mousedown', startSelection);
            cell.addEventListener('mouseup', endSelection);
            cell.addEventListener('mousemove', continueSelection);
            rowDiv.appendChild(cell);
        });
        gridContainer.appendChild(rowDiv);
    });
}

let isSelecting = false;
let startCell = null;
let currentSelection = [];

function startSelection(e) {
    if (!gameActive) return;
    isSelecting = true;
    startCell = e.target;
    currentSelection = [startCell];
    startCell.classList.add('selected');
}

function continueSelection(e) {
    if (!gameActive || !isSelecting || !startCell) return;
    const currentCell = e.target;
    if (currentCell.classList.contains('grid-cell') && !currentSelection.includes(currentCell)) {
        const startRow = parseInt(startCell.dataset.row);
        const startCol = parseInt(startCell.dataset.col);
        const currentRow = parseInt(currentCell.dataset.row);
        const currentCol = parseInt(currentCell.dataset.col);

        const deltaRow = Math.abs(currentRow - startRow);
        const deltaCol = Math.abs(currentCol - startCol);

        if ((deltaRow === 0 && deltaCol <= currentSelection.length) ||
            (deltaCol === 0 && deltaRow <= currentSelection.length) ||
            (deltaRow === deltaCol && deltaRow <= currentSelection.length)) {
            currentSelection.push(currentCell);
            currentCell.classList.add('selected');
        }
    }
}

function endSelection() {
    if (!gameActive || !isSelecting || currentSelection.length === 0) {
        clearSelection();
        return;
    }

    const selectedWord = currentSelection.map(cell => cell.textContent).join('');
    const foundWordElement = Array.from(wordList.children).find(li => li.dataset.word === selectedWord);

    if (foundWordElement && !foundWords.includes(selectedWord)) {
        foundWords.push(selectedWord);
        foundWordElement.classList.add('found');
        foundCountSpan.textContent = foundWords.length;

        currentSelection.forEach(cell => cell.classList.add('correct'));
        clearSelection();
        if (foundWords.length === wordsToFind.length) {
            gameWon();
        }
    } else {
        currentSelection.forEach(cell => cell.classList.remove('selected'));
        clearSelection();
    }

    isSelecting = false;
    startCell = null;
    currentSelection = [];
}

function clearSelection() {
    document.querySelectorAll('.grid-cell.selected').forEach(cell => cell.classList.remove('selected'));
    isSelecting = false;
    startCell = null;
    currentSelection = [];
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

function gameWon() {
    gameActive = false;
    clearInterval(timerInterval);
    const endTime = new Date();
    const timeTakenSeconds = Math.floor((endTime - startTime) / 1000);
    const minutes = Math.floor(timeTakenSeconds / 60);
    const seconds = timeTakenSeconds % 60;
    const winMessage = `¡Ganaste! Encontraste todas las palabras en ${minutes}:${seconds < 10 ? '0' : ''}${seconds}.`;
    winMessageElement.textContent = winMessage;
    alert(winMessage + " El puesto se determinará.");
}

function gameLost() {
    gameActive = false;
    alert('¡Tiempo agotado! No encontraste todas las palabras.');
}

createWordList();
createGrid();
startTimer();

gridContainer.addEventListener('touchstart', startSelectionTouch);
gridContainer.addEventListener('touchend', endSelectionTouch);
gridContainer.addEventListener('touchmove', continueSelectionTouch);

function getCellFromTouch(event) {
    const touch = event.touches[0];
    const rect = gridContainer.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    const rowHeight = rect.height / gridSize;
    const colWidth = rect.width / gridSize;
    const rowIndex = Math.floor(y / rowHeight);
    const colIndex = Math.floor(x / colWidth);

    if (rowIndex >= 0 && rowIndex < gridSize && colIndex >= 0 && colIndex < gridSize) {
        return gridContainer.children[rowIndex * gridSize + colIndex].firstChild; 
    }
    return null;
}

function startSelectionTouch(e) {
    if (!gameActive) return;
    e.preventDefault();
    const startCell = getCellFromTouch(e);
    if (startCell && startCell.classList.contains('grid-cell')) {
        isSelecting = true;
        startCellTouch = startCell;
        currentSelection = [startCell];
        startCell.classList.add('selected');
    }
}

function continueSelectionTouch(e) {
    if (!gameActive || !isSelecting || !startCellTouch) return;
    e.preventDefault(); 
    const currentCell = getCellFromTouch(e);
    if (currentCell && currentCell.classList.contains('grid-cell') && !currentSelection.includes(currentCell)) {
     
       
    }
}

function endSelectionTouch(e) {
    if (!gameActive || !isSelecting || currentSelection.length === 0) {
        clearSelection();
        return;
    }
    e.preventDefault(); 
    
  
    isSelecting = false;
    startCellTouch = null;
    currentSelection = [];
}