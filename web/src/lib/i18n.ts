export const translations = {
  ru: {
    hero: {
      badge: "Новое: AI-инсайты для фаундеров",
      brand: "Mentorio",
      title: "Построй свой стартап с персональным AI-ментором",
      description: "Получай задачи, расти как фаундер, развивай стартап — шаг за шагом. Mentorio — это не просто чат, а полноценная система развития с персональным AI-ментором, который знает твой путь от идеи до масштабирования.",
      cta1: "Начать бесплатно",
      cta2: "Смотреть демо"
    },
    features: {
      title: "Что умеет Mentorio?",
      subtitle: "Полноценная система развития стартапа",
      items: [
        { title: "AI-фидбэк", desc: "Персональный разбор твоих идей, питчей и стратегий" },
        { title: "Реальные задания", desc: "Проверяемые домашки для развития навыков фаундера" },
        { title: "Трекер как в акселераторе", desc: "Следи за прогрессом и метриками в одном месте" },
        { title: "Анализ документов", desc: "Загружай питчи, финмодели — получай детальный разбор" },
        { title: "Генерация по шаблонам YC", desc: "BMC, Go-to-Market, письма инвесторам" },
        { title: "Командная работа", desc: "Развивайся вместе с co-founder'ами" }
      ]
    },
    difference: {
      title: "Чем Mentorio отличается от обычного AI-чата?",
      subtitle: "Это не просто GPT в красивой обертке",
      items: [
        { title: "Знает путь стартапа", desc: "Обучен на кейсах YC, 500 Startups и других акселераторов" },
        { title: "Держит контекст", desc: "Помнит твою историю, задачи и прогресс месяцами" },
        { title: "Ставит задачи", desc: "Не просто отвечает, а ведет тебя по чек-листу роста" },
        { title: "Проверяет выполнение", desc: "Дает фидбэк на домашки и следит за прогрессом" }
      ]
    },
    examples: {
      title: "Как это работает на практике",
      subtitle: "Реальные примеры работы с AI-ментором",
      tabs: [
        { id: "feedback", label: "AI-фидбэк" },
        { id: "task", label: "Задание" },
        { id: "analysis", label: "Анализ питча" }
      ],
      feedback: {
        title: "Пример фидбэка на идею",
        user: "Хочу сделать маркетплейс для поиска ментора",
        ai: "Сильная идея! Боль реальная — я вижу это по 1000+ запросов в месяц. Но есть риски:\n\n1. Unit-экономика: средний чек $50-100, но CAC может быть $200+\n2. Конкуренты: MentorCruise берет 82% рынка\n3. Защита: что мешает ментору уйти напрямую?\n\nРекомендую: начни с узкой ниши (например, только Web3 фаундеры) и протестируй через Telegram-бота за выходные."
      },
      task: {
        title: "Пример задания",
        level: "Уровень: Pre-seed",
        task: "Customer Development Sprint",
        description: "Проведи 15 интервью с целевой аудиторией за неделю",
        steps: [
          "Составь список из 30 потенциальных клиентов",
          "Напиши скрипт из 5 открытых вопросов",
          "Проведи минимум 15 звонков по 20 минут",
          "Задокументируй инсайты в Notion",
          "Найди 3 главные боли и приоритизируй"
        ]
      },
      analysis: {
        title: "Анализ питч-дека",
        score: "7.2 из 10",
        feedback: "Сильные стороны:\n• Четкая проблема (слайд 2)\n• Хороший размер рынка $2.3B\n• Есть early traction - 120 пользователей\n\nЧто улучшить:\n• Слайд 5: добавь конкретные метрики роста (WoW)\n• Слайд 8: конкуренты описаны слабо, добавь матрицу\n• Слайд 11: не показан путь к $1M ARR\n• Нет слайда 'Why now?' - критично для инвесторов"
      }
    },
    testimonials: {
      title: "Что говорят фаундеры",
      subtitle: "Реальные отзывы от пользователей Mentorio",
      items: [
        {
          name: "Алексей Петров",
          role: "Founder, TechBot",
          text: "AI дал очень точный совет по BMC. За 2 недели мы переупаковали продукт и получили первых 10 клиентов. Это лучше, чем советы 90% живых менторов.",
          avatar: "AP"
        },
        {
          name: "Мария Иванова", 
          role: "CEO, EduSpace",
          text: "Мой трекер выглядит как у YC, но только для меня одного. Каждую неделю получаю персональные задания и вижу прогресс. Подняли pre-seed через 3 месяца!",
          avatar: "МИ"
        },
        {
          name: "Дмитрий Ким",
          role: "Co-founder, DataFlow",
          text: "Загрузил питч — получил 15 страниц разбора с примерами. AI показал, почему инвесторы отказывали. Переделал — получил 3 оффера. Это магия!",
          avatar: "ДК"
        }
      ]
    },
    pricing: {
      title: "Тарифы",
      subtitle: "Выбери подходящий план для твоего стартапа",
      popular: "Популярный выбор",
      cta: "Выбрать план",
      ctaPreorder: "Предзаказ $19",
      ctaWaitlist: "Записаться",
      yearly: "Годовая подписка",
      monthly: "Месячная подписка",
      save: "Экономия",
      plans: [
        {
          name: "Free",
          price: "$0",
          yearlyPrice: "$0",
          desc: "Попробуй возможности",
          features: ["3 задания в месяц", "1 AI-фидбэк", "Базовый чат", "История на 7 дней"],
          available: false
        },
        {
          name: "Solo",
          price: "$19",
          yearlyPrice: "$190",
          savings: "$38",
          desc: "Для соло-фаундера",
          features: ["Безлимит заданий", "20 AI-фидбэков/мес", "Анализ документов", "GPT-5 модель", "Полная история", "Экспорт данных"],
          available: true,
          badge: "Доступен предзаказ"
        },
        {
          name: "Pro Team",
          price: "$49",
          yearlyPrice: "$490",
          savings: "$98",
          desc: "Для команды до 3 человек",
          features: ["Всё из Solo", "Командный workspace", "Общий трекер прогресса", "Приоритетная поддержка", "API доступ"],
          available: false
        },
        {
          name: "Accelerator",
          price: "$199",
          yearlyPrice: "$1990",
          savings: "$398",
          desc: "Для акселераторов",
          features: ["До 10 стартапов", "White-label брендинг", "Аналитика и отчеты", "Dedicated success manager", "Кастомные интеграции"],
          available: false
        }
      ]
    },
    faq: {
      title: "Частые вопросы",
      items: [
        {
          question: "Это просто обертка над ChatGPT?",
          answer: "Нет. Mentorio — это специализированная система с обученной моделью на данных акселераторов, системой заданий, трекером прогресса и анализом документов. GPT — это только движок, а не продукт."
        },
        {
          question: "Чем отличается от обычного акселератора?",
          answer: "Доступность 24/7, персонализация под твой кейс, цена в 100 раз ниже, нет необходимости отдавать equity. При этом ты получаешь проверенные методологии Y Combinator и 500 Startups."
        },
        {
          question: "Можно использовать командой?",
          answer: "Да! Тариф Pro Team позволяет работать втроем над одним стартапом с общим трекером и заданиями. Каждый видит прогресс команды."
        },
        {
          question: "Что входит в бесплатную версию?",
          answer: "3 задания в месяц, 1 детальный AI-фидбэк, доступ к базовому чату и история на 7 дней. Этого достаточно, чтобы понять ценность продукта."
        },
        {
          question: "Данные защищены?",
          answer: "Да. Используем шифрование AES-256, серверы в ЕС, соответствие GDPR. Твои идеи и документы никогда не используются для обучения моделей."
        },
        {
          question: "Можно отменить подписку?",
          answer: "В любой момент без вопросов. При отмене сохраняется доступ до конца оплаченного периода."
        }
      ]
    },
    howItWorks: {
      title: "Как начать?",
      subtitle: "Три простых шага к твоему AI-ментору",
      steps: [
        { title: "Расскажи о стартапе", desc: "AI поймет твой контекст, стадию и цели" },
        { title: "Получи план развития", desc: "Персональные задания и чек-листы на неделю" },
        { title: "Выполняй и получай фидбэк", desc: "AI проверяет прогресс и корректирует путь" }
      ]
    },
    waitlist: {
      title: "Получи ранний доступ",
      subtitle: "Стань одним из первых пользователей и получи 50% скидку на первые 3 месяца",
      name: "Имя",
      email: "Email",
      startup: "Стартап",
      namePlaceholder: "Твоё имя",
      emailPlaceholder: "email@example.com",
      startupPlaceholder: "Название",
      submit: "Получить доступ"
    },
    whyItWorks: {
      title: "Почему это работает?",
      reasons: [
        "98% фаундеров не имеют доступа к качественному менторству",
        "AI доступен 24/7",
        "Методология проверена на 1000+ успешных стартапах",
        "Персонализация под твой кейс"
      ]
    },
    footer: {
      tagline: "AI-ментор для амбициозных фаундеров",
      about: "О нас",
      blog: "Блог",
      contacts: "Контакты",
      privacy: "Политика конфиденциальности",
      rights: "© 2024 Mentorio. Все права защищены.",
      email: "Связаться: sarvarbeksultonbekov@gmail.com"
    },
    modal: {
      waitlistSuccess: "Спасибо! Мы свяжемся с вами!",
      demoTitle: "Демо Mentorio",
      demoDescription: "Посмотрите, как работает AI-ментор для стартапов",
      exampleDialogue: "Пример диалога:",
      userMessage: "Как проверить идею стартапа?",
      aiResponse: "Начни с Customer Development: проведи 20-30 интервью с потенциальными клиентами...",
      metricsAnalysis: "Анализ метрик",
      generation: "Генерация",
      pitchDeck: "Pitch deck, BMC",
      preorderTitle: "Mentorio Solo Pre-order"
    },
    preorder: {
      title: "Предзаказ Mentorio Solo",
      subtitle: "Заполните форму для оформления предзаказа",
      email: "Email",
      emailPlaceholder: "your@email.com",
      name: "Имя и фамилия",
      namePlaceholder: "Ваше имя",
      startup: "Название стартапа",
      startupPlaceholder: "Название вашего стартапа",
      phone: "Номер телефона",
      phonePlaceholder: "+998 90 123 45 67",
      telegram: "Telegram",
      telegramPlaceholder: "@username",
      whatsapp: "WhatsApp",
      whatsappPlaceholder: "+998 90 123 45 67",
      termsAccept: "Я принимаю",
      termsText: "условия предзаказа",
      and: "и",
      privacyText: "политику конфиденциальности",
      continuePayment: "Продолжить к оплате",
      processing: "Обработка...",
      required: "Обязательное поле",
      invalidEmail: "Неверный формат email"
    },
    success: {
      title: "Спасибо за предзаказ!",
      subtitle: "Ваша подписка успешно оформлена",
      whatsNext: "Что дальше?",
      steps: [
        "Мы отправили подтверждение на вашу почту",
        "Вы получите доступ к Mentorio в течение 24 часов",
        "Наша команда свяжется с вами для онбординга"
      ],
      orderNumber: "Номер заказа:",
      backToHome: "Вернуться на главную",
      questions: "Есть вопросы? Напишите нам:",
      loading: "Загрузка..."
    },
    chat: {
      title: "AI Ментор",
      subtitle: "Получите персональные советы для вашего стартапа",
      placeholder: "Опишите вашу ситуацию или задайте вопрос... (Shift+Enter для новой строки)",
      send: "Отправить",
      sending: "Отправляется...",

      limitWarning: "Ограниченная версия",
      rateLimitError: "Превышен лимит запросов. Попробуйте через час.",
      rateLimitReached: "У вас 5 бесплатных сообщений в день. Лимит исчерпан — зарегистрируйтесь, чтобы продолжить.",
      errorGeneral: "Произошла ошибка. Попробуйте еще раз.",
      // exampleQuestions: [
      //   "Как составить эффективное резюме?",
      //   "Какие навыки развивать для карьерного роста?",
      //   "Как подготовиться к собеседованию?"
      // ]
    },
    privacy: {
      title: "Политика конфиденциальности",
      lastUpdated: "Последнее обновление: 10 декабря 2024 г.",
      footerQuestion: "Есть вопросы по обработке данных?",
      footerContact: "Свяжитесь с нами:",
      legalDocument: "Юридический документ",
      sections: {
        general: {
          title: "1. Общие положения",
          content: "ООО «YODDA» (далее - «Компания», «мы») обязуется защищать конфиденциальность персональных данных пользователей сервиса Mentorio (далее - «Сервис»). Настоящая Политика конфиденциальности описывает, как мы собираем, используем и защищаем вашу личную информацию."
        },
        company: {
          title: "2. Информация о компании",
          dataController: "Оператор персональных данных",
          dataControllerValue: "ООО «YODDA»",
          dpo: "Ответственный за обработку данных",
          dpoValue: "SULTONBEKOV SARVARBEK ALIJON O'G'LI",
          phone: "Телефон",
          phoneValue: "+998 94 044 45 81",
          email: "E-mail",
          emailValue: "sarvarsarvar944@gmail.com", 
          address: "Адрес",
          addressValue: "Республика Узбекистан, г. Ташкент, Шайхантахурский район"
        },
        dataCollection: {
          title: "3. Какую информацию мы собираем",
          userProvided: {
            title: "3.1 Информация, которую вы предоставляете:",
            items: [
              "Имя и фамилия",
              "Адрес электронной почты", 
              "Информация о стартапе или компании",
              "Языковые предпочтения"
            ]
          },
          autoCollected: {
            title: "3.2 Информация, собираемая автоматически:",
            items: [
              "IP-адрес",
              "Тип устройства и браузера",
              "Время посещения и продолжительность сессии",
              "Страницы, которые вы посещаете",
              "Файлы cookie и аналогичные технологии"
            ]
          }
        },
        dataUsage: {
          title: "4. Как мы используем вашу информацию",
          items: [
            "Обработка предзаказов и платежей",
            "Предоставление доступа к сервису Mentorio",
            "Отправка уведомлений о статусе заказа",
            "Техническая поддержка пользователей",
            "Улучшение качества сервиса",
            "Соблюдение правовых требований"
          ]
        },
        dataSharing: {
          title: "5. Передача данных третьим лицам",
          content: "Мы не продаём и не передаём ваши персональные данные третьим лицам, за исключением случаев, необходимых для:",
          items: [
            "Обработки платежей (через Polar и Stripe)",
            "Соблюдения правовых требований",
            "Защиты наших прав и безопасности"
          ]
        },
        dataSecurity: {
          title: "6. Безопасность данных",
          items: [
            "Шифрование данных при передаче и хранении",
            "Ограниченный доступ к персональным данным",
            "Регулярное обновление систем безопасности",
            "Мониторинг несанкционированного доступа"
          ]
        },
        dataRetention: {
          title: "7. Сроки хранения данных",
          content: "Мы храним ваши персональные данные только в течение времени, необходимого для достижения целей обработки или согласно требованиям законодательства."
        },
        userRights: {
          title: "8. Ваши права",
          items: [
            "Доступ к вашим персональным данным",
            "Исправление неточных данных",
            "Удаление данных",
            "Ограничение обработки",
            "Переносимость данных",
            "Возражение против обработки"
          ]
        },
        cookies: {
          title: "9. Использование файлов cookie",
          content: "Мы используем файлы cookie для улучшения работы сайта и анализа использования. Вы можете управлять настройками cookie в своём браузере."
        },
        childrenPrivacy: {
          title: "10. Конфиденциальность детей",
          content: "Наш сервис не предназначен для лиц младше 16 лет. Мы сознательно не собираем персональные данные детей."
        },
        internationalTransfers: {
          title: "11. Международная передача данных",
          content: "Ваши данные могут обрабатываться в странах за пределами Узбекистана. Мы обеспечиваем адекватный уровень защиты при такой передаче."
        },
        gdprRights: {
          title: "12. Права в рамках GDPR",
          content: "Если вы находитесь в ЕС, у вас есть дополнительные права согласно GDPR, включая право на подачу жалобы в надзорный орган."
        },
        policyChanges: {
          title: "13. Изменения в политике",
          content: "Мы можем обновлять данную Политику конфиденциальности. О существенных изменениях мы уведомим вас по электронной почте или через уведомления на сайте не менее чем за 30 дней до вступления изменений в силу."
        },
        contactInfo: {
          title: "14. Контактная информация",
          content: "По вопросам обработки персональных данных обращайтесь к нам:",
          email: "Email",
          emailValue: "sarvarsarvar944@gmail.com",
          address: "Почтовый адрес",
          addressValue: "Республика Узбекистан, г. Ташкент, Шайхантахурский район"
        }
      }
    },
    terms: {
      title: "Условия предзаказа",
      lastUpdated: "Последнее обновление: 10 августа 2025 г.",
      footerQuestion: "Есть вопросы по условиям?",
      footerContact: "Свяжитесь с нами:",
      legalDocument: "Юридический документ",
      sections: {
        general: {
          title: "1. Общие положения",
          content: "Настоящие Условия предзаказа (далее — «Условия») регулируют отношения между ООО «YODDA» (далее — «Компания») и пользователем (далее — «Покупатель») при оформлении предзаказа на продукт Mentorio Solo."
        },
        company: {
          title: "2. Сведения о Компании",
          legalName: "Полное наименование",
          legalNameValue: "Общество с ограниченной ответственностью «YODDA»",
          founder: "Учредитель",
          founderValue: "СУЛТОНБЕКОВ САРВАРБЕК АЛИЖОН ЎҒЛИ",
          phone: "Телефон",
          phoneValue: "+998 94 044 45 81",
          email: "E-mail",
          emailValue: "sarvarsarvar944@gmail.com",
          address: "Адрес",
          addressValue: "Республика Узбекистан, г. Ташкент"
        },
        subject: {
          title: "3. Предмет предзаказа",
          content: "Предзаказ предоставляет Покупателю, после запуска продукта, доступ к «Mentorio Solo» по тарифу Solo на 1 (один) месяц. Сумма предзаказа в размере 19 долларов США засчитывается как кредит в счёт оплаты первого месяца. Дальнейшее использование продукта требует активной подписки на выбранный тарифный план."
        },
        price: {
          title: "4. Цена и порядок оплаты",
          priceLabel: "Цена предзаказа",
          priceValue: "$19 USD",
          priceText: "Девятнадцать долларов США",
          content: [
            "4.1. Цена предзаказа: 19 (девятнадцать) долларов США.",
            "4.2. Оплата производится в полном объёме при оформлении предзаказа через платёжного провайдера Polar. Компания не хранит реквизиты банковских карт.",
            "4.3. Цена указана в USD; возможна конвертация банком Покупателя и/или взимание комиссий платёжных систем. Налоги (если применимы) могут добавляться согласно законодательству соответствующей юрисдикции."
          ]
        }
      }
    }
  },
  en: {
    hero: {
      badge: "New: AI insights for founders",
      brand: "Mentorio",
      title: "Build your startup with your personal AI mentor",
      description: "Get tasks, grow as a founder, develop your startup — step by step. Mentorio is not just a chat, but a complete development system with a personal AI mentor who knows your path from idea to scale.",
      cta1: "Start for free",
      cta2: "Watch demo"
    },
    features: {
      title: "What can Mentorio do?",
      subtitle: "A complete startup development system",
      items: [
        { title: "AI feedback", desc: "Personal analysis of your ideas, pitches and strategies" },
        { title: "Real assignments", desc: "Verifiable homework to develop founder skills" },
        { title: "Tracker like in accelerator", desc: "Track progress and metrics in one place" },
        { title: "Document analysis", desc: "Upload pitches, financial models — get detailed analysis" },
        { title: "YC-template generation", desc: "BMC, Go-to-Market, investor emails" },
        { title: "Team collaboration", desc: "Grow together with co-founders" }
      ]
    },
    difference: {
      title: "How is Mentorio different from a regular AI chat?",
      subtitle: "It's not just GPT in a nice wrapper",
      items: [
        { title: "Knows the startup path", desc: "Trained on YC, 500 Startups and other accelerator cases" },
        { title: "Keeps context", desc: "Remembers your history, tasks and progress for months" },
        { title: "Sets tasks", desc: "Doesn't just answer, but guides you through a growth checklist" },
        { title: "Checks completion", desc: "Gives feedback on homework and tracks progress" }
      ]
    },
    examples: {
      title: "How it works in practice",
      subtitle: "Real examples of working with an AI mentor",
      tabs: [
        { id: "feedback", label: "AI Feedback" },
        { id: "task", label: "Assignment" },
        { id: "analysis", label: "Pitch Analysis" }
      ],
      feedback: {
        title: "Example feedback on an idea",
        user: "I want to make a marketplace for finding mentors",
        ai: "Strong idea! The pain is real — I see 1000+ requests per month. But there are risks:\n\n1. Unit economics: average check $50-100, but CAC can be $200+\n2. Competitors: MentorCruise takes 82% of the market\n3. Protection: what stops the mentor from going direct?\n\nI recommend: start with a narrow niche (e.g., only Web3 founders) and test via Telegram bot over the weekend."
      },
      task: {
        title: "Example assignment",
        level: "Level: Pre-seed",
        task: "Customer Development Sprint",
        description: "Conduct 15 interviews with target audience in a week",
        steps: [
          "Make a list of 30 potential customers",
          "Write a script with 5 open questions",
          "Conduct at least 15 calls of 20 minutes",
          "Document insights in Notion",
          "Find 3 main pains and prioritize"
        ]
      },
      analysis: {
        title: "Pitch deck analysis",
        score: "7.2 out of 10",
        feedback: "Strengths:\n• Clear problem (slide 2)\n• Good market size $2.3B\n• Early traction - 120 users\n\nWhat to improve:\n• Slide 5: add specific growth metrics (WoW)\n• Slide 8: competitors poorly described, add matrix\n• Slide 11: path to $1M ARR not shown\n• No 'Why now?' slide - critical for investors"
      }
    },
    testimonials: {
      title: "What founders say",
      subtitle: "Real reviews from Mentorio users",
      items: [
        {
          name: "Alex Petrov",
          role: "Founder, TechBot",
          text: "AI gave very accurate BMC advice. In 2 weeks we repackaged the product and got our first 10 customers. Better than 90% of human mentors.",
          avatar: "AP"
        },
        {
          name: "Maria Ivanova",
          role: "CEO, EduSpace",
          text: "My tracker looks like YC's, but just for me. Every week I get personal assignments and see progress. Raised pre-seed in 3 months!",
          avatar: "MI"
        },
        {
          name: "Dmitry Kim",
          role: "Co-founder, DataFlow",
          text: "Uploaded pitch — got 15 pages of analysis with examples. AI showed why investors were rejecting. Redid it — got 3 offers. It's magic!",
          avatar: "DK"
        }
      ]
    },
    pricing: {
      title: "Pricing",
      subtitle: "Choose the right plan for your startup",
      popular: "Popular choice",
      cta: "Choose plan",
      ctaPreorder: "Pre-order $19",
      ctaWaitlist: "Join waitlist",
      yearly: "Yearly subscription",
      monthly: "Monthly subscription",
      save: "Save",
      plans: [
        {
          name: "Free",
          price: "$0",
          yearlyPrice: "$0",
          desc: "Try the features",
          features: ["3 tasks per month", "1 AI feedback", "Basic chat", "7-day history"],
          available: false
        },
        {
          name: "Solo",
          price: "$19",
          yearlyPrice: "$190",
          savings: "$38",
          desc: "For solo founder",
          features: ["Unlimited tasks", "20 AI feedbacks/month", "Document analysis", "GPT-5 model", "Full history", "Data export"],
          available: true,
          badge: "Pre-order available"
        },
        {
          name: "Pro Team",
          price: "$49",
          yearlyPrice: "$490",
          savings: "$98",
          desc: "For teams up to 3",
          features: ["Everything from Solo", "Team workspace", "Shared progress tracker", "Priority support", "API access"],
          available: false
        },
        {
          name: "Accelerator",
          price: "$199",
          yearlyPrice: "$1990",
          savings: "$398",
          desc: "For accelerators",
          features: ["Up to 10 startups", "White-label branding", "Analytics and reports", "Dedicated success manager", "Custom integrations"],
          available: false
        }
      ]
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          question: "Is this just a wrapper over ChatGPT?",
          answer: "No. Mentorio is a specialized system with a model trained on accelerator data, task system, progress tracker and document analysis. GPT is just the engine, not the product."
        },
        {
          question: "How is it different from a regular accelerator?",
          answer: "24/7 availability, personalization for your case, 100x lower price, no need to give up equity. You still get proven Y Combinator and 500 Startups methodologies."
        },
        {
          question: "Can teams use it?",
          answer: "Yes! Pro Team plan allows three people to work on one startup with shared tracker and tasks. Everyone sees team progress."
        },
        {
          question: "What's included in the free version?",
          answer: "3 tasks per month, 1 detailed AI feedback, access to basic chat and 7-day history. Enough to understand the product value."
        },
        {
          question: "Is data protected?",
          answer: "Yes. We use AES-256 encryption, EU servers, GDPR compliance. Your ideas and documents are never used for model training."
        },
        {
          question: "Can I cancel subscription?",
          answer: "Anytime without questions. Upon cancellation, access remains until the end of the paid period."
        }
      ]
    },
    howItWorks: {
      title: "How to start?",
      subtitle: "Three simple steps to your AI mentor",
      steps: [
        { title: "Tell about your startup", desc: "AI will understand your context, stage and goals" },
        { title: "Get development plan", desc: "Personal tasks and checklists for the week" },
        { title: "Execute and get feedback", desc: "AI checks progress and adjusts the path" }
      ]
    },
    waitlist: {
      title: "Get early access",
      subtitle: "Become one of the first users and get 50% off for the first 3 months",
      name: "Name",
      email: "Email",
      startup: "Startup",
      namePlaceholder: "Your name",
      emailPlaceholder: "email@example.com",
      startupPlaceholder: "Name",
      submit: "Get access"
    },
    whyItWorks: {
      title: "Why it works?",
      reasons: [
        "98% of founders don't have access to quality mentorship",
        "AI is available 24/7",
        "Methodology proven on 1000+ successful startups",
        "Personalization for your case"
      ]
    },
    footer: {
      tagline: "AI mentor for ambitious founders",
      about: "About",
      blog: "Blog",
      contacts: "Contacts",
      privacy: "Privacy Policy",
      rights: "© 2024 Mentorio. All rights reserved.",
      email: "Contact: sarvarbeksultonbekov@gmail.com"
    },
    modal: {
      waitlistSuccess: "Thank you! We'll be in touch!",
      demoTitle: "Mentorio Demo",
      demoDescription: "See how the AI mentor for startups works",
      exampleDialogue: "Example dialogue:",
      userMessage: "How to validate a startup idea?",
      aiResponse: "Start with Customer Development: conduct 20-30 interviews with potential customers...",
      metricsAnalysis: "Metrics Analysis",
      generation: "Generation",
      pitchDeck: "Pitch deck, BMC",
      preorderTitle: "Mentorio Solo Pre-order"
    },
    preorder: {
      title: "Mentorio Solo Pre-order",
      subtitle: "Fill out the form to complete your pre-order",
      email: "Email",
      emailPlaceholder: "your@email.com",
      name: "Full Name",
      namePlaceholder: "Your full name",
      startup: "Startup Name",
      startupPlaceholder: "Your startup name",
      phone: "Phone Number",
      phonePlaceholder: "+1 234 567 8900",
      telegram: "Telegram",
      telegramPlaceholder: "@username",
      whatsapp: "WhatsApp",
      whatsappPlaceholder: "+1 234 567 8900",
      termsAccept: "I accept the",
      termsText: "pre-order terms",
      and: "and",
      privacyText: "privacy policy",
      continuePayment: "Continue to Payment",
      processing: "Processing...",
      required: "Required field",
      invalidEmail: "Invalid email format"
    },
    success: {
      title: "Thank you for your pre-order!",
      subtitle: "Your subscription has been successfully created",
      whatsNext: "What's next?",
      steps: [
        "We've sent a confirmation to your email",
        "You'll get access to Mentorio within 24 hours",
        "Our team will contact you for onboarding"
      ],
      orderNumber: "Order number:",
      backToHome: "Back to homepage",
      questions: "Have questions? Contact us:",
      loading: "Loading..."
    },
    chat: {
      title: "AI Mentor",
      subtitle: "Get personalized advice for your startup",
      placeholder: "Describe your situation or ask a question... (Shift+Enter for new line)",
      send: "Send",
      sending: "Sending...",

      limitWarning: "Limited version",
      rateLimitError: "Rate limit exceeded. Try again in an hour.",
      rateLimitReached: "You have reached your daily limit of 5 free messages. Please register to continue.",
      errorGeneral: "An error occurred. Please try again.",
      // exampleQuestions: [
      //   "How to create an effective resume?",
      //   "What skills to develop for career growth?",
      //   "How to prepare for job interviews?"
      // ]
    },
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Last updated: 10 December 2024",
      footerQuestion: "Questions about data processing?",
      footerContact: "Contact us:",
      legalDocument: "Legal Document",
      sections: {
        general: {
          title: "1. General Provisions",
          content: "YODDA LLC (the \"Company\", \"we\") is committed to protecting the privacy of personal data of Mentorio service users (the \"Service\"). This Privacy Policy describes how we collect, use, and protect your personal information."
        },
        company: {
          title: "2. Company Information",
          dataController: "Data Controller",
          dataControllerValue: "YODDA LLC",
          dpo: "Data Protection Officer", 
          dpoValue: "SULTONBEKOV SARVARBEK ALIJON O'G'LI",
          phone: "Phone",
          phoneValue: "+998 94 044 45 81",
          email: "Email",
          emailValue: "sarvarsarvar944@gmail.com",
          address: "Address",
          addressValue: "Republic of Uzbekistan, Tashkent city, Shaykhantakhur district"
        },
        dataCollection: {
          title: "3. Information We Collect",
          userProvided: {
            title: "3.1 Information you provide:",
            items: [
              "First and last name",
              "Email address",
              "Startup or company information", 
              "Language preferences"
            ]
          },
          autoCollected: {
            title: "3.2 Information collected automatically:",
            items: [
              "IP address",
              "Device type and browser",
              "Visit time and session duration",
              "Pages you visit",
              "Cookies and similar technologies"
            ]
          }
        },
        dataUsage: {
          title: "4. How We Use Your Information",
          items: [
            "Processing pre-orders and payments",
            "Providing access to the Mentorio service",
            "Sending order status notifications",
            "User technical support",
            "Service quality improvement",
            "Legal compliance"
          ]
        },
        dataSharing: {
          title: "5. Data Sharing with Third Parties",
          content: "We do not sell or share your personal data with third parties, except when necessary for:",
          items: [
            "Payment processing (via Polar and Stripe)",
            "Legal compliance",
            "Protecting our rights and security"
          ]
        },
        dataSecurity: {
          title: "6. Data Security",
          items: [
            "Data encryption during transmission and storage",
            "Limited access to personal data",
            "Regular security system updates",
            "Monitoring unauthorized access"
          ]
        },
        dataRetention: {
          title: "7. Data Retention",
          content: "We retain your personal data only for the time necessary to achieve processing purposes or as required by law."
        },
        userRights: {
          title: "8. Your Rights",
          items: [
            "Access to your personal data",
            "Correction of inaccurate data",
            "Data deletion",
            "Processing restriction",
            "Data portability",
            "Objection to processing"
          ]
        },
        cookies: {
          title: "9. Use of Cookies",
          content: "We use cookies to improve website functionality and analyze usage. You can manage cookie settings in your browser."
        },
        childrenPrivacy: {
          title: "10. Children's Privacy",
          content: "Our service is not intended for persons under 16 years of age. We do not knowingly collect personal data from children."
        },
        internationalTransfers: {
          title: "11. International Data Transfers",
          content: "Your data may be processed in countries outside Uzbekistan. We ensure adequate protection during such transfers."
        },
        gdprRights: {
          title: "12. GDPR Rights",
          content: "If you are in the EU, you have additional rights under GDPR, including the right to file a complaint with a supervisory authority."
        },
        policyChanges: {
          title: "13. Policy Changes",
          content: "We may update this Privacy Policy. We will notify you of material changes via email or website notifications at least 30 days before the changes take effect."
        },
        contactInfo: {
          title: "14. Contact Information",
          content: "For questions about personal data processing, contact us:",
          email: "Email",
          emailValue: "sarvarsarvar944@gmail.com",
          address: "Postal Address",
          addressValue: "Republic of Uzbekistan, Tashkent city, Shaykhantakhur district"
        }
      }
    },
    terms: {
      title: "Pre-order Terms of Service",
      lastUpdated: "Last updated: 10 August 2025",
      footerQuestion: "Questions about these terms?",
      footerContact: "Contact us:",
      legalDocument: "Legal Document",
      sections: {
        general: {
          title: "1. General Provisions",
          content: "These Pre-order Terms of Service (the \"Terms\") govern the relationship between YODDA LLC (the \"Company\") and the user (the \"Buyer\") when placing a pre-order for Mentorio Solo."
        },
        company: {
          title: "2. Company Information",
          legalName: "Legal name",
          legalNameValue: "YODDA Limited Liability Company",
          founder: "Founder",
          founderValue: "SULTONBEKOV SARVARBEK ALIJON O'G'LI",
          phone: "Phone",
          phoneValue: "+998 94 044 45 81",
          email: "Email",
          emailValue: "sarvarsarvar944@gmail.com",
          address: "Address",
          addressValue: "Republic of Uzbekistan, Tashkent city"
        },
        subject: {
          title: "3. Subject Matter",
          content: "The pre-order entitles the Buyer, upon product launch, to access 'Mentorio Solo' under the Solo plan for 1 (one) month. The pre-order amount of USD 19 is applied as credit toward the first month's payment. Continued use of the product requires an active subscription to a chosen plan."
        },
        price: {
          title: "4. Price and Payment",
          priceLabel: "Pre-order Price",
          priceValue: "$19 USD",
          priceText: "Nineteen US dollars",
          content: [
            "4.1. Pre-order price: USD 19 (nineteen US dollars).",
            "4.2. Payment is due in full at checkout via Polar as the payment processor. The Company does not store card details.",
            "4.3. Prices are in USD; currency conversion and/or processor fees may apply. Taxes, if applicable, may be added according to the Buyer's jurisdiction."
          ]
        }
      }
    }
  }
} as const;

export type Language = keyof typeof translations;
export type Translations = typeof translations[Language]; 