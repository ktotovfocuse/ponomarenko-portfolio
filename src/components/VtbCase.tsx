import { useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters, Choices } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/go-money.webp'
import './case-layout.css'
import './vtb.css'

// Original frames and details from “Проект ВТБ”, Figma 814:22718.
const art = import.meta.env.BASE_URL + 'art/vtb/vtb-'
type Shot = { file: string; label: string }

export function VtbCase({ language }: { language: Language }) {
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const labels = [t('Обзор','Overview'),t('Заявки','Applications'),t('На телефоне','Mobile'),t('Аналитика','Analytics'),t('Итоги','Results')]
  const [mode, setMode] = useState(0)
  const [zoom, setZoom] = useState<Shot>()
  const dialog = useRef<HTMLDialogElement>(null)
  const modes = [t('Поиск и даты','Search and dates'),t('Все фильтры','All filters')]

  function screen(file:string, label:string) {
    return <button className={'vtb-screen vtb-'+file} aria-label={t('Увеличить макет — ','Enlarge design — ')+label}
      onClick={()=>{
        setZoom({file,label})
        dialog.current?.showModal()
        dialog.current?.querySelector('div')?.scrollTo(0,0)
      }}>
      <img src={art+file+'.jpg'} alt={label}/>
    </button>
  }

  return <article className="xp vtb-case">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('ВТБ','VTB')}<span>.</span> {t('Кабинет агента','Agent portal')}</h1>
      <p>{t('Я пришёл в ВТБ тимлидом и взялся за редизайн «Кабинета агента». В нём сотрудники банка вели заявки на открытие счетов. Мне предстояло упростить их повседневную работу и привести весь кабинет к единым правилам. Интерфейс для компьютера и телефона я спроектировал сам.', 'I joined VTB as a design lead and took on the redesign of the agent portal, where bank staff managed account applications. My goal was to simplify their daily work and make the portal consistent. I designed the entire desktop and mobile interface myself.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="vtb-cover">
      {screen('list',t('Список заявок на продукт','Product applications'))}
      {screen('status',t('Выбор статуса на телефоне','Mobile status options'))}
    </div>

    <div className="vtb-note vtb-hint">{t('Нажмите на макет, чтобы рассмотреть детали.', 'Tap a design to see the details.')}</div>

    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('Как найти заявку без номера?', 'How do you find an application without its number?')}</h2>
      <p>{t('Представьте, что клиент звонит узнать, открыли ли ему счёт. Номера заявки под рукой нет. Известны только город и примерная дата обращения.', 'Imagine a client calling to ask whether their account is open. They only remember the city and roughly when they applied.')}</p>
      <p>{t('Я хотел, чтобы агент мог ответить ещё во время разговора. Над таблицей я оставил поиск и выбор дат, а дополнительные условия спрятал под кнопкой «Фильтры». Так на экране осталось больше места для заявок.', 'I wanted the agent to be able to answer during the call. I kept search and dates above the table and tucked the other fields under Filters, leaving more room for applications.')}</p>
      <div className="vtb-demo">
        <Choices items={modes} value={mode} change={setMode}/>
        {screen(mode?'filters':'search',modes[mode])}
        <div aria-live="polite">{mode ? t('Теперь можно выбрать город и организацию. Статус заявки виден в последней колонке.', 'Select a city and company. The last column shows the application status.') : t('Выберите «Все фильтры» и посмотрите, как сузить поиск до одного города.', 'Choose All filters to see how to narrow the list to one city.')}</div>
      </div>
    </section>

    <section data-chapter className="vtb-mobile">
      <div>
        <small>02 / {labels[2]}</small>
        <h2>{t('А если под рукой только телефон?', 'What if the agent only has a phone?')}</h2>
        <p>{t('На компьютере агент видит и фильтры, и список заявок. На телефоне одна только форма заняла бы почти весь экран. Поэтому я вынес фильтры на отдельный экран, а выбор статуса — на панель внизу.', 'On desktop, agents can see both the filters and the applications. On a phone, the form alone would fill most of the screen. I gave filters their own screen and put status options in a bottom sheet.')}</p>
        <p>{t('Допустим, агент хочет вернуться ко всем заявкам, по которым ещё нет решения. Он может отметить «На проверке» и «В работе КЦ» и увидеть обе группы в одном списке.', 'An agent following up on pending applications can select Under review and With the call centre together to see both groups in one list.')}</p>
      </div>
      {screen('status',t('Фильтр по нескольким статусам','Selecting multiple statuses'))}
    </section>

    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Счёт открыт. Что дальше?', 'The account is open. What happens next?')}</h2>
      <p>{t('Для клиента вопрос решён. А руководителю важно понять, сколько клиентов начали пользоваться счётом. В отчёте я показал весь путь от принятой заявки до активного счёта. Рядом с воронкой добавил график по дням.', 'That answers the client’s question. The manager also needs to know how many clients started using their accounts. I showed the path from accepted applications to active accounts, with a daily chart beside the funnel.')}</p>
      {screen('charts',t('Воронка и динамика по дням','Funnel and daily trends'))}
      <p>{t('Те же три показателя я перенёс в рейтинг сотрудников. Зачем разделять их, видно по первым двум строкам. Первый сотрудник принял больше заявок, а у второго больше активных счетов.', 'I carried the same three measures into the team ranking. The first two rows show why the distinction matters. The first agent accepted more applications, while the second has more active accounts.')}</p>
      {screen('team',t('Рейтинг сотрудников','Team ranking'))}
      <div className="vtb-note">{t('Данные на графиках приведены для примера.', 'The designs use sample data.')}</div>
    </section>

    <section data-chapter className="xp-outcome vtb-result">
      <div>
        <small>04 / {labels[4]}</small>
        <h2>{t('Что изменилось в кабинете и в команде', 'What changed for staff and the design team')}</h2>
        <p>{t('В итоге я переработал весь кабинет. Теперь агент может найти заявку без номера и сразу увидеть её статус в таблице. В отчётах я сохранил знакомый по поиску порядок — сверху условия отбора, под ними результат.', 'I redesigned the entire portal. Agents can now find an application without its number and read the status directly in the table. Reports follow the same familiar layout, with filters above the results.')}</p>
        <p>{t('Чтобы команде было проще поддерживать единый стиль, я помог упростить дизайн-систему и автоматизировать часть работы с ней. Параллельно провёл собеседования и подобрал в команду двух дизайнеров.', 'To help the team keep the interface consistent, I helped simplify the design system and automate parts of the workflow. Alongside the redesign, I interviewed candidates and selected two designers for the team.')}</p>
        <a className="xp-doc" href={figma('814:22718')} target="_blank" rel="noreferrer">{t('Макеты в Figma','Designs in Figma')}<Icon name="external" size={16}/></a>
      </div>
      {screen('overview',t('Главная страница с аналитикой','Analytics home page'))}
    </section>
    <a className="xp-next" href="#/projects/go-money"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>GO money · {t('Общие расходы','Shared expenses')} <Icon name="external"/></h2></div></a>
    <dialog ref={dialog} aria-label={zoom?.label} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <header>{zoom?.label}<button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close"/></button></header>
      <div tabIndex={0}>{zoom && <img src={art+zoom.file+'.jpg'} alt={zoom.label}/>}</div>
    </dialog>
  </article>
}
