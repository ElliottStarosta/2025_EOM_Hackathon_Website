import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

document.addEventListener('DOMContentLoaded', () => {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);
  
  console.log('DOM Content Loaded, initializing FAQ and animations');
  
  // Initialize FAQ functionality
  initFAQ();
  
  // Initialize animations
  initAnimations();
});

function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  console.log('Found', faqItems.length, 'FAQ items');

  let previouslyActiveItem = null;

  faqItems.forEach((item, index) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const toggleIcon = item.querySelector('.toggle-icon i');

    question.addEventListener('click', () => {
      const isSameItem = item === previouslyActiveItem;

      console.log(`FAQ item ${index + 1} clicked. Same as previous?`, isSameItem);

      // ❌ Close all items first
      faqItems.forEach(faq => {
        faq.classList.remove('active');
        const ans = faq.querySelector('.faq-answer');
        const icon = faq.querySelector('.toggle-icon i');
        if (ans) ans.style.maxHeight = null;
        if (icon) icon.style.transform = 'rotate(0deg)';
      });

      if (isSameItem) {
        // If same item clicked, just deactivate it
        previouslyActiveItem = null;
        console.log('Collapsed the same item');
      } else {
        // Open the new item
        item.classList.add('active');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        if (toggleIcon) toggleIcon.style.transform = 'rotate(45deg)';
        previouslyActiveItem = item;
        console.log(`Opened item ${index + 1}`);
      }
    });
  });
}



function initAnimations() {
  console.log('Initializing animations');
  const faqSection = document.querySelector('.faq-section');
  // Animate the section title
  ScrollTrigger.create({
    trigger: faqSection,
    start: "top 75%",
    onEnter: () => {
      gsap.fromTo('.section-title.faq-title', 
        { opacity: 0, y: -30 },
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
      );
    },
    once: true
  });
  
  
  // Animate the FAQ categories with scroll trigger
  const categories = gsap.utils.toArray('.faq-category');
  // console.log('Found', categories.length, 'FAQ categories for animation');
  
  categories.forEach((category, index) => {
    gsap.fromTo(
      category,
      {
        opacity: 0,
        y: 30
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: index * 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: category,
          start: 'top 85%',
          toggleActions: 'play none none none',
        }
      }
    );
  });
  
  // Subtle animation for FAQ items on hover
  const faqQuestions = document.querySelectorAll('.faq-question');
  console.log('Setting up hover animations for', faqQuestions.length, 'FAQ questions');
  
  faqQuestions.forEach((question, index) => {
    question.addEventListener('mouseenter', () => {
      console.log(`FAQ question ${index + 1} hover in`);
      gsap.to(question, {
        backgroundColor: 'rgba(110, 168, 240, 0.05)',
        paddingLeft: '10px',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
    
    question.addEventListener('mouseleave', () => {
      console.log(`FAQ question ${index + 1} hover out`);
      gsap.to(question, {
        backgroundColor: 'transparent',
        paddingLeft: '0px',
        duration: 0.3,
        ease: 'power2.out'
      });
    });
  });
}