const maxSnowflakes = 150;

function createSnowflake() {
    if (document.querySelectorAll(".snowflake").length >= maxSnowflakes) return;

    const snowflake = document.createElement("div");
    snowflake.className = "snowflake";

    const size = Math.random() * 6 + 2;
    snowflake.style.width = size + "px";
    snowflake.style.height = size + "px";

    const startX = Math.random() * 100;
    const drift = Math.random() * 40 - 20; // отклонение влево/вправо

    snowflake.style.left = startX + "vw";
    snowflake.style.opacity = Math.random();

    const duration = Math.random() * 6 + 8;
    snowflake.style.animationDuration = duration + "s";

    // индивидуальная анимация
    snowflake.animate(
        [
            { transform: `translate(0, 0)` },
            { transform: `translate(${drift}vw, 110vh)` }
        ],
        {
            duration: duration * 1000,
            easing: "linear",
            fill: "forwards"
        }
    );

    document.body.appendChild(snowflake);

    setTimeout(() => snowflake.remove(), duration * 1000);
}

// постоянный снег
setInterval(createSnowflake, 50);
