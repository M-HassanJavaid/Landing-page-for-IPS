// Register the plugin
gsap.registerPlugin(ScrollTrigger);

// Animate all elements with class .animated-card
gsap.utils.toArray(".animated-card").forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",        // start when card enters viewport
            toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 60,
        rotateY: '50deg',
        filter: 'blur(20px)',
        scale: 0.95,
        duration: 1,
        ease: "power3.out"
    });
});

gsap.from(".about-text", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 80%",       // when 80% of section is visible
        toggleActions: "play none none reverse",
    },
    x: -80,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
});

// About Image Animation
gsap.from(".about-image", {
    scrollTrigger: {
        trigger: "#about",
        start: "top 80%",
        toggleActions: "play none none reverse",
    },
    x: 80,
    opacity: 0,
    scale: 0.95,
    duration: 1.2,
    delay: 0.2,
    ease: "power3.out"
});

//navbar funcionality

let isNavOpen = false;
let mobileMenuIcon = document.querySelector('.fa-bars');
let navbar = document.querySelector('nav');


mobileMenuIcon.addEventListener('click' , ()=>{
    if (isNavOpen) {
        navbar.style.height = '100px';
        isNavOpen = false;
    } else {
        navbar.style.height = '300px';
        isNavOpen = true
    }
})
