/* КвадроПлюс — веб-приложение, повторяющее мобильное приложение ru.anapa.kvadroplus (v1.1).
   Контент, экраны и логика перенесены из Kotlin/Jetpack Compose исходников. */
(function () {
  'use strict';

  var DATA = window.KVADRO_DATA || { prices: [], gallery: [], posts: [] };
  var FALLBACK_PRICES = Array.isArray(DATA.prices) ? DATA.prices : [];
  var FALLBACK_GALLERY = Array.isArray(DATA.gallery) ? DATA.gallery : [];
  var FALLBACK_POSTS = Array.isArray(DATA.posts) ? DATA.posts.slice() : [];

  var APP_NAME = 'КвадроПлюс';
  var APP_TAGLINE = 'Экскурсии на квадроциклах в Анапе';
  var HERO_SUBTITLE = 'С полной безопасностью — ваш идеальный отдых начинается здесь';
  var VERSION = '1.1';
  var SHARE_LINK = 'https://kvadroplus.gitverse.site/app.html';

  var TICKER = [
    '🔥 Работаем круглогодично!',
    '🏍️ Новые живописные маршруты по горам и побережью',
    '🌊 Работаем каждый день без выходных',
    '🎁 Подарочные сертификаты в наличии',
    '📍 Захватывающие виды Кавказских гор'
  ];

  var FEATURES = [
    { icon: '🏔️', title: 'Проходимость любых дорог', description: 'Горы, побережье и бездорожье — пройдём там, где не проедет обычный автомобиль.' },
    { icon: '⭐', title: 'Безопасность 2020–2026', description: 'Современные квадроциклы, подходящие и для фотосессий.' },
    { icon: '🔥', title: 'Мощные квадроциклы', description: 'Техника последних лет для уверенной и динамичной езды.' },
    { icon: '🔧', title: 'Комфорт в деталях', description: 'Электроусилитель руля, подогрев ручек и удобная посадка.' },
    { icon: '🎯', title: 'Опытные инструктора', description: 'Поможем новичкам и подготовим к маршруту.' },
    { icon: '🗺️', title: 'Разнообразие маршрутов', description: 'Горы, побережье, смотровые площадки и живописные точки.' }
  ];

  var ROUTE_POINTS = [
    { id: 1, title: 'Легендарные 300 ступеней', description: 'Стартовая точка маршрута с видами на побережье.' },
    { id: 2, title: 'Впечатляющие 800 ступеней', description: 'Живописная зона с панорамами и пейзажами.' },
    { id: 3, title: 'Автокемпинг «Рай»', description: 'Уютное место для остановки и отдыха.' },
    { id: 4, title: 'Знаменитое Ласточкино гнездо', description: 'Известная смотровая площадка Анапы.' },
    { id: 5, title: 'Геокупола «Белые Шары»', description: 'Необычная локация на Лысой горе для фото.' },
    { id: 6, title: 'Величественные Кавказские горы', description: 'Маршрут с видами на горы и окрестности.' }
  ];

  var ADVENTURE = {
    duration: 'Продолжительность: от 1 до 4 часов',
    difficulty: 'Уровень сложности: средний',
    audience: 'Для кого: профи и новички'
  };

  var PROMOS = [
    { id: 1, title: '🔥 Акции каждый день', description: 'Свежие предложения сезона — уточняйте при бронировании.' },
    { id: 2, title: '🎁 Скидки каждый день', description: 'Постоянные скидки для гостей и компаний.' },
    { id: 3, title: '🎉 Розыгрыш еженедельно', description: 'Участвуй и получай бонусы каждую неделю.' }
  ];

  var CERTIFICATES = [
    { id: 1, title: 'Сертификат на 1 час', description: 'Подарок на короткую экскурсию — первое знакомство с квадроциклом.', priceLabel: '4 500 ₽' },
    { id: 2, title: 'Сертификат на 2 часа', description: 'Подарок на оптимальный маршрут: горы, побережье и фототочки.', priceLabel: '7 000 ₽' },
    { id: 3, title: 'Сертификат на 2 ч 30 мин', description: 'Подарок на расширенный маршрут с дегустацией кубанской продукции (сыр, мёд).', priceLabel: '8 000 ₽' },
    { id: 4, title: 'Сертификат на 3 часа', description: 'Подарок на максимальный маршрут по главным локациям Анапы.', priceLabel: '10 000 ₽' },
    { id: 5, title: 'Сертификат на 3 часа с бассейном', description: 'Подарок на маршрут с купанием в бассейне (в сезон).', priceLabel: '9 500 ₽' }
  ];

  var CONTACTS = {
    phone: '+79002476665',
    whatsapp: '+79002476665',
    telegram: '@kvadroplusklub',
    address: 'г. Анапа, ул. Поликарпова, 38',
    workSchedule: 'Ежедневно, без выходных',
    email: '89002476665@bk.ru',
    max: 'https://max.ru/u/f9LHodD0cOJ1ExdX5teFjj_XERNw5JEzEal7cBUUDZgV_JBbZoltmQ4su84',
    vk: 'https://vk.com/kvadroplusclub',
    vkMessages: 'https://vk.me/kvadroplusclub'
  };

  var SCREENS = {
    home: { title: 'КвадроПлюс' },
    routes: { title: 'Маршруты' },
    prices: { title: 'Цены' },
    gallery: { title: 'Галерея' },
    news: { title: 'Новости' },
    certificates: { title: 'Подарочные сертификаты' },
    rules: { title: 'Правила сертификата' },
    faq: { title: 'Вопросы и ответы' },
    contacts: { title: 'Контакты' },
    booking: { title: 'Записаться' }
  };

  var MENU = [
    { key: 'home', emoji: '🏠', label: 'Главная' },
    { key: 'routes', emoji: '🗺️', label: 'Маршруты' },
    { key: 'prices', emoji: '💰', label: 'Цены' },
    { key: 'gallery', emoji: '📷', label: 'Галерея' },
    { key: 'news', emoji: '📰', label: 'Новости' },
    { key: 'certificates', emoji: '🎁', label: 'Сертификаты' },
    { key: 'faq', emoji: '❓', label: 'Вопросы и ответы' },
    { key: 'contacts', emoji: '📞', label: 'Контакты' },
    { key: 'booking', emoji: '🏍️', label: 'Записаться' }
  ];

  var REPO_BLOG = 'https://raw.githubusercontent.com/avegkom-ai/kvadroplus/main/blog/';
  var REPO_CDN = 'https://cdn.jsdelivr.net/gh/avegkom-ai/kvadroplus@main/blog/';
  var IS_FILE = location.protocol === 'file:';

  // Порядок источников данных на сайте: свой домен (GitVerse Pages кладёт JSON в корень),
  // затем GitHub-зеркало, затем jsDelivr. На локальном файле — GitHub и jsDelivr.
  function dataUrls(file) {
    var suffix = file + '?t=' + Date.now();
    var urls = [];
    if (!IS_FILE) {
      try { urls.push(new URL('../' + suffix, location.href).href); } catch (e) { /* не удалось построить адрес */ }
    }
    urls.push(REPO_BLOG + suffix, REPO_CDN + suffix);
    return urls;
  }
  var RULES = {
    lead: 'Подарите не просто подарок — подарите настоящее приключение. Подарочный сертификат «КвадроПлюс» открывает доступ к незабываемым экскурсиям на квадроциклах по самым живописным маршрутам Анапы.',
    generalTitle: 'Общие положения',
    generalText: 'Подарочный сертификат подтверждает право владельца воспользоваться услугами компании «КвадроПлюс» в пределах выбранного тарифа или номинала. Использование сертификата означает согласие с настоящими правилами.',
    mainRules: [
      { num: '01', title: 'Срок действия', text: 'Подарочный сертификат действует 12 месяцев с даты приобретения, если иной срок не указан при покупке. Рекомендуем использовать сертификат заранее, особенно в высокий туристический сезон, когда количество свободных мест ограничено.' },
      { num: '02', title: 'Предварительное бронирование', text: 'Для использования сертификата необходимо заранее связаться с менеджером компании и согласовать удобную дату, время, количество участников и маршрут экскурсии. Это позволяет подготовить технику и обеспечить максимальный комфорт.' },
      { num: '03', title: 'Использование сертификата', text: 'Сертификат можно использовать для оплаты экскурсии, соответствующей его номиналу или указанному тарифу. Если стоимость выбранной программы выше, возможна доплата разницы.' },
      { num: '04', title: 'Передача другому человеку', text: 'Сертификат не является именным. Его можно подарить родственникам, друзьям, коллегам или близким без дополнительного оформления.' },
      { num: '05', title: 'Перенос поездки', text: 'Если вы не можете приехать в назначенное время, сообщите нам заранее. Мы постараемся подобрать другую удобную дату при наличии свободных мест.' },
      { num: '06', title: 'Погодные условия', text: 'Безопасность участников всегда находится на первом месте. При неблагоприятных погодных условиях компания вправе перенести экскурсию на другую дату без потери действия подарочного сертификата.' }
    ],
    additionalTitle: 'Дополнительные условия',
    additionalText: 'Мы стремимся сделать каждую поездку максимально комфортной, поэтому просим ознакомиться с дополнительными правилами до бронирования экскурсии.',
    extraRules: [
      { num: '07', title: 'Безопасность', text: 'Перед началом экскурсии каждый участник проходит обязательный инструктаж по управлению квадроциклом и правилам поведения на маршруте. Защитный шлем и необходимая экипировка предоставляются компанией бесплатно.' },
      { num: '08', title: 'Отказ в предоставлении услуги', text: 'Компания вправе отказать в проведении экскурсии лицам, находящимся в состоянии алкогольного или наркотического опьянения, а также участникам, нарушающим требования инструктора или создающим угрозу безопасности окружающих.' },
      { num: '09', title: 'Возврат денежных средств', text: 'Подарочный сертификат не подлежит обмену на денежные средства полностью или частично. Он предназначен исключительно для оплаты услуг компании «КвадроПлюс».' },
      { num: '10', title: 'Возраст участников', text: 'Самостоятельное управление квадроциклом осуществляется в соответствии с действующими правилами компании. Несовершеннолетние участники могут принимать участие только в сопровождении взрослых либо в качестве пассажиров, если это допускается выбранным маршрутом.' },
      { num: '11', title: 'Утрата сертификата', text: 'При потере сертификата рекомендуем незамедлительно обратиться к менеджеру компании. Если покупка подтверждается по внутренней базе, сертификат может быть восстановлен.' },
      { num: '12', title: 'Форс-мажор', text: 'При возникновении обстоятельств, не зависящих от компании (непогода, ограничения, чрезвычайные ситуации), дата экскурсии переносится на ближайшее удобное время.' }
    ],
    whyTitle: 'Почему подарочный сертификат КвадроПлюс — лучший подарок?',
    whyText: 'Эмоции ценятся гораздо больше вещей. Наш сертификат — это возможность подарить человеку яркие впечатления, красивые виды Анапы, адреналин и воспоминания, которые останутся на долгие годы.',
    whyBullets: [
      { icon: '✓', title: 'Яркие эмоции', text: 'Вместо очередного стандартного подарка вы дарите настоящее приключение, которое невозможно забыть.' },
      { icon: '★', title: 'Любая дата', text: 'Получатель самостоятельно выбирает удобный день и время поездки, что делает подарок максимально комфортным.' },
      { icon: '❤', title: 'Для каждого', text: 'Сертификат станет отличным подарком для любимого человека, родителей, друзей, коллег, молодожёнов, именинников и всех, кто любит активный отдых.' },
      { icon: '🏔', title: 'Лучшие маршруты Анапы', text: 'Наши экскурсии проходят по живописным лесным дорогам, горным тропам, смотровым площадкам и красивым природным местам.' },
      { icon: '📷', title: 'Фото на память', text: 'Во время маршрута предусмотрены остановки в самых красивых местах, где можно сделать эффектные фотографии и сохранить лучшие моменты путешествия.' },
      { icon: '🛡', title: 'Полная безопасность', text: 'Перед каждым выездом проводится инструктаж, выдается защитная экипировка, а группу сопровождает опытный инструктор.' }
    ],
    includeTitle: 'Что входит в подарок',
    includeBullets: [
      { icon: '01', title: 'Современный квадроцикл', text: 'Полностью подготовленная техника, регулярное техническое обслуживание и высокий уровень комфорта.' },
      { icon: '02', title: 'Защитная экипировка', text: 'Шлем, перчатки, защитные очки и всё необходимое для безопасной поездки.' },
      { icon: '03', title: 'Сопровождение инструктора', text: 'На протяжении всего маршрута рядом находится профессиональный инструктор, который помогает участникам и делает путешествие максимально комфортным.' }
    ],
    faqTitle: 'Часто задаваемые вопросы',
    faqText: '',
    faq: [
      { question: 'Вы работаете зимой?', answer: 'Да, мы работаем круглогодично.' },
      { question: 'Вы выдаёте экипировку?', answer: 'Да: шлем, подшлемник, очки, по необходимости — комбинезон.' },
      { question: 'На одном квадроцикле можем ехать вдвоём?', answer: 'Да, квадроциклы у нас большие, двухместные.' },
      { question: 'Можно ли управлять квадроциклом без в/у?', answer: 'Только с инструктором и на специально отведённых участках.' }
    ],
    ctaTitle: 'Подарите эмоции, которые останутся на всю жизнь',
    ctaText: 'Экскурсия на квадроциклах — это яркие впечатления, красивые пейзажи, новые эмоции и отличный подарок для любого праздника.'
  };
  var MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var MONTHS_NOM = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  var SLOTS = (function () {
    var out = [];
    for (var h = 9; h <= 18; h++) out.push((h < 10 ? '0' : '') + h + ':00');
    return out;
  })();

  var PRICE_OPTIONS = FALLBACK_PRICES.map(function (p) {
    return { id: Number(p.id), title: String(p.title || ''), duration: String(p.duration || ''), priceLabel: String(p.priceLabel || ''), description: String(p.description || ''), includes: Array.isArray(p.includes) ? p.includes.map(String) : [] };
  });

  // Услуги для онлайн-записи — как в разделе «Услуги» ВКонтакте (кнопка «Записаться»):
  // только индивидуальные услуги, без групповых событий.
  var SERVICE_CATS = [
    { id: 'tourism', title: 'Туризм и отдых' },
    { id: 'business', title: 'Деловые услуги' }
  ];
  var SERVICES = [
    { id: 1, cat: 'tourism', title: 'Экскурсия на квадроциклах — 1 час', duration: '60 мин', priceLabel: '4 500 ₽', description: 'Короткий маршрут для первого знакомства с квадроциклом.' },
    { id: 2, cat: 'tourism', title: 'Экскурсия на квадроциклах — 2 часа', duration: '2 ч', priceLabel: '7 000 ₽', description: 'Оптимальный формат: горы, побережье и фототочки.' },
    { id: 3, cat: 'tourism', title: 'Экскурсия на квадроциклах — 2 ч 30 мин', duration: '2 ч 30 мин', priceLabel: '8 000 ₽', description: 'Расширенный маршрут с дегустацией кубанской продукции (сыр, мёд).' },
    { id: 4, cat: 'tourism', title: 'Экскурсия на квадроциклах — 3 часа', duration: '3 ч', priceLabel: '9 500 ₽', description: 'Максимальный маршрут по главным локациям Анапы.' },
    { id: 5, cat: 'tourism', title: 'Экскурсия на квадроциклах — 3 часа с купанием в бассейне', duration: '3 ч', priceLabel: '9 000 ₽', description: 'Маршрут с купанием в бассейне (в сезон).' },
    { id: 6, cat: 'tourism', title: 'Экскурсия к Кипарисовому озеру (Сукко)', duration: '4 ч', priceLabel: '18 000 ₽', description: 'Продолжительный маршрут к озеру Сукко (Кипарисово озеро).' },
    { id: 7, cat: 'business', title: 'Сертификат 1 час', duration: '60 мин', priceLabel: '4 500 ₽', description: 'Подарочный сертификат на часовую экскурсию.' },
    { id: 8, cat: 'business', title: 'Сертификат 2 часа', duration: '2 ч', priceLabel: '7 000 ₽', description: 'Подарочный сертификат на двухчасовую экскурсию.' },
    { id: 9, cat: 'business', title: 'Сертификат 4–5 часов', duration: '4 ч', priceLabel: '18 000 ₽', description: 'Подарочный сертификат на поездку к Кипарисовому озеру.' }
  ];

  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function digits(value) { return String(value == null ? '' : value).replace(/\D/g, ''); }

  function parseAmount(label) {
    var d = digits(label);
    return d ? parseInt(d, 10) : 0;
  }

  function formatMoney(amount) {
    return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';
  }

  function formatPhoneForMessage(raw) {
    var d = digits(raw);
    if (d.length === 11 && (d.charAt(0) === '7' || d.charAt(0) === '8')) {
      var n = d.charAt(0) === '8' ? '7' + d.slice(1) : d;
      return '+7 (' + n.slice(1, 4) + ') ' + n.slice(4, 7) + '-' + n.slice(7, 9) + '-' + n.slice(9, 11);
    }
    if (d.length === 10) return '+7 (' + d.slice(0, 3) + ') ' + d.slice(3, 6) + '-' + d.slice(6, 8) + '-' + d.slice(8, 10);
    return String(raw || '');
  }

  function formatPhoneInput(raw) {
    var d = digits(raw);
    if (!d) return '';
    if (d.charAt(0) === '8' || d.charAt(0) === '7') d = d.slice(1);
    d = d.slice(0, 10);
    if (!d) return '+7 ';
    var res = '+7 (' + d.slice(0, 3);
    if (d.length >= 3) res += ')';
    if (d.length > 3) res += ' ' + d.slice(3, 6);
    if (d.length > 6) res += '-' + d.slice(6, 8);
    if (d.length > 8) res += '-' + d.slice(8, 10);
    return res;
  }

  function formatNewsDate(raw) {
    var parts = String(raw || '').split('-');
    if (parts.length !== 3) return raw;
    var day = parts[2].replace(/^0+/, '') || '0';
    var mi = parseInt(parts[1], 10) - 1;
    if (!(mi >= 0 && mi < 12)) return raw;
    return day + ' ' + MONTHS_GEN[mi] + ' ' + parts[0];
  }

  function formatDateDisplay(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return '';
    var mi = parseInt(m[2], 10) - 1;
    if (mi < 0 || mi > 11) return '';
    return parseInt(m[3], 10) + ' ' + MONTHS_GEN[mi] + ' ' + m[1];
  }

  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isoOfDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayIso() { return isoOfDate(new Date()); }

  function certMessage(c) {
    return 'Здравствуйте! Хочу приобрести подарочный сертификат: ' + c.title + '. ' + c.description + ' Прошу связаться со мной.';
  }

  var LOCAL_IMAGES = (function () {
    var set = {};
    FALLBACK_POSTS.forEach(function (p) { if (p.image && p.image.indexOf('assets/') === 0) set[p.image] = true; });
    FALLBACK_GALLERY.forEach(function (g) { if (g.image && g.image.indexOf('assets/') === 0) set[g.image] = true; });
    return set;
  })();

  function localFallback(remoteUrl, kind) {
    var m = String(remoteUrl || '').match(kind === 'gallery' ? /\/gallery\/([^/?#]+)$/ : /\/images\/([^/?#]+)$/);
    if (!m) return '';
    var rel = 'assets/' + (kind === 'gallery' ? 'gallery' : 'images') + '/' + m[1];
    return LOCAL_IMAGES[rel] ? rel : '';
  }

  var state = {
    screen: 'home',
    theme: 'dark',
    drawerOpen: false,
    prices: { items: FALLBACK_PRICES, live: false, loading: false, loaded: false, failed: false, loadedAt: 0 },
    gallery: { items: FALLBACK_GALLERY, live: false, loading: false, loaded: false, failed: false, loadedAt: 0 },
    news: { posts: FALLBACK_POSTS.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }), live: false, loading: false, loaded: false, failed: false, loadedAt: 0 },
    booking: { step: 0, name: '', phone: '', dateIso: '', dateDisplay: '', people: 2, quads: 1, pkgId: null, svcCat: 'tourism', slot: null, comment: '', error: null, submitted: false },
    certSent: false,
    pending: null,
    picker: null
  };

  var toastTimer = null;
  var modalOpen = false;
  var lastFocusedBeforeModal = null;
  var themeChosenByUser = false;
  var deferredInstallPrompt = null;
  var installBannerDismissed = false;
  var installBannerTimer = null;
  var installHelpOpen = false;

  function $(id) { return document.getElementById(id); }

  function showToast(text) {
    var el = $('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 3800);
  }

  function applyTheme(persist) {
    var dark = state.theme === 'dark';
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    var emoji = $('themeEmoji'); if (emoji) emoji.textContent = dark ? '🌙' : '☀️';
    var label = $('themeLabel'); if (label) label.textContent = dark ? 'Тёмная тема' : 'Светлая тема';
    var toggle = $('themeToggle'); if (toggle) toggle.setAttribute('aria-checked', dark ? 'true' : 'false');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0E0F12' : '#F6F6F8');
    if (persist) {
      try { localStorage.setItem('kvadro_theme', state.theme); } catch (e) { /* хранилище недоступно */ }
    }
  }

  function isDesktop() {
    try { return window.matchMedia('(min-width: 900px)').matches; } catch (e) { return window.innerWidth >= 900; }
  }

  function syncDrawerA11y() {
    var drawer = $('drawer');
    if (!drawer) return;
    if (isDesktop()) {
      drawer.removeAttribute('role'); drawer.removeAttribute('aria-modal'); drawer.removeAttribute('aria-hidden'); drawer.removeAttribute('inert');
      var main = $('main'); if (main) main.inert = false;
    } else {
      drawer.setAttribute('role', 'dialog');
      drawer.setAttribute('aria-modal', 'true');
      if (state.drawerOpen) { drawer.removeAttribute('inert'); drawer.removeAttribute('aria-hidden'); }
      else { drawer.setAttribute('inert', ''); drawer.setAttribute('aria-hidden', 'true'); }
    }
  }

  function setDrawer(open, silent) {
    if (isDesktop()) open = false;
    var wasOpen = state.drawerOpen;
    state.drawerOpen = !!open;
    var drawer = $('drawer'), scrim = $('scrim'), burger = $('burger'), main = $('main');
    if (drawer) drawer.classList.toggle('open', state.drawerOpen);
    if (scrim) scrim.hidden = !state.drawerOpen;
    if (burger) burger.setAttribute('aria-expanded', state.drawerOpen ? 'true' : 'false');
    document.body.classList.toggle('drawer-locked', state.drawerOpen);
    if (main && !isDesktop()) main.inert = state.drawerOpen;
    syncDrawerA11y();
    if (state.drawerOpen && drawer) {
      var first = drawer.querySelector('button, a');
      if (first) { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }
    } else if (wasOpen && !silent && burger && !isDesktop()) {
      try { burger.focus({ preventScroll: true }); } catch (e) { burger.focus(); }
    }
  }

  function renderNav() {
    var nav = $('nav');
    if (!nav) return;
    nav.innerHTML = MENU.map(function (m) {
      var active = state.screen === m.key;
      return '<a class="nav-item' + (active ? ' active' : '') + '" href="#/' + m.key + '" data-action="nav" data-screen="' + m.key + '"' + (active ? ' aria-current="page"' : '') + '><span class="nav-emoji" aria-hidden="true">' + m.emoji + '</span><span>' + esc(m.label) + '</span></a>';
    }).join('');
  }
  function spinnerHtml(label) {
    return '<div class="spinner-wrap" role="status" aria-label="' + esc(label) + '"><div class="spinner" aria-hidden="true"></div></div>';
  }

  function screenHome() {
    return '<div class="content stack">' +
      '<section class="card card--primary hero-card" aria-label="О компании">' +
        '<h2 class="hero-title">' + esc(APP_NAME) + '</h2>' +
        '<p class="hero-tagline">' + esc(APP_TAGLINE) + '</p>' +
        '<p class="hero-sub">' + esc(HERO_SUBTITLE) + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn--filled" href="#/booking" data-action="nav" data-screen="booking">Записаться</a>' +
          '<a class="btn btn--outlined btn--hero-outline" href="tel:' + esc(CONTACTS.phone) + '">Позвонить</a>' +
        '</div>' +
      '</section>' +
      '<h2 class="section-title">КвадроПлюс в фактах</h2>' +
      '<div class="grid grid--facts">' + TICKER.map(function (fact) { return '<div class="card fact-card">' + esc(fact) + '</div>'; }).join('') + '</div>' +
      '<h2 class="section-title">Почему выбирают нас</h2>' +
      '<div class="grid grid--features">' + FEATURES.map(function (f) {
        return '<article class="card feature-row"><span class="feature-icon" aria-hidden="true">' + f.icon + '</span><div><div class="feature-title">' + esc(f.title) + '</div><div class="feature-desc">' + esc(f.description) + '</div></div></article>';
      }).join('') + '</div>' +
      '<h2 class="section-title">Акции</h2>' +
      '<div class="grid grid--promos">' + PROMOS.map(function (p) {
        return '<article class="card card--secondary promo-card"><div class="promo-title">' + esc(p.title) + '</div><div class="promo-desc">' + esc(p.description) + '</div></article>';
      }).join('') + '</div>' +
    '</div>';
  }

  function screenRoutes() {
    return '<div class="content stack stack--sm">' +
      '<section class="card card--primary intro-card"><h2 class="card-title h3">Уникальное приключение</h2>' +
        '<p class="small line">' + esc(ADVENTURE.duration) + '</p>' +
        '<p class="small line">' + esc(ADVENTURE.difficulty) + '</p>' +
        '<p class="small line">' + esc(ADVENTURE.audience) + '</p>' +
      '</section>' +
      '<div class="grid grid--routes">' + ROUTE_POINTS.map(function (p) {
        return '<article class="card"><h3 class="card-title">' + esc(p.title) + '</h3><p class="card-text">' + esc(p.description) + '</p></article>';
      }).join('') + '</div>' +
    '</div>';
  }

  function screenPrices() {
    var s = state.prices;
    if (s.loading && !s.loaded) return spinnerHtml('Загрузка цен');
    var cards = s.items.map(function (opt) {
      return '<article class="card price-card">' +
        '<h3 class="card-title">' + esc(opt.title) + '</h3>' +
        '<p class="price-meta">' + esc(opt.duration) + ' • ' + esc(opt.priceLabel) + '</p>' +
        '<p class="card-text price-desc">' + esc(opt.description) + '</p>' +
        (opt.includes && opt.includes.length ? '<ul class="plain-list includes">' + opt.includes.map(function (line) { return '<li>• ' + esc(line) + '</li>'; }).join('') + '</ul>' : '') +
      '</article>';
    }).join('');
    var failed = s.failed && !s.loading;
    var localRefresh = IS_FILE && !failed && !s.loading ? '<button type="button" class="btn btn--text btn--full" data-action="refresh-prices">Обновить с сайта</button>' : '';
    return '<div class="content stack stack--sm">' +
      (failed ? '<p class="data-status" role="status">Не удалось обновить цены — показаны сохранённые.</p>' : '') +
      '<div class="grid grid--prices">' + cards + '</div>' +
      localRefresh +
      (failed ? '<button type="button" class="btn btn--text btn--full" data-action="refresh-prices">Обновить цены</button>' : '') +
    '</div>';
  }

  function screenGallery() {
    var s = state.gallery;
    if (s.loading && !s.loaded) return spinnerHtml('Загрузка галереи');
    var cards = s.items.map(function (photo) {
      var fallback = photo.image && photo.image.indexOf('assets/') !== 0 ? localFallback(photo.image, 'gallery') : '';
      var img = photo.image ? '<img src="' + esc(photo.image) + '" alt="' + esc(photo.title) + '" decoding="async"' + (fallback ? ' data-fallback="' + esc(fallback) + '"' : '') + '>' : '';
      return '<figure class="photo-card">' + img + '<figcaption>' + esc(photo.title) + '</figcaption></figure>';
    }).join('');
    var failed = s.failed && !s.loading;
    var localRefresh = IS_FILE && !failed && !s.loading ? '<button type="button" class="btn btn--text btn--full" data-action="refresh-gallery">Обновить с сайта</button>' : '';
    return '<div class="content stack stack--sm">' +
      (failed ? '<p class="data-status" role="status">Не удалось обновить галерею — показаны сохранённые фото.</p>' : '') +
      '<div class="grid grid--gallery">' + cards + '</div>' +
      localRefresh +
      (failed ? '<button type="button" class="btn btn--text btn--full" data-action="refresh-gallery">Обновить галерею</button>' : '') +
    '</div>';
  }

  function newsBodyHtml(body) {
    return String(body || '').split(/\r?\n/).map(function (line) {
      var t = line.trim();
      if (!t) return '<div class="news-gap" aria-hidden="true"></div>';
      if (t.indexOf('## ') === 0) return '<h4 class="news-sub">' + esc(t.slice(3)) + '</h4>';
      return '<p class="news-p">' + esc(t) + '</p>';
    }).join('');
  }

  function newsCardHtml(post, eager) {
    var fallback = post.image && post.image.indexOf('assets/') !== 0 ? localFallback(post.image, 'news') : '';
    var img = post.image ? '<img class="news-img" src="' + esc(post.image) + '" alt=""' + (eager ? '' : ' loading="lazy"') + ' decoding="async"' + (fallback ? ' data-fallback="' + esc(fallback) + '"' : '') + '>' : '';
    return '<article class="news-card">' + img +
      '<div class="news-body">' +
        '<div class="news-date">' + esc(formatNewsDate(post.date)) + '</div>' +
        '<h3 class="news-title">' + esc(post.title) + '</h3>' +
        newsBodyHtml(post.body) +
      '</div>' +
    '</article>';
  }

  function screenNews() {
    var s = state.news;
    if (s.loading && !s.loaded) return spinnerHtml('Загрузка новостей');
    if (!s.posts.length) return '<div class="content"><div class="empty-state">Пока нет новостей</div></div>';
    var failed = s.failed && !s.loading;
    var localRefresh = IS_FILE && !failed && !s.loading ? '<button type="button" class="btn btn--text btn--full" data-action="refresh-news">Обновить с сайта</button>' : '';
    return '<div class="content stack">' +
      (failed ? '<p class="data-status" role="status">Не удалось обновить новости — показаны сохранённые.</p>' : '') +
      '<div class="news-grid">' + s.posts.map(function (post, i) { return newsCardHtml(post, i < 3); }).join('') + '</div>' +
      localRefresh +
      (failed ? '<button type="button" class="btn btn--text btn--full" data-action="refresh-news">Обновить новости</button>' : '') +
    '</div>';
  }
  function screenCertificates() {
    var sent = state.certSent ? '<div class="card card--primary sent-card" role="status">Заявка на сертификат отправлена! Мы свяжемся с вами.</div>' : '';
    var cards = CERTIFICATES.map(function (c) {
      return '<article class="card cert-card">' +
        '<div class="cert-main">' +
          '<h3 class="card-title">' + esc(c.title) + '</h3>' +
          '<p class="price-meta">' + esc(c.priceLabel) + '</p>' +
          '<p class="card-text">' + esc(c.description) + '</p>' +
        '</div>' +
        '<button type="button" class="btn btn--filled btn--full" data-action="cert-buy" data-id="' + c.id + '">Купить сертификат</button>' +
      '</article>';
    }).join('');
    return '<div class="content stack stack--sm">' + sent +
      '<div class="grid grid--certs">' + cards + '</div>' +
      '<a class="btn btn--outlined btn--full" href="#/rules" data-action="nav" data-screen="rules">Правила использования сертификата</a>' +
    '</div>';
  }

  function proseHtml(title, text) {
    return '<div class="prose"><h2 class="prose-title">' + esc(title) + '</h2>' + (text ? '<p class="prose-text">' + esc(text) + '</p>' : '') + '</div>';
  }

  function ruleCardHtml(rule) {
    return '<article class="card rule-card"><span class="rule-num" aria-hidden="true">' + esc(rule.num) + '</span><div class="rule-body"><h3 class="card-title">' + esc(rule.title) + '</h3><p class="card-text">' + esc(rule.text) + '</p></div></article>';
  }

  function bulletCardHtml(b) {
    return '<article class="card bullet-card"><span class="bullet-icon" aria-hidden="true">' + esc(b.icon) + '</span><div class="bullet-body"><h3 class="card-title">' + esc(b.title) + '</h3><p class="card-text">' + esc(b.text) + '</p></div></article>';
  }

  function faqCardHtml(f, index, scope) {
    var answer = f.answer && String(f.answer).trim() ? esc(f.answer) : 'Ответ уточняйте у менеджера: ' + esc(CONTACTS.phone);
    return '<div class="faq-card">' +
      '<button type="button" class="faq-head" aria-expanded="false" aria-controls="faq-' + scope + '-' + index + '" data-action="faq-toggle">' +
        '<span class="faq-q">' + esc(f.question) + '</span><span class="faq-sign" aria-hidden="true">+</span>' +
      '</button>' +
      '<div class="faq-answer" id="faq-' + scope + '-' + index + '" hidden>' + answer + '</div>' +
    '</div>';
  }

  function screenRules() {
    var d = RULES;
    return '<div class="content stack stack--sm rules-wrap">' +
      '<div class="card card--primary">' + esc(d.lead) + '</div>' +
      proseHtml(d.generalTitle, d.generalText) +
      d.mainRules.map(ruleCardHtml).join('') +
      proseHtml(d.additionalTitle, d.additionalText) +
      d.extraRules.map(ruleCardHtml).join('') +
      proseHtml(d.whyTitle, d.whyText) +
      d.whyBullets.map(bulletCardHtml).join('') +
      '<h2 class="section-title prose-heading">' + esc(d.includeTitle) + '</h2>' +
      d.includeBullets.map(bulletCardHtml).join('') +
      proseHtml(d.faqTitle, d.faqText) +
      d.faq.map(function (f, i) { return faqCardHtml(f, i, 'rules'); }).join('') +
      '<section class="card card--secondary cta-card">' +
        '<h3 class="card-title">' + esc(d.ctaTitle) + '</h3>' +
        '<p class="small cta-text">' + esc(d.ctaText) + '</p>' +
        '<a class="btn btn--filled btn--full" href="#/booking" data-action="nav" data-screen="booking">Забронировать экскурсию</a>' +
      '</section>' +
    '</div>';
  }

  function screenFaq() {
    var d = RULES;
    return '<div class="content stack stack--sm faq-wrap">' +
      (d.faqText && String(d.faqText).trim() ? '<p class="small muted" style="margin:0">' + esc(d.faqText) + '</p>' : '') +
      d.faq.map(function (f, i) { return faqCardHtml(f, i, 'faq'); }).join('') +
      '<a class="btn btn--filled btn--full" href="#/booking" data-action="nav" data-screen="booking">Записаться на экскурсию</a>' +
    '</div>';
  }

  function contactCardHtml(opts) {
    var chev = opts.href ? '<span class="contact-chev" aria-hidden="true">›</span>' : '';
    var iconHtml = opts.iconHtml ? opts.iconHtml : esc(opts.icon || '');
    var inner = '<span class="contact-icon" aria-hidden="true">' + iconHtml + '</span>' +
      '<span class="contact-body"><span class="contact-label">' + esc(opts.label) + '</span><span class="contact-value">' + esc(opts.value) + '</span></span>' + chev;
    if (opts.href) {
      var target = opts.external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return '<a class="card contact-card" href="' + esc(opts.href) + '"' + target + '>' + inner + '</a>';
    }
    return '<div class="card contact-card">' + inner + '</div>';
  }

  function screenContacts() {
    var tgUser = CONTACTS.telegram.replace(/^@/, '');
    var mapUrl = 'https://2gis.ru/search/' + encodeURIComponent(CONTACTS.address);
    return '<div class="content stack stack--sm">' +
      '<h2 class="section-title">Способы связи</h2>' +
      '<div class="grid grid--contacts">' +
        contactCardHtml({ icon: '📞', label: 'Телефон', value: CONTACTS.phone, href: 'tel:' + CONTACTS.phone }) +
        contactCardHtml({ icon: '🟢', label: 'WhatsApp', value: CONTACTS.whatsapp, href: 'https://wa.me/' + digits(CONTACTS.whatsapp), external: true }) +
        contactCardHtml({ icon: '✈️', label: 'Telegram', value: CONTACTS.telegram, href: 'https://t.me/' + tgUser, external: true }) +
        contactCardHtml({ icon: '💬', label: 'Max', value: 'Написать в Max', href: CONTACTS.max, external: true }) +
        contactCardHtml({ iconHtml: '<span class="vk-badge">VK</span>', label: 'ВКонтакте', value: 'Сообщество kvadroplus', href: CONTACTS.vk, external: true }) +
        contactCardHtml({ icon: '✉️', label: 'Email', value: CONTACTS.email, href: 'mailto:' + CONTACTS.email }) +
      '</div>' +
      '<h2 class="section-title">Где мы находимся</h2>' +
      '<div class="grid grid--contacts">' +
        contactCardHtml({ icon: '📍', label: 'Адрес', value: CONTACTS.address, href: mapUrl, external: true }) +
        contactCardHtml({ icon: '🕐', label: 'Режим работы', value: CONTACTS.workSchedule }) +
      '</div>' +
      '<button type="button" class="btn btn--outlined btn--full" data-action="share-vk">Поделиться в ВКонтакте</button>' +
      '<p class="version">Версия ' + VERSION + '</p>' +
    '</div>';
  }
  function currentPkg() {
    var id = state.booking.pkgId;
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
    return null;
  }

  function bookingTotal() {
    var pkg = currentPkg();
    return pkg ? parseAmount(pkg.priceLabel) * state.booking.quads : 0;
  }

  function buildBookingMessage() {
    var b = state.booking, pkg = currentPkg();
    var total = parseAmount(pkg.priceLabel) * b.quads;
    var comment = String(b.comment || '').trim() === '' ? 'Нет' : b.comment;
    return [
      '🔥 НОВАЯ ЗАЯВКА НА КВАДРОЦИКЛ 🔥',
      '',
      '👤 Имя: ' + b.name.trim(),
      '📞 Телефон клиента: ' + formatPhoneForMessage(b.phone),
      '📅 Дата: ' + b.dateIso,
      '⏰ Время: ' + b.slot,
      '🛵 Услуга: ' + pkg.title + ' — ' + pkg.priceLabel + ' (' + pkg.duration + ')',
      '👥 Человек: ' + b.people,
      '🚗 Кол-во квадроциклов: ' + b.quads,
      '💰 Итоговая сумма: ' + formatMoney(total),
      '💬 Комментарий: ' + comment
    ].join('\n');
  }

  function stepperHtml(step) {
    var titles = ['Услуга', 'Дата и время', 'Контакты'];
    return '<ol class="stepper" aria-label="Шаги записи">' + titles.map(function (title, i) {
      var done = i < step, active = i <= step;
      return '<li class="step' + (active ? ' active' : '') + (i === step ? ' current' : '') + '"' + (i === step ? ' aria-current="step"' : '') + '>' +
        '<span class="step-dot" aria-hidden="true">' + (done ? '✓' : (i + 1)) + '</span>' +
        '<span class="step-label">' + title + '</span>' +
      '</li>';
    }).join('') + '</ol>';
  }

  function stepPackageHtml(svc) {
    var cat = state.booking.svcCat || SERVICE_CATS[0].id;
    var tabs = '<div class="service-tabs" role="tablist" aria-label="Категории услуг">' + SERVICE_CATS.map(function (c) {
      var on = c.id === cat;
      return '<button type="button" class="chip' + (on ? ' selected' : '') + '" role="tab" aria-selected="' + (on ? 'true' : 'false') + '" data-action="booking-svc-cat" data-cat="' + c.id + '">' + esc(c.title) + '</button>';
    }).join('') + '</div>';
    var list = SERVICES.filter(function (s) { return s.cat === cat; }).map(function (s) {
      var selected = svc && s.id === svc.id;
      return '<button type="button" class="card package-card' + (selected ? ' selected' : '') + '" data-action="booking-pick-package" data-id="' + s.id + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' +
        '<span class="pkg-top"><span class="pkg-title">' + esc(s.title) + '</span><span class="pkg-price">' + esc(s.priceLabel) + '</span></span>' +
        '<span class="pkg-desc">' + esc(s.description) + '</span>' +
        '<span class="pkg-includes">Длительность: ' + esc(s.duration) + '</span>' +
      '</button>';
    }).join('');
    return '<p class="small muted line">Выберите услугу. Цена указана за один квадроцикл.</p>' + tabs + list;
  }

  function counterHtml(title, hint, field, value, min, max) {
    return '<div class="card counter-row">' +
      '<div class="counter-info"><div class="counter-title">' + esc(title) + '</div><div class="counter-hint">' + esc(hint) + '</div></div>' +
      '<button type="button" class="round-btn" data-action="booking-counter" data-field="' + field + '" data-delta="-1" aria-label="Уменьшить: ' + esc(title) + '"' + (value <= min ? ' disabled' : '') + '>−</button>' +
      '<span class="counter-value" aria-live="polite">' + value + '</span>' +
      '<button type="button" class="round-btn" data-action="booking-counter" data-field="' + field + '" data-delta="1" aria-label="Увеличить: ' + esc(title) + '"' + (value >= max ? ' disabled' : '') + '>+</button>' +
    '</div>';
  }

  function stepDateTimeHtml(b) {
    var dateValue = b.dateDisplay || 'Нажмите, чтобы выбрать дату';
    return '<div>' +
        '<span class="field-label" id="dateLabel">Дата экскурсии</span>' +
        '<button type="button" class="picker-field" data-action="booking-open-date" aria-labelledby="dateLabel dateValue">' +
          '<span class="picker-icon" aria-hidden="true">📅</span><span class="picker-value" id="dateValue">' + esc(dateValue) + '</span>' +
        '</button>' +
      '</div>' +
      counterHtml('Человек', 'Для рассадки — на цену не влияет', 'people', b.people, 1, 16) +
      counterHtml('Квадроциклы', 'Оплата за каждый квадроцикл', 'quads', b.quads, 1, 8) +
      '<p class="time-title">Время начала</p>' +
      '<div class="slots" role="group" aria-label="Время начала">' +
        SLOTS.map(function (slot) {
          var selected = b.slot === slot;
          return '<button type="button" class="chip' + (selected ? ' selected' : '') + '" data-action="booking-slot" data-time="' + slot + '" aria-pressed="' + (selected ? 'true' : 'false') + '">' + slot + '</button>';
        }).join('') +
      '</div>';
  }

  function summaryLine(label, value) {
    return '<div class="summary-line"><span class="summary-key">' + esc(label) + '</span><span class="summary-val">' + esc(value) + '</span></div>';
  }

  function stepContactsHtml(b, pkg, total) {
    return '<div class="field-group">' +
        '<label class="field-label" for="bkName">Имя</label>' +
        '<input class="text-field" id="bkName" type="text" autocomplete="name" data-input="name" value="' + esc(b.name) + '" placeholder="Ваше имя">' +
      '</div>' +
      '<div class="field-group">' +
        '<label class="field-label" for="bkPhone">Телефон</label>' +
        '<input class="text-field" id="bkPhone" type="tel" inputmode="tel" autocomplete="tel" data-input="phone" value="' + esc(b.phone) + '" placeholder="+7 (___) ___-__-__">' +
      '</div>' +
      '<div class="field-group">' +
        '<label class="field-label" for="bkComment">Комментарий (необязательно)</label>' +
        '<textarea class="text-field" id="bkComment" rows="3" data-input="comment">' + esc(b.comment) + '</textarea>' +
      '</div>' +
      '<div class="card card--primary summary-card">' +
        '<h3 class="summary-title">Ваша заявка</h3>' +
        summaryLine('Услуга', pkg ? pkg.title : '—') +
        summaryLine('Дата', b.dateDisplay || '—') +
        summaryLine('Время', b.slot || '—') +
        summaryLine('Человек', String(b.people)) +
        summaryLine('Квадроциклы', String(b.quads)) +
        '<div class="summary-divider"></div>' +
        '<div class="summary-total"><span class="summary-total-label">Итого</span><span class="summary-total-value">' + esc(formatMoney(total)) + '</span></div>' +
      '</div>';
  }

  function bookingBarHtml(b, total) {
    var totalRow = b.step < 2 && total > 0 ? '<div class="bar-total"><span class="bar-total-label">Итого за ' + b.quads + ' квадр.</span><span class="bar-total-value">' + esc(formatMoney(total)) + '</span></div>' : '';
    var back = b.step > 0 ? '<button type="button" class="btn btn--outlined btn--back" data-action="booking-back">Назад</button>' : '';
    var label = b.step < 2 ? 'Далее' : 'Отправить заявку';
    var error = b.error ? '<p class="bar-error" id="bookingError" role="alert">' + esc(b.error) + '</p>' : '';
    return '<div class="booking-bar">' + totalRow +
      '<div class="bar-actions">' + back + '<button type="button" class="btn btn--filled ' + (b.step > 0 ? 'btn--next' : 'btn--single') + '" data-action="booking-next">' + label + '</button></div>' +
      error +
    '</div>';
  }

  function screenBooking() {
    var b = state.booking;
    if (b.submitted) {
      return '<div class="booking-screen"><div class="booking-success">' +
        '<div class="success-emoji" aria-hidden="true">✅</div>' +
        '<h2 class="success-title">Заявка готова!</h2>' +
        '<p class="success-text">Мы открыли выбранный мессенджер с текстом заявки. Если сообщение не отправилось — нажмите «Отправить» в чате с менеджером.</p>' +
        '<a class="btn btn--filled" href="#/home" data-action="nav" data-screen="home">На главную</a>' +
        '<button type="button" class="btn btn--outlined" data-action="booking-again">Новая заявка</button>' +
      '</div></div>';
    }
    var pkg = currentPkg();
    var total = bookingTotal();
    var body = b.step === 0 ? stepPackageHtml(pkg) : (b.step === 1 ? stepDateTimeHtml(b) : stepContactsHtml(b, pkg, total));
    return '<div class="booking-screen">' +
      stepperHtml(b.step) +
      '<div class="booking-body" id="bookingBody">' + body + '</div>' +
      bookingBarHtml(b, total) +
    '</div>';
  }

  function screenHtml() {
    switch (state.screen) {
      case 'routes': return screenRoutes();
      case 'prices': return screenPrices();
      case 'gallery': return screenGallery();
      case 'news': return screenNews();
      case 'certificates': return screenCertificates();
      case 'rules': return screenRules();
      case 'faq': return screenFaq();
      case 'contacts': return screenContacts();
      case 'booking': return screenBooking();
      default: return screenHome();
    }
  }
  function channelDialogHtml() {
    return '<div class="modal-layer">' +
      '<div class="modal-scrim" data-action="dialog-dismiss"></div>' +
      '<div class="modal modal--channel" role="dialog" aria-modal="true" aria-labelledby="channelTitle" tabindex="-1" data-autofocus>' +
        '<h2 class="modal-title" id="channelTitle">Отправить заявку</h2>' +
        '<p class="modal-text">Выберите, куда отправить готовое сообщение — менеджер получит все данные.</p>' +
        '<div class="channel-list">' +
          '<button type="button" class="channel-row" data-action="channel-vk"><span class="channel-icon" aria-hidden="true"><span class="vk-badge">VK</span></span><span class="channel-body"><span class="channel-title">ВКонтакте</span><span class="channel-sub">Текст скопируется, откроется чат сообщества</span></span><span class="channel-chev" aria-hidden="true">›</span></button>' +
          '<button type="button" class="channel-row" data-action="channel-whatsapp"><span class="channel-icon" aria-hidden="true">🟢</span><span class="channel-body"><span class="channel-title">WhatsApp</span><span class="channel-sub">Откроется чат с менеджером</span></span><span class="channel-chev" aria-hidden="true">›</span></button>' +
          '<button type="button" class="channel-row" data-action="channel-max"><span class="channel-icon" aria-hidden="true">💬</span><span class="channel-body"><span class="channel-title">Max</span><span class="channel-sub">Текст скопируется в буфер</span></span><span class="channel-chev" aria-hidden="true">›</span></button>' +
          '<button type="button" class="channel-row" data-action="channel-telegram"><span class="channel-icon" aria-hidden="true">✈️</span><span class="channel-body"><span class="channel-title">Telegram</span><span class="channel-sub">Текст скопируется, откроется чат</span></span><span class="channel-chev" aria-hidden="true">›</span></button>' +
          '<button type="button" class="channel-row" data-action="channel-email"><span class="channel-icon" aria-hidden="true">✉️</span><span class="channel-body"><span class="channel-title">Почта</span><span class="channel-sub">Откроется письмо с текстом заявки</span></span><span class="channel-chev" aria-hidden="true">›</span></button>' +
        '</div>' +
        '<div class="modal-actions"><button type="button" class="btn btn--text" data-action="dialog-dismiss">Отмена</button></div>' +
      '</div>' +
    '</div>';
  }

  function datePickerHtml(p) {
    var now = new Date();
    var today = todayIso();
    var first = new Date(p.year, p.month, 1);
    var daysInMonth = new Date(p.year, p.month + 1, 0).getDate();
    var startDow = (first.getDay() + 6) % 7;
    var canPrev = (p.year * 12 + p.month) > (now.getFullYear() * 12 + now.getMonth());
    var cells = [];
    for (var i = 0; i < startDow; i++) cells.push('<span class="dp-day empty"></span>');
    for (var d = 1; d <= daysInMonth; d++) {
      var iso = p.year + '-' + pad2(p.month + 1) + '-' + pad2(d);
      var disabled = iso < today;
      var selected = iso === p.selectedIso;
      cells.push('<button type="button" class="dp-day' + (iso === today ? ' today' : '') + (selected ? ' selected' : '') + '" data-action="dp-day" data-iso="' + iso + '"' + (disabled ? ' disabled' : '') + ' aria-label="' + d + ' ' + MONTHS_GEN[p.month] + ' ' + p.year + (selected ? ', выбрано' : '') + '"' + (selected ? ' aria-pressed="true"' : '') + '>' + d + '</button>');
    }
    return '<div class="modal-layer">' +
      '<div class="modal-scrim" data-action="dialog-dismiss"></div>' +
      '<div class="modal modal--date" role="dialog" aria-modal="true" aria-label="Выбор даты экскурсии" tabindex="-1" data-autofocus>' +
        '<div class="dp-head">' +
          '<button type="button" class="icon-btn" data-action="dp-prev" aria-label="Предыдущий месяц"' + (canPrev ? '' : ' disabled') + '>‹</button>' +
          '<div class="dp-title" aria-live="polite">' + MONTHS_NOM[p.month] + ' ' + p.year + '</div>' +
          '<button type="button" class="icon-btn" data-action="dp-next" aria-label="Следующий месяц">›</button>' +
        '</div>' +
        '<div class="dp-weekdays" aria-hidden="true"><span>Пн</span><span>Вт</span><span>Ср</span><span>Чт</span><span>Пт</span><span>Сб</span><span>Вс</span></div>' +
        '<div class="dp-days">' + cells.join('') + '</div>' +
        '<div class="dp-actions">' +
          '<button type="button" class="btn btn--text" data-action="dialog-dismiss">Отмена</button>' +
          '<button type="button" class="btn btn--filled btn--sm" data-action="dp-ok"' + (p.selectedIso ? '' : ' disabled') + '>ОК</button>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  function renderModal() {
    var root = $('modalRoot');
    if (!root) return;
    var open = !!(state.pending || state.picker || installHelpOpen);
    var html = state.pending ? channelDialogHtml() : (state.picker ? datePickerHtml(state.picker) : (installHelpOpen ? installHelpHtml() : ''));
    root.innerHTML = html;
    document.body.classList.toggle('modal-open', open);
    if (open && !modalOpen) {
      lastFocusedBeforeModal = document.activeElement;
      var target = root.querySelector('[data-autofocus]') || root.querySelector('.modal');
      if (target) { try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); } }
    }
    if (!open && modalOpen) {
      var prev = lastFocusedBeforeModal;
      lastFocusedBeforeModal = null;
      if (prev && document.contains(prev) && !prev.disabled) {
        try { prev.focus({ preventScroll: true }); } catch (e) { prev.focus(); }
      } else if (!prev && state.screen === 'booking') {
        var next = document.querySelector('[data-action="booking-next"]');
        if (next) next.focus();
      }
    }
    modalOpen = open;
    if (open) {
      hideInstallBanner();
    } else {
      maybeShowInstallBanner();
    }
  }

  function openDatePicker() {
    var b = state.booking;
    var now = new Date();
    var base = now;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(b.dateIso || '');
    if (m) base = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
    state.picker = { year: base.getFullYear(), month: base.getMonth(), selectedIso: b.dateIso || '' };
    renderModal();
  }

  function closePicker() {
    state.picker = null;
    renderModal();
  }

  function applyPickedDate() {
    var p = state.picker;
    if (!p) return;
    if (p.selectedIso) {
      state.booking.dateIso = p.selectedIso;
      state.booking.dateDisplay = formatDateDisplay(p.selectedIso);
      state.booking.error = null;
    }
    state.picker = null;
    render();
    refocus('[data-action="booking-open-date"]');
  }

  function shiftPickMonth(delta) {
    var p = state.picker;
    if (!p) return;
    var idx = p.year * 12 + p.month + delta;
    var now = new Date();
    if (idx < now.getFullYear() * 12 + now.getMonth()) return;
    p.year = Math.floor(idx / 12);
    p.month = idx % 12;
    renderModal();
    var modal = document.querySelector('#modalRoot .modal');
    if (modal) modal.focus();
  }
  function normalizePrices(json) {
    if (!json || !Array.isArray(json.items) || !json.items.length) throw new Error('Некорректный список цен');
    return json.items.map(function (it, i) {
      return {
        id: parseInt(it.id, 10) || i + 1,
        title: String(it.title || ''),
        duration: String(it.duration || ''),
        priceLabel: String(it.price || ''),
        description: String(it.description || ''),
        includes: Array.isArray(it.includes) ? it.includes.map(String) : []
      };
    });
  }

  function normalizeGallery(json) {
    if (!json || !Array.isArray(json.items) || !json.items.length) throw new Error('Некорректный список фотографий');
    return json.items.map(function (it, i) {
      return { id: String(it.id == null ? i : it.id), title: String(it.title || ''), image: String(it.image || '') };
    }).filter(function (p) { return p.image; });
  }

  function normalizePosts(json) {
    if (!json || !Array.isArray(json.posts)) throw new Error('Некорректный список новостей');
    return json.posts.map(function (p, i) {
      return { id: String(p.id == null ? i : p.id), date: String(p.date || ''), title: String(p.title || ''), body: String(p.body || ''), image: String(p.image || '') };
    }).sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  }

  async function fetchJson(url) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 9000);
    try {
      var res = await fetch(url, { signal: ctrl.signal, cache: 'no-store', headers: { 'Accept': 'application/json' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function fetchFirstJson(urls, validate) {
    var lastErr = null;
    for (var i = 0; i < urls.length; i++) {
      try {
        var json = await fetchJson(urls[i]);
        return validate(json);
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error('Не удалось загрузить данные');
  }

  async function loadPrices() {
    var s = state.prices;
    if (s.loading) return;
    s.loading = true; s.failed = false;
    if (state.screen === 'prices') renderScreenOnly();
    try {
      s.items = await fetchFirstJson(dataUrls('prices.json'), normalizePrices);
      s.live = true;
    } catch (e) {
      if (!s.live) s.items = FALLBACK_PRICES;
      s.failed = true;
    } finally {
      s.loading = false; s.loaded = true; s.loadedAt = Date.now();
      if (state.screen === 'prices') renderScreenOnly();
    }
  }

  async function loadGallery() {
    var s = state.gallery;
    if (s.loading) return;
    s.loading = true; s.failed = false;
    if (state.screen === 'gallery') renderScreenOnly();
    try {
      s.items = await fetchFirstJson(dataUrls('gallery.json'), normalizeGallery);
      s.live = true;
    } catch (e) {
      if (!s.live) s.items = FALLBACK_GALLERY;
      s.failed = true;
    } finally {
      s.loading = false; s.loaded = true; s.loadedAt = Date.now();
      if (state.screen === 'gallery') renderScreenOnly();
    }
  }

  async function loadNews() {
    var s = state.news;
    if (s.loading) return;
    s.loading = true; s.failed = false;
    if (state.screen === 'news') renderScreenOnly();
    try {
      s.posts = await fetchFirstJson(dataUrls('posts.json'), normalizePosts);
      s.live = true;
    } catch (e) {
      if (!s.live) s.posts = FALLBACK_POSTS.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
      s.failed = true;
    } finally {
      s.loading = false; s.loaded = true; s.loadedAt = Date.now();
      if (state.screen === 'news') renderScreenOnly();
    }
  }

  function maybeLoad(d, loader) {
    if (d.loading) return;
    if (!d.loaded || d.failed || (Date.now() - d.loadedAt > 60000)) loader();
  }

  function enterScreenData() {
    // Локальный файл работает автономно на встроенных данных; на сайте (http/https)
    // цены, галерея и новости подтягиваются с сервера, а при сбое берётся встроенная копия.
    if (IS_FILE) return;
    if (state.screen === 'prices') maybeLoad(state.prices, loadPrices);
    else if (state.screen === 'gallery') maybeLoad(state.gallery, loadGallery);
    else if (state.screen === 'news') maybeLoad(state.news, loadNews);
  }

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  function copyText(text) {
    return new Promise(function (resolve) {
      var done = false;
      function finish(ok) { if (!done) { done = true; resolve(!!ok); } }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { finish(true); }, function () { finish(legacyCopy(text)); });
        } else {
          finish(legacyCopy(text));
        }
      } catch (e) { finish(legacyCopy(text)); }
    });
  }

  function copyMessage(text, okText) {
    var failText = 'Не удалось скопировать текст заявки — отправьте её через WhatsApp или почту';
    copyText(text).then(function (ok) { showToast(ok ? okText : failText); }, function () { showToast(failText); });
  }

  function openExternal(url, sameTab) {
    try {
      var a = document.createElement('a');
      a.href = url;
      if (!sameTab) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (e) { /* браузер запретил переход */ }
  }

  function completePending() {
    var p = state.pending;
    state.pending = null;
    if (p) {
      if (p.kind === 'booking') state.booking.submitted = true;
      else if (p.kind === 'cert') state.certSent = true;
    }
    render();
    window.scrollTo(0, 0);
    refocus('#screen');
  }

  function handleChannel(kind) {
    var p = state.pending;
    if (!p) return;
    var msg = p.message;
    if (kind === 'vk') {
      copyMessage(msg, 'Текст заявки скопирован — вставьте его в чате сообщества ВКонтакте');
      openExternal(CONTACTS.vkMessages);
      completePending();
    } else if (kind === 'whatsapp') {
      openExternal('https://wa.me/' + digits(CONTACTS.whatsapp) + '?text=' + encodeURIComponent(msg));
      completePending();
    } else if (kind === 'max') {
      copyMessage(msg, 'Текст заявки скопирован — вставьте его в чате Max');
      openExternal(CONTACTS.max);
      completePending();
    } else if (kind === 'telegram') {
      copyMessage(msg, 'Текст заявки скопирован — вставьте его в чате Telegram');
      openExternal('https://t.me/' + CONTACTS.telegram.replace(/^@/, ''));
      completePending();
    } else if (kind === 'email') {
      openExternal('mailto:' + CONTACTS.email + '?subject=' + encodeURIComponent('Заявка — КвадроПлюс') + '&body=' + encodeURIComponent(msg), true);
      completePending();
    }
  }

  function toggleFaq(btn) {
    var card = btn.closest ? btn.closest('.faq-card') : null;
    if (!card) return;
    var answer = card.querySelector('.faq-answer');
    var sign = btn.querySelector('.faq-sign');
    var open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (answer) answer.hidden = !open;
    if (sign) sign.textContent = open ? '−' : '+';
    card.classList.toggle('open', open);
  }
  function renderScreenOnly() {
    var el = $('screen');
    if (el) el.innerHTML = screenHtml();
  }

  function render() {
    renderNav();
    var meta = SCREENS[state.screen] || SCREENS.home;
    var title = $('pageTitle');
    if (title) title.textContent = meta.title;
    document.title = state.screen === 'home' ? 'КвадроПлюс — квадроциклы в Анапе' : meta.title + ' — КвадроПлюс';
    renderScreenOnly();
    renderModal();
  }

  function refocus(selector, fallbackSelector) {
    var el = selector ? document.querySelector(selector) : null;
    if (!el && fallbackSelector) el = document.querySelector(fallbackSelector);
    if (el && !el.disabled) {
      try { el.focus({ preventScroll: true }); } catch (e) { try { el.focus(); } catch (e2) {} }
    }
  }

  function parseHash() {
    var h = String(location.hash || '').replace(/^#\/?/, '').split('?')[0].trim();
    return SCREENS[h] ? h : 'home';
  }

  var appStarted = false;

  function showScreen(screen, opts) {
    if (!SCREENS[screen]) screen = 'home';
    var focus = !opts || opts.focus !== false;
    var scroll = !opts || opts.scroll !== false;
    state.screen = screen;
    var drawerEl = $('drawer');
    if (drawerEl) drawerEl.classList.add('instant');
    setDrawer(false, true);
    if (drawerEl) { void drawerEl.offsetWidth; drawerEl.classList.remove('instant'); }
    render();
    if (scroll) window.scrollTo(0, 0);
    if (focus && appStarted) refocus('#screen');
    enterScreenData();
  }

  function go(screen) {
    if (!SCREENS[screen]) screen = 'home';
    var target = '#/' + screen;
    if (location.hash !== target) {
      try { history.pushState({ screen: screen }, '', target); }
      catch (e) { try { location.hash = target; } catch (e2) { /* навигация только в памяти */ } }
    }
    showScreen(screen);
  }

  function syncFromLocation() {
    if (!appStarted) return;
    var s = parseHash();
    if (s !== state.screen) showScreen(s);
  }

  function handleBookingNext() {
    var b = state.booking;
    var pkg = currentPkg();
    var stepChanged = false;
    if (b.step === 0) {
      if (!pkg) b.error = 'Выберите услугу';
      else { b.error = null; b.step = 1; stepChanged = true; }
    } else if (b.step === 1) {
      if (!b.dateIso) b.error = 'Выберите дату экскурсии';
      else if (!b.slot) b.error = 'Выберите время начала';
      else { b.error = null; b.step = 2; stepChanged = true; }
    } else {
      if (!pkg) { b.error = 'Выберите услугу'; b.step = 0; stepChanged = true; }
      else if (!b.slot) { b.error = 'Выберите время начала'; b.step = 1; stepChanged = true; }
      else if (!b.name.trim()) b.error = 'Укажите имя';
      else if (digits(b.phone).length < 11) b.error = 'Введите номер телефона полностью';
      else {
        b.error = null;
        state.pending = { kind: 'booking', message: buildBookingMessage() };
        renderModal();
        return;
      }
    }
    renderScreenOnly();
    if (stepChanged) {
      window.scrollTo(0, 0);
      if (b.step === 2) refocus('#bkName', '[data-action="booking-next"]');
      else refocus('[data-action="booking-next"]');
    } else {
      refocus('[data-action="booking-next"]');
    }
  }

  function onClick(e) {
    var target = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!target) return;
    var action = target.getAttribute('data-action');
    var b = state.booking;
    switch (action) {
      case 'nav':
        e.preventDefault();
        go(target.getAttribute('data-screen'));
        break;
      case 'skip':
        e.preventDefault();
        refocus('#screen');
        break;
      case 'open-drawer':
        setDrawer(true);
        break;
      case 'close-drawer':
        setDrawer(false);
        break;
      case 'toggle-theme':
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        themeChosenByUser = true;
        applyTheme(true);
        break;
      case 'dialog-dismiss':
        if (installHelpOpen) {
          installHelpOpen = false;
          renderModal();
        } else if (state.picker) {
          closePicker();
        } else if (state.pending) {
          state.pending = null;
          renderModal();
          if (state.screen === 'booking') refocus('[data-action="booking-next"]');
        }
        break;
      case 'cert-buy': {
        var certId = parseInt(target.getAttribute('data-id'), 10);
        var cert = null;
        for (var i = 0; i < CERTIFICATES.length; i++) if (CERTIFICATES[i].id === certId) cert = CERTIFICATES[i];
        if (cert) {
          state.pending = { kind: 'cert', message: certMessage(cert) };
          renderModal();
        }
        break;
      }
      case 'channel-vk': handleChannel('vk'); break;
      case 'channel-whatsapp': handleChannel('whatsapp'); break;
      case 'channel-max': handleChannel('max'); break;
      case 'channel-telegram': handleChannel('telegram'); break;
      case 'channel-email': handleChannel('email'); break;
      case 'share-vk': shareVk(); break;
      case 'install-app': installApp(); break;
      case 'install-dismiss': dismissInstallBanner(); break;
      case 'booking-svc-cat':
        b.svcCat = target.getAttribute('data-cat');
        b.error = null;
        renderScreenOnly();
        refocus('[data-action="booking-svc-cat"][data-cat="' + b.svcCat + '"]');
        break;
      case 'booking-pick-package':
        b.pkgId = parseInt(target.getAttribute('data-id'), 10);
        b.error = null;
        renderScreenOnly();
        refocus('[data-action="booking-pick-package"][data-id="' + b.pkgId + '"]');
        break;
      case 'booking-counter': {
        var field = target.getAttribute('data-field');
        var delta = parseInt(target.getAttribute('data-delta'), 10);
        var limits = field === 'people' ? { min: 1, max: 16 } : { min: 1, max: 8 };
        b[field] = Math.min(limits.max, Math.max(limits.min, (b[field] || 1) + delta));
        b.error = null;
        renderScreenOnly();
        refocus(
          '[data-action="booking-counter"][data-field="' + field + '"][data-delta="' + delta + '"]',
          '[data-action="booking-counter"][data-field="' + field + '"][data-delta="' + (-delta) + '"]'
        );
        break;
      }
      case 'booking-slot':
        b.slot = target.getAttribute('data-time');
        b.error = null;
        renderScreenOnly();
        refocus('[data-action="booking-slot"][data-time="' + b.slot + '"]');
        break;
      case 'booking-open-date': openDatePicker(); break;
      case 'dp-prev': shiftPickMonth(-1); break;
      case 'dp-next': shiftPickMonth(1); break;
      case 'dp-day':
        if (state.picker) {
          state.picker.selectedIso = target.getAttribute('data-iso');
          renderModal();
          refocus('#modalRoot .dp-day.selected', '#modalRoot .modal');
        }
        break;
      case 'dp-ok': applyPickedDate(); break;
      case 'booking-back':
        b.error = null;
        b.step = Math.max(0, b.step - 1);
        renderScreenOnly();
        window.scrollTo(0, 0);
        refocus('[data-action="booking-next"]');
        break;
      case 'booking-next': handleBookingNext(); break;
      case 'booking-again':
        state.booking = { step: 0, name: '', phone: '', dateIso: '', dateDisplay: '', people: 2, quads: 1, pkgId: null, svcCat: 'tourism', slot: null, comment: '', error: null, submitted: false };
        render();
        window.scrollTo(0, 0);
        refocus('[data-action="booking-pick-package"]');
        break;
      case 'faq-toggle': toggleFaq(target); break;
      case 'refresh-prices': loadPrices(); break;
      case 'refresh-gallery': loadGallery(); break;
      case 'refresh-news': loadNews(); break;
      default: break;
    }
  }

  function onInput(e) {
    var t = e.target;
    if (!t || !t.getAttribute) return;
    var key = t.getAttribute('data-input');
    if (!key) return;
    var b = state.booking;
    if (key === 'name') b.name = t.value;
    else if (key === 'comment') b.comment = t.value;
    else if (key === 'phone') {
      var formatted = formatPhoneInput(t.value);
      if (t.value !== formatted) t.value = formatted;
      b.phone = formatted;
    }
    if (b.error) {
      b.error = null;
      var err = $('bookingError');
      if (err && err.parentNode) err.parentNode.removeChild(err);
    }
  }

  function onKeydown(e) {
    if (e.key === 'Escape') {
      if (installHelpOpen) {
        installHelpOpen = false;
        renderModal();
      } else if (state.picker) {
        closePicker();
        if (state.screen === 'booking') refocus('[data-action="booking-open-date"]');
      } else if (state.pending) {
        state.pending = null;
        renderModal();
        if (state.screen === 'booking') refocus('[data-action="booking-next"]');
      } else if (state.drawerOpen) {
        setDrawer(false);
      }
      return;
    }
    if (e.key === 'Tab' && (state.pending || state.picker || installHelpOpen)) {
      var root = $('modalRoot');
      if (!root) return;
      var nodes = root.querySelectorAll('button:not(:disabled), [href], input, textarea, select, [tabindex]:not([tabindex="-1"])');
      if (!nodes.length) return;
      var first = nodes[0], last = nodes[nodes.length - 1];
      var active = document.activeElement;
      if (e.shiftKey && (active === first || !root.contains(active))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (active === last || !root.contains(active))) { e.preventDefault(); first.focus(); }
    }
  }

  function onImageError(e) {
    var el = e.target;
    if (!el || el.tagName !== 'IMG') return;
    var fb = el.getAttribute('data-fallback');
    if (fb) {
      el.removeAttribute('data-fallback');
      el.setAttribute('src', fb);
      return;
    }
    var wrap = el.closest ? el.closest('.photo-card, .news-card') : null;
    if (wrap) wrap.classList.add('img-missing');
    if (el.parentNode) el.parentNode.removeChild(el);
  }

  function isVkMiniApp() {
    return /[?&]vk_app_id=/.test(location.search);
  }

  function vkSchemeIsDark(scheme) {
    var s = String(scheme || '').toLowerCase();
    return s.indexOf('dark') !== -1 || s === 'space_gray';
  }

  function applyVkScheme(scheme) {
    if (!scheme || themeChosenByUser) return;
    var next = vkSchemeIsDark(scheme) ? 'dark' : 'light';
    if (state.theme !== next) {
      state.theme = next;
      applyTheme(false);
    }
  }

  function initVk() {
    var bridge = window.vkBridge;
    if (!bridge || typeof bridge.send !== 'function' || !isVkMiniApp()) return;
    document.documentElement.classList.add('vk-mini-app');
    try {
      if (typeof bridge.subscribe === 'function') {
        bridge.subscribe(function (event) {
          if (event && event.detail && event.detail.type === 'VKWebAppUpdateConfig' && event.detail.data) {
            applyVkScheme(event.detail.data.scheme);
          }
        });
      }
    } catch (e) { /* VK Bridge недоступен */ }
    try {
      Promise.resolve(bridge.send('VKWebAppInit')).catch(function () {});
      Promise.resolve(bridge.send('VKWebAppGetConfig')).then(function (config) {
        if (config && config.scheme) applyVkScheme(config.scheme);
      }).catch(function () {});
    } catch (e) { /* приложение открыто вне ВКонтакте */ }
  }

  function shareVk() {
    var bridge = window.vkBridge;
    if (bridge && typeof bridge.send === 'function' && isVkMiniApp()) {
      try {
        Promise.resolve(bridge.send('VKWebAppShare', { link: SHARE_LINK })).catch(function () {
          openExternal('https://vk.com/share.php?url=' + encodeURIComponent(SHARE_LINK));
        });
        return;
      } catch (e) { /* переходим к обычной ссылке */ }
    }
    openExternal('https://vk.com/share.php?url=' + encodeURIComponent(SHARE_LINK));
  }

  var INSTALL_DISMISS_KEY = 'kvadro_install_dismissed';
  var INSTALL_DISMISS_DAYS = 7;

  function isStandaloneMode() {
    try {
      if (window.matchMedia && (window.matchMedia('(display-mode: standalone)').matches || window.matchMedia('(display-mode: fullscreen)').matches)) return true;
    } catch (e) { /* matchMedia недоступен */ }
    return window.navigator.standalone === true;
  }

  function isIosDevice() {
    var ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua)) return true;
    try { return /Macintosh/.test(ua) && navigator.maxTouchPoints > 1; } catch (e) { return false; }
  }

  function isInAppBrowser() {
    var ua = navigator.userAgent || '';
    return /VKAndroidApp|VKiOS|VKApp|Telegram|Instagram|FBAN|FBAV|OKApp/i.test(ua);
  }

  function installDismissedRecently() {
    try {
      var t = parseInt(localStorage.getItem(INSTALL_DISMISS_KEY) || '0', 10);
      return !!t && (Date.now() - t) < INSTALL_DISMISS_DAYS * 24 * 60 * 60 * 1000;
    } catch (e) { return false; }
  }

  function installAvailable() {
    if (isStandaloneMode() || isVkMiniApp() || IS_FILE) return false;
    try { if (localStorage.getItem('kvadro_installed') === '1') return false; } catch (e) { /* хранилище недоступно */ }
    return !!deferredInstallPrompt || (isIosDevice() && !isInAppBrowser());
  }

  function updateInstallUi() {
    var btn = $('drawerInstall');
    if (btn) btn.hidden = !installAvailable();
    if (!installAvailable()) hideInstallBanner();
  }

  function hideInstallBanner() {
    if (installBannerTimer) { clearTimeout(installBannerTimer); installBannerTimer = null; }
    var el = $('installBanner');
    if (el) el.hidden = true;
  }

  function maybeShowInstallBanner() {
    if (state.pending || state.picker || installHelpOpen || state.screen !== 'home') { hideInstallBanner(); return; }
    if (!installAvailable() || installBannerDismissed || installDismissedRecently()) return;
    if (installBannerTimer) return;
    installBannerTimer = setTimeout(function () {
      installBannerTimer = null;
      if (state.screen !== 'home' || state.pending || state.picker || installHelpOpen) return;
      if (!installAvailable() || installBannerDismissed) return;
      var el = $('installBanner');
      if (el) el.hidden = false;
    }, 700);
  }

  function dismissInstallBanner() {
    installBannerDismissed = true;
    try { localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { /* хранилище недоступно */ }
    hideInstallBanner();
  }

  function onBeforeInstallPrompt(e) {
    e.preventDefault();
    deferredInstallPrompt = e;
    updateInstallUi();
    maybeShowInstallBanner();
  }

  function onAppInstalled() {
    deferredInstallPrompt = null;
    installBannerDismissed = true;
    try { localStorage.setItem('kvadro_installed', '1'); } catch (e) { /* хранилище недоступно */ }
    hideInstallBanner();
    updateInstallUi();
    showToast('Приложение установлено на рабочий стол');
  }

  function installApp() {
    if (isStandaloneMode()) return;
    if (deferredInstallPrompt) {
      var promptEvent = deferredInstallPrompt;
      deferredInstallPrompt = null;
      hideInstallBanner();
      try {
        promptEvent.prompt();
        Promise.resolve(promptEvent.userChoice).then(function (choice) {
          if (choice && choice.outcome === 'accepted') showToast('Устанавливаем приложение…');
          updateInstallUi();
        }).catch(function () { updateInstallUi(); });
      } catch (e) { updateInstallUi(); }
      return;
    }
    if (isIosDevice()) {
      installHelpOpen = true;
      installBannerDismissed = true;
      try { localStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { /* хранилище недоступно */ }
      hideInstallBanner();
      renderModal();
      return;
    }
    showToast('Установка недоступна в этом браузере');
  }

  function installHelpHtml() {
    return '<div class="modal-layer">' +
      '<div class="modal-scrim" data-action="dialog-dismiss"></div>' +
      '<div class="modal modal--install" role="dialog" aria-modal="true" aria-labelledby="installHelpTitle" tabindex="-1" data-autofocus>' +
        '<h2 class="modal-title" id="installHelpTitle">Установить на экран «Домой»</h2>' +
        '<p class="modal-text">Добавьте «КвадроПлюс» на экран «Домой» — приложение откроется как отдельное, а значок появится на рабочем столе.</p>' +
        '<ol class="install-steps">' +
          '<li>Нажмите значок <strong>«Поделиться»</strong> (квадрат со стрелкой вверх).</li>' +
          '<li>В меню выберите <strong>«На экран „Домой“»</strong>.</li>' +
          '<li>Нажмите <strong>«Добавить»</strong> — значок «КвадроПлюс» появится на рабочем столе.</li>' +
        '</ol>' +
        '<div class="modal-actions"><button type="button" class="btn btn--filled btn--sm" data-action="dialog-dismiss">Понятно</button></div>' +
      '</div>' +
    '</div>';
  }

  function init() {
    var stored = null;
    try { stored = localStorage.getItem('kvadro_theme'); } catch (e) { stored = null; }
    themeChosenByUser = stored === 'light' || stored === 'dark';
    state.theme = themeChosenByUser ? stored : 'dark';
    state.screen = parseHash();
    applyTheme(false);

    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    document.addEventListener('error', onImageError, true);
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt);
    window.addEventListener('appinstalled', onAppInstalled);
    try {
      var mq = window.matchMedia('(min-width: 900px)');
      var onMq = function () { setDrawer(false, true); };
      if (mq.addEventListener) mq.addEventListener('change', onMq);
      else if (mq.addListener) mq.addListener(onMq);
    } catch (e) { /* matchMedia недоступен */ }

    showScreen(state.screen, { focus: false, scroll: false });
    appStarted = true;
    initVk();
    updateInstallUi();
    maybeShowInstallBanner();

    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () {
        try { navigator.serviceWorker.register('sw.js').catch(function () {}); } catch (e) { /* без SW */ }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();