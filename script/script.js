const slides = document.querySelectorAll(".slide");
const next = document.getElementById("next");
const prev = document.getElementById("prev");

let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

next.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
});

prev.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
});

/* auto play */
setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 5000);

/* ================= SERVICES SLIDER (Centered & Infinite) ================= */

const sliderContainer = document.querySelector('.services-slider');
const serviceWrapper = document.querySelector('.services-wrapper');
const originalBoxes = document.querySelectorAll('.service-box');
const dots = document.querySelectorAll('.services-dots .dot');

function getVisibleCount() {
    if (window.innerWidth <= 770) return 1;
    if (window.innerWidth <= 992) return 2;
    return 3;
}
let cloneCount = 3;
const firstClones = [];
const lastClones = [];

for (let i = 0; i < cloneCount; i++) {
    firstClones.push(originalBoxes[i].cloneNode(true));
    lastClones.unshift(originalBoxes[originalBoxes.length - 1 - i].cloneNode(true));
}

firstClones.forEach(clone => {
    clone.classList.add('clone');
    serviceWrapper.appendChild(clone);
});
lastClones.forEach(clone => {
    clone.classList.add('clone');
    serviceWrapper.insertBefore(clone, serviceWrapper.firstChild);
});

const allBoxes = document.querySelectorAll('.service-box');

let currentIndex = cloneCount;
let isTransitioning = false;

function updateCarousel(useTransition = true) {

    serviceWrapper.style.transition =
        useTransition ? 'transform 0.5s ease-in-out' : 'none';

    const gap = parseFloat(getComputedStyle(serviceWrapper).gap) || 0;
    const cardWidth = allBoxes[0].offsetWidth;
    const visibleCount = getVisibleCount();

    // 🔥 CENTER OFFSET
    const centerOffset = Math.floor(visibleCount / 2);

    const translateValue = -(cardWidth + gap) * (currentIndex - centerOffset);

    serviceWrapper.style.transform = `translateX(${translateValue}px)`;

    // Active state
    allBoxes.forEach(box => box.classList.remove('active'));
    if (allBoxes[currentIndex]) {
        allBoxes[currentIndex].classList.add('active');
    }

    // Dot logic (unchanged logic but adjusted safely)
    let dotIndex = currentIndex - cloneCount;

    if (dotIndex < 0) dotIndex = originalBoxes.length + dotIndex;
    if (dotIndex >= originalBoxes.length)
        dotIndex = dotIndex - originalBoxes.length;

    dots.forEach(d => d.classList.remove('active'));
    if (dots[dotIndex]) dots[dotIndex].classList.add('active');
}


serviceWrapper.addEventListener('transitionend', () => {
    isTransitioning = false;

    if (currentIndex >= allBoxes.length - cloneCount) {
        currentIndex = cloneCount + (currentIndex - (allBoxes.length - cloneCount));
        updateCarousel(false);
    }

    if (currentIndex < cloneCount) {
        currentIndex = originalBoxes.length + currentIndex;
        updateCarousel(false);
    }
});

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        if (isTransitioning) return;
        currentIndex = index + cloneCount;
        updateCarousel(true);
    });
});

allBoxes.forEach((box, index) => {
    box.addEventListener('click', () => {
        if (isTransitioning) return;
        currentIndex = index;
        updateCarousel(true);
    });
});

window.addEventListener('resize', () => {
    visibleCount = getVisibleCount();
    updateCarousel(false);
});

updateCarousel(false);

const businessImage = document.querySelector('.img-front');
const businessSection = document.querySelector('.business-section');

let targetX = 0; // Where we want to move
let currentX = 0; // Actual position used for transform

