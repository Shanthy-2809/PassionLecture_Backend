import Book from '#models/book'
import Comment from '#models/comment'
import Rating from '#models/rating'
import { bookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'

export default class BooksController {
  async show({ auth, params }: HttpContext) {
    const viewer = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)
    await book.load('genre', (genre) => genre.select('id', 'name'))
    const user = await book.related('user').query().select('id', 'pseudo').firstOrFail()
    const [statistics, myRating, comments] = await Promise.all([
      Rating.query()
        .where('book_id', book.id)
        .count('* as total')
        .avg('rating as average')
        .firstOrFail(),
      Rating.query().where('book_id', book.id).where('user_id', viewer.id).first(),
      Comment.query()
        .where('book_id', book.id)
        .preload('user', (author) => author.select('id', 'pseudo'))
        .orderBy('created_at', 'desc')
        .orderBy('id', 'desc'),
    ])

    return {
      data: {
        ...book.serialize(),
        postedBy: { id: user.id, pseudo: user.pseudo ?? `Membre #${user.id}` },
        averageRating:
          statistics.$extras.average === null ? null : Number(statistics.$extras.average),
        ratingsCount: Number(statistics.$extras.total),
        myRating: myRating?.rating ?? null,
        comments: comments.map((comment) => comment.toPublic()),
      },
    }
  }

  async store({ auth, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const payload = await request.validateUsing(bookValidator)
    const book = await Book.create({ ...payload, userId: user.id })
    return response.created({ data: book.serialize() })
  }

  async update({ auth, params, request, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)
    if (book.userId !== user.id && user.role !== 'admin') {
      return response.forbidden({ message: 'Tu ne peux modifier que tes propres ouvrages.' })
    }

    const payload = await request.validateUsing(bookValidator)
    await book.merge(payload).save()
    return { data: book.serialize() }
  }

  async destroy({ auth, params, response }: HttpContext) {
    const user = auth.getUserOrFail()
    const book = await Book.findOrFail(params.id)
    if (book.userId !== user.id && user.role !== 'admin') {
      return response.forbidden({ message: 'Tu ne peux supprimer que tes propres ouvrages.' })
    }

    await book.delete()
    return response.noContent()
  }
}
