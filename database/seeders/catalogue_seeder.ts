import Book from '#models/book'
import Genre from '#models/genre'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'
import { randomUUID } from 'node:crypto'

export default class CatalogueSeeder extends BaseSeeder {
  static environment = ['development']

  async run() {
    // Recherche ou création de la catégorie
    let genre = await Genre.query().where('name', 'Education').first()

    if (!genre) {
      genre = await Genre.create({
        name: 'Education',
      })
    }

    // Recherche ou création de l'utilisateur
    let user = await User.query().where('email', 'catalogue-demo@example.invalid').first()

    if (!user) {
      user = await User.create({
        email: 'catalogue-demo@example.invalid',
        pseudo: 'catalogue-demo',
        password: randomUUID(),
        role: 'member',
      })
    }

    // Recherche du livre
    const book = await Book.query()
      .where('title', 'The Passionate Lecture')
      .where('user_id', user.id)
      .first()

    // Création du livre s'il n'existe pas
    if (!book) {
      await Book.create({
        title: 'The Passionate Lecture',
        userId: user.id,
        genreId: genre.id,
        numberOfPages: 328,
        extract: '/extract/passionate-lecture.pdf',
        summary: 'Un guide pour créer des cours qui encouragent la participation active.',
        writerName: 'Alex',
        writerSurname: 'Martinez',
        editorName: 'Scholarly Press',
        releaseYear: 2024,
        coverImage: '/images/the_passionate_lecture.jpg',
      })
    }
  }
}
