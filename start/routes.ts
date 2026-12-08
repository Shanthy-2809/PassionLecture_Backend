/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import router from '@adonisjs/core/services/router'
import { controllers } from '#generated/controllers'

const CatalogueController = () => import('#controllers/catalogue_controller')
const BooksController = () => import('#controllers/books_controller')
const BookFeedbackController = () => import('#controllers/book_feedback_controller')
const MembersController = () => import('#controllers/members_controller')

router.where('id', /^[1-9][0-9]{0,9}$/)

router.get('/', () => {
  return { hello: 'world' }
})

router
  .group(() => {
    router.get('genres', [CatalogueController, 'genres'])
    router.get('books', [CatalogueController, 'books'])

    router
      .group(() => {
        router.get('books/:id', [BooksController, 'show'])
        router.post('books', [BooksController, 'store'])
        router.put('books/:id', [BooksController, 'update'])
        router.delete('books/:id', [BooksController, 'destroy'])
        router.put('books/:id/rating', [BookFeedbackController, 'rate'])
        router.post('books/:id/comments', [BookFeedbackController, 'comment'])
        router.get('users/:id', [MembersController, 'show'])
      })
      .use(middleware.auth())

    router
      .group(() => {
        router.post('signup', [controllers.NewAccount, 'store'])
        router.post('login', [controllers.AccessTokens, 'store'])
      })
      .prefix('auth')
      .as('auth')

    router
      .group(() => {
        router.get('profile', [controllers.Profile, 'show'])
        router.post('logout', [controllers.AccessTokens, 'destroy'])
      })
      .prefix('account')
      .as('profile')
      .use(middleware.auth())
  })
  .prefix('/api/v1')
