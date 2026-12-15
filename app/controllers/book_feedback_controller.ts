import Book from '#models/book'
import Comment from '#models/comment'
import Rating from '#models/rating'
import { commentValidator, ratingValidator } from '#validators/book_feedback'
import type { HttpContext } from '@adonisjs/core/http'

export default class BookFeedbackController {
  async rate({ auth, params, request }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)
    const { rating } = await request.validateUsing(ratingValidator)

    const existingRating = await Rating.query()
      .where('book_id', book.id)
      .where('user_id', user.id)
      .first()

    if (existingRating) {
      existingRating.rating = rating
      await existingRating.save()
    } else {
      await Rating.create({
        bookId: book.id,
        userId: user.id,
        rating,
      })
    }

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
    })

    await comment.load('user')

    return response.created({ data: comment.toPublic() })
  }
}
