import { useEffect, useRef, useState } from 'react'
import { contacts, figma, type Language, type Project } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/magnit-checkout.webp'
import './case-layout.css'
import './magnit-parcels.css'

const frames = [
  { file:'home', node:'4884:81424' },
  { file:'delivery', node:'4884:83023' },
]
const image = (index:number) => import.meta.env.BASE_URL+'art/parcel-'+frames[index].file+'.png'
type Translate = (ru:string,en:string)=>string

function Source({node, children}:{node:string;children:string}) {
  return <a className="mp-source" href={figma(node)} target="_blank" rel="noopener noreferrer">{children}<Icon name="external" size={16}/></a>
}

function Route({t}:{t:Translate}) {
  const [step, setStep] = useState(0)
  const [playing, play] = useState(false)
  const steps = [
    [t('Адреса','Addresses'),t('Откуда и куда','Pickup and destination'),t('Отправитель отмечает на карте две точки. Для каждого адреса можно указать контакт и добавить комментарий для курьера.','The sender sets two points on the map. Each address has its own contact and courier instructions.')],
    [t('Оплата','Payment'),t('Проверка заказа','Review and pay'),t('Перед оплатой отправитель выбирает тариф и уточняет параметры посылки. Адреса и контакты остаются частью заказа.','Before paying, the sender selects a rate and confirms parcel details. Addresses and contacts stay with the order.')],
    [t('Поиск','Search'),t('Кто заберёт посылку?','Who will collect it?'),t('Поиск начинается после оплаты. В карточке заказа есть отдельная строка для курьера. Пока идёт поиск, она объясняет, когда появятся данные.','After payment the courier search begins. A dedicated row explains when courier details will appear.')],
    [t('К отправителю','Pickup'),t('Курьер едет за посылкой','Courier on the way'),t('Этот этап я отделил от самой доставки. Отправитель видит, что посылка пока у него и пора подготовить её к передаче.','I separated pickup from delivery. The sender knows to get the parcel ready for handoff.')],
    [t('Передача','Handoff'),t('Посылка у курьера','Parcel collected'),t('Индикатор отмечает момент передачи. Теперь отправитель может следить за доставкой до второго адреса.','The progress indicator marks collection. The sender can now follow delivery to the second address.')],
    [t('В пути','In transit'),t('Курьер едет к получателю','On the way to the recipient'),t('В компактном виде виден текущий этап. В подробном можно сверить адрес получателя, комментарии и параметры заказа.','The compact view shows progress. The full view includes the recipient’s address, notes and order details.')],
    [t('Вручение','Arrival'),t('Посылка доставлена','Parcel delivered'),t('После вручения заказ переходит в историю. Отправитель может вернуться к деталям завершённой доставки.','After handoff, the completed order remains available in the delivery history.')],
  ]
  const last = steps.length-1
  useEffect(()=>{
    if (!playing) return
    if (step===last) { play(false); return }
    const timer = window.setTimeout(()=>setStep(step+1),4000)
    return ()=>window.clearTimeout(timer)
  },[playing,step,last])
  const route = 'M150 274 H299 Q315 274 315 258 V191 Q315 175 331 175 H620 Q636 175 636 159 V116 Q636 100 652 100 H750'
  const courierPath = route.replace('M150 274','M150 175 V274')
  const progress = step===last ? 100 : step===5 ? 57 : 0
  return <div className="mp-route">
    <div className="mp-map">
      <svg viewBox="0 0 900 360" aria-hidden="true">
        <defs>
          <pattern id="mp-block" width="162" height="100" patternUnits="userSpaceOnUse" patternTransform="rotate(-9)">
            <rect width="162" height="100" fill="#eeeae1"/>
            <path d="M0 100V0H162M75 0V100M75 49H162" fill="none" stroke="#fff" strokeWidth="9"/>
            <path d="M15 14H58V30H15ZM15 42H32V85H15ZM43 54H60V85H43ZM86 10H150V34H86ZM87 62H122V86H87Z" fill="#dfdbd1"/>
          </pattern>
        </defs>
        <rect width="900" height="360" fill="url(#mp-block)"/>
        <path d="M-5 75L202 42L219 136L80 161L-5 149ZM674 264L858 234L890 360H693Z" fill="#c6dfb4"/>
        <path d="M490 -50C330 130 665 218 477 420" stroke="#fff" strokeWidth="88" fill="none"/>
        <path d="M490 -50C330 130 665 218 477 420" stroke="#afd8e9" strokeWidth="73" fill="none"/>
        <g stroke="white" fill="none" strokeWidth="18">
          <path d="M-10 274H365L442 340M315 -10V380M636 -10V380M0 175H900M580 100H900"/>
          <path d={route} strokeWidth="24"/>
        </g>
        <path d={route} fill="none" stroke="#ac9c90" strokeWidth="5" strokeDasharray="7 8"/>
        <path className="mp-line" d={route} pathLength="100" fill="none" stroke="#de3024" strokeWidth="8" strokeDasharray="100" strokeDashoffset={100-progress}/>
        <circle cx="150" cy="274" r="15" stroke="white" strokeWidth="6" fill="#df3025"/>
        <circle cx="750" cy="100" r="15" stroke="white" strokeWidth="6" fill="#242424"/>
        {step>=3 && <g className="mp-marker" style={{offsetPath:'path("'+courierPath+'")',offsetDistance:step===3?'4%':step===4?'12%':step===5?'62%':'100%'}}>
          <circle r="33" fill="#242424" stroke="white" strokeWidth="5"/>
          {step===3 ? <g fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="-13" cy="8" r="8"/><circle cx="13" cy="8" r="8"/>
            <path d="M-13 8L-5 -7H8L13 8M-5 -7L2 8H-13M2 8L8 -7L6 -13H12M-10 -11H-4"/>
          </g> : step===last ? <path d="M-14 0L-4 10L15 -11" fill="none" stroke="white" strokeWidth="5"/> :
          <g stroke="#422e1e" strokeWidth="1.5"><path d="M0 -19L19 -10V10L0 20L-19 10V-10Z" fill="#dea168"/><path d="M-19 -10L0 0L19 -10L0 -19Z" fill="#ffdb9e"/><path d="M0 0V20M-10 -15L10 -5V5" fill="none"/></g>}
        </g>}
      </svg>
      <span>{t('Отправитель','Sender')}</span><span>{t('Получатель','Recipient')}</span>
    </div>
    <div className="mp-track">{steps.map(([name],i)=><button key={name} aria-pressed={i===step} onClick={()=>{play(false);setStep(i)}}>{name}</button>)}</div>
    <div className="mp-status">
      <div aria-live="polite"><h3>{steps[step][1]}</h3><p>{steps[step][2]}</p></div>
      <button className="mp-action" onClick={()=>{if(step===last)setStep(0);play(!playing)}}>{playing?t('Ⅱ Пауза','Ⅱ Pause'):step===last?t('↻ Повторить','↻ Replay'):t('▶ Автопоказ','▶ Play')}</button>
    </div>
  </div>
}

