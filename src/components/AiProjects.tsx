import { PatternGallery } from './PatternGallery'
import { AiExamples, CounterActions, CounterDemo } from './AiExamples'
import { useRef, useState } from 'react'
import type { Language } from '../content'
import { HeadingText } from './HeadingText'
import { Icon } from './Icon'
import { aiSlugs, aiStories, type AiSlug } from './ai-stories'
import './ai-projects.css'

export function AiProjects({language}: {language: Language}) {
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const stories = aiStories(language)
  return <section id="ai" className="section" aria-labelledby="ai-title">
    <h2 id="ai-title" className="section-title"><HeadingText text={t('Проектирую и запускаю продукты с ИИ','Designing and shipping products with AI')} accentStart={4} accentCount={2}/></h2>
    <p className="ai-lead">{t('Я продумываю логику и дизайн.', 'I design the flows and interface.')}<br/>{t('С Codex пишу и проверяю код.', 'I write and test code with Codex.')}</p>
    <div className="ai-cards">{aiSlugs.map(slug=>
      <a key={slug} href={'#/ai/'+slug} className={'ai-cover ai-'+slug}>
        <CaseArt slug={slug}/>
        <span className="ai-arrow"><Icon name="external" size={20}/></span>
        <h3>{stories[slug].title}</h3>
        <p>{stories[slug].subtitle}</p>
      </a>
    )}</div>
  </section>
}

export function AiCase({language, slug}: {language:Language, slug:AiSlug}) {
  const stories = aiStories(language)
  const story = stories[slug]
  const next = aiSlugs[(aiSlugs.indexOf(slug)+1)%aiSlugs.length]
  const ru = language==='ru'
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const prototype=useRef<HTMLDivElement>(null)
  return <article className="ai-case">
    <header>
      <a className="case-back" href="#ai"><Icon name="back"/>{t('Проекты с ИИ','AI projects')}</a>
      <h1>{story.title}<span>.</span></h1>
      <p>{story.intro}</p>
    </header>
    {slug==='design-system' ? <PatternGallery ru={ru}/> :
      <div className={'ai-play ai-'+slug}>
        {slug==='workflow'&&<img className="workflow-icon" src={import.meta.env.BASE_URL+'art/ai/counter-icon.svg'} alt={t('Счётчик','Counter')}/>}
        <div><h2>{stories[slug].demo}</h2>{'hint' in story&&<p>{story.hint}</p>}{slug==='counter'&&<CounterActions ru={ru}/>}</div>
        {slug==='counter' ? <CounterDemo ru={ru}/> : <WorkflowDemo ru={ru} start={()=>prototype.current?.scrollIntoView({block:"start"})}/>}
      </div>}
    <div className="ai-steps">{story.steps.map(([title,text],i)=>
      <div key={i} ref={i===1?prototype:null} className="story-step">
        <span className="story-number">0{i+1}</span><h3>{title}</h3><p>{text}</p>
        <AiExamples slug={slug} step={i} ru={ru}/>
      </div>
    )}</div>
    <a className="xp-next ai-next" href={'#/ai/'+next}>
      <CaseArt slug={next}/>
      <div>{t('Смотреть следующий кейс','View next case')}<h2>{stories[next].title} <Icon name="external"/></h2></div>
    </a>
  </article>
}

function WorkflowDemo({ru,start}:{ru:boolean;start:()=>void}) {
  const [step,select]=useState(0)
  const t=(a:string,b:string)=>ru?a:b
  const stages=[
    [t('Решение','Decision'),t('Объём можно набрать по частям. Если в поле уже 100 мл, кнопка «+200» доведёт порцию до 300 мл.', 'Build the serving in steps. With 100 ml in the field, +200 brings it to 300 ml.')],
    [t('Задание Codex','Brief for Codex'),t('Я задал два условия. Кнопка «Добавить» сохраняет запись, а закрытие панели оставляет итог прежним.', 'I specified two outcomes. Save only on Add. Keep the old total when the sheet closes.')],
    [t('Проверка','Test'),t('После отмены должно остаться 1 000 мл. После добавления стакана на 300 мл — 1 300 мл.', 'Cancel should leave 1,000 ml. Adding a 300 ml glass should give 1,300 ml.')]
  ]
  return <div className="workflow-demo">
    <div className="story-switch">{stages.map(([label],i)=>
      <button key={label} aria-pressed={step===i} onClick={()=>select(i)}>{label}</button>)}</div>
    <p aria-live="polite">{stages[step][1]}</p>
    <CounterActions ru={ru}/>
    <button className="workflow-preview" onClick={start}>{t('Попробовать в браузере','Try in browser')} <Icon name="down" size={16}/></button>
  </div>
}

function CaseArt({slug}:{slug:AiSlug}) {
  const files = {
    workflow:['counter-icon.svg'],
    counter:['charts.webp','home.webp'],
    'design-system':['inputs.webp','buttons.webp']
  }
  return <div className={'ai-art art-'+slug} aria-hidden="true">
    {files[slug].map(file=><img key={file} loading="lazy" src={import.meta.env.BASE_URL+'art/ai/'+file} alt=""/>)}
  </div>
}
