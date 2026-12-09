// Projets numériques : catégories (projets/), liste d’une catégorie (projets/<catégorie>/)
// et fiche d'un projet (projets/<catégorie>/<projet>/). cms.js remplace ces données par celles de la base.

const IMG = 'assets/img/projets/';
// APK et archives hébergés sur le site lui-même (même adresse que les pages : téléchargement direct et fiable)
export const TELECHARGEMENTS = 'assets/telechargements/';
export const CATEGORIES_ORIGINE = [
  { id: 'sites', titre: 'Sites web', description: 'Design, développement et expériences web.', image: IMG + 'cat-sites.webp', visible: true, ordre: 1 },
  { id: 'applications', titre: 'Applications', description: 'Outils numériques et interfaces utiles.', image: IMG + 'cat-applications.webp', visible: true, ordre: 2 },
  { id: 'jeux', titre: 'Jeux', description: 'Concepts, univers et prototypes interactifs.', image: 'assets/img/deco/cat-jeux.webp', visible: true, ordre: 3 },
];

export const REALISATIONS_ORIGINE = [
  {
    titre: 'Normandy Soldiers Memory', categorie: 'sites', statut: 'en-ligne', annee: '2026',
    accroche: 'Le site d’une association de reconstitution historique de la Seconde Guerre mondiale, avec son espace de gestion.',
    description: 'Normandy Soldiers Memory fait revivre le quotidien civil et militaire de 1939-1945, à Ifs, dans le Calvados. J’ai conçu le site de A à Z : une identité « dossier d’archives » avec des typographies d’époque, huit pages et une galerie « Archives du Front » avec filtres et visionneuse.\n\nLe bureau de l’association gère lui-même son contenu depuis un espace privé : textes, agenda des sorties, historique, questions fréquentes, photos et bandeau d’annonce, sans jamais toucher au code.',
    points: 'Huit pages : association, activités, historique, archives, agenda, nous rejoindre, contact\nGalerie photo avec filtres par catégorie et visionneuse\nAgenda qui retire tout seul les dates passées\nEspace de gestion sécurisé pour l’association\nPensé pour le téléphone autant que pour l’ordinateur',
    plateforme: 'Site web', technologies: 'HTML, CSS, JavaScript, Firebase',
    lien: 'https://kmauger18.github.io/normandy-soldiers-memory/', libelleLien: 'Voir le site',
    image: IMG + 'nsm-cover.jpg', captures: [IMG + 'nsm-1.jpg', IMG + 'nsm-2.jpg', IMG + 'nsm-3.jpg'], visible: true, ordre: 1,
  },
  {
    titre: 'Juste une part, merci !', categorie: 'sites', statut: 'en-ligne', annee: '2026',
    accroche: 'Le site d’une pâtisserie artisanale : pâtisserie française traditionnelle et cake design.',
    description: 'Une vitrine gourmande pour une pâtissière qui fait tout elle-même : la carte des pâtisseries classée par familles, un créateur de gâteau sur mesure pour les mariages et les anniversaires, son histoire et le contact. Les commandes se retirent à l’atelier.\n\nDerrière le site, un espace de gestion lui est réservé : commandes, produits, stock, recettes, catalogue du site et tableau de bord.',
    points: 'Carte des pâtisseries par familles\nCréateur de gâteau sur mesure\nPanier et retrait à l’atelier\nEspace de gestion : commandes, stock, recettes et catalogue\nDesign chaleureux, pensé pour le téléphone',
    plateforme: 'Site web', technologies: 'HTML, CSS, JavaScript, Firebase',
    lien: 'https://kmauger18.github.io/Juste-une-part-merci-/', libelleLien: 'Voir le site',
    image: IMG + 'jupm-cover.jpg', captures: [IMG + 'jupm-1.jpg', IMG + 'jupm-2.jpg', IMG + 'jupm-3.jpg'], visible: true, ordre: 2,
  },
  {
    titre: 'Scriptorium', categorie: 'sites', statut: 'en-ligne', annee: '2026',
    accroche: 'L’atelier d’écriture où chaque livre choisit sa façon d’être écrit, puis se met en page tout seul.',
    description: 'Scriptorium est un atelier d’écriture qui tient dans le navigateur. On y écrit des romans SMS en bulles, comme sur un téléphone, mais aussi des journaux manuscrits, des livres ensorcelés, des dossiers d’enquête, des labyrinthes à renvois, des palimpsestes, des calligrammes ou des partitions.\n\nL’atelier s’occupe de la mise en page : prêt pour l’impression Amazon KDP, en PDF, en EPUB et même en vidéo MP4. Un roman SMS peut aussi s’écrire comme un script, ligne par ligne, et un guide complet explique toute la syntaxe. Gratuit, sans compte : les livres restent sur l’appareil.',
    points: 'Dix types de livres, du roman SMS au livre anaglyphe\nÉcriture bulle par bulle ou par script\nMise en page Amazon KDP, PDF, EPUB et vidéo MP4\nGuide de l’atelier et prompt prêt pour l’IA\nInstallable comme une application, fonctionne hors ligne\nGratuit, sans compte, les livres restent sur l’appareil',
    plateforme: 'Site web (installable)', technologies: 'HTML, CSS, JavaScript, IndexedDB, PWA',
    lien: 'https://scriptorium.kmauger.com/', libelleLien: 'Voir le site',
    lien2: 'https://scriptorium.kmauger.com/app/', libelleLien2: 'Ouvrir l’atelier',
    image: IMG + 'scriptorium-cover.jpg', captures: [IMG + 'scriptorium-1.jpg', IMG + 'scriptorium-2.jpg', IMG + 'scriptorium-3.jpg', IMG + 'scriptorium-4.jpg'], visible: true, ordre: 3,
  },
  {
    titre: 'Mijote', categorie: 'applications', statut: 'en-ligne', annee: '2026',
    accroche: 'Les repas de la semaine et une liste de courses déjà chiffrée, en une minute. 100 % gratuit.',
    description: 'Mijote planifie les repas sur un calendrier selon le foyer, le régime, les goûts et le budget, puis prépare la liste de courses en mettant chaque article dans le magasin où il est le moins cher.\n\nLes prix viennent de relevés réels en magasin, avec la photo du paquet exact. 2 660 recettes détaillées pas à pas, un mode cuisine avec minuteurs, un frigo anti-gaspi et des foyers partagés par code pour cuisiner à plusieurs.',
    points: 'Repas planifiés sur un calendrier, menus d’événements (anniversaire, Noël, brunch…)\nListe de courses chiffrée, comparée entre plusieurs magasins\nPrix réels relevés en magasin (Open Prices), avec la photo du paquet exact\n2 660 recettes rédigées pas à pas, mode cuisine avec minuteurs\nFrigo anti-gaspi : recettes avec ce qu’il reste, en texte ou en photo\nFoyers partagés par code : mêmes repas et même liste à plusieurs',
    plateforme: 'Web et Android', technologies: 'HTML, CSS, JavaScript, Firebase, Capacitor',
    lien: 'https://mijote.kmauger.com/', libelleLien: 'Ouvrir Mijote (web)',
    lien2: TELECHARGEMENTS + 'Mijote.apk', libelleLien2: 'Télécharger l’APK Android',
    image: IMG + 'mijote-cover.jpg', captures: [IMG + 'mijote-1.jpg', IMG + 'mijote-2.jpg', IMG + 'mijote-3.jpg', IMG + 'mijote-4.jpg', IMG + 'mijote-5.jpg'], visible: true, ordre: 1,
  },
  {
    titre: 'MARGE', categorie: 'applications', statut: 'en-ligne', annee: '2026',
    accroche: 'Ton argent, ta liberté : le budget du mois en un coup d’œil, sans compte bancaire connecté ni publicité.',
    description: 'MARGE répond à une seule question : combien il me reste ce mois-ci ? On note ses dépenses et ses revenus en quelques secondes avec un pavé numérique, et l’appli calcule le solde, ce qu’il reste à vivre jusqu’à la fin du mois et le montant disponible par jour.\n\nLes enveloppes préviennent avant qu’une catégorie ne déborde, les opérations récurrentes (loyer, salaire, abonnements) s’ajoutent toutes seules chaque mois, et les analyses montrent où part l’argent et comment il évolue sur six mois. Tout reste sur le téléphone : aucun compte, aucune connexion bancaire, aucune publicité.',
    points: 'Solde, reste à vivre et budget par jour jusqu’à la fin du mois\nEnveloppes par catégorie avec alertes avant le dépassement\nOpérations récurrentes ajoutées automatiquement chaque mois\nAnalyses : répartition par catégorie et évolution sur 6 mois\nCatégories personnalisées, recherche et filtres\nExport CSV pour Excel et sauvegarde complète en un fichier\n100 % hors ligne : aucune donnée ne quitte le téléphone',
    plateforme: 'Android', technologies: 'HTML, CSS, JavaScript, IndexedDB, Capacitor',
    lien: TELECHARGEMENTS + 'MARGE.apk', libelleLien: 'Télécharger l’APK Android',
    image: IMG + 'marge-cover.jpg', captures: [IMG + 'marge-1.jpg', IMG + 'marge-2.jpg', IMG + 'marge-3.jpg', IMG + 'marge-4.jpg', IMG + 'marge-5.jpg'], visible: true, ordre: 2,
  },
  {
    titre: 'Arpent', categorie: 'applications', statut: 'beta', annee: '2026',
    accroche: 'Le logiciel Windows gratuit pour ouvrir, nettoyer et transformer en vraies surfaces les nuages de points des scanners laser.',
    description: 'Arpent est né sur le terrain : relever un bâtiment ou un chantier au scanner laser produit des millions de points qu’il faut ensuite ouvrir, nettoyer et exploiter, souvent avec des logiciels lourds et coûteux. Arpent lit directement les formats des scanners, y compris les projets Autodesk ReCap (.rcp et .rcs) sans avoir ReCap, les fichiers E57, LAS/LAZ, PTX, PLY ou XYZ, et affiche des dizaines de millions de points avec fluidité.\n\nLe nettoyage tient en un clic : Arpent repère le bruit, les points isolés, les points trop lointains et même les passants ou les véhicules qui ont traversé le relevé, en croisant les différentes stations de scan. On vérifie l’aperçu en orange, on supprime, et la gomme permet les retouches à la main sans traverser les murs.\n\nLe nuage nettoyé devient ensuite un vrai maillage : des surfaces continues texturées par les photos des stations, exportables en OBJ pour Blender, SketchUp, 3ds Max ou Navisworks. Une vue photo permet aussi de se placer à chaque station pour voir et mesurer directement sur l’image. Tout s’enregistre dans un seul fichier projet .arpent.',
    points: 'Ouvre les projets ReCap (.rcp, .rcs) sans Autodesk ReCap\nE57, LAS, LAZ, PTX, PLY, PCD, OBJ, PTS, XYZ, TXT, CSV\nNettoyage automatique : bruit, isolés, passants, points lointains\nGomme et sélections qui ne traversent pas les murs\nSurfaces texturées par les photos des scans, export OBJ\nVue photo depuis chaque station, avec mesures sur l’image\nMesures de distances et coordonnées, boîte de coupe, export LAS\nSurfaces en mode maquette (murs et sols plans) et export IFC pour Revit\nProjets .arpent : tout le travail dans un seul fichier\nInstallateur avec mise à jour automatique des versions précédentes',
    plateforme: 'Windows 10 et 11 (64 bits)', technologies: 'C++20, OpenGL 4.6, Dear ImGui',
    lien: TELECHARGEMENTS + 'Arpent_Setup.exe', libelleLien: 'Télécharger l’installateur Windows (v0.9.0 · 9 Mo)',
    image: IMG + 'arpent-cover.jpg', captures: [IMG + 'arpent-1.jpg', IMG + 'arpent-2.jpg', IMG + 'arpent-3.jpg', IMG + 'arpent-4.jpg', IMG + 'arpent-5.jpg'], visible: true, ordre: 3,
  },
  {
    titre: 'PitWall', categorie: 'applications', statut: 'beta', annee: '2026',
    accroche: 'Un dashboard de télémétrie gratuit et entièrement personnalisable pour les jeux de course.',
    description: 'PitWall transforme un téléphone ou une tablette en écran de bord : régime moteur, rapport, chronos, delta, pneus, essence, ERS… L’appli se connecte à la console par son adresse IP et affiche la télémétrie du jeu en direct.\n\nL’éditeur est totalement libre : chaque widget se place, se redimensionne et se superpose au doigt, sans limite de nombre. On crée autant de dashboards qu’on veut, utilisables avec tous les jeux, et on les partage en fichier.',
    points: 'Gran Turismo 7 et Sport (PS5 et PS4), F1 23 à 25, Forza, DiRT Rally\n14 types de widgets et une centaine de données\nWidgets illimités, superposables et redimensionnables\nPlusieurs pages à faire défiler en course\nExport et import des dashboards en fichier\nDiagnostic qui explique ce qui bloque la connexion',
    plateforme: 'Android', technologies: 'Flutter, Dart',
    lien: 'https://studio-prism.com/telechargements/PitWall.apk', libelleLien: 'Télécharger l’APK',
    image: IMG + 'pitwall-cover.jpg', captures: [IMG + 'pitwall-1.jpg', IMG + 'pitwall-2.jpg', IMG + 'pitwall-3.jpg', IMG + 'pitwall-4.jpg', IMG + 'pitwall-5.jpg', IMG + 'pitwall-6.jpg'], visible: true, ordre: 3,
  },
  {
    titre: 'Clé de 12', categorie: 'applications', statut: 'prive', annee: '2026',
    accroche: 'L’appli d’un atelier mécanique : clients, véhicules, interventions et rappels d’entretien.',
    description: 'Née d’un simple classeur de suivi d’atelier, Clé de 12 rassemble tout le quotidien d’un garage dans le téléphone : fiches clients et véhicules, interventions à plusieurs prestations, tableau de bord du chiffre d’affaires et des pièces, et un historique complet de l’activité, mois par mois ou sur la période de son choix.\n\nL’appli calcule seule les prochains entretiens (vidange, révision, distribution, freins) d’après l’historique et le kilométrage, envoie des notifications et synchronise ses rendez-vous avec Google Agenda. Les données restent sur le téléphone, avec une sauvegarde complète en un fichier.',
    points: 'Clients, véhicules et interventions\nHistorique de l’activité par mois ou par période\nRecherche avancée et filtres combinables\nRappels d’entretien automatiques, au mois ou au kilomètre\nRendez-vous synchronisés avec Google Agenda\nNotifications sur le téléphone\nSauvegarde et restauration complètes',
    plateforme: 'Android', technologies: 'HTML, JavaScript, Android',
    lien: '', libelleLien: '',
    image: IMG + 'cle12-cover.jpg', captures: [IMG + 'cle12-1.jpg', IMG + 'cle12-2.jpg', IMG + 'cle12-3.jpg', IMG + 'cle12-4.jpg'], visible: true, ordre: 4,
  },
];

