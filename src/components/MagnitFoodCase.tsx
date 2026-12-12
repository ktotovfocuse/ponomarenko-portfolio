import { contacts, figma, type Language, type Project } from '../content'
import { localize, copy } from '../i18n'
import { Icon } from './Icon'
import customerCover from '../assets/projects/magnit-restaurants.webp'
import adminCover from '../assets/projects/magnit-restaurants-admin.webp'

// Sources: user's HH résumé (Magnit entry) and clarification that B2C and the admin panel form one case.
// MVP timings describe design handoff, not production release or measured product performance.
export function MagnitFoodCase({ project, language }: { project: Project; language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const sections = [
    ['context', t('О проекте', 'About the project')], ['task', t('Задача', 'Challenge')],
    ['work', t('Моя работа', 'My contribution')], ['decisions', t('Ключевые решения', 'Key decisions')],
    ['result', t('Результат', 'Outcome')], ['takeaway', t('Вывод', 'Takeaway')],
  ]
  const parts = [
    { title: t('Пользовательский интерфейс', 'Customer interface'), platform: 'B2C · Mobile', image: customerCover, node: '4787:420',
      description: t('Клиентская часть сервиса: оформление заказа готовой еды из ресторанов с доставкой курьерами «Магнита».', 'The customer side: placing orders for prepared meals from restaurants, delivered by Magnit couriers.'),
      link: t('Смотреть пользовательские макеты', 'View customer designs') },
    { title: t('Панель управления', 'Admin panel'), platform: 'B2B · Web', image: adminCover, node: '4884:96064',
      description: t('Операционная часть: настройка ресторанов и меню, управление заказами и отслеживание доставки.', 'The operational side: restaurant and menu configuration, order management and delivery tracking.'),
      link: t('Смотреть макеты админки', 'View admin designs') },
  ]
  const work = [
    [t('Границы первого релиза', 'First-release scope'), t('Определил, какие сценарии нужны для MVP. Сформировал требования и согласовал с разработчиками порядок реализации.', 'Defined the scenarios needed for the MVP, established requirements and aligned implementation priorities with developers.')],
    [t('Клиентский интерфейс', 'Customer interface'), t('Спроектировал пользовательскую часть доставки готовой еды и подготовил макеты B2C-MVP к передаче в разработку.', 'Designed the customer side of prepared meal delivery and prepared B2C MVP designs for engineering handoff.')],
    [t('Инструменты для бизнеса', 'Business tools'), t('Проработал интерфейсы управления ресторанами, меню, заказами и доставкой. Подготовил макеты B2B-MVP.', 'Designed interfaces for restaurants, menus, orders and delivery management, and prepared B2B MVP designs.')],
    [t('Планирование поставки', 'Delivery planning'), t('Вместе с разработчиками разбил поставку на релизы, согласовал последовательность работ и передал макеты двух MVP.', 'Split delivery into releases with developers, agreed on the work sequence and handed off designs for two MVPs.')],
  ]
  const decisions = [
    [t('Рассматривать доставку как один сервис', 'Treat delivery as one service'),
      t('Пользователь оформляет заказ, а бизнес управляет рестораном, меню и исполнением. Эти части связаны одним заказом.', 'The customer places an order while the business manages restaurants, menus and fulfillment. The same order connects both sides.'),
      t('Проработал клиентскую часть и административную панель в рамках одного продукта.', 'Designed the customer interface and admin panel as parts of the same product.'),
      t('В кейсе виден весь контур сервиса: от клиентского интерфейса до управления заказами и доставкой.', 'The case covers the full service, from the customer interface to order and delivery management.')],
    [t('Сначала — сценарии для MVP', 'Start with MVP scenarios'),
      t('Для первого релиза нужно было определить необходимый объём сценариев и требований.', 'The first release required a defined set of scenarios and requirements.'),
      t('Определил состав MVP и согласовал с разработчиками порядок запуска сценариев.', 'Defined the MVP scope and aligned the sequence of scenarios with developers.'),
      t('Появилась согласованная основа для подготовки макетов и планирования реализации.', 'This established an agreed basis for design work and implementation planning.')],
    [t('Разбить поставку на релизы', 'Split delivery into releases'),
      t('Клиентский и бизнес-интерфейсы требовали отдельной проработки и последовательной передачи в разработку.', 'The customer and business interfaces needed focused design work and a planned engineering handoff.'),
      t('Вместе с разработчиками определил последовательность поставки и подготовил два MVP.', 'Worked with developers to establish the delivery sequence and prepared two MVPs.'),
      t('Макеты B2B-MVP передал за пять месяцев, B2C-MVP — за шесть.', 'Handed off B2B MVP designs in five months and B2C MVP designs in six.')],
  ]
  return <article className="x5-case magnit-food-case">
    <a className="case-back" href="#projects"><Icon name="back" />{copy[language].back}</a>
    <header className="x5-heading">
      <p className="x5-eyebrow">{t('Магнит · Продуктовый дизайн', 'Magnit · Product design')}</p>
      <h1>{t('Готовые блюда.\nОт ресторана до двери.', 'Prepared meals.\nFrom restaurant to doorstep.')}</h1>
      <p className="x5-lead">{localize(project.description, language)}</p>
      <div className="x5-tags"><span>Product designer</span><span>B2B / B2C</span><span>Web / Mobile</span></div>
    </header>
    <figure className="x5-cover magnit-food-cover"><img src={customerCover} alt={t('Обложка кейса доставки готовых блюд «Магнита»', 'Magnit prepared meal delivery case cover')} fetchPriority="high" /><div><span>{t('Магнит', 'Magnit')}</span><p>{t('Один сервис. Клиентский интерфейс и админка.', 'One service. Customer interface and admin panel.')}</p></div></figure>
    <div className="x5-facts">
      <div><strong>2 MVP</strong><span>{t('Для клиентов и бизнеса', 'For customers and businesses')}</span></div>
      <div><strong>5 <small>{t('месяцев', 'months')}</small></strong><span>{t('Передача макетов B2B-MVP в разработку', 'B2B MVP design handoff')}</span></div>
      <div><strong>6 <small>{t('месяцев', 'months')}</small></strong><span>{t('Передача макетов B2C-MVP в разработку', 'B2C MVP design handoff')}</span></div>
    </div>
    <div className="x5-story">
      <nav className="x5-toc" aria-label={t('Содержание кейса', 'Case contents')}><p>{t('В этом кейсе', 'In this case')}</p>
        {sections.map(([id, label], i) => <button type="button" key={id} onClick={() => document.getElementById(`magnit-food-${id}`)?.scrollIntoView({ behavior: 'smooth' })}><span>0{i + 1}</span>{label}</button>)}
      </nav>
      <div className="x5-body">
        <section id="magnit-food-context"><p className="x5-eyebrow">01 / {t('О проекте', 'About the project')}</p>
          <h2>{t('Две стороны доставки готовой еды', 'Two sides of prepared meal delivery')}</h2>
          <p>{t('Сервис доставки готовых блюд из ресторанов курьерами «Магнита». В одном продукте связаны пользовательский интерфейс и панель для работы с ресторанами, меню, заказами и доставкой.', 'A service delivering prepared meals from restaurants through Magnit couriers. One product connects the customer interface with tools for restaurants, menus, orders and delivery.')}</p>
          <dl className="x5-meta"><div><dt>{t('Моя роль', 'My role')}</dt><dd>Product designer · UX/UI</dd></div><div><dt>{t('Аудитории', 'Audiences')}</dt><dd>{t('Клиенты сервиса и бизнес', 'Service customers and businesses')}</dd></div><div><dt>{t('Интерфейсы', 'Interfaces')}</dt><dd>{t('B2C — мобильный клиентский интерфейс; B2B — веб-панель', 'B2C — mobile customer interface; B2B — web admin panel')}</dd></div><div><dt>{t('Взаимодействие', 'Collaboration')}</dt><dd>{t('Разработчики, продакт-менеджеры, бизнес-аналитики, копирайтеры и иллюстраторы', 'Developers, product managers, business analysts, copywriters and illustrators')}</dd></div></dl>
          <figure className="x5-diagram magnit-service-diagram">
            <p className="magnit-diagram-label">{t('Как работает доставка', 'How delivery works')}</p>
            <ol className="magnit-service-flow">{[
              [t('Клиент', 'Customer'), t('Выбирает блюда и оформляет заказ', 'Chooses meals and places an order')],
              [t('Ресторан', 'Restaurant'), t('Принимает заказ и готовит блюда', 'Accepts the order and prepares meals')],
              [t('Курьер', 'Courier'), t('Забирает заказ и доставляет клиенту', 'Picks up the order and delivers it')],
            ].map(([title, body], i) => <li key={title}><span className="magnit-flow-number">0{i + 1}</span><strong>{title}</strong><p>{body}</p></li>)}</ol>
            <div className="magnit-operations"><strong>{t('B2B · Панель управления', 'B2B · Admin panel')}</strong><p>{t('Рестораны и меню → управление заказами → отслеживание доставки', 'Restaurants and menus → order management → delivery tracking')}</p></div>
            <figcaption>{t('Заказ связывает B2C-интерфейс клиента, работу ресторана и доставку. Бизнес управляет процессом через B2B-панель.', 'An order connects the B2C customer interface, the restaurant and delivery. The business manages the process through the B2B panel.')}</figcaption>
          </figure>
          <div className="magnit-designs"><h3>{t('Экраны сервиса из Figma', 'Service screens from Figma')}</h3>
            <div className="magnit-mobile-screens">{[
              ['restaurants', '4884:58742', t('Выбор ресторана', 'Restaurant selection')],
              ['menu', '4884:59131', t('Меню ресторана', 'Restaurant menu')],
              ['cart', '4884:58432', t('Корзина', 'Cart')],
            ].map(([image, node, title]) => <figure key={node}><a href={figma(node)} target="_blank" rel="noreferrer"><img src={`./art/magnit-food-${image}.png`} alt={title} loading="lazy" /></a><figcaption>{title}</figcaption></figure>)}</div>
            <figure className="magnit-admin-screen"><a href={figma('4884:98424')} target="_blank" rel="noreferrer"><img src="./art/magnit-food-admin.png" alt={t('Веб-панель управления рестораном', 'Restaurant web admin panel')} loading="lazy" /></a><figcaption>{t('B2B · Веб-панель управления. Нажмите на экран, чтобы открыть макет в Figma.', 'B2B · Web admin panel. Click a screen to open the design in Figma.')}</figcaption></figure>
          </div>
        </section>
        <section id="magnit-food-task"><p className="x5-eyebrow">02 / {t('Задача', 'Challenge')}</p>
          <h2>{t('Подготовить первый релиз с двух сторон', 'Prepare both sides of the first release')}</h2>
          <p>{t('Нужно было согласовать требования к MVP, определить сценарии первого релиза и спроектировать интерфейсы для клиентов и бизнеса. Подготовить интерактивные прототипы, представить их команде и согласовать с разработчиками порядок запуска. Для бизнеса — предусмотреть настройку ресторанов и меню, управление заказами и отслеживание доставки.', 'The task was to align MVP requirements, define first-release scenarios and design interfaces for customers and businesses. Prepare interactive prototypes, present them to the team and agree on the launch sequence with developers. Business tools needed restaurant and menu configuration, order management and delivery tracking.')}</p>
          <p>{t('Объём работы включал два MVP-продукта: B2C — мобильный интерфейс заказа готовой еды для клиентов, B2B — веб-панель для ресторанов и управления заказами. Для каждого согласовали состав первого релиза и разбили поставку на этапы, чтобы быстро передавать в разработку готовые сценарии.', 'The scope included two MVP products: a B2C mobile meal-ordering interface and a B2B web panel for restaurants and order management. Each had an agreed first-release scope and staged delivery to hand off completed flows quickly.')}</p>
        </section>
        <section id="magnit-food-work"><p className="x5-eyebrow">03 / {t('Моя работа', 'My contribution')}</p>
          <h2>{t('От сценариев до передачи в разработку', 'From scenarios to engineering handoff')}</h2>
          <div className="x5-responsibilities">{work.map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
          <div className="x5-stack"><span>Figma</span><span>UX/UI</span><span>MVP</span><span>User Flow</span><span>{t('Релизное планирование', 'Release planning')}</span></div>
        </section>
        <section id="magnit-food-decisions"><p className="x5-eyebrow">04 / {t('Ключевые решения', 'Key decisions')}</p>
          <h2>{t('Сценарии, два интерфейса и поэтапная поставка', 'Scenarios, two interfaces and staged delivery')}</h2>
          <div className="x5-decisions">{decisions.map(([title, challenge, solution, outcome], i) => <article key={title}><span className="x5-decision-number">0{i + 1}</span><h3>{title}</h3><dl><div><dt>{t('Задача', 'Challenge')}</dt><dd>{challenge}</dd></div><div><dt>{t('Решение', 'Solution')}</dt><dd>{solution}</dd></div><div><dt>{t('Что это дало', 'Contribution')}</dt><dd>{outcome}</dd></div></dl></article>)}</div>
          <div className="seetoo-parts magnit-case-parts">{parts.map(part => <section key={part.node}><img src={part.image} alt="" /><div className="seetoo-part-copy"><p className="x5-eyebrow">{part.platform}</p><h3>{part.title}</h3><p>{part.description}</p><a className="button x5-figma" href={figma(part.node)} target="_blank" rel="noreferrer">{part.link}<Icon name="external" /></a></div></section>)}</div>
        </section>
        <section id="magnit-food-result"><p className="x5-eyebrow">05 / {t('Результат', 'Outcome')}</p>
          <h2>{t('Два продукта — быстрая передача в разработку', 'Two products, a fast engineering handoff')}</h2>
          <p>{t('В короткие сроки подготовил и передал в разработку два MVP: B2B-панель — за пять месяцев, B2C-интерфейс — за шесть. Согласованные требования, интерактивные прототипы и поэтапная передача макетов помогли команде быстро перейти к реализации обоих продуктов.', 'Prepared and handed off two MVPs on a tight timeline: the B2B panel in five months and the B2C interface in six. Agreed requirements, interactive prototypes and staged design handoff helped the team move quickly into implementation.')}</p>
          <ul className="x5-results"><li>{t('Подготовлена пользовательская часть доставки готовых блюд.', 'Prepared the customer side of meal delivery.')}</li><li>{t('Проработана административная панель: рестораны, меню, заказы и доставка.', 'Designed the admin panel for restaurants, menus, orders and delivery.')}</li><li>{t('Согласованы состав MVP и последовательность реализации.', 'Agreed on MVP scope and implementation sequence.')}</li></ul>
        </section>
        <section id="magnit-food-takeaway"><p className="x5-eyebrow">06 / {t('Вывод', 'Takeaway')}</p>
          <h2>{t('За клиентским сценарием стоит операционный', 'An operational flow supports the customer journey')}</h2>
          <p>{t('В этом проекте дизайн охватывал обе стороны сервиса. Пользовательский интерфейс нужно рассматривать вместе с инструментами бизнеса: меню, заказами и доставкой. Согласованные требования и поэтапная передача макетов связывали эту работу с планом разработки.', 'Design covered both sides of the service. The customer interface needs to be considered alongside business tools for menus, orders and delivery. Aligned requirements and staged design handoff connected this work with the engineering plan.')}</p>
        </section>
      </div>
    </div>
    <aside className="x5-contact"><div><p>{t('Есть похожая задача?', 'Working on something similar?')}</p><h2>{t('Обсудим ваш продукт', 'Let’s discuss your product')}</h2></div><a className="button" href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">{t('Написать мне', 'Message me')}<Icon name="external" /></a></aside>
    <a className="x5-next" href="#/projects/magnit-parcels"><span>{t('Следующий проект', 'Next project')}</span><strong>{t('Магнит · Доставка посылок', 'Magnit · Parcel delivery')}</strong><Icon name="external" size={28} /></a>
  </article>
}
