// ========== HERO SWIPER ==========
const heroSwiper = new Swiper(".myHeroSwiper", {
  loop: true,
  speed: 1000,
  navigation: {
    nextEl: ".hero-button-next",
    prevEl: ".hero-button-prev",
  },
  effect: "slide",
  fadeEffect: {
    crossFade: true,
  }, 
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
});


// ========== TESTIMONIAL SWIPER ==========
const testimonialSwiper = new Swiper(".testimonialSwiper", {
  slidesPerView: 2,
  spaceBetween: 30,
  loop: true,
  centeredSlides: true,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 2 },
  },
});


// ========== TAB FUNCTIONALITY ==========
function changeTab(event, tabName) {
  const buttons = document.querySelectorAll(".tab-button");
  buttons.forEach((button) => button.classList.remove("active"));
  event.currentTarget.classList.add("active");

  const tabs = document.querySelectorAll(".tab-pane");
  tabs.forEach((tab) => tab.classList.remove("active"));
  document.getElementById(tabName).classList.add("active");
}


// ========== VIDEO PLAYER ==========
const video = document.getElementById("myVideo");
const playButton = document.getElementById("playBtn");

playButton.addEventListener("click", () => {
  if (video.paused || video.ended) {
    video.play();
    playButton.classList.add("playing");
  } else {
    video.pause();
    playButton.classList.remove("playing");
  }
});


const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  item.querySelector(".faq-question").addEventListener("click", () => { 
    faqItems.forEach((i) => i.classList.remove("active")); 
    item.classList.toggle("active");
  });
});

document.getElementById("scrollTopBtn").addEventListener("click", function() {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

const hamburger = document.getElementById("hamburger");
  const menu = document.getElementById("menu");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    menu.classList.toggle("active");
  });