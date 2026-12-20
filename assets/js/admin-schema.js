(function () {
  'use strict';

  const f = (path, label, type, extra) => Object.assign({ path: path, label: label, type: type || 'text' }, extra || {});
  const area = (path, label, extra) => Object.assign({ path: path, label: label, type: 'textarea' }, extra || {});
  const img = (path, label, extra) => Object.assign({ path: path, label: label, type: 'image' }, extra || {});

  const CATEGORY_OPTIONS = [
    { value: 'family', label: 'Взрослым и детям' },
    { value: 'treatment', label: 'Лечение' },
    { value: 'surgery', label: 'Хирургия' },
    { value: 'aesthetic', label: 'Эстетика' },
    { value: 'prevention', label: 'Профилактика' }
  ];

  const SERVICE_ICON_OPTIONS = [
    { value: 'tooth', label: 'Зуб' },
    { value: 'plus', label: 'Медицинский крест' },
    { value: 'shield', label: 'Щит' },
    { value: 'implant', label: 'Имплантат' },
    { value: 'layers', label: 'Слои / вкладки' },
    { value: 'sparkles', label: 'Сияние' },
    { value: 'crown', label: 'Коронка' },
    { value: 'sun', label: 'Солнце / отбеливание' },
    { value: 'link', label: 'Шина / звено' },
    { value: 'drop', label: 'Капля' },
    { value: 'gem', label: 'Кристалл' },
    { value: 'brush', label: 'Щётка' }
  ];

  const BENEFIT_ICON_OPTIONS = [
    { value: 'calendar', label: 'Календарь' },
    { value: 'award', label: 'Награда' },
    { value: 'family', label: 'Семья' },
    { value: 'shield', label: 'Щит' },
    { value: 'sparkles', label: 'Сияние' },
    { value: 'heart', label: 'Сердце' },
    { value: 'tooth', label: 'Зуб' },
    { value: 'sun', label: 'Солнце' },
    { value: 'phone', label: 'Телефон' },
    { value: 'clock', label: 'Часы' },
    { value: 'user', label: 'Человек' }
  ];

  const THEME_FIELDS = [
    f('theme.brand', 'Основной акцент', 'color'),
    f('theme.brandDark', 'Тёмный акцент', 'color'),
    f('theme.bg', 'Фон страницы', 'color'),
    f('theme.ink', 'Цвет текста', 'color'),
    f('theme.sage', 'Дополнительный акцент', 'color')
  ];

  window.ADMIN_SCHEMA = [
    {
      id: 'general',
      title: 'Общее и оформление',
      desc: 'Название клиники, логотип, фирменные цвета, SEO-заголовок и пункты главного меню.',
      blocks: [
        {
          type: 'fields', title: 'Бренд', desc: 'Используется в шапке, подвале и мобильном меню.',
          fields: [
            f('brand.name', 'Название на сайте'),
            f('brand.legalName', 'Юридическое название'),
            f('brand.tagline', 'Подпись под названием'),
            f('brand.founded', 'Год основания'),
            img('brand.logo', 'Логотип', { hint: 'Лучше использовать PNG или WebP с прозрачным фоном.' })
          ]
        },
        {
          type: 'fields', title: 'Цвета сайта', desc: 'Цвета применяются ко всем кнопкам, акцентам и фонам. Логотип не перекрашивается.',
          fields: THEME_FIELDS
        },
        {
          type: 'fields', title: 'SEO и описание вкладки', desc: 'Заголовок и описание страницы для поисковиков и соцсетей.',
          fields: [
            f('meta.title', 'Заголовок страницы (title)', 'text', { wide: true }),
            area('meta.description', 'Описание страницы (description)', { rows: 3 })
          ]
        },
        {
          type: 'list', path: 'nav', title: 'Главное меню', desc: 'Пункты навигации в шапке, подвале и мобильном меню. Ссылки — якоря разделов, например #services.',
          itemTitle: 'label', addLabel: 'Добавить пункт меню',
          fields: [
            f('label', 'Название пункта'),
            f('href', 'Ссылка или якорь', 'text', { placeholder: '#services' })
          ]
        },
        {
          type: 'list', path: 'stats', title: 'Цифры на главном экране', desc: 'Блок из четырёх показателей под первым экраном.',
          itemTitle: 'label', addLabel: 'Добавить показатель',
          fields: [
            f('value', 'Значение', 'text', { placeholder: '33' }),
            f('label', 'Подпись', 'text', { placeholder: 'года стажа главного врача' })
          ]
        }
      ]
    },
    {
      id: 'hero',
      title: 'Главный экран',
      desc: 'Первый экран сайта: заголовок, описание, кнопки, фото главного врача и плашки.',
      blocks: [
        {
          type: 'fields', title: 'Текст и кнопки', desc: 'Заголовок разбит на три строки: обычная, акцентная курсивом и завершающая.',
          fields: [
            f('hero.eyebrow', 'Плашка над заголовком', 'text', { wide: true }),
            f('hero.titleTop', 'Заголовок — строка 1'),
            f('hero.titleAccent', 'Заголовок — акцентная строка'),
            f('hero.titleBottom', 'Заголовок — строка 3', 'text', { wide: true }),
            area('hero.lead', 'Подзаголовок', { rows: 3 }),
            f('hero.primaryCta', 'Главная кнопка'),
            f('hero.secondaryCta', 'Вторая кнопка'),
            f('hero.secondaryCtaHref', 'Ссылка второй кнопки', 'text', { placeholder: 'tel:+79635483142' }),
            f('hero.note', 'Примечание под кнопками', 'text', { wide: true }),
            f('hero.adultCardLabel', 'Подпись карточки взрослого приёма'),
            f('hero.childCardLabel', 'Подпись карточки детского приёма')
          ]
        },
        {
          type: 'fields', title: 'Фото и плашки', desc: 'Фотография главного врача и подписи поверх неё.',
          fields: [
            img('hero.image', 'Фото на главном экране', { hint: 'Рекомендуемое соотношение сторон — 4:3, без текста в нижней части.' }),
            f('hero.imageAlt', 'Описание фото для незрячих', 'text', { wide: true }),
            f('hero.doctorName', 'Имя на плашке врача'),
            f('hero.doctorRole', 'Должность на плашке врача'),
            f('hero.yearsValue', 'Число стажа'),
            f('hero.yearsLabel', 'Подпись к стажу'),
            f('hero.sinceLabel', 'Надпись на круглой печати')
          ]
        }
      ]
    },
    {
      id: 'about',
      title: 'О клинике',
      desc: 'Текст о клинике, преимущества, цитата главного врача, фото и видео.',
      blocks: [
        {
          type: 'fields', title: 'Текст о клинике', desc: 'Абзацы разделяются пустой строкой.',
          fields: [
            f('about.eyebrow', 'Надзаголовок'),
            f('about.title', 'Заголовок раздела', 'text', { wide: true }),
            area('about.text', 'Текст о клинике', { rows: 7 }),
            { path: 'about.bullets', label: 'Преимущества (каждый пункт с новой строки)', type: 'lines', rows: 4, wide: true }
          ]
        },
        {
          type: 'fields', title: 'Цитата и кнопка', desc: '',
          fields: [
            f('about.quote', 'Цитата', 'text', { wide: true }),
            f('about.quoteAuthor', 'Автор цитаты'),
            f('about.quoteRole', 'Должность автора'),
            f('about.ctaLabel', 'Текст кнопки-ссылки'),
            f('about.ctaHref', 'Ссылка кнопки', 'text', { placeholder: '#team' })
          ]
        },
        {
          type: 'fields', title: 'Фото, видео и плашка', desc: '',
          fields: [
            img('about.image', 'Фото в разделе «О клинике»', { hint: 'Вертикальное фото, соотношение 4:5.' }),
            f('about.imageAlt', 'Описание фото', 'text', { wide: true }),
            f('about.videoLabel', 'Подпись кнопки видео'),
            f('about.videoUrl', 'Ссылка на видео', 'text', { placeholder: 'https://vk.com/clip...' }),
            f('about.badgeTitle', 'Заголовок тёмной плашки'),
            f('about.badgeText', 'Текст тёмной плашки', 'text', { wide: true })
          ]
        }
      ]
    },
    {
      id: 'services',
      title: 'Услуги',
      desc: 'Карточки услуг, фильтры и всплывающее окно с подробным описанием.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('servicesSection.eyebrow', 'Надзаголовок'),
            f('servicesSection.title', 'Заголовок раздела', 'text', { wide: true }),
            area('servicesSection.lead', 'Описание раздела', { rows: 3 }),
            f('servicesSection.detailsLabel', 'Текст ссылки «Подробнее»'),
            f('servicesSection.bookLabel', 'Кнопка записи в окне услуги')
          ]
        },
        {
          type: 'list', path: 'services', title: 'Список услуг', desc: 'Каждая карточка открывает подробное описание. Категория отвечает за фильтр, иконка — за значок на карточке.',
          itemTitle: 'title', addLabel: 'Добавить услугу',
          fields: [
            f('title', 'Название услуги'),
            f('id', 'ID услуги (латиницей)', 'text', { placeholder: 'implantatsiya', hint: 'Используется для связи с формой записи. Не повторяйте ID.' }),
            f('category', 'Категория (фильтр)', 'select', { options: CATEGORY_OPTIONS }),
            f('icon', 'Иконка', 'select', { options: SERVICE_ICON_OPTIONS }),
            area('short', 'Краткое описание на карточке', { rows: 2 }),
            area('full', 'Полное описание в окне услуги', { rows: 7, hint: 'Абзацы разделяйте пустой строкой.' })
          ]
        }
      ]
    },
    {
      id: 'promo',
      title: 'Акция',
      desc: 'Большой рекламный блок с предложением, таймером, фото и праздничным графиком.',
      blocks: [
        {
          type: 'fields', title: 'Содержимое акции', desc: 'Если снять галочку «Показывать акцию», блок исчезнет с сайта.',
          fields: [
            f('promo.active', 'Показывать акцию на сайте', 'checkbox', { wide: true, switchLabel: 'Блок акции виден на сайте' }),
            f('promo.badge', 'Плашка над заголовком'),
            f('promo.title', 'Заголовок акции'),
            area('promo.text', 'Описание акции', { rows: 3 }),
            f('promo.buttonLabel', 'Текст кнопки', 'text', { wide: true }),
            area('promo.note', 'Примечание мелким шрифтом', { rows: 2 })
          ]
        },
        {
          type: 'list', path: 'promo.offers', title: 'Предложения в акции', desc: 'Крупные карточки со скидкой или бонусом.',
          itemTitle: 'label', addLabel: 'Добавить предложение',
          fields: [
            f('value', 'Крупное значение', 'text', { placeholder: '−1 000 ₽' }),
            f('label', 'Подпись', 'text', { placeholder: 'взрослым на лечение' })
          ]
        },
        {
          type: 'fields', title: 'Таймер и график', desc: 'Дата окончания — в формате ISO с часовым поясом. После указанной даты таймер сменится текстом о завершении акции.',
          fields: [
            f('promo.endDate', 'Дата окончания акции', 'text', { placeholder: '2027-01-31T23:59:59+04:00', hint: 'Например: 2027-01-31T23:59:59+04:00' }),
            f('promo.countdownLabel', 'Подпись таймера'),
            f('promo.expiredText', 'Текст после окончания акции', 'text', { wide: true }),
            f('promo.scheduleLabel', 'Заголовок плашки графика'),
            f('promo.scheduleText', 'Текст графика', 'text', { wide: true })
          ]
        },
        {
          type: 'fields', title: 'Фото акции', desc: '',
          fields: [
            img('promo.image', 'Изображение акции', { hint: 'Квадратное или горизонтальное изображение без важных деталей у нижнего края.' }),
            f('promo.imageAlt', 'Описание изображения', 'text', { wide: true })
          ]
        }
      ]
    },
    {
      id: 'news',
      title: 'Новости',
      desc: 'Карточки новостей и полезных материалов. У новости может не быть картинки — тогда используется декоративный фон.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('newsSection.eyebrow', 'Надзаголовок'),
            f('newsSection.title', 'Заголовок раздела'),
            f('newsSection.readLabel', 'Текст кнопки на карточке'),
            f('newsSection.allLabel', 'Текст ссылки «Все новости»'),
            f('newsSection.allHref', 'Ссылка «Все новости»', 'text', { wide: true }),
            area('newsSection.lead', 'Описание раздела', { rows: 2 })
          ]
        },
        {
          type: 'list', path: 'news', title: 'Список новостей', desc: 'Полный текст открывается в окне при нажатии «Читать».',
          itemTitle: 'title', addLabel: 'Добавить новость',
          fields: [
            f('title', 'Заголовок новости', 'text', { wide: true }),
            f('date', 'Дата', 'text', { placeholder: '17.12.2026' }),
            f('tag', 'Рубрика', 'text', { placeholder: 'Новости' }),
            area('excerpt', 'Краткое описание на карточке', { rows: 2 }),
            area('text', 'Полный текст новости', { rows: 6 }),
            img('image', 'Картинка новости (необязательно)', { hint: 'Если оставить пустой, карточка получит декоративный фон.' }),
            f('link', 'Ссылка на источник или пост', 'text', { wide: true, placeholder: 'https://vk.com/...' }),
            f('linkLabel', 'Текст кнопки в окне новости', 'text', { placeholder: 'Подробнее' })
          ]
        }
      ]
    },
    {
      id: 'benefits',
      title: 'Преимущества',
      desc: 'Блок «Почему пациенты возвращаются»: шесть причин выбрать клинику.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('benefitsSection.eyebrow', 'Надзаголовок'),
            f('benefitsSection.title', 'Заголовок раздела'),
            area('benefitsSection.lead', 'Описание справа от заголовка', { rows: 2 })
          ]
        },
        {
          type: 'list', path: 'benefits', title: 'Карточки преимуществ', desc: '',
          itemTitle: 'title', addLabel: 'Добавить преимущество',
          fields: [
            f('title', 'Заголовок'),
            f('icon', 'Иконка', 'select', { options: BENEFIT_ICON_OPTIONS }),
            area('text', 'Текст', { rows: 2 })
          ]
        }
      ]
    },
    {
      id: 'team',
      title: 'Команда',
      desc: 'Врачи, медицинские сёстры и администраторы. Карточки с фото, стажем и образованием.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('teamSection.eyebrow', 'Надзаголовок'),
            f('teamSection.title', 'Заголовок раздела', 'text', { wide: true }),
            area('teamSection.lead', 'Описание раздела', { rows: 2 }),
            f('teamSection.experienceLabel', 'Подпись стажа'),
            f('teamSection.doctorsLabel', 'Заголовок группы врачей'),
            f('teamSection.staffLabel', 'Заголовок группы команды')
          ]
        },
        {
          type: 'list', path: 'team', title: 'Сотрудники', desc: 'Врачи выводятся в первой строке, остальные сотрудники — во второй. В конец строки врачей автоматически добавляется карточка записи.',
          itemTitle: 'name', addLabel: 'Добавить сотрудника',
          fields: [
            f('name', 'ФИО'),
            f('role', 'Должность'),
            f('group', 'Группа', 'select', { options: [{ value: 'doctors', label: 'Врачи' }, { value: 'staff', label: 'Команда клиники' }] }),
            f('experience', 'Стаж', 'text', { placeholder: '33 года' }),
            f('education', 'Образование', 'text', { wide: true }),
            img('photo', 'Фотография', { hint: 'Квадратное фото, лицо в центре.' })
          ]
        }
      ]
    },
    {
      id: 'prices',
      title: 'Цены',
      desc: 'Популярные услуги с ценами и ссылки на PDF-прейскуранты.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок и файлы', desc: '',
          fields: [
            f('prices.eyebrow', 'Надзаголовок'),
            f('prices.title', 'Заголовок раздела', 'text', { wide: true }),
            area('prices.lead', 'Описание раздела', { rows: 2 }),
            f('prices.updatedLabel', 'Плашка с датой прейскуранта'),
            f('prices.adultTab', 'Название вкладки взрослых'),
            f('prices.childTab', 'Название вкладки детей'),
            f('prices.pdfAdultLabel', 'Подпись PDF взрослого приёма'),
            f('prices.pdfChildLabel', 'Подпись PDF детского приёма'),
            f('prices.pdfAdult', 'Ссылка на PDF взрослого приёма', 'text', { wide: true, placeholder: 'assets/docs/price-adult.pdf' }),
            f('prices.pdfChild', 'Ссылка на PDF детского приёма', 'text', { wide: true, placeholder: 'assets/docs/price-child.pdf' }),
            area('prices.adultNote', 'Примечание под взрослыми ценами', { rows: 2 }),
            area('prices.childNote', 'Примечание под детскими ценами', { rows: 2 }),
            area('prices.disclaimer', 'Примечание в левой колонке', { rows: 2 })
          ]
        },
        {
          type: 'list', path: 'prices.adult', title: 'Взрослый приём — цены', desc: '',
          itemTitle: 'name', addLabel: 'Добавить услугу',
          fields: [
            f('name', 'Название услуги', 'text', { wide: true }),
            f('price', 'Цена', 'text', { placeholder: '1 500 ₽' })
          ]
        },
        {
          type: 'list', path: 'prices.child', title: 'Детский приём — цены', desc: '',
          itemTitle: 'name', addLabel: 'Добавить услугу',
          fields: [
            f('name', 'Название услуги', 'text', { wide: true }),
            f('price', 'Цена', 'text', { placeholder: '600 ₽' })
          ]
        }
      ]
    },
    {
      id: 'reviews',
      title: 'Отзывы',
      desc: 'Отзывы пациентов с официального сайта и ссылка на обсуждения во ВКонтакте.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('reviewsSection.eyebrow', 'Надзаголовок'),
            f('reviewsSection.title', 'Заголовок раздела'),
            f('reviewsSection.lead', 'Описание', 'text', { wide: true }),
            f('reviewsSection.sourceLabel', 'Подпись источника отзыва'),
            f('reviewsSection.vkLabel', 'Текст кнопки ВКонтакте'),
            f('reviewsSection.vkHref', 'Ссылка кнопки ВКонтакте', 'text', { wide: true })
          ]
        },
        {
          type: 'list', path: 'reviews', title: 'Отзывы', desc: '',
          itemTitle: 'name', addLabel: 'Добавить отзыв',
          fields: [
            f('name', 'Имя автора'),
            f('source', 'Источник', 'text', { placeholder: 'Официальный сайт' }),
            area('text', 'Текст отзыва', { rows: 4 })
          ]
        }
      ]
    },
    {
      id: 'partners',
      title: 'Партнёры',
      desc: 'Страховые компании в бегущей строке. Логотипы на сайте показываются в чёрно-белом виде и раскрашиваются при наведении.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('partnersSection.eyebrow', 'Надзаголовок'),
            f('partnersSection.title', 'Заголовок раздела', 'text', { wide: true }),
            area('partnersSection.lead', 'Описание', { rows: 2 })
          ]
        },
        {
          type: 'list', path: 'partners', title: 'Страховые компании', desc: 'Для каждого партнёра — название и логотип на белом фоне.',
          itemTitle: 'name', addLabel: 'Добавить партнёра',
          fields: [
            f('name', 'Название компании', 'text', { wide: true }),
            img('logo', 'Логотип', { hint: 'Желательно PNG/WebP на белом или прозрачном фоне.' })
          ]
        }
      ]
    },
    {
      id: 'faq',
      title: 'Вопросы и ответы',
      desc: 'Раскрывающийся список частых вопросов.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('faqSection.eyebrow', 'Надзаголовок'),
            f('faqSection.title', 'Заголовок раздела'),
            area('faqSection.lead', 'Описание', { rows: 2 })
          ]
        },
        {
          type: 'list', path: 'faq', title: 'Вопросы', desc: 'Первый вопрос на сайте раскрыт по умолчанию.',
          itemTitle: 'q', addLabel: 'Добавить вопрос',
          fields: [
            f('q', 'Вопрос', 'text', { wide: true }),
            area('a', 'Ответ', { rows: 3 })
          ]
        }
      ]
    },
    {
      id: 'contacts',
      title: 'Контакты',
      desc: 'Телефоны, адреса, карты, график работы, реквизиты и служебные примечания.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок раздела', desc: '',
          fields: [
            f('contactsSection.eyebrow', 'Надзаголовок'),
            f('contactsSection.title', 'Заголовок раздела'),
            area('contactsSection.lead', 'Описание', { rows: 2 }),
            f('contactsSection.adultLabel', 'Подпись взрослого адреса'),
            f('contactsSection.childLabel', 'Подпись детского адреса'),
            f('contactsSection.mapOpenLabel', 'Текст ссылки на Яндекс.Карты'),
            f('contactsSection.qualityTitle', 'Заголовок примечания о качестве'),
            f('contactsSection.omsTitle', 'Заголовок примечания об ОМС')
          ]
        },
        {
          type: 'fields', title: 'Телефоны и интернет', desc: 'Ссылки для звонка — в формате tel:+7XXXXXXXXXX.',
          fields: [
            f('contacts.phoneAdult', 'Телефон взрослого приёма'),
            f('contacts.phoneAdultHref', 'Ссылка для звонка (взрослые)'),
            f('contacts.phoneChild', 'Телефон детского приёма'),
            f('contacts.phoneChildHref', 'Ссылка для звонка (дети)'),
            f('contacts.email', 'Электронная почта'),
            f('contacts.vk', 'Ссылка на сообщество ВКонтакте', 'text', { wide: true }),
            f('contacts.vkChat', 'Ссылка на чат ВКонтакте', 'text', { wide: true }),
            f('contacts.vkLabel', 'Короткая подпись ВКонтакте'),
            f('contacts.vkSubscribers', 'Число подписчиков (подпись)')
          ]
        },
        {
          type: 'fields', title: 'Адреса и карты', desc: 'Карты встраиваются через виджет Яндекс.Карт. Ссылка на виджет должна начинаться с https://yandex.ru/map-widget/',
          fields: [
            f('contacts.adultTitle', 'Название взрослого приёма'),
            f('contacts.childTitle', 'Название детского приёма'),
            f('contacts.adultAddress', 'Адрес взрослого приёма', 'text', { wide: true }),
            f('contacts.childAddress', 'Адрес детского приёма', 'text', { wide: true }),
            f('contacts.adultMapEmbed', 'Ссылка на карту (взрослые)', 'text', { wide: true, hint: 'Например: https://yandex.ru/map-widget/v1/?text=...' }),
            f('contacts.adultMapLink', 'Ссылка «Открыть в Яндекс.Картах» (взрослые)', 'text', { wide: true }),
            f('contacts.childMapEmbed', 'Ссылка на карту (дети)', 'text', { wide: true }),
            f('contacts.childMapLink', 'Ссылка «Открыть в Яндекс.Картах» (дети)', 'text', { wide: true })
          ]
        },
        {
          type: 'fields', title: 'График работы', desc: '',
          fields: [
            f('contacts.hours', 'Часы работы'),
            f('contacts.weekend', 'Выходные'),
            area('contacts.scheduleNote', 'Примечание к графику', { rows: 2 })
          ]
        },
        {
          type: 'fields', title: 'Реквизиты и примечания', desc: 'Отображаются в подвале и блоке контактов.',
          fields: [
            f('contacts.legalAddress', 'Юридический адрес', 'text', { wide: true }),
            f('contacts.factAddress', 'Фактический адрес', 'text', { wide: true }),
            f('contacts.inn', 'ИНН'),
            f('contacts.kpp', 'КПП'),
            f('contacts.ogrn', 'ОГРН'),
            f('contacts.license', 'Лицензия'),
            area('contacts.qualityNote', 'Примечание о качестве обслуживания', { rows: 3 }),
            area('contacts.omsNote', 'Примечание о платных услугах и ОМС', { rows: 4 })
          ]
        }
      ]
    },
    {
      id: 'booking',
      title: 'Форма записи',
      desc: 'Тексты блока записи и самой формы. Заявка формируется на сайте и отправляется через ВКонтакте или почту — без серверной части.',
      blocks: [
        {
          type: 'fields', title: 'Заголовок и пояснения', desc: '',
          fields: [
            f('booking.eyebrow', 'Надзаголовок'),
            f('booking.title', 'Заголовок блока'),
            area('booking.lead', 'Описание слева', { rows: 3 }),
            area('booking.note', 'Примечание о способе отправки', { rows: 2 }),
            f('booking.contactTitle', 'Заголовок блока «Или свяжитесь напрямую»'),
            f('booking.contactText', 'Текст под заголовком'),
            f('booking.submitLabel', 'Текст кнопки отправки', 'text', { wide: true })
          ]
        },
        {
          type: 'fields', title: 'Поля формы', desc: '',
          fields: [
            f('booking.nameLabel', 'Подпись поля «Имя»'),
            f('booking.namePlaceholder', 'Плейсхолдер имени'),
            f('booking.phoneLabel', 'Подпись поля «Телефон»'),
            f('booking.phonePlaceholder', 'Плейсхолдер телефона'),
            f('booking.patientLabel', 'Подпись выбора пациента'),
            f('booking.adultOption', 'Вариант «Взрослый»'),
            f('booking.childOption', 'Вариант «Ребёнок»'),
            f('booking.serviceLabel', 'Подпись поля «Услуга»'),
            f('booking.servicePlaceholder', 'Первый пункт списка услуг'),
            f('booking.dateLabel', 'Подпись поля «Дата»'),
            f('booking.timeLabel', 'Подпись поля «Время»'),
            { path: 'booking.timeOptions', label: 'Варианты времени (по одному в строке)', type: 'lines', rows: 4, wide: true },
            f('booking.commentLabel', 'Подпись поля «Комментарий»'),
            f('booking.commentPlaceholder', 'Плейсхолдер комментария', 'text', { wide: true }),
            f('booking.consentLabel', 'Текст согласия на обработку данных', 'text', { wide: true })
          ]
        },
        {
          type: 'fields', title: 'Окно после отправки', desc: '',
          fields: [
            f('booking.successTitle', 'Заголовок окна'),
            area('booking.successText', 'Текст окна', { rows: 2 }),
            f('booking.vkButtonLabel', 'Кнопка «ВКонтакте»'),
            f('booking.emailButtonLabel', 'Кнопка «На почту»'),
            f('booking.callButtonLabel', 'Кнопка «Позвонить»'),
            f('booking.copyLabel', 'Кнопка «Скопировать»'),
            f('booking.copiedLabel', 'Уведомление о копировании')
          ]
        }
      ]
    },
    {
      id: 'footer',
      title: 'Подвал сайта',
      desc: 'Призыв к действию, описание клиники, ссылки на документы и служебные подписи.',
      blocks: [
        {
          type: 'fields', title: 'Верхний призыв', desc: '',
          fields: [
            f('footer.ctaEyebrow', 'Надзаголовок'),
            f('footer.ctaTitle', 'Заголовок', 'text', { wide: true }),
            f('footer.ctaText', 'Текст', 'text', { wide: true }),
            f('footer.ctaButton', 'Текст кнопки')
          ]
        },
        {
          type: 'fields', title: 'Колонки подвала', desc: '',
          fields: [
            area('footer.about', 'Описание клиники', { rows: 3 }),
            f('footer.navTitle', 'Заголовок колонки навигации'),
            f('footer.docsTitle', 'Заголовок колонки документов'),
            f('footer.contactsTitle', 'Заголовок колонки контактов'),
            f('footer.disclaimer', 'Предупреждение о противопоказаниях', 'text', { wide: true }),
            f('footer.copyright', 'Копирайт', 'text', { wide: true }),
            f('footer.adminLabel', 'Подпись ссылки на админ-панель'),
            f('footer.adminHref', 'Ссылка на админ-панель')
          ]
        },
        {
          type: 'list', path: 'footer.docs', title: 'Документы для пациентов', desc: 'PDF-файлы и другие полезные ссылки в подвале.',
          itemTitle: 'label', addLabel: 'Добавить документ',
          fields: [
            f('label', 'Название документа', 'text', { wide: true }),
            f('href', 'Ссылка на файл', 'text', { wide: true, placeholder: 'assets/docs/price-adult.pdf' })
          ]
        }
      ]
    },
    {
      id: 'json',
      title: 'JSON и резервная копия',
      desc: 'Полный контент сайта в формате JSON. Можно скачать резервную копию, загрузить её обратно или отредактировать вручную.',
      blocks: []
    }
  ];
})();
