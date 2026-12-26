import { Icon } from './Icon'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { AiSlug } from './ai-stories'

type Shot = [file:string, title:string, caption:string]
const counterRepo = 'https://github.com/ktotovfocuse/counter'
const releasePage = counterRepo+'/releases/latest'
const refreshInterval = 5 * 60 * 1000
let pendingDownload: Promise<string> | undefined

// Both download buttons on the page share a single request.
function latestDownload() {
  if (pendingDownload) return pendingDownload
  pendingDownload = fetch('https://api.github.com/repos/ktotovfocuse/counter/releases/latest', {
    cache: 'no-cache', signal: AbortSignal.timeout?.(8000)
  }).then(async response => {
    if (!response.ok) return releasePage
    const release = await response.json()
    const assets: {browser_download_url:string}[] = release.assets
    const apk = assets.find(({browser_download_url:url}) =>
      url.startsWith(counterRepo+'/releases/download/') && /\/Counter(?:-[\d.]+)?\.apk$/i.test(url))
    return apk?.browser_download_url ?? releasePage
  }).catch(() => releasePage).finally(() => { pendingDownload = undefined })
  return pendingDownload
}
const art = import.meta.env.BASE_URL+'art/'

export function CounterActions({ru}:{ru:boolean}) {
  const [download,setDownload] = useState(releasePage)
  useEffect(() => {
    let active = true
    const refresh = () => {
      if (!document.hidden) latestDownload().then(url => { if (active) setDownload(url) })
    }
    refresh()
    const timer = window.setInterval(refresh,refreshInterval)
    document.addEventListener('visibilitychange',refresh)
    return () => {
      active = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange',refresh)
    }
  },[])
  return <div className="android-file">
    <a className="android-download" href={download}>
      <Icon name="down" size={18}/>{ru ? 'Скачать «Счётчик» на Android' : 'Download Counter for Android'}
    </a>
    <a className="android-repo" href={counterRepo} target="_blank" rel="noopener noreferrer">
      GitHub <Icon name="external" size={18}/>
    </a>
  </div>
}

function Screens({shots,ru}:{shots:Shot[],ru:boolean}) {
  const box=useRef<HTMLDialogElement>(null)
  const [index,show]=useState(0)
  const move=(step:number)=>show(i=>(i+step+shots.length)%shots.length)
  const src=(file:string)=>art+'ai/'+file+'.webp'
  const screen=(file:string,alt:string)=> {
    const img=<img src={src(file)} alt={alt} loading="lazy"/>
    return shots.length===3 ? <Phone dim={['add','create','schedule','award'].includes(file)}>{img}</Phone> : img
  }
  return <div className="story-shots" data-count={shots.length}>
    {shots.map(([file,title,caption],i)=><figure key={file}>
      <button aria-label={(ru?'Увеличить — ':'Enlarge — ')+title} onClick={()=>{show(i);box.current?.showModal()}}>
        {screen(file,'')}
      </button>
      <figcaption><strong>{title}</strong>{caption}</figcaption>
    </figure>)}
    <dialog ref={box} aria-label={ru?'Экраны проекта':'Project screens'} onKeyDown={e=>{
      if(e.key==='ArrowRight')move(1)
      if(e.key==='ArrowLeft')move(-1)
    }} onClick={e=>{if(e.target===e.currentTarget)box.current?.close()}}>
      <div>
        {screen(shots[index][0],shots[index][1])}
        <div aria-live="polite">{shots[index][2]}</div>
        <div className="story-switch">
          <button onClick={()=>move(-1)} aria-label={ru?'Назад':'Previous'}>←</button>
          <button onClick={()=>box.current?.close()}>{ru?'Закрыть':'Close'}</button>
          <button onClick={()=>move(1)} aria-label={ru?'Вперёд':'Next'}>→</button>
        </div>
      </div>
    </dialog>
  </div>
}

