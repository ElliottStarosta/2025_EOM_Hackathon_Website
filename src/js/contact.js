import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);
  
  // Animate section header
  gsap.to('.section-header h2', {
    opacity: 1,
    y: 0,
    duration: 1,
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 80%',
      toggleActions: 'play none none none'
    }
  });

  gsap.from('.title-underline', {
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 80%',
      toggleActions: 'play none none none'
    },
    width: 0,
    opacity: 0,
    duration: 1,
    delay: 0.3,
    ease: 'power3.out'
  });
  
  
  // Animate contact cards with stagger
  gsap.to('.contact-card', {
    opacity: 1,
    y: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.contact-info',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });
  
  // Animate form container
  gsap.to('.contact-form-container', {
    opacity: 1,
    x: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: '.contact-form-container',
      start: 'top 75%',
      toggleActions: 'play none none none'
    }
  });
  
  // Shimmer effect on section divider
  gsap.to('.section-divider', {
    backgroundPosition: '200% center',
    duration: 5,
    repeat: -1,
    ease: 'linear'
  });
  
  // Animate form inputs when focused
  const formInputs = document.querySelectorAll('.form-group input, .form-group textarea');
  
  formInputs.forEach(input => {
    input.addEventListener('focus', () => {
      gsap.to(input, {
        scale: 1.02,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    input.addEventListener('blur', () => {
      gsap.to(input, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
  
  // Add hover effect to submit button
  const submitBtn = document.querySelector('.submit-btn');
  
  submitBtn.addEventListener('mouseenter', () => {
    gsap.to(submitBtn, {
      scale: 1.05,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  submitBtn.addEventListener('mouseleave', () => {
    gsap.to(submitBtn, {
      scale: 1,
      duration: 0.3,
      ease: 'power2.out'
    });
  });
  
  // Form submission handling
  const contactForm = document.getElementById('contactForm');
  
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Add submit animation
    gsap.to(submitBtn, {
      scale: 0.95,
      duration: 0.2,
      ease: 'power2.out',
      onComplete: () => {
        gsap.to(submitBtn, {
          scale: 1,
          duration: 0.2,
          ease: 'power2.out'
        });
      }
    });
  });
  
  // Optional: Interactive hexagon animations on scroll
  const hexagons = document.querySelectorAll('.hexagon');
  
  hexagons.forEach((hexagon, index) => {
    // Make hexagons interactive
    hexagon.addEventListener('mouseenter', () => {
      gsap.to(hexagon, {
        scale: 1.2,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    hexagon.addEventListener('mouseleave', () => {
      gsap.to(hexagon, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    // Additional scroll animation for hexagons
    ScrollTrigger.create({
      trigger: '#contact', // Updated to use the correct section ID
      start: 'top 50%',
      onEnter: () => {
        gsap.to(hexagon, {
          rotation: index % 2 === 0 ? 360 : -360,
          duration: 2,
          ease: 'power1.inOut',
          delay: index * 0.1
        });
      },
      once: true
    });
  });

  // Form Submission Handler
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Show loading state
    const originalBtnText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="ri-loader-4-line"></i> Sending...';
    submitBtn.disabled = true;
    
    try {
      const formData = new FormData(contactForm);
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        // Change button to success message
        submitBtn.innerHTML = '<i class="ri-check-line"></i> Thank you for submitting!';
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.innerHTML = originalBtnText;
        }, 3000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      alert('There was a problem sending your message. Please try again.');
      submitBtn.innerHTML = originalBtnText;
    } finally {
      submitBtn.disabled = false;
    }
  });
});