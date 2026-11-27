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
├── app.js                 # Entry: global styles + every component
├── assets/                # Static assets (images, audio)
├── css/                   # normalize.css
├── components/
│   ├── base/              # BaseComponent class and display: contents rule
│   ├── toggle/            # toggle-btn-1 … toggle-btn-15
│   ├── theme-toggle/      # theme-toggle-btn-1 … theme-toggle-btn-4
│   ├── hamburger/         # hamburger-btn-1 … hamburger-btn-11 + hamburger-utils.js
│   ├── checkbox/          # checkbox-btn-1 … checkbox-btn-7
│   ├── radio/             # radio-btn-1 … radio-btn-6
│   ├── next-prev/         # next-prev-btn-1, next-prev-btn-2
│   ├── scroll-down/       # scroll-down-btn-1 (placeholder)
│   └── state/             # state-btn-1 (placeholder)
└── sass/
    └── Abstracts/         # Variables, mixins, functions, collection layout
```

## Web components version

Every demo is a custom element in `src/components/<category>/<demo-name>/` (HTML, SCSS and JS
together), following the same pattern as `Buttons__Part-1`. `index.html` keeps the `.project`
wrapper, title and `.bg` box; the element inside `.bg` renders the demo.
`components/base/` contains `BaseComponent`. Its constructor accepts the demo HTML; on connection
it inserts the markup and calls the class's optional `setup()` method. Unlike `BaseButton` in
Part 1 there is no `[data-label]` copying, because these demos are inputs, labels and icon
buttons with fixed text. The element has `display: contents`, so the demo stays a flex child of `.bg`.
Every demo declares its own named class, extends `BaseComponent` and calls `super(markup)`;
`defineComponent(tagName, ElementClass)` only registers it.
Only toggle 4 and 15, theme toggle 1 and the hamburgers have JS; it lives in `setup()` and queries
inside the element. The hamburgers that only flip `aria-expanded` share `hamburger/hamburger-utils.js`.
Component SCSS must `@use "@/sass/Abstracts/abstracts"` (tokens only), never the whole
`Abstracts` folder, which would re-emit the global CSS in every component.
`hamburger/_boilerplate.scss` and `toggle/_boilerplate.scss` are starting templates for new demos.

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
