# UI Components - Buttons Collection (Part 2)

![UI Components Banner](https://via.placeholder.com/1200x300.png?text=UI+Components+-+Buttons+Collection)

## 📋 Overview

This project is a comprehensive collection of modern, reusable UI button components built with HTML, SCSS, and JavaScript. It features various button types including toggle switches, hamburger menus, and theme toggles with smooth animations and transitions.

## 🚀 Features

- **Multiple Button Categories:**

  - Toggle Buttons (15+ variations)
  - Hamburger Menu Buttons (12+ styles)
  - Theme Toggle Buttons (dark/light mode)
  - Checkbox Buttons
  - Radio Buttons
  - State Buttons
  - Scroll Down Buttons

- **Modern Design Principles:**

  - Accessible with proper ARIA attributes
  - Responsive and mobile-friendly
  - Clean animations and transitions
  - BEM methodology for CSS organization

- **Developer Friendly:**
  - Modular SCSS architecture
  - Comprehensive utility functions
  - Easy to customize and extend
  - Well-documented code

## 🔧 Technologies Used

- HTML5
- SCSS/CSS3
- JavaScript (ES6+)
- Vite (Build tool)
- PNPM (Package manager)

## 🏗️ Project Structure

```
src/
├── assets/                # Static assets (images, audio)
├── css/                   # Global CSS styles
├── js/                    # JavaScript functionality
│   ├── projects/          # Component-specific JS
│   │   ├── hamburger/     # Hamburger button functionality
│   │   ├── theme-toggle/  # Theme toggle functionality
│   │   └── toggle/        # Toggle button functionality
│   └── utils.js           # Utility functions
└── sass/                  # SCSS styles
    ├── Abstracts/         # Variables, mixins, functions
    └── Projects/          # Component-specific styles
        ├── checkbox/      # Checkbox button styles
        ├── hamburger/     # Hamburger button styles
        ├── radio/         # Radio button styles
        ├── theme-toggle/  # Theme toggle styles
        └── toggle/        # Toggle button styles
```

## 📥 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd UI-Components/Primary/Buttons/Buttons__Part-2
```

2. Install dependencies:

```bash
pnpm install
```

3. Start the development server:

```bash
pnpm dev
```

4. Build for production:

```bash
pnpm build
```

## 🎮 Usage

### Toggle Buttons

Toggle buttons are used to quickly switch between two states:

```html
<div class="toggleBtn1">
  <div class="bg">
    <label
      class="toggleBtn1__label"
      for="toggleBtn1__input"
    >
      <input
        type="checkbox"
        name="toggleBtn1__input"
        id="toggleBtn1__input"
        class="toggleBtn1__input"
      />
      <div class="toggleBtn1__fill"></div>
    </label>
  </div>
</div>
```

### Hamburger Buttons

Hamburger buttons are used for toggling navigation menus:

```html
<div class="hamburgerBtn1">
  <div class="bg">
    <button
      class="hamburgerBtn1__btn"
      aria-expanded="false"
    >
      <div class="hamburgerBtn1__btn-burger"></div>
    </button>
  </div>
</div>
```

### Theme Toggle Buttons

Theme toggle buttons are used to switch between light and dark themes:

```html
<div class="themeToggleBtn1">
  <div class="bg">
    <button class="themeToggleBtn1__btn">
      <svg class="themeToggleBtn1__icon themeToggleBtn1__icon--light">
        <!-- Light theme icon SVG -->
      </svg>
      <svg class="themeToggleBtn1__icon themeToggleBtn1__icon--dark">
        <!-- Dark theme icon SVG -->
      </svg>
    </button>
  </div>
</div>
```

## 🎨 Customization

Each button component is built with SCSS variables that make customization easy:

```scss
.toggleBtn1 {
  $total-width: 9rem; // Adjust the width
  $total-height: 4.5rem; // Adjust the height
  $clr-bg: #ddd; // Background color
  $clr-primary: #009578; // Primary color

  // ...rest of the styles
}
```

## 🌟 Examples

Visit the demo page to see all button components in action:

```
pnpm dev
```

Then open your browser to the localhost URL provided by Vite.

## 📚 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

- **Your Name** - [Your GitHub Profile](https://github.com/yourusername)

## 🙏 Acknowledgments

- Inspiration from various UI libraries and frameworks
- The open source community for continuous inspiration

## Tooling (collection starter 1.0.0)

Migrated on 2026-10-10 to Node 24.x, pnpm 10.34.6 and Vite 8.
Run commands from this directory:

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm preview
```

`pnpm check` checks JavaScript/JSON, formatting and the production build.
Use `pnpm lint:fix` / `pnpm format` to apply fixes. Deploy the contents of `dist/`.
The project's own demonstrations, selectors and assets are retained.
Follow the repository [code style](../../../../../.claude/context/CODE_STYLE.md) and root `CLAUDE.md`.
