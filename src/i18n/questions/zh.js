// Vue questions (zh), from the standalone question bank.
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
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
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
    "question": "渲染的是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>",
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
    "question": "渲染的是什么？\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "渲染的是什么？\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>",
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
    "question": "记录到控制台的是什么？\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>",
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
    "question": "初始渲染期间记录什么？\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>",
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
    "question": "给定以 <Child title=\"Hello\" /> 方式使用的 Child，渲染的是什么？\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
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
    "question": "父级监听器接收什么？\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />",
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
    "question": "父组件渲染 <Child>Hello</Child>。此 Child 渲染什么？\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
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
    "question": "后代组件中 inject(\"theme\", \"light\") 返回什么？\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>",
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
    "question": "调用 inc() 后，n.value 是什么？\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>",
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
    "question": "哪个元素仍留在 DOM 中？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>",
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
    "question": "渲染的是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>",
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
    "question": "单击一次后渲染的是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>",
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
    "question": "渲染的 class 属性是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>",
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
    "question": "用户向输入框键入 yo 后，段落渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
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
    "question": "段落 DOM 节点插入到何处？\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>",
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
    "question": "视图切换到另一个组件时，旧组件会怎样？\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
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
    "question": "show 从 false 变为 true 时，开始时添加哪些类？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>",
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
    "question": "段落渲染什么？\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>",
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
    "question": "记录到控制台的是什么？\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>",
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
    "question": "执行 n++ 后 state.n 是什么？\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>",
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
    "question": "递增后 state.n 是什么？\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>",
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
    "question": "尝试修改后 original.n 是什么？\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>",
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
    "question": "记录到控制台的是什么？\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>",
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
    "question": "完整的控制台输出是什么？\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>",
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
    "question": "最终渲染值是什么？\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>",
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
    "question": "父组件在未传入 title prop 的情况下渲染此 Child。开发中会发生什么？\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>",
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
    "question": "开发中会发生什么？\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />",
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
    "question": "注入的值是什么？\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>",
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
    "question": "Async 解析期间显示什么？\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>",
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
    "question": "输入变化时，此子组件触发哪个事件？\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>",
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
    "question": "当前路由为 /about 时，渲染的是什么？\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>",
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
    "question": "count 为 1 时，double getter 返回什么？\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>",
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
    "question": "在 Vue Test Utils 测试中，wrapper.text() 返回什么？\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>",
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
    "question": "赋给 html 的字符串是什么？\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>",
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
    "question": "给定位于 pages/about.vue 的文件，会生成哪条 Nuxt 路由？\n<template><h1>About</h1></template>",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt 基于文件的路由将 pages/about.vue 映射为 /about 路由。pages 下的文件路径决定 URL 路径。",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Vite 开发服务器运行期间记录什么？\n<script>\nconsole.log(import.meta.env.MODE)\n</script>",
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
    "question": "此修改会触发 shallowRef 的重新渲染吗？\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "渲染的 count 是什么？\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>",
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
    "question": "渲染的是什么？\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>",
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
    "question": "点击处理器做什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>",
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
    "question": "渲染到 div 上的属性有哪些？\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>",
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
    "question": "渲染哪个段落？\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>",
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
    "question": "渲染的是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>",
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
    "question": "记录到控制台的是什么？\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>",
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
    "question": "何时调用 clearInterval？\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>",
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
    "question": "如果后代组件注入同一个 ref，渲染的是什么？\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>",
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
    "question": "渲染的是什么？\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "Vue Devtools 中显示哪个组件名？\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>",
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
    "question": "单击一次后段落渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>",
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
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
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
    "question": "渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>",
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
    "question": "渲染什么？\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>",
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
    "question": "用户在输入框中输入 hi 后，渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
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
    "question": "单击一次后渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>",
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
    "question": "div 上有什么 class？\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>",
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
    "question": "内联样式是什么？\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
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
    "question": "选中复选框 A 和 C 后，picked 持有的是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>",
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
    "question": "span 在 DOM 中出现在哪里？\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>",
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
    "question": "异步子组件解析期间显示什么？\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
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
    "question": "当 show 变为 false 时，记录了什么？\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>",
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
    "question": "离场过渡期间，哪个 class 会在整个离场持续时间内存在？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>",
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
    "question": "挂载时该指令记录什么？\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>",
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
    "question": "单击一次后渲染什么？\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>",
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
    "question": "渲染什么？\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>",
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
    "question": "单击一次后渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>",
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
    "question": "回调记录了多少次？\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>",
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
    "question": "给定 <Child title=\"Hi\" />，渲染什么？\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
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
    "question": "父组件的监听器收到什么？\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />",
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
    "question": "父组件没有提供插槽内容时，子组件渲染什么？\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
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
    "question": "Child 渲染什么？\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>",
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
    "question": "渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>",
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
    "question": "解构并自增后，渲染什么？\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>",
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
    "question": "给 state.n 赋值 2 时会发生什么？\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "最开始记录什么？\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>",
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
    "question": "记录什么？\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>",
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
    "question": "渲染的内联样式是什么？\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>",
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
    "question": "数组反转后渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>",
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
    "question": "输入 3 后，n 的值是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>",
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
    "question": "单击时会发生什么？\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>",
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
    "question": "应用了哪些 class？\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>",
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
    "question": "disabled 为 true 时，span 渲染在哪里？\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>",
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
    "question": "异步组件解析完成后，显示什么？\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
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
    "question": "哪个子组件会被缓存？\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>",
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
    "question": "哪些元素会接收列表过渡 class？\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>",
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
    "question": "n 变为 1 后，该指令记录什么？\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>",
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
    "question": "运行哪个方法？\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>",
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
    "question": "渲染什么？\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>",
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
    "question": "记录什么？\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>",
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
    "question": "渲染什么？\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>",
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
    "question": "渲染什么？\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>",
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
    "question": "此模板中文本何时更新？\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>",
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
    "question": "单击后渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>",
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
    "question": "内联样式是什么？\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>",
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
    "question": "哪个指令会将其元素从 DOM 中移除？\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>",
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
    "question": "view 变化时，前一个组件会怎样？\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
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
    "question": "使用 appear 时，初始显示使用哪个 class？\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>",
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
    "question": "挂载时记录什么？\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>",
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
    "question": "挂载期间哪些钩子会记录？\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>",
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
    "question": "哪个钩子先记录？\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>",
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
      "阻止组件永不更新",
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
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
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
    "question": "渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>",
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
    "question": "单击一次按钮后显示什么？\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>",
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
    "question": "n 被重新赋值后记录什么？\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>",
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
    "question": "state.x 变化后渲染什么？\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>",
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
    "question": "该 readonly 对象中保留的值是什么？\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>",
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
    "question": "单击按钮后记录什么？\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>",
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
    "question": "渲染什么文本？\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>",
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
    "question": "单击两次后渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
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
    "question": "哪个 class 应用到 div？\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>",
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
    "question": "内联颜色是什么？\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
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
    "question": "当以 <Child msg=\"Hi\" /> 使用时，Child 渲染什么？\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>",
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
    "question": "单击一次后，inc 事件的载荷是什么？\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>",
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
    "question": "没有提供插槽内容时渲染什么？\n<template><p><slot>Default</slot></p></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>",
    "options": [
      "undefined",
      "null",
      "7",
      "\"key\""
    ],
    "correctIndex": 2,
    "explanation": "inject 读取同一组件树中 provide 提供的的值。模板显示提供的数字 7。",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "切换关闭再打开时，Child 状态会怎样？\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>",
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
    "question": "段落插入在哪里？\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>",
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
    "question": "show 变为 false 时会发生什么？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>",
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
    "question": "挂载时会发生什么？\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>",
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
    "question": "记录什么？\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>",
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
    "question": "此样式影响哪些段落？\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>",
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
    "question": "对于路由 /users/42 渲染什么？\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>",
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
    "question": "如果 store.n 从 0 开始，单击一次后显示什么？\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>",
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
    "question": "此测试检查什么？\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})",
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
    "question": "这里 renderToString 返回什么？\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))",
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
    "question": "此 Nuxt 页面处理哪个 URL？\n<!-- pages/about.vue -->\n<template><p>About</p></template>",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt 基于文件的路由按约定将 pages/about.vue 映射到 /about 路径。",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "开发期间此 SFC 变化时 Vite 做什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>",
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
    "question": "单击一次后段落显示什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>",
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
    "question": "赋值后渲染什么？\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>",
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
    "question": "记录什么值？\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>",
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
    "question": "记录什么？\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>",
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
    "question": "父模板 ref 能访问什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>",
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
    "question": "渲染什么？\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>",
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
    "question": "输入 5 后，typeof n 是什么？\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>",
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
    "question": "DOM 中有什么？\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>",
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
    "question": "没有异步依赖时渲染什么？\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>",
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
    "question": "消息何时记录？\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>",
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
    "question": "按顺序记录什么？\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>",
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
    "question": "Vue Devtools 中显示什么状态？\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>",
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
    "question": "store.double 返回什么？\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})",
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
    "question": "此脚本做什么？\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>",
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
    "question": "水合期间会发生什么？\n<!-- server HTML: <p>server</p> -->\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>",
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
    "question": "单击一次后记录什么？\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>",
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
    "question": "渲染什么？\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>",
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
    "question": "此处 shallowReactive 跟踪哪种变更？\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>",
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
  }
];
