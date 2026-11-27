/* EDL — Écrans   ·   app 2.34.27 (27/11/2026)

   2.34.27 : version alignée. Aucun changement de comportement.
   2.34.26 : marques de version internes d'app.js, pdf.js et visite.js remises en accord (2.34.25 affichait « Mise à jour incomplète »).
   2.34.25 : BOUTON « VÉRIFIER DANS MIROIR » sur l'écran de fin de visite.
   Il ouvre l'application Miroir sur cette visite. Miroir lit le fichier de
   la visite déposé dans OneDrive, télécharge chaque photographie et la
   compare à l'empreinte SHA-256 calculée ici, sur l'appareil, au moment de
   la prise : identique au bit près, ou à reprendre. Lecture seule : Miroir
   ne modifie rien dans OneDrive. Rien d'autre ne change dans EDL — ni la
   prise de vue, ni la file d'envoi, ni la signature, ni le courriel.

   2.34.24 : UN ÉCHEC DE RETRAIT POUVAIT RESTER MUET, et un compte de
   plus était faux.

   LE SILENCE. La croix n'est pas désactivée pendant le retrait — un
   écran dont on ne peut pas sortir, en cave, en pleine visite, serait
   pire que tout. Elle peut donc refermer l'aperçu AVANT que le retrait
   n'échoue, et le message était alors écrit dans un élément détaché du
   document : jamais vu, la photographie restant au procès-verbal sans un
   mot. Il va désormais là où il sera vu — dans l'aperçu s'il est encore
   ouvert, dans le bandeau de la page s'il a été refermé, puisque le
   voile ne le masque plus. Trouvé en auditant les chemins d'exécution,
   non les commentaires.

   LE COMPTE. « retirerPhotoEtConstat fait trois écritures de suite » :
   il en fait quatre — la file d'attente, la visite, les constatations,
   le journal. Treizième énoncé faux de la journée, et le deuxième écrit
   APRÈS avoir posé la règle. Le nombre disparaît donc, et le banc 36 ne
   surveille plus les seuls comptes auxquels je pense : il relève TOUT
   nombre écrit en prose dans ces commentaires, et exige que chacun soit
   vérifié ou explicitement toléré.

   2.34.23 : UN ONZIÈME ÉNONCÉ FAUX, de la famille même que les dix
   précédents. « Ils viennent tous les trois du même gabarit, écrit six
   lignes plus haut » : il est vingt-quatre lignes plus haut. La 2.34.22
   venait de poser la règle — plus de nombre en prose là où rien ne le
   contrôle — et l'enfreignait dans le commentaire qu'elle réécrivait.

   La distance est retirée : elle n'apprenait rien que le lecteur n'ait
   sous les yeux. Et les DEUX nombres qui restent dans ces blocs — le
   compte des éléments tenus, la valeur du z-index du voile — passent
   sous la surveillance du banc 36, où se trouvait déjà le compte des
   décisions. Poser une règle ne suffit pas ; il faut qu'une machine la
   tienne.

   2.34.22 : DIX ÉNONCÉS FAUX DANS LA DOCUMENTATION DU CODE, trouvés en
   la relisant à la demande de Jean-Marc. Des comptes qui ne tombaient
   pas juste, une raison attribuée à la mauvaise cause, une fréquence et
   un numéro de version inventés, des tournures au passé décrivant des
   pannes que personne n'a vécues — déduites de la documentation de
   WebKit, ou corrigées avant toute livraison — et une garde qui faisait
   mentir le commentaire d'à côté.

   Dans cette application le commentaire EST la documentation, et un
   commentaire faux coûte au lecteur suivant. Les blocs fautifs sont donc
   réécrits en entier et non rapiécés : une numérotation recousue à la
   main est précisément ce qui a produit la première de ces erreurs.

   LEÇON RETENUE, et c'est la seule qui vaille : plus de nombre écrit en
   prose là où rien ne le contrôle. « Les quatre mêmes gestes » est
   tombé faux au premier geste ajouté, « trois décisions » au premier
   remaniement. Le code et les bancs tiennent les comptes ; les
   commentaires disent le pourquoi.

   Les gardes « if (zone) » de apercuPhoto disparaissent au passage :
   elles protégeaient un élément dont les deux voisins ne l'étaient pas,
   et faisaient donc mentir le commentaire d'à côté. C'est le seul
   changement de comportement de cette version, et il ne porte que sur
   un cas impossible.

   2.34.21 : la phrase de l'aperçu sur OneDrive est retirée. Elle ne
   s'affichait que si Microsoft avait DÉJÀ confirmé le dépôt — or
   l'envoi part à l'instant de la prise et l'aperçu s'ouvre une
   fraction de seconde plus tard : la condition était presque toujours
   fausse, alors que le fichier partait bel et bien. La rendre
   inconditionnelle faisait un paragraphe à lire sous chaque
   photographie, en pleine visite, pour une information qui ne change
   pas le geste : ratée, on la refait de toute façon. Elle est donc
   passée au mode d'emploi, et l'aperçu ne porte plus que la
   photographie, sa face, son nom, la croix et « Refaire ».

   2.34.20 : LA PHOTOGRAPHIE PRISE S'AFFICHE. L'écran d'une pièce ne
   montrait jamais l'image — le nom du fichier, l'état du transfert, le
   champ de description, mais pas la photographie. Un cliché flou ne se
   découvrait qu'au procès-verbal, la visite terminée et le logement
   rendu. L'aperçu s'ouvre donc à la prise et reste jusqu'à la croix ;
   « Refaire » retire le mauvais cliché et ramène l'écran de la pièce,
   prêt pour le suivant. Voir apercuPhoto pour les quatre contraintes
   qui en fixent la forme.

   2.34.19 : version alignée. Aucun changement de comportement.

   2.34.18 : la barre des faces passe à deux rangées — surface au-dessus,
   orientation en dessous — et change de surface sans quitter le côté de
   la pièce. Trois compteurs au lieu de douze : ce qu'il sert à voir,
   c'est qu'aucun plafond n'a été photographié. « Retour aux pièces »
   figure aussi EN HAUT des cinq écrans ; celui du haut CLIQUE celui du
   bas, pour qu'il n'y ait jamais deux logiques de retour ni deux boutons
   de même identifiant.

   2.34.17 : version alignée. Aucun changement de comportement.

   2.34.16 : le filet contre les écritures perdues ne se nourrit plus de
   lui-même. Il consigne au journal par une fonction ASYNCHRONE : appelée
   sans .catch, son propre échec produisait une nouvelle promesse
   abandonnée, qui rappelait le filet. Et le cas où elle échoue — base
   locale pleine — est précisément celui pour lequel ce filet existe.

   2.34.15 : version alignée. Aucun changement de comportement.

   2.34.14 : version alignée sur app.js. Aucun changement de comportement.

   2.34.13 : filet contre les écritures perdues. Vingt-huit traitements
   enregistraient sans rattraper leurs erreurs : une opération qui n'aboutit
   pas affiche désormais un bandeau qui invite à vérifier la saisie, au lieu
   d'échouer en silence. Le fil d'Ariane ne peut plus afficher « undefined »
   si le type de visite manque.

   2.34.7 : plus rien de l'application à la racine OneDrive. Un dossier EDL
   accueille la table des correspondances et un nouveau fichier de réglages,
   qui conserve l'adresse du scénario de fin de visite. Elle est relue au
   démarrage quand iOS a vidé le stockage du téléphone.

   2.34.6 : marque de version, alignée sur la clause d'aménagement du prêt.

   2.34.5 : l'encadré des manques porte l'identifiant bloc-manques, pour être
   distingué des autres blocs d'erreur de l'écran.

   2.34.4 : une carte fermée par photographie, six teintes qui tournent et un
   badge « Photo n » au-dessus du nom du fichier ; carte d'identité et courriel
   réunis dans un bloc rouge encadré, pour TOUS les preneurs ; carte d'identité
   en saisie libre, lettres comprises (les cartes françaises en contiennent) ;
   « Terminer la visite » verrouillé tant qu'aucune clé n'est renseignée ou que
   l'état général reste sans réponse. Les compteurs ne bloquent pas.

   2.34.3 : panneau de visée allégé. Les deux paragraphes d'explication
   (« Deux façons de lire la référence… » et l'état du zoom caméra) sont
   retirés de l'écran et repris au mode d'emploi, section 5 bis. Les bornes
   de l'objectif s'affichent désormais en gris à droite du titre « Zoom de
   la CAMÉRA ». Le déclencheur rond remonte sous les boutons Cadre/Contours.
   Les trois curseurs du panneau prennent la classe « large » (index 2.32.2).

   2.34.2 : à l'écran des identités, les blocs « Avenant au bail — dates du
   bail » et « Prêt de meubles — mobilier prêté » prennent le style rouge et
   gras du bloc « Bail » du récapitulatif.

   2.34.1 : l'interrupteur du prêt de meubles passe dans le bloc rouge
   « Bail », sous l'avenant ; avertissement avant « Commencer la visite »
   (entrée seulement, Biche, Nimy, Petite Guirlande, La Fermette) rappelant
   l'avenant et le prêt, avec « Commencer la visite » et « Modifier ».

   2.34.0 : prêt de meubles de la S.A. SAMADHI — interrupteur réservé à
   Biche, Nimy, Petite Guirlande et La Fermette ; description du mobilier
   obligatoire à l'écran des identités ; confirmation distincte à la
   lecture ; verrou de signature ; code AV / PM dans le nom du PV.

   2.33.2 : les écrans de lecture, de réserves et le verrou de signature
   attendent la fin des écritures en base avant de relire la visite — un
   « oui » suivi aussitôt d'un bouton faisait refuser la signature à tort ;
   dates du bail modifiables à l'écran des identités quand l'avenant est
   joint.

   2.33.1 : interrupteur « Avenant au bail » réservé à Biche, Nimy et Petite
   Guirlande (les quatre autres immeubles n'ont pas d'avenant) ; signature
   refusée si la prise de connaissance de l'avenant n'est pas enregistrée ;
   avertissement quand l'année de fin du bail n'est pas postérieure au début.

   2.33.0 : avenant au bail relatif au calcul des charges, joint au PV
   d'ENTRÉE à Biche, Nimy et Petite Guirlande — chacun son modèle. Champ
   « Fin du bail » affiché aussi à l'entrée, clause internet oui / non,
   civilité MR / MME par preneur, confirmation distincte de la prise de
   connaissance de l'avenant avant les réserves et les signatures.

   2.32.1 : intégration du banc essai-recalage (essai 8.8) dans la visée
   guidée — seuil 45 %, qualité 0,92, échelle de départ 65 %, zoom de la
   CAMÉRA réglé à la main puis affiné, relais au zoom de la RÉFÉRENCE,
   chronomètre de mise en place, modes Cadre et Contours, prise plein
   format. Rien hors de la visée n'est touché.

   Étape 3 : démarrage d'une visite. La capture arrive à l'étape suivante. */

/* Marque de version : les autres fichiers doivent porter la même. */
var VERSION_APP_JS = "2.34.27";

var E = {
  installee: false,
  connecte: false,
  liste: null,
  brouillon: {},     // visite en cours de préparation
  ecran: "accueil",
};

function $(id) { return document.getElementById(id); }

/* Celui qui dresse le constat. Julien fait presque toutes les visites ;
   le champ reste modifiable pour les rares fois où ce n'est pas lui.
   L'article 27, §5, 2°, du décret wallon exige l'identité ET la qualité
   de l'auteur des constatations. */
var AUTEUR_PAR_DEFAUT = (typeof CONFIG !== "undefined" &&
  CONFIG.auteur_constatations_defaut) || "Julien GERARD";
/* Les aperçus occupent de la mémoire jusqu'à leur libération. On libère
   ceux de l'écran précédent à CHAQUE changement d'écran, et non au seul
   retour : iOS ferme une application qui consomme trop, en pleine visite. */
var _apercusAffiches = [];
var _apercusEnCours = [];

function noterApercu(url) { if (url) _apercusEnCours.push(url); return url; }

function libererApercus() {
  _apercusAffiches.forEach(u => { try { URL.revokeObjectURL(u); } catch (_) {} });
  _apercusAffiches = _apercusEnCours;
  _apercusEnCours = [];
}

/* Le redessin remplace tout le contenu, et le navigateur revient alors en
   haut de page. Sur l'écran d'une pièce, coché une photo faisait remonter
   l'écran : le doigt restait au même endroit, mais la photo qui s'y
   trouvait n'était plus la même, et on cochait la mauvaise.

   On conserve donc la position quand le MÊME écran se redessine. Un
   changement d'écran, lui, doit bien repartir du haut. */
var _ecranAffiche = null;

/* « RETOUR AUX PIÈCES », EN HAUT AUSSI.

   Le bouton n'existait qu'en bas. Dans une pièce chargée de
   photographies et de constatations, il fallait dérouler tout l'écran
   pour en sortir.

   CELUI DU HAUT CLIQUE CELUI DU BAS, au lieu de refaire son travail.
   Deux boutons portant le même identifiant auraient été pires que rien :
   $("btn-retour") n'en renvoie qu'un, et l'autre perdrait son action
   sans que rien ne le signale. Ici il n'y a qu'une seule logique de
   retour, et elle ne peut pas diverger — à chaque écran, quelle que soit
   la destination choisie par cet écran-là. */
function retourEnHaut() {
  return `<button class="secondaire retour-haut" data-retour-haut
    >Retour aux pièces</button>`;
}

document.addEventListener("click", (e) => {
  const cible = e && e.target;
  if (!cible || typeof cible.closest !== "function") return;
  if (!cible.closest("[data-retour-haut]")) return;
  const bas = document.getElementById("btn-retour");
  if (bas) bas.click();
});

function vue(html, memeEcran) {
  /* La clé inclut la pièce : passer du séjour à la cuisine reste l'écran
     « piece », mais c'est un contenu neuf, qui doit repartir du haut. */
  const cle = String(E.ecran) + "|" + String(E.piece || "");
  const identique = memeEcran === true ||
    (memeEcran !== false && _ecranAffiche === cle);
  const boite = $("vue");
  const y = identique ? (window.scrollY || document.documentElement.scrollTop || 0) : 0;

  /* FIGER LA HAUTEUR PENDANT L'ÉCHANGE.

     Remplacer le contenu vide la page un instant. Sa hauteur retombe
     presque à zéro, et Safari ramène aussitôt le défilement à la seule
     position possible : le haut. Replacer ensuite ne suffit pas — la
     consigne est écrêtée à son tour tant que la page n'a pas repris sa
     hauteur.

     On impose donc l'ancienne hauteur au conteneur avant l'échange, et on
     ne la libère qu'une fois le nouveau contenu en place. Safari n'a alors
     jamais l'occasion de rabattre la position.

     Symptôme corrigé : cocher la troisième photographie d'une pièce
     faisait remonter l'écran, et le doigt cochait la première. */
  const hauteur = identique && boite ? boite.offsetHeight : 0;
  if (hauteur > 0) boite.style.minHeight = hauteur + "px";

  libererApercus();
  boite.innerHTML = html;
  _ecranAffiche = cle;

  if (y > 0) {
    window.scrollTo(0, y);
    /* Deux cycles d'affichage : le premier laisse Safari calculer la
       nouvelle hauteur, le second replace pour de bon. Un seul cycle se
       révélait trop tôt sur iPhone. */
    requestAnimationFrame(() => {
      window.scrollTo(0, y);
      requestAnimationFrame(() => {
        window.scrollTo(0, y);
        if (hauteur > 0) boite.style.minHeight = "";
      });
    });
  } else {
    if (hauteur > 0) boite.style.minHeight = "";
    if (!identique) window.scrollTo(0, 0);
  }
}
function titre(t, s) { $("titre").textContent = t; $("sous-titre").textContent = s || ""; }
function avert(html) { $("avertissement").innerHTML = html; }
function echapper(s) { return String(s == null ? "" : s).replace(/[<>&"]/g, c =>
  ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;" }[c])); }

function boutonsChoix(items) {
  return items.map(i =>
    `<button class="choix" data-val="${echapper(i.valeur)}">${echapper(i.libelle)}` +
    (i.droite ? `<span class="droite">${echapper(i.droite)}</span>` : "") + `</button>`
  ).join("");
}

function surChoix(fn) {
  $("vue").querySelectorAll("button.choix").forEach(b => {
    b.onclick = () => fn(b.getAttribute("data-val"));
  });
}

// --- Écran d'accueil -----------------------------------------------------

async function ecranAccueil() {
  E.ecran = "accueil";
  titre("EDL — État des Lieux", E.connecte ? nomUtilisateur() : "Non connecté");

  const ouvertes = await visitesEnCours();
  const terminees = await visitesTerminees();
  const attente = await nombreEnAttente();

  let html = "";

  if (ouvertes.length) {
    html += `<div class="bloc"><h2>${ouvertes.length} visite${
      ouvertes.length > 1 ? "s" : ""} en cours</h2>` +
      ouvertes.map((v, i) => `<div class="comp comp-alerte">
        <div class="ligne"><span>${echapper(v.bien.unite_source)}</span>
          <span class="val">${v.type}</span></div>
        <p class="note">commencée le ${new Date(v.date_debut).toLocaleString("fr-BE")} ·
          ${v.photos.length} photo${v.photos.length > 1 ? "s" : ""} ·
          ${v.pieces.reduce((n, p) => n + p.constatations.length, 0)} constatation(s)</p>
        <button class="mini" data-reprendre="${i}">Reprendre</button>
        <button class="mini secondaire" data-abandonner="${i}">Abandonner</button>
      </div>`).join("") + `</div>`;
  }

  html += `<div class="bloc"><h2>Nouvelle visite</h2>`;
  if (!E.connecte) {
    html += `<p class="note">Connexion à OneDrive nécessaire.</p>
             <button id="btn-connexion">Se connecter à OneDrive</button>`;
  } else if (!E.installee) {
    html += `<p class="note">Application non installée sur l'écran d'accueil.</p>
             <button disabled>Démarrer une visite</button>`;
  } else {
    html += `<button id="btn-nouvelle">Démarrer une visite</button>`;
  }
  html += `</div>`;

  if (terminees.length) {
    html += `<div class="bloc"><h2>${terminees.length} visite${
      terminees.length > 1 ? "s terminées" : " terminée"}</h2>` +
      terminees.slice(0, 8).map((v, i) => `<div class="comp">
        <div class="ligne"><span>${echapper(v.bien.unite_source)} — ${v.type}</span>
        <span class="val gris">${new Date(v.date_debut).toLocaleDateString("fr-BE")}</span></div>
        ${v.version_doc && v.version_doc !== "V1"
          ? `<p class="note gris">Version ${echapper(v.version_doc)}</p>` : ""}
        ${v.statut === "signee" && finVisiteDisponible()
          ? `<button class="mini secondaire" data-renvoi="${i}">${
              (v.preuve && v.preuve.courriel_envoye) ? "Renvoyer" : "Rapport et courriel"}</button>`
          : ""}
        ${v.statut === "signee"
          ? `<button class="mini secondaire" data-rectifier="${i}">Rectifier</button>` : ""}
      </div>`).join("") +
      `<button class="mini secondaire" id="btn-purge">Effacer les visites terminées</button></div>`;
  }

  html += `<div class="bloc"><h2>État</h2>
    <div class="ligne"><span>Compte</span><span class="val ${E.connecte ? "ok" : "ko"}">${
      E.connecte ? echapper(nomUtilisateur()) : "non connecté"}</span></div>
    <div class="ligne"><span>Installée sur l'écran d'accueil</span><span class="val ${
      E.installee ? "ok" : "ko"}">${E.installee ? "oui" : "non"}</span></div>
    <div class="ligne"><span>Photos en attente d'envoi</span><span class="val ${
      attente ? "ko" : "ok"}">${attente}</span></div>
    </div>`;

  html += await blocEnvoi();

  html += `<button class="aide" id="btn-aide">Mode d'emploi</button>`;

  if (E.connecte) {
    html += `<button class="secondaire" id="btn-ia">Description par IA${
      iaDisponible() ? "" : " — non configurée"}</button>`;
    html += `<button class="secondaire" id="btn-reglage-fin">Rapport et courriel${
      finVisiteDisponible() ? "" : " — non configuré"}</button>`;
    html += `<button class="secondaire" id="btn-comparer">Comparer avec OneDrive</button>`;
    html += `<button class="secondaire" id="btn-deconnexion">Se déconnecter</button>`;
  }

  const rappel = rappelGmail();
  if (rappel) avert(rappel); 

  vue(html);
  $("pied").textContent = "Version " + CONFIG.version_app;

  if ($("btn-aide")) $("btn-aide").onclick = () => ecranAide();
  brancherEnvoi(() => ecranAccueil());
  if ($("btn-connexion")) $("btn-connexion").onclick = () => seConnecter();
  if ($("btn-deconnexion")) $("btn-deconnexion").onclick = () => seDeconnecter();
  if ($("btn-comparer")) $("btn-comparer").onclick = () => ecranComparaison();
  if ($("btn-ia")) $("btn-ia").onclick = () => ecranIA();
  if ($("btn-reglage-fin")) $("btn-reglage-fin").onclick = () => ecranReglageFin();
  if ($("btn-nouvelle")) $("btn-nouvelle").onclick = () => ecranType();

  $("vue").querySelectorAll("[data-reprendre]").forEach(b => b.onclick = () =>
    ecranVisiteReprise(ouvertes[parseInt(b.getAttribute("data-reprendre"), 10)]));

  $("vue").querySelectorAll("[data-abandonner]").forEach(b => b.onclick = () =>
    ecranAbandon(ouvertes[parseInt(b.getAttribute("data-abandonner"), 10)]));

  $("vue").querySelectorAll("[data-renvoi]").forEach(b => b.onclick = () => {
    const v = terminees[parseInt(b.getAttribute("data-renvoi"), 10)];
    VISITE = v;
    E.finRapport = undefined; E.finCourriel = undefined; E.finMessage = "";
    ecranFinVisite(v);
  });

  $("vue").querySelectorAll("[data-rectifier]").forEach(b => b.onclick = () =>
    ecranRectification(terminees[parseInt(b.getAttribute("data-rectifier"), 10)]));

  if ($("btn-purge")) $("btn-purge").onclick = async () => {
    const b = $("btn-purge");
    b.disabled = true; b.textContent = "Effacement…";
    try {
      for (const v of terminees) await supprimerVisite(v.visit_id);
    } catch (e) {
      await journaliser("purge_echouee", String(e && e.message));
    }
    await ecranAccueil();
  };
}

/* La connexion Gmail de Make expire : sans réautorisation, l'envoi du
   procès-verbal au locataire s'arrête sans prévenir. On alerte chaque
   jour à partir de huit jours avant. */
function rappelGmail() {
  const m = CONFIG.make || {};
  if (!m.gmail_reautoriser_le) return null;
  const echeance = new Date(m.gmail_reautoriser_le + "T12:00:00");
  if (isNaN(echeance.getTime())) return null;
  /* Compté en jours de calendrier, pas en heures : sinon le décompte
     changeait selon l'heure à laquelle on ouvrait l'application. */
  const minuit = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const jours = Math.round((minuit(echeance) - minuit(new Date())) / 86400000);
  const seuil = m.gmail_alerte_jours || 8;
  if (jours > seuil) return null;

  if (jours < 0) {
    return `<div class="erreur"><strong>Connexion Gmail expirée</strong>
      Depuis le ${echeance.toLocaleDateString("fr-BE")}. L'envoi du procès-verbal
      au locataire ne fonctionne plus. Réautorise la connexion dans Make,
      puis mets à jour la date dans config.js.</div>`;
  }
  return `<div class="avert"><strong>Connexion Gmail à réautoriser${
    jours === 0 ? " AUJOURD'HUI" : " dans " + jours + " jour" + (jours > 1 ? "s" : "")}</strong>
    Échéance le ${echeance.toLocaleDateString("fr-BE")}. Passé cette date,
    l'envoi du procès-verbal au locataire s'arrêtera. Va dans Make,
    connexions, et réautorise Gmail.</div>`;
}

/* Une correction après signature ne modifie JAMAIS le document signé :
   elle crée une version suivante, qui devra être signée à son tour.
   L'ancienne reste dans le dossier, avec son empreinte. */
function ecranRectification(visite, message) {
  E.ecran = "rectification";
  const suivante = "V" + ((parseInt(String(visite.version_doc || "V1")
    .replace(/\D/g, ""), 10) || 1) + 1);

  titre("Rectifier", visite.bien.unite_source);
  vue(`${message ? `<div class="erreur">${echapper(message)}</div>` : ""}
    <div class="avert"><strong>Le document signé ne sera pas modifié</strong>
      La version ${echapper(visite.version_doc || "V1")}, signée le
      ${new Date(visite.date_signature || visite.date_debut).toLocaleString("fr-BE")},
      reste dans le dossier avec son empreinte. Une rectification crée la version
      ${echapper(suivante)}, qui devra être relue et signée par les deux parties.</div>

    <div class="bloc"><h2>Motif de la rectification</h2>
      <textarea id="motif" rows="3"
        placeholder="Ce qui doit être corrigé, et pourquoi. Ce texte figurera au document.">${
        echapper(E.motifRectif || "")}</textarea>
      <p class="note">Le motif est inscrit au procès-verbal de la nouvelle version :
      il explique au lecteur pourquoi deux documents coexistent.</p>
    </div>

    <div class="bloc"><h2>Ce qui sera repris</h2>
      <p class="note">Constatations, photographies, compteurs, clés, état général
      et réserves de la version précédente. Tu pourras tout modifier avant de
      signer à nouveau.</p>
    </div>

    <button id="btn-creer-version">Créer la version ${echapper(suivante)}</button>
    <button class="secondaire" id="btn-annuler">Annuler</button>`);

  $("btn-creer-version").onclick = async () => {
    const motif = $("motif").value.trim();
    if (!motif) {
      return ecranRectification(visite,
        "Écris d'abord le motif : il figurera au document et explique " +
        "pourquoi deux versions coexistent.");
    }
    E.motifRectif = motif;
    if (!(await confirmer("Créer la version " + suivante + " ?",
        "La version signée reste intacte. La nouvelle devra être signée par " +
        "les deux parties pour avoir effet.", "Oui, créer"))) return;
    try {
      const copie = await nouvelleVersion(visite, motif);
      E.motifRectif = "";
      VISITE = copie;
      vue(`<div class="succes">Version ${echapper(copie.version_doc)} créée</div>
        <div class="bloc"><h2>${echapper(copie.bien.unite_source)}</h2>
          <div class="ligne"><span>Version précédente</span><span class="val">${
            echapper(copie.version_precedente.version)}, signée le ${
            new Date(copie.version_precedente.date_signature).toLocaleDateString("fr-BE")
            }</span></div>
          <div class="ligne"><span>Motif</span><span class="val">${echapper(motif)}</span></div>
          <p class="note">Le contenu de la version précédente a été repris.
          Corrige ce qui doit l'être, puis fais signer à nouveau les deux parties.</p>
        </div>
        <button id="btn-ouvrir">Ouvrir la version ${echapper(copie.version_doc)}</button>
        <button class="secondaire" id="btn-acc">Retour à l'accueil</button>`);
      $("btn-ouvrir").onclick = () => ecranVisiteReprise(copie);
      $("btn-acc").onclick = () => ecranAccueil();
    } catch (e) {
      vue(`<div class="erreur"><strong>Impossible</strong>${echapper(e.message)}</div>
           <button class="secondaire" id="btn-r">Retour</button>`);
      $("btn-r").onclick = () => ecranAccueil();
    }
  };
  $("btn-annuler").onclick = () => { E.motifRectif = ""; ecranAccueil(); };
}

function ecranAbandon(visite) {
  titre("Abandonner la visite", visite.bien.unite_source);
  vue(`<div class="avert"><strong>Cette visite sera effacée de l'appareil</strong>
      ${visite.photos.length} photo(s) et
      ${visite.pieces.reduce((n, p) => n + p.constatations.length, 0)} constatation(s).<br><br>
      Les fichiers déjà déposés dans OneDrive ne sont PAS supprimés :
      à toi de les effacer si besoin.</div>
    <button id="btn-confirmer">Oui, abandonner cette visite</button>
    <button class="secondaire" id="btn-annuler">Annuler</button>`);
  $("btn-confirmer").onclick = async () => {
    $("btn-confirmer").disabled = true;
    try {
      await supprimerVisite(visite.visit_id);
      await journaliser("visite_abandonnee", { visit_id: visite.visit_id });
    } catch (e) {
      vue(`<div class="erreur"><strong>Abandon impossible</strong>${echapper(e.message)}</div>
           <button class="secondaire" id="btn-retour">Retour</button>`);
      $("btn-retour").onclick = () => ecranAccueil();
      return;
    }
    await ecranAccueil();
  };
  $("btn-annuler").onclick = () => ecranAccueil();
}

// --- 1. Type de visite ---------------------------------------------------

function ecranType() {
  E.ecran = "type";
  E.brouillon = {};
  titre("Type de visite", "Étape 1 sur 5");
  vue(`<div class="bloc">${boutonsChoix([
    { valeur: "EDLE", libelle: "État des lieux d'ENTRÉE", droite: "EDLE" },
    { valeur: "EDLS", libelle: "État des lieux de SORTIE", droite: "EDLS" },
  ])}</div><button class="secondaire" id="btn-retour">Annuler</button>`);
  surChoix(v => { E.brouillon.type = v; ecranImmeuble(); });
  $("btn-retour").onclick = () => ecranAccueil();
}

// --- 2. Immeuble et unité ------------------------------------------------

async function ecranImmeuble() {
  E.ecran = "immeuble";
  titre("Immeuble", "Étape 2 sur 5");
  vue(`<p class="note">Lecture de la liste des locataires…</p>`);
  try {
    E.liste = await chargerLocataires();
  } catch (e) {
    /* Une reconnexion Microsoft en cours n'est pas une panne : la page va
       se recharger d'elle-même. Afficher « Liste indisponible » avec un
       bouton Retour donnait l'impression d'un cul-de-sac, et le repeint
       pouvait couper la navigation. On dit ce qui se passe, sans bouton. */
    const msg = String((e && e.message) || "");
    if (/Reconnexion à Microsoft/.test(msg)) {
      vue(`<div class="avert"><strong>Reconnexion à Microsoft</strong>${echapper(msg)}</div>`);
      return;
    }
    vue(`<div class="erreur"><strong>Liste indisponible</strong>${echapper(msg)}</div>
         <button class="secondaire" id="btn-retour">Retour</button>`);
    $("btn-retour").onclick = () => ecranAccueil();
    return;
  }
  vue(`<p class="fil">${echapper(E.brouillon.type || "")}</p><div class="bloc">${
    boutonsChoix(E.liste.immeubles.map(i => ({
      valeur: i.immeuble_id, libelle: i.nom, droite: i.unites.length + " unités",
    })))}</div><button class="secondaire" id="btn-retour">Retour</button>`);
  surChoix(id => ecranUnite(id));
  $("btn-retour").onclick = () => ecranType();
}

function ecranUnite(immeubleId) {
  E.ecran = "unite";
  const imm = E.liste.immeubles.find(i => i.immeuble_id === immeubleId);
  E.brouillon.immeuble_id = immeubleId;
  E.brouillon.immeuble_nom = imm.nom;
  titre("Unité", "Étape 2 sur 5 — " + imm.nom);
  vue(`<p class="fil">${echapper(E.brouillon.type || "")} · ${echapper(imm.nom)}</p><div class="bloc">${
    boutonsChoix(imm.unites.map(u => ({
      valeur: u.designation,
      libelle: u.designation,
      droite: u.inoccupe ? "inoccupé" : (u.locataire || ""),
    })))}</div><button class="secondaire" id="btn-retour">Retour</button>`);
  surChoix(d => ecranDossier(d));
  $("btn-retour").onclick = () => ecranImmeuble();
}

// --- 3. Dossier OneDrive -------------------------------------------------

async function ecranDossier(designation) {
  E.ecran = "dossier";
  const imm = E.liste.immeubles.find(i => i.immeuble_id === E.brouillon.immeuble_id);
  const unite = imm.unites.find(u => u.designation === designation);
  E.brouillon.designation = designation;
  E.brouillon.preneurs = unite.preneurs;

  titre("Dossier OneDrive", "Étape 3 sur 5");
  vue(`<p class="note">Recherche du dossier…</p>`);

  let r;
  try { r = await resoudreDossierUnite(E.brouillon.immeuble_id, designation); }
  catch (e) { return erreurEcran(e.message, () => ecranUnite(E.brouillon.immeuble_id)); }

  if (r.statut === "approuve_absent") {
    return erreurEcran({ html:
      `Le dossier approuvé « ${echapper(r.attendu)} » n'existe plus dans « ${
        echapper(imm.dossier_onedrive)} ».<br><br>Passe par « Comparer avec OneDrive » pour le redésigner.` },
      () => ecranUnite(E.brouillon.immeuble_id));
  }

  if (r.statut === "introuvable") {
    return erreurEcran({ html:
      `Aucun dossier ne correspond à « ${echapper(designation)} » dans « ${
        echapper(imm.dossier_onedrive)} ».<br><br>Dossiers présents : ${
        echapper((r.tous || []).join(", "))}` },
      () => ecranUnite(E.brouillon.immeuble_id));
  }

  if (r.statut === "ambigu") {
    vue(`<div class="avert"><strong>Deux dossiers possibles</strong>
      « ${echapper(designation)} » peut correspondre à plusieurs dossiers.
      Choisis lequel.</div>
      <div class="bloc">${boutonsChoix(r.candidats.map(c => ({
        valeur: c.nom, libelle: c.nom })))}</div>
      <button class="secondaire" id="btn-retour">Retour</button>`);
    surChoix(nom => {
      const c = r.candidats.find(x => x.nom === nom);
      E.brouillon.confirmee = true;
      suiteDossier(c.nom, c.ref);
    });
    $("btn-retour").onclick = () => ecranUnite(E.brouillon.immeuble_id);
    return;
  }

  E.brouillon.confirmee = r.approuvee === true;
  suiteDossier(r.nom, r.ref);
}

async function suiteDossier(nomUnite, refUnite) {
  E.brouillon.dossier_unite = nomUnite;
  vue(`<p class="note">Lecture des dossiers locataires…</p>`);
  let locs;
  try { locs = await listerDossiersLocataires(refUnite); }
  catch (e) { return erreurEcran(e.message, () => ecranUnite(E.brouillon.immeuble_id)); }

  if (locs.length === 0) {
    return erreurEcran({ html:
      `Le dossier « ${echapper(nomUnite)} » ne contient aucun dossier locataire.
       L'application ne crée pas de dossier : crée-le dans OneDrive, puis reviens.` },
      () => ecranUnite(E.brouillon.immeuble_id));
  }

  titre("Dossier locataire", "Étape 3 sur 5 — " + nomUnite);
  const attendu = (E.brouillon.preneurs || []).join(" & ");
  vue(`<p class="fil">${echapper(E.brouillon.type || "")} · ${echapper(E.brouillon.immeuble_nom)} · ${echapper(nomUnite)}</p>
    ${attendu ? `<div class="bloc"><h2>Locataire attendu</h2>
       <p class="note">D'après Gestion Loyers : <strong>${echapper(attendu)}</strong>.
       Les dossiers changent à chaque nouveau bail — choisis celui de cette visite.</p></div>` : ""}
    <div class="bloc">${boutonsChoix(locs.map(l => ({
      valeur: l.nom,
      libelle: l.nom,
      droite: (typeof scoreNom === "function" &&
               scoreNom(l.nom, E.brouillon.preneurs) > 0) ? "probable" : "",
    })))}</div>
    <button class="secondaire" id="btn-retour">Retour</button>`);
  surChoix(nom => {
    const l = locs.find(x => x.nom === nom);
    verifierCible(l);
  });
  $("btn-retour").onclick = () => ecranUnite(E.brouillon.immeuble_id);
}

async function verifierCible(locataire) {
  vue(`<p class="note">Vérification du dossier de destination…</p>`);
  let c;
  try { c = await resoudreDossierCible(locataire.ref, E.brouillon.type); }
  catch (e) { return erreurEcran(e.message, () => ecranUnite(E.brouillon.immeuble_id)); }

  if (c.statut === "absent") {
    return erreurEcran({ html:
      `Le dossier « ${echapper(c.attendu)} » n'existe pas chez ${echapper(locataire.nom)}.<br><br>
       Présents : ${echapper(c.presents.join(", ") || "aucun")}.<br><br>
       L'application ne crée pas de dossier. Crée-le dans OneDrive avant de commencer.` },
      () => ecranUnite(E.brouillon.immeuble_id));
  }

  /* Sous-dossier Photos et lien de partage, résolus MAINTENANT : c'est le
     seul moment où le réseau est certain. Si l'un des deux échoue, la
     visite ne démarre pas — état des lieux sur papier. Mieux vaut un
     blocage à la porte qu'une visite entière mal rangée. */
  vue(`<p class="note">Préparation du dossier des photographies…</p>`);
  let prep;
  try { prep = await preparerDepot(c.ref); }
  catch (e) { prep = { ok: false, etape: "préparation", message: e.message }; }

  if (!prep.ok) {
    return erreurEcran({ html:
      `Le <strong>${echapper(prep.etape)}</strong> n'a pas pu être mis en place dans
       « ${echapper(locataire.nom)} ».<br><br>
       Microsoft répond : ${echapper(prep.message || "aucune précision")}.<br><br>
       <strong>Cette visite ne peut pas être faite avec l'application.</strong>
       Utilise l'état des lieux papier.` },
      () => ecranUnite(E.brouillon.immeuble_id));
  }

  E.brouillon.dossier_locataire = locataire.nom;
  E.brouillon.ref_cible = c.ref;

  /* LE DOSSIER ONEDRIVE FAIT FOI, TOUJOURS.

     Gestion Loyers change le nom des locataires au fil des baux ; le
     dossier OneDrive, lui, est celui que l'opérateur a choisi sur place,
     en connaissance de cause. Prendre le nom de Gestion Loyers faisait
     porter au procès-verbal le nom d'une AUTRE personne que celle qui
     signe — le défaut constaté le 28/08/2026 sur le dossier Gobert.

     Gestion Loyers ne sert donc qu'à repérer le bon dossier, par la
     mention « probable » à l'écran précédent. Le nom retenu vient
     du dossier, sans exception. */
  const attendus = (E.brouillon.preneurs || []).join(" & ");
  E.brouillon.preneurs = decouperPreneurs(locataire.nom);
  E.brouillon.preneurs_liste = attendus || null;
  E.brouillon.preneurs_corriges =
    attendus && scoreNom(locataire.nom, [attendus]) === 0;
  E.brouillon.dossier_photos_item_id = prep.id;
  E.brouillon.lien_photos = prep.lien;

  /* Les preneurs viennent de Gestion Loyers, et de nulle part ailleurs.
     Une version antérieure les remplaçait par le nom du dossier OneDrive
     quand les deux ne concordaient pas : un dossier nommé « DUPONT Jean -
     bail 2025 » finissait tel quel comme nom de preneur dans un document
     signé. Un nom de dossier est une étiquette de rangement, pas une
     identité civile.
     Les écarts entre les deux sources se traitent AU BUREAU, dans
     « Comparer avec OneDrive », jamais debout devant une porte. */
  ecranComposition();
}

/* Le message peut venir de Microsoft et contenir un nom de dossier :
   l'échappement est fait ICI, une fois pour toutes. Les appelants
   passent du texte brut ; ceux qui veulent du HTML utilisent {html:...}. */
/* Confirmation en oui / non. Renvoie une promesse : l'appelant attend
   la réponse sans figer le reste de l'écran. */
function confirmer(titreTexte, detail, libelleOui) {
  return new Promise(resoudre => {
    const fond = document.createElement("div");
    fond.className = "voile";
    fond.innerHTML = `<div class="boite">
      <h2>${echapper(titreTexte)}</h2>
      ${detail ? `<p class="note">${echapper(detail)}</p>` : ""}
      <button id="conf-oui">${echapper(libelleOui || "Oui")}</button>
      <button class="secondaire" id="conf-non">Annuler</button>
    </div>`;
    document.body.appendChild(fond);
    const fermer = (reponse) => {
      if (fond.parentNode) fond.parentNode.removeChild(fond);
      resoudre(reponse);
    };
    fond.querySelector("#conf-oui").onclick = () => fermer(true);
    fond.querySelector("#conf-non").onclick = () => fermer(false);
    fond.onclick = (ev) => { if (ev.target === fond) fermer(false); };
  });
}

/* Le code court identifie le document. Pour une version 2, visit_id se
   termine par « V2 » : deux rectifications le même jour dans la même unité
   auraient produit le même nom de fichier, et la seconde aurait écrasé la
   première. On prend donc le code de l'identifiant PERMANENT. */
function codeCourt(V) {
  const base = (V.edl_id || V.visit_id).split("_").pop();
  const version = V.version_doc && V.version_doc !== "V1" ? "_" + V.version_doc : "";
  return base + version;
}

function erreurEcran(message, retour) {
  const corps = (message && message.html) ? message.html : echapper(message);
  vue(`<div class="erreur"><strong>Impossible de continuer</strong>${corps}</div>
       <button class="secondaire" id="btn-retour">Retour</button>`);
  $("btn-retour").onclick = retour;
}

// --- 4. Composition ------------------------------------------------------

function ecranComposition() {
  E.ecran = "composition";
  const memo = lireReglagesMemorises(E.brouillon.immeuble_id, E.brouillon.designation);
  E.brouillon.composition = memo ? memo.composition : compositionParDefaut(E.brouillon.designation);
  E.brouillon.reglages = memo ? memo.reglages : reglagesParDefaut(E.brouillon.immeuble_id);
  dessinerComposition(memo !== null);
}

function dessinerComposition(memorise) {
  const c = E.brouillon.composition, r = E.brouillon.reglages;
  titre("Composition du logement", "Étape 4 sur 5");
  const inter = (cle, libelle, valeur) =>
    `<div class="interrupteur"><span>${libelle}</span>
     <button class="choix" style="width:auto;margin:0;padding:7px 16px" data-bascule="${cle}">${
       valeur ? "oui" : "non"}</button></div>`;
  const nombre = (cle, libelle, valeur) =>
    `<div class="interrupteur"><span>${libelle}</span><span class="compteur">
      <button class="choix" style="width:auto;margin:0;padding:7px 14px" data-moins="${cle}">−</button>
      <input readonly value="${valeur}">
      <button class="choix" style="width:auto;margin:0;padding:7px 14px" data-plus="${cle}">+</button>
     </span></div>`;

  vue(
    (memorise ? `<p class="note">Composition mémorisée lors d'une visite précédente.</p>` : "") +
    `<div class="bloc"><h2>Pièces</h2>
      ${inter("sejour", "Séjour", c.sejour)}
      ${inter("cuisine", "Cuisine", c.cuisine)}
      ${nombre("nb_chambres", "Chambres", c.nb_chambres)}
      ${nombre("nb_salles_de_bain", "Salles de bain", c.nb_salles_de_bain)}
      ${inter("hall", "Hall", c.hall)}
      ${inter("cave", "Cave", c.cave)}
      ${inter("terrasse", "Terrasse / jardin", c.terrasse)}
      ${inter("grenier", "Grenier", c.grenier)}
      ${inter("buanderie", "Buanderie", c.buanderie)}
      ${inter("garage", "Garage", c.garage)}
    </div>
    <div class="bloc"><h2>Compteurs</h2>
      ${inter("electricite_bi_horaire", "Électricité bi-horaire", r.electricite_bi_horaire)}
      ${inter("ista_present", "ISTA — à suivre avec décompte charges", r.ista_present)}
    </div>
    <button id="btn-suite">Continuer</button>
    <button class="secondaire" id="btn-retour">Retour</button>`);

  $("vue").querySelectorAll("[data-bascule]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-bascule");
    if (k in c) c[k] = !c[k]; else r[k] = !r[k];
    dessinerComposition(memorise);
  });
  $("vue").querySelectorAll("[data-plus]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-plus"); c[k] = Math.min(9, c[k] + 1); dessinerComposition(memorise);
  });
  $("vue").querySelectorAll("[data-moins]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-moins"); c[k] = Math.max(0, c[k] - 1); dessinerComposition(memorise);
  });
  $("btn-suite").onclick = () => ecranOptions();
  $("btn-retour").onclick = () => ecranUnite(E.brouillon.immeuble_id);
}

