// Общие тексты сайта: блок «О нас», лаунчер, соцсети, подвал.
window.IRIS = window.IRIS || {};

IRIS.site = {
  about: {
    title: 'Мы — инди-команда «Iris»',
    text: 'Создаём атмосферные инди-игры и удобные инструменты для разработчиков. Шрифт «Constantine» и эффект матового стекла формируют наш фирменный стиль.'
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
    { name: 'Telegram',  handle: 't.me/obrazec9',        url: 'https://t.me/obrazec9',        badge: 'TG', color: '#2aabee' },
    { name: 'GitHub',    handle: 'The-Iris-Studio',      url: 'https://github.com/The-Iris-Studio', badge: 'GH', color: '#e8e6f0' },
    { name: 'YouTube',   handle: 'Канал студии Iris',    url: 'https://youtube.com/@rolics_vin?si=I7kE66RpSPxeTNF_', badge: 'YT', color: '#ff6b6b' }
  ],

  footer: '© 2026 Iris Studio'
};
