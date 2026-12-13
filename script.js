

const openButton = document.getElementById("openButton");
const mainContent = document.getElementById("mainContent");
const envelope = document.getElementById("envelope");

const backgroundMusic = document.getElementById("backgroundMusic");

const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

// OPEN THE LETTER AND START THE MUSIC
openButton.addEventListener("click", function () {

    envelope.classList.add("open");

    openButton.textContent = "Opening your letter...";
    openButton.disabled = true;

    // Start background music
    backgroundMusic.volume = 0.5;

    backgroundMusic.play().catch(function (error) {
        console.log("Music could not start:", error);
        openButton.textContent = "Letter opened ♡";
    });

    // Reveal the website
    setTimeout(function () {
        mainContent.classList.remove("hidden");
        mainContent.scrollIntoView({ behavior: "smooth" });
    }, 1200);

});

// OPEN THE FLOWER SURPRISE
giftButton.addEventListener("click", function () {

    giftMessage.classList.remove("hidden");

    giftButton.textContent = "Surprise opened ♡";

});

