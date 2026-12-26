import { useRef, useState } from 'react'
import { figma, type Language } from '../content'
import { Chapters, Choices } from './CaseControls'
import { Icon } from './Icon'
import cosmetics from '../assets/projects/magnit-cosmetic.webp'
import next from '../assets/projects/beeline.webp'
import './case-layout.css'
import './magnit-checkout.css'

const art = import.meta.env.BASE_URL + 'art/'

export function MagnitCheckoutCase({ language }: { language: Language }) {
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const [mode, setMode] = useState(0)
  const labels = [t('Обзор','Overview'),t('Интервью','Interviews'),t('Решение','Design'),t('Нет в наличии','Out of stock'),t('Самовывоз','Pickup'),t('Итог','Outcome')]
  const dialog = useRef<HTMLDialogElement>(null)
  const [selected, select] = useState<{src:string; title:string; node:string}>()
  function shot(file:string, title:string, caption:string, detail=false) {
    // Original Figma groups: Корзина / Поведение карточки / Адаптив and Самовывоз.
    const node = file.startsWith('pickup-') ? '1010:24075' : file === '4632-9849' ? '4632:9849' : '2802:39229'
    const src = art+'checkout/'+file+'.jpg'
    return <figure>
      <button type="button" className={detail?'mc-fragment':'mc-phone'} aria-label={t('Увеличить — ','Enlarge — ')+title}
        onClick={()=>{ select({src,title,node}); dialog.current?.showModal() }}>
        <img src={src} alt={title} loading="lazy"/>
      </button>
      <figcaption><strong>{title}</strong>{caption}</figcaption>
    </figure>
  }
  const comparison = [
    {
      photo: cosmetics,
      alt: t('Средства для ухода','Personal care products'),
      caption: t('Видны только товары «Магнит Косметик»','Only Magnit Cosmetic items are visible'),
      detail: t('Чтобы проверить, осталось ли молоко в корзине, нужно вернуться в продуктовый раздел.', 'To check whether the milk is still in the cart, you have to go back to groceries.'),
    },
    {
      photo: art+'cases/magnit-checkout.webp',
      alt: t('Молоко, шампунь и набор свёрл в одной корзине','Milk, shampoo and drill bits in one basket'),
      caption: t('Видны покупки из всех магазинов','Items from every store are visible'),
      detail: t('Под названием «Магнит Косметик» вы видите шампунь, а под названием «Магнит» — молоко.', 'You can stay in Magnit Cosmetic. Shampoo and milk appear in one list, each under its own store name.'),
    },
  ]

  return <article className="xp mc">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Магнит','Magnit')}<span>.</span> {t('Единая корзина','Unified cart')}</h1>
      <p>{t('Покупатели писали, что из корзины «Магнита» исчезают товары. В интервью я выяснил, почему так казалось, и за три месяца объединил покупки из трёх магазинов в одном списке. После этого выросла конверсия в заказ.','Shoppers reported that items were disappearing from Magnit carts. I investigated through interviews and brought three stores into one list in three months. Order conversion rose after the change.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="mc-cover">
      <div>{t('Куда делось молоко?', 'Where did the milk go?')}</div>
      <p>{t('Вы добавили молоко, перешли в «Магнит Косметик» за шампунем и открыли корзину. Внутри только шампунь.', 'You add milk, switch to Magnit Cosmetic for shampoo and open your cart. Only the shampoo is there.')}</p>
    </div>

    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('Куда делось молоко?','Where did the milk go?')}</h2>
      <div className="mc-story">
        <div>
          <p>{t('На интервью покупатели объяснили, чего ждали от корзины. Молоко и шампунь они выбрали в одном приложении, поэтому хотели проверить обе покупки вместе.','Shoppers explained what they expected in interviews. They picked milk and shampoo in the same app, so they expected to review them together.')}</p>
          <p>{t('Я проследил путь между разделами. Молоко по-прежнему лежало в продуктовой корзине. При переходе в «Магнит Косметик» приложение открывало другую корзину, а первая оставалась за пределами экрана.','I traced the switch between sections. The milk was still in the grocery cart. Opening Magnit Cosmetic brought up a different cart and hid the first one.')}</p>
        </div>
        <a className="mc-map" href={figma('1010:24075')} target="_blank" rel="noreferrer">
          <img src={art+'checkout/1010-24075.png'} alt={t('Схема переходов при оформлении и оплате заказа','Checkout and payment flow')} loading="lazy"/>
          <span>{t('Схема оформления заказа в Figma','Checkout flow in Figma')} <Icon name="external" size={16}/></span>
        </a>
      </div>
    </section>

    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Сначала я подписал каждую корзину','First I labelled each cart')}</h2>
      <p>{t('Я привёл корзины к одному виду и добавил названия магазинов. Теперь было понятно, почему в списке только шампунь. Чтобы проверить молоко, всё ещё приходилось возвращаться в продуктовый раздел.','I gave the carts a consistent layout and added store names. That explained why shoppers saw only shampoo. Checking the milk still meant going back to groceries.')}</p>
      <p>{t('Тогда я перенёс названия магазинов внутрь одной корзины. У каждого магазина появился свой раздел, а весь список стал доступен из любой точки приложения.','I moved the store names inside a shared cart. Each store got its own section and the full list became available from every store.')}</p>
      <div className="mc-compare">
        <div>
          <div className="mc-prompt">{t('Что видно из «Магнит Косметик»?','What can you see from Magnit Cosmetic?')}</div>
          <Choices items={[t('До объединения','Before'),t('Единая корзина','Unified cart')]} value={mode} change={setMode}/>
          <div className="mc-explanation" aria-live="polite">
            {comparison.map(({caption,detail},index) =>
              <div key={caption} aria-hidden={mode!==index}>
                <strong>{caption}</strong>
                <p>{detail}</p>
              </div>)}
          </div>
        </div>
        <img key={mode} src={comparison[mode].photo} alt={comparison[mode].alt}/>
      </div>
      <p className="mc-transition">{t('В общем списке важно случайно не удалить лишнее. На макетах видно, как при свайпе действие привязано к одной строке.', 'In a shared list, it matters which item you remove. These designs show how a swipe targets a single row.')}</p>
      <div className="mc-shots mc-actions">
        {shot('cart-swipe',t('Сдвиг строки влево','Swipe left'),t('Справа появляется кнопка «Удалить».','The Delete button appears on the right.'),true)}
        {shot('cart-remove',t('Полный свайп','Full swipe'),t('Красная полоса занимает всю строку. Остальные товары остаются на месте.','The red area fills the row. The other items stay in place.'),true)}
      </div>
    </section>

    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <h2>{t('А если товар действительно закончился?', 'What if an item really does sell out?')}</h2>
      <p>{t('Иногда товар и правда нельзя купить. Я оставил закончившийся рюкзак в списке, указал причину и предложил замену. Сравните, как меняется действие внизу экрана в зависимости от того, что ещё лежит в корзине.','Sometimes an item really is unavailable. I kept the sold-out backpack visible, explained why and offered a replacement. Compare the bottom action as the rest of the cart changes.')}</p>
      <div className="mc-shots mc-stock">
        {shot('cart-mixed',t('Часть товаров в наличии','Some items are available'),t('Щётки можно заказать, а для рюкзака подобрать замену.', 'The toothbrushes can be ordered and the backpack replaced.'))}
        {shot('4632-9849',t('Остался только рюкзак','Only the backpack remains'),t('Оформить заказ пока нельзя. Причина указана прямо на кнопке.', 'The checkout button explains why the order cannot go ahead.'))}
        {shot('cart-empty',t('Корзина пуста','Empty cart'),t('Когда в списке ничего нет, кнопка ведёт в каталог.', 'With no items left, the button takes shoppers to the catalogue.'))}
      </div>
      <div className="mc-shots mc-warning">
        <div>
          <h3>{t('Можно заказать только щётки?', 'Can I order just the toothbrushes?')}</h3>
          <p>{t('Да. Если в первом примере нажать «Оформить заказ», приложение предупредит, что уберёт рюкзак. Можно продолжить без него или вернуться в корзину и выбрать другой.', 'Yes. In the first example, checkout warns that the backpack will be removed. Shoppers can proceed without it or go back to choose another one.')}</p>
        </div>
        {shot('cart-warning',t('Предупреждение перед оформлением','Checkout warning'),'',true)}
      </div>
    </section>

    <section data-chapter>
      <small>04 / {labels[4]}</small>
      <h2>{t('Где забрать заказ?', 'Where can I pick up my order?')}</h2>
      <p>{t('Следующий вопрос после проверки списка — где забрать покупки. Я сгруппировал соседние магазины на карте. Если в выбранном районе нет точек выдачи, подсказка объясняет, как продолжить поиск.','After reviewing the list, shoppers need a pickup point. I grouped nearby stores on the map and added guidance when no locations are visible.')}</p>
      <div className="mc-shots mc-pickup">
        {shot('pickup-clusters',t('Несколько магазинов рядом','Nearby stores'),t('Число в кружке показывает, сколько точек в этой части города.', 'Each circle shows the number of stores in that area.'))}
        {shot('pickup-missing',t('В этом районе нет магазинов','No stores in view'),t('Подсказка предлагает передвинуть карту и поискать в другом районе.', 'A message suggests moving the map to check another area.'))}
      </div>
    </section>
    <dialog className="mc-view" ref={dialog} aria-label={selected?.title}
      onClick={event=>{if(event.target===event.currentTarget) dialog.current?.close()}}>
      <button type="button" aria-label={t('Закрыть','Close')} onClick={()=>dialog.current?.close()}><Icon name="close"/></button>
      {selected && <>
        <img src={selected.src} alt={selected.title}/>
        <a href={figma(selected.node)} target="_blank" rel="noreferrer">{t('Открыть в Figma','Open in Figma')} <Icon name="external" size={16}/></a>
      </>}
    </dialog>
    <section data-chapter className="xp-outcome">
      <small>05 / {labels[5]}</small>
      <h2>{t('Молоко и шампунь в одном списке','Milk and shampoo in one list')}</h2>
      <p>{t('После объединения корзин выросла конверсия в заказ. В отзывах покупатели реже писали, что товары пропали.', 'After we combined the carts, order conversion rose and fewer reviews mentioned missing items.')}</p>
      <p>{t('В этом проекте я дважды использовал один и тот же элемент — название магазина. Сначала подпись объясняла, куда попал покупатель. В общей корзине она помогает понять, откуда привезут каждый товар.','The same store label did two jobs in this project. At first it told shoppers where they were. In the shared cart it tells them where each item comes from.')}</p>
    </section>
    <a className="xp-next" href="#/projects/beeline"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Билайн · Заказ справок','Beeline · Document requests')} <Icon name="external"/></h2></div></a>
  </article>
}
