import { SceneBlock } from './CaseVisual'
import { useEffect, useRef, useState } from 'react'
import { figma, type Language, type Project } from '../content'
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

function Route({t,fast}:{t:Translate;fast:boolean}) {
  const [step, setStep] = useState(0)
  const [playing, play] = useState(false)
  const steps = [
    [t('Адреса','Addresses'),t('Откуда и куда','Pickup and destination'),t('Сначала укажите, где забрать посылку и кому её передать. В примере оба адреса уже заполнены. Проверьте маршрут и перейдите к оплате.','The sender sets two points on the map. Each address has its own contact and courier instructions.')],
    [t('Оплата','Payment'),t('Проверка заказа','Review and pay'),t('Сверьте тариф и сумму. После оплаты начнётся поиск курьера. В демо деньги не списываются.','Before paying, the sender selects a rate and confirms parcel details. Addresses and contacts stay with the order.')],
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
  const route = 'M150 303 H302 Q320 303 320 285 V198 Q320 180 338 180 H622 Q640 180 640 162 V107 Q640 89 658 89 H750'
  const progress = step===last ? 100 : step===5 ? 57 : 0
  const actions=[t('Проверить заказ','Review order'),t('Оплатить в демо','Simulate payment'),t('Назначить курьера','Assign courier'),t('Передать посылку','Hand over parcel'),t('Начать доставку','Start delivery'),t('Вручить посылку','Deliver parcel'),t('Сначала','Restart')]
  const details=[
    [t('Откуда','From'),t('Масленникова, 72/2','72/2 Maslennikova St')],
    [t('Куда','To'),t('Сергея Лазо, 3','3 Sergeya Lazo St')]
  ]
  const events=[
    details,
    [[t('Тариф','Rate'),fast?t('Быстрый','Express'):t('За 4 часа','4 hours')],[t('К оплате','Total'),fast?'542 ₽':'192 ₽']],
    [[t('Оплата','Payment'),t('Прошла','Complete')],[t('Курьер','Courier'),t('Ищем рядом','Searching nearby')]],
    [[t('Курьер','Courier'),t('Назначен','Assigned')],details[0]],
    [[t('Посылка','Parcel'),t('У курьера','Collected')],details[1]],
    [[t('Статус','Status'),t('В пути','In transit')],details[1]],
    [[t('Статус','Status'),t('Вручено','Delivered')],details[1]]
  ]
  return <div className="mp-route">
    <div className="mp-track">{steps.map(([name],i)=><button key={name} aria-pressed={i===step} onClick={()=>{play(false);setStep(i)}}>{i+1} · {name}</button>)}</div>
    <div className="mp-journey">
    <div className="mp-map">
      <svg viewBox="0 -90 900 540" preserveAspectRatio="none" aria-hidden="true">
        <image x="0" y="-90" width="900" height="540" href={import.meta.env.BASE_URL+'art/cases/parcel-map.webp'} preserveAspectRatio="none" opacity=".82"/>
        <path d={route} fill="none" stroke="white" strokeWidth="13"/>
        <path d={route} fill="none" stroke="#ed332b" opacity=".18" strokeWidth="17"/>
        <path d={route} fill="none" stroke="#ed332b" strokeWidth="5" strokeDasharray="7 8"/>
        <path className="mp-line" d={route} pathLength="100" fill="none" stroke="#de3024" strokeWidth="8" strokeDasharray="100" strokeDashoffset={100-progress}/>
        <circle cx="150" cy="303" r="15" stroke="white" strokeWidth="6" fill="#df3025"/>
        <circle cx="750" cy="89" r="15" stroke="white" strokeWidth="6" fill="#242424"/>
        {step===2 && <g className="mp-radar"><circle cx="150" cy="303" r="95" fill="#ff222220" stroke="#e30d16" strokeWidth="3"/><circle cx="150" cy="303" r="60" fill="#ff22221a"/></g>}
        {step===3 && <path d="M37 303H150" stroke="#171717" strokeWidth="6" strokeDasharray="9 9" fill="none"/>}
        {step>=3 && <g className="mp-marker" style={{offsetPath:'path("'+(step===3?'M37 303H150':route)+'")',offsetDistance:step===3?'45%':progress+'%'}}>
          <circle r="49" fill="white" stroke="#edecec" strokeWidth="3"/>
          <image x="-39" y="-39" width="78" height="78"
            href={import.meta.env.BASE_URL+'art/miniatures/'+(step===4?'parcel':step===last?'check':'delivery')+'.webp'}/>
        </g>}
      </svg>
      <span>{t('Отправитель','Sender')}</span><span>{t('Получатель','Recipient')}</span>
    </div>
    <div className="mp-status">
      <div aria-live="polite">
        <small>{t('Демо заказа','Order demo')} · {step+1} / {steps.length}</small>
        <h3>{steps[step][1]}</h3>
        <dl>{events[step].map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <p>{steps[step][2]}</p>
      </div>
      <div className="mp-controls">
        <button className="mp-advance" onClick={()=>{play(false);setStep((step+1)%steps.length)}}>{actions[step]} →</button>
        <button className="mp-action" onClick={()=>{if(step===last)setStep(0);play(!playing)}}>{playing?t('Ⅱ Пауза','Ⅱ Pause'):t('▶ Автопоказ','▶ Play')}</button>
      </div>
    </div>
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
    <div>{cases.map(([name],i)=><button key={name} onClick={()=>choose(i)} aria-pressed={i===choice}>{name}<span aria-hidden="true"><Icon name="external"/></span></button>)}</div>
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
      <p>{t('Вы передали посылку курьеру. Как узнать, получил ли её адресат? Я спроектировал для «Магнита» мобильный сервис от выбора двух адресов до вручения или возврата. Вместе с командой мы запустили его меньше чем за полгода.','Once you hand a parcel to a courier, how do you know it reached the recipient? I designed Magnit’s mobile web service from address entry through delivery or return. Our team launched it in under six months.')}</p>
      {link()}
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="mp-cover" aria-hidden="true">{phone(0)}{phone(1)}</div>
    <div className="xp-stats">
      <div><strong>3 {t('мес.','mo.')}</strong>{t('На концепцию, сценарии и макеты','Concept, flows and screens')}</div>
      <div><strong>&lt; 6 {t('мес.','mo.')}</strong>{t('До запуска сервиса','Time to launch')}</div>
      <div><strong>PWA</strong>{t('Мобильное веб-приложение','Progressive web app')}</div>
    </div>
    <section data-chapter>{chapter(1)}<h2>{t('Две встречи с одним курьером','Two handoffs, one courier')}</h2>
      <SceneBlock plain id="magnit-parcels" language={language}>
      <p>{t('У отправителя и получателя разные телефоны, подъезды и домофоны. Я собрал данные каждой встречи рядом с её адресом. Когда заказ оплачен, на первый план выходит другой вопрос — где сейчас курьер?','Pickup and delivery have different contacts, entrances and access codes. I grouped each set of details with its address. Once payment goes through, the question becomes where the courier is.')}</p>
      </SceneBlock>
    </section>
    <section data-chapter>{chapter(2)}<h2>{t('От адреса до вручения','From pickup to handoff')}</h2>
      <p>{t('Пройдите маршрут по шагам. Сначала курьер едет к отправителю. Только после передачи посылки начинается путь к получателю. Я разделил эти этапы, чтобы было понятно, кому пора выходить.','Follow the route step by step. The courier goes to the sender first. The trip to the recipient begins after pickup. I separated those stages so both people know when to head outside.')}</p>
      <Route t={t} fast={fast}/>{link()}
    </section>
    <section data-chapter>{chapter(3)}<h2>{t('Сколько стоит срочность?','What does speed cost?')}</h2>
      <p>{t('На маршруте из макета быстрая доставка стоит 542 ₽, а доставка за четыре часа — 192 ₽. Я поставил цену рядом со сроком, чтобы ещё до оплаты можно было решить, стоит ли спешить.','On this route, express costs ₽542 and four-hour delivery costs ₽192. I paired the price and timing so the sender could decide whether to pay extra before checkout.')}</p>
      <div className="mp-rates">
        <div><small>{t('Сравнение тарифов · Пример','Rate comparison · Example')}</small>
          <div className="mp-options">{[t('Быстрый','Express'),t('За 4 часа','In 4 hours'),t('За 1 день','In 1 day')].map((name,i)=><button key={name} disabled={i===2} aria-pressed={i===(fast?0:1)} onClick={()=>setFast(i===0)}>{name}<span>{i===2?t('Скоро','Soon'):i===0?'542 ₽':'192 ₽'}</span></button>)}</div>
        </div>
        <div aria-live="polite"><strong>{fast?542:192} ₽</strong>{fast?t('На 350 ₽ дороже доставки за 4 часа','₽350 more than 4-hour delivery'):t('На 350 ₽ дешевле быстрой доставки','₽350 less than express')}</div>
      </div>{link(0)}
    </section>
    <section data-chapter>{chapter(4)}<h2>{t('Где искать контакты, пока курьер в пути','Keeping contact details close')}</h2>
      <p>{t('Для быстрой проверки я оставил на виду карту и этап заказа. Раскройте карточку, чтобы сверить телефоны и инструкции для каждого адреса.','I kept the map and delivery stage visible at a glance. Expand the order to check the phone numbers and instructions at each address.')}</p>
      <div className="mp-sheet">
        <button aria-expanded={expanded} onClick={()=>toggle(!expanded)}>{expanded?t('Свернуть заказ','Collapse order'):t('Раскрыть заказ','Expand order')} <Icon name={expanded?'up':'down'}/><span><img src={image(1)} alt={names[1]}/></span></button>
        <div><small>{t('Демонстрация на фрагменте макета','Interaction using the original design')}</small>
          <h3>{expanded?t('Два адреса, два контакта','Two addresses, two contacts'):t('Где сейчас курьер?','Where is the courier?')}</h3>
          <p>{expanded?t('У каждой точки маршрута свой подъезд, этаж и телефон. Данные курьера появятся ниже, когда он примет заказ.','Each stop has its own entrance, floor and phone number. Courier details appear below once assigned.'):t('Пока сервис ищет курьера, отправитель видит этот этап сразу под картой. По индикатору понятно, сколько шагов впереди.','The courier search is visible just below the map. The indicator shows the remaining steps.')}</p>{link(1)}
        </div>
      </div>
    </section>
    <section data-chapter>{chapter(5)}<h2>{t('Курьера ещё ищут или уже не нашли?','Still searching or no courier available?')}</h2>
      <p>{t('Пока идёт поиск, отправитель ждёт. Если поиск закончился без результата, ожидание уже ничего не изменит. Я разделил эти состояния и проверил, чем ещё может закончиться каждый этап — от ошибки оплаты до возврата.','While the search runs, the sender waits. When it ends without a courier, waiting no longer helps. I separated these states and mapped other outcomes, from a failed payment to a return.')}</p>
      <Alternatives t={t}/>{link()}
    </section>
    <section data-chapter>{chapter(6)}<h2>{t('Что меняется после оплаты','What changes after payment')}</h2>
      <div className="mp-gallery">{names.map((name,i)=><div key={name}><button aria-label={t('Увеличить','Enlarge')+' · '+name} onClick={()=>{select(i);dialog.current?.showModal()}}>{phone(i)}</button><Source node={frames[i].node}>{name+' · Figma'}</Source></div>)}</div>
    </section>
    <dialog ref={dialog} aria-label={names[selected]} onKeyDown={e=>{if(['ArrowLeft','ArrowRight'].includes(e.key))select(1-selected)}} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div><button onClick={()=>select(1-selected)}>{selected+1} / 2 <Icon name="forward"/></button>{link(selected)}<button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close" size={20}/></button></div>
      {phone(selected)}
    </dialog>
    <section data-chapter className="xp-outcome">{chapter(7)}<h2>{t('Запустили PWA меньше чем за полгода','Launched the PWA in under six months')}</h2>
      <p>{t('За первые три месяца я подготовил концепцию, сценарии и макеты. С разработчиками согласовал требования и порядок выпуска. В запущенном сервисе отправитель мог проследить и ту часть пути, в которой сам не участвовал, — от передачи курьеру до вручения.','I prepared the concept, flows and designs in three months and agreed on requirements and release order with engineering. In the live service, senders could follow the part of the trip they could not see, from pickup to handoff.')}</p>{link()}
    </section>
    <a className="xp-next" href="#/projects/magnit-checkout"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Магнит · Единая корзина','Magnit · Unified cart')} <Icon name="external"/></h2></div></a>
  </article>
}
