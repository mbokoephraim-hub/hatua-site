/**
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

var COLONNES = ["date","semaine","zone","source","Q1","Q2","Q3","Q4","Q5","Q6","Q7","Q8","Q9","Q10","Q11","Q12","Q13","Q14","Q15","Q16","Q17","Q18","Q19","Q19b","Q20","Q21","Q22","Q23","Q24","Q25","Q26","Q27","Q28","Q29","Q30","temoignage"];
var ENTETES = ["Date","Semaine","Zone","Source (ambassadeur / canal)","Q1 Genre","Q2 Âge","Q3 Pays","Q4 Année de départ","Q5 Situation","Q6 Niveau d’études","Q7 Type d’école","Q8 Section humanités","Q9 Examen d’État","Q10 Accompagnement orientation","Q11 Raisons du départ","Q12 Influences","Q13 Domaine d’études","Q14 Lien domaine/section","Q15 Niveau d’information","Q16 Niveau suffisant","Q17 Matières à écart","Q18 Méthodes difficiles","Q19 Langue obstacle","Q19b Langue des cours","Q20 Difficultés 1re année","Q21 Ressenti psychologique","Q22 Soutien","Q23 Délai d’adaptation","Q24 Parcours","Q25 Raison réorientation/abandon","Q26 Stage","Q27 Situation professionnelle","Q28 Obstacles emploi","Q29 Si c’était à refaire","Q30 Conseil libre","Accepte de témoigner"];
var ZONES = {
  "France": "Europe",
  "Belgique": "Europe",
  "Suisse": "Europe",
  "Allemagne": "Europe",
  "Royaume-Uni": "Europe",
  "Canada": "Amérique du Nord",
  "États-Unis": "Amérique du Nord",
  "Maroc": "Maghreb",
  "Algérie": "Maghreb",
  "Tunisie": "Maghreb",
  "Afrique du Sud": "Autres",
  "Autre pays": "Autres"
};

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
    var corps = ENTETES.map(function (h, i) { return h + ' : ' + ligne[i]; }).join('\n');
    MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · nouvelle réponse n° ' + n, 'Réponse n° ' + n + ' reçue.\n\n' + corps);
  }
  return ok_('ok');
}

function enregistrerContact_(d) {
  var sh = feuille_('Témoignages', ['Date', 'Choix', 'Contact (conservé séparément des réponses)']);
  sh.appendRow([Utilities.formatDate(new Date(), 'Europe/Paris', 'yyyy-MM-dd'), clean_(d.temoignage), clean_(d.contact)]);
  if (DESTINATAIRES.indexOf('EXEMPLE.COM') < 0) {
    MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · un jeune propose de témoigner', 'Choix : ' + clean_(d.temoignage) + '\nContact : ' + clean_(d.contact));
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
  var txt = 'Total : ' + total + ' / 300 · cette semaine : ' + sem + '\n\nPar zone :\n';
  for (var k in z) txt += ' - ' + k + ' : ' + z[k] + '\n';
  txt += '\nPar genre :\n';
  for (var k2 in g) txt += ' - ' + k2 + ' : ' + g[k2] + '\n';
  txt += '\nDétail et alertes d\'équilibre : onglet « Suivi » du tableur.';
  MailApp.sendEmail(DESTINATAIRES, 'Enquête HATUA · résumé hebdomadaire (' + total + ' / 300)', txt);
}

function feuille_(nom, entetes) {
  var ss = SpreadsheetApp.getActive();
  var sh = ss.getSheetByName(nom);
  if (!sh) { sh = ss.insertSheet(nom); }
  if (sh.getLastRow() === 0) { sh.appendRow(entetes); sh.setFrozenRows(1); sh.getRange(1, 1, 1, entetes.length).setFontWeight('bold'); }
  if (nom === 'Témoignages') sh.getRange('C:C').setNumberFormat('@'); // contacts en texte (numéros avec +)
  return sh;
}
function clean_(v) { return String(v == null ? '' : v).replace(/^(=|@|[+\-](?![\d\s]))/, "'$1").slice(0, 2000); }
function semaineIso_(d) {
  var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  var jour = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - jour);
  var an = t.getUTCFullYear(), debut = new Date(Date.UTC(an, 0, 1));
  var s = Math.ceil(((t - debut) / 86400000 + 1) / 7);
  return an + '-S' + (s < 10 ? '0' + s : s);
}
function ok_(msg) { return ContentService.createTextOutput(msg); }
