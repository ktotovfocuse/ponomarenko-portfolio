import { figma, projects, type Language, type Project } from '../content'
import { localize } from '../i18n'
import { Chapters } from './CaseControls'
import { Icon } from './Icon'
import { Picture } from './CaseVisual'
import model from '../assets/career/iyno.jpg'
import './case-layout.css'
import './project-study.css'

const photos = import.meta.glob<string>('../assets/projects/*.webp',{ eager:true, query:'?url', import:'default' })
const photo = (slug:string)=>photos['../assets/projects/'+slug+'.webp']

function studies(language:Language) {
  const t=(ru:string,en:string)=>language==='ru'?ru:en
  return {
    gamebrows: {
      color:'#6752d5', ink:'#231949',
      title:t('Два продукта, одна система','Two products, one system'),
      intro:t('В GameBrows я руководил работой над дизайн-системой для двух продуктов. У каждого были светлая и тёмная темы. Самый интересный вопрос возник внутри одного экрана. Как показать светлый элемент на тёмном фоне и наоборот?', 'I led design system work for two GameBrows products with light and dark themes. The interesting question came up within a single screen. How do you handle a light element on a dark background, or the reverse?'),
      question:t('Как сменить тему отдельного блока?','When only part of the screen changes'),
      setup:t('Представьте тёмную панель на светлой странице. Если оставить на панели обычный тёмный текст, его трудно прочитать. Переключать тему всей страницы ради одной панели тоже неудобно.', 'Imagine a dark panel on a light page. The usual dark text becomes hard to read there. Switching the entire page to dark mode would affect everything around it.'),
      decision:t('Поэтому мы предусмотрели инверсию. Она позволяет изменить оформление внутри отдельного блока. Для двух продуктов я хотел сохранить общий способ описывать такие случаи, чтобы дизайнеру не приходилось подбирать цвета вручную.', 'We included inversion so a single block could use the opposite treatment. I wanted both product teams to describe that situation consistently and avoid picking colours by hand.'),
      focus:t('От статуса к цвету','From status to colour'),
      guide:t('В файле я собрал примеры инструкций, модель статусов и базовую типографику. Начните со статусов, затем откройте документацию компонентов и блок Theme. Сравните, как обозначено состояние и какие цвета ему соответствуют.', 'I collected instructions, status definitions and typography in the file. Start with the status model, then inspect the component documentation and Theme section. Compare the meaning of a state with its colours.'),
      result:t('Две темы и локальная инверсия','Two themes and local inversion'),
      end:t('В библиотеке для обоих продуктов появились два уровня выбора. Дизайнер задаёт тему экрана, а внутри отдельного блока может поменять контраст. В примере с панелью остальная страница остаётся светлой.', 'Designers in both products can set a screen theme and separately invert a block. In the panel example, the rest of the page stays light.')
    },
    wildberries: {
      color:'#a126bc', ink:'#431747',
      title:t('Дизайн-система для B2B','A B2B design system'),
      intro:t('Я работал над дизайн-системой для корпоративных продуктов Wildberries. Один компонент нужно было описать для веба и мобильных приложений, а на каждой платформе предусмотреть светлую и тёмную темы.', 'I worked on the design system for Wildberries business products. We needed to document components for web and mobile, each with a light and a dark theme.'),
      question:t('Как узнать состояние элемента в другой теме?', 'How do you recognise a state in another theme?'),
      setup:t('Возьмём недоступное действие. На светлом экране его легко сделать бледнее. Если перенести тот же оттенок на тёмный фон, подпись может стать самым заметным элементом.', 'Consider an unavailable action. A pale label can recede on a light screen. Move the same shade onto a dark background and it may become the most prominent thing on the page.'),
      decision:t('Поэтому я рассматривал оформление вместе с состоянием компонента. Сначала нужно определить, доступно ли действие. Затем можно проверить, как передать это в каждой теме и на каждой платформе.', 'I considered styling together with component state. First establish whether an action is available, then consider how to convey that in each theme and on each platform.'),
      focus:t('Где искать правило для компонента','Finding the rule for a component'),
      guide:t('В начале страницы собраны инструкции. Ниже идут примеры оформления и состояний, затем документация отдельных компонентов. В ней удобно сопоставить светлый и тёмный варианты одного элемента.', 'The page starts with instructions, followed by appearance and state examples. The component documentation below puts light and dark variants side by side.'),
      result:t('Одно значение в разных условиях','One meaning across platforms'),
      end:t('Мы подготовили библиотеку для веба и мобильных приложений с двумя темами. Для меня важной частью работы стала документация. По ней можно проверить, как должен выглядеть элемент и в каком случае его использовать.', 'We prepared a library for web and mobile with two themes. Documentation was central to my work. It lets designers check both how an element should look and when to use it.')
    },
    'magnit-system': {
      color:'#df231c', ink:'#691712',
      title:t('Дизайн-система для двух аудиторий','A design system for two audiences'),
      intro:t('В «Магните» я проектировал интерфейсы для покупателей и для бизнеса. В работе над общей дизайн-системой мне пригодились оба опыта. На примере заказа еды покажу, где двум продуктам подходит одно правило.', 'At Magnit I designed for customers and businesses. Both perspectives informed my design system work. A restaurant order shows where the two products can share a rule.'),
      question:t('Кто и что подтверждает?', 'Who confirms what?'),
      setup:t('Покупатель проверяет корзину и оформляет заказ на телефоне. Сотрудник ресторана открывает этот заказ на компьютере и решает, может ли кухня его принять. У них разные задачи и разный объём информации перед глазами.', 'A customer reviews the cart and orders on a phone. Restaurant staff open the order on a computer to decide whether the kitchen can accept it. They need different amounts of information.'),
      decision:t('В обоих случаях главное действие должно быть заметно рядом с итогом. В корзине это переход к оформлению, в панели — приём заказа. Так я отделял общее правило компонента от текста и расположения на конкретном экране.', 'In both contexts the primary action needs to stand out near the total. The cart leads to checkout and the dashboard lets staff accept an order. I separated this shared rule from screen-specific placement and wording.'),
      focus:t('Что входит в описание кнопки','What a button specification includes'),
      guide:t('В файле дизайн-системы рядом с инструкцией About расположены варианты компонента. Сравните размеры и состояния кнопок, затем вернитесь к двум экранам заказа. У каждой кнопки своё действие, хотя визуальный акцент знакомый.', 'In the design system file, the About page sits beside the component variants. Compare sizes and states, then revisit the two order screens. Each button has its own action but a familiar emphasis.'),
      result:t('Общая библиотека для веба и приложений','A shared library for web and mobile'),
      end:t('В системе мы описали компоненты для B2B и B2C. Проверяя правило, я возвращаюсь к вопросу о роли человека. Покупатель должен понимать, что сейчас отправит заказ, а сотрудник — что возьмёт его в работу.', 'Our library covered both B2B and B2C products. I check the rule by asking what each person expects next. The customer sends the order. The restaurant takes responsibility for it.')
    },
    iyno: {
      color:'#2561cc', ink:'#142940',
      title:t('Работы и расходы на стройке','Construction work and costs'),
      intro:t('Я проектировал IYNO для команд, которые работают с моделью здания и ведут учёт расходов. Чтобы разобраться в смете, человеку нужно понимать, к какой части здания относится каждая работа.', 'I designed IYNO for teams working with building models and construction costs. To make sense of an estimate, people need to know which part of the building each task belongs to.'),
      question:t('Где на модели найти работу из списка?', 'Where does a task belong on the model?'),
      setup:t('В дереве проекта несколько раз встречается одна и та же группа элементов. По названию трудно понять, какой именно участок здания сейчас перед вами.', 'The project tree repeats the same group name several times. A label alone makes it difficult to identify the part of the building you are looking at.'),
      decision:t('Я разместил дерево слева, а модель и связанные работы — справа. Так при чтении таблицы в поле зрения остаётся само здание. У каждой строки можно сверить объём и единицу измерения.', 'I placed the tree on the left and the model and associated work on the right. The building stays visible while you check quantities and units in the table.'),
      focus:t('От элемента здания к перечню работ','From a building element to its tasks'),
      guide:t('В разделе IYNO откройте «Наполнение». В нём видно, как связаны модель и таблица. Рядом я показал список документов и настройки, а ниже — работы организации.', 'Open the IYNO section to see the model and table together. The neighbouring designs cover documents and settings, with the organisation’s work list below.'),
      result:t('У каждой работы есть место на модели','A place for each task'),
      end:t('В одном сервисе я связал работу с проектом здания и учёт расходов. Для меня ключевым стал экран сопоставления. Прежде чем обсуждать стоимость, команда может сверить, что именно предстоит сделать и в каком объёме.', 'I brought building design and cost tracking into one service. The mapping screen was central. Before discussing costs, the team can check which work is involved and how much is needed.')
    },
    'dream-flat': {
      color:'#ad4927', ink:'#3c251e',
      title:t('От квартиры к деталям интерьера','From apartment to interior details'),
      intro:t('В Dream Flat я проектировал приложение для создания интерьера. Человек может вернуться к квартире через несколько дней, выбрать предмет мебели и продолжить работу. Я связал эти действия в одном сценарии.', 'I designed the Dream Flat interior planning app. Someone can return to an apartment days later, choose furniture and continue editing. I connected these steps in a single flow.'),
      question:t('С чего начать после перерыва?', 'Where do you start after a break?'),
      setup:t('Представьте, что вчера вы обставляли гостиную, а сегодня хотите проверить, как будет смотреться другое кресло. Сначала нужно найти свою квартиру, затем выбрать предмет и рассмотреть его в комнате.', 'Imagine furnishing the living room yesterday and wanting to try a different chair today. First you need to find the apartment, then pick an item and see it in the room.'),
      decision:t('Я разделил выбор проекта и работу с предметами. В «Моих квартирах» можно узнать нужный проект по изображению. Для выбора мебели есть отдельный раздел, а у самого предмета — свои характеристики.', 'I separated project selection from object editing. Previews help identify a project in My apartments. Furniture has its own section and each item has its own properties.'),
      focus:t('Как перейти от выбора мебели к комнате','From the furniture list to the room'),
      guide:t('В верхнем ряду макетов найдите «Мои квартиры» и «Мебель». Ниже откройте характеристики предмета. Обратите внимание, сколько места на этом экране остаётся для самого интерьера.', 'Find My apartments and Furniture in the top row, then look at the item properties below. Notice how much space remains for the interior itself.'),
      result:t('Квартира остаётся в поле зрения','Keeping the room in view'),
      end:t('В макетах я сохранил два масштаба работы. В списке человек выбирает квартиру целиком. Внутри неё он меняет отдельный предмет и может сразу оценить его в окружении других вещей.', 'The designs support two scales. People choose an entire apartment from a list, then work on an individual item while seeing it in the room.')
    }
  }
}

