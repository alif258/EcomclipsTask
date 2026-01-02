function handleStickyCards() {
            const cards = document.querySelectorAll('.sticky-card');
            
            cards.forEach((card, index) => {
                const rect = card.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                // Show card when it's in viewport (add visible class)
                if (rect.top < windowHeight * 0.75) {
                    card.classList.add('visible');
                }
                
                // Only apply shrink effect to visible cards
                if (card.classList.contains('visible')) {
                    // Shrink previous cards when new card comes in
                    if (index < cards.length - 1) {
                        const nextCard = cards[index + 1];
                        const nextRect = nextCard.getBoundingClientRect();
                        
                        if (nextRect.top < windowHeight * 0.8) {
                            const shrinkAmount = Math.max(0, Math.min(1, (windowHeight * 0.8 - nextRect.top) / 200));
                            const scale = 1 - (shrinkAmount * 0.05);
                            const opacity = 1 - (shrinkAmount * 0.2);
                            
                            card.style.transform = `scale(${scale})`;
                            card.style.opacity = opacity;
                        } else {
                            card.style.transform = 'scale(1)';
                            card.style.opacity = '1';
                        }
                    }
                }
            });
        }

        // Smooth scroll effect
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleStickyCards();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Initial call
        handleStickyCards();

        // Prevent link default behavior for demo (Remove this in production)
        document.querySelectorAll('.card-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                alert('View Details clicked! Replace href="#" with your actual link.');
            });
        });