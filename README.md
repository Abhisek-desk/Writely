# Writely — AI-Powered Blogging Platform

Writely is a modern, responsive blogging platform built with Next.js. It provides a clean reading experience for visitors and a secure administration system for managing blog posts.

The platform uses MongoDB for data storage, Vercel Blob for image uploads, and Groq AI for AI-powered features.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Database Configuration](#database-configuration)
- [Image Storage](#image-storage)
- [Admin Dashboard](#admin-dashboard)
- [API Routes](#api-routes)
- [Demo Blog Migration](#demo-blog-migration)
- [Run Locally](#run-locally)
- [Production Build](#production-build)
- [Deployment on Vercel](#deployment-on-vercel)
- [GitHub Setup](#github-setup)
- [Troubleshooting](#troubleshooting)
- [Future Improvements](#future-improvements)
- [License](#license)

---

## Overview

Writely is designed to make publishing and reading blog content simple and enjoyable.

Visitors can explore blog posts, read detailed articles, and subscribe to updates.

Administrators can log in to a protected dashboard, create and manage blog posts, upload images, and use AI-powered functionality.

The application is built with a modern full-stack architecture using Next.js and MongoDB.

Live Website:

https://writely-7854.vercel.app

## Features

### Public Website
- Modern and responsive user interface.
- Homepage with blog listings.
- Individual blog detail pages.
- Blog categories.
- Author information and profile images.
- Responsive navigation and footer.
- Newsletter subscription interface.
- Optimized image presentation.

### Admin Dashboard
- Protected admin login.
- Admin authentication using JWT.
- Blog creation and management.
- Blog image uploads.
- Blog deletion.
- MongoDB-backed content management.

### AI Integration
- Groq AI integration.
- AI-powered content assistance.
- Support for AI-based blog-writing workflows.

### Image Management
- Vercel Blob cloud image storage.
- Public image URLs.
- Support for uploaded blog images.
- Stable image URLs across deployments.

### Database
- MongoDB database integration.
- Mongoose models.
- Persistent blog storage.
- Demo blog migration support.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack React framework |
| React | User interface |
| Tailwind CSS | Styling and responsive design |
| JavaScript | Application logic |
| MongoDB | Database |
| Mongoose | Database modeling |
| Groq AI | AI integration |
| Vercel Blob | Image storage |
| Axios | HTTP requests |
| JWT / JOSE | Authentication |
| Vercel | Deployment |
| Git & GitHub | Version control |

---

## Project Structure

```text
writely/
│
├── app/
│   ├── admin/
│   │   ├── login/
│   │   └── ...
│   │
│   ├── api/
│   │   ├── blog/
│   │   │   ├── route.js
│   │   │   └── seed/
│   │   │       └── route.js
│   │   │
│   │   ├── email/
│   │   └── ...
│   │
│   ├── blogs/
│   │   └── [id]/
│   │       └── page.jsx
│   │
│   ├── page.js
│   ├── layout.js
│   └── ...
│
├── Assets/
│   ├── assets.js
│   ├── Logo1.png
│   └── ...
│
├── Components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── BlogList.jsx
│   ├── BlogItem.jsx
│   └── ...
│
├── lib/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── ...
│   └── ...
│
├── public/
│   └── ...
│
├── .env.local
├── .gitignore
├── next.config.mjs
├── package.json
├── Dockerfile
└── README.md
```

*Note: Some folders and files may differ depending on the latest project changes.*

---

## Getting Started

Follow these steps to run Writely on your local machine.

### 1. Prerequisites

Install the following:

- Node.js 22 or a compatible supported version.
- npm.
- Git.
- MongoDB Atlas account or a local MongoDB instance.
- Groq API key.
- Vercel account for Blob storage and deployment.

### 2. Clone the Repository

```bash
git clone https://github.com/Abhisek-desk/Writely.git
```

### 3. Navigate to the Project

```bash
cd Writely
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Configure Environment Variables

Create a file named `.env.local` in the project root.

Add the required environment variables as described below.

### 6. Start the Development Server

```bash
npm run dev
```

Open:

http://localhost:3000

---

## Environment Variables

Writely requires environment variables for database access, AI functionality, authentication, and image storage.

Create `.env.local`:

```env
# MongoDB
MONGODB_URI=your_mongodb_connection_string

# Groq AI
GROQ_API_KEY=your_groq_api_key

# Authentication
JWT_SECRET=your_strong_random_jwt_secret

# Initial Admin Setup
ADMIN_SETUP_SECRET=your_private_admin_setup_secret

# Vercel Blob
BLOB_READ_WRITE_TOKEN=your_blob_read_write_token
```

### Environment Variable Details

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `GROQ_API_KEY` | Groq API authentication key |
| `JWT_SECRET` | Secret used for JWT authentication |
| `ADMIN_SETUP_SECRET` | Secret for initial administrator setup |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob upload and management token |

**Important Security Rules:**

- Never commit `.env.local` to GitHub.
- Never expose API keys in frontend code.
- Never share your JWT secret or database credentials.
- Configure production environment variables in Vercel.
- Use strong, unique secrets.
- Disable or remove the initial admin setup endpoint after creating the first administrator, or protect it so it cannot be reused.

---

## Database Configuration

Writely uses MongoDB with Mongoose.

### Setup

1. Create a MongoDB Atlas account.
2. Create a database cluster.
3. Configure database network access.
4. Create a database user.
5. Copy the MongoDB connection string.
6. Add it to `MONGODB_URI` in `.env.local`.

Example connection string format:

```text
mongodb+srv://<username>:<password>@<cluster-url>/<database-name>
```

Replace the placeholders with your actual database details.

### Database Responsibilities

MongoDB stores application data, including:

- Blog titles.
- Blog descriptions.
- Blog categories.
- Author information.
- Blog image URLs.
- Publication dates.
- Administrator information.
- Other application records.

---

## Image Storage

Writely uses Vercel Blob for cloud-based image storage.

### Why Vercel Blob?

Local filesystem uploads are not suitable for persistent production storage on Vercel.

Vercel Blob provides:

- Cloud-based image storage.
- Public image URLs.
- Persistent uploaded images.
- Image access across deployments.
- Support for blog image management.

### Configuration

1. Open your Vercel project.
2. Create a Blob storage store.
3. Connect it to the Writely project.
4. Configure `BLOB_READ_WRITE_TOKEN`.
5. Make sure the token is available in the Production environment.

Uploaded blog images should use their returned Blob URLs rather than temporary local filesystem paths.

---

## Admin Dashboard

Writely includes an administrator area for managing blog content.

### Admin Capabilities

- Administrator login.
- Create new blog posts.
- Upload blog images.
- Manage existing blogs.
- Delete blog posts.
- Access protected administration features.

### Authentication

The application uses JWT-based authentication.

Protected operations should verify the administrator's authentication before allowing changes to blog content.

The initial administrator setup should only be performed through the protected setup process.

Do not expose administrator setup credentials or authentication secrets publicly.

---

## API Routes

The application uses Next.js Route Handlers for backend functionality.

| Route | Method | Purpose |
|---|---|---|
| `/api/blog` | GET | Retrieve blog posts |
| `/api/blog` | POST | Create a blog post |
| `/api/blog` | DELETE | Delete a blog post |
| `/api/blog/seed` | POST | Migrate demo blog data |
| `/api/email` | GET / POST / DELETE | Email-related operations |
| `/api/admin/login` | POST | Administrator login |

Additional routes may exist for registration, administrator setup, and AI functionality.

**Security:** Protect all administrative operations with server-side authentication and authorization. Public read access should not imply public write or delete access.

---

## Demo Blog Migration

Writely includes sample blog data for development and initial setup.

The demo migration endpoint is:

```text
POST /api/blog/seed
```

For local development, run:

```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/blog/seed" -Method POST
```

A successful migration returns a response similar to:

```json
{
  "success": true,
  "message": "Demo blog images updated successfully",
  "total": 16
}
```

The migration updates the demo blog records in MongoDB.

**Important:** Do not expose an unrestricted migration endpoint in production. Protect it with administrator authorization or disable it after migration.

---

## Run Locally

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

Stop the server with:

```text
Ctrl + C
```

---

## Production Build

Before deploying, test the production build locally.

Run:

```bash
npm run build
```

If the build completes successfully, start the production server:

```bash
npm run start
```

Open:

http://localhost:3000

Make sure all required environment variables are configured before building and running the application.

---

## Deployment on Vercel

Writely is configured for deployment on Vercel.

### Deployment Steps

1. Push the latest project code to GitHub.
2. Open your Vercel dashboard.
3. Import the Writely GitHub repository.
4. Select the correct project root directory.
5. Configure all required environment variables.
6. Deploy the project.
7. Wait for the deployment to finish.
8. Open the production URL and test the application.

### Production Environment Variables

Add the following variables to your Vercel project:

```text
MONGODB_URI
GROQ_API_KEY
JWT_SECRET
ADMIN_SETUP_SECRET
BLOB_READ_WRITE_TOKEN
```

Make sure they are configured for the appropriate deployment environments.

### After Deployment

Verify:

- Homepage loads successfully.
- Blog listings appear.
- Blog detail pages work.
- Images load correctly.
- Admin login works.
- Blog creation works.
- Image uploads work.
- Blog deletion works.
- Newsletter functionality works.

---

## GitHub Setup

The project repository:

https://github.com/Abhisek-desk/Writely

To push updates:

```bash
git add .
git commit -m "Update Writely"
git push origin main
```

Vercel can automatically deploy new commits when GitHub integration is configured.

---

## Troubleshooting

### 1. MongoDB Connection Error

Check:

- `MONGODB_URI` is correct.
- MongoDB Atlas network access allows your deployment.
- Database credentials are valid.
- The database user has the required permissions.

### 2. Blog Images Return 404

Check:

- The image URL exists.
- The image is accessible.
- MongoDB does not contain outdated Next.js generated image paths.
- Uploaded images are stored using persistent Blob URLs.

Avoid storing build-specific `/_next/static/media/` URLs as permanent database image references.

### 3. Vercel Blob Upload Error

Check:

- `BLOB_READ_WRITE_TOKEN` is configured.
- The token belongs to the correct Blob store.
- The token is available in the Production environment.
- The upload API is using the correct Blob configuration.

### 4. Admin Login Not Working

Check:

- The administrator account exists.
- `JWT_SECRET` is configured.
- The login API is functioning.
- The authentication cookie is being set correctly.
- Protected routes are verifying authentication correctly.

### 5. Production Build Error

Run locally:

```bash
npm run build
```

Review the terminal output and fix build errors before deploying.

### 6. Changes Not Appearing on Vercel

Check:

- Changes were saved.
- Git commit completed successfully.
- Changes were pushed to the correct branch.
- Vercel deployed the latest commit.
- Browser cache is refreshed.

Use:

```text
Ctrl + Shift + R
```

---

## Future Improvements

Potential improvements for Writely include:

- Blog search functionality.
- Advanced category filtering.
- Pagination.
- Rich text editing.
- SEO metadata and structured data.
- Social sharing.
- Reader comments.
- Newsletter management.
- Analytics dashboard.
- Improved accessibility.
- Automated testing.
- Enhanced admin activity monitoring.

---

## License

This project is developed as Writely.

Add a specific open-source license before allowing others to reuse, modify, or distribute the project.

---

## Author

**Writely — AI-Powered Blogging Platform**

Built with Next.js, React, MongoDB, Groq AI, and Vercel.

GitHub Repository:

https://github.com/Abhisek-desk/Writely

---

**Thank you for visiting Writely!**

Explore ideas. Share stories. Inspire others.