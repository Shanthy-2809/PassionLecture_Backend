import Book from '#models/book'
import Comment from '#models/comment'
import { commentValidator, ratingValidator } from '#validators/book_feedback'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import { DateTime } from 'luxon'

export default class BookFeedbackController {
  async rate({ auth, params, request }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)
    const { rating } = await request.validateUsing(ratingValidator)
    const now = db.raw('CURRENT_TIMESTAMP')

    await db
      .insertQuery()
      .table('ratings')
      .insert({ book_id: book.id, user_id: user.id, rating, created_at: now, updated_at: now })
      .onConflict(['book_id', 'user_id'])
      .merge(['rating', 'updated_at'])

    return { data: { bookId: book.id, rating } }
  }

  async comment({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)
    const { body } = await request.validateUsing(commentValidator)
    const comment = await Comment.create({
      bookId: book.id,
      userId: user.id,
      body,
      createdAt: DateTime.now().startOf('second'),
    })
    comment.$setRelated('user', user)
    return response.created({ data: comment.toPublic() })
  }
}
