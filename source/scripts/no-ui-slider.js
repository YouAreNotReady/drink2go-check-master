const sliderNode = document.getElementById('no-ui-slider');
const inputMin = document.querySelector('.no-ui-slider__input--min');
const inputMax = document.querySelector('.no-ui-slider__input--max');

noUiSlider.create(sliderNode, {
  start: [0, 900],
  step: 1,
  connect: true,
  range: {
    'min': 0,
    'max': 1000
  },
  format: {
    to: value => Math.round(value),
    from: value => Number(value)
  },
});

sliderNode.noUiSlider.on('update', (values, handle) => {
  if (handle === 0) {
    inputMin.value = values[0];
  } else {
    inputMax.value = values[1];
  }
});

[inputMin, inputMax].forEach((input) => {
  input.addEventListener('change', () => {
    let minValue = Number(inputMin.value);
    let maxValue = Number(inputMax.value);

    if (minValue > maxValue) [minValue, maxValue] = [maxValue, minValue];

    sliderNode.noUiSlider.set([minValue, maxValue]);
  });
});
