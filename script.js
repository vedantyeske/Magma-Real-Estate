// Initialize Locomotive Scroll
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});

// GSAP ScrollTrigger Integration with Locomotive
gsap.registerPlugin(ScrollTrigger);

scroll.on("scroll", ScrollTrigger.update);

ScrollTrigger.scrollerProxy("#main", {
    scrollTop(value) {
        return arguments.length
            ? scroll.scrollTo(value, 0, 0)
            : scroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
        return {
            top: 0,
            left: 0,
            width: window.innerWidth,
            height: window.innerHeight
        };
    }
});

// Refresh on update
ScrollTrigger.addEventListener("refresh", () => scroll.update());
ScrollTrigger.refresh();


// 🔥 Hero Section Animation
gsap.from(".bottom-page1 h1", {
    y: 100,
    opacity: 0,
    duration: 1,
    delay: 0.5
});

gsap.from(".bottom-page1-inner", {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: 1
});


// 🔥 Page 2 Animation
gsap.from("#page2 h2", {
    scrollTrigger: {
        trigger: "#page2",
        scroller: "#main",
        start: "top 80%"
    },
    y: 50,
    opacity: 0,
    duration: 1
});

gsap.from("#page2 h1", {
    scrollTrigger: {
        trigger: "#page2",
        scroller: "#main",
        start: "top 70%"
    },
    y: 80,
    opacity: 0,
    duration: 1
});


// 🔥 Page 4 Animation
gsap.from("#page4 h3, #page4 h1", {
    scrollTrigger: {
        trigger: "#page4",
        scroller: "#main",
        start: "top 75%"
    },
    y: 60,
    opacity: 0,
    duration: 1,
    stagger: 0.3
});


// 🔥 Circle Animation (Page 7)
gsap.to(".page7-cir-inner", {
    scrollTrigger: {
        trigger: "#page7",
        scroller: "#main",
        start: "top center",
        end: "bottom center",
        scrub: true
    },
    scale: 2,
    backgroundColor: "#fff"
});


// 🔥 Page 8 Text Animation
gsap.from("#page8 h1, #page8 button", {
    scrollTrigger: {
        trigger: "#page8",
        scroller: "#main",
        start: "top 80%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2
});


// 🔥 Navbar Animation
gsap.from("nav", {
    y: -50,
    opacity: 0,
    duration: 1
});