export const STATUTS_PROJET = { 'en-ligne': 'En ligne', beta: 'Bêta', dev: 'En développement', prive: 'Usage privé' };

const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = t => esc(t).replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const para = t => String(t || '').split(/\n{2,}/).filter(p => p.trim()).map(p => `<p>${fmt(p)}</p>`).join('');
const lienSur = u => /^(https?:\/\/|assets\/telechargements\/)/i.test(u || '') ? u : '';
export const slug = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let categories = [], realisations = [];
function preparer(cats, reals) {
  categories = cats.map(c => ({ ...c, slug: slug(c.titre) || c.id }));
  realisations = reals.map(r => ({ ...r, slug: slug(r.titre) || r.id }));
}
preparer(CATEGORIES_ORIGINE, REALISATIONS_ORIGINE);

// ---------------------------------------------------------------- Nouveautés pas encore dans la base
// Tant que l'espace de gestion n'a pas écrit la mise à jour v4 dans la base (contenu/liens.majContenu < 4),
// le site affiche quand même Scriptorium et les liens de Mijote. Ensuite, seule la base fait foi.
// Liens morts remplacés partout (base comprise) : l'APK de Mijote n'a jamais été publié sur GitHub.
const LIENS_CORRIGES = {
  'https://github.com/Kmauger18/mijote/releases/latest/download/Mijote.apk': TELECHARGEMENTS + 'Mijote.apk',
};
const norm = t => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
const origine = t => REALISATIONS_ORIGINE.find(x => norm(x.titre) === norm(t));
// Ajoute à la suite d'une catégorie un projet d'origine absent de la base
function ajouterOrigine(cats, out, titre) {
  const o = origine(titre);
  if (!o || out.some(x => norm(x.titre) === norm(titre))) return;
  const catOrigine = CATEGORIES_ORIGINE.find(c => c.id === o.categorie);
  const cat = cats.find(c => norm(c.titre) === norm(catOrigine?.titre));
  if (cat) out.push({ ...o, id: 'origine-' + slug(titre), categorie: cat.id, ordre: Math.max(0, ...out.filter(x => x.categorie === cat.id).map(x => Number(x.ordre) || 0)) + 1 });
}
export function completerProjets(cats, reals, majContenu = 0) {
  const out = reals.map(x => ({ ...x }));
  for (const x of out) for (const k of ['lien', 'lien2']) if (LIENS_CORRIGES[x[k]]) x[k] = LIENS_CORRIGES[x[k]];
  // Sous-domaines : les anciennes adresses github.io encore en base pointent vers *.kmauger.com
  const SOUS_DOMAINES = [['https://kmauger18.github.io/mijote/', 'https://mijote.kmauger.com/'], ['https://kmauger18.github.io/Scriptorium/', 'https://scriptorium.kmauger.com/']];
  for (const x of out) for (const k of ['lien', 'lien2']) for (const [a, b] of SOUS_DOMAINES) if (typeof x[k] === 'string' && x[k].startsWith(a)) x[k] = b + x[k].slice(a.length);
  // Clé de 12 (v1.6) : historique de l'activité et 4e capture, ajoutés tant que la base ne les a pas
  const cle = out.find(r => norm(r.titre) === 'cle de 12'), cleO = origine('Clé de 12');
  if (cle && cleO) {
    const caps = Array.isArray(cle.captures) ? cle.captures.slice() : [];
    if (caps.length && !caps.some(u => /cle12-4\.jpg/.test(u))) cle.captures = [...caps, caps[0].replace(/cle12-\d\.jpg/, 'cle12-4.jpg')];
    if (cle.points && !/historique/i.test(cle.points)) cle.points = cle.points.replace(/^([^\n]*\n?)/, '$1Historique de l’activité par mois ou par période\n').replace(/\n\n/g, '\n');
    if (cle.description && !/historique complet/i.test(cle.description)) cle.description = cle.description.replace('tableau de bord du chiffre d’affaires et des pièces.', 'tableau de bord du chiffre d’affaires et des pièces, et un historique complet de l’activité, mois par mois ou sur la période de son choix.');
  }
  // MARGE et Arpent : affichés tant que l'espace de gestion ne les a pas enregistrés dans la base
  ajouterOrigine(cats, out, 'MARGE');
  ajouterOrigine(cats, out, 'Arpent');
  if ((Number(majContenu) || 0) >= 4) return out.sort((a, b) => (Number(a.ordre) || 0) - (Number(b.ordre) || 0));
  ajouterOrigine(cats, out, 'Scriptorium');
  const mij = origine('Mijote'), x = out.find(r => norm(r.titre) === 'mijote');
  if (mij && x) {
    if (!x.lien) Object.assign(x, { lien: mij.lien, libelleLien: mij.libelleLien });
    if (!x.lien2) Object.assign(x, { lien2: mij.lien2, libelleLien2: mij.libelleLien2 });
    if (x.statut === 'beta') x.statut = mij.statut;
    if (x.plateforme === 'Android') x.plateforme = mij.plateforme;
    if (x.technologies === 'HTML, CSS, JavaScript, Capacitor') x.technologies = mij.technologies;
    if (/1 187 recettes/.test(x.points || '')) x.points = mij.points;
    if (/Plus de 1 100 recettes/.test(x.description || '')) x.description = mij.description;
  }
  return out.sort((a, b) => (Number(a.ordre) || 0) - (Number(b.ordre) || 0));
}

