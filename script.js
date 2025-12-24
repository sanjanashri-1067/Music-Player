document.addEventListener('DOMContentLoaded', () => {
    const playPauseBtn = document.getElementById('play-pause-btn');
    const playIcon = document.getElementById('play-icon');
    const albumWrapper = document.querySelector('.album-art-wrapper');
    const progressBar = document.getElementById('progress-bar');
    const progressFill = document.getElementById('progress-fill');
    const progressHandle = document.querySelector('.progress-handle');
    
    let isPlaying = false;

    // Toggle Play/Pause
    playPauseBtn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        
        if (isPlaying) {
            playIcon.classList.remove('fa-play');
            playIcon.classList.add('fa-pause');
            albumWrapper.classList.add('playing');
        } else {
            playIcon.classList.remove('fa-pause');
            playIcon.classList.add('fa-play');
            albumWrapper.classList.remove('playing');
            // Pause the rotation at current angle? 
            // For simplicity, CSS removes animation class, which might reset or snap. 
            // To be smoother we'd need more complex JS, but this is fine for a UI demo.
        }
    });

    // Interactive Progress Bar (Visual Only)
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const width = rect.width;
        const clickX = e.clientX - rect.left;
        const percent = (clickX / width) * 100;
        
        // Clamp 0-100
        const safePercent = Math.max(0, Math.min(100, percent));
        
        progressFill.style.width = safePercent + '%';
        progressHandle.style.left = safePercent + '%';
        
        // Just for fun, if playing, maybe "seek" effect
    });

    // Add some button press effects for others
    const buttons = document.querySelectorAll('.control-btn:not(.main-play)');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);
        });
    });
});
