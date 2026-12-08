import vine from '@vinejs/vine'

export const ratingValidator = vine.create({
  rating: vine.number({ strict: true }).withoutDecimals().min(0).max(5),
})

export const commentValidator = vine.create({
  body: vine.string().trim().minLength(1).maxLength(2000),
})
