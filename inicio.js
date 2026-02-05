const levelButtons = document.querySelectorAll('.level-list button');

levelButtons.forEach(button => {
    button.addEventListener('click', function() {
        const gameURL = this.dataset.game;
        if (gameURL) {
            window.location.href = gameURL;
        } else {
            alert('¡Enlace del juego no definido!');
        }
    });
});

function volverInicio() {
    window.location.href = 'inicio.html';
}

document.addEventListener('DOMContentLoaded', () => {
    const levelButtons = document.querySelectorAll('.level-button');
    const animationDelay = 300; // Milisegundos entre cada animación

    function animateButtons() {
        levelButtons.forEach((button, index) => {
            setTimeout(() => {
                button.classList.add('active');
                setTimeout(() => {
                    button.classList.remove('active');
                }, animationDelay);
            }, index * animationDelay);
        });
    }

    animateButtons(); // Iniciar la animación al cargar la página

    // Agregar event listeners para la navegación después de la animación
    levelButtons.forEach(button => {
        button.addEventListener('click', () => {
            const gameUrl = button.dataset.game;
            window.location.href = gameUrl;
        });
    });
});