import type { Language, Project } from '../content'
import { contacts, figma } from '../content'
import { Icon } from './Icon'
import cover from '../assets/projects/x5.webp'

// Sources: user's HH résumé (X5 Tech entry) and the user's clarification of the three retail chains.
// Diagrams below explain the case; they are not screenshots of the production interfaces.
export function X5Case({ project, language }: { project: Project; language: Language }) {
  const ru = language === 'ru'
  const t = (a: string, b: string) => ru ? a : b
  const sections = [
    ['context', t('О проекте', 'About the project')], ['task', t('Задача', 'Challenge')],
    ['work', t('Моя работа', 'My contribution')], ['decisions', t('Ключевые решения', 'Key decisions')],
    ['result', t('Результат', 'Outcome')], ['takeaway', t('Вывод', 'Takeaway')],
  ]
  const chains = [t('Пятёрочка', 'Pyaterochka'), t('Перекрёсток', 'Perekrestok'), t('Чижик', 'Chizhik')]
  const work = [
    [t('Архитектура и компоненты', 'Architecture and components'), t('Переработал архитектуру и библиотеку компонентов. Перевёл три продукта на единую дизайн-систему.', 'Reworked the architecture and component library. Migrated three products to a shared design system.')],
    [t('Мобильная платформа и BDUI', 'Mobile platform and BDUI'), t('Начал внедрение Backend-Driven UI в мобильные платформы: сервер задаёт структуру экрана, а клиент отображает её через компоненты дизайн-системы. Участвовал во внедрении общей кодовой базы Kotlin для iOS и Android.', 'Started introducing Backend-Driven UI on mobile: the server defines screen structure and the client renders it using design system components. Contributed to a shared Kotlin codebase for iOS and Android.')],
    [t('Совместная работа', 'Cross-functional collaboration'), t('Наладил взаимодействие дизайнеров и разработчиков. Перевёл разработку на спринты и распределил зоны ответственности.', 'Aligned designers and developers, introduced development sprints and assigned areas of responsibility.')],
    [t('Выпуск обновлений', 'Releasing updates'), t('Внедрил дизайн-ревью и семантическое версионирование, чтобы стандартизировать выпуск обновлений системы.', 'Introduced design reviews and semantic versioning to standardize system updates.')],
    [t('Команда и развитие', 'Team and growth'), t('Выстроил адаптацию новых сотрудников, помог двум дизайнерам вырасти до Middle и Senior. Сформировал дорожную карту системы на два года.', 'Built an onboarding process, helped two designers grow to Middle and Senior, and created a two-year system roadmap.')],
  ]
  const decisions = [
    [t('Общая библиотека для трёх продуктов', 'A shared library for three products'),
      t('Командам трёх торговых сетей нужна была система, которую можно использовать в разных продуктах и на разных платформах.', 'Teams across three retail chains needed a system that could serve different products and platforms.'),
      t('Переработал архитектуру и библиотеку компонентов, после чего масштабировал систему на три продукта.', 'Reworked the architecture and component library, then scaled the system across three products.'),
      t('Это позволило развивать общее основание интерфейсов, а не поддерживать три независимые библиотеки.', 'This established a shared interface foundation across the three products.')],
    [t('Обновления как управляемый процесс', 'Updates as a managed process'),
      t('Выпуск общей системы требовал согласованной работы дизайна и разработки.', 'Releasing a shared system required coordination between design and engineering.'),
      t('Внедрил дизайн-ревью, SemVer и работу по спринтам. Распределил зоны ответственности и зафиксировал приоритеты в дорожной карте.', 'Introduced design reviews, SemVer and sprints. Assigned ownership and set priorities in the roadmap.'),
      t('Изменения получили общий порядок проверки, версионирования и выпуска.', 'Changes gained a common process for review, versioning and release.')],
    [t('BDUI в мобильной платформе', 'BDUI on mobile'),
      t('Для мобильных продуктов нужно было перенести описание экранов на сервер и связать его с общей библиотекой компонентов.', 'Mobile products needed server-defined screens connected to the shared component library.'),
      t('Начал внедрение BDUI: сервер формирует декларативное описание экрана, а мобильный клиент сопоставляет его с поддерживаемыми компонентами и отрисовывает интерфейс.', 'Started introducing BDUI: the server produces a declarative screen description and the mobile client maps it to supported components and renders the interface.'),
      t('Заложил основу для управления компоновкой и содержимым экранов со стороны бэкенда в рамках возможностей клиентского рендерера.', 'Established a foundation for backend-controlled screen layout and content within the capabilities of the client renderer.')],
  ]
  return <article className="x5-case">
    <a className="case-back" href="#projects"><Icon name="back" />{t('Все проекты', 'All projects')}</a>
    <header className="x5-heading">
      <p className="x5-eyebrow">X5 Tech · {t('Дизайн-система', 'Design system')}</p>
      <h1>{t('Одна система.\nТри торговые сети.', 'One system.\nThree retail chains.')}</h1>
      <p className="x5-lead">{t('Общая дизайн-система для «Пятёрочки», «Перекрёстка» и «Чижика» на Web, iOS и Android.', 'A shared design system for Pyaterochka, Perekrestok and Chizhik across web, iOS and Android.')}</p>
      <div className="x5-tags"><span>Team Lead · {t('Дизайн-система', 'Design system')}</span><span>B2B</span><span>Web · iOS · Android</span></div>
    </header>
    <figure className="x5-cover">
      <img src={cover} alt={t('Ящик свежих овощей — обложка проекта X5', 'A crate of fresh vegetables — X5 project cover')} fetchPriority="high" />
      <div><span>X5</span><p>{t('Общие компоненты. Единый подход к развитию.', 'Shared components. A common approach to growth.')}</p></div>
    </figure>
    <div className="x5-facts">
      <div><strong>3 + 2</strong><span>{t('Три продукта торговых сетей и два внутренних продукта', 'Three retail-chain products and two internal products')}</span></div>
      <div><strong>4</strong><span>{t('месяц проекта — MVP в продакшене', 'month of the project — MVP in production')}</span></div>
      <div><strong>−50%</strong><span>{t('трудозатрат на iOS и Android — общая кодовая база Kotlin', 'development effort across iOS and Android — a shared Kotlin codebase')}</span></div>
    </div>
    <div className="x5-story">
      <nav className="x5-toc" aria-label={t('Содержание кейса', 'Case contents')}>
        <p>{t('В этом кейсе', 'In this case')}</p>
        {sections.map(([id, label], i) => <button type="button" key={id} onClick={() => document.getElementById(`x5-${id}`)?.scrollIntoView({ behavior: 'smooth' })}><span>0{i + 1}</span>{label}</button>)}
        <a className="x5-source" href={figma(project.node)} target="_blank" rel="noreferrer">{t('Макеты в Figma', 'Designs in Figma')}<Icon name="external" size={16} /></a>
      </nav>
      <div className="x5-body">
        <section id="x5-context">
          <p className="x5-eyebrow">01 / {t('О проекте', 'About the project')}</p>
          <h2>{t('Общее основание для трёх сетей', 'A shared foundation for three retail chains')}</h2>
          <p>{t('В X5 Tech я отвечал за развитие общей дизайн-системы для трёх торговых сетей: «Пятёрочки», «Перекрёстка» и «Чижика». Помимо продуктов трёх сетей, система охватывала ещё два внутренних продукта.', 'At X5 Tech, I was responsible for developing a shared design system for Pyaterochka, Perekrestok and Chizhik. In addition to the three retail-chain products, the system covered two internal products.')}</p>
          <dl className="x5-meta">
            <div><dt>{t('Роль', 'Role')}</dt><dd>{t('Team Lead дизайн-системы', 'Design System Team Lead')}</dd></div>
            <div><dt>{t('Команда в руководстве', 'Team led')}</dt><dd>{t('8 человек: 3 Senior-дизайнера, 3 Middle-дизайнера и 2 редактора', '8 people: 3 Senior designers, 3 Middle designers and 2 editors')}</dd></div>
            <div><dt>{t('Взаимодействие', 'Collaboration')}</dt><dd>{t('Дизайнеры, разработчики, продуктовые команды и продакт-менеджеры', 'Designers, developers, product teams and product managers')}</dd></div>
            <div><dt>{t('Платформы', 'Platforms')}</dt><dd>{t('Web; iOS и Android — общая кодовая база Kotlin', 'Web; iOS and Android — a shared Kotlin codebase')}</dd></div>
          </dl>
          <figure className="x5-diagram"><div className="x5-system">
            <div className="x5-system-core"><Icon name="layers" size={24} /><strong>{t('Дизайн-система X5', 'X5 design system')}</strong></div>
            <div className="x5-token-layer"><strong>{t('Общее ядро токенов', 'Shared token core')}</strong><span>{t('Семантические роли · типографика · отступы · размеры', 'Semantic roles · typography · spacing · sizing')}</span></div>
            <p className="x5-theme-label">{t('Продуктовые темы задают значения токенов', 'Product themes supply token values')}</p>
            <div className="x5-system-branches">{chains.map((name, i) => <div key={name} className={`x5-brand-theme x5-brand-theme--${i}`}><span>0{i + 1} / {t('Тема', 'Theme')}</span><strong>{name}</strong><small>Web · iOS · Android</small></div>)}</div>
            <div className="x5-shared-components"><strong>{t('Общие компоненты и паттерны', 'Shared components and patterns')}</strong><span>{t('Структура и поведение общие, визуальное оформление определяется темой продукта.', 'Shared structure and behavior; visual styling follows the product theme.')}</span></div>
            <div className="x5-internal"><strong>{t('+ 2 внутренних продукта', '+ 2 internal products')}</strong><span>{t('Используют то же общее основание дизайн-системы', 'Use the same shared design system foundation')}</span></div>
          </div><figcaption>{t('Структура системы: общие токены → темы продуктов → компоненты и интерфейсы', 'System structure: shared tokens → product themes → components and interfaces')}</figcaption></figure>
        </section>
        <section id="x5-task">
          <p className="x5-eyebrow">02 / {t('Задача', 'Challenge')}</p>
          <h2>{t('Масштабировать систему и наладить её выпуск', 'Scale the system and establish its release process')}</h2>
          <p>{t('Нужно было переработать архитектуру и библиотеку компонентов так, чтобы команды могли использовать систему в разных продуктах. Одновременно — наладить совместную работу дизайнеров и разработчиков над обновлениями.', 'The task was to rework the architecture and component library so teams could use the system across products, while aligning design and engineering on updates.')}</p>
          <p>{t('Масштаб задачи определяли три торговые сети и три платформы. Поэтому работа охватывала и устройство библиотеки, и процесс её развития: ответственность, проверку изменений и порядок релизов.', 'Three retail chains and three platforms defined the scope. The work covered both the library architecture and its development process: ownership, change review and releases.')}</p>
          <h3 className="x5-subheading">{t('Развитие BDUI-платформы', 'Developing a BDUI platform')}</h3>
          <p>{t('Ещё одна задача — начать внедрение Backend-Driven UI в мобильные продукты. В этом подходе бэкенд формирует описание экрана: состав компонентов, их порядок, данные и поддерживаемые действия. Мобильное приложение получает это описание и отрисовывает экран из заранее реализованных компонентов дизайн-системы.', 'Another task was to start introducing Backend-Driven UI on mobile. The backend creates a screen description: its components, order, data and supported actions. The app receives the description and renders it using prebuilt design system components.')}</p>
          <p>{t('На сервере собирается описание интерфейса, а не исполняемый код приложения. Клиент отвечает за отображение, обработку действий и платформенное поведение. Новые типы компонентов по-прежнему требуют поддержки в приложении.', 'The server assembles an interface description rather than executable app code. The client handles rendering, actions and platform behavior. New component types still require app-side support.')}</p>
          <figure className="x5-diagram"><ol className="x5-bdui-flow">{[t('Бэкенд: структура и данные', 'Backend: structure and data'), t('Описание экрана', 'Screen description'), t('Клиент: компоненты и отрисовка', 'Client: components and rendering')].map(step => <li key={step}>{step}</li>)}</ol><figcaption>{t('Принцип Backend-Driven UI', 'Backend-Driven UI principle')}</figcaption></figure>
        </section>
        <section id="x5-work">
          <p className="x5-eyebrow">03 / {t('Моя работа', 'My contribution')}</p>
          <h2>{t('От архитектуры библиотеки до работы команды', 'From library architecture to team workflows')}</h2>
          <div className="x5-responsibilities">{work.map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
          <div className="x5-stack"><span>Figma</span><span>{t('Дизайн-токены', 'Design tokens')}</span><span>Atomic Design</span><span>SemVer</span><span>Kotlin · iOS / Android</span><span>BDUI</span><span>Agile / Scrum</span></div>
        </section>
        <section id="x5-decisions">
          <p className="x5-eyebrow">04 / {t('Ключевые решения', 'Key decisions')}</p>
          <h2>{t('Общая библиотека, процессы и BDUI', 'Shared library, processes and BDUI')}</h2>
          <div className="x5-decisions">{decisions.map(([title, problem, solution, why], i) => <article key={title}><span className="x5-decision-number">0{i + 1}</span><h3>{title}</h3><dl><div><dt>{t('Задача', 'Challenge')}</dt><dd>{problem}</dd></div><div><dt>{t('Решение', 'Solution')}</dt><dd>{solution}</dd></div><div><dt>{t('Что это дало', 'Contribution')}</dt><dd>{why}</dd></div></dl></article>)}</div>
          <figure className="x5-diagram"><ol className="x5-release">{[t('Планирование спринта', 'Sprint planning'), t('Компонент в новой ветке', 'Component in a new branch'), t('Дизайн-ревью', 'Design review'), t('Разработка', 'Development'), t('Релиз', 'Release')].map((step, i) => <li key={step}><span>0{i + 1}</span><strong>{step}</strong></li>)}</ol><figcaption>{t('Работа над версией компонента в отдельной ветке: от планирования до релиза. Версионирование — по SemVer.', 'Work on a component version in a separate branch, from planning to release. Versions follow SemVer.')}</figcaption></figure>
        </section>
        <section id="x5-result">
          <p className="x5-eyebrow">05 / {t('Результат', 'Outcome')}</p>
          <h2>{t('MVP в продакшене на четвёртом месяце', 'MVP in production in month four')}</h2>
          <p>{t('Выпустил MVP дизайн-системы в продакшен на четвёртом месяце проекта. Перевёл три продукта на единую дизайн-систему; её общее основание также использовали два внутренних продукта.', 'Released the design system MVP to production in month four. Migrated three products to one design system; two internal products also used its shared foundation.')}</p>
          <ul className="x5-results"><li>{t('Запустил внедрение BDUI в мобильную платформу: серверное описание экранов и отрисовка через общие компоненты.', 'Started rolling out BDUI on mobile: server-defined screens rendered through shared components.')}</li><li>{t('Внедрил общую кодовую базу Kotlin для iOS и Android — это сократило трудозатраты на разработку обеих платформ вдвое.', 'Introduced a shared Kotlin codebase for iOS and Android, halving development effort across both platforms.')}</li><li>{t('Два дизайнера выросли до уровней Middle и Senior.', 'Two designers grew to Middle and Senior levels.')}</li><li>{t('Для новых сотрудников появился выстроенный процесс адаптации.', 'New team members gained a structured onboarding process.')}</li></ul>
          <a className="button x5-figma" href={figma('5895:38663')} target="_blank" rel="noreferrer">{t('Смотреть пример компонентов', 'View component examples')}<Icon name="external" /></a>
        </section>
        <section id="x5-takeaway">
          <p className="x5-eyebrow">06 / {t('Вывод', 'Takeaway')}</p>
          <h2>{t('Дизайн-система — это ещё и способ работать вместе', 'A design system is also a way of working together')}</h2>
          <p>{t('В этом проекте развитие компонентов шло вместе с развитием процессов и команды. Общая библиотека, дизайн-ревью, версионирование и распределение ответственности стали частями одной работы: выпустить систему и поддерживать её в масштабе трёх продуктов.', 'In this project, components evolved alongside processes and the team. The shared library, design reviews, versioning and ownership were parts of the same effort: releasing a system and maintaining it across three products.')}</p>
        </section>
      </div>
    </div>
    <aside className="x5-contact"><div><p>{t('Есть похожая задача?', 'Working on something similar?')}</p><h2>{t('Обсудим вашу дизайн-систему', 'Let’s discuss your design system')}</h2></div><a className="button" href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">{t('Написать мне', 'Message me')}<Icon name="external" /></a></aside>
    <a className="x5-next" href="#/projects/gamebrows"><span>{t('Следующий проект', 'Next project')}</span><strong>GameBrows · {t('Дизайн-система', 'Design system')}</strong><Icon name="external" size={28} /></a>
  </article>
}
