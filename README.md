# ALL INTERNATIONAL JOBS

A complete, production-ready full-stack international recruitment and job vacancy portal built with **Next.js (App Router)**, **Express.js**, **TypeScript**, **Tailwind CSS**, and **MongoDB**.

---

## Project Overview

**ALL INTERNATIONAL JOBS** enables job seekers to discover verified overseas job vacancies by country and category, view detailed compensation and benefit breakdowns, and apply directly via **WhatsApp**. Administrators can manage all jobs, countries, categories, featured placements, contact inquiries, uploaded images, and website content/settings through a secure, role-based Admin Dashboard.

---

## Technology Stack

### Frontend (`/frontend`)
- **Next.js 15 (App Router)** with TypeScript
- **React 19**
- **Tailwind CSS** (Blue & White design system)
- **Lucide React** icons
- **React Hook Form** + **Zod** validation
- **Axios** centralized API client

### Backend (`/backend`)
- **Node.js** + **Express.js** with TypeScript
- **MongoDB** + **Mongoose** ODM
- **JWT** authentication (`HttpOnly` cookie + Bearer token support)
- **bcryptjs** password hashing
- **Zod** request validation
- **Multer** + **Cloudinary** (with local `/uploads` fallback for development)
- **Helmet**, **CORS**, and **express-rate-limit**

---

## Project Structure

```
all-international-jobs/
├── backend/
│   ├── scripts/
│   │   ├── seedAdmin.ts        # Creates initial Super Admin account
│   │   └── seedData.ts         # Seeds demo countries, categories, jobs & settings
│   ├── src/
│   │   ├── config/             # Environment & MongoDB connection
│   │   ├── controllers/        # Route handlers (auth, jobs, countries, etc.)
│   │   ├── middleware/         # JWT auth, error handling, rate limit, multer, zod
│   │   ├── models/             # Mongoose schemas & indexes
│   │   ├── routes/             # Public & Admin Express routers
│   │   ├── services/           # Modular image storage service (Cloudinary / local)
│   │   ├── utils/              # API response, asyncHandler, unique slug generator
│   │   ├── validators/         # Zod schemas
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── public/images/          # Logo & hero fallback SVG assets
│   ├── src/
│   │   ├── app/                # Next.js App Router pages (public + /admin)
│   │   ├── components/         # Reusable UI, layout, home, job, contact & admin components
│   │   ├── lib/                # API client, WhatsApp link builder, formatters
│   │   └── types/              # Shared TypeScript interfaces
│   ├── .env.example
│   ├── next.config.ts
│   ├── package.json
│   └── tsconfig.json
├── .gitignore
└── README.md
```

---

## Prerequisites

- **Node.js** v18+ (tested on v22.17.1)
- **npm** v9+
- **MongoDB** (local MongoDB Server or MongoDB Atlas URI)
- **Cloudinary Account** (optional for development; required if `STORAGE_PROVIDER=cloudinary`)

---

## Installation & Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and configure your environment variables:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://127.0.0.1:27017/all_international_jobs
JWT_SECRET=replace-with-a-long-random-secret-key-at-least-32-chars
JWT_EXPIRES_IN=7d
COOKIE_NAME=aij_admin_token

# Used only when running npm run seed:admin
SEED_ADMIN_NAME=Super Admin
SEED_ADMIN_EMAIL=admin@allinternationaljobs.com
SEED_ADMIN_PASSWORD=ChangeMe123!

# Image storage: 'local' or 'cloudinary'
STORAGE_PROVIDER=local
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_FOLDER=all-international-jobs
```

#### Create Initial Admin Account
```bash
npm run seed:admin
```

#### Seed Sample Development Data (Optional — Non-Production Only)
```bash
npm run seed:data
```

#### Start Backend Development Server
```bash
npm run dev
```
The API will run at `http://localhost:5000`.

---

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Copy `frontend/.env.example` to `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

#### Start Frontend Development Server
```bash
npm run dev
```
The application will run at `http://localhost:3000`, and the Admin Dashboard is accessible at `http://localhost:3000/admin/login`.

---

## Cloudinary Configuration

To store uploaded job posters, thumbnails, country banners, and website logos on Cloudinary:

1. Set `STORAGE_PROVIDER=cloudinary` in `backend/.env`.
2. Fill in `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET`.
3. When `STORAGE_PROVIDER=local`, uploaded images are stored in `backend/uploads/` and served at `/uploads/<filename>`.

---

## REST API Endpoints

### Authentication
- `POST /api/auth/login` — Admin login (sets HttpOnly JWT cookie + returns token)
- `POST /api/auth/logout` — Clear auth cookie
- `GET /api/auth/me` — Get current authenticated admin
- `PUT /api/auth/profile` — Update admin name/email
- `PUT /api/auth/change-password` — Change password (validates current password)

### Public Endpoints
- `GET /api/jobs` — Search, filter (`country`, `category`, `jobType`, `minSalary`, `search`, `sort`), and paginate published jobs
- `GET /api/jobs/featured` — Get active featured jobs
- `GET /api/jobs/latest` — Get latest published jobs
- `GET /api/jobs/:slug` — Get job details + related jobs
- `GET /api/countries` — List active countries with vacancy counts
- `GET /api/countries/:slug` — Get country details & jobs
- `GET /api/categories` — List active categories with vacancy counts
- `GET /api/categories/:slug` — Get category details & jobs
- `POST /api/contact` — Submit contact inquiry (with rate limit & honeypot)
- `GET /api/settings` — Get public website settings & live counts

### Admin Endpoints (Protected by JWT)
- `GET /api/admin/dashboard/stats` — Dashboard overview metrics
- `GET /api/admin/jobs`, `GET /api/admin/jobs/:id`, `POST /api/admin/jobs`, `PUT /api/admin/jobs/:id`, `DELETE /api/admin/jobs/:id`
- `PATCH /api/admin/jobs/:id/status`, `PATCH /api/admin/jobs/:id/featured`
- `GET /api/admin/countries`, `POST /api/admin/countries`, `PUT /api/admin/countries/:id`, `DELETE /api/admin/countries/:id`
- `GET /api/admin/categories`, `POST /api/admin/categories`, `PUT /api/admin/categories/:id`, `DELETE /api/admin/categories/:id`
- `GET /api/admin/contact`, `GET /api/admin/contact/:id`, `PATCH /api/admin/contact/:id/status`, `DELETE /api/admin/contact/:id`
- `GET /api/admin/settings`, `PUT /api/admin/settings`
- `POST /api/admin/upload`, `DELETE /api/admin/upload/:id`

---

## Production Build

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm start
```

### Deployment Checklist
1. Set `NODE_ENV=production` and a strong `JWT_SECRET` in `backend/.env`.
2. Configure `FRONTEND_URL` in `backend/.env` to match your production domain.
3. Configure `STORAGE_PROVIDER=cloudinary` with valid Cloudinary credentials.
4. Set `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_BACKEND_URL`, and `NEXT_PUBLIC_SITE_URL` in `frontend/.env.local`.
5. Run `npm run seed:admin` once against the production MongoDB database, then change the default password via `/admin/profile`.

