 // DOM Elements
 const minutesEl = document.getElementById("minutes");
 const secondsEl = document.getElementById("seconds");
 const timeInput = document.getElementById("timeInput");
 const progressFill = document.getElementById("progress-fill");
 const startBtn = document.getElementById("startBtn");
 const stopBtn = document.getElementById("stopBtn");
 const resumeBtn = document.getElementById("resumeBtn");
 const resetBtn = document.getElementById("resetBtn");
 const inputArea = document.getElementById("input-area");
 const timerDisplayArea = document.getElementById("timer-display-area");
 const finishMessage = document.getElementById("finish-message");
 const alarmSound = document.getElementById("alarmSound");

 // Timer State
 let totalTime = 0;
 let remainingTime = 0;
 let timerInterval = null;
 let isRunning = false;
 const circumference = 2 * Math.PI * 110; // r = 110

 function updateDisplay() {
     const min = String(Math.floor(remainingTime / 60)).padStart(2, '0');
     const sec = String(remainingTime % 60).padStart(2, '0');

     // Add a 'tick' animation class on change
     if (minutesEl.textContent !== min) minutesEl.classList.add('tick');
     if (secondsEl.textContent !== sec) secondsEl.classList.add('tick');

     minutesEl.textContent = min;
     secondsEl.textContent = sec;

     // Update progress bar
     const offset = circumference * (1 - (remainingTime / totalTime));
     progressFill.style.strokeDashoffset = isNaN(offset) ? circumference : offset;

     // Remove tick class after animation
     setTimeout(() => {
         minutesEl.classList.remove('tick');
         secondsEl.classList.remove('tick');
     }, 200);
 }

 function runTimer() {
     if (remainingTime <= 0) {
         clearInterval(timerInterval);
         isRunning = false;
         timerDisplayArea.classList.add('hidden');
         finishMessage.classList.add('show'); // Show "Time's Up!" with animation
         alarmSound.play();
         toggleControls(true);
         return;
     }
     remainingTime--;
     updateDisplay();
 }

 function start() {
     const inputVal = parseInt(timeInput.value);
     if (isNaN(inputVal) || inputVal <= 0) {
         alert("⛔ Please enter a valid number of minutes.");
         return;
     }
     if (isRunning) return;

     totalTime = inputVal * 60;
     remainingTime = totalTime;
     isRunning = true;
     timerInterval = setInterval(runTimer, 1000);

     updateDisplay();
     toggleControls();
 }

 function setAndStart(minutes) {
     timeInput.value = minutes;
     start();
 }

 function stop() {
     clearInterval(timerInterval);
     isRunning = false;
     stopBtn.classList.remove('hidden');
     resumeBtn.classList.remove('hidden');
     startBtn.classList.remove('pulse'); // Remove pulse on stop
 }

 function resume() {
     if (!isRunning && remainingTime > 0) {
         isRunning = true;
         timerInterval = setInterval(runTimer, 1000);
         stopBtn.classList.remove('hidden');
         resumeBtn.classList.add('hidden');
         startBtn.classList.remove('pulse'); // Remove pulse on resume
     }
 }

 function reset() {
     clearInterval(timerInterval);
     isRunning = false;
     remainingTime = 0;
     totalTime = 0;
     timeInput.value = "";
     updateDisplay();
     toggleControls(true);
     finishMessage.classList.remove('show'); // Hide "Time's Up!"
     timerDisplayArea.classList.remove('hidden');
     alarmSound.pause();
     alarmSound.currentTime = 0;
     startBtn.classList.add('pulse'); // Add pulse back on reset
 }

 function toggleControls(isReset = false) {
     inputArea.classList.toggle('hidden', !isReset);
     startBtn.classList.toggle('hidden', !isReset);
     stopBtn.classList.toggle('hidden', isReset);
     resumeBtn.classList.add('hidden'); // Always hide resume initially
     if (isReset) {
         startBtn.classList.add('pulse');
     } else {
         startBtn.classList.remove('pulse');
     }
 }

 // Initial setup
 progressFill.style.strokeDasharray = circumference;
 progressFill.style.strokeDashoffset = circumference;
 updateDisplay();
 startBtn.classList.add('pulse'); // Initial pulse on start button