const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const overlay = document.getElementById('overlay');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
  overlay.classList.toggle('active');
});

overlay.addEventListener('click', () => {
  mobileMenu.classList.remove('active');
  overlay.classList.remove('active');
});

// gsap.from(".spa-card",{
//   y:90,
//   duration:1,
//   stagger:0.4,
//   scrollTrigger:{
//     trigger:".spa-card",
//     scroller:"body",
//     start:"top 80%",
//     end:"top 75%",
//     scrub:3
//   }
// })