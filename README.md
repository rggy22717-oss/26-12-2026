# ContainerLab — контейнеризация учебного веб-проекта

Полноценный адаптивный учебный сайт и конфигурация Docker/Nginx.

## Состав
- `index.html`, `styles.css`, `app.js` — сайт с навигацией, адаптивной вёрсткой и интерактивным чек-листом.
- `Dockerfile` — образ на базе `nginx:alpine`.
- `.dockerignore` — исключение Git, зависимостей, .env и временных файлов.
- `compose.yaml` — запуск сервиса, порт `8080:80`, перезапуск и healthcheck.
- `docs/REPORT.md` — краткий отчёт о выполненной работе.
- `docs/illustrations/` — шесть SVG-иллюстраций этапов и интерфейса.

## Уровень 1 — базовый запуск
```bash
docker build -t web-demo .
docker run --rm -p 8080:80 web-demo
```
Откройте http://localhost:8080. Остановка — Ctrl+C.

## Уровень 2 — Docker Compose
```bash
docker compose up --build -d
docker compose ps
docker inspect --format='{{.State.Health.Status}}' web-demo
docker compose down
```

## Уровень 3 — диагностика
```bash
docker build --no-cache -t web-demo:check .
docker run -d --name web-demo-check -p 8080:80 web-demo:check
docker logs web-demo-check
curl -I http://localhost:8080
docker stop web-demo-check
docker rm web-demo-check
```
Если порт 8080 занят, используйте, например, `-p 8081:80` и откройте http://localhost:8081.

## Контрольные вопросы
1. Образ — неизменяемый шаблон; контейнер — запущенный экземпляр образа.
2. `8080:80` публикует порт 80 контейнера на порту 8080 хоста.
3. `.dockerignore` исключает лишние данные из контекста сборки.

Сайт можно открыть напрямую как статические файлы; контейнерный сценарий выполняется на компьютере с установленным Docker Engine.