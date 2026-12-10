// Vue questions (ru), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает компонент Vue?",
    "options": [
      "Глобальный CSS-класс с реактивными переменными",
      "Переиспользуемый автономный блок со своим состоянием, логикой и шаблоном",
      "Инструмент сборки, компилирующий JavaScript в HTML",
      "Браузерный API для хранения DOM-узлов"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты — это переиспользуемые блоки интерфейса, которые могут владеть состоянием, логикой и разметкой. Vue собирает приложения из вложенных экземпляров компонентов.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Какой синтаксис шаблона выводит реактивное сообщение?",
    "options": [
      "{{ message }}",
      "[[ message ]]",
      "{ message }",
      "v-text:message"
    ],
    "correctIndex": 0,
    "explanation": "Двойные фигурные скобки вставляют значение выражения шаблона в виде текста. Значение обновляется автоматически при изменении его реактивного источника.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Что делает v-bind:href=\"url\"?",
    "options": [
      "Привязывает обработчик щелчка к элементу",
      "Условно удаляет элемент",
      "Динамически привязывает атрибут href к url",
      "Создаёт двустороннюю привязку для url"
    ],
    "correctIndex": 2,
    "explanation": "v-bind обновляет HTML-атрибут на основе выражения Vue. Его сокращённая форма — двоеточие, поэтому :href=\"url\" эквивалентно.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "На каком механизме в основном построена реактивность Vue 3?",
    "options": [
      "Изменяемые Proxy-объекты с отслеживанием зависимостей",
      "Опрос каждые 16 миллисекунд",
      "CSS custom properties",
      "Только строковые шаблоны во время выполнения"
    ],
    "correctIndex": 0,
    "explanation": "Vue 3 использует реактивность на основе Proxy для перехвата чтений и записей. Зависимости отслеживаются во время реактивных эффектов и вызывают обновления при изменении.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "В <script setup> какое утверждение о ref верно?",
    "options": [
      "Он может оборачивать только DOM-элементы",
      "В шаблонах его всегда нужно читать через .value",
      "В скрипте он читается через .value, а в шаблонах разворачивается автоматически",
      "Он делает обычный объект глубоко неизменяемым"
    ],
    "correctIndex": 2,
    "explanation": "Ref хранит своё значение в .value для доступа из скрипта. Vue разворачивает ref в шаблонах, поэтому можно выводить имя ref напрямую.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Какое значение может оборачивать reactive() напрямую?",
    "options": [
      "Объект или массив",
      "Только строку",
      "Только DOM-узел",
      "Любой импортированный компонент"
    ],
    "correctIndex": 0,
    "explanation": "reactive() превращает объекты и массивы в реактивные прокси. Он не оборачивает примитивные значения, для которых нужен ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Когда вычисляемое свойство (computed) пересчитывается?",
    "options": [
      "При каждом рендере компонента независимо от зависимостей",
      "Когда его реактивные зависимости изменяются и его значение читается",
      "Только при перезагрузке страницы",
      "Когда изменяется любой ref в приложении"
    ],
    "correctIndex": 1,
    "explanation": "Вычисляемые свойства кэшируют свой результат. Они пересчитываются после изменения отслеживаемой зависимости и повторного обращения к вычисляемому значению.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Что делает watch(source, cb, { immediate: true })?",
    "options": [
      "Выполняет колбэк только один раз при запуске приложения",
      "Выполняет колбэк после каждого рендера",
      "Игнорирует вложенные изменения объекта",
      "Выполняет колбэк немедленно и повторно при изменениях источника"
    ],
    "correctIndex": 3,
    "explanation": "Наблюдатели (watch) по умолчанию ленивые. Опция immediate вызывает колбэк один раз с текущим значением перед началом наблюдения за изменениями.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Какой хук жизненного цикла выполняется после первоначального рендера DOM?",
    "options": [
      "onBeforeCreate",
      "onUnmounted",
      "onMounted",
      "onBeforeUpdate"
    ],
    "correctIndex": 2,
    "explanation": "onMounted выполняется после монтирования компонента, когда его DOM-узлы доступны. Это обычное место для настройки DOM и подписок.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Как свойства (props) передаются от родителя дочернему компоненту?",
    "options": [
      "В виде атрибутов на дочернем компоненте",
      "Вызовом методов дочернего компонента из шаблона родителя",
      "Только через глобальные переменные",
      "Путём испускания (emit) событий дочерним компонентом"
    ],
    "correctIndex": 0,
    "explanation": "Свойства передаются от родителя к дочернему как объявленные атрибуты. Vue обеспечивает однонаправленный поток данных, поэтому дочерний компонент не должен напрямую изменять свойство.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Какая ключевая выгода от объявления emits?",
    "options": [
      "Оно автоматически изменяет свойства (props)",
      "Оно документирует события и позволяет выполнять проверку и выводить предупреждения для разработчиков",
      "Оно запрещает компоненту рендериться",
      "Оно превращает события в CSS-классы"
    ],
    "correctIndex": 1,
    "explanation": "Объявленные события документируют интерфейс компонента. Vue может предупреждать о необъявленных слушателях и проверять полезные нагрузки испускаемых событий в режиме разработки.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Что происходит с резервным (fallback) содержимым слота, когда родитель предоставляет содержимое слота?",
    "options": [
      "Оно добавляется после предоставленного содержимого",
      "Оно заменяет содержимое родителя",
      "Оно рендерится только на сервере",
      "Оно не рендерится"
    ],
    "correctIndex": 3,
    "explanation": "Резервное содержимое слота используется только когда родитель не предоставляет соответствующего содержимого слота. Предоставленное содержимое слота имеет приоритет.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Какое утверждение о provide и inject верно?",
    "options": [
      "Оно делает значение глобально доступным каждому приложению Vue",
      "Оно может передавать только строки",
      "Предок предоставляет значение, которое потомок может внедрить через inject",
      "Оно заменяет props для потока данных от родителя к дочернему"
    ],
    "correctIndex": 2,
    "explanation": "provide и inject позволяют компоненту-предку передать значение потомкам, не прокидывая его через каждый промежуточный компонент. Это не глобальное хранилище.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Что такое composable в Vue?",
    "options": [
      "Функция, использующая Composition API для инкапсуляции переиспользуемой логики с состоянием",
      "CSS-утилита, генерируемая Vue CLI",
      "Особый вид слота",
      "Глобальная шина событий, встроенная в Vue"
    ],
    "correctIndex": 0,
    "explanation": "Composable — это переиспользуемые функции, которые вызывают функции Composition API, такие как ref, computed и хуки жизненного цикла. Распространено соглашение об именовании useX.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Во что по умолчанию компилируется v-model=\"name\" на компоненте?",
    "options": [
      ":value=\"name\" и @change=\"name = $event\"",
      ":modelValue=\"name\" и @update:modelValue=\"name = $event\"",
      ":name=\"name\" и @input=\"name = $event\"",
      "v-bind=\"name\" и v-on=\"name\""
    ],
    "correctIndex": 1,
    "explanation": "v-model на компоненте передаёт свойство modelValue и слушает события update:modelValue. Аргумент модели может изменить имена свойства и события.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props",
      "emits"
    ]
  },
  {
    "id": 16,
    "type": "theoretical",
    "question": "Какая директива условно удаляет элементы из DOM?",
    "options": [
      "v-show",
      "v-cloak",
      "v-pre",
      "v-if"
    ],
    "correctIndex": 3,
    "explanation": "v-if создаёт или уничтожает узлы на основе своего выражения. v-show оставляет узел в DOM и переключает его CSS-свойство display.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Почему в v-for рекомендуется стабильный ключ (key)?",
    "options": [
      "Он заставляет элементы списка рендериться как обычный текст",
      "Он помогает Vue идентифицировать узлы и правильно переиспользовать или переупорядочивать их",
      "Он отключает реактивность для элементов списка",
      "Он требуется только для статических списков"
    ],
    "correctIndex": 1,
    "explanation": "Уникальный стабильный ключ даёт Vue подсказку об идентичности узла. Это улучшает согласование при переупорядочивании, вставке или удалении элементов списка.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Какой модификатор события останавливает распространение щелчка?",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".capture"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор .stop вызывает stopPropagation на событии. .prevent вместо этого вызывает preventDefault.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Какая объектная привязка класса добавляет класс active только когда isActive истинно?",
    "options": [
      ":class=\"[active, isActive]\"",
      ":class=\"{ active: isActive }\"",
      "class=\"{ active: isActive }\"",
      ":class=\"active ? isActive : null\""
    ],
    "correctIndex": 1,
    "explanation": "Объектный синтаксис сопоставляет имена классов истинным выражениям. Vue включает только ключи, чьи значения истинны.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Что Vue по умолчанию привязывает при v-model на флажке (checkbox)?",
    "options": [
      "Свойство innerHTML и событие click",
      "Свойство checked и событие change",
      "Атрибут value и событие blur",
      "Свойство disabled и событие input"
    ],
    "correctIndex": 1,
    "explanation": "Для флажков v-model использует DOM-свойство checked и слушатель change. Атрибуты value управляют значением, используемым когда модель является массивом.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Что меняет Teleport?",
    "options": [
      "Он перемещает логического родителя компонента к другому компоненту",
      "Он перемещает отрендеренный DOM к цели, сохраняя иерархию компонентов",
      "Он превращает компонент в слот",
      "Он отключает обработку событий в перемещённом содержимом"
    ],
    "correctIndex": 1,
    "explanation": "Teleport меняет место вставки разметки в DOM. Свойства, внедрения (inject) и отношения компонентов по-прежнему следуют исходному дереву компонентов.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Что отслеживает Suspense?",
    "options": [
      "Только CSS-переходы",
      "Асинхронные зависимости в слоте по умолчанию, показывая при этом резервное содержимое",
      "Только синхронные вычисляемые свойства",
      "Навигационные защиты роутера"
    ],
    "correctIndex": 1,
    "explanation": "Suspense может показывать резервное содержимое, пока разрешаются асинхронные компоненты или асинхронные операции setup в его слоте по умолчанию. Он координирует асинхронный рендер.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Что делает KeepAlive?",
    "options": [
      "Запрещает все обновления свойств",
      "Заменяет v-if на v-show",
      "Кэширует экземпляры динамических компонентов вместо их уничтожения",
      "Сохраняет DOM-узлы только до следующего тика"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive кэширует неактивные экземпляры компонентов и сохраняет их состояние. Он работает с динамическими компонентами и поддерживает сопоставление include и exclude.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Какие CSS-классы применяются первыми для входящего элемента Transition без имени?",
    "options": [
      "v-enter и v-leave",
      "Только enter-from и enter-to",
      "v-enter-from и v-enter-active",
      "v-show-active и v-show-from"
    ],
    "correctIndex": 2,
    "explanation": "В начале перехода появления Vue применяет v-enter-from и v-enter-active. В следующем кадре он удаляет v-enter-from и добавляет v-enter-to.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Какой хук пользовательской директивы вызывается, когда элемент отвязывается и удаляется?",
    "options": [
      "created",
      "beforeUnmount",
      "unmounted",
      "detached"
    ],
    "correctIndex": 2,
    "explanation": "Хук директивы unmounted выполняется, когда привязанный элемент удаляется. Это подходящее место для очистки слушателей или ресурсов, добавленных в mounted.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Какой распространённый недостаток у миксинов (mixins)?",
    "options": [
      "Они не могут содержать data",
      "Они создают неявные слияния и возможные конфликты имён",
      "Они работают только с TypeScript",
      "Они отключают хуки жизненного цикла"
    ],
    "correctIndex": 1,
    "explanation": "Опции миксина сливаются в компонент-потребитель, поэтому имена свойств могут конфликтовать, а поведение менее явно. Обычно предпочтительнее composable.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "В Options API почему data в компоненте должна быть функцией?",
    "options": [
      "Функции быстрее сериализуются",
      "Каждому экземпляру нужен независимый объект состояния",
      "Vue не может читать объектные литералы в шаблонах",
      "Это требуется только для корневых компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Вызов data для каждого экземпляра предотвращает совместное использование всеми экземплярами компонентов одного объекта состояния. Корневой экземпляр приложения может использовать объект, поскольку он один.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Какое утверждение о setup() верно?",
    "options": [
      "Она выполняется после mounted и имеет полный доступ к DOM",
      "Она является псевдонимом хука created",
      "Она возвращает только функцию рендера",
      "Она выполняется до создания экземпляра компонента, и внутри неё недоступен this"
    ],
    "correctIndex": 3,
    "explanation": "setup — точка входа Composition API и выполняется рано при создании компонента. Контекст this внутри неё недоступен.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "В <script setup> что происходит с привязками верхнего уровня?",
    "options": [
      "Все они регистрируются как глобальные компоненты",
      "Они становятся доступными шаблону компонента",
      "Они отбрасываются, если не экспортированы",
      "Они автоматически становятся свойствами (props)"
    ],
    "correctIndex": 1,
    "explanation": "Переменные верхнего уровня, импорты и функции, объявленные в <script setup>, можно использовать напрямую в шаблоне. Они остаются ограниченными модулем компонента.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Что предоставляет toRefs(reactiveObject)?",
    "options": [
      "Неглубокую копию без реактивности",
      "Ref-объекты, остающиеся связанными с исходными реактивными свойствами",
      "Клон объекта только для чтения",
      "Функцию, отменяющую наблюдателей"
    ],
    "correctIndex": 1,
    "explanation": "toRefs превращает каждое свойство реактивного объекта в ref. Чтение или запись этих ref остаются синхронизированы с исходным объектом.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Что происходит при попытке изменить readonly-прокси?",
    "options": [
      "Изменение применяется молча",
      "Изменение отклоняется с предупреждением в режиме разработки, а исходный объект остаётся без изменений",
      "Vue превращает прокси обратно в обычный объект",
      "Изменение испускает событие компонента"
    ],
    "correctIndex": 1,
    "explanation": "readonly возвращает прокси, блокирующий изменение свойств. Исходный объект всё ещё можно изменить через его собственную ссылку.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Как watchEffect обнаруживает зависимости?",
    "options": [
      "Из свойств, объявленных в defineProps",
      "Только из значений, переданных в качестве аргументов",
      "Из реактивных свойств, прочитанных во время его синхронного выполнения",
      "Из CSS-селекторов в шаблоне"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect немедленно выполняет функцию и отслеживает реактивные значения, которые она читает. Когда любая отслеживаемая зависимость изменяется, эффект выполняется снова.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "Для чего в первую очередь используется nextTick?",
    "options": [
      "Для задержки создания компонента до загрузки страницы",
      "Для ожидания завершения отложенных обновлений DOM со стороны Vue после изменения состояния",
      "Для создания медленного реактивного эффекта",
      "Для превращения свойств (props) в локальное состояние"
    ],
    "correctIndex": 1,
    "explanation": "Vue асинхронно группирует обновления DOM. nextTick разрешается после сброса поставленного в очередь обновления, поэтому код может безопасно читать обновлённый DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Что по умолчанию рендерит RouterLink?",
    "options": [
      "Элемент якоря (anchor)",
      "Элемент кнопки",
      "Div с обработчиком щелчка",
      "Элемент формы"
    ],
    "correctIndex": 0,
    "explanation": "RouterLink по умолчанию рендерит тег якоря и вычисляет его href на основе целевого маршрута. Свойство custom позволяет рендерить другой элемент.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "В Pinia какая опция хранилища определяет производное состояние?",
    "options": [
      "actions",
      "getters",
      "plugins",
      "subscriptions"
    ],
    "correctIndex": 1,
    "explanation": "Геттеры Pinia — это вычисляемые значения, производные от состояния хранилища. Действия (actions) содержат методы, которые могут менять состояние и выполнять асинхронную работу.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Какая функция Vue Devtools проверяет свойства и локальное состояние компонентов?",
    "options": [
      "Просмотрщик карт исходников CSS",
      "Панель ограничения сети",
      "Инспектор компонентов (Components)",
      "Анализатор размера бандла"
    ],
    "correctIndex": 2,
    "explanation": "Инспектор компонентов показывает дерево компонентов и позволяет проверять свойства, данные, состояние setup и испущенные события.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "При тестировании компонентов зачем монтировать с заглушками (stubs)?",
    "options": [
      "Чтобы дочерние компоненты выполняли настоящие сетевые запросы",
      "Чтобы изолировать компонент, заменив дочерние компоненты",
      "Чтобы отключить все утверждения",
      "Чтобы превратить слоты в свойства"
    ],
    "correctIndex": 1,
    "explanation": "Заглушки заменяют дочерние компоненты, чтобы тест мог сосредоточиться на одном компоненте и избежать постороннего поведения. Они настраиваются через глобальные заглушки или опции монтирования.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Что такое гидратация (hydration) в SSR?",
    "options": [
      "Сжатие HTML, отрендеренного на сервере",
      "Подключение клиентского поведения Vue к разметке, отрендеренной на сервере",
      "Удаление серверной разметки перед клиентским рендером",
      "Кэширование CSS на сервере"
    ],
    "correctIndex": 1,
    "explanation": "После попадания HTML, отрендеренного на сервере, в браузер Vue выполняет его гидратацию, сопоставляя дерево компонентов и подключая реактивность и обработчики событий.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Какая функция Nuxt сопоставляет файлы в каталоге pages маршрутам?",
    "options": [
      "Файловая маршрутизация",
      "Автоматическая генерация базы данных",
      "Только CSS-модули",
      "Ручная регистрация маршрутов в main.js"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt генерирует маршруты из структуры каталога pages. Вложенные папки и специальные имена файлов выражают вложенные и динамические маршруты.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Какая функция Vite обновляет модули в браузере без полной перезагрузки, когда это возможно?",
    "options": [
      "Hot Module Replacement",
      "Хеширование статических файлов",
      "Только серверный рендер",
      "Tree shaking"
    ],
    "correctIndex": 0,
    "explanation": "Dev-сервер Vite предоставляет HMR, применяя обновления модулей на месте, когда границы позволяют это. Полные перезагрузки происходят, когда обновление нельзя применить горячо.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Какой API отказывается от глубокой реактивности для больших неизменяемых списков?",
    "options": [
      "reactive()",
      "shallowRef()",
      "toRefs()",
      "computed()"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef отслеживает только изменения .value и не преобразует глубоко вложенный объект. Это может избежать дорогостоящей работы глубокой реактивности.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Если ref помещён в реактивный объект, что происходит при чтении свойства?",
    "options": [
      "Он автоматически разворачивается",
      "Выбрасывается ошибка",
      "Он превращается в строку",
      "Он преобразуется в компонент"
    ],
    "correctIndex": 0,
    "explanation": "Реактивные объекты разворачивают свойства-ref при доступе, поэтому state.count возвращает подлежащее значение. Присваивание обратно через свойство обновляет ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Свойство, объявленное как Boolean, передано как пустая строка. Какое значение получит дочерний компонент?",
    "options": [
      "false",
      "true",
      "Пустую строку без приведения типов",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Приведение к Boolean рассматривает пустую строку как true. Это соответствует поведению атрибута, присутствующего без значения.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Какое имя события принято для обновления свойства modelValue?",
    "options": [
      "change:modelValue",
      "input:modelValue",
      "modelValueChanged",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "v-model на компоненте по умолчанию слушает update:modelValue. Испускание этого события с новым значением обновляет привязку родителя.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Что предоставляет слот с областью видимости (scoped slot)?",
    "options": [
      "Стили, ограниченные одним компонентом",
      "Данные дочернего компонента, доступные шаблону слота родителя",
      "Слот, который можно использовать только один раз",
      "Событие, испущенное родителем"
    ],
    "correctIndex": 1,
    "explanation": "Слоты с областью видимости передают данные от дочернего компонента содержимому слота родителя. Родитель получает эти данные через свойства слота и решает, как их отрендерить.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Зачем использовать значения Symbol в качестве ключей provide и inject?",
    "options": [
      "Символы автоматически превращаются в строки",
      "Ключи-символы избегают конфликтов имён и делают ключи явными",
      "Символы делают внедрённые значения только для чтения",
      "Vue требует, чтобы все ключи внедрения были символами"
    ],
    "correctIndex": 1,
    "explanation": "Строковые ключи могут случайно конфликтовать между библиотеками. Экспорт ключа-символа создаёт стабильный явный контракт между предоставителем и внедряющим.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Где composable должен вызывать хуки жизненного цикла?",
    "options": [
      "Внутри колбэков setTimeout",
      "После размонтирования компонента",
      "Во время синхронного setup или другой активной области эффектов",
      "Только внутри геттеров computed"
    ],
    "correctIndex": 2,
    "explanation": "Хукам жизненного цикла нужен активный экземпляр компонента. Синхронный вызов их из setup или из composable, вызванного во время setup, сохраняет этот контекст.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Какой хук подходит для удаления слушателей событий, добавленных в onMounted?",
    "options": [
      "onBeforeMount",
      "onUnmounted",
      "onActivated",
      "onRenderTracked"
    ],
    "correctIndex": 1,
    "explanation": "onUnmounted выполняется после удаления компонента, что делает его правильным местом для очистки слушателей, таймеров и подписок.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Что делает v-model на нативном поле ввода (input)?",
    "options": [
      "Привязывает value и слушает событие input",
      "Привязывает checked и слушает событие submit",
      "Создаёт вычисляемое свойство из элемента ввода",
      "Работает только на элементах textarea"
    ],
    "correctIndex": 0,
    "explanation": "Для текстовых полей ввода v-model использует DOM-свойство value и обновляет модель по событиям input. Модификаторы могут изменить способ разбора значения.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Что требуется для рекурсивного компонента, использующего Options API?",
    "options": [
      "Опция name или зарегистрированное имя, чтобы шаблон мог ссылаться сам на себя",
      "Свойство v-model",
      "Обёртка Teleport",
      "Асинхронная функция setup"
    ],
    "correctIndex": 0,
    "explanation": "Рекурсивный компонент должен уметь разрешать собственное имя в своём шаблоне. В Options API это имя предоставляет опция name или глобальная регистрация.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>",
    "options": [
      "0",
      "1",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Скрипт увеличивает значение ref до 1. Шаблоны разворачивают ref, поэтому интерполяция рендерит 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "1",
      "2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "Реактивный объект начинается с n, равным 1. Добавление 2 делает свойство равным 3, что и рендерит шаблон.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>",
    "options": [
      "2",
      "4",
      "undefined",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Изменение n инвалидирует вычисляемое свойство. Рендер double читает его снова и получает 6.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Что будет выведено в лог?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>",
    "options": [
      "1",
      "0",
      "undefined",
      "Ничего не будет выведено"
    ],
    "correctIndex": 0,
    "explanation": "Наблюдатель по умолчанию ленивый, поэтому начальный 0 не выводится. Присваивание 1 вызывает колбэк с новым значением.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Что будет выведено в лог во время первоначального рендера?\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>",
    "options": [
      "Только updated",
      "И mounted, и updated",
      "Только mounted",
      "Ничего не будет выведено"
    ],
    "correctIndex": 2,
    "explanation": "Первоначальный рендер вызывает onMounted. onUpdated выполняется только после последующего реактивного обновления, поэтому во время первоначального рендера он ничего не выводит.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Учитывая Child, используемый как <Child title=\"Hello\" />, что будет отрендерено?\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
    "options": [
      "undefined",
      "Hello",
      "[object Object]",
      "title"
    ],
    "correctIndex": 1,
    "explanation": "Родитель передаёт свойство title как Hello. Шаблон читает props.title и рендерит эту строку.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Что получит слушатель родителя?\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />",
    "options": [
      "Никакой полезной нагрузки",
      "Только объект события",
      "Экземпляр компонента Vue",
      "Число 2"
    ],
    "correctIndex": 3,
    "explanation": "defineEmits возвращает функцию emit. Передача 2 вторым аргументом отправляет 2 в качестве полезной нагрузки события inc.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Родитель рендерит <Child>Hello</Child>. Что рендерит этот Child?\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
    "options": [
      "Hello",
      "Default",
      "HelloDefault",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Содержимое слота родителя заменяет резервное содержимое. Поскольку родитель предоставляет Hello, слот рендерит Hello.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Что возвращает inject(\"theme\", \"light\") у потомка?\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>",
    "options": [
      "light",
      "undefined",
      "dark",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "Предок предоставляет значение dark для ключа theme. Потомок, внедряющий тот же ключ, получает dark, поэтому значение по умолчанию не используется.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "После вызова inc() чему равно n.value?\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Composable возвращает ref и функцию, увеличивающую его. Один вызов inc меняет n.value с 0 на 1.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Какой элемент остаётся в DOM?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>",
    "options": [
      "И A, и B",
      "Ни один элемент",
      "B с display none",
      "A с display none"
    ],
    "correctIndex": 2,
    "explanation": "v-if удаляет A из DOM, поскольку show равно false. v-show оставляет B в DOM и устанавливает его стиль display в none.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>",
    "options": [
      "a:0b:1",
      "1:a2:b",
      "undefined",
      "0:a1:b"
    ],
    "correctIndex": 3,
    "explanation": "v-for предоставляет элемент и его индекс с нуля. Шаблон рендерит каждую пару без добавочных пробелов, давая 0:a1:b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Что будет отрендерено после одного щелчка?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>",
    "options": [
      "1",
      "0",
      "NaN",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик щелчка увеличивает ref через разворачивание в шаблоне. После одного щелчка интерполированное значение равно 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "ref"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Какой атрибут class будет отрендерен?\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>",
    "options": [
      "class=\"hidden\"",
      "class=\"active\"",
      "class=\"active hidden\"",
      "Никакого атрибута class"
    ],
    "correctIndex": 1,
    "explanation": "Объектный синтаксис class включает ключи, чьи значения истинны. active равно true, а hidden равно false, поэтому появляется только active.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "После того как пользователь введёт yo в поле ввода, что отрендерит абзац?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "hi",
      "undefined",
      "yo",
      "input"
    ],
    "correctIndex": 2,
    "explanation": "v-model записывает каждое введённое значение в ref text. Абзац читает тот же ref и рендерит yo.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Куда вставляется DOM-узел абзаца?\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>",
    "options": [
      "Только внутрь исходного расположения компонента",
      "В document head",
      "Нигде до щелчка",
      "Как дочерний элемент body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport перемещает отрендеренную разметку к цели CSS-селектора. Цель body получает абзац в качестве своего дочернего элемента.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Когда представление меняется на другой компонент, что происходит со старым компонентом?\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
    "options": [
      "Он деактивируется и кэшируется",
      "Он окончательно уничтожается",
      "Он становится слотом",
      "Его свойства сбрасываются в null"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive кэширует уходящий экземпляр компонента вместо его уничтожения. Экземпляр деактивируется и позже может быть активирован снова.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Когда show меняется с false на true, какие классы добавляются в начале?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>",
    "options": [
      "leave-from и leave-active",
      "Классы не добавляются",
      "v-enter-from и v-enter-active",
      "active и entered"
    ],
    "correctIndex": 2,
    "explanation": "В начале перехода появления Vue применяет v-enter-from и v-enter-active. Класс from удаляется в следующем кадре.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "directives"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Что отрендерит абзац?\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>",
    "options": [
      "wait",
      "ready",
      "mounted",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Локальная директива с именем vReady доступна в шаблоне как v-ready. Её хук mounted устанавливает текст элемента в ready.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "templates"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Что будет выведено в лог?\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>",
    "options": [
      "a",
      "undefined",
      "Пустая строка",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "Vue группирует обновления DOM, поэтому nextTick ждёт, пока текст абзаца будет обновлён. После этого выводимый текст равен b.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Чему равно state.n после n++?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Деструктуризация реактивного объекта копирует текущее примитивное значение в обычную переменную. Увеличение n не изменяет state.n.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Чему равно state.n после увеличения?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>",
    "options": [
      "0",
      "undefined",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "toRefs сохраняет связь деструктурированного значения с исходным свойством. Запись n.value обновляет state.n до 1.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Чему равно original.n после попытки изменения?\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Readonly-прокси блокирует изменение и предупреждает в режиме разработки. В исходном объекте по-прежнему n равно 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Что будет выведено в лог?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>",
    "options": [
      "Только 2",
      "Сначала 1, затем 2",
      "Сначала undefined, затем 2",
      "Ничего не будет выведено"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect выполняется немедленно и выводит 1. Он отслеживает n во время этого выполнения, поэтому последующее изменение также выводит 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Каков полный вывод в консоль?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>",
    "options": [
      "2 2 4",
      "2 4 4",
      "1 1 2",
      "2 2 2"
    ],
    "correctIndex": 0,
    "explanation": "Геттер computed кэшируется, пока n не изменяется, поэтому первый лог дважды читает 2. Изменение n инвалидирует кэш, и следующее чтение равно 4.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Каково итоговое отрендеренное значение?\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>",
    "options": [
      "0",
      "undefined",
      "Происходит ошибка",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Первоначальный рендер показывает 0, затем mounted увеличивает count. Реактивное обновление патчит DOM, показывая 1.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Родитель рендерит этот Child без свойства title. Что происходит в режиме разработки?\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>",
    "options": [
      "Vue заполняет title пустой строкой",
      "Предупреждение для разработки сообщает об отсутствующем обязательном свойстве",
      "Компонент нельзя импортировать",
      "Всегда выбрасывается ошибка TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "Проверка обязательных свойств предупреждает в режиме разработки, когда свойство отсутствует. Она не препятствует загрузке компонента.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Что происходит в режиме разработки?\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />",
    "options": [
      "Vue приводит 42 к строке",
      "Срабатывает предупреждение валидатора для разработки",
      "Событие переименовывается в savePayload",
      "Ничего не испускается"
    ],
    "correctIndex": 1,
    "explanation": "Валидатор возвращает false для числовой полезной нагрузки, поэтому Vue предупреждает в режиме разработки. Вызов emit всё равно происходит с полезной нагрузкой 42.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Какое значение будет внедрено?\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>",
    "options": [
      "fallback",
      "undefined",
      "null",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 0,
    "explanation": "inject возвращает второй аргумент в качестве значения по умолчанию, когда никакой предок не предоставляет ключ. Выводимое значение — fallback.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Что показывается, пока Async разрешается?\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>",
    "options": [
      "Ничего",
      "Сообщение об ошибке",
      "Loading",
      "Async немедленно"
    ],
    "correctIndex": 2,
    "explanation": "Suspense рендерит резервный слот, пока асинхронные зависимости в слоте по умолчанию находятся в ожидании. Сначала показывается абзац Loading.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Какое событие испускает этот дочерний компонент при изменении поля ввода?\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>",
    "options": [
      "input",
      "change",
      "modelValue",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик onInput испускает update:modelValue с новым значением поля ввода. Именно это событие слушает v-model компонента.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits",
      "props"
    ]
  },
  {
    "id": 82,
    "type": "practical",
    "question": "Для текущего маршрута /about что будет отрендерено?\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>",
    "options": [
      "about",
      "undefined",
      "/",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "useRoute возвращает текущий объект маршрута. Для пути URL /about значение route.path равно /about.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "composition-api"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Что возвращает геттер double, когда count равен 1?\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>",
    "options": [
      "2",
      "1",
      "undefined",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "Геттеры Pinia получают состояние хранилища. При count, равном 1, геттер double возвращает 2.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "В тесте Vue Test Utils что возвращает wrapper.text()?\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>",
    "options": [
      "<p>Hello</p>",
      "undefined",
      "Hello",
      "Пустая строка"
    ],
    "correctIndex": 2,
    "explanation": "wrapper.text() возвращает отрендеренное текстовое содержимое без оборачивающей разметки. Смонтированный абзац содержит Hello.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Какая строка присваивается html?\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>",
    "options": [
      "<p>{{ msg }}</p>",
      "<p>hi</p>",
      "hi",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "renderToString вычисляет шаблон с данными компонента и возвращает сериализованный HTML. Интерполированное сообщение становится hi.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Учитывая этот файл по пути pages/about.vue, какой маршрут Nuxt будет сгенерирован?\n<template><h1>About</h1></template>",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Файловая маршрутизация Nuxt сопоставляет pages/about.vue маршруту /about. Путь файла ниже pages определяет путь URL.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Во время выполнения dev-сервера Vite что будет выведено в лог?\n<script>\nconsole.log(import.meta.env.MODE)\n</script>",
    "options": [
      "development",
      "production",
      "undefined",
      "vite"
    ],
    "correctIndex": 0,
    "explanation": "Vite предоставляет import.meta.env.MODE в качестве текущего режима. Во время разработки это development, если не выбран другой режим.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Вызывает ли это изменение повторный рендер shallowRef?\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "Да, всегда",
      "Да, поскольку вложенные свойства реактивны",
      "Нет, его вызывает только замена state.value",
      "Только после nextTick"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef не преобразует глубоко своё значение. Изменение state.value.n не отслеживается, поэтому повторный рендер не запускается.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Какой count будет отрендерен?\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Options API сливает data компонента поверх data миксина при конфликте ключей. Рендерится значение компонента 2.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>",
    "options": [
      "Hello",
      "Vue",
      "undefined",
      "Hello Vue"
    ],
    "correctIndex": 3,
    "explanation": "Функции верхнего уровня в script setup доступны шаблону. Вызов greet с аргументом Vue возвращает Hello Vue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Что делает обработчик щелчка?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>",
    "options": [
      "Останавливает распространение и предотвращает действие по умолчанию",
      "Только предотвращает действие по умолчанию",
      "Только останавливает распространение",
      "Выполняет обработчик дважды"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор stop вызывает stopPropagation, а prevent вызывает preventDefault. Оба применяются до того, как обработчик увеличит n.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Какие атрибуты будут отрендерены на div?\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>",
    "options": [
      "Только id=\"box\"",
      "id=\"box\" и title=\"Tip\"",
      "Только title=\"Tip\"",
      "Никаких атрибутов"
    ],
    "correctIndex": 1,
    "explanation": "v-bind с объектом применяет каждый перечисляемый ключ как атрибут. Div получает и id box, и title Tip.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Какой абзац будет отрендерен?\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>",
    "options": [
      "A",
      "C",
      "B",
      "Все три"
    ],
    "correctIndex": 2,
    "explanation": "Первое условие ложно, а условие else-if истинно для 60. Vue рендерит только абзац B.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>",
    "options": [
      "123",
      "312",
      "132",
      "321"
    ],
    "correctIndex": 0,
    "explanation": "Оператор spread копирует массив перед сортировкой, а компаратор сортирует численно. Порядок рендера — 1, 2, 3.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Что будет выведено в лог?\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>",
    "options": [
      "changed",
      "undefined",
      "Ничего не будет выведено",
      "1 затем 2"
    ],
    "correctIndex": 0,
    "explanation": "Опция deep обходит вложенные свойства, поэтому изменение state.nested.n запускает наблюдатель. Колбэк выводит changed.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Когда вызывается clearInterval?\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>",
    "options": [
      "Перед монтированием",
      "Когда компонент размонтируется",
      "Каждую секунду",
      "Никогда"
    ],
    "correctIndex": 1,
    "explanation": "onMounted запускает интервал после монтирования. onUnmounted очищает сохранённый идентификатор интервала при удалении компонента.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Что будет отрендерено, если потомок внедрит этот же ref?\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>",
    "options": [
      "0",
      "1",
      "undefined",
      "Значение Symbol"
    ],
    "correctIndex": 1,
    "explanation": "provide передаёт сам ref, а не его снимок. Предоставляющий увеличивает его до 1, и внедрение ключа возвращает тот же ref.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "1",
      "undefined",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "Реактивные объекты разворачивают свойства-ref при доступе. Увеличение state.n обновляет подлежащее значение ref до 2, что и рендерится.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Какое имя компонента появляется в Vue Devtools?\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>",
    "options": [
      "ScriptSetup",
      "Article",
      "Undefined",
      "UserCard"
    ],
    "correctIndex": 3,
    "explanation": "defineOptions задаёт опции компонента в script setup. Опция name появляется в Vue Devtools как UserCard.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "sfc"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Что отрендерит абзац после одного щелчка?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "v-once рендерит элемент только один раз и пропускает последующие обновления. Даже если n станет 1, абзац останется равным 0.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Какое утверждение точно описывает v-if?",
    "options": [
      "Он добавляет или удаляет элемент на основе истинности выражения",
      "Он всегда рендерит элемент и переключает его CSS display",
      "Он привязывает HTML-атрибут к выражению Vue",
      "Он задаёт текстовое содержимое элемента"
    ],
    "correctIndex": 0,
    "explanation": "v-if условно создаёт или уничтожает элемент в зависимости от истинности. v-show всегда рендерит элемент и переключает его CSS-свойство display.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Почему для v-for рекомендуется уникальный ключ?",
    "options": [
      "Он улучшает специфичность CSS",
      "Он помогает Vue идентифицировать и переиспользовать узлы при переупорядочивании",
      "Он требуется на каждом элементе шаблона",
      "Он автоматически сортирует список"
    ],
    "correctIndex": 1,
    "explanation": "Ключи дают Vue стабильную идентичность для каждого узла. Это позволяет переиспользовать и переупорядочивать существующие элементы вместо их пересоздания.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Что делает модификатор .lazy у v-model для текстового поля ввода?",
    "options": [
      "Он превращает значение в число",
      "Он обрезает пробелы из значения",
      "Он синхронизируется по событию change вместо каждого события input",
      "Он применяет привязку только один раз"
    ],
    "correctIndex": 2,
    "explanation": "По умолчанию v-model слушает события input. С .lazy он ждёт событие change, обычно срабатывающее при потере фокуса (blur).",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Какой модификатор события вызывает event.preventDefault()?",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".once"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор .prevent вызывает preventDefault на нативном событии. Модификатор .stop вместо этого вызывает stopPropagation.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "В объектном синтаксисе для :class когда применяется ключ класса?",
    "options": [
      "Когда значение является строкой",
      "Всегда, поскольку ключи — это имена классов",
      "Только внутри scoped-стилей",
      "Когда значение истинно"
    ],
    "correctIndex": 3,
    "explanation": "Каждый ключ — это имя класса, а его значение приводится к логическому типу. Класс включается только когда это значение истинно.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Что в первую очередь делает Teleport?",
    "options": [
      "Он дублирует экземпляр компонента",
      "Он перенаправляет испущенные события родителю",
      "Он рендерит дочерние элементы в другом месте DOM, сохраняя владение Vue",
      "Он сливает два компонента в один"
    ],
    "correctIndex": 2,
    "explanation": "Teleport перемещает отрендеренные дочерние элементы в другой DOM-контейнер, например body. Состояние компонента и владение Vue сохраняются.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Когда показывается резервное содержимое Suspense?",
    "options": [
      "Только после разрешения асинхронной зависимости",
      "Пока асинхронные зависимости находятся в ожидании",
      "Только когда происходит ошибка",
      "Только во время серверного рендера"
    ],
    "correctIndex": 1,
    "explanation": "Suspense показывает своё резервное содержимое в ожидании асинхронных зависимостей в слоте по умолчанию. После их разрешения содержимое по умолчанию заменяет его.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Какова основная цель KeepAlive?",
    "options": [
      "Он кэширует неактивные экземпляры компонентов вместо их уничтожения",
      "Он скрывает ошибки шаблона",
      "Он предварительно запрашивает сетевые данные",
      "Он сливает свойства в один объект"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive сохраняет экземпляры компонентов, когда их меняют. Их состояние сохраняется и повторно используется при их повторном показе.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Какой CSS-класс отмечает начальное состояние перехода появления в Vue 3?",
    "options": [
      "v-enter",
      "v-enter-to",
      "v-enter-active",
      "v-enter-from"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 использует v-enter-from для начального состояния и v-enter-active на протяжении всей длительности появления. v-enter-to отмечает конечное состояние.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Какой хук пользовательской директивы выполняется после монтирования элемента и его дочерних элементов?",
    "options": [
      "created",
      "mounted",
      "updated",
      "unmounted"
    ],
    "correctIndex": 1,
    "explanation": "Хук mounted выполняется после вставки элемента и его дочерних элементов. Хук updated выполняется после последующего реактивного обновления.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Когда миксин и компонент определяют одно и то же свойство data, что происходит в Options API?",
    "options": [
      "Всегда выигрывает миксин",
      "Vue выбрасывает ошибку слияния",
      "Значение компонента имеет приоритет для конфликтующих ключей",
      "Оба значения объединяются"
    ],
    "correctIndex": 2,
    "explanation": "Data миксина сливается с data компонента, и значение компонента выигрывает при конфликтующих ключах. Другие ключи из обоих источников сохраняются.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Какой API построен вокруг функций, таких как ref и onMounted, используемых внутри setup?",
    "options": [
      "Options API",
      "Composition API",
      "Template-only API",
      "Только Legacy API"
    ],
    "correctIndex": 1,
    "explanation": "Composition API предоставляет реактивные примитивы и функции жизненного цикла, вызываемые из setup или composable. Options API вместо этого использует объект опций.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "options-api"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Почему вычисляемые свойства кэшируются?",
    "options": [
      "Чтобы избегать пересчёта до изменения реактивных зависимостей",
      "Чтобы форсировать пересчёт при каждом рендере",
      "Чтобы сохранять результаты в localStorage",
      "Чтобы отключать обновления шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Вычисляемое значение пересчитывается только когда изменяется одна из его реактивных зависимостей. Повторные чтения без изменения зависимости используют кэшированный результат.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Что делает наблюдатель с настройкой deep: true?",
    "options": [
      "Он следит только за свойствами верхнего уровня",
      "Он превращает объект в ref",
      "Он также срабатывает при изменениях вложенных свойств",
      "Он останавливает наблюдатель после одного изменения"
    ],
    "correctIndex": 2,
    "explanation": "По умолчанию наблюдатель объекта срабатывает только при изменении ссылки на объект. При deep: true Vue обходит вложенные свойства и срабатывает при их изменениях.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Как ref из script setup доступен в шаблоне?",
    "options": [
      "Всегда через .value",
      "Через $refs по имени",
      "Ref не могут появляться в шаблонах",
      "По имени, поскольку шаблоны разворачивают ref"
    ],
    "correctIndex": 3,
    "explanation": "Шаблоны автоматически разворачивают ref, поэтому имя ref рендерит его значение. Коду скрипта по-прежнему нужен .value для чтения или записи ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Какое известное ограничение у reactive()?",
    "options": [
      "Он оборачивает только примитивные значения",
      "Он требует .value при каждом доступе",
      "Он проксирует только объекты и теряет реактивность при деструктуризации",
      "Он делает объекты неизменяемыми"
    ],
    "correctIndex": 2,
    "explanation": "reactive работает только с типами объектов. Деструктуризация его свойств разрывает реактивную связь, поэтому и предоставляется toRefs.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Что делает toRefs?",
    "options": [
      "Превращает реактивный объект в ref, сохраняя реактивность",
      "Делает каждое свойство только для чтения",
      "Создаёт вычисляемое свойство для каждого ключа",
      "Разворачивает все ref внутри объекта"
    ],
    "correctIndex": 0,
    "explanation": "toRefs превращает каждое свойство реактивного объекта в ref, связанный с оригиналом. Деструктуризация результата сохраняет реактивность.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Что делает readonly()?",
    "options": [
      "Он глубоко замораживает исходный объект",
      "Он возвращает прокси, предупреждающий о записях",
      "Он создаёт неглубокую копию без отслеживания",
      "Он выбрасывает ошибку при каждом чтении свойства"
    ],
    "correctIndex": 1,
    "explanation": "readonly возвращает прокси, который отслеживает чтения, но блокирует изменения. Попытки записи вызывают предупреждение для разработки и оставляют источник без изменений.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "Как watchEffect обнаруживает свои зависимости?",
    "options": [
      "Из явного источника, переданного первым аргументом",
      "Только из свойств компонента",
      "Из реактивных значений, к которым обращаются синхронно во время выполнения",
      "Он ничего не отслеживает и выполняется один раз"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect выполняется немедленно и отслеживает любое реактивное значение, прочитанное синхронно во время выполнения. Эти зависимости вызывают его повторный запуск при изменении.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Когда выполняется колбэк nextTick?",
    "options": [
      "Немедленно и синхронно",
      "Через одну секунду",
      "Только при возникновении ошибки",
      "После сброса отложенных обновлений DOM"
    ],
    "correctIndex": 3,
    "explanation": "Vue асинхронно группирует обновления DOM. nextTick ждёт сброса очереди, чтобы можно было прочитать обновлённый DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "В каком направлении свойства передаются по умолчанию?",
    "options": [
      "От родителя к дочернему в одном направлении",
      "Только от дочернего к родителю",
      "Двунаправленно по умолчанию",
      "Глобально через все компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Свойства — это привязка в одном направлении вниз от родителя к дочернему. Дочерний компонент должен испускать событие, а не напрямую изменять свойство.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Почему пользовательские события следует объявлять через defineEmits или опцию emits?",
    "options": [
      "Чтобы включить v-if на компоненте",
      "Чтобы документировать контракт, проверять полезные нагрузки и не допускать попадания слушателей в attrs",
      "Чтобы создать CSS компонента",
      "Чтобы автоматически зарегистрировать компонент"
    ],
    "correctIndex": 1,
    "explanation": "Объявление emits документирует контракт компонента и позволяет проверять полезные нагрузки. Объявленные слушатели также удаляются из сквозных атрибутов.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Когда используется резервное содержимое слота?",
    "options": [
      "Только когда используется именованный слот",
      "Всегда, даже когда содержимое предоставлено",
      "Когда родитель не предоставляет содержимое для этого слота",
      "Только внутри слотов с областью видимости"
    ],
    "correctIndex": 2,
    "explanation": "Содержимое, помещённое внутрь элемента слота, рендерится только если родитель ничего не предоставляет для этого слота. Оно действует как значение по умолчанию.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "Для чего в основном используется provide/inject?",
    "options": [
      "Для передачи данных отдалённым потомкам без проброса свойств (prop drilling)",
      "Для отправки DOM-событий",
      "Для объявления CSS-переменных",
      "Для настройки маршрутов роутера"
    ],
    "correctIndex": 0,
    "explanation": "Предок предоставляет значение, и любой потомок может его внедрить. Это позволяет избежать передачи свойств через каждый промежуточный компонент.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Где следует вызывать composable?",
    "options": [
      "Внутри CSS-файла",
      "В выражении шаблона",
      "После размонтирования компонента",
      "Синхронно внутри setup"
    ],
    "correctIndex": 3,
    "explanation": "Composable, использующие реактивные функции или функции жизненного цикла, требуют активного контекста компонента. Синхронный вызов их из setup сохраняет этот контекст.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Как компонент регистрируется глобально на приложении Vue?",
    "options": [
      "Вызовом data()",
      "Вызовом app.component(name, Component)",
      "Использованием v-model",
      "Добавлением вычисляемого свойства"
    ],
    "correctIndex": 1,
    "explanation": "app.component регистрирует компонент на экземпляре приложения, чтобы он был доступен в каждом шаблоне потомка. Также поддерживается локальная регистрация.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Что разрешено внутри выражения шаблона Vue?",
    "options": [
      "Произвольные операторы JavaScript",
      "Операторы import",
      "Выражения JavaScript с ограниченным набором глобальных объектов",
      "Объявления функций"
    ],
    "correctIndex": 2,
    "explanation": "Выражения шаблона вычисляются в ограниченной области с белым списком глобальных объектов. Операторы, импорты и объявления функций не разрешены.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Какой символ является сокращением для v-bind?",
    "options": [
      ":",
      "@",
      "#",
      "*"
    ],
    "correctIndex": 0,
    "explanation": "Префикс двоеточия — сокращение для v-bind, поэтому :href эквивалентно v-bind:href. Префикс @ означает v-on.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "В Vue 3 какая директива имеет более высокий приоритет, когда v-if и v-for находятся на одном элементе?",
    "options": [
      "v-for имеет более высокий приоритет",
      "У обеих равный приоритет",
      "Это зависит от ключа",
      "v-if имеет более высокий приоритет"
    ],
    "correctIndex": 3,
    "explanation": "В Vue 3 v-if вычисляется раньше v-for, поэтому он не может получить доступ к переменным из области видимости v-for на том же элементе. Рекомендуется использовать отдельные элементы.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Для нескольких флажков, привязанных к одному v-model с атрибутами value, какой тип у привязанных данных?",
    "options": [
      "Логическое значение (boolean)",
      "Массив, содержащий значения отмеченных флажков",
      "Одна строка",
      "Объект флагов отмеченных состояний"
    ],
    "correctIndex": 1,
    "explanation": "Когда несколько флажков используют один массив v-model, Vue добавляет или удаляет значение каждого флажка из этого массива по мере их переключения пользователем.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Какие свойство и событие являются значениями по умолчанию для v-model на компоненте?",
    "options": [
      "value и input",
      "modelValue и change",
      "modelValue и update:value",
      "modelValue и update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "v-model компонента передаёт свойство modelValue и слушает update:modelValue. Дочерний компонент испускает это событие с новым значением.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Какой аргумент @click=\"handler\" передаёт методу по умолчанию?",
    "options": [
      "Никакого аргумента",
      "Объект нативного события",
      "Экземпляр компонента",
      "Строку handler"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик-метод получает нативное DOM-событие в качестве аргумента. Вызов handler() со скобками отбрасывает его.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Какие значения принимает :style?",
    "options": [
      "Объект или массив объектов стилей",
      "Только CSS-строки",
      "Только импортированные таблицы стилей",
      "Только числовые значения"
    ],
    "correctIndex": 0,
    "explanation": "Vue принимает объектный синтаксис и массивы объектов стилей. Более поздние объекты в массиве переопределяют более ранние для дублирующихся свойств.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Что делает режим transition mode=\"out-in\"?",
    "options": [
      "Появление и исчезновение выполняются одновременно",
      "Переходы полностью пропускаются",
      "Затрагиваются только CSS-анимации",
      "Исчезновение завершается раньше, чем начинается появление"
    ],
    "correctIndex": 3,
    "explanation": "Режим out-in ждёт завершения уходящего элемента перед вставкой входящего. Режим in-out перекрывает их в обратном порядке.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Что делает атрибут include у KeepAlive?",
    "options": [
      "Он отключает кэширование",
      "Он добавляет CSS-классы кэшированным компонентам",
      "Он кэширует только компоненты, чьё имя совпадает",
      "Он исключает всех потомков"
    ],
    "correctIndex": 2,
    "explanation": "include и exclude сопоставляют имена компонентов, чтобы решить, какие экземпляры можно кэшировать. Сохраняются только совпадающие компоненты.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Что ожидает свойство to у Teleport?",
    "options": [
      "Имя компонента",
      "CSS-селектор или DOM-элемент",
      "Имя свойства",
      "URL"
    ],
    "correctIndex": 1,
    "explanation": "Свойство to разрешается как строка CSS-селектора или фактический DOM-элемент, который получит перемещённое содержимое.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Какого рода содержимое может ожидать Suspense в своём слоте по умолчанию?",
    "options": [
      "Асинхронный компонент или компонент с асинхронным setup",
      "Только обычный div",
      "Только список v-for",
      "Только CSS-переходы"
    ],
    "correctIndex": 0,
    "explanation": "Suspense ждёт асинхронные вызовы setup и асинхронные компоненты. Пока они находятся в ожидании, он рендерит резервный слот.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Как аргумент передаётся пользовательской директиве?",
    "options": [
      "После точки, как модификатор",
      "Внутри значения привязки",
      "После двоеточия, как аргумент директивы",
      "Как свойство на компоненте"
    ],
    "correctIndex": 2,
    "explanation": "Текст после двоеточия передаётся как binding.arg, а точка вводит запись в binding.modifiers. Выражение становится binding.value.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Как хуки жизненного цикла из миксина сливаются с хуками компонента?",
    "options": [
      "Хуки компонента заменяют хуки миксина",
      "Выполняются только хуки миксина",
      "Vue выбрасывает ошибку",
      "Выполняются обе группы, причём хуки миксина идут раньше хуков компонента"
    ],
    "correctIndex": 3,
    "explanation": "Хуки жизненного цикла сливаются в массив, а не перезаписываются. Хуки миксина вызываются раньше хуков компонента того же типа.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Почему опция data компонента должна быть функцией?",
    "options": [
      "Чтобы Vue мог превратить её в вычисляемое значение",
      "Чтобы каждый экземпляр компонента получал независимые данные",
      "Поскольку SSR требует этого",
      "Поскольку компилятор шаблонов требует этого"
    ],
    "correctIndex": 1,
    "explanation": "Вызов функции для каждого экземпляра предотвращает совместное использование всеми экземплярами одного объекта. Это сохраняет независимость состояния компонента.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Какой хук Composition API выполняется после первоначального рендера?",
    "options": [
      "onMounted",
      "onBeforeMount",
      "onUpdated",
      "onUnmounted"
    ],
    "correctIndex": 0,
    "explanation": "onMounted срабатывает после монтирования компонента в DOM. onUpdated срабатывает только после последующего реактивного обновления.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Как параметры маршрута читаются внутри компонента Vue Router?",
    "options": [
      "$refs.params",
      "data().params",
      "useRoute().params",
      "props.params"
    ],
    "correctIndex": 2,
    "explanation": "Composable useRoute возвращает текущий объект маршрута, чьё свойство params содержит значения динамических сегментов.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Как Pinia представляет хранилище (store)?",
    "options": [
      "Обычным объектом, не являющимся реактивным",
      "Реактивным состоянием с геттерами и действиями",
      "Глобальным реестром CSS",
      "Переменной, локальной для одного компонента"
    ],
    "correctIndex": 1,
    "explanation": "Хранилище Pinia содержит реактивное состояние, а также геттеры и действия. Его можно совместно использовать между компонентами без проброса свойств.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Как ограничить стили одним SFC?",
    "options": [
      "Использованием глобального атрибута",
      "Использованием module=\"true\"",
      "Специальный атрибут не нужен",
      "Добавлением атрибута scoped к тегу style"
    ],
    "correctIndex": 3,
    "explanation": "Тег style с scoped компилируется так, что его селекторы влияют только на элементы этого компонента. PostCSS выполняет перезапись атрибутов.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Какая функция dev-сервера связана с Vite?",
    "options": [
      "Hot Module Replacement",
      "Полная перезагрузка страницы при каждом изменении",
      "Отсутствие поддержки ES-модулей",
      "Сборка только для продакшена"
    ],
    "correctIndex": 0,
    "explanation": "Vite обслуживает нативные ES-модули и предоставляет Hot Module Replacement во время разработки. Модули обновляются без полной перезагрузки страницы.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Что делает гидратация при серверном рендере?",
    "options": [
      "Она удаляет серверный HTML и рендерит с нуля",
      "Она компилирует CSS на клиенте",
      "Она подключает клиентскую интерактивность к разметке, отрендеренной на сервере",
      "Она кэширует ответы API"
    ],
    "correctIndex": 2,
    "explanation": "Гидратация позволяет Vue взять на себя существующий DOM, отрендеренный на сервере, и сделать его интерактивным. Она избегает повторного создания той же разметки на клиенте.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Что делает mount из Vue Test Utils?",
    "options": [
      "Развёртывание приложения на сервере",
      "Монтирование компонента в изоляции для тестирования",
      "Сборку таблиц стилей",
      "Регистрацию маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "mount рендерит компонент на отсоединённом DOM-элементе, чтобы тесты могли проверять его вывод и имитировать взаимодействия.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Что может проверять Vue Devtools?",
    "options": [
      "Минифицированные продакшен-ресурсы",
      "Только скомпилированные шаблоны SFC",
      "Конфигурацию хостинга приложения",
      "Дерево компонентов и реактивное состояние"
    ],
    "correctIndex": 3,
    "explanation": "Vue Devtools показывает иерархию компонентов, свойства и реактивное состояние, а также позволяет проверять события и временные шкалы.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Что такое Nuxt?",
    "options": [
      "Мета-фреймворк Vue с файловой маршрутизацией и SSR",
      "Только инструмент сборки",
      "Библиотека управления состоянием",
      "CSS-утилитарный фреймворк"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt построен поверх Vue с файловой маршрутизацией, серверным рендером и структурой проекта на основе соглашений.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Что shallowRef отслеживает для реактивности?",
    "options": [
      "Глубокие изменения вложенных объектов",
      "Изменения CSS-классов",
      "Вообще ничего",
      "Только присваивание .value"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef реагирует только когда его .value заменяется. Изменение вложенного свойства сохранённого объекта не запускает обновления.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>",
    "options": [
      "Visible",
      "Hidden",
      "Оба — Visible и Hidden",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Ссылка show имеет значение false, поэтому v-if удаляет свой абзац. Ветка v-else рендерит Hidden.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>",
    "options": [
      "0a1b",
      "1a2b",
      "ab",
      "0b1a"
    ],
    "correctIndex": 0,
    "explanation": "v-for предоставляет индексы, начинающиеся с нуля. Шаблон печатает каждый индекс, за которым следует элемент, получая 0a1b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "После того как пользователь введёт hi в поле ввода, что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "[object Object]",
      "undefined",
      "пустая строка",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "v-model записывает каждое событие ввода в ref text. Шаблон разворачивает ref, поэтому абзац показывает hi.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Что будет отрендерено после одного клика?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>",
    "options": [
      "0",
      "2",
      "1",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "Встроенный обработчик компилируется в инкремент n.value. После одного клика развёрнутое в шаблоне значение равно 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Какой класс на div?\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>",
    "options": [
      "active",
      "error",
      "active error",
      "нет класса"
    ],
    "correctIndex": 0,
    "explanation": "Объектный синтаксис включает ключи с истинными значениями. Только active равно true, поэтому div получает класс active.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Каков инлайн-стиль?\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
    "options": [
      "color: red",
      "color: blue",
      "нет цвета",
      "некорректно"
    ],
    "correctIndex": 1,
    "explanation": "Синтаксис массива для стилей объединяет объекты слева направо. Более позднее значение blue перезаписывает red для свойства color.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "При отмеченных флажках A и C что хранится в picked?\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>",
    "options": [
      "true",
      "\"A\"",
      "[\"A\", \"C\"]",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Массив, привязанный через v-model, собирает значение каждого отмеченного флажка. Отметка A и C даёт массив из этих двух строк.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Где span появляется в DOM?\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>",
    "options": [
      "внутри корня компонента",
      "нигде до клика",
      "внутри комментария шаблона",
      "как дочерний элемент body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport рендерит свои дочерние элементы в цель, выбранную атрибутом to. Здесь span становится дочерним элементом body.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Что показывается, пока асинхронный дочерний компонент разрешается?\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
    "options": [
      "Содержимое Async",
      "Loading",
      "Ничего",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Suspense рендерит fallback-слот, пока асинхронный компонент находится в ожидании. Загруженный компонент заменяет его после разрешения.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Когда show становится false, что пишется в лог?\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>",
    "options": [
      "deactivated",
      "unmounted",
      "updated",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive убирает дочерний компонент из вида, но кэширует экземпляр. Это вызывает onDeactivated, а не onUnmounted.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Во время анимации ухода какой класс применяется на протяжении всей фазы ухода?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>",
    "options": [
      "v-leave-from",
      "v-enter-active",
      "v-leave-active",
      "v-leave-to"
    ],
    "correctIndex": 2,
    "explanation": "v-leave-active остаётся на элементе на протяжении всей фазы ухода. v-leave-from — начальное состояние, а v-leave-to — конечное.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Что директива пишет в лог при монтировании?\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>",
    "options": [
      "DIV",
      "undefined",
      "Ошибка",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "Локальное имя директивы vFocus соответствует v-focus. Её хук mounted получает элемент input, чей tagName равен INPUT.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Что будет отрендерено после одного клика?\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>",
    "options": [
      "1",
      "2",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Метод Options API увеличивает this.n до 2. Шаблон читает обновлённые реактивные данные и рендерит 2.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>",
    "options": [
      "2",
      "1",
      "undefined",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Данные миксина и компонента объединяются. Для одного и того же ключа преимущество имеет значение данных компонента.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Что будет отрендерено после одного клика?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>",
    "options": [
      "1",
      "0",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "Обработчик увеличивает count.value в скрипте. Шаблон разворачивает ref и показывает получившееся значение 2.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>",
    "options": [
      "3",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Вычисляемый геттер читает n.value как 3 и возвращает 6. Шаблон разворачивает вычисляемый ref при его рендеринге.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Сколько раз колбэк пишет в лог?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>",
    "options": [
      "Один раз, с 0",
      "Один раз, с 2",
      "Трижды",
      "Дважды: сначала 1, затем 2"
    ],
    "correctIndex": 3,
    "explanation": "Наблюдатель ленив по умолчанию, поэтому начальное значение не пишется в лог. Два синхронных присваивания вызывают колбэки со значениями 1 и затем 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "При <Child title=\"Hi\" /> что будет отрендерено?\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
    "options": [
      "Hi",
      "title",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "Родитель передаёт Hi как проп title. Чтение props.title в шаблоне рендерит эту строку.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Что получает родительский слушатель?\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />",
    "options": [
      "Ничего",
      "Объект события",
      "7",
      "Экземпляр компонента"
    ],
    "correctIndex": 2,
    "explanation": "emit передаёт слушателю все аргументы после имени события. Поэтому родительский обработчик получает число 7.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "При отсутствии содержимого слота от родителя что рендерит дочерний компонент?\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
    "options": [
      "slot",
      "Default",
      "пустая строка",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Текст внутри элемента slot является fallback-содержимым. Он рендерится только когда родитель не предоставил соответствующего содержимого слота.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Что рендерит Child?\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>",
    "options": [
      "msg",
      "undefined",
      "Ошибка",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "Родительский setup предоставляет hi по ключу msg. Потомок Child внедряет этот ключ и рендерит его в абзаце.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>",
    "options": [
      "5",
      "0",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Композабл возвращает ref, инициализированный значением 5. Шаблон разворачивает этот ref и рендерит 5.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "После деструктуризации и инкремента что будет отрендерено?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>",
    "options": [
      "1 / 1",
      "2 / 1",
      "2 / 2",
      "1 / 2"
    ],
    "correctIndex": 2,
    "explanation": "toRefs сохраняет связь деструктурированного n с state. Увеличение n.value также обновляет state.n, поэтому оба значения рендерятся как 2.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Что происходит при присвоении state.n значения 2?\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "2",
      "1 с предупреждением Vue",
      "1 без предупреждения",
      "Выбрасывается исключение"
    ],
    "correctIndex": 1,
    "explanation": "readonly возвращает прокси, который отклоняет записи. В режиме разработки Vue предупреждает, и значение остаётся 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Что пишется в лог изначально?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>",
    "options": [
      "undefined",
      "Ничего, пока n не изменится",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect выполняется немедленно и отслеживает n во время этого выполнения. Поэтому первое значение в логе — 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Что пишется в лог?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>",
    "options": [
      "сначала 1, затем tick",
      "сначала tick, затем 1",
      "сначала 0, затем tick",
      "только tick"
    ],
    "correctIndex": 0,
    "explanation": "Синхронный лог читает обновлённое значение ref — 1. Колбэк nextTick выполняется после сброса обновления DOM и пишет tick.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Какой инлайн-стиль рендерится?\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>",
    "options": [
      "visibility: hidden",
      "нет стиля",
      "display: none",
      "элемент удалён"
    ],
    "correctIndex": 2,
    "explanation": "v-show всегда рендерит элемент и переключает его стиль display. Ложное значение даёт display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Что будет отрендерено после разворота массива?\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>",
    "options": [
      "ab",
      "ba",
      "aa",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "reverse изменяет массив, хранящийся в ref, до рендеринга. v-for проходит по текущему порядку и печатает ba.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Какое значение n после ввода 3?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>",
    "options": [
      "\"3\" (строка)",
      "NaN",
      "0",
      "3 (число)"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор number преобразует входную строку к числу, когда её можно разобрать. Ref хранит число 3.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Что происходит при клике?\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>",
    "options": [
      "Переход предотвращается, и go пишется в лог",
      "Переход происходит, и go пишется в лог",
      "Ничего не происходит",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор .prevent вызывает preventDefault для события клика. Обработчик всё равно выполняется и пишет go в лог.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Какие классы применяются?\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>",
    "options": [
      "base",
      "active",
      "base active",
      "нет ни одного"
    ],
    "correctIndex": 2,
    "explanation": "Синтаксис массива объединяет строку и объект. Применяются и строка base, и истинный ключ объекта active.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Где рендерится span, когда disabled равно true?\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>",
    "options": [
      "Внутри body",
      "В исходном месте Teleport",
      "Нигде",
      "Внутри head"
    ],
    "correctIndex": 1,
    "explanation": "Отключённый Teleport оставляет содержимое в исходном месте в дереве компонентов, а не перемещает его в цель.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "После разрешения асинхронного компонента что показывается?\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
    "options": [
      "Loading",
      "Ошибка",
      "Ничего",
      "Содержимое Page"
    ],
    "correctIndex": 3,
    "explanation": "Suspense показывает fallback только пока ожидается загрузка. Как только импортированный компонент загружается, слот по умолчанию рендерит его содержимое.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Какой дочерний компонент кэшируется?\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>",
    "options": [
      "Только Alpha",
      "Только Beta",
      "Оба",
      "Ни один"
    ],
    "correctIndex": 0,
    "explanation": "include сопоставляется с опцией name компонента. Совпадает только Alpha, поэтому KeepAlive кэширует только его экземпляр.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Какие элементы получают классы анимации списка?\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>",
    "options": [
      "ul",
      "body",
      "каждый li",
      "ни один элемент"
    ],
    "correctIndex": 2,
    "explanation": "TransitionGroup применяет классы анимации к своим дочерним элементам, а не к элементу-обёртке. Здесь каждый li является целью анимации.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "После того как n становится 1, что директива пишет в лог?\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>",
    "options": [
      "0",
      "1",
      "Ничего",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Выражения шаблона разворачивают ref, поэтому binding.value — число 1. Хук updated выполняется после реактивного изменения.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Какой метод выполняется?\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>",
    "options": [
      "mixin",
      "Оба, объединённые",
      "Ошибка",
      "component"
    ],
    "correctIndex": 3,
    "explanation": "Методы с одинаковым именем объединяются, и побеждает реализация компонента. Шаблон вызывает версию компонента.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>",
    "options": [
      "4",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Вычисляемый геттер читает this.n как 2 и возвращает 4. Шаблон рендерит вычисляемое значение напрямую.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Что пишется в лог?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>",
    "options": [
      "Ничего",
      "2",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Опция immediate немедленно вызывает наблюдатель с текущим значением. Поэтому в лог пишется 1.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "composition-api",
      "watchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>",
    "options": [
      "Pass",
      "Fail",
      "Оба",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Условие score > 0 ложно. v-if пропускает свой абзац, а следующий v-else рендерит Fail.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>",
    "options": [
      "1=a",
      "a",
      "1",
      "a=1"
    ],
    "correctIndex": 3,
    "explanation": "При итерации объекта v-for сначала предоставляет значение, а затем ключ. Шаблон печатает a=1.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Когда текст обновляется в этом шаблоне?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "При change или blur",
      "При каждом нажатии клавиши",
      "Никогда",
      "Только при submit"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор lazy заставляет v-model слушать change вместо input. Абзац обновляется, когда поле теряет фокус.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Что будет отрендерено после клика?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>",
    "options": [
      "0",
      "undefined",
      "1",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Встроенная стрелочная функция является допустимым обработчиком и увеличивает развёрнутый ref. Рендерящееся значение становится 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Каков инлайн-стиль?\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>",
    "options": [
      "font-size: 10",
      "font-size: 10px",
      "fontSize: 10px",
      "некорректно"
    ],
    "correctIndex": 1,
    "explanation": "Выражение собирает строку 10px. Vue нормализует ключ в верблюжьей нотации к CSS-свойству font-size.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Какая директива удаляет свой элемент из DOM?\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>",
    "options": [
      "только v-show",
      "обе",
      "ни одна",
      "только v-if"
    ],
    "correctIndex": 3,
    "explanation": "Ложное v-if не позволяет создать абзац. v-show сохраняет свой абзац и скрывает его с помощью display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Когда view меняется, что происходит с предыдущим компонентом?\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
    "options": [
      "Экземпляры кэшируются и переиспользуются",
      "Экземпляры уничтожаются при переключении",
      "Выдаётся предупреждение",
      "Происходит только один рендер"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive кэширует каждый экземпляр динамического компонента, а не размонтирует его. Переключение обратно восстанавливает его предыдущее состояние.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Какой класс используется для первоначального появления с appear?\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>",
    "options": [
      "v-appear-from",
      "v-show-from",
      "v-enter-from",
      "Нет класса"
    ],
    "correctIndex": 2,
    "explanation": "Атрибут appear применяет обычные enter-классы при первоначальном монтировании. Поэтому начальный класс — v-enter-from.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Что пишется в лог при монтировании?\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>",
    "options": [
      "color",
      "red",
      "undefined",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Текст после двоеточия передаётся как binding.arg. Здесь это строка red.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Какие хуки пишут в лог при монтировании?\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>",
    "options": [
      "только before",
      "только mounted",
      "Ничего",
      "сначала before, затем mounted"
    ],
    "correctIndex": 3,
    "explanation": "onBeforeMount выполняется непосредственно перед первоначальной вставкой в DOM, а затем onMounted — после вставки. Оба пишут в лог в этом порядке.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Какой хук пишет в лог первым?\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>",
    "options": [
      "mixin",
      "component",
      "Ни один",
      "Оба сразу"
    ],
    "correctIndex": 0,
    "explanation": "Хуки жизненного цикла из миксинов объединяются перед собственными хуками компонента. Поэтому хук mounted миксина пишет в лог первым.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Что делает <script setup> для привязок верхнего уровня в однофайловом компоненте?",
    "options": [
      "Регистрирует их как глобальные свойства приложения",
      "Преобразует каждую привязку в CSS custom property",
      "Делает их доступными напрямую в шаблоне компонента",
      "Запрещает использовать их в шаблоне"
    ],
    "correctIndex": 2,
    "explanation": "Привязки, объявленные на верхнем уровне <script setup>, становятся доступны шаблону без их возврата. Они ограничены областью компонента, а не глобальны.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Какое утверждение правильно различает ref и reactive?",
    "options": [
      "ref оборачивает значение в объект с .value, а reactive возвращает прокси объекта",
      "reactive работает только с примитивными значениями",
      "ref не может хранить объекты",
      "Это алиасы с одинаковым поведением"
    ],
    "correctIndex": 0,
    "explanation": "ref принимает любое значение и открывает его через свойство .value. reactive преобразует объект в реактивный прокси и не оборачивает его в другой объект.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "ref",
      "reactive"
    ]
  },
  {
    "id": 203,
    "type": "theoretical",
    "question": "Почему к ref, созданному в логике скрипта, нужно обращаться через .value?",
    "options": [
      "Потому что ref доступны только для чтения вне шаблонов",
      "Потому что объект ref хранит внутреннее значение в своём свойстве value",
      "Потому что .value запускает сетевой запрос",
      "Потому что Vue переименовывает все переменные, заканчивающиеся на Ref"
    ],
    "correctIndex": 1,
    "explanation": "ref — это объект-обёртка, чьё свойство value хранит отслеживаемые данные. Шаблоны и реактивные объекты разворачивают ref автоматически, а обычный код скрипта — нет.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Как reactive реализует реактивность для объекта?",
    "options": [
      "Копированием объекта на каждом рендере",
      "Использованием Object.defineProperty для каждого примитива",
      "Сериализацией объекта в JSON",
      "Возвратом ES-прокси, который перехватывает чтения и записи"
    ],
    "correctIndex": 3,
    "explanation": "reactive возвращает ES Proxy, который отслеживает доступ к свойствам и запускает эффекты при изменениях. Vue 3 не использует Object.defineProperty для реактивных объектов.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Что делает вычисляемые свойства эффективными в Vue 3?",
    "options": [
      "Они повторно выполняются на каждом рендере компонента",
      "Они кэшируют результат и пересчитываются только при изменении зависимостей",
      "Они полностью обходят систему реактивности",
      "Они всегда возвращают Promise"
    ],
    "correctIndex": 1,
    "explanation": "Геттеры computed кэшируются по своим реактивным зависимостям. Повторные чтения возвращают кэшированное значение, пока одна из этих зависимостей не изменится.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Какое утверждение о watchEffect верно?",
    "options": [
      "Он выполняется только при явной остановке",
      "Ему требуется аргумент источника, как у watch",
      "Он выполняется немедленно и отслеживает зависимости, к которым обращаются во время выполнения",
      "Он никогда не отслеживает чтения вложенных свойств"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect немедленно выполняет свой колбэк и отслеживает все реактивные зависимости, прочитанные синхронно во время этого выполнения. Он повторно запускается при каждом изменении этих зависимостей.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Что нужно для реакции watch на глубокое изменение внутри реактивного объекта?",
    "options": [
      "Опция deep: true у наблюдателя",
      "Опция immediate: true",
      "Вызов nextTick перед изменением",
      "Ничего, потому что watch по умолчанию всегда глубокий"
    ],
    "correctIndex": 0,
    "explanation": "Источник watch неглубок по умолчанию. Установка deep: true позволяет наблюдателю обходить вложенные значения и срабатывать на внутренние изменения.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Какую проблему решает toRefs при деструктуризации реактивного объекта?",
    "options": [
      "Он делает объект доступным только для чтения",
      "Он преобразует массивы в обычные объекты",
      "Он пропускает всё отслеживание зависимостей",
      "Он сохраняет реактивность, преобразуя каждое свойство в ref"
    ],
    "correctIndex": 3,
    "explanation": "Деструктуризация реактивного объекта скопировала бы сырые значения и потеряла связь с источником. toRefs возвращает ref, остающиеся синхронизированными с исходными свойствами.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Что происходит при попытке присвоить значение свойству readonly-прокси?",
    "options": [
      "Значение сохраняется в скрытой теневой копии",
      "Vue пишет предупреждение, и исходное значение не изменяется",
      "Прокси снова становится реактивным",
      "Присваивание преобразуется в испускаемое событие"
    ],
    "correctIndex": 1,
    "explanation": "readonly возвращает прокси, который блокирует изменения. Попытки записи вызывают предупреждение в режиме разработки и оставляют исходное значение неизменным.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Когда выполняется хук onMounted?",
    "options": [
      "До создания экземпляра компонента",
      "При каждом изменении любой реактивной зависимости",
      "После того как компонент смонтирован в DOM",
      "Только при уничтожении компонента"
    ],
    "correctIndex": 2,
    "explanation": "onMounted выполняется один раз после первоначального рендера и вставки в DOM. Это подходящее место для доступа к DOM и императивной настройки.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Что требуется, прежде чем локально определённый компонент можно будет использовать в шаблоне с Options API?",
    "options": [
      "Его нужно зарегистрировать локально или глобально",
      "Его нужно обернуть в Teleport",
      "Оно должно экспортировать хранилище",
      "Оно должно определять слот"
    ],
    "correctIndex": 0,
    "explanation": "В Options API компоненты должны быть перечислены в опции components или зарегистрированы глобально. Script setup обрабатывает локальную регистрацию автоматически через импорты.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "options-api"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Какой макрос компилятора объявляет принимаемые props внутри <script setup>?",
    "options": [
      "defineExpose",
      "defineEmits",
      "только defineSlots",
      "defineProps"
    ],
    "correctIndex": 3,
    "explanation": "defineProps объявляет интерфейс props компонента и доступен только в <script setup>. Он не требует импорта и компилируется в простой код.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Что возвращает defineEmits в <script setup>?",
    "options": [
      "Реактивный объект props",
      "Функцию emit, которая запускает объявленные события",
      "Экземпляр компонента",
      "Рендерер слота"
    ],
    "correctIndex": 1,
    "explanation": "defineEmits возвращает функцию emit, используемую для запуска объявленных событий. Объявление событий позволяет Vue проверять полезные данные и документировать интерфейс компонента.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Что такое scoped slot в Vue 3?",
    "options": [
      "Слот, рендерящийся только на сервере",
      "Слот, который открывает данные дочернего компонента родителю через slot props",
      "Слот с CSS, применяемым только к этому слоту",
      "Слот, который можно использовать только один раз"
    ],
    "correctIndex": 1,
    "explanation": "Scoped slots передают данные от дочернего компонента родителю через slot props, позволяя родителю настраивать рендеринг значениями, предоставленными дочерним компонентом.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Какова основная цель provide и inject?",
    "options": [
      "Передавать данные глубоко, не пробрасывая их через каждый промежуточный prop",
      "Создавать глобальные CSS-переменные",
      "Регистрировать пользовательские элементы",
      "Заменить все события компонента"
    ],
    "correctIndex": 0,
    "explanation": "Предок предоставляет значение, и любой потомок может его внедрить, избегая проброса props через промежуточные компоненты.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Какое утверждение лучше всего описывает Vue-композабл?",
    "options": [
      "Плагин сборки, компилирующий шаблоны",
      "CSS-утилита для составления классов",
      "Переиспользуемая функция, которая использует Composition API для инкапсуляции логики с состоянием",
      "Особый вид глобального компонента"
    ],
    "correctIndex": 2,
    "explanation": "Композаблы — это функции, которые группируют реактивное состояние, вычисляемые значения и наблюдатели для переиспользования между компонентами.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Какую пару prop и события v-model использует на пользовательском компоненте по умолчанию?",
    "options": [
      "value и input",
      "model и change",
      "vmodel и update",
      "modelValue и update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "На компонентах v-model передаёт prop modelValue и слушает update:modelValue. Сопоставление можно настроить аргументами и модификаторами.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "components"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "Чем v-if и v-show различаются по поведению рендеринга?",
    "options": [
      "v-if условно создаёт элемент, а v-show всегда его рендерит и переключает display",
      "v-show уничтожает элемент при значении false",
      "v-if переключает только CSS-класс",
      "Это одинаковые алиасы"
    ],
    "correctIndex": 0,
    "explanation": "v-if ленив и создаёт узел только при истинном условии. v-show сохраняет узел в DOM и меняет его CSS-свойство display.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Почему каждый элемент v-for должен иметь стабильный уникальный key?",
    "options": [
      "Это требуется для того, чтобы список вообще рендерился",
      "Это позволяет Vue идентифицировать и переиспользовать узлы при переупорядочивании",
      "Это автоматически сортирует список",
      "Это устанавливает CSS id каждого элемента"
    ],
    "correctIndex": 1,
    "explanation": "Ключи дают Vue стабильную идентичность для каждого узла, чтобы он мог корректно переиспользовать, перемещать или удалять элементы при изменении списка.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Какой модификатор события останавливает распространение события?",
    "options": [
      ".prevent",
      ".self",
      ".stop",
      ".passive"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор .stop вызывает stopPropagation для события. Модификатор .prevent вместо этого вызывает preventDefault.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "В объектном синтаксисе классов Vue 3 когда имя класса включается?",
    "options": [
      "Только когда значение — непустая строка",
      "Только в scoped-стилях",
      "Всегда, потому что ключи являются именами классов",
      "Когда связанное значение истинно"
    ],
    "correctIndex": 3,
    "explanation": "Каждый ключ — имя класса, а каждое значение приводится к булевому. Класс применяется только когда значение истинно.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Что делает модификатор .number на v-model?",
    "options": [
      "Он приводит входное значение к числу, когда это возможно",
      "Он ограничивает ввод только цифрами с клавиатуры",
      "Он округляет значение до целого",
      "Он преобразует значение в строку"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор .number применяет числовое приведение к привязанному значению. Если результат нельзя разобрать как число, сохраняется исходная строка.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Какая встроенная директива используется для динамической привязки HTML-атрибута?",
    "options": [
      "v-on",
      "v-bind",
      "v-text",
      "v-slot"
    ],
    "correctIndex": 1,
    "explanation": "v-bind привязывает выражение к атрибуту и имеет сокращённую запись :. v-on привязывает слушателей событий.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Где в шаблоне Vue можно использовать интерполяцию в фигурных скобках {{ value }}?",
    "options": [
      "Непосредственно внутри значений HTML-атрибутов",
      "Только внутри тегов script",
      "В текстовом содержимом элементов",
      "Только внутри комментариев"
    ],
    "correctIndex": 2,
    "explanation": "Синтаксис в фигурных скобках интерполирует текст в содержимое элемента. Для атрибутов нужно использовать v-bind, а не интерполяцию в фигурных скобках.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Что делает компонент Teleport?",
    "options": [
      "Перемещает экземпляр компонента в другое приложение Vue",
      "Дублирует его дочерние элементы в каждом маршруте",
      "Рендерит его дочерние элементы в другом месте DOM, сохраняя логическое владение",
      "Преобразует его дочерние элементы в строку"
    ],
    "correctIndex": 2,
    "explanation": "Teleport вставляет своё содержимое в другой DOM-контейнер, обычно body для модальных окон. Отрендеренное содержимое по-прежнему принадлежит исходному дереву компонентов.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Что рендерит Suspense, пока его дерево асинхронных зависимостей находится в ожидании?",
    "options": [
      "Содержимое fallback-слота",
      "Пустой узел комментария",
      "Предыдущий маршрут",
      "Страницу ошибки"
    ],
    "correctIndex": 0,
    "explanation": "Suspense показывает fallback-слот, пока асинхронные компоненты или асинхронный setup не разрешились, а затем переключается на содержимое по умолчанию.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Что KeepAlive делает для обёрнутого динамического компонента?",
    "options": [
      "Не позволяет компоненту когда-либо обновляться",
      "Преобразует компонент в статическую строку",
      "Кэширует неактивные экземпляры компонентов вместо их уничтожения",
      "Рендерит все кэшированные компоненты одновременно"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive кэширует экземпляры компонентов при переключении с них, сохраняя состояние. Хуки activated и deactivated сообщают об этих переходах.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Какая пара классов применяется, когда элемент Transition входит?",
    "options": [
      "v-show и v-hide",
      "v-enter-from и v-enter-to (с v-enter-active)",
      "v-if и v-else",
      "v-active и v-done"
    ],
    "correctIndex": 1,
    "explanation": "Анимации применяют v-enter-from перед вставкой, v-enter-to после вставки и сохраняют v-enter-active на протяжении всей фазы.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Какой хук пользовательской директивы выполняется сразу после вставки элемента в DOM?",
    "options": [
      "created",
      "beforeUpdate",
      "unmounted",
      "mounted"
    ],
    "correctIndex": 3,
    "explanation": "Хук mounted выполняется после вставки привязанного элемента. Хук created выполняется до применения атрибутов и слушателей.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Как миксины объединяются с компонентом в Vue 3?",
    "options": [
      "Их опции объединяются с опциями компонента",
      "Они заменяют шаблон компонента",
      "Они создают отдельное приложение Vue",
      "Они отключают реактивность"
    ],
    "correctIndex": 0,
    "explanation": "Миксины объединяют свои опции с опциями компонента, при этом в большинстве случаев преимущество имеют значения компонента. Сейчас для переиспользования предпочитают композаблы.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Какое утверждение противопоставляет Options API и Composition API?",
    "options": [
      "Options API не может определять вычисляемые свойства",
      "Composition API требует миксинов для каждого компонента",
      "Options API группирует код по типу опции, а Composition API — по логической возможности",
      "Composition API доступен только в Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Options API организует код в разделы data, methods и computed. Composition API держит связанную логику вместе внутри setup или script setup.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Где функция setup вызывается в жизненном цикле компонента?",
    "options": [
      "После размонтирования компонента",
      "До создания компонента как точка входа для логики Composition API",
      "После каждого обновления DOM",
      "Только во время серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "setup выполняется до полного создания экземпляра компонента и до любых хуков жизненного цикла. Это место для объявления реактивного состояния и функций.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Что гарантирует await nextTick()?",
    "options": [
      "Он отменяет всех ожидающих наблюдателей",
      "Он заставляет полностью перезагрузить страницу",
      "Он преобразует ref в реактивный объект",
      "Он ждёт, пока Vue сбросит ожидающие обновления DOM"
    ],
    "correctIndex": 3,
    "explanation": "nextTick разрешается после сброса текущей очереди обновлений. Используйте его, когда код должен прочитать DOM после изменения реактивного состояния.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Как сегменты URL, такие как /users/42, обычно читаются в Vue Router?",
    "options": [
      "Через route.params из useRoute()",
      "Только через props у router-view",
      "Только через window.location.hash",
      "Через глобальный миксин"
    ],
    "correctIndex": 0,
    "explanation": "Динамические сегменты пути доступны как route.params на реактивном объекте маршрута, возвращаемом useRoute().",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Какова роль глобального охранника beforeEach в Vue Router?",
    "options": [
      "Он глобально регистрирует компоненты",
      "Он рендерит fallback-содержимое во время загрузки маршрутов",
      "Он выполняется перед каждой навигацией, чтобы разрешить перенаправление, разрешить или отменить переход",
      "Он собирает роутер в один файл"
    ],
    "correctIndex": 2,
    "explanation": "Охранник beforeEach выполняется перед каждой навигацией и может вызвать next, вернуть местоположение маршрута или вернуть false, чтобы отменить навигацию.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "В Pinia где определяется изменяемое состояние хранилища?",
    "options": [
      "В опции actions",
      "В опции state в виде функции, возвращающей объект",
      "В массиве plugins",
      "В опции components"
    ],
    "correctIndex": 1,
    "explanation": "Хранилища Pinia объявляют состояние в виде функции, возвращающей начальный объект. Геттеры выводят значения, а actions содержат логику изменений.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Какая концепция Pinia предназначена для асинхронных или многошаговых изменений состояния?",
    "options": [
      "Getters",
      "Plugins",
      "Directives",
      "Actions"
    ],
    "correctIndex": 3,
    "explanation": "Actions в Pinia могут быть асинхронными и могут напрямую изменять состояние. Геттеры — это кэшированные производные значения и должны оставаться без побочных эффектов.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Что Vue Devtools может инспектировать в работающем приложении Vue 3?",
    "options": [
      "Дерево компонентов, состояние, props и линию событий",
      "Только скомпилированный CSS-бандл",
      "Процессы операционной системы сервера",
      "Только сетевые запросы"
    ],
    "correctIndex": 0,
    "explanation": "Vue Devtools показывает иерархию компонентов, реактивное состояние, props, испускаемые события и линию времени. Он также интегрируется с Pinia и Router.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Какой помощник из Vue Test Utils монтирует компонент с дочерними компонентами, заглушёнными по умолчанию?",
    "options": [
      "renderToString",
      "createSSRApp",
      "shallowMount",
      "defineComponent"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount заглушает дочерние компоненты, чтобы изолировать тестируемый компонент. mount рендерит всё дерево с настоящими дочерними компонентами.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Что такое hydration при серверном рендеринге?",
    "options": [
      "Сжатие HTML-ответа",
      "Прикрепление клиентского поведения Vue к HTML, отрендеренному на сервере",
      "Преобразование CSS в инлайн-стили",
      "Удаление серверной разметки перед рендерингом"
    ],
    "correctIndex": 1,
    "explanation": "После отправки HTML сервером клиент создаёт SSR-приложение и гидратирует существующий DOM вместо его перестройки. Разметка должна совпадать, чтобы избежать предупреждений.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Как Nuxt создаёт маршруты из каталога pages?",
    "options": [
      "Каждый маршрут должен быть объявлен в main.js",
      "Маршруты требуют файла конфигурации роутера",
      "Маршруты генерируются вручную плагинами Vite",
      "Каждый файл в pages по соглашению сопоставляется с URL-путём"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt использует файловую маршрутизацию: pages/about.vue соответствует /about. Вложенные папки и имена файлов в скобках создают вложенные и динамические маршруты.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Что Vite предоставляет при разработке для однофайловых компонентов Vue?",
    "options": [
      "Hot Module Replacement с быстрыми обновлениями модулей",
      "Автоматические миграции базы данных",
      "Встроенную реляционную базу данных",
      "Компиляцию только в один HTML-файл"
    ],
    "correctIndex": 0,
    "explanation": "Dev-сервер Vite отдаёт модули напрямую и применяет горячие обновления при изменении файлов. Состояние компонента часто сохраняется благодаря HMR.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Что markRaw делает с объектом?",
    "options": [
      "Преобразует объект в computed ref",
      "Делает каждое свойство доступным только для чтения",
      "Отключает для объекта преобразование в прокси-реактивность",
      "Глубоко клонирует объект при каждом обращении"
    ],
    "correctIndex": 2,
    "explanation": "markRaw помечает объект так, что reactive не преобразует его в прокси. Это полезно для экземпляров классов сторонних библиотек и больших неизменяемых данных.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Какая директива рендерит блок шаблона один раз и пропускает будущие обновления?",
    "options": [
      "v-cloak",
      "v-once",
      "v-pre",
      "v-html"
    ],
    "correctIndex": 1,
    "explanation": "v-once рендерит элемент и его дочерние элементы один раз, а затем пропускает обновления. Это может уменьшить работу для статичного содержимого.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Как scoped-стиль в SFC избегает влияния на несвязанные компоненты?",
    "options": [
      "Он применяется только внутри shadow DOM",
      "Он переименовывается в глобальный класс с !important",
      "Он применяется только к элементам с совпадающим id",
      "Vue добавляет уникальный атрибут data к элементам и селекторам"
    ],
    "correctIndex": 3,
    "explanation": "Scoped-стили компилируются с уникальным селектором атрибута. Только элементы, отрендеренные этим компонентом, несут этот атрибут.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Что toRef создаёт из реактивного объекта?",
    "options": [
      "Ref, связанный с одним свойством этого объекта",
      "Копию всего объекта без реактивности",
      "Версию объекта только для чтения",
      "Ссылку на шаблон компонента"
    ],
    "correctIndex": 0,
    "explanation": "toRef преобразует одно свойство реактивного объекта в ref, остающийся синхронизированным с источником. В отличие от toRefs он обрабатывает один ключ.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "Чем shallowReadonly отличается от readonly?",
    "options": [
      "shallowReadonly также преобразует примитивы в ref",
      "shallowReadonly блокирует все изменения, включая вложенные",
      "shallowReadonly делает корневой уровень доступным только для чтения, но оставляет вложенные объекты изменяемыми",
      "shallowReadonly — это алиас toRefs"
    ],
    "correctIndex": 2,
    "explanation": "readonly по умолчанию глубокий, а shallowReadonly применяется только к свойствам корневого уровня. Вложенные объекты остаются изменяемыми.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Когда колбэк watchEffect выполняется по умолчанию в компоненте?",
    "options": [
      "Только после каждого рендера родителя",
      "Немедленно, а затем перед каждым обновлением компонента при изменении зависимостей",
      "Только при размонтировании компонента",
      "Только после ручного вызова flush"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect выполняется немедленно и использует сброс по умолчанию pre, поэтому повторные запуски происходят перед обновлением компонента. Опция flush может изменить это время.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Почему nextTick часто используется после изменения состояния, влияющего на layout?",
    "options": [
      "Чтобы отменить предыдущий рендер",
      "Чтобы временно отключить реактивность",
      "Чтобы заставить сборку мусора",
      "Чтобы прочитать измерения DOM после применения обновления Vue"
    ],
    "correctIndex": 3,
    "explanation": "Обновления DOM пакетируются и асинхронны. Ожидание nextTick гарантирует, что измерения или вызовы фокуса произойдут после размещения нового DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "performance"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Какая функция Vue Devtools помогает инспектировать изменения состояния со временем?",
    "options": [
      "Консоль CSS-препроцессора",
      "Анализатор размера бандла",
      "Линия времени и инспектор состояния компонента",
      "Компилятор маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Линия времени Devtools записывает события, такие как мутации и обновления компонентов, а инспектор показывает текущее состояние и props.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>",
    "options": [
      "count",
      "[object Object]",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Шаблоны автоматически разворачивают ref, поэтому интерполяция рендерит внутреннее число 3 вместо объекта-обёртки.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Что показывается после одного клика по кнопке?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>",
    "options": [
      "2",
      "1",
      "3",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Обработчик клика увеличивает реактивное свойство. Шаблон читает обновлённое значение прокси и отображает 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "event-handling"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>",
    "options": [
      "A",
      "B",
      "undefined",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "Вычисляемый геттер при чтении конкатенирует оба развёрнутых значения. Шаблон рендерит AB.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Что пишется в лог после переназначения n?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>",
    "options": [
      "только 2",
      "сначала 1, затем 2",
      "только 1",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect выполняется немедленно, записывая 1, а затем повторно выполняется при изменении отслеживаемого ref, записывая 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Что будет отрендерено после изменения state.x?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>",
    "options": [
      "1",
      "undefined",
      "5",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRefs сохраняет связь деструктурированного x с state.x. Чтение x в шаблоне разворачивает ref, поэтому показывается 5.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Какое значение остаётся в этом readonly-объекте?\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>",
    "options": [
      "1",
      "2",
      "undefined",
      "Выбрасывается TypeError"
    ],
    "correctIndex": 0,
    "explanation": "Установка свойства на readonly-прокси создаёт предупреждение и не изменяет значение. Шаблон по-прежнему показывает 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Что пишется в лог после клика по кнопке?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>",
    "options": [
      "0",
      "undefined",
      "Пустая строка",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "nextTick ждёт, пока DOM отразит n.value = 1, поэтому при записи в лог текст абзаца — строка 1.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>",
    "options": [
      "No",
      "Yes",
      "Оба",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Ref show равен true, поэтому ветка v-if рендерит Yes, а ветка v-else пропускается.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Какой текст будет отрендерен?\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>",
    "options": [
      "1:a 2:b",
      "a b",
      "0:a 1:b",
      "0:b 1:a"
    ],
    "correctIndex": 2,
    "explanation": "Псевдоним v-for предоставляет индексы с нуля, поэтому каждый элемент печатает свой индекс и значение, получая 0:a 1:b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Что будет отрендерено после двух кликов?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор .once удаляет слушателя после первого вызова. Второй клик не увеличивает значение снова.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "\"\"",
      "undefined",
      "input",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "Ref начинается со значения hi, которое инициализирует поле ввода и интерполируется в абзац.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Какой класс применяется к div?\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>",
    "options": [
      "off",
      "on",
      "on off",
      "Нет класса"
    ],
    "correctIndex": 1,
    "explanation": "Объектный синтаксис классов включает только истинные ключи. ok равно true, а !ok равно false, поэтому применяется только on.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Каков инлайн-цвет?\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
    "options": [
      "red",
      "Нет цвета",
      "blue",
      "Некорректный стиль"
    ],
    "correctIndex": 2,
    "explanation": "Синтаксис массива для стилей объединяет объекты по порядку, поэтому более позднее значение blue перезаписывает red.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Что рендерит Child при использовании как <Child msg=\"Hi\" />?\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>",
    "options": [
      "Hi",
      "msg",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "defineProps объявляет msg, и значение родителя Hi доступно в шаблоне через объект props.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Каков полезный груз события inc после одного клика?\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>",
    "options": [
      "undefined",
      "\"inc\"",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Обработчик клика испускает объявленное событие inc со значением 2 в качестве второго аргумента, которое становится полезным грузом события.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Что будет отрендерено, когда содержимое слота не предоставлено?\n<template><p><slot>Default</slot></p></template>",
    "options": [
      "Ничего",
      "Default",
      "<slot>Default</slot>",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Элемент слота рендерит свои fallback-дочерние элементы, когда родитель не предоставляет соответствующего содержимого.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>",
    "options": [
      "undefined",
      "null",
      "7",
      "\"key\""
    ],
    "correctIndex": 2,
    "explanation": "inject читает значение, предоставленное provide в том же дереве компонентов. Шаблон показывает предоставленное число 7.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Что происходит с состоянием Child при выключении и включении?\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>",
    "options": [
      "Состояние сохраняется",
      "Состояние сбрасывается",
      "Состояние уничтожается",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive кэширует экземпляр дочернего компонента, когда v-if его удаляет, поэтому переключение обратно переиспользует то же состояние. Без KeepAlive дочерний компонент был бы уничтожен и создан заново.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Где вставлен абзац?\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>",
    "options": [
      "Внутри корня компонента",
      "Нигде",
      "В заголовке документа",
      "Как дочерний элемент body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport перемещает своё отрендеренное содержимое в цель CSS-селектора, здесь body, а владение остаётся за компонентом.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Что происходит, когда show становится false?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>",
    "options": [
      "Удаляется немедленно",
      "Сначала применяются leave-классы, затем элемент удаляется",
      "Остаётся в DOM навсегда",
      "Выбрасывается ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Transition применяет leave-классы и ждёт завершения CSS-перехода или анимации, прежде чем удалить элемент.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Что происходит при монтировании?\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>",
    "options": [
      "Ничего не происходит",
      "Выбрасывается ошибка",
      "Поле ввода получает фокус",
      "Значение обрезается"
    ],
    "correctIndex": 2,
    "explanation": "Локальная директива vFocus выполняет свой хук mounted с элементом ввода, который вызывает на нём focus.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Что пишется в лог?\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>",
    "options": [
      "ready",
      "mounted",
      "undefined",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Колбэк onMounted выполняется после первоначальной вставки в DOM и пишет строку ready в лог.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "На какие абзацы влияет этот стиль?\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>",
    "options": [
      "Все абзацы в документе",
      "Ни на какие абзацы",
      "Только абзацы в родительских компонентах",
      "Только абзацы, отрендеренные этим компонентом"
    ],
    "correctIndex": 3,
    "explanation": "Scoped-стили добавляют уникальный атрибут к элементам этого компонента, поэтому селектор совпадает только с его собственными абзацами.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Что будет отрендерено для маршрута /users/42?\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>",
    "options": [
      "undefined",
      "42",
      "id",
      "/users/42"
    ],
    "correctIndex": 1,
    "explanation": "Динамический сегмент id доступен в route.params, поэтому абзац показывает 42.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Что отображается после одного клика, если store.n начинается с 0?\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>",
    "options": [
      "0",
      "undefined",
      "1",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Вызов действия хранилища увеличивает его состояние, и шаблон читает обновлённое значение 1.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "event-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Что проверяет этот тест?\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})",
    "options": [
      "Отрендеренный текст после клика равен 1",
      "Кнопка отключена",
      "Компонент испускает click",
      "Хранилище сбрасывается"
    ],
    "correctIndex": 0,
    "explanation": "Тест монтирует Counter, имитирует клик по его кнопке и утверждает, что текст обёртки равен 1.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Что возвращает renderToString здесь?\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))",
    "options": [
      "Узел DOM",
      "Promise со значением undefined",
      "Дерево виртуального DOM",
      "HTML-строку"
    ],
    "correctIndex": 3,
    "explanation": "Серверный рендерер сериализует приложение в HTML-строку, которую можно отправить клиенту до hydration.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Какой URL обрабатывает эта страница Nuxt?\n<!-- pages/about.vue -->\n<template><p>About</p></template>",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Файловая маршрутизация Nuxt по соглашению сопоставляет pages/about.vue с путём /about.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Что делает Vite при изменении этого SFC во время разработки?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>",
    "options": [
      "Всегда заставляет полностью перезагрузить страницу",
      "Компилирует только для production",
      "Горячо обновляет модуль, часто сохраняя состояние",
      "Удаляет предыдущий бандл"
    ],
    "correctIndex": 2,
    "explanation": "Dev-сервер Vite применяет Hot Module Replacement к SFC Vue, обновляя компонент без полной перезагрузки, когда это возможно.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Что показывается в абзаце после одного клика?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>",
    "options": [
      "0",
      "1",
      "2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "v-once рендерит абзац один раз, поэтому последующие изменения n не обновляют его текст.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Что будет отрендерено после присваивания?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>",
    "options": [
      "8",
      "2",
      "16",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Запись в сеттер computed делит присвоенное значение пополам и сохраняет 4 в n, что и рендерит шаблон.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Какое значение пишется в лог?\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>",
    "options": [
      "1",
      "2",
      "undefined",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "При включённом deep наблюдатель обходит вложенный объект и пишет в лог обновлённое значение b — 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Что пишется в лог?\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>",
    "options": [
      "undefined",
      "Proxy",
      "1",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRaw возвращает исходный объект позади прокси, и его свойство n хранит число 1.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>",
    "options": [
      "2",
      "1",
      "undefined",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Шаблон разворачивает ref, поэтому чтение s.n читает изменённый внутренний объект. shallowRef не отслеживает это изменение, но первоначальный рендер показывает 2.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>",
    "options": [
      "undefined",
      "[object Object]",
      "Ошибка",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "markRaw оставляет внутренний объект без прокси, но его обычное свойство n по-прежнему читается и рендерит 1.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "К чему может получить доступ родительский template ref?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>",
    "options": [
      "Ни к чему",
      "n",
      "К ошибке",
      "Только к приватной копии"
    ],
    "correctIndex": 1,
    "explanation": "В script setup экземпляр по умолчанию закрыт. defineExpose явно открывает n родительскому template ref.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "components"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>",
    "options": [
      "Ничего",
      "Обычный div",
      "Компонент Foo",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Синтаксис динамического компонента использует значение :is, чтобы выбрать, какой компонент рендерить, здесь — Foo.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "После ввода 5 каков typeof n?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>",
    "options": [
      "number",
      "string",
      "object",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор .number приводит допустимый числовой ввод, поэтому n хранит число 5, а typeof равен number.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Что находится в DOM?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>",
    "options": [
      "Нет элемента p",
      "p с display: block",
      "Ошибка",
      "p с display: none"
    ],
    "correctIndex": 3,
    "explanation": "v-show всегда рендерит элемент и переключает его инлайн-стиль display. При значении false абзац имеет display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Что будет отрендерено при отсутствии асинхронных зависимостей?\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>",
    "options": [
      "Loading",
      "1",
      "Оба",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Нет ничего в ожидании, поэтому Suspense немедленно рендерит слот по умолчанию, а fallback не используется.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Когда сообщение пишется в лог?\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>",
    "options": [
      "Во время setup",
      "При каждом рендере",
      "Когда компонент размонтируется",
      "Никогда"
    ],
    "correctIndex": 2,
    "explanation": "Хук onUnmounted срабатывает, когда экземпляр компонента демонтируется из DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Что пишется в лог по порядку?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>",
    "options": [
      "0, clean, 1",
      "0, 1",
      "clean, 1",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "Эффект немедленно пишет 0, выполняет свою очистку перед повторным запуском, а затем пишет новое значение 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Какое состояние показывается в Vue Devtools?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>",
    "options": [
      "count: undefined",
      "Состояние не показано",
      "count: \"2\"",
      "count: 2"
    ],
    "correctIndex": 3,
    "explanation": "Devtools перечисляет ref из setup в состоянии компонента с его развёрнутым числовым значением 2.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Что возвращает store.double?\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})",
    "options": [
      "3",
      "6",
      "undefined",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Геттер удваивает значение count в состоянии, равное 3, поэтому чтение store.double даёт 6.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Что делает этот скрипт?\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>",
    "options": [
      "Перезагружает страницу",
      "Выбрасывает ошибку",
      "Переходит к /about",
      "Ничего не делает"
    ],
    "correctIndex": 2,
    "explanation": "router.push выполняет программную навигацию к маршруту /about без полной перезагрузки страницы.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Что происходит во время hydration?\n<!-- server HTML: <p>server</p> -->\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>",
    "options": [
      "Предупреждение о несоответствии hydration, и рендерится клиентский текст",
      "Серверный текст остаётся навсегда",
      "Выбрасывается ошибка",
      "Ничего не рендерится"
    ],
    "correctIndex": 0,
    "explanation": "Клиентский текст отличается от серверной разметки, поэтому Vue предупреждает о несоответствии hydration и применяет клиентское значение.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Что пишется в лог после одного клика?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "После nextTick элемент списка уже отрендерен, поэтому запрос находит один элемент li.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>",
    "options": [
      "9",
      "1",
      "undefined",
      "Выбрасывается TypeError"
    ],
    "correctIndex": 1,
    "explanation": "Readonly-прокси отклоняет запись с предупреждением и сохраняет исходное значение, поэтому показывается 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Что будет отрендерено?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>",
    "options": [
      "4 4",
      "1 1",
      "1 4",
      "4 1"
    ],
    "correctIndex": 2,
    "explanation": "Spread копирует значение 1 один раз, а ref из toRefs остаётся связанным и после присваивания читается как 4.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Какое изменение shallowReactive отслеживает здесь?\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>",
    "options": [
      "Только замены свойств верхнего уровня",
      "Глубокие вложенные изменения",
      "Изменения CSS-классов",
      "Ничего вообще"
    ],
    "correctIndex": 0,
    "explanation": "shallowReactive отслеживает только свойства корневого уровня. Замена s.nested отслеживается, а изменение s.nested.n — нет.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  }
];
