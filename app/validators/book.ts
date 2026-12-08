import vine from '@vinejs/vine'

const localAsset = /^(?!.*\/\.{1,2}(?:\/|$))\/[\p{L}\p{N} _.-]+(?:\/[\p{L}\p{N} _.-]+)*$/u

export const bookValidator = vine.create({
  genreId: vine.number().withoutDecimals().min(1).max(4294967295).exists({
    table: 'genres',
    column: 'id',
  }),
  title: vine.string().trim().minLength(1).maxLength(255),
  numberOfPages: vine.number().withoutDecimals().min(1).max(4294967295),
  extract: vine.string().trim().maxLength(512).regex(localAsset).endsWith('.pdf'),
  summary: vine.string().trim().minLength(1).maxLength(15000),
  writerName: vine.string().trim().minLength(1).maxLength(255),
  writerSurname: vine.string().trim().minLength(1).maxLength(255),
  editorName: vine.string().trim().minLength(1).maxLength(255),
  releaseYear: vine.number().withoutDecimals().min(1).max(9999),
  coverImage: vine.string().trim().maxLength(512).regex(localAsset),
})