// --- 5. Options et récapitulatif ----------------------------------------

function ecranOptions() {
  E.ecran = "options";
  if (E.brouillon.chiffrage === undefined) E.brouillon.chiffrage = false;
  if (E.brouillon.pret_meubles === undefined) E.brouillon.pret_meubles = false;
  /* Clause internet de l'avenant : préréglée sur oui. */
  if (E.brouillon.avenant_internet === undefined) E.brouillon.avenant_internet = true;
  if (!E.brouillon.bailleur)
    E.brouillon.bailleur = bailleurParDefaut(E.brouillon.immeuble_id);
  dessinerOptions();
}

function dessinerOptions() {
  const b = E.brouillon;
  const pieces = construirePieces(b.composition);
  titre("Récapitulatif", "Étape 5 sur 5");

  const inter = (cle, libelle, valeur) =>
    `<div class="interrupteur"><span>${libelle}</span>
     <button class="choix" style="width:auto;margin:0;padding:7px 16px" data-opt="${cle}">${
       valeur ? "oui" : "non"}</button></div>`;

  const attendu = bailleurParDefaut(b.immeuble_id);
  const ecart = b.bailleur.cle !== attendu.cle;

  /* SEULS Biche, Nimy et Petite Guirlande ont un avenant. Pour les quatre
     autres immeubles, l'interrupteur n'existe pas et le procès-verbal
     indique « non ». La PAGE n'est jointe qu'à l'entrée ; à la sortie,
     l'interrupteur ne commande que la ligne de référence exigée par le
     décret (art. 27, §5, 4°). */
  const immeubleAvecAvenant = modeleAvenantImmeuble(b.immeuble_id) !== null;
  if (!immeubleAvecAvenant) b.bail_avenant = false;
  const modeleAv = (b.type === "EDLE" && immeubleAvecAvenant)
    ? modeleAvenantImmeuble(b.immeuble_id) : null;

  /* Prêt de meubles : seulement pour un immeuble qui a son adresse de prêt
     (Biche, Nimy, Petite Guirlande, La Fermette). À l'entrée, il faut aussi
     le bailleur que supposent les textes validés. À la sortie,
     l'interrupteur reste sans effet sur le document, comme avant 2.34.0. */
  const pretImmeuble = !!(CONFIG.pret_meubles && CONFIG.pret_meubles.adresses &&
                          CONFIG.pret_meubles.adresses[b.immeuble_id]);
  const pretDispo = pretImmeuble &&
    (b.type === "EDLS" || pretPossible(b.immeuble_id, b.bailleur && b.bailleur.cle));
  if (!pretDispo) b.pret_meubles = false;

  vue(`<div class="avert"><strong>ATTENTION À L'IDENTITÉ DU PROPRIÉTAIRE !</strong>
      Trois propriétaires différents selon l'immeuble. Le nom retenu ici sera
      celui du procès-verbal signé.</div>

    <div class="bloc"><h2>Bailleur</h2>
      ${(CONFIG.bailleurs || []).map(x => `<button class="choix${
        b.bailleur.cle === x.cle ? " actif-choix" : ""}" data-bailleur="${x.cle}">
        ${echapper(x.libelle)}${x.represente_par
          ? `<span class="droite">représentée par ${echapper(x.represente_par)}</span>` : ""}
        </button>`).join("")}
      ${ecart
        ? `<p class="note ko">Ce n'est pas le propriétaire habituel de
           ${echapper(b.immeuble_nom)} — normalement ${echapper(attendu.libelle)}.
           Vérifie avant de continuer.</p>`
        : `<p class="note">Propriétaire habituel de ${echapper(b.immeuble_nom)}.</p>`}
      <div class="ligne"><span>Auteur des constatations</span>
        <input type="text" id="auteur-constat" style="width:auto;text-align:right"
               value="${echapper(b.auteur_constatations || AUTEUR_PAR_DEFAUT)}"></div>
      <p class="note">Le décret demande l'identité et la qualité de celui qui
         dresse le constat. C'est presque toujours Julien ; change-le si
         quelqu'un d'autre a fait la visite.</p>
    </div>

    <div class="bloc bail"><h2>Bail</h2>
      <div class="ligne"><span>Début du bail</span>
        <input type="date" id="bail-debut" value="${b.bail_debut || ""}"
               style="width:auto;text-align:right"></div>
      <div class="ligne"><span>Fin du bail</span>
        <input type="date" id="bail-fin" value="${b.bail_fin || ""}"
               style="width:auto;text-align:right"></div>
      ${immeubleAvecAvenant
        ? inter("bail_avenant", modeleAv ? "Avenant au bail — page jointe" : "Avenant au bail",
                b.bail_avenant)
        : `<div class="ligne"><span>Avenant au bail</span><span class="val">aucun pour cet immeuble</span></div>`}
      ${modeleAv && b.bail_avenant
        ? `${inter("avenant_internet", "Abonnement internet 10 € par mois", b.avenant_internet)}
           <p class="note" id="note-energie">${echapper(noteEnergie(b))}</p>
           <p class="note">Modèle de ${echapper(b.immeuble_nom)}. La page est jointe au
              procès-verbal d'entrée, juste avant les signatures. Civilité de chaque
              preneur à l'écran des identités.</p>`
        : ""}
      <!-- Prêt de meubles : dans le bloc rouge, sous l'avenant (2.34.1). -->
      ${pretDispo
        ? inter("pret_meubles", b.type === "EDLE" ? "Prêt de meubles Samadhi — page jointe"
                                                   : "Prêt de meubles Samadhi", b.pret_meubles)
        : `<div class="ligne"><span>Prêt de meubles Samadhi</span><span class="val">${
            pretImmeuble ? "indisponible avec ce bailleur" : "aucun pour cet immeuble"}</span></div>`}
      ${pretDispo && b.type === "EDLE" && b.pret_meubles
        ? `<p class="note">La page est jointe au procès-verbal d'entrée, avant les
             signatures. La description du mobilier se fait à l'écran des identités :
             elle est obligatoire.</p>`
        : ""}
      ${b.type === "EDLS"
        ? `<p class="note">Le décret wallon impose au procès-verbal de sortie la
              référence à la date du bail, à tout avenant et à la durée
              d'occupation. La date de l'état des lieux d'entrée, elle, est
              reprise automatiquement de la comparaison. Tout peut rester vide :
              la visite démarre quand même.</p>`
        : `<p class="note">La date de début${immeubleAvecAvenant
              ? " et l'existence d'un avenant figurent" : " figure"}
              parmi les références du bail attendues au procès-verbal d'entrée.
              ${immeubleAvecAvenant ? "Elles peuvent" : "Elle peut"} rester vide${
              immeubleAvecAvenant ? "s" : ""}.</p>`}
    </div>

    <div class="bloc"><h2>Options</h2>
      ${b.type === "EDLS" ? inter("chiffrage", "Chiffrage des dégâts", b.chiffrage)
        : `<p class="note">Le chiffrage ne concerne que les états des lieux de sortie.</p>`}
    </div>
    <div class="bloc"><h2>Destination</h2>
      <div class="ligne"><span>Bailleur</span><span class="val">${
        echapper(b.bailleur.libelle)}</span></div>
      <div class="ligne"><span>Immeuble</span><span class="val">${echapper(b.immeuble_nom)}</span></div>
      <div class="ligne"><span>Unité</span><span class="val">${echapper(b.dossier_unite)}</span></div>
      <div class="ligne"><span>Locataire</span><span class="val">${echapper(b.dossier_locataire)}</span></div>
      <div class="ligne"><span>Dossier</span><span class="val">${b.type}</span></div>
    </div>
    <div class="bloc"><h2>Preneurs à faire signer</h2>
      ${b.preneurs.length
        ? b.preneurs.map(p => `<div class="ligne"><span>${echapper(p)}</span><span class="val"></span></div>`).join("")
        : `<p class="note">Aucun preneur dans la liste — unité inoccupée. À saisir à la signature.</p>`}
    </div>
    <div class="bloc"><h2>${pieces.length} pièces</h2>
      <p class="note">${pieces.map(p => echapper(p.libelle)).join(" · ")}</p>
    </div>
    <button id="btn-creer">Commencer la visite</button>
    <button class="secondaire" id="btn-retour">Retour</button>`);

  /* Les dates s'enregistrent à la sortie du champ, SANS redessiner l'écran :
     un redessin refermerait le sélecteur de date d'iOS en pleine saisie. */
  const champDate = (id, cle) => {
    const e = $(id);
    if (e) e.onchange = () => { b[cle] = e.value || null; };
  };
  champDate("bail-debut", "bail_debut");
  champDate("bail-fin", "bail_fin");
  /* La note du contrat d'énergie suit les dates, sans redessin. */
  ["bail-debut", "bail-fin"].forEach(id => {
    const e = $(id), n = $("note-energie");
    if (e && n) e.addEventListener("change", () => { n.textContent = noteEnergie(b); });
  });

  /* Même principe pour l'auteur : on enregistre à la frappe, sans
     redessiner. Vidé, il retombe sur le nom par défaut au moment de créer
     la visite — le procès-verbal ne doit jamais porter un champ vide sous
     « auteur des constatations ». */
  const auteur = $("auteur-constat");
  if (auteur) auteur.oninput = () => { b.auteur_constatations = auteur.value; };

  $("vue").querySelectorAll("[data-bailleur]").forEach(x => x.onclick = () => {
    b.bailleur = trouverBailleur(x.getAttribute("data-bailleur"));
    dessinerOptions();
  });

  $("vue").querySelectorAll("[data-opt]").forEach(x => x.onclick = () => {
    const k = x.getAttribute("data-opt"); b[k] = !b[k]; dessinerOptions();
  });
  $("btn-creer").onclick = async () => {
    /* Avertissement : entrée seulement, et seulement dans un immeuble qui a
       le prêt de meubles (Biche, Nimy, Petite Guirlande, La Fermette). Ni
       l'avenant ni le prêt ne peuvent être ajoutés après le début. */
    if (b.type === "EDLE" && pretImmeuble) {
      const lignes = [];
      if (immeubleAvecAvenant) lignes.push(["Avenant au bail", b.bail_avenant ? "OUI" : "NON"]);
      lignes.push(["Prêt de meubles Samadhi",
                   pretDispo ? (b.pret_meubles ? "OUI" : "NON") : "indisponible avec ce bailleur"]);
      if (!(await avertirAvantVisite(lignes))) return;       // « Modifier » : on reste ici
    }
    lancerVisite();
  };
  $("btn-retour").onclick = () => dessinerComposition(false);
}

/* Fenêtre « Avant de commencer ». Résout true pour « Commencer la visite »,
   false pour « Modifier ». Une seule fenêtre à la fois : un second appui
   sur le bouton ne l'ouvre pas deux fois. */
function avertirAvantVisite(lignes) {
  return new Promise(resoudre => {
    if (document.getElementById("avert-visite")) { resoudre(false); return; }
    const fond = document.createElement("div");
    fond.className = "voile";
    fond.id = "avert-visite";
    const plusieurs = lignes.length > 1;
    fond.innerHTML = `<div class="boite">
      <h2>Avant de commencer</h2>
      ${lignes.map(([libelle, valeur]) => `<div class="ligne"><span>${echapper(libelle)}</span>
        <span class="val" style="color:#c0392b;font-weight:700;font-size:17px">${
          echapper(valeur)}</span></div>`).join("")}
      <div class="avert" style="margin:12px 0 4px">Vérifie avec le locataire : ${plusieurs
        ? "ils ne pourront plus être ajoutés" : "il ne pourra plus être ajouté"}
        après le début de la visite.</div>
      <button id="avert-commencer">Commencer la visite</button>
      <button class="secondaire" id="avert-modifier">Modifier</button>
    </div>`;
    document.body.appendChild(fond);
    const fermer = (reponse) => {
      if (fond.parentNode) fond.parentNode.removeChild(fond);
      resoudre(reponse);
    };
    fond.querySelector("#avert-commencer").onclick = () => fermer(true);
    fond.querySelector("#avert-modifier").onclick = () => fermer(false);
  });
}

/* Rappel à l'écran des années que l'avenant imprimera pour le contrat
   d'énergie : elles viennent des deux dates du bail, et de rien d'autre. */
function noteEnergie(b) {
  const a = anneeSaisie(b.bail_debut), f = anneeSaisie(b.bail_fin);
  if (!a || !f) return "Dates du bail à compléter : sans elles, l'avenant s'imprime en pointillés.";
  const texte = "Contrat d'énergie imprimé : du 01/06/" + a + " au 01/06/" + f + ".";
  /* Avertissement seulement : la règle voulue reste appliquée telle quelle. */
  return (parseInt(f, 10) <= parseInt(a, 10))
    ? texte + " ATTENTION : l'année de fin n'est pas postérieure à l'année de début — vérifie les dates."
    : texte;
}

async function lancerVisite() {
  const b = E.brouillon;
  b.operateur = nomUtilisateur();
  try {
    const visite = await creerVisite(b);

    /* UN SOUS-DOSSIER PAR PIÈCE, plus « Annexe », créés MAINTENANT — avant
       que la visite ne commence, pendant que le réseau est encore
       disponible et que l'opérateur attend de toute façon.

       Les créer à la volée, au fil des prises, obligerait à un appel
       Microsoft au pire moment : celui où l'on photographie.

       Un échec n'interrompt pas la visite : les photographies concernées
       iront dans « Photos », et le message le dit. */
    vue(`<p class="note">Préparation des dossiers…</p>
         <p class="note" id="progres-dossiers"></p>`);
    const r = await preparerSousDossiers(visite, (n, total, nom) => {
      const e = $("progres-dossiers");
      if (e) e.textContent = n + " sur " + total + " — " + nom;
    });
    await enregistrerVisite(visite);

    ecranVisiteReprise(visite);
    if (!r.ok && r.message) messageBref(r.message);
  } catch (e) {
    erreurEcran("Création impossible : " + e.message, () => ecranOptions());
  }
}

// --- Visite en cours -----------------------------------------------------

var VISITE = null;

/* LES SEULS MANQUES QUI BLOQUENT LA CLÔTURE.
   Décision de Gérard : les compteurs n'en font pas partie. Un index peut
   être illisible, un local technique fermé ; bloquer dessus imposerait un
   second déplacement. Les clés et l'état général se répondent sur place,
   en quelques secondes, et leur absence rend le procès-verbal muet sur
   deux points qu'on lui demandera toujours.
   Une seule clé suffit : toutes les unités n'ont ni portail ni jardin. */
function manquesCloture(visite) {
  const manques = [];
  const cles = visite.cles || {};
  const auMoinsUneCle = Object.keys(cles).some(k =>
    cles[k] !== null && cles[k] !== undefined && cles[k] !== "");
  if (!auMoinsUneCle) manques.push("Aucune clé renseignée");

  const g = visite.etat_general || {};
  if (!g.degats_locatifs || g.degats_locatifs.constate === null ||
      g.degats_locatifs.constate === undefined)
    manques.push("Dégâts locatifs : question sans réponse");
  if (!g.proprete || g.proprete.propre === null ||
      g.proprete.propre === undefined)
    manques.push("Propreté : question sans réponse");

  return manques;
}

async function ecranVisiteReprise(visite) {
  /* Changement de visite : les photographies d'entrée du logement
     précédent n'ont plus rien à faire ici. */
  if (!VISITE || VISITE.visit_id !== visite.visit_id) oublierPhotosEntree();
  VISITE = visite;
  E.ecran = "visite";
  titre(visite.bien.unite_source, visite.type + " — " + visite.bien.dossier_locataire_onedrive);

  /* CE QUI EMPÊCHE DE TERMINER. Les compteurs restent un simple rappel :
     un index peut être illisible ou inaccessible le jour de la visite, et
     bloquer dessus obligerait à repasser. Les clés et l'état général ne
     dépendent, eux, que de trois réponses à l'écran. */
  const manquePourCloturer = manquesCloture(visite);

  const parPiece = {};
  visite.photos.forEach(p => { parPiece[p.rattachement] = (parPiece[p.rattachement] || 0) + 1; });

  vue(`<div class="barre" id="barre-attente">…</div>
    <div class="bloc"><h2>Pièces</h2>
      ${visite.pieces.map(p => {
        const n = parPiece[p.piece_id] || 0;
        const c = p.constatations.length;
        return `<button class="choix" data-piece="${p.piece_id}">${echapper(p.libelle)}
          <span class="droite">${n} photo${n > 1 ? "s" : ""}${c ? " · " + c + " constat" + (c > 1 ? "s" : "") : ""}</span></button>`;
      }).join("")}
    </div>
    <button class="secondaire" id="btn-composition">Modifier la composition</button>
    <button class="secondaire" id="btn-releves">Compteurs, clés et état général</button>
    ${visite.type === "EDLS"
      ? `<button class="secondaire" id="btn-comparer-edl">Comparer avec l'entrée</button>` : ""}
    ${manquePourCloturer.length
      ? `<div class="erreur" id="bloc-manques"><strong>Impossible de terminer</strong>
         ${manquePourCloturer.map(m => "<br>· " + echapper(m)).join("")}
         <br><br><button class="mini" id="btn-aller-releves"
           >Aller aux compteurs, clés et état général</button></div>` : ""}
    <button id="btn-cloturer"${manquePourCloturer.length ? " disabled" : ""}>Terminer la visite</button>
    <button class="secondaire" id="btn-accueil">Retour à l'accueil</button>`);

  if ($("btn-aller-releves")) $("btn-aller-releves").onclick = () => ecranReleves();

  $("vue").querySelectorAll("[data-piece]").forEach(b =>
    b.onclick = () => ecranPiece(b.getAttribute("data-piece")));
  $("btn-composition").onclick = () => ecranModifierComposition();
  $("btn-releves").onclick = () => ecranReleves();
  if ($("btn-comparer-edl")) $("btn-comparer-edl").onclick = () => ecranComparaisonEDL();
  $("btn-cloturer").onclick = () => ecranCloture(VISITE);
  $("btn-accueil").onclick = async () => {
    await deposerMaintenant(VISITE);
    ecranAccueil();
  };
  majCompteurAttente();
}

// --- Modifier la composition d'une visite en cours -----------------------

/* La composition se découvre sur place : une cave, une chambre de plus.
   Elle doit rester modifiable tant que la visite n'est pas signée. */
function ecranModifierComposition(message) {
  E.ecran = "modif_composition";
  const V = VISITE;
  const c = JSON.parse(JSON.stringify(V.options.composition || {}));
  const r = JSON.parse(JSON.stringify(V.options.reglages_unite || {}));
  E.compoTravail = E.compoTravail || c;
  E.reglagesTravail = E.reglagesTravail || r;
  dessinerModifComposition(message);
}

function dessinerModifComposition(message) {
  const V = VISITE;
  const c = E.compoTravail, r = E.reglagesTravail;
  const futures = construirePieces(c);
  const actuelles = V.pieces;

  /* Une pièce qui contient déjà quelque chose ne peut pas disparaître :
     on perdrait des constats ou des photos déjà déposées. */
  const occupee = (p) => p.constatations.length > 0 ||
    V.photos.some(x => x.rattachement === p.piece_id);
  const libelles = futures.map(x => x.libelle);
  const perdues = actuelles.filter(p => !libelles.includes(p.libelle) && occupee(p));
  const supprimees = actuelles.filter(p => !libelles.includes(p.libelle) && !occupee(p));
  const ajoutees = futures.filter(x => !actuelles.some(p => p.libelle === x.libelle));

  titre("Modifier la composition", V.bien.unite_source);

  const inter = (cle, libelle, valeur, cible) =>
    `<div class="interrupteur"><span>${libelle}</span>
     <button class="choix" style="width:auto;margin:0;padding:7px 16px"
       data-bascule="${cible}:${cle}">${valeur ? "oui" : "non"}</button></div>`;
  const nombre = (cle, libelle, valeur) =>
    `<div class="interrupteur"><span>${libelle}</span><span class="compteur">
      <button class="choix" style="width:auto;margin:0;padding:7px 14px" data-moins="${cle}">−</button>
      <input readonly value="${valeur}">
      <button class="choix" style="width:auto;margin:0;padding:7px 14px" data-plus="${cle}">+</button>
     </span></div>`;

  let html = `${message ? `<div class="succes">${echapper(message)}</div>` : ""}
    <div class="bloc"><h2>Pièces</h2>
      ${inter("sejour", "Séjour", c.sejour, "c")}
      ${inter("cuisine", "Cuisine", c.cuisine, "c")}
      ${nombre("nb_chambres", "Chambres", c.nb_chambres)}
      ${nombre("nb_salles_de_bain", "Salles de bain", c.nb_salles_de_bain)}
      ${inter("hall", "Hall", c.hall, "c")}
      ${inter("cave", "Cave", c.cave, "c")}
      ${inter("terrasse", "Terrasse / jardin", c.terrasse, "c")}
      ${inter("grenier", "Grenier", c.grenier, "c")}
      ${inter("buanderie", "Buanderie", c.buanderie, "c")}
      ${inter("garage", "Garage", c.garage, "c")}
    </div>
    <div class="bloc"><h2>Compteurs</h2>
      ${inter("electricite_bi_horaire", "Électricité bi-horaire", r.electricite_bi_horaire, "r")}
      ${inter("ista_present", "ISTA — à suivre avec décompte charges", r.ista_present, "r")}
    </div>`;

  if (V.type === "EDLS") {
    html += `<div class="bloc"><h2>Chiffrage</h2>
      ${inter("chiffrage_actif", "Chiffrage des dégâts", V.options.chiffrage_actif, "o")}
    </div>`;
  }

  html += `<div class="bloc"><h2>Ce qui va changer</h2>
    ${ajoutees.length
      ? `<p class="note">À ajouter : ${ajoutees.map(x => echapper(x.libelle)).join(", ")}</p>`
      : ""}
    ${supprimees.length
      ? `<p class="note">À retirer, encore vides : ${
          supprimees.map(x => echapper(x.libelle)).join(", ")}</p>` : ""}
    ${!ajoutees.length && !supprimees.length && !perdues.length
      ? `<p class="note">Aucun changement.</p>` : ""}
  </div>`;

  if (perdues.length) {
    html += `<div class="erreur"><strong>Impossible de retirer ${
      perdues.length > 1 ? "ces pièces" : "cette pièce"}</strong>
      ${perdues.map(p => echapper(p.libelle) + " — " + p.constatations.length +
        " constat(s), " + V.photos.filter(x => x.rattachement === p.piece_id).length +
        " photo(s)").join("<br>")}<br><br>
      Retire d'abord leur contenu, ou laisse-les en place.</div>
      <button disabled>Appliquer</button>`;
  } else {
    html += `<button id="btn-appliquer">Appliquer</button>`;
  }
  html += `<button class="secondaire" id="btn-retour">Annuler</button>`;
  vue(html);

  $("vue").querySelectorAll("[data-bascule]").forEach(b => b.onclick = () => {
    const [cible, cle] = b.getAttribute("data-bascule").split(":");
    if (cible === "c") c[cle] = !c[cle];
    else if (cible === "r") r[cle] = !r[cle];
    else E.chiffrageTravail = !(E.chiffrageTravail === undefined
      ? V.options.chiffrage_actif : E.chiffrageTravail);
    if (cible === "o") V.options.chiffrage_actif = E.chiffrageTravail;
    dessinerModifComposition();
  });
  $("vue").querySelectorAll("[data-plus]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-plus"); c[k] = Math.min(9, c[k] + 1);
    dessinerModifComposition();
  });
  $("vue").querySelectorAll("[data-moins]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-moins"); c[k] = Math.max(0, c[k] - 1);
    dessinerModifComposition();
  });

  if ($("btn-appliquer")) $("btn-appliquer").onclick = async () => {
    try {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        const attendues = construirePieces(E.compoTravail);
        const parLibelle = {};
        v.pieces.forEach(p => { parLibelle[p.libelle] = p; });

        /* Les pièces conservées gardent leur identifiant : les photos
           déjà prises restent rattachées. */
        let maxNum = 0;
        v.pieces.forEach(p => {
          const n = parseInt(String(p.piece_id).replace(/\D/g, ""), 10) || 0;
          if (n > maxNum) maxNum = n;
        });
        v.pieces = attendues.map(x => {
          if (parLibelle[x.libelle]) return parLibelle[x.libelle];
          return { piece_id: "p" + (++maxNum), libelle: x.libelle, constatations: [] };
        });
        v.options.composition = E.compoTravail;
        v.options.reglages_unite = E.reglagesTravail;
        if (v.type === "EDLS" && E.chiffrageTravail !== undefined)
          v.options.chiffrage_actif = E.chiffrageTravail;
        if (v.options.reglages_unite.electricite_bi_horaire !==
            v.compteurs.electricite.bi_horaire) {
          v.compteurs.electricite.bi_horaire = v.options.reglages_unite.electricite_bi_horaire;
        }
      }) || VISITE;
      memoriserReglages(VISITE.bien.immeuble_id, VISITE.bien.unite_source,
        E.compoTravail, E.reglagesTravail);
    } catch (e) {
      return dessinerModifComposition("Modification impossible : " + e.message);
    }
    E.compoTravail = null; E.reglagesTravail = null; E.chiffrageTravail = undefined;

    /* LES PIÈCES AJOUTÉES EN COURS DE VISITE ont besoin de leur dossier.
       preparerSousDossiers saute celles qui en ont déjà un : seules les
       nouvelles donnent lieu à un appel. */
    try {
      const r = await preparerSousDossiers(VISITE);
      await enregistrerVisite(VISITE);
      if (!r.ok && r.message) messageBref(r.message);
    } catch (_) { /* une visite ne s'interrompt pas pour un dossier */ }

    programmerDepot();
    ecranVisiteReprise(VISITE);
  };

  $("btn-retour").onclick = () => {
    E.compoTravail = null; E.reglagesTravail = null; E.chiffrageTravail = undefined;
    ecranVisiteReprise(VISITE);
  };
}

// --- Relevés : compteurs, clés, équipements, état général ----------------

async function ecranReleves(message) {
  E.ecran = "releves";
  VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
  titre("Compteurs et relevés", VISITE.bien.unite_source);

  if (VISITE.type === "EDLS" && (VISITE.options || {}).rappel_index_entree === true
      && !E.rappelCharge) {
    E.rappelCharge = true;
    vue(`<p class="note">Lecture de l'état des lieux d'entrée…</p>`);
    const rappel = await rappelerIndexEntree(VISITE);
    if (rappel && rappel.compteurs) {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        const r = rappel.compteurs;
        v.compteurs.electricite.index_entree_rappel = {
          index_unique: r.electricite.index_unique,
          index_jour: r.electricite.index_jour,
          index_nuit: r.electricite.index_nuit,
        };
        v.compteurs.eau.index_entree_rappel = { index: r.eau.index };
        (v.compteurs.ista || []).forEach((x, i) => {
          const src = (r.ista || [])[i];
          if (src) x.index_entree_rappel = { index_r: src.index_r, index_21: src.index_21 };
        });
        v.comparaison = v.comparaison || {};
        v.comparaison.edle_visit_id = rappel.visit_id;
        v.comparaison.edle_date = rappel.date;
      }) || VISITE;
    }
  }
  dessinerReleves(message);
}

