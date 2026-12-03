# Stage 1: Build Vue 3 + Vite 8 frontend targeting same-origin /api
FROM node:22-slim AS frontend-builder
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi
COPY frontend/ ./
ENV VITE_API_BASE_URL=""
ENV VITE_USE_MOCK="auto"
RUN npm run build

# Stage 2: FastAPI + Random Forest (44.4 MB) + SQLite + built frontend
FROM python:3.12-slim
WORKDIR /app

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1
ENV SERVE_FRONTEND=1
ENV PORT=7860

COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt

COPY backend/ ./backend/
COPY data/dealmind.db ./data/dealmind.db
COPY reports/cart_analysis/cart_behavior_summary.json ./reports/cart_analysis/cart_behavior_summary.json
COPY --from=frontend-builder /app/frontend/dist ./frontend/dist

EXPOSE 7860
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "7860"]
