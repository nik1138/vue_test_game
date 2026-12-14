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
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "在模板中，哪个标签能解析 SFC 里以 `UserCard` 名称导入的组件？",
    "options": [
      "<UserCard /> 或 <user-card />",
      "仅 <usercard>，全小写且不带连字符",
      "<user_card />",
      "<div data-component=\"UserCard\">"
    ],
    "correctIndex": 0,
    "explanation": "Vue 会把 PascalCase 与 kebab-case 名称解析为同一个已导入组件，因此两种写法都有效，而普通的小写单词会被当作原生元素。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "为什么 `<input>` 在模板中被视为原生元素而不是组件？",
    "options": [
      "因为 input 元素不能绑定事件",
      "因为它全小写、不带连字符且未注册",
      "因为组件必须用 TypeScript 编写",
      "因为浏览器禁止它包含子标签"
    ],
    "correctIndex": 1,
    "explanation": "解析时会查找已注册或已导入的绑定，其 PascalCase/kebab 形式需与之匹配；普通的小写标签会回退为原生 HTML 元素。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "在 `<script setup>` 中，`defineOptions({ name: \"UserCard\" })` 改变了什么？",
    "options": [
      "它将组件全局注册",
      "它为组件根元素添加样式",
      "它为 SFC 指定显式的组件名，供 devtools、递归解析和 KeepAlive 匹配使用",
      "它使所有 props 变为必填"
    ],
    "correctIndex": 2,
    "explanation": "name 选项设置组件名，供 Vue Devtools、KeepAlive 的 include/exclude 以及递归解析使用，但不影响渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "同一个组件的两个实例被挂载后，默认情况下它们的局部状态有什么关系？",
    "options": [
      "它们共享同一个 data 对象",
      "只有传入相同的 key 时才共享状态",
      "第二个实例在挂载后复制第一个实例的状态",
      "每个实例都有自己的状态，因为 data/setup 按实例运行"
    ],
    "correctIndex": 3,
    "explanation": "每个组件实例都运行自己的 setup/data，因此可变的局部状态彼此隔离，除非父组件有意共享一个响应式对象。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "reactivity"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "在 `<component :is=\"current\" />` 中，`is` 绑定控制什么？",
    "options": [
      "动态渲染哪个组件定义",
      "组件是否可见",
      "仅用于列表 diff 的元素 key",
      "CSS 的 display 模式"
    ],
    "correctIndex": 0,
    "explanation": "`is` prop 决定动态组件渲染哪个组件（名称、定义或原生标签），从而用一个占位符切换组件类型。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "为什么 SFC 模板可以使用 `<Child />` 这样的自闭合标签，即使组件在 DOM 模板中带有子元素？",
    "options": [
      "自闭合在 HTML 字符串中总被解析为 void 元素",
      "在 SFC 中模板会预编译，因此允许自闭合的组件标签",
      "Vue 会忽略结束标签，所以任何标签都可以自闭合",
      "只有原生元素可以自闭合"
    ],
    "correctIndex": 1,
    "explanation": "预编译的 SFC 模板不受 HTML void 元素解析规则影响，因此 `<Child />` 是安全的；而在 DOM 内模板中应使用显式的结束标签。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "父组件向一个多根子组件传入 `class=\"wide\"`，这个 class 会到哪里？",
    "options": [
      "它会被丢弃并给出警告",
      "它会被应用到每个根元素",
      "它通过继承应用到所有根元素",
      "它会自动变成一个 prop"
    ],
    "correctIndex": 2,
    "explanation": "透传属性会被多根组件的所有片段根节点继承，而单根组件只有一个明确的目标。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "如果组件没有在 emits 中声明 `@click` 这样的监听器，会发生什么？",
    "options": [
      "它会被丢弃",
      "Vue 在生产环境中总是报错",
      "它会变成一个名为 click 的 prop",
      "它会作为原生监听器透传到根元素"
    ],
    "correctIndex": 3,
    "explanation": "未声明的监听器会透传到根元素，因为只有声明在 emits 中的名称才会被保留而不透传。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "emits"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "为什么在 SFC 中推荐组件标签使用 PascalCase？",
    "options": [
      "HTML 会在预编译模板中将标签名转为小写，因此 PascalCase 保持无歧义",
      "Vue 在 SFC 中拒绝 kebab-case",
      "浏览器要求自定义元素使用大写",
      "PascalCase 可以启用 CSS 作用域"
    ],
    "correctIndex": 0,
    "explanation": "预编译模板会保留大小写，因此 PascalCase 能清楚地标记组件，避免与原生或未知的小写元素混淆。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "在匹配 KeepAlive 的 include/exclude 时，组件的 `name` 起什么作用？",
    "options": [
      "它必须与文件路径相同",
      "它会与组件名匹配，组件名可能来自 defineOptions 或 SFC 文件名",
      "它会与第一个 CSS 类匹配",
      "它只在生产构建中才有意义"
    ],
    "correctIndex": 1,
    "explanation": "KeepAlive 按名称匹配，因此显式或推断出的组件名决定了实例是被缓存还是被排除。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "keep-alive"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "在模板中，`{{ ... }}` 内允许放入什么样的 JavaScript 表达式？",
    "options": [
      "任何语句，包括 `if`",
      "只能是响应式 ref 名称",
      "单个表达式，可以调用函数或使用三元运算",
      "只能是字符串字面量"
    ],
    "correctIndex": 2,
    "explanation": "双大括号内容必须是一个表达式，因为它会被求值成一个值；像 `if` 这样的语句无法直接产生该值。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "考虑到 XSS 风险，`v-html` 可以安全地用在哪些地方？",
    "options": [
      "任何显示用户输入的地方",
      "它会自动转义脚本",
      "只能在 <script> 标签内使用",
      "只能用于可信或已净化的 HTML，因为它会插入原始标记"
    ],
    "correctIndex": 3,
    "explanation": "v-html 会把字符串当作 HTML 而非文本解析，因此不可信的输入会变成标记，若未净化就可能执行注入的内容。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "`v-text` 与 `{{ value }}` 有何不同？",
    "options": [
      "它设置 textContent，替换所有子内容",
      "它渲染 HTML",
      "它会对属性名求值",
      "它只对 <input> 元素有效"
    ],
    "correctIndex": 0,
    "explanation": "v-text 会赋值 textContent，因此值中的标记会保持字面文本，已有的子节点会被这个单一文本值替换。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "`{{ ... }}` 插值可以用于属性值吗？",
    "options": [
      "可以，在任何出现属性的地方",
      "不可以，属性需要使用 `v-bind`，因为双大括号仅用于文本",
      "仅用于 class 属性",
      "仅当属性本身已经是动态的时候"
    ],
    "correctIndex": 1,
    "explanation": "双大括号只在文本节点中有效；属性值必须使用 `:attr=\"expr\"`，这样 Vue 才能以绑定的方式设置属性。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "如果模板表达式在渲染期间抛出异常，会发生什么？",
    "options": [
      "Vue 会静默渲染空文本",
      "Vue 会改用服务端渲染重试",
      "错误会传播到错误处理逻辑，该子树的渲染会失败",
      "生产环境中只显示警告"
    ],
    "correctIndex": 2,
    "explanation": "模板表达式是在渲染期间求值的普通 JavaScript，因此异常会按正常错误传播流程交给 app/errorCaptured 处理函数。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "简写 `:title=\"msg\"` 会编译成什么？",
    "options": [
      "一个名为 title 的插槽",
      "`v-on:title=\"msg\"`",
      "一个字面名为 `:title` 的属性",
      "`v-bind:title=\"msg\"`"
    ],
    "correctIndex": 3,
    "explanation": "冒号是 v-bind 的简写，因此表达式的值会绑定到 title 属性，而不是作为静态文本写入。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "简写 `@click=\"save\"` 会编译成什么？",
    "options": [
      "`v-on:click=\"save\"`",
      "`v-bind:click=\"save\"`",
      "一个名为 click 的动态 class",
      "`v-if:click=\"save\"`"
    ],
    "correctIndex": 0,
    "explanation": "@ 前缀是 v-on 的简写，会把 save 作为 click 事件处理函数挂载。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "event-handling"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "为什么模板表达式无需前缀就能访问 setup 的顶层绑定？",
    "options": [
      "模板运行在全局作用域中",
      "模板会在 setup 作用域内编译",
      "Vue 会把它们复制到 window 上",
      "`<script setup>` 会自动将其顶层绑定暴露给它自己的模板"
    ],
    "correctIndex": 1,
    "explanation": "SFC 编译器会把 setup 的顶层绑定暴露到模板作用域，因此 ref 和函数可以直接按名称引用。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "composition-api"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "下列哪一项不能作为模板表达式？",
    "options": [
      "`count + 1`",
      "`user.name.toUpperCase()`",
      "作为语句块的 `count++`",
      "`ok ? \"yes\" : \"no\"`"
    ],
    "correctIndex": 2,
    "explanation": "带 ++ 的赋值可以出现，但语句块无法产生插值所需的单个值；表达式会求值为一个结果。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Vue 如何处理 `{{ value }}` 中的 `null` 或 `undefined` 值？",
    "options": [
      "它打印出 \"undefined\" 这个词",
      "它渲染上一个值",
      "它抛出渲染错误",
      "它什么都不渲染（空文本）"
    ],
    "correctIndex": 3,
    "explanation": "空的插值会被规范化为空文本，因此缺失的可选值只会留下一个空文本节点。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Vue 模板中的指令是什么？",
    "options": [
      "以 `v-` 为前缀的特殊属性，当其值变化时应用响应式行为",
      "一个 CSS 选择器",
      "一个生命周期钩子",
      "一种组件 prop"
    ],
    "correctIndex": 0,
    "explanation": "指令会对其绑定的表达式和 DOM 元素作出反应，应用诸如绑定、条件渲染或自定义效果等行为。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "对于 `disabled` 这样的布尔属性，当 `v-bind` 的值为 `false` 时会怎样？",
    "options": [
      "它设置 disabled=\"false\"，元素仍然被禁用",
      "它移除或省略该属性",
      "它把属性设为字符串 \"false\"",
      "它把该属性收集到父元素上"
    ],
    "correctIndex": 1,
    "explanation": "布尔属性绑定在值为 false 时会被省略，这样元素不会仅因属性存在而被禁用。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "当 `v-on` 配合 `.prevent` 之类的修饰符使用时，它的值会得到什么？",
    "options": [
      "只是一个内联语句字符串",
      "一个布尔标志",
      "一个应用了修饰符行为的事件处理函数",
      "一个插槽"
    ],
    "correctIndex": 2,
    "explanation": "v-on 会包装处理函数，使 preventDefault 或 stopPropagation 等修饰符在提供的处理函数或表达式前后执行。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "event-handling"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "在 DOM 层面，`v-if` 与 `v-show` 有什么区别？",
    "options": [
      "v-if 切换 display；v-show 移除元素",
      "两者都不影响 DOM",
      "两者都会移除元素",
      "v-if 创建或移除元素；v-show 切换 display:none"
    ],
    "correctIndex": 3,
    "explanation": "v-if 是结构性的，会销毁并重建 DOM；而 v-show 始终渲染，只改变 display 样式。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "`v-for` 对它的宿主元素做了什么？",
    "options": [
      "按每个条目或源数据项重复渲染该元素（或其子树）一次",
      "带着一个列表 prop 只渲染一次",
      "列表为空时隐藏它",
      "按字母顺序对 DOM 排序"
    ],
    "correctIndex": 0,
    "explanation": "v-for 会为每个被迭代的值渲染一个元素副本，这就是条目移动时 key 标识很重要的原因。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-for"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "`v-model` 在表单元素上提供了什么？",
    "options": [
      "仅是外向内的单向绑定",
      "默认仅是双向绑定（value/input 加上修饰符）",
      "自动提交表单",
      "用于校验消息的插槽"
    ],
    "correctIndex": 1,
    "explanation": "v-model 通过元素的 value 和 input 事件让输入值与模型状态保持同步，修饰符则可以改变去除空格、解析和时机。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "forms"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "`v-else` 只能依赖什么？",
    "options": [
      "任意位置之前的任意元素",
      "仅一个计算属性",
      "紧挨在它前面的同级 v-if/v-else-if",
      "父组件的名称"
    ],
    "correctIndex": 2,
    "explanation": "v-else 属于同级链条，因此除空白和注释外，它必须紧跟在它所否定的条件分支之后。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "`v-once` 指令保证什么？",
    "options": [
      "元素再更新一次后便永久冻结",
      "它每秒运行一次",
      "它只在服务端挂载",
      "该子树只渲染一次并跳过后续更新"
    ],
    "correctIndex": 3,
    "explanation": "v-once 会缓存已渲染的子树，因此之后的响应式变更不会再重新渲染模板中的这一部分。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "`v-pre` 对元素及其子元素做了什么？",
    "options": [
      "跳过编译，让双大括号和指令保持为字面文本",
      "在服务端预渲染它们",
      "只阻止事件处理函数",
      "在挂载前隐藏该元素"
    ],
    "correctIndex": 0,
    "explanation": "v-pre 会让该子树退出模板编译，这对于记录 Vue 语法本身很有用。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Vue 什么时候从元素上移除 `v-cloak`？",
    "options": [
      "第一次点击之后",
      "组件挂载并接管 DOM 时",
      "从不移除；必须由 CSS 移除",
      "在服务端执行 renderToString 时"
    ],
    "correctIndex": 1,
    "explanation": "该属性的作用是隐藏挂载前未编译的标记；一旦应用挂载到该元素上，Vue 就会将其移除。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "lifecycle"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "响应式副作用运行期间，是什么注册了依赖？",
    "options": [
      "向属性写入",
      "调用名为 track 的函数",
      "读取被追踪的响应式属性（get 陷阱）",
      "挂载一个组件"
    ],
    "correctIndex": 2,
    "explanation": "Vue 3 的 Proxy 在 get 陷阱中记录读取，把当前活跃的副作用与该属性关联起来，之后的写入便能重新运行它。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "当响应式状态发生变化时，是什么触发了依赖它的副作用？",
    "options": [
      "再次读取该属性",
      "一个轮询定时器",
      "重建整个应用",
      "set 陷阱通知已订阅的副作用"
    ],
    "correctIndex": 3,
    "explanation": "通过 Proxy 的 set 陷阱进行的写入会通知被追踪的副作用，它们会根据刷新时机被排队或同步执行。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "为什么在普通脚本中解构 `const { n } = reactiveObj` 会失去响应性？",
    "options": [
      "解构出的值是脱离代理的普通值，而不是一次代理读取",
      "reactive 对象不能被解构",
      "Vue 禁止解构",
      "它只会失去第一个属性"
    ],
    "correctIndex": 0,
    "explanation": "响应性来自对代理的属性访问；除非用 toRefs/toRef 创建 ref，否则把值复制出来就会切断这种连接。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "toRefs"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "`toRaw(proxy)` 返回什么？",
    "options": [
      "一个深拷贝",
      "代理背后的原始目标对象",
      "一个只读副本",
      "一个包装该代理的 ref"
    ],
    "correctIndex": 1,
    "explanation": "toRaw 会把响应式代理解包为其底层目标对象，适用于身份比较，或把普通对象传给第三方库。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "`markRaw(obj)` 会阻止什么？",
    "options": [
      "该对象被用作 prop",
      "垃圾回收",
      "该对象变为响应式（其身份被标记为非响应式）",
      "服务端渲染"
    ],
    "correctIndex": 2,
    "explanation": "被标记为原始的对象永远不会被转换成响应式代理，这对大型不可变数据或第三方类实例很方便。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "performance"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "在 Vue 的系统中，响应式副作用是什么？",
    "options": [
      "任意 DOM 事件监听器",
      "一个无法重新运行的计算属性读取器",
      "仅是一个生命周期钩子",
      "一个函数，其响应式读取会被追踪，并在依赖变化时重新运行"
    ],
    "correctIndex": 3,
    "explanation": "副作用（渲染、watchEffect、computed 内部实现）在运行时会收集依赖，当这些读取发生变化时会再次被调度。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "为什么组件卸载时其副作用必须停止？",
    "options": [
      "防止过期的副作用更新已销毁的树并泄漏订阅",
      "Vue 会自动永久保留它们以便复用",
      "停止会破坏下一次挂载",
      "副作用无法被停止"
    ],
    "correctIndex": 0,
    "explanation": "组件作用域的副作用会在卸载时被清理，这样它们就不会继续对已移除的 DOM 触发，也不会占用内存。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "lifecycle"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "`effectScope` 把什么分组在一起？",
    "options": [
      "CSS 类",
      "在其运行期间创建的响应式副作用，以便统一销毁",
      "路由守卫",
      "模板插槽"
    ],
    "correctIndex": 1,
    "explanation": "副作用作用域是一个销毁边界：在 run() 内部创建的副作用都能通过一次 stop() 调用全部停止，例如用于在组件之外使用的组合式函数。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "当在任何副作用之外读取一个响应式属性时会发生什么？",
    "options": [
      "它注册一个全局依赖",
      "它创建一个计算属性",
      "不会追踪任何东西；只是返回该值",
      "它立即调度一次重新渲染"
    ],
    "correctIndex": 2,
    "explanation": "只有在副作用活跃时追踪才有意义；在副作用之外的普通读取只会返回当前值。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "为什么向响应式对象添加新属性会通知迭代过它的副作用？",
    "options": [
      "只有数组才能发出通知",
      "每次写入都会重新运行所有东西",
      "Vue 会轮询新的键",
      "迭代会追踪键集合，而添加操作会通知迭代依赖"
    ],
    "correctIndex": 3,
    "explanation": "迭代（for..in、Object.keys、展开运算符）会订阅对象的键集合，因此添加/删除操作会重新运行那些副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "对于由 `ref(0)` 创建的 ref，`isRef(value)` 返回什么？",
    "options": [
      "true",
      "false",
      "undefined",
      "原始值 0"
    ],
    "correctIndex": 0,
    "explanation": "isRef 检查对象上的 ref 标记，使通用辅助函数能统一处理 ref 和普通值。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "什么时候把相同的原始值赋给 ref 会触发副作用？",
    "options": [
      "总是，每次赋值都会",
      "当新值与旧值 Object.is 相等时从不触发",
      "仅在生产环境中",
      "仅对字符串"
    ],
    "correctIndex": 1,
    "explanation": "当值实际上没有变化（Object.is）时，ref 会抑制通知，避免不必要的副作用重跑。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "`triggerRef(someRef)` 做什么？",
    "options": [
      "解包该 ref",
      "销毁该 ref",
      "在不改变值的情况下手动通知依赖该 ref 的副作用",
      "将其转换为 reactive()"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef 强制发出通知，当嵌套变更需要在原地修改后手动告知时，它会与 shallowRef 搭配使用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "存储在响应式对象内部的 ref 是如何被解包的？",
    "options": [
      "它们保持为 ref，模板必须使用 .value",
      "它们变为只读",
      "只有第一个属性会被解包",
      "读取属性时会自动解包为它们的当前值"
    ],
    "correctIndex": 3,
    "explanation": "响应式代理在访问时会解包嵌套的 ref，因此 state.countRef 读出来是数字，而不是 ref 对象。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "当 ref 嵌套在模板中使用的普通（非响应式）对象里时会发生什么？",
    "options": [
      "它不会被解包；值就是 ref 对象本身",
      "它在任何地方都会被自动解包",
      "Vue 会抛出警告",
      "它变成计算属性"
    ],
    "correctIndex": 0,
    "explanation": "解包只发生在模板顶层的 ref 以及响应式对象内部的 ref 上；普通容器会原样保留 ref 对象。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "对于对象值，`shallowRef` 与 `ref` 相比有什么变化？",
    "options": [
      "它会深度转换嵌套对象",
      "只有顶层 .value 的替换会触发；嵌套变更不会",
      "它使值变为只读",
      "它禁用模板解包"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef 原样存储对象，因此响应性追踪的是 .value 本身的替换，而不是深层属性的读取。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "为什么 `arrayRef.value.push(x)` 能重新渲染针对该 ref 值的 v-for？",
    "options": [
      "push 替换了 .value",
      "v-for 会轮询数组",
      "ref 会深度转换数组，因此 push 会通知 length/迭代依赖",
      "push 会自动触发 nextTick"
    ],
    "correctIndex": 2,
    "explanation": "深度 ref 会把数组包装进响应式代理，因此变更方法会通知读取 length 或迭代过该数组的副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "v-for"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "在接受 `number | Ref<number>` 的辅助函数中，`unref(x)` 有什么用？",
    "options": [
      "它把普通值转换为 ref",
      "它克隆该值",
      "它触发该 ref",
      "对 ref 返回 x.value，否则返回 x 本身"
    ],
    "correctIndex": 3,
    "explanation": "unref 把 ref 或值形式的输入归一化为普通值，这就是为什么组合式函数可以接受两种形式而调用方无需关心。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "composables"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "在为一个之后会持有不同对象形状的 ref 添加类型注解时，TypeScript 代码应避免什么？",
    "options": [
      "让类型推断扩大为联合类型，然后赋值不兼容的形状",
      "使用泛型 `ref<Shape>(...)` 固定预期的类型",
      "使用 Ref<Shape> 作为 prop 类型",
      "为 setup 的返回类型添加注解"
    ],
    "correctIndex": 0,
    "explanation": "没有显式泛型时，推断可能会拓宽值类型，因此之后赋值预期形状时可能无法通过类型检查。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "composition-api"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "ref 能持有函数值而不被自动调用吗？",
    "options": [
      "不能，ref 会立即调用函数",
      "能，ref 会原样存储包括函数在内的任何值",
      "只有 shallowRef 可以",
      "函数必须被包装在 reactive 中"
    ],
    "correctIndex": 1,
    "explanation": "ref 是一个通用容器；函数值会被存储，只有显式调用（或像 toRef 这样的取值函数风格的 API）才会调用它。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "`reactive()` 能包装什么类型的值？",
    "options": [
      "任何原始值",
      "只有类实例",
      "一个对象或数组（非原始值）",
      "只有 ref"
    ],
    "correctIndex": 2,
    "explanation": "reactive 返回一个 Proxy，因此原始值无法被代理；对于单个原始值请使用 ref。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "响应式对象内部的嵌套对象什么时候会被转换成代理？",
    "options": [
      "在调用 reactive() 时对整个树立即转换",
      "从不；嵌套对象保持普通",
      "仅在服务端渲染时",
      "惰性地，在访问该嵌套属性时"
    ],
    "correctIndex": 3,
    "explanation": "嵌套转换是惰性的：通过代理读取该属性时才会包装它，因此未使用的分支没有任何开销。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "`isReactive(proxy)` 检查什么？",
    "options": [
      "某个值是否为响应式代理（排除被解包 ref 后的值）",
      "某个对象是否被深度冻结",
      "某个 ref 的值是否发生了变化",
      "某个组件是否已挂载"
    ],
    "correctIndex": 0,
    "explanation": "isReactive 用于识别响应式代理（包括被只读包装的代理），与用于 ref 容器的 isRef 不同。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "对一个已经是响应式的代理再次调用 `reactive()` 会返回什么？",
    "options": [
      "一个新的独立代理",
      "同一个代理",
      "一个只读代理",
      "原始目标"
    ],
    "correctIndex": 1,
    "explanation": "Vue 会按原始目标缓存代理，因此再次包装会返回同一个代理，身份比较保持稳定。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "`shallowReactive` 与 `reactive` 有何不同？",
    "options": [
      "它把 ref 转换为值",
      "顶层是只读的",
      "只有顶层属性是响应式的；嵌套对象是普通的",
      "它要求是数组"
    ],
    "correctIndex": 2,
    "explanation": "shallowReactive 只代理根对象，以牺牲深层响应性来换取处理大型嵌套不可变数据时的性能。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "performance"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "为什么 `reactive({ list: [1] }).list.push(2)` 会通知针对 list 的 v-for？",
    "options": [
      "push 被特殊处理以重新渲染",
      "push 替换了父对象",
      "Vue 通过轮询观察数组",
      "嵌套数组通过代理访问并变为响应式，因此 push 会发出通知"
    ],
    "correctIndex": 3,
    "explanation": "读取 .list 会返回一个响应式数组代理；随后变更方法会经过陷阱，通知迭代/length 相关的依赖。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "把原始值传给 `reactive(0)` 暴露了哪种容易出错的假设？",
    "options": [
      "reactive 期望一个对象；原始值会被返回/警告为不能用作代理目标",
      "reactive 会把它装箱为对象",
      "它只在测试中抛出异常",
      "它会自动创建一个 ref"
    ],
    "correctIndex": 0,
    "explanation": "代理需要一个对象作为目标，因此单个原始值的响应式状态应该改用 ref 来建模。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "较新的 `toReactive(obj)` 工具旨在提供什么？",
    "options": [
      "一个指向该对象的 ref",
      "为一个可能已经是 ref 的值或普通对象的对象提供响应式代理",
      "一个只读快照",
      "一个深拷贝"
    ],
    "correctIndex": 1,
    "explanation": "toReactive 把对象或 ref 输入归一化为响应式代理，使辅助函数能统一处理这两种形式。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "通过响应式代理执行 `delete state.key` 时会发生什么？",
    "options": [
      "不会有任何通知",
      "该键会在下次渲染时回来",
      "删除属性的依赖（has/迭代/读取副作用）会被通知",
      "只有数组支持 delete"
    ],
    "correctIndex": 2,
    "explanation": "deleteProperty 陷阱与 set 陷阱相对应，会通知读取过、检查过存在性或迭代过该键的副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "为什么存储在响应式状态中的类实例，其方法通过代理调用时必须仍然可用？",
    "options": [
      "方法会作为普通函数被复制",
      "类实例不能是响应式的",
      "Vue 在创建时绑定所有方法",
      "通过代理访问属性时，经由代理调用方法会保留 `this`"
    ],
    "correctIndex": 3,
    "explanation": "通过代理调用 instance.method() 会保持代理作为接收者，因此方法内部的读取/写入仍会被追踪。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "composition-api"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "计算属性的取值函数第一次在什么时候求值？",
    "options": [
      "首次读取时惰性求值，之后缓存直到依赖发生变化",
      "创建时立即求值，始终如此",
      "仅在服务端渲染期间",
      "每次 nextTick 时都会执行，不论是否读取"
    ],
    "correctIndex": 0,
    "explanation": "计算值是惰性的：取值函数在首次访问时运行，结果会被缓存，直到某个被追踪的依赖使其失效。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "计算属性的取值函数应避免做什么？",
    "options": [
      "读取 ref",
      "产生副作用，例如修改状态或执行异步操作",
      "返回原始值",
      "在模板中被读取"
    ],
    "correctIndex": 1,
    "explanation": "计算属性的取值函数必须是纯粹的派生逻辑；副作用应放在侦听器中，而异步操作无法作为同步值被缓存。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "当你给只读的计算属性（仅有取值函数）赋值时会发生什么？",
    "options": [
      "它会静默地写入源数据",
      "它会被转换为可写",
      "它会在开发模式下发出警告，且对源数据没有任何影响",
      "它在生产模式下抛出异常"
    ],
    "correctIndex": 2,
    "explanation": "仅有取值函数的计算属性没有设置函数，因此赋值是一个空操作，只会给出开发警告，而不会更新源数据。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "计算属性会如何应对它已不再读取的依赖（条件分支）？",
    "options": [
      "它会永久保留过时的依赖",
      "它会永久缓存旧结果",
      "它会退订所有来源",
      "每次运行都会重新收集依赖，因此不再被读取的分支不会再使其失效"
    ],
    "correctIndex": 3,
    "explanation": "每次求值都会重新追踪读取，因此分支切换后，对此刻已不再读取的源数据的更改不会再使计算属性失效。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "在模板中为一段开销很大的派生字符串，为什么用方法不如用计算属性？",
    "options": [
      "计算属性会缓存直到依赖变化；而方法在每次渲染时都会重新运行",
      "方法不能在模板中使用",
      "计算属性只在服务端运行",
      "方法不能接受参数"
    ],
    "correctIndex": 0,
    "explanation": "方法在每次渲染调用时都会执行，而计算属性会缓存结果，仅在某个被追踪的依赖变化后才重新计算。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "可写计算属性的设置函数通常做什么？",
    "options": [
      "返回一个 Promise",
      "根据赋入的值修改底层的源 ref",
      "创建一个新组件",
      "把计算属性标记为只读"
    ],
    "correctIndex": 1,
    "explanation": "双向计算属性模式利用设置函数把一次赋值转换回对源状态的写入，从而保持单一的数据来源。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "计算属性可以依赖另一个计算属性吗？",
    "options": [
      "不可以，只能依赖 ref",
      "只有在两者之间放一个侦听器才行",
      "可以；当基础源变化时，失效会沿链条传递",
      "仅在服务端可以"
    ],
    "correctIndex": 2,
    "explanation": "计算属性本身也是可追踪的 ref，因此当上游值变化时，依赖它的计算属性会被间接地置为失效。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "当一个计算属性返回一个新对象，且依赖没有变化时，重复读取得到的是什么身份？",
    "options": [
      "每次读取都是新对象",
      "源对象",
      "undefined",
      "在依赖变化之前，始终是同一个缓存对象"
    ],
    "correctIndex": 3,
    "explanation": "在失效之前，缓存返回的是同一个对象引用，这对下游副作用中的 === 比较很重要。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Vue 如何在计算属性再次被读取之前就知道它已脏？",
    "options": [
      "依赖变化会把它标记为脏并通知其依赖者；重新计算发生在下一次读取时",
      "它会轮询依赖",
      "它在写入时立即重新计算",
      "它由模板重新创建"
    ],
    "correctIndex": 0,
    "explanation": "失效是推送式的（打脏标记），而求值保持惰性，从而把及时通知与按需计算结合起来。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "哪种用例更适合用计算属性而不是 watch？",
    "options": [
      "路由变化后获取数据",
      "根据当前购物车状态派生出一个用于展示的格式化总额",
      "对搜索输入做防抖",
      "把每次按键记录到分析服务"
    ],
    "correctIndex": 1,
    "explanation": "计算属性从状态派生出同步值；侦听器则用于副作用，例如获取数据、记录日志或防抖操作。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "使用 `watch([a, b], cb)` 时，cb 的取值参数是什么样子？",
    "options": [
      "只有 b 的新值",
      "一个合并后的对象",
      "按源顺序排列的新值数组和旧值数组",
      "组件实例"
    ],
    "correctIndex": 2,
    "explanation": "多源侦听会传入对齐的数组，使回调能按位置比较每个源的旧值与新值。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "`watch(...)` 返回的句柄在被调用时会做什么？",
    "options": [
      "暂停一个更新周期",
      "仅刷新它自己的待处理任务",
      "立即重新启动它",
      "停止该侦听器，使其回调不再运行"
    ],
    "correctIndex": 3,
    "explanation": "watch 返回一个停止句柄；调用它会解除该副作用，这是组件生命周期之外手动清理侦听器的标准做法。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "对于单个原始类型字段，为什么更推荐 `watch(() => state.count, cb)` 而不是 `watch(state, cb)`？",
    "options": [
      "取值函数源只追踪对 count 的读取，因此无关的深层修改不会触发 cb，除非设置 deep:true",
      "watch(state) 对对象会抛出异常",
      "取值函数会绕过响应式",
      "watch(state) 已被废弃"
    ],
    "correctIndex": 0,
    "explanation": "侦听响应式对象本身意味着深度侦听；而取值函数会把追踪收窄到实际读取的那个属性。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "watch 上的 `flush: \"post\"` 会带来什么变化？",
    "options": [
      "回调在渲染副作用读取新值之前运行",
      "回调在组件更新之后运行（渲染之后）",
      "侦听器变为同步",
      "回调被防抖 200ms"
    ],
    "correctIndex": 1,
    "explanation": "后置刷新的侦听器在 DOM 更新之后运行，因此在回调中读取 DOM 能看到新的渲染输出。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "什么时候应当选择 `watchEffect` 而不是 `watch`？",
    "options": [
      "当需要显式拿到旧值/新值时",
      "当按名称侦听某个路由参数时",
      "当依赖是动态的、且只关心副作用函数体时",
      "当源是一个字符串键时"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect 会自动追踪副作用函数所读取的一切，且不需要显式的旧值，适合依赖集合动态变化的场景。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "watchEffect"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "在 setup 阶段，`watchEffect` 与不带 immediate 的 `watch` 有何不同？",
    "options": [
      "两者完全相同",
      "watchEffect 在依赖变化前从不运行",
      "watch 默认立即运行",
      "watchEffect 立即运行；普通 watch 则等待变化"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect 会立刻执行一次函数以收集依赖，而 watch 除非设置 immediate:true，否则只在之后源发生变化时才触发。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "watchEffect"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "当侦听器上一次运行通过 onCleanup 注册了清理时，它的异步任务会怎样？",
    "options": [
      "清理会在下一次回调调用之前运行",
      "清理只在卸载时运行",
      "异步回调会忽略清理",
      "清理会取消该组件"
    ],
    "correctIndex": 0,
    "explanation": "onCleanup 会在侦听器重新运行之前（以及停止时）执行，从而可以中止进行中的请求或清除定时器。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "`watch(() => state.obj, cb, { deep: true })` 会为该对象收到一个真正全新的旧值吗？",
    "options": [
      "是的，是快照克隆",
      "不会；由于对象是原地修改的，新值和旧值是同一个对象引用",
      "旧值是父组件",
      "在第二次变化之前旧值是 undefined"
    ],
    "correctIndex": 1,
    "explanation": "深度侦听观察的是同一个对象的修改，因此旧值和当前值是同一个引用，要做快照比较就需要手动克隆。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "侦听器句柄上的 `pause()`/`resume()`（较新的 Vue）会影响什么？",
    "options": [
      "恢复会用陈旧的值强制立即执行一次回调",
      "暂停会删除源 ref",
      "暂停会中止回调触发，直到恢复；暂停期间排队的变更不会被投递",
      "两者在组合式 API 中都不存在"
    ],
    "correctIndex": 2,
    "explanation": "侦听器句柄可以暂停和恢复追踪的投递，在较大的事务期间暂时忽略变化时很有用。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "如果侦听器的回调写入了它自己的源，为什么会造成无限循环？",
    "options": [
      "Vue 禁止在侦听器中写入",
      "源的取值函数被重写",
      "侦听器在单独的线程中运行",
      "写入会再次触发侦听器，于是又写入一次"
    ],
    "correctIndex": 3,
    "explanation": "修改自身被侦听源的回调会把自身再次调度，因此需要加守卫或改用不同的源才能收敛。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "像 `onMounted` 这样的生命周期组合式函数必须在哪种作用域中调用，才能注册到组件上？",
    "options": [
      "在 setup 期间同步调用（或其他生命周期/副作用上下文中）",
      "在 setup 之后的异步回调中",
      "从点击处理器稍后调用的任意函数总是有效",
      "仅在模板内部"
    ],
    "correctIndex": 0,
    "explanation": "注册需要在 setup 期间有当前实例处于活动状态；在事件中稍后调用 onMounted 会丢失实例上下文。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "首次挂载时，onMounted 调用的父子顺序是怎样的？",
    "options": [
      "父组件先，然后子组件",
      "子组件在父组件的 onMounted 运行之前完成挂载",
      "只有根组件会运行 onMounted",
      "每次渲染顺序随机"
    ],
    "correctIndex": 1,
    "explanation": "子组件先完成挂载，因此父组件的 onMounted 看到的是已经完全挂载到 DOM 中的子树。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "相对于 DOM 打补丁，`onBeforeUpdate` 在什么时候运行？",
    "options": [
      "打补丁之后，用于读取新的 DOM",
      "仅在卸载时",
      "在 DOM 被打补丁之前，此时它仍显示旧的输出",
      "仅在 SSR 期间"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUpdate 在重新渲染被触发时、但 Vue 对 DOM 打补丁之前触发，因此此时 DOM 仍反映之前的状态。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "`onUpdated` 在什么时候运行？",
    "options": [
      "数据变化之后、重新渲染之前",
      "组件被移除之后",
      "仅在 setup 期间",
      "组件重新渲染并完成 DOM 打补丁之后"
    ],
    "correctIndex": 3,
    "explanation": "onUpdated 在打补丁之后运行，适合在更新应用之后进行 DOM 测量。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "仅在开发环境可用的 `onRenderTracked` 和 `onRenderTriggered` 钩子会报告什么？",
    "options": [
      "一次渲染收集了哪些响应式依赖 / 哪个依赖触发了重新渲染",
      "服务端耗时",
      "路由变化",
      "CSS 类变化"
    ],
    "correctIndex": 0,
    "explanation": "这些调试钩子会暴露渲染副作用的依赖追踪与触发事件，有助于解释组件为何重新渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "devtools"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "在 setup 中调用的组合式函数里注册的生命周期钩子会怎样？",
    "options": [
      "它们会被忽略",
      "它们会附加到调用它的组件实例上",
      "它们需要手动注册",
      "它们只在服务端运行"
    ],
    "correctIndex": 1,
    "explanation": "由于该组合式函数在 setup 中同步运行，它注册的钩子会像直接调用一样绑定到同一个当前实例。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "`onUnmounted` 能保证什么，而 `onBeforeUnmount` 不能？",
    "options": [
      "组件的 DOM 仍然存在",
      "props 仍可修改",
      "DOM 已被移除，且该实例已停止观察其子树",
      "副作用仍可被重新创建"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount 在 DOM 仍存在时运行；onUnmounted 在拆除之后运行，是执行最终清理副作用的最后时机。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "errorCaptured 返回 `false` 会如何改变错误的传播？",
    "options": [
      "它会重试渲染",
      "它会自动挂载一个后备组件",
      "它会记录两次日志",
      "它会阻止错误继续向更上层的祖先传播"
    ],
    "correctIndex": 3,
    "explanation": "返回 false 会在处理完之后中止向上传播，因此更高层的祖先不会重复处理同一个错误。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "从时机上看，组合式 API 中哪个钩子对应选项式 API 的 `created`？",
    "options": [
      "setup 本身取代了 beforeCreate/created 运行",
      "onMounted",
      "onBeforeUnmount",
      "onUpdated"
    ],
    "correctIndex": 0,
    "explanation": "setup() 在渲染上下文准备好之前执行，占据的正是 beforeCreate/created 合并起来的那个早期阶段。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composition-api"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "为什么要避免在 setup() 中访问 DOM？",
    "options": [
      "在 setup 中访问 DOM 是被禁止的",
      "组件自身的 DOM 在 setup 期间尚不存在；应等待 onMounted，或在挂载后使用模板 ref",
      "setup 只在服务端运行",
      "不能在 setup 中声明 ref"
    ],
    "correctIndex": 1,
    "explanation": "setup 在渲染之前执行，因此元素 ref 仍然是 null；依赖 DOM 的工作应放在 onMounted 中。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ref"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "对于对象/数组类型的 prop 默认值，哪种写法可以避免多个实例共享同一个可变默认值？",
    "options": [
      "`default: {}`",
      "`default: []`",
      "工厂函数 `default: () => ({})`",
      "不设默认值；直接修改 prop"
    ],
    "correctIndex": 2,
    "explanation": "工厂函数会针对每个实例运行，因此每个子组件都得到自己的对象/数组，而不是共享同一个字面量默认值。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "开发环境中，prop 校验器返回 false 时会发生什么？",
    "options": [
      "Vue 抛出异常并卸载组件",
      "父组件自动重新渲染",
      "prop 被强制转换为 undefined",
      "控制台发出警告说明校验失败；渲染继续进行"
    ],
    "correctIndex": 3,
    "explanation": "校验器是开发期诊断手段：无效值只会发出警告，但仍会传给子组件，因此它们不是运行时防护。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "驼峰式的 prop `maxCount` 在模板中如何传递？",
    "options": [
      "在模板中使用 `max-count`（短横线式）",
      "模板中必须使用 `maxCount`",
      "`MAXCOUNT`",
      "无法直接传递，只能通过 v-bind 对象"
    ],
    "correctIndex": 0,
    "explanation": "HTML 属性名不区分大小写，因此模板使用短横线式，而 Vue 会将其映射到驼峰式的声明。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "同时声明了 `required: true` 和 `default` 的 prop 有什么特殊之处？",
    "options": [
      "默认值生效，required 在所有构建中都被忽略",
      "未传入值时 required 会在开发环境警告；不要依赖默认值来消除该警告",
      "它会变为可选",
      "它必须是工厂函数"
    ],
    "correctIndex": 1,
    "explanation": "required 表示父组件必须传入该值；default 主要对可选 prop 有意义，而缺失必需 prop 时开发环境会发出警告。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "组件上的 `inheritAttrs: false` 会改变什么？",
    "options": [
      "props 不再流动",
      "插槽被禁用",
      "透传属性不再应用到根元素，而是可以通过 $attrs 获取",
      "事件在模板中不再冒泡"
    ],
    "correctIndex": 2,
    "explanation": "禁用继承后，组件可以把 $attrs（以及监听器）手动放到内部元素上，而不是根元素上。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "在 Vue 3.5 的解构 props（`const { count = 0 } = defineProps(...)`）中，关于更新哪项说法正确？",
    "options": [
      "解构出的值在 setup 时被冻结",
      "默认值只在服务端生效",
      "它们会变成需要 .value 的 ref",
      "它们仍会随父组件的更新而保持响应式；本地重新赋值并不是更新 prop 的途径"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3.5 的解构通过编译器转换保留响应式；修改 prop 仍然需要父组件传入新值（或触发事件）。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "composition-api"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "子组件请求修改 prop 的推荐方式是什么？",
    "options": [
      "触发更新事件，让父组件持有新值",
      "深度修改 prop 对象",
      "直接给 prop 赋值",
      "通过 DOM 查询调用父组件方法"
    ],
    "correctIndex": 0,
    "explanation": "props 是单向数据流；父组件响应事件来更新自身状态，从而让数据的唯一来源始终留在父组件中。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "emits"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "父组件如何在模板中一次性传入多个 props？",
    "options": [
      "只能用 `v-bind:props=\"obj\"`",
      "`v-bind=\"propsObject\"` 会把属性展开到组件上",
      "只能通过命名插槽",
      "在 class 中逐一列出"
    ],
    "correctIndex": 1,
    "explanation": "带对象的 v-bind 会把每个键作为属性/prop 展开，并在大小写规范化后匹配已声明的 prop 名称。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "directives"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "`type: Number` 对静态传入的 `count=\"5\"` 会执行怎样的类型检查？",
    "options": [
      "会把它解析为数字",
      "会拒绝渲染",
      "静态属性都是字符串；数字类型的 prop 需要绑定值，如 `:count=\"5\"`",
      "仅在生产环境进行强制转换"
    ],
    "correctIndex": 2,
    "explanation": "普通属性以字符串形式传入；数字类型的 prop 需要绑定，这样表达式的值才能保留数字类型。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "prop 校验器会在生产构建中运行吗？",
    "options": [
      "会，失败时总是抛出异常",
      "仅在服务端运行",
      "仅对必需 prop 运行",
      "不会，校验警告/类型检查只是开发期诊断"
    ],
    "correctIndex": 3,
    "explanation": "prop 校验是开发辅助手段，会在生产构建中被剥离，因此运行时代码不能依赖它来保证正确性。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "performance"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "在 `defineEmits([...])` 中声明事件，对监听器还有什么额外作用？",
    "options": [
      "已声明的事件会从透传属性中移除，并且在 TS 中可用作带类型的 emit/可调用签名",
      "它们会透传到根元素",
      "它们会变成 props",
      "它们会自动去抖"
    ],
    "correctIndex": 0,
    "explanation": "声明会保留这些事件名：父组件的监听器绑定到 emit 而不是透传，同时 TypeScript 可以为载荷标注类型。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "与原生 DOM 事件相比，父组件如何接收组件的自定义事件？",
    "options": [
      "同样通过 DOM 冒泡",
      "自定义事件不冒泡；父组件直接在组件标签上监听",
      "它们会先冒泡到 window",
      "必须用 v-once 声明"
    ],
    "correctIndex": 1,
    "explanation": "组件事件是组件与父组件之间的直接通信，不同于在 DOM 树中传播的原生事件。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "使用 `defineEmits<{...}>()` 或对象式校验器时，哪种形式会在开发环境校验 emit 载荷？",
    "options": [
      "校验器必须返回载荷",
      "任何载荷都会被静默接受",
      "载荷类型不匹配时开发环境会警告；对象形式的校验器返回布尔值",
      "载荷会被克隆以符合类型"
    ],
    "correctIndex": 2,
    "explanation": "emit 校验器与 prop 校验器类似：无效载荷只在开发环境警告，生产环境既不强制也不转换。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "`emit(\"update:modelValue\", v)` 按惯例与什么配对使用？",
    "options": [
      "名为 update 的布尔 prop",
      "名为 update 的插槽",
      "仅原生 input 事件监听器",
      "通过组件上的 v-model 绑定的 `modelValue` prop"
    ],
    "correctIndex": 3,
    "explanation": "update:<prop> 惯例是 v-model 的另一半：子组件请求新值，父组件负责赋值。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "组件可以触发未在 emits 中声明的事件吗？",
    "options": [
      "运行时可以；开发环境会警告该事件未声明",
      "不可以，emit 会抛出异常",
      "仅能在服务端",
      "仅当父组件使用 v-model 时"
    ],
    "correctIndex": 0,
    "explanation": "未声明的事件仍会触发，但会产生开发警告，因为声明正是移除透传并记录契约的方式。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "父组件如何带修饰符监听组件事件，例如 `@save.once`？",
    "options": [
      "组件监听器上不存在修饰符",
      "像 .once/.prevent 这类事件修饰符同样适用于组件监听器（在有意义时）",
      "需要原生包裹元素",
      "这是无效语法"
    ],
    "correctIndex": 1,
    "explanation": "v-on 修饰符在组件监听器上同样有效，因此 .once 可以让对自定义事件的订阅只执行一次。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "`defineEmits` 在 `<script setup>` 中无参调用时返回什么？",
    "options": [
      "props 对象",
      "undefined",
      "接受任意事件的 emit 代理函数",
      "组件实例"
    ],
    "correctIndex": 2,
    "explanation": "不带声明的 defineEmits() 返回一个宽松的 emit 函数；声明只是增加文档、透传处理和类型安全。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "composition-api"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "在选项式 API 中，`this.$emit` 在哪里可用，作用是什么？",
    "options": [
      "仅在模板中",
      "它返回新的 prop 值",
      "仅用于原生 DOM 事件",
      "在组件方法/生命周期内，向父组件触发已声明的自定义事件"
    ],
    "correctIndex": 3,
    "explanation": "$emit 是实例上的选项式 API 事件触发器，与 setup 中的 emit 函数相对应。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "options-api"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "为什么子组件要触发一个完整的对象载荷，而不是多个位置参数？",
    "options": [
      "单个对象载荷能记录字段，并且在新增字段时依然可用",
      "emit 在语义上只支持一个参数（多余参数虽可行但不自然）",
      "对象始终是响应式的",
      "Vue 会自动克隆载荷"
    ],
    "correctIndex": 0,
    "explanation": "一个描述性的载荷对象让事件契约保持可读、可扩展，而无需按位置改动调用点。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "如果父组件在组件上声明了 `@save`，但该事件并未声明，会发生什么？",
    "options": [
      "监听器透传到根元素，并通过 DOM 再次收到 emit",
      "它会被当作根元素上的原生透传监听器，而不是组件事件处理器",
      "Vue 会注册两次",
      "它会变成 prop"
    ],
    "correctIndex": 1,
    "explanation": "由于未声明，该监听器不会被保留为组件事件，因此会作为普通透传监听器落到根元素上。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "子组件模板为 <slot name=\"footer\">Default footer</slot><slot>Body fallback</slot>。父组件只提供普通内容 \"Hello\"，且没有 #footer。会渲染出什么？",
    "options": [
      "Hello 加上 Default footer",
      "仅 Default footer",
      "默认出口中的 Hello，加上空的命名出口中的 Default footer",
      "错误：命名插槽没有内容"
    ],
    "correctIndex": 2,
    "explanation": "普通内容会填充默认出口；由于没有提供 #footer，名为 footer 的出口会回退到它自己的 Default footer 文本。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "当父组件没有提供 footer 时，`<slot name=\"footer\">Fallback</slot>` 会渲染什么？",
    "options": [
      "什么都不渲染（空）",
      "构建错误",
      "父组件的默认插槽",
      "Fallback，因为插槽的子节点就是后备内容"
    ],
    "correctIndex": 3,
    "explanation": "插槽元素的子节点就是它的后备内容，仅在父组件未为该插槽提供内容时使用。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "作用域插槽从子组件向父组件内容传递什么？",
    "options": [
      "绑定在 `<slot>` 元素上的插槽 props，作为默认插槽的参数被接收",
      "子组件实例",
      "仅 DOM 节点",
      "父组件的 props"
    ],
    "correctIndex": 0,
    "explanation": "`<slot :item=\"...\">` 上的绑定会成为父组件插槽函数/内容所接收参数的属性。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "插槽内容（由父组件提供）在什么作用域中编译？",
    "options": [
      "子组件作用域，使用子组件数据",
      "父组件作用域，可使用父组件数据",
      "全局作用域",
      "仅在作用域插槽 props 作用域中"
    ],
    "correctIndex": 1,
    "explanation": "插槽内容在父组件书写的位置编写和求值，因此它能看到父组件状态以及任何作用域插槽 props。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "在组件内的普通元素上使用 `v-slot`（与在模板上相比）会怎样？",
    "options": [
      "它会被忽略",
      "它会创建 teleport",
      "它只在 `<template>` 上有效（或直接用在组件上以指定其默认插槽）",
      "它会绑定 class"
    ],
    "correctIndex": 2,
    "explanation": "插槽指令应放在 template 元素上（或直接放在组件上以指定默认插槽），因为插槽是内容片段，而不是 DOM 元素。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "directives"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "子组件如何把同一个默认插槽内容渲染两次？",
    "options": [
      "通过对出口使用 teleport",
      "插槽只渲染一次；在插槽上用 v-for 复制是不可能的",
      "通过使用 v-html",
      "写出两个 `<slot />` 出口"
    ],
    "correctIndex": 3,
    "explanation": "每个出口都会独立渲染所提供的内容，因此两个出口会复制内容（各自拥有实例/副作用）。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "`name` prop 在 `<slot>` 上默认是什么？",
    "options": [
      "\"default\"",
      "\"content\"",
      "组件名",
      "没有名字意味着只有后备内容"
    ],
    "correctIndex": 0,
    "explanation": "未命名的插槽就是默认插槽，组件的普通子内容会填充它。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "在单文件组件中，带类型的作用域插槽内容如何与 TypeScript 配合？",
    "options": [
      "父组件无法为插槽 props 标注类型",
      "`defineSlots<{ item(props: { id: number }): any }>()` 为插槽接收的 props 标注类型",
      "插槽在运行时忽略类型，仅在开发环境编译",
      "插槽 props 必须声明为 props"
    ],
    "correctIndex": 1,
    "explanation": "defineSlots 声明每个插槽的 props 签名，从而依据子组件传入的内容对父组件插槽内容进行类型检查。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "sfc"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "后备插槽内容何时会被求值/渲染为 DOM？",
    "options": [
      "始终渲染，只是隐藏在所提供内容之后",
      "仅在服务端",
      "仅当没有为该插槽提供内容时",
      "仅在 devtools 中"
    ],
    "correctIndex": 2,
    "explanation": "没有提供内容时，后备内容会代替所提供内容渲染；当内容存在时，后备子树不会被使用。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "插槽内容可以包含另一个带有自己插槽的组件吗？",
    "options": [
      "不可以，插槽只能是文本",
      "只能嵌套一层",
      "只能包含原生元素",
      "可以，插槽内容就是普通的父模板内容，可以嵌套组件/插槽"
    ],
    "correctIndex": 3,
    "explanation": "因为插槽内容存在于父模板中，所以它可以包含任意组件、指令和嵌套插槽。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "与 props 相比，provide/inject 的主要用途是什么？",
    "options": [
      "沿组件树向下进行依赖注入，无需通过中间层逐级透传 props",
      "在所有地方取代 props",
      " 为后代元素设置样式",
      "服务端渲染状态"
    ],
    "correctIndex": 0,
    "explanation": "provide/inject 让祖先组件直接把值提供给深层后代组件，避免通过每一个中间组件转发 props。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "被注入的数据默认是响应式的吗？",
    "options": [
      "始终是快照",
      "仅当提供的值是响应式的（ref/reactive）时才是；普通值保持静态",
      "inject 会让一切变成响应式",
      "只有对象才是响应式的"
    ],
    "correctIndex": 1,
    "explanation": "注入会原样传递值；响应性来自提供一个 ref/reactive 对象，由后代组件读取它。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "当 `inject(key)` 找不到提供者且没有给出默认值时会怎样？",
    "options": [
      "它会搜索 window",
      "它总是在运行时抛出错误",
      "它返回 undefined，并在开发环境给出警告",
      "它返回组件自身"
    ],
    "correctIndex": 2,
    "explanation": "缺失的注入会解析为 undefined（并附带开发警告），因此传入默认参数或确保存在提供者才是安全的做法。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "为什么提供者可能通过 provide 传入一个只读的 ref？",
    "options": [
      "让后代组件悄悄修改共享状态",
      "ref 无法用其他方式提供",
      "inject 要求只读",
      "对外暴露可读的共享状态，同时把写入保留在提供者中"
    ],
    "correctIndex": 3,
    "explanation": "提供只读视图既能把实时更新共享给后代组件，又能让拥有它的祖先组件保持唯一的写入者。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "readonly"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "inject 的解析从哪里开始？",
    "options": [
      "从最近提供该键的祖先组件开始（包括自身吗？不——只查祖先）",
      "window/全局",
      "仅根应用",
      "组件的父级 props"
    ],
    "correctIndex": 0,
    "explanation": "查找会沿祖先链向上走，并使用最近的那个提供者，这就是为什么更近的 provide 会遮蔽更远的 provide。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "一个组件能在同一次 setup 中注入自己提供的值吗？",
    "options": [
      "能，它会找到自己",
      "不能；inject 从祖先解析，因此同一组件内对同一个键的 provide/inject 不会自注入",
      "仅在使用 Symbol 键时",
      "仅在选项式 API 中"
    ],
    "correctIndex": 1,
    "explanation": "provide 是为后代组件注册的；提供者自身的 inject 会向上查找，因而会错过自己的注册。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "比许多后代组件直接修改被注入的普通对象更安全的做法是什么？",
    "options": [
      "使用 DOM 事件",
      "在所有地方注入同一个对象并随意修改",
      "提供一个响应式对象再加上显式的更新函数",
      "每次渲染都提供新对象"
    ],
    "correctIndex": 2,
    "explanation": "把状态与修改操作（或只读状态）一起提供，可以让变更集中且可追踪。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "应用级别的 provide 等价物叫什么？",
    "options": [
      "defineProvide",
      "app.inject(...)",
      "app.use(key)",
      "app.provide(key, value)"
    ],
    "correctIndex": 3,
    "explanation": "app.provide 注册的值可供应用中的每个组件使用，机制与组件级 provide 相同，只是作用域在应用级别。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "在库中为什么用 Symbol 键配合 provide/inject？",
    "options": [
      "它们能避免与用户键冲突，也不会被意外转成字符串",
      "Symbol 更快",
      "Vue 要求使用 Symbol",
      "字符串不能作为注入键"
    ],
    "correctIndex": 0,
    "explanation": "唯一的 Symbol 保证库的注入键不会与应用中同名的字符串键冲突。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "inject 能在不是提供者后代的组件（兄弟子树）中工作吗？",
    "options": [
      "能，provide 是全局的",
      "不能，解析只会沿注入组件的祖先链向上查找",
      "仅当键是 Symbol 时",
      "仅在挂载之后"
    ],
    "correctIndex": 1,
    "explanation": "注入遵循组件祖先链，因此兄弟子树之间看不到彼此的 provide。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "组合式函数通常遵循什么命名约定？",
    "options": [
      "任意名称；约定与行为无关",
      "`withX` 后缀",
      "`useX` 前缀，例如 `useCounter()`",
      "只用 `getX`"
    ],
    "correctIndex": 2,
    "explanation": "use* 前缀表示一个在 setup 作用域内、有状态的辅助函数，这是社区约定，不过 Vue 并不强制要求该名称。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "组合式函数应该返回什么，才能把它的状态暴露给组件？",
    "options": [
      "只返回复制出来的普通值",
      "组件实例",
      "渲染后的字符串",
      "ref/reactive 对象（以及函数），这样调用者的模板才能保持响应式"
    ],
    "correctIndex": 3,
    "explanation": "返回 ref 能让解包与追踪在调用者中保持完整；若返回解引用后的普通值，它们就会被冻结。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "组合式函数什么时候算有状态，什么时候算工具函数？",
    "options": [
      "有状态的组合式函数在每次调用时封装响应式状态；工具函数大多是纯函数",
      "有状态意味着把数据存进 localStorage",
      "工具型组合式函数必须是异步的",
      "Vue 中并没有这种区分"
    ],
    "correctIndex": 0,
    "explanation": "有状态的组合式函数每次调用都会创建自己的 ref，而工具型组合式函数只封装逻辑，并不持有每次调用共享的状态。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "接受 `MaybeRefOrGetter` 参数能让组合式函数做什么？",
    "options": [
      "只接受普通值",
      "接受值、ref 或 getter，并用 toValue() 归一化，从而让调用方保持响应式",
      "跳过 TypeScript",
      "避免使用 props"
    ],
    "correctIndex": 1,
    "explanation": "MaybeRefOrGetter 类型的输入让调用方可以传入响应式来源（由 props 派生出的 getter），组合式函数再通过 toValue 以响应式的方式读取它们。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "reactivity"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "为什么组合式函数中的异步工作要处理清理和过期响应？",
    "options": [
      "Vue 会自动取消 Promise",
      "Promise 不能在 setup 中使用",
      "若不清理，快速调用产生的乱序响应可能覆盖较新的状态",
      "清理只针对定时器"
    ],
    "correctIndex": 2,
    "explanation": "组合式函数的副作用会随输入变化而重新运行，因此中止或忽略过期的请求结果可以防止旧数据胜出。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "一个组合式函数能被许多组件使用并共享同一个状态实例吗？",
    "options": [
      "只有借助 Pinia 才行",
      "不能，每次调用都会克隆模块状态",
      "只能通过 provide/inject",
      "可以，只要 ref 在函数外的模块作用域中创建"
    ],
    "correctIndex": 3,
    "explanation": "组合式函数文件里模块作用域的 ref 会在多次调用间共享，而在函数体内创建的 ref 则属于每个调用者。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "provide-inject"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "调用基于 inject 的组合式函数的推荐位置是哪里？",
    "options": [
      "在使用它的组件执行 setup 时",
      "任何地方，包括定时器回调中",
      "在模板表达式中",
      "仅在路由守卫中"
    ],
    "correctIndex": 0,
    "explanation": "与其他依赖生命周期的组合式函数一样，inject 是针对当前实例解析的，因此必须在 setup 期间调用。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "provide-inject"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "名为 `useMouse` 的组合式函数通常如何把位置暴露给多个组件？",
    "options": [
      "所有调用自动共享同一个监听器",
      "每次调用各自追踪自己的监听器，除非状态在模块级共享",
      "它写入 window 全局变量",
      "它需要逐层透传 props"
    ],
    "correctIndex": 1,
    "explanation": "按调用创建的 ref/监听器会让组件彼此隔离；只有当组合式函数有意把状态放在函数外部时才会共享。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "组合式函数在 onMounted 中添加的事件监听器应该怎么处理？",
    "options": [
      "永远保留它们",
      "每次渲染都重新添加",
      "在 onUnmounted 中移除它们，避免组件销毁后泄漏",
      "把它们存到 document 上"
    ],
    "correctIndex": 2,
    "explanation": "生命周期上的对称处理（在 onMounted 中添加、在 onUnmounted 中移除）可以避免已销毁组件实例留下孤立监听器。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "哪种方式能让组合式函数的选项保持响应式，而不是只取一次快照？",
    "options": [
      "在调用方对响应式选项对象进行解构",
      "通过 localStorage 传递选项",
      "在调用时用展开运算符复制选项",
      "接受选项的 getter/ref，并在副作用内部通过 toValue() 读取"
    ],
    "correctIndex": 3,
    "explanation": "在 watch/computed 内部通过 ref/getter 读取选项，可以让组合式函数在调用方选项变化时保持响应。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "在 `<script setup>` 中，`defineModel()` 默认返回什么？",
    "options": [
      "一个与父组件 v-model 值同步的 ref",
      "props 对象",
      "一个 emit 函数",
      "一个插槽出口"
    ],
    "correctIndex": 0,
    "explanation": "defineModel 会创建一个本地 ref，它的值是父组件的模型值，对它的写入会触发 update:modelValue。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "通过 `v-model:first` 和 `v-model:second` 使用多个模型时，defineModel 如何命名它们？",
    "options": [
      "两者共享 modelValue",
      "`defineModel(\"first\")` 和 `defineModel(\"second\")`",
      "每个组件只允许一个模型",
      "它们是 props，不是模型"
    ],
    "correctIndex": 1,
    "explanation": "具名模型对应 defineModel(name) 调用，每个都有自己的 update:<name> 事件。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "在组件的 v-model 上使用 `.trim` 修饰符会做什么？",
    "options": [
      "什么都不做；trim 只用于原生输入",
      "它会裁剪 prop 名称",
      "它通过 modelModifiers 传给子组件，由子组件自行应用",
      "它通过裁剪事件来防抖 emit"
    ],
    "correctIndex": 2,
    "explanation": "在组件上，修饰符会出现在 `modelModifiers` prop 中，因此裁剪和解析由子组件自己实现。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "子组件的自定义输入如何在不使用 defineModel 的情况下实现 v-model？",
    "options": [
      "由插槽携带值",
      "在父组件中直接读取 DOM 值",
      "只使用 v-bind:value",
      "声明 modelValue prop，并在输入时 emit update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "手动模式就是文档约定的做法：值通过 prop 传入，用户输入的变化通过 update:modelValue 传出。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "`defineModel({ default: 0 })` 提供了什么默认值？",
    "options": [
      "当父组件省略该模型时，本地模型从 0 开始",
      "父组件必须始终传入值",
      "它让模型变为只读",
      "它禁用更新"
    ],
    "correctIndex": 0,
    "explanation": "模型选项可以接受默认值，在父组件没有绑定该 v-model 时使用，与 prop 默认值的行为一致。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "在原生输入上，v-model 默认监听哪个事件（文本输入）？",
    "options": [
      "click",
      "input",
      "仅 change（即 .lazy）",
      "submit"
    ],
    "correctIndex": 1,
    "explanation": "文本输入会在每次 input 事件时同步；.lazy 会把同步改到 change 事件上。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "`<select multiple>` 上的 `v-model` 绑定的是什么？",
    "options": [
      "单个字符串",
      "选项组成的对象",
      "所选选项值组成的数组",
      "没有表单时什么都不绑定"
    ],
    "correctIndex": 2,
    "explanation": "多选 select 会把每个被选中选项的值收集到一个数组中，并绑定到模型上。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "`true-value`/`false-value` 如何影响复选框的 v-model？",
    "options": [
      "它们设置 value 属性，但会被模型忽略",
      "它们要求使用 .number",
      "它们只影响样式",
      "选中时模型存入 true-value，未选中时存入 false-value"
    ],
    "correctIndex": 3,
    "explanation": "自定义的真/假值会取代默认的布尔值存储，例如在绑定变量中存入 yes/no 字符串。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "除了 default，`defineModel` 还能接受哪些选项（Vue 3.4+）？",
    "options": [
      "`required`、`default` 以及用于开发环境校验的类型式声明",
      "只能接受一个 DOM id",
      "一个插槽名称",
      "一个 CSS 类"
    ],
    "correctIndex": 0,
    "explanation": "模型选项与 props 一致（required/default），因此缺少绑定会在开发环境给出警告，而未提供时会填入默认值。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "为什么子组件中写入 `model.value = x` 不会在没有 emit 往返的情况下直接改变父组件？",
    "options": [
      "它总是直接改变父对象",
      "defineModel 的写入会 emit update:modelValue；父组件必须给自己的绑定变量赋值",
      "defineModel 是单向的",
      "子组件无法写入模型"
    ],
    "correctIndex": 1,
    "explanation": "对本地 ref 的写入会触发更新事件；父组件仍是绑定状态的所有者，并由它应用新的值。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "当子组件的 v-if 分支先切换为 false 再切换为 true 时，它的本地状态会发生什么？",
    "options": [
      "状态会像 v-show 一样保留",
      "状态会移到父组件",
      "子树被移除并重新创建，因此本地状态会重置",
      "v-if 对组件会抛出异常"
    ],
    "correctIndex": 2,
    "explanation": "v-if 在 false 时销毁 DOM/实例，在 true 时创建全新的实例，而 v-show 只是将其隐藏。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "`v-else` 相对于它的 `v-if` 必须如何放置？",
    "options": [
      "在同一父级中稍后的任意位置",
      "放在另一个组件上",
      "放在 v-if 元素内部",
      "紧跟在 v-if/v-else-if 元素之后（空白/注释会被忽略）"
    ],
    "correctIndex": 3,
    "explanation": "这条链是语法上的兄弟关系：v-else 必须直接跟在它所补充的条件元素之后。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "在切换显示时，什么时候 `v-show` 比 `v-if` 更可取？",
    "options": [
      "用于频繁切换的小元素，此时创建/销毁的开销占主导",
      "用于很少切换的昂贵/庞大子树",
      "从不；v-show 总是更优",
      "仅在服务端"
    ],
    "correctIndex": 0,
    "explanation": "v-show 让元素保持挂载并切换样式，对频繁切换来说开销很小；v-if 适合不常切换的重内容。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "performance"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "`<template v-if=\"ok\">` 允许什么单个元素的 v-if 无法做到的事情？",
    "options": [
      "仅渲染文本",
      "将多个根元素作为一个分支进行条件渲染",
      "仅服务端的分支",
      "自动生成 key"
    ],
    "correctIndex": 1,
    "explanation": "模板包装器把多个元素归到同一个条件下，而不会引入真实的 DOM 元素。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Vue 的编译器如何处理包含三个分支的 v-if 链？",
    "options": [
      "只编译第一个分支",
      "各分支同时渲染",
      "每个分支都成为条件块，由条件求值顺序决定选择哪一个",
      "v-else-if 是 v-show 的简写"
    ],
    "correctIndex": 2,
    "explanation": "这条链会编译成有序的条件分支；第一个为真的条件胜出，其余分支不会被渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "`v-else-if` 可以在没有前置 `v-if` 的情况下存在吗？",
    "options": [
      "可以，它表现得像 v-if",
      "仅在与 v-show 一起时",
      "仅在 <template> 内部",
      "不可以，链必须以 v-if 开头"
    ],
    "correctIndex": 3,
    "explanation": "else-if 延续一条链，因此如果没有开头的 v-if，就没有可扩展的链，因而是无效的。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "在同一位置针对完全不同的组件类型进行分支时，应该使用什么？",
    "options": [
      "用 v-if/v-else 搭配不同的组件（如果状态不能被复用，再加上 key）",
      "对两者都用 v-show，并处理 display 冲突",
      "仅用 CSS",
      "用 v-for，每种类型一个项"
    ],
    "correctIndex": 0,
    "explanation": "替换组件定义使用 v-if/v-else（或动态的 :is）；添加一个不同的 key 可以避免意外的实例复用。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "components"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "在 setup 期间（挂载之前）切换 v-if 的 ref 最初会影响什么？",
    "options": [
      "在挂载之前没有任何影响",
      "首次渲染只会使用当前的分支值",
      "它会排队一个错误",
      "Mounted 变成有条件的"
    ],
    "correctIndex": 1,
    "explanation": "v-if 在渲染期间求值，因此挂载前的状态只决定首次渲染创建哪个分支。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "lifecycle"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "当 DOM 状态必须重置时，为什么要在 if/else 分支中的两个同标签元素上放置 `key`？",
    "options": [
      "v-if 会忽略 key",
      "key 会让 v-if 变为急切求值",
      "没有 key 时，Vue 可能连同其 DOM 状态一起复用元素（例如已输入的文本）；key 改变会强制重新创建",
      "key 只在 v-for 中才有意义"
    ],
    "correctIndex": 2,
    "explanation": "同一位置的元素默认会被补丁更新/复用；当分支切换时，不同的 key 会强制生成全新的元素。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "当 count 为 0 时，`v-if=\"count\"` 的求值结果是什么？",
    "options": [
      "真值（非空分支被渲染）",
      "count 被转换为 \"0\" 字符串，属于真值",
      "对数字报错",
      "假值，分支不会被创建"
    ],
    "correctIndex": 3,
    "explanation": "适用标准的 JavaScript 真值规则：0 为假值，因此 v-if 元素不会被渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "`v-for` 可以遍历哪些来源形式？",
    "options": [
      "数组、对象、数字（1..n）以及字符串（内置处理时按字符）",
      "仅数组",
      "仅 ref",
      "仅 DOM NodeList"
    ],
    "correctIndex": 0,
    "explanation": "v-for 接受类数组来源，包括对象（值/key/索引）、由数字产生的范围以及字符串，各自都有位置别名。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "在可重新排序的列表中，当 v-for 项没有 key（或 key 重复）时，Vue 为什么会发出警告？",
    "options": [
      "key 只是装饰性的",
      "没有稳定标识的差异比较可能会为移动的项复用错误的 DOM/组件状态",
      "key 只用于启用 CSS 过渡",
      "重复的 key 排序更快"
    ],
    "correctIndex": 1,
    "explanation": "key 为差异比较提供每个项的稳定标识；缺失或重复的 key 会破坏这种映射，并可能把状态附加到错误的行上。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "当需要索引时，`v-for=\"item in list\"` 中的第二个别名是什么？",
    "options": [
      "没有索引别名",
      "key 会自动成为索引",
      "`v-for=\"(item, index) in list\"`",
      "使用 item.$index"
    ],
    "correctIndex": 2,
    "explanation": "可选的第二个别名对数组来说是索引（对对象则是 key，然后是索引），可用于显示或作为最后手段的 key。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "对于带有本地输入状态的列表，为什么用数组索引作为 key 有风险？",
    "options": [
      "索引 key 永远无效",
      "它只会破坏 SSR",
      "索引不能是数字",
      "在插入/删除/排序之后，Vue 会按位置复用 DOM，因此已输入的状态会附着在位置上而不是项上"
    ],
    "correctIndex": 3,
    "explanation": "位置 key 把标识绑定到槽位，因此重新排序时组件/DOM 状态会留在槽位上，而不是跟随数据项。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "`v-for` 用在 `<template>` 上会做什么？",
    "options": [
      "按项重复模板的子元素，而不会产生包装元素",
      "什么都不渲染",
      "对子元素排序",
      "只能与 v-if 一起使用"
    ],
    "correctIndex": 0,
    "explanation": "在模板上的 v-for 会按项重复一个子元素片段，从而避免额外的包装 DOM 节点。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "直接对响应式数组副本调用时，哪种数组变更不是响应式的？",
    "options": [
      "在响应式数组上调用 push",
      "修改普通的展开副本 `[...arr]` 并将其丢弃",
      "在响应式数组上调用 splice",
      "把新数组赋给 ref"
    ],
    "correctIndex": 1,
    "explanation": "响应性通过响应式代理/ref 值流动；修改一个脱离的普通副本无法通知副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactivity"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "在对象迭代 `v-for=\"(v, k, i) in obj\"` 中，第三个别名是什么意思？",
    "options": [
      "父级",
      "key 的类型",
      "迭代索引（从 0 开始）",
      "指向元素的 ref"
    ],
    "correctIndex": 2,
    "explanation": "对象迭代按该顺序暴露值、key 和索引，与条目枚举顺序一致。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "在显示排序视图时，应该在哪里进行排序，而不是在 v-for 中修改源数据？",
    "options": [
      "在模板中通过 .sort() 修改源数据",
      "仅为屏幕阅读器使用 CSS order",
      "通过手动反转 DOM",
      "在 computed 中返回一个新的已排序数组，同时保持源顺序不变"
    ],
    "correctIndex": 3,
    "explanation": "computed 生成的排序副本会保留源列表，并在其变化时重新推导，从而避免意外的原地重排。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "computed"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "当来源变为空时，v-for 的行会发生什么？",
    "options": [
      "不渲染任何行；容器保持为空",
      "行会保留并给出警告",
      "Vue 显示第一行",
      "抛出渲染错误"
    ],
    "correctIndex": 0,
    "explanation": "对空来源的迭代产生零个副本，只留下周围的静态内容。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "为什么在同一元素上同时使用 v-for 和 v-if 会让 Vue 3 的开发者感到意外？",
    "options": [
      "存在 v-if 时 v-for 会被忽略",
      "v-if 的优先级更高，因此按 item 进行逐项过滤的表现与预期不同（改用父级模板或 computed 过滤器）",
      "两者都被禁止",
      "v-if 总是胜出并隐藏所有行"
    ],
    "correctIndex": 1,
    "explanation": "在 Vue 3 中，v-if 先于 v-for 求值，因此引用 item 别名的条件会失败或表现异常；应改为包在模板中或预先过滤。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "当以 `@click=\"save\"` 的方式引用时，方法处理函数默认会收到什么参数？",
    "options": [
      "永远没有参数",
      "组件实例",
      "原生 Event 对象",
      "当前的 v-for 项"
    ],
    "correctIndex": 2,
    "explanation": "方法引用会把事件作为第一个参数接收；内联语句可以通过 $event 访问它。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "`@click=\"save(item.id)\"` 会向 save 传递什么？",
    "options": [
      "仅事件",
      "什么都没有",
      "save 本身",
      "求值后的 item.id 表达式结果（如果还想拿到事件，请显式传入 $event 调用它）"
    ],
    "correctIndex": 3,
    "explanation": "内联调用会在作用域中求值其参数；只有显式传递时，事件才以 `$event` 的形式可用。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "`.passive` 事件修饰符有什么作用？",
    "options": [
      "将监听器标记为被动，这样浏览器无需为了调用 preventDefault 而阻塞滚动",
      "阻止传播",
      "使其只执行一次",
      "延迟一个 tick"
    ],
    "correctIndex": 0,
    "explanation": "被动监听器承诺不取消事件，从而改善触摸/滚轮处理器的滚动性能。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "performance"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "`@keydown.enter` 匹配什么？",
    "options": [
      "任意 keyup",
      "按键为 Enter 的 keydown",
      "仅在点击 Enter 文本时",
      "表单提交"
    ],
    "correctIndex": 1,
    "explanation": "按键修饰符通过 e.key 别名（如 enter、esc、space 和方向键）过滤事件。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "`.exact` 为按键/系统修饰符增加了什么？",
    "options": [
      "对按键进行精确字符串匹配",
      "精确的像素坐标",
      "只有当恰好按下该修饰符组合时处理函数才运行（没有多余的系统键）",
      "它会禁用所有其他处理函数"
    ],
    "correctIndex": 2,
    "explanation": ".exact 要求按下的系统键集合与指定的一致，从而防止例如 Ctrl+Enter 触发普通的 Enter 处理函数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "系统修饰符 `.ctrl`、`.alt`、`.shift`、`.meta` 有什么作用？",
    "options": [
      "仅适用于鼠标事件",
      "打开操作系统菜单",
      "改变处理函数的 `this`",
      "要求按住对应的系统键（与 .exact 结合可实现排他性）"
    ],
    "correctIndex": 3,
    "explanation": "系统修饰符根据事件发生时的键盘状态来限定处理函数；.exact 还会额外禁止其他系统键。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "表单上的 `@submit.prevent` 能保证什么？",
    "options": [
      "会调用 preventDefault()，因此浏览器在提交时不会重新加载/跳转",
      "会执行校验",
      "表单数据会被序列化",
      "所有输入都会变为必填"
    ],
    "correctIndex": 0,
    "explanation": "prevent 修饰符移除了默认的提交行为，把处理完全交给 JavaScript。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "可以用动态的 v-on 参数监听任意事件名吗，例如 `@[eventName]`？",
    "options": [
      "不可以，事件名是静态的",
      "可以，参数会被求值",
      "仅原生事件",
      "仅在 Options API 中"
    ],
    "correctIndex": 1,
    "explanation": "与 v-bind 类似，v-on 的参数可以是动态表达式，从而在渲染风格的模板中实现通用的处理函数绑定。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "`.capture` 会怎样改变事件顺序？",
    "options": [
      "它会停止事件",
      "它使处理函数变为被动",
      "监听器在捕获阶段运行，早于祖先上的冒泡阶段监听器",
      "它对点击进行防抖"
    ],
    "correctIndex": 2,
    "explanation": "捕获监听器在事件下行途中、到达目标/冒泡回升之前将其拦截。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "内联处理表达式中 `$event` 是什么？",
    "options": [
      "组件实例",
      "一个插槽 prop",
      "v-model 的值",
      "原生（或组件发出）的事件对象"
    ],
    "correctIndex": 3,
    "explanation": "内联处理函数作用域会把派发的事件暴露为 $event，以便显式传入函数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "templates"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "在 `:class=\"{ active: isActive, big: isBig }\"` 中，旧的 class 何时会与静态 class 合并？",
    "options": [
      "它们会合并：静态 class 加上键值为真的动态 class",
      "静态 class 会被覆盖",
      "动态对象会替换静态内容",
      "只应用动态键"
    ],
    "correctIndex": 0,
    "explanation": "静态 class 与动态 class 会组合，因此 `class=\"btn\"` 加上对象绑定会保留 btn 并添加键值为真的 class。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "在 JS 对象中，CSS 属性的 `:style` 键该如何书写？",
    "options": [
      "只能使用 kebab-case",
      "CamelCase 或 kebab-case 字符串都可以；Vue 会进行规范化",
      "只能是数字",
      "只能是 CSS 变量"
    ],
    "correctIndex": 1,
    "explanation": "Vue 接受 camelCase 风格的键和 kebab-case 字符串，并把它们转换为正确的 CSS 属性名（同时处理厂商前缀）。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "当属性冲突时，数组 `:style=\"[base, override]\"` 会怎样？",
    "options": [
      "第一个生效",
      "两者都无效",
      "对于同一属性，后面的对象会覆盖前面的对象",
      "会用逗号拼接值"
    ],
    "correctIndex": 2,
    "explanation": "数组中的样式对象会从左到右合并，因此对于重复的属性，后面的条目会覆盖前面的值。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "`:class` 能接收混合字符串、对象和条件表达式的嵌套数组吗？",
    "options": [
      "不能，只支持扁平字符串",
      "只支持计算值",
      "只允许一个对象",
      "可以；数组可以嵌套，元素可以是字符串或键值为真的对象"
    ],
    "correctIndex": 3,
    "explanation": "class 数组语法会递归地把字符串、对象和嵌套数组规范化为最终的 class 列表。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "`:style=\"{ color: isWarn ? 'red' : 'black' }\"` 会应用什么？",
    "options": [
      "在渲染时根据 isWarn 应用其中一种颜色",
      "始终是静态的红色",
      "两种颜色都应用",
      "它改为绑定一个 class"
    ],
    "correctIndex": 0,
    "explanation": "样式值就是普通的响应式表达式；三元表达式会在每次渲染时选出要绑定的值。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "如何通过 :style 绑定 CSS 自定义属性？",
    "options": [
      "Kebab 风格的键无法使用",
      "像 `\"--theme-color\"` 这样的键（或通过对象）会被设置为自定义属性",
      "只有 class 绑定支持变量",
      "Vue 会把它们重命名为 class"
    ],
    "correctIndex": 1,
    "explanation": "以 -- 开头的字符串键会作为 CSS 变量透传，从而可以用响应式状态提供主题值。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "当某个动态 class 键的值后来变为假值时，会发生什么？",
    "options": [
      "它会保留，因为 class 具有粘性",
      "它会变成 class=\"false\"",
      "Vue 会在下一次 patch 时移除该 class",
      "只会移除最后一个键"
    ],
    "correctIndex": 2,
    "explanation": "class 绑定在每次渲染时都会进行 diff，因此翻转为假值的键会从元素上移除。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Vue 会自动给数字样式值追加 `px` 吗？",
    "options": [
      "对所有属性都会",
      "只在 scoped 样式中",
      "从不",
      "对某些带单位的属性会追加 px；其他属性（如 font-weight/z-index）保持无单位"
    ],
    "correctIndex": 3,
    "explanation": "带尺寸的属性的数字值默认会加上 px，而无单位属性则保留纯数字。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "静态 `style=\"...\"` 与 `:style` 如何相互作用？",
    "options": [
      "它们会合并；动态绑定会更新/覆盖相同的属性",
      "动态内容会完全替换静态内容",
      "只有当动态内容为空时，静态内容才被当作回退",
      "必须先移除静态内容，动态内容才能生效"
    ],
    "correctIndex": 0,
    "explanation": "Vue 会把静态内联样式与动态绑定合并，让响应式值可以覆盖单个属性。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "从数据绑定 class 相比于手动切换 classList 有什么好处？",
    "options": [
      "绑定会绕过 CSS",
      "手动修改的 DOM 会被重新渲染覆盖；绑定则根据状态以声明式方式重新应用",
      "Vue 中禁止使用 classList",
      "在所有情况下绑定都更快"
    ],
    "correctIndex": 1,
    "explanation": "声明式绑定在每次 patch 时都根据状态推导 class，因此重新渲染不会让 DOM 与模型不同步。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "reactivity"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "对于输入法（IME）组合输入，文本输入框上的 `v-model` 默认如何同步？",
    "options": [
      "每次按键都会提交，包括输入法尚未完成的组合输入",
      "不支持输入法输入",
      "Vue 会处理组合事件，因此中文/日文输入不会过早提交",
      "只有 .lazy 能配合输入法使用"
    ],
    "correctIndex": 2,
    "explanation": "v-model 会在支持输入法的输入框上监听 compositionend，避免把未完成的拼音/假名当作最终文本。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "当多个复选框绑定到同一个数组模型时，取消勾选会怎样？",
    "options": [
      "把整个模型设为 false",
      "改为切换一个布尔值",
      "清空数组",
      "从数组中移除该复选框的值"
    ],
    "correctIndex": 3,
    "explanation": "数组复选框模型会镜像已勾选的集合：勾选时推入值，取消勾选时移除它。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "单选按钮组 v-model 在初始未选中任何项时持有什么值？",
    "options": [
      "绑定的 ref 初始持有的值（通常是 null/undefined，直到用户选择）",
      "自动取第一个单选按钮的值",
      "\"none\" 字符串",
      "false"
    ],
    "correctIndex": 0,
    "explanation": "单选模型只是反映绑定的变量；除非初始模型值与某个单选按钮匹配，否则不会自动选中任何项。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "`.number` 对像 \"12px\" 这样的非数字后缀如何处理（按 parseFloat 的行为）？",
    "options": [
      "存储原始字符串",
      "存储 12（parseFloat 在后缀处停止）",
      "始终存储 NaN",
      "拒绝输入"
    ],
    "correctIndex": 1,
    "explanation": ".number 在可能时应用 parseFloat：\"12px\" 变成 12，而完全非数字的输入则保留原始字符串。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "对于 `<select v-model=\"picked\">` 与 `:value` 对象，选择是如何匹配的？",
    "options": [
      "按选项的标签文本",
      "按索引",
      "按模型值与每个选项绑定值之间的严格相等",
      "按序列化为字符串的 value 属性"
    ],
    "correctIndex": 2,
    "explanation": "绑定的 :value 会保留对象的标识和类型，Vue 会选择值严格等于模型的那个选项。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "同时使用 v-model 时，textarea 的初始内容应该使用什么？",
    "options": [
      "内部文本会覆盖模型",
      "内部文本会成为第二个模型",
      "两者会被拼接",
      "使用模型值；内部文本会被忽略（提示信息请用 placeholder）"
    ],
    "correctIndex": 3,
    "explanation": "v-model 掌管 textarea 的值，因此静态内部文本会被忽略，以绑定的变量为准。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "`.lazy` 对 select/checkbox 的 v-model 有什么改变？",
    "options": [
      "同步改为等待 change 事件而不是 input（主要与文本输入相关）",
      "它会禁用该控件",
      "它会去除值的首尾空白",
      "它会把值转换为数字"
    ],
    "correctIndex": 0,
    "explanation": ".lazy 会把文本输入的同步从 input 改为 change；在其他控件上，原生事件本就是类似 change 的。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "`v-model` 如何处理文件输入框？",
    "options": [
      "自动把文件读入模型",
      "它不支持对文件输入框进行值绑定；请使用 change 处理函数/form-data",
      "模型会以响应式方式持有 FileList",
      "它会自动上传"
    ],
    "correctIndex": 1,
    "explanation": "安全规则禁止通过脚本设置文件输入框的值，因此 Vue 的文档建议通过 change 事件和 FormData 处理文件。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "`.trim` 在同步时对文本输入模型做了什么？",
    "options": [
      "在每次渲染时去除空白",
      "只影响校验样式",
      "在输入时去除所存模型值的首尾空白",
      "只能与 .number 一起使用"
    ],
    "correctIndex": 2,
    "explanation": "trim 修饰符会清理同步的字符串，使首尾空格不会进入绑定状态。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "对于非字符串数据，为什么用 :value 而不是静态 value 来绑定 select 选项？",
    "options": [
      "静态值不可能存在",
      "v-model 要求使用对象",
      "select 只支持字符串",
      "静态属性始终是字符串，会丢失 :value 所保留的对象/数字标识"
    ],
    "correctIndex": 3,
    "explanation": "普通的 value 属性会以字符串形式到达；绑定的 :value 会保留原始对象/数字，以便与模型精确匹配。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "被 Teleport 传送的内容保持怎样的逻辑层级？",
    "options": [
      "对于 inject/事件/状态而言，它仍然是 Teleport 父级的逻辑子节点，只是在 DOM 中被物理移动了",
      "它会在 Vue 的树中变成目标的子节点",
      "它必须在目标处重新挂载",
      "它会失去父级上下文"
    ],
    "correctIndex": 0,
    "explanation": "Teleport 只移动 DOM 的放置位置；用于 provide/inject、事件和生命周期的组件层级仍保持在 Teleport 被书写的位置。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "来自传送内容的原生事件如何到达逻辑祖先的处理函数？",
    "options": [
      "它们沿着目标的物理 DOM 祖先冒泡",
      "它们遵循逻辑树（Vue 会为传送内容调整传播）",
      "事件会被丢弃",
      "它们只能到达 document"
    ],
    "correctIndex": 1,
    "explanation": "Vue 会为传送的节点保留逻辑冒泡，因此逻辑父级上的点击处理函数仍能收到事件。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "event-handling"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "把 Teleport 的 `disabled` 从 true 切换为 false 时，其子组件会怎样？",
    "options": [
      "会重新挂载它们",
      "会永久隐藏它们",
      "把相同的 DOM/实例移动到目标处，并保留状态",
      "把内容复制到两个位置"
    ],
    "correctIndex": 2,
    "explanation": "disabled 会在原始位置和目标之间切换物理放置，而不会重新创建子树中的组件。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Teleport 内容内部的响应式更新会怎样？",
    "options": [
      "它们会在传送时冻结",
      "更新需要重新挂载",
      "只有目标容器会更新",
      "它们会正常更新，因为该子树属于同一个响应式树"
    ],
    "correctIndex": 3,
    "explanation": "Teleport 是一个放置指令，而不是快照：内容仍然是正常响应式渲染树的一部分。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "reactivity"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "当 Teleport 的 `to` 没有匹配到任何元素时，会出现什么警告或行为？",
    "options": [
      "Vue 会警告未找到目标，内容可能无法正确显示",
      "它总是静默地就地渲染",
      "它会自动创建一个新的 div",
      "它总是在 setup 期间抛出异常"
    ],
    "correctIndex": 0,
    "explanation": "目标选择器必须解析到已存在的元素（或使用 defer）；未命中时会给出开发警告，因为无法完成放置。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "不同的 Teleport 能以同一个容器为目标吗？",
    "options": [
      "不能，每个容器只能有一个",
      "可以，多个传送的片段可以按顺序追加到同一个目标中",
      "只能来自同一个组件",
      "只能传送到 body"
    ],
    "correctIndex": 1,
    "explanation": "目标就是普通容器；多个 Teleport 组件可以向同一个目标元素贡献片段。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "为什么模态框要用 Teleport，而不是通过逐层传递 prop 在根节点渲染？",
    "options": [
      "Teleport 可以避免使用 v-if",
      "模态框不能作为组件",
      "Teleport 会复用逻辑父级上下文，同时摆脱祖先的 overflow/层叠上下文",
      "它只在服务端渲染"
    ],
    "correctIndex": 2,
    "explanation": "在子树深处渲染的模态框可能被祖先的 overflow/transform 裁剪；Teleport 会把它放到 body 上，同时保持对父级状态/inject 的逻辑访问。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Teleport 的 `defer` 解决了什么 SSR 问题？",
    "options": [
      "路由守卫",
      "CSS 加载",
      "Promise 的解析",
      "初始挂载时客户端可能还不存在 hydration 目标"
    ],
    "correctIndex": 3,
    "explanation": "使用 defer 时，Teleport 会等到挂载之后再解析目标，从而避免容器在同一棵树中稍后才渲染时出现的未命中。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "ssr"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Teleport 内部的 v-if 还能控制传送的子内容吗？",
    "options": [
      "可以，Teleport 在其子树中包裹的是普通的条件渲染",
      "不能，Teleport 会禁用 v-if",
      "v-if 会移动 Teleport 本身",
      "只有 disabled 能与 v-if 一起使用"
    ],
    "correctIndex": 0,
    "explanation": "Teleport 只重新定位它渲染的子内容；内部的 v-if 等指令照常作用于子子树。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "v-if"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Teleport 传送到 body 时，不会改变子组件的什么？",
    "options": [
      "它的 DOM 父级",
      "它的生命周期",
      "它的 props",
      "它的逻辑父级/inject 链"
    ],
    "correctIndex": 1,
    "explanation": "props、inject 解析和生命周期都遵循逻辑树；只有实际的 DOM 放置位置不同。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Suspense 在其默认插槽中可以等待哪些类型的异步依赖？",
    "options": [
      "只有定时器",
      "只有路由导航",
      "其子树中的异步 setup() 组件和异步组件（defineAsyncComponent）",
      "只有未被任何地方 await 的 fetch() 调用"
    ],
    "correctIndex": 2,
    "explanation": "Suspense 会追踪其默认子树中声明的待定异步 setup/异步组件依赖，直到它们全部解析完成。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "composition-api"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Suspense 边界可以向监听器发出哪些事件（取决于实验性 API 的可用性）？",
    "options": [
      "路由事件",
      "只有 DOM 的点击事件",
      "任何版本中都完全没有",
      "在较新 Vue 中作为组件的 emit 事件 onPending/onResolve/onFallback"
    ],
    "correctIndex": 3,
    "explanation": "较新的 Vue 暴露了 Suspense 的生命周期事件（pending/resolve/fallback），以便父组件能够对边界状态转换做出反应。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "当嵌套的异步依赖已解析，但外层默认插槽仍有另一个待定依赖时，fallback 插槽会发生什么？",
    "options": [
      "边界会继续显示 fallback，直到整个默认子树就绪",
      "fallback 会被逐个同级地部分替换",
      "fallback 会提前显示编译后的内容",
      "什么都不渲染"
    ],
    "correctIndex": 0,
    "explanation": "边界是原子的：fallback 会一直保留，直到该默认插槽中每个待定依赖都解析完成。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "除了 Suspense，异步 setup() 组件还需要什么？",
    "options": [
      "什么都不需要——顶层 await 在任何地方都能用",
      "一个祖先 Suspense 边界（否则开发环境会警告），让待定状态有地方可去",
      "一个 KeepAlive 包装",
      "一个 Teleport 目标"
    ],
    "correctIndex": 1,
    "explanation": "异步 setup 会挂起渲染；没有 Suspense 祖先时，它在待定期间没有可显示的 fallback 边界。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "composition-api"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Suspense 如何与 SSR 流式渲染交互？",
    "options": [
      "不支持 SSR",
      "SSR 总是在输出任何 HTML 之前等待所有 Promise",
      "当异步依赖完成时，服务端渲染可以流式发送 fallback/已解析片段",
      "Suspense 会禁用 hydration"
    ],
    "correctIndex": 2,
    "explanation": "在服务端，Suspense 边界会各自独立解析，从而允许就绪的部分先以流式 HTML 到达。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "ssr"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "当新的异步依赖出现在已解析的 Suspense 之下（key 变化）时会发生什么？",
    "options": [
      "它总是再次显示 fallback",
      "它会永远静默保留旧内容",
      "它会崩溃",
      "在新子树待定期间，Suspense 会切换回 fallback（除非嵌套边界将其隔离）"
    ],
    "correctIndex": 3,
    "explanation": "让默认插槽重新挂起会使边界回到待定/fallback 状态，直到新的依赖落定。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "是什么界定了 Suspense 等待的范围？",
    "options": [
      "仅其默认插槽子树",
      "整个应用",
      "只有直接子级的模板",
      "只有在模板中使用 await 的组件"
    ],
    "correctIndex": 0,
    "explanation": "异步依赖从默认插槽的子树中收集；该插槽之外的内容（如 fallback）不会被等待。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Suspense 的 fallback 本身能否包含一个没有自己边界的异步 setup 组件？",
    "options": [
      "可以，随意",
      "不行；它会挂起同一个边界/报错——请将其包裹在它自己的 Suspense 中",
      "只能在根节点",
      "只能在服务端"
    ],
    "correctIndex": 1,
    "explanation": "fallback 中的异步组件没有自己的默认插槽边界，因此它需要一个嵌套的 Suspense 才能独立待定。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Suspense 定义了哪些插槽名称？",
    "options": [
      "仅 `loading`",
      "`header` 和 `footer`",
      "`default` 和 `fallback`",
      "只有未命名内容"
    ],
    "correctIndex": 2,
    "explanation": "Suspense 在就绪时渲染其 default 插槽，在待定时渲染其 fallback 插槽。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "slots"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "为什么要把几个异步组件归到一个 Suspense 下，而不是每个各用一个边界？",
    "options": [
      "分组总是更快",
      "fallback 无法嵌套",
      "Suspense 只允许一个子节点",
      "一个边界会显示单个 fallback，直到所有分组的依赖都就绪，从而协调整个区域的加载状态"
    ],
    "correctIndex": 3,
    "explanation": "边界的粒度决定了加载体验：为一个区域使用一个边界，可以避免其各部分零散闪烁。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "当被缓存的 KeepAlive 子组件失活时，它的 DOM 会怎样？",
    "options": [
      "它会被分离/缓存，并在重新激活时重新插入，同时保留状态和 DOM",
      "它会被销毁",
      "它会被移动到 body",
      "它会被序列化到 localStorage"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive 会把子树停放起来（DOM 分离、实例仍存活），因此重新激活时能恢复确切的状态以及滚动/DOM 细节。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "KeepAlive 的 `include`/`exclude` 可以采用哪些形式？",
    "options": [
      "只能是单个字符串",
      "字符串、逗号分隔字符串、RegExp，或名称/模式数组",
      "CSS 类",
      "文件路径"
    ],
    "correctIndex": 1,
    "explanation": "名称的匹配方式很灵活：字符串/列表/正则形式都按组件名称过滤，发生冲突时 exclude 优先。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "为什么 KeepAlive 的直接子级通常必须是单个动态组件（或带 key 的 v-if 元素）？",
    "options": [
      "KeepAlive 同样可以包装任意片段内容",
      "CSS 要求",
      "缓存以每个直接子级的身份为键；多个/片段子级无法被可靠缓存",
      "路由需要这样"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive 按直接子组件的身份进行缓存，因此动态 `:is`（或带 key 的单个子级）才是受支持的用法。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "对于 KeepAlive 中首次出现的组件，`onActivated` 何时运行？",
    "options": [
      "首次挂载时从不运行",
      "只在服务端",
      "只在失活时",
      "在 onMounted 之后，首次激活时也会运行"
    ],
    "correctIndex": 3,
    "explanation": "首次出现时会先运行 mounted，再运行 activated；之后的重新激活只会运行 activated，而不会重新挂载。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "除了首次挂载之外，onActivated 的典型用途是什么？",
    "options": [
      "当缓存视图重新可见时刷新过期数据",
      "创建组件",
      "服务端渲染",
      "注册路由"
    ],
    "correctIndex": 0,
    "explanation": "重新激活正是让缓存视图与更新的外部数据对齐的时机，因为 mounted 不会再次运行。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "当 `include` 在切换离开时与子级不匹配，KeepAlive 会怎样做？",
    "options": [
      "仍然缓存它",
      "它不会被缓存，因此会正常卸载（不保留失活状态）",
      "它会被 teleport 到 body",
      "它会在生产环境报错"
    ],
    "correctIndex": 1,
    "explanation": "不匹配的组件会绕过缓存，走正常的卸载/重新挂载流程，返回时会丢失本地状态。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "KeepAlive 通常如何与 Vue Router 的视图配合使用？",
    "options": [
      "从不；两者不兼容",
      "KeepAlive 会替代路由",
      "把 `<router-view>` 组件插槽包在 KeepAlive 中，通常按路由设 key，以缓存访问过的页面",
      "只在 hash 历史模式下"
    ],
    "correctIndex": 2,
    "explanation": "RouterView 渲染的组件会成为 KeepAlive 的子级，因此离开导航时会失活，而不是销毁页面状态。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "当缓存已满时，`max` prop 的淘汰顺序是怎样的？",
    "options": [
      "淘汰最近使用的",
      "抛出错误",
      "清空整个缓存",
      "淘汰最近最少缓存的条目（LRU 风格）以腾出空间"
    ],
    "correctIndex": 3,
    "explanation": "超过 max 后，KeepAlive 会丢弃最近最少使用的缓存组件，在保留最近视图热度的同时限制内存。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "performance"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "在已失活的 KeepAlive 子树中，副作用/侦听器会怎样？",
    "options": [
      "它们仍然存活，但组件被隐藏；onActivated/onDeactivated 标记可见性转换",
      "它们会被永久停止",
      "它们只在服务端运行",
      "它们会被克隆"
    ],
    "correctIndex": 0,
    "explanation": "实例是被停放而非销毁：其副作用持续存在，生命周期钩子发出隐藏/显示信号，而不是挂载/卸载。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "当组件类型不变但路由参数变化时，为什么要给 KeepAlive 的动态子级设置稳定的 key？",
    "options": [
      "key 无关紧要",
      "变化的 key 会为新参数创建独立的缓存条目/实例，而不是复用旧的视图状态",
      "key 会禁用缓存",
      "key 会强制 SSR"
    ],
    "correctIndex": 1,
    "explanation": "相同组件类型配合新参数否则会复用缓存的实例；按路由身份设置 key 可以将这些视图区分开。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Transition 上的 `name` prop 会改变什么？",
    "options": [
      "组件名称",
      "DOM id",
      "生成的过渡类的前缀（例如 fade-enter-active），而不是默认的 v-*",
      "插槽名称"
    ],
    "correctIndex": 2,
    "explanation": "具名过渡会为其六个阶段类建立命名空间，让多个不同的动画以各自不同的 CSS 共存。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Transition 上的 `duration` 和 `type` prop 控制什么？",
    "options": [
      "什么都不控制；CSS 总是优先",
      "服务端超时",
      "路由时序",
      "显式时长，以及由过渡还是动画的时序决定完成"
    ],
    "correctIndex": 3,
    "explanation": "duration/type 让由 JS 驱动或混合的过渡能够自行发出完成信号，而不必只依赖 CSS 事件。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "对于带有 `:css=\"false\"` 的 JS 钩子过渡，leave 钩子如何表示完成？",
    "options": [
      "在结束时调用传入的 `done` 回调",
      "通过返回一个值",
      "在 nextTick 之后自动完成",
      "只能通过手动移除元素"
    ],
    "correctIndex": 0,
    "explanation": "没有 CSS 时，Vue 会等待 enter/leave 钩子调用 done()，然后才完成移除/插入的编排。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "TransitionGroup 的 `move` 类（name-move）有什么作用？",
    "options": [
      "把 DOM 移动到 body",
      "当带 key 的条目重新排序时，为 FLIP 位移动画应用",
      "重命名条目",
      "移除正在离开的条目"
    ],
    "correctIndex": 1,
    "explanation": "Vue 会追踪条目的位置，并应用 move 类来平滑地动画化重新排序。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "为什么 TransitionGroup 的子级必须有稳定的 key，才能实现位移动画？",
    "options": [
      "key 会为条目设置样式",
      "key 启用 v-for",
      "Vue 通过 key 匹配新旧位置来计算位移；不稳定的 key 会破坏这种映射",
      "key 会对条目排序"
    ],
    "correctIndex": 2,
    "explanation": "位移是按带 key 的身份计算的；没有 key，Vue 就无法分辨哪个条目移动到了哪里。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "未提供 `tag` 时，TransitionGroup 默认渲染为什么标签？",
    "options": [
      "div",
      "div",
      "span",
      "ul"
    ],
    "correctIndex": 3,
    "explanation": "TransitionGroup 默认渲染一个 ul 包装元素（可通过 tag 配置），其默认插槽提供带 key 的条目。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Transition 上的 `appear` 额外做了什么？",
    "options": [
      "在初始挂载时也应用 enter 过渡类",
      "使元素在服务端可见",
      "阻止 leave 动画",
      "在每次渲染时强制 reflow"
    ],
    "correctIndex": 0,
    "explanation": "没有 appear 时，初始渲染会跳过 enter 类；启用后，首次插入会像之后的切换一样播放动画。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Transition 可以直接为哪些元素做动画？",
    "options": [
      "任意文本节点",
      "单个元素/组件子级（v-if/v-show/动态组件）",
      "多个根节点",
      "仅 <div>"
    ],
    "correctIndex": 1,
    "explanation": "Transition 一次只包装一个子级；多个根节点或列表需要改用组件/TransitionGroup。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "在 enter 序列中，`-to` 和 `-active` 类的用途是什么？",
    "options": [
      "服务端/客户端变体",
      "仅用于调试",
      "-from/-to 是起始/结束状态；-active 承载整个阶段的时序/缓动",
      "它们会切换元素的显示"
    ],
    "correctIndex": 2,
    "explanation": "enter 会在 active 类的过渡时序下，从 from 状态（应用后移除）过渡到 to 状态，这是一种两帧交接。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "mode=\"out-in\" 如何安排组件交换的顺序？",
    "options": [
      "两者同时播放动画",
      "它会禁用 leave",
      "新的先进入",
      "旧的完全离开后，新的再进入"
    ],
    "correctIndex": 3,
    "explanation": "out-in 会将交换串行化：leave 结束后 enter 才开始，从而防止两个组件重叠。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "自定义指令的钩子作为第二个参数接收的是什么对象？",
    "options": [
      "一个绑定对象，包含 value、oldValue、arg、modifiers、instance 和 dir",
      "仅组件实例",
      "路由",
      "一个 DOMRect"
    ],
    "correctIndex": 0,
    "explanation": "该绑定描述符携带指令表达式的当前值与上一次的值，以及静态的 arg、modifiers 和上下文。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "对于自定义指令，`beforeMount` 和 `mounted` 有什么区别？",
    "options": [
      "没有区别",
      "beforeMount 在插入父元素之前运行；mounted 在插入之后运行",
      "beforeMount 仅在服务端运行",
      "mounted 在 setup 之前运行"
    ],
    "correctIndex": 1,
    "explanation": "这一对钩子夹住插入过程：需要最终 DOM 布局的初始化工作应放在 mounted，准备工作放在 beforeMount。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "自定义指令的 `updated` 钩子何时运行？",
    "options": [
      "在 setup 时",
      "仅在卸载时",
      "在宿主组件的元素（及其子元素）更新之后，即使绑定的值没有变化",
      "仅在 arg 变化时"
    ],
    "correctIndex": 2,
    "explanation": "updated 一般在宿主更新时触发；如果钩子只关心值的变化，就必须自行比较 binding.value 与 oldValue。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "自定义指令的元素被移除之前会运行哪个清理钩子？",
    "options": [
      "afterLeave",
      "created",
      "再次 mounted",
      "beforeUnmount（Vue 3 的指令钩子），与组件销毁的时机相对应"
    ],
    "correctIndex": 3,
    "explanation": "beforeUnmount 是指令的销毁点，用于移除它手动添加的监听器和观察者。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "如何在整个应用范围内注册指令？",
    "options": [
      "`app.directive(\"focus\", {...})` 然后作为 `v-focus` 使用",
      "把它加入 props",
      "只能通过混入",
      "通过 CSS"
    ],
    "correctIndex": 0,
    "explanation": "app.directive 注册一个全局指令定义，可在该应用的任何模板中使用。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "`<script setup>` 如何命名一个局部可用的自定义指令？",
    "options": [
      "任何 const 对象都会自动成为指令",
      "名为 `vFocus` 的绑定可在该 SFC 模板中作为 `v-focus` 使用",
      "指令必须是全局的",
      "通过 defineProps"
    ],
    "correctIndex": 1,
    "explanation": "在 script setup 中，v* 命名约定只把指令注册到该组件自身的模板。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "sfc"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "指令首次挂载时 `binding.oldValue` 是什么？",
    "options": [
      "初始值",
      "元素本身",
      "在第一次更新之前为 undefined",
      "arg 字符串"
    ],
    "correctIndex": 2,
    "explanation": "挂载时并不存在上一次的表达式值，因此 oldValue 为 undefined，钩子需据此进行比较。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "普通函数形式的指令定义 `(el, binding) => {...}` 简写涵盖了什么？",
    "options": [
      "仅 mounted",
      "仅 created",
      "仅 unmounted",
      "同时涵盖 mounted 和 updated（在挂载时和宿主更新时调用）"
    ],
    "correctIndex": 3,
    "explanation": "函数式指令的调用方式相当于 updated 与 mounted 的结合，在插入之后以及每次宿主更新之后运行。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "自定义指令能访问所属组件的实例吗？",
    "options": [
      "可以，通过 binding.instance",
      "不能",
      "仅在开发者工具中",
      "仅通过 props"
    ],
    "correctIndex": 0,
    "explanation": "binding.instance 是使用该指令的组件实例，适合实现能感知上下文的行为（但要注意耦合）。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "components"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "在什么情况下，处理 DOM 行为时更倾向于自定义指令而不是组件？",
    "options": [
      "适用于所有可复用的 UI",
      "对于与原生元素不可分割的行为（聚焦、提示框定位、拖拽），且无需额外的包裹标记",
      "用于路由",
      "用于状态管理"
    ],
    "correctIndex": 1,
    "explanation": "指令直接作用于元素，不产生包裹用的 DOM，适合那些用组件反而会变复杂的底层行为。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "components"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "当混入和组件都定义了 `mounted` 时，生命周期钩子如何合并？",
    "options": [
      "组件替换混入的钩子",
      "只运行最后一个混入",
      "两者都运行：先运行混入的钩子，再运行组件的",
      "钩子顺序与注册顺序相反"
    ],
    "correctIndex": 2,
    "explanation": "生命周期选项会合并为数组，混入的钩子先于组件自身的钩子执行。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "lifecycle"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "混入和组件中冲突的 `methods` 如何解决？",
    "options": [
      "两者都会被调用",
      "Vue 在冲突时报错",
      "混入的胜出",
      "对于同一个键，组件的方法胜出"
    ],
    "correctIndex": 3,
    "explanation": "值为函数的选项按键合并，组件会覆盖混入，这与会组合执行的生命周期钩子不同。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "对于同一个键，混入和组件中的 `watch` 选项如何合并？",
    "options": [
      "两个处理函数都会运行（侦听器会组合成数组）",
      "组件的替换混入的",
      "只运行最先定义的那个",
      "冲突时侦听器会被禁用"
    ],
    "correctIndex": 0,
    "explanation": "watch 条目会合并成处理函数数组，因此针对同一属性的混入侦听器和组件侦听器都会触发。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "watchers"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "在选项式 API 组件中，`extends` 有什么作用？",
    "options": [
      "继承一个 CSS 类",
      "合并另一个普通选项对象（类似混入，但只有一个基础对象），冲突时组件选项胜出",
      "扩展 DOM",
      "仅从类继承"
    ],
    "correctIndex": 1,
    "explanation": "extends 是单对象的选项继承，在混入和本地选项之前合并，本地值优先。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "混入在可维护性方面的一个主要缺点是什么？",
    "options": [
      "它们无法共享生命周期代码",
      "混入总会重复 DOM",
      "混入与组件之间的隐式依赖和冲突使数据流难以追踪",
      "混入需要 TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "混入会注入不可见的状态、方法和钩子，规模变大后很难追踪某个属性或处理函数来自何处。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Vue 3 如何处理通过 `app.mixin` 全局注册的混入？",
    "options": [
      "它们已被移除",
      "它们会变成组合式函数",
      "它们仅应用于根组件",
      "它们仍会合并进每个组件的选项（不常推荐）"
    ],
    "correctIndex": 3,
    "explanation": "全局混入会合并进所有组件，因此在实现应用级行为时，更倾向于使用有针对性的组合式函数或 provide。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "组合式 API 如何解决混入的追踪问题？",
    "options": [
      "显式的组合式函数导入和返回让调用者能看清依赖",
      "通过禁止复用",
      "通过全局混入",
      "通过复制代码"
    ],
    "correctIndex": 0,
    "explanation": "组合式函数是显式的函数调用，返回值可见，因此状态和副作用都能追溯到来源。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "composables"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "当混入定义了一个属性，组件也定义了它时，哪个声明胜出？",
    "options": [
      "总是混入的",
      "对于同一个属性键，组件的声明胜出",
      "Vue 会合并类型",
      "开发环境会报错，并产生联合类型"
    ],
    "correctIndex": 1,
    "explanation": "属性选项按键合并，使用它的组件会覆盖混入的声明，这与方法选项的优先级一致。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "props"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "在 Vue 3 中，混入可以是一个普通对象，并把 `data` 写成函数吗？",
    "options": [
      "不可以，data 必须是对象字面量",
      "只有箭头函数形式的 data 才行",
      "可以，与组件遵循相同的 data 函数规则，这样每个实例都得到全新的状态",
      "混入不能有 data"
    ],
    "correctIndex": 2,
    "explanation": "混入的 data 遵循组件规则：函数为每个实例返回一个新对象，然后再与本地 data 合并。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Vue 3 的混入中，自定义选项适用什么合并策略？",
    "options": [
      "自定义选项默认按子级优先合并，除非在 Vue 的配置中设置了策略（config.optionMergeStrategies 属于 Vue 2）",
      "自定义选项会被忽略",
      "所有自定义选项都会拼接",
      "Vue 3 移除了全局的 optionMergeStrategies；对于自定义键，默认是子级覆盖"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 取消了全局的合并策略自定义；未指定的选项默认由组件的值覆盖混入的值。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "在选项式 API 中，`methods` 被提取出来并在之后调用时是如何绑定的？",
    "options": [
      "方法会自动绑定到组件实例",
      "不绑定；`this` 会变成 undefined 或全局对象",
      "方法把 props 作为 this",
      "它们绑定到 DOM 元素"
    ],
    "correctIndex": 0,
    "explanation": "Vue 会把方法绑定到实例，因此 `const fn = this.method; fn()` 仍然作用于该组件。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Vue 2 中旧的 `destroyed` 钩子在 Vue 3 选项式 API 中叫什么？",
    "options": [
      "onDestroyed",
      "unmounted",
      "removed",
      "teardown"
    ],
    "correctIndex": 1,
    "explanation": "为了与组合式 API 的命名保持一致，Vue 3 把 destroyed/beforeDestroy 重命名为 unmounted/beforeUnmount。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "选项式 API 在实例的哪里暴露响应式数据？",
    "options": [
      "在 window 上",
      "仅在模板中",
      "通过 this.$data 以及直接按键访问（代理）",
      "仅通过 props"
    ],
    "correctIndex": 2,
    "explanation": "data 的键会被代理到实例上，因此 this.count 读写的就是响应式属性，而 $data 持有原始对象。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "reactivity"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "选项式 API 的 `computed` 与每次渲染都调用方法有何不同？",
    "options": [
      "行为完全相同",
      "方法会被缓存",
      "计算属性是异步运行的",
      "计算属性根据响应式依赖进行缓存；方法在每次渲染时重新运行"
    ],
    "correctIndex": 3,
    "explanation": "computed 选项会创建带缓存的派生值，并在依赖变化时失效，这与每次渲染都调用方法不同。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "`watch` 选项的处理函数对于 `\"user.name\"` 这样的点分路径会收到什么？",
    "options": [
      "user.name 的新值和旧值，且 this 绑定到实例",
      "仅 user 对象",
      "事件对象",
      "路由"
    ],
    "correctIndex": 0,
    "explanation": "路径侦听器会解析出嵌套值，并以绑定实例的方式传入 (newVal, oldVal)。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Vue 3 中移除了哪个选项式 API 选项（暂且不谈过滤器）？",
    "options": [
      "`beforeCreate`",
      "事件参数选项 `$listeners` 被合并或作为独立属性移除（attrs 已包含监听器）",
      "mounted",
      "props"
    ],
    "correctIndex": 1,
    "explanation": "Vue 3 把 $listeners 合并进了 $attrs：监听器就是普通的透传属性，因此组件不再读取单独的 $listeners。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "emits"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "在选项式 API 中，什么时候 `mounted` 是做 DOM 测量的安全位置？",
    "options": [
      "在服务端渲染时始终如此",
      "仅在渲染之前",
      "在客户端完成首次 DOM 插入之后，这一点与 created 不同",
      "从不可以；应使用 updated"
    ],
    "correctIndex": 2,
    "explanation": "在客户端，mounted 发生在首次补丁之后，此时 ref 和 DOM 已经存在（服务端渲染没有 mounted）。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "在更新流程中，选项式 API 的 `props` 与内部 data 有何不同？",
    "options": [
      "属性是可写的本地状态",
      "属性在创建时复制一次",
      "属性通过 this.$emit 更新",
      "属性来自父组件，变化由父组件带着新值重新渲染而向下传递"
    ],
    "correctIndex": 3,
    "explanation": "属性是由父组件刷新的只读输入；内部 data 则是实例自己拥有的可变状态。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "props"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "选项式 API 历来提供什么来访问根实例或应用实例？",
    "options": [
      "this.$root 仍然存在，指向根组件实例",
      "根访问已被完全移除",
      "Window.app",
      "this.$parent 就是根"
    ],
    "correctIndex": 0,
    "explanation": "$root 仍保留用于访问根实例，不过相比沿着组件树向上查找，更推荐 provide/inject 和状态库。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "为什么在选项式 API 中按选项类型组织相关逻辑会不利于大型组件？",
    "options": [
      "这总是没问题",
      "同一功能的代码会分散在 data、computed、watch、methods 等相距较远的块中",
      "选项会禁止复用",
      "方法不能调用计算属性"
    ],
    "correctIndex": 1,
    "explanation": "按选项种类拆分会让同一个功能分散在对象的各处，这促使人们为复杂逻辑采用组合式的组织方式。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "在普通的 `setup(props, context)` 函数中，上下文暴露了哪些内容？",
    "options": [
      "路由",
      "DOM 元素",
      "attrs、slots 和 emit（没有 this）",
      "全局 mixin"
    ],
    "correctIndex": 2,
    "explanation": "setup 上下文提供 slots/attrs/emit，而不依赖 `this`，以函数形式对应实例的能力。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "在非 SFC 组件中，setup() 必须返回什么，模板/渲染才能使用状态？",
    "options": [
      "仅 props",
      "实例",
      "始终是一个 Promise",
      "渲染函数，或模板/渲染所访问的绑定对象"
    ],
    "correctIndex": 3,
    "explanation": "返回渲染函数会直接使用闭包状态；返回绑定对象则通过同名解析将其暴露给编译后的模板。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "每个组件实例中 setup() 运行多少次？",
    "options": [
      "一次，在等同于 created 阶段的工作完成之前",
      "每次渲染",
      "每次 prop 变化时",
      "仅在服务端"
    ],
    "correctIndex": 0,
    "explanation": "setup 是初始化：每个实例运行一次，建立后续更新会复用的 ref 和副作用。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "setup() 内部的 `this` 是什么？",
    "options": [
      "组件实例代理",
      "在模块/严格上下文中为 undefined（没有作为 this 的实例）",
      "父组件",
      "DOM 根节点"
    ],
    "correctIndex": 1,
    "explanation": "组合式 API 刻意避开 `this`；需要时通过 getCurrentInstance 这类显式 API 访问实例。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "在没有 3.5 变换的经典 setup 中，为什么解构响应式 props 是不谨慎的做法？",
    "options": [
      "它总是安全的",
      "props 无法被解构",
      "普通解构会快照值并丢失响应性，除非使用 toRefs 或 getter",
      "解构会自动创建 ref"
    ],
    "correctIndex": 2,
    "explanation": "3.5 之前的解构 props 是在 setup 时冻结的普通值；toRefs 或 getter 访问才能保留更新（3.5 及以上的解构有特殊处理）。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "setup 中的 `getCurrentInstance()` 能做什么，为什么直接使用它不被提倡？",
    "options": [
      "替代 props",
      "DOM 查询",
      "路由访问",
      "为高级集成访问内部实例；因为会耦合内部实现而不被提倡"
    ],
    "correctIndex": 3,
    "explanation": "它为框架级代码暴露内部实例（uid、proxy 等）；应用代码应优先使用 props/attrs/emits/composables。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "与选项式方法相比，组合式 API 的钩子如何处理清理？",
    "options": [
      "清理钩子（onUnmounted/onBeforeUnmount）与创建逻辑注册在同一个函数中",
      "不需要清理",
      "只能通过 beforeDestroy 清理",
      "只有服务端需要清理"
    ],
    "correctIndex": 0,
    "explanation": "在同一个组合式函数中创建与销毁（onMounted/onUnmounted 成对）能让资源生命周期集中在一处。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "在普通（非 SFC）组件中，setup() 可以没有 Suspense 而异步吗？",
    "options": [
      "完全可以",
      "它会像异步 setup 一样挂起：需要 Suspense 边界来处理待定界面",
      "仅在测试中",
      "仅与 defineAsyncComponent 一起"
    ],
    "correctIndex": 1,
    "explanation": "异步 setup 在渲染函数组件中行为相同：由祖先 Suspense 处理待定/回退状态。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "与手动 setup() 相比，`<script setup>` 编译掉了什么？",
    "options": [
      "钩子",
      "响应性",
      "用于暴露绑定、props/emits 宏与名称推断的样板代码",
      "模板"
    ],
    "correctIndex": 2,
    "explanation": "script setup 是语法糖：顶层绑定会被自动暴露，宏取代了手动声明。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "sfc"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "在组合式 API 的大型组件中，应如何组织共享逻辑？",
    "options": [
      "一个包含所有内容的巨型 setup",
      "全局变量",
      "展开 mixin",
      "提取按功能划分的组合式函数并在 setup 中调用，组合它们返回的状态"
    ],
    "correctIndex": 3,
    "explanation": "按功能划分的组合式函数把相关的状态和副作用放在一起，并可独立测试，这是相对选项式 API 的主要组织优势。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "composables"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "SFC 中普通（非作用域）的 `<style>` 块有什么作用？",
    "options": [
      "SFC 被引入后，其选择器对整个文档全局生效",
      "仅应用于自身模板",
      "构建时被移除",
      "只给插槽设置样式"
    ],
    "correctIndex": 0,
    "explanation": "非作用域样式会被当作普通全局 CSS，因此作者必须为选择器加命名空间以避免样式泄漏。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "作用域 SFC 样式中的 `:slotted(selector)` 针对什么？",
    "options": [
      "父元素",
      "由父组件通过插槽传入的元素，作用域样式通常无法触及它们",
      "仅根元素",
      "服务端渲染的文本"
    ],
    "correctIndex": 1,
    "explanation": "插槽内容带有父级作用域，因此 :slotted() 是作用域样式为插槽提供的元素设置样式的出口。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "slots"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "作用域样式中的 `:global(selector)` 有什么作用？",
    "options": [
      "仅作用于 body",
      "作用于父级",
      "让该选择器脱离作用域（真正的全局规则）",
      "禁用 CSS"
    ],
    "correctIndex": 2,
    "explanation": ":global() 将规则标记为有意全局，即使在作用域块内也是如此，适用于传送出去的浮层等元素。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "SFC 的 style/script 块上的 `lang=\"scss\"` 需要什么？",
    "options": [
      "什么都不需要；预处理器是内置的",
      "仅生产构建",
      "Vue 运行时支持",
      "已配置的预处理器（如 sass 包）和 Vite 集成"
    ],
    "correctIndex": 3,
    "explanation": "lang 属性会委托给外部预处理器；缺少对应包会导致构建错误，而不是静默回退。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "`<style src=\"./reset.css\">` 有什么作用？",
    "options": [
      "将该外部样式表作为该 SFC 块加载",
      "导入一个 JS 模块",
      "注册一个组件",
      "运行时什么都不做，仅在开发环境有效"
    ],
    "correctIndex": 0,
    "explanation": "src 在构建时把外部文件拉入该块，是无需复制即可共享普通 CSS 的方式。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "一个 SFC 中允许同时存在 `<script>` 和 `<script setup>` 吗？",
    "options": [
      "绝不允许",
      "允许：普通 script 用于 options/name/export，setup 用于组合式逻辑",
      "每个文件只能有一个 script 标签",
      "仅限 Vue 2"
    ],
    "correctIndex": 1,
    "explanation": "普通 script 块可以与 script setup 共存，通常存放 name 等默认导出选项，而 setup 存放逻辑。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "仅编辑模板时，Vue SFC 的 HMR 会保留什么？",
    "options": [
      "什么都不保留；总是整页刷新",
      "状态重置为默认值",
      "仅模板/样式热更新时，组件状态会被保留",
      "仅 devtools 更新"
    ],
    "correctIndex": 2,
    "explanation": "SFC 的 HMR 就地修补模板和样式，保留实例状态，这也是 SFC 开发体验愉快的原因之一。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "SFC 中的自定义块是什么（例如 `<i18n>`）？",
    "options": [
      "标准 Vue 块",
      "路由定义",
      "插槽",
      "由自定义 Vite 插件/工具处理的非标准顶层块"
    ],
    "correctIndex": 3,
    "explanation": "任何额外的顶层块都是供工具（i18n JSON、文档）提取的自定义块；Vue 核心会忽略未知块。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "为什么作用域样式会添加类似 `data-v-1a2b3c` 的数据属性？",
    "options": [
      "给选择器加上该属性后缀，使规则只匹配该组件的元素",
      "用于分析统计",
      "用于注册组件",
      "用于 SSR id"
    ],
    "correctIndex": 0,
    "explanation": "每个组件独有的哈希属性在不重命名 CSS 模块的情况下限定了选择器作用域，以略微提高特异性换取简单性。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "在 SFC 中，顶层的 `import` 何时被提升/可用？",
    "options": [
      "仅在挂载之后",
      "它们是模块导入，在 setup 运行前求值，可供 setup 和模板使用",
      "仅在模板中通过脚本文本使用",
      "import 是运行时调用"
    ],
    "correctIndex": 1,
    "explanation": "SFC 的 script 是一个模块：import 在模块加载时执行，其绑定供给 setup 以及（对 script setup 而言）模板作用域。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "`toRefs(reactiveObj)` 返回的每个 ref 链接到什么？",
    "options": [
      "该属性的快照副本",
      "计算缓存",
      "同一个响应式属性，双向保持同步",
      "父组件"
    ],
    "correctIndex": 2,
    "explanation": "toRefs 创建绑定到源对象属性的 ref，因此写 ref.value 会更新对象，反之亦然。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "当 key 不存在时，`toRef(obj, \"key\")` 返回什么？",
    "options": [
      "立即抛出异常",
      "整个对象",
      "一个响应式空对象",
      "一个 ref，其 value 在属性出现/变化前为 undefined"
    ],
    "correctIndex": 3,
    "explanation": "toRef 绑定到可能不存在的属性；读取得到 undefined，之后通过该 ref 赋值会以响应式方式创建该键。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "当给 `toRefs` 传入普通（非响应式）对象时会发生什么？",
    "options": [
      "会创建 ref，但不会链接到响应式更新（开发环境会警告源应为响应式）",
      "它会神奇地使其变为响应式",
      "返回 undefined",
      "它会深度克隆"
    ],
    "correctIndex": 0,
    "explanation": "链接需要响应式源；普通对象的 ref 持有的是分离的值，Vue 会警告输入不是响应式的。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "`toRefs(readonlyObj)` 的行为如何？",
    "options": [
      "ref 可自由写入",
      "返回的 ref 是这些属性的只读视图",
      "它会解包为原始对象",
      "它会抛出异常"
    ],
    "correctIndex": 1,
    "explanation": "toRefs 保留只读性：由只读代理派生的 ref 与源一样拒绝写入。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "readonly"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "可以直接把 `toRefs(state)` 的结果传给期望多个 ref 的函数吗？",
    "options": [
      "只能通过 props",
      "不可以，toRefs 返回普通值",
      "可以，每个属性都是可传递的独立 ref",
      "一次只能传一个 ref"
    ],
    "correctIndex": 2,
    "explanation": "返回的对象是一袋 ref，非常适合从组合式函数返回，或展开到模板中而不丢失同步。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "composables"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "`toRef(() => props.count)`（getter 形式）为组合式函数提供了什么？",
    "options": [
      "一次性快照",
      "一个 emit",
      "只读副本",
      "一个跟踪 getter 结果并保持响应性的 ref"
    ],
    "correctIndex": 3,
    "explanation": "基于 getter 的 toRef 把产生响应式值的函数变成 ref，使组合式函数的输入在 props 变化时保持实时。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "通过 toRef 重新赋值整个嵌套对象会写回源属性吗？",
    "options": [
      "会；ref.value = newObj 会以响应式方式替换源属性",
      "不会，ref 只能读取",
      "只能写入原始值",
      "写入会进入副本"
    ],
    "correctIndex": 0,
    "explanation": "toRef 的 ref 是指向属性槽位的双向绑定，包括对象替换，仍会通知依赖者。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "为什么在经典 setup 中 `const { count } = toRefs(props)` 比直接解构 props 更安全？",
    "options": [
      "两者完全相同",
      "toRefs 让 props 变成跟踪父级更新的 ref，而普通解构会冻结值",
      "props 是特殊的响应式对象",
      "解构 props 是被禁止的"
    ],
    "correctIndex": 1,
    "explanation": "把 props 映射为 toRefs 条目会按属性保留响应式链接；普通解构复制的是当前的原始值。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "对于之后添加到响应式对象上的键，`toRefs` 会怎么处理？",
    "options": [
      "已返回的对象会自动获得它们",
      "它会抛出异常",
      "toRefs 在调用时快照键；新键需要再次调用 toRefs/toRef",
      "新键会自动以 ref 形式出现"
    ],
    "correctIndex": 2,
    "explanation": "toRefs 只枚举一次当前的键，因此之后添加的属性不会追溯性地出现在返回的集合中。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "`toRef(sourceRef)` 与 `toRef(obj, key)` 有何不同？",
    "options": [
      "没有实质区别",
      "toRef(obj,key) 忽略响应性",
      "toRef(ref) 会永久解包",
      "对 ref 调用 toRef 会返回一个通过相同容器语义链接到其 .value 的 ref"
    ],
    "correctIndex": 3,
    "explanation": "两种形式都创建绑定属性的 ref：当源是 ref 时，绑定的槽位就是它的 value，从而保留双向同步。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "`shallowReadonly(obj)` 会让什么变成只读？",
    "options": [
      "只有顶层对象；嵌套对象仍可修改",
      "深度全部只读",
      "只有数组",
      "什么都不做，它只是个 ref"
    ],
    "correctIndex": 0,
    "explanation": "shallowReadonly 会冻结根代理的写入，而嵌套对象仍保持普通/可修改状态，这与 shallowReactive 的深度行为一致。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "对于一个包装了只读对象的 ref，`isReadonly(x)` 会返回什么？",
    "options": [
      "始终返回 false",
      "如果 ref/代理链是只读的，则返回 true",
      "undefined",
      "原始值"
    ],
    "correctIndex": 1,
    "explanation": "isReadonly 会解包到足以识别只读代理和只读 ref 的程度，在规范化 MaybeRefOrGetter 输入时很有用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "只读代理可以用作模板数据源吗？",
    "options": [
      "不行，模板禁止只读",
      "只能在 toRaw 之后",
      "可以，读取/副作用正常工作；只有写入会被阻止/警告",
      "仅在服务端"
    ],
    "correctIndex": 2,
    "explanation": "只读代理在包装读取时保留了追踪，因此模板可以渲染它；修改尝试会发出警告并被忽略。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "templates"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "`readonly(ref)` 会产出什么？",
    "options": [
      "一个普通快照",
      "一个错误",
      "一个响应式副本",
      "一个只读 ref：其 .value 写入被阻止，但读取会追踪原始对象"
    ],
    "correctIndex": 3,
    "explanation": "用 readonly 包装 ref 会返回一个类似 ref 的只读视图，这是以只读方式提供共享状态的标准做法。",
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
    "question": "在开发环境下，尝试对深度只读代理进行嵌套写入时会发生什么？",
    "options": [
      "会发出警告，且写入被阻止",
      "静默成功",
      "根对象被解冻",
      "只有数组会警告"
    ],
    "correctIndex": 0,
    "explanation": "深度只读会递归包装嵌套读取，因此 ro.nested.x = ... 会发出警告并保持值不变。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "`toRaw(readonlyObj)` 会绕过只读保护吗？",
    "options": [
      "是的，这是有意为之",
      "它返回原始目标，因此修改它会绕过代理（逃生舱）",
      "ToRaw 会保留只读",
      "ToRaw 会克隆"
    ],
    "correctIndex": 1,
    "explanation": "toRaw 会解包任何代理，包括只读代理；持有原始引用的代码可以修改它，这正是只读只是一种约定性防护、而非安全机制的原因。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "为后代提供 `readonly(state)` 能达到什么目的？",
    "options": [
      "它们获得一个快照",
      "仅限 SSR",
      "实时更新，但写入被阻止/警告，从而把修改集中到提供方",
      "它们反正可以通过 inject 同样地修改"
    ],
    "correctIndex": 2,
    "explanation": "后代通过只读视图对提供方的变化做出响应，而意外的写入只会发出警告，不会破坏共享状态。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "provide-inject"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "当底层源发生变化时，只读对象仍然是响应式的吗？",
    "options": [
      "不是，在包装时就被冻结了",
      "只有数组",
      "仅在挂载前",
      "是的，如果包装的是响应式源，读取会追踪，更新也会传导过来"
    ],
    "correctIndex": 3,
    "explanation": "readonly(ref/reactive) 是一个实时视图：源的修改仍会通知读取者，通过视图写入是唯一被阻止的方向。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "代码应该如何代替直接给只读 prop 对象的嵌套字段赋值？",
    "options": [
      "触发事件 / 调用提供的更新函数，让所有者去修改状态",
      "在生产环境照样修改",
      "悄悄使用 toRaw",
      "只读错误是预期流程"
    ],
    "correctIndex": 0,
    "explanation": "只读表示所有权：应通过事件/操作请求变更，而不是经由共享视图写入。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "props"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "`isProxy(x)` 与 isReadonly/isReactive 有什么区别？",
    "options": [
      "没有区别，是同义词",
      "对于响应式代理和只读代理，isProxy 都为 true；另外两个则报告具体类型",
      "isProxy 只针对 ref",
      "isProxy 检查 DOM"
    ],
    "correctIndex": 1,
    "explanation": "isProxy 是总的判断，而 isReactive/isReadonly 则说明它是哪种代理（或解包 ref 后的代理）。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "watchEffect 在后续运行中如何收集依赖？",
    "options": [
      "永远使用同一套固定集合",
      "它合并所有历史依赖",
      "每次运行都会重新追踪读取，丢弃该次执行中不再读取的依赖",
      "依赖是静态声明的"
    ],
    "correctIndex": 2,
    "explanation": "副作用在每次运行时都会重新收集依赖，因此随着执行路径变化，条件分支会动态地挂载/卸载依赖。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "传给 watchEffect 回调的清理函数会收到什么/做什么？",
    "options": [
      "它是一个 DOM 节点",
      "它是副作用的结果",
      "它会立即停止副作用",
      "一个 onCleanup 注册器，其回调会在重新运行前和停止时执行"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect(fn) 会传入 onCleanup，使上一次运行中的定时器/请求在下一次运行前被清除。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "`flush: \"sync\"` 对 watchEffect 有什么作用？",
    "options": [
      "每当依赖变化时就立即/同步运行",
      "在 DOM 补丁之后运行",
      "防抖 300ms",
      "仅在服务端"
    ],
    "correctIndex": 0,
    "explanation": "同步刷新会在触发它的写入过程中重新运行副作用，这对手动同步 DOM 有用，但如果不小心很容易形成循环。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "与默认的 watchEffect 相比，`watchPostEffect` 有什么不同？",
    "options": [
      "完全相同",
      "后刷新：在 DOM 更新之后运行（类似 flush:\"post\"）",
      "同步刷新变体",
      "仅服务端"
    ],
    "correctIndex": 1,
    "explanation": "watchPostEffect 就是带后刷新的 watchEffect，因此副作用中的 DOM 读取能看到更新后的输出。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "与默认的 watchEffect 相比，`watchSyncEffect` 有什么不同？",
    "options": [
      "后刷新变体",
      "初始时从不运行",
      "同步变体：依赖变化时立即重新运行",
      "仅用于 ref"
    ],
    "correctIndex": 2,
    "explanation": "watchSyncEffect 是同步刷新的 watchEffect 别名，会在触发它的写入过程中重新运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "为什么 watchEffect 会无限地触发自身？",
    "options": [
      "它不会",
      "清理总是能防止循环",
      "副作用是异步的",
      "写入它自己读取的依赖会立即重新调度该副作用"
    ],
    "correctIndex": 3,
    "explanation": "写入自己读取的内容的副作用会形成自我触发的循环，这是 watchEffect 的经典陷阱，需要用不同的源或防护来避免。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "watchEffect 返回的停止句柄提供了怎样的返回值处理？",
    "options": [
      "调用它会停止后续的重新运行并执行清理",
      "它会暂停一个 tick",
      "它返回当前值",
      "它会挂载副作用"
    ],
    "correctIndex": 0,
    "explanation": "与 watch 一样，watchEffect 返回一个停止函数；调用它会分离副作用并执行已注册的清理。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "在组件中，watchEffect 的首次运行是什么时候？",
    "options": [
      "卸载之后",
      "在 setup 期间立即运行（收集依赖），但依赖 DOM 的副作用受刷新时机影响",
      "仅在点击时",
      "仅在 prop 变化时"
    ],
    "correctIndex": 1,
    "explanation": "副作用会立刻执行一次以收集依赖；后刷新变体会把对 DOM 敏感的工作推迟到挂载/渲染之后。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "lifecycle"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "watchEffect 的清理函数与组件卸载如何交互？",
    "options": [
      "清理函数会被丢弃",
      "清理函数只在重新运行时执行",
      "已注册的清理会在停止/卸载时执行，与 onUnmounted 的清理一致",
      "卸载后的副作用会继续运行"
    ],
    "correctIndex": 2,
    "explanation": "组件作用域的副作用会在卸载时停止，这会调用它们的 onCleanup 回调进行最终的清理。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "lifecycle"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "watchEffect 不适合哪类任务？",
    "options": [
      "根据 ref 同步派生的 DOM 属性",
      "记录依赖变化（不需要旧值）",
      "在查询 ref 变化时发起请求",
      "在模板中替代 computed 来表示纯派生值"
    ],
    "correctIndex": 3,
    "explanation": "纯派生应放在 computed 中（有缓存、返回值）；watchEffect 用于不需要旧值/新值配对的副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "computed"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "nextTick 的回调/后续处理会加入哪个队列？",
    "options": [
      "渲染后任务队列，在当前刷新/下一个微任务检查点之后解析",
      "setTimeout 宏任务队列",
      "网络队列",
      "仅动画帧队列"
    ],
    "correctIndex": 0,
    "explanation": "nextTick 在 Vue 刷新完待处理的渲染任务之后才解析，因此等待它能保证 DOM 反映了先前的状态写入。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "为什么在状态改变后立即读取 DOM 测量值在同步阶段并不可靠？",
    "options": [
      "DOM 读取是被禁止的",
      "重新渲染的补丁是异步排队的；在刷新之前 DOM 仍显示旧状态",
      "法律规定必须使用 nextTick",
      "测量只能在 onMounted 中工作"
    ],
    "correctIndex": 1,
    "explanation": "状态写入只是安排渲染，而不是立即打补丁，因此在测量更新后的布局前应先 await nextTick()。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "`await nextTick()` 对组件更新能保证什么？",
    "options": [
      "永远保证所有未来的更新",
      "服务端的 Promise 已解析",
      "到目前排队的待处理更新都已刷新到 DOM",
      "事件被重放"
    ],
    "correctIndex": 2,
    "explanation": "该 Promise 在当前任务刷新后解析，这是许多测试/组件在断言 DOM 之前依赖的检查点。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "当注册多个 nextTick 回调时，它们按什么顺序运行？",
    "options": [
      "逆序",
      "DOM 顺序",
      "随机",
      "按在刷新内的注册顺序"
    ],
    "correctIndex": 3,
    "explanation": "回调在刷新后按先进先出排队，保持代码等待/注册它们的顺序。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "nextTick 与 v-if 切换及 ref DOM 查询如何交互？",
    "options": [
      "在切换 show=true 之后，新节点只有在 nextTick 刷新后才存在",
      "新元素立即可查询",
      "查询会返回前一个节点，直到卸载",
      "nextTick 会创建元素"
    ],
    "correctIndex": 0,
    "explanation": "条件创建属于待处理的补丁的一部分，因此在刷新完成之前，同步的 querySelector 查询不到它。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "nextTick 可以在组件之外使用吗（例如在组合式函数工具中）？",
    "options": [
      "不行，只能在组件中使用",
      "可以，它是通用的 nextTick 调度 API，与实例无关",
      "只能在 onMounted 中",
      "只能在测试中"
    ],
    "correctIndex": 1,
    "explanation": "nextTick 是应用级的调度工具，凡代码需要刷新后检查点时都可以使用。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "composables"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "当传入一个返回值的回调时，nextTick 会解析成什么？",
    "options": [
      "回调被忽略",
      "始终是 undefined（回调形式没有返回通道）",
      "返回的 Promise 会以回调结果解析（在类似地使用 Promise 形式时）",
      "DOM 元素"
    ],
    "correctIndex": 2,
    "explanation": "Promise 形式的 nextTick().then 可以自然地链式调用；回调形式只是把回调安排在刷新之后。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "为什么 Vue Test Utils 的测试常在 trigger 之后 `await nextTick()`？",
    "options": [
      "它能加速测试",
      "它替代了断言",
      "它挂载了 stub",
      "DOM/状态断言需要等待触发后排队的刷新完成"
    ],
    "correctIndex": 3,
    "explanation": "异步渲染意味着交互后的断言必须等待刷新（正因如此，trigger 本身也返回一个 Promise）。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "testing"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "nextTick 会等待同一周期中排队的 watcher 后刷新副作用吗？",
    "options": [
      "会，后刷新任务属于 nextTick 所等待的那次刷新",
      "从不",
      "仅同步 watcher",
      "仅在开发环境"
    ],
    "correctIndex": 0,
    "explanation": "后刷新 watcher 作为同一次刷新的一部分运行，因此 nextTick 的后续处理也能看到它们的 DOM 效果。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "watchers"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "用忙等待（while 循环）代替 nextTick 等待 DOM 更新有什么问题？",
    "options": [
      "没有问题",
      "它会阻塞事件循环，使排队的刷新永远无法运行",
      "它更快",
      "它强制同步渲染"
    ],
    "correctIndex": 1,
    "explanation": "渲染任务是微任务调度的；阻塞事件循环会使它们得不到执行，而等待 nextTick 则会交出控制权，让刷新得以发生。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "命名路由 `router.push({ name: \"user\", params: { id: 7 } })` 会做什么？",
    "options": [
      "按组件名称匹配",
      "重新加载页面",
      "导航到名为 user 的路由记录，并根据 params 构建其路径",
      "仅设置查询参数"
    ],
    "correctIndex": 2,
    "explanation": "命名导航按名称解析路由记录，并将 params 插值到其路径模式中，从而避免手动拼接 URL。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "`router.push` 和 `router.replace` 之间有什么区别？",
    "options": [
      "push 会重新加载，replace 不会",
      "replace 仅用于查询参数",
      "两者都会添加历史记录",
      "push 添加一条历史记录（返回可回到上一页）；replace 替换当前记录"
    ],
    "correctIndex": 3,
    "explanation": "两者的历史语义不同：push 创建新的返回栈记录，而 replace 覆盖当前记录。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "`route.query` 与 `route.params` 分别包含什么？",
    "options": [
      "params 是路径模式片段；query 是 ?k=v 部分，被解析为字符串或数组",
      "两者都是 URL 片段",
      "query 是哈希",
      "params 是 POST 请求体"
    ],
    "correctIndex": 0,
    "explanation": "路径 params 来自路径中的 :param 模式，而 query 值来自 URL 的搜索字符串。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "路由记录的 `meta` 字段提供什么？",
    "options": [
      "仅 HTML meta 标签",
      "每条记录任意自定义数据（requiresAuth、title），在守卫中通过 route.meta 读取",
      "组件 props",
      "CSS"
    ],
    "correctIndex": 1,
    "explanation": "meta 是自由格式的记录元数据，惯例上在守卫中检查它以实现鉴权、布局或标题行为。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "除了允许/阻止之外，beforeEach 守卫还能做什么？",
    "options": [
      "仅记录日志",
      "自动重新加载",
      "返回 false 取消，返回路由位置重定向，或不返回/返回 true 继续",
      "挂载组件"
    ],
    "correctIndex": 2,
    "explanation": "守卫的返回值引导导航：false 取消，路由位置则重定向，undefined/true 继续。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "路由记录上的 `props: true` 会做什么？",
    "options": [
      "传递所有 props",
      "需要 TypeScript",
      "启用 SSR",
      "将路由 params 映射为组件 props"
    ],
    "correctIndex": 3,
    "explanation": "使用 props:true 时，匹配到的 params 会成为组件 props，从而避免在页面组件中调用 useRoute()。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "props"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "嵌套（子）路由用于什么？",
    "options": [
      "在父组件嵌套的 <router-view> 中渲染子视图，并组合路径",
      "重复路由",
      "回退重定向",
      "查询解析"
    ],
    "correctIndex": 0,
    "explanation": "子路由渲染到父级的内部 router-view 中，并继承父级路径前缀，从而组织布局。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "通配模式 `:pathMatch(.*)*` 会做什么？",
    "options": [
      "不匹配任何内容",
      "捕获任何其他未匹配的路径，用于 404 路由",
      "仅匹配根路径",
      "校验 params"
    ],
    "correctIndex": 1,
    "explanation": "放在最后的通配参数记录处理未知 URL，通常会渲染 NotFound 视图。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "如何在组件中响应式地读取当前的 fullPath？",
    "options": [
      "仅在 setup 时读取一次 route.fullPath",
      "仅轮询 window.location",
      "useRoute() 返回的路由对象是响应式的；对 route.fullPath 使用 watch/computed 即可更新",
      "路由器不发出任何变更"
    ],
    "correctIndex": 2,
    "explanation": "useRoute 返回的路由对象是响应式的，因此对其字段使用计算属性或侦听器即可跟踪导航。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "reactivity"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "`scrollBehavior` 的 savedPosition 参数提供什么？",
    "options": [
      "查询对象",
      "新的路由 params",
      "一个 DOM 元素",
      "前进/后退时的滚动恢复数据（历史位置）；返回 false 则不启用浏览器行为"
    ],
    "correctIndex": 3,
    "explanation": "在历史导航时，Vue Router 会传入 savedPosition，使应用可以恢复滚动位置而不是重置到顶部。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "`defineStore(\"id\", () => {...})`（setup store）从 setup 函数返回什么？",
    "options": [
      "返回的 state refs/reactive、getters（computed）和 actions 会成为 store 的对外接口",
      "仅 actions",
      "DOM 元素",
      "路由记录"
    ],
    "correctIndex": 0,
    "explanation": "setup store 会暴露 setup 返回的一切：refs 成为 state，computed 成为 getters，函数成为 actions。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "`storeToRefs(store)` 保留了解构时会丢失的什么？",
    "options": [
      "什么都不保留",
      "解构时 state 和 getters 的响应性",
      "action 绑定",
      "SSR"
    ],
    "correctIndex": 1,
    "explanation": "storeToRefs 将 state/getters 转换为 refs，使解构后的绑定保持响应式；actions 应直接解构（它们已绑定）。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "当两个组件使用相同的 Pinia store id 时会发生什么？",
    "options": [
      "两个独立的 store",
      "第二次使用时出错",
      "它们共享同一个 store 实例（每个 pinia/应用一个单例）",
      "每次挂载各得到一个副本"
    ],
    "correctIndex": 2,
    "explanation": "Pinia store 在应用内按 id 是单例，因此组件共享同一个响应式状态对象。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "在选项式 store 上 `$reset()` 会做什么？",
    "options": [
      "清空 localStorage",
      "移除 getters",
      "注销 store",
      "通过重新运行 state() 将状态恢复为初始值"
    ],
    "correctIndex": 3,
    "explanation": "$reset 将选项式 store 的状态重新初始化为 state() 的默认值，便于登出或测试隔离。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "通过 `store.$subscribe(cb)` 订阅会观察到什么？",
    "options": [
      "状态变更（可带 detached/shared 等选项）",
      "路由变化",
      "DOM 点击",
      "构建事件"
    ],
    "correctIndex": 0,
    "explanation": "$subscribe 回调在状态变更时触发，并携带变更描述符，类似于作用域限定在 store 的侦听器。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "watchers"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Pinia 插件如何扩展 store？",
    "options": [
      "不能扩展",
      "pinia.use(({store}) => {...}) 可以为每个 store 添加属性、actions 或订阅",
      "插件就是路由",
      "只有 devtools 使用插件"
    ],
    "correctIndex": 1,
    "explanation": "插件在 store 创建时挂钩以增强 store（持久化、日志），而无需修改每个定义。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "函数形式的 `$patch` 与对象形式有何不同？",
    "options": [
      "没有区别",
      "它需要 actions",
      "它接收草稿状态，可修改嵌套字段，然后作为一次补丁应用",
      "它克隆为原始对象"
    ],
    "correctIndex": 2,
    "explanation": "函数式补丁提供可变的草稿访问以便进行嵌套编辑，同时仍按每次补丁通知订阅者一次。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "`createPinia()` 必须安装在哪里？",
    "options": [
      "在每个组件中",
      "在 localStorage 中",
      "仅在路由器上",
      "在组件使用 store 之前，通过 app.use(pinia) 安装在应用上"
    ],
    "correctIndex": 3,
    "explanation": "pinia 实例为应用提供 store 作用域；useStore 调用会针对已安装（或激活）的 pinia 解析。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Pinia actions 在 `this` 方面的作用是什么？",
    "options": [
      "actions 是绑定到 store 的方法，因此 this 指向 store 的 state、getters 或其他 actions",
      "actions 不能使用 this",
      "actions 是脱离的普通函数",
      "this 是组件"
    ],
    "correctIndex": 0,
    "explanation": "store 的 actions 以绑定到 store 的 this 运行，使其能像 store 对象上的方法一样在 action 内进行跨字段更新。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Pinia 如何与 Vue Devtools 集成？",
    "options": [
      "完全不集成",
      "使用插件/devtools 配置时，store 会出现在 Devtools 中，支持状态检查和时间旅行/快照功能",
      "Devtools 取代 Pinia",
      "仅在测试中"
    ],
    "correctIndex": 1,
    "explanation": "Pinia 将其 store 注册到 Vue Devtools，因此开发期间可以检查和操作 state、getters 和 actions。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "devtools"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Vue Devtools 的组件树对选中的组件显示什么？",
    "options": [
      "仅其 HTML",
      "CSS 规则",
      "props、emits/事件、注入值、setup 状态以及渲染的 DOM 层级",
      "路由表"
    ],
    "correctIndex": 2,
    "explanation": "选中树节点会显示其响应式、prop 和 inject 状态，因为 Devtools 读取的是运行中实例的数据。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "为什么 Devtools 需要开发构建 / devtools 钩子？",
    "options": [
      "生产构建会将其内联",
      "只有 Chrome 支持",
      "它需要联网",
      "Devtools 挂钩到 __VUE_DEVTOOLS_GLOBAL_HOOK__，而开发构建会暴露它；生产应用不会注册同样的内省"
    ],
    "correctIndex": 3,
    "explanation": "该扩展通过 dev Vue 构建安装的全局钩子进行通信，因此检查和编辑只是开发环境的能力。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "在 Devtools 状态面板中可以实时编辑什么？",
    "options": [
      "所选组件的本地 ref/reactive 值，会立即反映在应用中",
      "构建产物",
      "磁盘上的源文件",
      "Git 历史"
    ],
    "correctIndex": 0,
    "explanation": "Devtools 可以写回实例状态，使运行中的应用成为实时的值实验室。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Devtools 时间线记录什么？",
    "options": [
      "仅网络请求",
      "会话期间的组件事件、Pinia 变更、路由导航和自定义计时条目",
      "覆盖率报告",
      "构建步骤"
    ],
    "correctIndex": 1,
    "explanation": "时间线各层按时间捕获框架级事件，在开发中将渲染、store 和导航关联起来。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Devtools 如何从页面 DOM 中找到组件？",
    "options": [
      "通过 CSS 类",
      "通过猜测文件名",
      "选择元素/拾取器模式会为悬停的 DOM 高亮其所属的组件实例",
      "仅通过搜索输入框"
    ],
    "correctIndex": 2,
    "explanation": "拾取器将 DOM 节点映射回其组件实例，连接渲染输出与源组件身份。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Devtools 对组件发出的事件显示什么？",
    "options": [
      "什么都不显示",
      "构建警告",
      "仅原生 DOM 事件",
      "在组件检查器/时间线中显示发出的事件名称和载荷"
    ],
    "correctIndex": 3,
    "explanation": "事件选项卡列出自定义 emits 及其载荷，无需 console 日志即可验证子到父的通信。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Devtools 如何帮助诊断意外的重新渲染？",
    "options": [
      "性能/渲染跟踪和组件检查可在开发中显示更新原因",
      "无法诊断",
      "它会自动修复渲染",
      "仅在生产环境中的时间线"
    ],
    "correctIndex": 0,
    "explanation": "渲染/性能检查会揭示哪些组件更新以及原因，补充 onRenderTriggered 调试。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "除扩展之外，还有什么前提条件有助于 Devtools 附加到 Vite Vue 应用？",
    "options": [
      "哈希历史",
      "应用必须运行启用了 devtools 的 Vue 构建（开发环境默认启用），并且扩展或独立版必须连接",
      "禁用 SSR",
      "必须使用 TypeScript"
    ],
    "correctIndex": 1,
    "explanation": "开发构建会暴露 Devtools 所需的钩子；生产构建会移除这些探测代码，因此开发服务器是常规目标。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vite"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "在 Devtools 中编辑 prop 值会做什么？",
    "options": [
      "永久修改父级源码",
      "重新编译 SFC",
      "在本地覆盖该值以便检查，直到父级下次渲染（props 仍归父级所有）",
      "更新所有实例"
    ],
    "correctIndex": 2,
    "explanation": "Devtools 写入运行中实例的视图以便调试；父级仍是所有者，会在下次更新时覆盖。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "Devtools 对被 KeepAlive 缓存的组件提供什么诊断？",
    "options": [
      "什么都不提供",
      "它会被传送",
      "它会从树中删除",
      "它可以在停用状态下被选中，显示其保留的状态以及已激活/已停用状态"
    ],
    "correctIndex": 3,
    "explanation": "缓存的实例在 Devtools 中仍可检查，从而验证跨停用状态的状态保留。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "keep-alive"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "在 Vue Test Utils 中，`shallowMount` 相比 `mount` 做了什么？",
    "options": [
      "默认对子组件打桩，聚焦于被测组件",
      "在没有 DOM 的情况下挂载",
      "仅在服务端运行",
      "跳过 setup"
    ],
    "correctIndex": 0,
    "explanation": "浅渲染会用桩替换子组件，使测试将单元自身的模板/逻辑与后代隔离开来。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "当没有元素匹配时，`wrapper.find(\".msg\")` 返回什么？",
    "options": [
      "null",
      "一个表示未找到的 ErrorWrapper/DOMWrapper，在许多访问时会抛出错误（exists() 为 false）",
      "undefined，可以静默使用",
      "根 wrapper"
    ],
    "correctIndex": 1,
    "explanation": "即使未命中，find 也会返回一个 wrapper；在断言文本/属性之前，exists() 是安全的检查方式。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "在 Vue Test Utils 中，`wrapper.emitted(\"save\")` 返回什么？",
    "options": [
      "仅最后一次的载荷",
      "布尔值",
      "一个数组，每个元素是每次触发 save 时的载荷数组（若没有则为 undefined）",
      "DOM 节点"
    ],
    "correctIndex": 2,
    "explanation": "emitted(event) 会收集每次 emit 的参数数组，使测试能够精确断言次数和载荷。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "emits"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "`mount(Component, { props: {...} })` 配置了什么？",
    "options": [
      "全局 CSS",
      "路由器",
      "仅插槽",
      "传给根组件的 props，就像父组件渲染它一样"
    ],
    "correctIndex": 3,
    "explanation": "mount 的选项模拟父组件渲染：props、插槽、桩以及全局插件/provide 值都可以提供。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "为什么在测试中要 await `wrapper.trigger(\"click\")`？",
    "options": [
      "它返回一个 Promise，在 Vue 的 nextTick 刷新后解决，因此断言能看到更新后的 DOM",
      "trigger 仅是同步的 DOM 操作",
      "它会等待网络",
      "它会挂载惰性组件"
    ],
    "correctIndex": 0,
    "explanation": "Vue 在事件之后异步更新；await trigger/setValue 能让断言与刷新后的渲染保持一致。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "nextTick"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "在 mount 选项中提供 `global.plugins: [pinia]` 会做什么？",
    "options": [
      "没有作用",
      "为挂载的组件树安装 Pinia（或任何插件），类似 app.use",
      "添加 CSS",
      "对子组件打桩"
    ],
    "correctIndex": 1,
    "explanation": "mount 的全局 plugins/provides 选项会复制应用级设置，使依赖 inject/store 的组件能在测试中渲染。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "pinia"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "`wrapper.vm` 在 Vue Test Utils 中的作用是什么？",
    "options": [
      "它是 DOM 元素",
      "它设置 props",
      "它暴露组件实例，用于断言状态/方法",
      "它是路由器"
    ],
    "correctIndex": 2,
    "explanation": "vm 通过实例代理提供对 setup 状态/方法的访问，在 DOM 断言不够用时很有用。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "如何使用 mount 选项测试父组件提供的插槽？",
    "options": [
      "无法测试",
      "插槽总是被打桩",
      "只能通过编辑 DOM",
      "在 mount 选项中传入 `slots: { default: \"<p>hi</p>\" }`（或函数）"
    ],
    "correctIndex": 3,
    "explanation": "mount 的 slots 选项会按原样渲染父组件内容，从父组件一侧验证后备/作用域行为。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "slots"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "`wrapper.setProps({ count: 2 })` 模拟了什么？",
    "options": [
      "父组件以新的 prop 值重新渲染根组件",
      "在输入框中输入",
      "内部变更",
      "Teleport"
    ],
    "correctIndex": 0,
    "explanation": "setProps 像父组件那样更新根组件的 props，然后刷新，从而支持对 prop 变化的断言。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "为什么在组件测试中更倾向于用稳定的测试 id/data-testid 而不是 CSS 结构来查询？",
    "options": [
      "CSS 查询被禁止",
      "稳健的选择器能在标记重构后继续存活，同时仍然定位渲染输出",
      "测试 id 会显示在界面上",
      "它们绕过响应式"
    ],
    "correctIndex": 1,
    "explanation": "语义化/测试 id 查询让测试与偶然的结构解耦，减少模板清理后的脆弱失败。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "为了成功水合，服务器 HTML 与客户端初始渲染之间必须一致的是什么？",
    "options": [
      "无需一致",
      "时间戳可以随意不同",
      "结构和文本必须与服务器输出一致，否则 Vue 会对不匹配发出警告/回退到客户端渲染",
      "只需根标签一致"
    ],
    "correctIndex": 2,
    "explanation": "水合假定输出完全相同而接管服务器 DOM；差异（时间/随机值）会导致不匹配警告并重新渲染受影响的节点。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "`renderToString` 生成什么？",
    "options": [
      "客户端打包产物",
      "一个 Vue 应用实例",
      "仅一个 JSON 载荷",
      "服务端渲染应用的 HTML 字符串"
    ],
    "correctIndex": 3,
    "explanation": "renderToString 在服务器上遍历 SSR 应用，并序列化其渲染出的 HTML 以供响应使用。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "为什么 SSR 应用必须使用 `createSSRApp` 而不是 `createApp` 来进行水合？",
    "options": [
      "createSSRApp 将应用标记为兼容水合的挂载方式，而不是全新的客户端渲染",
      "createApp 无法渲染",
      "SSR 禁止 setup",
      "只是打包器的区别"
    ],
    "correctIndex": 0,
    "explanation": "这个能感知 SSR 的工厂函数会设置水合行为，使客户端附加到服务器 DOM 上，而不是替换它。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "服务器获取数据之后，为了客户端水合必须序列化什么状态？",
    "options": [
      "什么都不需要，客户端总会重新获取",
      "传输已获取的状态（例如 window.__INITIAL_STATE__/payload），使客户端渲染出相同内容而不会出现重新获取的闪烁",
      "仅路由",
      "仅 CSS"
    ],
    "correctIndex": 1,
    "explanation": "服务器获取的数据会嵌入载荷中，因此水合时渲染的值与服务器所用的一致。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "在 SSR 渲染期间，生命周期钩子会发生什么？",
    "options": [
      "全部运行，包括 mounted",
      "都不运行",
      "setup/created 在服务器上运行；mounted/unmounted 等 DOM 钩子在服务器端不运行",
      "只有 onServerPrefetch 独占运行"
    ],
    "correctIndex": 2,
    "explanation": "服务器没有可供挂载的 DOM，因此 mounted 风格的钩子仅在客户端运行，而 setup 逻辑会为序列化而运行。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "`onServerPrefetch` 在 SSR 中用于什么？",
    "options": [
      "客户端路由",
      "事件处理",
      "DOM 测量",
      "在 setup 中等待异步数据，使其在序列化之前就绪"
    ],
    "correctIndex": 3,
    "explanation": "onServerPrefetch 注册 Vue 在 renderToString 期间会等待的 Promise，确保获取的数据进入服务器 HTML。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "在通用（SSR）组件中必须防护哪些仅客户端可用的 API？",
    "options": [
      "对 window/document/localStorage 的访问必须加以防护（仅在客户端或放在 onMounted 中），以避免服务器崩溃",
      "没有",
      "refs",
      "computed"
    ],
    "correctIndex": 0,
    "explanation": "通用组件的 setup 在服务器上运行，那里不存在浏览器全局对象；应防护或推迟此类访问。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "流式渲染（`renderToPipeableStream`/`renderToReadableStream`）相比 renderToString 改进了什么？",
    "options": [
      "没有改进",
      "随着 Suspense 边界解析而逐步发送 HTML（TTFB/首次绘制更早）",
      "更少的水合",
      "不需要服务器"
    ],
    "correctIndex": 1,
    "explanation": "流式渲染会尽早刷新已就绪的部分，因此缓慢的异步部分不会阻塞整个文档响应。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "为什么每个 SSR 请求都必须使用全新的 app/router/store 实例？",
    "options": [
      "仅出于性能",
      "Vue 要求只有一个全局应用",
      "共享单例会将一个用户的状态泄漏到另一个请求中；按请求创建的实例可将它们隔离",
      "水合需要如此"
    ],
    "correctIndex": 2,
    "explanation": "服务器是长期运行且并发的；由工厂按请求创建的应用可防止跨请求的状态污染。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "pinia"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "在 SSR 模板中渲染 `Date.now()` 有什么水合不匹配的风险？",
    "options": [
      "没有风险",
      "仅在开发者工具中",
      "它会被剥离",
      "服务器和客户端的值会相差毫秒/秒，导致不匹配警告和客户端重新渲染"
    ],
    "correctIndex": 3,
    "explanation": "除非固定/序列化，基于时间的输出在服务器渲染和客户端水合之间会产生差异，这是典型的不匹配来源。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Nuxt 的基于文件的路由对 `pages/users/[id].vue` 做什么？",
    "options": [
      "自动生成 /users/:id 路由",
      "被忽略",
      "仅创建一个组件",
      "需要手动调用 router.addRoute"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 扫描 pages/ 目录，将方括号片段映射为动态参数，并自动连接 router-view 的渲染约定。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "在 Nuxt 中，`useFetch` 除了原始 fetch 之外还设计用来处理什么？",
    "options": [
      "仅不缓存任何内容",
      "能感知 SSR 的数据获取，带有载荷传输、按 key 去重/刷新以及水合复用",
      "DOM 事件",
      "路由"
    ],
    "correctIndex": 1,
    "explanation": "useFetch 借助 Nuxt 的载荷在服务器（或客户端）上运行，因此 SSR 数据会在水合时被复用而不是重新获取。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Nuxt 中的 `useState` 提供了什么？",
    "options": [
      "仅组件本地的 ref",
      "路由状态",
      "对 SSR 安全的共享状态，从服务器序列化到客户端",
      "CSS 变量"
    ],
    "correctIndex": 2,
    "explanation": "useState 创建响应式状态，其值会随载荷传输，从而保持服务器/客户端渲染一致。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "在 Nuxt 中，`navigateTo(\"/login\")` 做什么？",
    "options": [
      "重新加载浏览器",
      "挂载布局",
      "设置状态",
      "以编程方式导航，在页面/上下文代码中取代手动调用 router.push"
    ],
    "correctIndex": 3,
    "explanation": "navigateTo 是 Nuxt 的通用导航辅助函数，可在 setup/middleware 中使用，并在允许的情况下处理重定向和外部 URL。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "Nuxt 的布局是做什么用的？",
    "options": [
      "持久的外壳（页眉/页脚），通过 <NuxtLayout> / 默认布局文件包裹页面",
      "CSS 框架",
      "存储定义",
      "仅路由守卫"
    ],
    "correctIndex": 0,
    "explanation": "layouts/ 中的布局文件包裹页面内容，使公共外壳在导航之间保持存在。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Nuxt 中的 `app.vue` 通常包含什么？",
    "options": [
      "仅 CSS",
      "根外壳，包含 <NuxtPage/>（以及可选的布局），路由页面在此渲染",
      "手动定义的路由器",
      "仅创建存储"
    ],
    "correctIndex": 1,
    "explanation": "app.vue 是应用根组件；NuxtPage 会把匹配的页面插入其中，而无需手动设置 router-view。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Nuxt 的自动导入提供了什么？",
    "options": [
      "什么也没有",
      "全局 CSS",
      "常用的 Vue/Nuxt API（ref、computed、useFetch、navigateTo），应用代码中无需显式导入",
      "自动测试"
    ],
    "correctIndex": 2,
    "explanation": "自动导入会注册框架的组合式函数/工具，因此在 Nuxt 应用目录中可以省略常规导入。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Nuxt 中的 `server/api/hello.get.ts` 文件会创建什么？",
    "options": [
      "页面路由",
      "中间件",
      "组件",
      "位于 /api/hello、处理 GET 的 Nitro 服务器 API 端点"
    ],
    "correctIndex": 3,
    "explanation": "server/api 文件会成为由 Nitro 与 Vue 前端一同提供的全栈 API 路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "是什么让 Nuxt 的渲染成为通用的？",
    "options": [
      "页面在服务器上渲染（按路由配置进行 SSR/预渲染/混合渲染），然后在客户端水合",
      "仅客户端",
      "不发送 JavaScript",
      "仅静态生成"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 默认在服务器上渲染 Vue 应用（可按路由配置为 SPA/预渲染），然后在浏览器中水合。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Nuxt 中的路由中间件做什么？",
    "options": [
      "为页面设置样式",
      "在导航之前运行守卫/布局逻辑（认证、重定向），具体取决于路由/中间件的注册方式",
      "获取 CSS",
      "编译单文件组件（SFC）"
    ],
    "correctIndex": 1,
    "explanation": "中间件接入导航生命周期，用于在页面渲染之前做出诸如认证重定向之类的横切决策。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "在启用 Vue 插件的情况下，Vite 的开发服务器默认会为 Vue SFC 的导入提供什么？",
    "options": [
      "把原始的 .vue 文本直接发送到浏览器",
      "打包后的单个文件",
      "按需从 SFC 各块编译出的转换后的 JS 模块",
      "仅服务端 HTML"
    ],
    "correctIndex": 2,
    "explanation": "Vue 插件会拆分 SFC 的 script/template/style 块并提供编译后的 ESM，从而在开发时启用浏览器的原生模块加载。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "在 Vite 构建中，`import.meta.env.PROD` 告诉客户端代码什么？",
    "options": [
      "路径是否存在",
      "SSR 状态",
      "仅为 Node 环境变量",
      "当前模式是生产构建（true）还是开发（false）"
    ],
    "correctIndex": 3,
    "explanation": "内置的 import.meta.env 标志（DEV/PROD/MODE/SSR）会按模式与构建静态替换，便于写出利于消除死代码的分支。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "为什么暴露给客户端的 Vite 环境变量必须以 `VITE_` 开头？",
    "options": [
      "Vite 只把带前缀的变量暴露给客户端代码，从而防止任意密钥泄漏进打包产物",
      "仅仅是约定",
      "Vue 要求该前缀",
      "仅支持 .env.local"
    ],
    "correctIndex": 0,
    "explanation": "该前缀相当于白名单：无前缀的环境变量值留在服务端，带前缀的值会被烘焙进 import.meta.env 供浏览器使用。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Vite 的依赖预打包（esbuild）在开发时改善了哪些方面？",
    "options": [
      "生产体积",
      "开发启动：第三方依赖以 ESM 形式预打包后提供，而不是数百个原始请求",
      "类型检查",
      "SSR 正确性"
    ],
    "correctIndex": 1,
    "explanation": "预打包会把 CJS/UMD 依赖一次性转换为浏览器可用的 ESM，避免开发期间出现一连串细碎的模块请求。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "`vite build` 默认输出什么？",
    "options": [
      "仅带 sourcemap 的源码",
      "一个 Node 服务器",
      "dist/ 中优化后的静态资源（带哈希的 JS/CSS），可直接部署",
      "仅 SSR 包"
    ],
    "correctIndex": 2,
    "explanation": "生产构建会输出压缩、代码分割的静态文件，其哈希可击穿缓存；不会使用开发服务器的转换结果。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "Vite/Rollup 构建中的代码分割有什么用途？",
    "options": [
      "复制代码",
      "HMR",
      "仅 SSR",
      "把懒加载的路由或组件导入拆成按需加载的独立分块"
    ],
    "correctIndex": 3,
    "explanation": "动态导入的边界会成为分块，因此初始加载只携带入口外壳，功能在导航到时才加载。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "vue-router"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "对于子路径部署，Vite 的 `base` 配置会影响构建后资源 URL 的哪些方面？",
    "options": [
      "在 /repo/ 下部署（而非域名根路径）时，资源与入口 URL 会被正确加上前缀",
      "无影响",
      "仅 SSR",
      "开发端口"
    ],
    "correctIndex": 0,
    "explanation": "base 会重写输出的引用，使项目站点的子路径能正确解析资源而不出现 404。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "除了 Vue 插件之外，Vite 插件还增加了什么？",
    "options": [
      "仅 CSS 重命名",
      "在开发与构建流程中为资源、环境变量、PWA、图片等提供 transform/load/serve 钩子",
      "运行时 Vue 特性",
      "仅类型安全"
    ],
    "correctIndex": 1,
    "explanation": "插件 API 在开发与 Rollup 构建两条路径上拦截模块的加载与转换，把 Vue SFC 支持这类能力通用化。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "为什么 Vite 在开发时使用原生 ESM，而不是把所有内容都打包？",
    "options": [
      "浏览器要求",
      "更小的生产包",
      "不打包的 ESM 加 HMR 带来近乎即时的冷启动和按模块更新，无需等待打包",
      "SSR"
    ],
    "correctIndex": 2,
    "explanation": "直接提供转换后的模块，让浏览器以原生方式导入模块图；只有发生变化的模块通过 HMR 重新加载。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "`vite preview` 做什么？",
    "options": [
      "运行开发服务器",
      "运行测试",
      "再次构建",
      "在本地提供生产用的 dist/，以验证构建产物在部署环境中的行为"
    ],
    "correctIndex": 3,
    "explanation": "预览服务托管的是真实的构建输出，能发现开发服务器所掩盖的 base 路径与资源问题。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "编译器静态提升对完全静态的子树做了什么？",
    "options": [
      "把该子树的 vnode 创建提升到渲染函数之外，从而只创建一次并复用",
      "删除它",
      "由服务端渲染它",
      "使其变为响应式"
    ],
    "correctIndex": 0,
    "explanation": "被提升的静态 vnode 避免在每次渲染时重新创建相同的节点，为不变的标记节省分配与打补丁开销。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "当依赖数组未变化时，`v-memo` 会跳过什么？",
    "options": [
      "自身的挂载",
      "即使父组件重新渲染，也跳过对记忆化子树的打补丁（复用之前的 vnode）",
      "完全跳过 Vue 的响应式",
      "CSS 的应用"
    ],
    "correctIndex": 1,
    "explanation": "v-memo 按依赖缓存子树；依赖不变时复用旧的 vnode 树，跳过代价高昂的子树打补丁。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "对于大型列表，什么时候 `shallowRef` 比深层 `ref` 更合适？",
    "options": [
      "从不",
      "仅用于原始值",
      "当更新是替换整个数组引用而非修改元素时，可避免每次嵌套读取的深层代理开销",
      "仅 SSR"
    ],
    "correctIndex": 2,
    "explanation": "浅层容器跳过深层代理，非常适合大型数据集常见的不可变替换式数据模式。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "Vue 构建中的 tree-shaking 会移除什么？",
    "options": [
      "组件",
      "仅类型",
      "CSS",
      "当导入以命名方式正确书写并被压缩时，从框架包中移除未使用的导出与死代码"
    ],
    "correctIndex": 3,
    "explanation": "命名式 ESM 导入让 Rollup 丢弃未使用的 Vue API，相比整体导入整个库可减小最终发布的 JS。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "vite"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "为什么在响应式状态中用 `markRaw` 标记大型第三方实例？",
    "options": [
      "防止 Vue 代理那些不需要响应式、且可能在代理下出问题的对象",
      "为了给它们设置样式",
      "为了序列化它们",
      "仅为了更快的水合"
    ],
    "correctIndex": 0,
    "explanation": "类实例与库常常依赖对象同一性和 this 行为，而代理会干扰这些；markRaw 让它们保持原样，同时容器仍保持响应式。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "异步组件的懒加载如何改善感知性能？",
    "options": [
      "它删除了 JS",
      "把重量级组件代码推迟到导航或显示时才加载，减小初始包体积与解析执行时间",
      "它缓存 DOM",
      "它禁用 hydration"
    ],
    "correctIndex": 1,
    "explanation": "defineAsyncComponent 与动态导入把很少访问的视图从初始负载中拆分出去。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "KeepAlive 缓存大量视图的代价是什么？",
    "options": [
      "没有代价",
      "总是导航更慢",
      "为停驻的实例与 DOM 保留内存，换取即时且有状态的返回",
      "破坏 SSR"
    ],
    "correctIndex": 2,
    "explanation": "缓存以内存为代价保留实例；max 与 include 可以把这一权衡限制在值得保留的视图上。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "keep-alive"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "为什么避免在模板表达式中直接写开销大的逻辑？",
    "options": [
      "模板禁止函数",
      "它破坏 key",
      "它阻塞 SSR",
      "它会在每次渲染时重新执行；应移到 computed 中按依赖缓存"
    ],
    "correctIndex": 3,
    "explanation": "渲染表达式在每次打补丁时都会执行；computed 会缓存派生结果，只在依赖变化时重新计算。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "computed"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "Vue 3 渲染器中的 patch flag 与 block 优化大致做了什么？",
    "options": [
      "跟踪动态节点与属性，使更新只对发生变化的部分打补丁，而不是遍历整棵树",
      "禁用 diff",
      "仅 SSR",
      "在开发环境移除虚拟 DOM"
    ],
    "correctIndex": 0,
    "explanation": "编译后的 block 会记录动态子节点，让 Vue 在更新时跳过静态子树，这是 Vue 3 速度的核心。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "什么时候应把超长列表虚拟化，而不是渲染所有行？",
    "options": [
      "列表超过 3 项时总是如此",
      "当行数与布局开销本身成为瓶颈时，只渲染可见窗口内的行",
      "在 Vue 中从不",
      "仅 SSR"
    ],
    "correctIndex": 1,
    "explanation": "DOM 节点数量决定布局开销；窗口化让挂载的行数保持有界，即使在数千项中滚动。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "v-for"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "渲染的是什么？ ``` <script setup> import Badge from \"./Badge.vue\" </script> <template><badge>New</badge></template> ```",
    "options": [
      "作为未知原生元素的 <badge>New</badge>，而不是 Badge 组件",
      "报错，因为 badge 是小写",
      "Badge 组件渲染其插槽内容 New",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "Vue 在模板中会把 kebab-case 形式的 badge 解析为 PascalCase 的 Badge 导入，因此该组件会被渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "<script setup> 定义了名为 name 的 ref \"Ada\" 并渲染\n\n```\n<UserCard /><UserCard />\n```\n\n其中 UserCard 显示自己从 0 开始的局部计数器。点击第一个卡片的计数器一次后，两个卡片显示什么？",
    "options": [
      "1, 1",
      "两者都回到错误状态",
      "0, 1",
      "1, 0"
    ],
    "correctIndex": 3,
    "explanation": "每个实例拥有自己的 setup 状态，因此递增第一个卡片后第二个仍保持初始的 0。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "reactivity"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "渲染的是什么？ ``` <script setup> const current = \"div\" </script> <template><component :is=\"current\" class=\"box\">Hi</component></template> ```",
    "options": [
      "<div class=\"box\">Hi</div>",
      "名为 div 的组件",
      "什么都不渲染，因为 is 需要一个组件",
      "<component class=\"box\">Hi</component>"
    ],
    "correctIndex": 0,
    "explanation": "带字符串标签名的动态组件会渲染对应的原生元素，并把 class 与插槽内容透传给该元素。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "多根子组件 [HookList] 有两个根节点 <header/> 和 <main/>。父组件渲染\n\n```\n<HookList class=\"wide\" id=\"top\" />.\n```\n\n子组件的 DOM 显示什么？",
    "options": [
      "class/id 只出现在 header（第一个根节点）上",
      "两个根节点都通过属性透传获得 class=\"wide\" 和 id=\"top\"",
      "属性被丢弃并给出警告",
      "属性变成名为 class/id 的 props"
    ],
    "correctIndex": 1,
    "explanation": "与单根组件只落在一个目标不同，多根组件的每个根元素都会继承透传属性。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "子组件根节点是 <button>Go</button>，且未声明任何 emits。父组件：\n\n```\n<Child @click=\"n++\" />\n```\n\n其中 n=0。按钮被点击一次后，父组件渲染什么？",
    "options": [
      "0（监听器被吞掉）",
      "仅在开发环境报错",
      "1（根按钮上的透传监听器被触发）",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "未声明的 click 会透传到唯一的根按钮，因此父组件的处理函数会执行。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "emits"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "渲染的是什么？ ``` <script setup> import { ref } from \"vue\" import PanelA from \"./PanelA.vue\" const view = ref(PanelA) </script> <template><component :is=\"view\" /></template> ```",
    "options": [
      "导入错误",
      "字面的 <component> 元素",
      "在 view 改变之前不渲染任何内容",
      "PanelA 组件"
    ],
    "correctIndex": 3,
    "explanation": "is 可以直接接受组件定义，因此绑定导入的 PanelA 对象会渲染该组件。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "场景：\n\n```\n<script setup> const showCard = ref(true) </script>\n```\n\n模板渲染\n\n```\n<UserCard v-if=\"showCard\" />\n```\n\nUserCard 的局部计数从 7 开始，用户递增到 9，随后 showCard=false 再变为 true。新卡片的计数是多少？",
    "options": [
      "0，即初始局部状态（全新的实例）",
      "保留的 9",
      "来自模块缓存的 7",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "v-if 在 false 时会销毁实例，因此再次显示会创建带有初始局部状态的新实例。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "v-if"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "渲染的是什么？ ``` <script setup> </script> <template><div><MyWidget /></div></template> ``` 其中 MyWidget 的根节点是 <span>Widget</span>",
    "options": [
      "字面的 <MyWidget></MyWidget>",
      "<div><span>Widget</span></div>",
      "什么都不渲染，因为使用了自闭合",
      "<div>Widget</div> 合并结果"
    ],
    "correctIndex": 1,
    "explanation": "在预编译的 SFC 模板中，自闭合的组件标签是合法的，会把子组件的根节点渲染进父级 div。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "场景：子组件只声明了 prop label，根节点为 <p>{{ label }}</p>。父组件渲染\n\n```\n<Child label=\"Hi\" data-kind=\"note\" />.\n```\n\n子组件生成什么 DOM？",
    "options": [
      "<p data-kind=\"note\" label=\"Hi\">Hi</p>",
      "<p>Hi</p>，且 data-kind 变成 prop",
      "<p data-kind=\"note\">Hi</p>",
      "什么都不渲染，未声明的属性会报错"
    ],
    "correctIndex": 2,
    "explanation": "label 被作为 prop 消费；data-kind 属于透传属性，落在唯一的根节点 p 上。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "当 view=\"Beta\" 且 Beta 是已注册组件名的字符串时，渲染的是什么？ ``` <script setup> const view = \"Beta\" </script> <template><component :is=\"view\" /></template> ```",
    "options": [
      "错误：is 必须是对象",
      "原生 <beta> 元素",
      "什么都不渲染",
      "Beta 组件"
    ],
    "correctIndex": 3,
    "explanation": "字符串值会解析为已注册或已导入的组件名；Beta 被找到并渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "会渲染出什么文本？``` <script setup> const user = { name: \"Ada\" } const suffix = \"!\" </script> <template><p>{{ user.name }}{{ suffix }}</p></template> ```",
    "options": [
      "Ada!",
      "{{ user.name }}{{ suffix }} 字面量",
      "user.name!",
      "未定义"
    ],
    "correctIndex": 0,
    "explanation": "双大括号会在 setup 作用域中对表达式求值，并拼接得到的文本值。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "段落会显示什么？``` <script setup> const msg = \"<i>x</i>\" </script> <template><p>{{ msg }}</p></template> ```",
    "options": [
      "斜体 x",
      "字面文本 <i>x</i>",
      "空",
      "脚本错误"
    ],
    "correctIndex": 1,
    "explanation": "插值插入的是文本内容，因此标记字符会被转义，而不会被当作 HTML 解析。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "会渲染什么？``` <script setup> const ok = false </script> <template><p v-html=\"ok ? '<b>Y</b>' : 'N'\"></p></template> ```",
    "options": [
      "加粗的 Y",
      "空段落",
      "N 作为经 HTML 解析的文本",
      "ok 字面量"
    ],
    "correctIndex": 2,
    "explanation": "三元表达式得到 N，v-html 将其作为 HTML 插入，这里显示为纯文本 N。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "链接的 href 是什么？``` <script setup> const path = \"/home\" </script> <template><a :href=\"path\">Home</a></template> ```",
    "options": [
      "字面量 \":href\" 属性",
      "path 文本",
      "空",
      "由 path 绑定的 /home"
    ],
    "correctIndex": 3,
    "explanation": "冒号简写把 href 属性绑定到求值后的 path 值。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "会显示什么文本？``` <script setup> const missing = null </script> <template><p>A{{ missing }}B</p></template> ```",
    "options": [
      "AB（null 渲染为空）",
      "AnullB",
      "AundefinedB",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "空值插值会被规范化为空文本，只剩下静态的 A 和 B。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "点击后 n 变为 1，按钮标签会显示什么？``` <script setup> import { ref } from \"vue\" const n = ref(0) </script> <template><button @click=\"n++\">{{ n + 1 }}</button></template> ```",
    "options": [
      "1",
      "2（表达式会用新的 n 重新求值）",
      "n + 1 字面量",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "插值是响应式表达式 n+1，因此自增后显示 2。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "ref"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "哪个模板能正确显示动态的 title 属性？``` <script setup> const t = \"Help\" </script> <template><span title=\"{{ t }}\">?</span></template> ```",
    "options": [
      "按原样就能工作",
      "会渲染 {{ t }} 再加上 t",
      "无效：属性中不能使用双大括号；应使用 :title=\"t\"",
      "只有在 v-bind:all 下才行"
    ],
    "correctIndex": 2,
    "explanation": "属性值需要使用绑定语法；title= 中的双大括号不会被插值。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "会渲染出什么文本？``` <script setup> const greet = (who) => \"Hi \" + who </script> <template><p>{{ greet(\"Sam\") }}</p></template> ```",
    "options": [
      "空",
      "greet(\"Sam\") 字面量",
      "函数源码",
      "Hi Sam"
    ],
    "correctIndex": 3,
    "explanation": "模板表达式可以调用 setup 中的函数并传入字面量参数。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "当 user = {} 时，渲染会发生什么？``` <template><p>{{ user.profile.name }}</p></template> ```",
    "options": [
      "抛出 TypeError：读取 undefined 的 name",
      "安全地渲染为空",
      "渲染为 \"undefined\"",
      "Vue 会自动使用可选链"
    ],
    "correctIndex": 0,
    "explanation": "模板表达式是普通 JS，不会隐式使用可选链，因此访问 {} 的 profile 时会在渲染期间抛出异常。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "会显示什么？``` <script setup> const items = [\"a\", \"b\"] </script> <template><p>{{ items.join(\"-\") }}</p></template> ```",
    "options": [
      "items.join(\"-\")",
      "a-b",
      "ab",
      "错误：方法被禁用"
    ],
    "correctIndex": 1,
    "explanation": "对 setup 值的方法调用是合法的模板表达式，会渲染其返回值。",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "会渲染出哪些属性？``` <script setup> const off = false const on = true </script> <template><button :disabled=\"off\" :hidden=\"on\">Go</button></template> ```",
    "options": [
      "disabled=\"false\" hidden=\"true\"",
      "两个属性都没有",
      "只有 hidden 存在（disabled 为 false 时被省略）",
      "只有 disabled"
    ],
    "correctIndex": 2,
    "explanation": "布尔绑定在 false 时省略、在 true 时存在，因此只出现 hidden。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "点击后会渲染什么？``` <script setup> import { ref } from \"vue\" const show = ref(true) </script> <template><p v-if=\"show\">A</p><button @click=\"show = false\">hide</button></template> ```",
    "options": [
      "A 仍然保留",
      "A 和按钮都被移除",
      "A 通过 display:none 被隐藏",
      "A 从 DOM 中被移除"
    ],
    "correctIndex": 3,
    "explanation": "v-if 为 false 会销毁元素，而不是用样式隐藏它。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "这会显示什么文本？``` <script setup> const n = 3 </script> <template><p v-pre>{{ n }}</p></template> ```",
    "options": [
      "{{ n }} 作为字面文本",
      "3",
      "空",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "v-pre 会跳过该子树的编译，双大括号会作为文档文本保留。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "场景：段落带有 v-once 并绑定了 n=1，随后通过点击使 n 变为 2。段落仍会显示什么？",
    "options": [
      "更新为 2",
      "被 v-once 冻结为 1",
      "空",
      "n 字面量"
    ],
    "correctIndex": 1,
    "explanation": "v-once 只渲染一次，并跳过该子树之后的更新。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "会渲染出什么 class 和文本？``` <script setup> </script> <template><p :id=\"'main'\">x</p></template> ```",
    "options": [
      "字面量 id=\":id\"",
      "没有 id",
      "id=\"main\"",
      "id=\"{{ 'main' }}\""
    ],
    "correctIndex": 2,
    "explanation": "绑定的 id 会接收求值后的字符串 main。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "当 text=\"hi\" 时，输入框最初会显示什么？``` <script setup> import { ref } from \"vue\" const text = ref(\"hi\") </script> <template><input v-model=\"text\"></template> ```",
    "options": [
      "空的输入框",
      "只有占位符 hi",
      "hi 加上字面量",
      "来自模型的 hi"
    ],
    "correctIndex": 3,
    "explanation": "v-model 会用绑定的模型初始化输入框的值。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "forms"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "会渲染出什么列表？``` <script setup> const list = [10, 20] </script> <template><span v-for=\"n in list\" :key=\"n\">{{ n }}</span></template> ```",
    "options": [
      "1020，即两个 span：10 和 20",
      "一个 span：1020",
      "什么都没有（需要 ref）",
      "倒序的 20 10"
    ],
    "correctIndex": 0,
    "explanation": "v-for 会为每个条目重复 span，把每个数字渲染到各自的元素中。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-for"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "点击链接时处理函数会怎样？``` <script setup> function go() { flag.value = true } import { ref } from \"vue\" const flag = ref(false) </script> <template><a href=\"/next\" @click.prevent=\"go\">Go</a></template> ```",
    "options": [
      "仅跳转到 /next",
      "阻止跳转，flag 变为 true",
      "flag 保持 false",
      "链接被禁用"
    ],
    "correctIndex": 1,
    "explanation": "prevent 修饰符会调用 preventDefault，因此只会发生处理函数的副作用。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "event-handling"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "挂载前，若 CSS 为 [v-cloak]{display:none}，访问者看到 <p v-cloak>{{ msg }}</p> 会是什么？",
    "options": [
      "原始的 {{ msg }} 文本",
      "msg 的值",
      "什么都看不到（被隐藏），直到挂载移除 v-cloak",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "v-cloak 的 CSS 会隐藏未编译的标记，直到 Vue 挂载并移除该属性。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "会渲染什么？``` <script setup> const html = \"<b>Bold</b>\" </script> <template><p v-text=\"html\">fallback</p></template> ```",
    "options": [
      "加粗的 Bold HTML",
      "空",
      "fallback",
      "<b>Bold</b> 作为字面文本替换 fallback"
    ],
    "correctIndex": 3,
    "explanation": "v-text 设置的是 textContent，因此标记保持字面形式，fallback 子节点会被替换。",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "会输出什么日志？``` <script setup> import { reactive, watchEffect } from \"vue\" const s = reactive({ a: 1, b: 2 }) watchEffect(() => console.log(s.a)) s.b = 99 </script> ```",
    "options": [
      "只有 1（b 从未被读取）",
      "先 1 后 99",
      "只有 99",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "watchEffect 只追踪了对 s.a 的读取；修改未被读取的 s.b 不会重新运行该副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "模板最终会显示什么？``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const raw = toRaw(s) raw.n = 5 console.log(s.n) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "1，因为 raw 绕过代理而显得陈旧",
      "5，因为 raw 是同一个底层对象",
      "修改 raw 时报错",
      "未定义"
    ],
    "correctIndex": 1,
    "explanation": "toRaw 返回底层原始对象，因此 raw.n=5 写入的正是代理读取的同一个对象。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "场景：\n\n```\nstate = reactive({user:{name:\"A\"}});\n```\n\n一个 computed 读取 state.user.name。代码执行 state.user = {name:\"B\"}。会渲染什么？",
    "options": [
      "A（过期的缓存）",
      "错误",
      "B（替换会通知读取 user 的依赖）",
      "空"
    ],
    "correctIndex": 2,
    "explanation": "通过代理给嵌套对象赋新值会通知 user 的依赖，因此 computed 会重新推导出 B。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "会输出什么日志？``` <script setup> import { reactive, toRaw, watchEffect } from \"vue\" const s = reactive({ n: 1 }) watchEffect(() => console.log(toRaw(s).n)) s.n = 2 </script> ```",
    "options": [
      "先 1 后 2",
      "先 1 后 1（重新运行但读取的是同一 raw 值）",
      "只有 2",
      "只有 1（raw 读取绕过代理追踪，因此不会重新运行）"
    ],
    "correctIndex": 3,
    "explanation": "toRaw 返回普通的原始对象，通过它读取不会登记依赖；修改 s.n 不会重新运行该副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "在模板逻辑之外执行 s.lib.n = 2 之后，会渲染什么？``` <script setup> import { reactive, markRaw } from \"vue\" const lib = markRaw({ n: 1 }) const s = reactive({ lib }) </script> <template><p>{{ s.lib.n }}</p></template> ```",
    "options": [
      "读取时值为 2，但 lib 本身从未被代理",
      "仍被深度响应式追踪",
      "标记 raw 时出错",
      "未定义"
    ],
    "correctIndex": 0,
    "explanation": "markRaw 会阻止转换为代理；普通对象仍会保存修改，只是不会被追踪。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "performance"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "场景：副作用读取 Object.keys(state)，其中 state=reactive({a:1})。随后添加了 state.b=2。会发生什么？",
    "options": [
      "不会重新运行（键被缓存）",
      "副作用会重新运行，因为添加键时会通知迭代依赖",
      "添加键时出错",
      "keys 返回冻结的数组"
    ],
    "correctIndex": 1,
    "explanation": "迭代会订阅键集合，添加属性会通知迭代副作用。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "随后在点击处理函数中执行 s.n++，会渲染什么？``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "s.n 字面量",
      "1（模板读取的是旧值）",
      "2",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "模板副作用通过代理追踪了 s.n，因此自增后会以 2 重新渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "响应式状态改变后，普通解构变量中的值是什么？``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const { n } = s s.n = 9 </script> ```（n 是普通 const）",
    "options": [
      "9",
      "未定义",
      "更新 const 时出错",
      "1（解构得到的快照）"
    ],
    "correctIndex": 3,
    "explanation": "解构会复制原始值；之后通过代理的写入不会流入这个脱离的普通变量。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "当 flag 翻转为 false 时，最初和改变后会输出什么日志？``` <script setup> import { ref, watchEffect } from \"vue\" const flag = ref(true) const a = ref(\"A\") const b = ref(\"B\") watchEffect(() => console.log(flag.value ? a.value : b.value)) </script> ```",
    "options": [
      "先 A，后 B；之后单独修改 a 不再触发",
      "A，然后一直是 A",
      "先是 B",
      "翻转时没有任何输出"
    ],
    "correctIndex": 0,
    "explanation": "条件追踪会切换依赖：flag=false 之后副作用读取的是 b，而不是 a。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "场景：effectScope.run() 在任意组件之外创建了 watchEffect A，另一个作用域创建了 B。只停止作用域 A：当共享的 ref 改变时，还有什么会运行？",
    "options": [
      "A 和 B 都会",
      "只有 B（A 位于已停止的作用域中）",
      "都不会",
      "只有 A"
    ],
    "correctIndex": 1,
    "explanation": "作用域会清除在其自身 run() 中收集的副作用，因此停止 A 后，作用域 B 的副作用仍然有效。",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "输出的是什么？ ``` <script setup> import { ref, isRef } from \"vue\" const n = ref(0) console.log(isRef(n), isRef(0)) </script> ```",
    "options": [
      "true true",
      "false false",
      "true false",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "isRef 用于区分 ref 容器与普通值。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "赋相同的值之后渲染出什么？ ``` <script setup> import { ref, watchEffect } from \"vue\" const n = ref(1) let runs = 0 watchEffect(() => { runs++; n.value }) n.value = 1 </script> <template><p>{{ runs }}</p></template> ```",
    "options": [
      "错误",
      "2",
      "0",
      "1（Object.is 相等的赋值不会重新运行）"
    ],
    "correctIndex": 3,
    "explanation": "当新值与旧值相等时，ref 会抑制通知，因此该副作用不会重新运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { reactive, ref } from \"vue\" const inner = ref(5) const s = reactive({ inner }) </script> <template><p>{{ s.inner }}</p></template> ``` 然后 inner.value = 6",
    "options": [
      "6（reactive 读取时会解包嵌套 ref）",
      "5（陈旧）",
      "[object Object]",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "reactive 属性访问会解包嵌套的 ref，更新该 ref 也会更新解包后的读取结果。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "变更之后 s.value.n 是什么？浅层情况： ``` <script setup> import { shallowRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 4 console.log(s.value.n) </script> ```",
    "options": [
      "错误",
      "4，作为普通变更（这次读取不需要触发）",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "嵌套对象按原样存储；即使没有通知依赖者，直接读取仍能看到这次变更。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "push 之后渲染出什么？ ``` <script setup> import { ref } from \"vue\" const list = ref([\"a\"]) </script> <template><span v-for=\"x in list\" :key=\"x\">{{ x }}</span></template> ``` 然后 list.value.push(\"b\")",
    "options": [
      "只有 a",
      "只有 b",
      "a 和 b（深层 ref 数组会通知）",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "深层 ref 会包裹该数组，因此 push 会通知迭代依赖者，新行随之渲染。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "v-for"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "unref 返回什么？ ``` <script setup> import { ref, unref } from \"vue\" const r = ref(8) console.log(unref(r), unref(3)) </script> ```",
    "options": [
      "ref 对象和 3",
      "错误",
      "8 和 undefined",
      "8 和 3"
    ],
    "correctIndex": 3,
    "explanation": "对于 ref，unref 返回 .value；否则返回该值本身。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "场景：函数把一个回调存入 ref 而不调用它。\n\n```\nconst cb = ref(() => hits++);\n```\n\n模板中的按钮在点击时调用 cb()。点击之后 hits 是多少？",
    "options": [
      "hits 在显式调用时自增",
      "存储函数会语法错误",
      "cb 在创建时被自动调用",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "ref 把函数值当作数据存储；只有显式调用才会执行它。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { ref } from \"vue\" const holder = ref([{ label: \"x\" }]) </script> <template><p>{{ holder[0].label }}</p></template> ``` 然后 holder.value[0].label = \"y\"",
    "options": [
      "x（陈旧）",
      "y（模板会自动解包 holder，且深层对象是响应式的）",
      "错误",
      "holder 字面量"
    ],
    "correctIndex": 1,
    "explanation": "模板把 holder 解包为其深层响应式代理值，因此对嵌套 label 的写入会更新渲染。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "输出的是什么？ ``` <script setup> import { ref, triggerRef } from \"vue\" const s = ref({ n: 1 }) let seen = 0 import { watchEffect } from \"vue\" watchEffect(() => { seen = s.value.n }) s.value.n = 2 triggerRef(s) console.log(seen) </script> ```",
    "options": [
      "1（仍然需要 triggerRef）",
      "错误：仅浅层",
      "2，triggerRef 强制通知之后",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef 会手动通知依赖者（专为浅层情况设计），因此这里副作用会把 n 重新读取为 2。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { ref } from \"vue\" const plain = { count: ref(3) } </script> <template><p>{{ plain.count }}</p></template> ```",
    "options": [
      "3，已自动解包",
      "错误",
      "plain.count 字面量",
      "Ref 对象被字符串化为 [object Object]"
    ],
    "correctIndex": 3,
    "explanation": "与顶层或嵌套在 reactive 中的 ref 不同，模板不会解包普通非响应式对象内部的 ref。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { reactive } from \"vue\" const s = reactive({ user: { name: \"Ada\" } }) </script> <template><p>{{ s.user.name }}</p></template> ``` 然后 s.user.name = \"Bo\"",
    "options": [
      "Bo（嵌套代理的读取被追踪）",
      "Ada（陈旧）",
      "错误",
      "s.user.name 字面量"
    ],
    "correctIndex": 0,
    "explanation": "访问 s.user 会返回一个嵌套的响应式代理，因此对 name 的写入会通知模板副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "输出的是什么？ ``` <script setup> import { reactive, isReactive } from \"vue\" const raw = { n: 1 } const p = reactive(raw) console.log(isReactive(p), isReactive(raw), reactive(p) === p) </script> ```",
    "options": [
      "true true false",
      "true false true",
      "false false false",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "isReactive 识别的是代理（而非原始目标），再次包裹会返回缓存的代理。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { shallowReactive } from \"vue\" const s = shallowReactive({ nested: { n: 1 }, top: 1 }) </script> <template><p>{{ s.nested.n }}-{{ s.top }}</p></template> ``` 然后 s.top = 2",
    "options": [
      "错误",
      "1-1（陈旧）",
      "1-2（顶层属性被追踪）",
      "2-2"
    ],
    "correctIndex": 2,
    "explanation": "shallowReactive 只追踪顶层属性；修改 top 会重新渲染，而嵌套对象保持普通。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "performance"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "场景：用 v-for 渲染 reactive({list:[1]})。代码执行\n\n```\ns.list.push(2).\n```\n\n渲染出什么？",
    "options": [
      "只有 1",
      "只有 2",
      "错误（对嵌套对象 push）",
      "1 和 2"
    ],
    "correctIndex": 3,
    "explanation": "通过代理访问的嵌套数组是响应式的，因此 push 会通知 length 和迭代依赖者。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "会发生什么？ ``` <script setup> import { reactive } from \"vue\" const s = reactive({ a: 1 }) delete s.a console.log(\"a\" in s) </script> <template><p>{{ \"a\" in s }}</p></template> ```",
    "options": [
      "false（通过代理的 delete 陷阱被移除）",
      "true，仍然存在",
      "删除时报错",
      "只有 undefined"
    ],
    "correctIndex": 0,
    "explanation": "通过代理执行 delete 会触发 deleteProperty，移除该键并通知依赖者。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "类实例方法看到的是什么值？ ``` <script setup> import { reactive } from \"vue\" class Box { constructor(){ this.n = 1 } inc(){ this.n++ } } const box = reactive(new Box()) box.inc() </script> <template><p>{{ box.n }}</p></template> ```",
    "options": [
      "1（this 未绑定）",
      "2（通过代理调用，this 是代理）",
      "在类上出错",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "在代理上调用方法时，接收者仍是代理，因此对 this.n 的写入会被追踪。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "当新增一个键、而一个遍历 Object.entries 的 v-for 会读取它时，渲染出什么？模板显示条目数量。\n\n```\ns = reactive({a:1}); s.b = 2\n```",
    "options": [
      "数量保持为 1",
      "添加响应式键时报错",
      "数量变为 2（新增时通知迭代依赖者）",
      "空"
    ],
    "correctIndex": 2,
    "explanation": "迭代副作用会订阅键集合，因此新增键会重新运行它们。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "输出的是什么？ ``` <script setup> import { reactive } from \"vue\" const p = reactive(0) console.log(typeof p, p) </script> ```",
    "options": [
      "number 0，类似 ref",
      "Ref 对象",
      "生产环境总是抛出错误",
      "返回 0 并警告：非对象无法有效地被代理"
    ],
    "correctIndex": 3,
    "explanation": "reactive 需要一个对象目标；原始值不会被代理，因此 reactive(0) 是建模错误——对原始值应使用 ref。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "场景：\n\n```\ns = reactive({ nested: { n: 1 } }); const copy = {...s}; copy.nested.n = 9.\n```\n\ns.nested.n 读到的值是多少？",
    "options": [
      "9，因为展开共享了嵌套对象，而顶层槽位是分离的副本",
      "1（展开会克隆嵌套对象）",
      "错误",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "展开只复制顶层槽位；嵌套对象按引用共享，因此修改 copy.nested 会反映到 s，而副本上新增的顶层键则是分离的。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { reactive } from \"vue\" const s = reactive({ items: [] }) </script> <template><p>{{ s.items.length }}</p></template> ``` 然后 s.items = [1,2,3]",
    "options": [
      "0（陈旧）",
      "3（通过代理替换会通知读取 length 的依赖者）",
      "错误",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "替换 items 属性会通知读取 s.items 的副作用，因此 length 重新渲染为 3。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "getter 运行了多少次？ ``` <script setup> import { ref, computed } from \"vue\" let calls = 0 const n = ref(2) const d = computed(() => { calls++; return n.value * 2 }) console.log(d.value, d.value, calls) </script> ```",
    "options": [
      "2（每次读取一次）",
      "0，永远惰性",
      "1（读取之间被缓存）",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "computed 会惰性地求值一次，之后返回缓存值，直到某个依赖发生变化。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { ref, computed } from \"vue\" const flag = ref(true) const a = ref(1) const b = ref(100) const pick = computed(() => flag.value ? a.value : b.value) </script> <template><p>{{ pick }}</p></template> ``` 然后 flag=false",
    "options": [
      "1",
      "错误",
      "101",
      "100（分支切换后重新推导）"
    ],
    "correctIndex": 3,
    "explanation": "翻转 flag 会使 pick 失效，新分支读取的是 b。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "场景：只读的 computed\n\n```\nfull = computed(()=>first+\" \"+last).\n```\n\n代码赋值 full.value=\"X\"。在开发环境下 first 会怎样？",
    "options": [
      "警告，first 不变",
      "first 变为 X",
      "full 的 setter 写入 last",
      "生产环境抛出错误"
    ],
    "correctIndex": 0,
    "explanation": "仅含 getter 的 computed 没有 setter；赋值在开发环境会发出警告，且不会写入源。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "可写 computed 赋值之后渲染出什么？ ``` <script setup> import { ref, computed } from \"vue\" const cents = ref(100) const dollars = computed({ get: () => cents.value / 100, set: v => cents.value = v * 100 }) dollars.value = 3 </script> <template><p>{{ cents }}</p></template> ```",
    "options": [
      "100",
      "300（setter 换算回 cents）",
      "3",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "可写 computed 的 set 会把赋值的 dollars 换算回源 cents。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { ref, computed } from \"vue\" const n = ref(1) const d = computed(() => ({ v: n.value })) console.log(d.value === d.value) </script> <template><p>{{ d.v }}</p></template> ```",
    "options": [
      "false，每次读取都产生新对象",
      "返回对象时报错",
      "true，在失效之前是同一个缓存对象",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "在依赖未变化时，缓存的 computed 在重复读取时返回同一个对象引用。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "场景：模板调用 expensiveMethod() 对比 computed label。父组件因无关的 prop 变化重新渲染。方法调用会怎样？",
    "options": [
      "方法像 computed 一样被缓存",
      "两者都被跳过",
      "computed 也会在每次渲染时重新运行",
      "方法在每次渲染时重新运行"
    ],
    "correctIndex": 3,
    "explanation": "方法在每次渲染时都会执行；computed 只在其追踪的依赖变化时重新推导。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "渲染出什么？ ``` <script setup> import { ref, computed } from \"vue\" const base = ref(2) const doubled = computed(() => base.value * 2) const plusOne = computed(() => doubled.value + 1) </script> <template><p>{{ plusOne }}</p></template> ``` 然后 base=10",
    "options": [
      "21（失效沿链式依赖传播）",
      "5",
      "20",
      "错误（链式依赖）"
    ],
    "correctIndex": 0,
    "explanation": "依赖的 computed 会基于新失效的 doubled 值重新计算：21。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "当无关的 ref 变化、而 computed 的依赖不变时，显示什么？ ``` <script setup> import { ref, computed } from \"vue\" const shown = ref(\"S\") const other = ref(0) const label = computed(() => shown.value) </script> <template><p>{{ label }} {{ other }}</p></template> ```",
    "options": [
      "整段文本冻结",
      "模板重新渲染 other，label 保持缓存的 S",
      "label 变成 other",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "无关的变化会重新渲染读取 other 的文本节点，但不会重新运行 label 的 getter。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "渲染出什么？条件分支的情况：flag 为 true 时读取 a=1；切换到 false，其分支读取 b=2；然后在 flag 为 false 时把 a 改为 99。pick 是多少？",
    "options": [
      "99（陈旧的依赖仍被追踪）",
      "1",
      "2（a 不再是依赖）",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "分支翻转后会重新收集依赖；a 未被读取，因此它的变化不会使 pick 失效。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "场景：用于购物车显示的 computed total 应当是纯函数。但 getter 还调用了 saveToServer(total)。为什么这是错的？",
    "options": [
      "这是没问题的写法",
      "服务器逻辑必须只放在 watch 中",
      "computed 不能读取 ref",
      "getter 中的副作用会不可预测地重新运行，应放在 watcher 或 action 中"
    ],
    "correctIndex": 3,
    "explanation": "getter 必须是纯粹的推导；持久化等副作用应放在 watcher 或显式 action 中。",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "会输出什么？ ``` <script setup> import { ref, watch } from \"vue\" const a = ref(1) const b = ref(2) watch([a, b], (now, before) => console.log(now.join(\",\"), before.join(\",\"))) a.value = 5 </script> ```",
    "options": [
      "5,2 1,2",
      "5 1",
      "什么都没有（不支持数组来源）",
      "2 5"
    ],
    "correctIndex": 0,
    "explanation": "多来源 watch 按来源顺序提供对齐的新值/旧值数组。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "场景：\n\n```\nwatch(n, (v) => { if (v >= 2) stop(); }, ...)\n```\n\n在赋值模式加上守卫后，stop 引用自己的句柄。当 n 达到 2、随后又变为 3 时，针对 3 的回调调用次数是多少？",
    "options": [
      "对 3 再次运行",
      "不再运行（watcher 在 2 时已停止自身）",
      "因引用 stop 而抛错",
      "每次变化运行两次"
    ],
    "correctIndex": 1,
    "explanation": "一旦条件满足，watcher 可以通过自己的句柄停止自身；此后的变化不再调用回调。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "在 post 刷新阶段读取 DOM 时会输出什么？ ``` <script setup> import { ref, watch } from \"vue\" const msg = ref(\"a\") const el = ref(null) watch(msg, async () => { await Promise.resolve(); console.log(el.value.textContent) }, { flush: \"post\" }) msg.value = \"b\" </script> <template><p ref=\"el\">{{ msg }}</p></template> ```",
    "options": [
      "a（过期的值）",
      "空",
      "b（post 刷新在 DOM 打补丁之后运行）",
      "报错：没有 el"
    ],
    "correctIndex": 2,
    "explanation": "post 刷新的 watcher 在渲染之后运行，因此段落此时已经显示 b。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "nextTick"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "会输出什么？ ``` <script setup> import { reactive, watch } from \"vue\" const s = reactive({ count: 1, other: 0 }) watch(() => s.count, v => console.log(\"count\", v)) s.other = 5 s.count = 2 </script> ```",
    "options": [
      "count 被输出两次",
      "什么都没有",
      "other 5",
      "count 2 只输出一次"
    ],
    "correctIndex": 3,
    "explanation": "getter 来源只追踪 count 的读取，因此修改 other 不会触发它。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "场景：一个组合式函数在 setup 中保存\n\n```\nstop = watch(query, fetchResults)\n```\n\n并在 onUnmounted 中调用 stop()。卸载之后，query 在仍然存活的父级 ref 中发生变化。fetchResults 会怎样？",
    "options": [
      "它会再运行一次",
      "它再也不会运行（watcher 在卸载清理时停止）",
      "它会抛错",
      "它只在服务端运行"
    ],
    "correctIndex": 0,
    "explanation": "调用保存的 stop 句柄会解除 watcher；配合 onUnmounted 可防止已销毁的组件实例继续发起请求。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "lifecycle"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "场景：\n\n```\nwatch(state.obj, cb, {deep:true});\n```\n\ncb 收到新值和旧值。代码比较 new===old。结果是什么？",
    "options": [
      "false：克隆的快照",
      "true：同一个被修改的对象引用",
      "old 在第一次时总是 undefined",
      "报错：deep"
    ],
    "correctIndex": 1,
    "explanation": "深度 watch 观察的是同一个对象的原地修改，因此两个参数是同一个引用。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "会输出什么？ ``` <script setup> import { ref, watch } from \"vue\" const n = ref(0) watch(n, v => console.log(v), { flush: \"sync\" }) n.value = 1 n.value = 2 </script> ```",
    "options": [
      "只有 2（已合并）",
      "什么都没有",
      "先 1 后 2（sync 刷新会传递每个中间值）",
      "报错：sync 对 watch 无效"
    ],
    "correctIndex": 2,
    "explanation": "flush:\"sync\" 会在每次写入时立即调用 watcher，而默认的排队刷新会合并同一 tick 内的变化。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "场景：watcher 回调在每次运行时都无守卫地写入自己的来源 n++。会发生什么？",
    "options": [
      "安全地运行一次",
      "在第一次写入后停止",
      "Vue 会永久去重",
      "反复重新触发自身（可能造成无限循环）"
    ],
    "correctIndex": 3,
    "explanation": "在回调内部写入被监听的来源会重新调度 watcher，没有守卫就会不断循环。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "会输出什么？ ``` <script setup> import { ref, watch } from \"vue\" const q = ref(\"\") watch(q, v => console.log(\"search:\" + v)) q.value = \"a\" q.value = \"ab\" </script> ```",
    "options": [
      "只有 search:ab（排队的任务会把同一 tick 内的多次赋值合并为最新值）",
      "只有 search:a",
      "先 search:a 后 search:ab",
      "什么都没有"
    ],
    "correctIndex": 0,
    "explanation": "默认的异步刷新每个 tick 只排队一个 watcher 任务，所以同步地先赋 a 再赋 ab 只会传递最新的 ab；flush:\"sync\" 则会两个都传递。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "使用 immediate 时会输出什么？ ``` <script setup> import { ref, watch } from \"vue\" const n = ref(4) watch(n, (now, before) => console.log(now, before), { immediate: true }) </script> ```",
    "options": [
      "在变化之前什么都没有",
      "立即输出 4 undefined",
      "4 0",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "immediate 会立即调用回调，传入当前值和 undefined 作为旧值。",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "挂载时钩子的输出顺序是什么？ ``` <script setup> import { onBeforeMount, onMounted } from \"vue\" onBeforeMount(() => console.log(\"before\")) onMounted(() => console.log(\"mounted\")) </script> <template><p>x</p></template> ```",
    "options": [
      "mounted, before",
      "只有 mounted",
      "before, mounted",
      "before 两次"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeMount 先于 DOM 插入执行，onMounted 在插入之后执行。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "场景：父组件和子组件都在 onMounted 中输出日志。初次挂载的顺序是什么？",
    "options": [
      "先父组件后子组件",
      "只有父组件（根）",
      "随机",
      "先子组件后父组件"
    ],
    "correctIndex": 3,
    "explanation": "子组件先完成挂载，然后才运行父组件的 mounted 钩子。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "当 show 从 true 变为 false 时会输出什么（组件同时拥有两个钩子）？ ``` onBeforeUnmount logs \"before\", onUnmounted logs \"after\" ```",
    "options": [
      "先 before 后 after",
      "先 after 后 before",
      "只有 before",
      "只有 after"
    ],
    "correctIndex": 0,
    "explanation": "卸载过程与挂载相对应：DOM 仍存在时执行 beforeUnmount，移除之后执行 onUnmounted。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "场景：组合式函数 useTimer() 在 setup 顶部被调用，注册了 onMounted/onUnmounted。组件卸载。定时器会被清理吗？",
    "options": [
      "不会，组合式函数中的钩子被忽略",
      "会，同一实例的钩子会执行清理",
      "只有被返回时才会",
      "在组合式函数中调用钩子会报错"
    ],
    "correctIndex": 1,
    "explanation": "在 setup 中同步注册的钩子会绑定到调用它的实例，并随该实例执行清理。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "el ref 在 setup 与 onMounted 中分别能读到什么？ ``` const el = ref(null) console.log(el.value) onMounted(() => console.log(el.value?.tagName)) ``` 模板 <p ref=\"el\">",
    "options": [
      "setup：P 元素，mounted：null",
      "两者都是 P",
      "setup：null，mounted：P",
      "两者都是 null"
    ],
    "correctIndex": 2,
    "explanation": "首次渲染之前 ref 为 null，到 mounted 时已被填充。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ref"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "场景：点击事件处理器（在 setup 之后）调用\n\n```\nonMounted(() => log).\n```\n\n之后的挂载会发生什么？",
    "options": [
      "正常注册",
      "注册到父组件",
      "总是抛错",
      "什么也不做/发出警告：处理器执行时没有活动实例"
    ],
    "correctIndex": 3,
    "explanation": "生命周期钩子的注册需要一个活动的 setup 实例；在事件处理器中晚调用无法挂载。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "更新时的输出顺序是什么？ ``` onBeforeUpdate log \"before\", onUpdated log \"after\" ``` 在状态变化且 DOM 打补丁时",
    "options": [
      "before, after",
      "after, before",
      "只有 after",
      "before 两次"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate 在打补丁前运行，updated 在打补丁后运行。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "场景：子组件在 setup 中抛错，父组件的 errorCaptured 输出日志并返回 false，祖父组件本会输出日志。会打印什么？",
    "options": [
      "父组件和祖父组件",
      "只有父组件（false 阻止传播）",
      "只有祖父组件",
      "什么都没有"
    ],
    "correctIndex": 1,
    "explanation": "errorCaptured 返回 false 会在处理之后停止向上传播。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "KeepAlive 子组件首次出现时会渲染/输出什么？ ``` onMounted log \"m\", onActivated log \"a\" ```",
    "options": [
      "先 a 后 m",
      "只有 a",
      "先 m 后 a",
      "只有 m"
    ],
    "correctIndex": 2,
    "explanation": "首次激活发生在挂载之后：先 mounted，再 activated。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "场景：SSR 组件的 setup 直接读取 window.innerWidth。在服务端渲染时会怎样？",
    "options": [
      "正常工作",
      "水合会自动修复",
      "所有情况下都静默返回 0",
      "ReferenceError/警告：服务端 window 未定义；用客户端判断或 onMounted 加以守卫"
    ],
    "correctIndex": 3,
    "explanation": "服务端 setup 期间不存在浏览器全局对象，因此不加守卫的访问会让 SSR 崩溃。",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Child 会渲染出什么？ ``` <Child count=\"5\" /> ``` Child：defineProps({count: Number})，模板 {{ count }}:{{ typeof count }}",
    "options": [
      "5:string（静态属性）",
      "5:number",
      "类型不匹配报错，阻止渲染",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "静态属性是字符串；数字类型的 prop 需要通过绑定 :count=\"5\" 才能保持 number 类型。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "会渲染出什么？ ``` <Child :count=\"5\" /> ``` Child 的 count 为 Number，模板 {{ count + 1 }}",
    "options": [
      "51 字符串拼接",
      "6 数值相加",
      "报错",
      "5 字面量"
    ],
    "correctIndex": 1,
    "explanation": "绑定表达式传入的是真正的数字，因此算术按数值进行。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "场景：Child 定义 items 的默认值 default: () => []。两个实例各自在本地 push（撇开坏实践不谈），它们会共享同一个数组吗？",
    "options": [
      "会，共享同一个字面量默认值",
      "工厂函数全局只运行一次",
      "不会，工厂函数给每个实例自己的数组",
      "数组默认值会报错"
    ],
    "correctIndex": 2,
    "explanation": "工厂函数形式的默认值按实例执行，避免子组件之间共享可变的默认值。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "开发环境下会发生什么？Child 的 age 校验器要求 v>=0，父组件传入\n\n```\n:age=\"-1\".\n```\n\n渲染结果如何？",
    "options": [
      "抛错并卸载",
      "父组件的值被静默拒绝，变为 undefined",
      "被强制转换为 0",
      "控制台警告，但仍渲染 -1"
    ],
    "correctIndex": 3,
    "explanation": "校验器在开发环境中发出警告，但不会强制转换，也不会阻止渲染。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "会渲染出什么？ ``` <Child max-count=\"3\" /> ``` Child 定义 maxCount 为 Number，模板为 {{ maxCount }} 与 typeof",
    "options": [
      "3 为字符串，因为 kebab 命名且是静态属性",
      "undefined，camelCase 不匹配",
      "3 为数字，自动解析",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "kebab-case 会映射到 camelCase 的 prop，但静态值仍然是字符串，尽管声明为 Number。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "场景：组件设置了 inheritAttrs:false，根节点为\n\n```\n<section><slot/></section>,\n```\n\n父组件传入 class=\"panel\" 和 data-x=\"1\"。这些属性最终落在哪里？",
    "options": [
      "自动落在 section 上",
      "不会静态落位；可通过 $attrs 供组件手动绑定",
      "落在 body 上",
      "总是被丢弃并给出警告"
    ],
    "correctIndex": 1,
    "explanation": "关闭继承后，属性通过 $attrs 暴露出来，由组件自行选择目标（有时是内部元素）。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "父组件修改 prop 之后会渲染出什么？Child 模板为 {{ title }}，父组件的 title ref 先是 \"A\" 后是 \"B\"。",
    "options": [
      "A，在创建时被冻结",
      "title.value",
      "B（props 会响应式地向下流动）",
      "报错：父组件无法更新"
    ],
    "correctIndex": 2,
    "explanation": "Props 是响应式输入，父组件重新渲染时会以新值刷新它们。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "v-bind 对象会传入什么？ ``` <Child v-bind=\"{ label: 'Hi', count: 2 }\" /> ``` Child 的 props 为 label/count",
    "options": [
      "只有 label（对象被忽略）",
      "在组件上使用 v-bind 对象会报错",
      "count 变成字符串 \"2\"",
      "label 为 Hi、count 为 2，作为 props 传入"
    ],
    "correctIndex": 3,
    "explanation": "对象展开会把每个键作为属性/prop 绑定，并保留表达式的类型。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "directives"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "场景：子组件在自己的方法中执行 props.count++（撇开经典的 setup 解构问题不谈）。开发环境下的行为是？",
    "options": [
      "警告：修改了只读 prop，本地修改不是权威来源",
      "父组件的 count 会更新",
      "静默写回父组件",
      "在生产环境抛错"
    ],
    "correctIndex": 0,
    "explanation": "Props 是单向的；直接赋值在开发环境会警告，父组件仍然是唯一的数据来源。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "emits"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "会渲染出什么？必需的 title 缺失： ``` <Child /> ``` Child 要求 title 为 String，模板 {{ title ?? \"none\" }}",
    "options": [
      "硬错误，页面空白",
      "开发环境警告缺少必需 prop，渲染 none",
      "开发环境下无警告地渲染空字符串",
      "字面量 title"
    ],
    "correctIndex": 1,
    "explanation": "必需的 prop 被省略时会在开发环境发出警告；渲染仍以 undefined 继续。",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "父组件收到什么载荷？ ``` <script setup> const emit = defineEmits([\"save\"]) emit(\"save\", { id: 4, ok: true }) </script> <template><Child @save=\"onSave\" /></template> ```",
    "options": [
      "未定义",
      "\"save\" 字符串",
      "{ id: 4, ok: true } 对象载荷",
      "组件实例"
    ],
    "correctIndex": 2,
    "explanation": "声明过的 emits 会把完整的载荷对象传给父组件的监听器。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "场景：子组件用 7 发出未声明的 \"ping\"，父组件在 Child 上监听 @ping。开发环境与运行行为分别如何？",
    "options": [
      "父组件得到未定义值",
      "直接报错，不会传递",
      "落到根 DOM 的 ping 事件",
      "警告未声明的 emit；监听器仍收到 7"
    ],
    "correctIndex": 3,
    "explanation": "未声明的 emits 在运行时仍会触发，但开发环境会给出警告；声明只影响事件回退与文档说明。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "点击时父组件的处理函数收到什么？ ``` const emit = defineEmits([\"chosen\"]) </script> <template><button @click=\"emit('chosen', 'a')\">A</button></template> ``` 父组件 @chosen=\"picked = $event\"",
    "options": [
      "字符串 a",
      "MouseEvent（鼠标事件对象）",
      "chosen 事件名",
      "被点击的 button 元素"
    ],
    "correctIndex": 0,
    "explanation": "组件监听器中的 $event 是 emit 的载荷，这里是字符串 a。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "场景：校验器\n\n```\ndefineEmits({ save: p => typeof p === \"string\" })\n```\n\n并且调用 emit(\"save\", 42)。开发环境下会怎样？",
    "options": [
      "42 被静默传递",
      "警告 emit 载荷无效，但仍会传递",
      "抛出异常",
      "被强制转换为 \"42\""
    ],
    "correctIndex": 1,
    "explanation": "emit 校验器在开发环境下会对无效载荷发出警告，但不会阻止或转换传递。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "在组件上使用 @save.once 会发生什么？",
    "options": [
      "在组件上属于无效语法",
      "save 在全局只发出一次",
      "处理函数只在第一次 save 事件时执行",
      "只从 DOM 根节点移除监听器"
    ],
    "correctIndex": 2,
    "explanation": "事件修饰符同样适用于组件监听器，因此 .once 会在首次传递后取消订阅。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "子组件声明了 emits [\"click\"]，但根节点是 <button>。父组件在 Child 上使用 @click=\"n++\"。点击子组件的 button 后：n 是多少？",
    "options": [
      "通过回退机制递增（已声明，所以仍然生效？）",
      "报错",
      "原生事件与 emit 双重触发",
      "声明的 click 是保留事件：只有子组件 emit 时父监听器才收到组件事件；普通 DOM 点击不会自动 emit"
    ],
    "correctIndex": 3,
    "explanation": "声明 click 会把它保留为组件事件；没有显式 emit 时，自定义事件的父处理函数不会被原生冒泡语义触发。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "当 defineModel 子组件的 model 被设为 \"New\" 时，它会 emit 什么？父组件绑定的 title 初始为 \"Old\"。",
    "options": [
      "update:title（具名）或 update:modelValue（默认）并携带 New，父组件随之更新",
      "什么都不发；父组件读取 DOM",
      "\"change\" 原生事件",
      "插槽内容"
    ],
    "correctIndex": 0,
    "explanation": "模型写入会 emit update 事件，由父组件应用到它绑定的变量上。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "场景：Options 组件方法调用\n\n```\nthis.$emit(\"close\").\n```\n\n父组件 @close 将 open 设为 false。调用之后，open 是多少？",
    "options": [
      "仍为 true",
      "false（自定义事件直接送达，无需冒泡）",
      "触发了 DOM click",
      "报错：$emit 不存在"
    ],
    "correctIndex": 1,
    "explanation": "$emit 会直接送达父组件的监听器。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "options-api"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "父组件的处理函数为 push($event) 时，两次 emit：save(1)、save(2) 之后会收集到什么载荷列表？",
    "options": [
      "[1]",
      "只有 2",
      "[1, 2]",
      "报错：第二次 emit 被忽略"
    ],
    "correctIndex": 2,
    "explanation": "每次 emit 都会用其载荷调用监听器；处理函数会累积两次的值。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "场景：多根节点子组件上未声明的 click。父组件使用 @click 处理函数。行为如何？",
    "options": [
      "变成 click prop",
      "自动保留",
      "被完全丢弃",
      "像其他属性一样回退到所有根节点（每个根节点的 click 都可能触发）"
    ],
    "correctIndex": 3,
    "explanation": "未声明的监听器会作为回退属性；在多根子组件上，它们会继承到各个根节点（与其他回退属性相同的注意事项）。",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "会渲染出什么？ ``` <Card><template #header><h2>Top</h2></template><p>Body</p></Card> ``` Card：<slot name=\"header\">H</slot><slot>B</slot>",
    "options": [
      "先是 Top 标题，然后是 Body",
      "H 然后是 Body（具名插槽被忽略）",
      "只有 Body",
      "只有 Top"
    ],
    "correctIndex": 0,
    "explanation": "具名 template 填充 header 出口；普通内容填充默认出口。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "没有子内容时会渲染什么？子组件模板\n\n```\n<slot>Empty</slot>\n```",
    "options": [
      "什么都不渲染",
      "Empty 回退内容",
      "字面量 slot",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "父组件没有提供内容时，会渲染回退内容。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "父组件内容会收到什么？ ``` <List v-slot=\"{ item }\">{{ item.label }}</List> ``` List 渲染 <slot :item=\"{label:'One'}\" />",
    "options": [
      "List 实例",
      "字面量 item",
      "One",
      "未定义"
    ],
    "correctIndex": 2,
    "explanation": "作用域插槽的 props 会作为插槽参数传入，并由父组件解构。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "场景：父组件 label=\"P\"，子组件 label=\"C\"，插槽内容为 {{ label }}。插槽中渲染出什么？",
    "options": [
      "C，子组件作用域",
      "两者都渲染",
      "空",
      "P，父组件作用域（内容在父组件中编译）"
    ],
    "correctIndex": 3,
    "explanation": "插槽内容在父组件作用域（加上插槽 props）中求值，而不是子组件的数据。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "会渲染出什么？子组件有两个默认出口\n\n```\n<slot/><slot/>\n```\n\n父组件内容为 <b>X</b>",
    "options": [
      "X 重复两次",
      "X 只出现一次（第二个被抑制）",
      "空",
      "报错：插槽重复"
    ],
    "correctIndex": 0,
    "explanation": "每个出口都会各自独立渲染所提供的内容。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "会渲染出什么？ ``` <Layout><template #footer>Foot</template>Body</Layout> ``` Layout 只有默认的 <slot>Def</slot>",
    "options": [
      "Foot",
      "只有 Body（footer 内容没有出口，因此不会渲染）",
      "Def 回退内容（默认插槽为空）",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "Layout 只有默认出口，所以普通的 Body 内容会渲染在那里；#footer 的内容没有匹配的出口，因此不会渲染。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "每次迭代会渲染出什么文本？ ``` <List v-for=\"e in entries\" :key=\"e.id\" v-slot=\"{item}\">{{ item.name }}</List> ``` List 每个条目的插槽 :item=\"e\"",
    "options": [
      "同一个 name 重复",
      "字面量 e.name",
      "按顺序渲染每个条目的 name",
      "什么都不渲染"
    ],
    "correctIndex": 2,
    "explanation": "父组件循环渲染 List 实例；每次作用域插槽调用都会提供该次迭代的条目。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "场景：父组件在 <h2> 外使用 <template v-slot:header>，没有 # 简写。子组件插槽名为 header。会渲染出什么？",
    "options": [
      "默认插槽",
      "什么都不渲染（v-slot:header 无效）",
      "字面量冒号",
      "header 的 h2"
    ],
    "correctIndex": 3,
    "explanation": "v-slot:header 是 #header 的完整写法，会填充具名出口。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "父组件提供了默认内容，而子组件存在回退内容时，会渲染出什么？",
    "options": [
      "提供的内容（回退内容被抑制）",
      "回退内容",
      "两者叠加",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "提供的内容会替换该插槽的回退内容。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "子组件上的插槽 prop 绑定会做什么？ ``` <slot :user=\"{ name: 'Ada' }\" /> ``` 父组件 v-slot=\"p\"，并使用 {{ p.user.name }}",
    "options": [
      "p 是组件实例",
      "Ada",
      "user 对象字面量",
      "未定义"
    ],
    "correctIndex": 1,
    "explanation": "插槽出口上的绑定会成为父组件插槽参数的属性。",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "叶子节点会渲染出什么？根组件 provide(\"theme\",\"red\")，Middle（没有 provide）渲染 Leaf，Leaf 调用 inject(\"theme\")",
    "options": [
      "未定义",
      "默认值 blue",
      "来自最近祖先提供者的 red",
      "报错：缺少注入"
    ],
    "correctIndex": 2,
    "explanation": "inject 会沿祖先链向上查找，穿过中间层找到根组件的 provide。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "会渲染出什么？ ``` <script setup> import { provide, inject } from \"vue\" provide(\"n\", 7) const v = inject(\"n\", 0) </script> <template><p>{{ v }}</p></template> ``` 在子代组件中",
    "options": [
      "默认值 0",
      "报错：自我注入",
      "未定义",
      "提供值 7"
    ],
    "correctIndex": 3,
    "explanation": "子代会找到祖先的 provide；默认值只在缺失时使用。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "场景：兄弟组件 A 提供 \"x\"=1，兄弟组件 B 注入 \"x\" 且默认值为 9（同一父组件，互不为祖先）。B 会得到什么？",
    "options": [
      "默认值 9 / 未定义警告（兄弟之间无法注入）",
      "来自兄弟的 1",
      "父组件的值",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "provide 的作用域仅限后代；兄弟组件不是祖先关系。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "普通的值更新会发生什么？提供者 provide 了 theme=\"dark\" 字符串；之后提供者修改了本地变量，但 provide 调用只执行过一次，传入的是字符串。子代会看到什么？",
    "options": [
      "自动实时更新",
      "仍是过期的 dark，除非提供的值是 ref 或 reactive",
      "修改后变为未定义",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "普通的 provide 值只是快照；要实现响应式，需要提供 ref 或 reactive 对象。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "子代递增了提供的 ref 之后会渲染出什么？父组件提供 count 为 ref(0)，父组件模板 {{count}}，叶子在点击时执行 count.value++，父组件随后显示什么？",
    "options": [
      "仍是 0",
      "报错：只读",
      "1，两者共享同一个 ref",
      "未定义"
    ],
    "correctIndex": 2,
    "explanation": "提供的 ref 是共享的实时状态；父组件和叶子读写的是同一个 ref。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "场景：组件在自己的 setup 中先 provide 某个 key，再 inject 同一个 key。结果如何？",
    "options": [
      "得到自己提供的值",
      "总是报错",
      "得到 DOM 的值",
      "未命中/警告（inject 向上查找祖先，而不是自身）"
    ],
    "correctIndex": 3,
    "explanation": "自身 provide 只登记给后代；自身的 inject 会向上查找。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "中间层覆盖时，叶子会注入到什么？根组件 theme 为 red，Middle 提供 theme 为 blue，Leaf 调用 inject",
    "options": [
      "blue，最近的提供者",
      "red，根组件胜出",
      "未定义",
      "两者合并"
    ],
    "correctIndex": 0,
    "explanation": "最近的祖先提供者胜出，会遮蔽更远的提供者。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "inject(\"missing\",\"fb\") 会输出什么？子代没有任何提供者提供 missing",
    "options": [
      "未定义",
      "默认参数 fb",
      "报错",
      "字符串键 missing"
    ],
    "correctIndex": 1,
    "explanation": "当没有祖先提供该 key 时，会使用第二个参数。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "场景：提供者传入 readonly(state)。子代尝试执行 state.n=2。开发环境与取值分别如何？",
    "options": [
      "写入成功",
      "父组件崩溃",
      "警告并阻止，只读视图下值不变",
      "inject 返回原始对象"
    ],
    "correctIndex": 2,
    "explanation": "只读的提供视图会阻止写入并在开发环境警告，而读取仍然保持实时。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "readonly"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "通过 Symbol 键会渲染出什么？提供者 provide(SYM, \"lib\")，子代在模板中 inject(SYM)",
    "options": [
      "除非是字符串，否则未定义",
      "报错：不允许 Symbol",
      "[object Symbol]",
      "lib（同一个 Symbol 引用）"
    ],
    "correctIndex": 3,
    "explanation": "Symbol 身份键按引用匹配，避免冲突。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "调用 inc() 后渲染什么？ ``` <script setup> import { ref } from \"vue\" function useCounter(){ const n = ref(10); return { n, inc: () => n.value++ } } const { n, inc } = useCounter() </script> <template><button @click=\"inc\">{{ n }}</button></template> ```",
    "options": [
      "11",
      "10",
      "n 字面量",
      "错误：解构的 ref"
    ],
    "correctIndex": 0,
    "explanation": "返回的 ref 在模板中保持响应式（自动解包），inc 会修改 .value。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "场景：A 和 B 各自调用 useCounter() 生成自己的 ref。A 自增一次。B 渲染什么？",
    "options": [
      "共享并自增",
      "保持自身初始值不变（每次调用独立状态）",
      "错误：两次调用",
      "B 跟随 A"
    ],
    "correctIndex": 1,
    "explanation": "在组合式函数内部创建的 ref 属于每个调用者，除非在模块级共享。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "渲染什么？组合式函数直接返回 ref(5)：\n\n```\nconst n = useCount();\n```\n\n模板 {{ n }}",
    "options": [
      "undefined",
      "Ref 对象",
      "5",
      "useCount 字面量"
    ],
    "correctIndex": 2,
    "explanation": "模板顶层的 ref 会自动解包，显示 5。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "场景：useDouble(source) 使用 toValue(source)*2，source 是 getter () => base.value，base 先为 3 后为 4。渲染出的 doubled 是多少？",
    "options": [
      "冻结为 6",
      "3",
      "错误：不支持 getter",
      "base 变化后为 8（getter 被响应式归一化）"
    ],
    "correctIndex": 3,
    "explanation": "接受 MaybeRefOrGetter 的组合式函数在 computed 内部通过 toValue 读取，因此对 getter 来源保持响应式。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "场景：useMouse 在 onMounted 中注册监听器且不移除。组件反复卸载和挂载。后果是什么？",
    "options": [
      "泄漏的监听器不断累积（缺少清理）",
      "Vue 会自动移除",
      "监听器变成 props",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "需要对称地在 onUnmounted 中清理；省略移除会导致处理函数泄漏。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "场景：组合式函数文件内有模块级 ref sharedCount；两个组件调用 useShared()。其中一个自增。另一个渲染什么？",
    "options": [
      "保持不变",
      "自增后的共享值",
      "错误：模块级 ref",
      "两者都重置"
    ],
    "correctIndex": 1,
    "explanation": "在函数外部、模块作用域创建的状态是所有调用者共享的单例。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "如果在点击处理函数中（而不是 setup 中）调用 useFeature()（内部调用 onMounted/inject），会发生什么？",
    "options": [
      "正常工作",
      "注册到根实例",
      "钩子/inject 无法绑定（没有活动实例），出现警告或无效果",
      "变成全局"
    ],
    "correctIndex": 2,
    "explanation": "依赖实例的组合式函数必须在 setup 期间同步调用。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "调用方模板显示什么？组合式函数返回 { doubled }，它由 count 计算而来，count 的 ref 为 2，随后自增到 3。doubled 是多少？",
    "options": [
      "陈旧的 4",
      "错误：对象中的 computed",
      "3",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "返回的 computed 在调用方保持响应式，并根据 count=3 重新计算。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "场景：组合式函数解构了以普通快照 {limit:1} 传入的 options 对象；父组件的 limit 变为 5，但组合式函数使用的是快照。行为如何？",
    "options": [
      "保持陈旧的 1（响应式选项需要 ref/getter 配合 toValue）",
      "实时更新",
      "错误",
      "父 prop 自动同步"
    ],
    "correctIndex": 0,
    "explanation": "普通快照选项会被冻结；响应式选项需要 ref/getter 归一化。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "渲染什么？ ``` <script setup> import { ref } from \"vue\" function useTotal(initial){ const total = ref(initial); return total } const t = useTotal(9) </script> <template><p>{{ t }}</p></template> ```",
    "options": [
      "total 字面量",
      "9",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "返回的 ref 在模板中解包为 9。",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "子组件写入 model 后父组件渲染什么？ ``` <script setup> const model = defineModel() function bump(){ model.value++ } </script> ``` 父组件 <Child v-model=\"count\"/>，count=1，点击一次 bump",
    "options": [
      "1",
      "model 字面量",
      "2（update:modelValue 往返）",
      "错误：defineModel 写入"
    ],
    "correctIndex": 2,
    "explanation": "写入 model ref 会触发 update:modelValue，父组件将 count 赋值为 2。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "向 <input v-model.trim=\"text\"> 中输入 \" hi \"（含空格）后，text 的值是什么？",
    "options": [
      "\" hi \" 保留空格",
      "错误：不支持 trim",
      "空",
      "同步时修剪为 \"hi\""
    ],
    "correctIndex": 3,
    "explanation": "trim 修饰符会移除绑定值两端的空白。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "使用 v-model.lazy 时，输入 \"a\" 后（尚未失焦或触发 change）text 何时更新？",
    "options": [
      "仅在 change 事件（失焦/回车）时",
      "input 时立即更新",
      "从不",
      "仅在点击时"
    ],
    "correctIndex": 0,
    "explanation": "lazy 将同步时机切换为 change 事件。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "复选框被勾选时 agree 持有什么值？ ``` <input type=\"checkbox\" v-model=\"agree\" true-value=\"yes\" false-value=\"no\"> ``` agree 初始为 \"no\"",
    "options": [
      "布尔值 true",
      "勾选时为字符串 \"yes\"",
      "\"on\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "自定义 true-value 会在勾选时替代默认的布尔值存储。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "picked 持有什么值？单选框的 value 为 a/b，v-model 绑定的 picked ref 为 \"b\"，模板中 b 单选框处于选中状态。渲染出的 picked 是什么？",
    "options": [
      "\"a\"",
      "true",
      "\"b\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "模型等于选中的单选框值 b。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "向 v-model.number 文本输入框输入 12px 后得到什么值？",
    "options": [
      "\"12px\"",
      "错误",
      "NaN",
      "数字 12（parseFloat）"
    ],
    "correctIndex": 3,
    "explanation": "number 修饰符会执行 parseFloat，从 12px 得到 12。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "场景：\n\n```\n<Child v-model:title=\"page\"/>\n```\n\n子组件中使用 defineModel(\"title\")；子组件将 title 设为 \"New\"。父组件的 page 是什么？",
    "options": [
      "通过 update:title 变为 New",
      "保持不变",
      "旧值与 New 拼接",
      "错误：具名 model"
    ],
    "correctIndex": 0,
    "explanation": "具名 model 会向父组件绑定的变量触发 update:<name>。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "勾选 A 和 C 后，多选结果持有什么？picked=[]，复选框的 value 为 A/B/C，v-model 绑定 picked",
    "options": [
      "字符串 \"AC\"",
      "数组 [\"A\",\"C\"]",
      "true",
      "仅最后一个 C"
    ],
    "correctIndex": 1,
    "explanation": "绑定数组的复选框会按应用顺序收集被勾选的值。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "场景：子组件使用手动模式，prop modelValue 加 input 时 emit update:modelValue。父组件 v-model=\"name\"。输入 \"x\" 后 name 变为？",
    "options": [
      "undefined",
      "仅 DOM",
      "emit 赋值后为 \"x\"",
      "错误：手动模式"
    ],
    "correctIndex": 2,
    "explanation": "手动约定与 defineModel 一致：emit 会触发父组件赋值。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "渲染什么？ ``` <input v-model=\"text\"> <p>{{ text }}</p> ``` text ref 为 \"hi\"，用户输入 \"yo\" 替换内容",
    "options": [
      "hi 未更新",
      "hi yo",
      "空",
      "yo（input 事件同步）"
    ],
    "correctIndex": 3,
    "explanation": "默认的 v-model 在 input 时同步，段落重新渲染为 yo。",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "DOM 中有什么？ ``` <script setup> const show = ref(false) </script> <template><p v-if=\"show\">A</p><p v-else>B</p></template> ```",
    "options": [
      "仅 B（A 被移除）",
      "仅 A",
      "A 和 B 都有",
      "都没有"
    ],
    "correctIndex": 0,
    "explanation": "v-if 分支为 false 时不存在；else 分支渲染 B。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "day=\"Sat\" 时渲染什么？ ``` <p v-if=\"day === 'Weekday'\">Work</p><p v-else-if=\"day === 'Sat'\">Rest</p><p v-else>?</p> ```",
    "options": [
      "Work",
      "Rest（第二个分支匹配）",
      "?",
      "错误：v-if 中比较字符串"
    ],
    "correctIndex": 1,
    "explanation": "当 day 为 Sat 时，else-if 分支中的字符串相等判断会选中 Rest。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "场景：v-if 分支内的 input 输入了 \"x\"，该分支以相同标签且无 key 来回切换。重新出现时 input 的值是什么？",
    "options": [
      "保留 x",
      "x 移到 else 分支",
      "为空/重置（元素被重新创建）",
      "错误"
    ],
    "correctIndex": 2,
    "explanation": "v-if 在 false 时销毁 DOM；重新创建的是全新元素，没有之前输入的状态（与 key 的区别另当别论）。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "应用了什么样式？ ``` <script setup> const ok=false </script> <template><p v-show=\"ok\">x</p></template> ```",
    "options": [
      "从 DOM 中移除",
      "错误：v-show 为 false",
      "仅 visibility hidden 类",
      "内联样式 display:none，元素仍存在"
    ],
    "correctIndex": 3,
    "explanation": "v-show 保留元素，在 false 时设置 display:none。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "ok=true 时渲染什么？ ``` <template v-if=\"ok\"><span>A</span><span>B</span></template> ```",
    "options": [
      "A 和 B 两个 span，没有包裹节点",
      "只有包裹节点，无内容",
      "仅 A",
      "template 字面量"
    ],
    "correctIndex": 0,
    "explanation": "template 上的 v-if 将子节点归入同一条件，且不产生 DOM 包裹节点。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "场景：if/else 中有两个相同标签的 input，key 不同，第一个输入了 \"x\"，切换分支。第二个 input 的值是什么？",
    "options": [
      "复用 x",
      "为空（不同的 key 强制重新创建）",
      "x 并伴随警告",
      "共享 model"
    ],
    "correctIndex": 1,
    "explanation": "key 不同会阻止元素在分支之间复用。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "score 恰好为 70 时渲染什么？ ``` <p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>None</p> ```",
    "options": [
      "Gold",
      "None",
      "Silver（70 满足 else-if 分支中的 >= 70）",
      "所有分支"
    ],
    "correctIndex": 2,
    "explanation": "90 不满足，随后 70 >= 70 满足，因此渲染 Silver 的 else-if 分支。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "什么被移除了？ ``` <p v-if=\"ok\">A</p><p v-show=\"ok\">B</p> ``` ok=false",
    "options": [
      "两者都是 display none",
      "都没有",
      "A 隐藏，B 不存在",
      "A 从 DOM 中移除，B 仍存在但隐藏"
    ],
    "correctIndex": 3,
    "explanation": "v-if 移除；v-show 通过样式隐藏。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "场景：show ref 将组件关闭和开启；子组件本地计数器在关闭前为 3。重新开启后（未使用 KeepAlive）计数器是多少？",
    "options": [
      "初始计数器值（全新实例）",
      "保留 3",
      "错误",
      "父组件计数器同步"
    ],
    "correctIndex": 0,
    "explanation": "v-if 拆除会销毁实例状态；重新创建时从初始值开始。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "components"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "count=0 时渲染什么？ ``` <p v-if=\"count\">Has</p><p v-else>Zero</p> ```",
    "options": [
      "Has（0 作为字符串时为真）",
      "Zero（0 为假）",
      "两者",
      "错误"
    ],
    "correctIndex": 1,
    "explanation": "JS 真值判断：0 为假，渲染 else 分支。",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "会渲染出什么文本？ ``` <template><span v-for=\"ch in 'abc'\" :key=\"ch\">{{ ch }}.</span></template> ```",
    "options": [
      "abc 作为一个字符串",
      "a.b.c.（字符串每个字符一个 span）",
      "报错：字符串不能被迭代",
      "3 个只带索引的 span"
    ],
    "correctIndex": 2,
    "explanation": "在 v-for 中，字符串源可以逐字符迭代，每次迭代都把 ch 绑定为当前字符。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "会渲染出什么文本？ ``` <span v-for=\"n in 3\" :key=\"n\">{{ n }}</span> ```",
    "options": [
      "报错：数字源",
      "012",
      "3 一次",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "数字 v-for 从 1 到 3（含 3）迭代。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "会渲染出什么？ ``` <span v-for=\"(v,k,i) in {a:1,b:2}\" :key=\"k\">{{ i }}-{{ k }}={{ v }} </span> ```",
    "options": [
      "0-a=1 1-b=2",
      "a=1 b=2，没有索引",
      "报错：对象顺序",
      "1-a=1 2-b=2"
    ],
    "correctIndex": 0,
    "explanation": "对象的别名依次为值、键、索引，按枚举顺序对应。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "场景：列表 [A,B] 使用 id 作为 key，A 的本地计数器为 3，列表反转。计数器/状态在哪里？",
    "options": [
      "留在第一个位置",
      "随 A 移动到第二个位置（key 标识）",
      "丢失",
      "复制到两者"
    ],
    "correctIndex": 1,
    "explanation": "稳定的 key 在重排后仍把 DOM/组件身份绑定到数据项上。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "场景：同样的重排，但 key=index。A 的计数器为 3，位于 position0，列表反转。计数器会出现在哪里？",
    "options": [
      "随 A 出现在新位置",
      "被重置",
      "出现在 B 的 position0 上（按位置复用）",
      "报错"
    ],
    "correctIndex": 2,
    "explanation": "索引 key 按槽位复用，所以状态粘在位置上而不是数据项上。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "会渲染出什么？ ``` <script setup> const nums=[3,1,2] </script> <template><span v-for=\"n in [...nums].sort((a,b)=>a-b)\" :key=\"n\">{{ n }}</span></template> ```",
    "options": [
      "312，原始顺序",
      "21 3",
      "报错：模板中不能 sort",
      "123，排序后的副本"
    ],
    "correctIndex": 3,
    "explanation": "在表达式中对展开的副本排序，会按升序渲染且不改变原数组。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "响应式反转后文本是什么？ ``` <script setup> import {ref} from \"vue\" const items=ref([\"a\",\"b\"]) items.value.reverse() </script> <template><span v-for=\"i in items\" :key=\"i\">{{ i }}</span></template> ```",
    "options": [
      "ba",
      "ab",
      "报错：reverse",
      "空"
    ],
    "correctIndex": 0,
    "explanation": "响应式数组的 reverse 会触发通知，各行按新顺序用稳定的 key 渲染。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "空数组 v-for 且周围文本为 \"Done\" 时会渲染出什么？",
    "options": [
      "Done 加上一个空行",
      "只有 Done，零行",
      "报错：空",
      "Done 重复"
    ],
    "correctIndex": 1,
    "explanation": "空的数据源迭代零次。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "会渲染出什么？ ``` <template v-for=\"i in [1,2]\" :key=\"i\"><b>{{ i }}</b><i>x</i></template> ```",
    "options": [
      "一对 b/i",
      "报错：template v-for",
      "两对：1x 和 2x，没有外层包裹元素",
      "只有 i 元素"
    ],
    "correctIndex": 2,
    "explanation": "template 上的 v-for 会为每个数据项重复片段子节点。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "场景：\n\n```\n<li v-for=\"u in users\" v-if=\"u.active\">\n```\n\n本意是过滤。Vue3 的优先级会导致什么警告/行为？",
    "options": [
      "可以按项过滤",
      "只有第一个用户",
      "active 始终显示",
      "v-if 先于 v-for 的别名作用域求值：u 未定义/报错——改用 template 包裹或计算属性过滤"
    ],
    "correctIndex": 3,
    "explanation": "Vue3 中 v-if 优先级更高，会破坏同一元素上依赖别名的过滤。",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "在输入框中按下 Enter，再按下 \"a\" 后会渲染出什么？ ``` <script setup> import { ref } from \"vue\" const saved = ref(0) </script> <template><input @keyup.enter=\"saved++\"><p>{{ saved }}</p></template> ```",
    "options": [
      "1（只有 Enter 会增加；\"a\" 被过滤掉）",
      "2（每次 keyup 都会执行）",
      "0（enter 修饰符无效）",
      "keyup 时报错"
    ],
    "correctIndex": 0,
    "explanation": ".enter 按键修饰符只保留 Enter 的 keyup 事件，所以按 \"a\" 不会增加计数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "场景：外层 div 有 @click 处理函数，内层 button 有 @click.stop。点击按钮时，外层处理函数？",
    "options": [
      "也会执行",
      "不执行（stopPropagation）",
      "执行两次",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "stop 修饰符阻止事件冒泡到外层处理函数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "使用 @click=\"save\"（方法引用）时，处理函数收到的第一个参数是什么？",
    "options": [
      "没有参数",
      "组件实例",
      "原生 Event 对象",
      "插槽 props"
    ],
    "correctIndex": 2,
    "explanation": "方法引用形式的处理函数会收到事件对象。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "@click=\"save(item.id)\" 传入的是什么值？",
    "options": [
      "只有事件对象",
      "save 函数",
      "什么都没有",
      "求值后的 item.id；若传入事件，可用 $event 获取"
    ],
    "correctIndex": 3,
    "explanation": "内联调用会在作用域中求值显式参数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "场景：div 上 @click.self=\"n++\"，点击内层 span（不是 div 本身）。n 为？",
    "options": [
      "不变（self 要求事件目标是元素本身）",
      "增加",
      "增加两次",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "self 修饰符会忽略目标为后代元素而冒泡上来的事件。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "使用 @keydown.enter.exact=\"save\" 时，单独按 Enter 与按 Ctrl+Enter 分别会发生什么？",
    "options": [
      "两者都保存",
      "单独 Enter 会保存；Ctrl+Enter 不会（.exact 禁止额外的系统键）",
      "只有 Ctrl",
      "都不会"
    ],
    "correctIndex": 1,
    "explanation": "exact 要求修饰符完全匹配，所以 Ctrl+Enter 不会触发纯 Enter 的处理函数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "表单提交时使用 @submit.prevent=\"send\" 会发生什么？",
    "options": [
      "页面先刷新，然后 send",
      "send 被阻止",
      "默认行为被阻止，send 执行且不跳转",
      "只做校验"
    ],
    "correctIndex": 2,
    "explanation": "prevent 会在处理函数执行前/执行时调用 preventDefault。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "场景：@click=\"() => n++\" 内联箭头函数，点击两次。n 渲染为？",
    "options": [
      "0",
      "报错：箭头函数处理",
      "事件对象",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "内联箭头处理函数会在每次点击时执行。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "@[evt]=\"handler\" 且 evt=\"focus\" 会做什么？",
    "options": [
      "监听由 evt 命名的 focus 事件",
      "无效的动态事件",
      "绑定 focus 类",
      "创建插槽"
    ],
    "correctIndex": 0,
    "explanation": "动态 v-on 参数会求值为事件名。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "场景：外层 div 上有捕获监听 @click.capture，内层有点击冒泡处理函数，点击内层时顺序如何？",
    "options": [
      "内层先",
      "外层捕获先（自顶向下，先于目标冒泡）",
      "同时",
      "报错：不支持 capture"
    ],
    "correctIndex": 1,
    "explanation": "捕获阶段从祖先向下执行，先于目标元素上的处理函数。",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "会渲染出什么 class？ ``` <script setup> const active=true const error=false </script> <template><div :class=\"{active, error}\">x</div></template> ```",
    "options": [
      "active error",
      "只有 error",
      "只有 active",
      "空"
    ],
    "correctIndex": 2,
    "explanation": "值为真的对象键会被包含；为假的 error 被排除。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "会渲染出什么内联样式？ ``` <script setup> const a = { color: \"red\" } const b = { background: \"yellow\" } </script> <template><div :style=\"[a, b]\">x</div></template> ```",
    "options": [
      "只有 color:red",
      "只有 background:yellow",
      "两种样式都被覆盖为空",
      "color:red 和 background:yellow（不冲突的键会合并）"
    ],
    "correctIndex": 3,
    "explanation": "样式数组会合并所有对象；只有冲突的属性会被后面的项覆盖，两个对象中不同的键都会生效。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "会得到什么 class？ ``` <div class=\"base\" :class=\"['extra', {on:true, off:false}]\">x</div> ```",
    "options": [
      "base extra on（静态类已合并）",
      "只有 extra",
      "base on off",
      "只有 off"
    ],
    "correctIndex": 0,
    "explanation": "静态 class 会与数组/对象形式的动态项合并；为假的 off 被排除。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "会得到什么样式？ ``` <script setup> const size=12 </script> <template><div :style=\"{fontSize: size + 'px'}\">x</div></template> ```",
    "options": [
      "font-size:12（缺少单位，无效）",
      "font-size:12px",
      "字面量 size",
      "class 中的 size"
    ],
    "correctIndex": 1,
    "explanation": "表达式拼接了 px，并作为 font-size 样式绑定。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "数值尺寸不带 px 时会是什么样式？ ``` <div :style=\"{width: 10}\">x</div> ```",
    "options": [
      "width:10，无单位无效被丢弃",
      "width:\"10\"，字面文本",
      "width:10px，尺寸类属性会自动追加单位",
      "报错"
    ],
    "correctIndex": 2,
    "explanation": "对于尺寸类属性，Vue 会为数值追加 px。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "场景：isActive 由 true 变为 false，应用于\n\n```\n:class=\"{active:isActive}\".\n```\n\n之后的 class 是？",
    "options": [
      "active 保留",
      "报错",
      "class=\"false\"",
      "更新时 active 被移除"
    ],
    "correctIndex": 3,
    "explanation": "动态 class 绑定会在每次渲染时做差异比较，并移除为假的键。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "会得到什么 CSS 变量样式？ ``` <div :style=\"{'--theme': color}\">x</div> ``` color=\"red\"",
    "options": [
      "--theme:red 被设置",
      "无效的自定义属性",
      "class --theme",
      "被忽略"
    ],
    "correctIndex": 0,
    "explanation": "带短横线的键会作为 CSS 自定义属性传入。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "会得到什么颜色？ ``` <div :style=\"{color: warn ? 'red' : 'black'}\">x</div> ``` warn=false",
    "options": [
      "red",
      "black",
      "字面量 warn",
      "未定义"
    ],
    "correctIndex": 1,
    "explanation": "三元表达式选中了 black 作为绑定值。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "嵌套数组会得到什么 class？ ``` <div :class=\"[[ 'a', {b:true}], 'c']\">x</div> ```",
    "options": [
      "只有 a",
      "只有 c",
      "a b c",
      "报错：嵌套"
    ],
    "correctIndex": 2,
    "explanation": "嵌套的 class 数组会递归展平，并包含值为真的对象键。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "静态样式 color:red 加上\n\n```\n:style=\"{color:'blue'}\"\n```\n\n会合并成？",
    "options": [
      "red（静态样式优先）",
      "没有样式",
      "两者都无效",
      "blue（动态样式覆盖该属性）"
    ],
    "correctIndex": 3,
    "explanation": "动态样式绑定会覆盖同名的静态内联属性，同时合并其他属性。",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "输入 \"x\" 后，段落显示什么？ ``` <script setup> import {ref} from \"vue\" const text=ref(\"\") </script> <template><input v-model=\"text\"><p>{{ text }}</p></template> ```",
    "options": [
      "x（input 事件同步）",
      "空",
      "text 字面量",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "默认的 input 事件同步会更新模型和段落。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "勾选复选框 A 和 C（值为 A、B、C，v-model 为 picked=[]）时，picked 里是什么？",
    "options": [
      "\"A\" 只有最后一个",
      "[\"A\",\"C\"] 数组",
      "true",
      "{A:true,C:true}"
    ],
    "correctIndex": 1,
    "explanation": "数组形式的复选框模型会收集已勾选的值。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "在 v-model.number 输入框中输入 5 后（n 为 ref 0），typeof n 是什么？模板 {{ typeof n }}",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "number 修饰符会把数字输入解析为数字。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "select multiple 初始持有什么？picked 为 ref [\"b\"]，选项值为 a/b/c",
    "options": [
      "Undefined",
      "所有选项",
      "\"b\" 字符串",
      "[\"b\"] 且 b 被选中"
    ],
    "correctIndex": 3,
    "explanation": "多选 select 的模型是与已选选项值匹配的数组。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "textarea 显示什么？bio 为 ref \"from model\"，textarea 内部文本为 \"inner\"，并使用 v-model bio",
    "options": [
      "from model（模型优先）",
      "inner",
      "两者拼接",
      "空"
    ],
    "correctIndex": 0,
    "explanation": "v-model 掌管 textarea 的值；内部文本会被忽略。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "场景：选项为 :value=\"{id:2}\" 的对象，picked 指向第二个对象。被选中的选项显示其标签；picked 的类型是？",
    "options": [
      "字符串 \"2\"",
      "对象 {id:2} 同一引用",
      "索引 1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "绑定的 :value 会保留对象同一性，以便模型匹配。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "场景：模板尝试\n\n```\n<input type=\"file\" v-model=\"pickedFile\">\n```\n\n绑定所选文件。为什么这在 Vue 中是错误的做法？",
    "options": [
      "文件输入上的 v-model 可用，并能存下 File",
      "浏览器拒绝脚本设置的文件值；应处理 change 事件并自行保存 File/FormData",
      "它需要 .number",
      "vue-router 会拦截文件"
    ],
    "correctIndex": 2,
    "explanation": "出于安全原因，文件输入的值无法以编程方式设置，因此 Vue 文档使用 change 处理函数，把 event.target.files 读入 FormData，而不是用 v-model。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "场景：单个复选框 v-model agree（非数组），已勾选。agree 是什么？",
    "options": [
      "[\"on\"] 数组",
      "undefined",
      "\"checked\" 字符串",
      "true 布尔默认值"
    ],
    "correctIndex": 3,
    "explanation": "单个复选框默认是布尔值 true/false。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "在失焦或 change 之前，向 v-model.lazy 输入框中输入会发生什么？",
    "options": [
      "在 change 事件前模型不变",
      "每次按键都更新模型",
      "模型被清空",
      "错误"
    ],
    "correctIndex": 0,
    "explanation": "lazy 会把同步推迟到 change 事件。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "单选组 picked 为 ref null，用户点击值为 \"b\" 的单选按钮。picked 是什么？",
    "options": [
      "null",
      "\"b\"",
      "true",
      "索引 1"
    ],
    "correctIndex": 1,
    "explanation": "选中单选按钮会把它自己的值存入模型。",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "DOM 节点被插入到哪里？ ``` <Teleport to=\"body\"><p>Moved</p></Teleport> ```",
    "options": [
      "仅在原位置",
      "在 DOM 中的 Teleport 标签内",
      "追加或移动到 body 目标",
      "被删除"
    ],
    "correctIndex": 2,
    "explanation": "Teleport 会把子节点实际放到目标位置，而逻辑父级保持不变。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "disabled=true 时 span 出现在哪里？ ``` <div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div> ```",
    "options": [
      "body",
      "head",
      "哪里都不出现",
      "原位置的 div 内"
    ],
    "correctIndex": 3,
    "explanation": "disabled 时会把子节点渲染在原位置。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "场景：逻辑父级的 @click 处理函数包裹了指向 body、内含按钮的 Teleport。点击被传送的按钮：逻辑父级处理函数会触发吗？",
    "options": [
      "会触发（保留逻辑冒泡）",
      "不会触发（按物理树）",
      "触发两次",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "Teleport 会保留到祖先的逻辑事件传播。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "event-handling"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "两个 Teleport 按顺序指向 body，先 First 后 Second。在 body 末尾的顺序是？",
    "options": [
      "Second 在前，First 在后",
      "按顺序追加：First 在前，Second 在后",
      "交错随机",
      "只有最后一个"
    ],
    "correctIndex": 1,
    "explanation": "片段会按模板/挂载顺序追加到目标。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "场景：对一个计数为 3 的计数器组件，将 Teleport 的 disabled 从 true 切换为 false。移动后计数器是多少？",
    "options": [
      "重置为 0",
      "被复制",
      "保持 3（同一实例被移动）",
      "报错"
    ],
    "correctIndex": 2,
    "explanation": "切换放置位置会移动同一子树，而不会重新挂载。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "在 Teleport 内 open 为 ref false 时渲染什么？ ``` <Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport> ```",
    "options": [
      "body 中的 Modal",
      "报错",
      "原位置隐藏的 Modal",
      "不传送任何内容（内部 v-if 控制）"
    ],
    "correctIndex": 3,
    "explanation": "Teleport 内的 v-if 和往常一样决定子节点的渲染。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "v-if"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "场景：Teleport to=\"#missing\"，不存在该元素且未使用 defer。开发环境的行为是？",
    "options": [
      "警告找不到目标，内容可能被放错位置",
      "静默留在原位置",
      "创建 #missing div",
      "setup 总是抛错"
    ],
    "correctIndex": 0,
    "explanation": "目标缺失时会发出警告，因为无法解析放置位置。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "场景：被传送的内容从逻辑祖先读取 provide，并注入 theme 为 dark。渲染什么？",
    "options": [
      "undefined（物理 body 上下文）",
      "通过逻辑注入得到 dark",
      "报错：传送破坏了 inject",
      "body 主题"
    ],
    "correctIndex": 1,
    "explanation": "逻辑层级（inject）不受物理位置迁移影响。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "会发生什么更新？被传送的段落为 {{ msg }}，msg 这个 ref 在内容位于 body 时从 a 变为 b",
    "options": [
      "冻结为 a",
      "在原位置重复",
      "b（同一响应式子树）",
      "报错"
    ],
    "correctIndex": 2,
    "explanation": "Teleport 不会做快照；响应式在目标位置继续生效。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "reactivity"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "对指向在同一挂载中稍后才渲染的容器的 Teleport 使用 defer，放置结果是？",
    "options": [
      "永久失败",
      "被禁用",
      "渲染到 head",
      "挂载完成后解析到目标"
    ],
    "correctIndex": 3,
    "explanation": "defer 会等主挂载完成后再解析目标。",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "Async 处于 pending 时显示什么？ ``` <Suspense><template #default><Async/></template><template #fallback><p>Loading</p></template></Suspense> ```",
    "options": [
      "Loading 后备内容",
      "Async 的部分内容",
      "空白",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "处于 pending 的边界会显示 fallback 插槽。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "场景：Async 解析为\n\n```\n<p>Ready</p>.\n```\n\n解析完成后 Suspense 显示什么？",
    "options": [
      "Loading",
      "Ready 默认内容",
      "两者叠加",
      "空白"
    ],
    "correctIndex": 1,
    "explanation": "解析完成后，边界会用默认插槽替换 fallback。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "没有异步依赖时渲染什么？ ``` <Suspense><template #default><p>{{x}}</p></template><template #fallback>Load</template></Suspense> ``` x=1",
    "options": [
      "Load",
      "报错",
      "立即显示 1",
      "x 字面量"
    ],
    "correctIndex": 2,
    "explanation": "同步内容会直接满足边界，没有 pending 阶段。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "场景：外层已解析，内层 Suspense 的异步子组件在外层默认插槽内处于 pending。会显示什么？",
    "options": [
      "内层内容只显示一部分",
      "整个外层 fallback",
      "空白",
      "外层内容，以及内层位置上的内层 fallback"
    ],
    "correctIndex": 3,
    "explanation": "嵌套边界会在各自位置独立地进入 pending。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "场景：async setup() 子组件被拒绝，祖先的 errorCaptured 记录了捕获。会显示 fallback 吗？",
    "options": [
      "错误传播到 errorCaptured（fallback 用于 pending，而非失败）",
      "一直显示 fallback，没有错误",
      "Ready 为空",
      "重试循环"
    ],
    "correctIndex": 0,
    "explanation": "拒绝属于错误而非 pending；错误处理会接管。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "在没有 Suspense 祖先的 setup await 时，defineAsyncComponent 加载期间显示什么？",
    "options": [
      "自动显示 fallback",
      "取决于异步组件自身的 loader/loadingComponent/delay 处理",
      "总是报错",
      "只显示空白"
    ],
    "correctIndex": 1,
    "explanation": "异步组件有自己的 loading/delay/error 选项，与 Suspense 的 pending 不同。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "场景：解析完成后，key 变化使 Suspense 默认子树的根变为新的异步组件。边界会怎样？",
    "options": [
      "永远保留旧内容",
      "崩溃",
      "新的依赖 pending 时回到 fallback",
      "两者都显示"
    ],
    "correctIndex": 2,
    "explanation": "新的 pending 依赖会让边界重新挂起。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "同一默认插槽中的两个异步兄弟组件只有一个处于 pending、另一个已解析时，渲染什么？",
    "options": [
      "只显示已解析的兄弟组件",
      "报错",
      "两者都显示部分内容",
      "在两者都就绪前显示边界 fallback（边界是原子的）"
    ],
    "correctIndex": 3,
    "explanation": "一个边界会一直显示 fallback，直到其整个默认子树解析完成。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "场景：fallback 插槽本身包含没有嵌套 Suspense 的 async setup。结果如何？",
    "options": [
      "不恰当地使边界挂起或报错——它需要自己的 Suspense",
      "可作为 pending fallback 正常工作",
      "渲染为静态内容",
      "Teleport"
    ],
    "correctIndex": 0,
    "explanation": "fallback 中的异步内容需要自己的边界才能独立地 pending。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "SSR 场景：采用流式渲染，Suspense 区块慢、其余部分快。响应的首次刷新会输出什么？",
    "options": [
      "直到最慢的部分才输出",
      "先流式输出快的区块，慢的边界稍后输出",
      "需要 renderToString 才报错",
      "整页只显示 fallback"
    ],
    "correctIndex": 1,
    "explanation": "流式 SSR 会逐步发送已就绪的边界。",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "ssr"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "场景：KeepAlive 视图 Alpha 的计数器递增到 5，切换到 Beta，再切回 Alpha。Alpha 的计数器是多少？",
    "options": [
      "重置为 0",
      "报错",
      "保持为 5（实例被缓存）",
      "Beta 的计数器"
    ],
    "correctIndex": 2,
    "explanation": "被停用的 Alpha 实例及其状态会被暂存并在返回时恢复。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "当被缓存子组件因 v-if 切换为关闭而隐藏时，会输出什么日志？已注册 onDeactivated/onUnmounted 钩子。",
    "options": [
      "unmounted",
      "无输出",
      "mounted",
      "deactivated（不会 unmounted）"
    ],
    "correctIndex": 3,
    "explanation": "KeepAlive 对被缓存的子组件执行停用，而不是卸载。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "在 include=\"Alpha\" 时，Beta 切走再切回：Beta 的本地文本会怎样？",
    "options": [
      "重置（Beta 未被缓存，已卸载）",
      "像 Alpha 一样保留",
      "include 报错",
      "被传送到别处"
    ],
    "correctIndex": 0,
    "explanation": "不匹配的组件不会被缓存，其状态会丢失。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "在 max=1 时，先访问 A 再访问 B（A 被淘汰），然后回到 A。A 的状态如何？",
    "options": [
      "保持不变",
      "重置为初始状态（A 按 LRU 被淘汰）",
      "max 报错",
      "共享 B 的状态"
    ],
    "correctIndex": 1,
    "explanation": "缓存超过 max 时会淘汰最近最少使用的条目 A。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "对于同时记录 mounted 和 activated 的 KeepAlive 子组件，首次出现时钩子的执行顺序是什么？",
    "options": [
      "只执行 activated",
      "先 activated 后 mounted",
      "先 mounted 后 activated",
      "两者都不执行"
    ],
    "correctIndex": 2,
    "explanation": "新的缓存子组件会先挂载再激活；再次访问时只激活。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "场景：被缓存的页面在 onActivated 中重新获取列表。1 小时后返回，mounted 不执行但 activated 执行。结果是什么？",
    "options": [
      "永远显示旧数据",
      "无论如何都会重新挂载",
      "报错",
      "activated 中的刷新逻辑会执行"
    ],
    "correctIndex": 3,
    "explanation": "activated 是被缓存视图的刷新时机。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "会缓存什么？ ``` <KeepAlive include=\"Alpha\"><component :is=\"view\"/></KeepAlive> ``` 视图 Beta，名称为 Beta",
    "options": [
      "Beta 正常卸载（未被包含）",
      "Beta 被缓存",
      "两者都缓存",
      "动态组件报错"
    ],
    "correctIndex": 0,
    "explanation": "include 按组件名匹配，Beta 不在列表中。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "场景：同一组件类型，路由参数 id 从 1 变为 2，在 KeepAlive 路由视图中使用 key=route.fullPath。实例情况如何？",
    "options": [
      "复用同一个实例",
      "每个 key 各自一个缓存条目",
      "fullPath 作为 key 报错",
      "参数不参与缓存"
    ],
    "correctIndex": 1,
    "explanation": "key 用于区分不同参数变体的缓存身份。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "在视图从 Alpha 切换到 Beta 时，不使用 KeepAlive 与使用 KeepAlive 相比（状态方面）有何不同？",
    "options": [
      "两者都保留",
      "使用 KeepAlive 销毁更快",
      "不使用：Alpha 被销毁；使用：Alpha 被停用并保留",
      "报错"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive 将被包含子组件的销毁改为停用。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "场景：KeepAlive 中 exclude=\"Temp\"，子组件名为 Temp。切走再切回后状态如何？",
    "options": [
      "保留",
      "缓存在 body 中",
      "报错",
      "重置（被排除）"
    ],
    "correctIndex": 3,
    "explanation": "exclude 会阻止缓存，与 include 的默认行为无关。",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "在未命名的 Transition 中 show 从 false 变为 true 时，进入动画开始时会应用哪些类名？（CSS 过渡类名）",
    "options": [
      "v-enter-active + v-enter-from",
      "v-leave-active",
      "fade-enter",
      "仅 v-enter-to"
    ],
    "correctIndex": 0,
    "explanation": "进入动画以 from 和 active 类开始，随后 to 替换 from。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "在离开动画的整个持续时间内，哪个类名始终保留？",
    "options": [
      "v-enter-from",
      "v-leave-active",
      "v-enter-active",
      "appear"
    ],
    "correctIndex": 1,
    "explanation": "leave-active 在整个离开阶段承载时序。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "在 mode=\"out-in\" 下通过 v-if 将 A 切换为 B，动画顺序如何？",
    "options": [
      "B 先进入，然后 A 离开",
      "两者同时进行",
      "A 完全离开后，B 再进入",
      "没有离开动画"
    ],
    "correctIndex": 2,
    "explanation": "out-in 会让离开动画先完成，再执行进入动画。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "在 mode=\"in-out\" 下，切换时的顺序如何？",
    "options": [
      "A 先离开，然后 B",
      "in-out 无效报错",
      "两者都进入",
      "B 在 A 仍存在时进入，随后 A 离开（重叠）"
    ],
    "correctIndex": 3,
    "explanation": "in-out 会在旧的离开动画结束前开始新的进入动画。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "在 :css=\"false\" 时，离开钩子尚未调用 done，正在离开的元素会怎样？",
    "options": [
      "保留直到调用 done()",
      "立即被移除",
      "被复制",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "JS 过渡会等待 done 回调来完成阶段时序。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "在首次挂载时，使用 appear 和 name=\"fade\" 会应用哪些类名？",
    "options": [
      "无",
      "开始时为 fade-enter-from + fade-enter-active",
      "fade-leave",
      "仅 v-enter"
    ],
    "correctIndex": 1,
    "explanation": "命名的 appear 会在首次插入时触发带前缀的进入类名。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "带 key 的 TransitionGroup 重排序：哪个类名驱动位移动画？",
    "options": [
      "*-leave-to",
      "*-enter-active",
      "*-move",
      "appearing"
    ],
    "correctIndex": 2,
    "explanation": "move 类为重新排序的带 key 元素驱动 FLIP 位移动画。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "在基础 Transition 中 show 从 true 变为 false 时会发生什么？",
    "options": [
      "瞬间消失，无类名",
      "单子节点规则报错",
      "元素保持隐藏",
      "离开类名执行后元素被移除"
    ],
    "correctIndex": 3,
    "explanation": "离开阶段先播放动画，然后才从 DOM 中移除。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "场景：Transition 包裹两个由 v-if 切换的兄弟元素（不是单一根组件）。结果如何？",
    "options": [
      "Transition 期望单一子节点；多根子节点会出错或行为未定义——请用组件/元素包裹",
      "两者都能完美动画",
      "仅第一个有确定的动画",
      "生产环境总是报错"
    ],
    "correctIndex": 0,
    "explanation": "Transition 一次只对一个子节点做动画；多个根节点需要一个包装组件/元素。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "在 name=\"fade\" 时，进入动画的 CSS 定义如下\n\n```\n.fade-enter-active{transition:opacity .3s}.\n```\n\n应用的类名使用哪个前缀？",
    "options": [
      "v-enter-active",
      "fade-enter-active",
      "enter-active",
      "transition"
    ],
    "correctIndex": 1,
    "explanation": "name 会为生成的类名加上 fade- 前缀。",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "当值变为 \"danger\" 后应用什么样式？ ``` const vPaint = { updated(el, b) { el.style.color = b.value === \"danger\" ? \"red\" : \"black\" } } <p v-paint=\"level\">x</p> ``` level 初始为 \"safe\"，随后设为 \"danger\"",
    "options": [
      "指令没有效果（updated 只记录日志）",
      "文本永远保持默认",
      "当 updated 看到 danger 时段落颜色变为红色",
      "报错：updated 无法设置样式"
    ],
    "correctIndex": 2,
    "explanation": "updated 钩子在宿主更新时重新求值 binding.value，danger 时涂成红色，否则为黑色。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "会输出什么日志？ ``` <script setup> const kind = \"background\" const vColor = { mounted(el, b) { console.log(b.arg) } } </script> <template><p v-color:[kind]>x</p></template> ```",
    "options": [
      "\"[kind]\" 字面量",
      "background（动态参数由 kind 求值）",
      "x",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "方括号形式的指令参数是动态表达式，因此 [kind] 求值为 \"background\"，作为 binding.arg。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "在 n 从 0 变为 1 后，updated 指令会输出什么日志？ ``` const vLog={updated:(el,b)=>console.log(b.value)} const n=ref(0) <p v-log=\"n\">{{n}}</p> ``` 点击使 n 递增",
    "options": [
      "更新时输出 1",
      "无输出（updated 不适用于宿主）",
      "只在挂载时输出 0",
      "updated 钩子名称报错"
    ],
    "correctIndex": 0,
    "explanation": "updated 钩子在宿主更新后看到新的绑定值。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "会发生什么？ ``` const vMark = { beforeMount(el) { el.dataset.prepped = \"yes\" } } <p v-mark>text</p> ```",
    "options": [
      "报错：beforeMount 不是指令钩子",
      "dataset 标记会在元素插入父节点之前设置",
      "在 updated 之前什么也不做",
      "元素被移除"
    ],
    "correctIndex": 1,
    "explanation": "beforeMount 是有效的指令钩子，在插入之前执行，因此像 dataset 标记这样的预备性 DOM 写入发生在挂载前。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "对于 <p v-mark.right>，String(binding.modifiers.right) 的值是什么？指令在 mounted 中输出它",
    "options": [
      "\"right\"",
      "\"false\"",
      "\"true\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "点号后的修饰符是 binding.modifiers 上的布尔标记。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "普通函数形式的指令\n\n```\nconst vLog=(el,b)=>console.log(\"u\"+b.value);\n```\n\nn 从 0 变为 1 触发宿主更新。会输出什么日志？",
    "options": [
      "仅挂载时",
      "无输出",
      "仅卸载时",
      "挂载和更新时都会调用"
    ],
    "correctIndex": 3,
    "explanation": "函数简写会在 mounted 和 updated 时执行。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "场景：指令在 mounted 中添加 window 监听器，在 beforeUnmount 中移除。宿主被移除时，监听器如何？",
    "options": [
      "在 beforeUnmount 钩子中被移除",
      "泄漏",
      "永远运行",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "beforeUnmount 是指令的清理时机。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "对于 v-log=\"5\"，首次 mounted 输出日志时 binding.oldValue 的值是什么？",
    "options": [
      "5",
      "undefined",
      "0",
      "元素"
    ],
    "correctIndex": 1,
    "explanation": "初次挂载时不存在之前的值。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "场景：\n\n```\napp.directive(\"hide\", {mounted(el){el.style.display=\"none\"}}),\n```\n\n模板为 <p v-hide>x</p>。渲染结果如何？",
    "options": [
      "显示 x",
      "全局指令报错",
      "p 被隐藏（指令生效）",
      "插槽"
    ],
    "correctIndex": 2,
    "explanation": "全局指令定义会在任何 v-hide 用法中执行。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "会输出什么日志？ ``` const vTag={mounted:(el)=>console.log(el.tagName)} <input v-tag> ```",
    "options": [
      "undefined",
      "小写的 input",
      "div",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "对于 HTML 元素，el.tagName 为大写；指令接收到的是真实元素。",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "会渲染出什么？ ``` <script> const mixin={data:()=>({count:1,x:1})} export default { mixins:[mixin], data:()=>({count:2}), template:\"{{count}}-{{x}}\" } </script> ```",
    "options": [
      "2-1（组件覆盖 count，mixin 的 x 保留）",
      "1-1",
      "2-2",
      "合并报错"
    ],
    "correctIndex": 0,
    "explanation": "data 会合并，组件中的值覆盖同名键。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "会渲染出哪个问候语？mixin 的方法 greet 返回 \"mixin\"，组件的 greet 返回 \"component\"，模板 {{greet()}}",
    "options": [
      "mixin",
      "component（同名键覆盖）",
      "两者拼接",
      "冲突报错"
    ],
    "correctIndex": 1,
    "explanation": "与生命周期钩子的组合方式不同，方法选项按键覆盖。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "钩子日志顺序？mixin 的 mounted 打印 mixin，组件的 mounted 打印 comp",
    "options": [
      "只有 comp",
      "先 comp 后 mixin",
      "先 mixin 后 comp",
      "两者都报错"
    ],
    "correctIndex": 2,
    "explanation": "生命周期钩子按 mixin 优先的顺序组合。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "lifecycle"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "两个 mixin，a 的 x=10，b 的 x=20，组件没有 x。渲染出的 x 是多少？",
    "options": [
      "10，第一个生效",
      "两者都有",
      "报错",
      "20，后一个 mixin 生效"
    ],
    "correctIndex": 3,
    "explanation": "在合并过程中，对于相同的 data 键，后一个 mixin 会覆盖前一个。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "场景：mixin 的方法 label() 返回 \"from mixin\"，组件没有覆盖。模板 {{label()}} 会渲染出什么？",
    "options": [
      "from mixin",
      "报错",
      "undefined",
      "字面量 label"
    ],
    "correctIndex": 0,
    "explanation": "不冲突的 mixin 方法在实例上可用。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "mixin 和组件都侦听 n 并打印日志。n 变化时会打印什么？",
    "options": [
      "只有组件",
      "两个处理函数都会执行（watch 合并为数组）",
      "只有 mixin",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "watch 选项是组合而非覆盖。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "watchers"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "场景：\n\n```\napp.mixin({created(){log}})\n```\n\n全局注册。每个组件创建时都会打印日志吗？",
    "options": [
      "只有根组件",
      "都没有，Vue3 已移除",
      "每个组件实例",
      "只有路由组件"
    ],
    "correctIndex": 2,
    "explanation": "全局 mixin 会合并到所有组件中。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "extends 一个 data 为 {msg:\"base\"} 的 base，组件 data 为 {extra:1}。模板 {{msg}} 会渲染出什么？",
    "options": [
      "报错，不支持 extends",
      "extra",
      "空",
      "base（已合并）"
    ],
    "correctIndex": 3,
    "explanation": "extends 会把普通选项合并到组件选项之下。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "场景：两个组件使用同一个 mixin 的 data 工厂函数，count 初始为 0。实例 A 自增后，B 的 count 是多少？",
    "options": [
      "0，各自拥有工厂对象",
      "共享自增结果",
      "报错",
      "两者都重置"
    ],
    "correctIndex": 0,
    "explanation": "尽管共享 mixin 定义，每个实例的 data 函数仍会隔离状态。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "mixin 定义 prop size，默认值为 1；组件定义 size，默认值为 9（父组件没有传值）。渲染出的 size 是多少？",
    "options": [
      "1，来自 mixin",
      "9，组件定义生效",
      "冲突报错",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "组件的 prop 声明会覆盖 mixin 中同名键的定义。",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "props"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "挂载并自增后会渲染出什么？ ``` <script> export default { data(){return{n:0}}, methods:{add(){this.n++}}, mounted(){this.add()} } </script> <template>{{n}}</template> ```",
    "options": [
      "0",
      "报错，this 未绑定",
      "1",
      "字面量 n"
    ],
    "correctIndex": 2,
    "explanation": "Options API 的方法会绑定到实例；mounted 调用 add 使响应式数据自增。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "场景：在 mounted 中把 this.add 提取为 const add（对象方法），随后调用 add()。能正常工作吗？",
    "options": [
      "this 为 undefined，报错",
      "绑定到 DOM",
      "只有箭头函数方法可以",
      "可以：方法会自动绑定到实例"
    ],
    "correctIndex": 3,
    "explanation": "Vue 会绑定方法，因此分离的引用仍保留实例的 this。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "创建时和变化时分别打印什么？ ``` <script> export default { data(){ return { n: 2 } }, watch: { n: { handler(now, before){ console.log(now, before) }, immediate: true } } } </script> ``` 随后把 n 设为 5",
    "options": [
      "立即打印 2 undefined，然后打印 5 2",
      "只打印 5 2",
      "变化前什么都不打印",
      "在 watch 对象中使用 immediate 报错"
    ],
    "correctIndex": 0,
    "explanation": "对象形式的 watch 配合 immediate:true 会在创建时以 undefined 作为旧值触发，之后在变化时以新值和旧值对触发。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "当 n 从 2 变成 5 时打印什么？\n\n```\nwatch:{n(now,before){console.log(now,before,this.n)}}\n```",
    "options": [
      "2 5 2",
      "5 2 5",
      "什么都不打印",
      "处理函数参数报错"
    ],
    "correctIndex": 1,
    "explanation": "Options API 的 watch 处理函数会收到新值、旧值，以及绑定到实例的 this，后者显示新值。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "场景：两个组件实例的 data 计数相互独立。A 自增到 1 后，B 是多少？",
    "options": [
      "1，共享对象",
      "共享导致报错",
      "0（每个实例都有 data 工厂）",
      "两者都跟随父组件"
    ],
    "correctIndex": 2,
    "explanation": "组件的 data 必须是函数，为每个实例返回一个新对象。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "点击 add 后会渲染出什么（n 从 1 开始）？Options API 的 button @click=\"add\" {{n}}",
    "options": [
      "1",
      "报错，找不到方法",
      "字面量 add",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "方法引用会响应式地使 this.n 自增。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "场景：清理代码在 Vue3 Options API 中使用了 destroyed() 钩子名。它会在卸载时运行吗？",
    "options": [
      "不会，已重命名为 unmounted；destroyed 不会被调用",
      "会，它是别名",
      "仅在开发环境",
      "仅在服务端"
    ],
    "correctIndex": 0,
    "explanation": "Vue3 把 destroyed 重命名为 unmounted。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "在 Vue3 中使用 filters 选项 {{ msg | capitalize }} 会发生什么？",
    "options": [
      "与 Vue2 一样正常工作",
      "已移除：不再支持 filters，请使用方法或计算属性",
      "自动转为方法",
      "仅在 SSR 中可用"
    ],
    "correctIndex": 1,
    "explanation": "Vue3 移除了模板 filters；请改为调用函数。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "场景：在 Vue3 Options API 中访问 $listeners，期望得到父组件的监听器对象。实际值是什么？",
    "options": [
      "独立的 $listeners 对象",
      "DOM 节点",
      "undefined，已合并进 $attrs（监听器属于透传属性）",
      "总是报错"
    ],
    "correctIndex": 2,
    "explanation": "Vue3 把 $listeners 合并进了 $attrs。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "emits"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "会渲染出什么？mounted 在挂载并添加 class 后测量 this.$refs.box 的 offsetWidth。此时 DOM ref 可用吗？",
    "options": [
      "在 mounted 中为 null",
      "只在 updated 中可用",
      "报错，$refs 已被移除",
      "元素在 mounted 中已存在"
    ],
    "correctIndex": 3,
    "explanation": "模板 ref 在首次挂载后才会填充。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "点击 inc 后会渲染出什么？ ``` <script> import { ref } from \"vue\" export default { setup() { const count = ref(10); const inc = () => count.value++; return { count, inc } }, template: '<button @click=\"inc\">{{ count }}</button>' } </script> ```",
    "options": [
      "11（返回的绑定会暴露给模板；ref 自动解包）",
      "count ref 对象",
      "报错：setup 的绑定在模板中需要 .value",
      "10，保持不变"
    ],
    "correctIndex": 0,
    "explanation": "从 setup 返回的绑定会以顶层 ref 解包的方式暴露给模板，因此 inc 会把显示值更新为 11。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "templates"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "会渲染出什么？ ``` <script> import { h, ref } from \"vue\" export default { setup() { const n = ref(3); return () => h(\"p\", n.value) } } </script> ```",
    "options": [
      "ref 对象的文本",
      "由返回的渲染函数得到的 <p>3</p>",
      "字面量 setup",
      "报错：setup 必须返回绑定"
    ],
    "correctIndex": 1,
    "explanation": "setup() 可以直接返回渲染函数；它会闭包引用该 ref 并渲染其当前值。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "钩子的日志顺序是什么？ ``` onBeforeMount log before; onMounted log mounted ``` 在 script setup 中",
    "options": [
      "mounted 在前",
      "只有 mounted",
      "before 在前",
      "只有 setup"
    ],
    "correctIndex": 2,
    "explanation": "在生命周期中，挂载前钩子先于 mounted 执行。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "场景：异步 setup 中 await 获取 user；组件渲染在 Suspense 的 default 插槽内。等待期间会显示什么？",
    "options": [
      "访问 user.name 报错",
      "仅在 SSR 中",
      "永远是空白",
      "Suspense 的 fallback"
    ],
    "correctIndex": 3,
    "explanation": "异步 setup 会挂起，并显示最近的 Suspense fallback。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "父组件把 count prop 从 3 改为 8，子组件的 script setup 中进行了解构\n\n```\nconst {count}=defineProps([\"count\"])\n```\n\nVue3.5 模板 {{count}}。会渲染出什么？",
    "options": [
      "8，解构后的 prop 仍是响应式的",
      "3，保持不变",
      "解构报错",
      "count ref 对象"
    ],
    "correctIndex": 0,
    "explanation": "在 Vue3.5 中，解构后的 prop 仍会对父组件的更新保持响应式。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "场景：setup() 返回 {count} 绑定对象（非 SFC），模板使用 count ref。模板会显示解包后的值吗？",
    "options": [
      "ref 对象",
      "数字值",
      "绑定报错",
      "字面量 count"
    ],
    "correctIndex": 1,
    "explanation": "返回的绑定会以 ref 解包的形式暴露给渲染函数或模板。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "在模块作用域中，setup() 里的箭头函数或普通函数内的 this 是什么？",
    "options": [
      "实例代理",
      "父组件",
      "undefined（setup 中没有 this）",
      "DOM"
    ],
    "correctIndex": 2,
    "explanation": "Composition API 的 setup 不依赖 this。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "场景：setup 只调用一次，prop 变化会触发重新渲染但不会重新执行 setup。在 setup 中创建的本地 ref 会保留吗？",
    "options": [
      "每次渲染都重置",
      "只有 computed 会保留",
      "报错",
      "在多次更新之间保留"
    ],
    "correctIndex": 3,
    "explanation": "setup 的初始化对每个实例只运行一次；ref 会保留。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "reactivity"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "在普通的 setup(props, ctx) 中，context.emit 做什么？父组件的 @save 处理函数通过\n\n```\nctx.emit(\"save\",5)\n```\n\n接收载荷 5",
    "options": [
      "父组件收到 5",
      "什么都不发生",
      "DOM 事件",
      "ctx 报错"
    ],
    "correctIndex": 0,
    "explanation": "setup 上下文中的 emit 是组件事件的触发器。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "emits"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "场景：在 setup 中调用的组合式函数注册了 onUnmounted 来清理定时器。卸载时会清理吗？",
    "options": [
      "不会，钩子在 setup 之外",
      "会，清理会执行",
      "定时器总会泄漏",
      "组合式函数报错"
    ],
    "correctIndex": 1,
    "explanation": "在 setup 中同步注册会把生命周期绑定到实例。",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "渲染结果是什么？ ``` <script setup> const greet=(name)=>\"Hello \"+name </script> <template>{{ greet(\"Vue\") }}</template> ```",
    "options": [
      "函数",
      "greet 字面量",
      "Hello Vue",
      "setup 模板报错"
    ],
    "correctIndex": 2,
    "explanation": "顶层 setup 绑定会暴露给 SFC 模板，并且可以被调用。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "哪些段落会变红？ ``` <template><p>inside</p></template> <style scoped>p{color:red}</style> ``` 再加上组件之后的父级 <p>outside</p>",
    "options": [
      "两者都变红",
      "都不会",
      "只有外面的段落",
      "只有组件内的 p"
    ],
    "correctIndex": 3,
    "explanation": "scoped 样式会附加哈希属性，只匹配组件自身的元素。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "元素最终会得到什么 class？ ``` <style module>.title{color:red}</style> <template><h1 :class=\"$style.title\">T</h1></template> ```",
    "options": [
      "由 CSS module 生成的哈希 title class",
      "title 字面量",
      "没有 class",
      "module title"
    ],
    "correctIndex": 0,
    "explanation": "$style.title 会映射到生成的 scoped class 名。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "场景：父模板 ref 通过 defineExpose 访问子组件暴露的 {n:5}。父级读取 childRef.value.n 会得到什么？",
    "options": [
      "undefined（已封闭）",
      "5（已暴露）",
      "DOM 元素",
      "defineExpose 报错"
    ],
    "correctIndex": 1,
    "explanation": "defineExpose 会把选定的绑定发布到父级的 refs/proxy。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "ref"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "场景：SFC 没有 defineExpose，父级指向子组件的 ref 尝试读取 childRef.value.secretState。结果是什么？",
    "options": [
      "秘密值",
      "整个 setup",
      "undefined（在 script setup 中未暴露）",
      "DOM"
    ],
    "correctIndex": 2,
    "explanation": "script setup 默认是封闭的；只有 defineExpose 能跨越边界。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "在 script setup 上声明 generic=\"T extends {id:number}\" 表示什么？",
    "options": [
      "CSS 类型",
      "插槽名",
      "路由参数",
      "用于组件 props/emits 类型标注的泛型类型参数 T"
    ],
    "correctIndex": 3,
    "explanation": "generic 属性为 SFC 声明带约束的泛型类型变量，用于类型标注。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "场景：子 SFC 中是普通的\n\n```\n<style>p{color:red}</style>\n```\n\n父组件也有 p 元素。父级 p 的颜色是？",
    "options": [
      "全局变红（未 scoped 会泄漏）",
      "不受影响（scoped）",
      "蓝色",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "未加 scoped 的 SFC 样式一旦被引入就是全局的。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "子组件 scoped 样式里写了 :slotted(span)，父级插槽传入 <span>，结果如何？",
    "options": [
      "父级的 span 没有样式",
      "通过 :slotted 选择器获得样式",
      "slotted 报错",
      "仅子组件根元素"
    ],
    "correctIndex": 1,
    "explanation": ":slotted 让 scoped 样式能够命中父级提供的插槽元素。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "slots"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "场景：用了 <style lang=\"scss\">，但 Vite Vue 项目里没有安装 sass。构建会怎样？",
    "options": [
      "内置支持，正常工作",
      "静默丢弃样式",
      "报错：缺少预处理器",
      "运行时回退"
    ],
    "correctIndex": 2,
    "explanation": "lang 预处理器属于外部依赖，并不会被打包内置。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "SFC 同时有 <script> export default {name:\"Card\"} 和 <script setup> 逻辑。devtools 中显示的名字是？",
    "options": [
      "undefined",
      "报错：两个 script",
      "setup 的文件名总被忽略",
      "来自普通 script 的 name：Card"
    ],
    "correctIndex": 3,
    "explanation": "共存的普通 script 可以提供 options/name，而 setup 负责组合式逻辑。",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "场景：useCart() 返回 toRefs(state)，因此模板使用 { total, count } 这些 ref。代码在促销操作中执行\n\n```\ntotal.value = 50\n```\n\n此时 state.total 的值是多少？",
    "options": [
      "50（toRefs 生成的 ref 会写回响应式源对象）",
      "0（ref 只是快照）",
      "报错：不能写入 toRefs 生成的 ref",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "toRefs 生成的 ref 与源属性是双向绑定，因此写入 total.value 会更新 state.total，以及所有读取它的使用方。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "state.x=5 之后会渲染什么？ ``` import {reactive,toRefs} const state=reactive({x:1}) const {x}=toRefs(state) <template>{{x}}</template> ```",
    "options": [
      "1",
      "5",
      "x 字面量",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "源属性变化时，ref 会保持同步。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "通过 toRef(getter) 得到的值是多少？ ``` import {ref,toRef} const source=ref(2) const doubled=toRef(()=>source.value*2) source.value=3 console.log(doubled.value) ```",
    "options": [
      "4",
      "undefined",
      "6",
      "报错：getter 不能用于 toRef"
    ],
    "correctIndex": 2,
    "explanation": "传入 getter 的 toRef 会创建一个响应式 ref，追踪源计算的结果。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "场景：\n\n```\nconst {a}=toRefs(reactive({a:1}));\n```\n\n普通拷贝 {...state} 得到的 a 是脱离的，修改后不同步。toRef 得到的 a 会与 state.a 同步吗？",
    "options": [
      "是拷贝版本",
      "两者都同步",
      "报错",
      "原始对象关联的 a（拷贝是脱离的）"
    ],
    "correctIndex": 3,
    "explanation": "toRefs 关联的是原始响应式属性，不像展开那样生成快照。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "渲染结果是什么？ ``` const state=reactive({n:1}) const {n}=toRefs(state) n.value=6 <template>{{state.n}}</template> ```",
    "options": [
      "6",
      "1",
      "n 字面量",
      "报错：只读 ref"
    ],
    "correctIndex": 0,
    "explanation": "写入 toRefs 生成的 ref 会同步更新源对象。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "场景：toRef(obj,\"missing\") 在 key 还不存在时读取，模板中显示 {{refVal}}。会显示什么？",
    "options": [
      "报错",
      "undefined/空",
      "missing 字面量",
      "创建 key，值为 0"
    ],
    "correctIndex": 1,
    "explanation": "属性不存在时，ref 在被赋值之前读取为 undefined。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "写入 toRefs(readonlyObj) 生成的 ref 会怎样？",
    "options": [
      "写入成功",
      "变成响应式",
      "和源一样只读：被阻止并警告",
      "报错：toRefs 不能用于 readonly"
    ],
    "correctIndex": 2,
    "explanation": "从 readonly 源派生的 ref 仍然是只读视图。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "readonly"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "场景：先取 toRefs(state)，之后给 state 添加 newKey=1。返回的对象里有 newKey 这个 ref 吗？",
    "options": [
      "有，自动生成",
      "只有数组才这样",
      "添加时会报错",
      "没有：调用时对 key 做了快照"
    ],
    "correctIndex": 3,
    "explanation": "toRefs 只会在调用时枚举一次已有的 key。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "通过 toRefs 处理 prop 后会渲染什么？ ``` const {count}=toRefs(props) template {{count}} parent changes 1->2 ```",
    "options": [
      "2：与 prop 关联的 ref",
      "1：被冻结",
      "count 对象",
      "报错：props 不能用于 toRefs"
    ],
    "correctIndex": 0,
    "explanation": "在传统 setup 中，toRefs(props) 会保留每个 prop 各自的响应性。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "会输出什么？ ``` import {reactive,toRefs} const s=reactive({a:1}) const refs=toRefs(s) refs.a.value=4 console.log(s.a) ```",
    "options": [
      "1",
      "4",
      "undefined",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "由 ref 组成的对象会写回响应式源。",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "渲染结果是什么？ ``` <script setup> import {readonly} from \"vue\" const r=readonly({n:1}) r.n=2 </script> <template><p>{{r.n}}</p></template> ```",
    "options": [
      "2",
      "生产环境崩溃报错",
      "1：写入被阻止",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "readonly 代理会阻止赋值（开发环境给出警告），值保持不变。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "尝试 ro.n=9 之后 original.n 是多少？ ``` const original=reactive({n:1}) const ro=readonly(original) ro.n=9 console.log(original.n) ```",
    "options": [
      "9",
      "undefined",
      "报错",
      "1：没有变化"
    ],
    "correctIndex": 3,
    "explanation": "经由 readonly 视图的写入不会到达目标对象。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "尝试嵌套写入后会渲染什么？ ``` const ro=readonly({nested:{n:1}}) ro.nested.n=2 <template>{{ro.nested.n}}</template> ```",
    "options": [
      "1：深层只读，已被阻止",
      "2：深层可修改",
      "总是报错",
      "空"
    ],
    "correctIndex": 0,
    "explanation": "深层 readonly 会包裹嵌套读取，因此嵌套写入也会被阻止。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "会输出什么？ ``` import {readonly,isReadonly} const ro=readonly({n:1}) console.log(isReadonly(ro), isReadonly({n:1})) ```",
    "options": [
      "true true",
      "true false",
      "false true",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "isReadonly 只能识别被代理包裹的对象。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "场景：\n\n```\nshallowReadonly({nested:{n:1}})\n```\n\n顶层写入被阻止，嵌套写入呢？",
    "options": [
      "两者都被阻止",
      "顶层写入成功",
      "嵌套写入成功（内层是普通对象）",
      "shallow 报错"
    ],
    "correctIndex": 2,
    "explanation": "shallowReadonly 只保护根层级。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "场景：提供方 provide 了 readonly(state)；随后提供方修改源 state.n。后代的模板会显示什么？",
    "options": [
      "冻结的初始值",
      "报错：不能 inject readonly",
      "undefined",
      "实时更新（读取会追踪源）"
    ],
    "correctIndex": 3,
    "explanation": "响应式源的 readonly 视图在读取时仍然保持实时。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "provide-inject"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "通过\n\n```\ntoRaw(readonlyObj).n=5\n```\n\n之后再读取原对象，会怎样？",
    "options": [
      "直接写原始对象绕过代理，读到 5",
      "仍被阻止",
      "报错：toRaw 不能用于 readonly",
      "得到独立副本"
    ],
    "correctIndex": 0,
    "explanation": "toRaw 返回目标对象；持有它就能绕过只读保护（逃生通道）。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "渲染结果是什么？父级 provide 了 readonly 的 ref count；后代模板读取它，随后父级自增源 ref。会显示什么？",
    "options": [
      "只有初始值",
      "更新后的 count",
      "undefined",
      "报错：readonly ref"
    ],
    "correctIndex": 1,
    "explanation": "readonly(ref) 是实时视图，会更新后代，同时阻止后代写入。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "场景：子组件收到 readonly 的 prop 对象，在方法里尝试嵌套赋值（开发环境）。会怎样？",
    "options": [
      "父级被更新",
      "生产环境抛错",
      "给出警告并被阻止；应改用 emit",
      "静默生效"
    ],
    "correctIndex": 2,
    "explanation": "readonly 表示只有拥有者才能写入，应通过事件/操作来修改。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "props"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "isProxy(readonly({})) 与 isReactive 的结果分别是什么？",
    "options": [
      "两者都为 false",
      "报错",
      "isReactive 为 true",
      "isProxy 为 true，isReactive 为 false（readonly 类型）"
    ],
    "correctIndex": 3,
    "explanation": "isProxy 是通用检测，能识别代理；按类型检测则可区分 readonly 与 reactive。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "会输出什么？ ``` <script setup> import { ref, watchEffect } from \"vue\" const a = ref(1) const b = ref(10) watchEffect(() => console.log(a.value + b.value)) a.value = 2 </script> ```",
    "options": [
      "先 11 再 12（两次读取都被追踪；和会重新计算）",
      "先 3 再 12",
      "仅 12",
      "什么都不输出"
    ],
    "correctIndex": 0,
    "explanation": "该副作用同时读取了 a 和 b，因此任意一个变化都会用新的和重新运行它（初始为 11，之后为 12）。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "初始会输出什么？ ``` const n=ref(2) watchEffect(()=>console.log(n.value)) ``` 之后没有变化",
    "options": [
      "变化前什么都不输出",
      "立即输出 2",
      "undefined",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect 在创建时执行一次。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "在模板场景中 n 被重新赋值后，watchEffect 打印 n 会输出什么？n 从 1 变为 2",
    "options": [
      "仅先输出 2",
      "什么都不输出",
      "先 1 再 2",
      "之后报错"
    ],
    "correctIndex": 2,
    "explanation": "依赖变化会以新值重新运行副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "日志顺序是什么？ ``` watchEffect(onCleanup=>{onCleanup(()=>console.log(\"clean\")); console.log(n.value)}) n 0->1 ```",
    "options": [
      "什么都不输出",
      "clean 0 1",
      "0 1 clean 仅在卸载时",
      "0 clean 1"
    ],
    "correctIndex": 3,
    "explanation": "上一次运行的清理先于下一次运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "场景：flag 为 true 时读取 a，翻转为 false 时读取 b，之后 a 发生变化。副作用会在 a 变化时重新运行吗？",
    "options": [
      "不会，分支翻转后 a 已被丢弃",
      "会，因为存在过期的依赖",
      "条件分支报错",
      "现在只依赖 b 和 flag"
    ],
    "correctIndex": 0,
    "explanation": "每次运行都会根据实际读取重新收集依赖。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "使用 flush post 在 DOM 刷新之后会输出什么？ ``` watchEffect(()=>console.log(el.value.textContent),{flush:\"post\"}) msg changes ```",
    "options": [
      "旧文本",
      "补丁之后的新文本",
      "空",
      "报错，post 阶段 el 为 null"
    ],
    "correctIndex": 1,
    "explanation": "post 刷新模式的副作用在 DOM 更新之后运行。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "场景：watchEffect 内部读取并写入同一个 ref n.value++。行为如何？",
    "options": [
      "只运行一次",
      "Vue 会阻止写入",
      "自我触发反复运行，有死循环风险",
      "运行 2 次后停止"
    ],
    "correctIndex": 2,
    "explanation": "写入已读取的依赖会重新调度副作用。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "调用 watchEffect 返回的 stop 句柄后再改变依赖，会发生什么？",
    "options": [
      "仍然运行",
      "报错，stop 不可用",
      "暂停一个 tick",
      "不再重跑，清理函数被执行"
    ],
    "correctIndex": 3,
    "explanation": "stop 会解除副作用并执行清理函数。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "场景：同步 watchEffect（watchSyncEffect），n 在同一次写入中发生变化。副作用的时机如何？",
    "options": [
      "在触发写入的同步过程中",
      "DOM 之后",
      "仅在下一个 tick",
      "仅在服务端"
    ],
    "correctIndex": 0,
    "explanation": "同步刷新会在依赖变化时立即重跑。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "会输出什么？ ``` const a=ref(1), b=ref(2) watchEffect(()=>console.log(a.value)) b.value=99 ```",
    "options": [
      "99",
      "仅 1（b 未被读取）",
      "1 和 99",
      "什么都不输出"
    ],
    "correctIndex": 1,
    "explanation": "只追踪了 a；b 的变化无关紧要。",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "场景：add() 向响应式列表推入一项，然后 await nextTick() 并统计已渲染的 <li> 行数。列表原本有 1 项，推入之后计数是多少？",
    "options": [
      "1（过期的 DOM）",
      "挂载前为 0",
      "2（计数之前刷新已渲染新行）",
      "统计行数时报错"
    ],
    "correctIndex": 2,
    "explanation": "await nextTick 让排队的渲染完成刷新，因此 DOM 查询能看到两行。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "await 之后会输出什么？ ``` const msg=ref(\"a\") msg.value=\"b\" await nextTick() console.log(el.value.textContent) ``` el 绑定到 msg 段落",
    "options": [
      "过期的 a",
      "el 报错",
      "空",
      "更新后 DOM 中的 b"
    ],
    "correctIndex": 3,
    "explanation": "await nextTick 让刷新在读取之前完成对 DOM 的补丁。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "场景：show 由 false 变为 true 触发 v-if，切换后立即同步调用 querySelector 能找到新元素吗？",
    "options": [
      "不能，直到 nextTick 刷新创建它",
      "能，立即找到",
      "只能找到旧元素",
      "查询报错"
    ],
    "correctIndex": 0,
    "explanation": "补丁已排队；刷新之前新节点并不存在。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "点击 go() 将 show 设为 true、await nextTick 并打印 el 是否存在之后，会输出什么？ ``` async go(){show.value=true; await nextTick(); console.log(!!el.value)} ```",
    "options": [
      "false",
      "true",
      "undefined",
      "ref 报错"
    ],
    "correctIndex": 1,
    "explanation": "刷新之后 ref 指向新渲染的元素。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "场景：列表推入后 await nextTick 再测量 scrollHeight。测量结果反映的是？",
    "options": [
      "旧高度",
      "0",
      "DOM 补丁之后的新高度",
      "测量报错"
    ],
    "correctIndex": 2,
    "explanation": "nextTick 检查点确保测量之前布局已更新。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "顺序如何？状态变化后依次注册两个 nextTick 回调 cb1 和 cb2",
    "options": [
      "cb2 cb1",
      "仅按 DOM 顺序",
      "随机",
      "cb1 cb2（先进先出）"
    ],
    "correctIndex": 3,
    "explanation": "回调在刷新后按注册顺序执行。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "场景：切换后在 while(!el.value) 中忙等循环，而不是 await nextTick。结果如何？",
    "options": [
      "阻塞循环会饿死微任务刷新，导致挂起",
      "刷新仍会执行",
      "同步渲染",
      "报错，编译器要求使用 nextTick"
    ],
    "correctIndex": 0,
    "explanation": "阻塞 JS 会阻止排队的渲染任务执行。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "await nextTick() 之后会返回/解析成什么？同一 tick 内两次快速设置状态，模板会显示中间值吗？",
    "options": [
      "保证显示第一个中间值",
      "最终刷新后的 DOM 值",
      "Promise 永不完成",
      "始终是元素"
    ],
    "correctIndex": 1,
    "explanation": "刷新会合并同步设置；await 看到的是该轮最终的 DOM。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "场景：测试中触发 click 后立即断言文本而不 await。很可能发生什么？",
    "options": [
      "总是同步更新",
      "报错，异步 trigger 被禁止",
      "在刷新前断言到的可能是过期 DOM；应 await trigger/nextTick",
      "DOM 被移除"
    ],
    "correctIndex": 2,
    "explanation": "Vue 的异步渲染要求测试中 await 刷新。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "testing"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "在 nextTick(cb 打印 n) 之后，n 被同步设为 1，会输出什么 n？回调看到的是？",
    "options": [
      "0",
      "报错",
      "undefined",
      "1（状态已设置，只是 DOM 刷新待处理）"
    ],
    "correctIndex": 3,
    "explanation": "ref 的值立即更新；nextTick 只关乎 DOM 刷新的时机，读取的状态是最新的。",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "ref"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "对于当前路由 /search?q=vue&page=2，route.fullPath 会渲染出什么？ ``` <script setup> import { useRoute } from \"vue-router\" const route = useRoute() </script> <template>{{ route.fullPath }}</template> ```",
    "options": [
      "/search?q=vue&page=2（路径加查询字符串）",
      "/search",
      "q=vue",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "fullPath 包含路径和序列化后的查询（以及 hash，如有），而 route.path 到查询为止。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "对于路由 /users/42，模板中 route.params.id 会渲染出什么？",
    "options": [
      "users",
      "42（字符串参数）",
      "undefined",
      "自动转为数字 42"
    ],
    "correctIndex": 1,
    "explanation": "路径参数被捕获为字符串 42。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "场景：\n\n```\nrouter.push(\"/about\")\n```\n\n在 setup 的点击处理函数中。效果如何？",
    "options": [
      "重新加载页面",
      "只设置查询参数",
      "以 SPA 方式导航到 /about 并新增历史记录",
      "挂载 Home"
    ],
    "correctIndex": 2,
    "explanation": "push 执行客户端导航。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "对于带参数 postId 的 /posts/9/comments，route.params.postId 渲染出什么？",
    "options": [
      "undefined",
      "posts",
      "comments",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "命名段按模式中的名称被捕获。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "当 scrollBehavior 返回 {top:0} 时，导航到新页面后的滚动如何？",
    "options": [
      "重置到顶部",
      "保持已保存的位置",
      "scrollBehavior 报错",
      "仅后退时生效"
    ],
    "correctIndex": 0,
    "explanation": "返回的位置对象会在导航时应用。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "场景：守卫 beforeEach 在 meta.requiresAuth 为真且未认证时返回 {name:\"login\"}。导航到受保护路由会怎样？",
    "options": [
      "继续进入受保护路由",
      "重定向到 login 路由",
      "取消并留空白",
      "重新加载"
    ],
    "correctIndex": 1,
    "explanation": "守卫返回位置对象会重定向导航。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "props:true 的路由 /users/42 中，组件 prop id 会渲染出什么？",
    "options": [
      "undefined，需要 useRoute",
      "路由对象",
      "来自 params 的 \"42\" prop",
      "数字 42"
    ],
    "correctIndex": 2,
    "explanation": "props:true 会把 params 映射为组件 props。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "props"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "场景：\n\n```\nrouter.replace(\"/login\")\n```\n\n从 /protected 发起，然后按下后退。会到哪里？",
    "options": [
      "回到之前的受保护页面",
      "历史记录报错",
      "再次进入 login 的循环",
      "受保护页面之前的那条记录（replace 已覆盖）"
    ],
    "correctIndex": 3,
    "explanation": "replace 替换当前历史记录而不是新增。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "未知 URL /nope 在有 catch-all NotFound 记录时会渲染出什么？",
    "options": [
      "NotFound 组件（catch-all）",
      "空白错误页",
      "总是重定向到 Home",
      "仅父级布局"
    ],
    "correctIndex": 0,
    "explanation": "catch-all 模式会捕获未匹配的路径并渲染兜底路由。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "场景：惰性路由组件\n\n```\n() => import(\"./Settings.vue\")\n```\n\n首次导航。行为如何？",
    "options": [
      "始终打进初始包",
      "按需加载代码块后再渲染",
      "动态导入路由报错",
      "仅 SSR"
    ],
    "correctIndex": 1,
    "explanation": "惰性路由会拆分代码块并在匹配时加载。",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "performance"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "当 count 为 1 时，double getter 返回什么？Pinia 选项式 getters\n\n```\ndouble: s=>s.count*2\n```",
    "options": [
      "1",
      "undefined",
      "2",
      "getter 语法错误"
    ],
    "correctIndex": 2,
    "explanation": "getter 由 state 的 count 推导出 2。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "点击一次 increment action 后，store.n 初始为 0。模板 {{store.n}} 渲染出什么？",
    "options": [
      "0（未更新）",
      "undefined",
      "store 字面量",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "action 的变更会更新响应式的 store 状态。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "count 为 3、getter 为 s=>s.count*2 时，store.double 返回什么？",
    "options": [
      "6",
      "3",
      "undefined",
      "函数源码"
    ],
    "correctIndex": 0,
    "explanation": "由 state 计算出的 getter 以属性方式访问时返回 6。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "通过 storeToRefs 解构出 count，调用 inc 后 store.count 渲染出什么？count 从 3 增加到 4",
    "options": [
      "3（解构后未更新）",
      "4（通过 storeToRefs 保持响应式）",
      "解构 action 时报错",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "storeToRefs 在解构时仍保持 state 的响应式。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "初始值为 1，执行以下代码后渲染出什么？\n\n```\n$patch({count:5})\n```",
    "options": [
      "1",
      "patch 对象报错",
      "5（合并 patch 后）",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "$patch 把对象合并进 state。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "场景：两个组件使用相同 id 的 useCounter()，A 增加了 count。B 渲染出什么？",
    "options": [
      "0（各自的副本）",
      "重置",
      "store 重复报错",
      "增加后的共享单例"
    ],
    "correctIndex": 3,
    "explanation": "Pinia 中相同 id 的 store 在每个应用里是单例，由各使用方共享。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "count 从初始的 0 变为 9 后，对选项式 store 调用 $reset() 会发生什么？",
    "options": [
      "回到初始状态 0",
      "保持 9",
      "注销 store",
      "清空 getters"
    ],
    "correctIndex": 0,
    "explanation": "$reset 会用 state() 工厂函数重新初始化 state。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "场景：setup store 返回 {count ref(1), doubled computed, inc fn}。模板中解构出的 doubled 在调用 inc 时会更新吗？",
    "options": [
      "不会，computed 已失去关联",
      "会，store 中的 computed 是响应式的",
      "setup store 返回值报错",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "setup store 中的 computed 会变成 getters，在使用方保持响应式。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "当 action 设置 count 时，$subscribe 会输出什么？回调会收到 mutation 和 state。",
    "options": [
      "什么都不输出",
      "路由事件",
      "每次 state 变化都触发回调",
      "DOM 点击"
    ],
    "correctIndex": 2,
    "explanation": "$subscribe 用于观察 store 的变更。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "场景：解构\n\n```\nconst {count}=useStore()\n```\n\n（未使用 storeToRefs），随后 store 在别处被增加。count 绑定的值是？",
    "options": [
      "实时响应式",
      "自动转为 ref",
      "报错",
      "过期快照（普通解构）"
    ],
    "correctIndex": 3,
    "explanation": "普通解构会丢失响应式；state 和 getters 应使用 storeToRefs。",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "场景：开发期间在 Vue Devtools 中，一个 Pinia action 增加了 count，时间线记录了它。点击该时间线条目会显示什么？",
    "options": [
      "该 store 变更的 mutation 载荷、state 差异以及 action 上下文",
      "只有时间戳，没有细节",
      "构建后的 CSS",
      "路由列表"
    ],
    "correctIndex": 0,
    "explanation": "Pinia 变更在 Devtools 时间线中的条目可展开为 mutation 详情，让你追踪是哪个 action 以何种方式修改了 state。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "pinia"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "选中组件的 count 为 ref(2) 时，Devtools 检查器的 state 面板显示什么？",
    "options": [
      "生产环境下什么都不显示",
      "开发环境下 count 2 可编辑",
      "模板源码",
      "仅路由"
    ],
    "correctIndex": 1,
    "explanation": "Devtools 会读取所选组件的实时 setup 状态。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "场景：开发者在 Devtools 的 state 面板把 ref 从 2 改为 7。应用会渲染出什么？",
    "options": [
      "仍是过期的 2",
      "重新加载",
      "立即变为 7（实时写回）",
      "面板只读报错"
    ],
    "correctIndex": 2,
    "explanation": "Devtools 的修改会作用于实例的实时状态，在应用中可见。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "开发者点击时间线中的组件事件。会显示哪些额外信息？",
    "options": [
      "只有时间戳",
      "网络请求体",
      "CSS",
      "事件名称、载荷以及组件/源码上下文"
    ],
    "correctIndex": 3,
    "explanation": "时间线的事件条目可展开为 emit 的载荷和详情。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "场景：用 Devtools 的选择器悬停在 DOM 元素上以定位组件。结果是什么？",
    "options": [
      "在组件树中高亮或选中所属的组件实例",
      "无反应",
      "编辑文件",
      "重新加载"
    ],
    "correctIndex": 0,
    "explanation": "选择器把 DOM 节点映射到对应的组件实例。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "场景：用 Vue Devtools 扩展打开生产构建的应用。组件树会如何？",
    "options": [
      "完整的实时状态",
      "无法挂载（生产构建没有开发钩子埋点）",
      "部分 CSS",
      "SSR 组件树"
    ],
    "correctIndex": 1,
    "explanation": "Devtools 需要开发构建的钩子，生产构建会将其移除。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "选中子组件（title=\"Hi\"，count 来自 setup）时，Devtools 对其 props 显示什么？",
    "options": [
      "只有 DOM 属性",
      "路由参数",
      "props 值以及 setup 状态和 inject 面板",
      "仅插槽源码"
    ],
    "correctIndex": 2,
    "explanation": "检查器面板会分别展示 props 和响应式数据。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "场景：开发中使用应用时 Pinia store 发生变更。Devtools 时间线会怎样？",
    "options": [
      "不可见",
      "构建日志",
      "仅错误",
      "store 变更事件被记录并可检查"
    ],
    "correctIndex": 3,
    "explanation": "Pinia 集成会在 Devtools 中呈现 store 的 actions 和 mutations。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "pinia"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "在 Devtools 中编辑 prop 之后，父组件又以新值重新渲染，会发生什么？",
    "options": [
      "父组件的新值会覆盖本地检查时的修改",
      "修改会永久覆盖父组件",
      "源文件被修改",
      "报错"
    ],
    "correctIndex": 0,
    "explanation": "props 仍归父组件所有；开发时的修改只是实例视图中的临时值。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "场景：在 Devtools 组件树中检查一个已停用的 KeepAlive 子组件。会显示什么？",
    "options": [
      "已删除的实例",
      "保留下来的已停用实例状态",
      "body 的 DOM",
      "报错"
    ],
    "correctIndex": 1,
    "explanation": "被缓存的实例在搁置期间仍可检查。",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "keep-alive"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "wrapper.text() 返回什么？\n\n```\nmount({template:\"<p>Hello</p>\"}).text()\n```",
    "options": [
      "undefined",
      "<p>Hello</p> 标记",
      "Hello",
      "mount 报错"
    ],
    "correctIndex": 2,
    "explanation": "text() 返回去除标签后的渲染文本内容。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "这个测试检查什么？ ``` await w.get(\"button\").trigger(\"click\"); expect(w.text()).toContain(\"1\") ``` 计数器在点击时自增",
    "options": [
      "仅挂载",
      "emit 载荷",
      "props 默认值",
      "点击后自增，显示内容包含 1"
    ],
    "correctIndex": 3,
    "explanation": "触发点击后再断言，验证状态更新已被渲染。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "挂载含 li a、b、c 的 ul 模板后，\n\n```\nfindAll(\"li\").length\n```\n\n返回什么？",
    "options": [
      "3",
      "0",
      "undefined",
      "findAll 报错"
    ],
    "correctIndex": 0,
    "explanation": "匹配到三个 li 元素。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "对绑定了 model 的文本输入框，\n\n```\nwrapper.find(\"input\").setValue(\"hi\")\n```\n\n会做什么？",
    "options": [
      "只设置 DOM 值，不更新 model",
      "设置 value、派发 input 事件，model 随之更新（需 await）",
      "挂载组件",
      "触发 click 事件"
    ],
    "correctIndex": 1,
    "explanation": "setValue 模拟用户输入事件，从而更新 v-model。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "场景：用 shallowMount 挂载带子组件 Heavy 的父组件。子组件会出现在 DOM 中吗？",
    "options": [
      "渲染真实的 Heavy",
      "shallow 报错",
      "桩占位符（子组件被打桩）",
      "真实组件和桩都有"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount 默认会对子组件打桩。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "调用一次 emit save(7) 之后，emitted(\"save\") 包含什么？",
    "options": [
      "undefined",
      "true",
      "裸值 7",
      "[[7]]，参数数组组成的数组"
    ],
    "correctIndex": 3,
    "explanation": "emitted 返回每次 emit 的参数数组。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "emits"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "场景：await wrapper.trigger(\"click\") 之后再断言文本已更新。为什么要 await？",
    "options": [
      "在断言前刷新 nextTick 的渲染",
      "trigger 总是同步更新 DOM",
      "等待网络请求",
      "对子组件打桩"
    ],
    "correctIndex": 0,
    "explanation": "await trigger 与 Vue 的异步更新保持一致。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "nextTick"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "对使用 store 的组件，带 global.plugins [pinia] 的 mount 启用了什么？",
    "options": [
      "什么都不启用",
      "在测试树中可以进行 store 注入",
      "CSS 重置",
      "仅路由"
    ],
    "correctIndex": 1,
    "explanation": "mount 的 plugins 复现了 app.use 的配置。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "pinia"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "场景：元素不存在时，\n\n```\nwrapper.find(\".missing\").exists()\n```\n\n返回什么？",
    "options": [
      "抛出异常",
      "true",
      "false",
      "undefined，包装器只在访问时才报错"
    ],
    "correctIndex": 2,
    "explanation": "exists() 会安全地报告未找到，而不会抛出异常。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "对根测试组件，\n\n```\nsetProps({count:2})\n```\n\n会做什么？",
    "options": [
      "点击按钮",
      "挂载新的应用",
      "修改内部 data",
      "用新的 count prop 重新渲染根组件"
    ],
    "correctIndex": 3,
    "explanation": "setProps 模拟父组件更新 prop。",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "html 被赋予什么字符串？ ``` createSSRApp({data:()=>({msg:\"hi\"}), template:\"<p>{{msg}}</p>\"}) renderToString ```",
    "options": [
      "<p>hi</p>",
      "msg 字面量",
      "undefined",
      "Vue 应用对象"
    ],
    "correctIndex": 0,
    "explanation": "renderToString 将渲染后的 HTML 序列化，并把数据插值进去。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "对服务端的 App 段落，renderToString 返回什么？",
    "options": [
      "Promise 客户端包",
      "HTML 字符串（需等待）",
      "DOM 元素",
      "仅 JSON 状态"
    ],
    "correctIndex": 1,
    "explanation": "SSR 渲染器会为响应生成 HTML 字符串。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "服务端 HTML\n\n```\n<p>server</p>,\n```\n\n客户端 msg ref 为 \"client\"，水合模板也是同一个 p。水合前客户端首次渲染是什么？",
    "options": [
      "客户端立即用 client 替换，服务端内容被忽略",
      "服务端文本变成 ref 的值",
      "水合期望服务端文本；若不同会警告并重新渲染",
      "总是报错"
    ],
    "correctIndex": 2,
    "explanation": "水合会接管服务端 DOM；客户端初始输出不同就会产生不匹配。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "服务端渲染时，msg 为 \"server\" 的数据会让 html 包含什么字符串？",
    "options": [
      "client",
      "undefined",
      "{{msg}}",
      "server"
    ],
    "correctIndex": 3,
    "explanation": "服务端数据会被序列化进 HTML。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "场景：服务端获取用户数据，为了让水合匹配，页面必须向客户端传递什么？",
    "options": [
      "嵌入已获取的用户负载/状态",
      "什么都不传，客户端重新获取并闪烁",
      "仅路由",
      "CSS 包"
    ],
    "correctIndex": 0,
    "explanation": "序列化后的负载让客户端渲染出相同的初始输出。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "服务端时间戳与客户端水合时的 Date.now() 模板不同，Vue 会怎么做？",
    "options": [
      "静默接受，视为理想情况",
      "发出不匹配警告，客户端重新渲染受影响的节点",
      "永远使用服务端值",
      "生产环境总是报错"
    ],
    "correctIndex": 1,
    "explanation": "时间差异是典型的水合不匹配。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "场景：onServerPrefetch 等待获取数据并设置 ref，然后调用 renderToString。HTML 中包含什么？",
    "options": [
      "仅加载状态",
      "空内容",
      "渲染已获取的数据（已等待预取）",
      "首屏需要客户端重新获取"
    ],
    "correctIndex": 2,
    "explanation": "服务端预取的 Promise 会在序列化前完成。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "在服务端执行 renderToString 时，onMounted 钩子会发生什么？",
    "options": [
      "在服务端运行",
      "导致 SSR 报错",
      "运行两次",
      "不运行（仅客户端的 DOM 钩子）"
    ],
    "correctIndex": 3,
    "explanation": "服务端没有 DOM；mounted 仅在客户端运行。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "场景：两个并发的 SSR 请求共享一个模块级单例 store 对象，而该对象会按用户被修改。风险是什么？",
    "options": [
      "跨请求状态泄漏——应为每个请求使用独立的 app/store 工厂",
      "没有风险",
      "速度更快",
      "水合会修复"
    ],
    "correctIndex": 0,
    "explanation": "长期运行的服务器必须按请求隔离状态。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "pinia"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "带有较慢 Suspense 边界的流式 SSR：发送的第一个数据块包含什么？",
    "options": [
      "整页被阻塞",
      "已就绪的区段/后备内容会逐步流式发送",
      "仅错误信息",
      "慢内容解析前什么都不发送"
    ],
    "correctIndex": 1,
    "explanation": "可管道/可读流会尽早刷出已就绪的片段。",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "给定 pages/about.vue 的模板 <h1>About</h1>，会生成哪个 Nuxt 路由？",
    "options": [
      "about.vue",
      "/pages/about",
      "/about",
      "报错，需要手动配置路由"
    ],
    "correctIndex": 2,
    "explanation": "pages/ 下的文件路径映射为 /about 路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "pages/users/[id].vue 会处理 id 为 42 的哪个 URL？",
    "options": [
      "/users/[id] 字面量",
      "/pages/users/42",
      "/users?id=42 查询参数",
      "/users/42 动态路由"
    ],
    "correctIndex": 3,
    "explanation": "方括号片段会变成路由参数。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "场景：页面在服务端使用 useFetch 获取 title。水合后的客户端会怎么做？",
    "options": [
      "复用传输过来的负载，不重复进行初始获取",
      "总是重复获取",
      "SSR 下 useFetch 报错",
      "一直渲染加载状态"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt 负载会把已获取的数据带到水合阶段。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "在 Nuxt3/4 中，哪个文件会创建 /users/42 这样的路由模式？",
    "options": [
      "pages/users/index.vue",
      "pages/users/[id].vue",
      "app.vue 路由配置",
      "手动 router.ts"
    ],
    "correctIndex": 1,
    "explanation": "动态方括号文件会生成参数路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "场景：layouts/default.vue 带有页头和 <slot/>，由 NuxtLayout 承载页面导航。页头会怎样？",
    "options": [
      "每个页面都重新挂载",
      "布局报错",
      "跨页面保持",
      "只在首页显示"
    ],
    "correctIndex": 2,
    "explanation": "布局包裹页面并保持外壳持续存在。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "server/api/hello.get.ts 会创建什么端点？",
    "options": [
      "页面 /hello",
      "中间件",
      "组件",
      "GET /api/hello 的 Nitro API"
    ],
    "correctIndex": 3,
    "explanation": "server/api 文件会按方法后缀映射为 API 路由。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "场景：\n\n```\nuseState(\"count\",()=>0)\n```\n\n服务端递增后再水合。客户端初始的 count 是多少？",
    "options": [
      "来自负载的服务端值",
      "重置为 0",
      "undefined",
      "SSR 下 useState 报错"
    ],
    "correctIndex": 0,
    "explanation": "useState 会把服务端状态序列化给客户端。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "中间件中的\n\n```\nnavigateTo(\"/login\",{replace:true})\n```\n\n会做什么？",
    "options": [
      "推入历史记录",
      "重定向到登录页并替换当前记录",
      "重新加载服务器",
      "只设置 cookie"
    ],
    "correctIndex": 1,
    "explanation": "navigateTo 执行通用的导航/重定向。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "场景：app.vue 包含\n\n```\n<NuxtPage/>\n```\n\n没有手写 router-view。路由页面会渲染吗？",
    "options": [
      "什么都不渲染，NuxtPage 用错了",
      "报错，缺少 router",
      "匹配的页面渲染在 app 外壳内",
      "只渲染布局"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPage 是 Nuxt 根组件中的路由出口。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "自动导入：在 Nuxt 页面中不写导入也能使用 ref/computed，原因是什么？",
    "options": [
      "全局变量泄漏",
      "只在测试中有效",
      "Vue 插件注入",
      "Nuxt 自动导入注册了框架 API"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 会自动导入已知的组合式函数/工具。",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "在 Vite 开发期间，通过 vite dev 运行 ``` <script> console.log(import.meta.env.MODE) </script> ``` 会输出什么日志？",
    "options": [
      "development",
      "production",
      "test",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "开发服务器的 MODE 是 development。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "在 .env 中设置 VITE_TITLE=Shop 后，开发环境下 console.log(import.meta.env.VITE_TITLE) 会输出什么？",
    "options": [
      "undefined，机密被阻止",
      "Shop，带前缀的变量被公开",
      "浏览器中环境变量报错",
      "production"
    ],
    "correctIndex": 1,
    "explanation": "带 VITE_ 前缀的变量会通过 import.meta.env 暴露给客户端。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "场景：开发者在 Vite 开发服务器打开页面时编辑 SFC 模板。Vue 插件的 HMR 会怎样？",
    "options": [
      "总是整页重载并丢失状态",
      "重新构建整个包",
      "热更新模板，并在可能时保留状态",
      "报错，插件缺失"
    ],
    "correctIndex": 2,
    "explanation": "Vue SFC 的 HMR 会就地修补发生变化的块。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "开发期间 SFC 的 script setup 发生变化时，Vite 会怎么做（热更新边界）？",
    "options": [
      "什么都不做",
      "需要手动重启服务器",
      "整页崩溃",
      "通过 HMR 更新模块/组件，并在可能时保留状态"
    ],
    "correctIndex": 3,
    "explanation": "对于兼容的更改，HMR 会应用模块更新而无需整页重载。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "场景：项目使用 vite build 且 base 为 \"./\"，部署在 /game/ 下。dist 的 index 中资源 URL 是什么样？",
    "options": [
      "./assets/... 相对路径，会在子路径下解析",
      "/assets/... 根绝对路径，会失效",
      "http://localhost 资源",
      "没有资源"
    ],
    "correctIndex": 0,
    "explanation": "相对 base 会为子路径部署生成可移植的资源路径。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "场景：路由组件动态导入 Settings 代码块。初始包会包含 Settings 吗？",
    "options": [
      "是的，总是包含",
      "不会，导航时才加载独立代码块",
      "仅 SSR",
      "动态路由报错"
    ],
    "correctIndex": 1,
    "explanation": "代码分割会延迟加载懒加载代码块。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "vue-router"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "在生产环境执行 vite build 时，import.meta.env.PROD 是什么？",
    "options": [
      "false",
      "development 字符串",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "模式标志会在构建/开发时被静态替换。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "场景：.env 中有机密 API_KEY（无前缀），客户端输出 import.meta.env.API_KEY。结果是什么？",
    "options": [
      "机密值被暴露",
      "仅在服务端输出",
      "构建报错",
      "undefined（没有 VITE_ 前缀，客户端无法访问）"
    ],
    "correctIndex": 3,
    "explanation": "只有 VITE_ 变量会进入浏览器包，默认保护机密。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "vite preview 会提供什么？",
    "options": [
      "本地提供生产 dist 构建",
      "对实时 src 进行开发转换",
      "测试",
      "仅 Node SSR"
    ],
    "correctIndex": 0,
    "explanation": "预览会托管构建产物，以验证部署文件。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "场景：缺少 @vitejs/plugin-vue 配置，在 Vite 开发环境中导入 .vue SFC。浏览器会收到什么？",
    "options": [
      "预期通过官方 Vue 插件编译后的模块",
      "浏览器无法执行的原始 SFC 文本",
      "仅 HTML",
      "只在生产环境报错"
    ],
    "correctIndex": 1,
    "explanation": "Vue 插件会把 SFC 块转换为供浏览器/开发环境和 Rollup 使用的 JS 模块。",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "嵌套修改并调用 triggerRef 之后渲染出什么？ ``` <script setup> import { shallowRef, triggerRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 2; triggerRef(s) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "1（triggerRef 无法强制更新）",
      "错误：triggerRef 仅适用于 ref",
      "2（手动触发会通知依赖项该就地修改）",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef 会手动通知 ref 的依赖项，这是用来宣告浅层值就地修改的逃生通道。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "点击后显示什么？ ``` <p v-once>{{n}}</p><button @click=\"n++\">+</button> ``` n 从 0 开始",
    "options": [
      "1 已更新",
      "错误：点击 v-once",
      "n 字面量",
      "0 保持冻结"
    ],
    "correctIndex": 3,
    "explanation": "v-once 子树在首次渲染后永不更新。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "渲染出什么？ ``` const s=reactive({obj:markRaw({n:1})}) <template>{{s.obj.n}}</template> ``` 随后在外部执行 s.obj.n=2",
    "options": [
      "读取到 2，但只是普通修改，obj 自身不会发出被追踪的通知",
      "保证有被追踪的更新",
      "错误：markRaw 渲染",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "markRaw 对象保持不被代理；读取能看到修改，但其内部的副作用不会被追踪。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "shallowReactive 追踪哪种修改？ ``` const s=shallowReactive({nested:{n:1},top:1}) ``` s.top=2 与 s.nested.n=2 对比",
    "options": [
      "两者都深层追踪",
      "仅顶层的 top",
      "仅嵌套的",
      "都不追踪"
    ],
    "correctIndex": 1,
    "explanation": "浅层响应式只代理根层级。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "替换 .value 之后渲染出什么？ ``` const list=shallowRef([{id:1},{id:2}]) list.value=[{id:9}] <template>{{list[0].id}}</template> ```",
    "options": [
      "1，过期值",
      "错误：浅层数组",
      "9，替换会触发更新",
      "list 字面量"
    ],
    "correctIndex": 2,
    "explanation": "替换 shallowRef 的 value 属于被追踪的触发。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "场景：在频繁重新渲染的页面中，带有编译器提升的静态页头块。每次渲染时页头 vnode 会怎样？",
    "options": [
      "每次都会重新创建",
      "被移除",
      "仅在服务端",
      "被提升后只创建一次并复用"
    ],
    "correctIndex": 3,
    "explanation": "静态提升避免重新创建不变的 vnode 子树。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "这里 v-memo 做了什么？ ``` <div v-memo=\"[user.id]\">{{ expensive(user) }}</div> ``` 父组件重新渲染，user 对象 id 相同但引用是新的",
    "options": [
      "在 memo 依赖不变时跳过子树补丁",
      "总是重新计算",
      "删除子树",
      "错误：v-memo 需要 key"
    ],
    "correctIndex": 0,
    "explanation": "memo 依赖未变时会复用之前的子树，即使父组件重新渲染。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "场景：10k 行全部由 v-for 渲染，导致滚动卡顿。最佳性能修复？",
    "options": [
      "全部用 v-once",
      "只虚拟化可见行",
      "禁用响应式",
      "仅用 CSS"
    ],
    "correctIndex": 1,
    "explanation": "窗口化能为超大列表限定已挂载的 DOM 行数。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "v-for"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "场景：重量级的 Settings 路由被静态导入主包，首屏加载缓慢。如何修复？",
    "options": [
      "对路由使用 markRaw",
      "v-once 打包",
      "懒加载动态导入路由组件进行拆分",
      "禁用 HMR"
    ],
    "correctIndex": 2,
    "explanation": "懒加载分块会把沉重的路由代码推迟到导航时再加载。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "vite"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "场景：模板内联的开销较大的过滤方法在每次渲染时都因无关状态变化而被调用。更好的做法？",
    "options": [
      "保留该方法",
      "Teleport",
      "v-html",
      "用 computed 缓存过滤后的列表"
    ],
    "correctIndex": 3,
    "explanation": "computed 会缓存派生结果直到依赖变化，而方法每次渲染都会执行。",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "computed"
    ]
  }
];
