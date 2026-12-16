import { useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters, Choices } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/magnit-restaurants.webp'
import './case-layout.css'
import './seetoo-case.css'

const isWeb = (id:string) => id.startsWith('admin-')
const art = (id:string) => import.meta.env.BASE_URL + (isWeb(id) ? `art/seetoo-${id}.png` : `art/seetoo/${id}.webp`)

export function SeeTooCase({language}:{language:Language}) {
  const t = (ru:string,en:string) => language==='ru' ? ru : en
  const [stage,go] = useState(0)
  const [event,send] = useState(0)
  const [part,setPart] = useState(0)
  const [selected,select] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const labels = [t('Обзор','Overview'),t('Задача','Challenge'),t('Путь гостя','Guest journey'),t('Две платформы','Platforms'),t('Компоненты','Components'),t('Макеты','Gallery'),t('Итог','Outcome')]
  const [variant,setVariant] = useState(0)
  const [group,setGroup] = useState(0)
  const names = {
    home:t('Главная','Home'), map:t('Карта','Map'), venue:t('События','Events'),
    reviews:t('Отзывы','Reviews'), photos:t('Галерея','Photos'),
    booking:t('Оформление','Booking form'), pending:t('В обработке','Pending'),
    confirmed:t('Подтверждено','Confirmed'), arrival:t('За столиком','At the table'),
    dish:t('Блюдо','Dish'), cart:t('Корзина','Cart'), order:t('Счёт','Bill'),
    payment:t('Чаевые','Tips'), paid:t('Оплачено','Paid'),
    'admin-menu':t('Меню ресторана','Menu editor'), 'admin-orders':t('Заказы','Orders'),
  }
  type Shot = keyof typeof names
  const frames: Partial<Record<Shot,string>> = {
    booking:'6710:7371', order:'6710:7332', 'admin-menu':'6710:127084',
  }
  const sourceLink = (id:Shot, label=t('В Figma','View in Figma')) => {
    const node = frames[id] ?? (isWeb(id) ? '6710:74109' : '6708:1438')
    return <a className="st-source" href={figma(node)} target="_blank" rel="noopener noreferrer"
      aria-label={label+' · '+names[id]}>{label}<Icon name="external" size={15}/></a>
  }
  const sources = <div className="st-sources">
    {sourceLink('home',t('Приложение в Figma','App in Figma'))}
    {sourceLink('admin-orders',t('Веб-панель в Figma','Dashboard in Figma'))}
  </div>
  const gallery = Object.keys(names) as Shot[]
  const groups = [
    {label:t('Выбор места','Discovery'), ids:['home','map','venue','reviews','photos']},
    {label:t('Бронирование','Booking'), ids:['booking','pending','confirmed','arrival']},
    {label:t('Заказ и оплата','Ordering and payment'), ids:['dish','cart','order','payment','paid']},
    {label:t('Веб-панель','Dashboard'), ids:['admin-menu','admin-orders']},
  ] satisfies {label:string,ids:Shot[]}[]
  const steps = [
    {title:t('Найти место','Find a place'), ids:['home','map'],
      copy:t('На главной я собрал идеи для вечера и ближайшую бронь. Если район уже выбран, на карте можно отфильтровать места по кухне и типу заведения.','I put evening ideas and the next reservation on the home screen. Guests can also filter the map by cuisine and venue type.')},
    {title:t('Изучить ресторан','Explore the venue'), ids:['venue','reviews','photos'],
      copy:t('В карточке «Парка» можно посмотреть афишу, прочитать отзывы и оценить интерьер. Из любой вкладки гость может открыть меню или забронировать столик.','The venue page brings events, reviews and interior photos together. The menu and booking actions are available from every tab.')},
    {title:t('Забронировать столик','Book a table'), ids:['booking','pending','confirmed'],
      copy:t('Я вынес сумму депозита в начало формы. Гость выбирает время и число гостей, оставляет пожелания и видит, когда ресторан подтвердил заявку. Звонить не нужно.','I placed the deposit at the top of the form. Guests choose a time and party size, add requests and see when the venue confirms. No call is needed.')},
    {title:t('Заказать за столиком','Order at the table'), ids:['arrival','dish','cart'],
      copy:t('После посадки в брони появляются номер столика и имя официанта. Гость сам выбирает блюда и добавки. Если чего-то уже нет, корзина предлагает замену.','Once seated, guests see their table and waiter. They can choose dishes and extras, then replace unavailable items in the cart.')},
    {title:t('Оплатить и оставить отзыв','Pay and leave a review'), ids:['order','payment','paid'],
      copy:t('В счёте виден внесённый депозит. Гость может оставить чаевые и отзыв, оплатить через СБП и сразу увидеть подтверждение, не дожидаясь официанта.','The bill shows the deposit. Guests can tip, leave a review and pay via SBP. Confirmation appears without having to wait for a waiter.')},
  ] satisfies {title:string,ids:Shot[],copy:string}[]
  const active = steps[stage].ids[variant]
  const current = gallery[selected]
  const screen = (id:Shot) => {
    const image = <img className={'st-img-'+id} src={art(id)} alt={names[id]} loading="lazy"/>
    if(id==='payment') return <div className="st-payment"><img src={art('order')} alt=""/>{image}</div>
    if(id==='cart'||id==='dish') return <div className="st-sheet">{image}</div>
    return image
  }
  const events = [
    {name:t('Меню','Menu'), guest:'dish', admin:'admin-menu', row:0, text:t('Ресторан управляет меню и доступностью блюд. Гость видит состав, цену и варианты добавок.','Staff manage the menu and availability. Guests see ingredients, prices and extras.')},
    {name:t('Заказ','Order'), guest:'order', admin:'admin-orders', row:38, text:t('Гость видит статус каждого блюда. Администратор следит за заказами всех столиков в одной таблице.','Guests see the status of each dish. Staff track orders across tables in one list.')},
    {name:t('Оплата','Payment'), guest:'payment', admin:'admin-orders', row:44, text:t('Гость выбирает чаевые и способ оплаты. В панели ресторана заказ пока ожидает оплаты.','Guests choose a tip and payment method. The dashboard still shows the order as awaiting payment.')},
    {name:t('Завершение','Complete'), guest:'paid', admin:'admin-orders', row:50, text:t('Гость видит подтверждение оплаты и свой отзыв. В таблице ресторана заказ отмечен как завершённый.','Guests see the payment confirmation and review. The dashboard marks the order as complete.')},
  ] satisfies {name:string,guest:Shot,admin:Shot,row:number,text:string}[]
  const pair = events[event]
  // Coordinates in source screenshots, before scaling.
  const parts = [
    {label:t('Фильтры','Filters'),file:'map',bounds:[880,24,1636,832,228],body:t('Поиск и фильтры я поместил в нижнюю панель. Над ней остаётся видна карта с ближайшими заведениями.','I placed search and filters at the bottom to keep nearby venues visible on the map.')},
    {label:t('Дата и время','Date and time'),file:'booking',bounds:[880,0,736,880,454],body:t('Расписание и доступные слоты собраны вместе. Сегодняшняя дата недоступна, а выбранные день и время выделены контуром.','Opening hours and available slots sit together. Today is disabled and the selected date and time have an outline.')},
    {label:t('Депозит','Deposit'),file:'pending',bounds:[820,0,838,820,228],body:t('Рядом с суммой я объяснил, в каких случаях ресторан удержит депозит. Гостю не нужно искать условия отмены.','I placed cancellation terms beside the deposit so guests can see when the venue will keep it.')},
    {label:t('Замена блюда','Substitution'),file:'cart',bounds:[880,26,1950,828,333],body:t('Недоступные позиции я вынес в отдельный список. Гость может заменить блюдо и сохранить остальной заказ.','I grouped unavailable items separately so guests can replace a dish without losing the rest of the order.')},
    {label:t('Чаевые','Tips'),file:'payment',bounds:[820,22,736,776,268],body:t('Под каждым процентом видна сумма в рублях. Можно указать свою сумму или пропустить чаевые.','Each percentage shows its value in rubles. Guests can enter another amount or skip the tip.')},
    {label:t('Статусы','Statuses'),file:'admin-orders',bounds:[1440,292,204,308,355],body:t('В таблице цвет помогает быстро найти заказ, а текст уточняет, что с ним происходит.','Color helps staff scan the list. Each label spells out the order status.')},
  ] satisfies {label:string,file:Shot,bounds:number[],body:string}[]
  const {file,bounds:[source,x,y,w,h],body} = parts[part]
  const open = (id:Shot) => {
    select(gallery.indexOf(id))
    dialog.current?.showModal()
    dialog.current?.scrollTo(0,0)
  }
  const move = (delta:number) => {
    select((selected+delta+gallery.length)%gallery.length)
    dialog.current?.scrollTo(0,0)
  }
  return <article className="xp st">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>SeeToo<span>.</span> {t('От выбора ресторана до оплаты счёта','From finding a restaurant to paying the bill')}</h1>
      <p>{t('Я с нуля спроектировал приложение для гостей и веб-панель для ресторанов. В SeeToo можно найти место на карте, забронировать столик без звонка, заказать блюда и оплатить счёт онлайн.','I designed the guest app and restaurant dashboard from scratch. Guests can find a venue on the map, book without calling, order at the table and pay online.')}</p>
      <div className="x5-tags">{['Product Designer','B2C','B2B','Mobile','Web'].map(tag=><span key={tag}>{tag}</span>)}</div>
      {sources}
    </header>
    <Chapters labels={labels} name="SeeToo"/>
    <div className="st-hero">
      <div className="st-laptop">{screen('admin-menu')}</div>
      <div className="st-phone">{screen('home')}</div><div className="st-phone">{screen('venue')}</div>
    </div>
    <div className="xp-stats">{[['2',t('платформы для гостей и ресторанов','platforms for guests and restaurants')],[t('8 месяцев','8 months'),t('от старта до выхода в сторы','from kickoff to app stores')],['1',t('дизайн-система для Mobile и Web','design system for mobile and web')],[t('С нуля','From scratch'),t('сценарии, стиль и интерфейсы','flows, style and interfaces')]].map(([n,s])=><div key={n}><strong>{n}</strong>{s}</div>)}</div>
    <section data-chapter>
      <small>01 / {labels[1]}</small><h2>{t('Один визит с двух сторон','One visit, two perspectives')}</h2>
      <div className="st-columns">
        <div><h3>{t('Для гостя','For guests')}</h3><p>{t('Чтобы узнать, есть ли столик, нужно позвонить. В зале приходится ждать, пока примут заказ и принесут счёт. Я собрал эти действия в приложении и связал их с одной бронью.','Checking availability took a call. At the table, guests had to wait to order and settle the bill. I tied all three actions to one booking in the app.')}</p>{sourceLink('home',t('Приложение в Figma','App in Figma'))}</div>
        <div><h3>{t('Для ресторана','For restaurants')}</h3><p>{t('Администратору важно вовремя увидеть заявку и понять, к какому столу относится заказ. В веб-панели я связал бронирования и заказы с заведением, где команда обновляет меню.','Staff need to spot new requests and match orders to tables. In the dashboard I connected reservations and orders to the venue where staff maintain the menu.')}</p>{sourceLink('admin-orders',t('Веб-панель в Figma','Dashboard in Figma'))}</div>
      </div>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small><h2>{t('Как гость проводит вечер','A night out with SeeToo')}</h2>
      <div className="st-journey">
        <div className="st-steps">{steps.map(({title,copy},i)=><button key={title} aria-pressed={i===stage} onClick={()=>{go(i);setVariant(0)}}><span>0{i+1}</span><strong>{title}</strong>{stage===i&&<span>{copy}</span>}</button>)}</div>
        <div className="st-stage">
          <Choices items={steps[stage].ids.map(id=>names[id])} value={variant} change={setVariant}/>
          <button className="st-phone" key={active} onClick={()=>open(active)} aria-label={t('Увеличить','Enlarge')+' · '+names[active]}>{screen(active)}</button>
          <div className="st-links"><button className="st-enlarge" onClick={()=>open(active)} aria-live="polite">{stage+1} / {steps.length} · {t('Увеличить','Enlarge')}</button>{sourceLink(active)}</div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small><h2>{t('Как связаны приложение и панель ресторана','How the app and dashboard work together')}</h2>
      <p>{t('Сравните, что доступно гостю и администратору на каждом этапе. В макетах показаны разные примеры заказов.','Compare the tools available to guests and staff at each stage. The designs show different sample orders.')}</p>
      <div className="st-sync">
        <Choices items={events.map(e=>e.name)} value={event} change={send}/>
        <div className="st-devices" key={event}>
          <div><strong>{t('Гость','Guest')} · Mobile</strong><button className="st-phone" onClick={()=>open(pair.guest)}>{screen(pair.guest)}</button>{sourceLink(pair.guest)}</div>
          <div><strong>{t('Ресторан','Restaurant')} · Web</strong><button className="st-laptop" onClick={()=>open(pair.admin)}>{screen(pair.admin)}
            {pair.row>0 && <span className="st-highlight" style={{top:pair.row+'%'}}/>}
          </button>{sourceLink(pair.admin)}</div>
        </div>
        <div className="st-caption" aria-live="polite">{pair.text}</div>
      </div>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small><h2>{t('Компоненты в интерфейсе','Components in context')}</h2>
      <p>{t('Выберите элемент, чтобы рассмотреть его крупно и открыть исходный экран из Figma.','Choose a component to inspect it and open the source screen from Figma.')}</p>
      <div className="st-kit">
        <Choices items={parts.map(item=>item.label)} value={part} change={setPart}/>
        <div className="st-inspect" key={part}>
          <div className="st-crop" style={{aspectRatio:w+'/'+h}}>
            <img src={art(file)} alt={parts[part].label} style={{width:source/w*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'}}/>
          </div>
          <div aria-live="polite"><strong>{isWeb(file)?'Web':'Mobile'} · {parts[part].label}</strong>
            <div>{body}</div><div className="st-links"><button className="st-action" onClick={()=>open(file)}>{t('Открыть экран','View screen')}</button>{sourceLink(file)}</div>
          </div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>05 / {labels[5]}</small><h2>{t('Интерфейсы крупным планом','Interface details')}</h2>
      <p>{t('Откройте макет из Figma, чтобы рассмотреть его целиком.','Open any Figma design to see the full screen.')}</p>
      <Choices items={groups.map(g=>g.label)} value={group} change={setGroup}/>
      <div className="st-gallery">{groups[group].ids.map(id=><div key={id}><button onClick={()=>open(id)} aria-label={t('Увеличить','Enlarge')+' · '+names[id]}>
        <div className={isWeb(id)?'st-web-thumb':'st-mobile-thumb'}>{screen(id)}</div><strong>{names[id]}</strong></button><div className="st-links"><button onClick={()=>open(id)}>{t('Увеличить','Enlarge')}</button>{sourceLink(id)}</div></div>)}</div>
      <dialog ref={dialog} aria-label={names[current]} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
        onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
        <div><div className="st-tools"><button aria-label={t('Предыдущий','Previous')} onClick={()=>move(-1)}><Icon name="back" size={20}/></button>{selected+1} / {gallery.length}<button aria-label={t('Следующий','Next')} onClick={()=>move(1)}><Icon name="forward" size={20}/></button><button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close" size={20}/></button></div>
        <h3 aria-live="polite">{names[current]}</h3>
        <div className={isWeb(current)?'st-full-web':'st-full-phone'}>{screen(current)}</div>
        {sourceLink(current,t('Смотреть в Figma','View in Figma'))}</div>
      </dialog>
    </section>
    <section data-chapter className="xp-outcome"><small>06 / {labels[6]}</small><h2>{t('От идеи до выхода в сторы за 8 месяцев','From idea to app stores in 8 months')}</h2>
    <p>{t('Вместе с командой выпустил приложение. Я отвечал за сценарии гостя, панель ресторана и общую дизайн-систему.','Our team shipped the app. I designed the guest journey, restaurant dashboard and shared design system.')}</p>
    <h3>{t('Что я вынес из проекта','What I learned')}</h3><p>{t('Когда гость нажимает «Забронировать», для ресторана работа только начинается. Поэтому я проектировал оба экрана вместе и для каждого действия проверял, кто увидит его результат и что сможет сделать дальше.','When the guest taps Book, the restaurant’s work begins. I designed both screens together, checking who sees the outcome of each action and what they can do next.')}</p>{sources}</section>
    <a className="xp-next" href="#/projects/magnit-restaurants"><img src={next} alt="" loading="lazy"/><div><span>{t('Следующий проект','Next project')}</span><h2>{t('Магнит','Magnit')} <Icon name="external" size={40}/></h2>{t('Доставка готовых блюд','Meal delivery')}</div></a>
  </article>
}
