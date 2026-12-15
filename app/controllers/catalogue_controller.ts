import Book from '#models/book'
import Genre from '#models/genre'
import { booksQueryValidator, genresQueryValidator } from '#validators/catalogue'
import type { HttpContext } from '@adonisjs/core/http'

export default class CatalogueController {
  async genres({ request }: HttpContext) {
    const { search } = await genresQueryValidator.validate(request.qs())

    const query = Genre.query().select('id', 'name').orderBy('name')

    if (search) {
      query.whereILike('name', `%${search}%`)
    }

    const genres = await query

    return {
      data: genres.map(({ id, name }) => ({ id, name })),
    }
  }

  async books({ request }: HttpContext) {
    const { search, genreId, limit } = await booksQueryValidator.validate(request.qs())

    const query = Book.query()
      .preload('genre', (genre) => genre.select('id', 'name'))
      .preload('user', (user) => user.select('id', 'pseudo'))
      .orderBy('created_at', 'desc')
      .orderBy('id', 'desc')

    if (genreId !== undefined) {
      query.where('genre_id', genreId)
    }

    if (limit !== undefined) {
      query.limit(limit)
    }

    if (search) {
      const words = search.split(' ').filter((word) => word !== '')

      query.where((matching) => {
        matching.whereILike('title', `%${search}%`)

        matching.orWhere((author) => {
          for (const word of words) {
            author.where((subQuery) => {
              subQuery
                .whereILike('writer_name', `%${word}%`)
                .orWhereILike('writer_surname', `%${word}%`)
            })
          }
        })
      })
    }

    const books = await query

    return {
      data: books.map((book) => ({
        id: book.id,
        title: book.title,
        writerName: book.writerName,
        writerSurname: book.writerSurname,
        coverImage: book.coverImage,
        summary: book.summary,
        genre: {
          id: book.genre.id,
          name: book.genre.name,
        },
        postedBy: {
          id: book.user.id,
          pseudo: book.user.pseudo ?? `Membre #${book.user.id}`,
        },
      })),
    }
  }
}
