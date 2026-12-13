# DOSSIER DE PASSATION COMPLET — EDUNOVA ACADEMY

Document rédigé le 13 décembre 2026 pour reprendre le projet dans une nouvelle conversation Claude, exactement là où il s'est arrêté.

## Légende des statuts

| Statut | Sens |
|---|---|
| **VALIDÉ** | Décision prise explicitement par le propriétaire du projet |
| **CODÉ** | Construit, compilé et testé par Claude, mais pas encore validé par le propriétaire (il teste la démo) |
| **PROPOSÉ** | Choix fait par Claude par défaut, à confirmer |
| **À CONFIRMER** | Jamais décidé dans la conversation d'origine : ne rien supposer, poser la question |

---

## 0. À lire en premier (pour la nouvelle conversation Claude)

1. Le code se trouve dans le dépôt GitHub privé **`novyraagence-max/edunova-academy`**, branche `main`, 2 commits :
   - `3b2f345` Espace étudiant EduNova Academy : React, Supabase, animations
   - `1f4f337` Version démo hébergeable dans un sous-dossier
2. Une démo en ligne, privée au propriétaire : https://claude.ai/artifact/JwZUs1raye1m88WZLiiudp (artefact claude.ai, slug `9149899c-c23a-47aa-bb73-9ff8d03c8bff`).
3. Le dépôt `novyraagence-max/Webinaire-gratuit` est un **autre projet** : la page statique de la Masterclass IA gratuite. Ne pas y mettre le SaaS. Le propriétaire a demandé un dépôt séparé.
4. **État au moment de la passation :** la partie étudiant est codée. Le propriétaire a demandé à **tester le mode démo** avant toute suite. Il n'a encore fait **aucun retour**. La **partie admin n'a pas encore été fournie** : il enverra ses maquettes plus tard.
5. Langue : tout en **français** (interface, messages, commits, échanges). Dans l'interface, on tutoie l'étudiant (« Bonjour Berla », « ton parcours »). Les écrans de paiement vouvoient, comme sur les maquettes.
6. Méthode demandée par le propriétaire : d'abord l'espace étudiant, puis les tests et corrections au fil de ses retours, puis la partie admin pour finaliser.

---

## 1. Identité du projet

### Nom, but, public
- **Nom :** EduNova Academy. **Slogan :** « Apprendre aujourd'hui, réussir demain. » (VALIDÉ, il figure sur les maquettes et sur le logo)
- **Objectif :** SaaS de formation en ligne. Formations vidéo par modules, lives et replays, communauté d'entraide, accès payant formation par formation. Il y a aussi des formations gratuites.
- **Thèmes de formation visibles sur les maquettes :** IA, Marketing digital, Création digitale, Automatisation.
- **Public :** francophones d'Afrique centrale. Contact au Congo-Brazzaville (+242), paiement en **FCFA** par **MTN Mobile Money, Airtel Money** et carte (Visa, Mastercard), fuseau GMT+1. La connexion se fait par e-mail **ou numéro WhatsApp**.
- **Contacts officiels :** e-mail `edunovaacademy@gmail.com`, WhatsApp **+242 06 106 73 02** (`242061067302`).
- **Ambassadeur visuel :** un jeune homme en casquette et sweat blancs EduNova qui pointe du doigt l'écran, ou fait un pouce levé sur la page de confirmation. Il apparaît sur presque tous les écrans.
- **Demande d'origine du propriétaire :** un rendu responsive téléphone, tablette et ordinateur, « professionnel, épuré et très modéré », avec des animations motion design, qui « suscite l'attention et l'engouement » et offre une excellente expérience utilisateur.
- **À CONFIRMER :** le propriétaire a mentionné « le skill UI UX que je t'avais donné ». Ce skill n'était **pas disponible** dans la session d'origine. Le design suit donc les maquettes et les bonnes pratiques. S'il est réactivé, il faudra repasser sur le design avec lui.

### Identité visuelle (tirée des 10 maquettes fournies, mise en code dans `src/index.css`)

