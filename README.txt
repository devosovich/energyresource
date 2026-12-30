ЗАПУСК
1. Загрузите всю папку на хостинг, в корень домена.
2. Адрес сайта уже прописан: https://energyresource.online
3. legal.js: впишите gaId и adsId, проверьте юридический адрес.
4. Контакты и тексты: app.js (CONFIG и тексты). Заголовки и описания для Google записаны в все index.html в папках языков.
5. Добавьте sitemap.xml в Google Search Console.

Языки: /bg/ /en/ /uk/ /ru/ /pl/ /cs/ /sk/ /de/ /nl/ /fr/ /sr/
Ягоды: /ru/ (малина), /ru/cherry/, /ru/strawberry/.
Фото лежат в assets/ (rasp-*, cherry-*, straw-*).
Главная страница сама открывает язык системы (если его нет, английский).


ЛОКАЛЬНАЯ ПРОВЕРКА
python3 -m http.server 8080
Затем откройте http://localhost:8080/
Для выбора ягоды используются уменьшенные фото assets/*-thumb.webp (480×853). При замене *-hero-m.webp обновите и их.
На хостинг не загружайте служебные папки .git, .idea, .claude.
