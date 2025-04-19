// Initialize GSAP animations when the document is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);
  
  // About section title animation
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
  
  // About text animation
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
  
  // Code block animation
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
  
  // Stats counter animation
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
  
  // CTA buttons animation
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
  
  // Floating elements animation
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
  
  // Create floating animations for code elements
  gsap.to('.element-1', {
    y: '-20px',
    x: '10px',
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
  });
  
  gsap.to('.element-2', {
    y: '15px',
    x: '-10px',
    duration: 4,
    repeat: -1,
    yoyo: true,
    delay: 0.5,
    ease: 'sine.inOut'
  });
  
  gsap.to('.element-3', {
    y: '-15px',
    x: '-5px',
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    delay: 1,
    ease: 'sine.inOut'
  });
  
  gsap.to('.element-4', {
    y: '20px',
    x: '10px',
    duration: 4.5,
    repeat: -1,
    yoyo: true,
    delay: 1.5,
    ease: 'sine.inOut'
  });
  
  gsap.to('.element-5', {
    y: '-10px',
    x: '15px',
    duration: 5,
    repeat: -1,
    yoyo: true,
    delay: 2,
    ease: 'sine.inOut'
  });
  
  // Tech icons animation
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
      document.querySelector('.icon-container').style.animationPlayState = 'running';
    }
  });
  
  // Animate stats counters
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(stat => {
    const finalValue = parseInt(stat.getAttribute('data-count'));
    
    ScrollTrigger.create({
      trigger: '.stats-container',
      start: 'top 80%',
      once: true,
      onEnter: () => animateCounter(stat, finalValue)
    });
  });
  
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
  
  ScrollTrigger.create({
    trigger: '.code-block',
    start: 'top 70%',
    once: true,
    onEnter: () => {
      codeLines.forEach((line, index) => {
        const originalText = line.innerHTML;
        line.innerHTML = '';
        
        setTimeout(() => {
          typeText(line, originalText);
        }, index * 200);
      });
    }
  });
  
  function typeText(element, text) {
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
});