| Élément | Valeur |
|---|---|
| Bleu marine principal | `#0b2a6b` (navy-800), foncé `#0a1f4f` / `#061538`, accents `#123a8c` `#1a4fb5` `#2563d6` |
| Orange (actions, mots « Nova », « Replays », « compte ») | dégradé `#ffa53a` → `#ef6f12`, orange de base `#f7901e` |
| Jaune soleil (badges, boutons secondaires sur fond marine) | `#ffd75e` → `#ffc531` |
| Fonds | blanc et bleu très pâle `#f4f8fe`, `#e8f0fc`, `#d3e2f8` |
| Texte | `#0c1733`, secondaire `#3a4664`, discret `#6b7591`, filets `#e3e9f4` |
| Titres | **Barlow Semi Condensed** 600, 700 et 800 (aspect condensé et gras des maquettes) |
| Texte courant | **Inter** (variable) |
| Formes | cartes très arrondies (24 à 28 px), boutons pilules, grandes courbes orange et marine « swoosh » dans les coins, ombres douces |
| Boutons | principal orange dégradé, secondaire jaune sur fond marine, contour marine, discret bleu pâle |
| Logo | pictogramme (personnage diplômé + livre ouvert + étoile) + « Edu » marine, « Nova » orange, « ACADEMY » espacé. Dans le code, le pictogramme est une image (`logo-mark.png`) et le texte est en HTML, pour rester net et lisible sur fond sombre |

Ces valeurs sont **CODÉES**, extraites des maquettes. Le propriétaire ne les a pas encore validées à l'écran.

---

## 2. Architecture de la plateforme

### 2.1 Espace étudiant : CODÉ, en test par le propriétaire

