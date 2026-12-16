import { useRef, useState } from 'react'
import { contacts, figma, type Language, type Project } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/magnit-parcels.webp'
import './case-layout.css'
import './magnit-food.css'

const src = (file: string) => import.meta.env.BASE_URL + 'art/magnit-food-' + file + '.png'

export function MagnitFoodCase({ project, language }: { project: Project; language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const [step, setStep] = useState(0)
  const [area, setArea] = useState(0)
  const [selected, select] = useState(0)
  const [quantity, setQuantity] = useState(2)
  const [sauce, setSauce] = useState(true)
  const viewer = useRef<HTMLDialogElement>(null)
  const labels = [t('Обзор','Overview'), t('Задача','Challenge'), t('Покупатель','Customer'), t('Ресторан','Restaurant'), t('Связь интерфейсов','Order flow'), t('Макеты','Designs'), t('Итог','Outcome')]
  const screens = [
    {file:'restaurants', node:'4884:58742', title:t('Рестораны','Restaurants'), heading:t('Где заказать обед?','Where to order lunch?'),
      body:t('Я встроил рестораны в раздел доставки «Магнита». Адрес остаётся над списком, а время доставки видно прямо на фотографии каждого ресторана.','I added restaurants to Magnit’s delivery section. The address stays above the list and each photo shows a delivery estimate.')},
    {file:'menu', node:'4884:59131', title:t('Меню','Menu'), heading:t('Во сколько обойдётся доставка?','How much is delivery?'),
      body:t('Под обложкой я собрал три условия заказа. До выбора блюд покупатель видит стоимость доставки, минимальную сумму и время ожидания. Ниже можно сразу перейти к нужной категории.','Below the cover I grouped the delivery fee, minimum order and wait time. Customers can check all three before jumping to a menu category.')},
    {file:'cart', node:'4884:58432', title:t('Корзина','Cart'), heading:t('Что делать, если блюдо закончилось?','What if a dish sells out?'),
      body:t('Недоступные позиции я вынес в отдельный список. Под каждой указал, чего именно нет — самого блюда или части опций. Остальной заказ можно проверить и изменить.','I separated unavailable items and indicated whether the dish itself or some of its options had sold out. Customers can still review and edit the rest of the order.')},
    {file:'admin', node:'4884:98424', title:t('Заказы ресторана','Restaurant orders')},
  ]
  const zones = [
    [t('Обзор','Overview'),t('Новые и активные заказы разделены по вкладкам. Список остаётся слева, пока сотрудник проверяет детали справа.','New and active orders have separate tabs. The queue stays on the left while staff review details on the right.'), 0,0,1600],
    [t('Очередь','Queue'),t('В списке видны номер, сумма и таймер каждого заказа. Красная рамка выделяет заявки, которые требуют внимания.','Each entry shows an order number, amount and timer. Red outlines flag orders that need attention.'),188,44,630],
    [t('Доставка','Delivery'),t('Время, адрес, комментарий и контакты собраны вверху. Если нужно уточнить детали, данные клиента и курьера уже под рукой.','The time, address, notes and contact details are grouped at the top. Staff can reach the customer or courier directly.'),450,56,670],
    [t('Состав','Items'),t('Пожелания стоят под конкретным блюдом. Даже два одинаковых бургера с разными добавками можно проверить по отдельности.','Preferences appear under each dish. Even two identical burgers with different extras can be checked separately.'),450,398,620],
    [t('Решение','Actions'),t('После проверки состава сотрудник видит итоговую сумму и может принять или отменить заказ. Основное действие выделено красным.','After reviewing the items, staff see the total and can accept or cancel. Red highlights the primary action.'),450,573,600],
  ] as const
  const [,description,x,y,width] = zones[area]
  const current = screens[step]
  const link = (node:string, title=t('Открыть в Figma','Open in Figma')) =>
    <a className="mf-link" href={figma(node)} target="_blank" rel="noopener noreferrer">{title}<Icon name="external" size={16}/></a>
  const sources = <div className="mf-links">{link(project.node,t('Приложение в Figma','App in Figma'))}{link('4884:96064',t('Панель в Figma','Dashboard in Figma'))}</div>
  const open = (index:number) => {
    select(index)
    viewer.current?.showModal()
  }
  const enlarge = t('Увеличить','Enlarge')
  const chapter = (i:number) => <small>0{i} / {labels[i]}</small>
  const previous = t('Назад','Previous')
  const forward = t('Далее','Next')
  const move = (delta:number) => select(i=>(i+delta+screens.length)%screens.length)
  return <article className="xp mf">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Магнит','Magnit')}<span>.</span> {t('Доставка из ресторанов','Restaurant delivery')}</h1>
      <p>{t('Спроектировал заказ готовых блюд в приложении «Магнита» и веб-панель, в которой рестораны управляют меню, заказами и доставкой.','I designed meal ordering in the Magnit app and a web dashboard for restaurants to manage menus, orders and delivery.')}</p>
      {sources}
    </header>
    <Chapters labels={labels} name={t('Разделы проекта','Case sections')}/>
    <div className="mf-cover" aria-hidden="true">
      <img src={src('admin')} alt=""/><img src={src('menu')} alt=""/>
    </div>
    <div className="xp-stats">
      <div><strong>2 MVP</strong>{t('Приложение и веб-панель','App and web dashboard')}</div>
      <div><strong>5 {t('мес.','mo.')}</strong>{t('До передачи макетов B2B в разработку','To B2B design handoff')}</div>
      <div><strong>6 {t('мес.','mo.')}</strong>{t('До передачи макетов B2C в разработку','To B2C design handoff')}</div>
    </div>
    <section data-chapter className="mf-brief">
      {chapter(1)}
      <h2>{t('Один заказ, три участника','One order, three participants')}</h2>
      <p>{t('Я проектировал два интерфейса для одного заказа — приложение покупателя и панель ресторана. Покупателю важны стоимость и время доставки, ресторану — состав заказа и пожелания к блюдам, курьеру «Магнита» — адрес и комментарий к доставке.','My task was to connect the customer app and restaurant dashboard so each participant had the right information. Customers need the delivery fee and wait time, restaurants need the items and special requests, and Magnit couriers need the address and delivery notes.')}</p>
    </section>
    <section data-chapter>{chapter(2)}<h2>{t('От выбора ресторана до корзины','From restaurant list to cart')}</h2>
      <div className="mf-journey">
        <div className="mf-steps">{screens.slice(0,3).map((s,i)=><button key={s.file} aria-pressed={i===step} onClick={()=>setStep(i)}>0{i+1} {s.title}</button>)}</div>
        <button className="mf-phone" onClick={()=>open(step)} aria-label={enlarge+' · '+current.title}><img key={step} src={src(current.file)} alt={current.title}/></button>
        <div className="mf-explain" aria-live="polite">
          <h3>{current.heading}</h3><p>{current.body}</p>
          <div className="mf-links"><button onClick={()=>setStep((step+1)%3)}>{screens[(step+1)%3].title} <Icon name="forward"/></button>{link(current.node)}</div>
        </div>
      </div>
    </section>
    <section data-chapter>{chapter(3)}<h2>{t('Как ресторан принимает заказ','How restaurants handle orders')}</h2>
      <div className="mf-console">
        <div className="mf-tools">{zones.map(([title],i)=><button key={title} aria-pressed={area===i} onClick={()=>setArea(i)}>{title}</button>)}</div>
        <button className="mf-zoom" onClick={()=>open(3)} aria-label={enlarge+' · '+screens[3].title}>
          <img src={src('admin')} alt={screens[3].title} style={{width:160000/width+'%', left:-100*x/width+'%', top:-100*y*1600/(917*width)+'%'}}/>
        </button>
        <div className="mf-caption"><p aria-live="polite">{description}</p><div className="mf-links"><button onClick={()=>open(3)}>{enlarge} ＋</button>{link(screens[3].node)}</div></div>
      </div>
    </section>
    <section data-chapter>{chapter(4)}<h2>{t('Два бургера, разные пожелания','Two burgers, different preferences')}</h2>
      <p>{t('В корзине можно менять количество порций. На кухне важно понять, какие из них готовить по-разному. Попробуйте изменить заказ и посмотрите, как он разделится на позиции.','Customers can change quantities in the cart. The kitchen needs to know which portions differ. Adjust the order to see how the items are grouped.')}</p>
      <div className="mf-demo">
        <div><small>{t('Интерактивная схема · Покупатель','Interactive example · Customer')}</small>
          <h3>{t('Бургер','Burger')}</h3>
          <div className="mf-counter"><button disabled={quantity===1} onClick={()=>setQuantity(quantity-1)} aria-label={t('Убрать порцию','Remove one')}><Icon name="minus" size={20}/></button>{quantity}<button disabled={quantity===9} onClick={()=>setQuantity(quantity+1)} aria-label={t('Добавить порцию','Add one')}><Icon name="plus" size={20}/></button></div>
          <label><input type="checkbox" checked={sauce} onChange={e=>setSauce(e.target.checked)}/>{t('Один без соуса','One without sauce')}</label>
        </div>
        <div className="mf-ticket" aria-live="polite">
          <small>{t('Ресторан · Состав заказа','Restaurant · Order details')}</small>
          {quantity>Number(sauce)&&<div>{quantity-Number(sauce)} × {t('Бургер','Burger')}<span>{t('Обычный','Regular')}</span></div>}
          {sauce&&<div>1 × {t('Бургер','Burger')}<span>{t('Без соуса','No sauce')}</span></div>}
          <strong>{t('Всего порций','Total servings')} · {quantity}</strong>
        </div>
      </div>
      <div className="mf-links">{link(screens[2].node,t('Корзина в Figma','Cart in Figma'))}{link(screens[3].node,t('Заказ в Figma','Order in Figma'))}</div>
    </section>
    <section data-chapter>{chapter(5)}<h2>{t('Макеты крупным планом','Screen gallery')}</h2>
      <div className="mf-gallery">{screens.map((s,i)=><div key={s.file}>
        <button onClick={()=>open(i)}><span><img src={src(s.file)} alt=""/></span>{s.title} ＋</button>{link(s.node)}
      </div>)}</div>
    </section>
    <section data-chapter className="xp-outcome">{chapter(6)}<h2>{t('Два MVP переданы в разработку','Two MVPs handed off to engineering')}</h2>
      <p>{t('За пять месяцев я подготовил панель для работы с ресторанами, меню и заказами. За шесть — клиентский сценарий доставки. Команда получила макеты, интерактивные прототипы и согласованный план релизов.','I delivered the restaurant, menu and order dashboard designs in five months and the customer delivery flow in six. Engineering received the designs, interactive prototypes and an agreed release plan.')}</p>{sources}
    </section>
    <dialog ref={viewer} aria-label={screens[selected].title} onClick={e=>{if(e.target===viewer.current)viewer.current.close()}} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
      <div className="mf-bar"><button aria-label={previous} onClick={()=>move(-1)}><Icon name="back" size={20}/></button>{selected+1} / 4<button aria-label={forward} onClick={()=>move(1)}><Icon name="forward" size={20}/></button>{link(screens[selected].node,'Figma')}<button aria-label={t('Закрыть','Close')} onClick={()=>viewer.current?.close()}><Icon name="close" size={20}/></button></div>
      <div key={selected} className="mf-scroll"><img src={src(screens[selected].file)} alt={screens[selected].title}/></div>
    </dialog>
    <aside className="x5-contact"><div><p>{t('Есть похожая задача?', 'Working on something similar?')}</p><h2>{t('Обсудим ваш продукт', 'Let’s discuss your product')}</h2></div><a className="button" href={`https://t.me/${contacts.telegram}`} target="_blank" rel="noreferrer">{t('Написать мне', 'Message me')}<Icon name="external" /></a></aside>
    <a className="xp-next" href="#/projects/magnit-parcels"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Магнит · Доставка посылок','Magnit · Parcel delivery')} <Icon name="external"/></h2></div></a>
  </article>
}
