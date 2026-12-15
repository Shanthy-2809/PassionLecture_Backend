import vine from '@vinejs/vine'

// Autorise uniquement les chemins locaux valides
const localAsset = /^(?!.*\/\.{1,2}(?:\/|$))\/[\p{L}\p{N} _.-]+(?:\/[\p{L}\p{N} _.-]+)*$/u

export const bookValidator = vine.create({
  // Vérification de l'existence de la catégorie
  genreId: vine.number().withoutDecimals().min(1).max(4294967295).exists({
    table: 'genres',
    column: 'id',
  }),

  // Informations générales du livre
  title: vine.string().trim().minLength(1).maxLength(255),
  numberOfPages: vine.number().withoutDecimals().min(1).max(4294967295),
  summary: vine.string().trim().minLength(1).maxLength(15000),

  // Informations sur l'auteur et l'éditeur
  writerName: vine.string().trim().minLength(1).maxLength(255),
  writerSurname: vine.string().trim().minLength(1).maxLength(255),
  editorName: vine.string().trim().minLength(1).maxLength(255),
  releaseYear: vine.number().withoutDecimals().min(1).max(9999),

  // Validation des chemins vers les fichiers
  extract: vine.string().trim().maxLength(512).regex(localAsset).endsWith('.pdf'),
  coverImage: vine.string().trim().maxLength(512).regex(localAsset),
})
