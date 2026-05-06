/**
 * Name Place Animal Thing - Phase 1 UI Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const gameTitle = document.getElementById('game-title-text');
    let titleTapCount = 0;
    let titleTapTimer;

    // --- Cheat Mode Trigger (Mobile) ---
    if (gameTitle) {
        gameTitle.addEventListener('click', () => {
            titleTapCount++;
            
            // Reset count if taps are not quick enough
            clearTimeout(titleTapTimer);
            titleTapTimer = setTimeout(() => {
                titleTapCount = 0;
            }, 1000); // 1 second to complete 5 taps

            if (titleTapCount >= 5) {
                activateCheatMode();
                titleTapCount = 0;
            }
        });
    }

    // --- Cheat Mode Trigger (Desktop) ---
    document.addEventListener('keydown', (e) => {
        // Ctrl + Shift + X
        if (e.ctrlKey && e.shiftKey && (e.key === 'x' || e.key === 'X')) {
            e.preventDefault(); // Prevent any default browser behavior
            activateCheatMode();
        }
    });

    // --- Cheat Mode Action ---
    function activateCheatMode() {
        // We use Bootstrap's modal instance to show it
        const cheatModalEl = document.getElementById('cheatModal');
        if (cheatModalEl) {
            const cheatModal = new bootstrap.Modal(cheatModalEl);
            cheatModal.show();
        } else {
            alert('Cheat Mode Activated 😏');
        }
    }
    
    // --- Optional View Switching for Demo Purposes ---
    // (Exposed globally so inline onclick handlers in debug buttons work)
    window.showScreen = function(screenId) {
        const screens = document.querySelectorAll('.view-section');
        screens.forEach(screen => {
            if (screen.id === screenId) {
                screen.classList.remove('d-none');
                // Re-trigger animation
                screen.style.animation = 'none';
                screen.offsetHeight; /* trigger reflow */
                screen.style.animation = null; 
            } else {
                screen.classList.add('d-none');
            }
        });
    };
    
    // Auto-focus inputs on section change (Optional nice touch)
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                const target = mutation.target;
                if (!target.classList.contains('d-none')) {
                    const firstInput = target.querySelector('input');
                    if (firstInput) {
                        setTimeout(() => firstInput.focus(), 100);
                    }
                }
            }
        });
    });

    document.querySelectorAll('.view-section').forEach(section => {
        observer.observe(section, { attributes: true });
    });
});
