FROM python:3.12-slim

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE 1
ENV PYTHONUNBUFFERED 1

# Set work directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Install python dependencies using uv
RUN pip install uv
COPY requirements.txt .
RUN uv pip install --system -r requirements.txt

# Copy project
COPY . .

# Run the application
CMD gunicorn config.wsgi:application --bind 0.0.0.0:${PORT:-8000} --workers 3
