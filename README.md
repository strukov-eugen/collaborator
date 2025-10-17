## Установка и запуск

1. **Собрать и запустить контейнеры:**
```bash
docker-compose up --build -d
```

2. **Миграции и сиды Laravel:**
```bash
docker exec -it backend php artisan migrate
docker exec -it backend php artisan db:seed
```

## Доступ к сервисам

- **React Frontend**: [http://localhost/](http://localhost/)
- **API Laravel**: [http://localhost:8081/api/...](http://localhost:8081/api/...)
- **phpMyAdmin**: [http://localhost:8080](http://localhost:8080)
  - Пользователь: `collaborator_user`
  - Пароль: `collaborator_pass`

## Запуск тестов Laravel

```bash
# зайти в контейнер backend
docker exec -it backend bash

# запуск конкретного теста
./vendor/bin/phpunit tests/Feature/CategoryPostApiTest.php

