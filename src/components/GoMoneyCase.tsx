import { useRef, useState } from 'react'
import { figma, type Language, type Project } from '../content'
import { Chapters, Choices } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/iyno.webp'
import './case-layout.css'
import './go-money.css'

// Original mobile frames from the GO money flow in Figma, 4694:416.
const art = import.meta.env.BASE_URL+'art/go-money/gm-'
const shots = {
  create:['Участники и валюта группы','Group members and currency'],
  groups:['Балансы групп','Group balances'],
  entry:['Сумма и участники покупки','Amount and participants'],
  payer:['Выбор плательщика','Choosing who paid'],
  error:['Суммы не сходятся','Amounts do not match'],
  match:['Чек распределён полностью','Full amount accounted for'],
  history:['История группы «Таиланд»','Thailand group history'],
  record:['Детали расхода','Expense details'],
}
type Shot = keyof typeof shots

const examples = [
  {total:'450',payer:0,custom:true,amounts:['250','100','100'],included:[true,true,true]},
  {total:'200',payer:1,custom:false,amounts:['100','100','0'],included:[true,true,false]},
]

function Settlement({ru}:{ru:boolean}) {
  const t = (a:string,b:string)=>ru?a:b
  const names = ru?['Павел','Алексей','Олег']:['Pavel','Alex','Oleg']
  const [bills,setBills] = useState(examples)
  const [active,setActive] = useState(0)
  const bill = bills[active]
  function update(patch:Partial<typeof bill>) {
    setBills(bills.map((item,i)=>i===active?{...item,...patch}:item))
  }
  const money = (n:number)=>(n/100).toLocaleString(ru?'ru-RU':'en-US')+' ₽'
  const balance = [0,0,0]
  const results = bills.map(item=>{
    const total = Number(item.total)*100
    const count = item.included.filter(Boolean).length
    let remainder = total%count
    const shares = item.amounts.map((sum,i)=>item.custom?Number(sum)*100:
      item.included[i]?Math.floor(total/count)+Number(remainder-->0):0)
    const diff = total-shares.reduce((a,b)=>a+b,0)
    shares.forEach((share,i)=>balance[i]-=share)
    balance[item.payer]+=total
    return {shares,error:!total?t('Введите сумму','Enter an amount'):diff?
      (diff>0?t('Осталось распределить ','Still to split '):t('Сумма превышена на ','Over by '))+money(Math.abs(diff)):''}
  })
  const creditors=balance.map((amount,i)=>({amount,i})).filter(c=>c.amount>0)
  const transfers:{from:number;to:number;sum:number}[]=[]
  balance.forEach((amount,from)=>{
    for(const c of creditors){
      if(amount>=0) break
      const sum=Math.min(-amount,c.amount)
      if(sum) transfers.push({from,to:c.i,sum})
      c.amount-=sum
      amount+=sum
    }
  })
  const field = (label:string,value:string,set:(next:string)=>void)=>
    <span className="gm-value"><input aria-label={label} inputMode="numeric" value={value}
      onFocus={e=>e.target.select()} onChange={e=>{if(/^\d{0,6}$/.test(e.target.value))set(e.target.value)}}/>₽</span>
  const costs = [t('Ужин','Dinner'),t('Такси','Taxi')]
  const invalid=results.findIndex(r=>r.error)
  return <div className="gm-calc">
    <div className="gm-editor">
      <Choices items={costs} value={active} change={setActive}/>
      <div className="gm-inputs">
        <label>{t('Сумма чека','Total')}{field(t('Сумма чека','Total'),bill.total,total=>update({total}))}</label>
        <label>{t('Кто платил','Paid by')}<select value={bill.payer} onChange={e=>update({payer:Number(e.target.value)})}>{names.map((n,i)=><option key={n} value={i}>{n}</option>)}</select></label>
      </div>
      <Choices items={[t('Поровну','Equally'),t('Свои суммы','Custom')]} value={Number(bill.custom)} change={i=>update({custom:!!i})}/>
      {names.map((name,i)=><label className="gm-person" key={name}>
        {!bill.custom&&<input type="checkbox" checked={bill.included[i]} disabled={bill.included[i]&&bill.included.filter(Boolean).length===1}
          onChange={()=>update({included:bill.included.map((on,j)=>i===j?!on:on)})}/>}
        {name}
        {bill.custom?field(name,bill.amounts[i],value=>update({amounts:bill.amounts.map((v,j)=>i===j?value:v)})):
          <span>{bill.included[i]?money(results[active].shares[i]):'—'}</span>}
      </label>)}
    </div>
    <div className="gm-receipt">
      <div className="gm-receipt-head">GO money<button onClick={()=>{setBills(examples);setActive(0)}}>{t('Сбросить','Reset')}</button></div>
      <div aria-live="polite">
        {invalid>=0?<div className="gm-warning">{costs[invalid]} · {results[invalid].error}</div>:<>
          <div>{t('Осталось перевести','Left to settle')}</div>
          <strong className="gm-sum">{money(transfers.reduce((n,x)=>n+x.sum,0))}</strong>
          <div className="gm-transfers">
            {transfers.length===0?t('Все в расчёте','All settled'):transfers.map(({from,to,sum})=>
              <div key={from+'-'+to}><span>{names[from]} {ru?'вернёт':'pays'} {ru?['Павлу','Алексею','Олегу'][to]:names[to]}</span><strong>{money(sum)}</strong></div>)}
          </div>
        </>}
      </div>
      <div className="gm-foot">{costs.map((cost,i)=><div key={cost}>{cost}<strong>{money(Number(bills[i].total)*100)}</strong></div>)}</div>
    </div>
  </div>
}

