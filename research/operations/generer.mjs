/**
 * Génère, à partir de src/data/enquete.mjs :
 *   - operations/option-google/google-apps-script.gs  (récepteur des réponses : tableur + e-mails)
 *   - operations/_colonnes.json         (utilisé pour construire suivi-collecte.xlsx)
 * Utilisation : node operations/generer.mjs
 */
import { writeFileSync } from 'node:fs';
import { ENQUETE, ZONES, CIBLES_ZONE, CIBLE_TOTALE } from '../src/data/enquete.mjs';

const cols = [
  { key: 'date', header: 'Date' },
  { key: 'semaine', header: 'Semaine' },
  { key: 'zone', header: 'Zone' },
  { key: 'source', header: 'Source (ambassadeur / canal)' },
];
for (const q of ENQUETE.questions) {
  cols.push({ key: `Q${q.n}`, header: `Q${q.n} ${q.short}`, q: q.n });
  if (q.followUp) cols.push({ key: q.followUp.name, header: `Q${q.n}b ${q.followUp.short}` });
}
cols.push({ key: 'temoignage', header: 'Accepte de témoigner' });
writeFileSync(new URL('./_colonnes.json', import.meta.url), JSON.stringify({ cols, ZONES, CIBLES_ZONE, CIBLE_TOTALE, questions: ENQUETE.questions.map(({ n, short, options, label }) => ({ n, short, options, label })) }, null, 2));

// Questionnaire officiel pour la validation côté serveur (module PHP)
const specPhp = {
  target: CIBLE_TOTALE, zones: ZONES, zoneTargets: CIBLES_ZONE,
  testimony: { options: ENQUETE.testimony.options },
  questions: ENQUETE.questions.map((q) => ({ n: q.n, short: q.short, label: q.label, type: q.type, options: q.options ?? [], max: q.max, other: q.other, exclusive: q.exclusive, optional: q.optional, followUp: q.followUp && { when: q.followUp.when, name: q.followUp.name, short: q.followUp.short } })),
};
writeFileSync(new URL('../public/api/enquete-spec.json', import.meta.url), JSON.stringify(specPhp));

const zoneMap = {};
for (const [z, pays] of Object.entries(ZONES)) for (const p of pays) zoneMap[p] = z;