export function lienProjet(r) { const c = categories.find(x => x.id === r.categorie); return c ? `projets/${c.slug}/${r.slug}/` : 'projets/'; }
const route = () => (typeof document !== 'undefined' && document.body.dataset.route) || '';
const deCategorie = c => realisations.filter(r => r.categorie === c.id);
const pluriel = n => n === 0 ? 'Bientôt' : `${n} projet${n > 1 ? 's' : ''}`;
const visuel = (src, alt, titre) => src ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy">` : `<div class="tile-type">${esc(titre)}</div>`;

function carteProjet(r) {
  return `<a class="project-card" href="${esc(lienProjet(r))}">
    <div class="tile">${visuel(r.image, r.titre, r.titre)}</div>
    <div class="card-meta"><span class="card-title">${esc(r.titre)}</span><span class="num">${esc(STATUTS_PROJET[r.statut] || '')}</span></div>
    ${r.accroche ? `<p class="desc">${fmt(r.accroche)}</p>` : ''}
    <span class="link">Découvrir le projet →</span>
  </a>`;
}

function rendreCategories() {
  const el = document.getElementById('liste-projets');
  if (!el) return;
  el.innerHTML = categories.map((c, i) => {
    const n = deCategorie(c).length;
    return `<a class="project-card" href="projets/${esc(c.slug)}/">
      <div class="tile">${visuel(c.image, c.titre, c.titre)}</div>
      <div class="card-meta"><span class="card-title">${esc(c.titre)}</span><span class="num">${String(i + 1).padStart(2, '0')} · ${pluriel(n)}</span></div>
      ${c.description ? `<p class="desc">${fmt(c.description)}</p>` : ''}
    </a>`;
  }).join('') || '<p class="soon">Les projets arrivent bientôt.</p>';
}

