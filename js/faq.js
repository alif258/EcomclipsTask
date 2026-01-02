document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const currentContent = header.nextElementSibling;
        const currentItem = header.closest('.accordion-item');
        
        // Remove 'previous-active' class from all headers
        document.querySelectorAll('.accordion-header').forEach(h => {
            h.classList.remove('previous-active');
        });
        
        // Close all other accordions
        document.querySelectorAll('.accordion-header').forEach(otherHeader => {
            if (otherHeader !== header) {
                otherHeader.classList.remove('active');
                otherHeader.nextElementSibling.classList.remove('active');
            }
        });
        
        // Toggle current accordion
        header.classList.toggle('active');
        currentContent.classList.toggle('active');
        
        // If current accordion is now active, add 'previous-active' to the previous sibling
        if (header.classList.contains('active')) {
            const previousItem = currentItem.previousElementSibling;
            if (previousItem && previousItem.classList.contains('accordion-item')) {
                const previousHeader = previousItem.querySelector('.accordion-header');
                if (previousHeader) {
                    previousHeader.classList.add('previous-active');
                }
            }
        }
    });
});