export type Trainer = {
  slug: string
  name: string
  nickname: string
  image: string
  experience: string
  specialization: string
  category: string
  certifications: string[]
  schedule: { day: string; time: string; class: string }[]
  achievements: string[]
}

export const trainers: Trainer[] = [
  {
    slug: 'marcus-cole',
    name: 'Маркус Коул',
    nickname: 'Наковальня',
    image: '/images/trainers/marcus.png',
    experience: '18 лет',
    specialization: 'Пауэрлифтинг и максимальная сила',
    category: 'Сила',
    certifications: ['NSCA-CSCS', 'USAPL Coach L2', 'FMS L2'],
    schedule: [
      { day: 'Пн', time: '06:00', class: 'Железный фундамент' },
      { day: 'Ср', time: '18:00', class: 'Максимальное усилие: низ' },
      { day: 'Пт', time: '06:00', class: 'Клиника становой' },
    ],
    achievements: ['3-кратный чемпион страны по пауэрлифтингу', 'Становая тяга 367 кг (без экипировки)', 'Подготовил 14 атлетов элитного уровня'],
  },
  {
    slug: 'dana-reyes',
    name: 'Дана Рейес',
    nickname: 'Красная зона',
    image: '/images/trainers/dana.png',
    experience: '11 лет',
    specialization: 'HIIT и метаболический тренинг',
    category: 'Выносливость',
    certifications: ['ACE-CPT', 'CFL2', 'PN1 Nutrition'],
    schedule: [
      { day: 'Вт', time: '07:00', class: 'Redline 45' },
      { day: 'Чт', time: '19:00', class: 'Машинное отделение' },
      { day: 'Сб', time: '09:00', class: 'District Burn' },
    ],
    achievements: ['Финалистка регионального CrossFit', '5 км быстрее 18 минут', 'Автор протокола Redline 45'],
  },
  {
    slug: 'viktor-sokolov',
    name: 'Виктор Соколов',
    nickname: 'Машина',
    image: '/images/trainers/viktor.png',
    experience: '22 года',
    specialization: 'Тяжёлая атлетика',
    category: 'Сила',
    certifications: ['IWF Coach L3', 'NSCA-CSCS', 'Магистр спортивных наук'],
    schedule: [
      { day: 'Пн', time: '17:00', class: 'Техника рывка' },
      { day: 'Ср', time: '17:00', class: 'Толчок' },
      { day: 'Сб', time: '10:00', class: 'Клуб штанги' },
    ],
    achievements: ['Бывший атлет сборной страны', 'Бронзовый призёр Европы', '30+ учеников на национальных пьедесталах'],
  },
  {
    slug: 'amara-okafor',
    name: 'Амара Окафор',
    nickname: 'Нокаут',
    image: '/images/trainers/amara.png',
    experience: '13 лет',
    specialization: 'Бокс и боевая подготовка',
    category: 'Единоборства',
    certifications: ['USA Boxing Coach', 'NASM-CPT', 'Kettlebell IKFF'],
    schedule: [
      { day: 'Вт', time: '18:00', class: 'Файт-кэмп' },
      { day: 'Чт', time: '06:30', class: 'Круг тяжёлых мешков' },
      { day: 'Вс', time: '10:00', class: 'Основы спарринга' },
    ],
    achievements: ['Любительский рекорд в боксе 12-1', 'Чемпионка региона Golden Gloves', 'Секундант трёх профессиональных дебютов'],
  },
  {
    slug: 'jake-thornton',
    name: 'Джейк Торнтон',
    nickname: 'Дизель',
    image: '/images/trainers/jake.png',
    experience: '9 лет',
    specialization: 'Кроссфит и смешанный тренинг',
    category: 'Выносливость',
    certifications: ['CF-L3', 'USAW L1', 'CPR/AED'],
    schedule: [
      { day: 'Пн', time: '12:00', class: 'WOD: Квартал' },
      { day: 'Ср', time: '12:00', class: 'Гимнастические навыки' },
      { day: 'Пт', time: '17:30', class: 'Огни пятницы' },
    ],
    achievements: ['3-кратный полуфиналист CrossFit', 'Миля за 5:59 + присед 227 кг', 'Главный программист смешанного тренинга'],
  },
  {
    slug: 'mei-ling-zhao',
    name: 'Мэй-Лин Чжао',
    nickname: 'Архитектор',
    image: '/images/trainers/mei.png',
    experience: '15 лет',
    specialization: 'Мобильность и качество движения',
    category: 'Мобильность',
    certifications: ['FRC Mobility Specialist', 'RYT-500', 'DNS A-C'],
    schedule: [
      { day: 'Вт', time: '06:00', class: 'Утренняя мобильность' },
      { day: 'Чт', time: '20:00', class: 'Декомпрессия' },
      { day: 'Вс', time: '09:00', class: 'Полная амплитуда' },
    ],
    achievements: ['Вернула к рекордам 200+ атлетов после травм', 'Бывшая профессиональная танцовщица', 'Автор протокола «Диапазон»'],
  },
  {
    slug: 'rico-delgado',
    name: 'Рико Дельгадо',
    nickname: 'Масса',
    image: '/images/trainers/rico.png',
    experience: '16 лет',
    specialization: 'Бодибилдинг и гипертрофия',
    category: 'Сила',
    certifications: ['IFBB Pro Card', 'ISSA Master Trainer', 'PN2 Nutrition'],
    schedule: [
      { day: 'Пн', time: '19:00', class: 'Штурм: грудь и спина' },
      { day: 'Чт', time: '19:00', class: 'Протокол дня ног' },
      { day: 'Сб', time: '11:00', class: 'Клиника позирования' },
    ],
    achievements: ['IFBB Pro (Classic Physique)', '2-кратный абсолютный чемпион штата', 'Подготовил 40+ соревнующихся атлетов'],
  },
  {
    slug: 'sasha-petrov',
    name: 'Саша Петрова',
    nickname: 'Гиря',
    image: '/images/trainers/sasha.png',
    experience: '10 лет',
    specialization: 'Гиревой спорт и баллистика',
    category: 'Выносливость',
    certifications: ['StrongFirst SFG II', 'IKSFA Coach', 'ACE-CPT'],
    schedule: [
      { day: 'Вт', time: '12:00', class: 'Гиревой поток' },
      { day: 'Пт', time: '07:00', class: 'Баллистика 101' },
      { day: 'Вс', time: '11:00', class: 'Клуб длинного цикла' },
    ],
    achievements: ['Мастер спорта по гиревому спорту', 'Топ-5 чемпионата мира', '100 рывков за 5:00 (24 кг)'],
  },
  {
    slug: 'terrell-brooks',
    name: 'Террелл Брукс',
    nickname: 'Вспышка',
    image: '/images/trainers/terrell.png',
    experience: '7 лет',
    specialization: 'Скорость и атлетизм',
    category: 'Атлетизм',
    certifications: ['USATF Coach L2', 'NSCA-CSCS', 'EXOS Performance'],
    schedule: [
      { day: 'Пн', time: '16:00', class: 'Механика спринта' },
      { day: 'Ср', time: '16:00', class: 'Взрывная мощность' },
      { day: 'Сб', time: '08:00', class: 'Атака на треке' },
    ],
    achievements: ['100 м за 10.21 с', 'Тренировал атлетов D1 и профи', 'Специалист по подготовке к комбайнам'],
  },
  {
    slug: 'ingrid-larsen',
    name: 'Ингрид Ларсен',
    nickname: 'Валькирия',
    image: '/images/trainers/ingrid.png',
    experience: '12 лет',
    specialization: 'Стронгмен и нестандартные снаряды',
    category: 'Сила',
    certifications: ['Strongman Corp Coach', 'NSCA-CSCS', 'Первая помощь'],
    schedule: [
      { day: 'Вт', time: '17:00', class: 'Камни и брёвна' },
      { day: 'Чт', time: '17:00', class: 'Коромысло и переноска' },
      { day: 'Сб', time: '13:00', class: 'Стронгмен-суббота' },
    ],
    achievements: ['Топ-10 «Самой сильной женщины мира»', 'Прогулка с коромыслом 290 кг', 'Национальный рекорд в жиме бревна'],
  },
  {
    slug: 'omar-hassan',
    name: 'Омар Хассан',
    nickname: 'Мотор',
    image: '/images/trainers/omar.png',
    experience: '14 лет',
    specialization: 'Функциональный тренинг и ОФП',
    category: 'Атлетизм',
    certifications: ['NASM-PES', 'TRX Master', 'Animal Flow L2'],
    schedule: [
      { day: 'Пн', time: '07:00', class: 'Базовая ОФП' },
      { day: 'Ср', time: '19:00', class: 'Канат и сани' },
      { day: 'Пт', time: '12:00', class: 'Рабочая мощность' },
    ],
    achievements: ['Бывший руководитель физподготовки в армии', 'Рекордсмен 24-часового марш-броска', 'Создатель системы ОФП клуба'],
  },
  {
    slug: 'chloe-bennett',
    name: 'Хлоя Беннетт',
    nickname: 'Каденс',
    image: '/images/trainers/chloe.png',
    experience: '8 лет',
    specialization: 'Сайкл и развитие выносливости',
    category: 'Выносливость',
    certifications: ['Schwinn Cycling', 'ACSM-CPT', 'USAT Coach L1'],
    schedule: [
      { day: 'Вт', time: '19:30', class: 'Ночной заезд' },
      { day: 'Чт', time: '06:00', class: 'Пороговые интервалы' },
      { day: 'Вс', time: '08:00', class: 'Строитель сотни' },
    ],
    achievements: ['4 финиша Ironman', 'Личный рекорд Ironman быстрее 10 часов', 'Ведёт ежегодный благотворительный заезд на 500 райдеров'],
  },
]

