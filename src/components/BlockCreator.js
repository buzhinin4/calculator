export function BlockCreator(content, classList) {
  const block = document.createElement('div');

  block.textContent = content;

  block.classList.add(...classList);

  return block;
}
