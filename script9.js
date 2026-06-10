const video = document.querySelector(".back-video");
const playBtn = document.getElementById("play-pause");
const muteBtn = document.getElementById("mute-unmute");
const volumeSlider = document.getElementById("volume-control");

// Play/Pause Logic with Icons
playBtn.addEventListener("click", () => {
    if (video.paused) {
        video.play();
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    } else {
        video.pause();
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
    }
});

// Mute/Unmute Logic with Icons
muteBtn.addEventListener("click", () => {
    if (video.muted) {
        video.muted = false;
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    } else {
        video.muted = true;
        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    }
});

// Volume Slider Logic
volumeSlider.addEventListener("input", (e) => {
    video.volume = e.target.value;
    if (video.volume === 0) {
        video.muted = true;
        muteBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
    } else {
        video.muted = false;
        muteBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
    }
});