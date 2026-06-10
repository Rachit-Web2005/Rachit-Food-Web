document.querySelectorAll('.video-item').forEach(item => {
    const video = item.querySelector('video');
    const playBtn = item.querySelector('.play-btn');
    const muteBtn = item.querySelector('.mute-btn');

    // Hover Preview
    item.addEventListener('mouseenter', () => {
        video.play();
    });

    item.addEventListener('mouseleave', () => {
        video.pause();
    });

    // Play/Pause Click
    playBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video.paused) {
            video.play();
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        } else {
            video.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    });

    // Mute/Unmute Click (Awaaz ke liye)
    muteBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        if (video.muted) {
            video.muted = false;
            muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
        } else {
            video.muted = true;
            muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
        }
    });
});
