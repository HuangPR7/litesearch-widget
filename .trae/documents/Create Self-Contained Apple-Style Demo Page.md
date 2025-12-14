I will upgrade the existing demo to meet all requirements for a self-contained, Apple-style product showcase.

### 1. Asset Isolation & Setup
- **Action**: Create `demo/lib/` and copy the built widget files (`meili-search-widget.umd.js`, `.css`) into it.
- **Goal**: Ensure the `demo/` folder is completely self-contained and can be deployed to GitHub Pages without external dependencies.

### 2. UI & Content Updates (`demo/index.html`)
- **Languages**: Add French (FR) and German (DE) to the language selector and toggle buttons.
- **References**: Update the script source to point to the local `./lib/` directory instead of the parent project.
- **Structure**: Verify and refine the "Target Audience" and "Usage Demo" sections to ensure they match the specific personas (Bloggers, SMBs, SaaS, Templates) and copy-paste workflow requested.

### 3. Logic & Localization (`demo/demo.js`)
- **Translations**: Add complete translation dictionaries for French and German.
- **Mock Search**: Ensure the `interceptFetchRequests` logic is robust and uses the expanded `mock-data.json` to simulate a real Meilisearch experience (fuzzy search, highlighting) without a server.

### 4. Styling Polish (`demo/styles.css`)
- **Apple Design**: Refine the CSS to strictly follow Apple's design language:
  - **Typography**: San Francisco font stack.
  - **Glassmorphism**: Backdrop blur on navbar and cards.
  - **Spacing**: Generous whitespace.
  - **Interactions**: Smooth transitions and subtle shadows.

### 5. Deployment Preparation
- **Verification**: Ensure opening `demo/index.html` directly works (mock mode active).
- **Deliverable**: The `demo/` folder will be ready to be pushed to a `gh-pages` branch or similar.
