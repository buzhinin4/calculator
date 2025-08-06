# Calculator App

## Task

[docs.google.com/document/d/1zpXXeSae-BlcxPKgw3DhxZA92cspVailrPYoaXSYrW8/edit?tab=t.0](#)

## How to Run the App

### Prerequisites

- Node.js v16+
- Yarn/npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/buzhinin4/calculator
   ```
2. Install dependencies:
   ```bash
   yarn install
   ```
   or
   ```bash
   npm install
   ```

### Development

Start dev server (with hot reload):

```bash
yarn start
```

or

```bash
npm run start
```

App will be available at: `http://localhost:3000`

### Production Build

```bash
yarn build
```

or

```bash
npm run build
```

Compiled files will be in `/dist` folder.

## Project Structure

```
src/
├── components/           # Vanilla JS UI components
│   ├── BlockCreator.js   # The component of the creation of the block
│   ├── CalcBtns.js       # Calculator buttons
│   ├── ClearBtn.js       # Clear button
│   ├── NumberBtn.js      # Number button
│   ├── OperandBtn.js     # Operand button
│   ├── SignBtn.js        # Sign button
│   └── ThemeChanger.js   # Theme сhanger
├── tools/                # Utility functions
│   └── calc.js           # Calculation logic
├── styles.html           # Global styles
├── index.html            # HTML template
└── index.js              # Main application entry point
```

## Tech Stack

- Webpack 5 (with Babel for transpilation)
- ESLint (Airbnb config + Prettier)
- Yarn for package management
