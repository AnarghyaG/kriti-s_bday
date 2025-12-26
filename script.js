// Countdown Timer
function updateCountdown() {
    // Set the date we're counting down to (next birthday)
    const now = new Date();
    let nextBirthday = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 7); // One week from now as an example
    
    // If birthday has passed this year, set it for next year
    if (now > nextBirthday) {
        nextBirthday = new Date(now.getFullYear() + 1, now.getMonth(), now.getDate() + 7);
    }
    
    // Update the countdown every second
    const countdownTimer = setInterval(function() {
        const now = new Date().getTime();
        const distance = nextBirthday - now;
        
        // Time calculations for days, hours, minutes and seconds
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Display the result
        const countdownElement = document.getElementById('countdown-timer');
        if (countdownElement) {
            countdownElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }
        
        // If the countdown is finished, clear the interval
        if (distance < 0) {
            clearInterval(countdownTimer);
            if (countdownElement) {
                countdownElement.innerHTML = "Happy Birthday! 🎉";
            }
        }
    }, 1000);
}

// Playlist functionality
function setupPlaylist() {
    const playButtons = document.querySelectorAll('.play-btn');
    
    playButtons.forEach(button => {
        button.addEventListener('click', function() {
            // In a real implementation, this would play the actual song
            const songTitle = this.parentElement.querySelector('h3').textContent;
            alert(`Playing: ${songTitle} 🎵`);
            
            // Toggle play/pause icon
            this.textContent = this.textContent === '▶️' ? '⏸️' : '▶️';
        });
    });
}

// Gallery functionality
function setupGallery() {
    const submitButton = document.querySelector('.submit-btn');
    
    if (submitButton) {
        submitButton.addEventListener('click', function() {
            const message = document.querySelector('.memory-book textarea').value;
            if (message.trim() !== '') {
                alert('Thank you for your message! 💌');
                document.querySelector('.memory-book textarea').value = '';
            } else {
                alert('Please write a message before submitting! ✏️');
            }
        });
    }
}

// Add confetti effect to the page
function addConfetti() {
    // Only run on the home page
    if (!document.querySelector('.welcome-section')) return;
    
    const colors = ['#ff9aa2', '#ffb7b2', '#ffdac1', '#e2f0cb', '#b5ead7', '#c7ceea'];
    
    // Create confetti elements
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = -20 + 'px';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        
        // Random animation
        const animationDuration = Math.random() * 3 + 2;
        const animationDelay = Math.random() * 5;
        confetti.style.animation = `fall ${animationDuration}s linear ${animationDelay}s infinite`;
        
        // Add to body
        document.body.appendChild(confetti);
    }
    
    // Add keyframes for fall animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// Initialize all functionality when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    updateCountdown();
    setupPlaylist();
    setupGallery();
    addConfetti();
    
    // Add hover effect to polaroid images
    const polaroids = document.querySelectorAll('.polaroid');
    polaroids.forEach(polaroid => {
        polaroid.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });
        
        polaroid.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.zIndex = '1';
            }
        });
    });
    
    // Add click effect to polaroid images
    polaroids.forEach(polaroid => {
        polaroid.addEventListener('click', function() {
            polaroids.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            this.style.zIndex = '100';
        });
    });
    
    // Close polaroid when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.polaroid')) {
            polaroids.forEach(polaroid => {
                polaroid.classList.remove('active');
                polaroid.style.zIndex = '1';
            });
        }
    });
});
