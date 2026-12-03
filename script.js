const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
});
var tl = gsap.timeline()
tl.to("#page1", {y:"0vh" ,scale:0.5, duration: 0, ease: "power2.inOut"})
tl.from("#page1", {y:"100vh", duration: 1.5})
tl.to("#page1", {rotate: -720, duration: 1.5,scale:1, ease: "power2.inOut"})