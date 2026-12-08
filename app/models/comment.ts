import { CommentSchema } from '#database/schema'
import User from '#models/user'
import { belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Comment extends CommentSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  toPublic() {
    return {
      id: this.id,
      body: this.body,
      createdAt: this.createdAt.toISO(),
      postedBy: { id: this.user.id, pseudo: this.user.pseudo ?? `Membre #${this.user.id}` },
    }
  }
}
