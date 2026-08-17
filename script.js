/* =========================================================
   HAPPY BIRTHDAY BẢO NGỌC
   PREMIUM JAVASCRIPT
   SOUNDCLOUD VERSION
   ========================================================= */


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const body = document.body;

const loadingScreen =
    document.getElementById("loadingScreen");

const startButton =
    document.getElementById("startButton");

const musicButton =
    document.getElementById("musicButton");

const musicIcon =
    musicButton
        ? musicButton.querySelector(".music-icon")
        : null;

const musicText =
    musicButton
        ? musicButton.querySelector(".music-text")
        : null;

const soundcloudPlayer =
    document.getElementById("soundcloudPlayer");

const heartsContainer =
    document.getElementById("heartsContainer");

const toast =
    document.getElementById("toast");


/* =========================================================
   SOUNDCLOUD MUSIC SYSTEM
   ========================================================= */

let soundcloudWidget = null;

let soundcloudReady = false;

let musicPlaying = false;


/* =========================================================
   UPDATE MUSIC BUTTON
   ========================================================= */

function updateMusicButton() {

    if (!musicButton) {
        return;
    }

    if (musicPlaying) {

        musicButton.classList.add("playing");

        if (musicIcon) {
            musicIcon.textContent = "🎵";
        }

        if (musicText) {
            musicText.textContent = "Tắt nhạc";
        }

    } else {

        musicButton.classList.remove("playing");

        if (musicIcon) {
            musicIcon.textContent = "🎵";
        }

        if (musicText) {
            musicText.textContent = "Bật nhạc";
        }
    }
}


/* =========================================================
   INITIALIZE SOUNDCLOUD
   ========================================================= */

function initSoundCloud() {

    if (!soundcloudPlayer) {

        console.warn(
            "Không tìm thấy SoundCloud player."
        );

        return;
    }


    if (
        typeof SC === "undefined" ||
        !SC.Widget
    ) {

        console.warn(
            "SoundCloud Widget API chưa tải."
        );

        return;
    }


    soundcloudWidget =
        SC.Widget(soundcloudPlayer);


    /* =====================================================
       SOUNDCLOUD READY
       ===================================================== */

    soundcloudWidget.bind(
        SC.Widget.Events.READY,
        function () {

            soundcloudReady = true;

            console.log(
                "🎵 SoundCloud đã sẵn sàng."
            );

            soundcloudWidget.setVolume(40);

        }
    );


    /* =====================================================
       PLAY
       ===================================================== */

    soundcloudWidget.bind(
        SC.Widget.Events.PLAY,
        function () {

            musicPlaying = true;

            updateMusicButton();

            console.log(
                "🎵 SoundCloud đang phát."
            );

        }
    );


    /* =====================================================
       PAUSE
       ===================================================== */

    soundcloudWidget.bind(
        SC.Widget.Events.PAUSE,
        function () {

            musicPlaying = false;

            updateMusicButton();

            console.log(
                "⏸ SoundCloud đã tạm dừng."
            );

        }
    );


    /* =====================================================
       FINISH
       ===================================================== */

    soundcloudWidget.bind(
        SC.Widget.Events.FINISH,
        function () {

            musicPlaying = false;

            updateMusicButton();

            console.log(
                "🎵 Bài hát đã kết thúc."
            );

        }
    );


    /* =====================================================
       ERROR
       ===================================================== */

    soundcloudWidget.bind(
        SC.Widget.Events.ERROR,
        function () {

            musicPlaying = false;

            updateMusicButton();

            showToast(
                "❌ Không thể phát bài hát SoundCloud."
            );

            console.error(
                "SoundCloud phát nhạc bị lỗi."
            );

        }
    );

}


/* =========================================================
   MUSIC BUTTON
   ========================================================= */

if (musicButton) {

    musicButton.addEventListener(
        "click",
        function () {

            /* =============================================
               SOUNDCloud CHƯA TẢI XONG
               ============================================= */

            if (!soundcloudWidget) {

                showToast(
                    "🎵 SoundCloud đang tải..."
                );

                return;
            }


            if (!soundcloudReady) {

                showToast(
                    "🎵 Đang chuẩn bị bài hát..."
                );

                return;
            }


            /* =============================================
               NẾU ĐANG PHÁT → TẮT
               ============================================= */

            if (musicPlaying) {

                soundcloudWidget.pause();

            }


            /* =============================================
               NẾU ĐANG TẮT → BẬT
               ============================================= */

            else {

                soundcloudWidget.play();

            }

        }
    );

}


