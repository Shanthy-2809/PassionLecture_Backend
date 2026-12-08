import { BookSchema } from '#database/schema'
import Genre from '#models/genre'
import User from '#models/user'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Book extends BookSchema {
  @belongsTo(() => Genre)
  declare genre: BelongsTo<typeof Genre>

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
