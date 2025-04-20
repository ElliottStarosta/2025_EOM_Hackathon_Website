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

  // Function to check if mobile
  function isMobile() {
    return window.innerWidth <= 768;
  }

  // Create a timeline for hero animations
  let heroTl;
  let blinkInterval;

  // Elements references
  const heroContainer = document.querySelector('.hero-container');
  const hackBox = document.querySelector('.hack-box');
  const pointerImage = document.querySelector('.pointer-image');
  const infoItems = document.querySelectorAll('.info-item');
  const divider = document.querySelector('.divider');
  const tvContainer = document.querySelector('.tv-container');
  const particles = document.querySelectorAll('.particle');
  const glowElements = document.querySelectorAll('.glow');

  // Function to set up blinking animation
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
    blinkInterval = setInterval(() => {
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

  // Function to initialize all animations
  function initializeAnimations() {
    if (isMobile()) {
      console.log('Mobile detected: animations disabled');
      return;
    }
    
    console.log('Initializing desktop animations');
    
    // Create a new timeline
    heroTl = gsap.timeline();

    // Background particles animation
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

    console.log('Hero animations initialized successfully');
  }

  // Function to handle animation toggle based on screen size
  function handleScreenSizeChange() {
    if (isMobile()) {
      // Kill all GSAP animations if screen is mobile size
      if (blinkInterval) {
        clearInterval(blinkInterval);
        blinkInterval = null;
      }
      gsap.killAll();
      console.log('Window resized to mobile: animations disabled');
    } else {
      // Reinitialize animations if screen is desktop size
      // Only reinitialize if no animations are currently running
      if (!heroTl || heroTl.isActive() === false) {
        initializeAnimations();
      }
      console.log('Window resized to desktop: animations initialized');
    }
  }

  // Initialize animations on document load
  initializeAnimations();
  
  // Add resize event listener to toggle animations
  window.addEventListener('resize', handleScreenSizeChange);
  
  // Clean up on page unload
  window.addEventListener('beforeunload', () => {
    if (blinkInterval) {
      clearInterval(blinkInterval);
    }
    if (window.removeEventListener) {
      window.removeEventListener('resize', handleScreenSizeChange);
    }
  });
});