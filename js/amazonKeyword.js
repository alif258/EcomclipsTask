const steps = document.querySelectorAll('.timeline-step');
const images = document.querySelectorAll('.feature-visual img');

steps.forEach((step, index) => {
  const clickableItems = [step.querySelector('.dot'), step.querySelector('.step-title')];

  clickableItems.forEach(item => {
    item.addEventListener('click', () => {
      if (step.classList.contains('active'))
        return;

      steps.forEach(s => s.classList.remove('active'));
      images.forEach(img => img.classList.remove('active-img'));

      step.classList.add('active');
      images[index].classList.add('active-img');
    });
  });
});