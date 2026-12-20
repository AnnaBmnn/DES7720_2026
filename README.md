# DES7720_2026

[Lien vers le projet final](https://annabmnn.github.io/DES7720_2026/projet_final/core/core.html) <br>
[Lien vers le test](https://annabmnn.github.io/DES7720_2026/#test-avec-raed)<br>
[Lien vers le schéma](https://annabmnn.github.io/DES7720_2026/#le-schéma)

## TO-DO LISTE
- [x]   Mettre sur une branche le code des shaders dans le dôme


## 17/11/2026
Je suis contente de revenir à l'explorationde p5.js et du code créatif. 
J'ai très hâte d'expérimenter autour de plusieurs idées

### Idées de techniques à expérimenter pour le projet finals
+ Mediaquery css pour l'impression
+ Rendu dans le dome avec threejs
+ MIDI controller

### Idées de sentiments / thématique
+ frustration
   * écouteur qui marchent mal
   * quand un site ne charge pas 
   * problème de mot de passe oubliés
+ culpabilité
   * utilisation de l'IA
   * achat compulsif
   * scroll infini
+ le FOMO
+ ne rien faire comme résistance

Je n'ai pas encore trop d'idée pour les interaction : peut-être le clic, peut-être détecter certains choses à l'écran, peut-être le midi controller, peut-etre un niveau sonore. Je ne sais pas mais le thème va surement le définir.

## 20/11/2026
Mon plan secret à réussi. <br>
Hier j'ai eu la chance de tester mes visuels de shader dans le dome de la SAT avec un rendu en temps réel. C'était fou et ça me donne envie de tester plein de chose pour voir ce que ça donne dans la SAT. <br>
J'ai vu aussi des oeuvres web collaboratives dans le dome. Notamment un jeu en JS pour créer à plusieurs des constellations. Grâce à un code QR on se connecte au serveur, on calibre au début notre position dans le dome par le gyroscope, puis ensuite la différence entre la position de calibration et la position présente permet de faire bouger notre pointer dans l'espace. J'ai envie de réflechir à une expérience collaborative dans le dome.<br>
[ça fait longtemps que je gosse](https://no-fun.fun/) avec les shaders en glsl parce que je trouve ça marrant et j'aime partir de forme simple et travailler avec les contraintes de l'outil : écrire du code à la main et petit à petit tester et découvrir des nouveaux visuels. J'aimerais y ajouter un eprofondeur / un propos (meme si faire quelque que chose juste parce que c'est marrant ça peut aller comme un acte à contre courant face à l'hyper productivisme (dans lequel je baigne totalement)).
J'ai envie réflechir à une expérience pour ne rien faire collaborativement (interactivement). Penser à un minimum d'interaction ? Ou une interaction consciente et pensée ?<br>
(j'écris depuis un gueule de bois de trentenaire avec peu d'alcool, je rêve de rien faire et alimente en même temps ma to do list infini. Embrasser son paradoxe)
<br><br>
Représenter la to do liste infini ? 
<br>
### Inspi + Ressources 
+ [Ne rien faire au XXIe siecle](https://www.leslibraires.ca/livres/pour-une-resistance-oisive-ne-rien-jenny-odell-9782492596339.html?srsltid=AYCX9vK8zzbJjyM8zmJ8CAW9HvFcsn_j3_vcDpsOJrDQz3w6TUVRrpWn)
+ [Rien-o-thon à Nouvel Espace](https://www.instagram.com/p/DdoaY0JEZcL/?img_index=2)
+ [Se reposer c'est lutter](https://www.arteradio.com/son/se-reposer-c-est-lutter)
<br>
Retrouver la source qui dit qu'avec le capitalisme on est devenu notre propre manager intégré
Question aussi du privilège ? Qui peut se permettre de rien faire ? Au détriment de qui l'on peut ne rien faire ?
<br>
Explorer aussi la question de prendre l'espace ? J'ai failli me dégonfler hier parce que les autres personnes montrer des choses incroyable puis j'avais peur d'etre ridicule techniquement 

<video src="./assets/video/20261119/1_compressed.mp4"  height="500" controls></video>
<video src="./assets/video/20261119/2_compressed.mp4"  height="500" controls></video>


## 23/11/2026

Je me sens un peu submergée par l'ensemble des possibilités et des thèmes à explorer. 
Je vais commencer par une idée technique puis voir ce qu'il se passe. <br>
Je vais commencer par mettre le code pour faire le rendu dans le dome, puis ajouter du body detector pour le projeter.
----
Fin de la session : je suis contente d'avoir déjà réussi à intégrer Tensorflow + une structure qui fonctionne. La prochaine étape ça va etre d'utiliser ce canvas comme une texture pour mon matériel et de le passer en uniform à mon shader.
Je dois ensuite réflechir au contexte dans le dome à la SAT : dans un contexte de fête, ce qui est lourd c'est trop de lumière, trop de téléphone. L'impression d'être dans instagram.
Utiliser ml5 object détection pour détecter les téléphones. Plus il y a de téléphone plus il y a de la lumière ? Le son diminue ? Là où se trouve le téléphone cela agit comme un masque ? 
<br> Si un téléphone est détecté on affiche la tête de la personne la plus proche ? 

<br> La discussion avec un ami me fait réaliser que la fraction est plus grande lorsque que l'on part d'une interface avec un fonctionnement que l'on connait, vis à vis duquel on a des attentes.


### Suite des tests
J'ai mis en place les textures passer en uniforms dans le shader. C'est nice mais je pense qu'il faudrait mieux que je donne les points du corps pour orienter la déformation.
<img src="./assets/img/20261123_01.png"  height="500" ></img>

J'ai réalisé qu'avoir les points du corps à converitr en shader allait etre un enfer de calcul. Autant rester avec une texture transitoire, en laissant seulement les points du corps. 
<video src="./assets/video/20261123/01.mp4"  height="500" controls></video>

## 26/11/2026

### Object detection
J'ai reflechi aux frictions lorsque l'on danse dans le dome 
+ trop de lumière
+ trop de personnes sur leur téléphone
+ impression d'être DANS instagram

Je veux donc essayer en utilisant la librairie de détection d'objet de tensorflow de détecter les téléphones.
Lorsqu'ils sont détécter, ils ouvriraient des fenetres vers des motifs super lumineux (masque)(motif ou instagram ?) qui ajouterait de la lumière à l'espace de danse.
#### Etapes 1
J'ai mis en place un premier set up de détéction d'objet en utilisant tensor flow et [ce tutoriel](https://codelabs.developers.google.com/codelabs/tensorflowjs-object-detection#4). Il marche bien mais le dessin est fait en html et non dans le canvas. 
Dessiner les boudings box des téléphones dans un canvas va être ma prochaine étape. 

<video src="./assets/video/20261126/01.mp4"  height="500" controls></video>

Dans les tests on remarque aussi que le test jump, il faudra encore laisser un délai pour qu eça ne jump pas


#### Etapes 2

J'ai mis en place le mask avec un channel de ouleur pour les objets et un channel pour les pour les persons. Cela fonctionne techniquement mais la détection du téléphone n'est pas vraiment satisfaisante. Il faudrait réflechir à détecter autre chose (des verres ?) ou changer d'idée 

<video src="./assets/video/20261126/02.mp4"  height="500" controls></video>

## 30/11/2026

Liste d'idée en vrac

Chorégraphie du consentement 
Instagram qui devaient f(l)ou 
Scroll qui dérive 
Rapport au temps et Google agenda 
Ia et travailleur du click 
Feed-back : avoir des retours et effet visuel 
To do liste infini 
Onglet infini, la personne que l’on veut devenir et ballade permis les onglets  
Besoin de performer 
Se remettre en question


Travailler sur le principe de friction : Non-Positif (frustration) 
Interaction : 

Anti performance / le moins tu fais le plus c'est beau 

## 04/12/2026

Pour travailler sur la notion de feedback, j'ai récuéprer un code d'un autre repo,  qui permet de faire une capture d'écran de note écran et de la dessiner sur un canvas. Le code ciblé juste l'élement html canvas sans préciser lequel, il a donc selectionné celui qu'on utiliser pour dessiner le flow de la camera. En initalisant simplement le code, on a donc cet effet que je trouve interessant par le mix.

<img src="./assets/img/20261204_01.png"  height="500" ></img>

En tranmettant une capture de mon écran en direct on trouve un forme dans la forme, comme une fractale du bureau infini. Je trouve ç a exitant et j'ai hâte d'expemriementer après avor rpocrastiné toute la matinée.

<video src="./assets/video/20261204/01.mp4"  height="500" controls></video>


## 07/12/2026

J'ai un effet fractale quand même cool, j'ai du mal à l'imaginer dans un dispositif trouver une interaction pertinente.


<video src="./assets/video/20261207/01.mp4"  height="500" controls></video>

En parlant, ce qui serait possible de faire c'est un jeu où il faut ensemble battre la to do list, ou les onglets à fermer. Voir les tâches commes les monstres, contrer la to do list.
Ce qui est compliqué aussi c'est qu'il faut rester dans le même fenetre pour voir en même temps le résultat.

### Ouverture infini de popup-up de site anxyiogène

<img src="./assets/img/20261207_01.jpg"  height="500" ></img>

Pour faire ça
- Ouvrir une fenêtre en popup
- détecter une click pour en ouvrir une quand on en a fermé une
- recommencer
- si ça marche pas, peut-être voir en créant une alerte avec une iframe qui ouvre le site 


### test 1
- Pour commencer à tester, on va utiliser la fonction [open](https://developer.mozilla.org/fr/docs/Web/API/Window/open)

ça fonctionne bien. Je veux aussi penser au flow et à l'interface et la DA. Le bouton, la typo...

#### FIN ?
- Comment on finit ? Est-ce qu'il y a une interaction caché pour finir ? Après un certains nombre de popup ? quand on fait plus rien au bout d'un certain temps ? 

TO DO
- [ ] Dire qu'il faut choisir la window
- [ ] Faire la DA

### Question
J'ai eu pleins d'idée avec les nouvelles fenetres mais j'arrive à un blocage : soit le site charge la fenetre mais je ne peux pas l'animer, ni vérifier si elle est encore visible ou non, soit je peux faire une iframe qui outre passe les problèmes de cross origin, mais beaucoup de site ne chargent pas.
Je pourrais mettre une capture d'écran du site à la place, mais je ne sais pas si j'ai trop envie de ça. 
Je pourrais faire 2 types de fenêtre : les statiques qui sont les tâches à faires, et les distractions qui sont les iframes.

#### Test multiplication ecran
J'ai fait le test avec plusieurs écran, mais ça devient vite buggy, peut-être le mouvement peut devenir de plus en plus compliqué
- 1 : immobile
- 2 : mouvement sur 1 axes
- 3 : mouvement sur l'autre axe
- 4 : mouvement sur 2 axes
- 5 : mouvement en spirale
- 6 : mouvement en cercle
- 7 : mouvement random 

### Test : fermer une fenetre de tache avec une fenetre de distraction
Pour cela, on pourrait peut-être guider la fenetre de distraction avec les flèches ? Laisser la fenetre arriver et esperer qu'elle se place dans le bon périmètre ?
On ne peut pas focus la fentre de tache, à voir comment faire ?
Peut-être qu'on pourrait faire un jeu de rebond : il faut placer des fenetres de disctration, puis lancer une fenetre de nous qui rebondi sur les distractions pour arriver jusqu'à la tâche, quand la fenetre est dans la tâche on a gagné, mettre un cerveau dans cette fenetre ? un gif du singe avec la timbale.

<video src="./assets/video/20261207/02.mp4"  height="500" controls></video>

J'ai fais un test pour avoir la fenetre qui avance vers la fenetre de tache, le problème c'est qu'on ne peut pas avoir les coordonnées en temps réel de la fenetre final.
Prochaines étapes : 
- ajouter les distractions
- faire des niveaux
- faire un gagner et perdu
- faire la DA


## 12/12/2026

Je me disais que ce qui posait problème dans mon projet c'est que **la distraction** était le problème, plutôt que **la to do list infini**.
Je vais réflechir à ça.
Je veux ausis que l'utisateur•ice gagne vraiment en faisant rien, pas en gagnant le jeu qui devient infaisable. <br>

J'ai commencer à tester les écran you lose, au début je voulais mettee des pages "you loose" de plus petit au plus grand, l'un pardessus l'autre, mais le focus fonctionnait pas forcément pour mettre l'un par dessus l'autre, même avec un délai qui selectionne du plus loin au plus proche.

Finalement j'ai tester de faire une grille et de séparer "you" et "loose" si l'on perd. Je trouve ça trop cool et je me dis que créer des collages de fêtre va surement être pour l'utilisateur.ice le fait d'arrêter le jeu d'éviter les distraction pour faire les to do, mais de contempler, regarder et assemble. Prendre une pause et prendre le temps.

Questions
- Problème : on peut et on est incité à déplacer les distractions mais on ne peut pas l'objectifs final : comme il est souvent bloqué, on n'a pas accès aux positions en direct
- A quel point pousser les nouveaux ?
- Changer le restart de place ?


<img src="./assets/img/20261212_01.png"  height="500" ></img>
<img src="./assets/img/20261212_02.png"  height="500" ></img>


TO DO
- [ ] Le son
- [x] Les niveaux
- [x] Le on boarding
- [ ] Interface compteur jeu
- [x] Clean l'interface du dome
- [ ] Créer des fichiers CSS 
- [x] Mettre une typo nice par style de popup
- [x] En lever le timing mais mettre un bouton restart

----
J'aime l'idée qu'on ne va pas fermer toutes les fenetres et donc retrouver loose ou win ou sleep ou rest dans ton interface


### Test 
En testannt : recommencer avec u timing va beaucoup trop vite. On va faire afficher un bouton restart ou next level sous une fenêtre

## 14/12/2026 

### Retour en cours 

 - faire deux fonds : un en mode jeu quand on a gagné et un en mode kaleidoscope pour la partie gagner
 - dans le jeu : ajouter plus de popup de distractions, utiliser peut-être celle de pub des sites (Le secret pour réussir ta vir en 5 étapes...)
 - dans la version kaelidoscope du jeu, ajouter des popups en mode "You can do it" / "Keep up" "Faster" / "Stronger", comme dans un cours de cross fit commando 
 - Dans le dome, mettre plusieurs écran en mode concours, chacun est affiché à un endroit, à la fin celui qui gagne / perds est affiché en grand 


TO DO
- [ ] Dans les distractions, mettre 

### Test avec Raed 

Mon ami Raed est venu tester. 

<video src="./assets/video/20261214/test.mp4"  height="500" controls></video>
<img src="./assets/img/20261214_01.png"  height="500" ></img>

Voici les observations et ajustement : 

#### Observations 1
- Il ne comprends pas ce qu'il faut faire au début. Il n'a pas le temps de lire les instructions et ça va vraiment vite.
<br>
* Ajustement *
Remettre la première étape vraiment simple avec une seule distraction pas en aléatoire.
Mettre la fenetre d'instruction, ajouter un click si possible pour dire "commencer"

#### Observations 2
- Quand il lit les observations, il ne fait pas la différences entre ce qui est une distraction, le joueur et l'objectif. 
<br>
* Ajustement *
Je pense que avec la première étape simplifié cela sera plus clair, à tester

#### Observation 3 
- Par rapport à la popup du player qui avance, il l'a comparé  au temps qui passe, vraiment interessant. 
<br>
* Ajustement *
Vraiment interessant. 

#### Observation 4
- Il ne comprend pas à quoi sert le fond, juste décoratif. 
<br>
* Ajustement *
Comme dit dans les retours, l'utiliser pour donner des instructions. 
Raed proposait aussi que le rond s'éloigne et revient vers ici, pour montrer le temps qui passe. 

#### Observation 5
- Au bout d'un moment il arrete de jouer et observe
* L'intention fonctionne *


### Niveaux suite aux retours

#### Niveau 1 : vraiment simple : le joueur -> fenetre -> objectif
#### Niveau 2 : un peu d'aléatoire : le joueur -> fenetre alé * 3 -> objectif
#### Niveau 3 et ++ : un peu d'aléatoire + on ajoute une fenetre tous les x temps + on augmente le niveau : le joueur -> fenetre alé * 3 + nouvelle fenetre * 30s -> objectif


#### TO DO
Liste de TODO suite aux retours.
- [x] Remettre le niveau simple
- [x] Mettre les instructions 
- [x] Mettre un fond avec les instruction "VA PLUS VITE" pendant le jeux puis kaléidoscope
- [x] Faire les 3 niveaux
- [ ] Sons
- [ ] Prendre en compte les fenetres d'états comme des distractions


## 16/12/2026

J'ai ajouté les messages motivationnels, j'ai du tourner les image spour les lire dansle bons sens. quand on joue j'hésite en ajouter juste les message ou les message et le fond screen capture

PAIN IS TEMPORARY PRIDE IS FORVER

<video src="./assets/video/20261216/01.mp4"  height="500" controls></video>

Je vais encore mettre les sons 
- FOnd quand on joue
_ FOnd entre les séances
- SOns gagné 
- Sons perdu


## 19/12/2026

Pour faire le schéma, j'ai décidé de le faire en 3D sur [threejs Editor](https://threejs.org/editor/). J'ai utilisé des primitive et des materiels et faire une capture d'écran video de la suite d'étape du jeu :
<br>
STRESS -> FRUSTRATION -> JOIE -> STRESS -> FRUSTRATION -> JOIE -> STRESS -> FRUSTRATION -> JOIE -> STRESS -> FRUSTRATION -> JOIE -> STRESS -> FRUSTRATION -> JOIE -> STRESS -> FRUSTRATION -> JOIE -> ENNUIE ===> MEDITATION CONTEMPLATIVE

<br>
[Télécharger le modèle 3D](./assets/models/AnnaBaumannSchema.glb)
[Voir le modèle 3D](https://annabmnn.github.io/DES7720_2026/schema.html)

## Le schéma

<video src="./assets/video/schema.mp4"  height="500" controls></video>