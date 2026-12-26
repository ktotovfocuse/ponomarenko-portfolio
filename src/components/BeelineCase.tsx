import { useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters, Choices } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/vtb.webp'
import './case-layout.css'
import './beeline.css'

// Crops of the original desktop frames in the employee portal flow, Figma 1718:104982.
const art = import.meta.env.BASE_URL + 'art/beeline/'
// Research brief and expected paths from Figma 1718:105022.
type Screen = 'research-1' | 'research-4' | 'type' | 'income' | 'employment' | 'extras' | 'digital' | 'paper' | 'pending' | 'ready'
type View = { file: Screen; label: string; caption: string }

function Example({ views, ru }: { views: View[]; ru: boolean }) {
  const [index, setIndex] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const { file, label, caption } = views[index]
  return <div className={'bee-example bee-'+views[0].file}>
    {views.length > 1 && <Choices items={views.map(view=>view.label)} value={index} change={setIndex}/>}
    <button className="bee-screen" type="button" aria-label={(ru?'Увеличить — ':'Enlarge — ')+label}
      onClick={()=>{ dialog.current?.showModal(); dialog.current?.querySelector('.bee-scroll')?.scrollTo(0,0) }}>
      <img src={art+file+'.jpg'} alt={label}/>
      <span aria-hidden="true"><Icon name="plus" size={18}/></span>
    </button>
    <div className="bee-caption" aria-live="polite">
      {views.map(view=><div key={view.file} aria-hidden={file!==view.file}>{view.caption}</div>)}
    </div>
    <dialog ref={dialog} aria-label={label} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}>
      <header><strong>{label}</strong>
        <button type="button" aria-label={ru?'Закрыть':'Close'} onClick={()=>dialog.current?.close()}><Icon name="close"/></button>
      </header>
      <div className="bee-hint">{ru ? 'Листайте макет по горизонтали' : 'Scroll horizontally to see the full design'}</div>
      <div className="bee-scroll" tabIndex={0}><img src={art+file+'.jpg'} alt={label}/></div>
    </dialog>
  </div>
}

