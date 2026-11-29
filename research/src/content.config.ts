/**
 * Collection « recherches » : chaque fichier de src/content/recherches/ est une fiche de la bibliothèque
 * (campagne, étude, revue, rapport, note ou jeu de données). Les fichiers dont le nom commence par « _ » sont ignorés.
 * Mode d'emploi complet : README.md (section « Publier »).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const KINDS = ['campagne', 'etude', 'revue', 'rapport', 'note', 'donnees'] as const;

const recherches = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/recherches' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // 1 à 2 phrases, affichées dans les listes et sur Google
    kind: z.enum(KINDS),
    date: z.coerce.date(), // date de publication (ou de lancement pour une campagne)
    authors: z.array(z.string()).default(['HATUA Foundation']),
    // Campagnes : en-cours, terminee ou a-venir
    status: z.enum(['a-venir', 'en-cours', 'terminee']).optional(),
    period: z.string().optional(), // ex. « Décembre 2026 – juin 2027 »
    place: z.string().optional(), // lieu ou périmètre
    population: z.string().optional(), // qui est concerné (effectif, niveau…)
    highlights: z.array(z.string()).default([]), // 3 à 4 pastilles d'accroche (ex. « 12 à 15 minutes »)
    tags: z.array(z.string()).default([]),
    image: z.string().optional(), // facultatif : image de couverture (dans public/)
    imageAlt: z.string().optional(),
    // Documents à télécharger : fichiers déposés dans public/documents/<nom-de-la-fiche>/
    files: z
      .array(
        z.object({
          label: z.string(), // ex. « Rapport complet »
          file: z.string(), // ex. /documents/ma-etude/rapport.pdf
          note: z.string().optional(), // ex. « 24 pages · français »
        }),
      )
      .default([]),
    // Lien vers une publication hébergée ailleurs (ex. un article du site principal)
    externalUrl: z.string().url().optional(),
    externalLabel: z.string().optional(),
    // true = brouillon, jamais publié
    draft: z.boolean().default(false),
  }),
});

export const collections = { recherches };
