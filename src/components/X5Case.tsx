import { useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Icon } from './Icon'
import tokens from '../assets/x5-button-tokens.png'
import next from '../assets/projects/seetoo-booking.webp'
import './case-layout.css'
import { Chapters, Choices } from './CaseControls'

const nodes = {
  overview:'5169:188728', components:'5895:38663', guide:'5184:202322',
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
  const [radius, setRadius] = useState(10)
  const [step, setStep] = useState(0)
  const [details, setDetails] = useState([true,false,false])
  const [shared, setShared] = useState(false)
  const [updates, setUpdates] = useState([false,false])
  const chains = [t('Пятёрочка','Pyaterochka'),t('Перекрёсток','Perekrestok'),t('Чижик','Chizhik')]
  const labels = [t('Обзор','Overview'),t('Задача','Challenge'),t('Решения','Decisions'),t('Макеты','Gallery'),t('Команда','Team'),t('Итоги','Results')]
  const fields = [
    [t('Состав','Contents'), t('12 позиций','12 items')],
    [t('Время доставки','Delivery time'), '14:00 – 16:00'],
    [t('Место приёмки','Receiving point'), t('Ворота № 3','Gate 3')],
  ]
  const steps = [
    [t('Планирование','Planning'),t('На планировании спринта определяем, каким продуктам нужно изменение и что войдёт в релиз.','During sprint planning we identify affected products and scope the release.')],
    [t('Ветка','Branch'),t('Дизайнер создаёт ветку в Figma и готовит новую версию компонента. Команды продолжают работать с текущей.','The designer prepares a new version in a Figma branch while teams use the current one.')],
    [t('Дизайн-ревью','Design review'),t('Проверяем состояния, размеры и поведение компонента в разных темах.','We review states, sizes and behavior across themes.')],
    [t('Разработка','Development'),t('Разработчики реализуют изменения. Вместе сверяем поведение компонента с макетом.','Engineers implement the changes and we compare the behavior with the design.')],
    [t('Релиз','Release'),t('Публикуем обновление. По номеру версии SemVer команды видят, совместимо ли оно с предыдущей версией.','We release the update. Semantic versioning signals compatibility with previous releases.')],
  ]
  const updateLabel = t('Обновить','Update')
  const complete = updates.every(Boolean)
  const reset = () => setUpdates([false,false])
  const action = t('Продолжить','Continue')
  return <article className="xp">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>X5<span>.</span> {t('Дизайн-система для пяти продуктов','A design system for five products')}</h1>
      <p>{t('Перевёл продукты трёх торговых сетей на единую библиотеку. Её компоненты используют ещё два внутренних продукта X5.','I moved three retail products to one library. Two internal X5 products also use its components.')}</p>
      <div className="x5-tags">{['Team Lead','B2B','Web','iOS','Android'].map(tag=><span key={tag}>{tag}</span>)}</div>
      {sources}
    </header>
    <Chapters name="X5" labels={labels}/>
    <div className="xp-hero">
      {chains.map((chain,i)=><div key={chain} data-brand={i}><strong>{chain}</strong><span>Button / Primary</span><b>{action} →</b><b>{action} →</b><b>{action} →</b></div>)}
    </div>
    <div className="xp-stats">{[['5',t('продуктов на одной системе','products on one system')],['−50%',t('трудозатрат на iOS и Android','development effort on iOS and Android')],[t('4-й','4th'),t('месяц проекта — выпуск MVP','month of the project — MVP launch')],['8',t('человек в команде','team members')]].map(([n,s])=><div key={n}><strong>{n}</strong>{s}</div>)}</div>
    <section data-chapter className="xp-pair">
      <div><small>01 / {labels[1]}</small><h2>{t('Как обновлять три продукта вместе?','How do we update three products together?')}</h2>
      <p>{t('У «Пятёрочки», «Перекрёстка» и «Чижика» своё оформление. Нужно было сохранить узнаваемость каждой сети и дать командам общий способ проектировать, проверять и выпускать компоненты.','Pyaterochka, Perekrestok and Chizhik each have their own visual identity. We needed to preserve each brand and give teams a shared way to design, review and release components.')}</p></div>
      <dl>{[[t('Моя роль','My role'),t('Руководитель команды дизайн-системы','Design system lead')],[labels[4],t('6 дизайнеров и 2 редактора','6 designers and 2 editors')],[t('Платформы','Platforms'),'Web · iOS · Android'],[t('Ответственность','Ownership'),t('Архитектура, развитие команды и релизы','Architecture, team development and releases')]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small><h2>{t('От токена до релиза','From token to release')}</h2>
      <p>{t('Ниже — интерактивные примеры принципов системы. Данные и экраны условные.','Explore the system principles below. Screens and data are illustrative.')}</p>
      <div className="xp-pair">
        <div><h3>{t('Одна библиотека','One library')}</h3>
          <p>{t('Я вынес общие параметры компонентов в дизайн-токены. Например, один токен задаёт скругление кнопок во всех трёх сетях. Передвиньте ползунок и посмотрите, как меняется форма, а цвета брендов остаются прежними.','I moved shared component properties into design tokens. One token controls the corner radius across brands. Move the slider to change the shape while keeping each brand’s color.')}</p>
          <FigmaLink node={nodes.components} label={t('Библиотека компонентов в Figma','Component library in Figma')}/>
        </div>
        <div className="xlab">
          <label><span>{t('Скругление кнопки','Corner radius')} <output>{radius} px</output></span>
            <input type="range" min="0" max="22" value={radius} aria-label={t('Скругление кнопки','Corner radius')} aria-valuetext={radius+' px'} onChange={e=>setRadius(Number(e.target.value))}/>
          </label>
          <div className="xsource"><Icon name="layers"/>{t('Общая кнопка','Shared button')}</div>
          <svg viewBox="0 0 300 36" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0V36M150 0V10Q150 18 140 18H60Q50 18 50 28V36M150 0V10Q150 18 160 18H240Q250 18 250 28V36"/></svg>
          <div className="xbrands">{chains.map((chain,i)=><div data-brand={i} key={chain}><b style={{borderRadius:radius}}>{t('Далее','Next')}</b>{chain}</div>)}</div>
        </div>
      </div>
      <div className="xp-pair">
        <div><h3>{t('Три темы одной кнопки','Three themes, one button')}</h3><p>{t('При смене сети меняются акценты интерфейса. Размеры, состояния и логика остаются общими. Так команда может проверить поведение сразу для всех трёх продуктов.','Switching brands changes the accents. Shared dimensions, states and logic let the team review behavior across all three products.')}</p>
          <FigmaLink node={nodes.themes} label={t('Темы и токены в Figma','Themes and tokens in Figma')}/>
        </div>
        <div className="xp-panel" data-brand={brand}>
          <Choices items={chains} value={brand} change={setBrand}/>
          <div className="xp-sample" aria-live="polite"><strong>{chains[brand]}</strong><span>Button / Primary · 52 px</span><b>{action} →</b></div>
        </div>
      </div>
      <div className="xp-pair">
        <div><h3>{t('Как сервер собирает экран','How the server defines a screen')}</h3>
          <p>{t('Вместе с командой я начал развивать платформу Backend-Driven UI (BDUI) и внедрять её в мобильные приложения. Сервер определяет, какие блоки показать и в каком порядке. Приложение отображает их с помощью компонентов дизайн-системы.','My team and I began developing the Backend-Driven UI (BDUI) platform and introducing it into our mobile apps. The server specifies which blocks to show and in what order. The app renders them using design system components.')}</p>
          <p>{t('Выберите на сервере, какие данные о поставке увидит сотрудник в приложении.','Choose which shipment details the server sends to the employee’s app.')}</p>
        </div>
        <div className="xbuilder">
          <div><strong>{t('На сервере','Server settings')}</strong>
            {fields.map(([name],i)=><label key={name}>{name}<input type="checkbox" role="switch" checked={details[i]} onChange={()=>setDetails(old=>old.map((on,j)=>i===j?!on:on))}/></label>)}
          </div>
          <span aria-hidden="true"><Icon name="forward"/></span>
          <div><strong>{t('В приложении','In the app')}</strong>
            <div className="xshipment" aria-live="polite">
              <strong>{t('Новая поставка','New shipment')}</strong>
              {fields.map(([name,value],i)=>details[i]&&<span key={name}>{name}<strong>{value}</strong></span>)}
              <b>{t('Открыть','Open')}</b>
            </div>
          </div>
        </div>
      </div>
      <div className="xp-pair">
        <div><h3>{t('Общая кодовая база','Shared codebase')}</h3>
          <p>{t('Вместе с разработчиками мы перешли на общую кодовую базу Kotlin для iOS и Android. Трудозатраты на разработку для двух платформ сократились вдвое.','Together with developers we moved to a shared Kotlin codebase for iOS and Android. This halved development effort across both platforms.')}</p>
          <p>{t('Попробуйте обновить компонент на обеих платформах. Сначала по отдельности, затем через общую библиотеку.','Try updating a component on both platforms. First separately, then through the shared library.')}</p>
        </div>
        <div className="xcompare">
          <label>{t('Общий код на Kotlin','Shared Kotlin code')}<input type="checkbox" role="switch" checked={shared} onChange={()=>{setShared(!shared);reset()}}/></label>
          <div className="xversions" aria-live="polite">{['iOS','Android'].map((os,i)=><div key={os}>
            <strong>{os}</strong><span className={updates[i]?'updated':''}>{updates[i]?'✓ v1.1':'v1.0'}</span>
            {!shared&&<button disabled={updates[i]} onClick={()=>setUpdates(old=>old.map((v,j)=>j===i||v))}>{updates[i]?t('Готово','Done'):updateLabel+' '+os}</button>}
          </div>)}</div>
          {shared&&<button disabled={complete} onClick={()=>setUpdates([true,true])}>{complete?t('Готово','Done'):t('Обновить обе платформы','Update both platforms')}</button>}
          <div className="xsummary"><span aria-live="polite">{complete?t('Версии совпадают','Versions match'):shared?t('Одно изменение для двух платформ','One change for both platforms'):t('У каждой платформы своя версия','Separate versions per platform')}</span>
            <button onClick={reset}>{t('Сбросить','Reset')}</button></div>
        </div>
      </div>
      <h3>{t('Как выпускаем компонент','How a component ships')}</h3>
      <p>{t('Чтобы продуктовые команды понимали, когда можно брать новую версию, я ввёл единый порядок проверки и выпуска.','I introduced a consistent review and release process so teams know when a new version is ready.')}</p>
      <div className="xroute">
        <ol>{steps.map(([name],i)=><li key={name} className={i<step?'passed':''}>
          <button aria-current={i===step?'step':undefined} onClick={()=>setStep(i)}><span>{i<step?<Icon name="check"/>:'0'+(i+1)}</span>{name}</button>
        </li>)}</ol>
        <div className="xroute-detail">
          <div aria-live="polite"><strong>{step+1} / {steps.length} · {steps[step][0]}</strong><p>{steps[step][1]}</p></div>
          <button onClick={()=>setStep((step+1)%steps.length)}>{step===steps.length-1?t('Сначала ↺','Restart ↺'):<>{t('Дальше','Next')} <Icon name="forward"/></>}</button>
        </div>
      </div>
      <FigmaLink node={nodes.guide} label={t('Как проверить источник компонента в Figma','How to check the component source in Figma')}/>
    </section>
    <section data-chapter><small>03 / {labels[3]}</small><h2>{t('Кнопка в деталях','Anatomy of a button')}</h2>
      <p>{t('Три примера воссозданы по библиотеке X5. На четвёртой карточке — фрагмент из Figma. Нажмите на карточку, чтобы рассмотреть детали.','Three examples recreated from the X5 library and one original Figma preview. Open a card for details.')}</p>
      <Gallery language={language}/>
    </section>
    <section data-chapter className="xp-pair">
      <div><small>04 / {labels[4]}</small><h2>{t('Восемь человек в команде','A team of eight')}</h2>
      <div className="xp-team">{[[3,t('Senior-дизайнера','senior designers')],[3,t('Middle-дизайнера','mid-level designers')],[2,t('редактора','editors')]].map(([n,label])=><div key={label}><strong>{n}</strong>{label}</div>)}</div></div>
      <div><h3>{t('Как распределял работу','Organizing the work')}</h3><p>{t('Перевёл команду на спринты и распределил ответственность за компоненты. С разработчиками и продакт-менеджерами согласовывал приоритеты. Для системы составил план развития на два года.','I introduced sprints and assigned component ownership. I aligned priorities with engineers and product managers and built a two-year roadmap.')}</p>
      <h3>{t('Как помогал дизайнерам расти','How I mentored designers')}</h3><p>{t('Выстроил адаптацию новых сотрудников. Вместе с дизайнерами составлял индивидуальные планы развития. Мы разбирали рабочие задачи, обсуждали прогресс и выбирали, какой навык развивать дальше. За время проекта я помог одному дизайнеру вырасти до Middle, а второму — до Senior.','I set up onboarding and worked with designers on individual development plans. We reviewed their work, discussed progress and chose which skills to focus on next. I helped one designer advance to mid-level and another to senior.')}</p></div>
    </section>
    <section data-chapter className="xp-outcome"><small>05 / {labels[5]}</small>
      <h2>{t('MVP в продакшене на четвёртом месяце','MVP in production in month four')}</h2>
      <p>{t('Три сети и два внутренних продукта получили общую основу. Команды выпускают обновления по единым правилам, а в каждом продукте сохраняется оформление своей сети. Для бизнеса главный измеримый результат — вдвое меньше трудозатрат на мобильную разработку.','Three chains and two internal products share a foundation. Teams follow one release process and each brand keeps its familiar look. The measurable business result was a 50% reduction in mobile development effort.')}</p>
      <h3>{t('Что бы я сделал иначе','What I’d change')}</h3><p>{t('С первого спринта я бы отслеживал, сколько времени проходит от релиза компонента до его появления в каждом продукте. Так было бы видно, где командам нужна помощь с переходом.','From the first sprint, I’d track how long it takes each product to adopt a component after release. That would show where teams need migration support.')}</p>
      {sources}
    </section>
    <a className="xp-next" href="#/projects/seetoo"><img src={next} alt="" loading="lazy"/><div><span>{t('Следующий проект','Next project')}</span><h2>SeeToo <Icon name="external" size={40}/></h2>{t('Бронирование столиков и заказы в ресторане','Restaurant reservations and ordering')}</div></a>
  </article>
}
function Gallery({language}:{language:Language}) {
  const ru=language==='ru'
  const dialog=useRef<HTMLDialogElement>(null)
  const [index, setIndex]=useState(0)
  const slides=[
    [ru?'Состояния':'States',nodes.states],
    [ru?'Размеры':'Sizes',nodes.sizes],
    [ru?'Темы и токены':'Themes and tokens',nodes.themes],
    [ru?'Оригинал из Figma':'Figma original',nodes.themes],
  ]
  const notes = ru ? [
    'У кнопки шесть состояний. Loading показывает, что действие уже выполняется. Skeleton занимает место кнопки, пока загружается интерфейс.',
    'Высота кнопки зависит от выбранного размера. В библиотеке Small занимает 32 px по высоте, Medium — 44 px, Large — 52 px.',
    'В каждой теме главный цвет кнопки связан с палитрой своей сети. Для жёлтого фона «Чижика» используется тёмная надпись.',
    'Фрагмент библиотеки из Figma. Столбцы показывают темы, строки — варианты кнопки. Для чтения мелких подписей откройте оригинал.',
  ] : [
    'The button has six states. Loading indicates work in progress. Skeleton reserves space while the interface loads.',
    'Button height depends on the selected size. Small is 32 px tall, Medium is 44 px and Large is 52 px.',
    'Each theme maps the primary button color to its brand palette. Chizhik pairs a yellow fill with dark text.',
    'Figma library preview. Columns show themes and rows show button variants. Open the source for small labels.',
  ]
  function sample(i:number) {
    if(i===3) return <span className="xp-sheet sheet-original"><img src={tokens} alt={ru?'Палитры кнопок в Figma':'Button palettes in Figma'}/></span>
    return <span className={'xp-sheet sheet-'+i} aria-hidden="true">
      {i===0?['Enabled','Hovered','Pressed','Disabled','Loading','Skeleton'].map((state,j)=><span key={state}><b>{j===4?'•••':j===5?' ':ru?'Далее':'Next'}</b>{state}</span>):
        (i===1?['Small · 32 px','Medium · 44 px','Large · 52 px']:['tc5','tc4','tcx']).map((label,j)=><span key={label} data-brand={i===2?j:1}>{label}<b>{ru?'Далее':'Next'}</b></span>)}
    </span>
  }
  return <div className="xp-gallery">
    {slides.map(([title,node],i)=><div className="xp-design" key={title}><button onClick={()=>{setIndex(i);dialog.current?.showModal()}}>{sample(i)}<strong>{title}</strong><span className="xzoom"><svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><circle cx="8" cy="8" r="6"/><path d="M12.5 12.5 18 18M5 8h6M8 5v6"/></svg>{ru?'Увеличить макет':'Enlarge design'}</span></button>
      <FigmaLink node={node} label={ru?'Открыть в Figma':'Open in Figma'} context={title}/>
    </div>)}
    <dialog ref={dialog} aria-label={slides[index][0]} onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div><button className="xp-close" aria-label={ru?'Закрыть':'Close'} onClick={()=>dialog.current?.close()}><Icon name="close" size={20}/></button>
      <h3>{slides[index][0]}</h3>{sample(index)}
      <p>{notes[index]}</p>
      <FigmaLink node={slides[index][1]} label={ru?'Открыть в Figma':'Open in Figma'} context={slides[index][0]}/></div>
    </dialog>
  </div>
}
