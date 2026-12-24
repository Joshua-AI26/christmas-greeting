
// ======================================
// PBG & PKH CHRISTMAS WEBSITE
// ======================================

// 1. ELEMENTS

const gift = document.getElementById("gift");

const openGiftBtn =
    document.getElementById("openGiftBtn");

const giftScreen =
    document.getElementById("gift-screen");

const greetingScreen =
    document.getElementById("greeting-screen");

const celebrateBtn =
    document.getElementById("celebrateBtn");


// 2. GIFT OPENING ANIMATION

openGiftBtn.addEventListener("click", function() {

    gift.classList.add("open");

    openGiftBtn.disabled = true;
    openGiftBtn.textContent = "OPENING YOUR GIFT...";

    setTimeout(function() {

        giftScreen.classList.add("hidden");

        greetingScreen.classList.remove("hidden");

        launchFireworks();

    }, 1200);

});


// 3. FALLING SNOW

const snowContainer =
    document.getElementById("snow-container");

function createSnow() {

    const snow = document.createElement("div");

    snow.className = "snow";
    snow.textContent = "❄";

    snow.style.left =
        Math.random() * 100 + "vw";

    snow.style.fontSize =
        (Math.random() * 12 + 10) + "px";

    snow.style.animationDuration =
        (Math.random() * 5 + 5) + "s";

    snowContainer.appendChild(snow);

    setTimeout(function() {
        snow.remove();
    }, 10000);

}

setInterval(createSnow, 250);


// 4. FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas() {

    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework(x, y) {

    const colors = [
        "#f8d77a",
        "#ffffff",
        "#e6b85c",
        "#b6e4cb"
    ];

    for (let i = 0; i < 55; i++) {

        const angle =
            Math.random() * Math.PI * 2;

        const speed =
            Math.random() * 4 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ]

        });

    }

}


function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );

    particles.forEach(function(p, index) {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.025;
        p.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, p.alpha);

        ctx.fillStyle = p.color;

        ctx.beginPath();

        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);

        ctx.fill();

        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


function launchFireworks() {

    let count = 0;

    const interval = setInterval(function() {

        const x = Math.random() * window.innerWidth;

        const y = Math.random() *
            (window.innerHeight * 0.5);

        createFirework(x, y);

        count++;

        if (count >= 6) {
            clearInterval(interval);
        }

    }, 450);

}


// 5. CELEBRATE BUTTON

celebrateBtn.addEventListener("click", function() {

    for (let i = 0; i < 5; i++) {

        setTimeout(function() {

            createFirework(
                Math.random() * window.innerWidth,
                Math.random() * window.innerHeight * 0.6
            );

        }, i * 300);

    }

});
