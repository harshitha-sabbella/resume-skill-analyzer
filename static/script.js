/* =====================================================
   PARTICLE BACKGROUND
===================================================== */

const canvas =
    document.getElementById("particleCanvas");

const ctx =
    canvas.getContext("2d");


let particles = [];


const mouse = {

    x: null,

    y: null,

    radius: 180

};


/* =====================================================
   PARTICLE COLORS
===================================================== */

const particleColors = [

    "rgba(80, 200, 255, 0.75)",

    "rgba(110, 215, 255, 0.70)",

    "rgba(150, 200, 255, 0.72)",

    "rgba(180, 145, 255, 0.75)",

    "rgba(210, 150, 255, 0.75)",

    "rgba(240, 165, 225, 0.75)",

    "rgba(255, 175, 215, 0.75)",

    "rgba(220, 185, 255, 0.70)"

];


/* =====================================================
   RESIZE CANVAS
===================================================== */

function resizeCanvas() {

    canvas.width =
        window.innerWidth;

    canvas.height =
        window.innerHeight;

    createParticles();

}


window.addEventListener(
    "resize",
    resizeCanvas
);


/* =====================================================
   MOUSE MOVE
===================================================== */

document.addEventListener(
    "mousemove",
    function (event) {

        mouse.x =
            event.clientX;

        mouse.y =
            event.clientY;

    }
);


/* =====================================================
   MOUSE LEAVE
===================================================== */

document.addEventListener(
    "mouseleave",
    function () {

        mouse.x = null;

        mouse.y = null;

    }
);


/* =====================================================
   CREATE PARTICLES
===================================================== */

function createParticles() {

    particles = [];


    const area =
        canvas.width *
        canvas.height;


    const particleCount =
        Math.min(
            350,
            Math.max(
                160,
                Math.floor(
                    area / 4500
                )
            )
        );


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const color =
            particleColors[
                Math.floor(
                    Math.random() *
                    particleColors.length
                )
            ];


        particles.push({

            x:
                Math.random() *
                canvas.width,

            y:
                Math.random() *
                canvas.height,

            size:
                Math.random() *
                4 +
                1,

            speedX:
                (Math.random() - 0.5) *
                0.5,

            speedY:
                (Math.random() - 0.5) *
                0.5,

            opacity:
                Math.random() *
                0.5 +
                0.3,

            color:
                color,

            glow:
                Math.random() *
                15 +
                8,

            pulse:
                Math.random() *
                Math.PI *
                2

        });

    }

}


/* =====================================================
   DRAW PARTICLES
===================================================== */

function drawParticles() {


    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );


    /* =================================================
       DRAW + MOVE BUBBLES
    ================================================== */

    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        const p =
            particles[i];


        p.x +=
            p.speedX;


        p.y +=
            p.speedY;


        p.pulse +=
            0.02;


        const pulseOpacity =
            Math.max(
                0.1,
                p.opacity +
                Math.sin(
                    p.pulse
                ) *
                0.15
            );


        /* ---------------------------------------------
           BOUNCE
        ---------------------------------------------- */

        if (
            p.x < 0 ||
            p.x > canvas.width
        ) {

            p.speedX *= -1;

        }


        if (
            p.y < 0 ||
            p.y > canvas.height
        ) {

            p.speedY *= -1;

        }


        /* ---------------------------------------------
           CURSOR INTERACTION
        ---------------------------------------------- */

        if (
            mouse.x !== null &&
            mouse.y !== null
        ) {

            const dx =
                mouse.x -
                p.x;


            const dy =
                mouse.y -
                p.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance <
                mouse.radius
            ) {

                const force =
                    (
                        mouse.radius -
                        distance
                    ) /
                    mouse.radius;


                const angle =
                    Math.atan2(
                        dy,
                        dx
                    );


                p.x -=
                    Math.cos(angle) *
                    force *
                    1.8;


                p.y -=
                    Math.sin(angle) *
                    force *
                    1.8;

            }

        }


        /* ---------------------------------------------
           GLOW
        ---------------------------------------------- */

        ctx.shadowBlur =
            p.glow;


        ctx.shadowColor =
            p.color;


        ctx.beginPath();


        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            p.color.replace(
                /[\d.]+\)$/,
                pulseOpacity + ")"
            );


        ctx.fill();


        ctx.shadowBlur = 0;

    }


    /* =================================================
       CONNECTING LINES
    ================================================== */

    for (
        let i = 0;
        i < particles.length;
        i++
    ) {

        for (
            let j = i + 1;
            j < particles.length;
            j++
        ) {

            const p1 =
                particles[i];


            const p2 =
                particles[j];


            const dx =
                p1.x -
                p2.x;


            const dy =
                p1.y -
                p2.y;


            const distance =
                Math.sqrt(
                    dx * dx +
                    dy * dy
                );


            if (
                distance < 100
            ) {

                const opacity =
                    (
                        1 -
                        distance /
                        100
                    ) *
                    0.16;


                ctx.beginPath();


                ctx.moveTo(
                    p1.x,
                    p1.y
                );


                ctx.lineTo(
                    p2.x,
                    p2.y
                );


                ctx.strokeStyle =
                    `rgba(
                        150,
                        190,
                        255,
                        ${opacity}
                    )`;


                ctx.lineWidth =
                    0.7;


                ctx.stroke();

            }

        }

    }


    /* =================================================
       CURSOR GLOW
    ================================================== */

    if (
        mouse.x !== null &&
        mouse.y !== null
    ) {

        const gradient =
            ctx.createRadialGradient(

                mouse.x,

                mouse.y,

                0,

                mouse.x,

                mouse.y,

                160

            );


        gradient.addColorStop(
            0,
            "rgba(100, 210, 255, 0.14)"
        );


        gradient.addColorStop(
            0.45,
            "rgba(210, 160, 255, 0.09)"
        );


        gradient.addColorStop(
            0.75,
            "rgba(255, 170, 220, 0.05)"
        );


        gradient.addColorStop(
            1,
            "rgba(255, 170, 220, 0)"
        );


        ctx.beginPath();


        ctx.arc(
            mouse.x,
            mouse.y,
            160,
            0,
            Math.PI * 2
        );


        ctx.fillStyle =
            gradient;


        ctx.fill();

    }


    requestAnimationFrame(
        drawParticles
    );

}


/* =====================================================
   START ANIMATION
===================================================== */

resizeCanvas();

drawParticles();