window.addEventListener('scroll', () => {
    if (!businessImage || !businessSection) return;

    const sectionRect = businessSection.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Only animate when section is visible
    if (sectionRect.top < windowHeight && sectionRect.bottom > 0) {
        // Map scroll to a target X position
        // We'll move based on how far the section has entered the viewport
        const progress = 1 - (sectionRect.top / windowHeight); // 0 -> 1
        const maxOffset = 40; // max movement in px
        targetX = maxOffset * progress;
    }
});

// Smoothly animate the image towards targetX
function animate() {
    currentX += (targetX - currentX) * 0.05; // 0.05 = speed factor (smaller = slower)
    businessImage.style.transform = `translate(${currentX}px, -50%)`;
    requestAnimationFrame(animate);
}

animate();

// Counter animation
/* ================= STATS COUNTER (SYNCED +) ================= */

const counters = document.querySelectorAll(".number");
const statsSection = document.querySelector(".stats-section");

if (counters.length && statsSection) {

    let hasStarted = false;
    const duration = 3000; // all counters finish in 2s

    function startCounters() {
        if (hasStarted) return;
        hasStarted = true;

        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);

            counters.forEach(counter => {
                const target = +counter.dataset.target;
                const value = Math.floor(target * progress);
                counter.textContent = value + "+";
            });

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counters.forEach(counter => {
                    counter.textContent = counter.dataset.target + "+";
                });
            }
        }

        requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            startCounters();
            observer.disconnect(); // run once
        }
    }, { threshold: 0.4 });

    observer.observe(statsSection);
}

/* ================= ABOUT EXPERIENCE COUNTER ================= */

const aboutCounter = document.querySelector(".about-counter");
const aboutSection = document.querySelector(".about-section");

if (aboutCounter && aboutSection) {

    let started = false;
    const duration = 2000; // 2 seconds

    function startAboutCounter() {
        if (started) return;
        started = true;

        const target = +aboutCounter.dataset.target;
        const startTime = performance.now();

        function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const value = Math.floor(target * progress);

            aboutCounter.textContent = value + "+";

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                aboutCounter.textContent = target + "+";
            }
        }

        requestAnimationFrame(update);
    }

    const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) {
            startAboutCounter();
            observer.disconnect();
        }
    }, { threshold: 0.4 });

    observer.observe(aboutSection);
}


/* ================= PROJECTS CAROUSEL (SERVICE-IDENTICAL DOTS) ================= */

(() => {

    const track = document.querySelector('.projects-carousel .carousel-track');
    const dots = document.querySelectorAll('.projects-dots .dot');

    function getSlidesToShow() {
        return window.innerWidth <= 1200 ? 1 : 2;
    }

    /* ---------- CLONES ---------- */
    const slides = Array.from(track.children);
    const firstClone = slides[0].cloneNode(true);
    const lastClone = slides[slides.length - 1].cloneNode(true);

    track.appendChild(firstClone);
    track.insertBefore(lastClone, slides[0]);

    const allSlides = Array.from(track.children);

    /* ---------- STATE (EXACTLY LIKE SERVICES) ---------- */
    let projectIndex = 0; // 🔥 ONLY source of truth
    let trackIndex = 1;

    /* ---------- DOT UPDATE (ONLY PLACE) ---------- */
    function updateDots() {
        dots.forEach(d => d.classList.remove('active'));
        dots[projectIndex].classList.add('active');
    }

    /* ---------- MOVE SLIDER ---------- */
    function updateCarousel(animate = true) {
        const slideWidth = 100 / getSlidesToShow();
        track.style.transform = `translateX(-${trackIndex * slideWidth}%)`;
        trackIndex = projectIndex + 1;
        track.style.transform = `translateX(-${trackIndex * slideWidth}%)`;
        updateDots(); // 👈 SAME AS SERVICES
    }

    /* ---------- CLONE RESET (NO DOT TOUCHING) ---------- */
    track.addEventListener('transitionend', () => {

        if (allSlides[trackIndex] === firstClone) {
            trackIndex = 1;
            track.style.transition = 'none';
            track.style.transform = `translateX(-${trackIndex * slideWidth}%)`;
        }

        if (allSlides[trackIndex] === lastClone) {
            trackIndex = allSlides.length - 2;
            track.style.transition = 'none';
            track.style.transform = `translateX(-${trackIndex * slideWidth}%)`;
        }
    });

    /* ---------- DOT CLICK (IDENTICAL TO SERVICES) ---------- */
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            projectIndex = i; // 👈 stays until next click
            updateCarousel(true);
        });
    });

    window.addEventListener("resize", () => {
        updateCarousel(false);
    });

    /* ---------- INIT ---------- */
    updateCarousel(false); // dot 1 blue on refresh

})();