const gs = `/**
 * HATUA Research & Impact · Récepteur de l'enquête « De Kinshasa aux études à l'étranger »
 * (fichier généré par operations/generer.mjs : ne le modifiez pas à la main)
 *
 * Mode d'emploi : operations/00-LISEZ-MOI.md, étape 2.
 * Ce script reçoit chaque questionnaire envoyé depuis la page /enquete/, l'ajoute au tableur
 * (onglet « Réponses »), enregistre les contacts de témoignage à part (onglet « Témoignages »)
 * et envoie un e-mail de notification à l'équipe.
 */

// === À MODIFIER : adresses qui recevront les notifications (séparées par des virgules) ===
var DESTINATAIRES = 'ADRESSE@EXEMPLE.COM';
// true = un e-mail par réponse reçue · false = seulement le résumé hebdomadaire
var EMAIL_PAR_REPONSE = true;

var COLONNES = ${JSON.stringify(cols.map((c) => c.key))};
var ENTETES = ${JSON.stringify(cols.map((c) => c.header))};
var ZONES = ${JSON.stringify(zoneMap, null, 2)};

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var data = JSON.parse((e.parameter && e.parameter.payload) || '{}');
    if (data.kind === 'contact') return enregistrerContact_(data);
    if (data.kind !== 'reponse') return ok_('ignore');
    return enregistrerReponse_(data);
  } catch (err) {
    return ok_('erreur : ' + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return ok_('Récepteur HATUA actif'); }

function enregistrerReponse_(d) {
  var sh = feuille_('Réponses', ENTETES);
  var now = new Date();
  var pays = String(d.Q3 || '').split(' : ')[0];
  var ligne = COLONNES.map(function (k) {
    if (k === 'date') return Utilities.formatDate(now, 'Europe/Paris', 'yyyy-MM-dd');
    if (k === 'semaine') return semaineIso_(now);
    if (k === 'zone') return ZONES[pays] || 'Autres';
    return clean_(d[k]);
  });
  sh.appendRow(ligne);
  if (EMAIL_PAR_REPONSE && DESTINATAIRES.indexOf('EXEMPLE.COM') < 0) {
    var n = sh.getLastRow() - 1;
    var corps = ENTETES.map(function (h, i) { return h + ' : ' + ligne[i]; }).join('\\n');
    MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · nouvelle réponse n° ' + n, 'Réponse n° ' + n + ' reçue.\\n\\n' + corps);
  }
  return ok_('ok');
}

function enregistrerContact_(d) {
  var sh = feuille_('Témoignages', ['Date', 'Choix', 'Contact (conservé séparément des réponses)']);
  sh.appendRow([Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd'), clean_(d.temoignage), clean_(d.contact)]);
  if (DESTINATAIRES.indexOf('EXEMPLE.COM') < 0) {
    MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · un jeune propose de témoigner', 'Choix : ' + clean_(d.temoignage) + '\\nContact : ' + clean_(d.contact));
  }
  return ok_('ok');
}

/** Résumé hebdomadaire : à programmer (Déclencheurs > Ajouter > resumeHebdo > hebdomadaire). */
function resumeHebdo() {
  var sh = SpreadsheetApp.getActive().getSheetByName('Réponses');
  if (!sh || sh.getLastRow() < 2) { MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · résumé hebdomadaire', 'Aucune réponse pour le moment.'); return; }
  var vals = sh.getDataRange().getValues();
  var h = vals[0], iDate = h.indexOf('Date'), iZone = h.indexOf('Zone'), iGenre = h.indexOf('Q1 Genre');
  var seuil = new Date(); seuil.setDate(seuil.getDate() - 7);
  var total = vals.length - 1, sem = 0, z = {}, g = {};
  for (var i = 1; i < vals.length; i++) {
    var dt = new Date(vals[i][iDate]);
    if (dt >= seuil) sem++;
    z[vals[i][iZone]] = (z[vals[i][iZone]] || 0) + 1;
    g[vals[i][iGenre]] = (g[vals[i][iGenre]] || 0) + 1;
  }
  var txt = 'Total : ' + total + ' / ${CIBLE_TOTALE} · cette semaine : ' + sem + '\\n\\nPar zone :\\n';
  for (var k in z) txt += ' - ' + k + ' : ' + z[k] + '\\n';
  txt += '\\nPar genre :\\n';
  for (var k2 in g) txt += ' - ' + k2 + ' : ' + g[k2] + '\\n';
  txt += '\\nDétail et alertes d\\'équilibre : onglet « Suivi » du tableur.';
  MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · résumé hebdomadaire (' + total + ' / ${CIBLE_TOTALE})', txt);
}

function feuille_(nom, entetes) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(nom);
  if (!sh) { sh = ss.insertSheet(nom); }
  if (sh.getLastRow() === 0) { sh.appendRow(entetes); sh.setFrozenRows(1); sh.getRange(1, 1, 1, entetes.length).setFontWeight('bold'); }
  if (nom === 'Témoignages') sh.getRange('C:C').setNumberFormat('@'); // contacts en texte (numéros avec +)
  return sh;
}
function clean_(v) { return String(v == null ? '' : v).replace(/^(=|@|[+\\-](?![\\d\\s]))/, "'$1").slice(0, 2000); }
function semaineIso_(d) {
  var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  var jour = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - jour);
  var an = t.getUTCFullYear(), debut = new Date(Date.UTC(an, 0, 1));
  var s = Math.ceil(((t - debut) / 86400000 + 1) / 7);
  return an + '-S' + (s < 10 ? '0' + s : s);
}
function ok_(msg) { return ContentService.createTextOutput(msg); }
`;
writeFileSync(new URL('./option-google/google-apps-script.gs', import.meta.url), gs);
console.log('colonnes :', cols.length);