function dessinerReleves(message) {
  const V = VISITE, c = V.compteurs;
  const sortie = V.type === "EDLS";

  /* NUMÉRO DE COMPTEUR ou INDEX : deux champs de nature différente.
     Le NUMÉRO gravé sur l'appareil contient souvent des lettres. Il est
     conservé tel quel, en texte, et doit donc ouvrir le clavier complet —
     avec inputmode numeric, l'iPhone n'offrait que le pavé chiffres.
     L'INDEX reste strictement numérique : il est converti en nombre au
     moment d'écrire, et sert à la comparaison entrée/sortie ainsi qu'aux
     décomptes de charges. En texte, « 9 » passerait devant « 10 ».
     Décision de Gérard, 30/09/2026 : les lettres, sur les numéros SEULEMENT. */
  const champ = (id, valeur, rappel) => {
    const estNumero = /\.numero$/.test(id.chemin);
    return `<div class="ligne"><span>${id.libelle}${
      rappel !== undefined && rappel !== null
        ? ` <span class="gris">(entrée : ${echapper(String(rappel))})</span>` : ""}</span>
      <input class="saisie-index" data-releve="${id.chemin}"${estNumero
        ? ` inputmode="text" autocapitalize="characters" autocorrect="off" spellcheck="false"`
        : ` inputmode="numeric"`}
        value="${valeur === null || valeur === undefined ? "" : echapper(String(valeur))}"></div>`;
  };

  const photoDe = (r) => {
    const p = photoCompteur(V, r);
    return `<div class="ligne"><span class="note">Photo du compteur</span>
      <span class="val ${p ? "ok" : "gris"}">${p ? "prise" : "conseillée"}</span></div>
      <input type="file" accept="image/*" capture="environment" class="cache" id="app-${r}">
      <button class="mini ${p ? "secondaire" : ""}" data-photo-compteur="${r}">${
        p ? "Reprendre la photo" : "Photographier le compteur"}</button>`;
  };

  const rappelElec = c.electricite.index_entree_rappel || {};
  const rappelEau = (c.eau.index_entree_rappel || {}).index;

  let html = retourEnHaut() + `<div class="barre" id="barre-attente">…</div>
    ${message ? `<div class="succes">${echapper(message)}</div>` : ""}`;

  if (sortie) {
    const demande = (V.options || {}).rappel_index_entree === true;
    html += `<div class="bloc"><h2>Index d'entrée</h2>
      <div class="interrupteur"><span>Rappeler les index de l'état des lieux d'entrée</span>
        <span class="segments">
          <button class="seg${demande ? " actif" : ""}" data-rappel="oui">oui</button>
          <button class="seg${demande === false ? " actif" : ""}" data-rappel="non">non</button>
        </span></div>
      <p class="note">${demande
        ? "Les index d'entrée s'affichent en regard, et un index inférieur est signalé."
        : "Aucun index d'entrée n'est lu ni affiché."}</p>
    </div>`;
  }

  html += `<div class="bloc"><h2>Compteur électrique</h2>
      ${champ({ libelle: "Numéro", chemin: "compteurs.electricite.numero" }, c.electricite.numero)}
      ${c.electricite.bi_horaire
        ? champ({ libelle: "Index jour", chemin: "compteurs.electricite.index_jour" },
                c.electricite.index_jour, sortie ? rappelElec.index_jour : null) +
          champ({ libelle: "Index nuit", chemin: "compteurs.electricite.index_nuit" },
                c.electricite.index_nuit, sortie ? rappelElec.index_nuit : null)
        : champ({ libelle: "Index", chemin: "compteurs.electricite.index_unique" },
                c.electricite.index_unique, sortie ? rappelElec.index_unique : null)}
      ${photoDe("compteur_electricite")}
    </div>

    <div class="bloc"><h2>Compteur d'eau</h2>
      ${champ({ libelle: "Numéro", chemin: "compteurs.eau.numero" }, c.eau.numero)}
      ${champ({ libelle: "Index", chemin: "compteurs.eau.index" }, c.eau.index, sortie ? rappelEau : null)}
      ${photoDe("compteur_eau")}
    </div>`;

  if (((V.options || {}).reglages_unite || {}).ista_present) {
    html += `<div class="bloc"><h2>ISTA — à suivre avec décompte charges</h2>`;
    (c.ista || []).forEach((r, i) => {
      const re = r.index_entree_rappel || {};
      html += `<p class="note">Répartiteur ${i + 1}</p>
        ${champ({ libelle: "Numéro", chemin: "compteurs.ista." + i + ".numero" }, r.numero)}
        ${champ({ libelle: "Index R", chemin: "compteurs.ista." + i + ".index_r" }, r.index_r,
                sortie ? re.index_r : null)}
        ${champ({ libelle: "Index 21", chemin: "compteurs.ista." + i + ".index_21" }, r.index_21,
                sortie ? re.index_21 : null)}
        ${photoDe("compteur_ista_" + (i + 1))}
        <button class="mini secondaire" data-suppr-ista="${i}">Retirer ce répartiteur</button>`;
    });
    html += `<button class="mini" id="btn-ajout-ista">Ajouter un répartiteur</button></div>`;
  }

  // gaz et mazout : présents, masqués tant qu'ils ne servent pas
  html += `<div class="bloc"><h2>Autres compteurs</h2>
    ${c.gaz ? champ({ libelle: "Gaz — numéro", chemin: "compteurs.gaz.numero" }, c.gaz.numero) +
              champ({ libelle: "Gaz — index", chemin: "compteurs.gaz.index" }, c.gaz.index)
            : `<button class="mini secondaire" data-ajout="gaz">Ajouter un compteur gaz</button>`}
    ${c.mazout ? champ({ libelle: "Mazout — numéro", chemin: "compteurs.mazout.numero" }, c.mazout.numero) +
                 champ({ libelle: "Mazout — index", chemin: "compteurs.mazout.index" }, c.mazout.index)
               : `<button class="mini secondaire" data-ajout="mazout">Ajouter un compteur mazout</button>`}
  </div>`;

  html += `<div class="bloc"><h2>Clés remises</h2>
    ${CLES_STANDARD.map(k => `<div class="ligne"><span>${k.libelle}</span>
      <span class="compteur">
        <button class="choix" style="width:auto;margin:0;padding:6px 13px" data-cle-moins="${k.cle}">−</button>
        <input readonly value="${V.cles[k.cle] === null || V.cles[k.cle] === undefined
          ? "—" : V.cles[k.cle]}">
        <button class="choix" style="width:auto;margin:0;padding:6px 13px" data-cle-plus="${k.cle}">+</button>
      </span></div>`).join("")}
    <p class="note">« — » signifie sans objet.</p>
  </div>`;

  const oui_non = (chemin, libelle, valeur) =>
    `<div class="interrupteur"><span>${libelle}</span><span class="segments">
      <button class="seg${valeur === true ? " actif" : ""}" data-on="${chemin}">oui</button>
      <button class="seg${valeur === false ? " actif" : ""}" data-off="${chemin}">non</button>
    </span></div>`;

  html += `<div class="bloc"><h2>Équipements</h2>
    ${oui_non("equipements.sonnette.etat", "Sonnette fonctionnelle",
              V.equipements.sonnette.etat === "fonctionnelle" ? true
              : V.equipements.sonnette.etat === "hors_service" ? false : null)}
    ${oui_non("equipements.detecteur_fumee.present", "Détecteur de fumée présent",
              V.equipements.detecteur_fumee.present)}
    <textarea rows="2" data-texte="equipements.detecteur_fumee.commentaire"
      placeholder="Remarque sur le détecteur (piles, emplacement…)">${
      echapper(V.equipements.detecteur_fumee.commentaire || "")}</textarea>
  </div>

  <div class="bloc"><h2>État général</h2>
    ${oui_non("etat_general.degats_locatifs.constate", "Dégâts locatifs constatés",
              V.etat_general.degats_locatifs.constate)}
    <textarea rows="2" data-texte="etat_general.degats_locatifs.commentaire"
      placeholder="Lesquels ?">${echapper(V.etat_general.degats_locatifs.commentaire || "")}</textarea>
    ${oui_non("etat_general.proprete.propre", "Les lieux sont propres",
              V.etat_general.proprete.propre)}
    <textarea rows="2" data-texte="etat_general.proprete.commentaire"
      placeholder="Précisions">${echapper(V.etat_general.proprete.commentaire || "")}</textarea>
  </div>`;

  if (sortie) {
    html += `<div class="bloc"><h2>Estimation de nettoyage</h2>
      <div class="ligne"><span>Heures estimées</span>
        <input class="saisie-index" inputmode="decimal" data-nettoyage
          value="${V.chiffrage && V.chiffrage.estimation_nettoyage_heures !== undefined
            && V.chiffrage.estimation_nettoyage_heures !== null
            ? V.chiffrage.estimation_nettoyage_heures : ""}"></div>
      <p class="note">Appréciation sur place, ni plafond ni forfait.
      Ordre de grandeur habituel : jusqu'à 10 h pour un studio, 14 h pour un appartement.</p>
    </div>`;
  }

  html += `<div class="bloc"><h2>Divers</h2>
    <textarea rows="3" data-texte="divers"
      placeholder="Remarques générales">${echapper(V.divers || "")}</textarea></div>`;

  const conseils = controlerReleves(V);
  const anomalies = controlerProgression(V);
  if (anomalies.length)
    html += `<div class="erreur"><strong>À vérifier</strong>${
      anomalies.map(x => echapper(x)).join("<br>")}</div>`;
  if (conseils.length)
    html += `<div class="bloc"><h2>Non renseigné</h2>
      <p class="note">${conseils.map(m => echapper(m)).join(", ")}.
      Rien n'est obligatoire : tu peux clôturer sans.</p></div>`;

  html += `<button class="secondaire" id="btn-retour">Retour aux pièces</button>`;
  vue(html);
  brancherReleves();
  majCompteurAttente(V.photos.length);
}

function brancherReleves() {
  const ecrire = async (chemin, valeur) => {
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      const parts = chemin.split(".");
      let cible = v;
      for (let i = 0; i < parts.length - 1; i++) {
        const k = parts[i];
        if (cible[k] === null || cible[k] === undefined) cible[k] = {};
        cible = cible[k];
      }
      cible[parts[parts.length - 1]] = valeur;
    }) || VISITE;
  };

  $("vue").querySelectorAll("[data-releve]").forEach(i => {
    i.onchange = async () => {
      const brut = i.value.trim();
      const chemin = i.getAttribute("data-releve");
      /* Les index sont des nombres : conservés en texte, la comparaison
         avec l'index d'entrée se ferait alphabétiquement. */
      let v = brut === "" ? null : brut;
      if (v !== null && /index/.test(chemin)) {
        const n = Number(String(v).replace(",", "."));
        /* isFinite et non isNaN : « 1e400 », ou un doigt resté appuyé sur
           le pavé, donnent Infinity, que isNaN laisse passer. Or
           JSON.stringify(Infinity) vaut null : l'index disparaîtrait
           sans un mot du fichier déposé dans OneDrive, et la comparaison
           entrée/sortie n'aurait plus aucun sens. Un index est un nombre
           FINI, ou rien. */
        v = isFinite(n) ? n : null;
      }
      await ecrire(chemin, v);
      programmerDepot();
      dessinerReleves();
    };
  });

  $("vue").querySelectorAll("[data-texte]").forEach(t => {
    t.onchange = async () => {
      await ecrire(t.getAttribute("data-texte"), t.value);
      programmerDepot();
    };
  });

  $("vue").querySelectorAll("[data-on]").forEach(b => b.onclick = async () => {
    const chemin = b.getAttribute("data-on");
    await ecrire(chemin, chemin.includes("sonnette") ? "fonctionnelle" : true);
    programmerDepot(); dessinerReleves();
  });
  $("vue").querySelectorAll("[data-off]").forEach(b => b.onclick = async () => {
    const chemin = b.getAttribute("data-off");
    await ecrire(chemin, chemin.includes("sonnette") ? "hors_service" : false);
    programmerDepot(); dessinerReleves();
  });

  $("vue").querySelectorAll("[data-rappel]").forEach(b => b.onclick = async () => {
    const oui = b.getAttribute("data-rappel") === "oui";
    await ecrire("options.rappel_index_entree", oui);
    if (!oui) {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        delete v.compteurs.electricite.index_entree_rappel;
        delete v.compteurs.eau.index_entree_rappel;
        (v.compteurs.ista || []).forEach(x => { delete x.index_entree_rappel; });
      }) || VISITE;
      E.rappelCharge = false;
      return dessinerReleves("Rappel des index d'entrée désactivé");
    }
    E.rappelCharge = false;
    ecranReleves("Lecture de l'état des lieux d'entrée…");
  });

  $("vue").querySelectorAll("[data-cle-plus]").forEach(b => b.onclick = async () => {
    const k = b.getAttribute("data-cle-plus");
    await ecrire("cles." + k, (VISITE.cles[k] || 0) + 1);
    dessinerReleves();
  });
  $("vue").querySelectorAll("[data-cle-moins]").forEach(b => b.onclick = async () => {
    const k = b.getAttribute("data-cle-moins");
    const n = VISITE.cles[k];
    await ecrire("cles." + k, (n === null || n === undefined || n <= 1) ? null : n - 1);
    dessinerReleves();
  });

  $("vue").querySelectorAll("[data-ajout]").forEach(b => b.onclick = async () => {
    await ecrire("compteurs." + b.getAttribute("data-ajout"),
                 { numero: null, index: null, photo_id: null });
    dessinerReleves();
  });

  if ($("btn-ajout-ista")) $("btn-ajout-ista").onclick = async () => {
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.compteurs.ista.push({ emplacement: null, numero: null, index_r: null,
                              index_21: null, photo_id: null });
    }) || VISITE;
    dessinerReleves();
  };
  $("vue").querySelectorAll("[data-suppr-ista]").forEach(b => b.onclick = async () => {
    const i = parseInt(b.getAttribute("data-suppr-ista"), 10);
    VISITE = await modifierVisite(VISITE.visit_id, v => { v.compteurs.ista.splice(i, 1); }) || VISITE;
    dessinerReleves();
  });

  const nett = $("vue").querySelector("[data-nettoyage]");
  if (nett) nett.onchange = async () => {
    const val = nett.value.trim();
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.chiffrage = v.chiffrage || {};
      v.chiffrage.estimation_nettoyage_heures = val === "" ? null : parseFloat(val.replace(",", "."));
    }) || VISITE;
    programmerDepot();
  };

  $("vue").querySelectorAll("[data-photo-compteur]").forEach(b => b.onclick = () => {
    const r = b.getAttribute("data-photo-compteur");
    const input = $("app-" + r);
    input.onchange = async (ev) => {
      const fichier = ev.target.files && ev.target.files[0];
      if (!fichier) return;
      b.disabled = true; b.textContent = "Enregistrement…";
      try {
        const ancienne = photoCompteur(VISITE, r);
        if (ancienne) await retirerPhoto(VISITE.visit_id, ancienne.photo_id);
        VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
        const id = await ajouterPhoto(VISITE, r, fichier);
        await ecrire(cheminPhotoCompteur(r), id);
      } catch (e) {
        return dessinerReleves("Photo non enregistrée : " + e.message);
      }
      VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
      dessinerReleves("Photo du compteur enregistrée");
    };
    input.click();
  });

  $("btn-retour").onclick = async () => {
    await deposerMaintenant(VISITE);
    ecranVisiteReprise(VISITE);
  };
}

function cheminPhotoCompteur(rattachement) {
  if (rattachement === "compteur_electricite") return "compteurs.electricite.photo_id";
  if (rattachement === "compteur_eau") return "compteurs.eau.photo_id";
  const m = rattachement.match(/^compteur_ista_(\d+)$/);
  if (m) return "compteurs.ista." + (parseInt(m[1], 10) - 1) + ".photo_id";
  return "compteurs.divers_photo_id";
}

/* Appelée par la file dès qu'une photo est confirmée par Microsoft.
   Sans cela, l'écran gardait l'état d'avant l'envoi. */
let _redessinPrevu = null;

async function prevenirEcran(visitId) {
  if (!VISITE || VISITE.visit_id !== visitId) return;
  /* Plusieurs photos peuvent être confirmées coup sur coup : on regroupe
     les redessins pour ne pas repeindre l'écran dix fois par seconde. */
  if (_redessinPrevu) clearTimeout(_redessinPrevu);
  _redessinPrevu = setTimeout(async () => {
    _redessinPrevu = null;
    const frais = await lireVisite(visitId);
    if (!frais || !VISITE || VISITE.visit_id !== visitId) return;
    VISITE = frais;
    if (E.ecran === "piece") dessinerPiece();
    else if (E.ecran === "releves") dessinerReleves();
    else if (E.ecran === "visite") ecranVisiteReprise(VISITE);
  }, 250);
}

// --- Mode d'emploi -------------------------------------------------------

/* Comparaison insensible aux accents et à la casse : Julien tapera
   « ebrasement » sur un clavier d'iPhone, en visite, sans accent. */
function sansAccent(s) {
  return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function ecranAide(ouvert) {
  E.ecran = "aide";
  E.aideOuvert = (ouvert === undefined) ? (E.aideOuvert || null) : ouvert;
  titre("Mode d'emploi", "Application EDL — version " + CONFIG.version_app);
  dessinerAide();
  const champ = $("recherche-aide");
  if (champ && E.aideRecherche) { champ.value = E.aideRecherche; }
}

function dessinerAide() {
  const q = sansAccent(E.aideRecherche || "");
  const cherche = q.length >= 2;

  let html = `<div class="bloc">
      <input class="saisie-mail" id="recherche-aide" style="width:100%"
        placeholder="Chercher un mot — ébrasement, réserves, compteur…"
        value="${echapper(E.aideRecherche || "")}">
      <p class="note">${cherche
        ? "Efface pour revoir tout le mode d'emploi."
        : "Tape au moins deux lettres. Les accents ne comptent pas."}</p>
    </div>`;

  // --- glossaire, en tête quand on cherche ---
  const termes = cherche
    ? GLOSSAIRE.filter(x => sansAccent(x.t).includes(q) || sansAccent(x.d).includes(q))
    : [];
  if (cherche && termes.length) {
    html += `<div class="bloc"><h2>${termes.length} terme${
      termes.length > 1 ? "s" : ""}</h2>`;
    termes.forEach(x => {
      html += `<div class="constat">
        <p><strong>${echapper(x.t)}</strong> <span class="gris">— ${echapper(x.g)}</span></p>
        <p class="note">${echapper(x.d)}</p></div>`;
    });
    html += `</div>`;
  }

  // --- sections ---
  const sections = AIDE.map((s, i) => ({ s, i })).filter(({ s }) => {
    if (!cherche) return true;
    const tout = sansAccent(s.titre + " " + s.corps.join(" ") + " " + (s.attention || ""));
    return tout.includes(q);
  });

  if (cherche) {
    html += sections.length
      ? `<div class="bloc"><h2>${sections.length} section${
          sections.length > 1 ? "s" : ""} du mode d'emploi</h2></div>`
      : (termes.length ? "" : `<div class="bloc"><p class="note">Aucun résultat pour
          « ${echapper(E.aideRecherche)} ».</p></div>`);
  } else {
    html += `<div class="bloc"><p class="note">Appuie sur une section pour la déplier.
      Les encadrés orange signalent ce qui ne se rattrape pas.</p></div>`;
  }

  sections.forEach(({ s, i }) => {
    const ouverte = cherche || E.aideOuvert === i;
    html += `<div class="bloc">
      <button class="aide-titre" data-aide="${i}">${echapper(s.titre)}
        <span class="droite">${ouverte ? "−" : "+"}</span></button>
      ${ouverte ? `
        ${s.corps.map(t => `<p class="aide-texte">${echapper(t)}</p>`).join("")}
        ${s.attention
          ? `<div class="avert"><strong>À retenir</strong>${echapper(s.attention)}</div>`
          : ""}` : ""}
    </div>`;
  });

  // --- glossaire complet, en bas, hors recherche ---
  if (!cherche) {
    const familles = [];
    GLOSSAIRE.forEach(x => { if (!familles.includes(x.g)) familles.push(x.g); });
    html += `<div class="bloc">
      <button class="aide-titre" data-aide="glossaire">Glossaire — ${
        GLOSSAIRE.length} termes employés par l'IA
        <span class="droite">${E.aideOuvert === "glossaire" ? "−" : "+"}</span></button>
      ${E.aideOuvert === "glossaire" ? familles.map(f => `
        <p class="aide-texte"><strong>${echapper(f)}</strong></p>
        ${GLOSSAIRE.filter(x => x.g === f).map(x =>
          `<p class="note"><strong>${echapper(x.t)}</strong> — ${echapper(x.d)}</p>`).join("")}
      `).join("") : ""}
    </div>`;
  }

  /* Aide-mémoire des obligations du locataire. Réservé à l'opérateur :
     un tableau non exhaustif brandi devant un preneur se retourne. */
  if (!cherche && typeof OBLIGATIONS !== "undefined") {
    html += `<div class="bloc">
      <button class="aide-titre" data-aide="obligations">Obligations du locataire — ${
        OBLIGATIONS.length} postes
        <span class="droite">${E.aideOuvert === "obligations" ? "−" : "+"}</span></button>
      ${E.aideOuvert === "obligations" ? `
        <div class="avert"><strong>Pour toi, pas pour le locataire</strong>
          Cette liste sert à savoir quoi regarder et quoi documenter. Elle n'est pas
          exhaustive et ne remplace pas le bail : la brandir pendant une visite se
          retourne facilement.</div>
        ${OBLIGATIONS.map(x =>
          `<p class="note"><strong>${echapper(x.t)}</strong> — ${echapper(x.d)}</p>`).join("")}
      ` : ""}
    </div>`;
  }

  html += `<button class="secondaire" id="btn-retour">Retour à l'accueil</button>`;
  vue(html);

  const champ = $("recherche-aide");
  if (champ) {
    champ.oninput = () => {
      const pos = champ.selectionStart;
      E.aideRecherche = champ.value;
      dessinerAide();
      const neuf = $("recherche-aide");
      if (neuf) { neuf.focus(); try { neuf.setSelectionRange(pos, pos); } catch (_) {} }
    };
  }

  $("vue").querySelectorAll("[data-aide]").forEach(b => b.onclick = () => {
    const v = b.getAttribute("data-aide");
    /* Les sections du mode d'emploi sont numérotées ; le glossaire et les
       obligations sont désignés par leur nom. Sans cette liste, parseInt
       rendait NaN et le bloc ne s'ouvrait jamais. */
    const i = (v === "glossaire" || v === "obligations") ? v : parseInt(v, 10);
    E.aideOuvert = (E.aideOuvert === i) ? null : i;
    dessinerAide();
  });
  $("btn-retour").onclick = () => { E.aideRecherche = ""; ecranAccueil(); };
}

// --- Fin de visite : rapport Word et courriel ----------------------------

function ecranFinVisite(visite, message) {
  E.ecran = "fin_visite";
  const V = visite;
  const destinataires = ((V.parties && V.parties.preneurs) || [])
    .map(x => x.email).filter(Boolean);
  /* Le rapport Word n'a plus d'objet : les corrections se font AVANT
     signature, sur l'écran de lecture. Le scénario Make se limite donc
     à l'envoi du procès-verbal signé. */
  if (E.finRapport === undefined) E.finRapport = false;
  if (E.finCourriel === undefined) E.finCourriel = destinataires.length > 0;
  /* Le lien ne porte plus que sur le sous-dossier Photos. */
  if (E.finLien === undefined) E.finLien = destinataires.length > 0;

  titre("Rapport et courriel", V.bien.unite_source);

  const inter = (cle, libelle, valeur, desactive) =>
    `<div class="interrupteur"><span>${libelle}</span><span class="segments">
      <button class="seg${valeur ? " actif" : ""}" data-fin-oui="${cle}"${
        desactive ? " disabled" : ""}>oui</button>
      <button class="seg${valeur ? "" : " actif"}" data-fin-non="${cle}">non</button>
    </span></div>`;

  vue(`${message || ""}
    <div class="bloc"><h2>Vérifier les photographies dans OneDrive</h2>
      <p class="note">Miroir compare chaque photographie déposée dans OneDrive à
      celle prise sur place (empreinte SHA-256) et signale celles à reprendre.
      Lecture seule : rien n'est modifié.</p>
      <button class="secondaire" id="btn-miroir">Vérifier dans Miroir</button>
    </div>

    <div class="bloc"><h2>Ce qui sera fait</h2>
      ${inter("courriel", "Courriel au locataire, procès-verbal signé joint",
              E.finCourriel, destinataires.length === 0)}
      ${inter("lien", "Lien vers les photographies, en lecture seule", E.finLien)}
      ${inter("rapport", "Rapport Word (nécessite un modèle dans Make)", E.finRapport)}
      <p class="note">L'envoi du procès-verbal le jour même établit que le
      locataire en a reçu copie : cela fait partie de la preuve.</p>
            <p class="note">Le lien porte uniquement sur le sous-dossier
      <code>Photos</code> de cette visite, en lecture seule. Ni le fichier de
      données, ni le procès-verbal, ni le bail, ni les autres locataires.</p>
      <p class="note">Le document signé est déjà déposé dans OneDrive.
      Un échec d'envoi ne remet rien en cause.</p>
    </div>

    <div class="bloc"><h2>Destinataires</h2>
      ${destinataires.length
        ? destinataires.map(e => `<div class="ligne"><span>${echapper(e)}</span>
            <span class="val ok">renseigné</span></div>`).join("")
        : `<p class="note ko">Aucune adresse électronique n'a été saisie à la
           signature. Le courriel ne peut pas partir.</p>`}
    </div>

    <div class="bloc"><h2>Mot d'accompagnement</h2>
      <textarea id="msg-fin" rows="3"
        placeholder="Facultatif — ajouté au courriel">${echapper(E.finMessage || "")}</textarea>
    </div>

    <button id="btn-lancer-fin">Envoyer</button>
    <button class="secondaire" id="btn-retour">Retour à l'accueil</button>
    <div id="resultat-fin"></div>`);

  $("vue").querySelectorAll("[data-fin-oui]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-fin-oui");
    if (k === "rapport") E.finRapport = true;
    else if (k === "lien") E.finLien = true;
    else E.finCourriel = true;
    ecranFinVisite(visite);
  });
  $("vue").querySelectorAll("[data-fin-non]").forEach(b => b.onclick = () => {
    const k = b.getAttribute("data-fin-non");
    if (k === "rapport") E.finRapport = false;
    else if (k === "lien") E.finLien = false;
    else E.finCourriel = false;
    ecranFinVisite(visite);
  });

  $("btn-lancer-fin").onclick = async () => {
    E.finMessage = $("msg-fin").value;
    if (!E.finRapport && !E.finCourriel) {
      return afficherFin(`<div class="avert">Rien n'est sélectionné.</div>`);
    }
    if (E.finCourriel && !(await confirmer(
        "Envoyer le courriel au locataire ?",
        "Il partira à : " + destinataires.join(", ") +
        ". Cet envoi ne peut pas être rappelé.", "Oui, envoyer"))) return;

    const b = $("btn-lancer-fin");
    b.disabled = true; b.textContent = "Envoi en cours…";
    try {
      const reponse = await envoyerFinVisite(V,
        { rapport: E.finRapport, courriel: E.finCourriel,
          lien: E.finLien, message: E.finMessage });
      VISITE = await modifierVisite(V.visit_id, v => {
        v.preuve = v.preuve || {};
        v.preuve.execution_make_id = String(reponse).slice(0, 120);
        v.preuve.courriel_envoye = E.finCourriel === true;
        v.preuve.rapport_demande = E.finRapport === true;
        v.preuve.fin_visite_le = new Date().toISOString();
      }) || VISITE;
      afficherFin(`<div class="succes">Envoi accepté par le scénario</div>
        <div class="bloc"><p class="note">${echapper(reponse)}</p>
        <p class="note">Vérifie dans tes messages envoyés que le courriel est parti,
        avec le procès-verbal en pièce jointe.</p></div>
        <button id="btn-fin-accueil">Retour à l'accueil</button>`);
      const ba = $("btn-fin-accueil");
      if (ba) ba.onclick = () => ecranAccueil();
      b.textContent = "Renvoyer";
    } catch (e) {
      afficherFin(`<div class="erreur"><strong>Envoi non abouti</strong>${
        echapper(e.message)}</div>
        <div class="bloc"><p class="note">Le procès-verbal signé reste déposé dans
        OneDrive : rien n'est perdu. Tu peux réessayer, ou envoyer le document
        à la main depuis OneDrive.</p></div>
        <button class="secondaire" id="btn-fin-accueil">Retour à l'accueil</button>`);
      const be = $("btn-fin-accueil");
      if (be) be.onclick = () => ecranAccueil();
    }
    b.disabled = false;
  };

  $("btn-retour").onclick = () => ecranAccueil();

  /* 2.34.25 : ouvre Miroir sur cette visite. Aucune donnée n'est envoyée
     ailleurs que dans l'adresse : le numéro de la visite et l'emplacement
     du dossier où EDL a déposé le fichier de la visite. */
  $("btn-miroir").onclick = () => {
    const b = V.bien || {};
    const q = new URLSearchParams({
      edl: V.visit_id,
      d: b.dossier_cible_drive_id || "",
      f: b.dossier_cible_item_id || "",
      u: b.unite_source || "",
    });
    window.open("https://gerar04577.github.io/Miroir-/?" + q.toString(), "_blank");
  };
}

function afficherFin(html) {
  const z = $("resultat-fin");
  if (z) z.innerHTML = html;
}

/* Réglage du second scénario Make, depuis l'accueil. */
function ecranReglageFin(message) {
  E.ecran = "reglage_fin";
  titre("Rapport et courriel", finVisiteDisponible() ? "Scénario configuré" : "Non configuré");

  vue(`${message || ""}
    <div class="bloc"><h2>À quoi cela sert</h2>
      <p class="note">Après la signature, un second scénario Make produit le
      rapport Word et envoie le procès-verbal au locataire. Le procès-verbal
      signé, lui, est déposé par l'application elle-même : ce scénario n'est
      jamais indispensable.</p>
    </div>

    <div class="bloc"><h2>Adresse du scénario</h2>
      <p class="note">Scénario <strong>EDL-FIN-VISITE</strong>.</p>
      <textarea id="url-fin" rows="2"
        placeholder="https://hook.eu1.make.com/…">${echapper(adresseFinVisite())}</textarea>
      <button class="mini" id="btn-garder-fin">Enregistrer cette adresse</button>
    </div>

    <div class="bloc"><h2>Apprendre la structure à Make</h2>
      <p class="note">Dans Make : ouvre le scénario, clique le webhook, puis
      <strong>« Redetermine data structure »</strong>. Reviens ici et appuie
      ci-dessous : les champs apparaîtront dans Make.</p>
      <button class="mini" id="btn-echantillon-fin">Envoyer un échantillon</button>
    </div>

    <div id="resultat-fin"></div>
    <button class="secondaire" id="btn-retour">Retour à l'accueil</button>`);

  $("btn-garder-fin").onclick = async () => {
    const url = $("url-fin").value.trim();
    if (!url) return afficherFin(`<div class="erreur">Le champ est vide.</div>`);
    enregistrerAdresseFinVisite(url);
    titre("Rapport et courriel", "Scénario configuré");
    /* Le téléphone d'abord — il suffit à faire marcher l'envoi tout de
       suite. Le dépôt dans OneDrive ensuite : c'est lui qui protège du jour
       où iOS videra le stockage du site. */
    afficherFin(`<div class="succes">Adresse enregistrée sur cet appareil</div>`);
    try {
      await sauverAdresseFinVisiteDansOneDrive(url);
      afficherFin(`<div class="succes">Adresse enregistrée sur cet appareil
        et sauvegardée dans OneDrive (dossier EDL)</div>`);
    } catch (e) {
      afficherFin(`<div class="succes">Adresse enregistrée sur cet appareil</div>
        <div class="avert"><strong>Sauvegarde OneDrive impossible</strong>
        ${echapper(e.message)}<br><br>L'envoi fonctionne, mais l'adresse sera
        perdue si iOS vide le stockage du site. Reviens ici une fois connecté
        à Microsoft et appuie de nouveau sur « Enregistrer cette adresse ».</div>`);
    }
  };

  $("btn-echantillon-fin").onclick = async () => {
    const url = $("url-fin").value.trim();
    if (!url) return afficherFin(`<div class="erreur">Colle d'abord l'adresse.</div>`);
    const b = $("btn-echantillon-fin"); b.disabled = true; b.textContent = "Envoi…";
    try {
      const r = await envoyerEchantillonFinVisite(url);
      afficherFin(`<div class="succes">Échantillon envoyé — réponse ${r.statut}</div>
        <div class="bloc"><p class="note">${echapper(r.corps || "(vide)")}</p>
        <p class="note">Les champs doivent maintenant apparaître dans le webhook.</p></div>`);
    } catch (e) {
      afficherFin(`<div class="erreur"><strong>Échec</strong>${echapper(e.message)}</div>`);
    }
    b.disabled = false; b.textContent = "Envoyer un échantillon";
  };

  $("btn-retour").onclick = () => ecranAccueil();
}

// --- Réglage et essai du relais IA ---------------------------------------

function ecranIA(message) {
  E.ecran = "ia";
  titre("Description par IA", iaDisponible() ? "Relais configuré" : "Relais non configuré");

  vue(`${message || ""}
    <div class="bloc"><h2>À quoi cela sert</h2>
      <p class="note">Sous chaque photo déjà enregistrée, un bouton « décrire » propose
      deux ou trois phrases factuelles. Tu les relis, tu les corriges, puis tu les
      enregistres comme constatation. Rien n'est automatique.</p>
      <p class="note">L'appréciation de l'usure normale et de la responsabilité
      reste la tienne : elle n'est jamais demandée à l'IA.</p>
    </div>

    <div class="bloc"><h2>Adresse du relais Make</h2>
      <p class="note">Scénario <strong>EDL-IA-PHOTO</strong>. La clé Gemini reste
      chez Make, jamais dans l'application.</p>
      <textarea id="url-ia" rows="2"
        placeholder="https://hook.eu1.make.com/…">${echapper(adresseRelais())}</textarea>
      <button class="mini" id="btn-garder">Enregistrer cette adresse</button>
      <p class="note">Elle est conservée sur cet appareil. Le fichier
      <code>config.js</code> ne sert que de valeur de repli.</p>
    </div>

    <div class="bloc"><h2>1. Apprendre la structure à Make</h2>
      <p class="note">Dans Make : ouvre le scénario, clique sur le webhook,
      puis sur <strong>« Redetermine data structure »</strong>. Make se met en attente.
      Reviens ici et appuie sur le bouton ci-dessous : Make verra les champs
      et pourra les proposer dans les modules suivants.</p>
      <button class="mini" id="btn-echantillon">Envoyer un échantillon à Make</button>
    </div>

    <div class="bloc"><h2>1 bis. Structure du GROUPE et de la REFORMULATION</h2>
      <p class="note">Ces deux appels n'envoient pas les mêmes champs que la
      description d'une photographie seule. Make ne peut pas les deviner :
      mets-le en attente avec <strong>« Redetermine data structure »</strong>,
      puis appuie sur le bouton correspondant.</p>
      <button class="mini" id="btn-ech-groupe">Envoyer un échantillon groupé</button>
      <button class="mini" id="btn-ech-reformulation">Envoyer un échantillon de reformulation</button>
      <button class="mini" id="btn-ech-comparaison">Envoyer un échantillon de comparaison</button>
      <p class="note">L'échantillon groupé porte cinq photographies. Si tu comptes
      en cocher davantage, refais-le avec le nombre maximum que tu utiliseras :
      Make n'affiche que les champs qu'il a vus passer.</p>
      <p class="note">La comparaison réutilise la branche du groupe : deux
      adresses au lieu de cinq. Ajoute seulement une condition OU sur cette
      route, pour <code>action = comparer_photos</code>.</p>
    </div>

    <div class="bloc"><h2>2. Essai réel</h2>
      <p class="note">Le scénario doit être activé et contenir un module
      <strong>« Webhook response »</strong> renvoyant l'en-tête
      <code>Access-Control-Allow-Origin</code>. Sans lui, l'appel part
      mais la réponse est refusée au navigateur.</p>
      <button class="mini" id="btn-essai">Essayer sur une photo d'exemple</button>
    </div>

    <div id="resultat-ia"></div>
    <button class="secondaire" id="btn-retour">Retour à l'accueil</button>`);

  $("btn-garder").onclick = () => {
    const url = $("url-ia").value.trim();
    if (!url) return afficherIA(`<div class="erreur">Le champ est vide.</div>`);
    const ok = enregistrerAdresseRelais(url);
    afficherIA(ok
      ? `<div class="succes">Adresse enregistrée sur cet appareil</div>
         <div class="bloc"><p class="note">Le bouton « décrire » est maintenant actif
         sous chaque photo déjà enregistrée dans OneDrive.</p></div>`
      : `<div class="erreur">Enregistrement refusé par le navigateur.</div>`);
    titre("Description par IA", iaDisponible() ? "Relais configuré" : "Relais non configuré");
  };

  $("btn-echantillon").onclick = async () => {
    const url = $("url-ia").value.trim();
    if (!url) return afficherIA(`<div class="erreur">Colle d'abord l'adresse du webhook.</div>`);
    const b = $("btn-echantillon"); b.disabled = true; b.textContent = "Envoi…";
    try {
      const r = await envoyerEchantillonIA(url);
      afficherIA(`<div class="succes">Échantillon envoyé — réponse ${r.statut}</div>
        <div class="bloc"><h2>Réponse de Make</h2>
        <p class="note">${echapper(r.corps || "(vide)")}</p>
        <p class="note">Retourne dans Make : les champs doivent maintenant apparaître
        dans le webhook. Une réponse « Accepted » signifie que le scénario a reçu
        les données mais ne renvoie rien — c'est normal à cette étape.</p></div>`);
    } catch (e) {
      afficherIA(`<div class="erreur"><strong>Échec</strong>${echapper(e.message)}</div>`);
    }
    b.disabled = false; b.textContent = "Envoyer un échantillon à Make";
  };

  const echantillon = async (idBouton, libelle, envoi) => {
    const b = $(idBouton);
    if (!b) return;
    b.onclick = async () => {
      const url = $("url-ia").value.trim();
      if (!url) return afficherIA(`<div class="erreur">Colle d'abord l'adresse du webhook.</div>`);
      b.disabled = true; b.textContent = "Envoi…";
      try {
        const r = await envoi(url);
        afficherIA(`<div class="succes">Échantillon envoyé — réponse ${r.statut}</div>
          <div class="bloc"><h2>${echapper(libelle)}</h2>
          <p class="note">${r.champs} champs transmis.</p>
          <p class="note">${echapper(r.corps || "(vide)")}</p>
          <p class="note">Retourne dans Make : les champs doivent maintenant
          apparaître dans le webhook.</p></div>`);
      } catch (e) {
        afficherIA(`<div class="erreur"><strong>Échec</strong>${echapper(e.message)}</div>`);
      }
      b.disabled = false; b.textContent = libelle;
    };
  };
  echantillon("btn-ech-groupe", "Envoyer un échantillon groupé",
              (u) => envoyerEchantillonGroupe(u, 5));
  echantillon("btn-ech-reformulation", "Envoyer un échantillon de reformulation",
              (u) => envoyerEchantillonReformulation(u));
  echantillon("btn-ech-comparaison", "Envoyer un échantillon de comparaison",
              (u) => envoyerEchantillonComparaison(u));

  $("btn-essai").onclick = async () => {
    const url = $("url-ia").value.trim();
    if (!url) return afficherIA(`<div class="erreur">Colle d'abord l'adresse du webhook.</div>`);
    const b = $("btn-essai"); b.disabled = true; b.textContent = "Appel en cours…";
    enregistrerAdresseRelais(url);
    try {
      const texte = await appelerRelaisIA({
        action: "decrire", item_id: "ECHANTILLON", drive_id: "",
        modele: CONFIG.ia.modele, piece: "Séjour", type: "EDLE",
        consigne: "Réponds simplement : essai réussi.",
        visit_id: "v_essai", photo_id: "ph_essai",
      });
      afficherIA(`<div class="succes">Le relais a répondu</div>
        <div class="bloc"><h2>Texte reçu</h2>
          <p class="note">${echapper(nettoyerReponseIA(texte) || texte || "(vide)")}</p></div>`);
    } catch (e) {
      afficherIA(`<div class="erreur"><strong>Échec</strong>${echapper(e.message)}</div>
        <div class="bloc"><h2>Points à vérifier dans Make</h2>
          <p class="note">— le scénario est-il activé ?<br>
          — contient-il un module « Webhook response » en fin de parcours ?<br>
          — ce module renvoie-t-il l'en-tête Access-Control-Allow-Origin ?<br>
          — le webhook est-il réglé sur un traitement immédiat, sans file d'attente ?</p></div>`);
    }
    b.disabled = false; b.textContent = "Essayer sur une photo d'exemple";
  };

  $("btn-retour").onclick = () => ecranAccueil();
}

function afficherIA(html) {
  const z = $("resultat-ia");
  if (z) z.innerHTML = html;
}

// --- Comparaison entrée / sortie -----------------------------------------

async function ecranComparaisonEDL(message) {
  E.ecran = "comparaison_edl";
  VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
  const V = VISITE;
  titre("Comparaison entrée / sortie", V.bien.unite_source);

  const dejaFaite = V.comparaison && V.comparaison.lignes && V.comparaison.lignes.length;
  if (!dejaFaite) return ecranComparaisonAvant(message);
  dessinerComparaisonEDL(message);
}

/* Premier écran : on rappelle pourquoi l'entrée est restée fermée. */
function ecranComparaisonAvant(message) {
  const V = VISITE;
  const constats = V.pieces.reduce((n, p) => n + p.constatations.length, 0);

  vue(retourEnHaut() + `${message ? `<div class="succes">${echapper(message)}</div>` : ""}
    <div class="bloc"><h2>Avant de comparer</h2>
      <p class="note">L'état des lieux d'entrée est resté fermé pendant ta visite,
      volontairement : rédiger en l'ayant sous les yeux conduit à recopier, et un
      constat de sortie qui ressemble à une copie de l'entrée perd sa valeur.</p>
      <p class="note">Tu as rédigé ${constats} constatation${constats > 1 ? "s" : ""}.
      Tu pourras encore les corriger après la comparaison.</p>
    </div>
    <button id="btn-lancer">Ouvrir l'état des lieux d'entrée</button>
    <button class="secondaire" id="btn-retour">Retour aux pièces</button>`);

  $("btn-lancer").onclick = () => lancerComparaison();
  $("btn-retour").onclick = () => ecranVisiteReprise(VISITE);
}

