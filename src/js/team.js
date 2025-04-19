// Import GSAP
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", function() {
  // Initialize Team Section
  initTeamSection();
});

function initTeamSection() {
  const teamSection = document.querySelector(".team-section");
  if (!teamSection) return;
  
  const teamMembers = document.querySelectorAll(".team-member");
  const membersList = document.querySelector(".team-members");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  const indicatorDots = document.querySelector(".indicator-dots");
  
  let currentSlide = 0;
  let slidesPerView = getSlidesPerView();
  let totalSlides = Math.ceil(teamMembers.length / slidesPerView);
  let isAnimating = false;
  
  // Create indicator dots
  createIndicatorDots();
  
  // Initialize scroll animations
  initScrollAnimations();

  
  // Add event listeners
  window.addEventListener("resize", handleResize);
  prevBtn.addEventListener("click", goToPrevSlide);
  nextBtn.addEventListener("click", goToNextSlide);
  
  // Close member info when clicking outside
  document.addEventListener("click", function(e) {
    // Check if click is outside member info
    const clickedMemberInfo = e.target.closest(".member-info");
    const clickedMemberIcon = e.target.closest(".member-icon");
    
    if (!clickedMemberInfo && !clickedMemberIcon) {
      // Close all open members
      document.querySelectorAll(".team-member.active").forEach(member => {
        closeInfoWithAnimation(member);
      });
    }
  });
  
  // Initialize team members
  teamMembers.forEach((member, index) => {
    // Set member data attributes for retrieval
    const memberIcon = member.querySelector(".member-icon");
    memberIcon.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent document click from triggering
      toggleMemberInfo(member, index);
    });
    
    // Add close button functionality for member info
    const memberInfo = member.querySelector(".member-info");
    memberInfo.addEventListener("click", (e) => {
      e.stopPropagation(); // Prevent document click bubbling
    });
    
    // Add staggered animation
    gsap.set(member, {
      opacity: 0,
      y: 30
    });
  });
  
  // Set initial state for carousel
  updateCarouselState();
  updateMemberVisibility();
  
  /**
   * Handle window resize
   */
  function handleResize() {
    const newSlidesPerView = getSlidesPerView();
    
    if (newSlidesPerView !== slidesPerView) {
      slidesPerView = newSlidesPerView;
      totalSlides = Math.ceil(teamMembers.length / slidesPerView);
      
      // Reset active member
      document.querySelectorAll(".team-member.active").forEach(m => {
        closeInfoWithAnimation(m);
      });
      
      // Update carousel and indicators
      currentSlide = 0;
      updateCarouselState();
      createIndicatorDots();
      updateMemberVisibility();
    }
  }
  /**
 * Update visibility of team members based on current slide
 */
function updateMemberVisibility() {
  const slidesPerView = getSlidesPerView();
  
  teamMembers.forEach((member, index) => {
    // Calculate if this member should be visible in the current slide
    const slideIndex = Math.floor(index / slidesPerView);
    const isVisible = slideIndex === currentSlide;
    
    // If it's not in the current visible group, hide it completely
    if (!isVisible && !member.classList.contains('active')) {
      member.style.visibility = 'hidden';
      member.style.opacity = '0';
    } else {
      member.style.visibility = 'visible';
      member.style.opacity = '1';
    }
  });
}
  
/**
 * Initialize scroll animations
 */
function initScrollAnimations() {
  // Animate section title and subtitle
  const sectionTitle = teamSection.querySelector(".section-title");
  const sectionSubtitle = teamSection.querySelector(".section-subtitle");
  const carouselControls = teamSection.querySelectorAll(".carousel-control");
  
  ScrollTrigger.create({
    trigger: teamSection,
    start: "top 75%",
    onEnter: () => {
      gsap.to(sectionTitle, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out"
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
        ease: 'power2.out'
      });
      
      gsap.to(sectionSubtitle, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: 0.1,
        ease: "power2.out"
      });
      
      gsap.to(carouselControls, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.2,
        ease: "power2.out"
      });
      
      // Animate team members with stagger
      gsap.to(teamMembers, {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.1,
        delay: 0.3,
        ease: "power2.out"
      });
      
      // Animate indicator dots with a stagger effect
      animateIndicatorDotsEntry();
    },
    once: true
  });
}

/**
 * Animate indicator dots entry
 */
