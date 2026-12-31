
document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // FECHA DE APERTURA
    // 1 DE ENERO DE 2027 A LAS 00:00
    // ==========================================

    // Para probar: 60 segundos desde que se abre la página.
    // Para la fecha definitiva, sustituir por:
    // new Date("2027-01-01T00:00:00+01:00")

    const openingDate = new Date("2027-01-01T00:00:00+01:00");

    const lockedScreen = document.getElementById("locked");
    const present = document.getElementById("present");
    const giftBox = document.getElementById("giftBox");
    const giftMessage = document.getElementById("giftMessage");

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    // ==========================================
    // MÚSICA: SOLO CUANDO SE ABRA EL REGALO
    // ==========================================

    const backgroundMusic = document.getElementById("backgroundMusic");

    let giftOpened = false;
    let musicStarted = false;

    async function startMusic() {

        if (!backgroundMusic || musicStarted || !giftOpened) {
            return;
        }

        try {
            backgroundMusic.volume = 0.65;
            await backgroundMusic.play();

            musicStarted = true;

            document.removeEventListener("pointerdown", retryMusicAfterOpening);
            document.removeEventListener("keydown", retryMusicAfterOpening);

        } catch (error) {
            console.log("El navegador ha bloqueado la reproducción automática. Se reintentará después de un toque.");
        }
    }

    function retryMusicAfterOpening() {

        if (giftOpened && !musicStarted) {
            startMusic();
        }
    }

    document.addEventListener("pointerdown", retryMusicAfterOpening);
    document.addEventListener("keydown", retryMusicAfterOpening);

    // ==========================================
    // APERTURA DEL REGALO
    // ==========================================

    function openPresent() {

        if (giftOpened) return;

        giftOpened = true;

        if (giftBox) {
            giftBox.classList.add("unlocked");
        }

        if (giftMessage) {
            giftMessage.textContent = "¡Feliz 2027! ❤️";
        }

        setTimeout(() => {

            if (lockedScreen) {
                lockedScreen.classList.add("hidden");
            }

            if (present) {
                present.classList.remove("hidden");
            }

            // La música comienza únicamente ahora.
            startMusic();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            createConfetti();

        }, 1500);
    }

    // ==========================================
    // CUENTA ATRÁS
    // ==========================================

    function updateCountdown() {

        const now = new Date();
        const difference = openingDate.getTime() - now.getTime();

        if (difference <= 0) {

            if (daysElement) daysElement.textContent = "00";
            if (hoursElement) hoursElement.textContent = "00";
            if (minutesElement) minutesElement.textContent = "00";
            if (secondsElement) secondsElement.textContent = "00";

            openPresent();
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((difference / (1000 * 60)) % 60);
        const seconds = Math.floor((difference / 1000) % 60);

        if (daysElement) daysElement.textContent = String(days).padStart(2, "0");
        if (hoursElement) hoursElement.textContent = String(hours).padStart(2, "0");
        if (minutesElement) minutesElement.textContent = String(minutes).padStart(2, "0");
        if (secondsElement) secondsElement.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();

    const countdownInterval = setInterval(() => {

        updateCountdown();

        if (giftOpened) {
            clearInterval(countdownInterval);
        }

    }, 1000);

    // ==========================================
    // EFECTO DE CONFETI
    // ==========================================

    function createConfetti() {

        const colors = [
            "#d8b477",
            "#f0d7a5",
            "#a64b69",
            "#ffffff",
            "#8c3154"
        ];

        for (let i = 0; i < 90; i++) {

            const confetti = document.createElement("div");

            confetti.style.position = "fixed";
            confetti.style.left = Math.random() * 100 + "vw";
            confetti.style.top = "-15px";
            confetti.style.width = (Math.random() * 7 + 5) + "px";
            confetti.style.height = (Math.random() * 10 + 6) + "px";

            confetti.style.backgroundColor =
                colors[Math.floor(Math.random() * colors.length)];

            confetti.style.opacity = "0.9";
            confetti.style.borderRadius = "2px";
            confetti.style.zIndex = "2000";
            confetti.style.pointerEvents = "none";

            document.body.appendChild(confetti);

            const duration = Math.random() * 3000 + 2500;
            const horizontalMovement = (Math.random() - 0.5) * 250;

            const animation = confetti.animate(
                [
                    {
                        transform: "translate3d(0, 0, 0) rotate(0deg)",
                        opacity: 1
                    },
                    {
                        transform: `translate3d(${horizontalMovement}px, 110vh, 0) rotate(${Math.random() * 900}deg)`,
                        opacity: 0
                    }
                ],
                {
                    duration: duration,
                    easing: "ease-out"
                }
            );

            animation.onfinish = () => confetti.remove();
        }
    }

    // ==========================================
    // CARRUSEL DE PLANES FUTUROS
    // ==========================================

    const futureTrack = document.getElementById("futureTrack");
    const futureCards = document.querySelectorAll(".future-card");

    const prevSlide = document.getElementById("prevSlide");
    const nextSlide = document.getElementById("nextSlide");
    const carouselDots = document.getElementById("carouselDots");

    let currentSlide = 0;

    function updateCarousel() {

        if (!futureTrack || futureCards.length === 0) return;

        futureTrack.style.transform =
            `translateX(-${currentSlide * 100}%)`;

        if (carouselDots) {

            const dots = carouselDots.querySelectorAll(".carousel-dot");

            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === currentSlide);
            });
        }
    }

    if (carouselDots) {

        futureCards.forEach((card, index) => {

            const dot = document.createElement("button");

            dot.className = "carousel-dot";
            dot.setAttribute("aria-label", `Ir al plan ${index + 1}`);

            dot.addEventListener("click", () => {
                currentSlide = index;
                updateCarousel();
            });

            carouselDots.appendChild(dot);
        });
    }

    if (nextSlide) {

        nextSlide.addEventListener("click", () => {

            currentSlide++;

            if (currentSlide >= futureCards.length) {
                currentSlide = 0;
            }

            updateCarousel();
        });
    }

    if (prevSlide) {

        prevSlide.addEventListener("click", () => {

            currentSlide--;

            if (currentSlide < 0) {
                currentSlide = futureCards.length - 1;
            }

            updateCarousel();
        });
    }

    updateCarousel();

    // ==========================================
    // GALERÍA Y LIGHTBOX
    // ==========================================

    const galleryImages = document.querySelectorAll(".memory-card img");

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightboxImage");

    const closeLightbox = document.getElementById("closeLightbox");
    const lightboxPrev = document.getElementById("lightboxPrev");
    const lightboxNext = document.getElementById("lightboxNext");

    let currentImageIndex = 0;

    const imageSources = Array.from(galleryImages).map(image => image.src);

    function showImage(index) {

        if (imageSources.length === 0 || !lightboxImage) return;

        currentImageIndex =
            (index + imageSources.length) % imageSources.length;

        lightboxImage.src = imageSources[currentImageIndex];

        if (lightbox) {
            lightbox.classList.add("active");
        }

        document.body.style.overflow = "hidden";
    }

    function hideLightbox() {

        if (lightbox) {
            lightbox.classList.remove("active");
        }

        document.body.style.overflow = "";
    }

    galleryImages.forEach((image, index) => {

        image.addEventListener("click", () => {
            showImage(index);
        });
    });

    if (closeLightbox) {
        closeLightbox.addEventListener("click", hideLightbox);
    }

    if (lightbox) {

        lightbox.addEventListener("click", (event) => {

            if (event.target === lightbox) {
                hideLightbox();
            }
        });
    }

    if (lightboxPrev) {

        lightboxPrev.addEventListener("click", () => {
            showImage(currentImageIndex - 1);
        });
    }

    if (lightboxNext) {

        lightboxNext.addEventListener("click", () => {
            showImage(currentImageIndex + 1);
        });
    }

    document.addEventListener("keydown", (event) => {

        if (!lightbox || !lightbox.classList.contains("active")) return;

        if (event.key === "Escape") hideLightbox();
        if (event.key === "ArrowRight") showImage(currentImageIndex + 1);
        if (event.key === "ArrowLeft") showImage(currentImageIndex - 1);
    });

    // ==========================================
    // CONTROL DE IMÁGENES QUE FALTAN
    // ==========================================

    document.querySelectorAll(".memory-card img, .future-card img")
        .forEach(image => {

            image.addEventListener("error", () => {
                image.style.opacity = "0";
                image.parentElement.classList.add("image-missing");
            });
        });

});
