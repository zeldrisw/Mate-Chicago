document.querySelectorAll(".content-carousel").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const dots = [...carousel.querySelectorAll(".carousel-dot")];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeSlide = 0;
    let autoplay;

    function showSlide(index) {
        activeSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, position) => {
            const isActive = position === activeSlide;
            slide.classList.toggle("is-active", isActive);
            slide.setAttribute("aria-hidden", String(!isActive));
        });

        dots.forEach((dot, position) => {
            const isActive = position === activeSlide;
            dot.classList.toggle("is-active", isActive);
            dot.setAttribute("aria-pressed", String(isActive));
        });
    }

    function startAutoplay() {
        window.clearInterval(autoplay);
        if (!reducedMotion.matches && !document.hidden && !carousel.matches(":hover")) {
            autoplay = window.setInterval(() => showSlide(activeSlide + 1), 6000);
        }
    }

    carousel.querySelector(".carousel-arrow--prev").addEventListener("click", () => {
        showSlide(activeSlide - 1);
        startAutoplay();
    });

    carousel.querySelector(".carousel-arrow--next").addEventListener("click", () => {
        showSlide(activeSlide + 1);
        startAutoplay();
    });

    dots.forEach((dot) => dot.addEventListener("click", () => {
        showSlide(Number(dot.dataset.slide));
        startAutoplay();
    }));

    carousel.addEventListener("mouseenter", () => window.clearInterval(autoplay));
    carousel.addEventListener("mouseleave", startAutoplay);
    document.addEventListener("visibilitychange", startAutoplay);
    reducedMotion.addEventListener("change", startAutoplay);
    startAutoplay();
});
