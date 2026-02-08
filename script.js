// Simple Birthday Website
// Made by hand - Feb 2026

// Variables
let userName = "";
let messages = [
  "Wishing you the happiest birthday! May all your dreams come true this year! 🎉",
  "Another year older, another year better! Hope your day is as amazing as you are! ✨",
  "Happy Birthday! May your special day be filled with joy, laughter, and cake! 🎂",
  "Sending you smiles for every moment of your special day! Have a wonderful birthday! 😊",
  "Cheers to you on your birthday! Wishing you health, happiness, and success! 🥂",
  "May your birthday be the start of a year filled with good luck and good times! 🍀",
  "Hope your birthday is as bright as your smile and as wonderful as you are! 🌟",
  "Another adventure around the sun! Make it your best year yet! 🚀",
  "Wishing you a day that's as special in every way as you are! 🎈",
  "May all your birthday wishes come true! Have a fantastic celebration! 🎁",
];

// DOM Elements
const bgMusic = document.getElementById("bgMusic");
const popSound = document.getElementById("popSound");
const musicBtn = document.getElementById("musicBtn");
let isMusicPlaying = false;

// Initialize
window.addEventListener("DOMContentLoaded", () => {
  showPage("start");

  // Make Enter key work on input
  document
    .getElementById("nameInput")
    .addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        startCountdown();
      }
    });

  // Set up music button
  musicBtn.addEventListener("click", toggleMusic);

  // Try to play music quietly (might not work due to browser policies)
  bgMusic.volume = 0.7;
});

// Page Navigation
function showPage(pageId) {
  // Hide all pages
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("show");
  });

  // Show requested page
  document.getElementById(pageId).classList.add("show");
}

// Start Countdown
function startCountdown() {
  userName = document.getElementById("nameInput").value.trim();

  if (!userName) {
    alert("Hey! Don't forget to type your name first! 😊");
    document.getElementById("nameInput").focus();
    return;
  }

  // Show countdown page
  showPage("countdown");

  // Start countdown
  let count = 3;
  const counter = document.getElementById("counter");

  const countdown = setInterval(() => {
    counter.textContent = count;

    // Add bounce effect
    counter.style.transform = "scale(1.2)";
    setTimeout(() => {
      counter.style.transform = "scale(1)";
    }, 200);

    if (count === 0) {
      clearInterval(countdown);
      showBirthday();
    }

    count--;
  }, 1000);
}

// Show Birthday Celebration
function showBirthday() {
  showPage("birthday");

  // Update title with name
  document.getElementById("bdayTitle").textContent =
    `Happy Birthday, ${userName}! 🎉`;

  // Show random message
  showNewMessage();

  // Create confetti
  createConfetti(30);

  // Try to play music
  playMusic();
}

// Show Random Message
function showNewMessage() {
  const messageText = document.getElementById("messageText");
  const randomIndex = Math.floor(Math.random() * messages.length);
  const newMessage = messages[randomIndex];

  // Fade out
  messageText.style.opacity = "0";

  setTimeout(() => {
    messageText.textContent = newMessage;
    // Fade in
    messageText.style.opacity = "1";
    messageText.style.transition = "opacity 0.5s";
  }, 300);

  // Add little confetti
  createConfetti(10);
}

// Create Confetti
function createConfetti(count = 20) {
  const colors = ["#ff6b8b", "#ff8e53", "#36d1dc", "#5b86e5", "#4CAF50"];

  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";

    // Random position
    confetti.style.left = Math.random() * 100 + "%";

    // Random color
    confetti.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    // Random size and shape
    const size = Math.random() * 12 + 8;
    confetti.style.width = size + "px";
    confetti.style.height = size + "px";
    confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";

    // Random animation
    const duration = Math.random() * 3 + 2;
    const delay = Math.random() * 2;
    confetti.style.animationDuration = duration + "s";
    confetti.style.animationDelay = delay + "s";

    document.body.appendChild(confetti);

    // Remove after animation
    setTimeout(
      () => {
        confetti.remove();
      },
      (duration + delay) * 1000,
    );
  }
}

