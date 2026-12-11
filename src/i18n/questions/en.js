// Text sourced verbatim from this bank's question chunks.
// type, topics and docUrl metadata are identical across locales.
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
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>\n```",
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
    "question": "During the initial render, what is logged?\n\n```\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>\n```",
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
    "question": "Given this Child used as <Child title=\"Hello\" />, what is rendered?\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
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
    "question": "What does the parent listener receive?\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />\n```",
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
    "question": "A parent renders <Child>Hello</Child>. What does this Child render?\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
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
    "question": "What does inject(\"theme\", \"light\") return in a descendant?\n\n```\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>\n```",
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
    "question": "After inc(), what is n.value?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>\n```",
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
    "question": "Which element remains in the DOM?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>\n```",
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
    "question": "What is rendered after one click?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>\n```",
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
    "question": "What class attribute is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>\n```",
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
    "question": "After the user types yo into the input, what does the paragraph render?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "Where is the paragraph DOM node inserted?\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>\n```",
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
    "question": "When view changes to another component, what happens to the old component?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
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
    "question": "When show changes from false to true, which classes are added at the start?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>\n```",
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
    "question": "What does the paragraph render?\n\n```\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>\n```",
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
    "question": "What is state.n after n++?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>\n```",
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
    "question": "What is state.n after the increment?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n```",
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
    "question": "What is original.n after the attempted mutation?\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n```",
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
    "question": "What is the complete console output?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>\n```",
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
    "question": "What is the final rendered value?\n\n```\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>\n```",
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
    "question": "A parent renders this Child with no title prop. What happens in development?\n\n```\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>\n```",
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
    "question": "What happens in development?\n\n```\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />\n```",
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
    "question": "What value is injected?\n\n```\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>\n```",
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
    "question": "What is shown while Async is resolving?\n\n```\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>\n```",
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
    "question": "Which event does this child emit when the input changes?\n\n```\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>\n```",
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
    "question": "For the current route /about, what is rendered?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>\n```",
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
    "question": "What does the double getter return when count is 1?\n\n```\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>\n```",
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
    "question": "In a Vue Test Utils test, what does wrapper.text() return?\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>\n```",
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
    "question": "What string is assigned to html?\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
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
    "question": "Given this file at pages/about.vue, which Nuxt route is generated?\n\n```\n<template><h1>About</h1></template>\n```",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt file-based routing maps pages/about.vue to the /about route. The file path below pages determines the URL path.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "During Vite dev server execution, what is logged?\n\n```\n<script>\nconsole.log(import.meta.env.MODE)\n</script>\n```",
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
    "question": "Does this mutation trigger a shallowRef re-render?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "What count is rendered?\n\n```\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>\n```",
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
    "question": "What does the click handler do?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>\n```",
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
    "question": "Which attributes are rendered on the div?\n\n```\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>\n```",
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
    "question": "Which paragraph is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>\n```",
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
    "question": "When is clearInterval called?\n\n```\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>\n```",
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
    "question": "What is rendered if a descendant injects this same ref?\n\n```\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "Which component name appears in Vue Devtools?\n\n```\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>\n```",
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
    "question": "What does the paragraph render after one click?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>\n```",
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
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>\n```",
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
    "question": "After the user types hi into the input, what is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "What is rendered after one click?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>\n```",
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
    "question": "Which class is on the div?\n\n```\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>\n```",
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
    "question": "What is the inline style?\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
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
    "question": "With checkboxes A and C checked, what is held by picked?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>\n```",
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
    "question": "Where does the span appear in the DOM?\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>\n```",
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
    "question": "What is shown while the async child resolves?\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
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
    "question": "When show becomes false, what is logged?\n\n```\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>\n```",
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
    "question": "During a leave transition, which class is applied for the full leave duration?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>\n```",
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
    "question": "What does the directive log on mount?\n\n```\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>\n```",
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
    "question": "What is rendered after one click?\n\n```\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>\n```",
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
    "question": "What is rendered after one click?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>\n```",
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
    "question": "How many times does the callback log?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>\n```",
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
    "question": "Given <Child title=\"Hi\" />, what is rendered?\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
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
    "question": "What does the parent listener receive?\n\n```\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />\n```",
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
    "question": "With no slot content supplied by the parent, what does the child render?\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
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
    "question": "What is rendered by Child?\n\n```\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>\n```",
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
    "question": "After the destructure and increment, what is rendered?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>\n```",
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
    "question": "What happens when state.n is assigned 2?\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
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
    "question": "What is logged initially?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>\n```",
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
    "question": "What inline style is rendered?\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>\n```",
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
    "question": "What is rendered after the array is reversed?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>\n```",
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
    "question": "What is the value of n after typing 3?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>\n```",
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
    "question": "What happens on click?\n\n```\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>\n```",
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
    "question": "Which classes are applied?\n\n```\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>\n```",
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
    "question": "Where does the span render when disabled is true?\n\n```\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>\n```",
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
    "question": "After the async component resolves, what is shown?\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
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
    "question": "Which child is cached?\n\n```\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>\n```",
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
    "question": "Which elements receive list transition classes?\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>\n```",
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
    "question": "After n becomes 1, what does the directive log?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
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
    "question": "Which method runs?\n\n```\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>\n```",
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
    "question": "What is rendered?\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>\n```",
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
    "question": "When does text update in this template?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "What is rendered after clicking?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>\n```",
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
    "question": "What is the inline style?\n\n```\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>\n```",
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
    "question": "Which directive removes its element from the DOM?\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>\n```",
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
    "question": "When view changes, what happens to the previous component?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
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
    "question": "Which class is used for the initial reveal with appear?\n\n```\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>\n```",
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
    "question": "What is logged on mount?\n\n```\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>\n```",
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
    "question": "Which hooks log during mount?\n\n```\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>\n```",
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
    "question": "Which hook logs first?\n\n```\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>\n```",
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
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>\n```",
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
    "question": "What is shown after one button click?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>\n```",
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
    "question": "What is logged after n is reassigned?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "What is rendered after state.x changes?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>\n```",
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
    "question": "What value remains in this readonly object?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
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
    "question": "What is logged after the button click?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>\n```",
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
    "question": "What text is rendered?\n\n```\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>\n```",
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
    "question": "What is rendered after two clicks?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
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
    "question": "Which class is applied to the div?\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>\n```",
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
    "question": "What is the inline color?\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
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
    "question": "What does Child render when used as <Child msg=\"Hi\" />?\n\n```\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>\n```",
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
    "question": "What is the payload of the inc event after one click?\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>\n```",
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
    "question": "What is rendered when no slot content is provided?\n\n```\n<template><p><slot>Default</slot></p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>\n```",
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
    "question": "What happens to Child state when toggled off and on?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>\n```",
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
    "question": "Where is the paragraph inserted?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>\n```",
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
    "question": "What happens when show becomes false?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>\n```",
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
    "question": "What happens on mount?\n\n```\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "Which paragraphs does this style affect?\n\n```\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>\n```",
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
    "question": "What is rendered for the route /users/42?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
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
    "question": "What is displayed after one click if store.n starts at 0?\n\n```\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>\n```",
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
    "question": "What does this test check?\n\n```\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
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
    "question": "What does renderToString return here?\n\n```\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))\n```",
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
    "question": "Which URL does this Nuxt page handle?\n<!-- pages/about.vue -->\n\n```\n<template><p>About</p></template>\n```",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Nuxt file-based routing maps pages/about.vue to the /about path by convention.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "What does Vite do when this SFC changes during development?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>\n```",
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
    "question": "What is shown in the paragraph after one click?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>\n```",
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
    "question": "What is rendered after the assignment?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>\n```",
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
    "question": "What value is logged?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "What is logged?\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>\n```",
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
    "question": "What can a parent template ref access?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>\n```",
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
    "question": "After typing 5, what is typeof n?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>\n```",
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
    "question": "What is in the DOM?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>\n```",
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
    "question": "What is rendered with no async dependencies?\n\n```\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>\n```",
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
    "question": "When is the message logged?\n\n```\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "What is logged in order?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>\n```",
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
    "question": "What state is shown in Vue Devtools?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>\n```",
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
    "question": "What does store.double return?\n\n```\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})\n```",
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
    "question": "What does this script do?\n\n```\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>\n```",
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
    "question": "What happens during hydration?\n<!-- server HTML: <p>server</p> -->\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>\n```",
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
    "question": "What is logged after one click?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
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
    "question": "What is rendered?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>\n```",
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
    "question": "Which mutation does shallowReactive track here?\n\n```\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>\n```",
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
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "What happens to a class attribute that is not declared as a prop on a single-root child component?",
    "options": [
      "It falls through to the child root element and merges with any class already there",
      "It is discarded unless the child declares it in defineProps",
      "It is rendered as a sibling text node after the component",
      "It becomes part of the component name in Devtools"
    ],
    "correctIndex": 0,
    "explanation": "Undeclared attributes are fallthrough attributes. Vue applies them to the root element, merging class and style values with those already present.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Which template output inserts raw HTML instead of rendering the value as escaped text?",
    "options": [
      "{{ html }} interpolation",
      "v-html directive",
      "v-text directive",
      ":title attribute binding"
    ],
    "correctIndex": 1,
    "explanation": "Mustache interpolation and v-text render values as text, so markup is escaped. v-html sets innerHTML, which is why untrusted input with v-html is an XSS risk.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "What does <p v-pre>{{ raw }}</p> render?",
    "options": [
      "It hides the paragraph until the app mounts",
      "It renders the expression once and freezes it",
      "It skips compilation and displays the literal mustache text",
      "It escapes the text so it shows as an HTML entity"
    ],
    "correctIndex": 2,
    "explanation": "v-pre skips compilation of the element and its children. The browser therefore displays the mustaches as literal text rather than evaluating them.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Which action re-runs a reactive effect that read state.count through a reactive() proxy?",
    "options": [
      "Reading a different property of the same object",
      "Reassigning the local variable that holds the proxy",
      "Calling JSON.stringify on the proxy",
      "Mutating state.count to a new value"
    ],
    "correctIndex": 3,
    "explanation": "Reading a property inside an effect records that property as a dependency. Writing a new value to the same property through the proxy then triggers the effect.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "When ref() holds an object such as ref({ nested: { n: 1 } }), how reactive is the object?",
    "options": [
      "Its object value is converted to a reactive proxy, so .value.nested.n stays reactive",
      "Only the .value replacement itself is tracked, never its properties",
      "It becomes impossible to mutate through .value",
      "It is frozen unless passed through reactive() again"
    ],
    "correctIndex": 0,
    "explanation": "ref() deeply converts object values, giving shallowRef the contrast. Nested mutations through .value are tracked, while shallowRef would only track replacing .value.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "What does calling reactive(obj) twice with the same object return?",
    "options": [
      "A new independent proxy each time",
      "The same cached proxy for that target object",
      "An error in development mode",
      "A shallow copy of the object properties"
    ],
    "correctIndex": 1,
    "explanation": "Vue caches proxies per target, so repeated reactive() calls return the same proxy. Two references therefore observe and trigger the same reactive state.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "To let an assignment like doubled.value = 8 drive a source ref, a computed must be defined with which shape?",
    "options": [
      "A getter function only, because setters are inferred",
      "A plain ref paired with a watchEffect",
      "An object with get and set functions",
      "A readonly wrapper around the getter"
    ],
    "correctIndex": 2,
    "explanation": "The function form of computed is read-only. Providing an object with get and set makes it writable, with set deciding how the assigned value updates its sources.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "How does watch(source, cb, { flush: \"sync\" }) differ from the default flush timing?",
    "options": [
      "It runs the callback only during server rendering",
      "It batches all changes until the next tick",
      "It never runs, because sync watchers are disabled",
      "It runs the callback immediately on each change, before the DOM update"
    ],
    "correctIndex": 3,
    "explanation": "The default watcher flush is pre, before component updates. flush sync invokes the callback immediately when the source changes, which can run more often.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "When does onBeforeUnmount run in a component lifecycle?",
    "options": [
      "Just before the component instance and its DOM are unmounted",
      "After the component has been fully removed from the DOM",
      "Only on the server during hydration",
      "Each time a sibling component is mounted"
    ],
    "correctIndex": 0,
    "explanation": "onBeforeUnmount runs while the component is still present, before teardown. It pairs with onUnmounted, which runs after removal completes.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "A child declares maxCount as a Number prop. How is it normally passed as a static attribute in a template?",
    "options": [
      "maxcount=\"3\", matching the lowercase prop name exactly",
      "max-count=\"3\", using kebab-case for a camelCase prop",
      ":maxCount=\"prop-name\", using the attribute syntax for both",
      "maxCount:3, using colon syntax in the attribute name"
    ],
    "correctIndex": 1,
    "explanation": "HTML attribute names are case-insensitive, so Vue templates use kebab-case. The compiler maps max-count to the camelCase maxCount prop declaration.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "On a component, what does v-model:title=\"page\" compile to by default?",
    "options": [
      "A title attribute plus a native title DOM event listener",
      "A prop named modelValue plus an update:modelValue event",
      "A prop named title plus an update:title event",
      "A slot named title plus a submit event"
    ],
    "correctIndex": 2,
    "explanation": "The argument after v-model renames the default contract. v-model:title binds the title prop and listens for update:title, leaving modelValue unused.",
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
    "question": "How does a parent supply content for a slot named header?",
    "options": [
      "By placing content between the child tags without any template element",
      "By passing a header prop string to the child",
      "By writing <Child header=\"...\" /> on the tag",
      "By writing <template #header>...</template> inside the child tags"
    ],
    "correctIndex": 3,
    "explanation": "Named slots are filled with template elements carrying the #name shorthand. Content placed directly between the tags goes to the default slot instead.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Where in a component must inject() be called for the injection to resolve reliably?",
    "options": [
      "Synchronously during setup(), while the current instance is active",
      "Inside a setTimeout callback registered in setup",
      "Inside onMounted, after the first render",
      "In any event handler defined in the component"
    ],
    "correctIndex": 0,
    "explanation": "provide/inject resolves through the active instance during setup. Calling inject later loses that context, so it must run synchronously in setup.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "A composable accepts a parameter that callers may pass as a ref, a getter, or a plain value. Which helper normalizes it for reading?",
    "options": [
      "markRaw(param)",
      "toValue(param)",
      "toRaw(param)",
      "isReactive(param)"
    ],
    "correctIndex": 1,
    "explanation": "toValue unwraps refs, calls getter functions, and returns plain values unchanged. It lets one composable parameter accept any of those forms reactively.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "In Vue 3.4 and later, which <script setup> macro creates a two-way model binding inside a child component?",
    "options": [
      "defineProps",
      "defineEmits",
      "defineModel",
      "defineExpose"
    ],
    "correctIndex": 2,
    "explanation": "defineModel returns a ref synced with the parents v-model value. Assigning to it emits the matching update event without hand-written props and emits.",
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
    "question": "In a v-if / v-else-if / v-else chain, what happens when the first condition is truthy?",
    "options": [
      "Every branch whose condition is truthy is rendered",
      "Only the v-else branch is rendered",
      "Vue throws because sibling conditions are unrelated",
      "The remaining branches are skipped, even if their conditions are truthy"
    ],
    "correctIndex": 3,
    "explanation": "The chain is evaluated in order and the first truthy branch wins. Later branch conditions are not evaluated for rendering once an earlier branch matches.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "What does v-for=\"n in 3\" iterate over?",
    "options": [
      "The numbers 1, 2, and 3",
      "The indices 0, 1, and 2",
      "Three undefined values",
      "The characters of the string \"3\""
    ],
    "correctIndex": 0,
    "explanation": "A numeric range in v-for starts at 1. v-for=\"n in 3\" therefore aliases n to 1, then 2, then 3.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "What does the .self event modifier on a click handler change?",
    "options": [
      "It prevents the default action without stopping propagation",
      "It runs the handler only when the event target is the element itself",
      "It registers the handler on the component instance instead",
      "It makes the handler run during the capture phase"
    ],
    "correctIndex": 1,
    "explanation": "Without .self, a handler also fires for clicks bubbling from descendants. With .self it is ignored unless event.target is the element the handler is bound to.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "How does Vue render :style=\"{ fontSize: size + \"px\" }\" with size = 12?",
    "options": [
      "It writes a literal fontSize attribute, which browsers ignore",
      "It converts the value with toString and drops the px suffix",
      "It sets the camelCase fontSize style property, applied as font-size: 12px in the DOM",
      "It only works for properties already written in kebab-case"
    ],
    "correctIndex": 2,
    "explanation": "Object style keys may be camelCase; Vue applies them as style properties. fontSize becomes the CSS font-size property with the given value.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "With <select multiple v-model=\"picked\">, what shape does picked hold?",
    "options": [
      "A single string containing all selections joined by commas",
      "An object mapping each option value to a boolean",
      "The index of the last selected option",
      "An array of the selected option values"
    ],
    "correctIndex": 3,
    "explanation": "A multiple select binds an array. Each entry is the value of one selected option, using true-value/false-value rules when those are present.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "What does the defer prop on Teleport change?",
    "options": [
      "It delays resolving the target until after the parent component has mounted",
      "It hides the teleported content until a timer fires",
      "It renders the content in place during SSR only",
      "It creates a second copy of the content at the target"
    ],
    "correctIndex": 0,
    "explanation": "Without defer, Teleport resolves its target during mount. With defer, resolution waits until the surrounding component has mounted, which helps when the target is rendered by that component.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "How does a nested Suspense behave inside an outer Suspense default slot?",
    "options": [
      "It is ignored until the outer boundary resolves",
      "It forms its own boundary, showing its own fallback while the outer content is already visible",
      "It replaces the outer fallback everywhere on the page",
      "It can only be used on the server"
    ],
    "correctIndex": 1,
    "explanation": "Each Suspense is an independent async boundary. A nested one can show its fallback inside already-revealed outer content without blocking the outer boundary again.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "What does the max prop on KeepAlive do when the cache exceeds it?",
    "options": [
      "It throws an error and disables caching",
      "It stops rendering newly activated components",
      "It evicts the least recently used cached component",
      "It duplicates the newest component in the cache"
    ],
    "correctIndex": 2,
    "explanation": "max caps how many component instances KeepAlive retains. When the cap is exceeded, the least recently used entry is evicted and will remount fresh next time.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "With <Transition mode=\"in-out\">, how do the old and new elements animate on a swap?",
    "options": [
      "Both enter and leave simultaneously, like the default mode",
      "The old element leaves, then a delay, then the new element enters",
      "Neither element animates; mode only affects CSS class names",
      "The new element enters first, and only then does the old element leave"
    ],
    "correctIndex": 3,
    "explanation": "in-out reverses the default order. The incoming element runs its enter transition first, and the outgoing element leaves only after that finishes.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "In a custom directive used as v-drag.right=\"data\", where can the right modifier be read?",
    "options": [
      "binding.modifiers.right inside the directive hooks",
      "el.modifiers.right on the DOM element",
      "binding.arg, as the string \"right\"",
      "The directive name is rewritten to v-drag-right"
    ],
    "correctIndex": 0,
    "explanation": "Modifiers after the dot are collected into binding.modifiers as a name-to-boolean map. An argument after the colon would instead appear as binding.arg.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "What does app.mixin(mixinObject) add to a Vue application?",
    "options": [
      "A mixin applied only to the root component instance",
      "Global mixin options merged into every component using the same merge rules",
      "A CSS reset injected into every single-file component",
      "A replacement for the global components registry"
    ],
    "correctIndex": 1,
    "explanation": "A global mixin is merged into every component created by the app. Its hooks and options follow the normal mixin merge strategy, with global hooks running before local ones.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "What happened to the filters option when moving from Vue 2 to Vue 3 Options API?",
    "options": [
      "It was kept but moved into the data option",
      "It became the default way to format template values",
      "It was removed, so formatting should use methods or computed properties",
      "It only works for pipes inside mustache expressions now"
    ],
    "correctIndex": 2,
    "explanation": "Vue 3 removed filters entirely. The recommended replacements are ordinary methods or computed properties called from the template expression.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "A setup() function uses top-level await to fetch data. What must its usage provide?",
    "options": [
      "A parent with v-model bound to the result",
      "A KeepAlive wrapper so the promise is cached",
      "A global mixin that resolves promises automatically",
      "An ancestor Suspense boundary to handle the pending async setup"
    ],
    "correctIndex": 3,
    "explanation": "An async setup makes the component an async dependency. It must sit inside Suspense, which renders the fallback until the setup promise resolves.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "In an SFC with <style module>, how does the template refer to a class named title?",
    "options": [
      "Through $style.title, provided by the CSS module class map",
      "By writing the generated hashed class name by hand",
      "Through a prop named titleStyle passed by the parent",
      "Only by repeating the plain class name, as modules are ignored"
    ],
    "correctIndex": 0,
    "explanation": "A style block with the module attribute is processed as a CSS module. Vue exposes the generated class-name map to the template as $style.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "What does each property returned by toRefs(reactiveObject) become?",
    "options": [
      "A plain snapshot value copied at call time",
      "A ref that stays linked to the source reactive property",
      "A readonly proxy of the whole object",
      "A computed property with no setter"
    ],
    "correctIndex": 1,
    "explanation": "toRefs converts every enumerable property into a ref bound to the source. Reading or writing the ref reads or writes the reactive object property.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "If const ro = readonly({ nested: { n: 1 } }), what happens on ro.nested.n = 2?",
    "options": [
      "Only the root object is protected, so the nested write succeeds silently",
      "A brand-new writable copy of nested is created",
      "The nested object is also readonly, so the write is warned about and ignored",
      "The assignment unwraps nested into a normal reactive object"
    ],
    "correctIndex": 2,
    "explanation": "readonly() is deep by default: nested objects read through the proxy are readonly too. shallowReadonly is the variant that protects only the root level.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "How does watchEffect(fn, { flush: \"post\" }) change when the effect runs?",
    "options": [
      "Only on the server, during SSR data prefetching",
      "Before the component renders, like flush \"pre\"",
      "Once, at application startup, and never again",
      "After the component DOM updates caused by its tracked changes"
    ],
    "correctIndex": 3,
    "explanation": "The post flush runs effects after DOM updates, which suits effects that must read the updated DOM. The default pre flush runs before the component re-renders.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "What does calling nextTick() with no callback return?",
    "options": [
      "A promise that resolves after the current reactive updates have flushed",
      "The current DOM node for the root component",
      "A ref containing the next pending value",
      "Immediately undefined in all builds of Vue"
    ],
    "correctIndex": 0,
    "explanation": "nextTick returns a promise when no callback is given. Awaiting it resumes after queued jobs and DOM updates for the current tick have completed.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Why write a route component as () => import(\"./Settings.vue\") in Vue Router?",
    "options": [
      "It registers the component globally on the router",
      "It lazy-loads that route chunk only when the route is visited",
      "It makes the component available during SSR without a bundle",
      "It converts the component into a Pinia store"
    ],
    "correctIndex": 1,
    "explanation": "A dynamic import in the route record defers loading the component code. The browser fetches that chunk on first navigation instead of in the initial bundle.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "After destructuring a Pinia store in setup, which call keeps state and getters reactive in components?",
    "options": [
      "const { count } = store, because destructuring is tracked automatically",
      "Transferring store with toRefs(store) and ignoring Pinia helpers",
      "const { count, double } = storeToRefs(store)",
      "Reading store.$state directly in the template"
    ],
    "correctIndex": 2,
    "explanation": "Plain destructuring drops the stores reactivity. storeToRefs returns refs linked to state and getters, preserving updates after destructuring.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Which Vue Devtools capability is specific to development builds?",
    "options": [
      "Profiling the production bundle to remove unused code",
      "Deploying the inspected app to GitHub Pages",
      "Compiling SFCs into render functions in the browser",
      "Inspecting the live component tree and editing component state in the panel"
    ],
    "correctIndex": 3,
    "explanation": "Devtools connects to the dev runtime hook. It can show the component tree with props, data, and computed values, and let developers tweak state while debugging.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "In Vue Test Utils, what does wrapper.find(\"input\").setValue(\"hi\") do on a text input?",
    "options": [
      "Sets the input value and dispatches an input event so v-model updates",
      "Submits the enclosing form and triggers navigation",
      "Directly assigns to the component data property named hi",
      "Only changes the DOM node without firing any event"
    ],
    "correctIndex": 0,
    "explanation": "setValue writes the element value and fires the input event for text inputs. A v-model bound value therefore updates just as it would for real typing.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "For SSR data fetched on the server, what must the page also transfer to the client?",
    "options": [
      "The server source files, so the client compiles the same components",
      "The fetched state serialized into the HTML, so hydration reuses it instead of refetching",
      "Only the route query string, because state is rebuilt from URLs",
      "Nothing, because every fetch is replayed during hydration automatically"
    ],
    "correctIndex": 1,
    "explanation": "SSR apps embed the server-fetched state in the document. The client hydrates with that state rather than fetching the same data again, avoiding a flash or mismatch.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "reactivity"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "In Nuxt 3, which file creates the route /users/42?",
    "options": [
      "pages/users/42.vue, as a literal numeric page",
      "pages/users-id.vue, with a dash denoting a parameter",
      "pages/users/[id].vue, with a bracketed dynamic segment",
      "server/routes/users.vue, handled as an API endpoint"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt uses bracket syntax for dynamic route segments. pages/users/[id].vue matches /users/42 with id available as a route parameter.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Which environment variables does Vite expose to client code through import.meta.env?",
    "options": [
      "Every variable in the shell environment",
      "Variables stored in any .env file regardless of name",
      "Only variables referenced by the router configuration",
      "Only variables whose names start with VITE_"
    ],
    "correctIndex": 3,
    "explanation": "Vite deliberately exposes only prefixed variables to client code. Prefixes such as VITE_ keep server secrets out of the browser bundle.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "What does v-memo=\"[expr]\" do on a subtree in a template?",
    "options": [
      "It skips updating that subtree when the listed dependencies are unchanged",
      "It memoizes the whole component in the browser cache",
      "It stores DOM nodes in localStorage between visits",
      "It converts the subtree into a server-only fragment"
    ],
    "correctIndex": 0,
    "explanation": "v-memo short-circuits re-rendering of its subtree. When the dependency array is unchanged, Vue reuses the previous vnode tree for that block.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "A component is registered as UserCard. Which template tag resolves it in an SFC template?",
    "options": [
      "Only <UserCard>, because kebab-case never resolves",
      "<user-card>, by kebab-case to PascalCase resolution, as well as <UserCard>",
      "Only <usercard>, the lowercased registration name",
      "Neither; registered names are not usable in templates"
    ],
    "correctIndex": 1,
    "explanation": "Vue resolves component names across PascalCase and kebab-case forms. Registering UserCard makes both <UserCard> and <user-card> usable in templates.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "A shallowRef holds an object mutated in place. Which helper forces dependent effects to re-run?",
    "options": [
      "nextTick() alone, without any state change",
      "toRaw(state.value)",
      "triggerRef(state)",
      "markRaw(state.value)"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef does not track nested mutations. triggerRef manually notifies effects depending on the ref, which is useful after in-place mutation.",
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
    "question": "A prop validator function returns false for a passed value. What happens in a development build?",
    "options": [
      "The value is rejected and the prop becomes undefined",
      "The component fails to mount and the app stops",
      "Vue silently casts the value to the declared type",
      "Vue logs a warning, but the value is still passed to the child"
    ],
    "correctIndex": 3,
    "explanation": "Validators are development-time checks. Returning false warns the developer, but Vue does not coerce or block the value.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "devtools"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "What does a parent receive when it writes <template v-slot:item=\"slotProps\"> around slot content?",
    "options": [
      "An object of the props the child passes to that scoped slot",
      "The child component instance itself",
      "A string containing the fallback slot markup",
      "The DOM element the slot will render into"
    ],
    "correctIndex": 0,
    "explanation": "Scoped slots are functions of slot props supplied by the child. v-slot:item names the argument the parent content can destructure and use.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "watch(() => state.user.name, cb) tracks which changes trigger cb?",
    "options": [
      "Any change anywhere in state, because state is reactive",
      "Changes to the properties the getter reads, here state.user and state.user.name",
      "Only wholesale replacement of the state object",
      "No changes, because getters are not valid watch sources"
    ],
    "correctIndex": 1,
    "explanation": "A getter source tracks whatever it reads during evaluation. Replacing user or changing its name re-runs the getter and can fire the callback.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "When does onServerPrefetch run for a component in an SSR app?",
    "options": [
      "In the browser, right before hydration mismatches are reported",
      "After the client app mounts, to warm its cache",
      "On the server, where async work can finish before the HTML is sent",
      "Only when a KeepAlive cache is evicted"
    ],
    "correctIndex": 2,
    "explanation": "onServerPrefetch lets a component perform async data fetching during SSR. Rendering waits for these promises, so components can include the awaited data.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Which operation on a ref array held in reactive state triggers a re-render of a v-for over it?",
    "options": [
      "Mutating a detached plain copy of the array",
      "Sorting the DOM nodes directly with appendChild",
      "Reading the array length in the console",
      "Calling list.push(newItem) on the reactive array"
    ],
    "correctIndex": 3,
    "explanation": "Array mutation methods are intercepted by the reactive proxy. push therefore notifies effects such as the v-for render that read the array.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "What does the .trim modifier do on a text input with v-model?",
    "options": [
      "It trims surrounding whitespace from the bound value on input",
      "It removes all whitespace inside the value, including word spaces",
      "It trims the component name in Devtools",
      "It validates that the value has no leading digits"
    ],
    "correctIndex": 0,
    "explanation": "The .trim modifier strips leading and trailing whitespace when syncing the input. Internal spaces between words are preserved.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "A checkbox has v-model=\"agree\" true-value=\"yes\" false-value=\"no\". When checked, what does agree hold?",
    "options": [
      "The boolean true",
      "The string \"yes\"",
      "The checkbox name attribute value",
      "An array containing \"yes\""
    ],
    "correctIndex": 1,
    "explanation": "true-value and false-value replace the default booleans. Checking the box assigns \"yes\", and unchecking assigns \"no\".",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "A parent renders <Child id=\"card\" title=\"Hello\" />, Child declares only a title prop and its root template is <p>Hi</p>. What DOM does the child produce?",
    "options": [
      "<p id=\"card\" title=\"Hello\">Hi</p>",
      "<p title=\"Hello\">Hi</p>",
      "<p id=\"card\">Hi</p>",
      "<div id=\"card\"><p>Hi</p></div>"
    ],
    "correctIndex": 2,
    "explanation": "title is consumed as a declared prop and is not rendered as an attribute. The undeclared id falls through to the single root element.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "What text does this paragraph show?\n\n```\n<script setup>\nconst html = \"<b>Bold</b>\"\n</script>\n<template><p v-text=\"html\">fallback</p></template>\n```",
    "options": [
      "Bold, rendered with bold markup",
      "The fallback text only",
      "Nothing, because v-text clears the element",
      "The literal text <b>Bold</b>"
    ],
    "correctIndex": 3,
    "explanation": "v-text assigns textContent, so markup characters are shown literally. The original fallback content is replaced by the value as text.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nconst n = 7\n</script>\n<template><p v-pre>{{ n }}</p></template>\n```",
    "options": [
      "{{ n }}",
      "7",
      "undefined",
      "An empty paragraph"
    ],
    "correctIndex": 0,
    "explanation": "v-pre prevents compilation of the element subtree. The mustaches are treated as plain text, so the literal {{ n }} is displayed.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "What is rendered after the assignment?\n\n```\n<script setup>\nimport { reactive, computed } from \"vue\"\nconst state = reactive({ count: 2 })\nconst doubled = computed(() => state.count * 2)\nstate.count = 4\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "8",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "The computed read state.count, so it depends on that property. Setting count to 4 invalidates it and the next read computes 8.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "What is rendered after the replacement?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value = { n: 9 }\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "9",
      "An error in the console"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef tracks replacing .value itself. Assigning a new object triggers dependents, and the template unwraps the ref to read n as 9.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "What is logged?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst target = { n: 1 }\nconst a = reactive(target)\nconst b = reactive(target)\nconsole.log(a === b)\n</script>\n```",
    "options": [
      "false, because each call wraps separately",
      "undefined, because proxies cannot be compared",
      "true only in development builds",
      "true, because Vue caches one proxy per target"
    ],
    "correctIndex": 3,
    "explanation": "Vue caches the proxy it creates for a target object. Calling reactive() again on the same target returns the identical cached proxy.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "What is rendered after the assignment?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst d = computed({ get: () => n.value * 10, set: (v) => { n.value = v - 1 } })\nd.value = 10\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "9",
      "10",
      "100",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "Assigning to a writable computed calls its setter with 10. The setter stores v - 1, so n becomes 9.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "What is logged?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ count: 2 })\nwatch(() => s.count, (now, before) => console.log(now, before))\ns.count = 5\n</script>\n```",
    "options": [
      "2 5",
      "5 2",
      "5 5",
      "Nothing is logged"
    ],
    "correctIndex": 1,
    "explanation": "The getter source is re-evaluated after count changes. The callback receives the new value 5 and the previous value 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "When show is set to false, what is logged in order?\n\n```\n<script setup>\nimport { ref, onBeforeUnmount, onUnmounted } from \"vue\"\nconst show = ref(true)\nonBeforeUnmount(() => console.log(\"before\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><Child v-if=\"show\" /></template>\n```",
    "options": [
      "unmounted, before",
      "before only",
      "before, unmounted",
      "unmounted only"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount runs while the instance still exists, before teardown. onUnmounted then runs after the component has been removed.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "v-if"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "A child receives max-count=\"4\" and declares maxCount as a Number. What does {{ maxCount }} render?",
    "options": [
      "\"4\" as an empty render",
      "undefined, because names do not match",
      "A prop validation error stops rendering",
      "\"4\""
    ],
    "correctIndex": 3,
    "explanation": "Static attributes arrive as strings, and kebab-case max-count maps to the camelCase maxCount prop. The template therefore renders 4.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "What value does the parent binding title hold after the child emits?\n\n```\n<script setup>\nconst title = defineModel(\"title\")\ntitle.value = \"New\"\n</script>\n<template><p>child</p></template>\n```",
    "options": [
      "\"New\", via the update:title event",
      "\"Old\", because models are read-only",
      "undefined, because named models use a slot",
      "true, the default checkbox value"
    ],
    "correctIndex": 0,
    "explanation": "defineModel(\"title\") creates a writable ref for the title prop. Assigning to it emits update:title, so the parent v-model:title binding receives \"New\".",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "A parent writes <Card><template #header><h2>Top</h2></template><p>Body</p></Card>. What does Card render with <slot name=\"header\">H</slot><slot>B</slot>?",
    "options": [
      "HBody, because named templates are ignored",
      "TopBody, with the header template in the named slot",
      "BodyTop, because default content renders first",
      "Top only, because named slots replace the default"
    ],
    "correctIndex": 1,
    "explanation": "The #header template fills the slot named header, replacing its fallback H. The direct Body content fills the default slot after it.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "A parent provides a count ref and a descendant injects it and runs count.value++. The parent initially rendered 0. What does the parent render now?",
    "options": [
      "0, because injected refs are copies",
      "undefined, because provide cannot hold refs",
      "1, because the same ref object was provided",
      "2, because provide and increment both apply"
    ],
    "correctIndex": 2,
    "explanation": "provide stores the exact ref object passed in. Mutating its .value in a descendant therefore updates every consumer of that ref, including the parent.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "What is rendered after n.value is set to 4?\n\n```\n<script setup>\nimport { ref, computed, toValue } from \"vue\"\nfunction useDouble(source) { return computed(() => toValue(source) * 2) }\nconst n = ref(3)\nconst d = useDouble(n)\nn.value = 4\n</script>\n<template><p>{{ d }}</p></template>\n```",
    "options": [
      "3",
      "6",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "toValue unwraps the passed ref inside the computed getter. The computed therefore depends on n and recomputes to 8 after the assignment.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Parent renders <Counter v-model=\"total\" /> with total starting at 1, and the child increments its defineModel value once on click. What does the parent render after the click?",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "defineModel refs are synced with the parent binding. Incrementing the child model emits update:modelValue, so total becomes 2 in the parent.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(85)\n</script>\n<template><p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>Bronze</p></template>\n```",
    "options": [
      "Gold",
      "Silver",
      "Bronze",
      "Gold and Silver"
    ],
    "correctIndex": 1,
    "explanation": "The first condition is false and the v-else-if condition is true. Only the Silver branch is rendered.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "What text is rendered?\n\n```\n<script setup>\n</script>\n<template><span v-for=\"n in 3\" :key=\"n\">{{ n }}</span></template>\n```",
    "options": [
      "012",
      "333",
      "123",
      "An error, ranges need an array"
    ],
    "correctIndex": 2,
    "explanation": "Numeric ranges in v-for start at 1. Iterating 3 yields aliases 1, 2, and 3, rendered in order.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "After clicking the inner span, what is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div @click.self=\"n++\"><span>inner</span></div><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "The .self modifier ignores events whose target is a descendant. Clicking the span bubbles through the div but does not run its handler.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "What inline style is rendered?\n\n```\n<script setup>\nconst size = \"14px\"\n</script>\n<template><div :style=\"{ fontSize: size }\">x</div></template>\n```",
    "options": [
      "font-size: 14px",
      "fontSize: 14px as an attribute",
      "font-size: size",
      "No style, strings are invalid values"
    ],
    "correctIndex": 0,
    "explanation": "CamelCase style keys are applied as CSS properties. fontSize therefore renders as the font-size inline style with the 14px value.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "What does picked hold before any user interaction?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([\"b\"])\n</script>\n<template><select multiple v-model=\"picked\"><option value=\"a\">A</option><option value=\"b\">B</option></select></template>\n```",
    "options": [
      "\"b\", a single string",
      "[\"b\"], an array of selected values",
      "2, the index of the option",
      "true, the default checkbox value"
    ],
    "correctIndex": 1,
    "explanation": "A multiple select always binds an array of selected option values. The initial array [\"b\"] selects the option with value b.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Two Teleports both target body, one containing First and the other Second, in that template order. In what order do they appear at the end of body?",
    "options": [
      "Second, then First",
      "Interleaved with their logical parents",
      "First, then Second",
      "Only the second teleport is kept"
    ],
    "correctIndex": 2,
    "explanation": "Teleported nodes are appended to the target in the order the Teleport components render. Multiple teleports to one target therefore keep template order.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Outer content has resolved, but a nested inner Suspense async child is still pending. What is shown?",
    "options": [
      "The outer fallback replaces the whole page",
      "Outer content plus the inner Suspense fallback where the child sits",
      "A blank page until the inner child resolves",
      "The inner child rendered without its data"
    ],
    "correctIndex": 1,
    "explanation": "The nested boundary is independent of the outer one. Outer content stays visible while the inner fallback occupies the pending childs place.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "With <KeepAlive :max=\"1\">, TabA increments a local counter to 5, the user switches to TabB, then back to TabA. What counter does TabA show?",
    "options": [
      "0, because caching TabB evicted TabA under max=1",
      "5, because KeepAlive caches forever",
      "NaN, because local state is lost globally",
      "undefined, because TabA is unregistered"
    ],
    "correctIndex": 0,
    "explanation": "max=1 retains only the most recent cached component. Caching TabB evicts TabA, so returning to TabA mounts a fresh instance with its initial counter.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "With <Transition mode=\"in-out\"> swapping elements via v-if, which transition runs first?",
    "options": [
      "The old element leaves, then the new one enters",
      "Both transitions are skipped",
      "The old element enters again before leaving",
      "The new element enters, then the old element leaves"
    ],
    "correctIndex": 3,
    "explanation": "in-out delays the leave until the enter finishes. The incoming element therefore animates in before the outgoing element starts leaving.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-if"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "What is logged on mount?\n\n```\n<script setup>\nconst vMark = { mounted: (el, binding) => console.log(String(binding.modifiers.right)) }\n</script>\n<template><p v-mark.right>x</p></template>\n```",
    "options": [
      "\"right\"",
      "undefined",
      "true",
      "\"x\""
    ],
    "correctIndex": 2,
    "explanation": "Modifiers are collected as boolean flags on binding.modifiers. The .right modifier is present, so modifiers.right is true.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "What is rendered when two mixins both define data x?\n\n```\n<script>\nconst a = { data: () => ({ x: 10 }) }\nconst b = { data: () => ({ x: 20 }) }\nexport default { mixins: [a, b], template: \"{{ x }}\" }\n</script>\n```",
    "options": [
      "10",
      "undefined",
      "30",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "Mixin data options are merged in order, with later mixins overriding earlier ones for the same key. The second mixin therefore provides x as 20.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "What is rendered after mount?\n\n```\n<script>\nexport default {\n  data() { return { n: 0 } },\n  methods: { add() { this.n++ } },\n  mounted() { const add = this.add; add() }\n}\n</script>\n<template>{{ n }}</template>\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "An error about this being undefined"
    ],
    "correctIndex": 0,
    "explanation": "Options API methods are bound to the component instance. Detaching the method into a variable keeps this working, so add() increments n to 1.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "What is shown while the async setup is pending?\n\n```\n<script setup>\nconst user = await fetch(\"/api/user\").then((r) => r.json())\n</script>\n<template><p>{{ user.name }}</p></template>\n```",
    "options": [
      "The user name from partial JSON",
      "The Suspense fallback defined by an ancestor boundary",
      "An empty paragraph",
      "The fetch call itself rendered as text"
    ],
    "correctIndex": 1,
    "explanation": "Top-level await makes setup asynchronous, so the component is a Suspense dependency. Ancestors show their fallback until the setup promise resolves.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "An SFC has <style module>.title { color: red; }</style> and the template uses :class=\"$style.title\". What class does the element get?",
    "options": [
      "Always the literal class \"title\"",
      "The class \"module-title\" exactly",
      "A generated scoped class name mapped from title",
      "No class, because modules only work in plain script"
    ],
    "correctIndex": 2,
    "explanation": "CSS modules hash class names to avoid collisions. $style.title looks up the generated name for the title class defined in the module.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value = 6\n</script>\n<template><p>{{ state.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "A ref object string",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "The ref returned by toRefs writes through to the reactive source. Setting n.value to 6 therefore sets state.n to 6.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "What is rendered after the attempted nested write?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst ro = readonly({ nested: { n: 1 } })\nro.nested.n = 2\n</script>\n<template><p>{{ ro.nested.n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Deep readonly proxies protect nested objects as well as the root. The nested write is ignored in development with a warning, leaving 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "After n changes to 1 and the DOM flushes, what does the post-flush effect log?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nconst el = ref(null)\nwatchEffect(() => { if (el.value) console.log(el.value.textContent) }, { flush: \"post\" })\nn.value = 1\n</script>\n<template><p ref=\"el\">{{ n }}</p></template>\n```",
    "options": [
      "0 only, because post effects skip the first update",
      "1, read from the DOM after the update",
      "Nothing, because el is a template ref",
      "undefined, because watchEffect has no DOM access"
    ],
    "correctIndex": 1,
    "explanation": "A post-flush effect runs after the component DOM has updated. By then the paragraph textContent reflects the new value 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "What is logged in order?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(\"a\")\nnextTick(() => console.log(\"b\"))\nconsole.log(\"c\")\n</script>\n```",
    "options": [
      "a, b, c",
      "b, a, c",
      "a, c, b",
      "c, b, a"
    ],
    "correctIndex": 2,
    "explanation": "The two synchronous logs run first in statement order. The nextTick callback is queued for after the current flush, so b logs last.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "For the current route /posts/9/comments, what is rendered?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
    "options": [
      "\"posts\"",
      "\"comments\"",
      "undefined",
      "\"9\""
    ],
    "correctIndex": 3,
    "explanation": "The route record /posts/:id/comments captures the middle segment as the id param. Reading route.params.id therefore renders 9.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "templates"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "What does store.count render after the increment?\n\n```\n<script setup>\nimport { storeToRefs } from \"pinia\"\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nconst { count } = storeToRefs(store)\ncount.value++\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "The starting count plus one",
      "The starting count unchanged",
      "undefined, because refs cannot write stores",
      "NaN, because count is a getter"
    ],
    "correctIndex": 0,
    "explanation": "storeToRefs refs stay linked to store state. Incrementing count.value increments the stores count, so the template reads the new value.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "ref"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "In Vue Devtools during development, a developer edits a component ref from 2 to 7 in the state panel. What does the app render?",
    "options": [
      "Still 2, because Devtools edits are visual only",
      "7, because the live reactive value was changed",
      "Nothing, because editing unmounts the component",
      "An error, because state can only change from code"
    ],
    "correctIndex": 1,
    "explanation": "Devtools writes through to the live reactive state in development. Components depending on that ref re-render with the edited value.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "What does wrapper.findAll(\"li\").length return after mount?\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<ul><li>a</li><li>b</li><li>c</li></ul>\" })\n</script>\n```",
    "options": [
      "1",
      "undefined",
      "3",
      "A DOMNodeList of length 0"
    ],
    "correctIndex": 2,
    "explanation": "findAll returns a wrapper array for every matching element. The template contains three li elements, so its length is 3.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "What string does html hold?\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"server\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
    "options": [
      "\"<p></p>\"",
      "The compiled render function source",
      "The client bundle URL",
      "\"<p>server</p>\""
    ],
    "correctIndex": 3,
    "explanation": "renderToString renders the SSR app to an HTML string on the server. The data value server therefore appears inside the paragraph markup.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Which URL does this Nuxt page handle?\n<!-- pages/users/[id].vue -->\n\n```\n<template><p>User</p></template>\n```",
    "options": [
      "/users/7, with 7 as the id param",
      "/users/[id] literally",
      "/7/users as a reversed path",
      "No URL, bracket files are API routes"
    ],
    "correctIndex": 0,
    "explanation": "Bracket segments in the pages directory become dynamic params. pages/users/[id].vue matches /users/7 with id set to 7.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "With a .env file containing VITE_TITLE=Shop, what is logged in dev?\n\n```\n<script>\nconsole.log(import.meta.env.VITE_TITLE)\n</script>\n```",
    "options": [
      "undefined, because env files are build-only",
      "\"Shop\"",
      "\"VITE_TITLE\"",
      "An object of all environment variables"
    ],
    "correctIndex": 1,
    "explanation": "Vite loads .env values for variables prefixed with VITE_. import.meta.env.VITE_TITLE therefore holds the string Shop in dev and build.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "What is rendered after .value is replaced?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst list = shallowRef([{ id: 1 }, { id: 2 }])\nlist.value = [{ id: 9 }]\n</script>\n<template><p>{{ list[0].id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Replacing the whole array is exactly what shallowRef tracks. The new first item has id 9, so the template renders 9.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "What is logged after mount?\n\n```\n<script setup>\nimport { ref, onMounted } from \"vue\"\nconst child = ref(null)\nonMounted(() => console.log(child.value.n))\n</script>\n<template><Child ref=\"child\" /></template>\n```",
    "options": [
      "A Vue warning and undefined, always",
      "\"Child\"",
      "The child template HTML",
      "5, the value Child exposed with defineExpose"
    ],
    "correctIndex": 3,
    "explanation": "A template ref gives the parent the child instance proxy after mount. Values exposed with defineExpose, such as n = 5, are readable through it.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "What is rendered after the nested mutation?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst s = ref({ n: 1 })\nconst doubled = computed(() => s.value.n * 2)\ns.value.n = 2\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "2",
      "undefined",
      "An error, refs cannot hold objects"
    ],
    "correctIndex": 0,
    "explanation": "ref() deep-converts object values, so s.value.n is reactive. The computed depends on it and recomputes to 4 after the nested write.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "computed"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "What length is rendered after the pushes?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst list = reactive([])\nlist.push(\"a\")\nlist.push(\"b\", \"c\")\n</script>\n<template><p>{{ list.length }}</p></template>\n```",
    "options": [
      "1",
      "3",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "push is an intercepted array mutation method on the reactive proxy. One push adds a, the second adds b and c, giving length 3.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(2)\nconst doubled = computed(() => base.value * 2)\nconst tripled = computed(() => doubled.value * 3)\n</script>\n<template><p>{{ tripled }}</p></template>\n```",
    "options": [
      "2",
      "4",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Computed properties can depend on other computed properties. doubled is 4, so tripled computes 4 * 3 = 12.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "What is logged after the change to 9?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nconst stop = watch(n, (v) => console.log(v))\nstop()\nn.value = 9\n</script>\n```",
    "options": [
      "9",
      "0 then 9",
      "An error from calling stop twice",
      "Nothing, because the watcher was stopped"
    ],
    "correctIndex": 3,
    "explanation": "watch returns a stop handle that tears down the effect. Changing n afterwards no longer invokes the callback, so nothing is logged.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "A parent renders <Child /> with no count, and Child declares count with a default of 5. What is rendered?\n\n```\n<script setup>\nconst { count } = defineProps({ count: { type: Number, default: 5 } })\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "5",
      "undefined",
      "0",
      "The string \"default\""
    ],
    "correctIndex": 0,
    "explanation": "When the parent omits the prop, Vue applies the declared default. count therefore renders as 5.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "What payload does the parent listener receive after the click?\n\n```\n<script setup>\nconst emit = defineEmits([\"select\"])\n</script>\n<template><button @click=\"emit('select', { id: 3 })\">Pick</button></template>\n```",
    "options": [
      "The number 3 directly",
      "The object { id: 3 }",
      "The click MouseEvent",
      "undefined, objects cannot be emitted"
    ],
    "correctIndex": 1,
    "explanation": "Custom events carry whatever payload the emit call passes. Here the listener receives the object { id: 3 } as its first argument.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nconst u = { name: \"Ada\" }\n</script>\n<template><List v-slot=\"p\">{{ p.user.name }}</List></template>\n```",
    "options": [
      "\"user\"",
      "undefined, slot props need defineProps",
      "\"Ada\", read from the scoped slot props object",
      "The whole List component markup"
    ],
    "correctIndex": 2,
    "explanation": "List passes its user object to the scoped slot. The parent content receives it as p and renders p.user.name, which is Ada.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "The user types a leading and trailing space around hi into this input. What does text hold?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.trim=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "\" hi \"",
      "\"hi \"",
      "\" hi\"",
      "\"hi\""
    ],
    "correctIndex": 3,
    "explanation": "The .trim modifier strips surrounding whitespace when the input value syncs to the model. Typing spaces around hi therefore stores just hi.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "In defineAsyncComponent({ loader, loadingComponent, delay }), what does the delay option control?",
    "options": [
      "How long to wait before showing the loading component, defaulting to 200ms",
      "How long the component stays mounted after navigation",
      "The timeout after which the loader is retried forever",
      "The debounce applied to props updates in the async component"
    ],
    "correctIndex": 0,
    "explanation": "delay sets how long mounting waits before displaying loadingComponent. The default is 200ms, so fast loads rarely flash the placeholder.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "suspense"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Which template binds the href attribute name dynamically from a variable?",
    "options": [
      "<a v-bind:hrefName=\"url\">link</a>",
      "<a v-bind:[attr]=\"url\">link</a>",
      "<a v-bind:{attr}=\"url\">link</a>",
      "<a href:[attr]=\"url\">link</a>"
    ],
    "correctIndex": 1,
    "explanation": "Square brackets around an argument make it dynamic. v-bind:[attr] evaluates attr to decide which attribute name receives url.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "What is the purpose of v-cloak used together with CSS like [v-cloak] { display: none }?",
    "options": [
      "It encrypts mustache expressions until hydration finishes",
      "It renders the element once and skips future updates",
      "It hides the element until the Vue app has mounted and removed the attribute",
      "It makes the element available only during server rendering"
    ],
    "correctIndex": 2,
    "explanation": "Before the app mounts, raw mustaches can flash on screen. v-cloak lets CSS hide the subtree, and Vue removes the attribute when the app takes over.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "What does effectScope.stop() do for effects created inside scope.run()?",
    "options": [
      "It pauses them until the next tick, then resumes automatically",
      "It converts them into plain functions",
      "It freezes their current values into data properties",
      "It stops all those effects and their child scopes from running again"
    ],
    "correctIndex": 3,
    "explanation": "An effect scope groups reactive effects so they can be disposed together. Calling stop() tears down every effect registered while the scope was active.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "What does unref(someRef) return?",
    "options": [
      "The unwrapped value if given a ref, otherwise the argument unchanged",
      "A new ref wrapping the same underlying value",
      "A readonly proxy of the argument",
      "Only ever the DOM element a template ref points to"
    ],
    "correctIndex": 0,
    "explanation": "unref is the programmatic equivalent of template unwrapping. It reads .value for refs and passes plain values through untouched.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "What does toRaw(reactiveProxy) return?",
    "options": [
      "A deep clone with reactivity removed by copying",
      "The original target object behind the proxy",
      "A readonly version of the proxy",
      "A shallow copy whose writes still trigger effects"
    ],
    "correctIndex": 1,
    "explanation": "toRaw retrieves the target object stored behind a reactive proxy. Mutating that raw object bypasses dependency notification entirely.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "Chain A depends on B, and B depends on a ref. The ref changes. What happens before A is next read?",
    "options": [
      "A recomputes immediately during the write, even if never read",
      "B is discarded and A reads the ref directly",
      "B and A are both marked dirty, so reading A recomputes through B",
      "Computed chains are flattened into one plain value"
    ],
    "correctIndex": 2,
    "explanation": "Invalidation propagates through computed dependencies. The ref write dirties B, which dirties A, and the next read of A recomputes the chain.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "In watch(source, (current, previous, onCleanup) => ...), when is the onCleanup callback invoked?",
    "options": [
      "Only when the component unmounts, never on source changes",
      "Immediately after the watcher callback returns",
      "Before the watcher first runs, to reset its state",
      "Before the callback re-runs for a new change, or when the watcher stops"
    ],
    "correctIndex": 3,
    "explanation": "onCleanup registers teardown for the current watcher run, such as aborting a fetch. Vue calls it before the next run and when the watcher is stopped.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "What can an errorCaptured hook do with an error from a descendant?",
    "options": [
      "It receives the error and can return false to stop it propagating further up",
      "It can only log and can never affect propagation",
      "It replaces the error with a successful render result automatically",
      "It is only invoked for errors thrown during SSR streaming"
    ],
    "correctIndex": 0,
    "explanation": "errorCaptured is the component lifecycles error boundary hook. Returning false stops the error from continuing to bubble to ancestors.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "A prop is declared with type [Boolean, String] and passed as an empty static attribute. What value does the child receive?",
    "options": [
      "The empty string, because static attributes are always strings",
      "true, because Boolean appears before String in the type list",
      "undefined, because the value is ambiguous",
      "false, because empty attributes cast to false"
    ],
    "correctIndex": 1,
    "explanation": "Boolean casting of an empty attribute depends on type order. When Boolean precedes String, the empty value casts to true rather than staying an empty string.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "A parent adds @click to a component that does not declare click in its emits. Where does that listener end up?",
    "options": [
      "It is dropped with a development warning",
      "It becomes the childs default slot content",
      "It falls through as a native listener on the child root element",
      "It is converted into a prop named click"
    ],
    "correctIndex": 2,
    "explanation": "Listeners for undeclared events are fallthrough attributes. They attach to the root element, unlike declared emits which the child invokes explicitly.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "In which scope is slot content compiled and evaluated?",
    "options": [
      "Inside the child, using the childs setup bindings",
      "In a global scope shared by parent and child",
      "On the server only, regardless of where it renders",
      "In the parent template scope where the content was written"
    ],
    "correctIndex": 3,
    "explanation": "Slot content is authored by the parent, so its expressions resolve against parent bindings. The child only chooses where the compiled content is placed.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "An intermediate component provides theme=\"blue\" while an ancestor provided theme=\"red\". What does a deep descendant inject?",
    "options": [
      "The nearest ancestors value, \"blue\"",
      "The root ancestors value, \"red\", because roots win",
      "An error, because duplicate keys are ambiguous",
      "An array of both provided values"
    ],
    "correctIndex": 0,
    "explanation": "Injection walks up from the descendant and stops at the closest provider for the key. The intermediate value therefore shadows the ancestors.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Two components each call useCounter() from a composable that creates a ref inside. How do their counters relate?",
    "options": [
      "They share one counter stored on the composable function",
      "Each call creates independent state for that component instance",
      "They share state only if both components are siblings",
      "The second call overwrites the first components state"
    ],
    "correctIndex": 1,
    "explanation": "Reactive state created inside the composable body belongs to that call. Separate calls in separate components therefore produce unrelated refs.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "A radio group has v-model=\"picked\" and each radio has a value. When the second radio is selected, what does picked hold?",
    "options": [
      "The boolean true",
      "The index 1 of the selected radio",
      "The value attribute of the selected radio",
      "An array containing the selected value"
    ],
    "correctIndex": 2,
    "explanation": "A single v-model radio binds the checked radios value, not a boolean. Selecting the second radio assigns its value to picked.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Why use a <template v-if=\"ok\"> wrapper around several elements?",
    "options": [
      "It creates a wrapper div in the DOM around the group",
      "It caches the elements so they never re-render",
      "It defers rendering until the next tick",
      "It groups elements under one condition without adding a DOM element"
    ],
    "correctIndex": 3,
    "explanation": "A template element is invisible in the output DOM. Wrapping children in template v-if applies one condition to the group with no extra node.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "For v-for=\"(value, key, index) in object\", what order do the aliases receive for each entry?",
    "options": [
      "The entry value, then its key, then its index",
      "The entry key, then its value, then its index",
      "The index, then its key, then its value",
      "Only key and value exist; a third alias is an error"
    ],
    "correctIndex": 0,
    "explanation": "Object iteration passes value first, mirroring value-first array order. Key and (for objects) index follow as the second and third aliases.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "What does @keydown.enter.exact=\"save\" require for the handler to run?",
    "options": [
      "Any key press while the Ctrl key is held",
      "The Enter key, with no other system modifier keys pressed",
      "Enter only while a form field has focus lost",
      "A keyup after Enter, never a keydown"
    ],
    "correctIndex": 1,
    "explanation": "The .enter key modifier filters to the Enter key. Adding .exact additionally requires that no system modifiers such as Ctrl are pressed.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "In array syntax for :class, which entries may be mixed together?",
    "options": [
      "Only plain strings; objects must be converted first",
      "Only numbers, which become class indexes",
      "Strings, objects, and nested arrays combined in one list",
      "Nothing but variables already declared as class lists"
    ],
    "correctIndex": 2,
    "explanation": "Class values are normalized recursively. An array can freely mix strings, conditional objects, and nested arrays for different parts of the class list.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "An <option> in a select uses :value=\"{ id: 1 }\" instead of a static value. What does the models selection hold?",
    "options": [
      "The string \"[object Object]\"",
      "The option index 0",
      "A warning and then undefined",
      "The object { id: 1 } itself, preserving its identity"
    ],
    "correctIndex": 3,
    "explanation": "Binding with :value assigns the actual JavaScript value, not its string form. Selecting that option therefore puts the object into the v-model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "What does Teleport render in place when its disabled prop is true?",
    "options": [
      "Its children at their logical location in the parent tree",
      "Nothing at all, the content is suppressed",
      "A copy of the content at both locations",
      "Only the fallback slot content"
    ],
    "correctIndex": 0,
    "explanation": "disabled turns Teleport into a pass-through that keeps children where they would naturally render. Toggling it back moves them to the target again.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "What happens when an async dependency inside Suspense rejects during setup?",
    "options": [
      "Suspense automatically renders its fallback forever",
      "The error propagates to error handling instead of being caught by Suspense itself",
      "The promise is retried silently until it succeeds",
      "Only the fallback slot receives the error message as text"
    ],
    "correctIndex": 1,
    "explanation": "Suspense coordinates pending state but does not catch errors. A failed async dependency surfaces through the normal error handling chain.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "KeepAlive include=\"Home,Settings\" matches cached components by what?",
    "options": [
      "The DOM position of each component in the tree",
      "The order components were first mounted",
      "Component name, from the name option or the SFC filename",
      "Their route paths, from the router table"
    ],
    "correctIndex": 2,
    "explanation": "include and exclude are matched against component names. SFCs get an inferred name from their file, and defineOptions can set one explicitly.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "With <Transition :css=\"false\">, what must JavaScript enter/leave hooks do to complete the transition?",
    "options": [
      "Return the new element so Vue can swap it in",
      "Call done() (or return a promise) when the animation finishes",
      "Dispatch a transitionend DOM event manually",
      "Set the elements opacity through a ref for Vue to notice"
    ],
    "correctIndex": 3,
    "explanation": "css false disables Vue-managed CSS classes. Custom JS hooks then control timing and signal completion by invoking the done callback.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "A custom directive is defined as a plain function: directive(el, binding) { ... }. Which hooks does that function cover?",
    "options": [
      "mounted and updated, as shorthand for both",
      "beforeMount only, on the server",
      "created and destroyed, from Options API naming",
      "Every hook, including unmounted and getSSRProps"
    ],
    "correctIndex": 0,
    "explanation": "A function-valued directive is shorthand that Vue calls on mounted and on updated. Object form is needed for the other lifecycle hooks.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "A mixin defines data as a function returning { count: 0 }. What does each component using the mixin get?",
    "options": [
      "One shared count object across all instances",
      "Its own fresh data object per component instance",
      "A compile-time constant copied into the bundle",
      "A readonly version of the returned object"
    ],
    "correctIndex": 1,
    "explanation": "Mixin data functions run per instance, just like component data functions. Each component therefore receives its own object rather than shared state.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "In the Options API watch option, what arguments does a handler receive when the watched value changes?",
    "options": [
      "Only the component instance, via this",
      "The event object that caused the change",
      "The new value and the previous value, with this bound to the instance",
      "A single array of every value watched so far"
    ],
    "correctIndex": 2,
    "explanation": "Watch handlers mirror the composition watch callback signature. They receive the new value first and the old value second, with this as the instance.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "With Vue 3.5 props destructuring such as const { count } = defineProps([\"count\"]), what stays true when the parent updates count?",
    "options": [
      "Destructuring always breaks reactivity, so props must be used whole",
      "count becomes a plain one-time snapshot in all builds",
      "The compiler throws, because destructuring props is unsupported",
      "The destructured binding stays reactive and updates with the prop"
    ],
    "correctIndex": 3,
    "explanation": "Modern Vue compiles destructured props so they remain reactive references to the props object. A template reading count therefore sees updated values.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "What does <script setup generic=\"T extends { id: number }\"> declare in an SFC?",
    "options": [
      "A generic type parameter for the components props and slots",
      "A global type available to every component in the app",
      "A runtime validator that runs on each prop update",
      "A CSS generic font family for scoped styles"
    ],
    "correctIndex": 0,
    "explanation": "The generic attribute adds type parameters to a script setup component. They can constrain props and emits in TypeScript-aware SFCs.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Since Vue 3.3, what extra source form does toRef accept besides an object and key?",
    "options": [
      "A DOM element reference only",
      "A getter function, creating a read-only linked ref",
      "A JSON string describing the property path",
      "A component instance proxy"
    ],
    "correctIndex": 1,
    "explanation": "toRef can wrap a getter as its source, normalizing it like toValue. The resulting ref updates whenever values read inside the getter change.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "How can code check at runtime whether a value is a readonly proxy?",
    "options": [
      "By calling isProxy on it and comparing strings",
      "By attempting a write and catching the error",
      "With isReadonly(value)",
      "By checking value.__readonly === true"
    ],
    "correctIndex": 2,
    "explanation": "isReadonly returns true for both deep and shallow readonly proxies. It is the supported runtime check rather than inspecting internal flags.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "A watchEffect reads flag.value ? a.value : b.value. After flag flips once, which dependencies does the next run collect?",
    "options": [
      "All refs in the component, regardless of the branch",
      "Only refs read before the flip, forever",
      "None, because branch changes stop tracking",
      "Only the properties actually read in the new run, dropping the unused branch"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect re-tracks dependencies on every run. After the branch switch, only the properties read in the latest execution remain dependencies.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Immediately after toggling a v-if ref, why is the new element missing from a synchronous querySelector?",
    "options": [
      "DOM updates are async and batched, so they flush after the current code",
      "v-if elements are shadow DOM and invisible to queries",
      "The toggle removes the element from the document permanently",
      "querySelector cannot run inside script setup at all"
    ],
    "correctIndex": 0,
    "explanation": "Vue schedules renders asynchronously and batches mutations. Awaiting nextTick lets the flush happen before code reads the updated DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "In Vue Router, what does a scrollBehavior function on the router control?",
    "options": [
      "Whether the page uses smooth scrolling for wheel events",
      "The window scroll position applied on navigation",
      "Lazy loading speed for route chunks",
      "The order route guards run during navigation"
    ],
    "correctIndex": 1,
    "explanation": "scrollBehavior runs on navigation and can return a position for the browser. Apps use it to restore saved positions or scroll to top on new pages.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "What does store.$patch({ count: 5 }) do in Pinia?",
    "options": [
      "Replaces the store definition at runtime",
      "Sends count to the server as a PATCH request",
      "Merges the given state changes into the store state",
      "Resets the store to its initial state"
    ],
    "correctIndex": 2,
    "explanation": "$patch applies partial state (or a mutator function) to the store. It is a mutation helper alongside direct assignment and typed actions.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "What can the Vue Devtools timeline typically record while an app runs in development?",
    "options": [
      "Production errors reported by end users",
      "Network packets between browser and server",
      "Build output from the Vite plugin pipeline",
      "Component events and router navigations in chronological order"
    ],
    "correctIndex": 3,
    "explanation": "The timeline tab lists appframework events over time, including component emits and router activity. Clicking an entry shows its payload for debugging.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vue-router"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "In a Vue Test Utils test, why is await wrapper.trigger(\"click\") commonly awaited before assertions?",
    "options": [
      "Trigger returns a promise that settles after Vue updates flush",
      "Click handlers only run after a fixed one-second delay",
      "Assertions cannot run while the wrapper exists",
      "Trigger mounts the component lazily on first await"
    ],
    "correctIndex": 0,
    "explanation": "Event helpers return promises tied to Vue nextTick. Awaiting them ensures reactive DOM updates have flushed before asserting on rendered output.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "What happens when client hydration produces DOM that differs from the server HTML?",
    "options": [
      "Vue silently keeps the server DOM and ignores the client app",
      "Vue warns about the mismatch and re-renders/replaces the affected content on the client",
      "The server is notified and re-renders the page",
      "Hydration always succeeds because templates are identical"
    ],
    "correctIndex": 1,
    "explanation": "Hydration expects the client virtual DOM to match server output. Mismatches produce warnings and the client corrects the DOM by rendering its own tree.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "What is useFetch designed to handle in Nuxt beyond a plain fetch call?",
    "options": [
      "CSS extraction for server-rendered styles",
      "Compiling server routes into client islands",
      "SSR-aware data fetching with payload caching and reactive refs",
      "Creating Pinia stores from route params"
    ],
    "correctIndex": 2,
    "explanation": "useFetch runs on server and client, stores results in the Nuxt payload, and returns reactive data, pending, and error refs for the page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "What does @vitejs/plugin-vue do in a typical Vite plus Vue setup?",
    "options": [
      "It replaces the Vue runtime with a server renderer",
      "It minifies CSS modules in production builds",
      "It generates route tables from the pages folder",
      "It compiles .vue SFCs and provides hot module replacement for them"
    ],
    "correctIndex": 3,
    "explanation": "The official Vite Vue plugin transforms single-file components into executable modules. During development it also wires SFC-aware HMR updates.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "How does Vue compiler static hoisting help performance?",
    "options": [
      "It lifts vnodes that never change out of the render function so they are created once",
      "It moves all CSS into JavaScript bundles at build time",
      "It hoists event handlers to the window object",
      "It downloads static assets before any JavaScript loads"
    ],
    "correctIndex": 0,
    "explanation": "The compiler detects vnode trees with no dynamic bindings and caches them outside render. Creator work for those static subtrees then happens only once.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "A script setup component renders itself recursively for a tree node. What name must it carry for recursion to resolve?",
    "options": [
      "It must be registered globally on the app",
      "It needs a name, via defineOptions or the SFC filename, matching its tag",
      "Recursion is impossible inside script setup components",
      "It must be wrapped in a Suspense boundary"
    ],
    "correctIndex": 1,
    "explanation": "A component can reference itself by name in its own template. In an SFC the filename supplies that name, or defineOptions sets it explicitly.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "What is a customRef factory useful for creating?",
    "options": [
      "Refs backed by localStorage with automatic serialization",
      "Refs that can only be read on the server",
      "Refs with custom get/set behavior, such as debounced values",
      "Components that render without a DOM element"
    ],
    "correctIndex": 2,
    "explanation": "customRef hands the factory track and trigger functions. Developers use it for effects like debounced inputs where normal ref assignment does not fit.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "A child assigns directly to a declared prop. What does Vue do in development?",
    "options": [
      "It updates the parent state automatically",
      "It converts the prop into local data silently",
      "It blocks the whole render tree until fixed",
      "It warns that props are read-only one-way data, with the local mutation discouraged"
    ],
    "correctIndex": 3,
    "explanation": "Props flow one way from parent to child. Mutating them locally breaks that contract, so Vue warns in development and recommends emitting an event instead.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Inside a v-for, a child renders <slot :item=\"entry\" /> once per iteration. What does the parent content receive?",
    "options": [
      "One slot invocation per iteration, each scoped to that iterations entry",
      "A single invocation with only the last entry",
      "The raw array of entries as plain text",
      "Nothing, slots cannot appear inside v-for scopes"
    ],
    "correctIndex": 0,
    "explanation": "Scoped slot functions run per render position. Each loop iteration invokes the slot content again with that iterations props object.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "What does watch(source, cb, { once: true }) do in Vue 3.4 and later?",
    "options": [
      "Runs cb once per tick at most, batching later changes",
      "Stops the watcher automatically after its first invocation",
      "Disables the watcher until manually restarted",
      "Runs cb only during server rendering"
    ],
    "correctIndex": 1,
    "explanation": "The once option makes a watcher single-shot. After the first callback invocation, Vue stops it so later source changes are ignored.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "For a component freshly cached by KeepAlive, when does onActivated run relative to onMounted?",
    "options": [
      "Instead of onMounted, which never runs for cached components",
      "Only after the component is evicted from the cache",
      "Right after onMounted on first display, and again on every reactivation",
      "Never, because activation is a router-only concept"
    ],
    "correctIndex": 2,
    "explanation": "onActivated accompanies every activation of a KeepAlive child, including its first appearance just after mount. Later returns fire it without remounting.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "A v-for list of child components is reordered, and each child keeps its own local state in the DOM position it moved to. What key strategy prevents that?",
    "options": [
      "Using the array index as key, which pins state by position",
      "Omitting keys so Vue always recreates every child",
      "Keying by a random value regenerated each render",
      "Keying by each items stable unique id so state travels with the item"
    ],
    "correctIndex": 3,
    "explanation": "Identity for reuse follows the key. A stable item id makes Vue move the existing instance with its item, preserving local state at the new position.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "For a <textarea v-model=\"bio\">bio text</textarea>, what does the bound element display?",
    "options": [
      "The v-model value, because inner interpolation in textarea is ignored",
      "Always the literal inner text, because v-model cannot bind it",
      "Both texts concatenated with a space",
      "The placeholder attribute instead of any content"
    ],
    "correctIndex": 0,
    "explanation": "Vue binds textarea value through v-model, so authored inner content does not act as interpolation. The model value is what the field shows.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "With v-model.number, the user types 12px into a text input. What value does .number parsing store?",
    "options": [
      "NaN, because the whole string is not numeric",
      "12, because parseFloat keeps the leading numeric prefix",
      "The untouched string \"12px\"",
      "12000, scaled by the number of trailing characters"
    ],
    "correctIndex": 1,
    "explanation": "The .number modifier uses parseFloat and falls back to the original string only when the result is NaN. parseFloat(\"12px\") therefore stores 12.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "What is rendered when view holds Beta?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Beta\")\n</script>\n<template><component :is=\"view\" /></template>\n```",
    "options": [
      "Alpha",
      "Nothing, dynamic names need imports",
      "The Beta component",
      "The literal text Beta"
    ],
    "correctIndex": 2,
    "explanation": "The is attribute selects the component registered under the name Beta. Rendering the dynamic component therefore shows Beta content.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "What attributes does the anchor render with?\n\n```\n<script setup>\nconst attr = \"href\"\nconst url = \"/docs\"\n</script>\n<template><a v-bind:[attr]=\"url\">Docs</a></template>\n```",
    "options": [
      "attr=\"href\" and url=\"/docs\"",
      "href=\"[attr]\"",
      "No attributes, dynamic arguments need methods",
      "href=\"/docs\""
    ],
    "correctIndex": 3,
    "explanation": "The bracketed argument evaluates attr to the string href. The href attribute is then bound to url, giving href=\"/docs\".",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Before the app mounts, what does a visitor see from <p v-cloak>{{ msg }}</p> when CSS sets [v-cloak] { display: none }?",
    "options": [
      "Nothing, the paragraph is hidden by the cloak CSS",
      "The raw mustache text {{ msg }}",
      "msg with no styling",
      "An empty paragraph outline"
    ],
    "correctIndex": 0,
    "explanation": "The display none rule applies while v-cloak is present before mount. Vue removes the attribute after mounting, revealing the rendered paragraph.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "What is logged after scope.stop() and n.value = 2?\n\n```\n<script setup>\nimport { ref, watchEffect, effectScope } from \"vue\"\nconst n = ref(0)\nconst scope = effectScope()\nscope.run(() => watchEffect(() => console.log(n.value)))\nscope.stop()\nn.value = 2\n</script>\n```",
    "options": [
      "0 then 2",
      "0 only",
      "2 only",
      "Nothing at all"
    ],
    "correctIndex": 1,
    "explanation": "The effect logged 0 during its initial run inside the scope. Stopping the scope tears it down, so the later change to 2 logs nothing.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "What is logged?\n\n```\n<script setup>\nimport { ref, unref } from \"vue\"\nconst n = ref(7)\nconsole.log(unref(n))\n</script>\n```",
    "options": [
      "A ref object representation",
      "undefined",
      "7",
      "An error about private .value access"
    ],
    "correctIndex": 2,
    "explanation": "unref reads .value when its argument is a ref. Logging it therefore prints the underlying number 7.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "What is rendered after the raw mutation?\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconst raw = toRaw(s)\nraw.n = 5\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "5, because raw and proxy share storage and update",
      "undefined, because raw objects cannot render",
      "NaN, because the proxy loses its target",
      "1 in a cached render, because the raw write triggered no effect"
    ],
    "correctIndex": 3,
    "explanation": "The raw object and proxy share the same data, but only proxy writes notify effects. No update is scheduled, so the rendered paragraph still shows the previous 1 until something reactive changes.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(3)\nconst doubled = computed(() => base.value * 2)\nconst quadrupled = computed(() => doubled.value * 2)\n</script>\n<template><p>{{ quadrupled }}</p></template>\n```",
    "options": [
      "12",
      "6",
      "3",
      "24"
    ],
    "correctIndex": 0,
    "explanation": "The chain computes base times two, then that result times two again. With base 3, quadrupled renders 12.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "What is logged in order?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v, _old, onCleanup) => { onCleanup(() => console.log(\"clean\")); console.log(\"run\" + v) })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "run1, run2, clean",
      "run1, clean, run2",
      "clean, run1, run2",
      "run2 only"
    ],
    "correctIndex": 1,
    "explanation": "The first change runs the callback and registers its cleanup. Before the second run, Vue invokes that cleanup, so run1 is followed by clean then run2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Child throws in mounted. Parent errorCaptured logs \"parent\" and returns false; grandparent errorCaptured would log \"grand\". What is logged?",
    "options": [
      "grand only",
      "parent and grand",
      "parent only",
      "Nothing, errors in mounted are swallowed"
    ],
    "correctIndex": 2,
    "explanation": "Returning false from errorCaptured stops propagation. The parent logs and handles the error, so the grandparent hook is not called.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "A child declares flag with type [Boolean, String]. The parent writes <Child flag />. What does the child render for flag?",
    "options": [
      "\"\"",
      "undefined",
      "false",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "An empty attribute is boolean-cast when Boolean comes before String in the type declaration. flag therefore receives true.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "Child root is a <button>Hi</button> and declares no emits. The parent puts @click=\"n++\" on Child with n at 0. After clicking, what renders?",
    "options": [
      "1",
      "0",
      "undefined",
      "The click handler becomes a prop instead"
    ],
    "correctIndex": 0,
    "explanation": "click is not a declared emit, so the listener falls through to the child root button. Clicking it runs the parent handler and increments n to 1.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Parent has label = \"P\", child has its own label = \"C\", and the parent slot content is {{ label }}. What is rendered in the slot?",
    "options": [
      "C, because slot content uses child scope",
      "P, because slot content compiles in parent scope",
      "PC, both bindings merged",
      "undefined, because label is not a slot prop"
    ],
    "correctIndex": 1,
    "explanation": "Slot content is compiled where it is written. The mustache reads the parents label binding, rendering P regardless of child state.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "Root provides theme \"red\", a middle component provides theme \"blue\", and a leaf injects theme. What does the leaf render?",
    "options": [
      "\"red\"",
      "An ambiguous-provider error",
      "\"blue\"",
      "Both values joined"
    ],
    "correctIndex": 2,
    "explanation": "Injection resolves to the nearest ancestor provider. The middle components blue shadows the roots red for descendants below it.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Components A and B each call useCounter(), which creates its own ref. A increments once. What do A and B render?",
    "options": [
      "A renders 1 and B renders 1",
      "A renders 0 and B renders 1",
      "A renders 1 and B renders 0",
      "Both render undefined"
    ],
    "correctIndex": 2,
    "explanation": "Each composable call creates fresh reactive state scoped to that call. Incrementing As counter leaves Bs counter at its initial 0.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "What is rendered for picked when the radio with value \"b\" is the checked one?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref(\"b\")\n</script>\n<template><label><input type=\"radio\" value=\"a\" v-model=\"picked\"> A</label><label><input type=\"radio\" value=\"b\" v-model=\"picked\"> B</label><p>{{ picked }}</p></template>\n```",
    "options": [
      "b",
      "true",
      "1",
      "[\"b\"]"
    ],
    "correctIndex": 0,
    "explanation": "A radio group binds the checked radios value rather than a boolean. picked therefore renders b.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "What is rendered when ok is true?\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><template v-if=\"ok\"><span>A</span><span>B</span></template></template>\n```",
    "options": [
      "Only A",
      "A and B with no wrapper element",
      "A template element containing both",
      "Nothing, template v-if needs a key"
    ],
    "correctIndex": 1,
    "explanation": "Template v-if groups the spans under one condition without creating a DOM wrapper. Both spans render in place.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "What text is rendered?\n\n```\n<script setup>\n</script>\n<template><span v-for=\"(v, k) in { a: 1, b: 2 }\" :key=\"k\">{{ k }}={{ v }} </span></template>\n```",
    "options": [
      "1=a 2=b ",
      "a b ",
      "a=1 b=2 ",
      "b=2 a=1 "
    ],
    "correctIndex": 2,
    "explanation": "Object iteration aliases value first and key second. Each entry therefore renders its key followed by its value in insertion order.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "The user presses Ctrl+Enter in the input. What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input @keydown.enter.exact=\"n++\"><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "Enter is ignored entirely",
      "0, because .exact rejects the extra Ctrl modifier"
    ],
    "correctIndex": 3,
    "explanation": "The .exact modifier requires no system keys to be pressed alongside Enter. Ctrl+Enter therefore does not run the handler.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "What class attribute is rendered?\n\n```\n<script setup>\n</script>\n<template><div :class=\"[\"base\", { on: true }, { off: false }]\">x</div></template>\n```",
    "options": [
      "base on",
      "base on off",
      "on",
      "base [object Object]"
    ],
    "correctIndex": 0,
    "explanation": "Array entries are normalized together: the string is always included and each object adds keys with truthy values. off is false, so the class is base on.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Options use :value with objects { id: 1 } and { id: 2 }, and picked starts as the second object. What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref({ id: 2 })\n</script>\n<template><select v-model=\"picked\"><option :value=\"{ id: 1 }\">One</option><option :value=\"{ id: 2 }\">Two</option></select><p>{{ picked.id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "\"[object Object]\""
    ],
    "correctIndex": 1,
    "explanation": "Object option values are matched by identity in the model. picked.id therefore renders 2 for the selected second option.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Where does the span appear in the DOM when disabled is true?\n\n```\n<script setup>\n</script>\n<template><div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div></template>\n```",
    "options": [
      "Appended to body",
      "Removed from the DOM entirely",
      "Inside the div at its logical location",
      "Duplicated in both places"
    ],
    "correctIndex": 2,
    "explanation": "A disabled Teleport renders its children in place. The span therefore stays inside the surrounding div instead of moving to body.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "An async child under Suspense throws during setup, and an ancestor errorCaptured logs \"caught\". What is shown instead of the fallback?",
    "options": [
      "The fallback slot forever",
      "The child rendered with empty data",
      "A blank Suspense boundary",
      "The error handling path runs, with \"caught\" logged by the ancestor"
    ],
    "correctIndex": 3,
    "explanation": "Suspense handles pending state, not failures. The rejection propagates to error handling, where the ancestors errorCaptured hook runs.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "With <KeepAlive include=\"Alpha\">, Alpha sets local text, the user switches to Beta and back. What happens to Alphas text?",
    "options": [
      "It is preserved, because Alpha was cached",
      "It resets, because Beta replaced it",
      "It becomes undefined",
      "It is copied into Beta"
    ],
    "correctIndex": 0,
    "explanation": "include matches Alpha by name, so KeepAlive caches its instance. Returning to Alpha reactivates it with its preserved local text.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "With :css=\"false\" and a leave hook that has not called done yet, what happens to the leaving element?",
    "options": [
      "It is removed immediately anyway",
      "It stays until the hook calls done()",
      "It toggles back to entering",
      "Vue waits one tick then removes it"
    ],
    "correctIndex": 1,
    "explanation": "With CSS transitions disabled, removal timing belongs to the hooks. Vue leaves the element in place until done() signals the leave finished.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "After n changes from 0 to 1, what does the directive log?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\nconst vLog = (el, binding) => console.log(\"updated \" + binding.value)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
    "options": [
      "\"updated 0\" only",
      "Nothing, function directives never run after mount",
      "\"updated 1\"",
      "\"mounted 1\""
    ],
    "correctIndex": 2,
    "explanation": "A function-valued directive is invoked on mounted and updated. The update after n becomes 1 therefore logs updated 1.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "watchers"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script>\nconst mixin = { methods: { label() { return \"from mixin\" } } }\nexport default {\n  mixins: [mixin],\n  template: \"{{ label() }}\"\n}\n</script>\n```",
    "options": [
      "undefined",
      "An error, mixins cannot add methods",
      "\"component\"",
      "\"from mixin\""
    ],
    "correctIndex": 3,
    "explanation": "Options from mixins merge into the component, including methods the component does not override. label() therefore returns the mixins string.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "What is logged when n changes from 2 to 5?\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  watch: { n(now, before) { console.log(now, before, this.n) } }\n}\n</script>\n```",
    "options": [
      "5 2 5",
      "2 5 2",
      "5 5 5",
      "Nothing, watch handlers get no this"
    ],
    "correctIndex": 0,
    "explanation": "Options watch handlers receive new and old values, with this bound to the instance. After the change they log 5, 2, and the current this.n of 5.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "The parent changes count from 3 to 8. What does the child render?\n\n```\n<script setup>\nconst { count } = defineProps([\"count\"])\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "3, frozen at destructure time",
      "8, because destructured props stay reactive",
      "undefined",
      "A warning and no output"
    ],
    "correctIndex": 1,
    "explanation": "In current Vue builds, destructured props are compiled to reactive accesses. The child template therefore re-renders with the new count 8.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "An SFC with <style module> defines .title { color: red; }. What does :class=\"$style.title\" put on the element?",
    "options": [
      "The literal string title",
      "No class, modules need global registration",
      "A generated hashed class name for title",
      "The selector text \".title\""
    ],
    "correctIndex": 2,
    "explanation": "CSS module processing rewrites class names to avoid collisions. $style.title provides the generated name corresponding to the authored title class.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "What is rendered after source.value increments once?\n\n```\n<script setup>\nimport { ref, toRef } from \"vue\"\nconst source = ref(2)\nconst doubled = toRef(() => source.value * 2)\nsource.value++\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "undefined",
      "2",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "toRef with a getter creates a linked read-only ref. After source becomes 3, doubled recomputes to 6.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "What is logged?\n\n```\n<script setup>\nimport { readonly, isReadonly } from \"vue\"\nconst ro = readonly({ n: 1 })\nconsole.log(isReadonly(ro), isReadonly({ n: 1 }))\n</script>\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "isReadonly detects readonly proxies specifically. The wrapped object reports true while the plain object reports false.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "flag flips to false, then a changes, then b changes. What does the effect log after the flip?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst flag = ref(true)\nconst a = ref(0)\nconst b = ref(0)\nwatchEffect(() => console.log(flag.value ? a.value : b.value))\nflag.value = false\na.value = 1\nb.value = 1\n</script>\n```",
    "options": [
      "Two logs, for a then b",
      "Only the b change logs 1, because a is no longer read",
      "Nothing after the flip",
      "An error about conditional dependencies"
    ],
    "correctIndex": 1,
    "explanation": "Each run re-collects dependencies from what it actually reads. Once flag is false the effect reads b instead of a, so changing a no longer triggers it.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "What is logged after one click?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst show = ref(false)\nasync function go() { show.value = true; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p v-if=\"show\">New</p></div></template>\n```",
    "options": [
      "null",
      "An error, the element is not in the DOM yet",
      "\"New\", because nextTick awaited the flush",
      "undefined, always"
    ],
    "correctIndex": 2,
    "explanation": "Toggling show schedules a render that flushes asynchronously. Awaiting nextTick resumes after the flush, so the query finds the new paragraph.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "With scrollBehavior returning { top: 0 } on the router, what happens on navigation to a new page?",
    "options": [
      "The route change is delayed by one tick",
      "The previous page stays scrolled in place",
      "A new history entry is blocked",
      "The window scrolls to the top for the new page"
    ],
    "correctIndex": 3,
    "explanation": "scrollBehavior decides the scroll position for each navigation. Returning top 0 resets the window to the top when the new route renders.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "What does the store render after $patch?\n\n```\n<script setup>\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nstore.$patch({ count: 5 })\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "5",
      "The previous count unchanged",
      "undefined, $patch needs a function",
      "A PATCH request result object"
    ],
    "correctIndex": 0,
    "explanation": "$patch merges the partial state object into the store. count therefore becomes 5 and the template renders the new value.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "A developer clicks a component event in the Devtools timeline. What extra information is shown?",
    "options": [
      "The production bundle size for that event",
      "The payload that event was emitted with",
      "The server response headers",
      "Nothing, timeline entries are labels only"
    ],
    "correctIndex": 1,
    "explanation": "Timeline entries expand to the details recorded for the event. For component emits that includes the payload arguments, which helps trace data flow.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "What does this test assert?\n\n```\nimport { mount } from \"@vue/test-utils\"\nimport { ref } from \"vue\"\ntest(\"increments\", async () => {\n  const w = mount({ setup() { const n = ref(0); return { n } }, template: \"<button @click=\\\"n++\\\">{{ n }}</button>\" })\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
    "options": [
      "The button text stays at 0 until remount",
      "The test finds no button element",
      "That the rendered text became \"1\" after the update flushed",
      "That trigger throws for native clicks"
    ],
    "correctIndex": 2,
    "explanation": "trigger returns a promise resolving after Vue flushes updates. Awaiting it lets the increment render, so the assertion reads text 1.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Server HTML renders a timestamp different from what the client would render at hydration. What does Vue do?",
    "options": [
      "It keeps the server text silently forever",
      "It re-fetches the server page",
      "It converts the page to CSR by reloading",
      "It warns about the hydration mismatch and updates the DOM to the client render"
    ],
    "correctIndex": 3,
    "explanation": "Hydration compares the client tree with the server DOM. A mismatch is reported in development and the client DOM is corrected to its rendered output.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "A Nuxt page uses useFetch for its title on the server. What happens when the client hydrates that page?",
    "options": [
      "useFetch reuses the serialized payload data instead of refetching",
      "The client throws away the server HTML",
      "useFetch runs only on the client after hydration",
      "The title is fetched again from every route change"
    ],
    "correctIndex": 0,
    "explanation": "useFetch stores server results in the payload embedded in the page. Hydrated pages therefore reuse that data without a duplicate request.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "During Vite development, a developer edits the template of an open SFC. What does HMR via the Vue plugin do?",
    "options": [
      "Restarts the dev server from scratch",
      "Updates just that component in the browser without a full reload",
      "Rebuilds the whole production bundle",
      "Only applies changes after a manual refresh"
    ],
    "correctIndex": 1,
    "explanation": "The Vue Vite plugin tracks SFC modules for hot updates. Editing a template hot-patches the running page instead of reloading it fully.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "A page re-renders many times while a fully static header block never changes. With static hoisting, what happens to that block?",
    "options": [
      "It is re-created from scratch on each render",
      "It is moved into a web worker",
      "Its vnode is created once and reused across renders",
      "It becomes server-rendered only"
    ],
    "correctIndex": 2,
    "explanation": "The compiler hoists static vnode creation out of the render function. Later renders reuse the cached vnode instead of rebuilding that subtree.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "A recursive TreeNode renders its children with itself, named via its SFC filename. For node a with child b, what text renders?",
    "options": [
      "Only a, recursion stops at one level",
      "An infinite loop error",
      "Undefined, self-reference needs a global registration",
      "a followed by b, nested by recursion"
    ],
    "correctIndex": 3,
    "explanation": "The component resolves its own name in its template and renders once per node. Node a therefore shows itself followed by its child b.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "A customRef setter uses setTimeout before assigning and calling trigger. Typing two quick values ends with the last one after the delay. What renders eventually?",
    "options": [
      "The last typed value, after the delayed trigger",
      "The first typed value only",
      "Nothing, customRef cannot be used in templates",
      "undefined until the component remounts"
    ],
    "correctIndex": 0,
    "explanation": "The custom setter postpones both storing and triggering. Only when the timer fires does trigger notify effects, rendering the final settled value.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "A child declares disabled as Boolean. The parent writes <Child disabled />. What does {{ disabled }} render in the child?",
    "options": [
      "\"\"",
      "true",
      "false",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "A bare boolean-prop attribute is cast to true. The child therefore receives and renders true for disabled.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "What is rendered?\n\n```\n<script setup>\nconst items = [1, 2]\n</script>\n<template><List v-for=\"item in items\" :key=\"item\" v-slot=\"p\">{{ p.item }}</List></template>\n```",
    "options": [
      "Only 2, the last slot invocation wins",
      "undefined for both slots",
      "1 then 2, one scoped slot per List",
      "The whole items array twice"
    ],
    "correctIndex": 2,
    "explanation": "Each List instance renders its scoped slot with its own item prop. The two iterations therefore render 1 then 2.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "What is logged in total?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v), { once: true })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "1 and 2",
      "2 only",
      "An error, once is not a watch option",
      "1 only"
    ],
    "correctIndex": 3,
    "explanation": "With once true the watcher stops after its first invocation. Changing n to 1 logs 1, and the later change to 2 is ignored.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "For a KeepAlive child appearing for the first time, in what order do these hooks log?\n\n```\n<script setup>\nimport { onMounted, onActivated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonActivated(() => console.log(\"activated\"))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "mounted, activated",
      "activated, mounted",
      "activated only",
      "mounted only"
    ],
    "correctIndex": 0,
    "explanation": "A freshly cached component mounts first, then activates for display. Only later reactivations log activated without a new mounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Items [A, B] with stable id keys are reversed, and A had local counter state 3. Where is that state after the reversal?",
    "options": [
      "Lost, because reordering resets components",
      "With item A at its new position, because the key follows the item",
      "Pinned to the first position regardless of item",
      "Copied to both A and B"
    ],
    "correctIndex": 1,
    "explanation": "Reuse is matched by key, so the instance carrying state moves with its item. After reversal, As counter state travels with A.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "What does the textarea display?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst bio = ref(\"from model\")\n</script>\n<template><textarea v-model=\"bio\">inner text</textarea></template>\n```",
    "options": [
      "\"inner text\"",
      "Both texts joined",
      "\"from model\"",
      "An empty field"
    ],
    "correctIndex": 2,
    "explanation": "v-model binds the textarea value from the model, overriding authored inner content. The field therefore displays from model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "The user runs / types 12px into this input, modeled with v-model.number. What is rendered?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(\"\")\n</script>\n<template><input v-model.number=\"n\"><p>{{ n }}</p></template>\n```",
    "options": [
      "\"12px\"",
      "NaN",
      "An empty paragraph",
      "12"
    ],
    "correctIndex": 3,
    "explanation": "The .number modifier parses with parseFloat, which reads the leading numeric prefix. Typing 12px therefore stores and renders 12.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  }
];
