import { SceneBlock } from './CaseVisual'
import { useRef, useState } from 'react'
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
  const [hierarchy, setHierarchy] = useState(0)
  const [step, setStep] = useState(0)
  const chains = [t('Пятёрочка','Pyaterochka'),t('Перекрёсток','Perekrestok'),t('Чижик','Chizhik')]
  const labels = [t('Обзор','Overview'),t('Задача','Challenge'),t('Кнопка','Button'),t('Библиотека','Library'),t('Разработка','Engineering'),t('Команда','Team'),t('Итоги','Results')]
  const steps = [
    [t('Планирование','Planning'),t('На планировании спринта определяем, каким продуктам нужно изменение и что войдёт в релиз.','During sprint planning we identify affected products and scope the release.')],
    [t('Ветка в Figma','Figma branch'),t('Дизайнер создаёт ветку в Figma и готовит новую версию компонента. Команды продолжают работать с текущей.','The designer prepares a new version in a Figma branch while teams use the current one.')],
    [t('Дизайн-ревью','Design review'),t('Проверяем состояния, размеры и поведение компонента в разных темах.','We review states, sizes and behavior across themes.')],
    [t('Разработка','Development'),t('Разработчики реализуют изменения. Вместе сверяем поведение компонента с макетом.','Engineers implement the changes and we compare the behavior with the design.')],
    [t('Релиз','Release'),t('Публикуем обновление. По номеру версии SemVer команды видят, совместимо ли оно с предыдущей версией.','We release the update. Semantic versioning signals compatibility with previous releases.')],
  ]
  return <article className="xp x5-case">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>X5<span>.</span> {t('Дизайн-система для трёх сетей','One design system for three retailers')}</h1>
      <p>{t('В X5 я возглавил команду из восьми человек. Нам предстояло договориться об общих правилах интерфейса для «Пятёрочки», «Перекрёстка» и «Чижика» и сохранить узнаваемость каждой сети. На четвёртом месяце мы выпустили первую версию. В итоге систему использовали пять продуктов.', 'I led a team of eight at X5. We needed shared interface rules for Pyaterochka, Perekrestok and Chizhik while keeping each brand recognisable. We shipped the first version in month four. Five products went on to use the system.')}</p>
      <div className="x5-tags">{['Team Lead','B2B','Web','iOS','Android'].map(tag=><span key={tag}>{tag}</span>)}</div>
      {sources}
    </header>
    <Chapters name="X5" labels={labels}/>
    <div className="x5-desk">
      {[0,1,2].map(i=><div className="x5-theme" key={i}><img src={tokens} style={{left:-100*i+'%'}} alt={chains[i]}/></div>)}
    </div>
    <div className="xp-stats">{[['5',t('продуктов на одной системе','products on one system')],['−50 %',t('трудозатрат на iOS и Android','development effort on iOS and Android')],[t('4-й','4th'),t('месяц проекта — выпуск MVP','month of the project — MVP launch')],['8',t('человек в команде','team members')]].map(([n,s])=><div key={n}><strong>{n}</strong>{s}</div>)}</div>
    <section data-chapter>
      <small>01 / {labels[1]}</small><h2>{t('Две кнопки. Какую нажать?', 'Two buttons. Which one comes first?')}</h2>
      <div className="xp-pair">
        <div>
          <p>{t('На дизайн-ревью я просил коллег объяснить, что человек должен сделать на экране. Возьмём пример из нашего руководства. «Продолжить» ведёт на следующий шаг, а «Подробнее» помогает принять решение.', 'In design reviews I asked designers what a person should do on the screen. In this example from our guide, Continue moves you forward and Details helps you decide.')}</p>
          <p>{t('Когда обе кнопки красные, они выглядят одинаково важными. Сравните варианты. Во втором я оставил яркую заливку только у главного действия.', 'Two red buttons look equally important. Compare the examples. In the second one I kept the bright fill for the primary action alone.')}</p>
        </div>
        <div className="x5-focus">
          <Choices items={[t('Два акцента','Two accents'),t('Один акцент','One accent')]} value={hierarchy} change={setHierarchy}/>
          <div className="x5-example-crop"><img src={guide} style={{left:hierarchy?'0%':'-100%'}} alt={hierarchy?t('Выделена кнопка «Продолжить»','Continue is emphasised'):t('Обе кнопки выделены','Both actions are emphasised')}/></div>
          <div aria-live="polite">{hierarchy?t('Главное действие видно сразу','Continue stands out'):t('Оба действия привлекают внимание','Both actions compete for attention')}</div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small><h2>{t('Как сохранить характер каждой сети', 'Keeping each brand recognisable')}</h2>
      <div className="xp-pair">
        <div>
          <p>{t('Правило про главное действие подходило всем трём сетям. С цветом было сложнее. Белая надпись хорошо видна на красной кнопке «Пятёрочки», а на жёлтой кнопке «Чижика» ей не хватает контраста.', 'The rule for primary actions worked across all three brands. Colour was trickier. White text works on Pyaterochka red but lacks contrast against Chizhik yellow.')}</p>
          <p>{t('Я вынес цвет фона и текста в отдельные токены. Это именованные значения, которые кнопка берёт из темы сети. Выберите «Чижик» и посмотрите, как вместе с заливкой меняется цвет текста в столбце content.', 'I separated fill and text colours into tokens, named values supplied by the brand theme. Switch brands and compare the first three fills with the text colour in the content column.')}</p>
        </div>
        <div className="x5-focus">
          <Choices items={chains} value={brand} change={setBrand}/>
          <div className="x5-theme"><img src={tokens} style={{left:-100*brand+'%'}} alt={chains[brand]}/></div>
          <div aria-live="polite">{[t('Красная кнопка, белый текст','Red fill, white text'),t('Зелёная кнопка, белый текст','Green fill, white text'),t('Жёлтая кнопка, тёмный текст','Yellow fill, dark text')][brand]}</div>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small><h2>{t('Что происходит после нажатия','What happens after a tap')}</h2>
      <p>{t('Слово «загрузка» могло означать две разные ситуации. Пока экран открывается, серая заглушка занимает место будущей кнопки. Когда человек уже нажал кнопку, индикатор внутри неё показывает, что приложение обрабатывает запрос.', 'Loading can mean two different things. While the screen opens, a grey placeholder reserves space for the button. After a tap, a spinner inside the button shows that the app is processing the request.')}</p>
      <p>{t('Мы закрепили оба состояния в библиотеке. Откройте первый макет и сравните два последних варианта.', 'We included both states in the library. Open the first frame and compare its last two variants.')}</p>
      <Gallery language={language}/>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <h2>{t('Как обновлять кнопку на двух платформах','Updating a button on two platforms')}</h2>
      <p>{t('В Figma у нас уже был один компонент. В приложениях одну и ту же правку приходилось делать дважды. Вместе с разработчиками мы перешли на общую кодовую базу на Kotlin для iOS и Android. По сравнению с раздельной разработкой трудозатраты сократились вдвое.', 'We had one component in Figma, but each mobile change still had to be implemented twice. Working with engineers, we moved iOS and Android to a shared Kotlin codebase. Development effort halved compared with maintaining separate implementations.')}</p>
      <p>{t('Я также начал внедрять Backend-Driven UI в мобильные приложения. В этом подходе сервер сообщает приложению, какие блоки показать и в каком порядке. Приложение собирает экран из знакомых компонентов, и у кнопки остаются те же состояния, которые мы описали в библиотеке.', 'I also began introducing backend-driven UI. The server specifies which blocks to show and in what order. The app assembles them from the library, preserving the button states we defined.')}</p>
      <h3>{t('Как мы выпускали изменения','From planning to release')}</h3>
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
    </section>
    <section data-chapter>
      <small>05 / {labels[5]}</small><h2>{t('Кто отвечает за компонент','Who owns the component?')}</h2>
      <SceneBlock plain id="x5" language={language}>
        <p>{t('Чем больше команд использовали библиотеку, тем важнее было знать, кто отвечает за каждое изменение. Я закрепил компоненты за дизайнерами и ввёл спринты. Вместе с разработчиками и менеджерами продуктов мы решали, что войдёт в ближайший выпуск.', 'As the library spread, teams needed to know who owned each change. I assigned component owners and introduced sprints. Engineers, product managers and I agreed on priorities for each release.')}</p>
        <p>{t('Для развития системы я составил план на два года. На ревью мы разбирали конкретные экраны и проверяли, подходит ли предложенное решение другим сетям.', 'I wrote a two-year roadmap. In reviews we looked at specific screens and checked whether a proposed change would work for the other brands.')}</p>
      </SceneBlock>
      <div className="xp-pair x5-people">
        <div><h3>{t('Как я развивал команду','Growing the team')}</h3>
        <div className="xp-team">{[[3,t('старших дизайнера','senior designers')],[3,t('дизайнера уровня Middle','mid-level designers')],[2,t('редактора','editors')]].map(([n,label])=><div key={label}><strong>{n}</strong>{label}</div>)}</div></div>
        <p>{t('Я выстроил адаптацию новичков и учил коллег работать с библиотекой в Figma. С каждым дизайнером мы составляли план развития, разбирали задачи и выбирали следующий навык. За время проекта один дизайнер вырос до уровня Middle, другой — до Senior.', 'I set up onboarding and taught colleagues to use the Figma library. Each designer and I made a development plan, reviewed assignments and chose the next skill to work on. One designer progressed to mid-level and another to senior.')}</p>
      </div>
    </section>
    <section data-chapter className="xp-outcome"><small>06 / {labels[6]}</small>
      <h2>{t('Одна библиотека для пяти продуктов','One library for five products')}</h2>
      <p>{t('Я перевёл на общую систему три продукта торговых сетей. Ещё два внутренних продукта X5 тоже использовали библиотеку. Теперь дизайнер выбирает главное действие и тему сети, а цвета и состояния кнопки уже заданы в компоненте.', 'I moved three retail products onto the shared system. Two internal X5 products also used the library. Designers choose the primary action and brand theme. The component supplies the colours and states.')}</p>
      <h3>{t('Что бы я сделал иначе','What I’d change')}</h3><p>{t('С первого спринта я бы отслеживал, сколько времени проходит от релиза компонента до его появления в каждом продукте. Так было бы видно, где командам нужна помощь с переходом.','From the first sprint, I’d track how long it takes each product to adopt a component after release. That would show where teams need migration support.')}</p>
    </section>
    <a className="xp-next" href="#/projects/seetoo"><img src={next} alt="" loading="lazy"/><div>
      <h2>SeeToo · {t('От брони до оплаты','From booking to payment')}</h2>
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
      <strong>{title} <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M2 9h14M9 2v14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg></strong>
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
