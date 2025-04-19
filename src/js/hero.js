// Create a timeline for hero animations
const heroTl = gsap.timeline();

// Set up the blinking animation
function setupBlinking() {
  // Create a repeating timeline for the blink effect
  const blinkTl = gsap.timeline({repeat: -1, repeatDelay: 4});
  
  // Eyes closed (blink animation)
  blinkTl.to(".pointer-eyes-open", {
    opacity: 0,
    duration: 0.15
  }, "blink");
  
  blinkTl.to(".pointer-eyes-closed", {
    opacity: 1,
    duration: 0.15
  }, "blink");
  
  // Eyes open (return to normal)
  blinkTl.to(".pointer-eyes-open", {
    opacity: 1,
    duration: 0.15
  }, "blink+=0.2");
  
  blinkTl.to(".pointer-eyes-closed", {
    opacity: 0,
    duration: 0.15
  }, "blink+=0.2");
  
  // Random blinking - occasionally add a double blink
  setInterval(() => {
    if (Math.random() > 0.9) {
      const quickBlinkTl = gsap.timeline();
      
      // First blink
      quickBlinkTl.to(".pointer-eyes-open", {
        opacity: 0,
        duration: 0.15
      }, "quick");
      
      quickBlinkTl.to(".pointer-eyes-closed", {
        opacity: 1,
        duration: 0.15
      }, "quick");
      
      // Open briefly
      quickBlinkTl.to(".pointer-eyes-open", {
        opacity: 1,
        duration: 0.15
      }, "quick+=0.2");
      
      quickBlinkTl.to(".pointer-eyes-closed", {
        opacity: 0,
        duration: 0.15
      }, "quick+=0.2");
      
      // Second blink
      quickBlinkTl.to(".pointer-eyes-open", {
        opacity: 0,
        duration: 0.15
      }, "quick+=0.5");
      
      quickBlinkTl.to(".pointer-eyes-closed", {
        opacity: 1,
        duration: 0.15
      }, "quick+=0.5");
      
      // Open again
      quickBlinkTl.to(".pointer-eyes-open", {
        opacity: 1,
        duration: 0.15
      }, "quick+=0.7");
      
      quickBlinkTl.to(".pointer-eyes-closed", {
        opacity: 0,
        duration: 0.15
      }, "quick+=0.7");
    }
  }, 10000); // Try to double blink every 10 seconds (with 30% chance)
}

// Background particles animation
gsap.to(".particle", {
  y: "random(-100, 100)",
  x: "random(-100, 100)",
  opacity: "random(0.1, 0.4)",
  scale: "random(0.8, 1.5)",
  duration: "random(10, 20)",
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut",
  stagger: {
    amount: 5,
    from: "random"
  }
});

// Subtle float animation for hack box
gsap.to(".hack-box", {
  y: -10,
  duration: 3,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

// Subtle glow pulse
gsap.to(".glow", {
  opacity: 0.4,
  duration: 2,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

// Add a subtle floating animation to the TV button
gsap.to(".tv-container", {
  y: -20,
  duration: 2.5,
  repeat: -1,
  yoyo: true,
  ease: "sine.inOut"
});

// Initial animations sequence
heroTl.from(".hero-container", {
  y: "30%",
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
}, "start");

heroTl.from(".hack-box", {
  scale: 0.8,
  opacity: 0,
  duration: 1.4,
  ease: "back.out(1.7)"
}, "start+=0.2");

heroTl.from(".pointer-image", {
  y: "-100%",
  x: "-20%",
  opacity: 0,
  rotation: -15,
  duration: 1.2,
  ease: "elastic.out(1, 0.5)"
}, "start+=0.6");

heroTl.from(".info-item", {
  y: 30,
  opacity: 0,
  stagger: 0.15,
  duration: 0.8,
  ease: "power2.out"
}, "start+=0.8");

heroTl.from(".divider", {
  scaleY: 0,
  opacity: 0,
  duration: 0.6,
  ease: "power1.out"
}, "start+=0.9");

heroTl.from(".tv-container", {
  scale: 0,
  rotation: 15,
  opacity: 0,
  duration: 1.2,
  ease: "elastic.out(1, 0.5)"
}, "start");

// Initialize the blinking effect after initial animations complete
heroTl.call(setupBlinking);

// Function to check if mobile
function isMobile() {
  return window.innerWidth <= 768;
}

// Mobile-specific animations
function setupMobileAnimations() {
  if (isMobile()) {
    // Reset certain animations for mobile
    gsap.set(".tv-button-link", { clearProps: "all" });
    
    // Create mobile-specific animations
    const mobileHeroTl = gsap.timeline();
    
    mobileHeroTl.from(".hack-box", {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out"
    });
    
    mobileHeroTl.from(".info-item", {
      y: 20, 
      opacity: 0,
      stagger: 0.1,
      duration: 0.6
    }, "-=0.4");
    
    mobileHeroTl.from(".tv-container", {
      y: 30,
      opacity: 0,
      duration: 0.8
    }, "-=0.2");
  }
}

// Run mobile check on load and resize
window.addEventListener('load', setupMobileAnimations);
window.addEventListener('resize', setupMobileAnimations);