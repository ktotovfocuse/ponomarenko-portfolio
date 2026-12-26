import { useState } from 'react'

export function PatternGallery({ru}:{ru:boolean}) {
  const t=(a:string,b:string)=>ru?a:b
  const groups=[
    [t('Прогресс','Progress'),[
      ['Stats',t('Статистика','Statistics'),t('Переключите неделю на месяц. Вместе с периодом изменятся все четыре показателя.','Switch from week to month. All four metrics change together.')],
      ['Activity',t('Карта активности','Activity map'),t('Выберите «По месяцам» и сравните, как расположены те же дни на карте.','Select По месяцам to see the same days arranged by month.')],
      ['Award',t('Награды','Awards'),t('Продлите серию до трёх дней. Посмотрите, какая награда откроется.','Extend the streak to three days to unlock a new award.')]
    ]],
    [t('Запись','Logging'),[
      ['Quick',t('Быстрый ввод','Quick entry'),t('Нажмите «Добавить количество». К начальным 100 мл прибавьте ещё 200 и подтвердите. Дневной итог вырастет с 500 до 800 мл.','Tap Добавить количество, add 200 ml to the initial 100 and confirm. The total goes from 500 to 800 ml.')],
      ['Calendar',t('Лента дат','Date ribbon'),t('Выберите вчерашний день. Проведите по ленте, чтобы открыть прошлую неделю. Будущие даты недоступны.','Select the previous day or swipe to last week. Future dates are disabled.')],
      ['Period',t('Выбор периода','Period picker'),t('Перейдите на год назад и вернитесь. Стрелка вперёд отключится на текущем годе примера.','Go back a year and return. The forward arrow stops at the last available year.')]
    ]],
    [t('Настройка','Setup'),[
      ['Schedule',t('Расписание','Schedule'),t('Выберите дни и поставьте привычку на паузу. После возобновления расписание сохранится.','Choose days and pause the habit. Resume to check the schedule is intact.')],
      ['Sort',t('Сортировка','Sorting'),t('Зажмите строку и переместите её. Для короткого касания и перетаскивания важна длительность нажатия.','Hold a row and drag it. The length of the press distinguishes a tap from a drag.')],
      ['Settings',t('Настройки','Settings'),t('Отключите напоминания. Подпись в той же строке сразу покажет новое состояние.','Turn reminders off. The description in the row changes immediately.')]
    ]],
    [t('Первый запуск','First visit'),[
      ['Welcome',t('Знакомство','Introduction'),t('Пройдите три шага знакомства. На каждом экране — одна задача и подсказка о следующем действии.','Walk through three introductory steps. Each screen explains one task.')],
      ['Empty',t('Пустой список','Empty state'),t('Посмотрите, какое действие предлагается, пока у человека ещё нет записей.','See what the app suggests when there are no entries yet.')],
      ['Accordion',t('Категории','Categories'),t('Раскройте «Движение», затем «Отдых». Обе группы останутся открытыми для сравнения.','Open Движение and Отдых. Both groups stay open for comparison.')]
    ]]
  ] as const
  const [group,change]=useState(0)
  const [index,select]=useState(0)
  const [revision,reset]=useState(0)
  const options=groups[group][1]
  const [id,label,description]=options[index]
  return <div className="ai-play ai-design-system">
    <div>
      <h2>{t('12 паттернов «Счётчика»','12 patterns from Counter')}</h2>
      <div className="story-switch" role="group" aria-label={t('Задача','Task')}>
        {groups.map(([name],i)=><button key={i} aria-pressed={group===i} onClick={()=>{change(i);select(0)}}>{name}</button>)}
      </div>
      <div className="pattern-list">{options.map(([key,name],i)=>
        <button key={key} aria-pressed={index===i} onClick={()=>select(i)}>{name}</button>)}</div>
      <p aria-live="polite">{description}</p>
    </div>
    <div className="pattern-preview">
      <iframe key={revision} title={label} src={import.meta.env.BASE_URL+'counter-demo.html#'+id}/>
      <button onClick={()=>reset(v=>v+1)}>{t('Сбросить пример','Reset example')}</button>
    </div>
  </div>
}