async function lancerComparaison() {
  vue(`<p class="note">Lecture de l'état des lieux d'entrée…</p>`);
  const r = await chargerEtatDesLieuxEntree(VISITE);

  if (r.statut === "complet") {
    const lignes = construireLignesComparaison(VISITE, r.edle);
    lignes.forEach(l => { l.suggestion = suggererCategorie(l); });
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.comparaison = v.comparaison || {};
      v.comparaison.edle_visit_id = r.edle.visit_id;
      v.comparaison.edle_date = r.edle.date_debut;
      v.comparaison.source = r.nom_fichier;
      v.comparaison.lignes = lignes;
    }) || VISITE;
    return dessinerComparaisonEDL(lignes.length + " écart(s) à classer");
  }

  // aucun fichier de données : entrée antérieure à l'application
  let html = "";
  if (r.statut === "ancien_document") {
    html = `<div class="avert"><strong>Comparaison automatique impossible</strong>
        L'état des lieux d'entrée a été fait avant l'application : il n'existe
        que sous forme de document. Ouvre-le et compare à l'œil.</div>
      <div class="bloc"><h2>Document d'entrée</h2>
        ${r.documents.map(d => `<div class="ligne">
          <span>${echapper(d.nom)}</span>
          <span class="val">${d.modifie_le
            ? new Date(d.modifie_le).toLocaleDateString("fr-BE") : ""}</span></div>
          ${d.url ? `<p class="note"><a href="${echapper(d.url)}" target="_blank">
            Ouvrir dans OneDrive</a></p>` : ""}`).join("")}
        ${r.photos ? `<p class="note">${r.photos} photographie(s) dans le dossier d'entrée.</p>` : ""}
      </div>`;
  } else if (r.statut === "vide") {
    html = `<div class="avert"><strong>Dossier d'entrée vide</strong>
      Aucun état des lieux d'entrée n'a été trouvé. La comparaison n'est pas possible.</div>`;
  } else if (r.statut === "dossier_introuvable") {
    html = `<div class="avert"><strong>Dossier EDLE introuvable</strong>
      Le dossier d'entrée n'existe pas à côté du dossier de sortie.</div>`;
  } else {
    html = `<div class="erreur"><strong>Lecture impossible</strong>${
      echapper(r.message || "erreur inconnue")}</div>`;
  }

  vue(retourEnHaut() + html + `<button class="secondaire" id="btn-retour">Retour aux pièces</button>`);
  $("btn-retour").onclick = () => ecranVisiteReprise(VISITE);
}

function dessinerComparaisonEDL(message) {
  const V = VISITE;
  const comp = V.comparaison || {};
  const lignes = comp.lignes || [];
  const n = compterParCategorie(comp);
  const chiffre = V.options && V.options.chiffrage_actif;

  titre("Comparaison entrée / sortie", V.bien.unite_source);

  let html = retourEnHaut() + `${message ? `<div class="succes">${echapper(message)}</div>` : ""}
    <div class="bloc"><h2>Bilan</h2>
      <div class="ligne"><span>État des lieux d'entrée</span><span class="val">${
        comp.edle_date ? new Date(comp.edle_date).toLocaleDateString("fr-BE") : "—"}</span></div>
      <div class="ligne"><span>Déjà présent à l'entrée</span><span class="val gris">${n.deja_present}</span></div>
      <div class="ligne"><span>Aggravé</span><span class="val attention">${n.aggrave}</span></div>
      <div class="ligne"><span>Nouveau</span><span class="val ko">${n.nouveau}</span></div>
      <div class="ligne"><span>Non classé</span><span class="val ${
        n.non_classe ? "ko" : "ok"}">${n.non_classe}</span></div>
      <p class="note">Le classement t'appartient : l'application rapproche les textes,
      elle ne juge pas ce qui relève de l'usure normale.</p>
    </div>`;

  const parPiece = {};
  lignes.forEach((l, i) => { (parPiece[l.piece] = parPiece[l.piece] || []).push({ l, i }); });

  Object.keys(parPiece).forEach(piece => {
    html += `<div class="bloc"><h2>${echapper(piece)}</h2>`;
    parPiece[piece].forEach(({ l, i }) => {
      html += `<div class="comp ${l.categorie ? "" : "comp-alerte"}">
        ${l.general ? `<p class="note"><strong>État général de la pièce</strong></p>` : ""}
        ${!l.general && !l.rapproche && l.texte_entree && !l.texte_sortie
          ? `<p class="note attention">Plus signalé à la sortie</p>` : ""}
        ${!l.general && !l.rapproche && !l.texte_entree && l.texte_sortie
          ? `<p class="note attention">Sans équivalent à l'entrée</p>` : ""}
        ${!l.general && !l.rapproche && l.texte_entree && l.texte_sortie
          ? `<p class="note attention">Aucun rapprochement automatique — vérifie</p>` : ""}
        <p class="note"><strong>À l'entrée :</strong> ${
          echapper(l.texte_entree || "rien de signalé")}</p>
        <p class="note"><strong>À la sortie :</strong> ${
          echapper(l.texte_sortie || "rien de signalé")}</p>
        ${l.piece_absente_entree
          ? `<p class="note attention">Cette pièce n'existait pas dans l'état des lieux d'entrée.</p>`
          : ""}
        <div class="segments">${CATEGORIES.map(c =>
          `<button class="seg${l.categorie === c.cle ? " actif" : ""}"
             data-cat="${i}:${c.cle}">${c.libelle}</button>`).join("")}</div>
        ${l.suggestion && !l.categorie
          ? `<p class="note">Suggestion : ${echapper(
              (CATEGORIES.find(c => c.cle === l.suggestion) || {}).libelle || "")}
             — à confirmer.</p>` : ""}
        ${chiffre && (l.categorie === "aggrave" || l.categorie === "nouveau")
          ? `<div class="ligne"><span>Montant retenu</span>
             <input class="saisie-index" inputmode="decimal" data-montant="${i}"
               value="${l.montant === null || l.montant === undefined ? "" : l.montant}"></div>`
          : ""}
      </div>`;
    });
    html += `</div>`;
  });

  if (chiffre) {
    const t = totaliserComparaison(comp, V.chiffrage);
    html += `<div class="bloc"><h2>Montants</h2>
      <div class="ligne"><span>Dégâts retenus</span><span class="val">${
        t.total_degats.toFixed(2).replace(".", ",")} €</span></div>
      <div class="ligne"><span>Nettoyage</span>
        <input class="saisie-index" inputmode="decimal" data-cout="nettoyage"
          value="${(V.chiffrage || {}).cout_nettoyage ?? ""}"></div>
      <div class="ligne"><span>Chômage locatif</span>
        <input class="saisie-index" inputmode="decimal" data-cout="chomage"
          value="${(V.chiffrage || {}).chomage_locatif ?? ""}"></div>
      <div class="ligne"><span><strong>Total TVAC</strong></span>
        <span class="val"><strong>${t.total_tvac.toFixed(2).replace(".", ",")} €</strong></span></div>
      <p class="note">Seuls « aggravé » et « nouveau » sont comptés.</p>
    </div>`;
  }

  html += `<button class="secondaire" id="btn-refaire">Refaire la comparaison</button>
    <button class="secondaire" id="btn-retour">Retour aux pièces</button>`;
  vue(html);

  $("vue").querySelectorAll("[data-cat]").forEach(b => b.onclick = async () => {
    const [i, cle] = b.getAttribute("data-cat").split(":");
    const rang = parseInt(i, 10);
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      const l = v.comparaison.lignes[rang];
      l.categorie = (l.categorie === cle) ? null : cle;
      if (l.categorie !== "aggrave" && l.categorie !== "nouveau") l.montant = null;
    }) || VISITE;
    programmerDepot();
    dessinerComparaisonEDL();
  });

  $("vue").querySelectorAll("[data-montant]").forEach(inp => inp.onchange = async () => {
    const rang = parseInt(inp.getAttribute("data-montant"), 10);
    const val = inp.value.trim().replace(",", ".");
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.comparaison.lignes[rang].montant = val === "" ? null : Number(val);
    }) || VISITE;
    await recalculerChiffrage();
    programmerDepot();
    dessinerComparaisonEDL();
  });

  $("vue").querySelectorAll("[data-cout]").forEach(inp => inp.onchange = async () => {
    const quoi = inp.getAttribute("data-cout");
    const val = inp.value.trim().replace(",", ".");
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.chiffrage = v.chiffrage || {};
      v.chiffrage[quoi === "nettoyage" ? "cout_nettoyage" : "chomage_locatif"] =
        val === "" ? null : Number(val);
    }) || VISITE;
    await recalculerChiffrage();
    programmerDepot();
    dessinerComparaisonEDL();
  });

  $("btn-refaire").onclick = () => lancerComparaison();
  $("btn-retour").onclick = async () => {
    await deposerMaintenant(VISITE);
    ecranVisiteReprise(VISITE);
  };
}

async function recalculerChiffrage() {
  const t = totaliserComparaison(VISITE.comparaison, VISITE.chiffrage);
  VISITE = await modifierVisite(VISITE.visit_id, v => {
    v.chiffrage = v.chiffrage || {};
    v.chiffrage.total_degats = t.total_degats;
    v.chiffrage.total_tvac = t.total_tvac;
  }) || VISITE;
}

// --- Clôture : identité, lecture, signatures, PDF ------------------------

async function ecranCloture(visite) {
  E.ecran = "cloture";
  VISITE = (await lireVisite(visite.visit_id)) || visite;
  const V = VISITE;
  /* Seules les photos de CETTE visite bloquent sa clôture : une autre
     visite ouverte en parallèle ne doit pas l'empêcher de signer. */
  const attente = await nombreEnAttente(V.visit_id);
  const constats = V.pieces.reduce((n, p) => n + p.constatations.length, 0);
  const piecesVides = V.pieces.filter(p =>
    p.constatations.length === 0 && !V.photos.some(ph => ph.rattachement === p.piece_id));

  titre("Terminer la visite", V.bien.unite_source);

  let html = `<div class="bloc"><h2>Récapitulatif</h2>
    <div class="ligne"><span>Type</span><span class="val">${V.type}</span></div>
    <div class="ligne"><span>Locataire</span><span class="val">${
      echapper(V.bien.dossier_locataire_onedrive)}</span></div>
    <div class="ligne"><span>Photos</span><span class="val">${V.photos.length}</span></div>
    <div class="ligne"><span>Constatations</span><span class="val">${constats}</span></div>
    <div class="ligne"><span>Photos en attente d'envoi</span><span class="val ${
      attente ? "ko" : "ok"}">${attente}</span></div>
    </div>`;

  if (piecesVides.length) {
    html += `<div class="avert"><strong>${piecesVides.length} pièce${
      piecesVides.length > 1 ? "s" : ""} sans photo ni constatation</strong>
      ${piecesVides.map(p => echapper(p.libelle)).join(", ")}</div>`;
  }

  /* Photographies définitivement refusées : elles figureront au document
     comme non transmises. Julien peut encore les reprendre s'il en a le
     temps — rien ne bloque. */
  const echouees = V.photos.filter(p => p.statut_transfert === "echec");
  if (echouees.length) {
    html += `<div class="avert"><strong>${echouees.length} photographie(s) refusée(s)
      par Microsoft</strong>
      ${echouees.map(p => echapper(p.nom_fichier)).join("<br>")}<br><br>
      Elles ne seront pas dans le dossier consultable par le locataire. Le
      procès-verbal le dira expressément, avec leur empreinte. Si tu as le temps,
      reprends-les depuis l'écran de la pièce : retire la photographie et
      refais-la.</div>`;
  }

  const conseils = controlerReleves(V);
  const anomalies = controlerProgression(V);
  if (anomalies.length) {
    html += `<div class="avert"><strong>Index à vérifier</strong>${
      anomalies.map(x => echapper(x)).join("<br>")}<br><br>
      Cela n'empêche pas de clôturer.</div>`;
  }
  if (conseils.length) {
    html += `<div class="avert"><strong>Relevés non renseignés</strong>
      ${conseils.map(m => echapper(m)).join(", ")}.<br>
      Tu peux clôturer malgré tout.</div>`;
  }

  /* La signature n'est plus bloquée par les photographies restées en file.
     Ce qui fait preuve, c'est l'horodatage et l'empreinte de chaque
     photographie, calculés sur l'appareil à la prise de vue et inscrits au
     procès-verbal signé — pas la date de dépôt chez Microsoft. Le document
     porte alors une mention expresse, lue et signée par les deux parties. */
  if (attente > 0) {
    html += `<div class="avert"><strong>${attente} photographie(s) pas encore déposée(s)</strong>
      Elles sont en sécurité sur le téléphone et partiront dès le retour du réseau.<br><br>
      Le procès-verbal portera une mention expresse : leur date, leur heure et leur
      empreinte y figurent, et sont couvertes par les signatures. Le locataire
      les consultera à l'adresse indiquée au document.</div>`;
    html += await blocEnvoi();
  }
  html += `<button id="btn-identites">Passer à la signature</button>`;
  html += `<button class="secondaire" id="btn-retour">Retour</button>`;
  vue(html);

  if ($("btn-identites")) $("btn-identites").onclick = () => ecranIdentites();
  brancherEnvoi(() => ecranCloture(V));
  $("btn-retour").onclick = () => ecranVisiteReprise(V);
}

/* RELECTURE SÛRE. Les écritures en base passent par une file (db.js). Un
   écran ouvert juste après un choix — « oui », civilité, date — relisait
   la base AVANT que l'écriture n'y soit : il travaillait sur l'état
   d'avant. On attend donc que la file soit vide, puis on relit. */
async function relireVisiteApresEcritures(visitId) {
  await _enFile(async () => {});
  return lireVisite(visitId);
}

// --- Identité des preneurs ----------------------------------------------

function ecranIdentites(message, alerte) {
  E.ecran = "identites";
  const V = VISITE;
  let avenantJoint = false, pretJoint = false;
  try { avenantJoint = modeleAvenant(V) !== null; pretJoint = modelePret(V) !== null; }
  catch (e) { return erreurEcran(e.message, () => ecranCloture(VISITE)); }
  titre("Identité des signataires", "Étape 1 sur 3");

  vue(`${message ? `<div class="succes">${echapper(message)}</div>` : ""}${
    alerte ? `<div class="erreur">${echapper(alerte)}</div>` : ""}
    <div class="bloc"><h2>Vérification</h2>
      <p class="note">Demande la carte d'identité et relève le <strong>numéro de la carte</strong>,
      celui inscrit au recto. <strong>Jamais le numéro de Registre national</strong> :
      sa collecte est interdite au bailleur.</p>
      <p class="note">Aucune photographie de carte d'identité n'est prise ni conservée.</p>
    </div>
    ${avenantJoint
      ? `<div class="bloc bail" id="bloc-av-dates"><h2>Avenant au bail — dates du bail</h2>
          <div class="ligne"><span>Début du bail</span>
            <input type="date" id="av-debut" value="${echapper((V.bail || {}).debut || "")}"
                   style="width:auto;text-align:right"></div>
          <div class="ligne"><span>Fin du bail</span>
            <input type="date" id="av-fin" value="${echapper((V.bail || {}).fin || "")}"
                   style="width:auto;text-align:right"></div>
          <p class="note" id="av-note">${echapper(noteEnergie(
            { bail_debut: (V.bail || {}).debut, bail_fin: (V.bail || {}).fin }))}</p>
        </div>`
      : ""}
    ${pretJoint
      ? `<div class="bloc bail" id="bloc-pm-mobilier"><h2>Prêt de meubles — mobilier prêté</h2>
          <textarea id="pm-mobilier" rows="5" style="border:2px solid #c0392b"
            placeholder="Décris le mobilier prêté — micro du clavier disponible">${
            echapper((V.pret || {}).mobilier || "")}</textarea>
          <p class="note" style="color:#c0392b;font-weight:700">Obligatoire : sans description, le document ne peut pas
          être préparé. Les retours à la ligne sont repris tels quels.</p>
        </div>`
      : ""}
    ${(V.parties.preneurs || []).map((x, i) => `<div class="bloc">
      <h2>Preneur ${i + 1}</h2>
      <div class="ligne"><span>Nom</span><span class="val">${echapper(x.nom_complet)}</span></div>
      ${(avenantJoint || pretJoint)
        ? `<div class="ligne"><span>Civilité (avenant, prêt)</span>
             <select data-civilite="${i}" style="width:auto">
               <option value=""${x.civilite ? "" : " selected"}>— choisir —</option>
               ${["MR", "MME"].map(c => `<option value="${c}"${
                 x.civilite === c ? " selected" : ""}>${c}</option>`).join("")}
             </select></div>`
        : ""}
      <div class="bloc-carte">
        <p class="titre-carte">À relever sur la carte</p>
        <div class="ligne"><span>Carte d'identité</span>
          <input class="saisie-carte" inputmode="text" maxlength="30"
            autocapitalize="characters" autocorrect="off" spellcheck="false"
            placeholder="numéro au recto" data-carte="${i}"
            value="${echapper(x.numero_carte_identite || "")}"></div>
        <div class="ligne"><span>Courriel</span>
          <input class="saisie-mail" inputmode="email" data-mail="${i}"
            placeholder="pour l'envoi du document"
            value="${echapper(x.email || "")}"></div>
      </div>
      <div class="interrupteur"><span>Qualité</span><span class="segments">
        ${["Locataire", "Colocataire", "Mandataire"].map(q =>
          `<button class="seg${(x.qualite || "Locataire") === q ? " actif" : ""}"
             data-qualite="${i}:${q}">${q}</button>`).join("")}
      </span></div>
      <div class="interrupteur"><span>Identité vérifiée sur présentation de la carte</span>
        <span class="segments">
          <button class="seg${x.identite_verifiee === true ? " actif" : ""}"
            data-verif-oui="${i}">oui</button>
          <button class="seg${x.identite_verifiee === false ? " actif" : ""}"
            data-verif-non="${i}">non</button>
        </span></div>
    </div>`).join("")}
    ${(V.parties.preneurs || []).length === 0
      ? `<div class="avert"><strong>Aucun preneur enregistré</strong>
         Cette unité était inoccupée dans la liste. Le document sera signé
         par le bailleur seul.</div>` : ""}
    <button id="btn-lecture">Continuer</button>
    <button class="secondaire" id="btn-retour">Retour</button>`);

  const ecrirePreneur = async (i, champ, valeur) => {
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.parties.preneurs[i][champ] = valeur;
    }) || VISITE;
  };

  $("vue").querySelectorAll("[data-carte]").forEach(inp => {
    inp.onchange = async () => {
      const i = parseInt(inp.getAttribute("data-carte"), 10);
      /* Un numéro de Registre national commence par la date de naissance
         et compte onze chiffres : on le refuse explicitement. */
      const chiffres = inp.value.replace(/\D/g, "");
      if (chiffres.length === 11) {
        return ecranIdentites("Ce numéro ressemble à un Registre national — " +
          "utilise le numéro de la CARTE, au recto.");
      }
      await ecrirePreneur(i, "numero_carte_identite", inp.value.trim() || null);
    };
  });
  /* Dates du bail : enregistrées à la sortie du champ, sans redessin — un
     redessin refermerait le sélecteur de date d'iOS. */
  [["av-debut", "debut"], ["av-fin", "fin"]].forEach(([idChamp, cle]) => {
    const e = $(idChamp);
    if (!e) return;
    e.onchange = async () => {
      const n = $("av-note");
      if (n) n.textContent = noteEnergie({ bail_debut: $("av-debut").value || null,
                                           bail_fin: $("av-fin").value || null });
      const valeur = e.value || null;
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        v.bail = v.bail || {};
        v.bail[cle] = valeur;
      }) || VISITE;
    };
  });

  /* Mobilier : enregistré à la sortie du champ, sans redessin. */
  if ($("pm-mobilier")) {
    $("pm-mobilier").onchange = async () => {
      const valeur = $("pm-mobilier").value;
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        if (v.pret) v.pret.mobilier = valeur;
      }) || VISITE;
    };
  }

  /* Civilité : enregistrée au choix, sans redessin — un redessin
     refermerait le menu d'iOS. */
  $("vue").querySelectorAll("[data-civilite]").forEach(sel => {
    sel.onchange = async () => {
      const i = parseInt(sel.getAttribute("data-civilite"), 10);
      await ecrirePreneur(i, "civilite", sel.value || null);
    };
  });
  $("vue").querySelectorAll("[data-mail]").forEach(inp => {
    inp.onchange = async () => {
      const i = parseInt(inp.getAttribute("data-mail"), 10);
      await ecrirePreneur(i, "email", inp.value.trim() || null);
    };
  });
  $("vue").querySelectorAll("[data-qualite]").forEach(b => b.onclick = async () => {
    const [i, q] = b.getAttribute("data-qualite").split(":");
    await ecrirePreneur(parseInt(i, 10), "qualite", q);
    ecranIdentites();
  });

  $("vue").querySelectorAll("[data-verif-oui]").forEach(b => b.onclick = async () => {
    await ecrirePreneur(parseInt(b.getAttribute("data-verif-oui"), 10), "identite_verifiee", true);
    ecranIdentites();
  });
  $("vue").querySelectorAll("[data-verif-non]").forEach(b => b.onclick = async () => {
    await ecrirePreneur(parseInt(b.getAttribute("data-verif-non"), 10), "identite_verifiee", false);
    ecranIdentites();
  });

  $("btn-lecture").onclick = async () => {
    /* Prêt joint : pas de lecture sans mobilier décrit. La valeur du champ
       est relue et enregistrée ici, au cas où le champ n'aurait pas encore
       été quitté. */
    if (pretJoint) {
      const valeur = $("pm-mobilier") ? $("pm-mobilier").value : "";
      if (!valeur.trim()) {
        return ecranIdentites(null, "Le prêt de meubles est joint : décris le mobilier " +
          "prêté avant de passer à la lecture.");
      }
      if (valeur !== ((VISITE.pret || {}).mobilier || "")) {
        VISITE = await modifierVisite(VISITE.visit_id, v => {
          if (v.pret) v.pret.mobilier = valeur;
        }) || VISITE;
      }
    }
    ecranLecture();
  };
  $("btn-retour").onclick = () => ecranCloture(VISITE);
}

// --- Lecture par le locataire -------------------------------------------

async function ecranLecture() {
  E.ecran = "lecture";
  E.luEtApprouve = false;
  E.avenantLu = false;
  E.pretLu = false;
  titre("Lecture du document", "Étape 2 sur 3");
  vue(`<p class="note">Préparation du document…</p>`);

  /* Civilité, dates, courriel saisis à l'instant : le document doit les
     contenir. */
  VISITE = (await relireVisiteApresEcritures(VISITE.visit_id)) || VISITE;

  let doc;
  try { doc = await genererPV(VISITE); }
  catch (e) {
    return erreurEcran("Document impossible à préparer : " + e.message,
                       () => ecranIdentites());
  }
  E.apercu = doc;
  /* genererPV a déjà vérifié les modèles : ceci ne peut plus échouer. */
  const avenantJoint = modeleAvenant(VISITE) !== null;
  const pretJoint = modelePret(VISITE) !== null;

  const url = noterApercu(URL.createObjectURL(doc.output("blob")));
  vue(`<div class="bloc"><h2>À faire lire au locataire</h2>
      <p class="note">Fais défiler le document en entier avec le locataire.
      Il ne pourra plus être modifié après signature.</p>
      <iframe class="apercu" src="${url}"></iframe>
      <p class="note"><a href="${url}" target="_blank">Ouvrir en plein écran</a></p>
    </div>
    <div class="bloc"><h2>Confirmation de lecture</h2>
      <div class="interrupteur"><span>Le locataire déclare avoir lu le document</span>
        <span class="segments">
          <button class="seg" id="lu-oui">oui</button>
        </span></div>
      ${avenantJoint
        ? `<div class="interrupteur"><span>Le locataire déclare avoir pris connaissance
             de l'avenant au bail relatif au calcul des charges</span>
             <span class="segments">
               <button class="seg" id="avenant-lu">oui</button>
             </span></div>`
        : ""}
      ${pretJoint
        ? `<div class="interrupteur"><span>Le locataire déclare avoir pris connaissance
             du prêt de meubles consenti par la S.A. SAMADHI</span>
             <span class="segments">
               <button class="seg" id="pret-lu">oui</button>
             </span></div>`
        : ""}
      <p class="note">La lecture est distincte de la signature. L'écran suivant
      permettra au locataire de faire consigner ses observations et réserves.</p>
    </div>
    <button id="btn-reserves" disabled>Observations et réserves</button>
    <button class="secondaire" id="btn-retour">Retour</button>`);

  /* Les deux confirmations sont distinctes et toutes deux exigées quand
     l'avenant est joint : la lecture du document, puis la prise de
     connaissance de l'avenant. */
  const majSuite = () => {
    $("btn-reserves").disabled = !E.luEtApprouve || (avenantJoint && !E.avenantLu) ||
                                 (pretJoint && !E.pretLu);
  };
  $("lu-oui").onclick = () => {
    E.luEtApprouve = !E.luEtApprouve;
    $("lu-oui").className = "seg" + (E.luEtApprouve ? " actif" : "");
    majSuite();
  };
  if (avenantJoint) {
    $("avenant-lu").onclick = async () => {
      E.avenantLu = !E.avenantLu;
      $("avenant-lu").className = "seg" + (E.avenantLu ? " actif" : "");
      majSuite();
      /* Horodatée dans le fichier de la visite ; retirée si décochée. */
      const quand = E.avenantLu ? new Date().toISOString() : null;
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        if (v.avenant) v.avenant.prise_connaissance_le = quand;
      }) || VISITE;
    };
  }
  if (pretJoint) {
    $("pret-lu").onclick = async () => {
      E.pretLu = !E.pretLu;
      $("pret-lu").className = "seg" + (E.pretLu ? " actif" : "");
      majSuite();
      const quand = E.pretLu ? new Date().toISOString() : null;
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        if (v.pret) v.pret.prise_connaissance_le = quand;
      }) || VISITE;
    };
  }
  /* L'écran des réserves relit la base : il attend d'abord que la
     confirmation de l'avenant y soit écrite. */
  $("btn-reserves").onclick = async () => {
    $("btn-reserves").disabled = true;
    await _enFile(async () => {});
    ecranReserves();
  };
  $("btn-retour").onclick = () => ecranIdentites();   // vue() libère l'aperçu
}

// --- Observations et réserves du preneur ---------------------------------

/* Le caractère contradictoire de l'état des lieux suppose que le preneur
   ait PU faire consigner son désaccord avant de signer. Sans cet écran,
   un état des lieux contesté serait fragile. */
async function ecranReserves(message) {
  E.ecran = "reserves";
  VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
  const V = VISITE;
  const reserves = V.reserves || [];
  const auteurs = [{ nom: "Le preneur", cle: "preneur" }]
    .concat((V.parties.preneurs || []).map(x => ({ nom: x.nom_complet, cle: x.nom_complet })));

  if (!E.reserveAuteur) E.reserveAuteur = auteurs[auteurs.length > 1 ? 1 : 0].nom;
  if (E.reserveTexte === undefined) E.reserveTexte = "";
  if (!E.reservePiece) E.reservePiece = "";

  titre("Observations et réserves", "Avant signature");

  vue(`${message ? `<div class="succes">${echapper(message)}</div>` : ""}
    <div class="bloc"><h2>À lire au locataire</h2>
      <p class="note">« Avant de signer, souhaitez-vous faire consigner des
      observations ou des réserves ? Elles figureront dans le document et
      la signature en tiendra compte. »</p>
      <p class="note">S'il n'en a aucune, le document le mentionnera
      expressément. Cette question doit être posée : elle fonde le caractère
      contradictoire de l'état des lieux.</p>
    </div>

    <div class="bloc"><h2>${reserves.length} réserve${reserves.length > 1 ? "s" : ""} consignée${
        reserves.length > 1 ? "s" : ""}</h2>
      ${reserves.length
        ? reserves.map((r, i) => `<div class="constat">
            <p class="note"><strong>${echapper(r.auteur)}</strong>${
              r.piece ? " — " + echapper(r.piece) : ""}</p>
            <p>${echapper(r.texte)}</p>
            <p class="note"><button class="lien" data-suppr-reserve="${i}">retirer</button></p>
          </div>`).join("")
        : `<p class="note">Aucune réserve. Le document indiquera que le preneur,
           invité à en formuler, a déclaré n'en avoir aucune.</p>`}
    </div>

    <div class="bloc"><h2>Ajouter une réserve</h2>
      <div class="ligne"><span>Auteur</span></div>
      <div class="segments">${auteurs.map(x =>
        `<button class="seg${E.reserveAuteur === x.nom ? " actif" : ""}"
           data-auteur="${echapper(x.nom)}">${echapper(x.nom)}</button>`).join("")}</div>
      <div class="ligne" style="margin-top:9px"><span>Pièce concernée</span>
        <input class="saisie-mail" id="res-piece" placeholder="facultatif"
          value="${echapper(E.reservePiece)}"></div>
      <textarea id="res-texte" rows="3"
        placeholder="Ce que le locataire veut faire consigner, dans ses termes.">${
        echapper(E.reserveTexte)}</textarea>
      <button id="btn-ajouter-reserve">Consigner cette réserve</button>
    </div>

    <div class="avert"><strong>Après la signature, plus aucune réserve
      ne pourra être ajoutée</strong>
      Une observation formulée plus tard exigerait un avenant signé des deux parties.</div>

    <button id="btn-vers-signatures">Passer aux signatures</button>
    <button class="secondaire" id="btn-retour">Retour au document</button>`);

  $("vue").querySelectorAll("[data-auteur]").forEach(b => b.onclick = () => {
    E.reserveAuteur = b.getAttribute("data-auteur");
    E.reserveTexte = $("res-texte").value;
    E.reservePiece = $("res-piece").value;
    ecranReserves();
  });

  $("btn-ajouter-reserve").onclick = async () => {
    const texte = $("res-texte").value.trim();
    if (!texte) return ecranReserves("Écris d'abord la réserve.");
    try {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        v.reserves = v.reserves || [];
        v.reserves.push({
          auteur: E.reserveAuteur,
          piece: $("res-piece").value.trim() || null,
          texte: texte,
          horodatage: new Date().toISOString(),
        });
      }) || VISITE;
    } catch (e) {
      return ecranReserves("Enregistrement impossible : " + e.message);
    }
    E.reserveTexte = ""; E.reservePiece = "";
    programmerDepot();
    ecranReserves("Réserve consignée");
  };

  $("vue").querySelectorAll("[data-suppr-reserve]").forEach(b => b.onclick = async () => {
    const i = parseInt(b.getAttribute("data-suppr-reserve"), 10);
    VISITE = await modifierVisite(VISITE.visit_id, v => { v.reserves.splice(i, 1); }) || VISITE;
    programmerDepot();
    ecranReserves("Réserve retirée");
  });

  $("btn-vers-signatures").onclick = async () => {
    if ((VISITE.reserves || []).length === 0) {
      if (!(await confirmer("Aucune réserve n'a été consignée",
          "Le document indiquera que le preneur, invité à en formuler, a déclaré " +
          "n'en avoir aucune. As-tu bien posé la question ?",
          "Oui, continuer"))) return;
    }
    E.reserveTexte = ""; E.reservePiece = "";
    ecranSignatures();
  };

  $("btn-retour").onclick = () => ecranLecture();
}

// --- Signatures tactiles -------------------------------------------------

function ecranSignatures() {
  E.ecran = "signatures";
  const V = VISITE;
  E.signatures = E.signatures || { bailleur: null, preneurs: [] };
  titre("Signatures", "Étape 3 sur 3");

  const pretJointEcran = (() => { try { return modelePret(V) !== null; } catch (_) { return false; } })();
  const blocs = [{ id: "bailleur",
                   role: "Le bailleur" + (pretJointEcran ? ", et pour la S.A. SAMADHI, prêteur" : ""),
                   nom: V.parties.bailleur_represente_par || V.parties.bailleur }];
  (V.parties.preneurs || []).forEach((x, i) =>
    blocs.push({ id: "preneur" + i, role: "Le preneur", nom: x.nom_complet }));

  const nbReserves = (V.reserves || []).length;
  const avenantJoint = (() => { try { return modeleAvenant(V) !== null; } catch (_) { return false; } })();
  const jointes = mentionsJointes(avenantJoint, pretJointEcran);

  vue(`<div class="bloc"><h2>À lire avant de signer</h2>
      <p class="approuve">LU ET APPROUVÉ</p>
      <p class="note">Chaque signataire confirme avoir participé contradictoirement
      à l'état des lieux, avoir pris connaissance du rapport et des photographies
      qui en font partie${echapper(jointes.connaissance)}, et avoir eu la possibilité de faire consigner ses
      observations et réserves avant sa validation.</p>
      <p class="note">En apposant sa signature, il manifeste sa volonté de valider
      le présent état des lieux${echapper(jointes.approuver)}${nbReserves
        ? ", sous réserve des " + nbReserves + " observation(s) consignée(s)" : ""}.</p>
    </div>
    <div class="bloc"><h2>Signer du doigt</h2>
      <p class="note">Chaque signataire signe dans son cadre.
      Le bouton « effacer » permet de recommencer.</p></div>
    ${blocs.map(b => `<div class="bloc">
      <h2>${b.role} — ${echapper(b.nom)}</h2>
      <canvas class="signature" id="sig-${b.id}"></canvas>
      <button class="mini secondaire" data-effacer="${b.id}">Effacer</button>
      <span class="val gris" id="etat-${b.id}"> </span>
    </div>`).join("")}
    <div class="avert"><strong>Après signature, le document est figé</strong>
      Il sera déposé dans OneDrive et ne pourra plus être modifié.
      Une correction nécessiterait un avenant signé des deux parties.</div>
    <button id="btn-signer" disabled>Signer et déposer le document</button>
    <button class="secondaire" id="btn-retour">Retour</button>`);

  const pretes = blocs.map(b => brancherSignature(b.id)).filter(Boolean).length;
  if (pretes < blocs.length) {
    avert(`<div class="erreur"><strong>Signature indisponible</strong>
      Le dessin tactile n'est pas accessible sur cet appareil. Réessaie après
      avoir rouvert l'application depuis l'écran d'accueil.</div>`);
  }
  majBoutonSigner(blocs);

  $("vue").querySelectorAll("[data-effacer]").forEach(btn => btn.onclick = () => {
    const id = btn.getAttribute("data-effacer");
    const c = $("sig-" + id);
    c.getContext("2d").clearRect(0, 0, c.width, c.height);
    c.dataset.signe = "";
    $("etat-" + id).textContent = " ";
    majBoutonSigner(blocs);
  });

  $("btn-signer").onclick = () => signerEtDeposer(blocs);
  $("btn-retour").onclick = () => ecranLecture();
}

/* La zone de dessin est créée à trois fois la taille affichée : sinon la
   signature apparaît crénelée dans le PDF. */
