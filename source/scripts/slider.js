const slides = document.querySelectorAll('.hero__item');
const nextButton = document.querySelector('.slider-button-next');
const prevButton = document.querySelector('.slider-button-prev');
const sliderPaginationButtons = document.querySelectorAll('.slider__pagination-button');

let currentSlide = 0;

function showSlide(i) {
  slides.forEach(slide => slide.classList.remove('hero__item--is-shown'));
  sliderPaginationButtons.forEach(button => button.classList.remove('slider__pagination-button--is-selected'));
  slides[i].classList.add('hero__item--is-shown');
  sliderPaginationButtons[i].classList.add('slider__pagination-button--is-selected');
  currentSlide = i;
}

nextButton.addEventListener('click', () => {
  if (currentSlide === slides.length - 1) {
    return
  }
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
});

prevButton.addEventListener('click', () => {
  if (currentSlide === 0) {
    return
  }
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
});

sliderPaginationButtons.forEach((element, index) => {
  element.addEventListener('click', () => {
    showSlide(index);
});
})
