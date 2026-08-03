// ======================================================
// REDLINE PORTFOLIO V3 — bugfixed + theme pass
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================
                LOADER (F1 START LIGHTS)
    ==========================================*/

    const loader = document.getElementById("loader");
    const lights = document.querySelectorAll(".loader-lights span");
    const loaderStatus = document.querySelector(".loader-content p");

    lights.forEach((light, i) => {
        setTimeout(() => {
            light.classList.add("lit");
        }, i * 180);
    });

    // Real F1 start sequence: all 5 lights come on, then OUT together = go
    const allLitDelay = lights.length * 180 + 400;

    setTimeout(() => {
        lights.forEach(light => light.classList.remove("lit"));
        lights.forEach(light => light.classList.add("out"));
        if (loaderStatus) loaderStatus.textContent = "LIGHTS OUT \u2014 GO!";
    }, allLitDelay);

    window.addEventListener("load", () => {
        setTimeout(() => {
            if (!loader) return;
            loader.style.opacity = "0";
            loader.style.transition = ".6s ease";
            setTimeout(() => loader.remove(), 600);
        }, allLitDelay + 500);
    });

    /*==========================================
        CUSTOM CURSOR (smooth, GPU-cheap)
    ==========================================*/

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (dot && ring && window.matchMedia("(hover: hover)").matches) {

        // quickTo reuses one tween per axis instead of spawning a new
        // WAAPI animation on every mousemove (the old code did this,
        // which stacked up animations and caused the ring to jitter/lag)
        const useGsap = typeof gsap !== "undefined";

        const dotX = useGsap ? gsap.quickTo(dot, "left", { duration: 0.05, ease: "power1.out" }) : null;
        const dotY = useGsap ? gsap.quickTo(dot, "top", { duration: 0.05, ease: "power1.out" }) : null;
        const ringX = useGsap ? gsap.quickTo(ring, "left", { duration: 0.35, ease: "power3.out" }) : null;
        const ringY = useGsap ? gsap.quickTo(ring, "top", { duration: 0.35, ease: "power3.out" }) : null;

        document.addEventListener("mousemove", e => {
            if (useGsap) {
                dotX(e.clientX);
                dotY(e.clientY);
                ringX(e.clientX);
                ringY(e.clientY);
            } else {
                dot.style.left = e.clientX + "px";
                dot.style.top = e.clientY + "px";
                ring.style.left = e.clientX + "px";
                ring.style.top = e.clientY + "px";
            }
        });

        document.addEventListener("mousedown", () => ring.classList.add("pressed"));
        document.addEventListener("mouseup", () => ring.classList.remove("pressed"));

        document.querySelectorAll("a,button,.project-card,.skill-card,.about-card,.contact-card")
            .forEach(el => {
                el.addEventListener("mouseenter", () => ring.classList.add("grow"));
                el.addEventListener("mouseleave", () => ring.classList.remove("grow"));
            });

    } else if (dot && ring) {
        dot.style.display = "none";
        ring.style.display = "none";
    }

    /*==========================================
                TYPING
    ==========================================*/

    if (typeof Typed !== "undefined") {
        new Typed("#typing", {
            strings: [
                "Software Engineer",
                "Backend Developer",
                "AI Enthusiast",
                "Python Developer"
            ],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1500,
            loop: true
        });
    }

    /*==========================================
                MOBILE MENU
    ==========================================*/

    const menu = document.querySelector(".menu-btn");
    const nav = document.querySelector(".nav-links");

    if (menu && nav) {
        const icon = menu.querySelector("i");

        menu.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("show");
            menu.classList.toggle("open", isOpen);
            if (icon) {
                icon.classList.toggle("fa-bars", !isOpen);
                icon.classList.toggle("fa-xmark", isOpen);
            }
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("show");
                menu.classList.remove("open");
                if (icon) {
                    icon.classList.add("fa-bars");
                    icon.classList.remove("fa-xmark");
                }
            });
        });
    }

    /*==========================================
                HEADER SCROLL
    ==========================================*/

    const header = document.querySelector("header");

    const onHeaderScroll = () => {
        if (!header) return;
        header.classList.toggle("scrolled", window.scrollY > 50);
    };
    onHeaderScroll();
    window.addEventListener("scroll", onHeaderScroll, { passive: true });

    /*==========================================
        LENIS + GSAP SCROLLTRIGGER (synced)
    ==========================================*/

    let lenisInstance = null;

    if (typeof Lenis !== "undefined") {

        lenisInstance = new Lenis({
            duration: 1.1,
            smoothWheel: true
        });

        if (typeof gsap !== "undefined") {

            // Bug fix: the old code ran its own requestAnimationFrame loop
            // for Lenis AND let ScrollTrigger listen to native scroll
            // separately — the two could drift out of sync, so
            // scroll-triggered animations fired late or not at all.
            // Driving Lenis off GSAP's own ticker and telling ScrollTrigger
            // to update on every Lenis tick keeps everything in lockstep.
            lenisInstance.on("scroll", ScrollTrigger.update);

            gsap.ticker.add((time) => {
                lenisInstance.raf(time * 1000);
            });

            gsap.ticker.lagSmoothing(0);

        } else {

            function raf(time) {
                lenisInstance.raf(time);
                requestAnimationFrame(raf);
            }
            requestAnimationFrame(raf);
        }
    }

    /*==========================================
        BUG FIX: ANCHOR LINKS vs LENIS DESYNC

        Root cause of "sections scroll fine but their
        content never fades in / stays invisible":
        nav links use href="#section", and the CSS rule
        `html { scroll-behavior: smooth }` let the BROWSER
        jump there natively — completely bypassing Lenis.
        Lenis never finds out the scroll position changed,
        so its internal position and the real page position
        drift apart. ScrollTrigger trusts Lenis's reported
        position, so every trigger below that point gets
        evaluated against a stale number and never fires,
        leaving elements stuck at their hidden gsap.from()
        starting state (opacity: 0) forever.

        Fix: intercept every in-page hash link and hand the
        scroll off to Lenis directly, so Lenis (and therefore
        ScrollTrigger) always has the correct position.
    ==========================================*/

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", (e) => {
            const id = link.getAttribute("href");
            if (!id || id === "#") return;
            const target = document.querySelector(id);
            if (!target) return;

            e.preventDefault();

            if (lenisInstance) {
                lenisInstance.scrollTo(target, { offset: -80 });
            } else {
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

});

