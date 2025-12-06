document.addEventListener("DOMContentLoaded", () => {
    const boxes = document.querySelectorAll(".soundbox > div");

    boxes.forEach((box) => {
        const slider = box.querySelector(".volume-slider");
        const playIcon = box.querySelector(".play-icon");
        const volumeIcon = box.querySelector(".controls i");

        if (!slider || !playIcon || !volumeIcon) return;

        const audioId = slider.dataset.audio;
        const audio = document.getElementById(audioId);
        if (!audio) return;

        audio.volume = parseFloat(slider.value);

        // Volume slider
        slider.addEventListener("input", (e) => {
            const newVolume = parseFloat(e.target.value);
            audio.volume = newVolume;

            if (newVolume === 0) {
                audio.muted = true;
                volumeIcon.classList.replace("fa-volume-high", "fa-volume-xmark");
            } else {
                audio.muted = false;
                volumeIcon.classList.replace("fa-volume-xmark", "fa-volume-high");
            }
        });

        // Mute icon click
        volumeIcon.addEventListener("click", (e) => {
            e.stopPropagation();
            audio.muted = !audio.muted;

            if (audio.muted) {
                volumeIcon.classList.replace("fa-volume-high", "fa-volume-xmark");
            } else {
                volumeIcon.classList.replace("fa-volume-xmark", "fa-volume-high");
            }
        });

        // Play/Pause click
        box.addEventListener("click", (e) => {
            if (e.target.classList.contains("volume-slider")) return;

            if (audio.paused) {
                audio.currentTime = 0;
                audio.play();
                playIcon.classList.replace("fa-play", "fa-pause");
            } else {
                audio.pause();
                audio.currentTime = 0;
                playIcon.classList.replace("fa-pause", "fa-play");
            }
        });

        audio.addEventListener("ended", () => {
            playIcon.classList.replace("fa-pause", "fa-play");
        });
    });
});
