import './styles.css';
import { BlockCreator } from './components/BlockCreator';
import { CalcBtns } from './components/CalcBtns';
import { ThemeToggle } from './components/ThemeToggle';

const calculator = BlockCreator('', ['calculator']);

const operandLine = BlockCreator('', ['operand-line']);
calculator.appendChild(operandLine);

const inputLine = BlockCreator('', ['input-line']);
calculator.appendChild(inputLine);

const previousNumber = BlockCreator('', ['previous-number']);
calculator.appendChild(previousNumber);

const calcBtns = CalcBtns(inputLine, operandLine, previousNumber);
calculator.appendChild(calcBtns);

const themeToggle = ThemeToggle(calculator, operandLine, previousNumber);
document.body.appendChild(themeToggle);

document.body.appendChild(calculator);
