export type Language = 'ru' | 'en'
export type Localized = readonly [ru: string, en: string]
export type Category = 'systems' | 'product' | 'startups'
export type Audience = 'b2b' | 'b2c'
export type Platform = 'mobile' | 'desktop'
export type Filter = Category | Audience | Platform
export const professionalProfile = {
  yearsOfExperience: 12,
}

export const contacts = {
  telegram: 'Pavel_Ponomarenko',
  email: 'ponomarenkop13@gmail.com',
}

export interface Project {
  slug: string
  node: string
  category: Category
  audiences?: readonly Audience[]
  platforms?: readonly Platform[]
  name: Localized
  title: Localized
  description: Localized
  summary?: Localized
  role: 'Team lead' | 'Product designer'
  brand: string
}

export const figma = (node: string) =>
  `https://www.figma.com/design/mkUGb6Sr1JT6d5sILCvw5h/Ponomarenko-Pavel-CV?node-id=${node.replace(':', '-')}`

export const portfolioFigmaUrl = figma('4686:4938')
export const headHunterResumeUrl = 'https://hh.ru/resume/0e8d7da9ff0e14ffaa0039ed1f37416c746959?hhtmFrom=vacancy_search_list'

export const projects: Project[] = [
  { slug: 'x5', audiences: ['b2b'], platforms: ['mobile', 'desktop'], node: '5169:188728', category: 'systems', name: ['X5', 'X5'], title: ['Дизайн-система', 'Design system'], description: ['Единая дизайн-система для трёх B2B-продуктов на вебе и мобильных платформах.', 'A shared design system for three B2B products across web and mobile.'], summary: ['Одна дизайн-система для трёх B2B-продуктов.', 'One design system for three B2B products.'], role: 'Team lead', brand: 'x5' },
  { slug: 'gamebrows', platforms: ['mobile', 'desktop'], node: '4706:416', category: 'systems', name: ['GameBrows', 'GameBrows'], title: ['Дизайн-система', 'Design system'], description: ['Масштабируемая дизайн-система для двух продуктов со светлой и тёмной темами и возможностью инверсии.', 'A scalable design system for two products, with light, dark and inverted themes.'], summary: ['Дизайн-система с тремя темами для двух продуктов.', 'Three design themes across two products.'], role: 'Team lead', brand: 'gamebrows' },
  { slug: 'wildberries', audiences: ['b2b'], platforms: ['mobile', 'desktop'], node: '2990:68836', category: 'systems', name: ['Wildberries', 'Wildberries'], title: ['Дизайн-система', 'Design system'], description: ['Дизайн-система B2B-продуктов со светлой и тёмной темами для веба и мобильных платформ.', 'A web and mobile design system for B2B products with light and dark themes.'], summary: ['Светлая и тёмная темы для B2B-продуктов.', 'Light and dark themes for B2B products.'], role: 'Product designer', brand: 'wildberries' },
  { slug: 'magnit-system', audiences: ['b2b', 'b2c'], platforms: ['mobile', 'desktop'], node: '2349:131421', category: 'systems', name: ['Магнит', 'Magnit'], title: ['Дизайн-система', 'Design system'], description: ['Дизайн-система для B2B- и B2C-продуктов на вебе и мобильных платформах.', 'A web and mobile design system for B2B and B2C products.'], summary: ['Компоненты для B2B- и B2C-продуктов.', 'Shared components for B2B and B2C.'], role: 'Product designer', brand: 'magnit' },
  { slug: 'seetoo-booking', audiences: ['b2c'], platforms: ['mobile'], node: '6708:1438', category: 'product', name: ['SeeToo', 'SeeToo'], title: ['Бронирование мест', 'Table booking'], description: ['Бронирование мест в заведении с возможностью заказать блюда и оплатить счёт.', 'Book a table, order dishes and pay the bill.'], summary: ['Бронь столика, заказ и оплата в приложении.', 'Book a table, order and pay in the app.'], role: 'Product designer', brand: 'seetoo' },
  { slug: 'seetoo-admin', audiences: ['b2b'], platforms: ['desktop'], node: '6710:74109', category: 'product', name: ['SeeToo', 'SeeToo'], title: ['Админка для ресторанов', 'Restaurant admin'], description: ['Интерфейс администрирования для ресторанов.', 'An administration interface for restaurants.'], summary: ['Интерфейс для управления рестораном.', 'An interface for restaurant staff.'], role: 'Product designer', brand: 'seetoo' },
  { slug: 'magnit-parcels', audiences: ['b2c'], platforms: ['mobile'], node: '4884:54302', category: 'product', name: ['Магнит', 'Magnit'], title: ['Доставка посылок', 'Parcel delivery'], description: ['Доставка посылок сервисом Магнит.', 'Parcel delivery through Magnit.'], role: 'Product designer', brand: 'magnit' },
  { slug: 'magnit-restaurants', audiences: ['b2c'], platforms: ['mobile'], node: '4787:420', category: 'product', name: ['Магнит', 'Magnit'], title: ['Доставка из ресторанов', 'Restaurant delivery'], description: ['Доставка готовой еды из ресторанов курьерами Магнит.', 'Prepared meals from restaurants, delivered by Magnit couriers.'], summary: ['Доставка готовых блюд курьерами «Магнита».', 'Prepared meals delivered by Magnit couriers.'], role: 'Product designer', brand: 'magnit' },
  { slug: 'magnit-restaurants-admin', audiences: ['b2b'], platforms: ['desktop'], node: '4884:96064', category: 'product', name: ['Магнит', 'Magnit'], title: ['Админка доставки из ресторанов', 'Restaurant delivery admin'], description: ['Отслеживание доставки, настройка ресторанов и меню, управление заказами.', 'Track deliveries, configure restaurants and menus, and manage orders.'], summary: ['Меню, заказы и доставка в одной админке.', 'Manage menus, orders and deliveries.'], role: 'Product designer', brand: 'magnit' },
  { slug: 'magnit-checkout', audiences: ['b2c'], platforms: ['mobile'], node: '1010:24075', category: 'product', name: ['Магнит', 'Magnit'], title: ['Корзина и чекаут', 'Cart and checkout'], description: ['Оформление и оплата заказа в приложении Магнит.', 'Order placement and payment in the Magnit app.'], role: 'Product designer', brand: 'magnit' },
  { slug: 'magnit-post-checkout', audiences: ['b2c'], platforms: ['mobile'], node: '2989:202462', category: 'product', name: ['Магнит', 'Magnit'], title: ['Постчекаут', 'Post-checkout'], description: ['Отслеживание статуса заказа в приложении Магнит.', 'Order status tracking in the Magnit app.'], role: 'Product designer', brand: 'magnit' },
  { slug: 'magnit-cosmetic', audiences: ['b2c'], platforms: ['mobile'], node: '2349:210208', category: 'product', name: ['Магнит Косметик', 'Magnit Cosmetic'], title: ['Чекаут', 'Checkout'], description: ['Оформление заказа в приложении Магнит.', 'Order placement in the Magnit app.'], role: 'Product designer', brand: 'magnit-cosmetic' },
  { slug: 'beeline', platforms: ['desktop'], node: '1718:61209', category: 'product', name: ['Билайн', 'Beeline'], title: ['Заказ справок', 'Document requests'], description: ['Сервис для заказа справок о доходах и месте работы.', 'A service for requesting income and employment certificates.'], summary: ['Заказ справок о доходах и работе.', 'Request income and employment certificates.'], role: 'Product designer', brand: 'beeline' },
  { slug: 'vtb', node: '814:22718', category: 'product', name: ['ВТБ', 'VTB'], title: ['Внутренний продукт', 'Internal product'], description: ['Сервис для привлечения и ведения лидов.', 'A service for acquiring and managing leads.'], role: 'Team lead', brand: 'vtb' },
  { slug: 'go-money', audiences: ['b2c'], node: '4694:416', category: 'startups', name: ['GO money', 'GO money'], title: ['Приложение для взаиморасчётов', 'Shared expenses app'], description: ['Собственный проект. Приложение для взаиморасчётов.', 'An independent project for settling shared expenses.'], summary: ['Собственное приложение для общих расходов.', 'An independent app for shared expenses.'], role: 'Product designer', brand: 'go-money' },
  { slug: 'iyno', node: '409:1271', category: 'startups', name: ['IYNO', 'IYNO'], title: ['Проектирование зданий', 'Building design'], description: ['Автоматизация, отслеживание и учёт финансов строительного объекта.', 'Automation and financial tracking for construction projects.'], summary: ['Автоматизация и учёт финансов стройки.', 'Automation and financial tracking for construction.'], role: 'Product designer', brand: 'iyno' },
  { slug: 'dream-flat', node: '0:1', category: 'startups', name: ['Dream Flat', 'Dream Flat'], title: ['Дизайн квартир', 'Apartment design'], description: ['Приложение для создания дизайна квартиры.', 'An app for designing apartment interiors.'], role: 'Product designer', brand: 'dream-flat' },
  { slug: 'lampastar', node: '126:619', category: 'startups', name: ['Lampastar', 'Lampastar'], title: ['Магазин электрики', 'Electrical supplies shop'], description: ['Интернет-магазин электротоваров.', 'An online shop for electrical supplies.'], role: 'Product designer', brand: 'lampastar' },
]

