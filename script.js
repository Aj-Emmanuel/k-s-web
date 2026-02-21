// FLOATING HEARTS
const hero = document.querySelector(".hearts-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "%";
  hero.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}

setInterval(createHeart, 500);


// SCROLL REVEAL
const reveals = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  reveals.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

document.querySelector(".yes").addEventListener("click", () => {
  window.location.href = "#why"; // scrolls into the site
});

document.querySelector(".no").addEventListener("click", () => {
  alert("Too bad 😌❤️");
});

const polaroids = document.querySelectorAll(".polaroid");

function animateCollage() {
  polaroids.forEach((img, index) => {
    setTimeout(() => {
      img.style.transform = img.classList.contains("p1") ? "scale(1) rotate(-8deg)" :
                            img.classList.contains("p2") ? "scale(1) rotate(6deg)" :
                            img.classList.contains("p3") ? "scale(1) rotate(4deg)" :
                            "scale(1) rotate(-6deg)";
    }, index * 200);
  });
}

/* Trigger when scrapbook is visible */
const scrapbook = document.querySelector(".scrapbook");

window.addEventListener("scroll", () => {
  const top = scrapbook.getBoundingClientRect().top;
  if (top < window.innerHeight - 150) {
    animateCollage();
  }
});

const yesBtn = document.querySelector(".btn.yes");
const overlay = document.getElementById("authOverlay");
const unlockBtn = document.getElementById("unlockBtn");
const input = document.getElementById("secretInput");
const msg = document.getElementById("authMsg");

// CHANGE THIS TO YOUR SECRET WORD
const SECRET_WORD = "sinners"; // example

yesBtn.addEventListener("click", () => {
  overlay.classList.add("active");
  input.focus();
});

unlockBtn.addEventListener("click", checkSecret);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") checkSecret();
});

function checkSecret() {
  if (input.value.toLowerCase().trim() === SECRET_WORD.toLowerCase()) {
    overlay.classList.remove("active");

    // Smooth scroll into main site
    document.querySelector("#why").scrollIntoView({
      behavior: "smooth"
    });
  } else {
    msg.textContent = "Hmm… try again 💭";
    input.value = "";
  }
}
document.addEventListener("DOMContentLoaded", () => {

  /* HERO ACTIVATION */
  const hero = document.querySelector(".hero-new");
  if (hero) {
    hero.classList.add("active");
  }

  /* YES BUTTON AUTH */
  const yesBtn = document.querySelector(".btn.yes");
  const overlay = document.getElementById("authOverlay");

  if (yesBtn && overlay) {
    yesBtn.addEventListener("click", () => {
      overlay.classList.add("active");
    });
  }

  /* HEARTS (ONLY IF CONTAINER EXISTS) */
  const heroHearts = document.querySelector(".hero-hearts");

  if (heroHearts) {
    function createHeroHeart() {
      const heart = document.createElement("div");
      heart.innerHTML = "❤️";
      heart.style.position = "absolute";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.bottom = "-20px";
      heart.style.fontSize = "18px";
      heart.style.opacity = "0.8";
      heart.style.animation = "heroFloat 6s linear forwards";
      heroHearts.appendChild(heart);

      setTimeout(() => heart.remove(), 6000);
    }

    setInterval(createHeroHeart, 600);
  }

});

