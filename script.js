document.addEventListener("DOMContentLoaded", () => {
  // Sparkle Animation Logic
  const sparkleContainer = document.getElementById("sparkle-container");
  const sparklesCount = 25; // number of concurrent sparkles

  for (let i = 0; i < sparklesCount; i++) {
    // Initial staggered delay
    setTimeout(() => {
      createSparkle();
    }, Math.random() * 5000);
  }

  function createSparkle() {
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");

    // Mix of sparkles, stars, and hearts
    const symbols = ["✨", "🌸", "💖", "⭐", "🦋", "🎀"];
    sparkle.innerText = symbols[Math.floor(Math.random() * symbols.length)];

    // Randomize position, size, and animation duration
    sparkle.style.left = `${Math.random() * 100}vw`;
    sparkle.style.fontSize = `${Math.random() * 1.5 + 1}rem`;

    const animDuration = Math.random() * 4 + 5; // 5 to 9 seconds
    sparkle.style.animationDuration = `${animDuration}s`;

    sparkleContainer.appendChild(sparkle);

    // Recreate when animation roughly finishes
    setTimeout(() => {
      sparkle.remove();
      createSparkle(); // loop infinite
    }, animDuration * 1000);
  }

  // Interactive Flowers Logic
  const flowers = document.querySelectorAll(".flower");

  flowers.forEach(flower => {
    flower.addEventListener("click", (e) => {
      // Add bloomed animation class
      flower.classList.add("bloomed");

      // Floating heart effect
      const heart = document.createElement("div");
      heart.classList.add("floating-heart");
      heart.innerText = "💖";

      // Position the heart at the click point or middle of flower
      const rect = flower.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      heart.style.left = `${x}px`;
      heart.style.top = `${y}px`;
      flower.appendChild(heart);

      // Clean up bloomed class so it can be retriggered
      setTimeout(() => {
        flower.classList.remove("bloomed");
      }, 600);

      // Clean up heart after animation
      setTimeout(() => {
        heart.remove();
      }, 1500);
    });
  });

});
