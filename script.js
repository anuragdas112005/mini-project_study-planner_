// ==================== INITIALIZATION ====================

// This function runs when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Set minimum date to today (can't pick past dates)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('examDate').setAttribute('min', today);
});

// ==================== MAIN FUNCTION ====================

// Function to generate the study plan
function generatePlan() {
    // Get values from input fields
    const subject = document.getElementById('subjectName').value.trim();
    const examDate = document.getElementById('examDate').value;
    const totalHours = parseFloat(document.getElementById('totalHours').value);

    // Validation: Check if all fields are filled
    if (!subject || !examDate || !totalHours) {
        showError('Please fill in all fields!');
        return;
    }

    // Validation: Check if exam date is in the future
    const today = new Date();
    const exam = new Date(examDate);
    
    if (exam <= today) {
        showError('Exam Date must be in the future!');
        return;
    }

    // Validation: Check if hours are positive
    if (totalHours <= 0) {
        showError('Total hours must be greater than 0!');
        return;
    }

    // Calculate days remaining
    const daysRemaining = Math.ceil((exam - today) / (1000 * 60 * 60 * 24));
    
    // Calculate daily study hours
    const dailyHours = (totalHours / daysRemaining).toFixed(2);

    // Save data to localStorage for other pages to use
    saveStudyData(subject, examDate, totalHours, daysRemaining, dailyHours);

    // Trigger magical animation
    magicalGenerateAnimation(subject, daysRemaining, dailyHours, totalHours);
}

// ==================== ERROR HANDLING ====================

// Function to display error messages
function showError(message) {
    const resultSection = document.getElementById('resultSection');
    const planResult = document.getElementById('planResult');
    
    resultSection.classList.remove('hidden');
    planResult.innerHTML = `<div class="error">${message}</div>`;
}

// ==================== MAGICAL ANIMATION ====================

// 🌟 MAGICAL ANIMATION FUNCTION 🌟
function magicalGenerateAnimation(subject, days, dailyHours, totalHours) {
    const resultSection = document.getElementById('resultSection');
    const generateBtn = document.querySelector('.btn-primary');
    
    // Disable button during animation
    generateBtn.disabled = true;
    generateBtn.innerHTML = '<i class="fas fa-magic fa-spin"></i> Creating Magic...';
    
    // Create magical effects
    createMagicalParticles();
    createFloatingBooks();
    createStars();
    createSparkleBurst();
    
    // Show result after delay
    setTimeout(() => {
        resultSection.classList.remove('hidden');
        resultSection.scrollIntoView({ behavior: 'smooth' });
        
        // Add magical entrance animation to result section
        resultSection.style.animation = 'none';
        resultSection.offsetHeight; // Trigger reflow
        resultSection.style.animation = 'magicalEntrance 1.5s ease-out forwards';
        
        // Display the result with magical styling
        displayMagicalResult(subject, days, dailyHours, totalHours);
        
        // Enable button again
        generateBtn.disabled = false;
        generateBtn.innerHTML = '<i class="fas fa-magic"></i> Generate Plan';
        
        // Show celebration confetti
        createCelebrationConfetti();
        
    }, 1500);
}

// ==================== DISPLAY RESULT ====================

// Display magical result
function displayMagicalResult(subject, days, dailyHours, totalHours) {
    const resultSection = document.getElementById('resultSection');
    const planResult = document.getElementById('planResult');

    planResult.innerHTML = `
        <div class="magical-content">
            <div class="magic-sparkles">
                ✨ 🌟 ✨ 🌟 ✨
            </div>
            
            <div class="subject-crown">
                👑 📚 ${subject} 👑 📚
            </div>
            
            <div class="magical-stats">
                <div class="magical-stat">
                    <div class="stat-icon">📅</div>
                    <div class="stat-label">Days Remaining</div>
                    <div class="stat-value pulse-glow">${days}</div>
                </div>
                
                <div class="magical-stat">
                    <div class="stat-icon">⏰</div>
                    <div class="stat-label">Total Hours</div>
                    <div class="stat-value pulse-glow">${totalHours}h</div>
                </div>
                
                <div class="magical-stat highlight">
                    <div class="stat-icon">🎯</div>
                    <div class="stat-label">Daily Study</div>
                    <div class="stat-value magic-number">${dailyHours}h</div>
                </div>
            </div>
            
            <div class="magic-quote">
                <p>🌈 "The expert in anything was once a beginner. Keep going! 🌈"</p>
            </div>
            
            <div class="magic-decoration">
                📖 ✏️ 🏆 🌙 📚
            </div>
        </div>
    `;
}

// ==================== MAGICAL EFFECTS ====================

