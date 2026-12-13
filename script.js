

const openButton = document.getElementById("openButton");
const mainContent = document.getElementById("mainContent");
const envelope = document.getElementById("envelope");
const backgroundMusic = document.getElementById("backgroundMusic");

openButton.addEventListener("click", function () {
        backgroundMusic.volume = 0.5;
    backgroundMusic.play();
    envelope.classList.add("open");
    
    openButton.textContent = "Opening your letter...";
    openButton.disabled = true;

    setTimeout(function () {
        mainContent.classList.remove("hidden");
        mainContent.scrollIntoView({ behavior: "smooth" });
    }, 1200);
});

const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

giftButton.addEventListener("click", function () {
    giftMessage.classList.remove("hidden");
    giftButton.textContent = "Surprise opened ♡";
});