/* ================= TEAM CAROUSEL (PIXEL PERFECT + TRUE INFINITE) ================= */

(() => {

    const track = document.querySelector('.team-track');
    const dots = document.querySelectorAll('.team-dots .dot');
    let originalCards = Array.from(document.querySelectorAll('.team-card'));

    let visibleCards = getVisibleCards();
    let index = 0;
    let isTransitioning = false;
    let autoPlay;

    function getVisibleCards() {
        if (window.innerWidth <= 500) return 1;
        if (window.innerWidth <= 700) return 2;
        if (window.innerWidth <= 1200) return 3;
        return 4;
    }

    function setupClones() {

        // Remove old clones
        track.querySelectorAll('.clone').forEach(el => el.remove());

        originalCards = Array.from(track.querySelectorAll('.team-card:not(.clone)'));

        const before = originalCards.slice(-visibleCards).map(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone');
            return clone;
        });

        const after = originalCards.slice(0, visibleCards).map(card => {
            const clone = card.cloneNode(true);
            clone.classList.add('clone');
            return clone;
        });

        before.forEach(clone => track.insertBefore(clone, track.firstChild));
        after.forEach(clone => track.appendChild(clone));

        index = visibleCards;
        move(false);
    }

    function move(animate = true) {

        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const cardWidth = track.children[0].offsetWidth;

        track.style.transition = animate ? 'transform 0.6s ease' : 'none';
        track.style.transform =
            `translateX(-${index * (cardWidth + gap)}px)`;

        updateDots();
    }

    function updateDots() {

        let logicalIndex = (index - visibleCards) % originalCards.length;
        if (logicalIndex < 0)
            logicalIndex = originalCards.length + logicalIndex;

        dots.forEach(d => d.classList.remove('active'));
        dots[logicalIndex].classList.add('active');
    }

    function startAutoPlay() {
        autoPlay = setInterval(() => {
            if (isTransitioning) return;
            isTransitioning = true;
            index++;
            move(true);
        }, 4000);
    }

    track.addEventListener('transitionend', () => {

        isTransitioning = false;

        if (index >= originalCards.length + visibleCards) {
            index = visibleCards;
            move(false);
        }

        if (index < visibleCards) {
            index = originalCards.length + visibleCards - 1;
            move(false);
        }
    });

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            if (isTransitioning) return;
            index = i + visibleCards;
            move(true);
        });
    });

    window.addEventListener('resize', () => {
        visibleCards = getVisibleCards();
        setupClones();
    });

    setupClones();
    startAutoPlay();

})();

(() => {
    const track = document.querySelector('.review-track');
    const cards = document.querySelectorAll('.review-card');
    const prevBtn = document.querySelector('.review-arrow.prev');
    const nextBtn = document.querySelector('.review-arrow.next');
    const currentText = document.getElementById('current');

    let index = 0;
    const total = cards.length;

    function updateSlide() {
        track.style.transform = `translateX(-${index * 100}%)`;
        currentText.textContent = String(index + 1).padStart(2, '0');
    }

    nextBtn.addEventListener('click', () => {
        index = (index + 1) % total;
        updateSlide();
    });

    prevBtn.addEventListener('click', () => {
        index = (index - 1 + total) % total;
        updateSlide();
    });

    updateSlide();
})();

