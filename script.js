let timer;
let timeLeft = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let currentMode = 'pomodoro';
let totalTime = 25 * 60;

const timeDisplay = document.getElementById('time-display');
const progressBar = document.getElementById('progress-bar');
const statusText = document.getElementById('status');
const startBtn = document.getElementById('start-btn');
const pauseBtn = document.getElementById('pause-btn');
const resetBtn = document.getElementById('reset-btn');
const pomodoroBtn = document.getElementById('pomodoro-btn');
const shortBreakBtn = document.getElementById('short-break-btn');
const longBreakBtn = document.getElementById('long-break-btn');
const timerDisplay = document.querySelector('.timer-display');

function updateDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timeDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    const progress = ((totalTime - timeLeft) / totalTime) * 100;
    progressBar.style.width = `${100 - progress}%`;
    
    // Update circle animation
    const circle = document.querySelector('.circle');
    const angle = (progress / 100) * 360;
    circle.style.background = `conic-gradient(#007bff ${angle}deg, #e9ecef ${angle}deg)`;
}

function playSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

function startTimer() {
    if (!isRunning) {
        isRunning = true;
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        timerDisplay.classList.add('timer-active');
        
        timer = setInterval(() => {
            timeLeft--;
            updateDisplay();
            
            if (timeLeft <= 0) {
                clearInterval(timer);
                isRunning = false;
                playSound();
                incrementStats(); // Incrementar estatísticas se for Pomodoro
                statusText.textContent = 'Tempo esgotado!';
                startBtn.disabled = false;
                pauseBtn.disabled = true;
                timerDisplay.classList.remove('timer-active');
            }
        }, 1000);
    }
}

function pauseTimer() {
    clearInterval(timer);
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    timerDisplay.classList.remove('timer-active');
}

function resetTimer() {
    clearInterval(timer);
    isRunning = false;
    timeLeft = totalTime;
    updateDisplay();
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    statusText.textContent = 'Pronto para começar';
    timerDisplay.classList.remove('timer-active');
}

function setMode(mode) {
    currentMode = mode;
    if (mode === 'pomodoro') {
        totalTime = 25 * 60;
        statusText.textContent = 'Modo Pomodoro';
    } else if (mode === 'short-break') {
        totalTime = 5 * 60;
        statusText.textContent = 'Pausa Curta';
    } else if (mode === 'long-break') {
        totalTime = 15 * 60;
        statusText.textContent = 'Pausa Longa';
    }
    resetTimer();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

pomodoroBtn.addEventListener('click', () => setMode('pomodoro'));
shortBreakBtn.addEventListener('click', () => setMode('short-break'));
longBreakBtn.addEventListener('click', () => setMode('long-break'));

updateDisplay();