/* =========================================================
   START / LOADING SCREEN
   ========================================================= */

body.classList.add("locked");


if (startButton) {

    startButton.addEventListener(
        "click",
        function () {

            /* =============================================
               ẨN LOADING
               ============================================= */

            if (loadingScreen) {

                loadingScreen.classList.add(
                    "hide"
                );

            }


            body.classList.remove(
                "locked"
            );


            /* =============================================
               HEART BURST
               ============================================= */

            createHeartBurst();


            /* =============================================
               PHÁT SOUNDCLOUD
               
               Vì đây là thao tác click của người dùng
               nên trình duyệt cho phép phát nhạc.
               ============================================= */

            if (
                soundcloudWidget &&
                soundcloudReady
            ) {

                soundcloudWidget.play();

            } else {

                showToast(
                    "🎵 Hãy bấm nút Bật nhạc nếu bài hát chưa phát."
                );

            }


            /* =============================================
               SCROLL SECTION 1
               ============================================= */

            setTimeout(
                function () {

                    const section1 =
                        document.getElementById(
                            "section1"
                        );

                    if (section1) {

                        section1.scrollIntoView({
                            behavior: "smooth"
                        });

                    }

                },
                400
            );

        }
    );

}


/* =========================================================
   INITIALIZE SOUNDCLOUD AFTER PAGE LOAD
   ========================================================= */

window.addEventListener(
    "load",
    function () {

        setTimeout(
            function () {

                initSoundCloud();

            },
            500
        );

    }
);


/* =========================================================
   NAVIGATION
   ========================================================= */

const sections =
    document.querySelectorAll(".section");

const navItems =
    document.querySelectorAll(".nav-item");


const sectionObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (!entry.isIntersecting) {
                        return;
                    }


                    navItems.forEach(
                        item => {

                            item.classList.remove(
                                "active"
                            );

                        }
                    );


                    const activeItem =
                        document.querySelector(
                            `.nav-item[data-section="${entry.target.id}"]`
                        );


                    if (activeItem) {

                        activeItem.classList.add(
                            "active"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.55
        }
    );


sections.forEach(
    section => {

        sectionObserver.observe(
            section
        );

    }
);


/* =========================================================
   SMOOTH NAVIGATION
   ========================================================= */

document
    .querySelectorAll(
        ".nav-item, .scroll-button"
    )
    .forEach(
        link => {

            link.addEventListener(
                "click",
                event => {

                    const href =
                        link.getAttribute(
                            "href"
                        );


                    if (!href) {
                        return;
                    }


                    const target =
                        document.querySelector(
                            href
                        );


                    if (!target) {
                        return;
                    }


                    event.preventDefault();


                    target.scrollIntoView({
                        behavior: "smooth"
                    });

                }
            );

        }
    );


/* =========================================================
   FLOATING HEARTS
   ========================================================= */

const heartSymbols = [
    "❤️",
    "💗",
    "💖",
    "💕",
    "💞",
    "🌸",
    "✨",
    "♡"
];


function createHeart() {

    if (!heartsContainer) {
        return;
    }


    const heart =
        document.createElement("div");


    heart.className =
        "floating-heart";


    heart.textContent =
        heartSymbols[
            Math.floor(
                Math.random() *
                heartSymbols.length
            )
        ];


    heart.style.left =
        Math.random() * 100 + "%";


    heart.style.fontSize =
        13 +
        Math.random() * 25 +
        "px";


    const duration =
        6 +
        Math.random() * 8;


    heart.style.animationDuration =
        duration + "s";


    heart.style.animationDelay =
        Math.random() * 1 + "s";


    heartsContainer.appendChild(
        heart
    );


    setTimeout(
        () => {

            heart.remove();

        },
        (duration + 2) * 1000
    );

}


setInterval(
    createHeart,
    800
);


/* =========================================================
   HEART BURST
   ========================================================= */

