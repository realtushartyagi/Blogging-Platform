# Aureon — Full-Stack Personal Platform

Aureon is a premium, high-performance personal blog and digital garden engineered for scale. 

Built with a modular Django monolith on the backend and a typography-focused Next.js App Router on the frontend.

## Architecture

- **Backend:** Python, Django, Django REST Framework, PostgreSQL.
- **Frontend:** TypeScript, Next.js (App Router), Tailwind CSS, Framer Motion.
- **Authentication:** Custom JWT stored securely in `HttpOnly` cookies.
- **Infrastructure:** Docker, Docker Compose, Nginx Reverse Proxy, Gunicorn.

## Local Development

To run Aureon locally for development:

1. Clone the repository.
2. Rename `.env.example` to `.env` and fill in your local Postgres details (or use the defaults).
3. Run the development environment via Docker Compose:
   ```bash
   docker-compose up --build
   ```
4. Access the frontend at `http://localhost:3000` and the Django Admin at `http://localhost:8000/admin`.

## Production Deployment

Aureon is configured for a robust production deployment using `docker-compose.prod.yml`.

### Prerequisites
- A Linux server (e.g., Ubuntu on DigitalOcean, AWS EC2, Linode).
- Docker and Docker Compose installed.
- A domain name (e.g., `aureon.dev`) pointed to your server's IP address.

### Deployment Steps

1. **Clone the repository on your server:**
   ```bash
   git clone <your-repo-url> aureon
   cd aureon
   ```

2. **Configure Environment Variables:**
   Create a `.env` file in the root directory. Ensure you set a highly secure `DJANGO_SECRET_KEY` and change `DEBUG=False`.
   ```bash
   cp .env.example .env
   nano .env
   ```
   *In production, ensure your frontend `.env` inside `/frontend` contains the correct `NEXT_PUBLIC_API_URL`.*

3. **Build and Run Production Containers:**
   We use `docker-compose.prod.yml` which configures Nginx, Gunicorn, and the Next.js standalone build.
   ```bash
   docker-compose -f docker-compose.prod.yml up -d --build
   ```

4. **Run Database Migrations:**
   ```bash
   docker-compose -f docker-compose.prod.yml exec backend python manage.py migrate
   ```

5. **Collect Static Files (For Django Admin):**
   ```bash
   docker-compose -f docker-compose.prod.yml exec backend python manage.py collectstatic --no-input
   ```

6. **Create a Superuser:**
   ```bash
   docker-compose -f docker-compose.prod.yml exec backend python manage.py createsuperuser
   ```

### SSL Configuration (Certbot)

To secure your site with HTTPS, install Certbot on your host server and run it against your Nginx container, or map Certbot volumes into your Nginx configuration.

## Features Checklist

- [x] Custom User Model (UUIDs)
- [x] Secure `HttpOnly` Cookie JWT Auth
- [x] Blog Models (Posts, Categories, Tags)
- [x] Reading Time & Slug Auto-generation
- [x] Social Mechanics (Nested Comments, Likes, Bookmarks)
- [x] N+1 Query Optimization (`select_related`, `prefetch_related`)
- [x] Next.js 14 App Router
- [x] Tailwind CSS Premium Design System (Dark Mode)
- [x] Dynamic XML Sitemap & OpenGraph SEO
- [x] Next.js Standalone Docker Image
- [x] Nginx Reverse Proxy & Gunicorn WSGI