// Create magical particles
function createMagicalParticles() {
    const colors = ['#d4af37', '#f5f5dc', '#ffd700', '#ffeb3b', '#fff', '#ff6b6b'];
    const container = document.body;
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'magical-particle';
            particle.style.left = Math.random() * 100 + 'vw';
            particle.style.top = '-20px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.width = Math.random() * 15 + 5 + 'px';
            particle.style.height = particle.style.width;
            particle.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            particle.style.animation = `particleFloat ${Math.random() * 2 + 2}s linear forwards`;
            particle.style.position = 'fixed';
            particle.style.zIndex = '9999';
            particle.style.pointerEvents = 'none';
            container.appendChild(particle);
            
            setTimeout(() => particle.remove(), 4000);
        }, i * 30);
    }
}

// Create floating books
function createFloatingBooks() {
    const container = document.body;
    const bookEmojis = ['📚', '📖', '📕', '📗', '📘', '📙'];
    
    for (let i = 0; i < 12; i++) {
        setTimeout(() => {
            const book = document.createElement('div');
            book.className = 'floating-book';
            book.innerHTML = bookEmojis[Math.floor(Math.random() * bookEmojis.length)];
            book.style.left = Math.random() * 100 + 'vw';
            book.style.top = '100vh';
            book.style.fontSize = (Math.random() * 30 + 20) + 'px';
            book.style.animation = `floatUp ${Math.random() * 3 + 2}s ease-out forwards`;
            book.style.position = 'fixed';
            book.style.zIndex = '9998';
            book.style.pointerEvents = 'none';
            book.style.filter = `hue-rotate(${Math.random() * 360}deg)`;
            container.appendChild(book);
            
            setTimeout(() => book.remove(), 5000);
        }, i * 100);
    }
}

// Create stars (FIXED - now they disappear!)
function createStars() {
    const container = document.body;
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const star = document.createElement('div');
            star.className = 'star-particle';
            star.innerHTML = '⭐';
            star.style.left = Math.random() * 100 + 'vw';
            star.style.top = Math.random() * 80 + 'vh';
            star.style.fontSize = (Math.random() * 20 + 10) + 'px';
            star.style.animation = `starTwinkle ${Math.random() * 0.5 + 0.3}s ease-in-out`;
            star.style.position = 'fixed';
            star.style.zIndex = '9997';
            star.style.pointerEvents = 'none';
            star.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
            container.appendChild(star);
            
            // Remove star after 2.5 seconds with fade effect
            setTimeout(() => {
                star.style.opacity = '0';
                star.style.transform = 'scale(0)';
                setTimeout(() => {
                    if (star.parentNode) {
                        star.parentNode.removeChild(star);
                    }
                }, 500);
            }, 2000);
        }, i * 60);
    }
}

// Create sparkle burst
function createSparkleBurst() {
    const container = document.body;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle-burst';
            sparkle.innerHTML = '✨';
            sparkle.style.left = centerX + 'px';
            sparkle.style.top = centerY + 'px';
            sparkle.style.position = 'fixed';
            sparkle.style.zIndex = '10000';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.fontSize = (Math.random() * 20 + 15) + 'px';
            
            // Random direction
            const angle = (i / 20) * Math.PI * 2;
            const distance = Math.random() * 200 + 100;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            sparkle.style.transition = 'all 0.8s ease-out';
            sparkle.style.transform = 'translate(-50%, -50%) scale(0)';
            
            container.appendChild(sparkle);
            
            // Animate outward
            requestAnimationFrame(() => {
                sparkle.style.transform = `translate(calc(-50% + ${tx}px), calc(-50% + ${ty}px)) scale(1.5)`;
                sparkle.style.opacity = '0';
            });
            
            setTimeout(() => sparkle.remove(), 800);
        }, i * 50);
    }
}

// Create celebration confetti
function createCelebrationConfetti() {
    const colors = ['#d4af37', '#f5f5dc', '#ffd700', '#ff6b6b', '#48dbfb', '#ff9ff3', '#54a0ff', '#5f27cd'];
    const container = document.body;
    
    for (let i = 0; i < 80; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'celebration-confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.top = '-20px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = (Math.random() * 12 + 8) + 'px';
            confetti.style.height = confetti.style.width;
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
            confetti.style.animation = `confettiFall ${Math.random() * 2 + 2}s linear forwards`;
            confetti.style.position = 'fixed';
            confetti.style.zIndex = '10000';
            confetti.style.pointerEvents = 'none';
            container.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 25);
    }
}

// ==================== LOCAL STORAGE ====================

// Function to save study data to localStorage
function saveStudyData(subject, examDate, totalHours, daysRemaining, dailyHours) {
    const studyData = {
        subject: subject,
        examDate: examDate,
        totalHours: totalHours,
        daysRemaining: daysRemaining,
        dailyHours: dailyHours
    };
    localStorage.setItem('studyPlan', JSON.stringify(studyData));
}

// ==================== RESET FUNCTION ====================

// Function to reset the form
function resetForm() {
    document.getElementById('subjectName').value = '';
    document.getElementById('examDate').value = '';
    document.getElementById('totalHours').value = '';
    document.getElementById('resultSection').classList.add('hidden');
}

// ==================== DATE FORMAT ====================

// Function to format date nicely
function formatDate(dateString) {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
}