# Task Manager - Full MERN App (CI/CD demo)

Monorepo: frontend (React + Tailwind) + backend (Express + MongoDB).
Designed for demonstration of CI/CD: GitHub Actions -> AWS EC2 (Nginx + PM2).

Features:
- JWT auth (register/login)
- Task CRUD (create, edit, delete)
- Search & filter
- Responsive UI (Tailwind)
- MongoDB Atlas backend

Important:
- Copy `.env.example` files to `.env` in backend.
- Add secrets in GitHub repo settings (EC2_HOST, EC2_KEY, EC2_USER).
- This repo is meant for demo/prototype only — do not use secrets as-is in production.
