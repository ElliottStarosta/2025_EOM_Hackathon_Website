import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Initialize GSAP animations when the document is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Check if GSAP is loaded
  if (typeof gsap === 'undefined') {
    console.error('GSAP is not loaded! Please make sure GSAP is included before this script.');
    return;
  }

  // Register ScrollTrigger plugin if available
  if (typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  } else {
    console.warn('ScrollTrigger plugin is not available. Some animations may not work.');
    return; // Exit if ScrollTrigger isn't available since most animations depend on it
  }
  
  // Element existence checks
  const aboutHeader = document.querySelector('.about-header');
  const sectionTitle = document.querySelector('.section-title');
  const titleUnderline = document.querySelector('.title-underline');
  const aboutContent = document.querySelector('.about-content');
  const aboutText = document.querySelector('.about-text');
  const aboutVisual = document.querySelector('.about-visual');
  const codeBlock = document.querySelector('.code-block');
  const statsContainer = document.querySelector('.stats-container');
  const statItems = document.querySelectorAll('.stat-item');
  const aboutCta = document.querySelector('.about-cta');
  const ctaElements = document.querySelectorAll('.cta-button, .cta-link');
  const floatElements = document.querySelectorAll('.float-element');
  const techIcons = document.querySelector('.tech-icons');
  const iconContainer = document.querySelector('.icon-container');
  
  // About section title animation
  if (sectionTitle && aboutHeader) {
    gsap.from('.section-title', {
      scrollTrigger: {
        trigger: '.about-header',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    });
  }
  
  if (titleUnderline && aboutHeader) {
    gsap.from('.title-underline', {
      scrollTrigger: {
        trigger: '.about-header',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      width: 0,
      opacity: 0,
      duration: 1,
      delay: 0.3,
      ease: 'power3.out'
    });
  }
  
  // About text animation
  if (aboutText && aboutContent) {
    gsap.to('.about-text', {
      scrollTrigger: {
        trigger: '.about-content',
        start: 'top 70%',
        toggleActions: 'play none none none'
      },
      x: 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.out'
    });
  }
  
  // Code block animation
  if (codeBlock && aboutVisual) {
    gsap.to('.code-block', {
      scrollTrigger: {
        trigger: '.about-visual',
        start: 'top 70%',
        toggleActions: 'play none none none'
      },
      x: 0,
      opacity: 1,
      duration: 1,
      delay: 0.2,
      ease: 'power2.out'
    });
  }
  
  // Stats counter animation
  if (statItems.length && statsContainer) {
    gsap.to('.stat-item', {
      scrollTrigger: {
        trigger: '.stats-container',
        start: 'top 80%',
        toggleActions: 'play none none none'
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.15,
      ease: 'back.out(1.7)'
    });
  }
  
  // CTA buttons animation
  if (ctaElements.length && aboutCta) {
    gsap.to('.cta-button, .cta-link', {
      scrollTrigger: {
        trigger: '.about-cta',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.2,
      ease: 'back.out(1.7)'
    });
  }
  
  // Floating elements animation
  if (floatElements.length && aboutVisual) {
    gsap.to('.float-element', {
      scrollTrigger: {
        trigger: '.about-visual',
        start: 'top 70%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      duration: 1,
      stagger: 0.2,
      ease: 'power2.out'
    });
  }
  
  // Create floating animations for code elements - these don't need ScrollTrigger
  const element1 = document.querySelector('.element-1');
  if (element1) {
    gsap.to('.element-1', {
      y: '-20px',
      x: '10px',
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
  }
  
  const element2 = document.querySelector('.element-2');
  if (element2) {
    gsap.to('.element-2', {
      y: '15px',
      x: '-10px',
      duration: 4,
      repeat: -1,
      yoyo: true,
      delay: 0.5,
      ease: 'sine.inOut'
    });
  }
  
  const element3 = document.querySelector('.element-3');
  if (element3) {
    gsap.to('.element-3', {
      y: '-15px',
      x: '-5px',
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      delay: 1,
      ease: 'sine.inOut'
    });
  }
  
  const element4 = document.querySelector('.element-4');
  if (element4) {
    gsap.to('.element-4', {
      y: '20px',
      x: '10px',
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      delay: 1.5,
      ease: 'sine.inOut'
    });
  }
  
  const element5 = document.querySelector('.element-5');
  if (element5) {
    gsap.to('.element-5', {
      y: '-10px',
      x: '15px',
      duration: 5,
      repeat: -1,
      yoyo: true,
      delay: 2,
      ease: 'sine.inOut'
    });
  }
  
  // Tech icons animation
  if (iconContainer && techIcons) {
    gsap.to('.icon-container', {
      scrollTrigger: {
        trigger: '.tech-icons',
        start: 'top 90%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      duration: 1,
      ease: 'power2.out',
      onComplete: () => {
        // Make sure CSS animation starts after GSAP reveals the element
        const iconContainer = document.querySelector('.icon-container');
        if (iconContainer) {
          iconContainer.style.animationPlayState = 'running';
        }
      }
    });
  }
  
  // Animate stats counters
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length && statsContainer && typeof ScrollTrigger !== 'undefined') {
    statNumbers.forEach(stat => {
      const finalValue = parseInt(stat.getAttribute('data-count') || '0');
      
      if (isNaN(finalValue)) {
        console.warn('Invalid data-count attribute found in stat-number element');
        return;
      }
      
      ScrollTrigger.create({
        trigger: '.stats-container',
        start: 'top 80%',
        once: true,
        onEnter: () => animateCounter(stat, finalValue)
      });
    });
  }
  
  function animateCounter(element, value) {
    let start = 0;
    const duration = 2000;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      const easeProgress = easeOutCubic(progress);
      const currentValue = Math.floor(easeProgress * value);
      
      element.textContent = currentValue;
      
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        element.textContent = value;
      }
    }
    
    function easeOutCubic(x) {
      return 1 - Math.pow(1 - x, 3);
    }
    
    requestAnimationFrame(updateCounter);
  }
  
  // Add code typing effect
  const codeLines = document.querySelectorAll('.code-line');
  if (codeLines.length && codeBlock && typeof ScrollTrigger !== 'undefined') {
    // Save original text content for each line
    const originalTexts = Array.from(codeLines).map(line => line.innerHTML);
    
    // Clear all lines initially
    codeLines.forEach(line => {
      line.innerHTML = '';
    });
    
    ScrollTrigger.create({
      trigger: '.code-block',
      start: 'top 70%',
      once: true,
      onEnter: () => {
        codeLines.forEach((line, index) => {
          setTimeout(() => {
            typeText(line, originalTexts[index] || '');
          }, index * 200);
        });
      }
    });
  }
  
  function typeText(element, text) {
    if (!element) return;
    
    let i = 0;
    const speed = 20;
    
    function type() {
      if (i < text.length) {
        element.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    }
    
    type();
  }
  
  console.log('About section animations initialized successfully');
});