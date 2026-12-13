// Инструменты. Новый инструмент — новый блок { ... } в массиве.
//
// Поля:
//   title      — название
//   text       — описание
//   url        — ссылка (обычно GitHub)
//   urlLabel   — как показать ссылку текстом
//   icon       — путь к картинке-иконке ИЛИ 'branch' (встроенный значок «ветка git»); можно не указывать
//   style      — 'dark' (тёмная карточка) или 'glass' (матовое стекло, по умолчанию)
window.IRIS = window.IRIS || {};

IRIS.tools = [
  {
    title: 'Iris Notes',
    text: 'Аддон для Godot, позволяющий создавать записки и прикреплять подсказки к файлам.',
    url: 'https://github.com/The-Iris-Studio/iris_notes',
    urlLabel: 'github.com/The-Iris-Studio/iris_notes',
    icon: 'assets/img/tools/iris-notes.jpg',
    style: 'dark'
  },
  {
    title: 'Открытый код',
    text: 'Новые аддоны и утилиты студии в GitHub.',
    url: 'https://github.com/The-Iris-Studio',
    urlLabel: 'github.com/The-Iris-Studio',
    icon: 'branch',
    style: 'glass'
  }
];
