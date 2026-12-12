import { type Language, type Localized } from './content'
import type { IconName } from './components/Icon'

export const localize = (value: Localized, language: Language) => value[language === 'ru' ? 0 : 1]
const articlesUrl = 'https://vc.ru/u/751122-pavel-ponomarenko'
type ProfileSection = { title: string; items: string[]; link?: string; icon: IconName }

export const copy = {
  ru: {
    name: 'Павел Пономаренко', hello: 'Привет, я Павел Пономаренко', role: 'Senior / Lead Product Designer',
    portrait: 'Стилизованный 3D-портрет Павла Пономаренко',
    heroRole: 'Product Designer',
    level: 'Уровень',
    intro: 'Создаю продукты от людей и для людей',
    overview: {
      employerChoice: 'Выбор работодателя',
      description: 'Веду дизайн от UX-исследований до релиза и развиваю команды.',
      experience: 'лет опыта',
      projects: 'проектов',
    },
    work: 'Проекты', processes: 'Процессы', about: 'Почему я?', contact: 'Контакты', message: 'Связаться', email: 'Почта',
    resume: 'Скачать резюме', resumeLabel: 'Скачать краткое резюме в текстовом формате',
    headHunterResume: 'Резюме на hh.ru',
    figma: 'Фигма',
    floatingTelegram: 'Связаться в Telegram',
    selected: 'Мои проекты', projectFilters: 'Фильтры проектов',
    filters: { systems: 'Дизайн-системы', product: 'Продуктовый дизайн', startups: 'Стартапы' },
    chips: { all: 'Все', systems: 'Дизайн-системы', product: 'Продукты', startups: 'Стартапы', b2b: 'B2B', b2c: 'B2C', mobile: 'Мобильные', desktop: 'Десктоп' },
    emptyProjects: 'По этим фильтрам проектов нет.',
    showAll: 'Показать все проекты', showLess: 'Свернуть список', projectCount: 'Проектов в подборке',
    processIntro: 'Выстраиваю работу так, чтобы команда двигалась от идеи к результату. Объединяю людей, инструменты и подходы вокруг задач продукта.',
    processNote: 'В работе я выстраиваю и документирую гораздо больше процессов.',
    profile: {
      lead: 'Беру на себя ответственность за продукт: от исследования до релиза.',
      experience: '12 лет работаю над цифровыми продуктами в крупных компаниях. Проектирую веб- и мобильные сервисы, развиваю дизайн-системы и команды. Помогаю разобраться в задаче и довести решение до запуска вместе с разработчиками.',
      figma: 'Портфолио в Figma',
      articles: 'Мои статьи на vc.ru',
      highlights: [
        { icon: 'layers' as const, title: 'Создаю системы для роста', text: 'В X5 выпустил дизайн-систему на четвёртом месяце работы и масштабировал её на три продукта.' },
        { icon: 'rocket' as const, title: 'Знаю запуск изнутри', text: 'Запустил три собственных стартапа и довёл их до самоокупаемости.' },
        { icon: 'team' as const, title: 'Собираю и развиваю команды', text: 'Нанимаю дизайнеров, которые решают задачи продукта и приносят пользу команде. Помогаю им расти, брать на себя ответственность и работать на общий результат.' },
      ],
      sections: [
        { icon: 'research' as const, title: 'Проверяю решения на пользователях', items: [
          'Провожу исследования и тесты, строю CJM и пользовательские сценарии. Проверяю идеи в кликабельных прототипах до передачи в разработку.',
        ] },
        { icon: 'code' as const, title: 'Говорю с разработчиками на одном языке', items: [
          'Понимаю HTML, CSS, фронтенд и бэкенд. Работаю с дизайн-токенами, ветками и версиями, сопровождаю реализацию и провожу дизайн-ревью.',
        ] },
        { icon: 'book' as const, title: 'Передаю знания команде', link: articlesUrl, items: [
          'Документирую процессы, обучаю дизайнеров и разработчиков работе в Figma. Делюсь практикой в статьях и участвую в хакатонах.',
        ] },
      ] satisfies ProfileSection[],
    },
    contactTitle: 'Помогу продукту стать лучше',
    contactNote: 'Подключусь с нуля и дойду вместе с вами до конца. Напишите мне, и я помогу.',
    caseSource: 'Открыть проект в Figma', back: 'К проектам',
    dark: 'Включить тёмную тему', light: 'Включить светлую тему', language: 'Switch to English',
    skip: 'Перейти к содержанию', up: 'Наверх', navigation: 'Основная навигация',
    description: 'Павел Пономаренко — Senior / Lead Product Designer. Дизайн-системы, цифровые продукты и стартапы.',
  },
  en: {
    name: 'Pavel Ponomarenko', hello: 'Hi, I’m Pavel Ponomarenko', role: 'Senior / Lead Product Designer',
    portrait: 'Stylized 3D portrait of Pavel Ponomarenko',
    heroRole: 'Product Designer',
    level: 'Level',
    intro: 'I create products by people, for people',
    overview: {
      employerChoice: 'Employer’s choice',
      description: 'I lead design from UX research to release and help teams grow.',
      experience: 'years of experience',
      projects: 'projects',
    },
    work: 'Projects', processes: 'Process', about: 'Why me?', contact: 'Contact', message: 'Get in touch', email: 'Email',
    resume: 'Download résumé', resumeLabel: 'Download a short résumé as a text file',
    headHunterResume: 'Résumé on hh.ru',
    figma: 'Figma',
    floatingTelegram: 'Contact me on Telegram',
    selected: 'My projects', projectFilters: 'Project filters',
    filters: { systems: 'Design systems', product: 'Product design', startups: 'Startups' },
    chips: { all: 'All', systems: 'Design systems', product: 'Products', startups: 'Startups', b2b: 'B2B', b2c: 'B2C', mobile: 'Mobile', desktop: 'Desktop' },
    emptyProjects: 'No projects match these filters.',
    showAll: 'Show all projects', showLess: 'Show fewer projects', projectCount: 'Projects in this selection',
    processIntro: 'I shape how teams work to move from ideas to results, bringing people, tools and practices together around product goals.',
    processNote: 'I develop and document many more processes in my work.',
    profile: {
      lead: 'I take responsibility for the product, from research to release.',
      experience: 'For 12 years, I’ve worked on digital products at major companies. I design web and mobile services and develop design systems and teams. I help clarify the problem and bring solutions to launch with developers.',
      figma: 'Portfolio in Figma',
      articles: 'My articles on vc.ru',
      highlights: [
        { icon: 'layers' as const, title: 'Systems that scale', text: 'Released X5’s design system in the fourth month and scaled it across three products.' },
        { icon: 'rocket' as const, title: 'Firsthand launch experience', text: 'Launched three startups of my own and brought them to break-even.' },
        { icon: 'team' as const, title: 'Building and developing teams', text: 'I hire designers who solve product problems and contribute to the team. I help them grow, take ownership and work toward shared goals.' },
      ],
      sections: [
        { icon: 'research' as const, title: 'Validate with users', items: [
          'I conduct research and testing, map journeys and user flows, and validate ideas with clickable prototypes before handoff.',
        ] },
        { icon: 'code' as const, title: 'Work closely with engineering', items: [
          'I understand HTML, CSS, frontend and backend systems. I work with design tokens, branches and versions, support implementation and review the result.',
        ] },
        { icon: 'book' as const, title: 'Share knowledge with the team', link: articlesUrl, items: [
          'I document processes and teach designers and developers to use Figma. I share practical experience in articles and take part in hackathons.',
        ] },
      ] satisfies ProfileSection[],
    },
    contactTitle: 'I’ll help make the product better',
    contactNote: 'I’ll join from the start and see it through with you. Send me a message, and I’ll help.',
    caseSource: 'Open project in Figma', back: 'Back to projects',
    dark: 'Switch to dark theme', light: 'Switch to light theme', language: 'Переключить на русский',
    skip: 'Skip to content', up: 'Back to top', navigation: 'Main navigation',
    description: 'Pavel Ponomarenko — Senior / Lead Product Designer. Design systems, digital products and startups.',
  },
}