(() => {

    const carousel = document.querySelector('.blog-image-carousel');
    const track = carousel.querySelector('.carousel-track');
    const dots = carousel.querySelectorAll('.carousel-dots .dot');

    let visible = getVisible();
    let originalSlides = Array.from(track.children);
    const originalCount = originalSlides.length;

    let index = 0;
    let isTransitioning = false;

    /* ---------- HOW MANY VISIBLE ---------- */
    function getVisible() {
        if (window.innerWidth <= 600) return 1; // 600 ↓
        if (window.innerWidth <= 900) return 2; // 900 → 601
        return 3; // 901 ↑
    }

    /* ---------- CREATE CLONES ---------- */
    function createClones() {

        // remove old clones
        track.querySelectorAll('.clone').forEach(el => el.remove());

        originalSlides = Array.from(track.children).slice(0, originalCount);

        const before = originalSlides.slice(-visible).map(slide => {
            const clone = slide.cloneNode(true);
            clone.classList.add('clone');
            return clone;
        });

        const after = originalSlides.slice(0, visible).map(slide => {
            const clone = slide.cloneNode(true);
            clone.classList.add('clone');
            return clone;
        });

        before.forEach(clone => track.insertBefore(clone, track.firstChild));
        after.forEach(clone => track.appendChild(clone));

        index = visible;
        move(false);
    }

    /* ---------- MOVE ---------- */
    function move(animate = true) {

        const gap = parseFloat(getComputedStyle(track).gap) || 0;
        const slideWidth = track.children[0].offsetWidth;

        track.style.transition = animate ? 'transform 0.6s ease' : 'none';
        track.style.transform =
            `translateX(-${index * (slideWidth + gap)}px)`;

        updateDots();
    }

    /* ---------- UPDATE DOTS ---------- */
    function updateDots() {

        let logicalIndex = (index - visible) % originalCount;

        if (logicalIndex < 0) {
            logicalIndex = originalCount + logicalIndex;
        }

        dots.forEach(d => d.classList.remove('active'));
        dots[logicalIndex].classList.add('active');
    }

    /* ---------- DOT CLICK ---------- */
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            if (isTransitioning) return;

            isTransitioning = true;
            index = i + visible;
            move(true);
        });
    });

    /* ---------- INFINITE RESET ---------- */
    track.addEventListener('transitionend', () => {

        isTransitioning = false;

        if (index >= originalCount + visible) {
            index = visible;
            move(false);
        }

        if (index < visible) {
            index = originalCount + visible - 1;
            move(false);
        }
    });

    /* ---------- RESIZE ---------- */
    window.addEventListener('resize', () => {
        visible = getVisible();
        createClones();
    });

    /* ---------- INIT ---------- */
    createClones();

})();


/* ================= SEARCH OVERLAY ================= */

const openSearchBtn = document.getElementById("openSearch");
const closeSearchBtn = document.getElementById("closeSearch");
const searchOverlay = document.getElementById("searchOverlay");

openSearchBtn.addEventListener("click", () => {
    searchOverlay.classList.add("active");
    document.body.classList.add("search-open");
});

closeSearchBtn.addEventListener("click", () => {
    searchOverlay.classList.remove("active");
    document.body.classList.remove("search-open");
});

/* Close on ESC key (theme-like behavior) */
const openMenu = document.getElementById("openMenu");
const closeMenu = document.getElementById("closeMenu");
const sideMenu = document.getElementById("sideMenu");
const menuOverlay = document.getElementById("menuOverlay");

openMenu.addEventListener("click", () => {
    sideMenu.classList.add("active");
    menuOverlay.classList.add("active");
});

closeMenu.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
});

menuOverlay.addEventListener("click", () => {
    sideMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
});

/* ================= CLEAN FIXED HEADER ================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    // Show button after 400px scroll
    if (window.scrollY > 400) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});