function animateIndicatorDotsEntry() {
  const dots = document.querySelectorAll(".indicator-dot");
  
  // Set initial state
  gsap.set(dots, {
    opacity: 0,
    scale: 0.5,
    y: 10
  });
  
  // Animate dots appearing with a stagger
  gsap.to(dots, {
    opacity: 1,
    scale: 1,
    y: 0,
    duration: 0.4,
    stagger: 0.08,
    delay: 0.5, // Start after team members animation
    ease: "back.out(1.7)"
  });
}

/**
 * Create indicator dots
 */
function createIndicatorDots() {
  indicatorDots.innerHTML = "";
  
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("indicator-dot");
    
    if (i === currentSlide) {
      dot.classList.add("active");
    }
    
    dot.addEventListener("click", () => {
      if (isAnimating || i === currentSlide) return;
      
      // Animate the dot when clicked
      gsap.fromTo(dot, 
        { scale: 1 },
        { 
          scale: 1.2, 
          duration: 0.2, 
          ease: "power2.out",
          onComplete: () => {
            gsap.to(dot, { 
              scale: 1, 
              duration: 0.2, 
              ease: "power2.in" 
            });
          }
        }
      );
      
      currentSlide = i;
      updateCarouselState();
      animateCarousel();
    });
    
    indicatorDots.appendChild(dot);
  }
  
  // Don't animate here - we'll animate when scrolled into view
}

/**
 * Update active indicator
 */
function updateActiveIndicator() {
  const dots = document.querySelectorAll(".indicator-dot");
  
  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      // Animate active dot
      if (!dot.classList.contains("active")) {
        dot.classList.add("active");
        
        // Scale up animation
        gsap.fromTo(dot, 
          { scale: 1 },
          { 
            scale: 1.2, 
            duration: 0.2, 
            ease: "power2.out",
            onComplete: () => {
              gsap.to(dot, { 
                scale: 1, 
                duration: 0.2, 
                ease: "power2.in" 
              });
            }
          }
        );
      }
    } else {
      // If removing active class, add a quick shrink animation
      if (dot.classList.contains("active")) {
        // Quick shrink before removing class
        gsap.to(dot, {
          scale: 0.9,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            dot.classList.remove("active");
            gsap.to(dot, { scale: 1, duration: 0.2 });
          }
        });
      } else {
        dot.classList.remove("active");
      }
    }
  });
}
  
  /**
   * Toggle member info panel
   */
  function toggleMemberInfo(member, index) {
    const isActive = member.classList.contains("active");
    
    // Close any open member info
    document.querySelectorAll(".team-member.active").forEach(m => {
      if (m !== member) {
        closeInfoWithAnimation(m);
      }
    });
    
    if (isActive) {
      closeInfoWithAnimation(member);
    } else {
      openInfoWithAnimation(member);
    }
  }
  
  /**
   * Open member info with animation
   */
  /**
 * Open member info with animation
 */
