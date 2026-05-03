// Timer Variables
let timerInterval;
let timeRemaining = 25 * 60; // 25 minutes in seconds
let isRunning = false;
let isStudyMode = true; // true = study, false = break
let sessionCount = 0;

// DOM Elements
const timerDisplay = document.getElementById('timerDisplay');
const timerMode = document.getElementById('timerMode');
const sessionCountDisplay = document.getElementById('sessionCount');

// Motivational Quotes Array
const motivationalQuotes = [
    { text: "Believe you can and you're halfway there!", author: "Theodore Roosevelt" },
    { text: "Success is the sum of small efforts repeated day in and day out.", author: "Robert Collier" },
    { text: "Don't stop when you're tired. Stop when you're done.", author: "Unknown" },
    { text: "Your future is created by what you do today, not tomorrow.", author: "Unknown" },
    { text: "Learning never exhausts the mind.", author: "Leonardo da Vinci" },
    { text: "The expert in anything was once a beginner.", author: "Helen Hayes" },
    { text: "Education is the passport to the future.", author: "Unknown" },
    { text: "Study hard, for the well is deep, and our brains are shallow.", author: "Rita Mae Brown" },
    { text: "There are no secrets to success. It is the result of preparation, hard work, and learning from failure.", author: "Colin Powell" },
    { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { text: "You don't have to be great to start, but you have to start to be great.", author: "Zig Ziglar" },
    { text: "Every master was once a disaster.", author: "Unknown" },
    { text: "Success doesn't come from what you do occasionally, it comes from what you do consistently.", author: "Marie Forleo" },
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain" },
    { text: "Your limitation—it's only your imagination.", author: "Unknown" }
];

// Break Time Quotes
const breakQuotes = [
    { text: "Take a breath. You've earned this break! 🌟", author: "Your Study Planner" },
    { text: "Rest is not idleness. It's preparation for the next challenge!", author: "Unknown" },
    { text: "Great job! A short break will help you learn better.", author: "Your Study Planner" },
    { text: "Refresh, recharge, and come back stronger!", author: "Unknown" }
];

// Load saved session count from localStorage
if (localStorage.getItem('pomodoroSessions')) {
    sessionCount = parseInt(localStorage.getItem('pomodoroSessions'));
    sessionCountDisplay.textContent = sessionCount;
}

// Function to format time as MM:SS
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

// Function to update the timer display
function updateDisplay() {
    timerDisplay.textContent = formatTime(timeRemaining);
}

// Function to start the timer
function startTimer() {
    if (!isRunning) {
        isRunning = true;
        timerInterval = setInterval(() => {
            timeRemaining--;
            updateDisplay();

            // Check if timer finished
            if (timeRemaining <= 0) {
                playAlarm();
                switchMode();
            }
        }, 1000); // Run every 1 second
    }
}

// Function to pause the timer
function pauseTimer() {
    if (isRunning) {
        isRunning = false;
        clearInterval(timerInterval);
    }
}

// Function to reset the timer
function resetTimer() {
    pauseTimer();
    isStudyMode = true;
    timeRemaining = 25 * 60;
    timerMode.textContent = 'Study Time';
    timerDisplay.style.color = '#2c3e50';
    updateDisplay();
}

// Function to switch between study and break modes
function switchMode() {
    if (isStudyMode) {
        // Switch to break mode
        isStudyMode = false;
        timeRemaining = 5 * 60; // 5 minutes break
        timerMode.textContent = 'Break Time';
        timerDisplay.style.color = '#27ae60';
        sessionCount++;
        sessionCountDisplay.textContent = sessionCount;
        
        // Save to localStorage
        localStorage.setItem('pomodoroSessions', sessionCount);
        
        // Save completed hours (each session = 25 min = 0.42 hours)
        saveCompletedTime(0.42);
        
        // Show motivational quote
        showMotivationalQuote();
    } else {
        // Switch back to study mode
        isStudyMode = true;
        timeRemaining = 25 * 60;
        timerMode.textContent = 'Study Time';
        timerDisplay.style.color = '#2c3e50';
    }
    
    updateDisplay();
    startTimer(); // Auto-start the next phase
}

// Function to save completed study time
function saveCompletedTime(hours) {
    let completedHours = parseFloat(localStorage.getItem('completedHours') || '0');
    completedHours += hours;
    localStorage.setItem('completedHours', completedHours.toFixed(2));
}

// Function to play alarm sound
function playAlarm() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.value = 0.5;
    
    oscillator.start();
    
    setTimeout(() => {
        oscillator.stop();
    }, 500);
}

// Function to show motivational quote popup
function showMotivationalQuote() {
    // Get random quote
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    const quote = motivationalQuotes[randomIndex];
    
    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.onclick = closeQuotePopup;
    
    // Create popup
    const popup = document.createElement('div');
    popup.className = 'quote-popup animate-popUp';
    popup.innerHTML = `
        <span class="close-btn" onclick="closeQuotePopup()">&times;</span>
        <div class="celebration">🎉</div>
        <h2>Great Job!</h2>
        <p>"${quote.text}"</p>
        <p class="author">- ${quote.author}</p>
        <button class="btn-gold" onclick="closeQuotePopup()" style="margin-top: 20px;">Continue</button>
    `;
    
    // Add to page
    document.body.appendChild(overlay);
    document.body.appendChild(popup);
    
    // Create confetti
    createConfetti();
}

// Function to close quote popup
function closeQuotePopup() {
    const overlay = document.querySelector('.overlay');
    const popup = document.querySelector('.quote-popup');
    if (overlay) overlay.remove();
    if (popup) popup.remove();
}

// Function to create confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        document.body.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, 4000);
    }
}

// Function to show break time message
function showBreakMessage() {
    const randomIndex = Math.floor(Math.random() * breakQuotes.length);
    const quote = breakQuotes[randomIndex];
    
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.onclick = closeQuotePopup;
    
    const popup = document.createElement('div');
    popup.className = 'quote-popup animate-popUp';
    popup.style.background = 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)';
    popup.innerHTML = `
        <span class="close-btn" onclick="closeQuotePopup()">&times;</span>
        <div class="celebration">☕</div>
        <h2>Break Time!</h2>
        <p>"${quote.text}"</p>
        <button class="btn-gold" onclick="closeQuotePopup()" style="margin-top: 20px;">Enjoy Your Break!</button>
    `;
    
    document.body.appendChild(overlay);
    document.body.appendChild(popup);
}