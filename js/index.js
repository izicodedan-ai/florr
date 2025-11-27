
const music = document.getElementById("bgMusic");
const audioPrompt = document.getElementById("audioPrompt");

audioPrompt.addEventListener("click", () => {
    music.muted = false;
    music.volume = 1;
    music.play();
    audioPrompt.classList.add("fadeOut");
    setTimeout(() => audioPrompt.remove(), 600);
});

window.onload = () => {
    const base = document.getElementById("base");
    const ramo = document.getElementById("ramo");

    setTimeout(() => {
        base.style.opacity = "1";
        base.style.transform = "translateX(-50%) scale(1)";
    }, 200);

    setTimeout(() => {
        ramo.style.opacity = "1";
        ramo.style.transform = "translateX(-50%) scale(1)";
    }, 1400);

    setTimeout(() => {
        ramo.style.animation = "sway 3.8s ease-in-out infinite";
    }, 2300);
};