function rendreCategorie() {
  const m = route().match(/^projets\/([^/]+)$/), el = document.getElementById('page-categorie');
  if (!m || !el) return;
  const c = categories.find(x => x.slug === decodeURIComponent(m[1]));
  if (!c) { el.innerHTML = `<section class="wrap page-hero"><a class="back" href="projets/">← Projets numériques</a><h1 class="display">Catégorie<br><em>introuvable.</em></h1></section>`; return; }
  document.title = c.titre + ' — KMAUGER.';
  const liste = deCategorie(c);
  el.innerHTML = `
    <section class="wrap page-hero">
      <a class="back" href="projets/">← Projets numériques</a>
      <div class="eyebrow">Projets numériques</div>
      <h1 class="display">${esc(c.titre)}<em>.</em></h1>
      ${c.description ? `<p class="lead">${fmt(c.description)}</p>` : ''}
    </section>
    <section class="wrap content">
      ${liste.length ? `<div class="grid3 projects">${liste.map(carteProjet).join('')}</div>`
        : `<div class="soon-block"><p class="soon-title">Rien ici pour le moment.</p><p class="soon">Les premiers projets de cette catégorie sont en préparation. Suis leur avancée sur <a href="contact/">mes réseaux</a>.</p></div>`}
      ${categories.length > 1 ? `<div class="other-cats"><span class="eyebrow">Autres catégories</span>${categories.filter(x => x.id !== c.id).map(x => `<a href="projets/${esc(x.slug)}/">${esc(x.titre)} →</a>`).join('')}</div>` : ''}
    </section>`;
}

