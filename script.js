const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const heartsContainer = document.getElementById("hearts-container");

let noClicks = 0;

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("floating-heart");
  heart.innerHTML = "❤️";
  heart.style.opacity= 0.6;

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (6 + Math.random() * 5) + "s";
  heart.style.fontSize = (14 + Math.random() * 20) + "px";

 document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 8000);
}

//soft spawn rate
setInterval(createHeart, 600);

noBtn.addEventListener("click", () => {
  noClicks++;

  if (noClicks === 1) {
    noBtn.textContent = "Are you sure?";
    noBtn.style.transform = "scale(1.3)";
  } 
  else if (noClicks === 2) {
    noBtn.textContent = "Think again…";
    noBtn.style.transform = "scale(1.6)";
  } 
  else {
    // abrupt betrayal 😌
    noBtn.textContent = "Yes 💕";
    noBtn.style.backgroundColor = "#ff4d88";
    noBtn.style.color = "white";
    noBtn.style.transform = "scale(1.8)";
    noBtn.onclick = () => yesBtn.click();
  }
});


yesBtn.addEventListener("click", () => {
  document.body.classList.add("yes-mode");

  document.body.innerHTML = `
    <div class="yes-screen fade-in">
      <h1>Happy Valentine’s Day 💖</h1>
      <p class="line1">My love for you is like a heart that beats forever</p>
      <p class="line2">I’m really glad you said yes 😌</p>
      <p class="line3">Now you know what to do 😉</p>
    </div>
  `;
});