// ======================================================
// GSAP ANIMATIONS
// ======================================================

if (typeof gsap !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    // Bug fix: ScrollTrigger calculates each trigger's start/end position
    // based on layout at the moment it's created. If the custom fonts
    // (Orbitron/Poppins) swap in after that and change text height, every
    // trigger below the shift point drifts and can stop firing correctly.
    // Refreshing once fonts are ready (and again on full load) keeps the
    // measurements accurate.
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }
    window.addEventListener("load", () => ScrollTrigger.refresh());

    /*==========================================
                HERO INTRO
    ==========================================*/

    const tl = gsap.timeline({ delay: 0.2 });

    tl.from(".hero-tag", { y: 40, opacity: 0, duration: .6 })
      .from(".hero h1", { y: 80, opacity: 0, duration: .9 }, "-=.2")
      .from(".hero h2", { y: 30, opacity: 0, duration: .5 }, "-=.4")
      .from(".hero p", { y: 40, opacity: 0, duration: .6 }, "-=.3")
      .from(".hero-buttons", { y: 30, opacity: 0, duration: .5 }, "-=.3")
      .from(".hero-social", { y: 20, opacity: 0, duration: .5 }, "-=.3")
      .from(".hero-right", { x: 120, opacity: 0, duration: 1 }, "-=.7");

    /*==========================================
        SECTION REVEAL
        Bug fix: previously this looped over EVERY
        <section>, including #home — which fought with
        the hero intro timeline above and made the hero
        content jump/flash on load. #home now excluded
        since it already has its own dedicated timeline.
    ==========================================*/

    /*==========================================
                ABOUT
    ==========================================*/

    gsap.from(".about-card", {
        y: 70,
        opacity: 0,
        immediateRender: false,
        stagger: .15,
        duration: .8,
        scrollTrigger: { trigger: "#about", start: "top 75%" }
    });

    /*==========================================
                SKILLS
    ==========================================*/

    gsap.from(".skill-card", {
        scale: .8,
        opacity: 0,
        immediateRender: false,
        stagger: .12,
        duration: .7,
        scrollTrigger: { trigger: "#skills", start: "top 75%" }
    });

    /*==========================================
                PROJECTS
    ==========================================*/

    gsap.from(".project-card", {
        y: 80,
        opacity: 0,
        immediateRender: false,
        stagger: .18,
        duration: .8,
        scrollTrigger: { trigger: "#projects", start: "top 75%" }
    });

    /*==========================================
                TIMELINE
    ==========================================*/

    gsap.from(".timeline-item", {
        x: -80,
        opacity: 0,
        immediateRender: false,
        stagger: .2,
        duration: .8,
        scrollTrigger: { trigger: "#journey", start: "top 75%" }
    });

    // Racing line that "drives" up the timeline track as you scroll
    const timelineTrack = document.querySelector(".timeline");
    if (timelineTrack) {
        gsap.fromTo(timelineTrack, { "--progress": 0 }, {
            "--progress": 1,
            ease: "none",
            scrollTrigger: {
                trigger: timelineTrack,
                start: "top 70%",
                end: "bottom 80%",
                scrub: .5
            }
        });
    }

    /*==========================================
                TERMINAL
    ==========================================*/

    gsap.from(".terminal-window", {
        scale: .95,
        opacity: 0,
        immediateRender: false,
        duration: .9,
        scrollTrigger: { trigger: "#terminal", start: "top 80%" }
    });

    /*==========================================
                CONTACT
    ==========================================*/

    gsap.from(".contact-card", {
        y: 70,
        opacity: 0,
        immediateRender: false,
        stagger: .15,
        duration: .8,
        scrollTrigger: { trigger: "#contact", start: "top 80%" }
    });

    /*==========================================
        SECTION NUMBER "ODOMETER" COUNT-UP
    ==========================================*/

    document.querySelectorAll(".section-heading span").forEach(span => {
        const target = parseInt(span.textContent, 10);
        if (Number.isNaN(target)) return;
        const counter = { val: 0 };
        gsap.to(counter, {
            val: target,
            duration: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: span, start: "top 85%" },
            onUpdate: () => {
                span.textContent = String(Math.floor(counter.val)).padStart(2, "0");
            }
        });
    });

}

