import { SceneBlock } from './CaseVisual'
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
  const [part,setPart] = useState(3)
  const [selected,select] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const labels = [t('Обзор','Overview'),t('Задача','Challenge'),t('Путь гостя','Guest journey'),t('Две платформы','Platforms'),t('Детали','Details'),t('Макеты','Gallery'),t('Итог','Outcome')]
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
  const groupNotes = [
    t('Когда планов ещё нет, на главной можно выбрать событие. Если важнее район, удобнее открыть карту. Кнопку бронирования я оставил под рукой и на фотографиях, и в отзывах.', 'Start with events for inspiration, or the map if location matters most. I kept booking within reach in both the photo and review tabs.'),
    t('Сумму депозита я показал ещё до выбора времени. После отправки заявки можно проверить статус и условия отмены.', 'I showed the deposit before the time picker. After booking, guests can check the status and cancellation terms.'),
    t('В карточке блюда можно выбрать соус и оставить пожелания. В корзине — заменить то, что закончилось. Перед оплатой я показал чаевые и в процентах, и в рублях.', 'Guests can choose a sauce, add requests and replace unavailable dishes in the cart. I showed tips both as percentages and in rubles.'),
    t('В редакторе меню ресторан управляет блюдами. Во время смены администратор переключается на список заказов, где видит сразу несколько столиков.', 'Staff manage dishes in the menu editor. During service they can switch to the orders list to follow several tables at once.'),
  ]
  const steps = [
    {id:'pending', title:t('Можно уже ехать?', 'Is the table ours?'),
      copy:t('Заявка на двоих отправлена, но ресторан ещё не ответил. Чтобы гость не принял отправку за подтверждение, я добавил статус «В обработке». Под суммой депозита объяснил, когда его могут удержать.', 'A guest requests a table for two and adds a seating preference. Did they get the table? I separated the request from the confirmation. The card says “Pending” and shows cancellation terms beside the deposit.'),
      next:t('Ресторан подтвердил бронь','The restaurant confirms')},
    {id:'confirmed', title:t('Столик за нами', 'The table is booked'),
      copy:t('Статус сменился на «Подтверждено». Я оставил адрес, время и пожелания на своих местах. Перед выходом достаточно открыть бронь и проверить, куда ехать и к какому часу.', 'The status changes to “Confirmed”. I kept the address, time and requests in place so guests can check where to go and when before they leave.'),
      next:t('Мы за столиком','Take a seat')},
    {id:'arrival', title:t('Теперь мы за столиком № 18', 'Now we’re at table 18'),
      copy:t('За столиком адрес уже не нужен. На его месте я показал номер стола и имя официанта. Остальные данные свернул. Ниже пока пусто, поэтому прямо там предложил сделать первый заказ.', 'At the table the address has served its purpose. I replaced it with the table number and waiter’s name, tucked away the booking details and put the first order action in the empty order area.'),
      next:t('Посмотреть счёт','See the bill')},
    {id:'order', title:t('А депозит учли?', 'What about the deposit?'),
      copy:t('При бронировании гость уже внёс деньги. Чтобы перед оплатой он мог сверить счёт, я показал депозит отдельной строкой рядом с итогом. Ниже оставил выбор между СБП и оплатой официанту.', 'Guests have already paid a deposit. I gave it a separate line in the breakdown so they can check the bill before choosing between an in-app payment via SBP and paying the waiter.'),
      next:t('Показать результат оплаты','See payment result')},
    {id:'paid', title:t('Можно уходить', 'Free to go'),
      copy:t('После оплаты я вынес подтверждение наверх. Гостю сразу видно, что счёт закрыт. А если захочется сверить заказ, список блюд остался в этой же карточке.', 'I moved payment confirmation to the top. Guests know immediately that the bill is settled and can still review the dishes in the same card.'),
      next:t('Пройти вечер заново','Start again')},
  ] satisfies {id:Shot,title:string,copy:string,next:string}[]
  const active = steps[stage].id
  const current = gallery[selected]
  const screen = (id:Shot) => {
    const image = <img key={id} className={'st-img-'+id} src={art(id)} alt={names[id]} loading="lazy"/>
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
  const preview = (id:Shot, label=names[id]) => (
    <div key={id}>
      <button onClick={()=>open(id)} aria-label={t('Увеличить','Enlarge')+' · '+label}>
        <div className={isWeb(id)?'st-web-thumb st-laptop':'st-mobile-thumb st-phone'}>{screen(id)}</div>
        <strong>{label}</strong>
      </button>
    </div>
  )
  const move = (delta:number) => {
    select((selected+delta+gallery.length)%gallery.length)
    dialog.current?.scrollTo(0,0)
  }
  return <article className="xp st">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>SeeToo<span>.</span> {t('Как бронь становится счётом','From reservation to bill')}</h1>
      <p>{t('По дороге в ресторан я открываю бронь, чтобы сверить адрес. За столиком открываю её снова. Что я хочу увидеть теперь? В SeeToo я спроектировал приложение для гостей и панель ресторана. Их связь проще всего показать на одной брони.', 'On my way to dinner I open my reservation to check the address. At the table I open it again. What do I want to see now? I designed the guest app and restaurant dashboard for SeeToo. One reservation shows how they work together.')}</p>
      <div className="x5-tags">{['Product Designer','B2C','B2B','Mobile','Web'].map(tag=><span key={tag}>{tag}</span>)}</div>
      {sources}
    </header>
    <Chapters labels={labels} name="SeeToo"/>
    <div className="st-hero">
      <div className="st-laptop">{screen('admin-menu')}</div>
      <div className="st-phone">{screen('home')}</div><div className="st-phone">{screen('venue')}</div>
    </div>
    <div className="xp-stats">{[
      [t('С нуля','From scratch'),t('сценарии, стиль и интерфейсы','flows, style and interfaces')],
      [t('8 месяцев','8 months'),t('от прототипа до публикации приложения','from prototype to app store launch')],
      ['2',t('платформы для гостей и ресторанов','platforms for guests and restaurants')],
      ['1',t('дизайн-система для приложения и веб-панели','design system for mobile and web')],
    ].map(([n,s])=><div key={n}><strong>{n}</strong>{s}</div>)}</div>
    <section data-chapter>
      <small>01 / {labels[1]}</small><h2>{t('Что происходит, когда гость нажимает «Забронировать»?','What happens after you tap Book?')}</h2>
      <SceneBlock id="seetoo" language={language}>
      <div className="st-columns">
        <div><h3>{t('Гость ждёт ответа','The guest needs an answer')}</h3><p>{t('Представьте, что вы выбрали ресторан на двоих. Внесли депозит и попросили столик подальше от окна. Как понять, что вас ждут, без звонка в ресторан?', 'Imagine booking dinner for two. You’ve paid a deposit and asked for a table away from the window. How do you know the restaurant is expecting you without calling?')}</p></div>
        <div><h3>{t('Ресторан видит весь зал','Staff see the whole room')}</h3><p>{t('Для администратора это одна заявка среди многих. Ему нужно увидеть пожелание, а когда гости придут, связать их заказ с конкретным столиком. Поэтому я проектировал оба интерфейса вместе.', 'For the host, this is one request among many. They need to see the seating preference and later match the order to a table. That’s why I designed the two interfaces together.')}</p></div>
      </div>
      </SceneBlock>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small><h2>{t('Что меняется за один вечер','How the card changes over dinner')}</h2>
      <p>{t('До визита я вынес ближайшую бронь на главную. Теперь к ней можно вернуться, даже если вы закрыли приложение и забыли название ресторана.', 'I put the upcoming reservation on the home screen. Even if you close the app and forget the restaurant name, you can get back to the booking.')}</p>
      <div className="st-gallery st-intro">
        {preview('home',t('Выбор места','Discover'))}
        {preview('venue',t('Страница ресторана','Restaurant page'))}
        {preview('booking',t('Бронь столика','Reservation'))}
      </div>
      <div className="st-journey">
        <div className="st-story">
          <small>{t('Демо по макетам SeeToo','SeeToo design walkthrough')} · {stage+1} / {steps.length}</small>
          <div aria-live="polite" aria-atomic="true"><h3>{steps[stage].title}</h3><p>{steps[stage].copy}</p></div>
          <div className="st-controls">
            <button disabled={!stage} onClick={()=>go(stage-1)} aria-label={t('На шаг назад','Previous step')}><Icon name="back"/></button>
            <button onClick={()=>go((stage+1)%steps.length)}>{steps[stage].next}<Icon name="forward" size={18}/></button>
          </div>
        </div>
        <div className="st-stage">
          <button className="st-phone" onClick={()=>open(active)} aria-label={t('Увеличить','Enlarge')+' · '+names[active]}>{screen(active)}</button>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small><h2>{t('Как администратор следит за заказами','How staff see orders across the room')}</h2>
      <p>{t('Гость следит за своим ужином. Администратору важно быстро найти столики, за которыми ещё не расплатились. Я собрал заказы в таблицу и выделил статусы цветом. Переключитесь с «Оплаты» на «Завершение» и сравните выделенные строки. На макетах показаны разные заказы.','Guests follow their own dinner. Staff need to find all outstanding payments. I grouped orders in a table with color-coded statuses. Choose Payment, then Complete and compare the highlighted rows. The designs show different sample orders.')}</p>
      <div className="st-sync">
        <Choices items={events.map(e=>e.name)} value={event} change={send}/>
        <div className="st-devices" key={event}>
          <div><strong>{t('Гость','Guest')} · Mobile</strong><button className="st-phone" onClick={()=>open(pair.guest)}>{screen(pair.guest)}</button></div>
          <div><strong>{t('Ресторан','Restaurant')} · Web</strong><button className="st-laptop" onClick={()=>open(pair.admin)}>{screen(pair.admin)}
            {pair.row>0 && <span className="st-highlight" style={{top:pair.row+'%'}}/>}
          </button></div>
        </div>
        <div className="st-caption" aria-live="polite">{pair.text}</div>
      </div>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small><h2>{t('Что, если блюдо закончилось?','What if a dish sells out?')}</h2>
      <p>{t('Пока гости выбирали ужин, на кухне мог закончиться один из ингредиентов. Мне было важно сохранить то, что уже выбрали. Так в корзине появился отдельный блок для замены. Здесь можно рассмотреть его и другие детали сценария.','The kitchen might run out of an ingredient while guests are ordering. I wanted to keep the rest of the order intact, so I added a substitution area to the cart. Explore it and other details below.')}</p>
      <div className="st-kit">
        <Choices items={parts.map(item=>item.label)} value={part} change={setPart}/>
        <div className="st-inspect" key={part}>
          <div className="st-crop" style={{aspectRatio:w+'/'+h}}>
            <img src={art(file)} alt={parts[part].label} style={{width:source/w*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'}}/>
          </div>
          <div aria-live="polite"><strong>{isWeb(file)?'Web':'Mobile'} · {parts[part].label}</strong>
            <div>{body}</div><div className="st-links"><button className="st-action" onClick={()=>open(file)}>{t('Открыть экран','View screen')}</button></div>
          </div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>05 / {labels[5]}</small><h2>{t('Интерфейсы крупным планом','Interface details')}</h2>
      <p>{t('Здесь собрал 14 экранов приложения и два экрана веб-панели. Откройте любой макет, чтобы увидеть его целиком.','Explore 14 mobile screens and two dashboard views. Open any design to see it in full.')}</p>
      <Choices items={groups.map(g=>g.label)} value={group} change={setGroup}/>
      <p aria-live="polite">{groupNotes[group]}</p>
      <div className="st-gallery">{groups[group].ids.map(id=>preview(id))}</div>
      <dialog ref={dialog} aria-label={names[current]} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
        onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
        <div><div className="st-tools"><button aria-label={t('Предыдущий','Previous')} onClick={()=>move(-1)}><Icon name="back" size={20}/></button>{selected+1} / {gallery.length}<button aria-label={t('Следующий','Next')} onClick={()=>move(1)}><Icon name="forward" size={20}/></button><button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close" size={20}/></button></div>
        <h3 aria-live="polite">{names[current]}</h3>
        <div className={isWeb(current)?'st-full-web':'st-full-phone'}>{screen(current)}</div>
        {sourceLink(current,t('Смотреть в Figma','View in Figma'))}</div>
      </dialog>
    </section>
    <section data-chapter className="xp-outcome"><small>06 / {labels[6]}</small><h2>{t('От идеи до публикации за 8 месяцев','From idea to app stores in 8 months')}</h2>
    <p>{t('За восемь месяцев мы с командой прошли путь от первых прототипов до публикации приложения в магазинах. Я спроектировал путь гостя, рабочую панель ресторана и общую дизайн-систему для обеих платформ.','Our team shipped the app. I designed the guest journey, restaurant dashboard and shared design system.')}</p>
    <h3>{t('Что я вынес из проекта','What I learned')}</h3><p>{t('На прототипе я проверял, понятно ли гостю, что делать дальше. Лучше всего это видно в момент посадки. Человек всё ещё открывает ту же бронь, но теперь ему нужно заказать ужин. Именно поэтому я свернул детали визита и освободил место для заказа.','I used the prototype to check whether the next action was clear. Taking a seat was the turning point. Guests open the same booking but now they want to order dinner. That’s why I collapsed the visit details to make room for the order.')}</p></section>
    <a className="xp-next" href="#/projects/magnit-restaurants"><img src={next} alt="" loading="lazy"/><div>
      <h2>{t('Магнит · Доставка готовых блюд','Magnit · Meal delivery')}</h2>
      <span className="st-next-link">{t('Смотреть следующий кейс','View next case')} <Icon name="forward" size={20}/></span>
    </div></a>
  </article>
}
