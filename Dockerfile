FROM php:8.2-apache

RUN docker-php-ext-install pdo pdo_mysql

COPY client/ /var/www/client/
COPY server/ /var/www/server/

COPY apache.conf /etc/apache2/sites-available/000-default.conf

RUN mkdir -p /var/www/server/cache \
    && chown -R www-data:www-data /var/www/server/cache

EXPOSE 80