function brancherSignature(id) {
  const c = $("sig-" + id);
  if (!c) return false;
  const rect = c.getBoundingClientRect();
  const echelle = 3;
  c.width = Math.max(300, Math.round(rect.width)) * echelle;
  c.height = 110 * echelle;
  const ctx = c.getContext("2d");
  if (!ctx) {
    /* Dessin indisponible : mieux vaut le dire que planter en silence. */
    const zone = $("etat-" + id);
    if (zone) { zone.textContent = "signature impossible sur cet appareil"; zone.className = "val ko"; }
    return false;
  }
  ctx.scale(echelle, echelle);
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#101010";

  let dessine = false;
  const point = (ev) => {
    const r = c.getBoundingClientRect();
    const t = (ev.touches && ev.touches[0]) || ev;
    return { x: (t.clientX - r.left), y: (t.clientY - r.top) };
  };
  const debut = (ev) => { ev.preventDefault(); dessine = true;
    const p = point(ev); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
  const trace = (ev) => { if (!dessine) return; ev.preventDefault();
    const p = point(ev); ctx.lineTo(p.x, p.y); ctx.stroke();
    c.dataset.signe = "1"; };
  const fin = () => { dessine = false;
    if (c.dataset.signe) $("etat-" + id).textContent = "signé";
    majBoutonSigner(); };

  c.addEventListener("touchstart", debut, { passive: false });
  c.addEventListener("touchmove", trace, { passive: false });
  c.addEventListener("touchend", fin);
  c.addEventListener("mousedown", debut);
  c.addEventListener("mousemove", trace);
  c.addEventListener("mouseup", fin);
  c.addEventListener("mouseleave", fin);
  return true;
}

function majBoutonSigner(blocs) {
  const b = $("btn-signer");
  if (!b) return;
  const tous = $("vue").querySelectorAll("canvas.signature");
  let signes = 0;
  tous.forEach(c => { if (c.dataset.signe) signes++; });
  b.disabled = signes < tous.length;
  b.textContent = signes < tous.length
    ? `Signer et déposer (${signes} / ${tous.length} signatures)`
    : "Signer et déposer le document";
}

async function signerEtDeposer(blocs) {
  const b = $("btn-signer");
  /* Bouton désactivé AVANT toute attente : un second appui ne doit jamais
     lancer une seconde signature. */
  b.disabled = true; b.textContent = "Vérification…";

  /* Dernier verrou : un avenant joint ne se signe pas sans prise de
     connaissance enregistrée, quel que soit le chemin suivi jusqu'ici.
     Contrôlée EN BASE, une fois les écritures en file terminées. */
  let avenantJoint, pretJoint;
  try { avenantJoint = modeleAvenant(VISITE) !== null; pretJoint = modelePret(VISITE) !== null; }
  catch (e) { return erreurEcran(e.message, () => ecranLecture()); }
  if (avenantJoint || pretJoint) {
    const enBase = await relireVisiteApresEcritures(VISITE.visit_id);
    if (avenantJoint && !(enBase && enBase.avenant && enBase.avenant.prise_connaissance_le)) {
      return erreurEcran("La prise de connaissance de l'avenant au bail n'est pas " +
        "enregistrée. Reviens à la lecture du document et fais-la confirmer.",
        () => ecranLecture());
    }
    if (pretJoint && !(enBase && enBase.pret && String(enBase.pret.mobilier || "").trim())) {
      return erreurEcran("Le mobilier prêté n'est pas décrit. Reviens à l'écran des " +
        "identités et complète la description.", () => ecranIdentites());
    }
    if (pretJoint && !(enBase && enBase.pret && enBase.pret.prise_connaissance_le)) {
      return erreurEcran("La prise de connaissance du prêt de meubles n'est pas " +
        "enregistrée. Reviens à la lecture du document et fais-la confirmer.",
        () => ecranLecture());
    }
  }

  b.textContent = "Fabrication du document…";

  const signatures = { bailleur: null, preneurs: [] };
  blocs.forEach(x => {
    const c = $("sig-" + x.id);
    const image = c.toDataURL("image/png");
    if (x.id === "bailleur") signatures.bailleur = image;
    else signatures.preneurs.push(image);
  });

  try {
    /* Les images de signature ne sont jamais enregistrées : elles vivent
       dans le PDF, qui est l'acte. On les passe au générateur, puis on
       les oublie. */
    const V = Object.assign({}, VISITE, {
      signatures,
      date_signature: new Date().toISOString(),
      statut: "signee",
    });
    const doc = await genererPV(V);
    const donnees = doc.output("arraybuffer");
    const empreinte = await empreinteSha256(donnees);

    b.textContent = "Dépôt dans OneDrive…";
    /* AV : avenant joint ; PM : prêt de meubles joint. Les modèles ont
       déjà été vérifiés par genererPV : ces appels ne peuvent plus échouer. */
    const codesJoints = (modeleAvenant(V) ? "_AV" : "") + (modelePret(V) ? "_PM" : "");
    const nom = `${V.type}${codesJoints}_${V.date_signature.slice(0, 10)}_${
      nettoyerLibelle(V.bien.unite_source)}_${codeCourt(V)}.pdf`;

    /* Le procès-verbal suit la même règle que les photographies : s'il ne
       peut pas être déposé maintenant, il attend dans la file et part au
       bouton « Envoyer ». La signature, elle, ABOUTIT — c'est ce qui a été
       décidé, et sans cela une visite sans réseau ne pouvait pas se
       clôturer alors que le document était fabriqué et l'empreinte
       calculée. */
    let item = null, pvDiffere = false;
    try {
      item = await deposerPdf(V, nom, donnees);
    } catch (e) {
      pvDiffere = true;
      await journaliser("pv_depot_differe", String((e && e.message) || e));
      await mettreDocumentEnFile(VISITE, nom, donnees, "pv", "application/pdf");
    }

    /* Le rapport de comparaison est un document distinct, non signé :
       contester le classement ne doit pas fragiliser le constat. */
    let comparaisonDeposee = null;
    if (V.type === "EDLS" && V.comparaison && (V.comparaison.lignes || []).length) {
      try {
        b.textContent = "Dépôt du rapport de comparaison…";
        const docComp = await genererRapportComparaison(V);
        const donneesComp = docComp.output("arraybuffer");
        const nomComp = `COMPARAISON_${V.date_signature.slice(0, 10)}_${
          nettoyerLibelle(V.bien.unite_source)}_${codeCourt(V)}.pdf`;
        let itemComp = null;
        try {
          itemComp = await deposerPdf(V, nomComp, donneesComp);
        } catch (e) {
          await journaliser("comparaison_depot_differe", String((e && e.message) || e));
          await mettreDocumentEnFile(VISITE, nomComp, donneesComp, "comparaison", "application/pdf");
        }
        comparaisonDeposee = {
          nom: nomComp, id: itemComp ? itemComp.id : null,
          empreinte: await empreinteSha256(donneesComp),
        };
      } catch (e) {
        await journaliser("comparaison_echouee", String(e && e.message));
      }
    }

    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.statut = "signee";
      v.date_signature = V.date_signature;
      v.preuve = v.preuve || {};
      v.preuve.hash_pdf_pv_sha256 = empreinte;
      v.preuve.pv_onedrive_item_id = item ? item.id : null;
      v.preuve.pv_nom_fichier = nom;
      v.preuve.pv_depot_differe = pvDiffere;
      if (comparaisonDeposee) {
        v.preuve.hash_pdf_comparaison_sha256 = comparaisonDeposee.empreinte;
        v.preuve.comparaison_onedrive_item_id = comparaisonDeposee.id;
        v.preuve.comparaison_nom_fichier = comparaisonDeposee.nom;
      }
      v.preuve.horodatage_local = V.date_signature;
      v.preuve.lu_et_approuve = true;
      v.preuve.nb_reserves = (v.reserves || []).length;
      v.preuve.reserves_proposees = true;
      v.preuve.courriel_destinataires =
        (v.parties.preneurs || []).map(x => x.email).filter(Boolean);
    }) || VISITE;

    await deposerMaintenant(VISITE);
    await journaliser("visite_signee",
      { visit_id: VISITE.visit_id, depot: !!item, differe: pvDiffere });

    vue(`<div class="succes">${pvDiffere
        ? "Document signé — dépôt en attente de réseau"
        : "Document signé et déposé"}</div>
      ${pvDiffere ? `<div class="avert"><strong>Le procès-verbal n'est pas encore
        dans OneDrive</strong> Il est signé, son empreinte est calculée, et il est
        conservé sur le téléphone. Appuie sur « Envoyer » dès que le réseau revient :
        il partira avec les photographies. Rien n'est perdu.</div>` : ""}
      <div class="bloc"><h2>${echapper(nom)}</h2>
        <div class="ligne"><span>Empreinte</span><span class="val" style="font-size:11px">${
          empreinte ? echapper(empreinte.slice(0, 32)) + "…" : "—"}</span></div>
        <div class="ligne"><span>Signé le</span><span class="val">${
          new Date(V.date_signature).toLocaleString("fr-BE")}</span></div>
        <div class="ligne"><span>Signatures</span><span class="val">${blocs.length}</span></div>
      </div>
      ${comparaisonDeposee ? `<div class="bloc"><h2>Rapport de comparaison</h2>
        <p class="note">${echapper(comparaisonDeposee.nom)}</p></div>` : ""}
      ${pvDiffere
        ? await blocEnvoi()
        : (finVisiteDisponible()
          ? `<button id="btn-envoi">Rapport Word et courriel au locataire</button>`
          : `<div class="avert"><strong>À faire maintenant</strong>
               Envoie le PDF au locataire depuis OneDrive, le jour même :
               sa réception fait partie de la preuve.</div>`)}
      <button class="secondaire" id="btn-accueil">Retour à l'accueil</button>`);
    /* Tant que le procès-verbal n'est pas déposé, le courriel au locataire
       n'a pas d'objet : le scénario Make ne trouverait rien à joindre. */
    brancherEnvoi(() => ecranAccueil());
    if ($("btn-envoi")) $("btn-envoi").onclick = () => ecranFinVisite(VISITE);
    $("btn-accueil").onclick = () => ecranAccueil();
  } catch (e) {
    vue(`<div class="erreur"><strong>Signature non aboutie</strong>${echapper(e.message)}<br><br>
        Rien n'est perdu : la visite reste ouverte et tu peux recommencer.</div>
      <button class="secondaire" id="btn-retour">Retour</button>`);
    $("btn-retour").onclick = () => ecranSignatures();
    await journaliser("signature_echouee", String(e && e.message));
  }
}

async function deposerPdf(visite, nom, donnees) {
  const d = visite.bien;
  const chemin = d.dossier_cible_drive_id
    ? `/drives/${d.dossier_cible_drive_id}/items/${d.dossier_cible_item_id}:/${
        encodeURIComponent(nom)}:/content`
    : `/me/drive/items/${d.dossier_cible_item_id}:/${encodeURIComponent(nom)}:/content`;
  const res = await appelGraph(chemin, {
    method: "PUT",
    headers: { "Content-Type": "application/pdf" },
    body: donnees,
  });
  if (!res.ok) throw new Error("Dépôt : " + await detailErreur(res));
  return res.json();
}

// --- Écran d'une pièce ---------------------------------------------------

/* AVERTISSEMENT À LA SORTIE D'UNE PIÈCE.

   L'application ne sait pas qu'on quitte physiquement une pièce — mais elle
   sait qu'on en sélectionne une autre, ou qu'on touche « Retour ». C'est le
   seul moment où l'oubli peut encore être réparé sans revenir sur place.

   L'avertissement ne bloque pas : un mur peut être une baie vitrée, une
   armoire encastrée, ou n'avoir rien à constater. Mais il ne doit pas être
   discret non plus — c'est tout son intérêt. */
async function quitterPiece(suite) {
  const oublies = E.piece ? mursOublies(E.piece) : [];
  if (!oublies.length) return suite();

  const piece = (VISITE.pieces || []).find(p => p.piece_id === E.piece);
  const ok = await confirmer(
    oublies.length > 1 ? oublies.length + " murs sans photographie"
                       : "Un mur sans photographie",
    (piece ? piece.libelle + " — " : "") + oublies.join(", ") +
      (oublies.length > 1 ? " n'ont" : " n'a") + " aucune photographie.",
    "Quitter quand même");
  if (ok) suite();
}

/* LE RAPPEL PLEIN ÉCRAN, pour les DEUX PREMIÈRES PIÈCES seulement.

   Un rappel qui revient à chaque pièce devient un geste machinal : on
   touche « J'ai compris » sans lire. Après deux pièces, l'ordre est acquis,
   et la barre des murs le rappelle en permanence.

   Pas de rappel pour les WC : quatre faces dans deux mètres carrés
   n'apprennent rien à personne. */
function rappelMurs(piece, rang, total) {
  return new Promise(resoudre => {
    const fond = document.createElement("div");
    fond.className = "voile";
    fond.innerHTML = `<div class="rappel">
      <p class="rappel-piece">${echapper(piece.libelle)}</p>
      <p class="rappel-rang">${rang}<sup>${rang === 1 ? "re" : "e"}</sup> pièce sur ${total}</p>
      <p class="rappel-ordre">GAUCHE<br>EN FACE<br>DROITE<br>ENTRÉE</p>
      <p class="rappel-regle">Gauche et droite se comptent depuis l'embrasure,
      dos à la porte, en regardant vers l'intérieur de la pièce.</p>
      <p class="rappel-regle"><strong>Et pour chacune : le mur, le sol,
      le plafond.</strong></p>
      <button id="rappel-ok">J'ai compris</button>
    </div>`;
    document.body.appendChild(fond);
    fond.querySelector("#rappel-ok").onclick = () => {
      fond.remove();
      resoudre();
    };
  });
}

/* Faut-il montrer le rappel ? Les deux premières pièces avec murs, et une
   seule fois chacune. */
function rappelNecessaire(piece) {
  if (pieceSansMurs(piece.libelle)) return false;
  E.rappelsVus = E.rappelsVus || [];
  if (E.rappelsVus.includes(piece.piece_id)) return false;
  return E.rappelsVus.length < 2;
}

async function ecranPiece(pieceId) {
  /* Filet : quitter la visée sans passer par son bouton — retour arrière,
     navigation — laisserait la caméra allumée et la boucle d'analyse en
     marche. */
  if (E.visee) arreterVisee();   /* caméra et boucle d'analyse */
  const memePiece = (E.piece === pieceId);
  E.ecran = "piece";
  E.piece = pieceId;

  /* LES BROUILLONS NE SURVIVENT PAS À UN CHANGEMENT DE PIÈCE — mais ils
     doivent survivre à un RETOUR DANS LA MÊME.

     garderVisee revient ici après chaque photographie. Effacer les
     brouillons à ce moment-là perdait le texte des photographies déjà
     comparées : on comparait la troisième, on prenait la quatrième, et la
     comparaison de la troisième disparaissait sans un mot.

     C'est ce qui faisait croire que « Ajouter au constat » ne marchait pas
     pour les comparaisons — défaut trouvé le 30/08/2026. */
  if (!memePiece) {
    E.brouillons = {};
    E.commentaireGeneral = undefined;
    viderGroupe();
  }
  E.etat = undefined; E.proprete = undefined;
  E.indexEdition = null;
  E.photoGardee = null;
  /* E.photosEntree et E.liensEntree survivent au changement de pièce :
     ils valent pour toute la visite, et les relire coûterait un appel
     Graph par image à chaque fois. */
  VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
  const piece = VISITE.pieces.find(p => p.piece_id === pieceId);
  titre(piece.libelle, VISITE.bien.unite_source);
  dessinerPiece();

  /* Le rappel, après le dessin : l'opérateur voit derrière lui l'écran de
     la pièce, ce qui lui dit où il est. */
  if (!memePiece && rappelNecessaire(piece)) {
    E.rappelsVus.push(pieceId);
    const rang = VISITE.pieces.findIndex(p => p.piece_id === pieceId) + 1;
    await rappelMurs(piece, rang, VISITE.pieces.length);
  }
}

/* ---- Description d'un groupe de photographies ---------------------------

   Cocher plusieurs vues, obtenir UN constat d'ensemble, puis le corriger
   autant de fois qu'il le faut avant de le retenir.

   L'état vit dans E, jamais dans le document : l'écran se redessine à
   chaque photographie confirmée par la file, et tout ce qui serait lu
   depuis le DOM se perdrait à ce moment-là. */

function blocGroupe(piece, photos) {
  const coches = (E.groupe || []).filter(id => photos.some(p => p.photo_id === id));
  if (coches.length < 2 && !E.groupeTexte) return "";

  const noms = coches.map(id => {
    const p = photos.find(x => x.photo_id === id);
    const m = String(p.nom_fichier || "").match(/_(\d{3})_/);
    return m ? m[1] : "?";
  });

  if (!E.groupeTexte) {
    /* Avant l'appel : ce que l'expert veut faire regarder. Une phrase dictée
       ici vaut trois corrections ensuite — le modèle ne sait rien du bien. */
    return `<div class="bloc"><h2>${coches.length} photographies cochées</h2>
      <p class="note">Photographies ${noms.join(", ")}${
        coches.length >= GROUPE_MAX_PHOTOS ? " — maximum atteint" : ""}.
      L'IA les regardera ensemble
      et rédigera UN constat, sans répéter ce qui apparaît sur plusieurs vues.</p>
      <textarea id="groupe-avant" rows="2"
        placeholder="Ce qu'il faut regarder (facultatif) — micro du clavier disponible">${
        echapper(E.groupeAvant || "")}</textarea>
      <p class="note">Exemples : « le châssis a été remplacé l'an dernier »,
      « regarde surtout le sol près de la porte », « ignore le mobilier ».</p>
      <button class="decrire" id="btn-groupe">Décrire ces ${coches.length} photos ensemble</button>
      <button class="mini secondaire" id="btn-groupe-vider">Tout décocher</button>
    </div>`;
  }

  /* Après l'appel : le texte, éditable, et les deux voies de correction. */
  const tours = (E.groupeHistorique || []).length;
  return `<div class="bloc"><h2>Constat des photographies ${noms.join(", ")}</h2>
    <textarea id="groupe-texte" rows="7"
      placeholder="Le constat du groupe.">${echapper(E.groupeTexte)}</textarea>
    <p class="note">Relis et corrige directement : le texte final est le tien.</p>

    <textarea id="groupe-instruction" rows="2"
      placeholder="Que faut-il changer ?">${echapper(E.groupeInstruction || "")}</textarea>
    <div class="duo">
      <button class="decrire sobre" id="btn-reformuler">Reformuler</button>
      <button class="decrire" id="btn-revoir">Revoir les photos</button>
    </div>
    ${tours === 0
      ? `<p class="note">Reformuler retravaille le texte. Revoir les photos
         rouvre les images.</p>` : ""}
    ${tours
      ? `<p class="note gris">${tours} correction(s) déjà demandée(s) :
         ${echapper((E.groupeHistorique || []).join(" · "))}</p>` : ""}

    <button id="btn-groupe-ajouter">Ajouter au constat</button>
    <div class="duo">
      <button class="mini secondaire" id="btn-groupe-repartir">Repartir du texte d'origine</button>
      <button class="mini secondaire" id="btn-groupe-abandon">Abandonner ce constat</button>
    </div>
  </div>`;
}

/* ---- Corriger la description d'UNE photographie ------------------------

   Pour un groupe, on dispose de « Reformuler » et « Revoir les photos ».
   Une photographie seule n'avait que le clavier. Le même mécanisme sert
   ici : reformulerTexte accepte une liste, on lui en passe une d'un seul
   élément, et les routes Make existent déjà. */

/* Instructions qui fonctionnent, tirées des essais du 26/08/2026. Le
   modèle obéit quand la demande désigne un objet précis ou donne un
   nombre ; il recopie devant une demande vague. */
var EXEMPLES_CORRECTION = [
  "supprime la phrase sur le sol",
  "trois phrases maximum",
  "développe la description du mur",
  "regroupe les deux dernières phrases",
];

async function ecranCorrigerPhoto(photoId) {
  E.ecran = "corriger";
  const photo = VISITE.photos.find(x => x.photo_id === photoId);
  if (!photo) return dessinerPiece("Photographie introuvable.");
  E.corrige = {
    photo_id: photoId,
    texte: E.corrige && E.corrige.photo_id === photoId
      ? E.corrige.texte
      : (E.brouillons[photoId] !== undefined ? E.brouillons[photoId] : (photo.description || "")),
    instruction: "",
    historique: (E.corrige && E.corrige.photo_id === photoId) ? E.corrige.historique : [],
    origine: (E.corrige && E.corrige.photo_id === photoId) ? E.corrige.origine : null,
  };
  if (!E.corrige.origine) E.corrige.origine = E.corrige.texte;
  const piece = VISITE.pieces.find(p => p.piece_id === E.piece);
  titre("Corriger la description", piece ? piece.libelle : "");
  dessinerCorrection();
}

