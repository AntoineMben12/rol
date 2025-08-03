document.addEventListener('DOMContentLoaded', function() {
    // Create additional light particles for enhanced effect
    createLightParticles();
    
    // Add mouse interaction for light following
    addMouseInteraction();
    
    // Add completion callback
    setTimeout(() => {
        showCompletionMessage();
    }, 6000);
});

function createLightParticles() {
    const container = document.querySelector('.loading-container');
    
    // Create floating light particles
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'light-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: radial-gradient(circle, #FFD700, transparent);
            border-radius: 50%;
            opacity: 0;
            animation: floatParticle ${Math.random() * 3 + 2}s ease-in-out ${Math.random() * 2}s infinite alternate;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            pointer-events: none;
            z-index: 3;
        `;
        container.appendChild(particle);
    }
    
    // Add particle animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                opacity: 0;
                transform: translateY(20px) scale(0.5);
            }
            50% {
                opacity: 0.8;
                transform: translateY(-10px) scale(1);
            }
            100% {
                opacity: 0;
                transform: translateY(-30px) scale(0.5);
            }
        }
        
        .light-beam {
            position: absolute;
            width: 2px;
            height: 100px;
            background: linear-gradient(to bottom, #FFD700, transparent);
            opacity: 0;
            animation: lightBeam 4s ease-in-out 1.5s forwards;
            left: 50%;
            top: -50px;
            transform: translateX(-50%);
            z-index: 4;
        }
        
        @keyframes lightBeam {
            0% {
                opacity: 0;
                height: 0;
            }
            30% {
                opacity: 1;
                height: 200px;
            }
            70% {
                opacity: 1;
                height: 200px;
            }
            100% {
                opacity: 0;
                height: 0;
            }
        }
        
        .completion-message {
            position: absolute;
            bottom: 50px;
            left: 50%;
            transform: translateX(-50%);
            color: #FFD700;
            font-size: 1.2rem;
            opacity: 0;
            animation: fadeIn 1s ease-in-out forwards;
            text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
        }
        
        @keyframes fadeIn {
            0% {
                opacity: 0;
                transform: translateX(-50%) translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
}

function addMouseInteraction() {
    const lightOverlay = document.querySelector('.light-overlay');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Create subtle light following effect
        const xPercent = (mouseX / window.innerWidth) * 100;
        const yPercent = (mouseY / window.innerHeight) * 100;
        
        lightOverlay.style.background = `radial-gradient(circle at ${xPercent}% ${yPercent}%, transparent 0%, transparent 30%, rgba(255, 255, 255, 0.1) 100%)`;
    });
}

function showCompletionMessage() {
    const container = document.querySelector('.loading-container');
    const message = document.createElement('div');
    message.className = 'completion-message';
    message.textContent = 'Welcome to KD!';
    container.appendChild(message);
    
    // Add light beam effect
    const beam = document.createElement('div');
    beam.className = 'light-beam';
    const houseContainer = document.querySelector('.house-container');
    houseContainer.appendChild(beam);
    
    // Optional: Add click to continue functionality
    setTimeout(() => {
        message.innerHTML = 'Welcome to KD!<br><small style="font-size: 0.8rem; opacity: 0.7;">Click anywhere to continue</small>';
        document.addEventListener('click', () => {
            document.body.style.transition = 'opacity 1s ease-out';
            document.body.style.opacity = '0';
            setTimeout(() => {
                // Here you could redirect to your main page
                console.log('Loading complete - ready to redirect');
            }, 1000);
        });
    }, 2000);
}