// Balloon Pop Effect
function popBalloon(index) {
  const items = document.querySelectorAll(".item");
  const item = items[index];

  // Add pop effect to clicked item
  item.style.transform = "scale(0.9)";
  setTimeout(() => {
    item.style.transform = "scale(1)";
  }, 300);

  // Create pop animation
  const rect = item.getBoundingClientRect();
  const pop = document.createElement("div");
  pop.className = "balloon-pop";
  pop.style.left = rect.left + rect.width / 2 + "px";
  pop.style.top = rect.top + rect.height / 2 + "px";

  // Random color
  const colors = ["#ff6b8b", "#ff8e53", "#36d1dc", "#5b86e5"];
  pop.style.background = `radial-gradient(circle at 30% 30%, ${colors[index]}, transparent)`;

  document.body.appendChild(pop);

  // Play pop sound
  playPopSound();

  // Remove pop element
  setTimeout(() => {
    pop.remove();
  }, 500);

  // Show new message sometimes
  if (Math.random() > 0.7) {
    setTimeout(showNewMessage, 300);
  }
}

// Sound Functions
function playMusic() {
  bgMusic
    .play()
    .then(() => {
      isMusicPlaying = true;
      updateMusicButton();
    })
    .catch((error) => {
      console.log("Music play failed, waiting for user interaction");
      // Show hint
      const hint = document.createElement("div");
      hint.innerHTML =
        'Click the music button <i class="fas fa-volume-up"></i> to play birthday song!';
      hint.style.cssText = `
                position: fixed;
                top: 80px;
                right: 20px;
                background: white;
                padding: 10px 15px;
                border-radius: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 1000;
                font-size: 14px;
                color: #ff6b8b;
                animation: bounceIn 0.5s;
            `;
      document.body.appendChild(hint);

      setTimeout(() => {
        hint.remove();
      }, 5000);
    });
}

function toggleMusic() {
  if (isMusicPlaying) {
    bgMusic.pause();
    isMusicPlaying = false;
  } else {
    bgMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
      })
      .catch((error) => {
        alert("Click anywhere on the page first, then try the music button!");
      });
  }
  updateMusicButton();
}

function updateMusicButton() {
  const icon = musicBtn.querySelector("i");
  if (isMusicPlaying) {
    icon.className = "fas fa-volume-up";
    musicBtn.style.background = "#ff6b8b";
    musicBtn.style.color = "white";
  } else {
    icon.className = "fas fa-volume-mute";
    musicBtn.style.background = "white";
    musicBtn.style.color = "#ff6b8b";
  }
}

function playPopSound() {
  popSound.currentTime = 0;
  popSound.play().catch((e) => console.log("Pop sound error"));
}

// Go Back to Start
function goBack() {
  // Reset input
  document.getElementById("nameInput").value = "";
  document.getElementById("nameInput").focus();

  // Show start page
  showPage("start");

  // Add some confetti for fun
  createConfetti(15);
}

// Add some interactivity to the page
document.addEventListener("click", function () {
  // First click anywhere helps with audio
  if (!bgMusic.played) {
    bgMusic
      .play()
      .then(() => {
        isMusicPlaying = true;
        updateMusicButton();
      })
      .catch(() => {
        // Ignore errors
      });
  }
});

// Add keyboard shortcuts
document.addEventListener("keydown", function (e) {
  // Space to toggle music
  if (e.code === "Space" && e.target.tagName !== "INPUT") {
    e.preventDefault();
    toggleMusic();
  }

  // Escape to go back
  if (e.code === "Escape") {
    goBack();
  }

  // Number keys 1-4 to click surprises
  if (e.code >= "Digit1" && e.code <= "Digit4") {
    const index = parseInt(e.code[5]) - 1;
    const items = document.querySelectorAll(".item");
    if (items[index]) {
      popBalloon(index);
    }
  }
});

// Add some initial confetti on load
setTimeout(() => {
  createConfetti(5);
}, 1000);
