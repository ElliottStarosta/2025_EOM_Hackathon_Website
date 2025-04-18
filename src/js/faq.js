window.addEventListener('DOMContentLoaded', function () {
  // Set up GSAP timeline for entrance animations
  const faqTl = gsap.timeline({ delay: 0.2 });

  // First animate the title
  faqTl.from('.faq-title', {
    opacity: 0,
    y: -50,
    duration: 1,
    ease: 'power3.out'
  });

  // Then animate all FAQ items with staggered animation
  faqTl.from('.faq-item', {
    opacity: 0,
    y: 50,
    duration: 0.8,
    ease: 'power2.out',
    stagger: {
      amount: 0.8, // total time for the stagger
      from: "top", // starts from the top item and goes down
      ease: "power2.inOut"
    }
  }, "-=0.5"); // slight overlap with title animation

  // Set up click events for FAQ items (your existing code)
  const faqItems = document.querySelectorAll('.faq-question');

  faqItems.forEach(item => {
    const answer = item.nextElementSibling;
    const icon = item.querySelector('.faq-icon');

    // Initial state: collapsed
    gsap.set(answer, { height: 0, opacity: 0, overflow: 'hidden' });
    gsap.set(icon, { rotation: 0 });

    item.addEventListener('click', function () {
      const isOpen = answer.style.height !== '0px' && answer.style.height !== '';
      const faqItem = this.parentElement;

      // Close all other panels
      document.querySelectorAll('.faq-answer').forEach(panel => {
        if (panel !== answer) {
          gsap.to(panel, {
            height: 0,
            opacity: 0,
            duration: 0.5,
            ease: 'power2.inOut'
          });
        }
      });

      // Reset all other items
      document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) item.classList.remove('active');
      });

      // Reset all icons
      document.querySelectorAll('.faq-icon').forEach(svg => {
        if (svg !== icon) {
          gsap.to(svg, {
            rotation: 0,
            duration: 0.5,
            ease: 'power2.inOut'
          });
        }
      });

      // Toggle selected panel
      if (!isOpen) {
        gsap.to(answer, {
          height: 'auto',
          opacity: 1,
          duration: 0.5,
          ease: 'power2.out'
        });

        gsap.to(icon, {
          rotation: 180,
          duration: 0.5,
          ease: 'power2.inOut'
        });

        faqItem.classList.add('active');
      } else {
        gsap.to(answer, {
          height: 0,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut'
        });

        gsap.to(icon, {
          rotation: 0,
          duration: 0.5,
          ease: 'power2.inOut'
        });

        faqItem.classList.remove('active');
      }
    });
  });
});