export function AiExamples({slug,step,ru}:{slug:AiSlug,step:number,ru:boolean}) {
  const t=(a:string,b:string)=>ru?a:b
  if(step===0 && slug!=='design-system')return <HabitGuide ru={ru}/>
  if(slug==='workflow' && step===1)return <div className="habit-guide">
    <div className="workflow-tests">
      <strong>{t('Сначала отмените запись','Cancel an entry first')}</strong>
      <p>{t('Нажмите «+» у воды, затем «+200» и закройте панель крестиком. На карточке должно остаться 1 000 мл.', 'Tap + next to Вода, tap +200 and close the sheet with the cross. The total should stay at 1,000 ml.')}</p>
      <strong>{t('Теперь добавьте стакан','Now add a glass')}</strong>
      <p>{t('Снова нажмите «+». Прибавьте 200 мл к начальным 100 мл. Нажмите «Добавить».', 'Tap + again. Tap +200 to make 300 ml, then tap Добавить.')}</p>
      <output>{t('1 000 мл → 1 300 мл','1,000 ml → 1,300 ml')}</output>
    </div>
    <CounterDemo ru={ru}/>
  </div>
  if((slug==='workflow'&&step===3)||(slug==='counter'&&step===4))return <CounterActions ru={ru}/>
  if(slug==='counter'){
    if(step===1)return <Screens ru={ru} shots={[
      ['ideas',t('Идеи для старта','Ideas'),t('Категории помогают выбрать привычку, если пока нет конкретной цели.','Categories help you pick a habit before you have a goal.')],
      ['create',t('Создание счётчика','New counter'),t('Для отжиманий приложение делит 90 повторений на три подхода по 30.','A goal of 90 push-ups is split into three sets of 30.')],
      ['schedule',t('Цель и расписание','Goal and schedule'),t('Для воды я задал два литра в день и восемь подходов по 250 мл.','My water goal is two litres a day in eight servings of 250 ml.')]
    ]}/>
    if(step===2)return <Screens ru={ru} shots={[
      ['yesterday',t('Прошлый день','Previous day'),t('В ленте выбрано 25 декабря. Из сводки можно вернуться к сегодняшнему дню.','December 25 is selected. A shortcut takes you back to today.')],
      ['added',t('Отмена записи','Undo an entry'),t('Сразу после сохранения внизу появляется кнопка «Отменить».','The Undo action appears at the bottom after saving.')],
      ['award',t('Новая награда','New award'),t('За 12 активных недель зарядки открылась награда «Крепкие корни».','Twelve active weeks of exercise unlocked Strong Roots.')]
    ]}/>
    if(step===3)return <Screens ru={ru} shots={[
      ['done',t('Итог дня','Day summary'),t('Зарядка выполнена. Два других счётчика ещё в процессе.','The workout is complete. Two habits are still in progress.')],
      ['detail',t('Одна привычка','One habit'),t('В карточке воды рядом видны итог за сегодня, дневная цель и серия дней.','The water view shows today’s intake, the daily goal and the streak.')],
      ['charts',t('Весь год','The year'),t('Каждая точка — день. По цвету видно, когда цель достигнута, а когда был перерыв.','Each dot represents a day. Color distinguishes goals reached from gaps.')]
    ]}/>
  }
  if(slug==='design-system'){
    if(step===0)return <Screens ru={ru} shots={[
      ['colors',t('Палитра','Palette'),t('138 оттенков в 11 шкалах. Отдельно показаны три продуктовых цвета.','138 shades across 11 scales, with three product colours.')],
      ['type',t('Шкала текста','Type scale'),t('Один текст в разных стилях помогает сравнить размер и высоту строки.','One text sample shows how size and line height work together.')]
    ]}/>
    if(step===1)return <Screens ru={ru} shots={[
      ['buttons',t('Кнопки в Storybook','Buttons in Storybook'),t('В строках видны варианты кнопки и их размеры.','Compare button variants and dimensions row by row.')],
      ['inputs',t('Поля ввода','Inputs'),t('Две размерные сетки с подсказкой, подтверждением, предупреждением и ошибкой.','Two sizes with hints, confirmation, warning and error states.')]
    ]}/>
    if(step===2)return <Screens ru={ru} shots={[
      ['catalog',t('Каталог компонентов','Component catalog'),t('Общие правила видны сразу на кнопках, фильтрах, поиске и полях.','Actions, filters, search and fields share the same visual rules.')],
      ['headers',t('Заголовки экранов','Screen headers'),t('При прокрутке заголовок становится компактнее.','The header becomes more compact on scroll.')]
    ]}/>
  }
  if(slug==='design-system'&&step===3)return <Screens ru={ru} shots={[
    ['home',t('До записи','Before'),t('В карточке воды уже есть 1 000 мл.','The water total starts at 1,000 ml.')],
    ['add',t('Панель ввода','Entry sheet'),t('В поле уже 300 мл. Светлый сегмент показывает, как вырастет итог.','The field shows 300 ml. The lighter segment previews the increase.')],
    ['detail',t('После записи','After'),t('В истории воды видно пять порций из восьми и итог за день — 1 300 мл.','Water details show five of eight servings and a total of 1,300 ml.')]
  ]}/>
  if(slug==='workflow'&&step===2)return <Screens ru={ru} shots={[
      ['home',t('Исходные данные','Starting point'),t('Три привычки с разными целями уже на экране.','Three habits with different goals are ready.')],
      ['add',t('Выбор порции','Serving size'),t('К 100 мл я прибавил 200. Пока запись не сохранена.','I added 200 to 100 ml. The entry is still pending.')],
      ['charts',t('Проверка истории','Checking history'),t('Для графика подготовил примеры за несколько недель.','Weeks of sample data make the chart usable immediately.')]
    ]}/>
  return null
}
function Phone({children,dim=false}:{children:ReactNode;dim?:boolean}) {
  return <span className="counter-shell">
    <span className="counter-glass">
      <span className="counter-status" aria-hidden="true" data-dim={dim}>9:41
        <svg viewBox="0 0 52 14" fill="currentColor">
          <path d="M0 3Q7 -2 14 3L7 12Z M16 12L27 1V12Z"/>
          <rect x="31" y="2" width="18" height="10" rx="2" stroke="currentColor" fill="none"/>
          <path d="M33 4H45V10H33Z M50 5H52V9H50Z"/>
        </svg>
      </span>
      {children}
      <span className="counter-gesture" aria-hidden="true"/>
    </span>
  </span>
}

