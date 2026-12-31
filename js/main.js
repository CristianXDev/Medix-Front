const nav = document.getElementById("mainNav");

// Handle navbar class toggle on scroll (guarded)
window.addEventListener("scroll", () => {
  if (nav) nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Keep navbar background painted when mobile menu is expanded at the top
const navbarCollapse = document.getElementById("navbarNav");
if (nav && navbarCollapse) {
  navbarCollapse.addEventListener("show.bs.collapse", () => {
    nav.classList.add("menu-open");
  });
  navbarCollapse.addEventListener("hide.bs.collapse", () => {
    nav.classList.remove("menu-open");
  });
}

// --- White Floating Icons ---
// Generate floating SVG icons if the container exists
const whiteContainer = document.getElementById("whiteIconsContainer");
if (whiteContainer) {
  const paths = [
    "M12 5v14M5 12h14",
    "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
    "M4 4h16v16H4z",
  ];
  for (let i = 0; i < 10; i++) {
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("width", Math.random() * 25 + 15);
    icon.classList.add("floating-icon-white");
    icon.style.left = Math.random() * 45 + "%";
    icon.style.top = Math.random() * 80 + 10 + "%";
    icon.style.animationDelay = Math.random() * 5 + "s";
    const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", paths[Math.floor(Math.random() * paths.length)]);
    p.setAttribute("stroke", "#444");
    p.setAttribute("stroke-width", "2");
    p.setAttribute("fill", "none");
    icon.appendChild(p);
    whiteContainer.appendChild(icon);
  }
}

// --- Green Particles ---
// Create green particles only if container exists
const greenContainer = document.getElementById("greenParticlesContainer");
if (greenContainer) {
  function createGreenParticle() {
    const p = document.createElement("div");
    p.className = "particle-green";
    const size = Math.random() * 30 + 10;
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.left = Math.random() * 45 + 50 + "%";
    p.style.bottom = "-50px";
    const dur = Math.random() * 6 + 4;
    p.style.animationDuration = dur + "s";
    greenContainer.appendChild(p);
    setTimeout(() => p.remove(), dur * 1000);
  }

  setInterval(createGreenParticle, 500);
}

// --- Product Carousel Controls ---
// Initialize product track carousel and navigation buttons if present
document.addEventListener("DOMContentLoaded", function () {
  const track = document.getElementById("productTrack");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");

  if (track && btnPrev && btnNext) {
    let isTransitioning = false;

    // Handle next button click: slide left and rotate items
    btnNext.addEventListener("click", () => {
      if (isTransitioning) return;
      isTransitioning = true;

      const itemWidth = track.children[0].offsetWidth;

      // Animate track to the left
      track.style.transition = "transform 0.4s ease-in-out";
      track.style.transform = `translateX(-${itemWidth}px)`;

      // After animation, move first item to the end and reset
      track.addEventListener("transitionend", function onEnd() {
        track.style.transition = "none";
        track.style.transform = "translateX(0)";
        track.appendChild(track.children[0]);

        track.removeEventListener("transitionend", onEnd);
        isTransitioning = false;
      });
    });

    // Handle previous button click: move last item to front then animate back
    btnPrev.addEventListener("click", () => {
      if (isTransitioning) return;
      isTransitioning = true;

      const itemWidth = track.children[0].offsetWidth;

      // Move last element to the start before animating
      track.insertBefore(track.lastElementChild, track.firstElementChild);

      // Hide the immediate jump
      track.style.transition = "none";
      track.style.transform = `translateX(-${itemWidth}px)`;

      // Force reflow so transition can run
      void track.offsetWidth;

      // Animate back to position
      track.style.transition = "transform 0.4s ease-in-out";
      track.style.transform = "translateX(0)";

      track.addEventListener("transitionend", function onEnd() {
        track.removeEventListener("transitionend", onEnd);
        isTransitioning = false;
      });
    });
  }
});

// --- Testimonial Carousel Controls ---
// Initialize testimonial track and its controls if present
document.addEventListener("DOMContentLoaded", function () {
  const tTrack = document.getElementById("testimonialTrack");
  const btnNextT = document.getElementById("btnNextT");
  const btnPrevT = document.getElementById("btnPrevT");

  if (tTrack && btnNextT && btnPrevT) {
    let isMoving = false;

    // Move testimonials forward by one and rotate
    function handleNext() {
      if (isMoving) return;
      isMoving = true;
      const width = tTrack.children[0].offsetWidth;

      tTrack.style.transition = "transform 0.5s ease-out";
      tTrack.style.transform = `translateX(-${width}px)`;

      tTrack.addEventListener("transitionend", function onEnd() {
        tTrack.style.transition = "none";
        tTrack.style.transform = "translateX(0)";
        tTrack.appendChild(tTrack.children[0]);
        isMoving = false;
        tTrack.removeEventListener("transitionend", onEnd);
      });
    }

    // Move testimonials backward by one and rotate
    function handlePrev() {
      if (isMoving) return;
      isMoving = true;
      const width = tTrack.children[0].offsetWidth;

      tTrack.insertBefore(tTrack.lastElementChild, tTrack.firstElementChild);
      tTrack.style.transition = "none";
      tTrack.style.transform = `translateX(-${width}px)`;

      void tTrack.offsetWidth; // Force reflow

      tTrack.style.transition = "transform 0.5s ease-out";
      tTrack.style.transform = "translateX(0)";

      tTrack.addEventListener("transitionend", function onEnd() {
        isMoving = false;
        tTrack.removeEventListener("transitionend", onEnd);
      });
    }

    btnNextT.addEventListener("click", handleNext);
    btnPrevT.addEventListener("click", handlePrev);

    // Optional autoplay every 8 seconds
    setInterval(handleNext, 8000);
  }
});

// Update displayed store open/closed status based on current hour
function updateStoreStatus() {
  const now = new Date();
  const hour = now.getHours();
  const maracayStatus = document.querySelector("#sede-maracay .badge-status");

  // Example: Maracay open 08:00-20:00
  if (maracayStatus) {
    if (hour >= 8 && hour < 20) {
      maracayStatus.textContent = "Abierto ahora";
      maracayStatus.className = "badge-status open me-2";
    } else {
      maracayStatus.textContent = "Cerrado";
      maracayStatus.className = "badge-status closed me-2";
    }
  }
}

// Initialize store status on DOMContentLoaded
document.addEventListener("DOMContentLoaded", updateStoreStatus);
