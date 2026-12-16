import { ArtIcon } from './ArtIcon'
import { useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import magnitLogo from '../assets/company-logos/magnit.svg?raw'
import basket from '../assets/projects/magnit-checkout.webp'
import beauty from '../assets/projects/magnit-cosmetic.webp'
import delivery from '../assets/projects/magnit-post-checkout.webp'
import next from '../assets/projects/beeline.webp'
import './case-layout.css'
import './magnit-checkout.css'

export function MagnitCheckoutCase({ language }: { language: Language }) {
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const [unified, setUnified] = useState(false)
  const [store, setStore] = useState(1)
  const labels = [t('Обзор','Overview'),t('Исследование','Research'),t('Решение','Design'),t('Сравнение','Comparison'),t('Макеты','Designs'),t('Итог','Outcome')]
  const stores = [
    [t('Магнит','Magnit'),t('Молоко','Milk'),'milk'],
    [t('Магнит Косметик','Magnit Cosmetic'),t('Шампунь','Shampoo'),'shampoo'],
    [t('Магнит Аптека','Magnit Pharmacy'),t('Пластыри','Bandages'),'bandages'],
    [t('Аренда инструментов','Tool rental'),t('Дрель','Drill'),'drill'],
  ] as const
  const designs = [
    {node:'1010:24075', image:basket, label:t('Оформление и оплата','Checkout and payment')},
    {node:'2349:210208', image:beauty, label:t('Магнит Косметик','Magnit Cosmetic')},
    {node:'2989:202462', image:delivery, label:t('Статус заказа','Order tracking')},
  ]
  const source = <a className="xp-doc" href={figma(designs[0].node)} target="_blank" rel="noreferrer">{t('Оформление заказа в Figma','Checkout in Figma')}<Icon name="external" size={16}/></a>
  return <article className="xp mc">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Магнит','Magnit')}<span>.</span> {t('Единая корзина','Unified cart')}</h1>
      <p>{t('Примерно за три месяца я объединил корзины разных магазинов «Магнита». Теперь при переходе между разделами приложения покупатель видит все выбранные товары.','In about three months I brought Magnit’s store carts together. Shoppers can now see everything they picked as they move between sections of the app.')}</p>
      {source}
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="mc-cover">
      <div>{t('Продуктовый дизайн · Мобильное приложение','Product design · Mobile app')}
        <h2>{t('Куда пропали мои товары?','Where did my items go?')}</h2>
      </div>
    </div>
    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('Одно приложение, несколько корзин','One app, several carts')}</h2>
      <p>{t('Представьте, что вы добавили молоко в корзину, перешли в «Магнит Косметик» за шампунем и открыли корзину снова. Шампунь на месте. А где молоко?','Imagine adding milk to your cart, switching to Magnit Cosmetic for shampoo and opening the cart again. The shampoo is there. Where’s the milk?')}</p>
      <p>{t('Когда я пришёл в «Магнит», у каждого раздела приложения была своя корзина. В разделах «Магнит», «Магнит Косметик», «Магнит Аптека» и «Аренда инструментов» корзины выглядели по-разному и показывали только товары своего магазина.','When I joined Magnit, groceries, cosmetics, pharmacy and tool rental each had a separate cart. Each looked different and showed only items from that store.')}</p>
      <p>{t('В отзывах часто жаловались на пропажу товаров. Я поговорил с покупателями и выяснил, что их тревожило ещё и резкое изменение интерфейса. Некоторые думали, что попали в другой сервис, и даже подозревали мошенничество.','Reviews often mentioned missing items. In interviews I learned that the sudden change in appearance also worried shoppers. Some thought they had left Magnit and even suspected fraud.')}</p>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Как я объединил корзины','How I brought the carts together')}</h2>
      <div className="mc-stages">
        <div><h3>{t('Сначала — общий дизайн','First, a consistent design')}</h3>
          <p>{t('Я привёл корзины к одному виду и добавил пояснения, к какому магазину относится каждая из них. Так покупатель мог понять, почему в «Магнит Косметик» виден только шампунь и где искать продукты.','I gave the carts a consistent design and explained which store each belonged to. Shoppers could understand why only shampoo appeared in Cosmetics and where to find their groceries.')}</p></div>
        <div><h3>{t('Затем — общий список','Then, a shared list')}</h3>
          <p>{t('Корзины всё ещё оставались раздельными. Чтобы проверить все покупки, приходилось вспоминать, в каких разделах лежат товары. Я добился объединения корзин. Теперь из любого магазина можно увидеть весь список с разбивкой по магазинам.','The carts were still separate. Reviewing everything meant remembering which sections to revisit. I pushed through a unified cart where items from every store are visible together, grouped by store.')}</p></div>
      </div>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('Что видно из каждого магазина','What shoppers see in each store')}</h2>
      <p>{t('В примере уже выбраны четыре товара. Переключайтесь между магазинами, затем включите единую корзину и попробуйте снова.','Four items are already selected in this example. Switch stores, then try the same thing with the unified cart.')}</p>
      <div className="mc-demo">
        <div>
          <div className="mc-brand">
            <span aria-hidden="true" dangerouslySetInnerHTML={{__html:magnitLogo}}/>
            {t('Интерактивная схема','Interactive diagram')}
          </div>
          <div className="mc-mode">{[t('Раздельные корзины','Separate carts'),t('Единая корзина','Unified cart')].map((name,i)=>
            <button key={name} aria-pressed={unified===Boolean(i)} onClick={()=>setUnified(Boolean(i))}>{name}</button>)}</div>
          <div className="mc-shops">{stores.map(([name,,icon],i)=>
            <button key={name} aria-pressed={i===store} onClick={()=>setStore(i)}><span aria-hidden="true"><ArtIcon name={icon}/></span>{name}</button>)}</div>
        </div>
        <div className="mc-receipt" aria-live="polite">
          <small>{t('Открыт раздел','Current section')} · {stores[store][0]}</small>
          <h3>{t('Корзина','Cart')} <span>{unified?4:1} {t('из 4','of 4')}</span></h3>
          {stores.map(([name,item,icon],i)=>(unified||store===i)&&
            <div key={name}><span aria-hidden="true"><ArtIcon name={icon}/></span><div>{item}<span>{name}</span></div></div>)}
          <footer>{unified?t('Все четыре товара видны, даже если сменить магазин.','All four items stay visible when you switch stores.'):t('Остальные три товара доступны только в корзинах других магазинов.','The other three items are only visible in their own stores’ carts.')}</footer>
        </div>
      </div>
    </section>
    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <h2>{t('От оформления до получения заказа','From checkout to delivery')}</h2>
      <div className="mc-designs">{designs.map(({node,image,label})=>
        <a key={node} href={figma(node)} target="_blank" rel="noreferrer"><img src={image} alt="" loading="lazy"/>{label}<span>Figma ↗</span></a>)}</div>
    </section>
    <section data-chapter className="xp-outcome">
      <small>05 / {labels[5]}</small>
      <h2>{t('Все покупки в одной корзине','One cart for every store')}</h2>
      <dl className="mc-results">
        <div>
          <dt>{t('Что получил покупатель','For shoppers')}</dt>
          <dd>{t('Теперь из любого раздела видно, что уже выбрано и из какого магазина каждый товар. Можно добавить шампунь в «Магнит Косметик» и сразу проверить, что молоко из «Магнита» осталось в корзине.','Shoppers can see every item and its store from any section. After adding shampoo in Magnit Cosmetic, they can check that the milk from Magnit is still in the cart.')}</dd>
        </div>
        <div>
          <dt>{t('Чего я добился','My contribution')}</dt>
          <dd>{t('В интервью я выяснил, почему покупатели считали товары потерянными. Сначала я унифицировал дизайн корзин и обозначил, к какому магазину относится каждая. Затем добился их объединения в одну. Вся работа заняла около трёх месяцев.','Interviews helped me understand why shoppers thought items had disappeared. I first unified the design and identified the store behind each cart, then brought the carts together. The work took about three months.')}</dd>
        </div>
        <div>
          <dt>{t('Результат для бизнеса','Business impact')}</dt>
          <dd>{t('После объединения корзин конверсия выросла. Стало меньше негативных отзывов о пропавших товарах. Покупатели реже опасались, что при смене магазина вышли из приложения «Магнита».','Conversion rose after the carts were unified. Fewer reviews mentioned missing items or concerns about being redirected outside the app.')}</dd>
        </div>
      </dl>
      {source}
    </section>
    <a className="xp-next" href="#/projects/beeline"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Билайн · Заказ справок','Beeline · Document requests')} <Icon name="external"/></h2></div></a>
  </article>
}
