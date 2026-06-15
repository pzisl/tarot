// Animation System
// Starfield particle background, card shuffle, flip animations

const AnimationSystem = {
  particles: [],
  particleCanvas: null,
  particleCtx: null,
  animationId: null,

  // Initialize starfield background
  initStarfield(canvasId) {
    this.particleCanvas = document.getElementById(canvasId);
    if (!this.particleCanvas) return;

    this.particleCtx = this.particleCanvas.getContext("2d");
    this.resizeCanvas();
    window.addEventListener("resize", () => this.resizeCanvas());

    // Create particles
    const count = Math.floor((this.particleCanvas.width * this.particleCanvas.height) / 5000);
    this.particles = [];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.particleCanvas.width,
        y: Math.random() * this.particleCanvas.height,
        radius: Math.random() * 1.8 + 0.3,
        alpha: Math.random() * 0.7 + 0.3,
        speed: Math.random() * 0.4 + 0.1,
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2
      });
    }

    this.animateStarfield();
  },

  resizeCanvas() {
    if (!this.particleCanvas) return;
    this.particleCanvas.width = window.innerWidth;
    this.particleCanvas.height = window.innerHeight;
  },

  animateStarfield() {
    if (!this.particleCtx || !this.particleCanvas) return;

    this.particleCtx.clearRect(0, 0, this.particleCanvas.width, this.particleCanvas.height);

    const time = Date.now() * 0.001;
    for (const p of this.particles) {
      const alpha = p.alpha * (0.5 + 0.5 * Math.sin(time * p.twinkleSpeed * 10 + p.twinkleOffset));
      this.particleCtx.beginPath();
      this.particleCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.particleCtx.fillStyle = `rgba(180, 150, 220, ${Math.max(0.1, alpha)})`;
      this.particleCtx.fill();

      // Slow upward drift
      p.y -= p.speed * 0.3;
      if (p.y < -10) {
        p.y = this.particleCanvas.height + 10;
        p.x = Math.random() * this.particleCanvas.width;
      }
    }

    this.animationId = requestAnimationFrame(() => this.animateStarfield());
  },

  // Shuffle animation for cards
  animateShuffle(container, cards, duration = 2000) {
    return new Promise(resolve => {
      const cardElements = container.querySelectorAll(".tarot-card-back");
      if (cardElements.length === 0) {
        resolve();
        return;
      }

      // Add shuffle class to each card with staggered timing
      cardElements.forEach((card, i) => {
        card.style.animation = `shuffleCard ${duration}ms ease-in-out ${i * 50}ms forwards`;
        card.style.setProperty("--shuffle-x", `${(Math.random() - 0.5) * 200}px`);
        card.style.setProperty("--shuffle-y", `${(Math.random() - 0.5) * 60}px`);
        card.style.setProperty("--shuffle-rot", `${(Math.random() - 0.5) * 30}deg`);
      });

      setTimeout(() => {
        cardElements.forEach(card => {
          card.style.animation = "";
          card.style.transform = "";
        });
        resolve();
      }, duration + cardElements.length * 50 + 200);
    });
  },

  // Flip a single card
  flipCard(cardElement, isReversed, duration = 800) {
    return new Promise(resolve => {
      const inner = cardElement.querySelector(".tarot-card-inner");
      if (!inner) {
        resolve();
        return;
      }

      // Set reversed state
      if (isReversed) {
        cardElement.classList.add("reversed");
      }

      // Trigger flip
      inner.classList.add("flipped");

      setTimeout(() => {
        // Show card face
        inner.classList.add("face-visible");
        resolve();
      }, duration);
    });
  },

  // Reveal all cards in sequence
  async revealCards(container, cards, delayBetween = 600) {
    const cardElements = container.querySelectorAll(".tarot-card-back");
    for (let i = 0; i < cardElements.length; i++) {
      await this.flipCard(cardElements[i], cards[i]._reversed);
      // Glow effect on flip
      this.addCardGlow(cardElements[i]);
      if (i < cardElements.length - 1) {
        await this.sleep(delayBetween);
      }
    }
  },

  // Add glow effect to revealed card
  addCardGlow(cardElement) {
    cardElement.style.boxShadow = "0 0 30px rgba(155, 89, 182, 0.6), 0 0 60px rgba(155, 89, 182, 0.2)";
    setTimeout(() => {
      cardElement.style.boxShadow = "0 0 15px rgba(155, 89, 182, 0.3)";
    }, 1500);
  },

  // Scroll to element with smooth animation
  scrollToElement(element, offset = 50) {
    if (!element) return;
    const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top, behavior: "smooth" });
  },

  // Fade in element
  fadeIn(element, duration = 500) {
    return new Promise(resolve => {
      element.style.opacity = "0";
      element.style.display = "";
      element.style.transition = `opacity ${duration}ms ease`;
      requestAnimationFrame(() => {
        element.style.opacity = "1";
        setTimeout(resolve, duration);
      });
    });
  },

  // Typewriter text effect
  typewriter(element, text, speed = 30) {
    return new Promise(resolve => {
      element.textContent = "";
      let i = 0;
      const timer = setInterval(() => {
        if (i < text.length) {
          element.textContent += text[i];
          i++;
        } else {
          clearInterval(timer);
          resolve();
        }
      }, speed);
    });
  },

  // Fly card from 3D ring to spread position
  flyCardIn(card, spreadIndex, fromScreenPos, toRect, onDone) {
    const flyCard = document.createElement("div");
    flyCard.className = "tarot-card-fly";
    flyCard.innerHTML = `
      <div class="card-back-face">
        <div class="card-back-pattern">
          <div class="back-outer-ring"><div class="back-inner-star"></div></div>
          <div class="back-decor-line"></div>
        </div>
      </div>
    `;

    // Start at the 3D ring position (fixed positioned)
    const startScale = Math.max(fromScreenPos.scale || 0.4, 0.3);
    flyCard.style.cssText = `
      position: fixed;
      left: ${fromScreenPos.x - 45 * startScale}px;
      top: ${fromScreenPos.y - 67.5 * startScale}px;
      width: ${90 * startScale}px;
      height: ${135 * startScale}px;
      z-index: 999;
      transition: all 0.55s cubic-bezier(0.25, 0.46, 0.45, 0.94);
      transform: scale(${startScale});
    `;

    document.body.appendChild(flyCard);

    // Force reflow, then animate to final position
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flyCard.style.left = `${toRect.left + toRect.width / 2 - 75}px`;
        flyCard.style.top = `${toRect.top + toRect.height / 2 - 115}px`;
        flyCard.style.width = "150px";
        flyCard.style.height = "230px";
        flyCard.style.transform = "scale(1)";
      });
    });

    setTimeout(() => {
      flyCard.remove();
      if (onDone) onDone();
    }, 600);
  },

  // Shimmer sweep across a card (selection feedback)
  shimmerCard(cardElement) {
    cardElement.style.boxShadow = "0 0 25px rgba(212, 184, 78, 0.5), 0 0 50px rgba(212, 184, 78, 0.2)";
    setTimeout(() => {
      cardElement.style.boxShadow = "";
    }, 600);
  },

  // Mystical particles burst at a point
  burstParticles(x, y, count = 20) {
    const container = document.body;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      particle.className = "burst-particle";
      const angle = (Math.PI * 2 * i) / count;
      const distance = 40 + Math.random() * 80;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance;
      particle.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: ${y}px;
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background: radial-gradient(circle, #c9a84c, #9b59b6);
        pointer-events: none;
        z-index: 9999;
        animation: burstParticle 1s ease-out forwards;
        --dx: ${dx}px;
        --dy: ${dy}px;
      `;
      container.appendChild(particle);
      setTimeout(() => particle.remove(), 1000);
    }
  },

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
};
