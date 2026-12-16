import { useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import logo from '../assets/company-logos/beeline.svg?raw'
import next from '../assets/projects/vtb.webp'
import './case-layout.css'
import './beeline.css'

function design(node: string, label: string) {
  return <a className="xp-doc" href={figma(node)} target="_blank" rel="noreferrer">{label}<Icon name="external" size={16}/></a>
}

function RequestDemo({ language }: { language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const [employment, setEmployment] = useState(false)
  const [paper, setPaper] = useState(false)
  const [years, setYears] = useState(['2024'])
  const [details, setDetails] = useState<number[]>([])
  const types = [t('2-НДФЛ','Income (2-NDFL)'), t('С места работы','Employment')]
  const formats = [t('Электронная','Digital'), t('Бумажная','Paper')]
  const extras = [t('Планируемый отпуск','Planned leave'), t('Средняя зарплата','Average salary')]
  const field = employment ? t('Дополнительные сведения','Optional details') : t('Отчётные годы','Reporting years')
  const summary = employment ? details.map(i => extras[i]).join(', ') || t('Без дополнений','None') : years.join(', ')
  return <div className="bee-demo">
    <div className="bee-form">
      <div className="bee-brand">
        <span aria-label="Билайн" role="img" dangerouslySetInnerHTML={{ __html: logo }} />
        {t('Демо · Без отправки','Demo · No submission')}
      </div>
      <fieldset><legend>{t('Какая справка нужна?','Which certificate?')}</legend>
        {types.map((type,i) => <button key={type} aria-pressed={employment === !!i} onClick={() => setEmployment(!!i)}>{type}</button>)}
      </fieldset>
      <fieldset className="bee-multi"><legend>{field}</legend>
        {employment ? extras.map((extra,i) => <button key={extra} aria-pressed={details.includes(i)}
          onClick={() => setDetails(details.includes(i) ? details.filter(n => n !== i) : [...details,i])}>{extra}</button>)
          : ['2022','2023','2024'].map(year => <button key={year} aria-pressed={years.includes(year)}
            disabled={years.length === 1 && years.includes(year)}
            onClick={() => setYears(years.includes(year) ? years.filter(y => y !== year) : [...years,year].sort())}>{year}</button>)}
      </fieldset>
      <fieldset><legend>{t('В каком виде?','Which format?')}</legend>
        {formats.map((format,i) => <button key={format} aria-pressed={paper === !!i} onClick={() => setPaper(!!i)}>{format}</button>)}
      </fieldset>
    </div>
    <div className="bee-preview"><div className="bee-paper" aria-live="polite" aria-atomic="true">
      <small>{t('Ваша заявка','Your request')}</small>
      <h3>{types[Number(employment)]}</h3>
      <dl>
        <div><dt>{field}</dt><dd>{summary}</dd></div>
        <div><dt>{t('Форма справки','Format')}</dt><dd>{formats[Number(paper)]}</dd></div>
      </dl>
      {design(employment ? '1802:102952' : '1802:102884', t('Форма в Figma','Form in Figma'))}
    </div></div>
  </div>
}

export function BeelineCase({ language }: { language: Language }) {
  const t = (ru: string, en: string) => language === 'ru' ? ru : en
  const labels = [t('Обзор','Overview'),t('Исследование','Research'),t('Пример заявки','Demo'),t('Проверка','Testing'),t('Итог','Outcome')]
  const source = design('1718:61209', t('Проект в Figma','Project in Figma'))
  return <article className="xp bee">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Билайн','Beeline')}<span>.</span> {t('Заказ справок','Document requests')}</h1>
      <p>{t('Я спроектировал с нуля сервис, где сотрудники «Билайна» могут заказать справку о доходах или с места работы.','I designed a new service for Beeline employees to request proof of income or employment.')}</p>
      {source}
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="bee-cover"><h2>{t('Какие справки нужны чаще всего?','Which documents do people request most?')}</h2></div>
    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('Как я определил состав MVP','How I scoped the MVP')}</h2>
      <p>{t('В «Билайне» ещё не было такого сервиса. Чтобы решить, с каких документов начать, я изучил, какие справки сотрудники заказывали чаще всего.','Beeline had no service like this yet. To decide which documents to support first, I looked at how often employees requested each type of certificate.')}</p>
      <p>{t('Частота запросов помогла расставить приоритеты. А чтобы понять, что включить в форму заказа, я поговорил с сотрудниками. Спрашивал, какие сведения им нужны в справке и в каком виде они хотят её получить.','Request frequency helped me set priorities. To design the form, I asked employees what information they needed on the certificate and how they wanted to receive it.')}</p>
      <div className="bee-links">{design('1718:105022',t('Исследование в Figma','Research in Figma'))}{design('1718:104982',t('Схема заказа','Request flow'))}</div>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Одна заявка, две разные задачи','One form, two different needs')}</h2>
      <p>{t('Попробуйте заказать 2-НДФЛ сразу за два года. Затем выберите справку с места работы. Вместо списка лет появятся дополнительные сведения, например даты отпуска. Для обеих справок можно выбрать электронную или бумажную версию.','Try requesting an income certificate for two years. Then switch to proof of employment. Optional details like planned leave replace the year selector. Both certificates are available digitally or on paper.')}</p>
      <RequestDemo language={language}/>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Как я проверял сценарий заказа','How I tested the request flow')}</h2>
      <div className="bee-tests">
        <div><h3>{t('На макетах','In the prototype')}</h3>
          <p>{t('Я наблюдал за тем, как сотрудники заказывают справку на макетах. Отмечал, где они останавливались и какие действия отличались от тех, что я ожидал. По итогам тестирования доработал макеты и передал их разработчикам.','I watched employees request certificates using the prototype, noting where they paused or took unexpected steps. I revised the designs based on the sessions and handed them over to engineering.')}</p>
          {design('1802:102881',t('Выбор справки в Figma','Certificate selection in Figma'))}</div>
        <div><h3>{t('После разработки','After implementation')}</h3>
          <p>{t('Когда появилась рабочая версия, я провёл повторное исследование. Хотел проверить, могут ли сотрудники пройти весь путь так, как я задумал, от выбора справки до поиска своей заявки в списке.','Once the working version was ready, I ran a follow-up study to check whether employees could complete the flow as intended, from choosing a certificate to finding their request in the list.')}</p>
          {design('1802:102939',t('Список справок в Figma','Certificate list in Figma'))}</div>
      </div>
    </section>
    <section data-chapter className="xp-outcome">
      <small>04 / {labels[4]}</small>
      <h2>{t('Сотрудник сам выбирает, что будет в справке','Employees choose what goes into the document')}</h2>
      <p>{t('Теперь сотрудник может запросить сведения о доходах за несколько лет или добавить в справку с места работы среднюю зарплату. Все заявки собраны в одном списке.','Employees can request income records for several years or include their average salary in proof of employment. They can find all their requests in one list.')}</p>
      <p>{t('Я определил приоритеты первой версии по реальным запросам сотрудников, проверил форму с пользователями и вернулся к ним после разработки, чтобы оценить готовый сервис.','I based the first release on actual employee requests, tested the form with users and returned to evaluate the working service after development.')}</p>
      {source}
    </section>
    <a className="xp-next" href="#/projects/vtb"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('ВТБ · Внутренний продукт','VTB · Internal product')} <Icon name="external"/></h2></div></a>
  </article>
}
