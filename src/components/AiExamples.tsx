import { Icon } from './Icon'
import { SceneBlock, FocusShot } from './CaseVisual'
import { useRef, useState, type ReactNode } from 'react'
import type { AiSlug } from './ai-stories'

type Shot = [file:string, title:string, caption:string]
const counterRepo = 'https://github.com/ktotovfocuse/counter'
const counterVersion = '1.13'
const art = import.meta.env.BASE_URL+'art/'

export function CounterActions({ru}:{ru:boolean}) {
  return <div className="android-file">
    <a className="android-download" href={`${counterRepo}/releases/download/v${counterVersion}/Counter-${counterVersion}.apk`}>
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
    return shots.length===3 ? <Phone dim={file==='add'||file==='create'}>{img}</Phone> : img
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

function ComponentLab({ru}:{ru:boolean}) {
  const [large,setLarge]=useState(true)
  const [mode,choose]=useState(0)
  const states=ru?['Обычное','Ошибка','Загрузка','Готово']:['Default','Error','Loading','Done']
  return <div className="story-lab">
    <div>
      <div className="story-switch">{['S','M'].map((size,i)=>
        <button key={size} aria-pressed={large===!!i} onClick={()=>setLarge(!!i)}>{size} · {i?44:32} px</button>)}</div>
      <div className="story-switch">{states.map((label,i)=>
        <button key={label} aria-pressed={mode===i} onClick={()=>choose(i)}>{label}</button>)}</div>
    </div>
    <div className="lab-form" data-mode={mode} style={{'--size':large?'44px':'32px'} as React.CSSProperties}>
      <strong>{ru?'Название привычки':'Habit name'}</strong>
      <div><span>{mode===1?'':ru?'Чтение':'Reading'}</span>
        <button disabled={mode===2} onClick={()=>choose(mode===3?0:3)}>{mode===2?'•••':mode===3?'✓':ru?'Сохранить':'Save'}</button></div>
      <small aria-live="polite">{[ru?'До 48 символов':'Up to 48 characters',ru?'Введите название':'Enter a name',ru?'Сохраняю…':'Saving…',ru?'Сохранено':'Saved'][mode]}</small>
    </div>
  </div>
}

export function AiExamples({slug,step,ru}:{slug:AiSlug,step:number,ru:boolean}) {
  const t=(a:string,b:string)=>ru?a:b
  const language=ru?'ru':'en'
  if(slug==='workflow'){
    if(step===0)return <HabitGuide ru={ru}/>
    if(step===1)return <div className="habit-guide">
      <div><h3>{t('Добавьте стакан воды','Log a glass of water')}</h3>
      <p>{t('Нажмите «+» у воды. Оставьте 250 мл и нажмите «Применить». Проверьте, как изменился итог на карточке.','Tap + next to Вода, keep 250 ml and tap Применить. Check the new total on the card.')}</p>
      <strong>{t('1 000 мл → 1 250 мл','1,000 ml → 1,250 ml')}</strong></div>
      <CounterDemo ru={ru}/>
    </div>
    if(step===2)return <ServingTest ru={ru}/>
  }
  if((slug==='workflow'||slug==='counter')&&step===5)return <CounterActions ru={ru}/>
  if(step===0)return <SceneBlock id={slug} language={language}/>
  if((slug==='counter'&&step===4)||(slug==='design-system'&&step===5))
    return <FocusShot id={slug} language={language}/>
  if(slug==='counter'){
    if(step===1)return <Screens ru={ru} shots={[
      ['ideas',t('Идеи для старта','Ideas'),t('Категории помогают выбрать привычку, если пока нет конкретной цели.','Categories help you pick a habit before you have a goal.')],
      ['create',t('Создание счётчика','New counter'),t('Для отжиманий приложение делит 90 повторений на три подхода по 30.','A goal of 90 push-ups is split into three sets of 30.')],
      ['add',t('Быстрая запись','Quick entry'),t('Уже выбрано 250 мл. Другой объём можно указать одним нажатием.','250 ml is selected. One tap changes the amount.')]
    ]}/>
    if(step===3)return <Screens ru={ru} shots={[
      ['done',t('Итог дня','Day summary'),t('Зарядка выполнена. Два других счётчика ещё в процессе.','The workout is complete. Two habits are still in progress.')],
      ['detail',t('Одна привычка','One habit'),t('В карточке воды рядом видны итог за сегодня, дневная цель и серия дней.','The water view shows today’s intake, the daily goal and the streak.')],
      ['charts',t('Весь год','The year'),t('Каждая точка — день. По цвету видно, когда цель достигнута, а когда был перерыв.','Each dot represents a day. Color distinguishes goals reached from gaps.')]
    ]}/>
  }
  if(slug==='design-system'){
    if(step===1)return <Screens ru={ru} shots={[
      ['colors',t('Палитра','Palette'),t('123 оттенка в десяти шкалах. Два акцентных цвета вынесены отдельно.','123 shades across ten scales, with two distinct brand colors.')],
      ['type',t('Шкала текста','Type scale'),t('Один текст в разных стилях помогает сравнить размер и высоту строки.','One text sample shows how size and line height work together.')]
    ]}/>
    if(step===2)return <ComponentLab ru={ru}/>
    if(step===3)return <Screens ru={ru} shots={[
      ['buttons',t('Кнопки в Storybook','Buttons in Storybook'),t('В каждой строке можно сравнить размеры, загрузку и недоступное действие.','Each row compares sizes, loading and disabled states.')],
      ['inputs',t('Поля ввода','Inputs'),t('Две размерные сетки с подсказкой, подтверждением, предупреждением и ошибкой.','Two sizes with hints, confirmation, warning and error states.')]
    ]}/>
    if(step===4)return <Screens ru={ru} shots={[
      ['catalog',t('Каталог компонентов','Component catalog'),t('Общие правила видны сразу на кнопках, фильтрах, поиске и полях.','Actions, filters, search and fields share the same visual rules.')],
      ['headers',t('Заголовки экранов','Screen headers'),t('Варианты для главного экрана и вложенной страницы с возвратом назад.','A main screen and a nested screen with back navigation.')]
    ]}/>
  }
  if(slug==='workflow'){
    if(step===4)return <Screens ru={ru} shots={[
      ['home',t('Исходные данные','Starting point'),t('Три привычки с разными целями уже на экране.','Three habits with different goals are ready.')],
      ['add',t('Выбор порции','Serving size'),t('Стандартный объём можно подтвердить сразу.','The default serving is ready to confirm.')],
      ['charts',t('Проверка истории','Checking history'),t('Для графика подготовил примеры за несколько недель.','Weeks of sample data make the chart usable immediately.')]
    ]}/>
  }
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
        <div className="habit-detail"><img style={{objectPosition:'50% '+[46.4,59.15,71.9][index]+'%'}} src={art+'ai/home.webp'} alt=""/></div>
        <p>{examples[index][2]}</p>
      </div>
    </div>
  </div>
}

function ServingTest({ru}:{ru:boolean}) {
  const [value,set]=useState(250)
  const [saved,save]=useState(false)
  const t=(a:string,b:string)=>ru?a:b
  const unit=t('мл','ml')
  return <div className="habit-guide serving-test">
    <div><h3>{t('А если стакан меньше?','What if the glass is smaller?')}</h3>
      <p>{t('Вы выпили 150 мл. Выберите порцию и сохраните её. Посмотрите, когда изменится итог за день.','You drank 150 ml. Select a serving and save it. Watch when the daily total changes.')}</p>
      <output>{t('За день','Today')} · {1000+(saved?value:0)} / 2000 {unit}</output>
    </div>
    <div className="serving-panel">
      <strong>{t('Объём порции','Serving size')}</strong>
      <div className="story-switch">{[100,150,250].map(n=><button key={n} disabled={saved} aria-pressed={n===value} onClick={()=>set(n)}>{n} {unit}</button>)}</div>
      <p aria-live="polite">{saved?(value===150?t('Верно. К литру добавилось 150 мл.','Correct. You added 150 ml to one litre.'):t('Вы записали '+value+' мл вместо 150 мл. Попробуйте ещё раз.','You logged '+value+' ml instead of 150 ml. Try again.')):t('Выбрано '+value+' мл. Итог пока не изменился.',value+' ml selected. The total is unchanged.')}</p>
      <button className="workflow-apply" onClick={()=>{if(saved)set(250);save(!saved)}}>{saved?t('Повторить','Try again'):t('Применить','Apply')}</button>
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
