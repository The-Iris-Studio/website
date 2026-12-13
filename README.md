# Сайт Iris Studio

Обычный статический сайт: никакой сборки, серверной части и установки не нужно.
Откройте `index.html` в браузере или загрузите папку целиком на хостинг (например, GitHub Pages).

## Структура

```
index.html          каркас страницы (заголовки разделов правятся здесь)
css/style.css       оформление
js/app.js           отрисовка сайта из данных (обычно не трогаем)
data/site.js        «О нас», лаунчер, соцсети, подвал
data/news.js        новости
data/games.js       игры
data/tools.js       инструменты
assets/fonts/       шрифт Constantine
assets/img/         картинки: logo.png, launcher.jpg, games/<id>/…, tools/…
```

Всё содержимое живёт в папке `data/`. Каждый файл начинается с комментария, где описаны все поля.

## Добавить новость

В `data/news.js` добавьте блок в массив (порядок в массиве = порядок на сайте):

```js
{
  tag: 'Обновление',
  tagColor: 'violet',          // 'teal' или 'violet'
  date: '20 декабря 2026',
  title: 'Заголовок новости',
  text: 'Короткий текст.',
  link: '#game-azs'            // страница игры, раздел (#tools) или https://…
}
```

Главная (большая) новость — та, у которой есть `featured: true` и `image`. Чтобы удалить новость, удалите её блок.

## Добавить игру

1. Создайте папку `assets/img/games/<id>/` (`<id>` — латиница, цифры, дефис, например `new-game`).
2. Положите туда `card.jpg` (картинка для карточки) и скриншоты `1.jpg`, `2.jpg`, …
3. Добавьте блок в `data/games.js`:

```js
{
  id: 'new-game',
  title: 'Название игры',
  card: 'assets/img/games/new-game/card.jpg',
  description: ['Первый абзац (его видно и на карточке).', 'Второй абзац.'],
  download: 'https://…/new-game.zip',
  screenshots: [1, 2, 3].map(n => `assets/img/games/new-game/${n}.jpg`)
}
```

Страница игры появится сама по адресу `index.html#game-new-game`. Необязательные поля `features` (список «фишек») и `note` (строка со ссылкой) показаны на примере «Образца №9».

## Добавить инструмент

В `data/tools.js` добавьте блок:

```js
{
  title: 'Название',
  text: 'Описание.',
  url: 'https://github.com/The-Iris-Studio/…',
  urlLabel: 'github.com/The-Iris-Studio/…',
  icon: 'assets/img/tools/my-tool.jpg',   // или 'branch', или уберите строку
  style: 'glass'                          // 'dark' или 'glass'
}
```

## Прочее

- **Соцсети и лаунчер** — в `data/site.js`. Если у соцсети пустой `url`, карточка показывается без ссылки (так сейчас у YouTube).
- **Картинки** лучше сжимать: скриншоты до ~1400 px по ширине, формат JPG.
- **Шрифты** Cormorant Garamond и Plus Jakarta Sans подключаются с Google Fonts (для кириллицы в заголовках и основного текста). Constantine лежит в папке сайта.
- Если раздел (новости, игры, инструменты) оставить пустым, он скроется сам.
