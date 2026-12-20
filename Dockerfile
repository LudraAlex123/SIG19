FROM php:8.2-apache

# Menginstal ekstensi PHP untuk koneksi ke MySQL
RUN docker-php-ext-install mysqli pdo pdo_mysql

# Mengaktifkan mod_rewrite Apache (berguna untuk URL routing)
RUN a2enmod rewrite