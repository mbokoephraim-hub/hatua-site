/**
 * Réglages de la page /enquete/.
 * ENQUETE_OUVERTE : false = la page affiche « ouverture imminente » et l'envoi est bloqué
 *                   (sauf pour les tests : adresse /enquete/?s=test). Passer à true pour lancer l'enquête.
 * Les réponses sont reçues par le module PHP /api/enquete.php (voir operations/00-LISEZ-MOI.md).
 */
export const ENQUETE_OUVERTE = false;
export const ENQUETE_ENDPOINT = '/api/enquete.php';
