import { useState } from 'react'
import { contacts, figma, type Language, type Project } from '../content'
import { localize, copy } from '../i18n'
import { Icon } from './Icon'
import guestCover from '../assets/projects/seetoo-booking.webp'
import adminCover from '../assets/projects/seetoo-admin.webp'

// Scope is based on the existing project description and the guest/admin Figma pages.
// The user confirmed the app reached stores in eight months.
export function SeeTooCase({ project, language }: { project: Project; language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const sections = [
    ['context', t('О проекте', 'About the project')], ['task', t('Задача', 'Challenge')],
    ['work', t('Моя работа', 'My contribution')], ['decisions', t('Ключевые решения', 'Key decisions')],
    ['result', t('Результат', 'Outcome')], ['takeaway', t('Вывод', 'Takeaway')],
  ]
  const parts = [
    { title: t('Для гостей', 'For guests'), platform: 'B2C · Mobile', image: guestCover, node: '6708:1438',
      description: t('Выбор ресторана, бронирование без звонка, заказ блюд и онлайн-оплата без официанта. Весь визит — через приложение.', 'Restaurant discovery, booking without a call, meal ordering and online payment without a waiter. The entire visit is handled through the app.'),
      link: t('Смотреть приложение в Figma', 'View the app in Figma') },
    { title: t('Для ресторанов', 'For restaurants'), platform: 'B2B · Web', image: adminCover, node: '6710:74109',
      description: t('Просмотр заведений, редактирование информации о ресторане, работа с меню и заказами. Инструменты команды ресторана связаны с тем, что гость видит в приложении.', 'Venue listings, restaurant information editing, menu management and orders. Restaurant tools connect to what guests see in the app.'),
      link: t('Смотреть веб-панель в Figma', 'View the web panel in Figma') },
  ]
  const work = [
    [t('Сценарий гостя', 'Guest journey'), t('Спроектировал путь от поиска заведения до завершённого заказа: выбор ресторана, оформление брони, меню, корзина и оплата.', 'Designed the journey from restaurant discovery to a completed order: venue selection, booking, menu, cart and payment.')],
    [t('Состояния бронирования и заказа', 'Booking and order states'), t('Проработал ожидание подтверждения, действующую бронь, посещение ресторана и завершённый визит. Связал эти состояния с заказом блюд.', 'Designed pending confirmation, an active booking, the restaurant visit and a completed visit, connecting these states to food ordering.')],
    [t('Панель ресторана', 'Restaurant panel'), t('Спроектировал веб-интерфейс для управления заведениями, редактирования меню и просмотра заказов.', 'Designed a web interface for venue management, menu editing and order review.')],
    [t('Визуальный язык и компоненты', 'Visual language and components'), t('Разработал визуальный стиль и общую дизайн-систему для Web и Mobile. Объединил интерфейсы через компоненты и повторяющиеся паттерны.', 'Created a visual style and shared shared design system for two platforms — web and mobile, connecting the interfaces through components and recurring patterns.')],
  ]
  const decisions = [
    [t('Один визит — связанный сценарий', 'One visit, a connected journey'),
      t('Поиск ресторана, бронь, заказ и оплата — части одного посещения. Между ними важно сохранять контекст.', 'Discovery, booking, ordering and payment are parts of one visit. Context needs to carry across these steps.'),
      t('Объединил бронирование и заказ на одном экране и проработал его состояния: от ожидания подтверждения до завершённого визита.', 'Brought booking and ordering together on one screen and designed its states from pending confirmation to a completed visit.'),
      t('У гостя есть единая точка для продолжения сценария и просмотра состояния брони и заказа.', 'Guests have one place to continue their journey and check booking and order status.')],
    [t('Два интерфейса вокруг одного ресторана', 'Two interfaces around one restaurant'),
      t('Гость выбирает заведение и блюда, а команда ресторана управляет информацией, меню и заказами.', 'Guests choose venues and meals while restaurant teams manage information, menus and orders.'),
      t('Спроектировал клиентское приложение и административную панель как части общей платформы с едиными сущностями: ресторан, меню и заказ.', 'Designed the guest app and admin panel as parts of one platform, sharing the restaurant, menu and order concepts.'),
      t('В дизайне показаны обе стороны сервиса: пользовательский путь и инструменты для его поддержки.', 'The design covers both sides of the service: the guest journey and the tools supporting it.')],
    [t('Общая система для Web и Mobile', 'A shared system for web and mobile'),
      t('Мобильному приложению и веб-панели нужны разные компоновки, но согласованный визуальный язык.', 'The mobile app and web panel need different layouts and a consistent visual language.'),
      t('Разработал общий стиль и дизайн-систему, сохранив компоновки под задачи каждой аудитории и платформы.', 'Created a shared style and design system while tailoring layouts to each audience and platform.'),
      t('Оба интерфейса опираются на общую основу для дальнейшего развития продукта.', 'Both interfaces share a foundation for further product development.')],
  ]
  return <article className="x5-case seetoo-case">
    <a className="case-back" href="#projects"><Icon name="back" />{copy[language].back}</a>
    <header className="x5-heading">
      <p className="x5-eyebrow">SeeToo · {t('Продуктовый дизайн', 'Product design')}</p>
      <h1>{t('Ресторан и гость.\nОдна платформа.', 'Restaurant and guest.\nOne platform.')}</h1>
      <p className="x5-lead">{localize(project.description, language)}</p>
      <div className="x5-tags"><span>Product designer</span><span>B2B / B2C</span><span>Web / Mobile</span></div>
    </header>
    <figure className="x5-cover seetoo-cover"><img src={guestCover} alt={t('Ресторанный стол — обложка кейса SeeToo', 'Restaurant table — SeeToo case cover')} fetchPriority="high" /><div><span>SeeToo</span><p>{t('От выбора ресторана до оплаты счёта.', 'From restaurant discovery to bill payment.')}</p></div></figure>
    <div className="x5-facts">
      <div><strong>2</strong><span>{t('платформы с нуля: Mobile для гостей и Web для ресторанов', 'platforms from scratch: mobile for guests and web for restaurants')}</span></div>
      <div><strong>1</strong><span>{t('общая дизайн-система для двух платформ — Web и Mobile', 'shared design system for two platforms — web and mobile')}</span></div>
      <div><strong>8 <small>{t('месяцев', 'months')}</small></strong><span>{t('от старта до выхода приложения в сторы', 'from kickoff to the app reaching stores')}</span></div>
    </div>
    <div className="x5-story">
      <nav className="x5-toc" aria-label={t('Содержание кейса', 'Case contents')}><p>{t('В этом кейсе', 'In this case')}</p>{sections.map(([id, label], i) => <button type="button" key={id} onClick={() => document.getElementById(`seetoo-${id}`)?.scrollIntoView({ behavior: 'smooth' })}><span>0{i + 1}</span>{label}</button>)}</nav>
      <div className="x5-body">
        <section id="seetoo-context"><p className="x5-eyebrow">01 / {t('О проекте', 'About the project')}</p>
          <h2>{t('Приложение для бронирования ресторанов', 'An app for restaurant booking')}</h2>
          <p>{t('SeeToo — приложение для поиска заведений и бронирования столиков. Гость выбирает ресторан, оформляет бронь без звонка, приходит в заведение, заказывает блюда и оплачивает счёт онлайн без ожидания официанта. Все действия — в приложении. На другой стороне — веб-панель, где администратор подтверждает бронирования, управляет заведениями, меню и заказами.', 'SeeToo is an app for discovering restaurants and booking tables. Guests book without calling, visit the venue, order meals and pay online without waiting for a waiter. Every action happens in the app. A web panel lets restaurant administrators approve bookings and manage venues, menus and orders.')}</p>
          <dl className="x5-meta"><div><dt>{t('Моя роль', 'My role')}</dt><dd>Product designer · UX/UI</dd></div><div><dt>{t('Аудитории', 'Audiences')}</dt><dd>{t('B2C — гости; B2B — команды ресторанов', 'B2C — guests; B2B — restaurant teams')}</dd></div><div><dt>{t('Платформы', 'Platforms')}</dt><dd>Mobile · Web</dd></div><div><dt>{t('Объём дизайна', 'Design scope')}</dt><dd>{t('С нуля спроектировал две платформы: приложение для гостей и веб-панель для ресторанов. Создал общий визуальный стиль и дизайн-систему.', 'Designed two platforms from scratch: a guest app and a restaurant web panel, with a shared visual style and design system.')}</dd></div></dl>
          <SeeTooJourney language={language} />
          <div className="seetoo-screen-section"><h3>{t('Приложение для гостей', 'The guest app')}</h3>
            <div className="seetoo-mobile-screens">{[
              ['booking', '6710:7371', t('Оформление бронирования', 'Booking details')],
              ['order', '6710:7332', t('Заказ во время визита', 'Order during the visit')],
            ].map(([image, node, title]) => <figure key={node}><div className="seetoo-phone"><div className="seetoo-phone-screen" tabIndex={0} role="region" aria-label={title + t(' — прокрутить макет', ' — scroll the design')}><img src={`${import.meta.env.BASE_URL}art/seetoo-${image}.png`} alt={title} loading="lazy" /></div></div><figcaption><a href={figma(node)} target="_blank" rel="noreferrer">{title}<Icon name="external" size={14} /></a></figcaption></figure>)}</div>
            <p className="seetoo-screen-hint">{t('Макеты можно прокручивать внутри телефонов.', 'Scroll inside the phones to explore the designs.')}</p>
          </div>
        </section>
        <section id="seetoo-task"><p className="x5-eyebrow">02 / {t('Задача', 'Challenge')}</p><h2>{t('Связать удобство гостя с работой ресторана', 'Connect guest convenience with restaurant operations')}</h2>
          <p>{t('Нужно было с нуля спроектировать две платформы. Для гостя — приложение с полным путём: выбрать ресторан, забронировать столик без звонка, прийти в заведение, заказать еду и оплатить счёт онлайн. Бронирование, заказ и оплата должны проходить в приложении без обращения к персоналу.', 'The task was to design two platforms from scratch. For guests, an app covering restaurant selection, booking without a call, the visit, food ordering and online payment. Booking, ordering and payment needed to happen in the app without contacting staff.')}</p>
          <p>{t('Для ресторана — B2B-веб-панель, где администратор управляет заведениями и меню, одобряет бронирования и работает с заказами. Важно было связать действия гостя и администратора: чтобы подтверждение брони и изменения заказа отражались в приложении. Обе платформы объединил общей дизайн-системой.', 'For restaurants, a B2B web panel where administrators manage venues and menus, approve bookings and handle orders. Guest and admin actions needed to connect, so booking confirmations and order changes were reflected in the app. A shared design system connected both platforms.')}</p>
        </section>
        <section id="seetoo-work"><p className="x5-eyebrow">03 / {t('Моя работа', 'My contribution')}</p><h2>{t('От пользовательского пути до системы интерфейсов', 'From the guest journey to a system of interfaces')}</h2><div className="x5-responsibilities">{work.map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div><div className="x5-stack"><span>Figma</span><span>UX/UI</span><span>User Flow</span><span>B2B / B2C</span><span>{t('Дизайн-система', 'Design system')}</span></div></section>
        <section id="seetoo-decisions"><p className="x5-eyebrow">04 / {t('Ключевые решения', 'Key decisions')}</p><h2>{t('Сохранить контекст между бронью, заказом и оплатой', 'Keep context across booking, ordering and payment')}</h2><div className="x5-decisions">{decisions.map(([title, challenge, solution, outcome], i) => <article key={title}><span className="x5-decision-number">0{i + 1}</span><h3>{title}</h3><dl><div><dt>{t('Задача', 'Challenge')}</dt><dd>{challenge}</dd></div><div><dt>{t('Решение', 'Solution')}</dt><dd>{solution}</dd></div><div><dt>{t('Что это дало', 'Contribution')}</dt><dd>{outcome}</dd></div></dl></article>)}</div>
          <div className="seetoo-parts seetoo-case-parts">{parts.map(part => <section key={part.node}><img src={part.image} alt="" loading="lazy" /><div className="seetoo-part-copy"><p className="x5-eyebrow">{part.platform}</p><h3>{part.title}</h3><p>{part.description}</p><a className="button x5-figma" href={figma(part.node)} target="_blank" rel="noreferrer">{part.link}<Icon name="external" /></a></div></section>)}</div>
        </section>
        <div className="seetoo-screen-section seetoo-admin-screens"><h3>{t('Рабочее место команды ресторана', 'The restaurant team’s workspace')}</h3>
          {[
            ['admin-menu', '6710:127084', t('B2B · Управление меню', 'B2B · Managing the menu')],
          ].map(([image, node, title]) => <figure key={node}><div className="seetoo-computer"><div className="seetoo-computer-display"><span className="seetoo-computer-camera" aria-hidden="true" /><a href={figma(node)} target="_blank" rel="noreferrer" aria-label={t('Открыть в Figma: ', 'Open in Figma: ') + title}><img src={`${import.meta.env.BASE_URL}art/seetoo-${image}.png`} alt={title} loading="lazy" /></a><div className="seetoo-computer-chin" aria-hidden="true" /></div><div className="seetoo-computer-stand" aria-hidden="true" /></div><figcaption>{title}</figcaption></figure>)}
        </div>
        <section id="seetoo-result"><p className="x5-eyebrow">05 / {t('Результат', 'Outcome')}</p><h2>{t('От идеи до выхода в сторы — за 8 месяцев', 'From idea to app stores in eight months')}</h2><p>{t('За восемь месяцев вместе с командой вывели приложение в сторы. С нуля спроектировал две платформы: мобильное приложение для гостей и веб-панель для ресторанов. Связал бронирование, визит, заказ еды и онлайн-оплату в один сценарий, а управление заведением — с действиями гостя.', 'Together with the team, brought the app to stores in eight months. Designed two platforms from scratch: a guest mobile app and a restaurant web panel. Connected booking, the visit, food ordering and online payment into one journey, linking restaurant management with guest actions.')}</p><ul className="x5-results"><li>{t('В приложении связаны поиск, карта, бронирование, меню, корзина и оплата.', 'The app connects discovery, map, booking, menu, cart and payment.')}</li><li>{t('В веб-панели проработаны управление заведениями, редактирование меню и работа с заказами.', 'The web panel covers venue management, menu editing and orders.')}</li><li>{t('Общий визуальный стиль и дизайн-система объединяют Web и Mobile.', 'A shared visual style and design system connect web and mobile.')}</li></ul><a className="button x5-figma" href={figma(project.node)} target="_blank" rel="noreferrer">{t('Смотреть макеты в Figma', 'View designs in Figma')}<Icon name="external" /></a></section>
        <section id="seetoo-takeaway"><p className="x5-eyebrow">06 / {t('Вывод', 'Takeaway')}</p><h2>{t('Хороший сервис учитывает обе стороны', 'A good service considers both sides')}</h2><p>{t('Удобство гостя зависит от того, насколько понятно устроена работа ресторана. Поэтому клиентское приложение и панель управления проектировал вместе: через общие сущности, связанные состояния и единый язык интерфейсов.', 'The guest experience depends on clear restaurant operations. I therefore designed the guest app and management panel together, using shared concepts, connected states and a consistent interface language.')}</p></section>
      </div>
    </div>
    <aside className="x5-contact"><div><p>{t('Есть похожая задача?', 'Working on something similar?')}</p><h2>{t('Обсудим ваш продукт', 'Let’s discuss your product')}</h2></div><a className="button" href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">{t('Написать мне', 'Message me')}<Icon name="external" /></a></aside>
    <a className="x5-next" href="#/projects/magnit-restaurants"><span>{t('Следующий проект', 'Next project')}</span><strong>{t('Магнит · Доставка готовых блюд', 'Magnit · Prepared meal delivery')}</strong><Icon name="external" size={28} /></a>
  </article>
}

function SeeTooJourney({ language }: { language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const [active, setActive] = useState(0)
  const steps = [
    { title: t('Ресторан', 'Restaurant'), action: t('Выбрать заведение', 'Choose a venue'), guest: t('Гость находит ресторан в списке или на карте, изучает меню и выбирает, куда пойти.', 'The guest finds a restaurant in a list or on a map, explores the menu and chooses where to go.'), business: t('Администратор управляет заведениями, их описаниями и меню в веб-панели.', 'The administrator manages venues, descriptions and menus in the web panel.'), status: t('Выбор в приложении', 'Choose in the app') },
    { title: t('Бронь', 'Booking'), action: t('Забронировать без звонка', 'Book without calling'), guest: t('Гость выбирает дату, время и количество гостей и отправляет бронь прямо в приложении — без звонка в ресторан.', 'The guest selects a date, time and party size and submits a booking in the app, without calling the restaurant.'), business: t('Администратор получает запрос и одобряет бронирование. Гость видит подтверждение в приложении.', 'The administrator receives and approves the booking request. The guest sees confirmation in the app.'), status: t('Без звонков', 'No calls') },
    { title: t('Визит', 'Visit'), action: t('Прийти в ресторан', 'Visit the restaurant'), guest: t('В день посещения гость открывает действующую бронь. Ресторан, время и дальнейшие действия собраны в одном месте.', 'On the day of the visit, the guest opens the active booking, with venue, time and next actions in one place.'), business: t('Команда ресторана видит подтверждённое бронирование и готовится к визиту гостя.', 'The restaurant team sees the confirmed booking and prepares for the guest’s visit.'), status: t('Бронь под рукой', 'Booking at hand') },
    { title: t('Заказ', 'Order'), action: t('Заказать через приложение', 'Order in the app'), guest: t('Гость выбирает блюда в меню, добавляет их в корзину и отправляет заказ через приложение — не нужно звать официанта.', 'The guest selects meals, adds them to the cart and submits the order in the app, without calling a waiter.'), business: t('Ресторан получает заказ в панели. Администратор просматривает состав и работает с заказом на своей стороне.', 'The restaurant receives the order in the panel. The administrator reviews its contents and handles it on the restaurant side.'), status: t('Без ожидания официанта', 'No waiting for a waiter') },
    { title: t('Оплата', 'Payment'), action: t('Оплатить счёт онлайн', 'Pay the bill online'), guest: t('Гость открывает счёт и оплачивает его онлайн в приложении — без просьбы принести счёт или терминал.', 'The guest opens the bill and pays online in the app, without asking for the bill or a payment terminal.'), business: t('Заказ и его оплата связаны с визитом гостя. Ресторан работает с заказом в той же веб-панели.', 'The order and its payment are connected to the guest’s visit. The restaurant handles the order in the same web panel.'), status: t('Онлайн, без официанта', 'Online, without a waiter') },
  ]
  const step = steps[active]
  return <figure className="x5-diagram seetoo-journey">
    <header><div><p className="x5-eyebrow">{t('Путь гостя', 'Guest journey')}</p><h3>{t('Весь визит — через приложение', 'The whole visit, through the app')}</h3></div><span className="seetoo-journey-counter">{active + 1} / {steps.length}</span></header>
    <nav className="seetoo-journey-steps" aria-label={t('Этапы посещения ресторана', 'Restaurant visit stages')}>
      {steps.map((item, index) => <button key={index} type="button" aria-pressed={active === index} aria-controls="seetoo-journey-detail" onClick={() => setActive(index)}><span>0{index + 1}</span>{item.title}</button>)}
    </nav>
    <div id="seetoo-journey-detail" className="seetoo-journey-detail" aria-live="polite" aria-atomic="true"><span className="seetoo-journey-status">{step.status}</span><h4>{step.action}</h4><div className="seetoo-journey-sides"><div><strong>{t('Гость · Приложение', 'Guest · App')}</strong><p>{step.guest}</p></div><div><strong>{t('Ресторан · B2B-панель', 'Restaurant · B2B panel')}</strong><p>{step.business}</p></div></div></div>
    <div className="seetoo-journey-controls"><button type="button" disabled={active === 0} onClick={() => setActive(active - 1)}><Icon name="back" size={16} />{t('Назад', 'Back')}</button><button type="button" disabled={active === steps.length - 1} onClick={() => setActive(active + 1)}>{t('Следующий шаг', 'Next step')}<span aria-hidden="true">→</span></button></div>
    <figcaption>{t('Выберите этап: сверху — действие гостя, рядом — работа ресторана. Бронь, заказ и оплата оформляются в приложении.', 'Choose a stage to see the guest action and the restaurant’s work. Booking, ordering and payment happen in the app.')}</figcaption>
  </figure>
}
