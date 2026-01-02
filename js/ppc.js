const contentBlocks = document.querySelectorAll('.content-block');
const displayImage = document.getElementById('dynamic-image');
const scrollContainer = document.querySelector('.content-column');

// Determine if we're on desktop (where content-column scrolls) or mobile (where window scrolls)
const isDesktop = () => window.innerWidth >= 1024;

let observer;

function initObserver() {
  // Disconnect existing observer if any
  if (observer) {
    observer.disconnect();
  }

  const options = {
    root: isDesktop() ? scrollContainer : null, // null means viewport on mobile
    rootMargin: '-20% 0px -20% 0px', // Trigger when element is in middle 60% of viewport
    threshold: [0, 0.5, 1]
  };

  observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
        const newImgSrc = entry.target.getAttribute('data-img');
        
        // Avoid unnecessary changes
        if (displayImage.src.includes(newImgSrc)) return;

        displayImage.style.opacity = 0;
        
        setTimeout(() => {
          displayImage.src = newImgSrc;
          displayImage.style.opacity = 1;
        }, 300);
      }
    });
  }, options);

  contentBlocks.forEach(block => observer.observe(block));
}

// Initialize observer
initObserver();

// Reinitialize on resize (debounced)
let resizeTimeout;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    initObserver();
  }, 250);
});