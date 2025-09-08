let stopwatch;
let totalSeconds = 0;
let isRunning = false;

const timerElement = document.getElementById('stopwatch');
const startStopButton = document.getElementById('startStop');
const resetButton = document.getElementById('reset');

startStopButton.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(stopwatch)
        startStopButton.textContent = 'Start';
    } else {
        stopwatch = setInterval(updateStopwatch, 1000)
        startStopButton.textContent = 'Stop';
    }
    isRunning = !isRunning;
});

resetButton.addEventListener('click', () => {
    clearInterval(stopwatch);
    totalSeconds = 0;
    isRunning = false;
    startStopButton.textContent = 'Start';
    timerElement.textContent = '00:00:00';
});

function updateStopwatch() {
    totalSeconds += 1
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    timerElement.textContent = `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(number) {
    return number < 10 ? '0' + number : number;
}