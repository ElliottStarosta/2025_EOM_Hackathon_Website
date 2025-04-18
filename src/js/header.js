import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

// Register the ScrollTo plugin
gsap.registerPlugin(ScrollToPlugin);

// MOVING NAV
document.querySelectorAll('header ul li').forEach(menuItem => {
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let animating = false;
 
  const updatePosition = () => {
    const dx = targetX - currentX;
    const dy = targetY - currentY;
   
    currentX += dx * 0.15;
    currentY += dy * 0.15;
   
    const angleX = (currentY / -20).toFixed(2);
    const angleY = (currentX / 20).toFixed(2);
   
    menuItem.style.transform = `
      translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)
      rotateX(${angleX}deg)
      rotateY(${angleY}deg)
    `;
   
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      requestAnimationFrame(updatePosition);
    } else {
      animating = false;
    }
  };


  menuItem.addEventListener('mousemove', (e) => {
    const bounds = menuItem.getBoundingClientRect();
    targetX = (e.clientX - bounds.left - bounds.width/2) * 0.3;
    targetY = (e.clientY - bounds.top - bounds.height/2) * 0.3;
   
    // Update gradient position
    menuItem.style.setProperty('--x', `${e.clientX - bounds.left}px`);
    menuItem.style.setProperty('--y', `${e.clientY - bounds.top}px`);
   
    if (!animating) {
      animating = true;
      requestAnimationFrame(updatePosition);
    }
  });


  menuItem.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
   
    gsap.to(menuItem, {
      duration: 1.2,
      ease: "elastic.out(1, 0.5)",
      x: 0,
      y: 0,
      rotationX: 0,
      rotationY: 0
    });
   
    menuItem.style.removeProperty('--x');
    menuItem.style.removeProperty('--y');
  });
});

// SCROLL

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    e.preventDefault();
    const id = anchor.getAttribute('href').substring(1);
    scrollTo(id);
  });
});

function scrollTo(id) {
  if (id === "top") {
    gsap.to(window, {
      duration: 1.2,
      ease: "power3.inOut",
      scrollTo: {
        y: 0,
        autoKill: true
      }
    });
  } else {
    const element = document.getElementById(id);
    if (element) {
      gsap.to(window, {
        duration: 1.6,
        ease: "power3.inOut",
        scrollTo: {
          y: element,
          offsetY: 150,
          autoKill: true
        }
      });
    } else {
      console.warn(`Element with id "${id}" not found`);
    }
  }
}

document.getElementById('top-btn')?.addEventListener('click', (e) => {
  e.preventDefault();
  scrollTo('top');
});



// LOGO IMG

const images = [
  '/header/arms-up.PNG',
  '/header/happy.png',
  '/header/head-2d.png',
  '/header/head-3d.png',
  '/header/pointing.PNG',
];

let currentImage = images[0];
let hasHovered = false;

function getRandomImage(currentImage) {
  const filteredImages = images.filter(img => img !== currentImage);
  return filteredImages[Math.floor(Math.random() * filteredImages.length)];
}

document.getElementById('changing-image').addEventListener('mouseover', function() {
  if (!hasHovered) {
    // First hover - switch to second image
    this.src = images[1];
    currentImage = images[1];
    hasHovered = true;
  } else {
    // Subsequent hovers - random image
    const newImage = getRandomImage(currentImage);
    this.src = newImage;
    currentImage = newImage;
  }
});

// document.getElementById('changing-image').addEventListener('mousemove', function(e) {
//   const rect = this.getBoundingClientRect();
//   const x = e.clientX - rect.left;
//   const y = e.clientY - rect.top;
//   this.style.setProperty('--gradient-x', `${(x/rect.width)*100}%`);
//   this.style.setProperty('--gradient-y', `${(y/rect.height)*100}%`);
// });


// Hambuger Menu

document.addEventListener('DOMContentLoaded', () => {
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('header ul');
  const navItems = document.querySelectorAll('header ul li');

  // Toggle menu
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu on scroll
  window.addEventListener('scroll', () => {
    if (hamburger.classList.contains('active')) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });

  // Close menu when clicking a link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });

  // Close menu on window resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    }
  });
});

document.querySelectorAll('.faq-question').forEach(item => {
  item.addEventListener('click', () => {
    const parent = item.parentElement;
    parent.classList.toggle('active');
    
    // Close other FAQ items
    document.querySelectorAll('.faq-item').forEach(sibling => {
      if (sibling !== parent) {
        sibling.classList.remove('active');
      }
    });
  });
});


// SCROLL TO TOP BUTTON
const scrollButton = document.querySelector('.scroll-to-top');



// HERO ANIMATION

// Create a timeline
const heroTl = gsap.timeline();

heroTl.from(".hero-container .signup-button", {
  y: "100%",
  opacity: 0,
  duration: 2,
  ease: "back.out(2)",
  rotation: 40
}, "start"); // Also starts at "start"

// Animate container and button together
heroTl.from(".hero-container", {
  y: "50%",
  opacity: 0,
  duration: 2,
  ease: "back.out(1.7)"
}, "start"); // Label: "start"



// Animate other children (excluding button)
heroTl.from(".hero-container > *:not(.signup-button)", {
  stagger: 0.2,
  y: "30%",
  opacity: 0,
  duration: 1,
  ease: "power3.out"
}, "start+=0.6"); // Starts 0.3s after "start"

// Pointer animation starts 0.2s after "start"
heroTl.from(".hero-container img[alt='Hackathon Pointer']", {
  y: "30%",
  opacity: 0,
  duration: 1,
  ease: "power3.out"
}, "start+=0.8"); // Starts 0.2s after "start"



// Create a function to check if mobile
function isMobile() {
  return window.innerWidth <= 768; // Match mobile breakpoint
}

// Only run nav animations if NOT mobile
if (!isMobile()) {
  const navTl = gsap.timeline({ defaults: { ease: "power3.out" } });

  // Header slides down
  navTl.from("header", {
    y: -50,
    opacity: 0,
    duration: 1
  }, "start");

  // Menu items stagger in
  navTl.from("header ul li", {
    y: -20,
    opacity: 0,
    duration: 0.7,
    stagger: 0.2
  }, "start+=0.5");
}

//  Re-run check on resize
window.addEventListener('resize', function() {
  if (!isMobile() && !document.querySelector('header')._hasAnimation) {
    // Recreate animations if resized to desktop
    const navTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    navTl.from("header", {
      y: -50,
      opacity: 0,
      duration: 1
    }, "start");
    navTl.from("header ul li", {
      y: -20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.2
    }, "start+=0.5");
    document.querySelector('header')._hasAnimation = true;
  }
});

