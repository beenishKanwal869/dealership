FROM node:20-slim AS fe
WORKDIR /fe
COPY frontend/package.json .
RUN npm install
COPY frontend .
RUN npm run build

FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
COPY --from=fe /fe/dist frontend/dist
RUN python manage.py collectstatic --noinput
EXPOSE 8000
CMD ["sh", "-c", "python manage.py migrate && gunicorn djangoproj.wsgi -b 0.0.0.0:8000"]
