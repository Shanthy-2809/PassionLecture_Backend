import Book from '#models/book'
import Comment from '#models/comment'
import Rating from '#models/rating'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class MembersController {
  async show({ params }: HttpContext) {
    const member = await User.findOrFail(params.id)

    const books = await Book.query().where('user_id', member.id).select('id')

    const ratings = await Rating.query().where('user_id', member.id).select('id')

    const comments = await Comment.query().where('user_id', member.id).select('id')

    return {
      data: {
        id: member.id,
        pseudo: member.pseudo ?? `Membre #${member.id}`,
        createdAt: member.createdAt.toISO(),
        booksCount: books.length,
        ratingsCount: ratings.length,
        commentsCount: comments.length,
      },
    }
  }
}
