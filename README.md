# Major Project

This is my Final Year Major Project built using **React + TypeScript + Vite**.

---

## 🚀 Tech Stack

- **React + TypeScript + Vite** for fast development and HMR
- **ESLint** for maintaining clean and consistent code
- **Vite Plugins:**
  - [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) — Uses Babel for Fast Refresh
  - [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) — Uses SWC for Fast Refresh

---

## 🧰 Linting Setup

If developing a production app, enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
]);
```
