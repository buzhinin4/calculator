import { BlockCreator } from './BlockCreator';

export function NumberBtn(content, inputLine) {
  const numberBtn = BlockCreator(content, ['number-btn', 'btn']);

  numberBtn.addEventListener('click', function () {
    if (content === ',' || content === '.') {
      if (inputLine.textContent.includes(',')) {
        alert('Введенное число является дробным');
        return;
      }
      if (inputLine.textContent === '') {
        inputLine.textContent = '0,';
        return;
      }
    }

    inputLine.textContent += content;
  });

  return numberBtn;
}
