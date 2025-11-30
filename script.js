let count = 0;

const countText = document.getElementById("count");
const errorText = document.getElementById("error");
const clearBtn = document.getElementById("clear");

// Increment
document.getElementById("inc").addEventListener("click", function () {
    count++;
    updateCounter();
});

// Decrement
document.getElementById("dec").addEventListener("click", function () {
    if (count === 0) {
        errorText.style.display = "block";
        return;
    }

    count--;
    errorText.style.display = "none";
    updateCounter();
});

// Clear
clearBtn.addEventListener("click", function () {
    count = 0;
    errorText.style.display = "none";
    updateCounter();
});

// Update UI
function updateCounter() {
    countText.innerHTML = count;

    if (count > 0) {
        clearBtn.style.display = "inline-block";
    } else {
        clearBtn.style.display = "none";
    }
}
