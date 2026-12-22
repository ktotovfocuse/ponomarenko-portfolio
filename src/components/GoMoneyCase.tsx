import { SceneBlock } from './CaseVisual'
import { useRef, useState } from 'react'
import { figma, type Language, type Project } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import './case-layout.css'
import './go-money.css'

const initial = { total:'450', payer:0, equal:true, included:[true,true,true], amounts:['250','100','100'] }

type Screen = 'entry' | 'payer' | 'split' | 'record' | 'group'
const people = ['Павел','Алексей Фирсаев','Олег Устинов']

function Bill({ language, preview }: { language: Language, preview?:Screen }) {
  const t = (ru:string,en:string) => language === 'ru' ? ru : en
  const names = language==='ru' ? people : ['Pavel','Alex Firsaev','Oleg Ustinov']
  const short = [t('Вы','You'),t('Алексей','Alex'),t('Олег','Oleg')]
  const [bill,setBill] = useState({...initial,equal:preview!=='split'})
  const [title,setTitle] = useState<string|null>(null)
  const [screen,show] = useState<Screen>(preview || 'split')
  const name = title ?? t('Ужин','Dinner')
  const { total,payer,equal,included,amounts } = bill
  const count = included.filter(Boolean).length
  const cents = Number(total)*100
  const money = (value:number) => (value/100).toLocaleString(language === 'ru' ? 'ru-RU' : 'en-US') + ' ₽'
  // Distribute spare kopecks in list order.
  const shares = included.map((on,i) => {
    if (!equal) return Number(amounts[i])*100
    if (!on) return 0
    const rank = included.slice(0,i).filter(Boolean).length
    return Math.floor(cents/count) + Number(rank < cents%count)
  })
  const diff = cents - shares.reduce((a,b)=>a+b,0)
  const members = names.filter((_,i)=>equal ? included[i] : shares[i]>0)
  const transfers = shares.map((sum,i)=>i===payer ? 0 : sum)
  const error = !cents ? t('Введите сумму чека','Enter the bill total') : diff ?
    (diff>0?t('Осталось распределить ','Still to split '):t('Сверх суммы чека ','Over the bill total by '))+money(Math.abs(diff)) : ''
  const field = (label:string,value:string,update:(s:string)=>void) =>
    <label className="gm-field">{label}<input inputMode="numeric" value={value} placeholder="0"
      onFocus={e=>e.currentTarget.select()} onChange={e=>{ if (/^\d{0,6}$/.test(e.target.value)) update(e.target.value) }}/></label>
  const modes = [t('Поровну','Equally'),t('По-разному','Custom')]
  const titles = { entry:t('Новая запись','New entry'), payer:t('Кто платил?','Who paid?'), split:t('Как заплатили','How to split'), record:t('Запись','Entry'), group:t('Таиланд','Thailand') }
  const action = (label:string,next:Screen,disabled=false) =>
    <button className="gm-primary" disabled={disabled} onClick={()=>show(next)}>{label}</button>
  const phone = <div className="gm-phone">
    <div className="gm-status" aria-hidden="true">9:41<svg width="66" height="14" viewBox="0 0 66 14" fill="currentColor">
      <path d="M0 12V8h3v4zm4 0V6h3v6zm4 0V4h3v8zm4 0V2h3v10zM20 5Q28 -2 36 5L34 7Q28 2 22 7ZM23 8Q28 3 33 8L31 10Q28 7 25 10ZM26 11Q28 9 30 11L28 13Z"/>
      <rect x="41" y="2" width="22" height="10" rx="3" fill="none" stroke="currentColor"/><rect x="42.5" y="3.5" width="19" height="7" rx="2"/><path d="M65 5v4" stroke="currentColor"/>
    </svg></div>
    <div className={'gm-title gm-'+screen}>
      {screen!=='entry' && <button aria-label={t('Назад','Back')} onClick={()=>show('entry')}>‹</button>}
      {titles[screen]}
    </div>
    {screen==='entry' && <>
      <label className="gm-field">{t('Имя записи','Entry name')}<input maxLength={32} value={name} onChange={e=>setTitle(e.target.value)}/></label>
      {field(t('Сумма','Amount'),total,s=>setBill({...bill,total:s}))}
      <div className="gm-edit">{t('Платили','Paid by')} <button onClick={()=>show('payer')}>{short[payer]}</button> {t('за','for')} <button aria-label={t('Разделить чек','Split bill')} onClick={()=>show('split')}>{members.length}</button> {t(members.length===1?'человека':'человек',members.length===1?'person':'people')}</div>
      {error && <button className="gm-error" onClick={()=>show('split')}>{error} <Icon name="forward"/></button>}
      {action(t('Создать запись','Create entry'),'record',!!error || !name.trim())}
    </>}
    {screen==='payer' && <>
      {names.map((person,i)=><label className="gm-line" key={i}>{i?person:short[0]}
        <input type="radio" name={preview?undefined:'gm-payer'} checked={payer===i} onChange={()=>setBill({...bill,payer:i})}/>
      </label>)}
      {action(t('Применить','Apply'),'entry')}
    </>}
    {screen==='split' && <>
      <div className="gm-modes">{modes.map((mode,i)=>
        <button key={i} aria-pressed={equal===(i===0)} onClick={()=>setBill({...bill,equal:i===0})}>{mode}</button>)}</div>
      <strong>{t('Общая сумма','Total')} <em>{money(cents)}</em></strong>
      <div className="gm-hint" aria-live="polite">{error ? <span className="gm-error">{error}</span> : equal ?
        <>{t('На одного приходится','Per person')} <em>{cents%count?'≈ ':''}{money(Math.round(cents/count))}</em></> : <em>{t('Суммы совпадают','Amounts match')}</em>}</div>
      {equal ? <>
        <strong>{t('Кого включить в чек?','Who shares this bill?')}</strong>
        {names.map((person,i)=><label className="gm-line" key={i}>{i?person:t('За себя','Myself')}
          <input type="checkbox" checked={included[i]} disabled={included[i] && count===1}
            onChange={()=>setBill({...bill,included:included.map((on,j)=>i===j?!on:on)})}/></label>)}
      </> : names.map((person,i)=><div key={i}>{field(person,amounts[i],s=>setBill({...bill,amounts:amounts.map((v,j)=>i===j?s:v)}))}</div>)}
      {action(t('Применить','Apply'),'entry',!!error)}
    </>}
    {screen==='record' && <>
      {[[t('Имя записи','Entry name'),name],[titles.payer,names[payer]],[t('За кого платили?','Who shared?'),members.map(n=>n.split(' ')[0]).join(', ')],
        [t('Сколько заплачено?','Total paid'),money(cents)],[titles.split,modes[Number(!equal)]],
        [payer===0?t('Вам должны','You are owed'):t('Вы должны','You owe'),money(payer===0?cents-shares[0]:shares[0])]].map(([label,value])=>
        <div className="gm-detail" key={label}><span>{label}</span>{value}</div>)}
      {!preview && action(t('Редактировать','Edit'),'entry')}
    </>}
    {screen==='group' && <>
      <div>Вам должны <em>50 ₽</em></div>
      <div className="gm-tags"><span>Всего</span><span>Списать долг</span><span>Баланс</span></div>
      <div className="gm-line"><div className="gm-detail">Олег вернул 150 ₽<span>3 марта</span></div></div>
      <div className="gm-line"><div className="gm-detail">Такси<span>2 марта, Алексей платил</span></div><span className="gm-error">Вы 100 ₽</span></div>
      <div className="gm-line"><div className="gm-detail">Ужин<span>2 марта, я платил</span></div><em>Вам 300 ₽</em></div>
      {action('Добавить запись','entry')}
    </>}
    {preview==='split' && <div className="gm-pad">{['1','2','3','4','5','6','7','8','9','','0','⌫'].map(key=><span key={key}>{key}</span>)}</div>}
    {preview && (screen==='group'||screen==='record') && <div className="gm-tabs"><span>▦<br/>Группы</span><span><Icon name="team" size={14}/><br/>Друзья</span><span>●<br/>Профиль</span></div>}
  </div>
  if (preview) return phone
  return <div className="gm-demo">
    <div className="gm-controls">
      <div className="gm-steps">{(['entry','payer','split'] as const).map((step,i)=>
        <button key={step} aria-pressed={screen===step} onClick={()=>show(step)}><span>0{i+1}</span>{[t('Сумма чека','Bill amount'),titles.payer,t('Доли участников','Split bill')][i]}</button>)}</div>
      <div className="gm-receipt" aria-live="polite" aria-atomic="true">
        <h3>{t('Кому и сколько вернуть','Who owes whom')}</h3>
        {error || (transfers.some(Boolean) ? transfers.map((sum,i)=>sum>0 && <div className="gm-line" key={i}>
          <span>{short[i]} → {language==='ru'?['вам','Алексею','Олегу'][payer]:short[payer]}</span><strong>{money(sum)}</strong>
        </div>) : t('Никто никому не должен','All settled'))}
      </div>
      <button className="gm-reset" onClick={()=>{setBill(initial);setTitle(null);show('split')}}>{t('Сбросить','Reset')}</button>
    </div>
    {phone}
  </div>
}

