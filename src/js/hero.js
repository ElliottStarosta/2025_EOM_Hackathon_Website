import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

document.addEventListener('DOMContentLoaded', function() {
  // Check if GSAP is loaded
  if (typeof gsap === 'undefined') {
    console.error('GSAP is not loaded! Please make sure GSAP is included before this script.');
    return;
  }

  // Make sure ScrollTrigger is registered if needed
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Create a timeline for hero animations
  const heroTl = gsap.timeline();

  // Check if necessary elements exist before animating
  const heroContainer = document.querySelector('.hero-container');
  const hackBox = document.querySelector('.hack-box');
  const pointerImage = document.querySelector('.pointer-image');
  const infoItems = document.querySelectorAll('.info-item');
  const divider = document.querySelector('.divider');
  const tvContainer = document.querySelector('.tv-container');
  
  if (!heroContainer || !hackBox || !infoItems.length) {
    console.warn('Some hero elements are missing from the DOM');
  }

  // Set up the blinking animation
  function setupBlinking() {
    // Make sure the eye elements exist
    const eyesOpen = document.querySelector('.pointer-eyes-open');
    const eyesClosed = document.querySelector('.pointer-eyes-closed');
    
    if (!eyesOpen || !eyesClosed) {
      console.warn('Eye elements not found, skipping blink animation');
      return;
    }
    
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
    const blinkInterval = setInterval(() => {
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
    
    // Clean up on page unload
    window.addEventListener('beforeunload', () => {
      clearInterval(blinkInterval);
    });
  }

  // Background particles animation (if they exist)
  const particles = document.querySelectorAll('.particle');
  if (particles.length) {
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
  }

  // Subtle float animation for hack box
  if (hackBox) {
    gsap.to(".hack-box", {
      y: -10,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  // Subtle glow pulse
  const glowElements = document.querySelectorAll('.glow');
  if (glowElements.length) {
    gsap.to(".glow", {
      opacity: 0.4,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  // Add a subtle floating animation to the TV button
  if (tvContainer) {
    gsap.to(".tv-container", {
      y: -20,
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }

  // Initial animations sequence - only run if elements exist
  if (heroContainer) {
    heroTl.from(".hero-container", {
      y: "30%",
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    }, "start");
  }

  if (hackBox) {
    heroTl.from(".hack-box", {
      scale: 0.8,
      opacity: 0,
      duration: 1.4,
      ease: "back.out(1.7)"
    }, "start+=0.2");
  }

  if (pointerImage) {
    heroTl.from(".pointer-image", {
      y: "-100%",
      x: "-20%",
      opacity: 0,
      rotation: -15,
      duration: 1.2,
      ease: "elastic.out(1, 0.5)"
    }, "start+=0.6");
  }

  if (infoItems.length) {
    heroTl.from(".info-item", {
      y: 30,
      opacity: 0,
      stagger: 0.15,
      duration: 0.8,
      ease: "power2.out"
    }, "start+=0.8");
  }

  if (divider) {
    heroTl.from(".divider", {
      scaleY: 0,
      opacity: 0,
      duration: 0.6,
      ease: "power1.out"
    }, "start+=0.9");
  }

  if (tvContainer) {
    heroTl.from(".tv-container", {
      scale: 0,
      rotation: 15,
      opacity: 0,
      duration: 1.2,
      ease: "elastic.out(1, 0.5)"
    }, "start");
  }

  // Initialize the blinking effect after initial animations complete
  if (document.querySelector('.pointer-eyes-open')) {
    heroTl.call(setupBlinking);
  }

  // Function to check if mobile
  function isMobile() {
    return window.innerWidth <= 768;
  }

  // Mobile-specific animations
  function setupMobileAnimations() {
    if (isMobile()) {
      // Reset certain animations for mobile
      const tvButton = document.querySelector('.tv-button-link');
      if (tvButton) {
        gsap.set(".tv-button-link", { clearProps: "all" });
      }
      
      // Create mobile-specific animations
      const mobileHeroTl = gsap.timeline();
      
      if (hackBox) {
        mobileHeroTl.from(".hack-box", {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      }
      
      if (infoItems.length) {
        mobileHeroTl.from(".info-item", {
          y: 20, 
          opacity: 0,
          stagger: 0.1,
          duration: 0.6
        }, "-=0.4");
      }
      
      if (tvContainer) {
        mobileHeroTl.from(".tv-container", {
          y: 30,
          opacity: 0,
          duration: 0.8
        }, "-=0.2");
      }
    }
  }

  // Run mobile check on load and resize
  setupMobileAnimations();
  window.addEventListener('resize', setupMobileAnimations);

  console.log('Hero animations initialized successfully');
});