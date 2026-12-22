import { SceneBlock } from './CaseVisual'
import { useEffect, useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Icon } from './Icon'
import tokens from '../assets/x5-themes.png'
import states from '../assets/x5-states.png'
import guide from '../assets/x5-sizes.png'
import next from '../assets/projects/seetoo-booking.webp'
import './case-layout.css'
import './x5-case.css'
import { Chapters, Choices } from './CaseControls'

const nodes = {
  overview:'5169:188728', components:'5895:38663',
  states:'5893:97900', sizes:'5893:97511', themes:'5893:86574',
}

function FigmaLink({node,label,context}:{node:string,label:string,context?:string}) {
  return <a className="xp-figma" href={figma(node)} target="_blank" rel="noopener noreferrer"
    aria-label={context ? label+' · '+context : undefined}>{label}<Icon name="external" size={15}/></a>
}

export function X5Case({ language }: { language: Language }) {
  const t = (ru:string,en:string) => language === 'ru' ? ru : en
  const sources = <div className="xp-sources">
    <FigmaLink node={nodes.overview} label={t('Дизайн-система в Figma','Design system in Figma')}/>
    <FigmaLink node={nodes.components} label={t('Компоненты в Figma','Components in Figma')}/>
  </div>
  const [brand, setBrand] = useState(0)
  const [radius, setRadius] = useState(22)
  const [hierarchy, setHierarchy] = useState(0)
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState([true,false,false])
  const [shipment,setShipment] = useState<'preview'|'loading'|'open'>('preview')
  useEffect(()=>{
    if(shipment!=='loading') return
    const timer=window.setTimeout(()=>setShipment('open'),900)
    return ()=>window.clearTimeout(timer)
  },[shipment])
  const [shared, setShared] = useState(false)
  const [updates, setUpdates] = useState([false,false])
  const chains = [t('Пятёрочка','Pyaterochka'),t('Перекрёсток','Perekrestok'),t('Чижик','Chizhik')]
  const labels = [t('Обзор','Overview'),t('Задача','Challenge'),t('Кнопка','Button'),t('Библиотека','Library'),t('Разработка','Engineering'),t('Команда','Team'),t('Итоги','Results')]
  const fields = [
    [t('Состав','Contents'), t('12 позиций','12 items')],
    [t('Время доставки','Delivery time'), '14:00–16:00'],
    [t('Место приёмки','Receiving point'), t('Ворота № 3','Gate 3')],
  ]
  const steps = [
    [t('Планирование','Planning'),t('На планировании спринта определяем, каким продуктам нужно изменение и что войдёт в релиз.','During sprint planning we identify affected products and scope the release.')],
    [t('Ветка в Figma','Figma branch'),t('Дизайнер создаёт ветку в Figma и готовит новую версию компонента. Команды продолжают работать с текущей.','The designer prepares a new version in a Figma branch while teams use the current one.')],
    [t('Дизайн-ревью','Design review'),t('Проверяем состояния, размеры и поведение компонента в разных темах.','We review states, sizes and behavior across themes.')],
    [t('Разработка','Development'),t('Разработчики реализуют изменения. Вместе сверяем поведение компонента с макетом.','Engineers implement the changes and we compare the behavior with the design.')],
    [t('Релиз','Release'),t('Публикуем обновление. По номеру версии SemVer команды видят, совместимо ли оно с предыдущей версией.','We release the update. Semantic versioning signals compatibility with previous releases.')],
  ]
  const changed = updates.filter(Boolean).length
  const remaining = updates[0] ? 'Android' : 'iOS'
  const complete = updates.every(Boolean)
  const reset = () => setUpdates([false,false])
  const action = t('Продолжить','Continue')
  return <article className="xp x5-case">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>X5<span>.</span> {t('Одна кнопка для трёх сетей','One button, three retail brands')}</h1>
      <p>{t('Если поставить рядом две одинаково яркие кнопки, какую нажмут первой? На примере «Продолжить» покажу, как мы договорились о правилах для «Пятёрочки», «Перекрёстка» и «Чижика» и собрали дизайн-систему для пяти продуктов.', 'When two buttons look equally important, which one do you press first? The Continue button shows how we agreed on rules for Pyaterochka, Perekrestok and Chizhik and built a design system for five products.')}</p>
      <div className="x5-tags">{['Team Lead','B2B','Web','iOS','Android'].map(tag=><span key={tag}>{tag}</span>)}</div>
      {sources}
    </header>
    <Chapters name="X5" labels={labels}/>
    <div className="x5-desk">
      <img src={import.meta.env.BASE_URL+'art/devices/x5.webp'} alt={t('Мокап редактора с вариантами кнопки для трёх сетей','Mockup of the editor with three brand variants')}/>
    </div>
    <div className="xp-stats">{[['5',t('продуктов на одной системе','products on one system')],['−50 %',t('трудозатрат на iOS и Android','development effort on iOS and Android')],[t('4-й','4th'),t('месяц проекта — выпуск MVP','month of the project — MVP launch')],['8',t('человек в команде','team members')]].map(([n,s])=><div key={n}><strong>{n}</strong>{s}</div>)}</div>
    <section data-chapter className="xp-pair">
      <div><small>01 / {labels[1]}</small><h2>{t('Что у трёх сетей общего?','What do the three brands share?')}</h2>
      <p>{t('У каждой сети свой цвет. Но если дизайнер «Чижика» уже разобрался, как показать загрузку после нажатия, зачем коллегам из других сетей решать ту же задачу заново?', 'Each brand has its own colors. But once a designer at Chizhik has worked out how to show a loading state, why should the other teams solve the same problem again?')}</p>
      <p>{t('Я руководил командой из шести дизайнеров и двух редакторов. Мы разделили то, что определяет бренд, и то, что человек ожидает от кнопки в любом продукте. Оформление оставили в темах, а поведение описали один раз в библиотеке.', 'I led six designers and two editors. We put brand styling in themes and documented the behavior people expect from a button once in the shared library.')}</p></div>
      <dl>{[[t('Моя роль','My role'),t('Руководитель команды дизайн-системы','Design system lead')],[labels[5],t('6 дизайнеров и 2 редактора','6 designers and 2 editors')],[t('Платформы','Platforms'),'Web · iOS · Android'],[t('Ответственность','Ownership'),t('Архитектура, развитие команды и релизы','Architecture, team development and releases')]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small><h2>{t('Какое действие главное?', 'Which action comes first?')}</h2>
      <div className="xp-pair">
        <div>
          <p>{t('В руководстве X5 есть пример с двумя кнопками. «Продолжить» ведёт дальше, а «Подробнее» помогает принять решение. Если обе кнопки залить одним цветом, человеку придётся сначала прочесть обе надписи, чтобы понять разницу.', 'The X5 guide pairs two actions. Continue moves the flow forward. Details helps someone decide. Giving both buttons the same emphasis means readers have to compare both labels first.')}</p>
          <p>{t('Выберите «Один акцент», затем смените сеть. Проверьте, какая кнопка первой привлекает внимание.', 'Select “One accent”, then change the brand. Which button catches your eye first?')}</p>
        </div>
        <div className="xp-panel x5-review">
          <Choices items={[t('Два акцента','Two accents'),t('Один акцент','One accent')]} value={hierarchy} change={setHierarchy}/>
          <div className="x5-example" data-brand={brand}>
            <strong>{chains[brand]}</strong>
            <div><b style={{borderRadius:radius}}>{action}</b><b style={{borderRadius:radius}} className={hierarchy?'x5-secondary':''}>{t('Подробнее','Details')}</b></div>
          </div>
          <Choices items={chains} value={brand} change={setBrand}/>
          <div className="x5-note" aria-live="polite">{hierarchy?t('«Подробнее» остаётся рядом, но теперь понятно, как перейти к следующему шагу.', 'Details is still available, while Continue stands out.'):t('В этом варианте обе кнопки спорят за внимание.', 'Both actions compete for attention.')}</div>
          <small>{t('Пример из руководства X5','Example from the X5 guide')}</small>
        </div>
      </div>
      <div className="xp-pair">
        <div><h3>{t('Что можно изменить сразу в трёх сетях?', 'What can change across all three brands?')}</h3>
          <p>{t('Я вынес общие параметры в токены. Токен хранит значение, к которому обращаются компоненты. В этом демо у трёх кнопок один радиус скругления, а цвет каждая берёт из своей темы.', 'I moved shared properties into tokens. A token stores a value that components reference. Here the three buttons share a corner radius and each gets its color from its own theme.')}</p>
          <p>{t('Сдвиньте ползунок. Форма изменится и в примере выше. Обратите внимание на «Чижик» — на жёлтой кнопке текст остаётся тёмным.', 'Move the slider. The example above changes too. Notice how the text stays dark on Chizhik’s yellow button.')}</p>
        </div>
        <div className="xlab">
          <label><span>{t('Скругление кнопки','Corner radius')} <output>{radius} px</output></span>
            <input type="range" min="0" max="22" step="2" value={radius} aria-label={t('Скругление кнопки','Corner radius')} aria-valuetext={radius+' px'} onChange={e=>setRadius(Number(e.target.value))}/>
          </label>
          <div className="xsource">{t('Один радиус для трёх сетей','One radius for three brands')}</div>
          <svg viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0V36M150 0V10Q150 18 140 18H60Q50 18 50 28V36M150 0V10Q150 18 160 18H240Q250 18 250 28V36"/></svg>
          <div className="xbrands">{chains.map((chain,i)=><div data-brand={i} key={chain}><b style={{borderRadius:radius}}>{action}</b>{chain}</div>)}</div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small><h2>{t('Что увидит дизайнер в Figma','Inside the Figma library')}</h2>
      <p>{t('У кнопки есть ещё два похожих на первый взгляд состояния. Пока загружается экран, заглушка занимает место будущей кнопки. Когда человек уже нажал кнопку, индикатор внутри неё показывает, что действие выполняется. Эту разницу мы зафиксировали в библиотеке.', 'Two states are easy to confuse. A skeleton holds the button’s place while a screen loads. After a tap, a spinner inside the button shows that the action is in progress. We captured the distinction in the library.')}</p>
      <Gallery language={language}/>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <div className="xp-pair">
        <div>
          <h2>{t('Что показать при приёмке поставки?', 'What should staff see when a delivery arrives?')}</h2>
          <p>{t('Сотруднику важно знать, когда и куда привезут товар. Теперь эти данные можно добавить в карточку без обновления приложения.', 'Staff need to know when and where a delivery will arrive. We can now add those details without an app update.')}</p>
          <p>{t('Мы с командой внедрили Backend-Driven UI. Сервер задаёт набор и порядок полей, а приложение собирает карточку из компонентов дизайн-системы.', 'My team and I introduced server-driven UI. The server chooses and orders the fields. The app builds the card from our design system components.')}</p>
        </div>
        <div className="xbuilder">
          <div><strong>{t('Поля карточки','Card fields')}</strong>
            <p>{t('Добавьте время доставки и место приёмки. Посмотрите, как меняется карточка.','Enable the delivery time and receiving point to see the card change.')}</p>
            {fields.map(([name],i)=><label key={name}>{name}<input type="checkbox" role="switch" checked={details[i]} onChange={()=>{setShipment('preview');setDetails(old=>old.map((on,j)=>i===j?!on:on))}}/></label>)}
          </div>
          <span aria-hidden="true"><Icon name="forward"/></span>
          <div><strong>{t('Что видит сотрудник','Employee view')}</strong>
            <div className="xshipment" data-brand={0} aria-live="polite">
              <span>{chains[0]}</span>
              <strong>{t('Новая поставка','New shipment')}</strong>
              {!details.some(Boolean)&&shipment!=='open'&&<span>{t('Включите нужные поля или откройте детали поставки.', 'Select fields or open the shipment for details.')}</span>}
              {shipment==='open'&&<span>{t('Детали поставки','Shipment details')}</span>}
              {fields.map(([name,value],i)=>(shipment==='open'||details[i])&&<span key={name}>{name}<strong>{value}</strong></span>)}
              <button disabled={shipment==='loading'} style={{borderRadius:radius}}
                onClick={()=>setShipment(shipment==='open'?'preview':'loading')}>
                {shipment==='open'?t('К карточке','Back to preview'):shipment==='loading'?t('Загрузка…','Loading…'):t('Открыть','Open')}
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="xp-pair">
        <div>
          <h2>{t('Одна правка для iOS и Android','One change for iOS and Android')}</h2>
          <p>{t('Даже скругление кнопки приходилось менять дважды. Мы с разработчиками перешли на Kotlin и объединили код для обеих платформ. Трудозатраты на разработку сократились вдвое.', 'Even changing the corner radius meant editing two versions. We moved both platforms to a shared Kotlin codebase and cut development effort in half.')}</p>
        </div>
        <div className="xcompare">
          <Choices items={[t('Раздельный код','Separate code'),t('Общий код','Shared code')]} value={Number(shared)}
            change={i=>{if(Boolean(i)!==shared){setShared(Boolean(i));reset()}}}/>
          <p>{shared ? t('Обновите обе платформы одной кнопкой.', 'Update both platforms with a single button.') : t('Обновите iOS и сравните углы кнопок. Затем выберите «Общий код».', 'Update iOS and compare the button corners. Then select Shared code.')}</p>
          <div className="xversions">{['iOS','Android'].map((os,i)=><div key={os} className={updates[i]?'updated':''}>
            <strong>{os}</strong>
            <div className="x5-specimen"><b>{action}</b></div>
            <div className="x5-version">{updates[i]?'v1.1 · 22 px':'v1.0 · 4 px'}</div>
            {!shared&&<button disabled={updates[i]} aria-label={t('Обновить ','Update ')+os} onClick={()=>setUpdates(old=>old.map((v,j)=>j===i||v))}>
              {updates[i]?t('Обновлено','Updated'):t('Обновить','Update')}
            </button>}
          </div>)}</div>
          {shared&&<button disabled={complete} onClick={()=>setUpdates([true,true])}>{complete?t('Обе платформы обновлены','Both platforms updated'):t('Обновить обе платформы','Update both platforms')}</button>}
          <div className="xsummary"><div role="status">
            <strong>{t('Обновлено платформ','Platforms updated')} · {changed} / 2</strong>
            <div>{complete
              ?shared?t('Одна правка для обеих платформ.','One change applied to both platforms.'):t('Две правки. Теперь выберите «Общий код».','Two changes. Try shared code next.')
              :shared?t('Одно нажатие изменит обе кнопки.','One click changes both buttons.')
              :changed?t('Осталось обновить ','Still to update — ')+remaining+'.':t('Выберите iOS или Android.','Start with iOS or Android.')}</div>
          </div><button onClick={reset}>{t('Сбросить','Reset')}</button></div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>05 / {labels[5]}</small><h2>{t('Кто отвечает за следующую версию?', 'Who owns the next version?')}</h2>
      <SceneBlock id="x5" language={language}>
        <p>{t('Когда одной библиотекой пользуются пять продуктов, изменение кнопки касается сразу нескольких команд. Я распределил ответственность за компоненты между дизайнерами и ввёл спринты. Вместе с разработчиками и продакт-менеджерами расставлял приоритеты, а для системы составил план на два года.', 'With five products using the library, changing a button affects multiple teams. I assigned component owners, introduced sprints, prioritized work with engineering and product managers and drew up a two-year roadmap.')}</p>
        <p>{t('На ревью мы возвращались к конкретному экрану. Если на нём две яркие кнопки, какое действие мы хотим выделить? Мне было важно, чтобы дизайнер мог объяснить свой выбор и применить правило в другом продукте.', 'In reviews we returned to the screen. If two buttons compete, which action should stand out? I wanted designers to explain their choices and apply the rule to another product.')}</p>
      </SceneBlock>
      <h3>{t('Как изменение проходит проверку','How a component ships')}</h3>
      <p>{t('Чтобы продуктовые команды понимали, когда можно брать новую версию, я ввёл единый порядок проверки и выпуска.','I introduced a consistent review and release process so teams know when a new version is ready.')}</p>
      <div className="xroute">
        <ol>{steps.map(([name],i)=><li key={name} className={i<step?'passed':''}>
          <button aria-current={i===step?'step':undefined} onClick={()=>setStep(i)}><span>{i<step?<Icon name="check"/>:'0'+(i+1)}</span>{name}</button>
        </li>)}</ol>
        <div className="xroute-detail">
          <div aria-live="polite"><strong>{step+1} / {steps.length} · {steps[step][0]}</strong><p>{steps[step][1]}</p></div>
          <div className="x5-route-buttons">
          <button disabled={step===0} aria-label={t('Предыдущий этап','Previous stage')} onClick={()=>setStep(step-1)}><Icon name="back"/></button>
          <button onClick={()=>setStep((step+1)%steps.length)}>{step===steps.length-1?t('Сначала ↺','Restart ↺'):<>{steps[(step+1)%steps.length][0]} <Icon name="forward"/></>}</button></div>
        </div>
      </div>
      <div className="xp-pair x5-people">
        <div><h3>{t('Как росла команда','Growing the team')}</h3>
        <div className="xp-team">{[[3,t('старших дизайнера','senior designers')],[3,t('дизайнера уровня Middle','mid-level designers')],[2,t('редактора','editors')]].map(([n,label])=><div key={label}><strong>{n}</strong>{label}</div>)}</div></div>
        <p>{t('Я выстроил адаптацию новичков и учил коллег работать с библиотекой в Figma. С каждым дизайнером мы составляли план развития, разбирали задачи и выбирали следующий навык. За время проекта один дизайнер вырос до уровня Middle, другой — до Senior.', 'I set up onboarding and taught colleagues to use the Figma library. Each designer and I made a development plan, reviewed assignments and chose the next skill to work on. One designer progressed to mid-level and another to senior.')}</p>
      </div>
    </section>
    <section data-chapter className="xp-outcome"><small>06 / {labels[6]}</small>
      <h2>{t('На четвёртом месяце мы выпустили MVP','MVP in production in month four')}</h2>
      <p>{t('Теперь дизайнер выбирает тему сети и получает кнопку с готовыми состояниями. Так работает общая библиотека для трёх сетей и двух внутренних продуктов X5. После перехода на общий код трудозатраты на разработку для iOS и Android сократились вдвое.','Three chains and two internal products share a foundation. Teams follow one release process and each brand keeps its familiar look. The measurable business result was a 50% reduction in mobile development effort.')}</p>
      <h3>{t('Что бы я сделал иначе','What I’d change')}</h3><p>{t('С первого спринта я бы отслеживал, сколько времени проходит от релиза компонента до его появления в каждом продукте. Так было бы видно, где командам нужна помощь с переходом.','From the first sprint, I’d track how long it takes each product to adopt a component after release. That would show where teams need migration support.')}</p>
    </section>
    <a className="xp-next" href="#/projects/seetoo"><img src={next} alt="" loading="lazy"/><div>
      <h2>SeeToo · {t('Как бронь становится счётом','From reservation to bill')}</h2>
      <span>{t('Смотреть следующий кейс','View next case')} <Icon name="forward" size={20}/></span>
    </div></a>
  </article>
}
function Gallery({language}:{language:Language}) {
  const ru=language==='ru'
  const dialog=useRef<HTMLDialogElement>(null)
  const [index, setIndex]=useState(0)
  const slides = [
    {src:states,node:nodes.states,title:ru?'Шесть состояний':'Six states',note:ru?'Сравните два последних варианта. Индикатор появляется после нажатия, заглушка — до загрузки интерфейса.':'Compare the last two variants. A spinner follows a tap. A skeleton appears before the interface loads.'},
    {src:tokens,node:nodes.themes,title:ru?'Цвета и темы':'Colors and themes',note:ru?'В столбцах показаны темы. В первой строке сравните цвет основной кнопки и цвет надписи на ней.':'Each column is a theme. Compare the primary fill and label colors in the first row.'},
    {src:guide,node:nodes.sizes,title:ru?'Правила применения':'Usage guide',note:ru?'В разделе «Примеры использования» видно, как расставлять акценты, если на экране два действия.':'The usage examples show how to give one of two actions more emphasis.'},
  ]
  const current=slides[index]
  function show(i:number) {
    setIndex((i+slides.length)%slides.length)
    dialog.current?.showModal()
    dialog.current?.scrollTo(0,0)
  }
  return <div className="x5-originals">
    {slides.map(({src,title},i)=><button key={src} onClick={()=>show(i)}>
      <span><img src={src} loading="lazy" alt=""/></span>
      <strong>{title} <Icon name="plus" size={18}/></strong>
    </button>)}
    <dialog ref={dialog} aria-label={current.title} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}
      onKeyDown={e=>{if(e.key==='ArrowRight')show(index+1);if(e.key==='ArrowLeft')show(index-1)}}>
      <div>
        <div className="x5-tools">
          <button onClick={()=>show(index-1)} aria-label={ru?'Назад':'Previous'}><Icon name="back"/></button>
          {index+1} / {slides.length}
          <button onClick={()=>show(index+1)} aria-label={ru?'Вперёд':'Next'}><Icon name="forward"/></button>
          <button onClick={()=>dialog.current?.close()} aria-label={ru?'Закрыть':'Close'}><Icon name="close"/></button>
        </div>
        <h3 aria-live="polite">{current.title}</h3>
        <p>{current.note}</p>
        <FigmaLink node={current.node} label={ru?'Открыть в Figma':'View in Figma'}/>
        <img src={current.src} alt={current.title}/>
      </div>
    </dialog>
  </div>
}
