import { useRef, useState, type ReactNode } from 'react'
import type { Language } from '../content'
import vtb from '../assets/career/vtb.jpg'
import iyno from '../assets/career/iyno.jpg'
import flat from '../assets/projects/dream-flat.webp'
import './case-visual.css'

const art = import.meta.env.BASE_URL+'art/'
const captions = {
  x5:['Один компонент в цветах трёх торговых сетей','One component across three retail brands'],
  seetoo:['Гость выбирает время, ресторан готовит стол к его приходу','Guests choose a time and the restaurant prepares their table'],
  'magnit-restaurants':['На кухне важно различать порции одного блюда','The kitchen needs to tell two portions of the same dish apart'],
  'magnit-parcels':['Получатель забирает посылку, отправитель видит статус','The recipient gets the parcel and the sender sees its status'],
  'magnit-checkout':['Молоко, шампунь и свёрла в одной корзине','Milk, shampoo and drill bits in one cart'],
  beeline:['Сотрудник выбирает тип справки и заполняет заявку','An employee selects a document and fills in the request'],
  'go-money':['Стоимость такси делят только пассажиры','Only the passengers share the fare'],
  counter:['У воды, чтения и зарядки свои единицы измерения','Water, reading and exercise each need a different measure'],
  workflow:['Проверка прототипа на экране телефона','Checking the prototype on a phone'],
  'design-system':['Палитра и типографика в каталоге компонентов','Color and typography in the component library'],
  gamebrows:['Два оформления одного игрового каталога','Two themes for one game catalog'],
  wildberries:['Работа с показателями на складе','Reviewing warehouse metrics'],
  'magnit-system':['Витрина покупателя и рабочий список сотрудника','A customer storefront and a staff inventory list'],
  'dream-flat':['Цвет и материалы в интерьере гостиной','Color and materials in a living room'],
  iyno:['От модели дома к отдельным строительным работам','From a building model to individual tasks'],
  vtb:['Обзор заявок в кабинете агента','An overview of leads in the agent dashboard']
}
type Scene = keyof typeof captions

function Picture({src,label,ru}:{src:string;label:string;ru:boolean}) {
  const box=useRef<HTMLDialogElement>(null)
  return <figure className="cv-picture">
    <button type="button" onClick={()=>box.current?.showModal()} aria-label={(ru?'Увеличить — ':'Enlarge — ')+label}>
      <img src={src} loading="lazy" alt={label}/><span aria-hidden="true">＋</span>
    </button>
    <figcaption>{label}</figcaption>
    <dialog ref={box} aria-label={label} onClick={()=>box.current?.close()}>
      <img src={src} alt={label} loading="lazy"/>
      <button type="button" aria-label={ru?'Закрыть':'Close'}>×</button>
    </dialog>
  </figure>
}

export function SceneBlock({id,language,children}:{id:Scene;language:Language;children?:ReactNode}) {
  const ru=language==='ru'
  const scene=<Picture src={art+'cases/'+id+'.webp'} ru={ru} label={(ru?'Иллюстрация · ':'Illustration · ')+captions[id][ru?0:1]}/>
  return children ? <div className="cv-pair"><div>{children}</div>{scene}</div> : scene
}

type Shot = [file:string,ru:string,en:string]
const shots = {
  x5:[['devices/x5.webp','Мокап редактора компонентов','Component editor mockup']],
  'magnit-restaurants':[
    ['devices/magnit-checkout-0.webp','Выбор ресторана','Restaurant list'],
    ['devices/magnit-checkout-1.webp','Меню','Menu'],
    ['magnit-food-admin.png','Заказы в панели ресторана','Restaurant orders']
  ],
  counter:[['ai/cover-counter.webp','Мокап приложения на Android','Android app mockup']],
  'design-system':[['ai/cover-design-system.webp','Мокап вариантов кнопки в редакторе','Button editor mockup']],
  workflow:[['ai/cover-workflow.webp','Иллюстрация · От эскиза к прототипу','Illustration · From sketch to prototype']]
} satisfies Record<string,Shot[]>

export function FocusShot({id,language}:{id:keyof typeof shots;language:Language}) {
  const ru=language==='ru'
  return <div className={'cv-focus cv-'+id}>
    {shots[id].map(([file,ruLabel,enLabel])=>
      <Picture key={file} src={art+file} label={ru?ruLabel:enLabel} ru={ru}/>)}
  </div>
}

