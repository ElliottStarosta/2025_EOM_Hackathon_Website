import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Initialize GSAP animations for prizes section
document.addEventListener('DOMContentLoaded', function() {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  if (typeof gsap === 'undefined') {
    console.error('GSAP library not loaded. Please include GSAP before this script.');
    
    // Fallback to ensure content is visible even without GSAP
    document.querySelector('.prizes-content').style.opacity = '1';
    document.querySelector('.prizes-content').style.transform = 'translateY(0)';
    return;
  }
  
  // Register ScrollTrigger plugin
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    console.warn('ScrollTrigger plugin not loaded. Some animations may not work as expected.');
    // Fallback visibility
    document.querySelector('.prizes-content').style.opacity = '1';
    document.querySelector('.prizes-content').style.transform = 'translateY(0)';
    return;
  }

  // Ensure the prizes content is initially hidden properly
  gsap.set('.prizes-content', { opacity: 0, y: 30 });

  
  // Create a timeline for the transition elements
  const transitionTL = gsap.timeline({
    scrollTrigger: {
      trigger: '.section-transition',
      start: 'top 100%',
      end: 'bottom 50%',
      toggleActions: 'play none none none'
    }
  });

  // Animate medals floating in
  transitionTL.to('.medal', {
    opacity: 1,
    stagger: 0.2,
    duration: 1,
    ease: 'power2.out'
  });
  
  // Create floating animations for medals
  gsap.to('.medal-gold', {
    y: '-15px',
    x: '5px',
    rotation: 5,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  
  gsap.to('.medal-silver', {
    y: '-12px',
    x: '-8px',
    rotation: -3,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    delay: 0.5,
    ease: 'sine.inOut'
  });
  
  gsap.to('.medal-bronze', {
    y: '-20px',
    x: '10px',
    rotation: 8,
    duration: 4,
    repeat: -1,
    yoyo: true,
    delay: 1,
    ease: 'sine.inOut'
  });
  
  // Create a timeline for the trophy and glow
  const trophyTL = gsap.timeline({
    scrollTrigger: {
      trigger: '.prizes-trophy',
      start: 'top 70%',
      toggleActions: 'play none none none'
    }
  });
  
  // Trophy glow effect
  trophyTL.to('.trophy-glow', {
    opacity: 0.7,
    duration: 1.5,
    ease: 'power2.out'
  });
  
  // Trophy image animation
  trophyTL.to('.trophy-img', {
    opacity: 1,
    y: 0,
    duration: 1.2,
    ease: 'back.out(1.2)'
  }, '-=1');
  
  // Sparkle animations
  trophyTL.to('.sparkle', {
    opacity: 0.7,
    stagger: 0.2,
    duration: 0.5,
    ease: 'power2.out'
  }, '-=0.5');
  
  // Create twinkling animation for sparkles
  gsap.to('.sparkle', {
    scale: 1.5,
    opacity: 0,
    duration: 1,
    repeat: -1,
    stagger: 0.3,
    ease: 'power1.inOut'
  });
  
  const contentTL = gsap.timeline({
    scrollTrigger: {
      trigger: '.prizes-section',
      start: 'top 90%', 
      end: 'bottom 10%',
      toggleActions: 'play none none none', 
      once: false,
      id: "prizes-content"
    }
  });
  
  // Content animations
  // contentTL.to('.prizes-content', {
  //   opacity: 1,
  //   y: 0,
  //   duration: 1,
  //   ease: 'power2.out'
  // });
  
  contentTL.from('.prizes-title', {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'back.out(1.7)'
  }, '-=0.6');
  
  
  contentTL.from('.title-accent', {
    width: 0,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.4');
  
  contentTL.from('.prizes-description', {
    y: 20,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.6');
  
  contentTL.from('.prizes-list', {
    opacity: 0,
    x: 100,
    duration: 0.8,
    stagger: 0.2,
    ease: 'back.out(1.2)'
  }, '-=0.4');
  
  contentTL.from('.prizes-note', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power2.out'
  }, '-=0.2');
  
  // Force full visibility at the end of the animation
  contentTL.set('.prizes-list, .prize-item', {
    opacity: 1,
    clearProps: "transform"
  });

  // Function to check if element is in viewport
  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
      rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.9 &&
      rect.bottom >= 0
    );
  }

  // Function to check if prizes section is visible and trigger animation
  function checkPrizesVisibility() {
    const prizesSection = document.querySelector('.prizes-section');
    if (prizesSection && isElementInViewport(prizesSection)) {
      // If the section is already in view, play the animation
      contentTL.play();
      
      // Ensure all prizes elements are visible
      gsap.to('.prizes-content, .prizes-list, .prize-item', {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: 'power2.out'
      });
    }
  }

  // Fallback timeout to ensure content is visible
  setTimeout(function() {
    const prizesContent = document.querySelector('.prizes-content');
    if (prizesContent) {
      const computedStyle = window.getComputedStyle(prizesContent);
      const opacity = parseFloat(computedStyle.opacity);
      
      if (opacity < 0.5) {
        console.log('Forcing prizes content visibility via timeout');
        gsap.to('.prizes-content, .prizes-list, .prize-item', {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
    }
    
    // Refresh ScrollTrigger to recalculate positions
    ScrollTrigger.refresh();
    
    // Check if section is in view
    checkPrizesVisibility();
  }, 1000);


  
  // Bottom accent stars animation
  gsap.to('.accent-star', {
    scrollTrigger: {
      trigger: '.prizes-accent',
      start: 'top 90%',
      toggleActions: 'play none none none'
    },
    opacity: 0.7,
    stagger: 0.3,
    duration: 1,
    ease: 'power2.out'
  });
  
  // Create twinkling animation for accent stars
  gsap.to('.accent-star', {
    scale: 1.5,
    opacity: 0,
    duration: 2,
    repeat: -1,
    stagger: 0.5,
    ease: 'power1.inOut',
    delay: 1
  });
  
  // Add hover animations for the prize items
  const prizeItems = document.querySelectorAll('.prize-item');
  
  prizeItems.forEach(item => {
    const hoverTL = gsap.timeline({ paused: true });
    const badge = item.querySelector('.prize-badge');
    
    hoverTL.to(item, {
      scale: 1.01,
      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
      duration: 0.3,
      ease: 'power2.out'
    });
    
    hoverTL.to(badge, {
      scale: 1.1,
      backgroundColor: 'rgba(255, 255, 255, 0.1)',
      duration: 0.3,
      ease: 'power2.out'
    }, '-=0.3');
    
    item.addEventListener('mouseenter', () => {
      hoverTL.play();
    });
    
    item.addEventListener('mouseleave', () => {
      hoverTL.reverse();
    });
  });
  
  // Add hover animations for the trophy
  const trophyElement = document.querySelector('.prizes-trophy');
  const trophyHoverTL = gsap.timeline({ paused: true });
  
  trophyHoverTL.to('.trophy-img', {
    scale: 1.05,
    filter: 'drop-shadow(0 0 30px rgba(194, 161, 77, 0.7))',
    duration: 0.4,
    ease: 'power2.out'
  });
  
  trophyHoverTL.to('.trophy-glow', {
    opacity: 0.9,
    scale: 1.1,
    duration: 0.4,
    ease: 'power2.out'
  }, '-=0.4');
  
  trophyElement.addEventListener('mouseenter', () => {
    trophyHoverTL.play();
  });
  
  trophyElement.addEventListener('mouseleave', () => {
    trophyHoverTL.reverse();
  });
  
  // Check when scrolling if section becomes visible
  window.addEventListener('scroll', checkPrizesVisibility);
  
  // Also check on window load
  window.addEventListener('load', function() {
    // Refresh ScrollTrigger on load
    ScrollTrigger.refresh();
    
    // Check if section is already in view
    checkPrizesVisibility();
  });
});