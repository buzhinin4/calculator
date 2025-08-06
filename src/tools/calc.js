export function calc(a, b, op) {
  switch (op) {
    case '%':
      return (a * b) / 100;
    case '/':
      return a / b;
    case '*':
      return a * b;
    case '-':
      return a - b;
    case '+':
      return a + b;
  }
}
