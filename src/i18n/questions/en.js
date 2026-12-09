// Vue questions (en), from the standalone question bank.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Which statement best describes a Vue component?",
    "options": [
      "A global CSS class with reactive variables",
      "A reusable, self-contained unit with its own state, logic, and template",
      "A build tool that compiles JavaScript to HTML",
      "A browser API for storing DOM nodes"
    ],
    "correctIndex": 1,
    "explanation": "Components are reusable UI units that can own state, logic, and markup. Vue composes applications from nested component instances.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Which template syntax interpolates a reactive message?",
    "options": [
      "{{ message }}",
      "[[ message ]]",
      "{ message }",
      "v-text:message"
    ],
    "correctIndex": 0,
    "explanation": "Double mustaches insert the value of a template expression as text. The value updates automatically when its reactive source changes.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "What does v-bind:href=\"url\" do?",
    "options": [
      "Binds a click handler to the element",
      "Conditionally removes the element",
      "Dynamically binds the href attribute to url",
      "Creates a two-way binding on url"
    ],
    "correctIndex": 2,
    "explanation": "v-bind updates an HTML attribute from a Vue expression. Its shorthand is a colon, so :href=\"url\" is equivalent.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "Vue 3 reactivity is primarily implemented with which mechanism?",
    "options": [
      "Mutable Proxy objects with dependency tracking",
      "Polling every 16 milliseconds",
      "CSS custom properties",
      "String templating at runtime only"
    ],
    "correctIndex": 0,
    "explanation": "Vue 3 uses Proxy-based reactivity to intercept reads and writes. Dependencies are tracked during reactive effects and trigger updates on mutation.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "In <script setup>, which statement about ref is true?",
    "options": [
      "It can only wrap DOM elements",
      "It must always be read with .value in templates",
      "It is read with .value in script and unwrapped in templates",
      "It makes a plain object deeply immutable"
    ],
    "correctIndex": 2,
    "explanation": "A ref stores its value in .value for script access. Vue unwraps refs in templates, so you can render the ref name directly.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Which value can reactive() wrap directly?",
    "options": [
      "An object or array",
      "Only a string",
      "Only a DOM node",
      "Any imported component"
    ],
    "correctIndex": 0,
    "explanation": "reactive() converts objects and arrays into reactive proxies. It does not wrap primitive values, which need ref instead.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "When is a computed property recomputed?",
    "options": [
      "On every component render regardless of dependencies",
      "When its reactive dependencies change and its value is read",
      "Only when the page is reloaded",
      "Whenever any ref in the application changes"
    ],
    "correctIndex": 1,
    "explanation": "Computed properties cache their result. They are re-evaluated after a tracked dependency changes and the computed value is accessed again.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "What does watch(source, cb, { immediate: true }) do?",
    "options": [
      "Runs the callback only once at application startup",
      "Runs the callback after every render",
      "Ignores nested object changes",
      "Runs the callback immediately and again on source changes"
    ],
    "correctIndex": 3,
    "explanation": "Watchers are lazy by default. The immediate option invokes the callback once with the current value before watching for changes.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Which lifecycle hook runs after the initial DOM render?",
    "options": [
      "onBeforeCreate",
      "onUnmounted",
      "onMounted",
      "onBeforeUpdate"
    ],
    "correctIndex": 2,
    "explanation": "onMounted runs after the component has been mounted and its DOM nodes are available. It is a common place for DOM setup and subscriptions.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "How are props passed from a parent to a child component?",
    "options": [
      "As attributes on the child component",
      "By calling child methods from the parent template",
      "Through global variables only",
      "By emitting events from the child"
    ],
    "correctIndex": 0,
    "explanation": "Props flow from parent to child as declared attributes. Vue enforces one-way data flow so the child should not mutate a prop directly.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "What is a key benefit of declaring emits?",
    "options": [
      "It automatically mutates props",
      "It documents events and enables validation and dev warnings",
      "It prevents the component from rendering",
      "It converts events into CSS classes"
    ],
    "correctIndex": 1,
    "explanation": "Declared events document the component interface. Vue can warn about undeclared listeners and can validate emitted payloads in development.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "What happens to slot fallback content when the parent provides slot content?",
    "options": [
      "It is merged after the provided content",
      "It replaces the parent content",
      "It is rendered only on the server",
      "It is not rendered"
    ],
    "correctIndex": 3,
    "explanation": "Fallback slot content is used only when the parent supplies no matching slot content. Provided slot content takes precedence.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Which statement about provide and inject is true?",
    "options": [
      "It makes a value available to every Vue application globally",
      "It can only pass strings",
      "An ancestor provides a value that a descendant can inject",
      "It replaces props for parent-to-child data flow"
    ],
    "correctIndex": 2,
    "explanation": "provide and inject let an ancestor component supply a value to descendants without threading it through every intermediate component. It is not a global store.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "What is a composable in Vue?",
    "options": [
      "A function that uses the Composition API to encapsulate reusable stateful logic",
      "A CSS utility class generated by Vue CLI",
      "A special type of slot",
      "A global event bus built into Vue"
    ],
    "correctIndex": 0,
    "explanation": "Composables are reusable functions that call Composition API functions such as ref, computed, and lifecycle hooks. The useX naming convention is common.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "On a component, v-model=\"name\" compiles to which pair by default?",
    "options": [
      ":value=\"name\" and @change=\"name = $event\"",
      ":modelValue=\"name\" and @update:modelValue=\"name = $event\"",
      ":name=\"name\" and @input=\"name = $event\"",
      "v-bind=\"name\" and v-on=\"name\""
    ],
    "correctIndex": 1,
    "explanation": "Component v-model passes a modelValue prop and listens for update:modelValue events. A model argument can change the prop and event names.",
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
    "question": "Which directive conditionally removes elements from the DOM?",
    "options": [
      "v-show",
      "v-cloak",
      "v-pre",
      "v-if"
    ],
    "correctIndex": 3,
    "explanation": "v-if creates or destroys nodes based on its expression. v-show keeps the node in the DOM and toggles its CSS display property.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Why is a stable key recommended in v-for?",
    "options": [
      "It makes list items render as plain text",
      "It helps Vue identify nodes and reuse or reorder them correctly",
      "It disables reactivity for list items",
      "It is required only for static lists"
    ],
    "correctIndex": 1,
    "explanation": "A unique stable key gives Vue a hint about node identity. This improves reconciliation when list items are reordered, inserted, or removed.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Which event modifier stops click propagation?",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".capture"
    ],
    "correctIndex": 0,
    "explanation": "The .stop modifier calls stopPropagation on the event. .prevent calls preventDefault instead.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Which object class binding adds class active only when isActive is truthy?",
    "options": [
      ":class=\"[active, isActive]\"",
      ":class=\"{ active: isActive }\"",
      "class=\"{ active: isActive }\"",
      ":class=\"active ? isActive : null\""
    ],
    "correctIndex": 1,
    "explanation": "Object syntax maps class names to truthy expressions. Vue includes only keys whose values are truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "With v-model on a checkbox, what does Vue bind by default?",
    "options": [
      "The innerHTML property and click event",
      "The checked property and change event",
      "The value attribute and blur event",
      "The disabled property and input event"
    ],
    "correctIndex": 1,
    "explanation": "For checkboxes, v-model uses the checked DOM property and a change listener. Value attributes control the value used when the model is an array.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "What does Teleport change?",
    "options": [
      "It moves a component logical parent to another component",
      "It moves rendered DOM to a target while preserving component hierarchy",
      "It converts a component into a slot",
      "It disables event handling in the teleported content"
    ],
    "correctIndex": 1,
    "explanation": "Teleport changes where markup is inserted in the DOM. Props, injections, and component relationships still follow the original component tree.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "What does Suspense track?",
    "options": [
      "Only CSS transitions",
      "Async dependencies in its default slot while showing fallback content",
      "Only synchronous computed properties",
      "Router navigation guards"
    ],
    "correctIndex": 1,
    "explanation": "Suspense can show fallback content while async components or async setup operations in its default slot resolve. It coordinates async rendering.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "What does KeepAlive do?",
    "options": [
      "Prevents all prop updates",
      "Replaces v-if with v-show",
      "Caches dynamic component instances instead of destroying them",
      "Keeps DOM nodes only until the next tick"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive caches inactive component instances and preserves their state. It works with dynamic components and supports include and exclude matching.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Which CSS classes are applied first for a named-less Transition entering element?",
    "options": [
      "v-enter and v-leave",
      "enter-from and enter-to only",
      "v-enter-from and v-enter-active",
      "v-show-active and v-show-from"
    ],
    "correctIndex": 2,
    "explanation": "At the start of an enter transition Vue applies v-enter-from and v-enter-active. On the next frame it removes v-enter-from and adds v-enter-to.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Which custom directive hook is called when an element is unbound and removed?",
    "options": [
      "created",
      "beforeUnmount",
      "unmounted",
      "detached"
    ],
    "correctIndex": 2,
    "explanation": "The unmounted directive hook runs when the bound element is removed. It is the right place to clean up listeners or resources added in mounted.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "What is a common drawback of mixins?",
    "options": [
      "They cannot contain data",
      "They create implicit merges and possible naming collisions",
      "They only work with TypeScript",
      "They disable lifecycle hooks"
    ],
    "correctIndex": 1,
    "explanation": "Mixin options merge into the consuming component, so property names can conflict and behavior is less explicit. Composables are usually preferred.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "In the Options API, why must data be a function in a component?",
    "options": [
      "Functions are faster to serialize",
      "Each instance needs an independent state object",
      "Vue cannot read object literals in templates",
      "It is required only for root components"
    ],
    "correctIndex": 1,
    "explanation": "Calling data per instance prevents all component instances from sharing the same state object. The root app instance may use an object because it is singular.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Which statement about setup() is true?",
    "options": [
      "It runs after mounted and has full DOM access",
      "It is an alias for the created hook",
      "It returns a render function only",
      "It runs before the component instance is created and this is not available"
    ],
    "correctIndex": 3,
    "explanation": "setup is the Composition API entry point and runs early in component creation. The this context is not available inside it.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "In <script setup>, what happens to top-level bindings?",
    "options": [
      "They are all registered as global components",
      "They are exposed to the component template",
      "They are discarded unless exported",
      "They become props automatically"
    ],
    "correctIndex": 1,
    "explanation": "Top-level variables, imports, and functions declared in <script setup> can be used directly in the template. They remain scoped to the component module.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "What does toRefs(reactiveObject) provide?",
    "options": [
      "A shallow copy with no reactivity",
      "Refs that remain linked to the original reactive properties",
      "A readonly clone of the object",
      "A function that cancels watchers"
    ],
    "correctIndex": 1,
    "explanation": "toRefs converts each property of a reactive object into a ref. Reading or writing those refs stays synchronized with the original object.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "What happens when you mutate a readonly proxy?",
    "options": [
      "The mutation is applied silently",
      "The mutation is rejected with a warning in development and the original stays unchanged",
      "Vue converts the proxy back to a plain object",
      "The mutation emits a component event"
    ],
    "correctIndex": 1,
    "explanation": "readonly returns a proxy that blocks property mutation. The underlying original object can still be changed through its own reference.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "How does watchEffect discover dependencies?",
    "options": [
      "From props declared in defineProps",
      "Only from values passed as arguments",
      "From reactive properties read during its synchronous execution",
      "From CSS selectors in the template"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect runs the function immediately and tracks reactive values it reads. When any tracked dependency changes, the effect runs again.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "What is nextTick primarily used for?",
    "options": [
      "Delaying component creation until page load",
      "Waiting for Vue to finish pending DOM updates after a state change",
      "Creating a slow reactive effect",
      "Converting props into local state"
    ],
    "correctIndex": 1,
    "explanation": "Vue batches DOM updates asynchronously. nextTick resolves after the queued update flush, so code can safely read the updated DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "What does RouterLink render by default?",
    "options": [
      "An anchor element",
      "A button element",
      "A div with click handler",
      "A form element"
    ],
    "correctIndex": 0,
    "explanation": "RouterLink renders an anchor tag by default and computes its href from the target route. The custom prop allows rendering a different element.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "In Pinia, which store option defines derived state?",
    "options": [
      "actions",
      "getters",
      "plugins",
      "subscriptions"
    ],
    "correctIndex": 1,
    "explanation": "Pinia getters are computed values derived from store state. Actions contain methods that can change state and run asynchronous work.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Which Vue Devtools feature inspects component props and local state?",
    "options": [
      "The CSS source map viewer",
      "The network throttling panel",
      "The Components inspector",
      "The bundle size analyzer"
    ],
    "correctIndex": 2,
    "explanation": "The Components inspector shows the component tree and lets you inspect props, data, setup state, and emitted events.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "In component testing, why mount with stubs?",
    "options": [
      "To make child components render real network requests",
      "To isolate the component by replacing child components",
      "To disable all assertions",
      "To convert slots into props"
    ],
    "correctIndex": 1,
    "explanation": "Stubs replace child components so a test can focus on one component and avoid unrelated behavior. They are configured through global stubs or mount options.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "What is hydration in SSR?",
    "options": [
      "Compressing server-rendered HTML",
      "Attaching client Vue behavior to server-rendered markup",
      "Deleting server markup before client render",
      "Caching CSS on the server"
    ],
    "correctIndex": 1,
    "explanation": "After server-rendered HTML reaches the browser, Vue hydrates it by matching the component tree and attaching reactivity and event handlers.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Which Nuxt feature maps files in the pages directory to routes?",
    "options": [
      "File-based routing",
      "Automatic database generation",
      "CSS modules only",
      "Manual route registration in main.js"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt generates routes from the pages directory structure. Nested folders and special filenames express nested and dynamic routes.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Which Vite feature updates modules in the browser without a full reload when possible?",
    "options": [
      "Hot Module Replacement",
      "Static file hashing",
      "Server-side rendering only",
      "Tree shaking"
    ],
    "correctIndex": 0,
    "explanation": "Vite dev server provides HMR, applying module updates in place when boundaries allow it. Full reloads happen when an update cannot be hot applied.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Which API opts out of deep reactivity for large immutable lists?",
    "options": [
      "reactive()",
      "shallowRef()",
      "toRefs()",
      "computed()"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef tracks changes to .value only and does not deeply convert the contained object. This can avoid expensive deep reactivity work.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "If a ref is placed in a reactive object, what happens when the property is read?",
    "options": [
      "It is automatically unwrapped",
      "It throws an error",
      "It becomes a string",
      "It is converted to a component"
    ],
    "correctIndex": 0,
    "explanation": "Reactive objects unwrap ref properties on access, so state.count returns the underlying value. Assigning back through the property updates the ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "A prop declared as Boolean is passed as an empty string. What value does the child receive?",
    "options": [
      "false",
      "true",
      "An empty string with no casting",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Boolean casting treats an empty string as true. This matches the behavior of an attribute present without a value.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Which event name is conventional for updating a prop named modelValue?",
    "options": [
      "change:modelValue",
      "input:modelValue",
      "modelValueChanged",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Component v-model listens to update:modelValue by default. Emitting that event with a new value updates the parent binding.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "What does a scoped slot provide?",
    "options": [
      "Styles scoped to a single component only",
      "Child data exposed to the parent slot template",
      "A slot that can be used only once",
      "An event emitted by the parent"
    ],
    "correctIndex": 1,
    "explanation": "Scoped slots pass data from the child to the parent slot content. The parent receives that data through slot props and decides how to render it.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Why use Symbol values as provide and inject keys?",
    "options": [
      "Symbols are converted to strings automatically",
      "Symbol keys avoid name collisions and make keys explicit",
      "Symbols make injected values readonly",
      "Vue requires all injection keys to be symbols"
    ],
    "correctIndex": 1,
    "explanation": "String keys can accidentally collide across libraries. Exporting a Symbol key creates a stable, explicit contract between provider and injector.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Where should a composable call lifecycle hooks?",
    "options": [
      "Inside setTimeout callbacks",
      "After the component is unmounted",
      "During synchronous setup or another active effect scope",
      "Only inside computed getters"
    ],
    "correctIndex": 2,
    "explanation": "Lifecycle hooks need an active component instance. Calling them synchronously from setup or a composable invoked during setup preserves that context.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Which hook is suited for removing event listeners added in onMounted?",
    "options": [
      "onBeforeMount",
      "onUnmounted",
      "onActivated",
      "onRenderTracked"
    ],
    "correctIndex": 1,
    "explanation": "onUnmounted runs after the component is removed, making it the correct place to clean up listeners, timers, and subscriptions.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "What does v-model do on a native input?",
    "options": [
      "Binds value and listens to the input event",
      "Binds checked and listens to the submit event",
      "Creates a computed property from the input element",
      "Only works on textarea elements"
    ],
    "correctIndex": 0,
    "explanation": "For text inputs, v-model uses the value DOM property and updates the model on input events. Modifiers can change how the value is parsed.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "What is required for a recursive component using the Options API?",
    "options": [
      "A name option or registered name so the template can reference itself",
      "A v-model prop",
      "A Teleport wrapper",
      "An async setup function"
    ],
    "correctIndex": 0,
    "explanation": "A recursive component must be able to resolve its own name in its template. With the Options API, the name option or global registration provides that name.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>",
    "options": [
      "0",
      "1",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The script increments the ref value to 1. Templates unwrap refs, so the interpolation renders 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "1",
      "2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "The reactive object starts with n equal to 1. Adding 2 makes the property 3, which the template renders.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>",
    "options": [
      "2",
      "4",
      "undefined",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Changing n invalidates the computed property. Rendering double reads it again and produces 6.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>",
    "options": [
      "1",
      "0",
      "undefined",
      "Nothing is logged"
    ],
    "correctIndex": 0,
    "explanation": "The watcher is lazy by default, so the initial 0 is not logged. The assignment to 1 triggers the callback with the new value.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "During the initial render, what is logged?\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>",
    "options": [
      "updated only",
      "both mounted and updated",
      "mounted only",
      "Nothing is logged"
    ],
    "correctIndex": 2,
    "explanation": "The initial render calls onMounted. onUpdated runs only after a later reactive update, so it does not log during initial render.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Given this Child used as <Child title=\"Hello\" />, what is rendered?\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
    "options": [
      "undefined",
      "Hello",
      "[object Object]",
      "title"
    ],
    "correctIndex": 1,
    "explanation": "The parent passes the title prop as Hello. The template reads props.title and renders that string.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "What does the parent listener receive?\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />",
    "options": [
      "No payload",
      "An event object only",
      "A Vue component instance",
      "The number 2"
    ],
    "correctIndex": 3,
    "explanation": "defineEmits returns an emit function. Passing 2 as the second argument sends 2 as the payload of the inc event.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "A parent renders <Child>Hello</Child>. What does this Child render?\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
    "options": [
      "Hello",
      "Default",
      "HelloDefault",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "Parent slot content replaces the fallback content. Since the parent supplies Hello, the slot renders Hello.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "What does inject(\"theme\", \"light\") return in a descendant?\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>",
    "options": [
      "light",
      "undefined",
      "dark",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "The ancestor provides the value dark for the theme key. A descendant injecting the same key receives dark, so the default is unused.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "After inc(), what is n.value?\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "The composable returns a ref and a function that increments it. Calling inc once changes n.value from 0 to 1.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Which element remains in the DOM?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>",
    "options": [
      "Both A and B",
      "Neither element",
      "B with display none",
      "A with display none"
    ],
    "correctIndex": 2,
    "explanation": "v-if removes A from the DOM because show is false. v-show keeps B in the DOM and sets its display style to none.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>",
    "options": [
      "a:0b:1",
      "1:a2:b",
      "undefined",
      "0:a1:b"
    ],
    "correctIndex": 3,
    "explanation": "v-for provides the item and its zero-based index. The template renders each pair without extra whitespace, giving 0:a1:b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "What is rendered after one click?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>",
    "options": [
      "1",
      "0",
      "NaN",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "The click handler increments the ref through template unwrapping. After one click the interpolated value is 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "ref"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "What class attribute is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>",
    "options": [
      "class=\"hidden\"",
      "class=\"active\"",
      "class=\"active hidden\"",
      "No class attribute"
    ],
    "correctIndex": 1,
    "explanation": "Object class syntax includes keys whose values are truthy. active is true and hidden is false, so only active appears.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "After the user types yo into the input, what does the paragraph render?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "hi",
      "undefined",
      "yo",
      "input"
    ],
    "correctIndex": 2,
    "explanation": "v-model writes each input value into the text ref. The paragraph reads the same ref and renders yo.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Where is the paragraph DOM node inserted?\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>",
    "options": [
      "Inside the component original location only",
      "Into the document head",
      "Nowhere until clicked",
      "As a child of body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport moves the rendered markup to the CSS selector target. The target body receives the paragraph as its child.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "When view changes to another component, what happens to the old component?\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
    "options": [
      "It is deactivated and cached",
      "It is permanently destroyed",
      "It becomes a slot",
      "Its props are reset to null"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive caches the outgoing component instance instead of destroying it. The instance is deactivated and can be activated again later.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "When show changes from false to true, which classes are added at the start?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>",
    "options": [
      "leave-from and leave-active",
      "No classes are added",
      "v-enter-from and v-enter-active",
      "active and entered"
    ],
    "correctIndex": 2,
    "explanation": "At the beginning of an enter transition, Vue applies v-enter-from and v-enter-active. The from class is removed on the next frame.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "directives"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "What does the paragraph render?\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>",
    "options": [
      "wait",
      "ready",
      "mounted",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "A local directive named vReady is available in the template as v-ready. Its mounted hook sets the element text to ready.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "templates"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>",
    "options": [
      "a",
      "undefined",
      "An empty string",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "Vue batches DOM updates, so nextTick waits until the paragraph text has been patched. The logged text is then b.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "What is state.n after n++?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Destructuring a reactive object copies the current primitive value into a plain variable. Incrementing n does not mutate state.n.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "What is state.n after the increment?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>",
    "options": [
      "0",
      "undefined",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "toRefs keeps the destructured value linked to the source property. Writing n.value updates state.n to 1.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "What is original.n after the attempted mutation?\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "The readonly proxy blocks mutation and warns in development. The original object still has n equal to 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>",
    "options": [
      "2 only",
      "1 then 2",
      "undefined then 2",
      "Nothing is logged"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect runs immediately and logs 1. It tracks n during that run, so the later change logs 2 as well.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "What is the complete console output?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>",
    "options": [
      "2 2 4",
      "2 4 4",
      "1 1 2",
      "2 2 2"
    ],
    "correctIndex": 0,
    "explanation": "The computed getter is cached while n is unchanged, so the first log reads 2 twice. Changing n invalidates the cache and the next read is 4.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "What is the final rendered value?\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>",
    "options": [
      "0",
      "undefined",
      "An error occurs",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "The initial render shows 0, then mounted increments count. The reactive update patches the DOM to show 1.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "A parent renders this Child with no title prop. What happens in development?\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>",
    "options": [
      "Vue fills title with an empty string",
      "A development warning reports the missing required prop",
      "The component cannot be imported",
      "A TypeScript error is always thrown"
    ],
    "correctIndex": 1,
    "explanation": "Required prop validation warns in development when the prop is absent. It does not prevent the component from loading.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "What happens in development?\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />",
    "options": [
      "Vue casts 42 to a string",
      "A development validator warning is triggered",
      "The event is renamed to savePayload",
      "Nothing is emitted"
    ],
    "correctIndex": 1,
    "explanation": "The validator returns false for the numeric payload, so Vue warns in development. The emit call still occurs with payload 42.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "What value is injected?\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>",
    "options": [
      "fallback",
      "undefined",
      "null",
      "An error is thrown"
    ],
    "correctIndex": 0,
    "explanation": "inject returns the second argument as a default when no ancestor provides the key. The logged value is fallback.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "What is shown while Async is resolving?\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>",
    "options": [
      "Nothing",
      "An error message",
      "Loading",
      "Async immediately"
    ],
    "correctIndex": 2,
    "explanation": "Suspense renders the fallback slot while async dependencies in the default slot are pending. The paragraph Loading is shown first.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Which event does this child emit when the input changes?\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>",
    "options": [
      "input",
      "change",
      "modelValue",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "The onInput handler emits update:modelValue with the new input value. That is the event component v-model listens for.",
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
    "question": "For the current route /about, what is rendered?\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>",
    "options": [
      "about",
      "undefined",
      "/",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "useRoute returns the current route object. For the URL path /about, route.path is /about.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "composition-api"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "What does the double getter return when count is 1?\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>",
    "options": [
      "2",
      "1",
      "undefined",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "Pinia getters receive store state. With count equal to 1, the double getter returns 2.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "In a Vue Test Utils test, what does wrapper.text() return?\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>",
    "options": [
      "<p>Hello</p>",
      "undefined",
      "Hello",
      "An empty string"
    ],
    "correctIndex": 2,
    "explanation": "wrapper.text() returns the rendered text content without wrapper markup. The mounted paragraph contains Hello.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "What string is assigned to html?\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>",
    "options": [
      "<p>{{ msg }}</p>",
      "<p>hi</p>",
      "hi",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "renderToString evaluates the template with the component data and returns serialized HTML. The interpolated message becomes hi.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Given this file at pages/about.vue, which Nuxt route is generated?\n<template><h1>About</h1></template>",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt file-based routing maps pages/about.vue to the /about route. The file path below pages determines the URL path.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "During Vite dev server execution, what is logged?\n<script>\nconsole.log(import.meta.env.MODE)\n</script>",
    "options": [
      "development",
      "production",
      "undefined",
      "vite"
    ],
    "correctIndex": 0,
    "explanation": "Vite exposes import.meta.env.MODE as the current mode. During development it is development unless a different mode is selected.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Does this mutation trigger a shallowRef re-render?\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "Yes, always",
      "Yes, because nested properties are reactive",
      "No, only replacing state.value triggers it",
      "Only after nextTick"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef does not deeply convert its value. Mutating state.value.n is not tracked, so a re-render is not triggered.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "What count is rendered?\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Options API merges component data over mixin data when keys conflict. The component value 2 is rendered.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>",
    "options": [
      "Hello",
      "Vue",
      "undefined",
      "Hello Vue"
    ],
    "correctIndex": 3,
    "explanation": "Top-level functions in script setup are exposed to the template. Calling greet with Vue returns Hello Vue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "What does the click handler do?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>",
    "options": [
      "Stops propagation and prevents default",
      "Only prevents default",
      "Only stops propagation",
      "Runs the handler twice"
    ],
    "correctIndex": 0,
    "explanation": "The stop modifier calls stopPropagation and prevent calls preventDefault. Both apply before the handler increments n.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Which attributes are rendered on the div?\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>",
    "options": [
      "Only id=\"box\"",
      "id=\"box\" and title=\"Tip\"",
      "Only title=\"Tip\"",
      "No attributes"
    ],
    "correctIndex": 1,
    "explanation": "v-bind with an object applies every enumerable key as an attribute. The div receives both id box and title Tip.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Which paragraph is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>",
    "options": [
      "A",
      "C",
      "B",
      "All three"
    ],
    "correctIndex": 2,
    "explanation": "The first condition is false and the else-if condition is true for 60. Vue renders only paragraph B.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>",
    "options": [
      "123",
      "312",
      "132",
      "321"
    ],
    "correctIndex": 0,
    "explanation": "The spread copies the array before sorting, and the comparator sorts numerically. The rendered order is 1, 2, 3.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>",
    "options": [
      "changed",
      "undefined",
      "Nothing is logged",
      "1 then 2"
    ],
    "correctIndex": 0,
    "explanation": "The deep option traverses nested properties, so changing state.nested.n triggers the watcher. The callback logs changed.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "When is clearInterval called?\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>",
    "options": [
      "Before mounting",
      "When the component is unmounted",
      "Every second",
      "Never"
    ],
    "correctIndex": 1,
    "explanation": "onMounted starts the interval after mounting. onUnmounted clears the stored interval id when the component is removed.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "What is rendered if a descendant injects this same ref?\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>",
    "options": [
      "0",
      "1",
      "undefined",
      "A Symbol value"
    ],
    "correctIndex": 1,
    "explanation": "provide passes the ref itself, not a snapshot. The provider increments it to 1, and injecting the key returns that same ref.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "1",
      "undefined",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "Reactive objects unwrap ref properties on access. Incrementing state.n updates the underlying ref value to 2, which is rendered.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Which component name appears in Vue Devtools?\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>",
    "options": [
      "ScriptSetup",
      "Article",
      "Undefined",
      "UserCard"
    ],
    "correctIndex": 3,
    "explanation": "defineOptions sets component options in script setup. The name option appears as UserCard in Vue Devtools.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "sfc"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "What does the paragraph render after one click?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "v-once renders the element only once and skips later updates. Even though n becomes 1, the paragraph stays 0.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Which statement accurately describes v-if?",
    "options": [
      "It adds or removes the element based on expression truthiness",
      "It always renders the element and toggles its CSS display",
      "It binds an HTML attribute to a Vue expression",
      "It sets the text content of the element"
    ],
    "correctIndex": 0,
    "explanation": "v-if conditionally creates or destroys the element depending on truthiness. v-show always renders the element and toggles its CSS display property.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Why is a unique key recommended for v-for?",
    "options": [
      "It improves CSS specificity",
      "It helps Vue identify and reuse nodes when reordering",
      "It is required on every template element",
      "It sorts the list automatically"
    ],
    "correctIndex": 1,
    "explanation": "Keys give Vue a stable identity for each node. This lets it reuse and reorder existing elements instead of recreating them.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "What does the .lazy modifier on v-model do for a text input?",
    "options": [
      "It converts the value to a number",
      "It trims whitespace from the value",
      "It syncs on change instead of on every input event",
      "It applies the binding only once"
    ],
    "correctIndex": 2,
    "explanation": "By default v-model listens to input events. With .lazy it waits for the change event, usually fired on blur.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Which event modifier calls event.preventDefault()?",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".once"
    ],
    "correctIndex": 1,
    "explanation": "The .prevent modifier calls preventDefault on the native event. The .stop modifier calls stopPropagation instead.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "In object syntax for :class, when is a class key applied?",
    "options": [
      "When the value is a string",
      "Always, because keys are class names",
      "Only inside scoped styles",
      "When the value is truthy"
    ],
    "correctIndex": 3,
    "explanation": "Each key is a class name and its value is coerced to a boolean. The class is included only when that value is truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "What does Teleport primarily do?",
    "options": [
      "It duplicates a component instance",
      "It redirects emitted events to the parent",
      "It renders children into another DOM location while keeping Vue ownership",
      "It merges two components into one"
    ],
    "correctIndex": 2,
    "explanation": "Teleport moves rendered children to a different DOM container such as body. Component state and Vue ownership are preserved.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "When is Suspense fallback content displayed?",
    "options": [
      "Only after the async dependency resolves",
      "While async dependencies are pending",
      "Only when an error occurs",
      "Only during server-side rendering"
    ],
    "correctIndex": 1,
    "explanation": "Suspense shows its fallback while waiting for async dependencies in its default slot. Once they resolve, the default content replaces it.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "What is the primary purpose of KeepAlive?",
    "options": [
      "It caches inactive component instances instead of destroying them",
      "It hides template errors",
      "It prefetches network requests",
      "It merges props into a single object"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive preserves component instances when they are switched out. Their state is retained and reused when they are shown again.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Which CSS class marks the starting state of a Vue 3 enter transition?",
    "options": [
      "v-enter",
      "v-enter-to",
      "v-enter-active",
      "v-enter-from"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 uses v-enter-from for the start state and v-enter-active for the whole enter duration. v-enter-to marks the final state.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Which custom directive hook runs after the element and its children have been mounted?",
    "options": [
      "created",
      "mounted",
      "updated",
      "unmounted"
    ],
    "correctIndex": 1,
    "explanation": "The mounted hook runs after the element and its children are inserted. The updated hook runs after a later reactive update.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "When a mixin and a component define the same data property, what happens in the Options API?",
    "options": [
      "The mixin always wins",
      "Vue throws a merge error",
      "The component value takes precedence for conflicting keys",
      "Both values are concatenated"
    ],
    "correctIndex": 2,
    "explanation": "Mixin data is merged with component data, and the component value wins on conflicting keys. Other keys from both sources are retained.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Which API is built around functions such as ref and onMounted used inside setup?",
    "options": [
      "Options API",
      "Composition API",
      "Template-only API",
      "Legacy API only"
    ],
    "correctIndex": 1,
    "explanation": "The Composition API exposes reactive primitives and lifecycle functions that are called from setup or composables. The Options API uses object options instead.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "options-api"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Why are computed properties cached?",
    "options": [
      "To avoid recomputation until reactive dependencies change",
      "To force recalculation on every render",
      "To persist results in localStorage",
      "To disable template updates"
    ],
    "correctIndex": 0,
    "explanation": "A computed value is recalculated only when one of its reactive dependencies changes. Repeated reads without a dependency change reuse the cached result.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "What does a watcher configured with deep: true do?",
    "options": [
      "It watches only top-level properties",
      "It converts the object into a ref",
      "It triggers on nested property changes too",
      "It stops the watcher after one change"
    ],
    "correctIndex": 2,
    "explanation": "By default a watcher on an object only fires when the object reference changes. With deep true Vue traverses nested properties and triggers on their mutations.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "How is a ref from script setup accessed in a template?",
    "options": [
      "Always with .value",
      "Through $refs by name",
      "Refs cannot appear in templates",
      "By name, because templates unwrap refs"
    ],
    "correctIndex": 3,
    "explanation": "Templates automatically unwrap refs, so the ref name renders its value. Script code still needs .value to read or write the ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Which is a known limitation of reactive()?",
    "options": [
      "It only wraps primitive values",
      "It requires .value for every access",
      "It only proxies objects and loses reactivity when destructured",
      "It makes objects immutable"
    ],
    "correctIndex": 2,
    "explanation": "reactive works only on object types. Destructuring its properties breaks the reactive link, which is why toRefs is provided.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "What does toRefs do?",
    "options": [
      "Converts a reactive object into refs while preserving reactivity",
      "Makes every property readonly",
      "Creates a computed property for each key",
      "Unwraps all refs inside the object"
    ],
    "correctIndex": 0,
    "explanation": "toRefs turns each property of a reactive object into a ref linked to the original. Destructuring the result keeps reactivity intact.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "What does readonly() do?",
    "options": [
      "It deep-freezes the original object",
      "It returns a proxy that warns on writes",
      "It creates a shallow copy with no tracking",
      "It throws on every property read"
    ],
    "correctIndex": 1,
    "explanation": "readonly returns a proxy that tracks reads but blocks mutation. Attempted writes produce a development warning and leave the source unchanged.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "How does watchEffect discover its dependencies?",
    "options": [
      "From an explicit source passed as the first argument",
      "Only from component props",
      "From reactive values accessed synchronously while it runs",
      "It tracks nothing and runs once"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect runs immediately and tracks any reactive value read synchronously during execution. Those dependencies cause it to rerun when they change.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "When does a nextTick callback run?",
    "options": [
      "Immediately and synchronously",
      "After one second",
      "Only when an error occurs",
      "After pending DOM updates are flushed"
    ],
    "correctIndex": 3,
    "explanation": "Vue batches DOM updates asynchronously. nextTick waits until the queue has been flushed so you can read the updated DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "In which direction do props flow by default?",
    "options": [
      "Parent to child in one direction",
      "Child to parent only",
      "Bidirectionally by default",
      "Globally across all components"
    ],
    "correctIndex": 0,
    "explanation": "Props are a one-way-down binding from parent to child. A child should emit an event rather than mutate a prop directly.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Why should custom events be declared with defineEmits or the emits option?",
    "options": [
      "To enable v-if on the component",
      "To document the contract, validate payloads, and keep listeners out of attrs",
      "To create the component CSS",
      "To automatically register the component"
    ],
    "correctIndex": 1,
    "explanation": "Declaring emits documents the component contract and enables payload validation. Declared listeners are also removed from fallthrough attributes.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "When is slot fallback content used?",
    "options": [
      "Only when a named slot is used",
      "Always, even when content is provided",
      "When the parent provides no content for that slot",
      "Only inside scoped slots"
    ],
    "correctIndex": 2,
    "explanation": "Content placed inside a slot element is rendered only if the parent supplies nothing for that slot. It acts as a default.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "What is provide/inject mainly used for?",
    "options": [
      "Passing data to distant descendants without prop drilling",
      "Dispatching DOM events",
      "Declaring CSS variables",
      "Configuring router routes"
    ],
    "correctIndex": 0,
    "explanation": "An ancestor provides a value and any descendant can inject it. This avoids passing props through every intermediate component.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Where should a composable be called?",
    "options": [
      "Inside a CSS file",
      "In a template expression",
      "After the component unmounts",
      "Synchronously inside setup"
    ],
    "correctIndex": 3,
    "explanation": "Composables that use reactive or lifecycle functions require an active component context. Calling them synchronously from setup preserves that context.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "How is a component registered globally on a Vue app?",
    "options": [
      "By calling data()",
      "By calling app.component(name, Component)",
      "By using v-model",
      "By adding a computed property"
    ],
    "correctIndex": 1,
    "explanation": "app.component registers a component on the application instance so it is available in every descendant template. Local registration is also supported.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "What is allowed inside a Vue template expression?",
    "options": [
      "Arbitrary JavaScript statements",
      "import statements",
      "JavaScript expressions with a restricted set of globals",
      "Function declarations"
    ],
    "correctIndex": 2,
    "explanation": "Template expressions are evaluated in a limited scope with a whitelist of globals. Statements, imports, and function declarations are not allowed.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Which symbol is the shorthand for v-bind?",
    "options": [
      ":",
      "@",
      "#",
      "*"
    ],
    "correctIndex": 0,
    "explanation": "A colon prefix is the shorthand for v-bind, so :href is equivalent to v-bind:href. The @ prefix stands for v-on.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "In Vue 3, which directive has higher priority when v-if and v-for are on the same element?",
    "options": [
      "v-for has higher priority",
      "Both have equal priority",
      "It depends on the key",
      "v-if has higher priority"
    ],
    "correctIndex": 3,
    "explanation": "In Vue 3 v-if is evaluated before v-for, so it cannot access variables from the v-for scope on the same element. Using separate elements is recommended.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "For multiple checkboxes bound to the same v-model with value attributes, what type is the bound data?",
    "options": [
      "A boolean",
      "An array containing the values of checked boxes",
      "A single string",
      "An object of checked flags"
    ],
    "correctIndex": 1,
    "explanation": "When several checkboxes share one v-model array, Vue adds or removes each checkbox value from that array as the user toggles them.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Which prop and event are the defaults for v-model on a component?",
    "options": [
      "value and input",
      "modelValue and change",
      "modelValue and update:value",
      "modelValue and update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Component v-model passes the modelValue prop and listens for update:modelValue. The child emits that event with the new value.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "What argument does @click=\"handler\" pass to the method by default?",
    "options": [
      "No argument",
      "The native event object",
      "The component instance",
      "The string handler"
    ],
    "correctIndex": 1,
    "explanation": "A method handler receives the native DOM event as its argument. Calling handler() with parentheses discards it.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Which values does :style accept?",
    "options": [
      "An object or an array of style objects",
      "Only CSS strings",
      "Only imported stylesheets",
      "Only numeric values"
    ],
    "correctIndex": 0,
    "explanation": "Vue accepts object syntax and arrays of style objects. Later objects in an array override earlier ones for duplicate properties.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "What does transition mode=\"out-in\" do?",
    "options": [
      "Enter and leave run simultaneously",
      "Transitions are skipped entirely",
      "Only CSS animations are affected",
      "The leave finishes before the enter begins"
    ],
    "correctIndex": 3,
    "explanation": "The out-in mode waits for the leaving element to finish before inserting the entering one. The in-out mode overlaps them in the opposite order.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "What does the include attribute on KeepAlive do?",
    "options": [
      "It disables caching",
      "It adds CSS classes to cached components",
      "It caches only components whose name matches",
      "It excludes all children"
    ],
    "correctIndex": 2,
    "explanation": "include and exclude match component names to decide which instances may be cached. Only matching components are preserved.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "What does the to prop of Teleport expect?",
    "options": [
      "A component name",
      "A CSS selector or DOM element",
      "A prop name",
      "A URL"
    ],
    "correctIndex": 1,
    "explanation": "The to prop is resolved as a CSS selector string or an actual DOM element that will receive the teleported content.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "What kind of content can Suspense wait on in its default slot?",
    "options": [
      "An async component or a component with async setup",
      "Only a plain div",
      "Only a v-for list",
      "Only CSS transitions"
    ],
    "correctIndex": 0,
    "explanation": "Suspense waits for async setup calls and async components. While they are pending it renders the fallback slot.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "How is an argument supplied to a custom directive?",
    "options": [
      "After a dot, as a modifier",
      "Inside the binding value",
      "After a colon, as the directive argument",
      "As a prop on the component"
    ],
    "correctIndex": 2,
    "explanation": "Text after a colon is passed as binding.arg, while a dot introduces an entry in binding.modifiers. The expression becomes binding.value.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "How are lifecycle hooks from a mixin merged with component hooks?",
    "options": [
      "Component hooks replace mixin hooks",
      "Only mixin hooks run",
      "Vue throws an error",
      "Both run, with mixin hooks before component hooks"
    ],
    "correctIndex": 3,
    "explanation": "Lifecycle hooks are merged into an array rather than overwritten. Mixin hooks are called before the component hooks of the same type.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Why must the data option of a component be a function?",
    "options": [
      "So Vue can convert it into a computed value",
      "So each component instance gets independent data",
      "Because SSR requires it",
      "Because the template compiler requires it"
    ],
    "correctIndex": 1,
    "explanation": "Calling the function for each instance prevents all instances from sharing the same object. This keeps component state independent.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Which Composition API hook runs after the initial render?",
    "options": [
      "onMounted",
      "onBeforeMount",
      "onUpdated",
      "onUnmounted"
    ],
    "correctIndex": 0,
    "explanation": "onMounted fires after the component has been mounted to the DOM. onUpdated only fires after a subsequent reactive update.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "How are route parameters read inside a Vue Router component?",
    "options": [
      "$refs.params",
      "data().params",
      "useRoute().params",
      "props.params"
    ],
    "correctIndex": 2,
    "explanation": "The useRoute composable returns the current route object whose params property holds dynamic segment values.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "How does Pinia represent a store?",
    "options": [
      "A plain object that is not reactive",
      "Reactive state with getters and actions",
      "A global CSS registry",
      "A variable local to one component"
    ],
    "correctIndex": 1,
    "explanation": "A Pinia store holds reactive state plus getters and actions. It can be shared across components without prop drilling.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "How do you scope styles to a single SFC?",
    "options": [
      "Using a global attribute",
      "Using module=\"true\"",
      "No special attribute is needed",
      "Adding the scoped attribute to the style tag"
    ],
    "correctIndex": 3,
    "explanation": "A style tag with scoped is compiled so its selectors affect only elements of that component. PostCSS performs the attribute rewriting.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Which development server feature is associated with Vite?",
    "options": [
      "Hot Module Replacement",
      "Full page reload on every change",
      "No ES module support",
      "Production-only bundling"
    ],
    "correctIndex": 0,
    "explanation": "Vite serves native ES modules and provides Hot Module Replacement during development. Modules are updated without a full page reload.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "What does hydration do in server-side rendering?",
    "options": [
      "It removes the server HTML and renders from scratch",
      "It compiles CSS on the client",
      "It attaches client interactivity to server-rendered markup",
      "It caches API responses"
    ],
    "correctIndex": 2,
    "explanation": "Hydration lets Vue take over existing server-rendered DOM and make it interactive. It avoids re-creating the same markup on the client.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "What does mount from Vue Test Utils do?",
    "options": [
      "Deploying the app to a server",
      "Mounting a component in isolation for testing",
      "Building stylesheets",
      "Registering routes"
    ],
    "correctIndex": 1,
    "explanation": "mount renders a component on a detached DOM element so tests can assert on its output and simulate interactions.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "What can Vue Devtools inspect?",
    "options": [
      "Minified production assets",
      "Compiled SFC templates only",
      "Application hosting configuration",
      "The component tree and reactive state"
    ],
    "correctIndex": 3,
    "explanation": "Vue Devtools shows the component hierarchy, props, and reactive state, and lets you inspect events and timelines.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "What is Nuxt?",
    "options": [
      "A Vue meta-framework with file-based routing and SSR",
      "A build tool only",
      "A state management library",
      "A CSS utility framework"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt builds on Vue with file-based routing, server-side rendering, and convention-based project structure.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "What does shallowRef track for reactivity?",
    "options": [
      "Deep mutations of nested objects",
      "CSS class changes",
      "Nothing at all",
      "Only assignment to .value"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef only reacts when its .value is replaced. Mutating a nested property of the stored object does not trigger updates.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>",
    "options": [
      "Visible",
      "Hidden",
      "Both Visible and Hidden",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The show ref is false, so v-if removes its paragraph. The v-else branch renders Hidden.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>",
    "options": [
      "0a1b",
      "1a2b",
      "ab",
      "0b1a"
    ],
    "correctIndex": 0,
    "explanation": "v-for provides zero-based indexes. The template prints each index followed by its item, producing 0a1b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "After the user types hi into the input, what is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "[object Object]",
      "undefined",
      "empty string",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "v-model writes each input event into the text ref. Templates unwrap the ref, so the paragraph shows hi.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "What is rendered after one click?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>",
    "options": [
      "0",
      "2",
      "1",
      "Nothing"
    ],
    "correctIndex": 2,
    "explanation": "The inline handler compiles to an increment of n.value. After one click the unwrapped template value is 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Which class is on the div?\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>",
    "options": [
      "active",
      "error",
      "active error",
      "no class"
    ],
    "correctIndex": 0,
    "explanation": "Object syntax includes keys with truthy values. Only active is true, so the div gets the active class.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "What is the inline style?\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
    "options": [
      "color: red",
      "color: blue",
      "no color",
      "invalid"
    ],
    "correctIndex": 1,
    "explanation": "Array style syntax merges objects from left to right. The later blue value overrides red for the color property.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "With checkboxes A and C checked, what is held by picked?\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>",
    "options": [
      "true",
      "\"A\"",
      "[\"A\", \"C\"]",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "An array bound with v-model collects the value of each checked box. Checking A and C produces the array of those two strings.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Where does the span appear in the DOM?\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>",
    "options": [
      "inside the component root",
      "nowhere until clicked",
      "inside a template comment",
      "as a child of body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport renders its children into the target selected by to. Here the span becomes a child of the body element.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "What is shown while the async child resolves?\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
    "options": [
      "Async content",
      "Loading",
      "Nothing",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "Suspense renders the fallback slot while the async component is pending. The loaded component replaces it after resolution.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "When show becomes false, what is logged?\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>",
    "options": [
      "deactivated",
      "unmounted",
      "updated",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive removes the child from view but caches the instance. This calls onDeactivated rather than onUnmounted.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "During a leave transition, which class is applied for the full leave duration?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>",
    "options": [
      "v-leave-from",
      "v-enter-active",
      "v-leave-active",
      "v-leave-to"
    ],
    "correctIndex": 2,
    "explanation": "v-leave-active stays on the element for the whole leave phase. v-leave-from is the start state and v-leave-to is the end state.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "What does the directive log on mount?\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>",
    "options": [
      "DIV",
      "undefined",
      "An error",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "The local directive name vFocus maps to v-focus. Its mounted hook receives the input element, whose tagName is INPUT.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "What is rendered after one click?\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>",
    "options": [
      "1",
      "2",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The Options API method increments this.n to 2. Templates read the updated reactive data and render 2.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "What is rendered?\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>",
    "options": [
      "2",
      "1",
      "undefined",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "Data from the mixin and the component are merged. For the same key, the component data value takes precedence.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "What is rendered after one click?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>",
    "options": [
      "1",
      "0",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "The handler increments count.value in script. The template unwraps the ref and shows the resulting value 2.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>",
    "options": [
      "3",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The computed getter reads n.value as 3 and returns 6. Templates unwrap the computed ref when rendering it.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "How many times does the callback log?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>",
    "options": [
      "Once, with 0",
      "Once, with 2",
      "Three times",
      "Twice, with 1 then 2"
    ],
    "correctIndex": 3,
    "explanation": "A watcher is lazy by default, so the initial value is not logged. Two synchronous assignments produce callbacks with 1 and then 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Given <Child title=\"Hi\" />, what is rendered?\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
    "options": [
      "Hi",
      "title",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "The parent passes Hi as the title prop. Reading props.title in the template renders that string.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "What does the parent listener receive?\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />",
    "options": [
      "Nothing",
      "An event object",
      "7",
      "The component instance"
    ],
    "correctIndex": 2,
    "explanation": "emit passes every argument after the event name to the listener. The parent handler therefore receives the number 7.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "With no slot content supplied by the parent, what does the child render?\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
    "options": [
      "slot",
      "Default",
      "empty string",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "Text inside a slot element is fallback content. It is rendered only when the parent provides no matching slot content.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "What is rendered by Child?\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>",
    "options": [
      "msg",
      "undefined",
      "An error",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "The parent setup provides hi under the key msg. The descendant Child injects that key and renders it in a paragraph.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>",
    "options": [
      "5",
      "0",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "The composable returns a ref initialized to 5. The template unwraps that ref and renders 5.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "After the destructure and increment, what is rendered?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>",
    "options": [
      "1 / 1",
      "2 / 1",
      "2 / 2",
      "1 / 2"
    ],
    "correctIndex": 2,
    "explanation": "toRefs keeps the destructured n linked to state. Incrementing n.value also updates state.n, so both render 2.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "What happens when state.n is assigned 2?\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>",
    "options": [
      "2",
      "1 with a Vue warning",
      "1 with no warning",
      "An exception is thrown"
    ],
    "correctIndex": 1,
    "explanation": "readonly returns a proxy that rejects writes. In development Vue warns and the value stays 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "What is logged initially?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>",
    "options": [
      "undefined",
      "Nothing until n changes",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect executes immediately and tracks n during that execution. The first log is therefore 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>",
    "options": [
      "1 then tick",
      "tick then 1",
      "0 then tick",
      "tick only"
    ],
    "correctIndex": 0,
    "explanation": "The synchronous log reads the updated ref value 1. The nextTick callback runs after the DOM update flush and logs tick.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "What inline style is rendered?\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>",
    "options": [
      "visibility: hidden",
      "no style",
      "display: none",
      "element is removed"
    ],
    "correctIndex": 2,
    "explanation": "v-show always renders the element and toggles its display style. A falsy value produces display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "What is rendered after the array is reversed?\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>",
    "options": [
      "ab",
      "ba",
      "aa",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "reverse mutates the array held by the ref before render. v-for iterates the current order and prints ba.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "What is the value of n after typing 3?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>",
    "options": [
      "\"3\" (string)",
      "NaN",
      "0",
      "3 (number)"
    ],
    "correctIndex": 3,
    "explanation": "The number modifier casts the input string to a number when it can be parsed. The ref holds the number 3.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "What happens on click?\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>",
    "options": [
      "Navigation is prevented and go logs",
      "Navigation occurs and go logs",
      "Nothing happens",
      "An error is thrown"
    ],
    "correctIndex": 0,
    "explanation": "The .prevent modifier calls preventDefault on the click event. The handler still runs and logs go.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Which classes are applied?\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>",
    "options": [
      "base",
      "active",
      "base active",
      "none"
    ],
    "correctIndex": 2,
    "explanation": "Array syntax combines a string and an object. The string base and the truthy object key active are both applied.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Where does the span render when disabled is true?\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>",
    "options": [
      "In body",
      "At the Teleport original location",
      "Nowhere",
      "In the head"
    ],
    "correctIndex": 1,
    "explanation": "A disabled Teleport leaves its content at the original location in the component tree instead of moving it to the target.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "After the async component resolves, what is shown?\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
    "options": [
      "Loading",
      "An error",
      "Nothing",
      "Page content"
    ],
    "correctIndex": 3,
    "explanation": "Suspense displays the fallback only while pending. Once the imported component loads, the default slot renders its content.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Which child is cached?\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>",
    "options": [
      "Alpha only",
      "Beta only",
      "Both",
      "Neither"
    ],
    "correctIndex": 0,
    "explanation": "include matches the component name option. Only Alpha matches, so only its instance is cached by KeepAlive.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Which elements receive list transition classes?\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>",
    "options": [
      "ul",
      "body",
      "each li",
      "no element"
    ],
    "correctIndex": 2,
    "explanation": "TransitionGroup applies transition classes to its children, not to the wrapper element. Here each li is a transition target.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "After n becomes 1, what does the directive log?\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>",
    "options": [
      "0",
      "1",
      "Nothing",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Template expressions unwrap refs, so binding.value is the number 1. The updated hook runs after the reactive change.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Which method runs?\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>",
    "options": [
      "mixin",
      "Both concatenated",
      "An error",
      "component"
    ],
    "correctIndex": 3,
    "explanation": "Methods with the same name are merged and the component implementation wins. The template calls the component version.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "What is rendered?\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>",
    "options": [
      "4",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "The computed getter reads this.n as 2 and returns 4. Templates render the computed value directly.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>",
    "options": [
      "Nothing",
      "2",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "The immediate option invokes the watcher right away with the current value. It therefore logs 1.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "composition-api",
      "watchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>",
    "options": [
      "Pass",
      "Fail",
      "Both",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The condition score > 0 is false. v-if skips its paragraph and the following v-else renders Fail.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>",
    "options": [
      "1=a",
      "a",
      "1",
      "a=1"
    ],
    "correctIndex": 3,
    "explanation": "When iterating an object, v-for provides the value first and the key second. The template prints a=1.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "When does text update in this template?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "On change or blur",
      "Every keystroke",
      "Never",
      "Only on submit"
    ],
    "correctIndex": 0,
    "explanation": "The lazy modifier makes v-model listen to change instead of input. The paragraph updates when the field loses focus.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "What is rendered after clicking?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>",
    "options": [
      "0",
      "undefined",
      "1",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "The inline arrow function is a valid handler and increments the unwrapped ref. The rendered value becomes 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "What is the inline style?\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>",
    "options": [
      "font-size: 10",
      "font-size: 10px",
      "fontSize: 10px",
      "invalid"
    ],
    "correctIndex": 1,
    "explanation": "The expression builds the string 10px. Vue normalizes the camelCase key to the CSS property font-size.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Which directive removes its element from the DOM?\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>",
    "options": [
      "v-show only",
      "both",
      "neither",
      "v-if only"
    ],
    "correctIndex": 3,
    "explanation": "A falsy v-if prevents the paragraph from being created. v-show keeps its paragraph and hides it with display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "When view changes, what happens to the previous component?\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
    "options": [
      "Instances are cached and reused",
      "Instances are destroyed on switch",
      "A warning is raised",
      "Only one render occurs"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive caches each dynamic component instance instead of unmounting it. Switching back restores its previous state.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Which class is used for the initial reveal with appear?\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>",
    "options": [
      "v-appear-from",
      "v-show-from",
      "v-enter-from",
      "No class"
    ],
    "correctIndex": 2,
    "explanation": "The appear attribute applies the normal enter classes on initial mount. The starting class is therefore v-enter-from.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "What is logged on mount?\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>",
    "options": [
      "color",
      "red",
      "undefined",
      "An error"
    ],
    "correctIndex": 1,
    "explanation": "The text after the colon is passed as binding.arg. Here it is the string red.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Which hooks log during mount?\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>",
    "options": [
      "before only",
      "mounted only",
      "Nothing",
      "before then mounted"
    ],
    "correctIndex": 3,
    "explanation": "onBeforeMount runs just before the initial DOM insertion, followed by onMounted after insertion. Both log in that order.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Which hook logs first?\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>",
    "options": [
      "mixin",
      "component",
      "Neither",
      "Both at once"
    ],
    "correctIndex": 0,
    "explanation": "Lifecycle hooks from mixins are merged before the component own hooks. The mixin mounted hook therefore logs first.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "What does <script setup> do for top-level bindings in a single-file component?",
    "options": [
      "It registers them as global properties on the app",
      "It converts every binding into a CSS custom property",
      "It makes them available directly in the component template",
      "It prevents them from being used in the template"
    ],
    "correctIndex": 2,
    "explanation": "Bindings declared at the top level of <script setup> are exposed to the template without returning them. They are scoped to the component, not global.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Which statement correctly distinguishes ref from reactive?",
    "options": [
      "ref wraps a value in an object with .value, while reactive returns a proxy of an object",
      "reactive only works with primitive values",
      "ref cannot hold objects",
      "They are aliases with identical behavior"
    ],
    "correctIndex": 0,
    "explanation": "ref accepts any value and exposes it through a .value property. reactive converts an object into a reactive proxy and does not wrap it.",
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
    "question": "Why must a ref created in script logic be accessed with .value?",
    "options": [
      "Because refs are read-only outside templates",
      "Because the ref object stores the inner value on its value property",
      "Because .value triggers a network request",
      "Because Vue renames all variables ending in Ref"
    ],
    "correctIndex": 1,
    "explanation": "A ref is a wrapper object whose value property holds the tracked data. Templates and reactive objects unwrap refs automatically, but plain script code does not.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "How does reactive implement reactivity for an object?",
    "options": [
      "By copying the object on every render",
      "By using Object.defineProperty on each primitive",
      "By serializing the object to JSON",
      "By returning an ES proxy that intercepts reads and writes"
    ],
    "correctIndex": 3,
    "explanation": "reactive returns an ES Proxy that tracks property access and triggers effects on mutation. Vue 3 does not use Object.defineProperty for reactive objects.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "What makes computed properties efficient in Vue 3?",
    "options": [
      "They re-run on every component render",
      "They cache their result and recompute only when dependencies change",
      "They bypass the reactivity system entirely",
      "They always return a Promise"
    ],
    "correctIndex": 1,
    "explanation": "Computed getters are cached by their reactive dependencies. Repeated reads return the cached value until one of those dependencies changes.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Which statement about watchEffect is correct?",
    "options": [
      "It only runs when explicitly stopped",
      "It requires a source argument like watch",
      "It runs immediately and tracks dependencies accessed during execution",
      "It never tracks nested property reads"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect executes its callback immediately and tracks any reactive dependencies read synchronously during that run. It reruns whenever those dependencies change.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "What is needed for watch to react to a mutation deep inside a reactive object?",
    "options": [
      "The deep: true option on the watcher",
      "The immediate: true option",
      "A call to nextTick before the mutation",
      "Nothing, because watch is always deep by default"
    ],
    "correctIndex": 0,
    "explanation": "A watch source is shallow by default. Setting deep: true lets the watcher traverse nested values and fire on inner mutations.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "What problem does toRefs solve when destructuring a reactive object?",
    "options": [
      "It makes the object read-only",
      "It converts arrays into plain objects",
      "It skips all dependency tracking",
      "It preserves reactivity by converting each property into a ref"
    ],
    "correctIndex": 3,
    "explanation": "Destructuring a reactive object would copy raw values and lose the connection to the source. toRefs returns refs that stay synchronized with the original properties.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "What happens when code tries to assign to a property of a readonly proxy?",
    "options": [
      "The value is stored in a hidden shadow copy",
      "Vue logs a warning and the original value is unchanged",
      "The proxy becomes reactive again",
      "The assignment is converted into an emitted event"
    ],
    "correctIndex": 1,
    "explanation": "readonly returns a proxy that blocks mutation. Write attempts produce a development warning and leave the underlying value intact.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "When does the onMounted hook run?",
    "options": [
      "Before the component instance is created",
      "Whenever any reactive dependency changes",
      "After the component has been mounted to the DOM",
      "Only when the component is destroyed"
    ],
    "correctIndex": 2,
    "explanation": "onMounted runs once after the initial render and DOM insertion. It is the right place for DOM access and imperative setup.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "What is required before a locally defined component can be used in a template with Options API?",
    "options": [
      "It must be registered locally or globally",
      "It must be wrapped in Teleport",
      "It must export a store",
      "It must define a slot"
    ],
    "correctIndex": 0,
    "explanation": "With the Options API, components must be listed in the components option or registered globally. Script setup handles local registration automatically via imports.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "options-api"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Which compiler macro declares accepted props inside <script setup>?",
    "options": [
      "defineExpose",
      "defineEmits",
      "defineSlots only",
      "defineProps"
    ],
    "correctIndex": 3,
    "explanation": "defineProps declares a component props interface and is available only in <script setup>. It needs no import and is compiled away.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "What does defineEmits return in <script setup>?",
    "options": [
      "A reactive props object",
      "An emit function that triggers declared events",
      "The component instance",
      "A slot renderer"
    ],
    "correctIndex": 1,
    "explanation": "defineEmits returns the emit function used to trigger declared events. Declaring events lets Vue validate payloads and document the component interface.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "What is a scoped slot in Vue 3?",
    "options": [
      "A slot rendered only on the server",
      "A slot that exposes child data to the parent through slot props",
      "A slot with CSS applied only to that slot",
      "A slot that can be used only once"
    ],
    "correctIndex": 1,
    "explanation": "Scoped slots pass data from the child to the parent via slot props, letting the parent customize rendering with child-provided values.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "What is the main purpose of provide and inject?",
    "options": [
      "To pass data deeply without threading it through every intermediate prop",
      "To create global CSS variables",
      "To register custom elements",
      "To replace all component events"
    ],
    "correctIndex": 0,
    "explanation": "An ancestor provides a value and any descendant can inject it, avoiding prop drilling through intermediate components.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Which statement best describes a Vue composable?",
    "options": [
      "A build plugin that compiles templates",
      "A CSS utility for composing classes",
      "A reusable function that uses Composition API to encapsulate stateful logic",
      "A special kind of global component"
    ],
    "correctIndex": 2,
    "explanation": "Composables are functions that group reactive state, computed values, and watchers for reuse across components.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Which prop and event pair does v-model use on a custom component by default?",
    "options": [
      "value and input",
      "model and change",
      "vmodel and update",
      "modelValue and update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "On components, v-model passes a modelValue prop and listens for update:modelValue. The mapping can be customized with arguments and modifiers.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "components"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "How do v-if and v-show differ in rendering behavior?",
    "options": [
      "v-if conditionally creates the element, while v-show always renders it and toggles display",
      "v-show destroys the element when false",
      "v-if toggles only a CSS class",
      "Both are identical aliases"
    ],
    "correctIndex": 0,
    "explanation": "v-if is lazy and only creates the node when truthy. v-show keeps the node in the DOM and changes its CSS display property.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Why should each v-for item have a stable unique key?",
    "options": [
      "It is required for the list to render at all",
      "It enables Vue to identify and reuse nodes during reordering",
      "It sorts the list automatically",
      "It sets the CSS id of every item"
    ],
    "correctIndex": 1,
    "explanation": "Keys give Vue a stable identity per node so it can reuse, move, or remove elements correctly when the list changes.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Which event modifier stops event propagation?",
    "options": [
      ".prevent",
      ".self",
      ".stop",
      ".passive"
    ],
    "correctIndex": 2,
    "explanation": "The .stop modifier calls stopPropagation on the event. The .prevent modifier calls preventDefault instead.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "In Vue 3 class object syntax, when is a class name included?",
    "options": [
      "Only when the value is a non-empty string",
      "Only in scoped styles",
      "Always, because keys are class names",
      "When the associated value is truthy"
    ],
    "correctIndex": 3,
    "explanation": "Each key is a class name and each value is coerced to a boolean. The class is applied only when the value is truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "What does the .number modifier on v-model do?",
    "options": [
      "It casts the input value to a number when possible",
      "It limits input to numeric keyboard characters",
      "It rounds the value to an integer",
      "It converts the value to a string"
    ],
    "correctIndex": 0,
    "explanation": "The .number modifier applies numeric casting to the bound value. If the result cannot be parsed as a number, the original string is kept.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Which built-in directive is used to dynamically bind an HTML attribute?",
    "options": [
      "v-on",
      "v-bind",
      "v-text",
      "v-slot"
    ],
    "correctIndex": 1,
    "explanation": "v-bind binds an expression to an attribute and has the shorthand :. v-on binds event listeners.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Where can mustache interpolation {{ value }} be used in a Vue template?",
    "options": [
      "Inside HTML attribute values directly",
      "Only inside script tags",
      "In text content of elements",
      "Only inside comments"
    ],
    "correctIndex": 2,
    "explanation": "Mustache syntax interpolates text into element content. Attributes must use v-bind rather than mustache interpolation.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "What does the Teleport component do?",
    "options": [
      "Moves a component instance to another Vue app",
      "Duplicates its children in every route",
      "Renders its children into a different DOM location while keeping logical ownership",
      "Converts its children into a string"
    ],
    "correctIndex": 2,
    "explanation": "Teleport inserts its content into another DOM container, commonly body for modals. The rendered content still belongs to the original component tree.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "What does Suspense render while its async dependency tree is pending?",
    "options": [
      "The fallback slot content",
      "An empty comment node",
      "The previous route",
      "An error page"
    ],
    "correctIndex": 0,
    "explanation": "Suspense shows the fallback slot while async components or async setup are unresolved, then switches to the default content.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "What does KeepAlive do for a wrapped dynamic component?",
    "options": [
      "It prevents the component from ever updating",
      "It converts the component into a static string",
      "It caches inactive component instances instead of destroying them",
      "It renders all cached components simultaneously"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive caches component instances when switched away, preserving state. Activated and deactivated hooks report the transitions.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Which pair of classes is applied when a Transition element enters?",
    "options": [
      "v-show and v-hide",
      "v-enter-from and v-enter-to (with v-enter-active)",
      "v-if and v-else",
      "v-active and v-done"
    ],
    "correctIndex": 1,
    "explanation": "Transitions apply v-enter-from before insertion, v-enter-to after insertion, and keep v-enter-active during the whole phase.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Which hook of a custom directive runs immediately after the element is inserted into the DOM?",
    "options": [
      "created",
      "beforeUpdate",
      "unmounted",
      "mounted"
    ],
    "correctIndex": 3,
    "explanation": "The mounted hook runs after the bound element is inserted. The created hook runs before attributes and listeners are applied.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "How do mixins combine with a component in Vue 3?",
    "options": [
      "Their options are merged into the component options",
      "They replace the component template",
      "They create a separate Vue app",
      "They disable reactivity"
    ],
    "correctIndex": 0,
    "explanation": "Mixins merge their options with the component options, with component values taking precedence in most cases. Composables are now preferred for reuse.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Which statement contrasts the Options API with the Composition API?",
    "options": [
      "The Options API cannot define computed properties",
      "The Composition API requires mixins for every component",
      "The Options API groups code by option type, while the Composition API groups code by logical feature",
      "The Composition API is only available in Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "Options API organizes code into data, methods, and computed sections. Composition API keeps related logic together inside setup or script setup.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Where is the setup function called in the component lifecycle?",
    "options": [
      "After the component is unmounted",
      "Before the component is created, as the entry point for Composition API logic",
      "After every DOM update",
      "Only during server-side rendering"
    ],
    "correctIndex": 1,
    "explanation": "setup runs before the component instance is fully created and before any lifecycle hooks. It is the place to declare reactive state and functions.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "What does await nextTick() guarantee?",
    "options": [
      "It cancels all pending watchers",
      "It forces a full page reload",
      "It converts a ref into a reactive object",
      "It waits until Vue has flushed pending DOM updates"
    ],
    "correctIndex": 3,
    "explanation": "nextTick resolves after the current update queue is flushed. Use it when code must read the DOM after changing reactive state.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "How are URL segments such as /users/42 usually read in Vue Router?",
    "options": [
      "Via route.params from useRoute()",
      "Via props on the router-view alone",
      "Via window.location.hash only",
      "Via a global mixin"
    ],
    "correctIndex": 0,
    "explanation": "Dynamic path segments are exposed as route.params on the reactive route object returned by useRoute().",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "What is the role of a global beforeEach guard in Vue Router?",
    "options": [
      "It registers components globally",
      "It renders fallback content while routes load",
      "It runs before every navigation to allow redirect, allow, or cancel",
      "It bundles the router into a single file"
    ],
    "correctIndex": 2,
    "explanation": "A beforeEach guard runs before each navigation and can call next, return a route location, or return false to cancel the navigation.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "In Pinia, where is mutable state defined for a store?",
    "options": [
      "In the actions option",
      "In the state option as a function returning an object",
      "In the plugins array",
      "In the components option"
    ],
    "correctIndex": 1,
    "explanation": "Pinia stores declare state as a function that returns the initial object. Getters derive values and actions contain mutation logic.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Which Pinia concept is intended for asynchronous or multi-step state changes?",
    "options": [
      "Getters",
      "Plugins",
      "Directives",
      "Actions"
    ],
    "correctIndex": 3,
    "explanation": "Pinia actions may be async and can mutate state directly. Getters are cached derived values and should stay side-effect free.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "What can Vue Devtools inspect for a running Vue 3 application?",
    "options": [
      "The component tree, state, props, and events timeline",
      "Only the compiled CSS bundle",
      "The server operating system processes",
      "Only network requests"
    ],
    "correctIndex": 0,
    "explanation": "Vue Devtools shows the component hierarchy, reactive state, props, emitted events, and a timeline. It also integrates with Pinia and Router.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Which helper from Vue Test Utils mounts a component with child components stubbed by default?",
    "options": [
      "renderToString",
      "createSSRApp",
      "shallowMount",
      "defineComponent"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount stubs child components to isolate the component under test. mount renders the full tree with real children.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "What is hydration in server-side rendering?",
    "options": [
      "Compressing the HTML response",
      "Attaching client-side Vue behavior to server-rendered HTML",
      "Converting CSS into inline styles",
      "Deleting the server markup before render"
    ],
    "correctIndex": 1,
    "explanation": "After the server sends HTML, the client creates an SSR app and hydrates existing DOM instead of rebuilding it. The markup must match to avoid warnings.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "How does Nuxt create routes from the pages directory?",
    "options": [
      "Every route must be declared in main.js",
      "Routes require a router configuration file",
      "Routes are generated manually by Vite plugins",
      "Each file under pages maps to a URL path by convention"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt uses file-based routing: pages/about.vue corresponds to /about. Nested folders and bracketed filenames create nested and dynamic routes.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "What does Vite provide during development for Vue single-file components?",
    "options": [
      "Hot Module Replacement with fast updates to modules",
      "Automatic database migrations",
      "A built-in relational database",
      "Compilation to a single HTML file only"
    ],
    "correctIndex": 0,
    "explanation": "The Vite dev server serves modules natively and applies hot updates when files change. Component state is often preserved through HMR.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "What does markRaw do to an object?",
    "options": [
      "It converts the object to a computed ref",
      "It makes every property read-only",
      "It opts the object out of proxy-based reactivity conversion",
      "It deep-clones the object on each access"
    ],
    "correctIndex": 2,
    "explanation": "markRaw tags an object so reactive will not convert it into a proxy. It is useful for third-party class instances and large immutable data.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Which directive renders a template block once and skips future updates?",
    "options": [
      "v-cloak",
      "v-once",
      "v-pre",
      "v-html"
    ],
    "correctIndex": 1,
    "explanation": "v-once renders the element and its children a single time, then skips updates. It can reduce work for static content.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "How does a scoped style in an SFC avoid affecting unrelated components?",
    "options": [
      "It only applies inside shadow DOM",
      "It is renamed to a global class with !important",
      "It is applied only to elements with a matching id",
      "Vue adds a unique data attribute to elements and selectors"
    ],
    "correctIndex": 3,
    "explanation": "Scoped styles are compiled with a unique attribute selector. Only elements rendered by that component carry the attribute.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "What does toRef create from a reactive object?",
    "options": [
      "A ref linked to one property of that object",
      "A copy of the whole object with no reactivity",
      "A read-only version of the object",
      "A component template reference"
    ],
    "correctIndex": 0,
    "explanation": "toRef converts a single property of a reactive object into a ref that stays in sync with the source. Unlike toRefs it handles one key.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "How does shallowReadonly differ from readonly?",
    "options": [
      "shallowReadonly also converts primitives into refs",
      "shallowReadonly blocks all mutations including nested ones",
      "shallowReadonly makes the root read-only but leaves nested objects mutable",
      "shallowReadonly is an alias of toRefs"
    ],
    "correctIndex": 2,
    "explanation": "readonly is deep by default, while shallowReadonly applies only to root-level properties. Nested objects remain mutable.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "When does a watchEffect callback run by default in a component?",
    "options": [
      "After every parent render only",
      "Immediately and then before each component update when dependencies change",
      "Only when the component unmounts",
      "Only after a manual call to flush"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect runs immediately and uses the default pre flush, so reruns happen before the component updates. The flush option can change this timing.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Why is nextTick commonly used after changing state that affects layout?",
    "options": [
      "To cancel the previous render",
      "To disable reactivity temporarily",
      "To force garbage collection",
      "To read DOM measurements after Vue applies the update"
    ],
    "correctIndex": 3,
    "explanation": "DOM updates are batched and asynchronous. Awaiting nextTick ensures measurements or focus calls happen after the new DOM is in place.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "performance"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Which Vue Devtools feature helps inspect state changes over time?",
    "options": [
      "The CSS preprocessor console",
      "The bundle size analyzer",
      "The timeline and component state inspector",
      "The route compiler"
    ],
    "correctIndex": 2,
    "explanation": "The Devtools timeline records events such as mutations and component updates, while the inspector shows current state and props.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>",
    "options": [
      "count",
      "[object Object]",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Templates automatically unwrap refs, so the interpolation renders the inner number 3 instead of the wrapper object.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "What is shown after one button click?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>",
    "options": [
      "2",
      "1",
      "3",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "The click handler increments the reactive property. The template reads the updated proxy value and displays 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "event-handling"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>",
    "options": [
      "A",
      "B",
      "undefined",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "The computed getter concatenates both unwrapped values at read time. The template renders AB.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "What is logged after n is reassigned?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>",
    "options": [
      "2 only",
      "1 then 2",
      "1 only",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect runs immediately, logging 1, then reruns when the tracked ref changes, logging 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "What is rendered after state.x changes?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>",
    "options": [
      "1",
      "undefined",
      "5",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRefs keeps the destructured x linked to state.x. Reading x in the template unwraps the ref, so 5 is shown.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "What value remains in this readonly object?\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>",
    "options": [
      "1",
      "2",
      "undefined",
      "A TypeError is thrown"
    ],
    "correctIndex": 0,
    "explanation": "Setting a property on a readonly proxy produces a warning and does not change the value. The template still shows 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "What is logged after the button click?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>",
    "options": [
      "0",
      "undefined",
      "An empty string",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "nextTick waits for the DOM to reflect n.value = 1, so the paragraph text is the string 1 when logged.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>",
    "options": [
      "No",
      "Yes",
      "Both",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "The show ref is true, so the v-if branch renders Yes and the v-else branch is skipped.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "What text is rendered?\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>",
    "options": [
      "1:a 2:b",
      "a b",
      "0:a 1:b",
      "0:b 1:a"
    ],
    "correctIndex": 2,
    "explanation": "The v-for alias provides zero-based indexes, so each item prints its index and value, producing 0:a 1:b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "What is rendered after two clicks?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "The .once modifier removes the listener after the first invocation. A second click does not increment again.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
    "options": [
      "\"\"",
      "undefined",
      "input",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "The ref starts with hi, which initializes the input and is interpolated into the paragraph.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Which class is applied to the div?\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>",
    "options": [
      "off",
      "on",
      "on off",
      "No class"
    ],
    "correctIndex": 1,
    "explanation": "Object class syntax includes only truthy keys. ok is true and !ok is false, so only on is applied.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "What is the inline color?\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
    "options": [
      "red",
      "No color",
      "blue",
      "Invalid style"
    ],
    "correctIndex": 2,
    "explanation": "Array style syntax merges objects in order, so the later blue value overrides red.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "What does Child render when used as <Child msg=\"Hi\" />?\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>",
    "options": [
      "Hi",
      "msg",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "defineProps declares msg, and the parent value Hi is exposed in the template through the props object.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "What is the payload of the inc event after one click?\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>",
    "options": [
      "undefined",
      "\"inc\"",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "The click handler emits the declared inc event with 2 as its second argument, which becomes the event payload.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "What is rendered when no slot content is provided?\n<template><p><slot>Default</slot></p></template>",
    "options": [
      "Nothing",
      "Default",
      "<slot>Default</slot>",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "A slot element renders its fallback children when the parent supplies no corresponding content.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>",
    "options": [
      "undefined",
      "null",
      "7",
      "\"key\""
    ],
    "correctIndex": 2,
    "explanation": "inject reads the value supplied by provide in the same component tree. The template shows the provided number 7.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "What happens to Child state when toggled off and on?\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>",
    "options": [
      "State is preserved",
      "State is reset",
      "State is destroyed",
      "An error is thrown"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive caches the child instance when v-if removes it, so switching back reuses the same state. Without KeepAlive the child would be destroyed and recreated.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Where is the paragraph inserted?\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>",
    "options": [
      "Inside the component root",
      "Nowhere",
      "In the document head",
      "As a child of body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport moves its rendered content into the CSS selector target, here body, while ownership stays with the component.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "What happens when show becomes false?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>",
    "options": [
      "Removed immediately",
      "Leave classes are applied then the element is removed",
      "It stays in the DOM forever",
      "An error is thrown"
    ],
    "correctIndex": 1,
    "explanation": "Transition applies leave classes and waits for the CSS transition or animation to finish before removing the element.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "What happens on mount?\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>",
    "options": [
      "Nothing happens",
      "An error is thrown",
      "The input receives focus",
      "The value is trimmed"
    ],
    "correctIndex": 2,
    "explanation": "The local directive vFocus runs its mounted hook with the input element, which calls focus on it.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>",
    "options": [
      "ready",
      "mounted",
      "undefined",
      "Nothing"
    ],
    "correctIndex": 0,
    "explanation": "The onMounted callback runs after initial DOM insertion and logs the string ready.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Which paragraphs does this style affect?\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>",
    "options": [
      "All paragraphs in the document",
      "No paragraphs",
      "Only paragraphs in parent components",
      "Only paragraphs rendered by this component"
    ],
    "correctIndex": 3,
    "explanation": "Scoped styles add a unique attribute to this component elements, so the selector matches only its own paragraphs.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "What is rendered for the route /users/42?\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>",
    "options": [
      "undefined",
      "42",
      "id",
      "/users/42"
    ],
    "correctIndex": 1,
    "explanation": "The dynamic segment id is available on route.params, so the paragraph shows 42.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "What is displayed after one click if store.n starts at 0?\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>",
    "options": [
      "0",
      "undefined",
      "1",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "Calling the store action increments its state, and the template reads the updated value 1.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "event-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "What does this test check?\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})",
    "options": [
      "The rendered text after a click is 1",
      "The button is disabled",
      "The component emits click",
      "The store is reset"
    ],
    "correctIndex": 0,
    "explanation": "The test mounts Counter, simulates a click on its button, and asserts that the wrapper text equals 1.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "What does renderToString return here?\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))",
    "options": [
      "A DOM node",
      "A Promise of undefined",
      "A virtual DOM tree",
      "An HTML string"
    ],
    "correctIndex": 3,
    "explanation": "The server renderer serializes the app into an HTML string, which can be sent to the client before hydration.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Which URL does this Nuxt page handle?\n<!-- pages/about.vue -->\n<template><p>About</p></template>",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt file-based routing maps pages/about.vue to the /about path by convention.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "What does Vite do when this SFC changes during development?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>",
    "options": [
      "It always forces a full page reload",
      "It compiles only for production",
      "It hot updates the module, often preserving state",
      "It deletes the previous bundle"
    ],
    "correctIndex": 2,
    "explanation": "The Vite dev server applies hot module replacement to Vue SFCs, updating the component without a full reload when possible.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "What is shown in the paragraph after one click?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>",
    "options": [
      "0",
      "1",
      "2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "v-once renders the paragraph a single time, so later changes to n do not update its text.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "What is rendered after the assignment?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>",
    "options": [
      "8",
      "2",
      "16",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Writing to the computed setter halves the assigned value and stores 4 in n, which the template renders.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "What value is logged?\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>",
    "options": [
      "1",
      "2",
      "undefined",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "With deep enabled the watcher traverses the nested object and logs the updated b value of 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "What is logged?\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>",
    "options": [
      "undefined",
      "A Proxy",
      "1",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRaw returns the original object behind the proxy, and its property n holds the number 1.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>",
    "options": [
      "2",
      "1",
      "undefined",
      "An error"
    ],
    "correctIndex": 0,
    "explanation": "Templates unwrap the ref, so reading s.n reads the mutated inner object. shallowRef does not track that mutation but the initial render shows 2.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>",
    "options": [
      "undefined",
      "[object Object]",
      "An error",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "markRaw keeps the inner object unproxied, but its plain property n is still readable and renders 1.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "What can a parent template ref access?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>",
    "options": [
      "Nothing",
      "n",
      "An error",
      "Only a private copy"
    ],
    "correctIndex": 1,
    "explanation": "In script setup the instance is closed by default. defineExpose explicitly exposes n to a parent template ref.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "components"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>",
    "options": [
      "Nothing",
      "A plain div",
      "The Foo component",
      "An error"
    ],
    "correctIndex": 2,
    "explanation": "Dynamic component syntax uses the value of :is to choose which component to render, here Foo.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "After typing 5, what is typeof n?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>",
    "options": [
      "number",
      "string",
      "object",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "The .number modifier casts valid numeric input, so n holds the number 5 and typeof is number.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "What is in the DOM?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>",
    "options": [
      "No p element",
      "A p with display: block",
      "An error",
      "A p with display: none"
    ],
    "correctIndex": 3,
    "explanation": "v-show always renders the element and toggles its inline display style. With false the paragraph has display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "What is rendered with no async dependencies?\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>",
    "options": [
      "Loading",
      "1",
      "Both",
      "Nothing"
    ],
    "correctIndex": 1,
    "explanation": "There is nothing pending, so Suspense renders the default slot immediately and the fallback is unused.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "When is the message logged?\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>",
    "options": [
      "During setup",
      "On every render",
      "When the component is unmounted",
      "Never"
    ],
    "correctIndex": 2,
    "explanation": "The onUnmounted hook fires when the component instance is torn down from the DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "What is logged in order?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>",
    "options": [
      "0, clean, 1",
      "0, 1",
      "clean, 1",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "The effect logs 0 immediately, runs its cleanup before rerunning, then logs the new value 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "What state is shown in Vue Devtools?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>",
    "options": [
      "count: undefined",
      "No state shown",
      "count: \"2\"",
      "count: 2"
    ],
    "correctIndex": 3,
    "explanation": "Devtools lists the setup ref under component state with its unwrapped numeric value 2.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "What does store.double return?\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})",
    "options": [
      "3",
      "6",
      "undefined",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "The getter doubles the state count of 3, so reading store.double yields 6.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "What does this script do?\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>",
    "options": [
      "Reloads the page",
      "Throws an error",
      "Navigates to /about",
      "Does nothing"
    ],
    "correctIndex": 2,
    "explanation": "router.push performs a programmatic navigation to the /about route without a full page reload.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "What happens during hydration?\n<!-- server HTML: <p>server</p> -->\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>",
    "options": [
      "A hydration mismatch warning and client text renders",
      "Server text stays forever",
      "An error is thrown",
      "Nothing renders"
    ],
    "correctIndex": 0,
    "explanation": "Client text differs from server markup, so Vue warns about a hydration mismatch and applies the client value.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "What is logged after one click?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "After nextTick the list item has been rendered, so the query finds one li element.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>",
    "options": [
      "9",
      "1",
      "undefined",
      "A TypeError is thrown"
    ],
    "correctIndex": 1,
    "explanation": "The readonly proxy rejects the write with a warning and keeps the original value, so 1 is shown.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "What is rendered?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>",
    "options": [
      "4 4",
      "1 1",
      "1 4",
      "4 1"
    ],
    "correctIndex": 2,
    "explanation": "The spread copies the value 1 once, while the toRefs ref stays linked and reads 4 after the assignment.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Which mutation does shallowReactive track here?\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>",
    "options": [
      "Only top-level property replacements",
      "Deep nested mutations",
      "CSS class changes",
      "Nothing at all"
    ],
    "correctIndex": 0,
    "explanation": "shallowReactive tracks only root-level properties. Replacing s.nested is tracked, but changing s.nested.n is not.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  }
];
