# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Homework 51 — Capybara Cozy Club

## 📌 Project Description

This is a tutorial project created using **React + Vite**.

The project demonstrates how to integrate and use popular React libraries in a real interface.

The application is styled as a cute and cozy **Capybara Cozy Club**.  
It has warm soft colors, adorable capybara cards, mood filtering, toast notifications, idle status tracking, favorite capybaras, snack actions, spa actions, and capybara images inside every card.

The project implements:

- React project created with Vite
- React Icons library
- React Toastify library
- React Idle Timer library
- reusable React components
- capybara data stored in a separate file
- mood filter
- favorite capybara feature
- feed capybara action
- send capybara to spa action
- success, error, warning, and info toast notifications
- idle user tracking
- active/idle status display
- custom cute capybara UI design
- capybara image inside each card
- deployed version on Vercel

---

## 🚀 Technologies

- React
- Vite
- JavaScript
- CSS
- React Icons
- React Toastify
- React Idle Timer
- useState
- useCallback
- Imported Assets
- Responsive Layout

---

## 📁 Project Structure

```bash
HOMEWORK 51/
   └── my-react-app/
         ├── node_modules/
         ├── public/
         ├── src/
         │   ├── assets/
         │   │     └── capybara.png
         │   ├── components/
         │   │     ├── CapybaraCard.jsx
         │   │     ├── CapybaraList.jsx
         │   │     ├── CozyHeader.jsx
         │   │     ├── IdleStatus.jsx
         │   │     └── MoodPanel.jsx
         │   ├── data/
         │   │     └── capybaras.js
         │   ├── App.css
         │   ├── App.jsx
         │   ├── index.css
         │   └── main.jsx
         ├── .gitignore
         ├── eslint.config.js
         ├── index.html
         ├── package-lock.json
         ├── package.json
         ├── README.md
         └── vite.config.js
```

---

## ⚙️ Installation and Launch

1. Clone the repository:

```bash
git clone https://github.com/MsMeow-jpg/My-homework-51
```

2. Go to the project folder:

```bash
cd My-homework-51/my-react-app
```

3. Install dependencies:

```bash
npm install
```

4. Install required libraries if needed:

```bash
npm install react-icons react-toastify react-idle-timer
```

5. Launch the project:

```bash
npm run dev
```

---

After this, the project will be available at:

```bash
http://localhost:5173
```

---

## 🌐 Demo

🔗 Live demo:

```bash
https://my-homework-50-ehah.vercel.app/
```

---

## 🔗 Repository

GitHub repository:

```bash
https://github.com/MsMeow-jpg/My-homework-51
```

---

## 📦 Functionality

- The project displays a cozy capybara club interface
- Capybara data is stored in a separate data file
- Each capybara card displays:
  - name
  - mood
  - favorite button
  - snack
  - favorite resting place
  - description
  - capybara image
- Users can filter capybaras by mood
- Users can feed a capybara
- Users can send a capybara to spa
- Users can add a capybara to favorites
- Users can remove a capybara from favorites
- The app shows toast notifications after user actions
- The app tracks user inactivity
- If the user is inactive for 10 seconds, the app changes idle status
- When the user becomes active again, the app updates the status
- The app displays the last user action
- The layout is responsive

---

## 🧩 Required Libraries Usage

### React Icons

The project uses **React Icons** to make the interface more visual and friendly.

Icons are used in:

- header badges
- capybara card buttons
- feed button
- spa button
- favorite button
- mood panel
- idle status panel

Example icons:

```bash
FaHeart
FaLeaf
FaAppleAlt
FaHotTub
FaRegStar
FaMoon
FaPaw
FaBell
FaExclamationTriangle
```

---

### React Toastify

The project uses **React Toastify** for user notifications.

Toast notifications are displayed after important actions:

```bash
toast.success   → feeding capybara, adding to favorites
toast.info      → sending capybara to spa, returning from idle state
toast.warning   → removing from favorites, user becomes idle
toast.error     → snack basket error demonstration
```

The project includes `ToastContainer` in `App.jsx`:

```jsx
<ToastContainer
  position="top-right"
  autoClose={2500}
  theme="colored"
/>
```

---

### React Idle Timer

The project uses **React Idle Timer** to detect user inactivity.

If the user does nothing for 10 seconds, the app:

- changes idle status
- updates last action
- shows a warning toast

When the user becomes active again, the app:

- changes active status
- updates last action
- shows an info toast

The hook is configured in `App.jsx`:

```jsx
useIdleTimer({
  timeout: 10000,
  throttle: 500,
  onIdle: handleIdle,
  onActive: handleActive,
});
```

---

## 🐾 Capybara Data

The capybara data is stored in:

```bash
src/data/capybaras.js
```

