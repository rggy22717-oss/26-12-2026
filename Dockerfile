FROM nginx:alpine

# Копируем статический сайт в каталог Nginx.
COPY index.html styles.css app.js /usr/share/nginx/html/

# Веб-сервер принимает запросы внутри контейнера на порту 80.
EXPOSE 80
