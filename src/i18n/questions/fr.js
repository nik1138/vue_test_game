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
  }
];
