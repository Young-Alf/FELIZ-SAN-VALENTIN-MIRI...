// Función para verificar la respuesta a la pregunta de San Valentín (igual)
function checkValentine(answer) {
    if (answer === 'si') {
        window.location.href = 'menu.html';
    } else if (answer === 'no') {
        const questions = [
            "¿Estás seguro? ¿Quieres ser mi San Valentín? 💖",
            "¿Por favor? ¿Quieres ser mi San Valentín? 😘",
            "¡Vamos, di que sí! ¿Quieres ser mi San Valentín? ❤️",
            "No acepto un no por respuesta. ¿Quieres ser mi San Valentín? 💕"
        ];
        const currentQuestion = document.getElementById('question').textContent;
        const nextIndex = (questions.indexOf(currentQuestion) + 1) % questions.length;
        document.getElementById('question').textContent = questions[nextIndex];
    }
}

// Lógica del pupiletras
const gridSize = 10;
const words = ['AMOR', 'CORAZON', 'BESO', 'FLORES', 'MIRI', 'MORSHI', 'TÚYYO', 'TEAMO', 'TEQUIERO', 'MIMOR'];
let grid = [];
let selectedCells = [];
let foundWords = [];
let score = 0;

function generateGrid() {
    grid = Array(gridSize).fill().map(() => Array(gridSize).fill(''));
    words.forEach(word => {
        let placed = false;
        let attempts = 0;
        while (!placed && attempts < 100) {
            const row = Math.floor(Math.random() * gridSize);
            const col = Math.floor(Math.random() * (gridSize - word.length));
            let canPlace = true;
            for (let i = 0; i < word.length; i++) {
                if (grid[row][col + i] !== '') canPlace = false;
            }
            if (canPlace) {
                for (let i = 0; i < word.length; i++) {
                    grid[row][col + i] = word[i];
                }
                placed = true;
            }
            attempts++;
        }
    });
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            if (grid[i][j] === '') grid[i][j] = String.fromCharCode(65 + Math.floor(Math.random() * 26));
        }
    }
}

function renderGrid() {
    const gridElement = document.getElementById('grid');
    if (!gridElement) return;
    gridElement.innerHTML = '';
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            const cell = document.createElement('div');
            cell.className = 'letra';
            cell.textContent = grid[i][j];
            cell.dataset.row = i;
            cell.dataset.col = j;
            cell.addEventListener('click', selectCell);
            gridElement.appendChild(cell);
        }
    }
}

function selectCell(e) {
    const cell = e.target;
    const row = parseInt(cell.dataset.row);
    const col = parseInt(cell.dataset.col);
    if (cell.classList.contains('seleccionada')) {
        cell.classList.remove('seleccionada');
        selectedCells = selectedCells.filter(c => !(c.row === row && c.col === col));
    } else {
        cell.classList.add('seleccionada');
        selectedCells.push({ row, col });
    }
    checkWord();
}

function checkWord() {
    const word = selectedCells.map(c => grid[c.row][c.col]).join('');
    if (words.includes(word) && !foundWords.includes(word)) {
        foundWords.push(word);
        score++;
        document.getElementById('score').textContent = 'Puntuación: ' + score;
        document.getElementById('message').textContent = `¡Encontraste "${word}"!`;
        selectedCells.forEach(c => {
            const cell = document.querySelector(`[data-row="${c.row}"][data-col="${c.col}"]`);
            cell.classList.add('marcada');
            cell.classList.remove('seleccionada');
        });
        selectedCells = [];
        // Verificar si el juego está completo
        if (foundWords.length === words.length) {
            // Mostrar botón para reclamar premio
            document.getElementById('message').innerHTML += '<br><button onclick="reclamarPremio()">Reclamar Premio 💖</button>';
        }
    }
}

function reclamarPremio() {
    // Mostrar el premio
    document.getElementById('premio').style.display = 'block';
    document.getElementById('message').textContent = '¡Premio reclamado! Disfrútalo. ❤️';
}

window.onload = function() {
    generateGrid();
    renderGrid();
};