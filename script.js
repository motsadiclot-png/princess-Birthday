

// OPEN THE ROMANTIC ENVELOPE
const openButton = document.getElementById("openButton");
const mainContent = document.getElementById("mainContent");
const envelope = document.getElementById("envelope");

openButton.addEventListener("click", function () {
    envelope.classList.add("open");

    openButton.textContent = "Opening your letter...";
    openButton.disabled = true;

    setTimeout(function () {
        mainContent.classList.remove("hidden");

        mainContent.scrollIntoView({
            behavior: "smooth"
        });
    }, 1000);
});

// OPEN THE FINAL GIFT
const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

giftButton.addEventListener("click", function () {
    giftMessage.classList.remove("hidden");
    giftButton.textContent = "Surprise opened ♡";
});


// OPEN THE FINAL GIFT
const giftButton = document.getElementById("giftButton");
const giftMessage = document.getElementById("giftMessage");

giftButton.addEventListener("click", function () {
    giftMessage.classList.remove("hidden");
    giftButton.textContent = "Surprise opened ♡";
});