function dessinerCorrection(message) {
  const C = E.corrige;
  const tours = (C.historique || []).length;
  let html = message ? `<div class="succes">${echapper(message)}</div>` : "";

  html += `<div class="bloc"><h2>Photographie ${numeroDansNom(
      (VISITE.photos.find(x => x.photo_id === C.photo_id) || {}).nom_fichier)}</h2>
    <textarea id="corr-texte" rows="7">${echapper(C.texte)}</textarea>
    <p class="note">Tu peux corriger directement au clavier ou au micro.
    Le texte final est le tien.</p>

    <textarea id="corr-instruction" rows="2"
      placeholder="Que faut-il changer ?">${echapper(C.instruction || "")}</textarea>

    ${tours === 0 ? `<p class="note">Nomme ce qu'il faut changer. « Mieux » ou
      « plus court » ne suffisent pas.</p>
      ${EXEMPLES_CORRECTION.map(x =>
        `<button class="lien" data-exemple="${echapper(x)}">${echapper(x)}</button>`
      ).join(" · ")}` : ""}

    <div class="duo">
      <button class="decrire sobre" id="corr-reformuler">Reformuler</button>
      <button class="decrire" id="corr-revoir">Revoir la photo</button>
    </div>
    ${tours === 0
      ? `<p class="note">Reformuler retravaille le texte. Revoir la photo rouvre
         l'image.</p>` : ""}
    ${tours ? `<p class="note gris">${tours} correction(s) demandée(s) :
      ${echapper((C.historique || []).join(" · "))}</p>` : ""}

    <button id="corr-garder">Garder ce texte</button>
    <div class="duo">
      <button class="mini secondaire" id="corr-origine">Repartir du texte d'origine</button>
      <button class="mini secondaire" id="corr-annuler">Annuler</button>
    </div>
  </div>`;

  vue(html);
  brancherCorrection();
}

function brancherCorrection() {
  const C = E.corrige;
  const t = $("corr-texte");
  if (t) t.oninput = () => { C.texte = t.value; };
  const i = $("corr-instruction");
  if (i) i.oninput = () => { C.instruction = i.value; };

  $("vue").querySelectorAll("[data-exemple]").forEach(b => b.onclick = () => {
    C.instruction = b.getAttribute("data-exemple");
    dessinerCorrection();
  });

  const lancer = async (avecPhoto) => {
    const inst = String(C.instruction || "").trim();
    if (!inst) return dessinerCorrection("Écris d'abord ce qu'il faut changer.");
    if (inst.split(/\s+/).length < 3) {
      return dessinerCorrection("Sois plus précis : nomme ce qu'il faut changer. " +
        "Une demande vague ne change rien au texte.");
    }
    if (!iaDisponible()) return dessinerCorrection("Aucun relais IA enregistré.");
    const photo = VISITE.photos.find(x => x.photo_id === C.photo_id);
    if (avecPhoto && !(await confirmer("Revoir la photographie ?",
        "L'IA rouvre l'image. Cet appel est facturé comme une description complète.",
        "Oui, revoir"))) return;
    const b = $(avecPhoto ? "corr-revoir" : "corr-reformuler");
    b.disabled = true; b.textContent = avecPhoto ? "Relecture…" : "Reformulation…";
    let texte;
    try {
      texte = await reformulerTexte(VISITE, [photo], C.texte, inst,
                                    C.historique || [], avecPhoto);
    } catch (e) {
      return dessinerCorrection("Correction impossible : " + e.message);
    }
    if (/il faut revoir les photographies/i.test(texte)) {
      return dessinerCorrection("L'IA ne peut pas répondre sans revoir l'image. " +
        "Utilise « Revoir la photo ».");
    }
    C.texte = texte;
    C.historique = (C.historique || []).concat([inst]);
    C.instruction = "";
    dessinerCorrection("Texte corrigé — relis-le");
  };
  if ($("corr-reformuler")) $("corr-reformuler").onclick = () => lancer(false);
  if ($("corr-revoir")) $("corr-revoir").onclick = () => lancer(true);

  if ($("corr-origine")) $("corr-origine").onclick = () => {
    C.texte = C.origine; C.historique = []; C.instruction = "";
    dessinerCorrection("Texte d'origine rétabli");
  };

  if ($("corr-garder")) $("corr-garder").onclick = async () => {
    /* ecranPiece REMET LES BROUILLONS À ZÉRO au chargement : il faut donc
       reposer le texte APRÈS son retour, sans quoi la correction est
       perdue au moment même où on la garde. */
    const id = C.photo_id, texte = C.texte;
    E.corrige = null;
    await ecranPiece(E.piece);
    E.brouillons[id] = texte;
    dessinerPiece("Texte corrigé repris — ajoute-le au constat");
  };
  if ($("corr-annuler")) $("corr-annuler").onclick = () => {
    E.corrige = null;
    ecranPiece(E.piece);
  };
}

/* ---- Photographies de l'état des lieux d'entrée -------------------------

   Elles servent de référence à la visée guidée. Les liens de
   téléchargement de Microsoft ne vivent qu'une heure : on garde la LISTE
   pour toute la visite, mais on redemande les liens à chaque ouverture.

   Rien du TEXTE de l'entrée n'est montré ici. Voir une image ne conduit
   pas à recopier des mots ; le constat de sortie se rédige à l'aveugle,
   et les textes ne s'ouvrent qu'à l'écran de comparaison. */
/* ---- Comparaison d'une paire entrée / sortie ----------------------------

   L'IA constate l'écart entre les deux vues. Elle ne classe pas, ne chiffre
   pas, n'impute pas : le texte revient dans le cadre de la photographie,
   et c'est le bailleur qui en tire les conséquences. */
async function comparerAvecEntree(photoId) {
  const photo = (VISITE.photos || []).find(p => p.photo_id === photoId);
  if (!photo) return dessinerPiece("Photographie introuvable.");
  if (!photo.photo_entree_id)
    return dessinerPiece("Cette photographie n'est rattachée à aucune vue d'entrée.");
  if (!iaDisponible()) return dessinerPiece("Aucun relais IA enregistré.");

  if (!(await confirmer("Comparer les deux photographies ?",
      "L'IA reçoit la vue d'entrée et celle de sortie. Cet appel est facturé " +
      "comme une description. Elle constate l'écart : le classement et le " +
      "montant restent à toi.",
      "Oui, comparer"))) return;

  const b = $("vue").querySelector('[data-comparer="' + photoId + '"]');
  if (b) { b.disabled = true; b.textContent = "Comparaison…"; }

  /* La photographie d'entrée vit dans un autre dossier : on demande son
     adresse à Microsoft, comme pour les vignettes. Make la téléchargera. */
  let texte;
  try {
    const ref = (E.photosEntree && E.photosEntree.photos || [])
      .find(p => p.onedrive_item_id === photo.photo_entree_id);
    if (!ref) throw new Error("Vue d'entrée introuvable. Rouvre « Photos de l'entrée ».");
    const urlEntree = await apercuPhotoEntree(ref, true);
    texte = await comparerPhotographies(VISITE, photo, urlEntree);
  } catch (err) {
    return dessinerPiece("Comparaison impossible : " + err.message);
  }

  if (/COMPARAISON IMPOSSIBLE/i.test(texte)) {
    E.brouillons[photoId] = texte;
    return dessinerPiece("L'IA n'a pas pu comparer les deux vues — lis sa raison.");
  }

  E.brouillons[photoId] = texte;
  dessinerPiece("Écart constaté — relis-le avant de l'ajouter au constat");
}

/* Nombre de vignettes par tranche. Un studio d'étudiant peut porter deux
   cents photographies : les charger toutes fige l'écran plusieurs
   dizaines de secondes, pour une liste que personne ne parcourt en
   entier. */
var TRANCHE_VIGNETTES = 50;

/* LES PHOTOGRAPHIES D'ENTRÉE APPARTIENNENT À UNE VISITE.

   Elles sont gardées d'une pièce à l'autre pour ne pas refaire les appels
   à OneDrive. Mais rien ne les jetait au CHANGEMENT DE VISITE : on
   retrouvait les photographies du logement précédent, ce qui est pire
   qu'inutile — on risquait de comparer une sortie aux vues d'un autre
   locataire.

   On les marque donc de l'identifiant de la visite et on les jette dès
   qu'il change. Ce contrôle est fait à l'affichage, donc il couvre tous
   les chemins : reprise, création, retour depuis une autre visite. */
function oublierPhotosEntree() {
  E.photosEntree = null;
  E.liensEntree = {};
  E.triEntree = null;
  E.vignettesAffichees = null;
  E.photosEntreeVisite = null;
}

function verifierPhotosEntree() {
  if (!VISITE) return;
  if (E.photosEntreeVisite && E.photosEntreeVisite !== VISITE.visit_id) {
    E.photosEntree = null;
    E.liensEntree = {};
    E.triEntree = null;
    E.vignettesAffichees = null;
    E.photosEntreeVisite = null;
  }
}

function blocPhotosEntree() {
  verifierPhotosEntree();
  const e = E.photosEntree;
  if (!e) {
    return `<div class="bloc"><h2>État des lieux d'entrée</h2>
      <button class="mini secondaire" id="btn-photos-entree">Photos de l'entrée</button>
      <p class="note">Pour refaire les mêmes cadrages qu'à l'entrée.</p></div>`;
  }
  if (e.statut !== "ok") {
    const raisons = {
      dossier_introuvable: "Dossier EDLE introuvable à côté de celui-ci.",
      aucune: "Aucune photographie trouvée dans le dossier EDLE" +
        (e.sous_dossier ? ", ni dans son sous-dossier Photos" : "") + "." +
        (e.vu ? " Ce dossier contient : " + e.vu : ""),
      erreur: "Lecture impossible : " + (e.message || ""),
      sans_objet: "Sans objet pour un état des lieux d'entrée.",
    };
    return `<div class="bloc"><h2>État des lieux d'entrée</h2>
      <p class="note ko">${echapper(raisons[e.statut] || e.statut)}</p>
      <button class="mini secondaire" id="btn-photos-entree">Réessayer</button></div>`;
  }

  const lot = lotAffiche();
  const visibles = lot.slice(0, E.vignettesAffichees || TRANCHE_VIGNETTES);
  const reste = lot.length - visibles.length;
  /* On compte des VUES D'ENTRÉE reprises, pas des prises de vue : deux
     essais sur la même référence ne font qu'une reprise. Le compteur
     annonçait « 4 déjà reprises » alors qu'il n'y avait que deux vues. */
  const reprises = [...new Set((VISITE.photos || [])
    .map(p => p.photo_entree_id).filter(Boolean))];
  const avecConstat = photosAvecConstat(e.photos, e.edle);

  const piece = VISITE.pieces.find(p => p.piece_id === E.piece);
  const dePiece = photosEntreePourPiece(e.photos, piece && piece.libelle);
  /* Le compte annoncé doit être celui qui s'affichera : le bouton portait
     le total du logement alors que la grille ne montre que la pièce. */
  const avecConstatPiece = avecConstat
    ? avecConstat.filter(p => dePiece.includes(p)) : null;

  return `<div class="bloc"><h2>Photos de l'entrée</h2>
    <div class="trio">
      <button class="seg${E.triEntree === "constat" ? " actif" : ""}"
        id="tri-constat"${avecConstat ? "" : " disabled"}>Avec constat${
        avecConstatPiece ? " — " + avecConstatPiece.length : ""}</button>
      <button class="seg${!E.triEntree || E.triEntree === "piece" ? " actif" : ""}"
        id="tri-piece">Cette pièce — ${dePiece.length}</button>
      <button class="seg${E.triEntree === "toutes" ? " actif" : ""}"
        id="tri-toutes">Toutes — ${e.photos.length}</button>
    </div>
    ${avecConstat ? "" : `<p class="note">L'entrée n'a pas de fichier de
      données : le tri par constat n'est pas possible.</p>`}

    <p class="note">${visibles.length} sur ${lot.length} affichée(s)${
      (() => {
        const n = lot.filter(p => reprises.includes(p.onedrive_item_id)).length;
        return n ? " · " + n + " sur " + lot.length + " déjà reprise(s)" : "";
      })()}</p>

    <div class="vignettes">
      ${visibles.map(p => {
        const prise = reprises.includes(p.onedrive_item_id);
        const lien = E.liensEntree[p.onedrive_item_id];
        return `<figure class="vignette${prise ? " reprise" : ""}"
            data-entree="${echapper(p.onedrive_item_id)}">
          ${lien
            ? `<img src="${echapper(lien)}" alt="" loading="lazy">`
            : `<div class="vignette-vide"></div>`}
          ${legendeVignette(p, prise)}
        </figure>`;
      }).join("")}
    </div>

    ${reste > 0
      ? `<button class="mini secondaire" id="btn-plus-vignettes">${
          Math.min(TRANCHE_VIGNETTES, reste)} suivantes</button>` : ""}
    <p class="note">Touche une photographie pour refaire le même cadrage.</p>
  </div>`;
}

/* Les photographies produites par l'application portent un numéro ; celles
   des anciens états des lieux, prises à l'iPhone et déposées à la main,
   n'ont que l'heure de leur nom de fichier. */
function libelleVignette(p) {
  if (p.numero) return p.numero;
  if (p.horodatage) return p.horodatage.heure;
  return "—";
}

/* LE MUR SOUS LE NUMÉRO, EN TOUTES LETTRES.

   Une lettre — G, F, D, E — ne se lit pas d'un coup d'œil sur une vignette
   de quatre centimètres. Le mot, si.

   Les photographies qui ne portent pas l'information dans leur nom —
   états des lieux faits avant l'application, ou prises au bouton
   « Autre » — reçoivent « autre ». C'est exact : on ne sait pas de quel
   mur il s'agit, et prétendre le contraire tromperait la visée. */
function murVignette(p) {
  const cle = (p && p.mur) || "DIV";
  const m = (typeof MURS !== "undefined" ? MURS : []).find(x => x.cle === cle);
  /* La forme COURTE : la vignette fait une centaine de pixels de large. */
  return (m ? (m.court || m.libelle) : "Autre").toLowerCase();
}

/* La légende est fabriquée ici et NULLE PART AILLEURS : elle est posée à
   deux endroits — au dessin de la grille, et quand un lien arrive et
   remplace le contenu de la vignette. Deux écritures divergeraient. */
function legendeVignette(p, prise) {
  /* Le mur actif est marqué d'un fond vert pâle : le premier groupe de la
     grille se repère alors sans lire chaque mot. La marque suit le bouton
     touché, elle ne dit rien de la photographie elle-même. */
  const actif = (typeof murActifCourant === "function") && p && p.mur &&
    p.mur === murActifCourant();
  return `<figcaption><span class="vig-num">${
    echapper(libelleVignette(p))}${prise ? " ✓" : ""}</span>` +
    `<span class="vig-mur${actif ? " actif" : ""}">${
    echapper(murVignette(p))}</span></figcaption>`;
}

/* Le mur actif de la pièce en cours, ou null quand la notion n'a pas de
   sens — hors d'une pièce, ou dans un WC. Une seule source pour le tri et
   pour la marque : deux lectures divergeraient au premier changement. */
function murActifCourant() {
  if (!E.piece || !VISITE) return null;
  const piece = (VISITE.pieces || []).find(p => p.piece_id === E.piece);
  if (!piece || pieceSansMurs(piece.libelle)) return null;
  return murCourant(E.piece);
}

/* La liste selon le tri choisi. Le tri par constat prime sur le filtre par
   pièce : un constat désigne déjà l'endroit. */
/* TROIS MODES D'AFFICHAGE, et non plus deux.

   « Toutes » appliquait en réalité le filtre par pièce : il n'existait
   aucun moyen de voir l'état des lieux d'entrée en entier, ce qui est
   nécessaire quand une pièce a été mal nommée à l'entrée ou qu'on cherche
   une vue déposée ailleurs.

     constat  — celles qui portent une constatation à l'entrée
     piece    — celles de la pièce en cours (par défaut)
     toutes   — l'état des lieux d'entrée en entier */
function lotAffiche() {
  const e = E.photosEntree;
  if (!e || e.statut !== "ok") return [];

  const piece = VISITE.pieces.find(p => p.piece_id === E.piece);
  const dePiece = photosEntreePourPiece(e.photos, piece && piece.libelle);

  let lot;
  if (E.triEntree === "constat") {
    const avec = photosAvecConstat(e.photos, e.edle);
    if (!avec) lot = e.photos;                /* pas de fichier de données */
    else {
      /* « AVEC CONSTAT » NE SORT PLUS DE LA PIÈCE.
         Il montrait les constatations de tout le logement : dans la
         cuisine, on voyait celles de la chambre. On croise donc les deux
         filtres. Si la pièce n'a aucune photographie portant constat, on
         retombe sur la pièce entière plutôt que sur une grille vide. */
      const croise = avec.filter(p => dePiece.includes(p));
      lot = croise.length ? croise : dePiece;
    }
  } else if (E.triEntree === "toutes") {
    lot = e.photos;
  } else {
    lot = dePiece;
  }

  return trierParMur(lot);
}

/* LES PHOTOGRAPHIES DU MUR CHOISI PASSENT DEVANT.

   Julien touche « Gauche » puis cherche la vue d'entrée du mur gauche :
   elle était noyée au milieu des autres. Elles remontent donc en tête.

   RIEN NE DISPARAÎT : les autres suivent, dans leur ordre d'origine. Un
   filtre ferait perdre une vue mal nommée à l'entrée, et c'est précisément
   celle-là qu'on cherche quand on ne trouve pas. */
function trierParMur(lot) {
  const actif = murActifCourant();
  if (!actif) return lot;
  const devant = [], derriere = [];
  lot.forEach(p => ((p.mur === actif) ? devant : derriere).push(p));
  return devant.concat(derriere);
}

async function ouvrirPhotosEntree() {
  const b = $("btn-photos-entree");
  if (b) { b.disabled = true; b.textContent = "Lecture de OneDrive…"; }
  let e;
  try { e = await chargerPhotosEntree(VISITE); }
  catch (err) { e = { statut: "erreur", message: err.message, photos: [] }; }

  /* Le fichier de données de l'entrée sert au tri par constat. Son absence
     n'empêche rien : le tri est simplement désactivé. */
  if (e.statut === "ok") {
    try {
      const edle = await chargerEtatDesLieuxEntree(VISITE);
      if (edle && edle.statut === "complet") e.edle = edle.edle;
    } catch (_) { /* sans conséquence */ }
  }

  E.photosEntree = e;
  E.photosEntreeVisite = VISITE.visit_id;   /* à qui appartient cette liste */
  E.liensEntree = E.liensEntree || {};
  E.vignettesAffichees = TRANCHE_VIGNETTES;
  E.triEntree = photosAvecConstat(e.photos, e.edle) ? "constat" : "toutes";
  dessinerPiece();
  chargerLiensVisibles();
}

/* Un appel Graph par image, et seulement pour les vignettes AFFICHÉES.
   Chaque lien obtenu remplit sa vignette aussitôt : l'écran se garnit
   sous les yeux au lieu d'attendre la dernière. */
async function chargerLiensVisibles() {
  const e = E.photosEntree;
  if (!e || e.statut !== "ok") return;
  const lot = lotAffiche().slice(0, E.vignettesAffichees || TRANCHE_VIGNETTES);
  for (const p of lot) {
    if (E.liensEntree[p.onedrive_item_id]) continue;
    if (E.ecran !== "piece") return;   // Julien a quitté l'écran
    try {
      /* Aperçu et non fichier d'origine : les anciens états des lieux sont
         en HEIC, que Safari n'affiche pas dans une page. */
      const lien = await apercuPhotoEntree(p, false);
      E.liensEntree[p.onedrive_item_id] = lien;
      const fig = $("vue").querySelector(
        '[data-entree="' + p.onedrive_item_id + '"]');
      /* La coche « déjà reprise » doit survivre à l'arrivée du lien :
         sans elle, la vignette perdait sa marque au chargement. */
      if (fig) {
        const prise = (VISITE.photos || [])
          .some(x => x.photo_entree_id === p.onedrive_item_id);
        fig.innerHTML =
          `<img src="${echapper(lien)}" alt="" loading="lazy">` +
          legendeVignette(p, prise);
      }
    } catch (_) { /* une image illisible n'empêche pas les autres */ }
  }
}

/* ---- Visée guidée -------------------------------------------------------

   Julien touche une photographie d'entrée : la caméra s'ouvre avec cette
   vue en transparence, et un score lui dit à quel point il retrouve le
   cadrage. À 60 %, la photographie peut se prendre seule.

   Deux images cadrées pareil se comparent ; deux images prises au hasard,
   non. C'est tout l'intérêt de ce détour.

   Le noyau de calcul vit dans recalage.js, éprouvé sur le terrain avant
   d'être intégré ici. */

/* RÉGLAGES DE LA VISÉE, ajustables sur place et conservés d'une visite à
   l'autre. Les valeurs par défaut viennent des essais du 28/08/2026 ;
   elles conviennent à la plupart des pièces, mais un local sombre ou une
   surface peu texturée peut demander autre chose. */
var REGLAGES_VISEE_DEFAUT = {
  /* SEUIL RAMENÉ DE 68 À 45 %, valeur du banc au 03/09/2026.

     Le score n'est pas une note de superposition : c'est un taux de
     contours communs. Mesure du 03/09 à 00:26 — les arêtes du meuble
     coïncidaient nettement à l'œil, et le score affichait 35 %. Deux
     causes, toutes deux hors de portée du cadrage : le contenu de la
     pièce a changé, et l'éclairage diffère. Dans une pièce meublée qui a
     vécu, deux vues correctement alignées ne dépassent pas 50 à 60 %.
     Le seuil est calé là-dessus, sur une mesure et non sur une
     intuition. */
  seuil: 45,
  stabilite: 1200,  // ms d'immobilité avant la prise
  /* 0,92 comme au banc : le plafond de résolution ayant sauté, le poids
     se tient désormais par la qualité et non plus en jetant des pixels. */
  qualite: RECALAGE.qualite_jpeg,
};

/* Les réglages conservés portent le numéro de la version qui les a écrits.
   Sans cela, un seuil descendu pendant un essai survivait indéfiniment et
   écrasait les valeurs d'usine des versions suivantes — le seuil restait à
   35 % alors que la nouvelle valeur était 68. */
/* PORTÉ À 3 LE 05/09/2026. Sans cela, le seuil de 68 % et la qualité de
   0,96 conservés dans le stockage de l'iPhone survivraient à la mise à
   jour et écraseraient les valeurs du banc. */
var REGLAGES_VISEE_VERSION = 3;

function reglagesVisee() {
  if (E.reglagesVisee) return E.reglagesVisee;
  let v = null;
  try { v = JSON.parse(localStorage.getItem("edl_reglages_visee") || "null"); }
  catch (_) { /* réglages illisibles : on repart des valeurs d'usine */ }
  if (!v || v.v !== REGLAGES_VISEE_VERSION) v = null;
  E.reglagesVisee = Object.assign({}, REGLAGES_VISEE_DEFAUT, v || {});
  return E.reglagesVisee;
}

function enregistrerReglagesVisee(modif) {
  const r = Object.assign(reglagesVisee(), modif, { v: REGLAGES_VISEE_VERSION });
  try { localStorage.setItem("edl_reglages_visee", JSON.stringify(r)); }
  catch (_) { /* stockage plein ou refusé : les réglages valent pour la session */ }
  return r;
}

async function ecranViseeGuidee(itemEntree) {
  const e = E.photosEntree;
  const ref = e && e.photos.find(p => p.onedrive_item_id === itemEntree);
  if (!ref) return dessinerPiece("Photographie d'entrée introuvable.");

  /* La vignette suffit à choisir, pas à se superposer : on redemande un
     aperçu en grande taille pour la visée. Toujours du JPEG, quel que soit
     le format d'origine — les anciens états des lieux sont en HEIC. */
  let lien, blobRef = null;
  try {
    /* Rapatrié en local : une image d'un autre domaine ne peut pas voir
       ses pixels lus, et l'analyse des contours échouerait.

       Le blob est conservé : createImageBitmap le décode comme le fait le
       banc d'essai, et c'est ce décodeur-là qui donne les bons scores. */
    const a = await apercuBlobEntree(ref, true);
    lien = noterApercu(a.url);
    blobRef = a.blob;
  } catch (err) {
    return dessinerPiece("Aperçu impossible pour cette photographie : " + err.message);
  }

  E.ecran = "visee";
  /* État neuf à chaque photographie : les valeurs de la visée précédente
     n'ont rien à faire ici. */
  E.visee = { ref, lien, blobRef, score: 0, auto: false, camera: null,
              boucle: null, refL: 0, refH: 0, stableDepuis: 0, sousSeuil: 0,
              echelle: RECALAGE.echelle_depart, echelleAuto: true,
              zoomCam: null, cadre: false, contours: false };
  const piece = VISITE.pieces.find(p => p.piece_id === E.piece);
  titre("Refaire le cadrage", piece ? piece.libelle : "");
  dessinerVisee();
}

function dessinerVisee(message) {
  const V = E.visee;
  vue(`
    ${message ? `<div class="succes">${echapper(message)}</div>` : ""}
    <div class="bloc"><h2>Photographie ${echapper(libelleVignette(V.ref))} de l'entrée</h2>
      <div id="scene-visee"${V.refL && V.refH
        ? ` style="aspect-ratio:${V.refL} / ${V.refH}"` : ""}>
        <video id="visee-flux" playsinline muted autoplay></video>
        <img id="visee-calque" src="${echapper(V.lien)}" alt="">
        <canvas id="visee-contours" class="cache"></canvas>
        <div id="visee-cadre"></div>
        <div id="visee-chrono" class="cache">
          <div id="visee-chrono-nb">${RECALAGE.delai_mise_en_place / 1000}</div>
          <div id="visee-chrono-txt">Place-toi</div>
        </div>
        <div id="visee-verdict">Allume la caméra</div>
        <div id="visee-jauge"></div>
        <button id="visee-auto-image" aria-label="Déclenchement automatique">AUTO</button>
        <div id="visee-compte"><span>NE BOUGE PLUS</span><span id="visee-cr">1.2</span></div>
        <div id="visee-flash">PHOTO PRISE</div>
      </div>

      <div id="visee-sous-image" class="cache">
        <div id="visee-modes">
          <button id="visee-btn-cadre" class="mini secondaire">Cadre</button>
          <button id="visee-btn-contours" class="mini secondaire">Contours</button>
        </div>

        <div id="visee-declencheur">
          <button id="visee-obturateur" aria-label="Prendre la photo"></button>
        </div>

        <div class="ligne"><span>Zoom de la CAMÉRA
          <span id="visee-bornes-zoomcam" class="gris"></span></span>
          <span id="visee-val-zoomcam">—</span></div>
        <input type="range" id="visee-zoomcam" class="large" min="50" max="1000"
          step="1" value="100" disabled>

        <div class="ligne"><span>Seuil de déclenchement</span>
          <span id="visee-val-seuil">${reglagesVisee().seuil} %</span></div>
        <input type="range" id="visee-seuil-haut" class="large" min="30" max="95"
          step="1" value="${reglagesVisee().seuil}">

        <div class="ligne"><span>Zoom de la RÉFÉRENCE</span>
          <span id="visee-val-zoom">${RECALAGE.echelle_depart} % (mise en place)</span></div>
        <input type="range" id="visee-zoom" class="large" min="25" max="125"
          step="1" value="${RECALAGE.echelle_depart}">
        <button class="mini secondaire pleine" id="visee-zoom-defaut">Relancer la recherche d'échelle</button>
      </div>

      <button id="visee-allumer">Allumer la caméra</button>

      <div id="visee-reglages" class="cache">
          <div class="ligne"><span>Transparence de la référence</span>
          <span id="visee-val-opacite">35 %</span></div>
        <input type="range" id="visee-opacite" min="0" max="100" value="35">

        <button class="mini secondaire" id="visee-plus">${
          E.viseeReglagesOuverts ? "Masquer les réglages" : "Réglages"}</button>
        ${E.viseeReglagesOuverts ? blocReglagesVisee() : ""}
        <button class="mini secondaire" id="visee-auto">Activer le déclenchement automatique</button>
        <p class="note" id="visee-etat-auto">Automatique arrêté.</p>
        <button id="visee-prendre">Prendre la photo</button>
      </div>

      <p class="note" id="visee-diag"></p>
      <p class="note" id="visee-phase"></p>

    </div>
    <button class="secondaire" id="visee-retour">Retour à la pièce</button>
  `, true);
  brancherVisee();
}

function brancherVisee() {
  const V = E.visee;

  $("visee-retour").onclick = () => { arreterVisee(); ecranPiece(E.piece); };
  $("visee-allumer").onclick = allumerVisee;

  const o = $("visee-opacite");
  if (o) o.oninput = () => {
    $("visee-calque").style.opacity = o.value / 100;
    $("visee-val-opacite").textContent = o.value + " %";
  };
  if ($("visee-calque")) $("visee-calque").style.opacity = 0.35;

  /* Le redessin recrée les éléments : si la caméra tourne déjà, il faut
     lui rendre son affichage et remettre l'écran en mode visée. */
  if (V.camera && $("visee-allumer")) {
    $("visee-allumer").classList.add("cache");
    $("visee-sous-image").classList.remove("cache");
    $("visee-reglages").classList.remove("cache");
    majAutoVisee();
  }

  /* LE REDESSIN NE DOIT PAS INTERROMPRE L'ANALYSE.

     dessinerVisee recrée tous les éléments : la boucle continue de tourner
     mais écrivait dans des éléments détachés, invisibles. D'où un score
     figé après avoir touché « Réglages ». On relance donc la boucle
     proprement. */
  if ($("visee-plus")) $("visee-plus").onclick = () => {
    E.viseeReglagesOuverts = !E.viseeReglagesOuverts;
    if (V.boucle) { clearInterval(V.boucle); V.boucle = null; }
    dessinerVisee();
    if (V.camera) V.boucle = setInterval(analyserVisee, 100);
    /* Le redessin recrée les éléments : on rend son flux à la vidéo sans
       rallumer la caméra, qui tourne toujours. Le format de la scène,
       lui, est reposé par dessinerVisee à partir de V.refL et V.refH. */
    if (V.camera) { $("visee-flux").srcObject = V.camera; $("visee-flux").play(); }
  };

  /* ATTENTION : le gestionnaire lisait « e.target.value » alors que « e »
     EST déjà l'élément — il n'a pas de propriété target. La valeur lue
     était donc invalide et le chiffre affiché ne bougeait pas. */
  const regle = (id, cle, lib, conv) => {
    const champ = $(id);
    const valeur = $(lib);
    if (!champ) return;
    const appliquer = () => {
      const brut = Number(champ.value);
      if (!isFinite(brut)) return;
      const v = conv ? conv(brut) : brut;
      enregistrerReglagesVisee({ [cle]: v });
      if (valeur) valeur.textContent =
        cle === "stabilite" ? (v / 1000).toFixed(1) + " s"
        : cle === "qualite" ? v.toFixed(2).replace(".", ",")
        : v + " %";
      if (cle !== "qualite") majAutoVisee();
    };
    /* input pendant le glissement, change au relâchement : sur iOS, l'un
       des deux manque selon les versions. */
    champ.oninput = appliquer;
    champ.onchange = appliquer;
  };
  regle("visee-stab", "stabilite", "visee-val-stab");
  regle("visee-qualite", "qualite", "visee-val-qualite", (n) => n / 100);

  if ($("visee-defaut")) $("visee-defaut").onclick = () => {
    E.reglagesVisee = null;
    try { localStorage.removeItem("edl_reglages_visee"); } catch (_) {}
    if (V.boucle) { clearInterval(V.boucle); V.boucle = null; }
    dessinerVisee("Réglages revenus aux valeurs d'usine.");
    if (V.camera) V.boucle = setInterval(analyserVisee, 100);
    if (V.camera) { $("visee-flux").srcObject = V.camera; $("visee-flux").play(); }
  };

  if ($("visee-auto")) $("visee-auto").onclick = basculerAuto;
  if ($("visee-auto-image")) $("visee-auto-image").onclick = basculerAuto;
  if ($("visee-obturateur")) $("visee-obturateur").onclick = prendreVisee;

  /* LE ZOOM DE LA RÉFÉRENCE. Il vaut 100 % et n'a pas à bouger : la
     calibration l'a établi. Mais elle porte sur un seul appareil, et rien
     n'exclut un cas où il faudrait corriger — une photographie d'entrée
     prise à l'ultra grand-angle, par exemple. On ne sait jamais. */
  if ($("visee-seuil-haut")) $("visee-seuil-haut").oninput = () => {
    const v = Number($("visee-seuil-haut").value);
    enregistrerReglagesVisee({ seuil: v });
    $("visee-val-seuil").textContent = v + " %";
    majAutoVisee();
  };

  /* Toucher le curseur arrête la recherche : c'est une reprise en main. */
  if ($("visee-zoom")) $("visee-zoom").oninput = () => {
    V.echelleAuto = false;
    V.echelle = Number($("visee-zoom").value);
    $("visee-val-zoom").textContent = V.echelle + " % (à la main)";
    poserEchelleVisee(V.echelle);
  };
  /* Et le bouton rend la recherche automatique. */
  if ($("visee-zoom-defaut")) $("visee-zoom-defaut").onclick = () => {
    V.echelleAuto = true;
    V.echelle = RECALAGE.echelle_depart;
    echelleRetenue = null; echelleFigee = null; echecs = 0;
    $("visee-zoom").value = RECALAGE.echelle_depart;
    $("visee-val-zoom").textContent = RECALAGE.echelle_depart + " % (en recherche)";
    poserEchelleVisee(RECALAGE.echelle_depart);
  };
  if ($("visee-prendre")) $("visee-prendre").onclick = prendreVisee;

  /* ---- CADRE ET CONTOURS -----------------------------------------------

     À 65 % d'échelle, les bords de la référence se devinaient par
     contraste avec le flux, et seulement quand les couleurs s'y
     prêtaient. Le cadre vert les rend certains ; les contours montrent ce
     que la mesure compare réellement. Les deux sont indépendants. */
  const posterCadre = () => {
    if ($("visee-calque")) $("visee-calque").classList.toggle("cadre", !!V.cadre);
    if ($("visee-btn-cadre"))
      $("visee-btn-cadre").className = V.cadre ? "mini" : "mini secondaire";
  };
  const posterContours = () => {
    if ($("visee-contours")) $("visee-contours").classList.toggle("cache", !V.contours);
    if ($("visee-btn-contours"))
      $("visee-btn-contours").className = V.contours ? "mini" : "mini secondaire";
    /* L'image disparaît sous les contours : deux jeux de lignes se lisent
       mieux que deux photographies mêlées. */
    if ($("visee-calque")) $("visee-calque").style.opacity =
      V.contours ? 0 : (Number($("visee-opacite").value) / 100);
    if (V.contours) dessinerContoursVisee();
  };
  if ($("visee-btn-cadre")) $("visee-btn-cadre").onclick = () => {
    V.cadre = !V.cadre; posterCadre();
  };
  if ($("visee-btn-contours")) $("visee-btn-contours").onclick = () => {
    V.contours = !V.contours; posterContours();
  };
  posterCadre(); posterContours();

  /* L'opacité ne s'applique qu'en mode image. */
  if (o) o.oninput = () => {
    $("visee-val-opacite").textContent = o.value + " %";
    if (!V.contours) $("visee-calque").style.opacity = o.value / 100;
  };

  /* ---- ZOOM DE LA CAMÉRA, RÉGLÉ À LA MAIN ------------------------------

     C'est le point d'appui de tout le mécanisme : l'affinage ne cherche
     que dans une bande étroite AUTOUR de cette valeur. L'opérateur cale
     son zoom pendant la mise en place — il sait, lui, ce qu'il regarde. */
  const zc = $("visee-zoomcam");
  if (zc && V.zoomCam) {
    zc.disabled = false;
    zc.min = Math.round(V.zoomCam.min * 100);
    zc.max = Math.round(V.zoomCam.max * 100);
    zc.value = Math.round(zoomCamValeur * 100);
    $("visee-val-zoomcam").textContent = zoomCamValeur.toFixed(2) + " ×";
    /* Les bornes de l'objectif tiennent maintenant à droite du titre. Le
       paragraphe qui les portait a disparu de l'écran : sans la garde
       ci-dessous, $() renverrait null et la TypeError couperait la fonction
       AVANT le branchement de oninput et onchange — le curseur resterait
       muet, sans message d'erreur. L'explication de l'affinage est passée
       au mode d'emploi, section 5 bis. */
    const bornes = $("visee-bornes-zoomcam");
    if (bornes) bornes.textContent = V.zoomCam.min.toFixed(2) + " – " +
      V.zoomCam.max.toFixed(2) + " ×";
    zc.oninput = () => {
      const z = Number(zc.value) / 100;
      $("visee-val-zoomcam").textContent = z.toFixed(2) + " ×";
    };
    /* On ne pose le zoom qu'au relâchement : un applyConstraints par
       millimètre de glissement noierait la piste. */
    zc.onchange = () => { poserZoomBrut(Number(zc.value) / 100); };
  }
}

/* LES CONTOURS DE LA RÉFÉRENCE, TRACÉS PAR-DESSUS LE FLUX.

   Ce sont exactement ceux que la mesure compare : après réduction,
   normalisation, Sobel et seuil. Ils sont calculés à la taille d'analyse
   puis étirés à l'écran — assez pour aligner à l'œil, et sans coût. */
function dessinerContoursVisee() {
  const V = E.visee;
  const cv = $("visee-contours");
  if (!V || !cv || !cv.getContext || !V.contours || !imageRefChargee) return;

  const boite = cv.parentElement.getBoundingClientRect();
  const L = Math.max(64, Math.round(boite.width));
  const H = Math.max(64, Math.round(boite.height));
  if (cv.width !== L || cv.height !== H) { cv.width = L; cv.height = H; }
  const c2 = cv.getContext("2d");
  c2.clearRect(0, 0, L, H);

  const T = TAILLE;
  const tmp = document.createElement("canvas");
  tmp.width = T; tmp.height = T;
  const tc = tmp.getContext("2d", { willReadFrequently: true });
  const src = imageRefChargee;
  tc.drawImage(src, 0, 0, src.naturalWidth || src.width,
    src.naturalHeight || src.height, 0, 0, T, T);
  const g = contoursT(reduireT(tc.getImageData(0, 0, T, T).data, T, T, T), T);

  let mx = 0;
  for (let i = 0; i < g.length; i++) if (g[i] > mx) mx = g[i];
  if (mx <= 0) return;

  /* Blanc opaque sur les arêtes fortes, transparent ailleurs : les lignes
     se détachent sur n'importe quel fond. */
  const img = c2.createImageData(T, T);
  for (let i = 0; i < T * T; i++) {
    const v = g[i] / mx;
    const a = v > 0.18 ? Math.min(255, Math.round(v * 320)) : 0;
    img.data[i * 4] = 255; img.data[i * 4 + 1] = 255;
    img.data[i * 4 + 2] = 255; img.data[i * 4 + 3] = a;
  }
  const inter = document.createElement("canvas");
  inter.width = T; inter.height = T;
  inter.getContext("2d").putImageData(img, 0, 0);

  /* Le calque est mis à l'échelle en cours : les contours doivent l'être
     aussi, au même endroit. */
  const pc = V.echelle || RECALAGE.echelle_depart;
  const l2 = L * pc / 100, h2 = H * pc / 100;
  c2.drawImage(inter, (L - l2) / 2, (H - h2) / 2, l2, h2);
}

/* Les trois réglages qui comptent, dépliables : ils encombreraient
   l'écran de visée s'ils étaient toujours là, mais un local sombre ou une
   surface peu texturée demande parfois de les toucher. */
function blocReglagesVisee() {
  const R = reglagesVisee();
  return `
    <div class="ligne"><span>Immobilité avant la prise</span>
      <span id="visee-val-stab">${(R.stabilite / 1000).toFixed(1)} s</span></div>
    <input type="range" id="visee-stab" min="0" max="3000" step="100" value="${R.stabilite}">

    <div class="ligne"><span>Qualité de l'image</span>
      <span id="visee-val-qualite">${String(R.qualite).replace(".", ",")}</span></div>
    <input type="range" id="visee-qualite" min="80" max="100" step="2" value="${
      Math.round(R.qualite * 100)}">

    <p class="note">Un seuil bas déclenche vite mais cadre moins bien. Une
    immobilité nulle rend les photographies floues. Ces réglages sont
    conservés pour les prochaines visites.</p>
    <button class="mini secondaire" id="visee-defaut">Revenir aux valeurs d'usine</button>`;
}

function basculerAuto() {
  const V = E.visee;
  V.auto = !V.auto; V.stableDepuis = 0; V.sousSeuil = 0;
  $("visee-cadre").classList.remove("pret");
  $("visee-compte").classList.remove("visible");
  majAutoVisee();
}

function majAutoVisee() {
  const V = E.visee;
  const b = $("visee-auto");
  if (!b) return;
  b.textContent = V.auto
    ? "Désactiver le déclenchement automatique"
    : "Activer le déclenchement automatique";
  b.className = V.auto ? "mini" : "mini secondaire";
  /* Les deux commandes suivent le même état : celle de l'image et celle
     du bas de page. */
  const ai = $("visee-auto-image");
  if (ai) { ai.className = V.auto ? "actif" : ""; ai.textContent = V.auto ? "AUTO ●" : "AUTO"; }
  $("visee-etat-auto").textContent = V.auto
    ? "Automatique ACTIF — la photo partira seule après " +
      (reglagesVisee().stabilite / 1000) + " s d'immobilité à " +
      reglagesVisee().seuil + " %."
    : "Automatique arrêté.";
  $("visee-etat-auto").className = V.auto ? "note ok" : "note";
}

async function allumerVisee() {
  const V = E.visee;
  const b = $("visee-allumer");
  b.disabled = true; b.textContent = "Ouverture de la caméra…";

  /* La référence est réduite une fois pour toutes : c'est sur ses contours
     que porteront toutes les comparaisons. */
  try {
    /* LE MÊME DÉCODEUR QUE LE BANC D'ESSAI.

       C'était la seule différence entre les deux : le banc décode avec
       createImageBitmap, l'application décodait avec une balise image. Deux
       décodeurs distincts, deux jeux de pixels, deux amplitudes de
       gradient — d'où des scores exagérés dans l'application alors que le
       banc était juste.

       La documentation signale d'ailleurs que Safari a des bugs de
       conversion d'espace colorimétrique sur cette voie, et que la qualité
       de réduction n'est pas définie par la norme.

       ATTENTION : l'objet rendu n'a QUE width et height, jamais
       naturalWidth. C'est cette erreur qui avait tout cassé le 29/08 —
       toutes les lectures de dimensions acceptent désormais les deux
       noms. */
    const balise = await chargerImage(V.lien);
    let img = balise;
    if (V.blobRef && typeof createImageBitmap === "function") {
      try {
        img = await createImageBitmap(V.blobRef, { imageOrientation: "from-image" });
      } catch (_) { img = balise; }
    }

    V.refL = img.naturalWidth || img.width;
    V.refH = img.naturalHeight || img.height;
    V.decodeur = (img === balise) ? "balise" : "bitmap";
    /* Le format est désormais posé par dessinerVisee, à chaque redessin.
       Ici on ne fait que le rattraper pour l'affichage en cours. */
    const scene = $("scene-visee");
    if (scene) scene.style.aspectRatio = V.refL + " / " + V.refH;

    /* La référence est confiée au noyau de recalage, qui recalculera ses
       contours à chaque échelle essayée. La réserve est vidée : elle
       contiendrait ceux de la photographie précédente. */
    V.image = img;
    V.echelle = RECALAGE.echelle_depart;
    V.echelleAuto = true;
    poserReference(img);
    poserEchelleVisee(RECALAGE.echelle_depart);

    const contoursRefInitial = contoursRef(100, TAILLE);
    const d = densiteContoursT(contoursRefInitial, TAILLE);
    $("visee-diag").textContent = d.part > 0.02
      ? "Référence " + V.refL + "×" + V.refH + " (" + V.decodeur + ") — " +
        (d.part * 100).toFixed(1) + " % de contours."
      : "Surface très unie (" + (d.part * 100).toFixed(1) + " % de contours) : " +
        "le score sera peu fiable, fie-toi à la superposition.";
    $("visee-diag").className = d.part > 0.02 ? "note ok" : "note attention";
  } catch (err) {
    b.disabled = false; b.textContent = "Allumer la caméra";
    return dessinerVisee("Référence illisible : " + err.message);
  }

  try {
    /* PLEINE RÉSOLUTION ET AUCUN ZOOM IMPOSÉ.

       Un zoom de 1,30 forcé à l'allumage resserrait le champ : Safari
       retombait sur 1440×1920 au lieu de 3024×4032, et il fallait ensuite
       agrandir la référence de 25 % pour compenser. C'est ce réglage —
       le mien — qui a fait croire pendant deux jours à un écart d'échelle
       entre l'appareil natif et le navigateur. Il n'y en a pas.

       La mise au point continue, elle, reste indispensable : sans elle
       l'objectif garde la première distance vue et la photographie prise
       après un déplacement sort floue. */
    V.camera = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: "environment" },
               width: { ideal: 4032 }, height: { ideal: 3024 },
               focusMode: { ideal: "continuous" } },
      audio: false,
    });
    $("visee-flux").srcObject = V.camera;
    await $("visee-flux").play();
    $("visee-allumer").classList.add("cache");
    $("visee-sous-image").classList.remove("cache");
    $("visee-reglages").classList.remove("cache");

    /* LE NOYAU PREND LA MAIN SUR LA PISTE.

       ouvrirVisee lit les bornes du zoom, place l'objectif au plus large
       et arme la mise en place. À partir de là, plus rien ne bouge
       pendant quinze secondes : ni le zoom de la caméra, ni celui de la
       référence. L'opérateur se place et cale son zoom à la main. */
    surZoomCamera = (z) => {
      if ($("visee-zoomcam")) $("visee-zoomcam").value = Math.round(z * 100);
      if ($("visee-val-zoomcam"))
        $("visee-val-zoomcam").textContent = z.toFixed(2) + " ×";
    };
    surMessageVisee = (t, c) => {
      const p = $("visee-phase");
      if (!p) return;
      p.textContent = t;
      p.className = "note " + (c === "attention" ? "attention" : "ok");
    };
    V.zoomCam = await ouvrirVisee(V.camera.getVideoTracks()[0]);

    /* Les commandes du bas ne sont branchées qu'une fois les bornes
       connues : sans elles, le curseur de zoom n'aurait pas d'étendue. */
    brancherVisee();
    majAutoVisee();
    surMessageVisee("Mise en place : " +
      (RECALAGE.delai_mise_en_place / 1000) + " s pour te positionner et " +
      "régler le zoom de la caméra à la main. Rien ne bougera avant.", "ok");
    V.boucle = setInterval(analyserVisee, 100);
    await journaliser("visee_ouverte", { entree: V.ref.nom_fichier });
  } catch (err) {
    b.disabled = false; b.textContent = "Allumer la caméra";
    dessinerVisee("Caméra refusée : " + err.name +
      ". Vérifie l'autorisation dans les réglages de Safari.");
  }
}

function chargerImage(url) {
  return new Promise((ok, ko) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = () => ko(new Error("chargement impossible"));
    i.src = url;
  });
}

/* Dix analyses par seconde : assez pour guider un geste, assez peu pour
   laisser respirer l'appareil. Le calcul porte sur du 96 × 96, donc la
   résolution du flux ne le ralentit pas — mesuré sur le terrain. */
/* L'ANALYSE NE DOIT PLUS ÉCHOUER EN SILENCE.

   Une erreur dans cette boucle ne s'affichait nulle part : le score
   restait vide, le déclenchement ne partait jamais, l'écran de contrôle
   n'apparaissait pas — et rien n'indiquait pourquoi. C'est ce qui a rendu
   le défaut du 30/08/2026 introuvable.

   Désormais l'erreur s'affiche dans le bandeau, la boucle s'arrête pour ne
   pas la répéter cent fois, et le message reste lisible. */
function analyserVisee() {
  try { analyserViseeInterne(); }
  catch (err) {
    const V = E.visee;
    if (V && V.boucle) { clearInterval(V.boucle); V.boucle = null; }
    const b = $("visee-verdict");
    if (b) {
      b.textContent = "Analyse interrompue : " + (err && err.message ? err.message : err);
      b.style.background = "rgba(176,58,46,.85)";
    }
  }
}

/* LE CHRONOMÈTRE DE MISE EN PLACE.

   Il s'affiche et se masque au même endroit, à partir du même calcul, et
   c'est la BOUCLE D'ANALYSE qui le rafraîchit — elle tourne dix fois par
   seconde tant que la caméra est allumée, c'est la chose la plus sûre du
   programme. Trois écritures appuyées sur des minuteurs ont échoué avant
   celle-ci, le compte restant bloqué sur 1. */
function rafraichirChronoVisee() {
  const c = $("visee-chrono");
  if (!c) return;
  const reste = resteMisePlace();
  if (reste <= 0) {
    if (!c.classList.contains("cache")) {
      c.classList.add("cache");
      const p = $("visee-phase");
      if (p && !viseeClose) {
        p.textContent = "Mise en place terminée — l'affinage du zoom prend la main.";
        p.className = "note ok";
      }
    }
    return;
  }
  c.classList.remove("cache");
  $("visee-chrono-nb").textContent = reste;
}

function analyserViseeInterne() {
  const V = E.visee;
  if (!V || !V.image) return;

  /* PREMIÈRE INSTRUCTION, AVANT TOUTE SORTIE ANTICIPÉE. Placé plus bas,
     le rafraîchissement cessait dès que l'une des conditions suivantes
     tombait — et la dernière valeur écrite restait affichée. C'est le 1
     figé du 03/09 : le chronomètre n'était pas bloqué, il n'était plus
     rafraîchi. */
  rafraichirChronoVisee();

  const v = $("visee-flux");
  if (!v || !v.videoWidth) return;
  const R = reglagesVisee();

  const f = fenetreVisee(v, V);

  /* RECHERCHE D'ÉCHELLE, validée sur le terrain le 29/08/2026 avec les
     contours dilatés : elle reste stable autour de 100 %, ce qui confirme
     la calibration au lieu de compenser un déplacement.

     Elle se cherche au petit format — un essai y coûte 1,3 ms au lieu de
     22 — puis l'alignement se mesure une seule fois au grand. */
  const pc = chercherEchelle(v, f.dx, f.dy, f.l, f.h,
                             V.echelleAuto !== false, V.echelle);
  const refC = contoursRef(pc, TAILLE);
  const m = refC
    ? chercherT(refC, contoursFluxT(v, f.dx, f.dy, f.l, f.h, pc, TAILLE), TAILLE)
    : { score: 0, dx: 0, dy: 0, e: 1 };

  const p = Math.max(0, Math.round(m.score * 100));
  V.score = p;

  /* L'échelle trouvée gouverne la superposition et le curseur. Elle est
     affichée en permanence : si elle s'éloignait durablement de 100, ce
     serait le signe qu'elle compense un déplacement, et il faudrait
     l'arrêter. */
  if (V.echelleAuto !== false && pc !== V.echelle) {
    V.echelle = pc;
    poserEchelleVisee(pc);
    if (V.contours) dessinerContoursVisee();
    if ($("visee-zoom")) $("visee-zoom").value = Math.round(pc);
    if ($("visee-val-zoom")) $("visee-val-zoom").textContent =
      pc.toFixed(1).replace(".0", "") + " % " +
      (attenteEnCours() ? "(mise en place)"
       : phaseVisee === "camera" ? "(zoom caméra)"
       : m.score >= 0.45 ? "(trouvé)" : "(en recherche)");
  }

  /* L'échelle se fige quand elle est convaincante : la recherche cesse
     alors de flatter le score, qui redevient une mesure de l'alignement
     seul. Elle se libère si l'alignement s'effondre durablement. */
  if (!echelleFigee && m.score >= 0.65) echelleFigee = pc;
  echecs = (m.score < 0.22) ? echecs + 1 : 0;
  if (echelleFigee && echecs >= 40 && !viseeClose) {
    echelleFigee = null; echelleRetenue = null; echecs = 0;
  }

  /* Le zoom de l'objectif se règle ici. Le pilote ne fait rien la plupart
     du temps — c'est voulu : il attend la fin de la mise en place, affine
     une fois sur cinq paliers, puis passe la main. */
  piloterZoomCamera(v, f.dx, f.dy, f.l, f.h);

  /* Le relais vers la référence se fait dans l'affinage, dès que
     l'objectif est calé. Reste le retour en arrière : si l'alignement
     s'effondre durablement, l'opérateur a changé de sujet et il faut lui
     redonner la main sur l'objectif. */
  if (zoomCamAuto && !viseeClose && !attenteEnCours()
      && phaseVisee === "reference" && echecs >= 40) {
    phaseVisee = "camera"; balayageFait = false;
    echelleFigee = null; echelleRetenue = null; echecs = 0;
    demarrerMisePlace();
    if (surMessageVisee)
      surMessageVisee("Superposition perdue — reprends le zoom de la caméra " +
        "à la main.", "attention");
  }

  const bon = p >= R.seuil;
  $("visee-verdict").textContent = p + " % — " + (bon ? "aligné" : conseil(m));
  $("visee-jauge").style.width = p + "%";
  $("visee-jauge").style.background =
    bon ? "#2f7d63" : p > R.seuil * 0.7 ? "#c8891f" : "#c9403a";
  $("visee-cadre").style.borderColor = bon ? "#2f7d63" : "transparent";

  /* STABILITÉ AVANT DÉCLENCHEMENT.

     Partir dès 60 % atteints, c'est photographier PENDANT le mouvement :
     l'appareil n'a pas fini sa mise au point, et l'image sort floue.
     C'était la cause des photographies floues du 28/08/2026.

     On exige donc que l'alignement se maintienne un peu avant de
     déclencher — le temps que le geste s'arrête et que la mise au point
     se fasse. */
  const cacherCompte = () => {
    V.stableDepuis = 0; V.sousSeuil = 0;
    $("visee-cadre").classList.remove("pret");
    $("visee-compte").classList.remove("visible");
  };
  if (!V.auto) { cacherCompte(); return; }

  /* Une chute brève n'annule pas le décompte : le score varie de quelques
     points d'une image à l'autre, et l'exiger au-dessus du seuil à chaque
     instant faisait repartir le compte sans cesse. */
  if (!bon) {
    if (!V.stableDepuis) { cacherCompte(); return; }
    if ((V.sousSeuil = (V.sousSeuil || 0) + 1) > 4) { cacherCompte(); return; }
  } else V.sousSeuil = 0;

  const maintenant = Date.now();
  if (!V.stableDepuis) V.stableDepuis = maintenant;
  const tenu = maintenant - V.stableDepuis;

  if (tenu < R.stabilite) {
    $("visee-cadre").classList.add("pret");
    $("visee-compte").classList.add("visible");
    $("visee-cr").textContent =
      (Math.ceil((R.stabilite - tenu) / 100) / 10).toFixed(1);
    $("visee-verdict").textContent = p + " % — aligné";
    return;
  }

  V.auto = false; V.stableDepuis = 0; V.sousSeuil = 0;
  $("visee-cadre").classList.remove("pret");
  $("visee-compte").classList.remove("visible");
  majAutoVisee();
  prendreVisee();
}

/* MISE À L'ÉCHELLE DE LA SUPERPOSITION.

   À 100 %, elle ne fait rien — les deux images ont le même champ. Elle sert
   au curseur de secours : on n'agrandit jamais qu'une seule des deux, car
   réduire l'une découvrirait du vide autour. Au-dessus de 100, c'est la
   référence ; en dessous, le flux. */
/* C'EST LA RÉFÉRENCE QU'ON MET À L'ÉCHELLE, JAMAIS LE FLUX.

   L'ancienne version agrandissait le flux sous 100 % : à l'échelle de
   départ de 65 %, l'opérateur se serait retrouvé avec un flux grossi de
   moitié pendant les quinze secondes où il est censé se placer, alors
   qu'il lui faut au contraire le champ le plus large possible.

   Le flux est ce que la caméra voit, on n'y touche pas. La référence,
   elle, est portée à la taille où elle correspond : au-dessus de 100 %
   on l'agrandit, en dessous on la réduit. La mesure, elle, est
   inchangée — contoursFluxT continue de rogner le flux en miroir, et la
   géométrie des deux est la même. */
function poserEchelleVisee(pc) {
  const t = Math.max(1, pc);        /* jamais zéro ni négatif */
  const c = $("visee-calque");
  if (c) {
    c.style.width = t + "%";
    c.style.height = t + "%";
    c.style.left = (-(t - 100) / 2) + "%";
    c.style.top = (-(t - 100) / 2) + "%";
  }
  const f = $("visee-flux");
  if (f) {
    f.style.width = "100%";
    f.style.height = "100%";
    f.style.left = "0%";
    f.style.top = "0%";
  }
}

/* Fenêtre centrale du flux, au format de la référence : ce que Julien voit
   à l'écran est exactement ce qu'il capturera. */
function fenetreVisee(v, V) {
  const rapport = (V.refL && V.refH) ? V.refL / V.refH : v.videoWidth / v.videoHeight;
  let l = v.videoWidth, h = Math.round(v.videoWidth / rapport);
  if (h > v.videoHeight) { h = v.videoHeight; l = Math.round(v.videoHeight * rapport); }
  return { l, h, dx: Math.round((v.videoWidth - l) / 2),
           dy: Math.round((v.videoHeight - h) / 2) };
}

/* NON REPRIS : le canevas de travail. Le noyau de recalage tient le sien,
   à deux tailles — une pour chercher l'échelle, une pour mesurer. */

