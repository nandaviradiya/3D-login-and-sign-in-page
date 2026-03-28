// ===== 3D CARD FLIP =====
function flipCard() {
  const container = document.getElementById('cardContainer');
  container.classList.toggle('flipped');
}

// ===== PASSWORD TOGGLE =====
function togglePass(id, el) {
  const input = document.getElementById(id);
  const icon = el.querySelector('i');
  if (input.type === 'password') {
    input.type = 'text';
    icon.classList.replace('fa-eye', 'fa-eye-slash');
  } else {
    input.type = 'password';
    icon.classList.replace('fa-eye-slash', 'fa-eye');
  }
}

// ===== 3D TILT ON MOUSE MOVE =====
const scene = document.querySelector('.scene');
const cardContainer = document.getElementById('cardContainer');

let isTilting = false;
let tiltTimeout;

scene.addEventListener('mousemove', (e) => {
  const rect = scene.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;

  const rotateX = ((mouseY - centerY) / centerY) * -10;
  const rotateY = ((mouseX - centerX) / centerX) * 10;

  const isFlipped = cardContainer.classList.contains('flipped');

  if (!isFlipped) {
    cardContainer.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  } else {
    cardContainer.style.transform = `rotateY(${180 + rotateY}deg) rotateX(${rotateX}deg)`;
  }

  clearTimeout(tiltTimeout);
  tiltTimeout = setTimeout(() => {
    if (!isFlipped) {
      cardContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
    } else {
      cardContainer.style.transform = 'rotateY(180deg)';
    }
  }, 2000);
});

scene.addEventListener('mouseleave', () => {
  const isFlipped = cardContainer.classList.contains('flipped');
  cardContainer.style.transition = 'transform 0.6s ease';
  if (!isFlipped) {
    cardContainer.style.transform = 'rotateX(0deg) rotateY(0deg)';
  } else {
    cardContainer.style.transform = 'rotateY(180deg)';
  }
});

// ===== MOUSE CURSOR TRAIL =====
const trailCount = 12;
const trails = [];

for (let i = 0; i < trailCount; i++) {
  const dot = document.createElement('div');
  dot.classList.add('mouse-trail');
  dot.style.width = `${8 - i * 0.4}px`;
  dot.style.height = `${8 - i * 0.4}px`;
  dot.style.opacity = `${1 - i / trailCount}`;
  document.body.appendChild(dot);
  trails.push({ el: dot, x: 0, y: 0 });
}

let mouseX = 0, mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateTrail() {
  let x = mouseX, y = mouseY;
  trails.forEach((trail, i) => {
    const prevX = trail.x;
    const prevY = trail.y;
    trail.x = x;
    trail.y = y;
    trail.el.style.left = `${trail.x}px`;
    trail.el.style.top = `${trail.y}px`;
    x += (prevX - x) * 0.4;
    y += (prevY - y) * 0.4;
  });
  requestAnimationFrame(animateTrail);
}
animateTrail();

// ===== BUTTON RIPPLE EFFECT =====
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = this.querySelector('.btn-ripple');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.animation = 'none';
    void ripple.offsetWidth;
    ripple.style.animation = 'rippleEffect 0.6s ease-out forwards';
  });
});

// Add ripple keyframe dynamically
const style = document.createElement('style');
style.textContent = `
  @keyframes rippleEffect {
    0% { transform: scale(0); opacity: 0.6; }
    100% { transform: scale(1); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ===== FORM SUBMIT WITH LOADING =====
document.querySelectorAll('.form').forEach(form => {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('.btn');
    const btnText = btn.querySelector('.btn-text');
    const btnIcon = btn.querySelector('.btn-icon');

    btn.classList.add('loading');
    btnIcon.style.display = 'none';

    setTimeout(() => {
      btn.classList.remove('loading');
      btnIcon.style.display = '';

      // Show success message
      const successMsg = document.createElement('p');
      successMsg.className = 'success-msg';
      const isLogin = btn.classList.contains('btn-primary');
      successMsg.innerHTML = isLogin
        ? '✅ Welcome back! Redirecting...'
        : '🎉 Account created! Welcome aboard!';

      const existingMsg = this.querySelector('.success-msg');
      if (existingMsg) existingMsg.remove();
      this.appendChild(successMsg);

      setTimeout(() => successMsg.remove(), 3000);
    }, 2000);
  });
});

// ===== SOCIAL BUTTON HOVER PARTICLES =====
document.querySelectorAll('.social-btn').forEach(btn => {
  btn.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-3px) scale(1.02)';
  });
  btn.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});

// ===== INPUT FOCUS GLOW =====
document.querySelectorAll('.input-field').forEach(input => {
  input.addEventListener('focus', function () {
    this.parentElement.style.filter = 'drop-shadow(0 0 8px rgba(124, 58, 237, 0.3))';
  });
  input.addEventListener('blur', function () {
    this.parentElement.style.filter = '';
  });
});

// ===== DYNAMIC PARTICLE GENERATOR =====
function createParticle(x, y) {
  const particle = document.createElement('div');
  particle.style.cssText = `
    position: fixed;
    left: ${x}px;
    top: ${y}px;
    width: ${Math.random() * 6 + 2}px;
    height: ${Math.random() * 6 + 2}px;
    border-radius: 50%;
    background: ${['#7c3aed', '#06b6d4', '#f59e0b', '#ec4899', '#a78bfa'][Math.floor(Math.random() * 5)]};
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    animation: particleFly 1s ease-out forwards;
  `;
  document.body.appendChild(particle);
  setTimeout(() => particle.remove(), 1000);
}

const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFly {
    0% { transform: translate(-50%, -50%) scale(1); opacity: 1; }
    100% {
      transform: translate(
        calc(-50% + ${Math.random() > 0.5 ? '' : '-'}${Math.floor(Math.random() * 80 + 20)}px),
        calc(-50% - ${Math.floor(Math.random() * 80 + 20)}px)
      ) scale(0);
      opacity: 0;
    }
  }
`;
document.head.appendChild(particleStyle);

let clickCount = 0;
document.addEventListener('click', (e) => {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => createParticle(e.clientX, e.clientY), i * 50);
  }
});

// ===== KEYBOARD SHORTCUT =====
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab' && e.shiftKey) {
    e.preventDefault();
    flipCard();
  }
});

// ===== CARD ENTRANCE GLOW PULSE =====
setTimeout(() => {
  cardContainer.style.animation = 'none';
}, 1200);

// ===== SCROLL WHEEL FLIP =====
let wheelTimeout;
document.addEventListener('wheel', (e) => {
  clearTimeout(wheelTimeout);
  wheelTimeout = setTimeout(() => {
    if (Math.abs(e.deltaY) > 50) {
      flipCard();
    }
  }, 100);
});

// ===== TOUCH SWIPE SUPPORT =====
let touchStartX = 0;
document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
});

document.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 60) {
    flipCard();
  }
});

// ===== CONSOLE EASTER EGG =====
console.log('%c🚀 NexusAuth 3D Login', 'font-size: 24px; font-weight: bold; color: #7c3aed;');
console.log('%cBuilt with ❤️ using pure HTML, CSS & JS', 'font-size: 14px; color: #06b6d4;');
console.log('%cTip: Press Shift+Tab to flip the card!', 'font-size: 12px; color: #94a3b8;');
