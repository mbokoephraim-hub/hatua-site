/** Accès à la bibliothèque : tri, libellés, tailles de fichiers, citation. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { statSync } from 'node:fs';
import { join } from 'node:path';

export type Recherche = CollectionEntry<'recherches'>;
export type Kind = Recherche['data']['kind'];

export const SITE_NAME = 'HATUA Research & Impact';

export const KIND_INFO: Record<Kind, { label: string; plural: string; icon: string; tone: string; blurb: string }> = {
  campagne: { label: 'Campagne', plural: 'Campagnes de recherche', icon: 'target', tone: 'terre', blurb: 'Des actions de terrain menées auprès de publics précis, avec leur calendrier.' },
  etude: { label: 'Étude', plural: 'Études', icon: 'search', tone: 'baobab', blurb: 'Analyses approfondies, avec méthode et résultats.' },
  revue: { label: 'Revue de littérature', plural: 'Revues de littérature', icon: 'book', tone: 'miel', blurb: 'Ce que disent les travaux existants sur un sujet.' },
  rapport: { label: 'Rapport', plural: 'Rapports', icon: 'file', tone: 'terre', blurb: 'Restitutions et bilans de nos campagnes et projets.' },
  note: { label: 'Note de recherche', plural: 'Notes de recherche', icon: 'pen', tone: 'baobab', blurb: 'Textes courts pour comprendre un enjeu et en discuter.' },
  donnees: { label: 'Données', plural: 'Données ouvertes', icon: 'chart', tone: 'miel', blurb: 'Jeux de données et fiches méthodologiques à réutiliser.' },
};

export const STATUS_LABEL = { 'a-venir': 'À venir', 'en-cours': 'En cours', terminee: 'Terminée' } as const;

const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === 'true';

export async function getRecherches(): Promise<Recherche[]> {
  const all = await getCollection('recherches', (r) => showDrafts || !r.data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export const formatDate = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

export const formatMonth = (d: Date) =>
  new Intl.DateTimeFormat('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);

/** Taille d'un fichier de public/ en texte lisible (« 2,4 Mo »), ou null s'il est introuvable. */
export function fileSize(publicPath: string): string | null {
  try {
    const bytes = statSync(join(process.cwd(), 'public', publicPath.replace(/^\//, ''))).size;
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} Ko`;
    return `${(bytes / 1024 / 1024).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Mo`;
  } catch {
    return null;
  }
}

export const fileExt = (p: string) => (p.split('.').pop() ?? '').toUpperCase();

/** Référence à citer : Auteurs (année). Titre. HATUA Research & Impact. Adresse. */
export function citation(r: Recherche, site: URL): string {
  const authors = r.data.authors.join(', ');
  const url = new URL(`/r/${r.id}/`, site).href;
  return `${authors} (${r.data.date.getUTCFullYear()}). ${r.data.title}. ${SITE_NAME}, HATUA Foundation, Kinshasa. ${url}`;
}