async function prendreVisee() {
  const V = E.visee;
  const v = $("visee-flux");
  if (!v || !v.videoWidth) return;

  const f = fenetreVisee(v, V);

  /* LE FLUX EST PRIS ENTIER — décision du banc, 05/09/2026.

     Le rognage suivait l'échelle de la référence : à 65 %, il coûtait la
     moitié des pixels — 2087×2782 au lieu de 3024×4032 — sur une image
     qui doit documenter un dégât. Le partage est donc net : la RÉFÉRENCE
     est réduite pour la mesure, le FLUX est pris entier.

     Conséquence assumée : la photographie de sortie couvre un champ plus
     large que celle d'entrée. Les deux ne se superposaient déjà pas au
     pixel, et une vue plus large ne perd aucune information alors qu'un
     rognage en perd.

     PLUS DE PLAFOND À 1600 non plus. Il avait un sens quand la prise
     servait de vignette ; il n'en a plus si elle doit documenter un
     dégât. Le poids se tient par la qualité JPEG (0,92), pas en jetant
     des pixels. CONFIG.photo.cote_max_px continue de régir toutes les
     autres photographies de l'application : il n'est pas touché. */
  const pl = f.l, ph = f.h;
  const ox = f.dx, oy = f.dy;

  const fin = document.createElement("canvas");
  fin.width = pl; fin.height = ph;
  fin.getContext("2d").drawImage(v, ox, oy, pl, ph, 0, 0, fin.width, fin.height);

  const blob = await new Promise(ok =>
    fin.toBlob(ok, "image/jpeg", reglagesVisee().qualite));
  if (!blob) {
    dessinerVisee("Capture impossible.");
    if (V.camera) {
      $("visee-flux").srcObject = V.camera; $("visee-flux").play();
      if (V.boucle) clearInterval(V.boucle);
      V.boucle = setInterval(analyserVisee, 100);
    }
    return;
  }

  confirmerVisee(V.score);
  V.prise = { blob, score: V.score,
              largeur: fin.width, hauteur: fin.height,
              url: noterApercu(URL.createObjectURL(blob)) };

  /* La caméra s'éteint : on ne vise plus, on juge. Elle se rallumera si
     Julien veut refaire. fermerVisee arrête en outre toute recherche —
     sans quoi l'affinage repartirait dès que l'appareil s'abaisse et
     parcourrait des paliers qui rendent tous 0 %. */
  fermerVisee();
  if (V.boucle) { clearInterval(V.boucle); V.boucle = null; }
  if (V.camera) { V.camera.getTracks().forEach(t => t.stop()); V.camera = null; }

  dessinerControleVisee();
}

/* Les deux images côte à côte, comme au banc d'essai. C'est ce qui
   manquait : on ne voyait jamais ce qu'on venait de prendre. */
function dessinerControleVisee(message) {
  const V = E.visee;
  const p = V.prise;
  E.ecran = "visee-controle";
  titre("Garder cette photographie ?", "");
  vue(`
    ${message ? `<div class="erreur">${echapper(message)}</div>` : ""}
    <div class="bloc"><h2>Alignement ${p.score} %</h2>
      <div class="cote-a-cote">
        <figure><img src="${echapper(V.lien)}" alt="">
          <figcaption>Entrée — ${echapper(libelleVignette(V.ref))}</figcaption></figure>
        <figure><img src="${echapper(p.url)}" alt="">
          <figcaption>Ce que tu viens de prendre</figcaption></figure>
      </div>
      <div class="ligne"><span>Définition</span>
        <span>${p.largeur} × ${p.hauteur}</span></div>
      <div class="ligne"><span>Poids</span>
        <span>${Math.round(p.blob.size / 1024)} Ko</span></div>

      <button id="visee-garder">Garder cette photographie</button>
      <div class="duo">
        <button class="mini secondaire" id="visee-refaire">Refaire</button>
        <button class="mini secondaire" id="visee-abandon">Abandonner</button>
      </div>
      <p class="note">Tant que tu n'as pas gardé, rien n'est enregistré ni
      envoyé dans OneDrive.</p>
    </div>
  `, true);

  $("visee-garder").onclick = garderVisee;
  $("visee-refaire").onclick = () => {
    /* La caméra a été éteinte à la prise et la boucle arrêtée : allumerVisee
       relance les deux. On s'assure qu'aucune ancienne boucle ne tourne
       encore, sinon deux boucles écriraient dans le même écran. */
    if (E.visee.boucle) { clearInterval(E.visee.boucle); E.visee.boucle = null; }
    E.visee.prise = null;
    E.visee.stableDepuis = 0;
    E.visee.sousSeuil = 0;
    E.ecran = "visee";
    dessinerVisee("Reprends le cadrage.");
    allumerVisee();
  };
  $("visee-abandon").onclick = () => { arreterVisee(); ecranPiece(E.piece); };
}

async function garderVisee() {
  let photoId = null;
  const V = E.visee;
  const p = V.prise;
  const b = $("visee-garder");
  if (b) { b.disabled = true; b.textContent = "Enregistrement…"; }

  try {
    /* La photographie suit le chemin habituel — empreinte, file d'attente,
       sous-dossier Photos. Trois champs de plus la rattachent à sa
       référence et conservent la qualité du cadrage. */
    photoId = await ajouterPhoto(VISITE, E.piece, p.blob, {
      mur: murCourant(E.piece),
      photo_entree_id: V.ref.onedrive_item_id,
      photo_entree_nom: V.ref.nom_fichier,
      score_alignement: p.score,
    }, true);   /* déjà compressée par le canevas */
  } catch (err) {
    return dessinerControleVisee("Enregistrement impossible : " + err.message);
  }

  await journaliser("visee_photo_gardee",
    { entree: V.ref.nom_fichier, score: p.score });

  /* ON REVIENT SUR LA PHOTOGRAPHIE QU'ON VIENT DE PRENDRE.

     L'écran remontait en haut de la pièce : l'opérateur se retrouvait
     devant la PREMIÈRE photographie, la décrivait, et la comparaison
     faite sur la troisième restait sans constat. Défaut signalé le
     30/08/2026 — il ne se voyait pas, puisque tout paraissait fonctionner.

     Elle est donc signalée par un liseré et l'écran défile jusqu'à elle.
     Le liseré disparaît dès que la constatation est faite : il dit ce
     qu'il RESTE à faire, pas ce qui a été fait. */
  const gardee = photoId;
  arreterVisee();
  await ecranPiece(E.piece);
  E.photoGardee = gardee;
  dessinerPiece("Photographie reprise à " + p.score + " % d'alignement");
}

/* iOS COUPE LA CAMÉRA dès que la page passe en arrière-plan — une
   notification, un appel suffisent. Sans ce contrôle, on revient sur un
   écran figé qui ne mesure plus rien, sans qu'aucun message ne le dise.

   Ce bloc avait disparu lors de la réécriture de la prise de vue : le
   cinquième contrôle du 28/08/2026 l'a rattrapé. */
document.addEventListener("visibilitychange", () => {
  const V = E.visee;
  if (!V || !V.camera || document.hidden) return;
  const piste = V.camera.getVideoTracks()[0];
  if (piste && piste.readyState === "live") return;

  arreterVisee();
  if (E.ecran === "visee") {
    ecranPiece(E.piece).then(() => dessinerPiece(
      "La caméra a été coupée par iOS. Touche à nouveau la photographie " +
      "pour reprendre la visée."));
  }
});

var _minuterieVisee = null;
function confirmerVisee(score) {
  const f = $("visee-flash");
  if (!f) return;
  f.textContent = "PHOTO PRISE\n" + score + " %";
  f.classList.add("visible");
  if (navigator.vibrate) { try { navigator.vibrate(60); } catch (_) {} }
  if (_minuterieVisee) clearTimeout(_minuterieVisee);
  _minuterieVisee = setTimeout(() => f.classList.remove("visible"), 1400);
}

function arreterVisee() {
  const V = E.visee;
  if (!V) return;
  if (V.boucle) clearInterval(V.boucle);
  if (V.camera) V.camera.getTracks().forEach(t => t.stop());
  /* Le noyau garde une référence à la piste et deux rappels vers des
     éléments qui n'existeront plus : on les lâche ici, sinon le pilote de
     zoom écrirait dans un écran détaché. */
  fermerVisee();
  surZoomCamera = null;
  surMessageVisee = null;
  E.visee = null;
}

function numeroDansNom(nom) {
  const m = String(nom || "").match(/_(\d{3})_/);
  return m ? m[1] : "?";
}

/* Libellé et couleur d'un bouton « cocher », sans toucher au reste. */
function majBoutonCocher(bouton, coche) {
  if (!bouton) return;
  bouton.textContent = coche ? "cochée" : "cocher";
  bouton.className = "seg" + (coche ? " actif" : "");
}

/* Remplace le SEUL bloc de groupe, et rebranche ce qu'il contient.
   La hauteur de la page change — le bloc apparaît ou disparaît — mais le
   contenu au-dessus n'est pas remplacé, donc rien n'est repositionné. */
function rafraichirZoneGroupe(piece, photos) {
  const zone = $("zone-groupe");
  if (!zone) return dessinerPiece();
  const etaitVide = zone.innerHTML.trim() === "";
  zone.innerHTML = blocGroupe(piece, photos);
  brancherZoneGroupe(piece, photos);
  /* LE BLOC VIENT D'APPARAÎTRE — deuxième photographie cochée. Il est en bas
     de l'écran, sous la dernière photographie : sans ce défilement, on ne
     saurait pas qu'il est là. UNE SEULE FOIS, à l'apparition : redescendre à
     chaque nouvelle coche ferait sauter l'écran pendant qu'on parcourt la
     liste. Même procédé que pour la photographie qu'on vient de garder. */
  if (etaitVide && zone.innerHTML.trim() !== "") {
    requestAnimationFrame(() => {
      const z = $("zone-groupe");
      if (z && z.scrollIntoView) z.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }
}

/* Message passager, affiché sans reconstruire l'écran. */
function messageBref(texte) {
  const zone = $("zone-groupe");
  if (!zone || !zone.parentNode) return;
  const avis = document.createElement("div");
  avis.className = "avert";
  avis.textContent = texte;
  zone.parentNode.insertBefore(avis, zone);
  setTimeout(() => { if (avis.parentNode) avis.parentNode.removeChild(avis); }, 4000);
}

function viderGroupe() {
  E.groupe = []; E.groupeTexte = null; E.groupeAvant = "";
  E.groupeInstruction = ""; E.groupeHistorique = []; E.groupeOrigine = null;
}

/* Mémorise ce qui est tapé avant tout redessin : sans cela, une photographie
   confirmée par la file efface la saisie en cours. */
function memoriserGroupe() {
  const a = $("groupe-avant"); if (a) E.groupeAvant = a.value;
  const t = $("groupe-texte"); if (t) E.groupeTexte = t.value;
  const i = $("groupe-instruction"); if (i) E.groupeInstruction = i.value;
}

function brancherGroupe(piece, photos) {
  if ($("btn-photos-entree")) $("btn-photos-entree").onclick = ouvrirPhotosEntree;

  if ($("tri-constat")) $("tri-constat").onclick = () => {
    E.triEntree = "constat"; E.vignettesAffichees = TRANCHE_VIGNETTES;
    dessinerPiece(); chargerLiensVisibles();
  };
  if ($("tri-piece")) $("tri-piece").onclick = () => {
    E.triEntree = "piece"; E.vignettesAffichees = TRANCHE_VIGNETTES;
    dessinerPiece(); chargerLiensVisibles();
  };
  if ($("tri-toutes")) $("tri-toutes").onclick = () => {
    E.triEntree = "toutes"; E.vignettesAffichees = TRANCHE_VIGNETTES;
    dessinerPiece(); chargerLiensVisibles();
  };
  $("vue").querySelectorAll("[data-entree]").forEach(f => f.onclick = () => {
    ecranViseeGuidee(f.getAttribute("data-entree"));
  });

  if ($("btn-plus-vignettes")) $("btn-plus-vignettes").onclick = () => {
    E.vignettesAffichees = (E.vignettesAffichees || TRANCHE_VIGNETTES) + TRANCHE_VIGNETTES;
    dessinerPiece(); chargerLiensVisibles();
  };

  $("vue").querySelectorAll("[data-comparer]").forEach(b => b.onclick = () => {
    memoriserGroupe();
    comparerAvecEntree(b.getAttribute("data-comparer"));
  });

  $("vue").querySelectorAll("[data-corriger]").forEach(b => b.onclick = () => {
    memoriserGroupe();
    ecranCorrigerPhoto(b.getAttribute("data-corriger"));
  });

  /* COCHER NE RECONSTRUIT PLUS L'ÉCRAN.

     Redessiner toute la pièce remplaçait le contenu de la page. Safari
     ramenait alors le défilement en haut, et l'on se retrouvait devant la
     première photographie au lieu de celle qu'on venait de cocher. Trois
     tentatives de rétablissement de la position ont échoué : la page
     défile sur le body, dont la hauteur s'effondre le temps de l'échange.

     On ne touche donc plus qu'à ce qui change : le libellé du bouton et le
     bloc de groupe. Aucun remplacement global, donc aucune position à
     rétablir. Le problème disparaît par construction. */
  $("vue").querySelectorAll("[data-grouper]").forEach(b => b.onclick = () => {
    memoriserGroupe();
    const id = b.getAttribute("data-grouper");
    E.groupe = E.groupe || [];
    const i = E.groupe.indexOf(id);
    if (i >= 0) E.groupe.splice(i, 1);
    else if (E.groupe.length >= GROUPE_MAX_PHOTOS) {
      /* Au-delà de dix, la requête approche la limite de 20 Mo de Gemini.
         Message affiché sans redessin, pour ne pas faire sauter l'écran. */
      return messageBref("Dix photographies au maximum par groupe. " +
        "Décoches-en une, ou fais un second groupe.");
    }
    else E.groupe.push(id);
    /* Décocher pendant qu'un constat est ouvert changerait le groupe auquel
       il se rattache : on repart alors de zéro. */
    if (E.groupeTexte) { E.groupeTexte = null; E.groupeHistorique = []; }

    majBoutonCocher(b, E.groupe.includes(id));
    rafraichirZoneGroupe(piece, photos);
  });

  brancherZoneGroupe(piece, photos);
}

/* Branche ce qui vit DANS le bloc de groupe. Rappelée à chaque
   rafraîchissement de la zone, sans toucher au reste de l'écran. */
function brancherZoneGroupe(piece, photos) {
  const cochees = () => (E.groupe || [])
    .map(id => photos.find(p => p.photo_id === id)).filter(Boolean);

  const ga = $("groupe-avant");
  if (ga) ga.oninput = () => { E.groupeAvant = ga.value; };
  const gt = $("groupe-texte");
  if (gt) gt.oninput = () => { E.groupeTexte = gt.value; };
  const gi = $("groupe-instruction");
  if (gi) gi.oninput = () => { E.groupeInstruction = gi.value; };

  if ($("btn-groupe-vider")) $("btn-groupe-vider").onclick = () => {
    viderGroupe();
    /* Remettre tous les boutons à « cocher » sans reconstruire l'écran. */
    $("vue").querySelectorAll("[data-grouper]").forEach(b => majBoutonCocher(b, false));
    rafraichirZoneGroupe(piece, photos);
  };
  /* Sortie de secours quand les corrections successives se sont enlisées :
     on revient au texte que l'IA avait produit et on efface l'historique,
     sans repayer une description complète. */
  if ($("btn-groupe-repartir")) $("btn-groupe-repartir").onclick = () => {
    if (!E.groupeOrigine) return dessinerPiece("Aucun texte d'origine conservé.");
    E.groupeTexte = E.groupeOrigine;
    E.groupeHistorique = [];
    E.groupeInstruction = "";
    dessinerPiece("Texte d'origine rétabli — les corrections précédentes sont oubliées");
  };

  if ($("btn-groupe-abandon")) $("btn-groupe-abandon").onclick = () => {
    E.groupeTexte = null; E.groupeInstruction = ""; E.groupeHistorique = [];
    dessinerPiece();
  };

  if ($("btn-groupe")) $("btn-groupe").onclick = async () => {
    memoriserGroupe();
    const lot = cochees();
    if (lot.length < 2) return dessinerPiece("Coche au moins deux photographies.");
    if (!iaDisponible()) return dessinerPiece("Aucun relais IA enregistré — va dans " +
      "Accueil → Description par IA pour coller l'adresse Make.");
    if (!(await confirmer("Décrire ces " + lot.length + " photographies ensemble ?",
        "Cet appel est facturé — un appel Gemini portant " + lot.length +
        " images. L'IA rédigera un seul constat pour l'ensemble.",
        "Oui, décrire"))) return;
    const b = $("btn-groupe");
    b.disabled = true; b.textContent = "Lecture des " + lot.length + " photos…";
    try {
      E.groupeTexte = await decrireGroupe(VISITE, lot, E.groupeAvant);
      E.groupeOrigine = E.groupeTexte;
      E.groupeHistorique = [];
      E.groupeInstruction = "";
    } catch (e) {
      return dessinerPiece("Description impossible : " + e.message);
    }
    dessinerPiece("Constat proposé — relis-le, corrige, puis « Ajouter au constat »");
  };

  const reformuler = async (avecPhotos) => {
    memoriserGroupe();
    const lot = cochees();
    const instruction = String(E.groupeInstruction || "").trim();
    if (!instruction) return dessinerPiece("Écris d'abord ce qu'il faut changer.");
    // « Tout », « mieux », « non » : le modèle n'a rien à appliquer et recopie.
    if (instruction.split(/\s+/).length < 3) {
      return dessinerPiece("Sois plus précis : « supprime la phrase sur le sol », " +
        "« trois phrases maximum », « ne parle pas des cadres ». " +
        "Une demande vague ne change rien au texte.");
    }
    if (avecPhotos && !(await confirmer("Revoir les photographies ?",
        "L'IA rouvre les " + lot.length + " images. Cet appel est facturé comme " +
        "une description complète.", "Oui, revoir"))) return;
    const b = $(avecPhotos ? "btn-revoir" : "btn-reformuler");
    b.disabled = true; b.textContent = avecPhotos ? "Relecture…" : "Reformulation…";
    let texte;
    try {
      texte = await reformulerTexte(VISITE, lot, E.groupeTexte, instruction,
                                    E.groupeHistorique || [], avecPhotos);
    } catch (e) {
      return dessinerPiece("Reformulation impossible : " + e.message);
    }
    /* Le modèle a le droit de dire qu'il ne peut pas répondre sans revoir
       les images : on le relaie au lieu de faire passer sa réponse pour un
       constat. */
    if (/il faut revoir les photographies/i.test(texte)) {
      return dessinerPiece("L'IA ne peut pas répondre sans revoir les images. " +
        "Utilise « Revoir les photos ».");
    }
    E.groupeTexte = texte;
    E.groupeHistorique = (E.groupeHistorique || []).concat([instruction]);
    E.groupeInstruction = "";
    dessinerPiece("Texte corrigé — relis-le");
  };
  if ($("btn-reformuler")) $("btn-reformuler").onclick = () => reformuler(false);
  if ($("btn-revoir")) $("btn-revoir").onclick = () => reformuler(true);

  if ($("btn-groupe-ajouter")) $("btn-groupe-ajouter").onclick = async () => {
    memoriserGroupe();
    const lot = cochees();
    const texte = String(E.groupeTexte || "").trim();
    if (!texte) return dessinerPiece("Le constat est vide.");
    try {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        const pc = v.pieces.find(x => x.piece_id === E.piece);
        pc.constatations.push({
          texte: texte,
          /* La LISTE des photographies, et non une seule : c'est ce qui
             relie le constat à l'annexe du procès-verbal. */
          photo_ids: lot.map(p => p.photo_id),
          photo_noms: lot.map(p => p.nom_fichier),
          photo_id: null, photo_nom: null,
          source: "ia_groupe_validee",
          instruction_avant: String(E.groupeAvant || "").trim() || null,
          instructions_correction: (E.groupeHistorique || []).slice(),
          horodatage: new Date().toISOString(),
        });
      }) || VISITE;
    } catch (e) {
      return dessinerPiece("Enregistrement impossible : " + e.message);
    }
    viderGroupe();
    programmerDepot();
    dessinerPiece("Constat de groupe enregistré");
  };
}

/* Amène la photographie signalée sous les yeux. Un défilement immédiat
   arriverait avant que le navigateur n'ait posé la mise en page. */
