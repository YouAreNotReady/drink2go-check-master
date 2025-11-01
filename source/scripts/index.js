const sliderNode = document.getElementById('no-ui-slider');
const valueNode = document.querySelector('.effect-level__value');
let currentSliderValue = 0;

noUiSlider.create(sliderNode, {
    start: [0, 900],
    connect: true,
    range: {
        'min': 0,
        'max': 1000
    }
});

sliderNode.noUiSlider.on('update', () => {
  currentSliderValue = sliderNode.noUiSlider.get();
  valueNode.value = currentSliderValue;
});
