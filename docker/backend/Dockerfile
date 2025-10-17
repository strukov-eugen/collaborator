FROM php:8.3-fpm

RUN apt-get update && apt-get install -y \
    git unzip zip libzip-dev libicu-dev iproute2 && \
    docker-php-ext-install pdo pdo_mysql intl && \
    apt-get clean && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/backend

# Копируем весь проект сразу
COPY ./backend ./

# Устанавливаем зависимости без скриптов Laravel (чтобы artisan ещё не нужен был)
RUN composer install --no-dev --optimize-autoloader --no-scripts

# После этого можно запускать скрипты, если нужно
RUN composer run-script post-autoload-dump || true

RUN chown -R www-data:www-data /var/www/backend && \
    chmod -R 755 /var/www/backend/public

RUN sed -i 's/listen = 127\.0\.0\.1:9000/listen = 0.0.0.0:9000/' /usr/local/etc/php-fpm.d/www.conf

EXPOSE 9000
CMD ["php-fpm", "-F"]