function openInfoWithAnimation(member) {
  const memberIcon = member.querySelector(".member-icon");
  const memberInfo = member.querySelector(".member-info");
  
  // Get inner text elements for animation
  const memberName = memberInfo.querySelector(".member-name");
  const memberRole = memberInfo.querySelector(".member-role");
  const memberBio = memberInfo.querySelector(".member-bio");
  const memberSocials = memberInfo.querySelector(".member-socials");
  
  // Set initial state for inner elements
  gsap.set([memberName, memberRole, memberBio, memberSocials], { 
    opacity: 0, 
    y: 15 
  });
  
  gsap.set(member, { zIndex: 30 });
  
  // Timeline for smooth animation
  const tl = gsap.timeline({
    onStart: () => {
      // Set active class at start of animation
      member.classList.add("active");
    }
  });
  
  // Animate icon scaling down and fading out
  tl.to(memberIcon, {
    scale: 0,
    opacity: 0,
    duration: 0.3,
    ease: "power2.in"
  });
  
  // Animate info panel appearing
  tl.fromTo(memberInfo, 
    {
      opacity: 0,
      scale: 0.8
    },
    {
      opacity: 1,
      scale: 1,
      duration: 0.4,
      ease: "back.out(1.7)"
    }, 
    "-=0.1" // Slight overlap for smoother transition
  );
  
  // Staggered animation for the inner text elements
  tl.to([memberName, memberRole, memberBio, memberSocials], {
    opacity: 1,
    y: 0,
    duration: 0.3,
    stagger: 0.08,
    ease: "power2.out"
  }, "-=0.1");
}
  
  /**
   * Close member info with animation
   */
  function closeInfoWithAnimation(member) {
    const memberIcon = member.querySelector(".member-icon");
    const memberInfo = member.querySelector(".member-info");
    
    // Timeline for smooth animation
    const tl = gsap.timeline({
      onComplete: () => {
        // Remove active class at end of animation
        member.classList.remove("active");
        gsap.set(member, { zIndex: 1 });
      }
    });
    
    // Animate info panel disappearing
    tl.to(memberInfo, {
      opacity: 0,
      scale: 0.8,
      duration: 0.3,
      ease: "power2.in"
    });
    
    // Animate icon scaling back up and fading in
    tl.to(memberIcon, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      ease: "back.out(1.5)"
    }, "-=0.1"); // Slight overlap for smoother transition
  }
  
  /**
   * Go to previous slide
   */
  function goToPrevSlide() {
    if (isAnimating || currentSlide === 0) return;
    
    currentSlide--;
    updateCarouselState();
    
    // Animate carousel
    animateCarousel();
  }
  
  /**
   * Go to next slide
   */
  function goToNextSlide() {
    if (isAnimating || currentSlide >= totalSlides - 1) return;
    
    currentSlide++;
    updateCarouselState();
    
    // Animate carousel
    animateCarousel();
  }
  
  /**
   * Animate carousel transition
   */
  function animateCarousel() {
    isAnimating = true;
    
    // Close any open member info
    document.querySelectorAll(".team-member.active").forEach(member => {
      closeInfoWithAnimation(member);
    });
    
    // Calculate translation value
    const slideWidth = teamMembers[0].offsetWidth;
    const translateX = -currentSlide * slideWidth * slidesPerView;
    
    gsap.to(membersList, {
      x: translateX,
      duration: 0.6,
      ease: "power2.out",
      onComplete: () => {
        isAnimating = false;
        updateActiveIndicator();
        updateMemberVisibility();
      }
    });
  }

  /**
   * Update carousel state
   */
  function updateCarouselState() {
    // Update button states
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide >= totalSlides - 1;
    
    prevBtn.style.opacity = prevBtn.disabled ? 0.5 : 1;
    nextBtn.style.opacity = nextBtn.disabled ? 0.5 : 1;
    
    // Update active indicator
    updateActiveIndicator();
  }
  
  /**
 * Create indicator dots
 */
function createIndicatorDots() {
  indicatorDots.innerHTML = "";
  
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("div");
    dot.classList.add("indicator-dot");
    
    // Set initial state for animation
    gsap.set(dot, {
      opacity: 0,
      scale: 0.5
    });
    
    if (i === currentSlide) {
      dot.classList.add("active");
    }
    
    dot.addEventListener("click", () => {
      if (isAnimating || i === currentSlide) return;
      
      currentSlide = i;
      updateCarouselState();
      animateCarousel();
    });
    
    indicatorDots.appendChild(dot);
    
    // Animate dot appearing with a stagger effect
    gsap.to(dot, {
      opacity: 1,
      scale: 1,
      duration: 0.3,
      delay: 0.05 * i, // Stagger based on index
      ease: "back.out(1.7)"
    });
  }
}

/**
 * Update active indicator
 */
function updateActiveIndicator() {
  const dots = document.querySelectorAll(".indicator-dot");
  
  dots.forEach((dot, index) => {
    if (index === currentSlide) {
      // Animate active dot
      if (!dot.classList.contains("active")) {
        dot.classList.add("active");
        
        // Scale up animation
        gsap.fromTo(dot, 
          { scale: 1 },
          { 
            scale: 1.2, 
            duration: 0.2, 
            ease: "power2.out",
            onComplete: () => {
              gsap.to(dot, { 
                scale: 1, 
                duration: 0.2, 
                ease: "power2.in" 
              });
            }
          }
        );

        // Width animation happens via CSS transition from the .active class
      }
    } else {
      // If removing active class, add a quick shrink animation
      if (dot.classList.contains("active")) {
        // Quick shrink before removing class
        gsap.to(dot, {
          scale: 0.9,
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            dot.classList.remove("active");
            gsap.to(dot, { scale: 1, duration: 0.2 });
          }
        });
      } else {
        dot.classList.remove("active");
      }
    }
  });
}
  
  /**
   * Get slides per view based on screen width
   */
  function getSlidesPerView() {
    const width = window.innerWidth;
    
    if (width <= 576) return 1;
    if (width <= 768) return 2;
    if (width <= 992) return 3;
    if (width <= 1200) return 4;
    return 5;
  }
}