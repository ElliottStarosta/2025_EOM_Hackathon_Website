import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

document.querySelectorAll('header ul li').forEach(menuItem => {
  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let animating = false;
 
  const updatePosition = () => {
    const dx = targetX - currentX;
    const dy = targetY - currentY;
   
    currentX += dx * 0.15;
    currentY += dy * 0.15;
   
    const angleX = (currentY / -20).toFixed(2);
    const angleY = (currentX / 20).toFixed(2);
   
    menuItem.style.transform = `
      translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)
      rotateX(${angleX}deg)
      rotateY(${angleY}deg)
    `;
   
    if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
      requestAnimationFrame(updatePosition);
    } else {
      animating = false;
    }
  };


  menuItem.addEventListener('mousemove', (e) => {
    const bounds = menuItem.getBoundingClientRect();
    targetX = (e.clientX - bounds.left - bounds.width/2) * 0.3;
    targetY = (e.clientY - bounds.top - bounds.height/2) * 0.3;
   
    // Update gradient position
    menuItem.style.setProperty('--x', `${e.clientX - bounds.left}px`);
    menuItem.style.setProperty('--y', `${e.clientY - bounds.top}px`);
   
    if (!animating) {
      animating = true;
      requestAnimationFrame(updatePosition);
    }
  });


  menuItem.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
   
    gsap.to(menuItem, {
      duration: 1.2,
      ease: "elastic.out(1, 0.5)",
      x: 0,
      y: 0,
      rotationX: 0,
      rotationY: 0
    });
   
    menuItem.style.removeProperty('--x');
    menuItem.style.removeProperty('--y');
  });
});


