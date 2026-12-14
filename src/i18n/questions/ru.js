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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Какой тег в шаблоне находит компонент, импортированный в SFC как `UserCard`?",
    "options": [
      "<UserCard /> или <user-card />",
      "Только <usercard> — строчными буквами и без дефиса",
      "<user_card />",
      "<div data-component=\"UserCard\">"
    ],
    "correctIndex": 0,
    "explanation": "Vue находит один и тот же импортированный компонент и по записи в PascalCase, и по записи через дефис в kebab-case, поэтому подходят оба варианта, а обычное слово строчными буквами он считает нативным элементом.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Почему `<input>` в шаблоне считается нативным элементом, а не компонентом?",
    "options": [
      "Потому что у input не может быть событий",
      "Потому что он написан строчными буквами без дефиса и не зарегистрирован",
      "Потому что компоненты обязательно нужно писать на TypeScript",
      "Потому что браузер запрещает вложенные теги внутрь него"
    ],
    "correctIndex": 1,
    "explanation": "При поиске Vue ищет зарегистрированную или импортированную привязку, чьё название совпадает в формах PascalCase или kebab-case; обычный тег строчными буквами не находит такой привязки и остаётся нативным элементом HTML.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Что меняет вызов `defineOptions({ name: \"UserCard\" })` в `<script setup>`?",
    "options": [
      "Регистрирует компонент глобально",
      "Стилизует корневой элемент компонента",
      "Задаёт SFC явное имя компонента для devtools, рекурсии и сопоставления с KeepAlive",
      "Делает все пропсы обязательными"
    ],
    "correctIndex": 2,
    "explanation": "Опция name задаёт имя компонента, которое используют Vue Devtools, списки include/exclude у KeepAlive и поиск при рекурсивном использовании; на вывод интерфейса она не влияет.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Смонтированы два экземпляра одного компонента. Как по умолчанию связано их локальное состояние?",
    "options": [
      "Они используют один общий объект данных",
      "Они делят состояние, только если им задали одинаковый ключ",
      "Второй экземпляр после монтирования копирует состояние первого",
      "Каждый экземпляр получает своё состояние, поскольку data/setup запускается для каждого экземпляра отдельно"
    ],
    "correctIndex": 3,
    "explanation": "Каждый экземпляр компонента запускает собственный setup/data, поэтому изменяемое локальное состояние изолировано, пока родитель специально не передаст им общий реактивный объект.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "reactivity"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "В записи `<component :is=\"current\" />` что задаёт привязка `is`?",
    "options": [
      "Определение компонента, который нужно вывести динамически",
      "Отображается ли компонент на экране",
      "Только ключ элемента для сравнения списков при обновлении",
      "Режим отображения CSS"
    ],
    "correctIndex": 0,
    "explanation": "Пропс `is` выбирает, какой компонент — по имени, определению или тегу нативного элемента — выводит динамический компонент, поэтому один и тот же заполнитель может по очереди показывать разные типы компонентов.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Почему в шаблонах SFC можно использовать самозакрывающиеся теги вида `<Child />` даже для компонентов, у которых в DOM-шаблонах могут быть вложенные элементы?",
    "options": [
      "Самозакрывающийся тег в HTML-строках всегда разбирается как void-элемент",
      "В SFC шаблон компилируется заранее, поэтому самозакрывающиеся теги компонентов допустимы",
      "Vue игнорирует закрывающий тег, поэтому любой тег может самозакрываться",
      "Самозакрываться могут только нативные элементы"
    ],
    "correctIndex": 1,
    "explanation": "Заранее скомпилированные шаблоны SFC не подчиняются разбору void-элементов в HTML, поэтому запись `<Child />` безопасна; в шаблонах внутри DOM лучше писать явный закрывающий тег.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Родитель передаёт `class=\"wide\"` дочернему компоненту с несколькими корнями. Куда попадёт этот класс?",
    "options": [
      "Он будет отброшен с предупреждением",
      "Он применится к каждому корневому элементу",
      "Он унаследуется всеми корневыми элементами",
      "Он сам станет пропсом"
    ],
    "correctIndex": 2,
    "explanation": "Прозрачные атрибуты у компонента с несколькими корнями наследуются всеми корневыми элементами фрагмента, в отличие от компонента с одним корнем, где целевой элемент только один.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Что произойдёт со слушателем вида `@click` на компоненте, который не объявил его в emits?",
    "options": [
      "Он будет отброшен",
      "Vue в рабочей сборке всегда будет выдавать ошибку",
      "Он станет пропсом с именем click",
      "Он унаследуется корневым элементом как нативный слушатель"
    ],
    "correctIndex": 3,
    "explanation": "Необъявленные слушатели унаследуются корневым элементом: объявление в emits лишь резервирует имя события и не даёт ему уйти в прозрачные атрибуты.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "emits"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Почему для тегов компонентов в SFC рекомендуют PascalCase?",
    "options": [
      "HTML приводит имена тегов в заранее скомпилированных шаблонах к нижнему регистру, поэтому PascalCase остаётся однозначным",
      "Vue запрещает kebab-case в SFC",
      "Браузеры требуют прописные буквы во всех пользовательских элементах",
      "PascalCase включает изоляцию CSS"
    ],
    "correctIndex": 0,
    "explanation": "В заранее скомпилированных шаблонах регистр сохраняется, поэтому запись в PascalCase сразу показывает, что это компонент, и не путается с нативными или неизвестными элементами строчными буквами.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Какую роль играет `name` компонента при сопоставлении со списками include/exclude у KeepAlive?",
    "options": [
      "Оно должно совпадать с путём к файлу",
      "Оно сравнивается с именем компонента из defineOptions или из имени файла SFC",
      "Оно сравнивается с первым CSS-классом",
      "Оно важно только в рабочих сборках"
    ],
    "correctIndex": 1,
    "explanation": "KeepAlive сопоставляет именно имена, поэтому явное или выведенное имя компонента решает, попадёт ли экземпляр в кэш или будет из него исключён.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "keep-alive"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Что может стоять внутри `{{ ... }}` в шаблоне как выражение JavaScript?",
    "options": [
      "Любой оператор, включая `if`",
      "Только имя реактивного ref",
      "Одно выражение, которое при желании вызывает функции или использует тернарный оператор",
      "Только строковые литералы"
    ],
    "correctIndex": 2,
    "explanation": "Внутри двойных фигурных скобок должно быть одно выражение, потому что его вычисляют до значения; оператор вроде `if` сам по себе такое значение дать не может.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Где можно безопасно использовать `v-html`, учитывая риск XSS?",
    "options": [
      "В любом месте, где показывается пользовательский ввод",
      "Он автоматически экранирует скрипты",
      "Только внутри тега <script>",
      "Только с доверенной или очищенной разметкой HTML, поскольку он вставляет сырую разметку"
    ],
    "correctIndex": 3,
    "explanation": "v-html разбирает строку как HTML, а не как текст, поэтому недоверенный ввод превращается в разметку и может выполнить внедрённый код, если его предварительно не очистить.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Чем `v-text` отличается от `{{ value }}`?",
    "options": [
      "Он задаёт textContent и заменяет всё вложенное содержимое",
      "Он выводит HTML",
      "Он вычисляет имя атрибута",
      "Он работает только на элементах <input>"
    ],
    "correctIndex": 0,
    "explanation": "Директива v-text присваивает textContent, поэтому разметка в значении остаётся обычным текстом, а прежнее вложенное содержимое заменяется одним текстовым значением.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "Можно ли использовать интерполяцию `{{ ... }}` для значения атрибута?",
    "options": [
      "Да, в любом месте, где встречается атрибут",
      "Нет, для атрибутов нужна директива `v-bind`, потому что фигурные скобки работают только с текстом",
      "Только для атрибута class",
      "Только если атрибут и так динамический"
    ],
    "correctIndex": 1,
    "explanation": "Фигурные скобки работают лишь в текстовых узлах; значения атрибутов нужно задавать через `:attr=\"expr\"`, чтобы Vue мог установить атрибут как привязку.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Что произойдёт, если выражение в шаблоне во время вывода выбросит ошибку?",
    "options": [
      "Vue молча выведет пустой текст",
      "Vue повторит попытку с серверным выводом",
      "Ошибка уйдёт в обработку ошибок, и вывод этого поддерева завершится с ошибкой",
      "В рабочей сборке покажется только предупреждение"
    ],
    "correctIndex": 2,
    "explanation": "Выражения в шаблонах — это обычный JavaScript, который вычисляется во время вывода, поэтому исключение распространяется обычным порядком к обработчикам приложения и errorCaptured.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "Во что компилируется сокращённая запись `:title=\"msg\"`?",
    "options": [
      "В слот с именем title",
      "В `v-on:title=\"msg\"`",
      "В атрибут с буквальным именем `:title`",
      "В `v-bind:title=\"msg\"`"
    ],
    "correctIndex": 3,
    "explanation": "Двоеточие — это сокращение для v-bind, поэтому значение выражения привязывается к атрибуту title, а не записывается как статичный текст.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "Во что компилируется сокращённая запись `@click=\"save\"`?",
    "options": [
      "В `v-on:click=\"save\"`",
      "В `v-bind:click=\"save\"`",
      "В динамический класс с именем click",
      "В `v-if:click=\"save\"`"
    ],
    "correctIndex": 0,
    "explanation": "Префикс @ — это сокращение для v-on, поэтому функция save подключается как обработчик события click.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "event-handling"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Почему выражения в шаблоне могут напрямую обращаться к привязкам верхнего уровня из setup, без префикса?",
    "options": [
      "Шаблоны выполняются в глобальной области видимости",
      "Шаблон компилируется внутри области видимости setup",
      "Vue копирует их в window",
      "`<script setup>` сам открывает привязки верхнего уровня своему же шаблону"
    ],
    "correctIndex": 1,
    "explanation": "Компилятор SFC открывает привязки верхнего уровня из setup области видимости шаблона, поэтому ref и функции можно называть напрямую по имени.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "composition-api"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Что из перечисленного НЕ может быть выражением в шаблоне?",
    "options": [
      "`count + 1`",
      "`user.name.toUpperCase()`",
      "`count++` как блок оператора",
      "`ok ? \"yes\" : \"no\"`"
    ],
    "correctIndex": 2,
    "explanation": "Присвоения с ++ допустимы, но блок операторов не может дать то единственное значение, которое нужно интерполяции; выражение всегда вычисляется в один результат.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Как Vue обрабатывает значение `null` или `undefined` в `{{ value }}`?",
    "options": [
      "Печатает слово \"undefined\"",
      "Выводит предыдущее значение",
      "Бросает ошибку вывода",
      "Выводит ничего (пустой текст)"
    ],
    "correctIndex": 3,
    "explanation": "Интерполированные значения null или undefined нормализуются к пустому тексту, поэтому отсутствующее необязательное значение оставляет пустой текстовый узел.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Что такое директива в шаблонах Vue?",
    "options": [
      "Специальный атрибут с префиксом `v-`, который включает реактивное поведение при изменении его значения",
      "Селектор CSS",
      "Хук жизненного цикла",
      "Особый вид пропса компонента"
    ],
    "correctIndex": 0,
    "explanation": "Директивы реагируют на привязанное выражение и на DOM-элемент, применяя такое поведение, как привязка, условный вывод или собственный эффект.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Что делает `v-bind`, когда его значение — `false` для булевого атрибута вида `disabled`?",
    "options": [
      "Ставит disabled=\"false\", и элемент всё равно оказывается отключён",
      "Удаляет атрибут (не выводит его)",
      "Ставит атрибуту строковое значение \"false\"",
      "Собирает атрибут на родительском элементе"
    ],
    "correctIndex": 1,
    "explanation": "Привязка булевого атрибута при значении false опускается, поэтому элемент не отключается только из-за самого присутствия атрибута.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Что получает значение `v-on`, когда оно используется с модификаторами вроде `.prevent`?",
    "options": [
      "Только строку встроенного оператора",
      "Булевый флаг",
      "Функцию обработчика события с применённым поведением модификаторов",
      "Слот"
    ],
    "correctIndex": 2,
    "explanation": "Директива v-on оборачивает обработчик так, что модификаторы вроде preventDefault или stopPropagation срабатывают вокруг переданного обработчика или выражения.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "event-handling"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "В чём разница между `v-if` и `v-show` на уровне DOM?",
    "options": [
      "v-if переключает display; v-show удаляет элемент",
      "Ни одна из них не влияет на DOM",
      "Обе удаляют элемент",
      "v-if создаёт/удаляет элемент; v-show переключает display:none"
    ],
    "correctIndex": 3,
    "explanation": "Директива v-if работает на уровне структуры и уничтожает/пересоздаёт DOM, а v-show всегда выводит элемент и меняет только стиль display.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Что `v-for` делает с элементом, на котором стоит?",
    "options": [
      "Повторяет элемент (или всё его поддерево) один раз на каждый элемент источника",
      "Выводит его один раз с пропсом-списком",
      "Скрывает его, когда список пуст",
      "Сортирует DOM по алфавиту"
    ],
    "correctIndex": 0,
    "explanation": "Директива v-for выводит по одной копии элемента на каждое итерируемое значение, поэтому при перемещении элементов важна идентичность по ключу.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-for"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Что `v-model` даёт на элементе формы?",
    "options": [
      "Только одностороннюю привязку снаружи внутрь",
      "По умолчанию только двустороннюю привязку (value/input плюс модификаторы)",
      "Автоматическую отправку формы",
      "Слот для сообщений валидации"
    ],
    "correctIndex": 1,
    "explanation": "Директива v-model держит значение поля и состояние модели в синхронизации через значение элемента и событие input, а модификаторы меняют обрезку, разбор и моменты срабатывания.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "forms"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "От чего может зависеть директива `v-else`?",
    "options": [
      "От любого предшествующего элемента где угодно",
      "Только от вычисляемого свойства",
      "От непосредственно предшествующего соседнего v-if/v-else-if",
      "От имени родительского компонента"
    ],
    "correctIndex": 2,
    "explanation": "Директива v-else — часть цепочки соседних элементов, поэтому, если не считать пробелы и комментарии, она должна идти сразу после условной ветки, которую она отрицает.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Что гарантирует директива `v-once`?",
    "options": [
      "Элемент обновится ещё один раз, а потом замрёт навсегда",
      "Она срабатывает раз в секунду",
      "Она монтируется только на сервере",
      "Поддерево выводится один раз и пропускает будущие обновления"
    ],
    "correctIndex": 3,
    "explanation": "Директива v-once кэширует выведенное поддерево, поэтому последующие реактивные изменения не перевыводят эту часть шаблона.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Что делает директива `v-pre` с элементом и его дочерними элементами?",
    "options": [
      "Пропускает компиляцию, оставляя фигурные скобки и директивы буквальным текстом",
      "Предварительно выводит их на сервере",
      "Отключает только обработчики событий",
      "Скрывает элемент до монтирования"
    ],
    "correctIndex": 0,
    "explanation": "Директива v-pre отключает компиляцию шаблона для этого поддерева, что удобно, когда нужно документировать сам синтаксис Vue.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Когда Vue снимает `v-cloak` с элемента?",
    "options": [
      "После первого щелчка",
      "Когда компонент монтируется и берёт DOM под контроль",
      "Никогда; его должен убрать CSS",
      "На сервере во время renderToString"
    ],
    "correctIndex": 1,
    "explanation": "Этот атрибут нужен, чтобы скрыть некомпилированную разметку до монтирования; Vue убирает его, как только приложение смонтировалось на этом элементе.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "lifecycle"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Что регистрирует зависимость во время выполнения реактивного эффекта?",
    "options": [
      "Запись в свойство",
      "Вызов функции с именем track",
      "Чтение отслеживаемого реактивного свойства (ловушка get)",
      "Монтирование компонента"
    ],
    "correctIndex": 2,
    "explanation": "Прокси Vue 3 фиксируют чтения в ловушке get, связывая активный эффект с этим свойством, чтобы последующие записи могли повторно запустить его.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Что запускает зависимые эффекты при изменении реактивного состояния?",
    "options": [
      "Повторное чтение свойства",
      "Таймер опроса",
      "Пересборка всего приложения",
      "Ловушка set, уведомляющая подписанные эффекты"
    ],
    "correctIndex": 3,
    "explanation": "Записи через ловушку set прокси уведомляют отслеживаемые эффекты, которые ставятся в очередь или выполняются синхронно в зависимости от момента сброса.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Почему деструктуризация `const { n } = reactiveObj` теряет реактивность в обычном скрипте?",
    "options": [
      "Деструктурированное значение — отдельное простое значение, а не чтение через прокси",
      "реактивные объекты нельзя деструктурировать",
      "Vue запрещает деструктуризацию",
      "Теряется только первое свойство"
    ],
    "correctIndex": 0,
    "explanation": "Реактивность заключается в доступе к свойству через прокси; копирование значения в сторону разрывает связь, если toRefs/toRef не создаёт рефы.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "toRefs"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Что возвращает `toRaw(proxy)`?",
    "options": [
      "Глубокий клон",
      "Исходный целевой объект под прокси",
      "Readonly-копию",
      "Реф, оборачивающий прокси"
    ],
    "correctIndex": 1,
    "explanation": "toRaw разворачивает реактивный прокси до лежащей в основе цели, что полезно для проверок идентичности или передачи простого объекта библиотекам.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Что предотвращает `markRaw(obj)`?",
    "options": [
      "Использование объекта как пропса",
      "Сборку мусора",
      "Превращение объекта в реактивный (его идентичность помечается как нереактивная)",
      "Серверный рендеринг"
    ],
    "correctIndex": 2,
    "explanation": "Помеченные как raw объекты никогда не преобразуются в реактивные прокси, что удобно для больших неизменяемых данных или экземпляров сторонних классов.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "performance"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Что такое реактивный эффект в системе Vue?",
    "options": [
      "Любой обработчик DOM-события",
      "Computed-геттер, который не может перезапускаться",
      "Только lifecycle-хук",
      "Функция, чьи реактивные чтения отслеживаются и которая перезапускается при изменении зависимостей"
    ],
    "correctIndex": 3,
    "explanation": "Эффекты (рендер, watchEffect, внутренности computed) собирают зависимости во время выполнения и планируются снова при изменении этих чтений.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Почему эффекты должны останавливаться при размонтировании их компонента?",
    "options": [
      "Чтобы устаревшие эффекты не обновляли мёртвое дерево и не утекали подписки",
      "Vue автоматически хранит их вечно для повторного использования",
      "Остановка сломала бы следующее монтирование",
      "Эффекты нельзя остановить"
    ],
    "correctIndex": 0,
    "explanation": "Эффекты, привязанные к компоненту, очищаются при размонтировании, чтобы они не срабатывали по удалённому DOM и не удерживали память.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "lifecycle"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Что объединяет `effectScope`?",
    "options": [
      "CSS-классы",
      "Реактивные эффекты, созданные во время его выполнения, для коллективного уничтожения",
      "Гарды маршрутов",
      "Слоты шаблонов"
    ],
    "correctIndex": 1,
    "explanation": "Область эффектов — это граница уничтожения: эффекты, созданные внутри run(), можно остановить одним вызовом stop(), например для composable, используемого вне компонента.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Что происходит при чтении реактивного свойства вне какого-либо эффекта?",
    "options": [
      "Регистрируется глобальная зависимость",
      "Создаётся computed",
      "Ничего не отслеживается; значение просто возвращается",
      "Немедленно планируется повторный рендер"
    ],
    "correctIndex": 2,
    "explanation": "Отслеживание имеет смысл только пока активен эффект; обычные чтения вне эффектов просто возвращают текущее значение.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Почему добавление нового свойства в реактивный объект уведомляет эффекты, которые его перебирали?",
    "options": [
      "Уведомлять умеют только массивы",
      "Каждая запись перезапускает всё",
      "Vue опрашивает новые ключи",
      "Перебор отслеживает набор ключей, и добавление уведомляет зависимых от итерации"
    ],
    "correctIndex": 3,
    "explanation": "Перебор (for..in, Object.keys, spread) подписывается на набор ключей объекта, поэтому операции добавления и удаления перезапускают эти эффекты.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Что возвращает `isRef(value)` для рефа, созданного через `ref(0)`?",
    "options": [
      "true",
      "false",
      "undefined",
      "Сырое значение 0"
    ],
    "correctIndex": 0,
    "explanation": "isRef проверяет маркер рефа на объекте, позволяя универсальным помощникам единообразно обрабатывать рефы и простые значения.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Когда присваивание того же примитива в реф запускает эффекты?",
    "options": [
      "Всегда, при каждом присваивании",
      "Никогда, если новое значение равно старому по Object.is",
      "Только в production",
      "Только для строк"
    ],
    "correctIndex": 1,
    "explanation": "Рефы подавляют уведомление, когда значение фактически не меняется (Object.is), избегая лишних перезапусков эффектов.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Что делает `triggerRef(someRef)`?",
    "options": [
      "Разворачивает реф",
      "Уничтожает реф",
      "Вручную уведомляет эффекты, зависящие от рефа, не меняя его значение",
      "Преобразует его в reactive()"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef принудительно отправляет уведомление, что хорошо сочетается с shallowRef, когда о вложенной мутации нужно сообщить вручную после правок на месте.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Как разворачиваются рефы, хранящиеся внутри реактивного объекта?",
    "options": [
      "Они остаются рефами, и шаблоны должны использовать .value",
      "Они становятся readonly",
      "Разворачивается только первое свойство",
      "Чтения свойств автоматически разворачивают их до текущего значения"
    ],
    "correctIndex": 3,
    "explanation": "Реактивные прокси разворачивают вложенные рефы при доступе, поэтому state.countRef читается как число, а не как объект рефа.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Что происходит с рефом, вложенным в обычный (нереактивный) объект, используемый в шаблоне?",
    "options": [
      "Он не разворачивается; значением является сам объект рефа",
      "Он автоматически разворачивается везде",
      "Vue выдаёт предупреждение",
      "Он становится computed"
    ],
    "correctIndex": 0,
    "explanation": "Разворачивание происходит для рефов верхнего уровня шаблона и рефов внутри реактивных объектов; обычные контейнеры сохраняют объект рефа как есть.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Что меняет `shallowRef` по сравнению с `ref` для объектных значений?",
    "options": [
      "Он глубоко преобразует вложенные объекты",
      "Триггерит только замена верхнего .value; вложенные мутации нет",
      "Он делает значение readonly",
      "Он отключает разворачивание в шаблоне"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef хранит объект как есть, поэтому реактивность отслеживает замену самого .value, а не глубокие чтения свойств.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Почему `arrayRef.value.push(x)` может перерисовать v-for по значению рефа?",
    "options": [
      "push заменяет .value",
      "v-for опрашивает массив",
      "ref глубоко преобразует массивы, поэтому push уведомляет зависимых от length/итерации",
      "push автоматически запускает nextTick"
    ],
    "correctIndex": 2,
    "explanation": "Глубокий реф оборачивает массив в реактивный прокси, поэтому мутирующие методы уведомляют эффекты, которые читали length или перебирали массив.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "v-for"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "Для чего полезен `unref(x)` в помощнике, принимающем `number | Ref<number>`?",
    "options": [
      "Он преобразует простые значения в рефы",
      "Он клонирует значение",
      "Он запускает реф",
      "Он возвращает x.value для рефов и сам x иначе"
    ],
    "correctIndex": 3,
    "explanation": "unref нормализует входы «реф или значение» до простого значения, поэтому composable может принимать обе формы, не заботя о вызывающих.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "composables"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Чего стоит избегать в TypeScript при аннотировании рефа, который позже хранит другую форму объекта?",
    "options": [
      "Позволять выводу расшириться до объединения, а затем присваивать несовместимые формы",
      "Использовать generic `ref<Shape>(...)` для фиксации ожидаемого типа",
      "Использовать Ref<Shape> как тип пропса",
      "Аннотировать тип возврата setup"
    ],
    "correctIndex": 0,
    "explanation": "Без явного generic вывод может расширить тип значения, поэтому последующие присваивания задуманной формы могут не пройти проверку типов.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "composition-api"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Может ли реф хранить значение-функцию, не вызывая её автоматически?",
    "options": [
      "Нет, ref вызывает функции сразу",
      "Да, ref хранит любое значение, включая функции, как есть",
      "Только shallowRef может",
      "Функции нужно оборачивать в reactive"
    ],
    "correctIndex": 1,
    "explanation": "ref — универсальный контейнер; значение-функция хранится, и только явный вызов (или API в стиле геттера, вроде toRef) вызовет её.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Какое значение может обернуть `reactive()`?",
    "options": [
      "Любой примитив",
      "Только экземпляры классов",
      "Объект или массив (не примитив)",
      "Только рефы"
    ],
    "correctIndex": 2,
    "explanation": "reactive возвращает Proxy, поэтому примитивы нельзя проксировать; для одиночного примитива используйте ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Когда вложенный объект внутри реактивного объекта преобразуется в прокси?",
    "options": [
      "Сразу при вызове reactive() для всего дерева",
      "Никогда; вложенные объекты остаются обычными",
      "Только при серверном рендеринге",
      "Лениво, когда к этому вложенному свойству обращаются"
    ],
    "correctIndex": 3,
    "explanation": "Вложенное преобразование ленивое: чтение свойства через прокси оборачивает его в этот момент, поэтому неиспользуемые ветки ничего не стоят.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Что проверяет `isReactive(proxy)`?",
    "options": [
      "Является ли значение реактивным прокси (значения, развёрнутые из рефов, исключаются)",
      "Глубоко ли заморожен объект",
      "Изменилось ли значение рефа",
      "Смонтирован ли компонент"
    ],
    "correctIndex": 0,
    "explanation": "isReactive распознаёт реактивные прокси (включая обёрнутые в readonly), в отличие от isRef для контейнеров-рефов.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Что возвращает повторный вызов `reactive()` на уже реактивном прокси?",
    "options": [
      "Новый отдельный прокси",
      "Тот же прокси",
      "Readonly-прокси",
      "Сырую цель"
    ],
    "correctIndex": 1,
    "explanation": "Vue кэширует прокси для каждой сырой цели, поэтому повторное оборачивание возвращает тот же прокси и сравнения идентичности остаются стабильными.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "Чем `shallowReactive` отличается от `reactive`?",
    "options": [
      "Он преобразует рефы в значения",
      "Верхний уровень readonly",
      "Реактивны только свойства верхнего уровня; вложенные объекты обычные",
      "Он требует массивы"
    ],
    "correctIndex": 2,
    "explanation": "shallowReactive проксирует только корневой объект, обменивая глубокую реактивность на производительность с большими вложенными неизменяемыми данными.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "performance"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Почему `reactive({ list: [1] }).list.push(2)` уведомляет v-for по list?",
    "options": [
      "push особым образом заставляет перерисовать",
      "push заменяет родительский объект",
      "Vue наблюдает массивы опросом",
      "Вложенный массив читается через прокси и становится реактивным, поэтому push уведомляет"
    ],
    "correctIndex": 3,
    "explanation": "Чтение .list возвращает реактивный прокси массива; мутирующие методы затем проходят через ловушки, которые уведомляют зависимых от итерации/length.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Какое чреватое ошибками допущение вскрывает передача примитива в `reactive(0)`?",
    "options": [
      "reactive ожидает объект; примитив возвращается с предупреждением как непригодная цель прокси",
      "reactive упакует его в объект",
      "Он бросает ошибку только в тестах",
      "Он автоматически создаёт реф"
    ],
    "correctIndex": 0,
    "explanation": "Прокси нужна объектная цель, поэтому реактивное состояние для одиночного примитива следует моделировать через ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Что стремится предоставить новый утилитный метод `toReactive(obj)`?",
    "options": [
      "Реф на объект",
      "Реактивный прокси для объекта, который может уже быть значением рефа или простым объектом",
      "Readonly-снимок",
      "Глубокий клон"
    ],
    "correctIndex": 1,
    "explanation": "toReactive нормализует вход «объект или реф» до реактивного прокси, чтобы помощники единообразно работали с обеими формами.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Что происходит при `delete state.key` через реактивный прокси?",
    "options": [
      "Ничего не уведомляется",
      "Ключ возвращается при следующем рендере",
      "Зависимые от удаления свойства (эффекты чтения/проверки наличия/перебора) уведомляются",
      "Удаление поддерживают только массивы"
    ],
    "correctIndex": 2,
    "explanation": "Ловушка deleteProperty повторяет ловушку set, уведомляя эффекты, которые читали этот ключ, проверяли его существование или перебирали его.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Почему экземпляр класса, хранящийся в реактивном состоянии, должен сохранять работу своих методов через прокси?",
    "options": [
      "Методы копируются как простые функции",
      "Экземпляры классов не могут быть реактивными",
      "Vue привязывает все методы при создании",
      "Доступ к свойствам через прокси сохраняет `this` при вызове методов через него"
    ],
    "correctIndex": 3,
    "explanation": "Вызов instance.method() через прокси сохраняет прокси как получателя, поэтому чтения и записи внутри метода остаются отслеживаемыми.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "composition-api"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Когда вычисляемый геттер оценивается впервые?",
    "options": [
      "Лениво при первом чтении, затем кэшируется до изменения зависимости",
      "Сразу при создании, всегда",
      "Только при серверном рендеринге",
      "На каждом nextTick независимо от чтений"
    ],
    "correctIndex": 0,
    "explanation": "Вычисляемые значения ленивы: геттер выполняется при первом обращении, а результат кэшируется до инвалидации отслеживаемой зависимостью.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Чего должен избегать вычисляемый геттер?",
    "options": [
      "Чтения рефов",
      "Побочных эффектов вроде мутации состояния или асинхронной работы",
      "Возврата примитива",
      "Чтения в шаблоне"
    ],
    "correctIndex": 1,
    "explanation": "Вычисляемые геттеры должны быть чистыми производными; побочные эффекты место в наблюдателях, а асинхронную работу нельзя кэшировать как синхронное значение.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Что происходит при присваивании readonly computed (только геттеру)?",
    "options": [
      "Он молча записывает в источник",
      "Он превращается в записываемый",
      "В dev выдаётся предупреждение, а на источник это не влияет",
      "В production бросается исключение"
    ],
    "correctIndex": 2,
    "explanation": "У computed только с геттером нет сеттера, поэтому присваивание ничего не делает и лишь предупреждает в разработке, не обновляя источник.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Как computed реагирует на зависимость, которую перестал читать (условная ветка)?",
    "options": [
      "Он хранит устаревшую зависимость вечно",
      "Он навсегда кэширует старый результат",
      "Он отписывается от всех источников",
      "Зависимости собираются заново при каждом запуске, поэтому непрочитанные ветки больше его не инвалидируют"
    ],
    "correctIndex": 3,
    "explanation": "Каждое вычисление заново отслеживает чтения, поэтому после смены ветки изменения теперь непрочитанного источника больше не инвалидируют computed.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Почему метод хуже computed для дорогой производной строки в шаблоне?",
    "options": [
      "Computed кэшируется до изменения зависимостей; метод выполняется при каждом рендере",
      "Методы нельзя использовать в шаблонах",
      "Computed выполняется только на сервере",
      "Методы не могут принимать аргументы"
    ],
    "correctIndex": 0,
    "explanation": "Методы выполняются на каждый вызов рендера, тогда как computed кэширует результат и пересчитывается только после изменения отслеживаемой зависимости.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Что обычно делает сеттер записываемого computed?",
    "options": [
      "Возвращает промис",
      "Мутирует лежащий в основе реф(ы) источника из присвоенного значения",
      "Создаёт новый компонент",
      "Помечает computed как readonly"
    ],
    "correctIndex": 1,
    "explanation": "Двусторонний шаблон computed использует set, чтобы перевести присваивание обратно в записи в исходное состояние, сохраняя единый источник истины.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Может ли computed зависеть от другого computed?",
    "options": [
      "Нет, только от рефов",
      "Только с наблюдателем между ними",
      "Да; инвалидация распространяется по цепочке при изменении базового источника",
      "Только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Вычисляемые рефы сами отслеживаемы, поэтому зависимый computed инвалидируется транзитивно при изменении вышестоящего значения.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Какую идентичность показывает computed, возвращающий новый объект, при повторных чтениях без изменения зависимостей?",
    "options": [
      "Новый объект при каждом чтении",
      "Исходный объект",
      "undefined",
      "Тот же кэшированный объект до изменения зависимости"
    ],
    "correctIndex": 3,
    "explanation": "Кэширование возвращает ту же ссылку на объект до инвалидации, что важно для проверок === в нижележащих эффектах.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Как Vue узнаёт, что computed устарел, до его повторного чтения?",
    "options": [
      "Изменение зависимости помечает его грязным и уведомляет зависимых; пересчёт происходит при следующем чтении",
      "Он опрашивает зависимости",
      "Он пересчитывается сразу при записи",
      "Он создаётся заново шаблоном"
    ],
    "correctIndex": 0,
    "explanation": "Инвалидация push-основанная (пометка «грязный»), а вычисление остаётся ленивым: мгновенное уведомление сочетается с расчётом по требованию.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Какой случай лучше подходит computed, чем watch?",
    "options": [
      "Загрузка данных после смены маршрута",
      "Вывод отформатированной суммы из текущего состояния корзины для отображения",
      "Дебаунс ввода поиска",
      "Логирование каждой клавиши в аналитику"
    ],
    "correctIndex": 1,
    "explanation": "Computed выводит синхронное значение из состояния; наблюдатели нужны для побочных эффектов вроде загрузки, логирования или работы с дебаунсом.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "При `watch([a, b], cb)` как выглядят аргументы-значения cb?",
    "options": [
      "Только новое значение b",
      "Один объединённый объект",
      "Массивы новых и предыдущих значений в порядке источников",
      "Экземпляр компонента"
    ],
    "correctIndex": 2,
    "explanation": "Многоисточниковый watch передаёт согласованные массивы, чтобы колбэк мог позиционно сравнить старые и новые значения каждого источника.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Что делает возвращаемый `watch(...)` хэндл при вызове?",
    "options": [
      "Пауза на один тик",
      "Сброс ожидающих задач только для него",
      "Немедленный перезапуск",
      "Останавливает наблюдатель, чтобы его колбэк больше никогда не выполнялся"
    ],
    "correctIndex": 3,
    "explanation": "watch возвращает хэндл остановки; его вызов отсоединяет эффект — стандартная ручная очистка наблюдателей вне жизненного цикла компонента.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Почему для одного примитивного поля предпочтителен `watch(() => state.count, cb)`, а не `watch(state, cb)`?",
    "options": [
      "Источник-геттер отслеживает только чтения count, поэтому несвязанные глубокие мутации не вызовут cb без deep:true",
      "watch(state) бросает исключение для объектов",
      "Геттеры обходят реактивность",
      "watch(state) устарел"
    ],
    "correctIndex": 0,
    "explanation": "Наблюдение за самим реактивным объектом подразумевает глубокое наблюдение; геттер сужает отслеживание до точного прочитанного свойства.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Что меняет `flush: \"post\"` у watch?",
    "options": [
      "Колбэк выполняется до того, как эффекты рендера прочитают новое значение",
      "Колбэк выполняется после обновления компонента (после рендера)",
      "Наблюдатель становится синхронным",
      "Колбэк дебаунсится на 200 мс"
    ],
    "correctIndex": 1,
    "explanation": "Наблюдатели с post-flush выполняются после обновления DOM, поэтому чтение DOM в колбэке видит новую отрисованную разметку.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Когда стоит выбрать `watchEffect` вместо `watch`?",
    "options": [
      "Когда явно нужны старые и новые значения",
      "Когда наблюдение за параметром маршрута по имени",
      "Когда зависимости динамические и важно только тело эффекта",
      "Когда источник — строковый ключ"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect автоматически отслеживает всё, что читает эффект, и не требует явного старого значения, что подходит для динамических наборов зависимостей.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "watchEffect"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Чем `watchEffect` отличается при setup от `watch` без immediate?",
    "options": [
      "Оба одинаковы",
      "watchEffect никогда не выполняется до изменения зависимости",
      "watch выполняется сразу по умолчанию",
      "watchEffect выполняется сразу; обычный watch ждёт изменения"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect сразу один раз выполняет свою функцию, чтобы собрать зависимости, а watch срабатывает только после последующего изменения источника, если не задано immediate:true.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "watchEffect"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Что происходит с асинхронной работой наблюдателя, когда предыдущий запуск зарегистрировал очистку через onCleanup?",
    "options": [
      "Очистка выполняется перед следующим вызовом колбэка",
      "Очистка выполняется только при размонтировании",
      "Очистка игнорируется для асинхронных колбэков",
      "Очистка отменяет компонент"
    ],
    "correctIndex": 0,
    "explanation": "onCleanup выполняется перед повторным запуском наблюдателя (и при остановке), позволяя прервать летящие запросы или снять таймеры.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "Получает ли `watch(() => state.obj, cb, { deep: true })` действительно новое старое значение объекта?",
    "options": [
      "Да, снимок-клон",
      "Нет; новое и старое — одна и та же ссылка на объект, потому что объект мутирован на месте",
      "Старое значение — родительский компонент",
      "Старое значение undefined до второго изменения"
    ],
    "correctIndex": 1,
    "explanation": "Глубокое наблюдение фиксирует мутацию одного объекта, поэтому предыдущее и текущее — одна ссылка, и для сравнения снимков нужно вручную клонировать.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "На что влияют `pause()`/`resume()` хэндла наблюдателя (новее в Vue)?",
    "options": [
      "resume() принудительно вызывает колбэк с устаревшими значениями",
      "Пауза удаляет реф источника",
      "Пауза приостанавливает вызов колбэка до resume; поставленные в очередь изменения не доставляются, пока стоит пауза",
      "Ни то ни другое не существует в Composition API"
    ],
    "correctIndex": 2,
    "explanation": "Хэндл наблюдателя умеет ставить доставку на паузу и возобновлять её, что полезно, когда изменения временно игнорируются во время более крупной транзакции.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Почему колбэк наблюдателя может вызвать бесконечный цикл, если он пишет в собственный источник?",
    "options": [
      "Vue запрещает записи в наблюдателях",
      "Геттер источника перезаписывается",
      "Наблюдатели выполняются в отдельном потоке",
      "Запись снова запускает наблюдатель, который снова пишет"
    ],
    "correctIndex": 3,
    "explanation": "Колбэк, мутирующий наблюдаемый источник, планирует себя заново, поэтому нужны защиты или другие источники, чтобы сойтись.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "В какой области видимости нужно вызывать композаблы жизненного цикла, такие как `onMounted`, чтобы зарегистрировать их на компоненте?",
    "options": [
      "Синхронно во время setup (или в другом контексте жизненного цикла/эффекта)",
      "Внутри асинхронного колбэка после setup",
      "Любая функция, вызванная позже из обработчика клика, всегда сработает",
      "Только внутри шаблона"
    ],
    "correctIndex": 0,
    "explanation": "Регистрация требует, чтобы текущий экземпляр был активен во время setup; если вызвать onMounted позже из обработчика события, контекст экземпляра теряется.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Каков порядок вызовов onMounted у родителя и потомков при первоначальном монтировании?",
    "options": [
      "Сначала родитель, затем потомки",
      "Потомки монтируются до того, как выполнится onMounted родителя",
      "onMounted выполняется только у корневого компонента",
      "Порядок случаен при каждом рендере"
    ],
    "correctIndex": 1,
    "explanation": "Потомки завершают монтирование раньше, поэтому в onMounted родителя всё поддерево уже полностью смонтировано в DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Когда выполняется `onBeforeUpdate` относительно патча DOM?",
    "options": [
      "После патча, для чтения нового DOM",
      "Только при размонтировании",
      "До патча DOM, пока он ещё показывает старый результат",
      "Только при SSR"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUpdate срабатывает, когда повторный рендер уже запущен, но до того, как Vue применит патч к DOM, поэтому DOM всё ещё отражает предыдущее состояние.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Когда выполняется `onUpdated`?",
    "options": [
      "После изменения данных, до повторного рендера",
      "После удаления компонента",
      "Только во время setup",
      "После того как компонент повторно отрендерился и обновил DOM"
    ],
    "correctIndex": 3,
    "explanation": "onUpdated выполняется после патча, поэтому подходит для измерений DOM после применения обновления.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Что сообщают хуки `onRenderTracked` и `onRenderTriggered`, доступные только в режиме разработки?",
    "options": [
      "Какие реактивные зависимости собрал рендер / какая зависимость вызвала повторный рендер",
      "Тайминги сервера",
      "Изменения маршрута",
      "Изменения CSS-классов"
    ],
    "correctIndex": 0,
    "explanation": "Эти отладочные хуки показывают события отслеживания и срабатывания эффекта рендера, помогая понять, почему компонент перерисовался.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "devtools"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Что происходит с хуками жизненного цикла, зарегистрированными внутри композабла, вызванного из setup?",
    "options": [
      "Они игнорируются",
      "Они привязываются к экземпляру вызвавшего компонента",
      "Их нужно регистрировать вручную",
      "Они выполняются только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "Поскольку композабл выполняется синхронно в setup, регистрируемые им хуки привязываются к тому же текущему экземпляру, что и при прямом вызове.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Что гарантирует `onUnmounted`, чего не гарантирует `onBeforeUnmount`?",
    "options": [
      "DOM компонента всё ещё присутствует",
      "Пропсы всё ещё можно изменять",
      "DOM удалён, и экземпляр больше не наблюдает за своим поддеревом",
      "Эффекты всё ещё можно пересоздать"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount выполняется, пока DOM ещё на месте; onUnmounted выполняется после разбора, это последняя точка для финальной очистки побочных эффектов.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Как возврат `false` из errorCaptured меняет распространение ошибки?",
    "options": [
      "Повторяет рендер",
      "Автоматически монтирует резервный компонент",
      "Логирует дважды",
      "Останавливает распространение ошибки к вышестоящим предкам"
    ],
    "correctIndex": 3,
    "explanation": "Возврат false останавливает распространение вверх после обработки, поэтому вышестоящие предки не обрабатывают ту же ошибку повторно.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Какой хук Composition API по времени соответствует `created` из Options API?",
    "options": [
      "Сам setup выполняется вместо beforeCreate/created",
      "onMounted",
      "onBeforeUnmount",
      "onUpdated"
    ],
    "correctIndex": 0,
    "explanation": "setup() выполняется до того, как контекст рендера готов, занимая ту же раннюю фазу, что beforeCreate/created вместе.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composition-api"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Почему стоит избегать обращения к DOM в setup()?",
    "options": [
      "Обращение к DOM запрещено в setup",
      "Собственный DOM компонента ещё не существует во время setup; дождитесь onMounted или используйте реф шаблона после монтирования",
      "setup выполняется только на сервере",
      "Рефы нельзя объявлять в setup"
    ],
    "correctIndex": 1,
    "explanation": "Setup выполняется до рендеринга, поэтому рефы элементов всё ещё null; работу, зависящую от DOM, следует помещать в onMounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ref"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Для значения по умолчанию пропса-объекта или массива какая форма избегает общего изменяемого значения по умолчанию между экземплярами?",
    "options": [
      "`default: {}`",
      "`default: []`",
      "Фабричная функция `default: () => ({})`",
      "Без значения по умолчанию; мутировать пропс"
    ],
    "correctIndex": 2,
    "explanation": "Фабрика выполняется для каждого экземпляра, поэтому каждый потомок получает свой собственный объект/массив, а не общее литеральное значение по умолчанию.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Что происходит в режиме разработки, когда валидатор пропса возвращает false?",
    "options": [
      "Vue выбрасывает исключение и размонтирует компонент",
      "Родитель автоматически перерисовывается",
      "Пропс приводится к undefined",
      "В консоль выводится предупреждение о неудачной проверке; рендеринг продолжается"
    ],
    "correctIndex": 3,
    "explanation": "Валидаторы — это средство диагностики для разработки: недопустимые значения вызывают предупреждение, но всё равно попадают в потомок, поэтому они не являются защитой во время выполнения.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Как передаётся пропс `maxCount` в camelCase из шаблона?",
    "options": [
      "`max-count` (kebab-case) в шаблонах",
      "`maxCount` обязателен в шаблонах",
      "`MAXCOUNT`",
      "Его нельзя передать, только через объект v-bind"
    ],
    "correctIndex": 0,
    "explanation": "Имена HTML-атрибутов нечувствительны к регистру, поэтому в шаблонах используется kebab-case, а Vue сопоставляет его с объявлением в camelCase.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Что особенного в пропсе, объявленном как `required: true`, у которого есть `default`?",
    "options": [
      "Значение по умолчанию побеждает, а required игнорируется во всех сборках",
      "required без переданного значения предупреждает в режиме разработки; не рассчитывайте, что значение по умолчанию заглушит это",
      "Он становится необязательным",
      "Он должен быть фабрикой"
    ],
    "correctIndex": 1,
    "explanation": "required означает, что родитель обязан его передать; значение по умолчанию в основном важно для необязательных пропсов, а отсутствие обязательного пропса вызывает предупреждение в режиме разработки.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Что меняет `inheritAttrs: false` у компонента?",
    "options": [
      "Пропсы перестают передаваться",
      "Слоты отключаются",
      "Атрибуты, проходящие насквозь, не применяются к корню и доступны через $attrs",
      "События перестают всплывать в шаблонах"
    ],
    "correctIndex": 2,
    "explanation": "Отключение наследования позволяет компоненту вручную разместить $attrs (и слушатели) на внутреннем элементе вместо корня.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "В Vue 3.5 для деструктурированных пропсов (`const { count = 0 } = defineProps(...)`), что верно насчёт обновлений?",
    "options": [
      "Деструктурированные значения фиксируются при setup",
      "Значения по умолчанию применяются только на сервере",
      "Они становятся рефами, требующими .value",
      "Они остаются реактивными к обновлениям родителя; локальное переприсваивание не является путём обновления пропса"
    ],
    "correctIndex": 3,
    "explanation": "Деструктуризация в 3.5 сохраняет реактивность благодаря преобразованиям компилятора; чтобы изменить пропс, родитель всё равно должен передать новое значение (или потомок должен испустить событие).",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "composition-api"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Каков рекомендуемый способ для потомка запросить изменение пропса?",
    "options": [
      "Испустить событие обновления и позволить родителю владеть новым значением",
      "Глубоко мутировать объект пропса",
      "Присвоить пропсу напрямую",
      "Вызвать метод родителя, найденный через запросы к DOM"
    ],
    "correctIndex": 0,
    "explanation": "Пропсы подчиняются однонаправленному потоку данных; родитель обновляет своё состояние в ответ на событие, поэтому источник истины остаётся у родителя.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "emits"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Как родитель может передать много пропсов сразу в шаблоне?",
    "options": [
      "Только `v-bind:props=\"obj\"`",
      "`v-bind=\"propsObject\"` раскладывает атрибуты на компонент",
      "Только через именованный слот",
      "Перечислив их в class"
    ],
    "correctIndex": 1,
    "explanation": "v-bind с объектом раскладывает каждый ключ как атрибут/пропс, сопоставляя его с объявленными именами пропсов после нормализации регистра.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "directives"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Какую проверку типа выполняет `type: Number` для статически переданного `count=\"5\"`?",
    "options": [
      "Преобразует его в число",
      "Отклоняет рендеринг",
      "Статические атрибуты являются строками; числовым пропсам нужно привязанное значение, например `:count=\"5\"`",
      "Приводит тип только в продакшене"
    ],
    "correctIndex": 2,
    "explanation": "Обычные атрибуты приходят строками; числовые пропсы требуют привязки, чтобы значение выражения сохраняло числовой тип.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Выполняется ли валидатор пропса в продакшен-сборках?",
    "options": [
      "Да, всегда выбрасывает исключение при неудаче",
      "Только на сервере",
      "Только для обязательных пропсов",
      "Нет, предупреждения валидации и проверки типов — это диагностика только для разработки"
    ],
    "correctIndex": 3,
    "explanation": "Валидация пропсов — вспомогательное средство для разработки, и в продакшене она вырезается, поэтому код времени выполнения не должен полагаться на неё для корректности.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "performance"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Что дополнительно даёт объявление событий в `defineEmits([...])` для слушателей?",
    "options": [
      "Объявленные события удаляются из сквозных атрибутов и становятся типизированными событиями/вызываемой сигнатурой в TS",
      "Они проходят насквозь к корневому элементу",
      "Они становятся пропсами",
      "Они автоматически дебаунсятся"
    ],
    "correctIndex": 0,
    "explanation": "Объявление резервирует имена событий: слушатели родителя привязываются к событию, а не проходят насквозь, и TypeScript может типизировать полезные нагрузки.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Как родитель получает пользовательские события компонента по сравнению с нативными событиями DOM?",
    "options": [
      "Одинаковое всплытие через DOM",
      "Пользовательские события не всплывают; родитель слушает их напрямую на теге компонента",
      "Они сначала всплывают к window",
      "Их нужно объявлять через v-once"
    ],
    "correctIndex": 1,
    "explanation": "События компонента — это прямая связь от компонента к родителю, в отличие от нативных событий, которые распространяются по дереву DOM.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Какая форма проверяет полезные нагрузки событий в режиме разработки с помощью `defineEmits<{...}>()` или валидаторов в объектной форме?",
    "options": [
      "Валидатор должен вернуть полезную нагрузку",
      "Любая полезная нагрузка принимается молча",
      "Несоответствие типа полезной нагрузки вызывает предупреждение в режиме разработки; объектная форма возвращает из валидатора логическое значение",
      "Полезные нагрузки клонируются, чтобы соответствовать типам"
    ],
    "correctIndex": 2,
    "explanation": "Валидаторы событий повторяют валидаторы пропсов: предупреждения в режиме разработки при недопустимых полезных нагрузках, без проверок или приведения типов в продакшене.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "С чем по соглашению сочетается `emit(\"update:modelValue\", v)`?",
    "options": [
      "С булевым пропсом с именем update",
      "Со слотом с именем update",
      "Только со слушателем нативного события input",
      "С пропсом `modelValue`, привязанным через v-model на компоненте"
    ],
    "correctIndex": 3,
    "explanation": "Соглашение update:<prop> — это вторая половина v-model: потомок запрашивает новое значение, а родитель его присваивает.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Может ли компонент испустить событие, не объявленное в emits?",
    "options": [
      "Да, во время выполнения; в режиме разработки будет предупреждение, что событие не объявлено",
      "Нет, emit выбрасывает исключение",
      "Только на сервере",
      "Только если родитель использует v-model"
    ],
    "correctIndex": 0,
    "explanation": "Необъявленные события всё равно испускаются, но вызывают предупреждение в режиме разработки, потому что именно объявление убирает сквозную передачу и документирует контракт.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Как родитель слушает событие компонента с модификаторами, например `@save.once`?",
    "options": [
      "Модификаторов на слушателях компонента не существует",
      "Семантика модификаторов событий, таких как .once/.prevent, применима и к слушателям компонента (там, где это имеет смысл)",
      "Нужен нативный элемент-обёртка",
      "Это недопустимый синтаксис"
    ],
    "correctIndex": 1,
    "explanation": "Модификаторы v-on работают и на слушателях компонента, поэтому .once позволяет создать одноразовую подписку на пользовательское событие.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Что возвращает `defineEmits` в `<script setup>`, если вызвать его без аргументов?",
    "options": [
      "Объект пропсов",
      "undefined",
      "Прокси-функцию emit, принимающую любое событие",
      "Экземпляр компонента"
    ],
    "correctIndex": 2,
    "explanation": "defineEmits() без аргументов возвращает функцию emit без ограничений; объявления лишь добавляют документацию, обработку сквозной передачи и типобезопасность.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "composition-api"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "В Options API где доступен `this.$emit` и что он делает?",
    "options": [
      "Только в шаблонах",
      "Он возвращает новое значение пропса",
      "Только для нативных событий DOM",
      "Внутри методов/хуков жизненного цикла компонента, испускает объявленное пользовательское событие родителю"
    ],
    "correctIndex": 3,
    "explanation": "$emit — это эмиттер Options API на экземпляре, аналог функции emit из setup.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "options-api"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Почему из потомка лучше испускать одну полезную нагрузку-объект, а не множество позиционных аргументов?",
    "options": [
      "Единая полезная нагрузка-объект документирует поля и переживает добавление новых полей",
      "События семантически поддерживают только один аргумент (лишние аргументы возможны, но неудобны)",
      "Объекты всегда реактивны",
      "Vue автоматически клонирует полезные нагрузки"
    ],
    "correctIndex": 0,
    "explanation": "Один описательный объект полезной нагрузки делает контракт события читаемым и расширяемым, не требуя позиционных изменений в местах вызова.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Что произойдёт, если родитель объявит `@save` на компоненте, а событие не объявлено в emits?",
    "options": [
      "Слушатель проходит насквозь к корню и также получает событие через DOM",
      "Он рассматривается как сквозной нативный слушатель на корневом элементе, а не как обработчик события компонента",
      "Vue регистрирует его дважды",
      "Он становится пропсом"
    ],
    "correctIndex": 1,
    "explanation": "Будучи необъявленным, слушатель не зарезервирован как событие компонента, поэтому он попадает на корневой элемент как обычный сквозной слушатель.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Шаблон дочернего компонента: <slot name=\"footer\">Футер по умолчанию</slot><slot>Резервное содержимое</slot>. Родитель передаёт только обычное содержимое \"Hello\" и никакого #footer. Что отрендерится?",
    "options": [
      "Hello плюс резервный футер",
      "Только резервный футер",
      "Hello в слоте по умолчанию плюс резервный футер в пустом именованном слоте",
      "Ошибка: именованный слот без содержимого"
    ],
    "correctIndex": 2,
    "explanation": "Обычное содержимое заполняет слот по умолчанию; именованный слот footer использует собственный резервный текст, поскольку #footer не передан.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Что рендерит `<slot name=\"footer\">Fallback</slot>`, когда родитель не передаёт footer?",
    "options": [
      "Ничего (пусто)",
      "Ошибка сборки",
      "Слот по умолчанию родителя",
      "Резервное содержимое, потому что дочерние элементы слота являются резервом"
    ],
    "correctIndex": 3,
    "explanation": "Дочерние элементы слота являются его резервным содержимым и используются только тогда, когда родитель не передаёт содержимое для этого слота.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Что передаёт слот с областью видимости из дочернего компонента в содержимое родителя?",
    "options": [
      "Пропсы слота, привязанные к элементу `<slot>`, полученные как аргумент слота по умолчанию",
      "Экземпляр дочернего компонента",
      "Только узлы DOM",
      "Пропсы родителя"
    ],
    "correctIndex": 0,
    "explanation": "Привязки на `<slot :item=\"...\">` становятся свойствами аргумента, который получает функция или содержимое слота родителя.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "В какой области видимости компилируется содержимое слота (предоставленное родителем)?",
    "options": [
      "Область дочернего компонента, с данными дочернего компонента",
      "Область родителя, с доступными данными родителя",
      "Глобальная область видимости",
      "Только область пропсов слота с областью видимости"
    ],
    "correctIndex": 1,
    "explanation": "Содержимое слота пишется и вычисляется там, где его пишет родитель, поэтому оно видит состояние родителя плюс любые пропсы слота с областью видимости.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Что делает `v-slot` на обычном элементе внутри компонента (в отличие от template)?",
    "options": [
      "Он игнорируется",
      "Он создаёт телепорт",
      "Он допустим только на `<template>` (или на компоненте для его слота по умолчанию)",
      "Он привязывает класс"
    ],
    "correctIndex": 2,
    "explanation": "Директивы слота относятся к элементам template (или напрямую к компоненту для слота по умолчанию), потому что слоты — это фрагменты содержимого, а не элементы DOM.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "directives"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Как дочерний компонент может дважды отрендерить одно и то же содержимое слота по умолчанию?",
    "options": [
      "Телепортацией слота",
      "Слоты рендерятся только один раз; дублирование через v-for на слоте невозможно",
      "Через v-html",
      "Написав два слота `<slot />`"
    ],
    "correctIndex": 3,
    "explanation": "Каждый слот независимо рендерит переданное содержимое, поэтому два слота дублируют содержимое (со своими собственными экземплярами и эффектами).",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "Чему по умолчанию равен проп `name` у `<slot>`?",
    "options": [
      "\"default\"",
      "\"content\"",
      "Имя компонента",
      "Отсутствие имени означает только резервное содержимое"
    ],
    "correctIndex": 0,
    "explanation": "Слоты без имени являются слотом по умолчанию, который заполняет обычное дочернее содержимое компонента.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Как типизированное содержимое слота с областью видимости работает с TypeScript в SFC?",
    "options": [
      "Родитель не может типизировать пропсы слота",
      "`defineSlots<{ item(props: { id: number }): any }>()` типизирует пропсы, которые получает слот",
      "Слоты игнорируют типы во время выполнения; компиляция только в режиме разработки",
      "Пропсы слота должны быть объявлены как пропсы"
    ],
    "correctIndex": 1,
    "explanation": "defineSlots объявляет сигнатуру пропсов каждого слота, поэтому содержимое слота родителя проверяется по типам относительно того, что передаёт дочерний компонент.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "sfc"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Когда резервное содержимое слота вычисляется и рендерится как DOM?",
    "options": [
      "Всегда, скрытое за переданным содержимым",
      "Только на сервере",
      "Только когда для этого слота не передано содержимое",
      "Только в devtools"
    ],
    "correctIndex": 2,
    "explanation": "Когда переданное содержимое отсутствует, рендерится резервное; если содержимое есть, поддерево резерва не используется.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Может ли содержимое слота содержать другой компонент со своими слотами?",
    "options": [
      "Нет, слоты содержат только текст",
      "Только на один уровень вложенности",
      "Только нативные элементы",
      "Да, содержимое слота — это обычное содержимое шаблона родителя, и оно может вкладывать компоненты и слоты"
    ],
    "correctIndex": 3,
    "explanation": "Поскольку содержимое слота находится в шаблоне родителя, оно может содержать произвольные компоненты, директивы и вложенные слоты.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "В чём основное назначение provide/inject по сравнению с пропсами?",
    "options": [
      "Внедрение зависимостей вниз по дереву без протаскивания пропсов через промежуточные компоненты",
      "Замена пропсов везде",
      "Стилизация потомков",
      "Состояние серверного рендеринга"
    ],
    "correctIndex": 0,
    "explanation": "Provide/inject позволяет предку напрямую предоставлять значения глубоким потомкам, избегая передачи пропсов через каждый промежуточный компонент.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Реактивны ли внедрённые данные по умолчанию?",
    "options": [
      "Всегда снимок",
      "Только если переданное значение реактивно (ref/reactive); обычные значения остаются статичными",
      "inject делает всё реактивным",
      "Реактивны только объекты"
    ],
    "correctIndex": 1,
    "explanation": "Инъекция передаёт значение как есть; реактивность возникает, если предоставить объект ref или reactive, через который читают потомки.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Что происходит, когда `inject(key)` не находит провайдера и значение по умолчанию не задано?",
    "options": [
      "Он ищет в window",
      "Он всегда выбрасывает ошибку во время выполнения",
      "Он возвращает undefined и выводит предупреждение в режиме разработки",
      "Он возвращает сам компонент"
    ],
    "correctIndex": 2,
    "explanation": "Отсутствующие инъекции разрешаются в undefined (с предупреждением в режиме разработки), поэтому безопасный подход — аргумент по умолчанию или гарантированный провайдер.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Почему провайдер может передавать через provide ref, доступный только для чтения?",
    "options": [
      "Чтобы потомки могли молча изменять общее состояние",
      "Иначе ref нельзя передать",
      "inject требует readonly",
      "Чтобы предоставить доступное для чтения общее состояние, оставив запись провайдеру"
    ],
    "correctIndex": 3,
    "explanation": "Предоставление представления только для чтения передаёт потомкам живые обновления, а единственным писателем остаётся предок-владелец.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "readonly"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Откуда начинается разрешение inject?",
    "options": [
      "Ближайший предок (включая себя? нет — предки), который предоставил этот ключ",
      "window или глобальная область видимости",
      "Только корневое приложение",
      "Пропсы родителя компонента"
    ],
    "correctIndex": 0,
    "explanation": "Поиск идёт вверх по цепочке предков и использует ближайшего провайдера, поэтому более близкий provide перекрывает более далёкий.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Может ли компонент внедрить значение, которое он сам предоставил в том же setup?",
    "options": [
      "Да, он находит сам себя",
      "Нет; inject разрешается от предков, поэтому provide и inject одного и того же ключа в одном компоненте не выполняет самовнедрения",
      "Только с ключами Symbol",
      "Только в Options API"
    ],
    "correctIndex": 1,
    "explanation": "provide регистрирует значение для потомков; собственный inject провайдера ищет вверх и не увидит его собственную регистрацию.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Какой подход безопаснее, чем изменение внедрённого обычного объекта множеством потомков?",
    "options": [
      "Использовать события DOM",
      "Внедрить один и тот же объект везде и свободно его изменять",
      "Предоставить реактивный объект вместе с явными функциями обновления",
      "Предоставлять новые объекты при каждом рендере"
    ],
    "correctIndex": 2,
    "explanation": "Предоставление состояния вместе с действиями изменения (или состояния только для чтения) оставляет изменения централизованными и отслеживаемыми.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Как называется аналог provide на уровне приложения?",
    "options": [
      "defineProvide",
      "app.inject(...)",
      "app.use(key)",
      "app.provide(key, value)"
    ],
    "correctIndex": 3,
    "explanation": "app.provide регистрирует значения, доступные каждому компоненту приложения, — тот же механизм, что и provide компонента, но на уровне приложения.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Зачем в библиотеках использовать ключи Symbol для provide/inject?",
    "options": [
      "Они избегают коллизий с пользовательскими ключами и случайно не превращаются в строки",
      "Symbol быстрее",
      "Vue требует Symbol",
      "Строки не могут быть ключами inject"
    ],
    "correctIndex": 0,
    "explanation": "Уникальные Symbol гарантируют, что ключ инъекции библиотеки не пересечётся с ключом приложения с тем же строковым именем.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "Работает ли inject в компоненте, который не является потомком провайдера (в соседнем поддереве)?",
    "options": [
      "Да, provide глобальный",
      "Нет, разрешение идёт только по предкам внедряющего компонента",
      "Только если ключ — Symbol",
      "Только после монтирования"
    ],
    "correctIndex": 1,
    "explanation": "Инъекция следует по цепочке предков компонента, поэтому соседние поддеревья не видят provide друг друга.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Какое соглашение используется для имени функции-композабла?",
    "options": [
      "Любое имя; соглашение не влияет на поведение",
      "`withX`-суффикс",
      "`useX`-префикс, например `useCounter()`",
      "только `getX`"
    ],
    "correctIndex": 2,
    "explanation": "Префикс use* сигнализирует о состоянии и области setup и является соглашением сообщества, хотя Vue не требует это имя.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Что должен возвращать композабл, чтобы предоставить своё состояние компоненту?",
    "options": [
      "Только простые скопированные значения",
      "Экземпляр компонента",
      "Отрендеренную строку",
      "Ref и реактивные объекты (а также функции), чтобы шаблон вызывающего оставался реактивным"
    ],
    "correctIndex": 3,
    "explanation": "Возврат ref сохраняет разворачивание и отслеживание у вызывающего; возврат разыменованных простых значений заморозил бы их.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Когда композабл называют «с состоянием», а когда «утилитарным»?",
    "options": [
      "Композаблы с состоянием инкапсулируют реактивное состояние на каждый вызов; утилитарные — в основном чистые функции",
      "«С состоянием» означает, что он хранит данные в localStorage",
      "Утилитарные композаблы должны быть асинхронными",
      "В Vue такого различия нет"
    ],
    "correctIndex": 0,
    "explanation": "Композабл с состоянием создаёт собственные ref при каждом вызове, а утилитарный композабл оборачивает логику, не владея состоянием, создаваемым на вызов.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Что позволяет композаблу принимать параметр `MaybeRefOrGetter`?",
    "options": [
      "Принимать только простые значения",
      "Принимать значение, ref или геттер и нормализовать его через toValue(), чтобы вызывающие оставались реактивными",
      "Обойтись без TypeScript",
      "Избегать пропсов"
    ],
    "correctIndex": 1,
    "explanation": "Входы MaybeRefOrGetter позволяют вызывающим передавать реактивные источники (геттеры, производные от пропсов), которые композабл читает реактивно через toValue.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "reactivity"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Почему асинхронная работа в композабле должна обрабатывать очистку и устаревшие ответы?",
    "options": [
      "Vue автоматически отменяет промисы",
      "Промисы нельзя использовать в setup",
      "Без очистки ответы, пришедшие не по порядку из-за частых вызовов, могут перезаписать более новое состояние",
      "Очистка нужна только для таймеров"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты композабла перезапускаются при изменении входов, поэтому отмена или игнорирование устаревших результатов запроса не даёт устаревшим данным победить.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Может ли один композабл использоваться множеством компонентов для разделения единственного экземпляра состояния?",
    "options": [
      "Только с Pinia",
      "Нет, каждый вызов всегда клонирует состояние модуля",
      "Только через provide/inject",
      "Да, если ref создаются вне функции на уровне модуля"
    ],
    "correctIndex": 3,
    "explanation": "ref на уровне модуля внутри файла композабла разделяются между вызовами, а ref, созданные в теле функции, принадлежат каждому вызывающему отдельно.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "provide-inject"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Где рекомендуется вызывать композаблы, основанные на inject?",
    "options": [
      "Во время setup компонента-потребителя",
      "Где угодно, включая таймеры",
      "Внутри выражений шаблона",
      "Только в навигационном хуке роутера"
    ],
    "correctIndex": 0,
    "explanation": "Как и другие композаблы, зависящие от жизненного цикла, inject разрешается относительно текущего экземпляра, поэтому вызовы нужны во время setup.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "provide-inject"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Как композабл с именем `useMouse` обычно предоставляет позицию множеству компонентов?",
    "options": [
      "Все вызовы автоматически разделяют один слушатель",
      "Каждый вызов отслеживает свои слушатели, если состояние не разделено на уровне модуля",
      "Он пишет в глобальные переменные window",
      "Он требует протаскивания пропсов"
    ],
    "correctIndex": 1,
    "explanation": "ref и слушатели на каждый вызов изолируют компоненты; разделение происходит только тогда, когда композабл намеренно хранит состояние вне функции.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Что должен делать композабл со слушателями событий, добавленными в onMounted?",
    "options": [
      "Оставить их навсегда",
      "Добавлять заново при каждом рендере",
      "Удалять их в onUnmounted, чтобы избежать утечек после уничтожения компонента",
      "Хранить их в document"
    ],
    "correctIndex": 2,
    "explanation": "Симметрия жизненного цикла (добавление в mounted, удаление в unmounted) предотвращает осиротевшие слушатели от мёртвых экземпляров компонента.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Какой подход делает опции композабла реактивными, а не одноразовым снимком?",
    "options": [
      "Деструктуризация реактивного объекта опций у вызывающего",
      "Передача опций через localStorage",
      "Копирование опций через spread во время вызова",
      "Приём геттера или ref для опций и чтение через toValue() внутри эффектов"
    ],
    "correctIndex": 3,
    "explanation": "Чтение опций через ref или геттер внутри watch/computed сохраняет отзывчивость композабла при изменении опций вызывающего.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Что по умолчанию возвращает `defineModel()` в `<script setup>`?",
    "options": [
      "Реактивную ссылку (ref), синхронизированную со значением v-model родителя",
      "Объект пропсов",
      "Функцию emit",
      "Слот-аутлет"
    ],
    "correctIndex": 0,
    "explanation": "defineModel создаёт локальный ref, значение которого равно значению модели родителя, а записи в него испускают update:modelValue.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "При нескольких моделях через `v-model:first` и `v-model:second` как defineModel их именует?",
    "options": [
      "Обе используют общий modelValue",
      "`defineModel(\"first\")` и `defineModel(\"second\")`",
      "На компонент разрешена только одна модель",
      "Это пропсы, а не модели"
    ],
    "correctIndex": 1,
    "explanation": "Именованные модели соответствуют вызовам defineModel(name), у каждой своё событие update:<name>.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Что делает модификатор `.trim` при использовании на v-model компонента?",
    "options": [
      "Ничего; trim предназначен только для input",
      "Он обрезает имена пропсов",
      "Он передаётся дочернему компоненту через modelModifiers, чтобы тот применил его сам",
      "Он устраивает антидребезг испусканий, обрезая события"
    ],
    "correctIndex": 2,
    "explanation": "На компонентах модификаторы приходят в пропсе `modelModifiers`, поэтому обрезку и разбор реализует сам дочерний компонент.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Как дочерний пользовательский input реализует v-model без defineModel?",
    "options": [
      "Слоты передают значение",
      "Читать значение DOM напрямую в родителе",
      "Использовать только v-bind:value",
      "Объявить пропс modelValue и испускать update:modelValue при input"
    ],
    "correctIndex": 3,
    "explanation": "Ручной шаблон повторяет документированный контракт: значение приходит через пропс, типизированные изменения уходят через update:modelValue.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Какое значение по умолчанию задаёт `defineModel({ default: 0 })`?",
    "options": [
      "Если родитель не передаёт модель, локальная модель начинается с 0",
      "Родитель обязан всегда передавать значение",
      "Оно делает модель доступной только для чтения",
      "Оно отключает обновления"
    ],
    "correctIndex": 0,
    "explanation": "Параметры модели принимают значение по умолчанию, которое используется, когда родитель не привязывает этот v-model, по аналогии со значениями по умолчанию пропсов.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "На нативных input к какому событию v-model прислушивается по умолчанию (текстовые поля)?",
    "options": [
      "click",
      "input",
      "только change (это .lazy)",
      "submit"
    ],
    "correctIndex": 1,
    "explanation": "Текстовые поля синхронизируются на каждом событии input; .lazy переключает синхронизацию на событие change.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Что привязывает `v-model` на `<select multiple>`?",
    "options": [
      "Одну строку",
      "Объект вариантов",
      "Массив значений выбранных вариантов",
      "Ничего без формы"
    ],
    "correctIndex": 2,
    "explanation": "Множественный select собирает значения всех выбранных вариантов в массив, привязанный к модели.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Как `true-value`/`false-value` влияют на v-model чекбокса?",
    "options": [
      "Они задают атрибуты value, которые модель игнорирует",
      "Они требуют .number",
      "Они влияют только на оформление",
      "Отмеченный чекбокс сохраняет в модели true-value, а снятый — false-value"
    ],
    "correctIndex": 3,
    "explanation": "Свои значения true/false заменяют стандартное хранение булевого значения, например строки yes/no в привязанной переменной.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Что `defineModel` может принимать в качестве параметров (Vue 3.4+), кроме default?",
    "options": [
      "`required`, `default` и объявления типов для проверки в режиме разработки",
      "Только DOM id",
      "Имя слота",
      "CSS-класс"
    ],
    "correctIndex": 0,
    "explanation": "Параметры модели повторяют пропсы (required/default): отсутствующие привязки дают предупреждение в режиме разработки, а значения по умолчанию подставляются, когда ничего не передано.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Почему запись `model.value = x` в дочернем компоненте не меняет родителя напрямую без обратного вызова emit?",
    "options": [
      "Она всегда меняет объект родителя напрямую",
      "defineModel испускает update:modelValue; родитель должен присвоить значение своей привязанной переменной",
      "defineModel односторонний",
      "Дочерние компоненты не могут записывать в модели"
    ],
    "correctIndex": 1,
    "explanation": "Запись в локальный ref вызывает событие обновления; владельцем привязанного состояния остаётся родитель, он и применяет новое значение.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Что происходит с локальным состоянием дочернего компонента, когда его ветка v-if переключается в false, а затем в true?",
    "options": [
      "Состояние сохраняется, как при v-show",
      "Состояние переходит к родителю",
      "Поддерево удаляется и создаётся заново, поэтому локальное состояние сбрасывается",
      "v-if выдаёт ошибку для компонентов"
    ],
    "correctIndex": 2,
    "explanation": "v-if уничтожает DOM и экземпляр при false и создаёт новый при true, в отличие от v-show, который лишь скрывает элемент.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Как нужно располагать `v-else` относительно его `v-if`?",
    "options": [
      "Где угодно ниже в том же родителе",
      "На другом компоненте",
      "Внутри элемента v-if",
      "Сразу после элемента v-if/v-else-if (пробелы и комментарии игнорируются)"
    ],
    "correctIndex": 3,
    "explanation": "Цепочка строится на синтаксических соседях: v-else должен идти непосредственно за условным элементом, который он дополняет.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Когда для переключения `v-show` предпочтительнее `v-if`?",
    "options": [
      "Для часто переключаемых небольших элементов, где затраты на создание и уничтожение преобладают",
      "Для тяжёлых и больших поддеревьев, которые переключаются редко",
      "Никогда; v-show всегда лучше",
      "Только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "v-show держит элемент смонтированным и переключает стиль, что дёшево при частых переключениях; v-if подходит для редкого и тяжёлого содержимого.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "performance"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Что позволяет `<template v-if=\"ok\">`, чего не может v-if на одном элементе?",
    "options": [
      "Вывод только текста",
      "Условный вывод нескольких корневых элементов как одной ветки",
      "Ветки только для сервера",
      "Автоматические ключи"
    ],
    "correctIndex": 1,
    "explanation": "Обёртка template объединяет несколько элементов под одним условием, не добавляя реальный элемент DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Как компилятор Vue обрабатывает цепочку v-if из трёх веток?",
    "options": [
      "Компилируется только первая ветка",
      "Ветки выводятся одновременно",
      "Каждая ветка становится условным блоком, выбираемым по порядку вычисления условий",
      "v-else-if это сокращение для v-show"
    ],
    "correctIndex": 2,
    "explanation": "Цепочка компилируется в упорядоченные условные ветки: побеждает первое истинное условие, остальные не выводятся.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "Может ли `v-else-if` существовать без предшествующего `v-if`?",
    "options": [
      "Да, он ведёт себя как v-if",
      "Только вместе с v-show",
      "Только внутри <template>",
      "Нет, цепочка должна начинаться с v-if"
    ],
    "correctIndex": 3,
    "explanation": "else-if продолжает цепочку, поэтому без ведущего v-if ему нечего продолжать, и это недопустимо.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Что стоит использовать для выбора между совершенно разными типами компонентов в одном месте?",
    "options": [
      "v-if/v-else с разными компонентами (плюс key, если состояние не должно переиспользоваться)",
      "v-show на обоих с конфликтом display",
      "Только CSS",
      "v-for с одним элементом на каждый тип"
    ],
    "correctIndex": 0,
    "explanation": "Для подмены определений компонентов используют v-if/v-else (или динамический :is); отдельный key предотвращает нежелательное переиспользование экземпляра.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "components"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "На что изначально влияет переключение ref, связанного с v-if, во время setup (до монтирования)?",
    "options": [
      "Ни на что до монтирования",
      "Первый рендер просто использует текущее значение ветки",
      "Оно ставит в очередь ошибку",
      "Mounted становится условным"
    ],
    "correctIndex": 1,
    "explanation": "v-if вычисляется во время рендера, поэтому состояние до монтирования лишь определяет, какую ветку создаст первый рендер.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "lifecycle"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Зачем ставить `key` на два элемента с одинаковым тегом в ветках if/else, когда состояние DOM должно сбрасываться?",
    "options": [
      "Для v-if ключи игнорируются",
      "Ключи заставляют v-if вычисляться заранее",
      "Без ключа Vue может переиспользовать элемент вместе с его состоянием DOM (например, введённый текст); изменённый ключ заставляет создать элемент заново",
      "Ключ важен только в v-for"
    ],
    "correctIndex": 2,
    "explanation": "Элементы на одной позиции по умолчанию обновляются и переиспользуются; разные ключи заставляют создать новый элемент при смене ветки.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Как вычисляется `v-if=\"count\"`, когда count равно 0?",
    "options": [
      "Истинно (непустая ветка выводится)",
      "count преобразуется в строку \"0\", которая истинна",
      "Ошибка для чисел",
      "Ложно, ветка не создаётся"
    ],
    "correctIndex": 3,
    "explanation": "Действует обычная истинность JavaScript: 0 ложно, поэтому элемент v-if не выводится.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "По каким источникам может перебирать `v-for`?",
    "options": [
      "Массивы, объекты, числа (1..n) и строки (посимвольно во встроенной обработке)",
      "Только массивы",
      "Только ref",
      "Только DOM NodeList"
    ],
    "correctIndex": 0,
    "explanation": "v-for принимает источники, подобные массивам: объекты (значение/ключ/индекс), диапазоны из числа и строки, каждый со своими позиционными псевдонимами.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Почему Vue предупреждает, когда у элементов v-for нет ключей (или они дублируются) в списке, который можно переупорядочивать?",
    "options": [
      "Ключи нужны только для вида",
      "Сравнение без стабильной идентичности может переиспользовать чужое состояние DOM или компонента для перемещённых элементов",
      "Ключи нужны только для CSS-переходов",
      "С дублирующимися ключами сортировка быстрее"
    ],
    "correctIndex": 1,
    "explanation": "Ключи дают каждому элементу стабильную идентичность при сравнении; отсутствующие или повторяющиеся ключи ломают это соответствие, и состояние может оказаться не в той строке.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Каков второй псевдоним в `v-for=\"item in list\"`, когда нужен индекс?",
    "options": [
      "Псевдонима для индекса нет",
      "Ключом автоматически становится индекс",
      "`v-for=\"(item, index) in list\"`",
      "Использовать item.$index"
    ],
    "correctIndex": 2,
    "explanation": "Необязательный второй псевдоним — это индекс для массивов (ключ, затем индекс для объектов); его используют для вывода или как ключ в крайнем случае.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Почему индекс массива в качестве ключа рискован для списка с локальным состоянием полей ввода?",
    "options": [
      "Индексные ключи всегда недопустимы",
      "Это ломает только SSR",
      "Индексы не могут быть числами",
      "После вставки, удаления или сортировки Vue переиспользует DOM по позиции, поэтому введённое состояние прилипает к позиции, а не к элементу"
    ],
    "correctIndex": 3,
    "explanation": "Позиционные ключи привязывают идентичность к месту в списке, поэтому при переупорядочивании состояние компонента и DOM остаётся у места, а не у элемента данных.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Что делает `v-for` на `<template>`?",
    "options": [
      "Повторяет дочерние элементы template для каждого элемента без обёртки",
      "Ничего не выводит",
      "Сортирует дочерние элементы",
      "Работает только с v-if"
    ],
    "correctIndex": 0,
    "explanation": "v-for на template повторяет фрагмент дочерних элементов для каждого элемента, избегая лишнего узла DOM-обёртки.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Какая мутация массива НЕ является реактивной при прямом вызове на копии реактивного массива?",
    "options": [
      "push на реактивном массиве",
      "Изменение обычной копии `[...arr]` и её отбрасывание",
      "splice на реактивном массиве",
      "Присваивание нового массива в ref"
    ],
    "correctIndex": 1,
    "explanation": "Реактивность идёт через реактивный прокси или значение ref; изменение отдельной обычной копии не может уведомить эффекты.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactivity"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Что означает третий псевдоним при переборе объекта `v-for=\"(v, k, i) in obj\"`?",
    "options": [
      "Родитель",
      "Тип ключа",
      "Индекс перебора (с нуля)",
      "ref на элемент"
    ],
    "correctIndex": 2,
    "explanation": "При переборе объекта по порядку доступны значение, ключ и индекс, повторяя порядок перечисления записей.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Когда нужно показать отсортированный список, где следует сортировать вместо изменения источника прямо в v-for?",
    "options": [
      "В шаблоне через .sort(), изменяющий источник",
      "Только через CSS order для скринридеров",
      "Ручным переворачиванием DOM",
      "В вычисляемом свойстве, возвращающем новый отсортированный массив, сохраняя порядок источника"
    ],
    "correctIndex": 3,
    "explanation": "Вычисляемая отсортированная копия сохраняет исходный список и пересчитывается при его изменении, избегая неожиданного переупорядочивания на месте.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "computed"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Что происходит со строками v-for, когда источник становится пустым?",
    "options": [
      "Строки не выводятся; контейнер остаётся пустым",
      "Строки остаются с предупреждением",
      "Vue показывает первую строку",
      "Возникает ошибка рендера"
    ],
    "correctIndex": 0,
    "explanation": "Перебор пустого источника даёт ноль копий, и остаётся только окружающее статическое содержимое.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Почему сочетание v-for и v-if на одном элементе удивляет разработчиков в Vue 3?",
    "options": [
      "v-for игнорируется при наличии v-if",
      "v-if имеет более высокий приоритет, поэтому фильтрация по item для каждого элемента работает не так, как ожидается (используйте родительский template или вычисляемый фильтр)",
      "Оба запрещены",
      "v-if всегда побеждает и скрывает все строки"
    ],
    "correctIndex": 1,
    "explanation": "В Vue 3 v-if вычисляется раньше v-for, поэтому условия, ссылающиеся на псевдоним элемента, не работают или работают неправильно; оберните в template или отфильтруйте заранее.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Какой аргумент обработчик-метод получает по умолчанию, когда на него ссылаются как `@click=\"save\"`?",
    "options": [
      "Никаких аргументов никогда",
      "Экземпляр компонента",
      "Нативный объект Event",
      "Текущий элемент v-for"
    ],
    "correctIndex": 2,
    "explanation": "Ссылки на методы получают событие первым аргументом; встроенные выражения могут обратиться к нему как к $event.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Что передаёт в save выражение `@click=\"save(item.id)\"`?",
    "options": [
      "Только событие",
      "Ничего",
      "Сам save",
      "Результат вычисленного выражения item.id (вызовите его с $event явно, чтобы получить и событие)"
    ],
    "correctIndex": 3,
    "explanation": "Встроенный вызов вычисляет свои аргументы в текущей области видимости; событие доступно как `$event`, только если передать его явно.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Что делает модификатор события `.passive`?",
    "options": [
      "Помечает обработчик как пассивный, чтобы браузеру не нужно было блокировать прокрутку для вызова preventDefault",
      "Останавливает распространение",
      "Делает его одноразовым",
      "Задерживает на один тик"
    ],
    "correctIndex": 0,
    "explanation": "Пассивные обработчики обещают не отменять событие, что улучшает производительность прокрутки для обработчиков сенсорного ввода и колеса мыши.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "performance"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Чему соответствует `@keydown.enter`?",
    "options": [
      "Любому событию keyup",
      "Событию keydown, где клавиша — Enter",
      "Только кликам по тексту Enter",
      "Отправке формы"
    ],
    "correctIndex": 1,
    "explanation": "Модификаторы клавиш фильтруют событие по псевдонимам e.key, таким как enter, esc, space и стрелки.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Что добавляет `.exact` к модификаторам клавиш и системных клавиш?",
    "options": [
      "Точное сравнение строк клавиш",
      "Точные координаты в пикселях",
      "Обработчик срабатывает, только когда нажата именно эта комбинация модификаторов (без лишних системных клавиш)",
      "Он отключает все остальные обработчики"
    ],
    "correctIndex": 2,
    "explanation": ".exact требует, чтобы набор нажатых системных клавиш совпадал с указанным, не давая, например, Ctrl+Enter сработать в обычном обработчике Enter.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Что делают системные модификаторы `.ctrl`, `.alt`, `.shift`, `.meta`?",
    "options": [
      "Работают только с событиями мыши",
      "Открывают меню ОС",
      "Меняют `this` обработчика",
      "Требуют удержания соответствующей системной клавиши (в сочетании с .exact для исключительности)"
    ],
    "correctIndex": 3,
    "explanation": "Системные модификаторы допускают обработчик в зависимости от состояния клавиатуры в момент события; .exact дополнительно запрещает другие системные клавиши.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Что гарантирует `@submit.prevent` на форме?",
    "options": [
      "Вызывается preventDefault(), поэтому браузер не перезагружает страницу и не переходит при отправке",
      "Запускается валидация",
      "Данные формы сериализуются",
      "Все поля ввода становятся обязательными"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор prevent убирает поведение отправки по умолчанию, полностью оставляя обработку JavaScript.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Можно ли слушать произвольные имена событий с помощью динамических аргументов v-on, например `@[eventName]`?",
    "options": [
      "Нет, имена событий статичны",
      "Да, аргумент вычисляется",
      "Только нативные события",
      "Только в Options API"
    ],
    "correctIndex": 1,
    "explanation": "Как и v-bind, аргументы v-on могут быть динамическими выражениями, что позволяет прикреплять обработчики обобщённо в шаблонах в стиле render-функций.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Что `.capture` меняет в порядке событий?",
    "options": [
      "Останавливает событие",
      "Делает обработчик пассивным",
      "Обработчик срабатывает на фазе перехвата, раньше обработчиков фазы всплытия на предках",
      "Устраняет дребезг кликов"
    ],
    "correctIndex": 2,
    "explanation": "Обработчики фазы перехвата перехватывают события на пути вниз, прежде чем они достигнут цели и всплывут обратно.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Что такое `$event` во встроенном выражении обработчика?",
    "options": [
      "Экземпляр компонента",
      "Пропс слота",
      "Значение v-model",
      "Объект нативного (или испущенного компонентом) события"
    ],
    "correctIndex": 3,
    "explanation": "Область видимости встроенного обработчика предоставляет отправленное событие как $event для явной передачи в функции.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "templates"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Как Vue объединяет `:class=\"{ active: isActive, big: isBig }\"` со статическим классом?",
    "options": [
      "Они объединяются: статический класс плюс динамические классы с истинными ключами",
      "Статический класс перезаписывается",
      "Динамический объект заменяет статический",
      "Применяются только динамические ключи"
    ],
    "correctIndex": 0,
    "explanation": "Статические и динамические классы складываются, поэтому `class=\"btn\"` вместе с привязкой-объектом сохраняет btn и добавляет ключи с истинными значениями.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Как записываются ключи `:style` для CSS-свойств в объектах JS?",
    "options": [
      "Только в kebab-case",
      "Работают и строки в CamelCase, и в kebab-case; Vue нормализует их",
      "Только числа",
      "Только CSS-переменные"
    ],
    "correctIndex": 1,
    "explanation": "Vue принимает ключи стилей в camelCase и строки в kebab-case, преобразуя их в правильные имена CSS-свойств (с учётом вендорных префиксов).",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Что делает массив `:style=\"[base, override]\"` при конфликтующих свойствах?",
    "options": [
      "Побеждает первый",
      "Оба недействительны",
      "Более поздние объекты переопределяют более ранние для одного и того же свойства",
      "Он объединяет значения через запятую"
    ],
    "correctIndex": 2,
    "explanation": "Объекты стилей из массива объединяются слева направо, поэтому более поздние записи переопределяют ранние значения для повторяющихся свойств.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "Может ли `:class` принимать вложенный массив, смешивающий строки, объекты и условия?",
    "options": [
      "Нет, только плоские строки",
      "Только вычисляемые значения",
      "Допускается только один объект",
      "Да; массивы могут быть вложенными, а элементы — строками или объектами с истинными ключами"
    ],
    "correctIndex": 3,
    "explanation": "Синтаксис массива классов рекурсивно нормализует строки, объекты и вложенные массивы в итоговый список классов.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Что применяет `:style=\"{ color: isWarn ? 'red' : 'black' }\"`?",
    "options": [
      "Один из цветов в зависимости от isWarn при рендеринге",
      "Всегда статический красный",
      "Оба цвета",
      "Вместо этого привязывает класс"
    ],
    "correctIndex": 0,
    "explanation": "Значения стилей — обычные реактивные выражения; тернарный оператор выбирает значение, привязываемое при каждом рендеринге.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Как привязываются пользовательские свойства CSS через :style?",
    "options": [
      "Ключи в kebab-case невозможны",
      "Ключи вроде `\"--theme-color\"` (или через объект) задаются как пользовательские свойства",
      "Только привязка классов поддерживает переменные",
      "Vue переименовывает их в классы"
    ],
    "correctIndex": 1,
    "explanation": "Строковые ключи, начинающиеся с --, передаются как переменные CSS, что позволяет задавать тематические значения из реактивного состояния.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Что происходит с динамическим ключом класса, значение которого позже становится ложным?",
    "options": [
      "Он остаётся, потому что классы «липкие»",
      "Он превращается в class=\"false\"",
      "Vue удаляет этот класс при следующем патче",
      "Удаляется только последний ключ"
    ],
    "correctIndex": 2,
    "explanation": "Привязки классов сравниваются при каждом рендеринге, поэтому ключи, ставшие ложными, удаляются из элемента.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Добавляет ли Vue автоматически `px` к числовым значениям стилей?",
    "options": [
      "Да, для всех свойств",
      "Только в scoped-стилях",
      "Никогда",
      "Для некоторых свойств с единицами измерения он добавляет px; другие (например, font-weight/z-index) остаются без единиц"
    ],
    "correctIndex": 3,
    "explanation": "Числовые значения для размерных свойств по умолчанию получают px, а свойства без единиц сохраняют чистое число.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Как взаимодействуют статический `style=\"...\"` и `:style`?",
    "options": [
      "Они объединяются; динамические привязки обновляют или переопределяют совпадающие свойства",
      "Динамический полностью заменяет статический",
      "Статический считается запасным, только когда динамический пуст",
      "Статический нужно удалить, чтобы динамический работал"
    ],
    "correctIndex": 0,
    "explanation": "Vue объединяет статический встроенный стиль с динамической привязкой, позволяя реактивным значениям переопределять отдельные свойства.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "В чём преимущество привязки классов из данных вместо ручного переключения classList?",
    "options": [
      "Привязки обходят CSS",
      "Ручные изменения DOM перезаписываются при повторном рендеринге; привязки декларативно применяются заново из состояния",
      "classList запрещён в Vue",
      "Привязки всегда быстрее"
    ],
    "correctIndex": 1,
    "explanation": "Декларативные привязки выводят классы из состояния при каждом патче, поэтому повторный рендеринг не может рассинхронизировать DOM и модель.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "reactivity"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Как `v-model` на текстовом поле ввода по умолчанию синхронизируется при вводе через IME?",
    "options": [
      "Каждое нажатие клавиши, включая частичные фиксации композиции IME",
      "Ввод через IME не поддерживается",
      "Vue обрабатывает события композиции, чтобы китайский/японский ввод не фиксировался преждевременно",
      "С IME работает только .lazy"
    ],
    "correctIndex": 2,
    "explanation": "v-model слушает compositionend на полях ввода с поддержкой IME, не давая частичным значениям пиньиня/каны считаться окончательным текстом.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Когда флажки привязаны к одной модели-массиву, что делает снятие флажка?",
    "options": [
      "Устанавливает всю модель в false",
      "Вместо этого переключает логическое значение",
      "Очищает массив",
      "Удаляет значение этого флажка из массива"
    ],
    "correctIndex": 3,
    "explanation": "Модели-массивы флажков отражают набор отмеченных: установка флажка добавляет значение, снятие удаляет его.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Что хранит v-model группы переключателей, когда изначально ничего не выбрано?",
    "options": [
      "То, что изначально хранит привязанный ref (часто null/undefined, пока пользователь не выберет)",
      "Автоматически значение первого переключателя",
      "Строку \"none\"",
      "false"
    ],
    "correctIndex": 0,
    "explanation": "Модели переключателей просто отражают привязанную переменную; ничего не выбирается автоматически, если только начальное значение модели не совпадает с одним из переключателей.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Что делает `.number` с нечисловым суффиксом вроде \"12px\" (по поведению parseFloat)?",
    "options": [
      "Сохраняет исходную строку",
      "Сохраняет 12 (parseFloat останавливается на суффиксе)",
      "Всегда сохраняет NaN",
      "Отклоняет ввод"
    ],
    "correctIndex": 1,
    "explanation": ".number применяет parseFloat, когда это возможно: \"12px\" превращается в 12, а полностью нечисловой ввод остаётся исходной строкой.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Для `<select v-model=\"picked\">` с объектами в `:value` как сопоставляется выбор?",
    "options": [
      "По тексту метки опции",
      "По индексу",
      "По строгому равенству значения модели и привязанного значения каждой опции",
      "По атрибуту value, приведённому к строке"
    ],
    "correctIndex": 2,
    "explanation": "Привязанный :value сохраняет идентичность и тип объекта, и Vue выбирает опцию, значение которой строго равно модели.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Что должна использовать textarea для начального содержимого, если также используется v-model?",
    "options": [
      "Внутренний текст переопределяет модель",
      "Внутренний текст становится второй моделью",
      "Оба объединяются",
      "Значение модели; внутренний текст игнорируется (для подсказок используйте placeholder)"
    ],
    "correctIndex": 3,
    "explanation": "v-model владеет значением textarea, поэтому статический внутренний текст игнорируется в пользу привязанной переменной.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Что меняет `.lazy` для v-model на select или флажке?",
    "options": [
      "Синхронизация ждёт события change вместо input (актуально в основном для текста)",
      "Отключает элемент управления",
      "Обрезает пробелы в значениях",
      "Добавляет приведение к числу"
    ],
    "correctIndex": 0,
    "explanation": ".lazy переключает синхронизацию текстового поля с input на change; у остальных элементов управления нативное событие и так подобно change.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Как `v-model` обрабатывает поле выбора файла?",
    "options": [
      "Автоматически читает файлы в модель",
      "Он не поддерживает поля файлов для привязки значения; используйте обработчики change и form-data",
      "Модель реактивно хранит FileList",
      "Он загружает файл автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Правила безопасности запрещают устанавливать значения поля файлов из скрипта, поэтому Vue описывает работу с файлами через события change и FormData.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Что делает `.trim` с моделью текстового поля при синхронизации?",
    "options": [
      "Обрезает при каждом рендеринге",
      "Влияет только на стиль валидации",
      "Удаляет пробелы в начале и конце сохраняемого значения модели при вводе",
      "Работает только с .number"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор trim очищает синхронизируемую строку, чтобы окружающие пробелы не попадали в привязанное состояние.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Почему для нестроковых данных опции select привязывают через :value, а не через статический value?",
    "options": [
      "Статических значений не бывает",
      "v-model требует объектов",
      "Select поддерживает только строки",
      "Статические атрибуты всегда строки и теряют идентичность объекта/числа, которую сохраняет :value"
    ],
    "correctIndex": 3,
    "explanation": "Обычные атрибуты value приходят как строки; привязанный :value сохраняет исходный объект/число для точного сопоставления с моделью.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "Какую логическую иерархию сохраняет телепортированное содержимое?",
    "options": [
      "Оно остаётся логическим дочерним элементом своего родителя Teleport для inject/событий/состояния, физически перемещаясь только в DOM",
      "Оно становится дочерним элементом цели в дереве Vue",
      "Его нужно заново смонтировать в цели",
      "Оно теряет контекст родителя"
    ],
    "correctIndex": 0,
    "explanation": "Teleport меняет только размещение в DOM; иерархия компонентов для provide/inject, событий и жизненного цикла остаётся там, где был написан Teleport.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Как нативные события из телепортированного содержимого доходят до обработчиков логических предков?",
    "options": [
      "Они всплывают через физических предков цели в DOM",
      "Они следуют логическому дереву (Vue корректирует распространение для телепортированного содержимого)",
      "События отбрасываются",
      "Они доходят только до document"
    ],
    "correctIndex": 1,
    "explanation": "Vue сохраняет логическое всплытие для телепортированных узлов, поэтому обработчик клика на логическом родителе всё равно получает событие.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "event-handling"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Что происходит с дочерними компонентами, когда у Teleport переключают `disabled` с true на false?",
    "options": [
      "Они монтируются заново с нуля",
      "Они скрываются навсегда",
      "Тот же DOM и те же экземпляры перемещаются в цель с сохранением состояния",
      "Содержимое копируется в оба места"
    ],
    "correctIndex": 2,
    "explanation": "Атрибут disabled переключает физическое размещение между исходным местом и целью, не пересоздавая компоненты поддерева.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Что происходит с реактивными обновлениями внутри содержимого Teleport?",
    "options": [
      "Они замораживаются в момент телепортации",
      "Для обновлений требуется повторное монтирование",
      "Обновляется только контейнер-цель",
      "Они обновляются как обычно, потому что поддерево принадлежит тому же реактивному дереву"
    ],
    "correctIndex": 3,
    "explanation": "Teleport — это директива размещения, а не снимок: содержимое остаётся частью обычного реактивного дерева рендера.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "reactivity"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Что происходит, когда `to` у Teleport не совпадает ни с одним элементом?",
    "options": [
      "Vue предупреждает, что цель не найдена и содержимое может отображаться неправильно",
      "Содержимое всегда молча рендерится на месте",
      "Автоматически создаётся новый div",
      "Во время setup всегда выбрасывается исключение"
    ],
    "correctIndex": 0,
    "explanation": "Селектор цели должен указывать на существующий элемент (или использовать defer); промах даёт предупреждение в режиме разработки, потому что размещение невозможно.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Могут ли разные Teleport целиться в один и тот же контейнер?",
    "options": [
      "Нет, один на контейнер",
      "Да, несколько телепортированных фрагментов могут по порядку добавляться в одну цель",
      "Только из одного и того же компонента",
      "Только в body"
    ],
    "correctIndex": 1,
    "explanation": "Цели — это обычные контейнеры; несколько компонентов Teleport могут добавлять фрагменты в один и тот же элемент назначения.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "Почему для модального окна используют Teleport вместо рендера в корне с пробросом пропсов?",
    "options": [
      "Teleport позволяет обойтись без v-if",
      "Модальные окна не могут быть компонентами",
      "Teleport сохраняет контекст логического родителя, выходя за пределы контекстов переполнения и наложения предков",
      "Он рендерится только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Модальное окно, отрендеренное глубоко в поддереве, может обрезаться предками с overflow/transform; Teleport размещает его в body, сохраняя логический доступ к состоянию родителя и inject.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Какую проблему SSR решает `defer` у Teleport?",
    "options": [
      "Навигационные хуки маршрутов",
      "Загрузку CSS",
      "Разрешение промисов",
      "Цель гидратации может ещё не существовать на клиенте в момент начального монтирования"
    ],
    "correctIndex": 3,
    "explanation": "С defer Teleport определяет цель только после монтирования, что избегает промахов, когда контейнер рендерится позже в том же дереве.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "ssr"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Управляет ли v-if внутри Teleport телепортированным дочерним элементом?",
    "options": [
      "Да, Teleport охватывает обычный условный рендеринг в своём поддереве",
      "Нет, Teleport отключает v-if",
      "v-if перемещает сам Teleport",
      "С v-if работает только disabled"
    ],
    "correctIndex": 0,
    "explanation": "Teleport лишь переносит свои отрендеренные дочерние элементы; директивы вроде v-if внутри работают как обычно в поддереве потомков.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "v-if"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Что Teleport to=\"body\" НЕ меняет у дочернего компонента?",
    "options": [
      "Его родителя в DOM",
      "Его жизненный цикл",
      "Его пропсы",
      "Его логического родителя и цепочку inject"
    ],
    "correctIndex": 1,
    "explanation": "Пропсы, разрешение inject и жизненный цикл следуют логическому дереву; отличается только физическое размещение в DOM.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Какие виды асинхронных зависимостей Suspense может ожидать в своём слоте по умолчанию?",
    "options": [
      "Только таймеры",
      "Только навигацию роутера",
      "Асинхронные компоненты setup() и асинхронные компоненты (defineAsyncComponent) в своём поддереве",
      "Только вызовы fetch(), которые нигде не ожидаются"
    ],
    "correctIndex": 2,
    "explanation": "Suspense отслеживает ожидающие асинхронные зависимости setup() и асинхронных компонентов, объявленные в его поддереве по умолчанию, пока они не разрешатся.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "composition-api"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Какие события может испускать граница Suspense для слушателей (при наличии экспериментального API)?",
    "options": [
      "События роутера",
      "Только события клика DOM",
      "Совсем ничего ни в одной версии",
      "onPending/onResolve/onFallback как события компонента в новых версиях Vue"
    ],
    "correctIndex": 3,
    "explanation": "Новые версии Vue предоставляют события жизненного цикла Suspense (pending/resolve/fallback), чтобы родители могли реагировать на смену состояний границы.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Что происходит со слотом запасного содержимого, когда вложенная асинхронная зависимость разрешается, но во внешнем слоте по умолчанию остаётся ещё одна ожидающая?",
    "options": [
      "Граница продолжает показывать запасное содержимое, пока не будет готово всё её поддерево по умолчанию",
      "Запасное содержимое заменяется частично, сосед за соседом",
      "Запасное содержимое заранее показывает скомпилированное содержимое",
      "Ничего не рендерится"
    ],
    "correctIndex": 0,
    "explanation": "Граница атомарна: запасное содержимое остаётся, пока не разрешатся все ожидающие зависимости в этом слоте по умолчанию.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Что требуется асинхронному компоненту setup(), помимо Suspense?",
    "options": [
      "Ничего — await верхнего уровня работает везде",
      "Граница Suspense у предка (иначе в режиме разработки выводится предупреждение), чтобы у ожидающего состояния было куда деваться",
      "Обёртка KeepAlive",
      "Цель Teleport"
    ],
    "correctIndex": 1,
    "explanation": "Асинхронный setup приостанавливает рендеринг; без предка Suspense нет границы с запасным содержимым, которую можно показать во время ожидания.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "composition-api"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Как Suspense взаимодействует с потоковым SSR?",
    "options": [
      "SSR не поддерживается",
      "SSR всегда ждёт все промисы до выдачи любого HTML",
      "Серверный рендеринг может отдавать потоками сегменты запасного и разрешённого содержимого по мере завершения асинхронных зависимостей",
      "Suspense отключает гидратацию"
    ],
    "correctIndex": 2,
    "explanation": "На сервере границы Suspense разрешаются независимо, что позволяет отдавать HTML потоком, где готовые секции приходят первыми.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "ssr"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Что происходит, когда под уже разрешённым Suspense появляется новая асинхронная зависимость (смена ключа)?",
    "options": [
      "Он всегда снова показывает запасное содержимое",
      "Он молча навсегда сохраняет старое содержимое",
      "Происходит сбой",
      "Suspense возвращается к запасному содержимому, пока новое поддерево ожидает (если вложенные границы не изолируют его)"
    ],
    "correctIndex": 3,
    "explanation": "Повторное приостановление слота по умолчанию возвращает границу в состояние ожидания с запасным содержимым, пока новая зависимость не завершится.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "Что определяет границу того, чего ждёт Suspense?",
    "options": [
      "Только поддерево его слота по умолчанию",
      "Всё приложение",
      "Только шаблоны прямых потомков",
      "Только компоненты с await в шаблоне"
    ],
    "correctIndex": 0,
    "explanation": "Асинхронные зависимости собираются из поддерева слота по умолчанию; содержимое вне этого слота (например, запасное) не ожидается.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Может ли запасное содержимое Suspense само содержать асинхронный компонент setup() без собственной границы?",
    "options": [
      "Да, свободно",
      "Нет; это приостановило бы ту же границу или вызвало ошибку — оберните его в собственный Suspense",
      "Только в корне",
      "Только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "У асинхронного компонента в запасном содержимом нет собственной границы слота по умолчанию, поэтому ему нужен вложенный Suspense, чтобы ожидать независимо.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Какие имена слотов определяет Suspense?",
    "options": [
      "Только `loading`",
      "`header` и `footer`",
      "`default` и `fallback`",
      "Только безымянное содержимое"
    ],
    "correctIndex": 2,
    "explanation": "Suspense рендерит свой слот по умолчанию, когда всё готово, и запасной слот, пока идёт ожидание.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "slots"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Почему несколько асинхронных компонентов объединяют под одним Suspense, а не дают каждому свою границу?",
    "options": [
      "Объединение всегда быстрее",
      "Запасное содержимое не может быть вложенным",
      "Suspense допускает только одного потомка",
      "Одна граница показывает единое запасное содержимое, пока не готовы все объединённые зависимости, координируя состояние загрузки целой секции"
    ],
    "correctIndex": 3,
    "explanation": "Гранулярность границ определяет опыт загрузки: одна граница на секцию предотвращает мерцание её частей по кусочкам.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Что происходит с DOM дочернего компонента, закэшированного KeepAlive, при его деактивации?",
    "options": [
      "Он отсоединяется и кэшируется, а при повторной активации вставляется обратно с сохранением состояния и DOM",
      "Он уничтожается",
      "Он перемещается в body",
      "Он сериализуется в localStorage"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive откладывает поддерево (отсоединённый DOM, живой экземпляр), поэтому повторная активация восстанавливает точное состояние, а также прокрутку и детали DOM.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "В каких формах могут задаваться `include`/`exclude` у KeepAlive?",
    "options": [
      "Только одна строка",
      "Строка, строка с запятыми, RegExp или массив имён и шаблонов",
      "CSS-классы",
      "Пути к файлам"
    ],
    "correctIndex": 1,
    "explanation": "Имена сопоставляются гибко: строковая, списочная и регулярная формы фильтруют по имени компонента, причём при конфликте приоритет у exclude.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "Почему прямым потомком KeepAlive обычно должен быть один динамический компонент (или элементы v-if с ключами)?",
    "options": [
      "KeepAlive одинаково хорошо оборачивает любое содержимое-фрагмент",
      "Это требование CSS",
      "Кэширование опирается на идентичность каждого прямого потомка; нескольких потомков или фрагмент надёжно закэшировать нельзя",
      "Этого требует роутер"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive кэширует по идентичности компонента-прямого потомка, поэтому поддерживаемый шаблон — динамический `:is` (или единственные потомки с ключами).",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Когда `onActivated` срабатывает для впервые появившегося компонента внутри KeepAlive?",
    "options": [
      "Никогда при первом монтировании",
      "Только на сервере",
      "Только при деактивации",
      "После onMounted, в том числе при первой активации"
    ],
    "correctIndex": 3,
    "explanation": "При первом появлении сначала срабатывает mounted, затем activated; при последующих активациях срабатывает activated без повторного монтирования.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Для чего обычно используют onActivated помимо первого монтирования?",
    "options": [
      "Обновление устаревших данных, когда закэшированное представление снова становится видимым",
      "Создание компонента",
      "Серверный рендеринг",
      "Регистрация маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Повторная активация — подходящий момент, чтобы сверить закэшированное представление со свежими внешними данными, поскольку mounted повторно не срабатывает.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Что делает KeepAlive, если `include` не совпадает с потомком при переключении?",
    "options": [
      "Всё равно кэширует его",
      "Он не кэшируется и размонтируется обычным образом (состояние деактивации не сохраняется)",
      "Он телепортируется в body",
      "В продакшене возникает ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Несовпавшие компоненты обходят кэш и проходят обычное размонтирование и монтирование, теряя локальное состояние при возврате.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Как KeepAlive обычно сочетают с представлениями Vue Router?",
    "options": [
      "Никогда; они несовместимы",
      "KeepAlive заменяет роутер",
      "Обернуть слот компонента `<router-view>` в KeepAlive, часто с ключом по маршруту, чтобы кэшировать посещённые страницы",
      "Только с hash-историей"
    ],
    "correctIndex": 2,
    "explanation": "Отрендеренный компонент RouterView становится потомком KeepAlive, поэтому уход со страницы деактивирует её состояние, а не уничтожает.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Что делает порядок вытеснения пропса `max`, когда кэш заполнен?",
    "options": [
      "Вытесняет самый недавно использованный",
      "Выбрасывает ошибку",
      "Очищает весь кэш",
      "Вытесняет запись, закэшированную раньше всех (по принципу LRU), чтобы освободить место"
    ],
    "correctIndex": 3,
    "explanation": "После превышения max KeepAlive удаляет наименее недавно использованный закэшированный компонент, ограничивая память и сохраняя недавние представления горячими.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "performance"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Что происходит с эффектами и наблюдателями в деактивированном поддереве KeepAlive?",
    "options": [
      "Они остаются живыми, но компонент скрыт; onActivated/onDeactivated отмечают переходы видимости",
      "Они останавливаются навсегда",
      "Они выполняются только на сервере",
      "Они клонируются"
    ],
    "correctIndex": 0,
    "explanation": "Экземпляр отложен, а не уничтожен: его эффекты сохраняются, а хуки жизненного цикла сигнализируют о скрытии и показе вместо монтирования и размонтирования.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Зачем динамическим потомкам KeepAlive давать стабильные ключи, когда тип компонента не меняется, а параметры маршрута меняются?",
    "options": [
      "Ключи не имеют значения",
      "Изменённый ключ создаёт отдельную запись кэша и экземпляр для новых параметров вместо повторного использования старого состояния представления",
      "Ключи отключают кэширование",
      "Ключ принудительно включает SSR"
    ],
    "correctIndex": 1,
    "explanation": "Один и тот же тип компонента с новыми параметрами иначе переиспользовал бы закэшированный экземпляр; ключ по идентичности маршрута разделяет эти представления.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Что меняет проп `name` у Transition?",
    "options": [
      "Имя компонента",
      "Идентификатор DOM",
      "Префикс для генерируемых классов переходов (например, fade-enter-active) вместо стандартного v-*",
      "Имя слота"
    ],
    "correctIndex": 2,
    "explanation": "Именованные переходы задают отдельное пространство имён для своих шести классов фаз, позволяя нескольким разным анимациям сосуществовать с разным CSS.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Что контролируют пропсы `duration` и `type` у Transition?",
    "options": [
      "Ничего; CSS всегда побеждает",
      "Таймаут сервера",
      "Тайминг маршрута",
      "Явную длительность и то, что определяет завершение: тайминг transition или animation"
    ],
    "correctIndex": 3,
    "explanation": "duration/type позволяют переходам, управляемым JS, или смешанным переходам сообщать о завершении, а не полагаться исключительно на события CSS.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Как хук выхода (leave) для перехода на JS-хуках с `:css=\"false\"` сигнализирует о завершении?",
    "options": [
      "Вызовом предоставленного колбэка `done` по завершении",
      "Возвратом значения",
      "Автоматически после nextTick",
      "Только ручным удалением элемента"
    ],
    "correctIndex": 0,
    "explanation": "Без CSS Vue дожидается done() от хуков enter/leave, прежде чем завершить последовательность удаления/вставки.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Что делает класс `move` (name-move) у TransitionGroup?",
    "options": [
      "Перемещает DOM в body",
      "Применяется для FLIP-анимаций перемещения при переупорядочивании элементов с ключами",
      "Переименовывает элементы",
      "Удаляет уходящие элементы"
    ],
    "correctIndex": 1,
    "explanation": "Vue отслеживает позиции элементов и применяет класс move, чтобы плавно анимировать переупорядочивание.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Почему дочерние элементы TransitionGroup должны иметь стабильные ключи для анимаций перемещения?",
    "options": [
      "Ключи задают стиль элементов",
      "Ключи включают v-for",
      "Vue сопоставляет старые и новые позиции по ключу, чтобы вычислить перемещение; нестабильные ключи ломают это сопоставление",
      "Ключи сортируют элементы"
    ],
    "correctIndex": 2,
    "explanation": "Перемещение вычисляется для каждой идентичности с ключом; без ключей Vue не может определить, какой элемент куда переместился.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Какой тег по умолчанию отрисовывает TransitionGroup, если `tag` не задан?",
    "options": [
      "div",
      "div",
      "span",
      "ul"
    ],
    "correctIndex": 3,
    "explanation": "По умолчанию TransitionGroup оборачивает в ul (настраивается через tag), а её слот по умолчанию предоставляет элементы с ключами.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Что дополнительно делает `appear` у Transition?",
    "options": [
      "Применяет классы перехода входа также при первоначальном монтировании",
      "Делает элемент видимым на сервере",
      "Предотвращает анимации выхода",
      "Заставляет пересчитывать макет при каждом рендере"
    ],
    "correctIndex": 0,
    "explanation": "Без appear при первом рендере классы входа пропускаются; с ним первая вставка анимируется так же, как последующие переключения.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Какие элементы Transition может анимировать напрямую?",
    "options": [
      "Любой текстовый узел",
      "Один дочерний элемент или компонент (v-if/v-show/динамический компонент)",
      "Несколько корней",
      "Только <div>"
    ],
    "correctIndex": 1,
    "explanation": "Transition оборачивает ровно одного потомка за раз; для нескольких корней или списков нужны компоненты или TransitionGroup.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Какова роль классов `-to` и `-active` в последовательности входа?",
    "options": [
      "Варианты для сервера/клиента",
      "Только отладка",
      "-from/-to задают начальное и конечное состояния; -active несёт тайминг и сглаживание для всей фазы",
      "Они переключают свойство display"
    ],
    "correctIndex": 2,
    "explanation": "Вход переходит из состояния from (применяется, затем снимается) в состояние to с таймингом перехода из активного класса — это передача за два кадра.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Как mode=\"out-in\" упорядочивает замену компонента?",
    "options": [
      "Оба анимируются одновременно",
      "Он отключает выход",
      "Новый входит раньше старого",
      "Старый полностью уходит, прежде чем войдёт новый"
    ],
    "correctIndex": 3,
    "explanation": "out-in выполняет замену последовательно: сначала завершается выход, затем начинается вход, что исключает наложение двух компонентов.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Какой объект хук пользовательской директивы получает вторым аргументом?",
    "options": [
      "Объект привязки с полями value, oldValue, arg, modifiers, instance и dir",
      "Только экземпляр компонента",
      "Маршрут",
      "DOMRect"
    ],
    "correctIndex": 0,
    "explanation": "Дескриптор привязки несёт текущее и предыдущее значения выражения директивы, а также статические arg/modifiers и контекст.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "Чем различаются `beforeMount` и `mounted` у пользовательских директив?",
    "options": [
      "Ничем",
      "beforeMount выполняется до вставки в родителя; mounted — после вставки",
      "beforeMount только для сервера",
      "mounted выполняется до setup"
    ],
    "correctIndex": 1,
    "explanation": "Эта пара обрамляет вставку: работа, которой нужна итоговая разметка DOM, относится к mounted, а подготовка — к beforeMount.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Когда выполняется хук `updated` пользовательской директивы?",
    "options": [
      "При setup",
      "Только при размонтировании",
      "После обновления элемента хост-компонента (и его потомков), даже если привязанное значение не изменилось",
      "Только при изменении arg"
    ],
    "correctIndex": 2,
    "explanation": "updated срабатывает при любых обновлениях хоста; хуки должны сами сравнивать binding.value/oldValue, если их интересуют только изменения значения.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Какой хук очистки выполняется перед удалением элемента с пользовательской директивой?",
    "options": [
      "afterLeave",
      "created",
      "снова mounted",
      "beforeUnmount (хук директивы в Vue 3), повторяющий тайминг разборки компонента"
    ],
    "correctIndex": 3,
    "explanation": "beforeUnmount — точка разборки директивы для удаления слушателей и обозревателей, которые она подключила вручную.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Как зарегистрировать директиву глобально для приложения?",
    "options": [
      "Через `app.directive(\"focus\", {...})`, затем используется как `v-focus`",
      "Добавив её в пропсы",
      "Только через миксины",
      "Через CSS"
    ],
    "correctIndex": 0,
    "explanation": "app.directive регистрирует глобальное определение директивы, доступное в любом шаблоне этого приложения.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Как `<script setup>` именует локально доступную пользовательскую директиву?",
    "options": [
      "Любой объект const автоматически становится директивой",
      "Привязка с именем `vFocus` используется как `v-focus` в шаблоне этого SFC",
      "Директивы должны быть глобальными",
      "Через defineProps"
    ],
    "correctIndex": 1,
    "explanation": "Соглашение об именах v* в script setup регистрирует директиву только для шаблона этого компонента.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "sfc"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Чему равно `binding.oldValue` при первом монтировании директивы?",
    "options": [
      "Начальному значению",
      "Элементу",
      "undefined до первого обновления",
      "Строке arg"
    ],
    "correctIndex": 2,
    "explanation": "При монтировании предыдущего значения выражения нет, поэтому oldValue равно undefined, и хуки сравнивают с учётом этого.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Что покрывает сокращённое определение директивы обычной функцией `(el, binding) => {...}`?",
    "options": [
      "Только mounted",
      "Только created",
      "Только unmounted",
      "И mounted, и updated (вызывается при монтировании и при обновлении хоста)"
    ],
    "correctIndex": 3,
    "explanation": "Директива-функция вызывается как объединённые updated и mounted: она выполняется после вставки и после каждого обновления хоста.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Могут ли пользовательские директивы обращаться к экземпляру компонента-владельца?",
    "options": [
      "Да, через binding.instance",
      "Нет",
      "Только в инструментах разработчика",
      "Только через пропсы"
    ],
    "correctIndex": 0,
    "explanation": "binding.instance — это экземпляр компонента, использующего директиву; полезен для поведения с учётом контекста (с осторожностью из-за связанности).",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "components"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Когда для работы с DOM предпочтительнее пользовательская директива, а не компонент?",
    "options": [
      "Для любого переиспользуемого интерфейса",
      "Для поведения, неотделимого от нативного элемента (фокус, позиционирование подсказки, перетаскивание), без обёрточной разметки",
      "Для маршрутизации",
      "Для управления состоянием"
    ],
    "correctIndex": 1,
    "explanation": "Директивы работают напрямую с элементами без обёрточного DOM, что подходит для низкоуровневого поведения, которое компоненты бы заслонили.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "components"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Как объединяются хуки жизненного цикла, если миксин и компонент оба определяют `mounted`?",
    "options": [
      "Компонент заменяет хук миксина",
      "Выполняется только последний миксин",
      "Выполняются оба: сначала хуки миксина, затем хуки компонента",
      "Порядок хуков обратен регистрации"
    ],
    "correctIndex": 2,
    "explanation": "Опции жизненного цикла объединяются в массивы, причём хуки миксина выполняются раньше собственного хука компонента.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "lifecycle"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Как разрешаются конфликтующие `methods` миксина и компонента?",
    "options": [
      "Вызываются оба",
      "Vue выдаёт ошибку при конфликте",
      "Побеждает метод миксина",
      "Для одного и того же ключа побеждает метод компонента"
    ],
    "correctIndex": 3,
    "explanation": "Опции-функции объединяются по ключу, и компонент переопределяет миксин, в отличие от хуков жизненного цикла, которые выполняются вместе.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Как объединяются опции `watch` миксина и компонента для одного и того же ключа?",
    "options": [
      "Выполняются оба обработчика (наблюдатели объединяются в массивы)",
      "Обработчик компонента заменяет обработчик миксина",
      "Выполняется только первый определённый",
      "Наблюдатели отключаются при конфликте"
    ],
    "correctIndex": 0,
    "explanation": "Записи watch объединяются в массивы обработчиков, поэтому наблюдатели миксина и компонента для одного свойства срабатывают оба.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "watchers"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Что делает `extends` в компоненте на Options API?",
    "options": [
      "Расширяет CSS-класс",
      "Объединяет другой обычный объект опций (как миксин, но единая база), причём опции компонента побеждают при конфликтах",
      "Расширяет DOM",
      "Наследует только от класса"
    ],
    "correctIndex": 1,
    "explanation": "extends — это наследование опций от одного объекта, объединяемое раньше миксинов и локальных опций, причём локальные значения имеют приоритет.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "В чём главный недостаток миксинов с точки зрения сопровождаемости?",
    "options": [
      "Они не могут разделять код жизненного цикла",
      "Миксины всегда дублируют DOM",
      "Неявные зависимости и конфликты между миксином и компонентом затрудняют прослеживание потока данных",
      "Миксины требуют TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Миксины внедряют невидимое состояние, методы и хуки, поэтому в масштабе становится трудно проследить, откуда пришло свойство или обработчик.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Как Vue 3 обращается с глобально зарегистрированными миксинами через `app.mixin`?",
    "options": [
      "Они удаляются",
      "Они становятся композаблами",
      "Они применяются только к корню",
      "Они по-прежнему объединяются в опции каждого компонента (редко рекомендуется)"
    ],
    "correctIndex": 3,
    "explanation": "Глобальные миксины объединяются во все компоненты, поэтому для поведения на уровне приложения предпочитают точечные композаблы и provide.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Как Composition API решает проблему прослеживания миксинов?",
    "options": [
      "Явные импорты и возвраты композаблов делают зависимости видимыми вызывающему коду",
      "Запретом переиспользования",
      "Глобальными миксинами",
      "Дублированием кода"
    ],
    "correctIndex": 0,
    "explanation": "Композаблы — это явные вызовы функций с видимыми возвратами, поэтому состояние и эффекты можно проследить до их источника.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "composables"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Если миксин определяет проп, а компонент тоже его определяет, чьё объявление побеждает?",
    "options": [
      "Всегда миксина",
      "Для одного и того же имени пропа побеждает объявление компонента",
      "Vue объединяет типы",
      "В режиме разработки возникает ошибка, и получается объединение"
    ],
    "correctIndex": 1,
    "explanation": "Опции пропсов объединяются по ключу, и использующий компонент переопределяет объявления миксина — так же, как для опций методов.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "props"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Может ли миксин в Vue 3 быть обычным объектом с `data` в виде функции?",
    "options": [
      "Нет, data должен быть объектным литералом",
      "Работает только стрелочная функция data",
      "Да, то же правило data-функции, что и у компонентов, чтобы каждый экземпляр получал свежее состояние",
      "Миксины не могут иметь data"
    ],
    "correctIndex": 2,
    "explanation": "data миксина подчиняется правилам компонентов: это функция, возвращающая новый объект для каждого экземпляра, который затем объединяется с локальным data.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Какая стратегия объединения применяется к пользовательским опциям в миксинах Vue 3?",
    "options": [
      "Пользовательские опции объединяются по умолчанию с приоритетом дочернего, если для конфигурации Vue не задана стратегия (config.optionMergeStrategies был в Vue 2)",
      "Пользовательские опции игнорируются",
      "Все пользовательские опции объединяются в конкатенацию",
      "Vue 3 удалил глобальный optionMergeStrategies; по умолчанию для пользовательских ключей побеждает дочерний"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 отказался от глобальной настройки стратегий объединения; для неуказанных опций значение компонента по умолчанию переопределяет значения миксина.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "В Options API как привязываются `methods`, если их извлечь и вызвать позже?",
    "options": [
      "Методы автоматически привязываются к экземпляру компонента",
      "Без привязки; `this` становится undefined или глобальным",
      "Методы получают пропсы в качестве this",
      "Они привязываются к DOM-элементу"
    ],
    "correctIndex": 0,
    "explanation": "Vue привязывает методы к экземпляру, поэтому `const fn = this.method; fn()` по-прежнему работает с компонентом.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Как называется старый хук `destroyed` из Vue 2 в Options API Vue 3?",
    "options": [
      "onDestroyed",
      "unmounted",
      "removed",
      "teardown"
    ],
    "correctIndex": 1,
    "explanation": "Vue 3 переименовал destroyed/beforeDestroy в unmounted/beforeUnmount для согласованности с именами Composition API.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Где Options API предоставляет реактивные данные на экземпляре?",
    "options": [
      "В window",
      "Только в шаблонах",
      "Только через this.$data и напрямую по ключу (прокси)",
      "Только через пропсы"
    ],
    "correctIndex": 2,
    "explanation": "Ключи data проксируются на экземпляр, поэтому this.count читает и записывает реактивное свойство, а $data хранит объект.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "reactivity"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "Чем `computed` в Options API отличается от вызова метода при каждом рендере?",
    "options": [
      "Идентичное поведение",
      "Методы кэшируются",
      "Вычисляемое свойство выполняется асинхронно",
      "Вычисляемое свойство кэшируется на основе реактивных зависимостей; методы перезапускаются при каждом рендере"
    ],
    "correctIndex": 3,
    "explanation": "Опция вычисляемого свойства создаёт кэшированные производные значения, инвалидируемые при изменении зависимостей, в отличие от вызовов методов при каждом рендере.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "Что получает обработчик опции `watch` для пути с точками вроде `\"user.name\"`?",
    "options": [
      "Новое и старое значения user.name, причём this привязан к экземпляру",
      "Только объект user",
      "Событие",
      "Маршрут"
    ],
    "correctIndex": 0,
    "explanation": "Наблюдатели за путями разрешают вложенное значение и передают (newVal, oldVal) с вызовом, привязанным к экземпляру.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Какая опция Options API была удалена в Vue 3 (не считая фильтров)?",
    "options": [
      "`beforeCreate`",
      "Опция аргументов событий `$listeners` была объединена или удалена как отдельное свойство (attrs включают слушателей)",
      "mounted",
      "props"
    ],
    "correctIndex": 1,
    "explanation": "Vue 3 объединил $listeners с $attrs: слушатели стали обычными сквозными атрибутами, поэтому компоненты больше не читают отдельный $listeners.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "emits"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Когда в Options API `mounted` является безопасным местом для измерений DOM?",
    "options": [
      "Всегда при SSR",
      "Только до рендера",
      "После первичной вставки DOM на клиенте, в отличие от created",
      "Никогда; используйте updated"
    ],
    "correctIndex": 2,
    "explanation": "mounted выполняется после первого патча на клиенте, поэтому ссылки и DOM там уже существуют (при серверном рендеринге mounted отсутствует).",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "Чем `props` в Options API отличаются от внутренних данных в процессе обновления?",
    "options": [
      "Пропсы — это записываемое локальное состояние",
      "Пропсы копируются один раз при создании",
      "Пропсы обновляются через this.$emit",
      "Пропсы приходят от родителя, а изменения передаются вниз при повторном рендере родителя с новыми значениями"
    ],
    "correctIndex": 3,
    "explanation": "Пропсы — это доступные только для чтения входные данные, обновляемые родителем; внутренние данные — изменяемое состояние, принадлежащее экземпляру.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "props"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Что Options API исторически предоставляет для доступа к корневому экземпляру приложения?",
    "options": [
      "this.$root по-прежнему существует и указывает на корневой экземпляр компонента",
      "Доступ к корню был полностью удалён",
      "Window.app",
      "this.$parent и есть корень"
    ],
    "correctIndex": 0,
    "explanation": "$root сохраняется для доступа к корневому экземпляру, хотя provide/inject и хранилища предпочтительнее, чем обращение вверх по дереву.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Почему группировка связанной логики по типу опции в Options API может навредить крупным компонентам?",
    "options": [
      "Это всегда нормально",
      "Опции одной функции могут оказаться разбросаны по далёким блокам данных, вычисляемых свойств, наблюдателей и методов",
      "Опции запрещают повторное использование",
      "Методы не могут вызывать вычисляемые свойства"
    ],
    "correctIndex": 1,
    "explanation": "Разделение по виду опции разбрасывает одну функцию по всему объекту, что мотивирует композиционную организацию сложной логики.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Что предоставляет контекст в обычной функции `setup(props, context)`?",
    "options": [
      "Маршрут",
      "Элементы DOM",
      "attrs, slots и emit (без this)",
      "Глобальные миксины"
    ],
    "correctIndex": 2,
    "explanation": "Контекст setup предоставляет slots/attrs/emit, не полагаясь на `this`, повторяя возможности экземпляра в функциональной форме.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Что должна вернуть setup() в компоненте без SFC, чтобы его шаблон или рендер могли использовать состояние?",
    "options": [
      "Только пропсы",
      "Экземпляр",
      "Всегда Promise",
      "Функцию рендера или объект привязок, к которому обращается шаблон или рендер"
    ],
    "correctIndex": 3,
    "explanation": "Возврат функции рендера использует состояние замыкания напрямую; возврат объекта привязок открывает его скомпилированному шаблону с разрешением по совпадающим именам.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Сколько раз setup() выполняется на один экземпляр компонента?",
    "options": [
      "Один раз, до завершения аналогов фазы created",
      "При каждом рендере",
      "При каждом изменении пропса",
      "Только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "setup() — это инициализация: он выполняется один раз на экземпляр, устанавливая ссылки и эффекты, которые переиспользуют последующие обновления.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "Что такое `this` внутри setup()?",
    "options": [
      "Прокси экземпляра компонента",
      "undefined в модульном или строгом контексте (экземпляр не передаётся как this)",
      "Родитель",
      "Корень DOM"
    ],
    "correctIndex": 1,
    "explanation": "Composition API намеренно избегает `this`; доступ к экземпляру идёт через явные API вроде getCurrentInstance, когда это нужно.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "Почему деструктуризация реактивных пропсов неосмотрительна в классическом setup без преобразования из 3.5?",
    "options": [
      "Это всегда безопасно",
      "Пропсы нельзя деструктурировать",
      "Обычная деструктуризация фиксирует значения и теряет реактивность, если не использовать toRefs или геттеры",
      "Деструктуризация автоматически создаёт реактивные ссылки"
    ],
    "correctIndex": 2,
    "explanation": "До версии 3.5 деструктурированные пропсы остаются простыми значениями, зафиксированными на момент setup; toRefs или доступ через геттер сохраняют обновления (в 3.5+ деструктуризация обрабатывается особо).",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Что делает возможным `getCurrentInstance()` внутри setup и почему прямое использование не рекомендуется?",
    "options": [
      "Замену пропсов",
      "Запросы к DOM",
      "Доступ к маршруту",
      "Доступ к внутреннему экземпляру для продвинутых интеграций; не рекомендуется, потому что привязывает код к внутренностям"
    ],
    "correctIndex": 3,
    "explanation": "Он открывает внутренний экземпляр (uid, proxy и т. д.) для кода уровня фреймворка; коду приложения лучше предпочитать пропсы, атрибуты, события и композаблы.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Как хуки Composition API управляют очисткой по сравнению с методами Options API?",
    "options": [
      "Хуки очистки (onUnmounted/onBeforeUnmount) регистрируются рядом с созданием в той же функции",
      "Очистка не нужна",
      "Очистка только через beforeDestroy",
      "Очистка нужна только серверу"
    ],
    "correctIndex": 0,
    "explanation": "Создание и освобождение в одном композабле (пары onMounted/onUnmounted) держат жизненный цикл ресурсов рядом.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "Может ли setup() быть асинхронным без Suspense в обычном (не SFC) компоненте?",
    "options": [
      "Да, полностью",
      "Он приостанавливается, как асинхронный setup: нужна граница Suspense для ожидающего интерфейса",
      "Только в тестах",
      "Только с defineAsyncComponent"
    ],
    "correctIndex": 1,
    "explanation": "Асинхронный setup ведёт себя одинаково в компонентах с функцией рендера: Suspense у предка обрабатывает состояние ожидания и запасной контент.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Что `<script setup>` убирает при компиляции по сравнению с ручным setup()?",
    "options": [
      "Хуки",
      "Реактивность",
      "Шаблонный код для экспонирования привязок, макросы props/emits и вывод имени",
      "Шаблоны"
    ],
    "correctIndex": 2,
    "explanation": "script setup — это синтаксический сахар: привязки верхнего уровня экспонируются автоматически, а макросы заменяют ручные объявления.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "sfc"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Как организовать общую логику в крупных компонентах на Composition API?",
    "options": [
      "Один огромный setup со всем подряд",
      "Глобальные переменные",
      "Разворачивать миксины",
      "Извлекать композаблы по функциям, вызываемые из setup, и компоновать их возвращаемое состояние"
    ],
    "correctIndex": 3,
    "explanation": "Композаблы, сгруппированные по функциям, держат связанные состояние и эффекты вместе и поддаются независимому тестированию — главный организационный выигрыш по сравнению с опциями.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "composables"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Что делает обычный (без scoped) блок `<style>` в SFC?",
    "options": [
      "Его селекторы глобальны для документа, как только SFC подключён",
      "Применяется только к собственному шаблону",
      "Удаляется при сборке",
      "Стилизует только слоты"
    ],
    "correctIndex": 0,
    "explanation": "Стили без scoped трактуются как обычный глобальный CSS, поэтому авторам нужно задавать пространства имён селекторам, чтобы избежать утечки стилей.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "На что нацелен `:slotted(selector)` в scoped-стилях SFC?",
    "options": [
      "Родительские элементы",
      "Элементы, переданные через слоты из родителя, до которых scoped-стили обычно не достают",
      "Только корень",
      "Серверный отрендеренный текст"
    ],
    "correctIndex": 1,
    "explanation": "Содержимое слотов несёт область видимости родителя, поэтому :slotted() — лазейка scoped-стилей для стилизации элементов, переданных через слот.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "slots"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Что делает `:global(selector)` внутри scoped-стилей?",
    "options": [
      "Ограничивает областью body",
      "Ограничивает родителем",
      "Выводит этот селектор из области видимости (настоящее глобальное правило)",
      "Отключает CSS"
    ],
    "correctIndex": 2,
    "explanation": ":global() помечает правило как намеренно глобальное даже внутри scoped-блока, например для элементов вроде телепортированных оверлеев.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "Что требует `lang=\"scss\"` в блоке style или script SFC?",
    "options": [
      "Ничего; препроцессоры встроены",
      "Только в продакшен-сборках",
      "Поддержку среды выполнения Vue",
      "Настроенный препроцессор (например, пакет sass) и интеграцию с Vite"
    ],
    "correctIndex": 3,
    "explanation": "Атрибуты lang делегируют внешним препроцессорам; отсутствующие пакеты вызывают ошибки сборки, а не молчаливый откат.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Что делает `<style src=\"./reset.css\">`?",
    "options": [
      "Загружает внешнюю таблицу стилей как этот блок SFC",
      "Импортирует JS-модуль",
      "Регистрирует компонент",
      "Ничего во время выполнения, только в разработке"
    ],
    "correctIndex": 0,
    "explanation": "src втягивает внешний файл в блок во время сборки — способ переиспользовать обычный CSS, не копируя его внутрь.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "Можно ли использовать `<script>` и `<script setup>` вместе в одном SFC?",
    "options": [
      "Никогда",
      "Да: обычный script для опций, имени и экспорта, setup для композиционной логики",
      "Только один тег script на файл",
      "Только во Vue 2"
    ],
    "correctIndex": 1,
    "explanation": "Обычный блок script может сосуществовать со script setup, обычно содержа опции экспорта по умолчанию вроде name, тогда как setup содержит логику.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Что сохраняет HMR в Vue SFC при правке только шаблона?",
    "options": [
      "Ничего; всегда полная перезагрузка",
      "Состояние сбрасывается к значениям по умолчанию",
      "Состояние компонента сохраняется, когда горячо обновляются только шаблон или стиль",
      "Обновляются только инструменты разработчика"
    ],
    "correctIndex": 2,
    "explanation": "HMR в SFC заменяет шаблон и стили на месте, сохраняя состояние экземпляра, — одна из причин, по которой SFC приятно разрабатывать.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "Что такое пользовательские блоки в SFC (например, `<i18n>`)?",
    "options": [
      "Стандартные блоки Vue",
      "Определения маршрутов",
      "Слоты",
      "Нестандартные блоки верхнего уровня, обрабатываемые пользовательскими плагинами Vite и инструментами"
    ],
    "correctIndex": 3,
    "explanation": "Любой дополнительный блок верхнего уровня является пользовательским блоком, который извлекают инструменты (JSON i18n, документация); ядро Vue игнорирует неизвестные блоки.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Почему scoped-стилизация добавляет атрибут данных вроде `data-v-1a2b3c`?",
    "options": [
      "Она добавляет этот атрибут к селекторам, чтобы правила совпадали только с элементами этого компонента",
      "Для аналитики",
      "Чтобы зарегистрировать компонент",
      "Для идентификаторов SSR"
    ],
    "correctIndex": 0,
    "explanation": "Атрибут с хешем для каждого компонента ограничивает селекторы без переименования, как в CSS-модулях, обменивая прирост специфичности на простоту.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Когда `import` верхнего уровня в SFC поднимается и становится доступен?",
    "options": [
      "Только после монтирования",
      "Это импорты модуля, вычисляемые до запуска setup, доступные для setup и склейки шаблона",
      "Только в шаблонах через текст скрипта",
      "Импорты — это вызовы во время выполнения"
    ],
    "correctIndex": 1,
    "explanation": "Скрипт SFC является модулем: импорты выполняются при загрузке модуля, а их привязки питают setup и (для script setup) область шаблона.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "К чему привязан каждый ref, возвращаемый `toRefs(reactiveObj)`?",
    "options": [
      "Снимок-копия этого свойства",
      "Вычисляемый кэш",
      "То же самое реактивное свойство, синхронизированное в обе стороны",
      "Родительский компонент"
    ],
    "correctIndex": 2,
    "explanation": "toRefs создаёт refs, привязанные к свойствам исходного объекта, поэтому запись в ref.value обновляет объект и наоборот.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Что возвращает `toRef(obj, \"key\")`, если ключа нет?",
    "options": [
      "Немедленно выбрасывает исключение",
      "Весь объект",
      "Пустой реактивный объект",
      "Ref, значение которого undefined, пока свойство не появится/не изменится"
    ],
    "correctIndex": 3,
    "explanation": "toRef привязывается к возможно отсутствующему свойству; чтение даёт undefined, а последующие присваивания через ref реактивно создают ключ.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "Что произойдёт, если передать `toRefs` обычный (нереактивный) объект?",
    "options": [
      "Refs создаются, но не привязаны к реактивным обновлениям (предупреждение в режиме разработки, что источник должен быть реактивным)",
      "Он волшебным образом делает его реактивным",
      "Он возвращает undefined",
      "Он выполняет глубокое клонирование"
    ],
    "correctIndex": 0,
    "explanation": "Для связи нужен реактивный источник; refs обычного объекта хранят отсоединённые значения, и Vue предупреждает, что входные данные не реактивны.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Как ведёт себя `toRefs(readonlyObj)`?",
    "options": [
      "Refs становятся свободно доступными для записи",
      "Возвращённые refs — это readonly-представления этих свойств",
      "Он разворачивает до raw",
      "Он выбрасывает исключение"
    ],
    "correctIndex": 1,
    "explanation": "toRefs сохраняет readonly-природу: refs, полученные из readonly-прокси, отвергают запись так же, как источник.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "readonly"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Можно ли передать результат `toRefs(state)` напрямую в функцию, ожидающую множество refs?",
    "options": [
      "Только через пропсы",
      "Нет, toRefs возвращает простые значения",
      "Да, каждое свойство — независимый ref, который можно передать",
      "Только по одному ref за раз"
    ],
    "correctIndex": 2,
    "explanation": "Возвращённый объект — это набор refs, идеальный для возврата из композаблов или распространения в шаблоны без потери синхронизации.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "composables"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Что даёт композаблу `toRef(() => props.count)` (форма с геттером)?",
    "options": [
      "Одноразовый снимок",
      "Событие",
      "Readonly-копию",
      "Ref, который отслеживает результат геттера, сохраняя реактивность"
    ],
    "correctIndex": 3,
    "explanation": "toRef на основе геттера превращает функцию, порождающую реактивное значение, в ref, сохраняя входные данные композабла живыми при изменении пропсов.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Записывается ли переназначение целого вложенного объекта через toRef обратно в исходное свойство?",
    "options": [
      "Да; ref.value = newObj реактивно заменяет исходное свойство",
      "Нет, refs только читают",
      "Записывать можно только примитивы",
      "Запись идёт в копию"
    ],
    "correctIndex": 0,
    "explanation": "Refs из toRef — двусторонние привязки к слоту свойства, включая замену объекта, которая всё равно уведомляет зависимые.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Почему `const { count } = toRefs(props)` безопаснее обычной деструктуризации props в классическом setup?",
    "options": [
      "Это одно и то же",
      "Props из toRefs становятся refs, отслеживающими обновления родителя, а обычная деструктуризация замораживает значения",
      "Props — это особые реактивные объекты",
      "Деструктуризация props запрещена"
    ],
    "correctIndex": 1,
    "explanation": "Создание псевдонимов записей props через toRefs сохраняет реактивную связь для каждого свойства; обычная деструктуризация копирует текущие примитивы.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Что делает `toRefs` с ключами, добавленными в реактивный объект позже?",
    "options": [
      "Уже возвращённый объект получает их",
      "Он выбрасывает исключение",
      "toRefs фиксирует ключи на момент вызова; новым ключам нужен новый вызов toRefs/toRef",
      "Новые ключи автоматически появляются как refs"
    ],
    "correctIndex": 2,
    "explanation": "toRefs перечисляет текущие ключи один раз, поэтому добавленные позже свойства не попадают в возвращённый набор задним числом.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "Чем `toRef(sourceRef)` отличается от `toRef(obj, key)`?",
    "options": [
      "Значимой разницы нет",
      "toRef(obj,key) игнорирует реактивность",
      "toRef(ref) разворачивает навсегда",
      "toRef для ref возвращает ref, связанный с его .value через ту же семантику контейнера"
    ],
    "correctIndex": 3,
    "explanation": "Обе формы создают refs, привязанные к свойству: для ref-источника привязанный слот — это его значение, что сохраняет двустороннюю синхронизацию.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Что переводит в readonly `shallowReadonly(obj)`?",
    "options": [
      "Только объект верхнего уровня; вложенные объекты остаются изменяемыми",
      "Всё на всю глубину",
      "Только массивы",
      "Ничего, это ref"
    ],
    "correctIndex": 0,
    "explanation": "shallowReadonly замораживает запись в корневой прокси, тогда как вложенные объекты остаются обычными/изменяемыми, повторяя глубину shallowReactive.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Что возвращает `isReadonly(x)` для ref, оборачивающего readonly-объект?",
    "options": [
      "Всегда false",
      "true, если цепочка ref/прокси является readonly",
      "undefined",
      "Исходное значение"
    ],
    "correctIndex": 1,
    "explanation": "isReadonly разворачивает достаточно, чтобы определить readonly-прокси и readonly-refs; полезно при нормализации входных данных MaybeRefOrGetter.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Можно ли использовать readonly-прокси как источник данных шаблона?",
    "options": [
      "Нет, шаблоны запрещают readonly",
      "Только после toRaw",
      "Да, чтение/эффекты работают нормально; блокируются/предупреждаются только записи",
      "Только на сервере"
    ],
    "correctIndex": 2,
    "explanation": "Readonly оборачивает чтение, сохраняя отслеживание, поэтому шаблоны его отрисовывают; попытки изменения вызывают предупреждение и игнорируются.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "templates"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Что создаёт `readonly(ref)`?",
    "options": [
      "Обычный снимок",
      "Ошибку",
      "Реактивную копию",
      "Readonly-ref, запись в .value которого заблокирована, но чтение отслеживает оригинал"
    ],
    "correctIndex": 3,
    "explanation": "Обёртывание ref в readonly возвращает readonly-представление, подобное ref, — стандартный способ предоставить общее состояние только для чтения.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref",
      "provide-inject"
    ]
  },
  {
    "id": 805,
    "type": "theoretical",
    "question": "Что происходит в режиме разработки при попытке записи во вложенное свойство глубокого readonly-прокси?",
    "options": [
      "Выдаётся предупреждение, а запись блокируется",
      "Запись проходит молча",
      "Корень размораживается",
      "Предупреждают только массивы"
    ],
    "correctIndex": 0,
    "explanation": "Глубокий readonly рекурсивно оборачивает вложенные чтения, поэтому ro.nested.x = ... вызывает предупреждение и оставляет значение неизменным.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "Обходит ли `toRaw(readonlyObj)` защиту readonly?",
    "options": [
      "Да, намеренно",
      "Он возвращает исходную цель, поэтому её изменение обходит прокси (аварийный выход)",
      "ToRaw сохраняет readonly",
      "ToRaw клонирует"
    ],
    "correctIndex": 1,
    "explanation": "toRaw разворачивает любой прокси, включая readonly; код, держащий исходную ссылку, может её изменить, поэтому readonly — защита по соглашению, а не безопасность.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Что даёт потомкам предоставление `readonly(state)`?",
    "options": [
      "Они получают снимок",
      "Только SSR",
      "Живые обновления с блокировкой/предупреждением записи, централизуя изменения в провайдере",
      "Они всё равно могут менять через inject так же"
    ],
    "correctIndex": 2,
    "explanation": "Потомки реагируют на изменения провайдера через readonly-представление, а случайные записи вызывают предупреждение, а не портят общее состояние.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "provide-inject"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Остаётся ли readonly-объект реактивным при изменении его исходного источника?",
    "options": [
      "Нет, он заморожен на момент обёртывания",
      "Только массивы",
      "Только до монтирования",
      "Да, если обёрнут реактивный источник, чтение отслеживается, а обновления проходят"
    ],
    "correctIndex": 3,
    "explanation": "readonly(ref/reactive) — живое представление: изменения источника всё равно уведомляют читателей, единственное заблокированное направление — запись через представление.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Что должен делать код вместо присваивания вложенному полю readonly-объекта пропса?",
    "options": [
      "Отправить событие / вызвать предоставленную функцию обновления, чтобы владелец изменил состояние",
      "Всё равно менять в продакшене",
      "Молча использовать toRaw",
      "Ошибки readonly — ожидаемый ход событий"
    ],
    "correctIndex": 0,
    "explanation": "Readonly сигнализирует о владении: запрашивайте изменения через события/действия вместо записи через общее представление.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "props"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Что `isProxy(x)` различает по сравнению с isReadonly/isReactive?",
    "options": [
      "Ничего, это синонимы",
      "isProxy истинно и для реактивных, и для readonly-прокси; остальные сообщают разновидность",
      "isProxy только для refs",
      "isProxy проверяет DOM"
    ],
    "correctIndex": 1,
    "explanation": "isProxy — общая проверка, тогда как isReactive/isReadonly сообщают, какой это вид прокси (или развёрнутый из ref прокси).",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Как watchEffect собирает зависимости при последующих запусках?",
    "options": [
      "Один и тот же фиксированный набор навсегда",
      "Он объединяет все исторические зависимости",
      "Каждый запуск заново отслеживает чтения, отбрасывая зависимости, больше не прочитанные в этом выполнении",
      "Зависимости объявляются статически"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты заново собирают зависимости при каждом запуске, поэтому условные ветви динамически подключают/отключают зависимости при изменении путей выполнения.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Что получает/делает функция очистки, передаваемая в колбэк watchEffect?",
    "options": [
      "Это DOM-узел",
      "Это результат эффекта",
      "Она немедленно останавливает эффект",
      "Регистратор onCleanup, чьи колбэки выполняются перед повторным запуском и при остановке"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect(fn) передаёт onCleanup, чтобы таймеры/запросы предыдущего запуска снимались перед следующим.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Что `flush: \"sync\"` делает с watchEffect?",
    "options": [
      "Запускает немедленно/синхронно при каждом изменении зависимости",
      "Запускает после патча DOM",
      "Устраивает дебаунс 300 мс",
      "Только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Синхронный flush перезапускает эффект внутри записи, которая его вызвала; полезно для ручной синхронизации DOM, но чревато циклами при неосторожности.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Что делает `watchPostEffect` по сравнению с обычным watchEffect?",
    "options": [
      "Совершенно то же самое",
      "После flush: запускается после обновлений DOM (как flush:\"post\")",
      "Вариант с синхронным flush",
      "Только на сервере"
    ],
    "correctIndex": 1,
    "explanation": "watchPostEffect — это watchEffect с flush после обновления DOM, поэтому чтение DOM в эффекте видит обновлённый вывод.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Что делает `watchSyncEffect` по сравнению с обычным watchEffect?",
    "options": [
      "Вариант с flush после обновления DOM",
      "Никогда не запускается изначально",
      "Синхронный вариант: немедленно перезапускается при изменении зависимости",
      "Только для refs"
    ],
    "correctIndex": 2,
    "explanation": "watchSyncEffect — это псевдоним watchEffect с синхронным flush, перезапускающийся внутри вызвавшей записи.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Почему watchEffect может запускать сам себя бесконечно?",
    "options": [
      "Не может",
      "Очистка всегда предотвращает циклы",
      "Эффекты асинхронны",
      "Запись в зависимость, которую он читает, немедленно перепланирует эффект"
    ],
    "correctIndex": 3,
    "explanation": "Эффект, который записывает то, что читает, создаёт самозапускающийся цикл — классическая ловушка watchEffect, требующая других источников или защит.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "Что даёт хэндл остановки, возвращаемый watchEffect?",
    "options": [
      "Его вызов останавливает будущие перезапуски и выполняет очистки",
      "Он приостанавливает на один тик",
      "Он возвращает текущее значение",
      "Он монтирует эффект"
    ],
    "correctIndex": 0,
    "explanation": "Как и watch, watchEffect возвращает функцию остановки; её вызов отсоединяет эффект и выполняет зарегистрированные очистки.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Когда происходит первый запуск watchEffect в компоненте?",
    "options": [
      "После размонтирования",
      "Сразу во время setup (сбор зависимостей), с учётом тайминга flush для эффектов, зависящих от DOM",
      "Только по клику",
      "Только при изменении prop"
    ],
    "correctIndex": 1,
    "explanation": "Эффект выполняется один раз сразу, чтобы собрать зависимости; варианты с flush после обновления DOM откладывают работу, чувствительную к DOM, до момента после монтирования/рендера.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "lifecycle"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Как очистки watchEffect взаимодействуют с размонтированием компонента?",
    "options": [
      "Очистки отбрасываются",
      "Очистки выполняются только при перезапуске",
      "Зарегистрированные очистки выполняются при остановке/размонтировании, повторяя освобождение в onUnmounted",
      "Размонтированные эффекты продолжают работать"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты в области компонента останавливаются при размонтировании, что вызывает их колбэки onCleanup для финальной очистки.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "lifecycle"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Для какой задачи watchEffect НЕ подходит?",
    "options": [
      "Синхронизация производного DOM-атрибута из refs",
      "Логирование изменений зависимостей (старое значение не нужно)",
      "Загрузка данных при изменении ref запроса",
      "Замена вычисляемого свойства для чистого производного значения, используемого в шаблонах"
    ],
    "correctIndex": 3,
    "explanation": "Чистые производные значения относятся к вычисляемым свойствам (кэшируются, возвращают значение); watchEffect нужен для побочных эффектов, где не требуются пары старое/новое.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "computed"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "В какую очередь попадают колбэки/продолжения nextTick?",
    "options": [
      "В очередь задач после рендеринга, разрешаемую после текущего сброса/следующей контрольной точки микрозадач",
      "В очередь макрозадач setTimeout",
      "В сетевую очередь",
      "Только в очередь кадров анимации"
    ],
    "correctIndex": 0,
    "explanation": "nextTick разрешается после того, как Vue выполнил ожидающие задачи рендеринга, поэтому его ожидание гарантирует, что DOM отражает предыдущие записи состояния.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Почему синхронное чтение измерения DOM сразу после изменения состояния ненадёжно?",
    "options": [
      "Чтение DOM запрещено",
      "Патч повторного рендеринга ставится в очередь асинхронно; DOM всё ещё показывает старое состояние до сброса",
      "nextTick требуется по закону",
      "Измерения работают только в onMounted"
    ],
    "correctIndex": 1,
    "explanation": "Запись состояния планирует рендер, а не патчит немедленно, поэтому перед измерением обновлённой вёрстки нужно дождаться nextTick().",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Что гарантирует `await nextTick()` насчёт обновлений компонентов?",
    "options": [
      "Все будущие обновления навсегда",
      "Серверные промисы разрешены",
      "Ожидающие обновления, поставленные в очередь к этому моменту, сброшены в DOM",
      "События воспроизведены заново"
    ],
    "correctIndex": 2,
    "explanation": "Промис разрешается после сброса текущих задач — контрольная точка, на которую многие тесты и компоненты полагаются перед проверкой DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "В каком порядке выполняются несколько зарегистрированных колбэков nextTick?",
    "options": [
      "В обратном порядке",
      "В порядке DOM",
      "Случайно",
      "В порядке регистрации внутри сброса"
    ],
    "correctIndex": 3,
    "explanation": "После сброса колбэки встают в очередь в порядке поступления, сохраняя порядок, в котором код их ожидал/регистрировал.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Как nextTick взаимодействует с переключением v-if и запросами DOM через ref?",
    "options": [
      "После переключения show=true новый узел существует только после сброса nextTick",
      "Новый элемент можно запросить сразу",
      "Запрос возвращает предыдущий узел до размонтирования",
      "nextTick создаёт элемент"
    ],
    "correctIndex": 0,
    "explanation": "Условное создание входит в ожидающий патч, поэтому синхронный querySelector его не находит до завершения сброса.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "Можно ли использовать nextTick вне компонентов (например, в композабле)?",
    "options": [
      "Нет, только в компонентах",
      "Да, это общий API планирования nextTick, не зависящий от экземпляров",
      "Только в onMounted",
      "Только в тестах"
    ],
    "correctIndex": 1,
    "explanation": "nextTick — утилита планирования уровня приложения, пригодная везде, где коду нужна контрольная точка после сброса.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "composables"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "Что возвращает nextTick, если передать колбэк, возвращающий значение?",
    "options": [
      "Колбэк игнорируется",
      "Всегда undefined (у формы с колбэком нет канала возврата)",
      "Возвращаемый промис разрешается результатом колбэка (при аналогичном использовании формы с промисом)",
      "Элемент DOM"
    ],
    "correctIndex": 2,
    "explanation": "Форма с промисом позволяет естественно строить цепочки nextTick().then; форма с колбэком просто планирует колбэк после сброса.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Почему тесты Vue Test Utils часто делают `await nextTick()` после trigger?",
    "options": [
      "Это ускоряет тесты",
      "Это заменяет утверждения",
      "Это монтирует заглушки",
      "Утверждения о DOM/состоянии нуждаются в том, чтобы поставленный в очередь после trigger сброс завершился"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронный рендеринг означает, что утверждения после взаимодействий должны ожидать сброса (по этой причине сам trigger возвращает промис).",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "testing"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "Ждёт ли nextTick эффектов наблюдателей после сброса, поставленных в очередь в том же цикле?",
    "options": [
      "Да, задачи после сброса входят в тот сброс, которого ждёт nextTick",
      "Никогда",
      "Только синхронных наблюдателей",
      "Только в режиме разработки"
    ],
    "correctIndex": 0,
    "explanation": "Наблюдатели после сброса выполняются в рамках того же сброса, поэтому продолжения nextTick видят и их эффекты в DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "watchers"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Что не так с активным ожиданием (циклом while) обновления DOM вместо nextTick?",
    "options": [
      "Всё в порядке",
      "Оно блокирует цикл событий, поэтому поставленный в очередь сброс никогда не выполнится",
      "Оно быстрее",
      "Оно принудительно включает синхронный рендеринг"
    ],
    "correctIndex": 1,
    "explanation": "Задачи рендеринга планируются как микрозадачи; блокировка цикла не даёт им выполниться, тогда как ожидание nextTick отдаёт управление, позволяя сбросу произойти.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Что делает именованный маршрут `router.push({ name: \"user\", params: { id: 7 } })`?",
    "options": [
      "Сопоставляет по имени компонента",
      "Перезагружает страницу",
      "Переходит к записи маршрута с именем user, строя её путь из params",
      "Устанавливает только query"
    ],
    "correctIndex": 2,
    "explanation": "Именованный переход находит запись по имени и подставляет params в шаблон её пути, избавляя от ручной сборки URL.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "В чём разница между `router.push` и `router.replace`?",
    "options": [
      "push перезагружает, replace нет",
      "replace только для query",
      "Оба добавляют записи",
      "push добавляет запись в историю (кнопка «Назад» возвращает); replace заменяет текущую запись"
    ],
    "correctIndex": 3,
    "explanation": "Семантика истории различается: push создаёт новую запись в стеке «назад», а replace перезаписывает текущую.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Что содержит `route.query` в отличие от `route.params`?",
    "options": [
      "params — сегменты шаблона пути; query — часть ?k=v, разобранная в строки/массивы",
      "Оба являются сегментами URL",
      "query — это хеш",
      "params — тело POST-запроса"
    ],
    "correctIndex": 0,
    "explanation": "Параметры пути берутся из шаблонов :param в пути, а значения query — из строки поиска URL.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Что предоставляет поле `meta` записи маршрута?",
    "options": [
      "Только HTML-теги meta",
      "Произвольные данные записи (requiresAuth, title), читаемые через route.meta в навигационных хуках",
      "Пропсы компонента",
      "CSS"
    ],
    "correctIndex": 1,
    "explanation": "meta — свободные метаданные записи, которые обычно проверяют в навигационных хуках для авторизации, вёрстки и заголовка.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Что может делать хук beforeEach помимо разрешения/блокировки?",
    "options": [
      "Только логировать",
      "Перезагружать автоматически",
      "Вернуть false для отмены, локацию маршрута для перенаправления или ничего/true для продолжения",
      "Монтировать компоненты"
    ],
    "correctIndex": 2,
    "explanation": "Возвращаемые значения хука управляют навигацией: false отменяет, локация перенаправляет, undefined/true продолжает.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Что делает `props: true` в записи маршрута?",
    "options": [
      "Передаёт все пропсы",
      "Требует TypeScript",
      "Включает SSR",
      "Сопоставляет параметры маршрута с пропсами компонента"
    ],
    "correctIndex": 3,
    "explanation": "При props:true совпавшие параметры становятся пропсами компонента, что избавляет от useRoute() в компоненте страницы.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "props"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "Для чего используется вложенный (дочерний) маршрут?",
    "options": [
      "Для рендеринга дочерних представлений во вложенном <router-view> родительского компонента с объединёнными путями",
      "Для дублирования маршрутов",
      "Для запасных перенаправлений",
      "Для разбора query"
    ],
    "correctIndex": 0,
    "explanation": "Дочерние компоненты рендерятся во внутренний router-view родителя и наследуют префикс его пути, структурируя вёрстку.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Что делает шаблон-«лови всё» `:pathMatch(.*)*`?",
    "options": [
      "Ничего не сопоставляет",
      "Захватывает любой иначе не сопоставленный путь для маршрута 404",
      "Сопоставляет только корень",
      "Проверяет параметры"
    ],
    "correctIndex": 1,
    "explanation": "Запись с параметром-«лови всё», размещённая последней, обрабатывает неизвестные URL, обычно рендеря представление NotFound.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Как реактивно прочитать текущий fullPath в компоненте?",
    "options": [
      "route.fullPath один раз в setup",
      "Только опросом window.location",
      "Объект маршрута из useRoute() реактивен; watch/computed по route.fullPath обновляются",
      "Роутер не испускает изменений"
    ],
    "correctIndex": 2,
    "explanation": "Объект маршрута из useRoute реактивен, поэтому вычисляемые свойства и наблюдатели по его полям отслеживают навигацию.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "reactivity"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Что предоставляет аргумент savedPosition у `scrollBehavior`?",
    "options": [
      "Объект query",
      "Новые параметры маршрута",
      "Элемент DOM",
      "Данные восстановления прокрутки для назад/вперёд (позиция в истории); возврат false оставляет поведение браузера отключённым"
    ],
    "correctIndex": 3,
    "explanation": "При навигации по истории Vue Router передаёт savedPosition, чтобы приложение могло восстановить прокрутку вместо сброса в начало.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Что возвращает функция setup в `defineStore(\"id\", () => {...})` (setup-хранилище)?",
    "options": [
      "Возвращённые refs/reactive состояния, геттеры (вычисляемые свойства) и действия становятся интерфейсом хранилища",
      "Только действия",
      "Элементы DOM",
      "Записи маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Setup-хранилища предоставляют всё, что вернёт setup: refs становятся состоянием, вычисляемые свойства — геттерами, функции — действиями.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Что сохраняет `storeToRefs(store)` из того, что теряется при деструктуризации?",
    "options": [
      "Ничего",
      "Реактивность состояния и геттеров при деструктуризации",
      "Привязки действий",
      "SSR"
    ],
    "correctIndex": 1,
    "explanation": "storeToRefs преобразует состояние и геттеры в refs, чтобы деструктурированные привязки оставались реактивными; действия же следует деструктурировать напрямую (они привязаны).",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Что происходит, когда два компонента используют один и тот же id хранилища Pinia?",
    "options": [
      "Появляются два независимых хранилища",
      "Ошибка при втором использовании",
      "Они разделяют один экземпляр хранилища (синглтон на pinia/приложение)",
      "Каждый получает копию при монтировании"
    ],
    "correctIndex": 2,
    "explanation": "Хранилища Pinia являются синглтонами на id в пределах приложения, поэтому компоненты разделяют один и тот же реактивный объект состояния.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Что делает `$reset()` в options-хранилище?",
    "options": [
      "Очищает localStorage",
      "Удаляет геттеры",
      "Снимает регистрацию хранилища",
      "Восстанавливает состояние к начальным значениям, повторно выполняя state()"
    ],
    "correctIndex": 3,
    "explanation": "$reset повторно инициализирует состояние options-хранилища значениями по умолчанию из state(), что удобно при выходе из системы и изоляции тестов.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Что отслеживает подписка через `store.$subscribe(cb)`?",
    "options": [
      "Мутации состояния (с опциями вроде detached/shared)",
      "Изменения маршрута",
      "Клики по DOM",
      "События сборки"
    ],
    "correctIndex": 0,
    "explanation": "Колбэки $subscribe срабатывают на мутации состояния вместе с их дескриптором, подобно наблюдателям, ограниченным хранилищем.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "watchers"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Как плагин Pinia расширяет хранилища?",
    "options": [
      "Никак",
      "pinia.use(({store}) => {...}) может добавлять свойства/действия/подписки в каждое хранилище",
      "Плагины — это маршруты",
      "Плагины использует только devtools"
    ],
    "correctIndex": 1,
    "explanation": "Плагины перехватывают создание хранилищ, чтобы дополнять их (сохранение, логирование), не редактируя каждое определение.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Чем `$patch` с функцией отличается от объектной формы?",
    "options": [
      "Ничем",
      "Требует действий",
      "Получает черновое состояние и может изменять вложенные поля, затем применяется как один патч",
      "Клонирует в исходный объект"
    ],
    "correctIndex": 2,
    "explanation": "Патч-функция даёт изменяемый черновик для вложенных правок, но всё равно уведомляет подписчиков один раз за патч.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Куда нужно установить `createPinia()`?",
    "options": [
      "В каждый компонент",
      "В localStorage",
      "Только в роутер",
      "В приложение через app.use(pinia) до использования хранилищ в компонентах"
    ],
    "correctIndex": 3,
    "explanation": "Экземпляр pinia предоставляет приложению область хранилищ; вызовы useStore разрешаются через установленную (или активную) pinia.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Какова роль действий Pinia в отношении `this`?",
    "options": [
      "Действия — методы, привязанные к хранилищу, поэтому this ссылается на состояние/геттеры/другие действия хранилища",
      "Действия не могут использовать this",
      "Действия — отсоединённые обычные функции",
      "This — это компонент"
    ],
    "correctIndex": 0,
    "explanation": "Действия хранилища выполняются с this, привязанным к хранилищу, что позволяет обновлять разные поля внутри действия как в методе объекта хранилища.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Как Pinia интегрируется с Vue Devtools?",
    "options": [
      "Никак",
      "Хранилища появляются в Devtools с просмотром состояния и функциями путешествия во времени/снимков при использовании плагина/настройки devtools",
      "Devtools заменяет Pinia",
      "Только в тестах"
    ],
    "correctIndex": 1,
    "explanation": "Pinia регистрирует свои хранилища в Vue Devtools, чтобы состояние, геттеры и действия можно было просматривать и изменять во время разработки.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "devtools"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Что дерево компонентов Vue Devtools показывает для выбранного компонента?",
    "options": [
      "Только его HTML",
      "Правила CSS",
      "Пропсы, emits/события, внедрённые значения, состояние setup и иерархию отрендеренного DOM",
      "Таблицу маршрутов"
    ],
    "correctIndex": 2,
    "explanation": "Выбор узла дерева раскрывает его реактивное состояние, состояние пропсов и внедрённых значений, потому что Devtools читает данные живого экземпляра.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Почему для Devtools нужны dev-сборка или хук devtools?",
    "options": [
      "В продакшене он встраивается",
      "Его поддерживает только Chrome",
      "Ему нужен интернет",
      "Devtools подключается к __VUE_DEVTOOLS_GLOBAL_HOOK__, который предоставляют dev-сборки; продакшен-приложения не регистрируют такую же интроспекцию"
    ],
    "correctIndex": 3,
    "explanation": "Расширение общается через глобальный хук, устанавливаемый dev-сборками Vue, поэтому инспекция и редактирование — возможность для разработки.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Что можно редактировать вживую в панели состояния Devtools?",
    "options": [
      "Локальные значения ref/reactive выбранного компонента, сразу отражающиеся в приложении",
      "Собранные ассеты",
      "Исходные файлы на диске",
      "Историю Git"
    ],
    "correctIndex": 0,
    "explanation": "Devtools может записывать обратно в состояние экземпляра, превращая работающее приложение в живую лабораторию значений.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Что записывает таймлайн Devtools?",
    "options": [
      "Только сетевые запросы",
      "События компонентов, мутации Pinia, навигацию роутера и пользовательские записи с таймингом во время сессии",
      "Отчёты о покрытии",
      "Шаги сборки"
    ],
    "correctIndex": 1,
    "explanation": "Слои таймлайна фиксируют события уровня фреймворка во времени, сопоставляя рендеры, хранилища и навигацию в процессе разработки.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Как Devtools находит компонент по DOM страницы?",
    "options": [
      "По CSS-классу",
      "Угадывая имя файла",
      "Режим выбора элемента подсвечивает экземпляр компонента, владеющий наведённым DOM",
      "Только через поле поиска"
    ],
    "correctIndex": 2,
    "explanation": "Выбор элемента сопоставляет узлы DOM их экземплярам компонентов, связывая отрендеренный результат с идентичностью исходного компонента.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Что Devtools показывает для порождаемых компонентом событий?",
    "options": [
      "Ничего",
      "Предупреждения сборки",
      "Только нативные события DOM",
      "Имена порождённых событий и полезные нагрузки в инспекторе компонента или на таймлайне"
    ],
    "correctIndex": 3,
    "explanation": "Вкладка событий перечисляет пользовательские emits с полезными нагрузками, позволяя проверять связь от дочернего компонента к родительскому без логирования в консоль.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Как Devtools помогает диагностировать неожиданный повторный рендер?",
    "options": [
      "Отслеживание производительности и рендеров вместе с инспекцией компонентов показывает причины обновлений в процессе разработки",
      "Никак не помогает",
      "Оно автоматически исправляет рендеры",
      "Только таймлайн в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Инспекция рендеров и производительности показывает, какие компоненты обновились и почему, дополняя отладку через onRenderTriggered.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Какое условие, помимо расширения, помогает Devtools подключиться к приложению Vue на Vite?",
    "options": [
      "История на хешах",
      "Приложение должно работать на сборке Vue с включёнными devtools (по умолчанию в dev), а расширение или автономная версия должны подключиться",
      "Отключённый SSR",
      "Обязательный TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "Dev-сборки предоставляют нужный Devtools хук; продакшен-сборки убирают инструментацию, поэтому обычная цель — dev-серверы.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vite"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Что происходит при редактировании значения пропса в Devtools?",
    "options": [
      "Исходник родителя меняется навсегда",
      "SFC перекомпилируется",
      "Значение локально переопределяется для инспекции до следующего рендера родителя (пропсы остаются собственностью родителя)",
      "Обновляются все экземпляры"
    ],
    "correctIndex": 2,
    "explanation": "Devtools записывает в представление живого экземпляра для отладки; родитель остаётся владельцем и перезапишет значение при следующем обновлении.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "Какую диагностику даёт Devtools для компонента, кэшированного KeepAlive?",
    "options": [
      "Никакой",
      "Он телепортируется",
      "Он удаляется из дерева",
      "Его можно выбрать в деактивированном состоянии, увидев сохранённое состояние и статус «активирован/деактивирован»"
    ],
    "correctIndex": 3,
    "explanation": "Кэшированные экземпляры остаются доступными для инспекции в Devtools, что позволяет проверить сохранение состояния между деактивациями.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "keep-alive"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Что делает `shallowMount` по сравнению с `mount` в Vue Test Utils?",
    "options": [
      "По умолчанию подменяет дочерние компоненты заглушками, сосредоточиваясь на тестируемом компоненте",
      "Монтирует без DOM",
      "Работает только на сервере",
      "Пропускает setup"
    ],
    "correctIndex": 0,
    "explanation": "Поверхностный рендеринг заменяет дочерние компоненты заглушками, поэтому тесты изолируют собственный шаблон и логику юнита от потомков.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Что возвращает `wrapper.find(\".msg\")`, если ни один элемент не совпадает?",
    "options": [
      "null",
      "ErrorWrapper/DOMWrapper, представляющий «не найдено» и выбрасывающий ошибку при многих обращениях (exists() возвращает false)",
      "undefined, который молча можно использовать",
      "Корневую обёртку"
    ],
    "correctIndex": 1,
    "explanation": "find возвращает обёртку даже при промахе; exists() — безопасная проверка перед утверждениями о тексте или атрибутах.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Что возвращает `wrapper.emitted(\"save\")` в Vue Test Utils?",
    "options": [
      "Только последнюю полезную нагрузку",
      "Логическое значение",
      "Массив массивов полезных нагрузок для каждого emit save (или undefined, если их не было)",
      "Узлы DOM"
    ],
    "correctIndex": 2,
    "explanation": "emitted(event) собирает массивы аргументов каждого emit, позволяя тестам точно проверять количество и полезные нагрузки.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "emits"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Что настраивает `mount(Component, { props: {...} })`?",
    "options": [
      "Глобальный CSS",
      "Роутер",
      "Только слоты",
      "Пропсы, переданные корневому компоненту так, как если бы его отрендерил родитель"
    ],
    "correctIndex": 3,
    "explanation": "Опции монтирования повторяют рендеринг из родителя: можно передать пропсы, слоты, заглушки, глобальные плагины и provide.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Почему в тестах нужно ждать `wrapper.trigger(\"click\")` через await?",
    "options": [
      "Он возвращает промис, который разрешается после сброса nextTick во Vue, поэтому утверждения видят обновлённый DOM",
      "trigger синхронизирует только DOM",
      "Он ждёт сеть",
      "Он монтирует ленивые компоненты"
    ],
    "correctIndex": 0,
    "explanation": "Vue обновляется асинхронно после событий; await для trigger/setValue синхронизирует утверждения со сброшенным рендером.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "nextTick"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Что делает указание `global.plugins: [pinia]` в опциях монтирования?",
    "options": [
      "Ничего",
      "Устанавливает Pinia (или любой плагин) для смонтированного дерева, как app.use",
      "Добавляет CSS",
      "Подменяет дочерние компоненты заглушками"
    ],
    "correctIndex": 1,
    "explanation": "Глобальные плагины и provide при монтировании воспроизводят настройку уровня приложения, поэтому компоненты, зависящие от inject или хранилища, рендерятся в тестах.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "pinia"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Какова роль `wrapper.vm` в Vue Test Utils?",
    "options": [
      "Это DOM-элемент",
      "Он задаёт пропсы",
      "Он открывает экземпляр компонента для утверждений о состоянии и методах",
      "Это роутер"
    ],
    "correctIndex": 2,
    "explanation": "vm даёт доступ к состоянию setup и методам через прокси экземпляра, что полезно, когда утверждений по DOM недостаточно.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Как тестируются слоты, переданные родителем, с помощью опций монтирования?",
    "options": [
      "Никак",
      "Слоты всегда заменяются заглушками",
      "Только через редактирование DOM",
      "Передать `slots: { default: \"<p>hi</p>\" }` (или функции) в опциях монтирования"
    ],
    "correctIndex": 3,
    "explanation": "Опция slots при монтировании рендерит родительский контент как есть, проверяя резервный контент и слоты с ограниченной областью видимости со стороны родителя.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "slots"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Что имитирует `wrapper.setProps({ count: 2 })`?",
    "options": [
      "Повторный рендер корня родителем с новыми значениями пропсов",
      "Ввод в поле ввода",
      "Внутреннюю мутацию",
      "Teleport"
    ],
    "correctIndex": 0,
    "explanation": "setProps обновляет пропсы корня так, как это сделал бы родитель, затем сбрасывает очередь, позволяя проверять изменения пропсов.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Почему в тестах компонентов предпочтительнее искать по стабильным test id/data-testid, а не по структуре CSS?",
    "options": [
      "CSS-запросы запрещены",
      "Устойчивые селекторы переживают рефакторинг разметки, по-прежнему нацеливаясь на отрендеренный результат",
      "Test id отображаются визуально",
      "Они обходят реактивность"
    ],
    "correctIndex": 1,
    "explanation": "Семантические запросы и запросы по test id отвязывают тесты от случайной структуры, уменьшая хрупкие падения после чистки шаблона.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Что должно совпадать между HTML с сервера и начальным рендером клиента для успешной гидратации?",
    "options": [
      "Ничего",
      "Метки времени могут свободно различаться",
      "Структура и текст должны совпадать с выводом сервера, иначе Vue предупреждает и при несовпадениях откатывается к рендерингу на клиенте",
      "Должен совпадать только корневой тег"
    ],
    "correctIndex": 2,
    "explanation": "Гидратация принимает серверный DOM, полагая, что вывод идентичен; расхождения (время, случайные значения) вызывают предупреждения о несовпадении и повторный рендер затронутых узлов.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Что создаёт `renderToString`?",
    "options": [
      "Клиентский бандл",
      "Экземпляр приложения Vue",
      "Только JSON-полезную нагрузку",
      "HTML-строку отрендеренного на сервере приложения"
    ],
    "correctIndex": 3,
    "explanation": "renderToString обходит SSR-приложение на сервере и сериализует его отрендеренный HTML для ответа.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Почему SSR-приложения должны использовать `createSSRApp` вместо `createApp` для гидратации?",
    "options": [
      "createSSRApp помечает приложение для монтирования с поддержкой гидратации вместо свежего рендера на клиенте",
      "createApp не умеет рендерить",
      "SSR запрещает setup",
      "Разница только в бандлере"
    ],
    "correctIndex": 0,
    "explanation": "Фабрика, учитывающая SSR, настраивает поведение гидратации, чтобы клиент присоединялся к серверному DOM, а не заменял его.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Какое состояние нужно сериализовать для гидратации на клиенте после получения данных на сервере?",
    "options": [
      "Никакое, клиент всегда запрашивает заново",
      "Полученное состояние, переданное (например, window.__INITIAL_STATE__/payload), чтобы клиент отрендерил идентичный контент без мигания повторного запроса",
      "Только маршруты",
      "Только CSS"
    ],
    "correctIndex": 1,
    "explanation": "Данные, полученные на сервере, встраиваются в полезную нагрузку, чтобы гидратация отрендерила те же значения, что использовал сервер.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Что происходит с хуками жизненного цикла при SSR-рендере?",
    "options": [
      "Запускаются все, включая mounted",
      "Ни один не запускается",
      "Setup/created выполняются на сервере; DOM-хуки mounted/unmounted на сервере не выполняются",
      "Выполняется исключительно только onServerPrefetch"
    ],
    "correctIndex": 2,
    "explanation": "На сервере нет DOM для монтирования, поэтому хуки вроде mounted выполняются только на клиенте, а логика setup работает ради сериализации.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "Для чего используется `onServerPrefetch` в SSR?",
    "options": [
      "Клиентская маршрутизация",
      "Обработка событий",
      "Измерение DOM",
      "Ожидание асинхронных данных в setup, чтобы они были готовы до сериализации"
    ],
    "correctIndex": 3,
    "explanation": "onServerPrefetch регистрирует промисы, которые Vue ждёт во время renderToString, гарантируя, что полученные данные попадут в серверный HTML.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Какие API, доступные только на клиенте, нужно защищать в универсальных (SSR) компонентах?",
    "options": [
      "Доступ к window/document/localStorage нужно защищать (только на клиенте или в onMounted), чтобы избежать падений на сервере",
      "Никакие",
      "Refs",
      "Вычисляемые свойства"
    ],
    "correctIndex": 0,
    "explanation": "Универсальный setup выполняется на сервере, где глобальных объектов браузера нет; защищайте такой доступ или откладывайте его.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Что улучшает потоковый рендеринг (`renderToPipeableStream`/`renderToReadableStream`) по сравнению с renderToString?",
    "options": [
      "Ничего",
      "Отправляет HTML постепенно по мере разрешения границ Suspense (TTFB и первая отрисовка раньше)",
      "Меньше гидратации",
      "Сервер не нужен"
    ],
    "correctIndex": 1,
    "explanation": "Потоковая передача сбрасывает готовые разделы раньше, поэтому медленные асинхронные разделы не блокируют ответ с целым документом.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Почему каждый SSR-запрос должен использовать новый экземпляр app/router/store?",
    "options": [
      "Только ради производительности",
      "Vue требует одно глобальное приложение",
      "Общие синглтоны перенесли бы состояние одного пользователя в другой запрос; экземпляры на каждый запрос изолируют их",
      "Этого требует гидратация"
    ],
    "correctIndex": 2,
    "explanation": "Серверы долгоживущие и обрабатывают запросы одновременно; приложения, создаваемые фабрикой на каждый запрос, предотвращают загрязнение состояния между запросами.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "pinia"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "В чём риск несовпадения при гидратации, если рендерить `Date.now()` в SSR-шаблонах?",
    "options": [
      "Нет риска",
      "Только в devtools",
      "Он вырезается",
      "Значения на сервере и клиенте различаются на миллисекунды или секунды, вызывая предупреждения о несовпадении и повторный рендер на клиенте"
    ],
    "correctIndex": 3,
    "explanation": "Основанный на времени вывод расходится между серверным рендером и гидратацией на клиенте, если его не зафиксировать или не сериализовать, — классический источник несовпадений.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Что маршрутизация Nuxt на основе файлов делает с `pages/users/[id].vue`?",
    "options": [
      "Автоматически генерирует маршрут /users/:id",
      "Игнорирует",
      "Создаёт только компонент",
      "Требует ручного router.addRoute"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt сканирует pages/ и сопоставляет сегменты в скобках динамическим параметрам, автоматически настраивая соглашения рендеринга router-view.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Что `useFetch` призван обрабатывать сверх обычного fetch в Nuxt?",
    "options": [
      "Ничего не кэширует",
      "Загрузку данных с учётом SSR: передачу полезной нагрузки, дедупликацию/обновление по ключу и повторное использование при гидратации",
      "События DOM",
      "Маршрутизацию"
    ],
    "correctIndex": 1,
    "explanation": "useFetch выполняется на сервере (или клиенте) с полезной нагрузкой Nuxt, поэтому данные SSR переиспользуются при гидратации, а не запрашиваются заново.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Что предоставляет `useState` в Nuxt?",
    "options": [
      "Только локальный ref компонента",
      "Состояние маршрутизатора",
      "Безопасное для SSR общее состояние, сериализованное с сервера на клиент",
      "Переменные CSS"
    ],
    "correctIndex": 2,
    "explanation": "useState создаёт реактивное состояние, значение которого передаётся вместе с полезной нагрузкой, сохраняя идентичность рендеринга сервера и клиента.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Что делает `navigateTo(\"/login\")` в Nuxt?",
    "options": [
      "Перезагружает браузер",
      "Монтирует макет",
      "Устанавливает состояние",
      "Программную навигацию, заменяющую ручной router.push в коде страницы/контекста"
    ],
    "correctIndex": 3,
    "explanation": "navigateTo — универсальный помощник навигации Nuxt, который можно использовать в setup/middleware; он обрабатывает редиректы и внешние URL там, где это разрешено.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Для чего нужны макеты Nuxt?",
    "options": [
      "Постоянные оболочки (шапка/подвал), оборачивающие страницы через <NuxtLayout> / файл макета по умолчанию",
      "CSS-фреймворки",
      "Определения хранилищ",
      "Только защиты маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Файлы макетов в layouts/ оборачивают содержимое страниц, чтобы общий каркас сохранялся между переходами.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Что обычно содержит `app.vue` в Nuxt?",
    "options": [
      "Только CSS",
      "Корневую оболочку с <NuxtPage/> (и при необходимости макетом), где рендерятся страницы маршрутов",
      "Ручное определение маршрутизатора",
      "Только создание хранилища"
    ],
    "correctIndex": 1,
    "explanation": "app.vue — корень приложения; NuxtPage подставляет в него совпавшую страницу вместо ручной настройки router-view.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Что предоставляет автоимпорт Nuxt?",
    "options": [
      "Ничего",
      "Глобальный CSS",
      "Общие API Vue/Nuxt (ref, computed, useFetch, navigateTo) без явных импортов в коде приложения",
      "Автоматические тесты"
    ],
    "correctIndex": 2,
    "explanation": "Автоимпорты регистрируют композаблы/утилиты фреймворка, поэтому в каталогах приложения Nuxt можно не писать импорты вручную.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Что создаёт файл `server/api/hello.get.ts` в Nuxt?",
    "options": [
      "Маршрут страницы",
      "Промежуточный обработчик",
      "Компонент",
      "API-эндпоинт сервера Nitro по адресу /api/hello, обрабатывающий GET"
    ],
    "correctIndex": 3,
    "explanation": "Файлы server/api становятся полнофункциональными API-маршрутами, которые Nitro обслуживает вместе с фронтендом Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Что делает рендеринг Nuxt универсальным?",
    "options": [
      "Страницы рендерятся на сервере (SSR/пререндеринг/гибридный режим в зависимости от конфигурации маршрута), затем гидратируются на клиенте",
      "Только клиент",
      "JavaScript не отправляется",
      "Только статическая генерация"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt по умолчанию рендерит приложения Vue на сервере (настраивается для каждого маршрута как SPA/пререндеринг), затем гидратирует их в браузере.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Что делает промежуточное ПО маршрутов в Nuxt?",
    "options": [
      "Стилизует страницы",
      "Выполняет логику защит/макетов перед навигацией (аутентификация, редиректы) в соответствии с регистрацией маршрута/промежуточного ПО",
      "Загружает CSS",
      "Компилирует SFC"
    ],
    "correctIndex": 1,
    "explanation": "Промежуточное ПО встраивается в жизненный цикл навигации для сквозных решений, например редиректов аутентификации до рендеринга страницы.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Что дев-сервер Vite отдаёт для импортов Vue SFC «из коробки» с плагином Vue?",
    "options": [
      "Сырой текст .vue в браузер",
      "Собранный единый файл",
      "Преобразованные JS-модули, скомпилированные из блоков SFC по запросу",
      "Только HTML сервера"
    ],
    "correctIndex": 2,
    "explanation": "Плагин Vue разделяет блоки script/template/style SFC и отдаёт скомпилированный ESM, что позволяет в режиме разработки использовать нативную загрузку модулей в браузере.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Что `import.meta.env.PROD` сообщает клиентскому коду в сборке Vite?",
    "options": [
      "Существует ли путь",
      "Статус SSR",
      "Только окружение Node",
      "Является ли текущий режим продакшен-сборкой (true) или разработкой (false)"
    ],
    "correctIndex": 3,
    "explanation": "Встроенные флаги import.meta.env (DEV/PROD/MODE/SSR) статически подставляются в зависимости от режима/сборки, что позволяет писать ветки, удобные для удаления мёртвого кода.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Почему переменные окружения Vite, доступные клиенту, должны начинаться с `VITE_`?",
    "options": [
      "Vite отдаёт клиентскому коду только переменные с префиксом, защищая произвольные секреты от утечки в бандл",
      "Это лишь соглашение",
      "Vue требует префикс",
      "Только .env.local"
    ],
    "correctIndex": 0,
    "explanation": "Префикс работает как белый список: переменные без префикса остаются на сервере, а с префиксом встраиваются в import.meta.env для браузера.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Что предварительная сборка зависимостей Vite (esbuild) улучшает в режиме разработки?",
    "options": [
      "Размер продакшен-сборки",
      "Запуск разработки: сторонние зависимости отдаются предварительно собранными как ESM вместо сотен сырых запросов",
      "Проверку типов",
      "Корректность SSR"
    ],
    "correctIndex": 1,
    "explanation": "Предварительная сборка один раз преобразует зависимости CJS/UMD в ESM для браузера, избегая цепочек мелких запросов модулей во время разработки.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Что `vite build` выводит по умолчанию?",
    "options": [
      "Только исходники с картами исходного кода",
      "Сервер Node",
      "Оптимизированные статические ресурсы в dist/ (JS/CSS с хэшами), готовые к развёртыванию",
      "Только SSR-бандл"
    ],
    "correctIndex": 2,
    "explanation": "Продакшен-сборка выдаёт минифицированные, разделённые на чанки статические файлы, хэши которых сбрасывают кэш; преобразования дев-сервера при этом не используются.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Для чего используется разделение кода в сборках Vite/Rollup?",
    "options": [
      "Дублирование кода",
      "HMR",
      "Только SSR",
      "Разделение ленивых импортов маршрутов/компонентов на отдельные чанки, загружаемые по требованию"
    ],
    "correctIndex": 3,
    "explanation": "Границы динамического импорта становятся чанками, поэтому при начальной загрузке подгружается только входная оболочка, а функциональность загружается при переходе к ней.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "vue-router"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "На что влияет конфигурация `base` в Vite в URL собранных ресурсов при развёртывании по подпути?",
    "options": [
      "URL ресурсов/индекса получают правильный префикс для развёртывания по адресу /repo/ вместо корня домена",
      "Ни на что",
      "Только на SSR",
      "Порт дев-сервера"
    ],
    "correctIndex": 0,
    "explanation": "base переписывает выдаваемые ссылки, чтобы ресурсы по подпутям сайта проекта находились без ошибок 404.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Что добавляют плагины Vite сверх плагина Vue?",
    "options": [
      "Только переименование CSS",
      "Хуки преобразования/загрузки/отдачи для ресурсов, окружения, PWA, изображений и т. д. в цепочках разработки и сборки",
      "Возможности Vue во время выполнения",
      "Только типобезопасность"
    ],
    "correctIndex": 1,
    "explanation": "API плагинов перехватывает загрузку/преобразование модулей как в режиме разработки, так и в сборке Rollup, обобщая такие инструменты, как поддержка Vue SFC.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Почему Vite использует нативный ESM в режиме разработки вместо того, чтобы собирать всё в бандл?",
    "options": [
      "Требование браузера",
      "Меньшие продакшен-бандлы",
      "ESM без бандла + HMR дают почти мгновенный холодный старт и обновления по модулям без ожидания сборки",
      "SSR"
    ],
    "correctIndex": 2,
    "explanation": "Прямая отдача преобразованных модулей позволяет браузеру импортировать граф нативно; через HMR перезагружаются только изменённые модули.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Что делает `vite preview`?",
    "options": [
      "Запускает дев-сервер",
      "Запускает тесты",
      "Собирает заново",
      "Локально отдаёт продакшен-каталог dist/, чтобы проверить, что собранный артефакт ведёт себя как при развёртывании"
    ],
    "correctIndex": 3,
    "explanation": "Режим предпросмотра размещает реальный результат сборки, выявляя проблемы с базовым путём/ресурсами, которые маскирует отдача через дев-сервер.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "Что делает статический подъём компилятора для полностью статического поддерева?",
    "options": [
      "Выносит создание vnode из функции рендеринга, чтобы оно происходило один раз и переиспользовалось",
      "Удаляет его",
      "Рендерит его на сервере",
      "Делает его реактивным"
    ],
    "correctIndex": 0,
    "explanation": "Поднятые статические vnode позволяют не создавать одинаковые узлы заново при каждом рендеринге, экономя выделение памяти и работу по обновлению для неизменяемой разметки.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "Что пропускает `v-memo`, когда его массив зависимостей не изменился?",
    "options": [
      "Монтирование самого себя",
      "Обновление мемоизированного поддерева (переиспользуя предыдущий vnode), даже если родитель рендерится заново",
      "Реактивность Vue полностью",
      "Применение CSS"
    ],
    "correctIndex": 1,
    "explanation": "v-memo кэширует поддерево по зависимостям; при неизменных зависимостях используется старое дерево vnode, и дорогое обновление поддерева пропускается.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "Когда `shallowRef` предпочтительнее глубокого `ref` для большого списка?",
    "options": [
      "Никогда",
      "Только для примитивов",
      "Когда обновления заменяют ссылку на весь массив, а не мутируют элементы, что избегает затрат глубокого проксирования при каждом вложенном чтении",
      "Только для SSR"
    ],
    "correctIndex": 2,
    "explanation": "Поверхностные контейнеры пропускают глубокое проксирование, что идеально подходит для паттернов неизменяемой замены данных, распространённых при больших наборах данных.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "Что удаляет отсечение неиспользуемого кода в сборке Vue?",
    "options": [
      "Компоненты",
      "Только типы",
      "CSS",
      "Неиспользуемые экспорты/мёртвый код из бандла фреймворка, когда импорты именованы и минифицированы правильно"
    ],
    "correctIndex": 3,
    "explanation": "Именованные импорты ESM позволяют Rollup отбрасывать неиспользуемые API Vue, уменьшая отправляемый JS по сравнению с импортом целых библиотек целиком.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "vite"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "Зачем помечать крупные сторонние экземпляры через `markRaw` в реактивном состоянии?",
    "options": [
      "Чтобы Vue не проксировал объекты, которым не нужна реактивность и которые могут сломаться под прокси",
      "Чтобы их стилизовать",
      "Чтобы их сериализовать",
      "Только чтобы быстрее гидратировать"
    ],
    "correctIndex": 0,
    "explanation": "Экземпляры классов/библиотеки часто рассчитывают на идентичность/поведение this, которое нарушают прокси; markRaw оставляет их нетронутыми, пока контейнер остаётся реактивным.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Как ленивая загрузка асинхронных компонентов улучшает воспринимаемую производительность?",
    "options": [
      "Она удаляет JS",
      "Откладывает тяжёлый код компонента до перехода/показа, уменьшая начальный бандл и время разбора/выполнения",
      "Она кэширует DOM",
      "Она отключает гидратацию"
    ],
    "correctIndex": 1,
    "explanation": "defineAsyncComponent/динамический импорт выносят редко посещаемые представления из начальной полезной нагрузки.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "В чём компромисс по затратам при кэшировании множества представлений через KeepAlive?",
    "options": [
      "Затрат нет",
      "Навигация всегда медленнее",
      "Память удерживается для припаркованных экземпляров/DOM в обмен на мгновенный возврат с сохранённым состоянием",
      "Поломка SSR"
    ],
    "correctIndex": 2,
    "explanation": "Кэширование сохраняет экземпляры за счёт памяти; max/include ограничивают этот компромисс теми представлениями, которые стоит оставлять.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "keep-alive"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "Почему стоит избегать дорогостоящей логики прямо в выражениях шаблона?",
    "options": [
      "Шаблоны запрещают функции",
      "Это ломает ключи",
      "Это блокирует SSR",
      "Она выполняется заново при каждом рендеринге; перенесите её в вычисляемое свойство для кэширования по зависимостям"
    ],
    "correctIndex": 3,
    "explanation": "Выражения рендеринга выполняются при каждом обновлении; вычисляемое свойство кэширует производные значения и пересчитывается только при изменении зависимостей.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "computed"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "Что примерно делает оптимизация флагов обновления / блоков в рендерерах Vue 3?",
    "options": [
      "Отслеживает динамические узлы/пропсы, чтобы обновления затрагивали только изменённые части, а не обходили всё дерево",
      "Отключает сравнение узлов",
      "Только SSR",
      "Удаление виртуального DOM в режиме разработки"
    ],
    "correctIndex": 0,
    "explanation": "Скомпилированные блоки записывают динамических потомков, позволяя Vue пропускать статические поддеревья при обновлениях, что лежит в основе скорости Vue 3.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "Когда огромный список стоит виртуализировать вместо рендеринга всех строк?",
    "options": [
      "Всегда для списков длиннее 3",
      "Когда доминирует стоимость количества строк/вёрстки, и рендерятся только строки видимого окна",
      "Никогда в Vue",
      "Только SSR"
    ],
    "correctIndex": 1,
    "explanation": "Количество узлов DOM определяет стоимость вёрстки; оконный подход ограничивает число смонтированных строк при прокрутке тысяч элементов.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "v-for"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> import Badge from \"./Badge.vue\" </script> <template><badge>New</badge></template> ```",
    "options": [
      "<badge>New</badge> как неизвестный нативный элемент, а не компонент Badge",
      "Ошибка, потому что badge написан строчными буквами",
      "Компонент Badge, отображающий содержимое своего слота New",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "В шаблонах Vue имя badge, записанное строчными буквами через дефис, сопоставляется с импортированным компонентом Badge, поэтому компонент рендерится.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "<script setup> определяет ref name со значением \"Ada\" и рендерит\n\n```\n<UserCard /><UserCard />\n```\n\nгде UserCard показывает собственный локальный счётчик, начинающийся с 0. После одного клика по счётчику первой карточки что покажут карточки?",
    "options": [
      "1, 1",
      "Обе сбрасываются в ошибку",
      "0, 1",
      "1, 0"
    ],
    "correctIndex": 3,
    "explanation": "У каждого экземпляра собственное локальное состояние, поэтому после инкремента в первой карточке вторая остаётся на начальном 0.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "reactivity"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> const current = \"div\" </script> <template><component :is=\"current\" class=\"box\">Hi</component></template> ```",
    "options": [
      "<div class=\"box\">Hi</div>",
      "Компонент с именем div",
      "Ничего, потому что is требует компонент",
      "<component class=\"box\">Hi</component>"
    ],
    "correctIndex": 0,
    "explanation": "Динамический компонент со строковым именем тега рендерит этот нативный элемент и передаёт ему class и содержимое слота.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "Дочерний компонент [HookList] с несколькими корнями имеет два корня <header/> и <main/>. Родитель рендерит\n\n```\n<HookList class=\"wide\" id=\"top\" />.\n```\n\nчто покажет DOM дочернего компонента?",
    "options": [
      "class и id только на header (первый корень)",
      "Оба корня получают class=\"wide\" и id=\"top\" при сквозной передаче атрибутов",
      "Атрибуты отбрасываются с предупреждением",
      "Атрибуты становятся пропсами с именами class и id"
    ],
    "correctIndex": 1,
    "explanation": "Компоненты с несколькими корнями наследуют сквозные атрибуты на каждом корневом элементе, в отличие от случая с единственным корнем.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "Корень дочернего компонента — <button>Go</button>, он не объявляет emits. Родитель:\n\n```\n<Child @click=\"n++\" />\n```\n\nпри n=0. После одного клика по кнопке что отрендерит родитель?",
    "options": [
      "0 (обработчик проглочен)",
      "Ошибка только в режиме разработки",
      "1 (срабатывает сквозной обработчик на корневой кнопке)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Необъявленный click передаётся сквозным образом на единственную корневую кнопку, поэтому обработчик родителя срабатывает.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "emits"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> import { ref } from \"vue\" import PanelA from \"./PanelA.vue\" const view = ref(PanelA) </script> <template><component :is=\"view\" /></template> ```",
    "options": [
      "Ошибка импорта",
      "Буквальный элемент <component>",
      "Ничего, пока не изменится view",
      "Компонент PanelA"
    ],
    "correctIndex": 3,
    "explanation": "is принимает определение компонента напрямую, поэтому привязка импортированного объекта PanelA рендерит этот компонент.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "Сценарий:\n\n```\n<script setup> const showCard = ref(true) </script>\n```\n\nшаблон рендерит\n\n```\n<UserCard v-if=\"showCard\" />\n```\n\nа локальный счётчик UserCard начинается с 7, пользователь увеличивает его до 9, затем showCard=false, а потом true. Каким будет счётчик новой карточки?",
    "options": [
      "0 — начальное локальное состояние (новый экземпляр)",
      "9 сохранится",
      "7 из кеша модуля",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "v-if уничтожает экземпляр при значении false, поэтому возврат создаёт новый экземпляр с начальным локальным состоянием.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "v-if"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> </script> <template><div><MyWidget /></div></template> ``` если корень MyWidget — <span>Widget</span>",
    "options": [
      "Буквальный <MyWidget></MyWidget>",
      "<div><span>Widget</span></div>",
      "Ничего, потому что тег самозакрывающийся",
      "<div>Widget</div> после слияния"
    ],
    "correctIndex": 1,
    "explanation": "В предкомпилированных шаблонах однофайловых компонентов самозакрывающиеся теги компонентов допустимы и рендерят корень дочернего компонента внутри родительского div.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "Сценарий: дочерний компонент объявляет только проп label, корень <p>{{ label }}</p>. Родитель рендерит\n\n```\n<Child label=\"Hi\" data-kind=\"note\" />.\n```\n\nкакой DOM создаст дочерний компонент?",
    "options": [
      "<p data-kind=\"note\" label=\"Hi\">Hi</p>",
      "<p>Hi</p>, а data-kind становится пропом",
      "<p data-kind=\"note\">Hi</p>",
      "Ничего, необъявленный атрибут вызывает ошибку"
    ],
    "correctIndex": 2,
    "explanation": "label поглощается как проп; data-kind передаётся сквозным образом и попадает на единственный корень p.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "Что отрендерится при view=\"Beta\", если Beta — строка с именем зарегистрированного компонента? ``` <script setup> const view = \"Beta\" </script> <template><component :is=\"view\" /></template> ```",
    "options": [
      "Ошибка: is должен быть объектом",
      "Нативный элемент <beta>",
      "Ничего",
      "Компонент Beta"
    ],
    "correctIndex": 3,
    "explanation": "Строковые значения сопоставляются с именами зарегистрированных и импортированных компонентов; Beta находится и рендерится.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "Какой текст отрендерится? ``` <script setup> const user = { name: \"Ada\" } const suffix = \"!\" </script> <template><p>{{ user.name }}{{ suffix }}</p></template> ```",
    "options": [
      "Ada!",
      "Буквально {{ user.name }}{{ suffix }}",
      "user.name!",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Двойные фигурные скобки вычисляют выражения в области видимости setup и конкатенируют полученные текстовые значения.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "Что отобразит абзац? ``` <script setup> const msg = \"<i>x</i>\" </script> <template><p>{{ msg }}</p></template> ```",
    "options": [
      "Курсивный x",
      "Буквально <i>x</i> как текст",
      "Пусто",
      "Ошибка скрипта"
    ],
    "correctIndex": 1,
    "explanation": "Интерполяция вставляет текстовое содержимое, поэтому символы разметки экранируются, а не разбираются как HTML.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> const ok = false </script> <template><p v-html=\"ok ? '<b>Y</b>' : 'N'\"></p></template> ```",
    "options": [
      "Жирная Y",
      "Пустой абзац",
      "N как текст, разобранный как HTML",
      "Буквально ok"
    ],
    "correctIndex": 2,
    "explanation": "Тернарное выражение даёт N, и v-html вставляет его как HTML, так что здесь отображается обычная N.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "Чему равен href у ссылки? ``` <script setup> const path = \"/home\" </script> <template><a :href=\"path\">Home</a></template> ```",
    "options": [
      "Буквальный атрибут \":href\"",
      "Текст path",
      "Пусто",
      "/home, привязанный из path"
    ],
    "correctIndex": 3,
    "explanation": "Сокращение с двоеточием привязывает атрибут href к вычисленному значению path.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "Какой текст отобразится? ``` <script setup> const missing = null </script> <template><p>A{{ missing }}B</p></template> ```",
    "options": [
      "AB (null рендерится как пустая строка)",
      "AnullB",
      "AundefinedB",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Интерполяция значения null или undefined даёт пустой текст, поэтому остаются только статические A и B.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "Что покажет надпись на кнопке, когда после клика n станет равно 1? ``` <script setup> import { ref } from \"vue\" const n = ref(0) </script> <template><button @click=\"n++\">{{ n + 1 }}</button></template> ```",
    "options": [
      "1",
      "2 (выражение пересчитывается с новым n)",
      "Буквально n + 1",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Интерполяция — это реактивное выражение n+1, поэтому после инкремента отображается 2.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "ref"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "Какой шаблон корректно показывает динамический атрибут title? ``` <script setup> const t = \"Help\" </script> <template><span title=\"{{ t }}\">?</span></template> ```",
    "options": [
      "Он работает как есть",
      "Он рендерит {{ t }} плюс t",
      "Некорректно: двойные фигурные скобки нельзя использовать в атрибутах; нужно :title=\"t\"",
      "Только с v-bind:all"
    ],
    "correctIndex": 2,
    "explanation": "Значения атрибутов требуют синтаксиса привязки; двойные фигурные скобки внутри title= не интерполируются.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "Какой текст отрендерится? ``` <script setup> const greet = (who) => \"Hi \" + who </script> <template><p>{{ greet(\"Sam\") }}</p></template> ```",
    "options": [
      "Пусто",
      "Буквально greet(\"Sam\")",
      "Исходный код функции",
      "Hi Sam"
    ],
    "correctIndex": 3,
    "explanation": "Выражения в шаблонах могут вызывать функции из setup с литеральными аргументами.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "Что произойдёт при рендеринге? ``` <template><p>{{ user.profile.name }}</p></template> ``` при user = {}",
    "options": [
      "Выбрасывается TypeError при чтении name у undefined",
      "Безопасно рендерится пустота",
      "Рендерится \"undefined\"",
      "Vue автоматически применяет опциональную цепочку"
    ],
    "correctIndex": 0,
    "explanation": "Выражения в шаблонах — это обычный JS без неявной опциональной цепочки, поэтому обращение к profile у {} выбрасывает ошибку при рендеринге.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "Что отобразится? ``` <script setup> const items = [\"a\", \"b\"] </script> <template><p>{{ items.join(\"-\") }}</p></template> ```",
    "options": [
      "items.join(\"-\")",
      "a-b",
      "ab",
      "Ошибка: методы запрещены"
    ],
    "correctIndex": 1,
    "explanation": "Вызовы методов у значений из setup — допустимые выражения шаблона, и их возвращаемое значение рендерится.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "Какие атрибуты отрендерятся? ``` <script setup> const off = false const on = true </script> <template><button :disabled=\"off\" :hidden=\"on\">Go</button></template> ```",
    "options": [
      "disabled=\"false\" hidden=\"true\"",
      "Ни один из атрибутов",
      "Только hidden (disabled опускается при false)",
      "Только disabled"
    ],
    "correctIndex": 2,
    "explanation": "Булевы привязки опускаются при false и присутствуют при true, поэтому появляется только hidden.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "Что отрендерится после клика? ``` <script setup> import { ref } from \"vue\" const show = ref(true) </script> <template><p v-if=\"show\">A</p><button @click=\"show = false\">hide</button></template> ```",
    "options": [
      "A остаётся",
      "Удаляются и A, и кнопка",
      "A скрывается через display:none",
      "A удаляется из DOM"
    ],
    "correctIndex": 3,
    "explanation": "При false v-if уничтожает элемент, а не скрывает его через стили.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "Какой текст это покажет? ``` <script setup> const n = 3 </script> <template><p v-pre>{{ n }}</p></template> ```",
    "options": [
      "{{ n }} как буквальный текст",
      "3",
      "Пусто",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "v-pre пропускает компиляцию поддерева, оставляя фигурные скобки как обычный текст документа.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "Сценарий: у абзаца есть v-once и привязано n=1, затем по клику n меняется на 2. Что абзац всё равно покажет?",
    "options": [
      "2, обновлённое значение",
      "1, зафиксированное v-once",
      "Пусто",
      "Буквально n"
    ],
    "correctIndex": 1,
    "explanation": "v-once рендерит один раз и пропускает последующие обновления этого поддерева.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "Какие class и текст отрендерятся? ``` <script setup> </script> <template><p :id=\"'main'\">x</p></template> ```",
    "options": [
      "Буквально id=\":id\"",
      "Без id",
      "id=\"main\"",
      "id=\"{{ 'main' }}\""
    ],
    "correctIndex": 2,
    "explanation": "Привязанный id получает вычисленную строку main.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "Что изначально покажет поле ввода при text=\"hi\"? ``` <script setup> import { ref } from \"vue\" const text = ref(\"hi\") </script> <template><input v-model=\"text\"></template> ```",
    "options": [
      "Пустое поле ввода",
      "Только подсказка hi",
      "hi плюс буквальный текст",
      "hi из модели"
    ],
    "correctIndex": 3,
    "explanation": "v-model инициализирует значение поля ввода из привязанной модели.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "forms"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Какой список отрендерится? ``` <script setup> const list = [10, 20] </script> <template><span v-for=\"n in list\" :key=\"n\">{{ n }}</span></template> ```",
    "options": [
      "1020 как два span: 10 и 20",
      "Один span 1020",
      "Ничего (нужен ref)",
      "В обратном порядке 20 10"
    ],
    "correctIndex": 0,
    "explanation": "v-for повторяет span для каждого элемента, рендеря каждое число в собственном элементе.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-for"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "Как поведёт себя обработчик при клике по ссылке? ``` <script setup> function go() { flag.value = true } import { ref } from \"vue\" const flag = ref(false) </script> <template><a href=\"/next\" @click.prevent=\"go\">Go</a></template> ```",
    "options": [
      "Только переход на /next",
      "Переход отменяется, и flag становится true",
      "flag остаётся false",
      "Ссылка отключена"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор prevent вызывает preventDefault, поэтому происходит только побочный эффект обработчика.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "event-handling"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "До монтирования, при CSS [v-cloak]{display:none}, что увидит посетитель для <p v-cloak>{{ msg }}</p>?",
    "options": [
      "Сырой текст {{ msg }}",
      "Значение msg",
      "Ничего (скрыто), пока монтирование не уберёт v-cloak",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "CSS для v-cloak скрывает нескомпилированную разметку, пока Vue не смонтирует компонент и не уберёт атрибут.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> const html = \"<b>Bold</b>\" </script> <template><p v-text=\"html\">fallback</p></template> ```",
    "options": [
      "Жирный Bold как HTML",
      "Пусто",
      "fallback",
      "<b>Bold</b> как буквальный текст вместо fallback"
    ],
    "correctIndex": 3,
    "explanation": "v-text задаёт textContent, поэтому разметка остаётся буквальной, а дочерний текст fallback заменяется.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> import { reactive, watchEffect } from \"vue\" const s = reactive({ a: 1, b: 2 }) watchEffect(() => console.log(s.a)) s.b = 99 </script> ``` ",
    "options": [
      "Только 1 (b ни разу не читалось)",
      "1, затем 99",
      "Только 99",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "watchEffect отслеживал только чтение s.a; изменение непрочитанного s.b не повторяет выполнение эффекта.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "Что в итоге отображает шаблон? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const raw = toRaw(s) raw.n = 5 console.log(s.n) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "1, устаревшее значение, потому что raw обходит прокси",
      "5, потому что raw — тот же базовый объект",
      "Ошибка при изменении raw",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "toRaw возвращает базовый целевой объект, поэтому raw.n=5 записывает в тот же объект, который читает прокси.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "Сценарий:\n\n```\nstate = reactive({user:{name:\"A\"}});\n```\n\nВычисляемое свойство читает state.user.name. Код выполняет state.user = {name:\"B\"}. Что отрисуется?",
    "options": [
      "A (устаревший кеш)",
      "Ошибка",
      "B (замена уведомляет читателей user)",
      "Пусто"
    ],
    "correctIndex": 2,
    "explanation": "Присваивание нового вложенного объекта через прокси уведомляет зависимости user, поэтому вычисляемое свойство заново вычисляет B.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> import { reactive, toRaw, watchEffect } from \"vue\" const s = reactive({ n: 1 }) watchEffect(() => console.log(toRaw(s).n)) s.n = 2 </script> ```",
    "options": [
      "1, затем 2",
      "1, затем 1 (повторный запуск, но чтение того же raw)",
      "Только 2",
      "Только 1 (чтение raw обходит отслеживание прокси, поэтому повторного запуска нет)"
    ],
    "correctIndex": 3,
    "explanation": "toRaw возвращает обычный целевой объект, поэтому чтение через него не регистрирует зависимость; изменение s.n не повторяет выполнение этого эффекта.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { reactive, markRaw } from \"vue\" const lib = markRaw({ n: 1 }) const s = reactive({ lib }) </script> <template><p>{{ s.lib.n }}</p></template> ``` после s.lib.n = 2 вне логики шаблона",
    "options": [
      "При чтении значение равно 2, но сам lib никогда не оборачивался в прокси",
      "По-прежнему глубоко отслеживается",
      "Ошибка при пометке raw",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "markRaw предотвращает преобразование в прокси; обычный объект по-прежнему хранит изменения, просто они не отслеживаются.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "performance"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "Сценарий: эффект читает Object.keys(state), где state=reactive({a:1}). Затем добавляется state.b=2. Что произойдёт?",
    "options": [
      "Повторного запуска нет (ключи закешированы)",
      "Эффект запускается повторно, потому что при добавлении уведомляются зависимости итерации",
      "Ошибка при добавлении ключа",
      "Ключи возвращаются замороженным массивом"
    ],
    "correctIndex": 1,
    "explanation": "Итерация подписывается на набор ключей, а добавление свойства уведомляет эффекты итерации.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) </script> <template><p>{{ s.n }}</p></template> ``` затем s.n++ в обработчике клика",
    "options": [
      "Буквальная строка s.n",
      "1 (чтение в шаблоне устарело)",
      "2",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Эффект шаблона отслеживал s.n через прокси, поэтому инкремент перерисовывает со значением 2.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "Какое значение будет в обычной деструктурированной переменной после изменения состояния? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const { n } = s s.n = 9 </script> ``` (n — обычная const)",
    "options": [
      "9",
      "undefined",
      "Ошибка обновления const",
      "1 (снимок на момент деструктуризации)"
    ],
    "correctIndex": 3,
    "explanation": "Деструктуризация копирует примитивное значение; последующие записи через прокси не попадают в отделённую обычную переменную.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "Что выводится в лог сначала и после изменения? ``` <script setup> import { ref, watchEffect } from \"vue\" const flag = ref(true) const a = ref(\"A\") const b = ref(\"B\") watchEffect(() => console.log(flag.value ? a.value : b.value)) </script> ``` когда flag переключается на false",
    "options": [
      "A, затем B; позже изменение одного a больше не вызывает повторный запуск",
      "A, затем A всегда",
      "Сначала B",
      "Ничего при переключении"
    ],
    "correctIndex": 0,
    "explanation": "Условное отслеживание переключает зависимости: после flag=false эффект читает b, а не a.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "Сценарий: effectScope.run() создаёт watchEffect A вне любого компонента, другая область создаёт B. Останавливаем только область A: что всё ещё выполняется при изменении общего ref?",
    "options": [
      "И A, и B",
      "Только B (A был в остановленной области)",
      "Ни один",
      "Только A"
    ],
    "correctIndex": 1,
    "explanation": "Области уничтожают эффекты, собранные внутри их собственного run(), поэтому остановка A оставляет эффекты области B активными.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> import { ref, isRef } from \"vue\" const n = ref(0) console.log(isRef(n), isRef(0)) </script> ```",
    "options": [
      "true true",
      "false false",
      "true false",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "isRef отличает ref-контейнеры от обычных значений.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Что отрисуется после присваивания того же значения? ``` <script setup> import { ref, watchEffect } from \"vue\" const n = ref(1) let runs = 0 watchEffect(() => { runs++; n.value }) n.value = 1 </script> <template><p>{{ runs }}</p></template> ```",
    "options": [
      "Ошибка",
      "2",
      "0",
      "1 (нет повторного запуска при присваивании значения, равного по Object.is)"
    ],
    "correctIndex": 3,
    "explanation": "Ref подавляет уведомление, когда новое примитивное значение равно старому, поэтому эффект не запускается повторно.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { reactive, ref } from \"vue\" const inner = ref(5) const s = reactive({ inner }) </script> <template><p>{{ s.inner }}</p></template> ``` затем inner.value = 6",
    "options": [
      "6 (вложенный ref разворачивается при реактивном чтении)",
      "5, устаревшее значение",
      "[object Object]",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Доступ к реактивному свойству разворачивает вложенные ref, а обновление ref обновляет развёрнутое чтение.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Чему равно s.value.n после изменения? поверхностный случай: ``` <script setup> import { shallowRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 4 console.log(s.value.n) </script> ```",
    "options": [
      "Ошибка",
      "4 как обычное изменение (для этого чтения уведомление не требуется)",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Вложенный объект хранится как есть; прямое чтение видит изменение, хотя зависимые эффекты не были уведомлены.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Что отрисуется после push? ``` <script setup> import { ref } from \"vue\" const list = ref([\"a\"]) </script> <template><span v-for=\"x in list\" :key=\"x\">{{ x }}</span></template> ``` затем list.value.push(\"b\")",
    "options": [
      "Только a",
      "Только b",
      "a и b (глубокий ref-массив уведомляет)",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Глубокий ref оборачивает массив, поэтому push уведомляет зависимости итерации и новая строка отрисовывается.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "v-for"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "Что возвращает unref? ``` <script setup> import { ref, unref } from \"vue\" const r = ref(8) console.log(unref(r), unref(3)) </script> ```",
    "options": [
      "ref-объект и 3",
      "Ошибка",
      "8 и undefined",
      "8 и 3"
    ],
    "correctIndex": 3,
    "explanation": "unref возвращает .value для ref, а иначе само значение.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "Сценарий: функция сохраняет колбэк в ref, не вызывая его.\n\n```\nconst cb = ref(() => hits++);\n```\n\nКнопка в шаблоне вызывает cb() по клику. Чему равно hits после клика?",
    "options": [
      "hits увеличивается при явном вызове",
      "Синтаксическая ошибка при сохранении функции",
      "cb вызывается автоматически при создании",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "ref хранит значения-функции как данные; их вызывает только явный вызов.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { ref } from \"vue\" const holder = ref([{ label: \"x\" }]) </script> <template><p>{{ holder[0].label }}</p></template> ``` затем holder.value[0].label = \"y\"",
    "options": [
      "x, устаревшее значение",
      "y (шаблон автоматически разворачивает holder, а глубокий объект реактивен)",
      "Ошибка",
      "Буквально holder"
    ],
    "correctIndex": 1,
    "explanation": "Шаблон разворачивает holder до его глубокого реактивного прокси-значения, поэтому записи во вложенный label обновляют отрисовку.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> import { ref, triggerRef } from \"vue\" const s = ref({ n: 1 }) let seen = 0 import { watchEffect } from \"vue\" watchEffect(() => { seen = s.value.n }) s.value.n = 2 triggerRef(s) console.log(seen) </script> ```",
    "options": [
      "1 (triggerRef всё ещё нужен)",
      "Ошибка, только поверхностный случай",
      "2 после того, как triggerRef принудительно уведомляет",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef вручную уведомляет зависимости (он предназначен для поверхностных случаев), поэтому здесь эффект перечитывает n как 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { ref } from \"vue\" const plain = { count: ref(3) } </script> <template><p>{{ plain.count }}</p></template> ```",
    "options": [
      "3, автоматически развёрнуто",
      "Ошибка",
      "Буквально plain.count",
      "Ref-объект, приведённый к строке как [object Object]"
    ],
    "correctIndex": 3,
    "explanation": "Ref внутри обычных нереактивных объектов не разворачиваются шаблонами, в отличие от ref верхнего уровня или вложенных в реактивные объекты.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ user: { name: \"Ada\" } }) </script> <template><p>{{ s.user.name }}</p></template> ``` затем s.user.name = \"Bo\"",
    "options": [
      "Bo (чтение вложенного прокси отслеживается)",
      "Ada, устаревшее значение",
      "Ошибка",
      "Буквально s.user.name"
    ],
    "correctIndex": 0,
    "explanation": "Обращение к s.user возвращает вложенный реактивный прокси, поэтому записи в name уведомляют эффект шаблона.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> import { reactive, isReactive } from \"vue\" const raw = { n: 1 } const p = reactive(raw) console.log(isReactive(p), isReactive(raw), reactive(p) === p) </script> ```",
    "options": [
      "true true false",
      "true false true",
      "false false false",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "isReactive распознаёт прокси (а не исходный целевой объект), а повторная обёртка возвращает закешированный прокси.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { shallowReactive } from \"vue\" const s = shallowReactive({ nested: { n: 1 }, top: 1 }) </script> <template><p>{{ s.nested.n }}-{{ s.top }}</p></template> ``` затем s.top = 2",
    "options": [
      "Ошибка",
      "1-1, устаревшее значение",
      "1-2 (отслеживается верхний уровень)",
      "2-2"
    ],
    "correctIndex": 2,
    "explanation": "shallowReactive отслеживает свойства верхнего уровня; изменение top вызывает перерисовку, а nested остаётся обычным.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "performance"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "Сценарий: reactive({list:[1]}) отрисовывается через v-for. Код выполняет\n\n```\ns.list.push(2).\n```\n\nЧто отрисуется?",
    "options": [
      "Только 1",
      "Только 2",
      "Ошибка (push для вложенного)",
      "1 и 2"
    ],
    "correctIndex": 3,
    "explanation": "Вложенный массив, доступ к которому идёт через прокси, реактивен, поэтому push уведомляет зависимости length и итерации.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "Что произойдёт? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ a: 1 }) delete s.a console.log(\"a\" in s) </script> <template><p>{{ \"a\" in s }}</p></template> ```",
    "options": [
      "false (ключ удалён через ловушку delete прокси)",
      "true, всё ещё присутствует",
      "Ошибка при удалении",
      "Только undefined"
    ],
    "correctIndex": 0,
    "explanation": "delete через прокси вызывает deleteProperty, удаляя ключ и уведомляя зависимости.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Какое значение видит метод экземпляра класса? ``` <script setup> import { reactive } from \"vue\" class Box { constructor(){ this.n = 1 } inc(){ this.n++ } } const box = reactive(new Box()) box.inc() </script> <template><p>{{ box.n }}</p></template> ```",
    "options": [
      "1 (this не привязан)",
      "2 (вызов через прокси, this — это прокси)",
      "Ошибка в классе",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Методы, вызванные на прокси, сохраняют прокси в качестве получателя, поэтому записи this.n отслеживаются.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "Что отрисуется после добавления ключа, который читает v-for по Object.entries? Шаблон показывает количество записей.\n\n```\ns = reactive({a:1}); s.b = 2\n```",
    "options": [
      "Счётчик остаётся 1",
      "Ошибка при добавлении реактивного ключа",
      "Счётчик становится 2 (при добавлении уведомляются зависимости итерации)",
      "Пусто"
    ],
    "correctIndex": 2,
    "explanation": "Эффекты итерации подписываются на набор ключей, поэтому добавления запускают их повторно.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> import { reactive } from \"vue\" const p = reactive(0) console.log(typeof p, p) </script> ```",
    "options": [
      "number 0, как нечто вроде ref",
      "Ref-объект",
      "Ошибка, всегда выбрасываемая в рабочей сборке",
      "Возвращается 0 с предупреждением: не-объект нельзя осмысленно обернуть в прокси"
    ],
    "correctIndex": 3,
    "explanation": "reactive требует объект в качестве цели; примитивы не оборачиваются в прокси, поэтому reactive(0) — ошибка моделирования: для примитивов используйте ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Сценарий:\n\n```\ns = reactive({ nested: { n: 1 } }); const copy = {...s}; copy.nested.n = 9.\n```\n\nЧто прочитает s.nested.n?",
    "options": [
      "9, потому что оператор расширения разделяет вложенный объект, а ячейки верхнего уровня отделены",
      "1 (оператор расширения клонирует вложенный объект)",
      "Ошибка",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Оператор расширения копирует только ячейки верхнего уровня; вложенный объект разделяется по ссылке, поэтому изменение copy.nested видно через s, а новые ключи верхнего уровня в копии отделены.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ items: [] }) </script> <template><p>{{ s.items.length }}</p></template> ``` затем s.items = [1,2,3]",
    "options": [
      "0, устаревшее значение",
      "3 (замена через прокси уведомляет читателей length)",
      "Ошибка",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Замена свойства items уведомляет эффекты, читающие s.items, поэтому length перерисовывается как 3.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Сколько раз выполняется геттер? ``` <script setup> import { ref, computed } from \"vue\" let calls = 0 const n = ref(2) const d = computed(() => { calls++; return n.value * 2 }) console.log(d.value, d.value, calls) </script> ```",
    "options": [
      "2 (один раз за чтение)",
      "0, лениво навсегда",
      "1 (кэшируется между чтениями)",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Вычисляемое свойство вычисляется лениво один раз, а затем отдаёт закэшированное значение, пока не изменится зависимость.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> import { ref, computed } from \"vue\" const flag = ref(true) const a = ref(1) const b = ref(100) const pick = computed(() => flag.value ? a.value : b.value) </script> <template><p>{{ pick }}</p></template> ``` затем flag=false",
    "options": [
      "1",
      "Ошибка",
      "101",
      "100 (смена ветки пересчитывает значение)"
    ],
    "correctIndex": 3,
    "explanation": "Переключение flag инвалидирует pick, и новая ветка читает b.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "Сценарий: вычисляемое свойство только для чтения\n\n```\nfull = computed(()=>first+\" \"+last).\n```\n\nКод присваивает full.value=\"X\". Что произойдёт с first в режиме разработки?",
    "options": [
      "Предупреждение, first не меняется",
      "first становится X",
      "сеттер full записывает в last",
      "Ошибка выбрасывается в проде"
    ],
    "correctIndex": 0,
    "explanation": "Вычисляемое свойство только с геттером не имеет сеттера; присваивание вызывает предупреждение в режиме разработки и не записывает в источники.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "Что отрендерится после присваивания записываемому вычисляемому свойству? ``` <script setup> import { ref, computed } from \"vue\" const cents = ref(100) const dollars = computed({ get: () => cents.value / 100, set: v => cents.value = v * 100 }) dollars.value = 3 </script> <template><p>{{ cents }}</p></template> ```",
    "options": [
      "100",
      "300 (сеттер переводит обратно в центы)",
      "3",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Сеттер записываемого вычисляемого свойства переводит присвоенные доллары обратно в центы-источник.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> import { ref, computed } from \"vue\" const n = ref(1) const d = computed(() => ({ v: n.value })) console.log(d.value === d.value) </script> <template><p>{{ d.v }}</p></template> ```",
    "options": [
      "false, новый объект при каждом чтении",
      "Ошибка при возврате объекта",
      "true, тот же закэшированный объект до инвалидации",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Закэшированное вычисляемое свойство возвращает ту же самую ссылку на объект при повторных чтениях, если зависимости не менялись.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "Сценарий: шаблон вызывает expensiveMethod() вместо вычисляемого свойства label. Родитель перерисовывается из-за изменения несвязанного пропса. Что происходит с вызовами метода?",
    "options": [
      "Метод кэшируется как вычисляемое свойство",
      "Оба пропускаются",
      "Вычисляемое свойство тоже пересчитывается при каждой перерисовке",
      "Метод выполняется заново при каждой перерисовке"
    ],
    "correctIndex": 3,
    "explanation": "Методы выполняются при каждой перерисовке; вычисляемое свойство пересчитывается только когда меняются отслеживаемые зависимости.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> import { ref, computed } from \"vue\" const base = ref(2) const doubled = computed(() => base.value * 2) const plusOne = computed(() => doubled.value + 1) </script> <template><p>{{ plusOne }}</p></template> ``` затем base=10",
    "options": [
      "21 (инвалидация распространяется по цепочке)",
      "5",
      "20",
      "Ошибка в цепочке"
    ],
    "correctIndex": 0,
    "explanation": "Зависимое вычисляемое свойство пересчитывается от заново инвалидированного значения doubled: 21.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "Что отображается, когда меняется несвязанный ref, а зависимости вычисляемого свойства — нет? ``` <script setup> import { ref, computed } from \"vue\" const shown = ref(\"S\") const other = ref(0) const label = computed(() => shown.value) </script> <template><p>{{ label }} {{ other }}</p></template> ```",
    "options": [
      "Весь абзац заморожен",
      "Шаблон перерисовывает other, label остаётся закэшированным S",
      "label становится other",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Несвязанные изменения перерисовывают текстовые узлы, читающие other, но геттер label заново не выполняется.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Что отрендерится? Случай с условной веткой: при flag true читается a=1; переключение на false, где ветка читает b=2; затем a меняется на 99, пока flag false. pick?",
    "options": [
      "99 (устаревшая зависимость всё ещё отслеживается)",
      "1",
      "2 (a больше не зависимость)",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "После переключения ветки зависимости собираются заново; a не читается, поэтому его изменение не инвалидирует pick.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "Сценарий: вычисляемое свойство total для отображения корзины должно быть чистым. Геттер также вызывает saveToServer(total). Почему это неправильно?",
    "options": [
      "Нормальный подход",
      "Сервер должен быть только в наблюдателе",
      "Вычисляемое свойство не может читать ref",
      "Побочные эффекты в геттерах выполняются непредсказуемо и должны быть в наблюдателях или действиях"
    ],
    "correctIndex": 3,
    "explanation": "Геттеры должны быть чистыми производными; побочные эффекты сохранения должны быть в наблюдателях или явных действиях.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "Что выведется в лог? ``` <script setup> import { ref, watch } from \"vue\" const a = ref(1) const b = ref(2) watch([a, b], (now, before) => console.log(now.join(\",\"), before.join(\",\"))) a.value = 5 </script> ```",
    "options": [
      "5,2 1,2",
      "5 1",
      "Ничего (массив в качестве источника не поддерживается)",
      "2 5"
    ],
    "correctIndex": 0,
    "explanation": "Наблюдатель с несколькими источниками передаёт согласованные массивы новых и старых значений в порядке источников.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "Сценарий:\n\n```\nwatch(n, (v) => { if (v >= 2) stop(); }, ...)\n```\n\nгде stop ссылается на свой собственный дескриптор после присваивания; шаблон защищён. После того как n достигает 2, а позже 3, сколько раз вызовется колбэк для 3?",
    "options": [
      "Выполнится снова для 3",
      "Не выполнится (наблюдатель остановил себя на 2)",
      "Выбросит ошибку из-за ссылки на stop",
      "Выполняется дважды за изменение"
    ],
    "correctIndex": 1,
    "explanation": "Наблюдатель может остановить себя через свой дескриптор, когда условие выполнено; последующие изменения больше не вызывают колбэк.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Что выведется в лог при post-flush с чтением DOM? ``` <script setup> import { ref, watch } from \"vue\" const msg = ref(\"a\") const el = ref(null) watch(msg, async () => { await Promise.resolve(); console.log(el.value.textContent) }, { flush: \"post\" }) msg.value = \"b\" </script> <template><p ref=\"el\">{{ msg }}</p></template> ```",
    "options": [
      "a, устаревшее значение",
      "Пусто",
      "b (post-flush выполняется после обновления DOM)",
      "Ошибка: нет el"
    ],
    "correctIndex": 2,
    "explanation": "Наблюдатели с post-flush выполняются после рендеринга, поэтому абзац уже показывает b.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "nextTick"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Что выведется в лог? ``` <script setup> import { reactive, watch } from \"vue\" const s = reactive({ count: 1, other: 0 }) watch(() => s.count, v => console.log(\"count\", v)) s.other = 5 s.count = 2 </script> ```",
    "options": [
      "count выведется дважды",
      "Ничего",
      "other 5",
      "count 2 только один раз"
    ],
    "correctIndex": 3,
    "explanation": "Источник-геттер отслеживает только чтения count, поэтому мутации other не срабатывают.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "Сценарий: композабл сохраняет\n\n```\nstop = watch(query, fetchResults)\n```\n\nв setup и вызывает stop() внутри onUnmounted. После размонтирования query меняется в пережившем ref родителя. Что произойдёт с fetchResults?",
    "options": [
      "Он выполнится ещё раз",
      "Он больше никогда не выполнится (наблюдатель остановлен при очистке размонтирования)",
      "Он выбросит ошибку",
      "Он выполняется только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Вызов сохранённого дескриптора stop отключает наблюдатель; в паре с onUnmounted это предотвращает запросы из мёртвых экземпляров компонента.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "lifecycle"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "Сценарий:\n\n```\nwatch(state.obj, cb, {deep:true});\n```\n\ncb получает новые и старые значения. Код сравнивает new===old. Результат?",
    "options": [
      "false, склонированный снимок",
      "true, та же мутированная ссылка на объект",
      "old всегда undefined при первом вызове",
      "Ошибка deep"
    ],
    "correctIndex": 1,
    "explanation": "Глубокий наблюдатель отслеживает мутацию одного объекта на месте, поэтому оба аргумента — одна и та же ссылка.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Что выведется в лог? ``` <script setup> import { ref, watch } from \"vue\" const n = ref(0) watch(n, v => console.log(v), { flush: \"sync\" }) n.value = 1 n.value = 2 </script> ```",
    "options": [
      "Только 2 (объединено)",
      "Ничего",
      "1, затем 2 (синхронный flush передаёт каждое промежуточное значение)",
      "Ошибка: sync недопустим для watch"
    ],
    "correctIndex": 2,
    "explanation": "flush:\"sync\" вызывает наблюдатель сразу при каждой записи, в отличие от стандартного отложенного flush, который объединяет изменения в одном тике.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Сценарий: колбэк наблюдателя при каждом запуске без защиты записывает в собственный источник n++. Что произойдёт?",
    "options": [
      "Выполнится один раз безопасно",
      "Остановится после первой записи",
      "Vue дедуплицирует навсегда",
      "Будет запускать себя снова и снова (потенциальный бесконечный цикл)"
    ],
    "correctIndex": 3,
    "explanation": "Запись в отслеживаемый источник внутри его колбэка переназначает наблюдатель, из-за чего без защиты возникает цикл.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Что выведется в лог? ``` <script setup> import { ref, watch } from \"vue\" const q = ref(\"\") watch(q, v => console.log(\"search:\" + v)) q.value = \"a\" q.value = \"ab\" </script> ```",
    "options": [
      "Только search:ab (отложенная задача объединяет записи в одном тике до последнего значения)",
      "Только search:a",
      "search:a, затем search:ab",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Стандартный асинхронный flush ставит в очередь одну задачу наблюдателя за тик, поэтому синхронные записи a, затем ab передают только последнее значение (ab); flush:\"sync\" передал бы оба.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "Что выведется в лог с immediate? ``` <script setup> import { ref, watch } from \"vue\" const n = ref(4) watch(n, (now, before) => console.log(now, before), { immediate: true }) </script> ```",
    "options": [
      "Ничего до изменения",
      "4 undefined сразу",
      "4 0",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "immediate вызывает колбэк сразу с текущим значением и undefined в качестве предыдущего.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "В каком порядке хуки выводятся в лог при монтировании? ``` <script setup> import { onBeforeMount, onMounted } from \"vue\" onBeforeMount(() => console.log(\"before\")) onMounted(() => console.log(\"mounted\")) </script> <template><p>x</p></template> ```",
    "options": [
      "mounted, before",
      "Только mounted",
      "before, mounted",
      "before дважды"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeMount выполняется перед вставкой в DOM, а onMounted — после неё.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Сценарий: и родитель, и потомок логируют onMounted. Каков порядок при первоначальном монтировании?",
    "options": [
      "Родитель, затем потомок",
      "Только родитель (корень)",
      "Случайный",
      "Потомок, затем родитель"
    ],
    "correctIndex": 3,
    "explanation": "Потомки завершают монтирование раньше, чем выполняется хук mounted родителя.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "Что выведется в лог, когда show переключается с true на false (компонент с обоими хуками)? ``` onBeforeUnmount logs \"before\", onUnmounted logs \"after\" ```",
    "options": [
      "before, затем after",
      "after, затем before",
      "Только before",
      "Только after"
    ],
    "correctIndex": 0,
    "explanation": "Демонтаж зеркально повторяет настройку: beforeUnmount, пока DOM ещё на месте, onUnmounted после удаления.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Сценарий: композабл useTimer(), вызванный в начале setup, регистрирует onMounted/onUnmounted. Компонент размонтируется. Таймеры очищаются?",
    "options": [
      "Нет, хуки композабла игнорируются",
      "Да, хуки того же экземпляра очищаются",
      "Только если возвращены",
      "Ошибка вызова хуков в композабле"
    ],
    "correctIndex": 1,
    "explanation": "Хуки, зарегистрированные синхронно в setup, привязываются к вызывающему экземпляру и выполняют его очистку.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Что может прочитать el ref в setup и в onMounted? ``` const el = ref(null) console.log(el.value) onMounted(() => console.log(el.value?.tagName)) ``` шаблон <p ref=\"el\">",
    "options": [
      "setup: элемент P, mounted: null",
      "Оба P",
      "setup: null, mounted: P",
      "Оба null"
    ],
    "correctIndex": 2,
    "explanation": "ref равны null до первого рендеринга и заполняются к моменту mounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ref"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "Сценарий: обработчик клика (после setup) вызывает\n\n```\nonMounted(() => log).\n```\n\nЧто произойдёт при последующем монтировании?",
    "options": [
      "Зарегистрируется как обычно",
      "Зарегистрируется на родителе",
      "Всегда выбрасывает ошибку",
      "Ничего не делает или предупреждает: во время обработчика нет активного экземпляра"
    ],
    "correctIndex": 3,
    "explanation": "Регистрация хуков жизненного цикла требует активного экземпляра setup; поздние вызовы из обработчиков не могут прикрепиться.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "В каком порядке выводятся логи при обновлении? ``` onBeforeUpdate log \"before\", onUpdated log \"after\" ``` когда состояние меняется и DOM обновляется",
    "options": [
      "before, after",
      "after, before",
      "Только after",
      "before дважды"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate выполняется до обновления, а updated — после.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "Сценарий: потомок выбрасывает ошибку в setup, errorCaptured родителя логирует и возвращает false, прародитель тоже вывел бы лог. Что напечатается?",
    "options": [
      "родитель и прародитель",
      "только родитель (false останавливает распространение)",
      "только прародитель",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Возврат false из errorCaptured останавливает распространение вверх после обработки.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "Что рендерится и логируется при первом появлении потомка KeepAlive? ``` onMounted log \"m\", onActivated log \"a\" ```",
    "options": [
      "a, затем m",
      "Только a",
      "m, затем a",
      "Только m"
    ],
    "correctIndex": 2,
    "explanation": "Первая активация следует за монтированием: сначала mounted, затем activated.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Сценарий: setup компонента при SSR напрямую читает window.innerWidth. Что при серверном рендеринге?",
    "options": [
      "Работает нормально",
      "Гидратация автоматически исправляет",
      "Молча возвращает 0 во всех случаях",
      "ReferenceError или предупреждение: window не определён на сервере; защитите проверкой на клиенте или onMounted"
    ],
    "correctIndex": 3,
    "explanation": "Браузерные глобальные объекты не существуют во время setup на сервере, поэтому незащищённый доступ ломает SSR.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Что рендерит Child? ``` <Child count=\"5\" /> ``` Child: defineProps({count: Number}), шаблон {{ count }}:{{ typeof count }}",
    "options": [
      "5:string (статический атрибут)",
      "5:number",
      "Ошибка: несовпадение типов блокирует рендер",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Статические атрибуты передаются как строки; числовому пропсу нужно привязывание :count=\"5\", чтобы сохранить тип number.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "Что рендерится? ``` <Child :count=\"5\" /> ``` У Child count типа Number, шаблон {{ count + 1 }}",
    "options": [
      "51: конкатенация строк",
      "6: числовое сложение",
      "Ошибка",
      "5: литерал"
    ],
    "correctIndex": 1,
    "explanation": "Привязанное выражение передаёт настоящее число, поэтому арифметика работает численно.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Сценарий: Child определяет items default: () => []. Два экземпляра делают push локально (оставим в стороне плохую практику) — делят ли они массив?",
    "options": [
      "Да, общий литерал по умолчанию",
      "Фабрика выполняется один раз глобально",
      "Нет, фабрика даёт каждому экземпляру свой массив",
      "Ошибка для массива по умолчанию"
    ],
    "correctIndex": 2,
    "explanation": "Значения по умолчанию из фабрики создаются для каждого экземпляра, что не даёт дочерним компонентам делить изменяемое значение по умолчанию.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "Что происходит в режиме разработки? У Child валидатор age v>=0, родитель передаёт\n\n```\n:age=\"-1\".\n```\n\nРендеринг?",
    "options": [
      "Выбрасывает исключение и размонтирует",
      "Значение родителя молча отклоняется до undefined",
      "Приводится к 0",
      "Предупреждение в консоли, но всё равно рендерится -1"
    ],
    "correctIndex": 3,
    "explanation": "Валидаторы предупреждают в режиме разработки, но не приводят типы и не блокируют рендеринг.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "Что рендерится? ``` <Child max-count=\"3\" /> ``` Child определяет maxCount типа Number, шаблон {{ maxCount }} typeof",
    "options": [
      "3 как строка из-за kebab-атрибута и статического значения",
      "undefined из-за несовпадения camelCase",
      "3 как number, автоматически распознано",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "kebab-регистр сопоставляется с camelCase-пропсом, но статическое значение остаётся строкой, несмотря на объявление Number.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "Сценарий: компонент с inheritAttrs:false и корнем\n\n```\n<section><slot/></section>,\n```\n\nродитель передаёт class=\"panel\" и data-x=\"1\". Куда попадают attrs?",
    "options": [
      "Автоматически на section",
      "Никуда автоматически; доступны как $attrs для ручной привязки компонентом",
      "На body",
      "Всегда отбрасываются с предупреждением"
    ],
    "correctIndex": 1,
    "explanation": "Отключение наследования открывает attrs через $attrs, чтобы компонент сам выбирал, куда их направить, иногда во внутренний элемент.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "Что рендерится после того, как родитель меняет пропс? Шаблон Child {{ title }}, у родителя title ref \"A\", затем \"B\".",
    "options": [
      "A, зафиксировано при создании",
      "title.value",
      "B (пропсы передаются вниз реактивно)",
      "Ошибка: родитель не может обновить"
    ],
    "correctIndex": 2,
    "explanation": "Пропсы — это реактивные входные данные, которые обновляются при повторном рендере родителя новыми значениями.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "Что передаёт объект v-bind? ``` <Child v-bind=\"{ label: 'Hi', count: 2 }\" /> ``` Пропсы Child label/count",
    "options": [
      "Только label (объект игнорируется)",
      "Ошибка: объект v-bind на компоненте",
      "count как строка \"2\"",
      "label Hi и count 2 как пропсы"
    ],
    "correctIndex": 3,
    "explanation": "Разворачивание объекта привязывает каждый ключ как атрибут или пропс, сохраняя типы выражений.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "directives"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "Сценарий: дочерний компонент пытается сделать props.count++ в своём методе (оставим в стороне классический деструктурированный setup). Поведение в режиме разработки?",
    "options": [
      "Предупреждение об изменении readonly-пропса, локальное изменение не имеет силы",
      "count у родителя обновляется",
      "Молча сохраняется в родителе",
      "Выбрасывает исключение в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Пропсы односторонни: прямое присваивание даёт предупреждение в режиме разработки, а родитель остаётся источником истины.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "emits"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "Что рендерится? Обязательный title отсутствует: ``` <Child /> ``` У Child обязательный title типа String, шаблон {{ title ?? \"none\" }}",
    "options": [
      "Жёсткая ошибка, пустая страница",
      "Предупреждение в режиме разработки об отсутствии обязательного пропса, рендерится none",
      "Пустая строка без предупреждения в режиме разработки",
      "литерал title"
    ],
    "correctIndex": 1,
    "explanation": "Обязательные пропсы при пропуске дают предупреждение в режиме разработки; рендеринг продолжается с undefined.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Какую нагрузку получает родитель? ``` <script setup> const emit = defineEmits([\"save\"]) emit(\"save\", { id: 4, ok: true }) </script> <template><Child @save=\"onSave\" /></template> ```",
    "options": [
      "undefined",
      "строка \"save\"",
      "объект-нагрузка { id: 4, ok: true }",
      "экземпляр компонента"
    ],
    "correctIndex": 2,
    "explanation": "Объявленные emits передают точный объект-нагрузку слушателю родителя.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Сценарий: Child испускает необъявленный \"ping\" со значением 7, родитель слушает @ping на Child. Что в режиме разработки и каково поведение?",
    "options": [
      "Родитель получает undefined",
      "Жёсткая ошибка, доставки нет",
      "Попадает в ping корневого DOM",
      "Предупреждение о необъявленном emit; слушатель всё равно получает 7"
    ],
    "correctIndex": 3,
    "explanation": "Необъявленные emits всё равно срабатывают во время выполнения, но дают предупреждение в режиме разработки; объявление влияет на проброс атрибутов и документацию.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "Что получает обработчик родителя при клике? ``` const emit = defineEmits([\"chosen\"]) </script> <template><button @click=\"emit('chosen', 'a')\">A</button></template> ``` у родителя @chosen=\"picked = $event\"",
    "options": [
      "Строка a",
      "MouseEvent",
      "имя события chosen",
      "элемент нажатой кнопки"
    ],
    "correctIndex": 0,
    "explanation": "$event в слушателе компонента — это испущенная нагрузка, здесь строка a.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "Сценарий: валидатор\n\n```\ndefineEmits({ save: p => typeof p === \"string\" })\n```\n\nи emit(\"save\", 42). Что в режиме разработки?",
    "options": [
      "42 доставляется молча",
      "Предупреждение о недопустимой нагрузке emit, но она всё равно доставляется",
      "Выбрасывает исключение",
      "Приводится к \"42\""
    ],
    "correctIndex": 1,
    "explanation": "Валидаторы emit предупреждают в режиме разработки о недопустимых нагрузках, не блокируя доставку и не приводя типы.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "Что происходит с @save.once на компоненте?",
    "options": [
      "Синтаксис недопустим для компонентов",
      "save испускается один раз глобально",
      "Обработчик срабатывает только на первый emit save",
      "Слушатель удаляется только с корневого DOM"
    ],
    "correctIndex": 2,
    "explanation": "Модификаторы событий применяются к слушателям компонентов, поэтому .once отписывается после первой доставки.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "Child объявляет emits [\"click\"], но корень — <button>. У родителя @click=\"n++\" на Child. При клике по кнопке дочернего компонента: n?",
    "options": [
      "Увеличивается через проброс (раз объявлено, всё равно?)",
      "Ошибка",
      "Срабатывают и нативное событие, и emit — двойной вызов",
      "Объявленный click зарезервирован: слушатель родителя получает emit компонента, только если дочерний компонент его испускает; обычный клик DOM не испускает его автоматически"
    ],
    "correctIndex": 3,
    "explanation": "Объявление click резервирует его как событие компонента; без явного emit обработчик родителя не запускается семантикой нативного всплытия пользовательского события.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "Что испускает defineModel дочернего компонента, когда его модель устанавливается в \"New\"? Привязанный title родителя изначально равен \"Old\".",
    "options": [
      "update:title (именованная модель) или update:modelValue (по умолчанию) со значением New, родитель обновляется",
      "Ничего; родитель читает DOM",
      "нативное событие \"change\"",
      "Содержимое слота"
    ],
    "correctIndex": 0,
    "explanation": "Запись в модель испускает события update, которые родитель применяет к своей привязанной переменной.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "Сценарий: метод компонента на Options API вызывает\n\n```\nthis.$emit(\"close\").\n```\n\nРодитель по @close устанавливает open=false. После вызова чему равен open?",
    "options": [
      "Остаётся true",
      "false (пользовательское событие получено напрямую, всплытие не нужно)",
      "Срабатывает клик DOM",
      "Ошибка: $emit отсутствует"
    ],
    "correctIndex": 1,
    "explanation": "$emit доставляет напрямую слушателю родительского компонента.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "options-api"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Какой список нагрузок собирает родитель после двух emit save(1), save(2) с обработчиком push($event)?",
    "options": [
      "[1]",
      "только 2",
      "[1, 2]",
      "Ошибка: второй emit игнорируется"
    ],
    "correctIndex": 2,
    "explanation": "Каждый emit вызывает слушателя со своей нагрузкой; обработчик накапливает обе.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Сценарий: необъявленный click на дочернем компоненте с несколькими корнями. У родителя обработчик @click. Поведение?",
    "options": [
      "Превращается в пропс click",
      "Резервируется автоматически",
      "Полностью отбрасывается",
      "Пробрасывается на все корни, как другие attrs (может срабатывать при клике по каждому корню)"
    ],
    "correctIndex": 3,
    "explanation": "Необъявленные слушатели считаются пробрасываемыми attrs; на дочерних компонентах с несколькими корнями они наследуются корнями (та же оговорка, что и для другого проброса).",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "Что рендерится? ``` <Card><template #header><h2>Top</h2></template><p>Body</p></Card> ``` Card: <slot name=\"header\">H</slot><slot>B</slot>",
    "options": [
      "Заголовок Top, затем Body",
      "H, затем Body (именованный слот игнорируется)",
      "Только Body",
      "Только Top"
    ],
    "correctIndex": 0,
    "explanation": "Именованный шаблон заполняет выход header; обычное содержимое заполняет выход по умолчанию.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Что рендерится без дочернего содержимого? Шаблон Child\n\n```\n<slot>Empty</slot>\n```",
    "options": [
      "Ничего",
      "Запасное содержимое Empty",
      "литерал slot",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Запасное содержимое рендерится, когда родитель ничего не передаёт.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Что получает содержимое родителя? ``` <List v-slot=\"{ item }\">{{ item.label }}</List> ``` List рендерит <slot :item=\"{label:'One'}\" />",
    "options": [
      "Экземпляр List",
      "литерал item",
      "One",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Пропсы слота с областью видимости приходят как аргумент слота, деструктурированный родителем.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "Сценарий: у родителя label=\"P\", у дочернего компонента label=\"C\", содержимое слота {{ label }}. Что рендерится в слоте?",
    "options": [
      "C из области видимости дочернего компонента",
      "Оба",
      "Пусто",
      "P из области видимости родителя (содержимое компилируется в родителе)"
    ],
    "correctIndex": 3,
    "explanation": "Содержимое слота вычисляется в области видимости родителя плюс пропсы слота, а не в данных дочернего компонента.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Что рендерится? У Child два выхода по умолчанию\n\n```\n<slot/><slot/>\n```\n\nсодержимое родителя <b>X</b>",
    "options": [
      "X дважды, дублируется",
      "X один раз (второй подавлен)",
      "Пусто",
      "Ошибка: дублирующийся слот"
    ],
    "correctIndex": 0,
    "explanation": "Каждый выход рендерит переданное содержимое независимо.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "Что рендерится? ``` <Layout><template #footer>Foot</template>Body</Layout> ``` У Layout есть только слот по умолчанию <slot>Def</slot>",
    "options": [
      "Foot",
      "Только Body (у содержимого footer нет выхода, поэтому оно не рендерится)",
      "Запасное содержимое Def (слот по умолчанию пуст)",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "У Layout есть только выход по умолчанию, поэтому там рендерится обычное содержимое Body; у содержимого #footer нет подходящего выхода, и оно не рендерится.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "Какой текст рендерится на каждой итерации? ``` <List v-for=\"e in entries\" :key=\"e.id\" v-slot=\"{item}\">{{ item.name }}</List> ``` Слот List для каждой записи :item=\"e\"",
    "options": [
      "Одно имя, повторённое",
      "литерал e.name",
      "Имя каждой записи по порядку",
      "Ничего"
    ],
    "correctIndex": 2,
    "explanation": "Родитель в цикле создаёт экземпляры List; каждый вызов слота с областью видимости передаёт элемент этой итерации.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Сценарий: родитель пишет <template v-slot:header> без сокращения # вокруг <h2>. Имя слота у Child — header. Что рендерится?",
    "options": [
      "Слот по умолчанию",
      "Ничего (v-slot:header недопустим)",
      "Литерал с двоеточием",
      "h2 в header"
    ],
    "correctIndex": 3,
    "explanation": "v-slot:header — это полная форма #header, и она заполняет именованный выход.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Что рендерится, когда родитель передаёт содержимое по умолчанию, а у дочернего компонента есть запасное?",
    "options": [
      "Переданное содержимое (запасное подавлено)",
      "Запасное содержимое",
      "Оба вместе",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Переданное содержимое заменяет запасное для этого слота.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "Что делает привязка пропса слота в дочернем компоненте? ``` <slot :user=\"{ name: 'Ada' }\" /> ``` у родителя v-slot=\"p\" {{ p.user.name }}",
    "options": [
      "p — это компонент",
      "Ada",
      "литерал объекта user",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Привязки на выходе слота становятся свойствами аргумента слота родителя.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Что рендерит leaf? Root вызывает provide(\"theme\",\"red\"), Middle (без provide) рендерит Leaf, Leaf вызывает inject(\"theme\")",
    "options": [
      "undefined",
      "blue по умолчанию",
      "red от ближайшего предка с provide",
      "Ошибка: отсутствует"
    ],
    "correctIndex": 2,
    "explanation": "Inject обходит предков и находит provide корня через промежуточные компоненты.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Что рендерится? ``` <script setup> import { provide, inject } from \"vue\" provide(\"n\", 7) const v = inject(\"n\", 0) </script> <template><p>{{ v }}</p></template> ``` в компоненте-потомке",
    "options": [
      "0 по умолчанию",
      "Ошибка: inject самого себя",
      "undefined",
      "7, предоставленное предком"
    ],
    "correctIndex": 3,
    "explanation": "Потомок находит provide предка; значение по умолчанию используется только когда ничего не предоставлено.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Сценарий: соседний компонент A предоставляет \"x\"=1, соседний компонент B инжектирует \"x\" со значением по умолчанию 9 (общий родитель, ни один не предок другого). Что получит B?",
    "options": [
      "9 по умолчанию / предупреждение об undefined (соседние компоненты не могут инжектировать)",
      "1 от соседнего компонента",
      "Значение родителя",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Область действия provide — только потомки; соседние компоненты не являются предками.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "Что происходит при обновлении обычного значения? Провайдер предоставляет строку theme=\"dark\"; позже провайдер меняет локальную переменную, но вызов provide выполнился один раз со строкой. Что увидит потомок?",
    "options": [
      "Живые обновления автоматически",
      "Устаревшее dark, если только предоставленное значение не ref/reactive",
      "undefined после изменения",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Обычные предоставленные значения — это снимки; для реактивности нужно предоставлять объект ref/reactive.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "Что рендерится после того, как потомок инкрементирует предоставленный ref? Родитель предоставляет count = ref(0), шаблон родителя {{count}}, leaf выполняет count.value++ по клику. Что покажет родитель?",
    "options": [
      "0 (устаревшее)",
      "Ошибка readonly",
      "1, оба используют один и тот же ref",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Предоставленный ref — общее живое состояние; родитель и leaf читают и пишут один и тот же ref.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "Сценарий: компонент предоставляет ключ, а затем инжектирует тот же ключ в собственный setup. Результат?",
    "options": [
      "Собственное предоставленное значение",
      "Всегда ошибка",
      "Значение DOM",
      "Промах/предупреждение (inject ищет у предков, а не у себя)"
    ],
    "correctIndex": 3,
    "explanation": "Provide для себя регистрирует значение для потомков; собственный inject ищет вверх.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "Что инжектирует leaf, когда middle перекрывает? Root задаёт theme red, Middle предоставляет theme blue, Leaf инжектирует",
    "options": [
      "blue от ближайшего провайдера",
      "red, побеждает корень",
      "undefined",
      "Оба объединены"
    ],
    "correctIndex": 0,
    "explanation": "Ближайший предок-провайдер побеждает и перекрывает более далёких.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "Что выведет inject(\"missing\",\"fb\")? Потомок без провайдера для missing",
    "options": [
      "undefined",
      "fb из аргумента по умолчанию",
      "Ошибка",
      "Строковый ключ missing"
    ],
    "correctIndex": 1,
    "explanation": "Второй аргумент используется, когда ни один предок не предоставляет ключ.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "Сценарий: провайдер передаёт readonly(state). Потомок пытается выполнить state.n=2. Что будет в режиме разработки и со значением?",
    "options": [
      "Запись проходит",
      "Родитель падает",
      "Предупреждение, запись заблокирована, значение не меняется через readonly-представление",
      "inject возвращает исходный объект"
    ],
    "correctIndex": 2,
    "explanation": "Readonly-представление блокирует запись с предупреждением в режиме разработки, при этом чтение остаётся живым.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "readonly"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "Что рендерится через ключ Symbol? Провайдер вызывает provide(SYM, \"lib\"), потомок вызывает inject(SYM) в шаблоне",
    "options": [
      "undefined, если только ключ не строка",
      "Ошибка: Symbol не разрешены",
      "[object Symbol]",
      "lib (та же ссылка на Symbol)"
    ],
    "correctIndex": 3,
    "explanation": "Ключи-идентификаторы Symbol совпадают по ссылке, что исключает коллизии.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Что рендерится после inc()? ``` <script setup> import { ref } from \"vue\" function useCounter(){ const n = ref(10); return { n, inc: () => n.value++ } } const { n, inc } = useCounter() </script> <template><button @click=\"inc\">{{ n }}</button></template> ```",
    "options": [
      "11",
      "10",
      "n как литерал",
      "Ошибка: деструктурированный ref"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённый ref остаётся живым в шаблоне (автоматически разворачивается), а inc изменяет .value.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "Сценарий: A и B независимо вызывают useCounter(), создавая собственный ref. A инкрементирует один раз. Что рендерит B?",
    "options": [
      "Общее инкрементированное",
      "Неизменное собственное начальное (состояние на каждый вызов)",
      "Ошибка: два вызова",
      "B повторяет A"
    ],
    "correctIndex": 1,
    "explanation": "Ref, созданные внутри тела композабла, принадлежат каждому вызывающему, если только они не общие на уровне модуля.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Что рендерится? Композабл возвращает ref(5) напрямую:\n\n```\nconst n = useCount();\n```\n\nшаблон {{ n }}",
    "options": [
      "undefined",
      "Объект Ref",
      "5",
      "useCount как литерал"
    ],
    "correctIndex": 2,
    "explanation": "Ref верхнего уровня в шаблоне разворачиваются автоматически, отображая 5.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "Сценарий: useDouble(source) с toValue(source)*2, source — геттер () => base.value, base меняется с 3 на 4. Что рендерится в doubled?",
    "options": [
      "6 (заморожено)",
      "3",
      "Ошибка: геттер не поддерживается",
      "8 после изменения base (геттер нормализуется реактивно)"
    ],
    "correctIndex": 3,
    "explanation": "Композаблы с MaybeRefOrGetter читают через toValue внутри вычисляемого свойства и остаются реактивными к источникам-геттерам.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "Сценарий: useMouse регистрирует обработчик в onMounted и не удаляет его. Компонент многократно размонтируется и монтируется заново. Последствие?",
    "options": [
      "Утекшие обработчики накапливаются (нет очистки)",
      "Vue удаляет автоматически",
      "Обработчики становятся пропсами",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Нужна симметричная очистка в onUnmounted; без удаления обработчики утекают.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "Сценарий: ref sharedCount уровня модуля в файле композабла; два компонента вызывают useShared(). Один инкрементирует. Что рендерит другой?",
    "options": [
      "Неизменное значение",
      "Инкрементированное общее значение",
      "Ошибка: ref модуля",
      "Оба сброшены"
    ],
    "correctIndex": 1,
    "explanation": "Состояние, созданное вне функции на уровне модуля, является общим синглтоном для всех вызывающих.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "Что произойдёт, если useFeature() (вызывающий onMounted/inject) вызвать внутри обработчика клика вместо setup?",
    "options": [
      "Работает как обычно",
      "Регистрируется на корне",
      "Хуки/inject не привязываются (нет активного экземпляра), предупреждение/ничего",
      "Становится глобальным"
    ],
    "correctIndex": 2,
    "explanation": "Композаблы, привязанные к экземпляру, нужно вызывать синхронно во время setup.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "Что покажет шаблон вызывающего? Композабл возвращает { doubled } — вычисляемое свойство от count = ref(2), увеличенного до 3. Чему равно doubled?",
    "options": [
      "4 (устаревшее)",
      "Ошибка: computed в объекте",
      "3",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Возвращённое вычисляемое свойство остаётся реактивным у вызывающего и пересчитывается от count=3.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "Сценарий: композабл деструктурирует объект options, переданный как обычный снимок {limit:1}; у родителя limit меняется на 5, но композабл использовал снимок. Поведение?",
    "options": [
      "Устаревшее 1 (для реактивных options нужны ref/геттер через toValue)",
      "Живые обновления",
      "Ошибка",
      "Пропс родителя автоматически"
    ],
    "correctIndex": 0,
    "explanation": "Обычные options-снимки замораживаются; для реактивных options нужна нормализация через ref/геттер.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "Что рендерится? ``` <script setup> import { ref } from \"vue\" function useTotal(initial){ const total = ref(initial); return total } const t = useTotal(9) </script> <template><p>{{ t }}</p></template> ```",
    "options": [
      "total как литерал",
      "9",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Возвращённый ref разворачивается в шаблоне до 9.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Что рендерит родитель после записи в model из дочернего компонента? ``` <script setup> const model = defineModel() function bump(){ model.value++ } </script> ``` У родителя <Child v-model=\"count\"/>, count=1, один клик по bump",
    "options": [
      "1",
      "model как литерал",
      "2 (обратный проход update:modelValue)",
      "Ошибка: запись в defineModel"
    ],
    "correctIndex": 2,
    "explanation": "Запись в ref model испускает update:modelValue, и родитель присваивает count=2.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "Какой текст останется после ввода \" hi \" (с пробелами) в <input v-model.trim=\"text\">?",
    "options": [
      "\" hi \" с пробелами",
      "Ошибка: trim не поддерживается",
      "Пусто",
      "\"hi\" обрезано при синхронизации"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор trim удаляет пробелы по краям привязанного значения.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "Когда обновится text с v-model.lazy после ввода \"a\" (ещё без blur/change)?",
    "options": [
      "Только по событию change (blur/enter)",
      "Сразу по input",
      "Никогда",
      "Только по клику"
    ],
    "correctIndex": 0,
    "explanation": "lazy переключает синхронизацию на событие change.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Что хранит agree у чекбокса, когда он отмечен? ``` <input type=\"checkbox\" v-model=\"agree\" true-value=\"yes\" false-value=\"no\"> ``` изначально agree равен \"no\"",
    "options": [
      "true (булево)",
      "Строку \"yes\", когда отмечен",
      "\"on\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Собственный true-value заменяет стандартное булево значение, когда флажок отмечен.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "Что хранит picked? У радио value a/b, v-model picked = ref(\"b\"), радио b отмечено в шаблоне. Что рендерится для picked?",
    "options": [
      "\"a\"",
      "true",
      "\"b\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Модель равна значению отмеченного радио b.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Какое значение будет после ввода 12px в текстовый input с v-model.number?",
    "options": [
      "\"12px\"",
      "Ошибка",
      "NaN",
      "12 (число, parseFloat)"
    ],
    "correctIndex": 3,
    "explanation": "Модификатор number применяет parseFloat, получая 12 из 12px.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Сценарий:\n\n```\n<Child v-model:title=\"page\"/>\n```\n\nс defineModel(\"title\") в дочернем компоненте; дочерний устанавливает title=\"New\". Чему равен page у родителя?",
    "options": [
      "New через update:title",
      "Не изменится",
      "Старое и New объединены",
      "Ошибка: именованная модель"
    ],
    "correctIndex": 0,
    "explanation": "Именованные модели испускают update:<name> в привязанную переменную родителя.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "Что хранит picked при множественном выборе после отметки A и C? picked=[], чекбоксы value A/B/C, v-model picked",
    "options": [
      "Строку \"AC\"",
      "Массив [\"A\",\"C\"]",
      "true",
      "Один последний C"
    ],
    "correctIndex": 1,
    "explanation": "Чекбоксы, привязанные к массиву, собирают отмеченные значения в порядке применения.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "Сценарий: дочерний компонент использует ручной шаблон: пропс modelValue + emit update:modelValue по input. У родителя v-model=\"name\". После ввода \"x\" name станет?",
    "options": [
      " undefined",
      "Только DOM",
      "\"x\" после присваивания по emit",
      "Ошибка: ручной шаблон"
    ],
    "correctIndex": 2,
    "explanation": "Ручной контракт повторяет defineModel: emit запускает присваивание в родителе.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "Что рендерится? ``` <input v-model=\"text\"> <p>{{ text }}</p> ``` text = ref(\"hi\"), пользователь вводит \"yo\", заменяя содержимое",
    "options": [
      "hi (устаревшее)",
      "hi yo",
      "Пусто",
      "yo (синхронизация по событию input)"
    ],
    "correctIndex": 3,
    "explanation": "Стандартный v-model синхронизируется по input, абзац перерисовывается в yo.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Что будет в DOM? ``` <script setup> const show = ref(false) </script> <template><p v-if=\"show\">A</p><p v-else>B</p></template> ```",
    "options": [
      "Только B (A удалён)",
      "Только A",
      "И A, и B",
      "Ни один"
    ],
    "correctIndex": 0,
    "explanation": "Ветка v-if при false отсутствует; ветка else отрисовывает B.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "Что отрисуется при day=\"Sat\"? ``` <p v-if=\"day === 'Weekday'\">Work</p><p v-else-if=\"day === 'Sat'\">Rest</p><p v-else>?</p> ```",
    "options": [
      "Работа",
      "Отдых (совпадает вторая ветка)",
      "?",
      "Ошибка сравнения строк в v-if"
    ],
    "correctIndex": 1,
    "explanation": "Равенство строк в ветке else-if выбирает «Отдых», когда day равен Sat.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "Сценарий: в input внутри ветки v-if ввели \"x\", ветка переключается выкл/вкл с тем же тегом и без key. Какое значение у input при возврате?",
    "options": [
      "x сохраняется",
      "x переносится в else",
      "Пусто/сброс (элемент создан заново)",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "v-if уничтожает DOM при false; при повторном создании это свежий элемент без введённого состояния (различие из-за key здесь не учитываем).",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "Какой стиль применится? ``` <script setup> const ok=false </script> <template><p v-show=\"ok\">x</p></template> ```",
    "options": [
      "Удаляется из DOM",
      "Ошибка: v-show false",
      "Только класс visibility: hidden",
      "Инлайновый стиль display:none, элемент остаётся"
    ],
    "correctIndex": 3,
    "explanation": "v-show сохраняет элемент и при false задаёт display:none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "Что отрисуется при ok=true? ``` <template v-if=\"ok\"><span>A</span><span>B</span></template> ```",
    "options": [
      "Элементы span A и B, без узла-обёртки",
      "Ничего, только обёртка",
      "Только A",
      "Шаблонный литерал"
    ],
    "correctIndex": 0,
    "explanation": "v-if на template группирует дочерние элементы под одним условием без DOM-обёртки.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Сценарий: два input с одинаковым тегом в if/else с разными key, в первый ввели \"x\", переключаем ветку. Какое значение у второго input?",
    "options": [
      "x переиспользуется",
      "Пусто (другой key вынуждает создать заново)",
      "x плюс предупреждение",
      "Общая модель"
    ],
    "correctIndex": 1,
    "explanation": "Изменившийся key не даёт переиспользовать элемент между ветками.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Что отрисуется при score ровно 70? ``` <p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>None</p> ```",
    "options": [
      "Золото",
      "Нет",
      "Серебро (70 удовлетворяет >= 70 в ветке else-if)",
      "Все ветки"
    ],
    "correctIndex": 2,
    "explanation": "Условие 90 не выполняется, затем 70 >= 70 проходит, поэтому отрисовывается ветка else-if с «Серебром».",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Что удаляется? ``` <p v-if=\"ok\">A</p><p v-show=\"ok\">B</p> ``` ok=false",
    "options": [
      "У обоих display: none",
      "Ни один",
      "A скрыт, B отсутствует",
      "A отсутствует в DOM, B присутствует, но скрыт"
    ],
    "correctIndex": 3,
    "explanation": "v-if удаляет; v-show скрывает стилем.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "Сценарий: ref show включает/выключает компонент; локальный счётчик дочернего компонента был равен 3 до выключения. Каким будет счётчик после включения (без KeepAlive)?",
    "options": [
      "Начальное значение счётчика (новый экземпляр)",
      "3 сохраняется",
      "Ошибка",
      "Счётчик родителя синхронизируется"
    ],
    "correctIndex": 0,
    "explanation": "Разборка через v-if уничтожает состояние экземпляра; повторное создание инициализирует его заново.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "components"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "Что отрисуется при count=0? ``` <p v-if=\"count\">Has</p><p v-else>Zero</p> ```",
    "options": [
      "Есть (0 истинно как строка)",
      "Ноль (0 ложно)",
      "Оба",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Истинность в JS: 0 ложно, поэтому отрисовывается ветка else.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "Какой текст отрисуется? ``` <template><span v-for=\"ch in 'abc'\" :key=\"ch\">{{ ch }}.</span></template> ```",
    "options": [
      "abc как одна строка",
      "a.b.c. (один span на каждый символ строки)",
      "Ошибка: строку нельзя перебрать",
      "3 элемента span только с индексами"
    ],
    "correctIndex": 2,
    "explanation": "Строковый источник в v-for перебирается посимвольно, при этом ch привязывается на каждой итерации.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Какой текст отрисуется? ``` <span v-for=\"n in 3\" :key=\"n\">{{ n }}</span> ```",
    "options": [
      "Ошибка: числовой источник",
      "012",
      "3 один раз",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "Числовой v-for перебирает от 1 до 3 включительно.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Что отрисуется? ``` <span v-for=\"(v,k,i) in {a:1,b:2}\" :key=\"k\">{{ i }}-{{ k }}={{ v }} </span> ```",
    "options": [
      "0-a=1 1-b=2",
      "a=1 b=2 без индексов",
      "Ошибка порядка объекта",
      "1-a=1 2-b=2"
    ],
    "correctIndex": 0,
    "explanation": "Псевдонимы для объекта идут в порядке перебора: значение, ключ, индекс.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "Сценарий: список [A,B] с key по id, локальный счётчик A равен 3, список перевёрнут. Где окажется счётчик/состояние?",
    "options": [
      "Остаётся на первой позиции",
      "Перемещается вместе с A на вторую позицию (идентичность по key)",
      "Теряется",
      "Копируется в оба"
    ],
    "correctIndex": 1,
    "explanation": "Стабильные key привязывают идентичность DOM/компонента к элементу данных при переупорядочивании.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "Сценарий: то же переупорядочивание, но key=index. Счётчик A равен 3 на позиции 0, список перевёрнут. Где окажется счётчик?",
    "options": [
      "Вместе с A на новой позиции",
      "Сбрасывается",
      "На позиции 0 у B (переиспользование по позиции)",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Key по индексу переиспользует по слоту, поэтому состояние привязано к позиции, а не к элементу.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> const nums=[3,1,2] </script> <template><span v-for=\"n in [...nums].sort((a,b)=>a-b)\" :key=\"n\">{{ n }}</span></template> ```",
    "options": [
      "312 исходный порядок",
      "21 3",
      "Ошибка sort в шаблоне",
      "123 отсортированная копия"
    ],
    "correctIndex": 3,
    "explanation": "Сортировка копии, созданной через spread, в выражении отрисовывает по возрастанию, не изменяя исходный массив.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "Какой текст после реактивного reverse? ``` <script setup> import {ref} from \"vue\" const items=ref([\"a\",\"b\"]) items.value.reverse() </script> <template><span v-for=\"i in items\" :key=\"i\">{{ i }}</span></template> ```",
    "options": [
      "ba",
      "ab",
      "Ошибка reverse",
      "Пусто"
    ],
    "correctIndex": 0,
    "explanation": "Реактивный reverse массива уведомляет об изменении, и строки отрисовываются в новом порядке со стабильными key.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "Что отрисуется для v-for по пустому массиву с окружающим текстом «Готово»?",
    "options": [
      "«Готово» плюс одна пустая строка",
      "Только «Готово», ноль строк",
      "Ошибка: пустой массив",
      "«Готово» повторяется"
    ],
    "correctIndex": 1,
    "explanation": "Пустой источник перебирается ноль раз.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "Что отрисуется? ``` <template v-for=\"i in [1,2]\" :key=\"i\"><b>{{ i }}</b><i>x</i></template> ```",
    "options": [
      "Одна пара b/i",
      "Ошибка: v-for на template",
      "Две пары: 1x и 2x, без обёртки",
      "Только элементы i"
    ],
    "correctIndex": 2,
    "explanation": "v-for на template повторяет дочерние элементы фрагмента для каждого элемента.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "Сценарий:\n\n```\n<li v-for=\"u in users\" v-if=\"u.active\">\n```\n\nзадумана фильтрация. Каковы результат, предупреждение и поведение с учётом приоритета во Vue3?",
    "options": [
      "Работает как фильтрация по элементам",
      "Только первый пользователь",
      "Активные показываются всегда",
      "v-if вычисляется до области псевдонима v-for: u не определён/ошибка — используйте обёртку template или фильтр в вычисляемом свойстве"
    ],
    "correctIndex": 3,
    "explanation": "Во Vue3 у v-if более высокий приоритет, что ломает фильтрацию на одном элементе, зависящую от псевдонима.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Что отрисуется после нажатия Enter в input, а затем клавиши \"a\"? ``` <script setup> import { ref } from \"vue\" const saved = ref(0) </script> <template><input @keyup.enter=\"saved++\"><p>{{ saved }}</p></template> ```",
    "options": [
      "1 (инкремент только от Enter; \"a\" отфильтрована)",
      "2 (срабатывает каждый keyup)",
      "0 (модификатор enter недопустим)",
      "Ошибка при keyup"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор клавиши .enter пропускает только keyup от Enter, поэтому нажатие \"a\" не увеличивает счётчик.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "Сценарий: у внешнего div обработчик @click, у внутренней button — @click.stop. Нажимаем кнопку: сработает ли внешний обработчик?",
    "options": [
      "Тоже сработает",
      "Не сработает (stopPropagation)",
      "Сработает дважды",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Модификатор stop не даёт событию всплыть до внешнего обработчика.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Что получает обработчик первым аргументом при @click=\"save\" (ссылка на метод)?",
    "options": [
      "Ничего",
      "Компонент",
      "Нативный объект Event",
      "Пропсы слота"
    ],
    "correctIndex": 2,
    "explanation": "Обработчикам-ссылкам на метод передаётся событие.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Какое значение передаётся при @click=\"save(item.id)\"?",
    "options": [
      "Только событие",
      "Функция save",
      "Ничего",
      "Вычисляется item.id; событие доступно как $event, если его передать"
    ],
    "correctIndex": 3,
    "explanation": "Инлайновые вызовы вычисляют явные аргументы в текущей области.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Сценарий: div @click.self=\"n++\", клик по внутреннему span (не по самому div). Чему станет равен n?",
    "options": [
      "Не изменится (self требует, чтобы целью был сам элемент)",
      "Увеличится",
      "Увеличится дважды",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Модификатор self игнорирует всплывшие события, у которых цель — потомок.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "Что произойдёт при нажатии только Enter и при Ctrl+Enter с @keydown.enter.exact=\"save\"?",
    "options": [
      "В обоих случаях save",
      "Только Enter вызывает save; Ctrl+Enter — нет (.exact запрещает лишнюю системную клавишу)",
      "Только Ctrl",
      "Ни в одном случае"
    ],
    "correctIndex": 1,
    "explanation": "exact требует точного набора модификаторов, поэтому Ctrl+Enter не попадает в обработчик обычного Enter.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "Что произойдёт при отправке формы с @submit.prevent=\"send\"?",
    "options": [
      "Страница перезагрузится, затем send",
      "send блокируется",
      "Действие по умолчанию отменено, send выполняется без навигации",
      "Только валидация"
    ],
    "correctIndex": 2,
    "explanation": "prevent вызывает preventDefault до обработчика/вместе с ним.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "Сценарий: @click=\"() => n++\" инлайновая стрелочная функция, два клика. Что отрисуется для n?",
    "options": [
      "0",
      "Ошибка: обработчик-стрелка",
      "Объект события",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Инлайновый обработчик-стрелка выполняется при каждом клике.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Что делает @[evt]=\"handler\" при evt=\"focus\"?",
    "options": [
      "Слушает событие focus, имя которого задаёт evt",
      "Недопустимое динамическое событие",
      "Привязывает класс focus",
      "Создаёт слот"
    ],
    "correctIndex": 0,
    "explanation": "Динамические аргументы v-on вычисляются в имя события.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "Сценарий: слушатель с capture на внешнем div @click.capture против обработчика всплытия на внутреннем элементе — каков порядок при клике по внутреннему?",
    "options": [
      "Сначала внутренний",
      "Сначала внешний capture (сверху вниз до всплытия на цели)",
      "Одновременно",
      "Ошибка: capture не поддерживается"
    ],
    "correctIndex": 1,
    "explanation": "Фаза capture проходит от предков вниз до обработчиков цели.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "Какой класс отрендерится? ``` <script setup> const active=true const error=false </script> <template><div :class=\"{active, error}\">x</div></template> ```",
    "options": [
      "active error",
      "только error",
      "только active",
      "Пусто"
    ],
    "correctIndex": 2,
    "explanation": "Ключи объекта с истинными значениями включаются; ложное error исключается.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Какой встроенный стиль отрендерится? ``` <script setup> const a = { color: \"red\" } const b = { background: \"yellow\" } </script> <template><div :style=\"[a, b]\">x</div></template> ```",
    "options": [
      "только color:red",
      "только background:yellow",
      "Оба стиля перезаписаны в пустоту",
      "color:red и background:yellow (неконфликтующие ключи объединяются)"
    ],
    "correctIndex": 3,
    "explanation": "Массивы стилей объединяют все объекты; переопределяются только конфликтующие свойства, более поздние элементы побеждают, а различные ключи из обоих объектов применяются.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Какие классы? ``` <div class=\"base\" :class=\"['extra', {on:true, off:false}]\">x</div> ```",
    "options": [
      "base extra on (статический класс объединён)",
      "только extra",
      "base on off",
      "только off"
    ],
    "correctIndex": 0,
    "explanation": "Статический класс объединяется с динамическими элементами массива/объекта; ложный off исключается.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "Какой стиль? ``` <script setup> const size=12 </script> <template><div :style=\"{fontSize: size + 'px'}\">x</div></template> ```",
    "options": [
      "font-size:12 (единица измерения не указана, недопустимо)",
      "font-size:12px",
      "Буквальная size",
      "класс size"
    ],
    "correctIndex": 1,
    "explanation": "Выражение присоединяет px, и результат привязывается как стиль font-size.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Какой стиль получится для числового size без px? ``` <div :style=\"{width: 10}\">x</div> ```",
    "options": [
      "width:10 без единицы, недопустимо, отбрасывается",
      "width:\"10\" буквальный текст",
      "width:10px добавляется автоматически для размерного свойства",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Vue добавляет px к числовым значениям для размерных свойств.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Сценарий: isActive меняется с true на false у\n\n```\n:class=\"{active:isActive}\".\n```\n\nКакой класс останется после этого?",
    "options": [
      "active остаётся",
      "Ошибка",
      "class=\"false\"",
      "active удаляется при патче"
    ],
    "correctIndex": 3,
    "explanation": "Динамические привязки классов сравниваются при каждом рендере, и ложные ключи удаляются.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "Какой стиль CSS-переменной? ``` <div :style=\"{'--theme': color}\">x</div> ``` color=\"red\"",
    "options": [
      "--theme:red установлен",
      "Недопустимое пользовательское свойство",
      "класс --theme",
      "Игнорируется"
    ],
    "correctIndex": 0,
    "explanation": "Ключи с дефисом передаются как пользовательские свойства CSS.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "Какой цвет? ``` <div :style=\"{color: warn ? 'red' : 'black'}\">x</div> ``` warn=false",
    "options": [
      "red",
      "black",
      "буквально warn",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Тернарное выражение выбирает привязанное значение black.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "Какие классы при вложенном массиве? ``` <div :class=\"[[ 'a', {b:true}], 'c']\">x</div> ```",
    "options": [
      "только a",
      "Только c",
      "a b c",
      "Ошибка вложенности"
    ],
    "correctIndex": 2,
    "explanation": "Вложенные массивы классов рекурсивно разворачиваются вместе с истинными ключами объектов.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "Статический стиль color:red вместе с\n\n```\n:style=\"{color:'blue'}\"\n```\n\nв результате даёт?",
    "options": [
      "red (побеждает статический)",
      "Без стиля",
      "Оба недопустимы",
      "blue (динамический переопределяет свойство)"
    ],
    "correctIndex": 3,
    "explanation": "Динамическая привязка стиля переопределяет совпадающие статические встроенные свойства, а остальные объединяет.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "После ввода \"x\" что покажет абзац? ``` <script setup> import {ref} from \"vue\" const text=ref(\"\") </script> <template><input v-model=\"text\"><p>{{ text }}</p></template> ```",
    "options": [
      "x (синхронизация с полем ввода)",
      "Пусто",
      "буквально text",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "По умолчанию синхронизация по событию input обновляет модель и абзац.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "Если отмечены чекбоксы A и C (значения A,B,C, v-model picked=[]), что содержит picked?",
    "options": [
      "\"A\" только последнее",
      "массив [\"A\",\"C\"]",
      "true",
      "{A:true,C:true}"
    ],
    "correctIndex": 1,
    "explanation": "Модель-массив чекбоксов собирает отмеченные значения.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "Чему равно typeof n после ввода 5 в поле с v-model.number (n — ref 0)? Шаблон {{ typeof n }}",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "Модификатор number преобразует числовой ввод в число.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Что изначально содержит select multiple? picked — ref [\"b\"], значения опций a/b/c",
    "options": [
      "undefined",
      "Все опции",
      "строка \"b\"",
      "[\"b\"] с выбранным b"
    ],
    "correctIndex": 3,
    "explanation": "Модель множественного select — это массив, соответствующий значениям выбранных опций.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Что отобразит textarea? bio — ref \"from model\", внутренний текст textarea \"inner\", v-model bio",
    "options": [
      "from model (побеждает модель)",
      "inner",
      "Оба объединены",
      "Пусто"
    ],
    "correctIndex": 0,
    "explanation": "v-model владеет значением textarea; внутренний текст игнорируется.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Сценарий: опции с :value=\"{id:2}\" — объекты, picked — ref на второй объект. У выбранной опции отображается её метка; какой тип у picked?",
    "options": [
      "Строка \"2\"",
      "Идентичность объекта {id:2}",
      "Индекс 1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Привязанный :value сохраняет идентичность объекта для сопоставления с моделью.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Сценарий: шаблон пытается\n\n```\n<input type=\"file\" v-model=\"pickedFile\">\n```\n\nпривязать выбранный файл. Почему в Vue это неправильный подход?",
    "options": [
      "v-model на полях file работает и сохраняет File",
      "Браузеры не позволяют устанавливать значения файловых полей из скрипта; обрабатывайте событие change и храните File/FormData самостоятельно",
      "Нужен .number",
      "vue-router блокирует файлы"
    ],
    "correctIndex": 2,
    "explanation": "Значения файловых полей нельзя задавать программно из соображений безопасности, поэтому в документации Vue вместо v-model используется обработчик change, который читает event.target.files в FormData.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "Сценарий: одиночный чекбокс с v-model agree (без массива), отмечен. Что в agree?",
    "options": [
      "массив [\"on\"]",
      "undefined",
      "строка \"checked\"",
      "true, логическое по умолчанию"
    ],
    "correctIndex": 3,
    "explanation": "Одиночный чекбокс по умолчанию даёт логическое true/false.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Что происходит при вводе в поле с v-model.lazy до blur/change?",
    "options": [
      "Модель не меняется до события change",
      "Модель обновляется на каждое нажатие клавиши",
      "Модель очищается",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "lazy откладывает синхронизацию до change.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Группа радиокнопок, picked — ref null, пользователь нажимает радиокнопку со значением \"b\". Что в picked?",
    "options": [
      "null",
      "\"b\"",
      "true",
      "Индекс 1"
    ],
    "correctIndex": 1,
    "explanation": "Выбор радиокнопки сохраняет её значение в модели.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "Куда вставляется узел DOM? ``` <Teleport to=\"body\"><p>Moved</p></Teleport> ```",
    "options": [
      "Только на месте",
      "Внутри тега Teleport в DOM",
      "Добавляется/перемещается в цель body",
      "Удаляется"
    ],
    "correctIndex": 2,
    "explanation": "Teleport физически размещает дочерние элементы в цели, а логический родитель остаётся.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "Где появится span при disabled=true? ``` <div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div> ```",
    "options": [
      "body",
      "head",
      "Нигде",
      "Внутри div на месте"
    ],
    "correctIndex": 3,
    "explanation": "disabled рендерит дочерние элементы в исходном месте.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "Сценарий: обработчик @click логического родителя обёрнут вокруг Teleport в body с кнопкой внутри. Нажатие на телепортированную кнопку: сработает ли обработчик логического родителя?",
    "options": [
      "Сработает (логическое всплытие сохранено)",
      "Не сработает (физическое дерево)",
      "Сработает дважды",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Teleport сохраняет логическое распространение событий к предкам.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "event-handling"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Два Teleport в body по порядку: сначала First, затем Second. Каков порядок в конце body?",
    "options": [
      "Second, затем First",
      "First, затем Second, добавлены по порядку",
      "Перемешаны случайно",
      "Только последний"
    ],
    "correctIndex": 1,
    "explanation": "Фрагменты добавляются к цели в порядке шаблона/монтирования.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Сценарий: у Teleport disabled меняется с true на false для компонента-счётчика со значением 3. Каким будет счётчик после перемещения?",
    "options": [
      "Сброшен в 0",
      "Дублирован",
      "Сохранён 3 (тот же экземпляр перемещён)",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Переключение размещения перемещает то же поддерево без повторного монтирования.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Что отрендерится, если open — ref false внутри Teleport? ``` <Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport> ```",
    "options": [
      "Modal в body",
      "Ошибка",
      "Modal на месте, скрыт",
      "Ничего не телепортируется (управляет v-if внутри)"
    ],
    "correctIndex": 3,
    "explanation": "v-if внутри Teleport как обычно управляет рендером дочерних элементов.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "v-if"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "Сценарий: Teleport to=\"#missing\", такого элемента нет и defer не указан. Что будет в режиме разработки?",
    "options": [
      "Предупреждение: цель не найдена, содержимое может оказаться не на месте",
      "Молча на месте",
      "Создаёт div #missing",
      "Всегда выбрасывает ошибку в setup"
    ],
    "correctIndex": 0,
    "explanation": "При отсутствии цели выводится предупреждение, так как размещение не может быть разрешено.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Сценарий: телепортированное содержимое читает provide из логического предка и получает через inject тему dark. Что отрендерится?",
    "options": [
      "undefined, контекст физического body",
      "dark через логический inject",
      "Ошибка: Teleport ломает inject",
      "тема body"
    ],
    "correctIndex": 1,
    "explanation": "Логическая иерархия (inject) не зависит от физического перемещения.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Что обновится? Телепортированный абзац {{ msg }}, msg — ref меняется с a на b, пока находится в body",
    "options": [
      "Заморожено a",
      "Дубликат на месте",
      "b (то же реактивное поддерево)",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Teleport не создаёт снимок; реактивность продолжает работать в цели.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "reactivity"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "Если у Teleport указан defer, а контейнер-цель рендерится позже в том же монтировании, куда будет размещено содержимое?",
    "options": [
      "Не удастся навсегда",
      "Отключено",
      "Отрендерится в head",
      "Разрешится после монтирования в цель"
    ],
    "correctIndex": 3,
    "explanation": "defer ждёт завершения основного монтирования, прежде чем разрешить цель.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "Что отображается, пока Async находится в ожидании? ``` <Suspense><template #default><Async/></template><template #fallback><p>Loading</p></template></Suspense> ```",
    "options": [
      "Запасной контент загрузки",
      "Частичный Async",
      "Пусто",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Граница в состоянии ожидания отображает запасной слот.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Сценарий: Async разрешается с\n\n```\n<p>Ready</p>.\n```\n\nЧто покажет Suspense после разрешения?",
    "options": [
      "Загрузка",
      "Основное готовое содержимое",
      "Оба друг над другом",
      "Пусто"
    ],
    "correctIndex": 1,
    "explanation": "Разрешённая граница заменяет запасной слот основным.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "Что отрендерится без асинхронных зависимостей? ``` <Suspense><template #default><p>{{x}}</p></template><template #fallback>Load</template></Suspense> ``` x=1",
    "options": [
      "Загрузка",
      "Ошибка",
      "1 сразу",
      "литерал x"
    ],
    "correctIndex": 2,
    "explanation": "Синхронное содержимое удовлетворяет границу без фазы ожидания.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "Сценарий: внешняя граница разрешена, асинхронный дочерний компонент внутреннего Suspense находится в ожидании внутри основного слота внешней. Что видно?",
    "options": [
      "Внутреннее содержимое частично",
      "Запасной контент всей внешней границы",
      "Пусто",
      "Содержимое внешней границы плюс запасной контент внутренней на её месте"
    ],
    "correctIndex": 3,
    "explanation": "Вложенные границы ожидают независимо каждая на своём месте.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "Сценарий: асинхронный setup() потомка завершается ошибкой, errorCaptured предка регистрирует перехват. Показывается ли запасной контент?",
    "options": [
      "Ошибка передаётся в errorCaptured (запасной контент предназначен для ожидания, а не для сбоя)",
      "Запасной контент навсегда, без ошибки",
      "Готовый пустой результат",
      "Цикл повторных попыток"
    ],
    "correctIndex": 0,
    "explanation": "Отклонение — это ошибка, а не ожидание; в дело вступает обработка ошибок.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Что отображается во время загрузки defineAsyncComponent без ожидания setup предка Suspense?",
    "options": [
      "Автоматически запасной контент",
      "Зависит от обработки loader/loadingComponent/delay самого асинхронного компонента",
      "Всегда ошибка",
      "Только пусто"
    ],
    "correctIndex": 1,
    "explanation": "У асинхронных компонентов есть собственные опции loading/delay/error, отличные от ожидания Suspense.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "Сценарий: key меняет корень поддерева основного слота Suspense на новый асинхронный компонент после разрешения. Что с границей?",
    "options": [
      "Навсегда сохраняет старое содержимое",
      "Падает",
      "Возвращается к запасному контенту, пока новый ожидает",
      "Показывает оба"
    ],
    "correctIndex": 2,
    "explanation": "Новая ожидающая зависимость снова переводит границу в ожидание.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Что отображается, пока из двух асинхронных соседей в одном основном слоте ожидает только один, а другой уже разрешён?",
    "options": [
      "Только разрешённый сосед",
      "Ошибка",
      "Оба частично",
      "Запасной контент границы, пока оба не готовы (атомарная граница)"
    ],
    "correctIndex": 3,
    "explanation": "Одна граница показывает запасной контент, пока не разрешится всё её основное поддерево.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Сценарий: сам запасной слот содержит асинхронный setup без вложенного Suspense. Результат?",
    "options": [
      "Неправильно приостанавливает или ломает границу — нужен собственный Suspense",
      "Работает как запасной контент на время ожидания",
      "Рендерится статично",
      "Teleport"
    ],
    "correctIndex": 0,
    "explanation": "Асинхронному содержимому в запасном слоте нужна собственная граница, чтобы ожидать независимо.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Сценарий SSR: раздел Suspense медленный, остальное быстрое при потоковой отдаче. Что попадёт в первый сброс ответа?",
    "options": [
      "Ничего, пока не завершится самое медленное",
      "Быстрые разделы отправляются потоком, медленная граница позже",
      "Ошибка требует renderToString",
      "Только запасной контент всей страницы"
    ],
    "correctIndex": 1,
    "explanation": "Потоковый SSR отправляет готовые границы постепенно.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "ssr"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "Сценарий: счётчик представления Alpha в KeepAlive увеличивается до 5, переключение на Beta, возврат к Alpha. Чему равен счётчик Alpha?",
    "options": [
      "Сброшен в 0",
      "Ошибка",
      "Сохранён 5 (закэшированный экземпляр)",
      "Счётчик Beta"
    ],
    "correctIndex": 2,
    "explanation": "Деактивированный экземпляр и состояние Alpha откладываются и при возврате восстанавливаются.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "Что выведется в лог, когда закэшированный потомок скрыт при переключении v-if в false? Присутствуют хуки onDeactivated/onUnmounted.",
    "options": [
      "unmounted",
      "Ничего",
      "mounted",
      "deactivated (не unmounted)"
    ],
    "correctIndex": 3,
    "explanation": "KeepAlive деактивирует закэшированных потомков вместо размонтирования.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "При include=\"Alpha\", Beta переключён прочь и обратно: что с локальным текстом Beta?",
    "options": [
      "Сброшен (Beta не кэшируется, размонтируется)",
      "Сохранён, как у Alpha",
      "Ошибка include",
      "Перенесён через Teleport"
    ],
    "correctIndex": 0,
    "explanation": "Несовпадающие компоненты не кэшируются и теряют состояние.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "При max=1: посещён A, затем B (вытесняет A), возврат к A. Что с состоянием A?",
    "options": [
      "Сохранено",
      "Сброшено заново (A вытеснен по LRU)",
      "Ошибка max",
      "Общее состояние B"
    ],
    "correctIndex": 1,
    "explanation": "Кэш сверх max вытесняет самую давнюю запись A.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "Порядок хуков при первом появлении потомка KeepAlive, логирующего mounted и activated?",
    "options": [
      "только activated",
      "activated, затем mounted",
      "mounted, затем activated",
      "Ни один"
    ],
    "correctIndex": 2,
    "explanation": "Новый кэшируемый потомок сначала монтируется, затем активируется; при повторном возврате происходит только активация.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "Сценарий: закэшированная страница в onActivated заново загружает список. После возврата через 1 ч mounted не выполняется, а activated выполняется. Эффект?",
    "options": [
      "Данные навсегда устаревшие",
      "Всё равно перемонтируется",
      "Ошибка",
      "Логика обновления в activated выполняется"
    ],
    "correctIndex": 3,
    "explanation": "activated — это точка обновления для закэшированных представлений.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "Что кэшируется? ``` <KeepAlive include=\"Alpha\"><component :is=\"view\"/></KeepAlive> ``` view = Beta, name = Beta",
    "options": [
      "Beta размонтируется обычным образом (не включён)",
      "Beta кэшируется",
      "Оба",
      "Ошибка dynamic"
    ],
    "correctIndex": 0,
    "explanation": "include сверяет имя компонента: Beta отсутствует в списке.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Сценарий: один и тот же тип компонента, параметр маршрута id меняется 1->2 при key=route.fullPath внутри KeepAlive роутера. Сколько экземпляров?",
    "options": [
      "Один переиспользованный",
      "Отдельные записи кэша на каждый key",
      "Ошибка fullPath key",
      "Параметры не кэшируются"
    ],
    "correctIndex": 1,
    "explanation": "key различает идентичность кэша для вариантов параметров.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Что происходит при переключении представления Alpha->Beta без KeepAlive и с ним (состояние)?",
    "options": [
      "В обоих случаях состояние сохранено одинаково",
      "С KeepAlive уничтожается быстрее",
      "Без KeepAlive: Alpha уничтожается; с ним: деактивируется и сохраняется",
      "Ошибка"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive заменяет размонтирование деактивацией для включённых потомков.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "Сценарий: exclude=\"Temp\", потомок с именем Temp внутри KeepAlive. Что с состоянием при переключении прочь и обратно?",
    "options": [
      "Сохранено",
      "Кэшируется в body",
      "Ошибка",
      "Сброшено (исключено)"
    ],
    "correctIndex": 3,
    "explanation": "exclude запрещает кэширование независимо от значений include по умолчанию.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "При show false->true с безымянным Transition какие классы применяются в начале входа? (классы CSS-перехода)",
    "options": [
      "v-enter-active + v-enter-from",
      "v-leave-active",
      "fade-enter",
      "только v-enter-to"
    ],
    "correctIndex": 0,
    "explanation": "Вход начинается с классов from и active, затем to заменяет from.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "Во время всего выхода какой класс остаётся применённым?",
    "options": [
      "v-enter-from",
      "v-leave-active",
      "v-enter-active",
      "appear"
    ],
    "correctIndex": 1,
    "explanation": "leave-active задаёт тайминг на протяжении всей фазы выхода.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "При mode=\"out-in\" и замене A->B через v-if каков порядок анимации?",
    "options": [
      "B входит, затем A выходит",
      "Оба одновременно",
      "A полностью выходит, затем B входит",
      "Без выхода"
    ],
    "correctIndex": 2,
    "explanation": "out-in выполняет выход до входа последовательно.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "При mode=\"in-out\" каков порядок при замене?",
    "options": [
      "A выходит, затем B",
      "Ошибка: in-out недопустим",
      "Оба входят",
      "B входит, пока A ещё присутствует, затем A выходит (перекрытие)"
    ],
    "correctIndex": 3,
    "explanation": "in-out начинает новый вход до завершения старого выхода.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "При :css=\"false\" хук выхода не вызвал done: что с уходящим элементом?",
    "options": [
      "Остаётся, пока не вызван done()",
      "Удаляется сразу",
      "Дублируется",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "JS-переходы ждут обратного вызова done, чтобы завершить последовательность фаз.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "Какие классы применяются при первом монтировании с appear и name=\"fade\"?",
    "options": [
      "Никакие",
      "fade-enter-from + fade-enter-active в начале",
      "fade-leave",
      "только v-enter"
    ],
    "correctIndex": 1,
    "explanation": "appear с заданным name запускает классы входа с префиксом при первой вставке.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Переупорядочивание TransitionGroup с key: какой класс анимирует перемещение?",
    "options": [
      "*-leave-to",
      "*-enter-active",
      "*-move",
      "appearing"
    ],
    "correctIndex": 2,
    "explanation": "Класс move управляет FLIP-анимацией позиции для переупорядоченных элементов с key.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Что происходит при show true->false в базовом Transition?",
    "options": [
      "Мгновенное исчезновение без классов",
      "Ошибка из-за правила одного потомка",
      "Элемент остаётся скрытым",
      "Классы выхода отрабатывают, затем элемент удаляется"
    ],
    "correctIndex": 3,
    "explanation": "Фаза выхода анимируется до окончательного удаления из DOM.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Сценарий: Transition оборачивает два соседних элемента, переключаемых через v-if (а не компонент с единственным корнем). Результат?",
    "options": [
      "Transition ожидает единственного потомка; потомок с несколькими корнями ломает поведение или даёт неопределённость — оберните в компонент или элемент",
      "Оба анимируются безупречно",
      "Анимируется только первый, по определению",
      "Всегда ошибка в продакшене"
    ],
    "correctIndex": 0,
    "explanation": "Transition анимирует по одному потомку за раз; для нескольких корней нужен компонент-обёртка или элемент.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "При name=\"fade\" CSS входа определяет\n\n```\n.fade-enter-active{transition:opacity .3s}.\n```\n\nКакие классы применяются: с каким префиксом?",
    "options": [
      "v-enter-active",
      "fade-enter-active",
      "enter-active",
      "transition"
    ],
    "correctIndex": 1,
    "explanation": "name задаёт пространство имён: сгенерированные классы получают префикс fade-.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Какой стиль применится после изменения значения на \"danger\"? ``` const vPaint = { updated(el, b) { el.style.color = b.value === \"danger\" ? \"red\" : \"black\" } } <p v-paint=\"level\">x</p> ``` level изначально равен \"safe\", затем установлен в \"danger\"",
    "options": [
      "Нет эффекта директивы (updated только логирует)",
      "Текст навсегда остаётся по умолчанию",
      "Цвет абзаца становится красным, когда updated видит danger",
      "Ошибка: updated не может задавать стили"
    ],
    "correctIndex": 2,
    "explanation": "Хук updated заново вычисляет binding.value при обновлениях хоста и красит в красный для danger, иначе в чёрный.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "Что выводится в лог? ``` <script setup> const kind = \"background\" const vColor = { mounted(el, b) { console.log(b.arg) } } </script> <template><p v-color:[kind]>x</p></template> ```",
    "options": [
      "\"[kind]\" буквально",
      "background (динамический аргумент, вычисленный из kind)",
      "x",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Аргументы директивы в квадратных скобках являются динамическими выражениями, поэтому [kind] вычисляется в \"background\" как binding.arg.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "После n 0->1, что выводит в лог директива updated? ``` const vLog={updated:(el,b)=>console.log(b.value)} const n=ref(0) <p v-log=\"n\">{{n}}</p> ``` клик увеличивает",
    "options": [
      "1 при обновлении",
      "Ничего (updated не для хоста)",
      "0 только при монтировании",
      "Ошибка: имя хука updated"
    ],
    "correctIndex": 0,
    "explanation": "Хук updated видит новое значение привязки после обновления хоста.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "Что происходит? ``` const vMark = { beforeMount(el) { el.dataset.prepped = \"yes\" } } <p v-mark>text</p> ```",
    "options": [
      "Ошибка: beforeMount не является хуком директивы",
      "Флаг dataset устанавливается до того, как элемент вставлен в родителя",
      "Ничего, пока не произойдёт updated",
      "Элемент удаляется"
    ],
    "correctIndex": 1,
    "explanation": "beforeMount — допустимый хук директивы, который выполняется до вставки, поэтому подготовительные записи в DOM, такие как флаги dataset, происходят до монтирования.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Чему равно String(binding.modifiers.right) для <p v-mark.right>? Хук mounted директивы выводит это в лог",
    "options": [
      "\"right\"",
      "\"false\"",
      "\"true\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Модификаторы после точки — это булевы флаги в binding.modifiers.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Обычная функция-директива\n\n```\nconst vLog=(el,b)=>console.log(\"u\"+b.value);\n```\n\nn меняется 0->1, обновление хоста. Логи?",
    "options": [
      "Только монтирование",
      "Ничего",
      "Только размонтирование",
      "Вызовы при монтировании и обновлении"
    ],
    "correctIndex": 3,
    "explanation": "Сокращение в виде функции выполняется при mounted и updated.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Сценарий: директива добавляет обработчик window в mounted и удаляет в beforeUnmount. Хост удалён: что с обработчиком?",
    "options": [
      "Удалён в хуке beforeUnmount",
      "Утекает",
      "Работает вечно",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "beforeUnmount — точка очистки директивы.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "Чему равно binding.oldValue при первом логе в mounted для v-log=\"5\"?",
    "options": [
      "5",
      "undefined",
      "0",
      "Element"
    ],
    "correctIndex": 1,
    "explanation": "При первоначальном монтировании предыдущего значения не существует.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "Сценарий:\n\n```\napp.directive(\"hide\", {mounted(el){el.style.display=\"none\"}}),\n```\n\nшаблон <p v-hide>x</p>. Что отрендерится?",
    "options": [
      "Видимый x",
      "Ошибка глобальной директивы",
      "Скрытый p (директива применена)",
      "Слот"
    ],
    "correctIndex": 2,
    "explanation": "Определение глобальной директивы срабатывает при любом использовании v-hide.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "Что выводится в лог? ``` const vTag={mounted:(el)=>console.log(el.tagName)} <input v-tag> ```",
    "options": [
      "undefined",
      "input в нижнем регистре",
      "div",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "el.tagName для HTML-элементов в верхнем регистре; директива получает настоящий элемент.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Что отрендерится? ``` <script> const mixin={data:()=>({count:1,x:1})} export default { mixins:[mixin], data:()=>({count:2}), template:\"{{count}}-{{x}}\" } </script> ```",
    "options": [
      "2-1 (компонент побеждает для count, x из миксина сохраняется)",
      "1-1",
      "2-2",
      "Ошибка слияния"
    ],
    "correctIndex": 0,
    "explanation": "Данные объединяются, при этом значения компонента переопределяют одинаковые ключи.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Какое приветствие отрендерится? Метод greet миксина возвращает \"mixin\", greet компонента — \"component\", шаблон {{greet()}}",
    "options": [
      "mixin",
      "component (переопределение по тому же ключу)",
      "Оба объединены",
      "Ошибка конфликта"
    ],
    "correctIndex": 1,
    "explanation": "Опции методов переопределяются по ключу, в отличие от композиции хуков жизненного цикла.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Порядок логов хуков? mounted миксина логирует mixin, mounted компонента логирует comp",
    "options": [
      "только comp",
      "comp, затем mixin",
      "mixin, затем comp",
      "Ошибка: оба"
    ],
    "correctIndex": 2,
    "explanation": "Хуки жизненного цикла объединяются, миксин выполняется первым.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "lifecycle"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "Два миксина: a x=10, b x=20, плюс компонент без x. Какое x отрендерится?",
    "options": [
      "10, побеждает первый",
      "Оба",
      "Ошибка",
      "20, побеждает последний миксин"
    ],
    "correctIndex": 3,
    "explanation": "При слиянии более поздние миксины переопределяют более ранние для одного и того же ключа data.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Сценарий: метод миксина label() возвращает \"from mixin\", компонент его не переопределяет. Шаблон {{label()}}?",
    "options": [
      "from mixin",
      "Ошибка",
      "undefined",
      "литерал label"
    ],
    "correctIndex": 0,
    "explanation": "Не конфликтующие методы миксина доступны в экземпляре.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "И миксин, и компонент наблюдают за n с логированием. n меняется: какие логи?",
    "options": [
      "Только компонент",
      "Оба обработчика (watch объединяется в массив)",
      "Только миксин",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Опции watch объединяются, а не переопределяются.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "watchers"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "Сценарий:\n\n```\napp.mixin({created(){log}})\n```\n\nглобально. Каждый созданный компонент логирует?",
    "options": [
      "Только корневой",
      "Никакой, в Vue3 удалено",
      "Каждый экземпляр компонента",
      "Только маршруты"
    ],
    "correctIndex": 2,
    "explanation": "Глобальные миксины сливаются во все компоненты.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "extends base с data {msg:\"base\"}, data компонента {extra:1}. Шаблон {{msg}}?",
    "options": [
      "Ошибка: extends не поддерживается",
      "extra",
      "Пусто",
      "base (объединено)"
    ],
    "correctIndex": 3,
    "explanation": "extends сливает обычные опции под опциями компонента.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "Сценарий: два компонента используют одну и ту же фабрику data миксина со значением count 0. Экземпляр A увеличивает счётчик. Чему равно count у B?",
    "options": [
      "0, собственный объект фабрики",
      "Общий увеличенный счётчик",
      "Ошибка",
      "Оба сброшены"
    ],
    "correctIndex": 0,
    "explanation": "Функция data для каждого экземпляра изолирует состояние, несмотря на общее определение миксина.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "Миксин определяет проп size со значением по умолчанию 1, компонент определяет size со значением по умолчанию 9 (родительское значение отсутствует). Какой size отрендерится?",
    "options": [
      "1 из миксина",
      "9, побеждает определение компонента",
      "Ошибка конфликта",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Объявление пропа в компоненте переопределяет одноимённое определение в миксине.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "props"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Что отрендерится после увеличения при монтировании? ``` <script> export default { data(){return{n:0}}, methods:{add(){this.n++}}, mounted(){this.add()} } </script> <template>{{n}}</template> ```",
    "options": [
      "0",
      "Ошибка: this не привязан",
      "1",
      "n буквально"
    ],
    "correctIndex": 2,
    "explanation": "Методы Options API привязаны к экземпляру; mounted вызывает add, увеличивая реактивные данные.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "Сценарий: const add=this.add извлечён в mounted (метод объекта), затем вызывается add(). Работает?",
    "options": [
      "Ошибка: this не определён",
      "Привязывается к DOM",
      "Только стрелочные методы",
      "Работает: методы автоматически привязаны к экземпляру"
    ],
    "correctIndex": 3,
    "explanation": "Vue привязывает методы, поэтому отделённые ссылки сохраняют this экземпляра.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Что выводится в лог при создании и при изменении? ``` <script> export default { data(){ return { n: 2 } }, watch: { n: { handler(now, before){ console.log(now, before) }, immediate: true } } } </script> ``` затем n установлен в 5",
    "options": [
      "2 undefined сразу, затем 5 2",
      "только 5 2",
      "Ничего до изменения",
      "Ошибка: immediate в объекте watch"
    ],
    "correctIndex": 0,
    "explanation": "watch в форме объекта с immediate:true срабатывает при создании с undefined в качестве предыдущего значения, затем при изменениях с парами новое/старое.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "Что выводится в лог, когда n меняется 2->5?\n\n```\nwatch:{n(now,before){console.log(now,before,this.n)}}\n```",
    "options": [
      "2 5 2",
      "5 2 5",
      "Ничего",
      "Ошибка: аргументы обработчика"
    ],
    "correctIndex": 1,
    "explanation": "Обработчик watch из Options API получает новое, старое и привязанный к экземпляру this, показывающий новое значение.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Сценарий: у двух экземпляров компонента данные count независимы. A увеличивается до 1. А у B?",
    "options": [
      "1, общий объект",
      "Ошибка: общий",
      "0 (фабрика data для каждого экземпляра)",
      "Оба родительские"
    ],
    "correctIndex": 2,
    "explanation": "data компонента должна быть функцией, возвращающей новый объект для каждого экземпляра.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Что отрендерится после клика add (n начинается с 1)? В Options API кнопка @click=\"add\" {{n}}",
    "options": [
      "1",
      "Ошибка: метод не найден",
      "add буквально",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Ссылка на метод реактивно увеличивает this.n.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "Сценарий: код очистки использует имя хука destroyed() в Options API Vue3. Выполнится ли он при размонтировании?",
    "options": [
      "Нет, переименован в unmounted; destroyed не вызывается",
      "Да, это псевдоним",
      "Только в режиме разработки",
      "Только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "В Vue3 destroyed переименован в unmounted.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Что произойдёт при использовании фильтра {{ msg | capitalize }} в Vue3?",
    "options": [
      "Работает как в Vue2",
      "Удалено: фильтры больше не поддерживаются, используйте метод или вычисляемое свойство",
      "Автоматический метод",
      "Только SSR"
    ],
    "correctIndex": 1,
    "explanation": "В Vue3 шаблонные фильтры удалены; вместо них вызывайте функции.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Сценарий: в Options API Vue3 обращаются к $listeners в ожидании объекта обработчиков родителя. Какое значение?",
    "options": [
      "Отдельный объект $listeners",
      "Узлы DOM",
      "Undefined/объединено в $attrs (обработчики являются сквозными атрибутами)",
      "Всегда ошибка"
    ],
    "correctIndex": 2,
    "explanation": "В Vue3 $listeners объединён в $attrs.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "emits"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Что отрендерится? mounted измеряет offsetWidth у this.$refs.box после того, как монтирование добавляет класс. Доступна ли ссылка на DOM?",
    "options": [
      "null в mounted",
      "Только в updated",
      "Ошибка: $refs удалён",
      "Элемент доступен в mounted"
    ],
    "correctIndex": 3,
    "explanation": "Ссылки шаблона заполняются после первоначального монтирования.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "Что отрисуется при клике на inc? ``` <script> import { ref } from \"vue\" export default { setup() { const count = ref(10); const inc = () => count.value++; return { count, inc } }, template: '<button @click=\"inc\">{{ count }}</button>' } </script> ```",
    "options": [
      "11 (возвращённые привязки доступны в шаблоне; ref развёрнут)",
      "объект ref count",
      "Ошибка: привязкам setup нужен .value в шаблоне",
      "10 зафиксировано"
    ],
    "correctIndex": 0,
    "explanation": "Привязки, возвращённые из setup, попадают в шаблон с разворачиванием ref верхнего уровня, поэтому inc обновляет отображаемое 11.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "templates"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "Что отрисуется? ``` <script> import { h, ref } from \"vue\" export default { setup() { const n = ref(3); return () => h(\"p\", n.value) } } </script> ```",
    "options": [
      "Текст объекта ref",
      "<p>3</p> из возвращённой функции рендера",
      "литерал setup",
      "Ошибка: setup должен возвращать привязки"
    ],
    "correctIndex": 1,
    "explanation": "setup() может возвращать функцию рендера напрямую; она замыкается на ref и рендерит его текущее значение.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Какой порядок логов хуков? ``` onBeforeMount log before; onMounted log mounted ``` в script setup",
    "options": [
      "mounted, затем before",
      "Только mounted",
      "before, затем mounted",
      "только setup"
    ],
    "correctIndex": 2,
    "explanation": "Хук before-mount срабатывает раньше mounted в жизненном цикле.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Сценарий: async setup ожидает загрузку user; рендер внутри default-слота Suspense. Что показывается, пока запрос в ожидании?",
    "options": [
      "ошибка user.name",
      "только SSR",
      "Пусто навсегда",
      "fallback у Suspense"
    ],
    "correctIndex": 3,
    "explanation": "Асинхронный setup приостанавливается до ближайшего fallback у Suspense.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "Родитель меняет проп count 3->8, в дочернем script setup деструктуризация\n\n```\nconst {count}=defineProps([\"count\"])\n```\n\nШаблон Vue3.5 {{count}}. Что отрисуется?",
    "options": [
      "8 — деструктурированный проп остаётся реактивным",
      "3 зафиксировано",
      "Ошибка деструктуризации",
      "объект ref count"
    ],
    "correctIndex": 0,
    "explanation": "В Vue3.5 деструктурированные пропсы остаются реактивными к обновлениям родителя.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "Сценарий: setup() возвращает объект привязок {count} (не SFC), шаблон использует ref count. Шаблон показывает развёрнутое значение?",
    "options": [
      "Объект ref",
      "Числовое значение",
      "Ошибка привязок",
      "литерал count"
    ],
    "correctIndex": 1,
    "explanation": "Возвращённые привязки попадают в рендер/шаблон с разворачиванием ref.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Чему равно this внутри стрелочной функции/функции setup() в области видимости модуля?",
    "options": [
      "Прокси экземпляра",
      "Родитель",
      "undefined (в setup нет this)",
      "DOM"
    ],
    "correctIndex": 2,
    "explanation": "setup из Composition API не полагается на this.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "Сценарий: setup вызывается один раз, изменения пропа вызывают рендер, но setup не перезапускается. Сохраняется ли локальный ref, созданный в setup?",
    "options": [
      "Сбрасывается при каждом рендере",
      "Сохраняется только вычисляемое свойство",
      "Ошибка",
      "Сохраняется между обновлениями"
    ],
    "correctIndex": 3,
    "explanation": "Инициализация setup выполняется один раз на экземпляр; ref сохраняются.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "reactivity"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Что делает context.emit в обычном setup(props, ctx)? Обработчик @save у родителя получает аргумент 5 через\n\n```\nctx.emit(\"save\",5)\n```",
    "options": [
      "Родитель получает 5",
      "Ничего",
      "Событие DOM",
      "Ошибка из-за ctx"
    ],
    "correctIndex": 0,
    "explanation": "emit из контекста setup — это эмиттер событий компонента.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "emits"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "Сценарий: composable, вызванный в setup, регистрирует onUnmounted для очистки таймера. Очистит ли удаление компонента таймер?",
    "options": [
      "Нет, хуки вне setup",
      "Да, очистка выполнится",
      "Таймер всегда утекает",
      "Ошибка в composable"
    ],
    "correctIndex": 1,
    "explanation": "Синхронная регистрация в setup привязывает жизненный цикл к экземпляру.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "Что отрисуется? ``` <script setup> const greet=(name)=>\"Hello \"+name </script> <template>{{ greet(\"Vue\") }}</template> ```",
    "options": [
      "Функция",
      "литерал greet",
      "Hello Vue",
      "Ошибка setup в шаблоне"
    ],
    "correctIndex": 2,
    "explanation": "Привязки setup верхнего уровня доступны в шаблоне SFC и вызываемы.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Какие абзацы станут красными? ``` <template><p>inside</p></template> <style scoped>p{color:red}</style> ``` и ещё <p>outside</p> у родителя после компонента",
    "options": [
      "Оба красные",
      "Ни один",
      "Только внешний",
      "Только p внутри компонента"
    ],
    "correctIndex": 3,
    "explanation": "Локальные стили компонента добавляют атрибут с хешем, который совпадает только с его собственными элементами.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Какой класс получит элемент? ``` <style module>.title{color:red}</style> <template><h1 :class=\"$style.title\">T</h1></template> ```",
    "options": [
      "Хешированный класс title, сгенерированный CSS-модулем",
      "литерал title",
      "Без класса",
      "module title"
    ],
    "correctIndex": 0,
    "explanation": "$style.title соответствует сгенерированному локальному имени класса.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "Сценарий: ref в шаблоне родителя обращается к открытому дочерним {n:5} через defineExpose. Родитель читает childRef.value.n?",
    "options": [
      "undefined (закрыто)",
      "5, значение открыто",
      "Элемент DOM",
      "Ошибка defineExpose"
    ],
    "correctIndex": 1,
    "explanation": "defineExpose делает выбранные привязки доступными через ref и прокси родителя.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "ref"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Сценарий: в SFC нет defineExpose, ref родителя на дочерний компонент обращается к childRef.value.secretState. Результат?",
    "options": [
      "Секретное значение",
      "Весь setup",
      "undefined (не открыто в script setup)",
      "DOM"
    ],
    "correctIndex": 2,
    "explanation": "script setup по умолчанию закрыт; границу пересекает только defineExpose.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Что объявляет generic=\"T extends {id:number}\" в script setup?",
    "options": [
      "Тип CSS",
      "Имя слота",
      "Параметр маршрута",
      "Обобщённый типовой параметр T для типизации пропсов/emits компонента"
    ],
    "correctIndex": 3,
    "explanation": "Атрибут generic объявляет обобщённые типовые переменные SFC с ограничениями для типизации.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Сценарий: обычный\n\n```\n<style>p{color:red}</style>\n```\n\nв дочернем SFC, у родителя тоже есть элементы p. Какого цвета p у родителя?",
    "options": [
      "Красный глобально (стиль без scoped протекает)",
      "Не затронут из-за scoped",
      "Синий",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Стили SFC без scoped становятся глобальными после подключения.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Какой класс получит <span>, если в локальном стиле дочернего компонента есть :slotted(span), а родитель передаёт <span> в слот?",
    "options": [
      "Без стиля, span родителя",
      "Со стилем через селектор :slotted",
      "Ошибка slotted",
      "Только корень дочернего"
    ],
    "correctIndex": 1,
    "explanation": ":slotted нацеливается на элементы слота, переданные родителем, из локальных стилей.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "slots"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Сценарий: используется <style lang=\"scss\">, но sass не установлен в проекте Vite + Vue. Что при сборке?",
    "options": [
      "Работает из коробки",
      "Стиль молча отбрасывается",
      "Ошибка: препроцессор отсутствует",
      "Запасной вариант во время выполнения"
    ],
    "correctIndex": 2,
    "explanation": "Препроцессоры для lang — внешние зависимости, они не встроены.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "В SFC есть и <script> export default {name:\"Card\"}, и логика <script setup>. Какое имя покажут инструменты разработчика?",
    "options": [
      "undefined",
      "Ошибка: два script",
      "имя файла setup игнорируется всегда",
      "Card из name обычного script"
    ],
    "correctIndex": 3,
    "explanation": "Сосуществующий обычный script может задавать options/name, пока setup содержит композиционную логику.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "Сценарий: useCart() возвращает toRefs(state), поэтому шаблоны используют ref { total, count }. Код устанавливает\n\n```\ntotal.value = 50\n```\n\nв действии акции. Чему равно state.total?",
    "options": [
      "50 (ref из toRefs записывает в реактивный источник)",
      "0 (ref хранит снимок)",
      "Ошибка: нельзя записывать в ref из toRefs",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Ref из toRefs — это двусторонняя привязка к свойствам источника, поэтому запись total.value обновляет state.total и всех потребителей, которые его читают.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Что отрисуется после state.x=5? ``` import {reactive,toRefs} const state=reactive({x:1}) const {x}=toRefs(state) <template>{{x}}</template> ```",
    "options": [
      "1",
      "5",
      "литерал x",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Ref остаётся синхронизированным при изменении свойства источника.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Какое значение получится через toRef(getter)? ``` import {ref,toRef} const source=ref(2) const doubled=toRef(()=>source.value*2) source.value=3 console.log(doubled.value) ```",
    "options": [
      "4",
      "undefined",
      "6",
      "Ошибка: getter в toRef"
    ],
    "correctIndex": 2,
    "explanation": "toRef с getter создаёт реактивный ref, отслеживающий вычисления по источнику.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "Сценарий:\n\n```\nconst {a}=toRefs(reactive({a:1}));\n```\n\nпростая копия {...state} отвязана, a изменён. Синхронизируется ли a из toRefs с state.a?",
    "options": [
      "Версия из копии",
      "Обе синхронизированы",
      "Ошибка",
      "a связан с оригиналом (копия отвязана)"
    ],
    "correctIndex": 3,
    "explanation": "toRefs связывает со слотами оригинала, в отличие от снимков, созданных копированием.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "Что отрисуется? ``` const state=reactive({n:1}) const {n}=toRefs(state) n.value=6 <template>{{state.n}}</template> ```",
    "options": [
      "6",
      "1",
      "литерал n",
      "Ошибка: ref только для чтения"
    ],
    "correctIndex": 0,
    "explanation": "Запись в ref из toRefs синхронно обновляет объект-источник.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "Сценарий: toRef(obj,\"missing\") читается до появления ключа, шаблон {{refVal}}. Что покажет?",
    "options": [
      "Ошибка",
      "undefined/пусто",
      "литерал missing",
      "Создаст ключ со значением 0"
    ],
    "correctIndex": 1,
    "explanation": "Ref на отсутствующее свойство читает undefined, пока оно не задано.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "Что произойдёт при записи в ref из toRefs(readonlyObj)?",
    "options": [
      "Запись пройдёт",
      "Создаст реактивный объект",
      "Будет заблокировано/предупреждение readonly, как у источника",
      "Ошибка: toRefs для readonly"
    ],
    "correctIndex": 2,
    "explanation": "Ref, производные от readonly-источника, остаются представлениями только для чтения.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "readonly"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Сценарий: toRefs(state) уже вызван, затем добавлен state.newKey=1. Есть ли в возвращённом наборе ref newKey?",
    "options": [
      "Да, автоматически",
      "Только для массивов",
      "Ошибка при добавлении",
      "Нет: ключи зафиксированы на момент вызова"
    ],
    "correctIndex": 3,
    "explanation": "toRefs перечисляет существующие ключи один раз.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "Что отрисуется для пропа через toRefs? ``` const {count}=toRefs(props) template {{count}} parent changes 1->2 ```",
    "options": [
      "2: ref пропа связан",
      "1 зафиксировано",
      "объект count",
      "Ошибка: props в toRefs"
    ],
    "correctIndex": 0,
    "explanation": "toRefs(props) сохраняет реактивность каждого пропа в классическом setup.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "Что выведется в лог? ``` import {reactive,toRefs} const s=reactive({a:1}) const refs=toRefs(s) refs.a.value=4 console.log(s.a) ```",
    "options": [
      "1",
      "4",
      "undefined",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Объект ref записывает значения напрямую в реактивный источник.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Что отрендерится? ``` <script setup> import {readonly} from \"vue\" const r=readonly({n:1}) r.n=2 </script> <template><p>{{r.n}}</p></template> ```",
    "options": [
      "2",
      "Ошибка, падение в продакшене",
      "1, запись заблокирована",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Прокси readonly блокирует присваивание (в режиме разработки выводит предупреждение), значение остаётся прежним.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Чему равно original.n после попытки ro.n=9? ``` const original=reactive({n:1}) const ro=readonly(original) ro.n=9 console.log(original.n) ```",
    "options": [
      "9",
      "undefined",
      "Ошибка",
      "1, без изменений"
    ],
    "correctIndex": 3,
    "explanation": "Запись через readonly-представление не доходит до целевого объекта.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "Что отрендерится после попытки вложенной записи? ``` const ro=readonly({nested:{n:1}}) ro.nested.n=2 <template>{{ro.nested.n}}</template> ```",
    "options": [
      "1, глубокая readonly блокирует запись",
      "2, глубокая изменяемость",
      "Всегда ошибка",
      "Пусто"
    ],
    "correctIndex": 0,
    "explanation": "Глубокая readonly оборачивает и вложенные чтения, поэтому вложенная запись блокируется.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "Что выведется в лог? ``` import {readonly,isReadonly} const ro=readonly({n:1}) console.log(isReadonly(ro), isReadonly({n:1})) ```",
    "options": [
      "true true",
      "true false",
      "false true",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "isReadonly определяет только объект, обёрнутый в прокси.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Сценарий:\n\n```\nshallowReadonly({nested:{n:1}})\n```\n\nзапись на верхнем уровне заблокирована, а вложенная?",
    "options": [
      "Обе заблокированы",
      "Верхняя проходит",
      "Вложенная проходит (вложенный объект обычный)",
      "Ошибка поверхностной readonly"
    ],
    "correctIndex": 2,
    "explanation": "Поверхностная readonly защищает только корневой уровень.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Сценарий: провайдер передаёт readonly(state); исходный state.n меняется у провайдера. Что покажет шаблон потомка?",
    "options": [
      "Замороженное начальное значение",
      "Ошибка внедрения readonly",
      "undefined",
      "Обновлённое значение вживую (чтения отслеживают источник)"
    ],
    "correctIndex": 3,
    "explanation": "Readonly-представление реактивного источника остаётся живым для чтений.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "provide-inject"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Что произойдёт при\n\n```\ntoRaw(readonlyObj).n=5\n```\n\nа затем чтении оригинала?",
    "options": [
      "Запись в сырой объект обходит прокси, читается 5",
      "По-прежнему заблокировано",
      "Ошибка toRaw readonly",
      "Клон, отдельно"
    ],
    "correctIndex": 0,
    "explanation": "toRaw возвращает целевой объект; держа его в руках, можно обойти защиту (аварийный выход).",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Что отрендерится? Родитель передаёт readonly ref count; шаблон потомка читает его, родитель увеличивает источник. Что покажется?",
    "options": [
      "Только начальное значение",
      "Обновлённое значение count",
      "undefined",
      "Ошибка readonly ref"
    ],
    "correctIndex": 1,
    "explanation": "readonly(ref) - живое представление: обновляет потомков, блокируя их записи.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Сценарий: потомок получает объект пропа readonly и в режиме разработки пытается присвоить вложенное свойство в методе. Каково поведение?",
    "options": [
      "Родитель обновится",
      "Бросит исключение в продакшене",
      "Предупреждение и блокировка; вместо этого нужен emit",
      "Молча сохранится"
    ],
    "correctIndex": 2,
    "explanation": "Readonly сигнализирует, что писать может только владелец - через события или действия.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "props"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "Что такое isProxy(readonly({})) по сравнению с isReactive?",
    "options": [
      "Оба false",
      "Ошибка",
      "isReactive true",
      "isProxy true, isReactive false (разновидность readonly)"
    ],
    "correctIndex": 3,
    "explanation": "isProxy - общий детектор прокси; проверки разновидностей различают readonly и reactive.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "Что выведется в лог? ``` <script setup> import { ref, watchEffect } from \"vue\" const a = ref(1) const b = ref(10) watchEffect(() => console.log(a.value + b.value)) a.value = 2 </script> ```",
    "options": [
      "11, затем 12 (оба чтения отслежены; сумма пересчитана)",
      "3, затем 12",
      "Только 12",
      "Ничего"
    ],
    "correctIndex": 0,
    "explanation": "Эффект прочитал и a, и b, поэтому изменение любого из них перезапускает его с новой суммой (сначала 11, затем 12).",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Что выведется в лог изначально? ``` const n=ref(2) watchEffect(()=>console.log(n.value)) ``` без последующих изменений",
    "options": [
      "Ничего до изменения",
      "2 сразу",
      "undefined",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect выполняется один раз при создании.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "Что выведется в лог после переназначения n в случае с watchEffect, который логирует n? n 1->2",
    "options": [
      "Только 2, в первый раз",
      "Ничего",
      "1, затем 2",
      "Ошибка после"
    ],
    "correctIndex": 2,
    "explanation": "Изменение зависимости перезапускает эффект с новым значением.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "В каком порядке будут записи в логе? ``` watchEffect(onCleanup=>{onCleanup(()=>console.log(\"clean\")); console.log(n.value)}) n 0->1 ```",
    "options": [
      "Ничего",
      "clean 0 1",
      "0 1 clean только при размонтировании",
      "0 clean 1"
    ],
    "correctIndex": 3,
    "explanation": "Очистка предыдущего запуска выполняется до следующего запуска.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Сценарий: при flag=true читается a, после переключения на false читается b, затем a меняется. Перезапустится ли эффект при изменении a?",
    "options": [
      "Нет, a отброшен после смены ветки",
      "Да, устаревшая зависимость",
      "Ошибка из-за условия",
      "Теперь только b и flag"
    ],
    "correctIndex": 0,
    "explanation": "Зависимости собираются заново при каждом запуске по фактическим чтениям.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Что выведется в лог с flush post после обновления DOM? ``` watchEffect(()=>console.log(el.value.textContent),{flush:\"post\"}) msg changes ```",
    "options": [
      "Старый текст",
      "Новый текст после патча",
      "Пусто",
      "Ошибка: el равен null при post"
    ],
    "correctIndex": 1,
    "explanation": "Эффект с flush post выполняется после обновления DOM.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "Сценарий: watchEffect внутри читает и пишет один и тот же ref n.value++. Каково поведение?",
    "options": [
      "Запустится один раз",
      "Vue блокирует записи",
      "Самозапуск повторно, риск бесконечного цикла",
      "Остановится после 2"
    ],
    "correctIndex": 2,
    "explanation": "Запись в прочитанную зависимость переназначает запуск эффекта.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Что произойдёт, если вызвать функцию остановки watchEffect, а затем изменить зависимость?",
    "options": [
      "Всё равно запустится",
      "Ошибка: остановка недоступна",
      "Приостановится на один тик",
      "Перезапуска не будет, очистки выполнятся"
    ],
    "correctIndex": 3,
    "explanation": "Остановка отсоединяет эффект и выполняет очистки.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "Сценарий: синхронный watchEffect (watchSyncEffect), n меняется в рамках той же записи. Когда выполнится эффект?",
    "options": [
      "Синхронно во время вызвавшей записи",
      "После DOM",
      "Только на следующем тике",
      "Только на сервере"
    ],
    "correctIndex": 0,
    "explanation": "Синхронный flush перезапускает эффект сразу при изменении зависимости.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Что выведется в лог? ``` const a=ref(1), b=ref(2) watchEffect(()=>console.log(a.value)) b.value=99 ```",
    "options": [
      "99",
      "Только 1 (b не читался)",
      "1 и 99",
      "Ничего"
    ],
    "correctIndex": 1,
    "explanation": "Отслеживается только a; изменение b не влияет.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "Сценарий: add() добавляет элемент в реактивный список, затем ожидает nextTick() и считает отрендеренные строки <li>. В списке был 1 элемент; чему равен счётчик после добавления?",
    "options": [
      "1 (устаревший DOM)",
      "0 до монтирования",
      "2 (flush отрендерил новую строку до подсчёта)",
      "Ошибка подсчёта строк"
    ],
    "correctIndex": 2,
    "explanation": "Ожидание nextTick даёт отложенному рендеру выполниться, поэтому запрос к DOM видит обе строки.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "Что выведется в лог после await? ``` const msg=ref(\"a\") msg.value=\"b\" await nextTick() console.log(el.value.textContent) ``` el привязан к абзацу с msg",
    "options": [
      "a, устаревшее",
      "Ошибка el",
      "Пусто",
      "b, обновлённый DOM"
    ],
    "correctIndex": 3,
    "explanation": "Ожидание nextTick позволяет flush обновить DOM до чтения.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "Сценарий: v-if переключает show с false на true; найдёт ли синхронный querySelector новый элемент сразу после переключения?",
    "options": [
      "Нет, пока flush nextTick не создаст его",
      "Да, сразу",
      "Только старый элемент",
      "Ошибка запроса"
    ],
    "correctIndex": 0,
    "explanation": "Патч поставлен в очередь; нового узла нет до flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Что выведется в лог после клика, если go() устанавливает show в true, ожидает nextTick и логирует наличие el? ``` async go(){show.value=true; await nextTick(); console.log(!!el.value)} ```",
    "options": [
      "false",
      "true",
      "undefined",
      "Ошибка ref"
    ],
    "correctIndex": 1,
    "explanation": "После flush ref указывает на только что отрендеренный элемент.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "Сценарий: добавление в список, затем await nextTick и измерение scrollHeight. Что отразит измерение?",
    "options": [
      "Старую высоту",
      "0",
      "Новую высоту после патча DOM",
      "Ошибка измерения"
    ],
    "correctIndex": 2,
    "explanation": "Контрольная точка nextTick гарантирует, что раскладка обновлена до измерения.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "Каков порядок? Два колбэка nextTick зарегистрированы: сначала cb1, затем cb2, после изменения состояния",
    "options": [
      "cb2 cb1",
      "Только порядок DOM",
      "Случайный",
      "cb1 cb2, FIFO"
    ],
    "correctIndex": 3,
    "explanation": "Колбэки выполняются в порядке регистрации после flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "Сценарий: вместо await nextTick код после переключения крутится в занятом цикле while(!el.value). Каков итог?",
    "options": [
      "Цикл блокирует выполнение микрозадачи flush, приложение зависает",
      "Flush всё равно выполнится",
      "Отрендерится синхронно",
      "Ошибка: компилятор требует nextTick"
    ],
    "correctIndex": 0,
    "explanation": "Блокирующий JS не даёт поставленной в очередь задаче рендера выполниться.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "Что возвращает и чего дожидается await nextTick()? Два быстрых изменения состояния в одном тике - покажет ли шаблон промежуточное значение?",
    "options": [
      "Первое промежуточное гарантированно",
      "Итоговое значение после flush DOM",
      "Promise никогда",
      "Всегда элемент"
    ],
    "correctIndex": 1,
    "explanation": "Flush объединяет синхронные изменения; await видит итоговый DOM для этого цикла.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "Сценарий: тест вызывает trigger click и сразу проверяет текст без await. Что вероятно?",
    "options": [
      "Всегда обновлено синхронно",
      "Ошибка: асинхронный trigger запрещён",
      "Можно утверждать по устаревшему DOM до flush; нужен await trigger/nextTick",
      "DOM удалён"
    ],
    "correctIndex": 2,
    "explanation": "Асинхронный рендеринг Vue в тестах требует дождаться flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "testing"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Что выведется в лог для n после nextTick(cb логирует n), если n синхронно установили в 1? Что увидит колбэк?",
    "options": [
      "0",
      "Ошибка",
      "undefined",
      "1 (состояние уже установлено, ожидается только flush DOM)"
    ],
    "correctIndex": 3,
    "explanation": "Значение ref обновляется сразу; nextTick касается момента flush DOM, а чтение состояния даёт текущее значение.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "ref"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Для текущего маршрута /search?q=vue&page=2 что отрисует route.fullPath? ``` <script setup> import { useRoute } from \"vue-router\" const route = useRoute() </script> <template>{{ route.fullPath }}</template> ```",
    "options": [
      "/search?q=vue&page=2 (путь плюс строка запроса)",
      "/search",
      "q=vue",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "fullPath включает путь и сериализованную строку запроса (и хеш, если он есть), в отличие от route.path, который останавливается на запросе.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Для маршрута /users/42 что отрисует route.params.id в шаблоне?",
    "options": [
      "users",
      "42 (строковый параметр)",
      "undefined",
      "42 число автоматически"
    ],
    "correctIndex": 1,
    "explanation": "Параметр пути захватывается как строка 42.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "Сценарий:\n\n```\nrouter.push(\"/about\")\n```\n\nв обработчике клика setup. Эффект?",
    "options": [
      "Перезагружает страницу",
      "Устанавливает только запрос",
      "Переходит на /about без перезагрузки, добавляя запись в историю",
      "Монтирует Home"
    ],
    "correctIndex": 2,
    "explanation": "push выполняет клиентскую навигацию.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "Для /posts/9/comments с параметрами postId что отрисует route.params.postId?",
    "options": [
      "undefined",
      "posts",
      "comments",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "Именованный сегмент захватывается по имени шаблона.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Если scrollBehavior возвращает {top:0}, прокрутка при переходе на новую страницу?",
    "options": [
      "Сбрасывает прокрутку наверх",
      "Остаётся сохранённой",
      "Ошибка scrollBehavior",
      "Только назад"
    ],
    "correctIndex": 0,
    "explanation": "Возвращённый объект позиции применяется при навигации.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Сценарий: страж beforeEach возвращает {name:\"login\"}, когда meta.requiresAuth и нет аутентификации. Переход к защищённому?",
    "options": [
      "Проходит к защищённому",
      "Перенаправляет на маршрут login",
      "Отменяется с пустым экраном",
      "Перезагружает"
    ],
    "correctIndex": 1,
    "explanation": "Возврат местоположения из стража перенаправляет навигацию.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "Что отрисует props:true для маршрута /users/42 в пропсе id компонента?",
    "options": [
      "undefined нужен useRoute",
      "Объект маршрута",
      "\"42\" пропс из params",
      "42 число"
    ],
    "correctIndex": 2,
    "explanation": "props:true отображает params на пропсы компонента.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "props"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Сценарий:\n\n```\nrouter.replace(\"/login\")\n```\n\nс /protected, затем нажато «Назад». Куда перейдёт?",
    "options": [
      "К предыдущему /protected",
      "Ошибка истории",
      "Цикл снова на страницу входа",
      "Запись до /protected (replace перезаписал)"
    ],
    "correctIndex": 3,
    "explanation": "replace заменяет текущую запись истории, а не добавляет новую.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "Неизвестный URL /nope при наличии записи NotFound с перехватом всех путей отрисует?",
    "options": [
      "Компонент NotFound (перехват всех)",
      "Пустая ошибка",
      "Всегда перенаправляет на Home",
      "Только родительский макет"
    ],
    "correctIndex": 0,
    "explanation": "Шаблон перехвата всех путей захватывает несовпавшие и отрисовывает резервный маршрут.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Сценарий: ленивый компонент маршрута\n\n```\n() => import(\"./Settings.vue\")\n```\n\nпервый переход. Поведение?",
    "options": [
      "Всегда в начальной сборке",
      "Фрагмент загружается по требованию, затем отрисовывается",
      "Ошибка динамического импорта маршрута",
      "Только серверный рендеринг"
    ],
    "correctIndex": 1,
    "explanation": "Ленивый маршрут выделяет фрагмент и загружает его при совпадении.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "performance"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "Что вернёт геттер double, когда count равен 1? Геттеры options в Pinia\n\n```\ndouble: s=>s.count*2\n```",
    "options": [
      "1",
      "undefined",
      "2",
      "Ошибка синтаксиса геттера"
    ],
    "correctIndex": 2,
    "explanation": "Геттер вычисляет 2 из count состояния.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "После одного клика по действию increment: store.n начинался с 0. Что отрисует шаблон {{store.n}}?",
    "options": [
      "0 устаревшее",
      "undefined",
      "литерал store",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Мутация в действии обновляет реактивное состояние хранилища.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "Что вернёт store.double для count 3 при геттере s=>s.count*2?",
    "options": [
      "6",
      "3",
      "undefined",
      "Исходный код функции"
    ],
    "correctIndex": 0,
    "explanation": "Геттер, вычисляемый из состояния, возвращает 6 при доступе как к свойству.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "Что отрисует store.count после inc через деструктурированный count из storeToRefs? count начинается с 3, inc до 4",
    "options": [
      "3 устаревшее деструктурированное",
      "4 реактивное через storeToRefs",
      "Ошибка деструктуризации действий",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "storeToRefs сохраняет реактивность состояния при деструктуризации.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Что отрисуется после\n\n```\n$patch({count:5})\n```\n\nпри начальном 1?",
    "options": [
      "1",
      "Ошибка объекта patch",
      "5 объединённый patch",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "$patch объединяет объект с состоянием.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Сценарий: два компонента вызывают useCounter() с одним id, A увеличивает count. Что отрисует B?",
    "options": [
      "0 собственная копия",
      "Сброс",
      "Ошибка дубликата хранилища",
      "Увеличенное общее значение единственного экземпляра"
    ],
    "correctIndex": 3,
    "explanation": "Хранилище Pinia с одним id существует в единственном экземпляре на приложение и общее для потребителей.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "Что произойдёт при $reset() в options-хранилище после изменения count на 9 (начальное 0)?",
    "options": [
      "Вернётся к начальному состоянию 0",
      "Останется 9",
      "Снимает хранилище с регистрации",
      "Очищает геттеры"
    ],
    "correctIndex": 0,
    "explanation": "$reset переинициализирует состояние из фабрики state().",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Сценарий: хранилище setup возвращает {count ref(1), doubled computed, inc fn}. Обновляется ли деструктурированный doubled в шаблоне при inc?",
    "options": [
      "Нет, вычисляемое свойство отсоединено",
      "Да, вычисляемое свойство реактивно из хранилища",
      "Ошибка возврата хранилища setup",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Вычисляемые свойства хранилища setup становятся реактивными геттерами у потребителей.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Что логируется в $subscribe, когда действие устанавливает count? Колбэк получает мутацию и состояние.",
    "options": [
      "Ничего",
      "Событие маршрута",
      "Колбэк на каждое изменение состояния",
      "Клик по DOM"
    ],
    "correctIndex": 2,
    "explanation": "$subscribe наблюдает за мутациями хранилища.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Сценарий: деструктуризация\n\n```\nconst {count}=useStore()\n```\n\n(без storeToRefs), затем хранилище увеличивается в другом месте. Привязка count?",
    "options": [
      "Реактивная живая",
      "Автоматический ref",
      "Ошибка",
      "Устаревший снимок (обычная деструктуризация)"
    ],
    "correctIndex": 3,
    "explanation": "Обычная деструктуризация теряет реактивность; используйте storeToRefs для состояния и геттеров.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Сценарий: в Vue Devtools во время разработки действие Pinia увеличивает count, и таймлайн это записывает. Что покажет клик по этой записи таймлайна?",
    "options": [
      "Полезная нагрузка мутации/дифф состояния и контекст действия для этого изменения хранилища",
      "Только метку времени без подробностей",
      "Собранный CSS",
      "Список маршрутов"
    ],
    "correctIndex": 0,
    "explanation": "Записи таймлайна Devtools для мутаций Pinia раскрываются до деталей мутации, позволяя проследить, какое действие изменило состояние и как.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "pinia"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "Какое состояние показано для выбранного компонента с count ref(2)? Панель состояния инспектора Devtools",
    "options": [
      "Ничего в prod",
      "count 2, редактируемое в dev",
      "Исходник шаблона",
      "Только маршрут"
    ],
    "correctIndex": 1,
    "explanation": "Devtools читает живое состояние setup выбранного компонента.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "Сценарий: разработчик меняет ref с 2 на 7 в панели состояния Devtools. Что отрисует приложение?",
    "options": [
      "Устаревшее 2",
      "Перезагрузится",
      "Сразу 7 (живая запись обратно)",
      "Ошибка: панель только для чтения"
    ],
    "correctIndex": 2,
    "explanation": "Правки Devtools изменяют живое состояние экземпляра, видимое в приложении.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Разработчик кликает событие компонента в таймлайне. Какая дополнительная информация показана?",
    "options": [
      "Только метка времени",
      "Тело сетевого запроса",
      "CSS",
      "Имя события, полезная нагрузка и контекст компонента/источника"
    ],
    "correctIndex": 3,
    "explanation": "Записи событий таймлайна раскрываются до полезной нагрузки/деталей для emits.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "Сценарий: наведение на элемент DOM с помощью выбора в Devtools, определяющего компонент. Результат?",
    "options": [
      "Подсвечивает/выбирает владеющий экземпляр компонента в дереве",
      "Ничего",
      "Редактирует файл",
      "Перезагружает"
    ],
    "correctIndex": 0,
    "explanation": "Выбор сопоставляет узел DOM с экземпляром компонента.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Сценарий: приложение prod-сборки открыто с расширением Vue Devtools. Дерево компонентов?",
    "options": [
      "Полное живое состояние",
      "Не подключено (в prod-сборке нет инструментирования хука разработки)",
      "Частичный CSS",
      "Дерево серверного рендеринга"
    ],
    "correctIndex": 1,
    "explanation": "Devtools нужен хук сборки для разработки; prod его удаляет.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Что покажет Devtools для пропсов выбранного дочернего компонента title=\"Hi\" count setup?",
    "options": [
      "Только атрибуты DOM",
      "Параметры маршрута",
      "Значения пропсов плюс панели состояния setup/inject",
      "Только исходник слотов"
    ],
    "correctIndex": 2,
    "explanation": "Панели инспектора показывают пропсы и реактивные данные отдельно.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Сценарий: мутации хранилища Pinia во время использования приложения в dev. Таймлайн Devtools?",
    "options": [
      "Невидимы",
      "Журналы сборки",
      "Только ошибки",
      "События мутаций хранилища записываются/доступны для просмотра"
    ],
    "correctIndex": 3,
    "explanation": "Интеграция Pinia отображает действия/мутации хранилища в Devtools.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "pinia"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Что произойдёт, если отредактировать пропс в Devtools, а затем родитель перерисует новое значение?",
    "options": [
      "Новое значение родителя перезаписывает локальную правку в инспекторе",
      "Правка навсегда переопределяет родителя",
      "Исходный файл изменён",
      "Ошибка"
    ],
    "correctIndex": 0,
    "explanation": "Пропсы остаются во владении родителя; правка в dev — временное представление экземпляра.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Сценарий: деактивированный дочерний компонент KeepAlive просматривается в дереве Devtools. Что будет показано?",
    "options": [
      "Удалённый экземпляр",
      "Сохранённое состояние деактивированного экземпляра",
      "DOM страницы",
      "Ошибка"
    ],
    "correctIndex": 1,
    "explanation": "Кэшированные экземпляры остаются доступными для просмотра, пока отложены.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "keep-alive"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Что возвращает wrapper.text()?\n\n```\nmount({template:\"<p>Hello</p>\"}).text()\n```",
    "options": [
      "undefined",
      "<p>Hello</p> разметка",
      "Hello",
      "Ошибка mount"
    ],
    "correctIndex": 2,
    "explanation": "text() возвращает отрендеренное текстовое содержимое без тегов.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Что проверяет этот тест? ``` await w.get(\"button\").trigger(\"click\"); expect(w.text()).toContain(\"1\") ``` Счётчик увеличивается по клику",
    "options": [
      "Только mount",
      "Отправка данных через emit",
      "Значения пропсов по умолчанию",
      "Клик увеличивает счётчик, и отображение содержит 1"
    ],
    "correctIndex": 3,
    "explanation": "После trigger click проверка подтверждает, что обновление состояния отрисовано.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Что вернёт\n\n```\nfindAll(\"li\").length\n```\n\nпосле mount шаблона ul с li a,b,c?",
    "options": [
      "3",
      "0",
      "undefined",
      "Ошибка findAll"
    ],
    "correctIndex": 0,
    "explanation": "Совпало три элемента li.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "Что делает\n\n```\nwrapper.find(\"input\").setValue(\"hi\")\n```\n\nдля текстового input, привязанного к модели?",
    "options": [
      "Только значение DOM, без модели",
      "Устанавливает значение, отправляет input, модель обновляется (с await)",
      "Монтирует компонент",
      "Генерирует click"
    ],
    "correctIndex": 1,
    "explanation": "setValue имитирует пользовательский ввод, обновляющий v-model.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Сценарий: shallowMount родителя с дочерним компонентом Heavy. Есть ли дочерний компонент в DOM?",
    "options": [
      "Настоящий Heavy отрендерен",
      "Ошибка shallowMount",
      "Заглушка-плейсхолдер (дочерние компоненты заменены заглушками)",
      "И настоящий, и заглушка"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount по умолчанию заменяет дочерние компоненты заглушками.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "Что содержит emitted(\"save\") после однократного emit save(7)?",
    "options": [
      "undefined",
      "true",
      "7 без обёртки",
      "[[7]] массив массивов аргументов"
    ],
    "correctIndex": 3,
    "explanation": "emitted возвращает массив массивов аргументов для каждого emit.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "emits"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Сценарий: await wrapper.trigger(\"click\"), затем ожидается обновление текста. Зачем await?",
    "options": [
      "Сбрасывает очередь рендера nextTick до проверки",
      "trigger всегда синхронно обновляет DOM",
      "Ожидает сеть",
      "Заменяет дочерние компоненты заглушками"
    ],
    "correctIndex": 0,
    "explanation": "await для trigger синхронизируется с асинхронным обновлением Vue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "nextTick"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Что даёт mount с global.plugins [pinia] для компонента, использующего хранилище?",
    "options": [
      "Ничего",
      "Внедрение хранилища работает в дереве теста",
      "Сброс CSS",
      "Только router"
    ],
    "correctIndex": 1,
    "explanation": "Плагины mount воспроизводят настройку из app.use.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "pinia"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Сценарий:\n\n```\nwrapper.find(\".missing\").exists()\n```\n\nкогда элемент отсутствует?",
    "options": [
      "Выбрасывает ошибку",
      "true",
      "false",
      "undefined — ошибка wrapper только при доступе"
    ],
    "correctIndex": 2,
    "explanation": "exists() безопасно сообщает об отсутствии, не выбрасывая ошибку.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Что делает\n\n```\nsetProps({count:2})\n```\n\nс корневым тестовым компонентом?",
    "options": [
      "Нажимает кнопку",
      "Монтирует новое приложение",
      "Мутирует внутренние data",
      "Перерисовывает корень с новым пропом count"
    ],
    "correctIndex": 3,
    "explanation": "setProps имитирует обновление пропа от родителя.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Какая строка присваивается html? ``` createSSRApp({data:()=>({msg:\"hi\"}), template:\"<p>{{msg}}</p>\"}) renderToString ```",
    "options": [
      "<p>hi</p>",
      "литерал msg",
      "undefined",
      "Объект приложения Vue"
    ],
    "correctIndex": 0,
    "explanation": "renderToString сериализует отрендеренный HTML с подставленными данными.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Что возвращает renderToString для серверного рендера App с абзацем?",
    "options": [
      "Promise с клиентским бандлом",
      "Строку HTML (с await)",
      "DOM-элемент",
      "Только JSON состояния"
    ],
    "correctIndex": 1,
    "explanation": "SSR-рендерер создаёт строку HTML для ответа.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "Серверный HTML\n\n```\n<p>server</p>,\n```\n\nна клиенте ref msg \"client\", тот же шаблон p при гидратации. Каким будет первый клиентский рендер до гидратации?",
    "options": [
      "Клиент мгновенно заменяет на client, серверный игнорируется",
      "Серверный текст становится значением ref",
      "Гидратация ожидает серверный текст; при расхождении предупреждение и повторный рендер",
      "Всегда ошибка"
    ],
    "correctIndex": 2,
    "explanation": "Гидратация принимает серверный DOM; отличающийся начальный клиентский вывод даёт несоответствие.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Какую строку хранит html при msg \"server\" из данных серверного рендера?",
    "options": [
      "client",
      "undefined",
      "{{msg}}",
      "server"
    ],
    "correctIndex": 3,
    "explanation": "Серверные данные сериализуются в HTML.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Сценарий: сервер загружает пользователя; что страница должна передать клиенту для совпадения при гидратации?",
    "options": [
      "Встроенные данные/состояние загруженного пользователя",
      "Ничего, повторная загрузка и мигание",
      "Только маршрут",
      "Бандл CSS"
    ],
    "correctIndex": 0,
    "explanation": "Сериализованные данные позволяют клиенту отрендерить идентичный начальный вывод.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Серверная метка времени отличается от Date.now() в шаблоне при клиентской гидратации. Что делает Vue?",
    "options": [
      "Молча принимает как идеальный вариант",
      "Предупреждение о несоответствии, и клиент перерисовывает затронутый узел",
      "Использует серверное значение навсегда",
      "Всегда ошибка в продакшене"
    ],
    "correctIndex": 1,
    "explanation": "Расхождение во времени — классическое несоответствие гидратации.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "Сценарий: onServerPrefetch ожидает fetch, устанавливающий ref, затем renderToString. Что содержит HTML?",
    "options": [
      "Только индикатор загрузки",
      "Пусто",
      "Отрендеренные загруженные данные (prefetch дождались)",
      "Повторная загрузка на клиенте нужна для первой отрисовки"
    ],
    "correctIndex": 2,
    "explanation": "Промисы серверного prefetch разрешаются до сериализации.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Что происходит с хуком onMounted во время серверного renderToString?",
    "options": [
      "Выполняется на сервере",
      "Вызывает ошибку SSR",
      "Выполняется дважды",
      "Не выполняется (DOM-хук только для клиента)"
    ],
    "correctIndex": 3,
    "explanation": "На сервере нет DOM; mounted выполняется только на клиенте.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Сценарий: два параллельных SSR-запроса делят модульный синглтон-объект хранилища, мутируемый под каждого пользователя. В чём риск?",
    "options": [
      "Утечка между запросами — используйте фабрику приложения/хранилища на каждый запрос",
      "Нет риска",
      "Быстрее",
      "Гидратация исправит"
    ],
    "correctIndex": 0,
    "explanation": "Долгоживущий сервер обязан изолировать состояние по запросам.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "pinia"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "Потоковый SSR с медленной границей Suspense: что содержит первый отправленный чанк?",
    "options": [
      "Всю страницу, заблокированную",
      "Готовые секции/fallback передаются постепенно",
      "Только ошибку",
      "Ничего, пока медленная часть не разрешится"
    ],
    "correctIndex": 1,
    "explanation": "Потоки Pipeable/readable отдают готовые сегменты досрочно.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Если у pages/about.vue шаблон <h1>About</h1>, какой маршрут Nuxt будет сгенерирован?",
    "options": [
      "about.vue",
      "/pages/about",
      "/about",
      "Ошибка: нужен ручной маршрут"
    ],
    "correctIndex": 2,
    "explanation": "Путь файла в pages/ соответствует маршруту /about.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Какой URL обрабатывает pages/users/[id].vue для id 42?",
    "options": [
      "/users/[id] буквально",
      "/pages/users/42",
      "/users?id=42 через строку запроса",
      "/users/42 динамически"
    ],
    "correctIndex": 3,
    "explanation": "Сегмент в скобках становится параметром маршрута.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Сценарий: страница использует useFetch для title на сервере. Что делает клиент после гидратации?",
    "options": [
      "Переиспользует переданные данные, без дублирующей начальной загрузки",
      "Всегда повторно загружает дубликат",
      "Ошибка SSR при useFetch",
      "Бесконечно рендерит состояние загрузки"
    ],
    "correctIndex": 0,
    "explanation": "Полезная нагрузка Nuxt переносит загруженные данные в гидратацию.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "Какой файл создаёт маршрут по шаблону /users/42 в Nuxt3/4?",
    "options": [
      "pages/users/index.vue",
      "pages/users/[id].vue",
      "app.vue конфигурация маршрутов",
      "router.ts вручную"
    ],
    "correctIndex": 1,
    "explanation": "Файл с динамическими скобками генерирует параметрический маршрут.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Сценарий: layouts/default.vue с шапкой и <slot/>, NuxtLayout, навигация по страницам. Что происходит с шапкой?",
    "options": [
      "Перемонтируется на каждой странице",
      "Ошибка макета",
      "Сохраняется между страницами",
      "Только на главной"
    ],
    "correctIndex": 2,
    "explanation": "Макет оборачивает страницу и сохраняет оболочку.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "Какой эндпоинт создаёт server/api/hello.get.ts?",
    "options": [
      "Страницу /hello",
      "Промежуточное ПО",
      "Компонент",
      "GET /api/hello в Nitro API"
    ],
    "correctIndex": 3,
    "explanation": "Файлы server/api отображаются на API-маршруты по суффиксу метода.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "Сценарий:\n\n```\nuseState(\"count\",()=>0)\n```\n\nсервер увеличивает значение, затем проходит гидратация. Каким будет начальный count у клиента?",
    "options": [
      "Серверное значение из переданных данных",
      "Сброс к 0",
      "undefined",
      "Ошибка useState при SSR"
    ],
    "correctIndex": 0,
    "explanation": "useState сериализует серверное состояние для клиента.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Что делает\n\n```\nnavigateTo(\"/login\",{replace:true})\n```\n\nв промежуточном ПО?",
    "options": [
      "Добавляет запись в историю",
      "Перенаправляет на login, заменяя текущую запись истории",
      "Перезагружает сервер",
      "Устанавливает только куки"
    ],
    "correctIndex": 1,
    "explanation": "navigateTo выполняет универсальную навигацию/перенаправление.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "Сценарий: app.vue содержит\n\n```\n<NuxtPage/>\n```\n\nбез ручного router-view. Рендерится ли страница маршрута?",
    "options": [
      "Ничего, NuxtPage используется неправильно",
      "Ошибка: router отсутствует",
      "Совпавшая страница внутри оболочки приложения",
      "Только макет"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPage — это выход маршрутизации в корне Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "Автоимпорт: использование ref/computed на странице Nuxt без импортов работает, потому что?",
    "options": [
      "Глобальные переменные просочились",
      "Только в тестах",
      "Плагин Vue внедряет их",
      "Автоимпорт Nuxt регистрирует API фреймворка"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt автоматически импортирует известные композаблы и утилиты.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "Во время работы dev-сервера Vite что выводится в лог? ``` <script> console.log(import.meta.env.MODE) </script> ``` при запуске через vite dev",
    "options": [
      "development",
      "production",
      "test",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "MODE у dev-сервера равен development.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "Что выводится в лог в dev через console.log(import.meta.env.VITE_TITLE), если в .env задано VITE_TITLE=Shop?",
    "options": [
      "undefined: секрет заблокирован",
      "Shop: раскрытая переменная с префиксом",
      "Ошибка переменной окружения в браузере",
      "production"
    ],
    "correctIndex": 1,
    "explanation": "Переменные с префиксом VITE_ раскрываются клиенту через import.meta.env.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "Сценарий: разработчик правит шаблон SFC в открытой странице Vite dev. Что делает HMR плагина Vue?",
    "options": [
      "Полная перезагрузка с потерей состояния всегда",
      "Пересборка всего бандла",
      "Горячее обновление шаблона с сохранением состояния, где это возможно",
      "Ошибка: плагин отсутствует"
    ],
    "correctIndex": 2,
    "explanation": "HMR для Vue SFC точечно обновляет изменённые блоки на месте.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "Что делает Vite, когда во время разработки изменяется SFC script setup (граница горячего обновления)?",
    "options": [
      "Ничего",
      "Требуется ручной перезапуск сервера",
      "Полное падение страницы",
      "Обновляет модуль/компонент через HMR, по возможности сохраняя состояние"
    ],
    "correctIndex": 3,
    "explanation": "HMR применяет обновления модулей без полной перезагрузки для совместимых изменений.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "Сценарий: проект собран vite build с base \"./\" и развёрнут по пути /game/. Какие URL ресурсов будут в index из dist?",
    "options": [
      "./assets/... относительные, разрешаются внутри подпути",
      "/assets/... абсолютные от корня, ломаются",
      "ресурсы с http://localhost",
      "Ресурсов нет"
    ],
    "correctIndex": 0,
    "explanation": "Относительный base порождает переносимые пути к ресурсам для развёртывания в подпуть.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "Сценарий: компонент маршрута динамически импортирует чанк Settings. Входит ли Settings в начальный бандл?",
    "options": [
      "Да, всегда",
      "Нет, отдельный чанк загружается при навигации",
      "Только при SSR",
      "Ошибка динамических маршрутов"
    ],
    "correctIndex": 1,
    "explanation": "Разделение кода откладывает загрузку ленивого чанка.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "vue-router"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "Чему равен import.meta.env.PROD при vite build в режиме production?",
    "options": [
      "false",
      "строка development",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Флаги режима статически подставляются при сборке и в dev.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "Сценарий: секрет API_KEY в .env (без префикса), клиент выводит import.meta.env.API_KEY. Каков результат?",
    "options": [
      "Секретное значение раскрыто",
      "Логируется только на сервере",
      "Ошибка сборки",
      "undefined (без префикса VITE_, заблокировано для клиента)"
    ],
    "correctIndex": 3,
    "explanation": "В браузерный бандл попадают только переменные с префиксом VITE_, поэтому секреты защищены по умолчанию.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "Что раздаёт vite preview?",
    "options": [
      "Продакшен-сборку dist локально",
      "Живой src с dev-преобразованиями",
      "Тесты",
      "Только Node SSR"
    ],
    "correctIndex": 0,
    "explanation": "Preview раздаёт собранный результат, чтобы проверить артефакт развёртывания.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "Сценарий: в конфигурации отсутствует @vitejs/plugin-vue, а в Vite dev импортируется SFC .vue. Что получает браузер?",
    "options": [
      "Ожидается скомпилированный модуль от официального плагина Vue",
      "Исходный текст SFC, который браузер не может выполнить",
      "Только HTML",
      "Ошибка только в prod"
    ],
    "correctIndex": 1,
    "explanation": "Плагин Vue преобразует блоки SFC в JS-модули для браузера/dev и Rollup.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "Что отрендерится после вложенной мутации вместе с triggerRef? ``` <script setup> import { shallowRef, triggerRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 2; triggerRef(s) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "1 (triggerRef не может принудительно вызвать обновление)",
      "Ошибка: triggerRef работает только с ref",
      "2 (ручной вызов уведомляет зависимые эффекты об изменении на месте)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef вручную уведомляет зависимые эффекты ref — это запасной путь, чтобы сообщить о мутациях поверхностных значений на месте.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "Что отобразится после клика? ``` <p v-once>{{n}}</p><button @click=\"n++\">+</button> ``` n изначально 0",
    "options": [
      "1, обновлено",
      "Ошибка v-once при клике",
      "n как литерал",
      "0, заморожено из-за v-once"
    ],
    "correctIndex": 3,
    "explanation": "Поддерево с v-once никогда не обновляется после первого рендера.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "Что отрендерится? ``` const s=reactive({obj:markRaw({n:1})}) <template>{{s.obj.n}}</template> ``` затем s.obj.n=2 изменено извне",
    "options": [
      "Читается 2 как обычная мутация, но без отслеживаемого уведомления от самого obj",
      "Отслеживаемое обновление гарантировано",
      "Ошибка рендера markRaw",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Объект markRaw остаётся без прокси; чтения видят мутацию, но эффекты внутри него не отслеживаются.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "Какую мутацию отслеживает shallowReactive? ``` const s=shallowReactive({nested:{n:1},top:1}) ``` s.top=2 против s.nested.n=2",
    "options": [
      "Обе, глубоко",
      "Только top верхнего уровня",
      "Только nested",
      "Ни одну"
    ],
    "correctIndex": 1,
    "explanation": "Поверхностный реактивный прокси отслеживает только корень.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "Что отрендерится после замены .value? ``` const list=shallowRef([{id:1},{id:2}]) list.value=[{id:9}] <template>{{list[0].id}}</template> ```",
    "options": [
      "1, устаревшее",
      "Ошибка поверхностных массивов",
      "9: замена вызывает обновление",
      "list как литерал"
    ],
    "correctIndex": 2,
    "explanation": "Замена значения shallowRef отслеживается и вызывает обновление.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "Сценарий: статичный блок заголовка на часто перерендериваемой странице с подъёмом компилятором. Сколько vnode заголовка создаётся на каждый рендер?",
    "options": [
      "Создаются заново каждый раз",
      "Удаляются",
      "Только на сервере",
      "Созданы один раз, подняты и переиспользуются"
    ],
    "correctIndex": 3,
    "explanation": "Статический подъём избегает повторного создания неизменных поддеревьев vnode.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "Что делает v-memo здесь? ``` <div v-memo=\"[user.id]\">{{ expensive(user) }}</div> ``` родитель перерендеривает объект user: тот же id, новая ссылка",
    "options": [
      "Пропускает патчинг поддерева, пока зависимости memo не изменились",
      "Пересчитывает всегда",
      "Удаляет поддерево",
      "Ошибка: v-memo требует key"
    ],
    "correctIndex": 0,
    "explanation": "При неизменных зависимостях memo переиспользуется предыдущее поддерево, несмотря на рендер родителя.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "Сценарий: 10k строк рендерятся целиком через v-for, из-за чего прокрутка тормозит. Какое лучшее исправление для производительности?",
    "options": [
      "v-once для всего",
      "Виртуализировать только видимые строки",
      "Отключить реактивность",
      "Только CSS"
    ],
    "correctIndex": 1,
    "explanation": "Оконный рендеринг ограничивает количество смонтированных строк DOM для огромных списков.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "v-for"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "Сценарий: тяжёлый маршрут Settings статически импортирован в основной бандл, начальная загрузка медленная. Что исправить?",
    "options": [
      "markRaw для маршрута",
      "v-once для бандла",
      "Ленивый динамический импорт компонента маршрута с разделением кода",
      "Отключить HMR"
    ],
    "correctIndex": 2,
    "explanation": "Ленивые чанки откладывают тяжёлый код маршрута до навигации.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "vite"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "Сценарий: дорогой метод фильтрации вызывается прямо в шаблоне при каждом рендере, в том числе из-за несвязанных изменений состояния. Что лучше?",
    "options": [
      "Оставить метод",
      "Teleport",
      "v-html",
      "Вычисляемое свойство с кэшированным отфильтрованным списком"
    ],
    "correctIndex": 3,
    "explanation": "Вычисляемое свойство кэширует результат, пока не изменятся зависимости, а метод выполняется при каждом рендере.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "computed"
    ]
  }
];
