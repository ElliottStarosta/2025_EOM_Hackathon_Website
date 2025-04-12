// Updated JavaScript
document.querySelectorAll('.team-member').forEach(member => {
  member.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    const wasActive = member.classList.contains('active');
    
    // Close all cards first
    document.querySelectorAll('.team-member').forEach(other => {
      other.classList.remove('active');
    });
    
    // Open clicked card if it wasn't active
    if (!wasActive) {
      member.classList.add('active');
    }

    // Close when clicking outside
    const closeCard = (event) => {
      if (!member.contains(event.target)) {
        member.classList.remove('active');
        document.removeEventListener('click', closeCard);
      }
    };
    
    if (!wasActive) {
      setTimeout(() => document.addEventListener('click', closeCard), 10);
    }
  });
});