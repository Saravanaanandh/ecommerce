# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Project Structure

This project follows a structured approach to organizing components, data, and pages:

- **src/**: Contains the main application code.
	- **App.jsx**: The main application component.
	- **index.jsx**: Entry point for the React application.
	- **assets/**: Contains static assets like images and styles.
	- **components/**: Reusable components organized by feature.
		- **customer/**: Components related to customer functionalities.
		- **data/**: Contains data files used in the application.
		- **pages/**: Contains different pages of the application.

- **public/**: Static files that are served directly.
- **package.json**: Contains project dependencies and scripts.
- **vite.config.js**: Configuration file for Vite.

## Project Flow

1. **Setup**: The project is initialized with Vite and React, providing a fast development environment with Hot Module Replacement (HMR).
2. **Development**: Components are developed in the `src/components/` directory, with data managed in the `src/data/` directory.
3. **Routing**: The application uses React Router for navigation between different pages defined in the `src/pages/` directory.
4. **Build**: The project can be built for production using Vite's build command, optimizing assets for deployment.

## Getting Started

To get started with this project, clone the repository and install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` to view the application in your browser.

## License

This project is licensed under the MIT License.