export function BeelineCase({ language }: { language: Language }) {
  const ru = language === 'ru'
  const t = (a: string,b: string) => ru ? a : b
  const labels = [t('Обзор','Overview'),t('Интервью','Interviews'),t('Исследование','Research'),t('Сведения','Details'),t('Формат','Format'),t('Статус','Status'),t('Итог','Outcome')]
  const parameters: View[] = [
    {file:'income',label:t('2‑НДФЛ','Income'),caption:t('Для справки о доходах сотрудник выбирает организацию и отчётный год.', 'For proof of income, the employee selects an employer and a reporting year.')},
    {file:'employment',label:t('С места работы','Employment'),caption:t('В справку уже входят ФИО, должность, стаж и реквизиты компании. Кнопка «Сведения» открывает список дополнений.', 'The certificate already includes the employee’s name, position, length of service and company details. The Details button opens optional fields.')},
    {file:'extras',label:t('С дополнениями','With extras'),caption:t('Крестик рядом с добавленной строкой позволяет убрать её. Если нужного пункта нет, просьбу можно написать своими словами.', 'Remove any optional item with the cross beside it. If a detail is missing, describe it in the free-text field.')},
  ]
  return <article className="xp bee">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Билайн','Beeline')}<span>.</span> {t('Заказ справок','Document requests')}</h1>
      <p>{t('До встречи в банке осталось три рабочих дня. Успеет ли сотрудник получить справку о доходах? Я с нуля спроектировал для «Билайна» сервис заказа справок. Начал с интервью, проверил прототип с сотрудниками и вернулся к ним, когда сервис заработал.','There are three working days until a bank appointment. Will proof of income be ready? I designed Beeline’s document service from scratch, starting with interviews, testing a prototype and returning to employees once it was live.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="bee-cover">
      <div>{t('Когда забирать справку?', 'When can I pick it up?')}</div>
      <img src={art+'pending.jpg'} alt={t('Заявка на 2‑НДФЛ в личном кабинете. До готовности осталось три дня.', 'An income certificate request with three days left until it is ready.')}/>
    </div>

    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('Какие справки нужны чаще всего','Which documents come first?')}</h2>
      <div className="bee-split">
        <div>
          <p>{t('Когда я взялся за проект, заказать справку через такой сервис было нельзя. По частоте запросов я выбрал два документа для первой версии — справку о доходах и справку с места работы.','There was no dedicated service when I started. Request frequency led me to prioritise two documents, proof of income and proof of employment.')}</p>
          <p>{t('На интервью я выяснял, какие сведения нужны сотрудникам и как они хотят получить документ. Так появился порядок вопросов в форме. Сначала выбираем справку, затем уточняем содержание и в конце — формат выдачи.','I asked employees what the document had to include and how they wanted to receive it. That shaped the form sequence. Choose a document, specify its contents and then choose a format.')}</p>
        </div>
        <Example ru={ru} views={[{file:'type',label:t('Выбор типа справки','Choosing a certificate'),caption:t('Если ни один вариант не подходит, под списком есть ссылка для отдельного запроса.', 'A link below the two options lets employees request a different document.')}]} />
      </div>
    </section>

    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Четыре задания для проверки прототипа','Four tasks for the prototype test')}</h2>
      <div className="bee-study">
        <div>
          <p>{t('Я подготовил для участников четыре ситуации. Для каждой заранее описал ожидаемый путь, чтобы на тесте заметить, где сотрудник остановится или пойдёт другим путём.','I wrote four tasks and mapped the expected path for each so I could spot hesitation and unexpected choices.')}</p>
          <p>{t('В одном из заданий сотрудник сменил работодателя, а банку нужны сведения за два года. Я смотрел, как участник выбирает организацию и годы, а потом просил найти отправленную заявку и назвать срок готовности.','One task involved a change of employer and two years of income records. I watched participants select an organisation and years, then asked them to find the submitted request and tell me when it would be ready.')}</p>
          <p>{t('После теста я доработал макеты и передал их разработчикам. Ниже — два задания из плана исследования.','I revised the designs and handed them to engineering. Here are two tasks from the study plan.')}</p>
          <a className="xp-doc" href={figma('1718:105022')} target="_blank" rel="noreferrer">{t('План исследования в Figma','Research plan in Figma')}<Icon name="external" size={16}/></a>
        </div>
        <Example ru={ru} views={[
          {file:'research-4',label:t('Для банка','For a bank'),caption:t('Задание № 4. Выбрать работодателя и запросить электронную 2‑НДФЛ за два года.', 'Task 4. Select an employer and request a digital income certificate for two years.')},
          {file:'research-1',label:t('Стаж и должность','Employment history'),caption:t('Задание № 1. Проверить, указаны ли в справке должность и стаж, и заказать электронную версию.', 'Task 1. Check that the certificate includes the job title and length of service, then request a digital copy.')},
        ]}/>
      </div>
    </section>

    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Что должно быть в справке?', 'What should the certificate include?')}</h2>
      <p>{t('Банк может попросить подтвердить доход за конкретный год, а для визы может понадобиться справка с места работы с датами отпуска. Я сделал второй шаг разным для каждой справки. Сравните формы и посмотрите, какие сведения можно добавить.', 'A bank may ask for income for a specific year. A visa application might require proof of employment with leave dates. I tailored the second step to each document. Compare the forms and see which details can be added.')}</p>
      <Example ru={ru} views={parameters}/>
    </section>

    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <h2>{t('Скачать файл или зайти в офис?', 'Download a file or visit the office?')}</h2>
      <p>{t('Я показал срок подготовки до отправки заявки. Уже при выборе формата можно понять, хватит ли трёх рабочих дней и нужно ли планировать поездку в офис.', 'I put the turnaround time before submission. Employees can see whether three working days fit their plans and whether they need to visit the office.')}</p>
      <div className="bee-formats">
        <Example ru={ru} views={[{file:'digital', label:t('Электронная справка','Digital certificate'),caption:t('Справку с электронной подписью можно скачать в течение 30 дней после подготовки.', 'The digital certificate is electronically signed. The file is available to download for 30 days.')}]} />
        <Example ru={ru} views={[{file:'paper',label:t('Бумажная справка','Paper certificate'),caption:t('Для бумажной справки сразу видны адрес, этаж и номер кабинета. Место выдачи можно открыть на карте.', 'Paper pickup details include the address, floor and office number, with a link to the map.')}]} />
      </div>
    </section>

    <section data-chapter>
      <small>05 / {labels[5]}</small>
      <h2>{t('Как узнать, что справку уже можно забрать','When can I pick it up?')}</h2>
      <p>{t('Вернёмся к встрече в банке. Сотрудник заказал бумажную 2‑НДФЛ. Переключите статус на «Готово» и сравните даты в правой части заявки.', 'Back to the bank appointment. The employee requested a paper income certificate. Switch to Ready and compare the dates on the right.')}</p>
      <Example ru={ru} views={[
        {file:'pending',label:t('В процессе','In progress'),caption:t('Справку подготовят до 1 августа. В карточке уже есть адрес, а имя сотрудника, который выдаст документ, появится позже.', 'The certificate is due by 1 August. The address is visible, and the pickup contact will appear later.')},
        {file:'ready',label:t('Готово','Ready'),caption:t('Теперь дата показывает, до какого числа можно забрать справку — до 31 августа. Рядом с адресом появился контакт для получения.', 'The date now shows the pickup deadline, 31 August. The contact appears beside the address.')},
      ]}/>
    </section>

    <section data-chapter className="xp-outcome">
      <small>06 / {labels[6]}</small>
      <h2>{t('Вернулся к сотрудникам с работающим сервисом','Back to employees with the live service')}</h2>
      <p>{t('В личном кабинете я снова проверил весь путь. Мне было важно, сможет ли сотрудник после отправки найти свою заявку и понять, нужно ли уже идти в офис.','I ran another study in the employee portal. I wanted to see whether people could find their submitted request and tell if it was time to visit the office.')}</p>
      <p>{t('Для сотрудника, который собирается в банк, отправка заявки — только половина дела. Теперь в списке справок он видит, когда документ будет готов, а если выбрал бумажный экземпляр — где и у кого его забрать.', 'For someone preparing for a bank appointment, submission is only halfway there. The list now shows when the certificate will be ready and, for paper copies, where and from whom to collect it.')}</p>
      <a className="xp-doc" href={figma('1718:104982')} target="_blank" rel="noreferrer">{t('Сценарий заказа в Figma','Request flow in Figma')}<Icon name="external" size={16}/></a>
    </section>
    <a className="xp-next" href="#/projects/vtb"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('ВТБ · Кабинет агента','VTB · Agent portal')} <Icon name="external"/></h2></div></a>
  </article>
}