export type Plan = {
  name: string
  tagline: string
  monthly: number
  annually: number
  featured?: boolean
  features: string[]
}

export const plans: Plan[] = [
  {
    name: 'Месячный',
    tagline: 'Без обязательств. Только железо.',
    monthly: 59,
    annually: 49,
    features: ['Доступ в зал 24/7', 'Раздевалка + сауна', 'Свободная зона и стойки', '2 групповых занятия в неделю', 'Доступ к приложению клуба'],
  },
  {
    name: 'Квартальный',
    tagline: 'Прими обязательство пахать.',
    monthly: 49,
    annually: 42,
    features: ['Всё из «Месячного»', 'Безлимитные групповые занятия', 'Сканирование тела раз в квартал', 'Гостевой пропуск (1 в месяц)', 'Доступ в зону восстановления'],
  },
  {
    name: 'Годовой',
    tagline: 'Полная трансформация.',
    monthly: 39,
    annually: 33,
    featured: true,
    features: ['Всё из «Квартального»', '2 персональные тренировки в месяц', 'Индивидуальная программа', 'Консультация по питанию', 'Приоритетная запись на занятия', 'Бесплатный мерч'],
  },
  {
    name: 'VIP',
    tagline: 'Тренируйся как профи.',
    monthly: 149,
    annually: 129,
    features: ['Всё из «Годового»', 'Безлимитные персональные тренировки', 'Личный шкафчик + прачечная', 'VIP-этаж 24/7', 'Восстановительная терапия ежемесячно', 'Прямая связь с тренером'],
  },
]

