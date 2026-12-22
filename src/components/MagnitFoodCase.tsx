import { SceneBlock } from './CaseVisual'
import { useRef, useState } from 'react'
import { figma, type Language, type Project } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/magnit-parcels.webp'
import './case-layout.css'
import './magnit-food.css'

const src = (file: string) => import.meta.env.BASE_URL + 'art/magnit-food-' + file + '.png'

export function MagnitFoodCase({ project, language }: { project: Project; language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const [area, setArea] = useState(0)
  const [selected, select] = useState(0)
  const [quantity, setQuantity] = useState(2)
  const [sauce, setSauce] = useState(false)
  const viewer = useRef<HTMLDialogElement>(null)
  const labels = [t('Обзор','Overview'), t('Задача','Challenge'), t('Покупатель','Customer'), t('Ресторан','Restaurant'), t('Состав заказа','Order details'), t('Итог','Outcome')]
  const screens = [
    {file:'restaurants', node:'4884:58742', title:t('Рестораны','Restaurants'), heading:t('Срок доставки','Delivery time'),
      body:t('Адрес остаётся над списком. На фото ресторана сразу видно, сколько ждать заказ.','I added restaurants to Magnit’s delivery section. The address stays above the list and each photo shows a delivery estimate.')},
    {file:'menu', node:'4884:59131', title:t('Меню','Menu'), heading:t('Условия в меню','Order terms'),
      body:t('В примере доставка стоит 150 ₽, а минимальный заказ — 1 000 ₽. Я поставил эти суммы рядом со временем ожидания.','Below the cover I grouped the delivery fee, minimum order and wait time. Customers can check all three before jumping to a menu category.')},
    {file:'cart', node:'4884:58432', title:t('Корзина','Cart'), heading:t('Недоступные блюда','Unavailable items'),
      body:t('В корзине я показал, чего именно нет в наличии — блюда или одной из добавок. Остальной заказ можно сохранить.','I separated unavailable items and indicated whether the dish itself or some of its options had sold out. Customers can still review and edit the rest of the order.')},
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
      <p>{t('Вы заказали два бургера и попросили один приготовить без соуса. Как повар узнает о вашей просьбе? Я спроектировал заказ в приложении «Магнита» и панель, в которой ресторан принимает заказы.','Two burgers, one without sauce. How does the kitchen know which is which? I designed ordering in the Magnit app and the dashboard restaurants use to accept orders.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы проекта','Case sections')}/>
    <div className="mf-cover" aria-hidden="true">
      <div className="mf-laptop"><img src={src('admin')} alt=""/></div>
      <div className="mf-phone"><img src={src('menu')} alt=""/></div>
    </div>
    <div className="xp-stats">
      <div><strong>2 MVP</strong>{t('Приложение и веб-панель','App and web dashboard')}</div>
      <div><strong>5 {t('мес.','mo.')}</strong>{t('До передачи панели ресторана в разработку','To B2B design handoff')}</div>
      <div><strong>6 {t('мес.','mo.')}</strong>{t('До передачи макетов приложения в разработку','To B2C design handoff')}</div>
    </div>
    <section data-chapter className="mf-brief">
      {chapter(1)}
      <SceneBlock id="magnit-restaurants" language={language}>
        <h2>{t('Один заказ глазами трёх человек','One order, three perspectives')}</h2>
        <p>{t('Покупатель хочет успеть пообедать до конца перерыва. Повару нужно сверить добавки к каждому блюду. Курьеру «Магнита» — найти нужный подъезд.','The customer needs lunch before the break ends. The cook needs the right extras for each dish. The Magnit courier needs to find the right entrance.')}</p>
        <p>{t('В приложении я показал время доставки ещё до выбора блюд. В панели ресторана разделил пожелания к еде и комментарий к доставке.','I showed delivery estimates before customers choose a dish and kept food preferences separate from delivery notes in the dashboard.')}</p>
      </SceneBlock>
    </section>
    <section data-chapter>{chapter(2)}<h2>{t('Успеют привезти к обеду?', 'Will lunch arrive on time?')}</h2>
      <p>{t('На выбор влияют и срок, и цена. Я распределил подсказки по трём экранам, чтобы покупатель мог оценить условия до оформления заказа.','Timing and cost both matter. I spread the information across three screens so customers can check the terms before checkout.')}</p>
      <div className="mf-gallery">{screens.slice(0,3).map((s,i)=><div key={s.file}>
        <button className="mf-phone" onClick={()=>open(i)} aria-label={enlarge+' · '+s.title}><img loading="lazy" src={src(s.file)} alt={s.title}/></button>
        <h3>{s.heading}</h3><p>{s.body}</p>
      </div>)}</div>
    </section>
    <section data-chapter>{chapter(3)}<h2>{t('Как ресторан принимает заказ','How restaurants handle orders')}</h2>
      <p>{t('Пока сотрудник проверяет один заказ, в очереди появляются другие. Я оставил список с таймерами слева, а детали открыл справа. Выберите часть панели, чтобы рассмотреть её ближе.','New orders arrive while staff check the current one. I kept timers on the left and details on the right. Select a part of the dashboard to zoom in.')}</p>
      <div className="mf-console">
        <div className="mf-tools">{zones.map(([title],i)=><button key={title} aria-pressed={area===i} onClick={()=>setArea(i)}>{title}</button>)}</div>
        <button className="mf-zoom" onClick={()=>open(3)} aria-label={enlarge+' · '+screens[3].title}>
          <img src={src('admin')} alt={screens[3].title} style={{width:160000/width+'%', left:-100*x/width+'%', top:-100*y*1600/(917*width)+'%'}}/>
        </button>
        <p className="mf-caption" aria-live="polite">{description}</p>
      </div>
    </section>
    <section data-chapter>{chapter(4)}<h2>{t('А если один бургер без соуса?', 'What if one burger needs no sauce?')}</h2>
      <p>{t('В панели я привязал пожелания к конкретному блюду. В этом примере отметьте «Один без соуса» и посмотрите, как изменится список блюд на кухне.','I attached requests to individual dishes. In this example, select “One without sauce” to see the kitchen get two separate lines for the burgers.')}</p>
      <div className="mf-demo">
        <div><small>{t('Покупатель · Корзина','Interactive example · Customer')}</small>
          <h3>{t('Бургер','Burger')}</h3>
          <div className="mf-counter"><button disabled={quantity===1} onClick={()=>setQuantity(quantity-1)} aria-label={t('Убрать порцию','Remove one')}><Icon name="minus" size={20}/></button>{quantity}<button disabled={quantity===9} onClick={()=>setQuantity(quantity+1)} aria-label={t('Добавить порцию','Add one')}><Icon name="plus" size={20}/></button></div>
          <label><input type="checkbox" checked={sauce} onChange={e=>setSauce(e.target.checked)}/>{t('Один без соуса','One without sauce')}</label>
        </div>
        <div className="mf-ticket" aria-live="polite">
          <small>{t('Кухня · Состав заказа','Restaurant · Order details')}</small>
          {quantity>Number(sauce)&&<div>{quantity-Number(sauce)} × {t('Бургер','Burger')}<span>{t('Обычный','Regular')}</span></div>}
          {sauce&&<div>1 × {t('Бургер','Burger')}<span data-special>{t('Без соуса','No sauce')}</span></div>}
          <strong>{t('Всего порций','Total servings')} · {quantity}</strong>
        </div>
      </div>
    </section>
    <section data-chapter className="xp-outcome">{chapter(5)}<h2>{t('Два MVP переданы в разработку','Two MVPs handed off to engineering')}</h2>
      <p>{t('На пятом месяце я передал разработчикам панель для управления меню и заказами, на шестом — сценарий покупки в приложении. Вместе с макетами команда получила интерактивные прототипы и согласованный план релизов.','I delivered the restaurant, menu and order dashboard designs in five months and the customer delivery flow in six. Engineering received the designs, interactive prototypes and an agreed release plan.')}</p>{sources}
    </section>
    <dialog ref={viewer} aria-label={screens[selected].title} onClick={e=>{if(e.target===viewer.current)viewer.current.close()}} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
      <div className="mf-bar"><button aria-label={previous} onClick={()=>move(-1)}><Icon name="back" size={20}/></button>{selected+1} / {screens.length}<button aria-label={forward} onClick={()=>move(1)}><Icon name="forward" size={20}/></button>{link(screens[selected].node,'Figma')}<button aria-label={t('Закрыть','Close')} onClick={()=>viewer.current?.close()}><Icon name="close" size={20}/></button></div>
      <div key={selected} className="mf-scroll"><img onLoad={event=>{
        if(selected!==3) return
        const img=event.currentTarget
        const frame=img.parentElement!
        frame.scrollLeft=(x+width/2)*img.clientWidth/1600-frame.clientWidth/2
        frame.scrollTop=y*img.clientHeight/917
      }} src={src(screens[selected].file)} alt={screens[selected].title}/></div>
    </dialog>
    <a className="xp-next" href="#/projects/magnit-parcels"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Магнит · Доставка посылок','Magnit · Parcel delivery')} <Icon name="external"/></h2></div></a>
  </article>
}