function HabitGuide({ru}:{ru:boolean}) {
  const [index,set]=useState(0)
  const t=(a:string,b:string)=>ru?a:b
  const examples=[
    [t('Вода','Water'),t('Сколько стаканов выпито?','How many glasses?'),t('Уже выпито четыре стакана из восьми. Плюс открывает выбор порции, потому что стаканы бывают разными.','Four of eight glasses are logged. The plus opens a serving picker because glass sizes vary.')],
    [t('Чтение','Reading'),t('Сколько минут осталось?','How many minutes left?'),t('Уже есть 15 минут из 30. Следующий сеанс прибавится к первому, даже если читать всего пять минут.','15 of 30 minutes are logged. The next session adds to the first, even if it lasts just five minutes.')],
    [t('Зарядка','Exercise'),t('Была ли сегодня зарядка?','Did you exercise today?'),t('Здесь достаточно галочки. Она отмечает весь день, поэтому выбирать количество не нужно.','One check marks the whole day. There is no amount to choose.')]
  ]
  return <div className="habit-guide">
    <Phone><img src={art+'ai/home.webp'} alt={t('Главный экран Счётчика','Counter home screen')}/></Phone>
    <div>
      <div className="story-switch">{examples.map(([name],i)=><button key={i} aria-pressed={i===index} onClick={()=>set(i)}>{name}</button>)}</div>
      <div aria-live="polite">
        <h3>{examples[index][1]}</h3>
        <div className="habit-detail"><img style={{objectPosition:'50% '+[46.4,59.5,72.8][index]+'%'}} src={art+'ai/home.webp'} alt=""/></div>
        <p>{examples[index][2]}</p>
      </div>
    </div>
  </div>
}

export function CounterDemo({ru}:{ru:boolean}) {
  const [version, reset] = useState(0)
  return <div className="ai-device">
    <div className="ai-tools">
      <button onClick={()=>reset(v=>v+1)}>{ru?'Сбросить демо':'Reset demo'}</button>
    </div>
    <Phone><iframe key={version} title={ru?'Демо Счётчика':'Counter demo'} sandbox="allow-scripts allow-forms"
      src={import.meta.env.BASE_URL+'counter-demo.html'}/></Phone>
    <small>{ru?'Данные временные. Уведомления и виджет доступны только на Android.':'Temporary data. Notifications and the widget require Android.'}</small>
  </div>
}
