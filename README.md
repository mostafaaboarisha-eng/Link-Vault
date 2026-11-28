# Frontend Foundation

Initial React (JavaScript) project setup configured with Tailwind CSS design tokens, a scalable folder structure, and core libraries for routing, API communication, state management, and form handling[cite: 1, 3].

## Libraries & Their Role in This Project

- **`react-router-dom`**: Handles client-side navigation and page routing inside `src/routes` and `src/Layouts`[cite: 3].
- **`axios`**: Manages HTTP requests and API communication with the backend in a centralized way.
- **`zustand`**: Provides lightweight global state management for shared application state without heavy boilerplate.
- **`formik`**: Manages form state, input changes, and form submission lifecycles.
- **`yup`**: Defines validation schemas to validate form inputs alongside `formik`.
- **`tailwindcss`**: Powers UI styling and enforces centralized design tokens defined in `src/index.css`[cite: 1, 2, 3].
- **`react-icons`**: Provides ready-to-use icons for UI components and navigation.

## Design Tokens

Centralized design tokens (such as colors and theme values) are defined in `src/index.css` using Tailwind's `@theme` block[cite: 1, 2, 3]. Components and pages use these tokens instead of hardcoded color or size values.

## Project Structure

```text
Frontend/
├── public/
├── src/
│   ├── assets/         # Static assets such as images and icons[cite: 3]
│   ├── Components/     # Reusable UI components[cite: 3]
│   ├── Layouts/        # Layout wrappers such as MainLayout.jsx[cite: 3]
│   ├── Pages/          # Route-level page components[cite: 3]
│   ├── routes/         # Application route definitions[cite: 3]
│   ├── App.jsx         # Root application component[cite: 3]
│   ├── index.css       # Tailwind import and centralized design tokens[cite: 1, 2, 3]
│   └── main.jsx        # Application entry point[cite: 3]
├── .gitignore          # Ignored files and folders (e.g., node_modules)[cite: 3]
├── index.html          # Main HTML entry file[cite: 3]
└── package.json        # Project scripts and installed dependencies[cite: 3]