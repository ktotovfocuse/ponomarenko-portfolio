import { useRef, type ReactNode } from 'react'
import type { Language } from '../content'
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

export function Picture({src,label,ru}:{src:string;label:string;ru:boolean}) {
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

export function SceneBlock({id,language,children,plain=false}:{id:Scene;language:Language;children?:ReactNode;plain?:boolean}) {
  const ru=language==='ru'
  const src=art+'cases/'+id+'.webp'
  const label=captions[id][ru?0:1]
  const scene=plain
    ? <img className="cv-picture" src={src} alt={label} loading="lazy"/>
    : <Picture src={src} ru={ru} label={(ru?'Иллюстрация · ':'Illustration · ')+label}/>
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

export function DocumentPair({language}:{language:Language}) {
  const ru=language==='ru'
  return <div className="cv-docs">
    <Picture src={art+'cases/income.webp'} ru={ru} label={ru?'Пример заявки · Выбор отчётных лет':'Example · Reporting years'}/>
    <Picture src={art+'cases/employment.webp'} ru={ru} label={ru?'Пример заявки · Дополнительные сведения':'Example · Optional details'}/>
  </div>
}