export function GoMoneyCase({ project,language }: { project:Project,language:Language }) {
  const ru = language==='ru'
  const t = (a:string,b:string) => ru?a:b
  const labels = [t('Обзор','Overview'),t('Группа','Group'),t('Чек','Bill'),t('Проверка','Check'),t('Баланс','Balance'),t('Итог','Outcome')]
  const [fixed,fix] = useState(0)
  const [gallery,setGallery] = useState<Shot[]>([])
  const [index,select] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const label = (id:Shot) => shots[id]?.[ru?0:1]
  function photo(id:Shot) {
    return <span className={'gm-glass gm-'+id}><img src={art+id+'.jpg'} alt={label(id)}/></span>
  }
  function phone(id:Shot,group:Shot[]) {
    return <button className="gm-device" aria-label={t('Увеличить — ','Enlarge — ')+label(id)}
      onClick={()=>{setGallery(group);select(group.indexOf(id));dialog.current?.showModal()}}>{photo(id)}</button>
  }
  function pair(a:Shot,b:Shot) {
    return <div className="gm-pair">{[a,b].map(id=><figure key={id}>{phone(id,[a,b])}<figcaption>{label(id)}</figcaption></figure>)}</div>
  }
  function move(delta:number) { select(i=>(i+delta+gallery.length)%gallery.length) }
  return <article className="xp gm">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>GO money<span>.</span> {t('Общие расходы','Shared expenses')}</h1>
      <p>{t('За ужин заплатил я, за такси — Алексей. Олег ужинал с нами, но обратно пошёл пешком. Сколько каждый должен вернуть? Мы с друзьями сделали GO money для таких поездок. Я спроектировал, как записать покупку, разделить чек и позже проверить расчёт.', 'I paid for dinner. Alex covered the taxi. Oleg ate with us but walked back. Who owes what? My friends and I built GO money for trips like this. I designed the flow for recording an expense, splitting the bill and checking the balance later.')}</p>
      <a className="xp-doc" href={figma(project.node)} target="_blank" rel="noreferrer">{t('Макеты в Figma','Designs in Figma')}<Icon name="external" size={16}/></a>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="gm-cover">{phone('history',['history','match'])}</div>
    <section data-chapter className="gm-story">
      <div>
        <small>01 / {labels[1]}</small>
        <h2>{t('В поездке трое, в такси двое','Three on the trip, two in the taxi')}</h2>
        <p>{t('Мы начали с опроса о том, как друзья делят расходы. В прототипе я взялся за случай с такси. Как исключить Олега из одного расчёта, сохранив его в группе?', 'We started with a survey about how friends share expenses. As I worked on the prototype, I had to account for people who sat out one of the group activities.')}</p>
        <p>{t('Я разделил настройку поездки и запись покупки. Друзей и валюту выбираем один раз при создании группы. В каждом чеке уточняем, за кого заплатили. Для ужина отмечаем всех троих, для такси — только нас с Алексеем.', 'I separated trip setup from individual expenses. We choose friends and a currency once, then select who shared each bill. Oleg stays in the group while only Alex and I split the ride.')}</p>
      </div>
      {pair('create','groups')}
    </section>
    <section data-chapter className="gm-story">
      <div>
        <small>02 / {labels[2]}</small>
        <h2>{t('Кто заплатил за ужин?','Who paid for dinner?')}</h2>
        <p>{t('Пока все собираются уходить, я хочу записать ужин и убрать телефон. Поэтому в форме оставил два поля для ввода — название и сумму. Ниже собрал в одну строку, кто платил и за скольких друзей.', 'As everyone gets ready to leave, I want to log dinner and put my phone away. I kept just two text fields, the name and amount. A single line below shows who paid and how many people shared the bill.')}</p>
        <p>{t('За ужин платил я, поэтому оставляю «Вы». Для такси открываю список и выбираю Алексея. Осталось указать, кто ехал с ним.', 'For dinner I leave the payer set to You. For the taxi I open the list and choose Alex. Now I just need to pick who rode with him.')}</p>
      </div>
      {pair('entry','payer')}
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Куда делись ещё 150 ₽?','Where did the other ₽150 go?')}</h2>
      <div className="gm-check">
        <div>
          <p>{t('Вернёмся к ужину. Возьмём чек на 450 ₽. Если делить поровну, с каждого по 150 ₽. Но у меня был ещё и десерт, поэтому я выбираю «По-разному» и ввожу суммы вручную.', 'Back to dinner. The bill is ₽450, or ₽150 each if we split it evenly. I also had dessert, so I choose a custom split and enter each share.')}</p>
          <p>{t('Я добавил проверку прямо в форму. Сравните два варианта и посмотрите, когда становится доступна кнопка «Применить».', 'I added a check inside the form. Compare the two splits to see when Apply becomes available.')}</p>
          <Choices items={[t('По 100 ₽','₽100 each'),t('Учесть десерт','Include dessert')]} value={fixed} change={fix}/>
          <div className="gm-math" aria-live="polite">
            <strong>{fixed?'250':'100'} + 100 + 100 = {fixed?'450':'300'} ₽</strong>
            {fixed?t('Теперь вся сумма распределена. Можно сохранить доли.', 'The shares now cover the bill. We can save the split.') : t('Не хватает 150 ₽. Пока суммы не сойдутся, применить их нельзя.', 'We are ₽150 short. Apply stays disabled until the amounts match.')}
          </div>
        </div>
        {phone(fixed?'match':'error',['error','match'])}
      </div>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <h2>{t('Кто кому переводит деньги?','Who pays whom?')}</h2>
      <p>{t('Алексей должен мне 100 ₽ за ужин, а я ему столько же за такси. Остаётся один перевод от Олега. В калькуляторе выберите «Такси» и добавьте Олега к пассажирам. Как изменится итог?', 'Alex owes me ₽100 for dinner, and I owe him the same for the taxi. Only Oleg needs to send money. Choose Taxi in the calculator and add Oleg as a passenger. How does that change the balance?')}</p>
      <Settlement ru={ru}/>
      <div className="gm-story">
        <div>
          <h3>{t('А если через неделю забыли, за что платили?', 'What if we forget what we paid for?')}</h3>
          <p>{t('Я поставил историю сразу под балансом группы. В ней видно, кто оплатил покупку, а кто вернул деньги. Если сумма вызывает вопросы, можно открыть запись и проверить участников и способ деления.', 'I put the history right below the group balance. It shows who covered a purchase and who paid someone back. Open an entry to check who shared it and how it was split.')}</p>
          <p>{t('На макете группы «Таиланд» у одной из покупок за 2 марта стоит «Ты 250 ₽». В самой записи видно, что Алексей заплатил 500 ₽ за двоих. Олег в этом чеке не участвовал.', 'In the Thailand group, a purchase on 2 March shows that I owe ₽250. The entry reveals that Alex paid ₽500 for two people. Oleg was not on that bill.')}</p>
        </div>
        {pair('history','record')}
      </div>
    </section>
    <section data-chapter className="xp-outcome">
      <small>05 / {labels[5]}</small>
      <h2>{t('Из прототипа — в приложение для друзей','From prototype to an app for our group')}</h2>
      <p>{t('Мы с друзьями собрали интерактивные прототипы, сверстали экраны и провели юзабилити-тестирование. В итоге у нас появилось рабочее приложение для своих поездок.', 'My friends and I built interactive prototypes, implemented the screens and ran usability tests. We ended up with a working app for our own trips.')}</p>
      <p>{t('Вернёмся к поездке вдвоём. Моя доля за такси покрыла долг Алексея за ужин. Олегу осталось вернуть мне 100 ₽ за ужин. Если он захочет проверить сумму, достаточно открыть одну запись в истории группы.', 'When Alex and I share the taxi, my fare cancels out his share of dinner. Oleg only owes me ₽100 for dinner. To check the amount, he can open a single entry in the group history.')}</p>
    </section>
    <a className="xp-next" href="#/projects/iyno"><img src={next} alt="" loading="lazy"/><div>{t('Смотреть следующий кейс','View next case')}<h2>IYNO · {t('Проектирование зданий','Building design')} <Icon name="external"/></h2></div></a>
    <dialog ref={dialog} aria-label={label(gallery[index])} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1)}}>
      {gallery.length>0 && <>
        <header><button aria-label={t('Назад','Previous')} onClick={()=>move(-1)}>←</button>
          <span aria-live="polite">{label(gallery[index])}</span>
          <button aria-label={t('Далее','Next')} onClick={()=>move(1)}>→</button>
          <button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close"/></button>
        </header>
        {photo(gallery[index])}
      </>}
    </dialog>
  </article>
}
