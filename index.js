const bgMusic = document.getElementById("bgMusic")
const bgMusicButton = document.querySelector(".music-button")
const daysEl = document.querySelector(".count-number.days");
const hoursEl = document.querySelector(".count-number.hours");
const minutesEl = document.querySelector(".count-number.minutes");
const secondsEl = document.querySelector(".count-number.seconds");
const targetDate = new Date("May 21, 2026 00:00:00").getTime();

AOS.init()

window.addEventListener("DOMContentLoaded", async () => {
    setInterval(updateCountdown, 1000);
    
    updateCountdown();
    bgMusicButton.addEventListener("click", () => {
        if (!bgMusic?.paused) {
            bgMusicButton.textContent = '▶'
            bgMusic?.pause()
        } else {
            bgMusicButton.textContent = 'II'
            bgMusic.currentTime = 127
            bgMusic?.play()
        }
    })
})






function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        daysEl.textContent = "0";
        hoursEl.textContent = "0";
        minutesEl.textContent = "0";
        secondsEl.textContent = "0";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) /
        1000
    );

    daysEl.textContent = days;
    hoursEl.textContent = hours;
    minutesEl.textContent = minutes;
    secondsEl.textContent = seconds;


}