function allerAPhotoGardee() {
  if (!E.photoGardee) return;
  requestAnimationFrame(() => {
    const el = $("photo-a-traiter");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

/* ---- L'APERÇU DE LA PHOTOGRAPHIE PRISE --------------------------------

   Jusqu'en 2.34.19, l'écran d'une pièce n'affichait JAMAIS l'image. Le
   nom du fichier, l'état du transfert, le champ de description — mais pas
   la photographie. On prenait vingt clichés d'affilée sans jamais voir ce
   qu'on avait pris, et un cliché flou ou cadré à côté ne se découvrait
   qu'au procès-verbal, la visite terminée, le logement rendu.

   L'aperçu s'affiche donc dès la prise, et il RESTE : seule la croix
   l'efface. Demande de Jean-Marc, 02/10/2026.

   QUATRE DÉCISIONS, chacune imposée par une contrainte vérifiée.

   1. C'EST LE FICHIER D'ORIGINE QUI EST MONTRÉ, pas la version réduite
      qui sera déposée. ajouterPhoto ne rend pas cette dernière : il
      faudrait la relire dans la file d'attente, d'où l'envoi peut l'avoir
      déjà retirée. L'aperçu serait alors vide de façon imprévisible, au
      gré du réseau — le pire des défauts, celui qui ne se reproduit pas.
      Le fichier d'origine, lui, est toujours là, et ce qu'on juge — le
      cadrage, le flou — se juge aussi bien sur l'un que sur l'autre.

   2. L'APERÇU GÈRE SON PROPRE URL D'OBJET, hors du mécanisme à deux
      générations de libererApercus(). Celui-ci révoque au DEUXIÈME
      redessin, ce qui convient à une image posée dans #vue, dont la vie
      est celle d'un écran. Or prevenirEcran() redessine la pièce à chaque
      photographie confirmée par Microsoft : deux confirmations pendant
      que l'aperçu est ouvert suffiraient à vider l'image.

   3. « REFAIRE » N'OUVRE PAS L'APPAREIL LUI-MÊME. Il retire la
      photographie, puis ramène l'écran de la pièce avec un mot : c'est
      l'opérateur qui reprend le cliché, d'un second appui.

      La première écriture de cette version faisait l'inverse — un seul
      appui, l'appareil s'ouvrait et le retrait partait en tâche de fond.
      Elle a été jetée avant toute livraison, pour une raison qui ne se
      voit qu'en relisant : l'écran de la pièce n'était alors PAS
      redessiné, puisqu'on ne pouvait pas attendre le retrait sans perdre
      le geste. Il aurait donc continué d'afficher une photographie qui
      n'existe plus, et l'opérateur qui referme l'appareil sans
      photographier — un appel suffit — aurait trouvé une carte fantôme,
      dont « Décrire » porterait sur un identifiant disparu.

      Ouvrir l'appareil depuis le code imposait cet ordre. WebKit n'ouvre
      un sélecteur de fichier que « as a direct result of a user action »,
      et cette activation expire pendant les attentes, d'une durée que la
      spécification laisse délibérément non observable :
      https://webkit.org/blog/13862/the-user-activation-api/
      Avec un seul await avant l'ouverture, plus rien ne garantit que
      l'appareil s'ouvre — et le jour où il ne s'ouvrirait pas, ce serait
      sans message, sur l'iPhone seulement, donc hors de portée de tout
      banc tournant sur un ordinateur. Rien n'a été observé de tel : c'est
      la documentation de WebKit qui l'annonce, et cela suffit à ne pas en
      dépendre.

      Le second appui coûte un geste, sur les rares clichés à refaire. Il
      rend en échange un retrait attendu, un écran juste, et plus aucune
      dépendance à une règle que le code ne peut pas vérifier lui-même.

   4. UN ÉCHEC DE RETRAIT S'ÉCRIT LÀ OÙ IL SERA VU. Cette décision n'a
      rien à voir avec la précédente : il ne s'agit pas d'ordre, mais de
      ce qui est visible. avert() écrit dans #avertissement, qui se trouve
      dans le flux de la page — donc SOUS le voile, dont le z-index est
      50. Le message y serait invisible tant que l'aperçu est ouvert, et
      l'opérateur verrait un bouton qui ne fait rien. Tant que l'aperçu
      est ouvert, le message s'écrit donc dedans, là où ses yeux sont
      déjà.

      MAIS L'APERÇU PEUT AVOIR ÉTÉ REFERMÉ. La croix reste utilisable
      pendant le retrait, et doit le rester : un écran dont on ne peut pas
      sortir, en cave, en pleine visite, serait pire que tout. Si elle est
      touchée avant que le retrait n'échoue, écrire dans l'aperçu revient
      à écrire dans un élément détaché du document — le message n'est
      jamais vu, et la photographie reste au procès-verbal sans un mot.
      C'est pourquoi la destination se décide à l'instant de l'échec, sur
      fond.isConnected, et non à l'écriture du code.

   L'APERÇU NE PORTE AUCUN AVERTISSEMENT SUR ONEDRIVE. La 2.34.20 en avait
   un, conditionné au statut du transfert, et il se taisait au moment où il
   aurait dû parler : l'envoi part avant que l'aperçu s'ouvre, et le statut
   lu vaut encore « en_attente » quand le fichier est déjà en route. Le
   rendre inconditionnel donnait un paragraphe à lire sous chaque
   photographie, pour une information qui ne change pas le geste — ratée,
   on la refait quand même. Elle est au mode d'emploi, section 4.

   L'aperçu ne vaut QUE pour la prise en pièce. L'écran des relevés a son
   propre chemin, qui remplace déjà la photographie du compteur et dont le
   bouton dit déjà « Reprendre la photo ». La visée comparée a son propre
   écran de contrôle — dessinerControleVisee — et l'aperçu y ferait
   doublon. */
function apercuPhoto(photo, fichier) {
  if (!photo || !fichier) return;
  let url = null;
  try { url = URL.createObjectURL(fichier); } catch (_) { return; }

  const m = (typeof MURS !== "undefined")
    ? MURS.find(x => x.cle === (photo.mur || "DIV")) : null;

  const fond = document.createElement("div");
  fond.className = "voile";
  fond.innerHTML = `<div class="apercu">
    <button class="croix" id="apercu-fermer" aria-label="Fermer l'aperçu">×</button>
    <img src="${echapper(url)}" alt="La photographie que tu viens de prendre">
    <p class="apercu-face">${echapper(m ? m.libelle : "Autre")}</p>
    <p class="apercu-nom">${echapper(photo.nom_fichier || "")}</p>
    <p class="apercu-erreur" id="apercu-erreur"></p>
    <button class="secondaire" id="apercu-refaire">Refaire</button>
  </div>`;

  /* Le voile ne se ferme QUE par la croix. Une fermeture au doigt posé
     n'importe où s'obtiendrait en reposant le téléphone sur une table. */
  const fermer = () => {
    fond.remove();
    try { URL.revokeObjectURL(url); } catch (_) {}
  };

  document.body.appendChild(fond);

  /* Les trois éléments sont tenus une fois, au lieu d'être ré-interrogés
     à chaque geste, et AUCUN n'est protégé par un « if » : ils viennent
     tous du même gabarit, écrit plus haut dans cette fonction. Si
     l'un manquait, le gabarit serait faux, et mieux vaut que cela
     éclate ici, à l'ouverture de l'aperçu, qu'au milieu d'un retrait.
     Protéger le seul « zone » laissait croire à un doute qui n'existe
     pas. */
  const bFermer = fond.querySelector("#apercu-fermer");
  const bRefaire = fond.querySelector("#apercu-refaire");
  const zone = fond.querySelector("#apercu-erreur");

  bFermer.onclick = fermer;
  bRefaire.onclick = async () => {
    zone.innerHTML = "";
    bRefaire.disabled = true; bRefaire.textContent = "Retrait…";
    try {
      await retirerPhotoEtConstat(photo.photo_id, "photo_refaite");
    } catch (e) {
      /* LE MESSAGE NE DIT PAS OÙ EST LA PHOTOGRAPHIE, car on ne le sait
         pas. retirerPhotoEtConstat enchaîne plusieurs écritures, et rien
         ne les rend solidaires : si la première aboutit et qu'une suivante
         échoue, la photographie a bel et bien quitté la visite. « Elle est
         restée » serait alors faux, au moment précis où l'exactitude
         compte le plus. Il dit donc où regarder. */
      const tete = `<strong>Retrait inabouti</strong><br>${
        echapper((e && e.message) || e)}<br>`;
      const ouRegarder = "Regarde la liste des photographies de la pièce : "
        + "si celle-ci y figure encore, retire-la à la main.";
      /* LA DESTINATION SE DÉCIDE MAINTENANT, pas à l'écriture du code —
         décision 4. L'aperçu encore ouvert garde son voile : le refermer
         sur un retrait qui n'a pas abouti donnerait à croire qu'il a eu
         lieu. Refermé par la croix pendant le retrait, il est détaché du
         document, et y écrire ne se verrait jamais : c'est le bandeau de
         la page qui prend le relais, visible justement parce que le voile
         n'est plus là. */
      if (fond.isConnected) {
        bRefaire.disabled = false; bRefaire.textContent = "Refaire";
        zone.innerHTML = tete + "Ferme l'aperçu. " + ouRegarder;
      } else {
        avert(`<div class="erreur">${tete}${ouRegarder}</div>`);
      }
      return;
    }
    fermer();
    dessinerPiece("Photographie retirée. Reprends-la quand tu veux.");
  };
}

/* Retire une photographie de la visite, de la file d'envoi et des
   constatations qui s'y rattachent.

   Le bouton de suppression, sous chaque carte, fait la même chose en
   ligne depuis longtemps et n'est pas touché : il demande d'abord
   confirmation, ce qui n'a pas de sens ici — on vient de toucher
   « Refaire » en regardant le cliché. Les deux chemins doivent faire les
   MÊMES gestes, et le banc 36 les compare un à un pour qu'ils ne
   divergent pas en silence. Leur nombre n'est pas écrit ici : il l'était,
   il est tombé faux au premier geste ajouté, et c'est le banc qui tient
   le compte. */
async function retirerPhotoEtConstat(photoId, quoi) {
  VISITE = (await retirerPhoto(VISITE.visit_id, photoId)) || VISITE;
  VISITE = (await modifierVisite(VISITE.visit_id, v => {
    v.pieces.forEach(pc => {
      pc.constatations = pc.constatations.filter(c => c.photo_id !== photoId);
    });
  })) || VISITE;
  if (E.photoGardee === photoId) E.photoGardee = null;
  if (E.brouillons) delete E.brouillons[photoId];
  await journaliser(quoi || "photo_retiree", { photo_id: photoId });
  programmerDepot();
}

/* ---- LA BARRE DES MURS -------------------------------------------------

   Cinq boutons dans l'ordre du géomètre : Gauche, En face, Droite, Entrée,
   Autre. Le bouton actif est vert, les suivants gris clair : l'ordre est
   donc rappelé en permanence, sans écran ni message.

   GAUCHE EST PRÉSÉLECTIONNÉ à l'entrée de chaque pièce, puisque c'est
   toujours par là qu'on commence. L'opérateur qui suit l'ordre n'a rien à
   faire ; celui qui s'en écarte touche un bouton.

   Le compte par mur figure dessous, en clair : un zéro qui persiste se
   voit. C'est lui qui déclenche l'avertissement à la sortie de la pièce.

   ELLE SE TROUVE JUSTE AU-DESSUS DE « RETOUR AUX PIÈCES », en bas de
   l'écran. C'est là que l'opérateur a l'œil quand il vient de photographier
   et qu'il s'apprête à changer de mur ou à quitter la pièce — plus haut,
   elle disparaissait dès qu'il faisait défiler.

   LES WC N'ONT PAS DE MURS distingués : quatre faces dans deux mètres
   carrés n'apprennent rien à personne. */
function murCourant(pieceId) {
  E.murs = E.murs || {};
  if (!E.murs[pieceId]) E.murs[pieceId] = "G";   /* Mur gauche par défaut */
  return E.murs[pieceId];
}

/* LES DEUX NIVEAUX, DÉRIVÉS DE LA CLÉ COURANTE.
   On ne garde qu'un seul état par pièce — la clé — et on en déduit la
   surface et l'orientation. Deux états séparés pourraient diverger de la
   clé réellement écrite sur les photographies ; un seul ne le peut pas. */
function surfaceCourante(pieceId) {
  return surfaceDeCle(murCourant(pieceId)) || "M";
}
function orientationCourante(pieceId) {
  return orientationDeCle(murCourant(pieceId)) || "G";
}

/* Changer de surface ou d'orientation garde l'autre niveau tel quel :
   l'opérateur qui passe du mur au sol reste du même côté de la pièce. */
function choisirSurface(pieceId, surface) {
  E.murs = E.murs || {};
  E.murs[pieceId] = (surface === "DIV")
    ? "DIV" : cleFace(surface, orientationCourante(pieceId));
}
function choisirOrientation(pieceId, orientation) {
  E.murs = E.murs || {};
  /* Si « Autre » était actif, choisir une orientation ramène au mur. */
  const s = (murCourant(pieceId) === "DIV") ? "M" : surfaceCourante(pieceId);
  E.murs[pieceId] = cleFace(s, orientation);
}

/* LES COMPTES PAR SURFACE — trois, et non douze.
   Douze compteurs sur un iPhone ne se lisent pas. Ce que le compteur sert
   à voir, c'est qu'on n'a photographié AUCUN plafond dans cette pièce ;
   l'orientation reste enregistrée sur chaque photographie et figure au
   procès-verbal. */
function comptesParSurface(pieceId) {
  const c = {};
  SURFACES.forEach(s => { c[s.cle] = 0; });
  c.DIV = 0;
  (VISITE.photos || []).forEach(p => {
    if (p.rattachement !== pieceId) return;
    const cle = p.mur || "DIV";
    const s = surfaceDeCle(cle);
    if (s && c[s] !== undefined) c[s]++;
    else c.DIV++;
  });
  return c;
}

function comptesParMur(pieceId) {
  const c = {};
  MURS.forEach(m => { c[m.cle] = 0; });
  (VISITE.photos || []).forEach(p => {
    if (p.rattachement !== pieceId) return;
    const m = p.mur || "DIV";
    if (c[m] !== undefined) c[m]++;
  });
  return c;
}

function barreMurs(piece) {
  if (pieceSansMurs(piece.libelle)) return "";
  const id = piece.piece_id;
  const cle = murCourant(id);
  const autre = (cle === "DIV");
  const surf = surfaceCourante(id);
  const orient = orientationCourante(id);
  const c = comptesParSurface(id);

  /* DEUX RANGÉES. La première dit QUOI — mur, sol, plafond — la seconde
     dit OÙ — gauche, en face, droite, entrée. Sept boutons larges valent
     mieux que douze étroits : sur un iPhone, un bouton de quatre
     centimètres se touche sans regarder, un bouton de deux ne se touche
     pas du tout avec des gants de chantier.
     « Autre » ferme la première rangée : quand il est actif, l'orientation
     n'a plus de sens et la seconde rangée s'éteint. */
  const rangeeSurface = SURFACES.map(x =>
    `<button class="mur${!autre && x.cle === surf ? " actif" : ""}"
      data-surface="${x.cle}">${echapper(x.libelle)}</button>`).join("")
    + `<button class="mur${autre ? " actif" : ""}" data-surface="DIV">Autre</button>`;

  const rangeeOrientation = ORIENTATIONS.map(x =>
    `<button class="mur${!autre && x.cle === orient ? " actif" : ""}${autre ? " eteint" : ""}"
      data-orientation="${x.cle}">${echapper(x.libelle)}</button>`).join("");

  return `<div class="bloc" id="bloc-murs"><h2>Face photographiée</h2>
    <p class="note">Gauche et droite se comptent depuis l'embrasure, dos à la
    porte, en regardant vers l'intérieur.</p>
    <div class="murs">${rangeeSurface}</div>
    <div class="murs">${rangeeOrientation}</div>
    <p class="note face-active">${echapper(
      (MURS.find(m => m.cle === cle) || {}).libelle || "Autre")}</p>
    <p class="note comptes">${SURFACES
      .map(x => `<span class="${c[x.cle] ? "" : "vide"}">${
        echapper(x.libelle.toLowerCase())} ${c[x.cle]}</span>`)
      .join(" · ")}${c.DIV ? ` · <span>autre ${c.DIV}</span>` : ""}</p>
  </div>`;
}

/* Les murs restés à zéro, pour l'avertissement de sortie. */
function mursOublies(pieceId) {
  const piece = (VISITE.pieces || []).find(p => p.piece_id === pieceId);
  if (!piece || pieceSansMurs(piece.libelle)) return [];
  /* Une pièce sans aucune photographie n'a pas été commencée : on ne
     reproche rien. */
  const total = (VISITE.photos || []).filter(p => p.rattachement === pieceId).length;
  if (!total) return [];
  /* Par SURFACE, comme les compteurs : reprocher douze faces manquantes
     ferait un avertissement que personne ne lit. */
  const c = comptesParSurface(pieceId);
  return SURFACES.filter(s => !c[s.cle]).map(s => s.libelle.toLowerCase());
}

function dessinerPiece(message) {
  const piece = VISITE.pieces.find(p => p.piece_id === E.piece);
  const photos = VISITE.photos.filter(p => p.rattachement === E.piece);
  const deposees = photos.filter(p => p.statut_transfert === "confirme").length;

  /* Un brouillon PAR PHOTO : un champ unique pour toute la pièce faisait
     s'écraser les descriptions successives. */
  if (!E.brouillons) E.brouillons = {};
  if (E.etat === undefined) E.etat = null;
  if (E.proprete === undefined) E.proprete = null;
  if (E.commentaireGeneral === undefined) {
    E.commentaireGeneral = (piece.etat_general && piece.etat_general.commentaire) || "";
    E.etat = (piece.etat_general && piece.etat_general.etat) || null;
    E.proprete = (piece.etat_general && piece.etat_general.proprete) || null;
  }

  const seg = (cle, valeurs, actif) => `<div class="segments">${valeurs.map(v =>
    `<button class="seg${actif === v ? " actif" : ""}" data-${cle}="${v}">${
      v.replace(/_/g, " ")}</button>`).join("")}</div>`;

  vue(retourEnHaut() + `<div class="barre" id="barre-attente">…</div>
    ${message ? `<div class="succes">${echapper(message)}</div>` : ""}

    <div class="bloc"><h2>État général de la pièce</h2>
      <p class="note">Une appréciation d'ensemble, distincte des constatations
      rattachées aux photographies.</p>
      ${seg("etat", ["neuf","bon_etat","usage","degrade"], E.etat)}
      ${seg("proprete", ["propre","a_nettoyer","sale"], E.proprete)}
      <textarea id="commentaire-general" rows="2"
        placeholder="Commentaire sur l'ensemble de la pièce (facultatif)">${
        echapper(E.commentaireGeneral)}</textarea>
      <button id="btn-etat-general">Enregistrer l'état général</button>
    </div>

    <div class="bloc"><h2>${piece.constatations.length} constatation${
        piece.constatations.length > 1 ? "s" : ""} dans cette pièce</h2>
      ${piece.constatations.length
        ? piece.constatations.map((c, i) => `<div class="constat">
            <p>${echapper(c.texte)}</p>
            <p class="note">${c.photo_noms && c.photo_noms.length
              ? "photographies " + echapper(c.photo_noms.map(numeroDansNom).join(", "))
              : (c.photo_nom
                ? "photographie " + echapper(c.photo_nom)
                : "sans photographie")}
            <button class="lien" data-modif="${i}" style="color:#1f4e5f">modifier</button>
            <button class="lien" data-suppr="${i}">supprimer</button></p></div>`).join("")
        : `<p class="note">Aucune constatation pour l'instant.</p>`}
    </div>

    ${_echecEnvoi && deposees < photos.length
      ? `<div class="erreur"><strong>Envoi bloqué</strong>${echapper(_echecEnvoi)}<br><br>
         Les photographies restent sur le téléphone : rien n'est perdu. Elles
         repartiront dès que la cause sera levée.</div>` : ""}

    ${VISITE.type === "EDLS" ? blocPhotosEntree() : ""}

    <div class="bloc"><h2>${photos.length} photo${photos.length > 1 ? "s" : ""}${
        photos.length ? " — " + deposees + " enregistrée" + (deposees > 1 ? "s" : "") : ""}</h2>
      ${photos.length ? photos.map((p, rang) => {
        const brouillon = E.brouillons[p.photo_id] === undefined
          ? (p.description || "") : E.brouillons[p.photo_id];
        const dejaConstat = piece.constatations.some(c => c.photo_id === p.photo_id);
        /* Le liseré ne dure que tant qu'il reste quelque chose à faire. */
        const aTraiter = E.photoGardee === p.photo_id && !dejaConstat;
        /* UNE CARTE FERMÉE PAR PHOTOGRAPHIE. Le trait de séparation ne
           suffisait pas : sur une pièce à vingt photos, on ne savait plus
           quel champ de description appartenait à quelle image. Six teintes
           qui tournent selon le rang, et un badge numéroté. */
        return `<div class="constat carte-photo teinte-${(rang % 6) + 1}${
          aTraiter ? " a-traiter" : ""}${
          dejaConstat ? " traitee" : ""}"${aTraiter ? ' id="photo-a-traiter"' : ""}>
          <div class="ligne"><span class="badge-photo">Photo ${rang + 1}</span>
          <span class="val ${p.statut_transfert === "confirme" ? "ok" : "ko"}">${
            p.statut_transfert === "confirme" ? "enregistrée"
            : p.statut_transfert === "echec" ? "refusée" : "en attente"}</span></div>
          ${aTraiter ? `<p class="etiquette-gardee">Celle que tu viens de garder</p>` : ""}
          <p class="nom-photo">${echapper(p.nom_fichier)}</p>
          ${p.statut_transfert === "echec"
            ? `<p class="note ko">Refusée par Microsoft : ${
                echapper(p.motif_echec || "motif inconnu")}. Elle restera au
               procès-verbal, signalée comme non transmise. Retire-la et
               refais-la si tu le peux.</p>` : ""}

          ${p.statut_transfert === "confirme" ? `
            <div class="interrupteur">
              <span class="note">Décrire avec d'autres photographies</span>
              <button class="seg${(E.groupe || []).includes(p.photo_id) ? " actif" : ""}"
                style="width:auto;margin:0;padding:7px 16px"
                data-grouper="${echapper(p.photo_id)}">${
                (E.groupe || []).includes(p.photo_id) ? "cochée" : "cocher"}</button>
            </div>
            <textarea rows="3" data-brouillon="${echapper(p.photo_id)}"
              placeholder="Décris cette photo. Micro du clavier disponible.">${
              echapper(brouillon)}</textarea>
            ${VISITE.type === "EDLE"
              ? `<div class="duo">
                   <button class="decrire" data-decrire="${echapper(p.photo_id)}">Décrire</button>
                   <button class="decrire sobre" data-sobre="${
                     echapper(p.photo_id)}">Brièvement</button>
                 </div>`
              : `<button class="decrire" data-decrire="${
                  echapper(p.photo_id)}">Décrire cette photo</button>`}
            <div class="duo">
              <button data-ajouter="${echapper(p.photo_id)}"${
                brouillon.trim() ? "" : " disabled"}>Ajouter au constat</button>
              <button class="mini secondaire" data-corriger="${echapper(p.photo_id)}"${
                brouillon.trim() ? "" : " disabled"}>Corriger</button>
            </div>
            ${p.photo_entree_id ? `<button class="comparer"
              data-comparer="${echapper(p.photo_id)}"${
              p.onedrive_item_id ? "" : " disabled"}>Comparer avec l'entrée${
              p.score_alignement ? " — alignement " + p.score_alignement + " %" : ""}</button>` : ""}
            ${dejaConstat
              ? `<p class="note ok">Une constatation est rattachée à cette photo.</p>` : ""}
          ` : `<p class="note gris">En attente d'envoi</p>`}

          <p class="note" style="margin-top:10px">
            <button class="lien" data-suppr-photo="${
              echapper(p.photo_id)}">retirer de l'état des lieux</button></p></div>`;
        }).join("")
        : `<p class="note">Aucune photo.</p>`}

      <!-- LE BLOC DE GROUPE EST ICI, SOUS LA DERNIÈRE PHOTOGRAPHIE.
           Il était en tête d'écran : sur une pièce à cent photographies, il
           fallait remonter tout en haut après avoir coché la cinquième. -->
      <div id="zone-groupe">${blocGroupe(piece, photos)}</div>

      <input type="file" accept="image/*" capture="environment" id="appareil" class="cache">
      <button id="btn-photo">Prendre une photo</button>
    </div>

    ${barreMurs(piece)}

    <button class="secondaire" id="btn-retour">Retour aux pièces</button>`);

  // --- état général de la pièce ---
  const cg = $("commentaire-general");
  if (cg) cg.oninput = () => { E.commentaireGeneral = cg.value; };

  /* LES BOUTONS D'ÉTAT GÉNÉRAL NE RECONSTRUISENT PLUS L'ÉCRAN.

     Toucher « bon état » ou « propre » appelait dessinerPiece, qui
     remplace tout le contenu de la page : Safari ramenait le défilement
     en haut et l'écran sautait sous le doigt. Même défaut, même cause et
     même remède que pour le bouton « cocher ».

     On ne touche donc qu'à ce qui change : la classe des cinq boutons du
     groupe. Le texte du commentaire est déjà mémorisé à chaque frappe, et
     l'enregistrement reste au bouton « Enregistrer l'état général ». */
  const majSegments = (attribut, valeur) => {
    $("vue").querySelectorAll("[" + attribut + "]").forEach(x => {
      x.className = "seg" + (x.getAttribute(attribut) === valeur ? " actif" : "");
    });
  };

  $("vue").querySelectorAll("[data-etat]").forEach(b => b.onclick = () => {
    const v = b.getAttribute("data-etat");
    E.etat = (E.etat === v) ? null : v;
    if (cg) E.commentaireGeneral = cg.value;
    majSegments("data-etat", E.etat);
  });
  $("vue").querySelectorAll("[data-proprete]").forEach(b => b.onclick = () => {
    const v = b.getAttribute("data-proprete");
    E.proprete = (E.proprete === v) ? null : v;
    if (cg) E.commentaireGeneral = cg.value;
    majSegments("data-proprete", E.proprete);
  });

  $("btn-etat-general").onclick = async () => {
    E.commentaireGeneral = cg ? cg.value : E.commentaireGeneral;
    try {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        const pc = v.pieces.find(x => x.piece_id === E.piece);
        pc.etat_general = {
          etat: E.etat, proprete: E.proprete,
          commentaire: (E.commentaireGeneral || "").trim() || null,
          horodatage: new Date().toISOString(),
        };
      }) || VISITE;
    } catch (e) {
      return dessinerPiece("Enregistrement impossible : " + e.message);
    }
    programmerDepot();
    dessinerPiece("État général de la pièce enregistré");
  };

  // --- brouillon par photo ---
  $("vue").querySelectorAll("[data-brouillon]").forEach(t => {
    t.oninput = () => {
      E.brouillons[t.getAttribute("data-brouillon")] = t.value;
      const b = $("vue").querySelector('[data-ajouter="' +
        t.getAttribute("data-brouillon") + '"]');
      if (b) b.disabled = !t.value.trim();
    };
  });

  // --- ajouter au constat ---
  /* Les boutons de mur : le choix vaut pour toutes les prises suivantes. */
  $("vue").querySelectorAll("[data-surface]").forEach(b => b.onclick = () => {
    choisirSurface(E.piece, b.getAttribute("data-surface"));
    dessinerPiece();
  });

  $("vue").querySelectorAll("[data-orientation]").forEach(b => b.onclick = () => {
    choisirOrientation(E.piece, b.getAttribute("data-orientation"));
    dessinerPiece();
  });

  $("vue").querySelectorAll("[data-ajouter]").forEach(b => b.onclick = async () => {
    const id = b.getAttribute("data-ajouter");
    const zone = $("vue").querySelector('[data-brouillon="' + id + '"]');
    const texte = (zone ? zone.value : E.brouillons[id] || "").trim();
    if (!texte) return dessinerPiece("Écris ou dicte d'abord une description.");
    const photo = VISITE.photos.find(x => x.photo_id === id);
    b.disabled = true;
    try {
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        const pc = v.pieces.find(x => x.piece_id === E.piece);
        const entree = {
          texte: texte,
          photo_id: id,
          photo_nom: photo ? photo.nom_fichier : null,
          source: (photo && photo.description === texte) ? "ia_validee" : "saisie",
          horodatage: new Date().toISOString(),
        };
        const i = pc.constatations.findIndex(c => c.photo_id === id);
        if (i >= 0) pc.constatations[i] = entree; else pc.constatations.push(entree);
      }) || VISITE;
    } catch (e) {
      b.disabled = false;
      return dessinerPiece("Enregistrement impossible : " + e.message);
    }
    E.brouillons[id] = texte;
    if (E.photoGardee === id) E.photoGardee = null;
    programmerDepot();
    const pc = VISITE.pieces.find(x => x.piece_id === E.piece);
    dessinerPiece("Constatation enregistrée — " + pc.constatations.length +
      " dans cette pièce");
  });

  // --- modifier ou supprimer une constatation ---
  $("vue").querySelectorAll("[data-modif]").forEach(b => b.onclick = async () => {
    const c = piece.constatations[parseInt(b.getAttribute("data-modif"), 10)];
    if (c.photo_ids && c.photo_ids.length) {
      /* Un constat de groupe se corrige en le reprenant entier : le rattacher
         à une seule photographie romprait le lien avec les autres. */
      E.groupe = c.photo_ids.slice();
      E.groupeTexte = c.texte;
      E.groupeHistorique = (c.instructions_correction || []).slice();
      E.groupeAvant = c.instruction_avant || "";
      E.groupeInstruction = "";
      VISITE = await modifierVisite(VISITE.visit_id, v => {
        const pc = v.pieces.find(x => x.piece_id === E.piece);
        const i = pc.constatations.indexOf(pc.constatations.find(
          x => x.horodatage === c.horodatage && x.texte === c.texte));
        if (i >= 0) pc.constatations.splice(i, 1);
      }) || VISITE;
      return dessinerPiece("Constat repris — corrige-le, puis « Ajouter au constat »");
    }
    if (c.photo_id) {
      E.brouillons[c.photo_id] = c.texte;
      dessinerPiece("Corrige le texte sous la photographie, puis « Ajouter au constat »");
    } else {
      dessinerPiece("Cette constatation n'est rattachée à aucune photographie.");
    }
  });

  $("vue").querySelectorAll("[data-suppr]").forEach(b => b.onclick = async () => {
    const i = parseInt(b.getAttribute("data-suppr"), 10);
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      v.pieces.find(x => x.piece_id === E.piece).constatations.splice(i, 1);
    }) || VISITE;
    programmerDepot();
    dessinerPiece("Constatation supprimée");
  });

  const brancherDecrire = (attribut, niveau) =>
    $("vue").querySelectorAll("[" + attribut + "]").forEach(b => b.onclick = async () => {
    const id = b.getAttribute(attribut);
    const photo = VISITE.photos.find(x => x.photo_id === id);
    if (!iaDisponible()) {
      return dessinerPiece("Aucun relais IA enregistré — va dans " +
        "Accueil → Description par IA pour coller l'adresse Make.");
    }
    /* Chaque description est facturée : deux crédits Make et un appel
       Gemini. Un appui involontaire ne doit jamais suffire. */
    if (!(await confirmer(niveau === "sobre"
        ? "Décrire brièvement ?" : "Décrire cette photo ?",
        "Cet appel est facturé — deux crédits Make et un appel Gemini. " +
        (niveau === "sobre"
          ? "Seuls les défauts visibles au premier regard seront signalés. "
          : "") +
        (photo.description ? "Le texte proposé s'ajoutera au constat." : ""),
        "Oui, décrire"))) return;
    b.disabled = true; b.textContent = "Lecture en cours…";
    let texte;
    try {
      texte = await decrirePhoto(VISITE, photo, niveau);
    } catch (e) {
      return dessinerPiece("Description impossible : " + e.message);
    }
    /* Le texte proposé S'AJOUTE au champ de saisie sans écraser ce qui s'y
       trouve : décrire une deuxième photo effaçait la description de la
       première, et une seule finissait dans le constat. */
    /* Le texte va dans le champ de CETTE photo, jamais dans un champ commun. */
    const zone = $("vue").querySelector('[data-brouillon="' + id + '"]');
    const dejaLa = (zone ? zone.value : E.brouillons[id] || "").trim();
    E.brouillons[id] = dejaLa ? (dejaLa + "\n" + texte) : texte;

    VISITE = await modifierVisite(VISITE.visit_id, v => {
      const p = v.photos.find(x => x.photo_id === id);
      if (p) {
        p.description = texte;
        p.description_source = "ia_proposee";
        p.description_niveau = niveau || "detaille";
      }
    }) || VISITE;
    dessinerPiece(dejaLa
      ? "Texte ajouté sous la photographie — relis, puis « Ajouter au constat »"
      : "Proposition de l'IA — relis-la, puis « Ajouter au constat »");
  });

  brancherDecrire("data-decrire", null);
  brancherDecrire("data-sobre", "sobre");

  $("vue").querySelectorAll("[data-suppr-photo]").forEach(b => b.onclick = async () => {
    const id = b.getAttribute("data-suppr-photo");
    const liee = piece.constatations.find(c => c.photo_id === id);
    if (!(await confirmer("Retirer cette photographie ?",
        liee
          ? "Sa constatation sera retirée en même temps : « " +
            liee.texte.slice(0, 80) + (liee.texte.length > 80 ? "…" : "") +
            " ». Le fichier déjà déposé dans OneDrive n'est pas supprimé."
          : "Le fichier déjà déposé dans OneDrive n'est pas supprimé.",
        "Oui, retirer"))) return;
    b.disabled = true;
    try {
      /* retirerPhoto sort la photographie de la visite ET de la file
         d'attente. Sans elle, une photographie retirée continuait d'être
         comptée « en attente d'envoi ». */
      VISITE = await retirerPhoto(VISITE.visit_id, id) || VISITE;
    } catch (e) {
      b.disabled = false;
      return dessinerPiece("Retrait impossible : " + e.message);
    }
    VISITE = await modifierVisite(VISITE.visit_id, v => {
      /* Une constatation qui cite une photographie retirée serait
         orpheline au procès-verbal : elle part avec elle. */
      v.pieces.forEach(pc => {
        pc.constatations = pc.constatations.filter(c => c.photo_id !== id);
      });
    }) || VISITE;
    await journaliser("photo_retiree", { photo_id: id });
    delete E.brouillons[id];
    programmerDepot();
    dessinerPiece(liee
      ? "Photographie et constatation retirées de l'état des lieux"
      : "Photographie retirée de l'état des lieux");
  });

  $("btn-photo").onclick = () => $("appareil").click();
  $("appareil").onchange = async (ev) => {
    const fichier = ev.target.files && ev.target.files[0];
    if (!fichier) return;
    /* Les brouillons par photo sont déjà mémorisés à chaque frappe. */
    $("vue").querySelectorAll("[data-brouillon]").forEach(t => {
      E.brouillons[t.getAttribute("data-brouillon")] = t.value;
    });
    $("btn-photo").disabled = true;
    $("btn-photo").textContent = "Enregistrement…";
    /* L'IDENTIFIANT EST RECUEILLI — il était jeté jusqu'ici. C'est lui qui
       permet à l'aperçu de retrouver la photographie, donc sa face et son
       nom de fichier, et à « Refaire » de la retirer. L'enregistrement
       garde exactement le comportement qu'il avait : seule l'affectation
       est neuve, et l'aperçu vient APRÈS, sans rien pouvoir lui faire
       perdre. */
    let photoId = null;
    try {
      photoId = await ajouterPhoto(VISITE, E.piece, fichier, { mur: murCourant(E.piece) });
    } catch (e) {
      avert(`<div class="erreur"><strong>Photo non enregistrée</strong>${echapper(e.message)}</div>`);
    }
    VISITE = (await lireVisite(VISITE.visit_id)) || VISITE;
    /* L'aperçu est posé AVANT le redessin : l'URL d'objet est alors prise
       sur un fichier dont l'élément <input> existe encore, et le doute ne
       se pose pas. Le voile vit sur document.body, que vue() ne touche
       pas — il survit donc au redessin qui suit, et à ceux que la file
       d'envoi déclenchera pendant qu'il est ouvert. */
    if (photoId) {
      apercuPhoto((VISITE.photos || []).find(p => p.photo_id === photoId), fichier);
    }
    dessinerPiece();
  };

  /* Quitter la pièce passe par l'avertissement des murs oubliés. */
  $("btn-retour").onclick = () => quitterPiece(async () => {
    E.brouillons = {}; E.etat = undefined; E.proprete = undefined;
    E.commentaireGeneral = undefined; E.indexEdition = null;
    await deposerMaintenant(VISITE);
    ecranVisiteReprise(VISITE);
  });

  brancherGroupe(piece, photos);
  majCompteurAttente(VISITE.photos.length);

  allerAPhotoGardee();
}

/* Le fichier de visite n'est plus déposé à chaque frappe : on attend
   quelques secondes de calme. Hors réseau, l'échec reste sans effet. */
let _minuterieDepot = null;
function programmerDepot() {
  if (_minuterieDepot) clearTimeout(_minuterieDepot);
  _minuterieDepot = setTimeout(async () => {
    _minuterieDepot = null;
    if (VISITE) await deposerFichierVisite(VISITE);
  }, 5000);
}

// --- Correspondances avec OneDrive ---------------------------------------

const ETIQUETTES = {
  complet:          { texte: "complet",          classe: "ok" },
  incomplet:        { texte: "incomplet",        classe: "ko" },
  manquant:         { texte: "à désigner",       classe: "ko" },
  ambigu:           { texte: "à trancher",       classe: "attention" },
  sans_locataire:   { texte: "sans locataire",   classe: "ko" },
  vide_normal:      { texte: "inoccupé",         classe: "gris" },
  inoccupe:         { texte: "inoccupé",         classe: "gris" },
  hors_perimetre:   { texte: "hors périmètre",   classe: "gris" },
  approuve_absent:  { texte: "dossier disparu",  classe: "ko" },
  erreur:           { texte: "erreur",           classe: "ko" },
};

let COMP = null;

async function ecranComparaison(silencieux) {
  E.ecran = "comparaison";
  titre("Correspondances OneDrive", "Contrôle et approbation des unités");
  if (!silencieux) vue(`<p class="note" id="progres">Lecture de OneDrive en cours…</p>`);

  try {
    COMP = await comparerAvecOneDrive(nom => {
      const p = $("progres");
      if (p) p.textContent = "Lecture de " + nom + "…";
    });
  } catch (e) {
    vue(`<div class="erreur"><strong>Comparaison impossible</strong>${echapper(e.message)}</div>
         <button class="secondaire" id="btn-retour">Retour</button>`);
    $("btn-retour").onclick = () => ecranAccueil();
    return;
  }
  dessinerComparaison();
}

function recalculerBilan() {
  const b = { total: 0, complet: 0, incomplet: 0, manquant: 0, ambigu: 0,
              sans_locataire: 0, vide_normal: 0, erreur: 0,
              approuve_absent: 0, hors_perimetre: 0, approuvees: 0 };
  const fautes = [];
  const ecarts = [];
  COMP.resultats.forEach(bloc => bloc.lignes.forEach(l => {
    b.total++;
    if (l.ecart_nom) {
      ecarts.push({ immeuble: bloc.immeuble, unite: l.designation,
                    dossier: l.ecart_nom.dossier, attendu: l.ecart_nom.attendu });
    }
    if (b[l.statut] !== undefined) b[l.statut]++;
    if (l.approuvee) b.approuvees++;
    if (l.faute_de_frappe) {
      fautes.push({
        immeuble: bloc.immeuble, unite: l.designation,
        chemin: [l.dossier_unite, l.dossier_courant].filter(Boolean).join(" › "),
        correction: l.faute_de_frappe,
      });
    }
  }));
  COMP.bilan = b;
  COMP.fautes = fautes;
  COMP.ecarts = ecarts;
}

function dessinerComparaison() {
  const r = COMP, b = r.bilan;
  const aTraiter = b.incomplet + b.manquant + b.ambigu + b.sans_locataire
                 + b.erreur + b.approuve_absent;

  let html = `<div class="bloc"><h2>Bilan</h2>
    <div class="ligne"><span>Unités contrôlées</span><span class="val">${b.total}</span></div>
    <div class="ligne"><span>Correspondances approuvées</span><span class="val ok">${b.approuvees}</span></div>
    <div class="ligne"><span>Dossiers complets</span><span class="val ok">${b.complet}</span></div>
    <div class="ligne"><span>Unités inoccupées</span><span class="val gris">${b.vide_normal}</span></div>
    <div class="ligne"><span>À traiter</span><span class="val ${aTraiter ? "ko" : "ok"}">${aTraiter}</span></div>
    <div class="ligne"><span>Noms à vérifier</span><span class="val ${
      (r.ecarts || []).length ? "attention" : "ok"}">${(r.ecarts || []).length}</span></div>
    <div class="ligne"><span>Hors périmètre</span><span class="val gris">${b.hors_perimetre}</span></div>
    ${r.genere_le ? `<p class="note">Liste exportée le ${new Date(r.genere_le).toLocaleString("fr-BE")}</p>` : ""}
    </div>`;

  if (r.fautes && r.fautes.length) {
    html += `<div class="bloc"><h2>Dossiers à renommer dans OneDrive — ${r.fautes.length}</h2>
      <p class="note">À corriger à la main dans OneDrive, puis relancer le contrôle
      avec le bouton en bas de page.</p>
      ${r.fautes.map(f => `<div class="comp comp-alerte">
        <div class="ligne"><span>${echapper(f.unite)}</span>
          <span class="val attention">${echapper(f.correction)}</span></div>
        <p class="note">${echapper(f.immeuble)} › ${echapper(f.chemin)}</p>
      </div>`).join("")}
    </div>`;
  }

  /* Les écarts de noms se règlent ICI, au bureau. Pendant la visite,
     l'application ne demande rien et ne corrige rien : les preneurs
     viennent de Gestion Loyers. */
  if (r.ecarts && r.ecarts.length) {
    html += `<div class="bloc"><h2>Noms à vérifier — ${r.ecarts.length}</h2>
      <p class="note">Le dossier retenu ne porte aucun mot du nom du locataire
      annoncé par Gestion Loyers. Soit le dossier est celui d'un ancien preneur,
      soit la liste n'est pas à jour. À trancher avant la visite : c'est le nom
      de Gestion Loyers qui figurera au procès-verbal.</p>
      ${r.ecarts.map(e => `<div class="comp comp-alerte">
        <div class="ligne"><span>${echapper(e.unite)}</span>
          <span class="val gris">${echapper(e.immeuble)}</span></div>
        <p class="note">Gestion Loyers : <strong>${echapper(e.attendu)}</strong></p>
        <p class="note">Dossier OneDrive : <strong>${echapper(e.dossier)}</strong></p>
      </div>`).join("")}
    </div>`;
  }

  r.resultats.forEach((bloc, ib) => {
    if (bloc.erreur) {
      html += `<div class="bloc"><h2>${echapper(bloc.immeuble)}</h2>
        <div class="erreur">${echapper(bloc.erreur)}</div></div>`;
      return;
    }
    const n = bloc.lignes.filter(l =>
      ["incomplet","manquant","ambigu","sans_locataire","erreur","approuve_absent"]
        .includes(l.statut)).length;

    html += `<div class="bloc"><h2>${echapper(bloc.immeuble)} — « ${echapper(bloc.dossier_onedrive)} »${
      n ? " · " + n + " à traiter" : ""}</h2>`;

    bloc.lignes.forEach((l, il) => {
      const e = ETIQUETTES[l.statut] || ETIQUETTES.erreur;
      const calme = l.statut === "complet" || l.statut === "vide_normal"
                 || l.statut === "hors_perimetre";
      html += `<div class="comp ${calme ? "" : "comp-alerte"}">
        <div class="ligne"><span>${echapper(l.designation)}${
          l.approuvee ? ' <span class="sceau">approuvé</span>' : ""}</span>
          <span class="val ${e.classe}">${e.texte}</span></div>`;

      if (l.dossier_unite) {
        html += `<p class="note">${echapper(l.dossier_unite)}`;
        if (l.dossier_courant) html += ` › ${echapper(l.dossier_courant)}`;
        if (l.motif_choix && l.motif_choix !== "seul dossier")
          html += ` <span class="gris">(${echapper(l.motif_choix)})</span>`;
        if (l.statut === "complet") html += ` › EDLE ✓ EDLS ✓`;
        if (l.structure === "plate") html += ` <span class="gris">(sans dossier locataire)</span>`;
        html += `</p>`;
      }
      if (l.ecart_nom) {
        html += `<p class="note attention">Nom à vérifier — Gestion Loyers annonce
          ${echapper(l.ecart_nom.attendu)}, le dossier s'appelle
          ${echapper(l.ecart_nom.dossier)}</p>`;
      }
      if (l.message) html += `<p class="note">${echapper(l.message)}</p>`;
      if (l.statut === "incomplet" && l.sous_dossiers)
        html += `<p class="note">présents : ${echapper(l.sous_dossiers.join(", ") || "aucun")}</p>`;
      if (l.detail_locataires && l.detail_locataires.length > 1) {
        html += `<p class="note">${l.detail_locataires.length} dossiers locataires : ${
          l.detail_locataires.map(d => echapper(d.nom) +
            (d.edle || d.edls ? " (" + [d.edle ? "EDLE" : null, d.edls ? "EDLS" : null]
              .filter(Boolean).join("+") + ")" : "")).join(", ")}</p>`;
      } else if (l.dossiers_locataires && l.dossiers_locataires.length > 1) {
        html += `<p class="note">${l.dossiers_locataires.length} dossiers locataires : ${
          echapper(l.dossiers_locataires.join(", "))}</p>`;
      }

      // --- actions ---
      if (l.dossier_unite && !l.approuvee) {
        html += `<button class="mini" data-approuver="${ib}:${il}">Approuver cette correspondance</button>`;
      }
      if (l.approuvee) {
        html += `<button class="mini secondaire" data-retirer="${ib}:${il}">Retirer l'approbation</button>`;
      }
      if (l.candidats_libres && l.candidats_libres.length) {
        html += `<button class="mini secondaire" data-designer="${ib}:${il}">Désigner le dossier</button>`;
      }
      html += `</div>`;
    });

    if (bloc.extras.length)
      html += `<p class="note">Dossiers sans unité correspondante — ce ne sont pas des logements : ${
        echapper(bloc.extras.join(", "))}</p>`;
    html += `</div>`;
  });

  html += `<button id="btn-relancer">Relancer le contrôle complet</button>`;
  html += `<button class="secondaire" id="btn-retour">Retour à l'accueil</button>`;
  vue(html);

  $("btn-relancer").onclick = () => ecranComparaison();

  const ligneDe = (cle) => {
    const [ib, il] = cle.split(":").map(Number);
    return { bloc: COMP.resultats[ib], ligne: COMP.resultats[ib].lignes[il] };
  };

  /* Après une approbation, seule l'unité concernée est réévaluée :
     reparcourir les sept immeubles prendrait plusieurs secondes. */
  async function majUneLigne(cle, action) {
    const [ib, il] = cle.split(":").map(Number);
    const bloc = COMP.resultats[ib];
    const ligne = bloc.lignes[il];
    await action(bloc, ligne);
    const nouvelle = await reevaluerUnite(bloc.immeuble_id, ligne.designation);
    bloc.lignes[il] = nouvelle;
    recalculerBilan();
    dessinerComparaison();
  }

  $("vue").querySelectorAll("[data-approuver]").forEach(btn => btn.onclick = async () => {
    btn.disabled = true; btn.textContent = "Enregistrement…";
    try {
      await majUneLigne(btn.getAttribute("data-approuver"), (bloc, ligne) =>
        approuverCorrespondance(bloc.immeuble_id, ligne.designation,
                                ligne.dossier_unite, nomUtilisateur()));
    } catch (e) {
      btn.textContent = "Échec : " + e.message; btn.disabled = false;
    }
  });

  $("vue").querySelectorAll("[data-retirer]").forEach(btn => btn.onclick = async () => {
    btn.disabled = true; btn.textContent = "…";
    try {
      await majUneLigne(btn.getAttribute("data-retirer"), (bloc, ligne) =>
        retirerCorrespondance(bloc.immeuble_id, ligne.designation));
    } catch (e) {
      btn.textContent = "Échec : " + e.message; btn.disabled = false;
    }
  });

  $("vue").querySelectorAll("[data-designer]").forEach(btn => btn.onclick = () => {
    const { bloc, ligne } = ligneDe(btn.getAttribute("data-designer"));
    ecranDesignation(bloc, ligne);
  });

  $("btn-retour").onclick = () => ecranAccueil();
}

function ecranDesignation(bloc, ligne) {
  titre("Désigner le dossier", ligne.designation);
  vue(`<div class="bloc">
      <p class="note">Immeuble ${echapper(bloc.immeuble)} — dossier « ${
        echapper(bloc.dossier_onedrive)} ».<br>
      Choisis le dossier qui correspond à « ${echapper(ligne.designation)} ».
      Ton choix sera enregistré et remplacera définitivement la reconnaissance automatique.</p>
      ${boutonsChoix((ligne.candidats_libres || []).map(n => ({ valeur: n, libelle: n })))}
    </div>
    <button class="secondaire" id="btn-retour">Annuler</button>`);
  surChoix(async nom => {
    vue(`<p class="note">Enregistrement…</p>`);
    try {
      await approuverCorrespondance(bloc.immeuble_id, ligne.designation, nom, nomUtilisateur());
      const ib = COMP.resultats.indexOf(bloc);
      const il = bloc.lignes.indexOf(ligne);
      bloc.lignes[il] = await reevaluerUnite(bloc.immeuble_id, ligne.designation);
      recalculerBilan();
      dessinerComparaison();
    } catch (e) {
      vue(`<div class="erreur"><strong>Échec</strong>${echapper(e.message)}</div>
           <button class="secondaire" id="btn-retour">Retour</button>`);
      $("btn-retour").onclick = () => ecranComparaison();
    }
  });
  $("btn-retour").onclick = () => dessinerComparaison();
}

// --- Démarrage -----------------------------------------------------------

/* COHÉRENCE DES FICHIERS. Sur GitHub, chaque envoi est publié à part ;
   ouverte entre deux envois, l'application peut garder un mélange d'anciens
   et de nouveaux fichiers. Renvoie la liste des écarts, vide si tout va. */
function controlerVersions() {
  const lues = {
    "config.js": (typeof CONFIG !== "undefined" && CONFIG.version_app) || "absente",
    "visite.js": typeof VERSION_VISITE_JS !== "undefined" ? VERSION_VISITE_JS : "antérieure à 2.33.2",
    "pdf.js": typeof VERSION_PDF_JS !== "undefined" ? VERSION_PDF_JS : "antérieure à 2.33.2",
  };
  return Object.keys(lues).filter(f => lues[f] !== VERSION_APP_JS)
    .map(f => f + " : " + lues[f]);
}

async function demarrer() {
  const ecarts = controlerVersions();
  if (ecarts.length) {
    titre("Mise à jour incomplète", "");
    vue(`<div class="erreur"><strong>Les fichiers de l'application ne sont pas tous
      de la même version</strong>Attendue : ${echapper(VERSION_APP_JS)}<br>${
      ecarts.map(x => echapper(x)).join("<br>")}<br><br>
      Ferme complètement l'application et rouvre-la. Si ce message reste, un
      fichier n'a pas été remplacé sur GitHub. Les photographies et les visites
      en cours restent en sécurité sur le téléphone.</div>`);
    return;
  }
  E.installee = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);

  try { await ouvrirBase(); } catch (_) {}
  if (navigator.storage && navigator.storage.persist) {
    if (!(await navigator.storage.persisted())) await navigator.storage.persist();
  }

  if (!E.installee) {
    avert(`<div class="avert"><strong>À installer sur l'écran d'accueil</strong>
      Dans Safari : bouton Partager, puis « Sur l'écran d'accueil ».
      Utilisée depuis un onglet, l'application perdrait ses photos en attente.</div>`);
  }

  try {
    await initAuth();
    E.connecte = estConnecte();
  } catch (e) {
    avert(`<div class="erreur"><strong>Authentification indisponible</strong>${echapper(e.message)}</div>`);
  }

  await journaliser("demarrage", { version: CONFIG.version_app, installee: E.installee });
  await ecranAccueil();

  /* FILET SUR L'ADRESSE DU SCÉNARIO DE FIN DE VISITE.
     Elle ne vivait que dans le stockage du site, qu'iOS peut vider : l'écran
     de fin n'offrait alors plus l'envoi, sans dire pourquoi. On la relit dans
     OneDrive, en tâche de fond, seulement si le téléphone l'a oubliée.
     Après ecranAccueil : ce filet ne doit jamais retarder l'affichage. */
  if (E.connecte && !finVisiteDisponible()) {
    recupererAdresseFinVisite().then(recuperee => {
      if (recuperee && E.ecran === "accueil") ecranAccueil();
    });
  }

  /* La file se vide toute seule dès qu'il y a du réseau : c'est un filet,
     le bouton « Envoyer » de l'accueil sert à reprendre la main.
     Deux minutes et non vingt secondes : une relance trop fréquente
     écrasait le délai croissant après un échec et pilonnait Microsoft. */
  window.addEventListener("online", () => lancerFile());
  setInterval(() => traiterFile(), 120000);
  lancerFile();
}

/* ---- FILET CONTRE LES ÉCRITURES PERDUES EN SILENCE ----------------------

   Vingt-huit gestionnaires écrivent dans la base sans try/catch : c'est le
   motif d'origine de l'application, et le réécrire partout serait un
   chantier risqué pour un gain nul dans la vie courante. Mais si l'écriture
   échoue — quota IndexedDB atteint après deux cents photographies, stockage
   purgé par iOS, transaction refermée par Safari — alors :
     · la valeur n'est pas enregistrée,
     · l'écran ne se redessine pas, donc le champ garde ce qui a été tapé,
     · et RIEN n'est dit. Julien croit avoir saisi son index.

   Un seul point d'écoute attrape toutes ces promesses abandonnées et
   affiche un bandeau. Il ne change aucun gestionnaire, ne peut rien casser,
   et transforme une perte silencieuse en avertissement visible.

   Les reconnexions Microsoft sont écartées : la page va se recharger, et
   l'écran concerné a déjà son propre message. */
window.addEventListener("unhandledrejection", (e) => {
  const message = String((e && e.reason && e.reason.message) || e.reason || "");
  if (/Reconnexion à Microsoft/.test(message)) return;
  /* journaliser EST ASYNCHRONE. Appelée sans .catch, son propre échec
     produit une nouvelle promesse abandonnée, qui rappelle ce filet, qui
     rappelle journaliser : le filet se nourrit de lui-même. Et le cas où
     elle échoue est précisément celui pour lequel ce filet existe — une
     base locale pleine. Un try/catch ordinaire n'y suffit pas. */
  try {
    const trace = journaliser("promesse_abandonnee", message.slice(0, 300));
    if (trace && typeof trace.catch === "function") trace.catch(() => {});
  } catch (_) {}
  /* La zone « avertissement » existe depuis l'origine, juste sous le
     titre, au-dessus de la vue : elle survit aux redessins d'écran. */
  const zone = document.getElementById("avertissement");
  if (!zone) return;
  zone.innerHTML = `<div class="erreur" id="bandeau-ecriture-perdue">
    <strong>Une opération n'a pas abouti</strong>${echapper(message || "cause inconnue")}
    <br><br>Vérifie ce que tu viens de saisir : il se peut que ce ne soit pas
    enregistré. Si cela se répète, ferme complètement l'application et
    rouvre-la.</div>`;
});

document.addEventListener("DOMContentLoaded", demarrer);
