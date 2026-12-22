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
      <p>{t('Покупатели «Магнита» жаловались, что из корзины пропадают товары. Я отвечал за дизайн корзины. За три месяца я разобрался в причине и объединил покупки из разных магазинов в одном списке.', 'Magnit shoppers kept reporting that items disappeared from their carts. I traced the problem and brought the stores’ carts together in three months.')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="mc-cover">
      <div>{t('Куда делось молоко?', 'Where did the milk go?')}</div>
      <p>{t('Вы добавили молоко, перешли в «Магнит Косметик» за шампунем и открыли корзину. Внутри только шампунь.', 'You add milk, switch to Magnit Cosmetic for shampoo and open your cart. Only the shampoo is there.')}</p>
    </div>

    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{t('У каждого магазина была своя корзина','Each store had its own cart')}</h2>
      <div className="mc-story">
        <div>
          <p>{t('Из интервью я узнал, что покупатели ждали увидеть молоко и в «Магнит Косметик». Они выбирали товары в одном приложении и рассчитывали найти их в одной корзине.', 'In interviews, shoppers told me they expected to find their groceries in the cosmetics section too. They were shopping in one app, so they expected one cart.')}</p>
          <p>{t('Молоко по-прежнему лежало в продуктовой корзине. В разделе косметики менялись и список, и само оформление. Некоторые покупатели даже опасались, что попали на сайт мошенников.', 'The milk was still in the grocery cart. In the cosmetics section, both the contents and the design changed. Some shoppers worried they had landed on a fraudulent site.')}</p>
        </div>
        <a className="mc-map" href={figma('1010:24075')} target="_blank" rel="noreferrer">
          <img src={art+'checkout/1010-24075.png'} alt={t('Схема переходов при оформлении и оплате заказа','Checkout and payment flow')} loading="lazy"/>
          <span>{t('Схема оформления заказа в Figma','Checkout flow in Figma')} <Icon name="external" size={16}/></span>
        </a>
      </div>
    </section>

    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Одного названия магазина оказалось мало','A store label only solved part of the problem')}</h2>
      <p>{t('Сначала я привёл корзины к одному виду и подписал каждую. Стало понятно, в каком магазине находится покупатель. Но за молоком всё ещё приходилось возвращаться.', 'I first gave the carts a consistent design and labelled each one. Shoppers could tell which cart they had opened, but still had to go back to check on the milk.')}</p>
      <p>{t('Я предложил перенести названия магазинов внутрь общего списка. Теперь из любого раздела можно проверить все покупки и увидеть, откуда привезут каждый товар.', 'I moved the store names into a shared list as group headings. From any section, shoppers could review all their items and see which store each came from.')}</p>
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
      <p>{t('Пока покупатель собирал заказ, последний рюкзак могли купить. Я оставил его в списке с пометкой «Закончился» и кнопкой «Заменить». Сравните, что можно сделать в каждой из трёх ситуаций.', 'Someone else might buy the last backpack. I kept it in the list with an out-of-stock label and a Replace button. Compare the actions available in these three situations.')}</p>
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
      <p>{t('После проверки корзины покупатель выбирает пункт выдачи. На карте важно понять, где искать ближайший магазин и что делать, если поблизости ничего нет.', 'At pickup selection, shoppers need to find a nearby store or know where to look if there are none in view.')}</p>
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
      <h2>{t('Молоко осталось на виду','The milk stays in sight')}</h2>
      <p>{t('После объединения корзин выросла конверсия в заказ. В отзывах покупатели реже писали, что товары пропали.', 'After we combined the carts, order conversion rose and fewer reviews mentioned missing items.')}</p>
      <p>{t('Для меня главным изменением стала роль названия магазина. Раньше оно объясняло, почему в корзине видна только часть покупок. Теперь оно помогает разобраться во всём списке.', 'For me, the key change was the role of the store name. It used to explain why only some purchases were visible. Now it helps shoppers make sense of the entire list.')}</p>
    </section>
    <a className="xp-next" href="#/projects/beeline"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Билайн · Заказ справок','Beeline · Document requests')} <Icon name="external"/></h2></div></a>
  </article>
}