function Alternatives({t}:{t:Translate}) {
  const [choice,choose] = useState(1)
  const cases = [
    [t('Ошибка оплаты','Payment error'),t('Оплата','Payment'),t('Платёж не прошёл','Payment failed'),t('Ошибка появляется до начала поиска. Важно, чтобы отправитель понимал, почему данные курьера ещё не появились.','Payment failed before the search began. The sender needs to know why no courier details are available.')],
    [t('Курьер не найден','No courier found'),t('Поиск','Search'),t('Поиск завершён','Search ended'),t('Пока поиск идёт, человек ждёт назначения курьера. Для безуспешного поиска я предусмотрел отдельный итоговый статус.','An ongoing search means a courier may still be assigned. I designed a separate final state for an unsuccessful search.')],
    [t('Отмена','Cancellation'),t('Активный заказ','Active order'),t('Заказ отменён','Order cancelled'),t('Отмену можно начать из текущего заказа. После подтверждения важно явно показать, что доставка остановлена.','Cancellation starts in the active order. After confirmation the delivery status needs to reflect that it has stopped.')],
    [t('Платная отмена','Cancellation fee'),t('Отмена заказа','Cancel order'),t('Условия отмены','Cancellation terms'),t('Для платной отмены я выделил отдельный сценарий. Стоимость важна в момент принятия решения, пока отправитель ещё может сохранить заказ.','I designed a separate flow for paid cancellation. The fee matters while the sender can still keep the order.')],
    [t('Не доставлено','Failed delivery'),t('Вручение','Handoff'),t('Передать не удалось','Handoff failed'),t('Курьер мог доехать до адреса, но не передать посылку. Для такого исхода нужен отдельный статус, чтобы отправитель знал, что получатель её не забрал.','The courier may reach the destination without handing over the parcel. A separate status makes that outcome clear.')],
    [t('Возврат','Return'),t('Не доставлено','Undelivered'),t('Обратный путь','Return journey'),t('После неудачного вручения путь может продолжиться в обратную сторону. Я отдельно проработал возврат и ситуацию, когда его не удалось завершить.','After an unsuccessful handoff the parcel may travel back. I covered both the return journey and an unsuccessful return.')],
  ]
  const [,from,to,text] = cases[choice]
  return <div className="mp-cases">
    <div>{cases.map(([name],i)=><button key={name} onClick={()=>choose(i)} aria-pressed={i===choice}>{name}<span aria-hidden="true">↗</span></button>)}</div>
    <div aria-live="polite"><small>{from} ↴</small><h3>{to}</h3><p>{text}</p></div>
  </div>
}

