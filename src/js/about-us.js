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
  
  // IMPORTANT: Clear all code lines immediately on page load
  // This ensures they're empty before animation begins
  const codeLines = document.querySelectorAll('.code-line');
  codeLines.forEach(line => {
    // Store original content as a data attribute
    line.setAttribute('data-original-content', line.innerHTML);
    // Clear the content
    line.innerHTML = '';
  });
  
  // Create a single cursor element that we'll reuse
  const cursor = document.createElement('span');
  cursor.className = 'typing-cursor';
  cursor.innerHTML = '|';
  document.body.appendChild(cursor);
  cursor.style.position = 'absolute';
  cursor.style.display = 'none';
  
  // Add CSS for the typing cursor
  const style = document.createElement('style');
  style.textContent = `
    .typing-cursor {
      display: inline-block;
      width: 2px;
      background-color: #ffffff;
      animation: blink 1s infinite;
      margin-left: 2px;
      vertical-align: middle;
      height: 1.2em;
    }
    
    @keyframes blink {
      0%, 100% { opacity: 1; }
      50% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);
  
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
      ease: 'power2.out',
      onComplete: () => {
        // Once the code block animation is complete, start the typing effect
        startCodeTypingEffect();
      }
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
    const duration = 1000;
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
  
  // Improved code typing effect function - MUCH FASTER (3 seconds total)
  function startCodeTypingEffect() {
    const codeLines = document.querySelectorAll('.code-line');
    if (!codeLines.length) return;
    
    // Get the stored original HTML content from data attributes
    const lines = Array.from(codeLines).map(line => {
      return {
        element: line,
        html: line.getAttribute('data-original-content') || '',
        completed: false
      };
    });
    
    // Calculate typing speed based on total characters and desired duration
    const totalChars = lines.reduce((sum, line) => sum + line.html.length, 0);
    const totalDuration = 50000; 
    const baseSpeed = totalDuration / totalChars;
    
    // Start typing line by line
    let currentLineIndex = 0;
    const startTime = performance.now();
    
    function processNextLine() {
      if (currentLineIndex >= lines.length) {
        // Hide cursor when all lines are done
        cursor.style.display = 'none';
        return;
      }
      
      const line = lines[currentLineIndex];
      
      // Set up for typing
      let currentHTML = '';
      const fullHTML = line.html;
      let charIndex = 0;
      
      // Adjust typing speed for each line based on its length
      const lineSpeed = baseSpeed * 0.8; // Slightly faster than base speed
      
      // Function to type characters in batches for speed
      function typeCharacters() {
        // Type multiple characters at once for speed
        const charsPerBatch = Math.max(1, Math.floor(fullHTML.length / 10));
        
        for (let i = 0; i < charsPerBatch; i++) {
          if (charIndex >= fullHTML.length) break;
          charIndex++;
        }
        
        currentHTML = fullHTML.substring(0, charIndex);
        line.element.innerHTML = currentHTML;
        
        // Position cursor at the end of the current line
        positionCursorAtEnd(line.element);
        
        if (charIndex >= fullHTML.length) {
          // This line is complete
          line.completed = true;
          currentLineIndex++;
          
          // Go to next line with minimal delay
          setTimeout(processNextLine, 10);
          return;
        }
        
        // Schedule next batch of characters
        setTimeout(typeCharacters, lineSpeed);
      }
      
      // Start typing this line
      typeCharacters();
    }
    
    // Helper function to position cursor at the end of an element
    function positionCursorAtEnd(element) {
      if (!element) return;
      
      // Get the position of the element
      const rect = element.getBoundingClientRect();
      
      // Put cursor at the end
      cursor.style.display = 'inline-block';
      cursor.style.top = `${rect.top}px`;
      cursor.style.left = `${rect.right}px`;
    }
    
    // Start the typing effect
    processNextLine();
  }
  
  console.log('About section animations initialized successfully');
});