// Общие тексты сайта: блок «О нас», лаунчер, соцсети, подвал.
window.IRIS = window.IRIS || {};

IRIS.site = {
  about: {
    title: 'Мы — инди-команда «Iris»',
    text: 'Создаём атмосферные инди-игры и удобные инструменты для разработчиков.'
  },

  launcher: {
    title: 'Все игры в одном окне',
    text: 'Позволяет скачивать и обновлять наши игры в один клик.',
    button: 'Скачать лаунчер',
    url: 'https://github.com/The-Iris-Studio/products/raw/refs/heads/main/Launcher.exe',
    image: 'assets/img/launcher.jpg'
  },

  // Карточки соцсетей. Если url пустой — карточка показывается без ссылки.
  // badge — короткая надпись в цветном значке, color — цвет значка.
  socials: [
    { name: 'ВКонтакте', handle: 'vk.ru/club239057834', url: 'https://vk.ru/club239057834', badge: 'VK', color: '#5b8def' },
    { name: 'GitHub',    handle: 'The-Iris-Studio',      url: 'https://github.com/The-Iris-Studio', badge: 'GH', color: '#e8e6f0' },
  ],

  footer: '© 2026 Iris Studio'
};
