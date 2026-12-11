const canvas = document.getElementById('sketch-canvas');
const ctx = canvas.getContext('2d');
const clearBtn = document.getElementById('clear-sketch');
let drawing = false;

function resizeCanvas() {
  const hero = document.querySelector('.hero');
  canvas.width = hero.offsetWidth;
  canvas.height = hero.offsetHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  ctx.beginPath();
  ctx.moveTo(e.offsetX, e.offsetY);
});

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const isDark = document.body.classList.contains('blueprint-dark');
  ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.65)' : 'rgba(29, 78, 216, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.lineTo(e.offsetX, e.offsetY);
  ctx.stroke();
});

window.addEventListener('mouseup', () => {
  drawing = false;
});

clearBtn.addEventListener('click', () => {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});


const cipherElement = document.getElementById('cipher-text');
const phrases = [
  "Cybersecurity & Digital Forensics",
  "Data Analysis & Pattern Hunter",
  "CS Student & Creative Sketcher"
];
const chars = "01#$%&@*<>[]{}";
let phraseIndex = 0;

function scrambleText(targetText) {
  let iteration = 0;
  const interval = setInterval(() => {
    cipherElement.innerText = targetText
      .split("")
      .map((letter, index) => {
        if (index < iteration) return targetText[index];
        if (letter === " ") return " ";
        return chars[Math.floor(Math.random() * chars.length)];
      })
      .join("");

    if (iteration >= targetText.length) {
      clearInterval(interval);
    }
    iteration += 1 / 2;
  }, 30);
}

setInterval(() => {
  phraseIndex = (phraseIndex + 1) % phrases.length;
  scrambleText(phrases[phraseIndex]);
}, 4000);


const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('blueprint-dark');
  const isDark = document.body.classList.contains('blueprint-dark');
  themeToggle.innerHTML = isDark
    ? '<i class="fas fa-sun"></i> <span>Paper Mode</span>'
    : '<i class="fas fa-moon"></i> <span>Blueprint Mode</span>';
});

document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    card.style.transform = `perspective(700px) rotateX(${(-y / 25)}deg) rotateY(${(x / 25)}deg) translateY(-4px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
});


/* ================= SKILLS CODE EDITOR ================= */

const typingElement = document.getElementById("typing-code");

if (typingElement) {

    const messages = [
        'print("Learning something new!")',
        'print("Exploring cybersecurity...")',
        'print("Analyzing digital evidence...")',
        'print("Building my future!")'
    ];

    let messageIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function typeCode() {

        if (reducedMotion) {
            typingElement.textContent = messages[0];
            return;
        }

        const currentMessage = messages[messageIndex];

        if (!deleting) {

            typingElement.textContent =
                currentMessage.substring(0, charIndex + 1);

            charIndex++;

            if (charIndex === currentMessage.length) {
                deleting = true;
                setTimeout(typeCode, 1800);
                return;
            }

        } else {

            typingElement.textContent =
                currentMessage.substring(0, charIndex - 1);

            charIndex--;

            if (charIndex === 0) {
                deleting = false;

                messageIndex =
                    (messageIndex + 1) % messages.length;
            }
        }

        setTimeout(typeCode, deleting ? 35 : 75);
    }

    typeCode();
}



/* ================= CERTIFICATE FILTERS ================= */

const filterButtons = document.querySelectorAll('.filter-btn');
const certificateCards = document.querySelectorAll('.certificate-card');

filterButtons.forEach(button => {

    button.addEventListener('click', () => {

        filterButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        const selectedFilter = button.dataset.filter;

        certificateCards.forEach(card => {

            const category = card.dataset.category;

            if (selectedFilter === 'all' ||
                category === selectedFilter) {

                card.classList.remove('hidden');

            } else {

                card.classList.add('hidden');

            }

        });

    });

});

/* Updated Skills Layout */



document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("click", function(event) {

        // Don't flip the card when clicking a link
        if (event.target.closest("a")) return;

        this.classList.toggle("is-flipped");
    });
});