function rendreProjet() {
  const m = route().match(/^projets\/[^/]+\/([^/]+)$/), el = document.getElementById('page-projet');
  if (!m || !el) return;
  const r = realisations.find(x => x.slug === decodeURIComponent(m[1]));
  if (!r) { el.innerHTML = `<section class="wrap page-hero"><a class="back" href="projets/">← Projets numériques</a><h1 class="display">Projet<br><em>introuvable.</em></h1></section>`; return; }
  const c = categories.find(x => x.id === r.categorie);
  document.title = r.titre + ' — KMAUGER.';
  const lien = lienSur(r.lien), lien2 = lienSur(r.lien2);
  // Fichiers à télécharger (APK Android, archive Windows) : flèche ↓ et téléchargement direct
  const estApk = u => /\.(apk|zip)(\?|$)/i.test(u);
  const dl = u => estApk(u) ? (u.startsWith(TELECHARGEMENTS) ? ` download="${esc(u.split('/').pop())}"` : '') + (/\.apk(\?|$)/i.test(u) ? ' type="application/vnd.android.package-archive"' : ' type="application/zip"') : ' target="_blank" rel="noopener"';
  const captures = (r.captures || []).filter(Boolean);
  const points = String(r.points || '').split('\n').map(s => s.trim()).filter(Boolean);
  const infos = [['Catégorie', c?.titre], ['Plateforme', r.plateforme], ['Technologies', r.technologies], ['Année', r.annee], ['Statut', STATUTS_PROJET[r.statut]]].filter(([, v]) => v);
  const autres = c ? deCategorie(c).filter(x => x.slug !== r.slug) : [];
  el.innerHTML = `
    <section class="wrap project-page">
      <a class="back" href="${c ? `projets/${esc(c.slug)}/` : 'projets/'}">← ${esc(c?.titre || 'Projets numériques')}</a>
      <div class="project-head">
        <div>
          <div class="eyebrow">${esc([c?.titre, r.plateforme].filter(Boolean).join(' · '))}</div>
          <h1 class="book-title">${esc(r.titre)}</h1>
          ${STATUTS_PROJET[r.statut] ? `<span class="pill ${r.statut === 'en-ligne' ? 'disponible' : ''}">${STATUTS_PROJET[r.statut]}</span>` : ''}
          ${r.accroche ? `<p class="project-hook">${fmt(r.accroche)}</p>` : ''}
          ${lien || lien2 ? `<div class="project-liens">
            ${lien ? `<a class="btn btn-solid" href="${esc(lien)}"${dl(lien)}>${esc(r.libelleLien || 'Voir le projet')} <span>${estApk(lien) ? '↓' : '↗'}</span></a>` : ''}
            ${lien2 ? `<a class="btn" href="${esc(lien2)}"${dl(lien2)}>${esc(r.libelleLien2 || 'Voir aussi')} <span>${estApk(lien2) ? '↓' : '↗'}</span></a>` : ''}
          </div>` : ''}
        </div>
      </div>
      ${r.image ? `<div class="project-hero"><img src="${esc(r.image)}" alt="${esc(r.titre)}"></div>` : ''}
      <div class="project-body">
        <div class="book-desc">${para(r.description)}</div>
        <aside>
          ${points.length ? `<div class="eyebrow">Points forts</div><ul class="points">${points.map(p => `<li>${fmt(p)}</li>`).join('')}</ul>` : ''}
          ${infos.length ? `<dl class="book-infos single">${infos.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : ''}
        </aside>
      </div>
      ${captures.length ? `<div class="eyebrow" style="margin-top:60px">En images</div>
        <div class="captures">${captures.map((src, i) => `<button type="button" class="capture" data-i="${i}"><img src="${esc(src)}" alt="Capture ${i + 1} de ${esc(r.titre)}" loading="lazy"></button>`).join('')}</div>` : ''}
    </section>
    ${autres.length ? `<section class="wrap content more-books"><div class="eyebrow">${esc(c.titre)}</div><h2 class="section-title">Autres projets</h2>
      <div class="grid3 projects" style="margin-top:30px">${autres.slice(0, 3).map(carteProjet).join('')}</div></section>` : ''}`;
  // Visionneuse des captures
  el.querySelectorAll('.capture').forEach(b => b.onclick = () => ouvrirCapture(captures, +b.dataset.i, r.titre));
}

let visionneuse;
function ouvrirCapture(liste, i, titre) {
  if (!visionneuse) {
    visionneuse = document.createElement('div');
    visionneuse.className = 'lightbox';
    visionneuse.innerHTML = '<button type="button" class="lb-close" aria-label="Fermer">✕</button><button type="button" class="lb-prev" aria-label="Précédente">‹</button><figure><img alt=""><figcaption></figcaption></figure><button type="button" class="lb-next" aria-label="Suivante">›</button>';
    document.body.appendChild(visionneuse);
    visionneuse.addEventListener('click', e => { if (e.target === visionneuse || e.target.classList.contains('lb-close')) fermer(); });
    document.addEventListener('keydown', e => { if (visionneuse.hidden) return; if (e.key === 'Escape') fermer(); if (e.key === 'ArrowLeft') visionneuse.prev(); if (e.key === 'ArrowRight') visionneuse.next(); });
  }
  const montrer = k => { i = (k + liste.length) % liste.length; visionneuse.querySelector('img').src = liste[i]; visionneuse.querySelector('figcaption').textContent = `${titre} · ${i + 1} / ${liste.length}`; };
  visionneuse.prev = () => montrer(i - 1); visionneuse.next = () => montrer(i + 1);
  visionneuse.querySelector('.lb-prev').onclick = visionneuse.prev; visionneuse.querySelector('.lb-next').onclick = visionneuse.next;
  visionneuse.hidden = false; document.body.classList.add('lb-open'); montrer(i);
  function fermer() { visionneuse.hidden = true; document.body.classList.remove('lb-open'); }
}

function toutRendre() { rendreCategories(); rendreCategorie(); rendreProjet(); }
export function definirProjets(cats, reals) { preparer(cats, reals); toutRendre(); window.dispatchEvent(new Event('km:donnees')); }
export const projetsCourants = () => ({ categories, realisations });
export { carteProjet, STATUTS_PROJET as STATUTS };
if (typeof document !== 'undefined') toutRendre();
