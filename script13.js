document.querySelectorAll('.video-card').forEach(card => {
    const video = card.querySelector('video');
    const playBtn = card.querySelector('.play-btn');
    const muteBtn = card.querySelector('.mute-btn');

    card.addEventListener('mouseenter', () => video.play());
    card.addEventListener('mouseleave', () => video.pause());

    playBtn.addEventListener('click', () => {
        if (video.paused) { video.play(); playBtn.innerHTML = '<i class="fas fa-pause"></i>'; }
        else { video.pause(); playBtn.innerHTML = '<i class="fas fa-play"></i>'; }
    });

    muteBtn.addEventListener('click', () => {
        if (video.muted) { video.muted = false; muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>'; }
        else { video.muted = true; muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>'; }
    });
});

