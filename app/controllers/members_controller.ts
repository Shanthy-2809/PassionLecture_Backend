import Book from '#models/book'
import Comment from '#models/comment'
import Rating from '#models/rating'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class MembersController {
  async show({ params }: HttpContext) {
    const member = await User.query()
      .select('id', 'pseudo', 'created_at')
      .where('id', params.id)
      .firstOrFail()
    const [books, ratings, comments] = await Promise.all([
      Book.query().where('user_id', member.id).count('* as total').firstOrFail(),
      Rating.query().where('user_id', member.id).count('* as total').firstOrFail(),
      Comment.query().where('user_id', member.id).count('* as total').firstOrFail(),
    ])

    return {
      data: {
        id: member.id,
        pseudo: member.pseudo ?? `Membre #${member.id}`,
        createdAt: member.createdAt.toISO(),
        booksCount: Number(books.$extras.total),
        ratingsCount: Number(ratings.$extras.total),
        commentsCount: Number(comments.$extras.total),
      },
    }
  }
}