function Screens({language}:{language:Language}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index,select] = useState(0)
  const screens = ['group','payer','split','record'] as const
  const labels = language==='ru'?['История группы','Кто платил','Свои суммы','Запись']:['Group history','Payer','Custom shares','Entry']
  const view = (i:number) => <div className="gm-frame" inert aria-hidden="true"><Bill key={screens[i]} language="ru" preview={screens[i]}/></div>
  return <>
    <div className="gm-gallery">{labels.map((label,i)=><div key={i}>
      {view(i)}<button onClick={()=>{select(i);dialog.current?.showModal()}}>{label}<Icon name="external"/></button>
    </div>)}</div>
    <dialog ref={dialog} className="gm-dialog" aria-label={labels[index]} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft')select((index+(e.key==='ArrowRight'?1:3))%4)}}>
      <div>
        <div className="gm-bar">
          <button aria-label={language==='ru'?'Назад':'Previous'} onClick={()=>select((index+3)%4)}>‹</button>
          {labels[index]}
          <button aria-label={language==='ru'?'Далее':'Next'} onClick={()=>select((index+1)%4)}>›</button>
          <button aria-label={language==='ru'?'Закрыть':'Close'} onClick={()=>dialog.current?.close()}><Icon name="close" size={20}/></button>
        </div>
        {view(index)}
      </div>
    </dialog>
  </>
}

