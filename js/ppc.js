document.addEventListener("DOMContentLoaded", () => {
    const contentBlocks = document.querySelectorAll('.content-block');
    const displayImage = document.getElementById('dynamic-image');
    const scrollContainer = document.querySelector('.content-column');

    const isDesktop = () => window.innerWidth >= 1024;

    function init() {
        if (isDesktop() && scrollContainer) {
            // --- LG: Advanced Scroll Logic ---
            const observerOptions = {
                root: scrollContainer,
                rootMargin: '-40% 0px -40% 0px', 
                threshold: 0.1 
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const newImgSrc = entry.target.getAttribute('data-img');
                        
                        contentBlocks.forEach(b => b.classList.remove('active'));
                        entry.target.classList.add('active');

                        if (displayImage.src.includes(newImgSrc)) return;

                        displayImage.style.opacity = 0;
                        setTimeout(() => {
                            displayImage.src = newImgSrc;
                            displayImage.style.opacity = 1;
                        }, 300);
                    }
                });
            }, observerOptions);

            contentBlocks.forEach(block => observer.observe(block));
        } else {
            contentBlocks.forEach(block => {
                const title = block.querySelector('h2');
                title.onclick = () => {
                    const isActive = block.classList.contains('active');
                    contentBlocks.forEach(b => b.classList.remove('active'));
                    if (!isActive) block.classList.add('active');
                };
            });
        }
    }

    init();

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            location.reload(); 
        }, 400);
    });
});