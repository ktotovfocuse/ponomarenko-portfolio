import { figma, type Language } from '../content'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import next from '../assets/projects/beeline.webp'
import './case-layout.css'
import './magnit-checkout.css'

export function MagnitCheckoutCase({ language }: { language: Language }) {
  const t = (ru:string, en:string) => language === 'ru' ? ru : en
  const labels = [t('Обзор','Overview'),t('Интервью','Interviews'),t('Решение','Design'),t('Макеты','Screens'),t('Итог','Outcome')]
  return <article className="xp mc">
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{t('Магнит','Magnit')}<span>.</span> {t('Единая корзина','Unified cart')}</h1>
      <p>{t('Вы добавили молоко, перешли в «Магнит Косметик» за шампунем и открыли корзину. Шампунь на месте. А куда делось молоко?', 'You add milk, switch to Magnit Cosmetic for shampoo and open your cart. The shampoo is there. Where did the milk go?')}</p>
    </header>
    <Chapters labels={labels} name={t('Разделы кейса','Case sections')}/>
    <div className="mc-cover" aria-hidden="true"/>
    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <div className="mc-story"><div>
        <h2>{t('Почему казалось, что товары пропали','Why items seemed to disappear')}</h2>
        <p>{t('В отзывах покупатели писали, что теряют товары. Я разобрал путь между магазинами. Молоко оставалось в продуктовой корзине, а в разделе косметики открывалась другая.', 'Reviews mentioned missing items. I traced the journey between stores. Milk stayed in the grocery cart, but the cosmetics section opened a separate one.')}</p>
        <p>{t('В интервью я узнал, что покупателей тревожила и резкая смена оформления. Некоторые думали, что вышли из приложения «Магнита» и попали на сайт мошенников.', 'In interviews I learned that the sudden change in design worried shoppers too. Some thought they had left Magnit and landed on a fraudulent site.')}</p>
      </div><img src={import.meta.env.BASE_URL+'art/cases/magnit-checkout.webp'} loading="lazy" alt={t('Молоко, шампунь и свёрла в одной корзине','Milk, shampoo and drill bits in one basket')}/></div>
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{t('Как я объединил корзины','How I brought the carts together')}</h2>
      <p>{t('Сначала я привёл корзины к одному виду и указал в каждой название магазина. Теперь было понятно, почему в «Магнит Косметик» виден только шампунь. Но чтобы проверить, осталось ли молоко, приходилось возвращаться в продуктовый раздел.', 'I gave the carts a consistent design and labelled each one with the store name. That explained why only shampoo appeared in Magnit Cosmetic. Checking the milk still meant going back to groceries.')}</p>
      <p>{t('Я предложил собрать все товары в одном списке и сгруппировать их по магазинам. Так покупатель мог проверить обе покупки из любого раздела.', 'I proposed a single list grouped by store so shoppers could check both items from either section.')}</p>
    </section>
    <section data-chapter>
      <small>03 / {labels[3]}</small>
      <div className="mc-story">
        <div>
          <h2>{t('Что делать, если товар закончился?', 'What happens when an item sells out?')}</h2>
          <p>{t('Представьте, что вы добавили в корзину школьный рюкзак. Пока вы выбирали другие товары, последний рюкзак купили. Если просто убрать его из корзины, как понять, что произошло?', 'Imagine adding a school backpack to your cart. While you browse, someone buys the last one. If it simply disappears, how do you know what happened?')}</p>
          <p>{t('Я оставил рюкзак в корзине и перенёс его в раздел «Нет в наличии». Рядом с пометкой «Закончился» добавил кнопку «Заменить». Так покупатель видит причину и может сразу подобрать другой рюкзак.', 'I kept the backpack in the cart under “Out of stock” and placed a “Replace” button beside the status. Shoppers can see what happened and choose another backpack right away.')}</p>
        </div>
        <a className="mc-frame" href={figma('4632:9849')} target="_blank" rel="noreferrer">
          <img src={import.meta.env.BASE_URL+'art/checkout/4632-9849.jpg'} width="292" height="724" loading="lazy"
            alt={t('Корзина с недоступным рюкзаком и кнопкой «Заменить»','Cart with an out-of-stock backpack and a Replace button')}/>
          <span>{t('Открыть макет в Figma','Open design in Figma')} <Icon name="external" size={16}/></span>
        </a>
      </div>
    </section>
    <section data-chapter className="xp-outcome">
      <small>04 / {labels[4]}</small>
      <h2>{t('Все покупки на одном экране','Every purchase on one screen')}</h2>
      <p>{t('Примерно за три месяца я объединил корзины в приложении «Магнита». После этого выросла конверсия в заказ, а в отзывах покупатели стали реже жаловаться на пропавшие товары.', 'I brought the carts together in about three months. Order conversion rose after the change, and fewer shoppers reported missing items in reviews.')}</p>
      <a className="xp-doc" href={figma('2802:39229')} target="_blank" rel="noreferrer">{t('Корзина в Figma','Cart in Figma')}<Icon name="external" size={16}/></a>
    </section>
    <a className="xp-next" href="#/projects/beeline"><img src={next} alt="" loading="lazy"/><div>{t('Следующий проект','Next project')}<h2>{t('Билайн · Заказ справок','Beeline · Document requests')} <Icon name="external"/></h2></div></a>
  </article>
}
