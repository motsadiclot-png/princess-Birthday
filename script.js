
// OPEN THE WEBSITE
const openButton = document.getElementById("openButton");
const mainContent = document.getElementById("mainContent");

openButton.addEventListener("click", function () {
    mainContent.classList.remove("hidden");

    mainContent.scrollIntoView({
        behavior: "smooth"
    });

    openButton.textContent = "Enjoy your surprise ♡";
    openButton.disabled = true;
});

// OPEN THE FINAL GIFT
const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

giftButton.addEventListener("click", function () {
    giftMessage.classList.remove("hidden");
    giftButton.textContent = "Surprise opened ♡";
});
