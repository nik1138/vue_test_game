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
},
{
  "id": 501,
  "type": "theoretical",
  "question": "In a template, which tag resolves a component imported as `UserCard` in an SFC?",
  "options": [
    "<UserCard /> or <user-card />",
    "<usercard> only, lowercase with no hyphen",
    "<user_card />",
    "<div data-component=\"UserCard\">"
  ],
  "correctIndex": 0,
  "explanation": "Vue resolves PascalCase and kebab-case names to the same imported component, so both spellings work while a plain lowercase word is treated as a native element.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components"
  ]
},
{
  "id": 502,
  "type": "theoretical",
  "question": "Why does `<input>` count as a native element rather than a component in a template?",
  "options": [
    "Because inputs cannot have events",
    "Because it is lowercase with no hyphen and not registered",
    "Because components must be written in TypeScript",
    "Because the browser forbids child tags on it"
  ],
  "correctIndex": 1,
  "explanation": "Resolution looks for a registered or imported binding whose PascalCase/kebab form matches; an ordinary lowercase tag falls back to a native HTML element.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "templates"
  ]
},
{
  "id": 503,
  "type": "theoretical",
  "question": "What does `defineOptions({ name: \"UserCard\" })` change in `<script setup>`?",
  "options": [
    "It registers the component globally",
    "It styles the component root",
    "It gives the SFC an explicit component name for devtools, recursion and KeepAlive matching",
    "It makes all props required"
  ],
  "correctIndex": 2,
  "explanation": "The name option sets the component name used by Vue Devtools, KeepAlive include/exclude and recursive resolution, without changing rendering.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "sfc"
  ]
},
{
  "id": 504,
  "type": "theoretical",
  "question": "Two instances of the same component are mounted. How is their local state related by default?",
  "options": [
    "They share one data object",
    "They share state only when given the same key",
    "The second instance copies the first after mount",
    "Each instance gets its own state because data/setup runs per instance"
  ],
  "correctIndex": 3,
  "explanation": "Each component instance runs its own setup/data, so mutable local state is isolated unless the parent deliberately shares a reactive object.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "reactivity"
  ]
},
{
  "id": 505,
  "type": "theoretical",
  "question": "In `<component :is=\"current\" />`, what does the `is` binding control?",
  "options": [
    "The component definition to render dynamically",
    "Whether the component is visible",
    "The element key for list diffing only",
    "The CSS display mode"
  ],
  "correctIndex": 0,
  "explanation": "The `is` prop selects which component (name, definition or native tag) the dynamic component renders, letting one placeholder swap component types.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components"
  ]
},
{
  "id": 506,
  "type": "theoretical",
  "question": "Why can SFC templates use self-closing tags like `<Child />` even for components with children in DOM templates?",
  "options": [
    "Self-closing is always parsed as void in HTML strings",
    "In SFCs the template is precompiled, so self-closing component tags are allowed",
    "Vue ignores a closing tag so any tag may self-close",
    "Only native elements may self-close"
  ],
  "correctIndex": 1,
  "explanation": "Precompiled SFC templates are not subject to HTML void-element parsing, so `<Child />` is safe; in-DOM templates should use an explicit closing tag.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "sfc"
  ]
},
{
  "id": 507,
  "type": "theoretical",
  "question": "A parent passes `class=\"wide\"` to a multi-root child. Where does the class go?",
  "options": [
    "It is dropped with a warning",
    "It is applied to every root element",
    "It is applied to all root elements by inheritance",
    "It becomes a prop automatically"
  ],
  "correctIndex": 2,
  "explanation": "Fallthrough attributes are inherited by all fragment roots of a multi-root component, unlike a single-root component where there is one clear target.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "props"
  ]
},
{
  "id": 508,
  "type": "theoretical",
  "question": "What happens to a listener like `@click` on a component that does not declare it in emits?",
  "options": [
    "It is discarded",
    "Vue always errors in production",
    "It becomes a prop named click",
    "It falls through to the root element as a native listener"
  ],
  "correctIndex": 3,
  "explanation": "Undeclared listeners fall through to the root element because emits only reserve their names from fallthrough when declared.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "emits"
  ]
},
{
  "id": 509,
  "type": "theoretical",
  "question": "Why is PascalCase recommended for component tags in SFCs?",
  "options": [
    "HTML lowercases tag names in precompiled templates, so PascalCase stays unambiguous",
    "Vue rejects kebab-case in SFCs",
    "Browsers require uppercase custom elements",
    "PascalCase enables CSS scoping"
  ],
  "correctIndex": 0,
  "explanation": "Precompiled templates preserve case, so PascalCase clearly marks a component and avoids confusion with native or unknown lowercase elements.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "sfc"
  ]
},
{
  "id": 510,
  "type": "theoretical",
  "question": "What is the role of a component's `name` when matching KeepAlive include/exclude?",
  "options": [
    "It must equal the file path",
    "It is matched against the component name, which may come from defineOptions or the SFC filename",
    "It is matched against the first CSS class",
    "It only matters in production builds"
  ],
  "correctIndex": 1,
  "explanation": "KeepAlive matches names, so an explicit or inferred component name determines whether an instance is cached or excluded.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "keep-alive"
  ]
},
{
  "id": 511,
  "type": "theoretical",
  "question": "What is a JavaScript expression allowed to be inside `{{ ... }}` in a template?",
  "options": [
    "Any statement, including `if`",
    "Only a reactive ref name",
    "A single expression, optionally calling functions or using a ternary",
    "Only string literals"
  ],
  "correctIndex": 2,
  "explanation": "Mustache content must be one expression because it is evaluated to a value; statements such as `if` cannot produce that value directly.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 512,
  "type": "theoretical",
  "question": "Where can `v-html` safely be used given its XSS risk?",
  "options": [
    "Anywhere user input is shown",
    "It automatically escapes scripts",
    "Only inside a <script> tag",
    "Only with trusted or sanitized HTML, because it inserts raw markup"
  ],
  "correctIndex": 3,
  "explanation": "v-html parses the string as HTML rather than text, so untrusted input becomes markup and can execute injected content unless sanitized.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 513,
  "type": "theoretical",
  "question": "What does `v-text` do differently from `{{ value }}`?",
  "options": [
    "It sets textContent, replacing any child content",
    "It renders HTML",
    "It evaluates the attribute name",
    "It only works on <input> elements"
  ],
  "correctIndex": 0,
  "explanation": "v-text assigns textContent, so markup in the value stays literal and existing children are replaced by the single text value.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 514,
  "type": "theoretical",
  "question": "Can `{{ ... }}` interpolation be used for an attribute value?",
  "options": [
    "Yes, anywhere an attribute appears",
    "No, attributes need `v-bind` because mustaches are text-only",
    "Only for class attributes",
    "Only when the attribute is dynamic already"
  ],
  "correctIndex": 1,
  "explanation": "Mustaches only work in text nodes; attribute values must use `:attr=\"expr\"` so Vue can set the attribute as a binding.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 515,
  "type": "theoretical",
  "question": "What happens if a template expression throws during render?",
  "options": [
    "Vue silently renders empty text",
    "Vue retries with server rendering",
    "The error propagates to error handling and rendering fails for that subtree",
    "Only a warning is shown in production"
  ],
  "correctIndex": 2,
  "explanation": "Template expressions are plain JavaScript evaluated during render, so an exception follows normal error propagation to app/errorCaptured handlers.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 516,
  "type": "theoretical",
  "question": "What does the shorthand `:title=\"msg\"` compile to?",
  "options": [
    "A slot named title",
    "`v-on:title=\"msg\"`",
    "An attribute literally named `:title`",
    "`v-bind:title=\"msg\"`"
  ],
  "correctIndex": 3,
  "explanation": "The colon is shorthand for v-bind, so the expression value is bound to the title attribute rather than written as static text.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates",
    "directives"
  ]
},
{
  "id": 517,
  "type": "theoretical",
  "question": "What does the shorthand `@click=\"save\"` compile to?",
  "options": [
    "`v-on:click=\"save\"`",
    "`v-bind:click=\"save\"`",
    "A dynamic class named click",
    "`v-if:click=\"save\"`"
  ],
  "correctIndex": 0,
  "explanation": "The @ prefix is shorthand for v-on, attaching save as the click event handler.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates",
    "event-handling"
  ]
},
{
  "id": 518,
  "type": "theoretical",
  "question": "Why do template expressions have access to top-level setup bindings without a prefix?",
  "options": [
    "Templates run in global scope",
    "The template is compiled inside setup scope",
    "Vue copies them into window",
    "`<script setup>` exposes top-level bindings to its own template automatically"
  ],
  "correctIndex": 1,
  "explanation": "The SFC compiler exposes setup top-level bindings to the template scope, so refs and functions can be referenced directly by name.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates",
    "composition-api"
  ]
},
{
  "id": 519,
  "type": "theoretical",
  "question": "Which is NOT valid as a template expression?",
  "options": [
    "`count + 1`",
    "`user.name.toUpperCase()`",
    "`count++` as a statement block",
    "`ok ? \"yes\" : \"no\"`"
  ],
  "correctIndex": 2,
  "explanation": "Assignments with ++ can appear but a statement block cannot yield the single value an interpolation needs; expressions evaluate to one result.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 520,
  "type": "theoretical",
  "question": "How does Vue handle a `null` or `undefined` value in `{{ value }}`?",
  "options": [
    "It prints the word \"undefined\"",
    "It renders the previous value",
    "It throws a render error",
    "It renders nothing (empty text)"
  ],
  "correctIndex": 3,
  "explanation": "Nullish interpolated values are normalized to empty text, so an absent optional value leaves a blank text node.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 521,
  "type": "theoretical",
  "question": "What is a directive in Vue templates?",
  "options": [
    "A special attribute prefixed with `v-` that applies reactive behavior when its value changes",
    "A CSS selector",
    "A lifecycle hook",
    "A type of component prop"
  ],
  "correctIndex": 0,
  "explanation": "Directives react to their bound expression and DOM element, applying behavior such as binding, conditional rendering or a custom effect.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives"
  ]
},
{
  "id": 522,
  "type": "theoretical",
  "question": "What does `v-bind` do when its value is `false` for a boolean attribute such as `disabled`?",
  "options": [
    "It sets disabled=\"false\" which still disables",
    "It removes/omits the attribute",
    "It sets the attribute to the string \"false\"",
    "It collects the attribute on the parent"
  ],
  "correctIndex": 1,
  "explanation": "Boolean attribute bindings are omitted when false so the element is not disabled merely by the attribute's presence.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives"
  ]
},
{
  "id": 523,
  "type": "theoretical",
  "question": "What does the value of `v-on` receive when used with modifiers like `.prevent`?",
  "options": [
    "Only an inline statement string",
    "A boolean flag",
    "An event handler function with modifier behavior applied",
    "A slot"
  ],
  "correctIndex": 2,
  "explanation": "v-on wraps the handler so modifiers such as preventDefault or stopPropagation run around the supplied handler/expression.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "event-handling"
  ]
},
{
  "id": 524,
  "type": "theoretical",
  "question": "What is the difference between `v-if` and `v-show` at the DOM level?",
  "options": [
    "v-if toggles display; v-show removes",
    "Neither affects the DOM",
    "Both remove the element",
    "v-if creates/removes the element; v-show toggles display:none"
  ],
  "correctIndex": 3,
  "explanation": "v-if is structural and destroys/recreates DOM, while v-show always renders and only changes the display style.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "v-if"
  ]
},
{
  "id": 525,
  "type": "theoretical",
  "question": "What does `v-for` do to its host element?",
  "options": [
    "Repeats the element (or its subtree) once per item/source entry",
    "Renders it once with a list prop",
    "Hides it when the list is empty",
    "Sorts the DOM alphabetically"
  ],
  "correctIndex": 0,
  "explanation": "v-for renders one copy of the element per iterated value, which is why a key identity matters when items move.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "v-for"
  ]
},
{
  "id": 526,
  "type": "theoretical",
  "question": "What does `v-model` provide on a form element?",
  "options": [
    "One-way outer-to-inner binding only",
    "Only two-way binding by default (value/input plus modifiers)",
    "Automatic form submission",
    "A slot for validation messages"
  ],
  "correctIndex": 1,
  "explanation": "v-model keeps the input value and model state synchronized via the element's value and input event, with modifiers altering trimming/parsing/timing.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "forms"
  ]
},
{
  "id": 527,
  "type": "theoretical",
  "question": "What is `v-else` allowed to depend on?",
  "options": [
    "Any preceding element anywhere",
    "A computed property only",
    "An immediately preceding v-if/v-else-if sibling",
    "The parent component's name"
  ],
  "correctIndex": 2,
  "explanation": "v-else is part of a sibling chain, so whitespace/comments aside it must directly follow the conditional branch it negates.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "v-if"
  ]
},
{
  "id": 528,
  "type": "theoretical",
  "question": "What does the `v-once` directive guarantee?",
  "options": [
    "Element updates once more, then freezes forever",
    "It runs once per second",
    "It mounts only on the server",
    "The subtree renders once and skips future updates"
  ],
  "correctIndex": 3,
  "explanation": "v-once caches the rendered subtree, so later reactive changes do not re-render that part of the template.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "performance"
  ]
},
{
  "id": 529,
  "type": "theoretical",
  "question": "What does `v-pre` do to an element and its children?",
  "options": [
    "Skips compilation, leaving mustaches and directives as literal text",
    "Pre-renders them on the server",
    "Prevents event handlers only",
    "Hides the element until mount"
  ],
  "correctIndex": 0,
  "explanation": "v-pre opts out of template compilation for that subtree, which is useful for documenting Vue syntax itself.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "templates"
  ]
},
{
  "id": 530,
  "type": "theoretical",
  "question": "When does Vue remove `v-cloak` from an element?",
  "options": [
    "After the first click",
    "When the component mounts and takes over the DOM",
    "Never; CSS must remove it",
    "On the server during renderToString"
  ],
  "correctIndex": 1,
  "explanation": "The attribute exists to hide uncompiled markup before mount; Vue removes it once the app has mounted on that element.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "lifecycle"
  ]
},
{
  "id": 531,
  "type": "theoretical",
  "question": "What registers a dependency during a reactive effect run?",
  "options": [
    "Writing to a property",
    "Calling a function named track",
    "Reading a tracked reactive property (get trap)",
    "Mounting a component"
  ],
  "correctIndex": 2,
  "explanation": "Vue 3 proxies record reads in the get trap, linking the active effect to that property so later writes can re-run it.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 532,
  "type": "theoretical",
  "question": "What triggers dependent effects when reactive state changes?",
  "options": [
    "Reading the property again",
    "A polling timer",
    "Rebuilding the whole app",
    "The set trap notifying subscribed effects"
  ],
  "correctIndex": 3,
  "explanation": "Writes through the proxy set trap notify tracked effects, which are queued or run synchronously depending on flush timing.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 533,
  "type": "theoretical",
  "question": "Why does destructuring `const { n } = reactiveObj` lose reactivity in plain script?",
  "options": [
    "The destructured value is a detached plain value, not a proxy read",
    "reactive objects cannot be destructured",
    "Vue forbids destructuring",
    "It only loses the first property"
  ],
  "correctIndex": 0,
  "explanation": "Reactivity is property access on the proxy; copying a value out severs the connection unless toRefs/toRef creates refs.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "toRefs"
  ]
},
{
  "id": 534,
  "type": "theoretical",
  "question": "What does `toRaw(proxy)` return?",
  "options": [
    "A deep clone",
    "The original target object behind the proxy",
    "A readonly copy",
    "A ref wrapping the proxy"
  ],
  "correctIndex": 1,
  "explanation": "toRaw unwraps a reactive proxy to its underlying target, useful for identity checks or passing the plain object to libraries.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 535,
  "type": "theoretical",
  "question": "What does `markRaw(obj)` prevent?",
  "options": [
    "The object from being used as a prop",
    "Garbage collection",
    "The object ever becoming reactive (its identity is marked non-reactive)",
    "Server rendering"
  ],
  "correctIndex": 2,
  "explanation": "Marked-raw objects are never converted to reactive proxies, which is handy for large immutable data or third-party class instances.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "performance"
  ]
},
{
  "id": 536,
  "type": "theoretical",
  "question": "What is a reactive effect in Vue's system?",
  "options": [
    "Any DOM event listener",
    "A computed getter that cannot re-run",
    "A lifecycle hook only",
    "A function whose reactive reads are tracked and which re-runs on dependency changes"
  ],
  "correctIndex": 3,
  "explanation": "Effects (render, watchEffect, computed internals) collect dependencies while running and are scheduled again when those reads change.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "watchEffect"
  ]
},
{
  "id": 537,
  "type": "theoretical",
  "question": "Why must effects stop when their component unmounts?",
  "options": [
    "To prevent stale effects from updating a dead tree and leaking subscriptions",
    "Vue automatically keeps them forever for reuse",
    "Stopping would break the next mount",
    "Effects cannot be stopped"
  ],
  "correctIndex": 0,
  "explanation": "Component-scoped effects are cleaned up on unmount so they do not keep firing against removed DOM or retain memory.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "lifecycle"
  ]
},
{
  "id": 538,
  "type": "theoretical",
  "question": "What does `effectScope` group together?",
  "options": [
    "CSS classes",
    "Reactive effects created during its run, for collective disposal",
    "Route guards",
    "Template slots"
  ],
  "correctIndex": 1,
  "explanation": "An effect scope is a disposal boundary: effects created inside run() can all be stopped with one stop() call, e.g. for a composable used outside a component.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 539,
  "type": "theoretical",
  "question": "What happens when a reactive property is read outside any effect?",
  "options": [
    "It registers a global dependency",
    "It creates a computed",
    "Nothing is tracked; the value is simply returned",
    "It schedules a re-render immediately"
  ],
  "correctIndex": 2,
  "explanation": "Tracking only matters while an effect is active; plain reads outside effects just return the current value.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 540,
  "type": "theoretical",
  "question": "Why does adding a new property to a reactive object notify effects that iterated it?",
  "options": [
    "Only arrays can notify",
    "Every write re-runs everything",
    "Vue polls for new keys",
    "Iteration tracks the key set, and add notifies iterate dependents"
  ],
  "correctIndex": 3,
  "explanation": "Iteration (for..in, Object.keys, spread) subscribes to the object's key set, so add/delete operations re-run those effects.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 541,
  "type": "theoretical",
  "question": "What does `isRef(value)` return for a ref created by `ref(0)`?",
  "options": [
    "true",
    "false",
    "undefined",
    "The raw value 0"
  ],
  "correctIndex": 0,
  "explanation": "isRef checks the ref marker on the object, letting generic helpers handle refs and plain values uniformly.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref"
  ]
},
{
  "id": 542,
  "type": "theoretical",
  "question": "When does assigning the same primitive to a ref trigger effects?",
  "options": [
    "Always, on every assignment",
    "Never when the new value is Object.is-equal to the old one",
    "Only in production",
    "Only for strings"
  ],
  "correctIndex": 1,
  "explanation": "Refs suppress notification when the value does not actually change (Object.is), avoiding needless effect re-runs.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "reactivity"
  ]
},
{
  "id": 543,
  "type": "theoretical",
  "question": "What does `triggerRef(someRef)` do?",
  "options": [
    "Unwraps the ref",
    "Disposes the ref",
    "Manually notifies effects depending on the ref without changing its value",
    "Converts it to reactive()"
  ],
  "correctIndex": 2,
  "explanation": "triggerRef forces notification, which pairs with shallowRef when a nested mutation should be announced manually after in-place edits.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "reactivity"
  ]
},
{
  "id": 544,
  "type": "theoretical",
  "question": "How are refs unwrapped when stored inside a reactive object?",
  "options": [
    "They stay refs and templates must use .value",
    "They become readonly",
    "Only the first property unwraps",
    "Property reads auto-unwrap them to their current value"
  ],
  "correctIndex": 3,
  "explanation": "Reactive proxies unwrap nested refs on access, so state.countRef reads as the number, not the ref object.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "reactive"
  ]
},
{
  "id": 545,
  "type": "theoretical",
  "question": "What happens with a ref nested inside a plain (non-reactive) object used in a template?",
  "options": [
    "It is not unwrapped; the ref object itself is the value",
    "It is auto-unwrapped everywhere",
    "Vue throws a warning",
    "It becomes a computed"
  ],
  "correctIndex": 0,
  "explanation": "Unwrapping happens for top-level template refs and refs inside reactive objects; plain containers keep the ref object as-is.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "templates"
  ]
},
{
  "id": 546,
  "type": "theoretical",
  "question": "What does `shallowRef` change compared with `ref` for object values?",
  "options": [
    "It deep-converts nested objects",
    "Only top-level .value replacement triggers; nested mutations do not",
    "It makes the value readonly",
    "It disables template unwrapping"
  ],
  "correctIndex": 1,
  "explanation": "shallowRef stores the object as-is, so reactivity tracks replacement of .value itself rather than deep property reads.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "performance"
  ]
},
{
  "id": 547,
  "type": "theoretical",
  "question": "Why can `arrayRef.value.push(x)` re-render a v-for over the ref's value?",
  "options": [
    "push replaces .value",
    "v-for polls the array",
    "ref deep-converts arrays, so push notifies length/iteration dependents",
    "push triggers a nextTick automatically"
  ],
  "correctIndex": 2,
  "explanation": "A deep ref wraps its array in a reactive proxy, so mutating methods notify effects that read length or iterated the array.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "v-for"
  ]
},
{
  "id": 548,
  "type": "theoretical",
  "question": "What is `unref(x)` useful for in a helper that accepts `number | Ref<number>`?",
  "options": [
    "It converts plain values to refs",
    "It clones the value",
    "It triggers the ref",
    "It returns x.value for refs and x itself otherwise"
  ],
  "correctIndex": 3,
  "explanation": "unref normalizes ref-or-value inputs to a plain value, which is why composables accept either form without callers caring.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "composables"
  ]
},
{
  "id": 549,
  "type": "theoretical",
  "question": "What should TypeScript code avoid when annotating a ref that later holds a different object shape?",
  "options": [
    "Letting inference widen to a union and then assigning incompatible shapes",
    "Using generic `ref<Shape>(...)` to pin the expected type",
    "Using Ref<Shape> as a prop type",
    "Annotating the setup return type"
  ],
  "correctIndex": 0,
  "explanation": "Without an explicit generic, inference may widen the value type, so later assignments of the intended shape can fail type checking.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "composition-api"
  ]
},
{
  "id": 550,
  "type": "theoretical",
  "question": "Can a ref hold a function value without being called automatically?",
  "options": [
    "No, ref invokes functions immediately",
    "Yes, ref stores any value including functions as-is",
    "Only shallowRef can",
    "Functions must be wrapped in reactive"
  ],
  "correctIndex": 1,
  "explanation": "ref is a generic container; a function value is stored, and only an explicit call (or a getter-style API such as toRef) would invoke it.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref"
  ]
},
{
  "id": 551,
  "type": "theoretical",
  "question": "What kind of value can `reactive()` wrap?",
  "options": [
    "Any primitive",
    "Only class instances",
    "An object or array (non-primitive)",
    "Only refs"
  ],
  "correctIndex": 2,
  "explanation": "reactive returns a Proxy, so primitives cannot be proxied; use ref for a single primitive value.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 552,
  "type": "theoretical",
  "question": "When is a nested object inside a reactive object converted to a proxy?",
  "options": [
    "Eagerly at reactive() call for the whole tree",
    "Never; nested objects stay plain",
    "Only on server rendering",
    "Lazily, when that nested property is accessed"
  ],
  "correctIndex": 3,
  "explanation": "Nested conversion is lazy: reading the property through the proxy wraps it then, so unused branches cost nothing.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "reactivity"
  ]
},
{
  "id": 553,
  "type": "theoretical",
  "question": "What does `isReactive(proxy)` check?",
  "options": [
    "Whether a value is a reactive proxy (ref-unwrapped values excluded)",
    "Whether an object is deeply frozen",
    "Whether a ref's value changed",
    "Whether a component is mounted"
  ],
  "correctIndex": 0,
  "explanation": "isReactive identifies reactive proxies (including readonly-wrapped ones), distinct from isRef for ref containers.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 554,
  "type": "theoretical",
  "question": "What does calling `reactive()` again on an already-reactive proxy return?",
  "options": [
    "A new separate proxy",
    "The same proxy",
    "A readonly proxy",
    "The raw target"
  ],
  "correctIndex": 1,
  "explanation": "Vue caches proxies per raw target, so re-wrapping returns the identical proxy and identity comparisons stay stable.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "reactivity"
  ]
},
{
  "id": 555,
  "type": "theoretical",
  "question": "How does `shallowReactive` differ from `reactive`?",
  "options": [
    "It converts refs to values",
    "Top level is readonly",
    "Only top-level properties are reactive; nested objects are plain",
    "It requires arrays"
  ],
  "correctIndex": 2,
  "explanation": "shallowReactive proxies only the root object, trading deep reactivity for performance with large nested immutable data.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "performance"
  ]
},
{
  "id": 556,
  "type": "theoretical",
  "question": "Why does `reactive({ list: [1] }).list.push(2)` notify a v-for over list?",
  "options": [
    "push is special-cased to re-render",
    "push replaces the parent object",
    "Vue observes arrays by polling",
    "The nested array is accessed through the proxy and becomes reactive, so push notifies"
  ],
  "correctIndex": 3,
  "explanation": "Reading .list returns a reactive array proxy; mutating methods then go through traps that notify iteration/length dependents.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "v-for"
  ]
},
{
  "id": 557,
  "type": "theoretical",
  "question": "What error-prone assumption does passing a primitive to `reactive(0)` expose?",
  "options": [
    "reactive expects an object; a primitive is returned/warned as unusable as a proxy target",
    "reactive will box it into an object",
    "It throws only in tests",
    "It creates a ref automatically"
  ],
  "correctIndex": 0,
  "explanation": "A proxy needs an object target, so reactive state for a lone primitive should be modeled with ref instead.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "ref"
  ]
},
{
  "id": 558,
  "type": "theoretical",
  "question": "What does the newer `toReactive(obj)` utility aim to provide?",
  "options": [
    "A ref to the object",
    "A reactive proxy for an object that may already be a ref's value or plain object",
    "A readonly snapshot",
    "A deep clone"
  ],
  "correctIndex": 1,
  "explanation": "toReactive normalizes an object-or-ref input into a reactive proxy so helpers can work with either form uniformly.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "ref"
  ]
},
{
  "id": 559,
  "type": "theoretical",
  "question": "What happens on `delete state.key` through a reactive proxy?",
  "options": [
    "Nothing notifies",
    "The key comes back on next render",
    "Delete-property dependents (has/iterate/read effects) are notified",
    "Only arrays support delete"
  ],
  "correctIndex": 2,
  "explanation": "The deleteProperty trap mirrors the set trap, notifying effects that read, checked existence of, or iterated that key.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "reactivity"
  ]
},
{
  "id": 560,
  "type": "theoretical",
  "question": "Why must a class instance stored in reactive state keep its methods working through the proxy?",
  "options": [
    "Methods are copied as plain functions",
    "Class instances cannot be reactive",
    "Vue binds all methods on creation",
    "Property access on the proxy preserves `this` when methods are called through it"
  ],
  "correctIndex": 3,
  "explanation": "Calling instance.method() through the proxy keeps the proxy as receiver, so reads/writes inside the method stay tracked.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "composition-api"
  ]
},
{
  "id": 561,
  "type": "theoretical",
  "question": "When is a computed getter first evaluated?",
  "options": [
    "Lazily on first read, then cached until a dependency changes",
    "Immediately at creation, always",
    "Only during server rendering",
    "On every nextTick regardless of reads"
  ],
  "correctIndex": 0,
  "explanation": "Computed values are lazy: the getter runs on first access and the result is cached until a tracked dependency invalidates it.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 562,
  "type": "theoretical",
  "question": "What should a computed getter avoid doing?",
  "options": [
    "Reading refs",
    "Causing side effects such as mutating state or doing async work",
    "Returning a primitive",
    "Being read in a template"
  ],
  "correctIndex": 1,
  "explanation": "Computed getters must be pure derivations; side effects belong in watchers, and async work cannot be cached as a synchronous value.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "watchers"
  ]
},
{
  "id": 563,
  "type": "theoretical",
  "question": "What happens when you assign to a readonly computed (getter-only)?",
  "options": [
    "It silently writes the source",
    "It converts it to writable",
    "It warns in dev and has no effect on the source",
    "It throws in production"
  ],
  "correctIndex": 2,
  "explanation": "Getter-only computed has no setter, so assignment is a no-operation with a development warning rather than a source update.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 564,
  "type": "theoretical",
  "question": "How does a computed react to a dependency it stopped reading (conditional branch)?",
  "options": [
    "It keeps the stale dependency forever",
    "It caches the old result permanently",
    "It unsubscribes from all sources",
    "Dependencies are recollected each run, so unread branches no longer invalidate it"
  ],
  "correctIndex": 3,
  "explanation": "Each evaluation re-tracks reads, so after a branch flips, changes to the now-unread source no longer invalidate the computed.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "reactivity"
  ]
},
{
  "id": 565,
  "type": "theoretical",
  "question": "Why is a method worse than a computed for an expensive derived string in a template?",
  "options": [
    "Computed caches until deps change; a method re-runs on every render",
    "Methods cannot be used in templates",
    "Computed runs on the server only",
    "Methods cannot take arguments"
  ],
  "correctIndex": 0,
  "explanation": "Methods execute per render call, whereas computed caches its result and only recomputes after a tracked dependency changes.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "performance"
  ]
},
{
  "id": 566,
  "type": "theoretical",
  "question": "What does a writable computed setter commonly do?",
  "options": [
    "Returns a promise",
    "Mutates the underlying source ref(s) from the assigned value",
    "Creates a new component",
    "Marks the computed readonly"
  ],
  "correctIndex": 1,
  "explanation": "The two-way computed pattern uses set to translate an assignment back into writes on the source state, keeping a single source of truth.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 567,
  "type": "theoretical",
  "question": "Can a computed depend on another computed?",
  "options": [
    "No, only on refs",
    "Only with a watcher between them",
    "Yes; invalidation propagates through the chain when the base source changes",
    "Only on the server"
  ],
  "correctIndex": 2,
  "explanation": "Computed refs are themselves trackable, so a dependent computed is invalidated transitively when its upstream value changes.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 568,
  "type": "theoretical",
  "question": "What identity does a computed returning a fresh object expose on repeated reads without dep changes?",
  "options": [
    "A new object each read",
    "The source object",
    "undefined",
    "The same cached object until a dependency changes"
  ],
  "correctIndex": 3,
  "explanation": "Caching returns the identical object reference until invalidation, which matters for === checks in downstream effects.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "reactivity"
  ]
},
{
  "id": 569,
  "type": "theoretical",
  "question": "How does Vue know a computed is dirty before it is read again?",
  "options": [
    "A dependency change marks it dirty and notifies its dependents; recompute happens on next read",
    "It polls dependencies",
    "It recomputes immediately during the write",
    "It is re-created by the template"
  ],
  "correctIndex": 0,
  "explanation": "Invalidation is push-based (dirty marking) while evaluation stays lazy, combining prompt notification with on-demand computation.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "reactivity"
  ]
},
{
  "id": 570,
  "type": "theoretical",
  "question": "Which use case fits computed better than watch?",
  "options": [
    "Fetching data after a route change",
    "Deriving a formatted total from current cart state for display",
    "Debouncing search input",
    "Logging every keystroke to analytics"
  ],
  "correctIndex": 1,
  "explanation": "Computed derives a synchronous value from state; watchers are for side effects such as fetching, logging or debounced work.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "watchers"
  ]
},
{
  "id": 571,
  "type": "theoretical",
  "question": "With `watch([a, b], cb)`, what do cb's value arguments look like?",
  "options": [
    "Only b's new value",
    "A single merged object",
    "Arrays of new values and previous values, in source order",
    "The component instance"
  ],
  "correctIndex": 2,
  "explanation": "Multi-source watch passes aligned arrays so the callback can compare each source's old and new values positionally.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 572,
  "type": "theoretical",
  "question": "What does the handle returned by `watch(...)` do when called?",
  "options": [
    "Pauses for one tick",
    "Flushes pending jobs for it only",
    "Restarts it immediately",
    "Stops the watcher so its callback never runs again"
  ],
  "correctIndex": 3,
  "explanation": "watch returns a stop handle; calling it detaches the effect, the standard manual cleanup for watchers outside a component lifecycle.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 573,
  "type": "theoretical",
  "question": "Why prefer `watch(() => state.count, cb)` over `watch(state, cb)` for a single primitive field?",
  "options": [
    "A getter source tracks only count reads, so unrelated deep mutations do not fire cb unless deep:true",
    "watch(state) throws for objects",
    "Getters bypass reactivity",
    "watch(state) is deprecated"
  ],
  "correctIndex": 0,
  "explanation": "Watching the reactive object itself implies deep watching; a getter narrows tracking to the exact property read.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "reactive"
  ]
},
{
  "id": 574,
  "type": "theoretical",
  "question": "What does `flush: \"post\"` on watch change?",
  "options": [
    "The callback runs before render effects read the new value",
    "The callback runs after the component updates (post-render)",
    "The watcher becomes sync",
    "The callback is debounced by 200ms"
  ],
  "correctIndex": 1,
  "explanation": "Post-flush watchers run after DOM updates, so reading the DOM in the callback sees the new rendered output.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 575,
  "type": "theoretical",
  "question": "When should `watchEffect` be chosen over `watch`?",
  "options": [
    "When old/new values are needed explicitly",
    "When watching a route param by name",
    "When dependencies are dynamic and only the effect body matters",
    "When the source is a string key"
  ],
  "correctIndex": 2,
  "explanation": "watchEffect auto-tracks whatever the effect reads and needs no explicit old value, suiting dynamic dependency sets.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "watchEffect"
  ]
},
{
  "id": 576,
  "type": "theoretical",
  "question": "What does `watchEffect` do differently at setup time from `watch` without immediate?",
  "options": [
    "Both are identical",
    "watchEffect never runs until a dep changes",
    "watch runs immediately by default",
    "watchEffect runs immediately; plain watch waits for a change"
  ],
  "correctIndex": 3,
  "explanation": "watchEffect executes its function once right away to collect dependencies, while watch only fires after a later source change unless immediate:true.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "watchEffect"
  ]
},
{
  "id": 577,
  "type": "theoretical",
  "question": "What happens to a watcher's async work when its previous run registered cleanup via onCleanup?",
  "options": [
    "Cleanup runs before the next callback invocation",
    "Cleanup runs only on unmount",
    "Cleanup is ignored for async callbacks",
    "Cleanup cancels the component"
  ],
  "correctIndex": 0,
  "explanation": "onCleanup runs before re-running the watcher (and on stop), letting in-flight requests be aborted or timers cleared.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 578,
  "type": "theoretical",
  "question": "Does `watch(() => state.obj, cb, { deep: true })` receive a genuinely new old value for the object?",
  "options": [
    "Yes, a snapshot clone",
    "No; new and old are the same object reference because the object mutated in place",
    "Old is the parent component",
    "Old is undefined until the second change"
  ],
  "correctIndex": 1,
  "explanation": "Deep watching observes mutation of one object, so previous and current are the same reference and snapshot comparisons need manual cloning.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "reactive"
  ]
},
{
  "id": 579,
  "type": "theoretical",
  "question": "What does `pause()`/`resume()` on a watcher handle (newer Vue) affect?",
  "options": [
    "resume() forces an immediate callback with stale values",
    "Pausing deletes the source ref",
    "Pausing suspends callback firing until resumed; queued changes are not delivered while paused",
    "Neither exists in Composition API"
  ],
  "correctIndex": 2,
  "explanation": "Watcher handles can pause/resume tracking delivery, useful when temporarily ignoring changes during a larger transaction.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 580,
  "type": "theoretical",
  "question": "Why can a watcher callback cause an infinite loop if it writes its own source?",
  "options": [
    "Vue forbids writes in watchers",
    "The source getter is rewritten",
    "Watchers run in a separate thread",
    "The write re-triggers the watcher, which writes again"
  ],
  "correctIndex": 3,
  "explanation": "A callback that mutates its watched source schedules itself again, so guards or different sources are needed to converge.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "reactivity"
  ]
},
{
  "id": 581,
  "type": "theoretical",
  "question": "In which scope must lifecycle composables like `onMounted` be called to register on a component?",
  "options": [
    "Synchronously during setup (or another lifecycle/effect context)",
    "Inside an async callback after setup",
    "Any function called later from a click handler always works",
    "Only inside the template"
  ],
  "correctIndex": 0,
  "explanation": "Registration needs the current instance active during setup; calling onMounted later from an event loses the instance context.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "composables"
  ]
},
{
  "id": 582,
  "type": "theoretical",
  "question": "What is the parent/child order of onMounted calls on initial mount?",
  "options": [
    "Parent first, then children",
    "Children mount before parent's onMounted runs",
    "Only the root runs onMounted",
    "Order is random per render"
  ],
  "correctIndex": 1,
  "explanation": "Children finish mounting first, so a parent onMounted sees a fully mounted subtree in the DOM.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "components"
  ]
},
{
  "id": 583,
  "type": "theoretical",
  "question": "When does `onBeforeUpdate` run relative to the DOM patch?",
  "options": [
    "After patching, for reading new DOM",
    "Only on unmount",
    "Before the DOM is patched, while it still shows old output",
    "Only during SSR"
  ],
  "correctIndex": 2,
  "explanation": "onBeforeUpdate fires when a re-render is triggered but before Vue patches the DOM, so the DOM still reflects previous state.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 584,
  "type": "theoretical",
  "question": "When does `onUpdated` run?",
  "options": [
    "After data changes, before re-render",
    "After the component is removed",
    "During setup only",
    "After the component re-rendered and patched the DOM"
  ],
  "correctIndex": 3,
  "explanation": "onUpdated is post-patch, making it suitable for DOM measurements after an update has been applied.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 585,
  "type": "theoretical",
  "question": "What do dev-only `onRenderTracked` and `onRenderTriggered` hooks report?",
  "options": [
    "Which reactive deps a render collected / which dep triggered a re-render",
    "Server timing",
    "Route changes",
    "CSS class changes"
  ],
  "correctIndex": 0,
  "explanation": "These debug hooks expose render-effect tracking and trigger events, helping explain why a component re-rendered.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "devtools"
  ]
},
{
  "id": 586,
  "type": "theoretical",
  "question": "What happens to lifecycle hooks registered inside a composable called from setup?",
  "options": [
    "They are ignored",
    "They attach to the calling component instance",
    "They need manual registration",
    "They run only on the server"
  ],
  "correctIndex": 1,
  "explanation": "Because the composable runs synchronously in setup, hooks it registers bind to the same current instance as a direct call.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "composables"
  ]
},
{
  "id": 587,
  "type": "theoretical",
  "question": "What does `onUnmounted` guarantee that `onBeforeUnmount` does not?",
  "options": [
    "The component's DOM is still present",
    "Props are still mutable",
    "The DOM has been removed and the instance is done observing its subtree",
    "Effects can still be re-created"
  ],
  "correctIndex": 2,
  "explanation": "onBeforeUnmount runs while DOM remains; onUnmounted runs after teardown, the last point for final cleanup side effects.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 588,
  "type": "theoretical",
  "question": "How does errorCaptured returning `false` change propagation?",
  "options": [
    "It retries the render",
    "It mounts a fallback component automatically",
    "It logs twice",
    "It stops the error from propagating to further ancestors"
  ],
  "correctIndex": 3,
  "explanation": "Returning false halts upward propagation after handling, so higher ancestors do not also process the same error.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 589,
  "type": "theoretical",
  "question": "Which hook is the Composition API counterpart of Options API `created` timing-wise?",
  "options": [
    "setup itself runs in place of beforeCreate/created",
    "onMounted",
    "onBeforeUnmount",
    "onUpdated"
  ],
  "correctIndex": 0,
  "explanation": "setup() executes before the render context is ready, occupying the same early phase as beforeCreate/created combined.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "composition-api"
  ]
},
{
  "id": 590,
  "type": "theoretical",
  "question": "Why avoid DOM access in setup()? ",
  "options": [
    "DOM access is forbidden in setup",
    "The component's own DOM does not exist yet during setup; wait for onMounted or use a template ref after mount",
    "setup runs on the server only",
    "Refs cannot be declared in setup"
  ],
  "correctIndex": 1,
  "explanation": "Setup precedes rendering, so element refs are still null; DOM-dependent work belongs in onMounted.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "ref"
  ]
},
{
  "id": 591,
  "type": "theoretical",
  "question": "For an object/array prop default, what form avoids shared mutable defaults across instances?",
  "options": [
    "`default: {}`",
    "`default: []`",
    "A factory function `default: () => ({})`",
    "No default; mutate the prop"
  ],
  "correctIndex": 2,
  "explanation": "A factory runs per instance, so each child gets its own object/array instead of sharing one literal default.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 592,
  "type": "theoretical",
  "question": "What happens in dev when a prop validator returns false?",
  "options": [
    "Vue throws and unmounts",
    "The parent is re-rendered automatically",
    "The prop is coerced to undefined",
    "A console warning describes the failed validation; rendering continues"
  ],
  "correctIndex": 3,
  "explanation": "Validators are development diagnostics: invalid values warn but still reach the child, so they are not a runtime guard.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 593,
  "type": "theoretical",
  "question": "How is a camelCase prop `maxCount` passed from a template?",
  "options": [
    "`max-count` (kebab-case) in templates",
    "`maxCount` is required in templates",
    "`MAXCOUNT`",
    "It cannot be passed, only via v-bind object"
  ],
  "correctIndex": 0,
  "explanation": "HTML attribute names are case-insensitive, so templates use kebab-case and Vue maps it to the camelCase declaration.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "templates"
  ]
},
{
  "id": 594,
  "type": "theoretical",
  "question": "What is special about a prop declared `required: true` with a `default`?",
  "options": [
    "Default wins and required is ignored in all builds",
    "required without a passed value warns in dev; do not rely on a default to silence it",
    "It becomes optional",
    "It must be a factory"
  ],
  "correctIndex": 1,
  "explanation": "required declares the parent must pass it; a default mainly matters for optional props, and missing required props warn in development.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 595,
  "type": "theoretical",
  "question": "What does `inheritAttrs: false` on a component change?",
  "options": [
    "Props stop flowing",
    "Slots are disabled",
    "Fallthrough attrs are not applied to the root and are available via $attrs",
    "Events stop bubbling in templates"
  ],
  "correctIndex": 2,
  "explanation": "Disabling inheritance lets a component place $attrs (and listeners) manually on an inner element instead of its root.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "components"
  ]
},
{
  "id": 596,
  "type": "theoretical",
  "question": "In Vue 3.5 destructured props (`const { count = 0 } = defineProps(...)`), what is true about updates?",
  "options": [
    "Destructured values freeze at setup",
    "Defaults only apply on the server",
    "They become refs needing .value",
    "They stay reactive to parent updates; local reassignment is not the prop update path"
  ],
  "correctIndex": 3,
  "explanation": "3.5 destructuring preserves reactivity through compiler transforms; changing a prop still requires the parent to pass a new value (or emit).",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "composition-api"
  ]
},
{
  "id": 597,
  "type": "theoretical",
  "question": "What is the recommended way for a child to request a prop change?",
  "options": [
    "Emit an update event and let the parent own the new value",
    "Mutate the prop object deeply",
    "Assign to the prop directly",
    "Call a parent method found via DOM queries"
  ],
  "correctIndex": 0,
  "explanation": "Props are one-way data flow; the parent updates its state in response to an emit so the source of truth stays in the parent.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "emits"
  ]
},
{
  "id": 598,
  "type": "theoretical",
  "question": "How can a parent pass many props at once in a template?",
  "options": [
    "`v-bind:props=\"obj\"` only",
    "`v-bind=\"propsObject\"` spreads attributes onto the component",
    "Via a named slot only",
    "By listing them in class"
  ],
  "correctIndex": 1,
  "explanation": "v-bind with an object spreads each key as an attribute/prop, matching declared prop names after casing normalization.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "directives"
  ]
},
{
  "id": 599,
  "type": "theoretical",
  "question": "What type check does `type: Number` perform on a statically passed `count=\"5\"`?",
  "options": [
    "It parses it to a number",
    "It rejects the render",
    "Static attributes are strings; number props need a bound value like `:count=\"5\"`",
    "It coerces only in production"
  ],
  "correctIndex": 2,
  "explanation": "Plain attributes arrive as strings; numeric props require a binding so the expression value keeps its number type.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 600,
  "type": "theoretical",
  "question": "Does a prop validator run in production builds?",
  "options": [
    "Yes, always throws on failure",
    "Only on the server",
    "Only for required props",
    "No, validation warnings/type checks are development-only diagnostics"
  ],
  "correctIndex": 3,
  "explanation": "Prop validation is a dev aid and is stripped from production, so runtime code must not depend on it for correctness.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "performance"
  ]
},
{
  "id": 601,
  "type": "theoretical",
  "question": "What does declaring emits in `defineEmits([...])` additionally enable for listeners?",
  "options": [
    "Declared events are removed from fallthrough attrs and usable as typed emits/callable signature in TS",
    "They fall through to the root element",
    "They become props",
    "They are automatically debounced"
  ],
  "correctIndex": 0,
  "explanation": "Declaration reserves the event names: parent listeners bind to the emit rather than falling through, and TypeScript can type the payloads.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 602,
  "type": "theoretical",
  "question": "How are component custom events received by the parent compared with native DOM events?",
  "options": [
    "Same bubbling through DOM",
    "Custom events do not bubble; the parent listens directly on the component tag",
    "They bubble to window first",
    "They must be declared with v-once"
  ],
  "correctIndex": 1,
  "explanation": "Component events are direct component-to-parent communication, unlike native events that propagate through the DOM tree.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "event-handling"
  ]
},
{
  "id": 603,
  "type": "theoretical",
  "question": "What form validates emit payloads in development with `defineEmits<{...}>()` or an object validators?",
  "options": [
    "Validator must return the payload",
    "Any payload is accepted silently",
    "Payload type mismatch warns in dev; object form returns boolean from validator",
    "Payloads are cloned to satisfy types"
  ],
  "correctIndex": 2,
  "explanation": "Emit validators mirror prop validators: dev warnings for invalid payloads, with no production enforcement or coercion.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 604,
  "type": "theoretical",
  "question": "What does `emit(\"update:modelValue\", v)` pair with by convention?",
  "options": [
    "A Boolean prop named update",
    "A slot named update",
    "A native input event listener only",
    "A prop named `modelValue` bound via v-model on the component"
  ],
  "correctIndex": 3,
  "explanation": "The update:<prop> convention is the other half of v-model: the child requests a new value and the parent assigns it.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "v-model"
  ]
},
{
  "id": 605,
  "type": "theoretical",
  "question": "Can a component emit an event it did not declare in emits?",
  "options": [
    "Yes at runtime; it warns in dev that the event is undeclared",
    "No, emit throws",
    "Only on the server",
    "Only if the parent uses v-model"
  ],
  "correctIndex": 0,
  "explanation": "Undeclared emits still fire but trigger a dev warning, because declaration is what removes fallthrough and documents the contract.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 606,
  "type": "theoretical",
  "question": "How does a parent listen with modifiers to a component emit, e.g. `@save.once`?",
  "options": [
    "Modifiers on component listeners do not exist",
    "Event modifiers like .once/.prevent semantics apply to component listeners too (where meaningful)",
    "It needs a native wrapper element",
    "It is invalid syntax"
  ],
  "correctIndex": 1,
  "explanation": "v-on modifiers work on component listeners as well, so .once can make a one-time subscription to a custom event.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "event-handling"
  ]
},
{
  "id": 607,
  "type": "theoretical",
  "question": "What is returned by `defineEmits` in `<script setup>` when called with no arguments?",
  "options": [
    "A props object",
    "undefined",
    "A proxy emit function accepting any event",
    "A component instance"
  ],
  "correctIndex": 2,
  "explanation": "Bare defineEmits() returns a permissive emit function; declarations only add documentation, fallthrough handling and type safety.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "composition-api"
  ]
},
{
  "id": 608,
  "type": "theoretical",
  "question": "In Options API, where is `this.$emit` available and what does it do?",
  "options": [
    "Only in templates",
    "It returns the new prop value",
    "Only for native DOM events",
    "Inside component methods/lifecycle, emitting a declared custom event to the parent"
  ],
  "correctIndex": 3,
  "explanation": "$emit is the Options API emitter on the instance, the counterpart of the setup emit function.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "options-api"
  ]
},
{
  "id": 609,
  "type": "theoretical",
  "question": "Why emit a whole object payload instead of many positional arguments from a child?",
  "options": [
    "A single object payload documents fields and survives adding fields",
    "Emits only support one argument semantically (extra args are possible but awkward)",
    "Objects are always reactive",
    "Vue clones payloads automatically"
  ],
  "correctIndex": 0,
  "explanation": "One descriptive payload object keeps the event contract readable and extensible without changing call sites positionally.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 610,
  "type": "theoretical",
  "question": "What happens if a parent both declares `@save` on a component and the emit is undeclared?",
  "options": [
    "Listener falls through to root and also receives the emit via DOM",
    "It is treated as a fallthrough native listener on the root element rather than a component event handler",
    "Vue registers it twice",
    "It becomes a prop"
  ],
  "correctIndex": 1,
  "explanation": "Undeclared, the listener is not reserved as a component event, so it lands on the root element as an ordinary fallthrough listener.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "components"
  ]
},
{
  "id": 611,
  "type": "theoretical",
  "question": "Child template is <slot name=\"footer\">Default footer</slot><slot>Body fallback</slot>. Parent provides only plain content \"Hello\" and no #footer. What renders?",
  "options": [
    "Hello plus Default footer",
    "Default footer only",
    "Hello in default outlet plus Default footer in the empty named outlet",
    "Error: named slot without content"
  ],
  "correctIndex": 2,
  "explanation": "Plain content fills the default outlet; the named footer outlet falls back to its own Default footer text since no #footer was supplied.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 612,
  "type": "theoretical",
  "question": "What does `<slot name=\"footer\">Fallback</slot>` render when the parent supplies no footer?",
  "options": [
    "Nothing (empty)",
    "A build error",
    "The parent's default slot",
    "Fallback, because slot children are fallback content"
  ],
  "correctIndex": 3,
  "explanation": "Children of a slot element are its fallback, used only when the parent provides no content for that slot.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 613,
  "type": "theoretical",
  "question": "What does a scoped slot pass from child to parent content?",
  "options": [
    "Slot props bound on the `<slot>` element, received as the default slot's argument",
    "The child component instance",
    "DOM nodes only",
    "The parent's props"
  ],
  "correctIndex": 0,
  "explanation": "Bindings on `<slot :item=\"...\">` become properties of the argument the parent's slot function/content receives.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 614,
  "type": "theoretical",
  "question": "In what scope is slot content (provided by the parent) compiled?",
  "options": [
    "Child scope, with child data",
    "Parent scope, with parent data available",
    "Global scope",
    "Scoped slot props scope only"
  ],
  "correctIndex": 1,
  "explanation": "Slot content is authored and evaluated where the parent writes it, so it sees parent state plus any scoped-slot props.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 615,
  "type": "theoretical",
  "question": "What does `v-slot` on a plain element inside a component do (vs on a template)?",
  "options": [
    "It is ignored",
    "It creates a teleport",
    "It is only valid on `<template>` (or a component for its default slot)",
    "It binds a class"
  ],
  "correctIndex": 2,
  "explanation": "Slot directives belong on template elements (or directly on a component for the default slot), because slots are content fragments, not DOM elements.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots",
    "directives"
  ]
},
{
  "id": 616,
  "type": "theoretical",
  "question": "How can a child render the same default slot content twice?",
  "options": [
    "By teleporting the outlet",
    "Slots render once only; duplicate with v-for on slot is impossible",
    "By using v-html",
    "By writing two `<slot />` outlets"
  ],
  "correctIndex": 3,
  "explanation": "Each outlet renders the provided content independently, so two outlets duplicate the content (with its own instances/effects).",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 617,
  "type": "theoretical",
  "question": "What does the `name` prop of `<slot>` default to?",
  "options": [
    "\"default\"",
    "\"content\"",
    "The component name",
    "No name means fallback only"
  ],
  "correctIndex": 0,
  "explanation": "Unnamed slots are the default slot, which plain child content of the component fills.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 618,
  "type": "theoretical",
  "question": "How does typed scoped-slot content work with TypeScript in SFCs?",
  "options": [
    "Parent cannot type slot props",
    "`defineSlots<{ item(props: { id: number }): any }>()` types the props a slot receives",
    "Slots ignore types at runtime compile only in dev",
    "Slot props must be declared as props"
  ],
  "correctIndex": 1,
  "explanation": "defineSlots declares each slot's props signature so parent slot content is type-checked against what the child passes.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots",
    "sfc"
  ]
},
{
  "id": 619,
  "type": "theoretical",
  "question": "When is fallback slot content evaluated/rendered as DOM?",
  "options": [
    "Always, hidden behind provided content",
    "Only on the server",
    "Only when no content is provided for that slot",
    "Only in devtools"
  ],
  "correctIndex": 2,
  "explanation": "Fallback is rendered instead of provided content when absent; when content exists the fallback subtree is not used.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 620,
  "type": "theoretical",
  "question": "Can slot content contain another component with its own slots?",
  "options": [
    "No, slots are text only",
    "Only one level deep",
    "Only native elements",
    "Yes, slot content is ordinary parent template content and may nest components/slots"
  ],
  "correctIndex": 3,
  "explanation": "Because slot content lives in the parent template, it can contain arbitrary components, directives and nested slots.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots",
    "components"
  ]
},
{
  "id": 621,
  "type": "theoretical",
  "question": "What is the main purpose of provide/inject compared with props?",
  "options": [
    "Dependency injection down the tree without prop drilling through intermediaries",
    "Replacing props everywhere",
    " styling descendants",
    "Server rendering state"
  ],
  "correctIndex": 0,
  "explanation": "Provide/inject lets an ancestor supply values to deep descendants directly, avoiding forwarding props through every intermediate component.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 622,
  "type": "theoretical",
  "question": "Is injected data reactive by default?",
  "options": [
    "Always a snapshot",
    "Only if the provided value is reactive (ref/reactive); plain values stay static",
    "Inject makes everything reactive",
    "Only objects are reactive"
  ],
  "correctIndex": 1,
  "explanation": "Injection passes the value as-is; reactivity comes from providing a ref/reactive object that descendants read through.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "reactivity"
  ]
},
{
  "id": 623,
  "type": "theoretical",
  "question": "What happens when `inject(key)` finds no provider and no default is given?",
  "options": [
    "It searches window",
    "It throws at runtime always",
    "It returns undefined and warns in development",
    "It returns the component itself"
  ],
  "correctIndex": 2,
  "explanation": "Missing injections resolve to undefined (with a dev warning), so a default argument or a guaranteed provider is the safe pattern.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 624,
  "type": "theoretical",
  "question": "Why might a provider pass a readonly ref via provide?",
  "options": [
    "To let descendants mutate shared state silently",
    "Refs cannot be provided otherwise",
    "inject requires readonly",
    "To expose readable shared state while keeping writes in the provider"
  ],
  "correctIndex": 3,
  "explanation": "Providing a readonly view shares live updates with descendants while the owning ancestor remains the only writer.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "readonly"
  ]
},
{
  "id": 625,
  "type": "theoretical",
  "question": "Where does inject resolution start?",
  "options": [
    "The nearest ancestor (including self? no—ancestors) that provided that key",
    "Window/global",
    "The root app only",
    "The component's parent props"
  ],
  "correctIndex": 0,
  "explanation": "Lookup walks up the ancestor chain and uses the closest provider, which is why a nearer provide shadows a farther one.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 626,
  "type": "theoretical",
  "question": "Can a component inject a value it provided itself in the same setup?",
  "options": [
    "Yes, it finds itself",
    "No; inject resolves from ancestors, so provide/inject of the same key in one component does not self-inject",
    "Only with Symbol keys",
    "Only in Options API"
  ],
  "correctIndex": 1,
  "explanation": "provide registers for descendants; the provider's own inject looks upward and would miss its own registration.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 627,
  "type": "theoretical",
  "question": "What is a safer pattern than mutating an injected plain object from many descendants?",
  "options": [
    "Use DOM events",
    "Inject the same object everywhere and mutate freely",
    "Provide a reactive object plus explicit updater functions",
    "Provide new objects every render"
  ],
  "correctIndex": 2,
  "explanation": "Providing state together with mutation actions (or a readonly state) keeps changes centralized and trackable.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "reactivity"
  ]
},
{
  "id": 628,
  "type": "theoretical",
  "question": "What is the app-level equivalent of provide called?",
  "options": [
    "defineProvide",
    "app.inject(...)",
    "app.use(key)",
    "app.provide(key, value)"
  ],
  "correctIndex": 3,
  "explanation": "app.provide registers values available to every component in the app, the same mechanism as component provide but at app scope.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 629,
  "type": "theoretical",
  "question": "Why use Symbol keys for provide/inject in libraries?",
  "options": [
    "They avoid collisions with user keys and are not stringified accidentally",
    "Symbols are faster",
    "Vue requires Symbols",
    "Strings cannot be inject keys"
  ],
  "correctIndex": 0,
  "explanation": "Unique Symbols guarantee a library's injection key cannot clash with an application key of the same string name.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 630,
  "type": "theoretical",
  "question": "Does inject work in a component that is not a descendant of the provider (a sibling subtree)?",
  "options": [
    "Yes, provide is global",
    "No, resolution only walks ancestors of the injecting component",
    "Only if the key is a Symbol",
    "Only after mount"
  ],
  "correctIndex": 1,
  "explanation": "Injection follows the component ancestor chain, so sibling subtrees cannot see each other's provides.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "components"
  ]
},
{
  "id": 631,
  "type": "theoretical",
  "question": "What convention names a composable function?",
  "options": [
    "Any name; convention is irrelevant to behavior",
    "`withX` suffix",
    "`useX` prefix, e.g. `useCounter()`",
    "`getX` only"
  ],
  "correctIndex": 2,
  "explanation": "The use* prefix signals a setup-scoped, stateful helper and is the community convention, though Vue does not enforce the name.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables"
  ]
},
{
  "id": 632,
  "type": "theoretical",
  "question": "What should a composable return to expose its state to a component?",
  "options": [
    "Only plain copied values",
    "The component instance",
    "A rendered string",
    "Refs/reactive objects (and functions), so the caller's template stays reactive"
  ],
  "correctIndex": 3,
  "explanation": "Returning refs keeps unwrapping and tracking intact in the caller; returning dereferenced plain values would freeze them.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "ref"
  ]
},
{
  "id": 633,
  "type": "theoretical",
  "question": "When is a composable called \"stateful\" vs \"utility\"?",
  "options": [
    "Stateful composables encapsulate reactive state per call; utilities are mostly pure functions",
    "Stateful means it stores data in localStorage",
    "Utility composables must be async",
    "There is no distinction in Vue"
  ],
  "correctIndex": 0,
  "explanation": "A stateful composable creates its own refs per invocation, while a utility composable wraps logic without owning shared-per-call state.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables"
  ]
},
{
  "id": 634,
  "type": "theoretical",
  "question": "What does accepting a `MaybeRefOrGetter` parameter let a composable do?",
  "options": [
    "Accept only plain values",
    "Accept a value, ref, or getter and normalize with toValue() so callers stay reactive",
    "Skip TypeScript",
    "Avoid props"
  ],
  "correctIndex": 1,
  "explanation": "MaybeRefOrGetter inputs let callers pass reactive sources (props-derived getters) that the composable reads reactively via toValue.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "reactivity"
  ]
},
{
  "id": 635,
  "type": "theoretical",
  "question": "Why should async work in a composable handle cleanup/stale responses?",
  "options": [
    "Vue cancels promises automatically",
    "Promises cannot be used in setup",
    "Without cleanup, out-of-order responses from rapid calls can overwrite newer state",
    "Cleanup is only for timers"
  ],
  "correctIndex": 2,
  "explanation": "Composable effects re-run as inputs change, so aborting or ignoring stale fetch results prevents outdated data winning.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "watchers"
  ]
},
{
  "id": 636,
  "type": "theoretical",
  "question": "Can one composable be used by many components to share a single state instance?",
  "options": [
    "Only with Pinia",
    "No, each call always clones module state",
    "Only via provide/inject",
    "Yes if refs are created outside the function at module scope"
  ],
  "correctIndex": 3,
  "explanation": "Module-scope refs inside the composable file are shared across calls, while refs created inside the function body are per-caller.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "provide-inject"
  ]
},
{
  "id": 637,
  "type": "theoretical",
  "question": "What is the recommended place to call inject-based composables?",
  "options": [
    "During setup of the consuming component",
    "Anywhere, including timers",
    "Inside template expressions",
    "In a router guard only"
  ],
  "correctIndex": 0,
  "explanation": "Like other lifecycle-aware composables, inject resolves against the current instance, so setup-time calls are required.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "provide-inject"
  ]
},
{
  "id": 638,
  "type": "theoretical",
  "question": "How does a composable named `useMouse` typically expose position to multiple components?",
  "options": [
    "All calls share one listener automatically",
    "Each call tracks its own listeners unless state is module-shared",
    "It writes to window globals",
    "It requires props drilling"
  ],
  "correctIndex": 1,
  "explanation": "Per-call refs/listeners isolate components; sharing happens only when the composable deliberately keeps state outside the function.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "lifecycle"
  ]
},
{
  "id": 639,
  "type": "theoretical",
  "question": "What should a composable do with event listeners it adds in onMounted?",
  "options": [
    "Leave them forever",
    "Re-add on every render",
    "Remove them in onUnmounted to avoid leaks after the component dies",
    "Store them on document"
  ],
  "correctIndex": 2,
  "explanation": "Lifecycle symmetry (add in mounted, remove in unmounted) prevents orphaned listeners from dead component instances.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "lifecycle"
  ]
},
{
  "id": 640,
  "type": "theoretical",
  "question": "Which pattern makes a composable's options reactive instead of a one-time snapshot?",
  "options": [
    "Destructuring a reactive options object in the caller",
    "Passing options through localStorage",
    "Copying options with spread at call time",
    "Accepting a getter/ref for options and reading via toValue() inside effects"
  ],
  "correctIndex": 3,
  "explanation": "Reading options through a ref/getter inside watch/computed keeps the composable responsive when the caller's options change.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "watchers"
  ]
},
{
  "id": 641,
  "type": "theoretical",
  "question": "What does `defineModel()` return in `<script setup>` by default?",
  "options": [
    "A ref synced with the parent's v-model value",
    "The props object",
    "An emit function",
    "A slot outlet"
  ],
  "correctIndex": 0,
  "explanation": "defineModel creates a local ref whose value is the parent's model value and whose writes emit update:modelValue.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model"
  ]
},
{
  "id": 642,
  "type": "theoretical",
  "question": "With multiple models via `v-model:first` and `v-model:second`, how does defineModel name them?",
  "options": [
    "Both share modelValue",
    "`defineModel(\"first\")` and `defineModel(\"second\")`",
    "Only one model per component is allowed",
    "They are props, not models"
  ],
  "correctIndex": 1,
  "explanation": "Named models map to defineModel(name) calls, each with its own update:<name> event.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model"
  ]
},
{
  "id": 643,
  "type": "theoretical",
  "question": "What does the `.trim` modifier do when used on a component v-model?",
  "options": [
    "Nothing; trim is input-only",
    "It trims prop names",
    "It is passed to the child via modelModifiers for the child to apply",
    "It debounces emits by trimming events"
  ],
  "correctIndex": 2,
  "explanation": "On components, modifiers arrive in `modelModifiers` prop so the child implements trimming/parsing itself.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 644,
  "type": "theoretical",
  "question": "How does a child custom input implement v-model without defineModel?",
  "options": [
    "Slots carry the value",
    "Read the DOM value directly in parent",
    "Use v-bind:value only",
    "Declare prop modelValue, emit update:modelValue on input"
  ],
  "correctIndex": 3,
  "explanation": "The manual pattern is the documented contract: value in via prop, typed changes out via update:modelValue.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "emits"
  ]
},
{
  "id": 645,
  "type": "theoretical",
  "question": "What default does `defineModel({ default: 0 })` provide?",
  "options": [
    "When the parent omits the model, the local model starts at 0",
    "The parent must always pass a value",
    "It makes the model readonly",
    "It disables updates"
  ],
  "correctIndex": 0,
  "explanation": "Model options accept a default used when the parent does not bind that v-model, mirroring prop defaults.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "props"
  ]
},
{
  "id": 646,
  "type": "theoretical",
  "question": "On native inputs, which event does v-model listen to by default (text inputs)?",
  "options": [
    "click",
    "input",
    "change only (that is .lazy)",
    "submit"
  ],
  "correctIndex": 1,
  "explanation": "Text inputs sync on every input event; .lazy switches the sync to the change event instead.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 647,
  "type": "theoretical",
  "question": "What does `v-model` on a `<select multiple>` bind?",
  "options": [
    "A single string",
    "An object of options",
    "An array of selected option values",
    "Nothing without a form"
  ],
  "correctIndex": 2,
  "explanation": "Multiple selects collect every selected option value into an array bound to the model.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 648,
  "type": "theoretical",
  "question": "How do `true-value`/`false-value` affect a checkbox v-model?",
  "options": [
    "They set value attributes ignored by the model",
    "They require .number",
    "They only affect styling",
    "Checked stores true-value and unchecked stores false-value in the model"
  ],
  "correctIndex": 3,
  "explanation": "Custom true/false values replace the default boolean storage, e.g. yes/no strings in the bound variable.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 649,
  "type": "theoretical",
  "question": "What can `defineModel` accept as options (Vue 3.4+) besides default?",
  "options": [
    "`required`, `default`, and type-ish declarations for validation in dev",
    "Only a DOM id",
    "A slot name",
    "A CSS class"
  ],
  "correctIndex": 0,
  "explanation": "Model options mirror props (required/default) so missing bindings warn in dev and defaults fill in when absent.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "props"
  ]
},
{
  "id": 650,
  "type": "theoretical",
  "question": "Why does writing `model.value = x` in a child not directly change the parent without an emit round-trip?",
  "options": [
    "It does change the parent object directly always",
    "defineModel writes emit update:modelValue; the parent must assign its bound variable",
    "defineModel is one-way",
    "Children cannot write models"
  ],
  "correctIndex": 1,
  "explanation": "The local ref write triggers the update event; the parent remains owner of the bound state and applies the new value.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "emits"
  ]
},
{
  "id": 651,
  "type": "theoretical",
  "question": "What happens to a child component's local state when its v-if branch toggles false then true?",
  "options": [
    "State persists like v-show",
    "State moves to the parent",
    "The subtree is removed and recreated, so local state resets",
    "v-if throws for components"
  ],
  "correctIndex": 2,
  "explanation": "v-if destroys the DOM/instance on false and creates a fresh one on true, unlike v-show which only hides it.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 652,
  "type": "theoretical",
  "question": "How must `v-else` be placed relative to its `v-if`?",
  "options": [
    "Anywhere later in the same parent",
    "On a different component",
    "Inside the v-if element",
    "Immediately after the v-if/v-else-if element (whitespace/comments ignored)"
  ],
  "correctIndex": 3,
  "explanation": "The chain is syntactic siblings: v-else must directly follow the conditional element it complements.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 653,
  "type": "theoretical",
  "question": "When is `v-show` preferable to `v-if` for toggling?",
  "options": [
    "For frequently toggled small elements where create/destroy cost dominates",
    "For expensive/huge subtrees toggled rarely",
    "Never; v-show always wins",
    "Only on the server"
  ],
  "correctIndex": 0,
  "explanation": "v-show keeps the element mounted and toggles style, cheap for frequent toggles; v-if suits rare, heavy content.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if",
    "performance"
  ]
},
{
  "id": 654,
  "type": "theoretical",
  "question": "What does `<template v-if=\"ok\">` allow that a single element v-if cannot?",
  "options": [
    "Rendering text only",
    "Conditional rendering of multiple root elements as one branch",
    "Server-only branches",
    "Automatic keys"
  ],
  "correctIndex": 1,
  "explanation": "A template wrapper groups several elements under one condition without introducing a real DOM element.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 655,
  "type": "theoretical",
  "question": "How does Vue's compiler treat a v-if chain with three branches?",
  "options": [
    "Only first branch is compiled",
    "Branches render simultaneously",
    "Each branch becomes a conditional block chosen by condition evaluation order",
    "v-else-if is shorthand for v-show"
  ],
  "correctIndex": 2,
  "explanation": "The chain compiles to ordered conditional branches; the first truthy condition wins and others are not rendered.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 656,
  "type": "theoretical",
  "question": "Can `v-else-if` exist without a preceding `v-if`?",
  "options": [
    "Yes, it acts like v-if",
    "Only with v-show",
    "Only inside <template>",
    "No, the chain must start with v-if"
  ],
  "correctIndex": 3,
  "explanation": "else-if continues a chain, so without a leading v-if it has no chain to extend and is invalid.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 657,
  "type": "theoretical",
  "question": "What should be used to branch on whole different component types at one position?",
  "options": [
    "v-if/v-else with different components (plus key if state must not be reused)",
    "v-show on both with display conflicts",
    "CSS only",
    "v-for with one item per type"
  ],
  "correctIndex": 0,
  "explanation": "Swapping component definitions uses v-if/v-else (or dynamic :is); adding a distinct key prevents unintended instance reuse.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if",
    "components"
  ]
},
{
  "id": 658,
  "type": "theoretical",
  "question": "What does toggling a v-if ref during setup (before mount) affect initially?",
  "options": [
    "Nothing until mount",
    "The first render simply uses the current branch value",
    "It queues an error",
    "Mounted becomes conditional"
  ],
  "correctIndex": 1,
  "explanation": "v-if is evaluated during render, so pre-mount state just determines which branch the initial render creates.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if",
    "lifecycle"
  ]
},
{
  "id": 659,
  "type": "theoretical",
  "question": "Why put a `key` on two same-tag elements in an if/else branch when DOM state must reset?",
  "options": [
    "Keys are ignored for v-if",
    "Keys make v-if eager",
    "Without a key Vue may reuse the element with its DOM state (e.g. typed input); a changed key forces recreation",
    "Key only matters in v-for"
  ],
  "correctIndex": 2,
  "explanation": "Same-position elements are patched/reused by default; distinct keys force a fresh element when the branch swaps.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 660,
  "type": "theoretical",
  "question": "What evaluates `v-if=\"count\"` when count is 0?",
  "options": [
    "Truthy (non-empty branch renders)",
    "count is converted to \"0\" string truthy",
    "An error for numbers",
    "Falsy, branch is not created"
  ],
  "correctIndex": 3,
  "explanation": "Standard JavaScript truthiness applies: 0 is falsy, so the v-if element is not rendered.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 661,
  "type": "theoretical",
  "question": "What source forms can `v-for` iterate?",
  "options": [
    "Arrays, objects, numbers (1..n), and strings (per char in built-in handling)",
    "Only arrays",
    "Only refs",
    "Only DOM NodeLists"
  ],
  "correctIndex": 0,
  "explanation": "v-for accepts array-like sources including objects (value/key/index), ranges from a number, and strings, each with positional aliases.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 662,
  "type": "theoretical",
  "question": "Why does Vue warn when v-for items have no (or duplicate) keys in a reorderable list?",
  "options": [
    "Keys are cosmetic",
    "Diffing without stable identity can reuse wrong DOM/component state for moved items",
    "Keys enable CSS transitions only",
    "Duplicate keys sort faster"
  ],
  "correctIndex": 1,
  "explanation": "Keys give diffing a stable identity per item; missing or duplicate keys break that mapping and can attach state to the wrong row.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 663,
  "type": "theoretical",
  "question": "What is the second alias in `v-for=\"item in list\"` when an index is requested?",
  "options": [
    "There is no index alias",
    "Keys are the index automatically",
    "`v-for=\"(item, index) in list\"`",
    "Use item.$index"
  ],
  "correctIndex": 2,
  "explanation": "The optional second alias is the index for arrays (key, then index, for objects), exposed for display or as a last-resort key.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 664,
  "type": "theoretical",
  "question": "Why is using the array index as key risky for a list with local input state?",
  "options": [
    "Index keys are always invalid",
    "It breaks SSR only",
    "Indices cannot be numbers",
    "After insert/remove/sort, Vue reuses DOM by position, so typed state sticks to the position not the item"
  ],
  "correctIndex": 3,
  "explanation": "Positional keys tie identity to slot position, so reordering keeps component/DOM state with the slot rather than the data item.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 665,
  "type": "theoretical",
  "question": "What does `v-for` on `<template>` do?",
  "options": [
    "Repeats the template's children per item without a wrapper element",
    "Renders nothing",
    "Sorts children",
    "Only works with v-if"
  ],
  "correctIndex": 0,
  "explanation": "A template v-for repeats a fragment of children per item, avoiding an extra wrapper DOM node.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 666,
  "type": "theoretical",
  "question": "Which array mutation is NOT reactive when called directly on a reactive array copy?",
  "options": [
    "push on the reactive array",
    "Mutating a plain spread copy `[...arr]` and discarding it",
    "splice on the reactive array",
    "Assigning a new array to the ref"
  ],
  "correctIndex": 1,
  "explanation": "Reactivity flows through the reactive proxy/ref value; mutating a detached plain copy cannot notify effects.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for",
    "reactivity"
  ]
},
{
  "id": 667,
  "type": "theoretical",
  "question": "What does the third alias mean in object iteration `v-for=\"(v, k, i) in obj\"`?",
  "options": [
    "The parent",
    "The key type",
    "The iteration index (0-based)",
    "A ref to the element"
  ],
  "correctIndex": 2,
  "explanation": "Object iteration exposes value, key and index in that order, mirroring entry enumeration order.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 668,
  "type": "theoretical",
  "question": "When displaying a sorted view, where should sorting happen instead of mutating the source in v-for?",
  "options": [
    "In the template via .sort() mutating the source",
    "With CSS order only for screen readers",
    "By reversing DOM manually",
    "In a computed returning a new sorted array, keeping source order intact"
  ],
  "correctIndex": 3,
  "explanation": "A computed sorted copy preserves the source list and re-derives when it changes, avoiding surprising in-place reordering.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for",
    "computed"
  ]
},
{
  "id": 669,
  "type": "theoretical",
  "question": "What happens to v-for rows when the source becomes empty?",
  "options": [
    "No rows render; the container remains empty",
    "Rows stay with a warning",
    "Vue shows the first row",
    "It throws a render error"
  ],
  "correctIndex": 0,
  "explanation": "Iteration over an empty source produces zero copies, leaving only surrounding static content.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 670,
  "type": "theoretical",
  "question": "Why can v-for + v-if on the same element surprise developers in Vue 3?",
  "options": [
    "v-for is ignored when v-if present",
    "v-if has higher precedence, so per-item filtering by item works differently than expected (use a parent template or computed filter)",
    "Both are banned",
    "v-if always wins and hides all rows"
  ],
  "correctIndex": 1,
  "explanation": "v-if is evaluated before v-for in Vue 3, so conditions referencing the item alias fail or misbehave; wrap in a template or pre-filter instead.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for",
    "v-if"
  ]
},
{
  "id": 671,
  "type": "theoretical",
  "question": "What argument does a method handler receive by default when referenced as `@click=\"save\"`?",
  "options": [
    "No arguments ever",
    "The component instance",
    "The native Event object",
    "The current v-for item"
  ],
  "correctIndex": 2,
  "explanation": "Method references receive the event as first argument; inline statements can access it as $event.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 672,
  "type": "theoretical",
  "question": "What does `@click=\"save(item.id)\"` pass to save?",
  "options": [
    "The event only",
    "Nothing",
    "save itself",
    "The evaluated item.id expression result (call it with $event explicitly to get the event too)"
  ],
  "correctIndex": 3,
  "explanation": "An inline call evaluates its arguments in scope; the event is available as `$event` only if passed explicitly.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 673,
  "type": "theoretical",
  "question": "What does the `.passive` event modifier do?",
  "options": [
    "Marks the listener passive so the browser need not block scrolling to call preventDefault",
    "Stops propagation",
    "Makes it one-time",
    "Delays by one tick"
  ],
  "correctIndex": 0,
  "explanation": "Passive listeners promise not to cancel the event, improving scroll performance for touch/wheel handlers.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling",
    "performance"
  ]
},
{
  "id": 674,
  "type": "theoretical",
  "question": "What does `@keydown.enter` match?",
  "options": [
    "Any keyup",
    "Keydown where the key is Enter",
    "Only clicks on Enter text",
    "Form submission"
  ],
  "correctIndex": 1,
  "explanation": "Key modifiers filter the event by e.key aliases such as enter, esc, space and arrows.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 675,
  "type": "theoretical",
  "question": "What does `.exact` add to key/system modifiers?",
  "options": [
    "Exact string matching of keys",
    "Exact pixel coordinates",
    "The handler runs only when that exact modifier combination is pressed (no extra system keys)",
    "It disables all other handlers"
  ],
  "correctIndex": 2,
  "explanation": ".exact requires the pressed system-key set to equal the specified one, preventing e.g. Ctrl+Enter from triggering a plain Enter handler.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 676,
  "type": "theoretical",
  "question": "What do system modifiers `.ctrl`, `.alt`, `.shift`, `.meta` do?",
  "options": [
    "Only work with mouse events",
    "Open OS menus",
    "Change handler `this`",
    "Require that system key to be held (combined with .exact for exclusivity)"
  ],
  "correctIndex": 3,
  "explanation": "System modifiers gate the handler on keyboard state at event time; .exact additionally forbids other system keys.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 677,
  "type": "theoretical",
  "question": "What does `@submit.prevent` on a form guarantee?",
  "options": [
    "preventDefault() is called so the browser does not reload/navigate on submit",
    "Validation runs",
    "The form data is serialized",
    "All inputs become required"
  ],
  "correctIndex": 0,
  "explanation": "The prevent modifier removes the default submission behavior, leaving handling entirely to JavaScript.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling",
    "forms"
  ]
},
{
  "id": 678,
  "type": "theoretical",
  "question": "Can arbitrary event names be listened to with dynamic v-on arguments, e.g. `@[eventName]`?",
  "options": [
    "No, event names are static",
    "Yes, the argument is evaluated",
    "Only native events",
    "Only in Options API"
  ],
  "correctIndex": 1,
  "explanation": "Like v-bind, v-on arguments can be dynamic expressions, enabling generic handler attachment in render-style templates.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling",
    "directives"
  ]
},
{
  "id": 679,
  "type": "theoretical",
  "question": "What does `.capture` change about event order?",
  "options": [
    "It stops the event",
    "It makes the handler passive",
    "The listener runs during the capture phase, before bubble-phase listeners on ancestors",
    "It debounces clicks"
  ],
  "correctIndex": 2,
  "explanation": "Capture listeners intercept events on the way down before they reach the target/bubble back up.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 680,
  "type": "theoretical",
  "question": "What is `$event` in an inline handler expression?",
  "options": [
    "The component instance",
    "A slot prop",
    "The v-model value",
    "The native (or component-emitted) event object"
  ],
  "correctIndex": 3,
  "explanation": "Inline handler scope exposes the dispatched event as $event for explicit passing into functions.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling",
    "templates"
  ]
},
{
  "id": 681,
  "type": "theoretical",
  "question": "In `:class=\"{ active: isActive, big: isBig }\"`, when does old Vue merge with static class?",
  "options": [
    "They merge: static class plus truthy-keyed dynamic classes",
    "Static class is overwritten",
    "Dynamic object replaces static",
    "Only dynamic keys apply"
  ],
  "correctIndex": 0,
  "explanation": "Static and dynamic classes compose, so `class=\"btn\"` plus an object binding keeps btn and adds truthy keys.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 682,
  "type": "theoretical",
  "question": "How are `:style` keys written for CSS properties in JS objects?",
  "options": [
    "Must be kebab-case only",
    "CamelCase or kebab-case strings both work; Vue normalizes",
    "Only numbers",
    "Only CSS variables"
  ],
  "correctIndex": 1,
  "explanation": "Vue accepts camelCase style keys and kebab-case strings, converting them to the correct CSS property names (with vendor handling).",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 683,
  "type": "theoretical",
  "question": "What does an array `:style=\"[base, override]\"` do on conflicting properties?",
  "options": [
    "First wins",
    "Both are invalid",
    "Later objects override earlier ones for the same property",
    "It concatenates values with commas"
  ],
  "correctIndex": 2,
  "explanation": "Array style objects merge left-to-right, so later entries override earlier values for duplicate properties.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 684,
  "type": "theoretical",
  "question": "Can `:class` receive a nested array mixing strings, objects and conditionals?",
  "options": [
    "No, flat strings only",
    "Only computed values",
    "Only one object allowed",
    "Yes; arrays may nest and items can be strings or truthy-keyed objects"
  ],
  "correctIndex": 3,
  "explanation": "Class array syntax recursively normalizes strings, objects and nested arrays into a final class list.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 685,
  "type": "theoretical",
  "question": "What does `:style=\"{ color: isWarn ? 'red' : 'black' }\"` apply?",
  "options": [
    "One of the colors depending on isWarn at render",
    "A static red always",
    "Both colors",
    "It binds a class instead"
  ],
  "correctIndex": 0,
  "explanation": "Style values are ordinary reactive expressions; the ternary picks the value bound on each render.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 686,
  "type": "theoretical",
  "question": "How are CSS custom properties bound via :style?",
  "options": [
    "Kebab keys are impossible",
    "Keys like `\"--theme-color\"` (or via object) are set as custom properties",
    "Only class binding supports variables",
    "Vue renames them to classes"
  ],
  "correctIndex": 1,
  "explanation": "String keys starting with -- are passed through as CSS variables, enabling themed values from reactive state.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 687,
  "type": "theoretical",
  "question": "What happens to a dynamic class key whose value becomes falsy later?",
  "options": [
    "It stays because classes are sticky",
    "It becomes class=\"false\"",
    "Vue removes that class on the next patch",
    "Only the last key is removed"
  ],
  "correctIndex": 2,
  "explanation": "Class bindings are diffed each render, so keys flipping to falsy are removed from the element.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 688,
  "type": "theoretical",
  "question": "Does Vue auto-append `px` to numeric style values?",
  "options": [
    "Yes for all properties",
    "Only in scoped styles",
    "Never",
    "For some unit-measured properties it appends px; others (like font-weight/z-index) stay unitless"
  ],
  "correctIndex": 3,
  "explanation": "Numeric values for dimensional properties get px by default, while unitless properties keep the bare number.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 689,
  "type": "theoretical",
  "question": "How do static `style=\"...\"` and `:style` interact?",
  "options": [
    "They merge; dynamic bindings update/override matching properties",
    "Dynamic replaces static entirely",
    "Static is treated as fallback when dynamic is empty only",
    "Static must be removed for dynamic to work"
  ],
  "correctIndex": 0,
  "explanation": "Vue merges static inline style with the dynamic binding, letting reactive values override individual properties.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 690,
  "type": "theoretical",
  "question": "What is the benefit of binding classes from data instead of toggling classList manually?",
  "options": [
    "Bindings bypass CSS",
    "Manual DOM gets overwritten by re-renders; bindings are reapplied declaratively from state",
    "classList is banned in Vue",
    "Bindings are faster in all cases"
  ],
  "correctIndex": 1,
  "explanation": "Declarative bindings derive classes from state on every patch, so re-renders cannot desynchronize the DOM from the model.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding",
    "reactivity"
  ]
},
{
  "id": 691,
  "type": "theoretical",
  "question": "What does `v-model` on a text input sync by default for IME composition?",
  "options": [
    "Every keystroke including partial IME composition commits",
    "IME input is unsupported",
    "Vue handles composition events so Chinese/Japanese input does not commit prematurely",
    "Only .lazy works with IME"
  ],
  "correctIndex": 2,
  "explanation": "v-model listens for compositionend on IME-aware inputs, avoiding partial pinyin/kana values being treated as final text.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 692,
  "type": "theoretical",
  "question": "With checkboxes bound to one array model, what does unchecking do?",
  "options": [
    "Sets the whole model to false",
    "Toggles a boolean instead",
    "Empties the array",
    "Removes that checkbox's value from the array"
  ],
  "correctIndex": 3,
  "explanation": "Array checkbox models mirror the checked set: checking pushes the value, unchecking removes it.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 693,
  "type": "theoretical",
  "question": "What does a radio group v-model hold when none is selected initially?",
  "options": [
    "Whatever the bound ref holds initially (often null/undefined until user picks)",
    "The first radio value automatically",
    "\"none\" string",
    "false"
  ],
  "correctIndex": 0,
  "explanation": "Radio models simply reflect the bound variable; nothing is auto-selected unless the initial model value matches a radio.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 694,
  "type": "theoretical",
  "question": "What does `.number` do with a non-numeric suffix like \"12px\" (per parseFloat behavior)?",
  "options": [
    "Stores the raw string",
    "Stores 12 (parseFloat stops at suffix)",
    "Stores NaN always",
    "Rejects input"
  ],
  "correctIndex": 1,
  "explanation": ".number applies parseFloat when possible: \"12px\" becomes 12, while fully non-numeric input stays the original string.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 695,
  "type": "theoretical",
  "question": "For `<select v-model=\"picked\">` with `:value` objects, how is selection matched?",
  "options": [
    "By option label text",
    "By index",
    "By strict equality between model value and each option's bound value",
    "By value attribute serialized to string"
  ],
  "correctIndex": 2,
  "explanation": "Bound :value keeps object identity/type, and Vue selects the option whose value strictly equals the model.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 696,
  "type": "theoretical",
  "question": "What should a textarea use for its initial content when also using v-model?",
  "options": [
    "Inner text overrides the model",
    "Inner text becomes a second model",
    "Both are concatenated",
    "The model value; inner text is ignored (use placeholder for hints)"
  ],
  "correctIndex": 3,
  "explanation": "v-model owns the textarea value, so static inner text is ignored in favor of the bound variable.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 697,
  "type": "theoretical",
  "question": "What does `.lazy` change for a select/checkbox v-model?",
  "options": [
    "Sync waits for change event instead of input (relevant for text mainly)",
    "It disables the control",
    "It trims values",
    "It adds number casting"
  ],
  "correctIndex": 0,
  "explanation": ".lazy switches text-input sync from input to change; on other controls the native event already is change-like.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 698,
  "type": "theoretical",
  "question": "How does `v-model` handle a file input?",
  "options": [
    "Reading files into the model automatically",
    "It does not support file inputs for value binding; use change handlers/form-data",
    "Model holds the FileList reactively",
    "It uploads automatically"
  ],
  "correctIndex": 1,
  "explanation": "Security rules forbid setting file input values from script, so Vue documents handling files via change events and FormData.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 699,
  "type": "theoretical",
  "question": "What does `.trim` do on a text input model during sync?",
  "options": [
    "Trims on every render",
    "Only affects validation styling",
    "Removes leading/trailing whitespace from the stored model value on input",
    "Only works with .number"
  ],
  "correctIndex": 2,
  "explanation": "The trim modifier sanitizes the synced string so surrounding spaces do not enter the bound state.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 700,
  "type": "theoretical",
  "question": "Why bind select options with :value instead of static value for non-string data?",
  "options": [
    "Static values cannot exist",
    "v-model requires objects",
    "Select only supports strings",
    "Static attributes are always strings, losing object/number identity that :value preserves"
  ],
  "correctIndex": 3,
  "explanation": "Plain value attributes arrive as strings; bound :value preserves the original object/number for exact model matching.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms",
    "v-model"
  ]
},
{
  "id": 701,
  "type": "theoretical",
  "question": "What logical hierarchy does teleported content keep?",
  "options": [
    "It remains a logical child of its Teleport parent for inject/events/state, only physically moved in DOM",
    "It becomes a child of the target in Vue's tree",
    "It must be re-mounted at target",
    "It loses its parent context"
  ],
  "correctIndex": 0,
  "explanation": "Teleport moves DOM placement only; the component hierarchy for provide/inject, events and lifecycle stays where Teleport was written.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 702,
  "type": "theoretical",
  "question": "How do native events from teleported content reach logical ancestors' handlers?",
  "options": [
    "They bubble through physical DOM ancestors of the target",
    "They follow the logical tree (Vue adjusts propagation for teleported content)",
    "Events are dropped",
    "They only reach document"
  ],
  "correctIndex": 1,
  "explanation": "Vue preserves logical bubbling for teleported nodes, so a click handler on the logical parent still receives the event.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "event-handling"
  ]
},
{
  "id": 703,
  "type": "theoretical",
  "question": "What does toggling Teleport `disabled` from true to false do to its children's components?",
  "options": [
    "Remounts them fresh",
    "Hides them permanently",
    "Moves the same DOM/instances to the target, preserving state",
    "Copies content to both places"
  ],
  "correctIndex": 2,
  "explanation": "disabled toggles physical placement between the original spot and the target without recreating the subtree components.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 704,
  "type": "theoretical",
  "question": "What happens to reactive updates inside Teleport content?",
  "options": [
    "They freeze at teleport time",
    "Updates require remount",
    "Only the target container updates",
    "They update normally because the subtree is the same reactive tree"
  ],
  "correctIndex": 3,
  "explanation": "Teleport is a placement directive, not a snapshot: content remains part of the normal reactive render tree.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "reactivity"
  ]
},
{
  "id": 705,
  "type": "theoretical",
  "question": "What warning/behavior occurs when Teleport `to` matches no element?",
  "options": [
    "Vue warns that the target was not found and content may not appear correctly",
    "It silently renders in place always",
    "It creates a new div automatically",
    "It throws during setup always"
  ],
  "correctIndex": 0,
  "explanation": "The target selector must resolve to an existing element (or defer); a miss is a dev warning because placement cannot happen.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 706,
  "type": "theoretical",
  "question": "Can different Teleports target the same container?",
  "options": [
    "No, one per container",
    "Yes, multiple teleported fragments can append into one target in order",
    "Only from the same component",
    "Only to body"
  ],
  "correctIndex": 1,
  "explanation": "Targets are ordinary containers; several Teleport components may contribute fragments to the same destination element.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 707,
  "type": "theoretical",
  "question": "Why use Teleport for a modal instead of rendering it at the root by prop drilling?",
  "options": [
    "Teleport avoids v-if",
    "Modals cannot be components",
    "Teleport reuses logical parent context while escaping overflow/stacking contexts of ancestors",
    "It renders server-only"
  ],
  "correctIndex": 2,
  "explanation": "A modal rendered deep in a subtree can be clipped by overflow/transform ancestors; Teleport places it at body while keeping logical access to parent state/inject.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "provide-inject"
  ]
},
{
  "id": 708,
  "type": "theoretical",
  "question": "What SSR concern does Teleport `defer` address?",
  "options": [
    "Route guards",
    "CSS loading",
    "Promise resolution",
    "Hydration target may not exist on client at initial mount timing"
  ],
  "correctIndex": 3,
  "explanation": "With defer, Teleport waits until after mount to resolve its target, avoiding misses when the container renders later in the same tree.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "ssr"
  ]
},
{
  "id": 709,
  "type": "theoretical",
  "question": "Does a v-if inside Teleport still control the teleported child?",
  "options": [
    "Yes, Teleport wraps normal conditional rendering in its subtree",
    "No, Teleport disables v-if",
    "v-if moves the Teleport itself",
    "Only disabled works with v-if"
  ],
  "correctIndex": 0,
  "explanation": "Teleport only relocates its rendered children; directives like v-if inside operate as usual on the child subtree.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "v-if"
  ]
},
{
  "id": 710,
  "type": "theoretical",
  "question": "What does Teleport to=\"body\" NOT change about a child component?",
  "options": [
    "Its DOM parent",
    "Its lifecycle",
    "Its props",
    "Its logical parent/inject chain"
  ],
  "correctIndex": 1,
  "explanation": "Props, inject resolution and lifecycle all follow the logical tree; only physical DOM placement differs.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "provide-inject"
  ]
},
{
  "id": 711,
  "type": "theoretical",
  "question": "What kinds of async dependencies can Suspense wait for in its default slot?",
  "options": [
    "Only timers",
    "Only router navigation",
    "Async setup() components and async components (defineAsyncComponent) in its subtree",
    "Only fetch() calls not awaited anywhere"
  ],
  "correctIndex": 2,
  "explanation": "Suspense tracks pending async setup/async-component dependencies declared in its default subtree until they resolve.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "composition-api"
  ]
},
{
  "id": 712,
  "type": "theoretical",
  "question": "What events can a Suspense boundary emit to listeners (with experimental API availability)?",
  "options": [
    "Router events",
    "Only DOM click events",
    "Nothing at all in any version",
    "onPending/onResolve/onFallback as component emits in newer Vue"
  ],
  "correctIndex": 3,
  "explanation": "Newer Vue exposes Suspense lifecycle events (pending/resolve/fallback) so parents can react to boundary state transitions.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 713,
  "type": "theoretical",
  "question": "What happens to the fallback slot when a nested async dep resolves but the outer default slot still has another pending dep?",
  "options": [
    "The boundary keeps showing fallback until its whole default subtree is ready",
    "Fallback is replaced partially sibling-by-sibling",
    "Fallback shows compiled content early",
    "Nothing renders"
  ],
  "correctIndex": 0,
  "explanation": "A boundary is atomic: fallback stays until every pending dependency in that default slot resolves.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 714,
  "type": "theoretical",
  "question": "What is required for an async setup() component besides Suspense?",
  "options": [
    "Nothing—top-level await works anywhere",
    "An ancestor Suspense boundary (dev warns otherwise) so pending state has somewhere to go",
    "A KeepAlive wrapper",
    "A Teleport target"
  ],
  "correctIndex": 1,
  "explanation": "Async setup suspends rendering; without a Suspense ancestor there is no fallback boundary to display while it pends.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "composition-api"
  ]
},
{
  "id": 715,
  "type": "theoretical",
  "question": "How does Suspense interact with SSR streaming?",
  "options": [
    "Does not support SSR",
    "SSR always waits for all promises before any HTML",
    "Server rendering can stream fallback/resolved segments as async deps complete",
    "Suspense disables hydration"
  ],
  "correctIndex": 2,
  "explanation": "On the server Suspense boundaries resolve independently, allowing streamed HTML where ready sections arrive first.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "ssr"
  ]
},
{
  "id": 716,
  "type": "theoretical",
  "question": "What happens when a new async dependency appears under an already-resolved Suspense (key change)?",
  "options": [
    "It always shows fallback again",
    "It keeps the old content forever silently",
    "It crashes",
    "Suspense switches back to fallback while the new subtree pends (unless nested boundaries isolate it)"
  ],
  "correctIndex": 3,
  "explanation": "Re-suspending the default slot returns the boundary to its pending/fallback state until the new dependency settles.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 717,
  "type": "theoretical",
  "question": "What defines the boundary of what Suspense waits on?",
  "options": [
    "Its default slot subtree only",
    "The whole app",
    "Only direct children's templates",
    "Only components with await in template"
  ],
  "correctIndex": 0,
  "explanation": "Async deps are collected from the default slot's subtree; content outside that slot (like fallback) is not awaited.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 718,
  "type": "theoretical",
  "question": "Can Suspense's fallback itself contain an async setup component without its own boundary?",
  "options": [
    "Yes freely",
    "No; it would suspend the same boundary/error—wrap it in its own Suspense",
    "Only at root",
    "Only server-side"
  ],
  "correctIndex": 1,
  "explanation": "An async component in fallback has no default-slot boundary of its own, so it needs a nested Suspense to pend independently.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 719,
  "type": "theoretical",
  "question": "What slot names does Suspense define?",
  "options": [
    "`loading` only",
    "`header` and `footer`",
    "`default` and `fallback`",
    "Only unnamed content"
  ],
  "correctIndex": 2,
  "explanation": "Suspense renders its default slot when ready and its fallback slot while pending.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "slots"
  ]
},
{
  "id": 720,
  "type": "theoretical",
  "question": "Why group several async components under one Suspense instead of one boundary each?",
  "options": [
    "Grouping always faster",
    "Fallbacks cannot nest",
    "Suspense only allows one child",
    "One boundary shows a single fallback until all grouped deps are ready, coordinating a whole section's loading state"
  ],
  "correctIndex": 3,
  "explanation": "Boundary granularity controls loading UX: one boundary for a section prevents piecemeal flicker of its parts.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "performance"
  ]
},
{
  "id": 721,
  "type": "theoretical",
  "question": "What happens to a cached KeepAlive child's DOM when it is deactivated?",
  "options": [
    "It is detached/cached and reinserted on reactivation, preserving state and DOM",
    "It is destroyed",
    "It moves to body",
    "It is serialized to localStorage"
  ],
  "correctIndex": 0,
  "explanation": "KeepAlive parks the subtree (detached DOM, live instance) so reactivating restores exact state and scroll/DOM details.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 722,
  "type": "theoretical",
  "question": "What forms can KeepAlive `include`/`exclude` take?",
  "options": [
    "Only a single string",
    "String, comma string, RegExp, or array of names/patterns",
    "CSS classes",
    "File paths"
  ],
  "correctIndex": 1,
  "explanation": "Names are matched flexibly: string/list/regex forms all filter by component name, with exclude taking precedence in conflicts.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 723,
  "type": "theoretical",
  "question": "Why must KeepAlive's direct child usually be a single dynamic component (or keyed v-if elements)?",
  "options": [
    "KeepAlive can wrap any fragment content equally",
    "CSS requirement",
    "Caching keys off each direct child's identity; multiple/fragment children cannot be cached reliably",
    "Router requires it"
  ],
  "correctIndex": 2,
  "explanation": "KeepAlive caches by direct-child component identity, so dynamic `:is` (or keyed single children) is the supported pattern.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "components"
  ]
},
{
  "id": 724,
  "type": "theoretical",
  "question": "When does `onActivated` run for a first-time component inside KeepAlive?",
  "options": [
    "Never on first mount",
    "Only on server",
    "Only on deactivation",
    "After onMounted, also on first activation"
  ],
  "correctIndex": 3,
  "explanation": "First appearance runs mounted then activated; later reactivations run activated without remounting.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "lifecycle"
  ]
},
{
  "id": 725,
  "type": "theoretical",
  "question": "What is a typical use of onActivated beyond first mount?",
  "options": [
    "Refreshing stale data when a cached view becomes visible again",
    "Creating the component",
    "Server rendering",
    "Registering routes"
  ],
  "correctIndex": 0,
  "explanation": "Reactivation is the moment to reconcile a cached view with fresher external data, since mounted will not re-run.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "lifecycle"
  ]
},
{
  "id": 726,
  "type": "theoretical",
  "question": "What does KeepAlive do when `include` does not match a child on switch-away?",
  "options": [
    "Caches it anyway",
    "It is not cached, so it unmounts normally (no deactivated state retention)",
    "It teleports to body",
    "It errors in production"
  ],
  "correctIndex": 1,
  "explanation": "Unmatched components bypass the cache and follow normal unmount/remount, losing local state on return.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 727,
  "type": "theoretical",
  "question": "How is KeepAlive commonly paired with Vue Router views?",
  "options": [
    "Never; incompatible",
    "KeepAlive replaces the router",
    "Wrap `<router-view>` component slot in KeepAlive, often keyed by route, to cache visited pages",
    "Only with hash history"
  ],
  "correctIndex": 2,
  "explanation": "RouterView's rendered component becomes KeepAlive's child, so navigating away deactivates rather than destroys page state.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "vue-router"
  ]
},
{
  "id": 728,
  "type": "theoretical",
  "question": "What does the `max` prop's eviction order do when the cache is full?",
  "options": [
    "Evicts the most recently used",
    "Throws an error",
    "Clears the whole cache",
    "Evicts the least-recently-cached entry (LRU-style) to make room"
  ],
  "correctIndex": 3,
  "explanation": "Beyond max, KeepAlive drops the least recently used cached component, bounding memory while keeping recent views warm.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "performance"
  ]
},
{
  "id": 729,
  "type": "theoretical",
  "question": "What happens to effects/watchers in a deactivated KeepAlive subtree?",
  "options": [
    "They stay alive but the component is hidden; onActivated/onDeactivated mark visibility transitions",
    "They are stopped permanently",
    "They run only on server",
    "They are cloned"
  ],
  "correctIndex": 0,
  "explanation": "The instance is parked, not destroyed: its effects persist and lifecycle hooks signal hide/show instead of mount/unmount.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "lifecycle"
  ]
},
{
  "id": 730,
  "type": "theoretical",
  "question": "Why give dynamic KeepAlive children stable keys when component type stays the same but route params change?",
  "options": [
    "Keys are irrelevant",
    "A changed key creates a distinct cache entry/instance for the new params instead of reusing the old view state",
    "Keys disable caching",
    "Key forces SSR"
  ],
  "correctIndex": 1,
  "explanation": "Same component type with new params would otherwise reuse the cached instance; keying by route identity separates those views.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "vue-router"
  ]
},
{
  "id": 731,
  "type": "theoretical",
  "question": "What does the `name` prop on Transition change?",
  "options": [
    "Component name",
    "DOM id",
    "Prefix for generated transition classes (e.g. fade-enter-active) instead of default v-*",
    "Slot name"
  ],
  "correctIndex": 2,
  "explanation": "Named transitions namespace their six phase classes, letting several different animations coexist with distinct CSS.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 732,
  "type": "theoretical",
  "question": "What do `duration` and `type` props on Transition control?",
  "options": [
    "Nothing; CSS always wins",
    "Server timeout",
    "Route timing",
    "Explicit duration and whether transition/animation timing decides completion"
  ],
  "correctIndex": 3,
  "explanation": "duration/type let JS-driven or mixed transitions signal when they finish instead of relying solely on CSS events.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 733,
  "type": "theoretical",
  "question": "For a JS-hook transition with `:css=\"false\"`, how does a leave hook signal completion?",
  "options": [
    "By calling the provided `done` callback when finished",
    "By returning a value",
    "Automatically after nextTick",
    "By removing the element manually only"
  ],
  "correctIndex": 0,
  "explanation": "Without CSS, Vue waits for done() from enter/leave hooks before completing removal/insertion sequencing.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 734,
  "type": "theoretical",
  "question": "What does TransitionGroup's `move` class (name-move) do?",
  "options": [
    "Moves DOM to body",
    "Applied for FLIP move animations when keyed items reorder",
    "Renames items",
    "Removes leaving items"
  ],
  "correctIndex": 1,
  "explanation": "Vue tracks item positions and applies the move class to animate reordering smoothly.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 735,
  "type": "theoretical",
  "question": "Why must TransitionGroup children have stable keys for move animations?",
  "options": [
    "Keys style items",
    "Keys enable v-for",
    "Vue matches old/new positions by key to compute movement; unstable keys break the mapping",
    "Keys sort items"
  ],
  "correctIndex": 2,
  "explanation": "Movement is computed per keyed identity; without keys Vue cannot tell which item moved where.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions",
    "v-for"
  ]
},
{
  "id": 736,
  "type": "theoretical",
  "question": "What default tag does TransitionGroup render as when no `tag` is given?",
  "options": [
    "div",
    "div",
    "span",
    "ul"
  ],
  "correctIndex": 3,
  "explanation": "TransitionGroup defaults to a ul wrapper (configurable via tag), and its default slot supplies the keyed items.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 737,
  "type": "theoretical",
  "question": "What does `appear` on Transition additionally do?",
  "options": [
    "Applies enter transition classes on initial mount too",
    "Makes element visible on server",
    "Prevents leave animations",
    "Forces reflow every render"
  ],
  "correctIndex": 0,
  "explanation": "Without appear, initial render skips enter classes; with it, first insertion animates like later toggles.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 738,
  "type": "theoretical",
  "question": "Which elements can Transition animate directly?",
  "options": [
    "Any text node",
    "A single element/component child (v-if/v-show/dynamic component)",
    "Multiple roots",
    "Only <div>"
  ],
  "correctIndex": 1,
  "explanation": "Transition wraps exactly one child at a time; multiple roots or lists need components/TransitionGroup instead.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions",
    "components"
  ]
},
{
  "id": 739,
  "type": "theoretical",
  "question": "What is the purpose of `-to` and `-active` classes in an enter sequence?",
  "options": [
    "Server/client variants",
    "Only debugging",
    "-from/-to are start/end states; -active carries timing/easing for the whole phase",
    "They toggle display"
  ],
  "correctIndex": 2,
  "explanation": "Enter goes from-state (applied then removed) to to-state under the active class's transition timing, a two-frame handoff.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 740,
  "type": "theoretical",
  "question": "How does mode=\"out-in\" sequence a component swap?",
  "options": [
    "Both animate simultaneously",
    "It disables leave",
    "New enters before old",
    "Old leaves completely before new enters"
  ],
  "correctIndex": 3,
  "explanation": "out-in serializes swap: leave finishes, then enter starts, preventing overlap of the two components.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 741,
  "type": "theoretical",
  "question": "What object does a custom directive hook receive as its second argument?",
  "options": [
    "A binding object with value, oldValue, arg, modifiers, instance and dir",
    "The component instance only",
    "The route",
    "A DOMRect"
  ],
  "correctIndex": 0,
  "explanation": "The binding descriptor carries the directive expression's current/previous values plus static arg/modifiers and context.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 742,
  "type": "theoretical",
  "question": "What do `beforeMount` and `mounted` differ on for custom directives?",
  "options": [
    "Nothing",
    "beforeMount runs before insertion into parent; mounted runs after insertion",
    "beforeMount is server-only",
    "mounted runs before setup"
  ],
  "correctIndex": 1,
  "explanation": "The pair brackets insertion: setup work needing final DOM layout belongs in mounted, preparation in beforeMount.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "lifecycle"
  ]
},
{
  "id": 743,
  "type": "theoretical",
  "question": "When does a custom directive's `updated` hook run?",
  "options": [
    "At setup",
    "Only on unmount",
    "After the host component's element (and children) updated, even if the bound value did not change",
    "Only when arg changes"
  ],
  "correctIndex": 2,
  "explanation": "updated fires on host updates generally; hooks must compare binding.value/oldValue themselves if they only care about value changes.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 744,
  "type": "theoretical",
  "question": "What cleanup hook runs before a custom-directive element is removed?",
  "options": [
    "afterLeave",
    "created",
    "mounted again",
    "beforeUnmount (Vue 3 directive hook), mirroring component teardown timing"
  ],
  "correctIndex": 3,
  "explanation": "beforeUnmount is the directive's teardown point for removing listeners/observers it attached manually.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "lifecycle"
  ]
},
{
  "id": 745,
  "type": "theoretical",
  "question": "How is a directive registered app-wide?",
  "options": [
    "`app.directive(\"focus\", {...})` then used as `v-focus`",
    "By adding it to props",
    "Only via mixins",
    "Through CSS"
  ],
  "correctIndex": 0,
  "explanation": "app.directive registers a global directive definition usable in any template of that app.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 746,
  "type": "theoretical",
  "question": "How does `<script setup>` name a locally available custom directive?",
  "options": [
    "Any const object is auto-directive",
    "A binding named `vFocus` is usable as `v-focus` in that SFC template",
    "Directives must be global",
    "Via defineProps"
  ],
  "correctIndex": 1,
  "explanation": "The v* naming convention in script setup registers a directive for that component's template only.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "sfc"
  ]
},
{
  "id": 747,
  "type": "theoretical",
  "question": "What is `binding.oldValue` on first mount of a directive?",
  "options": [
    "The initial value",
    "The element",
    "undefined until the first update",
    "The arg string"
  ],
  "correctIndex": 2,
  "explanation": "There is no previous expression value at mount, so oldValue is undefined and hooks compare accordingly.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 748,
  "type": "theoretical",
  "question": "What does a plain-function directive definition `(el, binding) => {...}` shorthand cover?",
  "options": [
    "Only mounted",
    "Only created",
    "Only unmounted",
    "Both mounted and updated (called on mount and on host update)"
  ],
  "correctIndex": 3,
  "explanation": "A function directive is invoked like updated/mounted combined, running after insertion and after each host update.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 749,
  "type": "theoretical",
  "question": "Can custom directives access the owning component instance?",
  "options": [
    "Yes via binding.instance",
    "No",
    "Only in devtools",
    "Only through props"
  ],
  "correctIndex": 0,
  "explanation": "binding.instance is the component instance using the directive, useful for context-aware behavior (with care about coupling).",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "components"
  ]
},
{
  "id": 750,
  "type": "theoretical",
  "question": "When would a custom directive be preferred over a component for DOM behavior?",
  "options": [
    "For all reusable UI",
    "For behavior inseparable from a native element (focus, tooltip positioning, drag) without wrapper markup",
    "For routing",
    "For state management"
  ],
  "correctIndex": 1,
  "explanation": "Directives operate directly on elements without wrapper DOM, fitting low-level behaviors that components would obscure.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "components"
  ]
},
{
  "id": 751,
  "type": "theoretical",
  "question": "How are lifecycle hooks merged when a mixin and component both define `mounted`?",
  "options": [
    "Component replaces the mixin hook",
    "Only the last mixin runs",
    "Both run: mixin hooks first, then the component's",
    "Hook order is reverse registration"
  ],
  "correctIndex": 2,
  "explanation": "Lifecycle options are merged into arrays, with mixin hooks executing before the component's own hook.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "lifecycle"
  ]
},
{
  "id": 752,
  "type": "theoretical",
  "question": "How are conflicting `methods` from a mixin and component resolved?",
  "options": [
    "Both are called",
    "Vue errors on conflict",
    "The mixin's wins",
    "The component's method wins for the same key"
  ],
  "correctIndex": 3,
  "explanation": "Function-valued options merge by key with the component overriding the mixin, unlike lifecycle hooks which compose.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 753,
  "type": "theoretical",
  "question": "How are `watch` options from a mixin and component combined for the same key?",
  "options": [
    "Both handlers run (watchers compose as arrays)",
    "Component's replaces mixin's",
    "Only first defined runs",
    "Watchers are disabled on conflict"
  ],
  "correctIndex": 0,
  "explanation": "Watch entries merge into handler arrays, so mixin and component watchers for one property both fire.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "watchers"
  ]
},
{
  "id": 754,
  "type": "theoretical",
  "question": "What does `extends` do in an Options API component?",
  "options": [
    "Extends a CSS class",
    "Merges another plain options object (like a mixin but singular base) with component options winning conflicts",
    "Extends the DOM",
    "Inherits from a class only"
  ],
  "correctIndex": 1,
  "explanation": "extends is single-object option inheritance merged before mixins/local options, with local values taking precedence.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "options-api"
  ]
},
{
  "id": 755,
  "type": "theoretical",
  "question": "What is a major maintainability drawback of mixins?",
  "options": [
    "They cannot share lifecycle code",
    "Mixins always duplicate DOM",
    "Implicit dependencies/conflicts between mixin and component make data flow hard to trace",
    "Mixins require TypeScript"
  ],
  "correctIndex": 2,
  "explanation": "Mixins inject invisible state/methods/hooks, so tracing where a property or handler came from becomes difficult at scale.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 756,
  "type": "theoretical",
  "question": "How does Vue 3 treat globally registered mixins via `app.mixin`?",
  "options": [
    "They are removed",
    "They become composables",
    "They only apply to root",
    "They still merge into every component's options (rarely advised)"
  ],
  "correctIndex": 3,
  "explanation": "Global mixins merge into all components, which is why targeted composables/provide are preferred for app-wide behavior.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 757,
  "type": "theoretical",
  "question": "How does the Composition API address the mixin tracing problem?",
  "options": [
    "Explicit composable imports/returns make dependencies visible to the caller",
    "By banning reuse",
    "By global mixins",
    "By duplicating code"
  ],
  "correctIndex": 0,
  "explanation": "Composables are explicit function calls with visible returns, so state and effects can be traced to their source.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "composables"
  ]
},
{
  "id": 758,
  "type": "theoretical",
  "question": "When a mixin defines a prop and the component also defines it, which declaration wins?",
  "options": [
    "Mixin's, always",
    "Component's declaration wins for the same prop key",
    "Vue merges types",
    "It errors in dev and produces a union"
  ],
  "correctIndex": 1,
  "explanation": "Prop options merge by key with the using component overriding mixin declarations, matching method-option precedence.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "props"
  ]
},
{
  "id": 759,
  "type": "theoretical",
  "question": "Can a mixin be a plain object with `data` as a function in Vue 3?",
  "options": [
    "No, data must be an object literal",
    "Only arrow data works",
    "Yes, same data-function rule as components so each instance gets fresh state",
    "Mixins cannot have data"
  ],
  "correctIndex": 2,
  "explanation": "Mixin data follows component rules: a function returning a fresh object per instance, then merged with local data.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "options-api"
  ]
},
{
  "id": 760,
  "type": "theoretical",
  "question": "What merge strategy applies to custom options in Vue 3 mixins?",
  "options": [
    "Custom merges using default child-wins unless a strategy is set on vue's config (config.optionMergeStrategies was Vue2)",
    "Custom options are ignored",
    "All custom options concatenate",
    "Vue 3 removed global optionMergeStrategies; default is child-overrides for custom keys"
  ],
  "correctIndex": 3,
  "explanation": "Vue 3 dropped global merge-strategy customization; unspecified options default to the component value overriding mixin values.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "options-api"
  ]
},
{
  "id": 761,
  "type": "theoretical",
  "question": "In Options API, how are `methods` bound when extracted and called later?",
  "options": [
    "Methods are auto-bound to the component instance",
    "Unbound; `this` becomes undefined/global",
    "Methods receive props as this",
    "They bind to the DOM element"
  ],
  "correctIndex": 0,
  "explanation": "Vue binds methods to the instance, so `const fn = this.method; fn()` still operates on the component.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api"
  ]
},
{
  "id": 762,
  "type": "theoretical",
  "question": "What is the old Vue 2 `destroyed` hook called in Vue 3 Options API?",
  "options": [
    "onDestroyed",
    "unmounted",
    "removed",
    "teardown"
  ],
  "correctIndex": 1,
  "explanation": "Vue 3 renamed destroyed/beforeDestroy to unmounted/beforeUnmount for consistency with the Composition API names.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "lifecycle"
  ]
},
{
  "id": 763,
  "type": "theoretical",
  "question": "Where does Options API expose reactive data on the instance?",
  "options": [
    "On window",
    "Only in templates",
    "Only via this.$data and directly by key (proxy)",
    "Via props only"
  ],
  "correctIndex": 2,
  "explanation": "Data keys are proxied onto the instance, so this.count reads/writes the reactive property and $data holds the object.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "reactivity"
  ]
},
{
  "id": 764,
  "type": "theoretical",
  "question": "How does Options API `computed` differ from calling a method each render?",
  "options": [
    "Identical behavior",
    "Methods are cached",
    "Computed runs async",
    "Computed caches based on reactive deps; methods re-run per render"
  ],
  "correctIndex": 3,
  "explanation": "The computed option creates cached derived values invalidated by dependency changes, unlike per-render method calls.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "computed"
  ]
},
{
  "id": 765,
  "type": "theoretical",
  "question": "What does the `watch` option handler receive for a dotted path like `\"user.name\"`?",
  "options": [
    "New and old values of user.name, with this bound to instance",
    "Only the user object",
    "The event",
    "The route"
  ],
  "correctIndex": 0,
  "explanation": "Path watchers resolve the nested value and deliver (newVal, oldVal) with instance-bound invocation.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "watchers"
  ]
},
{
  "id": 766,
  "type": "theoretical",
  "question": "Which Options API option was removed in Vue 3 (filters aside)?",
  "options": [
    "`beforeCreate`",
    "Event args option `$listeners` was merged/removed as separate property (attrs include listeners)",
    "mounted",
    "props"
  ],
  "correctIndex": 1,
  "explanation": "Vue 3 merged $listeners into $attrs: listeners are ordinary fallthrough attrs, so components no longer read a separate $listeners.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "emits"
  ]
},
{
  "id": 767,
  "type": "theoretical",
  "question": "In Options API, when is `mounted` a safe place for DOM measurements?",
  "options": [
    "Always during SSR",
    "Only before render",
    "After initial DOM insertion on the client, unlike created",
    "Never; use updated"
  ],
  "correctIndex": 2,
  "explanation": "mounted follows first patch on the client, so refs/DOM exist there (server rendering has no mounted).",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "lifecycle"
  ]
},
{
  "id": 768,
  "type": "theoretical",
  "question": "How are Options API `props` different from internal data in update flow?",
  "options": [
    "Props are writable local state",
    "Props are copied once at creation",
    "Props update via this.$emit",
    "Props come from parent and changes flow down by parent re-render with new values"
  ],
  "correctIndex": 3,
  "explanation": "Props are read-only inputs refreshed by the parent; internal data is instance-owned mutable state.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "props"
  ]
},
{
  "id": 769,
  "type": "theoretical",
  "question": "What does Options API provide for accessing the root/app instance historically?",
  "options": [
    "this.$root still exists pointing to root component instance",
    "Root access was removed entirely",
    "Window.app",
    "this.$parent is root"
  ],
  "correctIndex": 0,
  "explanation": "$root remains for root-instance access, though provide/inject and stores are preferred over reaching up the tree.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api"
  ]
},
{
  "id": 770,
  "type": "theoretical",
  "question": "Why group related logic by option type in Options API can hurt large components?",
  "options": [
    "It is always fine",
    "Options can span data/computed/watch/methods for one feature across distant blocks",
    "Options prohibit reuse",
    "Methods cannot call computed"
  ],
  "correctIndex": 1,
  "explanation": "Splitting by option kind scatters one feature across the object, motivating composition-style organization for complex logic.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "composition-api"
  ]
},
{
  "id": 771,
  "type": "theoretical",
  "question": "In a plain `setup(props, context)` function, what does context expose?",
  "options": [
    "The route",
    "DOM elements",
    "attrs, slots and emit (no this)",
    "Global mixins"
  ],
  "correctIndex": 2,
  "explanation": "The setup context provides slots/attrs/emit without relying on `this`, mirroring instance capabilities in functional form.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api"
  ]
},
{
  "id": 772,
  "type": "theoretical",
  "question": "What must setup() return in a non-SFC component for its template/render to use state?",
  "options": [
    "Props only",
    "The instance",
    "A Promise always",
    "A render function, or bindings object that the template/render accesses"
  ],
  "correctIndex": 3,
  "explanation": "Returning a render function uses closure state directly; returning a bindings object exposes it to a compiled template with same-name resolution.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api"
  ]
},
{
  "id": 773,
  "type": "theoretical",
  "question": "How many times does setup() run per component instance?",
  "options": [
    "Once, before created-phase equivalents complete",
    "Every render",
    "On each prop change",
    "Only on server"
  ],
  "correctIndex": 0,
  "explanation": "Setup is initialization: it runs once per instance, establishing refs/effects that later updates reuse.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "lifecycle"
  ]
},
{
  "id": 774,
  "type": "theoretical",
  "question": "What is `this` inside setup()? ",
  "options": [
    "The component instance proxy",
    "undefined in module/strict context (no instance as this)",
    "The parent",
    "The DOM root"
  ],
  "correctIndex": 1,
  "explanation": "Composition API deliberately avoids `this`; instance access goes through explicit APIs like getCurrentInstance when needed.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api"
  ]
},
{
  "id": 775,
  "type": "theoretical",
  "question": "Why is destructuring reactive props careless in classic setup without 3.5 transform?",
  "options": [
    "It is always safe",
    "Props cannot be destructured",
    "Plain destructuring snapshots values and loses reactivity unless using toRefs/getters",
    "Destructuring creates refs automatically"
  ],
  "correctIndex": 2,
  "explanation": "Pre-3.5 destructured props are plain values frozen at setup; toRefs or getter access preserves updates (3.5+ destructuring is special-cased).",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "props"
  ]
},
{
  "id": 776,
  "type": "theoretical",
  "question": "What does `getCurrentInstance()` enable inside setup and why is direct use discouraged?",
  "options": [
    "A replacement for props",
    "DOM querying",
    "Route access",
    "Access to internal instance for advanced integrations; discouraged because it couples to internals"
  ],
  "correctIndex": 3,
  "explanation": "It exposes the internal instance (uid, proxy, etc.) for framework-level code; app code should prefer props/attrs/emits/composables.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "lifecycle"
  ]
},
{
  "id": 777,
  "type": "theoretical",
  "question": "How do Composition API hooks handle cleanup compared with Options methods?",
  "options": [
    "Cleanup hooks (onUnmounted/onBeforeUnmount) are registered alongside creation in the same function",
    "No cleanup is needed",
    "Cleanup only via beforeDestroy",
    "Only server needs cleanup"
  ],
  "correctIndex": 0,
  "explanation": "Creating and disposing in one composable (onMounted/onUnmounted pairs) keeps resource lifecycles colocated.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "lifecycle"
  ]
},
{
  "id": 778,
  "type": "theoretical",
  "question": "Can setup() be async without Suspense in a plain (non-SFC) component?",
  "options": [
    "Yes fully",
    "It suspends like async setup: needs Suspense boundary for pending UI",
    "Only in tests",
    "Only with defineAsyncComponent"
  ],
  "correctIndex": 1,
  "explanation": "Async setup behaves the same in render-function components: an ancestor Suspense handles the pending/fallback state.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "suspense"
  ]
},
{
  "id": 779,
  "type": "theoretical",
  "question": "What does `<script setup>` compile away compared with manual setup()?",
  "options": [
    "Hooks",
    "Reactivity",
    "Boilerplate for exposing bindings, props/emits macros and name inference",
    "Templates"
  ],
  "correctIndex": 2,
  "explanation": "script setup is syntactic sugar: top-level bindings are automatically exposed and macros replace manual declarations.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "sfc"
  ]
},
{
  "id": 780,
  "type": "theoretical",
  "question": "How should shared logic be organized in Composition API large components?",
  "options": [
    "One giant setup with everything",
    "Global variables",
    "Expand mixins",
    "Extract feature composables called from setup, composing their returned state"
  ],
  "correctIndex": 3,
  "explanation": "Feature-shaped composables keep related state/effects together and independently testable, the main organizational win over options.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "composables"
  ]
},
{
  "id": 781,
  "type": "theoretical",
  "question": "What does a plain (unscoped) `<style>` block in an SFC do?",
  "options": [
    "Its selectors are global to the document once the SFC is included",
    "Applies only to its own template",
    "It is removed at build",
    "It only styles slots"
  ],
  "correctIndex": 0,
  "explanation": "Unscoped styles are treated as ordinary global CSS, so authors must namespace selectors to avoid leaking styles.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 782,
  "type": "theoretical",
  "question": "What does `:slotted(selector)` in scoped SFC styles target?",
  "options": [
    "Parent elements",
    "Elements passed via slots from the parent, which scoped styles normally cannot reach",
    "Only the root",
    "Server-rendered text"
  ],
  "correctIndex": 1,
  "explanation": "Slotted content carries parent scope, so :slotted() is the scoped-style escape hatch for styling slot-provided elements.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "slots"
  ]
},
{
  "id": 783,
  "type": "theoretical",
  "question": "What does `:global(selector)` inside scoped styles do?",
  "options": [
    "Scopes to body only",
    "Scopes to parent",
    "Opts that selector out of scoping (true global rule)",
    "Disables CSS"
  ],
  "correctIndex": 2,
  "explanation": ":global() marks a rule as intentionally global even inside a scoped block, for elements like teleported overlays.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 784,
  "type": "theoretical",
  "question": "What does `lang=\"scss\"` on an SFC style/script block require?",
  "options": [
    "Nothing; preprocessors are built in",
    "Only production builds",
    "Vue runtime support",
    "A configured preprocessor (e.g. sass package) and Vite integration"
  ],
  "correctIndex": 3,
  "explanation": "lang attributes delegate to external preprocessors; missing packages cause build errors rather than silent fallback.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "vite"
  ]
},
{
  "id": 785,
  "type": "theoretical",
  "question": "What does `<style src=\"./reset.css\">` do?",
  "options": [
    "Loads the external stylesheet as that SFC block",
    "Imports a JS module",
    "Registers a component",
    "Nothing at runtime only dev"
  ],
  "correctIndex": 0,
  "explanation": "src pulls an external file into the block at build time, a way to share plain CSS without copying it in.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 786,
  "type": "theoretical",
  "question": "Are `<script>` and `<script setup>` allowed together in one SFC?",
  "options": [
    "Never",
    "Yes: plain script for options/name/export, setup for composition logic",
    "Only one script tag per file",
    "Only in Vue 2"
  ],
  "correctIndex": 1,
  "explanation": "A normal script block can coexist with script setup, typically holding default export options like name while setup holds logic.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "composition-api"
  ]
},
{
  "id": 787,
  "type": "theoretical",
  "question": "What does Vue SFC HMR preserve on a template-only edit?",
  "options": [
    "Nothing; full reload always",
    "State resets to defaults",
    "Component state is preserved when only template/style hot-updates",
    "Only devtools updates"
  ],
  "correctIndex": 2,
  "explanation": "SFC HMR patches template/styles in place, keeping instance state—one reason SFCs are pleasant to develop.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "vite"
  ]
},
{
  "id": 788,
  "type": "theoretical",
  "question": "What are custom blocks in an SFC (e.g. `<i18n>`)?",
  "options": [
    "Standard Vue blocks",
    "Route definitions",
    "Slots",
    "Non-standard top-level blocks processed by custom Vite plugins/tooling"
  ],
  "correctIndex": 3,
  "explanation": "Any extra top-level block is a custom block for tooling (i18n JSON, docs) to extract; Vue core ignores unknown blocks.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "vite"
  ]
},
{
  "id": 789,
  "type": "theoretical",
  "question": "Why does scoped styling add a data attribute like `data-v-1a2b3c`?",
  "options": [
    "It suffixes selectors with the attribute so rules only match this component's elements",
    "For analytics",
    "To register the component",
    "For SSR ids"
  ],
  "correctIndex": 0,
  "explanation": "The per-component hash attribute scopes selectors without CSS-modules renaming, trading a specificity bump for simplicity.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 790,
  "type": "theoretical",
  "question": "In an SFC, when are top-level `import`s hoisted/available?",
  "options": [
    "Only after mount",
    "They are module imports evaluated before setup runs, available to setup/template glue",
    "Only in templates via script text",
    "Imports are runtime calls"
  ],
  "correctIndex": 1,
  "explanation": "SFC script is a module: imports execute at module load and their bindings feed setup and (for script setup) template scope.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "composition-api"
  ]
},
{
  "id": 791,
  "type": "theoretical",
  "question": "What does each ref returned by `toRefs(reactiveObj)` link to?",
  "options": [
    "A snapshot copy of that property",
    "A computed cache",
    "The same reactive property, staying in sync both ways",
    "The parent component"
  ],
  "correctIndex": 2,
  "explanation": "toRefs creates refs bound to the source object's properties, so writing ref.value updates the object and vice versa.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 792,
  "type": "theoretical",
  "question": "What does `toRef(obj, \"key\")` return when key is absent?",
  "options": [
    "It throws immediately",
    "The whole object",
    "A reactive empty object",
    "A ref whose value is undefined until the property appears/changes"
  ],
  "correctIndex": 3,
  "explanation": "toRef binds to a possibly-missing property; reads yield undefined and later assignments through the ref create the key reactively.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 793,
  "type": "theoretical",
  "question": "What happens when `toRefs` is passed a plain (non-reactive) object?",
  "options": [
    "Refs are created but are not linked to reactive updates (dev warning that source should be reactive)",
    "It magically makes it reactive",
    "It returns undefined",
    "It clones deeply"
  ],
  "correctIndex": 0,
  "explanation": "Linkage requires a reactive source; plain-object refs hold detached values and Vue warns the input is not reactive.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "reactivity"
  ]
},
{
  "id": 794,
  "type": "theoretical",
  "question": "How does `toRefs(readonlyObj)` behave?",
  "options": [
    "Refs become writable freely",
    "Returned refs are readonly views of those properties",
    "It unwraps to raw",
    "It throws"
  ],
  "correctIndex": 1,
  "explanation": "toRefs preserves readonly-ness: refs derived from a readonly proxy reject writes like the source.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "readonly"
  ]
},
{
  "id": 795,
  "type": "theoretical",
  "question": "Can you pass `toRefs(state)` result directly to a function expecting many refs?",
  "options": [
    "Only via props",
    "No, toRefs returns plain values",
    "Yes, each property is an independent ref to pass along",
    "Only one ref at a time"
  ],
  "correctIndex": 2,
  "explanation": "The returned object is a bag of refs, ideal for returning from composables or spreading into templates without losing sync.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "composables"
  ]
},
{
  "id": 796,
  "type": "theoretical",
  "question": "What does `toRef(() => props.count)` (getter form) give a composable?",
  "options": [
    "A one-time snapshot",
    "An emit",
    "A readonly copy",
    "A ref that tracks the getter result while keeping reactivity"
  ],
  "correctIndex": 3,
  "explanation": "Getter-based toRef turns a reactive-producing function into a ref, keeping composable inputs live when props change.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "props"
  ]
},
{
  "id": 797,
  "type": "theoretical",
  "question": "Does reassigning a whole nested object through a toRef write back to the source property?",
  "options": [
    "Yes; ref.value = newObj replaces the source property reactively",
    "No, refs only read",
    "Only primitives can be written",
    "Writes go to a copy"
  ],
  "correctIndex": 0,
  "explanation": "toRef refs are two-way bindings to the property slot, including object replacement, which still notifies dependents.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "reactive"
  ]
},
{
  "id": 798,
  "type": "theoretical",
  "question": "Why is `const { count } = toRefs(props)` safer than plain destructuring of props in classic setup?",
  "options": [
    "It is identical",
    "toRefs props become refs that track parent updates, while plain destructuring freezes values",
    "Props are reactive objects specially",
    "Destructuring props is banned"
  ],
  "correctIndex": 1,
  "explanation": "Aliasing props toRefs entries preserves the reactive link per property; plain destructuring copies current primitives.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "props"
  ]
},
{
  "id": 799,
  "type": "theoretical",
  "question": "What does `toRefs` do with keys added to the reactive object later?",
  "options": [
    "Existing returned object gains them",
    "It throws",
    "toRefs snapshots keys at call time; new keys need a new toRefs/toRef call",
    "New keys appear as refs automatically"
  ],
  "correctIndex": 2,
  "explanation": "toRefs enumerates current keys once, so later-added properties are not retroactively in the returned bag.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "reactive"
  ]
},
{
  "id": 800,
  "type": "theoretical",
  "question": "How is `toRef(sourceRef)` different from `toRef(obj, key)`?",
  "options": [
    "No meaningful difference",
    "toRef(obj,key) ignores reactivity",
    "toRef(ref) unwraps permanently",
    "toRef on a ref returns a ref linked to its .value through the same container semantics"
  ],
  "correctIndex": 3,
  "explanation": "Both forms create property-bound refs: for a ref source the bound slot is its value, preserving two-way sync.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "ref"
  ]
},
{
  "id": 801,
  "type": "theoretical",
  "question": "What does `shallowReadonly(obj)` make readonly?",
  "options": [
    "Only the top-level object; nested objects stay mutable",
    "Everything deeply",
    "Only arrays",
    "Nothing, it is a ref"
  ],
  "correctIndex": 0,
  "explanation": "shallowReadonly freezes the root proxy's writes while nested objects remain plain/mutable, mirroring shallowReactive depth.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 802,
  "type": "theoretical",
  "question": "What does `isReadonly(x)` return for a ref wrapping a readonly object?",
  "options": [
    "false always",
    "true if the ref/proxy chain is readonly",
    "undefined",
    "The raw value"
  ],
  "correctIndex": 1,
  "explanation": "isReadonly unwraps enough to report readonly proxies and readonly refs, useful when normalizing MaybeRefOrGetter inputs.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "ref"
  ]
},
{
  "id": 803,
  "type": "theoretical",
  "question": "Can a readonly proxy be used as a template data source?",
  "options": [
    "No, templates forbid readonly",
    "Only after toRaw",
    "Yes, reading/effects work normally; only writes are blocked/warned",
    "Only on server"
  ],
  "correctIndex": 2,
  "explanation": "Readonly wraps reads with tracking intact, so templates render it; mutation attempts warn and are ignored.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "templates"
  ]
},
{
  "id": 804,
  "type": "theoretical",
  "question": "What does `readonly(ref)` produce?",
  "options": [
    "A plain snapshot",
    "An error",
    "A reactive copy",
    "A readonly ref whose .value writes are blocked but reads track the original"
  ],
  "correctIndex": 3,
  "explanation": "Wrapping a ref in readonly returns a ref-like readonly view, the standard way to provide shared state read-only.",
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
  "question": "When a nested write is attempted on a deep readonly proxy, what happens in dev?",
  "options": [
    "A warning is issued and the write is blocked",
    "It succeeds silently",
    "The root is unfrozen",
    "Only arrays warn"
  ],
  "correctIndex": 0,
  "explanation": "Deep readonly recursively wraps nested reads, so ro.nested.x = ... warns and leaves the value unchanged.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 806,
  "type": "theoretical",
  "question": "Does `toRaw(readonlyObj)` bypass readonly protection?",
  "options": [
    "Yes intentionally",
    "It returns the raw target, so mutating it bypasses the proxy (escape hatch)",
    "ToRaw keeps readonly",
    "ToRaw clones"
  ],
  "correctIndex": 1,
  "explanation": "toRaw unwraps any proxy, readonly included; code holding the raw reference can mutate it, which is why readonly is a convention guard, not security.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "reactivity"
  ]
},
{
  "id": 807,
  "type": "theoretical",
  "question": "What does providing `readonly(state)` achieve for descendants?",
  "options": [
    "They get a snapshot",
    "SSR only",
    "Live updates with writes blocked/warned, centralizing mutations in the provider",
    "They can mutate via inject anyway equally"
  ],
  "correctIndex": 2,
  "explanation": "Descendants react to provider changes through the readonly view while accidental writes warn instead of corrupting shared state.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "provide-inject"
  ]
},
{
  "id": 808,
  "type": "theoretical",
  "question": "Is a readonly object still reactive when its underlying source changes?",
  "options": [
    "No, frozen at wrap time",
    "Only arrays",
    "Only before mount",
    "Yes, if wrapping a reactive source, reads track and updates flow through"
  ],
  "correctIndex": 3,
  "explanation": "readonly(ref/reactive) is a live view: source mutations still notify readers, writes through the view are the only blocked direction.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "reactivity"
  ]
},
{
  "id": 809,
  "type": "theoretical",
  "question": "What should code do instead of assigning to a readonly prop object's nested field?",
  "options": [
    "Emit an event / call a provided updater so the owner changes state",
    "Mutate anyway in prod",
    "Use toRaw silently",
    "Readonly errors are expected flow"
  ],
  "correctIndex": 0,
  "explanation": "Readonly signals ownership: request changes via events/actions instead of writing through the shared view.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "props"
  ]
},
{
  "id": 810,
  "type": "theoretical",
  "question": "What does `isProxy(x)` distinguish from isReadonly/isReactive?",
  "options": [
    "Nothing, synonyms",
    "isProxy is true for both reactive and readonly proxies; the others report the flavor",
    "isProxy only refs",
    "isProxy checks DOM"
  ],
  "correctIndex": 1,
  "explanation": "isProxy is the umbrella check, while isReactive/isReadonly tell which kind of proxy (or ref-unwrapped proxy) it is.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "reactive"
  ]
},
{
  "id": 811,
  "type": "theoretical",
  "question": "How does watchEffect collect dependencies on later runs?",
  "options": [
    "Same fixed set forever",
    "It merges all historical deps",
    "Each run re-tracks reads, dropping deps no longer read in that execution",
    "Dependencies are declared statically"
  ],
  "correctIndex": 2,
  "explanation": "Effects recollect per run, so conditional branches attach/detach dependencies dynamically as execution paths change.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect",
    "reactivity"
  ]
},
{
  "id": 812,
  "type": "theoretical",
  "question": "What does the cleanup function passed to watchEffect's callback receive/do?",
  "options": [
    "It is a DOM node",
    "It is the effect result",
    "It stops the effect immediately",
    "An onCleanup registrar whose callbacks run before re-run and on stop"
  ],
  "correctIndex": 3,
  "explanation": "watchEffect(fn) passes onCleanup so timers/requests from the previous run are torn down before the next run.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 813,
  "type": "theoretical",
  "question": "What does `flush: \"sync\"` do to watchEffect?",
  "options": [
    "Runs immediately/synchronously whenever a dependency changes",
    "Runs after DOM patch",
    "Debounces 300ms",
    "Only server"
  ],
  "correctIndex": 0,
  "explanation": "Sync flush re-runs the effect inside the write that triggered it, useful for manual DOM sync but prone to loops if careless.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 814,
  "type": "theoretical",
  "question": "What does `watchPostEffect` do compared with default watchEffect?",
  "options": [
    "Identical identical",
    "Post-flush: runs after DOM updates (like flush:\"post\")",
    "Sync flush variant",
    "Server only"
  ],
  "correctIndex": 1,
  "explanation": "watchPostEffect is watchEffect with post flush, so DOM reads in the effect see updated output.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 815,
  "type": "theoretical",
  "question": "What does `watchSyncEffect` do compared with default watchEffect?",
  "options": [
    "Post-flush variant",
    "Never runs initially",
    "Sync variant: re-runs immediately on dependency change",
    "Only for refs"
  ],
  "correctIndex": 2,
  "explanation": "watchSyncEffect is the sync-flush watchEffect alias, re-running inside the triggering write.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 816,
  "type": "theoretical",
  "question": "Why can watchEffect trigger itself infinitely?",
  "options": [
    "It cannot",
    "Cleanup prevents loops always",
    "Effects are async",
    "Writing a dependency it reads re-schedules the effect immediately"
  ],
  "correctIndex": 3,
  "explanation": "An effect that writes what it reads creates a self-triggering cycle, the classic watchEffect footgun requiring different sources or guards.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect",
    "watchers"
  ]
},
{
  "id": 817,
  "type": "theoretical",
  "question": "What return value handling does watchEffect's stop handle give?",
  "options": [
    "Calling it stops future re-runs and runs cleanups",
    "It pauses one tick",
    "It returns current value",
    "It mounts the effect"
  ],
  "correctIndex": 0,
  "explanation": "Like watch, watchEffect returns a stop function; calling it detaches the effect and executes registered cleanups.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 818,
  "type": "theoretical",
  "question": "When is watchEffect's first run in a component?",
  "options": [
    "After unmount",
    "Immediately during setup (collecting deps), subject to flush timing for DOM-dependent effects",
    "Only on click",
    "Only when a prop changes"
  ],
  "correctIndex": 1,
  "explanation": "The effect executes once right away to harvest dependencies; post-flush variants defer DOM-sensitive work until after mount/render.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect",
    "lifecycle"
  ]
},
{
  "id": 819,
  "type": "theoretical",
  "question": "How do watchEffect cleanups interact with component unmount?",
  "options": [
    "Cleanups are dropped",
    "Cleanups run only on re-run",
    "Registered cleanups run on stop/unmount, mirroring onUnmounted disposal",
    "Unmounted effects keep running"
  ],
  "correctIndex": 2,
  "explanation": "Component-scoped effects are stopped on unmount, which invokes their onCleanup callbacks for final teardown.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect",
    "lifecycle"
  ]
},
{
  "id": 820,
  "type": "theoretical",
  "question": "Which task is watchEffect NOT suited for?",
  "options": [
    "Syncing a derived DOM attribute from refs",
    "Logging dep changes (no old value needed)",
    "Fetching when a query ref changes",
    "Replacing a computed for a pure derived value used in templates"
  ],
  "correctIndex": 3,
  "explanation": "Pure derivations belong in computed (cached, value-returning); watchEffect is for side effects without needing old/new pairs.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect",
    "computed"
  ]
},
{
  "id": 821,
  "type": "theoretical",
  "question": "What queue does nextTick callbacks/continuations join?",
  "options": [
    "The post-render job queue resolved after the current flush/next microtask checkpoint",
    "setTimeout macrotask queue",
    "Network queue",
    "Animation frame queue only"
  ],
  "correctIndex": 0,
  "explanation": "nextTick resolves after Vue has flushed pending render jobs, so awaiting it guarantees DOM reflecting prior state writes.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 822,
  "type": "theoretical",
  "question": "Why is reading a DOM measurement right after a state change unreliable synchronously?",
  "options": [
    "DOM reads are banned",
    "The re-render patch is queued asynchronously; the DOM still shows old state until flush",
    "nextTick is required by law",
    "Measurements only work in onMounted"
  ],
  "correctIndex": 1,
  "explanation": "State writes schedule renders rather than patching immediately, so await nextTick() before measuring the updated layout.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "reactivity"
  ]
},
{
  "id": 823,
  "type": "theoretical",
  "question": "What does `await nextTick()` guarantee about component updates?",
  "options": [
    "All future updates forever",
    "Server promises resolved",
    "Pending updates queued so far have been flushed to the DOM",
    "Events replayed"
  ],
  "correctIndex": 2,
  "explanation": "The promise resolves after the current job flush, a checkpoint many tests/components rely on before asserting DOM.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 824,
  "type": "theoretical",
  "question": "When multiple nextTick callbacks are registered, in what order do they run?",
  "options": [
    "Reverse order",
    "DOM order",
    "Random",
    "Registration order within the flush"
  ],
  "correctIndex": 3,
  "explanation": "Callbacks queue FIFO after the flush, preserving the order code awaited/registered them.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 825,
  "type": "theoretical",
  "question": "How does nextTick interact with v-if toggling and ref DOM queries?",
  "options": [
    "After toggling show=true, the new node exists only after nextTick flush",
    "New element queryable immediately",
    "Query returns previous node until unmount",
    "nextTick creates the element"
  ],
  "correctIndex": 0,
  "explanation": "Conditional creation is part of the pending patch, so synchronous querySelector misses it until the flush completes.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "v-if"
  ]
},
{
  "id": 826,
  "type": "theoretical",
  "question": "Can nextTick be used outside components (e.g. in a composable utility)?",
  "options": [
    "No, component-only",
    "Yes, it is a general nextTick scheduling API independent of instances",
    "Only in onMounted",
    "Only in tests"
  ],
  "correctIndex": 1,
  "explanation": "nextTick is app-level scheduling utility, usable wherever code needs a post-flush checkpoint.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "composables"
  ]
},
{
  "id": 827,
  "type": "theoretical",
  "question": "What does nextTick resolve to when passed a callback that returns a value?",
  "options": [
    "The callback is ignored",
    "undefined always (callback form has no return channel)",
    "The returned promise resolves with the callback result (when using the promise form analogously)",
    "The DOM element"
  ],
  "correctIndex": 2,
  "explanation": "Promise-form nextTick().then chains naturally; callback form simply schedules the callback after flush.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 828,
  "type": "theoretical",
  "question": "Why do Vue Test Utils tests often `await nextTick()` after trigger?",
  "options": [
    "It speeds tests",
    "It replaces assertions",
    "It mounts stubs",
    "DOM/state assertions need the queued post-trigger flush to settle"
  ],
  "correctIndex": 3,
  "explanation": "Async rendering means assertions after interactions must await the flush (trigger itself returns a promise for this reason).",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "testing"
  ]
},
{
  "id": 829,
  "type": "theoretical",
  "question": "Does nextTick wait for watcher post-flush effects queued in the same cycle?",
  "options": [
    "Yes, post-flush jobs are part of the flush nextTick awaits",
    "Never",
    "Only sync watchers",
    "Only in dev"
  ],
  "correctIndex": 0,
  "explanation": "Post-flush watchers run as part of the same flush, so nextTick continuations see their DOM effects too.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "watchers"
  ]
},
{
  "id": 830,
  "type": "theoretical",
  "question": "What is wrong with busy-waiting (while loop) for a DOM update instead of nextTick?",
  "options": [
    "Nothing",
    "It blocks the event loop so the queued flush can never run",
    "It is faster",
    "It forces sync rendering"
  ],
  "correctIndex": 1,
  "explanation": "Render jobs are microtask-scheduled; blocking the loop starves them, whereas awaiting nextTick yields control to let the flush happen.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "reactivity"
  ]
},
{
  "id": 831,
  "type": "theoretical",
  "question": "What does the named route `router.push({ name: \"user\", params: { id: 7 } })` do?",
  "options": [
    "Matches by component name",
    "Reloads the page",
    "Navigates to the route record named user building its path from params",
    "Sets a query only"
  ],
  "correctIndex": 2,
  "explanation": "Named navigation resolves the record by name and interpolates params into its path pattern, avoiding hand-built URLs.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 832,
  "type": "theoretical",
  "question": "What is the difference between `router.push` and `router.replace`?",
  "options": [
    "push reloads, replace does not",
    "replace is for query only",
    "Both add entries",
    "push adds a history entry (Back returns); replace swaps the current entry"
  ],
  "correctIndex": 3,
  "explanation": "History semantics differ: push creates a new back-stack entry while replace overwrites the current one.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 833,
  "type": "theoretical",
  "question": "What does `route.query` contain vs `route.params`?",
  "options": [
    "params are path-pattern segments; query is the ?k=v part parsed as strings/arrays",
    "Both are URL segments",
    "query is hash",
    "params are POST body"
  ],
  "correctIndex": 0,
  "explanation": "Path params come from :param patterns in the path, while query values come from the URL search string.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 834,
  "type": "theoretical",
  "question": "What does a route record's `meta` field provide?",
  "options": [
    "HTML meta tags only",
    "Arbitrary per-record data (requiresAuth, title) read via route.meta in guards",
    "Component props",
    "CSS"
  ],
  "correctIndex": 1,
  "explanation": "meta is free-form record metadata, conventionally checked in guards for auth/layout/title behavior.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 835,
  "type": "theoretical",
  "question": "What can a beforeEach guard do besides allow/block?",
  "options": [
    "Only log",
    "Reload automatically",
    "Return false to cancel, a route location to redirect, or nothing/true to proceed",
    "Mount components"
  ],
  "correctIndex": 2,
  "explanation": "Guard returns steer navigation: false cancels, a location redirects, undefined/true continues.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 836,
  "type": "theoretical",
  "question": "What does `props: true` on a route record do?",
  "options": [
    "Passes all props",
    "Requires TypeScript",
    "Enables SSR",
    "Maps route params to component props"
  ],
  "correctIndex": 3,
  "explanation": "With props:true the matched params become component props, avoiding useRoute() in the page component.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router",
    "props"
  ]
},
{
  "id": 837,
  "type": "theoretical",
  "question": "What is a nested (child) route used for?",
  "options": [
    "Render child views inside a parent component's nested <router-view> with combined paths",
    "Duplicate routes",
    "Fallback redirects",
    "Query parsing"
  ],
  "correctIndex": 0,
  "explanation": "Children render into the parent's inner router-view and inherit the parent path prefix, structuring layouts.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router",
    "components"
  ]
},
{
  "id": 838,
  "type": "theoretical",
  "question": "What does the catch-all `:pathMatch(.*)*` pattern do?",
  "options": [
    "Matches nothing",
    "Captures any otherwise-unmatched path for a 404 route",
    "Matches only root",
    "Validates params"
  ],
  "correctIndex": 1,
  "explanation": "A catch-all param record placed last handles unknown URLs, typically rendering a NotFound view.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 839,
  "type": "theoretical",
  "question": "How do you reactively read the current fullPath in a component?",
  "options": [
    "route.fullPath once at setup only",
    "window.location polling only",
    "useRoute() route object is reactive; watch/computed on route.fullPath updates",
    "Router emits no changes"
  ],
  "correctIndex": 2,
  "explanation": "The route object from useRoute is reactive, so computeds/watchers on its fields track navigation.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router",
    "reactivity"
  ]
},
{
  "id": 840,
  "type": "theoretical",
  "question": "What does `scrollBehavior`'s savedPosition argument provide?",
  "options": [
    "Query object",
    "The new route params",
    "A DOM element",
    "Scroll restoration data for back/forward (history position) when returning false keeps browser behavior off"
  ],
  "correctIndex": 3,
  "explanation": "On history navigation Vue Router passes savedPosition so apps can restore scroll instead of resetting top.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 841,
  "type": "theoretical",
  "question": "What does `defineStore(\"id\", () => {...})` (setup store) return from the setup function?",
  "options": [
    "State refs/reactive, getters (computed), and actions returned become the store surface",
    "Only actions",
    "DOM elements",
    "Route records"
  ],
  "correctIndex": 0,
  "explanation": "Setup stores expose whatever setup returns: refs become state, computeds become getters, functions become actions.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 842,
  "type": "theoretical",
  "question": "What does `storeToRefs(store)` preserve that destructuring loses?",
  "options": [
    "Nothing",
    "Reactivity for state and getters when destructured",
    "Action bindings",
    "SSR"
  ],
  "correctIndex": 1,
  "explanation": "storeToRefs converts state/getters to refs so destructured bindings stay reactive; actions should be destructured directly (they are bound).",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 843,
  "type": "theoretical",
  "question": "What happens when the same Pinia store id is used by two components?",
  "options": [
    "Two independent stores",
    "Error on second use",
    "They share one store instance (singleton per pinia/app)",
    "Each gets a copy per mount"
  ],
  "correctIndex": 2,
  "explanation": "Pinia stores are singletons per id within an app, so components share the same reactive state object.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 844,
  "type": "theoretical",
  "question": "What does `$reset()` do on an options store?",
  "options": [
    "Clears localStorage",
    "Removes getters",
    "Unregisters the store",
    "Restores state to initial values by re-running state()"
  ],
  "correctIndex": 3,
  "explanation": "$reset reinitializes options-store state to the state() defaults, handy for logout/test isolation.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 845,
  "type": "theoretical",
  "question": "What does subscribing via `store.$subscribe(cb)` observe?",
  "options": [
    "State mutations (with options like detached/shared)",
    "Route changes",
    "DOM clicks",
    "Build events"
  ],
  "correctIndex": 0,
  "explanation": "$subscribe callbacks fire on state mutations with the mutation descriptor, akin to watchers scoped to the store.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia",
    "watchers"
  ]
},
{
  "id": 846,
  "type": "theoretical",
  "question": "How does a Pinia plugin extend stores?",
  "options": [
    "It cannot",
    "pinia.use(({store}) => {...}) can add properties/actions/subscriptions to each store",
    "Plugins are routes",
    "Only devtools uses plugins"
  ],
  "correctIndex": 1,
  "explanation": "Plugins hook store creation to augment stores (persistence, logging) without editing each definition.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 847,
  "type": "theoretical",
  "question": "What does `$patch` with a function do differently from the object form?",
  "options": [
    "Nothing",
    "It requires actions",
    "It receives draft state and may mutate nested fields, then applies as one patch",
    "It clones to raw"
  ],
  "correctIndex": 2,
  "explanation": "Function patch gives mutable draft access for nested edits while still notifying subscribers once per patch.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 848,
  "type": "theoretical",
  "question": "Where must `createPinia()` be installed?",
  "options": [
    "In every component",
    "In localStorage",
    "On the router only",
    "On the app via app.use(pinia) before stores are used in components"
  ],
  "correctIndex": 3,
  "explanation": "The pinia instance provides store scope to the app; useStore calls resolve against the installed (or active) pinia.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 849,
  "type": "theoretical",
  "question": "What is the role of Pinia actions regarding `this`?",
  "options": [
    "Actions are methods bound to the store, so this refers to store state/getters/other actions",
    "Actions cannot use this",
    "Actions are plain functions detached",
    "This is the component"
  ],
  "correctIndex": 0,
  "explanation": "Store actions run with store-bound this, enabling cross-field updates inside an action like a method on the store object.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 850,
  "type": "theoretical",
  "question": "How does Pinia integrate with Vue Devtools?",
  "options": [
    "Not at all",
    "Stores appear in Devtools with state inspection and time-travel/snapshot features when plugin/devtools setup is used",
    "Devtools replaces Pinia",
    "Only in tests"
  ],
  "correctIndex": 1,
  "explanation": "Pinia registers its stores with Vue Devtools so state/getters/actions can be inspected and manipulated during development.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia",
    "devtools"
  ]
},
{
  "id": 851,
  "type": "theoretical",
  "question": "What does the Vue Devtools component tree show for a selected component?",
  "options": [
    "Only its HTML",
    "CSS rules",
    "Props, emits/events, injected values, setup state and rendered DOM hierarchy",
    "Route table"
  ],
  "correctIndex": 2,
  "explanation": "Selecting a tree node reveals its reactive/prop/inject state because Devtools reads the live instance data.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 852,
  "type": "theoretical",
  "question": "Why does Devtools require a development build / devtools hook?",
  "options": [
    "Production inlines it",
    "Only Chrome supports it",
    "It needs internet",
    "Devtools hooks into __VUE_DEVTOOLS_GLOBAL_HOOK__ which development builds expose; production apps do not register the same introspection"
  ],
  "correctIndex": 3,
  "explanation": "The extension communicates through the global hook installed by dev Vue builds, so inspection/editing is a development affordance.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 853,
  "type": "theoretical",
  "question": "What can be edited live in the Devtools state panel?",
  "options": [
    "Local ref/reactive values of the selected component, reflecting immediately in the app",
    "Built assets",
    "Source files on disk",
    "Git history"
  ],
  "correctIndex": 0,
  "explanation": "Devtools can write back to instance state, making the running app a live laboratory for values.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "ref"
  ]
},
{
  "id": 854,
  "type": "theoretical",
  "question": "What does the Devtools timeline record?",
  "options": [
    "Only network requests",
    "Component events, Pinia mutations, router navigation and custom timed entries during the session",
    "Coverage reports",
    "Build steps"
  ],
  "correctIndex": 1,
  "explanation": "Timeline layers capture framework-level events over time, correlating renders, stores and navigation in development.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 855,
  "type": "theoretical",
  "question": "How does Devtools find a component from the page DOM?",
  "options": [
    "By CSS class",
    "By guessing filename",
    "Select-element/picker mode highlights the owning component instance for hovered DOM",
    "Only via search input"
  ],
  "correctIndex": 2,
  "explanation": "The picker maps DOM nodes back to their component instances, bridging rendered output and source component identity.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 856,
  "type": "theoretical",
  "question": "What does Devtools show for a component's emitted events?",
  "options": [
    "Nothing",
    "Build warnings",
    "Only native DOM events",
    "Emitted event names and payloads in the component inspector/timeline"
  ],
  "correctIndex": 3,
  "explanation": "Events tab lists custom emits with payloads, verifying child-to-parent communication without console logging.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "emits"
  ]
},
{
  "id": 857,
  "type": "theoretical",
  "question": "How can Devtools help diagnose an unexpected re-render?",
  "options": [
    "Performance/render tracking and component inspection show update causes in development",
    "It cannot",
    "It auto-fixes renders",
    "Only timeline in production"
  ],
  "correctIndex": 0,
  "explanation": "Render/perf inspection reveals which components updated and why, complementing onRenderTriggered debugging.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "performance"
  ]
},
{
  "id": 858,
  "type": "theoretical",
  "question": "What prerequisite besides the extension helps Devtools attach to a Vite Vue app?",
  "options": [
    "Hash history",
    "The app must run a Vue build with devtools enabled (default in dev) and the extension/standalone must connect",
    "SSR disabled",
    "TypeScript mandatory"
  ],
  "correctIndex": 1,
  "explanation": "Dev builds expose the hook Devtools needs; production builds strip the instrumentation, so dev servers are the normal target.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "vite"
  ]
},
{
  "id": 859,
  "type": "theoretical",
  "question": "What does editing a prop value in Devtools do?",
  "options": [
    "Changes parent source permanently",
    "Recompiles the SFC",
    "Overrides the value locally for inspection until next parent render (props remain parent-owned)",
    "Updates all instances"
  ],
  "correctIndex": 2,
  "explanation": "Devtools writes into the live instance view for debugging; the parent remains owner and will overwrite on its next update.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "props"
  ]
},
{
  "id": 860,
  "type": "theoretical",
  "question": "What diagnostic does Devtools give for a KeepAlive cached component?",
  "options": [
    "Nothing",
    "It teleports",
    "It is deleted from tree",
    "It can be selected while deactivated, showing its preserved state and activated/deactivated status"
  ],
  "correctIndex": 3,
  "explanation": "Cached instances stay inspectable in Devtools, verifying state retention across deactivation.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "keep-alive"
  ]
},
{
  "id": 861,
  "type": "theoretical",
  "question": "What does `shallowMount` do compared with `mount` in Vue Test Utils?",
  "options": [
    "Stubs child components by default, focusing on the component under test",
    "Mounts without DOM",
    "Runs only server-side",
    "Skips setup"
  ],
  "correctIndex": 0,
  "explanation": "Shallow rendering replaces children with stubs so tests isolate the unit's own template/logic from descendants.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 862,
  "type": "theoretical",
  "question": "What does `wrapper.find(\".msg\")` return when no element matches?",
  "options": [
    "null",
    "An ErrorWrapper/DOMWrapper representing not-found that throws on many accesses (exists() false)",
    "undefined silently usable",
    "The root wrapper"
  ],
  "correctIndex": 1,
  "explanation": "find returns a wrapper even on miss; exists() is the safe check before asserting text/attributes.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 863,
  "type": "theoretical",
  "question": "What does `wrapper.emitted(\"save\")` return in Vue Test Utils?",
  "options": [
    "The last payload only",
    "Boolean",
    "Array of payload arrays for each save emit (or undefined if none)",
    "DOM nodes"
  ],
  "correctIndex": 2,
  "explanation": "emitted(event) collects every emit's argument array, letting tests assert counts and payloads precisely.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "emits"
  ]
},
{
  "id": 864,
  "type": "theoretical",
  "question": "What does `mount(Component, { props: {...} })` configure?",
  "options": [
    "Global CSS",
    "Router",
    "Slots only",
    "Props passed to the root component as if a parent rendered it"
  ],
  "correctIndex": 3,
  "explanation": "Mount options mirror parent rendering: props, slots, stubs, global plugins/provides can all be supplied.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "props"
  ]
},
{
  "id": 865,
  "type": "theoretical",
  "question": "Why await `wrapper.trigger(\"click\")` in tests?",
  "options": [
    "It returns a promise resolving after Vue's nextTick flush, so assertions see updated DOM",
    "Trigger is synchronous DOM only",
    "It waits for network",
    "It mounts lazy components"
  ],
  "correctIndex": 0,
  "explanation": "Vue updates asynchronously after events; awaiting trigger/setValue aligns assertions with the flushed render.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "nextTick"
  ]
},
{
  "id": 866,
  "type": "theoretical",
  "question": "What does providing `global.plugins: [pinia]` in mount options do?",
  "options": [
    "Nothing",
    "Installs Pinia (or any plugin) for the mounted tree, like app.use",
    "Adds CSS",
    "Stubs children"
  ],
  "correctIndex": 1,
  "explanation": "Mount global plugins/provides replicate app-level setup so inject/store-dependent components render in tests.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "pinia"
  ]
},
{
  "id": 867,
  "type": "theoretical",
  "question": "What is the role of `wrapper.vm` in Vue Test Utils?",
  "options": [
    "It is the DOM element",
    "It sets props",
    "It exposes the component instance for state/method assertions",
    "It is the router"
  ],
  "correctIndex": 2,
  "explanation": "vm gives access to setup state/methods via the instance proxy, useful when DOM assertions are insufficient.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 868,
  "type": "theoretical",
  "question": "How are parent-provided slots tested with mount options?",
  "options": [
    "Cannot",
    "Slots are stubbed always",
    "Only via DOM editing",
    "Pass `slots: { default: \"<p>hi</p>\" }` (or functions) in mount options"
  ],
  "correctIndex": 3,
  "explanation": "Mount slots option renders parent content as written, verifying fallback/scoped behavior from the parent side.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "slots"
  ]
},
{
  "id": 869,
  "type": "theoretical",
  "question": "What does `wrapper.setProps({ count: 2 })` simulate?",
  "options": [
    "Parent re-rendering the root with new prop values",
    "Typing into input",
    "Internal mutation",
    "Teleport"
  ],
  "correctIndex": 0,
  "explanation": "setProps updates root props as a parent would, then flushes, enabling prop-change assertions.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "props"
  ]
},
{
  "id": 870,
  "type": "theoretical",
  "question": "Why prefer querying by stable test ids/data-testid over CSS structure in component tests?",
  "options": [
    "CSS queries are banned",
    "Resilient selectors survive markup refactors while still targeting rendered output",
    "Test ids render visually",
    "They bypass reactivity"
  ],
  "correctIndex": 1,
  "explanation": "Semantic/test-id queries decouple tests from incidental structure, reducing brittle failures after template cleanup.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 871,
  "type": "theoretical",
  "question": "What must match between server HTML and client initial render for successful hydration?",
  "options": [
    "Nothing",
    "Timestamps may differ freely",
    "Structure and text must match the server output or Vue warns/falls back to client rendering for mismatches",
    "Only root tag must match"
  ],
  "correctIndex": 2,
  "explanation": "Hydration adopts server DOM assuming identical output; divergences (time/random) cause mismatch warnings and re-render of affected nodes.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 872,
  "type": "theoretical",
  "question": "What does `renderToString` produce?",
  "options": [
    "A client bundle",
    "A Vue app instance",
    "A JSON payload only",
    "An HTML string of the server-rendered app"
  ],
  "correctIndex": 3,
  "explanation": "renderToString walks the SSR app on the server and serializes its rendered HTML for the response.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 873,
  "type": "theoretical",
  "question": "Why must SSR apps use `createSSRApp` instead of `createApp` for hydration?",
  "options": [
    "createSSRApp marks the app for hydration-compatible mounting instead of fresh client render",
    "createApp cannot render",
    "SSR forbids setup",
    "Only bundler difference"
  ],
  "correctIndex": 0,
  "explanation": "The SSR-aware factory sets up hydration behavior so the client attaches to server DOM rather than replacing it.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 874,
  "type": "theoretical",
  "question": "What state must be serialized for client hydration after server data fetching?",
  "options": [
    "Nothing, client refetches always",
    "Fetched state transferred (e.g. window.__INITIAL_STATE__/payload) so client renders identical content without refetch flash",
    "Only routes",
    "CSS only"
  ],
  "correctIndex": 1,
  "explanation": "Server-fetched data is embedded in the payload so hydration renders the same values the server used.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 875,
  "type": "theoretical",
  "question": "What happens to lifecycle hooks during SSR render?",
  "options": [
    "All run including mounted",
    "None run",
    "Setup/created run on server; mounted/unmounted DOM hooks do not run server-side",
    "Only onServerPrefetch runs exclusively"
  ],
  "correctIndex": 2,
  "explanation": "Server has no DOM to mount into, so mounted-style hooks are client-only while setup logic runs for serialization.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "lifecycle"
  ]
},
{
  "id": 876,
  "type": "theoretical",
  "question": "What is `onServerPrefetch` used for in SSR?",
  "options": [
    "Client routing",
    "Event handling",
    "DOM measurement",
    "Awaiting async data in setup so it is ready before serialization"
  ],
  "correctIndex": 3,
  "explanation": "onServerPrefetch registers promises Vue awaits during renderToString, ensuring fetched data lands in server HTML.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "lifecycle"
  ]
},
{
  "id": 877,
  "type": "theoretical",
  "question": "What client-only APIs must be guarded in universal (SSR) components?",
  "options": [
    "window/document/localStorage access must be guarded (client-only or onMounted) to avoid server crashes",
    "None",
    "Refs",
    "Computed"
  ],
  "correctIndex": 0,
  "explanation": "Universal setup runs on the server where browser globals do not exist; guard or defer such access.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 878,
  "type": "theoretical",
  "question": "What does stream rendering (`renderToPipeableStream`/`renderToReadableStream`) improve over renderToString?",
  "options": [
    "Nothing",
    "Sends HTML progressively as Suspense boundaries resolve (TTFB/first paint sooner)",
    "Less hydration",
    "No server needed"
  ],
  "correctIndex": 1,
  "explanation": "Streaming flushes ready sections early, so slow async sections do not block the whole document response.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "suspense"
  ]
},
{
  "id": 879,
  "type": "theoretical",
  "question": "Why must each SSR request use a fresh app/router/store instance?",
  "options": [
    "Performance only",
    "Vue requires one global app",
    "Shared singletons would leak one user's state into another request; per-request instances isolate them",
    "Hydration needs it"
  ],
  "correctIndex": 2,
  "explanation": "Servers are long-lived and concurrent; factory-created per-request apps prevent cross-request state contamination.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "pinia"
  ]
},
{
  "id": 880,
  "type": "theoretical",
  "question": "What is the hydration mismatch risk of rendering `Date.now()` in SSR templates?",
  "options": [
    "None",
    "Only in devtools",
    "It is stripped",
    "Server and client values differ by milliseconds/seconds, causing mismatch warnings and client re-render"
  ],
  "correctIndex": 3,
  "explanation": "Time-based output diverges between server render and client hydration unless fixed/serialized, a classic mismatch source.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 881,
  "type": "theoretical",
  "question": "What does Nuxt's file-based routing do with `pages/users/[id].vue`?",
  "options": [
    "Generates /users/:id route automatically",
    "Ignored",
    "Creates a component only",
    "Requires manual router.addRoute"
  ],
  "correctIndex": 0,
  "explanation": "Nuxt scans pages/ and maps bracket segments to dynamic params, wiring router-view rendering conventions automatically.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 882,
  "type": "theoretical",
  "question": "What is `useFetch` designed to handle beyond raw fetch in Nuxt?",
  "options": [
    "Only caching nothing",
    "SSR-aware data fetching with payload transfer, keyed dedup/refresh and hydration reuse",
    "DOM events",
    "Routing"
  ],
  "correctIndex": 1,
  "explanation": "useFetch runs on server (or client) with Nuxt's payload so SSR data is reused on hydration instead of refetched.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "ssr"
  ]
},
{
  "id": 883,
  "type": "theoretical",
  "question": "What does `useState` in Nuxt provide?",
  "options": [
    "Local component ref only",
    "Router state",
    "SSR-safe shared state serialized from server to client",
    "CSS variables"
  ],
  "correctIndex": 2,
  "explanation": "useState creates reactive state whose value transfers with the payload, keeping server/client renders identical.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "ssr"
  ]
},
{
  "id": 884,
  "type": "theoretical",
  "question": "What does `navigateTo(\"/login\")` do in Nuxt?",
  "options": [
    "Reloads browser",
    "Mounts a layout",
    "Sets state",
    "Programmatic navigation replacing manual router.push in page/context code"
  ],
  "correctIndex": 3,
  "explanation": "navigateTo is Nuxt's universal navigation helper usable in setup/middleware, handling redirects and external URLs where allowed.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "vue-router"
  ]
},
{
  "id": 885,
  "type": "theoretical",
  "question": "What are Nuxt layouts for?",
  "options": [
    "Persistent shells (header/footer) wrapping pages via <NuxtLayout> / default layout file",
    "CSS frameworks",
    "Store definitions",
    "Route guards only"
  ],
  "correctIndex": 0,
  "explanation": "Layout files in layouts/ wrap page content so common chrome persists across navigations.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 886,
  "type": "theoretical",
  "question": "What does an `app.vue` in Nuxt typically contain?",
  "options": [
    "Only CSS",
    "Root shell with <NuxtPage/> (and optional layout) where routed pages render",
    "Router definition manually",
    "Store creation only"
  ],
  "correctIndex": 1,
  "explanation": "app.vue is the application root; NuxtPage plugs the matched page into it instead of a manual router-view setup.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "vue-router"
  ]
},
{
  "id": 887,
  "type": "theoretical",
  "question": "What does Nuxt auto-import provide?",
  "options": [
    "Nothing",
    "Global CSS",
    "Common Vue/Nuxt APIs (ref, computed, useFetch, navigateTo) without explicit imports in app code",
    "Automatic tests"
  ],
  "correctIndex": 2,
  "explanation": "Auto-imports register framework composables/utilities so normalizing imports can be omitted in Nuxt app directories.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 888,
  "type": "theoretical",
  "question": "What does a `server/api/hello.get.ts` file in Nuxt create?",
  "options": [
    "A page route",
    "A middleware",
    "A component",
    "A Nitro server API endpoint at /api/hello handling GET"
  ],
  "correctIndex": 3,
  "explanation": "server/api files become full-stack API routes served by Nitro alongside the Vue frontend.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 889,
  "type": "theoretical",
  "question": "What makes Nuxt's rendering universal?",
  "options": [
    "Pages render on server (SSR/prerender/hybrid per route config) then hydrate on client",
    "Client only",
    "No JavaScript ships",
    "Only static generation"
  ],
  "correctIndex": 0,
  "explanation": "Nuxt renders Vue apps on the server by default (configurable per route to SPA/prerender), then hydrates in the browser.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "ssr"
  ]
},
{
  "id": 890,
  "type": "theoretical",
  "question": "What does route middleware in Nuxt do?",
  "options": [
    "Styles pages",
    "Runs guards/layout logic before navigation (auth, redirects) per route/middleware registration",
    "Fetches CSS",
    "Compiles SFCs"
  ],
  "correctIndex": 1,
  "explanation": "Middleware plugs into navigation lifecycle for cross-cutting decisions like auth redirects before a page renders.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "vue-router"
  ]
},
{
  "id": 891,
  "type": "theoretical",
  "question": "What does Vite's dev server serve for Vue SFC imports out of the box with the Vue plugin?",
  "options": [
    "Raw .vue text to browser",
    "A bundled single file",
    "Transformed JS modules compiled from SFC blocks on demand",
    "Server HTML only"
  ],
  "correctIndex": 2,
  "explanation": "The Vue plugin splits SFC script/template/style blocks and serves compiled ESM, enabling native browser module loading in dev.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "sfc"
  ]
},
{
  "id": 892,
  "type": "theoretical",
  "question": "What does `import.meta.env.PROD` tell client code in a Vite build?",
  "options": [
    "Whether path exists",
    "SSR status",
    "Node env only",
    "Whether the current mode is production build (true) vs dev (false)"
  ],
  "correctIndex": 3,
  "explanation": "Built-in import.meta.env flags (DEV/PROD/MODE/SSR) are statically replaced per mode/build, enabling dead-code-friendly branches.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 893,
  "type": "theoretical",
  "question": "Why must client-exposed Vite env vars start with `VITE_`?",
  "options": [
    "Vite only exposes prefixed vars to client code, protecting arbitrary secrets from leaking into the bundle",
    "Convention only",
    "Vue requires prefix",
    "Only .env.local"
  ],
  "correctIndex": 0,
  "explanation": "The prefix is an allowlist: unprefixed env values stay server-side, prefixed ones are baked into import.meta.env for the browser.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 894,
  "type": "theoretical",
  "question": "What does Vite's dependency pre-bundling (esbuild) improve in dev?",
  "options": [
    "Production size",
    "Dev startup: third-party deps are served prebundled as ESM instead of hundreds of raw requests",
    "Type checking",
    "SSR correctness"
  ],
  "correctIndex": 1,
  "explanation": "Prebundling converts CJS/UMD deps to browser ESM once, avoiding chains of tiny module requests during dev.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "performance"
  ]
},
{
  "id": 895,
  "type": "theoretical",
  "question": "What does `vite build` output by default?",
  "options": [
    "Src with sourcemaps only",
    "A Node server",
    "Optimized static assets in dist/ (hashed JS/CSS) ready to deploy",
    "Only SSR bundle"
  ],
  "correctIndex": 2,
  "explanation": "Production build emits minified, code-split static files whose hashes bust caches; dev-server transformations are not used.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 896,
  "type": "theoretical",
  "question": "What is code splitting in Vite/Rollup builds used for?",
  "options": [
    "Duplicating code",
    "HMR",
    "SSR only",
    "Splitting lazy route/component imports into separate chunks loaded on demand"
  ],
  "correctIndex": 3,
  "explanation": "Dynamic import boundaries become chunks, so initial load carries only the entry shell and features load when navigated to.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "vue-router"
  ]
},
{
  "id": 897,
  "type": "theoretical",
  "question": "What does Vite's `base` config affect in built asset URLs for subpath deploys?",
  "options": [
    "Asset/index URLs are prefixed correctly for deployments under /repo/ instead of domain root",
    "Nothing",
    "SSR only",
    "Dev port"
  ],
  "correctIndex": 0,
  "explanation": "base rewrites emitted references so project-site subpaths resolve assets without 404s.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 898,
  "type": "theoretical",
  "question": "What do Vite plugins add beyond the Vue plugin?",
  "options": [
    "Only CSS renaming",
    "Transform/load/serve hooks for assets, env, PWA, images etc. in dev and build pipelines",
    "Runtime Vue features",
    "Type safety only"
  ],
  "correctIndex": 1,
  "explanation": "The plugin API intercepts module loading/transformation in both dev and Rollup build, generalizing tools like Vue SFC support.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 899,
  "type": "theoretical",
  "question": "Why does Vite use native ESM in dev instead of bundling everything?",
  "options": [
    "Browser requirement",
    "Smaller prod bundles",
    "Unbundled ESM + HMR gives near-instant cold starts and per-module updates without waiting for a bundle",
    "SSR"
  ],
  "correctIndex": 2,
  "explanation": "Serving transformed modules directly lets the browser import the graph natively; only changed modules reload via HMR.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "performance"
  ]
},
{
  "id": 900,
  "type": "theoretical",
  "question": "What does `vite preview` do?",
  "options": [
    "Runs dev server",
    "Runs tests",
    "Builds again",
    "Serves the production dist/ locally to verify the built artifact behaves like deployment"
  ],
  "correctIndex": 3,
  "explanation": "Preview hosts the actual build output, catching base-path/asset issues that dev serving masks.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 901,
  "type": "theoretical",
  "question": "What does compiler static hoisting do for a fully static subtree?",
  "options": [
    "Lifts its vnode creation out of the render function so it is created once and reused",
    "Deletes it",
    "Server renders it",
    "Makes it reactive"
  ],
  "correctIndex": 0,
  "explanation": "Hoisted static vnodes avoid recreating identical nodes on every render, saving allocation and patch work for unchanging markup.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance"
  ]
},
{
  "id": 902,
  "type": "theoretical",
  "question": "What does `v-memo` skip when its dependency array is unchanged?",
  "options": [
    "Mounting itself",
    "Patching the memoized subtree (reusing previous vnode) even if parent re-renders",
    "Vue's reactivity entirely",
    "CSS application"
  ],
  "correctIndex": 1,
  "explanation": "v-memo caches a subtree by deps; unchanged deps reuse the old vnode tree, skipping expensive subtree patching.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance"
  ]
},
{
  "id": 903,
  "type": "theoretical",
  "question": "When is `shallowRef` preferable to deep `ref` for a large list?",
  "options": [
    "Never",
    "Only for primitives",
    "When updates replace the whole array reference rather than mutate items, avoiding deep proxy cost on every nested read",
    "SSR only"
  ],
  "correctIndex": 2,
  "explanation": "Shallow containers skip deep proxying, ideal for immutable-replacement data patterns common with large datasets.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "ref"
  ]
},
{
  "id": 904,
  "type": "theoretical",
  "question": "What does tree-shaking in the Vue build remove?",
  "options": [
    "Components",
    "Types only",
    "CSS",
    "Unused exports/dead code from the framework bundle when imports are named/minified correctly"
  ],
  "correctIndex": 3,
  "explanation": "Named ESM imports let Rollup drop unused Vue APIs, shrinking shipped JS versus importing entire libraries wholesale.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "vite"
  ]
},
{
  "id": 905,
  "type": "theoretical",
  "question": "Why mark large third-party instances with `markRaw` in reactive state?",
  "options": [
    "To prevent Vue proxying objects that do not need reactivity and may break under proxies",
    "To style them",
    "To serialize them",
    "To hydrate faster only"
  ],
  "correctIndex": 0,
  "explanation": "Class instances/libraries often assume identity/this behavior that proxies disturb; markRaw keeps them untouched while the container stays reactive.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "reactivity"
  ]
},
{
  "id": 906,
  "type": "theoretical",
  "question": "How does lazy async component loading improve perceived performance?",
  "options": [
    "It removes JS",
    "Defers heavy component code until navigated/shown, shrinking initial bundle and parse/execute time",
    "It caches DOM",
    "It disables hydration"
  ],
  "correctIndex": 1,
  "explanation": "defineAsyncComponent/dynamic import splits rarely visited views out of the initial payload.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "components"
  ]
},
{
  "id": 907,
  "type": "theoretical",
  "question": "What is the cost tradeoff of KeepAlive caching many views?",
  "options": [
    "No cost",
    "Slower navigation always",
    "Memory retained for parked instances/DOM in exchange for instant stateful returns",
    "SSR breakage"
  ],
  "correctIndex": 2,
  "explanation": "Caching preserves instances at memory expense; max/include bounds that tradeoff to the views worth keeping.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "keep-alive"
  ]
},
{
  "id": 908,
  "type": "theoretical",
  "question": "Why avoid expensive logic directly in template expressions?",
  "options": [
    "Templates forbid functions",
    "It breaks keys",
    "It blocks SSR",
    "It re-runs each render; move it to computed for caching based on deps"
  ],
  "correctIndex": 3,
  "explanation": "Render expressions execute per patch; computed caches derivations and only recomputes on dependency change.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "computed"
  ]
},
{
  "id": 909,
  "type": "theoretical",
  "question": "What does patch flag / block optimization in Vue 3 renderers do roughly?",
  "options": [
    "Tracks dynamic nodes/props so updates patch only changed parts instead of walking the whole tree",
    "Disables diffing",
    "Only SSR",
    "Virtual DOM removal in dev"
  ],
  "correctIndex": 0,
  "explanation": "Compiled blocks record dynamic children, letting Vue skip static subtrees during updates—core to Vue 3 speed.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance"
  ]
},
{
  "id": 910,
  "type": "theoretical",
  "question": "When should a huge list be virtualized instead of rendering all rows?",
  "options": [
    "Always for lists over 3",
    "When row count/layout cost itself dominates, rendering only visible window rows",
    "Never in Vue",
    "Only SSR"
  ],
  "correctIndex": 1,
  "explanation": "DOM node count drives layout cost; windowing keeps mounted rows bounded while scrolling through thousands of items.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "v-for"
  ]
},
{
  "id": 911,
  "type": "practical",
  "question": "What is rendered? ``` <script setup> import Badge from \"./Badge.vue\" </script> <template><badge>New</badge></template> ```",
  "options": [
    "<badge>New</badge> as an unknown native element, not the Badge component",
    "An error because badge is lowercase",
    "The Badge component rendering its slot content New",
    "Nothing"
  ],
  "correctIndex": 2,
  "explanation": "Vue resolves kebab-case badge to the PascalCase Badge import in templates, so the component renders.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components"
  ]
},
{
  "id": 912,
  "type": "practical",
  "question": "<script setup> defines name ref \"Ada\" and renders\n\n```\n<UserCard /><UserCard />\n```\n\nwhere UserCard shows its own local counter starting at 0. After clicking the first card counter once, what do the cards show?",
  "options": [
    "1, 1",
    "Both reset to error",
    "0, 1",
    "1, 0"
  ],
  "correctIndex": 3,
  "explanation": "Each instance owns setup state, so incrementing the first card leaves the second at its initial 0.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "reactivity"
  ]
},
{
  "id": 913,
  "type": "practical",
  "question": "What is rendered? ``` <script setup> const current = \"div\" </script> <template><component :is=\"current\" class=\"box\">Hi</component></template> ```",
  "options": [
    "<div class=\"box\">Hi</div>",
    "A component named div",
    "Nothing because is needs a component",
    "<component class=\"box\">Hi</component>"
  ],
  "correctIndex": 0,
  "explanation": "Dynamic component with a string tag name renders that native element and forwards class/slot content to it.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components"
  ]
},
{
  "id": 914,
  "type": "practical",
  "question": "A multi-root child [HookList] has two roots <header/> and <main/>. Parent renders\n\n```\n<HookList class=\"wide\" id=\"top\" />.\n```\n\nWhat does the child DOM show?",
  "options": [
    "class/id only on header (first root)",
    "Both roots receive class=\"wide\" and id=\"top\" via fallthrough",
    "Attributes are dropped with a warning",
    "Attributes become props named class/id"
  ],
  "correctIndex": 1,
  "explanation": "Multi-root components inherit fallthrough attributes on every root element, unlike single-root targeting.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "props"
  ]
},
{
  "id": 915,
  "type": "practical",
  "question": "Child root is <button>Go</button>, declares no emits. Parent:\n\n```\n<Child @click=\"n++\" />\n```\n\nwith n=0. After one click on the button, parent renders?",
  "options": [
    "0 (listener swallowed)",
    "Error in dev only",
    "1 (fallthrough listener on root button fires)",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Undeclared click falls through to the single root button, so the parent handler runs.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "emits"
  ]
},
{
  "id": 916,
  "type": "practical",
  "question": "What is rendered? ``` <script setup> import { ref } from \"vue\" import PanelA from \"./PanelA.vue\" const view = ref(PanelA) </script> <template><component :is=\"view\" /></template> ```",
  "options": [
    "An import error",
    "A literal <component> element",
    "Nothing until view changes",
    "PanelA component"
  ],
  "correctIndex": 3,
  "explanation": "is accepts a component definition directly, so binding the imported PanelA object renders that component.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components"
  ]
},
{
  "id": 917,
  "type": "practical",
  "question": "Scenario:\n\n```\n<script setup> const showCard = ref(true) </script>\n```\n\ntemplate renders\n\n```\n<UserCard v-if=\"showCard\" />\n```\n\nand UserCard local count starts 7, user increments to 9, then showCard=false then true. New card count?",
  "options": [
    "0 initial local state (fresh instance)",
    "9 preserved",
    "7 from module cache",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "v-if destroys the instance on false, so returning creates a new instance with initial local state.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "v-if"
  ]
},
{
  "id": 918,
  "type": "practical",
  "question": "What is rendered? ``` <script setup> </script> <template><div><MyWidget /></div></template> ``` where MyWidget root is <span>Widget</span>",
  "options": [
    "<MyWidget></MyWidget> literal",
    "<div><span>Widget</span></div>",
    "Nothing because self-closing",
    "<div>Widget</div> merged"
  ],
  "correctIndex": 1,
  "explanation": "In precompiled SFC templates self-closing component tags are valid and render the child root inside the parent div.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "sfc"
  ]
},
{
  "id": 919,
  "type": "practical",
  "question": "Scenario: Child declares prop label only, root <p>{{ label }}</p>. Parent renders\n\n```\n<Child label=\"Hi\" data-kind=\"note\" />.\n```\n\nWhat DOM does child produce?",
  "options": [
    "<p data-kind=\"note\" label=\"Hi\">Hi</p>",
    "<p>Hi</p> and data-kind becomes a prop",
    "<p data-kind=\"note\">Hi</p>",
    "Nothing, undeclared attr errors"
  ],
  "correctIndex": 2,
  "explanation": "label is consumed as prop; data-kind is fallthrough and lands on the single root p.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components",
    "props"
  ]
},
{
  "id": 920,
  "type": "practical",
  "question": "What is rendered with view=\"Beta\" where Beta is a registered component name string? ``` <script setup> const view = \"Beta\" </script> <template><component :is=\"view\" /></template> ```",
  "options": [
    "Error: is must be object",
    "Native <beta> element",
    "Nothing",
    "The Beta component"
  ],
  "correctIndex": 3,
  "explanation": "String values resolve registered/imported component names; Beta is found and rendered.",
  "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
  "topics": [
    "components"
  ]
},
{
  "id": 921,
  "type": "practical",
  "question": "What text renders? ``` <script setup> const user = { name: \"Ada\" } const suffix = \"!\" </script> <template><p>{{ user.name }}{{ suffix }}</p></template> ```",
  "options": [
    "Ada!",
    "{{ user.name }}{{ suffix }} literal",
    "user.name!",
    "Undefined"
  ],
  "correctIndex": 0,
  "explanation": "Mustaches evaluate expressions in setup scope and concatenate the resulting text values.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 922,
  "type": "practical",
  "question": "What does the paragraph display? ``` <script setup> const msg = \"<i>x</i>\" </script> <template><p>{{ msg }}</p></template> ```",
  "options": [
    "Italic x",
    "Literal <i>x</i> as text",
    "Empty",
    "Script error"
  ],
  "correctIndex": 1,
  "explanation": "Interpolation inserts text content, so markup characters are escaped rather than parsed as HTML.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 923,
  "type": "practical",
  "question": "What renders? ``` <script setup> const ok = false </script> <template><p v-html=\"ok ? '<b>Y</b>' : 'N'\"></p></template> ```",
  "options": [
    "Bold Y",
    "Empty paragraph",
    "N as HTML-parsed text",
    "ok literal"
  ],
  "correctIndex": 2,
  "explanation": "The ternary yields N, and v-html inserts it as HTML, displaying plain N here.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 924,
  "type": "practical",
  "question": "What is the anchor href? ``` <script setup> const path = \"/home\" </script> <template><a :href=\"path\">Home</a></template> ```",
  "options": [
    "Literal \":href\" attribute",
    "path text",
    "Empty",
    "/home bound from path"
  ],
  "correctIndex": 3,
  "explanation": "Colon shorthand binds the href attribute to the evaluated path value.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates",
    "directives"
  ]
},
{
  "id": 925,
  "type": "practical",
  "question": "What text shows? ``` <script setup> const missing = null </script> <template><p>A{{ missing }}B</p></template> ```",
  "options": [
    "AB (null renders empty)",
    "AnullB",
    "AundefinedB",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Nullish interpolation normalizes to empty text, leaving only the static A and B.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 926,
  "type": "practical",
  "question": "What does the button label show after click n becomes 1? ``` <script setup> import { ref } from \"vue\" const n = ref(0) </script> <template><button @click=\"n++\">{{ n + 1 }}</button></template> ```",
  "options": [
    "1",
    "2 (expression re-evaluates with new n)",
    "n + 1 literal",
    "0"
  ],
  "correctIndex": 1,
  "explanation": "The interpolation is reactive expression n+1, so after increment it displays 2.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates",
    "ref"
  ]
},
{
  "id": 927,
  "type": "practical",
  "question": "Which template is valid for showing a dynamic title attribute? ``` <script setup> const t = \"Help\" </script> <template><span title=\"{{ t }}\">?</span></template> ```",
  "options": [
    "It works as written",
    "It renders {{ t }} plus t",
    "Invalid: mustaches cannot be used in attributes; use :title=\"t\"",
    "Only with v-bind:all"
  ],
  "correctIndex": 2,
  "explanation": "Attribute values require binding syntax; mustache inside title= is not interpolated.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 928,
  "type": "practical",
  "question": "What text renders? ``` <script setup> const greet = (who) => \"Hi \" + who </script> <template><p>{{ greet(\"Sam\") }}</p></template> ```",
  "options": [
    "Empty",
    "greet(\"Sam\") literal",
    "Function source",
    "Hi Sam"
  ],
  "correctIndex": 3,
  "explanation": "Template expressions may call setup functions with literal arguments.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 929,
  "type": "practical",
  "question": "What happens on render? ``` <template><p>{{ user.profile.name }}</p></template> ``` with user = {}",
  "options": [
    "Throws TypeError reading name of undefined",
    "Renders empty safely",
    "Renders \"undefined\"",
    "Vue optional-chains automatically"
  ],
  "correctIndex": 0,
  "explanation": "Template expressions are plain JS without implicit optional chaining, so accessing profile of {} throws during render.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 930,
  "type": "practical",
  "question": "What is displayed? ``` <script setup> const items = [\"a\", \"b\"] </script> <template><p>{{ items.join(\"-\") }}</p></template> ```",
  "options": [
    "items.join(\"-\")",
    "a-b",
    "ab",
    "Error: methods banned"
  ],
  "correctIndex": 1,
  "explanation": "Method calls on setup values are valid template expressions and their return value is rendered.",
  "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
  "topics": [
    "templates"
  ]
},
{
  "id": 931,
  "type": "practical",
  "question": "What attributes render? ``` <script setup> const off = false const on = true </script> <template><button :disabled=\"off\" :hidden=\"on\">Go</button></template> ```",
  "options": [
    "disabled=\"false\" hidden=\"true\"",
    "Neither attribute",
    "hidden present only (disabled omitted when false)",
    "disabled only"
  ],
  "correctIndex": 2,
  "explanation": "Boolean bindings are omitted when false and present when true, so only hidden appears.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives"
  ]
},
{
  "id": 932,
  "type": "practical",
  "question": "What is rendered after the click? ``` <script setup> import { ref } from \"vue\" const show = ref(true) </script> <template><p v-if=\"show\">A</p><button @click=\"show = false\">hide</button></template> ```",
  "options": [
    "A remains",
    "Both A and button removed",
    "A hidden with display:none",
    "A is removed from DOM"
  ],
  "correctIndex": 3,
  "explanation": "v-if false destroys the element rather than hiding it with style.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "v-if"
  ]
},
{
  "id": 933,
  "type": "practical",
  "question": "What text does this show? ``` <script setup> const n = 3 </script> <template><p v-pre>{{ n }}</p></template> ```",
  "options": [
    "{{ n }} as literal text",
    "3",
    "Empty",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "v-pre skips compilation for the subtree, leaving the mustache as document text.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "templates"
  ]
},
{
  "id": 934,
  "type": "practical",
  "question": "Scenario: paragraph has v-once and bound n=1, then n changes to 2 via click. What does paragraph still show?",
  "options": [
    "2 updated",
    "1 frozen by v-once",
    "Empty",
    "n literal"
  ],
  "correctIndex": 1,
  "explanation": "v-once renders once and skips future updates to that subtree.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "performance"
  ]
},
{
  "id": 935,
  "type": "practical",
  "question": "What class and text render? ``` <script setup> </script> <template><p :id=\"'main'\">x</p></template> ```",
  "options": [
    "id=\":id\" literal",
    "No id",
    "id=\"main\"",
    "id=\"{{ 'main' }}\""
  ],
  "correctIndex": 2,
  "explanation": "Bound id receives the evaluated string main.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives"
  ]
},
{
  "id": 936,
  "type": "practical",
  "question": "What does the input show initially with text=\"hi\"? ``` <script setup> import { ref } from \"vue\" const text = ref(\"hi\") </script> <template><input v-model=\"text\"></template> ```",
  "options": [
    "Empty input",
    "Placeholder hi only",
    "hi plus literal",
    "hi from model"
  ],
  "correctIndex": 3,
  "explanation": "v-model initializes the input value from the bound model.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "forms"
  ]
},
{
  "id": 937,
  "type": "practical",
  "question": "What list renders? ``` <script setup> const list = [10, 20] </script> <template><span v-for=\"n in list\" :key=\"n\">{{ n }}</span></template> ```",
  "options": [
    "1020 as two spans 10 and 20",
    "One span 1020",
    "Nothing (needs ref)",
    "Reverse 20 10"
  ],
  "correctIndex": 0,
  "explanation": "v-for repeats the span per item, rendering each number in its own element.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "v-for"
  ]
},
{
  "id": 938,
  "type": "practical",
  "question": "What handler behavior on link click? ``` <script setup> function go() { flag.value = true } import { ref } from \"vue\" const flag = ref(false) </script> <template><a href=\"/next\" @click.prevent=\"go\">Go</a></template> ```",
  "options": [
    "Navigates to /next only",
    "Navigation prevented and flag becomes true",
    "Flag stays false",
    "Link disabled"
  ],
  "correctIndex": 1,
  "explanation": "prevent modifier calls preventDefault, so only the handler side effect happens.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "event-handling"
  ]
},
{
  "id": 939,
  "type": "practical",
  "question": "Before mount, with CSS [v-cloak]{display:none}, what does visitor see of <p v-cloak>{{ msg }}</p>?",
  "options": [
    "Raw {{ msg }} text",
    "msg value",
    "Nothing (hidden) until mount removes v-cloak",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "The cloak CSS hides uncompiled markup until Vue mounts and removes the attribute.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "lifecycle"
  ]
},
{
  "id": 940,
  "type": "practical",
  "question": "What renders? ``` <script setup> const html = \"<b>Bold</b>\" </script> <template><p v-text=\"html\">fallback</p></template> ```",
  "options": [
    "Bold bold HTML",
    "Empty",
    "fallback",
    "<b>Bold</b> as literal text replacing fallback"
  ],
  "correctIndex": 3,
  "explanation": "v-text sets textContent, so markup stays literal and fallback child is replaced.",
  "docUrl": "https://vuejs.org/api/built-in-directives.html",
  "topics": [
    "directives",
    "templates"
  ]
},
{
  "id": 941,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { reactive, watchEffect } from \"vue\" const s = reactive({ a: 1, b: 2 }) watchEffect(() => console.log(s.a)) s.b = 99 </script> ```",
  "options": [
    "1 only (b was never read)",
    "1 then 99",
    "99 only",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "watchEffect only tracked s.a reads; changing unread s.b does not re-run the effect.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "watchEffect"
  ]
},
{
  "id": 942,
  "type": "practical",
  "question": "What does the template ultimately show? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const raw = toRaw(s) raw.n = 5 console.log(s.n) </script> <template><p>{{ s.n }}</p></template> ```",
  "options": [
    "1 stale because raw bypasses proxy",
    "5 because raw is the same underlying object",
    "Error mutating raw",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "toRaw returns the underlying target, so raw.n=5 writes the same object the proxy reads.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 943,
  "type": "practical",
  "question": "Scenario:\n\n```\nstate = reactive({user:{name:\"A\"}});\n```\n\na computed reads state.user.name. Code does state.user = {name:\"B\"}. What renders?",
  "options": [
    "A (stale cache)",
    "Error",
    "B (replacement notifies user readers)",
    "Empty"
  ],
  "correctIndex": 2,
  "explanation": "Assigning a new nested object through the proxy notifies dependents of user, so computed re-derives B.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "computed"
  ]
},
{
  "id": 944,
  "type": "practical",
  "question": "What logs? ``` <script setup> import { reactive, toRaw, watchEffect } from \"vue\" const s = reactive({ n: 1 }) watchEffect(() => console.log(toRaw(s).n)) s.n = 2 </script> ```",
  "options": [
    "1 then 2",
    "1 then 1 (rerun but same raw read)",
    "2 only",
    "1 only (raw read bypasses proxy tracking, so no rerun)"
  ],
  "correctIndex": 3,
  "explanation": "toRaw returns the plain target, so reading through it registers no dependency; changing s.n does not re-run this effect.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 945,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { reactive, markRaw } from \"vue\" const lib = markRaw({ n: 1 }) const s = reactive({ lib }) </script> <template><p>{{ s.lib.n }}</p></template> ``` after s.lib.n = 2 outside template logic",
  "options": [
    "Value is 2 when read, but lib itself was never proxied",
    "Still reactive-tracked deep",
    "Error marking raw",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "markRaw prevents conversion to a proxy; the plain object still holds mutations, they are just not tracked.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "performance"
  ]
},
{
  "id": 946,
  "type": "practical",
  "question": "Scenario: effect reads Object.keys(state) where state=reactive({a:1}). Then state.b=2 is added. What happens?",
  "options": [
    "No re-run (keys cached)",
    "Effect re-runs because iterate dependents are notified on add",
    "Error adding key",
    "Keys returns frozen array"
  ],
  "correctIndex": 1,
  "explanation": "Iteration subscribes to the key set, and adding a property notifies iterate effects.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 947,
  "type": "practical",
  "question": "What is rendered? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) </script> <template><p>{{ s.n }}</p></template> ``` then s.n++ in a click handler",
  "options": [
    "s.n literal",
    "1 (template read stale)",
    "2",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "Template effect tracked s.n through the proxy, so increment re-renders with 2.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 948,
  "type": "practical",
  "question": "What value is in the plain destructured variable after computed state change? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const { n } = s s.n = 9 </script> ``` (n is plain const)",
  "options": [
    "9",
    "undefined",
    "Error updating const",
    "1 (destructured snapshot)"
  ],
  "correctIndex": 3,
  "explanation": "Destructuring copies the primitive value; later proxy writes do not flow into the detached plain variable.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 949,
  "type": "practical",
  "question": "What logs initially and after change? ``` <script setup> import { ref, watchEffect } from \"vue\" const flag = ref(true) const a = ref(\"A\") const b = ref(\"B\") watchEffect(() => console.log(flag.value ? a.value : b.value)) </script> ``` when flag flips to false",
  "options": [
    "A, then B; later a changes alone no longer re-trigger",
    "A, then A forever",
    "B first",
    "Nothing on flip"
  ],
  "correctIndex": 0,
  "explanation": "Conditional tracking switches dependencies: after flag=false the effect reads b, not a.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity",
    "watchEffect"
  ]
},
{
  "id": 950,
  "type": "practical",
  "question": "Scenario: an effectScope.run() creates watchEffect A outside any component, another scope creates B. Stopping scope A only: what still runs when the shared ref changes?",
  "options": [
    "Both A and B",
    "B only (A was in the stopped scope)",
    "Neither",
    "A only"
  ],
  "correctIndex": 1,
  "explanation": "Scopes dispose effects collected inside their own run(), so stopping A leaves scope B effects active.",
  "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
  "topics": [
    "reactivity"
  ]
},
{
  "id": 951,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { ref, isRef } from \"vue\" const n = ref(0) console.log(isRef(n), isRef(0)) </script> ```",
  "options": [
    "true true",
    "false false",
    "true false",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "isRef distinguishes ref containers from plain values.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref"
  ]
},
{
  "id": 952,
  "type": "practical",
  "question": "What renders after assigning the same value? ``` <script setup> import { ref, watchEffect } from \"vue\" const n = ref(1) let runs = 0 watchEffect(() => { runs++; n.value }) n.value = 1 </script> <template><p>{{ runs }}</p></template> ```",
  "options": [
    "Error",
    "2",
    "0",
    "1 (no re-run on Object.is-equal assignment)"
  ],
  "correctIndex": 3,
  "explanation": "Refs suppress notification when the new primitive equals the old, so the effect does not re-run.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "reactivity"
  ]
},
{
  "id": 953,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { reactive, ref } from \"vue\" const inner = ref(5) const s = reactive({ inner }) </script> <template><p>{{ s.inner }}</p></template> ``` then inner.value = 6",
  "options": [
    "6 (nested ref unwrapped in reactive reads)",
    "5 stale",
    "[object Object]",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Reactive property access unwraps nested refs, and updating the ref updates the unwrapped read.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "reactive"
  ]
},
{
  "id": 954,
  "type": "practical",
  "question": "What is s.value.n after mutation? shallow case: ``` <script setup> import { shallowRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 4 console.log(s.value.n) </script> ```",
  "options": [
    "Error",
    "4 as plain mutation (no trigger needed for this read)",
    "1",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "The nested object is stored as-is; direct reads see the mutation even though dependents were not notified.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "performance"
  ]
},
{
  "id": 955,
  "type": "practical",
  "question": "What renders after push? ``` <script setup> import { ref } from \"vue\" const list = ref([\"a\"]) </script> <template><span v-for=\"x in list\" :key=\"x\">{{ x }}</span></template> ``` then list.value.push(\"b\")",
  "options": [
    "a only",
    "b only",
    "a and b (deep ref array notifies)",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "Deep ref wraps the array, so push notifies iteration dependents and the new row renders.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "v-for"
  ]
},
{
  "id": 956,
  "type": "practical",
  "question": "What does unref give? ``` <script setup> import { ref, unref } from \"vue\" const r = ref(8) console.log(unref(r), unref(3)) </script> ```",
  "options": [
    "ref object and 3",
    "Error",
    "8 and undefined",
    "8 and 3"
  ],
  "correctIndex": 3,
  "explanation": "unref returns .value for refs and the value itself otherwise.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref"
  ]
},
{
  "id": 957,
  "type": "practical",
  "question": "Scenario: function stores a callback in a ref without calling it.\n\n```\nconst cb = ref(() => hits++);\n```\n\ntemplate button calls cb() on click. After click hits?",
  "options": [
    "hits incremented when explicitly called",
    "Syntax error storing function",
    "cb auto-called at creation",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "ref stores function values as data; only an explicit call invokes them.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref"
  ]
},
{
  "id": 958,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { ref } from \"vue\" const holder = ref([{ label: \"x\" }]) </script> <template><p>{{ holder[0].label }}</p></template> ``` then holder.value[0].label = \"y\"",
  "options": [
    "x stale",
    "y (template auto-unwraps holder and deep object is reactive)",
    "Error",
    "holder literal"
  ],
  "correctIndex": 1,
  "explanation": "Template unwraps holder to its deep reactive proxy value, so nested label writes update the render.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "templates"
  ]
},
{
  "id": 959,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { ref, triggerRef } from \"vue\" const s = ref({ n: 1 }) let seen = 0 import { watchEffect } from \"vue\" watchEffect(() => { seen = s.value.n }) s.value.n = 2 triggerRef(s) console.log(seen) </script> ```",
  "options": [
    "1 (triggerRef still needed)",
    "Error shallow only",
    "2 after triggerRef forces notification",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "triggerRef manually notifies dependents (designed for shallow cases), so the effect re-reads n as 2 here.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref"
  ]
},
{
  "id": 960,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { ref } from \"vue\" const plain = { count: ref(3) } </script> <template><p>{{ plain.count }}</p></template> ```",
  "options": [
    "3 auto-unwrapped",
    "Error",
    "plain.count literal",
    "Ref object stringified like [object Object]"
  ],
  "correctIndex": 3,
  "explanation": "Refs inside plain non-reactive objects are not unwrapped by templates, unlike top-level/reactive-nested refs.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "ref",
    "templates"
  ]
},
{
  "id": 961,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ user: { name: \"Ada\" } }) </script> <template><p>{{ s.user.name }}</p></template> ``` then s.user.name = \"Bo\"",
  "options": [
    "Bo (nested proxy read tracked)",
    "Ada stale",
    "Error",
    "s.user.name literal"
  ],
  "correctIndex": 0,
  "explanation": "Accessing s.user returns a nested reactive proxy, so name writes notify the template effect.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 962,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { reactive, isReactive } from \"vue\" const raw = { n: 1 } const p = reactive(raw) console.log(isReactive(p), isReactive(raw), reactive(p) === p) </script> ```",
  "options": [
    "true true false",
    "true false true",
    "false false false",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "isReactive identifies the proxy (not the raw target), and re-wrapping returns the cached proxy.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 963,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { shallowReactive } from \"vue\" const s = shallowReactive({ nested: { n: 1 }, top: 1 }) </script> <template><p>{{ s.nested.n }}-{{ s.top }}</p></template> ``` then s.top = 2",
  "options": [
    "Error",
    "1-1 stale",
    "1-2 (top-level tracked)",
    "2-2"
  ],
  "correctIndex": 2,
  "explanation": "shallowReactive tracks top-level properties; changing top re-renders while nested stays plain.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "performance"
  ]
},
{
  "id": 964,
  "type": "practical",
  "question": "Scenario: reactive({list:[1]}) rendered with v-for. Code does\n\n```\ns.list.push(2).\n```\n\nWhat renders?",
  "options": [
    "1 only",
    "2 only",
    "Error (push on nested)",
    "1 and 2"
  ],
  "correctIndex": 3,
  "explanation": "Nested array accessed through proxy is reactive, so push notifies length/iteration dependents.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "v-for"
  ]
},
{
  "id": 965,
  "type": "practical",
  "question": "What happens? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ a: 1 }) delete s.a console.log(\"a\" in s) </script> <template><p>{{ \"a\" in s }}</p></template> ```",
  "options": [
    "false (removed via proxy delete trap)",
    "true still present",
    "Error deleting",
    "undefined only"
  ],
  "correctIndex": 0,
  "explanation": "delete through the proxy triggers deleteProperty, removing the key and notifying dependents.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 966,
  "type": "practical",
  "question": "What value does class instance method see? ``` <script setup> import { reactive } from \"vue\" class Box { constructor(){ this.n = 1 } inc(){ this.n++ } } const box = reactive(new Box()) box.inc() </script> <template><p>{{ box.n }}</p></template> ```",
  "options": [
    "1 (this unbound)",
    "2 (called through proxy, this is proxy)",
    "Error on class",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Methods invoked on the proxy keep the proxy as receiver, so this.n writes are tracked.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 967,
  "type": "practical",
  "question": "What renders after adding a key that a v-for over Object.entries reads? Template shows entries count.\n\n```\ns = reactive({a:1}); s.b = 2\n```",
  "options": [
    "Count stays 1",
    "Error adding reactive key",
    "Count becomes 2 (iterate dependents notified on add)",
    "Empty"
  ],
  "correctIndex": 2,
  "explanation": "Iteration effects subscribe to the key set, so additions re-run them.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "v-for"
  ]
},
{
  "id": 968,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { reactive } from \"vue\" const p = reactive(0) console.log(typeof p, p) </script> ```",
  "options": [
    "number 0 as ref-like",
    "Ref object",
    "Error always thrown in prod",
    "0 returned/warned as non-object cannot be proxied usefully"
  ],
  "correctIndex": 3,
  "explanation": "reactive needs an object target; primitives are not proxied, so reactive(0) is a modeling mistake—use ref for primitives.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive",
    "ref"
  ]
},
{
  "id": 969,
  "type": "practical",
  "question": "Scenario:\n\n```\ns = reactive({ nested: { n: 1 } }); const copy = {...s}; copy.nested.n = 9.\n```\n\nWhat does s.nested.n read?",
  "options": [
    "9 because spread shares the nested object, while top-level slots are detached",
    "1 (nested object cloned by spread)",
    "Error",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "Spread copies top-level slots only; the nested object is shared by reference, so mutating copy.nested shows through s, while new top-level keys on the copy are detached.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 970,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ items: [] }) </script> <template><p>{{ s.items.length }}</p></template> ``` then s.items = [1,2,3]",
  "options": [
    "0 stale",
    "3 (replacement through proxy notifies length readers)",
    "Error",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Replacing the items property notifies effects that read s.items, so length re-renders as 3.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "reactive"
  ]
},
{
  "id": 971,
  "type": "practical",
  "question": "How many times does the getter run? ``` <script setup> import { ref, computed } from \"vue\" let calls = 0 const n = ref(2) const d = computed(() => { calls++; return n.value * 2 }) console.log(d.value, d.value, calls) </script> ```",
  "options": [
    "2 (once per read)",
    "0 lazy forever",
    "1 (cached between reads)",
    "3"
  ],
  "correctIndex": 2,
  "explanation": "Computed evaluates lazily once, then serves the cached value until a dependency changes.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 972,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { ref, computed } from \"vue\" const flag = ref(true) const a = ref(1) const b = ref(100) const pick = computed(() => flag.value ? a.value : b.value) </script> <template><p>{{ pick }}</p></template> ``` then flag=false",
  "options": [
    "1",
    "Error",
    "101",
    "100 (branch switch re-derives)"
  ],
  "correctIndex": 3,
  "explanation": "Flipping flag invalidates pick, and the new branch reads b.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 973,
  "type": "practical",
  "question": "Scenario: readonly computed\n\n```\nfull = computed(()=>first+\" \"+last).\n```\n\nCode assigns full.value=\"X\". In dev what happens to first?",
  "options": [
    "Warning, first unchanged",
    "first becomes X",
    "full setter writes last",
    "Error thrown prod"
  ],
  "correctIndex": 0,
  "explanation": "Getter-only computed has no setter; assignment warns in dev and does not write sources.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 974,
  "type": "practical",
  "question": "What renders after writable computed assignment? ``` <script setup> import { ref, computed } from \"vue\" const cents = ref(100) const dollars = computed({ get: () => cents.value / 100, set: v => cents.value = v * 100 }) dollars.value = 3 </script> <template><p>{{ cents }}</p></template> ```",
  "options": [
    "100",
    "300 (setter translates back to cents)",
    "3",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Writable computed set converts the assigned dollars back into source cents.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 975,
  "type": "practical",
  "question": "What is rendered? ``` <script setup> import { ref, computed } from \"vue\" const n = ref(1) const d = computed(() => ({ v: n.value })) console.log(d.value === d.value) </script> <template><p>{{ d.v }}</p></template> ```",
  "options": [
    "false new object each read",
    "Error returning object",
    "true same cached object until invalidation",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Cached computed returns the identical object reference on repeated reads without dep changes.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 976,
  "type": "practical",
  "question": "Scenario: template calls expensiveMethod() vs computed label. Parent re-renders with unrelated prop change. What happens to method calls?",
  "options": [
    "Method cached like computed",
    "Both skipped",
    "Computed re-runs every render too",
    "Method re-runs every render"
  ],
  "correctIndex": 3,
  "explanation": "Methods execute per render; computed only re-derives when its tracked deps change.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "performance"
  ]
},
{
  "id": 977,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { ref, computed } from \"vue\" const base = ref(2) const doubled = computed(() => base.value * 2) const plusOne = computed(() => doubled.value + 1) </script> <template><p>{{ plusOne }}</p></template> ``` then base=10",
  "options": [
    "21 (invalidation propagates through chain)",
    "5",
    "20",
    "Error chain"
  ],
  "correctIndex": 0,
  "explanation": "Dependent computed recomputes from the newly invalidated doubled value: 21.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed"
  ]
},
{
  "id": 978,
  "type": "practical",
  "question": "What displays when unrelated ref changes but computed deps do not? ``` <script setup> import { ref, computed } from \"vue\" const shown = ref(\"S\") const other = ref(0) const label = computed(() => shown.value) </script> <template><p>{{ label }} {{ other }}</p></template> ```",
  "options": [
    "Whole paragraph frozen",
    "Template re-renders other, label stays cached S",
    "label becomes other",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Unrelated changes re-render text nodes reading other, but label getter is not re-run.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "reactivity"
  ]
},
{
  "id": 979,
  "type": "practical",
  "question": "What renders? Conditional branch case: flag true reads a=1; switch to false whose branch reads b=2; then change a to 99 while flag false. pick?",
  "options": [
    "99 (stale dep still tracked)",
    "1",
    "2 (a no longer a dependency)",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "After branch flip, dependencies are recollected; a is unread so its change does not invalidate pick.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "reactivity"
  ]
},
{
  "id": 980,
  "type": "practical",
  "question": "Scenario: computed total used for cart display should be pure. Getter also calls saveToServer(total). Why is that wrong?",
  "options": [
    "Fine pattern",
    "Server must be in watch only",
    "Computed cannot read refs",
    "Side effects in getters re-run unpredictably and belong in watchers/actions"
  ],
  "correctIndex": 3,
  "explanation": "Getters must be pure derivations; persistence side effects belong in watchers or explicit actions.",
  "docUrl": "https://vuejs.org/guide/essentials/computed.html",
  "topics": [
    "computed",
    "watchers"
  ]
},
{
  "id": 981,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { ref, watch } from \"vue\" const a = ref(1) const b = ref(2) watch([a, b], (now, before) => console.log(now.join(\",\"), before.join(\",\"))) a.value = 5 </script> ```",
  "options": [
    "5,2 1,2",
    "5 1",
    "Nothing (array source unsupported)",
    "2 5"
  ],
  "correctIndex": 0,
  "explanation": "Multi-source watch delivers aligned new/old arrays in source order.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 982,
  "type": "practical",
  "question": "Scenario:\n\n```\nwatch(n, (v) => { if (v >= 2) stop(); }, ...)\n```\n\nwith stop referencing its own handle after assignment pattern guarded. After n reaches 2 and later 3, callback invocation count for 3?",
  "options": [
    "Runs again for 3",
    "Does not run (watcher stopped itself at 2)",
    "Throws referencing stop",
    "Runs twice per change"
  ],
  "correctIndex": 1,
  "explanation": "A watcher can stop itself via its handle once a condition is met; subsequent changes no longer invoke the callback.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 983,
  "type": "practical",
  "question": "What is logged with post flush reading DOM? ``` <script setup> import { ref, watch } from \"vue\" const msg = ref(\"a\") const el = ref(null) watch(msg, async () => { await Promise.resolve(); console.log(el.value.textContent) }, { flush: \"post\" }) msg.value = \"b\" </script> <template><p ref=\"el\">{{ msg }}</p></template> ```",
  "options": [
    "a stale",
    "Empty",
    "b (post-flush runs after DOM patch)",
    "Error no el"
  ],
  "correctIndex": 2,
  "explanation": "Post-flush watchers run after rendering, so the paragraph already shows b.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "nextTick"
  ]
},
{
  "id": 984,
  "type": "practical",
  "question": "What logs? ``` <script setup> import { reactive, watch } from \"vue\" const s = reactive({ count: 1, other: 0 }) watch(() => s.count, v => console.log(\"count\", v)) s.other = 5 s.count = 2 </script> ```",
  "options": [
    "count logged twice",
    "Nothing",
    "other 5",
    "count 2 only once"
  ],
  "correctIndex": 3,
  "explanation": "Getter source tracks only count reads, so other mutations do not fire it.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "reactive"
  ]
},
{
  "id": 985,
  "type": "practical",
  "question": "Scenario: a composable stores\n\n```\nstop = watch(query, fetchResults)\n```\n\nin setup and calls stop() inside onUnmounted. After unmount, query changes in a surviving parent ref. What happens to fetchResults?",
  "options": [
    "It runs once more",
    "It never runs again (watcher stopped at unmount cleanup)",
    "It throws",
    "It runs only on server"
  ],
  "correctIndex": 0,
  "explanation": "Calling the stored stop handle detaches the watcher; paired with onUnmounted it prevents fetches from dead component instances.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "lifecycle"
  ]
},
{
  "id": 986,
  "type": "practical",
  "question": "Scenario:\n\n```\nwatch(state.obj, cb, {deep:true});\n```\n\ncb receives new and old. Code compares new===old. Result?",
  "options": [
    "false cloned snapshot",
    "true same mutated object reference",
    "old is undefined first time always",
    "Error deep"
  ],
  "correctIndex": 1,
  "explanation": "Deep watch observes in-place mutation of one object, so both args are the same reference.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "reactive"
  ]
},
{
  "id": 987,
  "type": "practical",
  "question": "What logs? ``` <script setup> import { ref, watch } from \"vue\" const n = ref(0) watch(n, v => console.log(v), { flush: \"sync\" }) n.value = 1 n.value = 2 </script> ```",
  "options": [
    "2 only (coalesced)",
    "Nothing",
    "1 then 2 (sync flush delivers each intermediate value)",
    "Error: sync invalid for watch"
  ],
  "correctIndex": 2,
  "explanation": "flush:\"sync\" invokes the watcher immediately on every write, unlike the default queued flush which coalesces same-tick changes.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 988,
  "type": "practical",
  "question": "Scenario: watcher callback writes its own source n++ each run without guard. What happens?",
  "options": [
    "Runs once safely",
    "Stops on first write",
    "Vue deduplicates forever",
    "Re-triggers itself repeatedly (potential infinite loop)"
  ],
  "correctIndex": 3,
  "explanation": "Writing the watched source inside its callback re-schedules the watcher, looping without a guard.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers",
    "reactivity"
  ]
},
{
  "id": 989,
  "type": "practical",
  "question": "What is logged? ``` <script setup> import { ref, watch } from \"vue\" const q = ref(\"\") watch(q, v => console.log(\"search:\" + v)) q.value = \"a\" q.value = \"ab\" </script> ```",
  "options": [
    "search:ab only (queued job coalesces same-tick sets to the latest value)",
    "search:a only",
    "search:a then search:ab",
    "Nothing"
  ],
  "correctIndex": 0,
  "explanation": "Default async flush queues one watcher job per tick, so synchronous sets a then ab deliver only the latest (ab); flush:\"sync\" would deliver both.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 990,
  "type": "practical",
  "question": "What logs with immediate? ``` <script setup> import { ref, watch } from \"vue\" const n = ref(4) watch(n, (now, before) => console.log(now, before), { immediate: true }) </script> ```",
  "options": [
    "Nothing until change",
    "4 undefined at once",
    "4 0",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "immediate invokes the callback right away with current value and undefined previous.",
  "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
  "topics": [
    "watchers"
  ]
},
{
  "id": 991,
  "type": "practical",
  "question": "What is the hook order logged on mount? ``` <script setup> import { onBeforeMount, onMounted } from \"vue\" onBeforeMount(() => console.log(\"before\")) onMounted(() => console.log(\"mounted\")) </script> <template><p>x</p></template> ```",
  "options": [
    "mounted, before",
    "Only mounted",
    "before, mounted",
    "before twice"
  ],
  "correctIndex": 2,
  "explanation": "onBeforeMount precedes DOM insertion and onMounted follows it.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 992,
  "type": "practical",
  "question": "Scenario: parent and child both log onMounted. Initial mount order?",
  "options": [
    "Parent then child",
    "Only parent (root)",
    "Random",
    "Child then parent"
  ],
  "correctIndex": 3,
  "explanation": "Children finish mounting before the parent mounted hook runs.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "components"
  ]
},
{
  "id": 993,
  "type": "practical",
  "question": "What is logged when show flips true->false (component with both hooks)? ``` onBeforeUnmount logs \"before\", onUnmounted logs \"after\" ```",
  "options": [
    "before then after",
    "after then before",
    "Only before",
    "Only after"
  ],
  "correctIndex": 0,
  "explanation": "Teardown mirrors setup: beforeUnmount while DOM remains, onUnmounted after removal.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 994,
  "type": "practical",
  "question": "Scenario: composable useTimer() called at top of setup registers onMounted/onUnmounted. Component unmounts. Timers cleaned?",
  "options": [
    "No, composable hooks ignored",
    "Yes, same-instance hooks clean up",
    "Only if returned",
    "Error calling hooks in composable"
  ],
  "correctIndex": 1,
  "explanation": "Hooks registered synchronously in setup bind to the calling instance and run its cleanup.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "composables"
  ]
},
{
  "id": 995,
  "type": "practical",
  "question": "What can el ref read in setup vs onMounted? ``` const el = ref(null) console.log(el.value) onMounted(() => console.log(el.value?.tagName)) ``` template <p ref=\"el\">",
  "options": [
    "setup: P element, mounted: null",
    "Both P",
    "setup: null, mounted: P",
    "Both null"
  ],
  "correctIndex": 2,
  "explanation": "Refs are null before first render and populated by mounted time.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "ref"
  ]
},
{
  "id": 996,
  "type": "practical",
  "question": "Scenario: click handler (after setup) calls\n\n```\nonMounted(() => log).\n```\n\nWhat happens on later mount?",
  "options": [
    "Registers normally",
    "Registers on parent",
    "Throws always",
    "Does nothing/warns: no active instance during handler"
  ],
  "correctIndex": 3,
  "explanation": "Lifecycle registration requires an active setup instance; late calls from handlers cannot attach.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "composables"
  ]
},
{
  "id": 997,
  "type": "practical",
  "question": "What order logs on update? ``` onBeforeUpdate log \"before\", onUpdated log \"after\" ``` when state changes and DOM patches",
  "options": [
    "before, after",
    "after, before",
    "Only after",
    "before twice"
  ],
  "correctIndex": 0,
  "explanation": "beforeUpdate runs pre-patch and updated post-patch.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 998,
  "type": "practical",
  "question": "Scenario: child throws in setup, parent errorCaptured logs and returns false, grandparent would log. What prints?",
  "options": [
    "parent and grandparent",
    "parent only (false stops propagation)",
    "grandparent only",
    "Nothing"
  ],
  "correctIndex": 1,
  "explanation": "Returning false from errorCaptured halts upward propagation after handling.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle"
  ]
},
{
  "id": 999,
  "type": "practical",
  "question": "What renders/logs for KeepAlive child first appearance? ``` onMounted log \"m\", onActivated log \"a\" ```",
  "options": [
    "a then m",
    "Only a",
    "m then a",
    "Only m"
  ],
  "correctIndex": 2,
  "explanation": "First activation follows mount: mounted first, then activated.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "keep-alive"
  ]
},
{
  "id": 1000,
  "type": "practical",
  "question": "Scenario: SSR component setup reads window.innerWidth directly. On server render?",
  "options": [
    "Works fine",
    "Hydrates automatically fixes",
    "Returns 0 silently all cases",
    "ReferenceError/warning: window undefined on server; guard with client check/onMounted"
  ],
  "correctIndex": 3,
  "explanation": "Browser globals do not exist during server setup, so unguarded access crashes SSR.",
  "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
  "topics": [
    "lifecycle",
    "ssr"
  ]
},
{
  "id": 1001,
  "type": "practical",
  "question": "What does Child render? ``` <Child count=\"5\" /> ``` Child: defineProps({count: Number}), template {{ count }}:{{ typeof count }}",
  "options": [
    "5:string (static attribute)",
    "5:number",
    "Error type mismatch blocks render",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "Static attributes are strings; numeric props need binding :count=\"5\" to keep number type.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 1002,
  "type": "practical",
  "question": "What renders? ``` <Child :count=\"5\" /> ``` Child count Number template {{ count + 1 }}",
  "options": [
    "51 string concat",
    "6 numeric addition",
    "Error",
    "5 literal"
  ],
  "correctIndex": 1,
  "explanation": "Bound expression passes a real number, so arithmetic works numerically.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 1003,
  "type": "practical",
  "question": "Scenario: Child defines items default: () => []. Two instances push locally (bad practice aside), do they share the array?",
  "options": [
    "Yes shared literal default",
    "Factory runs once globally",
    "No, factory gives each instance its own array",
    "Error for array default"
  ],
  "correctIndex": 2,
  "explanation": "Factory defaults execute per instance, preventing shared mutable defaults across children.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 1004,
  "type": "practical",
  "question": "What happens in dev? Child age validator v>=0, parent passes\n\n```\n:age=\"-1\".\n```\n\nRendering?",
  "options": [
    "Throws and unmounts",
    "Parent value rejected silently to undefined",
    "Coerced to 0",
    "Console warning, still renders -1"
  ],
  "correctIndex": 3,
  "explanation": "Validators warn in development but do not coerce or block rendering.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 1005,
  "type": "practical",
  "question": "What renders? ``` <Child max-count=\"3\" /> ``` Child defines maxCount Number, template {{ maxCount }} typeof",
  "options": [
    "3 string due kebab+static",
    "Undefined camel mismatch",
    "3 number auto-parsed",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "kebab maps to camelCase prop, but static value remains a string despite Number declaration.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 1006,
  "type": "practical",
  "question": "Scenario: component with inheritAttrs:false root\n\n```\n<section><slot/></section>,\n```\n\nparent passes class=\"panel\" and data-x=\"1\". Where do attrs land?",
  "options": [
    "On section automatically",
    "Nowhere static; available as $attrs for manual binding by component",
    "On body",
    "Dropped with warning always"
  ],
  "correctIndex": 1,
  "explanation": "Disabling inheritance exposes attrs via $attrs so the component chooses their sometimes-inner target.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "components"
  ]
},
{
  "id": 1007,
  "type": "practical",
  "question": "What renders after parent changes prop? Child template {{ title }}, parent title ref \"A\" then \"B\".",
  "options": [
    "A frozen at creation",
    "title.value",
    "B (props flow down reactively)",
    "Error parent cannot update"
  ],
  "correctIndex": 2,
  "explanation": "Props are reactive inputs refreshed by parent re-render with new values.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "reactivity"
  ]
},
{
  "id": 1008,
  "type": "practical",
  "question": "What does v-bind object pass? ``` <Child v-bind=\"{ label: 'Hi', count: 2 }\" /> ``` Child props label/count",
  "options": [
    "Only label (object ignored)",
    "Error v-bind object on component",
    "count as string \"2\"",
    "label Hi and count 2 as props"
  ],
  "correctIndex": 3,
  "explanation": "Object spread binds each key as attribute/prop preserving expression types.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "directives"
  ]
},
{
  "id": 1009,
  "type": "practical",
  "question": "Scenario: child tries props.count++ in its own method (classic setup destructured aside). Dev behavior?",
  "options": [
    "Warning readonly prop mutation, local change not authoritative",
    "Parent count updates",
    "Silently persists to parent",
    "Throws prod"
  ],
  "correctIndex": 0,
  "explanation": "Props are one-way; direct assignment warns in dev and parent remains source of truth.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props",
    "emits"
  ]
},
{
  "id": 1010,
  "type": "practical",
  "question": "What renders? Required title missing: ``` <Child /> ``` Child required title String, template {{ title ?? \"none\" }}",
  "options": [
    "Hard error blank page",
    "Dev warning missing required, renders none",
    "Empty string without warning in dev",
    "title literal"
  ],
  "correctIndex": 1,
  "explanation": "Required props warn in development when omitted; rendering continues with undefined.",
  "docUrl": "https://vuejs.org/guide/components/props.html",
  "topics": [
    "props"
  ]
},
{
  "id": 1011,
  "type": "practical",
  "question": "What payload does parent receive? ``` <script setup> const emit = defineEmits([\"save\"]) emit(\"save\", { id: 4, ok: true }) </script> <template><Child @save=\"onSave\" /></template> ```",
  "options": [
    "Undefined",
    "\"save\" string",
    "{ id: 4, ok: true } object payload",
    "Component instance"
  ],
  "correctIndex": 2,
  "explanation": "Declared emits deliver the exact payload object to the parent listener.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 1012,
  "type": "practical",
  "question": "Scenario: Child emits undeclared \"ping\" with 7, parent listens @ping on Child. Dev + behavior?",
  "options": [
    "Parent gets undefined",
    "Hard error no delivery",
    "Falls to root DOM ping",
    "Warning undeclared emit; listener still receives 7"
  ],
  "correctIndex": 3,
  "explanation": "Undeclared emits still fire at runtime but warn in development; declaration affects fallthrough/documentation.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 1013,
  "type": "practical",
  "question": "What does parent handler receive on click? ``` const emit = defineEmits([\"chosen\"]) </script> <template><button @click=\"emit('chosen', 'a')\">A</button></template> ``` parent @chosen=\"picked = $event\"",
  "options": [
    "String a",
    "MouseEvent",
    "chosen event name",
    "Clicked button element"
  ],
  "correctIndex": 0,
  "explanation": "$event in a component listener is the emitted payload, here the string a.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "event-handling"
  ]
},
{
  "id": 1014,
  "type": "practical",
  "question": "Scenario: validator\n\n```\ndefineEmits({ save: p => typeof p === \"string\" })\n```\n\nand emit(\"save\", 42). Dev?",
  "options": [
    "42 delivered silently",
    "Warning invalid emit payload, still delivered",
    "Throws",
    "Coerced to \"42\""
  ],
  "correctIndex": 1,
  "explanation": "Emit validators warn in dev for invalid payloads without blocking/coercing delivery.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 1015,
  "type": "practical",
  "question": "What happens with @save.once on component?",
  "options": [
    "Syntax invalid on components",
    "Save emitted once globally",
    "Handler runs for first save emit only",
    "Listener removed from DOM root only"
  ],
  "correctIndex": 2,
  "explanation": "Event modifiers apply to component listeners, so .once unsubscribes after first delivery.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "event-handling"
  ]
},
{
  "id": 1016,
  "type": "practical",
  "question": "Child declares emits [\"click\"] but root is <button>. Parent @click=\"n++\" on Child. Clicking button child: n?",
  "options": [
    "Increments via fallthrough (declared so still?)",
    "Error",
    "Both native and emit double-fire",
    "Declared click is reserved: parent listener receives component emit only if child emits it; plain DOM click does not auto-emit"
  ],
  "correctIndex": 3,
  "explanation": "Declaring click reserves it as component event; without an explicit emit the parent handler is not triggered by native bubbling semantics of a custom event.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "components"
  ]
},
{
  "id": 1017,
  "type": "practical",
  "question": "What does defineModel child emit when its model set to \"New\"? Parent bound title starts \"Old\".",
  "options": [
    "update:title (named) / update:modelValue (default) with New, parent updates",
    "Nothing; parent reads DOM",
    "\"change\" native event",
    "Slot content"
  ],
  "correctIndex": 0,
  "explanation": "Model writes emit update events the parent applies to its bound variable.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "v-model"
  ]
},
{
  "id": 1018,
  "type": "practical",
  "question": "Scenario: Options component method calls\n\n```\nthis.$emit(\"close\").\n```\n\nParent @close sets open=false. On call, open?",
  "options": [
    "Stays true",
    "false (custom event received directly, no bubbling needed)",
    "DOM click fired",
    "Error $emit missing"
  ],
  "correctIndex": 1,
  "explanation": "$emit delivers directly to the parent component listener.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "options-api"
  ]
},
{
  "id": 1019,
  "type": "practical",
  "question": "What payload list does parent collect after two emits save(1), save(2) with handler push($event)?",
  "options": [
    "[1]",
    "2 only",
    "[1, 2]",
    "Error second emit ignored"
  ],
  "correctIndex": 2,
  "explanation": "Each emit invokes the listener with its payload; handler accumulates both.",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits"
  ]
},
{
  "id": 1020,
  "type": "practical",
  "question": "Scenario: undeclared click on multi-root child. Parent @click handler. Behavior?",
  "options": [
    "Becomes prop click",
    "Reserved automatically",
    "Dropped entirely",
    "Falls through to all roots like other attrs (may fire per root click)"
  ],
  "correctIndex": 3,
  "explanation": "Undeclared listeners are fallthrough attrs; on multi-root children they inherit to roots (same caveat as other fallthrough).",
  "docUrl": "https://vuejs.org/guide/components/events.html",
  "topics": [
    "emits",
    "components"
  ]
},
{
  "id": 1021,
  "type": "practical",
  "question": "What renders? ``` <Card><template #header><h2>Top</h2></template><p>Body</p></Card> ``` Card: <slot name=\"header\">H</slot><slot>B</slot>",
  "options": [
    "Top heading then Body",
    "H then Body (named slot ignored)",
    "Body only",
    "Top only"
  ],
  "correctIndex": 0,
  "explanation": "Named template fills header outlet; plain content fills default outlet.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1022,
  "type": "practical",
  "question": "What renders with no children? Child template\n\n```\n<slot>Empty</slot>\n```",
  "options": [
    "Nothing",
    "Empty fallback",
    "slot literal",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Fallback content renders when parent provides none.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1023,
  "type": "practical",
  "question": "What does parent content receive? ``` <List v-slot=\"{ item }\">{{ item.label }}</List> ``` List renders <slot :item=\"{label:'One'}\" />",
  "options": [
    "List instance",
    "item literal",
    "One",
    "Undefined"
  ],
  "correctIndex": 2,
  "explanation": "Scoped slot props arrive as the slot argument destructured by parent.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1024,
  "type": "practical",
  "question": "Scenario: parent label=\"P\", child label=\"C\", slot content {{ label }}. Rendered in slot?",
  "options": [
    "C child scope",
    "Both",
    "Empty",
    "P parent scope (content compiled in parent)"
  ],
  "correctIndex": 3,
  "explanation": "Slot content evaluates in parent scope plus slot props, not child data.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1025,
  "type": "practical",
  "question": "What renders? Child has two default outlets\n\n```\n<slot/><slot/>\n```\n\nparent content <b>X</b>",
  "options": [
    "X twice duplicated",
    "X once (second suppressed)",
    "Empty",
    "Error duplicate slot"
  ],
  "correctIndex": 0,
  "explanation": "Each outlet renders provided content independently.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1026,
  "type": "practical",
  "question": "What renders? ``` <Layout><template #footer>Foot</template>Body</Layout> ``` Layout only has default <slot>Def</slot>",
  "options": [
    "Foot",
    "Body only (footer content has no outlet, so it is not rendered)",
    "Def fallback (default slot empty)",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Layout has only a default outlet, so the plain Body content renders there; #footer content has no matching outlet and is not rendered.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1027,
  "type": "practical",
  "question": "What text renders per iteration? ``` <List v-for=\"e in entries\" :key=\"e.id\" v-slot=\"{item}\">{{ item.name }}</List> ``` List slot per entry :item=\"e\"",
  "options": [
    "One name repeated",
    "e.name literal",
    "Each entry name in order",
    "Nothing"
  ],
  "correctIndex": 2,
  "explanation": "Parent loops List instances; each scoped slot invocation supplies that iteration item.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots",
    "v-for"
  ]
},
{
  "id": 1028,
  "type": "practical",
  "question": "Scenario: parent writes <template v-slot:header> without # shorthand around <h2>. Child slot name header. Renders?",
  "options": [
    "Default",
    "Nothing (v-slot:header invalid)",
    "Colon literal",
    "Header h2"
  ],
  "correctIndex": 3,
  "explanation": "v-slot:header is the long form of #header and fills the named outlet.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots",
    "templates"
  ]
},
{
  "id": 1029,
  "type": "practical",
  "question": "What renders when parent supplies default content but child fallback exists?",
  "options": [
    "Provided content (fallback suppressed)",
    "Fallback",
    "Both stacked",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Provided content replaces fallback for that slot.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1030,
  "type": "practical",
  "question": "What does slot prop binding on child do? ``` <slot :user=\"{ name: 'Ada' }\" /> ``` parent v-slot=\"p\" {{ p.user.name }}",
  "options": [
    "p is component",
    "Ada",
    "user object literal",
    "Undefined"
  ],
  "correctIndex": 1,
  "explanation": "Bindings on slot outlet become properties of parent slot argument.",
  "docUrl": "https://vuejs.org/guide/components/slots.html",
  "topics": [
    "slots"
  ]
},
{
  "id": 1031,
  "type": "practical",
  "question": "What does leaf render? Root provide(\"theme\",\"red\"), Middle (no provide) renders Leaf, Leaf inject(\"theme\")",
  "options": [
    "undefined",
    "blue default",
    "red from nearest ancestor provider",
    "Error missing"
  ],
  "correctIndex": 2,
  "explanation": "Inject walks ancestors and finds root provide through intermediates.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 1032,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { provide, inject } from \"vue\" provide(\"n\", 7) const v = inject(\"n\", 0) </script> <template><p>{{ v }}</p></template> ``` in descendant component",
  "options": [
    "0 default",
    "Error self inject",
    "undefined",
    "7 provided"
  ],
  "correctIndex": 3,
  "explanation": "Descendant finds ancestor provide; default only used when absent.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 1033,
  "type": "practical",
  "question": "Scenario: sibling A provides \"x\"=1, sibling B injects \"x\" default 9 (same parent, neither ancestor). B gets?",
  "options": [
    "9 default / undefined warning (siblings cannot inject)",
    "1 from sibling",
    "Parent value",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Provide scope is descendants only; siblings are not ancestors.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "components"
  ]
},
{
  "id": 1034,
  "type": "practical",
  "question": "What happens to plain value updates? Provider provides theme=\"dark\" string; provider later changes local var but provide call ran once with string. Descendant sees?",
  "options": [
    "Live updates automatically",
    "Stale dark unless provided value is ref/reactive",
    "Undefined after change",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Plain provided values are snapshots; reactivity requires providing a ref/reactive object.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "reactivity"
  ]
},
{
  "id": 1035,
  "type": "practical",
  "question": "What renders after descendant increments provided ref? Parent provides count ref(0), parent template {{count}}, leaf count.value++ on click then parent shows?",
  "options": [
    "0 stale",
    "Error readonly",
    "1 both share same ref",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Provided ref is shared live state; parent and leaf read/write same ref.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "ref"
  ]
},
{
  "id": 1036,
  "type": "practical",
  "question": "Scenario: component provides key then injects same key in its own setup. Result?",
  "options": [
    "Own provided value",
    "Error always",
    "DOM value",
    "Miss/warning (inject looks to ancestors, not self)"
  ],
  "correctIndex": 3,
  "explanation": "Self-provide registers for descendants; own inject searches upward.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 1037,
  "type": "practical",
  "question": "What does leaf inject when middle shadows? Root theme red, Middle provide theme blue, Leaf inject",
  "options": [
    "blue nearest provider",
    "red root wins",
    "undefined",
    "Both merged"
  ],
  "correctIndex": 0,
  "explanation": "Nearest ancestor provider wins/shadows farther ones.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 1038,
  "type": "practical",
  "question": "What does inject(\"missing\",\"fb\") log? Descendant with no provider for missing",
  "options": [
    "undefined",
    "fb from default argument",
    "Error",
    "missing string key"
  ],
  "correctIndex": 1,
  "explanation": "Second argument is used when no ancestor provides the key.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 1039,
  "type": "practical",
  "question": "Scenario: provider passes readonly(state). Descendant tries state.n=2. Dev + value?",
  "options": [
    "Writes succeed",
    "Parent crashes",
    "Warning blocked, value unchanged via readonly view",
    "Inject returns raw"
  ],
  "correctIndex": 2,
  "explanation": "Readonly provided view blocks writes with dev warning while reads stay live.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject",
    "readonly"
  ]
},
{
  "id": 1040,
  "type": "practical",
  "question": "What renders via Symbol key? Provider provide(SYM, \"lib\"), descendant inject(SYM) in template",
  "options": [
    "undefined unless string",
    "Error symbols not allowed",
    "[object Symbol]",
    "lib (same Symbol reference)"
  ],
  "correctIndex": 3,
  "explanation": "Symbol identity keys match by reference, avoiding collisions.",
  "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
  "topics": [
    "provide-inject"
  ]
},
{
  "id": 1041,
  "type": "practical",
  "question": "What renders after inc()? ``` <script setup> import { ref } from \"vue\" function useCounter(){ const n = ref(10); return { n, inc: () => n.value++ } } const { n, inc } = useCounter() </script> <template><button @click=\"inc\">{{ n }}</button></template> ```",
  "options": [
    "11",
    "10",
    "n literal",
    "Error destructured ref"
  ],
  "correctIndex": 0,
  "explanation": "Returned ref stays live in template (auto-unwrapped) and inc mutates .value.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables"
  ]
},
{
  "id": 1042,
  "type": "practical",
  "question": "Scenario: A and B each call useCounter() making own ref. A inc once. B renders?",
  "options": [
    "Shared incremented",
    "Unchanged own initial (per-call state)",
    "Error two calls",
    "B mirrors A"
  ],
  "correctIndex": 1,
  "explanation": "Refs created inside the composable body are per-caller unless module-shared.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables"
  ]
},
{
  "id": 1043,
  "type": "practical",
  "question": "What renders? Composable returns ref(5) directly:\n\n```\nconst n = useCount();\n```\n\ntemplate {{ n }}",
  "options": [
    "undefined",
    "Ref object",
    "5",
    "useCount literal"
  ],
  "correctIndex": 2,
  "explanation": "Top-level template refs auto-unwrap, displaying 5.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "ref"
  ]
},
{
  "id": 1044,
  "type": "practical",
  "question": "Scenario: useDouble(source) with toValue(source)*2, source is getter () => base.value, base 3 then 4. Rendered doubled?",
  "options": [
    "6 frozen",
    "3",
    "Error getter unsupported",
    "8 after base changes (getter normalized reactively)"
  ],
  "correctIndex": 3,
  "explanation": "MaybeRefOrGetter composables read via toValue inside computed, staying reactive to getter sources.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "computed"
  ]
},
{
  "id": 1045,
  "type": "practical",
  "question": "Scenario: useMouse registers listener in onMounted and does not remove it. Component unmount/remount repeatedly. Consequence?",
  "options": [
    "Leaked listeners accumulate (missing cleanup)",
    "Vue auto-removes",
    "Listeners become props",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Symmetric onUnmounted cleanup is required; omitted removal leaks handlers.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "lifecycle"
  ]
},
{
  "id": 1046,
  "type": "practical",
  "question": "Scenario: module-scope ref sharedCount inside composable file; two components call useShared(). One increments. Other renders?",
  "options": [
    "Unchanged",
    "Incremented shared value",
    "Error module ref",
    "Both reset"
  ],
  "correctIndex": 1,
  "explanation": "State created outside the function at module scope is shared singleton across callers.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables"
  ]
},
{
  "id": 1047,
  "type": "practical",
  "question": "What happens if useFeature() (calling onMounted/inject) is invoked inside a click handler instead of setup?",
  "options": [
    "Works normally",
    "Registers on root",
    "Hooks/inject fail to bind (no active instance), warning/nothing",
    "Becomes global"
  ],
  "correctIndex": 2,
  "explanation": "Instance-bound composables must be called synchronously during setup.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "lifecycle"
  ]
},
{
  "id": 1048,
  "type": "practical",
  "question": "What does caller template show? Composable returns { doubled } computed from count ref 2, incremented to 3. doubled?",
  "options": [
    "4 stale",
    "Error computed in object",
    "3",
    "6"
  ],
  "correctIndex": 3,
  "explanation": "Returned computed remains reactive in caller and recomputes from count=3.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "computed"
  ]
},
{
  "id": 1049,
  "type": "practical",
  "question": "Scenario: composable destructures options object passed as plain snapshot {limit:1}; parent limit changes to 5 but composable used snapshot. Behavior?",
  "options": [
    "Stale 1 (needs ref/getter toValue for reactive options)",
    "Live updates",
    "Error",
    "Parent prop auto"
  ],
  "correctIndex": 0,
  "explanation": "Plain snapshot options freeze; reactive options require ref/getter normalization.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "watchers"
  ]
},
{
  "id": 1050,
  "type": "practical",
  "question": "What renders? ``` <script setup> import { ref } from \"vue\" function useTotal(initial){ const total = ref(initial); return total } const t = useTotal(9) </script> <template><p>{{ t }}</p></template> ```",
  "options": [
    "total literal",
    "9",
    "[object Object]",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Returned ref unwraps in template to 9.",
  "docUrl": "https://vuejs.org/guide/reusability/composables.html",
  "topics": [
    "composables",
    "ref"
  ]
},
{
  "id": 1051,
  "type": "practical",
  "question": "What does parent render after child model write? ``` <script setup> const model = defineModel() function bump(){ model.value++ } </script> ``` Parent <Child v-model=\"count\"/> count=1, click bump once",
  "options": [
    "1",
    "model literal",
    "2 (update:modelValue round-trip)",
    "Error defineModel write"
  ],
  "correctIndex": 2,
  "explanation": "Writing the model ref emits update:modelValue and parent assigns count=2.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model"
  ]
},
{
  "id": 1052,
  "type": "practical",
  "question": "What text holds after typing \" hi \" (spaces) into <input v-model.trim=\"text\">?",
  "options": [
    "\" hi \" with spaces",
    "Error trim unsupported",
    "Empty",
    "\"hi\" trimmed on sync"
  ],
  "correctIndex": 3,
  "explanation": "trim modifier removes surrounding whitespace from the bound value.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1053,
  "type": "practical",
  "question": "When does text update with v-model.lazy after typing \"a\" (no blur/change yet)?",
  "options": [
    "Only on change event (blur/enter)",
    "Immediately on input",
    "Never",
    "On click only"
  ],
  "correctIndex": 0,
  "explanation": "lazy switches sync to change event.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1054,
  "type": "practical",
  "question": "What does checkbox hold checked? ``` <input type=\"checkbox\" v-model=\"agree\" true-value=\"yes\" false-value=\"no\"> ``` agree initially \"no\"",
  "options": [
    "true boolean",
    "\"yes\" string when checked",
    "\"on\"",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Custom true-value replaces default boolean storage when checked.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1055,
  "type": "practical",
  "question": "What does picked hold? Radios value a/b, v-model picked ref \"b\", b radio checked in template. Rendered picked?",
  "options": [
    "\"a\"",
    "true",
    "\"b\"",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Model equals checked radio value b.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1056,
  "type": "practical",
  "question": "What value after typing 12px into v-model.number text input?",
  "options": [
    "\"12px\"",
    "Error",
    "NaN",
    "12 number (parseFloat)"
  ],
  "correctIndex": 3,
  "explanation": "number modifier parseFloats, yielding 12 from 12px.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1057,
  "type": "practical",
  "question": "Scenario:\n\n```\n<Child v-model:title=\"page\"/>\n```\n\nwith defineModel(\"title\") in child; child sets title=\"New\". Parent page?",
  "options": [
    "New via update:title",
    "Unchanged",
    "Old plus New concatenated",
    "Error named model"
  ],
  "correctIndex": 0,
  "explanation": "Named models emit update:<name> to the parent bound variable.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model"
  ]
},
{
  "id": 1058,
  "type": "practical",
  "question": "What does select multiple hold after checking A and C? picked=[] checkboxes value A/B/C v-model picked",
  "options": [
    "\"AC\" string",
    "Array [\"A\",\"C\"]",
    "true",
    "Single last C"
  ],
  "correctIndex": 1,
  "explanation": "Array-bound checkboxes collect checked values in application order.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1059,
  "type": "practical",
  "question": "Scenario: child uses manual pattern prop modelValue + emit update:modelValue on input. Parent v-model=\"name\". Typing \"x\" makes name?",
  "options": [
    " undefined",
    "DOM only",
    "\"x\" after emit assignment",
    "Error manual pattern"
  ],
  "correctIndex": 2,
  "explanation": "Manual contract mirrors defineModel: emit triggers parent assignment.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "emits"
  ]
},
{
  "id": 1060,
  "type": "practical",
  "question": "What renders? ``` <input v-model=\"text\"> <p>{{ text }}</p> ``` text ref \"hi\", user types \"yo\" replacing content",
  "options": [
    "hi stale",
    "hi yo",
    "Empty",
    "yo (input event sync)"
  ],
  "correctIndex": 3,
  "explanation": "Default v-model syncs on input, paragraph re-renders yo.",
  "docUrl": "https://vuejs.org/guide/components/v-model.html",
  "topics": [
    "v-model",
    "forms"
  ]
},
{
  "id": 1061,
  "type": "practical",
  "question": "What is in DOM? ``` <script setup> const show = ref(false) </script> <template><p v-if=\"show\">A</p><p v-else>B</p></template> ```",
  "options": [
    "B only (A removed)",
    "A only",
    "Both A and B",
    "Neither"
  ],
  "correctIndex": 0,
  "explanation": "False v-if branch is absent; else branch renders B.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1062,
  "type": "practical",
  "question": "What renders for day=\"Sat\"? ``` <p v-if=\"day === 'Weekday'\">Work</p><p v-else-if=\"day === 'Sat'\">Rest</p><p v-else>?</p> ```",
  "options": [
    "Work",
    "Rest (second branch matches)",
    "?",
    "Error comparing strings in v-if"
  ],
  "correctIndex": 1,
  "explanation": "String equality in the else-if branch selects Rest when day is Sat.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1063,
  "type": "practical",
  "question": "Scenario: input inside v-if branch typed \"x\", branch toggles off/on with same tag no key. Input value on return?",
  "options": [
    "Preserved x",
    "x moved to else",
    "Empty/reset (element recreated)",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "v-if destroys DOM on false; recreation is a fresh element without typed state (key distinction aside).",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1064,
  "type": "practical",
  "question": "What style applies? ``` <script setup> const ok=false </script> <template><p v-show=\"ok\">x</p></template> ```",
  "options": [
    "Removed from DOM",
    "Error v-show false",
    "Visibility hidden class only",
    "display:none inline style, element present"
  ],
  "correctIndex": 3,
  "explanation": "v-show keeps element and sets display:none when false.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1065,
  "type": "practical",
  "question": "What renders when ok=true? ``` <template v-if=\"ok\"><span>A</span><span>B</span></template> ```",
  "options": [
    "A and B spans, no wrapper node",
    "Nothing wrapper",
    "A only",
    "template literal"
  ],
  "correctIndex": 0,
  "explanation": "Template v-if groups children under one condition without a DOM wrapper.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1066,
  "type": "practical",
  "question": "Scenario: two same-tag inputs in if/else with different keys, first typed \"x\", toggle branch. Second input value?",
  "options": [
    "x reused",
    "Empty (different key forces recreation)",
    "x plus warning",
    "Shared model"
  ],
  "correctIndex": 1,
  "explanation": "Changed key prevents element reuse across branches.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1067,
  "type": "practical",
  "question": "What renders for score exactly 70? ``` <p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>None</p> ```",
  "options": [
    "Gold",
    "None",
    "Silver (70 satisfies >= 70 in the else-if branch)",
    "All branches"
  ],
  "correctIndex": 2,
  "explanation": "90 fails, then 70 >= 70 passes, so the Silver else-if branch renders.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1068,
  "type": "practical",
  "question": "What is removed? ``` <p v-if=\"ok\">A</p><p v-show=\"ok\">B</p> ``` ok=false",
  "options": [
    "Both have display none",
    "Neither",
    "A hidden, B absent",
    "A absent from DOM, B present hidden"
  ],
  "correctIndex": 3,
  "explanation": "v-if removes; v-show hides with style.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1069,
  "type": "practical",
  "question": "Scenario: show ref toggles component off/on; child local counter was 3 before off. After on (no KeepAlive) counter?",
  "options": [
    "Initial counter (fresh instance)",
    "3 preserved",
    "Error",
    "Parent counter syncs"
  ],
  "correctIndex": 0,
  "explanation": "v-if teardown destroys instance state; recreation initializes fresh.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if",
    "components"
  ]
},
{
  "id": 1070,
  "type": "practical",
  "question": "What renders for count=0? ``` <p v-if=\"count\">Has</p><p v-else>Zero</p> ```",
  "options": [
    "Has (0 truthy string)",
    "Zero (0 falsy)",
    "Both",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "JS truthiness: 0 is falsy, else branch renders.",
  "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
  "topics": [
    "v-if"
  ]
},
{
  "id": 1071,
  "type": "practical",
  "question": "What text renders? ``` <template><span v-for=\"ch in 'abc'\" :key=\"ch\">{{ ch }}.</span></template> ```",
  "options": [
    "abc as one string",
    "a.b.c. (one span per character of the string)",
    "Error: strings cannot be iterated",
    "3 spans with indices only"
  ],
  "correctIndex": 2,
  "explanation": "String sources are iterable character by character in v-for, with each ch bound per iteration.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1072,
  "type": "practical",
  "question": "What text renders? ``` <span v-for=\"n in 3\" :key=\"n\">{{ n }}</span> ```",
  "options": [
    "Error number source",
    "012",
    "3 once",
    "123"
  ],
  "correctIndex": 3,
  "explanation": "Numeric v-for iterates 1..3 inclusive.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1073,
  "type": "practical",
  "question": "What renders? ``` <span v-for=\"(v,k,i) in {a:1,b:2}\" :key=\"k\">{{ i }}-{{ k }}={{ v }} </span> ```",
  "options": [
    "0-a=1 1-b=2",
    "a=1 b=2 no indices",
    "Error object order",
    "1-a=1 2-b=2"
  ],
  "correctIndex": 0,
  "explanation": "Object aliases are value, key, index in enumeration order.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1074,
  "type": "practical",
  "question": "Scenario: list [A,B] id keys, A local counter 3, list reversed. Where is counter/state?",
  "options": [
    "Stays at first position",
    "Moves with A to second (key identity)",
    "Lost",
    "Copied to both"
  ],
  "correctIndex": 1,
  "explanation": "Stable keys tie DOM/component identity to data item across reorder.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1075,
  "type": "practical",
  "question": "Scenario: same reorder but key=index. A counter 3 at position0, list reversed. Counter appears?",
  "options": [
    "With A at new position",
    "Reset",
    "At position0 on B (positional reuse)",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "Index keys reuse by slot, so state sticks to position not item.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1076,
  "type": "practical",
  "question": "What renders? ``` <script setup> const nums=[3,1,2] </script> <template><span v-for=\"n in [...nums].sort((a,b)=>a-b)\" :key=\"n\">{{ n }}</span></template> ```",
  "options": [
    "312 original",
    "21 3",
    "Error sort in template",
    "123 sorted copy"
  ],
  "correctIndex": 3,
  "explanation": "Sorting a spread copy in the expression renders ascending without mutating source.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1077,
  "type": "practical",
  "question": "What text after reactive reverse? ``` <script setup> import {ref} from \"vue\" const items=ref([\"a\",\"b\"]) items.value.reverse() </script> <template><span v-for=\"i in items\" :key=\"i\">{{ i }}</span></template> ```",
  "options": [
    "ba",
    "ab",
    "Error reverse",
    "Empty"
  ],
  "correctIndex": 0,
  "explanation": "Reactive array reverse notifies and rows render in new order with stable keys.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for",
    "reactive"
  ]
},
{
  "id": 1078,
  "type": "practical",
  "question": "What renders for empty array v-for with surrounding text \"Done\"?",
  "options": [
    "Done plus one empty row",
    "Done only, zero rows",
    "Error empty",
    "Done repeated"
  ],
  "correctIndex": 1,
  "explanation": "Empty source iterates zero times.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1079,
  "type": "practical",
  "question": "What renders? ``` <template v-for=\"i in [1,2]\" :key=\"i\"><b>{{ i }}</b><i>x</i></template> ```",
  "options": [
    "One b/i pair",
    "Error template v-for",
    "Two pairs: 1x and 2x, no wrapper",
    "Only i elements"
  ],
  "correctIndex": 2,
  "explanation": "Template v-for repeats fragment children per item.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for"
  ]
},
{
  "id": 1080,
  "type": "practical",
  "question": "Scenario:\n\n```\n<li v-for=\"u in users\" v-if=\"u.active\">\n```\n\nintended filter. Vue3 precedence result warning/behavior?",
  "options": [
    "Works per-item filtering",
    "Only first user",
    "Active always shown",
    "v-if evaluated before v-for alias scope: u undefined/error—use template wrapper or computed filter"
  ],
  "correctIndex": 3,
  "explanation": "Vue3 v-if higher precedence breaks alias-dependent same-element filtering.",
  "docUrl": "https://vuejs.org/guide/essentials/list.html",
  "topics": [
    "v-for",
    "v-if"
  ]
},
{
  "id": 1081,
  "type": "practical",
  "question": "What renders after pressing Enter in the input, then pressing \"a\"? ``` <script setup> import { ref } from \"vue\" const saved = ref(0) </script> <template><input @keyup.enter=\"saved++\"><p>{{ saved }}</p></template> ```",
  "options": [
    "1 (only Enter increments; \"a\" is filtered out)",
    "2 (every keyup runs)",
    "0 (enter modifier invalid)",
    "Error on keyup"
  ],
  "correctIndex": 0,
  "explanation": "The .enter key modifier filters keyup events to Enter only, so the \"a\" keypress does not increment.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1082,
  "type": "practical",
  "question": "Scenario: outer div @click handler and inner button @click.stop. Click button: outer handler?",
  "options": [
    "Runs too",
    "Does not run (stopPropagation)",
    "Runs twice",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "stop modifier prevents bubbling to outer handler.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1083,
  "type": "practical",
  "question": "What does handler receive as first arg with @click=\"save\" (method reference)?",
  "options": [
    "No arg",
    "Component",
    "Native Event object",
    "Slot props"
  ],
  "correctIndex": 2,
  "explanation": "Method-reference handlers are passed the event.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1084,
  "type": "practical",
  "question": "What value passed by @click=\"save(item.id)\"?",
  "options": [
    "Event only",
    "save function",
    "Nothing",
    "item.id evaluated; event available as $event if passed"
  ],
  "correctIndex": 3,
  "explanation": "Inline calls evaluate explicit arguments in scope.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1085,
  "type": "practical",
  "question": "Scenario: div @click.self=\"n++\", click inner span (not div itself). n?",
  "options": [
    "Unchanged (self requires target is element itself)",
    "Increments",
    "Increments twice",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "self modifier ignores bubbled events where target is a descendant.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1086,
  "type": "practical",
  "question": "What happens pressing Enter alone vs Ctrl+Enter with @keydown.enter.exact=\"save\"?",
  "options": [
    "Both save",
    "Enter alone saves; Ctrl+Enter does not (.exact forbids extra system key)",
    "Ctrl only",
    "Neither"
  ],
  "correctIndex": 1,
  "explanation": "exact requires exact modifier set, so Ctrl+Enter misses plain Enter handler.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1087,
  "type": "practical",
  "question": "What happens on form submit with @submit.prevent=\"send\"?",
  "options": [
    "Page reloads then send",
    "Send blocked",
    "Default prevented, send runs without navigation",
    "Validation only"
  ],
  "correctIndex": 2,
  "explanation": "prevent calls preventDefault before/along handler.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling",
    "forms"
  ]
},
{
  "id": 1088,
  "type": "practical",
  "question": "Scenario: @click=\"() => n++\" inline arrow, click twice. n renders?",
  "options": [
    "0",
    "Error arrow handler",
    "Event object",
    "2"
  ],
  "correctIndex": 3,
  "explanation": "Inline arrow handler executes on each click.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1089,
  "type": "practical",
  "question": "What does @[evt]=\"handler\" with evt=\"focus\" do?",
  "options": [
    "Listens to focus event named by evt",
    "Invalid dynamic event",
    "Binds class focus",
    "Creates slot"
  ],
  "correctIndex": 0,
  "explanation": "Dynamic v-on arguments evaluate to an event name.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling",
    "directives"
  ]
},
{
  "id": 1090,
  "type": "practical",
  "question": "Scenario: capture listener on outer div @click.capture vs inner bubble handler order on inner click?",
  "options": [
    "Inner first",
    "Outer capture first (top-down before target bubble)",
    "Simultaneous",
    "Error capture unsupported"
  ],
  "correctIndex": 1,
  "explanation": "Capture phase runs ancestor-down before target handlers.",
  "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
  "topics": [
    "event-handling"
  ]
},
{
  "id": 1091,
  "type": "practical",
  "question": "What class renders? ``` <script setup> const active=true const error=false </script> <template><div :class=\"{active, error}\">x</div></template> ```",
  "options": [
    "active error",
    "error only",
    "active only",
    "Empty"
  ],
  "correctIndex": 2,
  "explanation": "Object keys with truthy values are included; falsy error excluded.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1092,
  "type": "practical",
  "question": "What inline style renders? ``` <script setup> const a = { color: \"red\" } const b = { background: \"yellow\" } </script> <template><div :style=\"[a, b]\">x</div></template> ```",
  "options": [
    "color:red only",
    "background:yellow only",
    "Both styles overwritten to empty",
    "color:red and background:yellow (non-conflicting keys merge)"
  ],
  "correctIndex": 3,
  "explanation": "Style arrays merge all objects; only conflicting properties are overridden by later entries, distinct keys from both objects apply.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1093,
  "type": "practical",
  "question": "What classes? ``` <div class=\"base\" :class=\"['extra', {on:true, off:false}]\">x</div> ```",
  "options": [
    "base extra on (static merged)",
    "extra only",
    "base on off",
    "off only"
  ],
  "correctIndex": 0,
  "explanation": "Static class merges with array/object dynamic entries; falsy off excluded.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1094,
  "type": "practical",
  "question": "What style? ``` <script setup> const size=12 </script> <template><div :style=\"{fontSize: size + 'px'}\">x</div></template> ```",
  "options": [
    "font-size:12 (unit missing invalid)",
    "font-size:12px",
    "Literal size",
    "class size"
  ],
  "correctIndex": 1,
  "explanation": "Expression concatenates px, bound as font-size style.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1095,
  "type": "practical",
  "question": "What style for numeric size without px? ``` <div :style=\"{width: 10}\">x</div> ```",
  "options": [
    "width:10 unitless invalid dropped",
    "width:\"10\" literal text",
    "width:10px auto-appended for dimensional property",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "Vue appends px to numeric values for dimensional properties.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1096,
  "type": "practical",
  "question": "Scenario: isActive flips true->false on\n\n```\n:class=\"{active:isActive}\".\n```\n\nClass after?",
  "options": [
    "active sticks",
    "Error",
    "class=\"false\"",
    "active removed on patch"
  ],
  "correctIndex": 3,
  "explanation": "Dynamic class bindings diff each render and remove falsy keys.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1097,
  "type": "practical",
  "question": "What CSS variable style? ``` <div :style=\"{'--theme': color}\">x</div> ``` color=\"red\"",
  "options": [
    "--theme:red set",
    "Invalid custom property",
    "class --theme",
    "Ignored"
  ],
  "correctIndex": 0,
  "explanation": "Dashed keys are passed as CSS custom properties.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1098,
  "type": "practical",
  "question": "What color? ``` <div :style=\"{color: warn ? 'red' : 'black'}\">x</div> ``` warn=false",
  "options": [
    "red",
    "black",
    "warn literal",
    "Undefined"
  ],
  "correctIndex": 1,
  "explanation": "Ternary expression selects black bound value.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1099,
  "type": "practical",
  "question": "What classes with nested array? ``` <div :class=\"[[ 'a', {b:true}], 'c']\">x</div> ```",
  "options": [
    "a only",
    "Only c",
    "a b c",
    "Error nested"
  ],
  "correctIndex": 2,
  "explanation": "Nested class arrays flatten recursively with truthy object keys.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1100,
  "type": "practical",
  "question": "Static style color:red plus\n\n```\n:style=\"{color:'blue'}\"\n```\n\nmerges to?",
  "options": [
    "red (static wins)",
    "No style",
    "Both invalid",
    "blue (dynamic overrides property)"
  ],
  "correctIndex": 3,
  "explanation": "Dynamic style binding overrides matching static inline properties while merging others.",
  "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
  "topics": [
    "class-style-binding"
  ]
},
{
  "id": 1101,
  "type": "practical",
  "question": "After typing \"x\", paragraph shows? ``` <script setup> import {ref} from \"vue\" const text=ref(\"\") </script> <template><input v-model=\"text\"><p>{{ text }}</p></template> ```",
  "options": [
    "x (input sync)",
    "Empty",
    "text literal",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Default input event sync updates model and paragraph.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1102,
  "type": "practical",
  "question": "With checkboxes A and C checked (values A,B,C v-model picked=[]), picked holds?",
  "options": [
    "\"A\" last only",
    "[\"A\",\"C\"] array",
    "true",
    "{A:true,C:true}"
  ],
  "correctIndex": 1,
  "explanation": "Array checkbox model collects checked values.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1103,
  "type": "practical",
  "question": "What is typeof n after typing 5 into v-model.number input (n ref 0)? Template {{ typeof n }}",
  "options": [
    "string",
    "undefined",
    "number",
    "object"
  ],
  "correctIndex": 2,
  "explanation": "number modifier parses numeric input to a number.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1104,
  "type": "practical",
  "question": "What does select multiple initially hold? picked ref [\"b\"], options a/b/c values",
  "options": [
    "Undefined",
    "All options",
    "\"b\" string",
    "[\"b\"] with b selected"
  ],
  "correctIndex": 3,
  "explanation": "Multiple select model is an array matching selected option values.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1105,
  "type": "practical",
  "question": "What does textarea display? bio ref \"from model\", textarea inner text \"inner\" with v-model bio",
  "options": [
    "from model (model wins)",
    "inner",
    "Both concatenated",
    "Empty"
  ],
  "correctIndex": 0,
  "explanation": "v-model owns textarea value; inner text ignored.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1106,
  "type": "practical",
  "question": "Scenario: option :value=\"{id:2}\" objects, picked ref second object. Selected option shows its label; picked type?",
  "options": [
    "String \"2\"",
    "Object {id:2} identity",
    "Index 1",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Bound :value preserves object identity for model matching.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1107,
  "type": "practical",
  "question": "Scenario: a template tries\n\n```\n<input type=\"file\" v-model=\"pickedFile\">\n```\n\nto bind the chosen file. Why is this the wrong approach in Vue?",
  "options": [
    "v-model on file inputs works and stores the File",
    "Browsers refuse script-set file values; handle the change event and keep the File/FormData yourself",
    "It needs .number",
    "vue-router blocks files"
  ],
  "correctIndex": 2,
  "explanation": "File input values cannot be set programmatically for security, so Vue docs use a change handler reading event.target.files into FormData instead of v-model.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1108,
  "type": "practical",
  "question": "Scenario: single checkbox v-model agree (no array), checked. agree?",
  "options": [
    "[\"on\"] array",
    "undefined",
    "\"checked\" string",
    "true boolean default"
  ],
  "correctIndex": 3,
  "explanation": "Single checkbox defaults to boolean true/false.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1109,
  "type": "practical",
  "question": "What happens typing into v-model.lazy input before blur/change?",
  "options": [
    "Model unchanged until change event",
    "Model updates each keystroke",
    "Model clears",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "lazy defers sync to change.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1110,
  "type": "practical",
  "question": "Radio group picked ref null, user clicks value \"b\" radio. picked?",
  "options": [
    "null",
    "\"b\"",
    "true",
    "Index 1"
  ],
  "correctIndex": 1,
  "explanation": "Selecting radio stores its value in model.",
  "docUrl": "https://vuejs.org/guide/essentials/forms.html",
  "topics": [
    "forms"
  ]
},
{
  "id": 1111,
  "type": "practical",
  "question": "Where is DOM node inserted? ``` <Teleport to=\"body\"><p>Moved</p></Teleport> ```",
  "options": [
    "In place only",
    "Inside Teleport tag in DOM",
    "Appended/moved to body target",
    "Deleted"
  ],
  "correctIndex": 2,
  "explanation": "Teleport physically places children at target while logical parent remains.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 1112,
  "type": "practical",
  "question": "Where does span appear when disabled=true? ``` <div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div> ```",
  "options": [
    "body",
    "Head",
    "Nowhere",
    "Inside div in place"
  ],
  "correctIndex": 3,
  "explanation": "disabled renders children at original location.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 1113,
  "type": "practical",
  "question": "Scenario: logical parent handler @click wraps Teleport to body containing button. Click teleported button: logical parent handler?",
  "options": [
    "Fired (logical bubbling preserved)",
    "Not fired (physical tree)",
    "Fired twice",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Teleport preserves logical event propagation to ancestors.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "event-handling"
  ]
},
{
  "id": 1114,
  "type": "practical",
  "question": "Two Teleports to body in order First then Second. End of body order?",
  "options": [
    "Second then First",
    "First then Second appended in order",
    "Interleaved random",
    "Only last"
  ],
  "correctIndex": 1,
  "explanation": "Fragments append to target in template/mount order.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 1115,
  "type": "practical",
  "question": "Scenario: Teleport disabled toggles true->false for a counter component at 3. Counter after move?",
  "options": [
    "Reset 0",
    "Duplicated",
    "Preserved 3 (same instance moved)",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "Placement toggle moves same subtree without remount.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 1116,
  "type": "practical",
  "question": "What renders when open ref false inside Teleport? ``` <Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport> ```",
  "options": [
    "Modal in body",
    "Error",
    "Modal in place hidden",
    "Nothing teleported (v-if inside controls)"
  ],
  "correctIndex": 3,
  "explanation": "v-if inside Teleport governs child rendering as usual.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "v-if"
  ]
},
{
  "id": 1117,
  "type": "practical",
  "question": "Scenario: Teleport to=\"#missing\" with no such element and no defer. Dev behavior?",
  "options": [
    "Warning target not found, content may be misplaced",
    "Silently in place",
    "Creates #missing div",
    "Throws setup always"
  ],
  "correctIndex": 0,
  "explanation": "Missing targets warn because placement cannot resolve.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 1118,
  "type": "practical",
  "question": "Scenario: teleported content reads provide from logical ancestor and injects theme dark. Renders?",
  "options": [
    "undefined physical body context",
    "dark via logical inject",
    "Error teleport breaks inject",
    "body theme"
  ],
  "correctIndex": 1,
  "explanation": "Logical hierarchy (inject) is unaffected by physical relocation.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "provide-inject"
  ]
},
{
  "id": 1119,
  "type": "practical",
  "question": "What update happens? Teleported paragraph {{ msg }}, msg ref changes a->b while in body",
  "options": [
    "Frozen a",
    "Duplicate in place",
    "b (same reactive subtree)",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "Teleport does not snapshot; reactivity continues at target.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport",
    "reactivity"
  ]
},
{
  "id": 1120,
  "type": "practical",
  "question": "With defer on Teleport to a container rendered later in same mount, placement?",
  "options": [
    "Fails permanently",
    "Disabled",
    "Renders in head",
    "Resolved after mount to target"
  ],
  "correctIndex": 3,
  "explanation": "defer waits until main mount completes before resolving target.",
  "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
  "topics": [
    "teleport"
  ]
},
{
  "id": 1121,
  "type": "practical",
  "question": "What shows while Async pending? ``` <Suspense><template #default><Async/></template><template #fallback><p>Loading</p></template></Suspense> ```",
  "options": [
    "Loading fallback",
    "Async partial",
    "Blank",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Pending boundary displays fallback slot.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1122,
  "type": "practical",
  "question": "Scenario: Async resolves with\n\n```\n<p>Ready</p>.\n```\n\nAfter resolution Suspense shows?",
  "options": [
    "Loading",
    "Ready default content",
    "Both stacked",
    "Blank"
  ],
  "correctIndex": 1,
  "explanation": "Resolved boundary swaps fallback for default slot.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1123,
  "type": "practical",
  "question": "What renders with no async deps? ``` <Suspense><template #default><p>{{x}}</p></template><template #fallback>Load</template></Suspense> ``` x=1",
  "options": [
    "Load",
    "Error",
    "1 immediately",
    "x literal"
  ],
  "correctIndex": 2,
  "explanation": "Synchronous content satisfies boundary without pending phase.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1124,
  "type": "practical",
  "question": "Scenario: outer resolved, inner Suspense async child pending inside outer default. Visible?",
  "options": [
    "Inner content partial",
    "Whole outer fallback",
    "Blank",
    "Outer content plus inner fallback at inner location"
  ],
  "correctIndex": 3,
  "explanation": "Nested boundaries pend independently at their location.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1125,
  "type": "practical",
  "question": "Scenario: async setup() child rejects, ancestor errorCaptured logs caught. Fallback shown?",
  "options": [
    "Error propagates to errorCaptured (fallback is for pending, not failure)",
    "Fallback indefinitely no error",
    "Ready empty",
    "Retry loop"
  ],
  "correctIndex": 0,
  "explanation": "Rejection is an error, not pending; error handling takes over.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "lifecycle"
  ]
},
{
  "id": 1126,
  "type": "practical",
  "question": "What shows during defineAsyncComponent load without Suspense ancestor setup await?",
  "options": [
    "Fallback automatically",
    "Depends loader/loadingComponent/delay handling of async component itself",
    "Error always",
    "Blank only"
  ],
  "correctIndex": 1,
  "explanation": "Async components have their own loading/delay/error options distinct from Suspense pending.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "components"
  ]
},
{
  "id": 1127,
  "type": "practical",
  "question": "Scenario: key changes Suspense default subtree root to new async component after resolved. Boundary?",
  "options": [
    "Keeps old content forever",
    "Crashes",
    "Returns to fallback while new pends",
    "Shows both"
  ],
  "correctIndex": 2,
  "explanation": "New pending dependency re-suspends the boundary.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1128,
  "type": "practical",
  "question": "What renders while only one of two async siblings in same default slot pending, other resolved?",
  "options": [
    "Resolved sibling alone",
    "Error",
    "Both partial",
    "Boundary fallback until both ready (atomic boundary)"
  ],
  "correctIndex": 3,
  "explanation": "One boundary shows fallback until its whole default subtree resolves.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1129,
  "type": "practical",
  "question": "Scenario: fallback slot itself contains async setup without nested Suspense. Result?",
  "options": [
    "Suspends/errors boundary improperly—needs own Suspense",
    "Works as pending fallback",
    "Renders static",
    "Teleport"
  ],
  "correctIndex": 0,
  "explanation": "Async content in fallback needs its own boundary to pend independently.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense"
  ]
},
{
  "id": 1130,
  "type": "practical",
  "question": "SSR scenario: Suspense section slow, rest fast with streaming. Response first flush?",
  "options": [
    "Nothing until slowest",
    "Fast sections streamed, slow boundary later",
    "Error requires renderToString",
    "Only fallback whole page"
  ],
  "correctIndex": 1,
  "explanation": "Streaming SSR sends ready boundaries progressively.",
  "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
  "topics": [
    "suspense",
    "ssr"
  ]
},
{
  "id": 1131,
  "type": "practical",
  "question": "Scenario: KeepAlive view Alpha counter increments to 5, switch to Beta, back to Alpha. Alpha counter?",
  "options": [
    "Reset 0",
    "Error",
    "Preserved 5 (cached instance)",
    "Beta counter"
  ],
  "correctIndex": 2,
  "explanation": "Deactivated Alpha instance/state is parked and restored.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 1132,
  "type": "practical",
  "question": "What logs when cached child hidden by v-if toggle off? Hooks onDeactivated/onUnmounted present.",
  "options": [
    "unmounted",
    "Nothing",
    "mounted",
    "deactivated (not unmounted)"
  ],
  "correctIndex": 3,
  "explanation": "KeepAlive deactivates instead of unmounting cached children.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "lifecycle"
  ]
},
{
  "id": 1133,
  "type": "practical",
  "question": "With include=\"Alpha\", Beta switched away/back: Beta local text?",
  "options": [
    "Reset (Beta not cached, unmounted)",
    "Preserved like Alpha",
    "Error include",
    "Teleported"
  ],
  "correctIndex": 0,
  "explanation": "Unmatched components are not cached and lose state.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 1134,
  "type": "practical",
  "question": "With max=1, A visited then B (evicts A), back to A. A state?",
  "options": [
    "Preserved",
    "Reset fresh (A evicted LRU)",
    "Error max",
    "Shared B state"
  ],
  "correctIndex": 1,
  "explanation": "Cache exceeding max evicts least recent entry A.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 1135,
  "type": "practical",
  "question": "First appearance hook order for KeepAlive child logging mounted+activated?",
  "options": [
    "activated only",
    "activated then mounted",
    "mounted then activated",
    "Neither"
  ],
  "correctIndex": 2,
  "explanation": "New cached child mounts then activates; return visits only activate.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "lifecycle"
  ]
},
{
  "id": 1136,
  "type": "practical",
  "question": "Scenario: cached page onActivated refetches list. Returning after 1h, mounted does not run but activated does. Effect?",
  "options": [
    "Stale forever",
    "Remounts anyway",
    "Error",
    "Refresh logic in activated runs"
  ],
  "correctIndex": 3,
  "explanation": "Activated is the refresh point for cached views.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "lifecycle"
  ]
},
{
  "id": 1137,
  "type": "practical",
  "question": "What caches? ``` <KeepAlive include=\"Alpha\"><component :is=\"view\"/></KeepAlive> ``` view Beta name Beta",
  "options": [
    "Beta unmounted normally (not included)",
    "Beta cached",
    "Both",
    "Error dynamic"
  ],
  "correctIndex": 0,
  "explanation": "Include matches component name Beta not in list.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "components"
  ]
},
{
  "id": 1138,
  "type": "practical",
  "question": "Scenario: same component type, route param id changes 1->2 with key=route.fullPath inside KeepAlive router. Instances?",
  "options": [
    "One reused",
    "Separate cache entries per key",
    "Error fullPath key",
    "No caching params"
  ],
  "correctIndex": 1,
  "explanation": "Key distinguishes cache identity for param variants.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive",
    "vue-router"
  ]
},
{
  "id": 1139,
  "type": "practical",
  "question": "What happens on switch view Alpha->Beta without KeepAlive vs with (state)?",
  "options": [
    "Same preserved both",
    "With destroys faster",
    "Without: Alpha destroyed; with: deactivated preserved",
    "Error"
  ],
  "correctIndex": 2,
  "explanation": "KeepAlive changes teardown to deactivation for included children.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 1140,
  "type": "practical",
  "question": "Scenario: exclude=\"Temp\" child named Temp in KeepAlive. Switch away/back state?",
  "options": [
    "Preserved",
    "Cached in body",
    "Error",
    "Reset (excluded)"
  ],
  "correctIndex": 3,
  "explanation": "Exclude prevents caching regardless of include defaults.",
  "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
  "topics": [
    "keep-alive"
  ]
},
{
  "id": 1141,
  "type": "practical",
  "question": "When show false->true with unnamed Transition, which classes at enter start? (CSS transition classes)",
  "options": [
    "v-enter-active + v-enter-from",
    "v-leave-active",
    "fade-enter",
    "v-enter-to only"
  ],
  "correctIndex": 0,
  "explanation": "Enter begins with from+active classes, then to replaces from.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1142,
  "type": "practical",
  "question": "During leave full duration, which class remains applied?",
  "options": [
    "v-enter-from",
    "v-leave-active",
    "v-enter-active",
    "appear"
  ],
  "correctIndex": 1,
  "explanation": "leave-active carries timing throughout leave phase.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1143,
  "type": "practical",
  "question": "With mode=\"out-in\" swapping A->B via v-if, animation order?",
  "options": [
    "B enters then A leaves",
    "Both simultaneously",
    "A leaves completely, then B enters",
    "No leave"
  ],
  "correctIndex": 2,
  "explanation": "out-in serializes leave before enter.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1144,
  "type": "practical",
  "question": "With mode=\"in-out\", order on swap?",
  "options": [
    "A leaves then B",
    "Error in-out invalid",
    "Both enter",
    "B enters while A still present, then A leaves (overlap)"
  ],
  "correctIndex": 3,
  "explanation": "in-out starts new enter before old leave finishes.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1145,
  "type": "practical",
  "question": "With :css=\"false\" leave hook has not called done, leaving element?",
  "options": [
    "Stays until done() called",
    "Removed immediately",
    "Duplicated",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "JS transitions wait for done callback to complete phase sequencing.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1146,
  "type": "practical",
  "question": "What classes on initial mount with appear and name=\"fade\"?",
  "options": [
    "None",
    "fade-enter-from + fade-enter-active at start",
    "fade-leave",
    "v-enter only"
  ],
  "correctIndex": 1,
  "explanation": "Named appear triggers prefixed enter classes on first insertion.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1147,
  "type": "practical",
  "question": "TransitionGroup reorder with keys: which class animates movement?",
  "options": [
    "*-leave-to",
    "*-enter-active",
    "*-move",
    "appearing"
  ],
  "correctIndex": 2,
  "explanation": "Move class drives FLIP position animation for reordered keyed items.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions",
    "v-for"
  ]
},
{
  "id": 1148,
  "type": "practical",
  "question": "What happens when show true->false in basic Transition?",
  "options": [
    "Instant vanish no classes",
    "Error single child rule",
    "Element stays hidden",
    "Leave classes run then element removed"
  ],
  "correctIndex": 3,
  "explanation": "Leave phase animates before final DOM removal.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1149,
  "type": "practical",
  "question": "Scenario: Transition wraps two sibling elements toggled by v-if (not single root component). Result?",
  "options": [
    "Transition expects single child; multi-root child breaks/undefined—wrap in component/element",
    "Both animate perfectly",
    "Only first animates defined",
    "Error always prod"
  ],
  "correctIndex": 0,
  "explanation": "Transition animates one child at a time; group roots need a wrapper component/element.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions",
    "components"
  ]
},
{
  "id": 1150,
  "type": "practical",
  "question": "With name=\"fade\" enter CSS defines\n\n```\n.fade-enter-active{transition:opacity .3s}.\n```\n\nClasses applied use prefix?",
  "options": [
    "v-enter-active",
    "fade-enter-active",
    "enter-active",
    "transition"
  ],
  "correctIndex": 1,
  "explanation": "name namespaces generated classes with fade- prefix.",
  "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
  "topics": [
    "transitions"
  ]
},
{
  "id": 1151,
  "type": "practical",
  "question": "What style applies after value changes to \"danger\"? ``` const vPaint = { updated(el, b) { el.style.color = b.value === \"danger\" ? \"red\" : \"black\" } } <p v-paint=\"level\">x</p> ``` level starts \"safe\", then set to \"danger\"",
  "options": [
    "No directive outcome (updated only logs)",
    "Text stays default forever",
    "Paragraph color becomes red when updated sees danger",
    "Error: updated cannot set styles"
  ],
  "correctIndex": 2,
  "explanation": "The updated hook re-evaluates binding.value on host updates and paints red for danger, black otherwise.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1152,
  "type": "practical",
  "question": "What is logged? ``` <script setup> const kind = \"background\" const vColor = { mounted(el, b) { console.log(b.arg) } } </script> <template><p v-color:[kind]>x</p></template> ```",
  "options": [
    "\"[kind]\" literal",
    "background (dynamic argument evaluated from kind)",
    "x",
    "undefined"
  ],
  "correctIndex": 3,
  "explanation": "Bracketed directive arguments are dynamic expressions, so [kind] evaluates to \"background\" as binding.arg.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1153,
  "type": "practical",
  "question": "After n 0->1, what does updated directive log? ``` const vLog={updated:(el,b)=>console.log(b.value)} const n=ref(0) <p v-log=\"n\">{{n}}</p> ``` click increments",
  "options": [
    "1 on update",
    "Nothing (updated not for host)",
    "0 only mount",
    "Error updated hook name"
  ],
  "correctIndex": 0,
  "explanation": "updated hook sees new binding value after host update.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1154,
  "type": "practical",
  "question": "What happens? ``` const vMark = { beforeMount(el) { el.dataset.prepped = \"yes\" } } <p v-mark>text</p> ```",
  "options": [
    "Error: beforeMount is not a directive hook",
    "The dataset flag is set before the element is inserted into its parent",
    "Nothing until updated",
    "The element is removed"
  ],
  "correctIndex": 1,
  "explanation": "beforeMount is a valid directive hook that runs before insertion, so preparatory DOM writes like dataset flags happen pre-mount.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "lifecycle"
  ]
},
{
  "id": 1155,
  "type": "practical",
  "question": "What is String(binding.modifiers.right) for <p v-mark.right>? Directive mounted logs it",
  "options": [
    "\"right\"",
    "\"false\"",
    "\"true\"",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Modifiers after dot are boolean flags on binding.modifiers.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1156,
  "type": "practical",
  "question": "Plain function directive\n\n```\nconst vLog=(el,b)=>console.log(\"u\"+b.value);\n```\n\nn changes 0->1 host update. Logs?",
  "options": [
    "Only mount",
    "Nothing",
    "Only unmount",
    "Mount and update invocations"
  ],
  "correctIndex": 3,
  "explanation": "Function shorthand runs on mounted and updated.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1157,
  "type": "practical",
  "question": "Scenario: directive adds window listener in mounted, removes in beforeUnmount. Host removed: listener?",
  "options": [
    "Removed in beforeUnmount hook",
    "Leaks",
    "Runs forever",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "beforeUnmount is directive teardown point.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives",
    "lifecycle"
  ]
},
{
  "id": 1158,
  "type": "practical",
  "question": "What is binding.oldValue on first mounted log for v-log=\"5\"?",
  "options": [
    "5",
    "undefined",
    "0",
    "Element"
  ],
  "correctIndex": 1,
  "explanation": "No previous value exists at initial mount.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1159,
  "type": "practical",
  "question": "Scenario:\n\n```\napp.directive(\"hide\", {mounted(el){el.style.display=\"none\"}}),\n```\n\ntemplate <p v-hide>x</p>. Renders?",
  "options": [
    "Visible x",
    "Error global directive",
    "Hidden p (directive applied)",
    "Slot"
  ],
  "correctIndex": 2,
  "explanation": "Global directive definition runs for any v-hide usage.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1160,
  "type": "practical",
  "question": "What logs? ``` const vTag={mounted:(el)=>console.log(el.tagName)} <input v-tag> ```",
  "options": [
    "undefined",
    "input lowercase",
    "div",
    "INPUT"
  ],
  "correctIndex": 3,
  "explanation": "el.tagName is uppercase for HTML elements; directive receives real element.",
  "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
  "topics": [
    "custom-directives"
  ]
},
{
  "id": 1161,
  "type": "practical",
  "question": "What renders? ``` <script> const mixin={data:()=>({count:1,x:1})} export default { mixins:[mixin], data:()=>({count:2}), template:\"{{count}}-{{x}}\" } </script> ```",
  "options": [
    "2-1 (component wins count, mixin x kept)",
    "1-1",
    "2-2",
    "Error merge"
  ],
  "correctIndex": 0,
  "explanation": "Data merges with component values overriding same keys.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "options-api"
  ]
},
{
  "id": 1162,
  "type": "practical",
  "question": "Which greeting renders? Mixin methods greet \"mixin\", component greet \"component\", template {{greet()}}",
  "options": [
    "mixin",
    "component (same-key override)",
    "Both concatenated",
    "Error conflict"
  ],
  "correctIndex": 1,
  "explanation": "Method options override by key unlike lifecycle composition.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 1163,
  "type": "practical",
  "question": "Hook log order? Mixin mounted logs mixin, component mounted logs comp",
  "options": [
    "comp only",
    "comp then mixin",
    "mixin then comp",
    "Error both"
  ],
  "correctIndex": 2,
  "explanation": "Lifecycle hooks compose mixin-first.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "lifecycle"
  ]
},
{
  "id": 1164,
  "type": "practical",
  "question": "Two mixins a x=10 b x=20 + component no x. Rendered x?",
  "options": [
    "10 first wins",
    "Both",
    "Error",
    "20 later mixin wins"
  ],
  "correctIndex": 3,
  "explanation": "Later mixins override earlier for same data key during merge sequence.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 1165,
  "type": "practical",
  "question": "Scenario: mixin method label() returns \"from mixin\", no component override. Template {{label()}}?",
  "options": [
    "from mixin",
    "Error",
    "undefined",
    "label literal"
  ],
  "correctIndex": 0,
  "explanation": "Non-conflicting mixin methods are available on instance.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 1166,
  "type": "practical",
  "question": "Both mixin and component watch n logging. n changes: logs?",
  "options": [
    "Component only",
    "Both handlers (watch merges to array)",
    "Mixin only",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Watch options compose rather than override.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "watchers"
  ]
},
{
  "id": 1167,
  "type": "practical",
  "question": "Scenario:\n\n```\napp.mixin({created(){log}})\n```\n\nglobal. Every component created logs?",
  "options": [
    "Root only",
    "None Vue3 removed",
    "Every component instance",
    "Only routes"
  ],
  "correctIndex": 2,
  "explanation": "Global mixins merge into all components.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins"
  ]
},
{
  "id": 1168,
  "type": "practical",
  "question": "extends base with data {msg:\"base\"} component data {extra:1}. Template {{msg}}?",
  "options": [
    "Error extends unsupported",
    "extra",
    "Empty",
    "base (merged)"
  ],
  "correctIndex": 3,
  "explanation": "extends merges plain options under component options.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "options-api"
  ]
},
{
  "id": 1169,
  "type": "practical",
  "question": "Scenario: two components use same mixin data factory count 0. Instance A increments. B count?",
  "options": [
    "0 own factory object",
    "Shared increment",
    "Error",
    "Both reset"
  ],
  "correctIndex": 0,
  "explanation": "Data function per instance isolates state despite shared mixin definition.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "options-api"
  ]
},
{
  "id": 1170,
  "type": "practical",
  "question": "Mixin defines prop size default 1, component defines size default 9 (no parent value). Rendered size?",
  "options": [
    "1 mixin",
    "9 component definition wins",
    "Error conflict",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Component prop declaration overrides mixin same-key definition.",
  "docUrl": "https://vuejs.org/api/options-composition.html",
  "topics": [
    "mixins",
    "props"
  ]
},
{
  "id": 1171,
  "type": "practical",
  "question": "What renders after mount inc? ``` <script> export default { data(){return{n:0}}, methods:{add(){this.n++}}, mounted(){this.add()} } </script> <template>{{n}}</template> ```",
  "options": [
    "0",
    "Error this unbound",
    "1",
    "n literal"
  ],
  "correctIndex": 2,
  "explanation": "Options methods are instance-bound; mounted calls add incrementing reactive data.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api"
  ]
},
{
  "id": 1172,
  "type": "practical",
  "question": "Scenario: const add=this.add extracted in mounted(obj method) then add() called. Works?",
  "options": [
    "this undefined error",
    "Binds DOM",
    "Only arrow methods",
    "Works: methods auto-bound to instance"
  ],
  "correctIndex": 3,
  "explanation": "Vue binds methods so detached references keep instance this.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api"
  ]
},
{
  "id": 1173,
  "type": "practical",
  "question": "What logs on creation and on change? ``` <script> export default { data(){ return { n: 2 } }, watch: { n: { handler(now, before){ console.log(now, before) }, immediate: true } } } </script> ``` then n set to 5",
  "options": [
    "2 undefined immediately, then 5 2",
    "5 2 only",
    "Nothing until change",
    "Error immediate in watch object"
  ],
  "correctIndex": 0,
  "explanation": "Object-form watch with immediate:true fires at creation with undefined previous, then on changes with new/old pairs.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "watchers"
  ]
},
{
  "id": 1174,
  "type": "practical",
  "question": "What logs when n 2->5?\n\n```\nwatch:{n(now,before){console.log(now,before,this.n)}}\n```",
  "options": [
    "2 5 2",
    "5 2 5",
    "Nothing",
    "Error handler args"
  ],
  "correctIndex": 1,
  "explanation": "Options watch handler gets new, old and instance-bound this showing new value.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "watchers"
  ]
},
{
  "id": 1175,
  "type": "practical",
  "question": "Scenario: two component instances data counts independent. A increments to 1. B?",
  "options": [
    "1 shared object",
    "Error shared",
    "0 (data factory per instance)",
    "Both parent"
  ],
  "correctIndex": 2,
  "explanation": "Component data must be function returning fresh object per instance.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api"
  ]
},
{
  "id": 1176,
  "type": "practical",
  "question": "What renders after click add (n starts1)? Options button @click=\"add\" {{n}}",
  "options": [
    "1",
    "Error method not found",
    "add literal",
    "2"
  ],
  "correctIndex": 3,
  "explanation": "Method reference increments this.n reactively.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "event-handling"
  ]
},
{
  "id": 1177,
  "type": "practical",
  "question": "Scenario: teardown code uses destroyed() hook name in Vue3 Options. Runs on unmount?",
  "options": [
    "No, renamed unmounted; destroyed not called",
    "Yes alias",
    "Only dev",
    "Server only"
  ],
  "correctIndex": 0,
  "explanation": "Vue3 renamed destroyed to unmounted.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "lifecycle"
  ]
},
{
  "id": 1178,
  "type": "practical",
  "question": "What happens using filters option {{ msg | capitalize }} in Vue3?",
  "options": [
    "Works as Vue2",
    "Removed: filters no longer supported, use method/computed",
    "Auto method",
    "SSR only"
  ],
  "correctIndex": 1,
  "explanation": "Vue3 removed template filters; call functions instead.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "templates"
  ]
},
{
  "id": 1179,
  "type": "practical",
  "question": "Scenario: $listeners accessed in Vue3 Options expecting parent listeners object. Value?",
  "options": [
    "Separate $listeners object",
    "DOM nodes",
    "Undefined/merged into $attrs (listeners are fallthrough attrs)",
    "Error always"
  ],
  "correctIndex": 2,
  "explanation": "Vue3 merged $listeners into $attrs.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "emits"
  ]
},
{
  "id": 1180,
  "type": "practical",
  "question": "What renders? mounted measures this.$refs.box offsetWidth after mount adds class. DOM ref available?",
  "options": [
    "null in mounted",
    "Only updated",
    "Error $refs removed",
    "Element present in mounted"
  ],
  "correctIndex": 3,
  "explanation": "Template refs populate after initial mount.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "options-api",
    "lifecycle"
  ]
},
{
  "id": 1181,
  "type": "practical",
  "question": "What renders on inc click? ``` <script> import { ref } from \"vue\" export default { setup() { const count = ref(10); const inc = () => count.value++; return { count, inc } }, template: '<button @click=\"inc\">{{ count }}</button>' } </script> ```",
  "options": [
    "11 (returned bindings exposed to template; ref unwrapped)",
    "count ref object",
    "Error: setup bindings need .value in template",
    "10 frozen"
  ],
  "correctIndex": 0,
  "explanation": "Bindings returned from setup are exposed to the template with top-level ref unwrapping, so inc updates the displayed 11.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "templates"
  ]
},
{
  "id": 1182,
  "type": "practical",
  "question": "What renders? ``` <script> import { h, ref } from \"vue\" export default { setup() { const n = ref(3); return () => h(\"p\", n.value) } } </script> ```",
  "options": [
    "The ref object text",
    "<p>3</p> from the returned render function",
    "setup literal",
    "Error: setup must return bindings"
  ],
  "correctIndex": 1,
  "explanation": "A setup() may return a render function directly; it closes over the ref and renders its current value.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api"
  ]
},
{
  "id": 1183,
  "type": "practical",
  "question": "Hook order logs? ``` onBeforeMount log before; onMounted log mounted ``` in script setup",
  "options": [
    "mounted before",
    "Only mounted",
    "before mounted",
    "setup only"
  ],
  "correctIndex": 2,
  "explanation": "Before-mount precedes mounted in lifecycle.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "lifecycle"
  ]
},
{
  "id": 1184,
  "type": "practical",
  "question": "Scenario: async setup fetches user await; rendered inside Suspense default. While pending shows?",
  "options": [
    "user.name error",
    "SSR only",
    "Empty forever",
    "Suspense fallback"
  ],
  "correctIndex": 3,
  "explanation": "Async setup suspends to nearest Suspense fallback.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "suspense"
  ]
},
{
  "id": 1185,
  "type": "practical",
  "question": "Parent changes count prop 3->8, child script setup destructured\n\n```\nconst {count}=defineProps([\"count\"])\n```\n\nVue3.5 template {{count}}. Renders?",
  "options": [
    "8 reactive destructured prop",
    "3 frozen",
    "Error destructure",
    "count ref object"
  ],
  "correctIndex": 0,
  "explanation": "Vue3.5 destructured props stay reactive to parent updates.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "props"
  ]
},
{
  "id": 1186,
  "type": "practical",
  "question": "Scenario: setup() returns {count} bindings object (non-SFC), template uses count ref. Template displays unwrapped?",
  "options": [
    "Ref object",
    "Number value",
    "Error bindings",
    "count literal"
  ],
  "correctIndex": 1,
  "explanation": "Returned bindings are exposed to render/template with ref unwrapping.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "ref"
  ]
},
{
  "id": 1187,
  "type": "practical",
  "question": "What is this inside setup() arrow/function in module scope?",
  "options": [
    "Instance proxy",
    "Parent",
    "undefined (no this in setup)",
    "DOM"
  ],
  "correctIndex": 2,
  "explanation": "Composition API setup does not rely on this.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api"
  ]
},
{
  "id": 1188,
  "type": "practical",
  "question": "Scenario: setup called once, prop changes trigger render but setup not rerun. Local ref created in setup persists?",
  "options": [
    "Reset each render",
    "Only computed persists",
    "Error",
    "Persists across updates"
  ],
  "correctIndex": 3,
  "explanation": "Setup initialization runs once per instance; refs persist.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "reactivity"
  ]
},
{
  "id": 1189,
  "type": "practical",
  "question": "What does context.emit do in plain setup(props, ctx)? Parent @save handler payload 5 via\n\n```\nctx.emit(\"save\",5)\n```",
  "options": [
    "Parent receives 5",
    "Nothing",
    "DOM event",
    "Error ctx"
  ],
  "correctIndex": 0,
  "explanation": "Setup context emit is component event emitter.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "emits"
  ]
},
{
  "id": 1190,
  "type": "practical",
  "question": "Scenario: composable called in setup registers onUnmounted cleanup timer. Unmount clears?",
  "options": [
    "No, hooks outside setup",
    "Yes cleanup runs",
    "Timer leaks always",
    "Error composable"
  ],
  "correctIndex": 1,
  "explanation": "Sync setup registration binds lifecycle to instance.",
  "docUrl": "https://vuejs.org/guide/introduction.html",
  "topics": [
    "composition-api",
    "lifecycle"
  ]
},
{
  "id": 1191,
  "type": "practical",
  "question": "What renders? ``` <script setup> const greet=(name)=>\"Hello \"+name </script> <template>{{ greet(\"Vue\") }}</template> ```",
  "options": [
    "Function",
    "greet literal",
    "Hello Vue",
    "Error setup template"
  ],
  "correctIndex": 2,
  "explanation": "Top-level setup bindings are exposed to SFC template and callable.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "templates"
  ]
},
{
  "id": 1192,
  "type": "practical",
  "question": "Which paragraphs red? ``` <template><p>inside</p></template> <style scoped>p{color:red}</style> ``` plus parent <p>outside</p> after component",
  "options": [
    "Both red",
    "None",
    "Only outside",
    "Only inside component p"
  ],
  "correctIndex": 3,
  "explanation": "Scoped styles add hash attribute matching only own elements.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 1193,
  "type": "practical",
  "question": "What class element gets? ``` <style module>.title{color:red}</style> <template><h1 :class=\"$style.title\">T</h1></template> ```",
  "options": [
    "Hashed title class generated by CSS module",
    "title literal",
    "No class",
    "module title"
  ],
  "correctIndex": 0,
  "explanation": "$style.title maps to generated scoped class name.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 1194,
  "type": "practical",
  "question": "Scenario: parent template ref accesses child exposed {n:5} via defineExpose. Parent reads childRef.value.n?",
  "options": [
    "undefined (closed)",
    "5 exposed",
    "DOM element",
    "Error defineExpose"
  ],
  "correctIndex": 1,
  "explanation": "defineExpose publishes selected bindings to parent refs/proxy.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "ref"
  ]
},
{
  "id": 1195,
  "type": "practical",
  "question": "Scenario: SFC not defineExpose, parent ref to child tries childRef.value.secretState. Result?",
  "options": [
    "Secret value",
    "Whole setup",
    "undefined (not exposed in script setup)",
    "DOM"
  ],
  "correctIndex": 2,
  "explanation": "Script setup closed by default; only defineExpose crosses boundary.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 1196,
  "type": "practical",
  "question": "What does generic=\"T extends {id:number}\" on script setup declare?",
  "options": [
    "CSS type",
    "Slot name",
    "Route param",
    "Generic type parameter T for component props/emits typing"
  ],
  "correctIndex": 3,
  "explanation": "generic attribute declares SFC generic type variables constrained for typing.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "composition-api"
  ]
},
{
  "id": 1197,
  "type": "practical",
  "question": "Scenario: plain\n\n```\n<style>p{color:red}</style>\n```\n\nin child SFC, parent also has p elements. Parent p color?",
  "options": [
    "Red globally (unscoped leaks)",
    "Unaffected scoped",
    "Blue",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Unscoped SFC styles are global once included.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc"
  ]
},
{
  "id": 1198,
  "type": "practical",
  "question": "What class with :slotted(span) style in child scoped, parent slot passes <span>?",
  "options": [
    "Unstyled parent span",
    "Styled via :slotted selector",
    "Error slotted",
    "Child root only"
  ],
  "correctIndex": 1,
  "explanation": ":slotted targets parent-provided slot elements from scoped styles.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "slots"
  ]
},
{
  "id": 1199,
  "type": "practical",
  "question": "Scenario: <style lang=\"scss\"> used but sass not installed in Vite Vue project. Build?",
  "options": [
    "Works built-in",
    "Strips style silently",
    "Error preprocessor missing",
    "Runtime fallback"
  ],
  "correctIndex": 2,
  "explanation": "lang preprocessors are external dependencies, not bundled.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "vite"
  ]
},
{
  "id": 1200,
  "type": "practical",
  "question": "SFC has both <script> export default {name:\"Card\"} and <script setup> logic. Devtools name?",
  "options": [
    "undefined",
    "Error two scripts",
    "setup filename ignored always",
    "Card from plain script name"
  ],
  "correctIndex": 3,
  "explanation": "Coexisting plain script can provide options/name while setup holds composition.",
  "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
  "topics": [
    "sfc",
    "composition-api"
  ]
},
{
  "id": 1201,
  "type": "practical",
  "question": "Scenario: useCart() returns toRefs(state) so templates use { total, count } refs. Code sets\n\n```\ntotal.value = 50\n```\n\nin a promo action. What does state.total hold?",
  "options": [
    "50 (toRefs ref writes through to the reactive source)",
    "0 (refs are snapshots)",
    "Error: cannot write toRefs refs",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "Refs from toRefs are two-way bindings to the source properties, so writing total.value updates state.total and every consumer reading it.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 1202,
  "type": "practical",
  "question": "What renders after state.x=5? ``` import {reactive,toRefs} const state=reactive({x:1}) const {x}=toRefs(state) <template>{{x}}</template> ```",
  "options": [
    "1",
    "5",
    "x literal",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Ref stays synced when source property changes.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 1203,
  "type": "practical",
  "question": "What value via toRef(getter)? ``` import {ref,toRef} const source=ref(2) const doubled=toRef(()=>source.value*2) source.value=3 console.log(doubled.value) ```",
  "options": [
    "4",
    "undefined",
    "6",
    "Error getter toRef"
  ],
  "correctIndex": 2,
  "explanation": "Getter toRef creates reactive ref tracking source computations.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 1204,
  "type": "practical",
  "question": "Scenario:\n\n```\nconst {a}=toRefs(reactive({a:1}));\n```\n\nplain copy {...state} detached a changed. toRef a syncs to state.a?",
  "options": [
    "Copy version",
    "Both sync",
    "Error",
    "Original linked a (copy detached)"
  ],
  "correctIndex": 3,
  "explanation": "toRefs links original reactive slots, unlike spread snapshots.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "reactive"
  ]
},
{
  "id": 1205,
  "type": "practical",
  "question": "What renders? ``` const state=reactive({n:1}) const {n}=toRefs(state) n.value=6 <template>{{state.n}}</template> ```",
  "options": [
    "6",
    "1",
    "n literal",
    "Error readonly ref"
  ],
  "correctIndex": 0,
  "explanation": "Writing toRefs ref updates source object synchronously.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 1206,
  "type": "practical",
  "question": "Scenario: toRef(obj,\"missing\") read before key exists template {{refVal}}. Shows?",
  "options": [
    "Error",
    "undefined/empty",
    "missing literal",
    "Create key value 0"
  ],
  "correctIndex": 1,
  "explanation": "Absent property ref reads undefined until set.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 1207,
  "type": "practical",
  "question": "What happens writing toRefs(readonlyObj) ref?",
  "options": [
    "Succeeds",
    "Creates reactive",
    "Blocked/warned readonly like source",
    "Error toRefs readonly"
  ],
  "correctIndex": 2,
  "explanation": "Refs derived from readonly source remain readonly views.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "readonly"
  ]
},
{
  "id": 1208,
  "type": "practical",
  "question": "Scenario: toRefs(state) taken, then state.newKey=1 added. Returned bag has newKey ref?",
  "options": [
    "Yes auto",
    "Only arrays",
    "Error adding",
    "No snapshot keys at call time"
  ],
  "correctIndex": 3,
  "explanation": "toRefs enumerates existing keys once.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "reactive"
  ]
},
{
  "id": 1209,
  "type": "practical",
  "question": "What renders prop via toRefs? ``` const {count}=toRefs(props) template {{count}} parent changes 1->2 ```",
  "options": [
    "2 linked prop ref",
    "1 frozen",
    "count object",
    "Error props toRefs"
  ],
  "correctIndex": 0,
  "explanation": "toRefs(props) preserves per-prop reactivity classic setup.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs",
    "props"
  ]
},
{
  "id": 1210,
  "type": "practical",
  "question": "What is logged? ``` import {reactive,toRefs} const s=reactive({a:1}) const refs=toRefs(s) refs.a.value=4 console.log(s.a) ```",
  "options": [
    "1",
    "4",
    "undefined",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Object of refs writes through to reactive source.",
  "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
  "topics": [
    "toRefs"
  ]
},
{
  "id": 1211,
  "type": "practical",
  "question": "What renders? ``` <script setup> import {readonly} from \"vue\" const r=readonly({n:1}) r.n=2 </script> <template><p>{{r.n}}</p></template> ```",
  "options": [
    "2",
    "Error crash prod",
    "1 blocked write",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Readonly proxy blocks assignment (warns dev), value remains.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 1212,
  "type": "practical",
  "question": "What is original.n after ro.n=9 attempt? ``` const original=reactive({n:1}) const ro=readonly(original) ro.n=9 console.log(original.n) ```",
  "options": [
    "9",
    "undefined",
    "Error",
    "1 unchanged"
  ],
  "correctIndex": 3,
  "explanation": "Write through readonly view does not reach target.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 1213,
  "type": "practical",
  "question": "What renders after nested write attempt? ``` const ro=readonly({nested:{n:1}}) ro.nested.n=2 <template>{{ro.nested.n}}</template> ```",
  "options": [
    "1 deep readonly blocked",
    "2 deep mutable",
    "Error always",
    "Empty"
  ],
  "correctIndex": 0,
  "explanation": "Deep readonly wraps nested reads so nested writes blocked.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 1214,
  "type": "practical",
  "question": "What logs? ``` import {readonly,isReadonly} const ro=readonly({n:1}) console.log(isReadonly(ro), isReadonly({n:1})) ```",
  "options": [
    "true true",
    "true false",
    "false true",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "isReadonly identifies proxy-wrapped object only.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 1215,
  "type": "practical",
  "question": "Scenario:\n\n```\nshallowReadonly({nested:{n:1}})\n```\n\ntop write blocked, nested write?",
  "options": [
    "Both blocked",
    "Top succeeds",
    "Nested succeeds (plain nested)",
    "Error shallow"
  ],
  "correctIndex": 2,
  "explanation": "Shallow readonly only protects root level.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly"
  ]
},
{
  "id": 1216,
  "type": "practical",
  "question": "Scenario: provider provides readonly(state); source state.n changes in provider. Descendant template shows?",
  "options": [
    "Frozen initial",
    "Error inject readonly",
    "undefined",
    "Updated live (reads track source)"
  ],
  "correctIndex": 3,
  "explanation": "Readonly view of reactive source stays live for reads.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "provide-inject"
  ]
},
{
  "id": 1217,
  "type": "practical",
  "question": "What happens via\n\n```\ntoRaw(readonlyObj).n=5\n```\n\nthen original read?",
  "options": [
    "Raw write bypasses proxy, reads 5",
    "Blocked still",
    "Error toRaw readonly",
    "Clone separate"
  ],
  "correctIndex": 0,
  "explanation": "toRaw returns target; holding it bypasses guard (escape hatch).",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "reactivity"
  ]
},
{
  "id": 1218,
  "type": "practical",
  "question": "What renders? Parent provides readonly ref count; descendant template reads it, parent increments source. Shows?",
  "options": [
    "Initial only",
    "Updated count",
    "undefined",
    "Error readonly ref"
  ],
  "correctIndex": 1,
  "explanation": "readonly(ref) live view updates descendants while blocking their writes.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "ref"
  ]
},
{
  "id": 1219,
  "type": "practical",
  "question": "Scenario: child receives readonly prop object, tries nested assign in method dev. Behavior?",
  "options": [
    "Parent updates",
    "Throws prod",
    "Warning blocked; emit instead",
    "Silent persist"
  ],
  "correctIndex": 2,
  "explanation": "Readonly signals owner-only writes via events/actions.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "props"
  ]
},
{
  "id": 1220,
  "type": "practical",
  "question": "What is isProxy(readonly({})) vs isReactive?",
  "options": [
    "Both false",
    "Error",
    "isReactive true",
    "isProxy true, isReactive false (flavor readonly)"
  ],
  "correctIndex": 3,
  "explanation": "isProxy umbrella detects proxy; flavor checks distinguish readonly vs reactive.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "readonly",
    "reactive"
  ]
},
{
  "id": 1221,
  "type": "practical",
  "question": "What logs? ``` <script setup> import { ref, watchEffect } from \"vue\" const a = ref(1) const b = ref(10) watchEffect(() => console.log(a.value + b.value)) a.value = 2 </script> ```",
  "options": [
    "11 then 12 (both reads tracked; sum recomputed)",
    "3 then 12",
    "12 only",
    "Nothing"
  ],
  "correctIndex": 0,
  "explanation": "The effect read both a and b, so changing either re-runs it with the new sum (initial 11, then 12).",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1222,
  "type": "practical",
  "question": "What logs initially? ``` const n=ref(2) watchEffect(()=>console.log(n.value)) ``` no later change",
  "options": [
    "Nothing until change",
    "2 immediate",
    "undefined",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "watchEffect executes once at creation.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1223,
  "type": "practical",
  "question": "What logs after n reassigned in template case watchEffect console n? n 1->2",
  "options": [
    "2 only first",
    "Nothing",
    "1 then 2",
    "Error post"
  ],
  "correctIndex": 2,
  "explanation": "Dependency change re-runs effect with new value.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1224,
  "type": "practical",
  "question": "Order logs? ``` watchEffect(onCleanup=>{onCleanup(()=>console.log(\"clean\")); console.log(n.value)}) n 0->1 ```",
  "options": [
    "Nothing",
    "clean 0 1",
    "0 1 clean only unmount",
    "0 clean 1"
  ],
  "correctIndex": 3,
  "explanation": "Cleanup of previous run precedes next run.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1225,
  "type": "practical",
  "question": "Scenario: flag true reads a, flip false reads b, then a changes. Effect reruns on a change?",
  "options": [
    "No a dropped after branch flip",
    "Yes stale dep",
    "Error conditional",
    "Only b and flag now"
  ],
  "correctIndex": 0,
  "explanation": "Dependencies recollected each run from actual reads.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect",
    "reactivity"
  ]
},
{
  "id": 1226,
  "type": "practical",
  "question": "What logs with flush post after DOM flush? ``` watchEffect(()=>console.log(el.value.textContent),{flush:\"post\"}) msg changes ```",
  "options": [
    "Old text",
    "New text after patch",
    "Empty",
    "Error el null post"
  ],
  "correctIndex": 1,
  "explanation": "Post-flush effect runs after DOM updates.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1227,
  "type": "practical",
  "question": "Scenario: watchEffect reads and writes same ref n.value++ inside. Behavior?",
  "options": [
    "Runs once",
    "Vue blocks writes",
    "Self-triggers repeatedly/infinite loop risk",
    "Stops after 2"
  ],
  "correctIndex": 2,
  "explanation": "Writing read dependency reschedules effect.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1228,
  "type": "practical",
  "question": "What happens calling stop handle from watchEffect then dep changes?",
  "options": [
    "Still runs",
    "Error stop unavailable",
    "Pauses one tick",
    "No rerun, cleanups executed"
  ],
  "correctIndex": 3,
  "explanation": "Stop detaches effect and runs cleanups.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1229,
  "type": "practical",
  "question": "Scenario: sync watchEffect (watchSyncEffect) n changes inside same write. Effect timing?",
  "options": [
    "Synchronously during triggering write",
    "Post DOM",
    "Next tick only",
    "Server only"
  ],
  "correctIndex": 0,
  "explanation": "Sync flush reruns immediately on dep change.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1230,
  "type": "practical",
  "question": "What logs? ``` const a=ref(1), b=ref(2) watchEffect(()=>console.log(a.value)) b.value=99 ```",
  "options": [
    "99",
    "1 only (b unread)",
    "1 and 99",
    "Nothing"
  ],
  "correctIndex": 1,
  "explanation": "Only a tracked; b change irrelevant.",
  "docUrl": "https://vuejs.org/api/reactivity-core.html",
  "topics": [
    "watchEffect"
  ]
},
{
  "id": 1231,
  "type": "practical",
  "question": "Scenario: add() pushes an item to a reactive list then awaits nextTick() and counts rendered <li> rows. list had 1 item, after push count is?",
  "options": [
    "1 (stale DOM)",
    "0 until mount",
    "2 (flush rendered the new row before the count)",
    "Error counting rows"
  ],
  "correctIndex": 2,
  "explanation": "Awaiting nextTick lets the queued render flush, so the DOM query sees both rows.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "v-for"
  ]
},
{
  "id": 1232,
  "type": "practical",
  "question": "What logs after await? ``` const msg=ref(\"a\") msg.value=\"b\" await nextTick() console.log(el.value.textContent) ``` el bound to msg paragraph",
  "options": [
    "a stale",
    "Error el",
    "Empty",
    "b updated DOM"
  ],
  "correctIndex": 3,
  "explanation": "Awaiting nextTick lets flush patch DOM before read.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 1233,
  "type": "practical",
  "question": "Scenario: show false->true v-if, synchronous querySelector right after toggle finds new element?",
  "options": [
    "No until nextTick flush creates it",
    "Yes immediately",
    "Only old element",
    "Error query"
  ],
  "correctIndex": 0,
  "explanation": "Patch queued; new node absent until flush.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "v-if"
  ]
},
{
  "id": 1234,
  "type": "practical",
  "question": "What logs after click go() sets show true, awaits nextTick, logs el existence? ``` async go(){show.value=true; await nextTick(); console.log(!!el.value)} ```",
  "options": [
    "false",
    "true",
    "undefined",
    "Error ref"
  ],
  "correctIndex": 1,
  "explanation": "After flush ref points to newly rendered element.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 1235,
  "type": "practical",
  "question": "Scenario: list push then await nextTick measure scrollHeight. Measurement reflects?",
  "options": [
    "Old height",
    "0",
    "New height after DOM patch",
    "Error measure"
  ],
  "correctIndex": 2,
  "explanation": "nextTick checkpoint ensures layout updated before measuring.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 1236,
  "type": "practical",
  "question": "What order? Two nextTick callbacks registered cb1 then cb2 after state change",
  "options": [
    "cb2 cb1",
    "DOM order only",
    "Random",
    "cb1 cb2 FIFO"
  ],
  "correctIndex": 3,
  "explanation": "Callbacks run in registration order after flush.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 1237,
  "type": "practical",
  "question": "Scenario: code busy-loops while(!el.value) after toggle instead of await nextTick. Outcome?",
  "options": [
    "Blocks loop starving microtask flush, hangs",
    "Flush runs anyway",
    "Sync renders",
    "Error nextTick required by compiler"
  ],
  "correctIndex": 0,
  "explanation": "Blocking JS prevents queued render job from executing.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "reactivity"
  ]
},
{
  "id": 1238,
  "type": "practical",
  "question": "What does await nextTick() return/resolve after? Two rapid state sets same tick template shows intermediate?",
  "options": [
    "First intermediate guaranteed",
    "Final flushed DOM value",
    "Promise never",
    "Element always"
  ],
  "correctIndex": 1,
  "explanation": "Flush batches synchronous sets; await sees final DOM for that cycle.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick"
  ]
},
{
  "id": 1239,
  "type": "practical",
  "question": "Scenario: test trigger click then immediately assert text without await. Likely?",
  "options": [
    "Always updated sync",
    "Error trigger async banned",
    "May assert stale DOM until flush; await trigger/nextTick",
    "DOM removed"
  ],
  "correctIndex": 2,
  "explanation": "Vue async rendering requires awaiting flush in tests.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "testing"
  ]
},
{
  "id": 1240,
  "type": "practical",
  "question": "What logs n after nextTick(cb logs n) where n set 1 synchronously? Callback sees?",
  "options": [
    "0",
    "Error",
    "undefined",
    "1 (state already set, DOM flush pending only)"
  ],
  "correctIndex": 3,
  "explanation": "Ref value updates immediately; nextTick is about DOM flush timing, state read is current.",
  "docUrl": "https://vuejs.org/api/general.html",
  "topics": [
    "nextTick",
    "ref"
  ]
},
{
  "id": 1241,
  "type": "practical",
  "question": "For current route /search?q=vue&page=2, what renders route.fullPath? ``` <script setup> import { useRoute } from \"vue-router\" const route = useRoute() </script> <template>{{ route.fullPath }}</template> ```",
  "options": [
    "/search?q=vue&page=2 (path plus query string)",
    "/search",
    "q=vue",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "fullPath includes the path and serialized query (and hash if present), unlike route.path which stops at the query.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1242,
  "type": "practical",
  "question": "For route /users/42, what renders route.params.id in template?",
  "options": [
    "users",
    "42 (string param)",
    "undefined",
    "42 number auto"
  ],
  "correctIndex": 1,
  "explanation": "Path param captured as string 42.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1243,
  "type": "practical",
  "question": "Scenario:\n\n```\nrouter.push(\"/about\")\n```\n\nin setup click handler. Effect?",
  "options": [
    "Reloads page",
    "Sets query only",
    "Navigates SPA to /about adding history entry",
    "Mounts Home"
  ],
  "correctIndex": 2,
  "explanation": "push performs client-side navigation.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1244,
  "type": "practical",
  "question": "For /posts/9/comments with params postId, route.params.postId renders?",
  "options": [
    "undefined",
    "posts",
    "comments",
    "9"
  ],
  "correctIndex": 3,
  "explanation": "Named segment captured by pattern name.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1245,
  "type": "practical",
  "question": "With scrollBehavior returning {top:0}, navigation to new page scroll?",
  "options": [
    "Resets top",
    "Stays saved",
    "Error scrollBehavior",
    "Only back"
  ],
  "correctIndex": 0,
  "explanation": "Returned position object applied on navigation.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1246,
  "type": "practical",
  "question": "Scenario: guard beforeEach returns {name:\"login\"} when meta.requiresAuth and not authed. Navigation to protected?",
  "options": [
    "Proceeds protected",
    "Redirects login route",
    "Cancels blank",
    "Reloads"
  ],
  "correctIndex": 1,
  "explanation": "Guard location return redirects navigation.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1247,
  "type": "practical",
  "question": "What renders props:true route /users/42 component prop id?",
  "options": [
    "undefined needs useRoute",
    "Route object",
    "\"42\" prop from params",
    "42 number"
  ],
  "correctIndex": 2,
  "explanation": "props:true maps params to component props.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router",
    "props"
  ]
},
{
  "id": 1248,
  "type": "practical",
  "question": "Scenario:\n\n```\nrouter.replace(\"/login\")\n```\n\nfrom /protected then Back pressed. Goes?",
  "options": [
    "Protected previous",
    "Error history",
    "Login again loop",
    "Entry before protected (replace overwrote)"
  ],
  "correctIndex": 3,
  "explanation": "replace swaps current history entry rather than pushing.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1249,
  "type": "practical",
  "question": "Unknown URL /nope with catch-all NotFound record renders?",
  "options": [
    "NotFound component (catch-all)",
    "Blank error",
    "Home redirect always",
    "Parent layout only"
  ],
  "correctIndex": 0,
  "explanation": "Catch-all pattern captures unmatched and renders fallback route.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router"
  ]
},
{
  "id": 1250,
  "type": "practical",
  "question": "Scenario: lazy route component\n\n```\n() => import(\"./Settings.vue\")\n```\n\nfirst navigation. Behavior?",
  "options": [
    "Bundled initial always",
    "Chunk loaded on demand then rendered",
    "Error dynamic import route",
    "SSR only"
  ],
  "correctIndex": 1,
  "explanation": "Lazy route splits chunk and loads when matched.",
  "docUrl": "https://router.vuejs.org/guide/",
  "topics": [
    "vue-router",
    "performance"
  ]
},
{
  "id": 1251,
  "type": "practical",
  "question": "What does double getter return when count is 1? Pinia options getters\n\n```\ndouble: s=>s.count*2\n```",
  "options": [
    "1",
    "undefined",
    "2",
    "Error getter syntax"
  ],
  "correctIndex": 2,
  "explanation": "Getter derives 2 from state count.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1252,
  "type": "practical",
  "question": "After one click increment action, store.n starts 0. Template {{store.n}} renders?",
  "options": [
    "0 stale",
    "undefined",
    "store literal",
    "1"
  ],
  "correctIndex": 3,
  "explanation": "Action mutation updates reactive store state.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1253,
  "type": "practical",
  "question": "What does store.double return for count 3 getter s=>s.count*2?",
  "options": [
    "6",
    "3",
    "undefined",
    "Function source"
  ],
  "correctIndex": 0,
  "explanation": "Getter computed from state returns 6 accessed as property.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1254,
  "type": "practical",
  "question": "What does store.count render after inc via storeToRefs destructured count? Count starts 3 inc to4",
  "options": [
    "3 stale destructured",
    "4 reactive via storeToRefs",
    "Error actions destructure",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "storeToRefs keeps state reactive when destructured.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1255,
  "type": "practical",
  "question": "What renders after\n\n```\n$patch({count:5})\n```\n\nstarting 1?",
  "options": [
    "1",
    "Error patch object",
    "5 merged patch",
    "6"
  ],
  "correctIndex": 2,
  "explanation": "$patch merges object into state.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1256,
  "type": "practical",
  "question": "Scenario: two components useCounter() same id, A increments count. B renders?",
  "options": [
    "0 own copy",
    "Reset",
    "Error duplicate store",
    "Incremented shared singleton"
  ],
  "correctIndex": 3,
  "explanation": "Pinia store id is singleton per app shared by consumers.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1257,
  "type": "practical",
  "question": "What happens $reset() on options store after count changed to 9 (initial 0)?",
  "options": [
    "Back to 0 initial state",
    "Stays 9",
    "Unregisters store",
    "Clears getters"
  ],
  "correctIndex": 0,
  "explanation": "$reset reinitializes state from state() factory.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1258,
  "type": "practical",
  "question": "Scenario: setup store returns {count ref(1), doubled computed, inc fn}. Destructured doubled in template updates when inc?",
  "options": [
    "No computed detached",
    "Yes reactive computed from store",
    "Error setup store returns",
    "undefined"
  ],
  "correctIndex": 1,
  "explanation": "Setup-store computeds become getters reactive in consumers.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia",
    "computed"
  ]
},
{
  "id": 1259,
  "type": "practical",
  "question": "What logs on $subscribe when action sets count? Callback receives mutation + state.",
  "options": [
    "Nothing",
    "Route event",
    "Callback per state change",
    "DOM click"
  ],
  "correctIndex": 2,
  "explanation": "$subscribe observes store mutations.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1260,
  "type": "practical",
  "question": "Scenario: destructuring\n\n```\nconst {count}=useStore()\n```\n\n(no storeToRefs) then store increments elsewhere. count binding?",
  "options": [
    "Reactive live",
    "Auto ref",
    "Error",
    "Stale snapshot (plain destructure)"
  ],
  "correctIndex": 3,
  "explanation": "Plain destructuring loses reactivity; use storeToRefs for state/getters.",
  "docUrl": "https://pinia.vuejs.org/introduction.html",
  "topics": [
    "pinia"
  ]
},
{
  "id": 1261,
  "type": "practical",
  "question": "Scenario: in Vue Devtools during development, a Pinia action increments count and the timeline records it. Clicking that timeline entry shows?",
  "options": [
    "The mutation payload/state diff and action context for that store change",
    "Only a timestamp with no detail",
    "The built CSS",
    "A route list"
  ],
  "correctIndex": 0,
  "explanation": "Devtools timeline entries for Pinia mutations expand to mutation details, letting you trace which action changed state and how.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "pinia"
  ]
},
{
  "id": 1262,
  "type": "practical",
  "question": "What state shown selected component count ref(2)? Devtools inspector state panel",
  "options": [
    "Nothing prod",
    "count 2 editable in dev",
    "Template source",
    "Route only"
  ],
  "correctIndex": 1,
  "explanation": "Devtools reads live setup state for selected component.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 1263,
  "type": "practical",
  "question": "Scenario: dev edits ref from 2 to 7 in Devtools state panel. App renders?",
  "options": [
    "Stale 2",
    "Reloads",
    "7 immediately (live write-back)",
    "Error readonly panel"
  ],
  "correctIndex": 2,
  "explanation": "Devtools edits live instance state visible in app.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "ref"
  ]
},
{
  "id": 1264,
  "type": "practical",
  "question": "Developer clicks component event in timeline. Extra info shown?",
  "options": [
    "Only timestamp",
    "Network body",
    "CSS",
    "Event name, payload and component/source context"
  ],
  "correctIndex": 3,
  "explanation": "Timeline event entries expand to payload/detail for emits.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "emits"
  ]
},
{
  "id": 1265,
  "type": "practical",
  "question": "Scenario: hover DOM element with Devtools picker identifying component. Result?",
  "options": [
    "Highlights/selects owning component instance in tree",
    "Nothing",
    "Edits file",
    "Reloads"
  ],
  "correctIndex": 0,
  "explanation": "Picker maps DOM node to component instance.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 1266,
  "type": "practical",
  "question": "Scenario: production build app opened with Vue Devtools extension. Component tree?",
  "options": [
    "Full live state",
    "Not attached (prod build lacks dev hook instrumentation)",
    "Partial CSS",
    "SSR tree"
  ],
  "correctIndex": 1,
  "explanation": "Devtools needs development build hook; prod strips it.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools"
  ]
},
{
  "id": 1267,
  "type": "practical",
  "question": "What does Devtools show for props of selected child title=\"Hi\" count setup?",
  "options": [
    "Only DOM attrs",
    "Route params",
    "Props values plus setup state/inject panes",
    "Slots source only"
  ],
  "correctIndex": 2,
  "explanation": "Inspector panes expose props and reactive data separately.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "props"
  ]
},
{
  "id": 1268,
  "type": "practical",
  "question": "Scenario: Pinia store mutations while using app in dev. Devtools timeline?",
  "options": [
    "Invisible",
    "Build logs",
    "Only errors",
    "Store mutation events recorded/inspectable"
  ],
  "correctIndex": 3,
  "explanation": "Pinia integration surfaces store actions/mutations in Devtools.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "pinia"
  ]
},
{
  "id": 1269,
  "type": "practical",
  "question": "What happens editing a prop in Devtools then parent re-renders new value?",
  "options": [
    "Parent new value overwrites local inspection edit",
    "Edit permanently overrides parent",
    "Source file changed",
    "Error"
  ],
  "correctIndex": 0,
  "explanation": "Props remain parent-owned; dev edit is temporary instance view.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "props"
  ]
},
{
  "id": 1270,
  "type": "practical",
  "question": "Scenario: Deactivated KeepAlive child inspected in Devtools tree state. Shows?",
  "options": [
    "Deleted instance",
    "Preserved deactivated instance state",
    "Body DOM",
    "Error"
  ],
  "correctIndex": 1,
  "explanation": "Cached instances remain inspectable while parked.",
  "docUrl": "https://devtools.vuejs.org/guide/installation",
  "topics": [
    "devtools",
    "keep-alive"
  ]
},
{
  "id": 1271,
  "type": "practical",
  "question": "What does wrapper.text() return?\n\n```\nmount({template:\"<p>Hello</p>\"}).text()\n```",
  "options": [
    "undefined",
    "<p>Hello</p> markup",
    "Hello",
    "Error mount"
  ],
  "correctIndex": 2,
  "explanation": "text() returns rendered text content stripped of tags.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 1272,
  "type": "practical",
  "question": "What does this test check? ``` await w.get(\"button\").trigger(\"click\"); expect(w.text()).toContain(\"1\") ``` Counter increments on click",
  "options": [
    "Mount only",
    "Emit payload",
    "Props default",
    "Click increments display to contain 1"
  ],
  "correctIndex": 3,
  "explanation": "Trigger click then assertion verifies state update rendered.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 1273,
  "type": "practical",
  "question": "What does\n\n```\nfindAll(\"li\").length\n```\n\nreturn after mount template ul with li a,b,c?",
  "options": [
    "3",
    "0",
    "undefined",
    "Error findAll"
  ],
  "correctIndex": 0,
  "explanation": "Three li elements matched.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 1274,
  "type": "practical",
  "question": "What does\n\n```\nwrapper.find(\"input\").setValue(\"hi\")\n```\n\ndo on text input bound model?",
  "options": [
    "Only DOM value no model",
    "Sets value, dispatches input, model updates (awaited)",
    "Mounts component",
    "Emits click"
  ],
  "correctIndex": 1,
  "explanation": "setValue simulates user input event updating v-model.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "forms"
  ]
},
{
  "id": 1275,
  "type": "practical",
  "question": "Scenario: shallowMount parent with child Heavy. Child in DOM?",
  "options": [
    "Real Heavy rendered",
    "Error shallow",
    "Stub placeholder (children stubbed)",
    "Both real and stub"
  ],
  "correctIndex": 2,
  "explanation": "shallowMount stubs child components by default.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 1276,
  "type": "practical",
  "question": "What does emitted(\"save\") contain after emit save(7) once?",
  "options": [
    "undefined",
    "true",
    "7 bare",
    "[[7]] array of argument arrays"
  ],
  "correctIndex": 3,
  "explanation": "emitted returns per-emit argument arrays.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "emits"
  ]
},
{
  "id": 1277,
  "type": "practical",
  "question": "Scenario: await wrapper.trigger(\"click\") then expect text updated. Why await?",
  "options": [
    "Flushes nextTick render before assertion",
    "Trigger always sync DOM",
    "Waits network",
    "Stubs children"
  ],
  "correctIndex": 0,
  "explanation": "Awaiting trigger aligns with async Vue update.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "nextTick"
  ]
},
{
  "id": 1278,
  "type": "practical",
  "question": "What does mount with global.plugins [pinia] enable for store-using component?",
  "options": [
    "Nothing",
    "Store injection works in test tree",
    "CSS reset",
    "Router only"
  ],
  "correctIndex": 1,
  "explanation": "Mount plugins replicate app.use setup.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "pinia"
  ]
},
{
  "id": 1279,
  "type": "practical",
  "question": "Scenario:\n\n```\nwrapper.find(\".missing\").exists()\n```\n\nwhen absent?",
  "options": [
    "Throws",
    "true",
    "false",
    "undefined wrapper error only on access"
  ],
  "correctIndex": 2,
  "explanation": "exists() safely reports miss without throwing.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing"
  ]
},
{
  "id": 1280,
  "type": "practical",
  "question": "What does\n\n```\nsetProps({count:2})\n```\n\ndo root test component?",
  "options": [
    "Clicks button",
    "Mounts new app",
    "Mutates internal data",
    "Re-renders root with new count prop"
  ],
  "correctIndex": 3,
  "explanation": "setProps simulates parent prop update.",
  "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
  "topics": [
    "testing",
    "props"
  ]
},
{
  "id": 1281,
  "type": "practical",
  "question": "What string assigned html? ``` createSSRApp({data:()=>({msg:\"hi\"}), template:\"<p>{{msg}}</p>\"}) renderToString ```",
  "options": [
    "<p>hi</p>",
    "msg literal",
    "undefined",
    "Vue app object"
  ],
  "correctIndex": 0,
  "explanation": "renderToString serializes rendered HTML with data interpolated.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 1282,
  "type": "practical",
  "question": "What does renderToString return for App paragraph server?",
  "options": [
    "Promise client bundle",
    "HTML string (awaited)",
    "DOM element",
    "JSON state only"
  ],
  "correctIndex": 1,
  "explanation": "SSR renderer produces HTML string for response.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 1283,
  "type": "practical",
  "question": "Server HTML\n\n```\n<p>server</p>,\n```\n\nclient msg ref \"client\" hydration template same p. First client render before hydration?",
  "options": [
    "Client replaces with client instantly server ignored",
    "Server text becomes ref value",
    "Hydration expects server text; mismatch warning/re-render if differs",
    "Error always"
  ],
  "correctIndex": 2,
  "explanation": "Hydration adopts server DOM; differing initial client output mismatches.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 1284,
  "type": "practical",
  "question": "What string html hold msg \"server\" data server render?",
  "options": [
    "client",
    "undefined",
    "{{msg}}",
    "server"
  ],
  "correctIndex": 3,
  "explanation": "Server data serializes into HTML.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 1285,
  "type": "practical",
  "question": "Scenario: server fetches user, page must transfer what to client for hydration match?",
  "options": [
    "Fetched user payload/state embedded",
    "Nothing refetch flash",
    "Only route",
    "CSS bundle"
  ],
  "correctIndex": 0,
  "explanation": "Serialized payload lets client render identical initial output.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 1286,
  "type": "practical",
  "question": "Server timestamp differs client hydration Date.now() template. Vue does?",
  "options": [
    "Accepts silently ideal",
    "Mismatch warning and client re-renders affected node",
    "Uses server forever",
    "Error prod always"
  ],
  "correctIndex": 1,
  "explanation": "Time divergence is classic hydration mismatch.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr"
  ]
},
{
  "id": 1287,
  "type": "practical",
  "question": "Scenario: onServerPrefetch awaits fetch setting ref, renderToString. HTML includes?",
  "options": [
    "Loading only",
    "Empty",
    "Fetched data rendered (prefetch awaited)",
    "Client refetch needed first paint"
  ],
  "correctIndex": 2,
  "explanation": "Server prefetch promises resolve before serialization.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "lifecycle"
  ]
},
{
  "id": 1288,
  "type": "practical",
  "question": "What happens onMounted hook during server renderToString?",
  "options": [
    "Runs server",
    "Errors SSR",
    "Runs twice",
    "Does not run (client-only DOM hook)"
  ],
  "correctIndex": 3,
  "explanation": "No DOM on server; mounted is client-only.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "lifecycle"
  ]
},
{
  "id": 1289,
  "type": "practical",
  "question": "Scenario: two concurrent SSR requests share module singleton store object mutated per user. Risk?",
  "options": [
    "Cross-request leakage—use per-request app/store factory",
    "None",
    "Faster",
    "Hydration fixes"
  ],
  "correctIndex": 0,
  "explanation": "Long-lived server must isolate state per request.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "pinia"
  ]
},
{
  "id": 1290,
  "type": "practical",
  "question": "Streaming SSR with slow Suspense boundary: first chunk sent contains?",
  "options": [
    "Whole page blocked",
    "Ready sections/fallback stream progressively",
    "Only error",
    "Nothing until slow resolves"
  ],
  "correctIndex": 1,
  "explanation": "Pipeable/readable streams flush ready segments early.",
  "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
  "topics": [
    "ssr",
    "suspense"
  ]
},
{
  "id": 1291,
  "type": "practical",
  "question": "Given pages/about.vue template <h1>About</h1>, which Nuxt route generated?",
  "options": [
    "about.vue",
    "/pages/about",
    "/about",
    "Error manual route needed"
  ],
  "correctIndex": 2,
  "explanation": "File path under pages/ maps to /about route.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 1292,
  "type": "practical",
  "question": "Which URL does pages/users/[id].vue handle for id 42?",
  "options": [
    "/users/[id] literal",
    "/pages/users/42",
    "/users?id=42 query",
    "/users/42 dynamic"
  ],
  "correctIndex": 3,
  "explanation": "Bracket segment becomes route param.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "vue-router"
  ]
},
{
  "id": 1293,
  "type": "practical",
  "question": "Scenario: page uses useFetch title on server. Hydrated client does?",
  "options": [
    "Reuses payload transferred, no duplicate initial fetch",
    "Refetches duplicate always",
    "Error SSR useFetch",
    "Renders loading forever"
  ],
  "correctIndex": 0,
  "explanation": "Nuxt payload carries fetched data to hydration.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "ssr"
  ]
},
{
  "id": 1294,
  "type": "practical",
  "question": "What file creates route /users/42 pattern in Nuxt3/4?",
  "options": [
    "pages/users/index.vue",
    "pages/users/[id].vue",
    "app.vue route config",
    "router.ts manual"
  ],
  "correctIndex": 1,
  "explanation": "Dynamic bracket file generates param route.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 1295,
  "type": "practical",
  "question": "Scenario: layouts/default.vue with header + <slot/> NuxtLayout, pages navigate. Header?",
  "options": [
    "Remounts each page",
    "Error layout",
    "Persists across pages",
    "Only home"
  ],
  "correctIndex": 2,
  "explanation": "Layout wraps page and persists shell.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 1296,
  "type": "practical",
  "question": "What endpoint server/api/hello.get.ts creates?",
  "options": [
    "Page /hello",
    "Middleware",
    "Component",
    "GET /api/hello Nitro API"
  ],
  "correctIndex": 3,
  "explanation": "server/api files map to API routes by method suffix.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 1297,
  "type": "practical",
  "question": "Scenario:\n\n```\nuseState(\"count\",()=>0)\n```\n\nserver increments then hydrates. Client initial count?",
  "options": [
    "Server value from payload",
    "0 reset",
    "undefined",
    "Error useState SSR"
  ],
  "correctIndex": 0,
  "explanation": "useState serializes server state to client.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "ssr"
  ]
},
{
  "id": 1298,
  "type": "practical",
  "question": "What does\n\n```\nnavigateTo(\"/login\",{replace:true})\n```\n\nin middleware do?",
  "options": [
    "Push history",
    "Redirects replacing current entry to login",
    "Reloads server",
    "Sets cookie only"
  ],
  "correctIndex": 1,
  "explanation": "navigateTo performs universal navigation/redirect.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt",
    "vue-router"
  ]
},
{
  "id": 1299,
  "type": "practical",
  "question": "Scenario: app.vue contains\n\n```\n<NuxtPage/>\n```\n\nno router-view manual. Routed page renders?",
  "options": [
    "Nothing NuxtPage wrong",
    "Error router missing",
    "Matched page inside app shell",
    "Only layout"
  ],
  "correctIndex": 2,
  "explanation": "NuxtPage is the routed outlet in Nuxt root.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 1300,
  "type": "practical",
  "question": "Auto-import: using ref/computed in Nuxt page without imports works because?",
  "options": [
    "Globals leaked",
    "Only tests",
    "Vue plugin injects",
    "Nuxt auto-import registers framework APIs"
  ],
  "correctIndex": 3,
  "explanation": "Nuxt auto-imports known composables/utilities.",
  "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
  "topics": [
    "nuxt"
  ]
},
{
  "id": 1301,
  "type": "practical",
  "question": "During Vite dev, what logs? ``` <script> console.log(import.meta.env.MODE) </script> ``` run via vite dev",
  "options": [
    "development",
    "production",
    "test",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "Dev server MODE is development.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1302,
  "type": "practical",
  "question": "With .env VITE_TITLE=Shop, what logs in dev console.log(import.meta.env.VITE_TITLE)?",
  "options": [
    "undefined secret blocked",
    "Shop exposed prefixed var",
    "Error env in browser",
    "production"
  ],
  "correctIndex": 1,
  "explanation": "VITE_ prefixed vars are exposed to client via import.meta.env.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1303,
  "type": "practical",
  "question": "Scenario: developer edits SFC template in Vite dev open page. Vue plugin HMR?",
  "options": [
    "Full reload always losing state",
    "Rebuild whole bundle",
    "Hot updates template preserving state where possible",
    "Error plugin missing"
  ],
  "correctIndex": 2,
  "explanation": "Vue SFC HMR patches changed blocks in place.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "sfc"
  ]
},
{
  "id": 1304,
  "type": "practical",
  "question": "What does Vite do when SFC script setup changes during dev (hot update boundary)?",
  "options": [
    "Nothing",
    "Server restart required manual",
    "Full page crash",
    "Updates module/component preserving state when possible via HMR"
  ],
  "correctIndex": 3,
  "explanation": "HMR applies module updates without full reload for compatible changes.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1305,
  "type": "practical",
  "question": "Scenario: vite build base \"./\" project deployed under /game/. Asset URLs in dist index?",
  "options": [
    "./assets/... relative resolving under subpath",
    "/assets/... root absolute broken",
    "http://localhost assets",
    "No assets"
  ],
  "correctIndex": 0,
  "explanation": "Relative base emits portable asset paths for subpath deploys.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1306,
  "type": "practical",
  "question": "Scenario: route component dynamic import Settings chunk. Initial bundle includes Settings?",
  "options": [
    "Yes always",
    "No separate chunk loaded on navigation",
    "Only SSR",
    "Error dynamic routes"
  ],
  "correctIndex": 1,
  "explanation": "Code splitting defers lazy chunk.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "vue-router"
  ]
},
{
  "id": 1307,
  "type": "practical",
  "question": "What is import.meta.env.PROD in vite build production?",
  "options": [
    "false",
    "development string",
    "true",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "Mode flags replaced at build/dev statically.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1308,
  "type": "practical",
  "question": "Scenario: secret API_KEY in .env (no prefix), client logs import.meta.env.API_KEY. Result?",
  "options": [
    "Secret value exposed",
    "Server only logged",
    "Error build",
    "undefined (not VITE_ prefixed, blocked from client)"
  ],
  "correctIndex": 3,
  "explanation": "Only VITE_ vars reach browser bundle, protecting secrets by default.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1309,
  "type": "practical",
  "question": "What does vite preview serve?",
  "options": [
    "Production dist build locally",
    "Dev transforms live src",
    "Tests",
    "Node SSR only"
  ],
  "correctIndex": 0,
  "explanation": "Preview hosts built output to verify deployment artifact.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite"
  ]
},
{
  "id": 1310,
  "type": "practical",
  "question": "Scenario: @vitejs/plugin-vue missing config, import .vue SFC in Vite dev. Browser receives?",
  "options": [
    "Compiled module via official Vue plugin expected",
    "Raw SFC text browser cannot execute",
    "HTML only",
    "Error only prod"
  ],
  "correctIndex": 1,
  "explanation": "Vue plugin transforms SFC blocks to JS modules for browser/dev and Rollup.",
  "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
  "topics": [
    "vite",
    "sfc"
  ]
},
{
  "id": 1311,
  "type": "practical",
  "question": "What renders after the nested mutation plus triggerRef? ``` <script setup> import { shallowRef, triggerRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 2; triggerRef(s) </script> <template><p>{{ s.n }}</p></template> ```",
  "options": [
    "1 (triggerRef cannot force updates)",
    "Error: triggerRef is ref-only",
    "2 (manual trigger notifies dependents of the in-place change)",
    "undefined"
  ],
  "correctIndex": 2,
  "explanation": "triggerRef manually notifies a ref's dependents, which is the escape hatch for announcing in-place mutations of shallow values.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "ref"
  ]
},
{
  "id": 1312,
  "type": "practical",
  "question": "What shows after click? ``` <p v-once>{{n}}</p><button @click=\"n++\">+</button> ``` n starts0",
  "options": [
    "1 updated",
    "Error v-once click",
    "n literal",
    "0 frozen once"
  ],
  "correctIndex": 3,
  "explanation": "v-once subtree never updates after first render.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance"
  ]
},
{
  "id": 1313,
  "type": "practical",
  "question": "What renders? ``` const s=reactive({obj:markRaw({n:1})}) <template>{{s.obj.n}}</template> ``` then s.obj.n=2 external",
  "options": [
    "Reads 2 as plain mutation but no tracked notification from obj itself",
    "Tracked update guaranteed",
    "Error markRaw render",
    "undefined"
  ],
  "correctIndex": 0,
  "explanation": "markRaw object stays unproxied; reads see mutation, effects inside it are not tracked.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "reactive"
  ]
},
{
  "id": 1314,
  "type": "practical",
  "question": "Which mutation does shallowReactive track? ``` const s=shallowReactive({nested:{n:1},top:1}) ``` s.top=2 vs s.nested.n=2",
  "options": [
    "Both deep",
    "Only top-level top",
    "Only nested",
    "Neither"
  ],
  "correctIndex": 1,
  "explanation": "Shallow reactive proxies root only.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "reactive"
  ]
},
{
  "id": 1315,
  "type": "practical",
  "question": "What renders after .value replaced? ``` const list=shallowRef([{id:1},{id:2}]) list.value=[{id:9}] <template>{{list[0].id}}</template> ```",
  "options": [
    "1 stale",
    "Error shallow arrays",
    "9 replacement triggers",
    "list literal"
  ],
  "correctIndex": 2,
  "explanation": "Replacing shallowRef value is tracked trigger.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "ref"
  ]
},
{
  "id": 1316,
  "type": "practical",
  "question": "Scenario: static header block in frequently re-rendered page with compiler hoisting. Per render header vnodes?",
  "options": [
    "Recreated each time",
    "Removed",
    "Server only",
    "Created once hoisted and reused"
  ],
  "correctIndex": 3,
  "explanation": "Static hoisting avoids recreating unchanging vnode subtrees.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance"
  ]
},
{
  "id": 1317,
  "type": "practical",
  "question": "What does v-memo do here? ``` <div v-memo=\"[user.id]\">{{ expensive(user) }}</div> ``` parent rerenders user object same id new reference",
  "options": [
    "Skips patching subtree while memo deps unchanged",
    "Recomputes always",
    "Deletes subtree",
    "Error v-memo needs key"
  ],
  "correctIndex": 0,
  "explanation": "Unchanged memo deps reuse previous subtree despite parent render.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance"
  ]
},
{
  "id": 1318,
  "type": "practical",
  "question": "Scenario: 10k rows all rendered v-for causing jank scroll. Best perf fix?",
  "options": [
    "v-once all",
    "Virtualize visible rows only",
    "Disable reactivity",
    "CSS only"
  ],
  "correctIndex": 1,
  "explanation": "Windowing bounds mounted DOM rows for huge lists.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "v-for"
  ]
},
{
  "id": 1319,
  "type": "practical",
  "question": "Scenario: heavy Settings route imported statically in main bundle initial load slow. Fix?",
  "options": [
    "markRaw route",
    "v-once bundle",
    "Lazy dynamic import route component splitting",
    "Disable HMR"
  ],
  "correctIndex": 2,
  "explanation": "Lazy chunks defer heavy route code until navigation.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "vite"
  ]
},
{
  "id": 1320,
  "type": "practical",
  "question": "Scenario: template inline expensive filter method called every render with unrelated state changes. Better?",
  "options": [
    "Keep method",
    "Teleport",
    "v-html",
    "Computed cached filtered list"
  ],
  "correctIndex": 3,
  "explanation": "Computed caches derivation until deps change vs method per render.",
  "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
  "topics": [
    "performance",
    "computed"
  ]
}
];
