# SaaS Dashboard React (Scaffold)

This is a minimal professional scaffold for a SaaS Dashboard built with **React + Vite**.

## Features included
- React + Vite skeleton
- Routing (react-router-dom)
- Mock Auth Context (replace with real JWT flow)
- Theme (light/dark) context
- Simple charts with Recharts
- Users CRUD pages integrated with JSON-server mock API
- Basic reusable components and layout

## Quick start

1. Install dependencies:
```bash
npm install
```

2. Start mock API:
```bash
npm run start:api
# runs on http://localhost:4000
```

3. Start dev server:
```bash
npm run dev
```

Open http://localhost:5173 (Vite default) and login on `/login` (any credentials — mocked).

## Notes
- Replace `AuthContext` with real JWT + refresh token logic when ready.
- Tailwind is not included to keep the scaffold minimal — you can add it later.
- The project is ready to be expanded (add Redux Toolkit, role-based routes, charts, map, analytics modules).

From : AABBOUR Abdelaziz! 🚀
