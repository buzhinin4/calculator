import { BlockCreator } from './BlockCreator';

export function ClearBtn(inputLine, operandLine, previousNumber) {
  let clearBtn = BlockCreator('AC', ['second-primary-btn', 'btn']);

  clearBtn.addEventListener('click', function () {
    if (inputLine.textContent) {
      inputLine.textContent = '';
    } else {
      inputLine.textContent = '';
      operandLine.textContent = '';
      previousNumber.textContent = '';
    }
  });

  return clearBtn;
}
