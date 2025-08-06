import { BlockCreator } from './BlockCreator';
import { ClearBtn } from './ClearBtn';
import { NumberBtn } from './NumberBtn';
import { OperandBtn } from './OperandBtn';
import { SignBtn } from './SignBtn';

export function CalcBtns(inputLine, operandLine, previousNumber) {
  const btns = BlockCreator('', ['btns']);

  const buttons = [
    { type: 'clear', text: 'AC' },
    { type: 'sign', text: '±' },
    { type: 'operand', text: '%' },
    { type: 'operand', text: '/' },
    { type: 'number', text: '7' },
    { type: 'number', text: '8' },
    { type: 'number', text: '9' },
    { type: 'operand', text: '*' },
    { type: 'number', text: '4' },
    { type: 'number', text: '5' },
    { type: 'number', text: '6' },
    { type: 'operand', text: '-' },
    { type: 'number', text: '1' },
    { type: 'number', text: '2' },
    { type: 'number', text: '3' },
    { type: 'operand', text: '+' },
    { type: 'number', text: '0' },
    { type: 'number', text: ',' },
    { type: 'operand', text: '=' },
  ];

  buttons.forEach((button) => {
    let btnElement;

    switch (button.type) {
      case 'clear':
        btnElement = ClearBtn(inputLine, operandLine, previousNumber);
        break;
      case 'sign':
        btnElement = SignBtn(inputLine);
        break;
      case 'operand':
        btnElement = OperandBtn(button.text, inputLine, operandLine, previousNumber);
        break;
      case 'number':
        btnElement = NumberBtn(button.text, inputLine);
        break;
    }
    btns.appendChild(btnElement);
  });

  return btns;
}