function createHeartBurst() {

    if (!heartsContainer) {
        return;
    }


    for (
        let i = 0;
        i < 20;
        i++
    ) {

        setTimeout(
            () => {

                const heart =
                    document.createElement(
                        "div"
                    );


                heart.className =
                    "floating-heart";


                heart.textContent =
                    heartSymbols[
                        Math.floor(
                            Math.random() *
                            heartSymbols.length
                        )
                    ];


                heart.style.left =
                    45 +
                    Math.random() * 10 +
                    "%";


                heart.style.bottom =
                    "40%";


                heart.style.fontSize =
                    15 +
                    Math.random() * 25 +
                    "px";


                const duration =
                    3 +
                    Math.random() * 3;


                heart.style.animationDuration =
                    duration + "s";


                heartsContainer.appendChild(
                    heart
                );


                setTimeout(
                    () => {

                        heart.remove();

                    },
                    duration * 1000
                );

            },
            i * 80
        );

    }

}


/* =========================================================
   COUNTDOWN
   NGÀY SINH NHẬT: 20/08/2026
   ========================================================= */

let birthdayDate =
    new Date(
        "2026-09-06T00:00:00"
    );


function updateCountdown() {

    const now =
        new Date();


    let difference =
        birthdayDate - now;


    /* =============================================
       NẾU SINH NHẬT ĐÃ QUA → NĂM SAU
       ============================================= */

    if (difference <= 0) {

        birthdayDate =
            new Date(
                birthdayDate.getFullYear() + 1,
                7,
                20,
                0,
                0,
                0
            );


        difference =
            birthdayDate - now;

    }


    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );


    const hours =
        Math.floor(
            (
                difference /
                (1000 * 60 * 60)
            ) % 24
        );


    const minutes =
        Math.floor(
            (
                difference /
                (1000 * 60)
            ) % 60
        );


    const seconds =
        Math.floor(
            (
                difference /
                1000
            ) % 60
        );


    const daysElement =
        document.getElementById(
            "days"
        );

    const hoursElement =
        document.getElementById(
            "hours"
        );

    const minutesElement =
        document.getElementById(
            "minutes"
        );

    const secondsElement =
        document.getElementById(
            "seconds"
        );


    if (daysElement) {

        daysElement.textContent =
            String(days).padStart(
                2,
                "0"
            );

    }


    if (hoursElement) {

        hoursElement.textContent =
            String(hours).padStart(
                2,
                "0"
            );

    }


    if (minutesElement) {

        minutesElement.textContent =
            String(minutes).padStart(
                2,
                "0"
            );

    }


    if (secondsElement) {

        secondsElement.textContent =
            String(seconds).padStart(
                2,
                "0"
            );

    }

}


updateCountdown();


setInterval(
    updateCountdown,
    1000
);


/* =========================================================
   BLOW CANDLES
   ========================================================= */

const blowCandleButton =
    document.getElementById(
        "blowCandleButton"
    );


const wishMessage =
    document.getElementById(
        "wishMessage"
    );


const cake =
    document.getElementById(
        "cake"
    );


let candlesBlown =
    false;


if (blowCandleButton) {

    blowCandleButton.addEventListener(
        "click",
        () => {

            if (candlesBlown) {
                return;
            }


            candlesBlown = true;


            document
                .querySelectorAll(
                    ".candle"
                )
                .forEach(
                    (candle, index) => {

                        setTimeout(
                            () => {

                                candle.classList.add(
                                    "off"
                                );

                            },
                            index * 180
                        );

                    }
                );


            if (cake) {

                cake.classList.add(
                    "blowing"
                );

            }


            if (wishMessage) {

                wishMessage.classList.add(
                    "show"
                );

            }


            blowCandleButton.innerHTML =
                "✨ Điều ước đã được gửi";


            launchFireworks();

            createHeartBurst();


            showToast(
                "✨ Điều ước của em đã được gửi đi..."
            );


            setTimeout(
                () => {

                    if (cake) {

                        cake.classList.remove(
                            "blowing"
                        );

                    }

                },
                800
            );

        }
    );

}


/* =========================================================
   LETTER
   ========================================================= */

const letterParagraphs = [

    "Hôm nay là một ngày thật đặc biệt...",

    "Vì hôm nay là ngày một cô gái thật đặc biệt đã xuất hiện trên thế giới này. Và thật may mắn khi trên thế giới này có một người như em. ❤️",

    "Tuổi mới, anh chúc em luôn xinh đẹp, luôn vui vẻ và gặp thật nhiều điều tốt đẹp.",

    "Mong những chuyện không vui của ngày hôm qua sẽ nhẹ nhàng ở lại phía sau, còn những ngày phía trước sẽ chứa đầy những tiếng cười, những niềm vui và những điều em mong muốn.",

    "Mong mỗi sáng thức dậy, em đều có một lý do để mỉm cười. Mong những điều em cố gắng sẽ có một ngày nhận được kết quả xứng đáng.",

    "Nếu một ngày nào đó em cảm thấy mệt mỏi, đừng quên rằng em vẫn luôn xứng đáng được yêu thương, được quan tâm và được hạnh phúc.",

    "Có một người không biết từ lúc nào đã bắt đầu mong em luôn vui vẻ. Không biết từ lúc nào lại muốn nhìn thấy em cười nhiều hơn.",

    "Và người đó... chính là anh. ❤️"

];


