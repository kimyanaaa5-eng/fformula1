import React, { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeTerm, setActiveTerm] = useState(null);
  const [expandedRegulation, setExpandedRegulation] = useState(null);

  // Data for the 2025 F1 Season
  const generalInfo = [
    { label: 'Год проведения', value: '2025' },
    { label: 'Количество гонок', value: '24 (максимальное в истории)' },
    { label: 'Первая гонка', value: 'Гран-при Австралии — 14–16 марта' },
    { label: 'Последняя гонка', value: 'Гран-при Абу-Даби — 5–7 декабря' },
    { label: 'Гонки в формате «Спринт»', value: '6 этапов' },
    { label: 'Количество команд', value: '10' },
    { label: 'Количество гонщиков', value: '20' }
  ];

  const driverStandings = [
    { place: 1, driver: 'Ландо Норрис', team: 'McLaren', points: 433 },
    { place: 2, driver: 'Макс Ферстаппен', team: 'Red Bull Racing', points: 410 },
    { place: 3, driver: 'Оскар Пиастри', team: 'McLaren', points: 343 }
  ];

  const constructorStandings = [
    { place: 1, team: 'McLaren', note: 'чемпион' },
    { place: 2, team: 'Red Bull Racing', note: '' },
    { place: 3, team: 'Ferrari', note: '' }
  ];

  const teamLineups = [
    { team: 'McLaren', driver1: 'Ландо Норрис', driver2: 'Оскар Пиастри' },
    { team: 'Red Bull Racing', driver1: 'Макс Ферстаппен', driver2: 'Юки Цунода' },
    { team: 'Ferrari', driver1: 'Шарль Леклер', driver2: 'Льюис Хэмилтон' },
    { team: 'Mercedes', driver1: 'Кими Антонелли', driver2: 'Джордж Расселл' },
    { team: 'Aston Martin', driver1: 'Фернандо Алонсо', driver2: 'Лэнс Стролл' },
    { team: 'Alpine', driver1: 'Пьер Гасли', driver2: 'Франко Колапинто' },
    { team: 'Williams', driver1: 'Алекс Албон', driver2: 'Карлос Саинс' },
    { team: 'RB', driver1: 'Лиам Лоусон', driver2: 'Айзек Хаджар' },
    { team: 'Haas', driver1: 'Оливер Берман', driver2: 'Эстебан Окон' },
    { team: 'Kick', driver1: 'Нико Хюлькенберг', driver2: 'Габриэль Бортолетто' }
  ];

  const keyTransfers = [
    'Льюис Хэмилтон → Ferrari',
    'Карлос Саинс → Williams',
    'Юки Цунода → Red Bull Racing',
    'Кими Антонелли → Mercedes (дебют в Ф1)',
    'Франко Колапинто → Alpine'
  ];

  const raceCalendar = [
    { num: 1, race: 'Гран-при Бахрейна', circuit: 'Международная трасса Бахрейна', country: 'Бахрейн', date: '28 фев – 2 мар', sprint: 'Нет' },
    { num: 2, race: 'Гран-при Саудовской Аравии', circuit: 'Улицы Джидды', country: 'Саудовская Аравия', date: '7–9 мар', sprint: 'Нет' },
    { num: 3, race: 'Гран-при Австралии', circuit: 'Альберт-Парк', country: 'Австралия', date: '14–16 мар', sprint: 'Нет' },
    { num: 4, race: 'Гран-при Японии', circuit: 'Сузука', country: 'Япония', date: '28–30 мар', sprint: 'Нет' },
    { num: 5, race: 'Гран-при Китая', circuit: 'Шанхай', country: 'Китай', date: '18–20 апр', sprint: 'Да' },
    { num: 6, race: 'Гран-при Майами', circuit: 'Международный автодром Майами', country: 'США', date: '2–4 мая', sprint: 'Да' },
    { num: 7, race: 'Гран-при Эмилии-Романьи', circuit: 'Энцо и Дино Феррари', country: 'Италия', date: '16–18 мая', sprint: 'Нет' },
    { num: 8, race: 'Гран-при Монако', circuit: 'Улицы Монако', country: 'Монако', date: '23–25 мая', sprint: 'Нет' },
    { num: 9, race: 'Гран-при Канады', circuit: 'Уильямс-Гилл', country: 'Канада', date: '6–8 июн', sprint: 'Нет' },
    { num: 10, race: 'Гран-при Испании', circuit: 'Каталунья', country: 'Испания', date: '20–22 июн', sprint: 'Нет' },
    { num: 11, race: 'Гран-при Австрии', circuit: 'Ред Булл Ринг', country: 'Австрия', date: '27–29 июн', sprint: 'Нет' },
    { num: 12, race: 'Гран-при Великобритании', circuit: 'Сильверстоун', country: 'Великобритания', date: '4–6 июл', sprint: 'Нет' },
    { num: 13, race: 'Гран-при Венгрии', circuit: 'Хунгароринг', country: 'Венгрия', date: '18–20 июл', sprint: 'Нет' },
    { num: 14, race: 'Гран-при Бельгии', circuit: 'Спа-Франкоршам', country: 'Бельгия', date: '25–27 июл', sprint: 'Да' },
    { num: 15, race: 'Гран-при Нидерландов', circuit: 'Зандворт', country: 'Нидерланды', date: '1–3 авг', sprint: 'Нет' },
    { num: 16, race: 'Гран-при Италии', circuit: 'Монца', country: 'Италия', date: '29–31 авг', sprint: 'Нет' },
    { num: 17, race: 'Гран-при Азербайджана', circuit: 'Улицы Баку', country: 'Азербайджан', date: '12–14 сен', sprint: 'Нет' },
    { num: 18, race: 'Гран-при Сингапура', circuit: 'Улицы Сингапура', country: 'Сингапур', date: '19–21 сен', sprint: 'Нет' },
    { num: 19, race: 'Гран-при США', circuit: 'Американская трасса', country: 'США', date: '17–19 окт', sprint: 'Да' },
    { num: 20, race: 'Гран-при Мехико', circuit: 'Родригес', country: 'Мексика', date: '24–26 окт', sprint: 'Нет' },
    { num: 21, race: 'Гран-при Бразилии', circuit: 'Жозе Карлос Пас', country: 'Бразилия', date: '7–9 ноя', sprint: 'Да' },
    { num: 22, race: 'Гран-при Лас-Вегаса', circuit: 'Улицы Лас-Вегаса', country: 'США', date: '21–23 ноя', sprint: 'Нет' },
    { num: 23, race: 'Гран-при Катара', circuit: 'Лусаил', country: 'Катар', date: '28–30 ноя', sprint: 'Да' },
    { num: 24, race: 'Гран-при Абу-Даби', circuit: 'Яс-Марина', country: 'ОАЭ', date: '5–7 дек', sprint: 'Нет' }
  ];

  const sprintRaces = 'Китай, Майами, Бельгия, США, Бразилия, Катар';

  const regulations = [
    {
      id: 'weight-reduction',
      title: 'Снижение минимального веса машин',
      short: 'Снижение минимального веса машин до 768 кг',
      impact: 'Техническое',
      details: 'Уменьшение веса автомобилей на 7 кг по сравнению с предыдущим сезоном позволит повысить производительность и маневренность. Это изменение направлено на улучшение гоночного шоу и сокращение разрывов между пилотами.',
      teams: ['McLaren', 'Red Bull', 'Ferrari']
    },
    {
      id: 'drs-auto',
      title: 'Автоматическая активация DRS',
      short: 'Новые правила для DRS: автоматическая активация в зонах обгона',
      impact: 'Гоночное шоу',
      details: 'Система DRS теперь автоматически активируется, когда пилот находится в пределах 1 секунды от соперника в зоне обгона. Это устраняет необходимость ручного нажатия кнопки, позволяя пилотам сосредоточиться на траектории и атаке.',
      teams: ['Все команды']
    },
    {
      id: 'penalty-increase',
      title: 'Увеличение штрафов',
      short: 'Увеличение штрафов за столкновения и опасное вождение',
      impact: 'Безопасность',
      details: 'Новые правила предусматривают более строгие наказания за агрессивные маневры и повторяющиеся нарушения. Включают автоматические штрафы за столкновения, повлекшие за собой выбывание соперников.',
      teams: ['Все команды']
    },
    {
      id: 'safety-systems',
      title: 'Новые системы безопасности',
      short: 'Обязательная установка систем безопасности нового поколения',
      impact: 'Безопасность',
      details: 'Все команды обязаны установить обновленные системы защиты, включая улучшенные огнетушители, расширенные датчики удара и модернизированные системы связи с медицинскими командами.',
      teams: ['Все команды']
    },
    {
      id: 'tech-inspection',
      title: 'Расширенная техническая инспекция',
      short: 'Расширение технической инспекции перед гонками',
      impact: 'Регламент',
      details: 'Предгонные проверки теперь включают более детальный анализ аэродинамических компонентов и весовых характеристик. Это направлено на предотвращение использования несоответствующих техническому регламенту элементов.',
      teams: ['McLaren', 'Red Bull']
    },
    {
      id: 'telemetry-restrictions',
      title: 'Ограничения на телеметрию',
      short: 'Новые ограничения на телеметрию и коммуникацию с пит-лейна',
      impact: 'Стратегия',
      details: 'Сокращение объема передаваемых данных между машиной и командой ограничивает возможность удаленной настройки автомобиля во время гонки, увеличивая роль пилота в принятии стратегических решений.',
      teams: ['Mercedes', 'Ferrari']
    }
  ];

  const keyEvents = [
    'McLaren завоевала первый титул чемпиона с 1998 года',
    'Дуэль Норриса и Ферстаппена стала главной интригой сезона',
    'Льюис Хэмилтон дебютировал в Ferrari, заменив Карлоса Саинса',
    'Кими Антонелли стал самым молодым гонщиком Mercedes',
    'Шесть спринт-гонок добавили динамики в календарь',
    'McLaren прервала доминирование Mercedes–Red Bull, начавшееся в 2014 году'
  ];

  // F1 Terms
  const f1Terms = [
    {
      id: 'drs',
      term: 'DRS (Drag Reduction System)',
      definition: 'Система уменьшения лобового сопротивления, позволяющая приподнимать заднее крыло для увеличения скорости на прямых участках трассы. Активируется только при нахождении в пределах 1 секунды от впереди идущего соперника в зоне DRS.',
      category: 'Технические системы'
    },
    {
      id: 'pit-stop',
      term: 'Пит-стоп (Pit Stop)',
      definition: 'Остановка машины в боксах команды во время гонки для смены колес, проведения мелких ремонтных работ или настройки автомобиля. Современные пит-стопы занимают менее 2 секунд.',
      category: 'Стратегия'
    },
    {
      id: 'qualifying',
      term: 'Квалификация',
      definition: 'Сессия перед гонкой, определяющая стартовую позицию на решетке. Проводится в три части (Q1, Q2, Q3), в каждой из которых отсеиваются самые медленные пилоты.',
      category: 'Формат соревнований'
    },
    {
      id: 'sprint',
      term: 'Спринт-гонка',
      definition: 'Сокращенный формат гонки (около 100 км), проводимый в субботу. Результаты спринта определяют стартовую позицию на воскресной гонке и приносят дополнительные очки.',
      category: 'Формат соревнований'
    },
    {
      id: 'blue-flag',
      term: 'Синий флаг',
      definition: 'Сигнал, который показывается отстающему пилоту, когда его догоняет лидер. Требует уступить дорогу лидирующим машинам в течение одного круга.',
      category: 'Правила и сигналы'
    },
    {
      id: 'parc-ferme',
      term: 'Парк ферме (Parc Fermé)',
      definition: 'Режим, в который попадают машины после квалификации. В этом состоянии запрещены любые технические изменения, кроме минимально необходимых.',
      category: 'Регламент'
    },
    {
      id: 'virtual-safety-car',
      term: 'Виртуальный автомобиль безопасности (VSC)',
      definition: 'Режим, при котором все машины должны снизить скорость до установленного лимита из-за опасной ситуации на трассе, но без введения реального автомобиля безопасности.',
      category: 'Безопасность'
    },
    {
      id: 'points-system',
      term: 'Система начисления очков',
      definition: 'Очки начисляются первым 10 пилотам: 25-18-15-12-10-8-6-4-2-1. Дополнительное очко за лучший круг при условии финиша в топ-10.',
      category: 'Чемпионат'
    }
  ];

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'Техническое':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Гоночное шоу':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'Безопасность':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'Регламент':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Стратегия':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-12">
            {/* Champion Highlight Block */}
            <div className="bg-gradient-to-r from-red-600 to-red-800 text-white p-6 rounded-lg shadow-lg animate-fade-in">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🏆</span>
                <h3 className="text-2xl font-bold">McLaren — чемпион 2025!</h3>
              </div>
              <p className="text-red-100">
                Первый титул с 1998 года! McLaren прервала 17-летнее доминирование Mercedes и Red Bull, 
                став первой командой с 2014 года, которая смогла вырваться в лидеры чемпионата.
              </p>
            </div>

            {/* General Information */}
            <section className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-red-600">
                📅 Общие сведения о сезоне
              </h2>
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <ul className="space-y-3 text-lg leading-relaxed">
                  {generalInfo.map((item, index) => (
                    <li key={index} className="flex">
                      <span className="font-bold mr-2 text-gray-800">{item.label}:</span>
                      <span className="text-gray-700">{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Final Results */}
            <section className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-8 flex items-center gap-3 text-red-600">
                🏆 Итоговые результаты
              </h2>

              {/* Driver Standings */}
              <div className="mb-8">
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                  🥇 Личный зачёт пилотов
                </h3>
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <thead>
                      <tr className="border-b-2 border-red-600">
                        <th className="pb-3 font-bold text-red-600">Место</th>
                        <th className="pb-3 font-bold text-red-600">Гонщик</th>
                        <th className="pb-3 font-bold text-red-600">Команда</th>
                        <th className="pb-3 font-bold text-red-600">Очки</th>
                      </tr>
                    </thead>
                    <tbody>
                      {driverStandings.map((driver, index) => (
                        <tr key={index} className="border-b border-gray-200 hover:bg-red-50">
                          <td className="py-4 font-bold text-red-600">{driver.place}</td>
                          <td className="py-4 text-gray-800">{driver.driver}</td>
                          <td className="py-4 text-gray-700">{driver.team}</td>
                          <td className="py-4 font-bold text-red-600">{driver.points}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Constructor Standings */}
              <div>
                <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                  🏅 Кубок конструкторов
                </h3>
                <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                  <ul className="space-y-2 text-lg leading-relaxed">
                    {constructorStandings.map((team, index) => (
                      <li key={index} className="flex">
                        <span className="font-bold mr-2 text-red-600">{team.place}.</span>
                        <span className="text-gray-800">{team.team}</span>
                        {team.note && <span className="ml-2 text-gray-600">({team.note})</span>}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* Key Events */}
            <section className="animate-fade-in">
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-red-600">
                📌 Ключевые события и особенности сезона
              </h2>
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <ul className="space-y-4 text-lg leading-relaxed list-disc list-inside">
                  {keyEvents.map((event, index) => (
                    <li key={index} className="text-gray-700">{event}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        );

      case 'teams':
        return (
          <div className="space-y-12 animate-fade-in">
            {/* McLaren Highlight */}
            <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white p-6 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-3">McLaren — команда-чемпион</h3>
              <p className="text-orange-100">
                Дуэт Ландо Норриса и Оскара Пиастри принес команде исторический успех, 
                завоевав как личный зачет пилотов (1-3 места), так и Кубок конструкторов.
              </p>
            </div>

            <section>
              <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-red-600">
                👥 Составы команд и гонщиков
              </h2>
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-red-600">
                      <th className="pb-3 font-bold text-red-600">Команда</th>
                      <th className="pb-3 font-bold text-red-600">Гонщик 1</th>
                      <th className="pb-3 font-bold text-red-600">Гонщик 2</th>
                    </tr>
                  </thead>
                  <tbody>
                    {teamLineups.map((team, index) => (
                      <tr key={index} className="border-b border-gray-200 hover:bg-red-50 transition-colors">
                        <td className="py-4 font-bold text-red-700">{team.team}</td>
                        <td className="py-4 text-gray-800">{team.driver1}</td>
                        <td className="py-4 text-gray-800">{team.driver2}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h3 className="text-2xl font-semibold mb-4 flex items-center gap-2 text-gray-900">
                🔁 Ключевые переходы
              </h3>
              <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
                <ul className="space-y-3 text-lg leading-relaxed list-disc list-inside">
                  {keyTransfers.map((transfer, index) => (
                    <li key={index} className="text-gray-700">{transfer}</li>
                  ))}
                </ul>
              </div>
            </section>
          </div>
        );

      case 'calendar':
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-red-600">
              🗺️ Календарь и трассы (24 этапа)
            </h2>
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm md:text-base">
                <thead>
                  <tr className="border-b-2 border-red-600">
                    <th className="pb-3 font-bold text-red-600 px-2">#</th>
                    <th className="pb-3 font-bold text-red-600">Гонка</th>
                    <th className="pb-3 font-bold text-red-600">Трасса</th>
                    <th className="pb-3 font-bold text-red-600">Страна</th>
                    <th className="pb-3 font-bold text-red-600">Дата</th>
                    <th className="pb-3 font-bold text-red-600">Спринт?</th>
                  </tr>
                </thead>
                <tbody>
                  {raceCalendar.map((race, index) => (
                    <tr key={index} className={`border-b border-gray-200 hover:bg-red-50 transition-colors ${race.sprint === 'Да' ? 'bg-red-50' : ''}`}>
                      <td className="py-3 px-2 text-center font-bold text-red-600">{race.num}</td>
                      <td className="py-3 text-gray-800">{race.race}</td>
                      <td className="py-3 text-gray-700">{race.circuit}</td>
                      <td className="py-3 text-gray-700">{race.country}</td>
                      <td className="py-3 text-gray-700">{race.date}</td>
                      <td className="py-3 text-center">
                        <span className={`px-3 py-1 rounded-full text-sm font-bold ${race.sprint === 'Да' ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-600'}`}>
                          {race.sprint}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800 leading-relaxed">
                ✅ Спринт-гонки (6 шт.): <span className="font-bold text-red-600">{sprintRaces}</span>
              </p>
            </div>
          </div>
        );

      case 'regulations':
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-red-600">
              ⚙️ Главные нововведения и регламентные изменения
            </h2>
            
            {/* Impact Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200 text-center">
                <div className="text-2xl font-bold text-blue-600">2</div>
                <div className="text-sm text-blue-700">Технических</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg border border-green-200 text-center">
                <div className="text-2xl font-bold text-green-600">1</div>
                <div className="text-sm text-green-700">Гоночное шоу</div>
              </div>
              <div className="bg-red-50 p-4 rounded-lg border border-red-200 text-center">
                <div className="text-2xl font-bold text-red-600">2</div>
                <div className="text-sm text-red-700">Безопасности</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 text-center">
                <div className="text-2xl font-bold text-purple-600">1</div>
                <div className="text-sm text-purple-700">Регламент</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 text-center md:col-span-2">
                <div className="text-2xl font-bold text-yellow-600">6</div>
                <div className="text-sm text-yellow-700">Всего изменений</div>
              </div>
            </div>

            {/* Interactive Regulations List */}
            <div className="space-y-4">
              {regulations.map((regulation) => (
                <div
                  key={regulation.id}
                  className={`bg-white rounded-lg border shadow-sm overflow-hidden transition-all duration-300 ${
                    expandedRegulation === regulation.id ? 'border-red-500' : 'border-gray-200'
                  }`}
                >
                  <div
                    className="p-5 cursor-pointer hover:bg-gray-50"
                    onClick={() => setExpandedRegulation(expandedRegulation === regulation.id ? null : regulation.id)}
                  >
                    <div className="flex justify-between items-start">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{regulation.title}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getImpactColor(regulation.impact)}`}>
                        {regulation.impact}
                      </span>
                    </div>
                    <p className="text-gray-700">{regulation.short}</p>
                    <div className="mt-2 text-sm text-gray-500">
                      Затрагивает: {regulation.teams.join(', ')}
                    </div>
                  </div>
                  
                  {expandedRegulation === regulation.id && (
                    <div className="p-5 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">{regulation.details}</p>
                      <div className="mt-3 flex items-center">
                        <span className="text-xs text-gray-500 mr-2">Подробности:</span>
                        <div className="flex flex-wrap gap-1">
                          {regulation.teams.map((team, index) => (
                            <span key={index} className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                              {team}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Interactive Impact Filter */}
            <div className="mt-8 bg-gradient-to-r from-red-50 to-orange-50 p-6 rounded-lg border border-red-200">
              <h3 className="text-xl font-bold text-red-800 mb-3">📊 Анализ воздействия регламентных изменений</h3>
              <p className="text-red-700 mb-4">
                Новые правила 2025 года направлены на улучшение гоночного шоу, повышение безопасности и уравнивание возможностей команд.
              </p>
              <div className="flex flex-wrap gap-2">
                {['Техническое', 'Гоночное шоу', 'Безопасность', 'Регламент', 'Стратегия'].map((impact) => (
                  <button
                    key={impact}
                    onClick={() => {
                      const regulation = regulations.find(r => r.impact === impact);
                      if (regulation) setExpandedRegulation(regulation.id);
                    }}
                    className={`px-3 py-1 rounded text-sm font-medium ${
                      getImpactColor(impact)
                    } hover:opacity-80 transition-opacity`}
                  >
                    {impact}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 'terms':
        return (
          <div className="animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-3 text-red-600">
              📚 Основные термины Формулы-1
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {f1Terms.map((term) => (
                <div
                  key={term.id}
                  className={`bg-white p-5 rounded-lg border shadow-sm cursor-pointer transition-all duration-300 hover:shadow-md ${
                    activeTerm === term.id ? 'border-red-500 bg-red-50' : 'border-gray-200'
                  }`}
                  onClick={() => setActiveTerm(activeTerm === term.id ? null : term.id)}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{term.term}</h3>
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{term.category}</span>
                  </div>
                  {activeTerm === term.id && (
                    <p className="text-gray-700 mt-2 text-sm leading-relaxed">{term.definition}</p>
                  )}
                </div>
              ))}
            </div>
            {activeTerm && (
              <div className="mt-4 text-center">
                <button
                  onClick={() => setActiveTerm(null)}
                  className="text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  Скрыть все определения
                </button>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  const tabs = [
    { id: 'home', label: 'Главная', icon: '🏁' },
    { id: 'teams', label: 'Команды', icon: '👥' },
    { id: 'calendar', label: 'Календарь', icon: '🗺️' },
    { id: 'regulations', label: 'Регламент', icon: '⚙️' },
    { id: 'terms', label: 'Термины', icon: '📚' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Hero Section */}
      <div className="py-16 px-6 text-center bg-gradient-to-b from-red-900 to-black">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white">
          ФОРМУЛА-1: СЕЗОН 2025
        </h1>
        <div className="w-32 h-1 bg-red-600 mx-auto mb-6"></div>
        <p className="text-xl text-red-300 uppercase tracking-wider font-medium">
          Структурированная аналитика
        </p>
      </div>

      {/* Interactive Tabs */}
      <div className="sticky top-0 z-10 bg-white border-b-2 border-red-600 shadow-lg">
        <div className="flex overflow-x-auto px-6 py-4 space-x-1 md:space-x-6 scrollbar-hide">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 font-bold whitespace-nowrap transition-all duration-300 border-b-2 ${
                activeTab === tab.id
                  ? 'border-red-600 text-red-600 bg-red-50'
                  : 'border-transparent text-gray-600 hover:text-red-700 hover:bg-gray-50'
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              <span className="hidden md:inline">{tab.label}</span>
              <span className="md:hidden">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <main className="py-8 px-6 max-w-4xl mx-auto">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 text-center bg-black text-red-200 text-sm">
        <p>Формула-1 Сезон 2025 • Официальная аналитика</p>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
