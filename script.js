
// Background Music
const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function () {

    if (music.paused) {

        music.play().then(() => {
            musicButton.innerHTML =
                '<i class="fa-solid fa-volume-xmark"></i> Turn Music Off';
        }).catch(() => {
            alert("Unable to play music. Check your audio file.");
        });

    } else {

        music.pause();

        musicButton.innerHTML =
            '<i class="fa-solid fa-music"></i> Turn Music On';

    }

});

