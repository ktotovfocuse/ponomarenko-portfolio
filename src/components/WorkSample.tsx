import { useState } from 'react'
import { ArtIcon } from './ArtIcon'
import { Icon } from './Icon'
import './work-sample.css'

type Example = 'research' | 'book' | 'layers' | 'code' | 'rocket' | 'team'

export function WorkSample({ kind, ru }: { kind: Example; ru: boolean }) {
  const [choice, choose] = useState(0)
  const [store, setStore] = useState(0)
  const [count, setCount] = useState(1)
  const [added, setAdded] = useState(false)
  const t = (a: string, b: string) => ru ? a : b
  const titles = {
    research: t('Где мои товары?', 'Where are my items?'),
    book: t('Заказ из меню', 'Ordering a meal'),
    layers: t('Вечер в SeeToo', 'Dinner with SeeToo'),
    code: t('Одна кнопка, три темы', 'One button, three themes'),
    rocket: t('Путь посылки', 'Parcel delivery'),
    team: t('Команда X5', 'The X5 team'),
  }
  const tabs = (names: string[]) => <div className="demo-tabs">
    {names.map((name,i) => <button key={i} aria-pressed={i===choice} onClick={()=>choose(i)}>{name}</button>)}
  </div>
  const next = (label:string, state:number) => <button className="demo-next" onClick={()=>choose(state)}>
    {label}{state!==0 && <Icon name="forward" size={16}/>}
  </button>

  function content() {
    switch (kind) {
      case 'research': {
        const stores = [t('Магнит Косметик','Magnit Cosmetic'),t('Магнит','Magnit')]
        return <>
          {tabs([t('До объединения','Before'),t('После','After')])}
          <label className="demo-store">{t('Магазин','Store')}
            <span><select value={store} onChange={e=>setStore(Number(e.target.value))}>
              {stores.map((name,i)=><option key={i} value={i}>{name}</option>)}
            </select><Icon name="chevron" size={16}/></span>
          </label>
          <div aria-live="polite">
            {stores.map((name,i)=>(choice===1 || store===i) && <div className="demo-row" key={i}>
              <ArtIcon name={i?'milk':'shampoo'}/><strong>{i?t('Молоко','Milk'):t('Шампунь','Shampoo')}</strong><small>{name}</small>
            </div>)}
            <p>{choice ? t('Оба товара видны из любого магазина.','Both items are visible from either store.') : store ? t('Шампунь остался в другой корзине.','Shampoo is in the other cart.') : t('Молоко осталось в другой корзине.','Milk is in the other cart.')}</p>
          </div>
        </>
      }
      case 'book':
        return <>
          <div className="demo-stage" aria-live="polite">{[t('Покупатель','Customer'),t('Ресторан','Restaurant'),t('Покупатель','Customer')][choice]} · {choice+1} / 3</div>
          <div className="demo-row"><strong>{t('Бургер и картофель','Burger and fries')}</strong>
            {choice===0 ? <div className="demo-counter">
              <button aria-label={t('Убрать порцию','Remove serving')} disabled={count===1} onClick={()=>setCount(count-1)}>−</button>
              {count}<button aria-label={t('Добавить порцию','Add serving')} disabled={count===9} onClick={()=>setCount(count+1)}>+</button>
            </div> : <b>× {count}</b>}
          </div>
          <p aria-live="polite">{[t('Выберите количество порций.','Choose the number of servings.'),t('Новый заказ появился в панели ресторана.','The order is now in the restaurant dashboard.'),t('Ресторан принял заказ и начал готовить.','The restaurant accepted the order and started cooking.')][choice]}</p>
          {next([t('Передать в ресторан','Send to restaurant'),t('Принять заказ','Accept order'),t('Заказать ещё раз','Order again')][choice],(choice+1)%3)}
        </>
      case 'layers':
        return <>
          {tabs([t('Бронь','Book'),t('Заказ','Order'),t('Счёт','Bill')])}
          <div aria-live="polite">
            <div className="demo-row"><strong>{[t('Столик у окна','Window table'),t('Паста с томатами','Tomato pasta'),t('К оплате','Total')][choice]}</strong>
              <b>{['19:30', '2 × 650 ₽','1 300 ₽'][choice]}</b></div>
            <p>{[t('Ужин на двоих. Бронь сохранится в приложении.','Dinner for two. The booking stays in the app.'),t('За столиком можно сразу выбрать блюда.','Order directly from the table.'),t('Счёт за оба блюда можно оплатить в приложении.','Pay for both dishes in the app.')][choice]}</p>
          </div>
          {next([t('Перейти к меню','Open menu'),t('Проверить счёт','Review bill'),t('Вернуться к брони','Back to booking')][choice],(choice+1)%3)}
        </>
      case 'code':
        return <>
          <p>{t('Нажмите любую кнопку. Одно действие изменит все три варианта компонента.','Try any button. One action updates all three versions of the component.')}</p>
          {(ru?['Пятёрочка','Перекрёсток','Чижик']:['Pyaterochka','Perekrestok','Chizhik']).map((brand,i)=><div className="demo-row" key={i}>
            <strong>{brand}</strong><button className="demo-brand" data-network={i} aria-pressed={added} aria-label={brand+' · '+t('В корзину','Add to cart')} onClick={()=>setAdded(!added)}>
              {added?t('В корзине ✓','Added ✓'):t('В корзину','Add to cart')}
            </button>
          </div>)}
        </>
      case 'rocket':
        return <>
          <div aria-live="polite">
            <strong>{[t('Ищем курьера','Finding a courier'),t('Курьер не найден','No courier found'),t('Отменить доставку?','Cancel delivery?'),t('Заказ отменён','Order cancelled')][choice]}</strong>
            <p>{[t('Попробуйте два сценария сбоя доставки.','Explore two delivery issues.'),t('Поиск завершён. Можно повторить попытку.','The search ended. You can try again.'),t('Если отмена платная, до подтверждения покажем её стоимость.','If there is a fee, we show it before confirmation.'),t('Поиск остановлен. Курьер не приедет.','The search stopped. No courier will arrive.')][choice]}</p>
          </div>
          <div className="demo-actions">
            {choice===0 && next(t('Нет курьера','No courier'),1)}
            {choice===2 && next(t('Подтвердить','Confirm'),3)}
            {next([t('Отменить','Cancel'),t('Искать снова','Retry search'),t('Назад','Back'),t('Сначала','Restart')][choice],choice===0?2:0)}
          </div>
        </>
      case 'team':
        return <>
          {tabs([t('Состав','Team'),t('Развитие','Growth')])}
          <div aria-live="polite">
            <div className="demo-stats">{(choice ? [['Middle',t('1 дизайнер','1 designer')],['Senior',t('1 дизайнер','1 designer')]] : [['6',t('дизайнеров','designers')],['2',t('редактора','editors')]]).map(([number,label])=><div key={number}><strong>{number}</strong>{label}</div>)}</div>
            <p>{choice?t('Два дизайнера перешли на следующий уровень.','Two designers advanced to the next level.'):t('Вместе развивали библиотеку для трёх торговых сетей.','We built a library for three retail brands.')}</p>
          </div>
        </>
    }
  }

  return <div className="work-sample" role="group" aria-label={titles[kind]}>
    <div className="demo-scene"><strong>{titles[kind]}</strong>
      <img src={import.meta.env.BASE_URL+'art/work/'+kind+'.webp'} loading="lazy" alt=""/>
    </div>
    <div className="demo-body">{content()}</div>
  </div>
}
