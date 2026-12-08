import Book from '#models/book'
import Genre from '#models/genre'
import User from '#models/user'
import db from '@adonisjs/lucid/services/db'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { randomUUID } from 'node:crypto'

export default class CatalogueSeeder extends BaseSeeder {
  static environment = ['development']

  async run() {
    await db.transaction(async (client) => {
      const genre = await Genre.firstOrCreate({ name: 'Education' }, {}, { client })
      const user = await User.firstOrCreate(
        { email: 'catalogue-demo@example.invalid' },
        { pseudo: 'catalogue-demo', password: randomUUID() },
        { client }
      )

      await Book.firstOrCreate(
        { title: 'The Passionate Lecture', userId: user.id },
        {
          genreId: genre.id,
          numberOfPages: 328,
          extract: '/extract/passionate-lecture.pdf',
          summary: 'Un guide pour créer des cours qui encouragent la participation active.',
          writerName: 'Alex',
          writerSurname: 'Martinez',
          editorName: 'Scholarly Press',
          releaseYear: 2024,
          coverImage: '/images/the_passionate_lecture.jpg',
        },
        { client }
      )
    })
  }
}
