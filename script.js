
let count = 0;

// Select all elements with the heart number display
const loveDisplays = document.querySelectorAll(".add-love-number");

// Heart icon click event
document.querySelectorAll(".heart-icon").forEach(heart => {
    heart.addEventListener("click", () => {
        count++;

        // Update all elements with class 'add-love-number'
        loveDisplays.forEach(display => {
            display.innerText = count;
        });
    });
});






// Select the coin element by class
const coinEl = document.querySelector(".coin-number");

// Select all buttons with class "cart-btn"
document.querySelectorAll(".cart-btn-1").forEach(button => {
    button.addEventListener("click", function () {
        const currentCoins = parseInt(coinEl.innerText, 10) || 0;   // number
        const cost = 20;                                           // cost per click

        if (currentCoins < cost) {
            alert("Not enough coins!");
            return;
        }

        const newCoins = currentCoins - cost;
        coinEl.innerText = newCoins;

        // cart-container element

        const cartContainer = document.getElementById("card-container");

        // new div
        const newCart = document.createElement("div");
        newCart.innerHTML = `
    <div class="new-cart flex justify-between items-center w-[350px] p-[16px] bg-[#FAFAFA] mx-auto rounded-[16px]">
        <div class="left-content">
            <h4 class="font-semibold text-[16px]">Fire Service Number</h4>
            <p>999</p>
        </div>
        <div class="date">
            ${new Date().toLocaleTimeString()}
        </div>
    </div>
`;

        // append new cart into call history section
        cartContainer.appendChild(newCart);
    });
});








// alert method

document.querySelectorAll(".card").forEach(card => {
  const callBtn = card.querySelector(".call-btn");
  const serviceName = card.querySelector(".service-name").innerText;
  const serviceNumber = card.querySelector(".service-number").innerText;

  callBtn.addEventListener("click", () => {
    alert(`Calling ${serviceName} — ${serviceNumber}`);
  });
});


  // select clear button and container
  const clearBtn = document.getElementById("clear-btn");
  const cardContainer = document.getElementById("card-container");

  clearBtn.addEventListener("click", function () {
    cardContainer.innerHTML = ""; 
  });





let copyCount = 0; // start with 0
  const copyBtn = document.getElementById("copy-btn");
  const copyCountEl = document.getElementById("copy-count");

  copyBtn.addEventListener("click", function () {
    // 1. Show alert
    alert("Text copied successfully!");

    // 2. Increase count
    copyCount++;
    copyCountEl.innerText = copyCount;
  });