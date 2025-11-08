// Estatísticas do Pomodoro
let stats = {
    totalPomodoros: 0,
    totalTime: 0, // em segundos
    dailySessions: 0,
    lastDate: new Date().toDateString(),
    dailyHistory: {} // {date: sessions}
};

// Elementos de estatísticas
const totalPomodorosEl = document.getElementById('total-pomodoros');
const totalTimeEl = document.getElementById('total-time');
const dailySessionsEl = document.getElementById('daily-sessions');
const dailyHistoryEl = document.getElementById('daily-history');
const resetStatsBtn = document.getElementById('reset-stats-btn');

// Funções de estatísticas
function loadStats() {
    const savedStats = localStorage.getItem('pomodoroStats');
    if (savedStats) {
        stats = JSON.parse(savedStats);
        // Verificar se é um novo dia
        const today = new Date().toDateString();
        if (stats.lastDate !== today) {
            stats.dailySessions = 0;
            stats.lastDate = today;
        }
    }
    updateStatsDisplay();
}

function saveStats() {
    localStorage.setItem('pomodoroStats', JSON.stringify(stats));
}

function updateStatsDisplay() {
    totalPomodorosEl.textContent = stats.totalPomodoros;
    const hours = Math.floor(stats.totalTime / 3600);
    const minutes = Math.floor((stats.totalTime % 3600) / 60);
    totalTimeEl.textContent = `${hours}h ${minutes}m`;
    dailySessionsEl.textContent = stats.dailySessions;

    // Atualizar histórico diário
    dailyHistoryEl.innerHTML = '';
    Object.keys(stats.dailyHistory).sort().reverse().slice(0, 7).forEach(date => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.textContent = `${date}: ${stats.dailyHistory[date]} sessões`;
        dailyHistoryEl.appendChild(li);
    });
}

function incrementStats() {
    if (currentMode === 'pomodoro') {
        stats.totalPomodoros++;
        stats.totalTime += totalTime;
        stats.dailySessions++;
        const today = new Date().toDateString();
        if (!stats.dailyHistory[today]) {
            stats.dailyHistory[today] = 0;
        }
        stats.dailyHistory[today]++;
        saveStats();
        updateStatsDisplay();
    }
}

// Event listeners para estatísticas
resetStatsBtn.addEventListener('click', () => {
    if (confirm('Tem certeza que deseja resetar todas as estatísticas?')) {
        stats = {
            totalPomodoros: 0,
            totalTime: 0,
            dailySessions: 0,
            lastDate: new Date().toDateString(),
            dailyHistory: {}
        };
        saveStats();
        updateStatsDisplay();
    }
});

// Inicializar estatísticas
loadStats();