// Contenu géré depuis l'espace de gestion (dépôt kmauger_gestion, base Firebase).
// Tant que Firebase n'est pas configuré ou que la base est vide, le site garde
// le contenu écrit dans index.html : ce fichier ne change alors rien.
import { firebaseConfig, firebaseActif, FIREBASE_SDK } from '../../firebase-config.js?v=202612030950';
import { definirLivres } from './livres.js?v=202612030950';
import { definirProjets, completerProjets } from './projets.js?v=202612030950';
import { definirAlbums, definirPhotos } from './albums.js?v=202612030950';
import './enrichi.js?v=202612030950';

const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// *mot* → italique, retour à la ligne → <br>
const fmt = t => esc(t).replace(/\*([^*\n]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
const para = t => String(t || '').split(/\n{2,}/).map(p => `<p>${fmt(p)}</p>`).join('');
const $$ = s => [...document.querySelectorAll(s)];
const lienSur = u => /^(https?:\/\/|mailto:)/i.test(u || '') ? u : '';

export const CATEGORIES_PHOTO = { paysages: 'Paysages', lumieres: 'Lumières', atmospheres: 'Atmosphères', portraits: 'Portraits', macro: 'Macro', urbain: 'Urbain', autres: 'Autres' };

// ---------------------------------------------------------------- Textes, liens, images
// Anciennes formulations remplacées dans le site : ignorées si la base les contient encore
// (l'espace de gestion les met à jour à sa prochaine ouverture, sans toucher aux textes personnalisés)
const TEXTES_REMPLACES = {"accueil_eyebrow": "Univers créatif · Bienvenue", "accueil_titre": "Des idées.\n*Des univers.*\nUne signature.", "accueil_intro": "Je suis Kéliann Mauger. J’explore différentes formes de création, de l’écriture à l’image, du numérique au costume. Voici mon univers.", "accueil_bouton": "Découvrir mon univers", "accueil_image_tag": "KMAUGER. — Univers créatif", "accueil_citation": "« Créer, explorer, raconter. »", "accueil_citation_sous": "Une identité · Plusieurs passions", "accueil_univers_eyebrow": "Explorer", "accueil_univers_titre": "Mes univers", "accueil_chiffres_eyebrow": "En quelques chiffres", "accueil_edito_eyebrow": "Au-delà du portfolio", "accueil_edito": "Un espace pour présenter ce que je crée, partager ce qui m’inspire et faire découvrir les coulisses de chaque projet. Bienvenue dans mon monde.", "accueil_cta_titre": "Une idée, un projet,\n*une collaboration ?*", "accueil_cta_texte": "Parlons-en : chaque nouvelle rencontre est le début d’une nouvelle histoire.", "accueil_cta_bouton": "Me contacter", "apropos_eyebrow": "Derrière la signature", "apropos_titre": "Enchanté,\n*moi c’est Kéliann.*", "apropos_intro": "Créativité, curiosité et envie d’explorer différents moyens de donner vie aux idées.", "apropos_bloc_eyebrow": "Kéliann Mauger · KMAUGER.", "apropos_bloc_titre": "Plusieurs passions.\nUne même envie de créer.", "apropos_p1": "Je suis Kéliann Mauger. J’ai créé cet espace pour réunir les différents univers qui me passionnent : l’écriture, la photographie, la création numérique et le cosplay.", "apropos_p2": "KMAUGER. est à la fois un portfolio et un lieu de partage. J’y présente mes réalisations, mes expérimentations et les projets qui évoluent au fil du temps.", "apropos_chiffres_eyebrow": "En quelques chiffres", "apropos_valeurs_eyebrow": "Ce qui m’anime", "apropos_v1_titre": "Curiosité", "apropos_v1_texte": "Apprendre en faisant : chaque nouveau projet est l’occasion d’explorer un outil, une technique ou un genre.", "apropos_v2_titre": "Exigence", "apropos_v2_texte": "Soigner les détails, du choix d’un mot à l’alignement d’un pixel.", "apropos_v3_titre": "Partage", "apropos_v3_texte": "Montrer les coulisses autant que le résultat, pour inspirer et échanger.", "apropos_univers_eyebrow": "Mes univers", "contact_eyebrow": "Entrer en contact", "contact_titre": "Une idée ?\n*Parlons-en.*", "contact_intro": "Une question, une proposition, une collaboration ou simplement l’envie d’échanger autour d’un projet ? Retrouve-moi sur mes réseaux.", "contact_raisons_eyebrow": "Pourquoi m’écrire", "contact_r4_texte": "Un avis, une suggestion, ou juste l’envie de dire bonjour.", "contact_bloc_eyebrow": "Restons connectés", "contact_bloc_titre": "Créons quelque\nchose ensemble."};
function appliquerTextes(t) {
  $$('[data-cms]').forEach(el => {
    const v = t[el.dataset.cms];
    if (typeof v === 'string' && v === TEXTES_REMPLACES[el.dataset.cms]) return;
    if (typeof v === 'string' && v.trim()) el.innerHTML = fmt(v);
  });
}
function appliquerLiens(l) {
  const em = document.querySelector('[data-legal-email]'); if (em && (l.email || '').trim()) em.innerHTML = ' ou par e-mail : <a href="mailto:' + esc(l.email.trim()) + '">' + esc(l.email.trim()) + '</a>';
  $$('[data-lien]').forEach(a => {
    const cle = a.dataset.lien;
    const v = (l[cle] || '').trim();
    if (cle === 'email') { if (v) { a.hidden = false; a.href = 'mailto:' + v; } return; }
    if (lienSur(v)) a.href = v;
  });
}
function appliquerImage(cle, src) {
  $$(`[data-img="${cle}"]`).forEach(img => {
    img.src = src;
    if (cle === 'apropos_portrait') img.classList.add('portrait');
  });
}

// ---------------------------------------------------------------- Listes
function rendreCosplays(el, cosplays) {
  el.innerHTML = cosplays.length ? cosplays.map(c => `
    <article class="project">
      <div class="tile tall">${c.image ? `<img src="${esc(c.image)}" alt="${esc(c.titre)}" loading="lazy">` : `<div class="tile-type">${esc(c.titre)}</div>`}</div>
      <div class="card-meta"><span class="card-title">${esc(c.titre)}</span><span class="num">${esc(c.annee || '')}</span></div>
      ${c.univers ? `<p class="book-meta">${esc(c.univers)}</p>` : ''}
      ${c.description ? `<p class="desc">${fmt(c.description)}</p>` : ''}
    </article>`).join('') : '<p class="soon">Les premières réalisations arrivent bientôt.</p>';
  window.dispatchEvent(new Event('km:donnees'));
}

// ---------------------------------------------------------------- Lancement
async function demarrer() {
  if (!firebaseActif) return;
  const [appMod, fsMod] = await Promise.all([
    import(`${FIREBASE_SDK}/firebase-app.js`),
    import(`${FIREBASE_SDK}/firebase-firestore-lite.js`),
  ]);
  const fs = fsMod.getFirestore(appMod.initializeApp(firebaseConfig));
  const { doc, getDoc, getDocs, collection, query, where } = fsMod;

  window.KM_hd = async id => { const s = await getDoc(doc(fs, 'photos_hd', id)); return s.exists() ? s.data().data : ''; };
  const visibles = async col => (await getDocs(query(collection(fs, col), where('visible', '==', true))))
    .docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => (a.ordre || 0) - (b.ordre || 0));

  const [textes, liens] = await Promise.all(['textes', 'liens'].map(id => getDoc(doc(fs, 'contenu', id))));
  // Base pas encore remplie depuis l'espace de gestion : on garde le contenu de la page
  if (!textes.exists()) return;
  appliquerTextes(textes.data());
  window.dispatchEvent(new Event('km:donnees'));
  if (liens.exists()) appliquerLiens(liens.data());

  getDocs(collection(fs, 'images')).then(s => s.forEach(d => { const v = d.data().data; if (v) appliquerImage(d.id, v); }))
    .catch(e => console.warn('Images non chargées', e));

  // Livres : utilisés sur toutes les pages (accueil, fiche, à propos…)
  visibles('livres').then(definirLivres).catch(e => console.warn('Livres non chargés', e));
  const listes = [
    ['liste-cosplay', 'cosplays', rendreCosplays],
  ];
  // Photographie : albums et photos (utilisés aussi par l'accueil et « À propos »)
  Promise.all([visibles('albums').catch(e => { console.warn('Albums non chargés', e); return null; }), visibles('photos')])
    .then(([al, ph]) => { if (al && al.length) definirAlbums(al); if (ph.length || (al && al.length)) definirPhotos(ph); })
    .catch(e => console.warn('Photos non chargées', e));
  // Projets : catégories (collection « projets ») et projets (collection « realisations »)
  Promise.all([visibles('projets'), visibles('realisations')])
    .then(([cats, reals]) => { if (cats.length && reals.length) definirProjets(cats, completerProjets(cats, reals, liens.exists() ? liens.data().majContenu : 0)); })
    .catch(e => console.warn('Projets non chargés', e));

  await Promise.all(listes.map(async ([idEl, col, rendre]) => {
    const el = document.getElementById(idEl);
    if (!el) return;
    try { rendre(el, await visibles(col)); } catch (e) { console.warn('Contenu « ' + col + ' » non chargé', e); }
  }));
}

demarrer().catch(e => console.warn('Contenu géré non chargé, le contenu de la page est conservé.', e));