export function GoMoneyCase({ project,language }: { project:Project,language:Language }) {
  const t = (ru:string,en:string) => language === 'ru' ? ru : en
  const labels = [t('Обзор','Overview'),t('Задача','Problem'),t('Чек','Bill'),t('Баланс','Balance'),t('Макеты','Screens'),t('Итог','Outcome')]
  const link = <a className="xp-doc" href={figma(project.node)} target="_blank" rel="noreferrer">{t('Макеты в Figma','Designs in Figma')}<Icon name="external" size={16}/></a>
  return <article className="xp gm">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>GO money<span>.</span> {t('Общие расходы','Shared expenses')}</h1>
      <p>{t('Мы с друзьями сделали свой аналог Tricount. Хотели, чтобы после совместной поездки каждый мог открыть приложение и понять, сколько он должен и за что.','My friends and I built our own alternative to Tricount. After a trip, we wanted everyone to be able to see what they owed and why.')}</p>
      {link}
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="gm-cover"><strong>GO money</strong></div>
    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('В поездке трое, а в такси ехали двое','Three on the trip. Two in the taxi.')}</h2>
      <SceneBlock id="go-money" language={language}>
      <p>{t('Мы начали с опроса о совместных расходах. Когда перешли к прототипам, я сосредоточился на том, как добавить трату, если в ней участвовала только часть компании.','We started with a survey about shared expenses. When we moved on to prototyping, I focused on how to record an expense that involved only part of the group.')}</p>
      <p>{t('Представьте, что вы оплатили ужин за всех, а на обратном пути Алексей вызвал такси только для вас двоих. Если сложить оба чека и разделить на троих, Олег заплатит за поездку, в которой не участвовал.','You bought dinner for everyone. Later, Alex paid for a taxi for the two of you. Splitting both bills three ways would charge Oleg for a ride he never took.')}</p>
      <p>{t('Поэтому я разделил два решения. В группу добавляешь всех, кто едет в отпуск. А для каждого чека отдельно выбираешь, кто заплатил и за кого.','I separated two decisions. Everyone travelling together joins the group. For each bill, you pick who paid and who shared that expense.')}</p>
      </SceneBlock>
    </section>
    <section data-chapter>
      <small>02 / {t('Интерактивный пример','Interactive example')}</small>
      <h2>{t('Как разделить один чек?','How do you split a bill?')}</h2>
      <p>{t('Уберите Олега из расчёта или смените плательщика. Если у каждого свой заказ, выберите «По-разному» и введите суммы в целых рублях.','Uncheck Oleg or change who paid. If everyone ordered separately, choose Custom and enter each share in whole rubles.')}</p>
      <Bill language={language}/>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Откуда взялась эта сумма?','How did we get this balance?')}</h2>
      <p>{t('Допустим, Алексей должен вам 150 ₽ за ужин, а вы ему 100 ₽ за такси. Осталось вернуть всего 50 ₽. На экране группы сразу виден баланс. Под ним идёт история, в которой покупки и возвраты денег отмечены разными значками.','Suppose Alex owes you ₽150 for dinner and you owe him ₽100 for the cab. He only needs to send you ₽50. The group balance sits above a timeline with distinct icons for purchases and repayments.')}</p>
      <div className="cv-ledger">{[[t('Ужин','Dinner'),'+150 ₽'],[t('Такси','Taxi'),'−100 ₽'],[t('Алексей вернёт','Alexey owes you'),'50 ₽']].map(([label,sum])=><div key={label}>{label}<strong>{sum}</strong></div>)}</div>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <h2>{t('От группы до отдельного чека','From group history to a single bill')}</h2>
      <Screens language={language}/>
      {link}
    </section>
    <section data-chapter className="xp-outcome">
      <small>05 / {labels[5]}</small>
      <h2>{t('От прототипа до приложения для своих','From prototype to an app for our group')}</h2>
      <p>{t('Мы подготовили интерактивные прототипы, сверстали экраны и провели юзабилити-тестирование. В итоге у нас появилось рабочее приложение, которым мы могли пользоваться сами.','We made interactive prototypes, implemented the screens and ran usability tests. We ended up with a working app for our own group.')}</p>
      <p>{t('Самым интересным для меня было связать два момента. За столом хочется быстро записать, кто заплатил. А через неделю, когда друзья возвращают деньги, важно вспомнить, откуда взялась сумма. Поэтому в GO money из истории группы можно вернуться к конкретному чеку.','The most interesting part for me was connecting two moments. At dinner you want to quickly record who paid. A week later, when everyone settles up, you want to see where the number came from. That’s why you can go back to any bill from the group history.')}</p>
      {link}
    </section>
  </article>
}