const letterElement =
    document.getElementById(
        "letterText"
    );


const letterCursor =
    document.getElementById(
        "letterCursor"
    );


const letterSignature =
    document.getElementById(
        "letterSignature"
    );


let letterStarted =
    false;


async function typeLetter() {

    if (
        letterStarted ||
        !letterElement
    ) {
        return;
    }


    letterStarted = true;


    for (
        let paragraphIndex = 0;
        paragraphIndex < letterParagraphs.length;
        paragraphIndex++
    ) {

        const paragraph =
            document.createElement(
                "div"
            );


        paragraph.className =
            "letter-paragraph";


        letterElement.appendChild(
            paragraph
        );


        const text =
            letterParagraphs[
                paragraphIndex
            ];


        for (
            let i = 0;
            i < text.length;
            i++
        ) {

            paragraph.textContent +=
                text[i];


            await wait(25);

        }


        await wait(450);

    }


    if (letterCursor) {

        letterCursor.style.display =
            "none";

    }


    if (letterSignature) {

        letterSignature.classList.add(
            "show"
        );

    }


    createHeartBurst();

}


function wait(ms) {

    return new Promise(
        resolve => {

            setTimeout(
                resolve,
                ms
            );

        }
    );

}


/* =========================================================
   LETTER OBSERVER
   ========================================================= */

const letterSection =
    document.getElementById(
        "section4"
    );


if (letterSection) {

    const letterObserver =
        new IntersectionObserver(
            entries => {

                entries.forEach(
                    entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            typeLetter();

                        }

                    }
                );

            },
            {
                threshold: 0.3
            }
        );


    letterObserver.observe(
        letterSection
    );

}


/* =========================================================
   IMAGE LIGHTBOX
   ========================================================= */

const images =
    Array.from(
        document.querySelectorAll(
            ".zoomable-image"
        )
    );


const lightbox =
    document.getElementById(
        "imageLightbox"
    );


const lightboxImage =
    document.getElementById(
        "lightboxImage"
    );


const lightboxCaption =
    document.getElementById(
        "lightboxCaption"
    );


const closeLightbox =
    document.getElementById(
        "closeLightbox"
    );


const prevImage =
    document.getElementById(
        "prevImage"
    );


const nextImage =
    document.getElementById(
        "nextImage"
    );


let currentImageIndex =
    0;


/* =========================================================
   OPEN LIGHTBOX
   ========================================================= */

function openLightbox(index) {

    if (!lightbox) {
        return;
    }


    currentImageIndex =
        index;


    updateLightbox();


    lightbox.classList.add(
        "show"
    );


    body.classList.add(
        "locked"
    );

}


/* =========================================================
   UPDATE LIGHTBOX
   ========================================================= */

function updateLightbox() {

    const image =
        images[
            currentImageIndex
        ];


    if (!image) {
        return;
    }


    if (lightboxImage) {

        lightboxImage.src =
            image.src;


        lightboxImage.alt =
            image.alt;

    }


    if (lightboxCaption) {

        lightboxCaption.textContent =
            `Bảo Ngọc ❤️ • ${currentImageIndex + 1}/${images.length}`;

    }

}


/* =========================================================
   CLOSE LIGHTBOX
   ========================================================= */

function closeImageLightbox() {

    if (!lightbox) {
        return;
    }


    lightbox.classList.remove(
        "show"
    );


    body.classList.remove(
        "locked"
    );

}


/* =========================================================
   IMAGE CLICK
   ========================================================= */

images.forEach(
    (image, index) => {

        image.addEventListener(
            "click",
            () => {

                openLightbox(
                    index
                );

            }
        );

    }
);


/* =========================================================
   LIGHTBOX BUTTONS
   ========================================================= */

if (closeLightbox) {

    closeLightbox.addEventListener(
        "click",
        closeImageLightbox
    );

}


