# Aether Finance - Deployment Guide

## Quick Deploy Options

### 1. Docker (Recommended)
```bash
# Build and run
docker-compose up -d

# View logs
docker-compose logs -f

# Stop
docker-compose down
```

### 2. Heroku / Railway
```bash
# Install Heroku CLI
heroku create your-app-name
heroku config:set SECRET_KEY=your-secret-key

# Deploy
git push heroku main
```

### 3. VPS (DigitalOcean / AWS / Linode)
```bash
# Install dependencies
pip install -r requirements.txt

# Run with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 server:app
```

### 4. PythonAnywhere (Free)
1. Upload files
2. Install requirements
3. Configure WSGI to point to `server.py`

## Important Notes

- **SQLite** is fine for demo, use **PostgreSQL** for production
- **Gunicorn** replaces Flask dev server
- **Nginx** recommended as reverse proxy
- Update `API_BASE_URL` in frontend for production
- Set strong `SECRET_KEY` environment variable

## Environment Setup
```bash
cp .env.example .env
# Edit .env with your production values
```
