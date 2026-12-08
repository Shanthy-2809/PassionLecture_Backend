/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  catalogue: {
    genres: typeof routes['catalogue.genres']
    books: typeof routes['catalogue.books']
  }
  books: {
    show: typeof routes['books.show']
    store: typeof routes['books.store']
    update: typeof routes['books.update']
    destroy: typeof routes['books.destroy']
  }
  bookFeedback: {
    rate: typeof routes['book_feedback.rate']
    comment: typeof routes['book_feedback.comment']
  }
  members: {
    show: typeof routes['members.show']
  }
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
  }
}