if (prevImage) {

    prevImage.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            currentImageIndex =
                (
                    currentImageIndex -
                    1 +
                    images.length
                ) %
                images.length;


            updateLightbox();

        }
    );

}


if (nextImage) {

    nextImage.addEventListener(
        "click",
        event => {

            event.stopPropagation();


            currentImageIndex =
                (
                    currentImageIndex +
                    1
                ) %
                images.length;


            updateLightbox();

        }
    );

}


/* =========================================================
   CLICK OUTSIDE LIGHTBOX
   ========================================================= */

if (lightbox) {

    lightbox.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                lightbox
            ) {

                closeImageLightbox();

            }

        }
    );

}


/* =========================================================
   KEYBOARD LIGHTBOX
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            !lightbox ||
            !lightbox.classList.contains(
                "show"
            )
        ) {
            return;
        }


        if (
            event.key ===
            "Escape"
        ) {

            closeImageLightbox();

        }


        if (
            event.key ===
            "ArrowLeft"
        ) {

            currentImageIndex =
                (
                    currentImageIndex -
                    1 +
                    images.length
                ) %
                images.length;


            updateLightbox();

        }


        if (
            event.key ===
            "ArrowRight"
        ) {

            currentImageIndex =
                (
                    currentImageIndex +
                    1
                ) %
                images.length;


            updateLightbox();

        }

    }
);


/* =========================================================
   TOUCH SWIPE LIGHTBOX
   ========================================================= */

let touchStartX =
    0;


if (lightbox) {

    lightbox.addEventListener(
        "touchstart",
        event => {

            touchStartX =
                event.changedTouches[0]
                    .screenX;

        },
        {
            passive: true
        }
    );


    lightbox.addEventListener(
        "touchend",
        event => {

            const touchEndX =
                event.changedTouches[0]
                    .screenX;


            const distance =
                touchEndX -
                touchStartX;


            if (
                Math.abs(distance) <
                50
            ) {
                return;
            }


            if (distance > 0) {

                currentImageIndex =
                    (
                        currentImageIndex -
                        1 +
                        images.length
                    ) %
                    images.length;

            } else {

                currentImageIndex =
                    (
                        currentImageIndex +
                        1
                    ) %
                    images.length;

            }


            updateLightbox();

        },
        {
            passive: true
        }
    );

}


/* =========================================================
   SECRET MODAL
   ========================================================= */

const secretButton =
    document.getElementById(
        "secretButton"
    );


const secretModal =
    document.getElementById(
        "secretModal"
    );


const closeSecret =
    document.getElementById(
        "closeSecret"
    );


if (secretButton) {

    secretButton.addEventListener(
        "click",
        () => {

            if (secretModal) {

                secretModal.classList.add(
                    "show"
                );

            }


            body.classList.add(
                "locked"
            );


            launchFireworks();


            setTimeout(
                launchFireworks,
                800
            );


            setTimeout(
                launchFireworks,
                1600
            );


            createHeartBurst();

        }
    );

}


/* =========================================================
   CLOSE SECRET MODAL
   ========================================================= */

function closeSecretModal() {

    if (secretModal) {

        secretModal.classList.remove(
            "show"
        );

    }


    body.classList.remove(
        "locked"
    );

}


if (closeSecret) {

    closeSecret.addEventListener(
        "click",
        closeSecretModal
    );

}


if (secretModal) {

    secretModal.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                secretModal
            ) {

                closeSecretModal();

            }

        }
    );

}


/* =========================================================
   FIREWORK CANVAS
   ========================================================= */

const canvas =
    document.getElementById(
        "fireworksCanvas"
    );


const ctx =
    canvas
        ? canvas.getContext("2d")
        : null;


let fireworks = [];


/* =========================================================
   RESIZE CANVAS
   ========================================================= */

function resizeCanvas() {

    if (!canvas || !ctx) {
        return;
    }


    const ratio =
        Math.min(
            window.devicePixelRatio || 1,
            2
        );


    canvas.width =
        window.innerWidth *
        ratio;


    canvas.height =
        window.innerHeight *
        ratio;


    canvas.style.width =
        window.innerWidth +
        "px";


    canvas.style.height =
        window.innerHeight +
        "px";


    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

}


resizeCanvas();


window.addEventListener(
    "resize",
    resizeCanvas
);


/* =========================================================
   FIREWORK CLASS
   ========================================================= */

class Firework {

