let count = 100;

const counter = document.getElementById("counter");
const popup = document.getElementById("SakuraMunculBang");
const sound = document.getElementById("sound");

function updateCounter() {
  counter.textContent = count + "%";

  if (count > 500) {
    counter.classList.add("glow");
  } else {
    counter.classList.remove("glow");
  }
}

document.getElementById("plus").addEventListener("click", () => {
  count += 10;
  updateCounter();
});

document.getElementById("reset").addEventListener("click", () => {
  count = 100;
  updateCounter();
});

document.getElementById("minus").addEventListener("click", () => {
  if (count === 100) {
    popup.style.display = "block";

    sound.currentTime = 0;
    sound.play();

    setTimeout(() => {
      popup.style.display = "none";
    }, 2000);

    return;
  }

  count -= 10;
  updateCounter();
});

updateCounter();