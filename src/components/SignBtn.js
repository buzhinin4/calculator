import { BlockCreator } from './BlockCreator';

export function SignBtn(inputLine) {
  let signBtn = BlockCreator('±', ['second-primary-btn', 'btn']);

  signBtn.addEventListener('click', function () {
    if (inputLine.textContent.at(0) === '-') {
      inputLine.textContent = inputLine.textContent.slice(1);
    } else {
      inputLine.textContent = '-' + inputLine.textContent;
    }
  });

  return signBtn;
}
