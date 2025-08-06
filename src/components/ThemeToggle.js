import { BlockCreator } from './BlockCreator';

export function ThemeToggle(calculator, operandLine, previousNumber) {
  let themeToggle = BlockCreator('AC', ['theme-toggle-btn', 'btn']);
  themeToggle.textContent = 'White theme';

  themeToggle.addEventListener('click', function () {
    if (themeToggle.classList.contains('white')) {
      themeToggle.textContent = 'White theme';
      calculator.style.color = 'white';
      calculator.style.backgroundColor = '#535353';
      operandLine.style.color = 'rgba(255, 255, 255, 0.7)';
      previousNumber.style.color = 'rgba(255, 255, 255, 0.7)';
      themeToggle.classList.remove('white');
      document.body.style.backgroundColor = 'white';
    } else {
      themeToggle.textContent = 'Default theme';
      calculator.style.color = 'black';
      calculator.style.backgroundColor = 'white';
      operandLine.style.color = 'rgba(0, 0, 0, 0.5)';
      previousNumber.style.color = 'rgba(0, 0, 0, 0.5)';
      themeToggle.classList.add('white');
      document.body.style.backgroundColor = 'black';
    }
  });

  return themeToggle;
}
