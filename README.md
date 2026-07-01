# VAK Learning Styles Self-Assessment

Discover your dominant learning style with this interactive self-assessment tool. Based on the Visual, Auditory, and Kinaesthetic (VAK) learning model, this application helps you understand how you absorb, process, and retain information most effectively.

This is a pure client-side web application built using vanilla HTML5, CSS3, and JavaScript, designed to be lightweight, modern, responsive, and highly accessible.

🔗 **Live Demo**: [vaklearningstyle.vercel.app](https://vaklearningstyle.vercel.app/)

![VAK Learning Styles Self-Assessment Homepage](screenshot.png)

---

## Key Features

- **30-Question Assessment**: Standardized VAK self-assessment questionnaire sourced from established educational materials.
- **Multilingual Support**: Fully localized in three languages:
  - English (EN)
  - Romanian (RO)
  - French (FR)
- **Interactive SVG Visualization**: Results are rendered dynamically using an interactive radial SVG graph, allowing you to visualize the balance between your learning styles.
- **Progress Auto-Save**: Quiz progress is automatically synchronized to `localStorage`. You can safely close your browser and resume from where you left off or start fresh at any time.
- **Dual Mode & Themes**:
  - Light and Dark modes with automatic detection of user system preferences.
  - Three hand-crafted color palettes: **Warm Nature**, **Ocean Breeze**, and **Lavender Mist**.
- **Listen (Text-to-Speech)**: Integrated speech synthesis allows auditory learners to listen to questions and options.
- **Tie Resolution**: Handles tied scores gracefully by presenting combined profiles (e.g., Visual-Auditory, Visual-Kinaesthetic, Auditory-Kinaesthetic, or Tri-modal) with tailored tips.
- **Progressive Web App (PWA)**: Fully installable on mobile and desktop devices. Offers offline support using service worker caching for seamless access without network connectivity.
- **Print Optimization**: A custom print stylesheet formats your final results into a professional, printable personal learning style dashboard.

---

## File Structure

```text
├── index.html         # Main UI structure and DOM elements
├── styles.css         # Modern, responsive design system, variables, and animations
├── app.js             # Core application logic, state, and SVG rendering
├── questions.js       # The 30 VAK questionnaire questions
├── translations.js    # Localization dictionaries for EN, RO, and FR
├── manifest.json      # Web application manifest for PWA installation
├── sw.js              # Service Worker managing offline asset caching
├── icon-192.png       # PWA app icon (192x192)
├── icon-512.png       # PWA app icon (512x512)
└── LICENSE            # GNU General Public License v3
```

---

## Getting Started

Since this is a vanilla web application, no server configuration, build steps, or dependency installations are required.

1. Clone or download this repository.
2. Double-click or open `index.html` in any modern web browser.
3. Start the assessment and discover your learning profile!

---

## License

This project is licensed under the terms of the **GNU General Public License v3** (GPL-3.0). See the [LICENSE](LICENSE) file for the full text.
