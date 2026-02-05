const sectionTitle = document.getElementById('section-title');
const problemDisplay = document.getElementById('problem');
const answerInput = document.getElementById('answer');
const timerDisplay = document.getElementById('exercise-timer');
const scoreDisplay = document.getElementById('score');
const nextLevelButton = document.getElementById('next-level-button');
const nextGameButton = document.getElementById('next-game-button');
const resultMessageDisplay = document.getElementById('result-message');
const finalMessageDisplay = document.getElementById('final-message');
const gameSection = document.getElementById('game-section');

const levels = [
    { name: 'Fácil', count: 20, generate: generateEasyProblem, time: 10 },
    { name: 'Medio', count: 20, generate: generateMediumProblem, time: 15 },
    { name: 'Difícil', count: 20, generate: generateHardProblem, time: 20 },
    { name: 'Muy Difícil', count: 20, generate: generateVeryHardProblem, time: 25 }
];

let currentLevelIndex = 0;
let currentExerciseIndex = 0;
let currentProblem;
let timerInterval;
let timeLeft = levels[currentLevelIndex].time;
let score = 0;
let startTime;
let canAnswer = true; // Bandera para evitar respuestas múltiples
let inputTimeout; // Variable para controlar el timeout del input

function generateEasyProblem() {
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const operator = Math.random() < 0.5 ? '+' : '-';
    const problem = `${num1} ${operator} ${num2}`;
    const answer = eval(problem);
    return { problem, answer };
}

function generateMediumProblem() {
    const num1 = Math.floor(Math.random() * 15) + 5;
    const num2 = Math.floor(Math.random() * 15) + 5;
    const operator = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    let problem = `${num1} ${operator} ${num2}`;
    if (operator === '*') {
        const num3 = Math.floor(Math.random() * 5) + 1;
        problem = `(${num1} ${operator} ${num2}) ${Math.random() < 0.5 ? '+' : '-'} ${num3}`;
    }
    const answer = eval(problem);
    return { problem, answer };
}

function generateHardProblem() {
    const num1 = Math.floor(Math.random() * 20) + 10;
    const num2 = Math.floor(Math.random() * 20) + 10;
    const operator1 = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    const operator2 = ['+', '-'][Math.floor(Math.random() * 2)];
    const num3 = Math.floor(Math.random() * 10) + 2;
    const problem = `(${num1} ${operator1} ${num2}) ${operator2} ${num3}`;
    const answer = eval(problem);
    return { problem, answer };
}

function generateVeryHardProblem() {
    const num1 = Math.floor(Math.random() * 30) + 15;
    const num2 = Math.floor(Math.random() * 30) + 15;
    const operator1 = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    const operator2 = ['+', '-', '*'][Math.floor(Math.random() * 3)];
    const num3 = Math.floor(Math.random() * 15) + 5;
    const problem = `(${num1} ${operator1} ${num2}) ${operator2} ${num3}`;
    const answer = eval(problem);
    return { problem, answer };
}

function loadExercise() {
    canAnswer = true;
    currentProblem = levels[currentLevelIndex].generate();
    problemDisplay.textContent = currentProblem.problem;
    answerInput.value = '';
    resultMessageDisplay.textContent = '';
    timeLeft = levels[currentLevelIndex].time;
    updateTimerDisplay();
    startExerciseTimer();
    startTime = Date.now();
    answerInput.focus();
    nextLevelButton.style.display = 'none';
}

function startExerciseTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        if (timeLeft < 0) {
            clearInterval(timerInterval);
            showResult(false, currentProblem.answer);
            canAnswer = false;
            setTimeout(nextExercise, 1500);
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerDisplay.textContent = timeLeft;
    if (timeLeft < 3) {
        timerDisplay.style.color = '#FF0000';
    } else {
        timerDisplay.style.color = '#FFFF00';
    }
}

function checkAnswer(userAnswer) {
    if (!canAnswer) return;
    clearInterval(timerInterval);
    const correctAnswer = currentProblem.answer;

    if (parseInt(userAnswer) === correctAnswer) {
        const timeTaken = (Date.now() - startTime) / 1000;
        const pointsEarned = Math.max(1, 10 - Math.floor(timeTaken));
        score += pointsEarned;
        showResult(true, correctAnswer, pointsEarned);
    } else {
        showResult(false, correctAnswer);
    }
    scoreDisplay.textContent = score;
    canAnswer = false;
    setTimeout(nextExercise, 1500);
}

function showResult(isCorrect, correctAnswer, points = 0) {
    resultMessageDisplay.textContent = isCorrect ? `¡Correcto! +${points} puntos.` : `¡Incorrecto! La respuesta era ${correctAnswer}.`;
}

function nextExercise() {
    currentExerciseIndex++;
    if (currentExerciseIndex < levels[currentLevelIndex].count) {
        loadExercise();
    } else {
        currentLevelIndex++;
        currentExerciseIndex = 0;
        if (currentLevelIndex < levels.length) {
            sectionTitle.textContent = '¡Nivel Completado!';
            resultMessageDisplay.textContent = `Puntuación del nivel: ${score - levels.slice(0, currentLevelIndex).reduce((sum, level) => sum + level.count * 5, 0)}.`;
            nextLevelButton.style.display = 'inline-block';
        } else {
            endGame();
        }
    }
}

function endGame() {
    gameSection.style.display = 'none';
    const now = new Date();
    const day = String(now.getDate()).padStart(2, '0');
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const year = now.getFullYear();
    const hour = String(now.getHours()).padStart(2, '0');
    const minute = String(now.getMinutes()).padStart(2, '0');
    const second = String(now.getSeconds()).padStart(2, '0');
    const endTime = `${year}-${month}-${day} ${hour}:${minute}:${second}`;

    finalMessageDisplay.textContent = `¡Juego Completado! Puntuación final: ${score} el ${endTime} (hora de Medellín, Colombia). ¡Buen trabajo!`;
    // La redirección ahora se maneja en el event listener global
}

answerInput.addEventListener('input', function() {
    if (!canAnswer) return;
    const userAnswer = this.value.trim();
    const correctAnswer = currentProblem.answer.toString();

    if (userAnswer === correctAnswer) {
        clearTimeout(inputTimeout);
        checkAnswer(userAnswer);
    } else if (userAnswer.length === correctAnswer.length && userAnswer !== correctAnswer) {
        clearTimeout(inputTimeout);
        clearInterval(timerInterval);
        showResult(false, currentProblem.answer);
        canAnswer = false;
        setTimeout(nextExercise, 1500);
    } else if (userAnswer.length > 0 && !correctAnswer.startsWith(userAnswer)) {
        clearTimeout(inputTimeout);
        inputTimeout = setTimeout(() => {
            if (this.value.trim() !== correctAnswer.substring(0, this.value.trim().length)) {
                clearInterval(timerInterval);
                showResult(false, currentProblem.answer);
                canAnswer = false;
                setTimeout(nextExercise, 1500);
            }
        }, 750);
    } else if (userAnswer.length === 0) {
        clearTimeout(inputTimeout);
    }
});

nextLevelButton.addEventListener('click', loadExercise);

// Event listener para el botón "Siguiente Juego" que siempre redirige a pares.html
nextGameButton.addEventListener('click', () => {
    window.location.href = 'pares.html';
});

// Iniciar el juego
loadExercise();