export function ProjectStudy({project,language}:{project:Project;language:Language}) {
  const ru=language==='ru'
  const t=(ru:string,en:string)=>language==='ru'?ru:en
  const {slug,node}=project
  const stories=studies(language)
  const story=stories[slug as keyof typeof stories]
  const next=projects[projects.indexOf(project)+1]
  const labels=[t('Обзор','Overview'),t('Задача','Challenge'),t('Макеты','Designs'),t('Итог','Outcome')]
  const name=localize(project.name,language)
  const source=figma(node)
  const embed=source.replace('www.figma.com','embed.figma.com')+'&embed-host=share'
  return <article className="xp study" style={{'--accent':story.color,'--study-dark':story.ink} as React.CSSProperties}>
    <header data-chapter>
      <a className="case-back" href="#projects"><Icon name="back"/>{t('Все проекты','All projects')}</a>
      <h1>{name}<span>.</span> {story.title}</h1>
      <p>{story.intro}</p>
      <div className="x5-tags">{[project.role,...project.platforms??[]].map(tag=><span key={tag}>{tag==='desktop'?'Web':tag==='mobile'?'Mobile':tag}</span>)}</div>
    </header>
    <Chapters labels={labels} name={name}/>
    <img className="study-cover" src={photo(slug)} alt=""/>
    <section data-chapter>
      <small>01 / {labels[1]}</small>
      <h2>{story.question}</h2>
      <div className="study-copy"><p>{story.setup}</p><p>{story.decision}</p></div>
      {slug==='iyno'&&<Picture src={model} label={t('Дерево элементов, модель и связанные работы','Element tree, model and linked tasks')} ru={ru}/>}
      {slug==='magnit-system'&&<div className="study-order">
        <Picture src={import.meta.env.BASE_URL+'art/magnit-food-cart.png'} label={t('Покупатель оформляет заказ','The customer checks out')} ru={ru}/>
        <Picture src={import.meta.env.BASE_URL+'art/magnit-food-admin.png'} label={t('Ресторан принимает заказ','The restaurant accepts the order')} ru={ru}/>
      </div>}
    </section>
    <section data-chapter>
      <small>02 / {labels[2]}</small>
      <h2>{story.focus}</h2><p>{story.guide}</p>
      <a className="xp-figma" href={source} target="_blank" rel="noopener noreferrer">{t('Открыть в Figma','Open in Figma')} <Icon name="external"/></a>
      <iframe loading="lazy" src={embed} title={name+' · '+labels[2]} allowFullScreen/>
    </section>
    <section data-chapter className="xp-outcome"><small>03 / {labels[3]}</small><h2>{story.result}</h2><p>{story.end}</p></section>
    {next&&<a className="xp-next" href={'#/projects/'+next.slug}>
      <img src={photo(next.slug)} loading="lazy" alt=""/>
      <div>{t('Следующий проект','Next project')}<h2>{localize(next.name,language)} · {localize(next.title,language)} <Icon name="forward"/></h2></div>
    </a>}
  </article>
}
