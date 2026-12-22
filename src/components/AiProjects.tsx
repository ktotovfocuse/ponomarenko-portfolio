import { AiExamples, CounterActions, CounterDemo } from './AiExamples'
import { useRef, useState } from 'react'
import type { Language } from '../content'
import { HeadingText } from './HeadingText'
import { Icon } from './Icon'
import { aiSlugs, aiStories, type AiSlug } from './ai-stories'
import './ai-projects.css'

const goal = 2000
const portion = 250

export function AiProjects({language}: {language: Language}) {
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const stories = aiStories(language)
  return <section id="ai" className="section" aria-labelledby="ai-title">
    <h2 id="ai-title" className="section-title"><HeadingText text={t('Проектирую и запускаю продукты с ИИ','Designing and shipping products with AI')} accentStart={4} accentCount={2}/></h2>
    <p className="ai-lead">{t('Я продумываю логику и дизайн.', 'I design the flows and interface.')}<br/>{t('С Codex пишу и проверяю код.', 'I write and test code with Codex.')}</p>
    <div className="ai-cards">{aiSlugs.map(slug=>
      <a key={slug} href={'#/ai/'+slug} className={'ai-cover ai-'+slug}>
        <div className="ai-art" aria-hidden="true">
          <img src={import.meta.env.BASE_URL+'art/ai/cover-'+slug+'.webp'} loading="lazy" alt=""/>
        </div>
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
  const [water, setWater] = useState(1000)
  const [pink, setPink] = useState(false)
  const [radius, setRadius] = useState(16)
  const unit = t('мл', 'ml')
  return <article className="ai-case">
    <header>
      <a className="case-back" href="#ai"><Icon name="back"/>{t('Проекты с ИИ','AI projects')}</a>
      <h1>{story.title}<span>.</span></h1>
      <p>{story.intro}</p>
    </header>
    <div className={'ai-play ai-'+slug} data-pink={pink} style={{'--demo-radius':radius+'px'} as React.CSSProperties}>
      {slug==='workflow'&&<img className="water-art" src={import.meta.env.BASE_URL+'art/ai/water.webp'} alt=""/>}
      <div><h2>{story.demo}</h2>{slug!=='workflow'&&<p>{story.hint}</p>}</div>
      {slug==='counter' ? <CounterDemo ru={ru}/> : slug==='design-system' ? <div className="ai-pair">

        <div className="ai-stage">
          <div className="ai-widget ai-kit">
            <div role="group" aria-label={t('Цвет','Color')}>
              {[false,true].map(value=><button key={String(value)} aria-pressed={pink===value} onClick={()=>setPink(value)}>
                <i className={value?'pink':'blue'}/>{value?t('Розовый','Pink'):t('Синий','Blue')}
              </button>)}
            </div>
            <strong>{t('Скругление','Corners')}</strong>
            <div role="group" aria-label={t('Скругление','Corners')}>
              {[4,16,999].map(r=><button key={r} aria-label={r===999?t('Полное','Full'):r+' px'} aria-pressed={radius===r} onClick={()=>setRadius(r)}>
                <i style={{borderRadius:(r===999 ? r : r/2.5)+'px'}}/>
              </button>)}
            </div>
          </div>
        </div>

        <div className="ai-stage">
          <div className="ai-widget">
            <strong>💧 {t('Вода','Water')}</strong>
            <output>{water} / {goal} {unit} {water >= goal && '✓'}</output>
            <progress value={water} max={goal} aria-label={t('Дневная цель','Daily goal')}/>
            <div className="ai-water">
              <button disabled={!water} aria-label={t('Убрать 250 мл','Remove 250 ml')} onClick={()=>setWater(w=>w-portion)}>−</button>
              <button onClick={()=>setWater(w=>w+portion)}>+ {portion} {unit}</button>
            </div>
          </div>
        </div>
      </div> : <WorkflowDemo ru={ru} start={()=>prototype.current?.scrollIntoView({block:"center"})}/>}
    </div>
    <div className="ai-steps">{story.steps.map(([title,text],i)=>
      <div key={i} ref={i===1?prototype:null} className="story-step">
        <span className="story-number">0{i+1}</span><h3>{title}</h3><p>{text}</p>
        <AiExamples slug={slug} step={i} ru={ru}/>
      </div>
    )}</div>
    <a className="xp-next ai-next" href={'#/ai/'+next}>
      <img loading="lazy" src={import.meta.env.BASE_URL+'art/ai/cover-'+next+'.webp'} alt=""/>
      <div>{t('Следующий проект','Next project')}<h2>{stories[next].title} <Icon name="external"/></h2></div>
    </a>
  </article>
}

function WorkflowDemo({ru,start}:{ru:boolean;start:()=>void}) {
  const [step,select]=useState(0)
  const t=(a:string,b:string)=>ru?a:b
  const stages=[
    [t('Решение','Decision'),t('Оставляю обычный стакан на 250 мл выбранным заранее. Если налил меньше, можно выбрать другую порцию без клавиатуры.', 'I preselect a regular 250 ml glass and offer smaller servings without a keyboard.')],
    [t('Задание Codex','Brief for Codex'),t('Открой панель с выбранными 250 мл. Добавь варианты 100 и 150 мл. Обнови итог только после нажатия «Применить».', 'Open the sheet with 250 ml selected. Offer 100 and 150 ml as alternatives. Update the total only on Apply.')],
    [t('Проверка','Test'),t('В демо уже записан литр воды. Добавьте стакан и проверьте, что итог изменится только после нажатия «Применить».', 'The demo starts with a litre. Add a glass and check that the total changes only after you tap Apply.')]
  ]
  return <div className="workflow-demo">
    <div className="story-switch">{stages.map(([label],i)=>
      <button key={label} aria-pressed={step===i} onClick={()=>select(i)}>{label}</button>)}</div>
    <p aria-live="polite">{stages[step][1]}</p>
    <CounterActions ru={ru}/>
    <button className="workflow-preview" onClick={start}>{t('Попробовать в браузере','Try in browser')} <Icon name="down" size={16}/></button>
  </div>
}
