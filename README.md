# Hero Level (Mocking)

[![Check Code](https://github.com/Milka79rus/hero-level/actions/workflows/run.yml/badge.svg)](https://github.com/Milka79rus/hero-level/actions/workflows/run.yml)

Проект демонстрирует использование **Jest Mocks** для тестирования функций, зависящих от внешних модулей (HTTP-запросов). 

## Особенности реализации
* **Mocking**: Модуль `http.js` полностью изолирован в тестах с помощью `jest.mock()`.
* **State Control**: Перед каждым тестом состояние моков сбрасывается (`jest.clearAllMocks()`).
* **Logic Testing**: Проверены сценарии как успешного получения уровня, так и обработки ошибок сервера.

## Технологический стек
* JavaScript (ES6+)
* Jest (Mocking, Coverage)
* ESLint
* GitHub Actions

## Запуск проекта
1. Установка: `npm install`
2. Тесты: `npm test`
