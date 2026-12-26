import { useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters, Choices } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/gamebrows.webp'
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
      <p>{t('В ВТБ я пришёл дизайнером, а позже меня повысили до тимлида. Я сам переработал весь «Кабинет агента» для компьютера и телефона. Теперь сотрудник мог найти заявку даже без номера, а руководитель — увидеть, сколько открытых счетов стали активными.','I joined VTB as a designer and was promoted to team lead. I redesigned the entire agent portal for desktop and mobile. Agents could find applications without a reference number, and managers could see how many accounts became active.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="vtb-cover">
      {screen('list',t('Список заявок на продукт','Product applications'))}
      {screen('status',t('Выбор статуса на телефоне','Mobile status options'))}
    </div>

    <div className="vtb-note vtb-hint">{t('Нажмите на макет, чтобы рассмотреть детали.', 'Tap a design to see the details.')}</div>

    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('Клиент звонит, а номера заявки нет','A caller has no reference number')}</h2>
      <p>{t('Клиент хочет узнать, открыли ли ему счёт. Он помнит город и примерно когда подал заявку. Этого должно хватить агенту, чтобы сузить список прямо во время разговора.','The caller wants to know if their account is open. They remember the city and roughly when they applied. That should be enough for the agent to narrow down the list during the call.')}</p>
      <p>{t('Я оставил поиск и выбор дат над таблицей. Остальные условия убрал в фильтры. Статус вывел в отдельный столбец, чтобы ответ можно было прочитать в найденной строке.','I kept search and dates above the table and moved other criteria into filters. A dedicated status column puts the answer in the matching row.')}</p>
      <div className="vtb-demo">
        <Choices items={modes} value={mode} change={setMode}/>
        {screen(mode?'filters':'search',modes[mode])}
        <div aria-live="polite">{mode ? t('Теперь можно выбрать город и организацию. Статус заявки виден в последней колонке.', 'Select a city and company. The last column shows the application status.') : t('Выберите «Все фильтры» и посмотрите, как сузить поиск до одного города.', 'Choose All filters to see how to narrow the list to one city.')}</div>
      </div>
    </section>

    <section data-chapter className="vtb-mobile">
      <div>
        <small>02 / {labels[2]}</small>
        <h2>{t('Как отобрать заявки на телефоне','Filtering on a phone')}</h2>
        <p>{t('На компьютере я мог показать форму и результаты рядом. На телефоне поля вытесняли список. Я отвёл фильтрам отдельный экран, а варианты статуса вынес в нижнюю панель.','On desktop there was space for filters next to results. On a phone the fields crowded out the list. I moved filters to a separate screen and status options to a bottom sheet.')}</p>
        <p>{t('Допустим, агент хочет вернуться ко всем заявкам, по которым ещё нет решения. Он может отметить «На проверке» и «В работе КЦ» и увидеть обе группы в одном списке.', 'An agent following up on pending applications can select Under review and With the call centre together to see both groups in one list.')}</p>
      </div>
      {screen('status',t('Фильтр по нескольким статусам','Selecting multiple statuses'))}
    </section>

    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Открыли счёт. А пользоваться им начали?','An open account, but is it active?')}</h2>
      <p>{t('Агент уже ответил клиенту. Руководителю нужен другой срез тех же данных. Я разделил принятые заявки, открытые и активные счета в воронке, а рядом показал динамику по дням.','The caller has an answer. Managers need a different view. I separated accepted applications, open accounts and active accounts in a funnel, with a daily trend alongside.')}</p>
      {screen('charts',t('Воронка и динамика по дням','Funnel and daily trends'))}
      <p>{t('Те же три показателя я перенёс в рейтинг сотрудников. Зачем разделять их, видно по первым двум строкам. Первый сотрудник принял больше заявок, а у второго больше активных счетов.', 'I carried the same three measures into the team ranking. The first two rows show why the distinction matters. The first agent accepted more applications, while the second has more active accounts.')}</p>
      {screen('team',t('Рейтинг сотрудников','Team ranking'))}
      <div className="vtb-note">{t('Данные на графиках приведены для примера.', 'The designs use sample data.')}</div>
    </section>

    <section data-chapter className="xp-outcome vtb-result">
      <div>
        <small>04 / {labels[4]}</small>
        <h2>{t('От редизайна кабинета к работе с командой','From redesigning the portal to leading the team')}</h2>
        <p>{t('Я привёл поиск и отчёты к одному порядку. Сверху сотрудник задаёт условия, ниже видит результат. Чтобы это правило было проще поддерживать, я помог упростить дизайн-систему и автоматизировать часть работы с ней.','I gave search and reports a shared structure. Staff set criteria above and read results below. I helped simplify the design system and automate parts of its workflow so the team could maintain that consistency.')}</p>
        <p>{t('Когда стал тимлидом, к работе над интерфейсом добавился подбор людей. Я провёл собеседования и выбрал для команды двух дизайнеров.','As team lead I took on hiring alongside design. I interviewed candidates and selected two designers for the team.')}</p>
        <a className="xp-doc" href={figma('814:22718')} target="_blank" rel="noreferrer">{t('Макеты в Figma','Designs in Figma')}<Icon name="external" size={16}/></a>
      </div>
      {screen('overview',t('Главная страница с аналитикой','Analytics home page'))}
    </section>
    <a className="xp-next" href="#/projects/gamebrows"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>GameBrows · {t('Дизайн-система','Design system')} <Icon name="external"/></h2></div></a>
    <dialog ref={dialog} aria-label={zoom?.label} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <header>{zoom?.label}<button aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close"/></button></header>
      <div tabIndex={0}>{zoom && <img src={art+zoom.file+'.jpg'} alt={zoom.label}/>}</div>
    </dialog>
  </article>
}
