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
      <h1>{t('Магнит','Magnit')}<span>.</span> {t('Доставка готовых блюд','Meal delivery')}</h1>
      <p>{t('Два человека заказали одинаковые бургеры, но только один любит острое. Как передать эту разницу на кухню? В «Магните» я спроектировал обе стороны заказа. За пять месяцев передал в разработку панель ресторана, за шесть — сценарий покупки в приложении.','Two people order the same burger. Only one likes it spicy. How does the kitchen tell them apart? At Magnit I designed both sides of the order. I handed the restaurant dashboard to engineering in month five and the customer flow in month six.')}</p>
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
      <SceneBlock plain id="magnit-restaurants" language={language}>
        <h2>{t('Что нужно знать до обеда','Before the lunch break')}</h2>
        <p>{t('Представьте, что до конца перерыва осталось полчаса. Сначала хочется узнать, кто успеет привезти еду. Когда ресторан уже выбран, важнее другое — можно ли заказать два разных варианта одного блюда.','Imagine having half an hour left for lunch. First you need to know which restaurants can deliver in time. Once you pick one, you want to customise two portions of the same dish.')}</p>
        <p>{t('В ресторане этот же заказ читают иначе. Повару нужны добавки к каждой порции, курьеру — адрес и комментарий к доставке. Я разделил эти сведения в панели ресторана.','At the restaurant, the cook needs the extras for each portion. The courier needs an address and delivery instructions. I separated those details on the dashboard.')}</p>
      </SceneBlock>
    </section>
    <section data-chapter>{chapter(2)}<h2>{t('Сколько ждать и во сколько обойдётся заказ','How long will it take and what will it cost?')}</h2>
      <p>{t('Я показал время доставки уже в списке ресторанов. В меню добавил условия заказа, а в корзине оставил последнюю проверку — все ли блюда и добавки доступны.','I put delivery times in the restaurant list and order terms in the menu. The cart handles a final check for unavailable dishes and extras.')}</p>
      <div className="mf-gallery">{screens.slice(0,3).map((s,i)=><div key={s.file}>
        <button className="mf-phone" onClick={()=>open(i)} aria-label={enlarge+' · '+s.title}><img loading="lazy" src={src(s.file)} alt={s.title}/></button>
        <h3>{s.heading}</h3><p>{s.body}</p>
      </div>)}</div>
    </section>
    <section data-chapter>{chapter(3)}<h2>{t('Как проверить заказ и не потерять очередь','Checking one order while watching the queue')}</h2>
      <p>{t('Когда сотрудник открывает заказ, таймеры остальных продолжают идти. Я оставил очередь слева, а справа собрал всё для принятия решения. Выберите «Состав», чтобы увидеть, как кухня получит наш заказ.','The other timers keep running while a staff member reviews one order. I kept the queue on the left and the order details on the right. Select Items to see what the kitchen gets.')}</p>
      <div className="mf-console">
        <div className="mf-tools">{zones.map(([title],i)=><button key={title} aria-pressed={area===i} onClick={()=>setArea(i)}>{title}</button>)}</div>
        <button className="mf-zoom" onClick={()=>open(3)} aria-label={enlarge+' · '+screens[3].title}>
          <img src={src('admin')} alt={screens[3].title} style={{width:160000/width+'%', left:-100*x/width+'%', top:-100*y*1600/(917*width)+'%'}}/>
        </button>
        <p className="mf-caption" aria-live="polite">{description}</p>
      </div>
    </section>
    <section data-chapter>{chapter(4)}<h2>{t('Почему в заказе две строки «Бургер»','Why the bill lists two burgers separately')}</h2>
      <div className="xp-pair">
        <div>
          <p>{t('Если написать «Бургер × 2» и добавить пометку «Острый», повару придётся угадывать, к какой порции она относится. Поэтому я оставил каждую порцию со своими добавками и ценой.', 'A single line reading “Burger × 2” with a spicy note leaves the cook guessing. I kept each variation on its own line with its extras and price.')}</p>
          <p>{t('На макете оба бургера маленькие. У первого есть доплата за остроту — 20 ₽. Он стоит 250 ₽, второй — 230 ₽. Сотрудник может сверить и состав, и сумму до того, как примет заказ.', 'Both burgers are small. The spicy one costs ₽250 including a ₽20 extra. The other costs ₽230. Staff can check the ingredients and the total before accepting.')}</p>
        </div>
        <button className="mf-items" onClick={()=>{setArea(3);open(3)}} aria-label={t('Открыть состав заказа в панели ресторана','Open order details in the dashboard')}>
          <img src={src('admin')} alt={t('Две порции бургера с разными добавками','Two burgers with different extras')}/>
        </button>
      </div>
    </section>
    <section data-chapter className="xp-outcome">{chapter(5)}<h2>{t('Панель ресторана передал первой','The restaurant dashboard went first')}</h2>
      <p>{t('Сначала я передал разработчикам сценарии работы с меню и заказами. Через месяц — макеты покупательского приложения. К обоим комплектам приложил интерактивные прототипы и согласовал с командой порядок выпуска.','I handed off menu and order management first. The customer flow followed a month later. Both handoffs included interactive prototypes and a release sequence agreed with the team.')}</p>{sources}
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
