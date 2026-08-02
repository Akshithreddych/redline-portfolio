// ======================================================
// REDLINE PORTFOLIO V2
// ======================================================

document.addEventListener("DOMContentLoaded", () => {

    /*==========================================
                LOADER
    ==========================================*/

    const loader = document.getElementById("loader");
    const lights = document.querySelectorAll(".loader-lights span");

    lights.forEach((light, i) => {

        setTimeout(() => {

            light.style.background = "#E10600";
            light.style.boxShadow = "0 0 18px #E10600";

        }, i * 180);

    });

    window.addEventListener("load", () => {

        setTimeout(() => {

            loader.style.opacity = "0";
            loader.style.transition = ".6s";

            setTimeout(() => {

                loader.remove();

            }, 600);

        }, 1500);

    });

    /*==========================================
                CUSTOM CURSOR
    ==========================================*/

    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");

    if (dot && ring) {

        document.addEventListener("mousemove", e => {

            dot.style.left = e.clientX + "px";
            dot.style.top = e.clientY + "px";

            ring.animate({

                left: e.clientX + "px",
                top: e.clientY + "px"

            }, {

                duration: 120,
                fill: "forwards"

            });

        });

        document.querySelectorAll("a,button,.project-card,.skill-card,.about-card,.contact-card")
        .forEach(el => {

            el.addEventListener("mouseenter", () => {

                ring.style.width = "55px";
                ring.style.height = "55px";

            });

            el.addEventListener("mouseleave", () => {

                ring.style.width = "38px";
                ring.style.height = "38px";

            });

        });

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

        menu.addEventListener("click", () => {

            nav.classList.toggle("show");

        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("show");

            });

        });

    }

    /*==========================================
                HEADER SCROLL
    ==========================================*/

    const header = document.querySelector("header");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 50) {

            header.style.background = "rgba(0,0,0,.85)";
            header.style.borderBottom = "1px solid rgba(225,6,0,.2)";

        } else {

            header.style.background = "rgba(0,0,0,.35)";
            header.style.borderBottom = "1px solid rgba(255,255,255,.05)";

        }

    });

    /*==========================================
                LENIS
    ==========================================*/

    if (typeof Lenis !== "undefined") {

        const lenis = new Lenis({

            duration: 1.1,
            smoothWheel: true

        });

        function raf(time) {

            lenis.raf(time);

            requestAnimationFrame(raf);

        }

        requestAnimationFrame(raf);

    }

});// ======================================================
// GSAP ANIMATIONS
// ======================================================

