import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

// Create a namespaced schedule module to avoid conflicts with team animations
const HackathonSchedule = (function() {
  // Local GSAP references to avoid global conflicts
  let scheduleTimeline = null;
  let scheduleTriggers = [];
  
  function init() {
    // Only run if the schedule section exists
    const scheduleSection = document.querySelector('.schedule-section');
    if (!scheduleSection) return;
    
    // Elements
    const dayTabs = document.querySelectorAll('.day-tab');
    const daySchedules = document.querySelectorAll('.day-schedule');
    const indicator = document.querySelector('.timeline-indicator');
    
    // Initialize the first day as active with animation
    animateSchedule(document.querySelector('.day-schedule.active'));
    
    // Tab click events
    dayTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        // Clear any active animations first
        clearActiveAnimations();
        
        // Update tab active state
        dayTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Move indicator
        const tabWidth = tab.offsetWidth;
        const tabLeft = tab.offsetLeft;
        gsap.to(indicator, {
          x: tabLeft,
          width: tabWidth,
          duration: 0.5,
          ease: "power3.out"
        });
        
        // Update schedule display
        const targetDay = tab.getAttribute('data-day');
        const targetSchedule = document.getElementById(`day-${targetDay}`);
        
        // Create a container timeline for smoother transitions
        const switchTimeline = gsap.timeline();
        
        // Get current active schedule
        const currentSchedule = document.querySelector('.day-schedule.active');
        
        if (currentSchedule) {
          // Fade out current schedule
          switchTimeline.to(currentSchedule, {
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
            onComplete: () => {
              currentSchedule.classList.remove('active');
              // Important: Reset the y position to prevent layout shift
              gsap.set(currentSchedule, { y: 0 });
            }
          });
        }
        
        // Show selected schedule with animation (in the same timeline)
        switchTimeline.add(() => {
          targetSchedule.classList.add('active');
          // Start with opacity 0 but y position at 0 to prevent layout shift
          gsap.set(targetSchedule, { opacity: 0, y: 0 });
          
          // Now animate it in
          animateSchedule(targetSchedule);
        });
      });
    });
    
    // Initialize the indicator position
    initIndicator();
    
    // Initialize scroll animations - but only for this section
    initScrollAnimation();
    
    // Setup event card hover effects
    setupCardHoverEffects();
    
    // Handle window resize
    window.addEventListener('resize', initIndicator);
  }
  
  // Clear active animations to prevent conflicts
  function clearActiveAnimations() {
    if (scheduleTimeline) {
      scheduleTimeline.kill();
      scheduleTimeline = null;
    }
    
    // Reset any in-progress animations within the schedule section
    gsap.set('.schedule-section .timeline-event', { clearProps: "all" });
  }
  
  // Initialize the indicator position
  function initIndicator() {
    const activeTab = document.querySelector('.day-tab.active');
    if (activeTab) {
      const tabWidth = activeTab.offsetWidth;
      const tabLeft = activeTab.offsetLeft;
      gsap.set(document.querySelector('.timeline-indicator'), {
        x: tabLeft,
        width: tabWidth
      });
    }
  }
  
  // Animate timeline events
  function animateSchedule(scheduleElement) {
    if (!scheduleElement) return;
    
    // Create a new timeline for this schedule
    scheduleTimeline = gsap.timeline({ id: "scheduleTimeline" });
    
    // Add schedule fade-in to timeline (without moving y position)
    scheduleTimeline.to(scheduleElement, {
      opacity: 1,
      duration: 0.5,
      ease: "power2.out"
    });
    
    // Add staggered events animation to timeline with x movement only
    const events = scheduleElement.querySelectorAll('.timeline-event');
    scheduleTimeline.fromTo(events, 
      { opacity: 0, x: -20 },
      {
        opacity: 1,
        x: 0,
        duration: 0.5,
        stagger: 0.15,
        ease: "power2.out"
      },
      "-=0.3" // Overlap with previous animation
    );
  }
  
  // Animate section on scroll - with unique identifiers
  function initScrollAnimation() {
    // Make sure we clean up any existing triggers for this section
    cleanupScrollTriggers();

    const cardsScrollTrigger = ScrollTrigger.create({
      trigger: '.schedule-section .day-schedule.active',
      start: 'top 80%',
      id: 'schedule-cards-trigger',
      onEnter: () => {
        const activeEvents = document.querySelectorAll('.day-schedule.active .timeline-event');
        gsap.fromTo(activeEvents,
          { opacity: 0, x: -20 },
          {
            opacity: 1,
            x: 0,
            duration: 0.5,
            stagger: 0.15,
            ease: "power2.out"
          }
        );
      },
      once: true
    });

    const scheduleTitleTrigger = ScrollTrigger.create({
      trigger: '.schedule-section',
      start: 'top 70%',
      id: 'section-title-about-trigger',
      onEnter: () => {
        gsap.to('.section-title-about', {
          x: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out'
        });
      },
      once: true
    });
    
    // Create new triggers with unique IDs
    const scheduleTrigger1 = ScrollTrigger.create({
      trigger: '.schedule-section',
      start: 'top 80%',
      id: 'schedule-title-trigger',
      onEnter: () => {
        gsap.from('.schedule-section .section-title', {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out"
        });
      },
      once: true
    });
    
    const scheduleTrigger2 = ScrollTrigger.create({
      trigger: '.schedule-section',
      start: 'top 70%',
      id: 'schedule-nav-trigger',
      onEnter: () => {
        gsap.from('.schedule-section .timeline-navigation', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out"
        });
      },
      once: true
    });
    
    // Store triggers for cleanup
    scheduleTriggers.push(scheduleTitleTrigger, scheduleTrigger1, scheduleTrigger2, cardsScrollTrigger);
  }
  
  // Clean up scroll triggers to prevent conflicts
  function cleanupScrollTriggers() {
    scheduleTriggers.forEach(trigger => {
      if (trigger) trigger.kill();
    });
    scheduleTriggers = [];
  }
  
  // Setup card hover effects
  function setupCardHoverEffects() {
    document.querySelectorAll('.schedule-section .event-card').forEach(card => {
      // Create a unique timeline for each card
      const hoverTimeline = gsap.timeline({ paused: true, id: `card-hover-${Math.random()}` });
      
      hoverTimeline.to(card, {
        scale: 1.03,
        boxShadow: "0 15px 35px rgba(0, 0, 0, 0.2)",
        duration: 0.3
      });
      
      // Play/reverse the timeline on hover
      card.addEventListener('mouseenter', () => hoverTimeline.play());
      card.addEventListener('mouseleave', () => hoverTimeline.reverse());
    });
  }
  
  // Clean up all animations and listeners
  function destroy() {
    // Kill active timeline
    if (scheduleTimeline) {
      scheduleTimeline.kill();
      scheduleTimeline = null;
    }
    
    // Kill scroll triggers
    cleanupScrollTriggers();
    
    // Remove window event listener
    window.removeEventListener('resize', initIndicator);
  }
  
  // Public API
  return {
    init: init,
    destroy: destroy
  };
})();

// Initialize the schedule when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Initialize the schedule component
  HackathonSchedule.init();
  
  // Handle cleanup when navigating away
  window.addEventListener('beforeunload', () => {
    HackathonSchedule.destroy();
  });
});