export const comparisonRows: { feature: string; values: (boolean | string)[] }[] = [
  { feature: 'Доступ в зал 24/7', values: [true, true, true, true] },
  { feature: 'Групповые занятия', values: ['2 в неделю', 'Безлимит', 'Безлимит', 'Безлимит'] },
  { feature: 'Зона восстановления', values: [false, true, true, true] },
  { feature: 'Сканирование тела', values: [false, 'Раз в квартал', 'Ежемесячно', 'Еженедельно'] },
  { feature: 'Персональные тренировки', values: [false, false, '2 в месяц', 'Безлимит'] },
  { feature: 'Индивидуальная программа', values: [false, false, true, true] },
  { feature: 'Сопровождение по питанию', values: [false, false, 'Консультация', 'Полный план'] },
  { feature: 'Личный шкафчик', values: [false, false, false, true] },
  { feature: 'VIP-этаж', values: [false, false, false, true] },
]

export type ScheduleClass = {
  id: string
  name: string
  trainer: string
  trainerSlug: string
  category: string
  day: number // 0 = понедельник
  start: string
  end: string
  spots: number
  intensity: 1 | 2 | 3
}

export const weekDays = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье']

export const classes: ScheduleClass[] = [
  { id: 'c1', name: 'Железный фундамент', trainer: 'Маркус Коул', trainerSlug: 'marcus-cole', category: 'Сила', day: 0, start: '06:00', end: '07:00', spots: 12, intensity: 2 },
  { id: 'c2', name: 'Базовая ОФП', trainer: 'Омар Хассан', trainerSlug: 'omar-hassan', category: 'Атлетизм', day: 0, start: '07:00', end: '08:00', spots: 16, intensity: 2 },
  { id: 'c3', name: 'WOD: Квартал', trainer: 'Джейк Торнтон', trainerSlug: 'jake-thornton', category: 'Выносливость', day: 0, start: '12:00', end: '13:00', spots: 20, intensity: 3 },
  { id: 'c4', name: 'Механика спринта', trainer: 'Террелл Брукс', trainerSlug: 'terrell-brooks', category: 'Атлетизм', day: 0, start: '16:00', end: '17:00', spots: 10, intensity: 2 },
  { id: 'c5', name: 'Техника рывка', trainer: 'Виктор Соколов', trainerSlug: 'viktor-sokolov', category: 'Сила', day: 0, start: '17:00', end: '18:30', spots: 8, intensity: 2 },
  { id: 'c6', name: 'Штурм: грудь и спина', trainer: 'Рико Дельгадо', trainerSlug: 'rico-delgado', category: 'Сила', day: 0, start: '19:00', end: '20:00', spots: 14, intensity: 3 },
  { id: 'c7', name: 'Утренняя мобильность', trainer: 'Мэй-Лин Чжао', trainerSlug: 'mei-ling-zhao', category: 'Мобильность', day: 1, start: '06:00', end: '07:00', spots: 18, intensity: 1 },
  { id: 'c8', name: 'Redline 45', trainer: 'Дана Рейес', trainerSlug: 'dana-reyes', category: 'Выносливость', day: 1, start: '07:00', end: '07:45', spots: 20, intensity: 3 },
  { id: 'c9', name: 'Гиревой поток', trainer: 'Саша Петрова', trainerSlug: 'sasha-petrov', category: 'Выносливость', day: 1, start: '12:00', end: '13:00', spots: 14, intensity: 2 },
  { id: 'c10', name: 'Камни и брёвна', trainer: 'Ингрид Ларсен', trainerSlug: 'ingrid-larsen', category: 'Сила', day: 1, start: '17:00', end: '18:30', spots: 10, intensity: 3 },
  { id: 'c11', name: 'Файт-кэмп', trainer: 'Амара Окафор', trainerSlug: 'amara-okafor', category: 'Единоборства', day: 1, start: '18:00', end: '19:00', spots: 16, intensity: 3 },
  { id: 'c12', name: 'Ночной заезд', trainer: 'Хлоя Беннетт', trainerSlug: 'chloe-bennett', category: 'Выносливость', day: 1, start: '19:30', end: '20:30', spots: 24, intensity: 2 },
  { id: 'c13', name: 'Взрывная мощность', trainer: 'Террелл Брукс', trainerSlug: 'terrell-brooks', category: 'Атлетизм', day: 2, start: '16:00', end: '17:00', spots: 10, intensity: 3 },
  { id: 'c14', name: 'Толчок', trainer: 'Виктор Соколов', trainerSlug: 'viktor-sokolov', category: 'Сила', day: 2, start: '17:00', end: '18:30', spots: 8, intensity: 2 },
  { id: 'c15', name: 'Максимальное усилие: низ', trainer: 'Маркус Коул', trainerSlug: 'marcus-cole', category: 'Сила', day: 2, start: '18:00', end: '19:00', spots: 12, intensity: 3 },
  { id: 'c16', name: 'Канат и сани', trainer: 'Омар Хассан', trainerSlug: 'omar-hassan', category: 'Атлетизм', day: 2, start: '19:00', end: '20:00', spots: 16, intensity: 3 },
  { id: 'c17', name: 'Гимнастические навыки', trainer: 'Джейк Торнтон', trainerSlug: 'jake-thornton', category: 'Выносливость', day: 2, start: '12:00', end: '13:00', spots: 14, intensity: 2 },
  { id: 'c18', name: 'Пороговые интервалы', trainer: 'Хлоя Беннетт', trainerSlug: 'chloe-bennett', category: 'Выносливость', day: 3, start: '06:00', end: '07:00', spots: 24, intensity: 3 },
  { id: 'c19', name: 'Круг тяжёлых мешков', trainer: 'Амара Окафор', trainerSlug: 'amara-okafor', category: 'Единоборства', day: 3, start: '06:30', end: '07:30', spots: 16, intensity: 2 },
  { id: 'c20', name: 'Коромысло и переноска', trainer: 'Ингрид Ларсен', trainerSlug: 'ingrid-larsen', category: 'Сила', day: 3, start: '17:00', end: '18:30', spots: 10, intensity: 3 },
  { id: 'c21', name: 'Машинное отделение', trainer: 'Дана Рейес', trainerSlug: 'dana-reyes', category: 'Выносливость', day: 3, start: '19:00', end: '20:00', spots: 20, intensity: 3 },
  { id: 'c22', name: 'Протокол дня ног', trainer: 'Рико Дельгадо', trainerSlug: 'rico-delgado', category: 'Сила', day: 3, start: '19:00', end: '20:15', spots: 14, intensity: 3 },
  { id: 'c23', name: 'Декомпрессия', trainer: 'Мэй-Лин Чжао', trainerSlug: 'mei-ling-zhao', category: 'Мобильность', day: 3, start: '20:00', end: '21:00', spots: 18, intensity: 1 },
  { id: 'c24', name: 'Клиника становой', trainer: 'Маркус Коул', trainerSlug: 'marcus-cole', category: 'Сила', day: 4, start: '06:00', end: '07:30', spots: 12, intensity: 3 },
  { id: 'c25', name: 'Баллистика 101', trainer: 'Саша Петрова', trainerSlug: 'sasha-petrov', category: 'Выносливость', day: 4, start: '07:00', end: '08:00', spots: 14, intensity: 2 },
  { id: 'c26', name: 'Рабочая мощность', trainer: 'Омар Хассан', trainerSlug: 'omar-hassan', category: 'Атлетизм', day: 4, start: '12:00', end: '13:00', spots: 16, intensity: 3 },
  { id: 'c27', name: 'Огни пятницы', trainer: 'Джейк Торнтон', trainerSlug: 'jake-thornton', category: 'Выносливость', day: 4, start: '17:30', end: '19:00', spots: 30, intensity: 3 },
  { id: 'c28', name: 'Атака на треке', trainer: 'Террелл Брукс', trainerSlug: 'terrell-brooks', category: 'Атлетизм', day: 5, start: '08:00', end: '09:00', spots: 12, intensity: 3 },
  { id: 'c29', name: 'District Burn', trainer: 'Дана Рейес', trainerSlug: 'dana-reyes', category: 'Выносливость', day: 5, start: '09:00', end: '10:00', spots: 20, intensity: 3 },
  { id: 'c30', name: 'Клуб штанги', trainer: 'Виктор Соколов', trainerSlug: 'viktor-sokolov', category: 'Сила', day: 5, start: '10:00', end: '12:00', spots: 12, intensity: 2 },
  { id: 'c31', name: 'Клиника позирования', trainer: 'Рико Дельгадо', trainerSlug: 'rico-delgado', category: 'Сила', day: 5, start: '11:00', end: '12:00', spots: 8, intensity: 1 },
  { id: 'c32', name: 'Стронгмен-суббота', trainer: 'Ингрид Ларсен', trainerSlug: 'ingrid-larsen', category: 'Сила', day: 5, start: '13:00', end: '15:00', spots: 12, intensity: 3 },
  { id: 'c33', name: 'Строитель сотни', trainer: 'Хлоя Беннетт', trainerSlug: 'chloe-bennett', category: 'Выносливость', day: 6, start: '08:00', end: '09:30', spots: 24, intensity: 2 },
  { id: 'c34', name: 'Полная амплитуда', trainer: 'Мэй-Лин Чжао', trainerSlug: 'mei-ling-zhao', category: 'Мобильность', day: 6, start: '09:00', end: '10:00', spots: 18, intensity: 1 },
  { id: 'c35', name: 'Основы спарринга', trainer: 'Амара Окафор', trainerSlug: 'amara-okafor', category: 'Единоборства', day: 6, start: '10:00', end: '11:30', spots: 12, intensity: 2 },
  { id: 'c36', name: 'Клуб длинного цикла', trainer: 'Саша Петрова', trainerSlug: 'sasha-petrov', category: 'Выносливость', day: 6, start: '11:00', end: '12:00', spots: 10, intensity: 2 },
]