if (typeof gsap !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    /*==========================================
                HERO INTRO
    ==========================================*/

    const tl = gsap.timeline();

    tl.from(".hero-tag", {

        y: 40,
        opacity: 0,
        duration: .6

    })

    .from(".hero h1", {

        y: 80,
        opacity: 0,
        duration: .9

    }, "-=.2")

    .from(".hero h2", {

        y: 30,
        opacity: 0,
        duration: .5

    }, "-=.4")

    .from(".hero p", {

        y: 40,
        opacity: 0,
        duration: .6

    }, "-=.3")

    .from(".hero-buttons", {

        y: 30,
        opacity: 0,
        duration: .5

    }, "-=.3")

    .from(".hero-social", {

        y: 20,
        opacity: 0,
        duration: .5

    }, "-=.3")

    .from(".hero-right", {

        x: 120,
        opacity: 0,
        duration: 1

    }, "-=.7");


    /*==========================================
                SECTION REVEAL
    ==========================================*/

    gsap.utils.toArray("section").forEach(section => {

        gsap.from(section, {

            opacity: 0,

            y: 80,

            duration: .9,

            ease: "power3.out",

            scrollTrigger: {

                trigger: section,

                start: "top 80%"

            }

        });

    });


    /*==========================================
                ABOUT
    ==========================================*/

    gsap.from(".about-card", {

        y: 70,

        opacity: 0,

        stagger: .15,

        duration: .8,

        scrollTrigger: {

            trigger: "#about",

            start: "top 75%"

        }

    });


    /*==========================================
                SKILLS
    ==========================================*/

    gsap.from(".skill-card", {

        scale: .8,

        opacity: 0,

        stagger: .12,

        duration: .7,

        scrollTrigger: {

            trigger: "#skills",

            start: "top 75%"

        }

    });


    /*==========================================
                PROJECTS
    ==========================================*/

    gsap.from(".project-card", {

        y: 80,

        opacity: 0,

        stagger: .18,

        duration: .8,

        scrollTrigger: {

            trigger: "#projects",

            start: "top 75%"

        }

    });


    /*==========================================
                TIMELINE
    ==========================================*/

    gsap.from(".timeline-item", {

        x: -80,

        opacity: 0,

        stagger: .2,

        duration: .8,

        scrollTrigger: {

            trigger: "#journey",

            start: "top 75%"

        }

    });


    /*==========================================
                TERMINAL
    ==========================================*/

    gsap.from(".terminal-window", {

        scale: .95,

        opacity: 0,

        duration: .9,

        scrollTrigger: {

            trigger: "#terminal",

            start: "top 80%"

        }

    });


    /*==========================================
                CONTACT
    ==========================================*/

    gsap.from(".contact-card", {

        y: 70,

        opacity: 0,

        stagger: .15,

        duration: .8,

        scrollTrigger: {

            trigger: "#contact",

            start: "top 80%"

        }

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

        if (window.scrollY >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/*====================================================
            HERO PARALLAX
====================================================*/

const heroCar = document.querySelector(".f1-car");

if(heroCar){

document.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/45;

const y=(window.innerHeight/2-e.clientY)/45;

gsap.to(heroCar,{

x:x,

y:y,

duration:.8,

overwrite:true

});

});

}


/*====================================================
            FLOATING ENGINE
====================================================*/

if(heroCar){

gsap.to(heroCar,{

y:-10,

duration:2,

repeat:-1,

yoyo:true,

ease:"sine.inOut"

});

}


/*====================================================
            HERO GLOW
====================================================*/

const circle=document.querySelector(".hero-circle");

if(circle){

gsap.to(circle,{

scale:1.15,

opacity:.9,

duration:3,

repeat:-1,

yoyo:true,

ease:"power1.inOut"

});

}/*====================================================
            PROJECT CARD 3D TILT
====================================================*/

document.querySelectorAll(".project-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateX=((rect.height/2)-y)/18;

const rotateY=(x-(rect.width/2))/18;

card.style.transform=`
perspective(1200px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)
`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform=`
perspective(1200px)
rotateX(0deg)
rotateY(0deg)
translateY(0px)
`;

});

});


/*====================================================
            SKILL CARD GLOW
====================================================*/

document.querySelectorAll(".skill-card").forEach(card=>{

card.addEventListener("mouseenter",()=>{

gsap.to(card,{

boxShadow:"0 0 40px rgba(225,6,0,.30)",

duration:.3

});

});

card.addEventListener("mouseleave",()=>{

gsap.to(card,{

boxShadow:"0 0 0 rgba(0,0,0,0)",

duration:.3

});

});

});


/*====================================================
            BUTTON RIPPLE
====================================================*/

document.querySelectorAll(".primary-btn,.secondary-btn").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.className="ripple";

const rect=this.getBoundingClientRect();

ripple.style.left=(e.clientX-rect.left)+"px";

ripple.style.top=(e.clientY-rect.top)+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


/*====================================================
            SCROLL PROGRESS BAR
====================================================*/

const progress=document.createElement("div");

progress.id="progress-bar";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const total=document.documentElement.scrollHeight-window.innerHeight;

const current=window.scrollY;

progress.style.width=(current/total)*100+"%";

});


/*====================================================
            TERMINAL CURSOR BLINK
====================================================*/

const terminal=document.querySelector(".terminal-body code");

if(terminal){

setInterval(()=>{

terminal.innerHTML=terminal.innerHTML.includes("█")

?terminal.innerHTML.replace("█"," ")

:terminal.innerHTML+"█";

},700);

}


/*====================================================
            HERO SPEED LINES
====================================================*/

document.querySelectorAll(".speed-lines span").forEach((line,index)=>{

gsap.to(line,{

x:1700,

duration:2,

repeat:-1,

ease:"none",

delay:index*.25

});

});


/*====================================================
            FOOTER YEAR
====================================================*/

const year=document.querySelector(".copyright");

if(year){

year.innerHTML=`
© ${new Date().getFullYear()} Akshith Reddy Chada
<br>
BUILD • CREATE • DEPLOY
`;

}


/*====================================================
            CONSOLE MESSAGE
====================================================*/

console.clear();

console.log(

"%cREDLINE",

"color:#E10600;font-size:34px;font-weight:bold"

);

console.log(

"%cDesigned & Developed by Akshith Reddy Chada",

"color:white;font-size:18px"

);

console.log(

"%cSoftware Engineer Portfolio",

"color:#E10600;font-size:15px"

);


/*====================================================
            PAGE READY
====================================================*/

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});