| Page | Route | Contenu |
|---|---|---|
| Connexion | `/connexion` | E-mail ou WhatsApp + mot de passe (œil afficher/masquer), « Se souvenir de moi », « Mot de passe oublié ? », Google, Facebook, lien vers l'inscription. Sur ordinateur, mise en page en deux colonnes (« Bienvenue sur EduNova Academy » + 3 atouts) comme la maquette |
| Inscription | `/inscription` | Nom complet, e-mail ou WhatsApp, mot de passe, confirmation, case CGU et confidentialité, Google et Facebook, « Déjà un compte ? » |
| Mot de passe oublié | `/mot-de-passe-oublie` | Lien envoyé par e-mail. Pour un compte WhatsApp : renvoi vers le support WhatsApp |
| Nouveau mot de passe | `/nouveau-mot-de-passe` | Arrivée depuis le lien de l'e-mail |
| CGU / Confidentialité | `/conditions`, `/confidentialite` | **Textes provisoires écrits par Claude, à remplacer** (À CONFIRMER) |
| Accueil (tableau de bord) | `/` | « Bonjour, {prénom} 👋 », bannière « Apprendre aujourd'hui. Créer demain. », statistiques (nombre de formations, progression globale en %), « Reprendre mon apprentissage », « À découvrir » (formations non suivies), « Les nouveautés » (lives) |
| Mes formations | `/formations` | Titre et salutation, recherche (insensible aux accents), filtres Toutes / IA / Marketing digital / Création digitale / Automatisation, cartes avec progression, badge « En cours », cadenas et prix pour les formations non débloquées, bannière « Prochain live » |
| Lecteur de cours | `/formations/:slug?module=N` | Retour, titre, « Formation • N modules • Niveau », anneau de progression, lecteur vidéo, onglets **Cours vidéo / Ressources (PDF) / Quiz / Questions**, « Module précédent », « Marquer comme terminé » (passage automatique au module suivant), programme latéral avec coches vertes |
| Accès réservé | même route, si pas d'accès | Bannière cadenas, formation sélectionnée, « Pourquoi débloquer », programme (4 modules visibles, puis « Voir les N modules »), montant en FCFA, choix MTN / Airtel / Carte, « Payer maintenant », aide WhatsApp. Pour une formation gratuite : « Accéder gratuitement » |
| Retour de paiement | `/paiement/retour?course=slug&ref=EDU-XXXX` | « Vérification du paiement… », puis « **Merci beaucoup !** » avec confettis et détails de la commande (« Paiement confirmé », montant), ou « **Paiement en cours de vérification** » avec envoi de la preuve et de la référence sur WhatsApp |
| Lives et replays | `/lives` | Badge LIVE, prochain live (date, heure, compte à rebours), « Me rappeler » ou « Rejoindre le live » (10 min avant), onglets Lives à venir / Replays / Programme, replays en fenêtre, encart « Rejoignez notre communauté » |
| Communauté | `/communaute` | Bannière, onglets Chat / Questions / Membres / Ressources, zone de publication, filtres Annonces / Événements / Défis & Quiz / Entraide, publications (J'aime, commentaires dépliables, Partager), badge vérifié pour l'équipe |
| Profil | `/profil` | Photo (envoi, 3 Mo maximum), nom, contact, nouveau mot de passe, statistiques (formations, modules finis, certificats), certificats obtenus (formation à 100 %), parcours, aide, déconnexion |
| Notifications | cloche dans l'en-tête | Liste et compteur de notifications non lues |
| 404 | `*` | Page introuvable |

**Navigation (PROPOSÉ, à confirmer) :** les maquettes se contredisent. Le 4ᵉ onglet est « Profil » sur certaines et « Communauté » sur d'autres. Claude a mis **5 onglets** : Accueil, Formations, Lives, Communauté, Profil. Barre en bas sur mobile et tablette, barre latérale sur ordinateur (≥ 1024 px) avec un encart WhatsApp.

### 2.2 Tableau de bord administrateur : NON COMMENCÉ
Le propriétaire a dit : « Je ne t'ai pas encore donné la partie admin… je vais te donner la partie admin pour la finalisation ». **Aucune maquette ni règle admin n'a été fournie.** La gestion des formations, des abonnements, des étudiants, des paiements, des lives et des annonces reste **À CONFIRMER** sur la base de ses futures maquettes.

En attendant, sans interface admin, tout se fait à la main dans Supabase : passer un paiement à « paid », ajouter une formation, un live ou une notification, passer un profil en `role = admin`.

---

## 3. Fonctionnalités et règles métier

### 3.1 Décisions VALIDÉES (réponses explicites du propriétaire)
1. **Dépôt séparé** pour le SaaS : `edunova-academy`, privé.
2. **Back-end : Supabase** (comptes, base de données, stockage, temps réel).
3. **Paiement : prestataire externe**, réponse exacte du propriétaire : « Je vais ajouter un moyen de paiement externe (**Maketou ou Chariow**) ». Le choix entre les deux n'est pas tranché.
4. **Hébergement des vidéos : « Je ne sais pas encore ».** Le lecteur accepte donc mp4, YouTube, Vimeo et Bunny Stream.
5. Ordre de travail : espace étudiant d'abord, tests et corrections ensuite, partie admin en dernier.

### 3.2 Points demandés dans la passation mais JAMAIS abordés dans la conversation d'origine (À CONFIRMER)
- **Formules Essentiel, Premium et VIP / abonnements :** jamais évoquées. Le code actuel vend **chaque formation à l'unité** (champ `price` en FCFA). Il n'existe ni abonnement, ni formule, ni palier d'accès. Il faut le contenu de chaque formule (formations incluses, lives, communauté, accompagnement), les prix, la durée (mensuel, annuel, à vie) et le renouvellement.
- **Moneroo :** jamais évoqué. Seuls **Maketou ou Chariow** ont été cités. Il faut savoir quel prestataire est retenu (Chariow, Moneroo, Maketou) et s'il fournit un webhook de confirmation.
- **Vérification automatique des transactions :** pas encore construite (voir 3.3).
- **Publication programmée des cours :** jamais évoquée, rien dans le code. Il n'existe qu'un booléen `is_published` sur la formation, sans date.
- **Gestion des catalogues et des étudiants autorisés :** jamais évoquée au-delà de l'achat à l'unité. Rien ne permet aujourd'hui de donner un accès à la main, à part l'insertion directe en base. Questions ouvertes : y a-t-il plusieurs catalogues ? Des listes d'étudiants autorisés par formation ou par formule ?
- **Lives :** aujourd'hui un lien externe pour rejoindre (Google Meet par défaut dans les exemples) et un lien de replay. La plateforme de live est À CONFIRMER. Les lives sont-ils réservés à certaines formules ? À CONFIRMER.
- **Rappels de live :** le bouton enregistre le rappel, mais **aucun message n'est envoyé** (ni e-mail, ni WhatsApp, ni notification). Le canal est À CONFIRMER.
- **Certificats :** affichés « Obtenu » quand une formation est à 100 %, mais **aucun PDF n'est généré**. À CONFIRMER : modèle, signature, conditions (quiz obligatoire ?).
- **Textes légaux** (CGU, confidentialité) : provisoires.
- **Images définitives :** le propriétaire doit fournir les originaux (logo HD, photos de l'ambassadeur, vignettes).

### 3.3 Règles CODÉES aujourd'hui (proposées par Claude, non encore validées)
- **Accès à une formation** = formation gratuite (`price = 0`), **ou** inscription `active` dans `enrollments`, **ou** rôle admin. Fonction SQL `has_course_access`.
- **Protection du contenu :** titres et descriptions des modules visibles par tous les connectés. Le **lien vidéo** (table `module_media`) et les **PDF** (`resources`) ne sont lisibles qu'avec l'accès. Exception : un module marqué `is_free_preview` (le module 1 dans les exemples) a sa vidéo lisible.
- **Formation gratuite :** inscription automatique de tout nouveau compte (trigger `handle_new_user`). Un étudiant peut aussi s'inscrire lui-même à une formation gratuite (bouton « Accéder gratuitement »).
- **Parcours de paiement :**
  1. « Payer maintenant » crée une ligne `payments` (statut `pending`, référence `EDU-XXXXXXXX`, moyen choisi, montant) et la garde dans le navigateur.
  2. Redirection vers le **lien de paiement de la formation** (`courses.payment_url`, créé chez le prestataire).
  3. Le prestataire doit renvoyer vers `https://SITE/paiement/retour` (réglage à faire dans son tableau de bord).
  4. La page de retour vérifie 4 fois (toutes les 2,5 s) si l'inscription est active. Si oui : « Merci beaucoup ». Sinon : « Paiement en cours de vérification » avec envoi de la référence sur WhatsApp.
  5. **L'accès s'ouvre quand le paiement passe à `paid`** (trigger SQL `on_payment_paid` qui crée ou active l'inscription). Aujourd'hui, ce passage se fait **à la main dans Supabase**. Le **webhook automatique** du prestataire reste à construire (fonction Edge Supabase), une fois le prestataire choisi.
  - Le choix MTN / Airtel / Carte est seulement enregistré (`payments.method`). Le vrai choix se fait sur la page du prestataire.
- **Compte WhatsApp :** un numéro est converti en adresse interne `wa{chiffres}@whatsapp.edunova.app` pour la connexion par mot de passe. Il faut donc **désactiver « Confirm email »** dans Supabase. Pour un compte WhatsApp, pas de réinitialisation par e-mail : renvoi vers le support.
- **Progression :** un module est fait quand on clique « Marquer comme terminé » ou qu'on réussit le quiz à 100 %. Elle n'est pas basée sur le temps de visionnage.
- **Communauté :** tout étudiant peut publier un « post » ou une « question ». Seul l'admin peut publier une annonce, un événement ou un défi. On peut supprimer ses propres messages (l'admin peut tout supprimer, mais il n'y a pas encore de bouton). Les questions posées dans le lecteur partent dans la communauté, étiquetées avec le titre de la formation et le numéro du module.
- **Membres :** liste visible sans le contact (e-mail ou numéro masqué, vue `members`).
- **Vidéo :** téléchargement découragé (`controlsList="nodownload"`, clic droit bloqué), sans protection forte.

---

## 4. État d'avancement

### Terminé (CODÉ, compilé, testé dans un navigateur automatisé)
- Les 15 écrans étudiants listés en 2.1, responsive (testés à 390 px sur iPhone 13 et à 1440 px sur ordinateur), sans erreur JavaScript.
- Animations : arrivée et flottement de l'ambassadeur, courbes qui se dessinent, compteurs, barres et anneau de progression, onglets et navigation qui glissent, transitions de pages, cloche qui s'agite, confettis et coche tracée, pulsation du badge LIVE, cartes qui s'inclinent au survol sur ordinateur. Les animations se coupent si l'appareil demande moins de mouvement.
- **Mode démo** (sans Supabase) : données d'exemple, comptes et progression gardés dans le navigateur, paiement simulé qui débloque directement.
- Code Supabase complet : `supabase/schema.sql` (tables, sécurité par ligne, triggers, stockage des avatars, temps réel) et `supabase/seed.sql` (4 formations, 38 modules, 4 lives, 1 notification). **Jamais exécuté sur un vrai projet Supabase**, donc pas testé en conditions réelles.
- Démo publiée sur claude.ai (lien en section 0).
- `README.md` en français : installation, branchement de Supabase, paiement, vidéos, mise en ligne.

### Validé par le propriétaire
- Les 5 décisions de la section 3.1. **Le rendu et les fonctionnalités ne sont pas encore validés** : il teste la démo.

### En cours
- **Test du mode démo par le propriétaire.** Il doit envoyer ses retours (bugs, textes, couleurs, animations).

### Reste à développer
1. Corrections suite à ses retours sur la démo.
2. Branchement réel de Supabase : il doit créer le projet et fournir l'URL et la clé publique (`anon`). Ensuite : exécuter les scripts SQL, désactiver « Confirm email », configurer Google et Facebook, tester.
3. Choix du prestataire de paiement, puis **webhook de confirmation automatique** (fonction Edge Supabase) et réglage de l'URL de retour.
4. Choix de l'hébergeur vidéo.
5. **Partie administrateur** (maquettes à venir).
6. Selon ses décisions : formules et abonnements, publication programmée, accès manuels, rappels de live, certificats PDF.
7. Remplacement des images provisoires, textes légaux, mise en ligne (Vercel ou Netlify) et nom de domaine.

### Prochaine étape exacte
**Attendre et traiter les retours du propriétaire sur la démo.** Ne lancer ni Supabase ni l'admin avant son feu vert. Au premier message, lui demander ses retours s'il ne les donne pas, et lui faire trancher les points « À CONFIRMER » de la section 3.2 qui touchent à ce qu'il demande.

---

## 5. Aspect technique

### Technologies
| Rôle | Choix |
|---|---|
| Interface | React 19 + TypeScript (strict) |
| Outil de build | Vite 8 |
| Styles | Tailwind CSS 4 (`@tailwindcss/vite`), thème dans `src/index.css` (`@theme`) |
| Animations | Motion 15 (`motion/react`) |
| Navigation | React Router 7 (`BrowserRouter` en production, `MemoryRouter` pour la démo claude.ai via `VITE_ROUTER=memory`) |
| Back-end | Supabase (`@supabase/supabase-js` 2) : comptes, Postgres, sécurité par ligne, stockage, temps réel |
| Icônes | lucide-react (logos Google, Facebook et WhatsApp dessinés à la main en SVG dans `brand.tsx`, car lucide n'a pas de marques) |
| Polices | `@fontsource/barlow-semi-condensed`, `@fontsource-variable/inter` (hébergées avec le site) |
| Hébergement prévu | Vercel (`vercel.json`) ou Netlify (`public/_redirects`) |

### Architecture du code
- **Couche de données interchangeable :** `src/lib/types.ts` définit l'interface `DataService`. Deux implémentations : `data/demo.ts` (localStorage) et `data/supabase.ts`. `data/index.ts` choisit Supabase si `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` existent, sinon la démo. **Toute nouvelle fonction doit être ajoutée aux deux.**
- **État global :** `context/AppContext.tsx` (profil, formations, inscriptions, modules terminés, notifications, `hasAccess`, `progressOf`, `toggleModule`). `context/Toast.tsx` gère les messages.
- **Pages chargées à la demande** (`lazy`) sauf les pages de connexion. Les gardes `RequireAuth` et `GuestOnly` sont dans `App.tsx`.

### Organisation des fichiers
```
index.html                 titre, description, balise claude:search
vite.config.ts  tsconfig.json  vercel.json  .env.example  .env.artifact
public/_redirects          redirection Netlify
public/img/                images PROVISOIRES découpées dans les maquettes
supabase/schema.sql        base de données complète + sécurité + triggers
supabase/seed.sql          contenu d'exemple
src/main.tsx               choix du routeur
src/App.tsx                routes, gardes, écran de chargement
src/index.css              thème : couleurs, polices, ombres, classes utilitaires
src/components/ui.tsx      Button, LinkButton, Reveal, ProgressBar, ProgressRing, CountUp,
                           Avatar, SectionTitle, SeeAll, TiltCard, Skeleton, EmptyState, Tabs
src/components/brand.tsx   Logo, Mascot (ambassadeur), Swoosh, icônes Google/Facebook/WhatsApp,
                           HelpBar, ContactFooter
src/components/AppShell.tsx  en-tête (notifications, menu du compte), barre latérale,
                           barre du bas, transitions de pages
src/components/CourseRow.tsx carte de formation (progression, « En cours », cadenas)
src/context/AppContext.tsx, Toast.tsx
src/lib/types.ts           types + interface DataService
src/lib/data/{index,demo,supabase,seed}.ts
src/lib/config.ts          WhatsApp, e-mail support (surchargeables par .env)
src/lib/format.ts          FCFA, « il y a… », dates des lives, initiales
src/lib/video.ts           mp4 / YouTube / Vimeo / Bunny
src/lib/asset.ts           chemin des images selon l'emplacement du site
src/pages/Home.tsx         + HeroGreeting (réutilisé)
src/pages/Courses.tsx      + NextLiveBanner
src/pages/CoursePage.tsx   lecteur, VideoPlayer, Resources, Quiz, Questions
src/pages/Checkout.tsx     CheckoutView (accès réservé) + PaymentReturnPage + Confetti
src/pages/Lives.tsx, Community.tsx, Profile.tsx, Misc.tsx (404 + textes légaux)
src/pages/auth/AuthLayout.tsx  mise en page, Field, SocialButtons, DemoNotice
src/pages/auth/AuthPages.tsx   Login, Signup, ForgotPassword, ResetPassword, Checkbox
```

### Base de données (Supabase)
Tables : `profiles` (rôle student/admin, `notifications_seen_at`), `courses` (slug, catégorie, niveau, prix, `payment_url`, bénéfices, `is_published`, position), `modules` (position, durée, `is_free_preview`, quiz JSON), `module_media` (video_url protégé), `resources`, `enrollments` (active/pending), `payments` (référence, méthode, montant, pending/paid/failed), `module_progress`, `lives` (upcoming/replay, liens), `live_reminders`, `posts` (post/question/announcement/event/challenge), `post_likes`, `comments`, `notifications` (`user_id` null = pour tous).
Vues : `members`, `post_feed`, `comment_feed`. Fonctions : `is_admin`, `has_course_access`. Triggers : `handle_new_user`, `on_payment_paid`. Stockage : bucket public `avatars` (dossier = identifiant de l'utilisateur).

### Commandes
```
npm install
npm run dev                         # développement
npm run build                       # production → dist/
npx vite build --base ./ --mode artifact --outDir dist-artifact   # version démo claude.ai
```
Pour republier la démo : copier `dist-artifact/` dans un dossier lisible par la session (le dossier de brouillon), puis `publish_files` avec le slug `9149899c-c23a-47aa-bb73-9ff8d03c8bff`, sans oublier `base_version` : la version actuelle est `1797197083-8f0e`.

### Difficultés techniques connues
- **Chrome renvoie maintenant une promesse avec `window.scrollTo`.** Un `useEffect(() => window.scrollTo(...))` en flèche sans accolades plante React (« destroy is not a function »). **Toujours mettre des accolades** dans les effets.
- **Démo claude.ai :** les vidéos venant d'autres sites sont bloquées (le clip d'exemple MDN ne se lit pas). Les liens WhatsApp, mailto et les téléchargements peuvent l'être aussi. Les données restent dans le navigateur.
- **Images provisoires :** découpées et détourées (outil rembg) dans les maquettes, donc un peu floues. Le logo, détouré sur fond blanc, garde un léger halo sur fond sombre.
- **Comptes WhatsApp :** adresse interne fictive, donc « Confirm email » doit être désactivé, et pas de réinitialisation de mot de passe par e-mail.
- **Google et Facebook :** non configurés (en démo, ils créent un compte de test).
- **Le webhook de paiement n'existe pas encore.** Sans lui, chaque paiement doit être validé à la main.
- Le fichier `tsconfig.tsbuildinfo` a été versionné par erreur. Il est sans conséquence ; on peut l'ajouter au `.gitignore` plus tard si le propriétaire est d'accord.
- La protection des vidéos est légère : un lien mp4 direct reste récupérable. Pour une vraie protection, il faut un hébergeur à jetons (Bunny Stream par exemple), choix À CONFIRMER.

---

## 6. Fichiers et code nécessaires pour continuer
- **Indispensable :** le dépôt `novyraagence-max/edunova-academy` (tout est dedans, le README compris).
- **Maquettes de référence :** les 10 images fournies par le propriétaire dans la première conversation. Elles ne sont **pas dans le dépôt**. Les redemander pour toute retouche fidèle : accueil, connexion mobile et ordinateur, inscription, mes formations, lecteur, lives, communauté (2 versions), accès réservé, merci.
- **Pour Supabase :** URL du projet + clé publique `anon` (jamais la clé `service_role` dans le code du site).
- **Pour le paiement :** les liens de paiement de chaque formation chez le prestataire choisi, et la documentation de son webhook.
- **Rien n'a été supprimé, modifié ni reconstruit pendant la préparation de ce dossier.** Ce document est le seul fichier ajouté (dans le dossier de la conversation d'origine, non versionné).

---

## 7. Instructions pour la nouvelle conversation Claude

Colle ce bloc au début de la nouvelle conversation :

> Tu reprends le projet **EduNova Academy**, un SaaS de formation en ligne en français, pour un public d'Afrique centrale (FCFA, Mobile Money MTN et Airtel, WhatsApp). Le code est dans le dépôt GitHub privé **novyraagence-max/edunova-academy** (branche `main`). Commence par l'attacher et le cloner, puis lis `README.md` et ce dossier de passation. Ne recommence rien.
>
> **Stack :** React 19, TypeScript, Vite 8, Tailwind 4, Motion, React Router 7, Supabase. Couche de données double : démo (localStorage) et Supabase. Toute nouvelle fonction se code dans les deux.
>
> **État :** l'espace étudiant est codé, avec un mode démo publié sur claude.ai (artefact `9149899c-c23a-47aa-bb73-9ff8d03c8bff`). J'étais en train de tester la démo. La partie admin n'est pas commencée : je fournirai ses maquettes.
>
> **Règles :** ne prends aucune décision à ma place. Pose-moi la question pour tout ce qui est marqué « À CONFIRMER » (formules et abonnements, prestataire de paiement, hébergement vidéo, publication programmée, accès manuels, rappels de live, certificats, textes légaux). Garde l'identité visuelle actuelle : marine `#0b2a6b`, orange `#f7901e`, jaune `#ffc531`, Barlow Semi Condensed + Inter, ambassadeur en sweat blanc, courbes orange. Garde aussi les animations et le responsive. Interface en français : tutoiement pour l'étudiant, vouvoiement sur les écrans de paiement. Ne touche pas au dépôt `Webinaire-gratuit`, qui est un autre projet. Dans les effets React, toujours des accolades (`window.scrollTo` renvoie une promesse dans Chrome).
>
> **Prochaine étape :** je vais te donner mes retours sur la démo. Corrige-les, puis attends mon feu vert pour brancher Supabase ou commencer l'admin.

### Questions ouvertes à faire trancher par le propriétaire
1. Ses retours sur la démo (bugs, textes, couleurs, animations).
2. Navigation : 5 onglets (Accueil, Formations, Lives, Communauté, Profil). D'accord ?
3. Formules **Essentiel / Premium / VIP** : contenu, prix, durée. Remplacent-elles la vente à l'unité ou s'y ajoutent-elles ?
4. Prestataire de paiement : **Chariow, Moneroo ou Maketou** ?
5. Hébergeur vidéo.
6. Publication programmée des cours : par module ou par formation ? Avec date de début, ou à rythme régulier ?
7. Accès manuels et listes d'étudiants autorisés.
8. Plateforme des lives, et canal des rappels (WhatsApp, e-mail, notification).
9. Certificats : PDF ou non, et conditions d'obtention.
10. Textes légaux définitifs et images originales (logo HD, photos de l'ambassadeur, vignettes).