Each capybara object contains:

```bash
id             → unique capybara ID
name           → capybara name
mood           → current mood
snack          → favorite snack
place          → favorite cozy place
description    → short personality description
```

---

## 🐹 Capybara Residents

The project includes these capybaras:

```bash
Mochi
Bean
Pumpkin
Boba
Peach
Tofu
```

---

## 🎛️ Mood Filter

Users can filter capybaras by mood.

Available moods:

```bash
All
Relaxed
Sleepy
Happy
Curious
Cozy
Playful
```

When a mood is selected, the app updates the visible capybara list and shows an info toast.

---

## 🔔 Toast Actions

The project includes several actions that trigger notifications.

```bash
Feed                 → success toast
Send to Spa          → info toast
Add to Favorites     → success toast
Remove from Favorites→ warning toast
Show Success Toast   → success toast
Show Error Toast     → error toast
Idle detected        → warning toast
Active again         → info toast
```

---

## 💤 Idle Timer Behavior

The `IdleStatus` component displays the current user activity state.

Possible states:

```bash
Capybaras are awake       → user is active
Capybaras are napping...  → user is idle
```

The component also displays the last action:

```bash
Last action: User became idle
Last action: User became active again
Last action: Mochi received Orange slices
```

This demonstrates how `React Idle Timer` can be used to improve user experience and react to inactivity.

---

## 🖼️ Custom Assets

The project uses a custom image:

```bash
capybara.png
```

This image is displayed inside every capybara card instead of a text symbol.

The image is imported in `CapybaraCard.jsx`:

```jsx
import capybaraImage from "../assets/capybara.png";
```

And rendered inside the card:

```jsx
<img
  className="capy-photo"
  src={capybaraImage}
  alt={capybara.name}
/>
```

---

## 🧩 Main Components

```bash
CozyHeader       → displays the main title and cozy badges
CapybaraList     → filters and renders capybara cards
CapybaraCard     → displays one capybara with image and action buttons
MoodPanel        → displays mood filter and toast demo buttons
IdleStatus       → displays active/idle state and last action
```

---

## 🧪 Testing the Project Manually

To test the project manually:

1. Run the project:

```bash
npm run dev
```

2. Open the browser:

```bash
http://localhost:5173
```

3. Check that the main title is visible.

4. Check that capybara cards are displayed.

5. Check that each card has a capybara image.

6. Click `Feed`.

7. A success toast should appear.

8. Click `Send to Spa`.

9. An info toast should appear.

10. Click the favorite button.

11. The card should become highlighted and a success toast should appear.

12. Click the favorite button again.

13. The card should be removed from favorites and a warning toast should appear.

14. Change the mood filter.

15. The capybara list should update.

16. Click `Show Success Toast`.

17. A success toast should appear.

18. Click `Show Error Toast`.

19. An error toast should appear.

20. Do nothing for 10 seconds.

21. The idle status should change and a warning toast should appear.

22. Move the mouse or click the page.

23. The active status should return and an info toast should appear.

24. Make sure there are no errors in the console.

---

## 📌 Homework Requirements Covered

### 1. Project Initialization

- The project is initialized with Vite
- Dependencies are installed
- The project runs with `npm run dev`

### 2. Project Theme

- The project has a custom cute capybara theme
- The interface matches the chosen topic
- The app demonstrates learned React technologies

### 3. Required Libraries

- React Icons is integrated and used
- React Toastify is integrated and used
- React Idle Timer is integrated and used

### 4. Structure and Styling

- Components are separated into individual files
- Data is stored in a separate file
- CSS is organized in `App.css`
- The layout is responsive
- Code uses clear names and readable structure

### 5. Documentation

- The project includes this README file
- README contains:
  - project description
  - technologies used
  - installation instructions
  - project structure
  - functionality description
  - library usage explanation
  - testing instructions
  - repository link
  - demo link

### 6. Deployment

The project is deployed on Vercel.

Live demo:

```bash
https://my-homework-50-ehah.vercel.app/
```

---

## 📦 Build

To create a production build, run:

```bash
npm run build
```

The build files will be generated in the `dist` folder.

---

## 🚀 Vercel Deployment Settings

For Vercel, the recommended settings are:

```bash
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

---

## ✍️ Author

GitHub: MsMeow-jpg

---

## 📌 Note

This project was completed as part of a React + Vite course assignment.

The main goal of the project is to practice integrating third-party React libraries into a real React application.

The project demonstrates how React Icons can improve visual communication, how React Toastify can provide user feedback, and how React Idle Timer can detect user inactivity.

The final result is a cute Capybara Cozy Club app with mood filtering, favorite cards, toast notifications, idle tracking, reusable components, imported capybara images, and a warm cozy responsive design.