    constructor(
        x,
        y,
        color
    ) {

        this.x = x;

        this.y = y;

        this.color = color;

        this.particles = [];


        for (
            let i = 0;
            i < 75;
            i++
        ) {

            const angle =
                Math.random() *
                Math.PI *
                2;


            const speed =
                Math.random() *
                6 +
                2;


            this.particles.push({

                x: x,

                y: y,

                vx:
                    Math.cos(angle) *
                    speed,

                vy:
                    Math.sin(angle) *
                    speed,

                life:
                    100 +
                    Math.random() *
                    25,

                size:
                    1 +
                    Math.random() *
                    2

            });

        }

    }


    update() {

        this.particles.forEach(
            particle => {

                particle.x +=
                    particle.vx;


                particle.y +=
                    particle.vy;


                particle.vy +=
                    0.045;


                particle.vx *=
                    0.98;


                particle.vy *=
                    0.98;


                particle.life -=
                    1.2;

            }
        );

    }


    draw() {

        if (!ctx) {
            return;
        }


        this.particles.forEach(
            particle => {

                if (
                    particle.life <= 0
                ) {
                    return;
                }


                ctx.globalAlpha =
                    Math.max(
                        particle.life /
                        120,
                        0
                    );


                ctx.beginPath();


                ctx.arc(
                    particle.x,
                    particle.y,
                    particle.size,
                    0,
                    Math.PI * 2
                );


                ctx.fillStyle =
                    this.color;


                ctx.fill();

            }
        );


        ctx.globalAlpha =
            1;

    }


    finished() {

        return this.particles.every(
            particle =>
                particle.life <= 0
        );

    }

}


/* =========================================================
   FIREWORK ANIMATION
   ========================================================= */

function animateFireworks() {

    if (!ctx) {
        return;
    }


    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    fireworks.forEach(
        firework => {

            firework.update();

            firework.draw();

        }
    );


    fireworks =
        fireworks.filter(
            firework =>
                !firework.finished()
        );


    requestAnimationFrame(
        animateFireworks
    );

}


animateFireworks();


/* =========================================================
   LAUNCH SINGLE FIREWORK
   ========================================================= */

function launchFirework(

    x =
        Math.random() *
        window.innerWidth,

    y =
        Math.random() *
        window.innerHeight *
        0.55

) {

    if (!ctx) {
        return;
    }


    const colors = [

        "#ff4f91",
        "#ff9bc2",
        "#ffd166",
        "#ffffff",
        "#c77dff"

    ];


    fireworks.push(

        new Firework(

            x,

            y,

            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ]

        )

    );

}


/* =========================================================
   MULTIPLE FIREWORKS
   ========================================================= */

function launchFireworks() {

    let count =
        0;


    const interval =
        setInterval(
            () => {

                launchFirework();


                count++;


                if (
                    count >= 10
                ) {

                    clearInterval(
                        interval
                    );

                }

            },
            220
        );

}


/* =========================================================
   CLICK FIREWORK
   ========================================================= */

document.addEventListener(
    "click",
    event => {

        if (

            event.target.closest(
                ".section-nav"
            )

            ||

            event.target.closest(
                ".music-button"
            )

            ||

            event.target.closest(
                ".secret-button"
            )

            ||

            event.target.closest(
                ".start-button"
            )

            ||

            event.target.closest(
                ".lightbox-arrow"
            )

            ||

            event.target.closest(
                ".lightbox-close"
            )

        ) {

            return;

        }


        if (
            Math.random() <
            0.12
        ) {

            launchFirework(
                event.clientX,
                event.clientY
            );

        }

    }
);


/* =========================================================
   REVEAL ANIMATION
   ========================================================= */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(
                entry => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   TOAST
   ========================================================= */

let toastTimer;


function showToast(message) {

    if (!toast) {
        return;
    }


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2800
        );

}


/* =========================================================
   ESC CLOSE MODALS
   ========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (
            event.key !==
            "Escape"
        ) {
            return;
        }


        if (
            secretModal &&
            secretModal.classList.contains(
                "show"
            )
        ) {

            closeSecretModal();

        }


        if (
            lightbox &&
            lightbox.classList.contains(
                "show"
            )
        ) {

            closeImageLightbox();

        }

    }
);


/* =========================================================
   CONSOLE
   ========================================================= */

console.log(
    "❤️ Happy Birthday Bảo Ngọc ❤️"
);

console.log(
    "🎵 SoundCloud Music System Loaded."
);

console.log(
    "Website created with love."
);