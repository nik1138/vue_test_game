// Vue questions (fr), from the standalone question bank.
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
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(0)\ncount.value++\n</script>\n<template>{{ count }}</template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\nstate.n += 2\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(2)\nconst double = computed(() => n.value * 2)\nn.value = 3\n</script>\n<template>{{ double }}</template>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (value) => console.log(value))\nn.value = 1\n</script>",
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
    "question": "Pendant le rendu initial, qu'est-ce qui est journalisé ?\n<script setup>\nimport { onMounted, onUpdated } from \"vue\"\nonMounted(() => console.log(\"mounted\"))\nonUpdated(() => console.log(\"updated\"))\n</script>\n<template><div /></template>",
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
    "question": "Étant donné ce Child utilisé comme <Child title=\"Hello\" />, qu'est-ce qui est affiché ?\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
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
    "question": "Que reçoit l'écouteur du parent ?\n<script setup>\nconst emit = defineEmits([\"inc\"])\nemit(\"inc\", 2)\n</script>\n<template />",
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
    "question": "Un parent rend <Child>Hello</Child>. Qu'affiche ce Child ?\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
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
    "question": "Que retourne inject(\"theme\", \"light\") dans un descendant ?\n<script setup>\nimport { provide } from \"vue\"\nprovide(\"theme\", \"dark\")\n</script>",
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
    "question": "Après inc(), que vaut n.value ?\n<script setup>\nimport { ref } from \"vue\"\nfunction useCounter() {\n  const n = ref(0)\n  return { n, inc: () => n.value++ }\n}\nconst { n, inc } = useCounter()\ninc()\n</script>",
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
    "question": "Quel élément reste dans le DOM ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template>\n  <div v-if=\"show\">A</div>\n  <div v-show=\"show\">B</div>\n</template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}:{{ item }}</span></template>",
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
    "question": "Qu'est-ce qui est affiché après un clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n += 1\">{{ n }}</button></template>",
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
    "question": "Quel attribut class est rendu ?\n<script setup>\nimport { ref } from \"vue\"\nconst active = ref(true)\n</script>\n<template><div :class=\"{ active, hidden: false }\">X</div></template>",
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
    "question": "Après que l'utilisateur a tapé yo dans l'input, que rend le paragraphe ?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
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
    "question": "Où le nœud DOM du paragraphe est-il inséré ?\n<script setup>\n</script>\n<template><Teleport to=\"body\"><p>Moved</p></Teleport></template>",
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
    "question": "Lorsque la vue passe à un autre composant, que devient l'ancien composant ?\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"Alpha\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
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
    "question": "Lorsque show passe de false à true, quelles classes sont ajoutées au départ ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><Transition><div v-if=\"show\">Hi</div></Transition></template>",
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
    "question": "Que rend le paragraphe ?\n<script setup>\nconst vReady = { mounted(el) { el.textContent = \"ready\" } }\n</script>\n<template><p v-ready>wait</p></template>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { nextTick, ref } from \"vue\"\nconst el = ref(null)\nconst msg = ref(\"a\")\nmsg.value = \"b\"\nawait nextTick()\nconsole.log(el.value.textContent)\n</script>\n<template><p ref=\"el\">{{ msg }}</p></template>",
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
    "question": "Que vaut state.n après n++ ?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = state\nn++\n</script>",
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
    "question": "Que vaut state.n après l'incrémentation ?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 0 })\nconst { n } = toRefs(state)\nn.value++\n</script>",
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
    "question": "Que vaut original.n après la tentative de mutation ?\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst ro = readonly(original)\nro.n = 2\n</script>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>",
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
    "question": "Quelle est la sortie console complète ?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst doubled = computed(() => n.value * 2)\nconsole.log(doubled.value, doubled.value)\nn.value = 2\nconsole.log(doubled.value)\n</script>",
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
    "question": "Quelle est la valeur finale affichée ?\n<script>\nexport default {\n  data() { return { count: 0 } },\n  mounted() { this.count++ }\n}\n</script>\n<template>{{ count }}</template>",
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
    "question": "Un parent rend ce Child sans prop title. Que se passe-t-il en développement ?\n<script setup>\ndefineProps({ title: { type: String, required: true } })\n</script>\n<template>{{ title }}</template>",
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
    "question": "Que se passe-t-il en développement ?\n<script setup>\nconst emit = defineEmits({ save: (payload) => typeof payload === \"string\" })\nemit(\"save\", 42)\n</script>\n<template />",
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
    "question": "Quelle valeur est injectée ?\n<script setup>\nimport { inject } from \"vue\"\nconst value = inject(\"missing\", \"fallback\")\nconsole.log(value)\n</script>",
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
    "question": "Qu'est-ce qui est affiché pendant la résolution de Async ?\n<script setup>\nimport Async from \"./Async.vue\"\n</script>\n<template>\n  <Suspense>\n    <template #default><Async /></template>\n    <template #fallback><p>Loading</p></template>\n  </Suspense>\n</template>",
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
    "question": "Quel événement cet enfant émet-il lorsque l'input change ?\n<script setup>\nconst props = defineProps([\"modelValue\"])\nconst emit = defineEmits([\"update:modelValue\"])\nfunction onInput(e) { emit(\"update:modelValue\", e.target.value) }\n</script>\n<template><input :value=\"props.modelValue\" @input=\"onInput\"></template>",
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
    "question": "Pour la route actuelle /about, qu'est-ce qui est affiché ?\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template>{{ route.path }}</template>",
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
    "question": "Que retourne le getter double lorsque count vaut 1 ?\n<script>\nimport { defineStore } from \"pinia\"\nexport const useCounterStore = defineStore(\"counter\", {\n  state: () => ({ count: 1 }),\n  getters: { double: (state) => state.count * 2 }\n})\n</script>",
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
    "question": "Dans un test Vue Test Utils, que retourne wrapper.text() ?\n<script>\nimport { mount } from \"@vue/test-utils\"\nconst wrapper = mount({ template: \"<p>Hello</p>\" })\n</script>",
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
    "question": "Quelle chaîne est assignée à html ?\n<script>\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst app = createSSRApp({ data: () => ({ msg: \"hi\" }), template: \"<p>{{ msg }}</p>\" })\nconst html = await renderToString(app)\n</script>",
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
    "question": "Étant donné ce fichier à l'emplacement pages/about.vue, quelle route Nuxt est générée ?\n<template><h1>About</h1></template>",
    "options": [
      "/pages/about",
      "/page/about",
      "about",
      "/about"
    ],
    "correctIndex": 3,
    "explanation": "Le routage basé sur les fichiers de Nuxt associe pages/about.vue à la route /about. Le chemin du fichier sous pages détermine le chemin URL.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 87,
    "type": "practical",
    "question": "Pendant l'exécution du serveur de développement Vite, qu'est-ce qui est journalisé ?\n<script>\nconsole.log(import.meta.env.MODE)\n</script>",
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
    "question": "Cette mutation déclenche-t-elle un nouveau rendu de shallowRef ?\n<script setup>\nimport { shallowRef } from \"vue\"\nconst state = shallowRef({ n: 1 })\nstate.value.n = 2\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "Quel count est affiché ?\n<script>\nconst mixin = { data: () => ({ count: 1 }) }\nexport default {\n  mixins: [mixin],\n  data: () => ({ count: 2 }),\n  template: \"{{ count }}\"\n}\n</script>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nconst greet = (name) => \"Hello \" + name\n</script>\n<template>{{ greet(\"Vue\") }}</template>",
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
    "question": "Que fait le gestionnaire de clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.stop.prevent=\"n++\">Go</button></template>",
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
    "question": "Quels attributs sont rendus sur le div ?\n<script setup>\nconst attrs = { id: \"box\", title: \"Tip\" }\n</script>\n<template><div v-bind=\"attrs\">X</div></template>",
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
    "question": "Quel paragraphe est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst score = ref(60)\n</script>\n<template>\n  <p v-if=\"score >= 90\">A</p>\n  <p v-else-if=\"score >= 60\">B</p>\n  <p v-else>C</p>\n</template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst nums = ref([3, 1, 2])\n</script>\n<template><span v-for=\"n in [...nums].sort((a, b) => a - b)\">{{ n }}</span></template>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst state = reactive({ nested: { n: 1 } })\nwatch(state, () => console.log(\"changed\"), { deep: true })\nstate.nested.n = 2\n</script>",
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
    "question": "Quand clearInterval est-il appelé ?\n<script setup>\nimport { onMounted, onUnmounted } from \"vue\"\nlet id\nonMounted(() => { id = setInterval(() => {}, 1000) })\nonUnmounted(() => clearInterval(id))\n</script>",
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
    "question": "Que rend un descendant qui injecte ce même ref ?\n<script setup>\nimport { provide, ref } from \"vue\"\nconst count = ref(0)\nprovide(\"count\", count)\ncount.value++\n</script>\n<template>{{ count }}</template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { reactive, ref } from \"vue\"\nconst state = reactive({ n: ref(1) })\nstate.n++\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "Quel nom de composant apparaît dans Vue Devtools ?\n<script setup>\ndefineOptions({ name: \"UserCard\" })\n</script>\n<template><article /></template>",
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
    "question": "Que rend le paragraphe après un clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template>\n  <p v-once>{{ n }}</p>\n  <button @click=\"n++\">+</button>\n</template>",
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
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-if=\"show\">Visible</p><p v-else>Hidden</p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(item, i) in items\" :key=\"i\">{{ i }}{{ item }}</span></template>",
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
    "question": "Après que l'utilisateur a saisi hi dans le champ, qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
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
    "question": "Qu'est-ce qui est affiché après un clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"n++\">{{ n }}</button></template>",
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
    "question": "Quelle classe figure sur la div ?\n<script setup>\nconst active = true\nconst error = false\n</script>\n<template><div :class=\"{ active, error }\">x</div></template>",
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
    "question": "Quel est le style en ligne ?\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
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
    "question": "Avec les cases à cocher A et C cochées, que contient picked ?\n<script setup>\nimport { ref } from \"vue\"\nconst picked = ref([])\n</script>\n<template><input type=\"checkbox\" value=\"A\" v-model=\"picked\"><input type=\"checkbox\" value=\"C\" v-model=\"picked\"></template>",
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
    "question": "Où le span apparaît-il dans le DOM ?\n<script setup>\n</script>\n<template><Teleport to=\"body\"><span>Hi</span></Teleport></template>",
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
    "question": "Qu'est-ce qui est affiché pendant la résolution du composant enfant asynchrone ?\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./A.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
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
    "question": "Quand show passe à false, qu'est-ce qui est journalisé ?\n<script setup>\nimport { ref, onDeactivated, onUnmounted } from \"vue\"\nconst show = ref(true)\nonDeactivated(() => console.log(\"deactivated\"))\nonUnmounted(() => console.log(\"unmounted\"))\n</script>\n<template><KeepAlive><Child v-if=\"show\" /></KeepAlive></template>",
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
    "question": "Pendant une transition de sortie, quelle classe est appliquée pendant toute la durée de la sortie ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Bye</p></Transition></template>",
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
    "question": "Qu'est-ce que la directive journalise au montage ?\n<script setup>\nconst vFocus = { mounted: (el) => console.log(el.tagName) }\n</script>\n<template><input v-focus /></template>",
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
    "question": "Qu'est-ce qui est affiché après un clic ?\n<script>\nexport default {\n  data() { return { n: 1 } },\n  methods: { add() { this.n++ } }\n}\n</script>\n<template><button @click=\"add\">{{ n }}</button></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script>\nconst mixin = { data() { return { x: 1 } } }\nexport default {\n  mixins: [mixin],\n  data() { return { x: 2 } }\n}\n</script>\n<template>{{ x }}</template>",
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
    "question": "Qu'est-ce qui est affiché après un clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(1)\nfunction add() { count.value++ }\n</script>\n<template><button @click=\"add\">{{ count }}</button></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(3)\nconst double = computed(() => n.value * 2)\n</script>\n<template>{{ double }}</template>",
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
    "question": "Combien de fois le callback journalise-t-il ?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst n = ref(0)\nwatch(n, (v) => console.log(v))\nn.value = 1\nn.value = 2\n</script>",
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
    "question": "Avec <Child title=\"Hi\" />, qu'est-ce qui est affiché ?\n<script setup>\nconst props = defineProps({ title: String })\n</script>\n<template>{{ props.title }}</template>",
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
    "question": "Que reçoit l'écouteur parent ?\n<script setup>\nconst emit = defineEmits([\"save\"])\nemit(\"save\", 7)\n</script>\n<template />",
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
    "question": "Sans contenu de slot fourni par le parent, qu'affiche l'enfant ?\n<script setup>\n</script>\n<template><slot>Default</slot></template>",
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
    "question": "Qu'affiche Child ?\n<script>\nimport { provide, inject, h } from \"vue\"\nconst Child = { setup() { return () => h(\"p\", inject(\"msg\")) } }\nexport default { setup() { provide(\"msg\", \"hi\"); return () => h(Child) } }\n</script>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nfunction useCount() { return ref(5) }\nconst n = useCount()\n</script>\n<template>{{ n }}</template>",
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
    "question": "Après la déstructuration et l'incrément, qu'est-ce qui est affiché ?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ n: 1 })\nconst { n } = toRefs(state)\nn.value++\n</script>\n<template>{{ n }} / {{ state.n }}</template>",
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
    "question": "Que se passe-t-il lorsque state.n reçoit la valeur 2 ?\n<script setup>\nimport { reactive, readonly } from \"vue\"\nconst original = reactive({ n: 1 })\nconst state = readonly(original)\nstate.n = 2\n</script>\n<template>{{ state.n }}</template>",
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
    "question": "Qu'est-ce qui est journalisé initialement ?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(2)\nwatchEffect(() => console.log(n.value))\n</script>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nn.value = 1\nconsole.log(n.value)\nnextTick(() => console.log(\"tick\"))\n</script>",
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
    "question": "Quel style en ligne est affiché ?\n<script setup>\nconst ok = false\n</script>\n<template><p v-show=\"ok\">x</p></template>",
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
    "question": "Qu'est-ce qui est affiché après l'inversion du tableau ?\n<script setup>\nimport { ref } from \"vue\"\nconst items = ref([\"a\", \"b\"])\nitems.value.reverse()\n</script>\n<template><span v-for=\"item in items\" :key=\"item\">{{ item }}</span></template>",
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
    "question": "Quelle est la valeur de n après la saisie de 3 ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"></template>",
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
    "question": "Que se passe-t-il au clic ?\n<script setup>\nfunction go() { console.log(\"go\") }\n</script>\n<template><a href=\"/x\" @click.prevent=\"go\">Go</a></template>",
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
    "question": "Quelles classes sont appliquées ?\n<script setup>\nconst a = \"base\"\nconst b = { active: true }\n</script>\n<template><div :class=\"[a, b]\">x</div></template>",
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
    "question": "Où le span s'affiche-t-il lorsque disabled vaut true ?\n<script setup>\nconst disabled = true\n</script>\n<template><Teleport to=\"body\" :disabled=\"disabled\"><span>Hi</span></Teleport></template>",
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
    "question": "Après la résolution du composant asynchrone, qu'est-ce qui est affiché ?\n<script setup>\nimport { defineAsyncComponent } from \"vue\"\nconst Async = defineAsyncComponent(() => import(\"./Page.vue\"))\n</script>\n<template><Suspense><Async /><template #fallback><p>Loading</p></template></Suspense></template>",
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
    "question": "Quel enfant est mis en cache ?\n<script setup>\nimport { defineComponent } from \"vue\"\nconst Alpha = { name: \"Alpha\", template: \"<p>A</p>\" }\nconst Beta = { name: \"Beta\", template: \"<p>B</p>\" }\n</script>\n<template><KeepAlive include=\"Alpha\"><component :is=\"Alpha\" /><component :is=\"Beta\" /></KeepAlive></template>",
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
    "question": "Quels éléments reçoivent les classes de transition de liste ?\n<script setup>\nconst items = [\"a\", \"b\"]\n</script>\n<template><TransitionGroup tag=\"ul\" name=\"list\"><li v-for=\"i in items\" :key=\"i\">{{ i }}</li></TransitionGroup></template>",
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
    "question": "Après que n devient 1, qu'est-ce que la directive journalise ?\n<script setup>\nimport { ref } from \"vue\"\nconst vLog = { updated: (el, binding) => console.log(binding.value) }\nconst n = ref(0)\n</script>\n<template><p v-log=\"n\">{{ n }}</p></template>",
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
    "question": "Quelle méthode s'exécute ?\n<script>\nconst mixin = { methods: { greet() { return \"mixin\" } } }\nexport default {\n  mixins: [mixin],\n  methods: { greet() { return \"component\" } }\n}\n</script>\n<template>{{ greet() }}</template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script>\nexport default {\n  data() { return { n: 2 } },\n  computed: { double() { return this.n * 2 } }\n}\n</script>\n<template>{{ double }}</template>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { ref, watch } from \"vue\"\nconst a = ref(1)\nwatch(a, (v) => console.log(v), { immediate: true })\n</script>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nconst score = 0\n</script>\n<template><p v-if=\"score > 0\">Pass</p><p v-else>Fail</p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nconst obj = { a: 1 }\n</script>\n<template><span v-for=\"(v, k) in obj\">{{ k }}={{ v }}</span></template>",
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
    "question": "Quand le texte se met-il à jour dans ce modèle ?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"\")\n</script>\n<template><input v-model.lazy=\"text\"><p>{{ text }}</p></template>",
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
    "question": "Qu'est-ce qui est affiché après un clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click=\"(e) => n++\">{{ n }}</button></template>",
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
    "question": "Quel est le style en ligne ?\n<script setup>\nconst size = 10\n</script>\n<template><div :style=\"{ fontSize: size + 'px' }\">x</div></template>",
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
    "question": "Quelle directive retire son élément du DOM ?\n<script setup>\nconst ok = false\n</script>\n<template><p v-if=\"ok\">A</p><p v-show=\"ok\">B</p></template>",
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
    "question": "Lorsque view change, que devient le composant précédent ?\n<script setup>\nimport { ref } from \"vue\"\nconst view = ref(\"A\")\n</script>\n<template><KeepAlive><component :is=\"view\" /></KeepAlive></template>",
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
    "question": "Quelle classe est utilisée pour la révélation initiale avec appear ?\n<script setup>\nconst show = true\n</script>\n<template><Transition appear><p v-if=\"show\">Hi</p></Transition></template>",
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
    "question": "Qu'est-ce qui est journalisé au montage ?\n<script setup>\nconst vColor = { mounted: (el, binding) => console.log(binding.arg) }\n</script>\n<template><p v-color:red>x</p></template>",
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
    "question": "Quels hooks journalisent pendant le montage ?\n<script setup>\nimport { onMounted, onBeforeMount } from \"vue\"\nonBeforeMount(() => console.log(\"before\"))\nonMounted(() => console.log(\"mounted\"))\n</script>",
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
    "question": "Quel hook journalise en premier ?\n<script>\nconst mixin = { mounted() { console.log(\"mixin\") } }\nexport default {\n  mixins: [mixin],\n  mounted() { console.log(\"component\") }\n}\n</script>",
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
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(3)\n</script>\n<template><p>{{ count }}</p></template>",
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
    "question": "Qu'est-ce qui s'affiche après un clic sur le bouton ?\n<script setup>\nimport { reactive } from \"vue\"\nconst state = reactive({ n: 1 })\n</script>\n<template><div><button @click=\"state.n++\">+</button><p>{{ state.n }}</p></div></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst first = ref(\"A\")\nconst last = ref(\"B\")\nconst full = computed(() => first.value + last.value)\n</script>\n<template><p>{{ full }}</p></template>",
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
    "question": "Qu'est-ce qui est journalisé après la réaffectation de n ?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(1)\nwatchEffect(() => console.log(n.value))\nn.value = 2\n</script>\n<template><p>x</p></template>",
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
    "question": "Qu'est-ce qui est affiché après le changement de state.x ?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ x: 1 })\nconst { x } = toRefs(state)\nstate.x = 5\n</script>\n<template><p>{{ x }}</p></template>",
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
    "question": "Quelle valeur reste dans cet objet readonly ?\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 2\n</script>\n<template><p>{{ r.n }}</p></template>",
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
    "question": "Qu'est-ce qui est journalisé après le clic sur le bouton ?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst n = ref(0)\nasync function go() { n.value = 1; await nextTick(); console.log(document.querySelector(\"p\").textContent) }\n</script>\n<template><div><button @click=\"go\">go</button><p>{{ n }}</p></div></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><p v-if=\"show\">Yes</p><p v-else>No</p></template>",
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
    "question": "Quel texte est affiché ?\n<script setup>\nconst list = [\"a\", \"b\"]\n</script>\n<template><span v-for=\"(v, i) in list\" :key=\"i\">{{ i }}:{{ v }} </span></template>",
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
    "question": "Qu'est-ce qui est affiché après deux clics ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><button @click.once=\"n++\">{{ n }}</button></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { ref } from \"vue\"\nconst text = ref(\"hi\")\n</script>\n<template><input v-model=\"text\"><p>{{ text }}</p></template>",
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
    "question": "Quelle classe est appliquée à la div ?\n<script setup>\nconst ok = true\n</script>\n<template><div :class=\"{ on: ok, off: !ok }\">x</div></template>",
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
    "question": "Quelle est la couleur en ligne ?\n<script setup>\nconst a = { color: \"red\" }\nconst b = { color: \"blue\" }\n</script>\n<template><div :style=\"[a, b]\">x</div></template>",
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
    "question": "Qu'affiche Child lorsqu'il est utilisé comme <Child msg=\"Hi\" /> ?\n<script setup>\ndefineProps({ msg: String })\n</script>\n<template><p>{{ msg }}</p></template>",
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
    "question": "Quel est le payload de l'événement inc après un clic ?\n<script setup>\nconst emit = defineEmits([\"inc\"])\n</script>\n<template><button @click=\"emit('inc', 2)\">Go</button></template>",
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
    "question": "Qu'est-ce qui est affiché lorsqu'aucun contenu de slot n'est fourni ?\n<template><p><slot>Default</slot></p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { provide, inject } from \"vue\"\nprovide(\"key\", 7)\nconst v = inject(\"key\")\n</script>\n<template><p>{{ v }}</p></template>",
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
    "question": "Qu'advient-il de l'état de Child lorsqu'on le désactive puis le réactive ?\n<script setup>\nimport { ref } from \"vue\"\nconst on = ref(true)\n</script>\n<template><KeepAlive><Child v-if=\"on\" /></KeepAlive><button @click=\"on = !on\">toggle</button></template>",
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
    "question": "Où le paragraphe est-il inséré ?\n<script setup>\nimport { ref } from \"vue\"\nconst open = ref(true)\n</script>\n<template><Teleport to=\"body\"><p v-if=\"open\">Modal</p></Teleport></template>",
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
    "question": "Que se passe-t-il lorsque show passe à false ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(true)\n</script>\n<template><Transition><p v-if=\"show\">Hi</p></Transition></template>",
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
    "question": "Que se passe-t-il au montage ?\n<script setup>\nconst vFocus = { mounted: el => el.focus() }\n</script>\n<template><input v-focus></template>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { onMounted } from \"vue\"\nonMounted(() => console.log('ready'))\n</script>\n<template><p>x</p></template>",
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
    "question": "Quels paragraphes ce style affecte-t-il ?\n<template><p>inside</p></template>\n<style scoped>\np { color: red }\n</style>",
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
    "question": "Qu'est-ce qui est affiché pour la route /users/42 ?\n<script setup>\nimport { useRoute } from \"vue-router\"\nconst route = useRoute()\n</script>\n<template><p>{{ route.params.id }}</p></template>",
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
    "question": "Qu'est-ce qui s'affiche après un clic si store.n commence à 0 ?\n<script setup>\nimport { useCounter } from \"./stores/counter\"\nconst store = useCounter()\n</script>\n<template><button @click=\"store.inc()\">{{ store.n }}</button></template>",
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
    "question": "Que vérifie ce test ?\nimport { mount } from \"@vue/test-utils\"\ntest(\"click\", async () => {\n  const w = mount(Counter)\n  await w.get(\"button\").trigger(\"click\")\n  expect(w.text()).toBe(\"1\")\n})",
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
    "question": "Que retourne renderToString ici ?\nimport { createSSRApp } from \"vue\"\nimport { renderToString } from \"vue/server-renderer\"\nconst html = await renderToString(createSSRApp(App))",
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
    "question": "Quelle URL cette page Nuxt gère-t-elle ?\n<!-- pages/about.vue -->\n<template><p>About</p></template>",
    "options": [
      "/pages/about",
      "/about",
      "/about.vue",
      "/"
    ],
    "correctIndex": 1,
    "explanation": "Le routage basé sur les fichiers de Nuxt fait correspondre pages/about.vue au chemin /about par convention.",
    "docUrl": "https://nuxt.com/docs/getting-started/introduction",
    "topics": [
      "nuxt",
      "vue-router"
    ]
  },
  {
    "id": 279,
    "type": "practical",
    "question": "Que fait Vite lorsque ce SFC change pendant le développement ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><p>{{ n }}</p></template>",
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
    "question": "Qu'est-ce qui s'affiche dans le paragraphe après un clic ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><div><p v-once>{{ n }}</p><button @click=\"n++\">+</button></div></template>",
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
    "question": "Qu'est-ce qui est affiché après l'affectation ?\n<script setup>\nimport { ref, computed } from \"vue\"\nconst n = ref(1)\nconst d = computed({ get: () => n.value * 2, set: v => n.value = v / 2 })\nd.value = 8\n</script>\n<template><p>{{ n }}</p></template>",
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
    "question": "Quelle valeur est journalisée ?\n<script setup>\nimport { reactive, watch } from \"vue\"\nconst s = reactive({ a: { b: 1 } })\nwatch(() => s.a, v => console.log(v.b), { deep: true })\ns.a.b = 2\n</script>\n<template><p>x</p></template>",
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
    "question": "Qu'est-ce qui est journalisé ?\n<script setup>\nimport { reactive, toRaw } from \"vue\"\nconst s = reactive({ n: 1 })\nconsole.log(toRaw(s).n)\n</script>\n<template><p>x</p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { shallowRef } from \"vue\"\nconst s = shallowRef({ n: 1 })\ns.value.n = 2\n</script>\n<template><p>{{ s.n }}</p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { reactive, markRaw } from \"vue\"\nconst s = reactive({ obj: markRaw({ n: 1 }) })\n</script>\n<template><p>{{ s.obj.n }}</p></template>",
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
    "question": "À quoi une référence de modèle parent peut-elle accéder ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(5)\ndefineExpose({ n })\n</script>\n<template><p>{{ n }}</p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nconst view = \"Foo\"\n</script>\n<template><component :is=\"view\" /></template>",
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
    "question": "Après la saisie de 5, quel est le typeof n ?\n<script setup>\nimport { ref } from \"vue\"\nconst n = ref(0)\n</script>\n<template><input v-model.number=\"n\"><p>{{ typeof n }}</p></template>",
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
    "question": "Qu'y a-t-il dans le DOM ?\n<script setup>\nimport { ref } from \"vue\"\nconst show = ref(false)\n</script>\n<template><p v-show=\"show\">X</p></template>",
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
    "question": "Qu'est-ce qui est affiché sans dépendances asynchrones ?\n<script setup>\nconst x = 1\n</script>\n<template><Suspense><template #default><p>{{ x }}</p></template><template #fallback><p>Loading</p></template></Suspense></template>",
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
    "question": "Quand le message est-il journalisé ?\n<script setup>\nimport { onUnmounted } from \"vue\"\nonUnmounted(() => console.log('bye'))\n</script>\n<template><p>x</p></template>",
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
    "question": "Qu'est-ce qui est journalisé dans l'ordre ?\n<script setup>\nimport { ref, watchEffect } from \"vue\"\nconst n = ref(0)\nwatchEffect(onCleanup => { onCleanup(() => console.log('clean')); console.log(n.value) })\nn.value = 1\n</script>\n<template><p>x</p></template>",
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
    "question": "Quel état est affiché dans Vue Devtools ?\n<script setup>\nimport { ref } from \"vue\"\nconst count = ref(2)\n</script>\n<template><p>{{ count }}</p></template>",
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
    "question": "Que retourne store.double ?\nimport { defineStore } from \"pinia\"\nexport const useCounter = defineStore(\"c\", {\n  state: () => ({ count: 3 }),\n  getters: { double: s => s.count * 2 }\n})",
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
    "question": "Que fait ce script ?\n<script setup>\nimport { useRouter } from \"vue-router\"\nconst router = useRouter()\nrouter.push(\"/about\")\n</script>\n<template><p>ok</p></template>",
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
    "question": "Que se passe-t-il pendant l'hydratation ?\n<!-- server HTML: <p>server</p> -->\n<script setup>\nimport { ref } from \"vue\"\nconst msg = ref(\"client\")\n</script>\n<template><p>{{ msg }}</p></template>",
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
    "question": "Qu'est-ce qui est journalisé après un clic ?\n<script setup>\nimport { ref, nextTick } from \"vue\"\nconst list = ref([])\nasync function add() { list.value.push(1); await nextTick(); console.log(document.querySelectorAll(\"li\").length) }\n</script>\n<template><div><button @click=\"add\">+</button><ul><li v-for=\"(x, i) in list\" :key=\"i\">{{ x }}</li></ul></div></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { readonly } from \"vue\"\nconst r = readonly({ n: 1 })\nr.n = 9\n</script>\n<template><p>{{ r.n }}</p></template>",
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
    "question": "Qu'est-ce qui est affiché ?\n<script setup>\nimport { reactive, toRefs } from \"vue\"\nconst state = reactive({ a: 1 })\nconst copy = { ...state }\nconst { a } = toRefs(state)\na.value = 4\n</script>\n<template><p>{{ copy.a }} {{ a }}</p></template>",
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
    "question": "Quelle mutation shallowReactive suit-elle ici ?\n<script setup>\nimport { shallowReactive } from \"vue\"\nconst s = shallowReactive({ nested: { n: 1 } })\n</script>\n<template><p>{{ s.nested.n }}</p></template>",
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
  }
];
