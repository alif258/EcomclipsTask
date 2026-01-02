document.addEventListener('DOMContentLoaded', () => {
    const caseStudySection = document.querySelector('.case-study');
    const mainContainer = document.querySelector('.case-study-main-container');
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    const cards = document.querySelectorAll('.case-study-container');
    
    if (!caseStudySection || !mainContainer || !carouselWrapper || cards.length === 0) return;

    const getCardWidth = () => {
        return cards[0].offsetWidth + 20; 
    };
    
    const totalCards = cards.length;
    
    function updateCarouselPosition() {
        const cardWidth = getCardWidth();
        const sectionTop = caseStudySection.offsetTop;
        const sectionHeight = caseStudySection.offsetHeight;
        const scrollPosition = window.pageYOffset;
        
        const startScroll = sectionTop;
        const endScroll = sectionTop + sectionHeight - window.innerHeight;
        
        if (scrollPosition >= startScroll && scrollPosition <= endScroll) {
            const scrollProgress = (scrollPosition - startScroll) / (endScroll - startScroll);
            
            const maxTranslate = (totalCards - 1) * cardWidth;
            const translateX = -(scrollProgress * maxTranslate);
            
            mainContainer.style.transform = `translateX(${translateX}px)`;
        } else if (scrollPosition < startScroll) {
            mainContainer.style.transform = 'translateX(0px)';
        } else if (scrollPosition > endScroll) {
            const maxTranslate = (totalCards - 1) * cardWidth;
            mainContainer.style.transform = `translateX(-${maxTranslate}px)`;
        }
    }

    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateCarouselPosition();
                ticking = false;
            });
            ticking = true;
        }
    });

    updateCarouselPosition();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            updateCarouselPosition();
        }, 100);
    });

    const statNumbers = document.querySelectorAll('.growth-percentage h2');
    statNumbers.forEach(stat => {
        stat.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        stat.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

});