/*====================================================
            ACTIVE NAVIGATION
====================================================*/

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const top = section.offsetTop - 180;
        if (window.scrollY >= top) current = section.getAttribute("id");
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}, { passive: true });

/*====================================================
            HERO PARALLAX + FLOATING
====================================================*/

const heroCar = document.querySelector(".f1-car");

if (heroCar && typeof gsap !== "undefined") {

    document.addEventListener("mousemove", (e) => {
        const x = (window.innerWidth / 2 - e.clientX) / 45;
        const y = (window.innerHeight / 2 - e.clientY) / 45;
        gsap.to(heroCar, { x: x, y: y, duration: .8, overwrite: true });
    });

    gsap.to(heroCar, {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });
}

/*====================================================
            HERO GLOW
====================================================*/

const circle = document.querySelector(".hero-circle");

if (circle && typeof gsap !== "undefined") {
    gsap.to(circle, {
        scale: 1.15,
        opacity: .9,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });
}

/*====================================================
        PROJECT CARD 3D TILT (smoothed)
====================================================*/

document.querySelectorAll(".project-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((rect.height / 2) - y) / 18;
        const rotateY = (x - (rect.width / 2)) / 18;

        const transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;

        if (typeof gsap !== "undefined") {
            gsap.to(card, { transform, duration: .3, ease: "power2.out", overwrite: true });
        } else {
            card.style.transform = transform;
        }
    });

    card.addEventListener("mouseleave", () => {
        const transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)";
        if (typeof gsap !== "undefined") {
            gsap.to(card, { transform, duration: .4, ease: "power2.out", overwrite: true });
        } else {
            card.style.transform = transform;
        }
    });

});

/*====================================================
            BUTTON RIPPLE
====================================================*/

document.querySelectorAll(".primary-btn,.secondary-btn").forEach(button => {
    button.addEventListener("click", function (e) {
        const ripple = document.createElement("span");
        ripple.className = "ripple";
        const rect = this.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left) + "px";
        ripple.style.top = (e.clientY - rect.top) + "px";
        this.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);
    });
});

/*====================================================
        SCROLL PROGRESS BAR ("LAP" METER)
====================================================*/

const progress = document.createElement("div");
progress.id = "progress-bar";
document.body.appendChild(progress);

window.addEventListener("scroll", () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    const current = window.scrollY;
    const pct = total > 0 ? (current / total) * 100 : 0;
    progress.style.width = pct + "%";
}, { passive: true });

/*====================================================
        TERMINAL CURSOR BLINK (CSS-driven)
        Bug fix: the old version rewrote the entire
        innerHTML of the terminal every 700ms just to
        toggle a trailing block character — wasteful,
        and risky if the markup ever changes. A CSS
        ::after blink (see style.css) handles this now;
        this just strips the static block char baked
        into the original HTML so it isn't duplicated.
====================================================*/

const terminalCode = document.querySelector(".terminal-body code");
if (terminalCode) {
    terminalCode.innerHTML = terminalCode.innerHTML.replace(/\u2588\s*$/, "");
}

/*====================================================
            FOOTER YEAR
====================================================*/

const year = document.querySelector(".copyright");
if (year) {
    year.innerHTML = `&copy; ${new Date().getFullYear()} Akshith Reddy Chada<br>BUILD &bull; CREATE &bull; DEPLOY`;
}

/*====================================================
            CONSOLE MESSAGE
====================================================*/

console.clear();
console.log("%cREDLINE", "color:#E10600;font-size:34px;font-weight:bold");
console.log("%cDesigned & Developed by Akshith Reddy Chada", "color:white;font-size:18px");
console.log("%cSoftware Engineer Portfolio", "color:#E10600;font-size:15px");

/*====================================================
            PAGE READY
====================================================*/

window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});