export const processTopics = [
  { icon: 'telegram', name: ['Коммуникации', 'Communication'], topics: [['Постановка задач дизайнерам', 'Briefing designers'], ['Онбординг в продукт', 'Product onboarding'], ['Организация продуктовых файлов', 'Organizing product files']] },
  {
    icon: 'processes', name: ['Figma: экспертный уровень', 'Figma at expert level'],
    topics: [
      ['Создание кликабельных прототипов', 'Creating clickable prototypes'],
      ['Работа с библиотеками и ветками', 'Libraries and branches'],
      ['Семантическое версионирование', 'Semantic versioning'],
    ],
  },
  {
    icon: 'product', name: ['Проектирование интерфейсов', 'Interface design'],
    topics: [
      ['Оценка дизайна по эвристикам Нильсена', 'Evaluating designs with Nielsen’s heuristics'],
      ['Легковесные макеты', 'Lightweight design files'],
      ['Синхронизация макетов с продом', 'Keeping designs in sync with production'],
    ],
  },
  {
    icon: 'systems', name: ['Дизайн-системы', 'Design systems'],
    topics: [
      ['Разработка с нуля и поддержка', 'Building from scratch and maintaining design systems'],
      ['Чек-листы компонентов и иконок', 'Component and icon checklists'],
      ['Темизация и метрики', 'Theming and metrics'],
    ],
  },
  {
    icon: 'desktop', name: ['Для разработки', 'For engineering'],
    topics: [
      ['Компоненты дизайн-системы в макетах', 'Identifying design system components'],
      ['Работа в Dev Mode', 'Working in Dev Mode'],
      ['Разработка кликабельных прототипов в браузере', 'Building clickable prototypes in the browser'],
    ],
  },
  {
    icon: 'b2b', name: ['Для бизнеса', 'For business'],
    topics: [
      ['Создание команд', 'Building teams'],
      ['Обучение разработчиков работе в Figma', 'Training developers to use Figma'],
    ],
  },
] as const
