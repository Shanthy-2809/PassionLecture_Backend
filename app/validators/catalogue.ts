import vine from '@vinejs/vine'

const search = () => vine.string().trim().maxLength(120).optional()

export const genresQueryValidator = vine.create({
  search: search(),
})

export const booksQueryValidator = vine.create({
  search: search(),
  genreId: vine.number().withoutDecimals().min(1).max(4294967295).optional(),
  limit: vine.number().withoutDecimals().min(1).max(100).optional(),
})