export function MagnitParcelsCase({project,language}:{project:Project;language:Language}) {
  const t:Translate = (ru,en)=>language==='ru'?ru:en
  const labels=[t('Обзор','Overview'),t('Задача','Challenge'),t('Маршрут','Route'),t('Тарифы','Rates'),t('Заказ','Order'),t('Исключения','Exceptions'),t('Макеты','Screens'),t('Запуск','Launch')]
  const chapter=(i:number)=><small>0{i} / {labels[i]}</small>
  const [fast,setFast]=useState(true)
  const [expanded,toggle]=useState(false)
  const [selected,select]=useState(0)
  const dialog=useRef<HTMLDialogElement>(null)
  const names=[t('Адреса и тарифы','Addresses and rates'),t('Поиск курьера','Courier search')]
  const link=(i?:number)=><Source node={i===undefined?project.node:frames[i].node}>{i===undefined?t('Проект в Figma','Project in Figma'):t('Макет в Figma','Screen in Figma')}</Source>
  const phone=(i:number)=><span className="mp-phone"><img src={image(i)} alt={names[i]}/></span>
  return <article className="xp mp">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Магнит','Magnit')}<span>.</span> {t('Доставка посылок','Parcel delivery')}</h1>
      <p>{t('Спроектировал мобильный веб-сервис, в котором можно вызвать курьера, оплатить отправку и проследить путь посылки до получателя.','I designed a mobile web service for booking a courier, paying for delivery and tracking a parcel to its destination.')}</p>
      {link()}
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="mp-cover" aria-hidden="true">{phone(0)}{phone(1)}</div>
    <div className="xp-stats">
      <div><strong>3 {t('мес.','mo.')}</strong>{t('На концепцию, сценарии и макеты','Concept, flows and screens')}</div>
      <div><strong>&lt; 6 {t('мес.','mo.')}</strong>{t('До запуска сервиса','Time to launch')}</div>
      <div><strong>PWA</strong>{t('Мобильное веб-приложение','Progressive web app')}</div>
    </div>
    <section data-chapter>{chapter(1)}<h2>{t('Как передать посылку другому человеку?','How do you send a parcel to someone?')}</h2>
      <p>{t('Отправителю нужно договориться о двух встречах. В первой он участвует сам, а о второй узнаёт из приложения. Поэтому я связал каждый адрес с контактом и комментарием, а после оплаты вынес на первый план текущий этап доставки.','Sending a parcel involves two handoffs. The sender takes part in the first and follows the second in the app. I paired each address with a contact and notes, then highlighted progress after payment.')}</p>
    </section>
    <section data-chapter>{chapter(2)}<h2>{t('От адреса до вручения','From pickup to handoff')}</h2>
      <p>{t('Выберите этап или запустите автопоказ. На схеме видно, когда курьер забирает посылку и как меняется статус заказа.','Pick a stage or press play. The diagram shows when the courier collects the parcel and how the order status changes.')}</p>
      <Route t={t}/>{link()}
    </section>
    <section data-chapter>{chapter(3)}<h2>{t('Сколько стоит срочность?','What does speed cost?')}</h2>
      <p>{t('Вынес цену и срок на первый экран. На примере маршрута из макета можно сравнить два доступных тарифа.','I put price and timing on the first screen. Compare two available rates for the route in the design.')}</p>
      <div className="mp-rates">
        <div><small>{t('Сравнение тарифов · Пример','Rate comparison · Example')}</small>
          <div className="mp-options">{[t('Быстрый','Express'),t('За 4 часа','In 4 hours'),t('За 1 день','In 1 day')].map((name,i)=><button key={name} disabled={i===2} aria-pressed={i===(fast?0:1)} onClick={()=>setFast(i===0)}>{name}<span>{i===2?t('Скоро','Soon'):i===0?'542 ₽':'192 ₽'}</span></button>)}</div>
        </div>
        <div aria-live="polite"><strong>{fast?542:192} ₽</strong>{fast?t('На 350 ₽ дороже доставки за 4 часа','₽350 more than 4-hour delivery'):t('На 350 ₽ дешевле быстрой доставки','₽350 less than express')}</div>
      </div>{link(0)}
    </section>
    <section data-chapter>{chapter(4)}<h2>{t('Сначала статус, затем детали','Status first, details on demand')}</h2>
      <p>{t('В компактном виде остаются карта и индикатор этапов. Раскройте карточку, чтобы сверить адреса и условия заказа.','The compact view keeps the map and progress visible. Expand the order to check the addresses and details.')}</p>
      <div className="mp-sheet">
        <button aria-expanded={expanded} onClick={()=>toggle(!expanded)}>{expanded?t('Свернуть заказ ↑','Collapse order ↑'):t('Раскрыть заказ ↓','Expand order ↓')}<span><img src={image(1)} alt={names[1]}/></span></button>
        <div><small>{t('Демонстрация на фрагменте макета','Interaction using the original design')}</small>
          <h3>{expanded?t('Два адреса, два контакта','Two addresses, two contacts'):t('Где сейчас курьер?','Where is the courier?')}</h3>
          <p>{expanded?t('У каждой точки маршрута свой подъезд, этаж и телефон. Данные курьера появятся ниже, когда он примет заказ.','Each stop has its own entrance, floor and phone number. Courier details appear below once assigned.'):t('Пока сервис ищет курьера, отправитель видит этот этап сразу под картой. По индикатору понятно, сколько шагов впереди.','The courier search is visible just below the map. The indicator shows the remaining steps.')}</p>{link(1)}
        </div>
      </div>
    </section>
    <section data-chapter>{chapter(5)}<h2>{t('Если доставка пошла не по плану','When delivery goes off track')}</h2>
      <p>{t('Я разобрал, на каком этапе может прерваться заказ и что в этот момент нужно знать отправителю. Выберите ситуацию.','I mapped where an order might stop and what the sender needs to know. Choose a situation.')}</p>
      <Alternatives t={t}/>{link()}
    </section>
    <section data-chapter>{chapter(6)}<h2>{t('Экраны сервиса','Service screens')}</h2>
      <div className="mp-gallery">{names.map((name,i)=><div key={name}><button onClick={()=>{select(i);dialog.current?.showModal()}}>{phone(i)}{name} ＋</button>{link(i)}</div>)}</div>
    </section>
    <dialog ref={dialog} aria-label={names[selected]} onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))select(1-selected)}} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div><button onClick={()=>select(1-selected)}>{selected+1} / 2 →</button>{link(selected)}<button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}>×</button></div>
      {phone(selected)}
    </dialog>
    <section data-chapter className="xp-outcome">{chapter(7)}<h2>{t('Запустили PWA меньше чем за полгода','Launched the PWA in under six months')}</h2>
      <p>{t('За первые три месяца я подготовил концепцию, сценарии и макеты. С разработчиками согласовал требования и порядок релизов. До запуска команда успела проработать путь от оформления до вручения, а также отмену и возврат.','In the first three months I prepared the concept, flows and designs. I agreed on requirements and release sequencing with engineering. Before launch we covered the full journey, including cancellations and returns.')}</p>{link()}
    </section>
    <aside className="x5-contact"><h2>{t('Обсудим ваш продукт','Let’s discuss your product')}</h2><a className="button" href={'https://t.me/'+contacts.telegram} target="_blank" rel="noreferrer">{t('Написать мне','Message me')}<Icon name="external"/></a></aside>
    <a className="xp-next" href="#/projects/magnit-checkout"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Магнит · Оформление и оплата','Magnit · Checkout and payment')} ↗</h2></div></a>
  </article>
}