export const classCategories = ['Сила', 'Выносливость', 'Единоборства', 'Атлетизм', 'Мобильность']

export const stats = [
  { value: 4200, suffix: '+', label: 'Активных участников' },
  { value: 36, suffix: '', label: 'Занятий в неделю' },
  { value: 12, suffix: '', label: 'Элитных тренеров' },
  { value: 98, suffix: '%', label: 'Продлевают абонемент' },
]

export const testimonials = [
  {
    name: 'Дерек М.',
    result: '−19 кг за 9 месяцев',
    quote:
      'Я пришёл рыхлым и скептичным. Маркус вложил мне в руки штангу, а в голову — план. Через девять месяцев я не узнаю парня на старых фото.',
  },
  {
    name: 'Прия С.',
    result: 'Первые соревнования по пауэрлифтингу в 34',
    quote:
      'Каждый зал говорит про «комьюнити». Здесь реально орут твоё имя на третьем подходе. На первых соревнованиях я собрала 370 кг в сумме.',
  },
  {
    name: 'Томас К.',
    result: '+14 кг сухой массы',
    quote:
      'Блок гипертрофии Рико — это насилие в виде таблицы. Я ел, я спал, я рос. Вот и всё.',
  },
  {
    name: 'Алисия Р.',
    result: 'Марафон: из 4 часов в 3:29',
    quote:
      'Хлоя перестроила мой «мотор», а Мэй — мои бёдра. Минус тридцать одна минута с марафона за один сезон. Квартал не промахивается.',
  },
]

