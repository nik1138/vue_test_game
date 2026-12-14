// Translated from i18n/en.js (standalone question bank).
// type, topics and correctIndex are identical across locales; docUrl is
// localized only for MDN pages (en-US -> fr), identical otherwise.
export const questions = [
  {
    "id": 1,
    "type": "theoretical",
    "question": "Quel énoncé décrit le mieux un composant Vue ?",
    "options": [
      "Une classe CSS globale avec des variables réactives",
      "Une unité réutilisable et autonome dotée de son propre état, de sa propre logique et de son propre template",
      "Un outil de build qui compile le JavaScript en HTML",
      "Une API de navigateur pour stocker des nœuds du DOM"
    ],
    "correctIndex": 1,
    "explanation": "Les composants sont des unités d'interface réutilisables qui peuvent posséder leur état, leur logique et leur balisage. Vue compose les applications à partir d'instances de composants imbriquées.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 2,
    "type": "theoretical",
    "question": "Quelle syntaxe de template interpole un message réactif ?",
    "options": [
      "{{ message }}",
      "[[ message ]]",
      "{ message }",
      "v-text:message"
    ],
    "correctIndex": 0,
    "explanation": "Les doubles accolades insèrent la valeur d'une expression de template comme texte. La valeur se met à jour automatiquement lorsque sa source réactive change.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 3,
    "type": "theoretical",
    "question": "Que fait v-bind:href=\"url\" ?",
    "options": [
      "Lie un gestionnaire de clic à l'élément",
      "Supprime l'élément du DOM sous condition",
      "Lie dynamiquement l'attribut href à url",
      "Crée une liaison bidirectionnelle sur url"
    ],
    "correctIndex": 2,
    "explanation": "v-bind met à jour un attribut HTML à partir d'une expression Vue. Son raccourci est le signe deux-points, donc :href=\"url\" est équivalent.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 4,
    "type": "theoretical",
    "question": "La réactivité de Vue 3 est principalement implémentée avec quel mécanisme ?",
    "options": [
      "Des objets Proxy mutables avec suivi des dépendances",
      "Un polling toutes les 16 millisecondes",
      "Des propriétés CSS personnalisées",
      "Uniquement du templating de chaînes à l'exécution"
    ],
    "correctIndex": 0,
    "explanation": "Vue 3 utilise une réactivité basée sur Proxy pour intercepter les lectures et les écritures. Les dépendances sont suivies pendant les effets réactifs et déclenchent des mises à jour lors des mutations.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 5,
    "type": "theoretical",
    "question": "Dans <script setup>, quel énoncé concernant ref est vrai ?",
    "options": [
      "Il ne peut envelopper que des éléments du DOM",
      "Il doit toujours être lu avec .value dans les templates",
      "Il se lit avec .value dans le script et est déballé dans les templates",
      "Il rend un objet simple profondément immuable"
    ],
    "correctIndex": 2,
    "explanation": "Un ref stocke sa valeur dans .value pour l'accès depuis le script. Vue déballe les refs dans les templates, vous pouvez donc afficher directement le nom du ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 6,
    "type": "theoretical",
    "question": "Quelle valeur reactive() peut-elle envelopper directement ?",
    "options": [
      "Un objet ou un tableau",
      "Uniquement une chaîne",
      "Uniquement un nœud du DOM",
      "N'importe quel composant importé"
    ],
    "correctIndex": 0,
    "explanation": "reactive() convertit les objets et les tableaux en proxies réactifs. Elle n'enveloppe pas les valeurs primitives, qui nécessitent ref à la place.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 7,
    "type": "theoretical",
    "question": "Quand une propriété calculée (computed) est-elle recalculée ?",
    "options": [
      "À chaque rendu du composant, indépendamment des dépendances",
      "Lorsque ses dépendances réactives changent et que sa valeur est lue",
      "Uniquement lorsque la page est rechargée",
      "Dès qu'un ref de l'application change"
    ],
    "correctIndex": 1,
    "explanation": "Les propriétés calculées mettent leur résultat en cache. Elles sont réévaluées après le changement d'une dépendance suivie et lorsque la valeur calculée est de nouveau lue.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 8,
    "type": "theoretical",
    "question": "Que fait watch(source, cb, { immediate: true }) ?",
    "options": [
      "Exécute le callback une seule fois au démarrage de l'application",
      "Exécute le callback après chaque rendu",
      "Ignore les changements des objets imbriqués",
      "Exécute le callback immédiatement, puis à nouveau lorsque la source change"
    ],
    "correctIndex": 3,
    "explanation": "Par défaut, les watchers sont paresseux. L'option immediate invoque le callback une fois avec la valeur actuelle avant de surveiller les changements.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 9,
    "type": "theoretical",
    "question": "Quel hook de cycle de vie s'exécute après le rendu initial du DOM ?",
    "options": [
      "onBeforeCreate",
      "onUnmounted",
      "onMounted",
      "onBeforeUpdate"
    ],
    "correctIndex": 2,
    "explanation": "onMounted s'exécute après le montage du composant, lorsque ses nœuds du DOM sont disponibles. C'est un endroit courant pour la configuration du DOM et les abonnements.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 10,
    "type": "theoretical",
    "question": "Comment les props sont-elles transmises d'un parent à un composant enfant ?",
    "options": [
      "Comme des attributs sur le composant enfant",
      "En appelant des méthodes de l'enfant depuis le template du parent",
      "Uniquement via des variables globales",
      "En émettant des événements depuis l'enfant"
    ],
    "correctIndex": 0,
    "explanation": "Les props circulent du parent vers l'enfant sous forme d'attributs déclarés. Vue impose un flux de données unidirectionnel, l'enfant ne doit donc pas muter une prop directement.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 11,
    "type": "theoretical",
    "question": "Quel est un avantage clé de la déclaration des emits ?",
    "options": [
      "Elle mute automatiquement les props",
      "Elle documente les événements et permet la validation et les avertissements en développement",
      "Elle empêche le composant de s'afficher",
      "Elle convertit les événements en classes CSS"
    ],
    "correctIndex": 1,
    "explanation": "Les événements déclarés documentent l'interface du composant. Vue peut avertir sur les écouteurs non déclarés et valider les payloads émis en développement.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 12,
    "type": "theoretical",
    "question": "Que devient le contenu de secours d'un slot lorsque le parent fournit un contenu de slot ?",
    "options": [
      "Il est fusionné après le contenu fourni",
      "Il remplace le contenu du parent",
      "Il n'est rendu que côté serveur",
      "Il n'est pas rendu"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de secours du slot n'est utilisé que lorsque le parent ne fournit aucun contenu correspondant pour ce slot. Le contenu de slot fourni a la priorité.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 13,
    "type": "theoretical",
    "question": "Quel énoncé concernant provide et inject est vrai ?",
    "options": [
      "Il rend une valeur disponible globalement pour toute application Vue",
      "Il ne peut transmettre que des chaînes",
      "Un ancêtre fournit une valeur qu'un descendant peut injecter",
      "Il remplace les props pour le flux parent-enfant"
    ],
    "correctIndex": 2,
    "explanation": "provide et inject permettent à un composant ancêtre de fournir une valeur aux descendants sans la transmettre par chaque composant intermédiaire. Ce n'est pas un store global.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 14,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un composable dans Vue ?",
    "options": [
      "Une fonction qui utilise la Composition API pour encapsuler une logique à état réutilisable",
      "Une classe utilitaire CSS générée par Vue CLI",
      "Un type spécial de slot",
      "Un bus d'événements global intégré à Vue"
    ],
    "correctIndex": 0,
    "explanation": "Les composables sont des fonctions réutilisables qui appellent des fonctions de la Composition API telles que ref, computed et les hooks de cycle de vie. La convention de nommage useX est courante.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 15,
    "type": "theoretical",
    "question": "Sur un composant, v-model=\"name\" se compile par défaut en quelle paire ?",
    "options": [
      ":value=\"name\" et @change=\"name = $event\"",
      ":modelValue=\"name\" et @update:modelValue=\"name = $event\"",
      ":name=\"name\" et @input=\"name = $event\"",
      "v-bind=\"name\" et v-on=\"name\""
    ],
    "correctIndex": 1,
    "explanation": "Le v-model d'un composant transmet une prop modelValue et écoute les événements update:modelValue. Un argument de modèle peut changer les noms de la prop et de l'événement.",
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
    "question": "Quelle directive supprime conditionnellement des éléments du DOM ?",
    "options": [
      "v-show",
      "v-cloak",
      "v-pre",
      "v-if"
    ],
    "correctIndex": 3,
    "explanation": "v-if crée ou détruit des nœuds selon son expression. v-show conserve le nœud dans le DOM et bascule sa propriété CSS display.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 17,
    "type": "theoretical",
    "question": "Pourquoi une key stable est-elle recommandée dans v-for ?",
    "options": [
      "Elle fait afficher les éléments de liste comme du texte simple",
      "Elle aide Vue à identifier les nœuds et à les réutiliser ou les réordonner correctement",
      "Elle désactive la réactivité des éléments de liste",
      "Elle n'est requise que pour les listes statiques"
    ],
    "correctIndex": 1,
    "explanation": "Une key stable et unique donne à Vue un indice sur l'identité des nœuds. Cela améliore la réconciliation lorsque des éléments de liste sont réordonnés, insérés ou supprimés.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "performance"
    ]
  },
  {
    "id": 18,
    "type": "theoretical",
    "question": "Quel modificateur d'événement arrête la propagation du clic ?",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".capture"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur .stop appelle stopPropagation sur l'événement. .prevent appelle preventDefault à la place.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 19,
    "type": "theoretical",
    "question": "Quelle liaison de classe sous forme d'objet ajoute la classe active uniquement lorsque isActive est truthy ?",
    "options": [
      ":class=\"[active, isActive]\"",
      ":class=\"{ active: isActive }\"",
      "class=\"{ active: isActive }\"",
      ":class=\"active ? isActive : null\""
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe objet associe les noms de classes à des expressions truthy. Vue n'inclut que les clés dont les valeurs sont truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 20,
    "type": "theoretical",
    "question": "Avec v-model sur une case à cocher, que lie Vue par défaut ?",
    "options": [
      "La propriété innerHTML et l'événement click",
      "La propriété checked et l'événement change",
      "L'attribut value et l'événement blur",
      "La propriété disabled et l'événement input"
    ],
    "correctIndex": 1,
    "explanation": "Pour les cases à cocher, v-model utilise la propriété DOM checked et un écouteur change. Les attributs value contrôlent la valeur utilisée lorsque le modèle est un tableau.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 21,
    "type": "theoretical",
    "question": "Que change Teleport ?",
    "options": [
      "Il déplace le parent logique d'un composant vers un autre composant",
      "Il déplace le DOM rendu vers une cible tout en préservant la hiérarchie des composants",
      "Il convertit un composant en slot",
      "Il désactive la gestion des événements dans le contenu téléporté"
    ],
    "correctIndex": 1,
    "explanation": "Teleport change l'endroit où le balisage est inséré dans le DOM. Les props, les injections et les relations entre composants continuent de suivre l'arbre de composants d'origine.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 22,
    "type": "theoretical",
    "question": "Que suit Suspense ?",
    "options": [
      "Uniquement les transitions CSS",
      "Les dépendances asynchrones dans son slot par défaut tout en affichant le contenu de secours",
      "Uniquement les propriétés calculées synchrones",
      "Les garde-fous de navigation du routeur"
    ],
    "correctIndex": 1,
    "explanation": "Suspense peut afficher un contenu de secours pendant la résolution de composants asynchrones ou d'opérations setup asynchrones dans son slot par défaut. Il coordonne le rendu asynchrone.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 23,
    "type": "theoretical",
    "question": "Que fait KeepAlive ?",
    "options": [
      "Il empêche toutes les mises à jour de props",
      "Il remplace v-if par v-show",
      "Il met en cache les instances de composants dynamiques au lieu de les détruire",
      "Il conserve les nœuds du DOM uniquement jusqu'au tick suivant"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive met en cache les instances de composants inactives et préserve leur état. Il fonctionne avec les composants dynamiques et prend en charge la correspondance include et exclude.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 24,
    "type": "theoretical",
    "question": "Quelles classes CSS sont appliquées en premier pour un élément entrant d'une Transition sans nom ?",
    "options": [
      "v-enter et v-leave",
      "enter-from et enter-to uniquement",
      "v-enter-from et v-enter-active",
      "v-show-active et v-show-from"
    ],
    "correctIndex": 2,
    "explanation": "Au début d'une transition d'entrée, Vue applique v-enter-from et v-enter-active. À la frame suivante, il retire v-enter-from et ajoute v-enter-to.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 25,
    "type": "theoretical",
    "question": "Quel hook de directive personnalisée est appelé lorsqu'un élément est délié et supprimé ?",
    "options": [
      "created",
      "beforeUnmount",
      "unmounted",
      "detached"
    ],
    "correctIndex": 2,
    "explanation": "Le hook unmounted d'une directive s'exécute lorsque l'élément lié est supprimé. C'est le bon endroit pour nettoyer les écouteurs ou les ressources ajoutés dans mounted.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 26,
    "type": "theoretical",
    "question": "Quel est un inconvénient courant des mixins ?",
    "options": [
      "Ils ne peuvent pas contenir de données",
      "Ils créent des fusions implicites et d'éventuelles collisions de noms",
      "Ils ne fonctionnent qu'avec TypeScript",
      "Ils désactivent les hooks de cycle de vie"
    ],
    "correctIndex": 1,
    "explanation": "Les options du mixin fusionnent dans le composant qui l'utilise, les noms de propriétés peuvent donc entrer en conflit et le comportement est moins explicite. Les composables sont généralement préférés.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 27,
    "type": "theoretical",
    "question": "Dans l'Options API, pourquoi data doit-elle être une fonction dans un composant ?",
    "options": [
      "Les fonctions sont plus rapides à sérialiser",
      "Chaque instance a besoin d'un objet d'état indépendant",
      "Vue ne peut pas lire les littéraux d'objets dans les templates",
      "Ce n'est requis que pour les composants racines"
    ],
    "correctIndex": 1,
    "explanation": "Appeler data par instance empêche toutes les instances du composant de partager le même objet d'état. L'instance racine de l'application peut utiliser un objet car elle est unique.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 28,
    "type": "theoretical",
    "question": "Quel énoncé concernant setup() est vrai ?",
    "options": [
      "Il s'exécute après mounted et a un accès complet au DOM",
      "C'est un alias du hook created",
      "Il retourne uniquement une fonction de rendu",
      "Il s'exécute avant la création de l'instance du composant et this n'y est pas disponible"
    ],
    "correctIndex": 3,
    "explanation": "setup est le point d'entrée de la Composition API et s'exécute tôt dans la création du composant. Le contexte this n'y est pas disponible.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 29,
    "type": "theoretical",
    "question": "Dans <script setup>, que deviennent les liaisons de niveau supérieur ?",
    "options": [
      "Elles sont toutes enregistrées comme composants globaux",
      "Elles sont exposées au template du composant",
      "Elles sont abandonnées sauf si elles sont exportées",
      "Elles deviennent automatiquement des props"
    ],
    "correctIndex": 1,
    "explanation": "Les variables, imports et fonctions de niveau supérieur déclarés dans <script setup> peuvent être utilisés directement dans le template. Ils restent propres au module du composant.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 30,
    "type": "theoretical",
    "question": "Que fournit toRefs(reactiveObject) ?",
    "options": [
      "Une copie superficielle sans réactivité",
      "Des refs qui restent liées aux propriétés réactives d'origine",
      "Un clone en lecture seule de l'objet",
      "Une fonction qui annule les watchers"
    ],
    "correctIndex": 1,
    "explanation": "toRefs convertit chaque propriété d'un objet réactif en un ref. La lecture ou l'écriture de ces refs reste synchronisée avec l'objet d'origine.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 31,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque vous mutez un proxy readonly ?",
    "options": [
      "La mutation est appliquée silencieusement",
      "La mutation est rejetée avec un avertissement en développement et l'original reste inchangé",
      "Vue reconvertit le proxy en objet simple",
      "La mutation émet un événement du composant"
    ],
    "correctIndex": 1,
    "explanation": "readonly retourne un proxy qui bloque la mutation de propriétés. L'objet d'origine sous-jacent peut toujours être modifié via sa propre référence.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 32,
    "type": "theoretical",
    "question": "Comment watchEffect découvre-t-il ses dépendances ?",
    "options": [
      "À partir des props déclarées dans defineProps",
      "Uniquement à partir des valeurs passées en arguments",
      "À partir des propriétés réactives lues pendant son exécution synchrone",
      "À partir des sélecteurs CSS dans le template"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect exécute la fonction immédiatement et suit les valeurs réactives qu'elle lit. Lorsque l'une des dépendances suivies change, l'effet s'exécute à nouveau.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 33,
    "type": "theoretical",
    "question": "À quoi sert principalement nextTick ?",
    "options": [
      "Retarder la création des composants jusqu'au chargement de la page",
      "Attendre que Vue termine les mises à jour du DOM en attente après un changement d'état",
      "Créer un effet réactif lent",
      "Convertir des props en état local"
    ],
    "correctIndex": 1,
    "explanation": "Vue regroupe les mises à jour du DOM de façon asynchrone. nextTick se résout après le vidage de la mise à jour en file, le code peut donc lire le DOM mis à jour en toute sécurité.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 34,
    "type": "theoretical",
    "question": "Que rend RouterLink par défaut ?",
    "options": [
      "Un élément d'ancre",
      "Un élément bouton",
      "Un div avec un gestionnaire de clic",
      "Un élément de formulaire"
    ],
    "correctIndex": 0,
    "explanation": "RouterLink rend par défaut une balise d'ancre et calcule son href à partir de la route cible. La prop custom permet de rendre un élément différent.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 35,
    "type": "theoretical",
    "question": "Dans Pinia, quelle option de store définit l'état dérivé ?",
    "options": [
      "actions",
      "getters",
      "plugins",
      "subscriptions"
    ],
    "correctIndex": 1,
    "explanation": "Les getters Pinia sont des valeurs calculées dérivées de l'état du store. Les actions contiennent des méthodes qui peuvent changer l'état et exécuter du travail asynchrone.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 36,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de Vue Devtools inspecte les props des composants et l'état local ?",
    "options": [
      "Le visualiseur de source maps CSS",
      "Le panneau de limitation du réseau",
      "L'inspecteur de composants",
      "L'analyseur de taille du bundle"
    ],
    "correctIndex": 2,
    "explanation": "L'inspecteur de composants affiche l'arbre des composants et permet d'inspecter les props, les données, l'état setup et les événements émis.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 37,
    "type": "theoretical",
    "question": "Dans les tests de composants, pourquoi monter avec des stubs ?",
    "options": [
      "Pour faire effectuer de vraies requêtes réseau aux composants enfants",
      "Pour isoler le composant en remplaçant les composants enfants",
      "Pour désactiver toutes les assertions",
      "Pour convertir les slots en props"
    ],
    "correctIndex": 1,
    "explanation": "Les stubs remplacent les composants enfants afin qu'un test puisse se concentrer sur un seul composant et éviter les comportements sans rapport. Ils se configurent via les stubs globaux ou les options de mount.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 38,
    "type": "theoretical",
    "question": "Qu'est-ce que l'hydratation en SSR ?",
    "options": [
      "Compresser le HTML rendu côté serveur",
      "Attacher le comportement Vue côté client au balisage rendu côté serveur",
      "Supprimer le balisage serveur avant le rendu côté client",
      "Mettre du CSS en cache sur le serveur"
    ],
    "correctIndex": 1,
    "explanation": "Après l'arrivée du HTML rendu côté serveur dans le navigateur, Vue l'hydrate en associant l'arbre des composants et en attachant la réactivité et les gestionnaires d'événements.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 39,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Nuxt associe les fichiers du répertoire pages aux routes ?",
    "options": [
      "Le routage basé sur les fichiers",
      "La génération automatique de bases de données",
      "Uniquement les modules CSS",
      "L'enregistrement manuel des routes dans main.js"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt génère les routes à partir de la structure du répertoire pages. Les dossiers imbriqués et les noms de fichiers spéciaux expriment les routes imbriquées et dynamiques.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 40,
    "type": "theoretical",
    "question": "Quelle fonctionnalité Vite met à jour les modules dans le navigateur sans rechargement complet lorsque c'est possible ?",
    "options": [
      "Le remplacement de module à chaud (HMR)",
      "Le hachage des fichiers statiques",
      "Uniquement le rendu côté serveur",
      "Le tree shaking"
    ],
    "correctIndex": 0,
    "explanation": "Le serveur de développement Vite fournit le HMR, qui applique les mises à jour de modules sur place lorsque les frontières le permettent. Des rechargements complets ont lieu lorsqu'une mise à jour ne peut pas être appliquée à chaud.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 41,
    "type": "theoretical",
    "question": "Quelle API désactive la réactivité profonde pour les grandes listes immuables ?",
    "options": [
      "reactive()",
      "shallowRef()",
      "toRefs()",
      "computed()"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef suit uniquement les changements de .value et ne convertit pas profondément l'objet contenu. Cela peut éviter un coûteux travail de réactivité profonde.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 42,
    "type": "theoretical",
    "question": "Si un ref est placé dans un objet réactif, que se passe-t-il lorsque la propriété est lue ?",
    "options": [
      "Il est automatiquement déballé",
      "Il lève une erreur",
      "Il devient une chaîne",
      "Il est converti en composant"
    ],
    "correctIndex": 0,
    "explanation": "Les objets réactifs déballent les propriétés ref à l'accès, state.count retourne donc la valeur sous-jacente. Réassigner via la propriété met à jour le ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 43,
    "type": "theoretical",
    "question": "Une prop déclarée Boolean reçoit une chaîne vide. Quelle valeur l'enfant reçoit-il ?",
    "options": [
      "false",
      "true",
      "Une chaîne vide sans conversion",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La conversion booléenne traite une chaîne vide comme true. Cela correspond au comportement d'un attribut présent sans valeur.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 44,
    "type": "theoretical",
    "question": "Quel nom d'événement est conventionnel pour mettre à jour une prop nommée modelValue ?",
    "options": [
      "change:modelValue",
      "input:modelValue",
      "modelValueChanged",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Le v-model d'un composant écoute par défaut update:modelValue. Émettre cet événement avec une nouvelle valeur met à jour la liaison du parent.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 45,
    "type": "theoretical",
    "question": "Que fournit un slot scopé (scoped slot) ?",
    "options": [
      "Des styles limités à un seul composant",
      "Des données de l'enfant exposées au template de slot du parent",
      "Un slot qui ne peut être utilisé qu'une fois",
      "Un événement émis par le parent"
    ],
    "correctIndex": 1,
    "explanation": "Les slots scopés transmettent des données de l'enfant au contenu du slot du parent. Le parent reçoit ces données via les props du slot et décide comment les afficher.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 46,
    "type": "theoretical",
    "question": "Pourquoi utiliser des valeurs Symbol comme clés provide et inject ?",
    "options": [
      "Les Symbol sont automatiquement convertis en chaînes",
      "Les clés Symbol évitent les collisions de noms et rendent les clés explicites",
      "Les Symbol rendent les valeurs injectées readonly",
      "Vue exige que toutes les clés d'injection soient des Symbol"
    ],
    "correctIndex": 1,
    "explanation": "Les clés chaînes peuvent entrer en collision accidentelle entre bibliothèques. Exporter une clé Symbol crée un contrat stable et explicite entre le fournisseur et l'injecteur.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 47,
    "type": "theoretical",
    "question": "Où un composable doit-il appeler les hooks de cycle de vie ?",
    "options": [
      "Dans des callbacks setTimeout",
      "Après le démontage du composant",
      "Pendant le setup synchrone ou un autre scope d'effet actif",
      "Uniquement dans les getters computed"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks de cycle de vie ont besoin d'une instance de composant active. Les appeler de façon synchrone depuis setup ou un composable invoqué pendant setup préserve ce contexte.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 48,
    "type": "theoretical",
    "question": "Quel hook convient pour retirer les écouteurs d'événements ajoutés dans onMounted ?",
    "options": [
      "onBeforeMount",
      "onUnmounted",
      "onActivated",
      "onRenderTracked"
    ],
    "correctIndex": 1,
    "explanation": "onUnmounted s'exécute après la suppression du composant, ce qui en fait le bon endroit pour nettoyer les écouteurs, les timers et les abonnements.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 49,
    "type": "theoretical",
    "question": "Que fait v-model sur un input natif ?",
    "options": [
      "Lie value et écoute l'événement input",
      "Lie checked et écoute l'événement submit",
      "Crée une propriété calculée à partir de l'élément input",
      "Ne fonctionne que sur les éléments textarea"
    ],
    "correctIndex": 0,
    "explanation": "Pour les champs texte, v-model utilise la propriété DOM value et met à jour le modèle lors des événements input. Les modificateurs peuvent changer la façon dont la valeur est analysée.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 50,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis pour un composant récursif utilisant l'Options API ?",
    "options": [
      "Une option name ou un nom enregistré pour que le template puisse se référencer lui-même",
      "Une prop v-model",
      "Un wrapper Teleport",
      "Une fonction setup asynchrone"
    ],
    "correctIndex": 0,
    "explanation": "Un composant récursif doit pouvoir résoudre son propre nom dans son template. Avec l'Options API, l'option name ou l'enregistrement global fournit ce nom.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 51,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
    "options": [
      "0",
      "1",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le script incrémente la valeur du ref à 1. Les templates déballent les refs, l'interpolation affiche donc 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 52,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "1",
      "2",
      "3",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "L'objet réactif commence avec n égal à 1. Ajouter 2 donne 3 à la propriété, ce que le template affiche.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "templates"
    ]
  },
  {
    "id": 53,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>\n```",
    "options": [
      "2",
      "4",
      "undefined",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Changer n invalide la propriété calculée. L'affichage de double la relit et produit 6.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 54,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Rien n'est journalisé"
    ],
    "correctIndex": 0,
    "explanation": "Par défaut, le watcher est paresseux, le 0 initial n'est donc pas journalisé. L'assignation de 1 déclenche le callback avec la nouvelle valeur.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 55,
    "type": "practical",
    "question": "Pendant le rendu initial, qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>\n```",
    "options": [
      "updated uniquement",
      "mounted et updated",
      "mounted uniquement",
      "Rien n'est journalisé"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu initial appelle onMounted. onUpdated ne s'exécute qu'après une mise à jour réactive ultérieure, il ne journalise donc rien pendant le rendu initial.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 56,
    "type": "practical",
    "question": "Étant donné ce Child utilisé comme <Child title=\"Hello\" />, qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
    "options": [
      "undefined",
      "Hello",
      "[object Object]",
      "title"
    ],
    "correctIndex": 1,
    "explanation": "Le parent transmet la prop title avec la valeur Hello. Le template lit props.title et affiche cette chaîne.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 57,
    "type": "practical",
    "question": "Que reçoit l'écouteur du parent ?\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />\n```",
    "options": [
      "Aucun payload",
      "Uniquement un objet événement",
      "Une instance de composant Vue",
      "Le nombre 2"
    ],
    "correctIndex": 3,
    "explanation": "defineEmits retourne une fonction emit. Passer 2 comme deuxième argument envoie 2 comme payload de l'événement inc.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 58,
    "type": "practical",
    "question": "Un parent rend <Child>Hello</Child>. Qu'affiche ce Child ?\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
    "options": [
      "Hello",
      "Default",
      "HelloDefault",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu du slot fourni par le parent remplace le contenu de secours. Puisque le parent fournit Hello, le slot affiche Hello.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 59,
    "type": "practical",
    "question": "Que retourne inject(\"theme\", \"light\") dans un descendant ?\n\n```\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>\n```",
    "options": [
      "light",
      "undefined",
      "dark",
      "null"
    ],
    "correctIndex": 2,
    "explanation": "L'ancêtre fournit la valeur dark pour la clé theme. Un descendant qui injecte la même clé reçoit dark, la valeur par défaut n'est donc pas utilisée.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 60,
    "type": "practical",
    "question": "Après inc(), que vaut n.value ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "Le composable retourne un ref et une fonction qui l'incrémente. Appeler inc une fois fait passer n.value de 0 à 1.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 61,
    "type": "practical",
    "question": "Quel élément reste dans le DOM ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>\n```",
    "options": [
      "A et B",
      "Aucun des deux éléments",
      "B avec display none",
      "A avec display none"
    ],
    "correctIndex": 2,
    "explanation": "v-if retire A du DOM parce que show est false. v-show conserve B dans le DOM et définit son style display à none.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 62,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>\n```",
    "options": [
      "a:0b:1",
      "1:a2:b",
      "undefined",
      "0:a1:b"
    ],
    "correctIndex": 3,
    "explanation": "v-for fournit l'élément et son index basé sur zéro. Le template affiche chaque paire sans espace supplémentaire, donnant 0:a1:b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 63,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après un clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>\n```",
    "options": [
      "1",
      "0",
      "NaN",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire de clic incrémente le ref via le déballage dans le template. Après un clic, la valeur interpolée est 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "ref"
    ]
  },
  {
    "id": 64,
    "type": "practical",
    "question": "Quel attribut class est rendu ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>\n```",
    "options": [
      "class=\"hidden\"",
      "class=\"active\"",
      "class=\"active hidden\"",
      "Aucun attribut class"
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe objet pour les classes inclut les clés dont les valeurs sont truthy. active est true et hidden est false, seule active apparaît donc.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 65,
    "type": "practical",
    "question": "Après que l'utilisateur a tapé yo dans l'input, que rend le paragraphe ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "hi",
      "undefined",
      "yo",
      "input"
    ],
    "correctIndex": 2,
    "explanation": "v-model écrit chaque valeur saisie dans le ref text. Le paragraphe lit le même ref et affiche yo.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 66,
    "type": "practical",
    "question": "Où le nœud DOM du paragraphe est-il inséré ?\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>\n```",
    "options": [
      "Uniquement à l'emplacement d'origine du composant",
      "Dans le head du document",
      "Nulle part tant qu'on ne clique pas",
      "Comme enfant de body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport déplace le balisage rendu vers la cible du sélecteur CSS. La cible body reçoit le paragraphe comme enfant.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 67,
    "type": "practical",
    "question": "Lorsque la vue passe à un autre composant, que devient l'ancien composant ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
    "options": [
      "Il est désactivé et mis en cache",
      "Il est détruit définitivement",
      "Il devient un slot",
      "Ses props sont réinitialisées à null"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive met en cache l'instance du composant sortant au lieu de la détruire. L'instance est désactivée et peut être réactivée plus tard.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 68,
    "type": "practical",
    "question": "Lorsque show passe de false à true, quelles classes sont ajoutées au départ ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>\n```",
    "options": [
      "leave-from et leave-active",
      "Aucune classe n'est ajoutée",
      "v-enter-from et v-enter-active",
      "active et entered"
    ],
    "correctIndex": 2,
    "explanation": "Au début d'une transition d'entrée, Vue applique v-enter-from et v-enter-active. La classe from est retirée à la frame suivante.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "directives"
    ]
  },
  {
    "id": 69,
    "type": "practical",
    "question": "Que rend le paragraphe ?\n\n```\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>\n```",
    "options": [
      "wait",
      "ready",
      "mounted",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Une directive locale nommée vReady est disponible dans le template sous le nom v-ready. Son hook mounted définit le texte de l'élément à ready.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "templates"
    ]
  },
  {
    "id": 70,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>\n```",
    "options": [
      "a",
      "undefined",
      "Une chaîne vide",
      "b"
    ],
    "correctIndex": 3,
    "explanation": "Vue regroupe les mises à jour du DOM, nextTick attend donc que le texte du paragraphe ait été patché. Le texte journalisé est alors b.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 71,
    "type": "practical",
    "question": "Que vaut state.n après n++ ?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "La déstructuration d'un objet réactif copie la valeur primitive actuelle dans une variable simple. Incrémenter n ne mute pas state.n.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 72,
    "type": "practical",
    "question": "Que vaut state.n après l'incrémentation ?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n```",
    "options": [
      "0",
      "undefined",
      "1",
      "NaN"
    ],
    "correctIndex": 2,
    "explanation": "toRefs maintient la valeur déstructurée liée à la propriété source. Écrire n.value met state.n à 1.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 73,
    "type": "practical",
    "question": "Que vaut original.n après la tentative de mutation ?\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Le proxy readonly bloque la mutation et avertit en développement. L'objet d'origine a toujours n égal à 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 74,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n```",
    "options": [
      "2 uniquement",
      "1 puis 2",
      "undefined puis 2",
      "Rien n'est journalisé"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect s'exécute immédiatement et journalise 1. Il suit n pendant cette exécution, le changement ultérieur journalise donc aussi 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 75,
    "type": "practical",
    "question": "Quelle est la sortie console complète ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>\n```",
    "options": [
      "2 2 4",
      "2 4 4",
      "1 1 2",
      "2 2 2"
    ],
    "correctIndex": 0,
    "explanation": "Le getter computed est mis en cache tant que n ne change pas, le premier log lit donc deux fois 2. Changer n invalide le cache et la lecture suivante vaut 4.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 76,
    "type": "practical",
    "question": "Quelle est la valeur finale affichée ?\n\n```\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>\n```",
    "options": [
      "0",
      "undefined",
      "Une erreur se produit",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu initial affiche 0, puis mounted incrémente count. La mise à jour réactive patche le DOM pour afficher 1.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 77,
    "type": "practical",
    "question": "Un parent rend ce Child sans prop title. Que se passe-t-il en développement ?\n\n```\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>\n```",
    "options": [
      "Vue remplit title avec une chaîne vide",
      "Un avertissement de développement signale la prop requise manquante",
      "Le composant ne peut pas être importé",
      "Une erreur TypeScript est toujours levée"
    ],
    "correctIndex": 1,
    "explanation": "La validation des props requises avertit en développement lorsque la prop est absente. Elle n'empêche pas le chargement du composant.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 78,
    "type": "practical",
    "question": "Que se passe-t-il en développement ?\n\n```\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />\n```",
    "options": [
      "Vue convertit 42 en chaîne",
      "Un avertissement du validateur de développement est déclenché",
      "L'événement est renommé en savePayload",
      "Rien n'est émis"
    ],
    "correctIndex": 1,
    "explanation": "Le validateur retourne false pour le payload numérique, Vue avertit donc en développement. L'appel emit a tout de même lieu avec le payload 42.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 79,
    "type": "practical",
    "question": "Quelle valeur est injectée ?\n\n```\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>\n```",
    "options": [
      "fallback",
      "undefined",
      "null",
      "Une erreur est levée"
    ],
    "correctIndex": 0,
    "explanation": "inject retourne le deuxième argument comme valeur par défaut lorsqu'aucun ancêtre ne fournit la clé. La valeur journalisée est fallback.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 80,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché pendant la résolution de Async ?\n\n```\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>\n```",
    "options": [
      "Rien",
      "Un message d'erreur",
      "Loading",
      "Async immédiatement"
    ],
    "correctIndex": 2,
    "explanation": "Suspense rend le slot de secours pendant que les dépendances asynchrones du slot par défaut sont en attente. Le paragraphe Loading est affiché en premier.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 81,
    "type": "practical",
    "question": "Quel événement cet enfant émet-il lorsque l'input change ?\n\n```\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>\n```",
    "options": [
      "input",
      "change",
      "modelValue",
      "update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire onInput émet update:modelValue avec la nouvelle valeur de l'input. C'est l'événement que le v-model d'un composant écoute.",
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
    "question": "Pour la route actuelle /about, qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>\n```",
    "options": [
      "about",
      "undefined",
      "/",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "useRoute retourne l'objet de la route actuelle. Pour le chemin URL /about, route.path vaut /about.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "composition-api"
    ]
  },
  {
    "id": 83,
    "type": "practical",
    "question": "Que retourne le getter double lorsque count vaut 1 ?\n\n```\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>\n```",
    "options": [
      "2",
      "1",
      "undefined",
      "4"
    ],
    "correctIndex": 0,
    "explanation": "Les getters Pinia reçoivent l'état du store. Avec count égal à 1, le getter double retourne 2.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 84,
    "type": "practical",
    "question": "Dans un test Vue Test Utils, que retourne wrapper.text() ?\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>\n```",
    "options": [
      "<p>Hello</p>",
      "undefined",
      "Hello",
      "Une chaîne vide"
    ],
    "correctIndex": 2,
    "explanation": "wrapper.text() retourne le contenu texte rendu sans le balisage englobant. Le paragraphe monté contient Hello.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 85,
    "type": "practical",
    "question": "Quelle chaîne est assignée à html ?\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
    "options": [
      "<p>{{ msg }}</p>",
      "<p>hi</p>",
      "hi",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "renderToString évalue le template avec les données du composant et retourne le HTML sérialisé. Le message interpolé devient hi.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 86,
    "type": "practical",
    "question": "Étant donné ce fichier à l'emplacement pages/about.vue, quelle route Nuxt est générée ?\n\n```\n<template><h1>About</h1></template>\n```",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Le routage basé sur les fichiers de Nuxt associe pages/about.vue à la route /about. Le chemin du fichier sous pages détermine le chemin URL.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Pendant l'exécution du serveur de développement Vite, qu'est-ce qui est journalisé ?\n\n```\n<script>\nconsole.log(import.meta.env.MODE)\n</script>\n```",
    "options": [
      "development",
      "production",
      "undefined",
      "vite"
    ],
    "correctIndex": 0,
    "explanation": "Vite expose import.meta.env.MODE comme mode actuel. En développement, il vaut development sauf si un autre mode est sélectionné.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 88,
    "type": "practical",
    "question": "Cette mutation déclenche-t-elle un nouveau rendu de shallowRef ?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "Oui, toujours",
      "Oui, car les propriétés imbriquées sont réactives",
      "Non, seul le remplacement de state.value le déclenche",
      "Uniquement après nextTick"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef ne convertit pas profondément sa valeur. Muter state.value.n n'est pas suivi, aucun nouveau rendu n'est donc déclenché.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 89,
    "type": "practical",
    "question": "Quel count est affiché ?\n\n```\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 1,
    "explanation": "L'Options API fusionne les données du composant par-dessus celles du mixin lorsque les clés entrent en conflit. La valeur du composant, 2, est affichée.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 90,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>\n```",
    "options": [
      "Hello",
      "Vue",
      "undefined",
      "Hello Vue"
    ],
    "correctIndex": 3,
    "explanation": "Les fonctions de niveau supérieur dans script setup sont exposées au template. Appeler greet avec Vue retourne Hello Vue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 91,
    "type": "practical",
    "question": "Que fait le gestionnaire de clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>\n```",
    "options": [
      "Arrête la propagation et empêche le comportement par défaut",
      "Empêche uniquement le comportement par défaut",
      "Arrête uniquement la propagation",
      "Exécute le gestionnaire deux fois"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur stop appelle stopPropagation et prevent appelle preventDefault. Les deux s'appliquent avant que le gestionnaire n'incrémente n.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 92,
    "type": "practical",
    "question": "Quels attributs sont rendus sur le div ?\n\n```\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>\n```",
    "options": [
      "Uniquement id=\"box\"",
      "id=\"box\" et title=\"Tip\"",
      "Uniquement title=\"Tip\"",
      "Aucun attribut"
    ],
    "correctIndex": 1,
    "explanation": "v-bind avec un objet applique chaque clé énumérable comme attribut. Le div reçoit à la fois id box et title Tip.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 93,
    "type": "practical",
    "question": "Quel paragraphe est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>\n```",
    "options": [
      "A",
      "C",
      "B",
      "Les trois"
    ],
    "correctIndex": 2,
    "explanation": "La première condition est fausse et la condition else-if est vraie pour 60. Vue affiche uniquement le paragraphe B.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 94,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>\n```",
    "options": [
      "123",
      "312",
      "132",
      "321"
    ],
    "correctIndex": 0,
    "explanation": "L'opérateur spread copie le tableau avant le tri, et le comparateur trie numériquement. L'ordre affiché est 1, 2, 3.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 95,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>\n```",
    "options": [
      "changed",
      "undefined",
      "Rien n'est journalisé",
      "1 puis 2"
    ],
    "correctIndex": 0,
    "explanation": "L'option deep parcourt les propriétés imbriquées, changer state.nested.n déclenche donc le watcher. Le callback journalise changed.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 96,
    "type": "practical",
    "question": "Quand clearInterval est-il appelé ?\n\n```\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>\n```",
    "options": [
      "Avant le montage",
      "Lorsque le composant est démonté",
      "Toutes les secondes",
      "Jamais"
    ],
    "correctIndex": 1,
    "explanation": "onMounted démarre l'intervalle après le montage. onUnmounted efface l'identifiant d'intervalle stocké lorsque le composant est supprimé.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 97,
    "type": "practical",
    "question": "Que rend un descendant qui injecte ce même ref ?\n\n```\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "Une valeur Symbol"
    ],
    "correctIndex": 1,
    "explanation": "provide transmet le ref lui-même, pas un instantané. Le fournisseur l'incrémente à 1, et l'injection de la clé retourne ce même ref.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 98,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "1",
      "undefined",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "Les objets réactifs déballent les propriétés ref à l'accès. Incrémenter state.n met à jour la valeur du ref sous-jacent à 2, qui est affichée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 99,
    "type": "practical",
    "question": "Quel nom de composant apparaît dans Vue Devtools ?\n\n```\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>\n```",
    "options": [
      "ScriptSetup",
      "Article",
      "Undefined",
      "UserCard"
    ],
    "correctIndex": 3,
    "explanation": "defineOptions définit les options du composant dans script setup. L'option name apparaît sous le nom UserCard dans Vue Devtools.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "sfc"
    ]
  },
  {
    "id": 100,
    "type": "practical",
    "question": "Que rend le paragraphe après un clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>\n```",
    "options": [
      "0",
      "1",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "v-once rend l'élément une seule fois et ignore les mises à jour ultérieures. Même si n devient 1, le paragraphe reste à 0.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 101,
    "type": "theoretical",
    "question": "Quel énoncé décrit précisément v-if ?",
    "options": [
      "Il ajoute ou supprime l'élément selon la truthiness de l'expression",
      "Il affiche toujours l'élément et bascule son display CSS",
      "Il lie un attribut HTML à une expression Vue",
      "Il définit le contenu texte de l'élément"
    ],
    "correctIndex": 0,
    "explanation": "v-if crée ou détruit conditionnellement l'élément selon la truthiness. v-show affiche toujours l'élément et bascule sa propriété CSS display.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 102,
    "type": "theoretical",
    "question": "Pourquoi une key unique est-elle recommandée pour v-for ?",
    "options": [
      "Elle améliore la spécificité CSS",
      "Elle aide Vue à identifier et réutiliser les nœuds lors du réordonnancement",
      "Elle est requise sur chaque élément du template",
      "Elle trie la liste automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Les keys donnent à Vue une identité stable pour chaque nœud. Il peut ainsi réutiliser et réordonner les éléments existants au lieu de les recréer.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 103,
    "type": "theoretical",
    "question": "Que fait le modificateur .lazy sur v-model pour un champ texte ?",
    "options": [
      "Il convertit la valeur en nombre",
      "Il supprime les espaces de la valeur",
      "Il synchronise lors du change au lieu de chaque événement input",
      "Il applique la liaison une seule fois"
    ],
    "correctIndex": 2,
    "explanation": "Par défaut, v-model écoute les événements input. Avec .lazy, il attend l'événement change, généralement déclenché au blur.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 104,
    "type": "theoretical",
    "question": "Quel modificateur d'événement appelle event.preventDefault() ?",
    "options": [
      ".stop",
      ".prevent",
      ".self",
      ".once"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur .prevent appelle preventDefault sur l'événement natif. Le modificateur .stop appelle stopPropagation à la place.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 105,
    "type": "theoretical",
    "question": "Dans la syntaxe objet pour :class, quand une clé de classe est-elle appliquée ?",
    "options": [
      "Lorsque la valeur est une chaîne",
      "Toujours, car les clés sont des noms de classes",
      "Uniquement dans des styles scopés",
      "Lorsque la valeur est truthy"
    ],
    "correctIndex": 3,
    "explanation": "Chaque clé est un nom de classe et sa valeur est convertie en booléen. La classe n'est incluse que lorsque cette valeur est truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 106,
    "type": "theoretical",
    "question": "Que fait principalement Teleport ?",
    "options": [
      "Il duplique une instance de composant",
      "Il redirige les événements émis vers le parent",
      "Il rend les enfants dans un autre emplacement du DOM tout en conservant la propriété Vue",
      "Il fusionne deux composants en un seul"
    ],
    "correctIndex": 2,
    "explanation": "Teleport déplace les enfants rendus vers un autre conteneur DOM tel que body. L'état du composant et la propriété Vue sont préservés.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 107,
    "type": "theoretical",
    "question": "Quand le contenu de secours de Suspense est-il affiché ?",
    "options": [
      "Uniquement après la résolution de la dépendance asynchrone",
      "Pendant que les dépendances asynchrones sont en attente",
      "Uniquement lorsqu'une erreur survient",
      "Uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Suspense affiche son contenu de secours pendant l'attente des dépendances asynchrones dans son slot par défaut. Une fois celles-ci résolues, le contenu par défaut le remplace.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 108,
    "type": "theoretical",
    "question": "Quel est le but principal de KeepAlive ?",
    "options": [
      "Il met en cache les instances de composants inactives au lieu de les détruire",
      "Il masque les erreurs de template",
      "Il précharge les requêtes réseau",
      "Il fusionne les props dans un seul objet"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive préserve les instances de composants lorsqu'elles sont remplacées. Leur état est conservé et réutilisé lorsqu'elles sont de nouveau affichées.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 109,
    "type": "theoretical",
    "question": "Quelle classe CSS marque l'état de départ d'une transition d'entrée Vue 3 ?",
    "options": [
      "v-enter",
      "v-enter-to",
      "v-enter-active",
      "v-enter-from"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 utilise v-enter-from pour l'état de départ et v-enter-active pour toute la durée de l'entrée. v-enter-to marque l'état final.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 110,
    "type": "theoretical",
    "question": "Quel hook de directive personnalisée s'exécute après le montage de l'élément et de ses enfants ?",
    "options": [
      "created",
      "mounted",
      "updated",
      "unmounted"
    ],
    "correctIndex": 1,
    "explanation": "Le hook mounted s'exécute après l'insertion de l'élément et de ses enfants. Le hook updated s'exécute après une mise à jour réactive ultérieure.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 111,
    "type": "theoretical",
    "question": "Lorsqu'un mixin et un composant définissent la même propriété data, que se passe-t-il dans l'Options API ?",
    "options": [
      "Le mixin l'emporte toujours",
      "Vue lève une erreur de fusion",
      "La valeur du composant prime pour les clés en conflit",
      "Les deux valeurs sont concaténées"
    ],
    "correctIndex": 2,
    "explanation": "Les données du mixin sont fusionnées avec celles du composant, et la valeur du composant l'emporte pour les clés en conflit. Les autres clés des deux sources sont conservées.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 112,
    "type": "theoretical",
    "question": "Quelle API repose sur des fonctions telles que ref et onMounted utilisées dans setup ?",
    "options": [
      "L'Options API",
      "La Composition API",
      "L'API uniquement template",
      "Uniquement l'API legacy"
    ],
    "correctIndex": 1,
    "explanation": "La Composition API expose des primitives réactives et des fonctions de cycle de vie appelées depuis setup ou des composables. L'Options API utilise à la place des options d'objet.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "options-api"
    ]
  },
  {
    "id": 113,
    "type": "theoretical",
    "question": "Pourquoi les propriétés calculées sont-elles mises en cache ?",
    "options": [
      "Pour éviter tout recalcul jusqu'au changement des dépendances réactives",
      "Pour forcer un recalcul à chaque rendu",
      "Pour persister les résultats dans localStorage",
      "Pour désactiver les mises à jour du template"
    ],
    "correctIndex": 0,
    "explanation": "Une valeur calculée n'est recalculée que lorsqu'une de ses dépendances réactives change. Des lectures répétées sans changement de dépendance réutilisent le résultat en cache.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 114,
    "type": "theoretical",
    "question": "Que fait un watcher configuré avec deep: true ?",
    "options": [
      "Il surveille uniquement les propriétés de premier niveau",
      "Il convertit l'objet en ref",
      "Il se déclenche aussi lors des changements de propriétés imbriquées",
      "Il arrête le watcher après un seul changement"
    ],
    "correctIndex": 2,
    "explanation": "Par défaut, un watcher sur un objet ne se déclenche que lorsque la référence de l'objet change. Avec deep à true, Vue parcourt les propriétés imbriquées et se déclenche lors de leurs mutations.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 115,
    "type": "theoretical",
    "question": "Comment accéder à un ref de script setup dans un template ?",
    "options": [
      "Toujours avec .value",
      "Via $refs par nom",
      "Les refs ne peuvent pas apparaître dans les templates",
      "Par nom, car les templates déballent les refs"
    ],
    "correctIndex": 3,
    "explanation": "Les templates déballent automatiquement les refs, le nom du ref affiche donc sa valeur. Le code du script a toujours besoin de .value pour lire ou écrire le ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 116,
    "type": "theoretical",
    "question": "Quelle est une limite connue de reactive() ?",
    "options": [
      "Il n'enveloppe que les valeurs primitives",
      "Il requiert .value pour chaque accès",
      "Il ne proxifie que les objets et perd la réactivité lors d'une déstructuration",
      "Il rend les objets immuables"
    ],
    "correctIndex": 2,
    "explanation": "reactive ne fonctionne que sur les types objets. Déstructurer ses propriétés rompt le lien réactif, c'est pourquoi toRefs existe.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 117,
    "type": "theoretical",
    "question": "Que fait toRefs ?",
    "options": [
      "Convertit un objet réactif en refs tout en préservant la réactivité",
      "Rend chaque propriété readonly",
      "Crée une propriété calculée pour chaque clé",
      "Déballe tous les refs contenus dans l'objet"
    ],
    "correctIndex": 0,
    "explanation": "toRefs transforme chaque propriété d'un objet réactif en un ref lié à l'original. Déstructurer le résultat conserve la réactivité.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 118,
    "type": "theoretical",
    "question": "Que fait readonly() ?",
    "options": [
      "Il gèle profondément l'objet d'origine",
      "Il retourne un proxy qui avertit lors des écritures",
      "Il crée une copie superficielle sans suivi",
      "Il lève une erreur à chaque lecture de propriété"
    ],
    "correctIndex": 1,
    "explanation": "readonly retourne un proxy qui suit les lectures mais bloque les mutations. Les écritures tentées produisent un avertissement en développement et laissent la source inchangée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 119,
    "type": "theoretical",
    "question": "De quelle manière watchEffect découvre-t-il ses dépendances ?",
    "options": [
      "À partir d'une source explicite passée comme premier argument",
      "Uniquement à partir des props du composant",
      "À partir des valeurs réactives auxquelles on accède de façon synchrone pendant son exécution",
      "Il ne suit rien et s'exécute une seule fois"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect s'exécute immédiatement et suit toute valeur réactive lue de façon synchrone pendant l'exécution. Ces dépendances le relancent lorsqu'elles changent.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 120,
    "type": "theoretical",
    "question": "Quand un callback nextTick s'exécute-t-il ?",
    "options": [
      "Immédiatement et de façon synchrone",
      "Après une seconde",
      "Uniquement lorsqu'une erreur survient",
      "Après le vidage des mises à jour du DOM en attente"
    ],
    "correctIndex": 3,
    "explanation": "Vue regroupe les mises à jour du DOM de façon asynchrone. nextTick attend le vidage de la file pour que vous puissiez lire le DOM mis à jour.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 121,
    "type": "theoretical",
    "question": "Dans quel sens les props circulent-elles par défaut ?",
    "options": [
      "Du parent vers l'enfant dans un seul sens",
      "Uniquement de l'enfant vers le parent",
      "De façon bidirectionnelle par défaut",
      "Globalement entre tous les composants"
    ],
    "correctIndex": 0,
    "explanation": "Les props sont une liaison descendante unidirectionnelle du parent vers l'enfant. Un enfant doit émettre un événement plutôt que muter une prop directement.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 122,
    "type": "theoretical",
    "question": "Pourquoi déclarer les événements personnalisés avec defineEmits ou l'option emits ?",
    "options": [
      "Pour activer v-if sur le composant",
      "Pour documenter le contrat, valider les payloads et garder les écouteurs hors des attrs",
      "Pour créer le CSS du composant",
      "Pour enregistrer automatiquement le composant"
    ],
    "correctIndex": 1,
    "explanation": "Déclarer les emits documente le contrat du composant et permet la validation des payloads. Les écouteurs déclarés sont aussi retirés des attributs de repli.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 123,
    "type": "theoretical",
    "question": "Quand le contenu de secours d'un slot est-il utilisé ?",
    "options": [
      "Uniquement lorsqu'un slot nommé est utilisé",
      "Toujours, même lorsque du contenu est fourni",
      "Lorsque le parent ne fournit aucun contenu pour ce slot",
      "Uniquement dans des slots scopés"
    ],
    "correctIndex": 2,
    "explanation": "Le contenu placé à l'intérieur d'un élément slot n'est rendu que si le parent ne fournit rien pour ce slot. Il sert de valeur par défaut.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 124,
    "type": "theoretical",
    "question": "À quoi sert principalement provide/inject ?",
    "options": [
      "Transmettre des données à des descendants distants sans prop drilling",
      "Dispatchuer des événements DOM",
      "Déclarer des variables CSS",
      "Configurer les routes du routeur"
    ],
    "correctIndex": 0,
    "explanation": "Un ancêtre fournit une valeur et tout descendant peut l'injecter. Cela évite de transmettre les props par chaque composant intermédiaire.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 125,
    "type": "theoretical",
    "question": "Où un composable doit-il être appelé ?",
    "options": [
      "Dans un fichier CSS",
      "Dans une expression de template",
      "Après le démontage du composant",
      "De façon synchrone dans setup"
    ],
    "correctIndex": 3,
    "explanation": "Les composables qui utilisent des fonctions réactives ou de cycle de vie requièrent un contexte de composant actif. Les appeler de façon synchrone depuis setup préserve ce contexte.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 126,
    "type": "theoretical",
    "question": "Comment un composant est-il enregistré globalement sur une app Vue ?",
    "options": [
      "En appelant data()",
      "En appelant app.component(name, Component)",
      "En utilisant v-model",
      "En ajoutant une propriété calculée"
    ],
    "correctIndex": 1,
    "explanation": "app.component enregistre un composant sur l'instance d'application afin qu'il soit disponible dans chaque template descendant. L'enregistrement local est également pris en charge.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 127,
    "type": "theoretical",
    "question": "Qu'est-il permis dans une expression de template Vue ?",
    "options": [
      "Des instructions JavaScript arbitraires",
      "Des instructions import",
      "Des expressions JavaScript avec un ensemble restreint de globales",
      "Des déclarations de fonctions"
    ],
    "correctIndex": 2,
    "explanation": "Les expressions de template sont évaluées dans un périmètre limité avec une liste blanche de globales. Les instructions, les imports et les déclarations de fonctions sont interdits.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 128,
    "type": "theoretical",
    "question": "Quel symbole est le raccourci de v-bind ?",
    "options": [
      ":",
      "@",
      "#",
      "*"
    ],
    "correctIndex": 0,
    "explanation": "Un préfixe deux-points est le raccourci de v-bind, :href équivaut donc à v-bind:href. Le préfixe @ correspond à v-on.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 129,
    "type": "theoretical",
    "question": "Dans Vue 3, quelle directive a la priorité lorsque v-if et v-for sont sur le même élément ?",
    "options": [
      "v-for a la priorité",
      "Les deux ont la même priorité",
      "Cela dépend de la key",
      "v-if a la priorité"
    ],
    "correctIndex": 3,
    "explanation": "Dans Vue 3, v-if est évaluée avant v-for, il ne peut donc pas accéder aux variables du scope v-for sur le même élément. L'utilisation d'éléments séparés est recommandée.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 130,
    "type": "theoretical",
    "question": "Pour plusieurs cases à cocher liées au même v-model avec des attributs value, quel est le type des données liées ?",
    "options": [
      "Un booléen",
      "Un tableau contenant les valeurs des cases cochées",
      "Une seule chaîne",
      "Un objet de drapeaux cochés"
    ],
    "correctIndex": 1,
    "explanation": "Lorsque plusieurs cases à cocher partagent un même tableau v-model, Vue ajoute ou retire la valeur de chaque case de ce tableau à mesure que l'utilisateur les bascule.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 131,
    "type": "theoretical",
    "question": "Quelles sont la prop et l'événement par défaut de v-model sur un composant ?",
    "options": [
      "value et input",
      "modelValue et change",
      "modelValue et update:value",
      "modelValue et update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Le v-model d'un composant transmet la prop modelValue et écoute update:modelValue. L'enfant émet cet événement avec la nouvelle valeur.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 132,
    "type": "theoretical",
    "question": "Quel argument @click=\"handler\" transmet-il par défaut à la méthode ?",
    "options": [
      "Aucun argument",
      "L'objet événement natif",
      "L'instance du composant",
      "La chaîne handler"
    ],
    "correctIndex": 1,
    "explanation": "Un gestionnaire de méthode reçoit l'événement DOM natif comme argument. Appeler handler() avec des parenthèses le supprime.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 133,
    "type": "theoretical",
    "question": "Quelles valeurs :style accepte-t-il ?",
    "options": [
      "Un objet ou un tableau d'objets de style",
      "Uniquement des chaînes CSS",
      "Uniquement des feuilles de style importées",
      "Uniquement des valeurs numériques"
    ],
    "correctIndex": 0,
    "explanation": "Vue accepte la syntaxe objet et les tableaux d'objets de style. Les objets ultérieurs d'un tableau écrasent les précédents pour les propriétés en double.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 134,
    "type": "theoretical",
    "question": "Que fait le mode transition mode=\"out-in\" ?",
    "options": [
      "L'entrée et la sortie s'exécutent simultanément",
      "Les transitions sont entièrement ignorées",
      "Seules les animations CSS sont concernées",
      "La sortie se termine avant le début de l'entrée"
    ],
    "correctIndex": 3,
    "explanation": "Le mode out-in attend la fin de l'élément sortant avant d'insérer l'élément entrant. Le mode in-out les chevauche dans l'ordre inverse.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 135,
    "type": "theoretical",
    "question": "Que fait l'attribut include sur KeepAlive ?",
    "options": [
      "Il désactive la mise en cache",
      "Il ajoute des classes CSS aux composants en cache",
      "Il met en cache uniquement les composants dont le nom correspond",
      "Il exclut tous les enfants"
    ],
    "correctIndex": 2,
    "explanation": "include et exclude correspondent aux noms des composants pour décider quelles instances peuvent être mises en cache. Seuls les composants correspondants sont préservés.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 136,
    "type": "theoretical",
    "question": "Qu'attend la prop to de Teleport ?",
    "options": [
      "Un nom de composant",
      "Un sélecteur CSS ou un élément du DOM",
      "Un nom de prop",
      "Une URL"
    ],
    "correctIndex": 1,
    "explanation": "La prop to est résolue comme une chaîne de sélecteur CSS ou un élément DOM réel qui recevra le contenu téléporté.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 137,
    "type": "theoretical",
    "question": "Sur quel type de contenu Suspense peut-il attendre dans son slot par défaut ?",
    "options": [
      "Un composant asynchrone ou un composant avec un setup asynchrone",
      "Uniquement un div simple",
      "Uniquement une liste v-for",
      "Uniquement des transitions CSS"
    ],
    "correctIndex": 0,
    "explanation": "Suspense attend les appels setup asynchrones et les composants asynchrones. Pendant leur attente, il rend le slot de secours.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 138,
    "type": "theoretical",
    "question": "Comment fournir un argument à une directive personnalisée ?",
    "options": [
      "Après un point, comme modificateur",
      "À l'intérieur de la valeur de liaison",
      "Après deux-points, comme argument de la directive",
      "Comme prop sur le composant"
    ],
    "correctIndex": 2,
    "explanation": "Le texte après deux-points est transmis comme binding.arg, tandis qu'un point introduit une entrée dans binding.modifiers. L'expression devient binding.value.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 139,
    "type": "theoretical",
    "question": "Comment les hooks de cycle de vie d'un mixin fusionnent-ils avec ceux du composant ?",
    "options": [
      "Les hooks du composant remplacent ceux du mixin",
      "Seuls les hooks du mixin s'exécutent",
      "Vue lève une erreur",
      "Les deux s'exécutent, les hooks du mixin avant ceux du composant"
    ],
    "correctIndex": 3,
    "explanation": "Les hooks de cycle de vie sont fusionnés dans un tableau plutôt qu'écrasés. Les hooks du mixin sont appelés avant les hooks du composant du même type.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 140,
    "type": "theoretical",
    "question": "Pourquoi l'option data d'un composant doit-elle être une fonction ?",
    "options": [
      "Pour que Vue la convertisse en valeur calculée",
      "Pour que chaque instance de composant obtienne des données indépendantes",
      "Parce que le SSR l'exige",
      "Parce que le compilateur de templates l'exige"
    ],
    "correctIndex": 1,
    "explanation": "Appeler la fonction pour chaque instance empêche toutes les instances de partager le même objet. Cela garde l'état du composant indépendant.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 141,
    "type": "theoretical",
    "question": "Quel hook de la Composition API s'exécute après le rendu initial ?",
    "options": [
      "onMounted",
      "onBeforeMount",
      "onUpdated",
      "onUnmounted"
    ],
    "correctIndex": 0,
    "explanation": "onMounted se déclenche après le montage du composant dans le DOM. onUpdated ne se déclenche qu'après une mise à jour réactive ultérieure.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 142,
    "type": "theoretical",
    "question": "Comment lire les paramètres de route dans un composant Vue Router ?",
    "options": [
      "$refs.params",
      "data().params",
      "useRoute().params",
      "props.params"
    ],
    "correctIndex": 2,
    "explanation": "Le composable useRoute retourne l'objet de la route actuelle dont la propriété params contient les valeurs des segments dynamiques.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 143,
    "type": "theoretical",
    "question": "Comment Pinia représente-t-il un store ?",
    "options": [
      "Un objet simple non réactif",
      "Un état réactif avec des getters et des actions",
      "Un registre CSS global",
      "Une variable locale à un seul composant"
    ],
    "correctIndex": 1,
    "explanation": "Un store Pinia contient un état réactif ainsi que des getters et des actions. Il peut être partagé entre composants sans prop drilling.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 144,
    "type": "theoretical",
    "question": "Comment limiter le scope des styles à un seul SFC ?",
    "options": [
      "En utilisant un attribut global",
      "En utilisant module=\"true\"",
      "Aucun attribut spécial n'est nécessaire",
      "En ajoutant l'attribut scoped à la balise style"
    ],
    "correctIndex": 3,
    "explanation": "Une balise style avec scoped est compilée de sorte que ses sélecteurs n'affectent que les éléments de ce composant. PostCSS effectue la réécriture des attributs.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 145,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de serveur de développement est associée à Vite ?",
    "options": [
      "Le remplacement de module à chaud (HMR)",
      "Le rechargement complet de la page à chaque changement",
      "Aucune prise en charge des modules ES",
      "Le bundling uniquement pour la production"
    ],
    "correctIndex": 0,
    "explanation": "Vite sert des modules ES natifs et fournit le remplacement de module à chaud pendant le développement. Les modules sont mis à jour sans rechargement complet de la page.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 146,
    "type": "theoretical",
    "question": "Que fait l'hydratation dans le rendu côté serveur ?",
    "options": [
      "Elle supprime le HTML serveur et rend tout depuis le début",
      "Elle compile le CSS côté client",
      "Elle attache l'interactivité côté client au balisage rendu côté serveur",
      "Elle met les réponses d'API en cache"
    ],
    "correctIndex": 2,
    "explanation": "L'hydratation permet à Vue de prendre le contrôle du DOM existant rendu côté serveur et de le rendre interactif. Elle évite de recréer le même balisage côté client.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 147,
    "type": "theoretical",
    "question": "Que fait mount de Vue Test Utils ?",
    "options": [
      "Déployer l'application sur un serveur",
      "Monter un composant de façon isolée pour les tests",
      "Construire des feuilles de style",
      "Enregistrer des routes"
    ],
    "correctIndex": 1,
    "explanation": "mount rend un composant sur un élément DOM détaché afin que les tests puissent vérifier sa sortie et simuler des interactions.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 148,
    "type": "theoretical",
    "question": "Que peut inspecter Vue Devtools ?",
    "options": [
      "Les assets de production minifiés",
      "Uniquement les templates SFC compilés",
      "La configuration d'hébergement de l'application",
      "L'arbre des composants et l'état réactif"
    ],
    "correctIndex": 3,
    "explanation": "Vue Devtools affiche la hiérarchie des composants, les props et l'état réactif, et permet d'inspecter les événements et les timelines.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 149,
    "type": "theoretical",
    "question": "Qu'est-ce que Nuxt ?",
    "options": [
      "Un méta-framework Vue avec routage basé sur les fichiers et SSR",
      "Uniquement un outil de build",
      "Une bibliothèque de gestion d'état",
      "Un framework utilitaire CSS"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt s'appuie sur Vue avec un routage basé sur les fichiers, le rendu côté serveur et une structure de projet par conventions.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 150,
    "type": "theoretical",
    "question": "Que suit shallowRef pour la réactivité ?",
    "options": [
      "Les mutations profondes d'objets imbriqués",
      "Les changements de classes CSS",
      "Rien du tout",
      "Uniquement l'assignation à .value"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef ne réagit que lorsque son .value est remplacé. Muter une propriété imbriquée de l'objet stocké ne déclenche pas de mises à jour.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 151,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>\n```",
    "options": [
      "Visible",
      "Hidden",
      "Visible et Hidden tous les deux",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le ref show vaut false, donc v-if supprime son paragraphe. La branche v-else affiche Hidden.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 152,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>\n```",
    "options": [
      "0a1b",
      "1a2b",
      "ab",
      "0b1a"
    ],
    "correctIndex": 0,
    "explanation": "v-for fournit des index commençant à zéro. Le modèle affiche chaque index suivi de son élément, ce qui donne 0a1b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 153,
    "type": "practical",
    "question": "Après que l'utilisateur a saisi hi dans le champ, qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "[object Object]",
      "undefined",
      "chaîne vide",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "v-model écrit chaque événement de saisie dans le ref text. Les modèles déballent le ref, donc le paragraphe affiche hi.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 154,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après un clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>\n```",
    "options": [
      "0",
      "2",
      "1",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire en ligne se compile en un incrément de n.value. Après un clic, la valeur déballée dans le modèle vaut 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 155,
    "type": "practical",
    "question": "Quelle classe figure sur la div ?\n\n```\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>\n```",
    "options": [
      "active",
      "error",
      "active error",
      "aucune classe"
    ],
    "correctIndex": 0,
    "explanation": "La syntaxe objet inclut les clés dont la valeur est truthy. Seul active est vrai, donc la div reçoit la classe active.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 156,
    "type": "practical",
    "question": "Quel est le style en ligne ?\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
    "options": [
      "color: red",
      "color: blue",
      "aucune couleur",
      "invalide"
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe tableau pour les styles fusionne les objets de gauche à droite. La valeur blue, plus tardive, écrase red pour la propriété color.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 157,
    "type": "practical",
    "question": "Avec les cases à cocher A et C cochées, que contient picked ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>\n```",
    "options": [
      "true",
      "\"A\"",
      "[\"A\", \"C\"]",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Un tableau lié avec v-model collecte la valeur de chaque case cochée. Cocher A et C produit le tableau de ces deux chaînes.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 158,
    "type": "practical",
    "question": "Où le span apparaît-il dans le DOM ?\n\n```\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>\n```",
    "options": [
      "dans la racine du composant",
      "nulle part tant qu'on ne clique pas",
      "dans un commentaire de modèle",
      "comme enfant de body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport rend ses enfants dans la cible sélectionnée par to. Ici, le span devient un enfant de l'élément body.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 159,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché pendant la résolution du composant enfant asynchrone ?\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
    "options": [
      "Le contenu de Async",
      "Loading",
      "Rien",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Suspense rend le slot fallback pendant que le composant asynchrone est en attente. Le composant chargé le remplace après sa résolution.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 160,
    "type": "practical",
    "question": "Quand show passe à false, qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>\n```",
    "options": [
      "deactivated",
      "unmounted",
      "updated",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive retire l'enfant de la vue mais met son instance en cache. Cela déclenche onDeactivated plutôt que onUnmounted.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 161,
    "type": "practical",
    "question": "Pendant une transition de sortie, quelle classe est appliquée pendant toute la durée de la sortie ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>\n```",
    "options": [
      "v-leave-from",
      "v-enter-active",
      "v-leave-active",
      "v-leave-to"
    ],
    "correctIndex": 2,
    "explanation": "v-leave-active reste sur l'élément pendant toute la phase de sortie. v-leave-from est l'état initial et v-leave-to l'état final.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 162,
    "type": "practical",
    "question": "Qu'est-ce que la directive journalise au montage ?\n\n```\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>\n```",
    "options": [
      "DIV",
      "undefined",
      "Une erreur",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "Le nom local de la directive vFocus correspond à v-focus. Son hook mounted reçoit l'élément input, dont le tagName vaut INPUT.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 163,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après un clic ?\n\n```\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>\n```",
    "options": [
      "1",
      "2",
      "0",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La méthode de l'Options API incrémente this.n à 2. Le modèle lit les données réactives mises à jour et affiche 2.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 164,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>\n```",
    "options": [
      "2",
      "1",
      "undefined",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les données du mixin et du composant sont fusionnées. Pour la même clé, la valeur des données du composant l'emporte.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 165,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après un clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>\n```",
    "options": [
      "1",
      "0",
      "2",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "Le gestionnaire incrémente count.value dans le script. Le modèle déballe le ref et affiche la valeur résultante 2.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 166,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>\n```",
    "options": [
      "3",
      "6",
      "5",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le getter computed lit n.value comme 3 et retourne 6. Les modèles déballent le ref computed lors de son rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 167,
    "type": "practical",
    "question": "Combien de fois le callback journalise-t-il ?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "Une fois, avec 0",
      "Une fois, avec 2",
      "Trois fois",
      "Deux fois, avec 1 puis 2"
    ],
    "correctIndex": 3,
    "explanation": "Un watcher est paresseux par défaut, donc la valeur initiale n'est pas journalisée. Deux affectations synchrones produisent des callbacks avec 1 puis 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 168,
    "type": "practical",
    "question": "Avec <Child title=\"Hi\" />, qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>\n```",
    "options": [
      "Hi",
      "title",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "Le parent passe Hi comme prop title. Lire props.title dans le modèle affiche cette chaîne.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 169,
    "type": "practical",
    "question": "Que reçoit l'écouteur parent ?\n\n```\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />\n```",
    "options": [
      "Rien",
      "Un objet événement",
      "7",
      "L'instance du composant"
    ],
    "correctIndex": 2,
    "explanation": "emit transmet chaque argument suivant le nom de l'événement à l'écouteur. Le gestionnaire parent reçoit donc le nombre 7.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 170,
    "type": "practical",
    "question": "Sans contenu de slot fourni par le parent, qu'affiche l'enfant ?\n\n```\n<script setup>\n</script>\n<template><slot>Default</slot></template>\n```",
    "options": [
      "slot",
      "Default",
      "chaîne vide",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le texte à l'intérieur d'un élément slot est le contenu de secours. Il n'est affiché que lorsque le parent ne fournit aucun contenu de slot correspondant.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 171,
    "type": "practical",
    "question": "Qu'affiche Child ?\n\n```\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>\n```",
    "options": [
      "msg",
      "undefined",
      "Une erreur",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "Le setup parent fournit hi sous la clé msg. L'enfant descendant Child injecte cette clé et l'affiche dans un paragraphe.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 172,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>\n```",
    "options": [
      "5",
      "0",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le composable retourne un ref initialisé à 5. Le modèle déballe ce ref et affiche 5.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 173,
    "type": "practical",
    "question": "Après la déstructuration et l'incrément, qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>\n```",
    "options": [
      "1 / 1",
      "2 / 1",
      "2 / 2",
      "1 / 2"
    ],
    "correctIndex": 2,
    "explanation": "toRefs maintient le n déstructuré lié à state. Incrémenter n.value met aussi à jour state.n, donc les deux affichent 2.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 174,
    "type": "practical",
    "question": "Que se passe-t-il lorsque state.n reçoit la valeur 2 ?\n\n```\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>\n```",
    "options": [
      "2",
      "1 avec un avertissement Vue",
      "1 sans avertissement",
      "Une exception est levée"
    ],
    "correctIndex": 1,
    "explanation": "readonly retourne un proxy qui rejette les écritures. En développement, Vue avertit et la valeur reste à 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 175,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé initialement ?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>\n```",
    "options": [
      "undefined",
      "Rien tant que n ne change pas",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect s'exécute immédiatement et suit n pendant cette exécution. Le premier journal est donc 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 176,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>\n```",
    "options": [
      "1 puis tick",
      "tick puis 1",
      "0 puis tick",
      "tick uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le journal synchrone lit la valeur mise à jour du ref, 1. Le callback nextTick s'exécute après l'application des mises à jour du DOM et journalise tick.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 177,
    "type": "practical",
    "question": "Quel style en ligne est affiché ?\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>\n```",
    "options": [
      "visibility: hidden",
      "aucun style",
      "display: none",
      "l'élément est supprimé"
    ],
    "correctIndex": 2,
    "explanation": "v-show rend toujours l'élément et bascule son style display. Une valeur falsy produit display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 178,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après l'inversion du tableau ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>\n```",
    "options": [
      "ab",
      "ba",
      "aa",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "reverse mute le tableau contenu dans le ref avant le rendu. v-for parcourt l'ordre actuel et affiche ba.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 179,
    "type": "practical",
    "question": "Quelle est la valeur de n après la saisie de 3 ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>\n```",
    "options": [
      "\"3\" (chaîne)",
      "NaN",
      "0",
      "3 (nombre)"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur number convertit la chaîne saisie en nombre lorsqu'elle peut être analysée. Le ref contient le nombre 3.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 180,
    "type": "practical",
    "question": "Que se passe-t-il au clic ?\n\n```\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>\n```",
    "options": [
      "La navigation est empêchée et go journalise",
      "La navigation a lieu et go journalise",
      "Rien ne se passe",
      "Une erreur est levée"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur .prevent appelle preventDefault sur l'événement de clic. Le gestionnaire s'exécute toujours et journalise go.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 181,
    "type": "practical",
    "question": "Quelles classes sont appliquées ?\n\n```\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>\n```",
    "options": [
      "base",
      "active",
      "base active",
      "aucune"
    ],
    "correctIndex": 2,
    "explanation": "La syntaxe tableau combine une chaîne et un objet. La chaîne base et la clé active truthy de l'objet sont toutes deux appliquées.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 182,
    "type": "practical",
    "question": "Où le span s'affiche-t-il lorsque disabled vaut true ?\n\n```\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>\n```",
    "options": [
      "Dans body",
      "À l'emplacement d'origine du Teleport",
      "Nulle part",
      "Dans le head"
    ],
    "correctIndex": 1,
    "explanation": "Un Teleport désactivé laisse son contenu à l'emplacement d'origine dans l'arbre du composant au lieu de le déplacer vers la cible.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 183,
    "type": "practical",
    "question": "Après la résolution du composant asynchrone, qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>\n```",
    "options": [
      "Loading",
      "Une erreur",
      "Rien",
      "Le contenu de Page"
    ],
    "correctIndex": 3,
    "explanation": "Suspense affiche le fallback uniquement pendant l'attente. Une fois le composant importé chargé, le slot par défaut affiche son contenu.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 184,
    "type": "practical",
    "question": "Quel enfant est mis en cache ?\n\n```\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>\n```",
    "options": [
      "Alpha uniquement",
      "Beta uniquement",
      "Les deux",
      "Aucun"
    ],
    "correctIndex": 0,
    "explanation": "include correspond à l'option name du composant. Seul Alpha correspond, donc seule son instance est mise en cache par KeepAlive.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 185,
    "type": "practical",
    "question": "Quels éléments reçoivent les classes de transition de liste ?\n\n```\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>\n```",
    "options": [
      "ul",
      "body",
      "chaque li",
      "aucun élément"
    ],
    "correctIndex": 2,
    "explanation": "TransitionGroup applique les classes de transition à ses enfants, et non à l'élément wrapper. Ici, chaque li est une cible de transition.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 186,
    "type": "practical",
    "question": "Après que n devient 1, qu'est-ce que la directive journalise ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
    "options": [
      "0",
      "1",
      "Rien",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Les expressions du modèle déballent les refs, donc binding.value est le nombre 1. Le hook updated s'exécute après le changement réactif.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 187,
    "type": "practical",
    "question": "Quelle méthode s'exécute ?\n\n```\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>\n```",
    "options": [
      "mixin",
      "Les deux concaténées",
      "Une erreur",
      "component"
    ],
    "correctIndex": 3,
    "explanation": "Les méthodes portant le même nom sont fusionnées et l'implémentation du composant l'emporte. Le modèle appelle la version du composant.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 188,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>\n```",
    "options": [
      "4",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Le getter computed lit this.n comme 2 et retourne 4. Les modèles affichent directement la valeur computed.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 189,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>\n```",
    "options": [
      "Rien",
      "2",
      "1",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "L'option immediate invoque immédiatement le watcher avec la valeur actuelle. Il journalise donc 1.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "composition-api",
      "watchers"
    ]
  },
  {
    "id": 190,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>\n```",
    "options": [
      "Pass",
      "Fail",
      "Les deux",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "La condition score > 0 est fausse. v-if ignore son paragraphe et le v-else suivant affiche Fail.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 191,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>\n```",
    "options": [
      "1=a",
      "a",
      "1",
      "a=1"
    ],
    "correctIndex": 3,
    "explanation": "Lors de l'itération sur un objet, v-for fournit d'abord la valeur puis la clé. Le modèle affiche a=1.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 192,
    "type": "practical",
    "question": "Quand le texte se met-il à jour dans ce modèle ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "Au changement ou à la perte de focus",
      "À chaque frappe",
      "Jamais",
      "Uniquement à l'envoi"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur lazy fait écouter à v-model l'événement change plutôt que input. Le paragraphe se met à jour lorsque le champ perd le focus.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 193,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après un clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>\n```",
    "options": [
      "0",
      "undefined",
      "1",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "La fonction fléchée en ligne est un gestionnaire valide et incrémente le ref déballé. La valeur affichée devient 1.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 194,
    "type": "practical",
    "question": "Quel est le style en ligne ?\n\n```\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>\n```",
    "options": [
      "font-size: 10",
      "font-size: 10px",
      "fontSize: 10px",
      "invalide"
    ],
    "correctIndex": 1,
    "explanation": "L'expression construit la chaîne 10px. Vue normalise la clé camelCase en propriété CSS font-size.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 195,
    "type": "practical",
    "question": "Quelle directive retire son élément du DOM ?\n\n```\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>\n```",
    "options": [
      "v-show uniquement",
      "les deux",
      "aucune",
      "v-if uniquement"
    ],
    "correctIndex": 3,
    "explanation": "Un v-if falsy empêche la création du paragraphe. v-show conserve son paragraphe et le masque avec display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 196,
    "type": "practical",
    "question": "Lorsque view change, que devient le composant précédent ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>\n```",
    "options": [
      "Les instances sont mises en cache et réutilisées",
      "Les instances sont détruites au changement",
      "Un avertissement est levé",
      "Un seul rendu se produit"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive met chaque instance de composant dynamique en cache au lieu de la démonter. Revenir en arrière restaure son état précédent.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 197,
    "type": "practical",
    "question": "Quelle classe est utilisée pour la révélation initiale avec appear ?\n\n```\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>\n```",
    "options": [
      "v-appear-from",
      "v-show-from",
      "v-enter-from",
      "Aucune classe"
    ],
    "correctIndex": 2,
    "explanation": "L'attribut appear applique les classes d'entrée normales lors du montage initial. La classe de départ est donc v-enter-from.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 198,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé au montage ?\n\n```\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>\n```",
    "options": [
      "color",
      "red",
      "undefined",
      "Une erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le texte après les deux-points est transmis comme binding.arg. Ici, il s'agit de la chaîne red.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 199,
    "type": "practical",
    "question": "Quels hooks journalisent pendant le montage ?\n\n```\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>\n```",
    "options": [
      "before uniquement",
      "mounted uniquement",
      "Rien",
      "before puis mounted"
    ],
    "correctIndex": 3,
    "explanation": "onBeforeMount s'exécute juste avant l'insertion initiale dans le DOM, suivi de onMounted après l'insertion. Les deux journalisent dans cet ordre.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 200,
    "type": "practical",
    "question": "Quel hook journalise en premier ?\n\n```\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>\n```",
    "options": [
      "mixin",
      "component",
      "Aucun",
      "Les deux en même temps"
    ],
    "correctIndex": 0,
    "explanation": "Les hooks de cycle de vie des mixins sont fusionnés avant les hooks propres du composant. Le hook mounted du mixin journalise donc en premier.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 201,
    "type": "theoretical",
    "question": "Que fait <script setup> pour les liaisons de niveau supérieur dans un composant monofichier ?",
    "options": [
      "Il les enregistre comme propriétés globales sur l'application",
      "Il convertit chaque liaison en une propriété CSS personnalisée",
      "Il les rend disponibles directement dans le modèle du composant",
      "Il les empêche d'être utilisées dans le modèle"
    ],
    "correctIndex": 2,
    "explanation": "Les liaisons déclarées au niveau supérieur de <script setup> sont exposées au modèle sans avoir à être retournées. Elles sont limitées au composant, et non globales.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 202,
    "type": "theoretical",
    "question": "Quelle affirmation distingue correctement ref de reactive ?",
    "options": [
      "ref encapsule une valeur dans un objet avec .value, tandis que reactive retourne un proxy d'un objet",
      "reactive ne fonctionne qu'avec des valeurs primitives",
      "ref ne peut pas contenir d'objets",
      "Ce sont des alias ayant un comportement identique"
    ],
    "correctIndex": 0,
    "explanation": "ref accepte toute valeur et l'expose via une propriété .value. reactive convertit un objet en proxy réactif et ne l'encapsule pas.",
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
    "question": "Pourquoi un ref créé dans la logique du script doit-il être accédé avec .value ?",
    "options": [
      "Parce que les refs sont en lecture seule en dehors des modèles",
      "Parce que l'objet ref stocke la valeur interne sur sa propriété value",
      "Parce que .value déclenche une requête réseau",
      "Parce que Vue renomme toutes les variables se terminant par Ref"
    ],
    "correctIndex": 1,
    "explanation": "Un ref est un objet wrapper dont la propriété value contient les données suivies. Les modèles et les objets réactifs déballent automatiquement les refs, mais pas le code script classique.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 204,
    "type": "theoretical",
    "question": "Comment reactive implémente-t-il la réactivité pour un objet ?",
    "options": [
      "En copiant l'objet à chaque rendu",
      "En utilisant Object.defineProperty sur chaque primitive",
      "En sérialisant l'objet en JSON",
      "En retournant un proxy ES qui intercepte les lectures et les écritures"
    ],
    "correctIndex": 3,
    "explanation": "reactive retourne un Proxy ES qui suit l'accès aux propriétés et déclenche des effets lors des mutations. Vue 3 n'utilise pas Object.defineProperty pour les objets réactifs.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 205,
    "type": "theoretical",
    "question": "Qu'est-ce qui rend les propriétés computed efficaces dans Vue 3 ?",
    "options": [
      "Elles se réexécutent à chaque rendu du composant",
      "Elles mettent leur résultat en cache et ne se recalculent que lorsque les dépendances changent",
      "Elles contournent entièrement le système de réactivité",
      "Elles retournent toujours une Promise"
    ],
    "correctIndex": 1,
    "explanation": "Les getters computed sont mis en cache selon leurs dépendances réactives. Des lectures répétées retournent la valeur en cache jusqu'à ce qu'une de ces dépendances change.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 206,
    "type": "theoretical",
    "question": "Quelle affirmation sur watchEffect est correcte ?",
    "options": [
      "Il ne s'exécute que lorsqu'il est explicitement arrêté",
      "Il requiert un argument source comme watch",
      "Il s'exécute immédiatement et suit les dépendances accédées pendant l'exécution",
      "Il ne suit jamais les lectures de propriétés imbriquées"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect exécute son callback immédiatement et suit toute dépendance réactive lue de manière synchrone pendant cette exécution. Il se réexécute dès que ces dépendances changent.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 207,
    "type": "theoretical",
    "question": "Qu'est-ce qui est nécessaire pour que watch réagisse à une mutation profonde à l'intérieur d'un objet réactif ?",
    "options": [
      "L'option deep: true sur le watcher",
      "L'option immediate: true",
      "Un appel à nextTick avant la mutation",
      "Rien, car watch est toujours profond par défaut"
    ],
    "correctIndex": 0,
    "explanation": "Une source de watch est superficielle par défaut. Définir deep: true permet au watcher de parcourir les valeurs imbriquées et de se déclencher sur les mutations internes.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 208,
    "type": "theoretical",
    "question": "Quel problème toRefs résout-il lors de la déstructuration d'un objet réactif ?",
    "options": [
      "Il rend l'objet en lecture seule",
      "Il convertit les tableaux en objets simples",
      "Il ignore tout le suivi de dépendances",
      "Il préserve la réactivité en convertissant chaque propriété en ref"
    ],
    "correctIndex": 3,
    "explanation": "Déstructurer un objet réactif copierait des valeurs brutes et romprait le lien avec la source. toRefs retourne des refs qui restent synchronisées avec les propriétés d'origine.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 209,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque du code tente d'affecter une propriété d'un proxy readonly ?",
    "options": [
      "La valeur est stockée dans une copie cachée",
      "Vue journalise un avertissement et la valeur d'origine reste inchangée",
      "Le proxy redevient réactif",
      "L'affectation est convertie en un événement émis"
    ],
    "correctIndex": 1,
    "explanation": "readonly retourne un proxy qui bloque les mutations. Les tentatives d'écriture produisent un avertissement en développement et laissent la valeur sous-jacente intacte.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 210,
    "type": "theoretical",
    "question": "Quand le hook onMounted s'exécute-t-il ?",
    "options": [
      "Avant la création de l'instance du composant",
      "Chaque fois qu'une dépendance réactive change",
      "Après que le composant a été monté dans le DOM",
      "Uniquement lorsque le composant est détruit"
    ],
    "correctIndex": 2,
    "explanation": "onMounted s'exécute une fois après le rendu initial et l'insertion dans le DOM. C'est l'endroit approprié pour accéder au DOM et effectuer une configuration impérative.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 211,
    "type": "theoretical",
    "question": "Qu'est-ce qui est requis avant qu'un composant défini localement puisse être utilisé dans un modèle avec l'Options API ?",
    "options": [
      "Il doit être enregistré localement ou globalement",
      "Il doit être encapsulé dans Teleport",
      "Il doit exporter un store",
      "Il doit définir un slot"
    ],
    "correctIndex": 0,
    "explanation": "Avec l'Options API, les composants doivent figurer dans l'option components ou être enregistrés globalement. Script setup gère automatiquement l'enregistrement local via les imports.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "options-api"
    ]
  },
  {
    "id": 212,
    "type": "theoretical",
    "question": "Quelle macro du compilateur déclare les props acceptées dans <script setup> ?",
    "options": [
      "defineExpose",
      "defineEmits",
      "defineSlots uniquement",
      "defineProps"
    ],
    "correctIndex": 3,
    "explanation": "defineProps déclare une interface de props de composant et n'est disponible que dans <script setup>. Il ne nécessite aucun import et est compilé puis supprimé.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 213,
    "type": "theoretical",
    "question": "Que retourne defineEmits dans <script setup> ?",
    "options": [
      "Un objet props réactif",
      "Une fonction emit qui déclenche les événements déclarés",
      "L'instance du composant",
      "Un moteur de rendu de slots"
    ],
    "correctIndex": 1,
    "explanation": "defineEmits retourne la fonction emit utilisée pour déclencher les événements déclarés. Déclarer les événements permet à Vue de valider les payloads et de documenter l'interface du composant.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 214,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un slot scopé dans Vue 3 ?",
    "options": [
      "Un slot rendu uniquement côté serveur",
      "Un slot qui expose les données de l'enfant au parent via des props de slot",
      "Un slot auquel du CSS est appliqué uniquement pour ce slot",
      "Un slot qui ne peut être utilisé qu'une seule fois"
    ],
    "correctIndex": 1,
    "explanation": "Les slots scopés transmettent des données de l'enfant au parent via des props de slot, ce qui permet au parent de personnaliser le rendu avec les valeurs fournies par l'enfant.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 215,
    "type": "theoretical",
    "question": "Quel est le but principal de provide et inject ?",
    "options": [
      "Passer des données en profondeur sans les faire transiter par chaque prop intermédiaire",
      "Créer des variables CSS globales",
      "Enregistrer des éléments personnalisés",
      "Remplacer tous les événements de composant"
    ],
    "correctIndex": 0,
    "explanation": "Un ancêtre fournit une valeur et tout descendant peut l'injecter, ce qui évite le prop drilling à travers les composants intermédiaires.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 216,
    "type": "theoretical",
    "question": "Quelle affirmation décrit le mieux un composable Vue ?",
    "options": [
      "Un plugin de build qui compile les modèles",
      "Un utilitaire CSS pour composer des classes",
      "Une fonction réutilisable qui utilise la Composition API pour encapsuler une logique avec état",
      "Un type spécial de composant global"
    ],
    "correctIndex": 2,
    "explanation": "Les composables sont des fonctions qui regroupent état réactif, valeurs computed et watchers pour les réutiliser entre plusieurs composants.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "composition-api"
    ]
  },
  {
    "id": 217,
    "type": "theoretical",
    "question": "Quelle paire prop et événement v-model utilise-t-il par défaut sur un composant personnalisé ?",
    "options": [
      "value et input",
      "model et change",
      "vmodel et update",
      "modelValue et update:modelValue"
    ],
    "correctIndex": 3,
    "explanation": "Sur les composants, v-model passe une prop modelValue et écoute update:modelValue. Cette correspondance peut être personnalisée avec des arguments et des modificateurs.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "components"
    ]
  },
  {
    "id": 218,
    "type": "theoretical",
    "question": "En quoi v-if et v-show diffèrent-ils dans leur comportement de rendu ?",
    "options": [
      "v-if crée l'élément sous condition, tandis que v-show le rend toujours et bascule display",
      "v-show détruit l'élément lorsqu'il est faux",
      "v-if ne fait que basculer une classe CSS",
      "Les deux sont des alias identiques"
    ],
    "correctIndex": 0,
    "explanation": "v-if est paresseux et ne crée le nœud que lorsqu'il est truthy. v-show conserve le nœud dans le DOM et modifie sa propriété CSS display.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 219,
    "type": "theoretical",
    "question": "Pourquoi chaque élément de v-for devrait-il avoir une clé unique stable ?",
    "options": [
      "Elle est requise pour que la liste s'affiche",
      "Elle permet à Vue d'identifier et de réutiliser les nœuds lors d'un réordonnancement",
      "Elle trie la liste automatiquement",
      "Elle définit l'id CSS de chaque élément"
    ],
    "correctIndex": 1,
    "explanation": "Les clés donnent à Vue une identité stable par nœud afin qu'il puisse réutiliser, déplacer ou supprimer correctement les éléments lorsque la liste change.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 220,
    "type": "theoretical",
    "question": "Quel modificateur d'événement arrête la propagation de l'événement ?",
    "options": [
      ".prevent",
      ".self",
      ".stop",
      ".passive"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur .stop appelle stopPropagation sur l'événement. Le modificateur .prevent appelle plutôt preventDefault.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 221,
    "type": "theoretical",
    "question": "Dans la syntaxe objet pour les classes de Vue 3, quand un nom de classe est-il inclus ?",
    "options": [
      "Uniquement lorsque la valeur est une chaîne non vide",
      "Uniquement dans les styles scopés",
      "Toujours, car les clés sont les noms de classes",
      "Lorsque la valeur associée est truthy"
    ],
    "correctIndex": 3,
    "explanation": "Chaque clé est un nom de classe et chaque valeur est convertie en booléen. La classe n'est appliquée que lorsque la valeur est truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 222,
    "type": "theoretical",
    "question": "Que fait le modificateur .number sur v-model ?",
    "options": [
      "Il convertit la valeur saisie en nombre lorsque c'est possible",
      "Il limite la saisie aux caractères du pavé numérique",
      "Il arrondit la valeur à un entier",
      "Il convertit la valeur en chaîne"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur .number applique une conversion numérique à la valeur liée. Si le résultat ne peut pas être analysé comme un nombre, la chaîne d'origine est conservée.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 223,
    "type": "theoretical",
    "question": "Quelle directive intégrée sert à lier dynamiquement un attribut HTML ?",
    "options": [
      "v-on",
      "v-bind",
      "v-text",
      "v-slot"
    ],
    "correctIndex": 1,
    "explanation": "v-bind lie une expression à un attribut et a pour forme abrégée :. v-on lie des écouteurs d'événements.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 224,
    "type": "theoretical",
    "question": "Où l'interpolation mustache {{ value }} peut-elle être utilisée dans un modèle Vue ?",
    "options": [
      "Directement dans les valeurs d'attributs HTML",
      "Uniquement dans les balises script",
      "Dans le contenu textuel des éléments",
      "Uniquement dans les commentaires"
    ],
    "correctIndex": 2,
    "explanation": "La syntaxe mustache interpole du texte dans le contenu des éléments. Les attributs doivent utiliser v-bind plutôt que l'interpolation mustache.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 225,
    "type": "theoretical",
    "question": "Que fait le composant Teleport ?",
    "options": [
      "Il déplace une instance de composant vers une autre application Vue",
      "Il duplique ses enfants dans chaque route",
      "Il rend ses enfants dans un autre emplacement du DOM tout en conservant la propriété logique",
      "Il convertit ses enfants en chaîne"
    ],
    "correctIndex": 2,
    "explanation": "Teleport insère son contenu dans un autre conteneur du DOM, souvent body pour les modales. Le contenu rendu appartient toujours à l'arbre du composant d'origine.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 226,
    "type": "theoretical",
    "question": "Qu'affiche Suspense pendant que son arbre de dépendances asynchrones est en attente ?",
    "options": [
      "Le contenu du slot fallback",
      "Un nœud commentaire vide",
      "La route précédente",
      "Une page d'erreur"
    ],
    "correctIndex": 0,
    "explanation": "Suspense affiche le slot fallback pendant que les composants asynchrones ou les setups asynchrones sont non résolus, puis bascule vers le contenu par défaut.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 227,
    "type": "theoretical",
    "question": "Que fait KeepAlive pour un composant dynamique encapsulé ?",
    "options": [
      "Il empêche le composant de jamais se mettre à jour",
      "Il convertit le composant en une chaîne statique",
      "Il met en cache les instances de composant inactives au lieu de les détruire",
      "Il rend simultanément tous les composants en cache"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive met les instances de composant en cache lorsqu'on passe à une autre, en préservant l'état. Les hooks activated et deactivated signalent ces transitions.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 228,
    "type": "theoretical",
    "question": "Quelle paire de classes est appliquée lorsqu'un élément Transition entre ?",
    "options": [
      "v-show et v-hide",
      "v-enter-from et v-enter-to (avec v-enter-active)",
      "v-if et v-else",
      "v-active et v-done"
    ],
    "correctIndex": 1,
    "explanation": "Les transitions appliquent v-enter-from avant l'insertion, v-enter-to après l'insertion, et conservent v-enter-active pendant toute la phase.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 229,
    "type": "theoretical",
    "question": "Quel hook d'une directive personnalisée s'exécute immédiatement après l'insertion de l'élément dans le DOM ?",
    "options": [
      "created",
      "beforeUpdate",
      "unmounted",
      "mounted"
    ],
    "correctIndex": 3,
    "explanation": "Le hook mounted s'exécute après l'insertion de l'élément lié. Le hook created s'exécute avant l'application des attributs et des écouteurs.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 230,
    "type": "theoretical",
    "question": "Comment les mixins se combinent-ils avec un composant dans Vue 3 ?",
    "options": [
      "Leurs options sont fusionnées dans les options du composant",
      "Ils remplacent le modèle du composant",
      "Ils créent une application Vue distincte",
      "Ils désactivent la réactivité"
    ],
    "correctIndex": 0,
    "explanation": "Les mixins fusionnent leurs options avec celles du composant, les valeurs du composant l'emportant dans la plupart des cas. Les composables sont désormais préférés pour la réutilisation.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 231,
    "type": "theoretical",
    "question": "Quelle affirmation oppose l'Options API à la Composition API ?",
    "options": [
      "L'Options API ne peut pas définir de propriétés computed",
      "La Composition API requiert des mixins pour chaque composant",
      "L'Options API regroupe le code par type d'option, tandis que la Composition API le regroupe par fonction logique",
      "La Composition API n'est disponible que dans Nuxt"
    ],
    "correctIndex": 2,
    "explanation": "L'Options API organise le code en sections data, methods et computed. La Composition API maintient la logique liée ensemble dans setup ou script setup.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 232,
    "type": "theoretical",
    "question": "Où la fonction setup est-elle appelée dans le cycle de vie du composant ?",
    "options": [
      "Après le démontage du composant",
      "Avant la création du composant, comme point d'entrée de la logique Composition API",
      "Après chaque mise à jour du DOM",
      "Uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "setup s'exécute avant que l'instance du composant ne soit entièrement créée et avant tout hook de cycle de vie. C'est l'endroit où déclarer l'état réactif et les fonctions.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 233,
    "type": "theoretical",
    "question": "Que garantit await nextTick() ?",
    "options": [
      "Il annule tous les watchers en attente",
      "Il force un rechargement complet de la page",
      "Il convertit un ref en objet réactif",
      "Il attend que Vue ait appliqué les mises à jour du DOM en attente"
    ],
    "correctIndex": 3,
    "explanation": "nextTick se résout une fois la file de mises à jour actuelle appliquée. Utilisez-le lorsque le code doit lire le DOM après avoir modifié un état réactif.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 234,
    "type": "theoretical",
    "question": "Comment les segments d'URL tels que /users/42 sont-ils habituellement lus dans Vue Router ?",
    "options": [
      "Via route.params depuis useRoute()",
      "Via les props du router-view uniquement",
      "Via window.location.hash uniquement",
      "Via un mixin global"
    ],
    "correctIndex": 0,
    "explanation": "Les segments dynamiques du chemin sont exposés sous route.params sur l'objet route réactif retourné par useRoute().",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 235,
    "type": "theoretical",
    "question": "Quel est le rôle d'un guard global beforeEach dans Vue Router ?",
    "options": [
      "Il enregistre les composants globalement",
      "Il rend du contenu de secours pendant le chargement des routes",
      "Il s'exécute avant chaque navigation pour permettre une redirection, une autorisation ou une annulation",
      "Il regroupe le routeur dans un seul fichier"
    ],
    "correctIndex": 2,
    "explanation": "Un guard beforeEach s'exécute avant chaque navigation et peut appeler next, retourner un emplacement de route, ou retourner false pour annuler la navigation.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 236,
    "type": "theoretical",
    "question": "Dans Pinia, où l'état mutable d'un store est-il défini ?",
    "options": [
      "Dans l'option actions",
      "Dans l'option state, sous forme de fonction retournant un objet",
      "Dans le tableau plugins",
      "Dans l'option components"
    ],
    "correctIndex": 1,
    "explanation": "Les stores Pinia déclarent l'état sous forme de fonction retournant l'objet initial. Les getters en dérivent des valeurs et les actions contiennent la logique de mutation.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 237,
    "type": "theoretical",
    "question": "Quel concept de Pinia est prévu pour les changements d'état asynchrones ou en plusieurs étapes ?",
    "options": [
      "Les getters",
      "Les plugins",
      "Les directives",
      "Les actions"
    ],
    "correctIndex": 3,
    "explanation": "Les actions Pinia peuvent être asynchrones et peuvent muter l'état directement. Les getters sont des valeurs dérivées mises en cache et doivent rester sans effets de bord.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 238,
    "type": "theoretical",
    "question": "Que peut inspecter Vue Devtools pour une application Vue 3 en cours d'exécution ?",
    "options": [
      "L'arbre des composants, l'état, les props et la chronologie des événements",
      "Uniquement le bundle CSS compilé",
      "Les processus du système d'exploitation du serveur",
      "Uniquement les requêtes réseau"
    ],
    "correctIndex": 0,
    "explanation": "Vue Devtools affiche la hiérarchie des composants, l'état réactif, les props, les événements émis et une chronologie. Il s'intègre aussi à Pinia et au Router.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 239,
    "type": "theoretical",
    "question": "Quel helper de Vue Test Utils monte un composant avec les composants enfants stubés par défaut ?",
    "options": [
      "renderToString",
      "createSSRApp",
      "shallowMount",
      "defineComponent"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount stube les composants enfants pour isoler le composant testé. mount rend l'arbre complet avec de vrais enfants.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "components"
    ]
  },
  {
    "id": 240,
    "type": "theoretical",
    "question": "Qu'est-ce que l'hydratation dans le rendu côté serveur ?",
    "options": [
      "Compresser la réponse HTML",
      "Attacher le comportement Vue côté client au HTML rendu côté serveur",
      "Convertir le CSS en styles en ligne",
      "Supprimer le balisage serveur avant le rendu"
    ],
    "correctIndex": 1,
    "explanation": "Après l'envoi du HTML par le serveur, le client crée une application SSR et hydrate le DOM existant au lieu de le reconstruire. Le balisage doit correspondre pour éviter les avertissements.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 241,
    "type": "theoretical",
    "question": "Comment Nuxt crée-t-il les routes à partir du répertoire pages ?",
    "options": [
      "Chaque route doit être déclarée dans main.js",
      "Les routes requièrent un fichier de configuration du routeur",
      "Les routes sont générées manuellement par des plugins Vite",
      "Chaque fichier sous pages correspond à un chemin d'URL par convention"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt utilise le routage basé sur les fichiers : pages/about.vue correspond à /about. Les dossiers imbriqués et les noms de fichiers entre crochets créent des routes imbriquées et dynamiques.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 242,
    "type": "theoretical",
    "question": "Que fournit Vite pendant le développement pour les composants monofichiers Vue ?",
    "options": [
      "Le remplacement de modules à chaud avec des mises à jour rapides des modules",
      "Des migrations de base de données automatiques",
      "Une base de données relationnelle intégrée",
      "Une compilation vers un seul fichier HTML uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le serveur de développement Vite sert les modules nativement et applique des mises à jour à chaud lorsque les fichiers changent. L'état des composants est souvent préservé grâce au HMR.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 243,
    "type": "theoretical",
    "question": "Que fait markRaw sur un objet ?",
    "options": [
      "Il convertit l'objet en ref computed",
      "Il rend chaque propriété en lecture seule",
      "Il exclut l'objet de la conversion en réactivité basée sur les proxies",
      "Il clone profondément l'objet à chaque accès"
    ],
    "correctIndex": 2,
    "explanation": "markRaw marque un objet afin que reactive ne le convertisse pas en proxy. C'est utile pour les instances de classes tierces et les grandes données immuables.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 244,
    "type": "theoretical",
    "question": "Quelle directive rend un bloc de modèle une seule fois et ignore les mises à jour futures ?",
    "options": [
      "v-cloak",
      "v-once",
      "v-pre",
      "v-html"
    ],
    "correctIndex": 1,
    "explanation": "v-once rend l'élément et ses enfants une seule fois, puis ignore les mises à jour. Cela peut réduire le travail pour le contenu statique.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 245,
    "type": "theoretical",
    "question": "Comment un style scopé dans un SFC évite-t-il d'affecter les composants sans rapport ?",
    "options": [
      "Il ne s'applique qu'à l'intérieur du shadow DOM",
      "Il est renommé en classe globale avec !important",
      "Il ne s'applique qu'aux éléments avec un id correspondant",
      "Vue ajoute un attribut data unique aux éléments et aux sélecteurs"
    ],
    "correctIndex": 3,
    "explanation": "Les styles scopés sont compilés avec un sélecteur d'attribut unique. Seuls les éléments rendus par ce composant portent cet attribut.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 246,
    "type": "theoretical",
    "question": "Que crée toRef à partir d'un objet réactif ?",
    "options": [
      "Un ref lié à une propriété de cet objet",
      "Une copie de l'objet entier sans réactivité",
      "Une version en lecture seule de l'objet",
      "Une référence au modèle d'un composant"
    ],
    "correctIndex": 0,
    "explanation": "toRef convertit une seule propriété d'un objet réactif en un ref qui reste synchronisé avec la source. Contrairement à toRefs, il ne gère qu'une clé.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 247,
    "type": "theoretical",
    "question": "En quoi shallowReadonly diffère-t-il de readonly ?",
    "options": [
      "shallowReadonly convertit aussi les primitives en refs",
      "shallowReadonly bloque toutes les mutations y compris les imbriquées",
      "shallowReadonly rend la racine en lecture seule mais laisse les objets imbriqués mutables",
      "shallowReadonly est un alias de toRefs"
    ],
    "correctIndex": 2,
    "explanation": "readonly est profond par défaut, tandis que shallowReadonly ne s'applique qu'aux propriétés de niveau racine. Les objets imbriqués restent mutables.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 248,
    "type": "theoretical",
    "question": "Quand un callback watchEffect s'exécute-t-il par défaut dans un composant ?",
    "options": [
      "Après chaque rendu du parent uniquement",
      "Immédiatement, puis avant chaque mise à jour du composant lorsque les dépendances changent",
      "Uniquement lorsque le composant se démonte",
      "Uniquement après un appel manuel à flush"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect s'exécute immédiatement et utilise le flush pre par défaut, donc les réexécutions ont lieu avant la mise à jour du composant. L'option flush peut modifier ce moment.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 249,
    "type": "theoretical",
    "question": "Pourquoi nextTick est-il couramment utilisé après un changement d'état qui affecte la disposition ?",
    "options": [
      "Pour annuler le rendu précédent",
      "Pour désactiver temporairement la réactivité",
      "Pour forcer le ramasse-miettes",
      "Pour lire les mesures du DOM après que Vue a appliqué la mise à jour"
    ],
    "correctIndex": 3,
    "explanation": "Les mises à jour du DOM sont regroupées et asynchrones. Attendre nextTick garantit que les mesures ou les appels au focus ont lieu après la mise en place du nouveau DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "performance"
    ]
  },
  {
    "id": 250,
    "type": "theoretical",
    "question": "Quelle fonctionnalité de Vue Devtools aide à inspecter les changements d'état dans le temps ?",
    "options": [
      "La console du préprocesseur CSS",
      "L'analyseur de taille du bundle",
      "La chronologie et l'inspecteur d'état des composants",
      "Le compilateur de routes"
    ],
    "correctIndex": 2,
    "explanation": "La chronologie Devtools enregistre des événements tels que les mutations et les mises à jour de composants, tandis que l'inspecteur affiche l'état actuel et les props.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "testing"
    ]
  },
  {
    "id": 251,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "count",
      "[object Object]",
      "3",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les modèles déballent automatiquement les refs, donc l'interpolation affiche le nombre interne 3 au lieu de l'objet wrapper.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 252,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche après un clic sur le bouton ?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>\n```",
    "options": [
      "2",
      "1",
      "3",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le gestionnaire du clic incrémente la propriété réactive. Le modèle lit la valeur mise à jour du proxy et affiche 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "event-handling"
    ]
  },
  {
    "id": 253,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>\n```",
    "options": [
      "A",
      "B",
      "undefined",
      "AB"
    ],
    "correctIndex": 3,
    "explanation": "Le getter computed concatène les deux valeurs déballées au moment de la lecture. Le modèle affiche AB.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 254,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après la réaffectation de n ?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "2 uniquement",
      "1 puis 2",
      "1 uniquement",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect s'exécute immédiatement en journalisant 1, puis se réexécute lorsque le ref suivi change, en journalisant 2.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 255,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après le changement de state.x ?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "5",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRefs maintient le x déstructuré lié à state.x. Lire x dans le modèle déballe le ref, donc 5 s'affiche.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 256,
    "type": "practical",
    "question": "Quelle valeur reste dans cet objet readonly ?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "Un TypeError est levé"
    ],
    "correctIndex": 0,
    "explanation": "Définir une propriété sur un proxy readonly produit un avertissement et ne change pas la valeur. Le modèle affiche toujours 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 257,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après le clic sur le bouton ?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>\n```",
    "options": [
      "0",
      "undefined",
      "Une chaîne vide",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "nextTick attend que le DOM reflète n.value = 1, donc le texte du paragraphe est la chaîne 1 lorsqu'il est journalisé.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 258,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>\n```",
    "options": [
      "No",
      "Yes",
      "Les deux",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Le ref show vaut true, donc la branche v-if affiche Yes et la branche v-else est ignorée.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 259,
    "type": "practical",
    "question": "Quel texte est affiché ?\n\n```\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>\n```",
    "options": [
      "1:a 2:b",
      "a b",
      "0:a 1:b",
      "0:b 1:a"
    ],
    "correctIndex": 2,
    "explanation": "L'alias v-for fournit des index commençant à zéro, donc chaque élément affiche son index et sa valeur, ce qui donne 0:a 1:b.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 260,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après deux clics ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>\n```",
    "options": [
      "1",
      "2",
      "0",
      "3"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur .once supprime l'écouteur après la première invocation. Un second clic n'incrémente plus.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 261,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "\"\"",
      "undefined",
      "input",
      "hi"
    ],
    "correctIndex": 3,
    "explanation": "Le ref commence avec hi, ce qui initialise le champ de saisie et est interpolé dans le paragraphe.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 262,
    "type": "practical",
    "question": "Quelle classe est appliquée à la div ?\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>\n```",
    "options": [
      "off",
      "on",
      "on off",
      "Aucune classe"
    ],
    "correctIndex": 1,
    "explanation": "La syntaxe objet pour les classes n'inclut que les clés truthy. ok vaut true et !ok vaut false, donc seul on est appliqué.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 263,
    "type": "practical",
    "question": "Quelle est la couleur en ligne ?\n\n```\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>\n```",
    "options": [
      "red",
      "Aucune couleur",
      "blue",
      "Style invalide"
    ],
    "correctIndex": 2,
    "explanation": "La syntaxe tableau pour les styles fusionne les objets dans l'ordre, donc la valeur blue, plus tardive, écrase red.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 264,
    "type": "practical",
    "question": "Qu'affiche Child lorsqu'il est utilisé comme <Child msg=\"Hi\" /> ?\n\n```\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>\n```",
    "options": [
      "Hi",
      "msg",
      "undefined",
      "[object Object]"
    ],
    "correctIndex": 0,
    "explanation": "defineProps déclare msg, et la valeur Hi du parent est exposée dans le modèle via l'objet des props.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "sfc"
    ]
  },
  {
    "id": 265,
    "type": "practical",
    "question": "Quel est le payload de l'événement inc après un clic ?\n\n```\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>\n```",
    "options": [
      "undefined",
      "\"inc\"",
      "0",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Le gestionnaire du clic émet l'événement inc déclaré avec 2 comme second argument, qui devient le payload de l'événement.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 266,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché lorsqu'aucun contenu de slot n'est fourni ?\n\n```\n<template><p><slot>Default</slot></p></template>\n```",
    "options": [
      "Rien",
      "Default",
      "<slot>Default</slot>",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Un élément slot affiche ses enfants de secours lorsque le parent ne fournit aucun contenu correspondant.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 267,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>\n```",
    "options": [
      "undefined",
      "null",
      "7",
      "\"key\""
    ],
    "correctIndex": 2,
    "explanation": "inject lit la valeur fournie par provide dans le même arbre de composants. Le modèle affiche le nombre fourni 7.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 268,
    "type": "practical",
    "question": "Qu'advient-il de l'état de Child lorsqu'on le désactive puis le réactive ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>\n```",
    "options": [
      "L'état est préservé",
      "L'état est réinitialisé",
      "L'état est détruit",
      "Une erreur est levée"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive met l'instance enfant en cache lorsque v-if la retire, donc revenir en arrière réutilise le même état. Sans KeepAlive, l'enfant serait détruit et recréé.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 269,
    "type": "practical",
    "question": "Où le paragraphe est-il inséré ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>\n```",
    "options": [
      "Dans la racine du composant",
      "Nulle part",
      "Dans le head du document",
      "Comme enfant de body"
    ],
    "correctIndex": 3,
    "explanation": "Teleport déplace son contenu rendu dans la cible du sélecteur CSS, ici body, tandis que la propriété reste au composant.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 270,
    "type": "practical",
    "question": "Que se passe-t-il lorsque show passe à false ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>\n```",
    "options": [
      "Suppression immédiate",
      "Les classes de sortie sont appliquées, puis l'élément est supprimé",
      "Il reste dans le DOM pour toujours",
      "Une erreur est levée"
    ],
    "correctIndex": 1,
    "explanation": "Transition applique les classes de sortie et attend la fin de la transition ou de l'animation CSS avant de supprimer l'élément.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 271,
    "type": "practical",
    "question": "Que se passe-t-il au montage ?\n\n```\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>\n```",
    "options": [
      "Rien ne se passe",
      "Une erreur est levée",
      "Le champ de saisie reçoit le focus",
      "La valeur est nettoyée"
    ],
    "correctIndex": 2,
    "explanation": "La directive locale vFocus exécute son hook mounted avec l'élément input, qui appelle focus dessus.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 272,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "ready",
      "mounted",
      "undefined",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "Le callback onMounted s'exécute après l'insertion initiale dans le DOM et journalise la chaîne ready.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 273,
    "type": "practical",
    "question": "Quels paragraphes ce style affecte-t-il ?\n\n```\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>\n```",
    "options": [
      "Tous les paragraphes du document",
      "Aucun paragraphe",
      "Uniquement les paragraphes des composants parents",
      "Uniquement les paragraphes rendus par ce composant"
    ],
    "correctIndex": 3,
    "explanation": "Les styles scopés ajoutent un attribut unique aux éléments de ce composant, donc le sélecteur ne correspond qu'à ses propres paragraphes.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 274,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché pour la route /users/42 ?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
    "options": [
      "undefined",
      "42",
      "id",
      "/users/42"
    ],
    "correctIndex": 1,
    "explanation": "Le segment dynamique id est disponible sur route.params, donc le paragraphe affiche 42.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 275,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche après un clic si store.n commence à 0 ?\n\n```\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>\n```",
    "options": [
      "0",
      "undefined",
      "1",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "Appeler l'action du store incrémente son état, et le modèle lit la valeur mise à jour 1.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "event-handling"
    ]
  },
  {
    "id": 276,
    "type": "practical",
    "question": "Que vérifie ce test ?\n\n```\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
    "options": [
      "Le texte affiché après un clic vaut 1",
      "Le bouton est désactivé",
      "Le composant émet click",
      "Le store est réinitialisé"
    ],
    "correctIndex": 0,
    "explanation": "Le test monte Counter, simule un clic sur son bouton, et vérifie que le texte du wrapper vaut 1.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 277,
    "type": "practical",
    "question": "Que retourne renderToString ici ?\n\n```\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))\n```",
    "options": [
      "Un nœud DOM",
      "Une Promise de undefined",
      "Un arbre de DOM virtuel",
      "Une chaîne HTML"
    ],
    "correctIndex": 3,
    "explanation": "Le moteur de rendu côté serveur sérialise l'application en une chaîne HTML, qui peut être envoyée au client avant l'hydratation.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 278,
    "type": "practical",
    "question": "Quelle URL cette page Nuxt gère-t-elle ?\n<!-- pages/about.vue -->\n\n```\n<template><p>About</p></template>\n```",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Le routage basé sur les fichiers de Nuxt fait correspondre pages/about.vue au chemin /about par convention.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Que fait Vite lorsque ce SFC change pendant le développement ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "Il force toujours un rechargement complet de la page",
      "Il ne compile que pour la production",
      "Il met à jour le module à chaud, en préservant souvent l'état",
      "Il supprime le bundle précédent"
    ],
    "correctIndex": 2,
    "explanation": "Le serveur de développement Vite applique le remplacement de modules à chaud aux SFC Vue, en mettant à jour le composant sans rechargement complet lorsque c'est possible.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 280,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche dans le paragraphe après un clic ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>\n```",
    "options": [
      "0",
      "1",
      "2",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "v-once rend le paragraphe une seule fois, donc les changements ultérieurs de n ne mettent pas à jour son texte.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 281,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché après l'affectation ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "8",
      "2",
      "16",
      "4"
    ],
    "correctIndex": 3,
    "explanation": "Écrire dans le setter du computed divise la valeur affectée par deux et stocke 4 dans n, ce que le modèle affiche.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 282,
    "type": "practical",
    "question": "Quelle valeur est journalisée ?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Avec deep activé, le watcher parcourt l'objet imbriqué et journalise la valeur mise à jour de b, 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 283,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "undefined",
      "Un Proxy",
      "1",
      "[object Object]"
    ],
    "correctIndex": 2,
    "explanation": "toRaw retourne l'objet d'origine derrière le proxy, et sa propriété n contient le nombre 1.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 284,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "2",
      "1",
      "undefined",
      "Une erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les modèles déballent le ref, donc lire s.n lit l'objet interne muté. shallowRef ne suit pas cette mutation mais le rendu initial affiche 2.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 285,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>\n```",
    "options": [
      "undefined",
      "[object Object]",
      "Une erreur",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "markRaw conserve l'objet interne sans proxy, mais sa propriété simple n reste lisible et affiche 1.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 286,
    "type": "practical",
    "question": "À quoi une référence de modèle parent peut-elle accéder ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "Rien",
      "n",
      "Une erreur",
      "Uniquement une copie privée"
    ],
    "correctIndex": 1,
    "explanation": "En script setup, l'instance est fermée par défaut. defineExpose expose explicitement n à une référence de modèle parent.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "components"
    ]
  },
  {
    "id": 287,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>\n```",
    "options": [
      "Rien",
      "Une div simple",
      "Le composant Foo",
      "Une erreur"
    ],
    "correctIndex": 2,
    "explanation": "La syntaxe de composant dynamique utilise la valeur de :is pour choisir quel composant rendre, ici Foo.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 288,
    "type": "practical",
    "question": "Après la saisie de 5, quel est le typeof n ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>\n```",
    "options": [
      "number",
      "string",
      "object",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur .number convertit les saisies numériques valides, donc n contient le nombre 5 et typeof vaut number.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 289,
    "type": "practical",
    "question": "Qu'y a-t-il dans le DOM ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>\n```",
    "options": [
      "Aucun élément p",
      "Un p avec display: block",
      "Une erreur",
      "Un p avec display: none"
    ],
    "correctIndex": 3,
    "explanation": "v-show rend toujours l'élément et bascule son style display en ligne. Avec false, le paragraphe a display: none.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 290,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché sans dépendances asynchrones ?\n\n```\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>\n```",
    "options": [
      "Loading",
      "1",
      "Les deux",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Rien n'est en attente, donc Suspense rend immédiatement le slot par défaut et le fallback n'est pas utilisé.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 291,
    "type": "practical",
    "question": "Quand le message est-il journalisé ?\n\n```\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "Pendant le setup",
      "À chaque rendu",
      "Lorsque le composant est démonté",
      "Jamais"
    ],
    "correctIndex": 2,
    "explanation": "Le hook onUnmounted se déclenche lorsque l'instance du composant est retirée du DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 292,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé dans l'ordre ?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "0, clean, 1",
      "0, 1",
      "clean, 1",
      "1"
    ],
    "correctIndex": 0,
    "explanation": "L'effet journalise 0 immédiatement, exécute son nettoyage avant de se réexécuter, puis journalise la nouvelle valeur 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 293,
    "type": "practical",
    "question": "Quel état est affiché dans Vue Devtools ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "count: undefined",
      "Aucun état affiché",
      "count: \"2\"",
      "count: 2"
    ],
    "correctIndex": 3,
    "explanation": "Devtools liste le ref de setup sous l'état du composant avec sa valeur numérique déballée 2.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 294,
    "type": "practical",
    "question": "Que retourne store.double ?\n\n```\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})\n```",
    "options": [
      "3",
      "6",
      "undefined",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "Le getter double le count de l'état, égal à 3, donc lire store.double donne 6.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 295,
    "type": "practical",
    "question": "Que fait ce script ?\n\n```\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>\n```",
    "options": [
      "Il recharge la page",
      "Il lève une erreur",
      "Il navigue vers /about",
      "Il ne fait rien"
    ],
    "correctIndex": 2,
    "explanation": "router.push effectue une navigation programmatique vers la route /about sans rechargement complet de la page.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 296,
    "type": "practical",
    "question": "Que se passe-t-il pendant l'hydratation ?\n<!-- server HTML: <p>server</p> -->\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>\n```",
    "options": [
      "Un avertissement d'incompatibilité d'hydratation et le texte client s'affiche",
      "Le texte du serveur reste pour toujours",
      "Une erreur est levée",
      "Rien ne s'affiche"
    ],
    "correctIndex": 0,
    "explanation": "Le texte client diffère du balisage serveur, donc Vue avertit d'une incompatibilité d'hydratation et applique la valeur côté client.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 297,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après un clic ?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>\n```",
    "options": [
      "0",
      "undefined",
      "2",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "Après nextTick, l'élément de liste a été rendu, donc la requête trouve un élément li.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 298,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>\n```",
    "options": [
      "9",
      "1",
      "undefined",
      "Un TypeError est levé"
    ],
    "correctIndex": 1,
    "explanation": "Le proxy readonly rejette l'écriture avec un avertissement et conserve la valeur d'origine, donc 1 s'affiche.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 299,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché ?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>\n```",
    "options": [
      "4 4",
      "1 1",
      "1 4",
      "4 1"
    ],
    "correctIndex": 2,
    "explanation": "L'opérateur spread copie la valeur 1 une seule fois, tandis que le ref toRefs reste lié et vaut 4 après l'affectation.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 300,
    "type": "practical",
    "question": "Quelle mutation shallowReactive suit-elle ici ?\n\n```\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>\n```",
    "options": [
      "Uniquement les remplacements de propriétés de niveau supérieur",
      "Les mutations imbriquées profondes",
      "Les changements de classes CSS",
      "Aucune"
    ],
    "correctIndex": 0,
    "explanation": "shallowReactive ne suit que les propriétés de niveau racine. Remplacer s.nested est suivi, mais modifier s.nested.n ne l'est pas.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 301,
    "type": "theoretical",
    "question": "Que devient un attribut class qui n'est pas déclaré comme prop sur un composant enfant à racine unique ?",
    "options": [
      "Il se propage jusqu'à l'élément racine de l'enfant et fusionne avec toute class déjà présente",
      "Il est ignoré sauf si l'enfant le déclare dans defineProps",
      "Il est rendu comme un nœud texte frère après le composant",
      "Il devient une partie du nom du composant dans Devtools"
    ],
    "correctIndex": 0,
    "explanation": "Les attributs non déclarés sont des attributs fallthrough. Vue les applique à l'élément racine, en fusionnant les valeurs class et style avec celles déjà présentes.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 302,
    "type": "theoretical",
    "question": "Quel affichage de template insère du HTML brut au lieu de rendre la valeur comme texte échappé ?",
    "options": [
      "L'interpolation {{ html }}",
      "La directive v-html",
      "La directive v-text",
      "La liaison d'attribut :title"
    ],
    "correctIndex": 1,
    "explanation": "L'interpolation par doubles accolades et v-text rendent les valeurs comme texte, le balisage est donc échappé. v-html définit innerHTML, c'est pourquoi une entrée non fiable avec v-html présente un risque XSS.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 303,
    "type": "theoretical",
    "question": "Que rend <p v-pre>{{ raw }}</p> ?",
    "options": [
      "Il masque le paragraphe jusqu'au montage de l'application",
      "Il rend l'expression une fois et la fige",
      "Il saute la compilation et affiche le texte littéral des doubles accolades",
      "Il échappe le texte pour qu'il s'affiche comme une entité HTML"
    ],
    "correctIndex": 2,
    "explanation": "v-pre saute la compilation de l'élément et de ses enfants. Le navigateur affiche donc les doubles accolades comme texte littéral plutôt que de les évaluer.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 304,
    "type": "theoretical",
    "question": "Quelle action relance un effet réactif qui a lu state.count via un proxy reactive() ?",
    "options": [
      "Lire une autre propriété du même objet",
      "Réassigner la variable locale qui contient le proxy",
      "Appeler JSON.stringify sur le proxy",
      "Muter state.count vers une nouvelle valeur"
    ],
    "correctIndex": 3,
    "explanation": "Lire une propriété dans un effet enregistre cette propriété comme dépendance. Écrire une nouvelle valeur dans la même propriété via le proxy déclenche alors l'effet.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "reactive"
    ]
  },
  {
    "id": 305,
    "type": "theoretical",
    "question": "Quand ref() contient un objet tel que ref({ nested: { n: 1 } }), dans quelle mesure l'objet est-il réactif ?",
    "options": [
      "Sa valeur objet est convertie en proxy réactif, donc .value.nested.n reste réactif",
      "Seul le remplacement de .value lui-même est suivi, jamais ses propriétés",
      "Il devient impossible à muter via .value",
      "Il est gelé sauf s'il repasse par reactive()"
    ],
    "correctIndex": 0,
    "explanation": "ref() convertit profondément les valeurs objets, contrairement à shallowRef. Les mutations imbriquées via .value sont suivies, tandis que shallowRef ne suivrait que le remplacement de .value.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 306,
    "type": "theoretical",
    "question": "Que renvoie le fait d'appeler reactive(obj) deux fois avec le même objet ?",
    "options": [
      "Un nouveau proxy indépendant à chaque fois",
      "Le même proxy mis en cache pour cet objet cible",
      "Une erreur en mode développement",
      "Une copie superficielle des propriétés de l'objet"
    ],
    "correctIndex": 1,
    "explanation": "Vue met les proxies en cache par cible, donc des appels répétés à reactive() renvoient le même proxy. Deux références observent et déclenchent donc le même état réactif.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 307,
    "type": "theoretical",
    "question": "Pour qu'une affectation comme doubled.value = 8 pilote un ref source, un computed doit être défini sous quelle forme ?",
    "options": [
      "Une fonction getter uniquement, car les setters sont déduits",
      "Un ref simple associé à un watchEffect",
      "Un objet avec des fonctions get et set",
      "Un wrapper readonly autour du getter"
    ],
    "correctIndex": 2,
    "explanation": "La forme fonction de computed est en lecture seule. Fournir un objet avec get et set le rend inscriptible, set décidant comment la valeur assignée met à jour ses sources.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 308,
    "type": "theoretical",
    "question": "En quoi watch(source, cb, { flush: \"sync\" }) diffère-t-il du moment de flush par défaut ?",
    "options": [
      "Il exécute le callback uniquement lors du rendu côté serveur",
      "Il regroupe toutes les modifications jusqu'au tick suivant",
      "Il ne s'exécute jamais, car les watchers sync sont désactivés",
      "Il exécute le callback immédiatement à chaque modification, avant la mise à jour du DOM"
    ],
    "correctIndex": 3,
    "explanation": "Le flush par défaut d'un watcher est pre, avant les mises à jour du composant. flush: \"sync\" invoque le callback immédiatement lorsque la source change, ce qui peut s'exécuter plus souvent.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 309,
    "type": "theoretical",
    "question": "Quand onBeforeUnmount s'exécute-t-il dans le cycle de vie d'un composant ?",
    "options": [
      "Juste avant le démontage de l'instance du composant et de son DOM",
      "Après le retrait complet du composant du DOM",
      "Uniquement sur le serveur pendant l'hydratation",
      "À chaque montage d'un composant frère"
    ],
    "correctIndex": 0,
    "explanation": "onBeforeUnmount s'exécute pendant que le composant est encore présent, avant le démontage. Il s'associe à onUnmounted, qui s'exécute après la fin du retrait.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 310,
    "type": "theoretical",
    "question": "Un enfant déclare maxCount comme prop Number. Comment le passer normalement comme attribut statique dans un template ?",
    "options": [
      "maxcount=\"3\", en faisant correspondre exactement le nom de prop en minuscules",
      "max-count=\"3\", en utilisant kebab-case pour une prop camelCase",
      ":maxCount=\"prop-name\", en utilisant la syntaxe d'attribut pour les deux",
      "maxCount:3, en utilisant la syntaxe deux-points dans le nom d'attribut"
    ],
    "correctIndex": 1,
    "explanation": "Les noms d'attributs HTML ne distinguent pas la casse, les templates Vue utilisent donc kebab-case. Le compilateur mappe max-count vers la déclaration de prop camelCase maxCount.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 311,
    "type": "theoretical",
    "question": "Sur un composant, que compile v-model:title=\"page\" par défaut ?",
    "options": [
      "Un attribut title plus un écouteur d'événement DOM natif title",
      "Une prop nommée modelValue plus un événement update:modelValue",
      "Une prop nommée title plus un événement update:title",
      "Un slot nommé title plus un événement submit"
    ],
    "correctIndex": 2,
    "explanation": "L'argument après v-model renomme le contrat par défaut. v-model:title lie la prop title et écoute update:title, laissant modelValue inutilisé.",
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
    "question": "Comment un parent fournit-il du contenu pour un slot nommé header ?",
    "options": [
      "En plaçant le contenu entre les balises de l'enfant sans aucun élément template",
      "En passant une chaîne prop header à l'enfant",
      "En écrivant <Child header=\"...\" /> sur la balise",
      "En écrivant <template #header>...</template> à l'intérieur des balises de l'enfant"
    ],
    "correctIndex": 3,
    "explanation": "Les slots nommés se remplissent avec des éléments template portant le raccourci #name. Le contenu placé directement entre les balises va au slot par défaut à la place.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 313,
    "type": "theoretical",
    "question": "Où, dans un composant, inject() doit-il être appelé pour que l'injection se résolve de façon fiable ?",
    "options": [
      "De façon synchrone pendant setup(), pendant que l'instance courante est active",
      "Dans un callback setTimeout enregistré dans setup",
      "Dans onMounted, après le premier rendu",
      "Dans n'importe quel gestionnaire d'événement défini dans le composant"
    ],
    "correctIndex": 0,
    "explanation": "provide/inject se résout via l'instance active pendant setup. Appeler inject plus tard perd ce contexte, il doit donc s'exécuter de façon synchrone dans setup.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "composition-api"
    ]
  },
  {
    "id": 314,
    "type": "theoretical",
    "question": "Un composable accepte un paramètre que les appelants peuvent passer comme ref, comme getter ou comme valeur simple. Quel helper le normalise pour la lecture ?",
    "options": [
      "markRaw(param)",
      "toValue(param)",
      "toRaw(param)",
      "isReactive(param)"
    ],
    "correctIndex": 1,
    "explanation": "toValue déballe les refs, appelle les fonctions getter et renvoie les valeurs simples inchangées. Il permet à un seul paramètre de composable d'accepter l'une de ces formes de façon réactive.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 315,
    "type": "theoretical",
    "question": "Dans Vue 3.4 et les versions ultérieures, quelle macro <script setup> crée une liaison modèle bidirectionnelle dans un composant enfant ?",
    "options": [
      "defineProps",
      "defineEmits",
      "defineModel",
      "defineExpose"
    ],
    "correctIndex": 2,
    "explanation": "defineModel renvoie un ref synchronisé avec la valeur v-model du parent. Y assigner émet l'événement update correspondant sans props et emits écrits à la main.",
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
    "question": "Dans une chaîne v-if / v-else-if / v-else, que se passe-t-il lorsque la première condition est truthy ?",
    "options": [
      "Chaque branche dont la condition est truthy est rendue",
      "Seule la branche v-else est rendue",
      "Vue lance une erreur car les conditions sœurs sont sans rapport",
      "Les branches restantes sont ignorées, même si leurs conditions sont truthy"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne est évaluée dans l'ordre et la première branche truthy l'emporte. Les conditions des branches ultérieures ne sont pas évaluées pour le rendu dès qu'une branche antérieure correspond.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 317,
    "type": "theoretical",
    "question": "Sur quoi v-for=\"n in 3\" itère-t-il ?",
    "options": [
      "Les nombres 1, 2 et 3",
      "Les indices 0, 1 et 2",
      "Trois valeurs undefined",
      "Les caractères de la chaîne \"3\""
    ],
    "correctIndex": 0,
    "explanation": "Une plage numérique dans v-for commence à 1. v-for=\"n in 3\" alias donc n sur 1, puis 2, puis 3.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 318,
    "type": "theoretical",
    "question": "Que modifie le modificateur d'événement .self sur un gestionnaire de clic ?",
    "options": [
      "Il empêche l'action par défaut sans arrêter la propagation",
      "Il exécute le gestionnaire uniquement lorsque la cible de l'événement est l'élément lui-même",
      "Il enregistre le gestionnaire sur l'instance du composant à la place",
      "Il fait exécuter le gestionnaire pendant la phase de capture"
    ],
    "correctIndex": 1,
    "explanation": "Sans .self, un gestionnaire se déclenche aussi pour les clics remontant depuis des descendants. Avec .self, il est ignoré sauf si event.target est l'élément auquel le gestionnaire est lié.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 319,
    "type": "theoretical",
    "question": "Comment Vue rend-il :style=\"{ fontSize: size + \"px\" }\" avec size = 12 ?",
    "options": [
      "Il écrit un attribut fontSize littéral, que les navigateurs ignorent",
      "Il convertit la valeur avec toString et supprime le suffixe px",
      "Il définit la propriété de style camelCase fontSize, appliquée comme font-size: 12px dans le DOM",
      "Il ne fonctionne que pour les propriétés déjà écrites en kebab-case"
    ],
    "correctIndex": 2,
    "explanation": "Les clés d'objet de style peuvent être en camelCase ; Vue les applique comme propriétés de style. fontSize devient la propriété CSS font-size avec la valeur donnée.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 320,
    "type": "theoretical",
    "question": "Avec <select multiple v-model=\"picked\">, quelle forme picked contient-il ?",
    "options": [
      "Une seule chaîne contenant toutes les sélections jointes par des virgules",
      "Un objet mappant chaque valeur d'option vers un booléen",
      "L'indice de la dernière option sélectionnée",
      "Un tableau des valeurs d'options sélectionnées"
    ],
    "correctIndex": 3,
    "explanation": "Un select multiple lie un tableau. Chaque entrée est la valeur d'une option sélectionnée, en utilisant les règles true-value/false-value lorsque celles-ci sont présentes.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 321,
    "type": "theoretical",
    "question": "Que modifie la prop defer sur Teleport ?",
    "options": [
      "Elle retarde la résolution de la cible jusqu'au montage du composant parent",
      "Elle masque le contenu téléporté jusqu'au déclenchement d'un minuteur",
      "Elle rend le contenu en place uniquement pendant le SSR",
      "Elle crée une seconde copie du contenu à la cible"
    ],
    "correctIndex": 0,
    "explanation": "Sans defer, Teleport résout sa cible pendant le montage. Avec defer, la résolution attend le montage du composant environnant, ce qui aide lorsque la cible est rendue par ce composant.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 322,
    "type": "theoretical",
    "question": "Comment se comporte un Suspense imbriqué dans un slot par défaut d'un Suspense externe ?",
    "options": [
      "Il est ignoré jusqu'à la résolution de la frontière externe",
      "Il forme sa propre frontière, affichant son propre fallback pendant que le contenu externe est déjà visible",
      "Il remplace le fallback externe partout sur la page",
      "Il ne peut être utilisé que sur le serveur"
    ],
    "correctIndex": 1,
    "explanation": "Chaque Suspense est une frontière async indépendante. Un Suspense imbriqué peut afficher son fallback dans un contenu externe déjà révélé sans bloquer à nouveau la frontière externe.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 323,
    "type": "theoretical",
    "question": "Que fait la prop max sur KeepAlive lorsque le cache la dépasse ?",
    "options": [
      "Elle lance une erreur et désactive le cache",
      "Elle arrête de rendre les composants nouvellement activés",
      "Elle évince le composant mis en cache le moins récemment utilisé",
      "Elle duplique le composant le plus récent dans le cache"
    ],
    "correctIndex": 2,
    "explanation": "max limite le nombre d'instances de composants que KeepAlive conserve. Lorsque la limite est dépassée, l'entrée la moins récemment utilisée est évincée et se remontera à neuf la fois suivante.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 324,
    "type": "theoretical",
    "question": "Avec <Transition mode=\"in-out\">, comment l'ancien et le nouvel élément s'animent-ils lors d'un échange ?",
    "options": [
      "Les deux entrent et sortent simultanément, comme en mode par défaut",
      "L'ancien élément sort, puis un délai, puis le nouvel élément entre",
      "Aucun élément ne s'anime ; mode n'affecte que les noms de classes CSS",
      "Le nouvel élément entre d'abord, et seulement ensuite l'ancien élément sort"
    ],
    "correctIndex": 3,
    "explanation": "in-out inverse l'ordre par défaut. L'élément entrant exécute sa transition d'entrée d'abord, et l'élément sortant ne part qu'après.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 325,
    "type": "theoretical",
    "question": "Dans une directive personnalisée utilisée comme v-drag.right=\"data\", où le modificateur right peut-il être lu ?",
    "options": [
      "binding.modifiers.right dans les hooks de la directive",
      "el.modifiers.right sur l'élément DOM",
      "binding.arg, comme la chaîne \"right\"",
      "Le nom de la directive est réécrit en v-drag-right"
    ],
    "correctIndex": 0,
    "explanation": "Les modificateurs après le point sont collectés dans binding.modifiers sous forme de map nom-vers-booléen. Un argument après les deux-points apparaîtrait à la place comme binding.arg.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 326,
    "type": "theoretical",
    "question": "Que ajoute app.mixin(mixinObject) à une application Vue ?",
    "options": [
      "Un mixin appliqué uniquement à l'instance du composant racine",
      "Des options de mixin global fusionnées dans chaque composant selon les mêmes règles de fusion",
      "Une réinitialisation CSS injectée dans chaque composant monofichier",
      "Un remplacement du registre global de composants"
    ],
    "correctIndex": 1,
    "explanation": "Un mixin global est fusionné dans chaque composant créé par l'application. Ses hooks et options suivent la stratégie de fusion normale des mixins, les hooks globaux s'exécutant avant les hooks locaux.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 327,
    "type": "theoretical",
    "question": "Qu'est-il arrivé à l'option filters lors du passage de Vue 2 à l'Options API de Vue 3 ?",
    "options": [
      "Elle a été conservée mais déplacée dans l'option data",
      "Elle est devenue le moyen par défaut de formater les valeurs de template",
      "Elle a été supprimée, le formatage doit donc utiliser des méthodes ou des propriétés calculées",
      "Elle ne fonctionne désormais que pour les pipes dans les expressions mustache"
    ],
    "correctIndex": 2,
    "explanation": "Vue 3 a entièrement supprimé filters. Les remplacements recommandés sont des méthodes ordinaires ou des propriétés calculées appelées depuis l'expression de template.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 328,
    "type": "theoretical",
    "question": "Une fonction setup() utilise un await de premier niveau pour récupérer des données. Que doit fournir son utilisation ?",
    "options": [
      "Un parent avec v-model lié au résultat",
      "Un wrapper KeepAlive pour mettre la promesse en cache",
      "Un mixin global qui résout les promesses automatiquement",
      "Un ancêtre Suspense pour gérer le setup async en attente"
    ],
    "correctIndex": 3,
    "explanation": "Un setup async fait du composant une dépendance async. Il doit se trouver dans Suspense, qui rend le fallback jusqu'à la résolution de la promesse de setup.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 329,
    "type": "theoretical",
    "question": "Dans un SFC avec <style module>, comment le template fait-il référence à une classe nommée title ?",
    "options": [
      "Via $style.title, fourni par la map de classes du module CSS",
      "En écrivant à la main le nom de classe haché généré",
      "Via une prop nommée titleStyle passée par le parent",
      "Uniquement en répétant le nom de classe simple, les modules étant ignorés"
    ],
    "correctIndex": 0,
    "explanation": "Un bloc style avec l'attribut module est traité comme un module CSS. Vue expose la map de noms de classes générée au template sous le nom $style.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 330,
    "type": "theoretical",
    "question": "Que devient chaque propriété renvoyée par toRefs(reactiveObject) ?",
    "options": [
      "Une valeur snapshot simple copiée au moment de l'appel",
      "Un ref qui reste lié à la propriété réactive source",
      "Un proxy readonly de l'objet entier",
      "Une propriété calculée sans setter"
    ],
    "correctIndex": 1,
    "explanation": "toRefs convertit chaque propriété énumérable en un ref lié à la source. Lire ou écrire le ref lit ou écrit la propriété de l'objet réactif.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 331,
    "type": "theoretical",
    "question": "Si const ro = readonly({ nested: { n: 1 } }), que se passe-t-il lors de ro.nested.n = 2 ?",
    "options": [
      "Seul l'objet racine est protégé, l'écriture imbriquée réussit donc silencieusement",
      "Une copie inscriptible toute nouvelle de nested est créée",
      "L'objet imbriqué est aussi readonly, l'écriture est donc signalée et ignorée",
      "L'affectation déballe nested en un objet réactif normal"
    ],
    "correctIndex": 2,
    "explanation": "readonly() est profond par défaut : les objets imbriqués lus via le proxy sont aussi readonly. shallowReadonly est la variante qui ne protège que le niveau racine.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 332,
    "type": "theoretical",
    "question": "Comment watchEffect(fn, { flush: \"post\" }) modifie-t-il le moment d'exécution de l'effet ?",
    "options": [
      "Uniquement sur le serveur, pendant le préchargement de données SSR",
      "Avant le rendu du composant, comme flush \"pre\"",
      "Une fois, au démarrage de l'application, et jamais plus",
      "Après les mises à jour du DOM du composant causées par ses changements suivis"
    ],
    "correctIndex": 3,
    "explanation": "Le flush post exécute les effets après les mises à jour du DOM, ce qui convient aux effets qui doivent lire le DOM mis à jour. Le flush pre par défaut s'exécute avant le re-rendu du composant.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 333,
    "type": "theoretical",
    "question": "Que renvoie l'appel à nextTick() sans callback ?",
    "options": [
      "Une promesse qui se résout après l'évacuation des mises à jour réactives courantes",
      "Le nœud DOM courant pour le composant racine",
      "Un ref contenant la prochaine valeur en attente",
      "Immédiatement undefined dans tous les builds de Vue"
    ],
    "correctIndex": 0,
    "explanation": "nextTick renvoie une promesse lorsqu'aucun callback n'est fourni. L'attendre reprend après l'achèvement des tâches en file et des mises à jour du DOM du tick courant.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 334,
    "type": "theoretical",
    "question": "Pourquoi écrire un composant de route comme () => import(\"./Settings.vue\") dans Vue Router ?",
    "options": [
      "Il enregistre le composant globalement sur le routeur",
      "Il charge paresseusement ce chunk de route uniquement lorsque la route est visitée",
      "Il rend le composant disponible pendant le SSR sans bundle",
      "Il convertit le composant en un store Pinia"
    ],
    "correctIndex": 1,
    "explanation": "Un import dynamique dans l'enregistrement de route diffère le chargement du code du composant. Le navigateur récupère ce chunk à la première navigation au lieu du bundle initial.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 335,
    "type": "theoretical",
    "question": "Après déstructuration d'un store Pinia dans setup, quel appel garde l'état et les getters réactifs dans les composants ?",
    "options": [
      "const { count } = store, car la déstructuration est suivie automatiquement",
      "Transférer store avec toRefs(store) et ignorer les helpers Pinia",
      "const { count, double } = storeToRefs(store)",
      "Lire store.$state directement dans le template"
    ],
    "correctIndex": 2,
    "explanation": "La déstructuration simple fait perdre la réactivité du store. storeToRefs renvoie des refs liés à l'état et aux getters, préservant les mises à jour après déstructuration.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 336,
    "type": "theoretical",
    "question": "Quelle capacité de Vue Devtools est propre aux builds de développement ?",
    "options": [
      "Profiler le bundle de production pour supprimer le code inutilisé",
      "Déployer l'application inspectée sur GitHub Pages",
      "Compiler les SFC en fonctions de rendu dans le navigateur",
      "Inspecter l'arborescence de composants en direct et modifier l'état des composants dans le panneau"
    ],
    "correctIndex": 3,
    "explanation": "Devtools se connecte au hook d'exécution dev. Il peut afficher l'arborescence de composants avec props, données et valeurs calculées, et laisser les développeurs ajuster l'état pendant le débogage.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "components"
    ]
  },
  {
    "id": 337,
    "type": "theoretical",
    "question": "Dans Vue Test Utils, que fait wrapper.find(\"input\").setValue(\"hi\") sur un input texte ?",
    "options": [
      "Définit la valeur de l'input et déclenche un événement input pour que v-model se mette à jour",
      "Soumet le formulaire englobant et déclenche une navigation",
      "Assigne directement à la propriété data du composant nommée hi",
      "Modifie uniquement le nœud DOM sans déclencher d'événement"
    ],
    "correctIndex": 0,
    "explanation": "setValue écrit la valeur de l'élément et déclenche l'événement input pour les inputs texte. Une valeur liée par v-model se met donc à jour exactement comme lors d'une frappe réelle.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 338,
    "type": "theoretical",
    "question": "Pour des données SSR récupérées sur le serveur, que la page doit-elle aussi transférer au client ?",
    "options": [
      "Les fichiers source du serveur, pour que le client compile les mêmes composants",
      "L'état récupéré sérialisé dans le HTML, pour que l'hydratation le réutilise au lieu de récupérer à nouveau",
      "Uniquement la chaîne de requête de la route, car l'état est reconstruit depuis les URL",
      "Rien, car chaque récupération est rejouée automatiquement pendant l'hydratation"
    ],
    "correctIndex": 1,
    "explanation": "Les applications SSR intègrent l'état récupéré côté serveur dans le document. Le client s'hydrate avec cet état plutôt que de récupérer les mêmes données à nouveau, évitant un flash ou un décalage.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "reactivity"
    ]
  },
  {
    "id": 339,
    "type": "theoretical",
    "question": "Dans Nuxt 3, quel fichier crée la route /users/42 ?",
    "options": [
      "pages/users/42.vue, comme page numérique littérale",
      "pages/users-id.vue, avec un tiret désignant un paramètre",
      "pages/users/[id].vue, avec un segment dynamique entre crochets",
      "server/routes/users.vue, géré comme un endpoint API"
    ],
    "correctIndex": 2,
    "explanation": "Nuxt utilise la syntaxe entre crochets pour les segments de route dynamiques. pages/users/[id].vue correspond à /users/42 avec id disponible comme paramètre de route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 340,
    "type": "theoretical",
    "question": "Quelles variables d'environnement Vite expose-t-il au code client via import.meta.env ?",
    "options": [
      "Chaque variable de l'environnement du shell",
      "Les variables stockées dans n'importe quel fichier .env quel que soit leur nom",
      "Uniquement les variables référencées par la configuration du routeur",
      "Uniquement les variables dont les noms commencent par VITE_"
    ],
    "correctIndex": 3,
    "explanation": "Vite expose délibérément uniquement les variables préfixées au code client. Des préfixes comme VITE_ gardent les secrets du serveur hors du bundle navigateur.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 341,
    "type": "theoretical",
    "question": "Que fait v-memo=\"[expr]\" sur un sous-arbre dans un template ?",
    "options": [
      "Il saute la mise à jour de ce sous-arbre lorsque les dépendances listées sont inchangées",
      "Il mémoïse le composant entier dans le cache du navigateur",
      "Il stocke les nœuds DOM dans localStorage entre les visites",
      "Il convertit le sous-arbre en un fragment réservé au serveur"
    ],
    "correctIndex": 0,
    "explanation": "v-memo court-circuite le re-rendu de son sous-arbre. Lorsque le tableau de dépendances est inchangé, Vue réutilise l'arbre vnode précédent pour ce bloc.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "performance",
      "directives"
    ]
  },
  {
    "id": 342,
    "type": "theoretical",
    "question": "Un composant est enregistré sous le nom UserCard. Quelle balise de template le résout dans un template SFC ?",
    "options": [
      "Uniquement <UserCard>, car kebab-case ne résout jamais",
      "<user-card>, par résolution kebab-case vers PascalCase, ainsi que <UserCard>",
      "Uniquement <usercard>, le nom d'enregistrement en minuscules",
      "Ni l'une ni l'autre ; les noms enregistrés ne sont pas utilisables dans les templates"
    ],
    "correctIndex": 1,
    "explanation": "Vue résout les noms de composants entre les formes PascalCase et kebab-case. Enregistrer UserCard rend utilisables <UserCard> et <user-card> dans les templates.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 343,
    "type": "theoretical",
    "question": "Un shallowRef contient un objet muté en place. Quel helper force les effets dépendants à se relancer ?",
    "options": [
      "nextTick() seul, sans aucun changement d'état",
      "toRaw(state.value)",
      "triggerRef(state)",
      "markRaw(state.value)"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef ne suit pas les mutations imbriquées. triggerRef notifie manuellement les effets dépendant du ref, ce qui est utile après une mutation en place.",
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
    "question": "Une fonction de validation de prop renvoie false pour une valeur passée. Que se passe-t-il dans un build de développement ?",
    "options": [
      "La valeur est rejetée et la prop devient undefined",
      "Le composant ne se monte pas et l'application s'arrête",
      "Vue convertit silencieusement la valeur au type déclaré",
      "Vue journalise un avertissement, mais la valeur est quand même passée à l'enfant"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs sont des vérifications au moment du développement. Renvoyer false avertit le développeur, mais Vue ne convertit ni ne bloque la valeur.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "devtools"
    ]
  },
  {
    "id": 345,
    "type": "theoretical",
    "question": "Que reçoit un parent lorsqu'il écrit <template v-slot:item=\"slotProps\"> autour du contenu d'un slot ?",
    "options": [
      "Un objet des props que l'enfant passe à ce slot scopé",
      "L'instance du composant enfant elle-même",
      "Une chaîne contenant le balisage du slot de secours",
      "L'élément DOM dans lequel le slot sera rendu"
    ],
    "correctIndex": 0,
    "explanation": "Les slots scopés sont des fonctions des props de slot fournies par l'enfant. v-slot:item nomme l'argument que le contenu du parent peut déstructurer et utiliser.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 346,
    "type": "theoretical",
    "question": "watch(() => state.user.name, cb) suit quels changements qui déclenchent cb ?",
    "options": [
      "Tout changement quelque part dans state, car state est réactif",
      "Les changements des propriétés que le getter lit, ici state.user et state.user.name",
      "Uniquement le remplacement complet de l'objet state",
      "Aucun changement, car les getters ne sont pas des sources de watch valides"
    ],
    "correctIndex": 1,
    "explanation": "Une source getter suit ce qu'elle lit pendant l'évaluation. Remplacer user ou changer son nom relance le getter et peut déclencher le callback.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 347,
    "type": "theoretical",
    "question": "Quand onServerPrefetch s'exécute-t-il pour un composant dans une application SSR ?",
    "options": [
      "Dans le navigateur, juste avant le signalement des incohérences d'hydratation",
      "Après le montage de l'application cliente, pour réchauffer son cache",
      "Sur le serveur, où le travail async peut se terminer avant l'envoi du HTML",
      "Uniquement lorsqu'un cache KeepAlive est évincé"
    ],
    "correctIndex": 2,
    "explanation": "onServerPrefetch permet à un composant d'effectuer une récupération de données async pendant le SSR. Le rendu attend ces promesses, les composants peuvent donc inclure les données attendues.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 348,
    "type": "theoretical",
    "question": "Quelle opération sur un tableau ref contenu dans un état réactif déclenche un re-rendu d'un v-for dessus ?",
    "options": [
      "Muter une copie simple détachée du tableau",
      "Trier les nœuds DOM directement avec appendChild",
      "Lire la longueur du tableau dans la console",
      "Appeler list.push(newItem) sur le tableau réactif"
    ],
    "correctIndex": 3,
    "explanation": "Les méthodes de mutation de tableau sont interceptées par le proxy réactif. push notifie donc les effets comme le rendu v-for qui ont lu le tableau.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 349,
    "type": "theoretical",
    "question": "Que fait le modificateur .trim sur un input texte avec v-model ?",
    "options": [
      "Il supprime les espaces environnants de la valeur liée lors de la saisie",
      "Il supprime tous les espaces dans la valeur, y compris les espaces entre mots",
      "Il supprime le nom du composant dans Devtools",
      "Il valide que la valeur n'a aucun chiffre en tête"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur .trim supprime les espaces en tête et en fin lors de la synchronisation de l'input. Les espaces internes entre mots sont préservés.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 350,
    "type": "theoretical",
    "question": "Une checkbox a v-model=\"agree\" true-value=\"yes\" false-value=\"no\". Lorsqu'elle est cochée, que contient agree ?",
    "options": [
      "Le booléen true",
      "La chaîne \"yes\"",
      "La valeur de l'attribut name de la checkbox",
      "Un tableau contenant \"yes\""
    ],
    "correctIndex": 1,
    "explanation": "true-value et false-value remplacent les booléens par défaut. Cocher la case assigne \"yes\", et la décocher assigne \"no\".",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 351,
    "type": "practical",
    "question": "Un parent rend <Child id=\"card\" title=\"Hello\" />, Child ne déclare qu'une prop title et son template racine est <p>Hi</p>. Quel DOM l'enfant produit-il ?",
    "options": [
      "<p id=\"card\" title=\"Hello\">Hi</p>",
      "<p title=\"Hello\">Hi</p>",
      "<p id=\"card\">Hi</p>",
      "<div id=\"card\"><p>Hi</p></div>"
    ],
    "correctIndex": 2,
    "explanation": "title est consommé comme prop déclarée et n'est pas rendu comme attribut. Le id non déclaré se propage jusqu'à l'élément racine unique.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 352,
    "type": "practical",
    "question": "Quel texte ce paragraphe affiche-t-il ?\n\n```\n<script setup>\nconst html = \"<b>Bold</b>\"\n</script>\n<template><p v-text=\"html\">fallback</p></template>\n```",
    "options": [
      "Bold, rendu avec du balisage gras",
      "Le texte de secours uniquement",
      "Rien, car v-text vide l'élément",
      "Le texte littéral <b>Bold</b>"
    ],
    "correctIndex": 3,
    "explanation": "v-text assigne textContent, les caractères de balisage sont donc affichés littéralement. Le contenu de secours d'origine est remplacé par la valeur comme texte.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 353,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nconst n = 7\n</script>\n<template><p v-pre>{{ n }}</p></template>\n```",
    "options": [
      "{{ n }}",
      "7",
      "undefined",
      "Un paragraphe vide"
    ],
    "correctIndex": 0,
    "explanation": "v-pre empêche la compilation du sous-arbre de l'élément. Les doubles accolades sont traitées comme du texte simple, le littéral {{ n }} est donc affiché.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 354,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après l'affectation ?\n\n```\n<script setup>\nimport { reactive, computed } from \"vue\"\nconst state = reactive({ count: 2 })\nconst doubled = computed(() => state.count * 2)\nstate.count = 4\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "8",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le computed a lu state.count, il dépend donc de cette propriété. Définir count à 4 l'invalide et la lecture suivante calcule 8.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 355,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après le remplacement ?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value = { n: 9 }\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "9",
      "Une erreur dans la console"
    ],
    "correctIndex": 2,
    "explanation": "shallowRef suit le remplacement de .value lui-même. Assigner un nouvel objet déclenche les dépendants, et le template déballe le ref pour lire n comme 9.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 356,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst target = { n: 1 }\nconst a = reactive(target)\nconst b = reactive(target)\nconsole.log(a === b)\n</script>\n```",
    "options": [
      "false, car chaque appel enveloppe séparément",
      "undefined, car les proxies ne peuvent pas être comparés",
      "true uniquement dans les builds de développement",
      "true, car Vue met en cache un proxy par cible"
    ],
    "correctIndex": 3,
    "explanation": "Vue met en cache le proxy qu'il crée pour un objet cible. Appeler reactive() à nouveau sur la même cible renvoie le proxy mis en cache identique.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 357,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après l'affectation ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst d = computed({ get: () => n.value * 10, set: (v) => { n.value = v - 1 } })\nd.value = 10\n</script>\n<template><p>{{ n }}</p></template>\n```",
    "options": [
      "9",
      "10",
      "100",
      "2"
    ],
    "correctIndex": 0,
    "explanation": "Assigner à un computed inscriptible appelle son setter avec 10. Le setter stocke v - 1, n devient donc 9.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 358,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ count: 2 })\nwatch(() => s.count, (now, before) => console.log(now, before))\ns.count = 5\n</script>\n```",
    "options": [
      "2 5",
      "5 2",
      "5 5",
      "Rien n'est journalisé"
    ],
    "correctIndex": 1,
    "explanation": "La source getter est réévaluée après le changement de count. Le callback reçoit la nouvelle valeur 5 et la valeur précédente 2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 359,
    "type": "practical",
    "question": "Lorsque show passe à false, qu'est-ce qui est journalisé dans l'ordre ?\n\n```\n<script setup>\nimport { ref, onBeforeUnmount, onUnmounted } from \"vue\"\nconst show = ref(true)\nonBeforeUnmount(() => console.log(\"before\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><Child v-if=\"show\" /></template>\n```",
    "options": [
      "unmounted, before",
      "before uniquement",
      "before, unmounted",
      "unmounted uniquement"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount s'exécute pendant que l'instance existe encore, avant le démontage. onUnmounted s'exécute ensuite après le retrait du composant.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "v-if"
    ]
  },
  {
    "id": 360,
    "type": "practical",
    "question": "Un enfant reçoit max-count=\"4\" et déclare maxCount comme Number. Que rend {{ maxCount }} ?",
    "options": [
      "\"4\" comme un rendu vide",
      "undefined, car les noms ne correspondent pas",
      "Une erreur de validation de prop arrête le rendu",
      "\"4\""
    ],
    "correctIndex": 3,
    "explanation": "Les attributs statiques arrivent comme chaînes, et max-count en kebab-case se mappe vers la prop camelCase maxCount. Le template rend donc 4.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 361,
    "type": "practical",
    "question": "Quelle valeur la liaison title du parent contient-elle après l'émission de l'enfant ?\n\n```\n<script setup>\nconst title = defineModel(\"title\")\ntitle.value = \"New\"\n</script>\n<template><p>child</p></template>\n```",
    "options": [
      "\"New\", via l'événement update:title",
      "\"Old\", car les modèles sont en lecture seule",
      "undefined, car les modèles nommés utilisent un slot",
      "true, la valeur de checkbox par défaut"
    ],
    "correctIndex": 0,
    "explanation": "defineModel(\"title\") crée un ref inscriptible pour la prop title. Y assigner émet update:title, la liaison v-model:title du parent reçoit donc \"New\".",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 362,
    "type": "practical",
    "question": "Un parent écrit <Card><template #header><h2>Top</h2></template><p>Body</p></Card>. Que rend Card avec <slot name=\"header\">H</slot><slot>B</slot> ?",
    "options": [
      "HBody, car les templates nommés sont ignorés",
      "TopBody, avec le template header dans le slot nommé",
      "BodyTop, car le contenu par défaut se rend en premier",
      "Top uniquement, car les slots nommés remplacent le défaut"
    ],
    "correctIndex": 1,
    "explanation": "Le template #header remplit le slot nommé header, remplaçant son fallback H. Le contenu Body direct remplit le slot par défaut après lui.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 363,
    "type": "practical",
    "question": "Un parent fournit un ref count et un descendant l'injecte et exécute count.value++. Le parent a initialement rendu 0. Que rend-il maintenant ?",
    "options": [
      "0, car les refs injectés sont des copies",
      "undefined, car provide ne peut pas contenir de refs",
      "1, car le même objet ref a été fourni",
      "2, car provide et l'incrément s'appliquent tous les deux"
    ],
    "correctIndex": 2,
    "explanation": "provide stocke l'objet ref exact passé. Muter son .value dans un descendant met donc à jour chaque consommateur de ce ref, y compris le parent.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 364,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après que n.value passe à 4 ?\n\n```\n<script setup>\nimport { ref, computed, toValue } from \"vue\"\nfunction useDouble(source) { return computed(() => toValue(source) * 2) }\nconst n = ref(3)\nconst d = useDouble(n)\nn.value = 4\n</script>\n<template><p>{{ d }}</p></template>\n```",
    "options": [
      "3",
      "6",
      "4",
      "8"
    ],
    "correctIndex": 3,
    "explanation": "toValue déballe le ref passé dans le getter du computed. Le computed dépend donc de n et recalcule 8 après l'affectation.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 365,
    "type": "practical",
    "question": "Le parent rend <Counter v-model=\"total\" /> avec total commençant à 1, et l'enfant incrémente sa valeur defineModel une fois au clic. Que rend le parent après le clic ?",
    "options": [
      "2",
      "1",
      "0",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les refs defineModel sont synchronisés avec la liaison du parent. Incrémenter le modèle de l'enfant émet update:modelValue, total devient donc 2 dans le parent.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 366,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(85)\n</script>\n<template><p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>Bronze</p></template>\n```",
    "options": [
      "Gold",
      "Silver",
      "Bronze",
      "Gold et Silver"
    ],
    "correctIndex": 1,
    "explanation": "La première condition est fausse et la condition v-else-if est vraie. Seule la branche Silver est rendue.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "directives"
    ]
  },
  {
    "id": 367,
    "type": "practical",
    "question": "Quel texte est rendu ?\n\n```\n<script setup>\n</script>\n<template><span v-for=\"n in 3\" :key=\"n\">{{ n }}</span></template>\n```",
    "options": [
      "012",
      "333",
      "123",
      "Une erreur, les plages nécessitent un tableau"
    ],
    "correctIndex": 2,
    "explanation": "Les plages numériques dans v-for commencent à 1. Itérer 3 donne les alias 1, 2 et 3, rendus dans l'ordre.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 368,
    "type": "practical",
    "question": "Après avoir cliqué le span interne, qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div @click.self=\"n++\"><span>inner</span></div><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "0"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur .self ignore les événements dont la cible est un descendant. Cliquer le span remonte à travers le div mais n'exécute pas son gestionnaire.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 369,
    "type": "practical",
    "question": "Quel style en ligne est rendu ?\n\n```\n<script setup>\nconst size = \"14px\"\n</script>\n<template><div :style=\"{ fontSize: size }\">x</div></template>\n```",
    "options": [
      "font-size: 14px",
      "fontSize: 14px comme attribut",
      "font-size: size",
      "Aucun style, les chaînes sont des valeurs invalides"
    ],
    "correctIndex": 0,
    "explanation": "Les clés de style en camelCase sont appliquées comme propriétés CSS. fontSize se rend donc comme style en ligne font-size avec la valeur 14px.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 370,
    "type": "practical",
    "question": "Que contient picked avant toute interaction utilisateur ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([\"b\"])\n</script>\n<template><select multiple v-model=\"picked\"><option value=\"a\">A</option><option value=\"b\">B</option></select></template>\n```",
    "options": [
      "\"b\", une seule chaîne",
      "[\"b\"], un tableau de valeurs sélectionnées",
      "2, l'indice de l'option",
      "true, la valeur de checkbox par défaut"
    ],
    "correctIndex": 1,
    "explanation": "Un select multiple lie toujours un tableau de valeurs d'options sélectionnées. Le tableau initial [\"b\"] sélectionne l'option de valeur b.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 371,
    "type": "practical",
    "question": "Deux Teleport ciblent tous deux body, l'un contenant First et l'autre Second, dans cet ordre de template. Dans quel ordre apparaissent-ils à la fin de body ?",
    "options": [
      "Second, puis First",
      "Entrelacés avec leurs parents logiques",
      "First, puis Second",
      "Seul le second teleport est conservé"
    ],
    "correctIndex": 2,
    "explanation": "Les nœuds téléportés sont ajoutés à la cible dans l'ordre de rendu des composants Teleport. Plusieurs teleports vers une même cible conservent donc l'ordre du template.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 372,
    "type": "practical",
    "question": "Le contenu externe est résolu, mais un enfant async d'un Suspense interne imbriqué est toujours en attente. Qu'est-ce qui est affiché ?",
    "options": [
      "Le fallback externe remplace toute la page",
      "Le contenu externe plus le fallback du Suspense interne à l'emplacement de l'enfant",
      "Une page blanche jusqu'à la résolution de l'enfant interne",
      "L'enfant interne rendu sans ses données"
    ],
    "correctIndex": 1,
    "explanation": "La frontière imbriquée est indépendante de la frontière externe. Le contenu externe reste visible pendant que le fallback interne occupe la place de l'enfant en attente.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 373,
    "type": "practical",
    "question": "Avec <KeepAlive :max=\"1\">, TabA incrémente un compteur local jusqu'à 5, l'utilisateur bascule vers TabB, puis revient à TabA. Quel compteur TabA affiche-t-il ?",
    "options": [
      "0, car la mise en cache de TabB a évincé TabA sous max=1",
      "5, car KeepAlive met en cache pour toujours",
      "NaN, car l'état local est perdu globalement",
      "undefined, car TabA n'est pas enregistré"
    ],
    "correctIndex": 0,
    "explanation": "max=1 ne conserve que le composant mis en cache le plus récent. Mettre TabB en cache évince TabA, revenir à TabA monte donc une instance neuve avec son compteur initial.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 374,
    "type": "practical",
    "question": "Avec <Transition mode=\"in-out\"> échangeant des éléments via v-if, quelle transition s'exécute en premier ?",
    "options": [
      "L'ancien élément sort, puis le nouveau entre",
      "Les deux transitions sont ignorées",
      "L'ancien élément entre à nouveau avant de sortir",
      "Le nouvel élément entre, puis l'ancien élément sort"
    ],
    "correctIndex": 3,
    "explanation": "in-out retarde la sortie jusqu'à la fin de l'entrée. L'élément entrant s'anime donc avant que l'élément sortant ne commence à partir.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-if"
    ]
  },
  {
    "id": 375,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé au montage ?\n\n```\n<script setup>\nconst vMark = { mounted: (el, binding) => console.log(String(binding.modifiers.right)) }\n</script>\n<template><p v-mark.right>x</p></template>\n```",
    "options": [
      "\"right\"",
      "undefined",
      "true",
      "\"x\""
    ],
    "correctIndex": 2,
    "explanation": "Les modificateurs sont collectés comme drapeaux booléens sur binding.modifiers. Le modificateur .right est présent, modifiers.right vaut donc true.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "directives"
    ]
  },
  {
    "id": 376,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu lorsque deux mixins définissent tous deux data x ?\n\n```\n<script>\nconst a = { data: () => ({ x: 10 }) }\nconst b = { data: () => ({ x: 20 }) }\nexport default { mixins: [a, b], template: \"{{ x }}\" }\n</script>\n```",
    "options": [
      "10",
      "undefined",
      "30",
      "20"
    ],
    "correctIndex": 3,
    "explanation": "Les options data des mixins sont fusionnées dans l'ordre, les mixins ultérieurs écrasant les antérieurs pour la même clé. Le second mixin fournit donc x comme 20.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 377,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après le montage ?\n\n```\n<script>\nexport default {\n  data() { return { n: 0 } },\n  methods: { add() { this.n++ } },\n  mounted() { const add = this.add; add() }\n}\n</script>\n<template>{{ n }}</template>\n```",
    "options": [
      "1",
      "0",
      "undefined",
      "Une erreur indiquant que this est undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les méthodes de l'Options API sont liées à l'instance du composant. Détacher la méthode dans une variable garde this fonctionnel, add() incrémente donc n à 1.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "components"
    ]
  },
  {
    "id": 378,
    "type": "practical",
    "question": "Qu'est-ce qui est affiché pendant que le setup async est en attente ?\n\n```\n<script setup>\nconst user = await fetch(\"/api/user\").then((r) => r.json())\n</script>\n<template><p>{{ user.name }}</p></template>\n```",
    "options": [
      "Le nom d'utilisateur tiré d'un JSON partiel",
      "Le fallback Suspense défini par une frontière ancêtre",
      "Un paragraphe vide",
      "L'appel fetch lui-même rendu comme texte"
    ],
    "correctIndex": 1,
    "explanation": "Un await de premier niveau rend setup asynchrone, le composant est donc une dépendance Suspense. Les ancêtres affichent leur fallback jusqu'à la résolution de la promesse de setup.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 379,
    "type": "practical",
    "question": "Un SFC a <style module>.title { color: red; }</style> et le template utilise :class=\"$style.title\". Quelle classe l'élément reçoit-il ?",
    "options": [
      "Toujours la classe littérale \"title\"",
      "Exactement la classe \"module-title\"",
      "Un nom de classe scopée généré mappé depuis title",
      "Aucune classe, car les modules ne fonctionnent qu'en script simple"
    ],
    "correctIndex": 2,
    "explanation": "Les modules CSS hachent les noms de classes pour éviter les collisions. $style.title recherche le nom généré pour la classe title définie dans le module.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 380,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value = 6\n</script>\n<template><p>{{ state.n }}</p></template>\n```",
    "options": [
      "1",
      "undefined",
      "Une chaîne d'objet ref",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Le ref renvoyé par toRefs écrit dans la source réactive. Définir n.value à 6 définit donc state.n à 6.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 381,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après l'écriture imbriquée tentée ?\n\n```\n<script setup>\nimport { readonly } from \"vue\"\nconst ro = readonly({ nested: { n: 1 } })\nro.nested.n = 2\n</script>\n<template><p>{{ ro.nested.n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "NaN"
    ],
    "correctIndex": 0,
    "explanation": "Les proxies readonly profonds protègent les objets imbriqués aussi bien que la racine. L'écriture imbriquée est ignorée en développement avec un avertissement, laissant 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 382,
    "type": "practical",
    "question": "Après que n passe à 1 et que le DOM s'évacue, que journalise l'effet post-flush ?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nconst el = ref(null)\nwatchEffect(() => { if (el.value) console.log(el.value.textContent) }, { flush: \"post\" })\nn.value = 1\n</script>\n<template><p ref=\"el\">{{ n }}</p></template>\n```",
    "options": [
      "0 uniquement, car les effets post ignorent la première mise à jour",
      "1, lu depuis le DOM après la mise à jour",
      "Rien, car el est un ref de template",
      "undefined, car watchEffect n'a pas accès au DOM"
    ],
    "correctIndex": 1,
    "explanation": "Un effet post-flush s'exécute après la mise à jour du DOM du composant. À ce moment, le textContent du paragraphe reflète la nouvelle valeur 1.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 383,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé dans l'ordre ?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(\"a\")\nnextTick(() => console.log(\"b\"))\nconsole.log(\"c\")\n</script>\n```",
    "options": [
      "a, b, c",
      "b, a, c",
      "a, c, b",
      "c, b, a"
    ],
    "correctIndex": 2,
    "explanation": "Les deux journaux synchrones s'exécutent d'abord dans l'ordre des instructions. Le callback nextTick est mis en file après l'évacuation courante, b se journalise donc en dernier.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 384,
    "type": "practical",
    "question": "Pour la route courante /posts/9/comments, qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>\n```",
    "options": [
      "\"posts\"",
      "\"comments\"",
      "undefined",
      "\"9\""
    ],
    "correctIndex": 3,
    "explanation": "L'enregistrement de route /posts/:id/comments capture le segment médian comme paramètre id. Lire route.params.id rend donc 9.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "templates"
    ]
  },
  {
    "id": 385,
    "type": "practical",
    "question": "Que rend store.count après l'incrément ?\n\n```\n<script setup>\nimport { storeToRefs } from \"pinia\"\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nconst { count } = storeToRefs(store)\ncount.value++\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "Le count de départ plus un",
      "Le count de départ inchangé",
      "undefined, car les refs ne peuvent pas écrire dans les stores",
      "NaN, car count est un getter"
    ],
    "correctIndex": 0,
    "explanation": "Les refs de storeToRefs restent liés à l'état du store. Incrémenter count.value incrémente le count du store, le template lit donc la nouvelle valeur.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "ref"
    ]
  },
  {
    "id": 386,
    "type": "practical",
    "question": "Dans Vue Devtools en développement, un développeur modifie un ref de composant de 2 à 7 dans le panneau d'état. Que rend l'application ?",
    "options": [
      "Toujours 2, car les modifications Devtools sont uniquement visuelles",
      "7, car la valeur réactive en direct a été changée",
      "Rien, car la modification démonte le composant",
      "Une erreur, car l'état ne peut changer que depuis le code"
    ],
    "correctIndex": 1,
    "explanation": "Devtools écrit dans l'état réactif en direct en développement. Les composants dépendant de ce ref se re-rendent avec la valeur modifiée.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 387,
    "type": "practical",
    "question": "Que renvoie wrapper.findAll(\"li\").length après le montage ?\n\n```\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<ul><li>a</li><li>b</li><li>c</li></ul>\" })\n</script>\n```",
    "options": [
      "1",
      "undefined",
      "3",
      "Un DOMNodeList de longueur 0"
    ],
    "correctIndex": 2,
    "explanation": "findAll renvoie un tableau de wrappers pour chaque élément correspondant. Le template contient trois éléments li, sa longueur est donc 3.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "templates"
    ]
  },
  {
    "id": 388,
    "type": "practical",
    "question": "Quelle chaîne html contient-il ?\n\n```\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"server\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>\n```",
    "options": [
      "\"<p></p>\"",
      "Le code source de la fonction de rendu compilée",
      "L'URL du bundle client",
      "\"<p>server</p>\""
    ],
    "correctIndex": 3,
    "explanation": "renderToString rend l'application SSR en chaîne HTML sur le serveur. La valeur de données server apparaît donc dans le balisage du paragraphe.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "templates"
    ]
  },
  {
    "id": 389,
    "type": "practical",
    "question": "Quelle URL cette page Nuxt gère-t-elle ?\n<!-- pages/users/[id].vue -->\n\n```\n<template><p>User</p></template>\n```",
    "options": [
      "/users/7, avec 7 comme paramètre id",
      "/users/[id] littéralement",
      "/7/users comme chemin inversé",
      "Aucune URL, les fichiers entre crochets sont des routes API"
    ],
    "correctIndex": 0,
    "explanation": "Les segments entre crochets dans le répertoire pages deviennent des paramètres dynamiques. pages/users/[id].vue correspond à /users/7 avec id valant 7.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 390,
    "type": "practical",
    "question": "Avec un fichier .env contenant VITE_TITLE=Shop, qu'est-ce qui est journalisé en dev ?\n\n```\n<script>\nconsole.log(import.meta.env.VITE_TITLE)\n</script>\n```",
    "options": [
      "undefined, car les fichiers env sont réservés au build",
      "\"Shop\"",
      "\"VITE_TITLE\"",
      "Un objet de toutes les variables d'environnement"
    ],
    "correctIndex": 1,
    "explanation": "Vite charge les valeurs .env pour les variables préfixées par VITE_. import.meta.env.VITE_TITLE contient donc la chaîne Shop en dev et au build.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 391,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après le remplacement de .value ?\n\n```\n<script setup>\nimport { shallowRef } from \"vue\"\nconst list = shallowRef([{ id: 1 }, { id: 2 }])\nlist.value = [{ id: 9 }]\n</script>\n<template><p>{{ list[0].id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "9",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Remplacer le tableau entier est exactement ce que shallowRef suit. Le nouvel premier élément a pour id 9, le template rend donc 9.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 392,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après le montage ?\n\n```\n<script setup>\nimport { ref, onMounted } from \"vue\"\nconst child = ref(null)\nonMounted(() => console.log(child.value.n))\n</script>\n<template><Child ref=\"child\" /></template>\n```",
    "options": [
      "Un avertissement Vue et undefined, toujours",
      "\"Child\"",
      "Le HTML du template de l'enfant",
      "5, la valeur que Child a exposée avec defineExpose"
    ],
    "correctIndex": 3,
    "explanation": "Un ref de template donne au parent le proxy d'instance de l'enfant après le montage. Les valeurs exposées avec defineExpose, comme n = 5, y sont lisibles.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 393,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après la mutation imbriquée ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst s = ref({ n: 1 })\nconst doubled = computed(() => s.value.n * 2)\ns.value.n = 2\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "2",
      "undefined",
      "Une erreur, les refs ne peuvent pas contenir d'objets"
    ],
    "correctIndex": 0,
    "explanation": "ref() convertit profondément les valeurs objets, s.value.n est donc réactif. Le computed en dépend et recalcule à 4 après l'écriture imbriquée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "computed"
    ]
  },
  {
    "id": 394,
    "type": "practical",
    "question": "Quelle longueur est rendue après les push ?\n\n```\n<script setup>\nimport { reactive } from \"vue\"\nconst list = reactive([])\nlist.push(\"a\")\nlist.push(\"b\", \"c\")\n</script>\n<template><p>{{ list.length }}</p></template>\n```",
    "options": [
      "1",
      "3",
      "2",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "push est une méthode de mutation de tableau interceptée sur le proxy réactif. Un push ajoute a, le second ajoute b et c, donnant une longueur de 3.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 395,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(2)\nconst doubled = computed(() => base.value * 2)\nconst tripled = computed(() => doubled.value * 3)\n</script>\n<template><p>{{ tripled }}</p></template>\n```",
    "options": [
      "2",
      "4",
      "12",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "Les propriétés calculées peuvent dépendre d'autres propriétés calculées. doubled vaut 4, tripled calcule donc 4 * 3 = 12.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 396,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après le changement vers 9 ?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nconst stop = watch(n, (v) => console.log(v))\nstop()\nn.value = 9\n</script>\n```",
    "options": [
      "9",
      "0 puis 9",
      "Une erreur due à l'appel de stop deux fois",
      "Rien, car le watcher a été arrêté"
    ],
    "correctIndex": 3,
    "explanation": "watch renvoie un handle d'arrêt qui démonte l'effet. Changer n ensuite n'invoque plus le callback, rien n'est donc journalisé.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 397,
    "type": "practical",
    "question": "Un parent rend <Child /> sans count, et Child déclare count avec une valeur par défaut de 5. Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nconst { count } = defineProps({ count: { type: Number, default: 5 } })\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "5",
      "undefined",
      "0",
      "La chaîne \"default\""
    ],
    "correctIndex": 0,
    "explanation": "Lorsque le parent omet la prop, Vue applique la valeur par défaut déclarée. count se rend donc comme 5.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 398,
    "type": "practical",
    "question": "Quelle charge l'écouteur parent reçoit-il après le clic ?\n\n```\n<script setup>\nconst emit = defineEmits([\"select\"])\n</script>\n<template><button @click=\"emit('select', { id: 3 })\">Pick</button></template>\n```",
    "options": [
      "Le nombre 3 directement",
      "L'objet { id: 3 }",
      "Le MouseEvent du clic",
      "undefined, les objets ne peuvent pas être émis"
    ],
    "correctIndex": 1,
    "explanation": "Les événements personnalisés portent la charge passée par l'appel emit. Ici l'écouteur reçoit l'objet { id: 3 } comme premier argument.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 399,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nconst u = { name: \"Ada\" }\n</script>\n<template><List v-slot=\"p\">{{ p.user.name }}</List></template>\n```",
    "options": [
      "\"user\"",
      "undefined, les props de slot nécessitent defineProps",
      "\"Ada\", lu depuis l'objet de props du slot scopé",
      "Tout le balisage du composant List"
    ],
    "correctIndex": 2,
    "explanation": "List passe son objet user au slot scopé. Le contenu du parent le reçoit comme p et rend p.user.name, soit Ada.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "props"
    ]
  },
  {
    "id": 400,
    "type": "practical",
    "question": "L'utilisateur tape un espace en tête et en fin autour de hi dans cet input. Que contient text ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.trim=\"text\"><p>{{ text }}</p></template>\n```",
    "options": [
      "\" hi \"",
      "\"hi \"",
      "\" hi\"",
      "\"hi\""
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur .trim supprime les espaces environnants lorsque la valeur de l'input se synchronise avec le modèle. Taper des espaces autour de hi stocke donc simplement hi.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 401,
    "type": "theoretical",
    "question": "Dans defineAsyncComponent({ loader, loadingComponent, delay }), que contrôle l'option delay ?",
    "options": [
      "Combien de temps attendre avant d'afficher le composant de chargement, par défaut 200 ms",
      "Combien de temps le composant reste monté après une navigation",
      "Le délai après lequel le loader est réessayé indéfiniment",
      "Le debounce appliqué aux mises à jour de props dans le composant async"
    ],
    "correctIndex": 0,
    "explanation": "delay définit combien de temps le montage attend avant d'afficher loadingComponent. La valeur par défaut est 200 ms, les chargements rapides font donc rarement clignoter le placeholder.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "suspense"
    ]
  },
  {
    "id": 402,
    "type": "theoretical",
    "question": "Quel template lie dynamiquement le nom d'attribut href depuis une variable ?",
    "options": [
      "<a v-bind:hrefName=\"url\">link</a>",
      "<a v-bind:[attr]=\"url\">link</a>",
      "<a v-bind:{attr}=\"url\">link</a>",
      "<a href:[attr]=\"url\">link</a>"
    ],
    "correctIndex": 1,
    "explanation": "Les crochets autour d'un argument le rendent dynamique. v-bind:[attr] évalue attr pour décider quel nom d'attribut reçoit url.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 403,
    "type": "theoretical",
    "question": "Quel est l'objectif de v-cloak utilisé avec du CSS comme [v-cloak] { display: none } ?",
    "options": [
      "Il chiffre les expressions mustache jusqu'à la fin de l'hydratation",
      "Il rend l'élément une fois et saute les mises à jour futures",
      "Il masque l'élément jusqu'à ce que l'application Vue se soit montée et ait supprimé l'attribut",
      "Il rend l'élément disponible uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Avant le montage de l'application, des mustaches brutes peuvent clignoter à l'écran. v-cloak permet au CSS de masquer le sous-arbre, et Vue supprime l'attribut lorsque l'application prend le relais.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 404,
    "type": "theoretical",
    "question": "Que fait effectScope.stop() pour les effets créés dans scope.run() ?",
    "options": [
      "Il les met en pause jusqu'au tick suivant, puis les reprend automatiquement",
      "Il les convertit en fonctions simples",
      "Il fige leurs valeurs courantes en propriétés data",
      "Il arrête tous ces effets et leurs scopes enfants pour qu'ils ne s'exécutent plus"
    ],
    "correctIndex": 3,
    "explanation": "Un scope d'effet regroupe les effets réactifs pour qu'ils soient disposés ensemble. Appeler stop() démonte chaque effet enregistré pendant que le scope était actif.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 405,
    "type": "theoretical",
    "question": "Que renvoie unref(someRef) ?",
    "options": [
      "La valeur déballée si un ref est donné, sinon l'argument inchangé",
      "Un nouveau ref enveloppant la même valeur sous-jacente",
      "Un proxy readonly de l'argument",
      "Uniquement l'élément DOM vers lequel un ref de template pointe"
    ],
    "correctIndex": 0,
    "explanation": "unref est l'équivalent programmatique du déballage en template. Il lit .value pour les refs et laisse passer les valeurs simples intactes.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 406,
    "type": "theoretical",
    "question": "Que renvoie toRaw(reactiveProxy) ?",
    "options": [
      "Un clone profond sans réactivité obtenu par copie",
      "L'objet cible d'origine derrière le proxy",
      "Une version readonly du proxy",
      "Une copie superficielle dont les écritures déclenchent encore les effets"
    ],
    "correctIndex": 1,
    "explanation": "toRaw récupère l'objet cible stocké derrière un proxy réactif. Muter cet objet brut contourne entièrement la notification de dépendances.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 407,
    "type": "theoretical",
    "question": "La chaîne A dépend de B, et B dépend d'un ref. Le ref change. Que se passe-t-il avant la prochaine lecture de A ?",
    "options": [
      "A se recalcule immédiatement pendant l'écriture, même s'il n'est jamais lu",
      "B est écarté et A lit le ref directement",
      "B et A sont tous deux marqués dirty, lire A recalcule donc via B",
      "Les chaînes de computed sont aplaties en une seule valeur simple"
    ],
    "correctIndex": 2,
    "explanation": "L'invalidation se propage à travers les dépendances computed. L'écriture du ref rend B dirty, ce qui rend A dirty, et la prochaine lecture de A recalcule la chaîne.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 408,
    "type": "theoretical",
    "question": "Dans watch(source, (current, previous, onCleanup) => ...), quand le callback onCleanup est-il invoqué ?",
    "options": [
      "Uniquement lorsque le composant se démonte, jamais lors des changements de source",
      "Immédiatement après le retour du callback du watcher",
      "Avant la première exécution du watcher, pour réinitialiser son état",
      "Avant la ré-exécution du callback pour un nouveau changement, ou lorsque le watcher s'arrête"
    ],
    "correctIndex": 3,
    "explanation": "onCleanup enregistre le démontage pour l'exécution courante du watcher, comme l'annulation d'un fetch. Vue l'appelle avant la prochaine exécution et lorsque le watcher est arrêté.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 409,
    "type": "theoretical",
    "question": "Que peut faire un hook errorCaptured avec une erreur venant d'un descendant ?",
    "options": [
      "Il reçoit l'erreur et peut renvoyer false pour arrêter sa propagation plus haut",
      "Il ne peut que journaliser et ne peut jamais affecter la propagation",
      "Il remplace automatiquement l'erreur par un résultat de rendu réussi",
      "Il n'est invoqué que pour les erreurs lancées pendant le streaming SSR"
    ],
    "correctIndex": 0,
    "explanation": "errorCaptured est le hook de frontière d'erreur du cycle de vie des composants. Renvoyer false arrête la remontée de l'erreur vers les ancêtres.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 410,
    "type": "theoretical",
    "question": "Une prop est déclarée avec type [Boolean, String] et passée comme attribut statique vide. Quelle valeur l'enfant reçoit-il ?",
    "options": [
      "La chaîne vide, car les attributs statiques sont toujours des chaînes",
      "true, car Boolean apparaît avant String dans la liste de types",
      "undefined, car la valeur est ambiguë",
      "false, car les attributs vides se convertissent en false"
    ],
    "correctIndex": 1,
    "explanation": "La conversion booléenne d'un attribut vide dépend de l'ordre des types. Lorsque Boolean précède String, la valeur vide se convertit en true plutôt que de rester une chaîne vide.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 411,
    "type": "theoretical",
    "question": "Un parent ajoute @click à un composant qui ne déclare pas click dans ses emits. Où cet écouteur atterrit-il ?",
    "options": [
      "Il est abandonné avec un avertissement en développement",
      "Il devient le contenu du slot par défaut de l'enfant",
      "Il se propage comme écouteur natif sur l'élément racine de l'enfant",
      "Il est converti en prop nommée click"
    ],
    "correctIndex": 2,
    "explanation": "Les écouteurs pour des événements non déclarés sont des attributs fallthrough. Ils s'attachent à l'élément racine, contrairement aux emits déclarés que l'enfant invoque explicitement.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 412,
    "type": "theoretical",
    "question": "Dans quel scope le contenu d'un slot est-il compilé et évalué ?",
    "options": [
      "À l'intérieur de l'enfant, en utilisant les liaisons setup de l'enfant",
      "Dans un scope global partagé par parent et enfant",
      "Uniquement sur le serveur, quel que soit l'endroit où il se rend",
      "Dans le scope du template parent où le contenu a été écrit"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de slot est écrit par le parent, ses expressions se résolvent donc contre les liaisons du parent. L'enfant choisit uniquement où le contenu compilé est placé.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 413,
    "type": "theoretical",
    "question": "Un composant intermédiaire fournit theme=\"blue\" alors qu'un ancêtre a fourni theme=\"red\". Qu'injecte un descendant profond ?",
    "options": [
      "La valeur de l'ancêtre le plus proche, \"blue\"",
      "La valeur de l'ancêtre racine, \"red\", car les racines l'emportent",
      "Une erreur, car les clés dupliquées sont ambiguës",
      "Un tableau des deux valeurs fournies"
    ],
    "correctIndex": 0,
    "explanation": "L'injection remonte depuis le descendant et s'arrête au fournisseur le plus proche pour la clé. La valeur intermédiaire masque donc celle de l'ancêtre.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 414,
    "type": "theoretical",
    "question": "Deux composants appellent chacun useCounter() depuis un composable qui crée un ref à l'intérieur. Comment leurs compteurs sont-ils liés ?",
    "options": [
      "Ils partagent un compteur stocké sur la fonction composable",
      "Chaque appel crée un état indépendant pour cette instance de composant",
      "Ils partagent l'état uniquement si les deux composants sont frères",
      "Le second appel écrase l'état du premier composant"
    ],
    "correctIndex": 1,
    "explanation": "L'état réactif créé dans le corps du composable appartient à cet appel. Des appels séparés dans des composants séparés produisent donc des refs sans rapport.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 415,
    "type": "theoretical",
    "question": "Un groupe radio a v-model=\"picked\" et chaque radio a une valeur. Lorsque le second radio est sélectionné, que contient picked ?",
    "options": [
      "Le booléen true",
      "L'indice 1 du radio sélectionné",
      "L'attribut value du radio sélectionné",
      "Un tableau contenant la valeur sélectionnée"
    ],
    "correctIndex": 2,
    "explanation": "Un radio v-model unique lie la valeur du radio coché, pas un booléen. Sélectionner le second radio assigne sa valeur à picked.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 416,
    "type": "theoretical",
    "question": "Pourquoi utiliser un wrapper <template v-if=\"ok\"> autour de plusieurs éléments ?",
    "options": [
      "Il crée un div wrapper dans le DOM autour du groupe",
      "Il met les éléments en cache pour qu'ils ne se re-rendent jamais",
      "Il diffère le rendu jusqu'au tick suivant",
      "Il regroupe les éléments sous une condition sans ajouter d'élément DOM"
    ],
    "correctIndex": 3,
    "explanation": "Un élément template est invisible dans le DOM de sortie. Envelopper des enfants dans template v-if applique une condition au groupe sans nœud supplémentaire.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 417,
    "type": "theoretical",
    "question": "Pour v-for=\"(value, key, index) in object\", dans quel ordre les alias reçoivent-ils pour chaque entrée ?",
    "options": [
      "La valeur de l'entrée, puis sa clé, puis son indice",
      "La clé de l'entrée, puis sa valeur, puis son indice",
      "L'indice, puis sa clé, puis sa valeur",
      "Seuls key et value existent ; un troisième alias est une erreur"
    ],
    "correctIndex": 0,
    "explanation": "L'itération d'objet passe la valeur en premier, à l'image de l'ordre value-first des tableaux. Key et (pour les objets) index suivent comme deuxième et troisième alias.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 418,
    "type": "theoretical",
    "question": "Que requiert @keydown.enter.exact=\"save\" pour exécuter le gestionnaire ?",
    "options": [
      "Toute frappe de touche pendant que la touche Ctrl est maintenue",
      "La touche Entrée, sans aucune autre touche modificateur système enfoncée",
      "Entrée uniquement lorsqu'un champ de formulaire a perdu le focus",
      "Un keyup après Entrée, jamais un keydown"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur de touche .enter filtre sur la touche Entrée. Ajouter .exact requiert en outre qu'aucun modificateur système comme Ctrl ne soit enfoncé.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 419,
    "type": "theoretical",
    "question": "Dans la syntaxe tableau pour :class, quelles entrées peuvent être mélangées ?",
    "options": [
      "Uniquement des chaînes simples ; les objets doivent être convertis d'abord",
      "Uniquement des nombres, qui deviennent des indices de classe",
      "Des chaînes, des objets et des tableaux imbriqués combinés dans une même liste",
      "Rien d'autre que des variables déjà déclarées comme listes de classes"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs de classe sont normalisées récursivement. Un tableau peut librement mélanger chaînes, objets conditionnels et tableaux imbriqués pour différentes parties de la liste de classes.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 420,
    "type": "theoretical",
    "question": "Un <option> dans un select utilise :value=\"{ id: 1 }\" au lieu d'une valeur statique. Que contient la sélection du modèle ?",
    "options": [
      "La chaîne \"[object Object]\"",
      "L'indice d'option 0",
      "Un avertissement puis undefined",
      "L'objet { id: 1 } lui-même, préservant son identité"
    ],
    "correctIndex": 3,
    "explanation": "Lier avec :value assigne la valeur JavaScript réelle, pas sa forme chaîne. Sélectionner cette option place donc l'objet dans le v-model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 421,
    "type": "theoretical",
    "question": "Que rend Teleport en place lorsque sa prop disabled est true ?",
    "options": [
      "Ses enfants à leur emplacement logique dans l'arbre parent",
      "Rien du tout, le contenu est supprimé",
      "Une copie du contenu aux deux emplacements",
      "Uniquement le contenu du slot de secours"
    ],
    "correctIndex": 0,
    "explanation": "disabled transforme Teleport en passe-plat qui garde les enfants là où ils se rendraient naturellement. Le réactiver les déplace à nouveau vers la cible.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 422,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'une dépendance async dans Suspense rejette pendant setup ?",
    "options": [
      "Suspense rend automatiquement son fallback pour toujours",
      "L'erreur se propage à la gestion d'erreurs au lieu d'être attrapée par Suspense lui-même",
      "La promesse est réessayée silencieusement jusqu'à sa réussite",
      "Seul le slot de fallback reçoit le message d'erreur comme texte"
    ],
    "correctIndex": 1,
    "explanation": "Suspense coordonne l'état en attente mais n'attrape pas les erreurs. Une dépendance async échouée remonte par la chaîne normale de gestion d'erreurs.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 423,
    "type": "theoretical",
    "question": "KeepAlive include=\"Home,Settings\" fait correspondre les composants mis en cache par quoi ?",
    "options": [
      "La position DOM de chaque composant dans l'arbre",
      "L'ordre de premier montage des composants",
      "Le nom du composant, depuis l'option name ou le nom de fichier SFC",
      "Leurs chemins de route, depuis la table du routeur"
    ],
    "correctIndex": 2,
    "explanation": "include et exclude sont comparés aux noms de composants. Les SFC reçoivent un nom déduit de leur fichier, et defineOptions peut en définir un explicitement.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 424,
    "type": "theoretical",
    "question": "Avec <Transition :css=\"false\">, que doivent faire les hooks enter/leave JavaScript pour terminer la transition ?",
    "options": [
      "Renvoyer le nouvel élément pour que Vue puisse l'échanger",
      "Appeler done() (ou renvoyer une promesse) lorsque l'animation se termine",
      "Déclencher manuellement un événement DOM transitionend",
      "Définir l'opacité de l'élément via un ref pour que Vue le remarque"
    ],
    "correctIndex": 3,
    "explanation": "css: false désactive les classes CSS gérées par Vue. Les hooks JS personnalisés contrôlent alors le moment et signalent l'achèvement en invoquant le callback done.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 425,
    "type": "theoretical",
    "question": "Une directive personnalisée est définie comme une fonction simple : directive(el, binding) { ... }. Quels hooks cette fonction couvre-t-elle ?",
    "options": [
      "mounted et updated, comme raccourci pour les deux",
      "beforeMount uniquement, sur le serveur",
      "created et destroyed, depuis la nomenclature Options API",
      "Chaque hook, y compris unmounted et getSSRProps"
    ],
    "correctIndex": 0,
    "explanation": "Une directive à valeur fonction est un raccourci que Vue appelle sur mounted et sur updated. La forme objet est nécessaire pour les autres hooks du cycle de vie.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 426,
    "type": "theoretical",
    "question": "Un mixin définit data comme une fonction renvoyant { count: 0 }. Que reçoit chaque composant utilisant le mixin ?",
    "options": [
      "Un seul objet count partagé entre toutes les instances",
      "Son propre objet data neuf par instance de composant",
      "Une constante de compilation copiée dans le bundle",
      "Une version readonly de l'objet renvoyé"
    ],
    "correctIndex": 1,
    "explanation": "Les fonctions data de mixin s'exécutent par instance, comme les fonctions data de composant. Chaque composant reçoit donc son propre objet plutôt qu'un état partagé.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 427,
    "type": "theoretical",
    "question": "Dans l'option watch de l'Options API, quels arguments un handler reçoit-il lorsque la valeur surveillée change ?",
    "options": [
      "Uniquement l'instance du composant, via this",
      "L'objet événement qui a causé le changement",
      "La nouvelle valeur et la valeur précédente, avec this lié à l'instance",
      "Un seul tableau de chaque valeur surveillée jusqu'ici"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers watch reflètent la signature du callback watch de composition. Ils reçoivent la nouvelle valeur en premier et l'ancienne en second, avec this comme instance.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 428,
    "type": "theoretical",
    "question": "Avec la déstructuration de props de Vue 3.5 comme const { count } = defineProps([\"count\"]), que reste-t-il vrai lorsque le parent met à jour count ?",
    "options": [
      "La déstructuration casse toujours la réactivité, les props doivent donc être utilisées entières",
      "count devient un snapshot simple en une seule fois dans tous les builds",
      "Le compilateur lance une erreur, car déstructurer les props n'est pas pris en charge",
      "La liaison déstructurée reste réactive et se met à jour avec la prop"
    ],
    "correctIndex": 3,
    "explanation": "Vue moderne compile les props déstructurées pour qu'elles restent des références réactives vers l'objet props. Un template lisant count voit donc les valeurs mises à jour.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 429,
    "type": "theoretical",
    "question": "Que déclare <script setup generic=\"T extends { id: number }\"> dans un SFC ?",
    "options": [
      "Un paramètre de type générique pour les props et slots du composant",
      "Un type global disponible pour chaque composant de l'application",
      "Un validateur d'exécution qui s'exécute à chaque mise à jour de prop",
      "Une famille de polices CSS générique pour les styles scopés"
    ],
    "correctIndex": 0,
    "explanation": "L'attribut generic ajoute des paramètres de type à un composant script setup. Ils peuvent contraindre props et emits dans des SFC sensibles à TypeScript.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 430,
    "type": "theoretical",
    "question": "Depuis Vue 3.3, quelle forme de source supplémentaire toRef accepte-t-il en plus d'un objet et d'une clé ?",
    "options": [
      "Une référence d'élément DOM uniquement",
      "Une fonction getter, créant un ref lié en lecture seule",
      "Une chaîne JSON décrivant le chemin de propriété",
      "Un proxy d'instance de composant"
    ],
    "correctIndex": 1,
    "explanation": "toRef peut envelopper un getter comme source, le normalisant comme toValue. Le ref résultant se met à jour à chaque changement des valeurs lues dans le getter.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 431,
    "type": "theoretical",
    "question": "Comment le code peut-il vérifier à l'exécution si une valeur est un proxy readonly ?",
    "options": [
      "En appelant isProxy dessus et en comparant des chaînes",
      "En tentant une écriture et en attrapant l'erreur",
      "Avec isReadonly(value)",
      "En vérifiant value.__readonly === true"
    ],
    "correctIndex": 2,
    "explanation": "isReadonly renvoie true pour les proxies readonly profonds et superficiels. C'est la vérification d'exécution prise en charge plutôt que l'inspection de drapeaux internes.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 432,
    "type": "theoretical",
    "question": "Un watchEffect lit flag.value ? a.value : b.value. Après un seul basculement de flag, quelles dépendances la prochaine exécution collecte-t-elle ?",
    "options": [
      "Tous les refs du composant, quelle que soit la branche",
      "Uniquement les refs lus avant le basculement, pour toujours",
      "Aucune, car les changements de branche arrêtent le suivi",
      "Uniquement les propriétés réellement lues dans la nouvelle exécution, abandonnant la branche inutilisée"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect re-suit les dépendances à chaque exécution. Après le basculement de branche, seules les propriétés lues dans la dernière exécution restent des dépendances.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 433,
    "type": "theoretical",
    "question": "Immédiatement après le basculement d'un ref v-if, pourquoi le nouvel élément est-il absent d'un querySelector synchrone ?",
    "options": [
      "Les mises à jour du DOM sont async et regroupées, elles s'évacuent donc après le code courant",
      "Les éléments v-if sont dans le shadow DOM et invisibles aux requêtes",
      "Le basculement supprime l'élément du document définitivement",
      "querySelector ne peut pas s'exécuter dans script setup du tout"
    ],
    "correctIndex": 0,
    "explanation": "Vue planifie les rendus de façon asynchrone et regroupe les mutations. Attendre nextTick laisse l'évacuation se faire avant que le code lise le DOM mis à jour.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 434,
    "type": "theoretical",
    "question": "Dans Vue Router, que contrôle une fonction scrollBehavior sur le routeur ?",
    "options": [
      "Si la page utilise un défilement doux pour les événements de molette",
      "La position de défilement de la fenêtre appliquée lors de la navigation",
      "La vitesse de chargement paresseux des chunks de route",
      "L'ordre d'exécution des gardes de route pendant la navigation"
    ],
    "correctIndex": 1,
    "explanation": "scrollBehavior s'exécute lors de la navigation et peut renvoyer une position pour le navigateur. Les applications l'utilisent pour restaurer des positions sauvegardées ou défiler vers le haut sur les nouvelles pages.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 435,
    "type": "theoretical",
    "question": "Que fait store.$patch({ count: 5 }) dans Pinia ?",
    "options": [
      "Il remplace la définition du store à l'exécution",
      "Il envoie count au serveur comme requête PATCH",
      "Il fusionne les changements d'état donnés dans l'état du store",
      "Il réinitialise le store à son état initial"
    ],
    "correctIndex": 2,
    "explanation": "$patch applique un état partiel (ou une fonction mutatrice) au store. C'est un helper de mutation à côté de l'assignation directe et des actions typées.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 436,
    "type": "theoretical",
    "question": "Que la timeline de Vue Devtools peut-elle généralement enregistrer pendant l'exécution d'une application en développement ?",
    "options": [
      "Les erreurs de production signalées par les utilisateurs finaux",
      "Les paquets réseau entre navigateur et serveur",
      "La sortie de build du pipeline de plugins Vite",
      "Les événements de composants et les navigations du routeur dans l'ordre chronologique"
    ],
    "correctIndex": 3,
    "explanation": "L'onglet timeline liste les événements du framework au fil du temps, y compris les emits de composants et l'activité du routeur. Cliquer une entrée affiche sa charge pour le débogage.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vue-router"
    ]
  },
  {
    "id": 437,
    "type": "theoretical",
    "question": "Dans un test Vue Test Utils, pourquoi await wrapper.trigger(\"click\") est-il couramment attendu avant les assertions ?",
    "options": [
      "Trigger renvoie une promesse qui se résout après l'évacuation des mises à jour Vue",
      "Les handlers de clic ne s'exécutent qu'après un délai fixe d'une seconde",
      "Les assertions ne peuvent pas s'exécuter pendant que le wrapper existe",
      "Trigger monte le composant paresseusement au premier await"
    ],
    "correctIndex": 0,
    "explanation": "Les helpers d'événement renvoient des promesses liées au nextTick de Vue. Les attendre garantit que les mises à jour réactives du DOM sont évacuées avant d'affirmer sur le rendu.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 438,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque l'hydratation cliente produit un DOM différent du HTML serveur ?",
    "options": [
      "Vue garde silencieusement le DOM serveur et ignore l'application cliente",
      "Vue avertit du décalage et re-rend/remplace le contenu affecté côté client",
      "Le serveur est notifié et re-rend la page",
      "L'hydratation réussit toujours car les templates sont identiques"
    ],
    "correctIndex": 1,
    "explanation": "L'hydratation attend que le DOM virtuel client corresponde à la sortie serveur. Les décalages produisent des avertissements et le client corrige le DOM en rendant son propre arbre.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 439,
    "type": "theoretical",
    "question": "Qu'est-ce que useFetch est conçu pour gérer dans Nuxt au-delà d'un simple appel fetch ?",
    "options": [
      "L'extraction CSS pour les styles rendus côté serveur",
      "La compilation des routes serveur en îlots clients",
      "La récupération de données consciente du SSR avec mise en cache de la charge et refs réactifs",
      "La création de stores Pinia depuis les paramètres de route"
    ],
    "correctIndex": 2,
    "explanation": "useFetch s'exécute sur le serveur et le client, stocke les résultats dans la charge Nuxt et renvoie des refs réactifs data, pending et error pour la page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 440,
    "type": "theoretical",
    "question": "Que fait @vitejs/plugin-vue dans une configuration Vite plus Vue typique ?",
    "options": [
      "Il remplace l'exécution Vue par un moteur de rendu serveur",
      "Il minifie les modules CSS dans les builds de production",
      "Il génère des tables de routes depuis le dossier pages",
      "Il compile les SFC .vue et fournit le remplacement à chaud de modules pour eux"
    ],
    "correctIndex": 3,
    "explanation": "Le plugin Vue officiel de Vite transforme les composants monofichier en modules exécutables. En développement, il câble aussi les mises à jour HMR conscientes des SFC.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 441,
    "type": "theoretical",
    "question": "Comment le hoisting statique du compilateur Vue aide-t-il les performances ?",
    "options": [
      "Il sort les vnodes qui ne changent jamais de la fonction de rendu pour qu'ils soient créés une seule fois",
      "Il déplace tout le CSS dans les bundles JavaScript au moment du build",
      "Il hisse les gestionnaires d'événement sur l'objet window",
      "Il télécharge les actifs statiques avant le chargement de tout JavaScript"
    ],
    "correctIndex": 0,
    "explanation": "Le compilateur détecte les arbres vnode sans liaisons dynamiques et les met en cache hors du rendu. Le travail de création pour ces sous-arbres statiques n'a alors lieu qu'une fois.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 442,
    "type": "theoretical",
    "question": "Un composant script setup se rend récursivement pour un nœud d'arbre. Quel nom doit-il porter pour que la récursion se résolve ?",
    "options": [
      "Il doit être enregistré globalement sur l'application",
      "Il a besoin d'un nom, via defineOptions ou le nom de fichier SFC, correspondant à sa balise",
      "La récursion est impossible dans les composants script setup",
      "Il doit être enveloppé dans une frontière Suspense"
    ],
    "correctIndex": 1,
    "explanation": "Un composant peut se référencer par son nom dans son propre template. Dans un SFC, le nom de fichier fournit ce nom, ou defineOptions le définit explicitement.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 443,
    "type": "theoretical",
    "question": "À quoi sert une fabrique customRef ?",
    "options": [
      "Créer des refs adossés à localStorage avec sérialisation automatique",
      "Créer des refs lisibles uniquement sur le serveur",
      "Créer des refs avec un comportement get/set personnalisé, comme des valeurs débouncées",
      "Créer des composants qui se rendent sans élément DOM"
    ],
    "correctIndex": 2,
    "explanation": "customRef remet à la fabrique les fonctions track et trigger. Les développeurs l'utilisent pour des effets comme les entrées débouncées où l'assignation normale de ref ne convient pas.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 444,
    "type": "theoretical",
    "question": "Un enfant assigne directement à une prop déclarée. Que fait Vue en développement ?",
    "options": [
      "Il met à jour automatiquement l'état du parent",
      "Il convertit silencieusement la prop en données locales",
      "Il bloque tout l'arbre de rendu jusqu'à correction",
      "Il avertit que les props sont des données unidirectionnelles en lecture seule, la mutation locale étant déconseillée"
    ],
    "correctIndex": 3,
    "explanation": "Les props circulent dans un seul sens du parent vers l'enfant. Les muter localement casse ce contrat, Vue avertit donc en développement et recommande d'émettre un événement à la place.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 445,
    "type": "theoretical",
    "question": "Dans un v-for, un enfant rend <slot :item=\"entry\" /> une fois par itération. Que reçoit le contenu du parent ?",
    "options": [
      "Une invocation de slot par itération, chacune scopée à l'entrée de cette itération",
      "Une seule invocation avec uniquement la dernière entrée",
      "Le tableau brut d'entrées comme texte simple",
      "Rien, les slots ne peuvent pas apparaître dans les scopes v-for"
    ],
    "correctIndex": 0,
    "explanation": "Les fonctions de slot scopé s'exécutent par position de rendu. Chaque itération de boucle invoque à nouveau le contenu du slot avec l'objet de props de cette itération.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 446,
    "type": "theoretical",
    "question": "Que fait watch(source, cb, { once: true }) dans Vue 3.4 et les versions ultérieures ?",
    "options": [
      "Exécuter cb au plus une fois par tick, en regroupant les changements ultérieurs",
      "Arrêter automatiquement le watcher après sa première invocation",
      "Désactiver le watcher jusqu'à son redémarrage manuel",
      "Exécuter cb uniquement pendant le rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "L'option once rend un watcher à usage unique. Après la première invocation du callback, Vue l'arrête pour que les changements ultérieurs de la source soient ignorés.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 447,
    "type": "theoretical",
    "question": "Pour un composant fraîchement mis en cache par KeepAlive, quand onActivated s'exécute-t-il par rapport à onMounted ?",
    "options": [
      "À la place de onMounted, qui ne s'exécute jamais pour les composants mis en cache",
      "Uniquement après l'éviction du composant du cache",
      "Juste après onMounted à la première présentation, et à chaque réactivation",
      "Jamais, car l'activation est un concept réservé au routeur"
    ],
    "correctIndex": 2,
    "explanation": "onActivated accompagne chaque activation d'un enfant KeepAlive, y compris sa première apparition juste après le montage. Les retours ultérieurs le déclenchent sans remontage.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 448,
    "type": "theoretical",
    "question": "Une liste v-for de composants enfants est réordonnée, et chaque enfant garde son état local dans la position DOM vers laquelle il a déménagé. Quelle stratégie de key empêche cela ?",
    "options": [
      "Utiliser l'indice du tableau comme key, ce qui fige l'état par position",
      "Omettre les keys pour que Vue recrée toujours chaque enfant",
      "Clé par une valeur aléatoire régénérée à chaque rendu",
      "Clé par l'id unique stable de chaque élément pour que l'état voyage avec l'élément"
    ],
    "correctIndex": 3,
    "explanation": "L'identité pour la réutilisation suit la key. Un id stable d'élément fait déplacer par Vue l'instance existante avec son élément, préservant l'état local à la nouvelle position.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 449,
    "type": "theoretical",
    "question": "Pour un <textarea v-model=\"bio\">bio text</textarea>, qu'affiche l'élément lié ?",
    "options": [
      "La valeur v-model, car l'interpolation interne dans textarea est ignorée",
      "Toujours le texte interne littéral, car v-model ne peut pas le lier",
      "Les deux textes concaténés avec un espace",
      "L'attribut placeholder au lieu de tout contenu"
    ],
    "correctIndex": 0,
    "explanation": "Vue lie la valeur du textarea via v-model, le contenu interne écrit n'agit donc pas comme interpolation. La valeur du modèle est ce que le champ affiche.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 450,
    "type": "theoretical",
    "question": "Avec v-model.number, l'utilisateur tape 12px dans un input texte. Quelle valeur le parsing .number stocke-t-il ?",
    "options": [
      "NaN, car la chaîne entière n'est pas numérique",
      "12, car parseFloat garde le préfixe numérique initial",
      "La chaîne inchangée \"12px\"",
      "12000, mis à l'échelle par le nombre de caractères finaux"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur .number utilise parseFloat et ne retombe sur la chaîne d'origine que lorsque le résultat est NaN. parseFloat(\"12px\") stocke donc 12.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 451,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu lorsque view contient Beta ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Beta\")\n</script>\n<template><component :is=\"view\" /></template>\n```",
    "options": [
      "Alpha",
      "Rien, les noms dynamiques nécessitent des imports",
      "Le composant Beta",
      "Le texte littéral Beta"
    ],
    "correctIndex": 2,
    "explanation": "L'attribut is sélectionne le composant enregistré sous le nom Beta. Rendre le composant dynamique affiche donc le contenu Beta.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 452,
    "type": "practical",
    "question": "Avec quels attributs l'ancre se rend-elle ?\n\n```\n<script setup>\nconst attr = \"href\"\nconst url = \"/docs\"\n</script>\n<template><a v-bind:[attr]=\"url\">Docs</a></template>\n```",
    "options": [
      "attr=\"href\" et url=\"/docs\"",
      "href=\"[attr]\"",
      "Aucun attribut, les arguments dynamiques nécessitent des méthodes",
      "href=\"/docs\""
    ],
    "correctIndex": 3,
    "explanation": "L'argument entre crochets évalue attr vers la chaîne href. L'attribut href est ensuite lié à url, donnant href=\"/docs\".",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 453,
    "type": "practical",
    "question": "Avant le montage de l'application, qu'un visiteur voit-il de <p v-cloak>{{ msg }}</p> lorsque le CSS définit [v-cloak] { display: none } ?",
    "options": [
      "Rien, le paragraphe est masqué par le CSS du cloak",
      "Le texte mustache brut {{ msg }}",
      "msg sans aucun style",
      "Un contour de paragraphe vide"
    ],
    "correctIndex": 0,
    "explanation": "La règle display: none s'applique pendant que v-cloak est présent avant le montage. Vue supprime l'attribut après le montage, révélant le paragraphe rendu.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 454,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après scope.stop() et n.value = 2 ?\n\n```\n<script setup>\nimport { ref, watchEffect, effectScope } from \"vue\"\nconst n = ref(0)\nconst scope = effectScope()\nscope.run(() => watchEffect(() => console.log(n.value)))\nscope.stop()\nn.value = 2\n</script>\n```",
    "options": [
      "0 puis 2",
      "0 uniquement",
      "2 uniquement",
      "Rien du tout"
    ],
    "correctIndex": 1,
    "explanation": "L'effet a journalisé 0 pendant son exécution initiale dans le scope. Arrêter le scope le démonte, le changement ultérieur vers 2 ne journalise donc rien.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 455,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { ref, unref } from \"vue\"\nconst n = ref(7)\nconsole.log(unref(n))\n</script>\n```",
    "options": [
      "Une représentation d'objet ref",
      "undefined",
      "7",
      "Une erreur sur l'accès privé à .value"
    ],
    "correctIndex": 2,
    "explanation": "unref lit .value lorsque son argument est un ref. Le journaliser affiche donc le nombre sous-jacent 7.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 456,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après la mutation brute ?\n\n```\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconst raw = toRaw(s)\nraw.n = 5\n</script>\n<template><p>{{ s.n }}</p></template>\n```",
    "options": [
      "5, car raw et le proxy partagent le stockage et se mettent à jour",
      "undefined, car les objets bruts ne peuvent pas se rendre",
      "NaN, car le proxy perd sa cible",
      "1 dans un rendu mis en cache, car l'écriture brute n'a déclenché aucun effet"
    ],
    "correctIndex": 3,
    "explanation": "L'objet brut et le proxy partagent les mêmes données, mais seules les écritures via le proxy notifient les effets. Aucune mise à jour n'est planifiée, le paragraphe rendu affiche donc toujours l'ancien 1 jusqu'à un changement réactif.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 457,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref, computed } from \"vue\"\nconst base = ref(3)\nconst doubled = computed(() => base.value * 2)\nconst quadrupled = computed(() => doubled.value * 2)\n</script>\n<template><p>{{ quadrupled }}</p></template>\n```",
    "options": [
      "12",
      "6",
      "3",
      "24"
    ],
    "correctIndex": 0,
    "explanation": "La chaîne calcule la base multipliée par deux, puis ce résultat multiplié par deux à nouveau. Avec base valant 3, quadrupled rend 12.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "ref"
    ]
  },
  {
    "id": 458,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé dans l'ordre ?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v, _old, onCleanup) => { onCleanup(() => console.log(\"clean\")); console.log(\"run\" + v) })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "run1, run2, clean",
      "run1, clean, run2",
      "clean, run1, run2",
      "run2 uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le premier changement exécute le callback et enregistre son nettoyage. Avant la seconde exécution, Vue invoque ce nettoyage, run1 est donc suivi de clean puis run2.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 459,
    "type": "practical",
    "question": "Child lance une erreur dans mounted. Le errorCaptured du parent journalise \"parent\" et renvoie false ; le errorCaptured du grand-parent journaliserait \"grand\". Qu'est-ce qui est journalisé ?",
    "options": [
      "grand uniquement",
      "parent et grand",
      "parent uniquement",
      "Rien, les erreurs dans mounted sont avalées"
    ],
    "correctIndex": 2,
    "explanation": "Renvoyer false depuis errorCaptured arrête la propagation. Le parent journalise et gère l'erreur, le hook du grand-parent n'est donc pas appelé.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 460,
    "type": "practical",
    "question": "Un enfant déclare flag avec le type [Boolean, String]. Le parent écrit <Child flag />. Que rend l'enfant pour flag ?",
    "options": [
      "\"\"",
      "undefined",
      "false",
      "true"
    ],
    "correctIndex": 3,
    "explanation": "Un attribut vide est converti en booléen lorsque Boolean précède String dans la déclaration de type. flag reçoit donc true.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 461,
    "type": "practical",
    "question": "La racine de Child est un <button>Hi</button> et ne déclare aucun emit. Le parent met @click=\"n++\" sur Child avec n à 0. Après le clic, qu'est-ce qui se rend ?",
    "options": [
      "1",
      "0",
      "undefined",
      "Le gestionnaire de clic devient une prop à la place"
    ],
    "correctIndex": 0,
    "explanation": "click n'est pas un emit déclaré, l'écouteur se propage donc jusqu'au bouton racine de l'enfant. Le cliquer exécute le gestionnaire du parent et incrémente n à 1.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 462,
    "type": "practical",
    "question": "Le parent a label = \"P\", l'enfant a son propre label = \"C\", et le contenu de slot du parent est {{ label }}. Qu'est-ce qui est rendu dans le slot ?",
    "options": [
      "C, car le contenu de slot utilise le scope de l'enfant",
      "P, car le contenu de slot se compile dans le scope du parent",
      "PC, les deux liaisons fusionnées",
      "undefined, car label n'est pas une prop de slot"
    ],
    "correctIndex": 1,
    "explanation": "Le contenu de slot est compilé là où il est écrit. Les doubles accolades lisent la liaison label du parent, rendant P quel que soit l'état de l'enfant.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 463,
    "type": "practical",
    "question": "La racine fournit theme \"red\", un composant médian fournit theme \"blue\", et une feuille injecte theme. Que rend la feuille ?",
    "options": [
      "\"red\"",
      "Une erreur de fournisseur ambigu",
      "\"blue\"",
      "Les deux valeurs jointes"
    ],
    "correctIndex": 2,
    "explanation": "L'injection se résout vers le fournisseur ancêtre le plus proche. Le blue du composant médian masque le red de la racine pour ses descendants.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 464,
    "type": "practical",
    "question": "Les composants A et B appellent chacun useCounter(), qui crée son propre ref. A incrémente une fois. Que rendent A et B ?",
    "options": [
      "A rend 1 et B rend 1",
      "A rend 0 et B rend 1",
      "A rend 1 et B rend 0",
      "Les deux rendent undefined"
    ],
    "correctIndex": 2,
    "explanation": "Chaque appel de composable crée un état réactif neuf scopé à cet appel. Incrémenter le compteur de A laisse celui de B à sa valeur initiale 0.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 465,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu pour picked lorsque le radio de valeur \"b\" est celui coché ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref(\"b\")\n</script>\n<template><label><input type=\"radio\" value=\"a\" v-model=\"picked\"> A</label><label><input type=\"radio\" value=\"b\" v-model=\"picked\"> B</label><p>{{ picked }}</p></template>\n```",
    "options": [
      "b",
      "true",
      "1",
      "[\"b\"]"
    ],
    "correctIndex": 0,
    "explanation": "Un groupe radio lie la valeur du radio coché plutôt qu'un booléen. picked rend donc b.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 466,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu lorsque ok est true ?\n\n```\n<script setup>\nconst ok = true\n</script>\n<template><template v-if=\"ok\"><span>A</span><span>B</span></template></template>\n```",
    "options": [
      "Uniquement A",
      "A et B sans élément wrapper",
      "Un élément template les contenant tous les deux",
      "Rien, template v-if nécessite une key"
    ],
    "correctIndex": 1,
    "explanation": "Template v-if regroupe les spans sous une condition sans créer de wrapper DOM. Les deux spans se rendent en place.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "templates"
    ]
  },
  {
    "id": 467,
    "type": "practical",
    "question": "Quel texte est rendu ?\n\n```\n<script setup>\n</script>\n<template><span v-for=\"(v, k) in { a: 1, b: 2 }\" :key=\"k\">{{ k }}={{ v }} </span></template>\n```",
    "options": [
      "1=a 2=b ",
      "a b ",
      "a=1 b=2 ",
      "b=2 a=1 "
    ],
    "correctIndex": 2,
    "explanation": "L'itération d'objet alias la valeur en premier et la clé en second. Chaque entrée rend donc sa clé suivie de sa valeur dans l'ordre d'insertion.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "templates"
    ]
  },
  {
    "id": 468,
    "type": "practical",
    "question": "L'utilisateur appuie sur Ctrl+Entrée dans l'input. Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input @keydown.enter.exact=\"n++\"><p>{{ n }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "Entrée est entièrement ignorée",
      "0, car .exact rejette le modificateur Ctrl supplémentaire"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur .exact requiert qu'aucune touche système ne soit enfoncée en même temps qu'Entrée. Ctrl+Entrée n'exécute donc pas le gestionnaire.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 469,
    "type": "practical",
    "question": "Quel attribut class est rendu ?\n\n```\n<script setup>\n</script>\n<template><div :class=\"[\"base\", { on: true }, { off: false }]\">x</div></template>\n```",
    "options": [
      "base on",
      "base on off",
      "on",
      "base [object Object]"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées du tableau sont normalisées ensemble : la chaîne est toujours incluse et chaque objet ajoute les clés aux valeurs truthy. off est false, la classe est donc base on.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "templates"
    ]
  },
  {
    "id": 470,
    "type": "practical",
    "question": "Les options utilisent :value avec les objets { id: 1 } et { id: 2 }, et picked commence comme le second objet. Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref({ id: 2 })\n</script>\n<template><select v-model=\"picked\"><option :value=\"{ id: 1 }\">One</option><option :value=\"{ id: 2 }\">Two</option></select><p>{{ picked.id }}</p></template>\n```",
    "options": [
      "1",
      "2",
      "undefined",
      "\"[object Object]\""
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs d'option objets sont appariées par identité dans le modèle. picked.id rend donc 2 pour la seconde option sélectionnée.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 471,
    "type": "practical",
    "question": "Où le span apparaît-il dans le DOM lorsque disabled est true ?\n\n```\n<script setup>\n</script>\n<template><div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div></template>\n```",
    "options": [
      "Ajouté à body",
      "Entièrement supprimé du DOM",
      "À l'intérieur du div à son emplacement logique",
      "Dupliqué aux deux endroits"
    ],
    "correctIndex": 2,
    "explanation": "Un Teleport désactivé rend ses enfants en place. Le span reste donc dans le div englobant au lieu de déménager vers body.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "components"
    ]
  },
  {
    "id": 472,
    "type": "practical",
    "question": "Un enfant async sous Suspense lance une erreur pendant setup, et un errorCaptured ancêtre journalise \"caught\". Qu'est-ce qui est affiché à la place du fallback ?",
    "options": [
      "Le slot de fallback pour toujours",
      "L'enfant rendu avec des données vides",
      "Une frontière Suspense blanche",
      "Le chemin de gestion d'erreurs s'exécute, avec \"caught\" journalisé par l'ancêtre"
    ],
    "correctIndex": 3,
    "explanation": "Suspense gère l'état en attente, pas les échecs. Le rejet se propage à la gestion d'erreurs, où le hook errorCaptured de l'ancêtre s'exécute.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 473,
    "type": "practical",
    "question": "Avec <KeepAlive include=\"Alpha\">, Alpha définit un texte local, l'utilisateur bascule vers Beta puis revient. Qu'arrive-t-il au texte d'Alpha ?",
    "options": [
      "Il est préservé, car Alpha a été mis en cache",
      "Il se réinitialise, car Beta l'a remplacé",
      "Il devient undefined",
      "Il est copié dans Beta"
    ],
    "correctIndex": 0,
    "explanation": "include fait correspondre Alpha par son nom, KeepAlive met donc son instance en cache. Revenir à Alpha le réactive avec son texte local préservé.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 474,
    "type": "practical",
    "question": "Avec :css=\"false\" et un hook leave qui n'a pas encore appelé done, qu'arrive-t-il à l'élément sortant ?",
    "options": [
      "Il est supprimé immédiatement de toute façon",
      "Il reste jusqu'à ce que le hook appelle done()",
      "Il re-bascule vers l'entrée",
      "Vue attend un tick puis le supprime"
    ],
    "correctIndex": 1,
    "explanation": "Avec les transitions CSS désactivées, le moment du retrait appartient aux hooks. Vue laisse l'élément en place jusqu'à ce que done() signale la fin de la sortie.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "custom-directives"
    ]
  },
  {
    "id": 475,
    "type": "practical",
    "question": "Après que n passe de 0 à 1, que journalise la directive ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\nconst vLog = (el, binding) => console.log(\"updated \" + binding.value)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>\n```",
    "options": [
      "\"updated 0\" uniquement",
      "Rien, les directives fonction ne s'exécutent jamais après le montage",
      "\"updated 1\"",
      "\"mounted 1\""
    ],
    "correctIndex": 2,
    "explanation": "Une directive à valeur fonction est invoquée sur mounted et updated. La mise à jour après que n devient 1 journalise donc updated 1.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "watchers"
    ]
  },
  {
    "id": 476,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script>\nconst mixin = { methods: { label() { return \"from mixin\" } } }\nexport default {\n  mixins: [mixin],\n  template: \"{{ label() }}\"\n}\n</script>\n```",
    "options": [
      "undefined",
      "Une erreur, les mixins ne peuvent pas ajouter de méthodes",
      "\"component\"",
      "\"from mixin\""
    ],
    "correctIndex": 3,
    "explanation": "Les options des mixins fusionnent dans le composant, y compris les méthodes que le composant n'écrase pas. label() renvoie donc la chaîne du mixin.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 477,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé lorsque n passe de 2 à 5 ?\n\n```\n<script>\nexport default {\n  data() { return { n: 2 } },\n  watch: { n(now, before) { console.log(now, before, this.n) } }\n}\n</script>\n```",
    "options": [
      "5 2 5",
      "2 5 2",
      "5 5 5",
      "Rien, les handlers watch n'ont pas de this"
    ],
    "correctIndex": 0,
    "explanation": "Les handlers watch Options reçoivent les valeurs nouvelle et ancienne, avec this lié à l'instance. Après le changement, ils journalisent 5, 2 et le this.n courant de 5.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 478,
    "type": "practical",
    "question": "Le parent change count de 3 à 8. Que rend l'enfant ?\n\n```\n<script setup>\nconst { count } = defineProps([\"count\"])\n</script>\n<template><p>{{ count }}</p></template>\n```",
    "options": [
      "3, figé au moment de la déstructuration",
      "8, car les props déstructurées restent réactives",
      "undefined",
      "Un avertissement et aucune sortie"
    ],
    "correctIndex": 1,
    "explanation": "Dans les builds Vue actuels, les props déstructurées sont compilées en accès réactifs. Le template de l'enfant se re-rend donc avec le nouveau count 8.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 479,
    "type": "practical",
    "question": "Un SFC avec <style module> définit .title { color: red; }. Que met :class=\"$style.title\" sur l'élément ?",
    "options": [
      "La chaîne littérale title",
      "Aucune classe, les modules nécessitent un enregistrement global",
      "Un nom de classe haché généré pour title",
      "Le texte du sélecteur \".title\""
    ],
    "correctIndex": 2,
    "explanation": "Le traitement des modules CSS réécrit les noms de classes pour éviter les collisions. $style.title fournit le nom généré correspondant à la classe title écrite.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "class-style-binding"
    ]
  },
  {
    "id": 480,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après que source.value s'incrémente une fois ?\n\n```\n<script setup>\nimport { ref, toRef } from \"vue\"\nconst source = ref(2)\nconst doubled = toRef(() => source.value * 2)\nsource.value++\n</script>\n<template><p>{{ doubled }}</p></template>\n```",
    "options": [
      "4",
      "undefined",
      "2",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "toRef avec un getter crée un ref lié en lecture seule. Après que source devient 3, doubled recalcule à 6.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 481,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé ?\n\n```\n<script setup>\nimport { readonly, isReadonly } from \"vue\"\nconst ro = readonly({ n: 1 })\nconsole.log(isReadonly(ro), isReadonly({ n: 1 }))\n</script>\n```",
    "options": [
      "true false",
      "false false",
      "true true",
      "undefined undefined"
    ],
    "correctIndex": 0,
    "explanation": "isReadonly détecte spécifiquement les proxies readonly. L'objet enveloppé signale true tandis que l'objet simple signale false.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 482,
    "type": "practical",
    "question": "flag passe à false, puis a change, puis b change. Que journalise l'effet après le basculement ?\n\n```\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst flag = ref(true)\nconst a = ref(0)\nconst b = ref(0)\nwatchEffect(() => console.log(flag.value ? a.value : b.value))\nflag.value = false\na.value = 1\nb.value = 1\n</script>\n```",
    "options": [
      "Deux journaux, pour a puis b",
      "Seul le changement de b journalise 1, car a n'est plus lu",
      "Rien après le basculement",
      "Une erreur sur les dépendances conditionnelles"
    ],
    "correctIndex": 1,
    "explanation": "Chaque exécution re-collecte les dépendances à partir de ce qu'elle lit réellement. Une fois flag à false, l'effet lit b au lieu de a, changer a ne le déclenche donc plus.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 483,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé après un clic ?\n\n```\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst show = ref(false)\nasync function go() { show.value = true; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p v-if=\"show\">New</p></div></template>\n```",
    "options": [
      "null",
      "Une erreur, l'élément n'est pas encore dans le DOM",
      "\"New\", car nextTick a attendu l'évacuation",
      "undefined, toujours"
    ],
    "correctIndex": 2,
    "explanation": "Basculer show planifie un rendu qui s'évacue de façon asynchrone. Attendre nextTick reprend après l'évacuation, la requête trouve donc le nouveau paragraphe.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 484,
    "type": "practical",
    "question": "Avec scrollBehavior renvoyant { top: 0 } sur le routeur, que se passe-t-il lors de la navigation vers une nouvelle page ?",
    "options": [
      "Le changement de route est retardé d'un tick",
      "La page précédente reste défilée sur place",
      "Une nouvelle entrée d'historique est bloquée",
      "La fenêtre défile vers le haut pour la nouvelle page"
    ],
    "correctIndex": 3,
    "explanation": "scrollBehavior décide de la position de défilement pour chaque navigation. Renvoyer top: 0 réinitialise la fenêtre en haut lorsque la nouvelle route se rend.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 485,
    "type": "practical",
    "question": "Que rend le store après $patch ?\n\n```\n<script setup>\nimport { useShop } from \"./stores/shop\"\nconst store = useShop()\nstore.$patch({ count: 5 })\n</script>\n<template><p>{{ store.count }}</p></template>\n```",
    "options": [
      "5",
      "Le count précédent inchangé",
      "undefined, $patch nécessite une fonction",
      "Un objet résultat de requête PATCH"
    ],
    "correctIndex": 0,
    "explanation": "$patch fusionne l'objet d'état partiel dans le store. count devient donc 5 et le template rend la nouvelle valeur.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "reactivity"
    ]
  },
  {
    "id": 486,
    "type": "practical",
    "question": "Un développeur clique un événement de composant dans la timeline Devtools. Quelle information supplémentaire est affichée ?",
    "options": [
      "La taille du bundle de production pour cet événement",
      "La charge avec laquelle cet événement a été émis",
      "Les en-têtes de réponse du serveur",
      "Rien, les entrées de timeline ne sont que des libellés"
    ],
    "correctIndex": 1,
    "explanation": "Les entrées de timeline se développent vers les détails enregistrés pour l'événement. Pour les emits de composants, cela inclut les arguments de charge, ce qui aide à tracer le flux de données.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 487,
    "type": "practical",
    "question": "Que ce test affirme-t-il ?\n\n```\nimport { mount } from \"@vue/test-utils\"\nimport { ref } from \"vue\"\ntest(\"increments\", async () => {\n  const w = mount({ setup() { const n = ref(0); return { n } }, template: \"<button @click=\\\"n++\\\">{{ n }}</button>\" })\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})\n```",
    "options": [
      "Le texte du bouton reste à 0 jusqu'au remontage",
      "Le test ne trouve aucun élément bouton",
      "Que le texte rendu est devenu \"1\" après l'évacuation de la mise à jour",
      "Que trigger lance une erreur pour les clics natifs"
    ],
    "correctIndex": 2,
    "explanation": "trigger renvoie une promesse qui se résout après l'évacuation des mises à jour par Vue. L'attendre laisse l'incrément se rendre, l'assertion lit donc le texte 1.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "event-handling"
    ]
  },
  {
    "id": 488,
    "type": "practical",
    "question": "Le HTML serveur rend un horodatage différent de ce que le client rendrait à l'hydratation. Que fait Vue ?",
    "options": [
      "Il garde le texte serveur silencieusement pour toujours",
      "Il récupère à nouveau la page serveur",
      "Il convertit la page en CSR par rechargement",
      "Il avertit du décalage d'hydratation et met à jour le DOM vers le rendu client"
    ],
    "correctIndex": 3,
    "explanation": "L'hydratation compare l'arbre client au DOM serveur. Un décalage est signalé en développement et le DOM client est corrigé vers sa sortie rendue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "components"
    ]
  },
  {
    "id": 489,
    "type": "practical",
    "question": "Une page Nuxt utilise useFetch pour son titre sur le serveur. Que se passe-t-il lorsque le client hydrate cette page ?",
    "options": [
      "useFetch réutilise les données de charge sérialisées au lieu de récupérer à nouveau",
      "Le client jette le HTML serveur",
      "useFetch ne s'exécute que côté client après l'hydratation",
      "Le titre est récupéré à nouveau à chaque changement de route"
    ],
    "correctIndex": 0,
    "explanation": "useFetch stocke les résultats serveur dans la charge intégrée à la page. Les pages hydratées réutilisent donc ces données sans requête dupliquée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 490,
    "type": "practical",
    "question": "Pendant le développement Vite, un développeur modifie le template d'un SFC ouvert. Que fait le HMR via le plugin Vue ?",
    "options": [
      "Il redémarre le serveur de développement depuis zéro",
      "Il met à jour uniquement ce composant dans le navigateur sans rechargement complet",
      "Il reconstruit tout le bundle de production",
      "Il n'applique les changements qu'après un rafraîchissement manuel"
    ],
    "correctIndex": 1,
    "explanation": "Le plugin Vue pour Vite suit les modules SFC pour les mises à jour à chaud. Modifier un template patche à chaud la page en cours au lieu de la recharger entièrement.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 491,
    "type": "practical",
    "question": "Une page se re-rend de nombreuses fois pendant qu'un bloc d'en-tête entièrement statique ne change jamais. Avec le hoisting statique, qu'arrive-t-il à ce bloc ?",
    "options": [
      "Il est recréé depuis zéro à chaque rendu",
      "Il est déplacé dans un web worker",
      "Son vnode est créé une fois et réutilisé entre les rendus",
      "Il devient uniquement rendu côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le compilateur hisse la création des vnodes statiques hors de la fonction de rendu. Les rendus ultérieurs réutilisent le vnode mis en cache au lieu de reconstruire ce sous-arbre.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "templates"
    ]
  },
  {
    "id": 492,
    "type": "practical",
    "question": "Un TreeNode récursif rend ses enfants avec lui-même, nommé via son nom de fichier SFC. Pour le nœud a avec l'enfant b, quel texte se rend ?",
    "options": [
      "Uniquement a, la récursion s'arrête à un niveau",
      "Une erreur de boucle infinie",
      "Undefined, l'auto-référence nécessite un enregistrement global",
      "a suivi de b, imbriqués par récursion"
    ],
    "correctIndex": 3,
    "explanation": "Le composant résout son propre nom dans son template et se rend une fois par nœud. Le nœud a s'affiche donc suivi de son enfant b.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 493,
    "type": "practical",
    "question": "Un setter customRef utilise setTimeout avant d'assigner et d'appeler trigger. Taper deux valeurs rapidement se termine par la dernière après le délai. Qu'est-ce qui se rend finalement ?",
    "options": [
      "La dernière valeur tapée, après le trigger retardé",
      "Uniquement la première valeur tapée",
      "Rien, customRef ne peut pas être utilisé dans les templates",
      "undefined jusqu'au remontage du composant"
    ],
    "correctIndex": 0,
    "explanation": "Le setter personnalisé retarde à la fois le stockage et le déclenchement. Seul le minuteur déclenche trigger pour notifier les effets, rendant la valeur finale stabilisée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactivity",
      "ref"
    ]
  },
  {
    "id": 494,
    "type": "practical",
    "question": "Un enfant déclare disabled comme Boolean. Le parent écrit <Child disabled />. Que rend {{ disabled }} dans l'enfant ?",
    "options": [
      "\"\"",
      "true",
      "false",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Un attribut nu de prop booléenne est converti en true. L'enfant reçoit et rend donc true pour disabled.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 495,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nconst items = [1, 2]\n</script>\n<template><List v-for=\"item in items\" :key=\"item\" v-slot=\"p\">{{ p.item }}</List></template>\n```",
    "options": [
      "Uniquement 2, la dernière invocation de slot l'emporte",
      "undefined pour les deux slots",
      "1 puis 2, un slot scopé par List",
      "Le tableau items entier deux fois"
    ],
    "correctIndex": 2,
    "explanation": "Chaque instance List rend son slot scopé avec sa propre prop item. Les deux itérations rendent donc 1 puis 2.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 496,
    "type": "practical",
    "question": "Qu'est-ce qui est journalisé au total ?\n\n```\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v), { once: true })\nn.value = 1\nn.value = 2\n</script>\n```",
    "options": [
      "1 et 2",
      "2 uniquement",
      "Une erreur, once n'est pas une option watch",
      "1 uniquement"
    ],
    "correctIndex": 3,
    "explanation": "Avec once à true, le watcher s'arrête après sa première invocation. Passer n à 1 journalise 1, le changement ultérieur vers 2 est ignoré.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "ref"
    ]
  },
  {
    "id": 497,
    "type": "practical",
    "question": "Pour un enfant KeepAlive apparaissant pour la première fois, dans quel ordre ces hooks journalisent-ils ?\n\n```\n<script setup>\nimport { onMounted, onActivated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonActivated(() => console.log(\"activated\"))\n</script>\n<template><p>x</p></template>\n```",
    "options": [
      "mounted, activated",
      "activated, mounted",
      "activated uniquement",
      "mounted uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Un composant fraîchement mis en cache se monte d'abord, puis s'active pour l'affichage. Seules les réactivations ultérieures journalisent activated sans nouveau mounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 498,
    "type": "practical",
    "question": "Les éléments [A, B] avec des keys d'id stables sont inversés, et A avait un état de compteur local de 3. Où est cet état après l'inversion ?",
    "options": [
      "Perdu, car le réordonnancement réinitialise les composants",
      "Avec l'élément A à sa nouvelle position, car la key suit l'élément",
      "Fixé à la première position quel que soit l'élément",
      "Copié sur A et B"
    ],
    "correctIndex": 1,
    "explanation": "La réutilisation est appariée par key, l'instance portant l'état se déplace donc avec son élément. Après l'inversion, l'état du compteur de A voyage avec A.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "components"
    ]
  },
  {
    "id": 499,
    "type": "practical",
    "question": "Qu'affiche le textarea ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst bio = ref(\"from model\")\n</script>\n<template><textarea v-model=\"bio\">inner text</textarea></template>\n```",
    "options": [
      "\"inner text\"",
      "Les deux textes joints",
      "\"from model\"",
      "Un champ vide"
    ],
    "correctIndex": 2,
    "explanation": "v-model lie la valeur du textarea depuis le modèle, écrasant le contenu interne écrit. Le champ affiche donc from model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 500,
    "type": "practical",
    "question": "L'utilisateur tape 12px dans cet input, modélisé avec v-model.number. Qu'est-ce qui est rendu ?\n\n```\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(\"\")\n</script>\n<template><input v-model.number=\"n\"><p>{{ n }}</p></template>\n```",
    "options": [
      "\"12px\"",
      "NaN",
      "Un paragraphe vide",
      "12"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur .number analyse avec parseFloat, qui lit le préfixe numérique initial. Taper 12px stocke et rend donc 12.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 501,
    "type": "theoretical",
    "question": "Dans un template, quelle balise résout un composant importé sous le nom `UserCard` dans un SFC ?",
    "options": [
      "<UserCard /> ou <user-card />",
      "<usercard> uniquement, en minuscules et sans trait d'union",
      "<user_card />",
      "<div data-component=\"UserCard\">"
    ],
    "correctIndex": 0,
    "explanation": "Vue résout les noms en PascalCase et en kebab-case vers le même composant importé, donc les deux orthographes fonctionnent, tandis qu'un mot simple en minuscules est traité comme un élément natif.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 502,
    "type": "theoretical",
    "question": "Pourquoi `<input>` compte-t-il comme un élément natif plutôt que comme un composant dans un template ?",
    "options": [
      "Parce que les inputs ne peuvent pas avoir d'événements",
      "Parce qu'il est en minuscules, sans trait d'union et non enregistré",
      "Parce que les composants doivent être écrits en TypeScript",
      "Parce que le navigateur interdit les balises enfants sur cet élément"
    ],
    "correctIndex": 1,
    "explanation": "La résolution cherche une liaison enregistrée ou importée dont la forme PascalCase/kebab correspond ; une balise ordinaire en minuscules retombe sur un élément HTML natif.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "templates"
    ]
  },
  {
    "id": 503,
    "type": "theoretical",
    "question": "Que change `defineOptions({ name: \"UserCard\" })` dans `<script setup>` ?",
    "options": [
      "Il enregistre le composant globalement",
      "Il style l'élément racine du composant",
      "Il donne au SFC un nom de composant explicite pour les devtools, la récursivité et la correspondance KeepAlive",
      "Il rend toutes les props obligatoires"
    ],
    "correctIndex": 2,
    "explanation": "L'option name définit le nom du composant utilisé par Vue Devtools, par include/exclude de KeepAlive et par la résolution récursive, sans changer le rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 504,
    "type": "theoretical",
    "question": "Deux instances du même composant sont montées. Quel est le rapport entre leur état local par défaut ?",
    "options": [
      "Elles partagent un seul objet de données",
      "Elles partagent leur état uniquement si on leur donne la même key",
      "La deuxième instance copie la première après le montage",
      "Chaque instance obtient son propre état, car data/setup s'exécute par instance"
    ],
    "correctIndex": 3,
    "explanation": "Chaque instance de composant exécute son propre setup/data, donc l'état local mutable est isolé, sauf si le parent partage délibérément un objet réactif.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "reactivity"
    ]
  },
  {
    "id": 505,
    "type": "theoretical",
    "question": "Dans `<component :is=\"current\" />`, que contrôle la liaison `is` ?",
    "options": [
      "La définition du composant à rendre dynamiquement",
      "Si le composant est visible",
      "Uniquement la key de l'élément pour le diffing des listes",
      "Le mode d'affichage CSS"
    ],
    "correctIndex": 0,
    "explanation": "La prop `is` sélectionne le composant (nom, définition ou balise native) que le composant dynamique rend, ce qui permet à un seul placeholder d'échanger des types de composants.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 506,
    "type": "theoretical",
    "question": "Pourquoi les templates SFC peuvent-ils utiliser des balises auto-fermantes comme `<Child />`, même pour des composants avec des enfants dans les templates DOM ?",
    "options": [
      "L'auto-fermeture est toujours analysée comme void dans les chaînes HTML",
      "Dans les SFC, le template est précompilé, donc les balises de composant auto-fermantes sont autorisées",
      "Vue ignore la balise fermante, donc toute balise peut s'auto-fermer",
      "Seuls les éléments natifs peuvent s'auto-fermer"
    ],
    "correctIndex": 1,
    "explanation": "Les templates SFC précompilés ne sont pas soumis à l'analyse des éléments void du HTML, donc `<Child />` est sûr ; dans les templates in-DOM, il faut utiliser une balise fermante explicite.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 507,
    "type": "theoretical",
    "question": "Un parent passe `class=\"wide\"` à un enfant multi-root. Où va la classe ?",
    "options": [
      "Elle est abandonnée avec un avertissement",
      "Elle est appliquée à chaque élément racine",
      "Elle est appliquée à tous les éléments racines par héritage",
      "Elle devient automatiquement une prop"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs de fallthrough sont hérités par toutes les racines du fragment d'un composant multi-root, contrairement à un composant single-root où la cible est unique et claire.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 508,
    "type": "theoretical",
    "question": "Que devient un listener comme `@click` sur un composant qui ne le déclare pas dans emits ?",
    "options": [
      "Il est abandonné",
      "Vue génère toujours une erreur en production",
      "Il devient une prop nommée click",
      "Il retombe sur l'élément racine comme listener natif"
    ],
    "correctIndex": 3,
    "explanation": "Les listeners non déclarés retombent sur l'élément racine, car emits ne retire leur nom du fallthrough que lorsqu'ils sont déclarés.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "emits"
    ]
  },
  {
    "id": 509,
    "type": "theoretical",
    "question": "Pourquoi le PascalCase est-il recommandé pour les balises de composants dans les SFC ?",
    "options": [
      "Le HTML met les noms de balises en minuscules dans les templates précompilés, donc le PascalCase reste sans ambiguïté",
      "Vue rejette le kebab-case dans les SFC",
      "Les navigateurs exigent des custom elements en majuscules",
      "Le PascalCase active le scoping CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les templates précompilés préservent la casse, donc le PascalCase signale clairement un composant et évite la confusion avec des éléments minuscules natifs ou inconnus.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 510,
    "type": "theoretical",
    "question": "Quel est le rôle du `name` d'un composant dans la correspondance include/exclude de KeepAlive ?",
    "options": [
      "Il doit être égal au chemin du fichier",
      "Il est comparé au nom du composant, qui peut venir de defineOptions ou du nom de fichier du SFC",
      "Il est comparé à la première classe CSS",
      "Il ne compte qu'en production"
    ],
    "correctIndex": 1,
    "explanation": "KeepAlive fait correspondre des noms, donc un nom de composant explicite ou inféré détermine si une instance est mise en cache ou exclue.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "keep-alive"
    ]
  },
  {
    "id": 511,
    "type": "theoretical",
    "question": "Que peut être une expression JavaScript à l'intérieur de `{{ ... }}` dans un template ?",
    "options": [
      "N'importe quelle instruction, y compris `if`",
      "Uniquement le nom d'un ref réactif",
      "Une seule expression, appelant éventuellement des fonctions ou utilisant un ternaire",
      "Uniquement des littéraux de chaîne"
    ],
    "correctIndex": 2,
    "explanation": "Le contenu des moustaches doit être une seule expression, car il est évalué en une valeur ; des instructions comme `if` ne peuvent pas produire directement cette valeur.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 512,
    "type": "theoretical",
    "question": "Où `v-html` peut-il être utilisé en sécurité vu son risque XSS ?",
    "options": [
      "Partout où une entrée utilisateur est affichée",
      "Il échappe automatiquement les scripts",
      "Uniquement dans une balise <script>",
      "Uniquement avec du HTML de confiance ou assaini, car il insère du balisage brut"
    ],
    "correctIndex": 3,
    "explanation": "v-html analyse la chaîne comme du HTML plutôt que comme du texte, donc une entrée non fiable devient du balisage et peut exécuter un contenu injecté si elle n'est pas assainie.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 513,
    "type": "theoretical",
    "question": "Que fait `v-text` différemment de `{{ value }}` ?",
    "options": [
      "Il définit textContent, en remplaçant tout contenu enfant",
      "Il rend du HTML",
      "Il évalue le nom de l'attribut",
      "Il ne fonctionne que sur les éléments <input>"
    ],
    "correctIndex": 0,
    "explanation": "v-text assigne textContent, donc le balisage de la valeur reste littéral et les enfants existants sont remplacés par la valeur texte unique.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 514,
    "type": "theoretical",
    "question": "L'interpolation `{{ ... }}` peut-elle être utilisée pour la valeur d'un attribut ?",
    "options": [
      "Oui, partout où un attribut apparaît",
      "Non, les attributs exigent `v-bind`, car les moustaches sont réservées au texte",
      "Uniquement pour les attributs class",
      "Uniquement si l'attribut est déjà dynamique"
    ],
    "correctIndex": 1,
    "explanation": "Les moustaches ne fonctionnent que dans les nœuds texte ; les valeurs d'attributs doivent utiliser `:attr=\"expr\"` pour que Vue puisse définir l'attribut comme une liaison.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 515,
    "type": "theoretical",
    "question": "Que se passe-t-il si une expression de template lève une erreur pendant le rendu ?",
    "options": [
      "Vue rend silencieusement un texte vide",
      "Vue réessaie avec le rendu serveur",
      "L'erreur se propage à la gestion d'erreurs et le rendu de ce sous-arbre échoue",
      "Seul un avertissement est affiché en production"
    ],
    "correctIndex": 2,
    "explanation": "Les expressions de template sont du JavaScript ordinaire évalué pendant le rendu, donc une exception suit la propagation normale des erreurs jusqu'aux handlers app/errorCaptured.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 516,
    "type": "theoretical",
    "question": "En quoi se compile le raccourci `:title=\"msg\"` ?",
    "options": [
      "Un slot nommé title",
      "`v-on:title=\"msg\"`",
      "Un attribut littéralement nommé `:title`",
      "`v-bind:title=\"msg\"`"
    ],
    "correctIndex": 3,
    "explanation": "Le deux-points est le raccourci de v-bind, donc la valeur de l'expression est liée à l'attribut title plutôt qu'écrite comme texte statique.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 517,
    "type": "theoretical",
    "question": "En quoi se compile le raccourci `@click=\"save\"` ?",
    "options": [
      "`v-on:click=\"save\"`",
      "`v-bind:click=\"save\"`",
      "Une classe dynamique nommée click",
      "`v-if:click=\"save\"`"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe @ est le raccourci de v-on, qui attache save comme handler de l'événement click.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "event-handling"
    ]
  },
  {
    "id": 518,
    "type": "theoretical",
    "question": "Pourquoi les expressions de template ont-elles accès aux liaisons setup de premier niveau sans préfixe ?",
    "options": [
      "Les templates s'exécutent dans le scope global",
      "Le template est compilé dans le scope de setup",
      "Vue les copie dans window",
      "`<script setup>` expose automatiquement ses liaisons de premier niveau à son propre template"
    ],
    "correctIndex": 1,
    "explanation": "Le compilateur SFC expose les liaisons de premier niveau de setup au scope du template, donc les refs et les fonctions peuvent être référencés directement par leur nom.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "composition-api"
    ]
  },
  {
    "id": 519,
    "type": "theoretical",
    "question": "Lequel n'est PAS valide comme expression de template ?",
    "options": [
      "`count + 1`",
      "`user.name.toUpperCase()`",
      "`count++` comme bloc d'instructions",
      "`ok ? \"yes\" : \"no\"`"
    ],
    "correctIndex": 2,
    "explanation": "Les affectations avec ++ peuvent apparaître, mais un bloc d'instructions ne peut pas produire la valeur unique dont une interpolation a besoin ; les expressions s'évaluent en un seul résultat.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 520,
    "type": "theoretical",
    "question": "Comment Vue traite-t-il une valeur `null` ou `undefined` dans `{{ value }}` ?",
    "options": [
      "Il affiche le mot \"undefined\"",
      "Il rend la valeur précédente",
      "Il lève une erreur de rendu",
      "Il ne rend rien (texte vide)"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs interpolées nullish sont normalisées en texte vide, donc une valeur optionnelle absente laisse un nœud texte vide.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 521,
    "type": "theoretical",
    "question": "Qu'est-ce qu'une directive dans les templates Vue ?",
    "options": [
      "Un attribut spécial préfixé par `v-` qui applique un comportement réactif quand sa valeur change",
      "Un sélecteur CSS",
      "Un hook de cycle de vie",
      "Un type de prop de composant"
    ],
    "correctIndex": 0,
    "explanation": "Les directives réagissent à leur expression liée et à l'élément du DOM, en appliquant un comportement comme une liaison, un rendu conditionnel ou un effet personnalisé.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 522,
    "type": "theoretical",
    "question": "Que fait `v-bind` quand sa valeur est `false` pour un attribut booléen comme `disabled` ?",
    "options": [
      "Il définit disabled=\"false\", ce qui désactive quand même",
      "Il retire/omet l'attribut",
      "Il définit l'attribut à la chaîne \"false\"",
      "Il collecte l'attribut sur le parent"
    ],
    "correctIndex": 1,
    "explanation": "Les liaisons d'attributs booléens sont omises quand elles valent false, pour que l'élément ne soit pas désactivé par la simple présence de l'attribut.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 523,
    "type": "theoretical",
    "question": "Que reçoit la valeur de `v-on` quand elle est utilisée avec des modificateurs comme `.prevent` ?",
    "options": [
      "Uniquement une chaîne d'instruction inline",
      "Un flag booléen",
      "Une fonction handler d'événement avec le comportement du modificateur appliqué",
      "Un slot"
    ],
    "correctIndex": 2,
    "explanation": "v-on enveloppe le handler pour que des modificateurs comme preventDefault ou stopPropagation s'exécutent autour du handler/de l'expression fourni.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "event-handling"
    ]
  },
  {
    "id": 524,
    "type": "theoretical",
    "question": "Quelle est la différence entre `v-if` et `v-show` au niveau du DOM ?",
    "options": [
      "v-if bascule display ; v-show retire",
      "Aucun des deux n'affecte le DOM",
      "Les deux retirent l'élément",
      "v-if crée/retire l'élément ; v-show bascule display:none"
    ],
    "correctIndex": 3,
    "explanation": "v-if est structurel et détruit/recrée le DOM, tandis que v-show rend toujours et ne change que le style display.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 525,
    "type": "theoretical",
    "question": "Que fait `v-for` à son élément hôte ?",
    "options": [
      "Il répète l'élément (ou son sous-arbre) une fois par élément de la source",
      "Il le rend une fois avec une prop liste",
      "Il le masque quand la liste est vide",
      "Il trie le DOM par ordre alphabétique"
    ],
    "correctIndex": 0,
    "explanation": "v-for rend une copie de l'élément par valeur itérée, ce qui explique pourquoi l'identité par key compte quand les éléments se déplacent.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-for"
    ]
  },
  {
    "id": 526,
    "type": "theoretical",
    "question": "Que fournit `v-model` sur un élément de formulaire ?",
    "options": [
      "Une liaison unidirectionnelle extérieur-vers-intérieur uniquement",
      "Uniquement une liaison bidirectionnelle par défaut (valeur/input plus modificateurs)",
      "La soumission automatique du formulaire",
      "Un slot pour les messages de validation"
    ],
    "correctIndex": 1,
    "explanation": "v-model maintient la valeur de l'input et l'état du modèle synchronisés via la valeur de l'élément et son événement input, les modificateurs modifiant le nettoyage/l'analyse/le timing.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "forms"
    ]
  },
  {
    "id": 527,
    "type": "theoretical",
    "question": "De quoi `v-else` peut-il dépendre ?",
    "options": [
      "N'importe quel élément précédent, n'importe où",
      "Uniquement d'une propriété computed",
      "D'un frère v-if/v-else-if immédiatement précédent",
      "Du nom du composant parent"
    ],
    "correctIndex": 2,
    "explanation": "v-else fait partie d'une chaîne de frères, donc, à blanc/commentaires près, il doit suivre directement la branche conditionnelle qu'il nie.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 528,
    "type": "theoretical",
    "question": "Que garantit la directive `v-once` ?",
    "options": [
      "L'élément se met à jour une fois de plus, puis se fige pour toujours",
      "Il s'exécute une fois par seconde",
      "Il se monte uniquement côté serveur",
      "Le sous-arbre est rendu une fois et ignore les mises à jour ultérieures"
    ],
    "correctIndex": 3,
    "explanation": "v-once met en cache le sous-arbre rendu, donc les changements réactifs ultérieurs ne re-rendent pas cette partie du template.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 529,
    "type": "theoretical",
    "question": "Que fait `v-pre` à un élément et à ses enfants ?",
    "options": [
      "Il ignore la compilation et laisse les moustaches et directives en texte littéral",
      "Il les pré-rend côté serveur",
      "Il empêche uniquement les handlers d'événements",
      "Il masque l'élément jusqu'au montage"
    ],
    "correctIndex": 0,
    "explanation": "v-pre désactive la compilation du template pour ce sous-arbre, ce qui est utile pour documenter la syntaxe de Vue elle-même.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 530,
    "type": "theoretical",
    "question": "Quand Vue retire-t-il `v-cloak` d'un élément ?",
    "options": [
      "Après le premier clic",
      "Quand le composant se monte et prend en charge le DOM",
      "Jamais ; le CSS doit le retirer",
      "Côté serveur, pendant renderToString"
    ],
    "correctIndex": 1,
    "explanation": "L'attribut sert à masquer un balisage non compilé avant le montage ; Vue le retire une fois l'application montée sur cet élément.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "lifecycle"
    ]
  },
  {
    "id": 531,
    "type": "theoretical",
    "question": "Qu'est-ce qui enregistre une dépendance pendant l'exécution d'un effet réactif ?",
    "options": [
      "L'écriture dans une propriété",
      "L'appel d'une fonction nommée track",
      "La lecture d'une propriété réactive suivie (trap get)",
      "Le montage d'un composant"
    ],
    "correctIndex": 2,
    "explanation": "Les proxies de Vue 3 enregistrent les lectures dans le trap get, reliant l'effet actif à cette propriété pour que des écritures ultérieures puissent le ré-exécuter.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 532,
    "type": "theoretical",
    "question": "Qu'est-ce qui déclenche les effets dépendants quand l'état réactif change ?",
    "options": [
      "La relecture de la propriété",
      "Un timer de polling",
      "La reconstruction de toute l'application",
      "Le trap set, qui notifie les effets abonnés"
    ],
    "correctIndex": 3,
    "explanation": "Les écritures via le trap set du proxy notifient les effets suivis, qui sont mis en file ou exécutés immédiatement selon le timing de flush.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 533,
    "type": "theoretical",
    "question": "Pourquoi déstructurer `const { n } = reactiveObj` fait-il perdre la réactivité dans un script ordinaire ?",
    "options": [
      "La valeur déstructurée est une valeur ordinaire détachée, pas une lecture via proxy",
      "Les objets réactifs ne peuvent pas être déstructurés",
      "Vue interdit la déstructuration",
      "Seule la première propriété perd sa réactivité"
    ],
    "correctIndex": 0,
    "explanation": "La réactivité est l'accès aux propriétés sur le proxy ; copier une valeur dehors rompt la connexion, sauf si toRefs/toRef crée des refs.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "toRefs"
    ]
  },
  {
    "id": 534,
    "type": "theoretical",
    "question": "Que retourne `toRaw(proxy)` ?",
    "options": [
      "Un clone profond",
      "L'objet cible d'origine situé derrière le proxy",
      "Une copie readonly",
      "Un ref enveloppant le proxy"
    ],
    "correctIndex": 1,
    "explanation": "toRaw déballe un proxy réactif vers sa cible sous-jacente, ce qui sert aux vérifications d'identité ou à passer l'objet ordinaire à des bibliothèques.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 535,
    "type": "theoretical",
    "question": "Qu'est-ce que `markRaw(obj)` empêche ?",
    "options": [
      "L'utilisation de l'objet comme prop",
      "Le ramasse-miettes",
      "Que l'objet devienne jamais réactif (son identité est marquée non réactive)",
      "Le rendu côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les objets marqués raw ne sont jamais convertis en proxies réactifs, ce qui est pratique pour de gros données immuables ou des instances de classes tierces.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "performance"
    ]
  },
  {
    "id": 536,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un effet réactif dans le système de Vue ?",
    "options": [
      "N'importe quel listener d'événement DOM",
      "Un getter computed qui ne peut pas se ré-exécuter",
      "Uniquement un hook de cycle de vie",
      "Une fonction dont les lectures réactives sont suivies et qui se ré-exécute quand ses dépendances changent"
    ],
    "correctIndex": 3,
    "explanation": "Les effets (rendu, watchEffect, internes des computed) collectent leurs dépendances pendant leur exécution et sont replanifiés quand ces lectures changent.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 537,
    "type": "theoretical",
    "question": "Pourquoi les effets doivent-ils s'arrêter au démontage de leur composant ?",
    "options": [
      "Pour empêcher des effets obsolètes de mettre à jour un arbre mort et de fuir des abonnements",
      "Vue les conserve automatiquement pour toujours pour réutilisation",
      "Les arrêter casserait le montage suivant",
      "Les effets ne peuvent pas être arrêtés"
    ],
    "correctIndex": 0,
    "explanation": "Les effets liés à un composant sont nettoyés au démontage pour ne pas continuer à cibler un DOM supprimé ni retenir de la mémoire.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "lifecycle"
    ]
  },
  {
    "id": 538,
    "type": "theoretical",
    "question": "Que regroupe `effectScope` ?",
    "options": [
      "Des classes CSS",
      "Les effets réactifs créés pendant son exécution, pour une suppression collective",
      "Des guards de route",
      "Des slots de template"
    ],
    "correctIndex": 1,
    "explanation": "Un scope d'effets est une frontière de suppression : les effets créés dans run() peuvent tous être arrêtés par un seul appel stop(), par exemple pour un composable utilisé hors composant.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 539,
    "type": "theoretical",
    "question": "Que se passe-t-il quand une propriété réactive est lue hors de tout effet ?",
    "options": [
      "Elle enregistre une dépendance globale",
      "Elle crée un computed",
      "Rien n'est suivi ; la valeur est simplement retournée",
      "Elle planifie immédiatement un re-rendu"
    ],
    "correctIndex": 2,
    "explanation": "Le suivi ne compte que pendant qu'un effet est actif ; des lectures ordinaires hors effets retournent simplement la valeur actuelle.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 540,
    "type": "theoretical",
    "question": "Pourquoi ajouter une nouvelle propriété à un objet réactif notifie-t-il les effets qui l'ont itéré ?",
    "options": [
      "Seuls les tableaux peuvent notifier",
      "Chaque écriture ré-exécute tout",
      "Vue sonde les nouvelles clés",
      "L'itération suit l'ensemble des clés, et l'ajout notifie les dépendants d'itération"
    ],
    "correctIndex": 3,
    "explanation": "L'itération (for..in, Object.keys, spread) s'abonne à l'ensemble des clés de l'objet, donc les opérations add/delete ré-exécutent ces effets.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 541,
    "type": "theoretical",
    "question": "Que retourne `isRef(value)` pour un ref créé par `ref(0)` ?",
    "options": [
      "true",
      "false",
      "undefined",
      "La valeur brute 0"
    ],
    "correctIndex": 0,
    "explanation": "isRef vérifie le marqueur de ref sur l'objet, ce qui permet aux helpers génériques de traiter refs et valeurs ordinaires uniformément.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 542,
    "type": "theoretical",
    "question": "Quand l'assignation de la même primitive à un ref déclenche-t-elle les effets ?",
    "options": [
      "Toujours, à chaque assignation",
      "Jamais quand la nouvelle valeur est égale selon Object.is à l'ancienne",
      "Uniquement en production",
      "Uniquement pour les chaînes"
    ],
    "correctIndex": 1,
    "explanation": "Les refs suppriment la notification quand la valeur ne change pas réellement (Object.is), ce qui évite des ré-exécutions d'effets inutiles.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 543,
    "type": "theoretical",
    "question": "Que fait `triggerRef(someRef)` ?",
    "options": [
      "Il déballe le ref",
      "Il supprime le ref",
      "Il notifie manuellement les effets dépendant du ref sans changer sa valeur",
      "Il le convertit en reactive()"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef force la notification, ce qui s'associe à shallowRef quand une mutation imbriquée doit être annoncée manuellement après des modifications en place.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 544,
    "type": "theoretical",
    "question": "Comment les refs sont-ils déballés quand ils sont stockés dans un objet réactif ?",
    "options": [
      "Ils restent des refs et les templates doivent utiliser .value",
      "Ils deviennent readonly",
      "Seule la première propriété est déballée",
      "Les lectures de propriétés les déballent automatiquement vers leur valeur actuelle"
    ],
    "correctIndex": 3,
    "explanation": "Les proxies réactifs déballent les refs imbriqués à l'accès, donc state.countRef se lit comme le nombre, et non comme l'objet ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 545,
    "type": "theoretical",
    "question": "Que se passe-t-il avec un ref imbriqué dans un objet ordinaire (non réactif) utilisé dans un template ?",
    "options": [
      "Il n'est pas déballé ; l'objet ref lui-même est la valeur",
      "Il est déballé automatiquement partout",
      "Vue lève un avertissement",
      "Il devient un computed"
    ],
    "correctIndex": 0,
    "explanation": "Le déballage concerne les refs de template de premier niveau et les refs dans des objets réactifs ; les conteneurs ordinaires conservent l'objet ref tel quel.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 546,
    "type": "theoretical",
    "question": "Que change `shallowRef` par rapport à `ref` pour des valeurs objets ?",
    "options": [
      "Il convertit profondément les objets imbriqués",
      "Seul le remplacement de .value au premier niveau déclenche ; les mutations imbriquées non",
      "Il rend la valeur readonly",
      "Il désactive le déballage dans les templates"
    ],
    "correctIndex": 1,
    "explanation": "shallowRef stocke l'objet tel quel, donc la réactivité suit le remplacement de .value lui-même plutôt que les lectures profondes de propriétés.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 547,
    "type": "theoretical",
    "question": "Pourquoi `arrayRef.value.push(x)` peut-il re-rendre un v-for sur la valeur du ref ?",
    "options": [
      "push remplace .value",
      "v-for sonde le tableau",
      "ref convertit profondément les tableaux, donc push notifie les dépendants de length/itération",
      "push déclenche automatiquement un nextTick"
    ],
    "correctIndex": 2,
    "explanation": "Un ref profond enveloppe son tableau dans un proxy réactif, donc les méthodes de mutation notifient les effets qui ont lu length ou itéré le tableau.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "v-for"
    ]
  },
  {
    "id": 548,
    "type": "theoretical",
    "question": "À quoi `unref(x)` sert-il dans un helper qui accepte `number | Ref<number>` ?",
    "options": [
      "Il convertit des valeurs ordinaires en refs",
      "Il clone la valeur",
      "Il déclenche le ref",
      "Il retourne x.value pour les refs et x lui-même sinon"
    ],
    "correctIndex": 3,
    "explanation": "unref normalise des entrées ref-ou-valeur en valeur ordinaire, ce qui explique pourquoi les composables acceptent les deux formes sans que les appelants aient à s'en soucier.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "composables"
    ]
  },
  {
    "id": 549,
    "type": "theoretical",
    "question": "Qu'est-ce que le code TypeScript doit éviter en annotant un ref qui contiendra plus tard une autre forme d'objet ?",
    "options": [
      "Laisser l'inférence s'élargir en union puis assigner des formes incompatibles",
      "Utiliser `ref<Shape>(...)` générique pour fixer le type attendu",
      "Utiliser Ref<Shape> comme type de prop",
      "Annoter le type de retour de setup"
    ],
    "correctIndex": 0,
    "explanation": "Sans générique explicite, l'inférence peut élargir le type de la valeur, donc des assignations ultérieures de la forme prévue peuvent échouer à la vérification de types.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "composition-api"
    ]
  },
  {
    "id": 550,
    "type": "theoretical",
    "question": "Un ref peut-il contenir une valeur fonction sans être appelé automatiquement ?",
    "options": [
      "Non, ref invoque immédiatement les fonctions",
      "Oui, ref stocke n'importe quelle valeur, y compris des fonctions, telle quelle",
      "Seul shallowRef le peut",
      "Les fonctions doivent être enveloppées dans reactive"
    ],
    "correctIndex": 1,
    "explanation": "ref est un conteneur générique ; une valeur fonction est stockée, et seul un appel explicite (ou une API de type getter comme toRef) l'invoquerait.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 551,
    "type": "theoretical",
    "question": "Quel type de valeur `reactive()` peut-il envelopper ?",
    "options": [
      "N'importe quelle primitive",
      "Uniquement des instances de classe",
      "Un objet ou un tableau (non primitif)",
      "Uniquement des refs"
    ],
    "correctIndex": 2,
    "explanation": "reactive retourne un Proxy, donc les primitives ne peuvent pas être proxifiées ; utilisez ref pour une valeur primitive unique.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 552,
    "type": "theoretical",
    "question": "Quand un objet imbriqué dans un objet réactif est-il converti en proxy ?",
    "options": [
      "Impatientement à l'appel de reactive() pour tout l'arbre",
      "Jamais ; les objets imbriqués restent ordinaires",
      "Uniquement lors du rendu côté serveur",
      "Paresseusement, quand cette propriété imbriquée est accédée"
    ],
    "correctIndex": 3,
    "explanation": "La conversion imbriquée est paresseuse : lire la propriété via le proxy l'enveloppe alors, donc les branches inutilisées ne coûtent rien.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 553,
    "type": "theoretical",
    "question": "Que vérifie `isReactive(proxy)` ?",
    "options": [
      "Si une valeur est un proxy réactif (valeurs déballées de refs exclues)",
      "Si un objet est profondément gelé",
      "Si la valeur d'un ref a changé",
      "Si un composant est monté"
    ],
    "correctIndex": 0,
    "explanation": "isReactive identifie les proxies réactifs (y compris ceux enveloppés en readonly), à distinguer de isRef pour les conteneurs ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 554,
    "type": "theoretical",
    "question": "Que retourne un nouvel appel à `reactive()` sur un proxy déjà réactif ?",
    "options": [
      "Un nouveau proxy séparé",
      "Le même proxy",
      "Un proxy readonly",
      "La cible brute"
    ],
    "correctIndex": 1,
    "explanation": "Vue met les proxies en cache par cible brute, donc ré-envelopper retourne le proxy identique et les comparaisons d'identité restent stables.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 555,
    "type": "theoretical",
    "question": "En quoi `shallowReactive` diffère-t-il de `reactive` ?",
    "options": [
      "Il convertit les refs en valeurs",
      "Le premier niveau est readonly",
      "Seules les propriétés du premier niveau sont réactives ; les objets imbriqués sont ordinaires",
      "Il exige des tableaux"
    ],
    "correctIndex": 2,
    "explanation": "shallowReactive ne proxifie que l'objet racine, échangeant la réactivité profonde contre de la performance avec de gros données imbriquées immuables.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "performance"
    ]
  },
  {
    "id": 556,
    "type": "theoretical",
    "question": "Pourquoi `reactive({ list: [1] }).list.push(2)` notifie-t-il un v-for sur list ?",
    "options": [
      "push est spécialement traité pour re-rendre",
      "push remplace l'objet parent",
      "Vue observe les tableaux par polling",
      "Le tableau imbriqué est accédé via le proxy et devient réactif, donc push notifie"
    ],
    "correctIndex": 3,
    "explanation": "Lire .list retourne un proxy de tableau réactif ; les méthodes de mutation passent alors par des traps qui notifient les dépendants d'itération/length.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 557,
    "type": "theoretical",
    "question": "Quelle hypothèse erronée passer une primitive à `reactive(0)` expose-t-elle ?",
    "options": [
      "reactive attend un objet ; une primitive est retournée/avertie comme inutilisable comme cible de proxy",
      "reactive l'enveloppera en objet",
      "Il ne lève une erreur que dans les tests",
      "Il crée automatiquement un ref"
    ],
    "correctIndex": 0,
    "explanation": "Un proxy a besoin d'une cible objet, donc un état réactif pour une primitive isolée doit être modélisé avec ref.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 558,
    "type": "theoretical",
    "question": "Que vise à fournir l'utilitaire plus récent `toReactive(obj)` ?",
    "options": [
      "Un ref vers l'objet",
      "Un proxy réactif pour un objet qui peut déjà être la valeur d'un ref ou un objet ordinaire",
      "Un instantané readonly",
      "Un clone profond"
    ],
    "correctIndex": 1,
    "explanation": "toReactive normalise une entrée objet-ou-ref en proxy réactif pour que les helpers travaillent uniformément avec les deux formes.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 559,
    "type": "theoretical",
    "question": "Que se passe-t-il lors d'un `delete state.key` via un proxy réactif ?",
    "options": [
      "Rien ne notifie",
      "La clé réapparaît au rendu suivant",
      "Les dépendants de delete-property (effets has/iterate/read) sont notifiés",
      "Seuls les tableaux supportent delete"
    ],
    "correctIndex": 2,
    "explanation": "Le trap deleteProperty reflète le trap set et notifie les effets qui ont lu la clé, vérifié son existence ou l'ont itérée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "reactivity"
    ]
  },
  {
    "id": 560,
    "type": "theoretical",
    "question": "Pourquoi une instance de classe stockée dans un état réactif doit-elle garder ses méthodes fonctionnelles via le proxy ?",
    "options": [
      "Les méthodes sont copiées comme fonctions ordinaires",
      "Les instances de classe ne peuvent pas être réactives",
      "Vue lie toutes les méthodes à la création",
      "L'accès aux propriétés sur le proxy préserve `this` quand les méthodes sont appelées via celui-ci"
    ],
    "correctIndex": 3,
    "explanation": "Appeler instance.method() via le proxy garde le proxy comme récepteur, donc les lectures/écritures dans la méthode restent suivies.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "composition-api"
    ]
  },
  {
    "id": 561,
    "type": "theoretical",
    "question": "Quand le getter d'un computed est-il évalué pour la première fois ?",
    "options": [
      "Paresseusement à la première lecture, puis mis en cache jusqu'à ce qu'une dépendance change",
      "Immédiatement à la création, toujours",
      "Uniquement pendant le rendu côté serveur",
      "À chaque nextTick, quelles que soient les lectures"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs computed sont paresseuses : le getter s'exécute au premier accès et le résultat est mis en cache jusqu'à ce qu'une dépendance suivie l'invalide.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 562,
    "type": "theoretical",
    "question": "Qu'est-ce qu'un getter computed doit éviter de faire ?",
    "options": [
      "Lire des refs",
      "Provoquer des effets de bord comme muter l'état ou faire du travail asynchrone",
      "Retourner une primitive",
      "Être lu dans un template"
    ],
    "correctIndex": 1,
    "explanation": "Les getters computed doivent être des dérivations pures ; les effets de bord appartiennent aux watchers, et le travail asynchrone ne peut pas être mis en cache comme valeur synchrone.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 563,
    "type": "theoretical",
    "question": "Que se passe-t-il quand on assigne à un computed readonly (getter uniquement) ?",
    "options": [
      "Il écrit silencieusement dans la source",
      "Il le convertit en writable",
      "Il avertit en dev et n'a aucun effet sur la source",
      "Il lève une erreur en production"
    ],
    "correctIndex": 2,
    "explanation": "Un computed getter uniquement n'a pas de setter, donc l'assignation est sans effet avec un avertissement en développement plutôt qu'une mise à jour de la source.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 564,
    "type": "theoretical",
    "question": "Comment un computed réagit-il à une dépendance qu'il a cessé de lire (branche conditionnelle) ?",
    "options": [
      "Il conserve la dépendance obsolète pour toujours",
      "Il met le résultat ancien en cache définitivement",
      "Il se désabonne de toutes les sources",
      "Les dépendances sont recolletées à chaque exécution, donc les branches non lues ne l'invalident plus"
    ],
    "correctIndex": 3,
    "explanation": "Chaque évaluation re-suit les lectures, donc après un basculement de branche, les changements de la source désormais non lue n'invalident plus le computed.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 565,
    "type": "theoretical",
    "question": "Pourquoi une méthode est-elle moins bonne qu'un computed pour une chaîne dérivée coûteuse dans un template ?",
    "options": [
      "Le computed met en cache jusqu'au changement des dépendances ; une méthode se ré-exécute à chaque rendu",
      "Les méthodes ne peuvent pas être utilisées dans les templates",
      "Le computed ne s'exécute que côté serveur",
      "Les méthodes ne peuvent pas prendre d'arguments"
    ],
    "correctIndex": 0,
    "explanation": "Les méthodes s'exécutent à chaque appel de rendu, alors que le computed met son résultat en cache et ne se recalcule qu'après le changement d'une dépendance suivie.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "performance"
    ]
  },
  {
    "id": 566,
    "type": "theoretical",
    "question": "Que fait couramment le setter d'un computed writable ?",
    "options": [
      "Il retourne une promesse",
      "Il mute le(s) ref(s) source sous-jacent(s) à partir de la valeur assignée",
      "Il crée un nouveau composant",
      "Il marque le computed readonly"
    ],
    "correctIndex": 1,
    "explanation": "Le pattern computed bidirectionnel utilise set pour traduire une assignation en écritures sur l'état source, gardant une seule source de vérité.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 567,
    "type": "theoretical",
    "question": "Un computed peut-il dépendre d'un autre computed ?",
    "options": [
      "Non, uniquement de refs",
      "Uniquement avec un watcher entre les deux",
      "Oui ; l'invalidation se propage dans la chaîne quand la source de base change",
      "Uniquement côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Les refs computed sont eux-mêmes suivables, donc un computed dépendant est invalidé transitivement quand sa valeur amont change.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 568,
    "type": "theoretical",
    "question": "Quelle identité un computed retournant un objet neuf expose-t-il lors de lectures répétées sans changement de dépendances ?",
    "options": [
      "Un nouvel objet à chaque lecture",
      "L'objet source",
      "undefined",
      "Le même objet en cache jusqu'à ce qu'une dépendance change"
    ],
    "correctIndex": 3,
    "explanation": "La mise en cache retourne la référence d'objet identique jusqu'à l'invalidation, ce qui compte pour les vérifications === dans les effets en aval.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 569,
    "type": "theoretical",
    "question": "Comment Vue sait-il qu'un computed est dirty avant sa relecture ?",
    "options": [
      "Un changement de dépendance le marque dirty et notifie ses dépendants ; le recalcul a lieu à la lecture suivante",
      "Il sonde les dépendances",
      "Il se recalcule immédiatement pendant l'écriture",
      "Le template le recrée"
    ],
    "correctIndex": 0,
    "explanation": "L'invalidation est push-based (marquage dirty) tandis que l'évaluation reste paresseuse, combinant une notification prompte et un calcul à la demande.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 570,
    "type": "theoretical",
    "question": "Quel cas d'usage convient mieux au computed qu'au watch ?",
    "options": [
      "Récupérer des données après un changement de route",
      "Dériver un total formaté depuis l'état actuel du panier pour affichage",
      "Débouncer une saisie de recherche",
      "Journaliser chaque frappe en analytics"
    ],
    "correctIndex": 1,
    "explanation": "Le computed dérive une valeur synchrone depuis l'état ; les watchers servent aux effets de bord comme récupérer des données, journaliser ou exécuter un travail débouncé.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 571,
    "type": "theoretical",
    "question": "Avec `watch([a, b], cb)`, à quoi ressemblent les arguments de valeur de cb ?",
    "options": [
      "Uniquement la nouvelle valeur de b",
      "Un seul objet fusionné",
      "Des tableaux de nouvelles valeurs et de valeurs précédentes, dans l'ordre des sources",
      "L'instance du composant"
    ],
    "correctIndex": 2,
    "explanation": "Un watch multi-sources passe des tableaux alignés pour que le callback compare positionnellement l'ancienne et la nouvelle valeur de chaque source.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 572,
    "type": "theoretical",
    "question": "Que fait le handle retourné par `watch(...)` quand on l'appelle ?",
    "options": [
      "Il met en pause pendant un tick",
      "Il flush uniquement ses jobs en attente",
      "Il le redémarre immédiatement",
      "Il arrête le watcher pour que son callback ne s'exécute plus jamais"
    ],
    "correctIndex": 3,
    "explanation": "watch retourne un handle d'arrêt ; l'appeler détache l'effet, le nettoyage manuel standard pour des watchers hors cycle de vie d'un composant.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 573,
    "type": "theoretical",
    "question": "Pourquoi préférer `watch(() => state.count, cb)` à `watch(state, cb)` pour un seul champ primitif ?",
    "options": [
      "Une source getter ne suit que les lectures de count, donc des mutations profondes sans rapport ne déclenchent pas cb, sauf avec deep:true",
      "watch(state) lève une erreur pour les objets",
      "Les getters contournent la réactivité",
      "watch(state) est déprécié"
    ],
    "correctIndex": 0,
    "explanation": "Observer l'objet réactif lui-même implique une observation profonde ; un getter restreint le suivi à la propriété exacte lue.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 574,
    "type": "theoretical",
    "question": "Que change `flush: \"post\"` sur watch ?",
    "options": [
      "Le callback s'exécute avant que les effets de rendu lisent la nouvelle valeur",
      "Le callback s'exécute après la mise à jour du composant (post-rendu)",
      "Le watcher devient sync",
      "Le callback est débouncé de 200ms"
    ],
    "correctIndex": 1,
    "explanation": "Les watchers post-flush s'exécutent après les mises à jour du DOM, donc lire le DOM dans le callback voit la nouvelle sortie rendue.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 575,
    "type": "theoretical",
    "question": "Quand faut-il choisir `watchEffect` plutôt que `watch` ?",
    "options": [
      "Quand les valeurs ancienne/nouvelle sont nécessaires explicitement",
      "Quand on observe un paramètre de route par nom",
      "Quand les dépendances sont dynamiques et que seul le corps de l'effet compte",
      "Quand la source est une clé de chaîne"
    ],
    "correctIndex": 2,
    "explanation": "watchEffect suit automatiquement ce que l'effet lit et n'a pas besoin d'une ancienne valeur explicite, ce qui convient aux ensembles de dépendances dynamiques.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "watchEffect"
    ]
  },
  {
    "id": 576,
    "type": "theoretical",
    "question": "Que fait `watchEffect` différemment à l'installation par rapport à `watch` sans immediate ?",
    "options": [
      "Les deux sont identiques",
      "watchEffect ne s'exécute jamais avant un changement de dépendance",
      "watch s'exécute immédiatement par défaut",
      "watchEffect s'exécute immédiatement ; watch ordinaire attend un changement"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect exécute sa fonction une fois tout de suite pour collecter ses dépendances, tandis que watch ne se déclenche qu'après un changement ultérieur de source, sauf avec immediate:true.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "watchEffect"
    ]
  },
  {
    "id": 577,
    "type": "theoretical",
    "question": "Que devient le travail asynchrone d'un watcher quand sa précédente exécution a enregistré un nettoyage via onCleanup ?",
    "options": [
      "Le nettoyage s'exécute avant la prochaine invocation du callback",
      "Le nettoyage ne s'exécute qu'au démontage",
      "Le nettoyage est ignoré pour les callbacks asynchrones",
      "Le nettoyage annule le composant"
    ],
    "correctIndex": 0,
    "explanation": "onCleanup s'exécute avant la ré-exécution du watcher (et à l'arrêt), ce qui permet d'avorter des requêtes en vol ou d'effacer des timers.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 578,
    "type": "theoretical",
    "question": "`watch(() => state.obj, cb, { deep: true })` reçoit-il une ancienne valeur réellement nouvelle pour l'objet ?",
    "options": [
      "Oui, un clone instantané",
      "Non ; nouvelle et ancienne sont la même référence d'objet, car l'objet a muté en place",
      "L'ancienne est le composant parent",
      "L'ancienne est undefined jusqu'au deuxième changement"
    ],
    "correctIndex": 1,
    "explanation": "L'observation profonde observe la mutation d'un seul objet, donc précédente et actuelle sont la même référence et les comparaisons d'instantanés exigent un clonage manuel.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 579,
    "type": "theoretical",
    "question": "Qu'affectent `pause()`/`resume()` sur un handle de watcher (Vue plus récent) ?",
    "options": [
      "resume() force un callback immédiat avec des valeurs obsolètes",
      "La pause supprime le ref source",
      "La pause suspend le déclenchement du callback jusqu'à la reprise ; les changements en file ne sont pas délivrés pendant la pause",
      "Aucun des deux n'existe dans l'API Composition"
    ],
    "correctIndex": 2,
    "explanation": "Les handles de watcher peuvent mettre en pause/reprendre la délivrance du suivi, ce qui sert quand on ignore temporairement des changements pendant une transaction plus large.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 580,
    "type": "theoretical",
    "question": "Pourquoi un callback watcher peut-il provoquer une boucle infinie s'il écrit dans sa propre source ?",
    "options": [
      "Vue interdit les écritures dans les watchers",
      "Le getter source est réécrit",
      "Les watchers s'exécutent dans un thread séparé",
      "L'écriture re-déclenche le watcher, qui écrit à nouveau"
    ],
    "correctIndex": 3,
    "explanation": "Un callback qui mute sa source observée se replanifie lui-même, donc des garde-fous ou des sources différentes sont nécessaires pour converger.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 581,
    "type": "theoretical",
    "question": "Dans quel scope les composables de cycle de vie comme `onMounted` doivent-ils être appelés pour s'enregistrer sur un composant ?",
    "options": [
      "De façon synchrone pendant setup (ou un autre contexte de cycle de vie/effet)",
      "Dans un callback asynchrone après setup",
      "Toute fonction appelée plus tard depuis un handler de clic fonctionne toujours",
      "Uniquement dans le template"
    ],
    "correctIndex": 0,
    "explanation": "L'enregistrement exige que l'instance actuelle soit active pendant setup ; appeler onMounted plus tard depuis un événement perd le contexte d'instance.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 582,
    "type": "theoretical",
    "question": "Quel est l'ordre parent/enfant des appels onMounted au montage initial ?",
    "options": [
      "Le parent d'abord, puis les enfants",
      "Les enfants se montent avant que le onMounted du parent ne s'exécute",
      "Seule la racine exécute onMounted",
      "L'ordre est aléatoire à chaque rendu"
    ],
    "correctIndex": 1,
    "explanation": "Les enfants terminent leur montage en premier, donc un onMounted parent voit un sous-arbre entièrement monté dans le DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 583,
    "type": "theoretical",
    "question": "Quand `onBeforeUpdate` s'exécute-t-il par rapport au patch du DOM ?",
    "options": [
      "Après le patch, pour lire le nouveau DOM",
      "Uniquement au démontage",
      "Avant le patch du DOM, pendant qu'il affiche encore l'ancienne sortie",
      "Uniquement pendant le SSR"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUpdate se déclenche quand un re-rendu est provoqué mais avant que Vue patche le DOM, donc le DOM reflète encore l'état précédent.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 584,
    "type": "theoretical",
    "question": "Quand `onUpdated` s'exécute-t-il ?",
    "options": [
      "Après le changement de données, avant le re-rendu",
      "Après la suppression du composant",
      "Uniquement pendant setup",
      "Après que le composant s'est re-rendu et a patché le DOM"
    ],
    "correctIndex": 3,
    "explanation": "onUpdated est post-patch, ce qui le rend adapté aux mesures du DOM après l'application d'une mise à jour.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 585,
    "type": "theoretical",
    "question": "Que rapportent les hooks dev-only `onRenderTracked` et `onRenderTriggered` ?",
    "options": [
      "Quelles dépendances réactives un rendu a collectées / quelle dépendance a déclenché un re-rendu",
      "Le timing serveur",
      "Les changements de route",
      "Les changements de classes CSS"
    ],
    "correctIndex": 0,
    "explanation": "Ces hooks de débogage exposent le suivi et les événements de déclenchement de l'effet de rendu, ce qui aide à expliquer pourquoi un composant s'est re-rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "devtools"
    ]
  },
  {
    "id": 586,
    "type": "theoretical",
    "question": "Que deviennent les hooks de cycle de vie enregistrés dans un composable appelé depuis setup ?",
    "options": [
      "Ils sont ignorés",
      "Ils s'attachent à l'instance du composant appelant",
      "Ils exigent un enregistrement manuel",
      "Ils ne s'exécutent que côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le composable s'exécutant de façon synchrone dans setup, les hooks qu'il enregistre se lient à la même instance actuelle qu'un appel direct.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 587,
    "type": "theoretical",
    "question": "Que garantit `onUnmounted` que `onBeforeUnmount` ne garantit pas ?",
    "options": [
      "Le DOM du composant est encore présent",
      "Les props sont encore mutables",
      "Le DOM a été retiré et l'instance a fini d'observer son sous-arbre",
      "Les effets peuvent encore être recréés"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeUnmount s'exécute pendant que le DOM subsiste ; onUnmounted s'exécute après le démontage, dernier point pour les effets de nettoyage finaux.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 588,
    "type": "theoretical",
    "question": "Comment le retour de `false` par errorCaptured change-t-il la propagation ?",
    "options": [
      "Il réessaie le rendu",
      "Il monte automatiquement un composant de secours",
      "Il journalise deux fois",
      "Il empêche l'erreur de se propager aux ancêtres ultérieurs"
    ],
    "correctIndex": 3,
    "explanation": "Retourner false stoppe la propagation vers le haut après la gestion, pour que les ancêtres supérieurs ne traitent pas aussi la même erreur.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 589,
    "type": "theoretical",
    "question": "Quel hook est l'équivalent Composition API, en timing, du `created` de l'Options API ?",
    "options": [
      "setup lui-même tient lieu de beforeCreate/created",
      "onMounted",
      "onBeforeUnmount",
      "onUpdated"
    ],
    "correctIndex": 0,
    "explanation": "setup() s'exécute avant que le contexte de rendu soit prêt, occupant la même phase précoce que beforeCreate/created combinés.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composition-api"
    ]
  },
  {
    "id": 590,
    "type": "theoretical",
    "question": "Pourquoi éviter l'accès au DOM dans setup() ? ",
    "options": [
      "L'accès au DOM est interdit dans setup",
      "Le propre DOM du composant n'existe pas encore pendant setup ; attendez onMounted ou utilisez un template ref après le montage",
      "setup ne s'exécute que côté serveur",
      "Les refs ne peuvent pas être déclarés dans setup"
    ],
    "correctIndex": 1,
    "explanation": "Setup précède le rendu, donc les refs d'éléments sont encore null ; le travail dépendant du DOM appartient à onMounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ref"
    ]
  },
  {
    "id": 591,
    "type": "theoretical",
    "question": "Pour la valeur par défaut d'une prop objet/tableau, quelle forme évite des défauts mutables partagés entre instances ?",
    "options": [
      "`default: {}`",
      "`default: []`",
      "Une fonction factory `default: () => ({})`",
      "Aucun défaut ; mutez la prop"
    ],
    "correctIndex": 2,
    "explanation": "Une factory s'exécute par instance, donc chaque enfant obtient son propre objet/tableau au lieu de partager un seul défaut littéral.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 592,
    "type": "theoretical",
    "question": "Que se passe-t-il en dev quand un validateur de prop retourne false ?",
    "options": [
      "Vue lève une erreur et démonte",
      "Le parent est re-rendu automatiquement",
      "La prop est convertie en undefined",
      "Un avertissement console décrit l'échec de validation ; le rendu continue"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs sont des diagnostics de développement : des valeurs invalides avertissent mais atteignent quand même l'enfant, donc ils ne constituent pas une garde à l'exécution.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 593,
    "type": "theoretical",
    "question": "Comment une prop camelCase `maxCount` se passe-t-elle depuis un template ?",
    "options": [
      "`max-count` (kebab-case) dans les templates",
      "`maxCount` est obligatoire dans les templates",
      "`MAXCOUNT`",
      "Elle ne peut pas être passée, uniquement via un objet v-bind"
    ],
    "correctIndex": 0,
    "explanation": "Les noms d'attributs HTML sont insensibles à la casse, donc les templates utilisent le kebab-case et Vue le mappe vers la déclaration camelCase.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "templates"
    ]
  },
  {
    "id": 594,
    "type": "theoretical",
    "question": "Qu'y a-t-il de spécial dans une prop déclarée `required: true` avec un `default` ?",
    "options": [
      "Le défaut l'emporte et required est ignoré dans tous les builds",
      "required sans valeur passée avertit en dev ; ne comptez pas sur un défaut pour faire taire cet avertissement",
      "Elle devient optionnelle",
      "Elle doit être une factory"
    ],
    "correctIndex": 1,
    "explanation": "required déclare que le parent doit la passer ; un défaut compte surtout pour les props optionnelles, et des props required manquantes avertissent en développement.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 595,
    "type": "theoretical",
    "question": "Que change `inheritAttrs: false` sur un composant ?",
    "options": [
      "Les props cessent de circuler",
      "Les slots sont désactivés",
      "Les attributs de fallthrough ne sont pas appliqués à la racine et sont disponibles via $attrs",
      "Les événements cessent de remonter dans les templates"
    ],
    "correctIndex": 2,
    "explanation": "Désactiver l'héritage permet à un composant de placer manuellement $attrs (et les listeners) sur un élément intérieur plutôt que sur sa racine.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 596,
    "type": "theoretical",
    "question": "Dans les props déstructurées de Vue 3.5 (`const { count = 0 } = defineProps(...)`), qu'est-ce qui est vrai pour les mises à jour ?",
    "options": [
      "Les valeurs déstructurées se figent à setup",
      "Les défauts ne s'appliquent que côté serveur",
      "Elles deviennent des refs nécessitant .value",
      "Elles restent réactives aux mises à jour du parent ; la réassignation locale n'est pas le chemin de mise à jour de la prop"
    ],
    "correctIndex": 3,
    "explanation": "La déstructuration 3.5 préserve la réactivité via des transformations du compilateur ; changer une prop exige toujours que le parent passe une nouvelle valeur (ou émette un événement).",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "composition-api"
    ]
  },
  {
    "id": 597,
    "type": "theoretical",
    "question": "Quel est le moyen recommandé pour un enfant de demander un changement de prop ?",
    "options": [
      "Émettre un événement update et laisser le parent posséder la nouvelle valeur",
      "Muter profondément l'objet prop",
      "Assigner directement à la prop",
      "Appeler une méthode du parent trouvée via des requêtes DOM"
    ],
    "correctIndex": 0,
    "explanation": "Les props sont un flux de données unidirectionnel ; le parent met à jour son état en réponse à un emit pour garder la source de vérité chez lui.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "emits"
    ]
  },
  {
    "id": 598,
    "type": "theoretical",
    "question": "Comment un parent peut-il passer plusieurs props à la fois dans un template ?",
    "options": [
      "Uniquement `v-bind:props=\"obj\"`",
      "`v-bind=\"propsObject\"` répand les attributs sur le composant",
      "Uniquement via un slot nommé",
      "En les listant dans class"
    ],
    "correctIndex": 1,
    "explanation": "v-bind avec un objet répand chaque clé comme attribut/prop, correspondant aux noms de props déclarés après normalisation de la casse.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "directives"
    ]
  },
  {
    "id": 599,
    "type": "theoretical",
    "question": "Quel contrôle de type `type: Number` effectue-t-il sur un `count=\"5\"` passé en statique ?",
    "options": [
      "Il l'analyse en nombre",
      "Il rejette le rendu",
      "Les attributs statiques sont des chaînes ; les props numériques exigent une valeur liée comme `:count=\"5\"`",
      "Il ne convertit qu'en production"
    ],
    "correctIndex": 2,
    "explanation": "Les attributs ordinaires arrivent comme chaînes ; les props numériques exigent une liaison pour que la valeur de l'expression garde son type number.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 600,
    "type": "theoretical",
    "question": "Un validateur de prop s'exécute-t-il dans les builds de production ?",
    "options": [
      "Oui, il lève toujours une erreur en cas d'échec",
      "Uniquement côté serveur",
      "Uniquement pour les props required",
      "Non, les avertissements de validation/vérifications de types sont des diagnostics réservés au développement"
    ],
    "correctIndex": 3,
    "explanation": "La validation de props est une aide au développement et est retirée en production, donc le code d'exécution ne doit pas en dépendre pour son exactitude.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "performance"
    ]
  },
  {
    "id": 601,
    "type": "theoretical",
    "question": "Que permet en plus, pour les listeners, la déclaration des emits dans `defineEmits([...])` ?",
    "options": [
      "Les événements déclarés sont retirés des attributs de fallthrough et utilisables comme emits typés/signature appelable en TS",
      "Ils retombent sur l'élément racine",
      "Ils deviennent des props",
      "Ils sont automatiquement débouncés"
    ],
    "correctIndex": 0,
    "explanation": "La déclaration réserve les noms d'événements : les listeners du parent se lient à l'emit plutôt que de retomber, et TypeScript peut typer les payloads.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 602,
    "type": "theoretical",
    "question": "Comment les événements personnalisés d'un composant sont-ils reçus par le parent, comparés aux événements DOM natifs ?",
    "options": [
      "Même propagation dans le DOM",
      "Les événements personnalisés ne remontent pas ; le parent écoute directement sur la balise du composant",
      "Ils remontent d'abord jusqu'à window",
      "Ils doivent être déclarés avec v-once"
    ],
    "correctIndex": 1,
    "explanation": "Les événements de composants sont une communication directe composant-vers-parent, contrairement aux événements natifs qui se propagent dans l'arbre DOM.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 603,
    "type": "theoretical",
    "question": "Quelle forme valide les payloads d'emit en développement avec `defineEmits<{...}>()` ou des validateurs objet ?",
    "options": [
      "Le validateur doit retourner le payload",
      "Tout payload est accepté silencieusement",
      "Un décalage de type du payload avertit en dev ; la forme objet retourne un booléen depuis le validateur",
      "Les payloads sont clonés pour satisfaire les types"
    ],
    "correctIndex": 2,
    "explanation": "Les validateurs d'emit reflètent les validateurs de props : avertissements dev pour des payloads invalides, sans application ni conversion en production.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 604,
    "type": "theoretical",
    "question": "Avec quoi `emit(\"update:modelValue\", v)` s'apparie-t-il par convention ?",
    "options": [
      "Une prop booléenne nommée update",
      "Un slot nommé update",
      "Uniquement un listener d'événement input natif",
      "Une prop nommée `modelValue` liée via v-model sur le composant"
    ],
    "correctIndex": 3,
    "explanation": "La convention update:<prop> est l'autre moitié de v-model : l'enfant demande une nouvelle valeur et le parent l'assigne.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 605,
    "type": "theoretical",
    "question": "Un composant peut-il émettre un événement qu'il n'a pas déclaré dans emits ?",
    "options": [
      "Oui à l'exécution ; il avertit en dev que l'événement n'est pas déclaré",
      "Non, emit lève une erreur",
      "Uniquement côté serveur",
      "Uniquement si le parent utilise v-model"
    ],
    "correctIndex": 0,
    "explanation": "Des emits non déclarés se déclenchent quand même mais provoquent un avertissement dev, car c'est la déclaration qui retire le fallthrough et documente le contrat.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 606,
    "type": "theoretical",
    "question": "Comment un parent écoute-t-il avec des modificateurs un emit de composant, par ex. `@save.once` ?",
    "options": [
      "Les modificateurs sur les listeners de composants n'existent pas",
      "Des modificateurs d'événements comme .once/.prevent s'appliquent aussi aux listeners de composants (quand c'est pertinent)",
      "Il faut un élément natif enveloppant",
      "C'est une syntaxe invalide"
    ],
    "correctIndex": 1,
    "explanation": "Les modificateurs v-on fonctionnent aussi sur les listeners de composants, donc .once peut créer un abonnement unique à un événement personnalisé.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 607,
    "type": "theoretical",
    "question": "Que retourne `defineEmits` dans `<script setup>` quand il est appelé sans arguments ?",
    "options": [
      "Un objet props",
      "undefined",
      "Une fonction emit proxy acceptant n'importe quel événement",
      "Une instance de composant"
    ],
    "correctIndex": 2,
    "explanation": "Un defineEmits() nu retourne une fonction emit permissive ; les déclarations n'ajoutent que la documentation, la gestion du fallthrough et la sûreté de types.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "composition-api"
    ]
  },
  {
    "id": 608,
    "type": "theoretical",
    "question": "Dans l'Options API, où `this.$emit` est-il disponible et que fait-il ?",
    "options": [
      "Uniquement dans les templates",
      "Il retourne la nouvelle valeur de prop",
      "Uniquement pour les événements DOM natifs",
      "Dans les méthodes/cycle de vie du composant, émettant un événement personnalisé déclaré vers le parent"
    ],
    "correctIndex": 3,
    "explanation": "$emit est l'émetteur de l'Options API sur l'instance, l'équivalent de la fonction emit de setup.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "options-api"
    ]
  },
  {
    "id": 609,
    "type": "theoretical",
    "question": "Pourquoi émettre un payload objet entier plutôt que de nombreux arguments positionnels depuis un enfant ?",
    "options": [
      "Un payload objet unique documente les champs et survit à l'ajout de champs",
      "Les emits ne supportent sémantiquement qu'un seul argument (des arguments supplémentaires sont possibles mais maladroits)",
      "Les objets sont toujours réactifs",
      "Vue clone automatiquement les payloads"
    ],
    "correctIndex": 0,
    "explanation": "Un seul objet payload descriptif garde le contrat de l'événement lisible et extensible sans changer les sites d'appel de façon positionnelle.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 610,
    "type": "theoretical",
    "question": "Que se passe-t-il si un parent déclare `@save` sur un composant et que l'emit n'est pas déclaré ?",
    "options": [
      "Le listener retombe sur la racine et reçoit aussi l'emit via le DOM",
      "Il est traité comme un listener natif de fallthrough sur l'élément racine plutôt que comme un handler d'événement de composant",
      "Vue l'enregistre deux fois",
      "Il devient une prop"
    ],
    "correctIndex": 1,
    "explanation": "Non déclaré, le listener n'est pas réservé comme événement de composant, donc il atterrit sur l'élément racine comme un listener de fallthrough ordinaire.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 611,
    "type": "theoretical",
    "question": "Le template enfant est <slot name=\"footer\">Default footer</slot><slot>Body fallback</slot>. Le parent ne fournit que le contenu simple \"Hello\" et aucun #footer. Qu'est-ce qui est rendu ?",
    "options": [
      "Hello plus Default footer",
      "Default footer uniquement",
      "Hello dans le slot par défaut, plus Default footer dans le slot nommé vide",
      "Erreur : slot nommé sans contenu"
    ],
    "correctIndex": 2,
    "explanation": "Le contenu simple remplit le slot par défaut ; le slot nommé footer retombe sur son propre texte Default footer, faute de #footer fourni.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 612,
    "type": "theoretical",
    "question": "Que rend `<slot name=\"footer\">Fallback</slot>` quand le parent ne fournit aucun footer ?",
    "options": [
      "Rien (vide)",
      "Une erreur de build",
      "Le slot par défaut du parent",
      "Fallback, car les enfants d'un slot sont le contenu de secours"
    ],
    "correctIndex": 3,
    "explanation": "Les enfants d'un élément slot sont son contenu de secours, utilisés uniquement quand le parent ne fournit aucun contenu pour ce slot.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 613,
    "type": "theoretical",
    "question": "Que passe un slot scopé de l'enfant au contenu du parent ?",
    "options": [
      "Des slot props liées sur l'élément `<slot>`, reçues comme argument du slot par défaut",
      "L'instance du composant enfant",
      "Uniquement des nœuds DOM",
      "Les props du parent"
    ],
    "correctIndex": 0,
    "explanation": "Les liaisons sur `<slot :item=\"...\">` deviennent des propriétés de l'argument que reçoit la fonction/le contenu du slot du parent.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 614,
    "type": "theoretical",
    "question": "Dans quel scope le contenu de slot (fourni par le parent) est-il compilé ?",
    "options": [
      "Le scope de l'enfant, avec les données de l'enfant",
      "Le scope du parent, avec les données du parent disponibles",
      "Le scope global",
      "Uniquement le scope des slot props scopées"
    ],
    "correctIndex": 1,
    "explanation": "Le contenu de slot est écrit et évalué là où le parent l'écrit, donc il voit l'état du parent plus d'éventuelles slot props scopées.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 615,
    "type": "theoretical",
    "question": "Que fait `v-slot` sur un élément ordinaire dans un composant (par rapport à sur un template) ?",
    "options": [
      "Il est ignoré",
      "Il crée un teleport",
      "Il n'est valide que sur `<template>` (ou un composant pour son slot par défaut)",
      "Il lie une class"
    ],
    "correctIndex": 2,
    "explanation": "Les directives de slot appartiennent aux éléments template (ou directement à un composant pour le slot par défaut), car les slots sont des fragments de contenu, pas des éléments DOM.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "directives"
    ]
  },
  {
    "id": 616,
    "type": "theoretical",
    "question": "Comment un enfant peut-il rendre deux fois le même contenu de slot par défaut ?",
    "options": [
      "En téléportant le point de sortie",
      "Les slots ne rendent qu'une fois ; dupliquer avec v-for sur slot est impossible",
      "En utilisant v-html",
      "En écrivant deux points de sortie `<slot />`"
    ],
    "correctIndex": 3,
    "explanation": "Chaque point de sortie rend le contenu fourni indépendamment, donc deux points de sortie dupliquent le contenu (avec ses propres instances/effets).",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 617,
    "type": "theoretical",
    "question": "À quoi la prop `name` de `<slot>` vaut-elle par défaut ?",
    "options": [
      "\"default\"",
      "\"content\"",
      "Le nom du composant",
      "Sans nom, uniquement le fallback"
    ],
    "correctIndex": 0,
    "explanation": "Les slots sans nom sont le slot par défaut, que remplit le contenu enfant ordinaire du composant.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 618,
    "type": "theoretical",
    "question": "Comment le contenu de slot scopé typé fonctionne-t-il avec TypeScript dans les SFC ?",
    "options": [
      "Le parent ne peut pas typer les slot props",
      "`defineSlots<{ item(props: { id: number }): any }>()` type les props qu'un slot reçoit",
      "Les slots ignorent les types au runtime, compilé uniquement en dev",
      "Les slot props doivent être déclarées comme props"
    ],
    "correctIndex": 1,
    "explanation": "defineSlots déclare la signature des props de chaque slot pour que le contenu de slot du parent soit vérifié par rapport à ce que l'enfant passe.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "sfc"
    ]
  },
  {
    "id": 619,
    "type": "theoretical",
    "question": "Quand le contenu de secours d'un slot est-il évalué/rendu comme DOM ?",
    "options": [
      "Toujours, caché derrière le contenu fourni",
      "Uniquement côté serveur",
      "Uniquement quand aucun contenu n'est fourni pour ce slot",
      "Uniquement dans les devtools"
    ],
    "correctIndex": 2,
    "explanation": "Le fallback est rendu à la place du contenu fourni quand celui-ci est absent ; quand un contenu existe, le sous-arbre de fallback n'est pas utilisé.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 620,
    "type": "theoretical",
    "question": "Le contenu d'un slot peut-il contenir un autre composant avec ses propres slots ?",
    "options": [
      "Non, les slots sont réservés au texte",
      "Uniquement un niveau de profondeur",
      "Uniquement des éléments natifs",
      "Oui, le contenu de slot est un contenu de template parent ordinaire et peut imbriquer composants/slots"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de slot vivant dans le template parent, il peut contenir des composants, directives et slots imbriqués arbitraires.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "components"
    ]
  },
  {
    "id": 621,
    "type": "theoretical",
    "question": "Quel est l'objectif principal de provide/inject comparé aux props ?",
    "options": [
      "L'injection de dépendances dans l'arbre sans prop drilling via les intermédiaires",
      "Remplacer les props partout",
      " styler les descendants",
      "L'état de rendu côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Provide/inject permet à un ancêtre de fournir des valeurs directement à des descendants profonds, évitant de transmettre des props dans chaque composant intermédiaire.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 622,
    "type": "theoretical",
    "question": "Les données injectées sont-elles réactives par défaut ?",
    "options": [
      "Toujours un instantané",
      "Uniquement si la valeur fournie est réactive (ref/reactive) ; les valeurs ordinaires restent statiques",
      "inject rend tout réactif",
      "Seuls les objets sont réactifs"
    ],
    "correctIndex": 1,
    "explanation": "L'injection passe la valeur telle quelle ; la réactivité vient du fait de fournir un ref/objet réactif que les descendants lisent.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 623,
    "type": "theoretical",
    "question": "Que se passe-t-il quand `inject(key)` ne trouve aucun fournisseur et qu'aucun défaut n'est donné ?",
    "options": [
      "Il cherche dans window",
      "Il lève toujours une erreur à l'exécution",
      "Il retourne undefined et avertit en développement",
      "Il retourne le composant lui-même"
    ],
    "correctIndex": 2,
    "explanation": "Des injections manquantes se résolvent en undefined (avec un avertissement dev), donc un argument par défaut ou un fournisseur garanti est le pattern sûr.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 624,
    "type": "theoretical",
    "question": "Pourquoi un fournisseur pourrait-il passer un ref readonly via provide ?",
    "options": [
      "Pour laisser les descendants muter silencieusement l'état partagé",
      "Les refs ne peuvent pas être fournis autrement",
      "inject exige readonly",
      "Pour exposer un état partagé en lecture tout en gardant les écritures chez le fournisseur"
    ],
    "correctIndex": 3,
    "explanation": "Fournir une vue readonly partage les mises à jour en direct avec les descendants, tandis que l'ancêtre propriétaire reste le seul écrivain.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "readonly"
    ]
  },
  {
    "id": 625,
    "type": "theoretical",
    "question": "Où commence la résolution d'inject ?",
    "options": [
      "L'ancêtre le plus proche (y compris soi-même ? non — les ancêtres) qui a fourni cette clé",
      "Window/global",
      "Uniquement l'application racine",
      "Les props du parent du composant"
    ],
    "correctIndex": 0,
    "explanation": "La recherche remonte la chaîne des ancêtres et utilise le fournisseur le plus proche, ce qui explique pourquoi un provide plus proche masque un provide plus éloigné.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 626,
    "type": "theoretical",
    "question": "Un composant peut-il injecter une valeur qu'il a lui-même fournie dans le même setup ?",
    "options": [
      "Oui, il se trouve lui-même",
      "Non ; inject se résout depuis les ancêtres, donc provide/inject de la même clé dans un composant ne s'auto-injecte pas",
      "Uniquement avec des clés Symbol",
      "Uniquement dans l'Options API"
    ],
    "correctIndex": 1,
    "explanation": "provide enregistre pour les descendants ; l'inject du fournisseur lui-même regarde vers le haut et manquerait son propre enregistrement.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 627,
    "type": "theoretical",
    "question": "Quel pattern est plus sûr que muter un objet ordinaire injecté depuis de nombreux descendants ?",
    "options": [
      "Utiliser des événements DOM",
      "Injecter le même objet partout et muter librement",
      "Fournir un objet réactif plus des fonctions de mise à jour explicites",
      "Fournir de nouveaux objets à chaque rendu"
    ],
    "correctIndex": 2,
    "explanation": "Fournir l'état avec des actions de mutation (ou un état readonly) garde les changements centralisés et suivables.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 628,
    "type": "theoretical",
    "question": "Comment s'appelle l'équivalent au niveau application de provide ?",
    "options": [
      "defineProvide",
      "app.inject(...)",
      "app.use(key)",
      "app.provide(key, value)"
    ],
    "correctIndex": 3,
    "explanation": "app.provide enregistre des valeurs disponibles pour chaque composant de l'application, le même mécanisme que le provide de composant mais au scope application.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 629,
    "type": "theoretical",
    "question": "Pourquoi utiliser des clés Symbol pour provide/inject dans des bibliothèques ?",
    "options": [
      "Elles évitent les collisions avec les clés utilisateur et ne sont pas converties en chaîne accidentellement",
      "Les Symbols sont plus rapides",
      "Vue exige des Symbols",
      "Les chaînes ne peuvent pas être des clés d'inject"
    ],
    "correctIndex": 0,
    "explanation": "Des Symbols uniques garantissent que la clé d'injection d'une bibliothèque ne peut pas entrer en collision avec une clé d'application du même nom de chaîne.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 630,
    "type": "theoretical",
    "question": "inject fonctionne-t-il dans un composant qui n'est pas un descendant du fournisseur (un sous-arbre frère) ?",
    "options": [
      "Oui, provide est global",
      "Non, la résolution ne remonte que les ancêtres du composant injecteur",
      "Uniquement si la clé est un Symbol",
      "Uniquement après le montage"
    ],
    "correctIndex": 1,
    "explanation": "L'injection suit la chaîne des ancêtres du composant, donc des sous-arbres frères ne peuvent pas voir les provides les uns des autres.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 631,
    "type": "theoretical",
    "question": "Quelle convention nomme une fonction composable ?",
    "options": [
      "N'importe quel nom ; la convention est sans effet sur le comportement",
      "Suffixe `withX`",
      "Préfixe `useX`, par ex. `useCounter()`",
      "Uniquement `getX`"
    ],
    "correctIndex": 2,
    "explanation": "Le préfixe use* signale un helper à scope setup et avec état, et c'est la convention de la communauté, bien que Vue n'impose pas le nom.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 632,
    "type": "theoretical",
    "question": "Que doit retourner un composable pour exposer son état à un composant ?",
    "options": [
      "Uniquement des valeurs ordinaires copiées",
      "L'instance du composant",
      "Une chaîne rendue",
      "Des refs/objets réactifs (et des fonctions), pour que le template de l'appelant reste réactif"
    ],
    "correctIndex": 3,
    "explanation": "Retourner des refs garde le déballage et le suivi intacts chez l'appelant ; retourner des valeurs ordinaires déréférencées les figerait.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 633,
    "type": "theoretical",
    "question": "Quand un composable est-il dit \"stateful\" plutôt que \"utility\" ?",
    "options": [
      "Les composables stateful encapsulent un état réactif par appel ; les utilitaires sont surtout des fonctions pures",
      "Stateful signifie qu'il stocke des données dans localStorage",
      "Les composables utilitaires doivent être asynchrones",
      "Vue ne fait aucune distinction"
    ],
    "correctIndex": 0,
    "explanation": "Un composable stateful crée ses propres refs à chaque invocation, tandis qu'un composable utilitaire enveloppe de la logique sans posséder d'état partagé par appel.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 634,
    "type": "theoretical",
    "question": "Que permet à un composable d'accepter un paramètre `MaybeRefOrGetter` ?",
    "options": [
      "N'accepter que des valeurs ordinaires",
      "Accepter une valeur, un ref ou un getter et normaliser avec toValue() pour que les appelants restent réactifs",
      "Sauter TypeScript",
      "Éviter les props"
    ],
    "correctIndex": 1,
    "explanation": "Des entrées MaybeRefOrGetter laissent les appelants passer des sources réactives (getters dérivés de props) que le composable lit de façon réactive via toValue.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "reactivity"
    ]
  },
  {
    "id": 635,
    "type": "theoretical",
    "question": "Pourquoi le travail asynchrone dans un composable doit-il gérer le nettoyage/les réponses obsolètes ?",
    "options": [
      "Vue annule automatiquement les promesses",
      "Les promesses ne peuvent pas être utilisées dans setup",
      "Sans nettoyage, des réponses désordonnées d'appels rapides peuvent écraser un état plus récent",
      "Le nettoyage ne sert qu'aux timers"
    ],
    "correctIndex": 2,
    "explanation": "Les effets de composables se ré-exécutent quand les entrées changent, donc avorter ou ignorer des résultats fetch obsolètes empêche des données anciennes de l'emporter.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 636,
    "type": "theoretical",
    "question": "Un composable peut-il être utilisé par de nombreux composants pour partager une seule instance d'état ?",
    "options": [
      "Uniquement avec Pinia",
      "Non, chaque appel clone toujours l'état du module",
      "Uniquement via provide/inject",
      "Oui si les refs sont créés hors de la fonction au scope module"
    ],
    "correctIndex": 3,
    "explanation": "Des refs au scope module dans le fichier du composable sont partagées entre appels, tandis que des refs créés dans le corps de la fonction sont par appelant.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "provide-inject"
    ]
  },
  {
    "id": 637,
    "type": "theoretical",
    "question": "Quel est l'endroit recommandé pour appeler des composables basés sur inject ?",
    "options": [
      "Pendant le setup du composant consommateur",
      "Partout, y compris dans des timers",
      "Dans des expressions de template",
      "Uniquement dans un guard de routeur"
    ],
    "correctIndex": 0,
    "explanation": "Comme les autres composables sensibles au cycle de vie, inject se résout contre l'instance actuelle, donc des appels au moment de setup sont requis.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "provide-inject"
    ]
  },
  {
    "id": 638,
    "type": "theoretical",
    "question": "Comment un composable nommé `useMouse` expose-t-il typiquement la position à plusieurs composants ?",
    "options": [
      "Tous les appels partagent automatiquement un seul listener",
      "Chaque appel suit ses propres listeners, sauf si l'état est partagé au niveau module",
      "Il écrit dans des globals de window",
      "Il exige du prop drilling"
    ],
    "correctIndex": 1,
    "explanation": "Des refs/listeners par appel isolent les composants ; le partage n'a lieu que si le composable garde délibérément son état hors de la fonction.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 639,
    "type": "theoretical",
    "question": "Que doit faire un composable avec les listeners d'événements ajoutés dans onMounted ?",
    "options": [
      "Les laisser pour toujours",
      "Les ré-ajouter à chaque rendu",
      "Les retirer dans onUnmounted pour éviter des fuites après la mort du composant",
      "Les stocker sur document"
    ],
    "correctIndex": 2,
    "explanation": "La symétrie du cycle de vie (ajouter au montage, retirer au démontage) empêche des listeners orphelins d'instances de composants mortes.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 640,
    "type": "theoretical",
    "question": "Quel pattern rend les options d'un composable réactives au lieu d'un instantané unique ?",
    "options": [
      "Déstructurer un objet options réactif chez l'appelant",
      "Passer les options via localStorage",
      "Copier les options avec spread au moment de l'appel",
      "Accepter un getter/ref pour les options et lire via toValue() dans les effets"
    ],
    "correctIndex": 3,
    "explanation": "Lire les options via un ref/getter dans watch/computed garde le composable réactif quand les options de l'appelant changent.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 641,
    "type": "theoretical",
    "question": "Que retourne `defineModel()` dans `<script setup>` par défaut ?",
    "options": [
      "Un ref synchronisé avec la valeur v-model du parent",
      "L'objet props",
      "Une fonction emit",
      "Un point de sortie de slot"
    ],
    "correctIndex": 0,
    "explanation": "defineModel crée un ref local dont la valeur est la valeur modèle du parent et dont les écritures émettent update:modelValue.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 642,
    "type": "theoretical",
    "question": "Avec plusieurs modèles via `v-model:first` et `v-model:second`, comment defineModel les nomme-t-il ?",
    "options": [
      "Les deux partagent modelValue",
      "`defineModel(\"first\")` et `defineModel(\"second\")`",
      "Un seul modèle par composant est autorisé",
      "Ce sont des props, pas des modèles"
    ],
    "correctIndex": 1,
    "explanation": "Les modèles nommés correspondent à des appels defineModel(name), chacun avec son propre événement update:<name>.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 643,
    "type": "theoretical",
    "question": "Que fait le modificateur `.trim` utilisé sur un v-model de composant ?",
    "options": [
      "Rien ; trim ne concerne que les inputs",
      "Il nettoie les noms de props",
      "Il est passé à l'enfant via modelModifiers pour que l'enfant l'applique",
      "Il débounce les emits en nettoyant des événements"
    ],
    "correctIndex": 2,
    "explanation": "Sur les composants, les modificateurs arrivent dans la prop `modelModifiers`, pour que l'enfant implémente lui-même le nettoyage/l'analyse.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 644,
    "type": "theoretical",
    "question": "Comment un input personnalisé enfant implémente-t-il v-model sans defineModel ?",
    "options": [
      "Les slots portent la valeur",
      "Lire directement la valeur DOM dans le parent",
      "Utiliser uniquement v-bind:value",
      "Déclarer la prop modelValue, émettre update:modelValue à la saisie"
    ],
    "correctIndex": 3,
    "explanation": "Le pattern manuel est le contrat documenté : la valeur entre via la prop, les changements tapés sortent via update:modelValue.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 645,
    "type": "theoretical",
    "question": "Quel défaut `defineModel({ default: 0 })` fournit-il ?",
    "options": [
      "Quand le parent omet le modèle, le modèle local démarre à 0",
      "Le parent doit toujours passer une valeur",
      "Il rend le modèle readonly",
      "Il désactive les mises à jour"
    ],
    "correctIndex": 0,
    "explanation": "Les options du modèle acceptent un défaut utilisé quand le parent ne lie pas ce v-model, reflétant les défauts de props.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props"
    ]
  },
  {
    "id": 646,
    "type": "theoretical",
    "question": "Sur les inputs natifs, quel événement v-model écoute-t-il par défaut (inputs texte) ?",
    "options": [
      "click",
      "input",
      "change uniquement (c'est .lazy)",
      "submit"
    ],
    "correctIndex": 1,
    "explanation": "Les inputs texte se synchronisent à chaque événement input ; .lazy bascule la synchronisation sur l'événement change.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 647,
    "type": "theoretical",
    "question": "Que lie `v-model` sur un `<select multiple>` ?",
    "options": [
      "Une seule chaîne",
      "Un objet d'options",
      "Un tableau des valeurs d'options sélectionnées",
      "Rien sans formulaire"
    ],
    "correctIndex": 2,
    "explanation": "Les selects multiples collectent chaque valeur d'option sélectionnée dans un tableau lié au modèle.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 648,
    "type": "theoretical",
    "question": "Comment `true-value`/`false-value` affectent-ils un v-model de case à cocher ?",
    "options": [
      "Ils définissent des attributs value ignorés par le modèle",
      "Ils exigent .number",
      "Ils n'affectent que le style",
      "Cocher stocke true-value et décocher stocke false-value dans le modèle"
    ],
    "correctIndex": 3,
    "explanation": "Des valeurs true/false personnalisées remplacent le stockage booléen par défaut, par ex. les chaînes yes/no dans la variable liée.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 649,
    "type": "theoretical",
    "question": "Que peut accepter `defineModel` comme options (Vue 3.4+) outre default ?",
    "options": [
      "`required`, `default`, et des déclarations de type pour la validation en dev",
      "Uniquement un id DOM",
      "Un nom de slot",
      "Une classe CSS"
    ],
    "correctIndex": 0,
    "explanation": "Les options du modèle reflètent les props (required/default) pour que des liaisons manquantes avertissent en dev et que des défauts comblent les absences.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "props"
    ]
  },
  {
    "id": 650,
    "type": "theoretical",
    "question": "Pourquoi écrire `model.value = x` dans un enfant ne change-t-il pas directement le parent sans un aller-retour emit ?",
    "options": [
      "Il change toujours directement l'objet parent",
      "Les écritures defineModel émettent update:modelValue ; le parent doit assigner sa variable liée",
      "defineModel est unidirectionnel",
      "Les enfants ne peuvent pas écrire dans les modèles"
    ],
    "correctIndex": 1,
    "explanation": "L'écriture dans le ref local déclenche l'événement update ; le parent reste propriétaire de l'état lié et applique la nouvelle valeur.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 651,
    "type": "theoretical",
    "question": "Que devient l'état local d'un composant enfant quand sa branche v-if bascule de faux à vrai ?",
    "options": [
      "L'état persiste comme avec v-show",
      "L'état est déplacé vers le parent",
      "Le sous-arbre est supprimé puis recréé, donc l'état local est réinitialisé",
      "v-if lève une erreur pour les composants"
    ],
    "correctIndex": 2,
    "explanation": "v-if détruit le DOM et l'instance quand la condition est fausse et en crée une nouvelle quand elle est vraie, contrairement à v-show qui se contente de masquer l'élément.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 652,
    "type": "theoretical",
    "question": "Comment `v-else` doit-il être placé par rapport à son `v-if` ?",
    "options": [
      "N'importe où plus loin dans le même parent",
      "Sur un autre composant",
      "À l'intérieur de l'élément v-if",
      "Immédiatement après l'élément v-if/v-else-if (espaces et commentaires ignorés)"
    ],
    "correctIndex": 3,
    "explanation": "La chaîne repose sur des frères syntaxiques : v-else doit suivre directement l'élément conditionnel qu'il complète.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 653,
    "type": "theoretical",
    "question": "Quand `v-show` est-il préférable à `v-if` pour basculer l'affichage ?",
    "options": [
      "Pour des petits éléments basculés souvent, où le coût de création/destruction domine",
      "Pour des sous-arbres coûteux ou volumineux basculés rarement",
      "Jamais ; v-show gagne toujours",
      "Uniquement côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "v-show garde l'élément monté et bascule son style, ce qui est peu coûteux pour des bascules fréquentes ; v-if convient aux contenus lourds et rarement basculés.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "performance"
    ]
  },
  {
    "id": 654,
    "type": "theoretical",
    "question": "Qu'apporte `<template v-if=\"ok\">` qu'un v-if sur un seul élément ne permet pas ?",
    "options": [
      "Le rendu de texte uniquement",
      "Le rendu conditionnel de plusieurs éléments racines comme une seule branche",
      "Des branches réservées au serveur",
      "Des clés automatiques"
    ],
    "correctIndex": 1,
    "explanation": "Un wrapper template regroupe plusieurs éléments sous une seule condition sans introduire de véritable élément DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 655,
    "type": "theoretical",
    "question": "Comment le compilateur de Vue traite-t-il une chaîne v-if à trois branches ?",
    "options": [
      "Seule la première branche est compilée",
      "Les branches sont rendues simultanément",
      "Chaque branche devient un bloc conditionnel choisi selon l'ordre d'évaluation des conditions",
      "v-else-if est un raccourci pour v-show"
    ],
    "correctIndex": 2,
    "explanation": "La chaîne est compilée en branches conditionnelles ordonnées ; la première condition vraie l'emporte et les autres ne sont pas rendues.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 656,
    "type": "theoretical",
    "question": "`v-else-if` peut-il exister sans `v-if` précédent ?",
    "options": [
      "Oui, il se comporte comme v-if",
      "Uniquement avec v-show",
      "Uniquement dans un <template>",
      "Non, la chaîne doit commencer par v-if"
    ],
    "correctIndex": 3,
    "explanation": "else-if prolonge une chaîne : sans v-if initial, il n'a aucune chaîne à étendre et la syntaxe est invalide.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 657,
    "type": "theoretical",
    "question": "Que faut-il utiliser pour choisir entre des types de composants entièrement différents à un même emplacement ?",
    "options": [
      "v-if/v-else avec des composants différents (plus une key si l'état ne doit pas être réutilisé)",
      "v-show sur les deux avec des conflits d'affichage",
      "Uniquement du CSS",
      "v-for avec un seul élément par type"
    ],
    "correctIndex": 0,
    "explanation": "Changer de définition de composant se fait avec v-if/v-else (ou :is dynamique) ; ajouter une key distincte évite une réutilisation involontaire d'instance.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "components"
    ]
  },
  {
    "id": 658,
    "type": "theoretical",
    "question": "Quel effet a initialement la bascule d'une ref de v-if pendant le setup (avant le montage) ?",
    "options": [
      "Aucun jusqu'au montage",
      "Le premier rendu utilise simplement la valeur courante de la branche",
      "Elle met une erreur en file",
      "Mounted devient conditionnel"
    ],
    "correctIndex": 1,
    "explanation": "v-if est évalué pendant le rendu : l'état avant montage détermine simplement quelle branche le rendu initial crée.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "lifecycle"
    ]
  },
  {
    "id": 659,
    "type": "theoretical",
    "question": "Pourquoi mettre une `key` sur deux éléments de même balise dans des branches if/else quand l'état du DOM doit être réinitialisé ?",
    "options": [
      "Les keys sont ignorées avec v-if",
      "Les keys rendent v-if immédiat",
      "Sans key, Vue peut réutiliser l'élément avec son état DOM (par exemple un champ déjà saisi) ; une key différente force la recréation",
      "La key ne compte que dans v-for"
    ],
    "correctIndex": 2,
    "explanation": "Les éléments au même emplacement sont patchés ou réutilisés par défaut ; des keys distinctes forcent un nouvel élément lors du changement de branche.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 660,
    "type": "theoretical",
    "question": "Comment est évalué `v-if=\"count\"` quand count vaut 0 ?",
    "options": [
      "Vrai (la branche non vide est rendue)",
      "count est converti en la chaîne \"0\", qui est vraie",
      "Une erreur pour les nombres",
      "Faux, la branche n'est pas créée"
    ],
    "correctIndex": 3,
    "explanation": "La véracité JavaScript standard s'applique : 0 est faux, donc l'élément v-if n'est pas rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 661,
    "type": "theoretical",
    "question": "Quelles formes de source `v-for` peut-il parcourir ?",
    "options": [
      "Des tableaux, des objets, des nombres (1..n) et des chaînes (caractère par caractère dans le traitement intégré)",
      "Uniquement des tableaux",
      "Uniquement des refs",
      "Uniquement des NodeList du DOM"
    ],
    "correctIndex": 0,
    "explanation": "v-for accepte des sources de type tableau, y compris des objets (valeur/clé/index), des plages issues d'un nombre et des chaînes, chacune avec des alias positionnels.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 662,
    "type": "theoretical",
    "question": "Pourquoi Vue avertit-il quand des éléments v-for n'ont pas de key (ou ont des keys en double) dans une liste réordonnable ?",
    "options": [
      "Les keys sont purement esthétiques",
      "Un diff sans identité stable peut réutiliser le mauvais état DOM ou de composant pour les éléments déplacés",
      "Les keys ne servent qu'aux transitions CSS",
      "Des keys en double trient plus vite"
    ],
    "correctIndex": 1,
    "explanation": "Les keys donnent au diff une identité stable par élément ; des keys absentes ou en double brisent cette correspondance et peuvent rattacher l'état à la mauvaise ligne.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 663,
    "type": "theoretical",
    "question": "Quel est le second alias dans `v-for=\"item in list\"` lorsqu'on veut un index ?",
    "options": [
      "Il n'existe pas d'alias d'index",
      "Les keys correspondent automatiquement à l'index",
      "`v-for=\"(item, index) in list\"`",
      "Utilisez item.$index"
    ],
    "correctIndex": 2,
    "explanation": "Le second alias facultatif est l'index pour les tableaux (la clé puis l'index pour les objets) ; il sert à l'affichage ou comme key de dernier recours.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 664,
    "type": "theoretical",
    "question": "Pourquoi utiliser l'index du tableau comme key est-il risqué pour une liste dont les éléments ont un état de saisie local ?",
    "options": [
      "Les keys d'index sont toujours invalides",
      "Cela ne casse que le SSR",
      "Les index ne peuvent pas être des nombres",
      "Après une insertion, une suppression ou un tri, Vue réutilise le DOM par position : le texte saisi reste lié à la position et non à l'élément"
    ],
    "correctIndex": 3,
    "explanation": "Des keys positionnelles lient l'identité à la place dans la liste : un réordonnancement laisse l'état du composant et du DOM attaché à la place plutôt qu'à la donnée.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 665,
    "type": "theoretical",
    "question": "Que fait `v-for` sur un `<template>` ?",
    "options": [
      "Il répète les enfants du template pour chaque élément sans ajouter d'élément englobant",
      "Il ne rend rien",
      "Il trie les enfants",
      "Il ne fonctionne qu'avec v-if"
    ],
    "correctIndex": 0,
    "explanation": "Un v-for sur template répète un fragment d'enfants par élément, ce qui évite un nœud DOM englobant supplémentaire.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 666,
    "type": "theoretical",
    "question": "Quelle mutation de tableau n'est PAS réactive lorsqu'elle est appelée directement sur une copie de tableau réactif ?",
    "options": [
      "Un push sur le tableau réactif",
      "Muter une copie simple obtenue par spread `[...arr]` puis l'abandonner",
      "Un splice sur le tableau réactif",
      "Affecter un nouveau tableau à la ref"
    ],
    "correctIndex": 1,
    "explanation": "La réactivité passe par le proxy réactif ou la valeur de la ref ; muter une copie simple détachée ne peut pas notifier les effets.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactivity"
    ]
  },
  {
    "id": 667,
    "type": "theoretical",
    "question": "Que représente le troisième alias dans l'itération d'objet `v-for=\"(v, k, i) in obj\"` ?",
    "options": [
      "Le parent",
      "Le type de la clé",
      "L'index d'itération (base 0)",
      "Une ref vers l'élément"
    ],
    "correctIndex": 2,
    "explanation": "L'itération d'objet expose la valeur, la clé puis l'index dans cet ordre, en suivant l'ordre d'énumération des entrées.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 668,
    "type": "theoretical",
    "question": "Pour afficher une vue triée, où faut-il effectuer le tri plutôt que de muter la source dans v-for ?",
    "options": [
      "Dans le template via .sort() en mutant la source",
      "Avec la propriété CSS order, uniquement pour les lecteurs d'écran",
      "En inversant le DOM manuellement",
      "Dans un computed qui renvoie un nouveau tableau trié, en laissant l'ordre de la source intact"
    ],
    "correctIndex": 3,
    "explanation": "Un computed renvoyant une copie triée préserve la liste source et se recalcule quand elle change, ce qui évite un réordonnancement en place surprenant.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "computed"
    ]
  },
  {
    "id": 669,
    "type": "theoretical",
    "question": "Que deviennent les lignes v-for quand la source devient vide ?",
    "options": [
      "Aucune ligne n'est rendue ; le conteneur reste vide",
      "Les lignes restent avec un avertissement",
      "Vue affiche la première ligne",
      "Vue lève une erreur de rendu"
    ],
    "correctIndex": 0,
    "explanation": "L'itération sur une source vide produit zéro copie et ne laisse que le contenu statique alentour.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 670,
    "type": "theoretical",
    "question": "Pourquoi v-for et v-if sur le même élément peuvent-ils surprendre les développeurs avec Vue 3 ?",
    "options": [
      "v-for est ignoré quand v-if est présent",
      "v-if a une priorité plus élevée : un filtrage par élément ne se comporte pas comme prévu (utilisez un template parent ou un filtre en computed)",
      "Les deux sont interdits",
      "v-if gagne toujours et masque toutes les lignes"
    ],
    "correctIndex": 1,
    "explanation": "En Vue 3, v-if est évalué avant v-for : une condition qui référence l'alias de l'élément échoue ou se comporte mal ; englobez plutôt dans un template ou pré-filtrez la source.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 671,
    "type": "theoretical",
    "question": "Quel argument un handler de méthode reçoit-il par défaut lorsqu'on y fait référence avec `@click=\"save\"` ?",
    "options": [
      "Aucun argument, jamais",
      "L'instance du composant",
      "L'objet Event natif",
      "L'élément courant du v-for"
    ],
    "correctIndex": 2,
    "explanation": "Les références de méthode reçoivent l'événement comme premier argument ; les instructions inline peuvent y accéder via $event.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 672,
    "type": "theoretical",
    "question": "Que transmet `@click=\"save(item.id)\"` à save ?",
    "options": [
      "L'événement uniquement",
      "Rien",
      "save elle-même",
      "Le résultat évalué de l'expression item.id (appelez-la avec $event explicitement pour recevoir aussi l'événement)"
    ],
    "correctIndex": 3,
    "explanation": "Un appel inline évalue ses arguments dans le scope ; l'événement n'est disponible sous `$event` que s'il est transmis explicitement.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 673,
    "type": "theoretical",
    "question": "Que fait le modificateur d'événement `.passive` ?",
    "options": [
      "Il marque le listener comme passif, de sorte que le navigateur n'a pas besoin de bloquer le défilement pour appeler preventDefault",
      "Il arrête la propagation",
      "Il le rend ponctuel",
      "Il retarde d'un tick"
    ],
    "correctIndex": 0,
    "explanation": "Les listeners passifs promettent de ne pas annuler l'événement, ce qui améliore les performances de défilement pour les handlers tactiles/de molette.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "performance"
    ]
  },
  {
    "id": 674,
    "type": "theoretical",
    "question": "Que correspond `@keydown.enter` ?",
    "options": [
      "Tout keyup",
      "Un keydown où la touche est Entrée",
      "Uniquement les clics sur le texte Entrée",
      "La soumission du formulaire"
    ],
    "correctIndex": 1,
    "explanation": "Les modificateurs de touche filtrent l'événement selon les alias de e.key tels que enter, esc, space et les flèches.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 675,
    "type": "theoretical",
    "question": "Qu'apporte `.exact` aux modificateurs de touche/système ?",
    "options": [
      "Une correspondance exacte de chaîne pour les touches",
      "Des coordonnées exactes en pixels",
      "Le handler ne s'exécute que lorsque cette combinaison exacte de modificateurs est enfoncée (aucune touche système supplémentaire)",
      "Il désactive tous les autres handlers"
    ],
    "correctIndex": 2,
    "explanation": ".exact exige que l'ensemble des touches système enfoncées soit égal à celui spécifié, empêchant par exemple Ctrl+Entrée de déclencher un handler Entrée simple.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 676,
    "type": "theoretical",
    "question": "Que font les modificateurs système `.ctrl`, `.alt`, `.shift`, `.meta` ?",
    "options": [
      "Ils ne fonctionnent qu'avec les événements de souris",
      "Ils ouvrent les menus du système d'exploitation",
      "Ils changent le `this` du handler",
      "Ils exigent que cette touche système soit maintenue (combinée avec .exact pour l'exclusivité)"
    ],
    "correctIndex": 3,
    "explanation": "Les modificateurs système conditionnent le handler à l'état du clavier au moment de l'événement ; .exact interdit en outre les autres touches système.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 677,
    "type": "theoretical",
    "question": "Que garantit `@submit.prevent` sur un formulaire ?",
    "options": [
      "preventDefault() est appelé, de sorte que le navigateur ne recharge/navigue pas lors de la soumission",
      "La validation s'exécute",
      "Les données du formulaire sont sérialisées",
      "Tous les inputs deviennent obligatoires"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur prevent supprime le comportement de soumission par défaut, laissant la gestion entièrement au JavaScript.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 678,
    "type": "theoretical",
    "question": "Peut-on écouter des noms d'événements arbitraires avec des arguments v-on dynamiques, par ex. `@[eventName]` ?",
    "options": [
      "Non, les noms d'événements sont statiques",
      "Oui, l'argument est évalué",
      "Uniquement les événements natifs",
      "Uniquement dans l'Options API"
    ],
    "correctIndex": 1,
    "explanation": "Comme v-bind, les arguments de v-on peuvent être des expressions dynamiques, ce qui permet un attachement générique de handlers dans les templates de type rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 679,
    "type": "theoretical",
    "question": "Que change `.capture` dans l'ordre des événements ?",
    "options": [
      "Il arrête l'événement",
      "Il rend le handler passif",
      "Le listener s'exécute pendant la phase de capture, avant les listeners en phase de bullage sur les ancêtres",
      "Il anti-rebondit les clics"
    ],
    "correctIndex": 2,
    "explanation": "Les listeners en capture interceptent les événements sur le trajet descendant avant qu'ils n'atteignent la cible et ne remontent en bullage.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 680,
    "type": "theoretical",
    "question": "Qu'est-ce que `$event` dans une expression de handler inline ?",
    "options": [
      "L'instance du composant",
      "Une prop de slot",
      "La valeur de v-model",
      "L'objet événement natif (ou émis par un composant)"
    ],
    "correctIndex": 3,
    "explanation": "Le scope d'un handler inline expose l'événement dispatché sous $event pour le transmettre explicitement aux fonctions.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "templates"
    ]
  },
  {
    "id": 681,
    "type": "theoretical",
    "question": "Dans `:class=\"{ active: isActive, big: isBig }\"`, quand Vue fusionne-t-il avec la classe statique ?",
    "options": [
      "Elles fusionnent : classe statique plus classes dynamiques aux clés truthy",
      "La classe statique est écrasée",
      "L'objet dynamique remplace la classe statique",
      "Seules les clés dynamiques s'appliquent"
    ],
    "correctIndex": 0,
    "explanation": "Les classes statiques et dynamiques se composent, donc `class=\"btn\"` plus une liaison d'objet conserve btn et ajoute les clés truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 682,
    "type": "theoretical",
    "question": "Comment écrit-on les clés de `:style` pour les propriétés CSS dans les objets JS ?",
    "options": [
      "Elles doivent être uniquement en kebab-case",
      "CamelCase et chaînes kebab-case fonctionnent tous deux ; Vue normalise",
      "Uniquement des nombres",
      "Uniquement des variables CSS"
    ],
    "correctIndex": 1,
    "explanation": "Vue accepte les clés de style camelCase et les chaînes kebab-case, en les convertissant vers les noms de propriétés CSS corrects (avec gestion des préfixes vendeurs).",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 683,
    "type": "theoretical",
    "question": "Que fait un tableau `:style=\"[base, override]\"` sur les propriétés en conflit ?",
    "options": [
      "Le premier l'emporte",
      "Les deux sont invalides",
      "Les objets ultérieurs écrasent les antérieurs pour la même propriété",
      "Il concatène les valeurs avec des virgules"
    ],
    "correctIndex": 2,
    "explanation": "Les objets de style en tableau fusionnent de gauche à droite, donc les entrées ultérieures écrasent les valeurs antérieures pour les propriétés dupliquées.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 684,
    "type": "theoretical",
    "question": "`:class` peut-il recevoir un tableau imbriqué mêlant chaînes, objets et conditionnels ?",
    "options": [
      "Non, uniquement des chaînes plates",
      "Uniquement des valeurs computed",
      "Un seul objet est autorisé",
      "Oui ; les tableaux peuvent s'imbriquer et les éléments être des chaînes ou des objets aux clés truthy"
    ],
    "correctIndex": 3,
    "explanation": "La syntaxe de tableau de classes normalise récursivement chaînes, objets et tableaux imbriqués en une liste finale de classes.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 685,
    "type": "theoretical",
    "question": "Que `:style=\"{ color: isWarn ? 'red' : 'black' }\"` applique-t-il ?",
    "options": [
      "L'une des couleurs selon isWarn au rendu",
      "Un rouge statique toujours",
      "Les deux couleurs",
      "Il lie une classe à la place"
    ],
    "correctIndex": 0,
    "explanation": "Les valeurs de style sont des expressions réactives ordinaires ; le ternaire choisit la valeur liée à chaque rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 686,
    "type": "theoretical",
    "question": "Comment lier des propriétés personnalisées CSS via :style ?",
    "options": [
      "Les clés kebab sont impossibles",
      "Des clés comme `\"--theme-color\"` (ou via un objet) sont définies comme propriétés personnalisées",
      "Seule la liaison de classe prend en charge les variables",
      "Vue les renomme en classes"
    ],
    "correctIndex": 1,
    "explanation": "Les clés de chaîne commençant par -- sont transmises telles quelles comme variables CSS, ce qui permet des valeurs thématiques issues de l'état réactif.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 687,
    "type": "theoretical",
    "question": "Que devient une clé de classe dynamique dont la valeur devient falsy ultérieurement ?",
    "options": [
      "Elle reste, car les classes sont collantes",
      "Elle devient class=\"false\"",
      "Vue retire cette classe au prochain patch",
      "Seule la dernière clé est retirée"
    ],
    "correctIndex": 2,
    "explanation": "Les liaisons de classes sont diffées à chaque rendu, donc les clés devenues falsy sont retirées de l'élément.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 688,
    "type": "theoretical",
    "question": "Vue ajoute-t-il automatiquement `px` aux valeurs de style numériques ?",
    "options": [
      "Oui pour toutes les propriétés",
      "Uniquement dans les styles scopés",
      "Jamais",
      "Pour certaines propriétés mesurées en unités il ajoute px ; d'autres (comme font-weight/z-index) restent sans unité"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs numériques des propriétés dimensionnelles reçoivent px par défaut, tandis que les propriétés sans unité conservent le nombre nu.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 689,
    "type": "theoretical",
    "question": "Comment le `style=\"...\"` statique et `:style` interagissent-ils ?",
    "options": [
      "Ils fusionnent ; les liaisons dynamiques mettent à jour/écrasent les propriétés correspondantes",
      "Le dynamique remplace entièrement le statique",
      "Le statique n'est un repli que lorsque le dynamique est vide",
      "Le statique doit être retiré pour que le dynamique fonctionne"
    ],
    "correctIndex": 0,
    "explanation": "Vue fusionne le style inline statique avec la liaison dynamique, laissant les valeurs réactives écraser des propriétés individuelles.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 690,
    "type": "theoretical",
    "question": "Quel est l'avantage de lier les classes depuis les données plutôt que de basculer classList manuellement ?",
    "options": [
      "Les liaisons contournent le CSS",
      "Le DOM manuel est écrasé par les re-rendus ; les liaisons sont réappliquées de façon déclarative depuis l'état",
      "classList est interdit dans Vue",
      "Les liaisons sont toujours plus rapides"
    ],
    "correctIndex": 1,
    "explanation": "Les liaisons déclaratives dérivent les classes de l'état à chaque patch, donc les re-rendus ne peuvent pas désynchroniser le DOM du modèle.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding",
      "reactivity"
    ]
  },
  {
    "id": 691,
    "type": "theoretical",
    "question": "Que synchronise `v-model` sur un input texte par défaut pour la composition IME ?",
    "options": [
      "Chaque frappe, y compris la composition IME partielle, est validée",
      "L'entrée IME n'est pas prise en charge",
      "Vue gère les événements de composition pour qu'une saisie chinoise/japonaise ne se valide pas prématurément",
      "Seul .lazy fonctionne avec l'IME"
    ],
    "correctIndex": 2,
    "explanation": "v-model écoute compositionend sur les inputs compatibles IME, évitant que des valeurs partielles en pinyin/kana soient traitées comme texte final.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 692,
    "type": "theoretical",
    "question": "Avec des cases à cocher liées à un même modèle tableau, que fait le décochage ?",
    "options": [
      "Il définit tout le modèle à false",
      "Il bascule un booléen à la place",
      "Il vide le tableau",
      "Il retire la valeur de cette case à cocher du tableau"
    ],
    "correctIndex": 3,
    "explanation": "Les modèles tableau de cases à cocher reflètent l'ensemble coché : cocher ajoute la valeur, décocher la retire.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 693,
    "type": "theoretical",
    "question": "Que contient le v-model d'un groupe de boutons radio lorsque rien n'est sélectionné initialement ?",
    "options": [
      "Ce que contient le ref lié initialement (souvent null/undefined jusqu'à ce que l'utilisateur choisisse)",
      "La valeur du premier bouton radio automatiquement",
      "La chaîne \"none\"",
      "false"
    ],
    "correctIndex": 0,
    "explanation": "Les modèles radio reflètent simplement la variable liée ; rien n'est auto-sélectionné sauf si la valeur initiale du modèle correspond à un bouton radio.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 694,
    "type": "theoretical",
    "question": "Que fait `.number` avec un suffixe non numérique comme \"12px\" (selon le comportement de parseFloat) ?",
    "options": [
      "Il stocke la chaîne brute",
      "Il stocke 12 (parseFloat s'arrête au suffixe)",
      "Il stocke toujours NaN",
      "Il rejette la saisie"
    ],
    "correctIndex": 1,
    "explanation": ".number applique parseFloat lorsque c'est possible : \"12px\" devient 12, tandis qu'une entrée entièrement non numérique reste la chaîne d'origine.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 695,
    "type": "theoretical",
    "question": "Pour `<select v-model=\"picked\">` avec des objets `:value`, comment la sélection est-elle appariée ?",
    "options": [
      "Par le texte du libellé de l'option",
      "Par l'index",
      "Par égalité stricte entre la valeur du modèle et la valeur liée de chaque option",
      "Par l'attribut value sérialisé en chaîne"
    ],
    "correctIndex": 2,
    "explanation": ":value lié conserve l'identité/le type de l'objet, et Vue sélectionne l'option dont la valeur est strictement égale au modèle.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 696,
    "type": "theoretical",
    "question": "Qu'un textarea doit-il utiliser comme contenu initial lorsqu'il utilise aussi v-model ?",
    "options": [
      "Le texte interne écrase le modèle",
      "Le texte interne devient un second modèle",
      "Les deux sont concaténés",
      "La valeur du modèle ; le texte interne est ignoré (utilisez placeholder pour les indications)"
    ],
    "correctIndex": 3,
    "explanation": "v-model est propriétaire de la valeur du textarea, donc le texte interne statique est ignoré au profit de la variable liée.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 697,
    "type": "theoretical",
    "question": "Que change `.lazy` pour un v-model de select/case à cocher ?",
    "options": [
      "La synchronisation attend l'événement change au lieu de input (pertinent surtout pour le texte)",
      "Il désactive le contrôle",
      "Il rogne les valeurs",
      "Il ajoute une conversion numérique"
    ],
    "correctIndex": 0,
    "explanation": ".lazy fait passer la synchronisation des inputs texte de input à change ; sur d'autres contrôles, l'événement natif est déjà de type change.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 698,
    "type": "theoretical",
    "question": "Comment `v-model` gère-t-il un input fichier ?",
    "options": [
      "Il lit les fichiers dans le modèle automatiquement",
      "Il ne prend pas en charge les inputs fichier pour la liaison de valeur ; utilisez des handlers change/FormData",
      "Le modèle contient la FileList de façon réactive",
      "Il téléverse automatiquement"
    ],
    "correctIndex": 1,
    "explanation": "Les règles de sécurité interdisent de définir les valeurs d'inputs fichier par script, donc Vue documente la gestion des fichiers via les événements change et FormData.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 699,
    "type": "theoretical",
    "question": "Que fait `.trim` sur le modèle d'un input texte pendant la synchronisation ?",
    "options": [
      "Il rogne à chaque rendu",
      "Il n'affecte que le style de validation",
      "Il retire les espaces de début/fin de la valeur du modèle stockée à la saisie",
      "Il ne fonctionne qu'avec .number"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur trim assainit la chaîne synchronisée pour que les espaces environnants n'entrent pas dans l'état lié.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 700,
    "type": "theoretical",
    "question": "Pourquoi lier les options de select avec :value plutôt qu'avec une value statique pour des données non-chaînes ?",
    "options": [
      "Les valeurs statiques ne peuvent pas exister",
      "v-model exige des objets",
      "Select ne prend en charge que les chaînes",
      "Les attributs statiques sont toujours des chaînes, perdant l'identité objet/nombre que :value préserve"
    ],
    "correctIndex": 3,
    "explanation": "Les attributs value simples arrivent comme chaînes ; :value lié préserve l'objet/nombre d'origine pour un appariement exact du modèle.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms",
      "v-model"
    ]
  },
  {
    "id": 701,
    "type": "theoretical",
    "question": "Quelle hiérarchie logique le contenu téléporté conserve-t-il ?",
    "options": [
      "Il reste un enfant logique de son parent Teleport pour inject/événements/état, seulement déplacé physiquement dans le DOM",
      "Il devient un enfant de la cible dans l'arbre de Vue",
      "Il doit être remonté à la cible",
      "Il perd son contexte parent"
    ],
    "correctIndex": 0,
    "explanation": "Teleport ne déplace que le placement DOM ; la hiérarchie des composants pour provide/inject, les événements et le cycle de vie reste là où Teleport a été écrit.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 702,
    "type": "theoretical",
    "question": "Comment les événements natifs du contenu téléporté atteignent-ils les handlers des ancêtres logiques ?",
    "options": [
      "Ils bulle à travers les ancêtres DOM physiques de la cible",
      "Ils suivent l'arbre logique (Vue ajuste la propagation pour le contenu téléporté)",
      "Les événements sont abandonnés",
      "Ils n'atteignent que document"
    ],
    "correctIndex": 1,
    "explanation": "Vue préserve le bullage logique pour les nœuds téléportés, donc un handler de clic sur le parent logique reçoit toujours l'événement.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "event-handling"
    ]
  },
  {
    "id": 703,
    "type": "theoretical",
    "question": "Que fait le basculement de `disabled` de Teleport de true à false aux composants enfants ?",
    "options": [
      "Il les remonte à neuf",
      "Il les masque définitivement",
      "Il déplace le même DOM/les mêmes instances vers la cible, en préservant l'état",
      "Il copie le contenu aux deux endroits"
    ],
    "correctIndex": 2,
    "explanation": "disabled bascule le placement physique entre l'emplacement d'origine et la cible sans recréer les composants du sous-arbre.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 704,
    "type": "theoretical",
    "question": "Que deviennent les mises à jour réactives à l'intérieur du contenu Teleport ?",
    "options": [
      "Elles se figent au moment du teleport",
      "Les mises à jour exigent un remontage",
      "Seul le conteneur cible se met à jour",
      "Elles se mettent à jour normalement car le sous-arbre est le même arbre réactif"
    ],
    "correctIndex": 3,
    "explanation": "Teleport est une directive de placement, pas un instantané : le contenu reste dans l'arbre de rendu réactif normal.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "reactivity"
    ]
  },
  {
    "id": 705,
    "type": "theoretical",
    "question": "Quel avertissement/comportement se produit lorsque `to` de Teleport ne correspond à aucun élément ?",
    "options": [
      "Vue avertit que la cible n'a pas été trouvée et que le contenu peut ne pas apparaître correctement",
      "Il rend toujours silencieusement sur place",
      "Il crée automatiquement une nouvelle div",
      "Il lève toujours une erreur pendant setup"
    ],
    "correctIndex": 0,
    "explanation": "Le sélecteur de cible doit se résoudre vers un élément existant (ou être différé) ; un échec est un avertissement en développement car le placement est impossible.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 706,
    "type": "theoretical",
    "question": "Plusieurs Teleports peuvent-ils cibler le même conteneur ?",
    "options": [
      "Non, un seul par conteneur",
      "Oui, plusieurs fragments téléportés peuvent s'ajouter dans une même cible dans l'ordre",
      "Uniquement depuis le même composant",
      "Uniquement vers body"
    ],
    "correctIndex": 1,
    "explanation": "Les cibles sont des conteneurs ordinaires ; plusieurs composants Teleport peuvent contribuer des fragments au même élément de destination.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 707,
    "type": "theoretical",
    "question": "Pourquoi utiliser Teleport pour une modale plutôt que de la rendre à la racine par prop drilling ?",
    "options": [
      "Teleport évite v-if",
      "Les modales ne peuvent pas être des composants",
      "Teleport réutilise le contexte du parent logique tout en échappant aux contextes overflow/stacking des ancêtres",
      "Il rend uniquement côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Une modale rendue profondément dans un sous-arbre peut être rognée par des ancêtres en overflow/transform ; Teleport la place dans body tout en conservant l'accès logique à l'état/inject du parent.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 708,
    "type": "theoretical",
    "question": "Quel souci SSR `defer` de Teleport traite-t-il ?",
    "options": [
      "Les guards de route",
      "Le chargement CSS",
      "La résolution des promesses",
      "La cible d'hydratation peut ne pas exister côté client au moment du montage initial"
    ],
    "correctIndex": 3,
    "explanation": "Avec defer, Teleport attend la fin du montage pour résoudre sa cible, évitant les échecs lorsque le conteneur se rend plus tard dans le même arbre.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "ssr"
    ]
  },
  {
    "id": 709,
    "type": "theoretical",
    "question": "Un v-if à l'intérieur de Teleport contrôle-t-il toujours l'enfant téléporté ?",
    "options": [
      "Oui, Teleport enveloppe le rendu conditionnel normal dans son sous-arbre",
      "Non, Teleport désactive v-if",
      "v-if déplace Teleport lui-même",
      "Seul disabled fonctionne avec v-if"
    ],
    "correctIndex": 0,
    "explanation": "Teleport ne fait que relocaliser ses enfants rendus ; les directives comme v-if à l'intérieur opèrent normalement sur le sous-arbre enfant.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "v-if"
    ]
  },
  {
    "id": 710,
    "type": "theoretical",
    "question": "Que Teleport to=\"body\" ne change-t-il PAS chez un composant enfant ?",
    "options": [
      "Son parent DOM",
      "Son cycle de vie",
      "Ses props",
      "Son parent logique/chaîne inject"
    ],
    "correctIndex": 1,
    "explanation": "Props, résolution inject et cycle de vie suivent tous l'arbre logique ; seul le placement DOM physique diffère.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 711,
    "type": "theoretical",
    "question": "Quels types de dépendances asynchrones Suspense peut-il attendre dans son slot par défaut ?",
    "options": [
      "Uniquement des minuteurs",
      "Uniquement la navigation du routeur",
      "Des composants async setup() et des composants asynchrones (defineAsyncComponent) dans son sous-arbre",
      "Uniquement des appels fetch() non attendus nulle part"
    ],
    "correctIndex": 2,
    "explanation": "Suspense suit les dépendances async setup/composant asynchrone en attente déclarées dans son sous-arbre par défaut jusqu'à leur résolution.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "composition-api"
    ]
  },
  {
    "id": 712,
    "type": "theoretical",
    "question": "Quels événements une frontière Suspense peut-elle émettre vers ses listeners (avec disponibilité de l'API expérimentale) ?",
    "options": [
      "Des événements de routeur",
      "Uniquement des événements clic DOM",
      "Rien du tout dans aucune version",
      "onPending/onResolve/onFallback comme emits de composant dans les nouvelles versions de Vue"
    ],
    "correctIndex": 3,
    "explanation": "Les nouvelles versions de Vue exposent les événements de cycle de vie de Suspense (pending/resolve/fallback) pour que les parents réagissent aux transitions d'état de la frontière.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 713,
    "type": "theoretical",
    "question": "Que devient le slot fallback lorsqu'une dépendance async imbriquée se résout mais que le slot par défaut extérieur a encore une autre dépendance en attente ?",
    "options": [
      "La frontière continue d'afficher le fallback jusqu'à ce que tout son sous-arbre par défaut soit prêt",
      "Le fallback est remplacé partiellement frère par frère",
      "Le fallback affiche tôt le contenu compilé",
      "Rien ne se rend"
    ],
    "correctIndex": 0,
    "explanation": "Une frontière est atomique : le fallback reste jusqu'à ce que chaque dépendance en attente dans ce slot par défaut se résolve.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 714,
    "type": "theoretical",
    "question": "Qu'exige un composant async setup() en plus de Suspense ?",
    "options": [
      "Rien — un await de premier niveau fonctionne partout",
      "Une frontière Suspense ancêtre (avertissement en développement sinon) pour que l'état en attente ait où aller",
      "Un wrapper KeepAlive",
      "Une cible Teleport"
    ],
    "correctIndex": 1,
    "explanation": "Un setup asynchrone suspend le rendu ; sans ancêtre Suspense, il n'y a aucune frontière de repli à afficher pendant son attente.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "composition-api"
    ]
  },
  {
    "id": 715,
    "type": "theoretical",
    "question": "Comment Suspense interagit-il avec le streaming SSR ?",
    "options": [
      "Il ne prend pas en charge le SSR",
      "Le SSR attend toujours toutes les promesses avant tout HTML",
      "Le rendu serveur peut diffuser des segments fallback/résolus au fur et à mesure que les dépendances async se terminent",
      "Suspense désactive l'hydratation"
    ],
    "correctIndex": 2,
    "explanation": "Côté serveur, les frontières Suspense se résolvent indépendamment, permettant un HTML diffusé où les sections prêtes arrivent en premier.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "ssr"
    ]
  },
  {
    "id": 716,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsqu'une nouvelle dépendance async apparaît sous un Suspense déjà résolu (changement de key) ?",
    "options": [
      "Il affiche toujours à nouveau le fallback",
      "Il conserve l'ancien contenu pour toujours silencieusement",
      "Il plante",
      "Suspense revient au fallback pendant que le nouveau sous-arbre est en attente (sauf si des frontières imbriquées l'isolent)"
    ],
    "correctIndex": 3,
    "explanation": "Re-suspendre le slot par défaut ramène la frontière à son état en attente/fallback jusqu'à ce que la nouvelle dépendance se termine.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 717,
    "type": "theoretical",
    "question": "Qu'est-ce qui définit la frontière de ce que Suspense attend ?",
    "options": [
      "Uniquement le sous-arbre de son slot par défaut",
      "Toute l'application",
      "Uniquement les templates des enfants directs",
      "Uniquement les composants avec await dans le template"
    ],
    "correctIndex": 0,
    "explanation": "Les dépendances async sont collectées depuis le sous-arbre du slot par défaut ; le contenu hors de ce slot (comme le fallback) n'est pas attendu.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 718,
    "type": "theoretical",
    "question": "Le fallback de Suspense peut-il lui-même contenir un composant async setup sans sa propre frontière ?",
    "options": [
      "Oui librement",
      "Non ; il suspendrait la même frontière/erreur — enveloppez-le dans son propre Suspense",
      "Uniquement à la racine",
      "Uniquement côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Un composant asynchrone dans le fallback n'a pas sa propre frontière de slot par défaut, donc il lui faut un Suspense imbriqué pour être en attente indépendamment.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 719,
    "type": "theoretical",
    "question": "Quels noms de slots Suspense définit-il ?",
    "options": [
      "`loading` uniquement",
      "`header` et `footer`",
      "`default` et `fallback`",
      "Uniquement du contenu sans nom"
    ],
    "correctIndex": 2,
    "explanation": "Suspense rend son slot par défaut lorsqu'il est prêt et son slot fallback pendant l'attente.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "slots"
    ]
  },
  {
    "id": 720,
    "type": "theoretical",
    "question": "Pourquoi regrouper plusieurs composants asynchrones sous un seul Suspense plutôt qu'une frontière chacun ?",
    "options": [
      "Le regroupement est toujours plus rapide",
      "Les fallbacks ne peuvent pas s'imbriquer",
      "Suspense ne permet qu'un seul enfant",
      "Une frontière affiche un fallback unique jusqu'à ce que toutes les dépendances regroupées soient prêtes, coordonnant l'état de chargement d'une section entière"
    ],
    "correctIndex": 3,
    "explanation": "La granularité des frontières contrôle l'UX de chargement : une frontière pour une section empêche le scintillement morcelé de ses parties.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "performance"
    ]
  },
  {
    "id": 721,
    "type": "theoretical",
    "question": "Que devient le DOM d'un enfant KeepAlive mis en cache lorsqu'il est désactivé ?",
    "options": [
      "Il est détaché/mis en cache et réinséré à la réactivation, préservant état et DOM",
      "Il est détruit",
      "Il se déplace dans body",
      "Il est sérialisé dans localStorage"
    ],
    "correctIndex": 0,
    "explanation": "KeepAlive parque le sous-arbre (DOM détaché, instance vivante) pour que la réactivation restaure l'état exact et les détails de scroll/DOM.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 722,
    "type": "theoretical",
    "question": "Quelles formes `include`/`exclude` de KeepAlive peuvent-elles prendre ?",
    "options": [
      "Uniquement une seule chaîne",
      "Chaîne, chaîne séparée par des virgules, RegExp ou tableau de noms/patterns",
      "Des classes CSS",
      "Des chemins de fichiers"
    ],
    "correctIndex": 1,
    "explanation": "Les noms sont appariés avec souplesse : les formes chaîne/liste/regex filtrent toutes par nom de composant, exclude ayant préséance en cas de conflit.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 723,
    "type": "theoretical",
    "question": "Pourquoi l'enfant direct de KeepAlive doit-il généralement être un seul composant dynamique (ou des éléments v-if pourvus de keys) ?",
    "options": [
      "KeepAlive peut envelopper n'importe quel contenu fragmenté de la même façon",
      "Exigence CSS",
      "La mise en cache repose sur l'identité de chaque enfant direct ; des enfants multiples/fragment ne peuvent pas être mis en cache de façon fiable",
      "Le routeur l'exige"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive met en cache par identité du composant enfant direct, donc `:is` dynamique (ou des enfants simples pourvus de keys) est le pattern pris en charge.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 724,
    "type": "theoretical",
    "question": "Quand `onActivated` s'exécute-t-il pour un composant monté pour la première fois dans KeepAlive ?",
    "options": [
      "Jamais au premier montage",
      "Uniquement côté serveur",
      "Uniquement à la désactivation",
      "Après onMounted, également lors de la première activation"
    ],
    "correctIndex": 3,
    "explanation": "La première apparition exécute mounted puis activated ; les réactivations ultérieures exécutent activated sans remontage.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 725,
    "type": "theoretical",
    "question": "Quel est un usage typique de onActivated au-delà du premier montage ?",
    "options": [
      "Actualiser des données obsolètes lorsqu'une vue mise en cache redevient visible",
      "Créer le composant",
      "Le rendu côté serveur",
      "Enregistrer des routes"
    ],
    "correctIndex": 0,
    "explanation": "La réactivation est le moment de réconcilier une vue mise en cache avec des données externes plus récentes, puisque mounted ne se ré-exécutera pas.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 726,
    "type": "theoretical",
    "question": "Que fait KeepAlive lorsque `include` ne correspond pas à un enfant lors du départ ?",
    "options": [
      "Il le met quand même en cache",
      "Il n'est pas mis en cache, donc il se démonte normalement (aucune rétention d'état désactivé)",
      "Il le téléporte dans body",
      "Il génère une erreur en production"
    ],
    "correctIndex": 1,
    "explanation": "Les composants non appariés contournent le cache et suivent un démontage/remontage normal, perdant l'état local au retour.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 727,
    "type": "theoretical",
    "question": "Comment KeepAlive est-il couramment associé aux vues Vue Router ?",
    "options": [
      "Jamais ; incompatibles",
      "KeepAlive remplace le routeur",
      "Envelopper le slot composant de `<router-view>` dans KeepAlive, souvent pourvu d'une key de route, pour mettre en cache les pages visitées",
      "Uniquement avec l'historique hash"
    ],
    "correctIndex": 2,
    "explanation": "Le composant rendu par RouterView devient l'enfant de KeepAlive, donc naviguer ailleurs désactive plutôt que détruire l'état de la page.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 728,
    "type": "theoretical",
    "question": "Quel ordre d'éviction la prop `max` suit-elle lorsque le cache est plein ?",
    "options": [
      "Éviction du plus récemment utilisé",
      "Lever une erreur",
      "Vider tout le cache",
      "Éviction de l'entrée mise en cache le moins récemment (style LRU) pour faire de la place"
    ],
    "correctIndex": 3,
    "explanation": "Au-delà de max, KeepAlive écarte le composant mis en cache le moins récemment utilisé, bornant la mémoire tout en gardant les vues récentes au chaud.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "performance"
    ]
  },
  {
    "id": 729,
    "type": "theoretical",
    "question": "Que deviennent les effets/watchers dans un sous-arbre KeepAlive désactivé ?",
    "options": [
      "Ils restent vivants mais le composant est masqué ; onActivated/onDeactivated marquent les transitions de visibilité",
      "Ils sont arrêtés définitivement",
      "Ils ne s'exécutent que côté serveur",
      "Ils sont clonés"
    ],
    "correctIndex": 0,
    "explanation": "L'instance est parquée, pas détruite : ses effets persistent et les hooks de cycle de vie signalent masquage/affichage plutôt que montage/démontage.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 730,
    "type": "theoretical",
    "question": "Pourquoi donner des keys stables aux enfants dynamiques de KeepAlive lorsque le type de composant reste le même mais que les paramètres de route changent ?",
    "options": [
      "Les keys sont sans importance",
      "Une key changée crée une entrée de cache/instance distincte pour les nouveaux paramètres au lieu de réutiliser l'ancien état de vue",
      "Les keys désactivent le cache",
      "La key force le SSR"
    ],
    "correctIndex": 1,
    "explanation": "Le même type de composant avec de nouveaux paramètres réutiliserait sinon l'instance mise en cache ; la key de route sépare ces vues.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 731,
    "type": "theoretical",
    "question": "Que change la prop `name` sur Transition ?",
    "options": [
      "Le nom du composant",
      "L'id DOM",
      "Le préfixe des classes de transition générées (par ex. fade-enter-active) plutôt que le v-* par défaut",
      "Le nom du slot"
    ],
    "correctIndex": 2,
    "explanation": "Les transitions nommées namespace leurs six classes de phase, laissant plusieurs animations différentes coexister avec un CSS distinct.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 732,
    "type": "theoretical",
    "question": "Que contrôlent les props `duration` et `type` sur Transition ?",
    "options": [
      "Rien ; le CSS gagne toujours",
      "Le délai serveur",
      "Le timing de route",
      "Une durée explicite et si le timing transition/animation décide de l'achèvement"
    ],
    "correctIndex": 3,
    "explanation": "duration/type permettent aux transitions pilotées par JS ou mixtes de signaler leur fin au lieu de dépendre uniquement des événements CSS.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 733,
    "type": "theoretical",
    "question": "Pour une transition à hooks JS avec `:css=\"false\"`, comment un hook leave signale-t-il l'achèvement ?",
    "options": [
      "En appelant le callback `done` fourni une fois terminé",
      "En retournant une valeur",
      "Automatiquement après nextTick",
      "En retirant l'élément manuellement uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Sans CSS, Vue attend done() des hooks enter/leave avant de terminer le séquençage retrait/insertion.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 734,
    "type": "theoretical",
    "question": "Que fait la classe `move` (name-move) de TransitionGroup ?",
    "options": [
      "Elle déplace le DOM dans body",
      "Elle s'applique aux animations de déplacement FLIP lorsque des éléments pourvus de keys se réordonnent",
      "Elle renomme les éléments",
      "Elle retire les éléments sortants"
    ],
    "correctIndex": 1,
    "explanation": "Vue suit les positions des éléments et applique la classe move pour animer le réordonnancement en douceur.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 735,
    "type": "theoretical",
    "question": "Pourquoi les enfants de TransitionGroup doivent-ils avoir des keys stables pour les animations move ?",
    "options": [
      "Les keys stylent les éléments",
      "Les keys permettent v-for",
      "Vue apparie les anciennes/nouvelles positions par key pour calculer le déplacement ; des keys instables cassent la correspondance",
      "Les keys trient les éléments"
    ],
    "correctIndex": 2,
    "explanation": "Le déplacement est calculé par identité pourvue de key ; sans keys, Vue ne peut pas dire quel élément s'est déplacé où.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 736,
    "type": "theoretical",
    "question": "Quelle balise par défaut TransitionGroup rend-il lorsqu'aucune balise `tag` n'est donnée ?",
    "options": [
      "div",
      "div",
      "span",
      "ul"
    ],
    "correctIndex": 3,
    "explanation": "TransitionGroup utilise par défaut un wrapper ul (configurable via tag), et son slot par défaut fournit les éléments pourvus de keys.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 737,
    "type": "theoretical",
    "question": "Que fait en plus `appear` sur Transition ?",
    "options": [
      "Il applique aussi les classes de transition d'entrée au montage initial",
      "Il rend l'élément visible côté serveur",
      "Il empêche les animations de sortie",
      "Il force un reflow à chaque rendu"
    ],
    "correctIndex": 0,
    "explanation": "Sans appear, le rendu initial saute les classes d'entrée ; avec appear, la première insertion s'anime comme les basculements ultérieurs.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 738,
    "type": "theoretical",
    "question": "Quels éléments Transition peut-il animer directement ?",
    "options": [
      "N'importe quel nœud texte",
      "Un seul enfant élément/composant (v-if/v-show/composant dynamique)",
      "Plusieurs racines",
      "Uniquement <div>"
    ],
    "correctIndex": 1,
    "explanation": "Transition enveloppe exactement un enfant à la fois ; des racines multiples ou des listes exigent des composants/TransitionGroup.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 739,
    "type": "theoretical",
    "question": "Quel est le rôle des classes `-to` et `-active` dans une séquence d'entrée ?",
    "options": [
      "Des variantes serveur/client",
      "Uniquement du débogage",
      "-from/-to sont les états de début/fin ; -active porte le timing/easing pour toute la phase",
      "Elles basculent display"
    ],
    "correctIndex": 2,
    "explanation": "L'entrée va de l'état from (appliqué puis retiré) vers l'état to sous le timing de transition de la classe active, un transfert en deux frames.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 740,
    "type": "theoretical",
    "question": "Comment mode=\"out-in\" séquence-t-il un échange de composant ?",
    "options": [
      "Les deux s'animent simultanément",
      "Il désactive leave",
      "Le nouveau entre avant l'ancien",
      "L'ancien sort complètement avant que le nouveau n'entre"
    ],
    "correctIndex": 3,
    "explanation": "out-in sérialise l'échange : leave se termine, puis enter commence, évitant le chevauchement des deux composants.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 741,
    "type": "theoretical",
    "question": "Quel objet un hook de directive personnalisée reçoit-il comme second argument ?",
    "options": [
      "Un objet binding avec value, oldValue, arg, modifiers, instance et dir",
      "Uniquement l'instance du composant",
      "La route",
      "Un DOMRect"
    ],
    "correctIndex": 0,
    "explanation": "Le descripteur binding porte les valeurs courante/précédente de l'expression de la directive, plus arg/modifiers statiques et le contexte.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 742,
    "type": "theoretical",
    "question": "En quoi `beforeMount` et `mounted` diffèrent-ils pour les directives personnalisées ?",
    "options": [
      "Rien",
      "beforeMount s'exécute avant l'insertion dans le parent ; mounted s'exécute après l'insertion",
      "beforeMount est réservé au serveur",
      "mounted s'exécute avant setup"
    ],
    "correctIndex": 1,
    "explanation": "La paire encadre l'insertion : le travail setup nécessitant le layout DOM final appartient à mounted, la préparation à beforeMount.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 743,
    "type": "theoretical",
    "question": "Quand le hook `updated` d'une directive personnalisée s'exécute-t-il ?",
    "options": [
      "À setup",
      "Uniquement au démontage",
      "Après la mise à jour de l'élément du composant hôte (et de ses enfants), même si la valeur liée n'a pas changé",
      "Uniquement lorsque arg change"
    ],
    "correctIndex": 2,
    "explanation": "updated se déclenche sur les mises à jour de l'hôte en général ; les hooks doivent comparer eux-mêmes binding.value/oldValue s'ils ne s'intéressent qu'aux changements de valeur.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 744,
    "type": "theoretical",
    "question": "Quel hook de nettoyage s'exécute avant le retrait d'un élément de directive personnalisée ?",
    "options": [
      "afterLeave",
      "created",
      "mounted à nouveau",
      "beforeUnmount (hook de directive Vue 3), reflétant le timing de démontage d'un composant"
    ],
    "correctIndex": 3,
    "explanation": "beforeUnmount est le point de démontage d'une directive pour retirer les listeners/observateurs qu'elle a attachés manuellement.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 745,
    "type": "theoretical",
    "question": "Comment enregistre-t-on une directive à l'échelle de l'application ?",
    "options": [
      "`app.directive(\"focus\", {...})` puis utilisation comme `v-focus`",
      "En l'ajoutant aux props",
      "Uniquement via des mixins",
      "Via le CSS"
    ],
    "correctIndex": 0,
    "explanation": "app.directive enregistre une définition de directive globale utilisable dans n'importe quel template de cette application.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 746,
    "type": "theoretical",
    "question": "Comment `<script setup>` nomme-t-il une directive personnalisée disponible localement ?",
    "options": [
      "N'importe quel objet const est auto-directive",
      "Une liaison nommée `vFocus` est utilisable comme `v-focus` dans le template de ce SFC",
      "Les directives doivent être globales",
      "Via defineProps"
    ],
    "correctIndex": 1,
    "explanation": "La convention de nommage v* dans script setup enregistre une directive uniquement pour le template de ce composant.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "sfc"
    ]
  },
  {
    "id": 747,
    "type": "theoretical",
    "question": "Que vaut `binding.oldValue` au premier montage d'une directive ?",
    "options": [
      "La valeur initiale",
      "L'élément",
      "undefined jusqu'à la première mise à jour",
      "La chaîne arg"
    ],
    "correctIndex": 2,
    "explanation": "Il n'y a pas de valeur d'expression précédente au montage, donc oldValue vaut undefined et les hooks comparent en conséquence.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 748,
    "type": "theoretical",
    "question": "Que couvre le raccourci d'une définition de directive en fonction simple `(el, binding) => {...}` ?",
    "options": [
      "Uniquement mounted",
      "Uniquement created",
      "Uniquement unmounted",
      "mounted et updated à la fois (appelé au montage et à la mise à jour de l'hôte)"
    ],
    "correctIndex": 3,
    "explanation": "Une directive fonction est invoquée comme une combinaison mounted/updated, s'exécutant après l'insertion et après chaque mise à jour de l'hôte.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 749,
    "type": "theoretical",
    "question": "Les directives personnalisées peuvent-elles accéder à l'instance du composant propriétaire ?",
    "options": [
      "Oui via binding.instance",
      "Non",
      "Uniquement dans les devtools",
      "Uniquement via les props"
    ],
    "correctIndex": 0,
    "explanation": "binding.instance est l'instance du composant utilisant la directive, utile pour un comportement sensible au contexte (avec prudence sur le couplage).",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "components"
    ]
  },
  {
    "id": 750,
    "type": "theoretical",
    "question": "Quand préférerait-on une directive personnalisée à un composant pour un comportement DOM ?",
    "options": [
      "Pour toute UI réutilisable",
      "Pour un comportement inséparable d'un élément natif (focus, positionnement de tooltip, glisser) sans balisage wrapper",
      "Pour le routage",
      "Pour la gestion d'état"
    ],
    "correctIndex": 1,
    "explanation": "Les directives opèrent directement sur les éléments sans DOM wrapper, convenant aux comportements de bas niveau qu'un composant obscurcirait.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "components"
    ]
  },
  {
    "id": 751,
    "type": "theoretical",
    "question": "Comment les hooks de cycle de vie sont-ils fusionnés lorsqu'un mixin et un composant définissent tous deux `mounted` ?",
    "options": [
      "Le composant remplace le hook du mixin",
      "Seul le dernier mixin s'exécute",
      "Les deux s'exécutent : d'abord les hooks du mixin, puis celui du composant",
      "L'ordre des hooks est l'ordre inverse d'enregistrement"
    ],
    "correctIndex": 2,
    "explanation": "Les options de cycle de vie sont fusionnées en tableaux, les hooks du mixin s'exécutant avant le hook propre du composant.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "lifecycle"
    ]
  },
  {
    "id": 752,
    "type": "theoretical",
    "question": "Comment les `methods` en conflit d'un mixin et d'un composant sont-ils résolus ?",
    "options": [
      "Les deux sont appelées",
      "Vue génère une erreur en cas de conflit",
      "Celle du mixin l'emporte",
      "La méthode du composant l'emporte pour la même clé"
    ],
    "correctIndex": 3,
    "explanation": "Les options à valeur fonction fusionnent par clé, le composant écrasant le mixin, contrairement aux hooks de cycle de vie qui se composent.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 753,
    "type": "theoretical",
    "question": "Comment les options `watch` d'un mixin et d'un composant sont-elles combinées pour la même clé ?",
    "options": [
      "Les deux handlers s'exécutent (les watchers se composent en tableaux)",
      "Celui du composant remplace celui du mixin",
      "Seul le premier défini s'exécute",
      "Les watchers sont désactivés en cas de conflit"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées watch fusionnent en tableaux de handlers, donc les watchers du mixin et du composant pour une même propriété se déclenchent tous.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "watchers"
    ]
  },
  {
    "id": 754,
    "type": "theoretical",
    "question": "Que fait `extends` dans un composant Options API ?",
    "options": [
      "Il étend une classe CSS",
      "Il fusionne un autre objet d'options simple (comme un mixin mais avec une base unique) où les options du composant gagnent les conflits",
      "Il étend le DOM",
      "Il hérite uniquement d'une classe"
    ],
    "correctIndex": 1,
    "explanation": "extends est un seul héritage d'options fusionné avant les mixins/options locales, les valeurs locales ayant préséance.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 755,
    "type": "theoretical",
    "question": "Quel est un inconvénient majeur de maintenabilité des mixins ?",
    "options": [
      "Ils ne peuvent pas partager de code de cycle de vie",
      "Les mixins dupliquent toujours le DOM",
      "Les dépendances/conflits implicites entre mixin et composant rendent le flux de données difficile à tracer",
      "Les mixins exigent TypeScript"
    ],
    "correctIndex": 2,
    "explanation": "Les mixins injectent un état/méthodes/hooks invisibles, donc tracer d'où vient une propriété ou un handler devient difficile à grande échelle.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 756,
    "type": "theoretical",
    "question": "Comment Vue 3 traite-t-il les mixins enregistrés globalement via `app.mixin` ?",
    "options": [
      "Ils sont supprimés",
      "Ils deviennent des composables",
      "Ils ne s'appliquent qu'à la racine",
      "Ils fusionnent toujours dans les options de chaque composant (rarement conseillé)"
    ],
    "correctIndex": 3,
    "explanation": "Les mixins globaux fusionnent dans tous les composants, raison pour laquelle les composables/provide ciblés sont préférés pour un comportement à l'échelle de l'application.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 757,
    "type": "theoretical",
    "question": "Comment la Composition API résout-elle le problème de traçabilité des mixins ?",
    "options": [
      "Des imports/retours de composables explicites rendent les dépendances visibles pour l'appelant",
      "En interdisant la réutilisation",
      "Par des mixins globaux",
      "En dupliquant le code"
    ],
    "correctIndex": 0,
    "explanation": "Les composables sont des appels de fonctions explicites avec des retours visibles, donc l'état et les effets peuvent être tracés jusqu'à leur source.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "composables"
    ]
  },
  {
    "id": 758,
    "type": "theoretical",
    "question": "Lorsqu'un mixin définit une prop et que le composant la définit aussi, quelle déclaration l'emporte ?",
    "options": [
      "Celle du mixin, toujours",
      "La déclaration du composant l'emporte pour la même clé de prop",
      "Vue fusionne les types",
      "Il génère une erreur en dev et produit une union"
    ],
    "correctIndex": 1,
    "explanation": "Les options de props fusionnent par clé, le composant utilisant écrasant les déclarations du mixin, conformément à la préséance des options de méthodes.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "props"
    ]
  },
  {
    "id": 759,
    "type": "theoretical",
    "question": "Un mixin peut-il être un objet simple avec `data` sous forme de fonction dans Vue 3 ?",
    "options": [
      "Non, data doit être un littéral objet",
      "Seule une data en fonction fléchée fonctionne",
      "Oui, même règle de fonction data que pour les composants afin que chaque instance obtienne un état neuf",
      "Les mixins ne peuvent pas avoir de data"
    ],
    "correctIndex": 2,
    "explanation": "La data d'un mixin suit les règles des composants : une fonction retournant un objet neuf par instance, puis fusionnée avec la data locale.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 760,
    "type": "theoretical",
    "question": "Quelle stratégie de fusion s'applique aux options personnalisées dans les mixins Vue 3 ?",
    "options": [
      "Fusion personnalisée avec enfant gagnant par défaut sauf si une stratégie est définie dans config de vue (config.optionMergeStrategies était Vue2)",
      "Les options personnalisées sont ignorées",
      "Toutes les options personnalisées se concatènent",
      "Vue 3 a supprimé optionMergeStrategies globale ; par défaut l'enfant écrase pour les clés personnalisées"
    ],
    "correctIndex": 3,
    "explanation": "Vue 3 a abandonné la personnalisation globale des stratégies de fusion ; les options non spécifiées retournent par défaut à la valeur du composant écrasant celles du mixin.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 761,
    "type": "theoretical",
    "question": "Dans l'Options API, comment les `methods` sont-elles liées lorsqu'on les extrait et les appelle ultérieurement ?",
    "options": [
      "Les méthodes sont auto-liées à l'instance du composant",
      "Non liées ; `this` devient undefined/global",
      "Les méthodes reçoivent les props comme this",
      "Elles se lient à l'élément DOM"
    ],
    "correctIndex": 0,
    "explanation": "Vue lie les méthodes à l'instance, donc `const fn = this.method; fn()` opère toujours sur le composant.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 762,
    "type": "theoretical",
    "question": "Comment s'appelle l'ancien hook `destroyed` de Vue 2 dans l'Options API de Vue 3 ?",
    "options": [
      "onDestroyed",
      "unmounted",
      "removed",
      "teardown"
    ],
    "correctIndex": 1,
    "explanation": "Vue 3 a renommé destroyed/beforeDestroy en unmounted/beforeUnmount pour la cohérence avec les noms de la Composition API.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 763,
    "type": "theoretical",
    "question": "Où l'Options API expose-t-elle les données réactives sur l'instance ?",
    "options": [
      "Sur window",
      "Uniquement dans les templates",
      "Uniquement via this.$data et directement par clé (proxy)",
      "Via les props uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les clés de data sont proxifiées sur l'instance, donc this.count lit/écrit la propriété réactive et $data contient l'objet.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "reactivity"
    ]
  },
  {
    "id": 764,
    "type": "theoretical",
    "question": "En quoi `computed` de l'Options API diffère-t-il de l'appel d'une méthode à chaque rendu ?",
    "options": [
      "Comportement identique",
      "Les méthodes sont mises en cache",
      "Computed s'exécute de façon asynchrone",
      "Computed met en cache selon les dépendances réactives ; les méthodes se ré-exécutent à chaque rendu"
    ],
    "correctIndex": 3,
    "explanation": "L'option computed crée des valeurs dérivées mises en cache, invalidées par les changements de dépendances, contrairement aux appels de méthodes par rendu.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "computed"
    ]
  },
  {
    "id": 765,
    "type": "theoretical",
    "question": "Que reçoit le handler de l'option `watch` pour un chemin à points comme `\"user.name\"` ?",
    "options": [
      "Les nouvelles et anciennes valeurs de user.name, avec this lié à l'instance",
      "Uniquement l'objet user",
      "L'événement",
      "La route"
    ],
    "correctIndex": 0,
    "explanation": "Les watchers de chemin résolvent la valeur imbriquée et livrent (newVal, oldVal) avec une invocation liée à l'instance.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 766,
    "type": "theoretical",
    "question": "Quelle option de l'Options API a été supprimée dans Vue 3 (filters mis à part) ?",
    "options": [
      "`beforeCreate`",
      "L'option d'arguments d'événement `$listeners` a été fusionnée/supprimée comme propriété séparée (attrs inclut les listeners)",
      "mounted",
      "props"
    ],
    "correctIndex": 1,
    "explanation": "Vue 3 a fusionné $listeners dans $attrs : les listeners sont des attrs de fallthrough ordinaires, donc les composants ne lisent plus un $listeners séparé.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "emits"
    ]
  },
  {
    "id": 767,
    "type": "theoretical",
    "question": "Dans l'Options API, quand `mounted` est-il un endroit sûr pour des mesures DOM ?",
    "options": [
      "Toujours pendant le SSR",
      "Uniquement avant le rendu",
      "Après l'insertion DOM initiale côté client, contrairement à created",
      "Jamais ; utilisez updated"
    ],
    "correctIndex": 2,
    "explanation": "mounted suit le premier patch côté client, donc refs/DOM y existent (le rendu serveur n'a pas de mounted).",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 768,
    "type": "theoretical",
    "question": "En quoi les `props` de l'Options API diffèrent-elles des données internes dans le flux de mise à jour ?",
    "options": [
      "Les props sont un état local inscriptible",
      "Les props sont copiées une fois à la création",
      "Les props se mettent à jour via this.$emit",
      "Les props viennent du parent et les changements descendent par le re-rendu du parent avec de nouvelles valeurs"
    ],
    "correctIndex": 3,
    "explanation": "Les props sont des entrées en lecture seule rafraîchies par le parent ; les données internes sont un état mutable propre à l'instance.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "props"
    ]
  },
  {
    "id": 769,
    "type": "theoretical",
    "question": "Que fournit l'Options API pour accéder historiquement à l'instance racine/app ?",
    "options": [
      "this.$root existe toujours et pointe vers l'instance du composant racine",
      "L'accès à la racine a été entièrement supprimé",
      "Window.app",
      "this.$parent est la racine"
    ],
    "correctIndex": 0,
    "explanation": "$root reste pour l'accès à l'instance racine, bien que provide/inject et les stores soient préférés au fait de remonter l'arbre.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 770,
    "type": "theoretical",
    "question": "Pourquoi regrouper la logique connexe par type d'option dans l'Options API peut-il nuire aux gros composants ?",
    "options": [
      "C'est toujours acceptable",
      "Les options peuvent s'étendre sur data/computed/watch/methods pour une fonctionnalité à travers des blocs distants",
      "Les options interdisent la réutilisation",
      "Les méthodes ne peuvent pas appeler computed"
    ],
    "correctIndex": 1,
    "explanation": "Répartir par type d'option disperse une fonctionnalité à travers l'objet, motivant une organisation de type composition pour la logique complexe.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "composition-api"
    ]
  },
  {
    "id": 771,
    "type": "theoretical",
    "question": "Dans une fonction `setup(props, context)` simple, que expose context ?",
    "options": [
      "La route",
      "Les éléments DOM",
      "attrs, slots et emit (pas de this)",
      "Les mixins globaux"
    ],
    "correctIndex": 2,
    "explanation": "Le contexte de setup fournit slots/attrs/emit sans dépendre de `this`, reflétant les capacités d'instance sous forme fonctionnelle.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 772,
    "type": "theoretical",
    "question": "Que doit retourner setup() dans un composant non-SFC pour que son template/rendu utilise l'état ?",
    "options": [
      "Les props uniquement",
      "L'instance",
      "Une Promise toujours",
      "Une fonction de rendu, ou un objet de liaisons auquel le template/rendu accède"
    ],
    "correctIndex": 3,
    "explanation": "Retourner une fonction de rendu utilise directement l'état en closure ; retourner un objet de liaisons l'expose à un template compilé avec résolution par nom identique.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 773,
    "type": "theoretical",
    "question": "Combien de fois setup() s'exécute-t-il par instance de composant ?",
    "options": [
      "Une fois, avant la fin des équivalents de la phase created",
      "À chaque rendu",
      "À chaque changement de prop",
      "Uniquement côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Setup est l'initialisation : il s'exécute une fois par instance, établissant les refs/effets que les mises à jour ultérieures réutilisent.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 774,
    "type": "theoretical",
    "question": "Qu'est-ce que `this` dans setup() ?",
    "options": [
      "Le proxy d'instance du composant",
      "undefined en contexte module/strict (pas d'instance comme this)",
      "Le parent",
      "La racine DOM"
    ],
    "correctIndex": 1,
    "explanation": "La Composition API évite délibérément `this` ; l'accès à l'instance passe par des API explicites comme getCurrentInstance lorsque nécessaire.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 775,
    "type": "theoretical",
    "question": "Pourquoi déstructurer des props réactives est-il imprudent dans un setup classique sans la transformation 3.5 ?",
    "options": [
      "C'est toujours sûr",
      "Les props ne peuvent pas être déstructurées",
      "La déstructuration simple photographie les valeurs et perd la réactivité sauf avec toRefs/des getters",
      "La déstructuration crée des refs automatiquement"
    ],
    "correctIndex": 2,
    "explanation": "Avant 3.5, les props déstructurées sont des valeurs simples figées à setup ; toRefs ou un accès par getter préserve les mises à jour (la déstructuration 3.5+ est traitée spécialement).",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 776,
    "type": "theoretical",
    "question": "Que permet `getCurrentInstance()` dans setup et pourquoi son usage direct est-il déconseillé ?",
    "options": [
      "Un remplacement des props",
      "Une interrogation DOM",
      "Un accès à la route",
      "Un accès à l'instance interne pour des intégrations avancées ; déconseillé car il couple aux internes"
    ],
    "correctIndex": 3,
    "explanation": "Il expose l'instance interne (uid, proxy, etc.) pour du code de niveau framework ; le code applicatif devrait préférer props/attrs/emits/composables.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 777,
    "type": "theoretical",
    "question": "Comment les hooks de la Composition API traitent-ils le nettoyage par rapport aux méthodes Options ?",
    "options": [
      "Les hooks de nettoyage (onUnmounted/onBeforeUnmount) sont enregistrés à côté de la création dans la même fonction",
      "Aucun nettoyage n'est nécessaire",
      "Nettoyage uniquement via beforeDestroy",
      "Seul le serveur a besoin de nettoyage"
    ],
    "correctIndex": 0,
    "explanation": "Créer et disposer dans un même composable (paires onMounted/onUnmounted) maintient les cycles de vie des ressources colocalisés.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 778,
    "type": "theoretical",
    "question": "setup() peut-il être asynchrone sans Suspense dans un composant simple (non-SFC) ?",
    "options": [
      "Oui pleinement",
      "Il suspend comme un setup asynchrone : il faut une frontière Suspense pour l'UI en attente",
      "Uniquement dans les tests",
      "Uniquement avec defineAsyncComponent"
    ],
    "correctIndex": 1,
    "explanation": "Un setup asynchrone se comporte de même dans les composants à fonction de rendu : un ancêtre Suspense gère l'état en attente/fallback.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 779,
    "type": "theoretical",
    "question": "Que `<script setup>` élimine-t-il par compilation par rapport à un setup() manuel ?",
    "options": [
      "Les hooks",
      "La réactivité",
      "Le code répétitif pour exposer les liaisons, les macros props/emits et l'inférence de nom",
      "Les templates"
    ],
    "correctIndex": 2,
    "explanation": "script setup est du sucre syntaxique : les liaisons de premier niveau sont automatiquement exposées et les macros remplacent les déclarations manuelles.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "sfc"
    ]
  },
  {
    "id": 780,
    "type": "theoretical",
    "question": "Comment la logique partagée doit-elle être organisée dans les gros composants Composition API ?",
    "options": [
      "Un setup géant avec tout",
      "Des variables globales",
      "Étendre les mixins",
      "Extraire des composables par fonctionnalité appelés depuis setup, en composant leur état retourné"
    ],
    "correctIndex": 3,
    "explanation": "Les composables par fonctionnalité gardent l'état/effets connexes ensemble et testables indépendamment, le principal gain organisationnel sur les options.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "composables"
    ]
  },
  {
    "id": 781,
    "type": "theoretical",
    "question": "Que fait un bloc `<style>` simple (non scopé) dans un SFC ?",
    "options": [
      "Ses sélecteurs sont globaux au document une fois le SFC intégré",
      "Il ne s'applique qu'à son propre template",
      "Il est supprimé au build",
      "Il ne style que les slots"
    ],
    "correctIndex": 0,
    "explanation": "Les styles non scopés sont traités comme du CSS global ordinaire, donc les auteurs doivent namespace leurs sélecteurs pour éviter les fuites de styles.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 782,
    "type": "theoretical",
    "question": "Que cible `:slotted(selector)` dans les styles SFC scopés ?",
    "options": [
      "Les éléments parents",
      "Les éléments transmis via les slots par le parent, que les styles scopés ne peuvent normalement pas atteindre",
      "Uniquement la racine",
      "Le texte rendu côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "Le contenu slotté porte le scope du parent, donc :slotted() est l'échappatoire des styles scopés pour styler les éléments fournis par un slot.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "slots"
    ]
  },
  {
    "id": 783,
    "type": "theoretical",
    "question": "Que fait `:global(selector)` dans des styles scopés ?",
    "options": [
      "Il scope à body uniquement",
      "Il scope au parent",
      "Il exclut ce sélecteur du scoping (règle vraiment globale)",
      "Il désactive le CSS"
    ],
    "correctIndex": 2,
    "explanation": ":global() marque une règle comme intentionnellement globale même dans un bloc scopé, pour des éléments comme les overlays téléportés.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 784,
    "type": "theoretical",
    "question": "Que `lang=\"scss\"` sur un bloc style/script SFC exige-t-il ?",
    "options": [
      "Rien ; les préprocesseurs sont intégrés",
      "Uniquement les builds de production",
      "La prise en charge du runtime Vue",
      "Un préprocesseur configuré (par ex. le package sass) et l'intégration Vite"
    ],
    "correctIndex": 3,
    "explanation": "Les attributs lang délèguent à des préprocesseurs externes ; les packages manquants causent des erreurs de build plutôt qu'un repli silencieux.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 785,
    "type": "theoretical",
    "question": "Que fait `<style src=\"./reset.css\">` ?",
    "options": [
      "Il charge la feuille de style externe comme ce bloc du SFC",
      "Il importe un module JS",
      "Il enregistre un composant",
      "Rien au runtime, uniquement en dev"
    ],
    "correctIndex": 0,
    "explanation": "src tire un fichier externe dans le bloc au moment du build, un moyen de partager du CSS simple sans le copier.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 786,
    "type": "theoretical",
    "question": "`<script>` et `<script setup>` sont-ils autorisés ensemble dans un même SFC ?",
    "options": [
      "Jamais",
      "Oui : script simple pour options/nom/export, setup pour la logique de composition",
      "Une seule balise script par fichier",
      "Uniquement dans Vue 2"
    ],
    "correctIndex": 1,
    "explanation": "Un bloc script normal peut coexister avec script setup, contenant typiquement des options d'export par défaut comme name pendant que setup contient la logique.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 787,
    "type": "theoretical",
    "question": "Que préserve le HMR SFC lors d'une modification de template uniquement ?",
    "options": [
      "Rien ; rechargement complet toujours",
      "L'état se réinitialise aux valeurs par défaut",
      "L'état du composant est préservé lorsque seuls template/style sont mis à jour à chaud",
      "Seuls les devtools se mettent à jour"
    ],
    "correctIndex": 2,
    "explanation": "Le HMR SFC patche template/styles sur place en conservant l'état d'instance — une des raisons pour lesquelles les SFC sont agréables en développement.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 788,
    "type": "theoretical",
    "question": "Que sont les blocs personnalisés dans un SFC (par ex. `<i18n>`) ?",
    "options": [
      "Des blocs Vue standard",
      "Des définitions de route",
      "Des slots",
      "Des blocs de premier niveau non standard traités par des plugins Vite/outils personnalisés"
    ],
    "correctIndex": 3,
    "explanation": "Tout bloc supplémentaire de premier niveau est un bloc personnalisé que l'outillage (JSON i18n, docs) extrait ; le cœur de Vue ignore les blocs inconnus.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 789,
    "type": "theoretical",
    "question": "Pourquoi le style scopé ajoute-t-il un attribut de données comme `data-v-1a2b3c` ?",
    "options": [
      "Il suffixe les sélecteurs avec l'attribut pour que les règles ne correspondent qu'aux éléments de ce composant",
      "Pour les analyses",
      "Pour enregistrer le composant",
      "Pour les ids SSR"
    ],
    "correctIndex": 0,
    "explanation": "L'attribut hash par composant scope les sélecteurs sans renommage de type CSS-modules, échangeant un gain de spécificité contre la simplicité.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 790,
    "type": "theoretical",
    "question": "Dans un SFC, quand les `import` de premier niveau sont-ils hissés/disponibles ?",
    "options": [
      "Uniquement après le montage",
      "Ce sont des imports de module évalués avant l'exécution de setup, disponibles pour le collage setup/template",
      "Uniquement dans les templates via du texte script",
      "Les imports sont des appels runtime"
    ],
    "correctIndex": 1,
    "explanation": "Le script d'un SFC est un module : les imports s'exécutent au chargement du module et leurs liaisons alimentent setup et (pour script setup) le scope du template.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 791,
    "type": "theoretical",
    "question": "À quoi chaque ref retourné par `toRefs(reactiveObj)` se lie-t-il ?",
    "options": [
      "À une copie instantanée de cette propriété",
      "À un cache computed",
      "À la même propriété réactive, restant synchronisé dans les deux sens",
      "Au composant parent"
    ],
    "correctIndex": 2,
    "explanation": "toRefs crée des refs liées aux propriétés de l'objet source, donc écrire ref.value met à jour l'objet et vice versa.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 792,
    "type": "theoretical",
    "question": "Que retourne `toRef(obj, \"key\")` lorsque la clé est absente ?",
    "options": [
      "Il lève immédiatement une erreur",
      "L'objet entier",
      "Un objet réactif vide",
      "Un ref dont la valeur est undefined jusqu'à ce que la propriété apparaisse/change"
    ],
    "correctIndex": 3,
    "explanation": "toRef se lie à une propriété possiblement manquante ; les lectures donnent undefined et des assignations ultérieures via le ref créent la clé de façon réactive.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 793,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque `toRefs` reçoit un objet simple (non réactif) ?",
    "options": [
      "Des refs sont créées mais ne sont pas liées aux mises à jour réactives (avertissement dev que la source devrait être réactive)",
      "Il le rend magiquement réactif",
      "Il retourne undefined",
      "Il clone profondément"
    ],
    "correctIndex": 0,
    "explanation": "Le lien exige une source réactive ; les refs d'objet simple contiennent des valeurs détachées et Vue avertit que l'entrée n'est pas réactive.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactivity"
    ]
  },
  {
    "id": 794,
    "type": "theoretical",
    "question": "Comment `toRefs(readonlyObj)` se comporte-t-il ?",
    "options": [
      "Les refs deviennent librement inscriptibles",
      "Les refs retournés sont des vues readonly de ces propriétés",
      "Il déballe vers le brut",
      "Il lève une erreur"
    ],
    "correctIndex": 1,
    "explanation": "toRefs préserve le caractère readonly : les refs dérivés d'un proxy readonly rejettent les écritures comme la source.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "readonly"
    ]
  },
  {
    "id": 795,
    "type": "theoretical",
    "question": "Peut-on passer directement le résultat de `toRefs(state)` à une fonction attendant de nombreux refs ?",
    "options": [
      "Uniquement via les props",
      "Non, toRefs retourne des valeurs simples",
      "Oui, chaque propriété est un ref indépendant à transmettre",
      "Uniquement un ref à la fois"
    ],
    "correctIndex": 2,
    "explanation": "L'objet retourné est un sac de refs, idéal pour être retourné par des composables ou répandu dans les templates sans perdre la synchronisation.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "composables"
    ]
  },
  {
    "id": 796,
    "type": "theoretical",
    "question": "Que donne `toRef(() => props.count)` (forme getter) à un composable ?",
    "options": [
      "Un instantané unique",
      "Un emit",
      "Une copie readonly",
      "Un ref qui suit le résultat du getter tout en conservant la réactivité"
    ],
    "correctIndex": 3,
    "explanation": "toRef basé sur un getter transforme une fonction produisant du réactif en ref, gardant vivantes les entrées de composable lorsque les props changent.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 797,
    "type": "theoretical",
    "question": "Réassigner un objet imbriqué entier via un toRef écrit-il en retour dans la propriété source ?",
    "options": [
      "Oui ; ref.value = newObj remplace la propriété source de façon réactive",
      "Non, les refs ne font que lire",
      "Seules les primitives peuvent être écrites",
      "Les écritures vont dans une copie"
    ],
    "correctIndex": 0,
    "explanation": "Les refs toRef sont des liaisons bidirectionnelles vers l'emplacement de la propriété, y compris le remplacement d'objet, qui notifie toujours les dépendants.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 798,
    "type": "theoretical",
    "question": "Pourquoi `const { count } = toRefs(props)` est-il plus sûr qu'une déstructuration simple des props dans un setup classique ?",
    "options": [
      "C'est identique",
      "Les props toRefs deviennent des refs qui suivent les mises à jour du parent, tandis qu'une déstructuration simple fige les valeurs",
      "Les props sont des objets réactifs spéciaux",
      "Déstructurer les props est interdit"
    ],
    "correctIndex": 1,
    "explanation": "Aliaser les entrées toRefs de props préserve le lien réactif par propriété ; une déstructuration simple copie les primitives courantes.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 799,
    "type": "theoretical",
    "question": "Que fait `toRefs` avec les clés ajoutées ultérieurement à l'objet réactif ?",
    "options": [
      "L'objet retourné existant les gagne",
      "Il lève une erreur",
      "toRefs photographie les clés à l'appel ; les nouvelles clés exigent un nouvel appel toRefs/toRef",
      "Les nouvelles clés apparaissent automatiquement comme refs"
    ],
    "correctIndex": 2,
    "explanation": "toRefs énumère une fois les clés courantes, donc les propriétés ajoutées ensuite ne sont pas rétroactivement dans le sac retourné.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 800,
    "type": "theoretical",
    "question": "En quoi `toRef(sourceRef)` diffère-t-il de `toRef(obj, key)` ?",
    "options": [
      "Aucune différence significative",
      "toRef(obj,key) ignore la réactivité",
      "toRef(ref) déballe définitivement",
      "toRef sur un ref retourne un ref lié à son .value avec la même sémantique de conteneur"
    ],
    "correctIndex": 3,
    "explanation": "Les deux formes créent des refs liés à une propriété : pour une source ref, l'emplacement lié est sa valeur, préservant la synchronisation bidirectionnelle.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "ref"
    ]
  },
  {
    "id": 801,
    "type": "theoretical",
    "question": "Que rend readonly `shallowReadonly(obj)` ?",
    "options": [
      "Uniquement l'objet de premier niveau ; les objets imbriqués restent mutables",
      "Tout, profondément",
      "Uniquement les tableaux",
      "Rien, c'est un ref"
    ],
    "correctIndex": 0,
    "explanation": "shallowReadonly fige les écritures du proxy racine tandis que les objets imbriqués restent simples/mutables, reflétant la profondeur de shallowReactive.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 802,
    "type": "theoretical",
    "question": "Que retourne `isReadonly(x)` pour un ref enveloppant un objet readonly ?",
    "options": [
      "false toujours",
      "true si la chaîne ref/proxy est readonly",
      "undefined",
      "La valeur brute"
    ],
    "correctIndex": 1,
    "explanation": "isReadonly déballe suffisamment pour signaler les proxies readonly et les refs readonly, utile pour normaliser des entrées MaybeRefOrGetter.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref"
    ]
  },
  {
    "id": 803,
    "type": "theoretical",
    "question": "Un proxy readonly peut-il servir de source de données de template ?",
    "options": [
      "Non, les templates interdisent readonly",
      "Uniquement après toRaw",
      "Oui, lectures/effets fonctionnent normalement ; seules les écritures sont bloquées/averties",
      "Uniquement côté serveur"
    ],
    "correctIndex": 2,
    "explanation": "Readonly enveloppe les lectures avec un suivi intact, donc les templates le rendent ; les tentatives de mutation avertissent et sont ignorées.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "templates"
    ]
  },
  {
    "id": 804,
    "type": "theoretical",
    "question": "Que produit `readonly(ref)` ?",
    "options": [
      "Un instantané simple",
      "Une erreur",
      "Une copie réactive",
      "Un ref readonly dont les écritures de .value sont bloquées mais dont les lectures suivent l'original"
    ],
    "correctIndex": 3,
    "explanation": "Envelopper un ref dans readonly retourne une vue readonly de type ref, la façon standard de fournir un état partagé en lecture seule.",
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
    "question": "Lorsqu'une écriture imbriquée est tentée sur un proxy readonly profond, que se passe-t-il en dev ?",
    "options": [
      "Un avertissement est émis et l'écriture est bloquée",
      "Elle réussit silencieusement",
      "La racine est dégelée",
      "Seuls les tableaux avertissent"
    ],
    "correctIndex": 0,
    "explanation": "Le readonly profond enveloppe récursivement les lectures imbriquées, donc ro.nested.x = ... avertit et laisse la valeur inchangée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 806,
    "type": "theoretical",
    "question": "`toRaw(readonlyObj)` contourne-t-il la protection readonly ?",
    "options": [
      "Oui intentionnellement",
      "Il retourne la cible brute, donc la muter contourne le proxy (échappatoire)",
      "ToRaw conserve readonly",
      "ToRaw clone"
    ],
    "correctIndex": 1,
    "explanation": "toRaw déballe tout proxy, readonly inclus ; le code détenant la référence brute peut la muter, raison pour laquelle readonly est une garde par convention, pas une sécurité.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 807,
    "type": "theoretical",
    "question": "Que réalise la fourniture de `readonly(state)` aux descendants ?",
    "options": [
      "Ils obtiennent un instantané",
      "SSR uniquement",
      "Des mises à jour vivantes avec écritures bloquées/averties, centralisant les mutations chez le fournisseur",
      "Ils peuvent muter via inject de la même façon de toute façon"
    ],
    "correctIndex": 2,
    "explanation": "Les descendants réagissent aux changements du fournisseur via la vue readonly tandis que les écritures accidentelles avertissent au lieu de corrompre l'état partagé.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "provide-inject"
    ]
  },
  {
    "id": 808,
    "type": "theoretical",
    "question": "Un objet readonly est-il toujours réactif lorsque sa source sous-jacente change ?",
    "options": [
      "Non, figé au moment de l'enveloppement",
      "Uniquement les tableaux",
      "Uniquement avant le montage",
      "Oui, s'il enveloppe une source réactive, les lectures suivent et les mises à jour traversent"
    ],
    "correctIndex": 3,
    "explanation": "readonly(ref/reactive) est une vue vivante : les mutations de la source notifient toujours les lecteurs, les écritures via la vue étant la seule direction bloquée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 809,
    "type": "theoretical",
    "question": "Que devrait faire le code au lieu d'assigner un champ imbriqué d'un objet prop readonly ?",
    "options": [
      "Émettre un événement / appeler un updater fourni pour que le propriétaire change l'état",
      "Muter quand même en production",
      "Utiliser toRaw silencieusement",
      "Les erreurs readonly sont un flux attendu"
    ],
    "correctIndex": 0,
    "explanation": "Readonly signale la propriété : demandez des changements via des événements/actions au lieu d'écrire via la vue partagée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "props"
    ]
  },
  {
    "id": 810,
    "type": "theoretical",
    "question": "Que `isProxy(x)` distingue-t-il de isReadonly/isReactive ?",
    "options": [
      "Rien, synonymes",
      "isProxy est vrai pour les proxies réactifs et readonly à la fois ; les autres signalent la saveur",
      "isProxy ne concerne que les refs",
      "isProxy vérifie le DOM"
    ],
    "correctIndex": 1,
    "explanation": "isProxy est la vérification parapluie, tandis que isReactive/isReadonly indiquent le type de proxy (ou de proxy déballé de ref).",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 811,
    "type": "theoretical",
    "question": "Comment watchEffect collecte-t-il les dépendances lors des exécutions ultérieures ?",
    "options": [
      "Même ensemble fixe pour toujours",
      "Il fusionne toutes les dépendances historiques",
      "Chaque exécution re-suit les lectures, écartant les dépendances qui ne sont plus lues dans cette exécution",
      "Les dépendances sont déclarées statiquement"
    ],
    "correctIndex": 2,
    "explanation": "Les effets recollectent à chaque exécution, donc les branches conditionnelles attachent/détachent dynamiquement les dépendances selon les chemins d'exécution.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 812,
    "type": "theoretical",
    "question": "Que reçoit/fait la fonction de nettoyage transmise au callback de watchEffect ?",
    "options": [
      "C'est un nœud DOM",
      "C'est le résultat de l'effet",
      "Elle arrête l'effet immédiatement",
      "Un registrar onCleanup dont les callbacks s'exécutent avant la ré-exécution et à l'arrêt"
    ],
    "correctIndex": 3,
    "explanation": "watchEffect(fn) passe onCleanup pour que les minuteurs/requêtes de l'exécution précédente soient démontés avant la suivante.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 813,
    "type": "theoretical",
    "question": "Que fait `flush: \"sync\"` à watchEffect ?",
    "options": [
      "Il s'exécute immédiatement/synchroniquement dès qu'une dépendance change",
      "Il s'exécute après le patch DOM",
      "Il anti-rebondit de 300 ms",
      "Uniquement côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Le flush sync ré-exécute l'effet dans l'écriture qui l'a déclenché, utile pour une synchronisation DOM manuelle mais sujette aux boucles si imprudent.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 814,
    "type": "theoretical",
    "question": "Que fait `watchPostEffect` par rapport à watchEffect par défaut ?",
    "options": [
      "Identique à identique",
      "Post-flush : il s'exécute après les mises à jour DOM (comme flush:\"post\")",
      "Variante flush sync",
      "Uniquement côté serveur"
    ],
    "correctIndex": 1,
    "explanation": "watchPostEffect est watchEffect avec un flush post, donc les lectures DOM dans l'effet voient la sortie mise à jour.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 815,
    "type": "theoretical",
    "question": "Que fait `watchSyncEffect` par rapport à watchEffect par défaut ?",
    "options": [
      "Variante post-flush",
      "Il ne s'exécute jamais initialement",
      "Variante sync : ré-exécution immédiate au changement de dépendance",
      "Uniquement pour les refs"
    ],
    "correctIndex": 2,
    "explanation": "watchSyncEffect est l'alias watchEffect à flush sync, se ré-exécutant dans l'écriture déclenchante.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 816,
    "type": "theoretical",
    "question": "Pourquoi watchEffect peut-il se déclencher lui-même à l'infini ?",
    "options": [
      "Il ne le peut pas",
      "Le nettoyage empêche toujours les boucles",
      "Les effets sont asynchrones",
      "Écrire une dépendance qu'il lit replanifie l'effet immédiatement"
    ],
    "correctIndex": 3,
    "explanation": "Un effet qui écrit ce qu'il lit crée un cycle auto-déclenché, le piège classique de watchEffect exigeant des sources différentes ou des gardes.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "watchers"
    ]
  },
  {
    "id": 817,
    "type": "theoretical",
    "question": "Que fait le retour du handle stop de watchEffect ?",
    "options": [
      "L'appeler arrête les ré-exécutions futures et exécute les nettoyages",
      "Il met en pause un tick",
      "Il retourne la valeur courante",
      "Il monte l'effet"
    ],
    "correctIndex": 0,
    "explanation": "Comme watch, watchEffect retourne une fonction stop ; l'appeler détache l'effet et exécute les nettoyages enregistrés.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 818,
    "type": "theoretical",
    "question": "Quand a lieu la première exécution de watchEffect dans un composant ?",
    "options": [
      "Après le démontage",
      "Immédiatement pendant setup (collecte des dépendances), sous réserve du timing de flush pour les effets dépendants du DOM",
      "Uniquement au clic",
      "Uniquement lorsqu'une prop change"
    ],
    "correctIndex": 1,
    "explanation": "L'effet s'exécute une fois tout de suite pour récolter les dépendances ; les variantes post-flush diffèrent le travail sensible au DOM jusqu'après montage/rendu.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "lifecycle"
    ]
  },
  {
    "id": 819,
    "type": "theoretical",
    "question": "Comment les nettoyages de watchEffect interagissent-ils avec le démontage du composant ?",
    "options": [
      "Les nettoyages sont abandonnés",
      "Les nettoyages ne s'exécutent qu'à la ré-exécution",
      "Les nettoyages enregistrés s'exécutent à l'arrêt/démontage, reflétant la disposition onUnmounted",
      "Les effets démontés continuent de s'exécuter"
    ],
    "correctIndex": 2,
    "explanation": "Les effets scopés au composant sont arrêtés au démontage, ce qui invoque leurs callbacks onCleanup pour un démontage final.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "lifecycle"
    ]
  },
  {
    "id": 820,
    "type": "theoretical",
    "question": "Quelle tâche ne convient PAS à watchEffect ?",
    "options": [
      "Synchroniser un attribut DOM dérivé depuis des refs",
      "Journaliser les changements de dépendances (aucune ancienne valeur requise)",
      "Récupérer lorsque le ref d'une requête change",
      "Remplacer un computed pour une valeur purement dérivée utilisée dans les templates"
    ],
    "correctIndex": 3,
    "explanation": "Les dérivations pures appartiennent à computed (mis en cache, retournant une valeur) ; watchEffect est pour les effets de bord sans besoin de paires old/new.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "computed"
    ]
  },
  {
    "id": 821,
    "type": "theoretical",
    "question": "Dans quelle file les callbacks/continuations de nextTick rejoignent-ils ?",
    "options": [
      "La file de jobs post-rendu résolue après le flush courant/le prochain checkpoint microtâche",
      "La file de macrotâches setTimeout",
      "La file réseau",
      "La file d'animation frame uniquement"
    ],
    "correctIndex": 0,
    "explanation": "nextTick se résout après que Vue a flushé les jobs de rendu en attente, donc l'attendre garantit un DOM reflétant les écritures d'état antérieures.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 822,
    "type": "theoretical",
    "question": "Pourquoi lire une mesure DOM juste après un changement d'état est-il peu fiable de façon synchrone ?",
    "options": [
      "Les lectures DOM sont interdites",
      "Le patch de re-rendu est mis en file de façon asynchrone ; le DOM montre toujours l'ancien état jusqu'au flush",
      "nextTick est légalement requis",
      "Les mesures ne fonctionnent que dans onMounted"
    ],
    "correctIndex": 1,
    "explanation": "Les écritures d'état planifient des rendus plutôt que de patcher immédiatement, donc attendez nextTick() avant de mesurer le layout mis à jour.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 823,
    "type": "theoretical",
    "question": "Que garantit `await nextTick()` quant aux mises à jour de composants ?",
    "options": [
      "Toutes les mises à jour futures pour toujours",
      "Les promesses serveur résolues",
      "Les mises à jour en attente mises en file jusqu'ici ont été flushées vers le DOM",
      "Les événements rejoués"
    ],
    "correctIndex": 2,
    "explanation": "La promesse se résout après le flush courant des jobs, un checkpoint sur lequel de nombreux tests/composants comptent avant d'asserter le DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 824,
    "type": "theoretical",
    "question": "Lorsque plusieurs callbacks nextTick sont enregistrés, dans quel ordre s'exécutent-ils ?",
    "options": [
      "Ordre inverse",
      "Ordre DOM",
      "Aléatoire",
      "Ordre d'enregistrement dans le flush"
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks se mettent en file FIFO après le flush, préservant l'ordre dans lequel le code les a attendus/enregistrés.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 825,
    "type": "theoretical",
    "question": "Comment nextTick interagit-il avec le basculement v-if et les requêtes DOM par ref ?",
    "options": [
      "Après show=true, le nouveau nœud n'existe qu'après le flush nextTick",
      "Nouvel élément interrogeable immédiatement",
      "La requête retourne le nœud précédent jusqu'au démontage",
      "nextTick crée l'élément"
    ],
    "correctIndex": 0,
    "explanation": "La création conditionnelle fait partie du patch en attente, donc un querySelector synchrone la manque jusqu'à la fin du flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 826,
    "type": "theoretical",
    "question": "nextTick peut-il être utilisé hors des composants (par ex. dans un utilitaire composable) ?",
    "options": [
      "Non, réservé aux composants",
      "Oui, c'est une API générale de planification nextTick indépendante des instances",
      "Uniquement dans onMounted",
      "Uniquement dans les tests"
    ],
    "correctIndex": 1,
    "explanation": "nextTick est un utilitaire de planification au niveau de l'application, utilisable partout où le code a besoin d'un checkpoint post-flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "composables"
    ]
  },
  {
    "id": 827,
    "type": "theoretical",
    "question": "Vers quoi nextTick se résout-il lorsqu'on lui passe un callback qui retourne une valeur ?",
    "options": [
      "Le callback est ignoré",
      "undefined toujours (la forme callback n'a pas de canal de retour)",
      "La promesse retournée se résout avec le résultat du callback (lorsqu'on utilise la forme promesse par analogie)",
      "L'élément DOM"
    ],
    "correctIndex": 2,
    "explanation": "nextTick() sous forme promesse chaine naturellement avec .then ; la forme callback planifie simplement le callback après le flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 828,
    "type": "theoretical",
    "question": "Pourquoi les tests Vue Test Utils font-ils souvent `await nextTick()` après trigger ?",
    "options": [
      "Cela accélère les tests",
      "Cela remplace les assertions",
      "Cela monte des stubs",
      "Les assertions DOM/état exigent que le flush post-trigger mis en file se termine"
    ],
    "correctIndex": 3,
    "explanation": "Le rendu asynchrone signifie que les assertions après interactions doivent attendre le flush (trigger lui-même retourne une promesse pour cette raison).",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "testing"
    ]
  },
  {
    "id": 829,
    "type": "theoretical",
    "question": "nextTick attend-il les effets post-flush de watchers mis en file dans le même cycle ?",
    "options": [
      "Oui, les jobs post-flush font partie du flush attendu par nextTick",
      "Jamais",
      "Uniquement les watchers sync",
      "Uniquement en dev"
    ],
    "correctIndex": 0,
    "explanation": "Les watchers post-flush s'exécutent dans le même flush, donc les continuations nextTick voient aussi leurs effets DOM.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "watchers"
    ]
  },
  {
    "id": 830,
    "type": "theoretical",
    "question": "Qu'est-ce qui cloche avec un busy-waiting (boucle while) pour une mise à jour DOM au lieu de nextTick ?",
    "options": [
      "Rien",
      "Il bloque la boucle d'événements pour que le flush mis en file ne puisse jamais s'exécuter",
      "C'est plus rapide",
      "Il force un rendu synchrone"
    ],
    "correctIndex": 1,
    "explanation": "Les jobs de rendu sont planifiés en microtâches ; bloquer la boucle les affame, tandis qu'attendre nextTick rend la main pour laisser le flush se produire.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 831,
    "type": "theoretical",
    "question": "Que fait la route nommée `router.push({ name: \"user\", params: { id: 7 } })` ?",
    "options": [
      "Elle correspond par nom de composant",
      "Elle recharge la page",
      "Elle navigue vers l'enregistrement de route nommé user en construisant son chemin depuis les params",
      "Elle définit uniquement une requête"
    ],
    "correctIndex": 2,
    "explanation": "La navigation nommée résout l'enregistrement par nom et interpole les params dans son motif de chemin, évitant les URL construites à la main.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 832,
    "type": "theoretical",
    "question": "Quelle est la différence entre `router.push` et `router.replace` ?",
    "options": [
      "push recharge, replace non",
      "replace est uniquement pour les requêtes",
      "Les deux ajoutent des entrées",
      "push ajoute une entrée d'historique (Retour revient) ; replace échange l'entrée courante"
    ],
    "correctIndex": 3,
    "explanation": "La sémantique d'historique diffère : push crée une nouvelle entrée dans la pile retour tandis que replace écrase l'entrée courante.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 833,
    "type": "theoretical",
    "question": "Que contient `route.query` par rapport à `route.params` ?",
    "options": [
      "params sont les segments du motif de chemin ; query est la partie ?k=v analysée en chaînes/tableaux",
      "Les deux sont des segments d'URL",
      "query est le hash",
      "params sont le corps POST"
    ],
    "correctIndex": 0,
    "explanation": "Les params de chemin viennent des motifs :param dans le chemin, tandis que les valeurs de requête viennent de la chaîne de recherche de l'URL.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 834,
    "type": "theoretical",
    "question": "Que fournit le champ `meta` d'un enregistrement de route ?",
    "options": [
      "Uniquement des balises meta HTML",
      "Des données arbitraires par enregistrement (requiresAuth, title) lues via route.meta dans les guards",
      "Des props de composant",
      "Du CSS"
    ],
    "correctIndex": 1,
    "explanation": "meta est une métadonnée libre de l'enregistrement, conventionnellement vérifiée dans les guards pour le comportement auth/layout/title.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 835,
    "type": "theoretical",
    "question": "Que peut faire un guard beforeEach en plus d'autoriser/bloquer ?",
    "options": [
      "Uniquement journaliser",
      "Recharger automatiquement",
      "Retourner false pour annuler, un lieu de route pour rediriger, ou rien/true pour continuer",
      "Monter des composants"
    ],
    "correctIndex": 2,
    "explanation": "Les retours de guard pilotent la navigation : false annule, un lieu redirige, undefined/true continue.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 836,
    "type": "theoretical",
    "question": "Que fait `props: true` sur un enregistrement de route ?",
    "options": [
      "Il passe toutes les props",
      "Il exige TypeScript",
      "Il active le SSR",
      "Il mappe les paramètres de route vers les props du composant"
    ],
    "correctIndex": 3,
    "explanation": "Avec props:true, les params appariés deviennent des props du composant, évitant useRoute() dans le composant page.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "props"
    ]
  },
  {
    "id": 837,
    "type": "theoretical",
    "question": "À quoi sert une route imbriquée (enfant) ?",
    "options": [
      "Rendre des vues enfants dans le <router-view> imbriqué d'un composant parent avec des chemins combinés",
      "Dupliquer des routes",
      "Des redirections de repli",
      "L'analyse des requêtes"
    ],
    "correctIndex": 0,
    "explanation": "Les enfants se rendent dans le router-view interne du parent et héritent du préfixe de chemin du parent, structurant les layouts.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "components"
    ]
  },
  {
    "id": 838,
    "type": "theoretical",
    "question": "Que fait le motif catch-all `:pathMatch(.*)*` ?",
    "options": [
      "Il ne correspond à rien",
      "Il capture tout chemin autrement non apparié pour une route 404",
      "Il ne correspond qu'à la racine",
      "Il valide les params"
    ],
    "correctIndex": 1,
    "explanation": "Un enregistrement param catch-all placé en dernier gère les URL inconnues, rendant typiquement une vue NotFound.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 839,
    "type": "theoretical",
    "question": "Comment lire de façon réactive le fullPath courant dans un composant ?",
    "options": [
      "route.fullPath une fois à setup uniquement",
      "Polling de window.location uniquement",
      "L'objet route de useRoute() est réactif ; un watch/computed sur route.fullPath se met à jour",
      "Le routeur n'émet aucun changement"
    ],
    "correctIndex": 2,
    "explanation": "L'objet route de useRoute est réactif, donc les computeds/watchers sur ses champs suivent la navigation.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "reactivity"
    ]
  },
  {
    "id": 840,
    "type": "theoretical",
    "question": "Que fournit l'argument savedPosition de `scrollBehavior` ?",
    "options": [
      "L'objet de requête",
      "Les nouveaux paramètres de route",
      "Un élément DOM",
      "Des données de restauration de défilement pour retour/avance (position d'historique) lorsque retourner false désactive le comportement navigateur"
    ],
    "correctIndex": 3,
    "explanation": "Lors d'une navigation d'historique, Vue Router passe savedPosition pour que les applications restaurent le défilement au lieu de réinitialiser en haut.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 841,
    "type": "theoretical",
    "question": "Que retourne `defineStore(\"id\", () => {...})` (store setup) depuis la fonction setup ?",
    "options": [
      "Les refs d'état/reactive, getters (computed) et actions retournés deviennent la surface du store",
      "Uniquement les actions",
      "Des éléments DOM",
      "Des enregistrements de route"
    ],
    "correctIndex": 0,
    "explanation": "Les stores setup exposent ce que setup retourne : les refs deviennent l'état, les computeds deviennent des getters, les fonctions deviennent des actions.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 842,
    "type": "theoretical",
    "question": "Que préserve `storeToRefs(store)` que la déstructuration perd ?",
    "options": [
      "Rien",
      "La réactivité pour l'état et les getters lorsqu'ils sont déstructurés",
      "Les liaisons d'actions",
      "Le SSR"
    ],
    "correctIndex": 1,
    "explanation": "storeToRefs convertit état/getters en refs pour que les liaisons déstructurées restent réactives ; les actions doivent être déstructurées directement (elles sont liées).",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 843,
    "type": "theoretical",
    "question": "Que se passe-t-il lorsque deux composants utilisent le même id de store Pinia ?",
    "options": [
      "Deux stores indépendants",
      "Erreur à la deuxième utilisation",
      "Ils partagent une seule instance de store (singleton par pinia/app)",
      "Chacun obtient une copie par montage"
    ],
    "correctIndex": 2,
    "explanation": "Les stores Pinia sont des singletons par id dans une application, donc les composants partagent le même objet d'état réactif.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 844,
    "type": "theoretical",
    "question": "Que fait `$reset()` sur un store options ?",
    "options": [
      "Il vide localStorage",
      "Il retire les getters",
      "Il désenregistre le store",
      "Il restaure l'état aux valeurs initiales en ré-exécutant state()"
    ],
    "correctIndex": 3,
    "explanation": "$reset réinitialise l'état du store options aux valeurs par défaut de state(), utile pour la déconnexion/l'isolation des tests.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 845,
    "type": "theoretical",
    "question": "Que observe l'abonnement via `store.$subscribe(cb)` ?",
    "options": [
      "Les mutations d'état (avec des options comme detached/shared)",
      "Les changements de route",
      "Les clics DOM",
      "Les événements de build"
    ],
    "correctIndex": 0,
    "explanation": "Les callbacks $subscribe se déclenchent sur les mutations d'état avec le descripteur de mutation, à la manière de watchers scopés au store.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "watchers"
    ]
  },
  {
    "id": 846,
    "type": "theoretical",
    "question": "Comment un plugin Pinia étend-il les stores ?",
    "options": [
      "Il ne le peut pas",
      "pinia.use(({store}) => {...}) peut ajouter propriétés/actions/abonnements à chaque store",
      "Les plugins sont des routes",
      "Seuls les devtools utilisent des plugins"
    ],
    "correctIndex": 1,
    "explanation": "Les plugins accrochent la création des stores pour les augmenter (persistance, journalisation) sans éditer chaque définition.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 847,
    "type": "theoretical",
    "question": "Que fait `$patch` avec une fonction différemment de la forme objet ?",
    "options": [
      "Rien",
      "Il exige des actions",
      "Il reçoit un état brouillon et peut muter des champs imbriqués, puis applique comme un seul patch",
      "Il clone vers le brut"
    ],
    "correctIndex": 2,
    "explanation": "Le patch fonction donne un accès brouillon mutable pour des éditions imbriquées tout en notifiant les abonnés une fois par patch.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 848,
    "type": "theoretical",
    "question": "Où `createPinia()` doit-il être installé ?",
    "options": [
      "Dans chaque composant",
      "Dans localStorage",
      "Sur le routeur uniquement",
      "Sur l'application via app.use(pinia) avant que les stores soient utilisés dans les composants"
    ],
    "correctIndex": 3,
    "explanation": "L'instance pinia fournit le scope de store à l'application ; les appels useStore se résolvent contre le pinia installé (ou actif).",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 849,
    "type": "theoretical",
    "question": "Quel est le rôle des actions Pinia quant à `this` ?",
    "options": [
      "Les actions sont des méthodes liées au store, donc this réfère à l'état/getters/autres actions du store",
      "Les actions ne peuvent pas utiliser this",
      "Les actions sont des fonctions simples détachées",
      "This est le composant"
    ],
    "correctIndex": 0,
    "explanation": "Les actions de store s'exécutent avec un this lié au store, permettant des mises à jour inter-champs dans une action comme une méthode de l'objet store.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 850,
    "type": "theoretical",
    "question": "Comment Pinia s'intègre-t-il à Vue Devtools ?",
    "options": [
      "Pas du tout",
      "Les stores apparaissent dans Devtools avec inspection d'état et fonctionnalités time-travel/instantané lorsque le setup plugin/devtools est utilisé",
      "Devtools remplace Pinia",
      "Uniquement dans les tests"
    ],
    "correctIndex": 1,
    "explanation": "Pinia enregistre ses stores auprès de Vue Devtools pour que état/getters/actions puissent être inspectés et manipulés en développement.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "devtools"
    ]
  },
  {
    "id": 851,
    "type": "theoretical",
    "question": "Que montre l'arbre de composants Vue Devtools pour un composant sélectionné ?",
    "options": [
      "Uniquement son HTML",
      "Les règles CSS",
      "Props, emits/événements, valeurs injectées, état setup et hiérarchie DOM rendue",
      "La table des routes"
    ],
    "correctIndex": 2,
    "explanation": "Sélectionner un nœud d'arbre révèle son état réactif/prop/inject car Devtools lit les données vivantes de l'instance.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 852,
    "type": "theoretical",
    "question": "Pourquoi Devtools exige-t-il un build de développement / un hook devtools ?",
    "options": [
      "Production l'inline",
      "Chrome uniquement le prend en charge",
      "Il faut internet",
      "Devtools s'accroche à __VUE_DEVTOOLS_GLOBAL_HOOK__ que les builds de développement exposent ; les applications de production n'enregistrent pas la même introspection"
    ],
    "correctIndex": 3,
    "explanation": "L'extension communique via le hook global installé par les builds Vue de dev, donc l'inspection/édition est un outil de développement.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 853,
    "type": "theoretical",
    "question": "Que peut-on éditer en direct dans le panneau d'état des Devtools ?",
    "options": [
      "Les valeurs ref/reactive locales du composant sélectionné, reflétées immédiatement dans l'application",
      "Les assets construits",
      "Les fichiers source sur disque",
      "L'historique Git"
    ],
    "correctIndex": 0,
    "explanation": "Devtools peut écrire en retour dans l'état d'instance, faisant de l'application en cours un laboratoire vivant pour les valeurs.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 854,
    "type": "theoretical",
    "question": "Que la timeline des Devtools enregistre-t-elle ?",
    "options": [
      "Uniquement les requêtes réseau",
      "Les événements de composants, mutations Pinia, navigation du routeur et entrées chronométrées personnalisées pendant la session",
      "Les rapports de couverture",
      "Les étapes de build"
    ],
    "correctIndex": 1,
    "explanation": "Les couches de timeline capturent les événements de niveau framework dans le temps, corrélant rendus, stores et navigation en développement.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 855,
    "type": "theoretical",
    "question": "Comment Devtools trouve-t-il un composant depuis le DOM de la page ?",
    "options": [
      "Par classe CSS",
      "En devinant le nom de fichier",
      "Le mode sélecteur/picker met en surbrillance l'instance de composant détentrice pour le DOM survolé",
      "Uniquement via un champ de recherche"
    ],
    "correctIndex": 2,
    "explanation": "Le picker remappe les nœuds DOM vers leurs instances de composants, reliant la sortie rendue et l'identité du composant source.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 856,
    "type": "theoretical",
    "question": "Que montrent les Devtools pour les événements émis d'un composant ?",
    "options": [
      "Rien",
      "Les avertissements de build",
      "Uniquement les événements DOM natifs",
      "Les noms d'événements émis et leurs charges dans l'inspecteur de composant/timeline"
    ],
    "correctIndex": 3,
    "explanation": "L'onglet Événements liste les emits personnalisés avec leurs charges, vérifiant la communication enfant-parent sans journalisation console.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 857,
    "type": "theoretical",
    "question": "Comment les Devtools peuvent-ils aider à diagnostiquer un re-rendu inattendu ?",
    "options": [
      "Le suivi performance/rendu et l'inspection de composants montrent les causes de mise à jour en développement",
      "Ils ne le peuvent pas",
      "Ils corrigent automatiquement les rendus",
      "Timeline uniquement en production"
    ],
    "correctIndex": 0,
    "explanation": "L'inspection rendu/perf révèle quels composants se sont mis à jour et pourquoi, complétant le débogage onRenderTriggered.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "performance"
    ]
  },
  {
    "id": 858,
    "type": "theoretical",
    "question": "Quel prérequis en plus de l'extension aide Devtools à s'attacher à une application Vite Vue ?",
    "options": [
      "L'historique hash",
      "L'application doit exécuter un build Vue avec devtools activés (par défaut en dev) et l'extension/autonome doit se connecter",
      "SSR désactivé",
      "TypeScript obligatoire"
    ],
    "correctIndex": 1,
    "explanation": "Les builds dev exposent le hook dont Devtools a besoin ; les builds de production retirent l'instrumentation, donc les serveurs de dev sont la cible normale.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "vite"
    ]
  },
  {
    "id": 859,
    "type": "theoretical",
    "question": "Que fait l'édition d'une valeur de prop dans les Devtools ?",
    "options": [
      "Elle change définitivement la source du parent",
      "Elle recompile le SFC",
      "Elle écrase localement la valeur pour inspection jusqu'au prochain rendu du parent (les props restent propriété du parent)",
      "Elle met à jour toutes les instances"
    ],
    "correctIndex": 2,
    "explanation": "Devtools écrit dans la vue vivante de l'instance pour le débogage ; le parent reste propriétaire et écrasera à sa prochaine mise à jour.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 860,
    "type": "theoretical",
    "question": "Quel diagnostic les Devtools donnent-ils pour un composant KeepAlive mis en cache ?",
    "options": [
      "Rien",
      "Il se téléporte",
      "Il est supprimé de l'arbre",
      "Il peut être sélectionné pendant sa désactivation, montrant son état préservé et son statut activated/deactivated"
    ],
    "correctIndex": 3,
    "explanation": "Les instances mises en cache restent inspectables dans Devtools, vérifiant la rétention d'état à travers la désactivation.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "keep-alive"
    ]
  },
  {
    "id": 861,
    "type": "theoretical",
    "question": "Que fait `shallowMount` par rapport à `mount` dans Vue Test Utils ?",
    "options": [
      "Il remplace les composants enfants par des stubs par défaut, se concentrant sur le composant testé",
      "Il monte sans DOM",
      "Il s'exécute uniquement côté serveur",
      "Il saute setup"
    ],
    "correctIndex": 0,
    "explanation": "Le rendu superficiel remplace les enfants par des stubs pour que les tests isolent le propre template/la propre logique de l'unité par rapport aux descendants.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 862,
    "type": "theoretical",
    "question": "Que retourne `wrapper.find(\".msg\")` lorsqu'aucun élément ne correspond ?",
    "options": [
      "null",
      "Un ErrorWrapper/DOMWrapper représentant l'absence, qui lève une erreur sur de nombreux accès (exists() faux)",
      "undefined silencieusement utilisable",
      "Le wrapper racine"
    ],
    "correctIndex": 1,
    "explanation": "find retourne un wrapper même en cas d'absence ; exists() est la vérification sûre avant d'asserter texte/attributs.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 863,
    "type": "theoretical",
    "question": "Que retourne `wrapper.emitted(\"save\")` dans Vue Test Utils ?",
    "options": [
      "La dernière charge uniquement",
      "Un booléen",
      "Un tableau de tableaux de charges pour chaque emit save (ou undefined si aucun)",
      "Des nœuds DOM"
    ],
    "correctIndex": 2,
    "explanation": "emitted(event) collecte le tableau d'arguments de chaque emit, laissant les tests asserter précisément quantités et charges.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "emits"
    ]
  },
  {
    "id": 864,
    "type": "theoretical",
    "question": "Que configure `mount(Component, { props: {...} })` ?",
    "options": [
      "Le CSS global",
      "Le routeur",
      "Les slots uniquement",
      "Les props transmises au composant racine comme si un parent le rendait"
    ],
    "correctIndex": 3,
    "explanation": "Les options de mount reflètent le rendu d'un parent : props, slots, stubs, plugins globaux/provides peuvent tous être fournis.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 865,
    "type": "theoretical",
    "question": "Pourquoi attendre `wrapper.trigger(\"click\")` dans les tests ?",
    "options": [
      "Il retourne une promesse se résolvant après le flush nextTick de Vue, donc les assertions voient le DOM mis à jour",
      "Trigger est uniquement un DOM synchrone",
      "Il attend le réseau",
      "Il monte des composants paresseux"
    ],
    "correctIndex": 0,
    "explanation": "Vue met à jour de façon asynchrone après les événements ; attendre trigger/setValue aligne les assertions avec le rendu flushé.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "nextTick"
    ]
  },
  {
    "id": 866,
    "type": "theoretical",
    "question": "Que fait la fourniture de `global.plugins: [pinia]` dans les options de mount ?",
    "options": [
      "Rien",
      "Il installe Pinia (ou tout plugin) pour l'arbre monté, comme app.use",
      "Il ajoute du CSS",
      "Il remplace les enfants par des stubs"
    ],
    "correctIndex": 1,
    "explanation": "Les plugins/provides globaux de mount reproduisent le setup au niveau application pour que les composants dépendants de inject/store se rendent dans les tests.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "pinia"
    ]
  },
  {
    "id": 867,
    "type": "theoretical",
    "question": "Quel est le rôle de `wrapper.vm` dans Vue Test Utils ?",
    "options": [
      "C'est l'élément DOM",
      "Il définit les props",
      "Il expose l'instance du composant pour des assertions d'état/méthodes",
      "C'est le routeur"
    ],
    "correctIndex": 2,
    "explanation": "vm donne accès à l'état/méthodes setup via le proxy d'instance, utile lorsque les assertions DOM sont insuffisantes.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 868,
    "type": "theoretical",
    "question": "Comment les slots fournis par un parent sont-ils testés avec les options de mount ?",
    "options": [
      "Impossible",
      "Les slots sont toujours remplacés par des stubs",
      "Uniquement via édition DOM",
      "Passez `slots: { default: \"<p>hi</p>\" }` (ou des fonctions) dans les options de mount"
    ],
    "correctIndex": 3,
    "explanation": "L'option slots de mount rend le contenu parent tel qu'écrit, vérifiant le comportement fallback/scopé du côté parent.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "slots"
    ]
  },
  {
    "id": 869,
    "type": "theoretical",
    "question": "Que simule `wrapper.setProps({ count: 2 })` ?",
    "options": [
      "Un parent re-rendant la racine avec de nouvelles valeurs de props",
      "La frappe dans un input",
      "Une mutation interne",
      "Un teleport"
    ],
    "correctIndex": 0,
    "explanation": "setProps met à jour les props racine comme le ferait un parent, puis flushe, permettant des assertions de changement de prop.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 870,
    "type": "theoretical",
    "question": "Pourquoi préfère-t-on interroger par des ids de test stables/data-testid plutôt que par la structure CSS dans les tests de composants ?",
    "options": [
      "Les requêtes CSS sont interdites",
      "Des sélecteurs résilients survivent aux refontes de balisage tout en ciblant la sortie rendue",
      "Les ids de test se rendent visuellement",
      "Ils contournent la réactivité"
    ],
    "correctIndex": 1,
    "explanation": "Les requêtes sémantiques/de test découplent les tests de la structure accidentelle, réduisant les échecs fragiles après un nettoyage de template.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 871,
    "type": "theoretical",
    "question": "Que doit correspondre entre le HTML serveur et le rendu initial client pour une hydratation réussie ?",
    "options": [
      "Rien",
      "Les horodatages peuvent différer librement",
      "Structure et texte doivent correspondre à la sortie serveur, sinon Vue avertit/revient au rendu client pour les écarts",
      "Seule la balise racine doit correspondre"
    ],
    "correctIndex": 2,
    "explanation": "L'hydratation adopte le DOM serveur en supposant une sortie identique ; les divergences (temps/aléatoire) causent des avertissements d'écart et un re-rendu des nœuds concernés.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 872,
    "type": "theoretical",
    "question": "Que produit `renderToString` ?",
    "options": [
      "Un bundle client",
      "Une instance d'application Vue",
      "Uniquement une charge JSON",
      "Une chaîne HTML de l'application rendue côté serveur"
    ],
    "correctIndex": 3,
    "explanation": "renderToString parcourt l'application SSR sur le serveur et sérialise son HTML rendu pour la réponse.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 873,
    "type": "theoretical",
    "question": "Pourquoi les applications SSR doivent-elles utiliser `createSSRApp` plutôt que `createApp` pour l'hydratation ?",
    "options": [
      "createSSRApp marque l'application pour un montage compatible hydratation au lieu d'un rendu client neuf",
      "createApp ne peut pas rendre",
      "Le SSR interdit setup",
      "Différence uniquement du bundleur"
    ],
    "correctIndex": 0,
    "explanation": "La fabrique compatible SSR configure le comportement d'hydratation pour que le client s'attache au DOM serveur plutôt que de le remplacer.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 874,
    "type": "theoretical",
    "question": "Quel état doit être sérialisé pour l'hydratation client après une récupération de données serveur ?",
    "options": [
      "Rien, le client récupère toujours à nouveau",
      "L'état récupéré transféré (par ex. window.__INITIAL_STATE__/payload) pour que le client rende un contenu identique sans flash de re-récupération",
      "Uniquement les routes",
      "Uniquement le CSS"
    ],
    "correctIndex": 1,
    "explanation": "Les données récupérées côté serveur sont intégrées à la charge pour que l'hydratation rende les mêmes valeurs que celles utilisées par le serveur.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 875,
    "type": "theoretical",
    "question": "Que deviennent les hooks de cycle de vie pendant un rendu SSR ?",
    "options": [
      "Tous s'exécutent, y compris mounted",
      "Aucun ne s'exécute",
      "Setup/created s'exécutent sur le serveur ; les hooks DOM mounted/unmounted ne s'exécutent pas côté serveur",
      "Seul onServerPrefetch s'exécute exclusivement"
    ],
    "correctIndex": 2,
    "explanation": "Le serveur n'a pas de DOM à monter, donc les hooks de type mounted sont réservés au client tandis que la logique setup s'exécute pour la sérialisation.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 876,
    "type": "theoretical",
    "question": "À quoi `onServerPrefetch` sert-il en SSR ?",
    "options": [
      "Au routage client",
      "À la gestion d'événements",
      "À la mesure DOM",
      "À attendre des données asynchrones dans setup pour qu'elles soient prêtes avant la sérialisation"
    ],
    "correctIndex": 3,
    "explanation": "onServerPrefetch enregistre des promesses que Vue attend pendant renderToString, garantissant que les données récupérées atterrissent dans le HTML serveur.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 877,
    "type": "theoretical",
    "question": "Quelles API réservées au client doivent être gardées dans les composants universels (SSR) ?",
    "options": [
      "L'accès window/document/localStorage doit être gardé (client uniquement ou onMounted) pour éviter les plantages serveur",
      "Aucune",
      "Les refs",
      "Computed"
    ],
    "correctIndex": 0,
    "explanation": "Le setup universel s'exécute sur le serveur où les globaux du navigateur n'existent pas ; gardez ou différez de tels accès.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 878,
    "type": "theoretical",
    "question": "Ce que le rendu en streaming (`renderToPipeableStream`/`renderToReadableStream`) améliore par rapport à renderToString ?",
    "options": [
      "Rien",
      "Il envoie le HTML progressivement au fur et à mesure que les frontières Suspense se résolvent (TTFB/premier paint plus tôt)",
      "Moins d'hydratation",
      "Aucun serveur requis"
    ],
    "correctIndex": 1,
    "explanation": "Le streaming flushe tôt les sections prêtes, donc les sections asynchrones lentes ne bloquent pas toute la réponse du document.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 879,
    "type": "theoretical",
    "question": "Pourquoi chaque requête SSR doit-elle utiliser une instance fraîche d'app/routeur/store ?",
    "options": [
      "Performance uniquement",
      "Vue exige une application globale unique",
      "Des singletons partagés feraient fuiter l'état d'un utilisateur dans une autre requête ; des instances par requête les isolent",
      "L'hydratation l'exige"
    ],
    "correctIndex": 2,
    "explanation": "Les serveurs sont durables et concurrents ; des applications par requête créées par fabrique empêchent la contamination d'état entre requêtes.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "pinia"
    ]
  },
  {
    "id": 880,
    "type": "theoretical",
    "question": "Quel est le risque d'écart d'hydratation du rendu de `Date.now()` dans les templates SSR ?",
    "options": [
      "Aucun",
      "Uniquement dans les devtools",
      "Il est retiré",
      "Les valeurs serveur et client diffèrent de millisecondes/secondes, causant des avertissements d'écart et un re-rendu client"
    ],
    "correctIndex": 3,
    "explanation": "La sortie basée sur le temps diverge entre le rendu serveur et l'hydratation client sauf si elle est fixée/sérialisée, une source classique d'écarts.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 881,
    "type": "theoretical",
    "question": "Que fait le routage basé sur les fichiers de Nuxt avec `pages/users/[id].vue` ?",
    "options": [
      "Il génère automatiquement la route /users/:id",
      "Ignoré",
      "Il crée uniquement un composant",
      "Il exige un router.addRoute manuel"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt scanne pages/ et mappe les segments entre crochets vers des paramètres dynamiques, câblant automatiquement les conventions de rendu router-view.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 882,
    "type": "theoretical",
    "question": "Que `useFetch` est-il conçu pour gérer au-delà du fetch brut dans Nuxt ?",
    "options": [
      "Uniquement une mise en cache, rien d'autre",
      "Une récupération de données compatible SSR avec transfert payload, déduplication/clé refresh et réutilisation à l'hydratation",
      "Les événements DOM",
      "Le routage"
    ],
    "correctIndex": 1,
    "explanation": "useFetch s'exécute sur le serveur (ou le client) avec le payload de Nuxt pour que les données SSR soient réutilisées à l'hydratation au lieu d'être récupérées à nouveau.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 883,
    "type": "theoretical",
    "question": "Que fournit `useState` dans Nuxt ?",
    "options": [
      "Uniquement un ref local de composant",
      "L'état du routeur",
      "Un état partagé compatible SSR sérialisé du serveur au client",
      "Des variables CSS"
    ],
    "correctIndex": 2,
    "explanation": "useState crée un état réactif dont la valeur se transfère avec le payload, gardant les rendus serveur/client identiques.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 884,
    "type": "theoretical",
    "question": "Que fait `navigateTo(\"/login\")` dans Nuxt ?",
    "options": [
      "Il recharge le navigateur",
      "Il monte un layout",
      "Il définit un état",
      "Une navigation programmatique remplaçant un router.push manuel dans le code page/contexte"
    ],
    "correctIndex": 3,
    "explanation": "navigateTo est le helper de navigation universel de Nuxt utilisable dans setup/middleware, gérant les redirections et URL externes lorsque c'est autorisé.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 885,
    "type": "theoretical",
    "question": "À quoi servent les layouts Nuxt ?",
    "options": [
      "Des shells persistants (en-tête/pied) enveloppant les pages via <NuxtLayout> / le fichier de layout par défaut",
      "Des frameworks CSS",
      "Des définitions de store",
      "Uniquement des guards de route"
    ],
    "correctIndex": 0,
    "explanation": "Les fichiers de layout dans layouts/ enveloppent le contenu des pages pour que le chrome commun persiste à travers les navigations.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 886,
    "type": "theoretical",
    "question": "Que contient typiquement un `app.vue` dans Nuxt ?",
    "options": [
      "Uniquement du CSS",
      "Le shell racine avec <NuxtPage/> (et un layout optionnel) où les pages routées se rendent",
      "Une définition manuelle du routeur",
      "Uniquement la création de store"
    ],
    "correctIndex": 1,
    "explanation": "app.vue est la racine de l'application ; NuxtPage branche la page appariée dedans au lieu d'un setup manuel de router-view.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 887,
    "type": "theoretical",
    "question": "Que fournit l'auto-import de Nuxt ?",
    "options": [
      "Rien",
      "Du CSS global",
      "Des API communes Vue/Nuxt (ref, computed, useFetch, navigateTo) sans imports explicites dans le code applicatif",
      "Des tests automatiques"
    ],
    "correctIndex": 2,
    "explanation": "Les auto-imports enregistrent les composables/utilitaires du framework pour que la normalisation des imports puisse être omise dans les répertoires applicatifs Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 888,
    "type": "theoretical",
    "question": "Que crée un fichier `server/api/hello.get.ts` dans Nuxt ?",
    "options": [
      "Une route de page",
      "Un middleware",
      "Un composant",
      "Un endpoint API serveur Nitro sur /api/hello gérant GET"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers server/api deviennent des routes API full-stack servies par Nitro aux côtés du frontend Vue.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 889,
    "type": "theoretical",
    "question": "Qu'est-ce qui rend le rendu Nuxt universel ?",
    "options": [
      "Les pages se rendent sur le serveur (SSR/prérendu/hybride selon la config de route) puis s'hydratent côté client",
      "Client uniquement",
      "Aucun JavaScript n'est livré",
      "Uniquement la génération statique"
    ],
    "correctIndex": 0,
    "explanation": "Nuxt rend les applications Vue sur le serveur par défaut (configurable par route vers SPA/prérendu), puis les hydrate dans le navigateur.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 890,
    "type": "theoretical",
    "question": "Que fait le middleware de route dans Nuxt ?",
    "options": [
      "Il style les pages",
      "Il exécute des guards/une logique de layout avant la navigation (auth, redirections) par enregistrement de route/middleware",
      "Il récupère le CSS",
      "Il compile les SFCs"
    ],
    "correctIndex": 1,
    "explanation": "Le middleware se branche dans le cycle de navigation pour des décisions transversales comme les redirections d'auth avant le rendu d'une page.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 891,
    "type": "theoretical",
    "question": "Que sert le serveur de développement Vite pour les imports de SFC Vue prêts à l'emploi avec le plugin Vue ?",
    "options": [
      "Du texte .vue brut au navigateur",
      "Un seul fichier bundlé",
      "Des modules JS transformés compilés depuis les blocs SFC à la demande",
      "Uniquement du HTML serveur"
    ],
    "correctIndex": 2,
    "explanation": "Le plugin Vue divise les blocs script/template/style des SFC et sert de l'ESM compilé, permettant le chargement natif des modules du navigateur en dev.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 892,
    "type": "theoretical",
    "question": "Que dit `import.meta.env.PROD` au code client dans un build Vite ?",
    "options": [
      "Si le chemin existe",
      "Le statut SSR",
      "Node env uniquement",
      "Si le mode courant est un build de production (true) plutôt que dev (false)"
    ],
    "correctIndex": 3,
    "explanation": "Les flags intégrés import.meta.env (DEV/PROD/MODE/SSR) sont remplacés statiquement par mode/build, permettant des branches favorables au dead-code.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 893,
    "type": "theoretical",
    "question": "Pourquoi les variables d'environnement Vite exposées au client doivent-elles commencer par `VITE_` ?",
    "options": [
      "Vite n'expose que les variables préfixées au code client, protégeant les secrets arbitraires d'une fuite dans le bundle",
      "Convention uniquement",
      "Vue exige le préfixe",
      ".env.local uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le préfixe est une liste autorisée : les valeurs d'environnement non préfixées restent côté serveur, les préfixées sont intégrées à import.meta.env pour le navigateur.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 894,
    "type": "theoretical",
    "question": "Ce que le pré-bundling de dépendances Vite (esbuild) améliore en dev ?",
    "options": [
      "La taille en production",
      "Le démarrage dev : les dépendances tierces sont servies pré-bundlées en ESM au lieu de centaines de requêtes brutes",
      "La vérification de types",
      "La correction SSR"
    ],
    "correctIndex": 1,
    "explanation": "Le pré-bundling convertit une fois les dépendances CJS/UMD en ESM navigateur, évitant des chaînes de petites requêtes de modules en dev.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 895,
    "type": "theoretical",
    "question": "Que `vite build` produit-il par défaut ?",
    "options": [
      "Src avec sourcemaps uniquement",
      "Un serveur Node",
      "Des assets statiques optimisés dans dist/ (JS/CSS hashés) prêts à déployer",
      "Uniquement un bundle SSR"
    ],
    "correctIndex": 2,
    "explanation": "Le build de production émet des fichiers statiques minifiés et découpés en code dont les hashes cassent les caches ; les transformations du serveur dev ne sont pas utilisées.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 896,
    "type": "theoretical",
    "question": "À quoi sert le code splitting dans les builds Vite/Rollup ?",
    "options": [
      "Dupliquer du code",
      "Au HMR",
      "Au SSR uniquement",
      "À diviser les imports paresseux de routes/composants en chunks séparés chargés à la demande"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières d'import dynamique deviennent des chunks, donc le chargement initial ne porte que le shell d'entrée et les fonctionnalités se chargent à la navigation.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "vue-router"
    ]
  },
  {
    "id": 897,
    "type": "theoretical",
    "question": "Que la config `base` de Vite affecte-t-elle dans les URL d'assets construits pour des déploiements en sous-chemin ?",
    "options": [
      "Les URL d'assets/index sont préfixées correctement pour des déploiements sous /repo/ plutôt que la racine du domaine",
      "Rien",
      "SSR uniquement",
      "Le port dev"
    ],
    "correctIndex": 0,
    "explanation": "base réécrit les références émises pour que les sous-chemins de sites projet résolvent les assets sans 404.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 898,
    "type": "theoretical",
    "question": "Que les plugins Vite ajoutent-ils au-delà du plugin Vue ?",
    "options": [
      "Uniquement le renommage CSS",
      "Des hooks transform/load/serve pour assets, env, PWA, images etc. dans les pipelines dev et build",
      "Des fonctionnalités runtime Vue",
      "Uniquement la sécurité de type"
    ],
    "correctIndex": 1,
    "explanation": "L'API de plugins intercepte le chargement/transformation des modules en dev comme dans le build Rollup, généralisant des outils comme la prise en charge SFC Vue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 899,
    "type": "theoretical",
    "question": "Pourquoi Vite utilise-t-il l'ESM natif en dev au lieu de tout bundler ?",
    "options": [
      "Exigence du navigateur",
      "Des bundles prod plus petits",
      "Un ESM non bundlé + HMR donne des démarrages à froid quasi instantanés et des mises à jour par module sans attendre un bundle",
      "Le SSR"
    ],
    "correctIndex": 2,
    "explanation": "Servir les modules transformés directement laisse le navigateur importer le graphe nativement ; seuls les modules modifiés se rechargent via HMR.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "performance"
    ]
  },
  {
    "id": 900,
    "type": "theoretical",
    "question": "Que fait `vite preview` ?",
    "options": [
      "Il lance le serveur dev",
      "Il exécute les tests",
      "Il reconstruit",
      "Il sert le dist/ de production localement pour vérifier que l'artefact construit se comporte comme en déploiement"
    ],
    "correctIndex": 3,
    "explanation": "Preview héberge la sortie de build réelle, attrapant les problèmes base-path/assets que le service dev masque.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 901,
    "type": "theoretical",
    "question": "Que fait le hoisting statique du compilateur pour un sous-arbre entièrement statique ?",
    "options": [
      "Il hisse la création de son vnode hors de la fonction de rendu pour qu'il soit créé une fois et réutilisé",
      "Il le supprime",
      "Il le rend côté serveur",
      "Il le rend réactif"
    ],
    "correctIndex": 0,
    "explanation": "Les vnodes statiques hissés évitent de recréer des nœuds identiques à chaque rendu, économisant allocation et travail de patch pour un balisage inchangé.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 902,
    "type": "theoretical",
    "question": "Que `v-memo` saute-t-il lorsque son tableau de dépendances est inchangé ?",
    "options": [
      "Son propre montage",
      "Le patch du sous-arbre mémorisé (réutilisation de l'ancien vnode) même si le parent se re-rend",
      "La réactivité de Vue entièrement",
      "L'application CSS"
    ],
    "correctIndex": 1,
    "explanation": "v-memo met un sous-arbre en cache par dépendances ; des dépendances inchangées réutilisent l'ancien arbre vnode, sautant le patch coûteux du sous-arbre.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 903,
    "type": "theoretical",
    "question": "Quand `shallowRef` est-il préférable à un `ref` profond pour une grosse liste ?",
    "options": [
      "Jamais",
      "Uniquement pour les primitives",
      "Lorsque les mises à jour remplacent toute la référence du tableau plutôt que de muter des éléments, évitant le coût deep proxy à chaque lecture imbriquée",
      "SSR uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les conteneurs superficiels sautent le proxy profond, idéals pour les patterns de remplacement immuable courants avec de gros jeux de données.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 904,
    "type": "theoretical",
    "question": "Ce que le tree-shaking du build Vue retire ?",
    "options": [
      "Les composants",
      "Uniquement les types",
      "Le CSS",
      "Les exports inutilisés/le code mort du bundle du framework lorsque les imports sont nommés/minifiés correctement"
    ],
    "correctIndex": 3,
    "explanation": "Les imports ESM nommés permettent à Rollup d'écarter les API Vue inutilisées, réduisant le JS livré par rapport à l'import de bibliothèques entières.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "vite"
    ]
  },
  {
    "id": 905,
    "type": "theoretical",
    "question": "Pourquoi marquer de grosses instances tierces avec `markRaw` dans un état réactif ?",
    "options": [
      "Pour empêcher Vue de proxifier des objets qui n'ont pas besoin de réactivité et peuvent casser sous proxy",
      "Pour les styler",
      "Pour les sérialiser",
      "Pour hydrater plus vite uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Les instances de classes/bibliothèques supposent souvent une identité/un comportement this que les proxies perturbent ; markRaw les garde intactes pendant que le conteneur reste réactif.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactivity"
    ]
  },
  {
    "id": 906,
    "type": "theoretical",
    "question": "Comment le chargement paresseux de composants asynchrones améliore-t-il la performance perçue ?",
    "options": [
      "Il supprime du JS",
      "Il diffère le code lourd des composants jusqu'à la navigation/affichage, réduisant le bundle initial et le temps parse/exécution",
      "Il met le DOM en cache",
      "Il désactive l'hydratation"
    ],
    "correctIndex": 1,
    "explanation": "defineAsyncComponent/l'import dynamique scindent les vues rarement visitées hors de la charge initiale.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "components"
    ]
  },
  {
    "id": 907,
    "type": "theoretical",
    "question": "Quel est le compromis de coût de la mise en cache par KeepAlive de nombreuses vues ?",
    "options": [
      "Aucun coût",
      "Navigation toujours plus lente",
      "Mémoire retenue pour les instances/DOM parqués en échange de retours étatiques instantanés",
      "Casse du SSR"
    ],
    "correctIndex": 2,
    "explanation": "La mise en cache préserve les instances au prix de la mémoire ; max/include bornent ce compromis aux vues qui valent la peine d'être gardées.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "keep-alive"
    ]
  },
  {
    "id": 908,
    "type": "theoretical",
    "question": "Pourquoi éviter une logique coûteuse directement dans les expressions de template ?",
    "options": [
      "Les templates interdisent les fonctions",
      "Cela casse les keys",
      "Cela bloque le SSR",
      "Elle se ré-exécute à chaque rendu ; déplacez-la vers computed pour une mise en cache selon les dépendances"
    ],
    "correctIndex": 3,
    "explanation": "Les expressions de rendu s'exécutent à chaque patch ; computed met les dérivations en cache et ne recalcule qu'au changement de dépendance.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "computed"
    ]
  },
  {
    "id": 909,
    "type": "theoretical",
    "question": "Ce que fait approximativement le patch flag / l'optimisation par blocs dans les renderers Vue 3 ?",
    "options": [
      "Il suit les nœuds/props dynamiques pour que les mises à jour patchent uniquement les parties changées au lieu de parcourir tout l'arbre",
      "Il désactive le diffing",
      "SSR uniquement",
      "Suppression du DOM virtuel en dev"
    ],
    "correctIndex": 0,
    "explanation": "Les blocs compilés enregistrent les enfants dynamiques, laissant Vue sauter les sous-arbres statiques pendant les mises à jour — cœur de la vitesse de Vue 3.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 910,
    "type": "theoretical",
    "question": "Quand une énorme liste doit-elle être virtualisée plutôt que de rendre toutes les lignes ?",
    "options": [
      "Toujours pour les listes de plus de 3",
      "Lorsque le coût du nombre de lignes/layout lui-même domine, en ne rendant que les lignes de la fenêtre visible",
      "Jamais dans Vue",
      "SSR uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le nombre de nœuds DOM pilote le coût de layout ; le windowing borne les lignes montées pendant le défilement à travers des milliers d'éléments.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "v-for"
    ]
  },
  {
    "id": 911,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ? ``` <script setup> import Badge from \"./Badge.vue\" </script> <template><badge>New</badge></template> ```",
    "options": [
      "<badge>New</badge> comme élément natif inconnu, pas le composant Badge",
      "Une erreur parce que badge est en minuscules",
      "Le composant Badge rendant son contenu de slot New",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "Vue résout le kebab-case badge vers l'import PascalCase Badge dans les templates, donc le composant se rend.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 912,
    "type": "practical",
    "question": "<script setup> définit un ref name \"Ada\" et rend\n\n```\n<UserCard /><UserCard />\n```\n\noù UserCard montre son propre compteur local démarrant à 0. Après un clic sur le compteur de la première carte une fois, qu'affichent les cartes ?",
    "options": [
      "1, 1",
      "Les deux se réinitialisent en erreur",
      "0, 1",
      "1, 0"
    ],
    "correctIndex": 3,
    "explanation": "Chaque instance possède son état setup, donc incrémenter la première carte laisse la seconde à son 0 initial.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "reactivity"
    ]
  },
  {
    "id": 913,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ? ``` <script setup> const current = \"div\" </script> <template><component :is=\"current\" class=\"box\">Hi</component></template> ```",
    "options": [
      "<div class=\"box\">Hi</div>",
      "Un composant nommé div",
      "Rien parce que is exige un composant",
      "<component class=\"box\">Hi</component>"
    ],
    "correctIndex": 0,
    "explanation": "Un composant dynamique avec un nom de balise chaîne rend cet élément natif et y transmet class/contenu de slot.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 914,
    "type": "practical",
    "question": "Un enfant multi-root [HookList] a deux racines <header/> et <main/>. Le parent rend\n\n```\n<HookList class=\"wide\" id=\"top\" />.\n```\n\nQue montre le DOM de l'enfant ?",
    "options": [
      "class/id uniquement sur header (première racine)",
      "Les deux racines reçoivent class=\"wide\" et id=\"top\" par fallthrough",
      "Les attributs sont abandonnés avec un avertissement",
      "Les attributs deviennent des props nommées class/id"
    ],
    "correctIndex": 1,
    "explanation": "Les composants multi-root héritent des attributs de fallthrough sur chaque élément racine, contrairement au ciblage single-root.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 915,
    "type": "practical",
    "question": "La racine enfant est <button>Go</button>, sans emits déclarés. Parent :\n\n```\n<Child @click=\"n++\" />\n```\n\navec n=0. Après un clic sur le bouton, le parent rend ?",
    "options": [
      "0 (listener avalé)",
      "Erreur en dev uniquement",
      "1 (le listener de fallthrough sur le bouton racine se déclenche)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Un click non déclaré retombe sur le bouton racine unique, donc le handler du parent s'exécute.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "emits"
    ]
  },
  {
    "id": 916,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ? ``` <script setup> import { ref } from \"vue\" import PanelA from \"./PanelA.vue\" const view = ref(PanelA) </script> <template><component :is=\"view\" /></template> ```",
    "options": [
      "Une erreur d'import",
      "Un élément <component> littéral",
      "Rien jusqu'à ce que view change",
      "Le composant PanelA"
    ],
    "correctIndex": 3,
    "explanation": "is accepte directement une définition de composant, donc lier l'objet PanelA importé rend ce composant.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 917,
    "type": "practical",
    "question": "Scénario :\n\n```\n<script setup> const showCard = ref(true) </script>\n```\n\nle template rend\n\n```\n<UserCard v-if=\"showCard\" />\n```\n\net le count local de UserCard démarre à 7, l'utilisateur incrémente à 9, puis showCard=false puis true. Nouveau count de la carte ?",
    "options": [
      "0 état local initial (instance neuve)",
      "9 préservé",
      "7 depuis le cache du module",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "v-if détruit l'instance à false, donc le retour crée une nouvelle instance avec son état local initial.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "v-if"
    ]
  },
  {
    "id": 918,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ? ``` <script setup> </script> <template><div><MyWidget /></div></template> ``` où la racine de MyWidget est <span>Widget</span>",
    "options": [
      "<MyWidget></MyWidget> littéral",
      "<div><span>Widget</span></div>",
      "Rien parce qu'auto-fermant",
      "<div>Widget</div> fusionné"
    ],
    "correctIndex": 1,
    "explanation": "Dans les templates SFC précompilés, les balises de composant auto-fermantes sont valides et rendent la racine enfant dans la div parente.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "sfc"
    ]
  },
  {
    "id": 919,
    "type": "practical",
    "question": "Scénario : l'enfant déclare uniquement la prop label, racine <p>{{ label }}</p>. Le parent rend\n\n```\n<Child label=\"Hi\" data-kind=\"note\" />.\n```\n\nQuel DOM l'enfant produit-il ?",
    "options": [
      "<p data-kind=\"note\" label=\"Hi\">Hi</p>",
      "<p>Hi</p> et data-kind devient une prop",
      "<p data-kind=\"note\">Hi</p>",
      "Rien, un attribut non déclaré génère une erreur"
    ],
    "correctIndex": 2,
    "explanation": "label est consommé comme prop ; data-kind est du fallthrough et atterrit sur le p racine unique.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components",
      "props"
    ]
  },
  {
    "id": 920,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu avec view=\"Beta\" où Beta est un nom de composant enregistré sous forme de chaîne ? ``` <script setup> const view = \"Beta\" </script> <template><component :is=\"view\" /></template> ```",
    "options": [
      "Erreur : is doit être un objet",
      "Élément natif <beta>",
      "Rien",
      "Le composant Beta"
    ],
    "correctIndex": 3,
    "explanation": "Les valeurs chaîne résolvent les noms de composants enregistrés/importés ; Beta est trouvé et rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/component-basics.html",
    "topics": [
      "components"
    ]
  },
  {
    "id": 921,
    "type": "practical",
    "question": "Quel texte se rend ? ``` <script setup> const user = { name: \"Ada\" } const suffix = \"!\" </script> <template><p>{{ user.name }}{{ suffix }}</p></template> ```",
    "options": [
      "Ada!",
      "{{ user.name }}{{ suffix }} littéral",
      "user.name!",
      "Undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les moustaches évaluent les expressions dans le scope setup et concatènent les valeurs texte résultantes.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 922,
    "type": "practical",
    "question": "Que le paragraphe affiche-t-il ? ``` <script setup> const msg = \"<i>x</i>\" </script> <template><p>{{ msg }}</p></template> ```",
    "options": [
      "x en italique",
      "<i>x</i> littéral comme texte",
      "Vide",
      "Erreur de script"
    ],
    "correctIndex": 1,
    "explanation": "L'interpolation insère du contenu texte, donc les caractères de balisage sont échappés plutôt qu'analysés comme HTML.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 923,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> const ok = false </script> <template><p v-html=\"ok ? '<b>Y</b>' : 'N'\"></p></template> ```",
    "options": [
      "Y en gras",
      "Paragraphe vide",
      "N comme texte analysé en HTML",
      "ok littéral"
    ],
    "correctIndex": 2,
    "explanation": "Le ternaire donne N, et v-html l'insère comme HTML, affichant ici un simple N.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 924,
    "type": "practical",
    "question": "Quel est le href de l'ancre ? ``` <script setup> const path = \"/home\" </script> <template><a :href=\"path\">Home</a></template> ```",
    "options": [
      "Attribut littéral \":href\"",
      "Texte path",
      "Vide",
      "/home lié depuis path"
    ],
    "correctIndex": 3,
    "explanation": "Le raccourci deux-points lie l'attribut href à la valeur évaluée de path.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "directives"
    ]
  },
  {
    "id": 925,
    "type": "practical",
    "question": "Quel texte s'affiche ? ``` <script setup> const missing = null </script> <template><p>A{{ missing }}B</p></template> ```",
    "options": [
      "AB (null se rend vide)",
      "AnullB",
      "AundefinedB",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Une interpolation nullish se normalise en texte vide, ne laissant que les A et B statiques.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 926,
    "type": "practical",
    "question": "Que montre le libellé du bouton après que le clic passe n à 1 ? ``` <script setup> import { ref } from \"vue\" const n = ref(0) </script> <template><button @click=\"n++\">{{ n + 1 }}</button></template> ```",
    "options": [
      "1",
      "2 (l'expression se ré-évalue avec le nouveau n)",
      "n + 1 littéral",
      "0"
    ],
    "correctIndex": 1,
    "explanation": "L'interpolation est l'expression réactive n+1, donc après l'incrément elle affiche 2.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates",
      "ref"
    ]
  },
  {
    "id": 927,
    "type": "practical",
    "question": "Quel template est valide pour montrer un attribut title dynamique ? ``` <script setup> const t = \"Help\" </script> <template><span title=\"{{ t }}\">?</span></template> ```",
    "options": [
      "Il fonctionne tel quel",
      "Il rend {{ t }} plus t",
      "Invalide : les moustaches ne peuvent pas être utilisées dans les attributs ; utilisez :title=\"t\"",
      "Uniquement avec v-bind:all"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs d'attributs exigent la syntaxe de liaison ; une moustache dans title= n'est pas interpolée.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 928,
    "type": "practical",
    "question": "Quel texte se rend ? ``` <script setup> const greet = (who) => \"Hi \" + who </script> <template><p>{{ greet(\"Sam\") }}</p></template> ```",
    "options": [
      "Vide",
      "greet(\"Sam\") littéral",
      "Source de la fonction",
      "Hi Sam"
    ],
    "correctIndex": 3,
    "explanation": "Les expressions de template peuvent appeler des fonctions setup avec des arguments littéraux.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 929,
    "type": "practical",
    "question": "Que se passe-t-il au rendu ? ``` <template><p>{{ user.profile.name }}</p></template> ``` avec user = {}",
    "options": [
      "Lève TypeError reading name of undefined",
      "Rend vide en sécurité",
      "Rend \"undefined\"",
      "Vue fait un optional-chaining automatique"
    ],
    "correctIndex": 0,
    "explanation": "Les expressions de template sont du JS simple sans optional chaining implicite, donc accéder à profile de {} lève pendant le rendu.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 930,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche ? ``` <script setup> const items = [\"a\", \"b\"] </script> <template><p>{{ items.join(\"-\") }}</p></template> ```",
    "options": [
      "items.join(\"-\")",
      "a-b",
      "ab",
      "Erreur : méthodes interdites"
    ],
    "correctIndex": 1,
    "explanation": "Les appels de méthodes sur les valeurs setup sont des expressions de template valides et leur valeur retournée est rendue.",
    "docUrl": "https://vuejs.org/guide/essentials/template-syntax.html",
    "topics": [
      "templates"
    ]
  },
  {
    "id": 931,
    "type": "practical",
    "question": "Quels attributs se rendent ? ``` <script setup> const off = false const on = true </script> <template><button :disabled=\"off\" :hidden=\"on\">Go</button></template> ```",
    "options": [
      "disabled=\"false\" hidden=\"true\"",
      "Aucun des deux attributs",
      "hidden present uniquement (disabled omis quand false)",
      "disabled uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les liaisons booléennes sont omises quand elles valent false et présentes quand elles valent true, donc seul hidden apparaît.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 932,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu après le clic ? ``` <script setup> import { ref } from \"vue\" const show = ref(true) </script> <template><p v-if=\"show\">A</p><button @click=\"show = false\">hide</button></template> ```",
    "options": [
      "A reste",
      "A et le bouton tous deux retirés",
      "A masqué avec display:none",
      "A est retiré du DOM"
    ],
    "correctIndex": 3,
    "explanation": "v-if à false détruit l'élément plutôt que de le masquer avec un style.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-if"
    ]
  },
  {
    "id": 933,
    "type": "practical",
    "question": "Quel texte ceci montre-t-il ? ``` <script setup> const n = 3 </script> <template><p v-pre>{{ n }}</p></template> ```",
    "options": [
      "{{ n }} comme texte littéral",
      "3",
      "Vide",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "v-pre saute la compilation du sous-arbre, laissant la moustache comme texte du document.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 934,
    "type": "practical",
    "question": "Scénario : un paragraphe a v-once et n lié =1, puis n passe à 2 via un clic. Que le paragraphe montre-t-il toujours ?",
    "options": [
      "2 mis à jour",
      "1 figé par v-once",
      "Vide",
      "n littéral"
    ],
    "correctIndex": 1,
    "explanation": "v-once rend une fois et saute les mises à jour futures de ce sous-arbre.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "performance"
    ]
  },
  {
    "id": 935,
    "type": "practical",
    "question": "Quelle classe et quel texte se rendent ? ``` <script setup> </script> <template><p :id=\"'main'\">x</p></template> ```",
    "options": [
      "id=\":id\" littéral",
      "Aucun id",
      "id=\"main\"",
      "id=\"{{ 'main' }}\""
    ],
    "correctIndex": 2,
    "explanation": "L'id lié reçoit la chaîne évaluée main.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives"
    ]
  },
  {
    "id": 936,
    "type": "practical",
    "question": "Que l'input montre-t-il initialement avec text=\"hi\" ? ``` <script setup> import { ref } from \"vue\" const text = ref(\"hi\") </script> <template><input v-model=\"text\"></template> ```",
    "options": [
      "Input vide",
      "Placeholder hi uniquement",
      "hi plus littéral",
      "hi depuis le modèle"
    ],
    "correctIndex": 3,
    "explanation": "v-model initialise la valeur de l'input depuis le modèle lié.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "forms"
    ]
  },
  {
    "id": 937,
    "type": "practical",
    "question": "Quelle liste se rend ? ``` <script setup> const list = [10, 20] </script> <template><span v-for=\"n in list\" :key=\"n\">{{ n }}</span></template> ```",
    "options": [
      "1020 comme deux spans 10 et 20",
      "Un span 1020",
      "Rien (exige un ref)",
      "Inverse 20 10"
    ],
    "correctIndex": 0,
    "explanation": "v-for répète le span par élément, rendant chaque nombre dans son propre élément.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "v-for"
    ]
  },
  {
    "id": 938,
    "type": "practical",
    "question": "Quel comportement du handler au clic sur le lien ? ``` <script setup> function go() { flag.value = true } import { ref } from \"vue\" const flag = ref(false) </script> <template><a href=\"/next\" @click.prevent=\"go\">Go</a></template> ```",
    "options": [
      "Navigue uniquement vers /next",
      "Navigation empêchée et flag devient true",
      "Flag reste false",
      "Lien désactivé"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur prevent appelle preventDefault, donc seul l'effet de bord du handler se produit.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "event-handling"
    ]
  },
  {
    "id": 939,
    "type": "practical",
    "question": "Avant le montage, avec le CSS [v-cloak]{display:none}, que voit le visiteur de <p v-cloak>{{ msg }}</p> ?",
    "options": [
      "Le texte brut {{ msg }}",
      "La valeur de msg",
      "Rien (masqué) jusqu'à ce que le montage retire v-cloak",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Le CSS cloak masque le balisage non compilé jusqu'à ce que Vue monte et retire l'attribut.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "lifecycle"
    ]
  },
  {
    "id": 940,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> const html = \"<b>Bold</b>\" </script> <template><p v-text=\"html\">fallback</p></template> ```",
    "options": [
      "Bold en gras HTML",
      "Vide",
      "fallback",
      "<b>Bold</b> comme texte littéral remplaçant fallback"
    ],
    "correctIndex": 3,
    "explanation": "v-text définit textContent, donc le balisage reste littéral et l'enfant fallback est remplacé.",
    "docUrl": "https://vuejs.org/api/built-in-directives.html",
    "topics": [
      "directives",
      "templates"
    ]
  },
  {
    "id": 941,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { reactive, watchEffect } from \"vue\" const s = reactive({ a: 1, b: 2 }) watchEffect(() => console.log(s.a)) s.b = 99 </script> ```",
    "options": [
      "1 uniquement (b n'a jamais été lu)",
      "1 puis 99",
      "99 uniquement",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "watchEffect a uniquement suivi les lectures de s.a ; changer le s.b non lu ne ré-exécute pas l'effet.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 942,
    "type": "practical",
    "question": "Que le template montre-t-il finalement ? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const raw = toRaw(s) raw.n = 5 console.log(s.n) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "1 obsolète car raw contourne le proxy",
      "5 car raw est le même objet sous-jacent",
      "Erreur en mutant raw",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "toRaw retourne la cible sous-jacente, donc raw.n=5 écrit le même objet que lit le proxy.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 943,
    "type": "practical",
    "question": "Scénario :\n\n```\nstate = reactive({user:{name:\"A\"}});\n```\n\nun computed lit state.user.name. Le code fait state.user = {name:\"B\"}. Qu'est-ce qui se rend ?",
    "options": [
      "A (cache obsolète)",
      "Erreur",
      "B (le remplacement notifie les lecteurs de user)",
      "Vide"
    ],
    "correctIndex": 2,
    "explanation": "Assigner un nouvel objet imbriqué via le proxy notifie les dépendants de user, donc computed re-dérive B.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "computed"
    ]
  },
  {
    "id": 944,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { reactive, toRaw, watchEffect } from \"vue\" const s = reactive({ n: 1 }) watchEffect(() => console.log(toRaw(s).n)) s.n = 2 </script> ```",
    "options": [
      "1 puis 2",
      "1 puis 1 (ré-exécution mais même lecture brute)",
      "2 uniquement",
      "1 uniquement (la lecture brute contourne le suivi du proxy, donc aucune ré-exécution)"
    ],
    "correctIndex": 3,
    "explanation": "toRaw retourne la cible simple, donc lire via elle n'enregistre aucune dépendance ; changer s.n ne ré-exécute pas cet effet.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 945,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { reactive, markRaw } from \"vue\" const lib = markRaw({ n: 1 }) const s = reactive({ lib }) </script> <template><p>{{ s.lib.n }}</p></template> ``` après s.lib.n = 2 hors logique de template",
    "options": [
      "La valeur est 2 à la lecture, mais lib lui-même n'a jamais été proxifié",
      "Toujours suivi réactivement en profondeur",
      "Erreur en marquant raw",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "markRaw empêche la conversion en proxy ; l'objet simple contient toujours les mutations, elles ne sont simplement pas suivies.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "performance"
    ]
  },
  {
    "id": 946,
    "type": "practical",
    "question": "Scénario : un effet lit Object.keys(state) où state=reactive({a:1}). Puis state.b=2 est ajouté. Que se passe-t-il ?",
    "options": [
      "Aucune ré-exécution (keys mis en cache)",
      "L'effet se ré-exécute car les dépendants d'itération sont notifiés à l'ajout",
      "Erreur à l'ajout de clé",
      "Keys retourne un tableau figé"
    ],
    "correctIndex": 1,
    "explanation": "L'itération s'abonne à l'ensemble des clés, et ajouter une propriété notifie les effets d'itération.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 947,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) </script> <template><p>{{ s.n }}</p></template> ``` puis s.n++ dans un handler de clic",
    "options": [
      "s.n littéral",
      "1 (lecture template obsolète)",
      "2",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "L'effet de template a suivi s.n via le proxy, donc l'incrément re-rend avec 2.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 948,
    "type": "practical",
    "question": "Quelle valeur se trouve dans la variable simple déstructurée après un changement d'état computed ? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ n: 1 }) const { n } = s s.n = 9 </script> ``` (n est un const simple)",
    "options": [
      "9",
      "undefined",
      "Erreur en mettant à jour const",
      "1 (instantané déstructuré)"
    ],
    "correctIndex": 3,
    "explanation": "La déstructuration copie la valeur primitive ; des écritures ultérieures du proxy ne coulent pas dans la variable simple détachée.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 949,
    "type": "practical",
    "question": "Que se journalise-t-il initialement et après changement ? ``` <script setup> import { ref, watchEffect } from \"vue\" const flag = ref(true) const a = ref(\"A\") const b = ref(\"B\") watchEffect(() => console.log(flag.value ? a.value : b.value)) </script> ``` lorsque flag passe à false",
    "options": [
      "A, puis B ; ultérieurement un changement de a seul ne re-déclenche plus",
      "A, puis A pour toujours",
      "B d'abord",
      "Rien au basculement"
    ],
    "correctIndex": 0,
    "explanation": "Le suivi conditionnel change de dépendances : après flag=false l'effet lit b, pas a.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity",
      "watchEffect"
    ]
  },
  {
    "id": 950,
    "type": "practical",
    "question": "Scénario : un effectScope.run() crée watchEffect A hors de tout composant, un autre scope crée B. Arrêt du scope A uniquement : que s'exécute-t-il encore lorsque le ref partagé change ?",
    "options": [
      "A et B tous deux",
      "B uniquement (A était dans le scope arrêté)",
      "Aucun des deux",
      "A uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les scopes disposent des effets collectés dans leur propre run(), donc arrêter A laisse actifs les effets du scope B.",
    "docUrl": "https://vuejs.org/guide/essentials/reactivity-fundamentals.html",
    "topics": [
      "reactivity"
    ]
  },
  {
    "id": 951,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { ref, isRef } from \"vue\" const n = ref(0) console.log(isRef(n), isRef(0)) </script> ```",
    "options": [
      "true true",
      "false false",
      "true false",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "isRef distingue les conteneurs ref des valeurs simples.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 952,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après l'assignation de la même valeur ? ``` <script setup> import { ref, watchEffect } from \"vue\" const n = ref(1) let runs = 0 watchEffect(() => { runs++; n.value }) n.value = 1 </script> <template><p>{{ runs }}</p></template> ```",
    "options": [
      "Erreur",
      "2",
      "0",
      "1 (aucune ré-exécution sur une assignation égale selon Object.is)"
    ],
    "correctIndex": 3,
    "explanation": "Les refs suppriment la notification lorsque la nouvelle primitive est égale à l'ancienne, donc l'effet ne se ré-exécute pas.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactivity"
    ]
  },
  {
    "id": 953,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { reactive, ref } from \"vue\" const inner = ref(5) const s = reactive({ inner }) </script> <template><p>{{ s.inner }}</p></template> ``` puis inner.value = 6",
    "options": [
      "6 (ref imbriqué déballé dans les lectures réactives)",
      "5 obsolète",
      "[object Object]",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "L'accès aux propriétés réactives déballe les refs imbriqués, et mettre à jour le ref met à jour la lecture déballée.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "reactive"
    ]
  },
  {
    "id": 954,
    "type": "practical",
    "question": "Que vaut s.value.n après mutation ? cas shallow : ``` <script setup> import { shallowRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 4 console.log(s.value.n) </script> ```",
    "options": [
      "Erreur",
      "4 comme mutation simple (aucun trigger requis pour cette lecture)",
      "1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "L'objet imbriqué est stocké tel quel ; des lectures directes voient la mutation même si les dépendants n'ont pas été notifiés.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "performance"
    ]
  },
  {
    "id": 955,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après push ? ``` <script setup> import { ref } from \"vue\" const list = ref([\"a\"]) </script> <template><span v-for=\"x in list\" :key=\"x\">{{ x }}</span></template> ``` puis list.value.push(\"b\")",
    "options": [
      "a uniquement",
      "b uniquement",
      "a et b (le tableau ref profond notifie)",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Un ref profond enveloppe le tableau, donc push notifie les dépendants d'itération et la nouvelle ligne se rend.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "v-for"
    ]
  },
  {
    "id": 956,
    "type": "practical",
    "question": "Que donne unref ? ``` <script setup> import { ref, unref } from \"vue\" const r = ref(8) console.log(unref(r), unref(3)) </script> ```",
    "options": [
      "objet ref et 3",
      "Erreur",
      "8 et undefined",
      "8 et 3"
    ],
    "correctIndex": 3,
    "explanation": "unref retourne .value pour les refs et la valeur elle-même sinon.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 957,
    "type": "practical",
    "question": "Scénario : une fonction stocke un callback dans un ref sans l'appeler.\n\n```\nconst cb = ref(() => hits++);\n```\n\nun bouton de template appelle cb() au clic. Après le clic, hits ?",
    "options": [
      "hits incrémenté lorsqu'appelé explicitement",
      "Erreur de syntaxe en stockant une fonction",
      "cb auto-appelé à la création",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "ref stocke les valeurs fonction comme des données ; seul un appel explicite les invoque.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 958,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { ref } from \"vue\" const holder = ref([{ label: \"x\" }]) </script> <template><p>{{ holder[0].label }}</p></template> ``` puis holder.value[0].label = \"y\"",
    "options": [
      "x obsolète",
      "y (le template déballe automatiquement holder et l'objet profond est réactif)",
      "Erreur",
      "holder littéral"
    ],
    "correctIndex": 1,
    "explanation": "Le template déballe holder vers sa valeur proxy réactive profonde, donc des écritures imbriquées de label mettent à jour le rendu.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 959,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { ref, triggerRef } from \"vue\" const s = ref({ n: 1 }) let seen = 0 import { watchEffect } from \"vue\" watchEffect(() => { seen = s.value.n }) s.value.n = 2 triggerRef(s) console.log(seen) </script> ```",
    "options": [
      "1 (triggerRef toujours requis)",
      "Erreur shallow uniquement",
      "2 après que triggerRef force la notification",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef notifie manuellement les dépendants (conçu pour les cas shallow), donc l'effet relit n comme 2 ici.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref"
    ]
  },
  {
    "id": 960,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { ref } from \"vue\" const plain = { count: ref(3) } </script> <template><p>{{ plain.count }}</p></template> ```",
    "options": [
      "3 déballé automatiquement",
      "Erreur",
      "plain.count littéral",
      "Objet ref stringifié comme [object Object]"
    ],
    "correctIndex": 3,
    "explanation": "Les refs dans des objets simples non réactifs ne sont pas déballés par les templates, contrairement aux refs de premier niveau/imbriqués réactifs.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "ref",
      "templates"
    ]
  },
  {
    "id": 961,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ user: { name: \"Ada\" } }) </script> <template><p>{{ s.user.name }}</p></template> ``` puis s.user.name = \"Bo\"",
    "options": [
      "Bo (lecture du proxy imbriqué suivie)",
      "Ada obsolète",
      "Erreur",
      "s.user.name littéral"
    ],
    "correctIndex": 0,
    "explanation": "Accéder à s.user retourne un proxy réactif imbriqué, donc les écritures de name notifient l'effet de template.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 962,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { reactive, isReactive } from \"vue\" const raw = { n: 1 } const p = reactive(raw) console.log(isReactive(p), isReactive(raw), reactive(p) === p) </script> ```",
    "options": [
      "true true false",
      "true false true",
      "false false false",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "isReactive identifie le proxy (pas la cible brute), et ré-envelopper retourne le proxy mis en cache.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 963,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { shallowReactive } from \"vue\" const s = shallowReactive({ nested: { n: 1 }, top: 1 }) </script> <template><p>{{ s.nested.n }}-{{ s.top }}</p></template> ``` puis s.top = 2",
    "options": [
      "Erreur",
      "1-1 obsolète",
      "1-2 (premier niveau suivi)",
      "2-2"
    ],
    "correctIndex": 2,
    "explanation": "shallowReactive suit les propriétés de premier niveau ; changer top re-rend tandis que nested reste simple.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "performance"
    ]
  },
  {
    "id": 964,
    "type": "practical",
    "question": "Scénario : reactive({list:[1]}) rendu avec v-for. Le code fait\n\n```\ns.list.push(2).\n```\n\nQu'est-ce qui se rend ?",
    "options": [
      "1 uniquement",
      "2 uniquement",
      "Erreur (push sur imbriqué)",
      "1 et 2"
    ],
    "correctIndex": 3,
    "explanation": "Un tableau imbriqué accédé via le proxy est réactif, donc push notifie les dépendants length/itération.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 965,
    "type": "practical",
    "question": "Que se passe-t-il ? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ a: 1 }) delete s.a console.log(\"a\" in s) </script> <template><p>{{ \"a\" in s }}</p></template> ```",
    "options": [
      "false (retiré via le trap delete du proxy)",
      "true toujours présent",
      "Erreur à la suppression",
      "undefined uniquement"
    ],
    "correctIndex": 0,
    "explanation": "delete via le proxy déclenche deleteProperty, retirant la clé et notifiant les dépendants.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 966,
    "type": "practical",
    "question": "Quelle valeur une méthode d'instance de classe voit-elle ? ``` <script setup> import { reactive } from \"vue\" class Box { constructor(){ this.n = 1 } inc(){ this.n++ } } const box = reactive(new Box()) box.inc() </script> <template><p>{{ box.n }}</p></template> ```",
    "options": [
      "1 (this non lié)",
      "2 (appelé via le proxy, this est le proxy)",
      "Erreur sur la classe",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Les méthodes invoquées sur le proxy conservent le proxy comme récepteur, donc les écritures this.n sont suivies.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 967,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après l'ajout d'une clé qu'un v-for sur Object.entries lit ? Le template montre le nombre d'entrées.\n\n```\ns = reactive({a:1}); s.b = 2\n```",
    "options": [
      "Le compte reste à 1",
      "Erreur à l'ajout d'une clé réactive",
      "Le compte devient 2 (dépendants d'itération notifiés à l'ajout)",
      "Vide"
    ],
    "correctIndex": 2,
    "explanation": "Les effets d'itération s'abonnent à l'ensemble des clés, donc des ajouts les ré-exécutent.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "v-for"
    ]
  },
  {
    "id": 968,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { reactive } from \"vue\" const p = reactive(0) console.log(typeof p, p) </script> ```",
    "options": [
      "number 0 comme ref-like",
      "Objet Ref",
      "Erreur toujours levée en prod",
      "0 retourné/averti comme non-objet non proxifiable utilement"
    ],
    "correctIndex": 3,
    "explanation": "reactive exige une cible objet ; les primitives ne sont pas proxifiées, donc reactive(0) est une erreur de modélisation — utilisez ref pour les primitives.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive",
      "ref"
    ]
  },
  {
    "id": 969,
    "type": "practical",
    "question": "Scénario :\n\n```\ns = reactive({ nested: { n: 1 } }); const copy = {...s}; copy.nested.n = 9.\n```\n\nQue lit s.nested.n ?",
    "options": [
      "9 car spread partage l'objet imbriqué, tandis que les emplacements de premier niveau sont détachés",
      "1 (objet imbriqué cloné par spread)",
      "Erreur",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Spread copie uniquement les emplacements de premier niveau ; l'objet imbriqué est partagé par référence, donc muter copy.nested se voit via s, tandis que de nouvelles clés de premier niveau sur la copie sont détachées.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 970,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { reactive } from \"vue\" const s = reactive({ items: [] }) </script> <template><p>{{ s.items.length }}</p></template> ``` puis s.items = [1,2,3]",
    "options": [
      "0 obsolète",
      "3 (le remplacement via le proxy notifie les lecteurs de length)",
      "Erreur",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Remplacer la propriété items notifie les effets qui ont lu s.items, donc length se re-rend comme 3.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "reactive"
    ]
  },
  {
    "id": 971,
    "type": "practical",
    "question": "Combien de fois le getter s'exécute-t-il ? ``` <script setup> import { ref, computed } from \"vue\" let calls = 0 const n = ref(2) const d = computed(() => { calls++; return n.value * 2 }) console.log(d.value, d.value, calls) </script> ```",
    "options": [
      "2 (une fois par lecture)",
      "0 paresseux pour toujours",
      "1 (mis en cache entre les lectures)",
      "3"
    ],
    "correctIndex": 2,
    "explanation": "Computed s'évalue paresseusement une fois, puis sert la valeur mise en cache jusqu'à ce qu'une dépendance change.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 972,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { ref, computed } from \"vue\" const flag = ref(true) const a = ref(1) const b = ref(100) const pick = computed(() => flag.value ? a.value : b.value) </script> <template><p>{{ pick }}</p></template> ``` puis flag=false",
    "options": [
      "1",
      "Erreur",
      "101",
      "100 (le changement de branche re-dérive)"
    ],
    "correctIndex": 3,
    "explanation": "Basculer flag invalide pick, et la nouvelle branche lit b.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 973,
    "type": "practical",
    "question": "Scénario : computed readonly\n\n```\nfull = computed(()=>first+\" \"+last).\n```\n\nLe code assigne full.value=\"X\". En dev, que devient first ?",
    "options": [
      "Avertissement, first inchangé",
      "first devient X",
      "Le setter de full écrit last",
      "Erreur levée en prod"
    ],
    "correctIndex": 0,
    "explanation": "Un computed getter uniquement n'a pas de setter ; l'assignation avertit en dev et n'écrit pas les sources.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 974,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après l'assignation d'un computed inscriptible ? ``` <script setup> import { ref, computed } from \"vue\" const cents = ref(100) const dollars = computed({ get: () => cents.value / 100, set: v => cents.value = v * 100 }) dollars.value = 3 </script> <template><p>{{ cents }}</p></template> ```",
    "options": [
      "100",
      "300 (le setter reconvertit en cents)",
      "3",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le set d'un computed inscriptible convertit les dollars assignés en cents sources.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 975,
    "type": "practical",
    "question": "Qu'est-ce qui est rendu ? ``` <script setup> import { ref, computed } from \"vue\" const n = ref(1) const d = computed(() => ({ v: n.value })) console.log(d.value === d.value) </script> <template><p>{{ d.v }}</p></template> ```",
    "options": [
      "false nouvel objet à chaque lecture",
      "Erreur en retournant un objet",
      "true même objet mis en cache jusqu'à invalidation",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Un computed mis en cache retourne la référence d'objet identique lors de lectures répétées sans changement de dépendances.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 976,
    "type": "practical",
    "question": "Scénario : un template appelle expensiveMethod() versus un label computed. Le parent se re-rend avec un changement de prop sans rapport. Que deviennent les appels de méthode ?",
    "options": [
      "Méthode mise en cache comme computed",
      "Les deux sautés",
      "Computed se ré-exécute aussi à chaque rendu",
      "La méthode se ré-exécute à chaque rendu"
    ],
    "correctIndex": 3,
    "explanation": "Les méthodes s'exécutent par rendu ; computed ne re-dérive que lorsque ses dépendances suivies changent.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "performance"
    ]
  },
  {
    "id": 977,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { ref, computed } from \"vue\" const base = ref(2) const doubled = computed(() => base.value * 2) const plusOne = computed(() => doubled.value + 1) </script> <template><p>{{ plusOne }}</p></template> ``` puis base=10",
    "options": [
      "21 (l'invalidation se propage dans la chaîne)",
      "5",
      "20",
      "Erreur de chaîne"
    ],
    "correctIndex": 0,
    "explanation": "Le computed dépendant recalcule depuis la valeur doubled nouvellement invalidée : 21.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed"
    ]
  },
  {
    "id": 978,
    "type": "practical",
    "question": "Qu'est-ce qui s'affiche lorsque un ref sans rapport change mais pas les dépendances du computed ? ``` <script setup> import { ref, computed } from \"vue\" const shown = ref(\"S\") const other = ref(0) const label = computed(() => shown.value) </script> <template><p>{{ label }} {{ other }}</p></template> ```",
    "options": [
      "Tout le paragraphe figé",
      "Le template re-rend other, label reste mis en cache à S",
      "label devient other",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Des changements sans rapport re-rendent les nœuds texte lisant other, mais le getter de label n'est pas ré-exécuté.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 979,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? Cas de branche conditionnelle : flag true lit a=1 ; bascule à false dont la branche lit b=2 ; puis change a à 99 alors que flag est false. pick ?",
    "options": [
      "99 (dépendance obsolète toujours suivie)",
      "1",
      "2 (a n'est plus une dépendance)",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Après le basculement de branche, les dépendances sont recollectées ; a n'est pas lu donc son changement n'invalide pas pick.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "reactivity"
    ]
  },
  {
    "id": 980,
    "type": "practical",
    "question": "Scénario : un total computed utilisé pour l'affichage du panier devrait être pur. Le getter appelle aussi saveToServer(total). Pourquoi est-ce faux ?",
    "options": [
      "Pattern acceptable",
      "Le serveur doit être dans watch uniquement",
      "Computed ne peut pas lire de refs",
      "Les effets de bord dans les getters se ré-exécutent de façon imprévisible et appartiennent aux watchers/actions"
    ],
    "correctIndex": 3,
    "explanation": "Les getters doivent être des dérivations pures ; les effets de bord de persistance appartiennent aux watchers ou actions explicites.",
    "docUrl": "https://vuejs.org/guide/essentials/computed.html",
    "topics": [
      "computed",
      "watchers"
    ]
  },
  {
    "id": 981,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { ref, watch } from \"vue\" const a = ref(1) const b = ref(2) watch([a, b], (now, before) => console.log(now.join(\",\"), before.join(\",\"))) a.value = 5 </script> ```",
    "options": [
      "5,2 1,2",
      "5 1",
      "Rien (source tableau non prise en charge)",
      "2 5"
    ],
    "correctIndex": 0,
    "explanation": "Un watch multi-source livre des tableaux new/old alignés dans l'ordre des sources.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 982,
    "type": "practical",
    "question": "Scénario :\n\n```\nwatch(n, (v) => { if (v >= 2) stop(); }, ...)\n```\n\navec stop référençant son propre handle après assignation, pattern gardé. Après que n atteint 2 puis ultérieurement 3, nombre d'invocations du callback pour 3 ?",
    "options": [
      "S'exécute encore pour 3",
      "Ne s'exécute pas (le watcher s'est arrêté lui-même à 2)",
      "Lève en référençant stop",
      "S'exécute deux fois par changement"
    ],
    "correctIndex": 1,
    "explanation": "Un watcher peut s'arrêter lui-même via son handle une fois une condition remplie ; les changements ultérieurs n'invoquent plus le callback.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 983,
    "type": "practical",
    "question": "Que se journalise-t-il avec un flush post lisant le DOM ? ``` <script setup> import { ref, watch } from \"vue\" const msg = ref(\"a\") const el = ref(null) watch(msg, async () => { await Promise.resolve(); console.log(el.value.textContent) }, { flush: \"post\" }) msg.value = \"b\" </script> <template><p ref=\"el\">{{ msg }}</p></template> ```",
    "options": [
      "a obsolète",
      "Vide",
      "b (le flush post s'exécute après le patch DOM)",
      "Erreur pas de el"
    ],
    "correctIndex": 2,
    "explanation": "Les watchers post-flush s'exécutent après le rendu, donc le paragraphe montre déjà b.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "nextTick"
    ]
  },
  {
    "id": 984,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { reactive, watch } from \"vue\" const s = reactive({ count: 1, other: 0 }) watch(() => s.count, v => console.log(\"count\", v)) s.other = 5 s.count = 2 </script> ```",
    "options": [
      "count journalisé deux fois",
      "Rien",
      "other 5",
      "count 2 une seule fois"
    ],
    "correctIndex": 3,
    "explanation": "Une source getter suit uniquement les lectures de count, donc des mutations de other ne la déclenchent pas.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 985,
    "type": "practical",
    "question": "Scénario : un composable stocke\n\n```\nstop = watch(query, fetchResults)\n```\n\ndans setup et appelle stop() dans onUnmounted. Après le démontage, query change dans un ref parent survivant. Que devient fetchResults ?",
    "options": [
      "Il s'exécute une fois de plus",
      "Il ne s'exécute plus jamais (watcher arrêté au cleanup du démontage)",
      "Il lève une erreur",
      "Il ne s'exécute que côté serveur"
    ],
    "correctIndex": 0,
    "explanation": "Appeler le handle stop stocké détache le watcher ; associé à onUnmounted, il empêche les récupérations depuis des instances de composants mortes.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "lifecycle"
    ]
  },
  {
    "id": 986,
    "type": "practical",
    "question": "Scénario :\n\n```\nwatch(state.obj, cb, {deep:true});\n```\n\ncb reçoit new et old. Le code compare new===old. Résultat ?",
    "options": [
      "false instantané cloné",
      "true même référence d'objet muté",
      "old est undefined la première fois toujours",
      "Erreur deep"
    ],
    "correctIndex": 1,
    "explanation": "Un watch profond observe la mutation sur place d'un seul objet, donc les deux arguments sont la même référence.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactive"
    ]
  },
  {
    "id": 987,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { ref, watch } from \"vue\" const n = ref(0) watch(n, v => console.log(v), { flush: \"sync\" }) n.value = 1 n.value = 2 </script> ```",
    "options": [
      "2 uniquement (fusionné)",
      "Rien",
      "1 puis 2 (le flush sync livre chaque valeur intermédiaire)",
      "Erreur : sync invalide pour watch"
    ],
    "correctIndex": 2,
    "explanation": "flush:\"sync\" invoque le watcher immédiatement à chaque écriture, contrairement au flush mis en file par défaut qui fusionne les changements du même tick.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 988,
    "type": "practical",
    "question": "Scénario : le callback d'un watcher écrit sa propre source n++ à chaque exécution sans garde. Que se passe-t-il ?",
    "options": [
      "S'exécute une fois en sécurité",
      "S'arrête à la première écriture",
      "Vue déduplique pour toujours",
      "Se re-déclenche répétitivement (boucle infinie potentielle)"
    ],
    "correctIndex": 3,
    "explanation": "Écrire la source surveillée dans son callback replanifie le watcher, bouclant sans garde.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers",
      "reactivity"
    ]
  },
  {
    "id": 989,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { ref, watch } from \"vue\" const q = ref(\"\") watch(q, v => console.log(\"search:\" + v)) q.value = \"a\" q.value = \"ab\" </script> ```",
    "options": [
      "search:ab uniquement (le job mis en file fusionne les sets du même tick vers la dernière valeur)",
      "search:a uniquement",
      "search:a puis search:ab",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "Le flush async par défaut met un job de watcher en file par tick, donc des sets synchrones a puis ab livrent uniquement la dernière (ab) ; flush:\"sync\" livrerait les deux.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 990,
    "type": "practical",
    "question": "Que se journalise-t-il avec immediate ? ``` <script setup> import { ref, watch } from \"vue\" const n = ref(4) watch(n, (now, before) => console.log(now, before), { immediate: true }) </script> ```",
    "options": [
      "Rien jusqu'au changement",
      "4 undefined tout de suite",
      "4 0",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "immediate invoque le callback tout de suite avec la valeur courante et undefined comme précédente.",
    "docUrl": "https://vuejs.org/guide/essentials/watchers.html",
    "topics": [
      "watchers"
    ]
  },
  {
    "id": 991,
    "type": "practical",
    "question": "Quel est l'ordre des hooks journalisés au montage ? ``` <script setup> import { onBeforeMount, onMounted } from \"vue\" onBeforeMount(() => console.log(\"before\")) onMounted(() => console.log(\"mounted\")) </script> <template><p>x</p></template> ```",
    "options": [
      "mounted, before",
      "Uniquement mounted",
      "before, mounted",
      "before deux fois"
    ],
    "correctIndex": 2,
    "explanation": "onBeforeMount précède l'insertion DOM et onMounted la suit.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 992,
    "type": "practical",
    "question": "Scénario : parent et enfant journalisent tous deux onMounted. Ordre de montage initial ?",
    "options": [
      "Parent puis enfant",
      "Uniquement le parent (racine)",
      "Aléatoire",
      "Enfant puis parent"
    ],
    "correctIndex": 3,
    "explanation": "Les enfants finissent de se monter avant que le hook mounted du parent ne s'exécute.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "components"
    ]
  },
  {
    "id": 993,
    "type": "practical",
    "question": "Que se journalise-t-il lorsque show passe true->false (composant avec les deux hooks) ? ``` onBeforeUnmount logs \"before\", onUnmounted logs \"after\" ```",
    "options": [
      "before puis after",
      "after puis before",
      "Uniquement before",
      "Uniquement after"
    ],
    "correctIndex": 0,
    "explanation": "Le démontage reflète le setup : beforeUnmount pendant que le DOM reste, onUnmounted après le retrait.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 994,
    "type": "practical",
    "question": "Scénario : un composable useTimer() appelé en haut de setup enregistre onMounted/onUnmounted. Le composant se démonte. Les minuteurs sont-ils nettoyés ?",
    "options": [
      "Non, les hooks de composable sont ignorés",
      "Oui, les hooks de même instance nettoient",
      "Uniquement s'ils sont retournés",
      "Erreur en appelant des hooks dans un composable"
    ],
    "correctIndex": 1,
    "explanation": "Les hooks enregistrés de façon synchrone dans setup se lient à l'instance appelante et exécutent son nettoyage.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 995,
    "type": "practical",
    "question": "Que peut lire un el ref dans setup versus onMounted ? ``` const el = ref(null) console.log(el.value) onMounted(() => console.log(el.value?.tagName)) ``` template <p ref=\"el\">",
    "options": [
      "setup : élément P, mounted : null",
      "Les deux P",
      "setup : null, mounted : P",
      "Les deux null"
    ],
    "correctIndex": 2,
    "explanation": "Les refs sont null avant le premier rendu et peuplés au moment de mounted.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ref"
    ]
  },
  {
    "id": 996,
    "type": "practical",
    "question": "Scénario : un handler de clic (après setup) appelle\n\n```\nonMounted(() => log).\n```\n\nQue se passe-t-il au montage ultérieur ?",
    "options": [
      "S'enregistre normalement",
      "S'enregistre sur le parent",
      "Lève toujours une erreur",
      "Ne fait rien/avertit : aucune instance active pendant le handler"
    ],
    "correctIndex": 3,
    "explanation": "L'enregistrement de cycle de vie exige une instance setup active ; des appels tardifs depuis des handlers ne peuvent pas s'attacher.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "composables"
    ]
  },
  {
    "id": 997,
    "type": "practical",
    "question": "Quel ordre se journalise-t-il à la mise à jour ? ``` onBeforeUpdate log \"before\", onUpdated log \"after\" ``` lorsque l'état change et que le DOM patche",
    "options": [
      "before, after",
      "after, before",
      "Uniquement after",
      "before deux fois"
    ],
    "correctIndex": 0,
    "explanation": "beforeUpdate s'exécute avant patch et updated après patch.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 998,
    "type": "practical",
    "question": "Scénario : un enfant lève une erreur dans setup, l'errorCaptured du parent journalise et retourne false, le grand-parent journaliserait. Que s'imprime-t-il ?",
    "options": [
      "parent et grand-parent",
      "parent uniquement (false arrête la propagation)",
      "grand-parent uniquement",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Retourner false depuis errorCaptured arrête la propagation vers le haut après la gestion.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle"
    ]
  },
  {
    "id": 999,
    "type": "practical",
    "question": "Qu'est-ce qui se rend/se journalise pour la première apparition d'un enfant KeepAlive ? ``` onMounted log \"m\", onActivated log \"a\" ```",
    "options": [
      "a puis m",
      "Uniquement a",
      "m puis a",
      "Uniquement m"
    ],
    "correctIndex": 2,
    "explanation": "La première activation suit le montage : mounted d'abord, puis activated.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "keep-alive"
    ]
  },
  {
    "id": 1000,
    "type": "practical",
    "question": "Scénario : setup d'un composant SSR lit window.innerWidth directement. Au rendu serveur ?",
    "options": [
      "Fonctionne bien",
      "L'hydratation corrige automatiquement",
      "Retourne 0 silencieusement dans tous les cas",
      "ReferenceError/avertissement : window undefined côté serveur ; gardez avec un check client/onMounted"
    ],
    "correctIndex": 3,
    "explanation": "Les globaux du navigateur n'existent pas pendant le setup serveur, donc un accès non gardé plante le SSR.",
    "docUrl": "https://vuejs.org/guide/essentials/lifecycle.html",
    "topics": [
      "lifecycle",
      "ssr"
    ]
  },
  {
    "id": 1001,
    "type": "practical",
    "question": "Que rend Child ? ``` <Child count=\"5\" /> ``` Child : defineProps({count: Number}), template {{ count }}:{{ typeof count }}",
    "options": [
      "5:string (attribut statique)",
      "5:number",
      "Erreur le mismatch de type bloque le rendu",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les attributs statiques sont des chaînes ; les props numériques exigent une liaison :count=\"5\" pour conserver le type nombre.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1002,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <Child :count=\"5\" /> ``` Child count Number template {{ count + 1 }}",
    "options": [
      "51 concaténation de chaînes",
      "6 addition numérique",
      "Erreur",
      "5 littéral"
    ],
    "correctIndex": 1,
    "explanation": "L'expression liée passe un vrai nombre, donc l'arithmétique fonctionne numériquement.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1003,
    "type": "practical",
    "question": "Scénario : Child définit items default: () => []. Deux instances poussent localement (mauvaise pratique mise à part), partagent-elles le tableau ?",
    "options": [
      "Oui défaut littéral partagé",
      "La fabrique s'exécute une fois globalement",
      "Non, la fabrique donne à chaque instance son propre tableau",
      "Erreur pour un défaut tableau"
    ],
    "correctIndex": 2,
    "explanation": "Les défauts fabrique s'exécutent par instance, empêchant des défauts mutables partagés entre enfants.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1004,
    "type": "practical",
    "question": "Que se passe-t-il en dev ? Child validateur age v>=0, le parent passe\n\n```\n:age=\"-1\".\n```\n\nRendu ?",
    "options": [
      "Lève et démonte",
      "Valeur du parent rejetée silencieusement vers undefined",
      "Contrainte à 0",
      "Avertissement console, rend toujours -1"
    ],
    "correctIndex": 3,
    "explanation": "Les validateurs avertissent en développement mais ne contraignent ni ne bloquent le rendu.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1005,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <Child max-count=\"3\" /> ``` Child définit maxCount Number, template {{ maxCount }} typeof",
    "options": [
      "3 chaîne dû au kebab+statique",
      "Undefined mismatch camel",
      "3 nombre analysé automatiquement",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "kebab se mappe vers la prop camelCase, mais la valeur statique reste une chaîne malgré la déclaration Number.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1006,
    "type": "practical",
    "question": "Scénario : composant avec inheritAttrs:false racine\n\n```\n<section><slot/></section>,\n```\n\nle parent passe class=\"panel\" et data-x=\"1\". Où les attrs atterrissent-ils ?",
    "options": [
      "Sur section automatiquement",
      "Nulle part statiquement ; disponibles comme $attrs pour liaison manuelle par le composant",
      "Sur body",
      "Abandonnés avec avertissement toujours"
    ],
    "correctIndex": 1,
    "explanation": "Désactiver l'héritage expose les attrs via $attrs pour que le composant choisisse leur cible parfois interne.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "components"
    ]
  },
  {
    "id": 1007,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après que le parent change la prop ? Template enfant {{ title }}, ref title du parent \"A\" puis \"B\".",
    "options": [
      "A figé à la création",
      "title.value",
      "B (les props coulent de façon réactive)",
      "Erreur le parent ne peut pas mettre à jour"
    ],
    "correctIndex": 2,
    "explanation": "Les props sont des entrées réactives rafraîchies par le re-rendu du parent avec de nouvelles valeurs.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "reactivity"
    ]
  },
  {
    "id": 1008,
    "type": "practical",
    "question": "Que passe l'objet v-bind ? ``` <Child v-bind=\"{ label: 'Hi', count: 2 }\" /> ``` Child props label/count",
    "options": [
      "Uniquement label (objet ignoré)",
      "Erreur v-bind objet sur composant",
      "count comme chaîne \"2\"",
      "label Hi et count 2 comme props"
    ],
    "correctIndex": 3,
    "explanation": "Le spread d'objet lie chaque clé comme attribut/prop en préservant les types d'expression.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "directives"
    ]
  },
  {
    "id": 1009,
    "type": "practical",
    "question": "Scénario : un enfant tente props.count++ dans sa propre méthode (déstructuration setup classique mise à part). Comportement en dev ?",
    "options": [
      "Avertissement mutation readonly prop, changement local non autoritaire",
      "Le count du parent se met à jour",
      "Persiste silencieusement vers le parent",
      "Lève en prod"
    ],
    "correctIndex": 0,
    "explanation": "Les props sont unidirectionnelles ; l'assignation directe avertit en dev et le parent reste la source de vérité.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props",
      "emits"
    ]
  },
  {
    "id": 1010,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? Title requis manquant : ``` <Child /> ``` Child title String requis, template {{ title ?? \"none\" }}",
    "options": [
      "Erreur dure page blanche",
      "Avertissement dev requis manquant, rend none",
      "Chaîne vide sans avertissement en dev",
      "title littéral"
    ],
    "correctIndex": 1,
    "explanation": "Les props requises avertissent en développement lorsqu'elles sont omises ; le rendu continue avec undefined.",
    "docUrl": "https://vuejs.org/guide/components/props.html",
    "topics": [
      "props"
    ]
  },
  {
    "id": 1011,
    "type": "practical",
    "question": "Quelle charge le parent reçoit-il ? ``` <script setup> const emit = defineEmits([\"save\"]) emit(\"save\", { id: 4, ok: true }) </script> <template><Child @save=\"onSave\" /></template> ```",
    "options": [
      "Undefined",
      "\"save\" chaîne",
      "{ id: 4, ok: true } objet charge",
      "Instance du composant"
    ],
    "correctIndex": 2,
    "explanation": "Les emits déclarés livrent l'objet charge exact au listener du parent.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1012,
    "type": "practical",
    "question": "Scénario : Child émet \"ping\" non déclaré avec 7, le parent écoute @ping sur Child. Dev + comportement ?",
    "options": [
      "Le parent reçoit undefined",
      "Erreur dure aucune livraison",
      "Retombe sur le ping DOM racine",
      "Avertissement emit non déclaré ; le listener reçoit toujours 7"
    ],
    "correctIndex": 3,
    "explanation": "Les emits non déclarés se déclenchent toujours au runtime mais avertissent en développement ; la déclaration affecte fallthrough/documentation.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1013,
    "type": "practical",
    "question": "Que reçoit le handler du parent au clic ? ``` const emit = defineEmits([\"chosen\"]) </script> <template><button @click=\"emit('chosen', 'a')\">A</button></template> ``` parent @chosen=\"picked = $event\"",
    "options": [
      "Chaîne a",
      "MouseEvent",
      "Nom d'événement chosen",
      "Élément bouton cliqué"
    ],
    "correctIndex": 0,
    "explanation": "$event dans un listener de composant est la charge émise, ici la chaîne a.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 1014,
    "type": "practical",
    "question": "Scénario : validateur\n\n```\ndefineEmits({ save: p => typeof p === \"string\" })\n```\n\net emit(\"save\", 42). En dev ?",
    "options": [
      "42 livré silencieusement",
      "Avertissement charge d'emit invalide, toujours livrée",
      "Lève",
      "Contrainte à \"42\""
    ],
    "correctIndex": 1,
    "explanation": "Les validateurs d'emit avertissent en dev pour des charges invalides sans bloquer ni contraindre la livraison.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1015,
    "type": "practical",
    "question": "Que se passe-t-il avec @save.once sur un composant ?",
    "options": [
      "Syntaxe invalide sur les composants",
      "Save émis une fois globalement",
      "Le handler s'exécute uniquement pour le premier emit save",
      "Listener retiré du DOM racine uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les modificateurs d'événement s'appliquent aux listeners de composants, donc .once se désabonne après la première livraison.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "event-handling"
    ]
  },
  {
    "id": 1016,
    "type": "practical",
    "question": "Child déclare emits [\"click\"] mais la racine est <button>. Parent @click=\"n++\" sur Child. Clic sur le bouton enfant : n ?",
    "options": [
      "Incrémente via fallthrough (déclaré donc toujours ?)",
      "Erreur",
      "Natif et emit double-déclenchés tous deux",
      "Le click déclaré est réservé : le listener du parent reçoit l'emit du composant uniquement si l'enfant l'émet ; un clic DOM simple n'émet pas automatiquement"
    ],
    "correctIndex": 3,
    "explanation": "Déclarer click le réserve comme événement de composant ; sans emit explicite, le handler du parent n'est pas déclenché par la sémantique de bullage native d'un événement personnalisé.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 1017,
    "type": "practical",
    "question": "Que émet un enfant defineModel lorsque son modèle est défini à \"New\" ? Le title parent lié démarre à \"Old\".",
    "options": [
      "update:title (nommé) / update:modelValue (par défaut) avec New, le parent se met à jour",
      "Rien ; le parent lit le DOM",
      "Événement natif \"change\"",
      "Contenu de slot"
    ],
    "correctIndex": 0,
    "explanation": "Les écritures de modèle émettent des événements update que le parent applique à sa variable liée.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "v-model"
    ]
  },
  {
    "id": 1018,
    "type": "practical",
    "question": "Scénario : une méthode de composant Options appelle\n\n```\nthis.$emit(\"close\").\n```\n\nLe parent @close définit open=false. À l'appel, open ?",
    "options": [
      "Reste true",
      "false (événement personnalisé reçu directement, aucun bullage requis)",
      "Clic DOM déclenché",
      "Erreur $emit manquant"
    ],
    "correctIndex": 1,
    "explanation": "$emit livre directement au listener du composant parent.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "options-api"
    ]
  },
  {
    "id": 1019,
    "type": "practical",
    "question": "Quelle liste de charges le parent collecte-t-il après deux emits save(1), save(2) avec handler push($event) ?",
    "options": [
      "[1]",
      "2 uniquement",
      "[1, 2]",
      "Erreur deuxième emit ignoré"
    ],
    "correctIndex": 2,
    "explanation": "Chaque emit invoque le listener avec sa charge ; le handler accumule les deux.",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits"
    ]
  },
  {
    "id": 1020,
    "type": "practical",
    "question": "Scénario : click non déclaré sur un enfant multi-root. Handler @click du parent. Comportement ?",
    "options": [
      "Devient prop click",
      "Réservé automatiquement",
      "Abandonné entièrement",
      "Retombe sur toutes les racines comme les autres attrs (peut se déclencher par clic de racine)"
    ],
    "correctIndex": 3,
    "explanation": "Les listeners non déclarés sont des attrs de fallthrough ; sur les enfants multi-root ils héritent vers les racines (même réserve que les autres fallthrough).",
    "docUrl": "https://vuejs.org/guide/components/events.html",
    "topics": [
      "emits",
      "components"
    ]
  },
  {
    "id": 1021,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <Card><template #header><h2>Top</h2></template><p>Body</p></Card> ``` Card : <slot name=\"header\">H</slot><slot>B</slot>",
    "options": [
      "Titre Top puis Body",
      "H puis Body (slot nommé ignoré)",
      "Body uniquement",
      "Top uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le template nommé remplit l'outlet header ; le contenu simple remplit l'outlet par défaut.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1022,
    "type": "practical",
    "question": "Qu'est-ce qui se rend sans enfants ? Template enfant\n\n```\n<slot>Empty</slot>\n```",
    "options": [
      "Rien",
      "Fallback Empty",
      "slot littéral",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le contenu de fallback se rend lorsque le parent n'en fournit aucun.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1023,
    "type": "practical",
    "question": "Que reçoit le contenu du parent ? ``` <List v-slot=\"{ item }\">{{ item.label }}</List> ``` List rend <slot :item=\"{label:'One'}\" />",
    "options": [
      "Instance de List",
      "item littéral",
      "One",
      "Undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les props du slot scopé arrivent comme argument de slot déstructuré par le parent.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1024,
    "type": "practical",
    "question": "Scénario : label parent=\"P\", label enfant=\"C\", contenu de slot {{ label }}. Rendu dans le slot ?",
    "options": [
      "C scope enfant",
      "Les deux",
      "Vide",
      "P scope parent (contenu compilé dans le parent)"
    ],
    "correctIndex": 3,
    "explanation": "Le contenu de slot s'évalue dans le scope du parent plus les props de slot, pas les données de l'enfant.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1025,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? L'enfant a deux outlets par défaut\n\n```\n<slot/><slot/>\n```\n\ncontenu parent <b>X</b>",
    "options": [
      "X deux fois dupliqué",
      "X une fois (le second supprimé)",
      "Vide",
      "Erreur slot dupliqué"
    ],
    "correctIndex": 0,
    "explanation": "Chaque outlet rend le contenu fourni indépendamment.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1026,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <Layout><template #footer>Foot</template>Body</Layout> ``` Layout n'a qu'un <slot>Def</slot> par défaut",
    "options": [
      "Foot",
      "Body uniquement (le contenu footer n'a pas d'outlet, donc il n'est pas rendu)",
      "Fallback Def (slot par défaut vide)",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Layout n'a qu'un outlet par défaut, donc le contenu simple Body s'y rend ; le contenu #footer n'a pas d'outlet correspondant et n'est pas rendu.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1027,
    "type": "practical",
    "question": "Quel texte se rend par itération ? ``` <List v-for=\"e in entries\" :key=\"e.id\" v-slot=\"{item}\">{{ item.name }}</List> ``` Slot List par entrée :item=\"e\"",
    "options": [
      "Un nom répété",
      "e.name littéral",
      "Chaque nom d'entrée dans l'ordre",
      "Rien"
    ],
    "correctIndex": 2,
    "explanation": "Le parent boucle sur les instances de List ; chaque invocation de slot scopé fournit l'item de cette itération.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "v-for"
    ]
  },
  {
    "id": 1028,
    "type": "practical",
    "question": "Scénario : le parent écrit <template v-slot:header> sans le raccourci # autour de <h2>. Slot enfant nommé header. Se rend ?",
    "options": [
      "Défaut",
      "Rien (v-slot:header invalide)",
      "Deux-points littéral",
      "h2 d'en-tête"
    ],
    "correctIndex": 3,
    "explanation": "v-slot:header est la forme longue de #header et remplit l'outlet nommé.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots",
      "templates"
    ]
  },
  {
    "id": 1029,
    "type": "practical",
    "question": "Qu'est-ce qui se rend lorsque le parent fournit un contenu par défaut mais que l'enfant a un fallback ?",
    "options": [
      "Contenu fourni (fallback supprimé)",
      "Fallback",
      "Les deux empilés",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Le contenu fourni remplace le fallback pour ce slot.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1030,
    "type": "practical",
    "question": "Que fait la liaison de prop de slot sur l'enfant ? ``` <slot :user=\"{ name: 'Ada' }\" /> ``` parent v-slot=\"p\" {{ p.user.name }}",
    "options": [
      "p est le composant",
      "Ada",
      "user objet littéral",
      "Undefined"
    ],
    "correctIndex": 1,
    "explanation": "Les liaisons sur l'outlet de slot deviennent des propriétés de l'argument de slot du parent.",
    "docUrl": "https://vuejs.org/guide/components/slots.html",
    "topics": [
      "slots"
    ]
  },
  {
    "id": 1031,
    "type": "practical",
    "question": "Que rend la feuille ? Root provide(\"theme\",\"red\"), Middle (aucun provide) rend Leaf, Leaf inject(\"theme\")",
    "options": [
      "undefined",
      "blue par défaut",
      "red du fournisseur ancêtre le plus proche",
      "Erreur manquant"
    ],
    "correctIndex": 2,
    "explanation": "Inject parcourt les ancêtres et trouve le provide racine à travers les intermédiaires.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1032,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { provide, inject } from \"vue\" provide(\"n\", 7) const v = inject(\"n\", 0) </script> <template><p>{{ v }}</p></template> ``` dans un composant descendant",
    "options": [
      "0 par défaut",
      "Erreur auto-inject",
      "undefined",
      "7 fourni"
    ],
    "correctIndex": 3,
    "explanation": "Le descendant trouve le provide ancêtre ; le défaut ne sert que lorsqu'il est absent.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1033,
    "type": "practical",
    "question": "Scénario : le frère A fournit \"x\"=1, le frère B injecte \"x\" défaut 9 (même parent, ni ancêtre). B obtient ?",
    "options": [
      "9 par défaut / avertissement undefined (les frères ne peuvent pas injecter)",
      "1 depuis le frère",
      "Valeur du parent",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Le scope de provide concerne uniquement les descendants ; les frères ne sont pas des ancêtres.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "components"
    ]
  },
  {
    "id": 1034,
    "type": "practical",
    "question": "Que deviennent les mises à jour de valeurs simples ? Le fournisseur fournit theme=\"dark\" chaîne ; le fournisseur change ensuite sa variable locale mais l'appel provide s'est exécuté une fois avec la chaîne. Que voit le descendant ?",
    "options": [
      "Mises à jour vivantes automatiquement",
      "dark obsolète sauf si la valeur fournie est ref/reactive",
      "Undefined après le changement",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les valeurs fournies simples sont des instantanés ; la réactivité exige de fournir un ref/objet réactif.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "reactivity"
    ]
  },
  {
    "id": 1035,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après que le descendant incrémente le ref fourni ? Le parent fournit count ref(0), template parent {{count}}, feuille count.value++ au clic puis le parent montre ?",
    "options": [
      "0 obsolète",
      "Erreur readonly",
      "1 tous deux partagent le même ref",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le ref fourni est un état vivant partagé ; parent et feuille lisent/écrivent le même ref.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "ref"
    ]
  },
  {
    "id": 1036,
    "type": "practical",
    "question": "Scénario : un composant fournit une clé puis injecte la même clé dans son propre setup. Résultat ?",
    "options": [
      "Sa propre valeur fournie",
      "Erreur toujours",
      "Valeur DOM",
      "Échec/avertissement (inject cherche chez les ancêtres, pas chez soi)"
    ],
    "correctIndex": 3,
    "explanation": "L'auto-provide enregistre pour les descendants ; son propre inject cherche vers le haut.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1037,
    "type": "practical",
    "question": "Que la feuille injecte-t-elle lorsque le milieu fait de l'ombre ? Root theme red, Middle provide theme blue, Leaf inject",
    "options": [
      "blue fournisseur le plus proche",
      "red racine gagne",
      "undefined",
      "Les deux fusionnés"
    ],
    "correctIndex": 0,
    "explanation": "Le fournisseur ancêtre le plus proche gagne/fait de l'ombre aux plus lointains.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1038,
    "type": "practical",
    "question": "Que journalise inject(\"missing\",\"fb\") ? Descendant sans fournisseur pour missing",
    "options": [
      "undefined",
      "fb depuis l'argument par défaut",
      "Erreur",
      "Clé chaîne missing"
    ],
    "correctIndex": 1,
    "explanation": "Le deuxième argument sert lorsqu'aucun ancêtre ne fournit la clé.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1039,
    "type": "practical",
    "question": "Scénario : le fournisseur passe readonly(state). Le descendant tente state.n=2. Dev + valeur ?",
    "options": [
      "Les écritures réussissent",
      "Le parent plante",
      "Avertissement bloqué, valeur inchangée via la vue readonly",
      "Inject retourne le brut"
    ],
    "correctIndex": 2,
    "explanation": "La vue fournie readonly bloque les écritures avec un avertissement dev tandis que les lectures restent vivantes.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject",
      "readonly"
    ]
  },
  {
    "id": 1040,
    "type": "practical",
    "question": "Qu'est-ce qui se rend via une clé Symbol ? Fournisseur provide(SYM, \"lib\"), descendant inject(SYM) dans le template",
    "options": [
      "undefined sauf si chaîne",
      "Erreur symboles non autorisés",
      "[object Symbol]",
      "lib (même référence de Symbol)"
    ],
    "correctIndex": 3,
    "explanation": "Les clés d'identité Symbol correspondent par référence, évitant les collisions.",
    "docUrl": "https://vuejs.org/guide/components/provide-inject.html",
    "topics": [
      "provide-inject"
    ]
  },
  {
    "id": 1041,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après inc() ? ``` <script setup> import { ref } from \"vue\" function useCounter(){ const n = ref(10); return { n, inc: () => n.value++ } } const { n, inc } = useCounter() </script> <template><button @click=\"inc\">{{ n }}</button></template> ```",
    "options": [
      "11",
      "10",
      "n littéral",
      "Erreur ref déstructuré"
    ],
    "correctIndex": 0,
    "explanation": "Le ref retourné reste vivant dans le template (déballé automatiquement) et inc mute .value.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1042,
    "type": "practical",
    "question": "Scénario : A et B appellent chacun useCounter() créant leur propre ref. A incrémente une fois. B rend ?",
    "options": [
      "Incrémenté partagé",
      "Inchangé son propre initial (état par appel)",
      "Erreur deux appels",
      "B reflète A"
    ],
    "correctIndex": 1,
    "explanation": "Les refs créés dans le corps du composable sont par appelant sauf s'ils sont partagés au niveau module.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1043,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? Un composable retourne ref(5) directement :\n\n```\nconst n = useCount();\n```\n\ntemplate {{ n }}",
    "options": [
      "undefined",
      "Objet Ref",
      "5",
      "useCount littéral"
    ],
    "correctIndex": 2,
    "explanation": "Les refs de template de premier niveau se déballent automatiquement, affichant 5.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 1044,
    "type": "practical",
    "question": "Scénario : useDouble(source) avec toValue(source)*2, source est un getter () => base.value, base 3 puis 4. Doubled rendu ?",
    "options": [
      "6 figé",
      "3",
      "Erreur getter non pris en charge",
      "8 après changement de base (getter normalisé de façon réactive)"
    ],
    "correctIndex": 3,
    "explanation": "Les composables MaybeRefOrGetter lisent via toValue dans un computed, restant réactifs aux sources getter.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 1045,
    "type": "practical",
    "question": "Scénario : useMouse enregistre un listener dans onMounted et ne le retire pas. Démontage/remontage répété du composant. Conséquence ?",
    "options": [
      "Des listeners fuités s'accumulent (cleanup manquant)",
      "Vue les retire automatiquement",
      "Les listeners deviennent des props",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Un cleanup symétrique onUnmounted est requis ; omettre le retrait fuite des handlers.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 1046,
    "type": "practical",
    "question": "Scénario : un ref sharedCount au scope module dans le fichier du composable ; deux composants appellent useShared(). L'un incrémente. L'autre rend ?",
    "options": [
      "Inchangé",
      "Valeur partagée incrémentée",
      "Erreur ref module",
      "Les deux se réinitialisent"
    ],
    "correctIndex": 1,
    "explanation": "Un état créé hors de la fonction au scope module est un singleton partagé entre appelants.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables"
    ]
  },
  {
    "id": 1047,
    "type": "practical",
    "question": "Que se passe-t-il si useFeature() (appelant onMounted/inject) est invoqué dans un handler de clic plutôt que dans setup ?",
    "options": [
      "Fonctionne normalement",
      "S'enregistre sur la racine",
      "Les hooks/inject échouent à se lier (aucune instance active), avertissement/rien",
      "Devient global"
    ],
    "correctIndex": 2,
    "explanation": "Les composables liés à une instance doivent être appelés de façon synchrone pendant setup.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "lifecycle"
    ]
  },
  {
    "id": 1048,
    "type": "practical",
    "question": "Que montre le template de l'appelant ? Le composable retourne { doubled } computed depuis un ref count 2, incrémenté à 3. doubled ?",
    "options": [
      "4 obsolète",
      "Erreur computed dans un objet",
      "3",
      "6"
    ],
    "correctIndex": 3,
    "explanation": "Le computed retourné reste réactif chez l'appelant et recalcule depuis count=3.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "computed"
    ]
  },
  {
    "id": 1049,
    "type": "practical",
    "question": "Scénario : un composable déstructure un objet d'options passé comme instantané simple {limit:1} ; la limite du parent passe à 5 mais le composable a utilisé l'instantané. Comportement ?",
    "options": [
      "1 obsolète (exige ref/getter toValue pour des options réactives)",
      "Mises à jour vivantes",
      "Erreur",
      "Prop parent automatique"
    ],
    "correctIndex": 0,
    "explanation": "Des options instantané simples se figent ; des options réactives exigent une normalisation ref/getter.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "watchers"
    ]
  },
  {
    "id": 1050,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import { ref } from \"vue\" function useTotal(initial){ const total = ref(initial); return total } const t = useTotal(9) </script> <template><p>{{ t }}</p></template> ```",
    "options": [
      "total littéral",
      "9",
      "[object Object]",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Le ref retourné se déballe dans le template vers 9.",
    "docUrl": "https://vuejs.org/guide/reusability/composables.html",
    "topics": [
      "composables",
      "ref"
    ]
  },
  {
    "id": 1051,
    "type": "practical",
    "question": "Que le parent rend-il après une écriture de modèle enfant ? ``` <script setup> const model = defineModel() function bump(){ model.value++ } </script> ``` Parent <Child v-model=\"count\"/> count=1, clic bump une fois",
    "options": [
      "1",
      "model littéral",
      "2 (aller-retour update:modelValue)",
      "Erreur écriture defineModel"
    ],
    "correctIndex": 2,
    "explanation": "Écrire le ref de modèle émet update:modelValue et le parent assigne count=2.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 1052,
    "type": "practical",
    "question": "Quel texte subsiste après la frappe de \" hi \" (espaces) dans <input v-model.trim=\"text\"> ?",
    "options": [
      "\" hi \" avec espaces",
      "Erreur trim non pris en charge",
      "Vide",
      "\"hi\" rogné à la synchronisation"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur trim retire les espaces environnants de la valeur liée.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1053,
    "type": "practical",
    "question": "Quand le texte se met-il à jour avec v-model.lazy après la frappe de \"a\" (pas encore de blur/change) ?",
    "options": [
      "Uniquement à l'événement change (blur/enter)",
      "Immédiatement à l'input",
      "Jamais",
      "Au clic uniquement"
    ],
    "correctIndex": 0,
    "explanation": "lazy fait passer la synchronisation à l'événement change.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1054,
    "type": "practical",
    "question": "Que contient la case à cocher cochée ? ``` <input type=\"checkbox\" v-model=\"agree\" true-value=\"yes\" false-value=\"no\"> ``` agree initialement \"no\"",
    "options": [
      "true booléen",
      "\"yes\" chaîne lorsque coché",
      "\"on\"",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La true-value personnalisée remplace le stockage booléen par défaut lorsque coché.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1055,
    "type": "practical",
    "question": "Que contient picked ? Radios valeur a/b, v-model picked ref \"b\", radio b coché dans le template. Picked rendu ?",
    "options": [
      "\"a\"",
      "true",
      "\"b\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le modèle est égal à la valeur b du bouton radio coché.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1056,
    "type": "practical",
    "question": "Quelle valeur après la frappe de 12px dans un input texte v-model.number ?",
    "options": [
      "\"12px\"",
      "Erreur",
      "NaN",
      "12 nombre (parseFloat)"
    ],
    "correctIndex": 3,
    "explanation": "Le modificateur number applique parseFloat, donnant 12 depuis 12px.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1057,
    "type": "practical",
    "question": "Scénario :\n\n```\n<Child v-model:title=\"page\"/>\n```\n\navec defineModel(\"title\") dans l'enfant ; l'enfant définit title=\"New\". Page du parent ?",
    "options": [
      "New via update:title",
      "Inchangée",
      "Old plus New concaténés",
      "Erreur modèle nommé"
    ],
    "correctIndex": 0,
    "explanation": "Les modèles nommés émettent update:<name> vers la variable liée du parent.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model"
    ]
  },
  {
    "id": 1058,
    "type": "practical",
    "question": "Que contient un select multiple après avoir coché A et C ? picked=[] cases à cocher valeur A/B/C v-model picked",
    "options": [
      "\"AC\" chaîne",
      "Tableau [\"A\",\"C\"]",
      "true",
      "Dernier C unique"
    ],
    "correctIndex": 1,
    "explanation": "Les cases à cocher liées à un tableau collectent les valeurs cochées dans l'ordre d'application.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1059,
    "type": "practical",
    "question": "Scénario : l'enfant utilise le pattern manuel prop modelValue + emit update:modelValue à l'input. Parent v-model=\"name\". Taper \"x\" rend name ?",
    "options": [
      " undefined",
      "DOM uniquement",
      "\"x\" après assignation d'emit",
      "Erreur pattern manuel"
    ],
    "correctIndex": 2,
    "explanation": "Le contrat manuel reflète defineModel : l'emit déclenche l'assignation du parent.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "emits"
    ]
  },
  {
    "id": 1060,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <input v-model=\"text\"> <p>{{ text }}</p> ``` text ref \"hi\", l'utilisateur tape \"yo\" en remplaçant le contenu",
    "options": [
      "hi obsolète",
      "hi yo",
      "Vide",
      "yo (synchro à l'événement input)"
    ],
    "correctIndex": 3,
    "explanation": "v-model par défaut synchronise à l'input, le paragraphe re-rend yo.",
    "docUrl": "https://vuejs.org/guide/components/v-model.html",
    "topics": [
      "v-model",
      "forms"
    ]
  },
  {
    "id": 1061,
    "type": "practical",
    "question": "Qu'est-ce qui est dans le DOM ? ``` <script setup> const show = ref(false) </script> <template><p v-if=\"show\">A</p><p v-else>B</p></template> ```",
    "options": [
      "B uniquement (A retiré)",
      "A uniquement",
      "A et B tous deux",
      "Aucun des deux"
    ],
    "correctIndex": 0,
    "explanation": "La branche v-if fausse est absente ; la branche else rend B.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1062,
    "type": "practical",
    "question": "Qu'est-ce qui se rend pour day=\"Sat\" ? ``` <p v-if=\"day === 'Weekday'\">Work</p><p v-else-if=\"day === 'Sat'\">Rest</p><p v-else>?</p> ```",
    "options": [
      "Work",
      "Rest (la deuxième branche correspond)",
      "?",
      "Erreur comparaison de chaînes dans v-if"
    ],
    "correctIndex": 1,
    "explanation": "L'égalité de chaînes dans la branche else-if sélectionne Rest lorsque day vaut Sat.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1063,
    "type": "practical",
    "question": "Scénario : un input dans une branche v-if tapé \"x\", la branche bascule off/on avec la même balise sans key. Valeur de l'input au retour ?",
    "options": [
      "x préservé",
      "x déplacé vers else",
      "Vide/réinitialisé (élément recréé)",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "v-if détruit le DOM à false ; la recréation est un élément neuf sans l'état tapé (distinction de key mise à part).",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1064,
    "type": "practical",
    "question": "Quel style s'applique ? ``` <script setup> const ok=false </script> <template><p v-show=\"ok\">x</p></template> ```",
    "options": [
      "Retiré du DOM",
      "Erreur v-show false",
      "Classe visibility hidden uniquement",
      "Style inline display:none, élément présent"
    ],
    "correctIndex": 3,
    "explanation": "v-show conserve l'élément et définit display:none lorsque false.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1065,
    "type": "practical",
    "question": "Qu'est-ce qui se rend lorsque ok=true ? ``` <template v-if=\"ok\"><span>A</span><span>B</span></template> ```",
    "options": [
      "Spans A et B, aucun nœud wrapper",
      "Rien wrapper",
      "A uniquement",
      "template littéral"
    ],
    "correctIndex": 0,
    "explanation": "v-if sur template regroupe les enfants sous une condition sans wrapper DOM.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1066,
    "type": "practical",
    "question": "Scénario : deux inputs de même balise en if/else avec des keys différentes, le premier tapé \"x\", basculement de branche. Valeur du second input ?",
    "options": [
      "x réutilisé",
      "Vide (key différente force la recréation)",
      "x plus avertissement",
      "Modèle partagé"
    ],
    "correctIndex": 1,
    "explanation": "Une key changée empêche la réutilisation de l'élément entre branches.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1067,
    "type": "practical",
    "question": "Qu'est-ce qui se rend pour score exactement 70 ? ``` <p v-if=\"score >= 90\">Gold</p><p v-else-if=\"score >= 70\">Silver</p><p v-else>None</p> ```",
    "options": [
      "Gold",
      "None",
      "Silver (70 satisfait >= 70 dans la branche else-if)",
      "Toutes les branches"
    ],
    "correctIndex": 2,
    "explanation": "90 échoue, puis 70 >= 70 passe, donc la branche else-if Silver se rend.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1068,
    "type": "practical",
    "question": "Qu'est-ce qui est retiré ? ``` <p v-if=\"ok\">A</p><p v-show=\"ok\">B</p> ``` ok=false",
    "options": [
      "Les deux ont display none",
      "Aucun des deux",
      "A masqué, B absent",
      "A absent du DOM, B présent masqué"
    ],
    "correctIndex": 3,
    "explanation": "v-if retire ; v-show masque avec un style.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1069,
    "type": "practical",
    "question": "Scénario : un ref show bascule un composant off/on ; le compteur local enfant était à 3 avant off. Après on (sans KeepAlive), compteur ?",
    "options": [
      "Compteur initial (instance neuve)",
      "3 préservé",
      "Erreur",
      "Le compteur du parent se synchronise"
    ],
    "correctIndex": 0,
    "explanation": "Le démontage v-if détruit l'état d'instance ; la recréation initialise à neuf.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if",
      "components"
    ]
  },
  {
    "id": 1070,
    "type": "practical",
    "question": "Qu'est-ce qui se rend pour count=0 ? ``` <p v-if=\"count\">Has</p><p v-else>Zero</p> ```",
    "options": [
      "Has (0 chaîne truthy)",
      "Zero (0 falsy)",
      "Les deux",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Vérité JS : 0 est falsy, la branche else se rend.",
    "docUrl": "https://vuejs.org/guide/essentials/conditional.html",
    "topics": [
      "v-if"
    ]
  },
  {
    "id": 1071,
    "type": "practical",
    "question": "Quel texte se rend ? ``` <template><span v-for=\"ch in 'abc'\" :key=\"ch\">{{ ch }}.</span></template> ```",
    "options": [
      "abc comme une seule chaîne",
      "a.b.c. (un span par caractère de la chaîne)",
      "Erreur : les chaînes ne peuvent pas être itérées",
      "3 spans avec indices uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les sources chaîne sont itérables caractère par caractère dans v-for, avec chaque ch lié par itération.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1072,
    "type": "practical",
    "question": "Quel texte se rend ? ``` <span v-for=\"n in 3\" :key=\"n\">{{ n }}</span> ```",
    "options": [
      "Erreur source nombre",
      "012",
      "3 une fois",
      "123"
    ],
    "correctIndex": 3,
    "explanation": "Un v-for numérique itère 1..3 inclus.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1073,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <span v-for=\"(v,k,i) in {a:1,b:2}\" :key=\"k\">{{ i }}-{{ k }}={{ v }} </span> ```",
    "options": [
      "0-a=1 1-b=2",
      "a=1 b=2 sans indices",
      "Erreur ordre d'objet",
      "1-a=1 2-b=2"
    ],
    "correctIndex": 0,
    "explanation": "Les alias d'objet sont valeur, clé, index dans l'ordre d'énumération.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1074,
    "type": "practical",
    "question": "Scénario : liste [A,B] avec keys d'id, compteur local de A à 3, liste inversée. Où se trouve le compteur/état ?",
    "options": [
      "Reste à la première position",
      "Se déplace avec A vers la deuxième (identité de key)",
      "Perdu",
      "Copié sur les deux"
    ],
    "correctIndex": 1,
    "explanation": "Des keys stables lient l'identité DOM/composant à l'élément de données à travers le réordonnancement.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1075,
    "type": "practical",
    "question": "Scénario : même réordonnancement mais key=index. Compteur de A à 3 en position0, liste inversée. Le compteur apparaît ?",
    "options": [
      "Avec A à sa nouvelle position",
      "Réinitialisé",
      "En position0 sur B (réutilisation positionnelle)",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Les keys d'index réutilisent par emplacement, donc l'état colle à la position et non à l'élément.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1076,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> const nums=[3,1,2] </script> <template><span v-for=\"n in [...nums].sort((a,b)=>a-b)\" :key=\"n\">{{ n }}</span></template> ```",
    "options": [
      "312 original",
      "21 3",
      "Erreur sort dans le template",
      "123 copie triée"
    ],
    "correctIndex": 3,
    "explanation": "Trier une copie spread dans l'expression rend en ordre croissant sans muter la source.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1077,
    "type": "practical",
    "question": "Quel texte après un reverse réactif ? ``` <script setup> import {ref} from \"vue\" const items=ref([\"a\",\"b\"]) items.value.reverse() </script> <template><span v-for=\"i in items\" :key=\"i\">{{ i }}</span></template> ```",
    "options": [
      "ba",
      "ab",
      "Erreur reverse",
      "Vide"
    ],
    "correctIndex": 0,
    "explanation": "Le reverse d'un tableau réactif notifie et les lignes se rendent dans le nouvel ordre avec des keys stables.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "reactive"
    ]
  },
  {
    "id": 1078,
    "type": "practical",
    "question": "Qu'est-ce qui se rend pour un v-for sur tableau vide avec le texte environnant \"Done\" ?",
    "options": [
      "Done plus une ligne vide",
      "Done uniquement, zéro ligne",
      "Erreur vide",
      "Done répété"
    ],
    "correctIndex": 1,
    "explanation": "Une source vide itère zéro fois.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1079,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <template v-for=\"i in [1,2]\" :key=\"i\"><b>{{ i }}</b><i>x</i></template> ```",
    "options": [
      "Une paire b/i",
      "Erreur template v-for",
      "Deux paires : 1x et 2x, sans wrapper",
      "Uniquement les éléments i"
    ],
    "correctIndex": 2,
    "explanation": "v-for sur template répète les enfants du fragment par élément.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for"
    ]
  },
  {
    "id": 1080,
    "type": "practical",
    "question": "Scénario :\n\n```\n<li v-for=\"u in users\" v-if=\"u.active\">\n```\n\nfiltrage voulu. Résultat de préséance Vue3 avertissement/comportement ?",
    "options": [
      "Fonctionne comme filtrage par élément",
      "Uniquement le premier utilisateur",
      "Les actifs toujours affichés",
      "v-if évalué avant le scope d'alias v-for : u undefined/erreur — utilisez un wrapper template ou un filtre computed"
    ],
    "correctIndex": 3,
    "explanation": "La préséance supérieure de v-if dans Vue3 casse le filtrage sur le même élément dépendant d'un alias.",
    "docUrl": "https://vuejs.org/guide/essentials/list.html",
    "topics": [
      "v-for",
      "v-if"
    ]
  },
  {
    "id": 1081,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après avoir pressé Entrée dans l'input, puis \"a\" ? ``` <script setup> import { ref } from \"vue\" const saved = ref(0) </script> <template><input @keyup.enter=\"saved++\"><p>{{ saved }}</p></template> ```",
    "options": [
      "1 (Entrée uniquement incrémente ; \"a\" est filtré)",
      "2 (chaque keyup s'exécute)",
      "0 (modificateur enter invalide)",
      "Erreur sur keyup"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur de touche .enter filtre les événements keyup vers Entrée uniquement, donc la frappe \"a\" n'incrémente pas.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1082,
    "type": "practical",
    "question": "Scénario : div extérieure @click handler et bouton intérieur @click.stop. Clic sur le bouton : handler extérieur ?",
    "options": [
      "S'exécute aussi",
      "Ne s'exécute pas (stopPropagation)",
      "S'exécute deux fois",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le modificateur stop empêche le bullage vers le handler extérieur.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1083,
    "type": "practical",
    "question": "Que reçoit le handler comme premier argument avec @click=\"save\" (référence de méthode) ?",
    "options": [
      "Aucun argument",
      "Composant",
      "Objet Event natif",
      "Props de slot"
    ],
    "correctIndex": 2,
    "explanation": "Les handlers par référence de méthode reçoivent l'événement.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1084,
    "type": "practical",
    "question": "Quelle valeur @click=\"save(item.id)\" transmet-il ?",
    "options": [
      "Événement uniquement",
      "Fonction save",
      "Rien",
      "item.id évalué ; événement disponible comme $event si transmis"
    ],
    "correctIndex": 3,
    "explanation": "Les appels inline évaluent des arguments explicites dans le scope.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1085,
    "type": "practical",
    "question": "Scénario : div @click.self=\"n++\", clic sur un span intérieur (pas la div elle-même). n ?",
    "options": [
      "Inchangé (self exige que la cible soit l'élément lui-même)",
      "Incrémente",
      "Incrémente deux fois",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Le modificateur self ignore les événements bullés dont la cible est un descendant.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1086,
    "type": "practical",
    "question": "Que se passe-t-il en pressant Entrée seule versus Ctrl+Entrée avec @keydown.enter.exact=\"save\" ?",
    "options": [
      "Les deux sauvegardent",
      "Entrée seule sauvegarde ; Ctrl+Entrée non (.exact interdit une touche système supplémentaire)",
      "Ctrl uniquement",
      "Aucun des deux"
    ],
    "correctIndex": 1,
    "explanation": "exact exige l'ensemble exact de modificateurs, donc Ctrl+Entrée manque le handler Entrée simple.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1087,
    "type": "practical",
    "question": "Que se passe-t-il à la soumission de formulaire avec @submit.prevent=\"send\" ?",
    "options": [
      "Page recharge puis send",
      "Send bloqué",
      "Par défaut empêché, send s'exécute sans navigation",
      "Validation uniquement"
    ],
    "correctIndex": 2,
    "explanation": "prevent appelle preventDefault avant/avec le handler.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "forms"
    ]
  },
  {
    "id": 1088,
    "type": "practical",
    "question": "Scénario : @click=\"() => n++\" flèche inline, deux clics. n rendu ?",
    "options": [
      "0",
      "Erreur handler flèche",
      "Objet événement",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "Le handler flèche inline s'exécute à chaque clic.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1089,
    "type": "practical",
    "question": "Que fait @[evt]=\"handler\" avec evt=\"focus\" ?",
    "options": [
      "Écoute l'événement focus nommé par evt",
      "Événement dynamique invalide",
      "Lie la classe focus",
      "Crée un slot"
    ],
    "correctIndex": 0,
    "explanation": "Les arguments dynamiques de v-on s'évaluent en un nom d'événement.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling",
      "directives"
    ]
  },
  {
    "id": 1090,
    "type": "practical",
    "question": "Scénario : listener capture sur div extérieure @click.capture versus ordre du handler bubble intérieur lors d'un clic intérieur ?",
    "options": [
      "Intérieur d'abord",
      "Capture extérieure d'abord (descendant avant le bubble cible)",
      "Simultanés",
      "Erreur capture non prise en charge"
    ],
    "correctIndex": 1,
    "explanation": "La phase de capture s'exécute d'ancêtre en descendant avant les handlers de la cible.",
    "docUrl": "https://vuejs.org/guide/essentials/event-handling.html",
    "topics": [
      "event-handling"
    ]
  },
  {
    "id": 1091,
    "type": "practical",
    "question": "Quelle classe se rend ? ``` <script setup> const active=true const error=false </script> <template><div :class=\"{active, error}\">x</div></template> ```",
    "options": [
      "active error",
      "error uniquement",
      "active uniquement",
      "Vide"
    ],
    "correctIndex": 2,
    "explanation": "Les clés d'objet aux valeurs truthy sont incluses ; error falsy est exclue.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1092,
    "type": "practical",
    "question": "Quel style inline se rend ? ``` <script setup> const a = { color: \"red\" } const b = { background: \"yellow\" } </script> <template><div :style=\"[a, b]\">x</div></template> ```",
    "options": [
      "color:red uniquement",
      "background:yellow uniquement",
      "Les deux styles écrasés à vide",
      "color:red et background:yellow (les clés non conflictuelles fusionnent)"
    ],
    "correctIndex": 3,
    "explanation": "Les tableaux de styles fusionnent tous les objets ; seules les propriétés conflictuelles sont écrasées par les entrées ultérieures, des clés distinctes des deux objets s'appliquent.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1093,
    "type": "practical",
    "question": "Quelles classes ? ``` <div class=\"base\" :class=\"['extra', {on:true, off:false}]\">x</div> ```",
    "options": [
      "base extra on (statique fusionné)",
      "extra uniquement",
      "base on off",
      "off uniquement"
    ],
    "correctIndex": 0,
    "explanation": "La classe statique fusionne avec les entrées dynamiques tableau/objet ; off falsy est exclue.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1094,
    "type": "practical",
    "question": "Quel style ? ``` <script setup> const size=12 </script> <template><div :style=\"{fontSize: size + 'px'}\">x</div></template> ```",
    "options": [
      "font-size:12 (unité manquante invalide)",
      "font-size:12px",
      "size littéral",
      "classe size"
    ],
    "correctIndex": 1,
    "explanation": "L'expression concatène px, lié comme style font-size.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1095,
    "type": "practical",
    "question": "Quel style pour une taille numérique sans px ? ``` <div :style=\"{width: 10}\">x</div> ```",
    "options": [
      "width:10 sans unité invalide abandonné",
      "width:\"10\" texte littéral",
      "width:10px ajouté automatiquement pour une propriété dimensionnelle",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Vue ajoute px aux valeurs numériques des propriétés dimensionnelles.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1096,
    "type": "practical",
    "question": "Scénario : isActive bascule true->false sur\n\n```\n:class=\"{active:isActive}\".\n```\n\nClasse après ?",
    "options": [
      "active colle",
      "Erreur",
      "class=\"false\"",
      "active retirée au patch"
    ],
    "correctIndex": 3,
    "explanation": "Les liaisons dynamiques de classes se diffent à chaque rendu et retirent les clés falsy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1097,
    "type": "practical",
    "question": "Quelle variable CSS style ? ``` <div :style=\"{'--theme': color}\">x</div> ``` color=\"red\"",
    "options": [
      "--theme:red défini",
      "Propriété personnalisée invalide",
      "classe --theme",
      "Ignorée"
    ],
    "correctIndex": 0,
    "explanation": "Les clés avec tirets sont transmises comme propriétés personnalisées CSS.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1098,
    "type": "practical",
    "question": "Quelle couleur ? ``` <div :style=\"{color: warn ? 'red' : 'black'}\">x</div> ``` warn=false",
    "options": [
      "red",
      "black",
      "warn littéral",
      "Undefined"
    ],
    "correctIndex": 1,
    "explanation": "L'expression ternaire sélectionne la valeur liée black.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1099,
    "type": "practical",
    "question": "Quelles classes avec un tableau imbriqué ? ``` <div :class=\"[[ 'a', {b:true}], 'c']\">x</div> ```",
    "options": [
      "a uniquement",
      "c uniquement",
      "a b c",
      "Erreur imbriqué"
    ],
    "correctIndex": 2,
    "explanation": "Les tableaux de classes imbriqués s'aplatissent récursivement avec les clés d'objet truthy.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1100,
    "type": "practical",
    "question": "Style statique color:red plus\n\n```\n:style=\"{color:'blue'}\"\n```\n\nfusionne vers ?",
    "options": [
      "red (le statique gagne)",
      "Aucun style",
      "Les deux invalides",
      "blue (le dynamique écrase la propriété)"
    ],
    "correctIndex": 3,
    "explanation": "La liaison dynamique de style écrase les propriétés inline statiques correspondantes tout en fusionnant les autres.",
    "docUrl": "https://vuejs.org/guide/essentials/class-and-style.html",
    "topics": [
      "class-style-binding"
    ]
  },
  {
    "id": 1101,
    "type": "practical",
    "question": "Après la frappe de \"x\", le paragraphe montre ? ``` <script setup> import {ref} from \"vue\" const text=ref(\"\") </script> <template><input v-model=\"text\"><p>{{ text }}</p></template> ```",
    "options": [
      "x (synchro input)",
      "Vide",
      "text littéral",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "La synchro par défaut à l'événement input met à jour modèle et paragraphe.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1102,
    "type": "practical",
    "question": "Avec les cases A et C cochées (valeurs A,B,C v-model picked=[]), picked contient ?",
    "options": [
      "\"A\" dernier uniquement",
      "[\"A\",\"C\"] tableau",
      "true",
      "{A:true,C:true}"
    ],
    "correctIndex": 1,
    "explanation": "Le modèle tableau de cases à cocher collecte les valeurs cochées.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1103,
    "type": "practical",
    "question": "Que vaut typeof n après la frappe de 5 dans un input v-model.number (n ref 0) ? Template {{ typeof n }}",
    "options": [
      "string",
      "undefined",
      "number",
      "object"
    ],
    "correctIndex": 2,
    "explanation": "Le modificateur number analyse la saisie numérique en un nombre.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1104,
    "type": "practical",
    "question": "Que contient initialement un select multiple ? picked ref [\"b\"], options valeurs a/b/c",
    "options": [
      "Undefined",
      "Toutes les options",
      "\"b\" chaîne",
      "[\"b\"] avec b sélectionné"
    ],
    "correctIndex": 3,
    "explanation": "Le modèle d'un select multiple est un tableau correspondant aux valeurs d'options sélectionnées.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1105,
    "type": "practical",
    "question": "Que le textarea affiche-t-il ? bio ref \"from model\", texte interne du textarea \"inner\" avec v-model bio",
    "options": [
      "from model (le modèle gagne)",
      "inner",
      "Les deux concaténés",
      "Vide"
    ],
    "correctIndex": 0,
    "explanation": "v-model est propriétaire de la valeur du textarea ; le texte interne est ignoré.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1106,
    "type": "practical",
    "question": "Scénario : option :value=\"{id:2}\" objets, picked ref le deuxième objet. L'option sélectionnée montre son libellé ; type de picked ?",
    "options": [
      "Chaîne \"2\"",
      "Objet {id:2} identité",
      "Index 1",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": ":value lié préserve l'identité d'objet pour l'appariement du modèle.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1107,
    "type": "practical",
    "question": "Scénario : un template tente\n\n```\n<input type=\"file\" v-model=\"pickedFile\">\n```\n\npour lier le fichier choisi. Pourquoi est-ce la mauvaise approche dans Vue ?",
    "options": [
      "v-model sur les inputs fichier fonctionne et stocke le File",
      "Les navigateurs refusent des valeurs fichier définies par script ; gérez l'événement change et gardez vous-même le File/FormData",
      "Il faut .number",
      "vue-router bloque les fichiers"
    ],
    "correctIndex": 2,
    "explanation": "Les valeurs d'inputs fichier ne peuvent pas être définies programmatiquement pour des raisons de sécurité, donc la doc Vue utilise un handler change lisant event.target.files dans FormData au lieu de v-model.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1108,
    "type": "practical",
    "question": "Scénario : une seule case à cocher v-model agree (pas de tableau), cochée. agree ?",
    "options": [
      "[\"on\"] tableau",
      "undefined",
      "\"checked\" chaîne",
      "true booléen par défaut"
    ],
    "correctIndex": 3,
    "explanation": "Une seule case à cocher vaut par défaut true/false booléens.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1109,
    "type": "practical",
    "question": "Que se passe-t-il à la frappe dans un input v-model.lazy avant blur/change ?",
    "options": [
      "Modèle inchangé jusqu'à l'événement change",
      "Le modèle se met à jour à chaque frappe",
      "Le modèle se vide",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "lazy diffère la synchronisation au change.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1110,
    "type": "practical",
    "question": "Groupe radio picked ref null, l'utilisateur clique le radio valeur \"b\". picked ?",
    "options": [
      "null",
      "\"b\"",
      "true",
      "Index 1"
    ],
    "correctIndex": 1,
    "explanation": "Sélectionner un radio stocke sa valeur dans le modèle.",
    "docUrl": "https://vuejs.org/guide/essentials/forms.html",
    "topics": [
      "forms"
    ]
  },
  {
    "id": 1111,
    "type": "practical",
    "question": "Où le nœud DOM est-il inséré ? ``` <Teleport to=\"body\"><p>Moved</p></Teleport> ```",
    "options": [
      "Sur place uniquement",
      "Dans la balise Teleport dans le DOM",
      "Ajouté/déplacé vers la cible body",
      "Supprimé"
    ],
    "correctIndex": 2,
    "explanation": "Teleport place physiquement les enfants à la cible tandis que le parent logique reste.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1112,
    "type": "practical",
    "question": "Où le span apparaît-il lorsque disabled=true ? ``` <div><Teleport to=\"body\" disabled><span>Here</span></Teleport></div> ```",
    "options": [
      "body",
      "Head",
      "Nulle part",
      "Dans la div sur place"
    ],
    "correctIndex": 3,
    "explanation": "disabled rend les enfants à l'emplacement d'origine.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1113,
    "type": "practical",
    "question": "Scénario : un handler @click du parent logique enveloppe un Teleport vers body contenant un bouton. Clic sur le bouton téléporté : handler du parent logique ?",
    "options": [
      "Déclenché (bullage logique préservé)",
      "Non déclenché (arbre physique)",
      "Déclenché deux fois",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Teleport préserve la propagation logique des événements vers les ancêtres.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "event-handling"
    ]
  },
  {
    "id": 1114,
    "type": "practical",
    "question": "Deux Teleports vers body dans l'ordre First puis Second. Ordre en fin de body ?",
    "options": [
      "Second puis First",
      "First puis Second ajoutés dans l'ordre",
      "Entrelacés aléatoirement",
      "Uniquement le dernier"
    ],
    "correctIndex": 1,
    "explanation": "Les fragments s'ajoutent à la cible dans l'ordre du template/montage.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1115,
    "type": "practical",
    "question": "Scénario : Teleport disabled bascule true->false pour un composant compteur à 3. Compteur après déplacement ?",
    "options": [
      "Réinitialisé 0",
      "Dupliqué",
      "Préservé 3 (même instance déplacée)",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Le basculement de placement déplace le même sous-arbre sans remontage.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1116,
    "type": "practical",
    "question": "Qu'est-ce qui se rend lorsque le ref open est false à l'intérieur de Teleport ? ``` <Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport> ```",
    "options": [
      "Modal dans body",
      "Erreur",
      "Modal sur place masqué",
      "Rien de téléporté (v-if intérieur contrôle)"
    ],
    "correctIndex": 3,
    "explanation": "v-if à l'intérieur de Teleport gouverne le rendu de l'enfant comme d'habitude.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "v-if"
    ]
  },
  {
    "id": 1117,
    "type": "practical",
    "question": "Scénario : Teleport to=\"#missing\" sans tel élément et sans defer. Comportement en dev ?",
    "options": [
      "Avertissement cible introuvée, contenu possiblement mal placé",
      "Silencieux sur place",
      "Crée une div #missing",
      "Lève setup toujours"
    ],
    "correctIndex": 0,
    "explanation": "Les cibles manquantes avertissent car le placement ne peut pas se résoudre.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1118,
    "type": "practical",
    "question": "Scénario : le contenu téléporté lit un provide d'un ancêtre logique et injecte theme dark. Se rend ?",
    "options": [
      "undefined contexte physique body",
      "dark via inject logique",
      "Erreur teleport casse inject",
      "body theme"
    ],
    "correctIndex": 1,
    "explanation": "La hiérarchie logique (inject) n'est pas affectée par la relocalisation physique.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "provide-inject"
    ]
  },
  {
    "id": 1119,
    "type": "practical",
    "question": "Quelle mise à jour se produit ? Paragraphe téléporté {{ msg }}, le ref msg change a->b pendant qu'il est dans body",
    "options": [
      "a figé",
      "Dupliqué sur place",
      "b (même sous-arbre réactif)",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "Teleport ne fait pas d'instantané ; la réactivité continue à la cible.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport",
      "reactivity"
    ]
  },
  {
    "id": 1120,
    "type": "practical",
    "question": "Avec defer sur un Teleport vers un conteneur rendu plus tard dans le même montage, placement ?",
    "options": [
      "Échoue définitivement",
      "Désactivé",
      "Se rend dans head",
      "Résolu après le montage vers la cible"
    ],
    "correctIndex": 3,
    "explanation": "defer attend la fin du montage principal avant de résoudre la cible.",
    "docUrl": "https://vuejs.org/guide/built-ins/teleport.html",
    "topics": [
      "teleport"
    ]
  },
  {
    "id": 1121,
    "type": "practical",
    "question": "Que s'affiche pendant qu'Async est en attente ? ``` <Suspense><template #default><Async/></template><template #fallback><p>Loading</p></template></Suspense> ```",
    "options": [
      "Fallback Loading",
      "Async partiel",
      "Blanc",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Une frontière en attente affiche le slot fallback.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1122,
    "type": "practical",
    "question": "Scénario : Async se résout avec\n\n```\n<p>Ready</p>.\n```\n\nAprès résolution, Suspense montre ?",
    "options": [
      "Loading",
      "Contenu Ready par défaut",
      "Les deux empilés",
      "Blanc"
    ],
    "correctIndex": 1,
    "explanation": "Une frontière résolue échange fallback contre le slot par défaut.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1123,
    "type": "practical",
    "question": "Qu'est-ce qui se rend sans dépendances async ? ``` <Suspense><template #default><p>{{x}}</p></template><template #fallback>Load</template></Suspense> ``` x=1",
    "options": [
      "Load",
      "Erreur",
      "1 immédiatement",
      "x littéral"
    ],
    "correctIndex": 2,
    "explanation": "Un contenu synchrone satisfait la frontière sans phase d'attente.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1124,
    "type": "practical",
    "question": "Scénario : extérieur résolu, enfant async d'un Suspense intérieur en attente dans le défaut extérieur. Visible ?",
    "options": [
      "Contenu intérieur partiel",
      "Tout le fallback extérieur",
      "Blanc",
      "Contenu extérieur plus fallback intérieur à l'emplacement intérieur"
    ],
    "correctIndex": 3,
    "explanation": "Les frontières imbriquées sont en attente indépendamment à leur emplacement.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1125,
    "type": "practical",
    "question": "Scénario : un enfant async setup() rejette, errorCaptured ancêtre journalise caught. Fallback montré ?",
    "options": [
      "Erreur propagée à errorCaptured (fallback est pour l'attente, pas l'échec)",
      "Fallback indéfiniment sans erreur",
      "Ready vide",
      "Boucle de réessai"
    ],
    "correctIndex": 0,
    "explanation": "Un rejet est une erreur, pas une attente ; la gestion d'erreurs prend le relais.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "lifecycle"
    ]
  },
  {
    "id": 1126,
    "type": "practical",
    "question": "Que s'affiche pendant le chargement defineAsyncComponent sans setup await d'un ancêtre Suspense ?",
    "options": [
      "Fallback automatiquement",
      "Dépend de la gestion loader/loadingComponent/delay du composant asynchrone lui-même",
      "Erreur toujours",
      "Blanc uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les composants asynchrones ont leurs propres options loading/delay/error distinctes de l'attente Suspense.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "components"
    ]
  },
  {
    "id": 1127,
    "type": "practical",
    "question": "Scénario : la key change la racine du sous-arbre par défaut de Suspense vers un nouveau composant asynchrone après résolution. Frontière ?",
    "options": [
      "Conserve l'ancien contenu pour toujours",
      "Plante",
      "Revient au fallback pendant que le nouveau est en attente",
      "Montre les deux"
    ],
    "correctIndex": 2,
    "explanation": "Une nouvelle dépendance en attente re-suspend la frontière.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1128,
    "type": "practical",
    "question": "Qu'est-ce qui se rend pendant qu'un seul de deux frères asynchrones dans le même slot par défaut est en attente, l'autre résolu ?",
    "options": [
      "Frère résolu seul",
      "Erreur",
      "Les deux partiels",
      "Fallback de frontière jusqu'à ce que les deux soient prêts (frontière atomique)"
    ],
    "correctIndex": 3,
    "explanation": "Une frontière affiche le fallback jusqu'à ce que tout son sous-arbre par défaut se résolve.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1129,
    "type": "practical",
    "question": "Scénario : le slot fallback lui-même contient un async setup sans Suspense imbriqué. Résultat ?",
    "options": [
      "Suspend/erreur improprement la frontière — exige son propre Suspense",
      "Fonctionne comme fallback en attente",
      "Se rend statique",
      "Teleport"
    ],
    "correctIndex": 0,
    "explanation": "Un contenu asynchrone dans le fallback exige sa propre frontière pour être en attente indépendamment.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense"
    ]
  },
  {
    "id": 1130,
    "type": "practical",
    "question": "Scénario SSR : une section Suspense lente, le reste rapide avec streaming. Premier flush de la réponse ?",
    "options": [
      "Rien jusqu'au plus lent",
      "Sections rapides diffusées, frontière lente plus tard",
      "Erreur exige renderToString",
      "Uniquement fallback toute la page"
    ],
    "correctIndex": 1,
    "explanation": "Le SSR en streaming envoie progressivement les frontières prêtes.",
    "docUrl": "https://vuejs.org/guide/built-ins/suspense.html",
    "topics": [
      "suspense",
      "ssr"
    ]
  },
  {
    "id": 1131,
    "type": "practical",
    "question": "Scénario : une vue KeepAlive Alpha compteur incrémenté à 5, bascule vers Beta, retour à Alpha. Compteur Alpha ?",
    "options": [
      "Réinitialisé 0",
      "Erreur",
      "Préservé 5 (instance mise en cache)",
      "Compteur Beta"
    ],
    "correctIndex": 2,
    "explanation": "L'instance/état Alpha désactivé est parqué et restauré.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1132,
    "type": "practical",
    "question": "Que se journalise-t-il lorsqu'un enfant mis en cache est masqué par un basculement v-if off ? Hooks onDeactivated/onUnmounted présents.",
    "options": [
      "unmounted",
      "Rien",
      "mounted",
      "deactivated (pas unmounted)"
    ],
    "correctIndex": 3,
    "explanation": "KeepAlive désactive plutôt que de démonter les enfants mis en cache.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1133,
    "type": "practical",
    "question": "Avec include=\"Alpha\", Beta basculé away/back : texte local de Beta ?",
    "options": [
      "Réinitialisé (Beta non mis en cache, démonté)",
      "Préservé comme Alpha",
      "Erreur include",
      "Téléporté"
    ],
    "correctIndex": 0,
    "explanation": "Les composants non appariés ne sont pas mis en cache et perdent leur état.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1134,
    "type": "practical",
    "question": "Avec max=1, A visité puis B (évince A), retour à A. État de A ?",
    "options": [
      "Préservé",
      "Réinitialisé neuf (A évincé LRU)",
      "Erreur max",
      "État B partagé"
    ],
    "correctIndex": 1,
    "explanation": "Un cache dépassant max évince l'entrée la moins récente A.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1135,
    "type": "practical",
    "question": "Ordre des hooks à la première apparition pour un enfant KeepAlive journalisant mounted+activated ?",
    "options": [
      "activated uniquement",
      "activated puis mounted",
      "mounted puis activated",
      "Aucun des deux"
    ],
    "correctIndex": 2,
    "explanation": "Un enfant neuf mis en cache se monte puis s'active ; les retours activent uniquement.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1136,
    "type": "practical",
    "question": "Scénario : une page mise en cache onActivated re-récupère la liste. Retour après 1h, mounted ne s'exécute pas mais activated oui. Effet ?",
    "options": [
      "Obsolète pour toujours",
      "Remonte quand même",
      "Erreur",
      "La logique de rafraîchissement dans activated s'exécute"
    ],
    "correctIndex": 3,
    "explanation": "Activated est le point de rafraîchissement pour les vues mises en cache.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "lifecycle"
    ]
  },
  {
    "id": 1137,
    "type": "practical",
    "question": "Que met en cache ? ``` <KeepAlive include=\"Alpha\"><component :is=\"view\"/></KeepAlive> ``` view Beta nom Beta",
    "options": [
      "Beta démonté normalement (non inclus)",
      "Beta mis en cache",
      "Les deux",
      "Erreur dynamique"
    ],
    "correctIndex": 0,
    "explanation": "Include correspond au nom du composant Beta qui n'est pas dans la liste.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "components"
    ]
  },
  {
    "id": 1138,
    "type": "practical",
    "question": "Scénario : même type de composant, paramètre de route id change 1->2 avec key=route.fullPath dans un routeur KeepAlive. Instances ?",
    "options": [
      "Une réutilisée",
      "Des entrées de cache séparées par key",
      "Erreur key fullPath",
      "Aucun paramètre de cache"
    ],
    "correctIndex": 1,
    "explanation": "La key distingue l'identité de cache pour les variantes de paramètres.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive",
      "vue-router"
    ]
  },
  {
    "id": 1139,
    "type": "practical",
    "question": "Que se passe-t-il au basculement de vue Alpha->Beta sans KeepAlive versus avec (état) ?",
    "options": [
      "Même préservation les deux",
      "Avec détruit plus vite",
      "Sans : Alpha détruit ; avec : désactivé préservé",
      "Erreur"
    ],
    "correctIndex": 2,
    "explanation": "KeepAlive change le démontage en désactivation pour les enfants inclus.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1140,
    "type": "practical",
    "question": "Scénario : exclude=\"Temp\" enfant nommé Temp dans KeepAlive. État au départ/retour ?",
    "options": [
      "Préservé",
      "Mis en cache dans body",
      "Erreur",
      "Réinitialisé (exclu)"
    ],
    "correctIndex": 3,
    "explanation": "Exclude empêche la mise en cache quels que soient les défauts include.",
    "docUrl": "https://vuejs.org/guide/built-ins/keep-alive.html",
    "topics": [
      "keep-alive"
    ]
  },
  {
    "id": 1141,
    "type": "practical",
    "question": "Lorsque show passe false->true avec une Transition sans nom, quelles classes au début de l'entrée ? (classes CSS de transition)",
    "options": [
      "v-enter-active + v-enter-from",
      "v-leave-active",
      "fade-enter",
      "v-enter-to uniquement"
    ],
    "correctIndex": 0,
    "explanation": "L'entrée commence avec les classes from+active, puis to remplace from.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1142,
    "type": "practical",
    "question": "Pendant toute la durée de leave, quelle classe reste appliquée ?",
    "options": [
      "v-enter-from",
      "v-leave-active",
      "v-enter-active",
      "appear"
    ],
    "correctIndex": 1,
    "explanation": "leave-active porte le timing pendant toute la phase de sortie.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1143,
    "type": "practical",
    "question": "Avec mode=\"out-in\" échangeant A->B via v-if, ordre d'animation ?",
    "options": [
      "B entre puis A sort",
      "Les deux simultanément",
      "A sort complètement, puis B entre",
      "Aucun leave"
    ],
    "correctIndex": 2,
    "explanation": "out-in sérialise leave avant enter.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1144,
    "type": "practical",
    "question": "Avec mode=\"in-out\", ordre à l'échange ?",
    "options": [
      "A sort puis B",
      "Erreur in-out invalide",
      "Les deux entrent",
      "B entre pendant que A est encore présent, puis A sort (chevauchement)"
    ],
    "correctIndex": 3,
    "explanation": "in-out commence la nouvelle entrée avant la fin de l'ancienne sortie.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1145,
    "type": "practical",
    "question": "Avec :css=\"false\" le hook leave n'a pas appelé done, l'élément sortant ?",
    "options": [
      "Reste jusqu'à l'appel done()",
      "Retiré immédiatement",
      "Dupliqué",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les transitions JS attendent le callback done pour terminer le séquençage de phase.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1146,
    "type": "practical",
    "question": "Quelles classes au montage initial avec appear et name=\"fade\" ?",
    "options": [
      "Aucune",
      "fade-enter-from + fade-enter-active au début",
      "fade-leave",
      "v-enter uniquement"
    ],
    "correctIndex": 1,
    "explanation": "appear nommé déclenche les classes d'entrée préfixées à la première insertion.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1147,
    "type": "practical",
    "question": "Réordonnancement TransitionGroup avec keys : quelle classe anime le déplacement ?",
    "options": [
      "*-leave-to",
      "*-enter-active",
      "*-move",
      "appearing"
    ],
    "correctIndex": 2,
    "explanation": "La classe move pilote l'animation de position FLIP pour les éléments à keys réordonnés.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "v-for"
    ]
  },
  {
    "id": 1148,
    "type": "practical",
    "question": "Que se passe-t-il lorsque show passe true->false dans une Transition de base ?",
    "options": [
      "Disparition instantanée sans classes",
      "Erreur règle d'enfant unique",
      "L'élément reste masqué",
      "Les classes leave s'exécutent puis l'élément est retiré"
    ],
    "correctIndex": 3,
    "explanation": "La phase leave s'anime avant le retrait DOM final.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1149,
    "type": "practical",
    "question": "Scénario : Transition enveloppe deux éléments frères alternés par v-if (pas un composant racine unique). Résultat ?",
    "options": [
      "Transition attend un enfant unique ; un enfant multi-root casse/indéfini — enveloppez dans un composant/élément",
      "Les deux s'animent parfaitement",
      "Seul le premier s'anime de façon définie",
      "Erreur toujours en prod"
    ],
    "correctIndex": 0,
    "explanation": "Transition anime un enfant à la fois ; des racines groupées exigent un composant/élément wrapper.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions",
      "components"
    ]
  },
  {
    "id": 1150,
    "type": "practical",
    "question": "Avec name=\"fade\" le CSS d'entrée définit\n\n```\n.fade-enter-active{transition:opacity .3s}.\n```\n\nLes classes appliquées utilisent le préfixe ?",
    "options": [
      "v-enter-active",
      "fade-enter-active",
      "enter-active",
      "transition"
    ],
    "correctIndex": 1,
    "explanation": "name namespace les classes générées avec le préfixe fade-.",
    "docUrl": "https://vuejs.org/guide/built-ins/transition.html",
    "topics": [
      "transitions"
    ]
  },
  {
    "id": 1151,
    "type": "practical",
    "question": "Quel style s'applique après le changement de valeur vers \"danger\" ? ``` const vPaint = { updated(el, b) { el.style.color = b.value === \"danger\" ? \"red\" : \"black\" } } <p v-paint=\"level\">x</p> ``` level démarre \"safe\", puis défini à \"danger\"",
    "options": [
      "Aucun résultat de directive (updated journalise uniquement)",
      "Le texte reste par défaut pour toujours",
      "La couleur du paragraphe devient red lorsque updated voit danger",
      "Erreur : updated ne peut pas définir de styles"
    ],
    "correctIndex": 2,
    "explanation": "Le hook updated réévalue binding.value aux mises à jour de l'hôte et peint red pour danger, black sinon.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1152,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> const kind = \"background\" const vColor = { mounted(el, b) { console.log(b.arg) } } </script> <template><p v-color:[kind]>x</p></template> ```",
    "options": [
      "\"[kind]\" littéral",
      "background (argument dynamique évalué depuis kind)",
      "x",
      "undefined"
    ],
    "correctIndex": 3,
    "explanation": "Les arguments de directive entre crochets sont des expressions dynamiques, donc [kind] s'évalue à \"background\" comme binding.arg.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1153,
    "type": "practical",
    "question": "Après n 0->1, que journalise la directive updated ? ``` const vLog={updated:(el,b)=>console.log(b.value)} const n=ref(0) <p v-log=\"n\">{{n}}</p> ``` clic incrémente",
    "options": [
      "1 à la mise à jour",
      "Rien (updated pas pour l'hôte)",
      "0 uniquement au montage",
      "Erreur nom de hook updated"
    ],
    "correctIndex": 0,
    "explanation": "Le hook updated voit la nouvelle valeur de binding après la mise à jour de l'hôte.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1154,
    "type": "practical",
    "question": "Que se passe-t-il ? ``` const vMark = { beforeMount(el) { el.dataset.prepped = \"yes\" } } <p v-mark>text</p> ```",
    "options": [
      "Erreur : beforeMount n'est pas un hook de directive",
      "Le flag dataset est défini avant l'insertion de l'élément dans son parent",
      "Rien jusqu'à updated",
      "L'élément est retiré"
    ],
    "correctIndex": 1,
    "explanation": "beforeMount est un hook de directive valide qui s'exécute avant l'insertion, donc des écritures DOM préparatoires comme des flags dataset se produisent avant le montage.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 1155,
    "type": "practical",
    "question": "Que vaut String(binding.modifiers.right) pour <p v-mark.right> ? Directive mounted le journalise",
    "options": [
      "\"right\"",
      "\"false\"",
      "\"true\"",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les modificateurs après le point sont des flags booléens sur binding.modifiers.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1156,
    "type": "practical",
    "question": "Directive fonction simple\n\n```\nconst vLog=(el,b)=>console.log(\"u\"+b.value);\n```\n\nn change 0->1 mise à jour de l'hôte. Journalise ?",
    "options": [
      "Uniquement le montage",
      "Rien",
      "Uniquement le démontage",
      "Invocations montage et mise à jour"
    ],
    "correctIndex": 3,
    "explanation": "Le raccourci fonction s'exécute à mounted et updated.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1157,
    "type": "practical",
    "question": "Scénario : une directive ajoute un listener window dans mounted, le retire dans beforeUnmount. Hôte retiré : listener ?",
    "options": [
      "Retiré dans le hook beforeUnmount",
      "Fuite",
      "S'exécute pour toujours",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "beforeUnmount est le point de démontage d'une directive.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives",
      "lifecycle"
    ]
  },
  {
    "id": 1158,
    "type": "practical",
    "question": "Que vaut binding.oldValue au premier journal mounted pour v-log=\"5\" ?",
    "options": [
      "5",
      "undefined",
      "0",
      "Élément"
    ],
    "correctIndex": 1,
    "explanation": "Aucune valeur précédente n'existe au montage initial.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1159,
    "type": "practical",
    "question": "Scénario :\n\n```\napp.directive(\"hide\", {mounted(el){el.style.display=\"none\"}}),\n```\n\ntemplate <p v-hide>x</p>. Se rend ?",
    "options": [
      "x visible",
      "Erreur directive globale",
      "p masqué (directive appliquée)",
      "Slot"
    ],
    "correctIndex": 2,
    "explanation": "La définition de directive globale s'exécute pour toute utilisation v-hide.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1160,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` const vTag={mounted:(el)=>console.log(el.tagName)} <input v-tag> ```",
    "options": [
      "undefined",
      "input minuscules",
      "div",
      "INPUT"
    ],
    "correctIndex": 3,
    "explanation": "el.tagName est en majuscules pour les éléments HTML ; la directive reçoit l'élément réel.",
    "docUrl": "https://vuejs.org/guide/reusability/custom-directives.html",
    "topics": [
      "custom-directives"
    ]
  },
  {
    "id": 1161,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script> const mixin={data:()=>({count:1,x:1})} export default { mixins:[mixin], data:()=>({count:2}), template:\"{{count}}-{{x}}\" } </script> ```",
    "options": [
      "2-1 (le composant gagne count, x du mixin conservé)",
      "1-1",
      "2-2",
      "Erreur de fusion"
    ],
    "correctIndex": 0,
    "explanation": "Data fusionne avec les valeurs du composant écrasant les mêmes clés.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1162,
    "type": "practical",
    "question": "Quelle salutation se rend ? Méthode greet mixin \"mixin\", greet composant \"component\", template {{greet()}}",
    "options": [
      "mixin",
      "component (écrasement même clé)",
      "Les deux concaténés",
      "Erreur de conflit"
    ],
    "correctIndex": 1,
    "explanation": "Les options de méthodes écrasent par clé contrairement à la composition de cycle de vie.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1163,
    "type": "practical",
    "question": "Ordre de journalisation des hooks ? Le mixin mounted journalise mixin, le composant mounted journalise comp",
    "options": [
      "comp uniquement",
      "comp puis mixin",
      "mixin puis comp",
      "Erreur les deux"
    ],
    "correctIndex": 2,
    "explanation": "Les hooks de cycle de vie se composent mixin d'abord.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "lifecycle"
    ]
  },
  {
    "id": 1164,
    "type": "practical",
    "question": "Deux mixins a x=10 b x=20 + composant sans x. x rendu ?",
    "options": [
      "10 premier gagne",
      "Les deux",
      "Erreur",
      "20 le mixin ultérieur gagne"
    ],
    "correctIndex": 3,
    "explanation": "Les mixins ultérieurs écrasent les antérieurs pour la même clé de data pendant la séquence de fusion.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1165,
    "type": "practical",
    "question": "Scénario : la méthode label() du mixin retourne \"from mixin\", aucun écrasement du composant. Template {{label()}} ?",
    "options": [
      "from mixin",
      "Erreur",
      "undefined",
      "label littéral"
    ],
    "correctIndex": 0,
    "explanation": "Les méthodes de mixin non conflictuelles sont disponibles sur l'instance.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1166,
    "type": "practical",
    "question": "Le mixin et le composant surveillent tous deux n en journalisant. n change : journalise ?",
    "options": [
      "Composant uniquement",
      "Les deux handlers (watch fusionne en tableau)",
      "Mixin uniquement",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les options watch se composent plutôt que de s'écraser.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "watchers"
    ]
  },
  {
    "id": 1167,
    "type": "practical",
    "question": "Scénario :\n\n```\napp.mixin({created(){log}})\n```\n\nglobal. Chaque composant créé journalise ?",
    "options": [
      "Racine uniquement",
      "Aucun Vue3 a retiré",
      "Chaque instance de composant",
      "Uniquement les routes"
    ],
    "correctIndex": 2,
    "explanation": "Les mixins globaux fusionnent dans tous les composants.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins"
    ]
  },
  {
    "id": 1168,
    "type": "practical",
    "question": "extends base avec data {msg:\"base\"} data composant {extra:1}. Template {{msg}} ?",
    "options": [
      "Erreur extends non pris en charge",
      "extra",
      "Vide",
      "base (fusionné)"
    ],
    "correctIndex": 3,
    "explanation": "extends fusionne les options simples sous les options du composant.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1169,
    "type": "practical",
    "question": "Scénario : deux composants utilisent la même fabrique de data de mixin count 0. L'instance A incrémente. Count de B ?",
    "options": [
      "0 objet fabrique propre",
      "Incrément partagé",
      "Erreur",
      "Les deux se réinitialisent"
    ],
    "correctIndex": 0,
    "explanation": "Une fonction data par instance isole l'état malgré une définition de mixin partagée.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "options-api"
    ]
  },
  {
    "id": 1170,
    "type": "practical",
    "question": "Le mixin définit la prop size défaut 1, le composant définit size défaut 9 (aucune valeur parente). Size rendu ?",
    "options": [
      "1 mixin",
      "9 la définition du composant gagne",
      "Erreur de conflit",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "La déclaration de prop du composant écrase la définition de même clé du mixin.",
    "docUrl": "https://vuejs.org/api/options-composition.html",
    "topics": [
      "mixins",
      "props"
    ]
  },
  {
    "id": 1171,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après le mount inc ? ``` <script> export default { data(){return{n:0}}, methods:{add(){this.n++}}, mounted(){this.add()} } </script> <template>{{n}}</template> ```",
    "options": [
      "0",
      "Erreur this non lié",
      "1",
      "n littéral"
    ],
    "correctIndex": 2,
    "explanation": "Les méthodes Options sont liées à l'instance ; mounted appelle add incrémentant la data réactive.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1172,
    "type": "practical",
    "question": "Scénario : const add=this.add extrait dans mounted(méthode objet) puis add() appelé. Fonctionne ?",
    "options": [
      "Erreur this undefined",
      "Se lie au DOM",
      "Uniquement les méthodes fléchées",
      "Fonctionne : les méthodes sont auto-liées à l'instance"
    ],
    "correctIndex": 3,
    "explanation": "Vue lie les méthodes pour que des références détachées conservent le this d'instance.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1173,
    "type": "practical",
    "question": "Que se journalise-t-il à la création et au changement ? ``` <script> export default { data(){ return { n: 2 } }, watch: { n: { handler(now, before){ console.log(now, before) }, immediate: true } } } </script> ``` puis n défini à 5",
    "options": [
      "2 undefined immédiatement, puis 5 2",
      "5 2 uniquement",
      "Rien jusqu'au changement",
      "Erreur immediate dans l'objet watch"
    ],
    "correctIndex": 0,
    "explanation": "Un watch forme objet avec immediate:true se déclenche à la création avec une précédente undefined, puis aux changements avec des paires new/old.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 1174,
    "type": "practical",
    "question": "Que se journalise-t-il lorsque n passe 2->5 ?\n\n```\nwatch:{n(now,before){console.log(now,before,this.n)}}\n```",
    "options": [
      "2 5 2",
      "5 2 5",
      "Rien",
      "Erreur arguments du handler"
    ],
    "correctIndex": 1,
    "explanation": "Le handler watch Options reçoit new, old et un this lié à l'instance montrant la nouvelle valeur.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "watchers"
    ]
  },
  {
    "id": 1175,
    "type": "practical",
    "question": "Scénario : les counts data de deux instances de composants indépendants. A incrémente à 1. B ?",
    "options": [
      "1 objet partagé",
      "Erreur partagé",
      "0 (fabrique data par instance)",
      "Les deux parent"
    ],
    "correctIndex": 2,
    "explanation": "La data d'un composant doit être une fonction retournant un objet neuf par instance.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api"
    ]
  },
  {
    "id": 1176,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après un clic sur add (n démarre à 1) ? Bouton Options @click=\"add\" {{n}}",
    "options": [
      "1",
      "Erreur méthode introuvable",
      "add littéral",
      "2"
    ],
    "correctIndex": 3,
    "explanation": "La référence de méthode incrémente this.n de façon réactive.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "event-handling"
    ]
  },
  {
    "id": 1177,
    "type": "practical",
    "question": "Scénario : le code de démontage utilise le nom de hook destroyed() dans Vue3 Options. S'exécute-t-il au démontage ?",
    "options": [
      "Non, renommé unmounted ; destroyed n'est pas appelé",
      "Oui alias",
      "Uniquement en dev",
      "Côté serveur uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Vue3 a renommé destroyed en unmounted.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 1178,
    "type": "practical",
    "question": "Que se passe-t-il en utilisant l'option filters {{ msg | capitalize }} dans Vue3 ?",
    "options": [
      "Fonctionne comme Vue2",
      "Retiré : les filters ne sont plus pris en charge, utilisez méthode/computed",
      "Méthode auto",
      "SSR uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Vue3 a retiré les filters de template ; appelez des fonctions à la place.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "templates"
    ]
  },
  {
    "id": 1179,
    "type": "practical",
    "question": "Scénario : $listeners accédé dans Vue3 Options en attendant un objet de listeners du parent. Valeur ?",
    "options": [
      "Objet $listeners séparé",
      "Nœuds DOM",
      "Undefined/fusionné dans $attrs (les listeners sont des attrs de fallthrough)",
      "Erreur toujours"
    ],
    "correctIndex": 2,
    "explanation": "Vue3 a fusionné $listeners dans $attrs.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "emits"
    ]
  },
  {
    "id": 1180,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? mounted mesure this.$refs.box offsetWidth après que le montage ajoute une classe. Ref DOM disponible ?",
    "options": [
      "null dans mounted",
      "Uniquement updated",
      "Erreur $refs retiré",
      "Élément présent dans mounted"
    ],
    "correctIndex": 3,
    "explanation": "Les refs de template se peuplent après le montage initial.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "options-api",
      "lifecycle"
    ]
  },
  {
    "id": 1181,
    "type": "practical",
    "question": "Qu'est-ce qui se rend au clic inc ? ``` <script> import { ref } from \"vue\" export default { setup() { const count = ref(10); const inc = () => count.value++; return { count, inc } }, template: '<button @click=\"inc\">{{ count }}</button>' } </script> ```",
    "options": [
      "11 (liaisons retournées exposées au template ; ref déballé)",
      "count objet ref",
      "Erreur : les liaisons setup exigent .value dans le template",
      "10 figé"
    ],
    "correctIndex": 0,
    "explanation": "Les liaisons retournées depuis setup sont exposées au template avec déballage des refs de premier niveau, donc inc met à jour le 11 affiché.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "templates"
    ]
  },
  {
    "id": 1182,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script> import { h, ref } from \"vue\" export default { setup() { const n = ref(3); return () => h(\"p\", n.value) } } </script> ```",
    "options": [
      "Le texte de l'objet ref",
      "<p>3</p> depuis la fonction de rendu retournée",
      "setup littéral",
      "Erreur : setup doit retourner des liaisons"
    ],
    "correctIndex": 1,
    "explanation": "setup() peut retourner directement une fonction de rendu ; elle ferme sur le ref et rend sa valeur courante.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 1183,
    "type": "practical",
    "question": "Ordre de journalisation des hooks ? ``` onBeforeMount log before; onMounted log mounted ``` en script setup",
    "options": [
      "mounted before",
      "Uniquement mounted",
      "before mounted",
      "setup uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Before-mount précède mounted dans le cycle de vie.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 1184,
    "type": "practical",
    "question": "Scénario : un setup asynchrone récupère user await ; rendu dans le défaut Suspense. Pendant l'attente, montre ?",
    "options": [
      "Erreur user.name",
      "SSR uniquement",
      "Vide pour toujours",
      "Fallback Suspense"
    ],
    "correctIndex": 3,
    "explanation": "Un setup asynchrone suspend vers le fallback du Suspense le plus proche.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "suspense"
    ]
  },
  {
    "id": 1185,
    "type": "practical",
    "question": "Le parent change la prop count 3->8, l'enfant script setup déstructuré\n\n```\nconst {count}=defineProps([\"count\"])\n```\n\nVue3.5 template {{count}}. Se rend ?",
    "options": [
      "8 prop déstructurée réactive",
      "3 figé",
      "Erreur destructure",
      "count objet ref"
    ],
    "correctIndex": 0,
    "explanation": "Les props déstructurées Vue3.5 restent réactives aux mises à jour du parent.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "props"
    ]
  },
  {
    "id": 1186,
    "type": "practical",
    "question": "Scénario : setup() retourne un objet de liaisons {count} (non-SFC), le template utilise le ref count. Le template affiche déballé ?",
    "options": [
      "Objet Ref",
      "Valeur nombre",
      "Erreur liaisons",
      "count littéral"
    ],
    "correctIndex": 1,
    "explanation": "Les liaisons retournées sont exposées au rendu/template avec déballage des refs.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "ref"
    ]
  },
  {
    "id": 1187,
    "type": "practical",
    "question": "Qu'est-ce que this dans setup() flèche/fonction au scope module ?",
    "options": [
      "Proxy d'instance",
      "Parent",
      "undefined (pas de this dans setup)",
      "DOM"
    ],
    "correctIndex": 2,
    "explanation": "Le setup de la Composition API ne dépend pas de this.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api"
    ]
  },
  {
    "id": 1188,
    "type": "practical",
    "question": "Scénario : setup appelé une fois, des changements de prop déclenchent le rendu mais setup ne se ré-exécute pas. Un ref local créé dans setup persiste ?",
    "options": [
      "Réinitialisé à chaque rendu",
      "Seul computed persiste",
      "Erreur",
      "Persiste à travers les mises à jour"
    ],
    "correctIndex": 3,
    "explanation": "L'initialisation setup s'exécute une fois par instance ; les refs persistent.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "reactivity"
    ]
  },
  {
    "id": 1189,
    "type": "practical",
    "question": "Que fait context.emit dans un setup simple(props, ctx) ? Handler @save du parent charge 5 via\n\n```\nctx.emit(\"save\",5)\n```",
    "options": [
      "Le parent reçoit 5",
      "Rien",
      "Événement DOM",
      "Erreur ctx"
    ],
    "correctIndex": 0,
    "explanation": "L'emit du contexte setup est l'émetteur d'événements du composant.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "emits"
    ]
  },
  {
    "id": 1190,
    "type": "practical",
    "question": "Scénario : un composable appelé dans setup enregistre onUnmounted cleanup du minuteur. Le démontage nettoie-t-il ?",
    "options": [
      "Non, hooks hors setup",
      "Oui le cleanup s'exécute",
      "Le minuteur fuit toujours",
      "Erreur composable"
    ],
    "correctIndex": 1,
    "explanation": "L'enregistrement synchrone dans setup lie le cycle de vie à l'instance.",
    "docUrl": "https://vuejs.org/guide/introduction.html",
    "topics": [
      "composition-api",
      "lifecycle"
    ]
  },
  {
    "id": 1191,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> const greet=(name)=>\"Hello \"+name </script> <template>{{ greet(\"Vue\") }}</template> ```",
    "options": [
      "Function",
      "greet littéral",
      "Hello Vue",
      "Erreur template setup"
    ],
    "correctIndex": 2,
    "explanation": "Les liaisons de setup de premier niveau sont exposées au template SFC et invocables.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "templates"
    ]
  },
  {
    "id": 1192,
    "type": "practical",
    "question": "Quels paragraphes sont rouges ? ``` <template><p>inside</p></template> <style scoped>p{color:red}</style> ``` plus parent <p>outside</p> après le composant",
    "options": [
      "Les deux rouges",
      "Aucun",
      "Uniquement outside",
      "Uniquement le p intérieur du composant"
    ],
    "correctIndex": 3,
    "explanation": "Les styles scopés ajoutent un attribut hash ne correspondant qu'aux propres éléments.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1193,
    "type": "practical",
    "question": "Quelle classe l'élément reçoit-il ? ``` <style module>.title{color:red}</style> <template><h1 :class=\"$style.title\">T</h1></template> ```",
    "options": [
      "Classe title hashée générée par le module CSS",
      "title littéral",
      "Aucune classe",
      "module title"
    ],
    "correctIndex": 0,
    "explanation": "$style.title se mappe vers le nom de classe scopé généré.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1194,
    "type": "practical",
    "question": "Scénario : un template ref parent accède à l'enfant exposé {n:5} via defineExpose. Le parent lit childRef.value.n ?",
    "options": [
      "undefined (clos)",
      "5 exposé",
      "Élément DOM",
      "Erreur defineExpose"
    ],
    "correctIndex": 1,
    "explanation": "defineExpose publie des liaisons sélectionnées vers les refs/proxy du parent.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "ref"
    ]
  },
  {
    "id": 1195,
    "type": "practical",
    "question": "Scénario : SFC sans defineExpose, le ref parent vers l'enfant tente childRef.value.secretState. Résultat ?",
    "options": [
      "Valeur secrète",
      "Tout le setup",
      "undefined (non exposé en script setup)",
      "DOM"
    ],
    "correctIndex": 2,
    "explanation": "Script setup est clos par défaut ; seul defineExpose franchit la frontière.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1196,
    "type": "practical",
    "question": "Que generic=\"T extends {id:number}\" sur script setup déclare-t-il ?",
    "options": [
      "Type CSS",
      "Nom de slot",
      "Paramètre de route",
      "Paramètre de type générique T pour le typage des props/emits du composant"
    ],
    "correctIndex": 3,
    "explanation": "L'attribut generic déclare des variables de type génériques SFC contraintes pour le typage.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 1197,
    "type": "practical",
    "question": "Scénario : simple\n\n```\n<style>p{color:red}</style>\n```\n\ndans un SFC enfant, le parent a aussi des éléments p. Couleur des p du parent ?",
    "options": [
      "Red globalement (fuite non scopée)",
      "Non affecté scopé",
      "Blue",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les styles SFC non scopés sont globaux une fois intégrés.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc"
    ]
  },
  {
    "id": 1198,
    "type": "practical",
    "question": "Quelle classe avec un style :slotted(span) dans l'enfant scopé, le parent passe un <span> via slot ?",
    "options": [
      "Span parent non stylé",
      "Stylé via le sélecteur :slotted",
      "Erreur slotted",
      "Racine enfant uniquement"
    ],
    "correctIndex": 1,
    "explanation": ":slotted cible les éléments de slot fournis par le parent depuis les styles scopés.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "slots"
    ]
  },
  {
    "id": 1199,
    "type": "practical",
    "question": "Scénario : <style lang=\"scss\"> utilisé mais sass non installé dans un projet Vite Vue. Build ?",
    "options": [
      "Fonctionne intégré",
      "Retire le style silencieusement",
      "Erreur préprocesseur manquant",
      "Repli runtime"
    ],
    "correctIndex": 2,
    "explanation": "Les préprocesseurs lang sont des dépendances externes, non bundlées.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "vite"
    ]
  },
  {
    "id": 1200,
    "type": "practical",
    "question": "SFC a à la fois <script> export default {name:\"Card\"} et une logique <script setup>. Nom Devtools ?",
    "options": [
      "undefined",
      "Erreur deux scripts",
      "Nom de fichier setup ignoré toujours",
      "Card depuis le name du script simple"
    ],
    "correctIndex": 3,
    "explanation": "Un script simple coexistant peut fournir options/name pendant que setup contient la composition.",
    "docUrl": "https://vuejs.org/guide/scaling-up/sfc.html",
    "topics": [
      "sfc",
      "composition-api"
    ]
  },
  {
    "id": 1201,
    "type": "practical",
    "question": "Scénario : useCart() retourne toRefs(state) pour que les templates utilisent les refs { total, count }. Le code définit\n\n```\ntotal.value = 50\n```\n\ndans une action promo. Que contient state.total ?",
    "options": [
      "50 (un ref toRefs écrit dans la source réactive)",
      "0 (les refs sont des instantanés)",
      "Erreur : impossible d'écrire des refs toRefs",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Les refs issus de toRefs sont des liaisons bidirectionnelles vers les propriétés source, donc écrire total.value met à jour state.total et chaque consommateur le lisant.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1202,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après state.x=5 ? ``` import {reactive,toRefs} const state=reactive({x:1}) const {x}=toRefs(state) <template>{{x}}</template> ```",
    "options": [
      "1",
      "5",
      "x littéral",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Le ref reste synchronisé lorsque la propriété source change.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1203,
    "type": "practical",
    "question": "Quelle valeur via toRef(getter) ? ``` import {ref,toRef} const source=ref(2) const doubled=toRef(()=>source.value*2) source.value=3 console.log(doubled.value) ```",
    "options": [
      "4",
      "undefined",
      "6",
      "Erreur getter toRef"
    ],
    "correctIndex": 2,
    "explanation": "toRef avec getter crée un ref réactif suivant les calculs source.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1204,
    "type": "practical",
    "question": "Scénario :\n\n```\nconst {a}=toRefs(reactive({a:1}));\n```\n\nune copie simple {...state} détachée a changée. toRef a se synchronise-t-il avec state.a ?",
    "options": [
      "Version copie",
      "Les deux se synchronisent",
      "Erreur",
      "a lié à l'original (copie détachée)"
    ],
    "correctIndex": 3,
    "explanation": "toRefs lie les emplacements réactifs originaux, contrairement aux instantanés spread.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 1205,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` const state=reactive({n:1}) const {n}=toRefs(state) n.value=6 <template>{{state.n}}</template> ```",
    "options": [
      "6",
      "1",
      "n littéral",
      "Erreur ref readonly"
    ],
    "correctIndex": 0,
    "explanation": "Écrire un ref toRefs met à jour l'objet source de façon synchrone.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1206,
    "type": "practical",
    "question": "Scénario : toRef(obj,\"missing\") lu avant que la clé existe template {{refVal}}. Montre ?",
    "options": [
      "Erreur",
      "undefined/vide",
      "missing littéral",
      "Créer la valeur de clé 0"
    ],
    "correctIndex": 1,
    "explanation": "Un ref de propriété absente lit undefined jusqu'à définition.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1207,
    "type": "practical",
    "question": "Que se passe-t-il en écrivant un ref toRefs(readonlyObj) ?",
    "options": [
      "Réussit",
      "Crée du réactif",
      "Bloqué/averti readonly comme la source",
      "Erreur toRefs readonly"
    ],
    "correctIndex": 2,
    "explanation": "Les refs dérivés d'une source readonly restent des vues readonly.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "readonly"
    ]
  },
  {
    "id": 1208,
    "type": "practical",
    "question": "Scénario : toRefs(state) pris, puis state.newKey=1 ajouté. Le sac retourné a-t-il un ref newKey ?",
    "options": [
      "Oui auto",
      "Uniquement les tableaux",
      "Erreur à l'ajout",
      "Non clés photographiées à l'appel"
    ],
    "correctIndex": 3,
    "explanation": "toRefs énumère une fois les clés existantes.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "reactive"
    ]
  },
  {
    "id": 1209,
    "type": "practical",
    "question": "Qu'est-ce qui se rend via toRefs pour une prop ? ``` const {count}=toRefs(props) template {{count}} parent changes 1->2 ```",
    "options": [
      "2 ref prop lié",
      "1 figé",
      "count objet",
      "Erreur props toRefs"
    ],
    "correctIndex": 0,
    "explanation": "toRefs(props) préserve la réactivité par prop dans un setup classique.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs",
      "props"
    ]
  },
  {
    "id": 1210,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` import {reactive,toRefs} const s=reactive({a:1}) const refs=toRefs(s) refs.a.value=4 console.log(s.a) ```",
    "options": [
      "1",
      "4",
      "undefined",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Un objet de refs écrit dans la source réactive.",
    "docUrl": "https://vuejs.org/api/reactivity-utilities.html",
    "topics": [
      "toRefs"
    ]
  },
  {
    "id": 1211,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` <script setup> import {readonly} from \"vue\" const r=readonly({n:1}) r.n=2 </script> <template><p>{{r.n}}</p></template> ```",
    "options": [
      "2",
      "Erreur crash prod",
      "1 écriture bloquée",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Le proxy readonly bloque l'assignation (avertit en dev), la valeur demeure.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1212,
    "type": "practical",
    "question": "Que vaut original.n après une tentative ro.n=9 ? ``` const original=reactive({n:1}) const ro=readonly(original) ro.n=9 console.log(original.n) ```",
    "options": [
      "9",
      "undefined",
      "Erreur",
      "1 inchangé"
    ],
    "correctIndex": 3,
    "explanation": "Écrire via la vue readonly n'atteint pas la cible.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1213,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après une tentative d'écriture imbriquée ? ``` const ro=readonly({nested:{n:1}}) ro.nested.n=2 <template>{{ro.nested.n}}</template> ```",
    "options": [
      "1 readonly profond bloqué",
      "2 mutable profond",
      "Erreur toujours",
      "Vide"
    ],
    "correctIndex": 0,
    "explanation": "Le readonly profond enveloppe les lectures imbriquées donc des écritures imbriquées sont bloquées.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1214,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` import {readonly,isReadonly} const ro=readonly({n:1}) console.log(isReadonly(ro), isReadonly({n:1})) ```",
    "options": [
      "true true",
      "true false",
      "false true",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "isReadonly identifie uniquement un objet enveloppé dans un proxy.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1215,
    "type": "practical",
    "question": "Scénario :\n\n```\nshallowReadonly({nested:{n:1}})\n```\n\nécriture de haut bloquée, écriture imbriquée ?",
    "options": [
      "Les deux bloquées",
      "Le haut réussit",
      "L'imbriqué réussit (imbriqué simple)",
      "Erreur shallow"
    ],
    "correctIndex": 2,
    "explanation": "Le readonly superficiel protège uniquement le niveau racine.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly"
    ]
  },
  {
    "id": 1216,
    "type": "practical",
    "question": "Scénario : le fournisseur fournit readonly(state) ; state.n source change chez le fournisseur. Le template descendant montre ?",
    "options": [
      "Initial figé",
      "Erreur inject readonly",
      "undefined",
      "Mis à jour vivant (les lectures suivent la source)"
    ],
    "correctIndex": 3,
    "explanation": "Une vue readonly d'une source réactive reste vivante pour les lectures.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "provide-inject"
    ]
  },
  {
    "id": 1217,
    "type": "practical",
    "question": "Que se passe-t-il via\n\n```\ntoRaw(readonlyObj).n=5\n```\n\npuis lecture de l'original ?",
    "options": [
      "Écriture brute contourne le proxy, lit 5",
      "Bloqué toujours",
      "Erreur toRaw readonly",
      "Clone séparé"
    ],
    "correctIndex": 0,
    "explanation": "toRaw retourne la cible ; la détenir contourne la garde (échappatoire).",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactivity"
    ]
  },
  {
    "id": 1218,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? Le parent fournit un ref count readonly ; le template descendant le lit, le parent incrémente la source. Montre ?",
    "options": [
      "Initial uniquement",
      "Count mis à jour",
      "undefined",
      "Erreur ref readonly"
    ],
    "correctIndex": 1,
    "explanation": "readonly(ref) vue vivante met à jour les descendants tout en bloquant leurs écritures.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "ref"
    ]
  },
  {
    "id": 1219,
    "type": "practical",
    "question": "Scénario : l'enfant reçoit un objet prop readonly, tente une assignation imbriquée dans une méthode en dev. Comportement ?",
    "options": [
      "Le parent se met à jour",
      "Lève en prod",
      "Avertissement bloqué ; émettez à la place",
      "Persiste silencieusement"
    ],
    "correctIndex": 2,
    "explanation": "Readonly signale des écritures réservées au propriétaire via événements/actions.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "props"
    ]
  },
  {
    "id": 1220,
    "type": "practical",
    "question": "Que valent isProxy(readonly({})) versus isReactive ?",
    "options": [
      "Les deux false",
      "Erreur",
      "isReactive true",
      "isProxy true, isReactive false (saveur readonly)"
    ],
    "correctIndex": 3,
    "explanation": "isProxy parapluie détecte un proxy ; les vérifications de saveur distinguent readonly de reactive.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "readonly",
      "reactive"
    ]
  },
  {
    "id": 1221,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` <script setup> import { ref, watchEffect } from \"vue\" const a = ref(1) const b = ref(10) watchEffect(() => console.log(a.value + b.value)) a.value = 2 </script> ```",
    "options": [
      "11 puis 12 (les deux lectures suivies ; somme recalculée)",
      "3 puis 12",
      "12 uniquement",
      "Rien"
    ],
    "correctIndex": 0,
    "explanation": "L'effet a lu a et b tous deux, donc changer l'un ou l'autre le ré-exécute avec la nouvelle somme (initial 11, puis 12).",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1222,
    "type": "practical",
    "question": "Que se journalise-t-il initialement ? ``` const n=ref(2) watchEffect(()=>console.log(n.value)) ``` aucun changement ultérieur",
    "options": [
      "Rien jusqu'au changement",
      "2 immédiatement",
      "undefined",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "watchEffect s'exécute une fois à la création.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1223,
    "type": "practical",
    "question": "Que se journalise-t-il après réassignation de n dans le cas template watchEffect console n ? n 1->2",
    "options": [
      "2 uniquement d'abord",
      "Rien",
      "1 puis 2",
      "Erreur post"
    ],
    "correctIndex": 2,
    "explanation": "Un changement de dépendance ré-exécute l'effet avec la nouvelle valeur.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1224,
    "type": "practical",
    "question": "Ordre des journaux ? ``` watchEffect(onCleanup=>{onCleanup(()=>console.log(\"clean\")); console.log(n.value)}) n 0->1 ```",
    "options": [
      "Rien",
      "clean 0 1",
      "0 1 clean uniquement au démontage",
      "0 clean 1"
    ],
    "correctIndex": 3,
    "explanation": "Le cleanup de l'exécution précédente précède la suivante.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1225,
    "type": "practical",
    "question": "Scénario : flag true lit a, bascule false lit b, puis a change. L'effet se ré-exécute-t-il au changement de a ?",
    "options": [
      "Non a abandonné après le basculement de branche",
      "Oui dépendance obsolète",
      "Erreur conditionnel",
      "Uniquement b et flag maintenant"
    ],
    "correctIndex": 0,
    "explanation": "Les dépendances sont recollectées à chaque exécution depuis les lectures réelles.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect",
      "reactivity"
    ]
  },
  {
    "id": 1226,
    "type": "practical",
    "question": "Que se journalise-t-il avec flush post après flush DOM ? ``` watchEffect(()=>console.log(el.value.textContent),{flush:\"post\"}) msg changes ```",
    "options": [
      "Ancien texte",
      "Nouveau texte après patch",
      "Vide",
      "Erreur el null post"
    ],
    "correctIndex": 1,
    "explanation": "Un effet post-flush s'exécute après les mises à jour DOM.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1227,
    "type": "practical",
    "question": "Scénario : watchEffect lit et écrit le même ref n.value++ à l'intérieur. Comportement ?",
    "options": [
      "S'exécute une fois",
      "Vue bloque les écritures",
      "S'auto-déclenche répétitivement/risque de boucle infinie",
      "S'arrête après 2"
    ],
    "correctIndex": 2,
    "explanation": "Écrire une dépendance lue replanifie l'effet.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1228,
    "type": "practical",
    "question": "Que se passe-t-il en appelant le handle stop depuis watchEffect puis en changeant une dépendance ?",
    "options": [
      "S'exécute toujours",
      "Erreur stop indisponible",
      "Pause un tick",
      "Aucune ré-exécution, cleanups exécutés"
    ],
    "correctIndex": 3,
    "explanation": "Stop détache l'effet et exécute les cleanups.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1229,
    "type": "practical",
    "question": "Scénario : un watchEffect sync (watchSyncEffect) n change dans la même écriture. Timing de l'effet ?",
    "options": [
      "Synchroniquement pendant l'écriture déclenchante",
      "Post DOM",
      "Next tick uniquement",
      "Côté serveur uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le flush sync se ré-exécute immédiatement au changement de dépendance.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1230,
    "type": "practical",
    "question": "Que se journalise-t-il ? ``` const a=ref(1), b=ref(2) watchEffect(()=>console.log(a.value)) b.value=99 ```",
    "options": [
      "99",
      "1 uniquement (b non lu)",
      "1 et 99",
      "Rien"
    ],
    "correctIndex": 1,
    "explanation": "Seul a est suivi ; un changement de b est sans importance.",
    "docUrl": "https://vuejs.org/api/reactivity-core.html",
    "topics": [
      "watchEffect"
    ]
  },
  {
    "id": 1231,
    "type": "practical",
    "question": "Scénario : add() pousse un élément dans une liste réactive puis attend nextTick() et compte les lignes <li> rendues. La liste avait 1 élément, après push le compte est ?",
    "options": [
      "1 (DOM obsolète)",
      "0 jusqu'au montage",
      "2 (le flush a rendu la nouvelle ligne avant le compte)",
      "Erreur en comptant les lignes"
    ],
    "correctIndex": 2,
    "explanation": "Attendre nextTick laisse le rendu mis en file se flusher, donc la requête DOM voit les deux lignes.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-for"
    ]
  },
  {
    "id": 1232,
    "type": "practical",
    "question": "Que se journalise-t-il après await ? ``` const msg=ref(\"a\") msg.value=\"b\" await nextTick() console.log(el.value.textContent) ``` el lié au paragraphe msg",
    "options": [
      "a obsolète",
      "Erreur el",
      "Vide",
      "b DOM mis à jour"
    ],
    "correctIndex": 3,
    "explanation": "Attendre nextTick laisse le flush patcher le DOM avant la lecture.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1233,
    "type": "practical",
    "question": "Scénario : show false->true v-if, un querySelector synchrone juste après le basculement trouve le nouvel élément ?",
    "options": [
      "Non jusqu'à ce que le flush nextTick le crée",
      "Oui immédiatement",
      "Uniquement l'ancien élément",
      "Erreur query"
    ],
    "correctIndex": 0,
    "explanation": "Le patch est mis en file ; le nouveau nœud est absent jusqu'au flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "v-if"
    ]
  },
  {
    "id": 1234,
    "type": "practical",
    "question": "Que se journalise-t-il après un clic go() définit show true, attend nextTick, journalise l'existence de el ? ``` async go(){show.value=true; await nextTick(); console.log(!!el.value)} ```",
    "options": [
      "false",
      "true",
      "undefined",
      "Erreur ref"
    ],
    "correctIndex": 1,
    "explanation": "Après le flush, le ref pointe vers l'élément nouvellement rendu.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1235,
    "type": "practical",
    "question": "Scénario : push dans une liste puis await nextTick mesure scrollHeight. La mesure reflète ?",
    "options": [
      "Ancienne hauteur",
      "0",
      "Nouvelle hauteur après patch DOM",
      "Erreur mesure"
    ],
    "correctIndex": 2,
    "explanation": "Le checkpoint nextTick garantit un layout mis à jour avant la mesure.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1236,
    "type": "practical",
    "question": "Quel ordre ? Deux callbacks nextTick enregistrés cb1 puis cb2 après un changement d'état",
    "options": [
      "cb2 cb1",
      "Ordre DOM uniquement",
      "Aléatoire",
      "cb1 cb2 FIFO"
    ],
    "correctIndex": 3,
    "explanation": "Les callbacks s'exécutent dans l'ordre d'enregistrement après le flush.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1237,
    "type": "practical",
    "question": "Scénario : le code boucle occupé while(!el.value) après un basculement au lieu d'attendre nextTick. Résultat ?",
    "options": [
      "Bloque la boucle affamant le flush en microtâche, se bloque",
      "Le flush s'exécute quand même",
      "Rend de façon synchrone",
      "Erreur nextTick requis par le compilateur"
    ],
    "correctIndex": 0,
    "explanation": "Bloquer le JS empêche le job de rendu mis en file de s'exécuter.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "reactivity"
    ]
  },
  {
    "id": 1238,
    "type": "practical",
    "question": "Que await nextTick() retourne-t-il/se résout-il après ? Deux sets d'état rapides dans le même tick, le template montre une valeur intermédiaire ?",
    "options": [
      "Première intermédiaire garantie",
      "Valeur finale du DOM flushé",
      "Promesse jamais",
      "Élément toujours"
    ],
    "correctIndex": 1,
    "explanation": "Le flush batch les sets synchrones ; await voit le DOM final pour ce cycle.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick"
    ]
  },
  {
    "id": 1239,
    "type": "practical",
    "question": "Scénario : un test trigger un clic puis asserte immédiatement le texte sans await. Probabilité ?",
    "options": [
      "Toujours mis à jour de façon synchrone",
      "Erreur trigger async interdit",
      "Peut asserter un DOM obsolète jusqu'au flush ; attendez trigger/nextTick",
      "DOM retiré"
    ],
    "correctIndex": 2,
    "explanation": "Le rendu async de Vue exige d'attendre le flush dans les tests.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "testing"
    ]
  },
  {
    "id": 1240,
    "type": "practical",
    "question": "Que journalise n après nextTick(cb journalise n) où n est défini à 1 de façon synchrone ? Le callback voit ?",
    "options": [
      "0",
      "Erreur",
      "undefined",
      "1 (état déjà défini, flush DOM uniquement en attente)"
    ],
    "correctIndex": 3,
    "explanation": "La valeur du ref se met à jour immédiatement ; nextTick concerne le timing du flush DOM, la lecture d'état est courante.",
    "docUrl": "https://vuejs.org/api/general.html",
    "topics": [
      "nextTick",
      "ref"
    ]
  },
  {
    "id": 1241,
    "type": "practical",
    "question": "Pour la route courante /search?q=vue&page=2, que rend route.fullPath ? ``` <script setup> import { useRoute } from \"vue-router\" const route = useRoute() </script> <template>{{ route.fullPath }}</template> ```",
    "options": [
      "/search?q=vue&page=2 (chemin plus chaîne de requête)",
      "/search",
      "q=vue",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "fullPath inclut le chemin et la requête sérialisée (et le hash si présent), contrairement à route.path qui s'arrête à la requête.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1242,
    "type": "practical",
    "question": "Pour la route /users/42, que rend route.params.id dans le template ?",
    "options": [
      "users",
      "42 (paramètre chaîne)",
      "undefined",
      "42 nombre auto"
    ],
    "correctIndex": 1,
    "explanation": "Paramètre de chemin capturé comme chaîne 42.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1243,
    "type": "practical",
    "question": "Scénario :\n\n```\nrouter.push(\"/about\")\n```\n\ndans un handler de clic setup. Effet ?",
    "options": [
      "Recharge la page",
      "Définit uniquement la requête",
      "Navigue SPA vers /about en ajoutant une entrée d'historique",
      "Monte Home"
    ],
    "correctIndex": 2,
    "explanation": "push effectue une navigation côté client.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1244,
    "type": "practical",
    "question": "Pour /posts/9/comments avec le paramètre postId, route.params.postId rend ?",
    "options": [
      "undefined",
      "posts",
      "comments",
      "9"
    ],
    "correctIndex": 3,
    "explanation": "Segment nommé capturé par le nom du motif.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1245,
    "type": "practical",
    "question": "Avec scrollBehavior retournant {top:0}, navigation vers une nouvelle page scroll ?",
    "options": [
      "Réinitialise en haut",
      "Reste sauvegardé",
      "Erreur scrollBehavior",
      "Retour uniquement"
    ],
    "correctIndex": 0,
    "explanation": "L'objet de position retourné s'applique à la navigation.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1246,
    "type": "practical",
    "question": "Scénario : un guard beforeEach retourne {name:\"login\"} lorsque meta.requiresAuth et non authentifié. Navigation vers une page protégée ?",
    "options": [
      "Continue vers la protégée",
      "Redirige vers la route login",
      "Annule blanc",
      "Recharge"
    ],
    "correctIndex": 1,
    "explanation": "Un retour de lieu du guard redirige la navigation.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1247,
    "type": "practical",
    "question": "Que rend la prop id d'un composant de route props:true /users/42 ?",
    "options": [
      "undefined exige useRoute",
      "Objet route",
      "\"42\" prop depuis les params",
      "42 nombre"
    ],
    "correctIndex": 2,
    "explanation": "props:true mappe les params vers les props du composant.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "props"
    ]
  },
  {
    "id": 1248,
    "type": "practical",
    "question": "Scénario :\n\n```\nrouter.replace(\"/login\")\n```\n\ndepuis /protected puis Retour pressé. Va où ?",
    "options": [
      "Protected précédent",
      "Erreur historique",
      "Login encore boucle",
      "Entrée avant protected (replace a écrasé)"
    ],
    "correctIndex": 3,
    "explanation": "replace échange l'entrée d'historique courante plutôt que de pousser.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1249,
    "type": "practical",
    "question": "Une URL inconnue /nope avec un enregistrement catch-all NotFound rend ?",
    "options": [
      "Composant NotFound (catch-all)",
      "Erreur blanche",
      "Redirection Home toujours",
      "Layout parent uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Le motif catch-all capture les non-appariés et rend la route de repli.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router"
    ]
  },
  {
    "id": 1250,
    "type": "practical",
    "question": "Scénario : composant de route paresseux\n\n```\n() => import(\"./Settings.vue\")\n```\n\npremière navigation. Comportement ?",
    "options": [
      "Bundlé initialement toujours",
      "Chunk chargé à la demande puis rendu",
      "Erreur import dynamique de route",
      "SSR uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Une route paresseuse divise le chunk et le charge lorsqu'elle est appariée.",
    "docUrl": "https://router.vuejs.org/guide/",
    "topics": [
      "vue-router",
      "performance"
    ]
  },
  {
    "id": 1251,
    "type": "practical",
    "question": "Que retourne double getter lorsque count vaut 1 ? Getters options Pinia\n\n```\ndouble: s=>s.count*2\n```",
    "options": [
      "1",
      "undefined",
      "2",
      "Erreur syntaxe getter"
    ],
    "correctIndex": 2,
    "explanation": "Le getter dérive 2 depuis l'état count.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1252,
    "type": "practical",
    "question": "Après un clic sur l'action increment, store.n démarre à 0. Le template {{store.n}} rend ?",
    "options": [
      "0 obsolète",
      "undefined",
      "store littéral",
      "1"
    ],
    "correctIndex": 3,
    "explanation": "La mutation d'action met à jour l'état réactif du store.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1253,
    "type": "practical",
    "question": "Que retourne store.double pour count 3 getter s=>s.count*2 ?",
    "options": [
      "6",
      "3",
      "undefined",
      "Source de fonction"
    ],
    "correctIndex": 0,
    "explanation": "Le getter computed depuis l'état retourne 6 accessible comme propriété.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1254,
    "type": "practical",
    "question": "Que rend store.count après inc via count déstructuré storeToRefs ? Count démarre à 3 inc à 4",
    "options": [
      "3 déstructuré obsolète",
      "4 réactif via storeToRefs",
      "Erreur déstructuration d'action",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "storeToRefs maintient l'état réactif lorsqu'il est déstructuré.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1255,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après\n\n```\n$patch({count:5})\n```\n\ndépart 1 ?",
    "options": [
      "1",
      "Erreur patch objet",
      "5 patch fusionné",
      "6"
    ],
    "correctIndex": 2,
    "explanation": "$patch fusionne l'objet dans l'état.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1256,
    "type": "practical",
    "question": "Scénario : deux composants useCounter() même id, A incrémente count. B rend ?",
    "options": [
      "0 copie propre",
      "Réinitialisé",
      "Erreur store dupliqué",
      "Singleton partagé incrémenté"
    ],
    "correctIndex": 3,
    "explanation": "L'id d'un store Pinia est un singleton par application partagé par les consommateurs.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1257,
    "type": "practical",
    "question": "Que fait $reset() sur un store options après que count passe à 9 (initial 0) ?",
    "options": [
      "Retour à l'état initial 0",
      "Reste 9",
      "Désenregistre le store",
      "Vide les getters"
    ],
    "correctIndex": 0,
    "explanation": "$reset réinitialise l'état depuis la fabrique state().",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1258,
    "type": "practical",
    "question": "Scénario : un store setup retourne {count ref(1), doubled computed, inc fn}. Doubled déstructuré dans le template se met-il à jour à inc ?",
    "options": [
      "Non computed détaché",
      "Oui computed réactif depuis le store",
      "Erreur retours store setup",
      "undefined"
    ],
    "correctIndex": 1,
    "explanation": "Les computeds d'un store setup deviennent des getters réactifs chez les consommateurs.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia",
      "computed"
    ]
  },
  {
    "id": 1259,
    "type": "practical",
    "question": "Que se journalise-t-il sur $subscribe lorsqu'une action définit count ? Le callback reçoit mutation + state.",
    "options": [
      "Rien",
      "Événement de route",
      "Callback par changement d'état",
      "Clic DOM"
    ],
    "correctIndex": 2,
    "explanation": "$subscribe observe les mutations du store.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1260,
    "type": "practical",
    "question": "Scénario : déstructuration\n\n```\nconst {count}=useStore()\n```\n\n(sans storeToRefs) puis le store incrémente ailleurs. Liaison count ?",
    "options": [
      "Réactive vivante",
      "Ref auto",
      "Erreur",
      "Instantané obsolète (déstructuration simple)"
    ],
    "correctIndex": 3,
    "explanation": "Une déstructuration simple perd la réactivité ; utilisez storeToRefs pour état/getters.",
    "docUrl": "https://pinia.vuejs.org/introduction.html",
    "topics": [
      "pinia"
    ]
  },
  {
    "id": 1261,
    "type": "practical",
    "question": "Scénario : dans Vue Devtools en développement, une action Pinia incrémente count et la timeline l'enregistre. Cliquer cette entrée de timeline montre ?",
    "options": [
      "La charge de mutation/diff d'état et le contexte d'action pour ce changement de store",
      "Uniquement un horodatage sans détail",
      "Le CSS construit",
      "Une liste de routes"
    ],
    "correctIndex": 0,
    "explanation": "Les entrées de timeline des mutations Pinia dans Devtools se développent vers les détails de mutation, permettant de tracer quelle action a changé l'état et comment.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "pinia"
    ]
  },
  {
    "id": 1262,
    "type": "practical",
    "question": "Quel état est montré pour un composant sélectionné count ref(2) ? Panneau d'état de l'inspecteur Devtools",
    "options": [
      "Rien en prod",
      "count 2 éditable en dev",
      "Source du template",
      "Route uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Devtools lit l'état setup vivant du composant sélectionné.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1263,
    "type": "practical",
    "question": "Scénario : le dev édite un ref de 2 à 7 dans le panneau d'état Devtools. L'application rend ?",
    "options": [
      "2 obsolète",
      "Se recharge",
      "7 immédiatement (écriture en retour vivante)",
      "Erreur panneau readonly"
    ],
    "correctIndex": 2,
    "explanation": "Les éditions Devtools modifient l'état vivant de l'instance visible dans l'application.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "ref"
    ]
  },
  {
    "id": 1264,
    "type": "practical",
    "question": "Un développeur clique un événement de composant dans la timeline. Information supplémentaire montrée ?",
    "options": [
      "Uniquement l'horodatage",
      "Corps réseau",
      "CSS",
      "Nom d'événement, charge et contexte composant/source"
    ],
    "correctIndex": 3,
    "explanation": "Les entrées d'événements de timeline se développent vers charge/détail pour les emits.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "emits"
    ]
  },
  {
    "id": 1265,
    "type": "practical",
    "question": "Scénario : survol d'un élément DOM avec le picker Devtools identifiant le composant. Résultat ?",
    "options": [
      "Met en surbrillance/sélectionne l'instance du composant détenteur dans l'arbre",
      "Rien",
      "Édite le fichier",
      "Recharge"
    ],
    "correctIndex": 0,
    "explanation": "Le picker mappe le nœud DOM vers l'instance de composant.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1266,
    "type": "practical",
    "question": "Scénario : une application de build de production ouverte avec l'extension Vue Devtools. Arbre de composants ?",
    "options": [
      "État vivant complet",
      "Non attaché (le build prod manque l'instrumentation du hook dev)",
      "CSS partiel",
      "Arbre SSR"
    ],
    "correctIndex": 1,
    "explanation": "Devtools a besoin du hook de build de développement ; la prod le retire.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools"
    ]
  },
  {
    "id": 1267,
    "type": "practical",
    "question": "Que montrent les Devtools pour les props d'un enfant sélectionné title=\"Hi\" count setup ?",
    "options": [
      "Uniquement les attributs DOM",
      "Les paramètres de route",
      "Valeurs des props plus panneau d'état setup/inject",
      "Source des slots uniquement"
    ],
    "correctIndex": 2,
    "explanation": "Les panneaux de l'inspecteur exposent props et données réactives séparément.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 1268,
    "type": "practical",
    "question": "Scénario : des mutations de store Pinia pendant l'utilisation de l'app en dev. Timeline Devtools ?",
    "options": [
      "Invisible",
      "Journaux de build",
      "Uniquement les erreurs",
      "Événements de mutation de store enregistrés/inspectables"
    ],
    "correctIndex": 3,
    "explanation": "L'intégration Pinia surface actions/mutations de store dans Devtools.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "pinia"
    ]
  },
  {
    "id": 1269,
    "type": "practical",
    "question": "Que se passe-t-il en éditant une prop dans Devtools puis le parent re-rend une nouvelle valeur ?",
    "options": [
      "La nouvelle valeur du parent écrase l'édition d'inspection locale",
      "L'édition écrase définitivement le parent",
      "Le fichier source change",
      "Erreur"
    ],
    "correctIndex": 0,
    "explanation": "Les props restent propriété du parent ; une édition dev est une vue d'instance temporaire.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "props"
    ]
  },
  {
    "id": 1270,
    "type": "practical",
    "question": "Scénario : un enfant KeepAlive désactivé inspecté dans l'état de l'arbre Devtools. Montre ?",
    "options": [
      "Instance supprimée",
      "État d'instance désactivée préservé",
      "DOM body",
      "Erreur"
    ],
    "correctIndex": 1,
    "explanation": "Les instances mises en cache restent inspectables pendant leur parking.",
    "docUrl": "https://devtools.vuejs.org/guide/installation",
    "topics": [
      "devtools",
      "keep-alive"
    ]
  },
  {
    "id": 1271,
    "type": "practical",
    "question": "Que retourne wrapper.text() ?\n\n```\nmount({template:\"<p>Hello</p>\"}).text()\n```",
    "options": [
      "undefined",
      "<p>Hello</p> balisage",
      "Hello",
      "Erreur mount"
    ],
    "correctIndex": 2,
    "explanation": "text() retourne le contenu texte rendu délesté des balises.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1272,
    "type": "practical",
    "question": "Que vérifie ce test ? ``` await w.get(\"button\").trigger(\"click\"); expect(w.text()).toContain(\"1\") ``` Le compteur incrémente au clic",
    "options": [
      "Montage uniquement",
      "Charge d'emit",
      "Défaut de prop",
      "Un clic incrémente l'affichage pour contenir 1"
    ],
    "correctIndex": 3,
    "explanation": "Trigger clic puis assertion vérifie que la mise à jour d'état est rendue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1273,
    "type": "practical",
    "question": "Que\n\n```\nfindAll(\"li\").length\n```\n\nretourne-t-il après un montage de template ul avec li a,b,c ?",
    "options": [
      "3",
      "0",
      "undefined",
      "Erreur findAll"
    ],
    "correctIndex": 0,
    "explanation": "Trois éléments li appariés.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1274,
    "type": "practical",
    "question": "Que\n\n```\nwrapper.find(\"input\").setValue(\"hi\")\n```\n\nfait-il sur un input texte à modèle lié ?",
    "options": [
      "Uniquement valeur DOM sans modèle",
      "Définit la valeur, dispatche l'input, le modèle se met à jour (attendu)",
      "Monte le composant",
      "Émet un clic"
    ],
    "correctIndex": 1,
    "explanation": "setValue simule un événement de saisie utilisateur mettant à jour v-model.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "forms"
    ]
  },
  {
    "id": 1275,
    "type": "practical",
    "question": "Scénario : shallowMount d'un parent avec un enfant Heavy. Child dans le DOM ?",
    "options": [
      "Vrai Heavy rendu",
      "Erreur shallow",
      "Placeholder stub (enfants remplacés)",
      "Vrai et stub tous deux"
    ],
    "correctIndex": 2,
    "explanation": "shallowMount remplace les composants enfants par des stubs par défaut.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1276,
    "type": "practical",
    "question": "Que contient emitted(\"save\") après un emit save(7) une fois ?",
    "options": [
      "undefined",
      "true",
      "7 nu",
      "[[7]] tableau de tableaux d'arguments"
    ],
    "correctIndex": 3,
    "explanation": "emitted retourne des tableaux d'arguments par emit.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "emits"
    ]
  },
  {
    "id": 1277,
    "type": "practical",
    "question": "Scénario : await wrapper.trigger(\"click\") puis expect texte mis à jour. Pourquoi await ?",
    "options": [
      "Flushe le rendu nextTick avant l'assertion",
      "Trigger toujours DOM synchrone",
      "Attend le réseau",
      "Remplace les enfants par des stubs"
    ],
    "correctIndex": 0,
    "explanation": "Attendre trigger s'aligne avec la mise à jour asynchrone de Vue.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "nextTick"
    ]
  },
  {
    "id": 1278,
    "type": "practical",
    "question": "Que permet un mount avec global.plugins [pinia] pour un composant utilisant un store ?",
    "options": [
      "Rien",
      "L'injection de store fonctionne dans l'arbre de test",
      "Réinitialisation CSS",
      "Routeur uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Les plugins de mount reproduisent le setup app.use.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "pinia"
    ]
  },
  {
    "id": 1279,
    "type": "practical",
    "question": "Scénario :\n\n```\nwrapper.find(\".missing\").exists()\n```\n\nlorsqu'absent ?",
    "options": [
      "Lève",
      "true",
      "false",
      "undefined erreur de wrapper uniquement à l'accès"
    ],
    "correctIndex": 2,
    "explanation": "exists() signale en sécurité une absence sans lever.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing"
    ]
  },
  {
    "id": 1280,
    "type": "practical",
    "question": "Que\n\n```\nsetProps({count:2})\n```\n\nfait-il au composant racine de test ?",
    "options": [
      "Clique le bouton",
      "Monte une nouvelle app",
      "Mute les données internes",
      "Re-rend la racine avec la nouvelle prop count"
    ],
    "correctIndex": 3,
    "explanation": "setProps simule une mise à jour de prop du parent.",
    "docUrl": "https://vuejs.org/guide/scaling-up/testing.html",
    "topics": [
      "testing",
      "props"
    ]
  },
  {
    "id": 1281,
    "type": "practical",
    "question": "Quelle chaîne est assignée à html ? ``` createSSRApp({data:()=>({msg:\"hi\"}), template:\"<p>{{msg}}</p>\"}) renderToString ```",
    "options": [
      "<p>hi</p>",
      "msg littéral",
      "undefined",
      "Objet app Vue"
    ],
    "correctIndex": 0,
    "explanation": "renderToString sérialise le HTML rendu avec les données interpolées.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1282,
    "type": "practical",
    "question": "Que renderToString retourne-t-il pour un paragraphe App côté serveur ?",
    "options": [
      "Promesse bundle client",
      "Chaîne HTML (attendue)",
      "Élément DOM",
      "État JSON uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le renderer SSR produit une chaîne HTML pour la réponse.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1283,
    "type": "practical",
    "question": "HTML serveur\n\n```\n<p>server</p>,\n```\n\nmsg client ref \"client\" template d'hydratation même p. Premier rendu client avant hydratation ?",
    "options": [
      "Le client remplace instantanément par client, serveur ignoré",
      "Le texte serveur devient la valeur du ref",
      "L'hydratation attend le texte serveur ; avertissement d'écart/re-rendu s'il diffère",
      "Erreur toujours"
    ],
    "correctIndex": 2,
    "explanation": "L'hydratation adopte le DOM serveur ; une sortie client initiale différente s'écarte.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1284,
    "type": "practical",
    "question": "Quelle chaîne html contient msg \"server\" data rendu serveur ?",
    "options": [
      "client",
      "undefined",
      "{{msg}}",
      "server"
    ],
    "correctIndex": 3,
    "explanation": "Les données serveur se sérialisent dans le HTML.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1285,
    "type": "practical",
    "question": "Scénario : le serveur récupère user, la page doit transférer quoi au client pour correspondre à l'hydratation ?",
    "options": [
      "Charge/état user récupéré intégré",
      "Rien re-récupération flash",
      "Route uniquement",
      "Bundle CSS"
    ],
    "correctIndex": 0,
    "explanation": "Une charge sérialisée laisse le client rendre une sortie initiale identique.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1286,
    "type": "practical",
    "question": "Un horodatage serveur diffère de l'hydratation client Date.now() template. Vue fait ?",
    "options": [
      "Accepte silencieusement idéalement",
      "Avertissement d'écart et le client re-rend le nœud concerné",
      "Utilise le serveur pour toujours",
      "Erreur prod toujours"
    ],
    "correctIndex": 1,
    "explanation": "Une divergence temporelle est un écart d'hydratation classique.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr"
    ]
  },
  {
    "id": 1287,
    "type": "practical",
    "question": "Scénario : onServerPrefetch attend une récupération définissant un ref, renderToString. HTML inclut ?",
    "options": [
      "Loading uniquement",
      "Vide",
      "Données récupérées rendues (prefetch attendu)",
      "Re-récupération client nécessaire au premier paint"
    ],
    "correctIndex": 2,
    "explanation": "Les promesses de prefetch serveur se résolvent avant la sérialisation.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 1288,
    "type": "practical",
    "question": "Que devient le hook onMounted pendant un renderToString serveur ?",
    "options": [
      "S'exécute côté serveur",
      "Erreur SSR",
      "S'exécute deux fois",
      "Ne s'exécute pas (hook DOM client uniquement)"
    ],
    "correctIndex": 3,
    "explanation": "Aucun DOM côté serveur ; mounted est réservé au client.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "lifecycle"
    ]
  },
  {
    "id": 1289,
    "type": "practical",
    "question": "Scénario : deux requêtes SSR concurrentes partagent un objet store singleton de module muté par utilisateur. Risque ?",
    "options": [
      "Fuite inter-requêtes — utilisez une fabrique app/store par requête",
      "Aucun",
      "Plus rapide",
      "L'hydratation corrige"
    ],
    "correctIndex": 0,
    "explanation": "Un serveur durable doit isoler l'état par requête.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "pinia"
    ]
  },
  {
    "id": 1290,
    "type": "practical",
    "question": "SSR en streaming avec une frontière Suspense lente : le premier chunk envoyé contient ?",
    "options": [
      "Toute la page bloquée",
      "Sections prêtes/fallback diffusés progressivement",
      "Uniquement une erreur",
      "Rien jusqu'à résolution du lent"
    ],
    "correctIndex": 1,
    "explanation": "Les streams pipeable/readable flushent tôt les segments prêts.",
    "docUrl": "https://vuejs.org/guide/scaling-up/ssr.html",
    "topics": [
      "ssr",
      "suspense"
    ]
  },
  {
    "id": 1291,
    "type": "practical",
    "question": "Étant donné pages/about.vue template <h1>About</h1>, quelle route Nuxt est générée ?",
    "options": [
      "about.vue",
      "/pages/about",
      "/about",
      "Erreur route manuelle requise"
    ],
    "correctIndex": 2,
    "explanation": "Le chemin de fichier sous pages/ se mappe vers la route /about.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1292,
    "type": "practical",
    "question": "Quelle URL pages/users/[id].vue gère-t-il pour id 42 ?",
    "options": [
      "/users/[id] littéral",
      "/pages/users/42",
      "/users?id=42 requête",
      "/users/42 dynamique"
    ],
    "correctIndex": 3,
    "explanation": "Le segment entre crochets devient un paramètre de route.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 1293,
    "type": "practical",
    "question": "Scénario : une page utilise useFetch pour un titre côté serveur. Le client hydraté fait ?",
    "options": [
      "Réutilise la charge transférée, aucune récupération initiale dupliquée",
      "Récupère à nouveau en double toujours",
      "Erreur useFetch SSR",
      "Rend loading pour toujours"
    ],
    "correctIndex": 0,
    "explanation": "Le payload Nuxt transporte les données récupérées jusqu'à l'hydratation.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 1294,
    "type": "practical",
    "question": "Quel fichier crée le motif de route /users/42 dans Nuxt3/4 ?",
    "options": [
      "pages/users/index.vue",
      "pages/users/[id].vue",
      "Config de route app.vue",
      "router.ts manuel"
    ],
    "correctIndex": 1,
    "explanation": "Un fichier dynamique entre crochets génère une route paramétrée.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1295,
    "type": "practical",
    "question": "Scénario : layouts/default.vue avec en-tête + <slot/> NuxtLayout, les pages naviguent. En-tête ?",
    "options": [
      "Se remonte à chaque page",
      "Erreur layout",
      "Persiste à travers les pages",
      "Uniquement home"
    ],
    "correctIndex": 2,
    "explanation": "Le layout enveloppe la page et persiste le shell.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1296,
    "type": "practical",
    "question": "Quel endpoint server/api/hello.get.ts crée-t-il ?",
    "options": [
      "Page /hello",
      "Middleware",
      "Composant",
      "API Nitro GET /api/hello"
    ],
    "correctIndex": 3,
    "explanation": "Les fichiers server/api se mappent vers des routes API par suffixe de méthode.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1297,
    "type": "practical",
    "question": "Scénario :\n\n```\nuseState(\"count\",()=>0)\n```\n\nle serveur incrémente puis hydrate. Count initial client ?",
    "options": [
      "Valeur serveur depuis la charge",
      "0 réinitialisé",
      "undefined",
      "Erreur useState SSR"
    ],
    "correctIndex": 0,
    "explanation": "useState sérialise l'état serveur au client.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "ssr"
    ]
  },
  {
    "id": 1298,
    "type": "practical",
    "question": "Que\n\n```\nnavigateTo(\"/login\",{replace:true})\n```\n\ndans un middleware fait-il ?",
    "options": [
      "Pousse dans l'historique",
      "Redirige en remplaçant l'entrée courante vers login",
      "Recharge le serveur",
      "Définit uniquement un cookie"
    ],
    "correctIndex": 1,
    "explanation": "navigateTo effectue une navigation/redirection universelle.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 1299,
    "type": "practical",
    "question": "Scénario : app.vue contient\n\n```\n<NuxtPage/>\n```\n\nsans router-view manuel. La page routée se rend ?",
    "options": [
      "Rien NuxtPage faux",
      "Erreur routeur manquant",
      "Page appariée dans le shell de l'app",
      "Uniquement le layout"
    ],
    "correctIndex": 2,
    "explanation": "NuxtPage est l'outlet routé dans la racine Nuxt.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1300,
    "type": "practical",
    "question": "Auto-import : utiliser ref/computed dans une page Nuxt sans imports fonctionne parce que ?",
    "options": [
      "Globaux fuités",
      "Uniquement les tests",
      "Le plugin Vue injecte",
      "L'auto-import Nuxt enregistre les API du framework"
    ],
    "correctIndex": 3,
    "explanation": "Nuxt auto-importe les composables/utilitaires connus.",
    "docUrl": "https://nuxt.com/docs/4.x/getting-started/introduction",
    "topics": [
      "nuxt"
    ]
  },
  {
    "id": 1301,
    "type": "practical",
    "question": "Pendant le dev Vite, que journalise-t-il ? ``` <script> console.log(import.meta.env.MODE) </script> ``` exécuté via vite dev",
    "options": [
      "development",
      "production",
      "test",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Le MODE du serveur dev est development.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1302,
    "type": "practical",
    "question": "Avec .env VITE_TITLE=Shop, que journalise en dev console.log(import.meta.env.VITE_TITLE) ?",
    "options": [
      "undefined secret bloqué",
      "Shop variable préfixée exposée",
      "Erreur env dans le navigateur",
      "production"
    ],
    "correctIndex": 1,
    "explanation": "Les variables préfixées VITE_ sont exposées au client via import.meta.env.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1303,
    "type": "practical",
    "question": "Scénario : un développeur édite le template d'un SFC dans une page ouverte en dev Vite. HMR du plugin Vue ?",
    "options": [
      "Rechargement complet toujours perdant l'état",
      "Reconstruit tout le bundle",
      "Met à jour à chaud le template en préservant l'état lorsque possible",
      "Erreur plugin manquant"
    ],
    "correctIndex": 2,
    "explanation": "Le HMR SFC Vue patche les blocs modifiés sur place.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 1304,
    "type": "practical",
    "question": "Que fait Vite lorsque le script setup d'un SFC change en dev (frontière de mise à jour à chaud) ?",
    "options": [
      "Rien",
      "Redémarrage serveur requis manuellement",
      "Crash complet de la page",
      "Met à jour le module/composant en préservant l'état lorsque possible via HMR"
    ],
    "correctIndex": 3,
    "explanation": "Le HMR applique des mises à jour de modules sans rechargement complet pour les changements compatibles.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1305,
    "type": "practical",
    "question": "Scénario : vite build base \"./\" projet déployé sous /game/. URL d'assets dans l'index dist ?",
    "options": [
      "./assets/... relatif résolu sous le sous-chemin",
      "/assets/... racine absolue cassée",
      "http://localhost assets",
      "Aucun asset"
    ],
    "correctIndex": 0,
    "explanation": "Une base relative émet des chemins d'assets portables pour des déploiements en sous-chemin.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1306,
    "type": "practical",
    "question": "Scénario : un composant de route importé dynamiquement chunk Settings. Le bundle initial inclut-il Settings ?",
    "options": [
      "Oui toujours",
      "Non chunk séparé chargé à la navigation",
      "Uniquement SSR",
      "Erreur routes dynamiques"
    ],
    "correctIndex": 1,
    "explanation": "Le code splitting diffère le chunk paresseux.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "vue-router"
    ]
  },
  {
    "id": 1307,
    "type": "practical",
    "question": "Que vaut import.meta.env.PROD dans un build de production vite ?",
    "options": [
      "false",
      "chaîne development",
      "true",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "Les flags de mode sont remplacés statiquement au build/dev.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1308,
    "type": "practical",
    "question": "Scénario : secret API_KEY dans .env (aucun préfixe), le client journalise import.meta.env.API_KEY. Résultat ?",
    "options": [
      "Valeur secrète exposée",
      "Journalisé côté serveur uniquement",
      "Erreur build",
      "undefined (non préfixé VITE_, bloqué du client)"
    ],
    "correctIndex": 3,
    "explanation": "Seules les variables VITE_ atteignent le bundle navigateur, protégeant les secrets par défaut.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1309,
    "type": "practical",
    "question": "Que sert vite preview ?",
    "options": [
      "Build dist de production localement",
      "Transformations dev src en direct",
      "Les tests",
      "SSR Node uniquement"
    ],
    "correctIndex": 0,
    "explanation": "Preview héberge la sortie construite pour vérifier l'artefact de déploiement.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite"
    ]
  },
  {
    "id": 1310,
    "type": "practical",
    "question": "Scénario : config @vitejs/plugin-vue manquante, import d'un SFC .vue en dev Vite. Le navigateur reçoit ?",
    "options": [
      "Module compilé via le plugin Vue officiel attendu",
      "Texte SFC brut que le navigateur ne peut pas exécuter",
      "HTML uniquement",
      "Erreur uniquement en prod"
    ],
    "correctIndex": 1,
    "explanation": "Le plugin Vue transforme les blocs SFC en modules JS pour le navigateur/dev et Rollup.",
    "docUrl": "https://vuejs.org/guide/scaling-up/tooling.html",
    "topics": [
      "vite",
      "sfc"
    ]
  },
  {
    "id": 1311,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après la mutation imbriquée plus triggerRef ? ``` <script setup> import { shallowRef, triggerRef } from \"vue\" const s = shallowRef({ n: 1 }) s.value.n = 2; triggerRef(s) </script> <template><p>{{ s.n }}</p></template> ```",
    "options": [
      "1 (triggerRef ne peut pas forcer les mises à jour)",
      "Erreur : triggerRef est réservé au ref",
      "2 (le déclenchement manuel notifie les dépendants du changement sur place)",
      "undefined"
    ],
    "correctIndex": 2,
    "explanation": "triggerRef notifie manuellement les dépendants d'un ref, ce qui est l'échappatoire pour annoncer des mutations sur place de valeurs superficielles.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 1312,
    "type": "practical",
    "question": "Que s'affiche après un clic ? ``` <p v-once>{{n}}</p><button @click=\"n++\">+</button> ``` n démarre à 0",
    "options": [
      "1 mis à jour",
      "Erreur v-once clic",
      "n littéral",
      "0 figé une fois"
    ],
    "correctIndex": 3,
    "explanation": "Un sous-arbre v-once ne se met jamais à jour après le premier rendu.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1313,
    "type": "practical",
    "question": "Qu'est-ce qui se rend ? ``` const s=reactive({obj:markRaw({n:1})}) <template>{{s.obj.n}}</template> ``` puis s.obj.n=2 externe",
    "options": [
      "Lit 2 comme mutation simple mais aucune notification suivie depuis obj lui-même",
      "Mise à jour suivie garantie",
      "Erreur rendu markRaw",
      "undefined"
    ],
    "correctIndex": 0,
    "explanation": "Un objet markRaw reste non proxifié ; les lectures voient la mutation, les effets à l'intérieur ne sont pas suivis.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 1314,
    "type": "practical",
    "question": "Quelle mutation shallowReactive suit-il ? ``` const s=shallowReactive({nested:{n:1},top:1}) ``` s.top=2 versus s.nested.n=2",
    "options": [
      "Les deux en profondeur",
      "Uniquement top de premier niveau",
      "Uniquement nested",
      "Aucune des deux"
    ],
    "correctIndex": 1,
    "explanation": "Shallow reactive proxifie uniquement la racine.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "reactive"
    ]
  },
  {
    "id": 1315,
    "type": "practical",
    "question": "Qu'est-ce qui se rend après le remplacement de .value ? ``` const list=shallowRef([{id:1},{id:2}]) list.value=[{id:9}] <template>{{list[0].id}}</template> ```",
    "options": [
      "1 obsolète",
      "Erreur tableaux shallow",
      "9 le remplacement déclenche",
      "list littéral"
    ],
    "correctIndex": 2,
    "explanation": "Remplacer la valeur d'un shallowRef est un déclenchement suivi.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "ref"
    ]
  },
  {
    "id": 1316,
    "type": "practical",
    "question": "Scénario : un bloc d'en-tête statique dans une page fréquemment re-rendue avec hoisting du compilateur. Vnodes d'en-tête par rendu ?",
    "options": [
      "Recréés à chaque fois",
      "Retiré",
      "Serveur uniquement",
      "Créé une fois hissé et réutilisé"
    ],
    "correctIndex": 3,
    "explanation": "Le hoisting statique évite de recréer des sous-arbres vnode inchangés.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1317,
    "type": "practical",
    "question": "Que fait v-memo ici ? ``` <div v-memo=\"[user.id]\">{{ expensive(user) }}</div> ``` le parent re-rend user même id nouvelle référence",
    "options": [
      "Saute le patch du sous-arbre tant que les dépendances memo sont inchangées",
      "Recalcule toujours",
      "Supprime le sous-arbre",
      "Erreur v-memo exige une key"
    ],
    "correctIndex": 0,
    "explanation": "Des dépendances memo inchangées réutilisent le sous-arbre précédent malgré le rendu du parent.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance"
    ]
  },
  {
    "id": 1318,
    "type": "practical",
    "question": "Scénario : 10k lignes toutes rendues v-for causant un scroll saccadé. Meilleur correctif perf ?",
    "options": [
      "v-once partout",
      "Virtualiser uniquement les lignes visibles",
      "Désactiver la réactivité",
      "CSS uniquement"
    ],
    "correctIndex": 1,
    "explanation": "Le windowing borne les lignes DOM montées pour les énormes listes.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "v-for"
    ]
  },
  {
    "id": 1319,
    "type": "practical",
    "question": "Scénario : une route Settings lourde importée statiquement dans le bundle principal, chargement initial lent. Correctif ?",
    "options": [
      "markRaw route",
      "v-once bundle",
      "Diviser le composant de route par import dynamique paresseux",
      "Désactiver HMR"
    ],
    "correctIndex": 2,
    "explanation": "Des chunks paresseux diffèrent le code lourd de route jusqu'à la navigation.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "vite"
    ]
  },
  {
    "id": 1320,
    "type": "practical",
    "question": "Scénario : un template appelle inline une méthode de filtre coûteuse à chaque rendu avec des changements d'état sans rapport. Mieux ?",
    "options": [
      "Garder la méthode",
      "Teleport",
      "v-html",
      "Liste filtrée mise en cache par computed"
    ],
    "correctIndex": 3,
    "explanation": "Computed met en cache la dérivation jusqu'au changement des dépendances versus une méthode par rendu.",
    "docUrl": "https://vuejs.org/guide/best-practices/performance.html",
    "topics": [
      "performance",
      "computed"
    ]
  }
];
