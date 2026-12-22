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
      <p>{t('Банк просит подтвердить доход. Сотруднику важно знать, успеет ли он получить справку к встрече. Я провёл интервью с сотрудниками «Билайна», с нуля спроектировал сервис заказа справок и проверил его сначала на прототипе, а затем в личном кабинете.', 'A bank asks for proof of income. Will the certificate be ready in time for the appointment? I interviewed Beeline employees, designed a document request service from scratch and tested it first as a prototype and then in the employee portal.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="bee-cover">
      <div>{t('Когда забирать справку?', 'When can I pick it up?')}</div>
      <img src={art+'pending.jpg'} alt={t('Заявка на 2‑НДФЛ в личном кабинете. До готовности осталось три дня.', 'An income certificate request with three days left until it is ready.')}/>
    </div>

    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('С каких документов начать?', 'Which documents came first?')}</h2>
      <div className="bee-split">
        <div>
          <p>{t('Такого сервиса в «Билайне» ещё не было. Я изучил, какие справки сотрудники запрашивали чаще всего, и выбрал для первой версии две — о доходах и с места работы.', 'Beeline had no service like this yet. I looked at how often employees requested each document and chose two for the first release — proof of income and proof of employment.')}</p>
          <p>{t('В интервью я спрашивал, какие сведения нужны в документе и как удобнее его получить. Из этих вопросов сложились три шага заказа — выбрать справку, указать подробности и определиться с форматом.', 'I asked employees what their documents needed to include and how they wanted to receive them. Those questions shaped three steps — choose a document, specify the details and pick a format.')}</p>
        </div>
        <Example ru={ru} views={[{file:'type',label:t('Выбор типа справки','Choosing a certificate'),caption:t('Если ни один вариант не подходит, под списком есть ссылка для отдельного запроса.', 'A link below the two options lets employees request a different document.')}]} />
      </div>
    </section>

    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Как я проверял прототип с сотрудниками', 'How I tested the prototype with employees')}</h2>
      <div className="bee-study">
        <div>
          <p>{t('Для юзабилити-теста я подготовил четыре задания. В каждом описал ситуацию для участника, а для себя записал, как он может пройти путь от выбора справки до проверки срока выдачи.', 'I prepared four tasks for a usability test. Each had a brief for the participant and a separate path I expected them to follow, from selecting a document to checking its due date.')}</p>
          <p>{t('Например, сотрудник сменил работодателя, а банк попросил подтвердить доход за два года. Я наблюдал, как человек выбирает организацию и отчётные годы. После отправки заявки проверял, сможет ли он найти её в списке и сказать, когда получит документ.', 'In one task, an employee had changed employers and needed two years of income records for a bank. I watched how they selected the organisation and reporting years. After submission, I checked whether they could find the request and tell me when the document would be ready.')}</p>
          <p>{t('Я отмечал паузы и сравнивал действия участников со своим сценарием. По итогам теста доработал макеты и передал их в разработку.', 'I noted where participants paused and compared their actions with the path I had mapped. I then revised the designs and handed them to engineering.')}</p>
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
      <h2>{t('Когда идти за справкой и к кому?', 'When should I go, and who should I see?')}</h2>
      <p>{t('Вернёмся к встрече в банке. Сотрудник заказал бумажную 2‑НДФЛ. Переключите статус на «Готово» и сравните даты в правой части заявки.', 'Back to the bank appointment. The employee requested a paper income certificate. Switch to Ready and compare the dates on the right.')}</p>
      <Example ru={ru} views={[
        {file:'pending',label:t('В процессе','In progress'),caption:t('Справку подготовят до 1 августа. В карточке уже есть адрес, а имя сотрудника, который выдаст документ, появится позже.', 'The certificate is due by 1 August. The address is visible, and the pickup contact will appear later.')},
        {file:'ready',label:t('Готово','Ready'),caption:t('Теперь дата показывает, до какого числа можно забрать справку — до 31 августа. Рядом с адресом появился контакт для получения.', 'The date now shows the pickup deadline, 31 August. The contact appears beside the address.')},
      ]}/>
    </section>

    <section data-chapter className="xp-outcome">
      <small>06 / {labels[6]}</small>
      <h2>{t('Как я проверил готовый сервис', 'Testing the working service')}</h2>
      <p>{t('Когда появилась рабочая версия, я снова провёл исследование с сотрудниками. Проверял весь путь в личном кабинете, включая поиск уже отправленной заявки.', 'Once the service was working, I ran another study with employees. I tested the full journey in the portal, including finding a submitted request.')}</p>
      <p>{t('Для сотрудника, который собирается в банк, отправка заявки — только половина дела. Теперь в списке справок он видит, когда документ будет готов, а если выбрал бумажный экземпляр — где и у кого его забрать.', 'For someone preparing for a bank appointment, submission is only halfway there. The list now shows when the certificate will be ready and, for paper copies, where and from whom to collect it.')}</p>
      <a className="xp-doc" href={figma('1718:104982')} target="_blank" rel="noreferrer">{t('Сценарий заказа в Figma','Request flow in Figma')}<Icon name="external" size={16}/></a>
    </section>
    <a className="xp-next" href="#/projects/vtb"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('ВТБ · Кабинет агента','VTB · Agent portal')} <Icon name="external"/></h2></div></a>
  </article>
}
