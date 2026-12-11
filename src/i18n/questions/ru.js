// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> ru), identical otherwise.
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
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>\n```",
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
    "question": "Что будет выведено в лог?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>\n```",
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
    "question": "Что будет выведено в лог во время первоначального рендера?\n\n```\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>\n```",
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
    "question": "Учитывая Child, используемый как <Child title=\"Hello\" />, что будет отрендерено?\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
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
    "question": "Что получит слушатель родителя?\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />\n```",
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
    "question": "Родитель рендерит <Child>Hello</Child>. Что рендерит этот Child?\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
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
    "question": "Что возвращает inject(\"theme\", \"light\") у потомка?\n\n```\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>\n```",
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
    "question": "После вызова inc() чему равно n.value?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>\n```",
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
    "question": "Какой элемент остаётся в DOM?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>\n```",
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
    "question": "Что будет отрендерено после одного щелчка?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>\n```",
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
    "question": "Какой атрибут class будет отрендерен?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>\n```",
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
    "question": "После того как пользователь введёт yo в поле ввода, что отрендерит абзац?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "Куда вставляется DOM-узел абзаца?\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>\n```",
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
    "question": "Когда представление меняется на другой компонент, что происходит со старым компонентом?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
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
    "question": "Когда show меняется с false на true, какие классы добавляются в начале?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>\n```",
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
    "question": "Что отрендерит абзац?\n\n```\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>\n```",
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
    "question": "Что будет выведено в лог?\n\n```\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>\n```",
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
    "question": "Чему равно state.n после n++?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>\n```",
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
    "question": "Чему равно state.n после увеличения?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n```",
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
    "question": "Чему равно original.n после попытки изменения?\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>\n```",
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
    "question": "Что будет выведено в лог?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n```",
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
    "question": "Каков полный вывод в консоль?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>\n```",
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
    "question": "Каково итоговое отрендеренное значение?\n\n```\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>\n```",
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
    "question": "Родитель рендерит этот Child без свойства title. Что происходит в режиме разработки?\n\n```\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>\n```",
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
    "question": "Что происходит в режиме разработки?\n\n```\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />\n```",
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
    "question": "Какое значение будет внедрено?\n\n```\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>\n```",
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
    "question": "Что показывается, пока Async разрешается?\n\n```\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>\n```",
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
    "question": "Какое событие испускает этот дочерний компонент при изменении поля ввода?\n\n```\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>\n```",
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
    "question": "Для текущего маршрута /about что будет отрендерено?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>\n```",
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
    "question": "Что возвращает геттер double, когда count равен 1?\n\n```\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>\n```",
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
    "question": "В тесте Vue Test Utils что возвращает wrapper.text()?\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>\n```",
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
    "question": "Какая строка присваивается html?\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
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
    "question": "Учитывая этот файл по пути pages/about.vue, какой маршрут Nuxt будет сгенерирован?\n\n```\n<template><h1>About</h1></template>\n```",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Файловая маршрутизация Nuxt сопоставляет pages/about.vue маршруту /about. Путь файла ниже pages определяет путь URL.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Во время выполнения dev-сервера Vite что будет выведено в лог?\n\n```\n<script>\nconsole.log(import.meta.env.MODE)\n</script>\n```",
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
    "question": "Вызывает ли это изменение повторный рендер shallowRef?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "Какой count будет отрендерен?\n\n```\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>\n```",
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
    "question": "Что делает обработчик щелчка?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>\n```",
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
    "question": "Какие атрибуты будут отрендерены на div?\n\n```\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>\n```",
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
    "question": "Какой абзац будет отрендерен?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>\n```",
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
    "question": "Что будет выведено в лог?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>\n```",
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
    "question": "Когда вызывается clearInterval?\n\n```\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>\n```",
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
    "question": "Что будет отрендерено, если потомок внедрит этот же ref?\n\n```\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "Какое имя компонента появляется в Vue Devtools?\n\n```\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>\n```",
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
    "question": "Что отрендерит абзац после одного щелчка?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>\n```",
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
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>\n```",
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
    "question": "После того как пользователь введёт hi в поле ввода, что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "Что будет отрендерено после одного клика?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>\n```",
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
    "question": "Какой класс на div?\n\n```\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>\n```",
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
    "question": "Каков инлайн-стиль?\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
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
    "question": "При отмеченных флажках A и C что хранится в picked?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>\n```",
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
    "question": "Где span появляется в DOM?\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>\n```",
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
    "question": "Что показывается, пока асинхронный дочерний компонент разрешается?\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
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
    "question": "Когда show становится false, что пишется в лог?\n\n```\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>\n```",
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
    "question": "Во время анимации ухода какой класс применяется на протяжении всей фазы ухода?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>\n```",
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
    "question": "Что директива пишет в лог при монтировании?\n\n```\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>\n```",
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
    "question": "Что будет отрендерено после одного клика?\n\n```\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>\n```",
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
    "question": "Что будет отрендерено после одного клика?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>\n```",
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
    "question": "Сколько раз колбэк пишет в лог?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>\n```",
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
    "question": "При <Child title=\"Hi\" /> что будет отрендерено?\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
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
    "question": "Что получает родительский слушатель?\n\n```\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />\n```",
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
    "question": "При отсутствии содержимого слота от родителя что рендерит дочерний компонент?\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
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
    "question": "Что рендерит Child?\n\n```\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>\n```",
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
    "question": "После деструктуризации и инкремента что будет отрендерено?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>\n```",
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
    "question": "Что происходит при присвоении state.n значения 2?\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "Что пишется в лог изначально?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>\n```",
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
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>\n```",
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
    "question": "Какой инлайн-стиль рендерится?\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>\n```",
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
    "question": "Что будет отрендерено после разворота массива?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>\n```",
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
    "question": "Какое значение n после ввода 3?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>\n```",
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
    "question": "Что происходит при клике?\n\n```\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>\n```",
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
    "question": "Какие классы применяются?\n\n```\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>\n```",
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
    "question": "Где рендерится span, когда disabled равно true?\n\n```\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>\n```",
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
    "question": "После разрешения асинхронного компонента что показывается?\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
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
    "question": "Какой дочерний компонент кэшируется?\n\n```\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>\n```",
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
    "question": "Какие элементы получают классы анимации списка?\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>\n```",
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
    "question": "После того как n становится 1, что директива пишет в лог?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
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
    "question": "Какой метод выполняется?\n\n```\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>\n```",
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
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>\n```",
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
    "question": "Когда текст обновляется в этом шаблоне?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "Что будет отрендерено после клика?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>\n```",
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
    "question": "Каков инлайн-стиль?\n\n```\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>\n```",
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
    "question": "Какая директива удаляет свой элемент из DOM?\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>\n```",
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
    "question": "Когда view меняется, что происходит с предыдущим компонентом?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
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
    "question": "Какой класс используется для первоначального появления с appear?\n\n```\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>\n```",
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
    "question": "Что пишется в лог при монтировании?\n\n```\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>\n```",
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
    "question": "Какие хуки пишут в лог при монтировании?\n\n```\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>\n```",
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
    "question": "Какой хук пишет в лог первым?\n\n```\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>\n```",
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
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>\n```",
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
    "question": "Что показывается после одного клика по кнопке?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>\n```",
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
    "question": "Что пишется в лог после переназначения n?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "Что будет отрендерено после изменения state.x?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>\n```",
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
    "question": "Какое значение остаётся в этом readonly-объекте?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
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
    "question": "Что пишется в лог после клика по кнопке?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>\n```",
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
    "question": "Какой текст будет отрендерен?\n\n```\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>\n```",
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
    "question": "Что будет отрендерено после двух кликов?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "Какой класс применяется к div?\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>\n```",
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
    "question": "Каков инлайн-цвет?\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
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
    "question": "Что рендерит Child при использовании как <Child msg=\"Hi\" />?\n\n```\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>\n```",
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
    "question": "Каков полезный груз события inc после одного клика?\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>\n```",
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
    "question": "Что будет отрендерено, когда содержимое слота не предоставлено?\n\n```\n<template><p><slot>Default</slot></p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>\n```",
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
    "question": "Что происходит с состоянием Child при выключении и включении?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>\n```",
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
    "question": "Где вставлен абзац?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>\n```",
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
    "question": "Что происходит, когда show становится false?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>\n```",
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
    "question": "Что происходит при монтировании?\n\n```\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>\n```",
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
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "На какие абзацы влияет этот стиль?\n\n```\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>\n```",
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
    "question": "Что будет отрендерено для маршрута /users/42?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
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
    "question": "Что отображается после одного клика, если store.n начинается с 0?\n\n```\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>\n```",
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
    "question": "Что проверяет этот тест?\n\n```\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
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
    "question": "Что возвращает renderToString здесь?\n\n```\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))\n```",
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
    "question": "Какой URL обрабатывает эта страница Nuxt?\n<!-- pages/about.vue -->\n\n```\n<template><p>About</p></template>\n```",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Файловая маршрутизация Nuxt по соглашению сопоставляет pages/about.vue с путём /about.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Что делает Vite при изменении этого SFC во время разработки?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>\n```",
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
    "question": "Что показывается в абзаце после одного клика?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>\n```",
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
    "question": "Что будет отрендерено после присваивания?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>\n```",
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
    "question": "Какое значение пишется в лог?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>\n```",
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
    "question": "К чему может получить доступ родительский template ref?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>\n```",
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
    "question": "После ввода 5 каков typeof n?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>\n```",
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
    "question": "Что находится в DOM?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>\n```",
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
    "question": "Что будет отрендерено при отсутствии асинхронных зависимостей?\n\n```\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>\n```",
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
    "question": "Когда сообщение пишется в лог?\n\n```\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "Что пишется в лог по порядку?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "Какое состояние показывается в Vue Devtools?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>\n```",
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
    "question": "Что возвращает store.double?\n\n```\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})\n```",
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
    "question": "Что делает этот скрипт?\n\n```\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>\n```",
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
    "question": "Что происходит во время hydration?\n<!-- server HTML: <p>server</p> -->\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>\n```",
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
    "question": "Что пишется в лог после одного клика?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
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
    "question": "Что будет отрендерено?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>\n```",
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
    "question": "Какое изменение shallowReactive отслеживает здесь?\n\n```\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Что происходит с атрибутом class, не объявленным как prop у дочернего компонента с одним корневым элементом?",
    "options": [
      "Он проваливается (fallthrough) к корневому элементу дочернего компонента и объединяется с уже существующим там class",
      "Он отбрасывается, если дочерний компонент не объявит его в defineProps",
      "Он рендерится как соседний текстовый узел после компонента",
      "Он становится частью имени компонента в Devtools"
    ],
    "correctIndex": 0,
    "explanation": "Необъявленные атрибуты — это fallthrough-атрибуты. Vue применяет их к корневому элементу, объединяя значения class и style с уже существующими.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Какой вывод шаблона вставляет необработанный HTML вместо того, чтобы рендерить значение как экранированный текст?",
    "options": [
      "Интерполяция {{ html }}",
      "Директива v-html",
      "Директива v-text",
      "Привязка атрибута :title"
    ],
    "correctIndex": 1,
    "explanation": "Интерполяция в двойных фигурных скобках и v-text рендерят значения как текст, поэтому разметка экранируется. v-html устанавливает innerHTML, поэтому недоверенный ввод с v-html — это риск XSS.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Что рендерит <p v-pre>{{ raw }}</p>?",
    "options": [
      "Он скрывает абзац, пока приложение не смонтируется",
      "Он рендерит выражение один раз и замораживает его",
      "Он пропускает компиляцию и показывает буквальный текст с двойными фигурными скобками",
      "Он экранирует текст, чтобы он отображался как сущность HTML"
    ],
    "correctIndex": 2,
    "explanation": "v-pre пропускает компиляцию элемента и его потомков. Поэтому браузер показывает двойные фигурные скобки как буквальный текст, а не вычисляет их.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Какое действие повторно запускает реактивный эффект, прочитавший state.count через прокси reactive()?",
    "options": [
      "Чтение другого свойства того же объекта",
      "Повторное присваивание локальной переменной, содержащей прокси",
      "Вызов JSON.stringify для прокси",
      "Изменение state.count на новое значение"
    ],
    "correctIndex": 3,
    "explanation": "Чтение свойства внутри эффекта записывает это свойство как зависимость. Запись нового значения в то же свойство через прокси затем запускает эффект.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Когда ref() содержит объект, например ref({ nested: { n: 1 } }), насколько реактивен этот объект?",
    "options": [
      "Его объектное значение преобразуется в реактивный прокси, поэтому .value.nested.n остаётся реактивным",
      "Отслеживается только сама замена .value, но никогда его свойства",
      "Его становится невозможно изменять через .value",
      "Он замораживается, если снова не пропустить через reactive()"
    ],
    "correctIndex": 0,
    "explanation": "ref() глубоко преобразует объектные значения, чем и отличается от shallowRef. Вложенные изменения через .value отслеживаются, а shallowRef отслеживал бы только замену .value.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Что возвращает повторный вызов reactive(obj) с тем же объектом?",
    "options": [
      "Новый независимый прокси каждый раз",
      "Тот же закэшированный прокси для этого целевого объекта",
      "Ошибку в режиме разработки",
      "Неглубокую копию свойств объекта"
    ],
    "correctIndex": 1,
    "explanation": "Vue кэширует прокси по целевому объекту, поэтому повторные вызовы reactive() возвращают тот же прокси. Две ссылки поэтому наблюдают и запускают одно и то же реактивное состояние.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Чтобы присваивание вида doubled.value = 8 управляло исходным ref, computed должен быть определён в какой форме?",
    "options": [
      "Только функцией-геттером, поскольку сеттер выводится автоматически",
      "Обычным ref в паре с watchEffect",
      "Объектом с функциями get и set",
      "Обёрткой readonly вокруг геттера"
    ],
    "correctIndex": 2,
    "explanation": "Функциональная форма computed доступна только для чтения. Объект с get и set делает его записываемым, при этом set решает, как присваиваемое значение обновляет его источники.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "Чем watch(source, cb, { flush: \"sync\" }) отличается от тайминга flush по умолчанию?",
    "options": [
      "Он запускает колбэк только во время серверного рендеринга",
      "Он группирует все изменения до следующего тика",
      "Он никогда не запускается, поскольку sync-наблюдатели отключены",
      "Он запускает колбэк немедленно при каждом изменении, до обновления DOM"
    ],
    "correctIndex": 3,
    "explanation": "Flush наблюдателя по умолчанию — pre, перед обновлениями компонента. flush: sync вызывает колбэк немедленно при изменении источника, что может происходить чаще.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Когда в жизненном цикле компонента запускается onBeforeUnmount?",
    "options": [
      "Непосредственно перед размонтированием экземпляра компонента и его DOM",
      "После полного удаления компонента из DOM",
      "Только на сервере во время hydration",
      "Каждый раз при монтировании соседнего компонента"
    ],
    "correctIndex": 0,
    "explanation": "onBeforeUnmount запускается, пока компонент ещё присутствует, перед разборкой. Он парный к onUnmounted, который запускается после завершения удаления.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Дочерний компонент объявляет maxCount как prop типа Number. Как его обычно передают как статический атрибут в шаблоне?",
    "options": [
      "maxcount=\"3\", точным совпадением с именем prop в нижнем регистре",
      "max-count=\"3\", в kebab-case для camelCase-prop",
      ":maxCount=\"prop-name\", синтаксисом атрибута в обоих случаях",
      "maxCount:3, синтаксисом двоеточия в имени атрибута"
    ],
    "correctIndex": 1,
    "explanation": "Имена атрибутов HTML нечуствительны к регистру, поэтому шаблоны Vue используют kebab-case. Компилятор отображает max-count на объявление prop maxCount в camelCase.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Во что по умолчанию компилируется v-model:title=\"page\" на компоненте?",
    "options": [
      "Атрибут title плюс нативный слушатель события title в DOM",
      "Prop с именем modelValue плюс событие update:modelValue",
      "Prop с именем title плюс событие update:title",
      "Слот с именем title плюс событие submit"
    ],
    "correctIndex": 2,
    "explanation": "Аргумент после v-model переименовывает контракт по умолчанию. v-model:title привязывает prop title и слушает update:title, оставляя modelValue неиспользованным.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props",
      "emits"
    ]
  },
  {
    "id": 312,
    "type": "theoretical",
    "question": "Как родитель передаёт содержимое для слота с именем header?",
    "options": [
      "Помещая содержимое между тегами дочернего компонента без элемента template",
      "Передавая дочернему компоненту строку prop header",
      "Написав <Child header=\"...\" /> на теге",
      "Написав <template #header>...</template> внутри тегов дочернего компонента"
    ],
    "correctIndex": 3,
    "explanation": "Именованные слоты заполняются элементами template с краткой записью #name. Содержимое, помещённое непосредственно между тегами, вместо этого попадает в слот по умолчанию.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Где в компоненте нужно вызывать inject(), чтобы инжекция надёжно разрешалась?",
    "options": [
      "Синхронно во время setup(), пока активен текущий экземпляр",
      "Внутри колбэка setTimeout, зарегистрированного в setup",
      "Внутри onMounted, после первого рендера",
      "В любом обработчике событий, определённом в компоненте"
    ],
    "correctIndex": 0,
    "explanation": "provide/inject разрешаются через активный экземпляр во время setup. Более поздний вызов inject теряет этот контекст, поэтому он должен выполняться синхронно в setup.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Композабл принимает параметр, который вызывающие могут передавать как ref, геттер или обычное значение. Какой помощник нормализует его для чтения?",
    "options": [
      "markRaw(param)",
      "toValue(param)",
      "toRaw(param)",
      "isReactive(param)"
    ],
    "correctIndex": 1,
    "explanation": "toValue разворачивает ref, вызывает функции-геттеры и возвращает обычные значения без изменений. Он позволяет одному параметру композабла принимать реактивно любую из этих форм.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "В Vue 3.4 и позже какой макрос <script setup> создаёт двустороннюю привязку модели внутри дочернего компонента?",
    "options": [
      "defineProps",
      "defineEmits",
      "defineModel",
      "defineExpose"
    ],
    "correctIndex": 2,
    "explanation": "defineModel возвращает ref, синхронизированный со значением v-model родителя. Присваивание ему испускает соответствующее событие update без рукописных props и emits.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "composition-api",
      "sfc"
    ]
  },
  {
    "id": 316,
    "type": "theoretical",
    "question": "В цепочке v-if / v-else-if / v-else что происходит, когда первое условие истинно?",
    "options": [
      "Рендерится каждая ветвь с истинным условием",
      "Рендерится только ветвь v-else",
      "Vue выбрасывает ошибку, поскольку условия соседей не связаны",
      "Остальные ветви пропускаются, даже если их условия истинны"
    ],
    "correctIndex": 3,
    "explanation": "Цепочка оценивается по порядку, и побеждает первая истинная ветвь. Условия более поздних ветвей не оцениваются для рендеринга после совпадения более ранней ветви.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "По чему итерируется v-for=\"n in 3\"?",
    "options": [
      "По числам 1, 2 и 3",
      "По индексам 0, 1 и 2",
      "По трём значениям undefined",
      "По символам строки \"3\""
    ],
    "correctIndex": 0,
    "explanation": "Числовой диапазон в v-for начинается с 1. Поэтому v-for=\"n in 3\" присваивает n значения 1, затем 2, затем 3.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Что меняет модификатор события .self в обработчике клика?",
    "options": [
      "Он предотвращает действие по умолчанию, не останавливая распространение",
      "Он запускает обработчик только когда целью события является сам элемент",
      "Он регистрирует обработчик на экземпляре компонента вместо этого",
      "Он заставляет обработчик выполняться на фазе захвата"
    ],
    "correctIndex": 1,
    "explanation": "Без .self обработчик также срабатывает на клики, всплывающие от потомков. С .self он игнорируется, если event.target не является элементом, к которому привязан обработчик.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Как Vue рендерит :style=\"{ fontSize: size + \"px\" }\" при size = 12?",
    "options": [
      "Он записывает буквальный атрибут fontSize, который браузеры игнорируют",
      "Он преобразует значение через toString и отбрасывает суффикс px",
      "Он устанавливает стилевое свойство fontSize в camelCase, применяемое как font-size: 12px в DOM",
      "Он работает только для свойств, уже записанных в kebab-case"
    ],
    "correctIndex": 2,
    "explanation": "Ключи объекта стилей могут быть в camelCase; Vue применяет их как стилевые свойства. fontSize становится CSS-свойством font-size с заданным значением.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "При <select multiple v-model=\"picked\"> значение какой формы хранит picked?",
    "options": [
      "Одну строку со всеми выборами, соединёнными запятыми",
      "Объект, отображающий каждое значение option в boolean",
      "Индекс последнего выбранного option",
      "Массив значений выбранных option"
    ],
    "correctIndex": 3,
    "explanation": "Множественный select привязывает массив. Каждый элемент — это значение одного выбранного option с применением правил true-value/false-value, когда они присутствуют.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Что меняет prop defer у Teleport?",
    "options": [
      "Он откладывает разрешение цели до момента после монтирования родительского компонента",
      "Он скрывает телепортированное содержимое до срабатывания таймера",
      "Он рендерит содержимое на месте только во время SSR",
      "Он создаёт вторую копию содержимого в цели"
    ],
    "correctIndex": 0,
    "explanation": "Без defer Teleport разрешает цель во время монтирования. С defer разрешение ждёт, пока окружающий компонент не смонтируется, что помогает, когда цель рендерит этот компонент.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Как ведёт себя вложенный Suspense внутри слота по умолчанию внешнего Suspense?",
    "options": [
      "Он игнорируется до разрешения внешней границы",
      "Он образует собственную границу, показывая собственный fallback, пока внешнее содержимое уже видно",
      "Он заменяет внешний fallback везде на странице",
      "Его можно использовать только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Каждый Suspense — это независимая асинхронная граница. Вложенный может показывать свой fallback внутри уже раскрытого внешнего содержимого, не блокируя внешнюю границу снова.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Что делает prop max у KeepAlive, когда кэш превышает его?",
    "options": [
      "Он выбрасывает ошибку и отключает кэширование",
      "Он прекращает рендеринг вновь активированных компонентов",
      "Он вытесняет наименее недавно использованный закэшированный компонент",
      "Он дублирует новейший компонент в кэше"
    ],
    "correctIndex": 2,
    "explanation": "max ограничивает число экземпляров компонентов, которые KeepAlive сохраняет. При превышении лимита наименее недавно использованная запись вытесняется и при следующем появлении смонтируется заново.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "При <Transition mode=\"in-out\"> как старый и новый элементы анимируются при замене?",
    "options": [
      "Оба входят и уходят одновременно, как в режиме по умолчанию",
      "Старый элемент уходит, затем задержка, затем новый элемент входит",
      "Ни один элемент не анимируется; mode влияет только на имена CSS-классов",
      "Новый элемент входит первым, и только затем уходит старый элемент"
    ],
    "correctIndex": 3,
    "explanation": "in-out обращает порядок по умолчанию. Входящий элемент сначала проходит свою анимацию входа, и уходящий элемент уходит только после её завершения.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "В пользовательской директиве, используемой как v-drag.right=\"data\", где можно прочитать модификатор right?",
    "options": [
      "binding.modifiers.right внутри хуков директивы",
      "el.modifiers.right на элементе DOM",
      "binding.arg как строка \"right\"",
      "Имя директивы переписывается в v-drag-right"
    ],
    "correctIndex": 0,
    "explanation": "Модификаторы после точки собираются в binding.modifiers в виде карты имя-в-boolean. Аргумент после двоеточия вместо этого появлялся бы как binding.arg.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Что app.mixin(mixinObject) добавляет приложению Vue?",
    "options": [
      "Миксин, применяемый только к экземпляру корневого компонента",
      "Глобальные опции миксина, объединяемые с каждым компонентом по тем же правилам слияния",
      "CSS-сброс, вставляемый в каждый однофайловый компонент",
      "Замену глобального реестра компонентов"
    ],
    "correctIndex": 1,
    "explanation": "Глобальный миксин объединяется с каждым компонентом, созданным приложением. Его хуки и опции следуют обычной стратегии слияния миксинов, при этом глобальные хуки выполняются раньше локальных.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Что случилось с опцией filters при переходе от Vue 2 к Options API в Vue 3?",
    "options": [
      "Она сохранилась, но переехала в опцию data",
      "Она стала способом форматирования значений в шаблоне по умолчанию",
      "Она была удалена, поэтому форматирование следует делать методами или вычисляемыми свойствами",
      "Теперь она работает только для пайпов внутри выражений с двойными фигурными скобками"
    ],
    "correctIndex": 2,
    "explanation": "Vue 3 полностью удалил filters. Рекомендуемые замены — обычные методы или вычисляемые свойства, вызываемые из выражения шаблона.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Функция setup() использует top-level await для загрузки данных. Что должно обеспечивать её использование?",
    "options": [
      "Родителя с v-model, привязанным к результату",
      "Обёртку KeepAlive, чтобы промис кэшировался",
      "Глобальный миксин, автоматически разрешающий промисы",
      "Предка-границу Suspense для обработки ожидающего асинхронного setup"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронный setup делает компонент асинхронной зависимостью. Он должен находиться внутри Suspense, который рендерит fallback до разрешения промиса setup.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "В SFC с <style module> как шаблон ссылается на класс с именем title?",
    "options": [
      "Через $style.title из карты классов CSS-модуля",
      "Записывая сгенерированное хешированное имя класса вручную",
      "Через prop с именем titleStyle, переданный родителем",
      "Только повторяя обычное имя класса, поскольку модули игнорируются"
    ],
    "correctIndex": 0,
    "explanation": "Блок стилей с атрибутом module обрабатывается как CSS-модуль. Vue предоставляет сгенерированную карту имён классов шаблону как $style.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Чем становится каждое свойство, возвращаемое toRefs(reactiveObject)?",
    "options": [
      "Обычным снимком значения, скопированным в момент вызова",
      "Ref, остающимся связанным с исходным реактивным свойством",
      "Readonly-прокси всего объекта",
      "Вычисляемым свойством без сеттера"
    ],
    "correctIndex": 1,
    "explanation": "toRefs преобразует каждое перечисляемое свойство в ref, привязанный к источнику. Чтение или запись в ref читает или пишет свойство реактивного объекта.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Если const ro = readonly({ nested: { n: 1 } }), что происходит при ro.nested.n = 2?",
    "options": [
      "Защищён только корневой объект, поэтому вложенная запись успешно проходит",
      "Создаётся совершенно новая записываемая копия nested",
      "Вложенный объект также readonly, поэтому запись предупреждается и игнорируется",
      "Присваивание разворачивает nested в обычный реактивный объект"
    ],
    "correctIndex": 2,
    "explanation": "readonly() по умолчанию глубокий: вложенные объекты, читаемые через прокси, тоже readonly. shallowReadonly — вариант, защищающий только корневой уровень.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Как watchEffect(fn, { flush: \"post\" }) меняет момент запуска эффекта?",
    "options": [
      "Только на сервере, во время предзагрузки данных SSR",
      "Перед рендером компонента, как flush \"pre\"",
      "Один раз при запуске приложения и никогда снова",
      "После обновлений DOM компонента, вызванных его отслеживаемыми изменениями"
    ],
    "correctIndex": 3,
    "explanation": "Post-flush запускает эффекты после обновлений DOM, что подходит эффектам, которые должны читать обновлённый DOM. Flush pre по умолчанию запускается перед перерендером компонента.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Что возвращает вызов nextTick() без колбэка?",
    "options": [
      "Промис, который разрешается после сброса текущих реактивных обновлений",
      "Текущий узел DOM корневого компонента",
      "Ref, содержащий следующее ожидающее значение",
      "Немедленно undefined во всех сборках Vue"
    ],
    "correctIndex": 0,
    "explanation": "nextTick возвращает промис, когда колбэк не задан. Ожидание его продолжает работу после завершения запланированных задач и обновлений DOM текущего тика.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Зачем писать компонент маршрута как () => import(\"./Settings.vue\") в Vue Router?",
    "options": [
      "Это регистрирует компонент глобально в роутере",
      "Это лениво загружает чанк этого маршрута только при посещении маршрута",
      "Это делает компонент доступным во время SSR без бандла",
      "Это преобразует компонент в хранилище Pinia"
    ],
    "correctIndex": 1,
    "explanation": "Динамический импорт в записи маршрута откладывает загрузку кода компонента. Браузер загружает этот чанк при первой навигации, а не в начальном бандле.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "После деструктуризации хранилища Pinia в setup какой вызов сохраняет реактивность состояния и геттеров в компонентах?",
    "options": [
      "const { count } = store, поскольку деструктуризация отслеживается автоматически",
      "Передача store через toRefs(store) с игнорированием помощников Pinia",
      "const { count, double } = storeToRefs(store)",
      "Чтение store.$state непосредственно в шаблоне"
    ],
    "correctIndex": 2,
    "explanation": "Обычная деструктуризация теряет реактивность хранилища. storeToRefs возвращает ref, связанные с состоянием и геттерами, сохраняя обновления после деструктуризации.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Какая возможность Vue Devtools специфична для сборок разработки?",
    "options": [
      "Профилирование продакшн-бандла для удаления неиспользуемого кода",
      "Деплой проверяемого приложения на GitHub Pages",
      "Компиляция SFC в функции рендера в браузере",
      "Проверка живого дерева компонентов и редактирование состояния компонента в панели"
    ],
    "correctIndex": 3,
    "explanation": "Devtools подключается к dev-хуку рантайма. Он может показывать дерево компонентов с props, data и computed-значениями и позволять разработчикам настраивать состояние при отладке.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "В Vue Test Utils что делает wrapper.find(\"input\").setValue(\"hi\") на текстовом поле ввода?",
    "options": [
      "Устанавливает значение поля и отправляет событие input, чтобы v-model обновился",
      "Отправляет охватывающую форму и запускает навигацию",
      "Непосредственно присваивает свойству data компонента с именем hi",
      "Только меняет узел DOM, не вызывая никакого события"
    ],
    "correctIndex": 0,
    "explanation": "setValue записывает значение элемента и вызывает событие input для текстовых полей. Привязанное через v-model значение поэтому обновляется точно так же, как при реальном вводе.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Для данных SSR, загруженных на сервере, что страница также должна передать клиенту?",
    "options": [
      "Исходные файлы сервера, чтобы клиент компилировал те же компоненты",
      "Загруженное состояние, сериализованное в HTML, чтобы hydration повторно использовал его вместо повторной загрузки",
      "Только строку запроса маршрута, поскольку состояние восстанавливается из URL",
      "Ничего, поскольку каждая загрузка автоматически повторяется во время hydration"
    ],
    "correctIndex": 1,
    "explanation": "SSR-приложения встраивают загруженное сервером состояние в документ. Клиент выполняет hydration с этим состоянием, а не загружает те же данные снова, избегая вспышки или несоответствия.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "reactivity"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "В Nuxt 3 какой файл создаёт маршрут /users/42?",
    "options": [
      "pages/users/42.vue как буквальная числовая страница",
      "pages/users-id.vue с дефисом, обозначающим параметр",
      "pages/users/[id].vue с динамическим сегментом в скобках",
      "server/routes/users.vue как API-эндпоинт"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt использует синтаксис в скобках для динамических сегментов маршрута. pages/users/[id].vue соответствует /users/42, где id доступен как параметр маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Какие переменные окружения Vite открывает клиентскому коду через import.meta.env?",
    "options": [
      "Каждую переменную из окружения оболочки",
      "Переменные, хранящиеся в любом файле .env независимо от имени",
      "Только переменные, на которые ссылается конфигурация роутера",
      "Только переменные, имена которых начинаются с VITE_"
    ],
    "correctIndex": 3,
    "explanation": "Vite намеренно открывает клиентскому коду только переменные с префиксом. Префиксы, такие как VITE_, не допускают попадание серверных секретов в браузерный бандл.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Что делает v-memo=\"[expr]\" на поддереве в шаблоне?",
    "options": [
      "Пропускает обновление этого поддерева, когда перечисленные зависимости не изменились",
      "Мемоизирует весь компонент в кэше браузера",
      "Хранит узлы DOM в localStorage между визитами",
      "Преобразует поддерево в серверный фрагмент"
    ],
    "correctIndex": 0,
    "explanation": "v-memo сокращает перерендеринг своего поддерева. Когда массив зависимостей не изменился, Vue повторно использует предыдущее дерево vnode этого блока.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Компонент зарегистрирован как UserCard. Какой тег шаблона разрешает его в SFC-шаблоне?",
    "options": [
      "Только <UserCard>, поскольку kebab-case никогда не разрешает",
      "<user-card> разрешением kebab-case в PascalCase, а также <UserCard>",
      "Только <usercard>, имя регистрации в нижнем регистре",
      "Ни один; зарегистрированные имена нельзя использовать в шаблонах"
    ],
    "correctIndex": 1,
    "explanation": "Vue разрешает имена компонентов в формах PascalCase и kebab-case. Регистрация UserCard делает и <UserCard>, и <user-card> пригодными для использования в шаблонах.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "shallowRef содержит объект, изменяемый на месте. Какой помощник заставляет зависимые эффекты повторно выполниться?",
    "options": [
      "Один только nextTick(), без изменения состояния",
      "toRaw(state.value)",
      "triggerRef(state)",
      "markRaw(state.value)"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef не отслеживает вложенные изменения. triggerRef вручную уведомляет эффекты, зависящие от ref, что полезно после изменения на месте.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref",
      "performance"
    ]
  },
  {
    "id": 344,
    "type": "theoretical",
    "question": "Функция-валидатор prop возвращает false для переданного значения. Что происходит в сборке разработки?",
    "options": [
      "Значение отклоняется, и prop становится undefined",
      "Компонент не монтируется, и приложение останавливается",
      "Vue тихо приводит значение к объявленному типу",
      "Vue пишет предупреждение, но значение всё равно передаётся дочернему компоненту"
    ],
    "correctIndex": 3,
    "explanation": "Валидаторы — это проверки времени разработки. Возврат false предупреждает разработчика, но Vue не приводит и не блокирует значение.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "devtools"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Что получает родитель, написав <template v-slot:item=\"slotProps\"> вокруг содержимого слота?",
    "options": [
      "Объект props, которые дочерний компонент передаёт этому scoped-слоту",
      "Сам экземпляр дочернего компонента",
      "Строку, содержащую разметку fallback-слота",
      "Элемент DOM, в который рендерится слот"
    ],
    "correctIndex": 0,
    "explanation": "Scoped-слоты — это функции от slot props, поставляемых дочерним компонентом. v-slot:item называет аргумент, который содержимое родителя может деструктурировать и использовать.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "watch(() => state.user.name, cb) отслеживает, какие изменения запускают cb?",
    "options": [
      "Любое изменение где-либо в state, поскольку state реактивен",
      "Изменения свойств, которые читает геттер, здесь state.user и state.user.name",
      "Только полную замену объекта state",
      "Никакие изменения, поскольку геттеры не являются допустимыми источниками watch"
    ],
    "correctIndex": 1,
    "explanation": "Источник-геттер отслеживает всё, что он читает во время вычисления. Замена user или изменение его имени повторно запускает геттер и может вызвать колбэк.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Когда onServerPrefetch запускается для компонента в SSR-приложении?",
    "options": [
      "В браузере, непосредственно перед сообщением о несоответствиях hydration",
      "После монтирования клиентского приложения, чтобы прогреть его кэш",
      "На сервере, где асинхронная работа может завершиться до отправки HTML",
      "Только при вытеснении кэша KeepAlive"
    ],
    "correctIndex": 2,
    "explanation": "onServerPrefetch позволяет компоненту выполнять асинхронную загрузку данных во время SSR. Рендеринг ждёт эти промисы, поэтому компоненты могут включать дождавшиеся данные.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Какая операция над массивом ref в реактивном состоянии запускает перерендер v-for по нему?",
    "options": [
      "Изменение отсоединённой обычной копии массива",
      "Прямая сортировка узлов DOM через appendChild",
      "Чтение длины массива в консоли",
      "Вызов list.push(newItem) на реактивном массиве"
    ],
    "correctIndex": 3,
    "explanation": "Методы изменения массива перехватываются реактивным прокси. Поэтому push уведомляет эффекты, такие как рендер v-for, прочитавшие массив.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Что делает модификатор .trim на текстовом поле с v-model?",
    "options": [
      "Обрезает окружающие пробелы связанного значения при вводе",
      "Удаляет все пробелы внутри значения, включая пробелы между словами",
      "Обрезает имя компонента в Devtools",
      "Проверяет, что значение не начинается с цифр"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор .trim при синхронизации поля удаляет начальные и конечные пробелы. Внутренние пробелы между словами сохраняются.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "У чекбокса есть v-model=\"agree\" true-value=\"yes\" false-value=\"no\". Когда он отмечен, что хранит agree?",
    "options": [
      "Логическое true",
      "Строку \"yes\"",
      "Значение атрибута name чекбокса",
      "Массив, содержащий \"yes\""
    ],
    "correctIndex": 1,
    "explanation": "true-value и false-value заменяют значения по умолчанию. Отметка чекбокса присваивает \"yes\", а снятие отметки присваивает \"no\".",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Родитель рендерит <Child id=\"card\" title=\"Hello\" />, Child объявляет только prop title, а его корневой шаблон — <p>Hi</p>. Какой DOM создаёт дочерний компонент?",
    "options": [
      "<p id=\"card\" title=\"Hello\">Hi</p>",
      "<p title=\"Hello\">Hi</p>",
      "<p id=\"card\">Hi</p>",
      "<div id=\"card\"><p>Hi</p></div>"
    ],
    "correctIndex": 2,
    "explanation": "title потребляется как объявленный prop и не рендерится как атрибут. Необъявленный id проваливается к единственному корневому элементу.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Какой текст показывает этот абзац?\n\n```\n<script setup>\nconst html = \"<b>Bold</b>\"\n</script>\n<template><p v-text=\"html\">fallback</p></template>\n```",
    "options": [
      "Bold, отрендеренный с жирной разметкой",
      "Только fallback-текст",
      "Ничего, поскольку v-text очищает элемент",
      "Буквальный текст <b>Bold</b>"
    ],
    "correctIndex": 3,
    "explanation": "v-text присваивает textContent, поэтому символы разметки показываются буквально. Исходное fallback-содержимое заменяется значением как текстом.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nconst n = 7\n</script>\n<template><p v-pre>{{ n }}</p></template>\n```",
    "options": [
      "{{ n }}",
      "7",
      "undefined",
      "Пустой абзац"
    ],
    "correctIndex": 0,
    "explanation": "v-pre предотвращает компиляцию поддерева элемента. Двойные фигурные скобки трактуются как обычный текст, поэтому показывается буквальное {{ n }}.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Что отрендерено после присваивания?\n\n```\n<script setup>\nimport { reactive, computed } from \"vue\"\nconst state = reactive({ count: 2 })\nconst doubled = computed(() => state.count * 2)\nstate.count = 4\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "8",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Computed прочитал state.count, поэтому зависит от этого свойства. Установка count в 4 инвалидирует его, и следующее чтение вычисляет 8.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Что отрендерено после замены?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value = { n: 9 }\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "9",
      "Ошибка в консоли"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef отслеживает саму замену .value. Присваивание нового объекта запускает зависимые, и шаблон разворачивает ref для чтения n как 9.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst target = { n: 1 }\nconst a = reactive(target)\nconst b = reactive(target)\nconsole.log(a === b)\n</script>\n```",
    "options": [
      "false, поскольку каждый вызов оборачивает отдельно",
      "undefined, поскольку прокси нельзя сравнивать",
      "true только в сборках разработки",
      "true, поскольку Vue кэширует один прокси на целевой объект"
    ],
    "correctIndex": 3,
    "explanation": "Vue кэширует прокси, созданный для целевого объекта. Повторный вызов reactive() с той же целью возвращает точно тот же закэшированный прокси.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Что отрендерено после присваивания?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst d = computed({ get: () => n.value * 10, set: (v) => { n.value = v - 1 } })\nd.value = 10\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "9",
      "10",
      "100",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "Присваивание записываемому computed вызывает его сеттер с 10. Сеттер сохраняет v - 1, поэтому n становится 9.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ count: 2 })\nwatch(() => s.count, (now, before) => console.log(now, before))\ns.count = 5\n</script>\n```",
    "options": [
      "2 5",
      "5 2",
      "5 5",
      "Ничего не пишется в лог"
    ],
    "correctIndex": 1,
    "explanation": "Источник-геттер повторно вычисляется после изменения count. Колбэк получает новое значение 5 и предыдущее значение 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Когда show установлено в false, что пишется в лог по порядку?\n\n```\n<script setup>\nimport { ref, onBeforeUnmount, onUnmounted } from \"vue\"\nconst show = ref(true)\nonBeforeUnmount(() => console.log(\"before\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><Child v-if=\"show\" /></template>\n```",
    "options": [
      "unmounted, before",
      "только before",
      "before, unmounted",
      "только unmounted"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount запускается, пока экземпляр ещё существует, перед разборкой. Затем onUnmounted запускается после удаления компонента.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "v-if"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Дочерний компонент получает max-count=\"4\" и объявляет maxCount как Number. Что рендерит {{ maxCount }}?",
    "options": [
      "\"4\" как пустой рендер",
      "undefined, поскольку имена не совпадают",
      "Ошибка валидации prop останавливает рендер",
      "\"4\""
    ],
    "correctIndex": 3,
    "explanation": "Статические атрибуты приходят как строки, и kebab-case max-count отображается на prop maxCount в camelCase. Поэтому шаблон рендерит 4.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Какое значение содержит привязка title родителя после испускания дочерним компонентом?\n\n```\n<script setup>\nconst title = defineModel(\"title\")\ntitle.value = \"New\"\n</script>\n<template><p>child</p></template>\n```",
    "options": [
      "\"New\" через событие update:title",
      "\"Old\", поскольку модели доступны только для чтения",
      "undefined, поскольку именованные модели используют слот",
      "true, значение чекбокса по умолчанию"
    ],
    "correctIndex": 0,
    "explanation": "defineModel(\"title\") создаёт записываемый ref для prop title. Присваивание ему испускает update:title, поэтому привязка v-model:title родителя получает \"New\".",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Родитель пишет <Card><template #header><h2>Top</h2></template><p>Body</p></Card>. Что рендерит Card при <slot name=\"header\">H</slot><slot>B</slot>?",
    "options": [
      "HBody, поскольку именованные шаблоны игнорируются",
      "TopBody, с шаблоном header в именованном слоте",
      "BodyTop, поскольку содержимое по умолчанию рендерится первым",
      "Только Top, поскольку именованные слоты заменяют слот по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Шаблон #header заполняет слот с именем header, заменяя его fallback H. Непосредственное содержимое Body заполняет слот по умолчанию после него.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Родитель предоставляет ref count, а потомок делает inject и выполняет count.value++. Родитель изначально рендерил 0. Что родитель рендерит теперь?",
    "options": [
      "0, поскольку инжектированные ref — это копии",
      "undefined, поскольку provide не может хранить ref",
      "1, поскольку был предоставлен тот же объект ref",
      "2, поскольку применяются и provide, и инкремент"
    ],
    "correctIndex": 2,
    "explanation": "provide хранит переданный точный объект ref. Изменение его .value в потомке поэтому обновляет всех потребителей этого ref, включая родителя.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Что отрендерено после установки n.value в 4?\n\n```\n<script setup>\nimport { ref, computed, toValue } from \"vue\"\nfunction useDouble(source) { return computed(() => toValue(source) * 2) }\nconst n = ref(3)\nconst d = useDouble(n)\nn.value = 4\n</script>\n<template><p>{{ d }}</p></template>\n```",
    "options": [
      "3",
      "6",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "toValue разворачивает переданный ref внутри геттера computed. Поэтому computed зависит от n и после присваивания пересчитывается в 8.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Родитель рендерит <Counter v-model=\"total\" /> с total, начинающимся с 1, и дочерний компонент при клике один раз увеличивает своё значение defineModel. Что родитель рендерит после клика?",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Ref из defineModel синхронизированы с привязкой родителя. Увеличение модели дочернего компонента испускает update:modelValue, поэтому total в родителе становится 2.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(85)\n</script>\n<template><p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>Bronze</p></template>\n```",
    "options": [
      "Gold",
      "Silver",
      "Bronze",
      "Gold и Silver"
    ],
    "correctIndex": 1,
    "explanation": "Первое условие ложно, а условие v-else-if истинно. Рендерится только ветвь Silver.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Какой текст отрендерен?\n\n```\n<script setup>\n</script>\n<template><span v-for=\"n in 3\" :key=\"n\">{{ n }}</span></template>\n```",
    "options": [
      "012",
      "333",
      "123",
      "Ошибка, диапазонам нужен массив"
    ],
    "correctIndex": 2,
    "explanation": "Числовые диапазоны в v-for начинаются с 1. Итерация по 3 даёт алиасы 1, 2 и 3, отрендеренные по порядку.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "После клика по внутреннему span что отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div @click.self=\"n++\"><span>inner</span></div><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор .self игнорирует события, целью которых является потомок. Клик по span всплывает через div, но не запускает его обработчик.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Какой инлайн-стиль отрендерен?\n\n```\n<script setup>\nconst size = \"14px\"\n</script>\n<template><div :style=\"{ fontSize: size }\">x</div></template>\n```",
    "options": [
      "font-size: 14px",
      "fontSize: 14px как атрибут",
      "font-size: size",
      "Нет стиля, строки — недопустимые значения"
    ],
    "correctIndex": 0,
    "explanation": "Ключи стилей в camelCase применяются как CSS-свойства. Поэтому fontSize рендерится как инлайн-стиль font-size со значением 14px.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Что содержит picked до любого взаимодействия пользователя?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([\"b\"])\n</script>\n<template><select multiple v-model=\"picked\"><option value=\"a\">A</option><option value=\"b\">B</option></select></template>\n```",
    "options": [
      "\"b\", одна строка",
      "[\"b\"], массив выбранных значений",
      "2, индекс option",
      "true, значение чекбокса по умолчанию"
    ],
    "correctIndex": 1,
    "explanation": "Множественный select всегда привязывает массив выбранных значений option. Начальный массив [\"b\"] выбирает option со значением b.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Два Teleport оба нацелены на body, один содержит First, а другой Second, в этом порядке в шаблоне. В каком порядке они появляются в конце body?",
    "options": [
      "Second, затем First",
      "Чередуясь со своими логическими родителями",
      "First, затем Second",
      "Сохраняется только второй teleport"
    ],
    "correctIndex": 2,
    "explanation": "Телепортированные узлы добавляются к цели в порядке рендеринга компонентов Teleport. Несколько teleport к одной цели поэтому сохраняют порядок шаблона.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Внешнее содержимое разрешилось, но вложенный внутренний асинхронный потомок Suspense всё ещё ожидается. Что показано?",
    "options": [
      "Внешний fallback заменяет всю страницу",
      "Внешнее содержимое плюс fallback внутреннего Suspense там, где находится потомок",
      "Пустая страница до разрешения внутреннего потомка",
      "Внутренний потомок, отрендеренный без его данных"
    ],
    "correctIndex": 1,
    "explanation": "Вложенная граница независима от внешней. Внешнее содержимое остаётся видимым, пока внутренний fallback занимает место ожидающего потомка.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "При <KeepAlive :max=\"1\"> TabA увеличивает локальный счётчик до 5, пользователь переключается на TabB, затем обратно на TabA. Какой счётчик показывает TabA?",
    "options": [
      "0, поскольку кэширование TabB вытеснило TabA при max=1",
      "5, поскольку KeepAlive кэширует навсегда",
      "NaN, поскольку локальное состояние теряется глобально",
      "undefined, поскольку TabA не зарегистрирован"
    ],
    "correctIndex": 0,
    "explanation": "max=1 сохраняет только самый свежий закэшированный компонент. Кэширование TabB вытесняет TabA, поэтому возврат к TabA монтирует свежий экземпляр с его начальным счётчиком.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "При <Transition mode=\"in-out\">, меняющем элементы через v-if, какая анимация выполняется первой?",
    "options": [
      "Старый элемент уходит, затем новый входит",
      "Обе анимации пропускаются",
      "Старый элемент снова входит перед уходом",
      "Новый элемент входит, затем старый элемент уходит"
    ],
    "correctIndex": 3,
    "explanation": "in-out откладывает уход до завершения входа. Поэтому входящий элемент анимируется в видимость раньше, чем уходящий элемент начнёт уходить.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-if"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Что пишется в лог при монтировании?\n\n```\n<script setup>\nconst vMark = { mounted: (el, binding) => console.log(String(binding.modifiers.right)) }\n</script>\n<template><p v-mark.right>x</p></template>\n```",
    "options": [
      "\"right\"",
      "undefined",
      "true",
      "\"x\""
    ],
    "correctIndex": 2,
    "explanation": "Модификаторы собираются как булевы флаги в binding.modifiers. Модификатор .right присутствует, поэтому modifiers.right равен true.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Что отрендерено, когда два миксина оба определяют data x?\n\n```\n<script>\nconst a = { data: () => ({ x: 10 }) }\nconst b = { data: () => ({ x: 20 }) }\nexport default { mixins: [a, b], template: \"{{ x }}\" }\n</script>\n```",
    "options": [
      "10",
      "undefined",
      "30",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "Опции data миксинов объединяются по порядку, при этом более поздние миксины переопределяют более ранние для того же ключа. Поэтому второй миксин предоставляет x как 20.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Что отрендерено после монтирования?\n\n```\n<script>\nexport default {\n  data() { return { n: 0 } },\n  methods: { add() { this.n++ } },\n  mounted() { const add = this.add; add() }\n}\n</script>\n<template>{{ n }}</template>\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Ошибка о том, что this не определён"
    ],
    "correctIndex": 0,
    "explanation": "Методы Options API привязаны к экземпляру компонента. Отделение метода в переменную сохраняет работу this, поэтому add() увеличивает n до 1.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Что показано, пока асинхронный setup ожидается?\n\n```\n<script setup>\nconst user = await fetch(\"/api/user\").then((r) => r.json())\n</script>\n<template><p>{{ user.name }}</p></template>\n```",
    "options": [
      "Имя пользователя из частичного JSON",
      "Fallback Suspense, определённый предком-границей",
      "Пустой абзац",
      "Сам вызов fetch, отрендеренный как текст"
    ],
    "correctIndex": 1,
    "explanation": "Top-level await делает setup асинхронным, поэтому компонент — зависимость Suspense. Предки показывают свой fallback до разрешения промиса setup.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "У SFC есть <style module>.title { color: red; }</style>, и шаблон использует :class=\"$style.title\". Какой класс получает элемент?",
    "options": [
      "Всегда буквальный класс \"title\"",
      "Точный класс \"module-title\"",
      "Сгенерированное имя scoped-класса, сопоставленное с title",
      "Никакого класса, поскольку модули работают только в обычном скрипте"
    ],
    "correctIndex": 2,
    "explanation": "CSS-модули хешируют имена классов во избежание коллизий. $style.title ищет сгенерированное имя для класса title, определённого в модуле.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value = 6\n</script>\n<template><p>{{ state.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "Строка объекта ref",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Ref, возвращённый toRefs, пишет насквозь в реактивный источник. Установка n.value в 6 поэтому устанавливает state.n в 6.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Что отрендерено после попытки вложенной записи?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst ro = readonly({ nested: { n: 1 } })\nro.nested.n = 2\n</script>\n<template><p>{{ ro.nested.n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Глубокие readonly-прокси защищают вложенные объекты так же, как корень. Вложенная запись игнорируется в разработке с предупреждением, оставляя 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "После изменения n на 1 и сброса DOM что пишет post-flush эффект?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nconst el = ref(null)\nwatchEffect(() => { if (el.value) console.log(el.value.textContent) }, { flush: \"post\" })\nn.value = 1\n</script>\n<template><p ref=\"el\">{{ n }}</p></template>\n```",
    "options": [
      "Только 0, поскольку post-эффекты пропускают первое обновление",
      "1, прочитанное из DOM после обновления",
      "Ничего, поскольку el — template ref",
      "undefined, поскольку у watchEffect нет доступа к DOM"
    ],
    "correctIndex": 1,
    "explanation": "Post-flush эффект запускается после обновления DOM компонента. К этому моменту textContent абзаца отражает новое значение 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Что пишется в лог по порядку?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(\"a\")\nnextTick(() => console.log(\"b\"))\nconsole.log(\"c\")\n</script>\n```",
    "options": [
      "a, b, c",
      "b, a, c",
      "a, c, b",
      "c, b, a"
    ],
    "correctIndex": 2,
    "explanation": "Два синхронных лога выполняются первыми по порядку операторов. Колбэк nextTick ставится в очередь на после текущего сброса, поэтому b пишется в лог последним.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Для текущего маршрута /posts/9/comments что отрендерено?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
    "options": [
      "\"posts\"",
      "\"comments\"",
      "undefined",
      "\"9\""
    ],
    "correctIndex": 3,
    "explanation": "Запись маршрута /posts/:id/comments захватывает средний сегмент как параметр id. Чтение route.params.id поэтому рендерит 9.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "templates"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Что рендерит store.count после инкремента?\n\n```\n<script setup>\nimport { storeToRefs } from \"pinia\"\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nconst { count } = storeToRefs(store)\ncount.value++\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "Начальный count плюс один",
      "Неизменённый начальный count",
      "undefined, поскольку ref не могут писать в хранилища",
      "NaN, поскольку count — это геттер"
    ],
    "correctIndex": 0,
    "explanation": "Ref из storeToRefs остаются связанными с состоянием хранилища. Увеличение count.value увеличивает count хранилища, поэтому шаблон читает новое значение.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "ref"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "В Vue Devtools во время разработки разработчик редактирует ref компонента с 2 на 7 в панели состояния. Что рендерит приложение?",
    "options": [
      "Всё ещё 2, поскольку правки Devtools только визуальны",
      "7, поскольку живое реактивное значение было изменено",
      "Ничего, поскольку редактирование размонтирует компонент",
      "Ошибку, поскольку состояние может меняться только из кода"
    ],
    "correctIndex": 1,
    "explanation": "Devtools пишет насквозь в живое реактивное состояние в разработке. Компоненты, зависящие от этого ref, перерендриваются с отредактированным значением.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Что возвращает wrapper.findAll(\"li\").length после монтирования?\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<ul><li>a</li><li>b</li><li>c</li></ul>\" })\n</script>\n```",
    "options": [
      "1",
      "undefined",
      "3",
      "DOMNodeList длиной 0"
    ],
    "correctIndex": 2,
    "explanation": "findAll возвращает массив обёрток для каждого совпадающего элемента. Шаблон содержит три элемента li, поэтому его длина равна 3.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Какую строку содержит html?\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"server\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
    "options": [
      "\"<p></p>\"",
      "Исходный код скомпилированной функции рендера",
      "URL клиентского бандла",
      "\"<p>server</p>\""
    ],
    "correctIndex": 3,
    "explanation": "renderToString рендерит SSR-приложение в строку HTML на сервере. Значение данных server поэтому появляется внутри разметки абзаца.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Какой URL обрабатывает эта страница Nuxt?\n<!-- pages/users/[id].vue -->\n\n```\n<template><p>User</p></template>\n```",
    "options": [
      "/users/7, где 7 — параметр id",
      "/users/[id] буквально",
      "/7/users как обратный путь",
      "Никакого URL, файлы в скобках — API-маршруты"
    ],
    "correctIndex": 0,
    "explanation": "Сегменты в скобках в каталоге pages становятся динамическими параметрами. pages/users/[id].vue соответствует /users/7 с id, равным 7.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "При файле .env, содержащем VITE_TITLE=Shop, что пишется в лог в dev?\n\n```\n<script>\nconsole.log(import.meta.env.VITE_TITLE)\n</script>\n```",
    "options": [
      "undefined, поскольку env-файлы только для сборки",
      "\"Shop\"",
      "\"VITE_TITLE\"",
      "Объект всех переменных окружения"
    ],
    "correctIndex": 1,
    "explanation": "Vite загружает значения .env для переменных с префиксом VITE_. Поэтому import.meta.env.VITE_TITLE содержит строку Shop в dev и при сборке.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Что отрендерено после замены .value?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst list = shallowRef([{ id: 1 }, { id: 2 }])\nlist.value = [{ id: 9 }]\n</script>\n<template><p>{{ list[0].id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Замена всего массива — именно то, что отслеживает shallowRef. Новый первый элемент имеет id 9, поэтому шаблон рендерит 9.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Что пишется в лог после монтирования?\n\n```\n<script setup>\nimport { ref, onMounted } from \"vue\"\nconst child = ref(null)\nonMounted(() => console.log(child.value.n))\n</script>\n<template><Child ref=\"child\" /></template>\n```",
    "options": [
      "Предупреждение Vue и undefined, всегда",
      "\"Child\"",
      "HTML шаблона дочернего компонента",
      "5, значение, которое Child открыл через defineExpose"
    ],
    "correctIndex": 3,
    "explanation": "Template ref даёт родителю прокси экземпляра дочернего компонента после монтирования. Значения, открытые через defineExpose, такие как n = 5, читаемы через него.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Что отрендерено после вложенного изменения?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst s = ref({ n: 1 })\nconst doubled = computed(() => s.value.n * 2)\ns.value.n = 2\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "2",
      "undefined",
      "Ошибка, ref не могут содержать объекты"
    ],
    "correctIndex": 0,
    "explanation": "ref() глубоко преобразует объектные значения, поэтому s.value.n реактивен. Computed зависит от него и после вложенной записи пересчитывается в 4.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "computed"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Какая длина отрендерена после push?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst list = reactive([])\nlist.push(\"a\")\nlist.push(\"b\", \"c\")\n</script>\n<template><p>{{ list.length }}</p></template>\n```",
    "options": [
      "1",
      "3",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "push — это перехваченный метод изменения массива на реактивном прокси. Один push добавляет a, второй добавляет b и c, что даёт длину 3.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(2)\nconst doubled = computed(() => base.value * 2)\nconst tripled = computed(() => doubled.value * 3)\n</script>\n<template><p>{{ tripled }}</p></template>\n```",
    "options": [
      "2",
      "4",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Вычисляемые свойства могут зависеть от других вычисляемых свойств. doubled равен 4, поэтому tripled вычисляет 4 * 3 = 12.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Что пишется в лог после изменения на 9?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nconst stop = watch(n, (v) => console.log(v))\nstop()\nn.value = 9\n</script>\n```",
    "options": [
      "9",
      "0 затем 9",
      "Ошибка повторного вызова stop",
      "Ничего, поскольку наблюдатель был остановлен"
    ],
    "correctIndex": 3,
    "explanation": "watch возвращает стоп-хэндл, разбирающий эффект. Изменение n после этого больше не вызывает колбэк, поэтому ничего не пишется в лог.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Родитель рендерит <Child /> без count, а Child объявляет count со значением по умолчанию 5. Что отрендерено?\n\n```\n<script setup>\nconst { count } = defineProps({ count: { type: Number, default: 5 } })\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "5",
      "undefined",
      "0",
      "Строка \"default\""
    ],
    "correctIndex": 0,
    "explanation": "Когда родитель опускает prop, Vue применяет объявленное значение по умолчанию. Поэтому count рендерится как 5.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Какой payload получает слушатель родителя после клика?\n\n```\n<script setup>\nconst emit = defineEmits([\"select\"])\n</script>\n<template><button @click=\"emit('select', { id: 3 })\">Pick</button></template>\n```",
    "options": [
      "Непосредственно число 3",
      "Объект { id: 3 }",
      "MouseEvent клика",
      "undefined, объекты нельзя испускать"
    ],
    "correctIndex": 1,
    "explanation": "Пользовательские события несут любой payload, переданный вызовом emit. Здесь слушатель получает объект { id: 3 } своим первым аргументом.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nconst u = { name: \"Ada\" }\n</script>\n<template><List v-slot=\"p\">{{ p.user.name }}</List></template>\n```",
    "options": [
      "\"user\"",
      "undefined, slot props нужны defineProps",
      "\"Ada\", прочитанное из объекта scoped-слота props",
      "Вся разметка компонента List"
    ],
    "correctIndex": 2,
    "explanation": "List передаёт свой объект user в scoped-слот. Содержимое родителя получает его как p и рендерит p.user.name, то есть Ada.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "Пользователь вводит начальный и конечный пробелы вокруг hi в это поле. Что содержит text?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.trim=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "\" hi \"",
      "\"hi \"",
      "\" hi\"",
      "\"hi\""
    ],
    "correctIndex": 3,
    "explanation": "Модификатор .trim при синхронизации значения поля с моделью удаляет окружающие пробелы. Ввод пробелов вокруг hi поэтому сохраняет только hi.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "В defineAsyncComponent({ loader, loadingComponent, delay }) что контролирует опция delay?",
    "options": [
      "Сколько ждать перед показом компонента загрузки, по умолчанию 200 мс",
      "Сколько компонент остаётся смонтированным после навигации",
      "Тайм-аут, после которого загрузчик повторяется бесконечно",
      "Дебаунс, применяемый к обновлениям props в асинхронном компоненте"
    ],
    "correctIndex": 0,
    "explanation": "delay задаёт, сколько монтирование ждёт перед отображением loadingComponent. Значение по умолчанию — 200 мс, поэтому быстрые загрузки редко показывают заглушку.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "suspense"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Какой шаблон динамически привязывает имя атрибута href из переменной?",
    "options": [
      "<a v-bind:hrefName=\"url\">link</a>",
      "<a v-bind:[attr]=\"url\">link</a>",
      "<a v-bind:{attr}=\"url\">link</a>",
      "<a href:[attr]=\"url\">link</a>"
    ],
    "correctIndex": 1,
    "explanation": "Квадратные скобки вокруг аргумента делают его динамическим. v-bind:[attr] вычисляет attr, чтобы решить, какое имя атрибута получит url.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Какова цель v-cloak, используемого вместе с CSS вида [v-cloak] { display: none }?",
    "options": [
      "Он шифрует выражения с двойными фигурными скобками до завершения hydration",
      "Он рендерит элемент один раз и пропускает будущие обновления",
      "Он скрывает элемент, пока приложение Vue не смонтируется и не удалит атрибут",
      "Он делает элемент доступным только во время серверного рендеринга"
    ],
    "correctIndex": 2,
    "explanation": "До монтирования приложения сырые двойные фигурные скобки могут мелькнуть на экране. v-cloak позволяет CSS скрыть поддерево, и Vue удаляет атрибут, когда приложение берёт управление.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Что делает effectScope.stop() для эффектов, созданных внутри scope.run()?",
    "options": [
      "Ставит их на паузу до следующего тика, затем автоматически возобновляет",
      "Преобразует их в обычные функции",
      "Замораживает их текущие значения в свойства данных",
      "Останавливает все эти эффекты и их дочерние области от повторного запуска"
    ],
    "correctIndex": 3,
    "explanation": "Область эффектов группирует реактивные эффекты, чтобы их можно было dispose вместе. Вызов stop() разбирает каждый эффект, зарегистрированный, пока область была активна.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Что возвращает unref(someRef)?",
    "options": [
      "Развёрнутое значение, если передан ref, иначе аргумент без изменений",
      "Новый ref, оборачивающий то же нижележащее значение",
      "Readonly-прокси аргумента",
      "Только элемент DOM, на который указывает template ref"
    ],
    "correctIndex": 0,
    "explanation": "unref — программный эквивалент разворачивания в шаблоне. Он читает .value для ref и пропускает обычные значения без изменений.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Что возвращает toRaw(reactiveProxy)?",
    "options": [
      "Глубокую клон-копию с удалённой реактивностью копированием",
      "Исходный целевой объект за прокси",
      "Readonly-версию прокси",
      "Неглубокую копию, записи в которую всё ещё запускают эффекты"
    ],
    "correctIndex": 1,
    "explanation": "toRaw извлекает целевой объект, хранящийся за реактивным прокси. Изменение этого сырого объекта полностью обходит уведомление зависимостей.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Цепочка A зависит от B, а B зависит от ref. Ref меняется. Что происходит до следующего чтения A?",
    "options": [
      "A пересчитывается немедленно во время записи, даже если никогда не читается",
      "B отбрасывается, и A читает ref напрямую",
      "B и A оба помечаются грязными, поэтому чтение A пересчитывает через B",
      "Цепочки computed сплющиваются в одно обычное значение"
    ],
    "correctIndex": 2,
    "explanation": "Инвалидация распространяется через зависимости computed. Запись в ref делает B грязным, что делает грязным A, и следующее чтение A пересчитывает цепочку.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "В watch(source, (current, previous, onCleanup) => ...), когда вызывается колбэк onCleanup?",
    "options": [
      "Только при размонтировании компонента, никогда при изменениях источника",
      "Немедленно после возврата колбэка наблюдателя",
      "Перед первым запуском наблюдателя, чтобы сбросить его состояние",
      "Перед повторным запуском колбэка для нового изменения или при остановке наблюдателя"
    ],
    "correctIndex": 3,
    "explanation": "onCleanup регистрирует разбор для текущего запуска наблюдателя, например отмену загрузки. Vue вызывает его перед следующим запуском и при остановке наблюдателя.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Что хук errorCaptured может сделать с ошибкой от потомка?",
    "options": [
      "Он получает ошибку и может вернуть false, чтобы остановить её распространение дальше вверх",
      "Он может только писать в лог и никогда не может влиять на распространение",
      "Он автоматически заменяет ошибку успешным результатом рендера",
      "Он вызывается только для ошибок, брошенных во время потоковой передачи SSR"
    ],
    "correctIndex": 0,
    "explanation": "errorCaptured — хук границы ошибок жизненного цикла компонента. Возврат false останавливает распространение ошибки к предкам.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Prop объявлен с типом [Boolean, String] и передан как пустой статический атрибут. Какое значение получает дочерний компонент?",
    "options": [
      "Пустую строку, поскольку статические атрибуты всегда строки",
      "true, поскольку Boolean стоит перед String в списке типов",
      "undefined, поскольку значение неоднозначно",
      "false, поскольку пустые атрибуты приводятся к false"
    ],
    "correctIndex": 1,
    "explanation": "Приведение пустого атрибута к Boolean зависит от порядка типов. Когда Boolean предшествует String, пустое значение приводится к true, а не остаётся пустой строкой.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Родитель добавляет @click компоненту, не объявляющему click в своих emits. Куда попадает этот слушатель?",
    "options": [
      "Он отбрасывается с предупреждением разработки",
      "Он становится содержимым слота по умолчанию дочернего компонента",
      "Он проваливается как нативный слушатель на корневой элемент дочернего компонента",
      "Он преобразуется в prop с именем click"
    ],
    "correctIndex": 2,
    "explanation": "Слушатели необъявленных событий — fallthrough-атрибуты. Они прикрепляются к корневому элементу, в отличие от объявленных emits, которые дочерний компонент вызывает явно.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "В какой области компилируется и вычисляется содержимое слота?",
    "options": [
      "Внутри дочернего компонента, используя привязки setup дочернего компонента",
      "В глобальной области, общей для родителя и дочернего компонента",
      "Только на сервере, независимо от места рендеринга",
      "В области шаблона родителя, где было написано содержимое"
    ],
    "correctIndex": 3,
    "explanation": "Содержимое слота пишется родителем, поэтому его выражения разрешаются относительно привязок родителя. Дочерний компонент только выбирает, куда помещается скомпилированное содержимое.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Промежуточный компонент предоставляет theme=\"blue\", пока предок предоставил theme=\"red\". Что инжектит глубокий потомок?",
    "options": [
      "Значение ближайшего предка, \"blue\"",
      "Значение корневого предка, \"red\", поскольку корни побеждают",
      "Ошибку, поскольку дублирующиеся ключи неоднозначны",
      "Массив обоих предоставленных значений"
    ],
    "correctIndex": 0,
    "explanation": "Инжекция идёт вверх от потомка и останавливается на ближайшем провайдере ключа. Поэтому промежуточное значение перекрывает значение предка.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Два компонента каждый вызывают useCounter() из композабла, создающего ref внутри. Как соотносятся их счётчики?",
    "options": [
      "Они разделяют один счётчик, хранящийся на функции композабла",
      "Каждый вызов создаёт независимое состояние для этого экземпляра компонента",
      "Они разделяют состояние только если оба компонента — соседи",
      "Второй вызов перезаписывает состояние первого компонента"
    ],
    "correctIndex": 1,
    "explanation": "Реактивное состояние, созданное внутри тела композабла, принадлежит этому вызову. Отдельные вызовы в отдельных компонентах поэтому производят несвязанные ref.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "У группы радио есть v-model=\"picked\", и у каждого радио есть value. Когда выбрано второе радио, что содержит picked?",
    "options": [
      "Логическое true",
      "Индекс 1 выбранного радио",
      "Атрибут value выбранного радио",
      "Массив, содержащий выбранное значение"
    ],
    "correctIndex": 2,
    "explanation": "Одиночное радио с v-model привязывает значение отмеченного радио, а не boolean. Выбор второго радио присваивает его значение в picked.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Зачем использовать обёртку <template v-if=\"ok\"> вокруг нескольких элементов?",
    "options": [
      "Она создаёт div-обёртку в DOM вокруг группы",
      "Она кэширует элементы, чтобы они никогда не перерендривались",
      "Она откладывает рендер до следующего тика",
      "Она группирует элементы под одним условием без добавления элемента DOM"
    ],
    "correctIndex": 3,
    "explanation": "Элемент template невидим в выходном DOM. Обёртка потомков в template v-if применяет одно условие к группе без лишнего узла.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Для v-for=\"(value, key, index) in object\", в каком порядке алиасы получают значения для каждой записи?",
    "options": [
      "Значение записи, затем её ключ, затем её индекс",
      "Ключ записи, затем её значение, затем её индекс",
      "Индекс, затем ключ, затем значение",
      "Существуют только ключ и значение; третий алиас — ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Итерация по объекту сначала передаёт значение, зеркально отражая порядок для массивов с приоритетом значения. Ключ и (для объектов) индекс следуют как второй и третий алиасы.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Что требует @keydown.enter.exact=\"save\", чтобы обработчик запустился?",
    "options": [
      "Любое нажатие клавиши при удерживаемой Ctrl",
      "Клавишу Enter без нажатых других системных модификаторов",
      "Enter только когда поле формы потеряло фокус",
      "Keyup после Enter, никогда keydown"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор клавиши .enter фильтрует до клавиши Enter. Добавление .exact дополнительно требует, чтобы никакие системные модификаторы, такие как Ctrl, не были нажаты.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "В массивном синтаксисе :class какие записи можно смешивать вместе?",
    "options": [
      "Только обычные строки; объекты нужно предварительно преобразовать",
      "Только числа, которые становятся индексами классов",
      "Строки, объекты и вложенные массивы, объединённые в один список",
      "Ничего, кроме переменных, уже объявленных списками классов"
    ],
    "correctIndex": 2,
    "explanation": "Значения классов нормализуются рекурсивно. Массив может свободно смешивать строки, условные объекты и вложенные массивы для разных частей списка классов.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Элемент <option> в select использует :value=\"{ id: 1 }\" вместо статического значения. Что содержит выбор модели?",
    "options": [
      "Строку \"[object Object]\"",
      "Индекс option 0",
      "Предупреждение и затем undefined",
      "Сам объект { id: 1 }, с сохранением его идентичности"
    ],
    "correctIndex": 3,
    "explanation": "Привязка через :value присваивает фактическое значение JavaScript, а не его строковую форму. Выбор этого option поэтому помещает объект в v-model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Что Teleport рендерит на месте, когда его prop disabled равен true?",
    "options": [
      "Его потомков в их логическом месте в дереве родителя",
      "Ничего вообще, содержимое подавляется",
      "Копию содержимого в обоих местах",
      "Только содержимое fallback-слота"
    ],
    "correctIndex": 0,
    "explanation": "disabled превращает Teleport в прозрачный проход, сохраняющий потомков там, где они естественно рендерились бы. Переключение обратно снова перемещает их к цели.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Что происходит, когда асинхронная зависимость внутри Suspense отклоняется во время setup?",
    "options": [
      "Suspense автоматически рендерит свой fallback навсегда",
      "Ошибка распространяется к обработке ошибок, а не ловится самим Suspense",
      "Промис тихо повторяется до успеха",
      "Только fallback-слот получает сообщение об ошибке как текст"
    ],
    "correctIndex": 1,
    "explanation": "Suspense координирует ожидающее состояние, но не ловит ошибки. Неудавшаяся асинхронная зависимость всплывает через обычную цепочку обработки ошибок.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "KeepAlive include=\"Home,Settings\" сопоставляет закэшированные компоненты по чему?",
    "options": [
      "По позиции DOM каждого компонента в дереве",
      "По порядку первого монтирования компонентов",
      "По имени компонента из опции name или имени файла SFC",
      "По путям маршрутов из таблицы роутера"
    ],
    "correctIndex": 2,
    "explanation": "include и exclude сопоставляются с именами компонентов. SFC получают выведенное имя из файла, а defineOptions может задать его явно.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "При <Transition :css=\"false\"> что должны делать JS-хуки enter/leave, чтобы завершить переход?",
    "options": [
      "Вернуть новый элемент, чтобы Vue мог его подставить",
      "Вызвать done() (или вернуть промис) по завершении анимации",
      "Вручную отправить событие transitionend в DOM",
      "Установить прозрачность элемента через ref, чтобы Vue заметил"
    ],
    "correctIndex": 3,
    "explanation": "css: false отключает управляемые Vue CSS-классы. Пользовательские JS-хуки затем контролируют тайминг и сигнализируют о завершении вызовом колбэка done.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Пользовательская директива определена как обычная функция: directive(el, binding) { ... }. Какие хуки покрывает эта функция?",
    "options": [
      "mounted и updated как сокращение для обоих",
      "Только beforeMount на сервере",
      "created и destroyed из имён Options API",
      "Каждый хук, включая unmounted и getSSRProps"
    ],
    "correctIndex": 0,
    "explanation": "Директива в форме функции — сокращение, которое Vue вызывает на mounted и на updated. Объектная форма нужна для других хуков жизненного цикла.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Миксин определяет data как функцию, возвращающую { count: 0 }. Что получает каждый компонент, использующий миксин?",
    "options": [
      "Один общий объект count на всех экземплярах",
      "Свой свежий объект data на каждый экземпляр компонента",
      "Константу времени компиляции, скопированную в бандл",
      "Readonly-версию возвращённого объекта"
    ],
    "correctIndex": 1,
    "explanation": "Функции data миксинов выполняются на каждый экземпляр, точно как функции data компонентов. Поэтому каждый компонент получает собственный объект, а не общее состояние.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "В опции watch Options API какие аргументы получает обработчик при изменении наблюдаемого значения?",
    "options": [
      "Только экземпляр компонента через this",
      "Объект события, вызвавшего изменение",
      "Новое значение и предыдущее значение при this, привязанном к экземпляру",
      "Один массив всех наблюдавшихся до сих пор значений"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики watch зеркалят сигнатуру колбэка composition watch. Они получают новое значение первым и старое значение вторым при this как экземпляре.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "При деструктуризации props в Vue 3.5, например const { count } = defineProps([\"count\"]), что остаётся верным, когда родитель обновляет count?",
    "options": [
      "Деструктуризация всегда ломает реактивность, поэтому props нужно использовать целиком",
      "count становится обычным одноразовым снимком во всех сборках",
      "Компилятор выбрасывает ошибку, поскольку деструктуризация props не поддерживается",
      "Деструктурированная привязка остаётся реактивной и обновляется вместе с prop"
    ],
    "correctIndex": 3,
    "explanation": "Современный Vue компилирует деструктурированные props так, что они остаются реактивными ссылками на объект props. Шаблон, читающий count, поэтому видит обновлённые значения.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Что объявляет <script setup generic=\"T extends { id: number }\"> в SFC?",
    "options": [
      "Параметр обобщённого типа для props и слотов компонента",
      "Глобальный тип, доступный каждому компоненту приложения",
      "Рантайм-валидатор, запускающийся при каждом обновлении prop",
      "Обобщённое семейство шрифтов CSS для scoped-стилей"
    ],
    "correctIndex": 0,
    "explanation": "Атрибут generic добавляет параметры типа компоненту script setup. Они могут ограничивать props и emits в SFC с поддержкой TypeScript.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "С Vue 3.3 какую дополнительную форму источника принимает toRef помимо объекта и ключа?",
    "options": [
      "Только ссылку на элемент DOM",
      "Функцию-геттер, создающую связанный ref только для чтения",
      "JSON-строку, описывающую путь свойства",
      "Прокси экземпляра компонента"
    ],
    "correctIndex": 1,
    "explanation": "toRef может оборачивать геттер как свой источник, нормализуя его как toValue. Полученный ref обновляется всякий раз, когда меняются значения, прочитанные внутри геттера.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Как код может во время выполнения проверить, является ли значение readonly-прокси?",
    "options": [
      "Вызвав isProxy на нём и сравнив строки",
      "Попытавшись выполнить запись и поймав ошибку",
      "Через isReadonly(value)",
      "Проверив value.__readonly === true"
    ],
    "correctIndex": 2,
    "explanation": "isReadonly возвращает true как для глубоких, так и для поверхностных readonly-прокси. Это поддерживаемая рантайм-проверка вместо осмотра внутренних флагов.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "watchEffect читает flag.value ? a.value : b.value. После одного переключения flag какие зависимости собирает следующий запуск?",
    "options": [
      "Все ref в компоненте, независимо от ветви",
      "Только ref, прочитанные до переключения, навсегда",
      "Никаких, поскольку смена ветвей останавливает отслеживание",
      "Только свойства, фактически прочитанные в новом запуске, отбрасывая неиспользуемую ветвь"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect повторно отслеживает зависимости при каждом запуске. После смены ветви только свойства, прочитанные в последнем выполнении, остаются зависимостями.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Непосредственно после переключения ref v-if почему новый элемент отсутствует в синхронном querySelector?",
    "options": [
      "Обновления DOM асинхронны и группируются, поэтому сбрасываются после текущего кода",
      "Элементы v-if — это shadow DOM и невидимы для запросов",
      "Переключение навсегда удаляет элемент из документа",
      "querySelector вообще не может запускаться внутри script setup"
    ],
    "correctIndex": 0,
    "explanation": "Vue планирует рендеры асинхронно и группирует изменения. Ожидание nextTick позволяет сбросу произойти до того, как код прочитает обновлённый DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "В Vue Router что контролирует функция scrollBehavior у роутера?",
    "options": [
      "Использует ли страница плавную прокрутку для событий колеса",
      "Позицию прокрутки окна, применяемую при навигации",
      "Скорость ленивой загрузки чанков маршрутов",
      "Порядок запуска route guards во время навигации"
    ],
    "correctIndex": 1,
    "explanation": "scrollBehavior запускается при навигации и может вернуть позицию для браузера. Приложения используют её для восстановления сохранённых позиций или прокрутки наверх на новых страницах.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Что делает store.$patch({ count: 5 }) в Pinia?",
    "options": [
      "Заменяет определение хранилища во время выполнения",
      "Отправляет count на сервер как PATCH-запрос",
      "Объединяет заданные изменения состояния в состояние хранилища",
      "Сбрасывает хранилище к его начальному состоянию"
    ],
    "correctIndex": 2,
    "explanation": "$patch применяет частичное состояние (или функцию-мутатор) к хранилищу. Это помощник изменения наряду с прямым присваиванием и типизированными действиями.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Что временная шкала Vue Devtools обычно может записывать во время работы приложения в разработке?",
    "options": [
      "Продакшн-ошибки, сообщаемые конечными пользователями",
      "Сетевые пакеты между браузером и сервером",
      "Вывод сборки из конвейера плагина Vite",
      "События компонентов и навигации роутера в хронологическом порядке"
    ],
    "correctIndex": 3,
    "explanation": "Вкладка временной шкалы перечисляет события фреймворка приложения со временем, включая emits компонентов и активность роутера. Клик по записи показывает её payload для отладки.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vue-router"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "В тесте Vue Test Utils почему await wrapper.trigger(\"click\") обычно ожидают перед утверждениями?",
    "options": [
      "trigger возвращает промис, который разрешается после сброса обновлений Vue",
      "Обработчики клика запускаются только после фиксированной задержки в одну секунду",
      "Утверждения не могут запускаться, пока существует обёртка",
      "trigger лениво монтирует компонент при первом await"
    ],
    "correctIndex": 0,
    "explanation": "Помощники событий возвращают промисы, связанные с nextTick Vue. Их ожидание гарантирует, что реактивные обновления DOM сброшены перед утверждением по отрендеренному выводу.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Что происходит, когда клиентская hydration создаёт DOM, отличающийся от серверного HTML?",
    "options": [
      "Vue тихо сохраняет серверный DOM и игнорирует клиентское приложение",
      "Vue предупреждает о несоответствии и перерендеривает/заменяет затронутое содержимое на клиенте",
      "Сервер уведомляется и перерендеривает страницу",
      "Hydration всегда удаётся, поскольку шаблоны идентичны"
    ],
    "correctIndex": 1,
    "explanation": "Hydration ожидает, что клиентский виртуальный DOM совпадает с серверным выводом. Несоответствия порождают предупреждения, и клиент исправляет DOM рендером собственного дерева.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Что useFetch предназначен обрабатывать в Nuxt сверх обычного вызова fetch?",
    "options": [
      "Извлечение CSS для серверно отрендеренных стилей",
      "Компиляцию серверных маршрутов в клиентские острова",
      "Загрузку данных с учётом SSR с кэшированием payload и реактивными ref",
      "Создание хранилищ Pinia из параметров маршрута"
    ],
    "correctIndex": 2,
    "explanation": "useFetch запускается на сервере и клиенте, сохраняет результаты в payload Nuxt и возвращает для страницы реактивные ref data, pending и error.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Что делает @vitejs/plugin-vue в типовой связке Vite плюс Vue?",
    "options": [
      "Он заменяет рантайм Vue серверным рендерером",
      "Он минифицирует CSS-модули в продакшн-сборках",
      "Он генерирует таблицы маршрутов из папки pages",
      "Он компилирует SFC .vue и обеспечивает для них hot module replacement"
    ],
    "correctIndex": 3,
    "explanation": "Официальный плагин Vite для Vue преобразует однофайловые компоненты в исполняемые модули. Во время разработки он также подключает HMR-обновления с учётом SFC.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Как статическое поднятие компилятора Vue помогает производительности?",
    "options": [
      "Он выносит vnode, которые никогда не меняются, из функции рендера, чтобы они создавались один раз",
      "Он перемещает весь CSS в JS-бандлы во время сборки",
      "Он поднимает обработчики событий на window-объект",
      "Он загружает статические ресурсы до загрузки любого JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Компилятор обнаруживает деревья vnode без динамических привязок и кэширует их вне рендера. Работа создателя для этих статических поддеревьев затем происходит только один раз.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Компонент script setup рендерит себя рекурсивно для узла дерева. Какое имя он должен нести, чтобы рекурсия разрешалась?",
    "options": [
      "Он должен быть глобально зарегистрирован в приложении",
      "Ему нужно имя через defineOptions или имя файла SFC, совпадающее с его тегом",
      "Рекурсия невозможна внутри компонентов script setup",
      "Он должен быть обёрнут в границу Suspense"
    ],
    "correctIndex": 1,
    "explanation": "Компонент может ссылаться на себя по имени в собственном шаблоне. В SFC имя файла поставляет это имя, либо defineOptions задаёт его явно.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "Для создания чего полезна фабрика customRef?",
    "options": [
      "Ref на основе localStorage с автоматической сериализацией",
      "Ref, которые можно читать только на сервере",
      "Ref с пользовательским поведением get/set, например отложенные значения",
      "Компонентов, рендерящихся без элемента DOM"
    ],
    "correctIndex": 2,
    "explanation": "customRef передаёт фабрике функции track и trigger. Разработчики используют его для эффектов вроде отложенных полей ввода, где обычное присваивание ref не подходит.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Дочерний компонент напрямую присваивает объявленному prop. Что Vue делает в разработке?",
    "options": [
      "Он автоматически обновляет состояние родителя",
      "Он тихо преобразует prop в локальные данные",
      "Он блокирует всё дерево рендера до исправления",
      "Он предупреждает, что props — это односторонние данные только для чтения, при этом локальное изменение не рекомендуется"
    ],
    "correctIndex": 3,
    "explanation": "Props текут в одну сторону от родителя к потомку. Их локальное изменение ломает этот контракт, поэтому Vue предупреждает в разработке и рекомендует вместо этого испускать событие.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Внутри v-for дочерний компонент рендерит <slot :item=\"entry\" /> один раз на итерацию. Что получает содержимое родителя?",
    "options": [
      "Один вызов слота на итерацию, каждый с областью entry этой итерации",
      "Один вызов только с последней записью",
      "Сырой массив записей как обычный текст",
      "Ничего, слоты не могут появляться внутри областей v-for"
    ],
    "correctIndex": 0,
    "explanation": "Функции scoped-слотов запускаются на каждую позицию рендера. Каждая итерация цикла снова вызывает содержимое слота с объектом props этой итерации.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Что делает watch(source, cb, { once: true }) в Vue 3.4 и позже?",
    "options": [
      "Запускает cb не чаще одного раза за тик, группируя более поздние изменения",
      "Автоматически останавливает наблюдатель после его первого вызова",
      "Отключает наблюдатель до ручного перезапуска",
      "Запускает cb только во время серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "Опция once делает наблюдатель одноразовым. После первого вызова колбэка Vue останавливает его, поэтому более поздние изменения источника игнорируются.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Для компонента, только что закэшированного KeepAlive, когда onActivated запускается относительно onMounted?",
    "options": [
      "Вместо onMounted, который никогда не запускается для закэшированных компонентов",
      "Только после вытеснения компонента из кэша",
      "Сразу после onMounted при первом показе и снова при каждой реактивации",
      "Никогда, поскольку активация — это концепция только роутера"
    ],
    "correctIndex": 2,
    "explanation": "onActivated сопровождает каждую активацию потомка KeepAlive, включая его первое появление сразу после монтирования. Более поздние возвраты вызывают его без перемонтирования.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Список дочерних компонентов v-for переупорядочивается, и каждый потомок сохраняет своё локальное состояние в позиции DOM, куда он переместился. Какая стратегия ключей это предотвращает?",
    "options": [
      "Использование индекса массива как ключа, закрепляющего состояние по позиции",
      "Пропуск ключей, чтобы Vue всегда пересоздавал каждого потомка",
      "Ключование случайным значением, перегенерируемым при каждом рендере",
      "Ключование стабильным уникальным id каждого элемента, чтобы состояние следовало за элементом"
    ],
    "correctIndex": 3,
    "explanation": "Идентичность для повторного использования следует за ключом. Стабильный id элемента заставляет Vue перемещать существующий экземпляр вместе с его элементом, сохраняя локальное состояние на новой позиции.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Для <textarea v-model=\"bio\">bio text</textarea> что показывает привязанный элемент?",
    "options": [
      "Значение v-model, поскольку внутренняя интерполяция в textarea игнорируется",
      "Всегда буквальный внутренний текст, поскольку v-model не может его привязать",
      "Оба текста, соединённые пробелом",
      "Атрибут placeholder вместо любого содержимого"
    ],
    "correctIndex": 0,
    "explanation": "Vue привязывает значение textarea через v-model, поэтому написанное вручную внутреннее содержимое не действует как интерполяция. Поле показывает значение модели.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "При v-model.number пользователь вводит 12px в текстовое поле. Какое значение сохраняет разбор .number?",
    "options": [
      "NaN, поскольку вся строка нечисловая",
      "12, поскольку parseFloat сохраняет ведущий числовой префикс",
      "Нетронутую строку \"12px\"",
      "12000, масштабированное числом конечных символов"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор .number использует parseFloat и возвращается к исходной строке только когда результат NaN. Поэтому parseFloat(\"12px\") сохраняет 12.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Что отрендерено, когда view содержит Beta?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Beta\")\n</script>\n<template><component :is=\"view\" /></template>\n```",
    "options": [
      "Alpha",
      "Ничего, динамическим именам нужны импорты",
      "Компонент Beta",
      "Буквальный текст Beta"
    ],
    "correctIndex": 2,
    "explanation": "Атрибут is выбирает компонент, зарегистрированный под именем Beta. Рендер динамического компонента поэтому показывает содержимое Beta.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "С какими атрибутами рендерится якорь?\n\n```\n<script setup>\nconst attr = \"href\"\nconst url = \"/docs\"\n</script>\n<template><a v-bind:[attr]=\"url\">Docs</a></template>\n```",
    "options": [
      "attr=\"href\" и url=\"/docs\"",
      "href=\"[attr]\"",
      "Никаких атрибутов, динамическим аргументам нужны методы",
      "href=\"/docs\""
    ],
    "correctIndex": 3,
    "explanation": "Аргумент в скобках вычисляет attr в строку href. Затем атрибут href привязывается к url, что даёт href=\"/docs\".",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Что видит посетитель до монтирования приложения от <p v-cloak>{{ msg }}</p>, когда CSS задаёт [v-cloak] { display: none }?",
    "options": [
      "Ничего, абзац скрыт CSS плаща",
      "Сырой текст с двойными фигурными скобками {{ msg }}",
      "msg без стилей",
      "Контур пустого абзаца"
    ],
    "correctIndex": 0,
    "explanation": "Правило display: none применяется, пока v-cloak присутствует до монтирования. Vue удаляет атрибут после монтирования, раскрывая отрендеренный абзац.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Что пишется в лог после scope.stop() и n.value = 2?\n\n```\n<script setup>\nimport { ref, watchEffect, effectScope } from \"vue\"\nconst n = ref(0)\nconst scope = effectScope()\nscope.run(() => watchEffect(() => console.log(n.value)))\nscope.stop()\nn.value = 2\n</script>\n```",
    "options": [
      "0 затем 2",
      "только 0",
      "только 2",
      "Вообще ничего"
    ],
    "correctIndex": 1,
    "explanation": "Эффект писал 0 в лог во время первого запуска внутри области. Остановка области разбирает его, поэтому более позднее изменение на 2 ничего не пишет в лог.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { ref, unref } from \"vue\"\nconst n = ref(7)\nconsole.log(unref(n))\n</script>\n```",
    "options": [
      "Представление объекта ref",
      "undefined",
      "7",
      "Ошибка о приватном доступе к .value"
    ],
    "correctIndex": 2,
    "explanation": "unref читает .value, когда его аргумент — ref. Его лог поэтому печатает нижележащее число 7.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Что отрендерено после сырого изменения?\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconst raw = toRaw(s)\nraw.n = 5\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "5, поскольку raw и прокси разделяют хранилище и обновляются",
      "undefined, поскольку сырые объекты не могут рендериться",
      "NaN, поскольку прокси теряет свою цель",
      "1 в закэшированном рендере, поскольку сырая запись не запустила эффект"
    ],
    "correctIndex": 3,
    "explanation": "Сырой объект и прокси разделяют одни и те же данные, но только записи через прокси уведомляют эффекты. Обновление не запланировано, поэтому отрендеренный абзац всё ещё показывает предыдущую 1 до реактивного изменения.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(3)\nconst doubled = computed(() => base.value * 2)\nconst quadrupled = computed(() => doubled.value * 2)\n</script>\n<template><p>{{ quadrupled }}</p></template>\n```",
    "options": [
      "12",
      "6",
      "3",
      "24"
    ],
    "correctIndex": 0,
    "explanation": "Цепочка вычисляет base умножить на два, затем этот результат снова умножить на два. При base 3 quadrupled рендерит 12.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Что пишется в лог по порядку?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v, _old, onCleanup) => { onCleanup(() => console.log(\"clean\")); console.log(\"run\" + v) })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "run1, run2, clean",
      "run1, clean, run2",
      "clean, run1, run2",
      "только run2"
    ],
    "correctIndex": 1,
    "explanation": "Первое изменение запускает колбэк и регистрирует его очистку. Перед вторым запуском Vue вызывает эту очистку, поэтому за run1 следует clean, затем run2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Потомок бросает ошибку в mounted. Родитель errorCaptured пишет \"parent\" в лог и возвращает false; дедушка errorCaptured написал бы \"grand\" в лог. Что пишется в лог?",
    "options": [
      "только grand",
      "parent и grand",
      "только parent",
      "Ничего, ошибки в mounted проглатываются"
    ],
    "correctIndex": 2,
    "explanation": "Возврат false из errorCaptured останавливает распространение. Родитель пишет в лог и обрабатывает ошибку, поэтому хук дедушки не вызывается.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Потомок объявляет flag с типом [Boolean, String]. Родитель пишет <Child flag />. Что потомок рендерит для flag?",
    "options": [
      "\"\"",
      "undefined",
      "false",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Пустой атрибут приводится к boolean, когда Boolean стоит перед String в объявлении типа. Поэтому flag получает true.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Корень дочернего компонента — <button>Hi</button>, и он не объявляет emits. Родитель помещает @click=\"n++\" на Child при n равном 0. После клика что рендерится?",
    "options": [
      "1",
      "0",
      "undefined",
      "Обработчик клика вместо этого становится prop"
    ],
    "correctIndex": 0,
    "explanation": "click не является объявленным emit, поэтому слушатель проваливается к корневому button дочернего компонента. Клик по нему запускает обработчик родителя и увеличивает n до 1.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "У родителя label = \"P\", у потомка собственный label = \"C\", а содержимое слота родителя — {{ label }}. Что рендерится в слоте?",
    "options": [
      "C, поскольку содержимое слота использует область потомка",
      "P, поскольку содержимое слота компилируется в области родителя",
      "PC, обе привязки объединены",
      "undefined, поскольку label не является slot prop"
    ],
    "correctIndex": 1,
    "explanation": "Содержимое слота компилируется там, где оно написано. Двойные фигурные скобки читают привязку label родителя, рендеря P независимо от состояния потомка.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Корень предоставляет theme \"red\", средний компонент предоставляет theme \"blue\", а листовой делает inject theme. Что рендерит листовой?",
    "options": [
      "\"red\"",
      "Ошибка неоднозначного провайдера",
      "\"blue\"",
      "Оба значения соединены"
    ],
    "correctIndex": 2,
    "explanation": "Инжекция разрешается к ближайшему предку-провайдеру. blue среднего компонента перекрывает red корня для потомков ниже него.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Компоненты A и B каждый вызывают useCounter(), создающий собственный ref. A увеличивает один раз. Что рендерят A и B?",
    "options": [
      "A рендерит 1 и B рендерит 1",
      "A рендерит 0 и B рендерит 1",
      "A рендерит 1 и B рендерит 0",
      "Оба рендерят undefined"
    ],
    "correctIndex": 2,
    "explanation": "Каждый вызов композабла создаёт свежее реактивное состояние с областью этого вызова. Увеличение счётчика A оставляет счётчик B в его начальном 0.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Что рендерится для picked, когда отмечено радио со значением \"b\"?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref(\"b\")\n</script>\n<template><label><input type=\"radio\" value=\"a\" v-model=\"picked\"> A</label><label><input type=\"radio\" value=\"b\" v-model=\"picked\"> B</label><p>{{ picked }}</p></template>\n```",
    "options": [
      "b",
      "true",
      "1",
      "[\"b\"]"
    ],
    "correctIndex": 0,
    "explanation": "Группа радио привязывает значение отмеченного радио, а не boolean. Поэтому picked рендерит b.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Что отрендерено, когда ok равно true?\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><template v-if=\"ok\"><span>A</span><span>B</span></template></template>\n```",
    "options": [
      "Только A",
      "A и B без элемента-обёртки",
      "Элемент template, содержащий оба",
      "Ничего, template v-if нужен key"
    ],
    "correctIndex": 1,
    "explanation": "Template v-if группирует span под одним условием без создания DOM-обёртки. Оба span рендерятся на месте.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Какой текст отрендерен?\n\n```\n<script setup>\n</script>\n<template><span v-for=\"(v, k) in { a: 1, b: 2 }\" :key=\"k\">{{ k }}={{ v }} </span></template>\n```",
    "options": [
      "1=a 2=b ",
      "a b ",
      "a=1 b=2 ",
      "b=2 a=1 "
    ],
    "correctIndex": 2,
    "explanation": "Итерация по объекту сначала алиасит значение, вторым — ключ. Поэтому каждая запись рендерит свой ключ с последующим значением в порядке вставки.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "Пользователь нажимает Ctrl+Enter в поле. Что отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input @keydown.enter.exact=\"n++\"><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "Enter полностью игнорируется",
      "0, поскольку .exact отклоняет дополнительный модификатор Ctrl"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор .exact требует, чтобы никакие системные клавиши не нажимались вместе с Enter. Поэтому Ctrl+Enter не запускает обработчик.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Какой атрибут class отрендерен?\n\n```\n<script setup>\n</script>\n<template><div :class=\"[\"base\", { on: true }, { off: false }]\">x</div></template>\n```",
    "options": [
      "base on",
      "base on off",
      "on",
      "base [object Object]"
    ],
    "correctIndex": 0,
    "explanation": "Записи массива нормализуются вместе: строка всегда включается, и каждый объект добавляет ключи с истинными значениями. off равно false, поэтому class равен base on.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Опции используют :value с объектами { id: 1 } и { id: 2 }, а picked начинается как второй объект. Что отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref({ id: 2 })\n</script>\n<template><select v-model=\"picked\"><option :value=\"{ id: 1 }\">One</option><option :value=\"{ id: 2 }\">Two</option></select><p>{{ picked.id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "\"[object Object]\""
    ],
    "correctIndex": 1,
    "explanation": "Объектные значения option сопоставляются по идентичности в модели. Поэтому picked.id рендерит 2 для выбранного второго option.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Где span появляется в DOM, когда disabled равно true?\n\n```\n<script setup>\n</script>\n<template><div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div></template>\n```",
    "options": [
      "Добавлен к body",
      "Полностью удалён из DOM",
      "Внутри div в его логическом месте",
      "Дублирован в обоих местах"
    ],
    "correctIndex": 2,
    "explanation": "Отключённый Teleport рендерит своих потомков на месте. Поэтому span остаётся внутри окружающего div вместо перемещения к body.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Асинхронный потомок под Suspense бросает ошибку во время setup, и предок errorCaptured пишет \"caught\" в лог. Что показано вместо fallback?",
    "options": [
      "Fallback-слот навсегда",
      "Потомок отрендерен с пустыми данными",
      "Пустая граница Suspense",
      "Запускается путь обработки ошибок, при этом предок пишет \"caught\" в лог"
    ],
    "correctIndex": 3,
    "explanation": "Suspense обрабатывает ожидающее состояние, а не сбои. Отклонение распространяется к обработке ошибок, где запускается хук errorCaptured предка.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "При <KeepAlive include=\"Alpha\"> Alpha устанавливает локальный текст, пользователь переключается на Beta и обратно. Что происходит с текстом Alpha?",
    "options": [
      "Он сохраняется, поскольку Alpha был закэширован",
      "Он сбрасывается, поскольку Beta заменил его",
      "Он становится undefined",
      "Он копируется в Beta"
    ],
    "correctIndex": 0,
    "explanation": "include сопоставляет Alpha по имени, поэтому KeepAlive кэширует его экземпляр. Возврат к Alpha реактивирует его с сохранённым локальным текстом.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "При :css=\"false\" и хуке ухода, ещё не вызвавшем done, что происходит с уходящим элементом?",
    "options": [
      "Он всё равно удаляется немедленно",
      "Он остаётся до вызова хуком done()",
      "Он переключается обратно во вход",
      "Vue ждёт один тик, затем удаляет его"
    ],
    "correctIndex": 1,
    "explanation": "При отключённых CSS-переходах время удаления принадлежит хукам. Vue оставляет элемент на месте, пока done() не просигнализирует о завершении ухода.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "После изменения n с 0 на 1 что пишет директива в лог?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\nconst vLog = (el, binding) => console.log(\"updated \" + binding.value)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
    "options": [
      "\"updated 0\" только",
      "Ничего, директивы-функции никогда не запускаются после монтирования",
      "\"updated 1\"",
      "\"mounted 1\""
    ],
    "correctIndex": 2,
    "explanation": "Директива в форме функции вызывается на mounted и updated. Поэтому обновление после того, как n становится 1, пишет updated 1 в лог.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "watchers"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script>\nconst mixin = { methods: { label() { return \"from mixin\" } } }\nexport default {\n  mixins: [mixin],\n  template: \"{{ label() }}\"\n}\n</script>\n```",
    "options": [
      "undefined",
      "Ошибка, миксины не могут добавлять методы",
      "\"component\"",
      "\"from mixin\""
    ],
    "correctIndex": 3,
    "explanation": "Опции из миксинов объединяются в компонент, включая методы, которые компонент не переопределяет. Поэтому label() возвращает строку миксина.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Что пишется в лог, когда n меняется с 2 на 5?\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  watch: { n(now, before) { console.log(now, before, this.n) } }\n}\n</script>\n```",
    "options": [
      "5 2 5",
      "2 5 2",
      "5 5 5",
      "Ничего, обработчики watch не получают this"
    ],
    "correctIndex": 0,
    "explanation": "Обработчики Options watch получают новое и старое значения при this, привязанном к экземпляру. После изменения они пишут 5, 2 и текущее this.n, равное 5.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Родитель меняет count с 3 на 8. Что рендерит потомок?\n\n```\n<script setup>\nconst { count } = defineProps([\"count\"])\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "3, замороженное в момент деструктуризации",
      "8, поскольку деструктурированные props остаются реактивными",
      "undefined",
      "Предупреждение и никакого вывода"
    ],
    "correctIndex": 1,
    "explanation": "В текущих сборках Vue деструктурированные props компилируются в реактивные обращения. Поэтому шаблон потомка перерендеривается с новым count 8.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "SFC с <style module> определяет .title { color: red; }. Что :class=\"$style.title\" помещает на элемент?",
    "options": [
      "Буквальную строку title",
      "Никакого класса, модулям нужна глобальная регистрация",
      "Сгенерированное хешированное имя класса для title",
      "Текст селектора \".title\""
    ],
    "correctIndex": 2,
    "explanation": "Обработка CSS-модулей переписывает имена классов во избежание коллизий. $style.title предоставляет сгенерированное имя, соответствующее написанному вручную классу title.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Что отрендерено после однократного увеличения source.value?\n\n```\n<script setup>\nimport { ref, toRef } from \"vue\"\nconst source = ref(2)\nconst doubled = toRef(() => source.value * 2)\nsource.value++\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "undefined",
      "2",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "toRef с геттером создаёт связанный ref только для чтения. После того как source становится 3, doubled пересчитывается в 6.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Что пишется в лог?\n\n```\n<script setup>\nimport { readonly, isReadonly } from \"vue\"\nconst ro = readonly({ n: 1 })\nconsole.log(isReadonly(ro), isReadonly({ n: 1 }))\n</script>\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "isReadonly специально обнаруживает readonly-прокси. Оборачиваемый объект сообщает true, а обычный объект сообщает false.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "flag переключается в false, затем меняется a, затем меняется b. Что пишет эффект в лог после переключения?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst flag = ref(true)\nconst a = ref(0)\nconst b = ref(0)\nwatchEffect(() => console.log(flag.value ? a.value : b.value))\nflag.value = false\na.value = 1\nb.value = 1\n</script>\n```",
    "options": [
      "Два лога, для a затем b",
      "Только изменение b пишет 1 в лог, поскольку a больше не читается",
      "Ничего после переключения",
      "Ошибка об условных зависимостях"
    ],
    "correctIndex": 1,
    "explanation": "Каждый запуск повторно собирает зависимости из фактически прочитанного. Когда flag равен false, эффект читает b вместо a, поэтому изменение a больше его не запускает.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Что пишется в лог после одного клика?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst show = ref(false)\nasync function go() { show.value = true; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p v-if=\"show\">New</p></div></template>\n```",
    "options": [
      "null",
      "Ошибка, элемент ещё не в DOM",
      "\"New\", поскольку nextTick дождался сброса",
      "undefined, всегда"
    ],
    "correctIndex": 2,
    "explanation": "Переключение show планирует рендер, который сбрасывается асинхронно. Ожидание nextTick продолжает работу после сброса, поэтому запрос находит новый абзац.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "При scrollBehavior, возвращающем { top: 0 } у роутера, что происходит при навигации на новую страницу?",
    "options": [
      "Смена маршрута задерживается на один тик",
      "Предыдущая страница остаётся прокрученной на месте",
      "Новая запись истории блокируется",
      "Окно прокручивается наверх для новой страницы"
    ],
    "correctIndex": 3,
    "explanation": "scrollBehavior решает позицию прокрутки для каждой навигации. Возврат top 0 сбрасывает окно наверх при рендере нового маршрута.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Что рендерит хранилище после $patch?\n\n```\n<script setup>\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nstore.$patch({ count: 5 })\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "5",
      "Неизменённый предыдущий count",
      "undefined, $patch нужна функция",
      "Объект результата PATCH-запроса"
    ],
    "correctIndex": 0,
    "explanation": "$patch объединяет объект частичного состояния в хранилище. Поэтому count становится 5, и шаблон рендерит новое значение.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Разработчик кликает событие компонента во временной шкале Devtools. Какая дополнительная информация показана?",
    "options": [
      "Размер продакшн-бандла для этого события",
      "Payload, с которым было испущено это событие",
      "Заголовки ответа сервера",
      "Ничего, записи временной шкалы — только метки"
    ],
    "correctIndex": 1,
    "explanation": "Записи временной шкалы раскрываются в детали, записанные для события. Для emits компонентов это включает аргументы payload, что помогает отслеживать поток данных.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Что утверждает этот тест?\n\n```\nimport { mount } from \"@vue/test-utils\"\nimport { ref } from \"vue\"\ntest(\"increments\", async () => {\n  const w = mount({ setup() { const n = ref(0); return { n } }, template: \"<button @click=\\\"n++\\\">{{ n }}</button>\" })\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
    "options": [
      "Текст кнопки остаётся 0 до перемонтирования",
      "Тест не находит элемент button",
      "Что отрендеренный текст стал \"1\" после сброса обновления",
      "Что trigger бросает ошибку для нативных кликов"
    ],
    "correctIndex": 2,
    "explanation": "trigger возвращает промис, разрешающийся после сброса обновлений Vue. Его ожидание позволяет инкременту отрендериться, поэтому утверждение читает текст 1.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Серверный HTML рендерит метку времени, отличную от той, что клиент рендерил бы при hydration. Что делает Vue?",
    "options": [
      "Он навсегда тихо сохраняет серверный текст",
      "Он повторно загружает серверную страницу",
      "Он преобразует страницу в CSR перезагрузкой",
      "Он предупреждает о несоответствии hydration и обновляет DOM до клиентского рендера"
    ],
    "correctIndex": 3,
    "explanation": "Hydration сравнивает клиентское дерево с серверным DOM. Несоответствие сообщается в разработке, и клиентский DOM исправляется до его отрендеренного вывода.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Страница Nuxt использует useFetch для своего заголовка на сервере. Что происходит при hydration этой страницы клиентом?",
    "options": [
      "useFetch повторно использует сериализованные данные payload вместо повторной загрузки",
      "Клиент отбрасывает серверный HTML",
      "useFetch запускается только на клиенте после hydration",
      "Заголовок загружается заново при каждой смене маршрута"
    ],
    "correctIndex": 0,
    "explanation": "useFetch сохраняет серверные результаты в payload, встроенном в страницу. Hydrated-страницы поэтому повторно используют эти данные без дублирующего запроса.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Во время разработки Vite разработчик редактирует шаблон открытого SFC. Что делает HMR через плагин Vue?",
    "options": [
      "Перезапускает dev-сервер с нуля",
      "Обновляет только этот компонент в браузере без полной перезагрузки",
      "Пересобирает весь продакшн-бандл",
      "Применяет изменения только после ручного обновления"
    ],
    "correctIndex": 1,
    "explanation": "Плагин Vue для Vite отслеживает SFC-модули для горячих обновлений. Редактирование шаблона горячо патчит запущенную страницу вместо её полной перезагрузки.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Страница много раз перерендеривается, пока полностью статический блок заголовка никогда не меняется. При статическом поднятии что происходит с этим блоком?",
    "options": [
      "Он пересоздаётся с нуля при каждом рендере",
      "Он перемещается в web worker",
      "Его vnode создаётся один раз и повторно используется между рендерами",
      "Он становится только серверно рендерящимся"
    ],
    "correctIndex": 2,
    "explanation": "Компилятор выносит создание статического vnode из функции рендера. Более поздние рендеры повторно используют закэшированный vnode вместо перестройки этого поддерева.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Рекурсивный TreeNode рендерит своих потомков самим собой, названным по имени файла SFC. Для узла a с потомком b какой текст рендерится?",
    "options": [
      "Только a, рекурсия останавливается на одном уровне",
      "Ошибка бесконечного цикла",
      "Undefined, самоссылке нужна глобальная регистрация",
      "a с последующим b, вложенным рекурсией"
    ],
    "correctIndex": 3,
    "explanation": "Компонент разрешает собственное имя в своём шаблоне и рендерится один раз на узел. Поэтому узел a показывает себя с последующим своим потомком b.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Сеттер customRef использует setTimeout перед присваиванием и вызовом trigger. Ввод двух быстрых значений заканчивается последним после задержки. Что в итоге рендерится?",
    "options": [
      "Последнее введённое значение после отложенного trigger",
      "Только первое введённое значение",
      "Ничего, customRef нельзя использовать в шаблонах",
      "undefined до перемонтирования компонента"
    ],
    "correctIndex": 0,
    "explanation": "Пользовательский сеттер откладывает и сохранение, и запуск. Только когда таймер срабатывает, trigger уведомляет эффекты, рендеря финальное устоявшееся значение.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Потомок объявляет disabled как Boolean. Родитель пишет <Child disabled />. Что {{ disabled }} рендерит в потомке?",
    "options": [
      "\"\"",
      "true",
      "false",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Голый атрибут boolean-prop приводится к true. Поэтому потомок получает и рендерит true для disabled.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Что отрендерено?\n\n```\n<script setup>\nconst items = [1, 2]\n</script>\n<template><List v-for=\"item in items\" :key=\"item\" v-slot=\"p\">{{ p.item }}</List></template>\n```",
    "options": [
      "Только 2, побеждает последний вызов слота",
      "undefined для обоих слотов",
      "1 затем 2, один scoped-слот на List",
      "Весь массив items дважды"
    ],
    "correctIndex": 2,
    "explanation": "Каждый экземпляр List рендерит свой scoped-слот со своим prop item. Две итерации поэтому рендерят 1 затем 2.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Что пишется в лог в итоге?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v), { once: true })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "1 и 2",
      "только 2",
      "Ошибка, once не является опцией watch",
      "только 1"
    ],
    "correctIndex": 3,
    "explanation": "При once: true наблюдатель останавливается после первого вызова. Изменение n на 1 пишет 1 в лог, а более позднее изменение на 2 игнорируется.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Для потомка KeepAlive, появляющегося впервые, в каком порядке эти хуки пишут в лог?\n\n```\n<script setup>\nimport { onMounted, onActivated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonActivated(() => console.log(\"activated\"))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "mounted, activated",
      "activated, mounted",
      "только activated",
      "только mounted"
    ],
    "correctIndex": 0,
    "explanation": "Только что закэшированный компонент сначала монтируется, затем активируется для показа. Только более поздние реактивации пишут activated в лог без нового mounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Элементы [A, B] со стабильными ключами id развёрнуты, и у A было локальное состояние счётчика 3. Где это состояние после разворота?",
    "options": [
      "Потеряно, поскольку переупорядочение сбрасывает компоненты",
      "С элементом A на его новой позиции, поскольку ключ следует за элементом",
      "Закреплено на первой позиции независимо от элемента",
      "Скопировано в оба A и B"
    ],
    "correctIndex": 1,
    "explanation": "Повторное использование сопоставляется по ключу, поэтому экземпляр, несущий состояние, перемещается со своим элементом. После разворота состояние счётчика A следует за A.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Что показывает textarea?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst bio = ref(\"from model\")\n</script>\n<template><textarea v-model=\"bio\">inner text</textarea></template>\n```",
    "options": [
      "\"inner text\"",
      "Оба текста соединены",
      "\"from model\"",
      "Пустое поле"
    ],
    "correctIndex": 2,
    "explanation": "v-model привязывает значение textarea из модели, перекрывая написанное вручную внутреннее содержимое. Поэтому поле показывает from model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "Пользователь вводит / набирает 12px в это поле, смоделированное через v-model.number. Что отрендерено?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(\"\")\n</script>\n<template><input v-model.number=\"n\"><p>{{ n }}</p></template>\n```",
    "options": [
      "\"12px\"",
      "NaN",
      "Пустой абзац",
      "12"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор .number разбирает через parseFloat, который читает ведущий числовой префикс. Ввод 12px поэтому сохраняет и рендерит 12.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  }
];
