// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> zh-CN), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "哪项说法最准确地描述了 Vue 组件？",
    "options": [
      "带有响应式变量的全局 CSS 类",
      "可复用、自包含的单元，拥有自己的状态、逻辑和模板",
      "将 JavaScript 编译为 HTML 的构建工具",
      "用于存储 DOM 节点的浏览器 API"
    ],
    "correctIndex": 1,
    "explanation": "组件是可复用的 UI 单元，可以拥有状态、逻辑和标记。Vue 通过嵌套的组件实例组合应用。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "哪种模板语法可以插值显示响应式消息？",
    "options": [
      "{{ message }}",
      "[[ message ]]",
      "{ message }",
      "v-text:message"
    ],
    "correctIndex": 0,
    "explanation": "双大括号将模板表达式的值以文本形式插入。当其响应式来源变化时，该值会自动更新。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "v-bind:href=\"url\" 有什么作用？",
    "options": [
      "将点击处理器绑定到元素上",
      "有条件地从 DOM 中移除该元素",
      "将 href 属性动态绑定到 url",
      "在 url 上创建双向绑定"
    ],
    "correctIndex": 2,
    "explanation": "v-bind 根据 Vue 表达式更新 HTML 属性。其简写是冒号，因此 :href=\"url\" 与之等价。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Vue 3 的响应式主要通过哪种机制实现？",
    "options": [
      "可变 Proxy 对象与依赖追踪",
      "每 16 毫秒轮询一次",
      "CSS 自定义属性",
      "仅在运行时进行字符串模板拼接"
    ],
    "correctIndex": 0,
    "explanation": "Vue 3 使用基于 Proxy 的响应式来拦截读取和写入。依赖在响应式副作用运行期间被追踪，并在发生变更时触发更新。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "在 <script setup> 中，关于 ref 的哪项说法正确？",
    "options": [
      "它只能包装 DOM 元素",
      "在模板中必须始终用 .value 读取它",
      "在脚本中用 .value 读取，在模板中自动解包",
      "它使普通对象变成深度不可变的"
    ],
    "correctIndex": 2,
    "explanation": "ref 在 .value 中存储其值，供脚本访问。Vue 在模板中解包 ref，因此可以直接渲染 ref 的名称。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "reactive() 可以直接包装哪种值？",
    "options": [
      "对象或数组",
      "仅字符串",
      "仅 DOM 节点",
      "任意导入的组件"
    ],
    "correctIndex": 0,
    "explanation": "reactive() 将对象和数组转换为响应式代理。它不能包装原始值，原始值需要改用 ref。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "计算属性何时重新计算？",
    "options": [
      "每一次组件渲染时，无论依赖是否变化",
      "当其响应式依赖变化且其值被读取时",
      "仅在页面重新加载时",
      "当应用中的任意 ref 变化时"
    ],
    "correctIndex": 1,
    "explanation": "计算属性会缓存其结果。当被追踪的依赖变化且再次访问该计算值时，才会重新求值。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "watch(source, cb, { immediate: true }) 有什么作用？",
    "options": [
      "仅在应用启动时运行一次回调",
      "在每次渲染后运行回调",
      "忽略嵌套对象的变化",
      "立即运行回调，并在源变化时再次运行"
    ],
    "correctIndex": 3,
    "explanation": "侦听器默认是懒执行的。immediate 选项会在开始监听变化之前，用当前值调用一次回调。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "哪个生命周期钩子在初始 DOM 渲染后运行？",
    "options": [
      "onBeforeCreate",
      "onUnmounted",
      "onMounted",
      "onBeforeUpdate"
    ],
    "correctIndex": 2,
    "explanation": "onMounted 在组件挂载且其 DOM 节点可用后运行。它是进行 DOM 设置和订阅的常见位置。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "如何从父组件向子组件传递 props？",
    "options": [
      "作为子组件上的属性",
      "在父模板中调用子组件的方法",
      "仅通过全局变量",
      "通过子组件触发事件"
    ],
    "correctIndex": 0,
    "explanation": "Props 以声明的属性形式从父组件流向子组件。Vue 强制单向数据流，因此子组件不应直接修改 prop。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "声明 emits 的一个主要好处是什么？",
    "options": [
      "它会自动修改 props",
      "它记录事件，并启用校验和开发警告",
      "它阻止组件渲染",
      "它将事件转换为 CSS 类"
    ],
    "correctIndex": 1,
    "explanation": "声明的事件记录了组件接口。Vue 可以对未声明的监听器发出警告，并可在开发中校验触发的载荷。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "父组件提供插槽内容时，插槽的后备内容会怎样处理？",
    "options": [
      "它会合并到所提供内容之后",
      "它替换父组件的内容",
      "它仅在服务器上渲染",
      "它不会被渲染"
    ],
    "correctIndex": 3,
    "explanation": "仅当父组件未提供匹配的插槽内容时，才会使用后备插槽内容。父组件提供的插槽内容优先。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "关于 provide 和 inject 的哪项说法正确？",
    "options": [
      "它使某个值在每个 Vue 应用中全局可用",
      "它只能传递字符串",
      "祖先组件提供的值可以被后代组件注入",
      "它取代了父到子的数据流 props"
    ],
    "correctIndex": 2,
    "explanation": "provide 和 inject 让祖先组件向后代组件提供值，而无需逐个穿过每个中间组件。它不是全局存储。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Vue 中的可组合函数（composable）是什么？",
    "options": [
      "使用 Composition API 封装可复用有状态逻辑的函数",
      "Vue CLI 生成的 CSS 工具类",
      "一种特殊类型的插槽",
      "Vue 内置的全局事件总线"
    ],
    "correctIndex": 0,
    "explanation": "可组合函数是可复用函数，会调用 Composition API 函数，如 ref、computed 和生命周期钩子。常见的命名约定是 useX。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "组件上 v-model=\"name\" 默认编译为哪组代码？",
    "options": [
      ":value=\"name\" 和 @change=\"name = $event\"",
      ":modelValue=\"name\" 和 @update:modelValue=\"name = $event\"",
      ":name=\"name\" 和 @input=\"name = $event\"",
      "v-bind=\"name\" 和 v-on=\"name\""
    ],
    "correctIndex": 1,
    "explanation": "组件 v-model 会传递 modelValue prop，并监听 update:modelValue 事件。传入模型参数可以改变 prop 和事件的名称。",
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
    "question": "哪种指令有条件地将元素从 DOM 中移除？",
    "options": [
      "v-show",
      "v-cloak",
      "v-pre",
      "v-if"
    ],
    "correctIndex": 3,
    "explanation": "v-if 根据其表达式创建或销毁节点。v-show 将节点保留在 DOM 中，并切换其 CSS display 属性。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "为什么在 v-for 中推荐使用稳定的 key？",
    "options": [
      "它使列表项渲染为纯文本",
      "它帮助 Vue 识别节点，并正确复用或重新排序它们",
      "它禁用列表项的响应式",
      "它只对静态列表是必需的"
    ],
    "correctIndex": 1,
    "explanation": "唯一且稳定的 key 为 Vue 提供了节点身份的提示。这在列表项重新排序、插入或移除时能改善协调更新。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "哪种事件修饰符可以阻止点击传播？",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".capture"
    ],
    "correctIndex": 0,
    "explanation": ".stop 修饰符会调用事件的 stopPropagation。而 .prevent 调用的是 preventDefault。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "哪种对象 class 绑定仅在 isActive 为真值时添加 active 类？",
    "options": [
      ":class=\"[active, isActive]\"",
      ":class=\"{ active: isActive }\"",
      "class=\"{ active: isActive }\"",
      ":class=\"active ? isActive : null\""
    ],
    "correctIndex": 1,
    "explanation": "对象语法将类名映射到真值表达式。Vue 只包含值是真值的键。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "复选框上使用 v-model 时，Vue 默认绑定什么？",
    "options": [
      "innerHTML 属性和 click 事件",
      "checked 属性和 change 事件",
      "value 属性和 blur 事件",
      "disabled 属性和 input 事件"
    ],
    "correctIndex": 1,
    "explanation": "对于复选框，v-model 使用 checked DOM 属性和 change 监听器。当模型是数组时，value 属性决定所用的值。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Teleport 改变了什么？",
    "options": [
      "它将组件的逻辑父级移动到另一个组件",
      "它将渲染的 DOM 移动到目标处，同时保持组件层级不变",
      "它将组件转换为插槽",
      "它禁用传送内容中的事件处理"
    ],
    "correctIndex": 1,
    "explanation": "Teleport 改变了标记在 DOM 中的插入位置。Props、注入和组件关系仍遵循原始组件树。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Suspense 追踪什么？",
    "options": [
      "仅 CSS 过渡",
      "显示后备内容时，其默认插槽中的异步依赖",
      "仅同步的计算属性",
      "路由导航守卫"
    ],
    "correctIndex": 1,
    "explanation": "Suspense 可以在其默认插槽中的异步组件或异步 setup 操作解析期间显示后备内容。它协调异步渲染。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "KeepAlive 有什么作用？",
    "options": [
      "阻止所有 prop 更新",
      "用 v-show 取代 v-if",
      "缓存动态组件实例，而不是销毁它们",
      "仅将 DOM 节点保留到下一个 tick"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive 缓存非活动的组件实例并保留其状态。它适用于动态组件，并支持 include 和 exclude 匹配。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "对于未命名的 Transition，进入元素最先应用哪些 CSS 类？",
    "options": [
      "v-enter 和 v-leave",
      "仅 enter-from 和 enter-to",
      "v-enter-from 和 v-enter-active",
      "v-show-active 和 v-show-from"
    ],
    "correctIndex": 2,
    "explanation": "进入过渡开始时，Vue 应用 v-enter-from 和 v-enter-active。下一帧时移除 v-enter-from 并添加 v-enter-to。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "元素被解绑并移除时，会调用哪个自定义指令钩子？",
    "options": [
      "created",
      "beforeUnmount",
      "unmounted",
      "detached"
    ],
    "correctIndex": 2,
    "explanation": "unmounted 指令钩子在绑定元素被移除时运行。适合在此清理在 mounted 中添加的监听器或资源。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "mixins 的一个常见缺点是什么？",
    "options": [
      "它们无法包含数据",
      "它们会产生隐式合并和可能的命名冲突",
      "它们仅适用于 TypeScript",
      "它们会禁用生命周期钩子"
    ],
    "correctIndex": 1,
    "explanation": "Mixin 选项会合并到使用它的组件中，因此属性名可能冲突，行为也不那么明确。通常更推荐使用可组合函数。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "在 Options API 中，为什么组件的 data 必须是一个函数？",
    "options": [
      "函数序列化更快",
      "每个实例都需要独立的状态对象",
      "Vue 无法读取模板中的对象字面量",
      "仅根组件才需要如此"
    ],
    "correctIndex": 1,
    "explanation": "每个实例单独调用 data，可避免所有组件实例共享同一状态对象。根应用实例只有一个，因此可以使用对象。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "关于 setup() 的哪项说法正确？",
    "options": [
      "它在 mounted 之后运行，并可完全访问 DOM",
      "它是 created 钩子的别名",
      "它只返回一个渲染函数",
      "它在组件实例创建前运行，且 this 不可用"
    ],
    "correctIndex": 3,
    "explanation": "setup 是 Composition API 的入口，在组件创建的早期运行。其内部无法使用 this 上下文。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "在 <script setup> 中，顶层绑定会怎样处理？",
    "options": [
      "它们都会被注册为全局组件",
      "它们会暴露给组件模板",
      "除非导出，否则会被丢弃",
      "它们会自动成为 props"
    ],
    "correctIndex": 1,
    "explanation": "<script setup> 中声明的顶层变量、导入和函数可直接在模板中使用。它们仍限定在组件模块范围内。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "toRefs(reactiveObject) 提供了什么？",
    "options": [
      "没有响应式的浅拷贝",
      "与原始响应式属性保持关联的 refs",
      "对象的只读克隆",
      "可取消侦听器的函数"
    ],
    "correctIndex": 1,
    "explanation": "toRefs 将响应式对象的每个属性转换为 ref。读取或写入这些 refs 会与原始对象保持同步。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "修改 readonly 代理时会发生什么？",
    "options": [
      "修改会被静默应用",
      "修改在开发中被拒绝并发出警告，原始对象保持不变",
      "Vue 将代理转换回普通对象",
      "修改会触发组件事件"
    ],
    "correctIndex": 1,
    "explanation": "readonly 返回阻止属性修改的代理。底层原始对象仍可通过其自身引用被修改。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "watchEffect 如何发现依赖？",
    "options": [
      "从 defineProps 中声明的 props 发现",
      "仅从作为参数传入的值发现",
      "从其同步执行期间读取的响应式属性发现",
      "从模板中的 CSS 选择器发现"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect 会立即运行函数，并追踪它读取的响应式值。当任一被追踪的依赖变化时，副作用会再次运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "nextTick 主要用于什么？",
    "options": [
      "将组件创建延迟到页面加载后",
      "等待 Vue 在状态变化后完成待处理的 DOM 更新",
      "创建缓慢的响应式副作用",
      "将 props 转换为本地状态"
    ],
    "correctIndex": 1,
    "explanation": "Vue 以异步方式批处理 DOM 更新。nextTick 在排队的更新刷新后解析，因此代码可以安全读取更新后的 DOM。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "RouterLink 默认渲染什么元素？",
    "options": [
      "锚元素",
      "按钮元素",
      "带点击处理器的 div",
      "表单元素"
    ],
    "correctIndex": 0,
    "explanation": "RouterLink 默认渲染锚标签，并根据目标路由计算其 href。custom 属性允许渲染不同的元素。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "在 Pinia 中，哪个 store 选项定义派生状态？",
    "options": [
      "actions",
      "getters",
      "plugins",
      "subscriptions"
    ],
    "correctIndex": 1,
    "explanation": "Pinia getters 是从 store 状态派生的计算值。Actions 包含可改变状态和运行异步工作的方法。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Vue Devtools 的哪个功能可检查组件 props 和本地状态？",
    "options": [
      "CSS 源映射查看器",
      "网络限速面板",
      "Components 检查器",
      "打包体积分析器"
    ],
    "correctIndex": 2,
    "explanation": "Components 检查器显示组件树，可检查 props、数据、setup 状态和触发的事件。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "在组件测试中，为什么要使用 stubs 挂载组件？",
    "options": [
      "让子组件发起真实网络请求",
      "通过替换子组件来隔离被测组件",
      "禁用所有断言",
      "将插槽转换为 props"
    ],
    "correctIndex": 1,
    "explanation": "Stubs 替换子组件，使测试能聚焦于单个组件并避免无关行为。它们可通过全局 stubs 或挂载选项配置。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "SSR 中的 hydration（水合）是什么？",
    "options": [
      "压缩服务器渲染的 HTML",
      "将客户端 Vue 行为附加到服务器渲染的标记上",
      "在客户端渲染前删除服务器标记",
      "在服务器缓存 CSS"
    ],
    "correctIndex": 1,
    "explanation": "服务器渲染的 HTML 到达浏览器后，Vue 通过匹配组件树并附加响应式和事件处理器来对其进行水合。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Nuxt 的哪个功能将 pages 目录中的文件映射为路由？",
    "options": [
      "基于文件的路由",
      "自动生成数据库",
      "仅 CSS 模块",
      "在 main.js 中手动注册路由"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 根据 pages 目录结构生成路由。嵌套文件夹和特殊文件名可表达嵌套路由和动态路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Vite 的哪个功能可在可能时在浏览器中更新模块而不完整刷新页面？",
    "options": [
      "热模块替换（Hot Module Replacement）",
      "静态文件哈希",
      "仅服务器端渲染",
      "Tree shaking"
    ],
    "correctIndex": 0,
    "explanation": "Vite 开发服务器提供 HMR，在边界允许时原地应用模块更新。无法热更新时则会完整刷新。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "哪个 API 可让大型不可变列表退出深度响应式？",
    "options": [
      "reactive()",
      "shallowRef()",
      "toRefs()",
      "computed()"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef 仅追踪 .value 的变化，不会深度转换所包含的对象。这可避免开销大的深度响应式处理。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "如果 ref 放进响应式对象中，读取该属性时会发生什么？",
    "options": [
      "它会被自动解包",
      "它会抛出错误",
      "它会变成字符串",
      "它会被转换为组件"
    ],
    "correctIndex": 0,
    "explanation": "响应式对象访问时会解包 ref 属性，因此 state.count 返回底层值。透过属性回写会更新该 ref。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Boolean 声明的 prop 以空字符串传入时，子组件收到什么值？",
    "options": [
      "false",
      "true",
      "不做转换的空字符串",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Boolean 转换会将空字符串视为 true。这与属性存在但无值的行为一致。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "更新名为 modelValue 的 prop 时，惯例事件名是什么？",
    "options": [
      "change:modelValue",
      "input:modelValue",
      "modelValueChanged",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "组件 v-model 默认监听 update:modelValue。触发该事件并携带新值会更新父级绑定。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "作用域插槽提供什么？",
    "options": [
      "仅限定于单个组件的样式",
      "暴露给父级插槽模板的子组件数据",
      "只能使用一次的插槽",
      "父组件触发的事件"
    ],
    "correctIndex": 1,
    "explanation": "作用域插槽将子组件数据传递给父级插槽内容。父组件通过插槽 props 接收数据，并决定如何渲染。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "为什么用 Symbol 值作为 provide 和 inject 的键？",
    "options": [
      "Symbol 会自动转换为字符串",
      "Symbol 键可避免命名冲突并让键更明确",
      "Symbol 使注入值变为只读",
      "Vue 要求所有注入键都是 Symbol"
    ],
    "correctIndex": 1,
    "explanation": "字符串键可能在不同库之间意外冲突。导出 Symbol 键可在提供者与注入者之间建立稳定明确的契约。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "可组合函数应在何处调用生命周期钩子？",
    "options": [
      "在 setTimeout 回调内部",
      "在组件卸载后",
      "在同步 setup 或其他处于活动状态的作用域内",
      "仅在 computed getters 内部"
    ],
    "correctIndex": 2,
    "explanation": "生命周期钩子需要活动的组件实例。在 setup 中或在 setup 期间调用的可组合函数中同步调用它们可保留该上下文。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "哪个钩子适合移除在 onMounted 中添加的事件监听器？",
    "options": [
      "onBeforeMount",
      "onUnmounted",
      "onActivated",
      "onRenderTracked"
    ],
    "correctIndex": 1,
    "explanation": "onUnmounted 在组件被移除后运行，是清理监听器、定时器和订阅的正确位置。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "v-model 在原生 input 元素上有什么作用？",
    "options": [
      "绑定 value 并监听 input 事件",
      "绑定 checked 并监听 submit 事件",
      "从 input 元素创建计算属性",
      "仅适用于 textarea 元素"
    ],
    "correctIndex": 0,
    "explanation": "对于文本输入，v-model 使用 value DOM 属性，并在 input 事件时更新模型。修饰符可改变值的解析方式。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "使用 Options API 的递归组件需要什么？",
    "options": [
      "name 选项或已注册的名称，使模板可引用自身",
      "v-model prop",
      "Teleport 包装器",
      "异步 setup 函数"
    ],
    "correctIndex": 0,
    "explanation": "递归组件必须能在模板中解析自身名称。在 Options API 中，name 选项或全局注册提供了该名称。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
    "options": [
      "0",
      "1",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "脚本将 ref 值增加到 1。模板会解包 refs，因此插值渲染 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "1",
      "2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "响应式对象初始 n 为 1。加上 2 后该属性为 3，模板渲染 3。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>\n```",
    "options": [
      "2",
      "4",
      "undefined",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "改变 n 会使计算属性失效。再次读取 double 时重新求值，结果为 6。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "记录到控制台的是什么？\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "什么都不记录"
    ],
    "correctIndex": 0,
    "explanation": "侦听器默认懒执行，因此初始的 0 不会记录。将值赋为 1 触发回调并传入新值。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "初始渲染期间记录什么？\n\n```\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>\n```",
    "options": [
      "仅 updated",
      "mounted 和 updated 都记录",
      "仅 mounted",
      "什么都不记录"
    ],
    "correctIndex": 2,
    "explanation": "初始渲染调用 onMounted。onUpdated 仅在后续响应式更新后运行，因此初始渲染时不会记录。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "给定以 <Child title=\"Hello\" /> 方式使用的 Child，渲染的是什么？\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
    "options": [
      "undefined",
      "Hello",
      "[object Object]",
      "title"
    ],
    "correctIndex": 1,
    "explanation": "父组件传入 title prop 为 Hello。模板读取 props.title 并渲染该字符串。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "父级监听器接收什么？\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />\n```",
    "options": [
      "无载荷",
      "仅事件对象",
      "Vue 组件实例",
      "数字 2"
    ],
    "correctIndex": 3,
    "explanation": "defineEmits 返回 emit 函数。将 2 作为第二个参数传入，会把 2 作为 inc 事件的载荷发送。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "父组件渲染 <Child>Hello</Child>。此 Child 渲染什么？\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
    "options": [
      "Hello",
      "Default",
      "HelloDefault",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "父级插槽内容取代后备内容。由于父组件提供了 Hello，插槽渲染 Hello。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "后代组件中 inject(\"theme\", \"light\") 返回什么？\n\n```\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>\n```",
    "options": [
      "light",
      "undefined",
      "dark",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "祖先组件为 theme 键提供了值 dark。注入同一键的后代组件会收到 dark，因此默认值没有用到。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "调用 inc() 后，n.value 是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "可组合函数返回 ref 和递增它的函数。调用一次 inc() 会把 n.value 从 0 变为 1。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "哪个元素仍留在 DOM 中？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>\n```",
    "options": [
      "A 和 B 都保留",
      "两者都不保留",
      "保留 B，其 display 为 none",
      "保留 A，其 display 为 none"
    ],
    "correctIndex": 2,
    "explanation": "由于 show 为 false，v-if 把 A 从 DOM 中移除。v-show 将 B 保留在 DOM 中，并将其 display 样式设为 none。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>\n```",
    "options": [
      "a:0b:1",
      "1:a2:b",
      "undefined",
      "0:a1:b"
    ],
    "correctIndex": 3,
    "explanation": "v-for 提供元素项及其从零开始的索引。模板无额外空白地渲染每一对，结果为 0:a1:b。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "单击一次后渲染的是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>\n```",
    "options": [
      "1",
      "0",
      "NaN",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "点击处理器通过模板解包递增该 ref。单击一次后插值值为 1。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "ref"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "渲染的 class 属性是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>\n```",
    "options": [
      "class=\"hidden\"",
      "class=\"active\"",
      "class=\"active hidden\"",
      "无 class 属性"
    ],
    "correctIndex": 1,
    "explanation": "对象 class 语法包含值是真值的键。active 为 true、hidden 为 false，因此仅出现 active。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "用户向输入框键入 yo 后，段落渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "hi",
      "undefined",
      "yo",
      "input"
    ],
    "correctIndex": 2,
    "explanation": "v-model 将每次输入值写入 text ref。段落读取同一 ref 并渲染 yo。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "段落 DOM 节点插入到何处？\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>\n```",
    "options": [
      "仅位于组件的原始位置内部",
      "插入文档 head 中",
      "点击前不插入任何位置",
      "作为 body 的子元素"
    ],
    "correctIndex": 3,
    "explanation": "Teleport 将渲染标记移动到 CSS 选择器目标处。目标 body 接收该段落作为子元素。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "视图切换到另一个组件时，旧组件会怎样？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
    "options": [
      "它被停用并缓存",
      "它被永久销毁",
      "它变成插槽",
      "它的 props 重置为 null"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive 缓存退出视图的组件实例，而不是销毁它。该实例被停用，之后可再次激活。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "show 从 false 变为 true 时，开始时添加哪些类？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>\n```",
    "options": [
      "leave-from 和 leave-active",
      "不添加任何类",
      "v-enter-from 和 v-enter-active",
      "active 和 entered"
    ],
    "correctIndex": 2,
    "explanation": "进入过渡开始时，Vue 应用 v-enter-from 和 v-enter-active。from 类在下一帧被移除。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "directives"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "段落渲染什么？\n\n```\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>\n```",
    "options": [
      "wait",
      "ready",
      "mounted",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "名为 vReady 的本地指令在模板中以 v-ready 使用。其 mounted 钩子将元素文本设为 ready。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "templates"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "记录到控制台的是什么？\n\n```\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>\n```",
    "options": [
      "a",
      "undefined",
      "空字符串",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "Vue 批处理 DOM 更新，因此 nextTick 等到段落文本完成补丁更新。记录的文本随后是 b。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "执行 n++ 后 state.n 是什么？\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "对响应式对象解构会把当前原始值复制到普通变量中。递增 n 不会修改 state.n。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "递增后 state.n 是什么？\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n```",
    "options": [
      "0",
      "undefined",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "toRefs 让解构值与源属性保持关联。写入 n.value 会把 state.n 更新为 1。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "尝试修改后 original.n 是什么？\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "readonly 代理阻止修改并在开发中发出警告。原始对象仍有 n 等于 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "记录到控制台的是什么？\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n```",
    "options": [
      "仅 2",
      "先 1 再 2",
      "先 undefined 再 2",
      "什么都不记录"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect 立即运行并记录 1。它在该次运行中追踪 n，因此后续变化也会记录 2。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "完整的控制台输出是什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>\n```",
    "options": [
      "2 2 4",
      "2 4 4",
      "1 1 2",
      "2 2 2"
    ],
    "correctIndex": 0,
    "explanation": "n 未变化时计算 getter 被缓存，因此第一次记录两次读取 2。改变 n 使缓存失效，下一次读取为 4。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "最终渲染值是什么？\n\n```\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>\n```",
    "options": [
      "0",
      "undefined",
      "发生错误",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "初始渲染显示 0，随后 mounted 将 count 递增。响应式更新将 DOM 补丁更新为显示 1。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "父组件在未传入 title prop 的情况下渲染此 Child。开发中会发生什么？\n\n```\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>\n```",
    "options": [
      "Vue 用空字符串填充 title",
      "开发警告报告缺失了必需的 prop",
      "该组件无法被导入",
      "总是抛出 TypeScript 错误"
    ],
    "correctIndex": 1,
    "explanation": "必需 prop 校验在开发中于缺失 prop 时发出警告。它不会阻止组件加载。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "开发中会发生什么？\n\n```\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />\n```",
    "options": [
      "Vue 将 42 转换为字符串",
      "触发开发校验器警告",
      "事件重命名为 savePayload",
      "不触发任何事件"
    ],
    "correctIndex": 1,
    "explanation": "校验器对数值载荷返回 false，因此 Vue 在开发中发出警告。emit 调用仍以载荷 42 发生。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "注入的值是什么？\n\n```\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>\n```",
    "options": [
      "fallback",
      "undefined",
      "null",
      "抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "没有祖先提供该键时，inject 返回第二个参数作为默认值。记录的值是 fallback。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Async 解析期间显示什么？\n\n```\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>\n```",
    "options": [
      "什么都不显示",
      "错误信息",
      "Loading",
      "立即显示 Async"
    ],
    "correctIndex": 2,
    "explanation": "默认插槽中的异步依赖等待期间，Suspense 渲染后备插槽。先显示段落 Loading。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "输入变化时，此子组件触发哪个事件？\n\n```\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>\n```",
    "options": [
      "input",
      "change",
      "modelValue",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "onInput 处理器以新输入值触发 update:modelValue。这正是组件 v-model 监听的事件。",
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
    "question": "当前路由为 /about 时，渲染的是什么？\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>\n```",
    "options": [
      "about",
      "undefined",
      "/",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "useRoute 返回当前路由对象。对于 URL 路径 /about，route.path 为 /about。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "composition-api"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "count 为 1 时，double getter 返回什么？\n\n```\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>\n```",
    "options": [
      "2",
      "1",
      "undefined",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "Pinia getters 接收 store 状态。count 为 1 时，double getter 返回 2。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "在 Vue Test Utils 测试中，wrapper.text() 返回什么？\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>\n```",
    "options": [
      "<p>Hello</p>",
      "undefined",
      "Hello",
      "空字符串"
    ],
    "correctIndex": 2,
    "explanation": "wrapper.text() 返回不含外层标记的渲染文本内容。挂载的段落包含 Hello。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "赋给 html 的字符串是什么？\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
    "options": [
      "<p>{{ msg }}</p>",
      "<p>hi</p>",
      "hi",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "renderToString 用组件数据求值模板并返回序列化 HTML。插值消息变为 hi。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "给定位于 pages/about.vue 的文件，会生成哪条 Nuxt 路由？\n\n```\n<template><h1>About</h1></template>\n```",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 基于文件的路由将 pages/about.vue 映射为 /about 路由。pages 下的文件路径决定 URL 路径。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Vite 开发服务器运行期间记录什么？\n\n```\n<script>\nconsole.log(import.meta.env.MODE)\n</script>\n```",
    "options": [
      "development",
      "production",
      "undefined",
      "vite"
    ],
    "correctIndex": 0,
    "explanation": "Vite 将 import.meta.env.MODE 暴露为当前模式。开发时为 development，除非选择了其他模式。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "此修改会触发 shallowRef 的重新渲染吗？\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "会，总是",
      "会，因为嵌套属性是响应式的",
      "不会，只有替换 state.value 才能触发",
      "仅在 nextTick 后"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef 不会深度转换其值。修改 state.value.n 不被追踪，因此不会触发重新渲染。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "渲染的 count 是什么？\n\n```\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Options API 合并时，组件数据在键冲突时覆盖 mixin 数据。渲染组件值 2。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>\n```",
    "options": [
      "Hello",
      "Vue",
      "undefined",
      "Hello Vue"
    ],
    "correctIndex": 3,
    "explanation": "script setup 中的顶层函数会暴露给模板。用 Vue 调用 greet 返回 Hello Vue。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "点击处理器做什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>\n```",
    "options": [
      "阻止传播并阻止默认行为",
      "仅阻止默认行为",
      "仅阻止传播",
      "运行处理器两次"
    ],
    "correctIndex": 0,
    "explanation": "stop 修饰符调用 stopPropagation，prevent 调用 preventDefault。两者都在处理器递增 n 之前应用。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "渲染到 div 上的属性有哪些？\n\n```\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>\n```",
    "options": [
      "仅 id=\"box\"",
      "id=\"box\" 和 title=\"Tip\"",
      "仅 title=\"Tip\"",
      "无属性"
    ],
    "correctIndex": 1,
    "explanation": "v-bind 作用于对象时，将每个可枚举键作为属性应用。该 div 同时收到 id 为 box 和 title 为 Tip。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "渲染哪个段落？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>\n```",
    "options": [
      "A",
      "C",
      "B",
      "三者都渲染"
    ],
    "correctIndex": 2,
    "explanation": "第一个条件为 false，score 为 60 时 else-if 条件为 true。Vue 仅渲染段落 B。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>\n```",
    "options": [
      "123",
      "312",
      "132",
      "321"
    ],
    "correctIndex": 0,
    "explanation": "展开复制数组后再排序，比较器按数值排序。渲染顺序为 1、2、3。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "记录到控制台的是什么？\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>\n```",
    "options": [
      "changed",
      "undefined",
      "什么都不记录",
      "先 1 再 2"
    ],
    "correctIndex": 0,
    "explanation": "deep 选项遍历嵌套属性，因此改变 state.nested.n 会触发侦听器。回调记录 changed。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "何时调用 clearInterval？\n\n```\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>\n```",
    "options": [
      "挂载前",
      "组件卸载时",
      "每秒一次",
      "从不"
    ],
    "correctIndex": 1,
    "explanation": "onMounted 在挂载后启动定时器。onUnmounted 在组件被移除时清除已存储的定时器 id。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "如果后代组件注入同一个 ref，渲染的是什么？\n\n```\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "Symbol 值"
    ],
    "correctIndex": 1,
    "explanation": "provide 传递的是 ref 本身，而非快照。提供者将它递增到 1，注入该键返回同一 ref。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "渲染的是什么？\n\n```\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "1",
      "undefined",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "响应式对象访问时解包 ref 属性。递增 state.n 会将底层 ref 值更新为 2，并渲染出来。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Vue Devtools 中显示哪个组件名？\n\n```\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>\n```",
    "options": [
      "ScriptSetup",
      "Article",
      "Undefined",
      "UserCard"
    ],
    "correctIndex": 3,
    "explanation": "defineOptions 在 script setup 中设置组件选项。name 选项在 Vue Devtools 中显示为 UserCard。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "sfc"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "单击一次后段落渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "v-once 仅渲染元素一次并跳过后续更新。即使 n 变为 1，段落仍保持 0。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "哪项说法准确描述了 v-if？",
    "options": [
      "它根据表达式真值添加或移除元素",
      "它始终渲染元素并切换其 CSS display",
      "它将 HTML 属性绑定到 Vue 表达式",
      "它设置元素的文本内容"
    ],
    "correctIndex": 0,
    "explanation": "v-if 根据真值有条件地创建或销毁元素。v-show 始终渲染元素并切换其 CSS display 属性。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "为什么推荐在 v-for 中使用唯一 key？",
    "options": [
      "它提高 CSS 特异性",
      "它帮助 Vue 在重新排序时识别并复用节点",
      "每个模板元素上都必需",
      "它自动对列表排序"
    ],
    "correctIndex": 1,
    "explanation": "Key 为每个节点提供稳定身份，使 Vue 能复用和重新排序现有元素，而不是重建它们。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "v-model 上的 .lazy 修饰符对文本输入做什么？",
    "options": [
      "将值转换为数字",
      "去除值的空白",
      "在 change 时同步，而非每次 input 事件时同步",
      "仅应用绑定一次"
    ],
    "correctIndex": 2,
    "explanation": "默认 v-model 监听 input 事件。使用 .lazy 时等到 change 事件，通常在失焦时触发。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "哪个事件修饰符调用 event.preventDefault()？",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".once"
    ],
    "correctIndex": 1,
    "explanation": ".prevent 修饰符调用原生事件的 preventDefault。stop 修饰符调用的则是 stopPropagation。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "在 :class 的对象语法中，何时应用某个类键？",
    "options": [
      "当值为字符串时",
      "总是应用，因为键就是类名",
      "仅在作用域样式内",
      "当值为真值时"
    ],
    "correctIndex": 3,
    "explanation": "每个键是类名，其值会被强制转换为布尔。仅当该值为真值时才包含该类。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Teleport 主要做什么？",
    "options": [
      "复制一个组件实例",
      "将触发的事件重定向到父组件",
      "将子元素渲染到另一个 DOM 位置，同时保持 Vue 所有权",
      "将两个组件合并为一个"
    ],
    "correctIndex": 2,
    "explanation": "Teleport 将渲染的子元素移动到不同的 DOM 容器，如 body。组件状态和 Vue 所有权得以保留。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Suspense 的后备内容何时显示？",
    "options": [
      "仅在异步依赖解析后",
      "当异步依赖等待期间",
      "仅在发生错误时",
      "仅在服务器端渲染期间"
    ],
    "correctIndex": 1,
    "explanation": "等待其默认插槽中的异步依赖时，Suspense 显示后备内容。依赖解析后，默认内容取代它。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "KeepAlive 的主要目的是什么？",
    "options": [
      "缓存非活动的组件实例，而不是销毁它们",
      "隐藏模板错误",
      "预取网络请求",
      "将 props 合并为单个对象"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive 在组件被切换走时保留实例。其状态保留，并在再次显示时复用。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "哪个 CSS 类标记 Vue 3 进入过渡的起始状态？",
    "options": [
      "v-enter",
      "v-enter-to",
      "v-enter-active",
      "v-enter-from"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 用 v-enter-from 作为起始状态，用 v-enter-active 覆盖整个进入时长。v-enter-to 标记最终状态。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "元素及其子元素挂载后运行的是哪个自定义指令钩子？",
    "options": [
      "created",
      "mounted",
      "updated",
      "unmounted"
    ],
    "correctIndex": 1,
    "explanation": "mounted 钩子在元素及其子元素插入后运行。updated 钩子在后续响应式更新后运行。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "在 Options API 中，mixin 与组件定义了相同的数据属性时，会发生什么？",
    "options": [
      "mixin 总是胜出",
      "Vue 抛出合并错误",
      "冲突键优先取组件值",
      "两个值会被拼接"
    ],
    "correctIndex": 2,
    "explanation": "Mixin 数据与组件数据合并，冲突键以组件值为准。两个来源的其他键都会保留。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "哪个 API 围绕在 setup 内使用的 ref 和 onMounted 等函数构建？",
    "options": [
      "Options API",
      "Composition API",
      "仅模板 API",
      "仅旧版 API"
    ],
    "correctIndex": 1,
    "explanation": "Composition API 暴露了可在 setup 或可组合函数中调用的响应式原语和生命周期函数。Options API 改用对象选项。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "options-api"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "为什么计算属性会被缓存？",
    "options": [
      "避免在响应式依赖变化前重新计算",
      "强制在每次渲染时重算",
      "将结果持久化到 localStorage",
      "禁用模板更新"
    ],
    "correctIndex": 0,
    "explanation": "仅当某个响应式依赖变化时才重新计算计算值。依赖未变时的重复读取复用缓存结果。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "使用 deep: true 配置的侦听器有什么作用？",
    "options": [
      "仅监听顶层属性",
      "将对象转换为 ref",
      "也会在嵌套属性变化时触发",
      "在一次变化后停止侦听器"
    ],
    "correctIndex": 2,
    "explanation": "默认情况下，对象上的侦听器仅在对象引用变化时触发。deep 为 true 时 Vue 遍历嵌套属性并在其修改时触发。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "在模板中如何访问来自 script setup 的 ref？",
    "options": [
      "始终用 .value",
      "通过 $refs 按名称访问",
      "refs 不能出现在模板中",
      "按名称访问，因为模板会解包 refs"
    ],
    "correctIndex": 3,
    "explanation": "模板自动解包 refs，因此 ref 名称会渲染其值。脚本代码仍需 .value 来读写 ref。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "reactive() 的一个已知限制是什么？",
    "options": [
      "它仅包装原始值",
      "每次访问都需 .value",
      "它仅代理对象，且解构后会丢失响应式",
      "它使对象不可变"
    ],
    "correctIndex": 2,
    "explanation": "reactive 仅适用于对象类型。对其属性解构会切断响应式关联，这正是提供 toRefs 的原因。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "toRefs 做什么？",
    "options": [
      "在保留响应式的同时将响应式对象转换为 refs",
      "使每个属性只读",
      "为每个键创建计算属性",
      "解包对象内的所有 refs"
    ],
    "correctIndex": 0,
    "explanation": "toRefs 将响应式对象的每个属性转换为关联回原对象的 ref。解构其结果仍能保持响应式。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "readonly() 做什么？",
    "options": [
      "深度冻结原始对象",
      "返回在写入时发出警告的代理",
      "创建无追踪的浅拷贝",
      "在每次读取属性时抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "readonly 返回追踪读取但阻止修改的代理。尝试写入会在开发中发出警告，并保持源对象不变。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "watchEffect 如何发现其依赖？",
    "options": [
      "从作为第一个参数传入的显式源发现",
      "仅从组件 props 发现",
      "从运行期间同步访问的响应式值发现",
      "不追踪任何内容且只运行一次"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect 立即运行，并追踪执行期间同步读取的任意响应式值。那些依赖变化时它会重新运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "nextTick 回调何时运行？",
    "options": [
      "立即同步运行",
      "一秒后",
      "仅在发生错误时",
      "待处理的 DOM 更新刷新后"
    ],
    "correctIndex": 3,
    "explanation": "Vue 以异步方式批处理 DOM 更新。nextTick 等到队列刷新后运行，以便读取更新后的 DOM。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "props 默认朝哪个方向流动？",
    "options": [
      "单向从父组件到子组件",
      "仅从子组件到父组件",
      "默认双向",
      "在所有组件之间全局流动"
    ],
    "correctIndex": 0,
    "explanation": "Props 是从父组件到子组件的单向向下绑定。子组件应触发事件，而不是直接修改 prop。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "为什么应使用 defineEmits 或 emits 选项声明自定义事件？",
    "options": [
      "为组件启用 v-if",
      "记录契约、校验载荷，并让监听器不落入 attrs",
      "创建组件 CSS",
      "自动注册组件"
    ],
    "correctIndex": 1,
    "explanation": "声明 emits 记录了组件契约并启用载荷校验。已声明的监听器也会从透传属性中被移除。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "何时使用插槽后备内容？",
    "options": [
      "仅在使用命名插槽时",
      "总是使用，即使已提供内容",
      "当父组件未为该插槽提供内容时",
      "仅在作用域插槽内部"
    ],
    "correctIndex": 2,
    "explanation": "放在插槽元素内部的内容仅当父组件未为该插槽提供任何内容时才渲染。它充当默认内容。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "provide/inject 主要用于什么？",
    "options": [
      "无需 prop 逐层传递即可向远端后代传递数据",
      "分发 DOM 事件",
      "声明 CSS 变量",
      "配置路由"
    ],
    "correctIndex": 0,
    "explanation": "祖先组件提供值，任意后代组件都可注入它。这样避免了穿过每个中间组件传递 props。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "可组合函数应在何处调用？",
    "options": [
      "在 CSS 文件内部",
      "在模板表达式中",
      "组件卸载后",
      "同步地在 setup 内部"
    ],
    "correctIndex": 3,
    "explanation": "使用响应式或生命周期函数的可组合函数需要活动的组件上下文。在 setup 中同步调用可保留该上下文。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "如何将组件全局注册到 Vue 应用上？",
    "options": [
      "调用 data()",
      "调用 app.component(name, Component)",
      "使用 v-model",
      "添加计算属性"
    ],
    "correctIndex": 1,
    "explanation": "app.component 把组件注册到应用实例上，使其在每个后代模板中可用。也支持局部注册。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Vue 模板表达式中允许什么？",
    "options": [
      "任意 JavaScript 语句",
      "import 语句",
      "带受限全局变量集合的 JavaScript 表达式",
      "函数声明"
    ],
    "correctIndex": 2,
    "explanation": "模板表达式在有限作用域内求值，并有全局变量白名单。不允许语句、import 和函数声明。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "哪个符号是 v-bind 的简写？",
    "options": [
      ":",
      "@",
      "#",
      "*"
    ],
    "correctIndex": 0,
    "explanation": "冒号前缀是 v-bind 的简写，因此 :href 等价于 v-bind:href。@ 前缀代表 v-on。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Vue 3 中，v-if 与 v-for 同元素时哪个优先级更高？",
    "options": [
      "v-for 优先级更高",
      "两者优先级相同",
      "取决于 key",
      "v-if 优先级更高"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 中 v-if 先于 v-for 求值，因此无法访问同元素上 v-for 作用域的变量。推荐使用分离的元素。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "多个带 value 属性、绑定同一 v-model 的复选框，绑定数据是什么类型？",
    "options": [
      "布尔值",
      "包含选中复选框值的数组",
      "单个字符串",
      "选中标志的对象"
    ],
    "correctIndex": 1,
    "explanation": "多个复选框共享同一 v-model 数组时，用户切换它们时 Vue 会向数组添加或移除每个复选框值。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "组件上 v-model 的默认 prop 和事件是哪一组？",
    "options": [
      "value 和 input",
      "modelValue 和 change",
      "modelValue 和 update:value",
      "modelValue 和 update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "组件 v-model 传递 modelValue prop，并监听 update:modelValue。子组件以新值触发该事件。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "@click=\"handler\" 默认向方法传递什么参数？",
    "options": [
      "无参数",
      "原生事件对象",
      "组件实例",
      "字符串 handler"
    ],
    "correctIndex": 1,
    "explanation": "方法处理器会收到原生 DOM 事件作为参数。用括号调用 handler() 会丢弃它。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": ":style 接受哪些值？",
    "options": [
      "对象或样式对象数组",
      "仅 CSS 字符串",
      "仅导入的样式表",
      "仅数值"
    ],
    "correctIndex": 0,
    "explanation": "Vue 接受对象语法和样式对象数组。数组中后出现的对象会覆盖同名属性的早期值。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "transition 的 mode=\"out-in\" 有什么作用？",
    "options": [
      "进入和离开同时运行",
      "完全跳过过渡",
      "仅影响 CSS 动画",
      "离开先结束，进入才开始"
    ],
    "correctIndex": 3,
    "explanation": "out-in 模式等离开元素结束后再插入进入元素。in-out 模式则按相反顺序重叠两者。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "KeepAlive 上的 include 属性有什么作用？",
    "options": [
      "它禁用缓存",
      "它为缓存组件添加 CSS 类",
      "它仅缓存名称匹配的组件",
      "它排除所有子元素"
    ],
    "correctIndex": 2,
    "explanation": "include 和 exclude 匹配组件名称以决定哪些实例可被缓存。仅匹配的组件被保留。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Teleport 的 to prop 期望什么？",
    "options": [
      "组件名称",
      "CSS 选择器或 DOM 元素",
      "prop 名称",
      "URL"
    ],
    "correctIndex": 1,
    "explanation": "to prop 会被解析为 CSS 选择器字符串或真实 DOM 元素，用于接收传送的内容。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Suspense 可在其默认插槽中等待哪类内容？",
    "options": [
      "异步组件或带异步 setup 的组件",
      "仅普通 div",
      "仅 v-for 列表",
      "仅 CSS 过渡"
    ],
    "correctIndex": 0,
    "explanation": "Suspense 等待异步 setup 调用和异步组件。它们等待期间渲染后备插槽。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "如何向自定义指令提供参数？",
    "options": [
      "在点之后作为修饰符",
      "在绑定值内部",
      "在冒号之后作为指令参数",
      "作为组件上的 prop"
    ],
    "correctIndex": 2,
    "explanation": "冒号后的文本作为 binding.arg 传入，点后则引入 binding.modifiers 的条目。表达式变为 binding.value。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Mixin 的生命周期钩子如何与组件钩子合并？",
    "options": [
      "组件钩子取代 mixin 钩子",
      "仅运行 mixin 钩子",
      "Vue 抛出错误",
      "两者都运行，mixin 钩子在组件钩子之前"
    ],
    "correctIndex": 3,
    "explanation": "生命周期钩子被合并为数组而非覆盖。同类型的 mixin 钩子先于组件钩子调用。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "为什么组件的 data 选项必须是函数？",
    "options": [
      "以便 Vue 将其转换为计算值",
      "以便每个组件实例获得独立数据",
      "因为 SSR 要求如此",
      "因为模板编译器要求如此"
    ],
    "correctIndex": 1,
    "explanation": "为每个实例调用该函数，可避免所有实例共享同一对象。这样组件状态保持独立。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "哪个 Composition API 钩子在初始渲染后运行？",
    "options": [
      "onMounted",
      "onBeforeMount",
      "onUpdated",
      "onUnmounted"
    ],
    "correctIndex": 0,
    "explanation": "onMounted 在组件挂载到 DOM 后触发。onUpdated 仅在后续响应式更新后触发。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "在 Vue Router 组件内如何读取路由参数？",
    "options": [
      "$refs.params",
      "data().params",
      "useRoute().params",
      "props.params"
    ],
    "correctIndex": 2,
    "explanation": "useRoute 可组合函数返回当前路由对象，其 params 属性包含动态路径段的值。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Pinia 如何表示 store？",
    "options": [
      "非响应式的普通对象",
      "带 getters 和 actions 的响应式状态",
      "全局 CSS 注册表",
      "单个组件的局部变量"
    ],
    "correctIndex": 1,
    "explanation": "Pinia store 保存响应式状态以及 getters 和 actions。它可在组件间共享，而无需 prop 逐层传递。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "如何将样式限定到单个 SFC？",
    "options": [
      "使用全局属性",
      "使用 module=\"true\"",
      "无需特殊属性",
      "为 style 标签添加 scoped 属性"
    ],
    "correctIndex": 3,
    "explanation": "带 scoped 的 style 标签被编译，使选择器仅影响该组件的元素。PostCSS 负责属性改写。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "哪个开发服务器功能与 Vite 关联？",
    "options": [
      "热模块替换（Hot Module Replacement）",
      "每次变化都完整刷新页面",
      "不支持 ES 模块",
      "仅生产环境打包"
    ],
    "correctIndex": 0,
    "explanation": "Vite 提供原生 ES 模块服务，并在开发中提供热模块替换。模块更新无需完整页面刷新。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "服务器端渲染中的水合（hydration）做什么？",
    "options": [
      "移除服务器 HTML 并从头渲染",
      "在客户端编译 CSS",
      "将客户端交互性附加到服务器渲染的标记上",
      "缓存 API 响应"
    ],
    "correctIndex": 2,
    "explanation": "水合让 Vue 接管现有的服务器渲染 DOM 并使其可交互。它避免在客户端重建相同标记。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Vue Test Utils 的 mount 做什么？",
    "options": [
      "将应用部署到服务器",
      "为测试隔离挂载组件",
      "构建样式表",
      "注册路由"
    ],
    "correctIndex": 1,
    "explanation": "mount 在游离的 DOM 元素上渲染组件，使测试可断言其输出并模拟交互。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Vue Devtools 可检查什么？",
    "options": [
      "压缩后的生产资源",
      "仅编译后的 SFC 模板",
      "应用托管配置",
      "组件树和响应式状态"
    ],
    "correctIndex": 3,
    "explanation": "Vue Devtools 显示组件层级、props 和响应式状态，并可检查事件和时间线。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Nuxt 是什么？",
    "options": [
      "带基于文件路由和 SSR 的 Vue 元框架",
      "仅构建工具",
      "状态管理库",
      "CSS 工具框架"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 建立在 Vue 之上，提供基于文件的路由、服务器端渲染和约定式项目结构。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "shallowRef 追踪什么来进行响应式更新？",
    "options": [
      "嵌套对象的深度修改",
      "CSS 类变化",
      "什么都不追踪",
      "仅 .value 的赋值"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef 仅在 .value 被替换时响应。修改所存对象的嵌套属性不会触发更新。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>\n```",
    "options": [
      "Visible",
      "Hidden",
      "同时显示 Visible 和 Hidden",
      "什么都不显示"
    ],
    "correctIndex": 1,
    "explanation": "show 这个 ref 为 false，因此 v-if 会移除其段落。v-else 分支会渲染 Hidden。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>\n```",
    "options": [
      "0a1b",
      "1a2b",
      "ab",
      "0b1a"
    ],
    "correctIndex": 0,
    "explanation": "v-for 提供从零开始的索引。模板打印每一项的索引及其后跟随的项，得到 0a1b。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "用户在输入框中输入 hi 后，渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "[object Object]",
      "undefined",
      "空字符串",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "v-model 将每次输入事件写入 text 这个 ref。模板会解包该 ref，因此段落显示 hi。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "单击一次后渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>\n```",
    "options": [
      "0",
      "2",
      "1",
      "什么都不显示"
    ],
    "correctIndex": 2,
    "explanation": "内联处理函数会编译为对 n.value 的自增。单击一次后，模板解包的值为 1。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "div 上有什么 class？\n\n```\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>\n```",
    "options": [
      "active",
      "error",
      "active error",
      "没有 class"
    ],
    "correctIndex": 0,
    "explanation": "对象语法只包含值为真值的键。只有 active 为真，因此 div 得到 active 这个 class。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "内联样式是什么？\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
    "options": [
      "color: red",
      "color: blue",
      "没有颜色",
      "无效"
    ],
    "correctIndex": 1,
    "explanation": "数组样式语法从左到右合并对象。后面的 blue 值会覆盖 color 属性中的 red。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "选中复选框 A 和 C 后，picked 持有的是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>\n```",
    "options": [
      "true",
      "\"A\"",
      "[\"A\", \"C\"]",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "用 v-model 绑定的数组会收集每个被选中复选框的值。选中 A 和 C 后得到包含这两个字符串的数组。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "span 在 DOM 中出现在哪里？\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>\n```",
    "options": [
      "组件根节点内部",
      "点击之前哪里都不出现",
      "模板注释内部",
      "作为 body 的子元素"
    ],
    "correctIndex": 3,
    "explanation": "Teleport 将其子元素渲染到 to 选择的目标中。这里 span 成为 body 元素的子元素。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "异步子组件解析期间显示什么？\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
    "options": [
      "Async 的内容",
      "Loading",
      "什么都不显示",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "Suspense 在异步组件挂起期间渲染后备插槽。组件加载完成后会被替换。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "当 show 变为 false 时，记录了什么？\n\n```\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>\n```",
    "options": [
      "deactivated",
      "unmounted",
      "updated",
      "什么都没有记录"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive 将子组件从视图中移除，但会缓存其实例。这会调用 onDeactivated，而不是 onUnmounted。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "离场过渡期间，哪个 class 会在整个离场持续时间内存在？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>\n```",
    "options": [
      "v-leave-from",
      "v-enter-active",
      "v-leave-active",
      "v-leave-to"
    ],
    "correctIndex": 2,
    "explanation": "v-leave-active 在整个离场阶段都留在元素上。v-leave-from 是起始状态，v-leave-to 是结束状态。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "挂载时该指令记录什么？\n\n```\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>\n```",
    "options": [
      "DIV",
      "undefined",
      "一个错误",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "本地指令名 vFocus 对应 v-focus。其 mounted 钩子收到 input 元素，该元素的 tagName 为 INPUT。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "单击一次后渲染什么？\n\n```\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>\n```",
    "options": [
      "1",
      "2",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "选项式 API 的方法将 this.n 自增到 2。模板读取更新后的响应式数据并渲染 2。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>\n```",
    "options": [
      "2",
      "1",
      "undefined",
      "一个错误"
    ],
    "correctIndex": 0,
    "explanation": "mixin 和组件的数据会合并。对于相同的键，组件自身的数据值优先。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "单击一次后渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>\n```",
    "options": [
      "1",
      "0",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "处理函数在脚本中递增 count.value。模板解包该 ref 后显示结果值 2。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>\n```",
    "options": [
      "3",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "计算属性的 getter 读取 n.value 的值 3 并返回 6。模板在渲染时会解包计算属性 ref。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "回调记录了多少次？\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "一次，记录 0",
      "一次，记录 2",
      "三次",
      "两次，先记录 1 再记录 2"
    ],
    "correctIndex": 3,
    "explanation": "监听器默认是惰性的，因此初始值不会被记录。两次同步赋值会分别用 1 和 2 触发回调。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "给定 <Child title=\"Hi\" />，渲染什么？\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
    "options": [
      "Hi",
      "title",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "父组件将 Hi 作为 title prop 传入。在模板中读取 props.title 会渲染该字符串。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "父组件的监听器收到什么？\n\n```\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />\n```",
    "options": [
      "什么都没有",
      "一个事件对象",
      "7",
      "该组件实例"
    ],
    "correctIndex": 2,
    "explanation": "emit 将事件名之后的每个参数都传给监听器。因此父组件处理函数收到数字 7。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "父组件没有提供插槽内容时，子组件渲染什么？\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
    "options": [
      "slot",
      "Default",
      "空字符串",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "插槽元素内部的文本是后备内容。只有当父组件没有提供匹配的插槽内容时才渲染它。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Child 渲染什么？\n\n```\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>\n```",
    "options": [
      "msg",
      "undefined",
      "一个错误",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "父组件的 setup 在键 msg 下提供了 hi。后代组件 Child 注入该键并将它渲染到一个段落中。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>\n```",
    "options": [
      "5",
      "0",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "组合式函数返回一个初始值为 5 的 ref。模板解包该 ref 并渲染 5。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "解构并自增后，渲染什么？\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>\n```",
    "options": [
      "1 / 1",
      "2 / 1",
      "2 / 2",
      "1 / 2"
    ],
    "correctIndex": 2,
    "explanation": "toRefs 让解构出的 n 仍与 state 关联。递增 n.value 也会更新 state.n，因此两处都渲染 2。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "给 state.n 赋值 2 时会发生什么？\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "2",
      "仍是 1，并有 Vue 警告",
      "仍是 1，且没有警告",
      "会抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "readonly 返回一个拒绝写入的代理。在开发环境中 Vue 会发出警告，值仍为 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "最开始记录什么？\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>\n```",
    "options": [
      "undefined",
      "在 n 变化之前什么都不记录",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect 会立即执行，并在执行期间跟踪 n。因此第一次记录是 2。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "记录什么？\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>\n```",
    "options": [
      "先记录 1，再记录 tick",
      "先记录 tick，再记录 1",
      "先记录 0，再记录 tick",
      "只记录 tick"
    ],
    "correctIndex": 0,
    "explanation": "同步日志读取更新后的 ref 值 1。nextTick 回调在 DOM 更新冲刷后运行并记录 tick。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "渲染的内联样式是什么？\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>\n```",
    "options": [
      "visibility: hidden",
      "没有样式",
      "display: none",
      "元素被移除"
    ],
    "correctIndex": 2,
    "explanation": "v-show 始终渲染元素并切换其 display 样式。假值会产生 display: none。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "数组反转后渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>\n```",
    "options": [
      "ab",
      "ba",
      "aa",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "reverse 在渲染前改变了 ref 持有的数组。v-for 按当前顺序迭代并打印 ba。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "输入 3 后，n 的值是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>\n```",
    "options": [
      "\"3\"（字符串）",
      "NaN",
      "0",
      "3（数字）"
    ],
    "correctIndex": 3,
    "explanation": "number 修饰符在可解析时将输入字符串转换为数字。该 ref 持有数字 3。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "单击时会发生什么？\n\n```\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>\n```",
    "options": [
      "阻止导航并记录 go",
      "发生导航并记录 go",
      "什么都不发生",
      "会抛出错误"
    ],
    "correctIndex": 0,
    "explanation": ".prevent 修饰符对单击事件调用 preventDefault。处理函数仍会运行并记录 go。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "应用了哪些 class？\n\n```\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>\n```",
    "options": [
      "base",
      "active",
      "base active",
      "没有"
    ],
    "correctIndex": 2,
    "explanation": "数组语法组合了字符串和对象。字符串 base 和为真值的对象键 active 都会被应用。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "disabled 为 true 时，span 渲染在哪里？\n\n```\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>\n```",
    "options": [
      "在 body 中",
      "在 Teleport 的原始位置",
      "哪里都不渲染",
      "在 head 中"
    ],
    "correctIndex": 1,
    "explanation": "禁用的 Teleport 会让其内容留在组件树中的原始位置，而不是移动到目标处。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "异步组件解析完成后，显示什么？\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
    "options": [
      "Loading",
      "一个错误",
      "什么都不显示",
      "Page 的内容"
    ],
    "correctIndex": 3,
    "explanation": "Suspense 只在挂起期间显示后备内容。导入的组件加载后，默认插槽会渲染其内容。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "哪个子组件会被缓存？\n\n```\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>\n```",
    "options": [
      "仅 Alpha",
      "仅 Beta",
      "两者都缓存",
      "两者都不缓存"
    ],
    "correctIndex": 0,
    "explanation": "include 匹配组件的 name 选项。只有 Alpha 匹配，因此只有它的实例被 KeepAlive 缓存。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "哪些元素会接收列表过渡 class？\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>\n```",
    "options": [
      "ul",
      "body",
      "每个 li",
      "没有元素"
    ],
    "correctIndex": 2,
    "explanation": "TransitionGroup 将过渡 class 应用到其子元素，而不是包装元素。这里每个 li 都是过渡目标。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "n 变为 1 后，该指令记录什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
    "options": [
      "0",
      "1",
      "什么都不记录",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "模板表达式会解包 ref，因此 binding.value 是数字 1。响应式变化后会运行 updated 钩子。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "运行哪个方法？\n\n```\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>\n```",
    "options": [
      "mixin",
      "两者拼接",
      "一个错误",
      "component"
    ],
    "correctIndex": 3,
    "explanation": "同名方法会合并，组件自身的实现优先。模板调用的是组件版本。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>\n```",
    "options": [
      "4",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "计算属性 getter 将 this.n 读取为 2 并返回 4。模板直接渲染计算属性值。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "记录什么？\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>\n```",
    "options": [
      "什么都不记录",
      "2",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "immediate 选项会立即用当前值调用监听器。因此记录的是 1。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "composition-api",
      "watchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>\n```",
    "options": [
      "Pass",
      "Fail",
      "两者都渲染",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "条件 score > 0 为 false。v-if 跳过其段落，随后的 v-else 渲染 Fail。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>\n```",
    "options": [
      "1=a",
      "a",
      "1",
      "a=1"
    ],
    "correctIndex": 3,
    "explanation": "迭代对象时，v-for 先提供值、后提供键。模板打印 a=1。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "此模板中文本何时更新？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "在 change 或失去焦点时",
      "每次按键时",
      "永不更新",
      "仅在提交时"
    ],
    "correctIndex": 0,
    "explanation": "lazy 修饰符让 v-model 监听 change 而不是 input。字段失去焦点时段落会更新。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "单击后渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>\n```",
    "options": [
      "0",
      "undefined",
      "1",
      "一个错误"
    ],
    "correctIndex": 2,
    "explanation": "内联箭头函数是有效的处理函数，会递增解包后的 ref。渲染值变为 1。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "内联样式是什么？\n\n```\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>\n```",
    "options": [
      "font-size: 10",
      "font-size: 10px",
      "fontSize: 10px",
      "无效"
    ],
    "correctIndex": 1,
    "explanation": "表达式构建出字符串 10px。Vue 将驼峰键规范化为 CSS 属性 font-size。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "哪个指令会将其元素从 DOM 中移除？\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>\n```",
    "options": [
      "仅 v-show",
      "两者都移除",
      "都不移除",
      "仅 v-if"
    ],
    "correctIndex": 3,
    "explanation": "为假的 v-if 会阻止段落被创建。v-show 保留其段落，并用 display: none 将其隐藏。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "view 变化时，前一个组件会怎样？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
    "options": [
      "实例被缓存并复用",
      "切换时实例被销毁",
      "会发出警告",
      "只渲染一次"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive 缓存每个动态组件实例，而不是卸载它。切回来会恢复其之前的状态。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "使用 appear 时，初始显示使用哪个 class？\n\n```\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>\n```",
    "options": [
      "v-appear-from",
      "v-show-from",
      "v-enter-from",
      "没有 class"
    ],
    "correctIndex": 2,
    "explanation": "appear 属性会在初始挂载时应用正常的进入 class。因此起始 class 是 v-enter-from。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "挂载时记录什么？\n\n```\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>\n```",
    "options": [
      "color",
      "red",
      "undefined",
      "一个错误"
    ],
    "correctIndex": 1,
    "explanation": "冒号后的文本会作为 binding.arg 传入。这里它是字符串 red。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "挂载期间哪些钩子会记录？\n\n```\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>\n```",
    "options": [
      "仅 before",
      "仅 mounted",
      "什么都不记录",
      "先 before 后 mounted"
    ],
    "correctIndex": 3,
    "explanation": "onBeforeMount 在初始 DOM 插入之前运行，随后 onMounted 在插入后运行。两者按此顺序记录。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "哪个钩子先记录？\n\n```\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>\n```",
    "options": [
      "mixin",
      "component",
      "都不记录",
      "同时记录"
    ],
    "correctIndex": 0,
    "explanation": "mixin 的生命周期钩子会在组件自身钩子之前合并。因此 mixin 的 mounted 钩子先记录。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "<script setup> 对单文件组件中的顶层绑定做了什么？",
    "options": [
      "将它们注册为应用的全局属性",
      "将每个绑定转换为 CSS 自定义属性",
      "让它们可直接在组件模板中使用",
      "阻止它们在模板中使用"
    ],
    "correctIndex": 2,
    "explanation": "在 <script setup> 顶层声明的绑定无需返回即可暴露给模板。它们的作用域是组件本身，而不是全局。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "哪项陈述正确区分了 ref 和 reactive？",
    "options": [
      "ref 将值包装为带有 .value 的对象，而 reactive 返回对象的代理",
      "reactive 仅适用于原始值",
      "ref 不能持有对象",
      "它们是行为完全相同的别名"
    ],
    "correctIndex": 0,
    "explanation": "ref 接受任意值，并通过 .value 属性暴露它。reactive 将对象转换为响应式代理，并不包装它。",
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
    "question": "为什么脚本逻辑中创建的 ref 必须用 .value 访问？",
    "options": [
      "因为 ref 在模板之外是只读的",
      "因为 ref 对象在其 value 属性上存储内部值",
      "因为 .value 会触发网络请求",
      "因为 Vue 会重命名所有以 Ref 结尾的变量"
    ],
    "correctIndex": 1,
    "explanation": "ref 是一个包装对象，其 value 属性持有被跟踪的数据。模板和响应式对象会自动解包 ref，但普通脚本代码不会。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "reactive 如何为对象实现响应式？",
    "options": [
      "每次渲染时复制该对象",
      "对每个原始值使用 Object.defineProperty",
      "将对象序列化为 JSON",
      "返回一个拦截读取和写入的 ES 代理"
    ],
    "correctIndex": 3,
    "explanation": "reactive 返回一个 ES Proxy，它跟踪属性访问并在变更时触发 effect。Vue 3 不对响应式对象使用 Object.defineProperty。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "是什么让 Vue 3 中的计算属性高效？",
    "options": [
      "它们在每次组件渲染时重新运行",
      "它们缓存结果，仅在依赖变化时重新计算",
      "它们完全绕过响应式系统",
      "它们总是返回一个 Promise"
    ],
    "correctIndex": 1,
    "explanation": "计算属性 getter 会按其响应式依赖缓存。重复读取会返回缓存值，直到其中某个依赖变化。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "关于 watchEffect，哪个陈述正确？",
    "options": [
      "它仅在被显式停止时运行",
      "它像 watch 一样需要源参数",
      "它立即运行，并跟踪执行期间访问的依赖",
      "它从不跟踪嵌套属性读取"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect 会立即执行回调，并跟踪该次运行中同步读取的任意响应式依赖。依赖变化时它会重新运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "要让 watch 对响应式对象内部深层变更做出反应，需要什么？",
    "options": [
      "监听器的 deep: true 选项",
      "immediate: true 选项",
      "变更前调用 nextTick",
      "什么都不需要，因为 watch 默认就是深层的"
    ],
    "correctIndex": 0,
    "explanation": "watch 源默认是浅层的。设置 deep: true 可让监听器遍历嵌套值，并在内部变更时触发。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "解构响应式对象时，toRefs 解决了什么问题？",
    "options": [
      "让对象变为只读",
      "将数组转换为普通对象",
      "跳过所有依赖跟踪",
      "通过将每个属性转换为 ref 来保持响应式"
    ],
    "correctIndex": 3,
    "explanation": "直接解构响应式对象会复制原始值并失去与源的关联。toRefs 返回的 ref 会与原属性保持同步。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "代码尝试给 readonly 代理的属性赋值时会发生什么？",
    "options": [
      "该值存入隐藏的影子副本",
      "Vue 记录警告，原值不变",
      "代理重新变为响应式",
      "赋值被转换为触发的事件"
    ],
    "correctIndex": 1,
    "explanation": "readonly 返回一个阻止变更的代理。写入尝试会产生开发环境警告，底层值保持不变。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "onMounted 钩子何时运行？",
    "options": [
      "组件实例创建之前",
      "任意响应式依赖变化时",
      "组件挂载到 DOM 之后",
      "仅当组件被销毁时"
    ],
    "correctIndex": 2,
    "explanation": "onMounted 在初始渲染和 DOM 插入后运行一次。它是进行 DOM 访问和命令式初始化的合适位置。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "用选项式 API 时，本地定义的组件能在模板中使用之前需要什么？",
    "options": [
      "必须本地或全局注册",
      "必须用 Teleport 包裹",
      "必须导出一个 store",
      "必须定义插槽"
    ],
    "correctIndex": 0,
    "explanation": "用选项式 API 时，组件必须列在 components 选项中或全局注册。<script setup> 会通过 import 自动处理本地注册。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "options-api"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "哪个编译器宏在 <script setup> 中声明可接受的 props？",
    "options": [
      "defineExpose",
      "defineEmits",
      "仅 defineSlots",
      "defineProps"
    ],
    "correctIndex": 3,
    "explanation": "defineProps 声明组件的 props 接口，且仅在 <script setup> 中可用。它无需 import，并会被编译掉。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "在 <script setup> 中，defineEmits 返回什么？",
    "options": [
      "一个响应式 props 对象",
      "触发已声明事件的 emit 函数",
      "组件实例",
      "插槽渲染函数"
    ],
    "correctIndex": 1,
    "explanation": "defineEmits 返回用于触发已声明事件的 emit 函数。声明事件可让 Vue 校验载荷并记录组件接口。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Vue 3 中的作用域插槽是什么？",
    "options": [
      "仅在服务端渲染的插槽",
      "通过插槽 props 向父组件暴露子组件数据的插槽",
      "仅该插槽应用 CSS 的插槽",
      "只能使用一次的插槽"
    ],
    "correctIndex": 1,
    "explanation": "作用域插槽通过插槽 props 将数据从子组件传给父组件，让父组件能用子组件提供的值自定义渲染。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "provide 和 inject 的主要目的是什么？",
    "options": [
      "无需逐级传递即可向深层传递数据",
      "创建全局 CSS 变量",
      "注册自定义元素",
      "替代所有组件事件"
    ],
    "correctIndex": 0,
    "explanation": "祖先组件提供一个值，任意后代都能注入它，从而避免通过中间组件逐级传递 props（prop drilling）。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "哪项最能描述 Vue 组合式函数？",
    "options": [
      "编译模板的构建插件",
      "组合 class 的 CSS 工具",
      "使用组合式 API 封装有状态逻辑的可复用函数",
      "一种特殊的全局组件"
    ],
    "correctIndex": 2,
    "explanation": "组合式函数将响应式状态、计算属性和监听器分组，供多个组件复用。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "v-model 默认在自定义组件上使用哪个 prop 与事件组合？",
    "options": [
      "value 和 input",
      "model 和 change",
      "vmodel 和 update",
      "modelValue 和 update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "在组件上，v-model 传递 modelValue prop 并监听 update:modelValue。可用参数和修饰符自定义该映射。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "components"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "v-if 和 v-show 在渲染行为上有何不同？",
    "options": [
      "v-if 有条件地创建元素，而 v-show 始终渲染它并切换 display",
      "v-show 为 false 时销毁元素",
      "v-if 只切换一个 CSS class",
      "两者是完全相同的别名"
    ],
    "correctIndex": 0,
    "explanation": "v-if 是惰性的，仅在为真时创建节点。v-show 将节点保留在 DOM 中，并改变其 CSS display 属性。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "为什么每个 v-for 项都应有稳定唯一的 key？",
    "options": [
      "没有它列表根本无法渲染",
      "可让 Vue 在重排时识别并复用节点",
      "它会自动对列表排序",
      "它设置每项的 CSS id"
    ],
    "correctIndex": 1,
    "explanation": "key 为每个节点提供稳定标识，让 Vue 在列表变化时正确复用、移动或移除元素。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "哪个事件修饰符会停止事件传播？",
    "options": [
      ".prevent",
      ".self",
      ".stop",
      ".passive"
    ],
    "correctIndex": 2,
    "explanation": ".stop 修饰符对事件调用 stopPropagation。.prevent 修饰符改用 preventDefault。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "在 Vue 3 的 class 对象语法中，何时包含某个 class 名？",
    "options": [
      "仅当值为非空字符串时",
      "仅在作用域样式中",
      "总是包含，因为键就是 class 名",
      "当关联值为真值时"
    ],
    "correctIndex": 3,
    "explanation": "每个键是 class 名，每个值会被强制转为布尔值。仅当值为真值时才应用该 class。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "v-model 上的 .number 修饰符做什么？",
    "options": [
      "尽可能将输入值转换为数字",
      "将输入限制为数字键盘字符",
      "将值四舍五入为整数",
      "将值转换为字符串"
    ],
    "correctIndex": 0,
    "explanation": ".number 修饰符对绑定值应用数字转换。如果结果无法解析为数字，则保留原字符串。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "哪个内置指令用于动态绑定 HTML 属性？",
    "options": [
      "v-on",
      "v-bind",
      "v-text",
      "v-slot"
    ],
    "correctIndex": 1,
    "explanation": "v-bind 将表达式绑定到属性，其简写是 :。v-on 绑定事件监听器。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "在 Vue 模板中，Mustache 插值 {{ value }} 可以用在哪里？",
    "options": [
      "直接在 HTML 属性值内部",
      "仅在 script 标签内",
      "元素的文本内容中",
      "仅在注释中"
    ],
    "correctIndex": 2,
    "explanation": "Mustache 语法将文本插值到元素内容中。属性必须用 v-bind，而不是 Mustache 插值。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Teleport 组件做什么？",
    "options": [
      "将组件实例移到另一个 Vue 应用",
      "在每条路由中复制其子元素",
      "将子元素渲染到不同的 DOM 位置，同时保持逻辑归属",
      "将其子元素转换为字符串"
    ],
    "correctIndex": 2,
    "explanation": "Teleport 将其内容插入另一个 DOM 容器，常用于模态框的 body。渲染内容仍属于原组件树。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Suspense 的异步依赖树挂起期间渲染什么？",
    "options": [
      "后备插槽内容",
      "一个空的注释节点",
      "之前的路由",
      "错误页面"
    ],
    "correctIndex": 0,
    "explanation": "Suspense 在异步组件或异步 setup 未解析期间显示后备插槽，然后切换到默认内容。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "KeepAlive 对被包裹的动态组件做了什么？",
    "options": [
      "阻止组件更新",
      "将组件转换为静态字符串",
      "缓存非活动组件实例，而不是销毁它们",
      "同时渲染所有缓存的组件"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive 在切走时缓存组件实例并保留状态。activated 和 deactivated 钩子报告这些切换。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Transition 元素进入时会应用哪一对 class？",
    "options": [
      "v-show 和 v-hide",
      "v-enter-from 和 v-enter-to（以及 v-enter-active）",
      "v-if 和 v-else",
      "v-active 和 v-done"
    ],
    "correctIndex": 1,
    "explanation": "过渡在插入前应用 v-enter-from，插入后应用 v-enter-to，并全程保留 v-enter-active。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "自定义指令的哪个钩子在元素插入 DOM 后立即运行？",
    "options": [
      "created",
      "beforeUpdate",
      "unmounted",
      "mounted"
    ],
    "correctIndex": 3,
    "explanation": "mounted 钩子在绑定元素插入后运行。created 钩子在属性和监听器应用之前运行。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Vue 3 中 mixin 如何与组件组合？",
    "options": [
      "其选项合并进组件选项",
      "替换组件模板",
      "创建一个独立的 Vue 应用",
      "禁用响应式"
    ],
    "correctIndex": 0,
    "explanation": "mixin 将其选项与组件选项合并，多数情况下组件值优先。现在复用更推荐组合式函数。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "哪项对比了选项式 API 与组合式 API？",
    "options": [
      "选项式 API 无法定义计算属性",
      "组合式 API 要求每个组件都用 mixin",
      "选项式 API 按选项类型分组代码，而组合式 API 按逻辑功能分组代码",
      "组合式 API 仅在 Nuxt 中可用"
    ],
    "correctIndex": 2,
    "explanation": "选项式 API 将代码组织为 data、methods 和 computed 等部分。组合式 API 将相关逻辑放在 setup 或 <script setup> 中。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "setup 函数在组件生命周期中何时调用？",
    "options": [
      "组件卸载之后",
      "组件创建之前，作为组合式 API 逻辑的入口",
      "每次 DOM 更新之后",
      "仅在服务端渲染期间"
    ],
    "correctIndex": 1,
    "explanation": "setup 在组件实例完全创建之前、任何生命周期钩子之前运行。它是声明响应式状态和函数的地方。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "await nextTick() 保证了什么？",
    "options": [
      "取消所有挂起的监听器",
      "强制整页刷新",
      "将 ref 转换为响应式对象",
      "等待 Vue 冲刷挂起的 DOM 更新"
    ],
    "correctIndex": 3,
    "explanation": "nextTick 在当前更新队列冲刷后解析。当代码必须在改变响应式状态后读取 DOM 时使用它。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Vue Router 中如何读取 /users/42 这类 URL 片段？",
    "options": [
      "通过 useRoute() 的 route.params",
      "仅通过 router-view 的 props",
      "仅通过 window.location.hash",
      "通过全局 mixin"
    ],
    "correctIndex": 0,
    "explanation": "动态路径片段会作为 route.params 暴露在 useRoute() 返回的响应式 route 对象上。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "全局 beforeEach 守卫在 Vue Router 中起什么作用？",
    "options": [
      "全局注册组件",
      "路由加载期间渲染后备内容",
      "每次导航前运行，可允许重定向、通过或取消",
      "将路由打包为单个文件"
    ],
    "correctIndex": 2,
    "explanation": "beforeEach 在每次导航前运行，可以调用 next、返回路由位置，或返回 false 取消导航。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "在 Pinia 中，store 的可变状态在哪里定义？",
    "options": [
      "在 actions 选项中",
      "在 state 选项中，以返回对象的函数形式定义",
      "在 plugins 数组中",
      "在 components 选项中"
    ],
    "correctIndex": 1,
    "explanation": "Pinia store 以函数形式声明 state 来返回初始对象。Getters 派生值，Actions 包含变更逻辑。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Pinia 中哪个概念用于异步或多步骤的状态变化？",
    "options": [
      "Getters",
      "Plugins",
      "Directives",
      "Actions"
    ],
    "correctIndex": 3,
    "explanation": "Pinia 的 Actions 可以是异步的，并可直接变更 state。Getters 是缓存的派生值，应保持无副作用。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Vue Devtools 能对运行中的 Vue 3 应用检查什么？",
    "options": [
      "组件树、状态、props 和事件时间线",
      "仅编译后的 CSS 包",
      "服务器操作系统进程",
      "仅网络请求"
    ],
    "correctIndex": 0,
    "explanation": "Vue Devtools 显示组件层级、响应式状态、props、触发的事件和时间线。它还与 Pinia 和 Router 集成。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Vue Test Utils 中哪个辅助函数默认打桩子组件来挂载组件？",
    "options": [
      "renderToString",
      "createSSRApp",
      "shallowMount",
      "defineComponent"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount 打桩子组件以隔离被测试组件。mount 渲染包含真实子组件的完整树。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "服务端渲染中的水合（hydration）是什么？",
    "options": [
      "压缩 HTML 响应",
      "将客户端 Vue 行为附加到服务端渲染的 HTML 上",
      "将 CSS 转换为内联样式",
      "渲染前删除服务端标记"
    ],
    "correctIndex": 1,
    "explanation": "服务端发送 HTML 后，客户端创建 SSR 应用并水合现有 DOM，而不是重建它。标记必须匹配以避免警告。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Nuxt 如何从 pages 目录创建路由？",
    "options": [
      "每条路由都必须在 main.js 中声明",
      "路由需要路由配置文件",
      "路由由 Vite 插件手动生成",
      "pages 下的每个文件按约定映射到一个 URL 路径"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 使用基于文件的路由：pages/about.vue 对应 /about。嵌套文件夹和带括号的文件名创建嵌套和动态路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "开发期间 Vite 为 Vue 单文件组件提供了什么？",
    "options": [
      "对模块进行热更新（Hot Module Replacement）",
      "自动数据库迁移",
      "内置关系型数据库",
      "仅编译为单个 HTML 文件"
    ],
    "correctIndex": 0,
    "explanation": "Vite 开发服务器原生提供模块服务，并在文件变化时应用热更新。组件状态常通过 HMR 保留。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "markRaw 对对象做了什么？",
    "options": [
      "将对象转换为计算属性 ref",
      "让每个属性变为只读",
      "让对象退出基于代理的响应式转换",
      "每次访问时深克隆对象"
    ],
    "correctIndex": 2,
    "explanation": "markRaw 标记一个对象，使 reactive 不会将其转换为代理。它适用于第三方类实例和大型不可变数据。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "哪个指令只渲染一次模板块并跳过后续更新？",
    "options": [
      "v-cloak",
      "v-once",
      "v-pre",
      "v-html"
    ],
    "correctIndex": 1,
    "explanation": "v-once 只渲染元素及其子元素一次，然后跳过更新。它可减少静态内容的工作量。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "SFC 中的作用域样式如何避免影响无关组件？",
    "options": [
      "它仅在影子 DOM 内生效",
      "它被重命名为带 !important 的全局 class",
      "它仅应用于 id 匹配的元素",
      "Vue 为元素和选择器添加唯一的 data 属性"
    ],
    "correctIndex": 3,
    "explanation": "作用域样式用唯一属性选择器编译。只有该组件渲染的元素才带有该属性。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "toRef 从响应式对象创建什么？",
    "options": [
      "与该对象某个属性关联的 ref",
      "没有响应式的整个对象副本",
      "该对象的只读版本",
      "组件模板引用"
    ],
    "correctIndex": 0,
    "explanation": "toRef 将响应式对象的单个属性转换为与源保持同步的 ref。与 toRefs 不同，它处理单个键。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "shallowReadonly 与 readonly 有何不同？",
    "options": [
      "shallowReadonly 还会将原始值转换为 ref",
      "shallowReadonly 阻止包括嵌套在内的所有变更",
      "shallowReadonly 让根级别只读，但嵌套对象仍可变",
      "shallowReadonly 是 toRefs 的别名"
    ],
    "correctIndex": 2,
    "explanation": "readonly 默认是深层的，而 shallowReadonly 仅作用于根级属性。嵌套对象仍可变。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "组件中 watchEffect 回调默认何时运行？",
    "options": [
      "仅每次父组件渲染之后",
      "立即运行，随后在依赖变化时于每次组件更新前运行",
      "仅组件卸载时",
      "仅在手动调用 flush 之后"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect 立即运行，并使用默认 pre 冲刷，因此重运行发生在组件更新之前。flush 选项可改变这一时机。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "为什么改变影响布局的状态后常用 nextTick？",
    "options": [
      "取消上次渲染",
      "临时禁用响应式",
      "强制垃圾回收",
      "在 Vue 应用更新后读取 DOM 尺寸"
    ],
    "correctIndex": 3,
    "explanation": "DOM 更新是批处理且异步的。等待 nextTick 可确保测量或聚焦调用发生在新 DOM 就位之后。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "performance"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Vue Devtools 哪个功能有助于随时间检查状态变化？",
    "options": [
      "CSS 预处理器控制台",
      "包体积分析器",
      "时间线和组件状态检查器",
      "路由编译器"
    ],
    "correctIndex": 2,
    "explanation": "Devtools 时间线记录变更和组件更新等事件，检查器则显示当前状态和 props。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "count",
      "[object Object]",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "模板自动解包 ref，因此插值渲染的是内部数字 3，而不是包装对象。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "单击一次按钮后显示什么？\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>\n```",
    "options": [
      "2",
      "1",
      "3",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "单击处理函数递增响应式属性。模板读取更新后的代理值并显示 2。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "event-handling"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>\n```",
    "options": [
      "A",
      "B",
      "undefined",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "计算属性 getter 在读取时拼接两个解包后的值。模板渲染 AB。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "n 被重新赋值后记录什么？\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "仅记录 2",
      "先记录 1，再记录 2",
      "仅记录 1",
      "什么都不记录"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect 立即运行并记录 1，随后当被跟踪的 ref 变化时重新运行并记录 2。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "state.x 变化后渲染什么？\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "5",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRefs 让解构出的 x 仍与 state.x 关联。在模板中读取 x 会解包该 ref，因此显示 5。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "该 readonly 对象中保留的值是什么？\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "会抛出 TypeError"
    ],
    "correctIndex": 0,
    "explanation": "给 readonly 代理设置属性会产生警告且不改变值。模板仍显示 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "单击按钮后记录什么？\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>\n```",
    "options": [
      "0",
      "undefined",
      "一个空字符串",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "nextTick 等待 DOM 反映 n.value = 1，因此记录时段落文本是字符串 1。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>\n```",
    "options": [
      "No",
      "Yes",
      "两者都渲染",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "show 这个 ref 为 true，因此 v-if 分支渲染 Yes，v-else 分支被跳过。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "渲染什么文本？\n\n```\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>\n```",
    "options": [
      "1:a 2:b",
      "a b",
      "0:a 1:b",
      "0:b 1:a"
    ],
    "correctIndex": 2,
    "explanation": "v-for 别名提供从零开始的索引，因此每项打印其索引和值，得到 0:a 1:b。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "单击两次后渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>\n```",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": ".once 修饰符在第一次调用后移除监听器。第二次单击不会再递增。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "\"\"",
      "undefined",
      "input",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "该 ref 以 hi 初始化输入框，并被插值到段落中。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "哪个 class 应用到 div？\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>\n```",
    "options": [
      "off",
      "on",
      "on off",
      "没有 class"
    ],
    "correctIndex": 1,
    "explanation": "对象 class 语法仅包含真值键。ok 为 true、!ok 为 false，因此只应用 on。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "内联颜色是什么？\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
    "options": [
      "red",
      "没有颜色",
      "blue",
      "无效样式"
    ],
    "correctIndex": 2,
    "explanation": "数组样式语法按顺序合并对象，因此后面的 blue 值覆盖 red。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "当以 <Child msg=\"Hi\" /> 使用时，Child 渲染什么？\n\n```\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>\n```",
    "options": [
      "Hi",
      "msg",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "defineProps 声明了 msg，父组件传入的值 Hi 通过 props 对象暴露在模板中。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "单击一次后，inc 事件的载荷是什么？\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>\n```",
    "options": [
      "undefined",
      "\"inc\"",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "单击处理函数以 2 作为第二个参数触发已声明的 inc 事件，它成为事件载荷。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "没有提供插槽内容时渲染什么？\n\n```\n<template><p><slot>Default</slot></p></template>\n```",
    "options": [
      "什么都不渲染",
      "Default",
      "<slot>Default</slot>",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "当父组件没有提供对应内容时，插槽元素会渲染其后备子元素。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>\n```",
    "options": [
      "undefined",
      "null",
      "7",
      "\"key\""
    ],
    "correctIndex": 2,
    "explanation": "inject 读取同一组件树中 provide 提供的值。模板显示提供的数字 7。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "切换关闭再打开时，Child 状态会怎样？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>\n```",
    "options": [
      "状态被保留",
      "状态被重置",
      "状态被销毁",
      "会抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "v-if 移除 Child 时，KeepAlive 会缓存其实例，因此切回来会复用相同状态。没有 KeepAlive 时子组件会被销毁并重建。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "段落插入在哪里？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>\n```",
    "options": [
      "组件根节点内部",
      "哪里都不插入",
      "在文档 head 中",
      "作为 body 的子元素"
    ],
    "correctIndex": 3,
    "explanation": "Teleport 将渲染内容移到 CSS 选择器目标（这里是 body），归属仍属于该组件。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "show 变为 false 时会发生什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>\n```",
    "options": [
      "立即被移除",
      "应用离场 class 后再移除元素",
      "永远留在 DOM 中",
      "会抛出错误"
    ],
    "correctIndex": 1,
    "explanation": "Transition 应用离场 class，并等待 CSS 过渡或动画完成后再移除元素。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "挂载时会发生什么？\n\n```\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>\n```",
    "options": [
      "什么都不发生",
      "会抛出错误",
      "输入框获得焦点",
      "值会被修剪"
    ],
    "correctIndex": 2,
    "explanation": "本地指令 vFocus 以 input 元素运行其 mounted 钩子，该钩子对它调用 focus。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "记录什么？\n\n```\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "ready",
      "mounted",
      "undefined",
      "什么都不记录"
    ],
    "correctIndex": 0,
    "explanation": "onMounted 回调在初始 DOM 插入后运行，并记录字符串 ready。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "此样式影响哪些段落？\n\n```\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>\n```",
    "options": [
      "文档中的所有段落",
      "没有段落",
      "仅父组件中的段落",
      "仅此组件渲染的段落"
    ],
    "correctIndex": 3,
    "explanation": "作用域样式会为此组件的元素添加唯一属性，因此选择器只匹配其自身段落。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "对于路由 /users/42 渲染什么？\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
    "options": [
      "undefined",
      "42",
      "id",
      "/users/42"
    ],
    "correctIndex": 1,
    "explanation": "动态片段 id 可在 route.params 上获取，因此段落显示 42。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "如果 store.n 从 0 开始，单击一次后显示什么？\n\n```\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>\n```",
    "options": [
      "0",
      "undefined",
      "1",
      "一个错误"
    ],
    "correctIndex": 2,
    "explanation": "调用 store action 会递增其状态，模板读取更新值 1。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "event-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "此测试检查什么？\n\n```\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
    "options": [
      "单击后渲染的文本是 1",
      "按钮被禁用",
      "组件触发了 click",
      "store 被重置"
    ],
    "correctIndex": 0,
    "explanation": "该测试挂载 Counter，模拟单击其按钮，并断言包装器文本等于 1。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "这里 renderToString 返回什么？\n\n```\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))\n```",
    "options": [
      "一个 DOM 节点",
      "值为 undefined 的 Promise",
      "虚拟 DOM 树",
      "HTML 字符串"
    ],
    "correctIndex": 3,
    "explanation": "服务端渲染器将应用序列化为 HTML 字符串，可在水合前发送到客户端。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "此 Nuxt 页面处理哪个 URL？\n<!-- pages/about.vue -->\n\n```\n<template><p>About</p></template>\n```",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 基于文件的路由按约定将 pages/about.vue 映射到 /about 路径。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "开发期间此 SFC 变化时 Vite 做什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "总是强制整页刷新",
      "仅为生产环境编译",
      "热更新模块，通常保留状态",
      "删除之前的包"
    ],
    "correctIndex": 2,
    "explanation": "Vite 开发服务器对 Vue SFC 应用热模块替换，尽可能在不整页刷新的情况下更新组件。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "单击一次后段落显示什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>\n```",
    "options": [
      "0",
      "1",
      "2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "v-once 只渲染段落一次，因此之后 n 的变化不会更新其文本。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "赋值后渲染什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "8",
      "2",
      "16",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "写入计算属性 setter 会将赋值减半并在 n 中存入 4，模板渲染该值。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "记录什么值？\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "什么都不记录"
    ],
    "correctIndex": 1,
    "explanation": "启用 deep 后，监听器遍历嵌套对象并记录更新后的 b 值 2。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "记录什么？\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "undefined",
      "一个 Proxy",
      "1",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRaw 返回代理背后的原始对象，其属性 n 持有数字 1。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "2",
      "1",
      "undefined",
      "一个错误"
    ],
    "correctIndex": 0,
    "explanation": "模板解包该 ref，因此读取 s.n 会读到已变更的内部对象。shallowRef 不跟踪该变更，但初始渲染显示 2。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>\n```",
    "options": [
      "undefined",
      "[object Object]",
      "一个错误",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "markRaw 让内部对象不被代理化，但其普通属性 n 仍可读并渲染 1。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "父模板 ref 能访问什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "什么都访问不到",
      "n",
      "一个错误",
      "仅一个私有副本"
    ],
    "correctIndex": 1,
    "explanation": "在 <script setup> 中实例默认封闭。defineExpose 明确将 n 暴露给父模板 ref。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "components"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>\n```",
    "options": [
      "什么都不渲染",
      "一个普通 div",
      "Foo 组件",
      "一个错误"
    ],
    "correctIndex": 2,
    "explanation": "动态组件语法使用 :is 的值选择渲染哪个组件，这里是 Foo。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "输入 5 后，typeof n 是什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>\n```",
    "options": [
      "number",
      "string",
      "object",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": ".number 修饰符转换有效的数字输入，因此 n 持有数字 5，typeof 为 number。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "DOM 中有什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>\n```",
    "options": [
      "没有 p 元素",
      "带 display: block 的 p",
      "一个错误",
      "带 display: none 的 p"
    ],
    "correctIndex": 3,
    "explanation": "v-show 始终渲染元素并切换其内联 display 样式。为 false 时段落带有 display: none。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "没有异步依赖时渲染什么？\n\n```\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>\n```",
    "options": [
      "Loading",
      "1",
      "两者都渲染",
      "什么都不渲染"
    ],
    "correctIndex": 1,
    "explanation": "没有挂起的内容，因此 Suspense 立即渲染默认插槽，后备内容不会被用到。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "消息何时记录？\n\n```\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "在 setup 期间",
      "每次渲染时",
      "组件卸载时",
      "从不记录"
    ],
    "correctIndex": 2,
    "explanation": "onUnmounted 钩子在组件实例从 DOM 中拆除时触发。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "按顺序记录什么？\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "0、clean、1",
      "0、1",
      "clean、1",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "effect 立即记录 0，重运行前运行其清理函数，然后记录新值 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Vue Devtools 中显示什么状态？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "count: undefined",
      "不显示任何状态",
      "count: \"2\"",
      "count: 2"
    ],
    "correctIndex": 3,
    "explanation": "Devtools 在组件状态下列出该 setup ref 及其解包后的数字值 2。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "store.double 返回什么？\n\n```\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})\n```",
    "options": [
      "3",
      "6",
      "undefined",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "该 getter 将状态值 count 3 加倍，因此读取 store.double 得 6。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "此脚本做什么？\n\n```\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>\n```",
    "options": [
      "刷新页面",
      "抛出错误",
      "导航到 /about",
      "什么都不做"
    ],
    "correctIndex": 2,
    "explanation": "router.push 以编程式方式导航到 /about 路由，无需整页刷新。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "水合期间会发生什么？\n<!-- server HTML: <p>server</p> -->\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>\n```",
    "options": [
      "水合不匹配警告，客户端文本被渲染",
      "服务端文本永远保留",
      "会抛出错误",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "客户端文本与服务端标记不同，因此 Vue 发出水合不匹配警告，并应用客户端值。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "单击一次后记录什么？\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>\n```",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "nextTick 之后列表项已被渲染，因此查询找到一个 li 元素。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
    "options": [
      "9",
      "1",
      "undefined",
      "会抛出 TypeError"
    ],
    "correctIndex": 1,
    "explanation": "readonly 代理拒绝该写入并发出警告，保留原值，因此显示 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "渲染什么？\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>\n```",
    "options": [
      "4 4",
      "1 1",
      "1 4",
      "4 1"
    ],
    "correctIndex": 2,
    "explanation": "展开复制只复制一次值 1，而 toRefs 的 ref 仍保持关联，赋值后读取为 4。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "此处 shallowReactive 跟踪哪种变更？\n\n```\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>\n```",
    "options": [
      "仅顶层属性的替换",
      "深层嵌套变更",
      "CSS class 变化",
      "完全不跟踪"
    ],
    "correctIndex": 0,
    "explanation": "shallowReactive 仅跟踪根级属性。替换 s.nested 会被跟踪，但改变 s.nested.n 不会被跟踪。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "未声明为 prop 的 class 属性在单根子组件上会发生什么？",
    "options": [
      "它会透传到子组件的根元素，并与那里的现有 class 合并",
      "除非子组件在 defineProps 中声明，否则它会被丢弃",
      "它会被渲染为组件后面的一个兄弟文本节点",
      "它会成为 Devtools 中组件名称的一部分"
    ],
    "correctIndex": 0,
    "explanation": "未声明的属性是透传属性。Vue 将它们应用到根元素上，将 class 和 style 的值与已有值合并。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "哪种模板输出会插入原始 HTML，而不是将值渲染为转义后的文本？",
    "options": [
      "{{ html }} 插值",
      "v-html 指令",
      "v-text 指令",
      ":title 属性绑定"
    ],
    "correctIndex": 1,
    "explanation": "Mustache 插值和 v-text 将值渲染为文本，因此标记会被转义。v-html 设置 innerHTML，这也是不受信任的输入使用 v-html 时存在 XSS 风险的原因。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "<p v-pre>{{ raw }}</p> 会渲染什么？",
    "options": [
      "它会在应用挂载前隐藏该段落",
      "它渲染一次表达式并将其冻结",
      "它跳过编译，并显示字面的 mustache 文本",
      "它转义文本，使其显示为 HTML 实体"
    ],
    "correctIndex": 2,
    "explanation": "v-pre 跳过对该元素及其子元素的编译。因此浏览器会将 mustache 显示为字面文本，而不是对其求值。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "哪种操作会重新运行通过 reactive() 代理读取了 state.count 的响应式副作用？",
    "options": [
      "读取同一对象的另一个属性",
      "重新赋值保存该代理的局部变量",
      "对该代理调用 JSON.stringify",
      "将 state.count 改为一个新值"
    ],
    "correctIndex": 3,
    "explanation": "在副作用内读取属性会将该属性记录为依赖。通过代理向同一属性写入新值，随后会触发该副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "当 ref() 持有对象（如 ref({ nested: { n: 1 } })）时，该对象的响应性如何？",
    "options": [
      "其对象值会被转换成响应式代理，因此 .value.nested.n 仍具响应性",
      "只有 .value 的替换本身会被追踪，其属性不会",
      "它无法通过 .value 进行修改",
      "除非再次经过 reactive() 处理，否则它会被冻结"
    ],
    "correctIndex": 0,
    "explanation": "ref() 会对对象值进行深度转换，这一点与 shallowRef 形成对比。通过 .value 进行的嵌套修改会被追踪，而 shallowRef 只会追踪 .value 的替换。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "对同一对象两次调用 reactive(obj) 会返回什么？",
    "options": [
      "每次都返回一个新的独立代理",
      "返回该目标对象缓存的同一个代理",
      "开发模式下报错",
      "该对象属性的浅拷贝"
    ],
    "correctIndex": 1,
    "explanation": "Vue 会按目标缓存代理，因此重复调用 reactive() 会返回同一个代理。两个引用因此会观察到并触发同一份响应式状态。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "要让 doubled.value = 8 这样的赋值能驱动源 ref，computed 必须以哪种形式定义？",
    "options": [
      "仅一个 getter 函数，因为 setter 会被推断",
      "一个普通 ref 配合 watchEffect",
      "包含 get 和 set 函数的对象",
      "在 getter 外包裹 readonly"
    ],
    "correctIndex": 2,
    "explanation": "computed 的函数形式是只读的。传入包含 get 和 set 的对象可使其可写，由 set 决定如何用赋值更新其来源。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "watch(source, cb, { flush: \"sync\" }) 与默认的 flush 时机有何不同？",
    "options": [
      "它只在服务器渲染期间运行回调",
      "它将所有变化批量推迟到下一个 tick",
      "它从不运行，因为 sync watcher 被禁用了",
      "它在每次变化时立即运行回调，在 DOM 更新之前"
    ],
    "correctIndex": 3,
    "explanation": "默认的 watcher flush 是 pre，在组件更新之前。flush 为 sync 时，回调会在来源变化时立即被调用，运行频率可能更高。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "onBeforeUnmount 在组件生命周期何时运行？",
    "options": [
      "就在组件实例及其 DOM 被卸载之前",
      "在组件已完全从 DOM 中移除之后",
      "仅在服务器水合期间",
      "每次兄弟组件挂载时"
    ],
    "correctIndex": 0,
    "explanation": "onBeforeUnmount 在组件仍存在时、清理之前运行。它与 onUnmounted 配对，后者在移除完成后运行。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "子组件将 maxCount 声明为 Number prop。它通常如何作为静态属性在模板中传递？",
    "options": [
      "maxcount=\"3\"，精确匹配小写的 prop 名",
      "max-count=\"3\"，对 camelCase 的 prop 使用 kebab-case",
      ":maxCount=\"prop-name\"，属性语法两者皆用",
      "maxCount:3，在属性名中使用冒号语法"
    ],
    "correctIndex": 1,
    "explanation": "HTML 属性名不区分大小写，因此 Vue 模板使用 kebab-case。编译器将 max-count 映射到 camelCase 的 maxCount prop 声明。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "在组件上，v-model:title=\"page\" 默认会编译成什么？",
    "options": [
      "一个 title 属性加一个原生 title DOM 事件监听器",
      "名为 modelValue 的 prop 加 update:modelValue 事件",
      "名为 title 的 prop 加 update:title 事件",
      "名为 title 的插槽加 submit 事件"
    ],
    "correctIndex": 2,
    "explanation": "v-model 后面的参数会重命名默认约定。v-model:title 绑定 title prop 并监听 update:title，不使用 modelValue。",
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
    "question": "父组件如何为名为 header 的插槽提供内容？",
    "options": [
      "将内容直接放在子组件标签之间，不使用任何 template 元素",
      "向子组件传递一个 header prop 字符串",
      "在标签上写 <Child header=\"...\" />",
      "在子组件标签内写 <template #header>...</template>"
    ],
    "correctIndex": 3,
    "explanation": "命名插槽通过带有 #name 简写的 template 元素填充。直接放在标签之间的内容会进入默认插槽。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "inject() 必须在组件的何处调用，注入才能可靠解析？",
    "options": [
      "在 setup() 期间同步调用，此时当前实例处于活动状态",
      "在 setup 中注册的 setTimeout 回调内",
      "在 onMounted 内、首次渲染之后",
      "在组件定义的任意事件处理器内"
    ],
    "correctIndex": 0,
    "explanation": "provide/inject 通过 setup 期间的活动实例解析。之后再调用 inject 会失去该上下文，因此必须在 setup 中同步运行。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "一个 composable 接受可由调用者传为 ref、getter 或普通值的参数。哪个辅助函数可将其规范化以便读取？",
    "options": [
      "markRaw(param)",
      "toValue(param)",
      "toRaw(param)",
      "isReactive(param)"
    ],
    "correctIndex": 1,
    "explanation": "toValue 会解包 ref、调用 getter 函数，并原样返回普通值。它让一个 composable 参数能以响应式方式接受上述任意形式。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "在 Vue 3.4 及更高版本中，哪个 <script setup> 宏可在子组件内创建双向模型绑定？",
    "options": [
      "defineProps",
      "defineEmits",
      "defineModel",
      "defineExpose"
    ],
    "correctIndex": 2,
    "explanation": "defineModel 返回一个与父组件 v-model 值同步的 ref。对它赋值会发出匹配的更新事件，无需手写 props 和 emits。",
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
    "question": "在 v-if / v-else-if / v-else 链中，第一个条件为真时会发生什么？",
    "options": [
      "每个条件为真的分支都会被渲染",
      "只有 v-else 分支会被渲染",
      "由于兄弟条件互不相关，Vue 会抛错",
      "其余分支会被跳过，即使它们的条件为真"
    ],
    "correctIndex": 3,
    "explanation": "该链按顺序求值，第一个为真的分支生效。一旦较早的分支匹配，后续分支条件就不会因渲染而被求值。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "v-for=\"n in 3\" 会遍历什么？",
    "options": [
      "数字 1、2 和 3",
      "索引 0、1 和 2",
      "三个 undefined 值",
      "字符串 \"3\" 的字符"
    ],
    "correctIndex": 0,
    "explanation": "v-for 中的数字范围从 1 开始。因此 v-for=\"n in 3\" 会依次将 n 别名为 1、2、3。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": ".self 事件修饰符（在点击处理器上）改变了什么？",
    "options": [
      "它在不阻止传播的情况下阻止默认行为",
      "它仅在事件目标就是该元素本身时运行处理器",
      "它将处理器注册到组件实例上",
      "它让处理器在捕获阶段运行"
    ],
    "correctIndex": 1,
    "explanation": "没有 .self 时，处理器也会响应从子元素冒泡的点击。有了 .self，除非 event.target 是绑定处理器的元素，否则点击会被忽略。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "当 size = 12 时，Vue 如何渲染 :style=\"{ fontSize: size + \"px\" }\"？",
    "options": [
      "它写入一个字面的 fontSize 属性，浏览器会忽略它",
      "它用 toString 转换值并丢弃 px 后缀",
      "它设置 camelCase 的 fontSize 样式属性，在 DOM 中应用为 font-size: 12px",
      "它仅适用于已写成 kebab-case 的属性"
    ],
    "correctIndex": 2,
    "explanation": "对象样式键可以使用 camelCase；Vue 会将其作为样式属性应用。fontSize 会成为 CSS 的 font-size 属性，并赋予给定值。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "使用 <select multiple v-model=\"picked\"> 时，picked 持有何种数据形式？",
    "options": [
      "包含所有被选项并以逗号连接的单个字符串",
      "将每个选项值映射为布尔值的对象",
      "最后一个被选选项的索引",
      "被选选项值的数组"
    ],
    "correctIndex": 3,
    "explanation": "多选 select 绑定的是数组。每一项都是一个被选选项的值，在存在 true-value/false-value 规则时按其处理。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Teleport 上的 defer prop 改变了什么？",
    "options": [
      "它将解析目标推迟到父组件挂载之后",
      "它隐藏被传送的内容，直到计时器触发",
      "它仅在 SSR 期间就地渲染内容",
      "它在目标处创建内容的第二个副本"
    ],
    "correctIndex": 0,
    "explanation": "没有 defer 时，Teleport 在挂载时解析其目标。有了 defer，解析会等到外围组件挂载之后，这在目标由该组件渲染时很有帮助。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "外层 Suspense 默认插槽内，嵌套的 Suspense 如何表现？",
    "options": [
      "在外层边界解析之前它会被忽略",
      "它形成自己的边界，在外层内容已可见时显示自己的 fallback",
      "它会替换页面上所有的外层 fallback",
      "它只能在服务器上使用"
    ],
    "correctIndex": 1,
    "explanation": "每个 Suspense 都是独立的异步边界。嵌套的 Suspense 可以在已显示的外层内容内显示其 fallback，而不会再次阻塞外层边界。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "当缓存超出上限时，KeepAlive 的 max prop 有何作用？",
    "options": [
      "它抛错并禁用缓存",
      "它停止渲染新激活的组件",
      "它淘汰最近最少使用的缓存组件",
      "它在缓存中复制最新的组件"
    ],
    "correctIndex": 2,
    "explanation": "max 限制 KeepAlive 保留的组件实例数量。超过上限时，最近最少使用的条目会被淘汰，下次会重新挂载。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "使用 <Transition mode=\"in-out\"> 时，替换过程中新旧元素如何动画？",
    "options": [
      "两者同时进入和离开，如同默认模式",
      "旧元素离开，然后延迟，新元素再进入",
      "两个元素都不动画；mode 只影响 CSS 类名",
      "新元素先进入，之后旧元素才离开"
    ],
    "correctIndex": 3,
    "explanation": "in-out 与默认顺序相反。进入的元素先运行进入过渡，离开的元素仅在其完成后才离开。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "在用作 v-drag.right=\"data\" 的自定义指令中，right 修饰符可以在哪里读取？",
    "options": [
      "指令钩子内的 binding.modifiers.right",
      "DOM 元素上的 el.modifiers.right",
      "binding.arg，值为字符串 \"right\"",
      "指令名被重写为 v-drag-right"
    ],
    "correctIndex": 0,
    "explanation": "点号后面的修饰符会被收集到 binding.modifiers 中，成为名称到布尔值的映射。冒号后面的参数则会出现在 binding.arg 中。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "app.mixin(mixinObject) 会向 Vue 应用添加什么？",
    "options": [
      "一个仅应用于根组件实例的 mixin",
      "按相同的合并规则合并到每个组件的全局 mixin 选项",
      "注入到每个单文件组件的 CSS reset",
      "全局组件注册表的替代品"
    ],
    "correctIndex": 1,
    "explanation": "全局 mixin 会合并到该应用创建的每个组件中。它的钩子和选项遵循正常的 mixin 合并策略，全局钩子先于局部钩子运行。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "从 Vue 2 迁移到 Vue 3 Options API 时，filters 选项发生了什么变化？",
    "options": [
      "它保留了下来，但被移入 data 选项",
      "它成为格式化模板值的默认方式",
      "它被移除了，因此格式化应使用 methods 或 computed 属性",
      "它现在仅适用于 mustache 表达式内的管道"
    ],
    "correctIndex": 2,
    "explanation": "Vue 3 完全移除了 filters。推荐的替代方案是在模板表达式中调用普通 methods 或 computed 属性。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "setup() 函数使用顶层 await 获取数据。其使用处必须提供什么？",
    "options": [
      "绑定结果的 v-model 父组件",
      "缓存 promise 的 KeepAlive 包装层",
      "自动解析 promise 的全局 mixin",
      "处理待处理异步 setup 的祖先 Suspense 边界"
    ],
    "correctIndex": 3,
    "explanation": "异步 setup 使该组件成为异步依赖。它必须位于 Suspense 之内，Suspense 会在 setup promise 解析之前渲染 fallback。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "在带有 <style module> 的 SFC 中，模板如何引用名为 title 的类？",
    "options": [
      "通过 CSS module 类名映射提供的 $style.title",
      "手动写出生成的哈希类名",
      "通过父组件传递的名为 titleStyle 的 prop",
      "只能重复普通类名，因为 module 会被忽略"
    ],
    "correctIndex": 0,
    "explanation": "带有 module 属性的 style 块会被作为 CSS module 处理。Vue 将生成的类名映射以 $style 的形式暴露给模板。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "toRefs(reactiveObject) 返回的每个属性会变成什么？",
    "options": [
      "调用时复制的普通快照值",
      "与源响应式属性保持关联的 ref",
      "整个对象的 readonly 代理",
      "没有 setter 的 computed 属性"
    ],
    "correctIndex": 1,
    "explanation": "toRefs 会将每个可枚举属性转换成绑定到源的 ref。读取或写入该 ref，就是读取或写入响应式对象的属性。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "如果 const ro = readonly({ nested: { n: 1 } })，对 ro.nested.n = 2 会发生什么？",
    "options": [
      "仅根对象受保护，因此嵌套写入会静默成功",
      "会创建 nested 的全新可写副本",
      "嵌套对象也是 readonly，因此写入会被警告并忽略",
      "该赋值会将 nested 解包为普通响应式对象"
    ],
    "correctIndex": 2,
    "explanation": "readonly() 默认是深度的：通过代理读取的嵌套对象也是 readonly。shallowReadonly 是仅保护根层级的变体。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "watchEffect(fn, { flush: \"post\" }) 如何改变副作用的运行时间？",
    "options": [
      "仅在服务器上、SSR 预取数据期间",
      "在组件渲染之前，如同 flush \"pre\"",
      "在应用启动时运行一次，之后不再运行",
      "在其追踪的变化引起的组件 DOM 更新之后"
    ],
    "correctIndex": 3,
    "explanation": "post flush 会在 DOM 更新之后运行副作用，适合必须读取已更新 DOM 的副作用。默认的 pre flush 在组件重新渲染之前运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "不带回调调用 nextTick() 会返回什么？",
    "options": [
      "在当前响应式更新刷新完成后解析的 promise",
      "根组件的当前 DOM 节点",
      "包含下一个待处理值的 ref",
      "在所有 Vue 构建中立即为 undefined"
    ],
    "correctIndex": 0,
    "explanation": "没有回调时，nextTick 返回 promise。await 它会在当前 tick 的排队任务和 DOM 更新完成后继续。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "为什么在 Vue Router 中将路由组件写为 () => import(\"./Settings.vue\")？",
    "options": [
      "它在 router 上全局注册该组件",
      "它仅在访问该路由时懒加载该路由代码块",
      "它使该组件在没有 bundle 的情况下也能在 SSR 中使用",
      "它将该组件转换成 Pinia store"
    ],
    "correctIndex": 1,
    "explanation": "路由记录中的动态 import 会推迟组件代码的加载。浏览器在首次导航时获取该代码块，而不是在初始 bundle 中加载。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "在 setup 中对 Pinia store 解构之后，哪种调用能保持组件中的 state 和 getters 的响应性？",
    "options": [
      "const { count } = store，因为解构会被自动追踪",
      "用 toRefs(store) 传递 store 并忽略 Pinia 辅助函数",
      "const { count, double } = storeToRefs(store)",
      "直接在模板中读取 store.$state"
    ],
    "correctIndex": 2,
    "explanation": "普通解构会丢失 store 的响应性。storeToRefs 返回与 state 和 getters 关联的 ref，在解构后保持更新。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "哪项 Vue Devtools 能力是开发构建特有的？",
    "options": [
      "分析生产 bundle 以移除未用代码",
      "将检查的应用部署到 GitHub Pages",
      "在浏览器中将 SFC 编译为渲染函数",
      "检查实时组件树并在面板中编辑组件状态"
    ],
    "correctIndex": 3,
    "explanation": "Devtools 连接到开发运行时钩子。它可以显示组件树及其 props、data 和 computed 值，并让开发者在调试时调整状态。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "在 Vue Test Utils 中，wrapper.find(\"input\").setValue(\"hi\") 对文本输入框做了什么？",
    "options": [
      "设置输入值并派发 input 事件，使 v-model 更新",
      "提交外层表单并触发导航",
      "直接赋值给名为 hi 的组件 data 属性",
      "仅改变 DOM 节点，不触发任何事件"
    ],
    "correctIndex": 0,
    "explanation": "setValue 会写入元素值，并对文本输入框触发 input 事件。因此绑定的 v-model 值会像真实输入一样更新。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "对于在服务器上获取的 SSR 数据，页面还必须向客户端传输什么？",
    "options": [
      "服务器源文件，使客户端编译相同组件",
      "将获取的状态序列化进 HTML，使水合复用它而非重新获取",
      "仅路由查询字符串，因为状态会从 URL 重建",
      "无需传输，因为水合时会自动重放每次获取"
    ],
    "correctIndex": 1,
    "explanation": "SSR 应用将服务器获取的状态嵌入文档。客户端利用该状态进行水合，而不是再次获取相同数据，从而避免闪烁或不匹配。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "reactivity"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "在 Nuxt 3 中，哪个文件创建路由 /users/42？",
    "options": [
      "pages/users/42.vue，作为字面数字页面",
      "pages/users-id.vue，用连字符表示参数",
      "pages/users/[id].vue，使用方括号动态段",
      "server/routes/users.vue，作为 API 端点处理"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt 使用方括号语法表示动态路由段。pages/users/[id].vue 匹配 /users/42，其中 id 作为路由参数可用。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Vite 通过 import.meta.env 向客户端代码暴露哪些环境变量？",
    "options": [
      "shell 环境中的每个变量",
      "任意 .env 文件中存储的变量，不论名称",
      "仅 router 配置引用的变量",
      "仅名称以 VITE_ 开头的变量"
    ],
    "correctIndex": 3,
    "explanation": "Vite 有意仅向客户端代码暴露带前缀的变量。VITE_ 等前缀可将服务器密钥排除在浏览器 bundle 之外。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "v-memo=\"[expr]\" 对模板中的子树有什么作用？",
    "options": [
      "当列出的依赖项未变化时，跳过更新该子树",
      "在浏览器缓存中记忆整个组件",
      "在访问间将 DOM 节点存入 localStorage",
      "将子树转换成仅服务器端的片段"
    ],
    "correctIndex": 0,
    "explanation": "v-memo 会短路其子树的重新渲染。当依赖数组未变化时，Vue 会复用该块先前的 vnode 树。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "一个组件注册为 UserCard。在 SFC 模板中哪种标签可以解析它？",
    "options": [
      "仅 <UserCard>，因为 kebab-case 从不解析",
      "<user-card>，通过 kebab-case 到 PascalCase 的解析，如同 <UserCard>",
      "仅 <usercard>，即小写后的注册名",
      "两者都不行；注册名不能在模板中使用"
    ],
    "correctIndex": 1,
    "explanation": "Vue 能在 PascalCase 和 kebab-case 形式之间解析组件名。注册 UserCard 后，模板中 <UserCard> 和 <user-card> 都可用。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "shallowRef 持有一个被就地修改的对象。哪个辅助函数能强制依赖的副作用重新运行？",
    "options": [
      "仅 nextTick()，不做任何状态变化",
      "toRaw(state.value)",
      "triggerRef(state)",
      "markRaw(state.value)"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef 不追踪嵌套修改。triggerRef 会手动通知依赖该 ref 的副作用，这在就地修改后很有用。",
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
    "question": "prop 验证函数对传入的值返回 false。开发构建中会发生什么？",
    "options": [
      "该值会被拒绝，prop 变为 undefined",
      "该组件无法挂载，应用停止",
      "Vue 会静默将该值转换成声明的类型",
      "Vue 记录警告，但该值仍会传给子组件"
    ],
    "correctIndex": 3,
    "explanation": "验证器是开发时检查。返回 false 会警告开发者，但 Vue 不会强制转换或阻止该值。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "devtools"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "父组件在插槽内容外围写 <template v-slot:item=\"slotProps\"> 时会收到什么？",
    "options": [
      "子组件传给该作用域插槽的 props 对象",
      "子组件实例本身",
      "包含 fallback 插槽标记的字符串",
      "插槽将渲染到的 DOM 元素"
    ],
    "correctIndex": 0,
    "explanation": "作用域插槽是子组件提供的插槽 props 的函数。v-slot:item 命名了父组件内容可以解构使用的参数。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "watch(() => state.user.name, cb) 追踪哪些变化会触发 cb？",
    "options": [
      "state 中的任意变化，因为 state 是响应式的",
      "getter 读取的属性的变化，这里是 state.user 和 state.user.name",
      "仅 state 对象的整体替换",
      "不会有变化，因为 getter 不是合法的 watch 来源"
    ],
    "correctIndex": 1,
    "explanation": "getter 来源会追踪其求值期间读取的内容。替换 user 或改变其 name 会重新运行 getter，并可能触发回调。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "onServerPrefetch 在 SSR 应用中的组件上何时运行？",
    "options": [
      "在浏览器中，就在报告水合不匹配之前",
      "在客户端应用挂载之后，为其缓存预热",
      "在服务器上，使异步工作能在发送 HTML 前完成",
      "仅在 KeepAlive 缓存被逐出时"
    ],
    "correctIndex": 2,
    "explanation": "onServerPrefetch 让组件在 SSR 期间执行异步数据获取。渲染会等这些 promise，从而让组件包含已等待的数据。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "对 reactive 状态中持有的 ref 数组的哪种操作会触发对其 v-for 的重新渲染？",
    "options": [
      "修改该数组一个脱离的普通副本",
      "用 appendChild 直接排序 DOM 节点",
      "在控制台读取数组长度",
      "对响应式数组调用 list.push(newItem)"
    ],
    "correctIndex": 3,
    "explanation": "数组变更方法会被响应式代理拦截。因此 push 会通知读取该数组的副作用，如 v-for 渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": ".trim 修饰符对带 v-model 的文本输入框有什么作用？",
    "options": [
      "在输入时去掉绑定值周围的空白",
      "去掉值内所有空白，包括单词间的空格",
      "去掉 Devtools 中的组件名",
      "验证该值没有前导数字"
    ],
    "correctIndex": 0,
    "explanation": ".trim 修饰符在同步输入时去掉前导和尾随空白。单词间的内部空格会被保留。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "一个复选框有 v-model=\"agree\" true-value=\"yes\" false-value=\"no\"。选中时，agree 持有何值？",
    "options": [
      "布尔值 true",
      "字符串 \"yes\"",
      "复选框 name 属性的值",
      "包含 \"yes\" 的数组"
    ],
    "correctIndex": 1,
    "explanation": "true-value 和 false-value 会替换默认的布尔值。勾选会赋 \"yes\"，取消勾选赋 \"no\"。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "父组件渲染 <Child id=\"card\" title=\"Hello\" />，Child 仅声明 title prop，其根模板为 <p>Hi</p>。子组件产生什么 DOM？",
    "options": [
      "<p id=\"card\" title=\"Hello\">Hi</p>",
      "<p title=\"Hello\">Hi</p>",
      "<p id=\"card\">Hi</p>",
      "<div id=\"card\"><p>Hi</p></div>"
    ],
    "correctIndex": 2,
    "explanation": "title 会作为已声明的 prop 被消费，不会渲染为属性。未声明的 id 透传到单个根元素。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "这段段落显示什么文本？\n\n```\n<script setup>\nconst html = \"<b>Bold</b>\"\n</script>\n<template><p v-text=\"html\">fallback</p></template>\n```",
    "options": [
      "Bold，用粗体标记渲染",
      "仅 fallback 文本",
      "什么都没有，因为 v-text 清空了元素",
      "字面文本 <b>Bold</b>"
    ],
    "correctIndex": 3,
    "explanation": "v-text 会赋值 textContent，因此标记字符会字面显示。原来的 fallback 内容会被该值以文本形式替换。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nconst n = 7\n</script>\n<template><p v-pre>{{ n }}</p></template>\n```",
    "options": [
      "{{ n }}",
      "7",
      "undefined",
      "一个空段落"
    ],
    "correctIndex": 0,
    "explanation": "v-pre 阻止编译该元素子树。mustache 被视为纯文本，因此会显示字面文本 {{ n }}。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "赋值后渲染什么？\n\n```\n<script setup>\nimport { reactive, computed } from \"vue\"\nconst state = reactive({ count: 2 })\nconst doubled = computed(() => state.count * 2)\nstate.count = 4\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "8",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "该 computed 读取了 state.count，因此依赖该属性。将 count 设为 4 会使其失效，下一次读取计算出 8。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "替换后渲染什么？\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value = { n: 9 }\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "9",
      "控制台中的错误"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef 追踪 .value 本身的替换。赋一个新对象会触发依赖者，模板解包该 ref 并读取出 9。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "记录了什么？\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst target = { n: 1 }\nconst a = reactive(target)\nconst b = reactive(target)\nconsole.log(a === b)\n</script>\n```",
    "options": [
      "false，因为每次调用都会单独包装",
      "undefined，因为代理无法比较",
      "仅在开发构建中为 true",
      "true，因为 Vue 会为每个目标缓存一个代理"
    ],
    "correctIndex": 3,
    "explanation": "Vue 会缓存为目标对象创建的代理。对同一目标再次调用 reactive() 会返回完全相同的缓存代理。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "赋值后渲染什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst d = computed({ get: () => n.value * 10, set: (v) => { n.value = v - 1 } })\nd.value = 10\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "9",
      "10",
      "100",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "对可写 computed 赋值会以 10 调用其 setter。该 setter 存入 v - 1，因此 n 变为 9。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "记录了什么？\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ count: 2 })\nwatch(() => s.count, (now, before) => console.log(now, before))\ns.count = 5\n</script>\n```",
    "options": [
      "2 5",
      "5 2",
      "5 5",
      "什么都没记录"
    ],
    "correctIndex": 1,
    "explanation": "count 变化后会重新求值 getter 来源。回调会收到新值 5 和先前的值 2。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "当 show 设为 false 时，按顺序记录什么？\n\n```\n<script setup>\nimport { ref, onBeforeUnmount, onUnmounted } from \"vue\"\nconst show = ref(true)\nonBeforeUnmount(() => console.log(\"before\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><Child v-if=\"show\" /></template>\n```",
    "options": [
      "unmounted, before",
      "仅 before",
      "before, unmounted",
      "仅 unmounted"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount 在实例仍存在时、清理之前运行。onUnmounted 随后在组件被移除之后运行。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "v-if"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "子组件收到 max-count=\"4\"，并将 maxCount 声明为 Number。{{ maxCount }} 渲染什么？",
    "options": [
      "\"4\"，空渲染",
      "undefined，因为名称不匹配",
      "prop 验证错误停止渲染",
      "\"4\""
    ],
    "correctIndex": 3,
    "explanation": "静态属性以字符串形式到达，kebab-case 的 max-count 映射到 camelCase 的 maxCount prop。因此模板渲染 4。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "子组件发出后，父组件绑定的 title 持有何值？\n\n```\n<script setup>\nconst title = defineModel(\"title\")\ntitle.value = \"New\"\n</script>\n<template><p>child</p></template>\n```",
    "options": [
      "\"New\"，通过 update:title 事件",
      "\"Old\"，因为模型是只读的",
      "undefined，因为命名模型使用插槽",
      "true，默认复选框值"
    ],
    "correctIndex": 0,
    "explanation": "defineModel(\"title\") 会为 title prop 创建一个可写 ref。对它赋值会发出 update:title，因此父组件的 v-model:title 绑定收到 \"New\"。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "父组件写 <Card><template #header><h2>Top</h2></template><p>Body</p></Card>。Card 配合 <slot name=\"header\">H</slot><slot>B</slot> 渲染什么？",
    "options": [
      "HBody，因为命名模板被忽略",
      "TopBody，header 模板进入命名插槽",
      "BodyTop，因为默认内容先渲染",
      "仅 Top，因为命名插槽替换了默认插槽"
    ],
    "correctIndex": 1,
    "explanation": "#header 模板填充名为 header 的插槽，替换其 fallback H。直接写出的 Body 内容填充其后的默认插槽。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "父组件提供一个 count ref，后代注入它并运行 count.value++。父组件最初渲染 0。现在父组件渲染什么？",
    "options": [
      "0，因为注入的 ref 是副本",
      "undefined，因为 provide 不能保存 ref",
      "1，因为提供的是同一个 ref 对象",
      "2，因为 provide 与递增叠加了"
    ],
    "correctIndex": 2,
    "explanation": "provide 存入传入的确切 ref 对象。后代修改其 .value 会更新该 ref 的每个使用者，包括父组件。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "n.value 设为 4 后渲染什么？\n\n```\n<script setup>\nimport { ref, computed, toValue } from \"vue\"\nfunction useDouble(source) { return computed(() => toValue(source) * 2) }\nconst n = ref(3)\nconst d = useDouble(n)\nn.value = 4\n</script>\n<template><p>{{ d }}</p></template>\n```",
    "options": [
      "3",
      "6",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "toValue 在 computed getter 内解包传入的 ref。因此该 computed 依赖 n，赋值后重新计算为 8。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "父组件渲染 <Counter v-model=\"total\" />，total 起初为 1，子组件点击时将 defineModel 值递增一次。点击后父组件渲染什么？",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "defineModel 的 ref 会与父组件绑定同步。递增子模型会发出 update:modelValue，因此父组件中的 total 变为 2。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(85)\n</script>\n<template><p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>Bronze</p></template>\n```",
    "options": [
      "Gold",
      "Silver",
      "Bronze",
      "Gold 和 Silver"
    ],
    "correctIndex": 1,
    "explanation": "第一个条件为假，v-else-if 条件为真。仅 Silver 分支会被渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "渲染了什么文本？\n\n```\n<script setup>\n</script>\n<template><span v-for=\"n in 3\" :key=\"n\">{{ n }}</span></template>\n```",
    "options": [
      "012",
      "333",
      "123",
      "错误，范围需要数组"
    ],
    "correctIndex": 2,
    "explanation": "v-for 中的数字范围从 1 开始。遍历 3 会得到别名 1、2、3，按顺序渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "点击内层 span 后，渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div @click.self=\"n++\"><span>inner</span></div><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": ".self 修饰符会忽略目标为后代的事件。点击 span 会冒泡穿过 div，但不会运行其处理器。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "渲染了什么内联样式？\n\n```\n<script setup>\nconst size = \"14px\"\n</script>\n<template><div :style=\"{ fontSize: size }\">x</div></template>\n```",
    "options": [
      "font-size: 14px",
      "作为属性的 fontSize: 14px",
      "font-size: size",
      "无样式，字符串是无效值"
    ],
    "correctIndex": 0,
    "explanation": "camelCase 样式键会被作为 CSS 属性应用。因此 fontSize 会渲染为带 14px 值的 font-size 内联样式。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "用户交互前 picked 持有何值？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([\"b\"])\n</script>\n<template><select multiple v-model=\"picked\"><option value=\"a\">A</option><option value=\"b\">B</option></select></template>\n```",
    "options": [
      "\"b\"，单个字符串",
      "[\"b\"]，已选值的数组",
      "2，选项的索引",
      "true，默认复选框值"
    ],
    "correctIndex": 1,
    "explanation": "多选 select 始终绑定已选选项值的数组。初始数组 [\"b\"] 会选中值为 b 的选项。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "两个 Teleport 都以 body 为目标，一个包含 First，另一个包含 Second，按该模板顺序。它们在 body 末尾按何顺序出现？",
    "options": [
      "Second，然后 First",
      "与各自的逻辑父级交错",
      "First，然后 Second",
      "仅保留第二个 teleport"
    ],
    "correctIndex": 2,
    "explanation": "被传送的节点会按 Teleport 组件渲染的顺序追加到目标。因此向同一目标的多个 teleport 保持模板顺序。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "外层内容已解析，但嵌套内层 Suspense 的异步子组件仍在等待。显示什么？",
    "options": [
      "外层 fallback 替换整个页面",
      "外层内容加上子组件位置上的内层 Suspense fallback",
      "空白页，直到内层子组件解析",
      "未带数据的内层子组件被渲染"
    ],
    "correctIndex": 1,
    "explanation": "嵌套边界独立于外层边界。外层内容保持可见，内层 fallback 占据待处理子组件的位置。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "使用 <KeepAlive :max=\"1\"> 时，TabA 将本地计数器递增到 5，用户切到 TabB 再切回 TabA。TabA 显示的计数器是多少？",
    "options": [
      "0，因为缓存 TabB 在 max=1 下逐出了 TabA",
      "5，因为 KeepAlive 永久缓存",
      "NaN，因为本地状态全局丢失",
      "undefined，因为 TabA 已注销"
    ],
    "correctIndex": 0,
    "explanation": "max=1 仅保留最近的缓存组件。缓存 TabB 会逐出 TabA，因此返回 TabA 时会挂载一个计数器为初始值的新实例。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "使用 <Transition mode=\"in-out\"> 通过 v-if 交换元素时，哪个过渡先运行？",
    "options": [
      "旧元素离开，然后新元素进入",
      "两个过渡都被跳过",
      "旧元素在离开前再次进入",
      "新元素进入，然后旧元素离开"
    ],
    "correctIndex": 3,
    "explanation": "in-out 会把离开推迟到进入完成之后。因此进入的元素先动画，离开的元素才开始离开。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-if"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "挂载时记录什么？\n\n```\n<script setup>\nconst vMark = { mounted: (el, binding) => console.log(String(binding.modifiers.right)) }\n</script>\n<template><p v-mark.right>x</p></template>\n```",
    "options": [
      "\"right\"",
      "undefined",
      "true",
      "\"x\""
    ],
    "correctIndex": 2,
    "explanation": "修饰符会被收集为 binding.modifiers 上的布尔标志。.right 修饰符存在，因此 modifiers.right 为 true。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "当两个 mixin 都定义 data x 时渲染什么？\n\n```\n<script>\nconst a = { data: () => ({ x: 10 }) }\nconst b = { data: () => ({ x: 20 }) }\nexport default { mixins: [a, b], template: \"{{ x }}\" }\n</script>\n```",
    "options": [
      "10",
      "undefined",
      "30",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "mixin 的 data 选项会按顺序合并，后面的 mixin 对同一键覆盖前面的。因此第二个 mixin 提供 x 为 20。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "挂载后渲染什么？\n\n```\n<script>\nexport default {\n  data() { return { n: 0 } },\n  methods: { add() { this.n++ } },\n  mounted() { const add = this.add; add() }\n}\n</script>\n<template>{{ n }}</template>\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "关于 this 为 undefined 的错误"
    ],
    "correctIndex": 0,
    "explanation": "Options API 的 methods 会绑定到组件实例。将方法分离到变量后 this 仍能正常工作，因此 add() 将 n 递增到 1。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "异步 setup 等待期间显示什么？\n\n```\n<script setup>\nconst user = await fetch(\"/api/user\").then((r) => r.json())\n</script>\n<template><p>{{ user.name }}</p></template>\n```",
    "options": [
      "部分 JSON 中的用户名",
      "祖先边界定义的 Suspense fallback",
      "空段落",
      "fetch 调用本身被渲染为文本"
    ],
    "correctIndex": 1,
    "explanation": "顶层 await 使 setup 成为异步的，因此该组件是 Suspense 依赖。祖先会显示其 fallback，直到 setup promise 解析。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "SFC 有 <style module>.title { color: red; }</style>，模板使用 :class=\"$style.title\"。元素得到什么类？",
    "options": [
      "始终是字面类 \"title\"",
      "恰好是类 \"module-title\"",
      "从 title 映射生成的限定作用域类名",
      "没有类，因为 module 仅在普通 script 中可用"
    ],
    "correctIndex": 2,
    "explanation": "CSS modules 会对类名进行哈希处理以避免冲突。$style.title 会查找到 module 中定义的 title 类的生成名称。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value = 6\n</script>\n<template><p>{{ state.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "ref 对象字符串",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "toRefs 返回的 ref 会回写到响应式源。因此将 n.value 设为 6 会将 state.n 设为 6。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "尝试嵌套写入后渲染什么？\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst ro = readonly({ nested: { n: 1 } })\nro.nested.n = 2\n</script>\n<template><p>{{ ro.nested.n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "深度 readonly 代理同时保护嵌套对象和根对象。嵌套写入在开发中会被警告并忽略，留下 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "n 变为 1 且 DOM 刷新后，post-flush 副作用记录什么？\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nconst el = ref(null)\nwatchEffect(() => { if (el.value) console.log(el.value.textContent) }, { flush: \"post\" })\nn.value = 1\n</script>\n<template><p ref=\"el\">{{ n }}</p></template>\n```",
    "options": [
      "仅 0，因为 post 副作用跳过第一次更新",
      "1，更新后从 DOM 读取",
      "什么都没有，因为 el 是模板 ref",
      "undefined，因为 watchEffect 无法访问 DOM"
    ],
    "correctIndex": 1,
    "explanation": "post-flush 副作用在组件 DOM 更新之后运行。此时段落的 textContent 已反映新值 1。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "按顺序记录什么？\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(\"a\")\nnextTick(() => console.log(\"b\"))\nconsole.log(\"c\")\n</script>\n```",
    "options": [
      "a, b, c",
      "b, a, c",
      "a, c, b",
      "c, b, a"
    ],
    "correctIndex": 2,
    "explanation": "两次同步日志先按语句顺序运行。nextTick 回调被排到当前刷新之后，因此 b 最后记录。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "当前路由为 /posts/9/comments 时，渲染什么？\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
    "options": [
      "\"posts\"",
      "\"comments\"",
      "undefined",
      "\"9\""
    ],
    "correctIndex": 3,
    "explanation": "路由记录 /posts/:id/comments 将中间段捕获为 id 参数。因此读取 route.params.id 会渲染 9。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "templates"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "递增后 store.count 渲染什么？\n\n```\n<script setup>\nimport { storeToRefs } from \"pinia\"\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nconst { count } = storeToRefs(store)\ncount.value++\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "起始计数加一",
      "起始计数不变",
      "undefined，因为 ref 不能写入 store",
      "NaN，因为 count 是 getter"
    ],
    "correctIndex": 0,
    "explanation": "storeToRefs 的 ref 会与 store state 保持关联。递增 count.value 会递增 store 的 count，因此模板读到新值。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "ref"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "开发期间在 Vue Devtools 中，开发者在状态面板将组件 ref 从 2 编辑为 7。应用渲染什么？",
    "options": [
      "仍为 2，因为 Devtools 编辑仅是视觉上的",
      "7，因为实时响应式值被改变了",
      "什么都没有，因为编辑会卸载组件",
      "错误，因为状态只能由代码改变"
    ],
    "correctIndex": 1,
    "explanation": "Devtools 在开发中会回写到实时响应式状态。依赖该 ref 的组件会以编辑后的值重新渲染。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "挂载后 wrapper.findAll(\"li\").length 返回什么？\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<ul><li>a</li><li>b</li><li>c</li></ul>\" })\n</script>\n```",
    "options": [
      "1",
      "undefined",
      "3",
      "长度为 0 的 DOMNodeList"
    ],
    "correctIndex": 2,
    "explanation": "findAll 会为每个匹配元素返回一个 wrapper 数组。模板包含三个 li 元素，因此其长度为 3。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "html 持有何字符串？\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"server\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
    "options": [
      "\"<p></p>\"",
      "已编译渲染函数源码",
      "客户端 bundle URL",
      "\"<p>server</p>\""
    ],
    "correctIndex": 3,
    "explanation": "renderToString 会在服务器上将 SSR 应用渲染为 HTML 字符串。因此 data 值 server 会出现在段落标记内。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "这个 Nuxt 页面处理哪个 URL？\n<!-- pages/users/[id].vue -->\n\n```\n<template><p>User</p></template>\n```",
    "options": [
      "/users/7，其中 7 是 id 参数",
      "字面上的 /users/[id]",
      "/7/users，反向路径",
      "无 URL，方括号文件是 API 路由"
    ],
    "correctIndex": 0,
    "explanation": "pages 目录中的方括号段会成为动态参数。pages/users/[id].vue 匹配 /users/7，id 设为 7。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": ".env 文件包含 VITE_TITLE=Shop 时，开发中记录什么？\n\n```\n<script>\nconsole.log(import.meta.env.VITE_TITLE)\n</script>\n```",
    "options": [
      "undefined，因为 env 文件仅用于构建",
      "\"Shop\"",
      "\"VITE_TITLE\"",
      "所有环境变量的对象"
    ],
    "correctIndex": 1,
    "explanation": "Vite 会加载以 VITE_ 为前缀的变量的 .env 值。因此 import.meta.env.VITE_TITLE 在开发和构建中都持有字符串 Shop。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": ".value 替换后渲染什么？\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst list = shallowRef([{ id: 1 }, { id: 2 }])\nlist.value = [{ id: 9 }]\n</script>\n<template><p>{{ list[0].id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "整体替换数组正是 shallowRef 追踪的。新第一项的 id 为 9，因此模板渲染 9。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "挂载后记录什么？\n\n```\n<script setup>\nimport { ref, onMounted } from \"vue\"\nconst child = ref(null)\nonMounted(() => console.log(child.value.n))\n</script>\n<template><Child ref=\"child\" /></template>\n```",
    "options": [
      "始终是 Vue 警告和 undefined",
      "\"Child\"",
      "子模板 HTML",
      "5，Child 通过 defineExpose 暴露的值"
    ],
    "correctIndex": 3,
    "explanation": "模板 ref 在挂载后将子实例代理交给父组件。defineExpose 暴露的值（如 n = 5）可通过它读取。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "嵌套修改后渲染什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst s = ref({ n: 1 })\nconst doubled = computed(() => s.value.n * 2)\ns.value.n = 2\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "2",
      "undefined",
      "错误，ref 不能持有对象"
    ],
    "correctIndex": 0,
    "explanation": "ref() 会对对象值进行深度转换，因此 s.value.n 具响应性。该 computed 依赖它，嵌套写入后重新计算为 4。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "computed"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "push 后渲染什么长度？\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst list = reactive([])\nlist.push(\"a\")\nlist.push(\"b\", \"c\")\n</script>\n<template><p>{{ list.length }}</p></template>\n```",
    "options": [
      "1",
      "3",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "push 是响应式代理上被拦截的数组变更方法。第一次 push 添加 a，第二次添加 b 和 c，长度为 3。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(2)\nconst doubled = computed(() => base.value * 2)\nconst tripled = computed(() => doubled.value * 3)\n</script>\n<template><p>{{ tripled }}</p></template>\n```",
    "options": [
      "2",
      "4",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "computed 属性可以依赖其他 computed 属性。doubled 为 4，因此 tripled 计算为 4 * 3 = 12。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "变为 9 之后记录了什么？\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nconst stop = watch(n, (v) => console.log(v))\nstop()\nn.value = 9\n</script>\n```",
    "options": [
      "9",
      "0 然后 9",
      "调用两次 stop 的错误",
      "什么都没有，因为 watcher 已被停止"
    ],
    "correctIndex": 3,
    "explanation": "watch 返回一个可拆除副作用的 stop 句柄。之后改变 n 不再调用回调，因此什么都不记录。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "父组件不带 count 渲染 <Child />，Child 将 count 声明为带默认值 5。渲染什么？\n\n```\n<script setup>\nconst { count } = defineProps({ count: { type: Number, default: 5 } })\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "5",
      "undefined",
      "0",
      "字符串 \"default\""
    ],
    "correctIndex": 0,
    "explanation": "父组件省略该 prop 时，Vue 会应用声明的默认值。因此 count 渲染为 5。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "点击后父监听器收到何 payload？\n\n```\n<script setup>\nconst emit = defineEmits([\"select\"])\n</script>\n<template><button @click=\"emit('select', { id: 3 })\">Pick</button></template>\n```",
    "options": [
      "数字 3 本身",
      "对象 { id: 3 }",
      "点击的 MouseEvent",
      "undefined，对象无法发出"
    ],
    "correctIndex": 1,
    "explanation": "自定义事件会携带 emit 调用传入的任意 payload。此处监听器将对象 { id: 3 } 作为第一个参数收到。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nconst u = { name: \"Ada\" }\n</script>\n<template><List v-slot=\"p\">{{ p.user.name }}</List></template>\n```",
    "options": [
      "\"user\"",
      "undefined，插槽 props 需要 defineProps",
      "\"Ada\"，从作用域插槽 props 对象读取",
      "整个 List 组件标记"
    ],
    "correctIndex": 2,
    "explanation": "List 将其 user 对象传给作用域插槽。父内容将其作为 p 收到，并渲染 p.user.name，即 Ada。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "用户在输入中在 hi 前后都输入空格。text 持有何值？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.trim=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "\" hi \"",
      "\"hi \"",
      "\" hi\"",
      "\"hi\""
    ],
    "correctIndex": 3,
    "explanation": ".trim 修饰符在输入值同步到模型时去掉周围空白。因此在 hi 周围输入空格后只存入 hi。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "在 defineAsyncComponent({ loader, loadingComponent, delay }) 中，delay 选项控制什么？",
    "options": [
      "在显示 loading 组件前等多久，默认为 200ms",
      "组件在导航后保持挂载多久",
      "之后 loader 会无限重试的超时时间",
      "异步组件中 props 更新应用的防抖"
    ],
    "correctIndex": 0,
    "explanation": "delay 设置挂载等待多久才显示 loadingComponent。默认值为 200ms，因此快速加载很少会闪现占位符。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "suspense"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "哪种模板会从变量动态绑定 href 属性名？",
    "options": [
      "<a v-bind:hrefName=\"url\">link</a>",
      "<a v-bind:[attr]=\"url\">link</a>",
      "<a v-bind:{attr}=\"url\">link</a>",
      "<a href:[attr]=\"url\">link</a>"
    ],
    "correctIndex": 1,
    "explanation": "参数周围的方括号使其成为动态的。v-bind:[attr] 会对 attr 求值，以决定哪个属性名接收 url。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "与 [v-cloak] { display: none } 这样的 CSS 一起使用时，v-cloak 的用途是什么？",
    "options": [
      "在水合完成前加密 mustache 表达式",
      "渲染一次元素并跳过未来更新",
      "在 Vue 应用挂载并移除该属性前隐藏该元素",
      "使该元素仅在服务器渲染期间可用"
    ],
    "correctIndex": 2,
    "explanation": "应用挂载前，原始 mustache 可能在屏幕上闪现。v-cloak 让 CSS 能隐藏子树，Vue 会在应用接管时移除该属性。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "effectScope.stop() 对在 scope.run() 内创建的副作用有什么作用？",
    "options": [
      "暂停它们到下一个 tick，然后自动恢复",
      "将它们转换成普通函数",
      "将它们当前的值冻结为 data 属性",
      "停止所有这些副作用及其子作用域之后再次运行"
    ],
    "correctIndex": 3,
    "explanation": "effect scope 将响应式副作用分组，以便一起销毁。调用 stop() 会拆除在该作用域活动时注册的每个副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "unref(someRef) 返回什么？",
    "options": [
      "若给定 ref 则返回解包后的值，否则原样返回参数",
      "包装相同底层值的新 ref",
      "参数的 readonly 代理",
      "仅模板 ref 指向的 DOM 元素"
    ],
    "correctIndex": 0,
    "explanation": "unref 是模板解包的编程式等价形式。它对 ref 读取 .value，对普通值则原封不动地传递。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "toRaw(reactiveProxy) 返回什么？",
    "options": [
      "通过复制移除响应性的深拷贝",
      "代理背后的原始目标对象",
      "代理的 readonly 版本",
      "写入仍会触发副作用的浅拷贝"
    ],
    "correctIndex": 1,
    "explanation": "toRaw 会取回存储在响应式代理背后的目标对象。修改那个原始对象会完全绕过依赖通知。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "链 A 依赖 B，B 依赖一个 ref。ref 变化。在下次读取 A 之前会发生什么？",
    "options": [
      "A 在写入期间立即重新计算，即使从未被读取",
      "B 被丢弃，A 直接读取该 ref",
      "B 和 A 都被标记为脏，因此读取 A 会经 B 重新计算",
      "computed 链被压平为单个普通值"
    ],
    "correctIndex": 2,
    "explanation": "失效会通过 computed 依赖传播。ref 写入使 B 变脏，B 使 A 变脏，下一次读取 A 会重新计算整条链。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "在 watch(source, (current, previous, onCleanup) => ...)，何时调用 onCleanup 回调？",
    "options": [
      "仅组件卸载时，来源变化时从不调用",
      "紧接着 watcher 回调返回之后",
      "在 watcher 首次运行之前，以重置其状态",
      "在回调因新变化重新运行之前，或 watcher 停止时"
    ],
    "correctIndex": 3,
    "explanation": "onCleanup 为当前 watcher 运行注册清理，例如中止一次 fetch。Vue 会在下一次运行前以及 watcher 停止时调用它。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "errorCaptured 钩子对后代的错误能做些什么？",
    "options": [
      "它接收错误，并返回 false 阻止其继续向上层传播",
      "它只能记录日志，从不能影响传播",
      "它会自动用成功渲染结果替换该错误",
      "它仅在 SSR 流式响应期间抛出的错误时被调用"
    ],
    "correctIndex": 0,
    "explanation": "errorCaptured 是组件生命周期的错误边界钩子。返回 false 可阻止错误继续冒泡到祖先。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "一个 prop 声明为 type [Boolean, String]，以空静态属性传入。子组件收到何值？",
    "options": [
      "空字符串，因为静态属性总是字符串",
      "true，因为 Boolean 在类型列表中排在 String 前面",
      "undefined，因为该值含糊",
      "false，因为空属性会转换为 false"
    ],
    "correctIndex": 1,
    "explanation": "对空属性的 Boolean 转换取决于类型顺序。当 Boolean 排在 String 前面时，空值会转换为 true，而不是保持为空字符串。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "父组件在未将其 emits 声明 click 的组件上添加 @click。该监听器最终到哪里去？",
    "options": [
      "它被丢弃，并产生开发警告",
      "它成为子组件的默认插槽内容",
      "它作为原生监听器透传到子根元素上",
      "它被转换成名为 click 的 prop"
    ],
    "correctIndex": 2,
    "explanation": "未声明事件的监听器是透传属性。它们会附加到根元素上，不同于已声明的 emits——后者由子组件显式调用。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "插槽内容在哪种作用域中编译和求值？",
    "options": [
      "在子组件内，使用子组件的 setup 绑定",
      "父子共享的全局作用域",
      "仅在服务器上，不论在哪里渲染",
      "在写下内容的父模板作用域中"
    ],
    "correctIndex": 3,
    "explanation": "插槽内容由父组件编写，因此其表达式对照父组件绑定解析。子组件只选择已编译内容放置的位置。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "中间组件提供 theme=\"blue\"，而祖先提供了 theme=\"red\"。深层后代 inject 到什么？",
    "options": [
      "最近祖先的值 \"blue\"",
      "根祖先的值 \"red\"，因为根优先",
      "错误，因为重复的键含糊",
      "两个所提供值的数组"
    ],
    "correctIndex": 0,
    "explanation": "注入会从后代向上遍历，并在该键最近的提供者处停止。因此中间的值遮盖了祖先的值。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "两个组件各自调用 composable 中的 useCounter()，该函数内部创建一个 ref。它们的计数器有何关系？",
    "options": [
      "它们共享存储在该 composable 函数上的一个计数器",
      "每次调用都为该组件实例创建独立的状态",
      "仅当两个组件是兄弟组件时才共享状态",
      "第二次调用覆盖第一个组件的状态"
    ],
    "correctIndex": 1,
    "explanation": "在 composable 函数体内创建的响应式状态属于那次调用。不同组件的单独调用因此产生互不相关的 ref。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "一个单选组有 v-model=\"picked\"，每个单选都有一个 value。选中第二个单选时，picked 持有何值？",
    "options": [
      "布尔值 true",
      "被选单选的索引 1",
      "被选单选的 value 属性",
      "包含被选值的数组"
    ],
    "correctIndex": 2,
    "explanation": "单个 v-model 单选绑定的是被选单选的 value，而不是布尔值。选择第二个单选会将其 value 赋给 picked。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "为什么在多个元素外围使用 <template v-if=\"ok\"> 包装？",
    "options": [
      "它在 DOM 中围绕该组创建一个包装 div",
      "它缓存这些元素，使其永不重新渲染",
      "它将渲染推迟到下一个 tick",
      "它在不添加 DOM 元素的情况下用一个条件分组这些元素"
    ],
    "correctIndex": 3,
    "explanation": "template 元素在输出 DOM 中是不可见的。将子元素包裹在 template v-if 中，可用一个条件作用于整组且不添加额外节点。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "对 v-for=\"(value, key, index) in object\"，每条目别名按何顺序接收？",
    "options": [
      "条目值，然后其键，然后其索引",
      "条目键，然后其值，然后其索引",
      "索引，然后其键，然后其值",
      "仅键和值存在；第三个别名是错误"
    ],
    "correctIndex": 0,
    "explanation": "对象迭代先传 value，与数组的值优先顺序一致。键（对对象而言还有索引）随后作为第二、第三个别名。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "@keydown.enter.exact=\"save\" 要求处理器运行满足什么条件？",
    "options": [
      "按住 Ctrl 键时任意按键",
      "Enter 键，且没有按下其他系统修饰键",
      "仅在表单字段失去焦点时按 Enter",
      "Enter 后的一次 keyup，永远不是 keydown"
    ],
    "correctIndex": 1,
    "explanation": ".enter 按键修饰符过滤为 Enter 键。再加 .exact 还要求没有按下 Ctrl 之类的系统修饰符。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "在 :class 的数组语法中，哪些条目可以混合在一起？",
    "options": [
      "仅普通字符串；对象必须先转换",
      "仅数字，它们会成为类索引",
      "字符串、对象和嵌套数组组合在一个列表中",
      "仅已声明为类列表的变量"
    ],
    "correctIndex": 2,
    "explanation": "类值会递归规范化。数组可以自由混合字符串、条件对象和嵌套数组，作为类列表的不同部分。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "select 中的 <option> 使用 :value=\"{ id: 1 }\" 代替静态值。模型的选择持有何值？",
    "options": [
      "字符串 \"[object Object]\"",
      "选项索引 0",
      "警告，然后为 undefined",
      "对象 { id: 1 } 本身，保持其标识不变"
    ],
    "correctIndex": 3,
    "explanation": "用 :value 绑定会赋实际的 JavaScript 值，而非其字符串形式。因此选择该选项会将该对象放入 v-model。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Teleport 的 disabled prop 为 true 时，它就地渲染什么？",
    "options": [
      "其子元素在其父树中的逻辑位置",
      "什么都没有，内容被抑制",
      "两个位置都有一份内容副本",
      "仅 fallback 插槽内容"
    ],
    "correctIndex": 0,
    "explanation": "disabled 会让 Teleport 成为直通者，让子元素保持在自然渲染的位置。将它切换回来会将它们再次移到目标处。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Suspense 内的异步依赖在 setup 期间 reject 时会发生什么？",
    "options": [
      "Suspense 会永远自动渲染其 fallback",
      "该错误会传播到错误处理，而不是被 Suspense 本身捕获",
      "该 promise 会被静默重试直至成功",
      "仅 fallback 插槽以文本形式收到错误信息"
    ],
    "correctIndex": 1,
    "explanation": "Suspense 协调待处理状态，但不捕获错误。失败的异步依赖会通过正常错误处理链呈现。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "KeepAlive include=\"Home,Settings\" 按什么匹配缓存组件？",
    "options": [
      "每个组件在树中的 DOM 位置",
      "组件首次挂载的顺序",
      "组件名，来自 name 选项或 SFC 文件名",
      "它们的路由路径，来自 router 表"
    ],
    "correctIndex": 2,
    "explanation": "include 和 exclude 会对照组件名匹配。SFC 会从其文件推断名称，defineOptions 可显式设置名称。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "使用 <Transition :css=\"false\"> 时，JavaScript 的进入/离开钩子必须做什么才能完成过渡？",
    "options": [
      "返回新元素，供 Vue 换入",
      "动画完成时调用 done()（或返回 promise）",
      "手动派发 transitionend DOM 事件",
      "通过 ref 设置元素的透明度，供 Vue 察觉"
    ],
    "correctIndex": 3,
    "explanation": "css 为 false 会禁用 Vue 管理的 CSS 类。自定义 JS 钩子随后控制时序，并通过调用 done 回调表示完成。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "自定义指令定义为普通函数：directive(el, binding) { ... }。该函数覆盖哪些钩子？",
    "options": [
      "mounted 和 updated，作为两者的简写",
      "仅 beforeMount，在服务器上",
      "created 和 destroyed，来自 Options API 命名",
      "每个钩子，包括 unmounted 和 getSSRProps"
    ],
    "correctIndex": 0,
    "explanation": "函数形式的指令是 Vue 在 mounted 和 updated 时调用的简写。其他生命周期钩子需要对象形式。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "mixin 将 data 定义为返回 { count: 0 } 的函数。使用该 mixin 的每个组件会得到什么？",
    "options": [
      "所有实例共享的一个 count 对象",
      "每个组件实例各自全新的 data 对象",
      "复制到 bundle 的编译时常量",
      "返回对象的 readonly 版本"
    ],
    "correctIndex": 1,
    "explanation": "mixin 的 data 函数会按实例运行，如同组件的 data 函数。因此每个组件都会得到自己的对象，而不是共享状态。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "在 Options API 的 watch 选项中，被监听值变化时 handler 收到什么参数？",
    "options": [
      "仅通过 this 得到的组件实例",
      "导致变化的事件对象",
      "新值和先前的值，this 绑定到实例",
      "迄今为止监听的每个值的单个数组"
    ],
    "correctIndex": 2,
    "explanation": "watch handler 与组合式 watch 回调签名一致。它们先收到新值、再收到旧值，this 为实例。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "使用 Vue 3.5 的 props 解构，如 const { count } = defineProps([\"count\"])，当父组件更新 count 时何者仍然成立？",
    "options": [
      "解构总是破坏响应性，因此 props 必须整体使用",
      "count 在所有构建中都成为一次性的普通快照",
      "编译器抛错，因为不支持解构 props",
      "解构出的绑定保持响应性，并随 prop 更新"
    ],
    "correctIndex": 3,
    "explanation": "现代 Vue 会编译解构的 props，使其保持对 props 对象的响应式引用。因此读取 count 的模板能看到更新的值。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "<script setup generic=\"T extends { id: number }\"> 在 SFC 中声明什么？",
    "options": [
      "该组件 props 和插槽的泛型类型参数",
      "应用中每个组件都可用的全局类型",
      "每次 prop 更新时运行的运行时验证器",
      "作用域样式的 CSS 通用字体族"
    ],
    "correctIndex": 0,
    "explanation": "generic 属性为 script setup 组件添加类型参数。它们可在支持 TypeScript 的 SFC 中约束 props 和 emits。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "自 Vue 3.3 起，toRef 除了对象和键之外还接受哪种额外来源形式？",
    "options": [
      "仅 DOM 元素引用",
      "getter 函数，创建只读的关联 ref",
      "描述属性路径的 JSON 字符串",
      "组件实例代理"
    ],
    "correctIndex": 1,
    "explanation": "toRef 可将 getter 作为其来源，如同 toValue 那样规范化它。所得 ref 会在 getter 内读取的值变化时更新。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "代码如何在运行时检查一个值是否是 readonly 代理？",
    "options": [
      "对它调用 isProxy 并比较字符串",
      "尝试写入并捕获错误",
      "使用 isReadonly(value)",
      "检查 value.__readonly === true"
    ],
    "correctIndex": 2,
    "explanation": "isReadonly 对深度和浅层 readonly 代理都返回 true。它是受支持的运行时检查，而不是检查内部标志。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "watchEffect 读取 flag.value ? a.value : b.value。flag 翻转一次后，下一次运行收集哪些依赖？",
    "options": [
      "组件中的所有 ref，不论分支",
      "翻转前读取过的 ref，永久不变",
      "没有，因为分支变化停止了追踪",
      "仅新一次运行中实际读取的属性，丢弃未用分支"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect 每次运行都会重新追踪依赖。分支切换后，仅最新执行中读取的属性仍是依赖。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "紧接着切换 v-if 的 ref 之后，为什么同步 querySelector 找不到新元素？",
    "options": [
      "DOM 更新是异步且批量进行的，会在当前代码之后刷新",
      "v-if 元素是 shadow DOM，查询看不见",
      "该切换将元素永久从文档中移除",
      "querySelector 根本无法在 script setup 内运行"
    ],
    "correctIndex": 0,
    "explanation": "Vue 异步调度渲染并批量化变更。等待 nextTick 可让刷新在代码读取已更新 DOM 前发生。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "在 Vue Router 中，router 上的 scrollBehavior 函数控制什么？",
    "options": [
      "页面是否为滚轮事件使用平滑滚动",
      "导航时应用的窗口滚动位置",
      "路由代码块的懒加载速度",
      "导航期间路由守卫运行的顺序"
    ],
    "correctIndex": 1,
    "explanation": "scrollBehavior 在导航时运行，可为浏览器返回一个位置。应用用它恢复保存的位置，或在新页面滚动到顶部。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Pinia 中的 store.$patch({ count: 5 }) 做什么？",
    "options": [
      "在运行时替换 store 定义",
      "将 count 以 PATCH 请求发送到服务器",
      "将给定的 state 变化合并进 store state",
      "将 store 重置为初始状态"
    ],
    "correctIndex": 2,
    "explanation": "$patch 会将部分 state（或一个 mutator 函数）应用到 store。它是与直接赋值和类型化 actions 并列的变更辅助方法。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "开发中运行的应用里，Vue Devtools 时间线通常能记录什么？",
    "options": [
      "最终用户报告的生产错误",
      "浏览器与服务器之间的网络数据包",
      "Vite 插件流水线的构建输出",
      "按时间顺序的组件事件和路由导航"
    ],
    "correctIndex": 3,
    "explanation": "时间线标签页列出应用框架事件随时间的变化，包括组件 emits 和路由活动。点击条目可查看其 payload 以便调试。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vue-router"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "在 Vue Test Utils 测试中，为什么在断言前通常要 await wrapper.trigger(\"click\")？",
    "options": [
      "trigger 返回的 promise 在 Vue 更新刷新后才 settled",
      "点击处理器只在固定的一秒延迟后运行",
      "wrapper 存在时无法运行断言",
      "trigger 在第一次 await 时懒挂载组件"
    ],
    "correctIndex": 0,
    "explanation": "事件辅助方法返回与 Vue nextTick 关联的 promise。await 它们可确保响应式 DOM 更新已刷新，然后再对渲染输出断言。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "客户端水合产生的 DOM 与服务器 HTML 不同时会发生什么？",
    "options": [
      "Vue 静默保留服务器 DOM 并忽略客户端应用",
      "Vue 对不匹配发出警告，并在客户端重新渲染/替换受影响的内容",
      "服务器会收到通知并重新渲染页面",
      "水合总是成功，因为模板相同"
    ],
    "correctIndex": 1,
    "explanation": "水合期望客户端虚拟 DOM 与服务器输出匹配。不匹配会产生警告，客户端会通过渲染其自己的树来纠正 DOM。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "useFetch 在 Nuxt 中除了普通 fetch 调用还旨在处理什么？",
    "options": [
      "为服务器渲染样式提取 CSS",
      "将服务器路由编译为客户端岛",
      "感知 SSR 的数据获取，带 payload 缓存和响应式 ref",
      "从路由参数创建 Pinia store"
    ],
    "correctIndex": 2,
    "explanation": "useFetch 在服务器和客户端运行，将结果存入 Nuxt payload，并为页面返回响应式 data、pending 和 error ref。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "在典型的 Vite 加 Vue 设置中，@vitejs/plugin-vue 做什么？",
    "options": [
      "用服务器渲染器替换 Vue 运行时",
      "在生产构建中压缩 CSS modules",
      "从 pages 文件夹生成路由表",
      "编译 .vue SFC，并为其提供热模块替换"
    ],
    "correctIndex": 3,
    "explanation": "官方的 Vite Vue 插件会将单文件组件转换成可执行模块。开发期间还会接线感知 SFC 的 HMR 更新。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Vue 编译器的静态提升如何帮助性能？",
    "options": [
      "将永不变化的 vnode 移出渲染函数，使其只创建一次",
      "在构建时将所有 CSS 移入 JavaScript bundle",
      "将事件处理器提升到 window 对象",
      "在任何 JavaScript 加载前下载静态资源"
    ],
    "correctIndex": 0,
    "explanation": "编译器会检测没有动态绑定的 vnode 树，并将其缓存在渲染函数外。那些静态子树的创建工作因此只发生一次。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "script setup 组件为树节点递归渲染自身。为使递归能够解析，该组件必须带有何名称？",
    "options": [
      "它必须在应用上全局注册",
      "它需要一个名称（通过 defineOptions 或 SFC 文件名），与它的标签匹配",
      "在 script setup 组件内不可能递归",
      "它必须被 Suspense 边界包裹"
    ],
    "correctIndex": 1,
    "explanation": "组件可以在自己的模板中按名称引用自身。在 SFC 中，文件名提供该名称，或 defineOptions 显式设置它。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "customRef 工厂适合创建什么？",
    "options": [
      "由 localStorage 支持并自动序列化的 ref",
      "只能在服务器上读取的 ref",
      "带自定义 get/set 行为的 ref，如防抖的值",
      "无需 DOM 元素即可渲染的组件"
    ],
    "correctIndex": 2,
    "explanation": "customRef 将 track 和 trigger 函数交给工厂。开发者用它实现防抖输入等普通 ref 赋值不适合的副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "子组件直接对已声明的 prop 赋值。开发中 Vue 做什么？",
    "options": [
      "它自动更新父状态",
      "它静默将该 prop 转换成局部 data",
      "它阻止整个渲染树，直到修复",
      "它警告 prop 是只读的单向数据，并不鼓励这种局部修改"
    ],
    "correctIndex": 3,
    "explanation": "prop 从父流向子是单向的。本地修改它们会破坏这一约定，因此 Vue 在开发中警告，并建议改用发出事件。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "在 v-for 内，子组件每轮迭代渲染一次 <slot :item=\"entry\" />。父内容收到什么？",
    "options": [
      "每次迭代一次插槽调用，每次都限定于该轮迭代的条目",
      "仅包含最后一个条目的一次调用",
      "条目原始数组（纯文本）",
      "什么都没有，插槽不能出现在 v-for 作用域内"
    ],
    "correctIndex": 0,
    "explanation": "作用域插槽函数按渲染位置运行。每次循环迭代都会以该轮迭代的 props 对象再次调用插槽内容。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Vue 3.4 及更高版本中，watch(source, cb, { once: true }) 做什么？",
    "options": [
      "每个 tick 至多运行 cb 一次，批量化后续变化",
      "第一次调用后自动停止该 watcher",
      "禁用该 watcher，直到手动重启",
      "仅在服务器渲染期间运行 cb"
    ],
    "correctIndex": 1,
    "explanation": "once 选项使 watcher 成为单次触发的。第一次回调后，Vue 会停止它，后续来源变化会被忽略。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "对刚由 KeepAlive 缓存的组件，onActivated 相对 onMounted 何时运行？",
    "options": [
      "代替 onMounted，后者对缓存组件从不运行",
      "仅在组件被逐出缓存后",
      "首次显示时紧跟在 onMounted 之后，每次重新激活时再运行",
      "从不，因为激活是仅限 router 的概念"
    ],
    "correctIndex": 2,
    "explanation": "onActivated 伴随 KeepAlive 子组件每次激活，包括其紧接挂载后的首次出现。之后的返回会再次触发它，而无需重新挂载。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "v-for 子组件列表被重排，每个子组件在其移到的 DOM 位置保留自己的本地状态。何种 key 策略能阻止这种情况？",
    "options": [
      "用数组索引作 key，它按位置固定状态",
      "省略 key，使 Vue 总是重建每个子组件",
      "用每次渲染重新生成的随机值作 key",
      "用每个条目稳定唯一的 id 作 key，使状态随条目移动"
    ],
    "correctIndex": 3,
    "explanation": "复用的标识遵循 key。稳定的条目 id 会使 Vue 连同条目一起移动现有实例，在新位置保留本地状态。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "对 <textarea v-model=\"bio\">bio text</textarea>，绑定元素显示什么？",
    "options": [
      "v-model 值，因为 textarea 内的插值会被忽略",
      "始终是字面内层文本，因为 v-model 无法绑定它",
      "两个文本以空格拼接",
      "placeholder 属性，而不是任何内容"
    ],
    "correctIndex": 0,
    "explanation": "Vue 通过 v-model 绑定 textarea 的 value，因此编写的内层内容不能充当插值。字段显示的是模型值。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "使用 v-model.number 时，用户在文本输入框输入 12px。.number 解析存入何值？",
    "options": [
      "NaN，因为整个字符串不是数值",
      "12，因为 parseFloat 保留了前导数值部分",
      "未改动的字符串 \"12px\"",
      "12000，按尾随字符数缩放"
    ],
    "correctIndex": 1,
    "explanation": ".number 修饰符使用 parseFloat，仅当结果为 NaN 时才回退到原始字符串。因此 parseFloat(\"12px\") 会存入 12。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "当 view 持有 Beta 时渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Beta\")\n</script>\n<template><component :is=\"view\" /></template>\n```",
    "options": [
      "Alpha",
      "什么都没有，动态名称需要 import",
      "Beta 组件",
      "字面文本 Beta"
    ],
    "correctIndex": 2,
    "explanation": "is 属性选择以名称 Beta 注册的组件。因此渲染该动态组件会显示 Beta 内容。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "锚元素以何属性渲染？\n\n```\n<script setup>\nconst attr = \"href\"\nconst url = \"/docs\"\n</script>\n<template><a v-bind:[attr]=\"url\">Docs</a></template>\n```",
    "options": [
      "attr=\"href\" 且 url=\"/docs\"",
      "href=\"[attr]\"",
      "无属性，动态参数需要方法",
      "href=\"/docs\""
    ],
    "correctIndex": 3,
    "explanation": "带括号的参数会对 attr 求值，得到字符串 href。然后 href 属性绑定到 url，得到 href=\"/docs\"。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "应用挂载前，访客从 <p v-cloak>{{ msg }}</p> 看到什么（CSS 设 [v-cloak] { display: none }）？",
    "options": [
      "什么都没有，该段落被 cloak CSS 隐藏",
      "原始 mustache 文本 {{ msg }}",
      "无样式的 msg",
      "空段落轮廓"
    ],
    "correctIndex": 0,
    "explanation": "挂载前 display none 规则在 v-cloak 存在期间生效。Vue 在挂载后移除该属性，显露渲染后的段落。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "```\nscope.stop() 后 n.value = 2，记录了什么？\n<script setup>\nimport { ref, watchEffect, effectScope } from \"vue\"\nconst n = ref(0)\nconst scope = effectScope()\nscope.run(() => watchEffect(() => console.log(n.value)))\nscope.stop()\nn.value = 2\n</script>\n```",
    "options": [
      "0 然后 2",
      "仅 0",
      "仅 2",
      "什么都没有"
    ],
    "correctIndex": 1,
    "explanation": "该副作用在作用域内初始运行时记录了 0。停止作用域会拆除它，因此之后变为 2 不记录什么。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "记录了什么？\n\n```\n<script setup>\nimport { ref, unref } from \"vue\"\nconst n = ref(7)\nconsole.log(unref(n))\n</script>\n```",
    "options": [
      "ref 对象表示",
      "undefined",
      "7",
      "关于私有 .value 访问的错误"
    ],
    "correctIndex": 2,
    "explanation": "参数是 ref 时，unref 会读取 .value。因此记录它会打印底层数字 7。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "原始修改后渲染什么？\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconst raw = toRaw(s)\nraw.n = 5\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "5，因为 raw 和代理共享存储并更新",
      "undefined，因为原始对象无法渲染",
      "NaN，因为代理失去了其目标",
      "缓存渲染中为 1，因为原始写入未触发任何副作用"
    ],
    "correctIndex": 3,
    "explanation": "原始对象和代理共享相同数据，但只有代理写入会通知副作用。不会有更新被调度，因此渲染的段落仍显示先前的 1，直到某些响应式状态变化。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(3)\nconst doubled = computed(() => base.value * 2)\nconst quadrupled = computed(() => doubled.value * 2)\n</script>\n<template><p>{{ quadrupled }}</p></template>\n```",
    "options": [
      "12",
      "6",
      "3",
      "24"
    ],
    "correctIndex": 0,
    "explanation": "该链先将 base 乘以二，再将结果再乘以二。base 为 3 时，quadrupled 渲染 12。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "按顺序记录了什么？\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v, _old, onCleanup) => { onCleanup(() => console.log(\"clean\")); console.log(\"run\" + v) })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "run1, run2, clean",
      "run1, clean, run2",
      "clean, run1, run2",
      "仅 run2"
    ],
    "correctIndex": 1,
    "explanation": "第一次变化运行回调并注册其清理。在第二次运行前，Vue 会调用该清理，因此 run1 后跟 clean，再到 run2。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "子组件在 mounted 中抛错。父 errorCaptured 记录 \"parent\" 并返回 false；祖父 errorCaptured 本会记录 \"grand\"。记录了什么？",
    "options": [
      "仅 grand",
      "parent 和 grand",
      "仅 parent",
      "什么都没有，mounted 中的错误被吞掉了"
    ],
    "correctIndex": 2,
    "explanation": "从 errorCaptured 返回 false 会阻止传播。父组件记录并处理该错误，因此不调用祖父钩子。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "子组件将 flag 声明为 type [Boolean, String]。父组件写 <Child flag />。子组件为 flag 渲染何值？",
    "options": [
      "\"\"",
      "undefined",
      "false",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "类型声明中 Boolean 排在 String 前面时，空属性会被布尔转换。因此 flag 收到 true。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "子根元素是 <button>Hi</button> 且未声明 emits。父组件在 Child 上放 @click=\"n++\"，n 为 0。点击后渲染什么？",
    "options": [
      "1",
      "0",
      "undefined",
      "点击处理器改成 prop"
    ],
    "correctIndex": 0,
    "explanation": "click 不是已声明的 emit，因此该监听器透传到子根 button。点击它会运行父处理器，将 n 递增到 1。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "父组件有 label = \"P\"，子组件有自己的 label = \"C\"，父插槽内容是 {{ label }}。插槽中渲染什么？",
    "options": [
      "C，因为插槽内容使用子作用域",
      "P，因为插槽内容在父作用域中编译",
      "PC，两种绑定合并",
      "undefined，因为 label 不是插槽 prop"
    ],
    "correctIndex": 1,
    "explanation": "插槽内容在编写位置编译。mustache 读取父组件的 label 绑定，不论子状态如何都渲染 P。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "根提供 theme \"red\"，中间组件提供 theme \"blue\"，叶子注入 theme。叶子渲染什么？",
    "options": [
      "\"red\"",
      "含糊提供者的错误",
      "\"blue\"",
      "两个值拼接"
    ],
    "correctIndex": 2,
    "explanation": "注入解析到最近的祖先提供者。中间组件的 blue 遮盖了根的 red，对其下方后代生效。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "组件 A 和 B 各自调用 useCounter()，该函数创建自己的 ref。A 递增一次。A 和 B 渲染什么？",
    "options": [
      "A 渲染 1，B 渲染 1",
      "A 渲染 0，B 渲染 1",
      "A 渲染 1，B 渲染 0",
      "两者都渲染 undefined"
    ],
    "correctIndex": 2,
    "explanation": "每次 composable 调用都会创建限定于该次调用的新鲜响应式状态。递增 A 的计数器会使 B 的计数器保持在初始值 0。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "value 为 \"b\" 的单选是选中项时，picked 渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref(\"b\")\n</script>\n<template><label><input type=\"radio\" value=\"a\" v-model=\"picked\"> A</label><label><input type=\"radio\" value=\"b\" v-model=\"picked\"> B</label><p>{{ picked }}</p></template>\n```",
    "options": [
      "b",
      "true",
      "1",
      "[\"b\"]"
    ],
    "correctIndex": 0,
    "explanation": "单选组绑定的是被选单选的 value，而不是布尔值。因此 picked 渲染 b。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "ok 为 true 时渲染什么？\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><template v-if=\"ok\"><span>A</span><span>B</span></template></template>\n```",
    "options": [
      "仅 A",
      "A 和 B，无包装元素",
      "包含两者的 template 元素",
      "什么都没有，template v-if 需要 key"
    ],
    "correctIndex": 1,
    "explanation": "template v-if 在一个条件下分组这些 span，且不创建 DOM 包装。两个 span 都就地渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "渲染了什么文本？\n\n```\n<script setup>\n</script>\n<template><span v-for=\"(v, k) in { a: 1, b: 2 }\" :key=\"k\">{{ k }}={{ v }} </span></template>\n```",
    "options": [
      "1=a 2=b ",
      "a b ",
      "a=1 b=2 ",
      "b=2 a=1 "
    ],
    "correctIndex": 2,
    "explanation": "对象迭代先别名 value、后别名 key。因此每条目按插入顺序渲染其键后跟其值。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "用户在输入框中按 Ctrl+Enter。渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input @keydown.enter.exact=\"n++\"><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "Enter 被完全忽略",
      "0，因为 .exact 拒绝额外的 Ctrl 修饰符"
    ],
    "correctIndex": 3,
    "explanation": ".exact 修饰符要求 Enter 之外没有按下系统键。因此 Ctrl+Enter 不运行处理器。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "渲染了什么 class 属性？\n\n```\n<script setup>\n</script>\n<template><div :class=\"[\"base\", { on: true }, { off: false }]\">x</div></template>\n```",
    "options": [
      "base on",
      "base on off",
      "on",
      "base [object Object]"
    ],
    "correctIndex": 0,
    "explanation": "数组条目会一并规范化：字符串始终包含，每个对象添加其键值为真值的键。off 为 false，因此类是 base on。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "选项用 :value 绑定对象 { id: 1 } 和 { id: 2 }，picked 起初是第二个对象。渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref({ id: 2 })\n</script>\n<template><select v-model=\"picked\"><option :value=\"{ id: 1 }\">One</option><option :value=\"{ id: 2 }\">Two</option></select><p>{{ picked.id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "\"[object Object]\""
    ],
    "correctIndex": 1,
    "explanation": "对象选项值按标识在模型中匹配。因此被选的第二个选项使 picked.id 渲染 2。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "disabled 为 true 时 span 在 DOM 中出现在哪里？\n\n```\n<script setup>\n</script>\n<template><div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div></template>\n```",
    "options": [
      "附加到 body",
      "从 DOM 中完全移除",
      "在其逻辑位置的 div 内",
      "在两个位置重复"
    ],
    "correctIndex": 2,
    "explanation": "禁用的 Teleport 就地渲染其子元素。因此 span 留在外围 div 内，而不是移到 body。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Suspense 下的异步子组件在 setup 中抛错，祖先 errorCaptured 记录 \"caught\"。代替 fallback 显示什么？",
    "options": [
      "永远的 fallback 插槽",
      "用空数据渲染的子组件",
      "空白 Suspense 边界",
      "运行错误处理路径，祖先通过 errorCaptured 记录 \"caught\""
    ],
    "correctIndex": 3,
    "explanation": "Suspense 处理待处理状态，而非失败。reject 会传播到错误处理，祖先的 errorCaptured 钩子运行。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "使用 <KeepAlive include=\"Alpha\"> 时，Alpha 设本地文本，用户切到 Beta 再切回。Alpha 的文本会怎样？",
    "options": [
      "保留，因为 Alpha 被缓存了",
      "重置，因为 Beta 替换了它",
      "变为 undefined",
      "被复制到 Beta"
    ],
    "correctIndex": 0,
    "explanation": "include 按名称匹配 Alpha，因此 KeepAlive 缓存其实例。返回 Alpha 会以保留的本地文本重新激活它。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "使用 :css=\"false\" 且离开钩子尚未调用 done 时，离开元素会怎样？",
    "options": [
      "仍会被立即移除",
      "停留到钩子调用 done()",
      "切换回进入状态",
      "Vue 等一个 tick 后移除它"
    ],
    "correctIndex": 1,
    "explanation": "禁用 CSS 过渡时，移除时序归钩子管。Vue 会将元素留置原地，直到 done() 表示离开完成。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "n 从 0 变为 1 后，指令记录什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\nconst vLog = (el, binding) => console.log(\"updated \" + binding.value)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
    "options": [
      "仅 \"updated 0\"",
      "什么都没有，函数指令挂载后从不运行",
      "\"updated 1\"",
      "\"mounted 1\""
    ],
    "correctIndex": 2,
    "explanation": "函数形式的指令会在 mounted 和 updated 时被调用。n 变为 1 后的更新因此记录 updated 1。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "watchers"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script>\nconst mixin = { methods: { label() { return \"from mixin\" } } }\nexport default {\n  mixins: [mixin],\n  template: \"{{ label() }}\"\n}\n</script>\n```",
    "options": [
      "undefined",
      "错误，mixin 不能添加 methods",
      "\"component\"",
      "\"from mixin\""
    ],
    "correctIndex": 3,
    "explanation": "mixin 的选项会合并进组件，包括组件未覆盖的 methods。因此 label() 返回 mixin 的字符串。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "n 从 2 变为 5 时记录什么？\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  watch: { n(now, before) { console.log(now, before, this.n) } }\n}\n</script>\n```",
    "options": [
      "5 2 5",
      "2 5 2",
      "5 5 5",
      "什么都没有，watch handler 没有 this"
    ],
    "correctIndex": 0,
    "explanation": "Options watch handler 收到新值和旧值，this 绑定到实例。变化后它们记录 5、2 和当前 this.n（5）。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "父组件将 count 从 3 改为 8。子组件渲染什么？\n\n```\n<script setup>\nconst { count } = defineProps([\"count\"])\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "3，解构时冻结",
      "8，因为解构的 props 保持响应性",
      "undefined",
      "警告且无输出"
    ],
    "correctIndex": 1,
    "explanation": "在当前 Vue 构建中，解构的 props 会被编译为响应式访问。因此子模板会以新 count 8 重新渲染。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "带 <style module> 的 SFC 定义 .title { color: red; }。:class=\"$style.title\" 在元素上放什么？",
    "options": [
      "字面字符串 title",
      "没有类，module 需要全局注册",
      "title 的生成的哈希类名",
      "选择器文本 \".title\""
    ],
    "correctIndex": 2,
    "explanation": "CSS module 处理会重写类名以避免冲突。$style.title 提供与所写的 title 类对应的生成名称。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "source.value 递增一次后渲染什么？\n\n```\n<script setup>\nimport { ref, toRef } from \"vue\"\nconst source = ref(2)\nconst doubled = toRef(() => source.value * 2)\nsource.value++\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "undefined",
      "2",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "带 getter 的 toRef 会创建一个关联的只读 ref。source 变为 3 后，doubled 重新计算为 6。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "记录了什么？\n\n```\n<script setup>\nimport { readonly, isReadonly } from \"vue\"\nconst ro = readonly({ n: 1 })\nconsole.log(isReadonly(ro), isReadonly({ n: 1 }))\n</script>\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "isReadonly 专为检测 readonly 代理。被包装的对象报告 true，普通对象报告 false。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "flag 翻转为 false，然后 a 变化，然后 b 变化。翻转后副作用记录什么？\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst flag = ref(true)\nconst a = ref(0)\nconst b = ref(0)\nwatchEffect(() => console.log(flag.value ? a.value : b.value))\nflag.value = false\na.value = 1\nb.value = 1\n</script>\n```",
    "options": [
      "两次日志，先 a 后 b",
      "仅 b 的变化记录 1，因为 a 不再被读取",
      "翻转后什么都不记录",
      "关于条件依赖的错误"
    ],
    "correctIndex": 1,
    "explanation": "每次运行都会从实际读取的内容重新收集依赖。flag 为 false 后，副作用读取 b 而不是 a，因此改变 a 不再触发它。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "点击一次后记录什么？\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst show = ref(false)\nasync function go() { show.value = true; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p v-if=\"show\">New</p></div></template>\n```",
    "options": [
      "null",
      "错误，元素还不在 DOM 中",
      "\"New\"，因为 nextTick 等待了刷新",
      "始终 undefined"
    ],
    "correctIndex": 2,
    "explanation": "切换 show 会调度一次异步刷新的渲染。等待 nextTick 会在刷新之后继续，因此查询能找到新段落。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "router 上 scrollBehavior 返回 { top: 0 } 时，导航到新页面会发生什么？",
    "options": [
      "路由变化延迟一个 tick",
      "先前页面保持滚动位置不变",
      "新的历史条目被阻止",
      "窗口为新页面滚动到顶部"
    ],
    "correctIndex": 3,
    "explanation": "scrollBehavior 决定每次导航的滚动位置。返回 top 0 会在新路由渲染时将窗口重置到顶部。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "$patch 后 store 渲染什么？\n\n```\n<script setup>\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nstore.$patch({ count: 5 })\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "5",
      "先前的计数不变",
      "undefined，$patch 需要函数",
      "PATCH 请求结果对象"
    ],
    "correctIndex": 0,
    "explanation": "$patch 会将部分 state 对象合并进 store。因此 count 变为 5，模板渲染新值。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "开发者在 Devtools 时间线中点击一个组件事件。会显示哪些额外信息？",
    "options": [
      "该事件的生产 bundle 大小",
      "该事件发出时的 payload",
      "服务器响应头",
      "什么都没有，时间线条目仅是标签"
    ],
    "correctIndex": 1,
    "explanation": "时间线条目会展开到为该事件记录的详细信息。对于组件 emits，这包括 payload 参数，有助于追踪数据流。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "这个测试断言什么？\n\n```\nimport { mount } from \"@vue/test-utils\"\nimport { ref } from \"vue\"\ntest(\"increments\", async () => {\n  const w = mount({ setup() { const n = ref(0); return { n } }, template: \"<button @click=\\\"n++\\\">{{ n }}</button>\" })\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
    "options": [
      "在重新挂载前按钮文本保持为 0",
      "该测试找不到 button 元素",
      "渲染文本在更新刷新后变为 \"1\"",
      "trigger 对原生点击抛错"
    ],
    "correctIndex": 2,
    "explanation": "trigger 返回在 Vue 刷新更新后解析的 promise。await 它可让递增渲染，因此断言读到文本 1。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "服务器 HTML 渲染的时间戳与客户端水合时要渲染的不同。Vue 做什么？",
    "options": [
      "永远静默保留服务器文本",
      "重新获取服务器页面",
      "通过重新加载将页面转为 CSR",
      "警告水合不匹配，并将 DOM 更新为客户端渲染结果"
    ],
    "correctIndex": 3,
    "explanation": "水合会比较客户端树与服务器 DOM。开发中会报告不匹配，客户端 DOM 会被纠正为其渲染输出。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Nuxt 页面在服务器上用 useFetch 获取其标题。客户端水合该页面时会怎样？",
    "options": [
      "useFetch 复用序列化 payload 数据，而不是重新获取",
      "客户端抛弃服务器 HTML",
      "useFetch 仅在水合后在客户端运行",
      "每次路由变化标题都会重新获取"
    ],
    "correctIndex": 0,
    "explanation": "useFetch 将服务器结果存入嵌入页面的 payload。因此已水合页面无需重复请求即可复用该数据。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Vite 开发期间，开发者编辑某个打开的 SFC 的模板。Vue 插件的 HMR 做什么？",
    "options": [
      "从头重启开发服务器",
      "无需整体重载，只更新浏览器中的该组件",
      "重建整个生产 bundle",
      "仅在手动刷新后应用变化"
    ],
    "correctIndex": 1,
    "explanation": "Vue Vite 插件会追踪 SFC 模块以便热更新。编辑模板会热补丁运行中的页面，而不是整体重载它。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "页面在完全静态的头部块从不变化时多次重新渲染。在静态提升下，该块会怎样？",
    "options": [
      "每次渲染都从头重建",
      "被移到 web worker 中",
      "其 vnode 只创建一次并跨渲染复用",
      "变为仅服务器渲染"
    ],
    "correctIndex": 2,
    "explanation": "编译器会将静态 vnode 的创建提升出渲染函数。后续渲染会复用缓存的 vnode，而不是重建该子树。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "递归 TreeNode 用自身渲染其子节点，名称来自其 SFC 文件名。对有子节点 b 的节点 a，渲染什么文本？",
    "options": [
      "仅 a，递归停在一层",
      "无限循环错误",
      "undefined，自引用需要全局注册",
      "a 后跟 b，通过递归嵌套"
    ],
    "correctIndex": 3,
    "explanation": "该组件在自己的模板中解析自己的名称，并对每个节点渲染一次。因此节点 a 显示自身，后跟其子节点 b。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "customRef setter 在赋值并调用 trigger 前使用 setTimeout。快速输入两个值，延迟后以最后一个结束。最终渲染什么？",
    "options": [
      "延迟触发后，最后输入的值",
      "仅第一个输入的值",
      "什么都没有，customRef 不能在模板中使用",
      "组件重新挂载前为 undefined"
    ],
    "correctIndex": 0,
    "explanation": "自定义 setter 会同时推迟存储与触发。只有计时器触发后，trigger 才会通知副作用，渲染最终稳定下来的值。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "子组件将 disabled 声明为 Boolean。父组件写 <Child disabled />。子组件中 {{ disabled }} 渲染什么？",
    "options": [
      "\"\"",
      "true",
      "false",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "裸露的布尔 prop 属性会被转换为 true。因此子组件为 disabled 收到并渲染 true。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "渲染了什么？\n\n```\n<script setup>\nconst items = [1, 2]\n</script>\n<template><List v-for=\"item in items\" :key=\"item\" v-slot=\"p\">{{ p.item }}</List></template>\n```",
    "options": [
      "仅 2，最后一次插槽调用胜出",
      "两个插槽都是 undefined",
      "1 然后 2，每个 List 一个作用域插槽",
      "整个 items 数组两次"
    ],
    "correctIndex": 2,
    "explanation": "每个 List 实例都用自己 item prop 渲染其作用域插槽。因此两次迭代渲染 1 然后 2。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "总共记录了什么？\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v), { once: true })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "1 和 2",
      "仅 2",
      "错误，once 不是 watch 选项",
      "仅 1"
    ],
    "correctIndex": 3,
    "explanation": "once 为 true 时，watcher 在第一次调用后停止。将 n 改为 1 记录 1，后来变为 2 会被忽略。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "对首次出现的 KeepAlive 子组件，以下钩子按何顺序记录？\n\n```\n<script setup>\nimport { onMounted, onActivated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonActivated(() => console.log(\"activated\"))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "mounted, activated",
      "activated, mounted",
      "仅 activated",
      "仅 mounted"
    ],
    "correctIndex": 0,
    "explanation": "刚被缓存的组件先挂载，再为显示而激活。只有后续重新激活会记录 activated，而不带新的 mounted。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "带稳定 id key 的条目 [A, B] 被反转，A 有本地计数器状态 3。反转后该状态在哪里？",
    "options": [
      "丢失，因为重排会重置组件",
      "随条目 A 在其新位置，因为 key 跟随条目",
      "不论条目都固定在第一个位置",
      "复制到 A 和 B"
    ],
    "correctIndex": 1,
    "explanation": "复用按 key 匹配，因此携带状态的实例会随其条目移动。反转后，A 的计数器状态随 A 移动。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "textarea 显示什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst bio = ref(\"from model\")\n</script>\n<template><textarea v-model=\"bio\">inner text</textarea></template>\n```",
    "options": [
      "\"inner text\"",
      "两个文本拼接",
      "\"from model\"",
      "空字段"
    ],
    "correctIndex": 2,
    "explanation": "v-model 会从模型绑定 textarea 的值，覆盖编写的内层内容。因此字段显示 from model。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "用户运行 / 在此输入框中输入 12px，模型用 v-model.number。渲染什么？\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(\"\")\n</script>\n<template><input v-model.number=\"n\"><p>{{ n }}</p></template>\n```",
    "options": [
      "\"12px\"",
      "NaN",
      "空段落",
      "12"
    ],
    "correctIndex": 3,
    "explanation": ".number 修饰符用 parseFloat 解析，它读取前导数值部分。因此输入 12px 会存入并渲染 12。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  }
];