export function ProjectStudy({id,language}:{id:string;language:Language}) {
  const ru=language==='ru'
  const t=(a:string,b:string)=>ru?a:b
  const [dark,setDark]=useState(false)
  const [added,setAdded]=useState(false)
  const project={
    vtb:[vtb,t('Воронка заявок','Lead funnel'),t('Воронка показывает, сколько заявок дошло до каждого этапа. Рядом можно сравнить активность по дням и посмотреть показатели отдельных сотрудников.','The funnel shows how many leads reach each stage. The adjacent chart tracks daily activity, with individual results below.')],
    iyno:[iyno,t('Работы на модели здания','Tasks on the building model'),t('Слева можно найти элемент здания, а справа сопоставить его с моделью и перечнем работ. Так видно, к какой части проекта относятся расходы.','The list on the left connects building elements to the model and tasks on the right, putting costs in context.')],
    'dream-flat':[flat,t('Палитра комнаты','Room palette'),t('Сравните два варианта гостиной. В одном акцент даёт зелёная обивка, в другом — тёплый свет и фактура дерева.','Compare two living rooms. One highlights green upholstery, the other uses warm light and wood grain.')]
  }[id]
  const game=id==='gamebrows', retail=id==='magnit-system'
  const title=game?t('Один каталог в двух темах','One catalog in two themes'):retail?t('Один товар, две роли','One item, two roles'):t('Показатели в светлой и тёмной темах','Metrics in light and dark modes')
  const description=game?t('Сравните фон, текст и основное действие в карточке игры. Акцент помогает найти кнопку при смене темы.','Compare the background, type and primary action. The accent keeps the button visible across themes.'):retail?t('Покупатель добавляет товар в корзину, сотрудник сверяет остаток. Переключите роль и сравните действия в карточке.','A shopper adds an item to the cart. Staff check stock. Switch roles to compare the actions.'):t('Переключите тему и сравните контраст подписей и столбцов. Значения и порядок дней остаются прежними.','Switch themes to compare labels and bars while keeping the data and day order fixed.')
  return <div className="cv-study">
    <SceneBlock id={id as Scene} language={language}>
      <h2>{project?.[1]??title}</h2><p>{project?.[2]??description}</p>
    </SceneBlock>
    {project ? <Picture src={project[0]} label={id==='dream-flat'?t('Вариант с тёплым освещением','Warm lighting concept'):project[1]} ru={ru}/> :
    <div className="cv-demo" data-project={id}>
      <div className="story-switch">{(retail?[t('Покупатель','Customer'),t('Сотрудник','Staff')]:[t('Светлая','Light'),t('Тёмная','Dark')]).map((label,i)=>
        <button key={i} aria-pressed={dark===!!i} onClick={()=>setDark(!!i)}>{label}</button>)}</div>
      <div className="cv-sample" data-dark={!retail&&dark}>
        {game||retail ? <>
          <img src={retail?art+'miniatures/milk.webp':art+'cases/gamebrows.webp'} alt=""/>
          <strong>{retail?t('Молоко · 1 л','Milk · 1 L'):t('Библиотека игр','Game library')}</strong>
          {retail&&dark?<span>{t('В наличии · 24 шт.','In stock · 24 units')}</span>:<button aria-pressed={added} onClick={()=>setAdded(!added)}>{added?(retail?t('В корзине ✓','In cart ✓'):t('В избранном ✓','Saved ✓')):(retail?t('В корзину','Add to cart'):t('В избранное','Save'))}</button>}
        </>:<>
          <strong>{t('Заказы за неделю','Weekly orders')}</strong>
          <div className="cv-bars">{[42,70,53,85,62,92,77].map((n,i)=><div key={i}><span>{n}</span><i style={{height:n+'px'}}/>{(ru?'Пн Вт Ср Чт Пт Сб Вс':'Mo Tu We Th Fr Sa Su').split(' ')[i]}</div>)}</div>
        </>}
      </div>
      <span>{t('Интерактивная иллюстрация с условными данными','Interactive illustration with sample data')}</span>
    </div>}
  </div>
}

export function DocumentPair({language}:{language:Language}) {
  const ru=language==='ru'
  return <div className="cv-docs">
    <Picture src={art+'cases/income.webp'} ru={ru} label={ru?'Пример заявки · Выбор отчётных лет':'Example · Reporting years'}/>
    <Picture src={art+'cases/employment.webp'} ru={ru} label={ru?'Пример заявки · Дополнительные сведения':'Example · Optional details'}/>
  </div>
}
