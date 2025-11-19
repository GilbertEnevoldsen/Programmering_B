function updateParallax() {
    document.querySelectorAll(".parallax").forEach((elem) => {
        const speed = elem.getAttribute("data-speed");
        const offset = elem.getAttribute("data-offset");
        elem.style.transform = `translateY(${window.scrollY * speed - offset}px)`;
    });
};

document.addEventListener("scroll", (e) => {
    updateParallax();
});

function spawnStar() {
  const container = document.getElementById("star-container");
  const star = document.createElement("div");
  star.classList.add("star");

  // Random position relative to the full page height
  star.style.left = Math.random() * window.innerWidth - 20 + "px";
  star.style.top = Math.random() * document.body.scrollHeight + "px";

  const size = Math.random() * 1 + 1;
  star.style.width = size + "px";
  star.style.height = size + "px";

  container.appendChild(star);

  // Remove after fade-out
  setTimeout(() => star.remove(), 10000);
}

setInterval(spawnStar, 50);