export const faqs = [
  {
    q: 'Подходит ли IRON DISTRICT новичкам?',
    a: 'Да — «жёстко» не значит «не для всех». Каждый абонемент начинается с оценки движения и вводной тренировки. Наши тренеры масштабируют каждое занятие: от новичка до атлета национального уровня.',
  },
  {
    q: 'Какой у клуба график работы?',
    a: 'Основной зал открыт 24/7 для всех участников по ключ-карте. Персонал на месте с 05:30 до 22:00 по будням и с 07:00 до 20:00 по выходным. VIP-этаж не закрывается никогда.',
  },
  {
    q: 'Можно ли заморозить или отменить абонемент?',
    a: 'Месячный план отменяется в любой момент с уведомлением за 14 дней. Квартальный и годовой можно замораживать до 60 дней в году — поездки, травмы, командировки. Без вопросов и без комиссий.',
  },
  {
    q: 'Есть ли персональные тренировки?',
    a: 'Все 12 тренеров берут личных клиентов. Годовой абонемент включает 2 персональные тренировки в месяц; VIP — безлимит. Также доступны пакеты из 5 или 10 занятий.',
  },
  {
    q: 'Есть ли пробное посещение?',
    a: 'Да. Первая тренировка бесплатно — одно групповое занятие или визит в свободную зону, на выбор. Возьми обувь, воду и настрой.',
  },
  {
    q: 'Что есть для восстановления?',
    a: 'Сауна, ледяная купель, компрессионная терапия и отдельная зона мобильности. С квартального плана и выше — полный доступ в зону восстановления; VIP включает ежемесячную мануальную терапию.',
  },
]

export const features = [
  { title: 'Железный этаж', desc: '1 200 м² стоек, помостов и калиброванных дисков. Никаких тренажёров, нянчащих твоё эго.', icon: 'Dumbbell' },
  { title: 'Боевая зона', desc: 'Полноценный боксёрский ринг, 14 тяжёлых мешков и амортизирующий мат для ММА. Научись бить. Научись двигаться.', icon: 'Swords' },
  { title: 'Машинное отделение', desc: 'Эйр-байки, скиэрги, сани и 40-метровая крытая спринтерская дорожка. Здесь проверяют лёгкие на прочность.', icon: 'Flame' },
  { title: 'Лаборатория восстановления', desc: 'Ледяная купель, сауна, компрессия и тренировки мобильности. Тренируйся жёстко. Восстанавливайся ещё жёстче.', icon: 'Snowflake' },
  { title: 'Доступ 24/7', desc: 'Квартал никогда не спит. Вход по ключ-карте — весь день, каждый день, круглый год.', icon: 'Clock' },
  { title: 'Элитный тренерский штаб', desc: '12 тренеров. Чемпионы страны, профи, рекордсмены. Никаких туристов с планшетками.', icon: 'Trophy' },
]
