FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    HOST=0.0.0.0 \
    PORT=7860 \
    COGNITO_PUBLIC_MODE=1 \
    COGNITO_DB_PATH=/tmp/cognito_data/cognito_users.db \
    COGNITO_QUEUE_PATH=/tmp/cognito_data/ai_image_queue.json

WORKDIR /app

RUN pip install --no-cache-dir Pillow numpy

COPY index.html /app/index.html
COPY styles /app/styles
COPY js /app/js
COPY data/exams_bundle.js /app/data/exams_bundle.js
COPY data/vocab_bundle.js /app/data/vocab_bundle.js
COPY data/grammar_tips_bundle.js /app/data/grammar_tips_bundle.js
COPY assets /app/assets
COPY scratch/ai_image_engine.py /app/scratch/ai_image_engine.py
COPY scratch/image_replacement_lib.py /app/scratch/image_replacement_lib.py
COPY scratch/cognito_backend.py /app/scratch/cognito_backend.py
COPY scratch/serve_site.py /app/scratch/serve_site.py

RUN mkdir -p /tmp/cognito_data && chmod -R 777 /tmp/cognito_data /app/assets/vocab-images

EXPOSE 7860

CMD ["python3", "/app/scratch/serve_site.py", "--host", "0.0.0.0", "--port", "7860", "--public-mode"]
