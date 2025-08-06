import { BlockCreator } from './BlockCreator';
import { calc } from './../tools/calc';

export function OperandBtn(content, inputLine, operandLine, previousNumber) {
  const operandBtn = BlockCreator(content, ['primary-btn', 'btn']);

  operandBtn.addEventListener('click', function () {
    if (content === '=') {
      if (!previousNumber.textContent || !inputLine.textContent) {
        alert('Введите оба числа для вычисления');
        return;
      }
      inputLine.textContent = calc(
        +previousNumber.textContent,
        +inputLine.textContent,
        operandLine.textContent,
      );
      operandLine.textContent = '';
      previousNumber.textContent = '';
    } else {
      if (previousNumber.textContent && operandLine.textContent && inputLine.textContent) {
        previousNumber.textContent = calc(
          +previousNumber.textContent,
          +inputLine.textContent,
          operandLine.textContent,
        );
      } else if (!previousNumber.textContent && inputLine.textContent) {
        previousNumber.textContent = inputLine.textContent;
      }
      inputLine.textContent = '';
      operandLine.textContent = content;
    }
  });

  return operandBtn;
}
